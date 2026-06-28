import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#dc2626",
  "#f59e0b",
  "#7c3aed",
];

function Analytics({ dashboard }) {
  const categoryData =
    dashboard.topCategories?.map((item) => ({
      name: item._id,
      value: item.count,
    })) || [];

  const statusData = [
    {
      name: "Reported",
      value: dashboard.reported,
    },
    {
      name: "Verified",
      value: dashboard.verified,
    },
    {
      name: "Resolved",
      value: dashboard.resolved,
    },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 mt-8">

      <div className="bg-white rounded-xl shadow p-5">

        <h2 className="font-bold text-xl mb-4">
          Issues by Category
        </h2>

        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <BarChart data={categoryData}>
            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>

      </div>

      <div className="bg-white rounded-xl shadow p-5">

        <h2 className="font-bold text-xl mb-4">
          Issue Status
        </h2>

        <ResponsiveContainer
          width="100%"
          height={300}
        >
          <PieChart>

            <Pie
              data={statusData}
              dataKey="value"
              outerRadius={100}
            >
              {statusData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={
                    COLORS[index % COLORS.length]
                  }
                />
              ))}
            </Pie>

            <Tooltip />

          </PieChart>
        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default Analytics;