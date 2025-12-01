// src/pages/PlantDashboard.tsx
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { getPlant } from "@/lib/plantAPI";
import { mockCategories, generateMockReadings } from "@/lib/mockData";
import { Leaf, Droplets, TrendingUp } from "lucide-react";
import PlantHealthDiagnosis from "@/components/PlantHealthDiagnosis";
import SensorChart from "@/components/SensorChart";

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
  const [activeTab, setActiveTab] = useState("all");

  const [plant, setPlant] = useState<PlantFromApi | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Get ideal ranges based on plant type
  const getIdealRanges = () => {
    const category = mockCategories.find((cat) => cat.name === plant?.type);
    if (category) {
      return {
        ph: { min: category.idealPhMin, max: category.idealPhMax },
        humidity: { min: category.idealHumidityMin, max: category.idealHumidityMax },
        n: { min: category.idealNMin, max: category.idealNMax },
        p: { min: category.idealPMin, max: category.idealPMax },
        k: { min: category.idealKMin, max: category.idealKMax },
      };
    }
    // Default ranges if category not found
    return {
      ph: { min: 6.5, max: 7.2 },
      humidity: { min: 40, max: 60 },
      n: { min: 120, max: 180 },
      p: { min: 35, max: 55 },
      k: { min: 150, max: 200 },
    };
  };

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

        const res = await getPlant(id);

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

  // Calculate progress percentage for Measured vs Ideal
  const calculateProgress = (current: number, min: number, max: number) => {
    const range = max - min;
    const position = current - min;
    const percentage = (position / range) * 100;
    return Math.max(0, Math.min(100, percentage));
  };

  // Generate mock chart data
  const getChartData = (metric: "ph" | "humidity" | "n" | "p" | "k") => {
    if (!plant) return [];
    return generateMockReadings(plant._id, metric);
  };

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
        {error && <p className="text-sm text-muted-foreground mb-4">{error}</p>}
        <Button onClick={() => navigate("/plants")}>Back to Plants</Button>
      </div>
    );
  }

  const idealRanges = getIdealRanges();

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="glass-card sticky top-0 z-40 px-6 py-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted-foreground mb-1">
              <Link to="/plants" className="hover:underline">← Back to plants</Link>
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

      <div className="px-6 space-y-6">
        {/* AI Health Diagnosis */}
        <PlantHealthDiagnosis plantId={plant._id} plantName={plant.name} />

        {/* Sensor Data Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Card className="glass-card border-0">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <p className="text-sm text-muted-foreground uppercase">pH Level</p>
              </div>
              <p className="text-4xl font-bold">{plant.ph.toFixed(1)}</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Droplets className="w-4 h-4 text-accent" />
                <p className="text-sm text-muted-foreground uppercase">Humidity</p>
              </div>
              <p className="text-4xl font-bold">{plant.humidity}%</p>
            </CardContent>
          </Card>
        </div>

        {/* NPK Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card className="glass-card border-0">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <p className="text-sm text-muted-foreground font-medium">N</p>
              </div>
              <p className="text-3xl font-bold">{plant.Nitrogen}</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-orange-500" />
                <p className="text-sm text-muted-foreground font-medium">P</p>
              </div>
              <p className="text-3xl font-bold">{plant.Phosphorus}</p>
            </CardContent>
          </Card>

          <Card className="glass-card border-0">
            <CardContent className="pt-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-red-500" />
                <p className="text-sm text-muted-foreground font-medium">K</p>
              </div>
              <p className="text-3xl font-bold">{plant.Potassium}</p>
            </CardContent>
          </Card>
        </div>

        {/* Measured vs Ideal Section */}
        <Card className="glass-card border-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Measured vs Ideal
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* pH Level */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">pH Level</p>
                  <p className="text-sm text-muted-foreground">
                    Current: {plant.ph.toFixed(1)} | Ideal: {idealRanges.ph.min}-{idealRanges.ph.max}
                  </p>
                </div>
              </div>
              <Progress
                value={calculateProgress(plant.ph, idealRanges.ph.min, idealRanges.ph.max)}
                className="h-2"
              />
            </div>

            {/* Humidity */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Humidity</p>
                  <p className="text-sm text-muted-foreground">
                    Current: {plant.humidity}% | Ideal: {idealRanges.humidity.min}-{idealRanges.humidity.max}%
                  </p>
                </div>
              </div>
              <Progress
                value={calculateProgress(plant.humidity, idealRanges.humidity.min, idealRanges.humidity.max)}
                className="h-2"
              />
            </div>
          </CardContent>
        </Card>

        {/* Charts Section with Tabs */}
        <div className="space-y-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-4 bg-background/50 border border-glass-border">
              <TabsTrigger 
                value="all" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:font-semibold"
              >
                All
              </TabsTrigger>
              <TabsTrigger 
                value="ph" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:font-semibold"
              >
                pH Level
              </TabsTrigger>
              <TabsTrigger 
                value="humidity" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:font-semibold"
              >
                Humidity
              </TabsTrigger>
              <TabsTrigger 
                value="npk" 
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:font-semibold"
              >
                NPK
              </TabsTrigger>
            </TabsList>

              {/* All Charts */}
              <TabsContent value="all" className="space-y-6 mt-6">
                <SensorChart
                  title="pH Level (7 Days)"
                  data={getChartData("ph")}
                  idealMin={idealRanges.ph.min}
                  idealMax={idealRanges.ph.max}
                  color="#10b981"
                  unit=""
                />
                <SensorChart
                  title="Humidity (7 Days)"
                  data={getChartData("humidity")}
                  idealMin={idealRanges.humidity.min}
                  idealMax={idealRanges.humidity.max}
                  color="#06b6d4"
                  unit="%"
                />
                <SensorChart
                  title="Nitrogen (N) - 7 Days"
                  data={getChartData("n")}
                  idealMin={idealRanges.n.min}
                  idealMax={idealRanges.n.max}
                  color="#10b981"
                  unit="ppm"
                />
                <SensorChart
                  title="Phosphorus (P) - 7 Days"
                  data={getChartData("p")}
                  idealMin={idealRanges.p.min}
                  idealMax={idealRanges.p.max}
                  color="#f97316"
                  unit="ppm"
                />
                <SensorChart
                  title="Potassium (K) - 7 Days"
                  data={getChartData("k")}
                  idealMin={idealRanges.k.min}
                  idealMax={idealRanges.k.max}
                  color="#ef4444"
                  unit="ppm"
                />
              </TabsContent>

              {/* pH Level Chart */}
              <TabsContent value="ph" className="mt-6">
                <SensorChart
                  title="pH Level (7 Days)"
                  data={getChartData("ph")}
                  idealMin={idealRanges.ph.min}
                  idealMax={idealRanges.ph.max}
                  color="#10b981"
                  unit=""
                />
              </TabsContent>

              {/* Humidity Chart */}
              <TabsContent value="humidity" className="mt-6">
                <SensorChart
                  title="Humidity (7 Days)"
                  data={getChartData("humidity")}
                  idealMin={idealRanges.humidity.min}
                  idealMax={idealRanges.humidity.max}
                  color="#06b6d4"
                  unit="%"
                />
              </TabsContent>

              {/* NPK Charts */}
              <TabsContent value="npk" className="space-y-6 mt-6">
                <SensorChart
                  title="Nitrogen (N) - 7 Days"
                  data={getChartData("n")}
                  idealMin={idealRanges.n.min}
                  idealMax={idealRanges.n.max}
                  color="#10b981"
                  unit="ppm"
                />
                <SensorChart
                  title="Phosphorus (P) - 7 Days"
                  data={getChartData("p")}
                  idealMin={idealRanges.p.min}
                  idealMax={idealRanges.p.max}
                  color="#f97316"
                  unit="ppm"
                />
                <SensorChart
                  title="Potassium (K) - 7 Days"
                  data={getChartData("k")}
                  idealMin={idealRanges.k.min}
                  idealMax={idealRanges.k.max}
                  color="#ef4444"
                  unit="ppm"
                />
              </TabsContent>
            </Tabs>
        </div>
      </div>
    </div>
  );
};

export default PlantDashboard;
