import { laborTable, priceTable } from '../data'

export function findLaborKey(bucketStr: string): string | null {
  const val = parseFloat(bucketStr)
  if (isNaN(val)) return null

  if (laborTable[bucketStr]) return bucketStr

  for (const key of Object.keys(laborTable)) {
    if (key.includes('-')) {
      const [a, b] = key.split('-').map(s => parseFloat(s))
      if (!isNaN(a) && !isNaN(b) && val >= a && val <= b) return key
    } else {
      const kNum = parseFloat(key)
      if (!isNaN(kNum) && Math.abs(kNum - val) < 1e-6) return key
    }
  }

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

export function findPriceKey(bucketStr: string): string | null {
  const val = parseFloat(bucketStr)
  if (isNaN(val)) return null

  if (priceTable[bucketStr]) return bucketStr

  for (const key of Object.keys(priceTable)) {
    if (key.includes('-')) {
      const [a, b] = key.split('-').map(s => parseFloat(s))
      if (!isNaN(a) && !isNaN(b) && val >= a && val <= b) return key
    } else {
      const kNum = parseFloat(key)
      if (!isNaN(kNum) && Math.abs(kNum - val) < 1e-6) return key
    }
  }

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

export function calculateSlopeModulus(h: number, soilObj: any): number {
  if (!soilObj) return 0
  const v1 = parseFloat(soilObj.slope_modulus_1_5) || 0
  const v3 = parseFloat(soilObj.slope_modulus_3) || 0
  const v5 = parseFloat(soilObj.slope_modulus_5) || 0
  if (h <= 1.5) return v1
  if (h <= 3) return v3
  return v5
}

