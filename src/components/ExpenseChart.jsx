import { PieChart, Pie, Cell, Tooltip } from "recharts";

function ExpenseChart({ data }) {

  const COLORS = [
    "#22c55e",
    "#3b82f6",
    "#f97316",
    "#eab308",
    "#a855f7",
    "#ef4444",
  ];
console.log(data);
  return (
    <PieChart width={500} height={300}>
      <Pie
        data={data}
        dataKey="value"
        nameKey="name"
        cx={120}
        cy={150}
        outerRadius={120}
        wrapperStyle={{
        right:0,
        top:60,
        }}
      >
        {data.map((entry, index) => (
          <Cell
            key={index}
            fill={COLORS[index % COLORS.length]}
          />
        ))}
      </Pie>

      <Tooltip />
      
    </PieChart>
  );
}

export default ExpenseChart;