import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { addEvent, updateEvent, setNotification } from '../../store/calendarSlice';

const EventForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const events = useSelector(state => state.calendar.events);
  
  const isEditMode = !!id;
  const eventToEdit = isEditMode ? events.find(e => e.id === id) : null;

  const [formData, setFormData] = useState({
    title: '',
    startTime: '',
    endTime: '',
    reminderBefore: 15
  });

  useEffect(() => {
    if (isEditMode && eventToEdit) {
      setFormData({
        title: eventToEdit.title,
        startTime: eventToEdit.startTime.slice(0, 16),
        endTime: eventToEdit.endTime.slice(0, 16),
        reminderBefore: eventToEdit.reminderBefore
      });
    }
  }, [isEditMode, eventToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const eventData = {
      ...formData,
      startTime: new Date(formData.startTime).toISOString(),
      endTime: new Date(formData.endTime).toISOString(),
      reminderBefore: parseInt(formData.reminderBefore)
    };

    if (isEditMode) {
      dispatch(updateEvent({ ...eventData, id }));
      dispatch(setNotification({ message: 'Мероприятие обновлено', type: 'success' }));
    } else {
      dispatch(addEvent(eventData));
      dispatch(setNotification({ message: 'Мероприятие создано', type: 'success' }));
    }

    navigate('/calendar');
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="event-form-page">
      <h1>{isEditMode ? 'Редактировать мероприятие' : 'Создать мероприятие'}</h1>
      
      <form onSubmit={handleSubmit} className="event-form">
        <div className="form-group">
          <label htmlFor="title">Название мероприятия:</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="startTime">Время начала:</label>
          <input
            type="datetime-local"
            id="startTime"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="endTime">Время окончания:</label>
          <input
            type="datetime-local"
            id="endTime"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="reminderBefore">Напомнить за (минут):</label>
          <select
            id="reminderBefore"
            name="reminderBefore"
            value={formData.reminderBefore}
            onChange={handleChange}
            className="form-select"
          >
            <option value={5}>5 минут</option>
            <option value={15}>15 минут</option>
            <option value={30}>30 минут</option>
            <option value={60}>1 час</option>
            <option value={120}>2 часа</option>
            <option value={1440}>1 день</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="submit-button">
            {isEditMode ? 'Обновить' : 'Создать'}
          </button>
          <button 
            type="button" 
            onClick={() => navigate('/calendar')}
            className="cancel-button"
          >
            Отмена
          </button>
        </div>
      </form>
    </div>
  );
};

export default EventForm;
