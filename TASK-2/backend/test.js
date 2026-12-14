const fs = require("fs");
const path = require("path");

async function upload(fileName, mimeType, content) {
  const buffer = Buffer.isBuffer(content) ? content : Buffer.from(content);
  const form = new FormData();
  form.append("profilePicture", new Blob([buffer], { type: mimeType }), fileName);

  const response = await fetch("http://localhost:3002/upload/profile", {
    method: "POST",
    body: form
  });
  console.log(fileName, response.status, await response.text());
}

(async () => {
  const png = fs.readFileSync(path.join(__dirname, "fixtures", "valid.png"));
  await upload("valid.png", "image/png", png);
  await upload("notes.txt", "text/plain", "not an image");
  await upload("large.png", "image/png", Buffer.alloc(2 * 1024 * 1024 + 1));
})();
