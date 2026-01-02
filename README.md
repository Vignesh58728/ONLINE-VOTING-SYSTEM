# 🗳️ Secure Online Voting System

A fully functional, secure, and modern E-Voting system built with Node.js, Express, and Vanilla JavaScript. This system features multi-stage verification including Aadhaar, OTP (SMS Gateway), and Biometric Face Verification.

## ✨ Features
- **Aadhaar Verification**: Real-time registration checking.
- **Two-Factor Authentication**: Real SMS OTP delivery using **Fast2SMS**.
- **Biometric Identity**: Client-side face detection using **face-api.js** with local models.
- **Double-Voting Prevention**: Server-side checks to ensure one person, one vote.
- **Live Results Dashboard**: Real-time tallying with visual progress bars.
- **Premium UI**: Modern dark-themed glassmorphism design.

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) installed.
- Fast2SMS API Key (for SMS delivery).

### 2. Installation
1. Clone the repository.
2. Install Backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Install Frontend dependencies:
   ```bash
   cd frontend
   npm install
   ```

### 3. Configuration
Create a `.env` file in the `backend` folder:
```env
PORT=5000
FAST2SMS_API_KEY=your_actual_key_here
```

### 4. Running the App
1. Start the Backend server:
   ```bash
   cd backend
   npm run dev
   ```
2. Start the Frontend development server:
   ```bash
   cd frontend
   npm run dev
   ```
3. Access the app at `http://localhost:5173/index.html`.

## 🛠️ Tech Stack
- **Frontend**: Vanilla HTML/JS, CSS (Glassmorphism), Vite.
- **Backend**: Node.js, Express.js.
- **Biometrics**: Face-api.js.
- **External Services**: Fast2SMS API.

## 📝 License
Distributed under the MIT License. See `LICENSE` for more information.
