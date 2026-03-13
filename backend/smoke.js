const { createServer } = require("./app");

async function assertStatus(url, status, body) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: body == null ? undefined : JSON.stringify(body),
  });

  if (res.status !== status) {
    const text = await res.text().catch(() => "");
    throw new Error(`Expected HTTP ${status}, got ${res.status}. Body: ${text}`);
  }
}

async function main() {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const url = `http://127.0.0.1:${port}/login`;

  try {
    await assertStatus(url, 200, { username: "admin", password: "1234" });
    await assertStatus(url, 401, { username: "admin", password: "wrong" });
    await assertStatus(url, 400, null);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }

  console.log("Smoke test OK");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

