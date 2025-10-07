# Express Prisma App

This project is a simple Express application built with TypeScript and Prisma. It serves as a starting point for building RESTful APIs with user management functionality.

## Getting Started

1. **Clone the repository:**

   ```
   git clone https://github.com/patch-demon/express-prisma-app
   cd express-prisma-app
   ```

2. **Install dependencies:**

   ```
   npm install
   ```

3. **Set up the database:**
   Make sure to configure your database connection in the `prisma/schema.prisma` file, then run:

   ```
   npx prisma migrate dev --name init
   ```

4. **Run the application:**
   ```
   npm run dev
   ```

## API Endpoints

- **Users**
  - `GET /users` - Retrieve all users
  - `POST /users` - Create a new user
  - `PUT /users/:id` - Update an existing user

## Contributing

Feel free to submit issues or pull requests to improve the project.
