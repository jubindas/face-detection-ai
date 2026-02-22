import React, { useRef, useEffect, useState } from "react";
import Webcam from "react-webcam";
import * as faceapi from "face-api.js";

function App() {
  const webcamRef = useRef(null);
  const [emotion, setEmotion] = useState("Loading...");

  useEffect(() => {
    loadModels();
  }, []);

  const loadModels = async () => {
    const MODEL_URL = "https://justadudewhohacks.github.io/face-api.js/models";
    await faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL);
    await faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL);
    setEmotion("Detecting...");
    startDetection();
  };

  const startDetection = () => {
    setInterval(async () => {
      if (
        webcamRef.current &&
        webcamRef.current.video &&
        webcamRef.current.video.readyState === 4
      ) {
        const detections = await faceapi
          .detectSingleFace(
            webcamRef.current.video,
            new faceapi.TinyFaceDetectorOptions(),
          )
          .withFaceExpressions();

        if (detections?.expressions) {
          const sorted = Object.entries(detections.expressions).sort(
            (a, b) => b[1] - a[1],
          );
          setEmotion(sorted[0][0]);
        }
      }
    }, 1000);
  };

  const emotionImages = {
    happy:
      "https://i.pinimg.com/736x/b9/1e/61/b91e61b95d8c4e22cea67366833e7ea3.jpg",
    sad: "https://i.pinimg.com/736x/31/ae/c7/31aec7cc57e7b1c68b738e07872a0b49.jpg",
    angry:
      "https://i.pinimg.com/736x/53/8c/73/538c73f70f6acd2a43cf034b890eb25c.jpg",
    surprised:
      "https://i.pinimg.com/736x/d6/8b/a7/d68ba720881cbb8b313c27baea149a7a.jpg",
    neutral:
      "https://i.pinimg.com/736x/5a/47/2f/5a472f82606209cbba801004c437d87f.jpg",
  };

  const getBackground = () => {
    const colors = {
      happy: "linear-gradient(135deg, #f6d365, #fda085)",
      sad: "linear-gradient(135deg, #89f7fe, #66a6ff)",
      angry: "linear-gradient(135deg, #ff6a6a, #ff0000)",
      surprised: "linear-gradient(135deg, #fddb92, #d1fdff)",
      default: "linear-gradient(135deg, #667eea, #764ba2)",
    };
    return colors[emotion] || colors.default;
  };

  return (
    <div style={{ ...styles.container, background: getBackground() }}>
      <div style={styles.card}>
        <h1 style={styles.title}>
          AI Mood Detector:{" "}
          <span style={{ textTransform: "capitalize" }}>{emotion}</span>
        </h1>

        <div style={styles.contentWrapper}>
          <div style={styles.mediaBox}>
            <Webcam
              ref={webcamRef}
              audio={false}
              screenshotFormat="image/jpeg"
              style={styles.mediaElement}
            />
            <p>Your Feed</p>
          </div>

          <div style={styles.mediaBox}>
            {emotionImages[emotion] ? (
              <img
                src={emotionImages[emotion]}
                alt={emotion}
                style={styles.mediaElement}
              />
            ) : (
              <div
                style={{
                  ...styles.mediaElement,
                  background: "rgba(0,0,0,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <h3>Processing...</h3>
              </div>
            )}
            <p>Your Mood</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    transition: "0.5s ease",
    margin: 0,
    overflow: "hidden",
  },
  card: {
    background: "rgba(255, 255, 255, 0.1)",
    padding: "40px",
    borderRadius: "30px",
    textAlign: "center",
    color: "white",
    backdropFilter: "blur(15px)",
    border: "1px solid rgba(255, 255, 255, 0.2)",
    boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
    width: "90%",
    maxWidth: "1200px",
  },
  title: {
    marginBottom: "30px",
    fontSize: "2.5rem",
    textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
  },
  contentWrapper: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: "30px",
    flexWrap: "wrap",
  },
  mediaBox: {
    flex: "1",
    minWidth: "300px",
    maxWidth: "500px",
  },
  mediaElement: {
    width: "100%",
    height: "400px",
    objectFit: "cover",
    borderRadius: "20px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.2)",
    transition: "0.3s ease",
  },
};

export default App;
