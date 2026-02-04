import { call, put, takeEvery } from 'redux-saga/effects';
import axios from 'axios';
import {
  fetchServicesStart,
  fetchServicesSuccess,
  fetchServicesFailure,
  fetchServiceDetailsStart,
  fetchServiceDetailsSuccess,
  fetchServiceDetailsFailure
} from '../store/servicesSlice';

// Мок-данные на случай недоступности бэкенда
const mockServices = [
  { id: 1, name: 'Веб-разработка', price: 50000, content: 'Создание современных веб-приложений' },
  { id: 2, name: 'Мобильная разработка', price: 80000, content: 'Разработка iOS и Android приложений' },
  { id: 3, name: 'UI/UX дизайн', price: 30000, content: 'Создание пользовательских интерфейсов' },
  { id: 4, name: 'Тестирование', price: 25000, content: 'QA и тестирование приложений' },
];

function* fetchServicesSaga() {
  try {
    yield put(fetchServicesStart());
    
    // Пробуем получить данные с сервера
    try {
      const response = yield call(axios.get, 'http://localhost:7070/api/services');
      yield put(fetchServicesSuccess(response.data));
    } catch (error) {
      // Если сервер недоступен, используем мок-данные
      console.log('Сервер недоступен, используем мок-данные');
      yield put(fetchServicesSuccess(mockServices));
    }
  } catch (error) {
    yield put(fetchServicesFailure(error.message));
  }
}

function* fetchServiceDetailsSaga(action) {
  try {
    yield put(fetchServiceDetailsStart());
    
    const id = action.payload;
    // Пробуем получить данные с сервера
    try {
      const response = yield call(axios.get, `http://localhost:7070/api/services/${id}`);
      yield put(fetchServiceDetailsSuccess(response.data));
    } catch (error) {
      // Если сервер недоступен, используем мок-данные
      const mockService = mockServices.find(service => service.id === parseInt(id));
      if (mockService) {
        yield put(fetchServiceDetailsSuccess(mockService));
      } else {
        yield put(fetchServiceDetailsFailure('Услуга не найдена'));
      }
    }
  } catch (error) {
    yield put(fetchServiceDetailsFailure(error.message));
  }
}

export function* watchServices() {
  yield takeEvery('services/fetchServices', fetchServicesSaga);
  yield takeEvery('services/fetchServiceDetails', fetchServiceDetailsSaga);
}
