export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-slate-100">
            {/* Sidebar / Navbar (common for all roles) */}
            <aside className="w-64 bg-white shadow">
                <h2 className="p-4 font-bold text-xl">Dashboard</h2>
            </aside>

            <main className="flex-1 p-6">
                {children}
            </main>
        </div>
    );
}
