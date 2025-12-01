// src/pages/Plants.tsx
import { useState, useEffect } from "react";
import { Plus, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import PlantCard from "@/components/PlantCard";
import AddPlantDialog from "@/components/AddPlantDialog";

import {
  getAllPlants,
  getPlantsByUser,
  createPlant as apiCreatePlant,
  deletePlant as apiDeletePlant,
} from "@/lib/plantAPI";

// --------- Helpers: random NPK + pH/humidity ----------
function randomNPK() {
  return {
    Nitrogen: Math.floor(Math.random() * 100) + 100,   // 100–199
    Phosphorus: Math.floor(Math.random() * 70) + 30,   // 30–99
    Potassium: Math.floor(Math.random() * 150) + 100,  // 100–249
  };
}

function randomPhHumidity() {
  const phRaw = 5 + Math.random() * 2.5; // 5.0–7.5
  return {
    ph: Math.round(phRaw * 10) / 10,
    humidity: Math.floor(Math.random() * 41) + 40, // 40–80 %
  };
}

// --------- Types ----------
type PlantStatus = "healthy" | "attention" | "critical";

type UIPlant = {
  id: string;
  name: string;
  type: string;       // backend type
  category: string;   // UI label (same as type)
  ph: number;
  humidity: number;
  npk: string;
  Nitrogen: number;
  Phosphorus: number;
  Potassium: number;
  status: PlantStatus;
  photoUrl?: string;
  diseasePrediction?: string | null;
  diseaseAdvice?: string | null;
};

const Plants = () => {
  const [plants, setPlants] = useState<UIPlant[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load plants on mount
  useEffect(() => {
    const fetchPlants = async () => {
      try {
        setLoading(true);
        setError(null);

        const userId = localStorage.getItem("userId");

        const res = userId
          ? await getPlantsByUser(userId)
          : await getAllPlants();

        if (res.status !== "success") {
          throw new Error("Failed to load plants");
        }

        let data: any[] = res.data || [];

        if (userId) {
          data = data.filter((p) => p.userId === userId);
        }

        const mapped: UIPlant[] = data.map((p) => ({
          id: p._id,
          name: p.name,
          type: p.type,
          category: p.type || "General",
          ph: p.ph,
          humidity: p.humidity,
          npk: `${p.Nitrogen}-${p.Phosphorus}-${p.Potassium}`,
          Nitrogen: p.Nitrogen,
          Phosphorus: p.Phosphorus,
          Potassium: p.Potassium,
          status: (p.status as PlantStatus) || "healthy",
          // photo + disease fields can’t be restored from backend yet
        }));

        setPlants(mapped);
      } catch (err: any) {
        console.error("Error loading plants:", err);
        setError(err.message || "Failed to load plants");
      } finally {
        setLoading(false);
      }
    };

    fetchPlants();
  }, []);

  // Add plant: category from UI decides backend "type"
  const addPlant = async (newPlant: {
    name: string;
    category: string;
    photoFile?: File | null;
    diseasePrediction?: string | null;
    diseaseAdvice?: string | null;
  }) => {
    try {
      setError(null);
      const userId = localStorage.getItem("userId");
      if (!userId) {
        setError("You must be logged in to add plants.");
        return;
      }

      const { name, category, photoFile, diseasePrediction, diseaseAdvice } =
        newPlant;

      if (!name || !category) {
        setError("Please fill in the plant name and category.");
        return;
      }

      const type = category;
      const { ph, humidity } = randomPhHumidity();
      const { Nitrogen, Phosphorus, Potassium } = randomNPK();

      const res = await apiCreatePlant({
        name,
        type,
        ph,
        humidity,
        Nitrogen,
        Phosphorus,
        Potassium,
        userId,
      });

      if (res.status !== "success") {
        throw new Error(res.message || "Failed to create plant");
      }

      const p = res.data;

      const photoUrl = photoFile ? URL.createObjectURL(photoFile) : undefined;

      const plant: UIPlant = {
        id: p._id,
        name: p.name,
        type: p.type,
        category: p.type || "General",
        ph: p.ph,
        humidity: p.humidity,
        Nitrogen: p.Nitrogen,
        Phosphorus: p.Phosphorus,
        Potassium: p.Potassium,
        npk: `${p.Nitrogen}-${p.Phosphorus}-${p.Potassium}`,
        status: "healthy",
        photoUrl,
        diseasePrediction: diseasePrediction ?? null,
        diseaseAdvice: diseaseAdvice ?? null,
      };

      setPlants((prev) => [...prev, plant]);
      setIsAddDialogOpen(false);
    } catch (err: any) {
      console.error("Error adding plant:", err);
      setError(err.message || "Failed to add plant");
    }
  };

  const deletePlant = async (plantId: string) => {
    try {
      setError(null);
      await apiDeletePlant(plantId);
      setPlants((prev) => prev.filter((plant) => plant.id !== plantId));
    } catch (err: any) {
      console.error("Error deleting plant:", err);
      setError(err.message || "Failed to delete plant");
    }
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <header className="glass-card sticky top-0 z-40 px-6 py-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Plants
            </h1>
            <p className="text-sm text-muted-foreground">
              {plants.length} {plants.length === 1 ? "plant" : "plants"} monitored
            </p>
          </div>
          <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-lg font-bold text-primary-foreground">
            {plants.length}
          </div>
        </div>
      </header>

      <div className="px-6">
        {error && (
          <p className="text-sm text-destructive mb-4 text-center">{error}</p>
        )}
        {loading && (
          <p className="text-sm text-muted-foreground mb-4 text-center">
            Loading plants...
          </p>
        )}

        {!loading && plants.length > 0 ? (
          <div className="grid gap-4">
            {plants.map((plant) => (
              <PlantCard key={plant.id} plant={plant} onDelete={deletePlant} />
            ))}
          </div>
        ) : !loading ? (
          <div className="glass-card rounded-2xl p-8 text-center mt-12">
            <div className="w-20 h-20 rounded-full gradient-secondary flex items-center justify-center mx-auto mb-4">
              <Leaf className="h-10 w-10 text-accent-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No plants yet</h3>
            <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
              Add your first plant and connect your sensors to start tracking pH,
              humidity, and NPK levels.
            </p>
            <Button
              onClick={() => setIsAddDialogOpen(true)}
              className="gradient-primary hover:opacity-90 text-primary-foreground font-semibold neon-glow"
            >
              <Plus className="h-5 w-5 mr-2" />
              Add Your First Plant
            </Button>
          </div>
        ) : null}
      </div>

      <Button
        onClick={() => setIsAddDialogOpen(true)}
        className="fixed bottom-24 right-6 w-14 h-14 rounded-full gradient-primary hover:opacity-90 text-primary-foreground neon-glow shadow-lg"
        size="lg"
      >
        <Plus className="h-6 w-6" />
      </Button>

      <AddPlantDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        onAddPlant={addPlant}
      />
    </div>
  );
};

export default Plants;
