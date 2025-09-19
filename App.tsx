import React, { useState, useEffect, useCallback } from 'react';
import { ControlBar } from './components/ControlBar';
import { CapsuleGrid } from './components/CapsuleGrid';
import { Modal } from './components/Modal';
import type { AppState } from './types';
import { shuffleArray } from './utils/shuffle';

const SESSION_STORAGE_KEY = 'seatRandomizerState';

const App: React.FC = () => {
    const [startNum, setStartNum] = useState<number>(1);
    const [endNum, setEndNum] = useState<number>(30);
    const [allNumbers, setAllNumbers] = useState<number[]>([]);
    const [displayOrder, setDisplayOrder] = useState<number[]>([]);
    const [availableNumbers, setAvailableNumbers] = useState<Set<number>>(new Set());
    const [drawnNumbers, setDrawnNumbers] = useState<number[]>([]);
    const [lastDrawn, setLastDrawn] = useState<number | null>(null);
    const [persistState, setPersistState] = useState<boolean>(true);
    const [isInitialized, setIsInitialized] = useState<boolean>(false);
    const [showRestoreModal, setShowRestoreModal] = useState<boolean>(false);

    const saveState = useCallback(() => {
        if (persistState && isInitialized) {
            const stateToSave: AppState = {
                startNum,
                endNum,
                allNumbers,
                availableNumbers: Array.from(availableNumbers),
                drawnNumbers,
                displayOrder,
            };
            sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(stateToSave));
        } else {
            sessionStorage.removeItem(SESSION_STORAGE_KEY);
        }
    }, [persistState, isInitialized, startNum, endNum, allNumbers, availableNumbers, drawnNumbers, displayOrder]);

    useEffect(() => {
        saveState();
    }, [saveState]);

    const loadState = (state: AppState) => {
        setStartNum(state.startNum);
        setEndNum(state.endNum);
        setAllNumbers(state.allNumbers);
        setAvailableNumbers(new Set(state.availableNumbers));
        setDrawnNumbers(state.drawnNumbers);
        // Ensure backward compatibility for saved states without displayOrder
        if (state.displayOrder && state.displayOrder.length > 0) {
            setDisplayOrder(state.displayOrder);
        } else {
            const undrawn = state.allNumbers.filter(num => !new Set(state.drawnNumbers).has(num));
            const drawn = state.allNumbers.filter(num => new Set(state.drawnNumbers).has(num));
            setDisplayOrder([...shuffleArray(undrawn), ...drawn]);
        }
        setIsInitialized(true);
        setShowRestoreModal(false);
    };

    useEffect(() => {
        try {
            const savedStateJSON = sessionStorage.getItem(SESSION_STORAGE_KEY);
            if (savedStateJSON) {
                setShowRestoreModal(true);
            }
        } catch (error) {
            console.error("Could not load state from session storage:", error);
        }
    }, []);

    const handleRestore = () => {
        try {
            const savedStateJSON = sessionStorage.getItem(SESSION_STORAGE_KEY);
            if (savedStateJSON) {
                const savedState: AppState = JSON.parse(savedStateJSON);
                loadState(savedState);
            }
        } catch (error) {
            console.error("Failed to parse saved state:", error);
            sessionStorage.removeItem(SESSION_STORAGE_KEY);
            setShowRestoreModal(false);
        }
    };

    const handleDeclineRestore = () => {
        sessionStorage.removeItem(SESSION_STORAGE_KEY);
        setShowRestoreModal(false);
    };

    const handleGenerate = useCallback(() => {
        if (startNum >= endNum || endNum - startNum > 199) {
            alert("유효한 범위를 입력해주세요. 끝 번호는 시작 번호보다 커야 하며, 총인원은 200명을 초과할 수 없습니다.");
            return;
        }
        const numbers = Array.from({ length: endNum - startNum + 1 }, (_, i) => startNum + i);
        setAllNumbers(numbers);
        setDisplayOrder(shuffleArray(numbers));
        setAvailableNumbers(new Set(numbers));
        setDrawnNumbers([]);
        setLastDrawn(null);
        setIsInitialized(true);
    }, [startNum, endNum]);
    
    useEffect(() => {
      // Automatically generate on first load if no saved state
      if (!isInitialized && !showRestoreModal) {
        handleGenerate();
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isInitialized, showRestoreModal]);


    const handleCapsuleClick = useCallback((numberToDraw: number) => {
        if (!availableNumbers.has(numberToDraw)) return;

        const newAvailable = new Set(availableNumbers);
        newAvailable.delete(numberToDraw);
        
        setAvailableNumbers(newAvailable);
        setDrawnNumbers(prev => [...prev, numberToDraw]);
        setLastDrawn(numberToDraw);
    }, [availableNumbers]);

    const handleDraw = useCallback(() => {
        if (availableNumbers.size === 0) return;

        const availableArray = Array.from(availableNumbers);
        const randomIndex = Math.floor(Math.random() * availableArray.length);
        const drawnNumber = availableArray[randomIndex];

        handleCapsuleClick(drawnNumber);
    }, [availableNumbers, handleCapsuleClick]);

    const handleUndo = useCallback(() => {
        if (drawnNumbers.length === 0) return;

        const lastDrawnNumber = drawnNumbers[drawnNumbers.length - 1];
        const newDrawnNumbers = drawnNumbers.slice(0, -1);
        setDrawnNumbers(newDrawnNumbers);

        const newAvailable = new Set(availableNumbers);
        newAvailable.add(lastDrawnNumber);
        setAvailableNumbers(newAvailable);
        setLastDrawn(drawnNumbers.length > 1 ? drawnNumbers[drawnNumbers.length - 2] : null);
        
        // Reshuffle only the available numbers and reconstruct the display order
        const undrawn = allNumbers.filter(num => newAvailable.has(num));
        const drawn = allNumbers.filter(num => !newAvailable.has(num));
        setDisplayOrder([...shuffleArray(undrawn), ...drawn]);

    }, [drawnNumbers, availableNumbers, allNumbers]);

    const handleReset = useCallback(() => {
        if (window.confirm("정말 초기화하시겠습니까? 모든 진행 상황이 사라집니다.")) {
            handleGenerate();
        }
    }, [handleGenerate]);

    return (
        <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 md:p-8 font-sans">
            <header className="w-full max-w-7xl text-center mb-6">
                <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 pb-2">
                    학생 자리 뽑기
                </h1>
                <p className="text-slate-600 dark:text-slate-400">캡슐을 클릭하거나 '뽑기' 버튼을 눌러 번호를 선택하세요.</p>
            </header>

            <main className="w-full max-w-7xl flex-grow flex flex-col">
                <ControlBar
                    startNum={startNum}
                    setStartNum={setStartNum}
                    endNum={endNum}
                    setEndNum={setEndNum}
                    onGenerate={handleGenerate}
                    onDraw={handleDraw}
                    onUndo={handleUndo}
                    onReset={handleReset}
                    persistState={persistState}
                    setPersistState={setPersistState}
                    availableCount={availableNumbers.size}
                    drawnCount={drawnNumbers.length}
                    isDrawingDisabled={availableNumbers.size === 0 || !isInitialized}
                    isUndoDisabled={drawnNumbers.length === 0 || !isInitialized}
                    isResetDisabled={!isInitialized}
                />
                
                {isInitialized ? (
                    <CapsuleGrid
                        displayOrder={displayOrder}
                        drawnNumbers={new Set(drawnNumbers)}
                        lastDrawn={lastDrawn}
                        onCapsuleClick={handleCapsuleClick}
                    />
                ) : (
                    <div className="flex-grow flex items-center justify-center bg-white dark:bg-slate-800/50 rounded-lg shadow-inner">
                        <p className="text-xl text-slate-500">번호 범위를 설정하고 '생성' 버튼을 눌러 시작하세요!</p>
                    </div>
                )}
            </main>
            
            <footer className="w-full max-w-7xl text-center mt-8 text-sm text-slate-500">
                <p>React와 Tailwind CSS로 제작되었습니다. 전국의 모든 선생님들을 위해.</p>
            </footer>

            {showRestoreModal && (
                <Modal
                    title="세션 복원하기"
                    message="이전에 저장된 세션이 있습니다. 복원하시겠습니까?"
                    onConfirm={handleRestore}
                    onCancel={handleDeclineRestore}
                    confirmText="네, 복원합니다"
                    cancelText="아니요, 새로 시작"
                />
            )}
        </div>
    );
};

export default App;