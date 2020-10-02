import * as actionTypes from '../actionTypes'


export const initialState = {
    devices: [
        {
           "id":1,
           "name":"Light 01",
           "equipment_info_id":1,
           "tag_name":"KNX.Light 01",
           "type":"light",
           "created_at":"2020-10-02T01:37:41.000000Z",
           "updated_at":"2020-10-02T01:37:41.000000Z",
           "topics":[
              {
                 "stt_topic":"/knx/light/light01/stt",
                 "cmd_topic":"/knx/light/light01/cmd",
                 "type":"boolean",
                 "device_id":1,
                 "status":null
              }
           ]
        },
        {
           "id":2,
           "name":"Light 02",
           "equipment_info_id":1,
           "tag_name":"KNX.Light 02",
           "type":"light",
           "created_at":"2020-10-02T01:37:41.000000Z",
           "updated_at":"2020-10-02T01:37:41.000000Z",
           "topics":[
              {
                 "stt_topic":"/knx/light/light02/stt",
                 "cmd_topic":"/knx/light/light02/cmd",
                 "type":"boolean",
                 "device_id":2,
                 "status":null
              }
           ]
        },
        {
           "id":3,
           "name":"Light 03",
           "equipment_info_id":1,
           "tag_name":"KNX.Light 03",
           "type":"light",
           "created_at":"2020-10-02T01:37:41.000000Z",
           "updated_at":"2020-10-02T01:37:41.000000Z",
           "topics":[
              {
                 "stt_topic":"/knx/light/light03/stt",
                 "cmd_topic":"/knx/light/light03/cmd",
                 "type":"boolean",
                 "device_id":3,
                 "status":null
              }
           ]
        },
        {
           "id":4,
           "name":"Light 04",
           "equipment_info_id":1,
           "tag_name":"KNX.Light 04",
           "type":"light",
           "created_at":"2020-10-02T01:37:41.000000Z",
           "updated_at":"2020-10-02T01:37:41.000000Z",
           "topics":[
              {
                 "stt_topic":"/knx/light/light04/stt",
                 "cmd_topic":"/knx/light/light04/cmd",
                 "type":"boolean",
                 "device_id":4,
                 "status":null
              }
           ]
        },
        {
           "id":5,
           "name":"Light 05",
           "equipment_info_id":1,
           "tag_name":"KNX.Light 05",
           "type":"light",
           "created_at":"2020-10-02T01:37:41.000000Z",
           "updated_at":"2020-10-02T01:37:41.000000Z",
           "topics":[
              {
                 "stt_topic":"/knx/light/light05/stt",
                 "cmd_topic":"/knx/light/light05/cmd",
                 "type":"boolean",
                 "device_id":5,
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
         "created_at":"2020-10-02T01:37:41.000000Z",
         "updated_at":"2020-10-02T01:37:41.000000Z",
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
               "status": 0
            }
         ]
      },
      {
         "id":14,
         "name":"Vali-MQTT Light 05 - RGB Light",
         "equipment_info_id":3,
         "tag_name":"null 11",
         "type":"rgb_light",
         "created_at":"2020-10-02T01:37:41.000000Z",
         "updated_at":"2020-10-02T01:37:41.000000Z",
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
               "status": 0
            },
            {
               "stt_topic":"vali/rgb/green/onoff/stt",
               "cmd_topic":"vali/rgb/green/onoff/cmd",
               "type":"boolean",
               "device_id":14,
               "status": null
            },
            {
               "stt_topic":"vali/rgb/green/value/stt",
               "cmd_topic":"vali/rgb/green/value/cmd",
               "type":"integer_green",
               "device_id":14,
               "status": 0
            },
            {
               "stt_topic":"vali/rgb/blue/onoff/stt",
               "cmd_topic":"vali/rgb/blue/onoff/cmd",
               "type":"boolean",
               "device_id":14,
               "status": null
            },
            {
               "stt_topic":"vali/rgb/blue/value/stt",
               "cmd_topic":"vali/rgb/blue/value/cmd",
               "type":"integer_blue",
               "device_id":14,
               "status": 0
            }
         ]
      }
     ]
}

export default function(state = initialState, action: IActionType){
    switch(action.type){
        case actionTypes.FETCH_DEVICES: {
            return {}
        }
        case actionTypes.SET_DEVICES: {
            return {
                ...state,
            }
        }
        case actionTypes.CONTROL_DEVICE: {
           return{
              ...state
           }
        }
        default:
            return state;
    }
}