import { FileText, Clock, CheckCircle, AlertTriangle } from 'lucide-react';


export default function StudentDashboard() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Student Dashboard</h1>


            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard title="Total Complaints" value="12" icon={FileText} />
                <StatCard title="In Progress" value="4" icon={Clock} />
                <StatCard title="Resolved" value="6" icon={CheckCircle} />
                <StatCard title="Escalated" value="2" icon={AlertTriangle} />
            </div>


            {/* Recent Complaints */}
            <div className="bg-white rounded-2xl shadow p-6">
                <h2 className="text-xl font-semibold mb-4">Recent Complaints</h2>
                <table className="w-full text-left">
                    <thead className="text-slate-500">
                        <tr>
                            <th>Title</th>
                            <th>Status</th>
                            <th>Escalation</th>
                            <th>Date</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        <tr>
                            <td>Broken Classroom Fan</td>
                            <td><span className="text-yellow-600">In Progress</span></td>
                            <td>Teacher</td>
                            <td>12 Jan 2026</td>
                        </tr>
                        <tr>
                            <td>Water Leakage</td>
                            <td><span className="text-green-600">Resolved</span></td>
                            <td>—</td>
                            <td>05 Jan 2026</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}


function StatCard({ title, value, icon: Icon }: any) {
    return (
        <div className="bg-white rounded-2xl shadow p-5 flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-xl text-blue-600">
                <Icon />
            </div>
            <div>
                <p className="text-slate-500 text-sm">{title}</p>
                <p className="text-2xl font-bold">{value}</p>
            </div>
        </div>
    );
}