// src/pages/PlantDashboard.tsx
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getPlant } from "@/lib/plantAPI";
import { Leaf, Droplets } from "lucide-react";

type PlantFromApi = {
  _id: string;
  name: string;
  type: string;
  ph: number;
  humidity: number;
  Nitrogen: number;
  Phosphorus: number;
  Potassium: number;
  userId: string;
};

const PlantDashboard = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [plant, setPlant] = useState<PlantFromApi | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPlant = async () => {
      if (!id) {
        setError("No plant id provided.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const res = await getPlant(id); // GET /api/v1/plants/:id

        if (res.status !== "success" || !res.data) {
          setPlant(null);
          setError("Plant not found.");
          return;
        }

        setPlant(res.data as PlantFromApi);
      } catch (err: any) {
        console.error("Error loading plant:", err);
        setError(err.message || "Failed to load plant.");
        setPlant(null);
      } finally {
        setLoading(false);
      }
    };

    fetchPlant();
  }, [id]);

  // ---- UI ----
  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <p className="text-sm text-muted-foreground">Loading plant...</p>
      </div>
    );
  }

  if (error || !plant) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background">
        <h1 className="text-2xl font-bold mb-4">Plant not found</h1>
        {error && (
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
        )}
        <Button onClick={() => navigate("/plants")}>Back to Plants</Button>
      </div>
    );
  }

  const npkString = `${plant.Nitrogen}-${plant.Phosphorus}-${plant.Potassium}`;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="glass-card sticky top-0 z-40 px-6 py-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground mb-1">
              <Link to="/plants" className="hover:underline">
                ← Back to plants
              </Link>
            </p>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {plant.name}
            </h1>
            <p className="text-sm text-muted-foreground">{plant.type}</p>
          </div>
          <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
            <Leaf className="w-6 h-6 text-primary-foreground" />
          </div>
        </div>
      </header>

      <div className="px-6 space-y-4">
        {/* Main stats card */}
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle>Current readings</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <div>
                <p className="text-muted-foreground">Soil pH</p>
                <p className="font-semibold">{plant.ph.toFixed(1)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Droplets className="w-4 h-4 text-accent" />
              <div>
                <p className="text-muted-foreground">Humidity</p>
                <p className="font-semibold">{plant.humidity}% RH</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-warning" />
              <div>
                <p className="text-muted-foreground">NPK</p>
                <p className="font-semibold">{npkString}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* You can add more cards here later for trends, alerts, etc. */}
      </div>
    </div>
  );
};

export default PlantDashboard;
