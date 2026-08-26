import mentoraVideo from "../assets/mentora_corner_motion_background.mp4";

function MentoraAnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {/* =========================
          BACKGROUND VIDEO
      ========================= */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src={mentoraVideo}
        autoPlay
        loop
        muted
        playsInline
      />

      {/* =========================
          BLUE / AZURE COLOR
      ========================= */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-700/70 via-blue-500/55 to-cyan-400/60" />

      {/* =========================
          DARK BLUE DEPTH
      ========================= */}
      <div className="absolute inset-0 bg-blue-900/15" />

      {/* =========================
          BLUE GLOW
      ========================= */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-400/30 rounded-full blur-3xl" />

      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-cyan-300/25 rounded-full blur-3xl" />

      {/* =========================
          MENTORA BRANDING
      ========================= */}
      <div className="absolute inset-0 flex items-center justify-center">
        <h1 className="text-[15vw] sm:text-[12vw] md:text-[10vw] font-black tracking-[0.15em] text-white/15 select-none">
          MENTORAZONE
        </h1>
      </div>

    </div>
  );
}

export default MentoraAnimatedBackground;