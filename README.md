# Medicare App Frontend

React + Vite + Tailwind CSS frontend for the Medicare appointment booking system.

## Features

- **React 18** - Modern component-based architecture
- **Vite** - Lightning-fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework for responsive design
- **React Router** - Client-side routing for multi-page navigation
- **Responsive Design** - Mobile-first, fully responsive UI
- **Complementary Colors** - Professional medical color scheme
- **Test Coverage** - Target 30% test coverage with Vitest

## Quick Start

### Prerequisites
- Node.js 18+ and npm

### Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```
   Open http://localhost:5173 in your browser

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## Docker

### Build and run with Docker:

```bash
docker build -t medicare-frontend .
docker run -p 80:80 medicare-frontend
```

### Using Docker Compose:

```bash
docker-compose up frontend
```

## Environment Configuration

Create a `.env` file for API configuration:

```bash
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

For production Docker deployment:

```bash
VITE_API_BASE_URL=http://backend:8000/api/v1
```

See `.env.example` for all available options.

## Pages & Components

### Authentication
- **LoginPage** - User login with email verification
- **SignupPage** - New user registration

### Authenticated Routes
- **Home** - Landing page with hospital information and quick stats
- **Departments** - Browse medical departments with specialist information
- **Appointments** - Book appointments with doctors

### Layout
- **Header** - Navigation bar with mobile menu support

## Testing

### Run tests:
```bash
npm test
```

### Run tests with coverage:
```bash
npm run test:coverage
```

### Current Coverage
- Target: 30% test coverage
- Main focus: Components and routing

## Project Structure

```
frontend/
├── src/
│   ├── App.jsx              # Main app with routing
│   ├── main.jsx             # Entry point
│   ├── index.css            # Global styles
│   ├── components/
│   │   ├── Header.jsx       # Navigation header
│   │   ├── Home.jsx         # Home page
│   │   ├── Departments.jsx  # Departments listing
│   │   ├── AppointmentPage.jsx # Booking form
│   │   ├── LoginPage.jsx    # Login form
│   │   └── SignupPage.jsx   # Signup form
│   └── tests/               # Test files
├── public/
│   └── index.html
├── package.json
├── vite.config.mjs          # Vite configuration
├── vitest.config.js         # Vitest configuration
├── tailwind.config.cjs      # Tailwind CSS configuration
└── README.md
```

## Design System

### Color Palette
- **Primary**: Blue (#2563eb) - Main brand color
- **Secondary**: Sky Blue (#0284c7) - Accent color
- **Neutral**: Slate (#475569) - Text and backgrounds
- **Success**: Green (#16a34a) - Confirmations
- **Error**: Red (#dc2626) - Alerts

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## API Integration

The frontend communicates with the backend FastAPI server:

- **Doctors API**: Fetch available doctors
- **Appointments API**: Create and list appointments
- **Info API**: Get department and service information

## Development Workflow

1. Create feature branches for new pages/components
2. Develop components with proper Tailwind styling
3. Add responsive design for all breakpoints
4. Write tests for critical functionality
5. Submit pull request for review
6. Merge to main after approval

## Deployment

Both frontend and backend are containerized for easy deployment to Docker Hub.

### Build Docker image:
```bash
docker build -t <dockerhub-username>/medicare-frontend:<version> .
docker push <dockerhub-username>/medicare-frontend:<version>
```

### Multi-stage Build
The Dockerfile uses multi-stage builds:
1. Build stage: Node.js builds the React app
2. Runtime stage: Nginx serves the static files

This keeps the final image small and optimized.

## Troubleshooting

### API connection issues
- Ensure backend server is running on http://localhost:8000
- Check VITE_API_BASE_URL environment variable
- Verify CORS is enabled on backend

### Styling issues
- Clear node_modules: `rm -rf node_modules && npm install`
- Rebuild Tailwind: `npm run build`

## Contributing

See the main README for contribution guidelines.
