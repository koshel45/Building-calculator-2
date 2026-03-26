import React, { useState } from 'react'
import InputGroup from './common/InputGroup'

// Таблиця маси 1 м арматури в залежності від діаметра (кг/м)
const rebarMassTable: Record<number, number> = {
  3: 0.055,
  4: 0.099,
  5: 0.154,
  6: 0.222,
  8: 0.395,
  10: 0.617,
  12: 0.886,
  14: 1.208,
  16: 1.578,
  18: 1.998,
  20: 2.466,
  22: 2.984,
  25: 3.840,
  28: 4.830,
  32: 6.310,
  36: 7.990,
  40: 9.870
}

interface ConcreteTabProps {
  buildingLength: string
  setBuildingLength: (val: string) => void
  foundationDepth: string
  setFoundationDepth: (val: string) => void
  foundationAboveGround: string
  setFoundationAboveGround: (val: string) => void
  foundationWidth: string
  foundationSetback: string
}

interface FoundationForm {
  length: string
  width: string
  longitudinalReinforcement: string
  transverseReinforcement: string
  longitudinalStep: string
  transverseStep: string
}

const ConcreteTab: React.FC<ConcreteTabProps> = ({
  buildingLength,
  setBuildingLength,
  foundationDepth,
  setFoundationDepth,
  foundationAboveGround,
  setFoundationAboveGround,
  foundationWidth,
  foundationSetback
}) => {
  const [foundationForms, setFoundationForms] = useState<FoundationForm[]>([
    { length: '', width: '', longitudinalReinforcement: '', transverseReinforcement: '', longitudinalStep: '', transverseStep: '' }
  ])

  // Механизація
  const [bucketWeight, setBucketWeight] = useState<string>('3')
  const [slingGearWeight, setSlingGearWeight] = useState<string>('0.05')
  const [heightReserve, setHeightReserve] = useState<string>('0.5')
  const [elementHeight, setElementHeight] = useState<string>('3.5')
  const [slingHeight, setSlingHeight] = useState<string>('5')
  const [structureDistance, setStructureDistance] = useState<string>('')

  const addFoundationForm = () => {
    setFoundationForms([...foundationForms, { length: '', width: '', longitudinalReinforcement: '', transverseReinforcement: '', longitudinalStep: '', transverseStep: '' }])
  }

  const updateFoundationForm = (index: number, field: 'length' | 'width' | 'longitudinalReinforcement' | 'transverseReinforcement' | 'longitudinalStep' | 'transverseStep', value: string) => {
    const newForms = [...foundationForms]
    newForms[index][field] = value
    setFoundationForms(newForms)
  }

  const removeFoundationForm = (index: number) => {
    if (foundationForms.length > 1) {
      setFoundationForms(foundationForms.filter((_, i) => i !== index))
    }
  }

  return (
    <div className="input-fields">

      <InputGroup>
        <label htmlFor="concreteDepth">Глибина закладання фундаменту (м):</label>
        <input
          id="concreteDepth"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть глибину закладання"
          value={foundationDepth}
          onChange={(e) => setFoundationDepth(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="foundationAboveGround">Відстань від рівня грунта до нульової позначки (м):</label>
        <input
          id="foundationAboveGround"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть відстань"
          value={foundationAboveGround}
          onChange={(e) => setFoundationAboveGround(e.target.value)}
        />
      </InputGroup>

      <InputGroup>
        <label htmlFor="buildingLength">Довжина фундаменту (м):</label>
        <input
          id="buildingLength"
          type="number"
          min="0"
          step="any"
          placeholder="Введіть довжину"
          value={buildingLength}
          onChange={(e) => setBuildingLength(e.target.value)}
        />
      </InputGroup>

      <div style={{marginTop: '2rem', marginBottom: '1rem'}}>
        <h3 style={{color: '#000000', marginBottom: '1rem'}}>Форми фундаментів</h3>
        {foundationForms.map((form, index) => (
          <div
            key={index}
            style={{
              padding: '1rem',
              marginBottom: '1rem',
              border: '1px solid #444',
              borderRadius: '6px',
              background: 'rgba(102, 126, 234, 0.05)'
            }}
          >
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem'}}>
              <label style={{color: '#000000', fontWeight: 600}}>Форма {index + 1}</label>
              {foundationForms.length > 1 && (
                <button
                  onClick={() => removeFoundationForm(index)}
                  style={{
                    padding: '0.4rem 0.8rem',
                    background: '#e74c3c',
                    color: 'white',
                    border: 'none',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '0.85rem'
                  }}
                >
                  Видалити
                </button>
              )}
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
              <InputGroup>
                <label htmlFor={`foundationLength-${index}`}>Довжина фундаменту (м):</label>
                <input
                  id={`foundationLength-${index}`}
                  type="number"
                  min="0"
                  step="0.1"
                  placeholder="Введіть довжину"
                  value={form.length}
                  onChange={(e) => updateFoundationForm(index, 'length', e.target.value)}
                />
              </InputGroup>
              <InputGroup>
                <label htmlFor={`foundationWidth-${index}`}>Ширина фундаменту (м):</label>
                <input
                  id={`foundationWidth-${index}`}
                  type="number"
                  min="0"
                  step="0.05"
                  placeholder="Введіть ширину"
                  value={form.width}
                  onChange={(e) => updateFoundationForm(index, 'width', e.target.value)}
                />
              </InputGroup>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem'}}>
              <InputGroup>
                <label htmlFor={`longitudinalReinforcement-${index}`}>Повздовжне армування (мм):</label>
                <select
                  id={`longitudinalReinforcement-${index}`}
                  value={form.longitudinalReinforcement}
                  onChange={(e) => updateFoundationForm(index, 'longitudinalReinforcement', e.target.value)}
                >
                  <option value="">Виберіть діаметр</option>
                  {[3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 32].map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </InputGroup>
              <InputGroup>
                <label htmlFor={`transverseReinforcement-${index}`}>Поперечне армування (мм):</label>
                <select
                  id={`transverseReinforcement-${index}`}
                  value={form.transverseReinforcement}
                  onChange={(e) => updateFoundationForm(index, 'transverseReinforcement', e.target.value)}
                >
                  <option value="">Виберіть діаметр</option>
                  {[3, 4, 5, 6, 8, 10, 12, 14, 16, 18, 20, 22, 25, 28, 32].map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </InputGroup>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem'}}>
              <InputGroup>
                <label htmlFor={`longitudinalStep-${index}`}>Крок повздовжної арматури (м):</label>
                <input
                  id={`longitudinalStep-${index}`}
                  type="number"
                  min="0"
                  step="0.05"
                  placeholder="Введіть крок"
                  value={form.longitudinalStep}
                  onChange={(e) => updateFoundationForm(index, 'longitudinalStep', e.target.value)}
                />
              </InputGroup>
              <InputGroup>
                <label htmlFor={`transverseStep-${index}`}>Крок поперечної арматури (м):</label>
                <input
                  id={`transverseStep-${index}`}
                  type="number"
                  min="0"
                  step="0.05"
                  placeholder="Введіть крок"
                  value={form.transverseStep}
                  onChange={(e) => updateFoundationForm(index, 'transverseStep', e.target.value)}
                />
              </InputGroup>
            </div>
            {form.length && form.width && (
              <div style={{marginTop: '0.5rem', color: '#000000', fontWeight: 500}}>
                Площа: {(parseFloat(form.length) * parseFloat(form.width)).toFixed(2)} м²
              </div>
            )}
          </div>
        ))}
        <button
          onClick={addFoundationForm}
          style={{
            padding: '0.75rem 1.5rem',
            background: '#667eea',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: '500',
            transition: 'background 0.3s ease'
          }}
          onMouseOver={(e) => (e.currentTarget.style.background = '#764ba2')}
          onMouseOut={(e) => (e.currentTarget.style.background = '#667eea')}
        >
          + Додати ще
        </button>
      </div>

      {buildingLength && foundationDepth && (
        <div className="calculation-result">
          <strong>Площа фундаменту: {(parseFloat(buildingLength) * parseFloat(foundationDepth)).toFixed(2)} м²</strong>
          {foundationAboveGround && (
            <div style={{marginTop: '0.5rem', fontWeight: 500}}>
              <div>Глибина закладання: {parseFloat(foundationDepth).toFixed(2)} м</div>
              <div>Висота над грунтом: {parseFloat(foundationAboveGround).toFixed(2)} м</div>
              <div style={{marginTop: '0.5rem', fontWeight: 600, color: 'white'}}>
                Загальна висота фундаменту: {(parseFloat(foundationDepth) + parseFloat(foundationAboveGround)).toFixed(2)} м
              </div>
              <div style={{marginTop: '0.5rem', fontWeight: 600, color: 'white'}}>
                Загальна довжина фундаментної стрічки: {foundationForms.reduce((sum, form) => sum + (parseFloat(form.length) || 0), 0).toFixed(2)} м
              </div>
              {(() => {
                const totalHeight = parseFloat(foundationDepth) + parseFloat(foundationAboveGround)
                const totalRibbonLength = foundationForms.reduce((sum, form) => sum + (parseFloat(form.length) || 0), 0)
                const concreteVolume = foundationForms.reduce((sum, form) => {
                  const length = parseFloat(form.length) || 0
                  const width = parseFloat(form.width) || 0
                  return sum + (length * width * totalHeight)
                }, 0)
                const formworkArea = 2 * totalHeight * totalRibbonLength
                const formulaParts = foundationForms
                  .filter(form => (parseFloat(form.length) || 0) > 0 && (parseFloat(form.width) || 0) > 0)
                  .map(form => {
                    const length = parseFloat(form.length) || 0
                    const width = parseFloat(form.width) || 0
                    return `${length.toFixed(2)} × ${width.toFixed(2)} × ${totalHeight.toFixed(2)}`
                  })
                  .join(' + ')
                const concretePricePerM3 = 3200
                const totalConcreteCost = concreteVolume * concretePricePerM3
                const formworkRentalPricePerM2 = 140
                const formworkRentalCost = formworkArea * formworkRentalPricePerM2

                // Розрахунок маси арматури
                let totalRebarMass = 0
                const rebarMassByDiameter: Record<number, number> = {}
                foundationForms.forEach(form => {
                  const formLength = parseFloat(form.length) || 0
                  const formWidth = parseFloat(form.width) || 0
                  const longitudinalDiam = parseInt(form.longitudinalReinforcement) || 0
                  const transverseDiam = parseInt(form.transverseReinforcement) || 0
                  const longitudinalStep = parseFloat(form.longitudinalStep) || 0
                  const transverseStep = parseFloat(form.transverseStep) || 0

                  // Повздовжна арматура
                  if (longitudinalDiam > 0 && longitudinalStep > 0) {
                    const longitudinalCount = Math.floor((formWidth - 0.01) / longitudinalStep)
                    const longitudinalTotalLength = longitudinalCount * formLength
                    const longitudinalMassPerM = rebarMassTable[longitudinalDiam] || 0
                    const longitudinalMass = longitudinalTotalLength * longitudinalMassPerM
                    rebarMassByDiameter[longitudinalDiam] = (rebarMassByDiameter[longitudinalDiam] || 0) + longitudinalMass
                    totalRebarMass += longitudinalMass
                  }

                  // Поперечна арматура
                  if (transverseDiam > 0 && transverseStep > 0) {
                    const transverseCount = Math.floor((formLength - 0.01) / transverseStep)
                    const transverseTotalLength = transverseCount * formWidth
                    const transverseMassPerM = rebarMassTable[transverseDiam] || 0
                    const transverseMass = transverseTotalLength * transverseMassPerM
                    rebarMassByDiameter[transverseDiam] = (rebarMassByDiameter[transverseDiam] || 0) + transverseMass
                    totalRebarMass += transverseMass
                  }
                })

                const rebarPricePerKg = 36
                const totalRebarCost = totalRebarMass * rebarPricePerKg

                return (
                  <>
                    <div style={{marginTop: '0.5rem', fontWeight: 600, color: 'white', fontSize: '0.9rem'}}>
                      Формула: ({formulaParts}) = {concreteVolume.toFixed(3)} м³
                    </div>
                    <div style={{marginTop: '0.3rem', fontWeight: 600, color: 'white'}}>
                      Обʼєм необхідного бетону: {concreteVolume.toFixed(3)} м³
                    </div>
                    <div style={{marginTop: '0.3rem', fontWeight: 600, color: 'white'}}>
                      Вартість бетону: {concreteVolume.toFixed(3)} м³ × {concretePricePerM3} грн/м³ = {totalConcreteCost.toFixed(2)} грн
                    </div>
                    <div style={{marginTop: '0.3rem', fontWeight: 600, color: 'white'}}>
                      Необхідна кількість опалубки: 2 × {totalHeight.toFixed(2)} × {totalRibbonLength.toFixed(2)} = {formworkArea.toFixed(2)} м²
                    </div>
                    <div style={{marginTop: '0.3rem', fontWeight: 600, color: 'white'}}>
                      Вартість оренди опалубки: {formworkArea.toFixed(2)} м² × {formworkRentalPricePerM2} грн/м² = {formworkRentalCost.toFixed(2)} грн
                    </div>
                    {totalRebarMass > 0 && (
                      <div style={{marginTop: '0.3rem', fontWeight: 600, color: 'white'}}>
                        Вартість арматури: {totalRebarMass.toFixed(2)} кг × {rebarPricePerKg} грн/кг = {totalRebarCost.toFixed(2)} грн
                      </div>
                    )}
                    {totalRebarMass > 0 && (
                      <>
                        <div style={{marginTop: '0.5rem', fontWeight: 600, color: 'white'}}>
                          Загальна маса арматури: {totalRebarMass.toFixed(2)} кг
                        </div>
                        <div style={{marginTop: '0.5rem', fontSize: '0.9rem', color: 'white'}}>
                          Маса по діаметрах:
                          {Object.keys(rebarMassByDiameter).sort((a, b) => parseInt(a) - parseInt(b)).map(diam => (
                            <div key={diam} style={{marginLeft: '1rem', marginTop: '0.2rem'}}>
                              Ø{diam} мм: {rebarMassByDiameter[parseInt(diam)].toFixed(2)} кг
                            </div>
                          ))}
                        </div>
                      </>
                    )}
                    {(() => {
                      const totalMaterialsCost = totalConcreteCost + formworkRentalCost + (totalRebarMass * rebarPricePerKg)
                      return (
                        <div style={{marginTop: '0.5rem', fontWeight: 600, color: 'white', fontSize: '1rem'}}>
                          Загальна вартість матеріалів: {totalMaterialsCost.toFixed(2)} грн
                        </div>
                      )
                    })()}
                  </>
                )
              })()}
            </div>
          )}
        </div>
      )}

      <div style={{marginTop: '2rem', marginBottom: '1rem'}}>
        <h3 style={{color: '#000000', marginBottom: '1rem'}}>Механізація</h3>
        <div style={{padding: '1rem', marginBottom: '1rem', border: '1px solid #444', borderRadius: '6px', background: 'rgba(102, 126, 234, 0.05)'}}>
          <h4 style={{color: '#000000', marginBottom: '1rem'}}>Розрахунок необхідних характеристик крану</h4>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
            <InputGroup>
              <label htmlFor="bucketWeight">Вага найбільшого вантажу (т):</label>
              <input
                id="bucketWeight"
                type="number"
                min="0"
                step="0.1"
                placeholder="Введіть вагу вантажу"
                value={bucketWeight}
                onChange={(e) => setBucketWeight(e.target.value)}
              />
            </InputGroup>
            <InputGroup>
              <label htmlFor="slingGearWeight">Вага стропувального приладдя (т):</label>
              <input
                id="slingGearWeight"
                type="number"
                min="0"
                step="0.01"
                placeholder="Введіть вагу приладдя"
                value={slingGearWeight}
                onChange={(e) => setSlingGearWeight(e.target.value)}
              />
            </InputGroup>
          </div>
          {bucketWeight && slingGearWeight && (
            <div style={{marginTop: '1rem', fontWeight: 600, color: '#000000', fontSize: '1rem'}}>
              Вантажопідйомність крану: {(parseFloat(bucketWeight) + parseFloat(slingGearWeight)).toFixed(2)} т
            </div>
          )}
        </div>

        <div style={{padding: '1rem', marginBottom: '1rem', border: '1px solid #444', borderRadius: '6px', background: 'rgba(102, 126, 234, 0.05)'}}>
          <h4 style={{color: '#000000', marginBottom: '1rem'}}>Розрахунок висоти підйому крюка</h4>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
            <InputGroup>
              <label htmlFor="heightReserve">Запас по висоті (м):</label>
              <input
                id="heightReserve"
                type="number"
                min="0"
                step="0.1"
                placeholder="Введіть запас"
                value={heightReserve}
                onChange={(e) => setHeightReserve(e.target.value)}
              />
            </InputGroup>
            <InputGroup>
              <label htmlFor="elementHeight">Висота елементу в монтажному положенні (м):</label>
              <input
                id="elementHeight"
                type="number"
                min="0"
                step="0.1"
                placeholder="Введіть висоту"
                value={elementHeight}
                onChange={(e) => setElementHeight(e.target.value)}
              />
            </InputGroup>
            <InputGroup>
              <label htmlFor="slingHeight">Висота стропування (м):</label>
              <input
                id="slingHeight"
                type="number"
                min="0"
                step="0.1"
                placeholder="Введіть висоту стропування"
                value={slingHeight}
                onChange={(e) => setSlingHeight(e.target.value)}
              />
            </InputGroup>
          </div>
          {foundationAboveGround && heightReserve && elementHeight && slingHeight && (
            <div style={{marginTop: '1rem', fontWeight: 600, color: '#000000', fontSize: '1rem'}}>
              <div style={{marginBottom: '0.5rem'}}>
                Висота: {parseFloat(foundationAboveGround).toFixed(2)} + {parseFloat(heightReserve).toFixed(2)} + {parseFloat(elementHeight).toFixed(2)} + {parseFloat(slingHeight).toFixed(2)} = {(parseFloat(foundationAboveGround) + parseFloat(heightReserve) + parseFloat(elementHeight) + parseFloat(slingHeight)).toFixed(2)} м
              </div>
            </div>
          )}
        </div>

        <div style={{padding: '1rem', marginBottom: '1rem', border: '1px solid #444', borderRadius: '6px', background: 'rgba(102, 126, 234, 0.05)'}}>
          <h4 style={{color: '#000000', marginBottom: '1rem'}}>Розрахунок виліту стріли крану</h4>
          <div style={{display: 'grid', gridTemplateColumns: '1fr', gap: '1rem'}}>
            <InputGroup>
              <label htmlFor="structureDistance">Відстань між осями від найближчої до найбільш віддаленої конструкції (м):</label>
              <input
                id="structureDistance"
                type="number"
                min="0"
                step="0.1"
                placeholder="Введіть відстань"
                value={structureDistance}
                onChange={(e) => setStructureDistance(e.target.value)}
              />
            </InputGroup>
          </div>
          {structureDistance && foundationWidth && foundationSetback && (
            <div style={{marginTop: '1rem', fontWeight: 600, color: '#000000', fontSize: '1rem'}}>
              <div style={{marginBottom: '0.5rem', fontSize: '0.9rem', color: '#333'}}>
                Розрахунок:
              </div>
              <div style={{marginBottom: '0.5rem', fontSize: '0.9rem', color: '#333', marginLeft: '1rem'}}>
                Половина колії крану: 2 м
              </div>
              <div style={{marginBottom: '0.5rem', fontSize: '0.9rem', color: '#333', marginLeft: '1rem'}}>
                Відстань від нижньої кромки котловану: 3 м
              </div>
              <div style={{marginBottom: '0.5rem', fontSize: '0.9rem', color: '#333', marginLeft: '1rem'}}>
                Відступ від краю фундаменту: {parseFloat(foundationSetback).toFixed(2)} м
              </div>
              <div style={{marginBottom: '0.5rem', fontSize: '0.9rem', color: '#333', marginLeft: '1rem'}}>
                1/2 ширини фундаменту: {(parseFloat(foundationWidth) / 2).toFixed(2)} м
              </div>
              <div style={{marginBottom: '0.5rem', fontSize: '0.9rem', color: '#333', marginLeft: '1rem'}}>
                Відстань між конструкціями: {parseFloat(structureDistance).toFixed(2)} м
              </div>
              <div style={{marginTop: '0.5rem', fontWeight: 600, color: '#000000'}}>
                Виліт стріли: 2 + 3 + {parseFloat(foundationSetback).toFixed(2)} + {(parseFloat(foundationWidth) / 2).toFixed(2)} + {parseFloat(structureDistance).toFixed(2)} = {(2 + 3 + parseFloat(foundationSetback) + parseFloat(foundationWidth) / 2 + parseFloat(structureDistance)).toFixed(2)} м
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ConcreteTab


