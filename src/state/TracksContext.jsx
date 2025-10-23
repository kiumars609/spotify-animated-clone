import React, {createContext, useContext, useEffect, useState, useRef} from 'react'
import tracks from '../data/tracks.json'

const TracksContext = createContext()

export function TracksProvider({children}){
  const [list] = useState(tracks)
  const [current, setCurrent] = useState(tracks[0])
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(new Audio(tracks[0].src))

  useEffect(()=>{
    audioRef.current.src = current.src
    if(playing) audioRef.current.play().catch(()=>{})
    else audioRef.current.pause()
    const onEnd = ()=> setPlaying(false)
    audioRef.current.addEventListener('ended', onEnd)
    return ()=> audioRef.current.removeEventListener('ended', onEnd)
  },[current, playing])

  function playTrack(t){
    setCurrent(t)
    setPlaying(true)
  }

  function togglePlay(){
    setPlaying(p=>!p)
  }

  return (
    <TracksContext.Provider value={{list,current,playing,playTrack,togglePlay,audioRef,setCurrent}}>
      {children}
    </TracksContext.Provider>
  )
}

export function useTracks(){ return useContext(TracksContext) }
