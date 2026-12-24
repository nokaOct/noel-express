(()=>{
 const song=new Audio('noel.mp3'),buttons=document.querySelectorAll('.bgm')
 let enabled=true,busy=false,finale=false,position=0
 try{enabled=localStorage.noelMusic!=='off'}catch{}
 song.loop=true
 song.volume=.32
 function render(){
  for(const b of buttons){
   b.setAttribute('aria-pressed',String(!song.paused))
   b.title=song.error?'BGMの読み込みを再試行':song.paused?'BGMを再生':'BGMを停止'
   b.setAttribute('aria-label',b.title)
  }
 }
 async function start(){
  if((finale&&song.ended)||!enabled||busy||!song.paused||document.hidden)return
  busy=true
  try{await song.play()}catch{}finally{busy=false;render()}
 }
 for(const b of buttons)b.onclick=()=>{
  enabled=song.paused
  if(enabled){if(song.error)song.load();start()}else song.pause()
  try{localStorage.noelMusic=enabled?'on':'off'}catch{}
  render()
 }
 window.arrivalMusic=on=>{
  if(finale===on)return
  if(on)position=song.currentTime
  finale=on
  song.pause()
  song.src=on?'arrival.mp3':'noel.mp3'
  song.loop=!on
  if(!on)song.currentTime=position
  busy=false;start();render()
 }
 function interact(e){if(e.isTrusted&&!e.target.closest('.bgm'))start()}
 for(const type of ['click','pointerdown','touchend','keydown'])document.addEventListener(type,interact,true)
 for(const type of ['play','pause','error'])song.addEventListener(type,render)
 document.addEventListener('visibilitychange',()=>document.hidden?song.pause():start())
 window.addEventListener('pagehide',()=>song.pause())
 window.addEventListener('pageshow',start)
 render();start()
})()
