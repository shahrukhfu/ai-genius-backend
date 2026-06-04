<p align="center">
  <img src="./header.svg" width="100%" alt="AI-Genius Banner">
</p>

# AI-Genius Backend Subsystem
### Stateless Authentication & Authorization Core

This repository hosts the secure, stateless authentication and authorization backend subsystem for the AI-Genius SaaS platform. It serves the pre-existing frontend UI files dynamically and implements JSON Web Token (JWT) credentials management with silent refresh tokens.

Repository Link: [https://github.com/shahrukhfu/ai-genius-backend.git](https://github.com/shahrukhfu/ai-genius-backend.git)

---

## Technical Badges

<p align="left">
  <a href="https://github.com/shahrukhfu/ai-genius-backend.git">
    <img src="https://img.shields.io/badge/System_Status-Online-4cd7f6?style=for-the-badge&labelColor=131314" alt="System Status">
  </a>
  <a href="https://nodejs.org">
    <img src="https://img.shields.io/badge/Engine-Node.js_v18%2B-d0bcff?style=for-the-badge&labelColor=131314" alt="Engine Node">
  </a>
  <a href="https://expressjs.com">
    <img src="https://img.shields.io/badge/Framework-Express_v4-ecedff?style=for-the-badge&labelColor=131314" alt="Express Framework">
  </a>
  <a href="https://jwt.io">
    <img src="https://img.shields.io/badge/Tokens-JWT_Stateless-4cd7f6?style=for-the-badge&labelColor=131314" alt="JWT Tokens">
  </a>
</p>

---

## Interactive Flow Chart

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

## Interactive Setup & Testing Drawers

Expand the tabs below to explore instructions, accounts, and testing procedures.

<details>
<summary><b>1. Default Testing Accounts</b></summary>

The system is seeded with three testing profiles to verify authentication permissions and Role-Based Access Control (RBAC):

| Identity Vector (Email) | Password | Role | Access Level |
| :--- | :--- | :--- | :--- |
| **admin@ai-genius.com** | admin123 | Admin | Full Access (Can purge system cache) |
| **premium@ai-genius.com** | premium123 | Premium_User | Standard + DALL-E 3 Image Generation |
| **free@ai-genius.com** | free123 | Free_User | Standard (GPT-4 Text generation only) |

</details>

<details>
<summary><b>2. Installation & Quick Start</b></summary>

Follow these steps to launch the server environment locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/shahrukhfu/ai-genius-backend.git
   cd ai-genius-backend
   ```
2. Install npm dependencies:
   ```bash
   npm install
   ```
3. Initialize the environment configuration:
   ```bash
   copy .env.example .env
   ```
4. Start the server in production mode:
   ```bash
   npm start
   ```
5. Start the server in hot-reload development mode:
   ```bash
   npm run dev
   ```

</details>

<details>
<summary><b>3. How to Test Token Expiration & Silent Refresh</b></summary>

To visually witness the stateless token refresh flow in action:

1. Open your local `.env` configuration file.
2. Modify the expiration setting to: `ACCESS_TOKEN_EXPIRY=10s`.
3. Save the file. The server will restart.
4. Navigate to `http://localhost:5000` and login as `premium@ai-genius.com` / `premium123`.
5. Wait 10 seconds on the dashboard page.
6. Click **Generate** under `GPT-4 Turbo (Lite)`.
7. Observe the **System Activity** terminal console in the footer. You will see:
   ```text
   Access Token Expired -> Silently hitting /api/auth/refresh
   New Access Token received
   Request Sent: GET /api/ai/free-model
   ```
   The access token is silently renewed in the background and the request completes without interrupting the user.

</details>

<details>
<summary><b>4. How to Test RBAC (403 Access Denial)</b></summary>

To verify route protection and authorization restrictions:

1. Login as `free@ai-genius.com` / `free123`.
2. Under `DALL-E 3 Ultra` (Premium Model), write a prompt and click send.
3. You will receive an **Access Denied** warning banner.
4. Look at the footer console, which will capture and append:
   ```text
   403 Forbidden captured - Role insufficient
   ```
5. Try navigating directly to `http://localhost:5000/admin`. The client-side filter will capture that your role is `Free_User`, alert you, and redirect you back to `/dashboard`.

</details>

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
├── header.svg                  # Animated SVG banner
├── package.json                # Project script execution and dependencies
├── README.md                   # System documentation
└── server.js                   # Application startup entry point
```

---

## API Documentation

Click on the controllers below to expand the interactive request/response payload specifications.

<details>
<summary><b>POST /api/auth/login</b></summary>

### Request Body (JSON)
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
<summary><b>POST /api/auth/refresh</b></summary>

### Headers
Automatically transmits browser cookies containing `refreshToken`.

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
<summary><b>POST /api/auth/logout</b></summary>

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
<summary><b>GET /api/ai/free-model</b></summary>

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
<summary><b>POST /api/ai/premium-model</b></summary>

### Headers
```text
Authorization: Bearer <accessToken>
```

### Request Body (JSON)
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
<summary><b>DELETE /api/ai/purge-cache</b></summary>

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

Import it into Postman to execute the queries. The authentication login request stores variables dynamically to automate the bearer verification across consecutive API calls.
