export default function HeadmasterDashboard() {
    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Headmaster Action Panel</h1>


            <div className="bg-white rounded-xl p-6 shadow">
                <h2 className="font-semibold mb-4">Verified Complaints</h2>
                <p className="text-slate-600">Mark as Fixed or Forward to District</p>


                <button className="mt-4 px-5 py-2 bg-green-600 text-white rounded-xl">Fix Locally</button>
                <button className="mt-4 ml-3 px-5 py-2 bg-orange-600 text-white rounded-xl">Forward to District</button>
            </div>
        </div>
    );
}