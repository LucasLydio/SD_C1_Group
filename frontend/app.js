const BACKEND_URL = "http://127.0.0.1:3000/login";

const form = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const submitBtn = document.getElementById("submitBtn");
const result = document.getElementById("result");

function setResult(type, message) {
  result.classList.remove("ok", "error");
  if (type) result.classList.add(type);
  result.textContent = message || "";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  setResult(null, "");

  const username = usernameInput.value.trim();
  const password = passwordInput.value;

  if (!username || !password) {
    setResult("error", "Preencha usuário e senha.");
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = "Enviando...";

  try {
    const response = await fetch(BACKEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json().catch(() => ({}));
    if (response.ok) {
      setResult("ok", data.message || "Sucesso!");
    } else {
      setResult("error", data.error || `Erro HTTP ${response.status}`);
    }
  } catch (err) {
    setResult("error", "Falha ao conectar no backend. Ele está rodando?");
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Entrar";
  }
});

