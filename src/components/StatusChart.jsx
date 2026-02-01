import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const StatusChart = ({ companies }) => {
  const statusCount = [
    "Applied",
    "Online Test",
    "Interview",
    "Offer",
    "Rejected",
  ].map((status) => ({
    status,
    count: companies.filter((c) => c.status === status).length,
  }));

  return (
    <div style={{ width: "100%", height: 300 }}>
      <ResponsiveContainer>
        <BarChart data={statusCount}>
          <XAxis dataKey="status" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatusChart;
