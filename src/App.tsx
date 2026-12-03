import { useRef } from 'react'
import { ThemeProvider } from './theme/ThemeProvider'
import { SystemBar } from './components/ui/SystemBar'
import { Dock } from './components/ui/Dock'
import { Hero } from './apps/hero/Hero'
import { Profile } from './apps/profile/Profile'
import { useWindowState } from './components/ui/useWindowState'

const PROFILE_WINDOW_SIZE = { width: 320, height: 352 }
const DOCK_INSET = 80

export function App() {
  const profileWindow = useWindowState({ size: PROFILE_WINDOW_SIZE, bottomInset: DOCK_INSET })
  const profileButtonRef = useRef<HTMLButtonElement>(null)

  const focusProfileButton = () => {
    profileButtonRef.current?.focus()
  }

  const handleProfileClose = () => {
    profileWindow.close()
    focusProfileButton()
  }

  const handleProfileMinimize = () => {
    profileWindow.minimize()
    focusProfileButton()
  }

  const handleProfileToggle = () => {
    if (profileWindow.isOpen && !profileWindow.isMinimized) {
      profileWindow.minimize()
      return
    }

    profileWindow.show()
  }

  return (
    <ThemeProvider>
      <SystemBar />
      <main>
        <Hero />
      </main>
      <Profile
        isOpen={profileWindow.isOpen}
        isMinimized={profileWindow.isMinimized}
        isMaximized={profileWindow.isMaximized}
        position={profileWindow.position}
        onClose={handleProfileClose}
        onMinimize={handleProfileMinimize}
        onToggleMaximize={profileWindow.toggleMaximize}
        onMove={profileWindow.moveBy}
      />
      <Dock
        onProfileOpen={profileWindow.open}
        isProfileOpen={profileWindow.isOpen}
        isProfileMinimized={profileWindow.isMinimized}
        profileButtonRef={profileButtonRef}
        onProfileToggle={handleProfileToggle}
      />
    </ThemeProvider>
  )
}
