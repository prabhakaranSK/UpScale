'use client';


import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FilePlus, FileText, BarChart2, LogOut } from 'lucide-react';


const menu = [
    { name: 'Dashboard', href: '/dashboard/student', icon: LayoutDashboard },
    { name: 'New Complaint', href: '/dashboard/student/new-complaint', icon: FilePlus },
    { name: 'My Complaints', href: '/dashboard/student/complaints', icon: FileText },
    { name: 'Analytics', href: '/analytics', icon: BarChart2 }
];


export default function Sidebar() {
    const pathname = usePathname();


    return (
        <aside className="w-64 h-screen bg-slate-900 text-white fixed left-0 top-0">
            <div className="p-6 text-xl font-bold border-b border-slate-700">UpScale</div>


            <nav className="mt-6 flex flex-col gap-1 px-3">
                {menu.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${active ? 'bg-blue-600' : 'hover:bg-slate-800'}`}
                        >
                            <Icon size={18} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>


            <div className="absolute bottom-6 w-full px-3">
                <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl hover:bg-red-600 transition">
                    <LogOut size={18} /> Logout
                </button>
            </div>
        </aside>
    );
}