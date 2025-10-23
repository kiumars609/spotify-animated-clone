import React from 'react'
import { motion } from 'framer-motion'
import { useTracks } from '../state/TracksContext'

export default function TrackCard({track}){
  const { playTrack, current, playing } = useTracks()
  const isActive = current?.id === track.id
  return (
    <motion.article layout whileHover={{scale:1.02}} className={'track-card '+(isActive? 'active':'')} onDoubleClick={()=>playTrack(track)}>
      <div className="cover" style={{backgroundImage:`url(${track.cover})`}} />
      <div className="meta">
        <h3>{track.title}</h3>
        <p className="sub">{track.artist} • {track.album}</p>
      </div>
      <div className="actions">
        <button onClick={()=>playTrack(track)} className="btn small">{isActive && playing ? 'Pause' : 'Play'}</button>
      </div>
    </motion.article>
  )
}
