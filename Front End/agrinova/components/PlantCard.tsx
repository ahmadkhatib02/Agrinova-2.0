import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import type { RootNavigationProp } from "@/types/navigation";

interface Plant {
  id: string;
  name: string;
  category: string;
  photoUrl?: string;
  status: "healthy" | "attention" | "critical";
  lastReading?: {
    timestamp: string;
    ph: number;
    humidity: number;
    npk: {
      n: number;
      p: number;
      k: number;
    };
  };
}

interface PlantCardProps {
  plant: Plant;
  onDelete?: (plantId: string) => void;
}

const PlantCard = ({ plant, onDelete }: PlantCardProps) => {
  const navigation = useNavigation<RootNavigationProp>();
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const getStatusConfig = (status: string) => {
    switch (status) {
      case "healthy":
        return {
          label: "Healthy",
          backgroundColor: "#dcfce7",
          textColor: "#16a34a",
          icon: "pulse",
        };
      case "attention":
        return {
          label: "Attention",
          backgroundColor: "#fef3c7",
          textColor: "#d97706",
          icon: "pulse",
        };
      case "critical":
        return {
          label: "Critical",
          backgroundColor: "#fee2e2",
          textColor: "#dc2626",
          icon: "pulse",
        };
      default:
        return {
          label: "Unknown",
          backgroundColor: "#f3f4f6",
          textColor: "#6b7280",
          icon: "pulse",
        };
    }
  };

  const statusConfig = getStatusConfig(plant.status);

  const handleDelete = () => {
    setShowMenu(false);
    setTimeout(() => {
      setShowDeleteDialog(true);
    }, 300);
  };

  const confirmDelete = () => {
    if (onDelete) {
      onDelete(plant.id);
    }
    setShowDeleteDialog(false);
  };

  const handleCardPress = () => {
    navigation.navigate("PlantDetail", { plantId: plant.id });
  };

  return (
    <>
      <TouchableOpacity
        style={styles.card}
        onPress={handleCardPress}
        activeOpacity={0.7}
      >
        <View style={styles.cardContent}>
          {/* Plant Image/Icon */}
          <View style={styles.imageContainer}>
            {plant.photoUrl ? (
              <Image
                source={{ uri: plant.photoUrl }}
                style={styles.plantImage}
                resizeMode="cover"
              />
            ) : (
              <Ionicons name="leaf" size={32} color="#10b981" />
            )}
          </View>

          {/* Plant Info */}
          <View style={styles.infoContainer}>
            <View style={styles.headerRow}>
              <View style={styles.nameContainer}>
                <Text style={styles.plantName} numberOfLines={1}>
                  {plant.name}
                </Text>
                <Text style={styles.plantCategory} numberOfLines={1}>
                  {plant.category}
                </Text>
              </View>
              <View
                style={[
                  styles.badge,
                  { backgroundColor: statusConfig.backgroundColor },
                ]}
              >
                <Ionicons
                  name={statusConfig.icon as any}
                  size={12}
                  color={statusConfig.textColor}
                  style={styles.badgeIcon}
                />
                <Text
                  style={[styles.badgeText, { color: statusConfig.textColor }]}
                >
                  {statusConfig.label}
                </Text>
              </View>
            </View>

            {/* Quick Stats */}
            {plant.lastReading && (
              <View style={styles.statsRow}>
                <View style={styles.stat}>
                  <View
                    style={[styles.statDot, { backgroundColor: "#22c55e" }]}
                  />
                  <Text style={styles.statText}>
                    pH {plant.lastReading.ph.toFixed(1)}
                  </Text>
                </View>
                <View style={styles.stat}>
                  <Ionicons name="water" size={12} color="#10b981" />
                  <Text style={styles.statText}>
                    {plant.lastReading.humidity}%
                  </Text>
                </View>
                <View style={styles.stat}>
                  <View
                    style={[styles.statDot, { backgroundColor: "#f59e0b" }]}
                  />
                  <Text style={styles.statText}>
                    NPK {plant.lastReading.npk.n}-{plant.lastReading.npk.p}-
                    {plant.lastReading.npk.k}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Delete Menu Button */}
        {onDelete && (
          <TouchableOpacity
            style={styles.menuButton}
            onPress={(e) => {
              e.stopPropagation();
              setShowMenu(true);
            }}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="ellipsis-vertical" size={20} color="#6b7280" />
          </TouchableOpacity>
        )}
      </TouchableOpacity>

      {/* Menu Modal */}
      <Modal
        visible={showMenu}
        transparent
        animationType="fade"
        onRequestClose={() => setShowMenu(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowMenu(false)}
        >
          <View style={styles.menuContainer}>
            <TouchableOpacity
              style={styles.menuItem}
              onPress={handleDelete}
              activeOpacity={0.7}
            >
              <Ionicons name="trash-outline" size={20} color="#dc2626" />
              <Text style={styles.menuItemText}>Delete Plant</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>

      {/* Delete Confirmation Dialog */}
      <Modal
        visible={showDeleteDialog}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDeleteDialog(false)}
      >
        <View style={styles.dialogOverlay}>
          <View style={styles.dialogContainer}>
            <Text style={styles.dialogTitle}>Delete Plant</Text>
            <Text style={styles.dialogDescription}>
              Are you sure you want to delete &quot;{plant.name}&quot;? This
              action cannot be undone and will remove all associated sensor
              data.
            </Text>
            <View style={styles.dialogButtons}>
              <TouchableOpacity
                style={[styles.dialogButton, styles.cancelButton]}
                onPress={() => setShowDeleteDialog(false)}
                activeOpacity={0.7}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.dialogButton, styles.deleteButton]}
                onPress={confirmDelete}
                activeOpacity={0.7}
              >
                <Text style={styles.deleteButtonText}>Delete Plant</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    position: "relative",
  },
  cardContent: {
    flexDirection: "row",
    gap: 16,
  },
  imageContainer: {
    width: 64,
    height: 64,
    borderRadius: 12,
    backgroundColor: "#dcfce7",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  plantImage: {
    width: "100%",
    height: "100%",
  },
  infoContainer: {
    flex: 1,
    minWidth: 0,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
    gap: 12,
  },
  nameContainer: {
    flex: 1,
    minWidth: 0,
  },
  plantName: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1f2937",
    marginBottom: 2,
  },
  plantCategory: {
    fontSize: 14,
    color: "#6b7280",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeIcon: {
    marginRight: 4,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "500",
  },
  statsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
  },
  stat: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statText: {
    fontSize: 12,
    color: "#6b7280",
  },
  menuButton: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  menuContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    minWidth: 200,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
  },
  menuItemText: {
    fontSize: 16,
    color: "#dc2626",
    fontWeight: "500",
  },
  dialogOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  dialogContainer: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    width: "100%",
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  dialogTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#dc2626",
    marginBottom: 12,
  },
  dialogDescription: {
    fontSize: 14,
    color: "#6b7280",
    lineHeight: 20,
    marginBottom: 24,
  },
  dialogButtons: {
    flexDirection: "row",
    gap: 12,
  },
  dialogButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  cancelButton: {
    backgroundColor: "#f3f4f6",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1f2937",
  },
  deleteButton: {
    backgroundColor: "#dc2626",
  },
  deleteButtonText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
});

export default PlantCard;
