import { all, call, put, takeLatest } from 'redux-saga/effects'
import axios from 'axios'

const BACK_END_URL = process.env.REACT_APP_BACKEND_URL;
export const EQUIPMENT_INFO_ID = 'equipment_info_id'

export function* helloSaga(){
    console.log("Saga was integrated...");
    
}

export function* toggleLight(){
    yield put({type: "/home/toggleLight/fulfilled"})
}
export function* watchToggleLight(){
    yield takeLatest('/home/toggleLight/pending', () => {})
}

const fetchDevicesApi = async () => {
    let equipment_info_id = localStorage.getItem(EQUIPMENT_INFO_ID) || 1;
    const res = await axios.get(`${BACK_END_URL}/api/devices?equipment_info_id=${equipment_info_id}`,);
    return res.data;
}

export function* fetchDevices(){
    const data = yield call(fetchDevicesApi)    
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