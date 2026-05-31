import { ProfileHeader } from './components/ProfileHeader'
import { StreakPanel } from './components/StreakPanel'
import { NotesFeed } from './components/NotesFeed'
import { profile, streak, notes } from './data'
// To preview the empty state, swap the line above for:
// import { profile, streak, notesEmpty as notes } from './data'
import './App.css'

function App() {
  return (
    <main className="page">
      <a className="brand" href="#top">
        Slate
      </a>

      <ProfileHeader profile={profile} />
      <StreakPanel streak={streak} />
      <NotesFeed notes={notes} />

      <footer className="foot">
        <span>A public profile on Slate</span>
      </footer>
    </main>
  )
}

export default App
