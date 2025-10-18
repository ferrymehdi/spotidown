# Spotify Downloader Client

A modern, responsive web client for downloading Spotify tracks using the Spotidown proxy server. This client-side application provides an intuitive interface for users to download tracks by Spotify URL or ISRC code.

## Features

### 🎵 **Track Download**
- Download tracks using Spotify URLs or track IDs
- Support for various Spotify URL formats:
  - `https://open.spotify.com/track/1VdLGQ8r0fA2QzjWbJf2G7`
  - `spotify:track:1VdLGQ8r0fA2QzjWbJf2G7`
  - Direct track ID: `1VdLGQ8r0fA2QzjWbJf2G7`

### 🔍 **ISRC Lookup**
- Search and download tracks using ISRC codes
- Automatic Spotify API integration for track resolution

### ⚙️ **Server Configuration**
- Configurable backend server URL
- Settings persistence using localStorage
- Connection testing functionality

### 📱 **Modern UI/UX**
- Responsive design that works on desktop and mobile
- Dark theme with Spotify-inspired colors
- Smooth animations and transitions
- Loading states and status feedback

### 📊 **Download History**
- Track all downloads with timestamps
- Quick re-download from history
- Copy URLs to clipboard
- Clear individual items or entire history
- Persistent storage (up to 50 recent downloads)

### ⌨️ **Keyboard Shortcuts**
- `Enter` key support for all input fields
- `Ctrl/Cmd + K` to focus URL input
- `Escape` to close settings panel

## Getting Started

### Prerequisites

You need a running instance of the Spotidown proxy server. See the main README for server setup instructions.

### Installation

1. **Clone or download the client files:**
   ```bash
   # If you have the full repository
   cd client/
   
   # Or download just the client files:
   # - index.html
   # - styles.css
   # - app.js
   ```

2. **Serve the files using any web server:**

   **Option 1: Using Python (if installed):**
   ```bash
   # Python 3
   python -m http.server 8080
   
   # Python 2
   python -m SimpleHTTPServer 8080
   ```

   **Option 2: Using Node.js (if installed):**
   ```bash
   npx http-server -p 8080
   ```

   **Option 3: Using PHP (if installed):**
   ```bash
   php -S localhost:8080
   ```

   **Option 4: Open directly in browser:**
   Simply open `index.html` in your web browser (some features may be limited due to CORS)

3. **Access the application:**
   Open your browser and navigate to `http://localhost:8080`

### Configuration

1. **Configure Server URL:**
   - Click the settings gear icon in the top right
   - Enter your Spotidown proxy server URL (default: `http://localhost:3045`)
   - Click "Save"

2. **Start downloading:**
   - Paste a Spotify URL or track ID in the main input
   - Click "Download" or press Enter
   - The download will start automatically

## Usage Examples

### Download by Spotify URL
```
Input: https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh
Result: Direct MP3 download of "Hotel California" by Eagles
```

### Download by Track ID
```
Input: 4iV5W9uYEdYUVa79Axb7Rh
Result: Same as above - direct MP3 download
```

### Download by ISRC
```
Input: USEE17607024
Result: Finds and downloads the track with that ISRC code
```

## File Structure

```
client/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and responsive design
├── app.js             # JavaScript application logic
└── README.md          # This documentation
```

## Browser Compatibility

- **Chrome/Chromium** 80+ ✅
- **Firefox** 75+ ✅
- **Safari** 13+ ✅
- **Edge** 80+ ✅

## Features in Detail

### Local Storage
The application uses browser localStorage to persist:
- Server URL configuration
- Download history (last 50 downloads)
- User preferences

### Download History
Each download entry includes:
- Track name and artist (when available)
- Download timestamp
- Original URL/ISRC
- Direct download link (for re-downloading)

### Error Handling
- Network connectivity issues
- Invalid URLs or track IDs
- Server errors with descriptive messages
- CORS and redirect handling

### Security
- No sensitive data stored
- All requests go through your configured server
- No direct third-party API calls from client

## Customization

### Theming
Edit `styles.css` to customize:
- Color scheme (CSS custom properties at the top)
- Layout and spacing
- Animations and transitions

### Functionality
Edit `app.js` to modify:
- API endpoints and request handling
- Local storage behavior
- UI interactions and feedback

## Troubleshooting

### Common Issues

1. **"Cannot connect to server"**
   - Ensure the proxy server is running
   - Check the server URL in settings
   - Verify no firewall is blocking the connection

2. **Downloads not starting**
   - Check browser's download settings
   - Ensure pop-up blocker isn't interfering
   - Try a different browser

3. **CORS errors**
   - Serve the client files through a web server
   - Don't open HTML files directly in browser
   - Ensure server has proper CORS headers

4. **Invalid URL format**
   - Use full Spotify URLs or just the track ID
   - Check for extra characters or spaces

### Browser Developer Tools
Press F12 to open developer tools and check the Console tab for detailed error messages.

## License

MIT License - see the main repository LICENSE file.

## Contributing

This is part of the larger Spotidown proxy project. Please see the main README for contribution guidelines.

## Disclaimer

This application is for educational purposes only. Downloading copyrighted material without permission may violate Spotify's Terms of Service and/or local laws. Use responsibly and respect artists' rights.