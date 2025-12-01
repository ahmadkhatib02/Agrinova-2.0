import { Link } from "react-router-dom";
import { Leaf, Droplets, Activity, MoreVertical, Trash2, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useState } from "react";

export type PlantStatus = "healthy" | "attention" | "critical";

export interface Plant {
  id: string;
  name: string;
  category: string;
  status: PlantStatus;
  photoUrl?: string;

  ph: number;
  humidity: number;
  Nitrogen: number;
  Phosphorus: number;
  Potassium: number;
  npk?: string;

  
  diseasePrediction?: string | null;
  diseaseAdvice?: string | null;
}

interface PlantCardProps {
  plant: Plant;
  onDelete?: (plantId: string) => void;
}

const PlantCard = ({ plant, onDelete }: PlantCardProps) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const getStatusConfig = (status: PlantStatus) => {
    switch (status) {
      case "healthy":
        return { label: "Healthy", className: "status-healthy", icon: Activity };
      case "attention":
        return { label: "Attention", className: "status-attention", icon: Activity };
      case "critical":
        return { label: "Critical", className: "status-critical", icon: Activity };
      default:
        return { label: "Unknown", className: "bg-muted text-muted-foreground", icon: Activity };
    }
  };

  const statusConfig = getStatusConfig(plant.status ?? "healthy");
  const StatusIcon = statusConfig.icon;

  const handleDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setShowDeleteDialog(true);
  };

  const confirmDelete = () => {
    onDelete?.(plant.id);
    setShowDeleteDialog(false);
  };

  const npkString =
    plant.npk ??
    `${plant.Nitrogen ?? 0}-${plant.Phosphorus ?? 0}-${plant.Potassium ?? 0}`;

  return (
    <>
      <div className="glass-card rounded-2xl p-6 transition-smooth hover:scale-[1.02] hover:accent-glow relative">
        <Link to={`/plant/${plant.id}`} className="block">
          <div className="flex items-start gap-4">
            {/* Plant Image/Icon */}
            <div className="w-16 h-16 rounded-xl gradient-secondary flex items-center justify-center flex-shrink-0">
              {plant.photoUrl ? (
                <img
                  src={plant.photoUrl}
                  alt={plant.name}
                  className="w-full h-full rounded-xl object-cover"
                />
              ) : (
                <Leaf className="h-8 w-8 text-accent-foreground" />
              )}
            </div>

            {/* Plant Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 mb-2">
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-lg leading-tight">{plant.name}</h3>
                  <p className="text-sm text-muted-foreground">{plant.category}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={`${statusConfig.className} text-xs font-medium px-2 py-1 rounded-full`}>
                    <StatusIcon className="h-3 w-3 mr-1" />
                    {statusConfig.label}
                  </Badge>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                  pH{" "}
                  {Number.isFinite(plant.ph)
                    ? plant.ph.toFixed(1)
                    : String(plant.ph)}
                </div>
                <div className="flex items-center gap-1">
                  <Droplets className="h-3 w-3 text-accent" />
                  {plant.humidity}% RH
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-warning" />
                  NPK {npkString}
                </div>
              </div>

              {/* 🧪 Disease insight section */}
              {plant.diseasePrediction && (
                <div className="mt-3 rounded-lg bg-accent/5 border border-accent/30 px-3 py-2 text-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <AlertTriangle className="h-3 w-3 text-accent" />
                    <span className="font-semibold">Disease insight</span>
                  </div>
                  <p className="text-muted-foreground break-words">
                    <span className="font-medium">Prediction:</span>{" "}
                    {plant.diseasePrediction}
                  </p>
                  {plant.diseaseAdvice && (
                    <p className="text-muted-foreground mt-1 break-words">
                      <span className="font-medium">Advice:</span>{" "}
                      {plant.diseaseAdvice}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </Link>

        {/* Delete Menu */}
        {onDelete && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="sm"
                className="absolute top-2 right-2 h-8 w-8 p-0 hover:bg-muted/50"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="glass-card border-glass-border"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              <DropdownMenuItem
                className="text-destructive hover:bg-destructive/10 hover:text-destructive cursor-pointer"
                onClick={handleDelete}
              >
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Plant
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent className="glass-card border-0">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-destructive">
              Delete Plant
            </AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete &quot;{plant.name}&quot;? This
              action cannot be undone and will remove all associated sensor
              data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="glass-card border-glass-border hover:bg-muted/50">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
            >
              Delete Plant
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default PlantCard;
