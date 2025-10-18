# Spotify Downloader Client

A modern, responsive web client for downloading Spotify tracks as MP3 files. This client interfaces with your Spotify download server to provide a user-friendly interface for track downloads.

## Features

- 🎵 **Multiple URL Formats**: Supports Spotify URLs, track IDs, and ISRC codes
- 🎨 **Modern UI**: Clean, responsive design with Spotify-inspired styling
- ⚙️ **Configurable Server**: Easy server URL configuration
- 📱 **Mobile Friendly**: Responsive design that works on all devices
- 📚 **Download History**: Track your download history with easy re-download
- ✅ **Real-time Validation**: Instant URL validation with visual feedback
- 🔄 **Progress Tracking**: Visual progress indicators during downloads

## Supported URL Formats

- `https://open.spotify.com/track/1VdLGQ8r0fA2QzjWbJf2G7`
- `spotify:track:1VdLGQ8r0fA2QzjWbJf2G7`
- `spotify.com/track/1VdLGQ8r0fA2QzjWbJf2G7`
- ISRC codes: `USUM71703861`

## Quick Start

### Option 1: Simple HTTP Server (Recommended)

1. Navigate to the client directory:
   ```bash
   cd client
   ```

2. Start a simple HTTP server:
   ```bash
   # Python 3
   python3 -m http.server 8080
   
   # Or Python 2
   python -m SimpleHTTPServer 8080
   
   # Or using Node.js
   npx http-server -p 8080
   ```

3. Open your browser and go to `http://localhost:8080`

### Option 2: Using a Web Server

Simply serve the files from any web server (Apache, Nginx, etc.) or deploy to a static hosting service.

## Configuration

1. **Server URL**: Configure your Spotify download server URL in the "Configuration" section
   - Default: `http://localhost:3045`
   - Change this to match your server's address and port

2. **CORS**: If your server is on a different domain, ensure CORS is properly configured on your server

## Usage

1. **Set Server URL**: Enter your Spotify download server URL in the configuration section
2. **Enter Track URL**: Paste a Spotify track URL or ISRC code
3. **Download**: Click the download button to start the download process
4. **History**: View and manage your download history

## File Structure

```
client/
├── index.html          # Main HTML file
├── styles.css          # CSS styling
├── script.js           # JavaScript functionality
├── package.json        # Package configuration
└── README.md           # This file
```

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Features in Detail

### URL Validation
- Real-time validation of Spotify URLs and ISRC codes
- Visual feedback with color-coded input borders
- Support for multiple URL formats

### Download History
- Automatic tracking of download history
- Re-download functionality
- History management (clear, remove individual items)
- Persistent storage using localStorage

### Progress Tracking
- Visual progress bar during download processing
- Status messages with different states (info, success, error)
- Automatic status hiding after completion

### Responsive Design
- Mobile-first approach
- Flexible layout that adapts to different screen sizes
- Touch-friendly interface elements

## Server Requirements

This client requires a compatible Spotify download server with the following endpoints:

- `GET /track/:id` - Download by Spotify track ID
- `GET /isrc/:isrc` - Download by ISRC code

Both endpoints should return HTTP 302 redirects to the actual download URLs.

## Security Notes

- All data is stored locally in the browser
- No sensitive information is transmitted to external servers
- Server URL configuration is stored in localStorage

## Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure your server has proper CORS headers configured
2. **Server Not Found**: Verify the server URL is correct and the server is running
3. **Download Fails**: Check server logs for detailed error messages

### Debug Mode

Open browser developer tools (F12) to see detailed error messages and network requests.

## License

MIT License - see LICENSE file for details.

## Disclaimer

This software is for educational purposes only. Please respect copyright laws and Spotify's Terms of Service when using this tool.