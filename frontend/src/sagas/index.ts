import { all, put, takeEvery, takeLatest } from 'redux-saga/effects'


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
    // console.log("saga-fetchDevices");
    yield put({type: "/home/fetchDevices/fulfilled"})
}
export function* watchFetchDevices(){
    // console.log("saga-watchFetchDevices");
    
    yield takeLatest('/home/fetchDevices/pending', fetchDevices)
}

export function* rootSaga(){
    yield all([
        helloSaga(),
        watchToggleLight(),
        watchFetchDevices(),
    ])
}