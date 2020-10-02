import React, { Component } from 'react'
import { connect } from 'react-redux'

export interface FormBrightProps{
    bright: string | null,
    cmd_topic: string,
    status: boolean,
}

class FormBright extends Component<FormBrightProps>{
    constructor(props: FormBrightProps){
        super(props);
        this.state = {
            bright: 0
        }
    }

    onSetBright = () => {

    }

    render(){        
        const classesInput = 'border-2 py-2 px-2 rounded-md w-20'
        const classesSetButton = 'bg-blue-500 text-white rounded-md px-4 py-2 ml-2 font-bold'

        return(
            <div className="flex items-center mx-2">
             <label className="mr-2">Bright: <span className="font-bold"> {this.props.bright}</span></label>
             <input 
              type="number" 
               className={classesInput}
               min="0"
               max="100"
               value={0}
               onChange={() => {}}
               disabled={false}
               />
            <button
                type="button"
                className={classesSetButton}
                disabled={false}
                onClick={this.onSetBright}
            >Set</button>
        </div>
        )
    }
}

export default connect()(FormBright)