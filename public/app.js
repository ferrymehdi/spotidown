const baseUrlInput = document.getElementById('baseUrl');
const trackUrlInput = document.getElementById('trackUrl');
const isrcInput = document.getElementById('isrc');
const openBtn = document.getElementById('btnOpenDownload');
const openIsrcBtn = document.getElementById('btnOpenIsrc');
const showMetaBtn = document.getElementById('btnShowMeta');
const metaBox = document.getElementById('meta');

function getDefaultBaseUrl() {
  try {
    return window.location.origin;
  } catch {
    return 'http://localhost:3045';
  }
}

function normalizeBaseUrl(raw) {
  const value = (raw || '').trim();
  if (!value) return getDefaultBaseUrl();
  return value.endsWith('/') ? value.slice(0, -1) : value;
}

function saveBaseUrl(value) {
  localStorage.setItem('proxyBaseUrl', normalizeBaseUrl(value));
}

function loadBaseUrl() {
  return localStorage.getItem('proxyBaseUrl') || getDefaultBaseUrl();
}

function extractTrackId(input) {
  if (!input) return '';
  const s = input.trim();
  // spotify:track:ID
  const uriMatch = s.match(/spotify:track:([a-zA-Z0-9]{10,})/);
  if (uriMatch) return uriMatch[1];
  // https://open.spotify.com/track/ID
  const urlMatch = s.match(/open\.spotify\.com\/track\/([a-zA-Z0-9]{10,})/);
  if (urlMatch) return urlMatch[1];
  // raw ID fallback
  if (/^[a-zA-Z0-9]{10,}$/.test(s)) return s;
  return '';
}

function openDownloadForTrackId(trackId) {
  const base = loadBaseUrl();
  const href = `${base}/track/${trackId}`;
  window.open(href, '_blank');
}

function openDownloadForIsrc(isrc) {
  const base = loadBaseUrl();
  const href = `${base}/isrc/${encodeURIComponent(isrc.trim())}`;
  window.open(href, '_blank');
}

async function fetchOEmbedForTrackId(trackId) {
  const url = `https://open.spotify.com/oembed?url=${encodeURIComponent(
    `https://open.spotify.com/track/${trackId}`
  )}`;
  const res = await fetch(url, { mode: 'cors' });
  if (!res.ok) throw new Error('Failed to fetch oEmbed');
  return await res.json();
}

function renderMeta(oembed) {
  metaBox.classList.remove('hidden');
  metaBox.innerHTML = `
    <div class="flex items-start gap-3">
      ${oembed.thumbnail_url ? `<img src="${oembed.thumbnail_url}" alt="art" class="w-16 h-16 rounded object-cover"/>` : ''}
      <div>
        <div class="font-medium">${oembed.title || 'Unknown title'}</div>
        <div class="text-gray-600">${oembed.author_name || ''}</div>
        <a href="${oembed.provider_url || 'https://open.spotify.com'}" target="_blank" class="text-emerald-700 hover:underline text-xs">Open on Spotify</a>
      </div>
    </div>
  `;
}

function showError(message) {
  metaBox.classList.remove('hidden');
  metaBox.innerHTML = `<div class="text-red-700">${message}</div>`;
}

// Init
(function init() {
  baseUrlInput.value = loadBaseUrl();

  baseUrlInput.addEventListener('input', () => saveBaseUrl(baseUrlInput.value));

  openBtn.addEventListener('click', () => {
    const trackId = extractTrackId(trackUrlInput.value);
    if (!trackId) return showError('Please provide a valid Spotify track URL or ID.');
    openDownloadForTrackId(trackId);
  });

  openIsrcBtn.addEventListener('click', () => {
    const isrc = (isrcInput.value || '').trim();
    if (!isrc) return showError('Please provide a valid ISRC.');
    openDownloadForIsrc(isrc);
  });

  showMetaBtn.addEventListener('click', async () => {
    const trackId = extractTrackId(trackUrlInput.value);
    if (!trackId) return showError('Please provide a valid Spotify track URL or ID.');
    try {
      const data = await fetchOEmbedForTrackId(trackId);
      renderMeta(data);
    } catch (e) {
      showError('Could not load metadata.');
    }
  });
})();
