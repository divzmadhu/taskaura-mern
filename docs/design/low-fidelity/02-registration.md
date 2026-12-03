# TaskAura – Registration Wireframe

## Screen: Registration

**Fidelity:** Low-fidelity  
**Purpose:** Allow new users to create a TaskAura account using their name, email address, and password.

### Wireframe

```text
┌──────────────────────────────────────────────────────────┐
│ TaskAura                            Already registered?  │
│                                             Login         │
├──────────────────────────────────────────────────────────┤
│                                                          │
│                  Create Account                          │
│             Get started with TaskAura                    │
│                                                          │
│              Full Name                                   │
│          ┌──────────────────────────────┐                │
│          │ Enter your name              │                │
│          └──────────────────────────────┘                │
│                                                          │
│              Email Address                               │
│          ┌──────────────────────────────┐                │
│          │ Enter your email             │                │
│          └──────────────────────────────┘                │
│                                                          │
│              Password                                    │
│          ┌──────────────────────────────┐                │
│          │ Create a password            │                │
│          └──────────────────────────────┘                │
│                                                          │
│          ┌──────────────────────────────┐                │
│          │         Register             │                │
│          └──────────────────────────────┘                │
│                                                          │
│             Already have an account? Login              │
│                                                          │
└──────────────────────────────────────────────────────────┘
```

### Main Elements

- TaskAura branding.
- Full name input field.
- Email address input field.
- Password input field.
- Register button.
- Link to the login page.

### Authentication Approach

TaskAura will use a basic email-and-password authentication system without third-party OAuth login.

User passwords will be securely hashed before storage, and JWT authentication will be used to manage authenticated sessions and protect application routes.