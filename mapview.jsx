import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap, LayersControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Layers, Navigation as NavIcon, MapPinIcon } from 'lucide-react';

// Fix for default marker icons
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icons
const createCustomIcon = (color) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: 24px;
        height: 24px;
        background: ${color};
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
      "></div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -12],
  });
};

const originIcon = createCustomIcon('#22c55e');
const destinationIcon = createCustomIcon('#ef4444');

// POI icon
const createPOIIcon = (type) => {
  const colors = {
    restaurant: '#f97316',
    hotel: '#8b5cf6',
    gas_station: '#eab308',
    hospital: '#ef4444',
    default: '#3b82f6'
  };
  const color = colors[type] || colors.default;
  
  return L.divIcon({
    className: 'poi-marker',
    html: `
      <div style="
        width: 20px;
        height: 20px;
        background: ${color};
        border: 2px solid white;
        border-radius: 50%;
        box-shadow: 0 2px 6px rgba(0,0,0,0.3);
      "></div>
    `,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -10],
  });
};

// Component to update map view
function MapUpdater({ center, zoom }) {
  const map = useMap();
  
  useEffect(() => {
    if (center) {
      map.setView(center, zoom, { animate: true });
    }
  }, [center, zoom, map]);
  
  return null;
}

// Component to fit bounds when we have both markers
function BoundsFitter({ originCoords, destinationCoords }) {
  const map = useMap();
  
  useEffect(() => {
    if (originCoords && destinationCoords) {
      const bounds = L.latLngBounds([originCoords, destinationCoords]);
      map.fitBounds(bounds, { padding: [50, 50], animate: true });
    }
  }, [originCoords, destinationCoords, map]);
  
  return null;
}

export default function MapView({ 
  center = [20.5937, 78.9629], 
  zoom = 5, 
  originCoords, 
  destinationCoords,
  origin,
  destination,
  poisNearRoute = []
}) {
  const [mapLayer, setMapLayer] = useState('streets');

  return (
    <div className="h-[400px] lg:h-[500px] w-full relative">
      <MapContainer 
        center={center} 
        zoom={zoom} 
        className="h-full w-full z-0"
        scrollWheelZoom={true}
      >
        {/* Different Map Layers */}
        {mapLayer === 'streets' && (
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
        )}
        {mapLayer === 'satellite' && (
          <TileLayer
            attribution='&copy; <a href="https://www.esri.com">Esri</a>'
            url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          />
        )}
        {mapLayer === 'terrain' && (
          <TileLayer
            attribution='&copy; <a href="https://www.opentopomap.org">OpenTopoMap</a>'
            url="https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png"
          />
        )}
        
        <MapUpdater center={center} zoom={zoom} />
        <BoundsFitter originCoords={originCoords} destinationCoords={destinationCoords} />
        
        {/* Origin Marker */}
        {originCoords && (
          <Marker position={originCoords} icon={originIcon}>
            <Popup>
              <div className="text-center p-1">
                <p className="font-semibold text-green-600">Start</p>
                <p className="text-sm text-slate-600">{origin}</p>
              </div>
            </Popup>
          </Marker>
        )}
        
        {/* Destination Marker */}
        {destinationCoords && (
          <Marker position={destinationCoords} icon={destinationIcon}>
            <Popup>
              <div className="text-center p-1">
                <p className="font-semibold text-red-600">Destination</p>
                <p className="text-sm text-slate-600">{destination}</p>
              </div>
            </Popup>
          </Marker>
        )}
        
        {/* Route Line */}
        {originCoords && destinationCoords && (
          <Polyline 
            positions={[originCoords, destinationCoords]}
            color="#6366f1"
            weight={5}
            opacity={0.85}
          />
        )}

        {/* Points of Interest */}
        {poisNearRoute.map((poi, idx) => {
          // Simple positioning along the route
          const lat = originCoords[0] + (destinationCoords[0] - originCoords[0]) * (idx + 1) / (poisNearRoute.length + 1);
          const lng = originCoords[1] + (destinationCoords[1] - originCoords[1]) * (idx + 1) / (poisNearRoute.length + 1);
          
          return (
            <Marker 
              key={idx} 
              position={[lat, lng]} 
              icon={createPOIIcon(poi.type)}
            >
              <Popup>
                <div className="text-center p-1">
                  <p className="font-semibold text-indigo-600">{poi.name}</p>
                  <p className="text-xs text-slate-600">{poi.type}</p>
                  {poi.location && <p className="text-xs text-slate-500">{poi.location}</p>}
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Map Layer Switcher */}
      <div className="absolute top-4 right-4 bg-white/95 backdrop-blur rounded-xl shadow-lg z-[1000] overflow-hidden">
        <div className="flex flex-col">
          <button
            onClick={() => setMapLayer('streets')}
            className={`px-4 py-2.5 text-xs font-medium transition-colors flex items-center gap-2 ${
              mapLayer === 'streets' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Streets
          </button>
          <button
            onClick={() => setMapLayer('satellite')}
            className={`px-4 py-2.5 text-xs font-medium transition-colors flex items-center gap-2 border-t border-slate-100 ${
              mapLayer === 'satellite' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <NavIcon className="w-3.5 h-3.5" />
            Satellite
          </button>
          <button
            onClick={() => setMapLayer('terrain')}
            className={`px-4 py-2.5 text-xs font-medium transition-colors flex items-center gap-2 border-t border-slate-100 ${
              mapLayer === 'terrain' ? 'bg-indigo-600 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <MapPinIcon className="w-3.5 h-3.5" />
            Terrain
          </button>
        </div>
      </div>
      
      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur rounded-xl px-3 py-2 shadow-lg z-[1000]">
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-green-500 border-2 border-white shadow" />
            <span className="text-slate-600">Start</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500 border-2 border-white shadow" />
            <span className="text-slate-600">End</span>
          </div>
        </div>
      </div>
    </div>
  );
}