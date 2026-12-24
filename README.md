# 🏡 BookMyStay

BookMyStay is a simple accommodation booking web application inspired by Airbnb. It allows users to explore property listings, view property details, and share their reviews.

## ✨ Features

- **View Listings:** Browse available properties.
- **Add Listings:** Create new property listings.
- **Edit & Delete:** Update or remove existing listings.
- **Reviews:** Add ratings and comments to properties.
- **Form Validation:** Validate user input on both client and server sides.
- **Error Handling:** Handle errors using custom error handling middleware.

## 🛠️ Tech Stack

- **Frontend:** HTML, CSS, EJS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Validation:** Joi
- **Other Tools:** Git, GitHub, Method Override

## 📁 Project Structure

```text
BookMyStay/
│
├── models/
│   ├── listing.js
│   └── review.js
│
├── views/
│   └── listings/
│       ├── index.ejs
│       ├── show.ejs
│       ├── new.ejs
│       └── edit.ejs
│
├── public/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── validation.js
│
├── middleware.js
├── schema.js
├── app.js
├── package.json
└── README.md
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone <your-repository-url>
```

### 2. Navigate to the Project

```bash
cd BookMyStay
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start MongoDB

Make sure MongoDB is installed and running on your system.

### 5. Run the Application

```bash
node app.js
```

Open your browser and visit:

```text
http://localhost:8080
```

## 📚 What I Learned

While building BookMyStay, I practised:

- Building RESTful routes using Express.js.
- Creating and managing MongoDB schemas with Mongoose.
- Understanding relationships between Listings and Reviews.
- Using `populate()` to retrieve related documents.
- Implementing middleware and error handling.
- Validating forms on both client and server sides.
- Working with EJS templates and dynamic data.

## 👩‍💻 Author

**Sapna Bisht**

- GitHub: [SapnaBisht101](https://github.com/SapnaBisht101)

---

⭐ If you find this project interesting, feel free to explore the repository!
