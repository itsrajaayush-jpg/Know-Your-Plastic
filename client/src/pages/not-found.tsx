import { Link } from "wouter";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background p-4 text-center">
      <div className="w-24 h-24 bg-amber-100 rounded-full flex items-center justify-center mb-6">
        <AlertTriangle className="h-12 w-12 text-amber-600" />
      </div>
      
      <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4">404</h1>
      <h2 className="text-xl md:text-2xl font-semibold text-muted-foreground mb-8">
        Oops! We can't find that page.
      </h2>
      
      <p className="text-muted-foreground max-w-md mb-8">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>

      <Link href="/">
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-xl text-lg font-bold shadow-lg shadow-primary/20">
          Return Home
        </Button>
      </Link>
    </div>
  );
}
