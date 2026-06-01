function parseQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

async function loadJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Failed to load ${path}`);
  return response.json();
}

function showVideoNotFound() {
  document.getElementById('videoTitle').textContent = 'Video not available';
  document.getElementById('videoMeta').textContent = 'The requested talk video could not be found or no video ID was provided.';
  document.getElementById('videoFrame').style.display = 'none';
  const alert = document.getElementById('videoAlert');
  alert.style.display = 'block';
  alert.textContent = 'Please return to the homepage and choose another talk, or add a valid YouTube video ID to the talk JSON entry.';
}

async function init() {
  const videoId = parseQueryParam('video');
  if (!videoId) {
    showVideoNotFound();
    return;
  }

  try {
    const data = await loadJson('data/talks.json');
    const talk = data.talks.find(item => item.youtubeId === videoId);
    if (!talk) {
      showVideoNotFound();
      return;
    }

    document.getElementById('videoTitle').textContent = talk.title;
    document.getElementById('videoMeta').textContent = `${talk.date} • ${talk.venue}`;
    document.getElementById('videoFrame').src = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?rel=0&showinfo=0`;
  } catch (error) {
    console.error(error);
    showVideoNotFound();
  }
}

init();
