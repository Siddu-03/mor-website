"use client";
export default function CRTOverlay() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 z-[9999]" style={{
        background:'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.13) 2px,rgba(0,0,0,0.13) 4px)',
        animation:'scanShift 10s linear infinite'
      }}/>
      <div className="pointer-events-none fixed inset-0 z-[9998]" style={{
        background:'radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,0.72) 100%)'
      }}/>
      <div className="pointer-events-none fixed inset-0 z-[9997]" style={{
        opacity:0.025,
        backgroundImage:`url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundSize:'256px 256px',
        animation:'noiseShift 0.4s steps(1) infinite'
      }}/>
    </>
  );
}
