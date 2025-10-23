import React, {useEffect, useState, useRef} from 'react'
import { useTracks } from '../state/TracksContext'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

export default function PlayerBar(){
  const { current, playing, togglePlay, audioRef, list, setCurrent } = useTracks()
  const [progress, setProgress] = useState(0)
  const progressRef = useRef()

  useEffect(()=>{
    const audio = audioRef.current
    const onTime = ()=> setProgress((audio.currentTime / audio.duration) || 0)
    audio.addEventListener('timeupdate', onTime)
    return ()=> audio.removeEventListener('timeupdate', onTime)
  },[audioRef])

  useEffect(()=>{
    if(playing){
      gsap.to('.cover', {scale:1.03, duration:0.8, ease:'power1.inOut', yoyo:true, repeat:-1, stagger:0.1})
    } else {
      gsap.killTweensOf('.cover')
      gsap.to('.cover',{scale:1,duration:0.2})
    }
  },[playing])

  function seek(e){
    const rect = progressRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const pct = x / rect.width
    const audio = audioRef.current
    audio.currentTime = pct * audio.duration
    setProgress(pct)
  }

  return (
    <div className="playerbar">
      <div className="player-left">
        <div className="now">
          <img src={current.cover} alt="" className="now-cover" />
          <div className="now-meta">
            <strong>{current.title}</strong>
            <small>{current.artist}</small>
          </div>
        </div>
      </div>
      <div className="player-center">
        <div className="controls">
          <button onClick={()=>{ const idx=list.findIndex(t=>t.id===current.id); const next = list[(idx-1+list.length)%list.length]; setCurrent(next)}} className="btn">Prev</button>
          <button onClick={togglePlay} className="btn primary">{playing ? 'Pause' : 'Play'}</button>
          <button onClick={()=>{ const idx=list.findIndex(t=>t.id===current.id); const next = list[(idx+1)%list.length]; setCurrent(next)}} className="btn">Next</button>
        </div>
        <div className="progress" ref={progressRef} onClick={seek}>
          <div className="bar" style={{transform:`scaleX(${progress})`, transformOrigin:'left'}} />
        </div>
      </div>
      <div className="player-right">
        <div className="controls-right">
          <button className="btn small">Shuffle</button>
          <button className="btn small">Repeat</button>
        </div>
      </div>
    </div>
  )
}
