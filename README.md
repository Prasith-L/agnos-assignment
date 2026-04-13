# Medical intake system demo
A real-time medical intake system and management console built as a demonstration for Agnos. This project showcases real-time data synchronization between clients and an admin dashboard using modern web technologies.

## 🚀 Features

- **Real-time Live Tracking**: Every keystroke from the patient registration form is synchronized instantly to the admin dashboard using Pusher, allowing staff to see data as it is being typed.
- **Presence Queue System**: Built-in queue management that informs users of their status and prevents multiple users from accidentally editing the same form session simultaneously.
- **Responsive Modern UI**: A clean, premium, and fully responsive user interface built with Tailwind CSS v4.0.
- **No Database Needed (Demo Mode)**: All session data is kept in memory to allow for quick setup and testing without requiring a database connection.
- **Secure Validation**: Client-side validation logic backed by `forceTLS` Pusher encryption.

## 🛠 Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **UI Library**: [React 19](https://react.dev/)
- **Real-time Engine**: [Pusher Channels](https://pusher.com/channels)
- **Styling**: [Tailwind CSS 4.0](https://tailwindcss.com/)
- **Language**: TypeScript

## 📂 Project Structure

```text
agnos-assignment/
├── app/
│   ├── admin/             # Admin Dashboard Route
│   ├── api/
│   │   ├── pusher/auth/   # Presence Channel Authentication
│   │   ├── register/      # Final Form Submission API
│   │   └── track/         # Live Keystroke Tracking API
│   ├── register/          # User Registration Form Route
│   └── page.tsx           # Home / Welcome Architecture Page
├── components/
│   ├── admin/             # Modularized Admin Sub-components
│   ├── ui/                # Reusable UI Form Inputs
│   ├── AdminDashboard.tsx # Main Dashboard Component
│   └── RegistrationForm.tsx # Main Form Component
├── lib/
│   └── pusher.ts          # Pusher Client/Server Configuration
└── types/
    └── user.ts            # Type Definitions (UserData, etc.)
```

## ⚙️ Prerequisites

Before running this project, you will need:
- Node.js `v18.x` or higher
- A [Pusher API](https://pusher.com/) account (Create an app and get the keys)

## 🔑 Environment Variables

To run this project, you will need to add the following environment variables to your `.env.local` file at the root of the project:

```env
NEXT_PUBLIC_PUSHER_KEY="your-pusher-key-here"
NEXT_PUBLIC_PUSHER_CLUSTER="your-pusher-cluster-here"

PUSHER_APP_ID="your-pusher-app-id-here"
PUSHER_SECRET="your-pusher-secret-here"
```

> **Note:** Do not expose `PUSHER_APP_ID` or `PUSHER_SECRET` to the client-side (`NEXT_PUBLIC_`).

## 💻 Getting Started

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd agnos-assignment
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and visit `http://localhost:3000`.

## 🎮 How to Demo the System

The easiest way to test the real-time functionality of the app is by opening two different browser tabs (or windows) side-by-side.

1. **Tab 1 (Admin)**: Open the **Admin Dashboard** route (`http://localhost:3000/admin`).
2. **Tab 2 (Patient)**: Open the **Registration Form** route (`http://localhost:3000/register`).
3. **Observe**: Start typing into any input field in the Registration Form (Tab 2). You will instantly see the "Live Intake Preview" update in real-time on the Admin Dashboard (Tab 1) as you type.
4. **Submit**: Once you complete the form and submit it, the live preview will be moved to the "Recent Activity" table.

---
