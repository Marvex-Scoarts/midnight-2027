
import { useEffect, useState } from 'react'
import confetti from 'canvas-confetti'
import './App.css'

function App() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  })

  const [name, setName] = useState('')
  const [wish, setWish] = useState('')
  const [savedWish, setSavedWish] = useState('')
  const [darkMode, setDarkMode] = useState(true)
  const [celebrating, setCelebrating] = useState(false)

  useEffect(() => {
    const targetDate = new Date('2027-01-01T00:00:00+01:00')
    let hasCelebratedAtMidnight = false

    function updateCountDown() {
      const difference = targetDate - new Date()

      if (difference <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0
        })

        if (!hasCelebratedAtMidnight) {
          hasCelebratedAtMidnight = true

          confetti({
            particleCount: 200,
            spread: 120,
            origin: { y: 0.6 },
            colors: ['#E8C56B', '#A78BFA', '#FFFFFF', '#D4AF37']
          })
        }

        return
      }

      setTimeLeft({
        days: Math.floor(difference / 86400000),
        hours: Math.floor((difference / 3600000) % 24),
        minutes: Math.floor((difference / 60000) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      })
    }

    updateCountDown()

    const timer = setInterval(updateCountDown, 1000)

    return () => clearInterval(timer)
  }, [])

  const codingHighlights = [
    {
      title: 'React Projects',
      description: 'Built dashboards, trackers and interactive apps.',
      icon: '⚛️'
    },
    {
      title: 'JavaScript',
      description: 'Created games and useful everyday tools.',
      icon: '💛'
    },
    {
      title: 'Git & GitHub',
      description: 'Learned to track and share our code.',
      icon: '💻'
    },
    {
      title: 'Deployment',
      description: 'Started taking our projects online',
      icon: '🚀'
    }
  ]

  function handleWish() {
    if (wish.trim() !== '') {
      setSavedWish(wish.trim())
      setWish('')
    }
  }

  function handleCelebrate() {
    setCelebrating(false)

    setTimeout(() => {
      setCelebrating(true)

      // First confetti burst
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#E8C56B', '#A78BFA', '#FFFFFF', '#D4AF37']
      })

      // Second confetti burst
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 120,
          origin: { x: 0.2, y: 0.6 },
          colors: ['#E8C56B', '#A78BFA', '#FFFFFF']
        })
      }, 300)

      // Third confetti burst
      setTimeout(() => {
        confetti({
          particleCount: 100,
          spread: 120,
          origin: { x: 0.8, y: 0.6 },
          colors: ['#E8C56B', '#A78BFA', '#FFFFFF']
        })
      }, 600)

      setTimeout(() => {
        setCelebrating(false)
      }, 4000)

    }, 50)
  }

  async function handleShare() {
    const message = name.trim()
      ? `Welcome to 2027, ${name.trim()}! It's a year of new beginnings!`
      : 'Welcome to 2027! It is a year of new beginnings!'

    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Midnight 2027',
          text: message,
          url: window.location.href
        })
      } else {
        await navigator.clipboard.writeText(
          `${message} ${window.location.href}`
        )

        alert('Your celebration message has been copied!')
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        alert('Unable to share right now. Please try again.')
      }
    }
  }

  return (
    <main className={darkMode ? 'container' : 'container light-mode'}>
      <nav className="navbar">
        <h2>MIDNIGHT <span>2027</span></h2>
        <p>A NEW BEGINNING ✨</p>

        <button
          className="theme-button"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? '☀️ LightMode' : '🌙 DarkMode'}
        </button>
      </nav>

      <section className="hero">
        <p className="eyebrow">THE COUNTDOWN IS ON</p>

        <h1>
          Goodbye 2026. <br />
          <span>Hello, 2027!</span>
        </h1>

        <p className="description">
          One year of building. A new year of possibilities.
        </p>

        <div className="countdown">
          <div className="time-card">
            <h2>{String(timeLeft.days).padStart(2, '0')}</h2>
            <p>DAYS</p>
          </div>

          <div className="time-card">
            <h2>{String(timeLeft.hours).padStart(2, '0')}</h2>
            <p>HOURS</p>
          </div>

          <div className="time-card">
            <h2>{String(timeLeft.minutes).padStart(2, '0')}</h2>
            <p>MINUTES</p>
          </div>

          <div className="time-card">
            <h2>{String(timeLeft.seconds).padStart(2, '0')}</h2>
            <p>SECONDS</p>
          </div>
        </div>

        <div className="action-buttons">
          <button onClick={handleCelebrate}>
            Let's Celebrate 🎉
          </button>

          <button onClick={handleShare}>
            Share My Celebration ↗️
          </button>
        </div>

        {celebrating && (
          <div className="celebration">
            <div className="confetti">🎊✨🎉🎊✨🎉</div>
            <h2>HELLO, 2027!</h2>
            <p>Here's to a beautiful new beginning!</p>
          </div>
        )}

        <p className="footer-note">
          Here's to new ideas, new opportunities and new beginnings.
        </p>
      </section>

      <section className="content-section">
        <p className="eyebrow">A LITTLE SOMETHING FOR YOU</p>
        <h2>Let's make it personal!</h2>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <h3>
          {name.trim()
            ? `Welcome to 2027, ${name.trim()}!`
            : 'Welcome friend!'}
        </h3>

        <p>Here's to making beautiful things to happen in 2027.</p>
      </section>

      <section className="content-section">
        <p className="eyebrow">A FRESH START</p>
        <h2>What's your wish for 2027?</h2>

        <textarea
          placeholder="Write something you hope to achieve..."
          value={wish}
          onChange={(event) => setWish(event.target.value)}
        />

        <button onClick={handleWish}>Save My Wish ✨</button>

        {savedWish && (
          <div className="wish-card">
            <p>MY 2027 WISH</p>
            <h3>{savedWish}</h3>
          </div>
        )}
      </section>

      <section className="content-section">
        <p className="eyebrow">LOOK HOW FAR WE'VE COME</p>
        <h2>Our 2026 Coding Recap</h2>

        <div className="recap-grid">
          {codingHighlights.map((item) => (
            <div className="recap-card" key={item.title}>
              <span>{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
