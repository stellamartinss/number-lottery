import { useState } from 'react';
import './Settings.css';

type SettingsProps = {
  setMaxDrawNumber: (number: number) => void;
  setEnableRepeatedNumbers: (enable: boolean) => void;
  enableRepeatedNumbers: boolean;
};

export default function Settings({
  setMaxDrawNumber,
  setEnableRepeatedNumbers,
  enableRepeatedNumbers,
}: SettingsProps) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [drawnValue, setDrawnValue] = useState(100);

  const handleOnClickSettingsButton = () => {
    setIsSettingsOpen(!isSettingsOpen);
  };

  const handleSaveButton = (value: number) => {
    setMaxDrawNumber(value);
    setIsSettingsOpen(false);
  };

  const handleRepeatedNumbersToggle = () => {
    setEnableRepeatedNumbers(!enableRepeatedNumbers);
  };

  const  handleOnClickGoToDisplayPage = () => {
    window.open('/display', '_blank');
  }

  return (
    <div>
      <div>
        <div className='settingsButtonStyle'>
          <button className='settingsActionStyle' onClick={handleOnClickGoToDisplayPage}>Abrir modo plateia</button>
          <button
            onClick={handleOnClickSettingsButton}
          >
            ⚙️
          </button>
        </div>

        <div
          style={{ display: isSettingsOpen ? 'flex' : 'none' }}
          className='settingsContainer'
        >
          <div className='settingsContent'>
            <input
              type='number'
              placeholder='Máximo sorteio'
              value={drawnValue}
              onChange={(e) => setDrawnValue(Number(e.target.value))}
            />
          </div>
          <div className='settingsContent settingsContentRepeatNumbers'>
            <input
              type='checkbox'
              style={{ width: 30 }}
              onChange={handleRepeatedNumbersToggle}
            />
            <span>Repetir Números</span>
          </div>
          <div>
            <button
              className='saveButton'
              onClick={() => handleSaveButton(drawnValue)}
            >
              Ok
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
