# Лабораторна робота №28
## Тема: Реалізація авторизації з використанням JWT у Node.js + Express + MongoDB

---

## Структура проєкту

```
lab_28/
├── index.js              # Головний файл — запускає сервер
├── package.json          # Залежності проєкту
├── .env                  # Змінні середовища (секретні ключі)
│
├── task_1/               # Ініціалізація проєкту
│   ├── index.js
│   ├── package.json
│   ├── .env
│   └── README.md
│
├── task_2/               # Модель користувача
│   ├── User.js
│   └── README.md
│
├── task_3/               # Реєстрація — POST /api/register
│   ├── registerRoute.js
│   └── README.md
│
├── task_4/               # Логін — POST /api/login
│   ├── loginRoute.js
│   └── README.md
│
├── task_5/               # Захищені маршрути + auth middleware
│   ├── auth.js
│   ├── userInfoRoute.js
│   └── README.md
│
├── task_6/               # Оновлення токена — POST /api/refresh-token
│   ├── refreshTokenRoute.js
│   └── README.md
│
├── task_7/               # Ролі — authAdmin middleware + GET /api/admin
│   ├── authAdmin.js
│   ├── adminRoute.js
│   └── README.md
│
└── task_8/               # Логаут — POST /api/logout
    ├── logoutRoute.js
    └── README.md
```

---

## Запуск проєкту

### 1. Встановити залежності
```bash
npm install
```

### 2. Налаштувати .env
Файл `.env` вже заповнений. За потреби змінити `MONGO_URI`.

### 3. Запустити MongoDB
```bash
mongod
```

### 4. Запустити сервер
```bash
npm run dev
```

Сервер буде доступний на `http://localhost:5000`

---

## API Endpoints

| Метод | URL | Опис | Авторизація |
|-------|-----|------|-------------|
| POST | `/api/register` | Реєстрація | — |
| POST | `/api/login` | Логін | — |
| GET | `/api/user-info` | Інфо про себе | Так (user+) |
| POST | `/api/refresh-token` | Оновити токен | — |
| GET | `/api/admin` | Адмін панель | Так (admin) |
| POST | `/api/logout` | Вийти | Так (user+) |

---

## Як тестувати (Postman / Thunder Client)

### Крок 1 — Реєстрація
```
POST http://localhost:5000/api/register
Body: { "name": "Іван", "email": "ivan@test.com", "password": "123456" }
```

### Крок 2 — Логін
```
POST http://localhost:5000/api/login
Body: { "email": "ivan@test.com", "password": "123456" }
```
Зберегти отриманий `accessToken` і `refreshToken`.

### Крок 3 — Захищений маршрут
```
GET http://localhost:5000/api/user-info
Headers: Authorization: Bearer <accessToken>
```

### Крок 4 — Оновлення токена
```
POST http://localhost:5000/api/refresh-token
Body: { "refreshToken": "<refreshToken>" }
```

### Крок 5 — Логаут
```
POST http://localhost:5000/api/logout
Headers: Authorization: Bearer <accessToken>
```
