import { motion } from "framer-motion";
import { ArrowRight, Recycle, Leaf, Globe, Search, MessageSquare } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="min-h-screen bg-background pb-24 md:pb-0">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 md:pt-32 md:pb-40">
        <div className="absolute inset-0 z-0">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl opacity-50" />
          <div className="absolute top-40 -left-20 w-72 h-72 bg-secondary/30 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="container relative z-10 mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-border shadow-sm mb-8">
              <Leaf className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Sustainable Living Starts Here</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6">
              Know Your <span className="text-primary relative inline-block">
                Plastic
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-accent opacity-60" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              Understand what you use, learn how to dispose of it responsibly, and join the movement for a cleaner planet.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/disposal">
                <button className="px-8 py-4 rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300 flex items-center gap-2">
                  <Search className="w-5 h-5" />
                  Check Disposal Guide
                </button>
              </Link>
              <Link href="/learn">
                <button className="px-8 py-4 rounded-full bg-white text-foreground border border-border text-lg font-bold shadow-sm hover:bg-secondary/20 hover:border-secondary transition-all duration-300">
                  Start Learning
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Cards */}
      <section className="py-16 md:py-24 bg-white/50 backdrop-blur-sm border-t border-border/50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Feature 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 rounded-3xl bg-green-50/50 border border-green-100 hover:border-green-200 hover:shadow-lg hover:shadow-green-100/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm border border-green-100">
                <Recycle className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Recycling Made Simple</h3>
              <p className="text-muted-foreground mb-6">
                Confused by symbols? Our guide breaks down the 7 types of plastic and tells you exactly what goes in the bin.
              </p>
              <Link href="/learn" className="text-green-700 font-bold flex items-center gap-1 group hover:gap-2 transition-all">
                Learn Types <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Feature 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 rounded-3xl bg-blue-50/50 border border-blue-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm border border-blue-100">
                <Search className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Smart Disposal Search</h3>
              <p className="text-muted-foreground mb-6">
                Type in any item like "Yoghurt Cup" or "Water Bottle" and get instant instructions on how to clean and dispose of it.
              </p>
              <Link href="/disposal" className="text-blue-700 font-bold flex items-center gap-1 group hover:gap-2 transition-all">
                Search Items <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            {/* Feature 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="p-8 rounded-3xl bg-orange-50/50 border border-orange-100 hover:border-orange-200 hover:shadow-lg hover:shadow-orange-100/50 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm border border-orange-100">
                <Globe className="w-7 h-7 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">Local Collection Points</h3>
              <p className="text-muted-foreground mb-6">
                Find the nearest recycling centres and specialised collection points in your neighbourhood with our interactive map.
              </p>
              <Link href="/map" className="text-orange-700 font-bold flex items-center gap-1 group hover:gap-2 transition-all">
                View Map <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <Link href="/stories">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="p-8 rounded-3xl bg-purple-50/50 border border-purple-100 hover:border-purple-200 hover:shadow-lg hover:shadow-purple-100/50 transition-all duration-300 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-sm border border-purple-100">
                  <MessageSquare className="w-7 h-7 text-purple-600" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">Success Stories</h3>
                <p className="text-muted-foreground mb-6">
                  See how others are making a difference and share your own journey towards a cleaner planet.
                </p>
                <span className="text-purple-700 font-bold flex items-center gap-1 group hover:gap-2 transition-all">
                  Read Stories <ArrowRight className="w-4 h-4" />
                </span>
              </motion.div>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 pattern-dots" />
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Ready to make a difference?</h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            Every piece of plastic properly recycled is a victory for our environment.
          </p>
          <Link href="/learn">
            <button className="px-8 py-3 rounded-xl bg-foreground text-background font-bold hover:bg-foreground/90 transition-colors">
              Start Your Journey
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
}
