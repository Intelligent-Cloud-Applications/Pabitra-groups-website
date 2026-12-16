import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background">
      <div className="w-full max-w-md mx-4 p-6 bg-card text-card-foreground shadow-sm rounded-lg border">
        <div className="flex items-center gap-3 mb-4">
          <AlertCircle className="h-8 w-8 text-destructive" />
          <h1 className="text-2xl font-bold">404 - Page Not Found</h1>
        </div>
        <p className="text-muted-foreground mb-6">
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link 
          href="/" 
          className="px-6 py-3 bg-[#f97316] text-white font-medium rounded-lg hover:bg-[#e86005] transition-colors"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
