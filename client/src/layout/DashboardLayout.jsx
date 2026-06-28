import DashboardLayout from "../layouts/DashboardLayout";
import DashboardCard from "../components/DashboardCard";
import Analytics from "../components/Analytics";

function Dashboard() {

  return (
    <DashboardLayout>

      <div className="grid grid-cols-4 gap-6">

        <DashboardCard
          title="Total Issues"
          value="0"
        />

        <DashboardCard
          title="Resolved"
          value="0"
        />

        <DashboardCard
          title="Pending"
          value="0"
        />

        <DashboardCard
          title="Critical"
          value="0"
        />

      </div>

    </DashboardLayout>
  );
}

export default Dashboard;