# Firebase Authentication Setup

This document explains how Firebase authentication has been integrated into your BCI Tech Systems application.

## What's Been Implemented

### 1. Firebase Configuration

- **File**: `src/lib/firebase.ts`
- **Features**:
  - Firebase app initialization
  - Authentication service setup
  - Firestore database connection
  - Analytics integration

### 2. Authentication Context

- **File**: `src/contexts/AuthContext.tsx`
- **Features**:
  - User state management
  - Sign-in with email/password
  - User registration
  - Automatic user data sync with Firestore
  - Real-time authentication state monitoring
  - Comprehensive error handling

### 3. Updated App Structure

- **File**: `src/App.tsx`
- **Changes**:
  - Replaced mock authentication with Firebase
  - Maintained existing routing structure
  - Protected routes still work as before

### 4. Utility Functions

- **File**: `src/lib/firebaseUtils.ts`
- **Features**:
  - User profile management
  - Generic Firestore operations
  - Error handling utilities

## Firebase Console Setup

### 1. Enable Authentication

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `bcitech-8c3b0`
3. Navigate to **Authentication** > **Sign-in method**
4. Enable **Email/Password** authentication
5. Optionally enable **Email link (passwordless sign-in)**

### 2. Set Up Firestore Database

1. Go to **Firestore Database**
2. Create database in **production mode** (you can change rules later)
3. Choose a location close to your users
4. Deploy the security rules from `firestore.rules` file

### 3. Security Rules

The `firestore.rules` file contains basic security rules:

- Users can only read/write their own user documents
- Authentication is required for all operations

To deploy rules:

```bash
firebase deploy --only firestore:rules
```

## User Data Structure

When a user registers, the following data is stored in Firestore:

```javascript
{
  id: "firebase-user-id",
  email: "user@example.com",
  name: "User Name",
  role: "User", // Default role
  avatar: "https://...", // Optional profile picture
  createdAt: "timestamp",
  updatedAt: "timestamp"
}
```

## Error Handling

The authentication system includes comprehensive error handling for common Firebase errors:

### Sign-in Errors

- `auth/user-not-found`: No user found with this email
- `auth/wrong-password`: Incorrect password
- `auth/invalid-email`: Invalid email format
- `auth/user-disabled`: Account disabled
- `auth/too-many-requests`: Too many failed attempts

### Registration Errors

- `auth/email-already-in-use`: Email already registered
- `auth/weak-password`: Password too weak
- `auth/operation-not-allowed`: Email/password not enabled

## Testing the Integration

### 1. Start the Development Server

```bash
npm run dev
```

### 2. Test User Registration

1. Navigate to `/auth/signup`
2. Fill in the registration form
3. Check Firebase Console > Authentication to see the new user
4. Check Firestore Database > users collection for user data

### 3. Test User Sign-in

1. Navigate to `/auth/signin`
2. Use the credentials from registration
3. Verify successful login and redirect to dashboard

## Additional Features You Can Add

### 1. Password Reset

```javascript
import { sendPasswordResetEmail } from "firebase/auth";

const resetPassword = async (email: string) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
```

### 2. Email Verification

```javascript
import { sendEmailVerification } from "firebase/auth";

const verifyEmail = async (user: FirebaseUser) => {
  try {
    await sendEmailVerification(user);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
```

### 3. Social Authentication

Enable Google, Facebook, or other providers in Firebase Console and add the corresponding Firebase methods.

### 4. User Roles and Permissions

Extend the user data structure to include roles and implement role-based access control.

## Security Considerations

1. **Firestore Rules**: Always implement proper security rules
2. **API Keys**: Never expose sensitive Firebase config in client-side code
3. **User Data**: Validate and sanitize all user inputs
4. **Authentication State**: Always check authentication state before sensitive operations

## Troubleshooting

### Common Issues

1. **"Firebase: Error (auth/configuration-not-found)"**

   - Check if Authentication is enabled in Firebase Console
   - Verify your Firebase config is correct

2. **"Firebase: Error (auth/operation-not-allowed)"**

   - Enable Email/Password authentication in Firebase Console

3. **"Firebase: Error (firestore/permission-denied)"**

   - Check your Firestore security rules
   - Ensure user is authenticated

4. **"Firebase: Error (auth/too-many-requests)"**
   - Wait a few minutes before trying again
   - Consider implementing rate limiting

### Debug Mode

To enable Firebase debug logging, add this to your app:

```javascript
import { connectAuthEmulator } from "firebase/auth";
import { connectFirestoreEmulator } from "firebase/firestore";

if (process.env.NODE_ENV === "development") {
  // Enable debug logging
  console.log("Firebase debug mode enabled");
}
```

## Next Steps

1. Set up Firebase Console as described above
2. Test the authentication flow
3. Customize user roles and permissions as needed
4. Add additional Firebase features (storage, functions, etc.)
5. Implement proper error boundaries and loading states
6. Add unit tests for authentication functions

Your Firebase authentication is now fully integrated and ready to use!

