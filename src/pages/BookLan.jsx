import React from 'react'

function BookLan({ value, onChange }) {
  return (
    <div className="d-flex flex-column justify-content-center h-100">
      <h2 className="step-title-magic mb-4">Step 3. Language</h2>
      <label className="step-label-magic mb-3">Select the manuscript language:</label>
      <select 
        className="form-select magic-select"
        value={value}
        onChange={(e) => onChange('language', e.target.value)}
      >
        <option value="English">English</option>
        <option value="Arabic">Arabic</option>
        <option value="French">French</option>
        <option value="Spanish">Spanish</option>
        <option value="Other">Other</option>
      </select>
    </div>
  )
}

export default BookLan