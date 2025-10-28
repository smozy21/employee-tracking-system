# CONTRIBUTING-AI (قواعد موحّدة لأي مساعد AI)

## الهدف
نفس النهج دائمًا: Backend (NestJS + PostgreSQL + PostGIS) → Web Admin (React + Vite + Tailwind) → Mobile (Expo React Native). التوقيت: Asia/Dubai. دعم EN/AR + RTL.

## قواعد عامة
- اقرأ: PROJECT_SPEC.md ثم TASKS/phase-1-backend.md قبل أي كود.
- كود فقط، بدون شروحات طويلة. لا jQuery ولا DOM مباشر في React.
- أسماء الملفات:
  - الويب: admin-dashboard/src/pages/ClockInOutPage.tsx
  - الموبايل: mobile/app/ClockInOutScreen.tsx (Expo Router)
  - الباك: backend/src/... مع Swagger على /api
- i18n: ملفات JSON (en.json, ar.json) مع RTL toggle.
- الخرائط: Mapbox أو Google، وحفظ الجيوفنس في PostGIS.
- التقارير: CSV/XLSX عبر endpoint /reports/attendance.* 
- الأمن: JWT HS256، أدوار (Admin/Manager/Employee).
