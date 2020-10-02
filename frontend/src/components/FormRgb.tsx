import React, { useState, useEffect } from 'react'
import { useDispatch } from 'react-redux'
import * as actionTypes from '../actionTypes'

interface FormRgbProps{
    red_status: string | null | undefined,
    red_cmd_topic: string | undefined,
    green_status: string | null | undefined,
    green_cmd_topic: string | undefined,
    blue_status: string | null | undefined,
    blue_cmd_topic: string | undefined,
    status?: boolean,
}

export function FormRgb(props: FormRgbProps){
    const [redBright, setRedBright] = useState("0")
    const [greenBright, setGreenBright] = useState("0")
    const [blueBright, setBlueBright] = useState("0")
    let fieldset_classes = ""
    let inputClasses="border-2 py-2 px-2 rounded-md w-20"
    let classesSetBtn = "bg-blue-500 text-white rounded-md px-4 py-2 font-bold"
    if(!props.status){
        fieldset_classes = "cursor-not-allowed"
        inputClasses += " cursor-not-allowed"
        classesSetBtn += " bg-blue-700 text-gray-300 cursor-not-allowed"
    }
    let dispatch = useDispatch()

    const onRedBrightChange = (e: React.FormEvent<HTMLInputElement>) => setRedBright(e.currentTarget.value)
    const onGreenBrightChange = (e: React.FormEvent<HTMLInputElement>) => setGreenBright(e.currentTarget.value)
    const onBlueBrightChange = (e: React.FormEvent<HTMLInputElement>) => setBlueBright(e.currentTarget.value)

    const onSetRgb = () => {
        dispatch({
            type: actionTypes.CONTROL_DEVICE,
            payload: {
                topics: [
                    {
                        topic: props.red_cmd_topic,
                        value: redBright
                    },
                    {
                        topic: props.green_cmd_topic,
                        value: greenBright
                    },
                    {
                        topic: props.blue_cmd_topic,
                        value: blueBright
                    }
                ],
                topic_type: 'rgb',
            }

        })

    }

    useEffect(() => {
        setRedBright(props.red_status ? props.red_status : '0')
        setGreenBright(props.green_status ? props.green_status : '0')
        setBlueBright(props.blue_status ? props.blue_status : '0')
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    return(
        <div className="flex rgb-container">
            <fieldset className={fieldset_classes} disabled={!props.status}>
                <div className="rgb-item items-center mx-2">
                    <label className="mr-2">Red: <span className="font-bold"> {props.red_status ? props.red_status : 'null'}</span></label>
                    <input
                    type="number"
                    className={inputClasses}
                    min="0"
                    max="255"
                    value={redBright}
                    onChange={onRedBrightChange}
                    />
                    <label className="mr-2">Green: <span className="font-bold"> {props.green_status ? props.green_status : 'null'}</span></label>
                    <input
                    type="number"
                    className={inputClasses}
                    min="0"
                    max="255"
                    value={greenBright}
                    onChange={onGreenBrightChange}
                    />
                    <label className="mr-2">Blue: <span className="font-bold"> {props.blue_status ? props.blue_status : 'null'}</span></label>
                    <input
                    type="number"
                    className={inputClasses}
                    min="0"
                    max="255"
                    value={blueBright}
                    onChange={onBlueBrightChange}
                    />
                    <button
                        type="button"
                        className={classesSetBtn}
                        onClick={() => onSetRgb()}
                    >Set</button>
                </div>
            </fieldset>
        </div>
    )
}

export default FormRgb