import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Route, MapPin, Lightbulb, IndianRupee, Navigation, Loader2, Car, Footprints, Bike } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function RouteInfo({ routeInfo, isLoading }) {
  if (isLoading) {
    return (
      <Card className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 h-full">
        <CardContent className="flex items-center justify-center h-full min-h-[300px]">
          <div className="text-center">
            <Loader2 className="w-10 h-10 animate-spin text-indigo-400 mx-auto mb-3" />
            <p className="text-sm text-slate-500">Calculating best route...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!routeInfo) {
    return (
      <Card className="bg-gradient-to-br from-slate-50 to-indigo-50 rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 h-full">
        <CardContent className="flex items-center justify-center h-full min-h-[300px]">
          <div className="text-center px-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center mx-auto mb-4">
              <Navigation className="w-8 h-8 text-indigo-500" />
            </div>
            <p className="text-slate-600 font-medium mb-1">Plan Your Journey</p>
            <p className="text-sm text-slate-400">Enter origin and destination to get directions with time estimates</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  const getModeIcon = (mode) => {
    switch (mode) {
      case 'walking': return Footprints;
      case 'cycling': return Bike;
      default: return Car;
    }
  };

  const ModeIcon = getModeIcon(routeInfo.travelMode);

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    if (hours >= 1) {
      return `${hours}h ${mins}m`;
    }
    return `${mins}m`;
  };

  return (
    <Card className="bg-white rounded-2xl shadow-xl shadow-slate-200/50 border border-slate-100 overflow-hidden">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
            <ModeIcon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs text-indigo-100">Route Details</p>
            <p className="font-semibold capitalize">{routeInfo.travelMode} Mode</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/10 rounded-xl p-3 backdrop-blur">
            <div className="flex items-center gap-2 mb-1">
              <Route className="w-4 h-4" />
              <span className="text-xs text-indigo-100">Distance</span>
            </div>
            <p className="text-xl font-bold">{routeInfo.distance_km?.toFixed(1)} km</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 backdrop-blur">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4" />
              <span className="text-xs text-indigo-100">Duration</span>
            </div>
            <p className="text-xl font-bold">
              {formatDuration(routeInfo.duration_minutes)}
            </p>
            {routeInfo.estimated_arrival_time && (
              <p className="text-xs text-indigo-200 mt-1">ETA: {routeInfo.estimated_arrival_time}</p>
            )}
          </div>
        </div>
      </div>

      <CardContent className="p-4 space-y-4">
        {/* Route Path */}
        <div className="flex items-start gap-3">
          <div className="flex flex-col items-center">
            <div className="w-3 h-3 rounded-full bg-green-500 ring-4 ring-green-100" />
            <div className="w-0.5 h-10 bg-gradient-to-b from-green-400 to-red-400" />
            <div className="w-3 h-3 rounded-full bg-red-500 ring-4 ring-red-100" />
          </div>
          <div className="flex-1 space-y-6">
            <div>
              <p className="text-xs text-slate-400">From</p>
              <p className="font-medium text-slate-700 line-clamp-1">{routeInfo.origin}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">To</p>
              <p className="font-medium text-slate-700 line-clamp-1">{routeInfo.destination}</p>
            </div>
          </div>
        </div>

        {/* Route Description */}
        {routeInfo.route_description && (
          <div className="bg-slate-50 rounded-xl p-3">
            <p className="text-sm text-slate-600">{routeInfo.route_description}</p>
          </div>
        )}

        {/* Traffic Summary */}
        {routeInfo.traffic_summary && (
          <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-xl">
            <Clock className="w-4 h-4 text-amber-600 mt-0.5" />
            <div>
              <p className="text-xs text-amber-600 font-medium">Traffic Update</p>
              <p className="text-sm text-amber-700">{routeInfo.traffic_summary}</p>
            </div>
          </div>
        )}

        {/* Major Highways */}
        {routeInfo.major_highways?.length > 0 && (
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2 flex items-center gap-1">
              <Route className="w-3 h-3" />
              Major Routes
            </p>
            <div className="flex flex-wrap gap-1.5">
              {routeInfo.major_highways.map((highway, idx) => (
                <span 
                  key={idx}
                  className="px-2 py-1 text-xs bg-blue-50 text-blue-600 rounded-lg font-medium"
                >
                  {highway}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Estimated Cost */}
        {routeInfo.estimated_cost && (
          <div className="flex items-center gap-2 p-3 bg-orange-50 rounded-xl">
            <IndianRupee className="w-4 h-4 text-orange-500" />
            <div>
              <p className="text-xs text-orange-600">Estimated Cost</p>
              <p className="font-medium text-orange-700">{routeInfo.estimated_cost}</p>
            </div>
          </div>
        )}

        {/* Travel Tips */}
        {routeInfo.travel_tips && (
          <div className="flex items-start gap-2 p-3 bg-indigo-50 rounded-xl">
            <Lightbulb className="w-4 h-4 text-indigo-500 mt-0.5" />
            <div>
              <p className="text-xs text-indigo-600 font-medium">Travel Tip</p>
              <p className="text-sm text-indigo-700">{routeInfo.travel_tips}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}