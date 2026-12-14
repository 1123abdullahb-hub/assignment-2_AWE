# Assignment 2 - CampusConnect Security Controls

This submission contains two independent Node.js and Express.js projects.

| Folder | Practical task | Port |
|---|---|---:|
| [TASK-1](TASK-1/) | Login protection with SQLite and prepared queries | 3001 |
| [TASK-2](TASK-2/) | Secure profile-picture uploads with Multer | 3002 |

The applications use plain HTML with a small amount of local CSS.

## Run both applications

### Recommended: one command

Linux or macOS:

```bash
chmod +x run.sh
./run.sh
```

The script installs missing dependencies, starts both servers, and stops both when you press `Ctrl+C`.

### Run manually

```bash
cd TASK-1
npm install
npm start
```

Open http://localhost:3001.

In a second terminal:

```bash
cd TASK-2
npm install
npm start
```

Open http://localhost:3002.

## Part A - Security Measures and Tools

### Q1

1. **Prepared/parameterized SQL queries**
   - Purpose: keep student-entered username and password values separate from SQL syntax.
   - Risk protected: SQL injection.
   - Application: Task 1 applies `?` placeholders in the secure login route.

2. **Multer with file validation**
   - Purpose: control accepted uploads and limit uploaded data.
   - Risk protected: malicious executable uploads, unsupported formats, denial-by-large-upload, and public exposure.
   - Application: Task 2 uses Multer's `fileFilter`, MIME and extension checks, a 2 MB size limit, random filenames, and private storage.

### Q2

- **Login:** parameterized SQLite queries protect credentials and prevent SQL syntax supplied through the login form from changing the database query.
- **File uploads:** Multer's MIME/extension filter allows only JPG/PNG, `limits.fileSize` rejects files above 2 MB, random UUID filenames prevent filename collisions and original-name control, and private storage prevents direct public access.

## Test evidence

The following API results were obtained while both servers were running locally.

### Task 1

- Valid secure login: HTTP `200`, `success: true`
- Incorrect secure password: HTTP `200`, `success: false`
- Secure SQL-injection string: HTTP `200`, `success: false`
- Insecure SQL-injection demonstration: HTTP `200`, `success: true`

### Task 2

- Valid PNG: HTTP `201`, `success: true`
- Unsupported text file: HTTP `400`, rejection message returned
- 2 MB-plus file: HTTP `413`, size-limit message returned