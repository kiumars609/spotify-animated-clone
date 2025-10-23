import React from 'react'
import { useTracks } from '../state/TracksContext'
import TrackCard from './TrackCard'

export default function Playlist(){
  const { list } = useTracks()
  return (
    <section className="playlist container">
      <div className="hero">
        <div className="hero-left">
          <h1>Discover <span>Music</span></h1>
          <p>Animated music player demo — responsive and interactive.</p>
        </div>
        <div className="hero-right">
          <div className="hero-cards">
            {list.slice(0,3).map(t=> <img key={t.id} src={t.cover} alt={t.title} />)}
          </div>
        </div>
      </div>
      <div className="tracks-grid">
        {list.map(t=> <TrackCard key={t.id} track={t} />)}
      </div>
    </section>
  )
}
