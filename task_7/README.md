# Завдання 7 — Ролі користувачів

## Що зроблено

### `authAdmin.js` — middleware перевірки ролі
Перевіряє що `req.user.role === 'admin'`.
Якщо ні — повертає `403 Forbidden`.

**Важливо:** `authAdmin` використовується після `auth` middleware, бо потребує `req.user`.

### `GET /api/admin` — маршрут для адміністраторів
Доступний тільки користувачам з роллю `admin`.
Повертає список всіх зареєстрованих користувачів.

## Ланцюжок middleware

```
запит → auth (перевірка JWT) → authAdmin (перевірка ролі) → обробник
```

## Приклад запиту

```
GET /api/admin
Authorization: Bearer <admin_access_token>
```

## Приклад відповіді

```json
{
  "message": "Адмін панель — список користувачів",
  "total": 3,
  "users": [
    { "_id": "...", "name": "Іван", "email": "ivan@...", "role": "user" },
    { "_id": "...", "name": "Адмін", "email": "admin@...", "role": "admin" }
  ]
}
```

## Як призначити адміна
В `.env` або через MongoDB напряму змінити поле `role` на `"admin"`.
