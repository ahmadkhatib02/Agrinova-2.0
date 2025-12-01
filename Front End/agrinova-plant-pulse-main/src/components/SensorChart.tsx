import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface SensorChartProps {
  title: string;
  data: Array<{
    timestamp: string;
    value: number;
  }>;
  idealMin?: number;
  idealMax?: number;
  color: string;
  unit: string;
}

const SensorChart = ({ title, data, idealMin, idealMax, color, unit }: SensorChartProps) => {
  // Format data for recharts
  const chartData = data.map((reading) => ({
    time: new Date(reading.timestamp).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
    }),
    value: reading.value,
  }));

  return (
    <Card className="glass-card border-0">
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="time" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tick={{ fill: "hsl(var(--muted-foreground))" }}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tick={{ fill: "hsl(var(--muted-foreground))" }}
                tickFormatter={(value) => `${value}${unit}`}
              />
              
              {/* Ideal range bands */}
              {idealMin && idealMax && (
                <>
                  <ReferenceLine 
                    y={idealMin} 
                    stroke="hsl(var(--success))" 
                    strokeDasharray="5 5" 
                    strokeOpacity={0.6}
                  />
                  <ReferenceLine 
                    y={idealMax} 
                    stroke="hsl(var(--success))" 
                    strokeDasharray="5 5" 
                    strokeOpacity={0.6}
                  />
                </>
              )}
              
              <Line
                type="monotone"
                dataKey="value"
                stroke={color}
                strokeWidth={3}
                dot={false}
                activeDot={{ 
                  r: 6, 
                  fill: color,
                  stroke: "hsl(var(--background))",
                  strokeWidth: 2
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {/* Legend */}
        {idealMin && idealMax && (
          <div className="flex justify-between text-xs text-muted-foreground mt-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 bg-success rounded-full" />
              <span>Ideal Range: {idealMin}{unit} - {idealMax}{unit}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-0.5 rounded-full" style={{ backgroundColor: color }} />
              <span>Measured</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SensorChart;