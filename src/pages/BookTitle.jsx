import React from 'react'

function BookTitle({ value, onChange }) {
  return (
    <div className="d-flex flex-column justify-content-center h-100">
      <h2 className="step-title-magic mb-4">Step 1. Book Title</h2>
      <label className="step-label-magic mb-3">What is the title of the manuscript?</label>
      <input 
        type="text"
        className="form-control magic-input"
        placeholder="e.g. The Alchemist..."
        value={value}
        onChange={(e) => onChange('title', e.target.value)}
        autoFocus
      />
    </div>
  )
}

export default BookTitle