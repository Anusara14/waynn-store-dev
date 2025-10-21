# WayNN E-Commerce Website

A modern, multi-page e-commerce website for the apparel brand "WayNN" built with React, Firebase, and Tailwind CSS.

## Features

- **Dynamic Navigation**: Multi-column dropdown mega-menus for categories (Men, Women, Accessories, Gifts)
- **Category Pages**: Browse products filtered by category and sub-category
- **Admin Panel**: Full CRUD functionality for product management
- **Firebase Integration**: Real-time database with Firestore
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Modern UI**: Dark, clean aesthetic consistent with premium athletic brands

## Technology Stack

- **Frontend**: React 18 (functional components + hooks)
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth (ready for admin login)
- **Styling**: Tailwind CSS
- **Build Tool**: Vite

## Project Structure

```
├── src/
│   ├── App.jsx           # Main application component with all sub-components
│   ├── main.jsx          # React entry point
│   ├── index.css         # Global styles and Tailwind directives
│   └── firebase.js       # Firebase configuration
├── index.html            # HTML template
├── package.json          # Dependencies and scripts
├── vite.config.js        # Vite configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── postcss.config.js     # PostCSS configuration
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Firebase

1. Create a new Firebase project at [https://console.firebase.google.com](https://console.firebase.google.com)
2. Enable Firestore Database
3. Enable Authentication (optional, for future admin login)
4. Copy your Firebase configuration
5. Update `src/firebase.js` with your Firebase credentials:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 3. Set Up Firestore Database

Create a collection named `products` in your Firestore database. Each product document should have:

- `name` (string): Product name
- `price` (number): Product price
- `imageUrl` (string): URL to product image
- `description` (string): Product description
- `category` (string): One of "men", "women", "accessories", "gifts"
- `subCategory` (string): Subcategory identifier (e.g., "t-shirts", "hoodies")
- `createdAt` (timestamp): Creation timestamp

### 4. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

## Components Overview

### App.jsx

The main application file contains all components:

- **App**: Root component with navigation state management
- **Navbar**: Responsive navigation with mega-menu dropdowns
- **HomePage**: Landing page with hero section, featured products, and categories
- **CategoryPage**: Dynamic product listing filtered by category/subcategory
- **AdminPage**: Product management interface with CRUD operations
- **ProductForm**: Form for adding/editing products
- **ProductCard**: Reusable product display component

## Navigation Structure

### Men's Category
- **Men**: Tanks, Compressions, Hoodies & Jackets, Shorts, Jeans, Joggers & Pants, Underwear
- **Shop All**: T-Shirts, Shirts, Polos, Shorts
- **Collections**: Premium, Oversize Tee, Essentials, Seamless

### Women's Category
- **Women**: Leggings, Sports Bras, Tops, Hoodies, Shorts, Joggers, Underwear
- **Shop All**: T-Shirts, Tanks, Sweatshirts, Dresses
- **Collections**: Premium, Essentials, Seamless, Activewear

### Accessories Category
- **Accessories**: Caps, Socks, Bottles, Bags, Belts, Gloves
- **Shop All**: Headwear, Footwear, Equipment, Lifestyle

### Gifts Category
- Simple link to gifts category (no dropdown)

## Admin Panel

Access the admin panel by clicking "ADMIN" in the navigation menu.

### Features:
- **Add Products**: Fill out the form and click "Add Product"
- **Edit Products**: Click "Edit" on any product in the table
- **Delete Products**: Click "Delete" to remove a product (with confirmation)
- **View All Products**: Table view of all products in the database

## Page Navigation

Navigation is handled through state management:

```javascript
const [currentView, setCurrentView] = useState({page: 'home'});
```

Pages:
- `{page: 'home'}` - Homepage
- `{page: 'category', category: 'men', subCategory: 't-shirts'}` - Category page
- `{page: 'admin'}` - Admin panel

## Styling

The application uses Tailwind CSS with a custom configuration that matches the existing WayNN brand aesthetic:

- **Colors**: Gray-900 primary, white backgrounds
- **Typography**: Inter font family
- **Components**: Custom category cards with hover effects
- **Responsive**: Mobile-first approach with breakpoints for tablet and desktop

## Future Enhancements

- [ ] Implement Firebase Authentication for admin panel
- [ ] Add shopping cart functionality
- [ ] Implement product detail pages
- [ ] Add search functionality
- [ ] Implement filtering and sorting on category pages
- [ ] Add image upload functionality
- [ ] Implement checkout process
- [ ] Add user accounts and order history

## License

© 2025 WayNN. All rights reserved.
