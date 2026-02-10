export const ROLE_MENU = {
    STUDENT: [
        { label: 'Dashboard', href: '/dashboard/student' },
        { label: 'New Complaint', href: '/dashboard/student/new-complaint' },
        { label: 'My Complaints', href: '/dashboard/student/complaints' },
    ],
    TEACHER: [
        { label: 'Verify Complaints', href: '/dashboard/teacher' },
    ],
    HEADMASTER: [
        { label: 'Fix & Forward', href: '/dashboard/headmaster' },
    ],
    DISTRICT: [
        { label: 'Resolve & Upload Proof', href: '/dashboard/district' },
        { label: 'Expenses', href: '/dashboard/district/expenses' },
    ]
};