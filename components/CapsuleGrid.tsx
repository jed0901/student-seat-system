import React from 'react';
import { Capsule } from './Capsule';

interface CapsuleGridProps {
    displayOrder: number[];
    drawnNumbers: Set<number>;
    lastDrawn: number | null;
    onCapsuleClick: (num: number) => void;
}

export const CapsuleGrid: React.FC<CapsuleGridProps> = ({ displayOrder, drawnNumbers, lastDrawn, onCapsuleClick }) => {
    
    if (displayOrder.length === 0) {
        return null;
    }

    return (
        <div className="flex-grow w-full bg-white dark:bg-slate-800/50 p-4 sm:p-6 rounded-lg shadow-inner">
            <div
                className="grid gap-3 sm:gap-4"
                style={{
                    gridTemplateColumns: 'repeat(auto-fill, minmax(80px, 1fr))',
                }}
            >
                {displayOrder.map((num, index) => (
                    <Capsule
                        key={num}
                        number={num}
                        isDrawn={drawnNumbers.has(num)}
                        isLastDrawn={num === lastDrawn}
                        style={{ animationDelay: `${index * 15}ms` }}
                        onClick={() => onCapsuleClick(num)}
                    />
                ))}
            </div>
        </div>
    );
};