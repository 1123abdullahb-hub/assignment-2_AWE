# Task 1 - Protect the Login System

## Run

### From this folder

```bash
cd TASK-1
npm install
npm start
```

Open http://localhost:3001.

### From the project root

```bash
chmod +x run.sh
./run.sh
```

To stop the server, press `Ctrl+C`.

## Interface

The page includes:

- A small card-style layout with local CSS.
- A secure/insecure implementation selector.
- Username and password fields.
- A response panel showing HTTP status and JSON output.

## What is implemented

- `frontend/index.html` provides a plain-HTML login interface.
- `backend/server.js` provides both an intentionally insecure route and a prepared-query route.
- SQLite demo users:
  - `alice / student123`
  - `bilal / campus456`

## Security demonstration

### Normal login

Use username `alice` and password `student123` with **Secure** selected. The server returns success.

### SQL injection attempt

Select **Insecure** and enter username `' OR 1=1 --` with any password. The unsafe SQL may return a user without valid credentials.

Select **Secure** and enter the same value. It is returned as literal username text and no login occurs.

### Automated API test

With the server running in another terminal:

```bash
npm test
```

The secure test verifies a valid login, an incorrect password, and an injection string.

## How the control protects it

The secure endpoint uses SQLite placeholders (`?`) and passes values as a separate parameter array. SQLite therefore treats credentials as data instead of executable SQL. This prevents quote characters and SQL syntax in submitted input from changing the query.
