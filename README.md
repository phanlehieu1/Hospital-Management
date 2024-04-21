# Hospital Management Web Application

A hospital management web application built with **React** and **Firebase** (Authentication & Cloud Firestore) as a university course project (April 2024).

## Features

- **User Authentication**: Account registration (`/signup`), sign-in (`/signin`), password reset via email (`/password-reset`), in-app password change (`/change-password`), and protected routes powered by Firebase Auth and React Context.
- **Patient Profile**: Displays authenticated patient details from Cloud Firestore and supports sign-out (`/profile`).
- **Appointment Scheduling**:
  - Book doctor appointments with date/time conflict validation (`/appointmentA`).
  - View and cancel existing appointments synchronized across `patient` and `doctor` Firestore collections (`/appointmentB`).
- **Medical Device & Drug Management**: Search, add, edit, and delete medical device and inventory records stored in Firestore (`/device-manager`, `src/pages/Devices`, `src/pages/Drug`).
- **Landing Page**: Overview page introducing hospital services and staff (`/`).

## Tech Stack

- **Frontend**: React 17 (Create React App), React Router v5, Sass / CSS
- **Backend Services**: Firebase v9 (Firebase Authentication, Cloud Firestore, Firebase Analytics)

## Project Structure

```text
src/
├── contex/              # AuthContext and AppointmentContext providers
├── pages/
│   ├── Appointment/     # Appointment booking and management pages
│   ├── Auth/            # SignIn, SignUp, PasswordReset, ChangePassword
│   ├── Devices/         # Medical device management (ManageDevice)
│   ├── Drug/            # Drug/equipment inventory CRUD module
│   ├── HomePage/        # Public landing page
│   ├── Profile/         # Authenticated user profile page
│   ├── images/          # Static image assets
│   └── App.js           # Route definitions and auth state listener
├── services/
│   └── firebase-config.js  # Environment-based Firebase initialization
├── Navbar.js
└── PrivateRoute.js
```

## Getting Started

### Prerequisites

- Node.js (v16+ recommended) and npm
- A Firebase project with **Email/Password Authentication** and **Cloud Firestore** enabled

### Local Setup

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/phanlehieu1/Hospital-Management.git
   cd Hospital-Management
   npm install
   ```

2. Create a local `.env` file from the template:
   ```bash
   cp .env.example .env
   ```

3. Fill in your Firebase web app credentials in `.env`:
   ```env
   REACT_APP_FIREBASE_API_KEY=...
   REACT_APP_FIREBASE_AUTH_DOMAIN=...
   REACT_APP_FIREBASE_PROJECT_ID=...
   REACT_APP_FIREBASE_STORAGE_BUCKET=...
   REACT_APP_FIREBASE_MESSAGING_SENDER_ID=...
   REACT_APP_FIREBASE_APP_ID=...
   REACT_APP_FIREBASE_MEASUREMENT_ID=...
   ```

4. Start the development server:
   ```bash
   npm start
   ```
   The app will be available at `http://localhost:3000`.

### Production Build

```bash
npm run build
```
