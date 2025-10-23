import React from 'react'
export default function Sidebar(){
  return (
    <aside className="sidebar">
      <div className="brand">SoundLab</div>
      <nav className="nav">
        <a className="active">Home</a>
        <a>Search</a>
        <a>Your Library</a>
      </nav>
      <div className="playlists">
        <h4>Playlists</h4>
        <ul><li>Chill Vibes</li><li>Top Hits</li><li>Discover</li></ul>
      </div>
    </aside>
  )
}
