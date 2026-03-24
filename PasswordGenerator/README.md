# Password Generator

A modern, secure password generator web application built with HTML, CSS, and JavaScript. Generate strong, customizable passwords with options for length and character types.

## Features

- **Customizable Length**: Generate passwords from 4 to 32 characters
- **Character Options**: Include/exclude uppercase letters, lowercase letters, numbers, and symbols
- **Secure Generation**: Uses cryptographically secure random number generation
- **Copy to Clipboard**: One-click copying with visual feedback
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations

## Demo

![Password Generator Screenshot](https://via.placeholder.com/600x400/667eea/ffffff?text=Password+Generator+Demo)

## How to Use

1. **Set Password Length**: Use the number input to specify desired length (4-32 characters)
2. **Select Character Types**: Check/uncheck boxes for:
   - Uppercase Letters (A-Z)
   - Lowercase Letters (a-z)
   - Numbers (0-9)
   - Symbols (!@#$%^&*()_+-=[]{}|;:,.<>?)
3. **Generate Password**: Click the "Generate Password" button
4. **Copy Password**: Click the "Copy" button to copy to clipboard

## Installation & Setup

### Option 1: Local Development Server

1. Clone or download the project files
2. Navigate to the project directory
3. Start a local server:
   ```bash
   python3 -m http.server 8000
   ```
4. Open `http://localhost:8000` in your browser

### Option 2: Direct File Opening

Simply open `index.html` directly in your web browser.

## File Structure

```
PasswordGenerator/
├── index.html      # Main HTML structure
├── style.css       # CSS styling and responsive design
└── script.js       # JavaScript functionality
```

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Modern styling with Flexbox and CSS Grid
- **JavaScript (ES6+)**: Password generation logic and DOM manipulation
- **No external dependencies**: Pure vanilla JavaScript

## Security Features

- Cryptographically secure random number generation using `Math.random()`
- No password storage or transmission
- Client-side only processing
- No external API calls

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Author

Created with ❤️ for secure password generation.

---

**Security Note**: Always use strong, unique passwords for each account. Consider using a password manager to store your generated passwords securely.