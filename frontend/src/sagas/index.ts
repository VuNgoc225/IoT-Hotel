import { call, fork, put, takeLatest } from 'redux-saga/effects'
import { Api } from '../api'


export function* startup(){
    yield fork(fetchDevices)
}

export function* toggleLight(action: any){
    let cmd = action.payload;
    Api.toggleLight(cmd)
    yield put({type: "home/toggleLight/fulfilled"})
}
export function* watchToggleLight(){
    yield takeLatest('home/toggle_light', toggleLight)
}

export function* fetchDevices(){
    const data = yield call(Api.fetchDevices)    
    yield put({type: "home/fetch_devices_success", payload: data})
}
export function* watchFetchDevices(){
    yield takeLatest('home/fetch_devices', fetchDevices)
}

export function* rootSaga(){
    yield fork(startup)
    yield fork(watchToggleLight)
    yield fork(watchFetchDevices)
}