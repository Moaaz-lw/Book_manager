import React from 'react'

function Categore({ value, onChange }) {
  return (
    <div className="d-flex flex-column justify-content-center h-100">
      <h2 className="step-title-magic mb-4">Step 4. Category</h2>
      <label className="step-label-magic mb-3">What is the genre of this book?</label>
      <input 
        type="text"
        className="form-control magic-input"
        placeholder="e.g. Philosophy, Novel, History..."
        value={value}
        onChange={(e) => onChange('category', e.target.value)}
      />
    </div>
  )
}

export default Categore