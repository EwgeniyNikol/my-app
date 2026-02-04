const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 7070;

app.use(cors());
app.use(express.json());

const services = [
  { id: 1, name: 'Разработка веб-сайта', price: 50000, content: 'Полный цикл разработки' },
  { id: 2, name: 'Мобильное приложение', price: 80000, content: 'iOS и Android разработка' },
  { id: 3, name: 'Дизайн интерфейса', price: 30000, content: 'UI/UX дизайн' }
];

app.get('/api/services', (req, res) => {
  console.log('GET /api/services');
  setTimeout(() => res.json(services), 300);
});

app.get('/api/services/:id', (req, res) => {
  const id = parseInt(req.params.id);
  console.log(`GET /api/services/${id}`);
  const service = services.find(s => s.id === id);
  setTimeout(() => {
    service ? res.json(service) : res.status(404).json({ error: 'Not found' });
  }, 300);
});

app.listen(PORT, () => {
  console.log(`✅ Бэкенд запущен: http://localhost:${PORT}`);
  console.log(`📡 API доступно: http://localhost:${PORT}/api/services`);
});
