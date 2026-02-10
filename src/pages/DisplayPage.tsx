import './DisplayPage.css';
import { useLottery } from '../context/LotteryContext';
import DrawnNumber from '../components/DrawnNumber/DrawnNumber';
import LastNumbers from '../components/LastNumbers/LastNumbers';
import { useEffect } from 'react';

export default function DisplayPage() {
     const {
    drawnNumber,
    lastNumbers,
    toDrawnNumber,
    explodeStars
  } = useLottery();

  useEffect(() => {
     explodeStars();
  }, [explodeStars]);

  return (
    <div>
      <DrawnNumber drawnNumber={drawnNumber} toDrawnNumber={toDrawnNumber} />
      <LastNumbers lastNumbers={lastNumbers} />
    </div>
  );
}
