import { useState } from 'react'
import { site } from '../../shared/links'
import { Dropdown } from '../../shared/ui/Fields'
import { RangeField } from '../../shared/ui/RangeField'

const money = (value: number) => 'R' + Math.round(value).toLocaleString('en-US')
const periods = [
  { value: 'year', label: '/year' },
  { value: 'month', label: '/mo' },
]

export function Calculator() {
  const [price, setPrice] = useState(2500)
  const [leads, setLeads] = useState(30)
  const [rate, setRate] = useState(15)
  const [period, setPeriod] = useState('year')
  const customers = (leads * rate) / 100
  const monthly = customers * price
  const annual = period === 'year'

  return (
    <div className="calculator">
      <div className="kicker">Free tool</div>
      <h2>
        How much revenue are
        <br /> missed leads costing you?
      </h2>
      <p>
        Adjust these three figures to see what a month of qualified enquiries could mean for your
        business.
      </p>
      <RangeField
        label="What’s a new customer worth to you?"
        min={250}
        max={20000}
        step={250}
        value={price}
        format={money}
        onChange={setPrice}
        openEnd
      />
      <RangeField
        label="How many qualified leads a month?"
        min={5}
        max={100}
        value={leads}
        onChange={setLeads}
      />
      <RangeField
        label="What share of those do you close?"
        min={1}
        max={50}
        value={rate}
        format={(v) => v + '%'}
        onChange={setRate}
      />
      <div className="result">
        <output aria-live="polite">{money(monthly * (annual ? 12 : 1))}</output>
        <Dropdown
          label="Reporting period"
          value={period}
          options={periods}
          onChange={(e) => setPeriod(e.target.value)}
        />
      </div>
      <p>in revenue at the numbers you entered</p>
      <div className="breakdown">
        <b>{money(monthly * (annual ? 1 : 12))}</b>/{annual ? 'mo' : 'year'} ·{' '}
        <b>{Number(customers.toFixed(2))}</b> new customers/mo
      </div>
      <small>
        Customer value × leads × close rate gives you monthly revenue. This estimate uses your
        inputs and doesn’t predict campaign results. If you’re unsure of your close rate, start by{' '}
        <a href={site + '/blog/conversion-tracking-for-lead-generation'}>counting your enquiries</a>
        .
      </small>
      <a className="calc-link" href={site + '/contact'}>
        Talk through your numbers →
      </a>
    </div>
  )
}
