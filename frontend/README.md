# 🛡️ CyberShield AI

AI-Powered Cyber Threat Intelligence & Phishing Detection Platform

## 📌 Overview

CyberShield AI is a cybersecurity platform that helps users detect phishing emails, analyze suspicious URLs, check URL reputation using VirusTotal, generate security reports, and monitor threat history through an interactive dashboard.

The platform combines Machine Learning, FastAPI, React, PostgreSQL, JWT Authentication, and VirusTotal API to provide real-time cyber threat analysis.

---

## 🚀 Features

### 🔐 JWT Authentication

* User Registration
* User Login
* Protected Routes
* Secure Token-Based Authentication

### 📧 Email Phishing Detection

* Machine Learning-based Email Analysis
* Detects Phishing vs Safe Emails
* Confidence Score Generation

### 🌐 URL Threat Scanner

* Detects Suspicious Keywords
* HTTP vs HTTPS Validation
* Risk Score Calculation
* Threat Classification

### 🦠 VirusTotal Integration

* Real-time URL Reputation Analysis
* Malicious Detection
* Suspicious Detection
* Safe URL Verification

### 📊 Analytics Dashboard

* Total Scans
* Threats Found
* Safe Scans
* Pie Chart Analytics

### 📝 Security Reports

* PDF Report Generation
* Threat Summary
* Security Recommendations

### 👤 User Scan History

* User-Specific History Tracking
* JWT Protected Access
* Recent Scan Monitoring

### 🌙 Dark Mode

* Light/Dark Theme Toggle
* Modern UI Experience

---

## 🛠 Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* Axios
* Recharts

### Backend

* FastAPI
* Python
* SQLAlchemy
* JWT Authentication
* Pydantic

### Database

* PostgreSQL

### Machine Learning

* Scikit-Learn
* TF-IDF Vectorizer
* Logistic Regression

### APIs

* VirusTotal API

---

## 📂 Project Structure

```text
CyberShieldAI/
│
├── backend/
│   ├── app/
│   ├── models/
│   ├── routes/
│   ├── ml/
│   └── reports/
│
├── frontend/
│   ├── src/
│   ├── components/
│   ├── pages/
│   └── services/
│
├── dataset/
│
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Tushar2004-agg/CyberShieldAI.git
cd CyberShieldAI
```

### Backend Setup

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

## 🔑 Environment Variables

Create a `.env` file inside backend:

```env
SECRET_KEY=your_secret_key
ALGORITHM=HS256

DATABASE_URL=your_database_url

VIRUSTOTAL_API_KEY=your_api_key
```

---

## 📈 Future Enhancements

* Real-Time Threat Monitoring
* AI Threat Intelligence Feed
* Malware File Scanner
* Email Attachment Analysis
* Admin Dashboard
* Threat Alerts & Notifications

---

## 👨‍💻 Author

**Tushar Aggarwal**

B.Tech CSE (Cybersecurity)

Smart India Hackathon 2024 – 4th Position

---

## ⭐ If you like this project

Give this repository a Star ⭐
