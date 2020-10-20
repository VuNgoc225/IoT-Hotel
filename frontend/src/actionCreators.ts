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

function fetchScenarios(){
    return{
        type: actionTypes.FETCH_SCENARIOS,
    }
}

function setScenarios(scenarios: Array<IScenario>){
    return{
        type: actionTypes.SET_SCENARIOS,
        scenarios,
    }
}