import React from 'react'

function Author({ value, onChange }) {
  return (
    <div className="d-flex flex-column justify-content-center h-100">
      <h2 className="step-title-magic mb-4">Step 2. Author Name</h2>
      <label className="step-label-magic mb-3">Who wrote this masterpiece?</label>
      <input 
        type="text"
        className="form-control magic-input"
        placeholder="e.g. Paulo Coelho..."
        value={value}
        onChange={(e) => onChange('author', e.target.value)}
      />
    </div>
  )
}

export default Author