# PostgreSQL + Sequelize Node.js App

Implementation of the task: **Set up a PostgreSQL database and connect it using Sequelize in a Node app.**

## Project Structure

```text
sequelize-postgres-task/
├── config/
│   └── database.js    # Sequelize connection configuration
├── models/
│   └── Task.js        # Task model definition
├── .env.example       # Environment variables template
├── index.js           # Entry point with create & fetch operations
├── package.json       # Project dependencies and scripts
└── README.md          # Setup instructions
```

## Setup & Execution Steps

### 1. Install PostgreSQL and Create a Database
Make sure PostgreSQL is installed and running on your machine. Open `psql` or pgAdmin and create the database:
```sql
CREATE DATABASE task_manager_db;
```

### 2. Install Dependencies
Navigate to the project folder and install the required npm packages (`sequelize`, `pg`, `pg-hstore`, `dotenv`):
```bash
npm install
```

### 3. Configure Environment Variables
Copy `.env.example` to `.env` and update your PostgreSQL credentials:
```bash
cp .env.example .env
```

### 4. Run the Application
Execute the script to authenticate the connection, sync the `Task` model, insert records, and fetch/log the results:
```bash
npm start
```
