import { call, fork, put, takeLatest, throttle } from 'redux-saga/effects'
import { Api } from '../api'
import * as actionTypes from '../actionTypes'

export function* startup(){
    yield fork(fetchDevices)
    yield fork(fetchScenarios)
}

export function* toggleLight(action: any){
    console.log("saga-toggleLight");
    
    let cmd = action.payload;
    Api.toggleLight(cmd)
}
export function* watchToggleLight(){
    yield throttle(1000, actionTypes.CONTROL_DEVICE, toggleLight)
}

export function* fetchDevices(){
    const data = yield call(Api.fetchDevices)
    yield put({type: actionTypes.SET_DEVICES, payload: data})
}

export function* updateDeviceStatus(action: any){
    yield put({type: actionTypes.UPDATE_DEVICE_STATUS, payload: action.payload})
}

export function* watchFetchDevices(){
    yield takeLatest(actionTypes.FETCH_DEVICES, fetchDevices)
}

export function* watchDevices(){
    yield takeLatest(actionTypes.DEVICE_BACKEND_STATUS_UPDATED, updateDeviceStatus)
}

export function* fetchScenarios(){
    const data = yield call(Api.fetchScenarios)
    yield put({type: actionTypes.SET_SCENARIOS, payload: {scenarios: data}})
}

export function* watchFetchScenarios(){
    yield takeLatest(actionTypes.FETCH_SCENARIOS, fetchScenarios)
}

export function* rootSaga(){
    yield fork(startup)
    yield fork(watchToggleLight)
    yield fork(watchFetchDevices)
    yield fork(watchDevices)
}