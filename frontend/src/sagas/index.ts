import * as _ from "lodash";
import { call, delay, fork, put, takeLatest, throttle } from 'redux-saga/effects';
import * as actionTypes from '../actionTypes';
import { Api } from '../api';
import { EQUIPMENT_INFO_ID } from '../constants';

export function* execute(action: any){
    let cmd = action.payload;
    Api.execute(cmd)
}
export function* watchExecute(){
    yield throttle(1000, actionTypes.EXECUTE, execute)
}

export function* fetchDevices(action: any){
    yield put({type: actionTypes.LOADING})
    const data = yield call(Api.fetchDevices, action.payload)
    yield put({type: actionTypes.SET_DEVICES, payload: data})
    yield put({type: actionTypes.LOAD_DONE})
}
export function* fetchRooms(){
    yield put({type: actionTypes.LOADING})
    const data = yield call(Api.fetchRooms)
    yield put({type: actionTypes.SET_ROOMS, payload: data})

    if(data.rooms.length > 0){
        let equipment_info_id = localStorage.getItem(EQUIPMENT_INFO_ID);
        if(equipment_info_id && _.find(data.rooms, function(o) { return o.id == equipment_info_id })){
            // Not change
        } else {
            equipment_info_id = data.rooms[0].id
            localStorage.setItem(EQUIPMENT_INFO_ID, equipment_info_id ? equipment_info_id : '')
        }

        yield put({type: actionTypes.FETCH_DEVICES, payload: equipment_info_id})
    }
    yield put({type: actionTypes.LOAD_DONE})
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
    yield fork(watchExecute)
    yield fork(watchFetchDevices)
    yield fork(watchFetchRooms)
    yield fork(watchDevices)
}