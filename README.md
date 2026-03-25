# 🔗 URL Shortener (Node.js + MongoDB)

A simple and efficient URL Shortener built using **Node.js, Express, and MongoDB**.
It allows users to generate short links and track visit history.

---

## 🚀 Features

* 🔗 Generate short URLs
* ↪️ Redirect to original URL
* 📊 Track visit history (timestamps)
* ⚡ Fast and lightweight backend
* 🌐 Simple frontend interface

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Frontend:** HTML, CSS, JavaScript
* **Other Tools:** shortid, cors

---

## 📂 Project Structure

```
url-shortener/
│
├── controllers/
│   └── url.js
│
├── models/
│   └── url.js
│
├── routes/
│   └── url.js
│
├── connect.js
├── index.js
├── package.json
└── frontend/
    └── index.html
```

---

## ⚙️ Installation & Setup

### 1. Clone the repository

```bash
git clone https://github.com/your-username/url-shortener.git
cd url-shortener
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start MongoDB

Make sure MongoDB is running locally:

```bash
mongod
```

### 4. Run the server

```bash
npm start
```

Server will run at:

```
http://localhost:8001
```

---

## 📡 API Endpoints

### 🔹 Create Short URL

**POST** `/url`

#### Request Body:

```json
{
  "url": "https://example.com"
}
```

#### Response:

```json
{
  "id": "abc123"
}
```

---

### 🔹 Redirect URL

**GET** `/:shortid`

Redirects to the original URL and logs visit history.

Example:

```
http://localhost:8001/abc123
```

---

## 🧪 Testing (Postman)

* Method: **POST**
* URL: `http://localhost:8001/url`
* Body → raw → JSON:

```json
{
  "url": "https://google.com"
}
```

---

## 💻 Frontend Usage

1. Open `frontend/index.html`
2. Enter a URL
3. Click **Shorten**
4. Click generated short link

---

## 📊 Database Schema

```js
{
  shortid: String,
  redirecturl: String,
  visitHistory: [
    {
      timestamp: Date
    }
  ]
}
```

---

## 🔥 Future Improvements

* 📋 Copy to clipboard button
* 📊 Click analytics dashboard
* 🔐 User authentication
* 🌐 Deploy on Vercel + MongoDB Atlas
* ⚛️ React frontend

---

## 🤝 Contributing

Contributions are welcome!
Feel free to fork this repo and submit a PR.

---

## 📄 License

This project is open-source and available under the MIT License.

---

## 👨‍💻 Author

**Karan Nagpal**

---

⭐ If you like this project, give it a star on GitHub!
