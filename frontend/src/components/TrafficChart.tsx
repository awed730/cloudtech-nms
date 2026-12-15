import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { time: "00", traffic: 120 },
  { time: "04", traffic: 260 },
  { time: "08", traffic: 450 },
  { time: "12", traffic: 700 },
  { time: "16", traffic: 550 },
  { time: "20", traffic: 900 },
];

export default function TrafficChart() {
  return (
    <ResponsiveContainer
      width="100%"
      height={300}
    >
      <LineChart data={data}>
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />

        <Line
          type="monotone"
          dataKey="traffic"
          stroke="#22c55e"
          strokeWidth={3}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}