// Load musicplayer HTML into the page
fetch('musicplayer/musicPlayer.html')
  .then(response => response.text())
  .then(data => {
    document.getElementById('music-player').innerHTML = data;
  })
  .catch(error => console.error('Error loading navbar:', error));
