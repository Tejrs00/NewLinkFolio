# LinkFolio - Professional Network Platform

LinkFolio is a professional networking platform designed for JSS Academy of Technical Education students and alumni. It provides a comprehensive space for showcasing portfolios, connecting with alumni, messaging, and managing professional profiles.

## Features

### 🎯 Core Features
- **Portfolio**: Showcase your professional work, projects, and achievements
- **AlumniLink**: Connect with JSS alumni and expand your professional network
- **Messaging**: Communicate with peers, alumni, and potential employers
- **Notifications**: Stay updated with important announcements and connections
- **Edit Portfolio**: Manage and update your professional profile

### 🎨 Design Features
- **Consistent Styling**: Matches PrepLink's design language and color scheme
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations
- **Accessibility**: Built with accessibility best practices

## Technology Stack

- **Frontend**: React.js with modern hooks
- **Styling**: Tailwind CSS with custom components
- **Icons**: Lucide React icons
- **UI Components**: Custom UI component library
- **State Management**: React hooks for local state

## File Structure

```
LinkFolio/
├── LinkFolio.jsx          # Main React component
├── index.html             # Standalone HTML demo
└── README.md              # Documentation
```

## Component Structure

### Navbar
- JSS Academy logo and branding
- Navigation links to PrepLink, Browse, Opportunities, and Prep Hub
- User profile dropdown with logout functionality
- Mobile-responsive hamburger menu

### Sidebar
- LinkFolio branding with logo
- Collapsible sidebar functionality
- Navigation tabs for different features
- Active state management

### Main Workspace
- Dynamic content area based on selected tab
- Welcome header with gradient background
- Placeholder content for future development
- Responsive layout

## Color Scheme

The component uses the same color palette as PrepLink:

- **Primary Red**: `#dc2626` to `#991b1b` (gradient)
- **Background**: `#f9fafb` (gray-50)
- **Cards**: `#ffffff` (white)
- **Text**: `#111827` (gray-900)
- **Accent**: Purple to blue gradients for special elements

## Usage

### React Component
```jsx
import LinkFolio from './LinkFolio/LinkFolio'

function App() {
  return <LinkFolio />
}
```

### Standalone HTML
Open `index.html` in a web browser to see the component in action.

## Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## Future Development

The main workspace area is designed to be easily extensible. Each tab can be developed into a full-featured section:

1. **Portfolio**: Project showcase, skills display, achievements
2. **AlumniLink**: Alumni directory, networking features, mentorship
3. **Messaging**: Real-time chat, notifications, message history
4. **Notifications**: Activity feed, alerts, updates
5. **Edit Portfolio**: Profile management, settings, preferences

## Integration with PrepLink

LinkFolio is designed to integrate seamlessly with the existing PrepLink platform:

- Shared authentication system
- Consistent navigation
- Unified user experience
- Cross-platform functionality

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Development Notes

- Uses modern React patterns with hooks
- Implements responsive design principles
- Follows accessibility guidelines
- Optimized for performance
- Clean, maintainable code structure

## Contributing

When adding new features to LinkFolio:

1. Maintain consistency with PrepLink's design system
2. Follow the established component structure
3. Ensure responsive design compatibility
4. Test across different browsers and devices
5. Update documentation as needed

## License

This project is part of the JSS Placement Portal and follows the same licensing terms.
