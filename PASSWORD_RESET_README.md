# Password Reset Functionality

This document describes the complete password reset functionality implemented for the admin panel.

## Features

### 1. Forgot Password
- **Route**: `POST /api/user/forgot-password`
- **Component**: `ForgotPassword.jsx`
- **Description**: Allows users to request a password reset by entering their email address
- **Security**: Returns the same message whether email exists or not (prevents email enumeration)

### 2. Reset Password
- **Route**: `POST /api/user/reset-password`
- **Component**: `ResetPassword.jsx`
- **Description**: Allows users to set a new password using a secure token
- **Security**: Token expires in 10 minutes, single-use only

### 3. Change Password
- **Route**: `POST /api/user/change-password`
- **Component**: `ChangePassword.jsx`
- **Description**: Allows logged-in users to change their password
- **Security**: Requires current password verification

### 4. Verify Reset Token
- **Route**: `GET /api/user/verify-reset-token/:token`
- **Description**: Validates reset tokens before showing the reset form

## Password Requirements

- Minimum 6 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number

## Security Features

1. **Token Security**:
   - Tokens are hashed using SHA-256 before storage
   - Tokens expire in 10 minutes
   - Tokens are single-use (deleted after successful reset)

2. **Email Security**:
   - Same response for existing/non-existing emails
   - Reset links are only valid for 10 minutes

3. **Password Security**:
   - Strong password requirements
   - Current password verification for changes
   - Passwords are hashed using bcrypt

## Usage

### For Users

1. **Forgot Password**:
   - Go to admin login page
   - Click "Forgot your password?"
   - Enter email address
   - Check email for reset link (or console in development)

2. **Reset Password**:
   - Click the reset link from email
   - Enter new password (must meet requirements)
   - Confirm new password
   - Click "Reset Password"

3. **Change Password** (Logged-in users):
   - Go to About page in admin panel
   - Scroll to "Change Password" section
   - Enter current password
   - Enter new password (must meet requirements)
   - Confirm new password
   - Click "Change Password"

### For Developers

1. **Development Mode**:
   - Reset URLs are logged to console
   - No actual emails are sent
   - Reset URLs are included in API response

2. **Production Mode**:
   - Implement actual email service in `server/services/emailService.js`
   - Configure email credentials in environment variables
   - Reset URLs are not included in API response

## Environment Variables

```env
CLIENT_URL=http://localhost:3000  # Frontend URL for reset links
NODE_ENV=development              # Environment mode
EMAIL_USER=your-email@domain.com # Email service credentials (production)
EMAIL_PASS=your-email-password   # Email service credentials (production)
```

## API Endpoints

### POST /api/user/forgot-password
```json
{
  "email": "user@example.com"
}
```

**Response**:
```json
{
  "message": "If an account with that email exists, a password reset link has been sent.",
  "resetUrl": "http://localhost:3000/admin/reset-password?token=..." // Only in development
}
```

### POST /api/user/reset-password
```json
{
  "token": "reset-token-from-email",
  "newPassword": "NewPassword123"
}
```

**Response**:
```json
{
  "message": "Password has been reset successfully"
}
```

### POST /api/user/change-password
```json
{
  "currentPassword": "CurrentPassword123",
  "newPassword": "NewPassword123"
}
```

**Response**:
```json
{
  "message": "Password changed successfully"
}
```

### GET /api/user/verify-reset-token/:token
**Response**:
```json
{
  "message": "Token is valid"
}
```

## Database Schema

The User model has been updated with password reset fields:

```javascript
{
  // ... existing fields
  passwordResetToken: String,      // Hashed reset token
  passwordResetExpires: Date,      // Token expiration time
}
```

## Components

### ForgotPassword.jsx
- Email input form
- Success/error messaging
- Back to login navigation

### ResetPassword.jsx
- New password input with requirements
- Password confirmation
- Token validation
- Success/error messaging

### ChangePassword.jsx
- Current password input
- New password input with requirements
- Password confirmation
- Success/error messaging

## Security Considerations

1. **Rate Limiting**: Consider adding rate limiting to prevent abuse
2. **Email Verification**: Consider requiring email verification before allowing password resets
3. **Audit Logging**: Consider logging password reset attempts for security monitoring
4. **Token Cleanup**: Consider implementing a cleanup job to remove expired tokens

## Testing

1. **Development Testing**:
   - Check console for reset URLs
   - Test with valid/invalid tokens
   - Test password requirements

2. **Production Testing**:
   - Test email delivery
   - Test token expiration
   - Test security measures

## Troubleshooting

1. **Reset link not working**:
   - Check if token has expired (10 minutes)
   - Check if token has already been used
   - Verify URL format

2. **Email not received**:
   - Check spam folder
   - Verify email service configuration
   - Check console logs in development

3. **Password requirements not met**:
   - Ensure password meets all requirements
   - Check client-side validation
   - Verify server-side validation
