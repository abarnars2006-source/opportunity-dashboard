
import { useEffect, useState } from 'react'
import './App.css'

const opportunities = [
  { id: 1, title: 'Community Poster', category: 'Design', mode: 'Remote', days: 7, description: 'Create creative posters for a community awareness campaign.' },
  { id: 2, title: 'Library Cleanup', category: 'Data', mode: 'Campus', days: 14, description: 'Organize and manage library data and records.' },
  { id: 3, title: 'Club Website', category: 'Tech', mode: 'Remote', days: 21, description: 'Build a responsive website for a student club.' },
  { id: 4, title: 'Event Operations', category: 'Business', mode: 'Campus', days: 7, description: 'Help organize and coordinate college events.' },
  { id: 5, title: 'Accessibility Audit', category: 'Tech', mode: 'Remote', days: 10, description: 'Check website accessibility and suggest improvements.' },
  { id: 6, title: 'Newsletter', category: 'Design', mode: 'Remote', days: 7, description: 'Prepare an informative student newsletter.' },
]

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [saved, setSaved] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('savedOpportunities')) || []
    } catch {
      return []
    }
  })
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    localStorage.setItem('savedOpportunities', JSON.stringify(saved))
  }, [saved])

  const filtered = opportunities.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'All' || item.category === category
    return matchesSearch && matchesCategory
  })

  function toggleSave(id) {
    setSaved((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    )
  }

  return (
    <main className="dashboard">
      <header className="header">
        <h1>Opportunity Hub</h1>
        <p>Discover opportunities and grow your skills.</p>
      </header>

      <section className="controls" aria-label="Search and filter opportunities">
        <label htmlFor="search">Search opportunities</label>
        <input
          id="search"
          type="search"
          placeholder="Search opportunities..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <label htmlFor="category">Filter by category</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Design">Design</option>
          <option value="Data">Data</option>
          <option value="Tech">Tech</option>
          <option value="Business">Business</option>
        </select>
      </section>

      <section className="opportunities" aria-label="Opportunity listings">
        <div className="section-heading">
          <h2>Available Opportunities</h2>
          <p aria-live="polite">{filtered.length} opportunities found</p>
        </div>

        {filtered.length === 0 ? (
          <p className="empty">No opportunities found. Try another search.</p>
        ) : (
          <div className="card-grid">
            {filtered.map((item) => (
              <article className="card" key={item.id}>
                <span className="category">{item.category}</span>
                <h3>{item.title}</h3>
                <p>{item.mode} · {item.days} days</p>

                <div className="card-actions">
                  <button onClick={() => setSelected(item)}>
                    View Details
                  </button>
                  <button
                    className="save-button"
                    aria-label={`${saved.includes(item.id) ? 'Unsave' : 'Save'} ${item.title}`}
                    aria-pressed={saved.includes(item.id)}
                    onClick={() => toggleSave(item.id)}
                  >
                    {saved.includes(item.id) ? '♥ Saved' : '♡ Save'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
{selected && (
  <section className="detail" aria-label="Opportunity details">
    <h2>{selected.title}</h2>
    <p>{selected.description}</p>
    <p>Category: {selected.category}</p>
    <p>Mode: {selected.mode}</p>
    <p>Duration: {selected.days} days</p>
    <button onClick={() => setSelected(null)}>
      Close Details
    </button>
  </section>
)}
      <section className="saved-section">
        <h2>My Saved Opportunities ({saved.length})</h2>
        {saved.length === 0 ? (
          <p>No saved opportunities yet.</p>
        ) : (
          <ul>
            {opportunities
              .filter((item) => saved.includes(item.id))
              .map((item) => <li key={item.id}>{item.title}</li>)}
          </ul>
        )}
      </section>
    </main>
  )
}

export default App
