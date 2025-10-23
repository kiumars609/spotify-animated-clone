import React from 'react'
import Sidebar from './components/Sidebar'
import Playlist from './components/Playlist'
import PlayerBar from './components/PlayerBar'
import { TracksProvider } from './state/TracksContext'

export default function App(){
  return (
    <TracksProvider>
      <div className="app-shell">
        <Sidebar />
        <main className="main-area">
          <Playlist />
        </main>
        <PlayerBar />
      </div>
    </TracksProvider>
  )
}
