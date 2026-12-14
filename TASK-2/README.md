# Task 2 - Protect the File Upload Functionality

## Run

### From this folder

```bash
cd TASK-2
npm install
npm start
```

Open http://localhost:3002.

### From the project root

```bash
chmod +x run.sh
./run.sh
```

To stop the server, press `Ctrl+C`.

## Interface

The page includes:

- A small card-style layout with local CSS.
- A file chooser restricted in the browser to JPG and PNG.
- An upload button.
- A response panel showing HTTP status and JSON output.

## Security controls

- Multer accepts only `.jpg`, `.jpeg`, and `.png` extensions.
- Multer checks the submitted MIME type against `image/jpeg` and `image/png`.
- The maximum upload size is 2 MB.
- Disk filenames use `crypto.randomUUID()` plus the approved extension.
- Files are written below `uploads/private`, which is not configured as a static/public directory.
- `/files/:filename` exposes only UUID-style image filenames and prevents directory traversal.

## Test cases

Use the browser form to test:

1. A valid JPG or PNG smaller than 2 MB.
2. A `.txt` or other unsupported file.
3. A PNG or JPG larger than 2 MB.

The API uses `201` for success, `400` for an invalid file type, and `413` for an oversized file.

## Automated API test

With the server running:

```bash
npm test
```

Before running it, place a valid PNG at `backend/fixtures/valid.png`.

## How the controls protect it

The file filter rejects unsupported formats and Multer's size limit rejects oversized uploads before they are retained. UUID filenames prevent collisions and uncontrolled original names. Private disk storage prevents direct public URL access; the server returns files only through a tightly validated filename route.
