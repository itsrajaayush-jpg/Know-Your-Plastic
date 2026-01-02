import { motion } from "framer-motion";
import { Recycle, Trash2, AlertCircle, CheckCircle2 } from "lucide-react";
import type { PlasticType } from "@shared/schema";

interface PlasticCardProps {
  plastic: PlasticType;
  index?: number;
}

export function PlasticCard({ plastic, index = 0 }: PlasticCardProps) {
  const isRecyclable = plastic.recyclability.toLowerCase().includes("highly");
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="bg-card hover:bg-card/50 border border-border/50 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col h-full group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-secondary to-white flex items-center justify-center border border-secondary shadow-inner">
             {/* Recycling Triangle SVG Symbol */}
            <div className="flex flex-col items-center justify-center text-primary font-bold">
              <Recycle className="w-8 h-8 opacity-20 absolute" />
              <span className="text-2xl z-10">{plastic.code}</span>
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-1 shadow-sm border border-border">
            {isRecyclable ? (
              <CheckCircle2 className="w-5 h-5 text-green-500 fill-green-100" />
            ) : (
              <AlertCircle className="w-5 h-5 text-amber-500 fill-amber-100" />
            )}
          </div>
        </div>
        <div className="bg-secondary/50 px-3 py-1 rounded-full text-xs font-bold text-secondary-foreground uppercase tracking-wider">
          {plastic.name}
        </div>
      </div>

      <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
        {plastic.name}
      </h3>
      
      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
        {plastic.description}
      </p>

      <div className="mt-auto space-y-4 pt-4 border-t border-dashed border-border">
        <div>
          <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-1 block">
            Where it's found
          </span>
          <div className="flex flex-wrap gap-1">
            {plastic.commonProducts.slice(0, 3).map((prod, i) => (
              <span key={i} className="text-xs bg-muted px-2 py-1 rounded-md text-muted-foreground">
                {prod}
              </span>
            ))}
          </div>
        </div>

        <div>
           <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-1 block">
            How to Dispose
          </span>
          <div className="flex items-center gap-2 text-sm text-foreground bg-green-50 p-2 rounded-lg border border-green-100">
            <Trash2 className="w-4 h-4 text-green-600" />
            {plastic.disposalMethod}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
