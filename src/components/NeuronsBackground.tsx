import React, { useRef, useEffect } from 'react';

interface NeuronsBackgroundProps {
  className?: string;
}

export const NeuronsBackground: React.FC<NeuronsBackgroundProps> = ({ className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | undefined>(undefined);
  const mousePositionRef = useRef({ x: 0, y: 0 });
  const nodesRef = useRef<Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    radius: number;
    connections: number[];
  }>>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth || window.innerWidth;
      canvas.height = canvas.offsetHeight || window.innerHeight;
    };

    // Initialize nodes for neuron-like effect
    const initNodes = () => {
      // Reduce node count on mobile for better performance
      const isMobile = window.innerWidth < 768;
      const nodeCount = isMobile ? 40 : 80;
      nodesRef.current = [];
      for (let i = 0; i < nodeCount; i++) {
        nodesRef.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          radius: Math.random() * 3 + 1,
          connections: []
        });
      }
    };

    // Mouse move handler
    const handleMouseMove = (e: MouseEvent) => {
      mousePositionRef.current = {
        x: e.clientX,
        y: e.clientY
      };
    };

    // Animation loop
    const animate = () => {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const nodes = nodesRef.current;
      const mouse = mousePositionRef.current;

      // Update node positions
      nodes.forEach((node) => {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x <= 50 || node.x >= canvas.width - 50) node.vx *= -1;
        if (node.y <= 50 || node.y >= canvas.height - 50) node.vy *= -1;
        node.x = Math.max(50, Math.min(canvas.width - 50, node.x));
        node.y = Math.max(50, Math.min(canvas.height - 50, node.y));
        // Mouse interaction - attract nodes to cursor
        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 200) {
          const force = (200 - distance) / 200;
          node.vx += (dx / distance) * force * 0.015;
          node.vy += (dy / distance) * force * 0.015;
        }
        // Limit velocity
        const maxVel = 1.5;
        if (Math.abs(node.vx) > maxVel) node.vx = Math.sign(node.vx) * maxVel;
        if (Math.abs(node.vy) > maxVel) node.vy = Math.sign(node.vy) * maxVel;
      });

      // Draw connections (synapses)
      nodes.forEach((node) => {
        nodes.forEach((otherNode) => {
          if (node >= otherNode) return;
          if (!ctx) return;
          const dx = node.x - otherNode.x;
          const dy = node.y - otherNode.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 120) {
            const opacity = (120 - distance) / 120;
            const gradient = ctx.createLinearGradient(node.x, node.y, otherNode.x, otherNode.y);
            gradient.addColorStop(0, `rgba(147, 51, 234, ${opacity * 0.6})`);
            gradient.addColorStop(0.5, `rgba(56, 189, 248, ${opacity * 0.8})`);
            gradient.addColorStop(1, `rgba(147, 51, 234, ${opacity * 0.6})`);
            ctx.strokeStyle = gradient;
            ctx.lineWidth = opacity * 2;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(otherNode.x, otherNode.y);
            ctx.stroke();
            // Add pulse effect on connections
            const pulse = Math.sin(Date.now() * 0.002 + distance * 0.01) * 0.5 + 0.5;
            ctx.strokeStyle = `rgba(56, 189, 248, ${opacity * pulse * 0.3})`;
            ctx.lineWidth = opacity * 3;
            ctx.stroke();
          }
        });
        // Connect to mouse if close
        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 200) {
          if (!ctx) return;
          const opacity = (200 - distance) / 200;
          const gradient = ctx.createLinearGradient(node.x, node.y, mouse.x, mouse.y);
          gradient.addColorStop(0, `rgba(147, 51, 234, ${opacity * 0.8})`);
          gradient.addColorStop(1, `rgba(56, 189, 248, ${opacity * 1.0})`);
          ctx.strokeStyle = gradient;
          ctx.lineWidth = opacity * 3;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
      });

      // Draw nodes (neurons)
      nodes.forEach((node) => {
        if (!ctx) return;
        const dx = mouse.x - node.x;
        const dy = mouse.y - node.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        let radius = node.radius;
        let opacity = 0.7;
        if (distance < 200) {
          const proximity = (200 - distance) / 200;
          radius = node.radius + proximity * 4;
          opacity = 0.7 + proximity * 0.3;
        }
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, radius * 3);
        gradient.addColorStop(0, `rgba(147, 51, 234, ${opacity})`);
        gradient.addColorStop(0.3, `rgba(56, 189, 248, ${opacity * 0.8})`);
        gradient.addColorStop(1, `rgba(147, 51, 234, 0)`);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius * 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(56, 189, 248, ${opacity})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 0.5})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, radius * 0.5, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw cursor node
      if (!ctx) return;
      const cursorGradient = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 20);
      cursorGradient.addColorStop(0, 'rgba(56, 189, 248, 0.8)');
      cursorGradient.addColorStop(0.5, 'rgba(147, 51, 234, 0.6)');
      cursorGradient.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = cursorGradient;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 20, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.9)';
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 6, 0, Math.PI * 2);
      ctx.fill();
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    // Setup
    resizeCanvas();
    initNodes();
    window.addEventListener('resize', () => {
      resizeCanvas();
      initNodes();
    });
    window.addEventListener('mousemove', handleMouseMove);
    animate();

    // Cleanup
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className={className || 'absolute inset-0'} style={{ pointerEvents: 'none' }}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: 'transparent', pointerEvents: 'none' }}
        aria-hidden="true"
      />
    </div>
  );
}; 