async function post(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  console.log(response.status, await response.text());
}

(async () => {
  await post("http://localhost:3001/login/secure", {
    username: "alice",
    password: "student123"
  });
  await post("http://localhost:3001/login/secure", {
    username: "alice",
    password: "wrong"
  });
  await post("http://localhost:3001/login/secure", {
    username: "' OR 1=1 --",
    password: "anything"
  });
})();
