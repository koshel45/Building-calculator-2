import React from 'react'
import InputGroup from './common/InputGroup'

interface InsulationTabProps {
  buildingWidth: string
  setBuildingWidth: (val: string) => void
}

const InsulationTab: React.FC<InsulationTabProps> = ({
  buildingWidth,
  setBuildingWidth
}) => {
  return (
    <div className="input-fields">
      <InputGroup>
        <label htmlFor="insulationArea">Площа для теплоізоляції (м²):</label>
        <input
          id="insulationArea"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть площу"
          value={buildingWidth}
          onChange={(e) => setBuildingWidth(e.target.value)}
        />
      </InputGroup>

      {buildingWidth && (
        <div className="calculation-result">
          <strong>Площа теплоізоляції: {parseFloat(buildingWidth).toFixed(2)} м²</strong>
        </div>
      )}
    </div>
  )
}

export default InsulationTab

