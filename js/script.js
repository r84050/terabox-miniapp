// Initialize Telegram Web App
const tg = window.Telegram.WebApp;

if (tg) {
  tg.ready();
  tg.expand();
  try {
    tg.setHeaderColor("#0f1115");
    tg.setBackgroundColor("#0f1115");
  } catch (e) {
    console.log("Could not set colors:", e);
  }

  tg.BackButton.show();
  tg.BackButton.onClick(() => tg.close());
}

// Parse URL parameters
function getUrlParams() {
  const params = new URLSearchParams(window.location.search);
  return {
    videoUrl: params.get('v') || '',
    fileName: params.get('n') || 'Video',
    quality: params.get('q') || '720p',
    size: params.get('s') || '',
    downloadUrl: params.get('d') || ''
  };
}

// Populate page with data from URL parameters
function initializePage() {
  const params = getUrlParams();
  
  // Update page title
  document.getElementById('page-title').textContent = params.fileName;
  
  // Update video source
  const videoSource = document.getElementById('video-source');
  const videoPlayer = document.getElementById('player');
  if (params.videoUrl) {
    videoSource.src = params.videoUrl;
    videoPlayer.load();
  }
  
  // Update file info
  document.getElementById('file-name').textContent = `📁 ${params.fileName}`;
  document.getElementById('file-size').textContent = `💾 ${params.size}`;
  document.getElementById('file-quality').textContent = `🎞️ ${params.quality}`;
  
  // Update download button
  const downloadBtn = document.getElementById('download-btn');
  if (params.downloadUrl) {
    downloadBtn.href = params.downloadUrl;
  } else if (params.videoUrl) {
    downloadBtn.href = params.videoUrl;
  }
}

// Share button handler
document.getElementById('share-btn').addEventListener('click', () => {
  const url = window.location.href;
  if (navigator.share) {
    navigator.share({
      title: document.getElementById('page-title').textContent,
      url: url,
    }).catch(() => {});
  } else if (tg && tg.showPopup) {
    tg.showPopup({
      title: "Share Link",
      message: url,
      buttons: [{ type: "ok" }],
    });
  } else {
    navigator.clipboard.writeText(url).then(() => {
      alert("Link copied!");
    }).catch(() => {
      alert("Could not copy link");
    });
  }
});

// Video error handler
const video = document.getElementById('player');
video.addEventListener('error', () => {
  alert('⚠️ Video failed to load. Try the Download button.');
});

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializePage);
} else {
  initializePage();
}