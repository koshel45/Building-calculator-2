import React from 'react'
import type { CraneData } from '../../types'
import InputGroup from '../common/InputGroup'

interface CraneSelectionProps {
  selectedCrane: string
  setSelectedCrane: (val: string) => void
  heaviestLoadWeight: string
  setHeaviestLoadWeight: (val: string) => void
  slingingEquipmentWeight: string
  setSlingingEquipmentWeight: (val: string) => void
  reserveHeight: string
  setReserveHeight: (val: string) => void
  elementHeight: string
  setElementHeight: (val: string) => void
  strappingHeight: string
  setStrappingHeight: (val: string) => void
  foundationAboveGround: string
  foundationSetback: string
  foundationWidth: string
  distanceBetweenAxes: string
  cranes: Record<string, CraneData>
}

const CraneSelection: React.FC<CraneSelectionProps> = ({
  selectedCrane,
  setSelectedCrane,
  heaviestLoadWeight,
  setHeaviestLoadWeight,
  slingingEquipmentWeight,
  setSlingingEquipmentWeight,
  reserveHeight,
  setReserveHeight,
  elementHeight,
  setElementHeight,
  strappingHeight,
  setStrappingHeight,
  foundationAboveGround,
  foundationSetback,
  foundationWidth,
  distanceBetweenAxes,
  cranes
}) => {
  return (
    <div className="mechanization-block" style={{marginTop: '2rem', padding: '1rem', background: 'linear-gradient(135deg, #667eea10, #764ba210)', borderRadius: '8px', borderLeft: '4px solid #667eea'}}>
      <h3 style={{color: 'black'}}>Вибір крану</h3>

      <InputGroup>
        <label htmlFor="craneModelEarthworks">Модель крану:</label>
        <select id="craneModelEarthworks" value={selectedCrane} onChange={(e) => setSelectedCrane(e.target.value)}>
          <option value="XCMG XCT8L4">XCMG XCT8L4</option>
          <option value="XCMG XCT12L">XCMG XCT12L</option>
          <option value="XCMG QY30K5C">XCMG QY30K5C</option>
        </select>
      </InputGroup>

      <InputGroup>
        <label htmlFor="heaviestLoadWeightEarthworks">Вага найбільшого вантажу (т):</label>
        <input
          id="heaviestLoadWeightEarthworks"
          type="number"
          min="0"
          step="0.01"
          placeholder="Введіть вагу"
          value={heaviestLoadWeight}
          onChange={(e) => setHeaviestLoadWeight(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="slingingEquipmentWeightEarthworks">Вага стропувального приладдя (т):</label>
        <input
          id="slingingEquipmentWeightEarthworks"
          type="number"
          min="0"
          step="0.01"
          placeholder="Введіть вагу"
          value={slingingEquipmentWeight}
          onChange={(e) => setSlingingEquipmentWeight(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="reserveHeightEarthworks">Запас по висоті (м):</label>
        <input
          id="reserveHeightEarthworks"
          type="number"
          min="0"
          step="0.01"
          placeholder="Введіть запас"
          value={reserveHeight}
          onChange={(e) => setReserveHeight(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="elementHeightEarthworks">Висота елементу в монтажному положенні (м):</label>
        <input
          id="elementHeightEarthworks"
          type="number"
          min="0"
          step="0.01"
          placeholder="Введіть висоту"
          value={elementHeight}
          onChange={(e) => setElementHeight(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="strappingHeightEarthworks">Висота стропування (м):</label>
        <input
          id="strappingHeightEarthworks"
          type="number"
          min="0"
          step="0.01"
          placeholder="Введіть висоту"
          value={strappingHeight}
          onChange={(e) => setStrappingHeight(e.target.value)}
        />
      </InputGroup>

      <div style={{marginTop: '1rem', fontWeight: 600}}>
        Необхідна вантажопідйомність крану: {(parseFloat(heaviestLoadWeight) + parseFloat(slingingEquipmentWeight)).toFixed(2)} т
      </div>
      <div style={{marginTop: '1rem', fontWeight: 600}}>
        Висота підйому крюка: {(parseFloat(foundationAboveGround) + parseFloat(reserveHeight) + parseFloat(elementHeight) + parseFloat(strappingHeight)).toFixed(2)} м
      </div>
      <div style={{marginTop: '1rem', fontWeight: 600}}>
        Виліт стріли: {(2 + 3 + parseFloat(foundationSetback) + (parseFloat(foundationWidth) / 2) + parseFloat(distanceBetweenAxes)).toFixed(2)} м
      </div>
      <div style={{marginTop: '1rem', fontWeight: 600}}>
        {(() => {
          const requiredCapacity = parseFloat(heaviestLoadWeight) + parseFloat(slingingEquipmentWeight)
          const requiredHeight = parseFloat(foundationAboveGround) + parseFloat(reserveHeight) + parseFloat(elementHeight) + parseFloat(strappingHeight)
          const requiredOutreach = 2 + 3 + parseFloat(foundationSetback) + (parseFloat(foundationWidth) / 2) + parseFloat(distanceBetweenAxes)
          const crane = cranes[selectedCrane]
          if (!crane) return 'Кран не знайдено'
          // Find closest height in data
          const heights = Object.keys(crane.capacities).map(h => parseFloat(h)).sort((a,b) => a - b)
          const closestHeight = heights.reduce((prev, curr) => Math.abs(curr - requiredHeight) < Math.abs(prev - requiredHeight) ? curr : prev)
          const capacitiesAtHeight = crane.capacities[closestHeight.toString()]
          // Find outreaches >= requiredOutreach
          const suitableOutreaches = crane.outreaches.filter((o, idx) => o >= requiredOutreach && capacitiesAtHeight[idx] !== null && capacitiesAtHeight[idx] >= requiredCapacity)
          return suitableOutreaches.length > 0 ? `Кран ${selectedCrane} підходить (найближча висота ${closestHeight} м)` : `Кран ${selectedCrane} не підходить`
        })()}
      </div>
    </div>
  )
}

export default CraneSelection

