import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useQuery } from '@tanstack/react-query';
import { CollectionCentre } from '@shared/schema';
import { api } from '@shared/routes';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MapPin, Navigation } from "lucide-react";

// Fix for default leaflet icons in React
const DefaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const RecyclingIcon = L.icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const CollectionIcon = L.icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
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
    <div className="space-y-6">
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
                icon={centre.type === "Recycling Centre" ? RecyclingIcon : CollectionIcon}
              >
                <Popup>
                  <div className="p-1">
                    <h3 className="font-bold text-green-800">{centre.name}</h3>
                    <p className="text-sm text-gray-600 mb-1">{centre.address}</p>
                    <span className={`inline-block text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                      centre.type === "Recycling Centre" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                    }`}>
                      {centre.type}
                    </span>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {centres?.map((c) => (
          <Card key={c.id} className="hover-elevate border-l-4 border-l-primary">
            <CardHeader className="p-4 pb-2">
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{c.name}</CardTitle>
                <Navigation className="h-4 w-4 text-primary" />
              </div>
              <CardDescription className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {c.address}, {c.city}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 pt-0">
               <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  c.type === "Recycling Centre" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                }`}>
                  {c.type}
                </span>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
