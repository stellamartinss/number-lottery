import './DisplayPage.css';
import { useLottery } from '../context/LotteryContext';
import DrawnNumber from '../components/DrawnNumber/DrawnNumber';
import LastNumbers from '../components/LastNumbers/LastNumbers';

export default function DisplayPage() {
     const {
    drawnNumber,
    lastNumbers,
    toDrawnNumber,
  } = useLottery();

  return (
    <div>
      <DrawnNumber drawnNumber={drawnNumber} toDrawnNumber={toDrawnNumber} />
      <LastNumbers lastNumbers={lastNumbers} />
    </div>
  );
}
