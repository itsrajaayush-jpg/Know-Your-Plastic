import { useQuery } from "@tanstack/react-query";
import { Product, PlasticType } from "@shared/schema";
import { api } from "@shared/routes";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Recycle, Search, AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function DisposalGuide() {
  const [search, setSearch] = useState("");

  const { data: products, isLoading } = useQuery<(Product & { plasticType: PlasticType | null })[]>({
    queryKey: [api.products.list.path, search],
    queryFn: async () => {
      const res = await fetch(`${api.products.list.path}${search ? `?search=${search}` : ""}`);
      return res.json();
    }
  });

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <Link href="/">
            <button className="text-primary hover:underline">← Back Home</button>
          </Link>
          <h1 className="text-3xl font-bold">Disposal Guide</h1>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search products (e.g., bottle, wrapper)..."
            className="pl-10 h-12 text-lg"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {isLoading ? (
          <p>Loading products...</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-6">
            {products?.map((p) => (
              <Card key={p.id}>
                <CardHeader className="bg-muted/30">
                  <CardTitle className="flex justify-between items-center">
                    <span>{p.name}</span>
                    {p.plasticType && (
                      <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                        Type {p.plasticType.code}
                      </span>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex gap-2">
                    <Recycle className="h-5 w-5 text-green-600 shrink-0" />
                    <p className="text-sm">{p.disposalSteps}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <AlertCircle className={`h-4 w-4 ${p.recyclable ? "text-green-600" : "text-red-600"}`} />
                    <span className="text-sm font-medium">
                      {p.recyclable ? "Recyclable" : "Not Recyclable"}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
