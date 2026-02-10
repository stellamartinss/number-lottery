
import './DrawnNumber.css';

type DrawnNumberProps = {
  drawnNumber: number;
  toDrawnNumber: () => void;
}

export default function DrawnNumber({drawnNumber, toDrawnNumber}: DrawnNumberProps) {

  return (
    <div>
      <h2 className="drawn-number">{drawnNumber}</h2>
      <button onClick={toDrawnNumber}>Sortear</button>
    </div>
  )
}