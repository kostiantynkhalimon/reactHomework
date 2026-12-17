# React Homework (Vite + React)

## Короткий опис проєкту

Навчальний React-проєкт, ініціалізований за допомогою **Vite**. Проєкт демонструє створення та повторне використання функціональних компонентів (`Button` і `Input`) із передачею `props` та обробкою подій (`onClick`, `onChange`).

### Структура проєкту

```text
reactHomework/
├── src/
│   ├── components/
│   │   ├── Button.jsx
│   │   └── Input.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── eslint.config.js
├── vite.config.js
├── package.json
└── README.md
```

### Компоненти

- **`Button`** (`src/components/Button.jsx`) — приймає `text`, `type` (`button`, `submit`) та обробник кліку `onClick`.
- **`Input`** (`src/components/Input.jsx`) — приймає `placeholder`, `type` (`text`, `password`), `value` та обробник зміни значення `onChange`.

## Інструкції зі встановлення та запуску

1. Клонуйте репозиторій та перейдіть у папку проєкту:

```bash
git clone <посилання-на-репозиторій>
cd reactHomework
```

2. Встановіть залежності:

```bash
npm install
```

3. Запустіть проєкт у режимі розробки:

```bash
npm run dev
```

4. Додаткові команди:

```bash
npm run build   # Збірка для продакшену
npm run preview # Перегляд зібраної версії
npm run lint    # Перевірка коду за допомогою ESLint
```

## Посилання на демо-версію

- **Демо (Vercel):** [https://react-homework-iota.vercel.app](https://react-homework-iota.vercel.app)
