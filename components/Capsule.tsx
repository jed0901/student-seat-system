import React, { useState, useEffect, useMemo } from 'react';
import { CapsuleIcon } from './icons/CapsuleIcon';

interface CapsuleProps {
    number: number;
    isDrawn: boolean;
    isLastDrawn: boolean;
    style?: React.CSSProperties;
    onClick: () => void;
}

const colors = [ 'bg-blue-400', 'bg-emerald-400', 'bg-amber-400', 'bg-rose-400', 'bg-violet-400', 'bg-cyan-400' ];

export const Capsule: React.FC<CapsuleProps> = ({ number, isDrawn, isLastDrawn, style, onClick }) => {
    const [prevIsDrawn, setPrevIsDrawn] = useState(isDrawn);
    const [isAnimating, setIsAnimating] = useState(false);

    // Trigger animation when this specific capsule goes from undrawn to drawn AND is the last one.
    useEffect(() => {
        if (isDrawn && !prevIsDrawn && isLastDrawn) {
            setIsAnimating(true);
            const timer = setTimeout(() => {
                setIsAnimating(false);
            }, 1200); // Animation duration must match CSS
            return () => clearTimeout(timer);
        }
        setPrevIsDrawn(isDrawn);
    }, [isDrawn, prevIsDrawn, isLastDrawn]);

    const colorClass = useMemo(() => colors[number % colors.length], [number]);

    // The container for positioning and animation
    const containerClasses = `relative w-full aspect-square capsule-pop-in ${isAnimating ? 'animate-capsule-reveal' : ''}`;
    
    // The button itself no longer applies opacity when drawn
    const buttonStateClasses = isDrawn
        ? 'cursor-not-allowed'
        : 'opacity-100 cursor-pointer hover:scale-105 focus-visible:scale-105 transition-transform duration-200';

    const lastDrawnRingClass = isLastDrawn && !isAnimating ? 'ring-4 ring-offset-2 dark:ring-offset-slate-900 ring-green-500' : '';

    return (
        <div className={containerClasses} style={style}>
            {isAnimating && <div className="confetti-burst-effect" />}
            <button
                type="button"
                onClick={onClick}
                disabled={isDrawn || isAnimating}
                aria-label={isDrawn ? `번호 ${number}번은 이미 뽑혔습니다` : `이 캡슐 뽑기`}
                className={`relative w-full h-full rounded-full focus:outline-none ${buttonStateClasses} ${lastDrawnRingClass}`}
            >
                {/* Opacity is now applied only to the icon container, making the number text stay bold */}
                <div className={`absolute inset-0 drop-shadow-lg transition-opacity duration-300 ${isDrawn && !isAnimating ? 'opacity-50' : 'opacity-100'}`}>
                    <CapsuleIcon baseColor={colorClass} className="w-full h-full" />
                </div>
                
                <div className="absolute inset-0 flex items-center justify-center text-3xl font-bold text-white text-stroke">
                    <span
                        key={isDrawn ? `num-${number}` : `q-${number}`}
                        className={isDrawn ? 'number-reveal' : ''}
                    >
                        {isDrawn ? number : '?'}
                    </span>
                </div>
            </button>
        </div>
    );
};