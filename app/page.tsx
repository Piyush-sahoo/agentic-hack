'use client';

import { useState } from 'react';
import CallbackModal from '@/components/CallbackModal';
import VapiWidget from '@/components/VapiWidget';

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="logo">
            <span className="logo-icon">🏨</span>
            <h1>Sample Hotel</h1>
          </div>
          <a href="#" className="back-link">← Back to Home</a>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Voice Assistant Section */}
          <section className="voice-assistant-section">
            <h2 className="section-title">Voice Assistant</h2>
            <p className="section-description">
              Click the microphone button below to start talking with our AI assistant
            </p>

            {/* Tips Box */}
            <div className="tips-box">
              <h3>Tips for Best Experience:</h3>
              <ul>
                <li>Click the microphone button to start talking</li>
                <li>Speak clearly and naturally</li>
                <li>You can speak in English or Hindi</li>
                <li>Wait for the agent to finish before speaking</li>
                <li>If you need more help, request a callback below</li>
              </ul>
            </div>

            {/* Request Callback Button */}
            <div className="callback-section">
              <button
                onClick={() => setIsModalOpen(true)}
                className="callback-link"
              >
                Request a callback instead
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* Callback Modal */}
      <CallbackModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Vapi Widget */}
      <VapiWidget />
    </>
  );
}
