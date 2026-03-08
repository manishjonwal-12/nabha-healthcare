# 🏥 Nabha Healthcare

**Nabha Healthcare** is an AI-powered telemedicine platform designed to improve access to healthcare, especially in rural and underserved areas.
The platform connects **patients, doctors, pharmacies, and ASHA workers** in a unified digital healthcare ecosystem.

---

## 🚀 Features

### 👨‍⚕️ Patient Portal

* Book doctor appointments
* AI-based symptom analysis
* Join video consultations
* View prescriptions and medical records
* Emergency SOS alert system

### 🩺 Doctor Dashboard

* View patient appointments
* Access patient health history
* Generate digital prescriptions
* Prioritize emergency cases

### 💊 Pharmacy Integration

* Receive prescriptions digitally
* Update medicine availability
* Track order status

### 👩‍⚕️ ASHA Worker Support

* Assist rural patient registrations
* Upload basic health data
* Monitor patient follow-ups

### 🤖 AI Features

* AI symptom triage system
* Risk level detection (Low / Medium / High)
* Smart healthcare assistance

### 🚨 Emergency SOS System

* Instant alert system
* Emergency logs stored in database
* Priority notification to doctors

---

## 🛠️ Tech Stack

**Frontend**

* React / Next.js
* Tailwind CSS

**Backend**

* Firebase

**Database**

* Firebase Firestore

**Authentication**

* Firebase Authentication

**Hosting**

* Firebase Hosting

---

## 📂 Project Structure

```
src/
 ├── app/
 ├── components/
 ├── firebase/
 │    ├── config.ts
 │    ├── provider.tsx
 │    └── firestore/
 ├── hooks/
 └── lib/

public/
docs/
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/nabha-healthcare.git
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open in browser:

```
http://localhost:3000
```

---

## 🔑 Environment Variables

Create a `.env` file and add your Firebase configuration:

```
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

---

## 📊 Database Collections

Firestore collections used in the project:

```
users
appointments
prescriptions
emergencyLogs
```

---

## 🌍 Use Case

Nabha Healthcare aims to solve healthcare accessibility challenges by:

* Connecting rural patients with doctors
* Providing remote telemedicine services
* Enabling digital prescriptions
* Improving emergency response systems

---

## 👨‍💻 Author

**Manish Jonwal**

---

## 📜 License

This project is for educational and research purposes.
