import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { RootState } from '../../app/store';
import axios from 'axios'

const BACK_END_URL = process.env.REACT_APP_BACKEND_URL;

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
       {
          "id":3,
          "operator_code":"the_mansion",
          "branch_code":"the_mansion",
          "facility_code":"hotel",
          "equipment_code":"1.3"
       }
    ],
    "devices":[

    ],
    status: 'idle',
    error: null,
 }

export const fetchDevices = createAsyncThunk('/home/fetchDevices', async () => {
   let equipment_info_id = localStorage.getItem(EQUIPMENT_INFO_ID) || 1;
   const res = await axios.get(`${BACK_END_URL}/api/devices?equipment_info_id=${equipment_info_id}`,);
   return res.data;
})

export const toggleLight = createAsyncThunk('/home/toggleLight', async (
   cmd: {
         topic: string | undefined,
         status: string,
         topics?: Array<{topic: string | undefined, value: string | undefined}> | string,
         topic_type: string | undefined}
      ) => {
   const res = await axios.post(`${BACK_END_URL}/api/devices/toggle_light`,{
      topic: cmd.topic,
      status: cmd.status,
      topics: cmd.topics,
      topic_type: cmd.topic_type
   });
   return res.data;
})

export const homeSlice = createSlice({
    name: "home",
    initialState,
    reducers: {

    },
    extraReducers: builder => {
         builder.addCase(fetchDevices.fulfilled, (state, action) => {
            let { roomInfo, devices } = action.payload
            state.devices = devices;
            state.roomInfo = roomInfo;
      })
    }
});

export const selectDevices = (state: RootState) => state.home.devices

export default homeSlice.reducer