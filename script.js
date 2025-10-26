(function(){
  const startBtn = document.getElementById('startBtn');
  const resetBtn = document.getElementById('resetBtn');
  const touchArea = document.getElementById('touchArea');
  const bigText = document.getElementById('bigText');
  const statusText = document.getElementById('statusText');
  const tapCountEl = document.getElementById('tapCount');
  const resultBox = document.getElementById('result');
  const finalCount = document.getElementById('finalCount');
  const hint = document.getElementById('hint');
  const watermelon = document.getElementById('watermelon');

  let taps = 0;
  let countdown = null;
  let gameTimer = null;
  let gameRunning = false;

  let watermelonY = 0;
  let watermelonScale = 1;

  const GAME_SECONDS = 5;
  const COUNTDOWN_SECONDS = 3;

  function setBigText(time){ bigText.textContent = time.toFixed(1); }
  function updateTapDisplay(){ tapCountEl.textContent = taps; }

  function animateCircle(){
    tapCountEl.style.transform = 'scale(1.3)';
    setTimeout(()=>{ tapCountEl.style.transform = 'scale(1)'; }, 150);
  }

  function animateWatermelon(){
    watermelonScale += 0.05;
    watermelonY -= 5;
    watermelon.style.transform = `translateY(${watermelonY}px) scale(${watermelonScale})`;
  }

  function startSequence(){
    taps = 0; updateTapDisplay(); resultBox.style.display='none';
    startBtn.disabled = true; resetBtn.disabled = true;
    statusText.textContent = '카운트다운';

    let t = COUNTDOWN_SECONDS;
    setBigText(t);

    countdown = setInterval(()=>{
      t -= 0.1;
      if(t > 0){ setBigText(t); }
      else{
        clearInterval(countdown);
        beginGame();
      }
    }, 100);
  }

  function beginGame(){
    gameRunning = true;
    statusText.textContent = '게임 시작!';
    let remaining = GAME_SECONDS;
    setBigText(remaining);

    gameTimer = setInterval(()=>{
      remaining -= 0.1;
      if(remaining >= 0) setBigText(remaining);
      if(remaining <= 0){
        endGame();
      }
    }, 100);

    setTimeout(()=>{ if(gameRunning) endGame(); }, GAME_SECONDS*1000 + 50);
  }

  function endGame(){
    gameRunning = false;
    clearInterval(gameTimer);
    setBigText(0);
    statusText.textContent = '게임 종료';
    finalCount.textContent = taps + ' 탭';
    resultBox.style.display = 'block';
    hint.textContent = '다시 시작하려면 시작 버튼을 누르세요.';
    startBtn.disabled = false; resetBtn.disabled = false;
  }

  function resetAll(){
    clearInterval(countdown); clearInterval(gameTimer);
    taps = 0; updateTapDisplay(); gameRunning = false;
    setBigText(COUNTDOWN_SECONDS);
    statusText.textContent = '준비하세요';
    resultBox.style.display='none';
    hint.textContent = '원하면 즉시 시작하세요.';
    startBtn.disabled = false; resetBtn.disabled = false;

    watermelonY = 0;
    watermelonScale = 1;
    watermelon.style.transform = `translateY(${watermelonY}px) scale(${watermelonScale})`;
  }

  function registerTap(e){
    e.preventDefault();
    if(!gameRunning) return;
    taps += 1;
    updateTapDisplay();
    animateCircle();
    animateWatermelon();
    if(navigator.vibrate) navigator.vibrate(20);
  }

  function keyTap(e){
    if(e.code === 'Space' || e.code === 'Enter'){
      e.preventDefault();
      if(gameRunning){ registerTap(e); }
    }
  }

  startBtn.addEventListener('click', startSequence);
  resetBtn.addEventListener('click', resetAll);
  touchArea.addEventListener('touchstart', registerTap, {passive:false});
  touchArea.addEventListener('mousedown', registerTap);
  window.addEventListener('keydown', keyTap);

  resetAll();
})();
