export default function DistrictDashboard() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">District Resolution Panel</h1>


            <div className="bg-white rounded-xl p-6 shadow">
                <h2 className="font-semibold mb-4">Escalated Complaints</h2>


                <label className="block mb-2">Upload Resolution Proof</label>
                <input type="file" className="mb-4" />


                <label className="block mb-2">Expenses Incurred (₹)</label>
                <input type="number" className="border rounded p-2 w-full mb-4" />


                <button className="px-6 py-2 bg-green-700 text-white rounded-xl">Resolve Complaint</button>
            </div>
        </div>
    );
}