import React, { useState } from 'react'

export interface FormBrightProps{
    bright: string | null,
    cmd_topic: string
}

export function FormBright(props: FormBrightProps){
    const [ bright, setBright ] = useState("0")

    const onBrightChange = (e: React.FormEvent<HTMLInputElement>) => setBright(e.currentTarget.value)
    const onSetBright = () => {
        console.log("bright", bright, "cmd_topic", props.cmd_topic);
        
    } 
    return (
        <div className="flex items-center mx-2">
            <label className="mr-2">Bright: <span className="font-bold"> {props.bright ? props.bright : 'null'}</span></label>
            <input 
              type="number" 
               className="border-2 py-2 px-2 rounded-md w-20"
               min="0"
               max="100"
               value={bright}
               onChange={onBrightChange}
               />
            <button
                type="button"
                className="bg-blue-500 text-white rounded-md px-4 py-2 ml-2"
                onClick={() => onSetBright()}
            >Set</button>
        </div>
    )
}