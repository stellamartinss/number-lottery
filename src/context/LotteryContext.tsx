import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

// Context for shared lottery state across pages
interface LotteryContextType {
  drawnNumber: number;
  lastNumbers: number[];
  maxDrawNumber: number;
  enableRepeatedNumbers: boolean;
  setMaxDrawNumber: (number: number) => void;
  setEnableRepeatedNumbers: (enable: boolean) => void;
  toDrawnNumber: () => void;
}

interface LotteryState {
  drawnNumber: number;
  lastNumbers: number[];
  maxDrawNumber: number;
  enableRepeatedNumbers: boolean;
}

const STORAGE_KEY = 'lottery-state';

const LotteryContext = createContext<LotteryContextType | undefined>(undefined);

export const useLottery = () => {
  const context = useContext(LotteryContext);
  if (!context) {
    throw new Error('useLottery must be used within a LotteryProvider');
  }
  return context;
};

interface LotteryProviderProps {
  children: ReactNode;
}

const loadState = (): LotteryState => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading state:', error);
  }
  return {
    drawnNumber: 0,
    lastNumbers: [],
    maxDrawNumber: 100,
    enableRepeatedNumbers: false,
  };
};

export const LotteryProvider = ({ children }: LotteryProviderProps) => {
  const initialState = loadState();
  const [lastNumbers, setLastNumbers] = useState<number[]>(initialState.lastNumbers);
  const [maxDrawNumber, setMaxDrawNumber] = useState(initialState.maxDrawNumber);
  const [enableRepeatedNumbers, setEnableRepeatedNumbers] = useState(initialState.enableRepeatedNumbers);
  const [drawnNumber, setDrawnNumber] = useState(initialState.drawnNumber);

  useEffect(() => {
    const state: LotteryState = {
      drawnNumber,
      lastNumbers,
      maxDrawNumber,
      enableRepeatedNumbers,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [drawnNumber, lastNumbers, maxDrawNumber, enableRepeatedNumbers]);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const newState: LotteryState = JSON.parse(e.newValue);
          setDrawnNumber(newState.drawnNumber);
          setLastNumbers(newState.lastNumbers);
          setMaxDrawNumber(newState.maxDrawNumber);
          setEnableRepeatedNumbers(newState.enableRepeatedNumbers);
        } catch (error) {
          console.error('Error parsing state:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const generateRandomNumber = (max: number) => {
    return Math.floor(Math.random() * max) + 1;
  };

  const checkIfNumberIsAlreadyDrawn = (number: number) => {
    return lastNumbers.includes(number);
  };

  const toDrawnNumber = () => {
    let randomNumber = generateRandomNumber(maxDrawNumber);
    let isNumberAlreadyDrawn = checkIfNumberIsAlreadyDrawn(randomNumber);
    let attempts = 0;
    const maxAttempts = maxDrawNumber * 2;

    while (isNumberAlreadyDrawn && !enableRepeatedNumbers && attempts < maxAttempts) {
      randomNumber = generateRandomNumber(maxDrawNumber);
      isNumberAlreadyDrawn = checkIfNumberIsAlreadyDrawn(randomNumber);
      attempts++;
    }

    if (attempts >= maxAttempts && !enableRepeatedNumbers) {
      alert('Todos os números já foram sorteados! O histórico será limpo.');
      setLastNumbers([]);
      randomNumber = generateRandomNumber(maxDrawNumber);
    }

    setDrawnNumber(randomNumber);
    setLastNumbers((prevLastNumbers) => [
      randomNumber,
      ...prevLastNumbers.slice(0, 33),
    ]);
  };

  const value = {
    drawnNumber,
    lastNumbers,
    maxDrawNumber,
    enableRepeatedNumbers,
    setMaxDrawNumber,
    setEnableRepeatedNumbers,
    toDrawnNumber,
  };

  return (
    <LotteryContext.Provider value={value}>
      {children}
    </LotteryContext.Provider>
  );
};
