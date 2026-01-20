import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Clock, Route, Search, Loader2, Car, Footprints, Bike } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import MapView from './MapView';
import RouteInfo from './RouteInfo';
import DirectionsPanel from './DirectionsPanel.jsx';
import { base44 } from '@/api/base44Client';

export default function MapNavigationPanel() {
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [originCoords, setOriginCoords] = useState(null);
  const [destinationCoords, setDestinationCoords] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [directions, setDirections] = useState(null);
  const [routePolyline, setRoutePolyline] = useState(null);
  const [poisNearRoute, setPoisNearRoute] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [travelMode, setTravelMode] = useState('driving');
  const [mapCenter, setMapCenter] = useState([20.5937, 78.9629]); // Center of India
  const [mapZoom, setMapZoom] = useState(5);

  const searchLocation = async (query, isOrigin) => {
    if (!query.trim()) return;

    try {
      const result = await base44.integrations.Core.InvokeLLM({
        prompt: `Find the latitude and longitude coordinates for this location in India: "${query}"
        
If this is a well-known place, city, landmark, or address in India, provide the coordinates.
If unsure, provide the coordinates of the nearest major city.`,
        add_context_from_internet: true,
        response_json_schema: {
          type: "object",
          properties: {
            latitude: { type: "number" },
            longitude: { type: "number" },
            formatted_address: { type: "string" },
            found: { type: "boolean" }
          }
        }
      });

      if (result.found && result.latitude && result.longitude) {
        const coords = [result.latitude, result.longitude];
        if (isOrigin) {
          setOriginCoords(coords);
          setOrigin(result.formatted_address || query);
        } else {
          setDestinationCoords(coords);
          setDestination(result.formatted_address || query);
        }
        setMapCenter(coords);
        setMapZoom(12);
        return coords;
      } else {
        toast.error(`Location not found: ${query}`);
        return null;
      }
    } catch (error) {
      toast.error('Failed to find location');
      return null;
    }
  };

  const calculateRoute = async () => {
    if (!origin.trim() || !destination.trim()) {
      toast.error('Please enter both origin and destination');
      return;
    }

    setIsSearching(true);
    try {
      let startCoords = originCoords;
      let endCoords = destinationCoords;

      if (!startCoords) {
        startCoords = await searchLocation(origin, true);
      }
      if (!endCoords) {
        endCoords = await searchLocation(destination, false);
      }

      if (!startCoords || !endCoords) {
        setIsSearching(false);
        return;
      }

      // Get detailed route information with turn-by-turn directions
      const routeResult = await base44.integrations.Core.InvokeLLM({
        prompt: `Provide detailed navigation from "${origin}" (${startCoords[0]}, ${startCoords[1]}) to "${destination}" (${endCoords[0]}, ${endCoords[1]}) in India for ${travelMode} mode.

Include:
1. Accurate distance and duration based on real routes
2. Turn-by-turn directions with specific road names
3. Current traffic conditions (light, moderate, heavy)
4. Estimated arrival time
5. Major highways/roads used
6. Points of interest along the route
7. Travel cost estimate`,
        add_context_from_internet: true,
        response_json_schema: {
          type: "object",
          properties: {
            distance_km: { type: "number" },
            duration_minutes: { type: "number" },
            estimated_arrival_time: { type: "string" },
            turn_by_turn_steps: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  instruction: { type: "string" },
                  distance: { type: "string" },
                  duration: { type: "string" },
                  road_name: { type: "string" },
                  traffic_condition: { type: "string" }
                }
              }
            },
            route_description: { type: "string" },
            major_highways: { type: "array", items: { type: "string" } },
            traffic_summary: { type: "string" },
            points_of_interest: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  name: { type: "string" },
                  type: { type: "string" },
                  location: { type: "string" }
                }
              }
            },
            estimated_cost: { type: "string" },
            travel_tips: { type: "string" }
          }
        }
      });

      setRouteInfo({
        distance_km: routeResult.distance_km,
        duration_minutes: routeResult.duration_minutes,
        estimated_arrival_time: routeResult.estimated_arrival_time,
        route_description: routeResult.route_description,
        major_highways: routeResult.major_highways,
        traffic_summary: routeResult.traffic_summary,
        estimated_cost: routeResult.estimated_cost,
        travel_tips: routeResult.travel_tips,
        origin,
        destination,
        originCoords: startCoords,
        destinationCoords: endCoords,
        travelMode
      });

      setDirections({
        steps: routeResult.turn_by_turn_steps || []
      });

      setPoisNearRoute(routeResult.points_of_interest || []);

      // Center map to show both points
      const centerLat = (startCoords[0] + endCoords[0]) / 2;
      const centerLng = (startCoords[1] + endCoords[1]) / 2;
      setMapCenter([centerLat, centerLng]);
      setMapZoom(7);

    } catch (error) {
      toast.error('Failed to calculate route');
    } finally {
      setIsSearching(false);
    }
  };

  const travelModes = [
    { id: 'driving', icon: Car, label: 'Drive' },
    { id: 'walking', icon: Footprints, label: 'Walk' },
    { id: 'cycling', icon: Bike, label: 'Cycle' },
  ];

  return (
    <div className="space-y-4">
      {/* Search Panel */}
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 p-5 border border-slate-100"
      >
        <div className="space-y-4">
          {/* Travel Mode Selection */}
          <div className="flex items-center gap-2">
            {travelModes.map((mode, idx) => (
              <motion.button
                key={mode.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setTravelMode(mode.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                  travelMode === mode.id
                    ? 'bg-[#bae8e6] text-black shadow-lg shadow-[#bae8e6]/30'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <mode.icon className="w-4 h-4" />
                <span className="text-sm font-medium">{mode.label}</span>
              </motion.button>
            ))}
          </div>

          {/* Origin & Destination Inputs */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-green-500 ring-4 ring-green-100" />
              <Input
                placeholder="Enter starting point..."
                value={origin}
                onChange={(e) => {
                  setOrigin(e.target.value);
                  setOriginCoords(null);
                }}
                className="pl-10 h-12 rounded-xl border-slate-200"
              />
            </div>
            
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-red-500 ring-4 ring-red-100" />
              <Input
                placeholder="Enter destination..."
                value={destination}
                onChange={(e) => {
                  setDestination(e.target.value);
                  setDestinationCoords(null);
                }}
                className="pl-10 h-12 rounded-xl border-slate-200"
              />
            </div>
          </div>

          <Button
            onClick={calculateRoute}
            disabled={isSearching}
            className="w-full h-12 rounded-xl bg-[#bae8e6] text-black hover:bg-[#bae8e6]/90 shadow-lg shadow-[#bae8e6]/30"
          >
            {isSearching ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Finding Route...
              </>
            ) : (
              <>
                <Route className="w-4 h-4 mr-2" />
                Get Directions
              </>
            )}
          </Button>
        </div>

        {/* Popular Destinations */}
        <div className="mt-4 pt-4 border-t border-slate-100">
          <p className="text-xs text-slate-400 mb-2">Popular Destinations</p>
          <div className="flex flex-wrap gap-2">
            {['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Jaipur', 'Goa', 'Hyderabad'].map((city, idx) => (
              <motion.button
                key={city}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setDestination(city)}
                className="px-3 py-1 text-xs bg-slate-50 hover:bg-[#bae8e6]/20 text-slate-600 hover:text-[#bae8e6] rounded-full transition-colors border border-slate-200 hover:border-[#bae8e6]"
              >
                <MapPin className="w-3 h-3 inline mr-1" />
                {city}
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Map and Info */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Map */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-white rounded-2xl shadow-xl shadow-slate-200/50 overflow-hidden border border-slate-100"
        >
          <MapView 
            center={mapCenter}
            zoom={mapZoom}
            originCoords={originCoords}
            destinationCoords={destinationCoords}
            origin={origin}
            destination={destination}
            poisNearRoute={poisNearRoute}
          />
        </motion.div>

        {/* Route Info */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <RouteInfo routeInfo={routeInfo} isLoading={isSearching} />
        </motion.div>
      </div>

      {/* Turn-by-Turn Directions */}
      {directions && directions.steps && directions.steps.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <DirectionsPanel 
            directions={directions} 
            estimatedArrival={routeInfo?.estimated_arrival_time}
          />
        </motion.div>
      )}
    </div>
  );
}