"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import WaveSurfer from "wavesurfer.js";

interface Lyric {
  time: number;
  text: string;
}

function parseLrc(lrcText: string): Lyric[] {
  const lines = lrcText.split("\n");
  const lyricsArray: Lyric[] = [];
  const timeRegex = /\[(\d{2}):(\d{2})\.(\d{2,3})\]/;

  for (const line of lines) {
    const match = timeRegex.exec(line);
    if (match) {
      const minutes = parseInt(match[1], 10);
      const seconds = parseInt(match[2], 10);
      const ms = parseInt(match[3], 10);
      const decimalMs = match[3].length === 2 ? ms / 100 : ms / 1000;
      const timeInSeconds = minutes * 60 + seconds + decimalMs;
      const text = line.replace(timeRegex, "").trim();

      if (text) lyricsArray.push({ time: timeInSeconds, text });
    }
  }
  return lyricsArray;
}

function MusicPage() {
  const waveformContainer = useRef<HTMLDivElement>(null);
  const waveSurferInst = useRef<WaveSurfer | null>(null);
  const vinylRef = useRef<HTMLDivElement>(null);
  const isRotating = useRef(false);
  const prevAngle = useRef(0);
  const didMove = useRef(false);
  const totalRotation = useRef(0);

  const [audioTime, setAudioTime] = useState<number>(0);
  const [songLyrics, setSongLyrics] = useState<Lyric[]>([]);
  const [isPaused, setIsPaused] = useState(true);
  const [currentSpin, setCurrentSpin] = useState(0);

  useEffect(() => {
    const fetchMyLyrics = async () => {
      try {
        const res = await fetch("/withoutme.lrc");
        const lyricsString = await res.text();
        const parsedStuff = parseLrc(lyricsString);
        setSongLyrics(parsedStuff);
      } catch (e) {
        console.error(e);
      }
    };

    fetchMyLyrics();
  }, []);

  useEffect(() => {
    if (waveformContainer.current) {
      const wSurfer = WaveSurfer.create({
        container: waveformContainer.current,
        waveColor: "#404040",
        progressColor: "#A2252B",
        barWidth: 4,
        barGap: 3,
        barRadius: 2,
        url: "/withoutme.mp3",
        minPxPerSec: 100,
        hideScrollbar: true,
        autoCenter: true,
      });

      waveSurferInst.current = wSurfer;

      wSurfer.on("audioprocess", (time: number) => {
        setAudioTime(time);
      });

      wSurfer.on("play", () => setIsPaused(false));
      wSurfer.on("pause", () => setIsPaused(true));
      wSurfer.on("finish", () => setIsPaused(true));
    }

    return () => {
      waveSurferInst.current?.destroy();
    };
  }, []);

  const currentLine = songLyrics.findLastIndex((l) => audioTime >= l.time);
  const visibleLine = Math.max(0, currentLine);
  const turnSpeed = 0.04;

  const calculateAngle = (event: React.PointerEvent) => {
    const r = vinylRef.current?.getBoundingClientRect();
    if (!r) return 0;
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = event.clientX - cx;
    const dy = event.clientY - cy;
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  };

  const scrubAudio = (deltaDeg: number) => {
    const ws = waveSurferInst.current;
    if (!ws) return;
    const d = ws.getDuration();
    if (!d || Number.isNaN(d)) return;
    const nxt = Math.min(
      Math.max(0, ws.getCurrentTime() + deltaDeg * turnSpeed),
      d,
    );
    ws.setTime(nxt);
    setAudioTime(nxt);
  };

  return (
    <div className="flex flex-col items-center px-[6vw] overflow-hidden">
      <Image
        src="/back-btn.png"
        width={600}
        height={600}
        alt=""
        style={{
          width: "4vw",
          height: "6vw",
          position: "absolute",
          top: "4vh",
          left: "4vh",
          cursor: "pointer",
          zIndex: 10,
        }}
        onClick={() => {
          window.history.back();
        }}
      />
      <div className="relative h-[30vh] w-full max-w-[80vw] overflow-hidden mb-[6vh] [mask-image:linear-gradient(transparent,black_15%,black_85%,transparent)] [-webkit-mask-image:linear-gradient(transparent,black_15%,black_85%,transparent)]">
        {songLyrics.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <p className="text-[#64748b]">Loading lyrics...</p>
          </div>
        ) : (
          <div
            className="absolute top-1/2 w-full transition-transform duration-500 ease-out"
            style={{
              transform: `translateY(calc(-${visibleLine * 8}vh - 4vh))`,
            }}
          >
            {songLyrics.map((l, i) => {
              const active = i === currentLine;
              return (
                <p
                  key={i}
                  className={`h-[8vh] flex items-center justify-center text-center px-[8vw] font-medium transition-all duration-500 m-0 ${
                    active
                      ? "text-[#A2252B] scale-110 text-[4vw] drop-shadow-[0_0_8px_rgba(162,37,43,0.6)]"
                      : "text-[rgba(255,255,255,0.4)] scale-90 text-[4vw]"
                  }`}
                >
                  {l.text}
                </p>
              );
            })}
          </div>
        )}
      </div>

      <div className="w-full max-w-[80vw] overflow-hidden mb-[4vh]">
        <div ref={waveformContainer}></div>
      </div>

      <div className="text-[rgba(255,255,255,0.4)] text-center text-[3vw] mt-[-2vh]">
        <p>Click to pause/play, rotate to play forward/backward.</p>
      </div>
      <div
        className="flex flex-col items-center justify-center"
        ref={vinylRef}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          isRotating.current = true;
          didMove.current = false;
          prevAngle.current = calculateAngle(event);
        }}
        onPointerMove={(event) => {
          if (!isRotating.current) return;
          const a = calculateAngle(event);
          let shift = a - prevAngle.current;
          if (shift > 180) shift -= 360;
          if (shift < -180) shift += 360;

          if (Math.abs(shift) > 0.2) {
            didMove.current = true;
          }

          prevAngle.current = a;
          totalRotation.current += shift;
          setCurrentSpin(totalRotation.current);
          scrubAudio(shift);
        }}
        onPointerUp={(event) => {
          if (event.currentTarget.hasPointerCapture(event.pointerId)) {
            event.currentTarget.releasePointerCapture(event.pointerId);
          }
          if (!didMove.current) {
            waveSurferInst.current?.playPause();
          }
          isRotating.current = false;
        }}
        onPointerCancel={() => {
          isRotating.current = false;
        }}
        style={{
          width: "100vw",
          position: "fixed",
          bottom: "-15vh",
          left: "0",
          transform: `scale(1.5) rotate(${currentSpin}deg)`,
          transformOrigin: "50% 50%",
          filter: isPaused ? "saturate(0)" : "saturate(1)",
          touchAction: "none",
        }}
      >
        <Image
          src="/shady-battles/lower-disc.png"
          alt=""
          width={1000}
          height={1000}
          style={{ width: "80%", height: "auto" }}
        />
      </div>
    </div>
  );
}

export default MusicPage;
