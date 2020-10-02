import React, { Component } from 'react'
import { connect } from 'react-redux'
// import { toggle_light } from '../pages/Home/homeSlice'


type ToggleButtonProps = {
    status: boolean,
    cmd_topic: string | undefined,
    toggle_rgb?: boolean,
    cmd_topics?: string
}

class ToggleButton extends Component<ToggleButtonProps>{
    constructor(props: ToggleButtonProps){
        super(props);
        this.state = {

        }
    }

    render(){
        return (
            <button 
            type="button" 
            className={`bg-red-500 hover:bg-red-600 px-4 py-2 text-white rounded-md font-bold`}
            onClick={() => {}}
            >
                Off
        </button>
        )
    }
}

export default connect()(ToggleButton)