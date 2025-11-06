# 🚀 React Enhanced Dashboard

**React Enhanced Dashboard** — це навчальний проєкт, створений для демонстрації інтеграції спеціалізованих бібліотек у React-додатку. Він реалізує інтерактивну панель користувача з іконками, сповіщеннями та таймером бездіяльності.

---

## 📦 Використані технології

- [React](https://react.dev/) + [Vite](https://vitejs.dev/)
- [React Icons](https://react-icons.github.io/react-icons/)
- [React Toastify](https://fkhadra.github.io/react-toastify/)
- [React Idle Timer](https://github.com/SupremeTechnopriest/react-idle-timer)

---

## 🎯 Функціонал

- 🔔 **Toast-повідомлення**: успішні дії, помилки, попередження, інформаційні сповіщення
- ⏳ **Виявлення бездіяльності**: таймер на 5 секунд, автоматичне сповіщення, ручне скидання
- 🎨 **Іконки дій**: інтерактивні іконки з реакцією на кліки
- 🧠 **Кастомні хуки**: логіка toast і idle винесена в `hooks.js` для повторного використання

---

## 📁 Структура проєкту
```
react-enhanced-app/ 
├── src/ 
│   ├── components/ 
│   │   ├── IconPanel.jsx 
│   │   ├── ToastNotification.jsx 
│   │   └── IdleTimerComponent.jsx 
│   ├── utils/ 
│   │   └── hooks.js 
│   ├── App.jsx 
│   ├── main.jsx 
│   └── index.css 
├── README.md 
└── ...
```

## 🔧 Встановлення та запуск

git clone https://github.com/OleksandrGulak/51.git
cd react-enhanced-app
npm install
npm run dev