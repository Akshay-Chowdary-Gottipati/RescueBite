# RescueBite

Save Food. Serve Hope.

## Project Description

RescueBite is a MERN stack web application that connects
restaurants with NGOs to reduce food waste.

Restaurants can publish surplus food listings, and NGOs can
browse available food and reserve the required quantity.
Restaurants can also track reservations and update their
collection status.

The main objective of this project is to reduce food waste
and make surplus food accessible to organizations that help
people in need.

## Live Application

Frontend: https://rescue-bite-wheat.vercel.app/

Backend API: https://rescuebite-g34x.onrender.com/api/health

The frontend is deployed on Vercel, the backend on
Render and the database is hosted on MongoDB Atlas.

Note: The backend uses Render's free hosting plan,
so the initial request may take longer after inactivity.

## Features

### Restaurant

- Register and login as a restaurant.
- Create surplus food listings.
- View food listings and available quantities.
- View reservations received from NGOs.
- Mark reservations as collected.
- View dashboard statistics.

### NGO

- Register and login as an NGO.
- Browse available food listings.
- Reserve food based on available quantity.
- View personal reservations.
- Track reservation status.
- View dashboard statistics.

### Common Features

- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control.
- Input validation and error handling.
- Automatic available quantity updates.
- Duplicate reservation prevention.
- MongoDB transactions for reservation management.
- Responsive user interface.

## Technologies Used

### Frontend

- React.js
- Vite
- JavaScript
- HTML
- CSS
- Axios
- React Router DOM

### Backend

- Node.js
- Express.js
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Database

- MongoDB Atlas

### Development Tools

- Visual Studio Code
- Postman
- Git and GitHub
- Code0

## Application Architecture

The application follows a client-server architecture.

The React frontend communicates with the Express backend
through REST APIs. The backend handles authentication,
validation, business logic and database operations using
MongoDB and Mongoose.

```text
React Frontend
      |
      | HTTP Requests (Axios)
      |
Express REST APIs
      |
Authentication and Authorization Middleware
      |
Controllers
      |
Mongoose Models
      |
MongoDB Atlas
```

The backend is organized into models, controllers, routes,
middleware and database configuration to separate
responsibilities and improve maintainability.

## Project Structure

```text
RescueBite/
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   └── package.json
├── screenshots/
├── .gitignore
└── README.md
```

## Database Models

### User

Stores organization name, email, hashed password and role.

### FoodListing

Stores restaurant ID, food name, description, total quantity,
available quantity, pickup address and expiry time.

### Reservation

Stores food listing ID, NGO ID, reserved quantity and
reservation status.

A compound unique index on the food listing ID and NGO ID
prevents duplicate reservations by the same NGO.

MongoDB transactions are used to create reservations and
update available quantities together.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register a user |
| POST | /api/auth/login | Login a user |

### Food Listings

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/food-listings | Create a food listing |
| GET | /api/food-listings | View available food |
| GET | /api/food-listings/my-listings | View restaurant listings |

### Reservations

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/reservations | Reserve food |
| GET | /api/reservations/my-reservations | View NGO reservations |
| GET | /api/reservations/received | View received reservations |
| PATCH | /api/reservations/:id/collect | Mark reservation as collected |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/health | Check backend server status |

## Installation and Setup

### Prerequisites

- Node.js (24 LTS recommended)
- npm
- Git
- MongoDB Atlas account

### 1. Clone the repository

```bash
git clone https://github.com/Akshay-Chowdary-Gottipati/RescueBite.git
cd RescueBite
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server directory using
`.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=1d
```

Configure your MongoDB Atlas database user and network access.

Use a MongoDB deployment that supports transactions, such as
MongoDB Atlas.

Start the backend server:

```bash
node src/server.js
```

The backend runs at:

http://localhost:5000

### 3. Frontend Setup

Open another terminal from the project root directory.

```bash
cd client
npm install
```

Optionally, create a `.env` file inside the client directory.

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the application at:

http://localhost:5173

### 4. Production Build

```bash
npm run build
```

Run this command from the client directory.

## Application Workflow

1. A restaurant registers and logs into the application.
2. The restaurant publishes a surplus food listing.
3. An NGO registers and logs into the application.
4. The NGO browses available food listings.
5. The NGO reserves the required quantity.
6. The available food quantity is automatically reduced.
7. The restaurant views the received reservation.
8. The restaurant marks the reservation as collected.
9. The NGO can view the updated reservation status.

## Screenshots

### Login Page

![Login Page](screenshots/login.png)

### Registration Page

![Registration Page](screenshots/register.png)

### Restaurant Dashboard

![Restaurant Dashboard](screenshots/restaurant-dashboard.png)

### Food Listings

![Food Listings](screenshots/food-listings.png)

### NGO Dashboard

![NGO Dashboard](screenshots/ngo-dashboard.png)

### NGO Reservations

![NGO Reservations](screenshots/ngo-reservations.png)

### Collected Reservation

![Collected Reservation](screenshots/collected-reservation.png)

## AI Assistance - Code0

Code0 was used through the Visual Studio Code extension
during development to assist with code implementation,
review and debugging.

### Tasks Completed with Code0 Assistance

1. User Model Review

   Code0 helped identify incorrect schema field types and
   role-related issues in the user model. The schema was
   corrected and tested.

2. Food Listing Model Review

   Code0 provided suggestions for quantity validation,
   field naming and indexing. Relevant suggestions were
   incorporated into the model.

3. User Registration API

   Code0 assisted in implementing user registration,
   required field validation, duplicate email checks and
   password hashing. The API was tested using Postman.

4. User Login API

   Code0 assisted in implementing password verification
   and JWT token generation. Login functionality was
   tested using Postman.

5. Authentication Middleware

   Code0 assisted in implementing JWT verification and
   role-based authorization middleware. Protected API
   access was tested using authentication tokens.
6. Express Server Configuration

   Code0 assisted in reviewing the Express server setup,
   application initialization and server startup process.

7. Health Check API Review

   Code0 helped review the health check endpoint and
   explain HTTP request handling and JSON responses.
   The endpoint was verified through the browser.

8. MongoDB Connection Debugging

   Code0 helped identify an issue where the database
   connection function was referenced without being
   invoked. The issue was corrected and the database
   connection was successfully established.
9. Reservation Logic Review

   Code0 assisted in reviewing the reservation controller,
   duplicate reservation prevention, MongoDB transactions
   and available quantity management.

10. Environment Configuration Review

    Code0 assisted in reviewing environment configuration
    files and Git ignore rules to prevent sensitive
    credentials from being exposed in the repository.

ChatGPT was also used for implementation assistance,
debugging and README preparation.

The application was integrated and its main workflow
was tested manually during development.

## Testing

The application was tested using Postman and the browser.

The following main functionalities were tested:

- User login
- Food listing creation
- Retrieving available food listings
- Food reservation
- Automatic available quantity reduction
- Viewing reservations
- Updating collection status
- Logout
- Frontend production build

The main restaurant-to-NGO workflow was completed
successfully.

## Current Limitations

- Three frontend ESLint errors related to React Fast Refresh
  and effect usage remain unresolved.
- Comprehensive automated and concurrency testing has
  not been implemented.
- JWT tokens are stored in browser local storage.

## Future Enhancements

- Food listing search and filtering.
- Reservation cancellation.
- Email notifications.
- Location-based food discovery.
- Improved authentication and session management.
- Automated testing.

## Developer

Akshay Chowdary Gottipati

GitHub: https://github.com/Akshay-Chowdary-Gottipati