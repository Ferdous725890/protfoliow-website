'use client'
import * as React from 'react';
import { useEffect, useRef, ReactNode, CSSProperties } from 'react';

interface GlowCardProps {
  children?: ReactNode;
  className?: string;
  glowColor?: 'blue' | 'purple' | 'green' | 'red' | 'orange';
  size?: 'sm' | 'md' | 'lg';
  width?: string | number;
  height?: string | number;
  customSize?: boolean; 
}

const glowColorMap = {
  blue: { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 30, spread: 200 }
};

const sizeMap = {
  sm: 'w-48 h-64',
  md: 'w-70 h-55',
  lg: 'w-80 h-50'
};

const GlowCard: React.FC<GlowCardProps> = ({ 
  children, 
  className = '', 
  glowColor = 'blue',
  size = "md",
  width,
  height,
  customSize = false
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncPointer = (e: PointerEvent) => {
      const { clientX: x, clientY: y } = e;
      if (cardRef.current) {
        cardRef.current.style.setProperty('--x', x.toFixed(2));
        cardRef.current.style.setProperty('--xp', (x / window.innerWidth).toFixed(2));
        cardRef.current.style.setProperty('--y', y.toFixed(2));
        cardRef.current.style.setProperty('--yp', (y / window.innerHeight).toFixed(2));
      }
    };
    document.addEventListener('pointermove', syncPointer);
    return () => document.removeEventListener('pointermove', syncPointer);
  }, []);

  const { base, spread } = glowColorMap[glowColor];

  const getSizeClasses = () => {
    if (customSize) return '';
    return sizeMap[size];
  };

  const getInlineStyles = (): CSSProperties & Record<string, string | number> => {
    const baseStyles: CSSProperties & Record<string, string | number> = {
      '--base': base,
      '--spread': spread,
      '--radius': '14',
      '--border': '3',
      '--backdrop': 'hsl(0 0% 60% / 0.12)',
      '--backup-border': 'var(--backdrop)',
      '--size': '200',
      '--outer': '1',
      '--border-size': 'calc(var(--border, 2) * 1px)',
      '--spotlight-size': 'calc(var(--size, 150) * 1px)',
      '--hue': 'calc(var(--base) + (var(--xp, 0) * var(--spread, 0)))',
      backgroundImage: `radial-gradient(
        var(--spotlight-size) var(--spotlight-size) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(var(--hue, 210) 100% 70% / 0.1), transparent
      )`,
      backgroundColor: 'var(--backdrop, transparent)',
      backgroundSize: 'calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)))',
      backgroundPosition: '50% 50%',
      backgroundAttachment: 'fixed',
      border: 'var(--border-size) solid var(--backup-border)',
      position: 'relative' as const,
      touchAction: 'none' as const,
    };

    if (width !== undefined) {
      baseStyles.width = typeof width === 'number' ? `${width}px` : width;
    }
    if (height !== undefined) {
      baseStyles.height = typeof height === 'number' ? `${height}px` : height;
    }
    return baseStyles;
  };

  const beforeAfterStyles = `
    [data-glow]::before,
    [data-glow]::after {
      pointer-events: none;
      content: "";
      position: absolute;
      inset: calc(var(--border-size) * -1);
      border: var(--border-size) solid transparent;
      border-radius: calc(var(--radius) * 1px);
      background-attachment: fixed;
      background-size: calc(100% + (2 * var(--border-size))) calc(100% + (2 * var(--border-size)));
      background-repeat: no-repeat;
      background-position: 50% 50%;
      mask: linear-gradient(transparent, transparent), linear-gradient(white, white);
      mask-clip: padding-box, border-box;
      mask-composite: intersect;
    }
    [data-glow]::before {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.75) calc(var(--spotlight-size) * 0.75) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(var(--hue, 210) 100% 50% / 1), transparent 100%
      );
      filter: brightness(2);
    }
    [data-glow]::after {
      background-image: radial-gradient(
        calc(var(--spotlight-size) * 0.5) calc(var(--spotlight-size) * 0.5) at
        calc(var(--x, 0) * 1px)
        calc(var(--y, 0) * 1px),
        hsl(0 100% 100% / 1), transparent 100%
      );
    }
    [data-glow] [data-glow] {
      position: absolute;
      inset: 0;
      will-change: filter;
      opacity: var(--outer, 1);
      border-radius: calc(var(--radius) * 1px);
      filter: blur(calc(var(--border-size) * 10));
      background: none;
      pointer-events: none;
      border: none;
    }
  `;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: beforeAfterStyles }} />
      <div
        ref={cardRef}
        data-glow
        style={getInlineStyles()}
        className={`
          ${getSizeClasses()}
          ${!customSize ? 'aspect-[3/4]' : ''}
          rounded-2xl 
          relative 
          grid 
          grid-rows-[1fr_auto] 
          shadow-[0_1rem_2rem_-1rem_black] 
          p-4 
          gap-4 
          backdrop-blur-[5px]
          ${className}
        `}
      >
        <div ref={innerRef} data-glow></div>
        {children}
      </div>
    </>
  );
};

