// Mock data for the Agrinova MVP

export const mockCategories = [
  {
    id: "1",
    name: "Tomato",
    idealPhMin: 6.0,
    idealPhMax: 7.0,
    idealHumidityMin: 60,
    idealHumidityMax: 80,
    idealNMin: 150,
    idealNMax: 200,
    idealPMin: 40,
    idealPMax: 60,
    idealKMin: 180,
    idealKMax: 250,
  },
  {
    id: "2", 
    name: "Basil",
    idealPhMin: 6.0,
    idealPhMax: 7.5,
    idealHumidityMin: 50,
    idealHumidityMax: 70,
    idealNMin: 100,
    idealNMax: 150,
    idealPMin: 30,
    idealPMax: 50,
    idealKMin: 120,
    idealKMax: 180,
  },
  {
    id: "3",
    name: "Rose",
    idealPhMin: 6.5,
    idealPhMax: 7.2,
    idealHumidityMin: 40,
    idealHumidityMax: 60,
    idealNMin: 120,
    idealNMax: 180,
    idealPMin: 35,
    idealPMax: 55,
    idealKMin: 150,
    idealKMax: 200,
  },
  {
    id: "4",
    name: "Succulent",
    idealPhMin: 6.8,
    idealPhMax: 7.8,
    idealHumidityMin: 20,
    idealHumidityMax: 40,
    idealNMin: 50,
    idealNMax: 100,
    idealPMin: 20,
    idealPMax: 40,
    idealKMin: 80,
    idealKMax: 120,
  },
];

export const mockPlants = [
  {
    id: "1",
    name: "Cherry Tom",
    category: "Tomato",
    status: "healthy" as const,
    createdAt: "2024-01-15T10:00:00Z",
    lastReading: {
      timestamp: "2024-01-20T14:30:00Z",
      ph: 6.5,
      humidity: 70,
      npk: {
        n: 175,
        p: 45,
        k: 200,
      },
    },
  },
  {
    id: "2", 
    name: "Sweet Basil",
    category: "Basil",
    status: "attention" as const,
    createdAt: "2024-01-10T09:00:00Z",
    lastReading: {
      timestamp: "2024-01-20T14:30:00Z",
      ph: 5.8, // Below ideal range
      humidity: 55,
      npk: {
        n: 125,
        p: 35,
        k: 140,
      },
    },
  },
  {
    id: "3",
    name: "Garden Rose",
    category: "Rose", 
    status: "healthy" as const,
    createdAt: "2024-01-12T11:00:00Z",
    lastReading: {
      timestamp: "2024-01-20T14:30:00Z",
      ph: 6.8,
      humidity: 50,
      npk: {
        n: 150,
        p: 40,
        k: 175,
      },
    },
  },
];

// Generate mock sensor readings for charts (7 days)
export const generateMockReadings = (plantId: string, metric: 'ph' | 'humidity' | 'n' | 'p' | 'k') => {
  const readings = [];
  const now = new Date();
  
  // Base values for different metrics and plants
  const baseValues: Record<string, Record<string, number>> = {
    "1": { ph: 6.5, humidity: 70, n: 175, p: 45, k: 200 }, // Cherry Tom
    "2": { ph: 6.2, humidity: 55, n: 125, p: 35, k: 140 }, // Sweet Basil
    "3": { ph: 6.8, humidity: 50, n: 150, p: 40, k: 175 }, // Garden Rose
  };
  
  const baseValue = baseValues[plantId]?.[metric] || 50;
  
  // Generate 168 readings (7 days * 24 hours)
  for (let i = 168; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    // Add some realistic variation
    const variation = (Math.random() - 0.5) * (baseValue * 0.1);
    const value = Math.max(0, baseValue + variation);
    
    readings.push({
      timestamp: timestamp.toISOString(),
      value: Math.round(value * 10) / 10, // Round to 1 decimal
    });
  }
  
  return readings;
};