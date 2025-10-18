class SpotifyDownloader {
    constructor() {
        this.serverUrl = localStorage.getItem('serverUrl') || 'http://localhost:3045';
        this.downloadHistory = JSON.parse(localStorage.getItem('downloadHistory') || '[]');
        this.init();
    }

    init() {
        // Set server URL in input
        document.getElementById('serverUrl').value = this.serverUrl;
        
        // Load download history
        this.renderHistory();
        
        // Add event listeners
        this.addEventListeners();
    }

    addEventListeners() {
        // Enter key support for inputs
        document.getElementById('spotifyUrl').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.downloadTrack();
        });
        
        document.getElementById('isrcCode').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.downloadByISRC();
        });
        
        document.getElementById('serverUrl').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.saveSettings();
        });
    }

    extractTrackId(url) {
        // Handle various Spotify URL formats
        const patterns = [
            /spotify:track:([a-zA-Z0-9]+)/,
            /open\.spotify\.com\/track\/([a-zA-Z0-9]+)/,
            /^([a-zA-Z0-9]+)$/ // Direct track ID
        ];

        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match) return match[1];
        }
        
        return null;
    }

    showStatus(message, type = 'loading') {
        const statusCard = document.getElementById('statusCard');
        const statusIcon = document.getElementById('statusIcon');
        const statusText = document.getElementById('statusText');
        
        statusCard.style.display = 'block';
        statusText.textContent = message;
        
        // Clear previous classes
        statusIcon.className = '';
        statusText.className = 'status-text';
        
        switch (type) {
            case 'loading':
                statusIcon.innerHTML = '<div class="loading"></div>';
                statusText.classList.add('status-loading');
                break;
            case 'success':
                statusIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
                statusIcon.classList.add('status-success');
                statusText.classList.add('status-success');
                break;
            case 'error':
                statusIcon.innerHTML = '<i class="fas fa-exclamation-circle"></i>';
                statusIcon.classList.add('status-error');
                statusText.classList.add('status-error');
                break;
        }
        
        // Auto-hide success/error messages after 5 seconds
        if (type !== 'loading') {
            setTimeout(() => {
                statusCard.style.display = 'none';
            }, 5000);
        }
    }

    hideStatus() {
        document.getElementById('statusCard').style.display = 'none';
    }

    async downloadTrack() {
        const input = document.getElementById('spotifyUrl');
        const url = input.value.trim();
        const downloadBtn = document.getElementById('downloadBtn');
        
        if (!url) {
            this.showStatus('Please enter a Spotify URL or track ID', 'error');
            return;
        }

        const trackId = this.extractTrackId(url);
        if (!trackId) {
            this.showStatus('Invalid Spotify URL or track ID format', 'error');
            return;
        }

        try {
            downloadBtn.disabled = true;
            downloadBtn.innerHTML = '<div class="loading"></div> Processing...';
            this.showStatus('Processing track download...', 'loading');

            const response = await fetch(`${this.serverUrl}/track/${trackId}`, {
                method: 'GET',
                redirect: 'manual' // Don't follow redirects automatically
            });

            if (response.type === 'opaqueredirect' || response.status === 302) {
                // Handle redirect - get the download URL from Location header
                const downloadUrl = response.headers.get('Location') || response.url;
                
                if (downloadUrl && downloadUrl !== `${this.serverUrl}/track/${trackId}`) {
                    // Create a temporary link to trigger download
                    const link = document.createElement('a');
                    link.href = downloadUrl;
                    link.download = `spotify-track-${trackId}.mp3`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    
                    this.showStatus('Download started! Check your downloads folder.', 'success');
                    this.addToHistory({
                        type: 'track',
                        id: trackId,
                        url: url,
                        downloadUrl: downloadUrl,
                        timestamp: new Date().toISOString()
                    });
                } else {
                    // If no redirect, try to handle as direct response
                    window.open(`${this.serverUrl}/track/${trackId}`, '_blank');
                    this.showStatus('Download initiated in new tab', 'success');
                    this.addToHistory({
                        type: 'track',
                        id: trackId,
                        url: url,
                        timestamp: new Date().toISOString()
                    });
                }
            } else if (response.ok) {
                // Handle JSON response
                const data = await response.json();
                if (data.error) {
                    this.showStatus(`Error: ${data.message}`, 'error');
                } else if (data.url) {
                    window.open(data.url, '_blank');
                    this.showStatus('Download started!', 'success');
                    this.addToHistory({
                        type: 'track',
                        id: trackId,
                        url: url,
                        downloadUrl: data.url,
                        name: data.name,
                        artist: data.artist,
                        timestamp: new Date().toISOString()
                    });
                }
            } else {
                const errorData = await response.json().catch(() => ({}));
                this.showStatus(`Server error: ${errorData.message || 'Unknown error'}`, 'error');
            }

        } catch (error) {
            console.error('Download error:', error);
            this.showStatus(`Network error: ${error.message}`, 'error');
        } finally {
            downloadBtn.disabled = false;
            downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download';
            input.value = '';
        }
    }

    async downloadByISRC() {
        const input = document.getElementById('isrcCode');
        const isrc = input.value.trim();
        const isrcBtn = document.getElementById('isrcBtn');
        
        if (!isrc) {
            this.showStatus('Please enter an ISRC code', 'error');
            return;
        }

        try {
            isrcBtn.disabled = true;
            isrcBtn.innerHTML = '<div class="loading"></div> Processing...';
            this.showStatus('Looking up track by ISRC...', 'loading');

            const response = await fetch(`${this.serverUrl}/isrc/${isrc}`, {
                method: 'GET',
                redirect: 'manual'
            });

            if (response.type === 'opaqueredirect' || response.status === 302) {
                const downloadUrl = response.headers.get('Location') || response.url;
                
                if (downloadUrl && downloadUrl !== `${this.serverUrl}/isrc/${isrc}`) {
                    const link = document.createElement('a');
                    link.href = downloadUrl;
                    link.download = `spotify-isrc-${isrc}.mp3`;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                    
                    this.showStatus('Download started! Check your downloads folder.', 'success');
                    this.addToHistory({
                        type: 'isrc',
                        id: isrc,
                        downloadUrl: downloadUrl,
                        timestamp: new Date().toISOString()
                    });
                } else {
                    window.open(`${this.serverUrl}/isrc/${isrc}`, '_blank');
                    this.showStatus('Download initiated in new tab', 'success');
                    this.addToHistory({
                        type: 'isrc',
                        id: isrc,
                        timestamp: new Date().toISOString()
                    });
                }
            } else if (response.ok) {
                const data = await response.json();
                if (data.error) {
                    this.showStatus(`Error: ${data.message}`, 'error');
                } else if (data.url) {
                    window.open(data.url, '_blank');
                    this.showStatus('Download started!', 'success');
                    this.addToHistory({
                        type: 'isrc',
                        id: isrc,
                        downloadUrl: data.url,
                        name: data.name,
                        artist: data.artist,
                        timestamp: new Date().toISOString()
                    });
                }
            } else {
                const errorData = await response.json().catch(() => ({}));
                this.showStatus(`Server error: ${errorData.message || 'Track not found'}`, 'error');
            }

        } catch (error) {
            console.error('ISRC download error:', error);
            this.showStatus(`Network error: ${error.message}`, 'error');
        } finally {
            isrcBtn.disabled = false;
            isrcBtn.innerHTML = '<i class="fas fa-download"></i> Download';
            input.value = '';
        }
    }

    addToHistory(item) {
        // Add to beginning of array
        this.downloadHistory.unshift(item);
        
        // Keep only last 50 downloads
        if (this.downloadHistory.length > 50) {
            this.downloadHistory = this.downloadHistory.slice(0, 50);
        }
        
        // Save to localStorage
        localStorage.setItem('downloadHistory', JSON.stringify(this.downloadHistory));
        
        // Re-render history
        this.renderHistory();
    }

    renderHistory() {
        const historyList = document.getElementById('historyList');
        
        if (this.downloadHistory.length === 0) {
            historyList.innerHTML = `
                <div class="empty-history">
                    <i class="fas fa-music"></i>
                    <p>No downloads yet. Start by entering a Spotify URL above!</p>
                </div>
            `;
            return;
        }

        historyList.innerHTML = this.downloadHistory.map(item => {
            const date = new Date(item.timestamp).toLocaleString();
            const title = item.name || `${item.type.toUpperCase()}: ${item.id}`;
            const subtitle = item.artist || `Downloaded on ${date}`;
            
            return `
                <div class="history-item">
                    <div class="history-info">
                        <div class="history-title">${this.escapeHtml(title)}</div>
                        <div class="history-details">
                            <span><i class="fas fa-calendar"></i> ${date}</span>
                            ${item.type === 'track' ? `<span><i class="fas fa-link"></i> Track ID: ${item.id}</span>` : ''}
                            ${item.type === 'isrc' ? `<span><i class="fas fa-barcode"></i> ISRC: ${item.id}</span>` : ''}
                        </div>
                    </div>
                    <div class="history-actions">
                        ${item.downloadUrl ? `<button class="history-btn" onclick="window.open('${item.downloadUrl}', '_blank')" title="Download again">
                            <i class="fas fa-download"></i>
                        </button>` : ''}
                        ${item.url ? `<button class="history-btn" onclick="navigator.clipboard.writeText('${item.url}')" title="Copy URL">
                            <i class="fas fa-copy"></i>
                        </button>` : ''}
                        <button class="history-btn" onclick="downloader.removeFromHistory('${item.timestamp}')" title="Remove">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    }

    removeFromHistory(timestamp) {
        this.downloadHistory = this.downloadHistory.filter(item => item.timestamp !== timestamp);
        localStorage.setItem('downloadHistory', JSON.stringify(this.downloadHistory));
        this.renderHistory();
    }

    clearHistory() {
        if (confirm('Are you sure you want to clear all download history?')) {
            this.downloadHistory = [];
            localStorage.removeItem('downloadHistory');
            this.renderHistory();
            this.showStatus('Download history cleared', 'success');
        }
    }

    saveSettings() {
        const serverUrlInput = document.getElementById('serverUrl');
        const newServerUrl = serverUrlInput.value.trim();
        
        if (!newServerUrl) {
            this.showStatus('Please enter a valid server URL', 'error');
            return;
        }

        // Remove trailing slash
        this.serverUrl = newServerUrl.replace(/\/$/, '');
        localStorage.setItem('serverUrl', this.serverUrl);
        
        this.showStatus('Settings saved successfully!', 'success');
        this.toggleSettings();
    }

    toggleSettings() {
        const panel = document.getElementById('settingsPanel');
        panel.classList.toggle('active');
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Test server connection
    async testConnection() {
        try {
            this.showStatus('Testing server connection...', 'loading');
            const response = await fetch(`${this.serverUrl}/health`, {
                method: 'GET',
                timeout: 5000
            });
            
            if (response.ok) {
                this.showStatus('Server connection successful!', 'success');
            } else {
                this.showStatus('Server is reachable but may not be working correctly', 'error');
            }
        } catch (error) {
            this.showStatus(`Cannot connect to server: ${error.message}`, 'error');
        }
    }
}

// Global functions for HTML onclick handlers
let downloader;

function toggleSettings() {
    downloader.toggleSettings();
}

function saveSettings() {
    downloader.saveSettings();
}

function downloadTrack() {
    downloader.downloadTrack();
}

function downloadByISRC() {
    downloader.downloadByISRC();
}

function clearHistory() {
    downloader.clearHistory();
}

function testConnection() {
    downloader.testConnection();
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    downloader = new SpotifyDownloader();
    
    // Add some helpful keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K to focus on URL input
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            document.getElementById('spotifyUrl').focus();
        }
        
        // Escape to close settings
        if (e.key === 'Escape') {
            const panel = document.getElementById('settingsPanel');
            if (panel.classList.contains('active')) {
                downloader.toggleSettings();
            }
        }
    });
});