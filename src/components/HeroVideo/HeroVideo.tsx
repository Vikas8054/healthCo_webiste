import { useEffect, useRef, useState } from 'react';
import { Play, Pause } from 'lucide-react';
import './HeroVideo.css';

// Minimal typings for the bits of the YouTube IFrame API we use.
type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  destroy: () => void;
};
type YTNamespace = {
  Player: new (
    el: HTMLElement,
    options: {
      host?: string;
      videoId: string;
      width?: string;
      height?: string;
      playerVars?: Record<string, number | string>;
      events?: {
        onReady?: () => void;
        onStateChange?: (e: { data: number }) => void;
      };
    }
  ) => YTPlayer;
};
declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

const API_SRC = 'https://www.youtube.com/iframe_api';
const STATE = { ENDED: 0, PLAYING: 1, PAUSED: 2 } as const;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  return new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previous?.();
      if (window.YT) resolve(window.YT);
    };
    if (!document.querySelector(`script[src="${API_SRC}"]`)) {
      const s = document.createElement('script');
      s.src = API_SRC;
      s.async = true;
      document.head.appendChild(s);
    }
  });
}

type Status = 'idle' | 'playing' | 'paused';

// A clean, chrome-free YouTube player: our own cover and play/pause button,
// with YouTube's title bar and "Watch on YouTube" strip cropped out of view.
export function HeroVideo({ videoId, title }: { videoId: string; title: string }) {
  const mountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const wantPlayRef = useRef(false);
  const [status, setStatus] = useState<Status>('idle');
  const [poster, setPoster] = useState(`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`);

  useEffect(() => {
    let cancelled = false;
    loadYouTubeApi().then((YT) => {
      if (cancelled || !mountRef.current) return;
      playerRef.current = new YT.Player(mountRef.current, {
        host: 'https://www.youtube-nocookie.com',
        videoId,
        width: '100%',
        height: '100%',
        playerVars: {
          controls: 0,
          rel: 0,
          playsinline: 1,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          modestbranding: 1,
        },
        events: {
          onReady: () => {
            readyRef.current = true;
            if (wantPlayRef.current) playerRef.current?.playVideo();
          },
          onStateChange: (e) => {
            if (e.data === STATE.PLAYING) setStatus('playing');
            else if (e.data === STATE.PAUSED) setStatus('paused');
            else if (e.data === STATE.ENDED) {
              playerRef.current?.seekTo(0, true);
              playerRef.current?.pauseVideo();
              setStatus('idle');
            }
          },
        },
      });
    });
    return () => {
      cancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
      readyRef.current = false;
    };
  }, [videoId]);

  const toggle = () => {
    if (status === 'playing') {
      playerRef.current?.pauseVideo();
      setStatus('paused');
      return;
    }
    wantPlayRef.current = true;
    if (readyRef.current) playerRef.current?.playVideo();
    setStatus('playing');
  };

  return (
    <div className={`hero-video hero-video-${status}`}>
      <div className="hero-video-crop">
        <div ref={mountRef} />
      </div>

      {status === 'idle' && (
        <img
          className="hero-video-poster-img"
          src={poster}
          alt=""
          onError={() => setPoster(`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`)}
        />
      )}

      <button
        type="button"
        className="hero-video-toggle"
        onClick={toggle}
        aria-label={status === 'playing' ? `Pause ${title}` : `Play ${title}`}
      >
        <span className="hero-video-toggle-icon">
          {status === 'playing' ? <Pause size={24} fill="currentColor" /> : <Play size={26} fill="currentColor" />}
        </span>
      </button>
    </div>
  );
}
