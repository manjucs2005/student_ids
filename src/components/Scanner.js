import React, { useRef } from "react";
import "./Scanner.css";

const Scanner = () => {
  const videoRef = useRef();

  const startCamera = async () => {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });
    videoRef.current.srcObject = stream;
  };

  return (
    <div className="scanner">
      <h2>Face Scanner</h2>
      <video ref={videoRef} autoPlay className="camera-feed" />
      <button onClick={startCamera}>Start Scan</button>
    </div>
  );
};

export default Scanner;
