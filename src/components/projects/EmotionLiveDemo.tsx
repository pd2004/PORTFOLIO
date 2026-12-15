import { useEffect, useRef, useState } from 'react';
import type Human from '@vladmandic/human';
import { Camera, CircleAlert, LoaderCircle, Square } from 'lucide-react';

const EMOTIONS = [
  { key: 'angry', label: 'Angry' },
  { key: 'disgust', label: 'Disgust' },
  { key: 'fear', label: 'Fear' },
  { key: 'happy', label: 'Happy' },
  { key: 'neutral', label: 'Neutral' },
  { key: 'sad', label: 'Sad' },
  { key: 'surprise', label: 'Surprise' },
] as const;

type EmotionKey = (typeof EMOTIONS)[number]['key'];
type EmotionScores = Record<EmotionKey, number>;
type Phase = 'idle' | 'requesting' | 'loading' | 'running' | 'error';

const EMPTY_SCORES: EmotionScores = {
  angry: 0,
  disgust: 0,
  fear: 0,
  happy: 0,
  neutral: 0,
  sad: 0,
  surprise: 0,
};

export function EmotionLiveDemo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const overlayRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const humanRef = useRef<Human | null>(null);
  const frameRef = useRef<number | null>(null);
  const runningRef = useRef(false);
  const [phase, setPhase] = useState<Phase>('idle');
  const [scores, setScores] = useState<EmotionScores>(EMPTY_SCORES);
  const [topEmotion, setTopEmotion] = useState<string | null>(null);
  const [error, setError] = useState('');

  const stopCamera = () => {
    runningRef.current = false;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    frameRef.current = null;
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
    const context = overlayRef.current?.getContext('2d');
    if (context && overlayRef.current) {
      context.clearRect(0, 0, overlayRef.current.width, overlayRef.current.height);
    }
    setScores(EMPTY_SCORES);
    setTopEmotion(null);
    setError('');
    setPhase('idle');
  };

  useEffect(() => () => {
    runningRef.current = false;
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
  }, []);

  const startCamera = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      setError('This browser cannot access a camera. Try a current version of Chrome, Edge, Firefox, or Safari.');
      setPhase('error');
      return;
    }

    setError('');
    setPhase('requesting');

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } },
      });
      streamRef.current = stream;
      const video = videoRef.current;
      if (!video) throw new Error('Camera preview could not be initialized.');

      video.srcObject = stream;
      await video.play();
      setPhase('loading');
      if (!humanRef.current) {
        const { default: HumanModel } = await import('@vladmandic/human');
        humanRef.current = new HumanModel({
          backend: 'webgl',
          modelBasePath: 'https://cdn.jsdelivr.net/npm/@vladmandic/human@3.3.6/models/',
          face: {
            enabled: true,
            detector: { enabled: true, maxDetected: 1, minConfidence: 0.25 },
            mesh: { enabled: false },
            iris: { enabled: false },
            description: { enabled: false },
            emotion: { enabled: true, minConfidence: 0 },
          },
          body: { enabled: false },
          hand: { enabled: false },
          object: { enabled: false },
          gesture: { enabled: false },
          segmentation: { enabled: false },
        });
        await humanRef.current.load();
      }

      const canvas = overlayRef.current;
      if (!canvas) throw new Error('Camera overlay could not be initialized.');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      runningRef.current = true;
      setPhase('running');

      let previousInference = 0;
      const detectFrame = async () => {
        if (!runningRef.current || !videoRef.current || !overlayRef.current) return;

        if (videoRef.current.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
          const now = performance.now();
          if (now - previousInference >= 220) {
            previousInference = now;
            const human = humanRef.current;
            if (!human) return;
            let result;
            try {
              result = await human.detect(videoRef.current);
            } catch {
              runningRef.current = false;
              streamRef.current?.getTracks().forEach((track) => track.stop());
              streamRef.current = null;
              setError('Live inference stopped unexpectedly. Try starting the camera again.');
              setPhase('error');
              return;
            }
            if (!runningRef.current) return;

            const face = result.face[0];
            const context = overlayRef.current.getContext('2d');
            context?.clearRect(0, 0, overlayRef.current.width, overlayRef.current.height);

            if (face) {
              const [x, y, width, height] = face.box;
              if (context) {
                context.strokeStyle = '#A6B6A0';
                context.lineWidth = Math.max(2, overlayRef.current.width / 320);
                context.strokeRect(x, y, width, height);
              }

              const nextScores = { ...EMPTY_SCORES };
              face.emotion?.forEach(({ emotion, score }) => {
                if (emotion in nextScores) nextScores[emotion as EmotionKey] = score;
              });
              const highest = face.emotion?.reduce<(typeof face.emotion)[number] | null>(
                (best, item) => (!best || item.score > best.score ? item : best),
                null,
              );
              setScores(nextScores);
              setTopEmotion(highest ? highest.emotion : null);
            } else {
              setScores(EMPTY_SCORES);
              setTopEmotion(null);
            }
          }
        }

        frameRef.current = requestAnimationFrame(detectFrame);
      };

      frameRef.current = requestAnimationFrame(detectFrame);
    } catch (cause) {
      streamRef.current?.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      if (videoRef.current) videoRef.current.srcObject = null;
      runningRef.current = false;
      setPhase('error');
      if (cause instanceof DOMException && cause.name === 'NotAllowedError') {
        setError('Camera access was denied. Allow camera access for this site in your browser settings, then try again.');
      } else if (cause instanceof DOMException && cause.name === 'NotFoundError') {
        setError('No camera was found on this device.');
      } else {
        setError('The camera or expression model could not start. Check your connection and try again.');
      }
    }
  };

  const statusText = {
    idle: 'Camera off',
    requesting: 'Waiting for permission',
    loading: 'Loading expression model',
    running: 'Live inference',
    error: 'Demo unavailable',
  }[phase];

  return (
    <section className="mb-16 border border-bone-line bg-graphite/50 p-5 md:mb-24 md:p-8" aria-label="Live expression demo">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="mb-2 font-mono text-[10px] uppercase tracking-[0.25em] text-sage">Interactive demo</div>
          <h2 className="font-display text-3xl text-bone md:text-4xl">Try live expression detection</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-bone-dim">
            Start the camera to see face detection and seven expression scores update in real time.
          </p>
        </div>
        <div className="flex items-center gap-2 border border-bone-line px-3 py-2 font-mono text-[9px] uppercase tracking-wider text-bone-dim" aria-live="polite">
          <span className={`h-1.5 w-1.5 rounded-full ${phase === 'running' ? 'bg-sage' : 'bg-bone-faint'}`} />
          {statusText}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="relative flex aspect-video min-h-56 items-center justify-center overflow-hidden border border-bone-line bg-obsidian">
          <video
            ref={videoRef}
            className={`absolute inset-0 h-full w-full scale-x-[-1] object-cover ${phase === 'running' || phase === 'loading' ? 'block' : 'hidden'}`}
            playsInline
            muted
            aria-label="Your live camera preview"
          />
          <canvas
            ref={overlayRef}
            className={`pointer-events-none absolute inset-0 h-full w-full scale-x-[-1] ${phase === 'running' ? 'block' : 'hidden'}`}
            aria-hidden="true"
          />
          {phase !== 'running' && phase !== 'loading' && (
            <div className="flex max-w-xs flex-col items-center px-6 text-center">
              {phase === 'requesting' ? (
                <LoaderCircle size={26} className="mb-4 animate-spin text-sage" aria-hidden="true" />
              ) : phase === 'error' ? (
                <CircleAlert size={26} className="mb-4 text-steel" aria-hidden="true" />
              ) : (
                <Camera size={26} className="mb-4 text-sage" aria-hidden="true" />
              )}
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-dim">
                {phase === 'error' ? 'Camera stopped' : phase === 'requesting' ? 'Waiting for browser permission' : 'Camera preview is off'}
              </span>
            </div>
          )}
          {phase === 'running' && topEmotion && (
            <div className="absolute left-3 top-3 scale-x-[-1] border border-sage/60 bg-obsidian/80 px-3 py-2 font-mono text-[10px] uppercase tracking-wider text-sage">
              {topEmotion}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="mb-5 flex items-center justify-between border-b border-bone-line pb-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone-faint">Expression scores</span>
            <span className="font-mono text-[9px] text-bone-faint">{topEmotion ? `Top: ${topEmotion}` : 'Waiting for a face'}</span>
          </div>
          <div className="flex flex-1 flex-col justify-center gap-3" aria-live="polite">
            {EMOTIONS.map(({ key, label }) => (
              <div key={key} className="grid grid-cols-[76px_1fr_42px] items-center gap-3">
                <span className={`font-mono text-[9px] uppercase tracking-wider ${topEmotion === key ? 'text-sage' : 'text-bone-dim'}`}>{label}</span>
                <div className="h-1.5 overflow-hidden bg-charcoal">
                  <div className="h-full bg-sage transition-[width] duration-200" style={{ width: `${Math.min(scores[key] * 100, 100)}%` }} />
                </div>
                <span className="text-right font-mono text-[9px] tabular-nums text-bone-faint">{Math.round(scores[key] * 100)}%</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={phase === 'running' || phase === 'loading' ? stopCamera : startCamera}
            disabled={phase === 'requesting'}
            className="mt-6 flex w-full items-center justify-center gap-3 border border-sage/50 px-5 py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-sage transition-colors hover:bg-sage/10 disabled:cursor-wait disabled:opacity-60"
          >
            {phase === 'running' || phase === 'loading' ? <Square size={13} /> : phase === 'requesting' ? <LoaderCircle size={15} className="animate-spin" /> : <Camera size={15} />}
            {phase === 'running' || phase === 'loading' ? 'Stop camera' : phase === 'requesting' ? 'Waiting for permission' : phase === 'error' ? 'Try again' : 'Start live camera demo'}
          </button>
        </div>
      </div>

      {error && <p role="alert" className="mt-4 border-l border-steel pl-3 font-mono text-[10px] leading-relaxed text-steel">{error}</p>}

      <div className="mt-6 grid gap-3 border-t border-bone-line pt-5 text-[11px] leading-relaxed text-bone-faint md:grid-cols-2">
        <p><span className="text-bone-dim">Privacy:</span> Video is processed in this browser and is not uploaded or recorded. Camera turns off when you press Stop or leave the project.</p>
        <p><span className="text-bone-dim">Model:</span> The live widget uses the open-source Oarriaga expression model. The original CNN checkpoint is not included in the public repository, so these results are a separate demo.</p>
      </div>
      <p className="mt-3 font-mono text-[9px] leading-relaxed text-bone-faint">
        Facial expressions can be ambiguous; these are model estimates and do not establish how someone actually feels.
      </p>
    </section>
  );
}
