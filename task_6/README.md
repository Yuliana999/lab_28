# Завдання 6 — Оновлення токена

## Що зроблено
Реалізовано endpoint `POST /api/refresh-token`

## Логіка роботи
1. Клієнт передає `refreshToken` у тілі запиту
2. Перевіряємо підпис токена через `jwt.verify` з `REFRESH_TOKEN_SECRET`
3. Знаходимо користувача в базі та порівнюємо токен з тим що збережено
4. Генеруємо нові `accessToken` та `refreshToken`
5. Оновлюємо `refreshToken` у базі
6. Повертаємо нові токени клієнту

## Навіщо це потрібно
`accessToken` має короткий термін дії (15 хв) для безпеки.
Коли він протікає — клієнт робить запит на `/api/refresh-token` з довгим `refreshToken` (7 днів), щоб отримати новий `accessToken` без повторного логіну.

## Приклад запиту

```json
POST /api/refresh-token
{
  "refreshToken": "eyJhbGci..."
}
```

## Приклад відповіді

```json
{
  "message": "Токен успішно оновлено",
  "accessToken": "eyJhbGci...",
  "refreshToken": "eyJhbGci..."
}
```
