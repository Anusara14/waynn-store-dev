# Firestore Security Rules

Copy these rules to your Firebase Console:

1. Go to Firebase Console: https://console.firebase.google.com
2. Select your project
3. Navigate to Firestore Database > Rules
4. Paste the following rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Products collection - read access for everyone, write access for authenticated admin users
    match /products/{productId} {
      // Allow anyone to read products
      allow read: if true;
      
      // For now, allow anyone to write (you can add authentication later)
      // TODO: Update this to: allow write: if request.auth != null && request.auth.token.admin == true;
      allow write: if true;
    }
  }
}
```

## Production Rules (After implementing authentication):

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{productId} {
      // Allow anyone to read products
      allow read: if true;
      
      // Only authenticated admin users can create, update, or delete products
      allow write: if request.auth != null && request.auth.token.admin == true;
    }
  }
}
```

## Setting up Admin Users

To mark a user as admin, you need to set a custom claim on their Firebase Auth account:

1. Go to Firebase Console > Authentication
2. Find the user you want to make admin
3. Use the Firebase Admin SDK to set the custom claim:

```javascript
const admin = require('firebase-admin');

admin.auth().setCustomUserClaims(uid, { admin: true })
  .then(() => {
    console.log('Admin claim set successfully');
  })
  .catch((error) => {
    console.error('Error setting admin claim:', error);
  });
```

Alternatively, you can use the Firebase CLI or a Cloud Function to set this up.
