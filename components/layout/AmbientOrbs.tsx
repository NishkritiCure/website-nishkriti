"use client";

export function AmbientOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute rounded-full"
        style={{
          width: 600,
          height: 600,
          top: "-10%",
          left: "-15%",
          background: "radial-gradient(circle, rgba(27,107,84,0.2), transparent 70%)",
          filter: "blur(140px)",
          animation: "orb-drift 28s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 400,
          height: 400,
          bottom: "-5%",
          right: "-10%",
          background: "radial-gradient(circle, rgba(34,184,138,0.1), transparent 70%)",
          filter: "blur(120px)",
          animation: "orb-drift 22s ease-in-out infinite reverse",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 300,
          height: 300,
          top: "40%",
          left: "60%",
          background: "radial-gradient(circle, rgba(62,219,165,0.05), transparent 70%)",
          filter: "blur(100px)",
          animation: "orb-drift 32s ease-in-out infinite",
          animationDelay: "-8s",
        }}
      />
    </div>
  );
}
