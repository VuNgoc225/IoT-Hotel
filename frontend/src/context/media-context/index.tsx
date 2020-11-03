import React, { useState, useEffect } from 'react'
export const MediaContext = React.createContext({});


export const MediaProvider = ({children}) => {
    const [time, setTime] = useState(0)
    const [volume, setVolume] = useState(0.5)
    const [playing, setPlaying] = useState(false)
    const [shuffle, setShuffle] = useState(false)
    const [repeat, setRepeat] = useState(false)

    const handlePlay = () => {
        setPlaying(!playing)
    }

    const handleSetTime = (value) => {
        setTime(value)
    }

    const handleChangeVolume = (value) => {
        setVolume(value)
    }

    const handleChangeShuffle = () => {
        setShuffle(!shuffle)
    }

    const handleChangeRepeat = () => {
        setRepeat(!repeat)
    }

    useEffect(() => {
       
    },[])
    return(
        <MediaContext.Provider value={{
            time: time,
            volume: volume,
            playing: playing,
            shuffle: shuffle,
            repeat: repeat,
            handleSetTime: handleSetTime,
            handleChangeVolume: handleChangeVolume,
            handleChangeShuffle: handleChangeShuffle,
            handleChangeRepeat: handleChangeRepeat,
            handlePlay: handlePlay
        }}>
            {children}
        </MediaContext.Provider>
    )
}
