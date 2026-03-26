import React from 'react'
import InputGroup from './common/InputGroup'

interface StoneTabProps {
  buildingLength: string
  setBuildingLength: (val: string) => void
  foundationDepth: string
  setFoundationDepth: (val: string) => void
}

const StoneTab: React.FC<StoneTabProps> = ({
  buildingLength,
  setBuildingLength,
  foundationDepth,
  setFoundationDepth
}) => {
  return (
    <div className="input-fields">
      <InputGroup>
        <label htmlFor="wallLength">Довжина стіни (м):</label>
        <input
          id="wallLength"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть довжину стіни"
          value={buildingLength}
          onChange={(e) => setBuildingLength(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="wallHeight">Висота стіни (м):</label>
        <input
          id="wallHeight"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть висоту стіни"
          value={foundationDepth}
          onChange={(e) => setFoundationDepth(e.target.value)}
        />
      </InputGroup>

      {buildingLength && foundationDepth && (
        <div className="calculation-result">
          <strong>Площа стіни: {(parseFloat(buildingLength) * parseFloat(foundationDepth)).toFixed(2)} м²</strong>
        </div>
      )}
    </div>
  )
}

export default StoneTab

