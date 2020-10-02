import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import * as actionTypes from '../actionTypes'

export interface FormBrightProps{
    bright: string | null,
    cmd_topic: string,
    status: boolean,
}

function FormBright(props: FormBrightProps){
    const [ bright, setBright ] = useState("0")
    let dispatch = useDispatch()
    let classesInput = "border-2 py-2 px-2 rounded-md w-20"
    let classesSetBtn = "bg-blue-500 text-white rounded-md px-4 py-2 ml-2 font-bold"
    if(!props.status){
        classesInput += " cursor-not-allowed"
        classesSetBtn += " bg-blue-700 text-gray-300 cursor-not-allowed"
    }

    const onBrightChange = (e: React.FormEvent<HTMLInputElement>) => setBright(e.currentTarget.value)
    const onSetBright = () => {
        dispatch({
            type: actionTypes.CONTROL_DEVICE,
            payload: {
                topic: props.cmd_topic,
                status: bright,
                topic_type: 'integer_100',    
            }
        
        })
    }
    useEffect(() => {
        setBright(props.bright ? props.bright : "0")
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])
    return (
        <div className="flex items-center mx-2">
            <label className="mr-2">Bright: <span className="font-bold"> {props.bright ? props.bright : 'null'}</span></label>
            <input 
              type="number" 
               className={classesInput}
               min="0"
               max="100"
               value={bright}
               onChange={onBrightChange}
               disabled={!props.status}
               />
            <button
                type="button"
                className={classesSetBtn}
                disabled={!props.status}
                onClick={() => onSetBright()}
            >Set</button>
        </div>
    )
}
export default FormBright