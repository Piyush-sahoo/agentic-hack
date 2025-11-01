'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';

// TypeScript declaration for vapi-widget custom element
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'vapi-widget': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          'public-key'?: string;
          'assistant-id'?: string;
          mode?: string;
          theme?: string;
          'base-bg-color'?: string;
          'accent-color'?: string;
          'cta-button-color'?: string;
          'cta-button-text-color'?: string;
          'border-radius'?: string;
          size?: string;
          position?: string;
          title?: string;
          'start-button-text'?: string;
          'end-button-text'?: string;
          'chat-first-message'?: string;
          'chat-placeholder'?: string;
          'voice-show-transcript'?: string;
          'consent-required'?: string;
          'consent-title'?: string;
          'consent-content'?: string;
          'consent-storage-key'?: string;
        },
        HTMLElement
      >;
    }
  }
}

export default function VapiWidget() {
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Debug logging
    console.log('Vapi Widget Loaded');
    console.log('Public Key:', 'f3e7f027-60ad-4b91-b7e1-b585282907b4');
    console.log('Assistant ID:', '7c2af9b0-ae22-43e8-9a31-a8c3a7a39a7a');

    // Listen for Vapi widget events (if available)
    const handleVapiMessage = (event: MessageEvent) => {
      if (event.data?.type?.startsWith('vapi')) {
        console.log('Vapi Event:', event.data);
      }
    };

    window.addEventListener('message', handleVapiMessage);
    return () => window.removeEventListener('message', handleVapiMessage);
  }, []);

  return (
    <>
      <vapi-widget
        public-key="f3e7f027-60ad-4b91-b7e1-b585282907b4"
        assistant-id="7c2af9b0-ae22-43e8-9a31-a8c3a7a39a7a"
        mode="voice"
        theme="dark"
        base-bg-color="#000000"
        accent-color="#14B8A6"
        cta-button-color="#000000"
        cta-button-text-color="#ffffff"
        border-radius="large"
        size="full"
        position="bottom-right"
        title="Book with AI"
        start-button-text="Start"
        end-button-text="End Call"
        chat-first-message="Hey, How can I help you today?"
        chat-placeholder="Type your message..."
        voice-show-transcript="true"
        consent-required="true"
        consent-title="Terms and conditions"
        consent-content='By clicking "Agree," and each time I interact with this AI agent, I consent to the recording, storage, and sharing of my communications with third-party service providers, and as otherwise described in our Terms of Service.'
        consent-storage-key="vapi_widget_consent"
      ></vapi-widget>

      <Script
        src="https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log('✅ Vapi Widget Script Loaded');
        }}
        onError={(e) => {
          console.error('❌ Vapi Widget Script Failed to Load:', e);
        }}
      />
    </>
  );
}
