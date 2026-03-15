# Netlify Button Link Project

A simple, modern frontend application built with **Vite** that demonstrates button click functionality to open links. Perfect for hosting on Netlify.

## Features

✨ **Simple & Clean** - Easy to understand and modify
- 🔘 Click buttons to open links in a new tab
- 📱 Fully responsive design
- ⚡ Built with Vite for fast development and optimized production builds
- 🎨 Modern gradient UI with smooth animations
- 🚀 Ready to deploy on Netlify

## Project Structure

```
.
├── index.html          # Main HTML file
├── src/
│   ├── main.js        # JavaScript entry point with button click handlers
│   └── style.css      # Styling for the application
├── package.json       # Project configuration
├── vite.config.js     # Vite configuration
└── README.md          # This file
```

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone or download this project
2. Navigate to the project directory:
   ```bash
   cd netlify-button-link
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Run the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

Create an optimized build:
```bash
npm run build
```

The compiled files will be in the `dist/` folder.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## How to Use

### Add a New Button

1. Open `index.html`
2. Add a new button inside the `.container` div:
   ```html
   <button class="link-button" data-link="https://your-link-here.com">
     Button Text
   </button>
   ```
3. The JavaScript automatically handles the click event

### Customize

- **Button Text**: Edit the text inside the `<button>` tags in `index.html`
- **Link URL**: Change the `data-link` attribute value to your desired URL
- **Styling**: Modify colors, fonts, and animations in `src/style.css`
- **Functionality**: Edit button behavior in `src/main.js`

## Deployment on Netlify

### Option 1: Direct Deployment (Recommended)

1. Push your project to GitHub
2. Log in to [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Select your GitHub repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click "Deploy"

### Option 2: Manual Deployment

1. Run `npm run build` to create the `dist` folder
2. Go to [Netlify](https://netlify.com)
3. Drag and drop the `dist` folder to deploy

### Option 3: Using Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod --dir dist
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues or questions about:
- **Vite**: Visit [Vite Documentation](https://vitejs.dev)
- **Netlify**: Visit [Netlify Documentation](https://docs.netlify.com)

---

Happy coding! 🚀
