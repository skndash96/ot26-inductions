"use client";
import { useEffect, useRef, useCallback } from "react";

export default function ColorizedVideo({
  src,
  color,
  style,
  className,
}: {
  src: string;
  style?: React.CSSProperties;
  color?: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const rafIdRef = useRef<number>(null);
  const runningRef = useRef(true);

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2); // Cap at 2x for performance
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const ctx = canvas.getContext("2d", {
      alpha: true,
      desynchronized: true, // Better performance
      willReadFrequently: false,
    });
    if (!ctx) return;

    runningRef.current = true;
    let lastFrameTime = 0;
    const targetFPS = 30; // Limit to 30fps for better performance
    const frameInterval = 1000 / targetFPS;

    const draw = (currentTime: number) => {
      if (!runningRef.current) return;

      const elapsed = currentTime - lastFrameTime;

      // Skip frames if not enough time has passed
      if (elapsed < frameInterval) {
        rafIdRef.current = requestAnimationFrame(draw);
        return;
      }

      lastFrameTime = currentTime - (elapsed % frameInterval);

      if (video.readyState >= 2 && video.videoWidth > 0) {
        const cw = canvas.width / Math.min(window.devicePixelRatio || 1, 2);
        const ch = canvas.height / Math.min(window.devicePixelRatio || 1, 2);

        ctx.clearRect(0, 0, cw, ch);

        // Calculate square source (1:1 area from 16:9 video)
        const sSize = video.videoHeight;
        const sx = (video.videoWidth - sSize) / 2;
        const sy = 0;

        // Calculate destination
        const vr = 1;
        const cr = cw / ch;
        let dw, dh, dx, dy;

        if (vr > cr) {
          dw = cw;
          dh = cw / vr;
          dx = 0;
          dy = (ch - dh) / 2;
        } else {
          dh = ch;
          dw = ch * vr;
          dx = (cw - dw) / 2;
          dy = 0;
        }

        // Draw video frame
        ctx.drawImage(video, sx, sy, sSize, sSize, dx, dy, dw, dh);

        if (color) {
          ctx.globalCompositeOperation = "multiply";
          ctx.fillStyle = color;
          ctx.fillRect(dx, dy, dw, dh);

          ctx.globalCompositeOperation = "destination-in";
          ctx.drawImage(video, sx, sy, sSize, sSize, dx, dy, dw, dh);

          ctx.globalCompositeOperation = "source-over";
        }
      }

      rafIdRef.current = requestAnimationFrame(draw);
    };

    const start = () => {
      resizeCanvas();
      rafIdRef.current = requestAnimationFrame(draw);
    };

    // Debounced resize handler
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 150);
    };

    video.addEventListener("loadedmetadata", start);
    video.addEventListener("play", start);
    window.addEventListener("resize", handleResize);

    video.load();

    return () => {
      runningRef.current = false;
      video.removeEventListener("loadedmetadata", start);
      video.removeEventListener("play", start);
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [src, resizeCanvas, color]);

  return (
    <div ref={containerRef} style={style} className={className}>
      <canvas
        ref={canvasRef}
        style={{ display: "block", width: "100%", height: "100%" }}
        className="max-md:opacity-40"
      />
      <video
        ref={videoRef}
        src={src}
        muted
        loop
        autoPlay
        playsInline
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: "none",
        }}
      />
    </div>
  );
}
