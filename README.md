# 🔐 Security Best Practices (secbestprac)

A secure authentication and user profile management system built with **Next.js**, **MongoDB**, **Express**, and **TypeScript**, featuring local login, Google OAuth, encrypted user data, and strict validation rules.

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/karlnorman/secbestprac.git
cd my-authauth
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create `.env.local`

```bash
cp .env.example .env.local
```

Fill in the required environment variables:

- `MONGODB_URI`
- `NEXTAUTH_SECRET`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`

### 4. Run the development server

```bash
npm run dev
```

---

## 🧪 Input Validation Techniques

- Uses `express-validator` to validate user input:
  - Emails: `.isEmail()`
  - Passwords: `.isLength({ min: 8 })`
  - Strings: `.trim().escape()` or sanitized via `sanitize-html`
- Custom sanitizers used for tags and file input checks

### Example:

```ts
body("email").isEmail();
body("password").isLength({ min: 8 });
```

---

## 🛡 Output Encoding Methods

- All user inputs displayed on the frontend are encoded using `validator.escape()` or React’s default JSX escaping to prevent XSS.
- Optional server-side sanitization with `sanitize-html` before storage.

---

## 🔐 Encryption Techniques

- Passwords are hashed using `bcryptjs` with a salt factor of 12:

```ts
const hashed = await bcrypt.hash(password, 12);
```

- Sessions and JWTs are secured with:
  - `NEXTAUTH_SECRET`
  - Secure cookies (`HttpOnly`, `SameSite=Strict`)
  - OAuth tokens are encrypted and stored in MongoDB

---

## 📦 Dependency Management

- Dependencies declared in `package.json`
- Weekly GitHub Actions audit via `.github/workflows/dependency-audit.yml`
- Auto-dependency updates via `dependabot.yml`
- `npm audit` run weekly to detect vulnerable packages

---

## 📘 Lessons Learned

### Challenges Faced:

- Handling XSS without stripping all formatting
- Avoiding breaking updates during dependency upgrades
- Merging secure HTTPS setup with existing authentication routes

### How They Were Solved:

- Used `sanitize-html` with strict config to balance security and usability
- Introduced GitHub Actions and Dependabot for safe updates
- Merged security headers (`helmet`) with custom HTTPS server

---

## 📹 Demo Video Guide (To Record)

/public/phase3.mp4

## Reflection Checkpoints

Part B: Design a Secure User Profile Update Form

- Improper input validation can lead to serious vulnerabilities such as:
  Cross-Site Scripting (XSS): when malicious scripts are saved and executed on the frontend.
- Injection attacks (e.g., NoSQL/SQL injection): when untrusted input is used in database queries.
- Broken data integrity: allowing users to input malformed or dangerous values (e.g., HTML, JavaScript, binary content) that can crash or corrupt the application.
- Output encoding converts characters like <, >, ", and ' into their safe HTML equivalents (&lt;, &gt;, etc.), which prevents browsers from interpreting them as executable code. This ensures that even if a user enters <script>alert('XSS')</script>, it will display as plain text, not run as a script.
- One challenge was encrypting and decrypting sensitive fields like emails and bios without breaking functionality like user login or display.
  To resolve this:
  - I used Node's crypto module for AES encryption.
  - I stored encrypted values in the database and decrypted them only when necessary (e.g., displaying the profile).
  - I securely managed the encryption key using environment variables, and ensured HTTPS was enabled to protect data in transit.

Part C: Update Third-Party Software and Libraries

- it is risky to use outdated third-party libraries as the may contain:
  _ Unpatched vulnerabilities (e.g., XSS, SQLi, SSRF)
  _ Deprecated methods that can break with newer Node.js versions \* No support for security fixes
- automation help with dependency management by:
  _ Reducesing manual oversight
  _ Ensuring critical patches are applied ASAP \* Preventing drift between development and production environments
- we can mitigate automation risks by pinning versions, testing updates in a staging branch, and using npm audit fix --force only when safe.

Part D: Test and Debug

- Which vulnerabilities were most challenging to address?

  - NoSQL injection is trickier than SQL because it’s more subtle and less known. Without type enforcement, objects can sneak into queries.
  - XSS is manageable in React (because of JSX auto-escaping), but risks increase when dealing with dangerouslySetInnerHTML, custom components, or third-party UI libraries.

  * Recommended Tools:
    - OWASP ZAP – automated web vulnerability scanner.
    - npm packages like xss, validator, sanitize-html – for cleaning inputs.
    - Helmet.js – already in use in your server.ts for setting secure headers (CSP, X-Frame-Options, etc.).

## 👨‍💻 Author

Karl Norman Alonzo
