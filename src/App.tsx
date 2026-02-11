import { useMemo, useState } from 'react'
import './App.css'

type FuelType = 'petrol' | 'diesel' | 'custom'

const FUEL_PRICES: Record<Exclude<FuelType, 'custom'>, number> = {
  petrol: 106.25,
  diesel: 92.72,
}

const ROUNDING_OPTIONS = [
  { label: 'Round to Rs 1', value: 1 },
  { label: 'Round to Rs 10', value: 10 },
  { label: 'Round to Rs 100', value: 100 },
]

function roundTo(value: number, unit: number): number {
  if (!Number.isFinite(value)) {
    return 0
  }

  return Math.round(value / unit) * unit
}

function safeNumber(value: string): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

function App() {
  const [distance, setDistance] = useState('120')
  const [mileage, setMileage] = useState('40')
  const [people, setPeople] = useState('3')
  const [fuelType, setFuelType] = useState<FuelType>('petrol')
  const [customPrice, setCustomPrice] = useState('100')
  const [includeOwner, setIncludeOwner] = useState(true)
  const [roundingUnit, setRoundingUnit] = useState(1)

  const selectedFuelPrice = useMemo(() => {
    if (fuelType === 'custom') {
      return Math.max(0, safeNumber(customPrice))
    }

    return FUEL_PRICES[fuelType]
  }, [customPrice, fuelType])

  const calculations = useMemo(() => {
    const tripDistance = Math.max(0, safeNumber(distance))
    const vehicleMileage = Math.max(0.0001, safeNumber(mileage))
    const totalPeople = Math.max(1, Math.floor(safeNumber(people)))

    const fuelRequired = tripDistance / vehicleMileage
    const totalFuelCost = fuelRequired * selectedFuelPrice

    const splitCount = includeOwner ? totalPeople : Math.max(1, totalPeople - 1)
    const costPerPerson = totalFuelCost / splitCount

    return {
      fuelRequired,
      totalFuelCost,
      costPerPerson,
      splitCount,
      totalPeople,
    }
  }, [distance, mileage, people, selectedFuelPrice, includeOwner])

  const roundedPerPerson = roundTo(calculations.costPerPerson, roundingUnit)

  return (
    <main className="app-shell">
      <section className="info-column" aria-label="How it works">
        <p className="eyebrow">FuelMate</p>
        <h1>Trip Fuel Split Calculator</h1>
        <p className="tagline">Split fuel fairly</p>

        <div className="divider" />

        <h2>How it works</h2>

        <ol className="steps" aria-label="steps">
          <li>
            <span className="step-id">01</span>
            <div>
              <h3>Enter trip details</h3>
              <p>Distance, mileage, fuel price and total people.</p>
            </div>
          </li>
          <li>
            <span className="step-id">02</span>
            <div>
              <h3>Set split rules</h3>
              <p>Choose whether the vehicle owner joins the split.</p>
            </div>
          </li>
          <li>
            <span className="step-id">03</span>
            <div>
              <h3>Share final amount</h3>
              <p>Show exact cost, fuel used, and per-person payment.</p>
            </div>
          </li>
        </ol>
      </section>

      <section className="calculator-card" aria-label="Trip calculator">
        <p className="section-label">Trip Details</p>

        <div className="field-grid">
          <label>
            Distance (km)
            <input
              type="number"
              min="0"
              step="0.1"
              value={distance}
              onChange={(event) => setDistance(event.target.value)}
              inputMode="decimal"
            />
          </label>

          <label>
            Mileage (km/l)
            <input
              type="number"
              min="0"
              step="0.1"
              value={mileage}
              onChange={(event) => setMileage(event.target.value)}
              inputMode="decimal"
            />
          </label>
        </div>

        <div className="field-grid">
          <fieldset className="fuel-selector">
            <legend>Fuel Price</legend>
            <div className="pill-group" role="radiogroup" aria-label="Fuel type">
              <button
                type="button"
                className={fuelType === 'petrol' ? 'active' : ''}
                onClick={() => setFuelType('petrol')}
              >
                Petrol<br />Rs {FUEL_PRICES.petrol.toFixed(2)}
              </button>
              <button
                type="button"
                className={fuelType === 'diesel' ? 'active' : ''}
                onClick={() => setFuelType('diesel')}
              >
                Diesel<br />Rs {FUEL_PRICES.diesel.toFixed(2)}
              </button>
              <button
                type="button"
                className={fuelType === 'custom' ? 'active' : ''}
                onClick={() => setFuelType('custom')}
              >
                Custom
              </button>
            </div>
            {fuelType === 'custom' ? (
              <input
                className="custom-fuel"
                type="number"
                min="0"
                step="0.01"
                value={customPrice}
                onChange={(event) => setCustomPrice(event.target.value)}
                inputMode="decimal"
                aria-label="Custom fuel price"
              />
            ) : null}
          </fieldset>

          <label>
            People in vehicle
            <input
              type="number"
              min="1"
              step="1"
              value={people}
              onChange={(event) => setPeople(event.target.value)}
              inputMode="numeric"
            />
          </label>
        </div>

        <div className="config-row">
          <label className="toggle">
            <input
              type="checkbox"
              checked={includeOwner}
              onChange={(event) => setIncludeOwner(event.target.checked)}
            />
            <span>Include owner</span>
          </label>

          <label>
            <span className="sr-only">Rounding unit</span>
            <select
              value={roundingUnit}
              onChange={(event) => setRoundingUnit(Number(event.target.value))}
            >
              {ROUNDING_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="results" aria-live="polite">
          <article>
            <p>Fuel required</p>
            <strong>{calculations.fuelRequired.toFixed(2)} L</strong>
          </article>
          <article>
            <p>Total fuel cost</p>
            <strong>Rs {calculations.totalFuelCost.toFixed(2)}</strong>
          </article>
          <article>
            <p>Cost per person</p>
            <strong>Rs {roundedPerPerson.toFixed(2)}</strong>
          </article>
        </div>

        {!includeOwner ? (
          <p className="owner-note">
            Vehicle owner pays Rs 0. Owner excluded from split ({calculations.splitCount} passenger
            {calculations.splitCount === 1 ? '' : 's'} sharing).
          </p>
        ) : (
          <p className="owner-note">Owner included with {calculations.totalPeople} participant(s).</p>
        )}
      </section>
    </main>
  )
}

export default App
