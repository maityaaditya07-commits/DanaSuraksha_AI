'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Send,
  Volume2,
  Square,
  X,
  Loader2,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { GeminiHelpLink } from '@/components/GeminiHelpLink';

type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking';

interface AssistantReply {
  source: 'gemini' | 'reference_fallback';
  answer: string;
  warning: string;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}
interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}
interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}
interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

const EXAMPLE_QUESTIONS = [
  'क्या मेरा मक्का भंडारण के लिए तैयार है?',
  'How should I store maize during the monsoon?',
  'What should I check before storing my grain?',
];

export function VoiceAssistantModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { lang } = useLanguage();
  const [question, setQuestion] = useState('');
  const [voiceState, setVoiceState] = useState<VoiceState>('idle');
  const [speechSupported, setSpeechSupported] = useState<boolean>(true);
  const [ttsSupported, setTtsSupported] = useState<boolean>(true);
  const [reply, setReply] = useState<AssistantReply | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    setSpeechSupported(Boolean(win.SpeechRecognition || win.webkitSpeechRecognition));
    setTtsSupported('speechSynthesis' in window);
  }, []);

  useEffect(() => {
    if (!open && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setVoiceState('idle');
    }
  }, [open]);

  if (!open) return null;

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setVoiceState('idle');
  };

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.95;
    utterance.onstart = () => setVoiceState('speaking');
    utterance.onend = () => setVoiceState('idle');
    utterance.onerror = () => setVoiceState('idle');
    window.speechSynthesis.speak(utterance);
  };

  const askQuestion = async (qText: string) => {
    const trimmed = qText.trim();
    if (!trimmed) return;
    setErrorMsg(null);
    setVoiceState('processing');

    try {
      const res = await fetch('/api/ask-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: trimmed, lang }),
      });
      const data = (await res.json()) as AssistantReply & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || 'Could not get an answer.');
      }
      setReply(data);
      if (ttsSupported) {
        speakText(data.answer);
      } else {
        setVoiceState('idle');
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Network error.');
      setVoiceState('idle');
    }
  };

  const startListening = () => {
    if (typeof window === 'undefined') return;
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionLike;
      webkitSpeechRecognition?: new () => SpeechRecognitionLike;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setSpeechSupported(false);
      return;
    }

    stopSpeaking();
    setErrorMsg(null);
    const recognition = new SpeechRec();
    recognition.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || '';
      setQuestion(transcript);
      if (transcript) {
        void askQuestion(transcript);
      } else {
        setVoiceState('idle');
      }
    };

    recognition.onerror = () => {
      setErrorMsg(
        lang === 'hi'
          ? 'आवाज़ स्पष्ट नहीं सुन सके। कृपया नीचे टाइप करके पूछें।'
          : 'Could not capture voice clearly. Please type your question below.'
      );
      setVoiceState('idle');
    };

    recognition.onend = () => {
      setVoiceState((prev) => (prev === 'listening' ? 'idle' : prev));
    };

    recognitionRef.current = recognition;
    setVoiceState('listening');
    recognition.start();
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setVoiceState('idle');
  };

  const labels =
    lang === 'hi'
      ? {
          title: 'दानासुरक्षा से पूछें',
          subtitle: 'हिंदी या अंग्रेज़ी में बोलकर या लिखकर अनाज भंडारण की सलाह पाएं।',
          listenBtn: 'बोलने के लिए माइक दबाएं',
          listening: 'सुन रहा हूँ... बोलिए',
          processing: 'सलाह तैयार हो रही है...',
          speaking: 'सुना रहा हूँ...',
          stopAudio: 'आवाज़ रोकें',
          unsupported:
            'आपके ब्राउज़र में वॉइस पहचान उपलब्ध नहीं है। आप नीचे लिखकर अपना सवाल पूछ सकते हैं।',
          placeholder: 'अपना सवाल लिखें (जैसे: क्या मेरा मक्का भंडारण के लिए तैयार है?)',
          examplesTitle: 'उदाहरण सवाल:',
          askBtn: 'पूछें',
          aiBadge: 'स्मार्ट AI उत्तर',
          fallbackBadge: 'संदर्भ सलाह',
        }
      : {
          title: 'Ask DanaSuraksha',
          subtitle: 'Speak or type your grain storage question in English or Hindi.',
          listenBtn: 'Tap Mic to Speak',
          listening: 'Listening... speak now',
          processing: 'Preparing practical advice...',
          speaking: 'Speaking response...',
          stopAudio: 'Stop Speech',
          unsupported:
            'Voice speech recognition is not supported in this browser. You can still type your question below.',
          placeholder: 'Type your question (e.g., How should I store maize in monsoon?)',
          examplesTitle: 'Example questions:',
          askBtn: 'Ask',
          aiBadge: 'Smart AI Answer',
          fallbackBadge: 'Reference Guidance',
        };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="voice-assistant-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-forest-950/60 p-0 sm:items-center sm:p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl border border-cream-200 bg-cream-50 p-5 sm:p-6 shadow-2xl max-h-[90vh] overflow-y-auto animate-fade-in">
        <div className="flex items-start justify-between gap-3 border-b border-cream-200 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest-800 text-cream-50">
              <Mic className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h2 id="voice-assistant-title" className="text-lg font-bold text-forest-950">
                {labels.title}
              </h2>
              <p className="text-xs text-forest-700">{labels.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close voice assistant"
            className="rounded-lg p-2 text-forest-800 hover:bg-cream-200 focus-ring"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mic Control */}
        <div className="mt-5 flex flex-col items-center text-center">
          {speechSupported ? (
            <div className="relative flex items-center justify-center">
              {voiceState === 'listening' && (
                <span
                  aria-hidden="true"
                  className="absolute h-20 w-20 rounded-full bg-forest-500/30 animate-voice-pulse"
                />
              )}
              <button
                type="button"
                onClick={voiceState === 'listening' ? stopListening : startListening}
                disabled={voiceState === 'processing'}
                className={`relative flex h-16 w-16 items-center justify-center rounded-full shadow-md transition focus-ring ${
                  voiceState === 'listening'
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-forest-800 text-cream-50 hover:bg-forest-700'
                }`}
                aria-label={voiceState === 'listening' ? 'Stop listening' : labels.listenBtn}
              >
                {voiceState === 'processing' ? (
                  <Loader2 className="h-7 w-7 animate-spin" />
                ) : voiceState === 'listening' ? (
                  <MicOff className="h-7 w-7" />
                ) : (
                  <Mic className="h-7 w-7" />
                )}
              </button>
            </div>
          ) : (
            <div className="w-full rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
              {labels.unsupported}
            </div>
          )}

          <p className="mt-2.5 text-xs font-semibold text-forest-800">
            {voiceState === 'listening'
              ? labels.listening
              : voiceState === 'processing'
                ? labels.processing
                : voiceState === 'speaking'
                  ? labels.speaking
                  : speechSupported
                    ? labels.listenBtn
                    : ''}
          </p>

          {voiceState === 'speaking' && (
            <button
              type="button"
              onClick={stopSpeaking}
              className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-red-100 px-3 py-1.5 text-xs font-semibold text-red-900 hover:bg-red-200 focus-ring"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              {labels.stopAudio}
            </button>
          )}
        </div>

        {/* Manual Text Input Fallback */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void askQuestion(question);
          }}
          className="mt-5 flex gap-2"
        >
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={labels.placeholder}
            aria-label={labels.placeholder}
            className="flex-1 rounded-xl border border-cream-300 bg-white px-3.5 py-2.5 text-sm text-forest-950 focus-ring"
          />
          <button
            type="submit"
            disabled={voiceState === 'processing' || !question.trim()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-forest-800 px-4 py-2.5 text-sm font-semibold text-cream-50 hover:bg-forest-700 disabled:opacity-50 focus-ring"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only sm:not-sr-only">{labels.askBtn}</span>
          </button>
        </form>

        {/* Example Questions */}
        <div className="mt-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-forest-700">
            {labels.examplesTitle}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {EXAMPLE_QUESTIONS.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => {
                  setQuestion(ex);
                  void askQuestion(ex);
                }}
                className="rounded-lg border border-cream-300 bg-white px-2.5 py-1.5 text-left text-xs text-forest-900 hover:border-forest-500 hover:bg-forest-50 transition focus-ring"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>

        {errorMsg && (
          <p className="mt-4 rounded-xl bg-red-50 p-3 text-xs text-red-900 border border-red-200">
            {errorMsg}
          </p>
        )}

        {/* Answer Display */}
        {reply && (
          <div className="mt-5 rounded-2xl border border-forest-200 bg-white p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-forest-100 px-2.5 py-0.5 text-[11px] font-bold text-forest-900">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {reply.source === 'gemini' ? labels.aiBadge : labels.fallbackBadge}
              </span>
              {ttsSupported && voiceState !== 'speaking' && (
                <button
                  type="button"
                  onClick={() => speakText(reply.answer)}
                  aria-label="Read answer aloud"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-forest-700 hover:text-forest-950"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              )}
            </div>
            <p className="text-sm leading-relaxed text-forest-950">{reply.answer}</p>
            <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-2.5 text-xs text-amber-950 border border-amber-200">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" aria-hidden="true" />
              <span>{reply.warning}</span>
            </div>
            <div className="pt-1 flex justify-end">
              <GeminiHelpLink variant="pill" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
