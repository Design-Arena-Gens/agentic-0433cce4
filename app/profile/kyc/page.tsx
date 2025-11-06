"use client";

import { useEffect, useRef, useState } from 'react';
import Tesseract from 'tesseract.js';

export default function KycPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [step, setStep] = useState<'intro'|'doc'|'selfie'|'processing'|'done'>('intro');
  const [docImage, setDocImage] = useState<string | null>(null);
  const [selfieImage, setSelfieImage] = useState<string | null>(null);
  const [ocrText, setOcrText] = useState<string>('');

  useEffect(() => {
    if (step === 'doc' || step === 'selfie') {
      (async () => {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: step === 'doc' ? 'environment' : 'user' }, audio: false });
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            await videoRef.current.play();
          }
        } catch (e) {
          console.error(e);
        }
      })();
    }
    return () => {
      const v = videoRef.current;
      const s = v && (v.srcObject as MediaStream | null);
      s?.getTracks().forEach(t => t.stop());
    }
  }, [step]);

  const capture = async () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    if (step === 'doc') {
      setDocImage(dataUrl);
      setStep('selfie');
    } else if (step === 'selfie') {
      setSelfieImage(dataUrl);
      setStep('processing');
      try {
        const { data } = await Tesseract.recognize(dataUrl, 'eng');
        setOcrText(data.text.slice(0, 400));
      } catch {}
      setTimeout(() => setStep('done'), 1500);
    }
  };

  return (
    <main className="mx-auto max-w-md p-4 space-y-4">
      <h1 className="text-xl font-semibold">KYC Verification</h1>

      {step === 'intro' && (
        <div className="space-y-3">
          <p className="text-gray-700">We will scan your government ID and a selfie for verification.</p>
          <button className="btn bg-himal-600 text-white px-4" onClick={()=>setStep('doc')}>Start scanning</button>
        </div>
      )}

      {(step === 'doc' || step === 'selfie') && (
        <div className="space-y-3">
          <div className="aspect-[3/4] bg-black/5 rounded-lg overflow-hidden">
            <video ref={videoRef} playsInline muted className="w-full h-full object-cover" />
          </div>
          <button className="btn bg-pahad-600 text-white w-full" onClick={capture}>Capture {step === 'doc' ? 'Document' : 'Selfie'}</button>
          <canvas ref={canvasRef} className="hidden" />
        </div>
      )}

      {step === 'processing' && (
        <div className="text-gray-700">Processing your documents?</div>
      )}

      {step === 'done' && (
        <div className="space-y-3">
          <div className="card p-4">
            <div className="font-medium mb-2">Captured Document</div>
            {docImage && <img src={docImage} alt="doc" className="w-full rounded-lg" />}
          </div>
          <div className="card p-4">
            <div className="font-medium mb-2">Selfie</div>
            {selfieImage && <img src={selfieImage} alt="selfie" className="w-full rounded-lg" />}
          </div>
          {ocrText && (
            <div className="card p-4">
              <div className="font-medium mb-2">Scanned Text (preview)</div>
              <pre className="whitespace-pre-wrap text-sm text-gray-700">{ocrText}</pre>
            </div>
          )}
          <div className="bg-green-50 text-green-800 p-3 rounded-lg border border-green-200">Verification complete (demo).</div>
        </div>
      )}
    </main>
  );
}
