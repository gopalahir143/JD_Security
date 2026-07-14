# Next.js Project

A modern Next.js web application with professional header and footer design.

## Features

- **Black Header & Footer**: Professional black navigation header and footer
- **Logo Placement**: Logo positioned on the left side of the header
- **Navigation Tabs**: Service, About, Contact, and Gallery pages
- **Responsive Design**: Works seamlessly on all devices
- **API Backend**: Built-in API routes for services and contact forms
- **Contact Form**: Functional form with validation

## Project Structure

```
├── pages/
│   ├── api/
│   │   ├── contact.js      # Contact form handler
│   │   └── services.js     # Services API endpoint
│   ├── index.js            # Home page
│   ├── service.js          # Services page
│   ├── about.js            # About page
│   ├── gallery.js          # Gallery page
│   ├── contact.js          # Contact page
│   ├── _app.js             # Global app wrapper
│   └── _document.js        # Document setup
├── components/
│   ├── Header.js           # Black header with logo and nav
│   ├── Header.module.css   # Header styles
│   ├── Footer.js           # Black footer
│   ├── Footer.module.css   # Footer styles
│   └── Layout.js           # Layout wrapper
├── styles/
│   ├── globals.css         # Global styles
│   ├── Home.module.css     # Home page styles
│   └── Page.module.css     # Page component styles
├── public/
│   └── images/             # Image assets
├── next.config.js          # Next.js configuration
└── package.json            # Project dependencies

```

## Getting Started

### Installation

1. Navigate to the project directory
```bash
cd c:\wamp64\www\demo
```

2. Install dependencies
```bash
npm install
```

### Development

To run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.

### Build

To build for production:

```bash
npm run build
```

### Production

To start the production server:

```bash
npm start
```

## Available Pages

- **Home** (`/`) - Landing page with features overview
- **Services** (`/service`) - Showcases available services
- **About** (`/about`) - Company information and mission
- **Gallery** (`/gallery`) - Portfolio of projects
- **Contact** (`/contact`) - Contact form and information

## API Routes

- **POST /api/contact** - Submit contact form
- **GET /api/services** - Get list of services

## Technologies Used

- Next.js 14
- React 18
- CSS Modules
- JavaScript

## Customization

### Logo

To customize the logo, edit the `<span>LOGO</span>` in [components/Header.js](components/Header.js) and update the `.logoCircle` styles in [components/Header.module.css](components/Header.module.css).

### Colors

- Black: `#1a1a1a`
- Gold/Yellow: `#ffc107`
- White: `#ffffff`

Edit the CSS files to change colors throughout the application.

### Content

Edit the page files in the `pages/` directory to customize content for each page.

## Contact Form

The contact form submits to `/api/contact` endpoint. Currently, form submissions are logged to the console. To implement actual email sending or database storage, update the handler in [pages/api/contact.js](pages/api/contact.js).

## License

ISC

## Author

Your Name
