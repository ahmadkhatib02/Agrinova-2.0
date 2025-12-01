// src/components/AddPlantDialog.tsx
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { detectPlantDisease } from "@/lib/plantAPI";
import { ImageIcon, Loader2, Stethoscope } from "lucide-react";

interface AddPlantDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAddPlant: (plant: {
    name: string;
    category: string; // this becomes "type" in backend
    photoFile?: File | null;
    diseasePrediction?: string | null;
    diseaseAdvice?: string | null;
  }) => void;
}

const AddPlantDialog = ({
  open,
  onOpenChange,
  onAddPlant,
}: AddPlantDialogProps) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string>("");
  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const [diseaseLoading, setDiseaseLoading] = useState(false);
  const [diseaseError, setDiseaseError] = useState<string | null>(null);
  const [diseasePrediction, setDiseasePrediction] = useState<string | null>(
    null
  );
  const [diseaseAdvice, setDiseaseAdvice] = useState<string | null>(null);

  const [saving, setSaving] = useState(false);

  const resetState = () => {
    setName("");
    setCategory("");
    setPhotoFile(null);
    setDiseaseLoading(false);
    setDiseaseError(null);
    setDiseasePrediction(null);
    setDiseaseAdvice(null);
    setSaving(false);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoFile(file);
    // reset old disease result if user picks a new photo
    setDiseasePrediction(null);
    setDiseaseAdvice(null);
    setDiseaseError(null);
  };

  // Manual “Run check” button
  const handleDiseaseCheck = async () => {
    if (!photoFile) return;

    try {
      setDiseaseLoading(true);
      setDiseaseError(null);
      setDiseasePrediction(null);
      setDiseaseAdvice(null);

      const res = await detectPlantDisease(photoFile);
      // backend returns { prediction, advice }
      setDiseasePrediction(res.prediction ?? null);
      setDiseaseAdvice(res.advice ?? null);
    } catch (err: any) {
      console.error("Disease detection error:", err);
      setDiseaseError(err.message || "Failed to detect disease");
    } finally {
      setDiseaseLoading(false);
    }
  };

  // 🔹 Auto-call disease detection if photo exists & we have no prediction yet
  const handleAdd = async () => {
    if (!name.trim() || !category) return;

    setSaving(true);

    let finalPrediction = diseasePrediction;
    let finalAdvice = diseaseAdvice;

    if (photoFile && !finalPrediction && !diseaseLoading) {
      try {
        setDiseaseError(null);
        const res = await detectPlantDisease(photoFile);
        finalPrediction = res.prediction ?? null;
        finalAdvice = res.advice ?? null;
      } catch (err: any) {
        console.error("Disease detection error (auto on add):", err);
        // optional: show a small error but still allow creation
        setDiseaseError("Could not run disease detection, plant was still added.");
      }
    }

    onAddPlant({
      name: name.trim(),
      category,
      photoFile,
      diseasePrediction: finalPrediction,
      diseaseAdvice: finalAdvice,
    });

    setSaving(false);
    resetState();
  };

  const canDetect = !!photoFile && !diseaseLoading;

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) resetState();
        onOpenChange(o);
      }}
    >
      <DialogContent className="glass-card border-0 max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Add Plant
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          {/* Name */}
          <div className="space-y-2">
            <Label htmlFor="plant-name">Plant name</Label>
            <Input
              id="plant-name"
              placeholder="Cherry Tom"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="glass-card border-glass-border"
            />
          </div>

          {/* Category (will become backend type) */}
          <div className="space-y-2">
            <Label>Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="glass-card border-glass-border">
                <SelectValue placeholder="Select plant type" />
              </SelectTrigger>
              <SelectContent className="glass-card border-glass-border">
                <SelectItem value="Tomato">Tomato</SelectItem>
                <SelectItem value="Basil">Basil</SelectItem>
                <SelectItem value="Rose">Rose</SelectItem>
                <SelectItem value="Cucumber">Cucumber</SelectItem>
                <SelectItem value="Pepper">Pepper</SelectItem>
                <SelectItem value="Other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Image upload */}
          <div className="space-y-2">
            <Label>Plant image (optional)</Label>
            <div className="flex items-center gap-3">
              <Button
                type="button"
                variant="outline"
                className="glass-card border-glass-border"
                onClick={() =>
                  document.getElementById("plant-image-input")?.click()
                }
              >
                <ImageIcon className="h-4 w-4 mr-2" />
                {photoFile ? "Change image" : "Upload image"}
              </Button>
              {photoFile && (
                <p className="text-xs text-muted-foreground truncate max-w-[180px]">
                  {photoFile.name}
                </p>
              )}
            </div>
            <input
              id="plant-image-input"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
          </div>

          {/* Disease detection section – only if image is present */}
          {photoFile && (
            <div className="space-y-2 rounded-xl border border-dashed border-primary/30 p-3 glass-card">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Stethoscope className="h-4 w-4 text-primary" />
                  <p className="text-sm font-medium">Disease detection</p>
                </div>
                <Button
                  type="button"
                  size="sm"
                  disabled={!canDetect}
                  onClick={handleDiseaseCheck}
                  className="px-3 py-1 text-xs"
                >
                  {diseaseLoading ? (
                    <>
                      <Loader2 className="h-3 w-3 mr-1 animate-spin" />
                      Checking...
                    </>
                  ) : (
                    "Run check"
                  )}
                </Button>
              </div>

              {diseaseError && (
                <p className="text-xs text-destructive mt-1">{diseaseError}</p>
              )}

              {diseasePrediction && (
                <div className="mt-2 space-y-1 text-xs">
                  <p className="font-semibold">Prediction:</p>
                  <p className="text-muted-foreground">{diseasePrediction}</p>
                  {diseaseAdvice && (
                    <>
                      <p className="font-semibold mt-2">Advice:</p>
                      <p className="text-muted-foreground">{diseaseAdvice}</p>
                    </>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        <DialogFooter className="mt-4">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              resetState();
              onOpenChange(false);
            }}
            className="mr-2"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleAdd}
            disabled={!name.trim() || !category || saving}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {saving ? "Adding..." : "Add plant"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddPlantDialog;
