import React from 'react';
import { ToggleSwitch } from './ToggleSwitch';
import { DrawIcon } from './icons/DrawIcon';
import { UndoIcon } from './icons/UndoIcon';
import { ResetIcon } from './icons/ResetIcon';
import { GenerateIcon } from './icons/GenerateIcon';

interface ControlBarProps {
    startNum: number;
    setStartNum: (num: number) => void;
    endNum: number;
    setEndNum: (num: number) => void;
    onGenerate: () => void;
    onDraw: () => void;
    onUndo: () => void;
    onReset: () => void;
    persistState: boolean;
    setPersistState: (value: boolean) => void;
    availableCount: number;
    drawnCount: number;
    isDrawingDisabled: boolean;
    isUndoDisabled: boolean;
    isResetDisabled: boolean;
}

export const ControlBar: React.FC<ControlBarProps> = ({
    startNum, setStartNum, endNum, setEndNum,
    onGenerate, onDraw, onUndo, onReset,
    persistState, setPersistState,
    availableCount, drawnCount,
    isDrawingDisabled, isUndoDisabled, isResetDisabled
}) => {
    const totalCount = availableCount + drawnCount;

    return (
        <div className="w-full bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md mb-6 sticky top-4 z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-center">
                
                {/* Range & Generate */}
                <div className="flex flex-wrap gap-2 items-center justify-center md:justify-start">
                    <label htmlFor="startNum" className="sr-only">시작</label>
                    <input
                        id="startNum"
                        type="number"
                        value={startNum}
                        onChange={(e) => setStartNum(Math.max(1, parseInt(e.target.value, 10) || 1))}
                        className="w-20 p-2 border rounded-md bg-slate-50 dark:bg-slate-700 dark:border-slate-600 focus:ring-2 focus:ring-indigo-500"
                        min="1"
                    />
                    <span className="text-slate-500 dark:text-slate-400">-</span>
                    <label htmlFor="endNum" className="sr-only">끝</label>
                    <input
                        id="endNum"
                        type="number"
                        value={endNum}
                        onChange={(e) => setEndNum(Math.max(1, parseInt(e.target.value, 10) || 1))}
                        className="w-20 p-2 border rounded-md bg-slate-50 dark:bg-slate-700 dark:border-slate-600 focus:ring-2 focus:ring-indigo-500"
                        min="1"
                    />
                    <button onClick={onGenerate} className="flex items-center gap-2 bg-indigo-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors">
                        <GenerateIcon /> 생성
                    </button>
                </div>

                {/* Main Actions */}
                <div className="flex items-center justify-center gap-2">
                    <button onClick={onDraw} disabled={isDrawingDisabled} className="flex items-center gap-2 bg-green-500 text-white font-bold px-6 py-3 rounded-md hover:bg-green-600 transition-transform transform hover:scale-105 disabled:bg-slate-400 disabled:cursor-not-allowed disabled:scale-100 dark:disabled:bg-slate-600">
                        <DrawIcon /> 번호 뽑기
                    </button>
                    <button onClick={onUndo} disabled={isUndoDisabled} className="flex items-center gap-2 bg-amber-500 text-white font-semibold px-4 py-2 rounded-md hover:bg-amber-600 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed dark:disabled:bg-slate-600">
                        <UndoIcon /> 되돌리기
                    </button>
                    <button onClick={onReset} disabled={isResetDisabled} className="flex items-center gap-2 bg-red-500 text-white font-semibold px-4 py-2 rounded-md hover:bg-red-600 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed dark:disabled:bg-slate-600">
                        <ResetIcon /> 초기화
                    </button>
                </div>
                
                {/* Stats & Settings */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-end gap-4">
                     <div className="text-center sm:text-right">
                        <p className="font-semibold">
                            <span className="text-green-600 dark:text-green-400">{availableCount}</span> 개 남음
                        </p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            <span className="text-red-600 dark:text-red-400">{drawnCount}</span> 개 뽑음 / {totalCount} 개 전체
                        </p>
                    </div>
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">세션 저장:</span>
                        <ToggleSwitch enabled={persistState} setEnabled={setPersistState} />
                    </div>
                </div>

            </div>
        </div>
    );
};