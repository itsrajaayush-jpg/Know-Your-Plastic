import { useQuery } from "@tanstack/react-query";
import { PlasticType, Module } from "@shared/schema";
import { api } from "@shared/routes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Recycle, Info, AlertTriangle, BookOpen } from "lucide-react";
import { Link } from "wouter";

export default function LearnPage() {
  const { data: plastics } = useQuery<PlasticType[]>({ 
    queryKey: [api.plastics.list.path] 
  });

  const { data: learningModules } = useQuery<Module[]>({ 
    queryKey: [api.modules.list.path] 
  });

  return (
    <div className="min-h-screen bg-[#f0f9f4] p-6">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex items-center gap-4">
          <Link href="/">
            <button className="text-green-700 hover:underline">← Back Home</button>
          </Link>
          <h1 className="text-4xl font-bold text-gray-900">Plastic Awareness</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Info className="h-6 w-6 text-blue-500" />
                The Basics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {learningModules?.filter(m => m.category === "Basics").map(m => (
                  <AccordionItem key={m.id} value={`item-${m.id}`}>
                    <AccordionTrigger>{m.title}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground whitespace-pre-wrap">
                      {m.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="h-6 w-6 text-amber-500" />
                Myth Busting
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {learningModules?.filter(m => m.category === "Myths").map(m => (
                  <AccordionItem key={m.id} value={`item-${m.id}`}>
                    <AccordionTrigger>{m.title}</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground whitespace-pre-wrap">
                      {m.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>

        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-center">The 7 Plastic Types</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {plastics?.map((p) => (
              <Card key={p.id} className="hover-elevate border-2 border-green-50">
                <CardHeader className="text-center pb-2">
                  <div className="text-4xl mb-2">♳ {p.code}</div>
                  <CardTitle>{p.name}</CardTitle>
                  <p className="text-xs font-bold text-green-600 uppercase tracking-wider">{p.recyclability}</p>
                </CardHeader>
                <CardContent className="text-sm space-y-4">
                  <p className="text-muted-foreground">{p.description}</p>
                  <div>
                    <h4 className="font-bold text-xs uppercase text-gray-400 mb-1">Common Products</h4>
                    <p>{p.commonProducts.join(", ")}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                    <h4 className="font-bold text-xs uppercase text-green-700 mb-1">How to Dispose</h4>
                    <p className="text-xs text-green-800">{p.disposalMethod}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-green-600 rounded-3xl p-10 text-white text-center">
          <BookOpen className="h-10 w-10 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Take Action Today</h2>
          <p className="max-w-2xl mx-auto mb-8 text-green-50">
            Now that you understand the types of plastic, check our disposal guide to see how to handle specific household items.
          </p>
          <Link href="/disposal">
            <button className="bg-white text-green-700 px-8 py-3 rounded-full font-bold hover:bg-green-50 transition-colors">
              Go to Disposal Guide
            </button>
          </Link>
        </section>
      </div>
    </div>
  );
}
