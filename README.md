# 🎓 AI-Proctoring

An **AI-powered Real-Time Edge Proctoring System** that performs on-device exam monitoring using computer vision and deep learning. The system detects suspicious activities such as multiple faces, absence of the candidate, head pose deviations, phone usage, and other potential cheating behaviors while ensuring low latency through edge inference.

---

# 📌 Features

- 🎥 Real-time webcam monitoring
- 👤 Face detection and face tracking
- 😊 Face recognition / candidate verification
- 📍 Head pose estimation
- 👀 Eye gaze monitoring
- 📱 Mobile phone detection
- 👥 Multiple person detection
- 🚫 Candidate absence detection
- ⚠️ Real-time cheating alerts
- 📊 Event logging
- ⚡ Edge AI inference for low latency
- 🖥️ Cross-platform support

---

# 🏗️ System Architecture

```
Webcam
   │
   ▼
Frame Capture
   │
   ▼
Preprocessing
   │
   ▼
AI Models
├── Face Detection
├── Face Recognition
├── Head Pose Estimation
├── Eye Tracking
├── Phone Detection
└── Person Detection
   │
   ▼
Suspicious Activity Detection
   │
   ▼
Event Logger & Alert System
```

---

# 🛠️ Tech Stack

## Programming Language

- Python 3.10+

## Computer Vision

- OpenCV

## Deep Learning

- PyTorch
- ONNX Runtime
- Ultralytics YOLO

## Face Analysis

- MediaPipe
- InsightFace
- Face Recognition

## Machine Learning

- NumPy
- SciPy

## User Interface

- Streamlit / Flask (if applicable)

---

# 📂 Project Structure

```
AI-Proctoring/
│
├── assets/
├── models/
├── src/
│   ├── detection/
│   ├── recognition/
│   ├── tracking/
│   ├── monitoring/
│   └── utils/
│
├── logs/
├── config/
├── requirements.txt
├── README.md
└── main.py
```

---

# 🚀 Installation

## Clone the Repository

```bash
git clone https://github.com/naveenrwt007/AI-Proctoring.git
cd AI-Proctoring
```

## Create Virtual Environment

### Windows

```bash
python -m venv venv
venv\Scripts\activate
```

### Linux / macOS

```bash
python3 -m venv venv
source venv/bin/activate
```

## Install Dependencies

```bash
pip install -r requirements.txt
```

---

# ▶️ Run the Project

```bash
python main.py
```

or

```bash
streamlit run app.py
```

*(Depending on your project structure.)*

---

# 📸 Detection Modules

| Module | Description |
|---------|-------------|
| Face Detection | Detects candidate face |
| Face Recognition | Verifies registered candidate |
| Head Pose | Detects looking away |
| Eye Tracking | Monitors eye movement |
| Person Detection | Detects multiple candidates |
| Phone Detection | Detects mobile devices |
| Absence Detection | Detects if candidate leaves frame |
| Alert System | Generates cheating alerts |

---

# ⚙️ Configuration

Project configurations can be modified from:

```
config/
```

Examples:

- Detection confidence
- Alert thresholds
- Camera resolution
- Logging options
- Model paths

---

# 📊 Output

The system provides:

- Real-time monitoring
- Live detection overlays
- Event logs
- Suspicious activity reports
- Detection timestamps
- Alert notifications

---

# 🎯 Use Cases

- Online Examinations
- University Assessments
- Certification Exams
- Recruitment Tests
- Remote Interviews
- Secure Online Learning

---

# 🔒 Privacy

This project is designed for responsible AI-assisted proctoring.

- Local (edge) inference wherever possible
- No unnecessary cloud processing
- User privacy should always comply with institutional and legal policies

---

# 📈 Future Improvements

- Voice activity detection
- Browser activity monitoring
- Screen monitoring
- Liveness detection
- Anti-spoofing
- Multi-camera support
- Cloud dashboard
- Analytics portal
- Exam report generation

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push the branch
5. Open a Pull Request

---

# ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

---

# 📄 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

**Naveen Singh Rawat**

GitHub: https://github.com/naveenrwt007

---

# 🙌 Acknowledgements

Special thanks to the open-source community and the developers of:

- OpenCV
- PyTorch
- Ultralytics YOLO
- MediaPipe
- InsightFace
- ONNX Runtime

Their incredible work makes projects like this possible.