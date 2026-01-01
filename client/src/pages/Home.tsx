import { useQuery } from "@tanstack/react-query";
import { PlasticType, Product, Module } from "@shared/schema";
import { api } from "@shared/routes";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Recycle, Search, MapPin, Info, AlertTriangle, BookOpen } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");

  const { data: plastics } = useQuery<PlasticType[]>({ 
    queryKey: [api.plastics.list.path] 
  });

  const { data: products } = useQuery<(Product & { plasticType: PlasticType | null })[]>({ 
    queryKey: [api.products.list.path, search],
    queryFn: async () => {
      const res = await fetch(`${api.products.list.path}?search=${search}`);
      return res.json();
    }
  });

  const { data: learningModules } = useQuery<Module[]>({ 
    queryKey: [api.modules.list.path] 
  });

  return (
    <div className="min-h-screen bg-[#f0f9f4]">
      {/* Hero Section */}
      <section className="bg-white py-20 px-4 text-center border-b border-green-100">
        <div className="max-w-4xl mx-auto">
          <Recycle className="h-16 w-16 text-green-600 mx-auto mb-6" />
          <h1 className="text-5xl font-bold text-gray-900 mb-4">Know Your Plastic</h1>
          <p className="text-xl text-gray-600 mb-8">Understand. Dispose Right. Reduce Plastic Pollution.</p>
          <div className="flex justify-center gap-4">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">Get Started</Button>
            <Button size="lg" variant="outline">Learn More</Button>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto py-12 px-4 space-y-16">
        
        {/* Plastic Awareness Section */}
        <section id="awareness" className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">Plastic Awareness</h2>
            <p className="text-gray-600">The basics of plastic identification and disposal</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Info className="h-5 w-5 text-blue-500" />
                  Getting the Basics Right
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  {learningModules?.filter(m => m.category === "Basics").map(m => (
                    <AccordionItem key={m.id} value={`item-${m.id}`}>
                      <AccordionTrigger>{m.title}</AccordionTrigger>
                      <AccordionContent>{m.content}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>

            <Card className="hover-elevate">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Good to Know (Myths)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible>
                  {learningModules?.filter(m => m.category === "Myths").map(m => (
                    <AccordionItem key={m.id} value={`item-${m.id}`}>
                      <AccordionTrigger>{m.title}</AccordionTrigger>
                      <AccordionContent>{m.content}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {plastics?.map((p) => (
              <Card key={p.id} className="text-center p-6 border-2 border-green-50 hover:border-green-200 transition-colors">
                <div className="text-3xl font-bold text-green-700 mb-2">♳ {p.code}</div>
                <h3 className="font-bold text-lg mb-1">{p.name}</h3>
                <p className="text-xs text-gray-500 mb-3">{p.recyclability}</p>
                <Button variant="ghost" size="sm" className="w-full text-green-700">View Details</Button>
              </Card>
            ))}
          </div>
        </section>

        {/* Product Disposal Guide */}
        <section id="guide" className="bg-white rounded-2xl p-8 shadow-sm space-y-6 border border-green-50">
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl font-bold text-gray-900">Product Disposal Guide</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
              <Input 
                placeholder="Search common products (e.g. bottle, bag, straw)..." 
                className="pl-10 h-12 text-lg"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {products?.map((p) => (
              <Card key={p.id} className="overflow-hidden">
                <div className="bg-green-50 p-4 border-b border-green-100 flex justify-between items-center">
                  <h3 className="font-bold text-gray-900">{p.name}</h3>
                  {p.plasticType && (
                    <span className="bg-white px-2 py-1 rounded text-xs font-bold text-green-700 border border-green-200">
                      Type {p.plasticType.code} ({p.plasticType.name})
                    </span>
                  )}
                </div>
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-start gap-2 text-sm text-gray-600">
                    <Recycle className="h-4 w-4 text-green-500 mt-1 shrink-0" />
                    <p>{p.disposalSteps}</p>
                  </div>
                  <div className="pt-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${p.recyclable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {p.recyclable ? 'Recyclable' : 'Non-recyclable'}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Map Placeholder */}
        <section id="map" className="space-y-6">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-900">Collection Centres</h2>
            <p className="text-gray-600">Find a recycling point near you</p>
          </div>
          <Card className="h-96 w-full bg-gray-100 flex items-center justify-center border-dashed border-2 border-gray-300">
            <div className="text-center space-y-2">
              <MapPin className="h-12 w-12 text-gray-400 mx-auto" />
              <p className="text-gray-500 font-medium">Map Interface Loading...</p>
              <p className="text-xs text-gray-400">Metropolis, Gotham City Areas</p>
            </div>
          </Card>
        </section>

        {/* Action Section */}
        <section className="bg-green-600 rounded-3xl p-12 text-white text-center space-y-6">
          <BookOpen className="h-12 w-12 mx-auto" />
          <h2 className="text-4xl font-bold">Ready to take action?</h2>
          <p className="text-green-50 text-xl max-w-2xl mx-auto">
            Reducing plastic waste starts with small choices. Join our community in making a difference today.
          </p>
          <div className="flex justify-center gap-4">
            <Button size="lg" variant="secondary" className="bg-white text-green-700 hover:bg-green-50">Download Guide</Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-green-700">Find Centres</Button>
          </div>
        </section>

      </main>

      <footer className="bg-white border-t py-12 px-4 text-center">
        <p className="text-gray-500">© 2026 Know Your Plastic. Built for Awareness.</p>
      </footer>
    </div>
  );
}
