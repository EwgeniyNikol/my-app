import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import Loader from './Loader';

const ServiceList = () => {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector(state => state.services);

  useEffect(() => {
    dispatch({ type: 'services/fetchServices' });
  }, [dispatch]);

  const handleRetry = () => {
    dispatch({ type: 'services/fetchServices' });
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          Ошибка загрузки: {error}
          <div style={{ marginTop: '10px', fontSize: '0.9em', color: '#666' }}>
            Проверьте, запущен ли бэкенд на порту 7070
          </div>
        </div>
        <button onClick={handleRetry} className="retry-button">
          Повторить запрос
        </button>
      </div>
    );
  }

  return (
    <div className="services-page">
      <h1>Список услуг</h1>
      <div style={{ marginBottom: '20px', padding: '10px', background: '#e8f5e9', borderRadius: '5px' }}>
        <strong>Бэкенд:</strong> {items.length > 0 ? '✅ подключен' : '⚠️ используем мок-данные'}
      </div>
      <div className="services-list">
        {items.map(service => (
          <div key={service.id} className="service-item">
            <Link to={`/services/${service.id}/details`} className="service-link">
              {service.name}
            </Link>
            <div style={{ marginTop: '8px', color: '#2e7d32', fontWeight: 'bold' }}>
              {service.price} руб.
            </div>
            <div style={{ marginTop: '5px', fontSize: '0.9em', color: '#666' }}>
              ID: {service.id}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServiceList;
