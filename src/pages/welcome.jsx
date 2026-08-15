import React from 'react'

function WelcomePage({ onStart, isOpened }) {
  return (
    <div className={`cover-page ${isOpened ? 'opened' : ''}`}>
      <div className="cover-border text-center">
        <h1 className="cover-title fw-bold mb-1 playwrite-de-sas-guides-regular">MZED</h1>
        
        <p className="cover-author mb-4">
          Author: <span style={{ color: 'var(--ancient-gold)', fontWeight: 'bold' }}>Moaaz Emad</span>
        </p>

        <button 
          type="button" 
          onClick={onStart}
          className="btn text-dark fw-bold px-5 py-3 fs-5 mt-3 rounded-pill shadow-lg"
          style={{ 
            backgroundColor: 'var(--ancient-gold)', 
            boxShadow: '0 0 25px rgba(212, 175, 55, 0.6)' 
          }}
        >
          Open Manuscript 📜
        </button>
      </div>
    </div>
  )
}

export default WelcomePage