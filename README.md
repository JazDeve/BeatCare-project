# BeatCare 💇‍♂️✨  
A front-end booking web app built with **React + Vite** using **LocalStorage** (no backend) to simulate authentication, roles, and appointment management.

---

## 🚀 Tech Stack
- **React + Vite**
- **Tailwind CSS**
- **React Router** (`createBrowserRouter`)
- **LocalStorage** (sessions + users + appointments)
- **MUI DataGrid** (Admin dashboard requirement)

---

## ✅ Features
### 🔐 Authentication (LocalStorage)
- **User login/register** stored locally (no server).
- **Admin login** with a fixed credential.
- **Protected Routes** for both user and admin pages.

### 🧾 Services
- Services displayed as **cards with images**.
- Images loaded from `public/images`.
- Supports file names containing spaces and `&` via `encodeURIComponent`.

### 📅 Booking System
- Fixed appointment slots:
  - From **10:00** to **17:00**
  - Every **30 minutes**
- Booked slots disappear from available times.
- All appointments saved in `localStorage`.

### 👤 My Appointments (User)
- Shows only the current user's appointments.
- User can cancel an appointment (status changes to `"Cancelled"`).
- Cancelled appointments are hidden and the time slot becomes available again.

### 🛠️ Admin Panel
- Admin dashboard built with **MUI DataGrid**.
- Admin pages are accessible only when:
  - `localStorage.beatcare_admin_session === "true"`

---

## 🧭 Routing
Main routes:
- `/` → Landing
- `/login` → Login
- `/register` → Register
- `/forgot` → ForgotPassword
- `/services` → Services (Protected - User)
- `/booking` and `/booking/:serviceId` → Booking (Protected - User)
- `/my-appointments` → MyAppointments (Protected - User)
- `/admin` → AdminDashboard (Admin)
- `/admin-appointments` → AdminAppointments (Admin)

> Note: Admin route is `/admin` (not `/admin-dashboard`) to avoid 404 issues.

---

## 🔑 Login Credentials
### Admin
- **Email:** `Ahmad.styling.24@gmail.com`
- **Password:** `1234567`
- Email is **case-insensitive**
- Redirects to: `/admin`

### User
- Must exist inside: `localStorage.beatcare_users`
- On success, session is stored in: `localStorage.beatcare_user`
- Redirects to: `location.state.from` or `/services`

---

## 💾 LocalStorage Keys
- `beatcare_users` → Registered users (array)
- `beatcare_user` → Current user session (object)
- `beatcare_admin_session` → Admin session (`"true"`)
- `beatcare_appointments` → All appointments (array)

### Appointment Object Fields
Each appointment contains:
- `id` (generated using `crypto.randomUUID()`)
- `userId`
- `serviceId`
- `serviceName`
- `price`
- `date` (`YYYY-MM-DD`)
- `time` (`"10:30"`)
- `status` (`"Pending"` / `"Completed"` / `"Cancelled"`)
- `rating` (nullable)
- `createdAt`

---

## ▶️ Run Locally
1. Install dependencies:
   ```bash
   npm install

2. Start development server:
    npm run dev

3. Build for production:
    npm run build