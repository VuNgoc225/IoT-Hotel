import { createSlice } from '@reduxjs/toolkit'
import { RootState } from '../../app/store';

export interface Device{
   id: number,
   name: string,
   type: string,
   equipment_info_id: number,
   tag_name: string,
   created_at: string,
   updated_at: string,
   topics: Array<DeviceTopic>,
}

export interface DeviceTopic{
   stt_topic: string,
   cmd_topic: string,
   type: string,
   status: string | null,
   device_id: number,
}
interface HomeSliceStat{
   roomInfo: Array<object>,
   devices: Array<Device>,
   status: string,
   error: null
}
export const EQUIPMENT_INFO_ID = 'equipment_info_id'

const initialState: HomeSliceStat = {
    "roomInfo":[
    ],
    "devices":[

    ],
    status: 'idle',
    error: null,
 }


export const homeSlice = createSlice({
    name: "home",
    initialState,
    reducers: {
      fetch_devices: () => {

      },
      fetch_devices_success: (state, action) => {
         let { roomInfo, devices } = action.payload
         state.devices = devices;
         state.roomInfo = roomInfo;
      },
      toggle_light: (state, action) => {

      }
    },
});
export const { 
   fetch_devices,
   fetch_devices_success,
   toggle_light,
} = homeSlice.actions;
export const selectDevices = (state: RootState) => state.home.devices

export default homeSlice.reducer