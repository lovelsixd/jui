import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    YT?: any;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Para você ❤️" },
      { name: "description", content: "Uma pequena mensagem para você." },
      { property: "og:title", content: "Para você ❤️" },
      { property: "og:description", content: "Uma pequena mensagem para você." },
    ],
  }),
  component: LovePage,
});

const MESSAGES = [
  "Oi, meu amor...",
  "Hoje não é uma data especial.",
  "Não é aniversário.",
  "Não é Dia dos Namorados.",
  "Não existe motivo específico.",
  "Mas existe você.",
  "Eu só queria que você soubesse...",
  "Que você é muito importante para mim.",
  "Que sua presença ilumina meus dias.",
  "Que seu sorriso tem o poder de mudar meu humor.",
  "Que eu adoro os momentos que passamos juntos.",
  "Que penso em você mais vezes do que imagina.",
  "Que sou muito feliz por ter você na minha vida.",
  "Às vezes não precisamos de uma ocasião especial para demonstrar carinho.",
  "Porque algumas pessoas são especiais todos os dias.",
  "E você é uma delas.",
  "Eu te amo, Juliana. ❤️",
];

function LovePage() {
  const [phase, setPhase] = useState<"intro" | "typing" | "final">("intro");
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState("");
  const [musicOn, setMusicOn] = useState(false);
  const [rain, setRain] = useState<{ id: number; left: number; delay: number; size: number }[]>([]);
  const [proposalAccepted, setProposalAccepted] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerRef = useRef<any>(null);
  const musicWantedRef = useRef(false);

  // YouTube vídeo: Matheus & Kauan - O Nosso Santo Bateu (novo link)
  const YT_VIDEO_ID = "kbCtpDwVCLQ";

  // Intro -> typing
  useEffect(() => {
    if (phase !== "intro") return;
    const t = setTimeout(() => setPhase("typing"), 3200);
    return () => clearTimeout(t);
  }, [phase]);

  // Typewriter
  useEffect(() => {
    if (phase !== "typing") return;
    if (idx >= MESSAGES.length) {
      const t = setTimeout(() => setPhase("final"), 1200);
      return () => clearTimeout(t);
    }
    const full = MESSAGES[idx];
    if (typed.length < full.length) {
      const t = setTimeout(() => setTyped(full.slice(0, typed.length + 1)), 55);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setTyped("");
      setIdx((i) => i + 1);
    }, 2200);
    return () => clearTimeout(t);
  }, [phase, idx, typed]);

  // Particles canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    type P = { x: number; y: number; r: number; vy: number; vx: number; a: number; heart: boolean };
    const parts: P[] = Array.from({ length: 70 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      vy: -(Math.random() * 0.4 + 0.1),
      vx: (Math.random() - 0.5) * 0.2,
      a: Math.random() * 0.6 + 0.2,
      heart: Math.random() < 0.05,
    }));

    const drawHeart = (x: number, y: number, s: number, a: number) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(0, -3, -5, -3, -5, 0);
      ctx.bezierCurveTo(-5, 3, 0, 5, 0, 8);
      ctx.bezierCurveTo(0, 5, 5, 3, 5, 0);
      ctx.bezierCurveTo(5, -3, 0, -3, 0, 0);
      ctx.fillStyle = `rgba(255,80,110,${a})`;
      ctx.shadowColor = "rgba(255,120,140,0.9)";
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of parts) {
        p.y += p.vy;
        p.x += p.vx;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.heart) {
          drawHeart(p.x, p.y, p.r * 0.8, p.a);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4);
          g.addColorStop(0, `rgba(255,215,150,${p.a})`);
          g.addColorStop(1, "rgba(255,215,150,0)");
          ctx.fillStyle = g;
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // Parallax
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 20;
      const y = (e.clientY / window.innerHeight - 0.5) * 20;
      document.documentElement.style.setProperty("--px", `${x}px`);
      document.documentElement.style.setProperty("--py", `${y}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  // YouTube iframe - simple approach
  useEffect(() => {
    // No complex API needed - we use a direct iframe approach
    return () => {
      // Cleanup if needed
    };
  }, []);

  const toggleMusic = () => {
    setMusicOn((v) => {
      const next = !v;
      musicWantedRef.current = next;
      return next;
    });
  };

  const acceptProposal = () => {
    setProposalAccepted(true);
    // Trigger extra celebration rain
    const drops = Array.from({ length: 80 }, (_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      delay: Math.random() * 3,
      size: Math.random() * 22 + 16,
    }));
    setRain((r) => [...r, ...drops]);
    setTimeout(() => setRain([]), 8000);
  };

  const declineProposal = () => {
    // Nothing happens as requested
  };

  return (
    <div className="love-root">
      <style>{css}</style>

      <canvas ref={canvasRef} className="love-canvas" />
      <div className="love-vignette" />
      <div className="love-glow" />

      {musicOn && (
        <iframe
          className="yt-hidden"
          src={`https://www.youtube.com/embed/${YT_VIDEO_ID}?autoplay=1&loop=1&playlist=${YT_VIDEO_ID}&controls=0&modestbranding=1`}
          title="YouTube video player"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
      {!musicOn && <div className="yt-hidden" />}

      <button className={`music-btn ${musicOn ? "on" : ""}`} onClick={toggleMusic} aria-label="música">
        <span className="music-ico">{musicOn ? "♪" : "♫"}</span>
        <span>{musicOn ? "Pausar música" : "Tocar música"}</span>
      </button>

      <main className="love-stage">
        {phase === "intro" && (
          <div className="intro fade-in-up">
            <p className="intro-text">
              Uma pequena mensagem para você <span className="heart-inline">❤️</span>
            </p>
          </div>
        )}

        {phase === "typing" && (
          <div className="typing-wrap parallax">
            <p className="typing-text" key={idx}>
              {typed}
              <span className="caret" />
            </p>
            <div className="sparkle s1" />
            <div className="sparkle s2" />
            <div className="sparkle s3" />
          </div>
        )}

        {phase === "final" && (
          <div className="final fade-in-up">
            {!proposalAccepted && (
              <div className="proposal-box fade-in-up">
                <h2 className="proposal-text">Você aceita casar comigo?</h2>
                <div className="proposal-buttons">
                  <button className="btn-sim" onClick={acceptProposal}>Sim ❤️</button>
                  <button className="btn-nao" onClick={declineProposal}>Não</button>
                </div>
              </div>
            )}

            {proposalAccepted && (
              <div className="accepted-box fade-in-up">
                <div className="accepted-ring">💍</div>
                <h2 className="accepted-text">Deu certo! 💚</h2>
                <p className="accepted-sub">Eu te amo, Juliana!</p>
              </div>
            )}
          </div>
        )}
      </main>

      <div className="rain">
        {rain.map((d) => (
          <span
            key={d.id}
            className="rain-heart"
            style={{ left: `${d.left}%`, animationDelay: `${d.delay}s`, fontSize: `${d.size}px` }}
          >
            ❤
          </span>
        ))}
      </div>
    </div>
  );
}

