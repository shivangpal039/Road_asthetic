import { useEffect, useState } from "react";
import DashboardLayout from "../layouts/DashboardLayout";
import { getAllIssues } from "../api/issue";

function Admin() {

    const [issues, setIssues] = useState([]);

    useEffect(() => {

        async function load() {

            const res = await getAllIssues();

            setIssues(res.data.data);

        }

        load();

    }, []);

    return (

        <DashboardLayout>

            <h1 className="text-3xl font-bold mb-8">
                Admin Panel
            </h1>

            <table className="w-full bg-white rounded shadow">

                <thead>

                    <tr className="bg-gray-100">

                        <th className="p-3">Title</th>

                        <th>Status</th>

                        <th>Category</th>

                        <th>Severity</th>

                        <th>Reporter</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        issues.map((issue)=>(

                            <tr
                                key={issue._id}
                                className="border-b"
                            >

                                <td className="p-4">
                                    {issue.title}
                                </td>

                                <td>
                                    {issue.status}
                                </td>

                                <td>
                                    {issue.aiCategory}
                                </td>

                                <td>
                                    {issue.aiSeverity}
                                </td>

                                <td>
                                    {issue.reportedBy?.username}
                                </td>

                            </tr>

                        ))
                    }

                </tbody>

            </table>

        </DashboardLayout>

    );

}

export default Admin;