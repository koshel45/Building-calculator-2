import React from 'react'
import { excavators } from '../../data'
import InputGroup from '../common/InputGroup'

interface ExcavatorSelectionProps {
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

const ExcavatorSelection: React.FC<ExcavatorSelectionProps> = ({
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
  return (
    <>
      <InputGroup>
        <label htmlFor="excavator">Модель екскаватора:</label>
        <select id="excavator" value={selectedExcavator} onChange={(e) => { setSelectedExcavator(e.target.value); setSelectedExcavatorVariant(0); }}>
          {excavators.map((ex) => (
            <option key={ex.Model} value={ex.Model}>{ex.Model}</option>
          ))}
        </select>
      </InputGroup>

      <InputGroup>
        <label htmlFor="bucketCapacity">Вантажність ковша (м³):</label>
        {(() => {
          const ex = excavators.find(x => x.Model === selectedExcavator)
          const caps = ex ? ex.BucketCapacity_m3 : []
          return (
            <select id="bucketCapacity" value={selectedExcavatorVariant} onChange={(e) => setSelectedExcavatorVariant(parseInt(e.target.value, 10))}>
              {caps.map((c, idx) => (
                <option key={idx} value={idx}>{c} м³</option>
              ))}
            </select>
          )
        })()}
      </InputGroup>

      <InputGroup>
        <label htmlFor="workMethod">Вивантаження:</label>
        <select id="workMethod" value={workMethod} onChange={(e) => setWorkMethod(e.target.value)}>
          <option value="TransportLoading">Вивантаження в транспорт (TransportLoading)</option>
          <option value="Stockpiling">Насип/ощаблення (Stockpiling)</option>
        </select>
      </InputGroup>

      <InputGroup>
        <label htmlFor="soilGroup">Група грунту (для норми часу):</label>
        <select id="soilGroup" value={soilGroup} onChange={(e) => setSoilGroup(e.target.value)}>
          <option value="I">I</option>
          <option value="II">II</option>
          <option value="III">III</option>
          <option value="IV">IV</option>
          <option value="V">V</option>
          <option value="VI">VI</option>
        </select>
      </InputGroup>

      <InputGroup>
        <label htmlFor="machinesCount">Кількість машин (шт):</label>
        <input id="machinesCount" type="number" min="1" step="1" value={machinesCount} onChange={(e) => setMachinesCount(e.target.value)} />
      </InputGroup>

      <InputGroup>
        <label htmlFor="shiftLength">Тривалість зміни (год):</label>
        <input id="shiftLength" type="number" min="1" step="0.5" value={shiftLengthHours} onChange={(e) => setShiftLengthHours(e.target.value)} />
      </InputGroup>
    </>
  )
}

export default ExcavatorSelection

