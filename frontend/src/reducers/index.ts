import { combineReducers } from 'redux'
import deviceReducer from './devices'
import roomReducer from './rooms'

export default combineReducers({
    deviceReducer,
    roomReducer,
})
