import { useState, useEffect } from 'react'
import axios from 'axios'

function Home({ user, setUser }) {
  const [videos, setVideos] = useState([])
  const [url, setUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    axios.get('/api/videos').then(res => setVideos(res.data))
  }, [])

  const handleAdd = async () => {
    if (!url) return
    setLoading(true)
    setError('')
    try {
      const res = await axios.post('/api/videos', { url })
      setVideos([res.data, ...videos])
      setUrl('')
    } catch {
      setError('Invalid URL or could not fetch video info.')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    await axios.delete(`/api/videos/${id}`)
    setVideos(videos.filter(v => v._id !== id))
  }

  const handleLogout = async () => {
    await axios.post('/api/auth/logout')
    setUser(null)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleAdd()
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f1a' }}>
      {/* Navbar */}
      <nav style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '16px 32px',
        borderBottom: '1px solid #1e1e32',
        position: 'sticky',
        top: 0,
        background: 'rgba(15,15,26,0.9)',
        backdropFilter: 'blur(12px)',
        zIndex: 100,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
            <rect width="40" height="40" rx="8" fill="#ff0033"/>
            <polygon points="16,12 30,20 16,28" fill="white"/>
          </svg>
          <span style={{ fontWeight: '700', fontSize: '18px', letterSpacing: '-0.3px' }}>Watch Later</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <img
            src={user.avatar}
            alt={user.name}
            style={{ width: '32px', height: '32px', borderRadius: '50%', border: '2px solid #2a2a45' }}
          />
          <span style={{ color: '#aaa', fontSize: '14px' }}>{user.name}</span>
          <button
            onClick={handleLogout}
            style={{
              background: 'transparent',
              border: '1px solid #2a2a45',
              color: '#aaa',
              borderRadius: '6px',
              padding: '6px 14px',
              fontSize: '13px',
              cursor: 'pointer',
              transition: 'all 0.2s',
            }}
            onMouseOver={e => { e.currentTarget.style.borderColor = '#ff0033'; e.currentTarget.style.color = '#ff0033' }}
            onMouseOut={e => { e.currentTarget.style.borderColor = '#2a2a45'; e.currentTarget.style.color = '#aaa' }}
          >
            Sign out
          </button>
        </div>
      </nav>

      {/* Main content */}
      <main style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>

        {/* Add URL bar */}
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ fontSize: '22px', fontWeight: '600', marginBottom: '16px' }}>
            Add a video
          </h2>
          <div style={{ display: 'flex', gap: '10px' }}>
            <input
              type="text"
              placeholder="Paste a YouTube URL..."
              value={url}
              onChange={e => setUrl(e.target.value)}
              onKeyDown={handleKeyDown}
              style={{
                flex: 1,
                padding: '12px 16px',
                background: '#1a1a2e',
                border: '1px solid #2a2a45',
                borderRadius: '8px',
                color: '#e8e8f0',
                fontSize: '15px',
                outline: 'none',
                transition: 'border-color 0.2s',
              }}
              onFocus={e => e.target.style.borderColor = '#ff0033'}
              onBlur={e => e.target.style.borderColor = '#2a2a45'}
            />
            <button
              onClick={handleAdd}
              disabled={loading}
              style={{
                padding: '12px 24px',
                background: loading ? '#555' : '#ff0033',
                color: '#fff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '15px',
                fontWeight: '600',
                cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background 0.2s',
                whiteSpace: 'nowrap',
              }}
              onMouseOver={e => { if (!loading) e.currentTarget.style.background = '#cc0029' }}
              onMouseOut={e => { if (!loading) e.currentTarget.style.background = '#ff0033' }}
            >
              {loading ? 'Adding...' : '+ Save video'}
            </button>
          </div>
          {error && (
            <p style={{ color: '#ff6b6b', fontSize: '13px', marginTop: '8px' }}>{error}</p>
          )}
        </div>

        {/* Video grid */}
        <div>
          <h2 style={{ fontSize: '22px', fontWeight: '600', marginBottom: '20px' }}>
            Your videos
            <span style={{ color: '#555', fontSize: '15px', fontWeight: '400', marginLeft: '10px' }}>
              {videos.length} saved
            </span>
          </h2>

          {videos.length === 0 ? (
            <div style={{
              textAlign: 'center',
              padding: '80px 20px',
              color: '#444',
            }}>
              <svg width="48" height="48" viewBox="0 0 40 40" fill="none" style={{ marginBottom: '16px', opacity: 0.4 }}>
                <rect width="40" height="40" rx="8" fill="#ff0033"/>
                <polygon points="16,12 30,20 16,28" fill="white"/>
              </svg>
              <p style={{ fontSize: '16px', color: '#555' }}>No videos saved yet.</p>
              <p style={{ fontSize: '14px', color: '#444', marginTop: '6px' }}>Paste a YouTube link above to get started.</p>
            </div>
          ) : (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
              gap: '20px',
            }}>
              {videos.map(video => (
                <VideoCard key={video._id} video={video} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

function VideoCard({ video, onDelete }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#1a1a2e',
        borderRadius: '10px',
        overflow: 'hidden',
        border: `1px solid ${hovered ? '#ff0033' : '#1e1e32'}`,
        boxShadow: hovered ? '0 0 20px rgba(255,0,51,0.15)' : 'none',
        transition: 'all 0.25s ease',
        transform: hovered ? 'translateY(-3px)' : 'none',
      }}
    >
      {/* Thumbnail */}
      <a href={video.url} target="_blank" rel="noreferrer" style={{ display: 'block', position: 'relative' }}>
        <img
          src={video.thumbnail}
          alt={video.title}
          style={{ width: '100%', aspectRatio: '16/9', objectFit: 'cover', display: 'block' }}
        />
        {/* Play overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'rgba(0,0,0,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: hovered ? 1 : 0,
          transition: 'opacity 0.25s',
        }}>
          <div style={{
            width: '52px',
            height: '52px',
            background: '#ff0033',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <polygon points="5,3 19,12 5,21"/>
            </svg>
          </div>
        </div>
      </a>

      {/* Info */}
      <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
        <p style={{
          fontSize: '14px',
          fontWeight: '500',
          lineHeight: '1.4',
          color: '#e8e8f0',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {video.title}
        </p>
        <button
          onClick={() => onDelete(video._id)}
          title="Remove"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#444',
            cursor: 'pointer',
            fontSize: '18px',
            lineHeight: 1,
            padding: '2px',
            flexShrink: 0,
            transition: 'color 0.2s',
          }}
          onMouseOver={e => e.currentTarget.style.color = '#ff0033'}
          onMouseOut={e => e.currentTarget.style.color = '#444'}
        >
          ✕
        </button>
      </div>
    </div>
  )
}

export default Home