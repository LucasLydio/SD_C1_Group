# SD_C1_Grupo — Ciclo 01 (Cliente/Servidor)

## Objetivo
Frontend simples com tela de login e backend com validação de usuário e senha em variáveis estáticas (sem banco de dados).

## Estrutura
```
SD_C1_Grupo/
├─ README.md
├─ frontend/
└─ backend/
```

## Credenciais (estáticas)
- Usuário: `admin`
- Senha: `1234`

## Como executar

> Requisitos: Node.js 18+ (recomendado 20+).

### 1) Backend
Em um terminal:
```bash
cd SD_C1_Grupo/backend
node server.js
```
Opcional (equivalente): `npm start`

Backend: `POST http://127.0.0.1:3000/login`

### 2) Frontend
Em outro terminal:
```bash
cd SD_C1_Grupo/frontend
node server.js
```
Abra no navegador: `http://127.0.0.1:5500`

## API

### POST `/login`
- **200 OK**: credenciais corretas
- **401 Unauthorized**: credenciais inválidas
- **400 Bad Request**: requisição incorreta (ex.: body inválido)

Body (JSON):
```json
{ "username": "admin", "password": "1234" }
```

## Testes rápidos (PowerShell)
Com o backend rodando:
```bash
curl.exe -i -X POST "http://127.0.0.1:3000/login" -H "Content-Type: application/json" -d "{ \"username\": \"admin\", \"password\": \"1234\" }"
curl.exe -i -X POST "http://127.0.0.1:3000/login" -H "Content-Type: application/json" -d "{ \"username\": \"admin\", \"password\": \"wrong\" }"
curl.exe -i -X POST "http://127.0.0.1:3000/login" -H "Content-Type: application/json" -d "not-json"
```
