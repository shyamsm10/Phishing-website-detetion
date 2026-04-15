# 🛡️ Phishing Website Detection System

An intelligent full-stack web application that detects whether a given URL is **phishing or legitimate** using Machine Learning techniques.

---

## 📌 Overview

Phishing attacks are one of the most common cybersecurity threats. This project aims to identify malicious URLs by extracting features from the URL and classifying them using a trained ML model.

---

## 🚀 Features

* 🔍 Real-time URL phishing detection
* 🤖 Machine Learning-based classification
* 🌐 User-friendly frontend interface
* 🔗 REST API using Flask
* 📊 Dashboard for results visualization
* ⚡ Fast and lightweight system

---

## 🏗️ Tech Stack

### 🔹 Frontend

* HTML5
* CSS3
* JavaScript

### 🔹 Backend

* Python
* Flask

### 🔹 Machine Learning

* Scikit-learn
* NumPy
* Pandas

---

## 📁 Project Structure

```
phishing website 2.0/
│
├── backend/
│   ├── app.py
│   ├── models/
│   ├── randomforest.pkl
│   ├── feature_names.pkl
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── auth.html
│   ├── dashboard.html
│   ├── style.css
│   ├── dashboard.css
│   └── js/
│
└── README.md
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```
git clone https://github.com/your-username/phishing-website-detection.git
cd phishing-website-detection
```

---

### 2️⃣ Setup Backend

```
cd backend
python -m venv venv
venv\Scripts\activate
python -m pip install -r requirements.txt
```

---

### 3️⃣ Run Backend Server

```
python app.py
```

Backend will run at:

```
http://127.0.0.1:5000
```

---

### 4️⃣ Run Frontend

```
cd ../frontend
python -m http.server 5500
```

Open in browser:

```
http://localhost:5500/index.html
```

---

## 🔗 API Endpoint

### POST `/predict`

**Request:**

```
{
  "url": "http://example.com"
}
```

**Response:**

```
{
  "prediction": "Phishing"
}
```

---

## 🧠 Machine Learning Model

* Algorithm: Random Forest Classifier
* Input Features:

  * URL length
  * Presence of special characters (@, -, etc.)
  * Domain-based features
  * Suspicious keywords
* Output:

  * Phishing (1)
  * Legitimate (0)

---

## 📊 Example Test Cases

| URL                                   | Prediction |
| ------------------------------------- | ---------- |
| http://paypal-login-secure-update.com | Phishing   |
| https://www.google.com                | Legitimate |

---

## 📸 Screenshots
## 📸 Screenshots

<p align="center">
  <img src="login-page.png" width="45%"/>
  <img src="register-page.png" width="45%"/><br><br>
  <img src="dashboard.png" width="45%"/>
  <img src="confidence-score.png" width="45%"/><br><br>
  <img src="stats-records.png" width="45%"/>
  <img src="profile-password.png" width="45%"/><br><br>
  <img src="about.png" width="45%"/>
</p>

## 🔮 Future Enhancements

* 🌍 Deploy as a live web app
* 🧠 Deep Learning-based detection
* 🌐 Browser extension
* 📡 Real-time phishing feed integration
* 🔐 User authentication system

---

## 👨‍💻 Author

**Shyam Sarath**
BTech AI & Data Science

---

## 📜 License

This project is for educational and research purposes.

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub!
