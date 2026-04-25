import React, { useRef, useEffect } from 'react';

export default function Beams({
  beamWidth = 2,
  beamHeight = 15,
  beamNumber = 12,
  lightColor = "#ffffff",
  speed = 2,
  noiseIntensity = 1.75,
  scale = 0.2,
  rotation = 0
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let time = 0;

    const resize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      time += speed * 0.01;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate((rotation * Math.PI) / 180);
      ctx.scale(scale + 0.8, scale + 0.8);
      
      const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, canvas.width);
      gradient.addColorStop(0, `${lightColor}40`);
      gradient.addColorStop(1, 'transparent');

      for (let i = 0; i < beamNumber; i++) {
        const angle = (i / beamNumber) * Math.PI * 2 + time * 0.2;
        const x = Math.cos(angle) * (canvas.width * 0.1);
        const y = Math.sin(angle) * (canvas.height * 0.1);
        
        ctx.beginPath();
        ctx.moveTo(0, 0);
        
        const noise = Math.sin(time * noiseIntensity + i) * 50;
        const endX = Math.cos(angle) * (canvas.width * 0.8) + noise;
        const endY = Math.sin(angle) * (canvas.height * 0.8) + noise;
        
        ctx.lineTo(endX, endY);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = beamWidth + Math.sin(time + i) * beamWidth;
        ctx.stroke();
      }
      
      ctx.restore();
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [beamWidth, beamHeight, beamNumber, lightColor, speed, noiseIntensity, scale, rotation]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-none opacity-40 mix-blend-screen"
    />
  );
}
