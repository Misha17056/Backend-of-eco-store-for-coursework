

### For English see below

# Eco Shop API

Розроблений бекенд для інтернет-магазину екологічних товарів. Проєкт реалізовано на **Node.js**, використовуючи **Express.js**, **MongoDB** та **JWT** для авторизації. API забезпечує керування товарами, категоріями, користувачами, клієнтами та замовленнями.

---

## Технології
- Node.js
- Express.js
- MongoDB (Atlas)
- Mongoose
- Joi (валідація)
- JWT (авторизація)
- Swagger (документація API)

---

## Встановлення

Клонувати репозиторій:

    git clone https://github.com/Misha17056/Backend-of-eco-store-for-coursework.git

Перейти у каталог проєкту:

    cd Backend-of-eco-store-for-coursework 

Встановити залежності:

    npm install 

Запустити сервер:
   
    npm run dev

Відкрити документацію Swagger:
    
    http://localhost:5000/api-docs

Основні функції

- Авторизація: реєстрація, логін, отримання інформації про користувача

- Керування користувачами: створення, редагування, видалення (доступно для менеджера)

- Категорії: створення, редагування, видалення та перегляд

- Товари: створення, редагування, видалення та перегляд

- Клієнти: створення, редагування, перегляд

- Замовлення: створення, оновлення статусу, перегляд

## Тестування API

API можна тестувати безпосередньо через Swagger UI:

Всі маршрути доступні за адресою     http://localhost:5000/api-docs

***Для доступу до захищених маршрутів необхідно спочатку зареєструвати користувача та отримати JWT токен.***

## Структура проєкту

```
├── controllers/     # Логіка обробки запитів
├── models/          # Моделі MongoDB
├── routes/          # Маршрути API
├── validators/      # Joi схеми валідації
├── middleware/      # Middleware (авторизація, валідація)
├── .env             # Конфігурація середовища
├── server.js        # Точка входу сервера
└── README.md        # Документація
```




# English


# Eco Shop API

Backend developed for an eco-friendly online store. The project is implemented using **Node.js**, with **Express.js**, **MongoDB**, and **JWT** for authorization. The API allows management of products, categories, users, customers, and orders.

---

## Technologies

* Node.js
* Express.js
* MongoDB (Atlas)
* Mongoose
* Joi (validation)
* JWT (authorization)
* Swagger (API documentation)

---

## Installation

Clone the repository:

```
git clone https://github.com/Misha17056/Backend-of-eco-store-for-coursework.git
```

Navigate to the project directory:

```
cd Backend-of-eco-store-for-coursework
```

Install dependencies:

```
npm install
```

Start the server:

```
npm run dev
```

Open Swagger documentation:

```
http://localhost:5000/api-docs
```

## Main Features

* **Authorization**: registration, login, get user info

* **User management**: create, update, delete users (manager only)

* **Categories**: create, update, delete, view

* **Products**: create, update, delete, view

* **Customers**: create, update, view

* **Orders**: create, update status, view

## API Testing

The API can be tested directly via Swagger UI:

All routes are available at: [http://localhost:5000/api-docs](http://localhost:5000/api-docs)

***To access protected routes, you must first register a user and obtain a JWT token.***

## Project Structure

```
├── controllers/     # Request handling logic
├── models/          # MongoDB models
├── routes/          # API routes
├── validators/      # Joi validation schemas
├── middleware/      # Middleware (authorization, validation)
├── .env             # Environment configuration
├── server.js        # Server entry point
└── README.md        # Documentation
```
