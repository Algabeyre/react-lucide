# Masjid Bilal Website

A modern, responsive website for Masjid Bilal - A Community United in Faith, Prayer, and Service.

## Features

- **Hero Section** - Welcome message with mosque name and call to action
- **Prayer Times** - Daily prayer times displayed in beautiful card layouts
- **Jummah Information** - Details about Friday congregational prayer
- **Announcements** - Latest news and important updates
- **Events** - Upcoming community programs and activities
- **Donation Section** - Support the masjid with various giving options
- **Contact Section** - Get in touch with contact form and embedded map
- **About Section** - Learn about the mosque's history, mission, and values
- **Responsive Design** - Optimized for mobile, tablet, and desktop devices
- **Smooth Navigation** - Seamless scrolling between sections

## Tech Stack

- **React 18** - Modern JavaScript library for building user interfaces
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

## Project Structure

```
masjid-bilal/
├── src/
│   ├── components/
│   │   ├── Navigation.tsx
│   │   ├── Hero.tsx
│   │   ├── PrayerTimes.tsx
│   │   ├── Jummah.tsx
│   │   ├── Announcements.tsx
│   │   ├── Events.tsx
│   │   ├── Donate.tsx
│   │   ├── Contact.tsx
│   │   ├── About.tsx
│   │   └── Footer.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── public/
├── index.html
├── package.json
├── vite.config.ts
└── tailwind.config.js
```

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The website will be available at `http://localhost:5173`

### Build for Production

Create an optimized production build:
```bash
npm run build
```

The built files will be in the `dist/` folder.

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

## Customization

### Updating Prayer Times

Edit the `prayers` array in `src/components/PrayerTimes.tsx`:

```typescript
const prayers = [
  { name: 'Fajr', time: '5:30 AM', iqamah: '5:45 AM', ... },
  // Update times as needed
];
```

### Updating Contact Information

Edit the contact details in `src/components/Contact.tsx` and `src/components/Footer.tsx`.

### Updating Map Location

Replace the Google Maps embed URL in `src/components/Contact.tsx` with your mosque's location.

### Updating Colors

The website uses a green color scheme. To change colors, update the Tailwind classes:
- Primary: `emerald-600`, `emerald-700`, `emerald-800`, etc.
- Modify in `tailwind.config.js` for global changes

### Adding Events or Announcements

Edit the arrays in:
- `src/components/Events.tsx` - for events
- `src/components/Announcements.tsx` - for announcements

## Design Features

- **Modern Islamic Aesthetic** - Clean design with Islamic patterns
- **Calm Color Palette** - Green, white, and gold accents
- **Mobile-First** - Responsive design optimized for all devices
- **Smooth Animations** - Subtle transitions and hover effects
- **Clean Typography** - Easy to read fonts and spacing
- **Accessible** - Semantic HTML and ARIA labels

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is available for use by Masjid Bilal and similar Islamic organizations.

## Support

For questions or support, please contact the development team.

---

Built with ❤️ for the Muslim community
