import { usePlastics } from "@/hooks/use-plastics";
import { useModules } from "@/hooks/use-modules";
import { PlasticCard } from "@/components/PlasticCard";
import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Skeleton } from "@/components/ui/skeleton";
import { HelpCircle, AlertTriangle, BookOpen, Layers } from "lucide-react";

export default function Learn() {
  const { data: plastics, isLoading: loadingPlastics } = usePlastics();
  const { data: modules, isLoading: loadingModules } = useModules();

  return (
    <div className="min-h-screen bg-background pb-24 pt-8 md:pt-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="mb-12 text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Plastic Awareness</h1>
        <p className="text-lg text-muted-foreground">
          Educate yourself about different types of plastics, debunk common myths, and learn how to take action.
        </p>
      </div>

      {/* Modules - FAQ / Myths */}
      <section className="mb-20">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-accent/20 rounded-lg text-accent-foreground">
            <BookOpen className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-bold">Key Concepts</h2>
        </div>

        {loadingModules ? (
          <div className="space-y-4">
            <Skeleton className="h-16 w-full rounded-xl" />
            <Skeleton className="h-16 w-full rounded-xl" />
            <Skeleton className="h-16 w-full rounded-xl" />
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2 text-primary">
                <HelpCircle className="w-5 h-5" /> Basics & Facts
              </h3>
              <Accordion type="single" collapsible className="w-full">
                {modules?.filter(m => m.category === "Basics").map((module) => (
                  <AccordionItem key={module.id} value={`item-${module.id}`} className="border-b-0 mb-4">
                    <AccordionTrigger className="bg-white px-6 py-4 rounded-xl hover:no-underline hover:bg-white/50 border border-border data-[state=open]:rounded-b-none data-[state=open]:border-b-0 shadow-sm text-left">
                      {module.title}
                    </AccordionTrigger>
                    <AccordionContent className="bg-white/80 px-6 py-4 rounded-b-xl border border-t-0 border-border text-muted-foreground leading-relaxed">
                      {module.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>

            <div className="space-y-6">
              <h3 className="text-xl font-bold flex items-center gap-2 text-destructive">
                <AlertTriangle className="w-5 h-5" /> Myths Busted
              </h3>
              <Accordion type="single" collapsible className="w-full">
                {modules?.filter(m => m.category === "Myths").map((module) => (
                  <AccordionItem key={module.id} value={`item-${module.id}`} className="border-b-0 mb-4">
                    <AccordionTrigger className="bg-white px-6 py-4 rounded-xl hover:no-underline hover:bg-white/50 border border-border data-[state=open]:rounded-b-none data-[state=open]:border-b-0 shadow-sm text-left">
                      {module.title}
                    </AccordionTrigger>
                    <AccordionContent className="bg-white/80 px-6 py-4 rounded-b-xl border border-t-0 border-border text-muted-foreground leading-relaxed">
                      {module.content}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        )}
      </section>

      {/* Plastic Types Grid */}
      <section>
        <div className="flex items-center gap-3 mb-8">
           <div className="p-2 bg-primary/20 rounded-lg text-primary">
            <Layers className="w-6 h-6" />
          </div>
          <h2 className="text-3xl font-bold">The 7 Types of Plastic</h2>
        </div>
        
        {loadingPlastics ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(7)].map((_, i) => (
              <Skeleton key={i} className="h-[300px] w-full rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {plastics?.map((plastic, index) => (
              <PlasticCard key={plastic.id} plastic={plastic} index={index} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
