import React from 'react'
import { soils, excavators, laborTable, priceTable } from '../data'
import { findLaborKey, findPriceKey, calculateSlopeModulus } from '../utils/calculations'
import InputGroup from './common/InputGroup'
import SoilPropertiesDisplay from './earthworks/SoilPropertiesDisplay'
import ExcavatorSelection from './earthworks/ExcavatorSelection'

interface EarthworksTabProps {
  buildingWidth: string
  setBuildingWidth: (val: string) => void
  buildingLength: string
  setBuildingLength: (val: string) => void
  foundationWidth: string
  setFoundationWidth: (val: string) => void
  foundationSetback: string
  setFoundationSetback: (val: string) => void
  foundationDepth: string
  setFoundationDepth: (val: string) => void
  distanceBetweenAxes: string
  setDistanceBetweenAxes: (val: string) => void
  selectedSoil: string
  setSelectedSoil: (val: string) => void
  selectedExcavator: string
  setSelectedExcavator: (val: string) => void
  selectedExcavatorVariant: number
  setSelectedExcavatorVariant: (val: number) => void
  workMethod: string
  setWorkMethod: (val: string) => void
  soilGroup: string
  setSoilGroup: (val: string) => void
  machinesCount: string
  setMachinesCount: (val: string) => void
  shiftLengthHours: string
  setShiftLengthHours: (val: string) => void
}

