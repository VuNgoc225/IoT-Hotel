import { combineReducers } from 'redux'
import deviceReducer from './devices'
import roomReducer from './rooms'
import pageReducer from './pages'

export default combineReducers({
    deviceReducer,
    roomReducer,
    pageReducer,
})
