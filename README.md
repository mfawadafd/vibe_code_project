# LuxeHomes - Premium Real Estate Listings Platform

A modern, fully-responsive React-based real estate listings website featuring luxury properties, advanced filtering, and professional agent management.

## 🎯 Features

- **Modern React Architecture** - Functional components with hooks
- **Responsive Design** - Mobile, tablet, and desktop optimized
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development
- **React Router** - Client-side routing for seamless navigation
- **Interactive Components** - Smooth animations and transitions
- **Advanced Filtering** - Filter by type, price, bedrooms, and location
- **Property Gallery** - Image sliders with navigation
- **Pagination** - Efficient property browsing with pagination
- **Agent Management** - Professional agent profiles and contact
- **Contact Forms** - User inquiry forms with success messages

## 📁 Project Structure

```
vibe_code/
├── src/
│   ├── components/
│   │   └── common/
│   │       ├── Navbar.jsx              # Navigation component
│   │       ├── Footer.jsx              # Footer component
│   │       ├── PropertyCard.jsx         # Individual property card
│   │       ├── SearchBar.jsx            # Search bar component
│   │       ├── FilterPanel.jsx          # Filtering sidebar
│   │       ├── AgentCard.jsx            # Agent profile card
│   │       ├── Pagination.jsx           # Pagination controls
│   │       ├── PropertyGrid.jsx         # Property grid layout
│   │       └── StateComponents.jsx      # Loading, error, empty states
│   ├── pages/
│   │   ├── Home.jsx                   # Home page with hero section
│   │   ├── PropertyListings.jsx        # Listings with filters
│   │   ├── PropertyDetails.jsx         # Property detail page
│   │   └── ContactAgent.jsx            # Contact agent page
│   ├── data/
│   │   └── properties.js               # Dummy property data
│   ├── styles/
│   │   └── globals.css                 # Global styles
│   ├── utils/
│   │   └── helpers.js                  # Utility functions
│   ├── hooks/
│   │   └── usePropertyFilters.js       # Custom hooks
│   ├── App.jsx                         # Main app with routing
│   └── main.jsx                        # React entry point
├── index.html
├── tailwind.config.js                  # Tailwind configuration
├── postcss.config.js                   # PostCSS configuration
├── vite.config.js                      # Vite configuration
├── package.json
└── .eslintrc.json                      # ESLint configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd vibe_code
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:3000`

## 📦 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Design Highlights

### Color Scheme
- **Primary Blue**: #2563eb
- **Secondary Gold**: #f59e0b
- **Accent Green**: #10b981
- **Dark Gray**: #1f2937
- **Light Background**: #f9fafb

### Typography
- **Font Family**: Inter
- **Weights**: 300, 400, 500, 600, 700, 800

### Animations
- Fade-in effects
- Slide-up transitions
- Hover state animations
- Smooth page transitions

## 📄 Pages & Features

### Home Page
- Hero section with background image
- Search bar for quick property search
- Featured properties showcase
- Popular locations section
- Top agents section
- Statistics overview
- Why choose us section
- Call-to-action section

### Property Listings
- Grid layout with 9 properties per page
- **Filters**:
  - Property type (House, Apartment, Villa)
  - Price range slider
  - Number of bedrooms
  - Location search
- **Sorting Options**:
  - Newest listings
  - Price (low to high / high to low)
  - Top rated
- Pagination controls
- Responsive design

### Property Details
- Large image gallery with navigation
- Property specifications (beds, baths, area)
- Detailed description
- Feature list
- Map location placeholder
- Similar properties recommendation
- Agent contact section
- Interest inquiry form

### Contact Agent
- Professional contact form
- Business hours display
- Agent information card
- Contact details (phone, email, address)
- Success message on submission
- Form validation

## 🔧 Customization

### Adding New Properties
Edit `src/data/properties.js` and add to the `PROPERTIES` array:

```javascript
{
  id: 9,
  title: "Your Property Title",
  price: 1000000,
  location: "City, State",
  // ... other properties
}
```

### Styling
- Global styles in `src/styles/globals.css`
- Component-specific classes use Tailwind
- Custom CSS utility classes defined in globals.css
- Theme colors in `tailwind.config.js`

### Adding New Routes
Edit `src/App.jsx` to add new routes:

```javascript
<Route path="/your-new-page" element={<YourComponent />} />
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px
- **Small Tablet**: 640px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px - 1280px
- **Large Desktop**: > 1280px

## ✨ Key Technologies

- **React 18** - UI framework
- **React Router DOM 6** - Client-side routing
- **Tailwind CSS 3** - Utility-first CSS
- **Lucide React** - Icon library
- **Vite** - Build tool and dev server

## 🎓 Best Practices Implemented

- ✅ Functional components with React Hooks
- ✅ Reusable components architecture
- ✅ Proper component composition
- ✅ Separation of concerns (components, pages, utils, hooks)
- ✅ Custom hooks for logic reuse
- ✅ Responsive design from mobile-first approach
- ✅ Smooth animations and transitions
- ✅ Fast load times with lazy loading ready
- ✅ SEO-friendly structure
- ✅ Accessibility considerations

## 🚢 Deployment

The application can be deployed to various platforms:

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Deploy the dist folder to Netlify
```

### Traditional Hosting
```bash
npm run build
# Upload contents of dist/ folder to your server
```

## 📞 Support

For issues or questions, contact our development team or refer to the agent contact page on the website.

## 📄 License

This project is closed source and intended for the LuxeHomes platform.

## 🙏 Credits

Built with ❤️ by a senior React developer with focus on UX/UI excellence.
