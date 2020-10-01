import { all, call, put, takeLatest } from 'redux-saga/effects'
import { Api } from '../api'


export function* helloSaga(){
    console.log("Saga was integrated...");
    
}

export function* toggleLight(){
    yield put({type: "/home/toggleLight/fulfilled"})
}
export function* watchToggleLight(){
    yield takeLatest('/home/toggleLight/pending', () => {})
}

export function* fetchDevices(){
    const data = yield call(Api.fetchDevices)    
    yield put({type: "home/fetch_devices_success", payload: data})
}
export function* watchFetchDevices(){
    yield takeLatest('home/fetch_devices', fetchDevices)
}

export function* rootSaga(){
    yield all([
        helloSaga(),
        watchToggleLight(),
        watchFetchDevices(),
    ])
}