export interface Soil {
  soil_ukrainian: string
  excavator_work_type: string
  bulldozer_work_type: string
  slope_modulus_1_5: string
  slope_modulus_3: string
  slope_modulus_5: string
  unit_weight: string
  residual_loosening_min: string
  residual_loosening_max: string
}

export interface Foundation {
  length: string
  width: string
  longReinf: string
  transReinf: string
  longStep: string
  transStep: string
}

export interface Excavator {
  Model: string
  BucketCapacity_m3: string[]
  MaxDigDepth_m: string[]
  MaxDumpHeight_m: string[]
  MaxDigRadius_m: string[]
  EnginePower_kW: string[]
  EnginePower_hp: string[]
  MachineMass_t: string[]
}

export interface CraneData {
  outreaches: number[]
  capacities: Record<string, (number | null)[]>
}

export interface Tab {
  id: string
  label: string
}

export interface TabContentData {
  title: string
  description: string
  items: string[]
}

