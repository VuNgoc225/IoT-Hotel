import * as actionTypes from '../actionTypes'
import * as _ from "lodash";

export const initialState = {
    rooms: [

    ]
}

export default function(state = initialState, action: IActionType){
    switch(action.type){
        case actionTypes.FETCH_ROOMS: {
            return {}
        }

        case actionTypes.SET_ROOMS: {
            return {
                ...state,
                rooms: action.payload.rooms
            }
        }
        default:
            return state;
    }
}