class SpotifyDownloader {
    constructor() {
        this.serverUrl = 'http://localhost:3045';
        this.downloadHistory = this.loadHistory();
        this.init();
    }

    init() {
        this.bindEvents();
        this.loadConfig();
        this.renderHistory();
    }

    bindEvents() {
        // Download button
        document.getElementById('downloadBtn').addEventListener('click', () => {
            this.handleDownload();
        });

        // Enter key in URL input
        document.getElementById('spotifyUrl').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleDownload();
            }
        });

        // Server URL change
        document.getElementById('serverUrl').addEventListener('change', (e) => {
            this.serverUrl = e.target.value;
            this.saveConfig();
        });

        // Clear history button
        document.getElementById('clearHistoryBtn').addEventListener('click', () => {
            this.clearHistory();
        });
    }

    loadConfig() {
        const savedUrl = localStorage.getItem('spotifyDownloader_serverUrl');
        if (savedUrl) {
            this.serverUrl = savedUrl;
            document.getElementById('serverUrl').value = savedUrl;
        }
    }

    saveConfig() {
        localStorage.setItem('spotifyDownloader_serverUrl', this.serverUrl);
    }

    loadHistory() {
        const saved = localStorage.getItem('spotifyDownloader_history');
        return saved ? JSON.parse(saved) : [];
    }

    saveHistory() {
        localStorage.setItem('spotifyDownloader_history', JSON.stringify(this.downloadHistory));
    }

    extractTrackId(url) {
        // Handle different URL formats
        const patterns = [
            /spotify:track:([a-zA-Z0-9]+)/,
            /open\.spotify\.com\/track\/([a-zA-Z0-9]+)/,
            /spotify\.com\/track\/([a-zA-Z0-9]+)/
        ];

        for (const pattern of patterns) {
            const match = url.match(pattern);
            if (match) {
                return match[1];
            }
        }

        // Check if it's an ISRC code (12 characters, alphanumeric)
        if (/^[A-Z0-9]{12}$/.test(url.trim())) {
            return { isrc: url.trim() };
        }

        return null;
    }

    validateUrl(url) {
        if (!url || url.trim() === '') {
            return { valid: false, message: 'Please enter a Spotify URL or ISRC code' };
        }

        const trackId = this.extractTrackId(url.trim());
        if (!trackId) {
            return { 
                valid: false, 
                message: 'Invalid Spotify URL format. Please use: https://open.spotify.com/track/... or spotify:track:... or ISRC code' 
            };
        }

        return { valid: true, trackId };
    }

    showStatus(title, message, type = 'info') {
        const statusSection = document.getElementById('statusSection');
        const statusTitle = document.getElementById('statusTitle');
        const statusMessage = document.getElementById('statusMessage');
        const progressFill = document.getElementById('progressFill');

        statusTitle.textContent = title;
        statusMessage.textContent = message;
        
        // Update status card class
        statusSection.className = `status-section status-${type}`;
        
        // Show status section
        statusSection.style.display = 'block';
        
        // Reset progress
        progressFill.style.width = '0%';
    }

    updateProgress(percentage) {
        const progressFill = document.getElementById('progressFill');
        progressFill.style.width = `${percentage}%`;
    }

    hideStatus() {
        document.getElementById('statusSection').style.display = 'none';
    }

    async handleDownload() {
        const urlInput = document.getElementById('spotifyUrl');
        const downloadBtn = document.getElementById('downloadBtn');
        const url = urlInput.value.trim();

        // Validate URL
        const validation = this.validateUrl(url);
        if (!validation.valid) {
            this.showStatus('Error', validation.message, 'error');
            setTimeout(() => this.hideStatus(), 5000);
            return;
        }

        // Disable button and show loading
        downloadBtn.disabled = true;
        downloadBtn.innerHTML = '<i class="fas fa-spinner loading"></i> Processing...';
        
        this.showStatus('Processing', 'Preparing download...', 'info');
        this.updateProgress(20);

        try {
            const { trackId } = validation;
            let downloadUrl;
            let trackInfo = { name: 'Unknown Track', artist: 'Unknown Artist' };

            if (trackId.isrc) {
                // Handle ISRC lookup
                this.updateProgress(40);
                this.showStatus('Processing', 'Looking up track by ISRC...', 'info');
                
                downloadUrl = await this.downloadByISRC(trackId.isrc);
            } else {
                // Handle track ID
                this.updateProgress(40);
                this.showStatus('Processing', 'Processing track...', 'info');
                
                downloadUrl = await this.downloadByTrackId(trackId);
            }

            this.updateProgress(80);
            this.showStatus('Success', 'Download ready! Redirecting...', 'success');

            // Add to history
            this.addToHistory({
                url: url,
                downloadUrl: downloadUrl,
                name: trackInfo.name,
                artist: trackInfo.artist,
                timestamp: new Date().toISOString()
            });

            // Redirect to download
            setTimeout(() => {
                window.open(downloadUrl, '_blank');
                this.hideStatus();
                urlInput.value = '';
            }, 1000);

        } catch (error) {
            console.error('Download error:', error);
            this.showStatus('Error', error.message || 'Failed to download track', 'error');
            setTimeout(() => this.hideStatus(), 5000);
        } finally {
            // Re-enable button
            downloadBtn.disabled = false;
            downloadBtn.innerHTML = '<i class="fas fa-download"></i> Download';
        }
    }

    async downloadByTrackId(trackId) {
        const response = await fetch(`${this.serverUrl}/track/${trackId}`, {
            method: 'GET',
            redirect: 'manual'
        });

        if (response.status === 302 || response.status === 301) {
            return response.headers.get('Location');
        }

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `Server error: ${response.status}`);
        }

        throw new Error('Unexpected response from server');
    }

    async downloadByISRC(isrc) {
        const response = await fetch(`${this.serverUrl}/isrc/${isrc}`, {
            method: 'GET',
            redirect: 'manual'
        });

        if (response.status === 302 || response.status === 301) {
            return response.headers.get('Location');
        }

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `Server error: ${response.status}`);
        }

        throw new Error('Unexpected response from server');
    }

    addToHistory(item) {
        this.downloadHistory.unshift(item);
        
        // Keep only last 50 items
        if (this.downloadHistory.length > 50) {
            this.downloadHistory = this.downloadHistory.slice(0, 50);
        }
        
        this.saveHistory();
        this.renderHistory();
    }

    renderHistory() {
        const historyList = document.getElementById('historyList');
        const clearBtn = document.getElementById('clearHistoryBtn');

        if (this.downloadHistory.length === 0) {
            historyList.innerHTML = `
                <div class="empty-state">
                    <i class="fas fa-music"></i>
                    <p>No downloads yet</p>
                    <small>Your download history will appear here</small>
                </div>
            `;
            clearBtn.style.display = 'none';
            return;
        }

        clearBtn.style.display = 'block';

        historyList.innerHTML = this.downloadHistory.map((item, index) => `
            <div class="history-item">
                <div class="history-info">
                    <div class="history-title">${this.escapeHtml(item.name)}</div>
                    <div class="history-artist">${this.escapeHtml(item.artist)}</div>
                    <div class="history-url">${this.escapeHtml(item.url)}</div>
                </div>
                <div class="history-actions">
                    <button class="history-btn" onclick="spotifyDownloader.redownload('${item.downloadUrl}')" title="Download again">
                        <i class="fas fa-download"></i>
                    </button>
                    <button class="history-btn" onclick="spotifyDownloader.removeFromHistory(${index})" title="Remove from history">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }

    redownload(downloadUrl) {
        window.open(downloadUrl, '_blank');
    }

    removeFromHistory(index) {
        this.downloadHistory.splice(index, 1);
        this.saveHistory();
        this.renderHistory();
    }

    clearHistory() {
        if (confirm('Are you sure you want to clear all download history?')) {
            this.downloadHistory = [];
            this.saveHistory();
            this.renderHistory();
        }
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the application
const spotifyDownloader = new SpotifyDownloader();

// Add some utility functions for better UX
document.addEventListener('DOMContentLoaded', () => {
    // Auto-focus URL input
    document.getElementById('spotifyUrl').focus();
    
    // Add paste event listener for better UX
    document.getElementById('spotifyUrl').addEventListener('paste', (e) => {
        setTimeout(() => {
            const url = e.target.value.trim();
            if (url) {
                // Auto-validate on paste
                const validation = spotifyDownloader.validateUrl(url);
                if (validation.valid) {
                    e.target.style.borderColor = '#28a745';
                } else {
                    e.target.style.borderColor = '#dc3545';
                }
                
                // Reset border color after a delay
                setTimeout(() => {
                    e.target.style.borderColor = '#e1e5e9';
                }, 2000);
            }
        }, 100);
    });

    // Add input validation feedback
    document.getElementById('spotifyUrl').addEventListener('input', (e) => {
        const url = e.target.value.trim();
        if (url) {
            const validation = spotifyDownloader.validateUrl(url);
            if (validation.valid) {
                e.target.style.borderColor = '#28a745';
            } else {
                e.target.style.borderColor = '#dc3545';
            }
        } else {
            e.target.style.borderColor = '#e1e5e9';
        }
    });
});