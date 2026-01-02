import { RecyclingMap } from "@/components/RecyclingMap";
import { Link } from "wouter";

export default function MapPage() {
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <Link href="/">
            <button className="text-primary hover:underline">← Back Home</button>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900">Collection Centres</h1>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
              <h2 className="font-bold text-lg mb-2">Find a Centre</h2>
              <p className="text-sm text-muted-foreground">
                Locate your nearest recycling facility or specialized collection point for different types of plastics.
              </p>
            </div>
            
            <div className="space-y-4">
              <h3 className="font-bold">Legend</h3>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span>Recycling Centre</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                <span>Collection Point</span>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-3">
            <RecyclingMap />
          </div>
        </div>
      </div>
    </div>
  );
}
