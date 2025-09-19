import React from 'react';

interface CapsuleIconProps {
    className?: string;
    baseColor: string; // e.g., 'bg-blue-400'
}

// Mapping Tailwind bg colors to a palette for SVG gradients
const colorMap: { [key:string]: { main: string; light: string; dark: string } } = {
    'bg-blue-400':   { main: '#60a5fa', light: '#93c5fd', dark: '#3b82f6' },
    'bg-emerald-400':{ main: '#34d399', light: '#6ee7b7', dark: '#10b981' },
    'bg-amber-400':  { main: '#fbbf24', light: '#fcd34d', dark: '#f59e0b' },
    'bg-rose-400':   { main: '#f43f5e', light: '#fb7185', dark: '#e11d48' },
    'bg-violet-400': { main: '#8b5cf6', light: '#a78bfa', dark: '#7c3aed' },
    'bg-cyan-400':   { main: '#22d3ee', light: '#67e8f9', dark: '#06b6d4' },
};

// Default color palette for fallback
const defaultColors = { main: '#94a3b8', light: '#cbd5e1', dark: '#64748b' };


export const CapsuleIcon: React.FC<CapsuleIconProps> = ({ className, baseColor }) => {
    const colors = colorMap[baseColor] || defaultColors;

    // Generate unique IDs for gradients to avoid conflicts in the DOM
    const sanitizedId = baseColor.replace(/[^a-zA-Z0-9]/g, '');
    const topGradientId = `top-grad-${sanitizedId}`;
    const bottomGradientId = `bottom-grad-static`; // Static, so one ID is fine
    const bandGradientId = `band-grad-static`;   // Static, so one ID is fine

    return (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className={className} role="img" aria-hidden="true">
            <defs>
                {/* A softer, more realistic drop shadow */}
                <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
                    <feDropShadow dx="2" dy="4" stdDeviation="3.5" floodColor="#000000" floodOpacity="0.25" />
                </filter>
                
                {/* Gradient for the colored top half */}
                <linearGradient id={topGradientId} x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor={colors.light} />
                    <stop offset="100%" stopColor={colors.dark} />
                </linearGradient>

                {/* Gradient for the grey bottom half (designed to work on light and dark UI) */}
                <linearGradient id={bottomGradientId} x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#d1d5db" />
                    <stop offset="100%" stopColor="#9ca3af" />
                </linearGradient>
                
                {/* Gradient for the metallic middle band */}
                <linearGradient id={bandGradientId} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#e5e7eb" />
                    <stop offset="50%" stopColor="#f9fafb" />
                    <stop offset="100%" stopColor="#d1d5db" />
                </linearGradient>

            </defs>
            <g filter="url(#shadow)">
                {/* Bottom half with gradient */}
                <path d="M 20,50 A 30,30 0 0 1 80,50 L 80,75 A 30,30 0 0 1 20,75 Z" fill={`url(#${bottomGradientId})`} />
                
                {/* Top half with color gradient */}
                <path d="M 20,50 A 30,30 0 0 1 80,50 L 80,25 A 30,30 0 0 0 20,25 Z" fill={`url(#${topGradientId})`} />
                
                {/* Middle band with gradient and stroke */}
                <rect x="18" y="47" width="64" height="6" rx="3" fill={`url(#${bandGradientId})`} stroke="#6b7280" strokeWidth="0.5" />
                
                {/* New, sharper glossy highlight */}
                <path 
                    d="M 35,28 C 40,23 60,23 65,28 C 62,38 55,42 50,42 C 45,42 38,38 35,28 Z" 
                    fill="white" 
                    fillOpacity="0.6"
                    transform="rotate(-10 50 50)"
                />

                {/* Subtle reflected light at the bottom */}
                <path 
                    d="M 30 72 C 40 78, 60 78, 70 72"
                    stroke="white"
                    strokeOpacity="0.25"
                    strokeWidth="2.5"
                    fill="none"
                    strokeLinecap="round"
                />
            </g>
        </svg>
    );
};
