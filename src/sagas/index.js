import { all } from 'redux-saga/effects';
import { watchServices } from './servicesSaga';

export default function* rootSaga() {
  yield all([
    watchServices()
  ]);
}
