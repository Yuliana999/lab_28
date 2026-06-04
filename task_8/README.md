# Завдання 8 — Вийти з системи (Logout)

## Що зроблено
Реалізовано endpoint `POST /api/logout`

## Логіка роботи
1. Маршрут захищений через `auth` middleware (потрібен валідний accessToken)
2. Знаходимо поточного користувача за `req.user.id`
3. Встановлюємо `refreshToken = null` у базі
4. Тепер навіть якщо клієнт має старий `refreshToken` — він більше не спрацює

## Що відбувається на клієнті
Після логауту клієнт має:
- видалити `accessToken` з памяті / localStorage
- видалити `refreshToken` з localStorage / cookie

## Приклад запиту

```
POST /api/logout
Authorization: Bearer eyJhbGci...
```

## Приклад відповіді

```json
{
  "message": "Ви успішно вийшли з системи"
}
```
