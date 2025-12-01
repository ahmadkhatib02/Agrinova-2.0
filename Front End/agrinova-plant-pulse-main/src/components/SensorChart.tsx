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
  // Format data for recharts - sample every 12 hours for cleaner display
  const sampledData = [];
  for (let i = 0; i < data.length; i += 12) {
    sampledData.push(data[i]);
  }
  
  const chartData = sampledData.map((reading) => {
    const date = new Date(reading.timestamp);
    const month = date.toLocaleDateString('en-US', { month: 'short' });
    const day = date.getDate();
    const hour = date.getHours();
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return {
      time: `${month} ${day}, ${displayHour.toString().padStart(2, '0')} ${ampm}`,
      value: reading.value,
    };
  });

  return (
    <Card className="glass-card border-0">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, left: 20, bottom: 30 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--muted))" opacity={0.3} />
              <XAxis 
                dataKey="time" 
                stroke="hsl(var(--muted-foreground))"
                fontSize={11}
                tick={{ fill: "hsl(var(--muted-foreground))" }}
                angle={-45}
                textAnchor="end"
                height={60}
              />
              <YAxis 
                stroke="hsl(var(--muted-foreground))"
                fontSize={11}
                tick={{ fill: "hsl(var(--muted-foreground))" }}
                tickFormatter={(value) => unit === 'ppm' ? `${value}${unit}` : unit === '%' ? `${value}${unit}` : `${value}${unit}`}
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
                strokeWidth={4}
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