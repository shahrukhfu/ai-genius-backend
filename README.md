<svg width="100%" height="100" xmlns="http://www.w3.org/2000/svg">
  <style>
    .title { font: bold 26px 'Geist', 'Segoe UI', sans-serif; fill: #d0bcff; }
    .subtitle { font: 11px 'JetBrains Mono', monospace; fill: #4cd7f6; letter-spacing: 3px; }
    .status { font: bold 10px 'JetBrains Mono', monospace; fill: #4cd7f6; }
    .pulse-dot { fill: #4cd7f6; animation: pulse 2s infinite ease-in-out; }
    .border-glow { stroke: #4cd7f6; animation: border-pulse 4s infinite alternate; }
    @keyframes pulse {
      0%, 100% { opacity: 0.3; transform: scale(1); }
      50% { opacity: 1; transform: scale(1.2); }
    }
    @keyframes border-pulse {
      0% { opacity: 0.2; }
      100% { opacity: 0.6; }
    }
  </style>
  <rect width="100%" height="100" rx="12" fill="#0e0e0f" stroke="#2a2a2b" stroke-width="1" />
  <rect class="border-glow" x="1" y="1" width="99.8%" height="98" rx="11" fill="none" stroke-width="1" style="transform-origin: center;" />
  <text x="30" y="45" class="title">AI-Genius Backend Subsystem</text>
  <text x="30" y="70" class="subtitle">STATELESS AUTHENTICATION &amp; AUTHORIZATION CORE</text>
  <circle cx="94%" cy="35" r="5" class="pulse-dot" style="transform-origin: 94% 35%;" />
  <text x="92%" y="50" text-anchor="end" class="status">ALL SYSTEMS OPERATIONAL</text>
</svg>

# AI-Genius Auth & RBAC Core

This repository hosts the secure, stateless authentication and authorization backend subsystem for the AI-Genius SaaS platform. It serves the pre-existing frontend UI files dynamically and implements JSON Web Token (JWT) credentials management with silent refresh tokens.

Repository Link: [https://github.com/shahrukhfu/ai-genius-backend.git](https://github.com/shahrukhfu/ai-genius-backend.git)

---

## Architecture Flow

The backend subsystem utilizes a double-token stateless strategy. Access tokens are short-lived and sent via Headers. Refresh tokens are long-lived and locked inside HTTP-Only cookie jars.

```mermaid
sequenceDiagram
    autonumber
    actor User as Client (Frontend)
    participant Server as Express Server
    participant DB as Mock User DB
    
    User->>Server: POST /api/auth/login (Credentials)
    Server->>DB: Validate user & verify hash (bcrypt)
    DB-->>Server: Verification OK
    Server-->>User: Set Refresh Token Cookie (HTTP-Only) & Send Access Token (JSON)
    
    Note over User, Server: Standard Requests (Using Access Token)
    User->>Server: GET /api/ai/free-model (Authorization: Bearer <token>)
    Server-->>User: JSON Response (Mock Text Generation)
    
    Note over User, Server: Session Expiration & Refresh Flow
    User->>Server: POST /api/ai/premium-model (Expired Access Token)
    Server-->>User: 401 Unauthorized (Expired Signature)
    User->>Server: POST /api/auth/refresh (Sends Cookie)
    Server-->>User: Issue New Access Token
    User->>Server: POST /api/ai/premium-model (New Access Token)
    Server-->>User: JSON Response (Mock Premium Image Asset)
```

---

## Directory Structure

```text
ai-genius-backend/
├── controllers/
│   ├── aiController.js         # AI model route controllers
│   └── authController.js       # Auth token management controllers
├── db/
│   └── mockDb.js               # In-memory database with pre-hashed users
├── middleware/
│   └── authMiddleware.js       # JWT & role verification filters
├── public/
│   ├── admin.html              # Admin monitoring page
│   ├── dashboard.html          # Interactive client workspace dashboard
│   └── index.html              # Authenticated login/register gate
├── routes/
│   ├── aiRoutes.js             # Model endpoints routes
│   └── authRoutes.js           # Security endpoints routes
├── .env                        # Server configuration (gitignored)
├── .env.example                # Blueprint for configuration keys
├── AI_Genius_Auth_Workflow.postman_collection.json # Postman workflow collection
├── package.json                # Project script execution and dependencies
├── README.md                   # System documentation
└── server.js                   # Application startup entry point
```

---

## Setup & Run Instructions

Follow these instructions to launch the system locally.

### Prerequisites
- Node.js installed on your machine.
- Local port 5000 available.

### Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/shahrukhfu/ai-genius-backend.git
   cd ai-genius-backend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Initialize configurations:
   ```bash
   copy .env.example .env
   ```

### Execution
- Start the server in production mode:
  ```bash
  npm start
  ```
- Start the server with hot-reload enabled for development:
  ```bash
  npm run dev
  ```

---

## Default Testing Accounts

The system is seeded with three testing profiles to verify authentication permissions and Role-Based Access Control (RBAC):

| Identity Vector (Email) | Password | Role | Access Level |
| :--- | :--- | :--- | :--- |
| **admin@ai-genius.com** | admin123 | Admin | Full Access (Can purge system cache) |
| **premium@ai-genius.com** | premium123 | Premium_User | Standard + DALL-E 3 Image Generation |
| **free@ai-genius.com** | free123 | Free_User | Standard (GPT-4 Text generation only) |

---

## Interactive API Documentation

Click on the tabs below to expand the interactive details of the exposed API endpoints.

<details>
<summary><b>1. POST /api/auth/login</b></summary>

### Payload (JSON)
```json
{
  "email": "admin@ai-genius.com",
  "password": "admin123"
}
```

### Successful Response Headers
```text
Set-Cookie: refreshToken=eyJhbGci...; Max-Age=604800; HttpOnly; SameSite=Strict
```

### Successful Response Body (JSON)
```json
{
  "status": "success",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-admin",
    "email": "admin@ai-genius.com",
    "role": "Admin"
  }
}
```
</details>

<details>
<summary><b>2. POST /api/auth/refresh</b></summary>

### Payload (Cookie)
Reads `refreshToken` cookie automatically.

### Successful Response Body (JSON)
```json
{
  "status": "success",
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Error Response Body (No cookie / Expired cookie)
```json
{
  "status": "fail",
  "message": "No refresh token provided. Please log in again."
}
```
</details>

<details>
<summary><b>3. POST /api/auth/logout</b></summary>

### Action
Purges and expires the refresh cookie on the client side.

### Response Body
```json
{
  "status": "success",
  "message": "Logged out successfully."
}
```
</details>

<details>
<summary><b>4. GET /api/ai/free-model</b></summary>

### Headers
```text
Authorization: Bearer <accessToken>
```

### Access Permission
All roles (`Admin`, `Premium_User`, `Free_User`).

### Response Body
```json
{
  "status": "success",
  "model": "GPT-4 Turbo (Lite)",
  "output": "[Generated Response for free@ai-genius.com]: Synthesized text completion sequence successful..."
}
```
</details>

<details>
<summary><b>5. POST /api/ai/premium-model</b></summary>

### Headers
```text
Authorization: Bearer <accessToken>
```

### Payload (JSON)
```json
{
  "prompt": "Vibrant space landscape"
}
```

### Access Permission
Only `Premium_User` and `Admin`.

### Response Body (Success)
```json
{
  "status": "success",
  "model": "DALL-E 3 Ultra",
  "output": {
    "imageUrl": "https://lh3.googleusercontent.com/...",
    "dimensions": "4096x4096",
    "style": "Vibrant Glassmorphism",
    "prompt": "Vibrant space landscape"
  }
}
```

### Response Body (Forbidden - e.g. Free_User)
```json
{
  "status": "fail",
  "message": "You do not have permission to perform this action."
}
```
</details>

<details>
<summary><b>6. DELETE /api/ai/purge-cache</b></summary>

### Headers
```text
Authorization: Bearer <accessToken>
```

### Access Permission
Only `Admin`.

### Response Body (Success)
```json
{
  "status": "success",
  "message": "System cache successfully purged. 42.8 GB allocated memory successfully reclaimed across cluster nodes.",
  "purgedBy": "admin@ai-genius.com",
  "timestamp": "2026-06-04T18:00:00.000Z"
}
```
</details>

---

## Postman Collection Testing

A pre-configured Postman workflow collection has been provided at the project root folder: `AI_Genius_Auth_Workflow.postman_collection.json`. 

Import it into Postman to execute the queries synchronously. The authentication login request stores variables dynamically to automate the bearer verification across consecutive API calls.
