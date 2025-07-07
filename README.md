Implementing Authentication and Authorization Mechanisms


1. Setting Up the Repository -

Prerequisites:
    Node.js
    Atlas MongoDB
    .env.local with environment variables

Installation:
    Use terminal >
        git clone https://github.com/your-username/your-repo-name.git
        cd your-repo-name
        npm install

Environment Variables:
    MONGODB_URI=your_mongodb_connection_uri
    NEXTAUTH_SECRET=your_256bit_base64_secret
    GOOGLE_CLIENT_ID=your_google_client_id
    GOOGLE_CLIENT_SECRET=your_google_client_secret
    EMAIL_USER=your_email@example.com
    EMAIL_PASS=your_email_app_password
    NEXTAUTH_URL=http://localhost:3000

Generate a 256-bit secret (base64 format) by using:
    terminal >
    openssl rand -base64 32

Run the App
    terminal > 
    npm run dev


2. Authentication Mechanisms

    Local Authentication
        - Users can register using their email and password.
        - Passwords are hashed via bcryptjs before storage.
        - JWT-based session management using NextAuth.js.
    Google Single Sign-On (SSO)
        - Configured using next-auth with GoogleProvider.
        - First-time SSO users are auto-registered in the DB.
    🔁 Session Strategy
        - Uses JWT strategy with next-auth.
        - JWT contains custom claims: id, email, and role.
    Password Reset
        - Secure token-based reset link via email.
        - Reset tokens are hashed and stored in MongoDB with 1-hour expiry.
        - Uses crypto, nodemailer, and a /reset-password/[token] route.

3. Role-Based Access Control (RBAC)

        Roles:  
        - admin: Can access /admin dashboard and manage users/events.
        - user: Can view protected user pages like /profile.
        - unauthenticated: Can access public pages only.
        Protected Routes
            Access is validated in:
                Frontend: useSession, useEffect, and client-side redirect logic.
                Backend: Middleware and token inspection in NextAuth callbacks.

4. Lessons Learned

        Challenges                                  Solutions Implemented
        Reset tokens were not validating            Fixed schema field mismatches (userId, expiresAt)
        Email autofill persisted                    Explicitly set autoComplete="off" on input fields
        Route /reset-password/[token] showed 404    Ensured folder and file were named properly and App Router handled dynamic segments
        JWT encryption made tokens unreadable       Temporarily disabled jwt.encryption in NextAuth.js config during debugging

In Summary, this project demonstrates how to implement a secure and flexible authentication system using modern tools with a focus on
clean role separation, security best practices, and developer experience and maintainability.


Reflection Checkpoints:

Part A. Design a Secure Authentication System
    I chose to implement both local authentication (email and password) and Google Single Sign-On (SSO) using NextAuth.js. I thought this approach balances security and usability—users have the flexibility to choose their preferred login method. I used bcryptjs to securely hash passwords and implemented a token-based password reset system for account recovery. Drawing from previous projects where SSO reduced friction for users and password management introduced complexity, I wanted to ensure that security mechanisms like hashing, token expiry, and secure session storage were in place without compromising user experience.

Part B: Control Access with Role-Based Permissions
    I structured my access control system with two primary roles: "User" and "Admin". Roles are stored in both the database and JWT payload for efficient validation. Middleware is used to restrict access to protected routes like /admin and /profile, ensuring only authorized users can view or interact with specific pages. A key challenge was balancing security with usability—too much restriction made the app feel rigid, while too little risked exposure. I chose a simple role system to reduce complexity and ensure a smoother user experience while maintaining clear boundaries between general and administrative privileges.

Part C: Implement JSON Web Tokens (JWT) 
    I chose to store JWTs in HttpOnly cookies to reduce the risk of XSS attacks and prevent client-side script access. This approach prioritized security over convenience, as it limited token exposure in the browser. I set a 1-hour token expiry and avoided implementing token refresh logic for simplicity during this phase, relying instead on short sessions and re-authentication. A major challenge was debugging encrypted tokens during development—eventually resolved by temporarily disabling encryption to inspect payloads. The trade-off between secure storage and developer convenience required careful handling to ensure both safety and usability.

Part D: Mitigate Security Risks
    I identified key session-related risks such as CSRF, session fixation, and brute force attacks. To address them, I secured session cookies using the Secure, HttpOnly, and SameSite attributes, and enforced a 1-hour session timeout. I implemented CSRF protection through middleware and added basic rate limiting to deter login abuse. A major challenge was handling session regeneration after login to prevent fixation while maintaining a seamless user experience. Balancing strong session security with usability required careful configuration, especially during local development where secure cookies can behave differently.

Part E: Test and Debug Security
    To test the strength of my authentication system, I conducted both manual and autemated tests for local and SSO logins, logout flows, and password reset. I verified password hashing, enforced access control by role, and ensured token integrity. I simulated common attacks like token tampering, session hijacking, and unauthorized access to admin routes. One challenge I encountered was token expiration handling, which I resolved by improving error feedback and redirect logic. I prioritized errors based on potential security impact and user friction, focusing first on blocking unauthorized access before refining the user experience.
    