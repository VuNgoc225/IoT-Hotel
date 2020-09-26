import { createSlice } from '@reduxjs/toolkit'
import { RootState } from '../../app/store';

const initialState = {
    devices: [
        {id: 1, name: "Light 01"},
        {id: 2, name: "Light 02"},
        {id: 3, name: "Light 03"},
    ]
}

export const homeSlice = createSlice({
    name: "home",
    initialState,
    reducers: {

    }
});

export const selectDevices = (state: RootState) => state.home.devices 

export default homeSlice.reducer