import React, { Component } from 'react'
import { connect } from 'react-redux'
// import { toggle_light } from '../pages/Home/homeSlice'

interface FormRgbProps{
    red_status: string | null | undefined,
    red_cmd_topic: string | undefined,
    green_status: string | null | undefined,
    green_cmd_topic: string | undefined,
    blue_status: string | null | undefined,
    blue_cmd_topic: string | undefined,
    status?: boolean,
}

class FormRgb extends Component<FormRgbProps>{
    constructor(props: FormRgbProps){
        super(props);
        this.state = {
            fieldset_classes: ""
        }
    }
    onRedBrightChange = () =>  {

    }

    onGreenBrightChange = () => {

    }

    onBlueBrightChange = () => {

    }

    onSetRgb = () => {

    }

    render(){
        const fieldset_classes = '';
        const inputClasses = 'border-2 py-2 px-2 rounded-md w-20';
        const classesSetBtn = 'bg-blue-500 text-white rounded-md px-4 py-2 ml-2  font-bold';
        const redBright = 0;
        const greenBright = 0;
        const blueBright = 0;
        
        return(
            <div className="flex">
                <fieldset className={fieldset_classes} disabled={false}>
                    <div className="flex items-center mx-2">
                        <label className="mr-2">Red: <span className="font-bold"> {this.props.red_status}</span></label>
                        <input 
                        type="number" 
                        className={inputClasses}
                        min="0"
                        max="255"
                        value={redBright}
                        onChange={this.onRedBrightChange}
                        />
                        <label className="mr-2 ml-2">Green: <span className="font-bold"> {this.props.green_status}</span></label>
                        <input 
                        type="number" 
                        className={inputClasses}
                        min="0"
                        max="255"
                        value={greenBright}
                        onChange={this.onGreenBrightChange}
                        />
                        <label className="mr-2 ml-2">Blue: <span className="font-bold"> {this.props.blue_status}</span></label>
                        <input 
                        type="number" 
                        className={inputClasses}
                        min="0"
                        max="255"
                        value={blueBright}
                        onChange={this.onBlueBrightChange}
                        />
                        <button
                            type="button"
                            className={classesSetBtn}
                            onClick={() => this.onSetRgb()}
                        >Set</button>
                    </div>
                </fieldset>
            </div>
        )
    }
}

export default connect()(FormRgb)