const EarthworksTab: React.FC<EarthworksTabProps> = ({
  buildingWidth,
  setBuildingWidth,
  buildingLength,
  setBuildingLength,
  foundationWidth,
  setFoundationWidth,
  foundationSetback,
  setFoundationSetback,
  foundationDepth,
  setFoundationDepth,
  distanceBetweenAxes,
  setDistanceBetweenAxes,
  selectedSoil,
  setSelectedSoil,
  selectedExcavator,
  setSelectedExcavator,
  selectedExcavatorVariant,
  setSelectedExcavatorVariant,
  workMethod,
  setWorkMethod,
  soilGroup,
  setSoilGroup,
  machinesCount,
  setMachinesCount,
  shiftLengthHours,
  setShiftLengthHours
}) => {
  // Calculations
  const bw = parseFloat(buildingWidth) || 0
  const bl = parseFloat(buildingLength) || 0
  const fw = parseFloat(foundationWidth) || 0
  const setback = parseFloat(foundationSetback) || 0
  const pitWidth = bw + fw + 2 * setback
  const pitLength = bl + fw + 2 * setback
  const pitArea = pitWidth * pitLength
  const h = parseFloat(foundationDepth) || 0
  const soilObj = soils.find(s => s.soil_ukrainian === selectedSoil)
  const slopeModulus = calculateSlopeModulus(h, soilObj)
  const topPitWidth = pitWidth + 2 * slopeModulus * h
  const topPitLength = pitLength + 2 * slopeModulus * h
  const topPitArea = topPitWidth * topPitLength
  const volume = ((pitArea + topPitArea) / 2) * h
  const unitWeight = soilObj ? parseFloat(soilObj.unit_weight) || 0 : 0
  const residualMin = soilObj ? parseFloat(soilObj.residual_loosening_min) || 0 : 0
  const residualMax = soilObj ? parseFloat(soilObj.residual_loosening_max) || 0 : 0
  const residualAvg = (residualMin + residualMax) / 2
  const massKg = volume * unitWeight * (1 + residualAvg)
  const massTons = massKg / 1000

  // Excavator bucket selection
  const selectedBucketStr = (() => {
    const ex = excavators.find(x => x.Model === selectedExcavator)
    if (!ex) return ''
    const caps = ex.BucketCapacity_m3 || []
    const idx = Math.min(selectedExcavatorVariant, Math.max(0, caps.length - 1))
    return caps[idx] || ''
  })()

  // Labor calculations
  const laborKey = findLaborKey(selectedBucketStr)
  const hoursPer100 = laborKey && laborTable[laborKey] && laborTable[laborKey][workMethod] && laborTable[laborKey][workMethod][soilGroup]
    ? laborTable[laborKey][workMethod][soilGroup]
    : null
  const laborHours = hoursPer100 ? (volume / 100) * hoursPer100 : null

  // Machine hours and shifts
  const machinesNum = Math.max(1, parseFloat(machinesCount) || 1)
  const shiftLen = Math.max(1, parseFloat(shiftLengthHours) || 8)
  const machineHoursTotal = laborHours !== null ? laborHours : null
  const machineHoursPerMachine = machineHoursTotal !== null ? (machineHoursTotal / machinesNum) : null
  const shiftsPerMachine = machineHoursPerMachine !== null ? (machineHoursPerMachine / shiftLen) : null
  const shiftsPerMachineRounded = shiftsPerMachine !== null ? Math.ceil(shiftsPerMachine) : null
  const totalShiftsAllMachines = machineHoursTotal !== null ? (machineHoursTotal / shiftLen) : null

  // Price calculations
  const priceKey = findPriceKey(selectedBucketStr)
  const pricePerHour = priceKey ? priceTable[priceKey] : null
  const totalCostUAH = (pricePerHour !== null && machineHoursTotal !== null) ? (machineHoursTotal * pricePerHour) : null
  const costPerMachineUAH = (pricePerHour !== null && machineHoursPerMachine !== null) ? (machineHoursPerMachine * pricePerHour) : null
  const costPerShiftPerMachineUAH = (pricePerHour !== null) ? (pricePerHour * shiftLen) : null
  const totalCostPerShiftAllMachines = (pricePerHour !== null && totalShiftsAllMachines !== null) ? (totalShiftsAllMachines * pricePerHour) : null

  return (
    <div className="input-fields">
      <InputGroup>
        <label htmlFor="soilType">Тип ґрунту:</label>
        <select id="soilType" value={selectedSoil} onChange={(e) => setSelectedSoil(e.target.value)}>
          {soils.map((s) => (
            <option key={s.soil_ukrainian} value={s.soil_ukrainian}>{s.soil_ukrainian}</option>
          ))}
        </select>
      </InputGroup>

      <ExcavatorSelection
        selectedExcavator={selectedExcavator}
        setSelectedExcavator={setSelectedExcavator}
        selectedExcavatorVariant={selectedExcavatorVariant}
        setSelectedExcavatorVariant={setSelectedExcavatorVariant}
        workMethod={workMethod}
        setWorkMethod={setWorkMethod}
        soilGroup={soilGroup}
        setSoilGroup={setSoilGroup}
        machinesCount={machinesCount}
        setMachinesCount={setMachinesCount}
        shiftLengthHours={shiftLengthHours}
        setShiftLengthHours={setShiftLengthHours}
      />

      <InputGroup>
        <label htmlFor="width">Ширина будівлі (м):</label>
        <input
          id="width"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть ширину"
          value={buildingWidth}
          onChange={(e) => setBuildingWidth(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="length">Довжина будівлі (м):</label>
        <input
          id="length"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть довжину"
          value={buildingLength}
          onChange={(e) => setBuildingLength(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="foundationWidth">Ширина фундаменту (м):</label>
        <input
          id="foundationWidth"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть ширину фундаменту"
          value={foundationWidth}
          onChange={(e) => setFoundationWidth(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="foundationSetback">Відступ від краю фундаменту до краю котловану (м):</label>
        <input
          id="foundationSetback"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть відступ"
          value={foundationSetback}
          onChange={(e) => setFoundationSetback(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="foundationDepth">Глибина закладання фундаменту (м):</label>
        <input
          id="foundationDepth"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть глибину"
          value={foundationDepth}
          onChange={(e) => setFoundationDepth(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="distanceBetweenAxes">Відстань між осями (м):</label>
        <input
          id="distanceBetweenAxes"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть відстань"
          value={distanceBetweenAxes}
          onChange={(e) => setDistanceBetweenAxes(e.target.value)}
        />
      </InputGroup>

      {buildingWidth && buildingLength && (
        <div className="calculation-result">
          <strong>Площа будівлі: {(parseFloat(buildingWidth) * parseFloat(buildingLength)).toFixed(2)} м²</strong>
          {(foundationWidth || foundationSetback) && (
            <div style={{marginTop: '0.5rem', fontWeight: 500}}>
              {foundationWidth && <div>Ширина фундаменту: {parseFloat(foundationWidth).toFixed(2)} м</div>}
              {foundationSetback && <div>Відступ до краю котловану: {parseFloat(foundationSetback).toFixed(2)} м</div>}
              {foundationDepth && <div>Глибина закладання фундаменту: {parseFloat(foundationDepth).toFixed(2)} м</div>}
            </div>
          )}

          {selectedSoil && soilObj && (
            <SoilPropertiesDisplay
              soil={soilObj}
              pitWidth={pitWidth}
              pitLength={pitLength}
              pitArea={pitArea}
              topPitWidth={topPitWidth}
              topPitLength={topPitLength}
              topPitArea={topPitArea}
              slopeModulus={slopeModulus}
              volume={volume}
              residualAvg={residualAvg}
              massKg={massKg}
              massTons={massTons}
              hoursPer100={hoursPer100}
              laborHours={laborHours}
              machineHoursTotal={machineHoursTotal}
              machineHoursPerMachine={machineHoursPerMachine}
              shiftsPerMachine={shiftsPerMachine}
              shiftsPerMachineRounded={shiftsPerMachineRounded}
              totalShiftsAllMachines={totalShiftsAllMachines}
              pricePerHour={pricePerHour}
              priceKey={priceKey}
              totalCostUAH={totalCostUAH}
              costPerMachineUAH={costPerMachineUAH}
              costPerShiftPerMachineUAH={costPerShiftPerMachineUAH}
              totalCostPerShiftAllMachines={totalCostPerShiftAllMachines}
              machinesNum={machinesNum}
              shiftLen={shiftLen}
            />
          )}
        </div>
      )}
    </div>
  )
}

export default EarthworksTab

