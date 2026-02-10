import { useState } from 'react'

const drawnNumberStyle = {fontSize: '300px', lineHeight: '0px'}

export default function DrawnNumber({drawnNumber, toDrawnNumber}: {drawnNumber: number, toDrawnNumber: () => void}) {

  return (
    <div className="drawn-number">
      <h2 style={drawnNumberStyle}>{drawnNumber}</h2>
      <button onClick={toDrawnNumber}>Sortear</button>
    </div>
  )
}