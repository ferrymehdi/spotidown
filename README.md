# Spotidown Proxy Server

A Bun-based proxy API server for downloading Spotify tracks using [spotidown.app](https://spotidown.app/). This project uses Puppeteer to automate form submission and fetch MP3 download links, and the [spotify-web-api-node](https://github.com/thelinmichael/spotify-web-api-node) for ISRC-based track lookup.

## Features

- **Beautiful Web Client**: Modern, user-friendly interface for downloading Spotify tracks
- **Spotify Track Download**: Get direct MP3 download links for Spotify tracks by their track ID or URL
- **ISRC Lookup**: Search for Spotify tracks using ISRC codes and fetch their download links
- **Automated Session Management**: The server uses Puppeteer to keep an active session with Spotidown and refreshes it periodically
- **REST API**: Simple HTTP endpoints for integration
- **Configurable API URL**: Set custom API server URL in the client settings

## Client Features

The web client provides a beautiful, modern interface with:

- **Dual Input Modes**: Support for both Spotify track URLs/IDs and ISRC codes
- **Instant Downloads**: Direct MP3 downloads with a single click
- **Configurable API URL**: Set your own server URL for remote deployments
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Dark Theme**: Easy on the eyes with a modern dark interface inspired by Spotify
- **Real-time Feedback**: Status messages for successful downloads and errors
- **Local Storage**: Remembers your API URL preference

## API Endpoints

The server exposes REST API endpoints that can be used programmatically or via the web client:

### Download by Spotify Track ID

**GET `/track/:id`**

Redirects to the MP3 download URL for the given Spotify track ID.

**Example:**
```http
GET /track/1VdLGQ8r0fA2QzjWbJf2G7
```
Response: HTTP 302 Redirect to download URL.

### Download by ISRC Code

**GET `/isrc/:isrc`**

Searches Spotify for a track matching the given ISRC, then redirects to the MP3 download URL.

**Example:**
```http
GET /isrc/USUM71703861
```
Response: HTTP 302 Redirect to download URL.

### Static Web Client

**GET `/`**

Serves the web client interface from the `public/` directory.

## How It Works

- Uses Puppeteer to interact with [spotidown.app](https://spotidown.app/) in a headless browser.
- Submits the Spotify track URL, runs the reCAPTCHA, and collects form data needed for download.
- Extracts the final MP3 download link from Spotidown's server response.
- For ISRC lookups, uses Spotify's API to resolve the track ID.

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (v1.0+)
- [Node.js](https://nodejs.org/) (for Puppeteer and Spotify API)
- [Puppeteer](https://pptr.dev/)
- [spotify-web-api-node](https://github.com/thelinmichael/spotify-web-api-node)

### Installation

```bash
bun install
```

### Configuration

For ISRC lookup functionality, create a `.env` file in the project root:

```env
CLIENT_ID=your_spotify_client_id
CLIENT_SECRET=your_spotify_client_secret
```

To get Spotify API credentials:
1. Go to [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
2. Create a new app
3. Copy your Client ID and Client Secret

### Running the Server

```bash
bun run index.ts
```

Server will start at `http://localhost:3045`.

### Using the Web Client

1. Open your browser and navigate to `http://localhost:3045`
2. You'll see a modern web interface with two options:
   - **Track URL/ID**: Paste a Spotify track URL or just the track ID
   - **ISRC Code**: Enter an International Standard Recording Code
3. Click "Download Track" and your MP3 will start downloading
4. (Optional) Configure a custom API server URL in the Settings section

## Project Structure

```
.
├── index.ts           # Backend server (API endpoints)
├── public/            # Client-side web interface
│   ├── index.html     # Main HTML page
│   ├── style.css      # Styling
│   └── app.js         # Client-side JavaScript
├── package.json       # Dependencies
└── README.md          # Documentation
```

## Environment

For the ISRC lookup feature, you'll need Spotify API credentials (see Configuration section above). The track download feature works without any API keys.

## Notes

- **ReCAPTCHA Handling**: The server uses Spotidown's public reCAPTCHA site key and executes the challenge automatically.
- **Session Refresh**: The Spotidown page is refreshed every 5 minutes to maintain a valid session.
- **Rate Limits**: Excessive usage may trigger Spotidown or Spotify rate limits.

## License

MIT

## Disclaimer

This repository is for educational purposes only. Downloading copyrighted material without permission may violate Spotify's Terms of Service and/or local laws. Use responsibly.

## Credits

- [spotidown.app](https://spotidown.app/)
- [spotify-web-api-node](https://github.com/thelinmichael/spotify-web-api-node)
- [Puppeteer](https://pptr.dev/)
- [Bun](https://bun.sh/)
