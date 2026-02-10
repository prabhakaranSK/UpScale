export default function TeacherDashboard() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Teacher Verification Panel</h1>


            <div className="bg-white rounded-xl p-6 shadow">
                <h2 className="font-semibold mb-4">Pending Complaints</h2>
                <ul className="space-y-3">
                    <li className="flex justify-between items-center">
                        <span>Broken Bench – Class 8A</span>
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg">Verify & Forward</button>
                    </li>
                </ul>
            </div>
        </div>
    );
}