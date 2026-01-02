import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { CollectionCentre } from '@shared/schema';
import { MapPin, Navigation } from 'lucide-react';
import L from 'leaflet';
import { useEffect, useState } from 'react';

// Fix for default Leaflet marker icons in React
// This is a common issue with react-leaflet bundling
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface MapLocatorProps {
  centres: CollectionCentre[];
  center?: [number, number]; // [lat, lng]
}

export function MapLocator({ centres, center = [1.3521, 103.8198] }: MapLocatorProps) {
  // We need to ensure window is defined (client-side only)
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="h-[400px] w-full bg-muted animate-pulse rounded-2xl" />;

  return (
    <div className="h-[500px] w-full rounded-2xl overflow-hidden shadow-lg border border-border z-0 relative">
      <MapContainer 
        center={center} 
        zoom={12} 
        scrollWheelZoom={false} 
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {centres.map((centre) => (
          <Marker 
            key={centre.id} 
            position={[centre.latitude, centre.longitude]}
            icon={icon}
          >
            <Popup className="font-sans">
              <div className="p-1">
                <h3 className="font-bold text-lg text-primary mb-1">{centre.name}</h3>
                <p className="text-sm text-muted-foreground mb-2">{centre.address}</p>
                <div className="flex gap-2">
                  <span className="text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full font-medium">
                    {centre.type}
                  </span>
                </div>
                <a 
                  href={`https://www.google.com/maps/dir/?api=1&destination=${centre.latitude},${centre.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center justify-center gap-1 w-full bg-primary text-primary-foreground py-1.5 rounded-lg text-xs font-bold hover:bg-primary/90 transition-colors"
                >
                  <Navigation className="w-3 h-3" />
                  Get Directions
                </a>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
