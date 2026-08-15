import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react'
import './App.css'
import Hero from './components/Hero'

import WelcomePage from './pages/welcome'
import BookTitle from './pages/BookTitle'
import Author from './pages/Author'
import BookLan from './pages/BookLan'
import Categore from './pages/Categore'
import DateStep from './pages/Date'
import ReadedPages from './pages/ReadedPages'
import Card from './pages/Card'

function App() {
  const [isCoverOpened, setIsCoverOpened] = useState(false)
  const [step, setStep] = useState(1)
  const [tasks, setTasks] = useState([])
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    title: '', author: '', language: 'English', category: '',
    startDate: '', endDate: '', pagesRead: '', rating: '5', notes: ''
  })

  const updateField = (key, val) => {
    setForm(prev => ({ ...prev, [key]: val }))
  }

  const handleStart = () => setIsCoverOpened(true)
  const handleNext = () => setStep(prev => prev + 1)
  const handleBack = () => setStep(prev => Math.max(1, prev - 1))

  const handleSave = () => {
    if (!form.title.trim()) {
      alert('Please write the book title!')
      return
    }

    if (editingId) {
      setTasks(prev => prev.map(t => t.id === editingId ? { ...form, id: editingId } : t))
      setEditingId(null)
    } else {
      setTasks(prev => [{ ...form, id: Date.now() }, ...prev])
    }

    setForm({
      title: '', author: '', language: 'English', category: '',
      startDate: '', endDate: '', pagesRead: '', rating: '5', notes: ''
    })
    setStep(1)
    setIsCoverOpened(false)
  }

  const handleEdit = (task) => {
    setForm(task)
    setEditingId(task.id)
    setStep(1)
    setIsCoverOpened(true)
  }

  const handleDelete = (id) => {
    setTasks(prev => prev.filter(item => item.id !== id))
  }

  return (
    <div style={{ backgroundColor: '#0e0b08', minHeight: '100vh' }}>
      <Hero />

      <section className="py-5 text-white">
        <div className="container">
          
          <div className="book-wrapper mb-5">
            <div className="book-shelf">
              
              <WelcomePage isOpened={isCoverOpened} onStart={handleStart} />

              <div className={`book-leaf ${step === 1 && isCoverOpened ? 'active-page' : ''}`}>
                <BookTitle value={form.title} onChange={updateField} />
              </div>

              <div className={`book-leaf ${step === 2 ? 'active-page' : ''}`}>
                <Author value={form.author} onChange={updateField} />
              </div>

              <div className={`book-leaf ${step === 3 ? 'active-page' : ''}`}>
                <BookLan value={form.language} onChange={updateField} />
              </div>

              <div className={`book-leaf ${step === 4 ? 'active-page' : ''}`}>
                <Categore value={form.category} onChange={updateField} />
              </div>

              <div className={`book-leaf ${step === 5 ? 'active-page' : ''}`}>
                <DateStep startDate={form.startDate} endDate={form.endDate} onChange={updateField} />
              </div>

              <div className={`book-leaf ${step === 6 ? 'active-page' : ''}`}>
                <ReadedPages pages={form.pagesRead} rating={form.rating} notes={form.notes} onChange={updateField} />
              </div>

            </div>

            {/* Navigation Controls */}
            {isCoverOpened && (
              <div className="d-flex justify-content-between mt-4">
                <button 
                  type="button"
                  disabled={step === 1} 
                  onClick={handleBack} 
                  className="btn btn-outline-warning px-4"
                >
                  &larr; Back
                </button>

                {step < 6 ? (
                  <button type="button" onClick={handleNext} className="btn fw-bold px-4" style={{ backgroundColor: 'var(--ancient-gold)' }}>
                    Next &rarr;
                  </button>
                ) : (
                  <button type="button" onClick={handleSave} className="btn btn-success fw-bold px-5 shadow-lg">
                    {editingId ? 'Update Manuscript ✓' : 'Seal Manuscript ✦'}
                  </button>
                )}
              </div>
            )}
          </div>

          {tasks.length > 0 && (
            <div className="mx-auto" style={{ maxWidth: '800px' }}>
              <h3 className="mb-4 pb-2 border-bottom border-warning text-warning text-center">
                Saved Manuscripts ({tasks.length})
              </h3>
              {tasks.map(task => (
                <Card 
                  key={task.id} 
                  item={task} 
                  onDelete={handleDelete} 
                  onEdit={handleEdit} 
                />
              ))}
            </div>
          )}

        </div>
      </section>
    </div>
  )
}

export default App