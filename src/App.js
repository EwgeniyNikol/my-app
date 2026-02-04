import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Layout from './components/common/Layout';
import TextComponentsPage from './components/TextComponents/TextComponentsPage';
import ServiceList from './components/Services/ServiceList';
import ServiceDetails from './components/Services/ServiceDetails';
import CalendarView from './components/Calendar/CalendarView';
import EventForm from './components/Calendar/EventForm';

function App() {
  return (
    <Layout>
      <nav className="main-nav">
        <NavLink to="/" className={({ isActive }) => isActive ? "active" : ""} end>
          Текстовые компоненты
        </NavLink>
        <NavLink to="/services" className={({ isActive }) => isActive ? "active" : ""}>
          Услуги
        </NavLink>
        <NavLink to="/calendar" className={({ isActive }) => isActive ? "active" : ""}>
          Календарь
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<TextComponentsPage />} />
        <Route path="/services" element={<ServiceList />} />
        <Route path="/services/:id/details" element={<ServiceDetails />} />
        <Route path="/calendar" element={<CalendarView />} />
        <Route path="/calendar/new" element={<EventForm />} />
        <Route path="/calendar/edit/:id" element={<EventForm />} />
      </Routes>
    </Layout>
  );
}

export default App;
