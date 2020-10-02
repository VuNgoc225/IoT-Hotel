import * as actionTypes from './actionTypes'

function fetchDevices(){
    return{
        type: actionTypes.FETCH_DEVICES,
    }
}

function setDevices(devices: Array<IDevice>){
    return{
        type: actionTypes.SET_DEVICES,
        devices,
    }
}

function controlLight(cmd: ICmd){
    return {
        type: actionTypes.CONTROL_DEVICE,
        cmd,
    }
}