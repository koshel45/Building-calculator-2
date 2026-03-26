import type { Soil, Excavator, Tab, TabContentData, CraneData } from '../types'

export const soils: Soil[] = [
  { soil_ukrainian: 'Пісок', excavator_work_type: '1', bulldozer_work_type: '2', slope_modulus_1_5: '0.5', slope_modulus_3: '1', slope_modulus_5: '1', unit_weight: '1900', residual_loosening_min: '0.02', residual_loosening_max: '0.05' },
  { soil_ukrainian: 'Супісок', excavator_work_type: '1', bulldozer_work_type: '2', slope_modulus_1_5: '0.25', slope_modulus_3: '0.67', slope_modulus_5: '0.85', unit_weight: '1850', residual_loosening_min: '0.03', residual_loosening_max: '0.05' },
  { soil_ukrainian: 'Суглинок', excavator_work_type: '3', bulldozer_work_type: '2', slope_modulus_1_5: '0', slope_modulus_3: '0.5', slope_modulus_5: '0.75', unit_weight: '2000', residual_loosening_min: '0.03', residual_loosening_max: '0.08' },
  { soil_ukrainian: 'Глина', excavator_work_type: '2', bulldozer_work_type: '2', slope_modulus_1_5: '0', slope_modulus_3: '0.25', slope_modulus_5: '0.5', unit_weight: '2100', residual_loosening_min: '0.04', residual_loosening_max: '0.09' },
  { soil_ukrainian: 'Лес', excavator_work_type: '1', bulldozer_work_type: '1', slope_modulus_1_5: '0', slope_modulus_3: '0.5', slope_modulus_5: '0.5', unit_weight: '1750', residual_loosening_min: '0.04', residual_loosening_max: '0.07' }
]

const rawExcavators = [
  { Model: 'ЭО-2621А', BucketCapacity_m3: '0.25', MaxDigDepth_m: '3', MaxDumpHeight_m: '2.2', MaxDigRadius_m: '5', EnginePower_kW: '44', EnginePower_hp: '60', MachineMass_t: '5.45' },
  { Model: 'ЭО-3322 / ЭО-3322А / ЭО-3322Б / ЭО-3322В', BucketCapacity_m3: '0.4;0.5;0.63', MaxDigDepth_m: '5.0;4.2;4.3', MaxDumpHeight_m: '5.2;4.8', MaxDigRadius_m: '8.2;7.5', EnginePower_kW: '59;55', EnginePower_hp: '80;75', MachineMass_t: '14.5' },
  { Model: 'ЭО-5015 / ЭО-5015А / ЭО-221Б (Э-5015Б)', BucketCapacity_m3: '0.5', MaxDigDepth_m: '4.5', MaxDumpHeight_m: '3.9', MaxDigRadius_m: '7.3', EnginePower_kW: '59', EnginePower_hp: '80', MachineMass_t: '13' },
  { Model: 'ЭО-4121 / ЭО-4121А', BucketCapacity_m3: '0.65;1', MaxDigDepth_m: '5.8', MaxDumpHeight_m: '5', MaxDigRadius_m: '9', EnginePower_kW: '95', EnginePower_hp: '129', MachineMass_t: '19.2' },
  { Model: 'ЭО-4321', BucketCapacity_m3: '0.4;0.65;1', MaxDigDepth_m: '6.7;5.5;4', MaxDumpHeight_m: '6.18;5.6;5', MaxDigRadius_m: '10.2;9;6.9', EnginePower_kW: '59', EnginePower_hp: '80', MachineMass_t: '19.2' },
  { Model: 'ЭО-5122', BucketCapacity_m3: '1.25;1.6', MaxDigDepth_m: '6', MaxDumpHeight_m: '5', MaxDigRadius_m: '9.4', EnginePower_kW: '125', EnginePower_hp: '170', MachineMass_t: '35.8' }
]

export const excavators: Excavator[] = rawExcavators.map(ex => ({
  ...ex,
  BucketCapacity_m3: ex.BucketCapacity_m3.split(';').map(s => s.trim()),
  MaxDigDepth_m: ex.MaxDigDepth_m.split(';').map(s => s.trim()),
  MaxDumpHeight_m: ex.MaxDumpHeight_m.split(';').map(s => s.trim()),
  MaxDigRadius_m: ex.MaxDigRadius_m.split(';').map(s => s.trim()),
  EnginePower_kW: ex.EnginePower_kW.split(';').map(s => s.trim()),
  EnginePower_hp: ex.EnginePower_hp.split(';').map(s => s.trim()),
  MachineMass_t: ex.MachineMass_t.split(';').map(s => s.trim())
}))

export const tabs: Tab[] = [
  { id: 'earthworks', label: 'Земляні роботи' },
  { id: 'concrete', label: 'Бетонні роботи' },
  { id: 'stone', label: 'Кам\'яні роботи' },
  { id: 'insulation', label: 'Теплоізоляційні роботи' },
]

export const tabContent: Record<string, TabContentData> = {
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
    items: ['Цегляна кладка стін', 'Облицювання фасаду', 'Укладення плитки']
  },
  insulation: {
    title: 'Теплоізоляційні роботи',
    description: 'Встановлення теплоізоляційних матеріалів для енергоефективності.',
    items: ['Укладення мінеральної вати', 'Монтаж пінополістиролу', 'Герметизація швів']
  }
}