export default GlowCard;


// 🔹 Skills Array
const skills = [
  { id: 1, title: 'HTML', description: 'The foundation of web development for structuring content.', image: "ferdous", buttonText: 'Learn HTML' },
  { id: 2, title: 'CSS', description: 'Styling language to design beautiful web pages.', image: "ferdous", buttonText: 'Learn CSS' },
  { id: 3, title: 'JavaScript', description: 'Programming language for dynamic web functionality.', image: "ferdous", buttonText: 'Learn JavaScript' },
  { id: 4, title: 'TypeScript', description: 'Typed superset of JavaScript for scalable apps.', image: "ferdous", buttonText: 'Learn TypeScript' },
  { id: 5, title: 'React.js', description: 'A powerful JavaScript library for building UI.', image: "ferdous", buttonText: 'Learn React' },
  { id: 6, title: 'Next.js', description: 'React framework for full-stack and production apps.', image: "ferdous", buttonText: 'Learn Next.js' },
  { id: 7, title: 'Tailwind CSS', description: 'Utility-first CSS framework for fast UI design.', image: "ferdous", buttonText: 'Learn Tailwind' },
  { id: 8, title: 'Shadcn UI', description: 'Beautiful, accessible UI components for React.', image: "ferdous", buttonText: 'Learn Shadcn' },
  { id: 9, title: 'Node.js', description: 'Backend runtime for scalable applications.', image: "ferdous", buttonText: 'Learn Node.js' },
  { id: 10, title: 'Express.js', description: 'Fast web framework for Node.js.', image: "ferdous", buttonText: 'Learn Express' },
  { id: 11, title: 'MongoDB', description: 'NoSQL database for modern applications.', image: "ferdous", buttonText: 'Learn MongoDB' },
  { id: 12, title: 'Mongoose', description: 'Elegant MongoDB object modeling for Node.js.', image: "ferdous", buttonText: 'Learn Mongoose' },
  { id: 13, title: 'Git & GitHub', description: 'Version control and collaboration platform.', image: "ferdous", buttonText: 'Learn Git & GitHub' },
  { id: 14, title: 'Linux (Ubuntu)', description: 'OS for developers, terminal-based workflows.', image: "ferdous", buttonText: 'Learn Linux' },
  { id: 15, title: 'Firebase', description: 'Authentication, database, hosting & more.', image: "ferdous", buttonText: 'Learn Firebase' },
  { id: 16, title: 'Cloudinary', description: 'Media management and image optimization.', image: "ferdous", buttonText: 'Learn Cloudinary' },
  { id: 17, title: 'Redux', description: 'State management for scalable apps.', image: "ferdous", buttonText: 'Learn Redux' },
  { id: 18, title: 'Vite.js', description: 'Next generation frontend tooling.', image: "ferdous", buttonText: 'Learn Vite' },
  { id: 19, title: 'Postman', description: 'API testing and collaboration tool.', image: "ferdous", buttonText: 'Learn Postman' },
  { id: 20, title: 'Surge', description: 'Static web publishing for Frontend projects.', image: "ferdous", buttonText: 'Learn Surge' },
];


// 🔹 Mapping Skills with GlowCard
export function SkillsSection() {
  return (
  <>

  <div>
    
  </div>
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 p-8 container mx-auto">
      {skills.map((skill) => (
        <GlowCard key={skill.id} glowColor="blue" size="md">
          <div className="flex flex-col items-center text-center space-y-3">
            <div className='flex items-center space-x-4'>
              <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
              <span className="text-sm font-bold">{skill.image}</span>
            </div>
            <h3 className="text-lg font-semibold">{skill.title}</h3>
            </div>
            <p className="text-sm text-gray-300">{skill.description}</p>
            <button className="px-4 py-2 bg-white/10 text-white hover:bg-white/20 transition">
              {skill.buttonText}
            </button>
          </div>
        </GlowCard>
      ))}
    </div>
  </>
  );
}
