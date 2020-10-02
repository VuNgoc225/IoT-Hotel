import { call, fork, put, takeLatest } from 'redux-saga/effects'
import { Api } from '../api'
import * as actionTypes from '../actionTypes'

export function* startup(){
    yield fork(fetchDevices)
}

export function* toggleLight(action: any){
    let cmd = action.payload;
    Api.toggleLight(cmd)
    yield put({type: "home/toggleLight/fulfilled"})
}
export function* watchToggleLight(){
    yield takeLatest(actionTypes.CONTROL_DEVICE, toggleLight)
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

export function* rootSaga(){
    yield fork(startup)
    yield fork(watchToggleLight)
    yield fork(watchFetchDevices)
    yield fork(watchDevices)
}