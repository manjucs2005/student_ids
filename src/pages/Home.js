import React, { useState } from 'react';
import './Home.css';
import { Link } from "react-router-dom";


const Home = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);

  const handleFaceScan = () => {
    setIsScanning(true);
    setScanResult(null);
    
    // Simulate face recognition process
    setTimeout(() => {
      setIsScanning(false);
      setScanResult({
        success: true,
        studentId: 'STU2024001',
        name: 'John Doe',
        department: 'Computer Science',
        status: 'Verified'
      });
    }, 3000);
  };

  return (
    <div className="home">
      {/* Hero Section with Face Recognition Demo */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h1>Smart Campus ID with Face Recognition</h1>
            <p>Advanced facial recognition technology for secure, contactless student identification and campus access.</p>
            <div className="hero-buttons">
              <Link to="/login" className="btn btn-primary btn-large">
               Get Started
                </Link>
              <button className="btn btn-outline btn-large">View Demo</button>
            </div>
          </div>
          
          <div className="face-recognition-demo">
            <div className="scanner-container">
              <div className="scanner-placeholder">
                {isScanning ? (
                  <div className="scanning-animation">
                    <div className="scan-line"></div>
                    <div className="loading-text">Scanning Face...</div>
                  </div>
                ) : scanResult ? (
                  <div className="scan-result success">
                    <div className="result-icon">✅</div>
                    <h3>Identity Verified</h3>
                    <p><strong>ID:</strong> {scanResult.studentId}</p>
                    <p><strong>Name:</strong> {scanResult.name}</p>
                    <p><strong>Department:</strong> {scanResult.department}</p>
                  </div>
                ) : (
                  <div className="scan-ready">
                    <div className="face-icon">👤</div>
                    <p>Ready to Scan</p>
                  </div>
                )}
              </div>
              <button 
                className={`btn btn-scan ${isScanning ? 'scanning' : ''}`}
                onClick={handleFaceScan}
                disabled={isScanning}
              >
                {isScanning ? 'Scanning...' : 'Start Face Scan'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-title">
            <h2>Advanced Face Recognition Features</h2>
            <p>Powered by cutting-edge AI technology for secure campus management</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🔐</div>
              <h3>Biometric Security</h3>
              <p>Advanced facial recognition with liveness detection prevents spoofing and ensures secure authentication.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Instant Verification</h3>
              <p>Real-time face matching with response times under 2 seconds for seamless campus access.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Mobile Integration</h3>
              <p>Students can register and verify using their smartphone cameras from anywhere on campus.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>High Accuracy</h3>
              <p>99.8% recognition accuracy even with changes in lighting, angles, or accessories.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">🛡️</div>
              <h3>Privacy First</h3>
              <p>Encrypted facial data storage with strict privacy controls and GDPR compliance.</p>
            </div>
            
            <div className="feature-card">
              <div className="feature-icon">📊</div>
              <h3>Attendance Tracking</h3>
              <p>Automated class attendance through facial recognition at entry points.</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-title">
            <h2>How Face Recognition Works</h2>
            <p>Simple three-step process for seamless student identification</p>
          </div>
          
          <div className="steps">
            <div className="step">
              <div className="step-icon">📸</div>
              <div className="step-number">1</div>
              <h3>Face Registration</h3>
              <p>Students register their facial biometrics through our secure mobile app or campus kiosks.</p>
            </div>
            
            <div className="step">
              <div className="step-icon">🧠</div>
              <div className="step-number">2</div>
              <h3>AI Processing</h3>
              <p>Our AI extracts unique facial features and creates a secure encrypted biometric template.</p>
            </div>
            
            <div className="step">
              <div className="step-icon">✅</div>
              <div className="step-number">3</div>
              <h3>Instant Verification</h3>
              <p>Quick face scan at campus facilities grants immediate access and logs attendance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Campus Applications Section */}
      <section className="applications">
        <div className="container">
          <div className="section-title">
            <h2>Campus Applications</h2>
            <p>Transform campus operations with facial recognition technology</p>
          </div>
          
          <div className="applications-grid">
            <div className="application-card">
              <h3>Library Access</h3>
              <p>Contactless entry and book checkout using facial recognition.</p>
            </div>
            
            <div className="application-card">
              <h3>Class Attendance</h3>
              <p>Automated attendance tracking as students enter classrooms.</p>
            </div>
            
            <div className="application-card">
              <h3>Exam Verification</h3>
              <p>Secure identity verification during examinations.</p>
            </div>
            
            <div className="application-card">
              <h3>Cafeteria Payments</h3>
              <p>Cashless payments linked to facial recognition.</p>
            </div>
            
            <div className="application-card">
              <h3>Dormitory Security</h3>
              <p>Restricted access to residential buildings.</p>
            </div>
            
            <div className="application-card">
              <h3>Parking Facilities</h3>
              <p>Automated vehicle access and parking management.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <h2>Ready to Implement Face Recognition on Your Campus?</h2>
          <p>Join the future of secure, contactless student identification with our advanced facial recognition system.</p>
          <div className="cta-buttons">
            <button className="btn btn-light btn-large">Schedule Demo</button>
            <button className="btn btn-outline btn-large">Contact Sales</button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;