const css = `
:root { --px: 0px; --py: 0px; }
.love-root {
  position: fixed; inset: 0; overflow: hidden;
  font-family: 'Cormorant Garamond', 'Playfair Display', Georgia, serif;
  color: #f5e6c8;
  background:
    radial-gradient(ellipse at 20% 10%, #4a0d1a 0%, transparent 55%),
    radial-gradient(ellipse at 80% 90%, #2a0610 0%, transparent 55%),
    radial-gradient(ellipse at 50% 50%, #1a0408 0%, #0a0204 80%);
}
.love-canvas { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
.love-vignette {
  position: absolute; inset: 0; z-index: 2; pointer-events: none;
  background: radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.7) 100%);
}
.love-glow {
  position: absolute; inset: -20%; z-index: 0; pointer-events: none;
  background:
    radial-gradient(circle at 30% 40%, rgba(212,175,55,0.08), transparent 40%),
    radial-gradient(circle at 70% 60%, rgba(160,20,40,0.18), transparent 50%);
  filter: blur(40px);
  animation: drift 18s ease-in-out infinite alternate;
}
@keyframes drift {
  0% { transform: translate(0,0) scale(1); }
  100% { transform: translate(-30px,20px) scale(1.05); }
}

.love-stage {
  position: relative; z-index: 3;
  height: 100%; width: 100%;
  display: flex; align-items: center; justify-content: center;
  padding: 2rem; text-align: center;
}

.intro-text {
  font-size: clamp(1.5rem, 4vw, 2.6rem);
  font-weight: 300; letter-spacing: 0.02em;
  background: linear-gradient(120deg, #f5e6c8 0%, #d4af37 50%, #f5e6c8 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  text-shadow: 0 0 40px rgba(212,175,55,0.2);
}
.heart-inline {
  -webkit-text-fill-color: initial;
  filter: drop-shadow(0 0 8px rgba(255,80,110,0.8));
  animation: beat 1.4s ease-in-out infinite;
  display: inline-block;
}
@keyframes beat {
  0%,100% { transform: scale(1); }
  50% { transform: scale(1.15); }
}

.fade-in-up {
  animation: fadeUp 1.6s cubic-bezier(.2,.7,.2,1) both;
}
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); filter: blur(8px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}

.parallax {
  transform: translate3d(var(--px), var(--py), 0);
  transition: transform .4s ease-out;
}
.typing-wrap { position: relative; max-width: 90vw; }
.typing-text {
  font-size: clamp(1.6rem, 4.5vw, 3rem);
  font-weight: 300; line-height: 1.4;
  background: linear-gradient(120deg, #fff5d8 0%, #d4af37 60%, #fff5d8 100%);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  text-shadow: 0 0 30px rgba(212,175,55,0.15);
  animation: phraseIn 1s cubic-bezier(.2,.7,.2,1) both;
  min-height: 1.4em;
}
@keyframes phraseIn {
  from { opacity: 0; transform: translateY(20px) scale(.98); filter: blur(6px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}
.caret {
  display: inline-block; width: 2px; height: 1em;
  background: #d4af37; margin-left: 4px; vertical-align: -0.15em;
  animation: blink 0.9s steps(1) infinite;
  box-shadow: 0 0 10px #d4af37;
}
@keyframes blink { 50% { opacity: 0; } }

.sparkle {
  position: absolute; width: 6px; height: 6px; border-radius: 50%;
  background: radial-gradient(circle, #fff3c4 0%, rgba(255,243,196,0) 70%);
  filter: blur(0.5px);
  animation: sparkle 3s ease-in-out infinite;
}
.s1 { top: 10%; left: 15%; animation-delay: 0s; }
.s2 { bottom: 18%; right: 12%; animation-delay: 1s; transform: scale(1.6); }
.s3 { top: 50%; right: 8%; animation-delay: 2s; transform: scale(.8); }
@keyframes sparkle {
  0%,100% { opacity: 0; transform: scale(.6); }
  50% { opacity: 1; transform: scale(1.4); }
}

.final { display: flex; flex-direction: column; align-items: center; gap: 2.5rem; }
.final-text {
  font-size: clamp(1.8rem, 5vw, 3.4rem); font-weight: 400;
  background: linear-gradient(120deg, #f5e6c8, #d4af37, #f5e6c8);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  letter-spacing: 0.04em;
}

.heart-3d {
  position: relative; width: 180px; height: 180px;
  background: transparent; border: none; cursor: pointer;
  animation: pulse3d 1.6s ease-in-out infinite;
  filter: drop-shadow(0 0 30px rgba(255,60,90,0.6));
}
.heart-shape, .heart-shape::before, .heart-shape::after {
  position: absolute; content: "";
  width: 90px; height: 140px; border-radius: 50px 50px 0 0;
  background: linear-gradient(135deg, #ff4060 0%, #a01028 60%, #5c0612 100%);
  box-shadow: inset -8px -10px 20px rgba(0,0,0,0.4), inset 6px 6px 14px rgba(255,180,200,0.3);
}
.heart-shape {
  top: 20px; left: 45px;
  transform: rotate(-45deg); transform-origin: 0 100%;
}
.heart-shape::before { display: none; }
.heart-shape::after {
  left: 45px; top: 0; transform: rotate(90deg); transform-origin: 0 100%;
}
.heart-glow { filter: blur(18px); opacity: 0.7; z-index: -1; }
@keyframes pulse3d {
  0%,100% { transform: scale(1) rotateY(0deg); }
  50% { transform: scale(1.08) rotateY(8deg); }
}
.heart-3d::before, .heart-3d::after {
  content: ""; position: absolute; width: 4px; height: 4px; border-radius: 50%;
  background: #ffd6e0; box-shadow: 0 0 12px #ff80a0;
  animation: emit 2s ease-out infinite;
}
.heart-3d::before { top: 20%; left: 20%; }
.heart-3d::after { top: 30%; right: 20%; animation-delay: 1s; }
@keyframes emit {
  0% { opacity: 1; transform: translate(0,0) scale(1); }
  100% { opacity: 0; transform: translate(-30px,-60px) scale(0.3); }
}

.music-btn {
  position: fixed; bottom: 24px; left: 50%; z-index: 10;
  transform: translateX(-50%);
  display: inline-flex; align-items: center; gap: 10px;
  padding: 10px 20px; border-radius: 999px;
  background: linear-gradient(135deg, rgba(212,175,55,0.15), rgba(160,20,40,0.2));
  border: 1px solid rgba(212,175,55,0.4);
  color: #f5e6c8; font-family: inherit; font-size: 0.95rem;
  cursor: pointer; backdrop-filter: blur(10px);
  transition: all .35s ease;
  box-shadow: 0 4px 30px rgba(0,0,0,0.4), inset 0 0 20px rgba(212,175,55,0.05);
}
.music-btn:hover {
  background: linear-gradient(135deg, rgba(212,175,55,0.25), rgba(160,20,40,0.35));
  transform: translateX(-50%) translateY(-2px);
  box-shadow: 0 8px 40px rgba(212,175,55,0.25);
}
.music-btn.on { border-color: rgba(212,175,55,0.7); }
.music-ico { font-size: 1.1rem; color: #d4af37; }

.rain { position: fixed; inset: 0; pointer-events: none; z-index: 5; overflow: hidden; }
.rain-heart {
  position: absolute; top: -10vh; color: #ff4060;
  filter: drop-shadow(0 0 6px rgba(255,80,110,0.8));
  animation: fall 5s linear forwards;
}
@keyframes fall {
  to { transform: translateY(120vh) rotate(360deg); opacity: 0; }
}

.yt-hidden {
  position: fixed; width: 1px; height: 1px; opacity: 0;
  pointer-events: none; border: 0; left: -9999px; top: -9999px;
  overflow: hidden;
}

.proposal-box {
  display: flex; flex-direction: column; align-items: center; gap: 2rem;
  animation: fadeUp 1s cubic-bezier(.2,.7,.2,1) both;
}
.proposal-text {
  font-size: clamp(1.6rem, 4.5vw, 3rem); font-weight: 400;
  background: linear-gradient(120deg, #f5e6c8, #d4af37, #f5e6c8);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  letter-spacing: 0.04em; text-align: center;
  filter: drop-shadow(0 0 20px rgba(212,175,55,0.3));
}
.proposal-buttons {
  display: flex; gap: 1.5rem; flex-wrap: wrap; justify-content: center;
}
.btn-sim {
  padding: 14px 36px; border-radius: 999px; border: none;
  background: linear-gradient(135deg, #2d8a3e, #1a5c28);
  color: #fff; font-family: inherit; font-size: 1.1rem; cursor: pointer;
  box-shadow: 0 4px 30px rgba(45,138,62,0.4), inset 0 0 20px rgba(255,255,255,0.1);
  transition: all .35s ease; letter-spacing: 0.02em;
}
.btn-sim:hover {
  transform: scale(1.08) translateY(-2px);
  box-shadow: 0 8px 40px rgba(45,138,62,0.6), inset 0 0 30px rgba(255,255,255,0.15);
}
.btn-nao {
  padding: 14px 36px; border-radius: 999px; border: none;
  background: linear-gradient(135deg, #8a2d2d, #5c1a1a);
  color: #fff; font-family: inherit; font-size: 1.1rem; cursor: pointer;
  box-shadow: 0 4px 30px rgba(138,45,45,0.4), inset 0 0 20px rgba(255,255,255,0.1);
  transition: all .35s ease; letter-spacing: 0.02em;
}
.btn-nao:hover {
  transform: scale(1.08) translateY(-2px);
  box-shadow: 0 8px 40px rgba(138,45,45,0.6), inset 0 0 30px rgba(255,255,255,0.15);
}

.accepted-box {
  display: flex; flex-direction: column; align-items: center; gap: 1.5rem;
  animation: fadeUp 1s cubic-bezier(.2,.7,.2,1) both;
}
.accepted-ring {
  font-size: clamp(4rem, 10vw, 7rem);
  animation: ringPulse 2s ease-in-out infinite;
  filter: drop-shadow(0 0 30px rgba(212,175,55,0.6));
}
@keyframes ringPulse {
  0%,100% { transform: scale(1) rotate(0deg); }
  50% { transform: scale(1.15) rotate(5deg); }
}
.accepted-text {
  font-size: clamp(2rem, 5.5vw, 3.8rem); font-weight: 400;
  background: linear-gradient(120deg, #c8f5d8, #2dd48a, #c8f5d8);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  letter-spacing: 0.04em;
  filter: drop-shadow(0 0 20px rgba(45,212,138,0.4));
}
.accepted-sub {
  font-size: clamp(1.2rem, 3vw, 1.8rem); font-weight: 300;
  color: #f5e6c8; opacity: 0.9; letter-spacing: 0.02em;
}

@media (max-width: 640px) {
  .music-btn { bottom: 16px; left: 50%; transform: translateX(-50%); padding: 8px 14px; font-size: 0.85rem; }
  .heart-3d { width: 140px; height: 140px; }
  .heart-shape, .heart-shape::after { width: 70px; height: 110px; }
  .heart-shape { top: 15px; left: 35px; }
  .heart-shape::after { left: 35px; }
  .proposal-buttons { gap: 1rem; }
  .btn-sim, .btn-nao { padding: 12px 28px; font-size: 1rem; }
}
`;
