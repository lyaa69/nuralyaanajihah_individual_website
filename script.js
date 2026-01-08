// Simple alert for project requirement
window.addEventListener('load', function() {
  alert('Assalamualaikum, \nWelcome to my IMD318 personal website! \nEnjoy browsing my page.');
});

// Small digital clock for header
function startClock(){
  const el = document.getElementById('clock');
  if(!el) return;
  setInterval(() => {
    const now = new Date();
    el.textContent = now.toLocaleTimeString();
  }, 1000);
}
startClock();
