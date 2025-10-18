# Spotify Track Downloader

A complete solution for downloading Spotify tracks as MP3 files, consisting of a server-side API and a modern web client interface.

## 🎵 Features

### Server (API)
- **Spotify Track Download**: Get direct MP3 download links for Spotify tracks by their track ID
- **ISRC Lookup**: Search for Spotify tracks using ISRC codes and fetch their download links
- **Automated Session Management**: Uses Puppeteer to maintain active sessions with Spotidown
- **REST API**: Simple HTTP endpoints for integration

### Client (Web Interface)
- **Modern UI**: Clean, responsive design with Spotify-inspired styling
- **Multiple URL Formats**: Supports Spotify URLs, track IDs, and ISRC codes
- **Real-time Validation**: Instant URL validation with visual feedback
- **Download History**: Track downloads with easy re-download functionality
- **Configurable Server**: Easy server URL configuration
- **Mobile Friendly**: Responsive design that works on all devices

## 🚀 Quick Start

### 1. Start the Server

```bash
# Install dependencies
bun install

# Start the server
bun run start
```

The server will start at `http://localhost:3045`

### 2. Start the Client

```bash
# Option 1: Using the launcher script
bun run client

# Option 2: Manual start
cd client
python3 -m http.server 8080
```

The client will be available at `http://localhost:8080`

## 📁 Project Structure

```
├── index.ts                 # Server API (Bun + Puppeteer)
├── package.json            # Server dependencies
├── client/                 # Web client interface
│   ├── index.html         # Main HTML file
│   ├── styles.css         # CSS styling
│   ├── script.js          # JavaScript functionality
│   ├── start.sh           # Client launcher script
│   └── package.json       # Client configuration
└── README.md              # This file
```

## 🔧 API Endpoints

### Download by Spotify Track ID
**GET `/track/:id`**
- Redirects to MP3 download URL
- Example: `GET /track/1VdLGQ8r0fA2QzjWbJf2G7`

### Download by ISRC Code
**GET `/isrc/:isrc`**
- Searches Spotify and redirects to download URL
- Example: `GET /isrc/USUM71703861`

## 💻 Client Usage

1. **Configure Server**: Set your server URL (default: `http://localhost:3045`)
2. **Enter Track URL**: Paste a Spotify URL or ISRC code
3. **Download**: Click download to get the MP3 file
4. **History**: View and manage your download history

### Supported URL Formats
- `https://open.spotify.com/track/1VdLGQ8r0fA2QzjWbJf2G7`
- `spotify:track:1VdLGQ8r0fA2QzjWbJf2G7`
- `spotify.com/track/1VdLGQ8r0fA2QzjWbJf2G7`
- ISRC codes: `USUM71703861`

## 🛠️ Technical Details

### Server Technology
- **Bun**: Fast JavaScript runtime
- **Puppeteer**: Browser automation for Spotidown interaction
- **Spotify Web API**: ISRC-based track lookup
- **Express**: HTTP server framework

### Client Technology
- **Vanilla JavaScript**: No frameworks, pure JS
- **CSS3**: Modern styling with gradients and animations
- **LocalStorage**: Persistent download history
- **Fetch API**: HTTP requests to server

## 🔧 Configuration

### Server Configuration
Create a `.env` file for Spotify API credentials:
```env
CLIENT_ID=your_spotify_client_id
CLIENT_SECRET=your_spotify_client_secret
```

### Client Configuration
- Server URL can be configured in the web interface
- Settings are saved in browser localStorage

## 📋 Prerequisites

- [Bun](https://bun.sh/) (v1.0+)
- [Python 3](https://python.org/) (for client server)
- [Node.js](https://nodejs.org/) (for Puppeteer)

## 🔒 Security & Legal

- **Educational Purpose**: This tool is for educational purposes only
- **Copyright Compliance**: Please respect copyright laws and Spotify's Terms of Service
- **Local Storage**: All client data is stored locally in the browser
- **No Data Collection**: No user data is transmitted to external servers

## 🐛 Troubleshooting

### Common Issues

1. **CORS Errors**: Ensure your server has proper CORS headers
2. **Server Not Found**: Verify server URL configuration
3. **Download Fails**: Check server logs for detailed errors
4. **Puppeteer Issues**: Ensure Chrome/Chromium is installed

### Debug Mode
Open browser developer tools (F12) to see detailed error messages and network requests.

## 📄 License

MIT License - see LICENSE file for details.

## 🙏 Credits

- [spotidown.app](https://spotidown.app/) - Download service
- [spotify-web-api-node](https://github.com/thelinmichael/spotify-web-api-node) - Spotify API client
- [Puppeteer](https://pptr.dev/) - Browser automation
- [Bun](https://bun.sh/) - JavaScript runtime
