import { call, fork, put, takeLatest, throttle } from 'redux-saga/effects'
import { Api } from '../api'
import * as actionTypes from '../actionTypes'

export function* startup(){
    yield fork(fetchDevices)
}

export function* execute(action: any){
    let cmd = action.payload;
    Api.execute(cmd)
}
export function* watchExecute(){
    yield throttle(1000, actionTypes.EXECUTE, execute)
}

export function* fetchDevices(){
    const data = yield call(Api.fetchDevices)
    yield put({type: actionTypes.SET_DEVICES, payload: data})
}
export function* fetchRooms(){
    const data = yield call(Api.fetchRooms)
    yield put({type: actionTypes.SET_ROOMS, payload: data})
}

export function* updateDeviceStatus(action: any){
    yield put({type: actionTypes.UPDATE_DEVICE_STATUS, payload: action.payload})
}

export function* watchFetchDevices(){
    yield takeLatest(actionTypes.FETCH_DEVICES, fetchDevices)
}
export function* watchFetchRooms(){
    yield takeLatest(actionTypes.FETCH_ROOMS, fetchRooms)
}

export function* watchDevices(){
    yield takeLatest(actionTypes.DEVICE_BACKEND_STATUS_UPDATED, updateDeviceStatus)
}

export function* rootSaga(){
    yield fork(startup)
    yield fork(watchExecute)
    yield fork(watchFetchDevices)
    yield fork(watchFetchRooms)
    yield fork(watchDevices)
}