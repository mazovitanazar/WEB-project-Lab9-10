# Railway Station Monolith

Монолітний застосунок для лабораторних 9-10:
- `backend`: Node.js + Express + MongoDB (Mongoose)
- `frontend`: React + Vite

## Можливості
- Список потягів та рейсів
- Пошук за номером потяга або містом
- Вибір вагона
- Інтерактивна схема місць (вільні/обрані/заброньовані)
- Форма бронювання з валідацією
- Збереження бронювання в MongoDB
- Тимчасовий стан бронювання в `localStorage`
- Автозаповнення БД демо-рейсами при першому запуску

## Налаштування MongoDB

1. Відкрийте файл **`.env`** у корені проєкту.
2. Вставте рядок підключення у `MONGODB_URI`:

```env
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@cluster0.xxxxx.mongodb.net/railway_station?retryWrites=true&w=majority
```

3. У MongoDB Atlas:
   - створіть кластер (безкоштовний M0),
   - Database Access → додайте користувача,
   - Network Access → дозвольте IP (`0.0.0.0/0` для навчання),
   - скопіюйте connection string і підставте логін/пароль.

## Запуск

1. Встановіть залежності:
   - `npm install`
   - `cd client && npm install && cd ..`
2. (Опційно) Примусове заповнення демо-даними:
   - `npm run seed`
3. Запустіть проєкт:
   - `npm run dev`

## URL
- Frontend: `http://localhost:5173`
- API: `http://localhost:5001/api`

> **macOS:** порт `5000` часто зайнятий AirPlay (Control Center). У проєкті за замовчуванням використовується **5001**.

## Основні API
- `GET /api/trains?query=...`
- `GET /api/trains/:trainId`
- `GET /api/bookings`
- `GET /api/bookings/occupied?trainId=...&wagonNumber=...`
- `POST /api/bookings`
