import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useQuery } from '@tanstack/react-query';
import { CollectionCentre } from '@shared/schema';
import { api } from '@shared/routes';
import { Card, CardContent } from '@/components/ui/card';

// Fix for default leaflet icons in React
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

export function RecyclingMap() {
  const { data: centres, isLoading } = useQuery<CollectionCentre[]>({
    queryKey: [api.centres.list.path]
  });

  if (isLoading) {
    return (
      <div className="h-96 w-full flex items-center justify-center bg-gray-100 rounded-xl">
        <p className="text-gray-500">Loading map data...</p>
      </div>
    );
  }

  // Default to first centre or Bengaluru
  const center: [number, number] = centres?.find(c => c.city === "Bengaluru")
    ? [centres.find(c => c.city === "Bengaluru")!.latitude, centres.find(c => c.city === "Bengaluru")!.longitude]
    : [12.9716, 77.5946];

  return (
    <Card className="overflow-hidden border-2 border-green-100 shadow-md">
      <CardContent className="p-0 h-[500px]">
        <MapContainer 
          center={center} 
          zoom={12} 
          className="h-full w-full"
          scrollWheelZoom={false}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {centres?.map((centre) => (
            <Marker 
              key={centre.id} 
              position={[centre.latitude, centre.longitude]}
            >
              <Popup>
                <div className="p-1">
                  <h3 className="font-bold text-green-800">{centre.name}</h3>
                  <p className="text-sm text-gray-600 mb-1">{centre.address}</p>
                  <span className="inline-block bg-green-100 text-green-700 text-[10px] px-2 py-0.5 rounded font-bold uppercase">
                    {centre.type}
                  </span>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </CardContent>
    </Card>
  );
}
