// Memory Match
function memoryGame(){
  const container=document.getElementById('game-container');
  container.innerHTML='';
  // Simple 6 card matching game
  const cards=['❤️','💖','💜','❤️','💖','💜'];
  let shuffled=cards.sort(()=>0.5-Math.random());
  let selected=[];
  let cardDivs=[];
  
  shuffled.forEach((c,i)=>{
    const div=document.createElement('div');
    div.className='memory-card';
    div.textContent='❓';
    div.style.display='inline-block';
    div.style.margin='10px';
    div.style.fontSize='40px';
    div.style.width='60px';
    div.style.height='60px';
    div.style.textAlign='center';
    div.style.lineHeight='60px';
    div.style.border='2px solid #fff';
    div.style.borderRadius='10px';
    div.style.cursor='pointer';
    div.addEventListener('click',()=>{
      if(div.textContent==='❓'){
        div.textContent=c;
        selected.push({div,c});
        if(selected.length===2){
          if(selected[0].c===selected[1].c){
            selected.forEach(s=>s.div.style.background='lime');
          } else {
            setTimeout(()=>selected.forEach(s=>s.div.textContent='❓'),500);
          }
          selected=[];
        }
      }
    });
    container.appendChild(div);
    cardDivs.push(div);
  });
}

// Balloon Pop
function balloonGame(){
  const container=document.getElementById('game-container');
  container.innerHTML='';
  let score=0;
  const info=document.createElement('p'); info.textContent='Score: 0'; container.appendChild(info);
  const gameArea=document.createElement('div'); container.appendChild(gameArea);
  gameArea.style.position='relative'; gameArea.style.height='300px';
  gameArea.style.background='rgba(255,255,255,0.2)'; gameArea.style.borderRadius='10px';
  
  function spawnBalloon(){
    const balloon=document.createElement('div');
    balloon.textContent='🎈';
    balloon.style.position='absolute';
    balloon.style.left=Math.random()*250+'px';
    balloon.style.bottom='0px';
    balloon.style.fontSize='30px';
    balloon.style.cursor='pointer';
    gameArea.appendChild(balloon);
    let id=setInterval(()=>{
      balloon.style.bottom=parseInt(balloon.style.bottom)+2+'px';
      if(parseInt(balloon.style.bottom)>250){ clearInterval(id); balloon.remove(); }
    },20);
    balloon.addEventListener('click',()=>{
      score++; info.textContent='Score: '+score;
      clearInterval(id); balloon.remove();
    });
  }
  let spawn=setInterval(spawnBalloon,800);
  setTimeout(()=>clearInterval(spawn),15000); // 15 seconds game
}

// Click Heart
function clickHeartGame(){
  const container=document.getElementById('game-container');
  container.innerHTML='';
  let score=0;
  const info=document.createElement('p'); info.textContent='Score: 0'; container.appendChild(info);
  const gameArea=document.createElement('div'); container.appendChild(gameArea);
  gameArea.style.position='relative'; gameArea.style.height='300px';
  gameArea.style.background='rgba(255,255,255,0.2)'; gameArea.style.borderRadius='10px';
  
  function spawnHeart(){
    const h=document.createElement('div');
    h.textContent='❤️';
    h.style.position='absolute';
    h.style.left=Math.random()*250+'px';
    h.style.top=Math.random()*250+'px';
    h.style.fontSize='30px';
    h.style.cursor='pointer';
    gameArea.appendChild(h);
    h.addEventListener('click',()=>{
      score++; info.textContent='Score: '+score;
      h.remove();
    });
    setTimeout(()=>{ if(h.parentNode) h.remove(); },2000);
  }
  let spawn=setInterval(spawnHeart,600);
  setTimeout(()=>clearInterval(spawn),15000);
}

// ------------------
// Love Letter Typing
// ------------------
const letterText=`Happy birthday to my beloved wife ranim may Allah bless you and make you happy in life and always just wanna tell you something from my heart that always kept me from you to say this so yeah today is the day that I could express my true feelings for you , ranim your the most amazing person I have ever ever met in my life you always makes me so feel better and make my heart blessed a lot your existence makes me stronger and feel better since ever you came into my life wallah everything changed I can’t express how much I love you so much I would even definitely give you my whole heart to your hands and keep me safe in ur soul, Wallahi I pray to Allah that I marry you and just make my life better and best with you , your my favorite person in the universe and your my best friend forever and every universe of us ml I really appreciate everything that you do for me and wallah your heart my life my soul I am most thankful to meet you and how blessed I’m in life I could literally flex the whole world and say my Girlfriend is the best I wish there are people same like you to experience someone like you to feel how lucky I am, you always made me happy and always keep me safe like a mother to me , always tells my mistake and be mad at me wallah I really appreciate and wallah thank you so much so so much , and your the most beautiful woman in my entire life and I love you so much more than anyone I just wanna say that you will be one of my best memories ever I hope you stay forever in my heart and my whole life so yeah my love happiest birthday to you and enjoy your day ml may Allah make you more smiles and laughter and happiness in life inshallah ❤️❤️`;

function startTypingLetter(){
  const letterDiv=document.getElementById('letter');
  letterDiv.innerHTML='';
  let i=0;
  const typing=setInterval(()=>{
    letterDiv.innerHTML+=letterText.charAt(i);
    i++;
    if(i>=letterText.length) clearInterval(typing);
  },20);
}