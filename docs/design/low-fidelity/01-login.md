# TaskAura – Login Wireframe

## Screen: Login

**Fidelity:** Low-fidelity  
**Purpose:** Allow registered users to securely access their TaskAura account using their email address and password.

### Wireframe

```text
┌──────────────────────────────────────────────────────────┐
│ TaskAura                         Don't have an account?  │
│                                         Register          │
├──────────────────────────────────────────────────────────┤
│                                                          │
│                  Welcome Back!                           │
│             Sign in to your TaskAura account             │
│                                                          │
│              Email Address                               │
│          ┌──────────────────────────────┐                │
│          │ Enter your email             │                │
│          └──────────────────────────────┘                │
│                                                          │
│              Password                                    │
│          ┌──────────────────────────────┐                │
│          │ Enter your password          │                │
│          └──────────────────────────────┘                │
│                                                          │
│          ┌──────────────────────────────┐                │
│          │            Login             │                │
│          └──────────────────────────────┘                │
│                                                          │
│             Don't have an account? Register              │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

### Main Elements

- TaskAura branding.
- Email address input field.
- Password input field.
- Login button.
- Link to the registration page.

### Authentication Approach

TaskAura will use email-and-password authentication without third-party OAuth login.

The backend will verify user credentials against the stored account information. Passwords will be securely hashed, and JWT authentication will be used to manage authenticated sessions and protect application routes.