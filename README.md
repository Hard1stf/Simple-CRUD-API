# CRUD API with Express and MongoDB

This project is a learning-focused implementation of a RESTful CRUD (Create, Read, Update, Delete) API using Express.js and MongoDB. It demonstrates fundamental concepts of building a backend API service with proper routing, controllers, and database integration.

## 🚀 Project Structure

```
CRUD-API/
├── server.js           # Entry point of the application
├── routes/
│   └── product.route.js # Route definitions for product endpoints
├── models/
│   └── product.model.js # Mongoose model for product schema
├── controller/
│   └── product.controller.js # Business logic for product operations
└── .env                # Environment variables (not tracked in git)
```

## 🛠️ Technology Stack

- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling tool
- **dotenv** - Environment variable management

## 📋 Prerequisites

- Node.js installed on your system
- MongoDB installed locally or a MongoDB Atlas account
- Basic understanding of REST APIs
- Git (optional)

## ⚙️ Setup Instructions

1. Clone the repository or download the code

```bash
git clone <repository-url>
```

2. Install dependencies

```bash
cd CRUD-API
npm install
```

3. Create a `.env` file in the root directory and add:

```env
MONGO_URI=your_mongodb_connection_string
```

4. Start the server

```bash
npm start
```

## 📡 API Endpoints

### Products API

| Method | Endpoint          | Description          |
| ------ | ----------------- | -------------------- |
| GET    | /api/products     | Get all products     |
| GET    | /api/products/:id | Get a single product |
| POST   | /api/products     | Create a new product |
| PUT    | /api/products/:id | Update a product     |
| DELETE | /api/products/:id | Delete a product     |

## 🔍 Code Overview

### Server Configuration (`server.js`)

- Sets up Express server
- Configures middleware for JSON parsing
- Establishes MongoDB connection
- Mounts routes

### Routes (`routes/product.route.js`)

- Defines API endpoints
- Maps HTTP methods to controller functions
- Handles URL parameters

### Models (`models/product.model.js`)

- Defines MongoDB schema
- Sets up data validation
- Creates Mongoose model

### Controllers (`controller/product.controller.js`)

- Implements business logic
- Handles database operations
- Manages request/response cycle

## 🎯 Learning Objectives

This project demonstrates:

1. **RESTful API Design**

   - HTTP methods usage
   - Resource-based routing
   - Status codes and responses

2. **MongoDB Integration**

   - Mongoose schemas
   - CRUD operations
   - Database connections

3. **Express.js Concepts**

   - Middleware usage
   - Route handling
   - Error management

4. **Project Structure**
   - MVC pattern
   - Modular code organization
   - Separation of concerns

## 🔒 Error Handling

The API implements error handling for:

- Invalid request data
- Database operation failures
- Not found resources
- Server errors

## 🧪 Testing

You can test the API endpoints using:

- Postman
- cURL commands
- Thunder Client (VS Code Extension)

## 📚 Additional Resources

- [Express.js Documentation](https://expressjs.com/)
- [Mongoose Documentation](https://mongoosejs.com/)
- [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- [REST API Design Best Practices](https://restfulapi.net/)

## 🤝 Contributing

This is a learning project, but suggestions and improvements are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## 📝 Notes

- This is a learning project meant for educational purposes
- Not production-ready - needs additional security measures
- Uses basic error handling - can be enhanced further
- MongoDB connection string should be properly secured in production