export const laborTable: Record<string, Record<string, Record<string, number>>> = {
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

export const priceTable: Record<string, number> = {
  '0.1-0.4': 800,
  '0.4-0.6': 950,
  '0.6-0.8': 1100,
  '0.8-1.0': 1400,
  '1.0-1.2': 1600,
  '1.2-1.6': 2000
}

export const rebarMass: Record<string, number> = {
  '3': 0.055,
  '4': 0.099,
  '5': 0.154,
  '6': 0.222,
  '8': 0.395,
  '10': 0.617,
  '12': 0.886,
  '14': 1.208,
  '16': 1.578,
  '18': 1.998,
  '20': 2.466,
  '22': 2.984,
  '25': 3.840,
  '28': 4.830,
  '32': 6.310,
  '36': 7.990,
  '40': 9.870
}

export const cranes: Record<string, CraneData> = {
  'XCMG XCT8L4': {
    outreaches: [8.2, 11.8, 15.3, 18.9, 22.4, 26],
    capacities: {
      3: [8, null, null, null, null, null],
      3.5: [8, 6.5, null, null, null, null],
      4: [8, 6.5, 6.3, null, null, null],
      4.5: [7.2, 6.5, 6, 6, null, null],
      5: [6.3, 6.3, 6, 5.6, 4.6, null],
      5.5: [5.5, 5.7, 5.3, 5.2, 4.2, 3.7],
      6: [5, 5.1, 4.8, 5, 4.1, 3.5],
      6.5: [null, 4.6, 4.3, 4.5, 3.8, 3.3],
      7: [null, 4.2, 3.5, 4.3, 3.6, 3.1],
      7.5: [null, 3.8, 3.4, 4, 3.4, 2.8],
      8: [null, 3.2, 3, 3.3, 3.2, 2.7],
      9: [null, 2.5, 2.6, 2.6, 2.7, 2.4],
      10: [null, null, 2.1, 2.2, 2.2, 2.2],
      11: [null, null, 1.7, 1.7, 1.8, 1.8],
      12: [null, null, 1.5, 1.5, 1.6, 1.6],
      13: [null, null, null, 1.2, 1.4, 1.3],
      14: [null, null, null, 1.1, 1.2, 1.2],
      15: [null, null, null, 0.9, 1, 1],
      16: [null, null, null, null, 0.9, 0.9],
      17: [null, null, null, null, 0.7, 0.8],
      18: [null, null, null, null, 0.6, 0.7],
      19: [null, null, null, null, null, 0.6],
      20: [null, null, null, null, null, 0.5],
      21: [null, null, null, null, null, 0.3]
    }
  },
  'XCMG XCT12L': {
    outreaches: [9.4, 12.8, 16.1, 21.1, 26.2, 31.2, 36.2],
    capacities: {
      3: [12, 11.2, null, null, null, null, null],
      3.5: [12, 11.1, 10.2, 8, null, null, null],
      4: [11.5, 11, 10.1, 8, null, null, null],
      4.5: [11, 10.4, 9.8, 8, 6.4, null, null],
      5: [10.4, 9.5, 9, 7.6, 6.2, null, null],
      5.5: [9.3, 9, 8.4, 7.3, 6.1, 4.5, null],
      6: [8.4, 8.1, 7.8, 7.1, 5.7, 4.5, null],
      6.5: [7.6, 7.3, 7.2, 6.8, 5.4, 4.4, null],
      7: [6.9, 6.7, 6.5, 6.4, 4.9, 4.2, 3.3]
    }
  },
  'XCMG QY30K5C': {
    outreaches: [10.8, 14.9, 18.9, 24.9, 30.9, 37.0, 43.0],
    capacities: {
      3: [30, 25, null, null, null, null, null],
      3.5: [25, 24.7, null, null, null, null, null],
      4: [25, 23.2, 17.6, null, null, null, null],
      4.5: [24, 22, 17.6, null, null, null, null],
      5: [23, 21, 17.6, 16.9, null, null, null],
      5.5: [21.3, 20.2, 17.4, 16, null, null, null],
      6: [19.2, 19.4, 16.6, 15.1, null, null, null],
      6.5: [17.2, 17.4, 15.9, 14.3, 12.8, null, null],
      7: [15.2, 15.8, 15.4, 13.7, 12.8, null, null],
      8: [13.2, 13.8, 13.5, 12.6, 12.5, 9.6, null],
      9: [null, 11.1, 10.8, 11.6, 11.5, 9.5, null],
      10: [null, 9.1, 8.8, 9.6, 10.1, 9.1, 6.1],
      11: [null, 7.5, 7.3, 8.1, 8.5, 8.5, 6.1],
      12: [null, null, 6.1, 6.9, 7.3, 7.6, 6.1],
      13: [null, null, 5.1, 5.9, 6.3, 6.6, 5.9],
      14: [null, null, 4.3, 5.1, 5.5, 5.8, 5.5],
      15: [null, null, 3.6, 4.4, 4.8, 5.1, 5.2],
      16: [null, null, null, 3.8, 4.2, 4.5, 4.6],
      18: [null, null, null, 2.8, 3.2, 3.5, 3.7],
      20: [null, null, null, 2.1, 2.5, 2.8, 3],
      22: [null, null, null, null, 1.9, 2.2, 2.4],
      24: [null, null, null, null, 1.4, 1.7, 1.9],
      26: [null, null, null, null, 1, 1.3, 1.5],
      28: [null, null, null, null, null, 0.9, 1.1],
      30: [null, null, null, null, null, 0.7, 0.8],
      32: [null, null, null, null, null, null, 0.6]
    }
  }
}

