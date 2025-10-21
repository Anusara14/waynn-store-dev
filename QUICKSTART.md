# Quick Start Guide - WayNN E-Commerce Website

## 🚀 Quick Setup (5 minutes)

### Step 1: Install Dependencies (if not already done)
```bash
npm install
```

### Step 2: Set Up Firebase

1. **Create Firebase Project**
   - Go to [Firebase Console](https://console.firebase.google.com)
   - Click "Add project" or select existing project
   - Follow the setup wizard

2. **Enable Firestore Database**
   - In Firebase Console, click "Firestore Database" in left menu
   - Click "Create database"
   - Start in **test mode** (or production mode with rules from FIREBASE_RULES.md)
   - Choose a location close to your users

3. **Get Firebase Configuration**
   - Click the gear icon (⚙️) > Project settings
   - Scroll down to "Your apps" section
   - Click "Web app" icon (</>)
   - Register your app (name it "WayNN Web")
   - Copy the `firebaseConfig` object

4. **Update Firebase Configuration**
   - Open `src/firebase.js`
   - Replace the placeholder values with your Firebase config:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIza...",              // Your actual API key
     authDomain: "your-app.firebaseapp.com",
     projectId: "your-project-id",
     storageBucket: "your-app.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456789:web:abcdef"
   };
   ```

### Step 3: Start Development Server
```bash
npm run dev
```

Your app will open at `http://localhost:5173`

## 📝 Adding Your First Product

1. Start the dev server (see Step 3 above)
2. Click **ADMIN** in the navigation bar
3. Fill out the product form:
   - **Product Name**: e.g., "Classic Performance Tee"
   - **Price**: e.g., 45.00
   - **Image URL**: Use a placeholder or real image URL
     - Example: `https://placehold.co/400x500/e5e7eb/111827?text=Product+Image`
   - **Description**: e.g., "Premium heavyweight cotton tee"
   - **Category**: Select from dropdown (men, women, accessories, gifts)
   - **Sub-Category**: Select from dropdown (auto-updates based on category)
4. Click **Add Product**

## 🎨 Testing the Website

1. **Homepage** - Click the logo "WAYNN" to return home
2. **Category Navigation** - Hover over MEN/WOMEN/ACCESSORIES to see mega-menu
3. **Browse Products** - Click any subcategory link (e.g., "T-Shirts")
4. **Admin Panel** - Click ADMIN to manage products

## 📱 Features Overview

### For Users:
- ✅ Browse products by category and subcategory
- ✅ Responsive design (works on mobile, tablet, desktop)
- ✅ Modern, clean UI with smooth animations
- ✅ Hero section with featured collections

### For Admins:
- ✅ Add new products
- ✅ Edit existing products
- ✅ Delete products
- ✅ View all products in a table

## 🔧 Common Issues & Solutions

### Issue: "Firebase not configured" error
**Solution**: Make sure you've updated `src/firebase.js` with your actual Firebase credentials.

### Issue: Products not showing up
**Solution**: 
1. Check your Firestore rules - make sure read/write access is enabled (see FIREBASE_RULES.md)
2. Add at least one product through the Admin panel
3. Check browser console for errors

### Issue: "Cannot read properties of undefined"
**Solution**: Wait for Firebase to initialize. The app should handle loading states automatically.

### Issue: CSS styles not applying
**Solution**: 
1. Make sure Tailwind is installed: `npm install`
2. Restart the dev server: `npm run dev`

## 🎯 Next Steps

1. ✅ **Add Products**: Use the Admin panel to populate your store
2. 📸 **Replace Images**: Update image URLs with actual product photos
3. 🎨 **Customize Colors**: Edit `tailwind.config.js` to match your brand
4. 🔐 **Add Authentication**: Implement Firebase Auth for admin login (see README.md)
5. 🛒 **Shopping Cart**: Add cart functionality (future enhancement)

## 📚 File Structure Reference

```
src/
├── App.jsx          # All components live here:
│                    # - Navbar, HomePage, CategoryPage
│                    # - AdminPage, ProductForm, ProductCard
├── firebase.js      # Firebase configuration (UPDATE THIS!)
├── main.jsx         # React entry point
└── index.css        # Tailwind + custom styles
```

## 💡 Tips

- **Desktop Development**: Test on `localhost:5173`
- **Mobile Testing**: Use your dev server URL on mobile (e.g., `192.168.1.x:5173`)
- **Image URLs**: Use services like Cloudinary, Imgur, or your own hosting
- **Placeholders**: Use `https://placehold.co` for testing before adding real images

## 🆘 Need Help?

Check these resources:
- [React Documentation](https://react.dev)
- [Firebase Documentation](https://firebase.google.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev)

---

**Ready to launch?** Build for production with `npm run build`
