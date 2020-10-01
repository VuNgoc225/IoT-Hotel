import { configureStore, ThunkAction, Action, getDefaultMiddleware } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga'

import { rootSaga } from '../sagas'


import counterReducer from '../features/counter/counterSlice';
import homeReducer from '../pages/Home/homeSlice'

const sageMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    home: homeReducer,
  },
  middleware: [...getDefaultMiddleware(), sageMiddleware]
});
sageMiddleware.run(rootSaga)

export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;
