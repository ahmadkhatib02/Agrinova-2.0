import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Home, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="glass-card rounded-2xl p-8 text-center max-w-md w-full">
        <div className="w-20 h-20 rounded-full gradient-secondary flex items-center justify-center mx-auto mb-6">
          <AlertCircle className="h-10 w-10 text-accent-foreground" />
        </div>
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
          404
        </h1>
        <h2 className="text-xl font-semibold mb-2">Page not found</h2>
        <p className="text-muted-foreground mb-6">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/">
          <Button className="gradient-primary hover:opacity-90 text-primary-foreground font-semibold neon-glow">
            <Home className="h-4 w-4 mr-2" />
            Back to Plants
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
