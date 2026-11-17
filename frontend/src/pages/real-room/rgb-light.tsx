import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import RadialColorPicker from '../../components/shared/radial-color-picker';
import { ToggleRadialColorPicker } from '../../components/shared/toggle-radial-color-picker';
import colorsys from 'colorsys';
import styles from './lightrgb.module.scss'
import * as actionTypes from '../../actionTypes'
import * as _ from "lodash";
import { INTEGER_RED, INTEGER_GREEN, INTEGER_BLUE, RGB_LIGHT, HSL_S, HSL_L } from '../../constants'
import { DragBarHsl } from '../../components/shared/drag-bar-hsl';
import {
    ButtonCircle,
    ButtonCircleData,
} from '../../components/shared/button-circle';

type RgbLightProps = {
    device: IDevice
}

function RgbLight(props: RgbLightProps) {
    let dispatch = useDispatch()
    let device_topic_onoffs = props.device.topics.filter(dt => dt.type === 'boolean');
    let cmd_topics_onoffs = device_topic_onoffs.reduce((cmd_toggle, topic) => {
        if (cmd_toggle === '') {
            return cmd_toggle + topic.cmd_topic;
        }
        return cmd_toggle + ',' + topic.cmd_topic;
    }, [])
    let status = device_topic_onoffs.every(dt_onoff => dt_onoff.status === '0') ? "0" : "1";



    let device_topic_red = props.device.topics.find(dt => dt.type === INTEGER_RED);
    let device_topic_green = props.device.topics.find(dt => dt.type === INTEGER_GREEN);
    let device_topic_blue = props.device.topics.find(dt => dt.type === INTEGER_BLUE);
    let rgb = {
        r: device_topic_red.status ? device_topic_red.status : 255,
        g: device_topic_green.status ? device_topic_green.status : 1,
        b: device_topic_blue.status ? device_topic_blue.status : 255,
    };

    let hsl = colorsys.rgb_to_hsl(rgb)
    const [color, setColor] = useState({
        hue: hsl.h,
        saturation: hsl.s,
        luminosity: hsl.l,
        alpha: 1,
    });


    const onToggleClicked = (data) => {

        console.log("data", data);
        const status = data.isOn ? "1" : "0";
        const device_topic_onoffs_with_values = _.map(device_topic_onoffs, (topic_on_off) => {
            return { topic: topic_on_off.cmd_topic, value: status }
        });

        dispatch({
            type: actionTypes.EXECUTE,
            payload: {
                topics: device_topic_onoffs_with_values,
                topic_type: 'toggle_rgb'
            }

        })
    }

    const onInput = (hue, rgb) => {
        console.log('[rgb]', rgb);
        setColor((prev) => {
            return {
                ...prev,
                hue,
            };
        });
        dispatch({
            type: actionTypes.EXECUTE,
            payload: {
                topics: [
                    {
                        topic: device_topic_red.cmd_topic,
                        value: rgb.r
                    },
                    {
                        topic: device_topic_green.cmd_topic,
                        value: rgb.g
                    },
                    {
                        topic: device_topic_blue.cmd_topic,
                        value: rgb.b
                    }
                ],
                topic_type: 'rgb',
            }

        })
    };
    function onDragbarHslChange({ ratio, type }) {
        console.log('onDragbarHslChange', ratio, type);
        let ratioInt = ratio | 0;
        let new_hsl;

        if (type === HSL_S) {
            setColor((prev) => {
                new_hsl = {
                    ...prev,
                    saturation: ratioInt
                };
                return new_hsl;
            });
        }
        if (type === HSL_L) {
            setColor((prev) => {
                new_hsl = {
                    ...prev,
                    luminosity: ratioInt
                };
                return new_hsl;
            });
        }
        const rgb = colorsys.hslToRgb({
            h: new_hsl.hue,
            s: new_hsl.saturation,
            l: new_hsl.luminosity,
        });
        dispatch({
            type: actionTypes.EXECUTE,
            payload: {
                topics: [
                    {
                        topic: device_topic_red.cmd_topic,
                        value: rgb.r
                    },
                    {
                        topic: device_topic_green.cmd_topic,
                        value: rgb.g
                    },
                    {
                        topic: device_topic_blue.cmd_topic,
                        value: rgb.b
                    }
                ],
                topic_type: 'rgb',
            }

        })
    }

    const deviceItem: ButtonCircleData[] = [
        {
            //   onChange: onChangeOff,
            text: 'Đèn 01',
            //   icon: process.env.PUBLIC_URL + '/icons/off.svg',
            alt: 'Tắt',
            color: '#40CCB2'
        },
        {
            text: 'Đèn 02',
            icon: process.env.PUBLIC_URL + '/icons/plus.svg',
            alt: 'Bình thường'
        },
        {
            text: 'Đèn 03',
            icon: process.env.PUBLIC_URL + '/icons/plus.svg',
            alt: 'Đèn 03'
        }
    ];

    return (
        <div className={styles.lighting}>
            <div className={styles.picker}>
                <div className={styles.name}>Chọn màu RGB</div>
                <div className={styles.colorPicker}>
                    <RadialColorPicker {...color} onInput={onInput} />
                    <div className={styles.toggle}>
                        <DragBarHsl
                            ratio={color.saturation / 100}
                            type={HSL_S}
                            color={color}
                            onChange={onDragbarHslChange}
                        />
                        <ToggleRadialColorPicker readonly={false} color={color} onChange={onToggleClicked} />
                        <DragBarHsl
                            ratio={color.luminosity / 100}
                            type={HSL_L}
                            color={color}
                            onChange={onDragbarHslChange}
                        />
                    </div>
                </div>
                <div className={styles.deviceList}>
                    {deviceItem.map(
                        (
                            { icon, isActive, text, borderColor, color, activeColor, alt, onChange },
                            idx
                        ) => {
                            return (
                                <div className={styles.item} key={idx}>
                                    <ButtonCircle
                                        icon={icon}
                                        isActive={isActive}
                                        text={text}
                                        color={color}
                                        activeColor={activeColor}
                                        borderColor={borderColor}
                                        alt={alt}
                                        onChange={onChange}
                                    />
                                </div>
                            );
                        }
                    )}
                </div>
            </div>
        </div>
    )
}

export default RgbLight;
