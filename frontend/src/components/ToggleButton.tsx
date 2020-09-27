import React from 'react'

type ToggleButtonProps = {
    status: boolean,
    cmd_topic: string,
}

export function ToggleButton(props: ToggleButtonProps){
    let btn_text = "Off";
    let classes = "bg-red-500 hover:bg-red-600 px-4 py-2 text-white rounded-md font-bold"

    if(props.status){
        btn_text = "On"
        classes = "bg-green-500 hover:bg-green-600 px-4 py-2 text-white rounded-md font-bold"
    }
    const onToggleClicked = () => console.log("cmd_topic", props.cmd_topic)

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