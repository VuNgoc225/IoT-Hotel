import * as actionTypes from '../actionTypes'
import * as _ from "lodash";

export const initialState = {
    loading: true
}

export default function(state = initialState, action: IActionType){
    switch(action.type){
        case actionTypes.LOADING: {
            return {
                ...state,
                loading: true
            }
        }

        case actionTypes.LOAD_DONE: {
            return {
                ...state,
                loading: false
            }
        }
        default:
            return state;
    }
}