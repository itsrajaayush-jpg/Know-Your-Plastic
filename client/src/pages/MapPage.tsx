import { useQuery } from "@tanstack/react-query";
import { CollectionCentre } from "@shared/schema";
import { api } from "@shared/routes";
import { RecyclingMap } from "@/components/RecyclingMap";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MapPin, Navigation, Recycle, Package } from "lucide-react";

export default function MapPage() {
  const { data: centres } = useQuery<CollectionCentre[]>({
    queryKey: [api.centres.list.path]
  });

  const recyclingCentres = centres?.filter(c => c.type === "Recycling Centre") || [];
  const collectionPoints = centres?.filter(c => c.type === "Collection Point") || [];

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" className="hover-elevate">← Back Home</Button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Plastic Disposal Map</h1>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <RecyclingMap />
          </div>
          
          <div className="lg:col-span-4 space-y-8">
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Recycle className="h-5 w-5 text-green-600" />
                <h2 className="text-xl font-bold">Recycling Centres</h2>
              </div>
              <div className="space-y-3">
                {recyclingCentres.map((c) => (
                  <Card key={c.id} className="hover-elevate">
                    <CardHeader className="p-4 pb-2">
                      <CardTitle className="text-sm">{c.name}</CardTitle>
                      <CardDescription className="text-xs flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {c.address}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5 text-blue-600" />
                <h2 className="text-xl font-bold">Collection Points</h2>
              </div>
              <div className="space-y-3">
                {collectionPoints.map((c) => (
                  <Card key={c.id} className="hover-elevate">
                    <CardHeader className="p-4 pb-2">
                      <CardTitle className="text-sm">{c.name}</CardTitle>
                      <CardDescription className="text-xs flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {c.address}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
