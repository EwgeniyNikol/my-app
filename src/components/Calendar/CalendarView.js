import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isToday } from 'date-fns';
import { ru } from 'date-fns/locale';
import { deleteEvent, setNotification } from '../../store/calendarSlice';
import Notification from './Notification';
import './Calendar.css';

const CalendarView = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const dispatch = useDispatch();
  const events = useSelector(state => state.calendar.events);
  const notifications = useSelector(state => state.calendar.notifications);

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const getDayEvents = (day) => {
    return events.filter(event => {
      const eventDate = new Date(event.startTime);
      return eventDate.toDateString() === day.toDateString();
    });
  };

  const handlePrevMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1));
  };

  const handleDelete = (id) => {
    if (window.confirm('Вы уверены, что хотите удалить мероприятие?')) {
      dispatch(deleteEvent(id));
      dispatch(setNotification('Мероприятие успешно удалено', 'success'));
    }
  };

  useEffect(() => {
    const checkReminders = () => {
      const now = new Date();
      
      events.forEach(event => {
        const eventTime = new Date(event.startTime);
        const reminderTime = new Date(eventTime.getTime() - event.reminderBefore * 60000);
        
        if (now >= reminderTime && now < eventTime && !event.notified) {
          dispatch(setNotification({
            message: `Напоминание: "${event.title}" начнется через ${event.reminderBefore} минут`,
            type: 'info'
          }));
        }
        
        if (now >= eventTime && now < new Date(event.endTime) && !event.startedNotified) {
          dispatch(setNotification({
            message: `Мероприятие "${event.title}" началось!`,
            type: 'warning'
          }));
        }
      });
    };

    const interval = setInterval(checkReminders, 60000);
    return () => clearInterval(interval);
  }, [events, dispatch]);

  return (
    <div className="calendar-page">
      <h1>Календарь мероприятий</h1>
      
      <div className="calendar-header">
        <button onClick={handlePrevMonth} className="nav-button">←</button>
        <h2>{format(currentDate, 'MMMM yyyy', { locale: ru })}</h2>
        <button onClick={handleNextMonth} className="nav-button">→</button>
        <Link to="/calendar/new" className="add-button">
          + Добавить мероприятие
        </Link>
      </div>

      <div className="calendar-grid">
        {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(day => (
          <div key={day} className="calendar-day-header">{day}</div>
        ))}
        
        {monthDays.map(day => {
          const dayEvents = getDayEvents(day);
          return (
            <div 
              key={day.toISOString()} 
              className={`calendar-day ${isToday(day) ? 'today' : ''} ${!isSameMonth(day, currentDate) ? 'other-month' : ''}`}
            >
              <div className="day-number">{format(day, 'd')}</div>
              {dayEvents.map(event => (
                <div key={event.id} className="calendar-event">
                  <Link to={`/calendar/edit/${event.id}`} className="event-title">
                    {event.title}
                  </Link>
                  <button 
                    onClick={() => handleDelete(event.id)}
                    className="delete-event"
                    title="Удалить"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {notifications.map(notification => (
        <Notification
          key={notification.id}
          {...notification}
        />
      ))}
    </div>
  );
};

export default CalendarView;
