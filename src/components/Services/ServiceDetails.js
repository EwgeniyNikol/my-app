import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import Loader from './Loader';

const ServiceDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentItem, loading, error } = useSelector(state => state.services);

  useEffect(() => {
    dispatch({ type: 'services/fetchServiceDetails', payload: id });
  }, [dispatch, id]);

  const handleRetry = () => {
    dispatch({ type: 'services/fetchServiceDetails', payload: id });
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">Ошибка: {error}</div>
        <button onClick={handleRetry} className="retry-button">
          Повторить запрос
        </button>
      </div>
    );
  }

  if (!currentItem) {
    return <div className="not-found">Услуга не найдена</div>;
  }

  return (
    <div className="service-details">
      <h1>{currentItem.name}</h1>
      <div className="service-price">Цена: {currentItem.price} руб.</div>
      <div className="service-content">{currentItem.content}</div>
    </div>
  );
};

export default ServiceDetails;
