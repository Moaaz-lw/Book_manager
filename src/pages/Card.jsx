import React, { useState } from 'react'

function Card({ item, onDelete, onEdit }) {
  const [isFinished, setIsFinished] = useState(false)
  const [isSpinning, setIsSpinning] = useState(false)

  const handleFinish = () => {
    setIsSpinning(true)
    setTimeout(() => {
      setIsSpinning(false)
      setIsFinished(true)
    }, 900) // مطابقة لوقت الأنيماشن 0.9 ثانية
  }

  return (
    <div 
      className={`ancient-card mb-4 ${isSpinning ? 'card-spin-magic' : ''} ${isFinished ? 'ancient-card-locked' : ''}`}
    >
      <div className="d-flex justify-content-between align-items-start">
        <div>
          <h3 className="ancient-card-title">{item.title}</h3>
          <p className="ancient-card-text mb-1">
            <strong>Author:</strong> {item.author || 'Unknown'} | <strong>Genre:</strong> {item.category || 'General'}
          </p>
          <p className="ancient-card-text mb-1">
            <strong>Language:</strong> {item.language} | <strong>Pages:</strong> {item.pagesRead || 'N/A'}
          </p>
          {(item.startDate || item.endDate) && (
            <p className="ancient-card-text mb-1">
              <strong>Timeline:</strong> {item.startDate} &rarr; {item.endDate}
            </p>
          )}
          {item.notes && (
            <p className="ancient-card-text mt-2 italic" style={{ fontStyle: 'italic', color: '#5c4028' }}>
              "{item.notes}"
            </p>
          )}
        </div>

        <div className="text-end">
          <span className="fs-5 d-block mb-3">
            {'⭐'.repeat(Number(item.rating) || 5)}
          </span>

          {/* Buttons hidden when finished */}
          {!isFinished && (
            <div className="d-flex gap-2 justify-content-end">
              <button 
                onClick={handleFinish} 
                className="btn btn-sm btn-outline-warning text-dark fw-bold"
                style={{ backgroundColor: 'var(--ancient-gold)' }}
                title="Finish and Seal Manuscript"
              >
                Finish ✦
              </button>
              <button 
                onClick={() => onEdit(item)} 
                className="btn btn-sm btn-outline-dark fw-bold"
              >
                Edit
              </button>
              <button 
                onClick={() => onDelete(item.id)} 
                className="btn btn-sm btn-outline-danger fw-bold"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Card