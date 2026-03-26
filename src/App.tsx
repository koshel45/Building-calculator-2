import { useState } from 'react'
import './App.css'
import ConcreteTab from './components/ConcreteTab'

function App() {
  const [activeTab, setActiveTab] = useState('earthworks')
  const [buildingWidth, setBuildingWidth] = useState('')
  const [buildingLength, setBuildingLength] = useState('')
  const [foundationWidth, setFoundationWidth] = useState('')
  const [foundationSetback, setFoundationSetback] = useState('')
  // глибина закладання фундаменту (м)
  const [foundationDepth, setFoundationDepth] = useState('')
  // відстань від фундаменту до поверхні землі (м)
  const [foundationAboveGround, setFoundationAboveGround] = useState('')

  // список типів грунту
  const soils = [
    { soil_ukrainian: 'Пісок', excavator_work_type: '1', bulldozer_work_type: '2', slope_modulus_1_5: '0.5', slope_modulus_3: '1', slope_modulus_5: '1', unit_weight: '1900', residual_loosening_min: '0.02', residual_loosening_max: '0.05' },
    { soil_ukrainian: 'Супісок', excavator_work_type: '1', bulldozer_work_type: '2', slope_modulus_1_5: '0.25', slope_modulus_3: '0.67', slope_modulus_5: '0.85', unit_weight: '1850', residual_loosening_min: '0.03', residual_loosening_max: '0.05' },
    { soil_ukrainian: 'Суглинок', excavator_work_type: '3', bulldozer_work_type: '2', slope_modulus_1_5: '0', slope_modulus_3: '0.5', slope_modulus_5: '0.75', unit_weight: '2000', residual_loosening_min: '0.03', residual_loosening_max: '0.08' },
    { soil_ukrainian: 'Глина', excavator_work_type: '2', bulldozer_work_type: '2', slope_modulus_1_5: '0', slope_modulus_3: '0.25', slope_modulus_5: '0.5', unit_weight: '2100', residual_loosening_min: '0.04', residual_loosening_max: '0.09' },
    { soil_ukrainian: 'Лес', excavator_work_type: '1', bulldozer_work_type: '1', slope_modulus_1_5: '0', slope_modulus_3: '0.5', slope_modulus_5: '0.5', unit_weight: '1750', residual_loosening_min: '0.04', residual_loosening_max: '0.07' }
  ]
  const [selectedSoil, setSelectedSoil] = useState(soils[0].soil_ukrainian)

  // --- Механізація (екскаватори) ---
  // Дані надані користувачем; деякі поля мають кілька варіантів, розділених ';'
  const rawExcavators = [
    { Model: 'ЭО-2621А', BucketCapacity_m3: '0.25', MaxDigDepth_m: '3', MaxDumpHeight_m: '2.2', MaxDigRadius_m: '5', EnginePower_kW: '44', EnginePower_hp: '60', MachineMass_t: '5.45' },
    { Model: 'ЭО-3322 / ЭО-3322А / ЭО-3322Б / ЭО-3322В', BucketCapacity_m3: '0.4;0.5;0.63', MaxDigDepth_m: '5.0;4.2;4.3', MaxDumpHeight_m: '5.2;4.8', MaxDigRadius_m: '8.2;7.5', EnginePower_kW: '59;55', EnginePower_hp: '80;75', MachineMass_t: '14.5' },
    { Model: 'ЭО-5015 / ЭО-5015А / ЭО-221Б (Э-5015Б)', BucketCapacity_m3: '0.5', MaxDigDepth_m: '4.5', MaxDumpHeight_m: '3.9', MaxDigRadius_m: '7.3', EnginePower_kW: '59', EnginePower_hp: '80', MachineMass_t: '13' },
    { Model: 'ЭО-4121 / ЭО-4121А', BucketCapacity_m3: '0.65;1', MaxDigDepth_m: '5.8', MaxDumpHeight_m: '5', MaxDigRadius_m: '9', EnginePower_kW: '95', EnginePower_hp: '129', MachineMass_t: '19.2' },
    { Model: 'ЭО-4321', BucketCapacity_m3: '0.4;0.65;1', MaxDigDepth_m: '6.7;5.5;4', MaxDumpHeight_m: '6.18;5.6;5', MaxDigRadius_m: '10.2;9;6.9', EnginePower_kW: '59', EnginePower_hp: '80', MachineMass_t: '19.2' },
    { Model: 'ЭО-5122', BucketCapacity_m3: '1.25;1.6', MaxDigDepth_m: '6', MaxDumpHeight_m: '5', MaxDigRadius_m: '9.4', EnginePower_kW: '125', EnginePower_hp: '170', MachineMass_t: '35.8' }
  ]
  // Парсимо значення, щоб мати масиви варіантів для полів з ';'
  const excavators = rawExcavators.map(ex => ({
    ...ex,
    BucketCapacity_m3: ex.BucketCapacity_m3.split(';').map(s => s.trim()),
    MaxDigDepth_m: ex.MaxDigDepth_m.split(';').map(s => s.trim()),
    MaxDumpHeight_m: ex.MaxDumpHeight_m.split(';').map(s => s.trim()),
    MaxDigRadius_m: ex.MaxDigRadius_m.split(';').map(s => s.trim()),
    EnginePower_kW: ex.EnginePower_kW.split(';').map(s => s.trim()),
    EnginePower_hp: ex.EnginePower_hp.split(';').map(s => s.trim()),
    MachineMass_t: ex.MachineMass_t.split(';').map(s => s.trim())
  }))
  const [selectedExcavator, setSelectedExcavator] = useState(excavators[0].Model)
  const [selectedExcavatorVariant, setSelectedExcavatorVariant] = useState(0)
  // Вибір методу роботи та групи грунту для розрахунку трудомісткості
  const [workMethod, setWorkMethod] = useState('TransportLoading')
  const [soilGroup, setSoilGroup] = useState('I')
  // Кількість екскаваторів, які працюватим одночасно (для розрахунку машино/годин і машино/змін)
  const [machinesCount, setMachinesCount] = useState('1')
  // Тривалість робочої зміни в годинах (наприклад, 8)
  const [shiftLengthHours, setShiftLengthHours] = useState('8')

  const tabs = [
    { id: 'earthworks', label: 'Земляні роботи' },
    { id: 'concrete', label: 'Бетонні роботи' },
    { id: 'stone', label: 'Кам\'яні роботи' },
    { id: 'insulation', label: 'Теплоізоляційні роботи' },
  ]

  const tabContent = {
    earthworks: {
      title: 'Земляні роботи',
      description: 'Виконання земляних робіт включає розкопку, засипку та вирівнювання грунту.',
      items: ['Розкопка котловану', 'Вирівнювання площадки', 'Ущільнення грунту']
    },
    concrete: {
      title: 'Бетонні роботи',
      description: 'Укладення та обробка бетонних конструкцій для фундаментів та перекриттів.',
      items: ['Влаштування бетонної підготовки', 'Заливка фундаменту', 'Армування та загартування']
    },
    stone: {
      title: 'Кам\'яні роботи',
      description: 'Кладка цегли, облицювання та інші роботи з каменю.',
      items: ['Цегляна кладка стін', 'Облицю��ання фасаду', 'Укладення плитки']
    },
    insulation: {
      title: 'Теплоізоляційні роботи',
      description: 'Встановлення теплоізоляційних матеріалів для енергоефективності.',
      items: ['Укладення мінеральної вати', 'Монтаж пінополістиролу', 'Герметизація швів']
    }
  }

  const current = tabContent[activeTab as keyof typeof tabContent] ?? tabContent.earthworks
  // Розрахункові числові значення для площі низу ко��ловану
  const bw = parseFloat(buildingWidth) || 0
  const bl = parseFloat(buildingLength) || 0
  const fw = parseFloat(foundationWidth) || 0
  const setback = parseFloat(foundationSetback) || 0
  // Нова формула: (ширина будівлі + ширина фундаменту + відступ*2) * (довжина будівлі + ширина фундаменту + відступ*2)
  const pitWidth = bw + fw + 2 * setback
  const pitLength = bl + fw + 2 * setback
  const pitArea = pitWidth * pitLength
  // Глибина закладання фундаменту
  const h = parseFloat(foundationDepth) || 0
  // знайти об'ект грунту
  const soilObj = soils.find(s => s.soil_ukrainian === selectedSoil)
  // Вибір slope_modulus залежно від глибини: <=1.5 -> slope_modulus_1_5, <=3 -> slope_modulus_3, >3 -> slope_modulus_5
  const slopeModulus = (() => {
    if (!soilObj) return 0
    const v1 = parseFloat(soilObj.slope_modulus_1_5) || 0
    const v3 = parseFloat(soilObj.slope_modulus_3) || 0
    const v5 = parseFloat(soilObj.slope_modulus_5) || 0
    if (h <= 1.5) return v1
    if (h <= 3) return v3
    return v5
  })()
  // Розміри по верху котловану
  const topPitWidth = pitWidth + 2 * slopeModulus * h
  const topPitLength = pitLength + 2 * slopeModulus * h
  const topPitArea = topPitWidth * topPitLength
  // Розрахунок об'єм ґрунту: середня площа * h
  // volume = ((площа низу + площа верху) / 2) * h
  const volume = ((pitArea + topPitArea) / 2) * h
  // Розрахунок маси: використовуємо unit_weight з даних грунту (kg/m3) і середній коефіцієнт розпушення
  const unitWeight = soilObj ? parseFloat(soilObj.unit_weight) || 0 : 0
  const residualMin = soilObj ? parseFloat(soilObj.residual_loosening_min) || 0 : 0
  const residualMax = soilObj ? parseFloat(soilObj.residual_loosening_max) || 0 : 0
  const residualAvg = (residualMin + residualMax) / 2
  // Масса грунту з урахуванням розпушення: mass = volume * unitWeight * (1 + residualAvg)
  const massKg = volume * unitWeight * (1 + residualAvg)
  const massTons = massKg / 1000

  // --- Таблиця трудомісткостей (годин на 100 м3) згідно з наданими CSV даними ---
  const laborTable: Record<string, Record<string, Record<string, number>>> = {
    '0.25': {
      TransportLoading: { I: 4.5, II: 5.9, III: 7.8 },
      Stockpiling: { I: 3.8, II: 5, III: 6.7 }
    },
    '0.4': {
      TransportLoading: { I: 3.2, II: 4.1, III: 5.2, IV: 6 },
      Stockpiling: { I: 2.5, II: 3.3, III: 4.2, IV: 4.8 }
    },
    '0.5': {
      TransportLoading: { I: 2.8, II: 3.4, III: 4.2, IV: 5.4, V: 7.1, VI: 8.4 },
      Stockpiling: { I: 2.2, II: 2.7, III: 3.3, IV: 4.3, V: 5.7, VI: 6.6 }
    },
    '0.63-0.65': {
      TransportLoading: { I: 2.1, II: 2.6, III: 3.2, IV: 4.3, V: 5.2, VI: 6.4 },
      Stockpiling: { I: 1.8, II: 2.1, III: 2.8, IV: 3.7, V: 4.7, VI: 5.7 }
    },
    '1': {
      TransportLoading: { I: 1.9, II: 2.2, III: 2.8, IV: 3.7, V: 4.5, VI: 5.5 },
      Stockpiling: { I: 1.6, II: 1.9, III: 2.3, IV: 3.1, V: 3.9, VI: 4.7 }
    },
    '1.25': {
      TransportLoading: { I: 2.6, II: 3.0, III: 4.0, IV: 5.4, V: 6.4, VI: 7.0 },
      Stockpiling: { I: 1.98, II: 2.2, III: 3.2, IV: 4.2, V: 5.0, VI: 5.4 }
    },
    '1.6': {
      TransportLoading: { I: 1.9, II: 2.2, III: 2.8, IV: 4.0, V: 5.0, VI: 5.6 },
      Stockpiling: { I: 1.46, II: 1.74, III: 2.2, IV: 3.0, V: 3.8, VI: 4.4 }
    }
  }

  // --- Таблиця тарифів за машино-годину (UAH/год) ---
  const priceTable: Record<string, number> = {
    '0.1-0.4': 800,
    '0.4-0.6': 950,
    '0.6-0.8': 1100,
    '0.8-1.0': 1400,
    '1.0-1.2': 1600,
    '1.2-1.6': 2000
  }

  // Функція для знаходження ключа у таблиці тарифів по об'єм ковша (див. findLaborKey)
  function findPriceKey(bucketStr: string) {
    const val = parseFloat(bucketStr)
    if (isNaN(val)) return null
    // спробуємо точне співпадіння
    if (priceTable[bucketStr]) return bucketStr
    // перевіримо діапазони
    for (const key of Object.keys(priceTable)) {
      if (key.includes('-')) {
        const [a, b] = key.split('-').map(s => parseFloat(s))
        if (!isNaN(a) && !isNaN(b) && val >= a && val <= b) return key
      } else {
        const kNum = parseFloat(key)
        if (!isNaN(kNum) && Math.abs(kNum - val) < 1e-6) return key
      }
    }
    // знайдемо найближчий за центром інтервалу
    let best: string | null = null
    let bestDiff = Infinity
    for (const key of Object.keys(priceTable)) {
      let centre = parseFloat(key)
      if (key.includes('-')) {
        const [a, b] = key.split('-').map(s => parseFloat(s))
        centre = (a + b) / 2
      }
      if (!isNaN(centre)) {
        const d = Math.abs(centre - val)
        if (d < bestDiff) { bestDiff = d; best = key }
      }
    }
    return best
  }

  // Функція для знаходження відповідного ключа в laborTable по об'єм ковша (враховує діапазони, напр. '0.63-0.65')
  function findLaborKey(bucketStr: string) {
    const val = parseFloat(bucketStr)
    if (isNaN(val)) return null
    // спробуємо точне співпадіння
    if (laborTable[bucketStr]) return bucketStr
    // перевіримо діапазони
    for (const key of Object.keys(laborTable)) {
      if (key.includes('-')) {
        const [a, b] = key.split('-').map(s => parseFloat(s))
        if (!isNaN(a) && !isNaN(b) && val >= a && val <= b) return key
      } else {
        const kNum = parseFloat(key)
        if (!isNaN(kNum) && Math.abs(kNum - val) < 1e-6) return key
      }
    }
    // якщо нічого не знайдено — знайдемо найближчий за числом ключ (по середині інтервалів)
    let best: string | null = null
    let bestDiff = Infinity
    for (const key of Object.keys(laborTable)) {
      let centre = parseFloat(key)
      if (key.includes('-')) {
        const [a, b] = key.split('-').map(s => parseFloat(s))
        centre = (a + b) / 2
      }
      if (!isNaN(centre)) {
        const d = Math.abs(centre - val)
        if (d < bestDiff) { bestDiff = d; best = key }
      }
    }
    return best
  }

  // Отримуємо вибраний об'єм ковша як рядок
  const selectedBucketStr = (() => {
    const ex = excavators.find(x => x.Model === selectedExcavator)
    if (!ex) return ''
    const caps = ex.BucketCapacity_m3 || []
    const idx = Math.min(selectedExcavatorVariant, Math.max(0, caps.length - 1))
    return caps[idx] || ''
  })()

  // Знаходимо ключ laborTable для обраного ковша
  const laborKey = findLaborKey(selectedBucketStr)
  const hoursPer100 = laborKey && laborTable[laborKey] && laborTable[laborKey][workMethod] && laborTable[laborKey][workMethod][soilGroup]
    ? laborTable[laborKey][workMethod][soilGroup]
    : null

  // Розрахунок трудомісткості (години)
  const laborHours = hoursPer100 ? (volume / 100) * hoursPer100 : null

  // Розрахунок машино-годин і машино-змін
  const machinesNum = Math.max(1, parseFloat(machinesCount) || 1)
  const shiftLen = Math.max(1, parseFloat(shiftLengthHours) || 8)
  // Загальні машино-години = laborHours (якщо laborHours є)
  const machineHoursTotal = laborHours !== null ? laborHours : null
  // Розподілені машино-години на одну машину
  const machineHoursPerMachine = machineHoursTotal !== null ? (machineHoursTotal / machinesNum) : null
  // Змін на одну машину (можуть бути дробові)
  const shiftsPerMachine = machineHoursPerMachine !== null ? (machineHoursPerMachine / shiftLen) : null
  // Цілі зміни на одну машину (округлення вгору)
  const shiftsPerMachineRounded = shiftsPerMachine !== null ? Math.ceil(shiftsPerMachine) : null
  // Загальна кількість змін всіма машинами
  const totalShiftsAllMachines = machineHoursTotal !== null ? (machineHoursTotal / shiftLen) : null

  // Знаходимо тариф для обраного ковша
  const priceKey = findPriceKey(selectedBucketStr)
  const pricePerHour = priceKey ? priceTable[priceKey] : null
  // Розрахунки вартості
  const totalCostUAH = (pricePerHour !== null && machineHoursTotal !== null) ? (machineHoursTotal * pricePerHour) : null
  const costPerMachineUAH = (pricePerHour !== null && machineHoursPerMachine !== null) ? (machineHoursPerMachine * pricePerHour) : null
  const costPerShiftPerMachineUAH = (pricePerHour !== null) ? (pricePerHour * shiftLen) : null
  const totalCostPerShiftAllMachines = (pricePerHour !== null && totalShiftsAllMachines !== null) ? (totalShiftsAllMachines * pricePerHour) : null

  return (
    <div className="app-container">
      <h1>Будівельні роботи</h1>

      <div className="tabs-container">
        <div className="tabs-header">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="tab-content">
          <>
            <div className="tab-header">
              <h2>{current.title}</h2>
              <p className="description">{current.description}</p>
            </div>
            {activeTab === 'earthworks' && (
              <div className="input-fields">
                <div className="input-group">
                  <label htmlFor="soilType">Тип ґрунту:</label>
                  <select id="soilType" value={selectedSoil} onChange={(e) => setSelectedSoil(e.target.value)}>
                    {soils.map((s) => (
                      <option key={s.soil_ukrainian} value={s.soil_ukrainian}>{s.soil_ukrainian}</option>
                    ))}
                  </select>
                </div>
                {/* Вибір механізації - переміщено сюди */}
                <div className="input-group">
                  <label htmlFor="excavator">Модель екскаватора:</label>
                  <select id="excavator" value={selectedExcavator} onChange={(e) => { setSelectedExcavator(e.target.value); setSelectedExcavatorVariant(0); }}>
                    {excavators.map((ex) => (
                      <option key={ex.Model} value={ex.Model}>{ex.Model}</option>
                    ))}
                  </select>
                </div>
                <div className="input-group">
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
                </div>
                {/* Вивантаження / метод роботи */}
                <div className="input-group">
                  <label htmlFor="workMethod">Вивантаження:</label>
                  <select id="workMethod" value={workMethod} onChange={(e) => setWorkMethod(e.target.value)}>
                    <option value="TransportLoading">Вивантаження в транспорт (TransportLoading)</option>
                    <option value="Stockpiling">Насип/ощаблення (Stockpiling)</option>
                  </select>
                </div>
                <div className="input-group">
                  <label htmlFor="soilGroup">Група грунту (для норми часу):</label>
                  <select id="soilGroup" value={soilGroup} onChange={(e) => setSoilGroup(e.target.value)}>
                    <option value="I">I</option>
                    <option value="II">II</option>
                    <option value="III">III</option>
                    <option value="IV">IV</option>
                    <option value="V">V</option>
                    <option value="VI">VI</option>
                  </select>
                </div>
                {/* Параметри для розрахунку машино-годин/змін */}
                <div className="input-group">
                  <label htmlFor="machinesCount">Кількість машин (шт):</label>
                  <input id="machinesCount" type="number" min="1" step="1" value={machinesCount} onChange={(e) => setMachinesCount(e.target.value)} />
                </div>
                <div className="input-group">
                  <label htmlFor="shiftLength">Тривалість зміни (год):</label>
                  <input id="shiftLength" type="number" min="1" step="0.5" value={shiftLengthHours} onChange={(e) => setShiftLengthHours(e.target.value)} />
                </div>
                <div className="input-group">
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
                </div>
                <div className="input-group">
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
                </div>
                <div className="input-group">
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
                </div>
                <div className="input-group">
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
                </div>
                <div className="input-group">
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
                </div>
                {buildingWidth && buildingLength && (
                  <div className="calculation-result">
                    <strong>��лоща будівлі: {(parseFloat(buildingWidth) * parseFloat(buildingLength)).toFixed(2)} м²</strong>
                    {(foundationWidth || foundationSetback) && (
                      <div style={{marginTop: '0.5rem', fontWeight: 500}}>
                        {foundationWidth && <div>Ширина фундаменту: {parseFloat(foundationWidth).toFixed(2)} м</div>}
                        {foundationSetback && <div>Відступ до краю котловану: {parseFloat(foundationSetback).toFixed(2)} м</div>}
                        {foundationDepth && <div>Глибина закладання фундаменту: {parseFloat(foundationDepth).toFixed(2)} м</div>}
                      </div>
                    )}
                    {/* Показати властивості обраного грунту */}
                    {selectedSoil && (
                      (() => {
                        const soil = soils.find(s => s.soil_ukrainian === selectedSoil)
                        if (!soil) return null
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
                            {/* Розрахунок по верху котловану */}
                            <div style={{marginTop: '0.5rem'}}>Slope modulus (обраний): {slopeModulus}</div>
                            <div>Площа по верху котловану: <strong>{topPitArea.toFixed(2)} м²</strong></div>
                            <div>Ширина по верху котловану: <strong>{topPitWidth.toFixed(2)} м</strong></div>
                            <div>Довжина по верху котловану: <strong>{topPitLength.toFixed(2)} м</strong></div>
                            {/* Об'єм та маса ґрунту */}
                            <div style={{marginTop: '0.5rem'}}>Об'єм грунту (середній): <strong>{volume.toFixed(3)} м³</strong></div>
                            <div>Середній коефіцієнт розпушення: <strong>{residualAvg.toFixed(3)}</strong></div>
                            <div>Маса грунту: <strong>{massKg.toFixed(2)} кг</strong> ({massTons.toFixed(3)} т)</div>
                            {/* Трудомісткість за таблицею */}
                            {hoursPer100 !== null ? (
                              <div style={{marginTop: '0.5rem', fontWeight: 600}}>
                                <div>Норма часу: {hoursPer100} год / 100 м³</div>
                                <div>Трудомісткість: <strong>{laborHours!.toFixed(2)} год</strong></div>
                                {/* Машино-години і машино-зміни */}
                                {machineHoursTotal !== null && (
                                  <div style={{marginTop: '0.5rem', fontWeight: 500}}>
                                    <div>Машино-годин (загалом): <strong>{machineHoursTotal.toFixed(2)} год</strong></div>
                                    <div>Машино-годин на одну машину: <strong>{machineHoursPerMachine!.toFixed(2)} год</strong> (при {machinesNum} машинах)</div>
                                    <div>Змін на одну машину (теоретично): <strong>{shiftsPerMachine!.toFixed(2)}</strong> (по {shiftLen} год/зм)</div>
                                    <div>Змін на одну машину (округлено вгору): <strong>{shiftsPerMachineRounded}</strong></div>
                                    <div>Загальна кількість змін всіма машинами: <strong>{totalShiftsAllMachines!.toFixed(2)}</strong></div>
                                    {/* Вартість механізації */}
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
                          })()
                        )}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'concrete' && (
            <ConcreteTab
              buildingLength={buildingLength}
              setBuildingLength={setBuildingLength}
              foundationDepth={foundationDepth}
              setFoundationDepth={setFoundationDepth}
              foundationAboveGround={foundationAboveGround}
              setFoundationAboveGround={setFoundationAboveGround}
              foundationWidth={foundationWidth}
              foundationSetback={foundationSetback}
            />
          )}

          {activeTab === 'stone' && (
            <div className="input-fields">
              <div className="input-group">
                <label htmlFor="wallLength">Довжина стіни (м):</label>
                <input
                  id="wallLength"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="Введіть довжину стіни"
                  value={buildingLength} // reusing for simplicity
                  onChange={(e) => setBuildingLength(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label htmlFor="wallHeight">Висота стіни (м):</label>
                <input
                  id="wallHeight"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="Введіть висоту стіни"
                  value={foundationDepth} // reusing
                  onChange={(e) => setFoundationDepth(e.target.value)}
                />
              </div>
              {buildingLength && foundationDepth && (
                <div className="calculation-result">
                  <strong>Площа стіни: {(parseFloat(buildingLength) * parseFloat(foundationDepth)).toFixed(2)} м²</strong>
                </div>
              )}
            </div>
          )}

          {activeTab === 'insulation' && (
            <div className="input-fields">
              <div className="input-group">
                <label htmlFor="insulationArea">Площа для теплоізоляції (м²):</label>
                <input
                  id="insulationArea"
                  type="number"
                  min="0"
                  step="any"
                  placeholder="Введіть площу"
                  value={buildingWidth} // reusing
                  onChange={(e) => setBuildingWidth(e.target.value)}
                />
              </div>
              {buildingWidth && (
                <div className="calculation-result">
                  <strong>Площа теплоізоляції: {parseFloat(buildingWidth).toFixed(2)} м²</strong>
                </div>
              )}
            </div>
          )}
          </>
        </div>
      </div>
    </div>
  )
}

export default App
