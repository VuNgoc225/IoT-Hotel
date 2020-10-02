import * as actionTypes from '../actionTypes'


export const initialState = {
    devices: [
        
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