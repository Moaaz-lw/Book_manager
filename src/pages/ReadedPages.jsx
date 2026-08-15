import React from 'react'

function ReadedPages({ pages, rating, notes, onChange }) {
  return (
    <div className="d-flex flex-column justify-content-center h-100">
      <h2 className="step-title-magic mb-3">Step 6. Final Details</h2>
      
      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="step-label-magic mb-1">Total Pages:</label>
          <input 
            type="number"
            className="form-control magic-input"
            placeholder="e.g. 350"
            value={pages}
            onChange={(e) => onChange('pagesRead', e.target.value)}
          />
        </div>

        <div className="col-md-6 mb-3">
          <label className="step-label-magic mb-1">Rating (1 to 5):</label>
          <select 
            className="form-select magic-select"
            value={rating}
            onChange={(e) => onChange('rating', e.target.value)}
          >
            <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
            <option value="4">⭐⭐⭐⭐ (4/5)</option>
            <option value="3">⭐⭐⭐ (3/5)</option>
            <option value="2">⭐⭐ (2/5)</option>
            <option value="1">⭐ (1/5)</option>
          </select>
        </div>
      </div>

      <div className="mt-2">
        <label className="step-label-magic mb-1">Personal Thoughts / Notes:</label>
        <textarea 
          rows="2"
          className="form-control magic-textarea"
          placeholder="Write your magical thoughts..."
          value={notes}
          onChange={(e) => onChange('notes', e.target.value)}
        ></textarea>
      </div>
    </div>
  )
}

export default ReadedPages