# Завдання 4 — Логін користувача

## Що зроблено
Реалізовано endpoint `POST /api/login`

## Логіка роботи
1. Приймаємо `email` і `password` з тіла запиту
2. Знаходимо користувача в базі за email
3. Порівнюємо введений пароль з хешом через `bcrypt.compare`
4. При успіху генеруємо два токени:
   - `accessToken` — діє 15 хвилин
   - `refreshToken` — діє 7 днів
5. Зберігаємо `refreshToken` у базі для подальшої перевірки
6. Повертаємо обидва токени клієнту

## Приклад запиту

```json
POST /api/login
{
  "email": "ivan@example.com",
  "password": "secret123"
}
```

## Приклад відповіді

```json
{
  "message": "Авторизація успішна",
  "accessToken": "eyJhbGci...",
  "refreshToken": "eyJhbGci...",
  "user": {
    "id": "64abc123...",
    "name": "Іван Петренко",
    "email": "ivan@example.com",
    "role": "user"
  }
}
```
