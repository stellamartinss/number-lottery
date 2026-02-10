import './ManagerPage.css';
import DrawnNumber from '../components/DrawnNumber/DrawnNumber';
import LastNumbers from '../components/LastNumbers/LastNumbers';
import Settings from '../components/Settings/Settings';
import { useLottery } from '../context/LotteryContext';

export default function ManagerPage() {
  const {
    drawnNumber,
    lastNumbers,
    setMaxDrawNumber,
    setEnableRepeatedNumbers,
    enableRepeatedNumbers,
    toDrawnNumber,
    setEnableAnimatedConfetti,
    enableAnimatedConfetti
  } = useLottery();

  return (
    <>
      <Settings
        setMaxDrawNumber={setMaxDrawNumber}
        setEnableRepeatedNumbers={setEnableRepeatedNumbers}
        enableRepeatedNumbers={enableRepeatedNumbers}
        setEnableAnimatedConfetti={setEnableAnimatedConfetti}
        enableAnimatedConfetti={enableAnimatedConfetti}
      />
      <DrawnNumber drawnNumber={drawnNumber} toDrawnNumber={toDrawnNumber} />
      <LastNumbers lastNumbers={lastNumbers} />
    </>
  );
}
