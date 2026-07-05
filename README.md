# 🎓 AI-Proctoring

A lightweight **Real-Time Edge AI Proctoring** application built with **React, Vite, JavaScript, MediaPipe, and TensorFlow/OpenCV**. The application performs AI inference directly in the browser to provide fast, privacy-preserving exam monitoring without relying on cloud processing.

---

# 🚀 Features

- 🎥 Real-time webcam access
- 👤 Multiple face detection
- 👀 Gaze tracking
- ⏱️ 5-second continuous look-away detection
- 🚨 Real-time alerts
- ⚡ Edge AI inference (runs in browser)
- 🔒 Privacy-first (no server-side image processing)
- 📱 Responsive UI

---

# 🛠️ Tech Stack

- React
- Vite
- JavaScript (ES6+)
- MediaPipe
- HTML5
- CSS3

---

# 📁 Project Structure

```
AI-Proctoring/
│
├── .github/
│
├── dist/
│   ├── assets/
│   └── index.html
│
├── node_modules/
│
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

# ⚙️ Installation

Clone the repository

```bash
git clone https://github.com/naveenrwt007/AI-Proctoring.git
```

Go into the project directory

```bash
cd AI-Proctoring
```

Install dependencies

```bash
npm install
```

---

# ▶️ Run the Project

Start the development server

```bash
npm run dev
```

Open your browser and visit

```
http://localhost:5173
```

---

# 📦 Build for Production

```bash
npm run build
```

Preview the production build

```bash
npm run preview
```

---

# 🧠 AI Detection Modules

- ✅ Multiple Face Detection
- ✅ Gaze Tracking
- ✅ Continuous Look-Away Detection
- ✅ Real-Time Alert System

---

# 📸 How It Works

1. User grants webcam access.
2. AI models process each frame locally.
3. Face landmarks are extracted.
4. Gaze direction is analyzed.
5. If multiple faces appear, an alert is triggered.
6. If the user looks away for more than **5 continuous seconds**, an alert is generated.

---

# 🔒 Privacy

This application performs AI inference entirely on the client side.

- No video is uploaded to any server.
- All processing happens locally in the browser.
- Designed with privacy and low latency in mind.

---

# 🎯 Use Cases

- Online Examinations
- Coding Assessments
- Technical Interviews
- University Exams
- Remote Certifications

---

# 📈 Future Improvements

- Face Recognition
- Phone Detection
- Tab Switching Detection
- Full Screen Monitoring
- Voice Activity Detection
- Exam Reports
- Anti-Spoofing
- Liveness Detection

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Push your branch
5. Open a Pull Request

---

# ⭐ Support

If you like this project, please give it a ⭐ on GitHub.

---

# 👨‍💻 Author

**Naveen Singh Rawat**

GitHub: https://github.com/naveenrwt007

---

# 📄 License

This project is licensed under the MIT License.