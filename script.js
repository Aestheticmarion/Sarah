(function(){
  const moonstrip = document.getElementById('moonstrip');
  const noteEl = document.getElementById('note');
  const audioBtn = document.getElementById('audioBtn');
  const player = document.getElementById('player');

  let playing = false;

  // ---- moon phase strip: 30 lit moons = one full month ----
  for(let i=0;i<30;i++){
    const m = document.createElement('div');
    m.className = 'moon lit';
    moonstrip.appendChild(m);
  }

  // ---- background song: just plays/pauses the <audio> element ----
  audioBtn.addEventListener('click', ()=>{
    if(playing){
      player.pause();
      audioBtn.textContent = '♪';
      audioBtn.setAttribute('aria-label','Play background song');
    } else {
      player.play().catch(()=>{});
      audioBtn.textContent = '❚❚';
      audioBtn.setAttribute('aria-label','Pause background song');
    }
    playing = !playing;
  });

  // ---- note: saves what you type so it's there if you reload ----
  if(window.storage){
    let noteTimer;
    noteEl.addEventListener('input', ()=>{
      clearTimeout(noteTimer);
      noteTimer = setTimeout(()=>{
        window.storage.set('note', noteEl.value, false).catch(()=>{});
      }, 500);
    });
    window.storage.get('note', false)
      .then(r=>{ if(r) noteEl.value = r.value; })
      .catch(()=>{});
  }
})();