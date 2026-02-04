import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { removeNotification } from '../../store/calendarSlice';

const Notification = ({ id, message, type }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      dispatch(removeNotification(id));
    }, 5000);

    return () => clearTimeout(timer);
  }, [dispatch, id]);

  const getNotificationClass = () => {
    switch (type) {
      case 'success':
        return 'notification-success';
      case 'error':
        return 'notification-error';
      case 'warning':
        return 'notification-warning';
      case 'info':
        return 'notification-info';
      default:
        return 'notification-info';
    }
  };

  return (
    <div className={`notification ${getNotificationClass()}`}>
      <span>{message}</span>
      <button 
        className="notification-close"
        onClick={() => dispatch(removeNotification(id))}
      >
        ×
      </button>
    </div>
  );
};

export default Notification;
