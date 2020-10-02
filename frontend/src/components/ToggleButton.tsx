import React from 'react'
import { useDispatch } from 'react-redux'
import * as actionTypes from '../actionTypes'

type ToggleButtonProps = {
    status: boolean,
    cmd_topic: string | undefined,
    toggle_rgb?: boolean,
    cmd_topics?: string
}

function ToggleButton(props: ToggleButtonProps){
    let btn_text = "Off";
    let classes = "bg-red-500 hover:bg-red-600 px-4 py-2 text-white rounded-md font-bold"
    let dispatch = useDispatch()

    if(props.status){
        btn_text = "On"
        classes = "bg-green-500 hover:bg-green-600 px-4 py-2 text-white rounded-md font-bold"
    }
    const onToggleClicked = () => {
        dispatch({
            type: actionTypes.CONTROL_DEVICE,
            payload: {
                topic: props.cmd_topic,
                status: props.status ? '1' : '0',
                topics: props.cmd_topics,
                topic_type: props.toggle_rgb ? 'toggle_rgb': ''
            }
        
        })
    }

    return(
        <button 
            type="button" 
            className={classes}
            onClick={onToggleClicked}
            >
                {btn_text}
        </button>
    )
}

export default ToggleButton