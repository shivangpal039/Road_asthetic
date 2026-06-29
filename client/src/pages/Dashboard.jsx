import { useEffect, useState } from "react";
import DashboardLayout from "../layout/DashboardLayout.jsx";
import DashboardCard from "../components/DashboardCard";
import { getDashboard } from "../api/dashboard";
import Analytics from "../components/Analytics";

function Dashboard() {

    const [stats, setStats] = useState(null);

    useEffect(() => {

        async function fetchDashboard() {

            const res = await getDashboard();

            setStats(res.data.data);

        }

        fetchDashboard();

    }, []);

    if (!stats) return <h1>Loading...</h1>;

    return (
        <DashboardLayout>

            <div className="grid grid-cols-4 gap-6">

                <DashboardCard
                    title="Total Issues"
                    value={stats.totalIssues}
                />

                <DashboardCard
                    title="Resolved"
                    value={stats.resolved}
                />

                <DashboardCard
                    title="Pending"
                    value={stats.reported}
                />

                <DashboardCard
                    title="Critical"
                    value={stats.criticalIssues}
                />

            </div>
            <Analytics dashboard={stats} />

        </DashboardLayout>
    );
}

export default Dashboard;