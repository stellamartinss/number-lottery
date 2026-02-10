import { useState } from 'react';
import './App.css';
import DrawnNumber from './components/DrawnNumber/DrawnNumber';
import LastNumbers from './components/LastNumbers/LastNumbers';
import Settings from './components/Settings/Settings';

function App() {
  const [lastNumbers, setLastNumbers] = useState<number[]>([]);
  const [maxDrawNumber, setMaxDrawNumber] = useState(100);
  const [enableRepeatedNumbers, setEnableRepeatedNumbers] = useState(false);

  const [drawnNumber, setDrawnNumber] = useState(0);

  const generateRandomNumber = (max: number) => {
    return Math.floor(Math.random() * max) + 1;
  };

  const checkIfNumberIsAlreadyDrawn = (number: number) => {
    return lastNumbers.includes(number);
  }

  const toDrawnNumber = () => {
    let randomNumber = generateRandomNumber(maxDrawNumber);
    let isNumberAlreadyDrawn = checkIfNumberIsAlreadyDrawn(randomNumber);
    let attempts = 0;
    const maxAttempts = maxDrawNumber * 2; // Limite de tentativas para evitar loop infinito

    while (isNumberAlreadyDrawn && !enableRepeatedNumbers && attempts < maxAttempts) {
      randomNumber = generateRandomNumber(maxDrawNumber);
      isNumberAlreadyDrawn = checkIfNumberIsAlreadyDrawn(randomNumber);
      attempts++;
    }

    // Se esgotou as tentativas, permite repetição ou limpa o histórico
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

  return (
    <>
      <Settings
        setMaxDrawNumber={setMaxDrawNumber}
        setEnableRepeatedNumbers={setEnableRepeatedNumbers}
        enableRepeatedNumbers={enableRepeatedNumbers}
      />
      <DrawnNumber drawnNumber={drawnNumber} toDrawnNumber={toDrawnNumber} />
      <LastNumbers lastNumbers={lastNumbers} />
    </>
  );
}

export default App;
