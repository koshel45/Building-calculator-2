import React from 'react'
import type { Soil } from '../../types'

interface SoilPropertiesDisplayProps {
  soil: Soil
  pitWidth: number
  pitLength: number
  pitArea: number
  topPitWidth: number
  topPitLength: number
  topPitArea: number
  slopeModulus: number
  volume: number
  residualAvg: number
  massKg: number
  massTons: number
  hoursPer100: number | null
  laborHours: number | null
  machineHoursTotal: number | null
  machineHoursPerMachine: number | null
  shiftsPerMachine: number | null
  shiftsPerMachineRounded: number | null
  totalShiftsAllMachines: number | null
  pricePerHour: number | null
  priceKey: string | null
  totalCostUAH: number | null
  costPerMachineUAH: number | null
  costPerShiftPerMachineUAH: number | null
  totalCostPerShiftAllMachines: number | null
  machinesNum: number
  shiftLen: number
}

const SoilPropertiesDisplay: React.FC<SoilPropertiesDisplayProps> = ({
  soil,
  pitWidth,
  pitLength,
  pitArea,
  topPitWidth,
  topPitLength,
  topPitArea,
  slopeModulus,
  volume,
  residualAvg,
  massKg,
  massTons,
  hoursPer100,
  laborHours,
  machineHoursTotal,
  machineHoursPerMachine,
  shiftsPerMachine,
  shiftsPerMachineRounded,
  totalShiftsAllMachines,
  pricePerHour,
  priceKey,
  totalCostUAH,
  costPerMachineUAH,
  costPerShiftPerMachineUAH,
  totalCostPerShiftAllMachines,
  machinesNum,
  shiftLen
}) => {
  return (
    <div className="mechanization" style={{marginTop: '0.75rem', textAlign: 'left'}}>
      <div><strong>Тип ґрунту:</strong> {soil.soil_ukrainian}</div>
      <div>Excavator work type: {soil.excavator_work_type}</div>
      <div>Bulldozer work type: {soil.bulldozer_work_type}</div>
      <div>Slope modulus (1:1.5): {soil.slope_modulus_1_5}</div>
      <div>Slope modulus (1:3): {soil.slope_modulus_3}</div>
      <div>Slope modulus (1:5): {soil.slope_modulus_5}</div>
      <div>Unit weight: {soil.unit_weight} kg/m³</div>
      <div>Residual loosening: {soil.residual_loosening_min} – {soil.residual_loosening_max}</div>
      <div style={{marginTop: '0.5rem'}}>Ширина низу котловану: <strong>{pitWidth.toFixed(2)} м</strong></div>
      <div>Довжина низу котловану: <strong>{pitLength.toFixed(2)} м</strong></div>
      <div style={{marginTop: '0.5rem', fontWeight: 600}}>Площа низу котловану: {pitArea.toFixed(2)} м²</div>
      <div style={{marginTop: '0.5rem'}}>Slope modulus (обраний): {slopeModulus}</div>
      <div>Площа по верху котловану: <strong>{topPitArea.toFixed(2)} м²</strong></div>
      <div>Ширина по верху котловану: <strong>{topPitWidth.toFixed(2)} м</strong></div>
      <div>Довжина по верху котловану: <strong>{topPitLength.toFixed(2)} м</strong></div>
      <div style={{marginTop: '0.5rem'}}>Об'єм грунту (середній): <strong>{volume.toFixed(3)} м³</strong></div>
      <div>Середній коефіцієнт розпушення: <strong>{residualAvg.toFixed(3)}</strong></div>
      <div>Маса грунту: <strong>{massKg.toFixed(2)} кг</strong> ({massTons.toFixed(3)} т)</div>
      {hoursPer100 !== null ? (
        <div style={{marginTop: '0.5rem', fontWeight: 600}}>
          <div>Норма часу: {hoursPer100} год / 100 м³</div>
          <div>Трудомісткість: <strong>{laborHours!.toFixed(2)} год</strong></div>
          {machineHoursTotal !== null && (
            <div style={{marginTop: '0.5rem', fontWeight: 500}}>
              <div>Машино-годин (загалом): <strong>{machineHoursTotal.toFixed(2)} год</strong></div>
              <div>Машино-годин на одну машину: <strong>{machineHoursPerMachine!.toFixed(2)} год</strong> (при {machinesNum} машинах)</div>
              <div>Змін на одну машину (теоретично): <strong>{shiftsPerMachine!.toFixed(2)}</strong> (по {shiftLen} год/зм)</div>
              <div>Змін на одну машину (округлено вгору): <strong>{shiftsPerMachineRounded}</strong></div>
              <div>Загальна кількість змін всіма машинами: <strong>{totalShiftsAllMachines!.toFixed(2)}</strong></div>
              {pricePerHour !== null ? (
                <div style={{marginTop: '0.5rem'}}>
                  <div>Тариф: <strong>{pricePerHour} UAH/год</strong> (за ковш {priceKey})</div>
                  <div>Загальна вартість: <strong>{totalCostUAH!.toFixed(2)} UAH</strong></div>
                  <div>Вартість на одну машину: <strong>{costPerMachineUAH!.toFixed(2)} UAH</strong></div>
                  <div>Вартість однієї зміни на машину: <strong>{costPerShiftPerMachineUAH!.toFixed(2)} UAH</strong></div>
                  <div>Загальна вартість за всі зміни (усі машини): <strong>{totalCostPerShiftAllMachines!.toFixed(2)} UAH</strong></div>
                </div>
              ) : (
                <div style={{marginTop: '0.5rem', color:'#ffd700'}}>Немає тарифу для обраного ковша</div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div style={{marginTop: '0.5rem', color:'#ffd700'}}>Немає даних для вибраного ковша/методу/групи</div>
      )}
    </div>
  )
}

export default SoilPropertiesDisplay

