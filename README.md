
# 🗞️ NewsApp

A modern and responsive **News Application** built with **React Native**, **Expo**, and **TypeScript/JavaScript**.  
It provides real-time news updates, category-based filtering, and smooth mobile UI using modern React Native components.

---

## 🚀 Features

- 📰 Fetches real-time news articles using a public News API  
- 🧭 Category-based and source-based filtering  
- 🔍 Search functionality for finding specific news topics  
- 💬 Detailed article view with images, titles, and descriptions  
- 🎨 Clean, mobile-friendly UI built using Expo components  
- ⚡ Fast performance and smooth navigation  
- 📱 Works seamlessly on both Android and iOS

---

## 🧠 Tech Stack

| Layer | Technology Used |
|-------|-----------------|
| Framework | [React Native](https://reactnative.dev/) |
| Platform | [Expo](https://expo.dev/) |
| Languages | TypeScript & JavaScript |
| State Management | React Hooks / Context API |
| API Integration | REST API (e.g., NewsAPI.org or Inshorts API) |
| UI Components | React Native Elements / Expo Image / FlatList |
| Navigation | React Navigation |

---

## 🛠️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/Talarivinaykumar/NewsApp.git
cd NewsApp
````

### 2. Install Dependencies

```bash
npm install
```

```

### 3. Run the App

```bash
npx expo start
```

Then scan the QR code in the Expo Go app (Android/iOS) or run it in an emulator.

---

## 🧩 Folder Structure

```
NewsApp/
│
├── assets/              # App assets (images, icons, fonts)
├── components/          # Reusable components (NewsCard, Header, etc.)
├── screens/             # App screens (Home, Discover, Article)
├── context/             # Context API / State Management
├── api/                 # API configuration and service calls
├── App.tsx / App.js     # Entry point of the app
├── package.json         # Project metadata and dependencies
└── README.md            # Documentation file
```

---

## 🔑 API Integration

To fetch live news data, create a `.env` file in your root directory and add your API key (example with NewsAPI):

```
NEWS_API_KEY=https://saurav.tech/NewsAPI/
```

Use it in your code:

```js
const url = `https://newsapi.org/v2/top-headlines?country=in&apiKey=${process.env.NEWS_API_KEY}`;
```

---

## 📸 Screenshots

| Home Screen                          | Article Screen                             | Categories                                       |
| ------------------------------------ | ------------------------------------------ | ------------------------------------------------ |
| ![Home](assets/screenshots/home.png) | ![Article](assets/screenshots/article.png) | ![Categories](assets/screenshots/categories.png) |

---

## 🧑‍💻 Author

**Talari Vinay Kumar**
📧 [[talarivinaykumar2233@gmail.com.com](mailto:talarivinaykumar2233@gmail.com.com)]
💼 [LinkedIn Profile]([https://www.linkedin.com/in/your-profile](https://www.linkedin.com/in/vinay-kumar-talari-/))

---

## 💬 Feedback

If you find a bug or have suggestions for improvement, feel free to open an issue or submit a pull request.

---

## 🪪 License

This project is licensed under the [MIT License](LICENSE).

---

> Made with ❤️ using React Native, Expo, and TypeScript.

```
