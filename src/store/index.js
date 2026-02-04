import { createStore, combineReducers, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage/session'; // Используем session storage для IE9+ поддержки
import servicesReducer from './servicesSlice';
import calendarReducer from './calendarSlice';
import rootSaga from '../sagas';

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['calendar']
};

const rootReducer = combineReducers({
  services: servicesReducer,
  calendar: calendarReducer
});

const sagaMiddleware = createSagaMiddleware();
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = createStore(
  persistedReducer,
  applyMiddleware(sagaMiddleware)
);

export const persistor = persistStore(store);

sagaMiddleware.run(rootSaga);
