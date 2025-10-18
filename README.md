# Spotify Track Downloader

A complete client-server solution for downloading Spotify tracks. This project consists of:

1. **Spotidown Proxy Server** - A Bun-based API server that interfaces with [spotidown.app](https://spotidown.app/)
2. **Web Client** - A modern, responsive web interface for easy track downloads

## 🚀 Quick Start

### Option 1: Use the Web Client (Recommended)
1. Start the server: `bun run index.ts`
2. Open `client/index.html` in a web browser or serve it with any web server
3. Configure the server URL in settings (default: `http://localhost:3045`)
4. Start downloading tracks!

### Option 2: Use API Directly
Make HTTP requests to the server endpoints (see API documentation below)

## 📁 Project Structure

```
├── index.ts              # Proxy server (Bun + Puppeteer)
├── package.json          # Server dependencies
├── client/               # Web client application
│   ├── index.html       # Client interface
│   ├── styles.css       # Modern UI styling
│   ├── app.js          # Client-side logic
│   └── README.md       # Client documentation
└── README.md           # This file
```

## ✨ Features

### Server Features
- **Spotify Track Download**: Get direct MP3 download links for Spotify tracks by their track ID
- **ISRC Lookup**: Search for Spotify tracks using ISRC codes and fetch their download links
- **Automated Session Management**: Uses Puppeteer to keep an active session with Spotidown and refreshes it periodically
- **REST API**: Simple HTTP endpoints for integration

### Client Features
- **Modern Web Interface**: Responsive design that works on desktop and mobile
- **Multiple Input Methods**: Support for Spotify URLs, track IDs, and ISRC codes
- **Download History**: Track and manage your downloads with persistent storage
- **Server Configuration**: Easy setup and connection to your proxy server
- **Real-time Status**: Loading states, error handling, and success feedback

## 🌐 Usage

### Web Client (Recommended)

1. **Download by Spotify URL:**
   - Paste: `https://open.spotify.com/track/4iV5W9uYEdYUVa79Axb7Rh`
   - Click "Download"

2. **Download by Track ID:**
   - Enter: `4iV5W9uYEdYUVa79Axb7Rh`
   - Click "Download"

3. **Download by ISRC:**
   - Enter: `USEE17607024`
   - Click "Download" in the ISRC section

### API Endpoints (Direct Access)

#### Download by Spotify Track ID
**GET `/track/:id`**

Redirects to the MP3 download URL for the given Spotify track ID.

**Example:**
```http
GET /track/1VdLGQ8r0fA2QzjWbJf2G7
```
Response: HTTP 302 Redirect to download URL.

#### Download by ISRC Code
**GET `/isrc/:isrc`**

Searches Spotify for a track matching the given ISRC, then redirects to the MP3 download URL.

**Example:**
```http
GET /isrc/USUM71703861
```
Response: HTTP 302 Redirect to download URL.

## How It Works

- Uses Puppeteer to interact with [spotidown.app](https://spotidown.app/) in a headless browser.
- Submits the Spotify track URL, runs the reCAPTCHA, and collects form data needed for download.
- Extracts the final MP3 download link from Spotidown's server response.
- For ISRC lookups, uses Spotify's API to resolve the track ID.

## 🛠️ Installation & Setup

### Prerequisites

- [Bun](https://bun.sh/) (v1.0+) for the server
- Any modern web browser for the client
- Optional: Web server for serving client files (Python, Node.js, etc.)

### Server Setup

1. **Install dependencies:**
   ```bash
   bun install
   ```

2. **Start the proxy server:**
   ```bash
   bun run index.ts
   ```
   Server will start at `http://localhost:3045`

3. **Optional - Configure Spotify API (for ISRC lookups):**
   Create a `.env` file:
   ```env
   CLIENT_ID=your_spotify_client_id
   CLIENT_SECRET=your_spotify_client_secret
   ```

### Client Setup

1. **Serve the client files:**
   ```bash
   # Option 1: Python
   cd client && python -m http.server 8080
   
   # Option 2: Node.js
   cd client && npx http-server -p 8080
   
   # Option 3: Open directly in browser
   # Simply open client/index.html
   ```

2. **Access the web interface:**
   Navigate to `http://localhost:8080`

3. **Configure server connection:**
   - Click the settings gear icon
   - Enter server URL: `http://localhost:3045`
   - Click "Save"

## 🔧 Configuration

### Environment Variables (Optional)

For ISRC lookups, create a `.env` file:
```env
CLIENT_ID=your_spotify_client_id
CLIENT_SECRET=your_spotify_client_secret
```

Get these from the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard/).

### Client Configuration

The web client stores settings in localStorage:
- **Server URL**: Backend proxy server location
- **Download History**: Last 50 downloads with metadata

## 📝 Technical Details

### Server Architecture
- **Bun Runtime**: Fast JavaScript runtime with built-in HTTP server
- **Puppeteer Integration**: Headless browser automation for Spotidown interaction
- **Session Management**: Automatic page refresh every 5 minutes
- **ReCAPTCHA Handling**: Automated challenge solving

### Client Architecture
- **Vanilla JavaScript**: No frameworks, fast loading
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Local Storage**: Persistent settings and history
- **Modern CSS**: Flexbox, Grid, and CSS animations

## ⚠️ Important Notes

- **ReCAPTCHA**: The server automatically handles Spotidown's reCAPTCHA challenges
- **Session Management**: Spotidown page refreshes every 5 minutes to maintain session
- **Rate Limits**: Excessive usage may trigger rate limits from Spotidown or Spotify
- **CORS**: Client must be served through a web server for full functionality

## License

MIT

## Disclaimer

This repository is for educational purposes only. Downloading copyrighted material without permission may violate Spotify's Terms of Service and/or local laws. Use responsibly.

## Credits

- [spotidown.app](https://spotidown.app/)
- [spotify-web-api-node](https://github.com/thelinmichael/spotify-web-api-node)
- [Puppeteer](https://pptr.dev/)
- [Bun](https://bun.sh/)
