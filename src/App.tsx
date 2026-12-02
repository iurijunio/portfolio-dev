import { useState } from 'react'
import { ThemeProvider } from './theme/ThemeProvider'
import { SystemBar } from './components/ui/SystemBar'
import { Dock } from './components/ui/Dock'
import { Hero } from './apps/hero/Hero'
import { Profile } from './apps/profile/Profile'

export function App() {
  const [isProfileOpen, setIsProfileOpen] = useState(true)

  return (
    <ThemeProvider>
      <SystemBar />
      <main>
        <Hero />
      </main>
      <Profile isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} />
      <Dock onProfileOpen={() => setIsProfileOpen(true)} />
    </ThemeProvider>
  )
}
