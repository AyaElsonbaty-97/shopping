# Authentication API Implementation

This implementation provides complete solutions for authentication operations using the e-commerce API, including password changes and token verification.

## Files Created/Modified

### 1. Interface Definition
- `src/interfaces/changePassword.ts` - TypeScript interfaces for request and response types

### 2. API Function
- `src/auth.ts` - Added `changePassword` function following the existing authentication pattern

### 3. React Component
- `src/components/ChangePassword/ChangePasswordForm.tsx` - Complete form component for password change
- `src/components/ChangePassword/index.ts` - Export file for easy importing

## Usage

### Using the API Function Directly

```typescript
import { changePassword } from '@/auth';
import { useSession } from 'next-auth/react';

export default function MyComponent() {
  const { data: session } = useSession();

  const handlePasswordChange = async () => {
    const passwordData = {
      currentPassword: 'oldPassword123',
      password: 'newPassword123',
      rePassword: 'newPassword123'
    };

    if (!session?.token) {
      console.error('No authentication token found');
      return;
    }

    try {
      const result = await changePassword(passwordData, session.token);

      if ('status' in result && result.status === 'success') {
        console.log('Password changed successfully!');
      } else {
        console.error('Failed to change password:', result.message);
      }
    } catch (error) {
      console.error('Error changing password:', error);
    }
  };

  return (
    <button onClick={handlePasswordChange}>
      Change Password
    </button>
  );
}
```

### Using the Complete Form Component

```typescript
import ChangePasswordForm from '@/components/ChangePassword';

export default function ProfilePage() {
  return (
    <div>
      <h1>Profile Settings</h1>
      <ChangePasswordForm />
    </div>
  );
}
```

## API Details

- **Endpoint**: `https://ecommerce.routemisr.com/api/v1/users/changeMyPassword`
- **Method**: PUT
- **Headers**:
  - `Content-Type: application/json`
  - `token: <user_auth_token>`
- **Body**:
  ```json
  {
    "currentPassword": "string",
    "password": "string",
    "rePassword": "string"
  }
  ```

## Response Types

### Success Response
```typescript
{
  "message": "success",
  "status": "success"
}
```

### Error Response
```typescript
{
  "statusMsg": "error",
  "message": "Error description"
}
```

## Requirements

- User must be authenticated with NextAuth.js
- Valid authentication token must be present in session
- Current password must be correct
- New password and confirmation must match

## Token Verification

### Using the verifyToken Function

```typescript
import { verifyToken } from '@/auth';
import { useSession } from 'next-auth/react';

export default function MyComponent() {
  const { data: session } = useSession();

  const handleTokenVerification = async () => {
    if (!session?.token) {
      console.error('No authentication token found');
      return;
    }

    try {
      const result = await verifyToken(session.token);

      if ('status' in result && result.status === 'success') {
        console.log('Token is valid!');
      } else {
        console.error('Token verification failed:', result.message);
      }
    } catch (error) {
      console.error('Error verifying token:', error);
    }
  };

  return (
    <button onClick={handleTokenVerification}>
      Verify Token
    </button>
  );
}
```

### Using the TokenVerification Component

```typescript
import TokenVerification from '@/components/TokenVerification';

export default function ProfilePage() {
  return (
    <div>
      <h1>Profile Settings</h1>
      <TokenVerification />
    </div>
  );
}
```

## Token Verification API Details

- **Endpoint**: `https://ecommerce.routemisr.com/api/v1/auth/verifyToken`
- **Method**: GET
- **Headers**:
  - `token: <user_auth_token>`

## Security Notes

- The function automatically includes the authentication token from the user's session
- Password validation should be handled on the client side before API call
- Always handle errors appropriately and provide user feedback
- Consider implementing rate limiting for password change attempts
- Token verification can be used to check if a user's session is still valid
