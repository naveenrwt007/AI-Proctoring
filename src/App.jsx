import { useEffect, useRef, useState } from 'react';
import { FilesetResolver, FaceLandmarker } from '@mediapipe/tasks-vision';

const AWAY_THRESHOLD_SECONDS = 5;
const AWAY_THRESHOLD_RATIO = 0.2;
const NO_FACE_THRESHOLD_SECONDS = 3;
const MIN_FACE_AREA_RATIO = 0.08;
const EDGE_MARGIN_RATIO = 0.08;

function App() {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const landmarkerRef = useRef(null);
  const rafRef = useRef(null);
  const awayStartRef = useRef(null);
  const noFaceStartRef = useRef(null);
  const lastAlertRef = useRef('');

  const [status, setStatus] = useState('Preparing camera…');
  const [faceCount, setFaceCount] = useState(0);
  const [awaySeconds, setAwaySeconds] = useState(0);
  const [alerts, setAlerts] = useState([]);
  const [activeFlags, setActiveFlags] = useState([]);

  useEffect(() => {
    let cancelled = false;

    const initialise = async () => {
      if (!navigator.mediaDevices?.getUserMedia) {
        setStatus('Camera access is not available in this browser.');
        return;
      }

      try {
        const vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.0/wasm'
        );

        const createLandmarker = async (delegate) => {
          return FaceLandmarker.createFromOptions(vision, {
            baseOptions: {
              modelAssetPath:
                'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
              delegate,
            },
            runningMode: 'VIDEO',
            numFaces: 2,
          });
        };

        let landmarker;
        try {
          landmarker = await createLandmarker('GPU');
        } catch (gpuError) {
          console.warn('GPU face detection unavailable, falling back to CPU.', gpuError);
          landmarker = await createLandmarker('CPU');
        }

        if (cancelled) return;
        landmarkerRef.current = landmarker;

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false,
        });

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play();
        }

        setStatus('Camera active. Watching for anomalies…');
        startDetection();
      } catch (error) {
        console.error(error);
        setStatus('Unable to start detection. Check camera permissions and browser support.');
      }
    };

    initialise();

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const addAlert = (message) => {
    if (lastAlertRef.current === message) return;
    lastAlertRef.current = message;
    setAlerts((prev) => [{ id: Date.now(), message }, ...prev].slice(0, 5));
  };

  const startDetection = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const landmarker = landmarkerRef.current;

    if (!video || !canvas || !landmarker) return;

    const draw = () => {
      const width = video.videoWidth || 640;
      const height = video.videoHeight || 480;

      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(video, 0, 0, width, height);

      const result = landmarker.detectForVideo(video, performance.now());
      const faces = result.faceLandmarks ?? [];
      const flags = [];
      setFaceCount(faces.length);

      if (faces.length > 1) {
        addAlert('Multiple faces detected.');
        flags.push('multiple faces');
        awayStartRef.current = null;
        noFaceStartRef.current = null;
        setAwaySeconds(0);
      } else if (faces.length === 1) {
        const landmarkSet = faces[0];
        const { lookingAway } = evaluateGaze(landmarkSet);
        const bounds = getFaceBounds(landmarkSet, width, height);
        const faceAreaRatio = (bounds.right - bounds.left) * (bounds.bottom - bounds.top) / (width * height);

        if (lookingAway) {
          if (!awayStartRef.current) {
            awayStartRef.current = performance.now();
          }

          const elapsedMs = performance.now() - awayStartRef.current;
          const elapsedSeconds = elapsedMs / 1000;
          setAwaySeconds(Math.min(elapsedSeconds, AWAY_THRESHOLD_SECONDS));
          flags.push('gaze away');

          if (elapsedSeconds >= AWAY_THRESHOLD_SECONDS && lastAlertRef.current !== 'User looked away for 5+ continuous seconds.') {
            addAlert('User looked away for 5+ continuous seconds.');
          }
        } else {
          awayStartRef.current = null;
          setAwaySeconds(0);
        }

        if (faceAreaRatio < MIN_FACE_AREA_RATIO) {
          flags.push('low visibility');
          addAlert('Face is too small or partially obscured.');
        }

        if (
          bounds.left < width * EDGE_MARGIN_RATIO ||
          bounds.right > width * (1 - EDGE_MARGIN_RATIO) ||
          bounds.top < height * EDGE_MARGIN_RATIO ||
          bounds.bottom > height * (1 - EDGE_MARGIN_RATIO)
        ) {
          flags.push('near edge');
          addAlert('Face is near the edge of the frame.');
        }

        noFaceStartRef.current = null;
      } else {
        awayStartRef.current = null;
        if (!noFaceStartRef.current) {
          noFaceStartRef.current = performance.now();
        }

        const elapsedMs = performance.now() - noFaceStartRef.current;
        const elapsedSeconds = elapsedMs / 1000;
        if (elapsedSeconds >= NO_FACE_THRESHOLD_SECONDS) {
          flags.push('no face');
          addAlert('No face detected for 3+ seconds.');
        }
        setAwaySeconds(0);
      }

      setActiveFlags(flags);

      faces.forEach((landmarks, index) => {
        const bounds = getFaceBounds(landmarks, width, height);

        ctx.strokeStyle = index === 0 ? '#38bdf8' : '#f472b6';
        ctx.lineWidth = 2;
        ctx.strokeRect(bounds.left, bounds.top, bounds.right - bounds.left, bounds.bottom - bounds.top);
        ctx.fillStyle = index === 0 ? '#38bdf8' : '#f472b6';
        ctx.beginPath();
        ctx.arc((bounds.left + bounds.right) / 2, (bounds.top + bounds.bottom) / 2, 5, 0, Math.PI * 2);
        ctx.fill();
      });

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);
  };

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Client-side AI proctoring</p>
          <h1>Real-Time Edge Proctoring POC</h1>
          <p className="subtitle">
            Lightweight, browser-based monitoring for multiple faces and inattentive gaze using MediaPipe on-device.
          </p>
        </div>
        <div className="status-pill">{status}</div>
      </header>

      <main className="layout">
        <section className="video-card">
          <div className="video-wrapper">
            <video ref={videoRef} autoPlay muted playsInline className="video" />
            <canvas ref={canvasRef} className="overlay" />
          </div>
        </section>

        <aside className="metrics-card">
          <div className="metric">
            <span>Faces detected</span>
            <strong>{faceCount}</strong>
          </div>
          <div className="metric">
            <span>Looking away</span>
            <strong>{awaySeconds.toFixed(1)}s</strong>
          </div>
          <div className="metric warning">
            <span>Alerts</span>
            <strong>{alerts.length}</strong>
          </div>

          <h2>Live rules</h2>
          <ul>
            <li>Alert when more than one face enters the frame.</li>
            <li>Alert when gaze stays off-screen for 5+ continuous seconds.</li>
            <li>Runs fully in the browser to reduce server cost and preserve privacy.</li>
          </ul>

          <h2>Active flags</h2>
          <div className="flag-list">
            {activeFlags.length === 0 ? (
              <p className="empty">No active anomalies.</p>
            ) : (
              activeFlags.map((flag) => (
                <span key={flag} className="flag-chip">
                  {flag}
                </span>
              ))
            )}
          </div>

          <h2>Recent alerts</h2>
          <div className="alerts">
            {alerts.length === 0 ? (
              <p className="empty">No alerts yet.</p>
            ) : (
              alerts.map((alert) => (
                <div key={alert.id} className="alert-item">
                  <strong>{alert.message}</strong>
                </div>
              ))
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}

function evaluateGaze(faceLandmarks) {
  const xs = faceLandmarks.map((point) => point.x);
  const ys = faceLandmarks.map((point) => point.y);

  const faceCenterX = (Math.min(...xs) + Math.max(...xs)) / 2;
  const faceCenterY = (Math.min(...ys) + Math.max(...ys)) / 2;

  const dx = faceCenterX - 0.5;
  const dy = faceCenterY - 0.5;
  const lookingAway = Math.abs(dx) > AWAY_THRESHOLD_RATIO || Math.abs(dy) > AWAY_THRESHOLD_RATIO;

  return { lookingAway };
}

function getFaceBounds(faceLandmarks, width, height) {
  const xs = faceLandmarks.map((point) => point.x);
  const ys = faceLandmarks.map((point) => point.y);

  return {
    left: Math.min(...xs) * width,
    top: Math.min(...ys) * height,
    right: Math.max(...xs) * width,
    bottom: Math.max(...ys) * height,
  };
}

export default App;
