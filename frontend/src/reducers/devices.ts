import * as actionTypes from '../actionTypes'
import * as _ from "lodash";

export const initialState = {
    devices: [

     ]
}

export default function(state = initialState, action: IActionType){
    switch(action.type){
        case actionTypes.FETCH_DEVICES: {
            return {}
        }
        case actionTypes.UPDATE_DEVICE_STATUS: {
            let devices: Array<IDevice> = state.devices;
            let device = action.payload;
            let foundDevice: IDevice | undefined = _.find(devices, { 'id': device.id});

            if(foundDevice){
              let foundTopic = _.find(foundDevice.topics, { 'stt_topic': device.stt_topic});

              if(foundTopic){
                foundTopic.status = device.status
              }
            }

            return _.cloneDeep({
                ...state,
                devices: devices
            })
        }
        case actionTypes.SET_DEVICES: {
            return {
                ...state,
                devices: action.payload.devices
            }
        }
        case actionTypes.CONTROL_DEVICE: {
           return{
              ...state,
           }
        }
        default:
            return state;
    }
}