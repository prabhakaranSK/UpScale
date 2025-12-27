dynascal-frontend/
│
├── app/
│   ├── layout.tsx                 # Global layout
│   ├── page.tsx                   # Landing page
│   ├── globals.css                # Tailwind styles
│
│   ├── auth/
│   │   ├── login/
│   │   │   └── page.tsx           # Login UI
│   │   ├── register/
│   │   │   └── page.tsx           # Student register
│   │   └── verify/
│   │       └── page.tsx           # OTP / email verify UI
│
│   ├── dashboard/
│   │   ├── layout.tsx             # Sidebar + Navbar
│   │   │
│   │   ├── student/
│   │   │   ├── page.tsx           # Student dashboard
│   │   │   ├── new-complaint/
│   │   │   │   └── page.tsx
│   │   │   └── complaints/
│   │   │       └── page.tsx
│   │   │
│   │   ├── teacher/
│   │   │   └── page.tsx
│   │   ├── headmaster/
│   │   │   └── page.tsx
│   │   ├── district/
│   │   │   └── page.tsx
│   │   ├── state/
│   │   │   └── page.tsx
│   │   ├── central/
│   │   │   └── page.tsx
│   │   │
│   │   └── complaint/
│   │       └── [id]/
│   │           └── page.tsx       # Complaint detail UI
│
│   ├── analytics/
│   │   └── page.tsx               # Charts & heatmaps
│   │
│   ├── reports/
│   │   └── page.tsx               # Report UI
│
│   └── error.tsx                  # Access denied / error
│
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   │
│   ├── complaint/
│   │   ├── ComplaintCard.tsx
│   │   ├── EvidencePreview.tsx
│   │   ├── EscalationTimeline.tsx
│   │   └── StatusBadge.tsx
│   │
│   ├── analytics/
│   │   ├── HeatMap.tsx
│   │   ├── ScoreCard.tsx
│   │   └── TrendChart.tsx
│   │
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Modal.tsx
│       └── Progress.tsx
│
├── services/                      # 🔥 API layer (Spring Boot ready)
│   ├── api.ts                     # Axios instance
│   ├── auth.service.ts
│   ├── complaint.service.ts
│   ├── analytics.service.ts
│
├── hooks/
│   ├── useAuth.ts
│   ├── useRole.ts
│   └── useComplaint.ts
│
├── types/
│   ├── user.ts
│   ├── complaint.ts
│   └── analytics.ts
│
├── constants/
│   ├── roles.ts
│   ├── status.ts
│   └── routes.ts
│
├── public/
│   └── icons/
│
├── tailwind.config.js
├── next.config.js
└── package.json

===============================================================

📄 TOTAL PAGES (NO BACKEND COUPLING)

✔ Auth → 3
✔ Student → 3
✔ Authorities → 5
✔ Analytics → 1
✔ Reports → 1
✔ Complaint Detail → 1
✔ Error → 1

👉 TOTAL = 15 PAGES (Perfect)

================================================================

STAGE 1 – FOUNDATION PAGES (BUILD FIRST)

🎯 Goal: App runs, login works, dashboards visible
👉 After this stage, you can already show something to HOD

✅ Pages to Build (Stage 1)
🌐 Public & Auth

Landing Page (/)

Login Page (/auth/login)

Register Page (/auth/register)

OTP / Email Verify Page (/auth/verify)

🧭 Core Layout

Dashboard Layout (Sidebar + Navbar)

🎓 Student (Minimum)

Student Dashboard (/dashboard/student)

===================================================================

STAGE 2 – CORE FUNCTIONAL PAGES (BUILD SECOND)

🎯 Goal: Complaint flow + escalation visible
👉 This is the heart of your project

✅ Pages to Build (Stage 2)
📝 Complaint Flow

New Complaint Page (/dashboard/student/new-complaint)

My Complaints Page (/dashboard/student/complaints)

Complaint Detail Page (/dashboard/complaint/[id])

🧑‍🏫 Authority Dashboards

Teacher Dashboard

Headmaster Dashboard

District Officer Dashboard

State Officer Dashboard

Central Admin Dashboard

=========================================================================

STAGE 3 – ADVANCED & SHOWCASE PAGES (FINAL)

🎯 Goal: Make project look top-level & real-world

✅ Pages to Build (Stage 3)
📊 Monitoring & Reports

Analytics Dashboard (/analytics)

Reports Page (/reports)

⚠️ System Pages

Error / Access Denied Page

============================================================================

