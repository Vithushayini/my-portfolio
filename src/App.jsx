import { useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navigation from './components/Navigation'
import Projects from './components/Projects'
import Skills from './components/Skills'
import { education, experiences, profile, projects, skillGroups } from './data/portfolioData'

function App() {
  const [shareMessage, setShareMessage] = useState('')

  const handleShare = async () => {
    const shareData = {
      title: `${profile.name} | ${profile.role}`,
      text: `Check out ${profile.name}'s software developer portfolio.`,
      url: window.location.href,
    }

    try {
      if (navigator.share) {
        await navigator.share(shareData)
        setShareMessage('Portfolio shared successfully.')
        return
      }

      await navigator.clipboard.writeText(window.location.href)
      setShareMessage('Portfolio URL copied to clipboard.')
    } catch {
      setShareMessage('Share was canceled or unavailable on this browser.')
    }
  }

  return (
    <div className="min-h-screen bg-transparent">
      <Navigation onShare={handleShare} />
      <main>
        <Hero profile={profile} onShare={handleShare} shareMessage={shareMessage} />
        <About profile={profile} />
        <Skills skillGroups={skillGroups} />
        <Experience experiences={experiences} />
        <Education education={education} />
        <Projects projects={projects} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  )
}

export default App
