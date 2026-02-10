import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
  useCallback,
} from 'react';
import confetti from 'canvas-confetti';
interface LotteryContextType {
  drawnNumber: number;
  lastNumbers: number[];
  maxDrawNumber: number;
  enableRepeatedNumbers: boolean;
  setMaxDrawNumber: (number: number) => void;
  setEnableRepeatedNumbers: (enable: boolean) => void;
  toDrawnNumber: () => void;
  setEnableAnimatedConfetti: (enable: boolean) => void;
  enableAnimatedConfetti: boolean;
  explodeStars: () => void;
}

interface LotteryState {
  drawnNumber: number;
  lastNumbers: number[];
  maxDrawNumber: number;
  enableRepeatedNumbers: boolean;
  enableAnimatedConfetti: boolean;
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
      const parsedState = JSON.parse(stored);
      return {
        drawnNumber: parsedState.drawnNumber ?? 0,
        lastNumbers: parsedState.lastNumbers ?? [],
        maxDrawNumber: parsedState.maxDrawNumber ?? 100,
        enableRepeatedNumbers: parsedState.enableRepeatedNumbers ?? false,
        enableAnimatedConfetti: parsedState.enableAnimatedConfetti ?? false,
      };
    }
  } catch (error) {
    console.error('Error loading state:', error);
  }

  return {
    drawnNumber: 0,
    lastNumbers: [],
    maxDrawNumber: 100,
    enableRepeatedNumbers: false,
    enableAnimatedConfetti: false,
  };
};

export const LotteryProvider = ({ children }: LotteryProviderProps) => {
  const initialState = loadState();
  
  const [animatedConfettiEnabled, setAnimatedConfettiEnabled] = useState<boolean>(false);
  const [lastNumbers, setLastNumbers] = useState<number[]>(
    initialState.lastNumbers,
  );
  const [maxDrawNumber, setMaxDrawNumber] = useState(
    initialState.maxDrawNumber,
  );
  const [enableRepeatedNumbers, setEnableRepeatedNumbers] = useState(
    initialState.enableRepeatedNumbers,
  );
    const [enableAnimatedConfetti, setEnableAnimatedConfetti] = useState(
    initialState.enableAnimatedConfetti,
  );
  const [drawnNumber, setDrawnNumber] = useState(initialState.drawnNumber);

  useEffect(() => {
    const state: LotteryState = {
      drawnNumber,
      lastNumbers,
      maxDrawNumber,
      enableRepeatedNumbers,
      enableAnimatedConfetti: animatedConfettiEnabled,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [
    drawnNumber,
    lastNumbers,
    maxDrawNumber,
    enableRepeatedNumbers,
    animatedConfettiEnabled,
  ]);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          const newState: LotteryState = JSON.parse(e.newValue);
          setDrawnNumber(newState.drawnNumber);
          setLastNumbers(newState.lastNumbers);
          setMaxDrawNumber(newState.maxDrawNumber);
          setEnableRepeatedNumbers(newState.enableRepeatedNumbers);
          setAnimatedConfettiEnabled(newState.enableAnimatedConfetti);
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

  const checkIfNumberIsAlreadyDrawn = useCallback((number: number) => {
    return lastNumbers.includes(number);
  }, [lastNumbers]);

    const explodeStars = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      shapes: ['star'],
      colors: ['#ff0', '#f0f', '#0ff'],
    });
  };

  const toDrawnNumber = useCallback(() => {
    let randomNumber = generateRandomNumber(maxDrawNumber);
    let isNumberAlreadyDrawn = checkIfNumberIsAlreadyDrawn(randomNumber);
    let attempts = 0;
    const maxAttempts = maxDrawNumber * 2;

    while (
      isNumberAlreadyDrawn &&
      !enableRepeatedNumbers &&
      attempts < maxAttempts
    ) {
      randomNumber = generateRandomNumber(maxDrawNumber);
      isNumberAlreadyDrawn = checkIfNumberIsAlreadyDrawn(randomNumber);
      attempts++;
    }

    if (attempts >= maxAttempts && !enableRepeatedNumbers) {
      alert('Todos os números já foram sorteados! O histórico será limpo.');
      setLastNumbers([]);
      randomNumber = generateRandomNumber(maxDrawNumber);
    }

    if (enableAnimatedConfetti) {
      explodeStars();
    }

    setDrawnNumber(randomNumber);
    setLastNumbers((prevLastNumbers) => [
      randomNumber,
      ...prevLastNumbers.slice(0, 33),
    ]);
  }, [maxDrawNumber, checkIfNumberIsAlreadyDrawn, enableRepeatedNumbers, enableAnimatedConfetti]);



  const value = {
    drawnNumber,
    lastNumbers,
    maxDrawNumber,
    enableRepeatedNumbers,
    setMaxDrawNumber,
    setEnableRepeatedNumbers,
    toDrawnNumber,
    setEnableAnimatedConfetti,
    enableAnimatedConfetti,
    explodeStars
  };

  return (
    <LotteryContext.Provider value={value}>{children}</LotteryContext.Provider>
  );
};
