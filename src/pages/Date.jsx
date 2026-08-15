import React from 'react'

function DateStep({ startDate, endDate, onChange }) {
  return (
    <div className="d-flex flex-column justify-content-center h-100">
      <h2 className="step-title-magic mb-4">Step 5. Reading Timeline</h2>
      
      <div className="mb-4">
        <label className="step-label-magic mb-2">Start Date:</label>
        <input 
          type="date"
          className="form-control magic-input"
          value={startDate}
          onChange={(e) => onChange('startDate', e.target.value)}
        />
      </div>

      <div>
        <label className="step-label-magic mb-2">End Date:</label>
        <input 
          type="date"
          className="form-control magic-input"
          value={endDate}
          onChange={(e) => onChange('endDate', e.target.value)}
        />
      </div>
    </div>
  )
}

export default DateStep