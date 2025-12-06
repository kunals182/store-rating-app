# Store Rating Application

A full-stack web application designed to manage stores, users, and ratings. This system features a robust Admin Dashboard for management, a specific Store Owner view for analytics, and a general User interface for browsing and rating stores.

## 🚀 Features

### 👑 Admin Role
*   **User Management**: View, sort, search, create, and edit user accounts.
*   **Store Management**: Create new stores and update existing store details.
*   **Analytics**: View system-wide statistics (Total Users, Total Stores, Total Ratings).
*   **Monitoring**: See "Store Rating" for Store Owners directly in the user list.

### 🏪 Store Owner Role
*   **Dedicated Dashboard**: View analytics specific to their own store.
*   **Metrics**: Track Average Rating and Total Review count.
*   **Customer Feedback**: View a detailed history of recent ratings with customer details.
*   **Account Security**: Update personal password.

### 👤 User Role
*   **Browsable Store List**: View all stores in a grid layout.
*   **Search**: Filter stores by name or address.
*   **Rating System**: Submit 1-5 star ratings for stores.
*   **Live Updates**: See average ratings update in real-time.

## 🛠️ Technology Stack

### Backend
*   **Node.js & Express**: API server framework.
*   **Prisma ORM**: Database management (PostgreSQL/MySQL).
*   **JWT**: Secure authentication and role-based authorization.
*   **Bcrypt**: Password hashing.

### Frontend
*   **React (Vite)**: Fast, modern UI library.
*   **TypeScript**: Type safety for scalable code.
*   **Tailwind CSS**: Utility-first styling for a clean, responsive design.
*   **React Query (TanStack Query)**: Efficient server state management and caching.
*   **React Hook Form**: Performant form validation.
*   **Lucide React**: Modern icons.

## ⚙️ Installation & Setup

### Prerequisites
*   Node.js (v16+)
*   npm or yarn
*   PostgreSQL or MySQL database

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/store-rating-app.git
cd store-rating-app
```

### 2. Backend Setup
Navigate to the backend directory and install dependencies:
```bash
cd backend
npm install
```

Configure Environment Variables:
Create a `.env` file in the `backend` folder:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/store_db"
JWT_SECRET="your_super_secret_key"
PORT=4000
```

Run Database Migrations:
```bash
npx prisma migrate dev --name init
```

Start the Server:
```bash
npm run dev
```
The backend will run on `http://localhost:4000`.

### 3. Frontend Setup
Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
npm install
```

Start the Application:
```bash
npm run dev
```
The frontend will run on `http://localhost:5173` (or similar).

## 🔑 Default Roles & Seeds
To create an initial Admin user, you can run the seed script (if available) or use the provided helper script:

```bash
# In backend directory
npx ts-node make_admin.ts
```

## 📝 API Endpoints

| Method | Endpoint | Description | Access | 
|Params|
|---|---|---|---|---|
| POST | `/auth/login` | User login | Public |
| GET | `/stores` | Get all stores | Authenticated |
| POST | `/stores` | Create a store | Admin |
| GET | `/users` | Get all users | Admin |
| PUT | `/users/password`| Update password | Authenticated |
| POST | `/ratings` | Submit a rating | Authenticated |

## 🤝 Contributing
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
