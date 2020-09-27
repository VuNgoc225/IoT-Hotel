import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { RootState } from '../../app/store';
import axios from 'axios'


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
       {
          "id":10,
          "name":"Vali-MQTT Light 01 Onoff",
          "equipment_info_id":3,
          "tag_name":"null 07",
          "type":"light",
          "created_at":"2020-09-25T12:06:04.000000Z",
          "updated_at":"2020-09-25T12:06:04.000000Z",
          "topics":[
             {
                "stt_topic":"vali/lights/light01/onoff/stt",
                "cmd_topic":"vali/lights/light01/onoff/cmd",
                "type":"boolean",
                "device_id":10,
                "status": "1"
             }
          ]
       },
       {
          "id":11,
          "name":"Vali-MQTT Light 02 Onoff",
          "equipment_info_id":3,
          "tag_name":"null 08",
          "type":"light",
          "created_at":"2020-09-25T12:06:04.000000Z",
          "updated_at":"2020-09-25T12:06:04.000000Z",
          "topics":[
             {
                "stt_topic":"vali/lights/light02/onoff/stt",
                "cmd_topic":"vali/lights/light02/onoff/cmd",
                "type":"boolean",
                "device_id":11,
                "status":null
             }
          ]
       },
       {
          "id":12,
          "name":"Vali-MQTT Light 03 Onoff",
          "equipment_info_id":3,
          "tag_name":"null 09",
          "type":"light",
          "created_at":"2020-09-25T12:06:04.000000Z",
          "updated_at":"2020-09-25T12:06:04.000000Z",
          "topics":[
             {
                "stt_topic":"vali/lights/light03/onoff/stt",
                "cmd_topic":"vali/lights/light03/onoff/cmd",
                "type":"boolean",
                "device_id":12,
                "status":null
             }
          ]
       },
       {
          "id":13,
          "name":"Vali-MQTT Light 04 - Bright Light",
          "equipment_info_id":3,
          "tag_name":"null 10",
          "type":"bright_light",
          "created_at":"2020-09-25T12:06:04.000000Z",
          "updated_at":"2020-09-25T12:06:04.000000Z",
          "topics":[
             {
                "stt_topic":"vali/lights/light04/onoff/stt",
                "cmd_topic":"vali/lights/light04/onoff/cmd",
                "type":"boolean",
                "device_id":13,
                "status":null
             },
             {
                "stt_topic":"vali/lights/light04/value/stt",
                "cmd_topic":"vali/lights/light04/value/cmd",
                "type":"integer_100",
                "device_id":13,
                "status":null
             }
          ]
       },
       {
          "id":14,
          "name":"Vali-MQTT Light 05 - RGB Light",
          "equipment_info_id":3,
          "tag_name":"null 11",
          "type":"rgb_light",
          "created_at":"2020-09-25T12:06:04.000000Z",
          "updated_at":"2020-09-25T12:06:04.000000Z",
          "topics":[
             {
                "stt_topic":"vali/rgb/red/onoff/stt",
                "cmd_topic":"vali/rgb/red/onoff/cmd",
                "type":"boolean",
                "device_id":14,
                "status":null
             },
             {
                "stt_topic":"vali/rgb/red/value/stt",
                "cmd_topic":"vali/rgb/red/value/cmd",
                "type":"integer_red",
                "device_id":14,
                "status":null
             },
             {
                "stt_topic":"vali/rgb/green/onoff/stt",
                "cmd_topic":"vali/rgb/green/onoff/cmd",
                "type":"boolean",
                "device_id":14,
                "status":null
             },
             {
                "stt_topic":"vali/rgb/green/value/stt",
                "cmd_topic":"vali/rgb/green/value/cmd",
                "type":"integer_green",
                "device_id":14,
                "status":null
             },
             {
                "stt_topic":"vali/rgb/blue/onoff/stt",
                "cmd_topic":"vali/rgb/blue/onoff/cmd",
                "type":"boolean",
                "device_id":14,
                "status":null
             },
             {
                "stt_topic":"vali/rgb/blue/value/stt",
                "cmd_topic":"vali/rgb/blue/value/cmd",
                "type":"integer_blue",
                "device_id":14,
                "status":null
             }
          ]
       }
    ],
    status: 'idle',
    error: null,
 }

export const fetchDevices = createAsyncThunk('/home/fetchDevices', async () => {
   const res = await axios.get("https://jsonplaceholder.typicode.com/todos");   
   return res.data;
})

export const homeSlice = createSlice({
    name: "home",
    initialState,
    reducers: {

    },
    extraReducers: builder => {       
         builder.addCase(fetchDevices.fulfilled, (state, action) => {console.log(state);
      })
    }
});

export const selectDevices = (state: RootState) => state.home.devices 

export default homeSlice.reducer