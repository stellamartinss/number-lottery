import './DrawnNumber.css';

type DrawnNumberProps = {
  drawnNumber: number;
  toDrawnNumber: () => void;
};

export default function DrawnNumber({
  drawnNumber,
  toDrawnNumber,
}: DrawnNumberProps) {
  const page = window.location.pathname;
  const isDisplayPage = page.includes('/display');

  return (
    <div>
      <h2 className='drawn-number'>{drawnNumber}</h2>
      <button
        onClick={toDrawnNumber}
        className='drawn-number-button'
        style={{ display: isDisplayPage ? 'none' : 'inline' }}
      >
        Sortear
      </button>
    </div>
  );
}
