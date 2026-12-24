const $=s=>document.querySelector(s),cv=$('canvas'),sky=new Image(),dlg=$('dialog'),names=['クリスマス客車','星灯りの食堂車','冬の寝台車','星空展望車'],icons=['★','☕','☾','❄'],L=850
let g=cv.getContext('2d'),layers=[],land
sky.src='sky.png'
let x=358,cam=0,W,H,t=0,last=0,dir=1,target=null,walking=false,view=false,near,car=0,keys={},timer,stamps=[],lights=true
try{stamps=JSON.parse(localStorage.expressStamps)||[]}catch{}
const dark='#241525',gold='#ffc769',cream='#fff2bf',red='#ba2736',wood='#643027'
function rect(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))}
function disk(x,y,r,c){g.beginPath();g.fillStyle=c;g.arc(x,y,r,0,7);g.fill()}
function glow(x,y,r,c){let a=g.createRadialGradient(x,y,0,x,y,r);a.addColorStop(0,c);a.addColorStop(1,'transparent');rect(x-r,y-r,r*2,r*2,a)}
function txt(s,x,y,size,c){g.font='bold '+size+'px sans-serif';g.fillStyle=c;g.textAlign='center';g.fillText(s,x,y)}
function pine(x,y,h,snow){
 rect(x-3,y-h/2,6,h/2,wood)
 for(let j=0;j<3;j++)for(let k=0;k<10;k++){
 let w=(k+1)*h*(.011+.006*j),v=y-h+h*(.24*j+.045*k)
 rect(x-w,v,w*2,h*.053,snow?(k<5?'#a1bdf5':'#213a6a'):['#266556','#165039','#103927'][Math.floor(k/4)])
 }}
function outside(y,h){
 g.save();g.beginPath();g.rect(0,y,W,h);g.clip()
 rect(0,y,W,h,'#16275b')
 let sw=Math.round(h*(sky.naturalWidth/sky.naturalHeight||3)),offset=t*h*.10+cam*.56
 if(sky.naturalWidth&&land?.height!==h){land=document.createElement('canvas');land.width=sw;land.height=h;land.getContext('2d').drawImage(sky,0,0,sw,h)}
 if(sky.naturalWidth)for(let j=Math.floor(offset/sw);j*sw-offset<W;j++){
 g.save();g.translate(Math.round(j*sw-offset)+(j%2?sw:0),y);if(j%2)g.scale(-1,1);g.drawImage(land,0,0);g.restore()}
 for(let j=0;j<8;j++){let z=(j*h*1.3-t*h*.78-cam)%(h*10.4);if(z<-h)z+=h*10.4;pine(z,y+h,h*(.45+.22*Math.cos(j*7)),true)}
 for(let i=0;i<120;i++)rect(((i*137-t*(60+i%45)-cam)%W+W)%W,y+(i*33+t*(8+i%19))%h,1+i%2,1+i%2,'#ffffffb0')
 g.restore()
}
function lamp(x,y){
 rect(x-1,0,3,y, dark);rect(x-4,y,9,7,gold)
 rect(x-7,y+5,15,13,'#df822c');rect(x-10,y+10,21,10,gold);rect(x-8,y+12,17,8,cream);rect(x-11,y+20,23,2,wood)
 glow(x,y+17,37,'#ffb22e88')
}
function bow(x,y){for(let a of [-1,1]){rect(x+(a<0?-10:2),y-4,8,9,red);rect(x+a*4-2,y+3,4,9,'#961e29')}rect(x-2,y-2,5,5,gold)}
function bulb(x,y,j){let c=[gold,'#ff544c','#66ffba',cream][j%4];if(lights){glow(x,y,8+3*Math.sin(t*3+j),'#ffb62888');disk(x,y,1.9,c)}else disk(x,y,1.6,'#815739')}
function gift(x,y,w,c){rect(x,y,w,w*.8,c);rect(x-1,y,w+2,4,'#ffffff38');rect(x+w*.4,y,4,w*.8,gold);bow(x+w/2,y)}
function tree(x){
 rect(x-13,180,26,32,wood);pine(x,203,141,false)
 for(let i=0;i<40;i++){let a=i*2.4,u=x+Math.sin(a)*(4+i*.56),v=78+i*2.8;if(i%3)bulb(u,v,i);else disk(u,v,3,red)}
 glow(x,62,22,'#ffb50099');txt('★',x,69,24,cream);gift(x-42,192,25,red);gift(x+9,186,32,'#aa3032');gift(x-12,198,22,'#178678')
}
function seat(x,flip,col){
 g.save();g.translate(x,0);g.scale(flip,1)
 rect(-3,145,22,65,dark);rect(0,142,17,52,col);rect(3,143,13,3,'#ffffff47');rect(-1,149,19,13,'#f4dcae')
 rect(0,188,53,24,dark);rect(4,183,48,14,col);rect(5,184,46,2,'#ffffff50')
 rect(0,172,39,7,wood);rect(0,172,39,2,gold);rect(33,178,4,20,wood);rect(3,201,46,3,'#b77b42');g.restore()
}
function table(x,dine){
 rect(x-4,164,8,46,wood);rect(x-18,207,36,4,dark);rect(x-32,162,64,7,wood);rect(x-32,162,64,2,gold)
 if(dine){rect(x-33,162,66,18,cream);rect(x-7,162,14,18,red);rect(x-2,145,4,17,cream);glow(x,143,15,'#ffb336bb');disk(x,142,2,gold)}
 rect(x+11,154,10,8,cream);rect(x+21,155,3,5,gold);rect(x+10,160,14,2,'#d4ac74')
}
function cabin(n){
 let col=['#a02a3b','#146051','#374877','#85304a'][n]
 rect(0,0,L,48,wood);rect(0,146,L,71,wood)
 for(let a=0;a<L;a+=17){rect(a,146,2,69,'#401d21');rect(a+2,146,1,69,'#934f34')}
 for(let a of [0,10,26,39,146,157,204,211]){rect(0,a,L,6,dark);rect(0,a,L,2,'#bd7640')}
 for(let j=0;j<5;j++){
 let a=30+j*158
 rect(a-15,43,30,107,wood);rect(a-12,44,23,99,'#89452d');rect(a-8,44,15,98,wood)
 for(let f of [0,1]){g.save();g.translate(a+(f?143:15),0);g.scale(f?-1:1,1)
 rect(-3,44,4,103,gold);for(let k=0;k<103;k+=2){let w=4+Math.abs(74-k)*.25;rect(0,44+k,w,2,col);rect(w-3,44+k,3,2,'#ffffff33')}rect(-1,115,11,5,gold);g.restore()}
 rect(a+16,46,126,99,'#94cfff0b');rect(a+16,141,126,4,'#301e2d')
 if(n!==3)rect(a+78,46,3,97,'#452936')
 for(let k=0;k<80;k++){let v=17+Math.sin(k*Math.PI/79)*18;disk(a+k*2,v,6,k%2?'#123b2b':'#21533b');}
 for(let k=3;k<80;k+=7)bulb(a+k*2,21+Math.sin(k*Math.PI/79)*18,(k-3)/7+j)
 bow(a+79,35);lamp(a,35)
 if(j===1)tree(a+79)
 else if(n===2&&j!==4){for(let v of [123,182]){rect(a+16,v,126,11,col);rect(a+16,v-5,34,9,cream);rect(a+10,v+10,138,6,wood);rect(a+10,v+10,138,2,gold)}for(let q=0;q<6;q++)rect(a+102,125+15*q,22,2,gold);for(let q of [102,122])rect(a+q,115,3,96,gold)}
 else if(n===3){seat(a+19,1,col);seat(a+138,-1,col)}
 else{seat(a+10,1,col);seat(a+148,-1,col);table(a+79,n===1)}
 }
 rect(805,0,45,216,dark);rect(809,15,37,198,wood);rect(813,27,29,175,'#341d26');rect(817,31,21,168,'#723729');rect(819,46,17,84,'#1b2239');rect(820,145,8,3,gold);txt(n<3?'0'+(n+2):'◆',827,23,10,cream)
}
const points=[]
for(let i=0;i<4;i++)for(let [a,type] of [[109,0],[267,1],[425,2],[583,3],[735,0]])points.push({x:i*L+a,type,i})
function stampDesk(p){
 let a=p.x
 rect(a-20,176,40,44,dark);rect(a-18,179,36,38,'#87462c');rect(a-15,183,30,30,gold);rect(a-13,185,26,26,'#7c242a');txt(icons[p.i],a,204,18,cream)
 rect(a-23,174,46,6,wood);rect(a-23,174,46,2,gold);rect(a-16,170,19,4,cream);rect(a+5,169,12,5,dark);rect(a+9,161,4,9,gold);disk(a+11,160,5,red)
}
function hero(){
 let step=walking?Math.sin(t*14):0
 g.save();g.translate(Math.round(x),246);g.scale(dir,1)
 g.fillStyle='#1e0c1d88';g.beginPath();g.ellipse(0,1,19,4,0,0,7);g.fill()
 for(let i of [-1,1]){let a=i*(6+step*4),v=-Math.max(0,step*i*5);rect(a-4,-17,8,15+v,'#182239');rect(a-4,v-6,11,7,dark);rect(a-3,v-6,9,2,'#814032')}
 g.translate(0,-Math.round(Math.abs(step)*2))
 rect(-13,-36,26,24,dark);rect(-11,-36,22,21,'#1d635e');rect(-11,-18,23,3,'#2f9083')
 rect(-15,-32,9,16,'#164841');rect(-15,-22,9,5,gold);rect(-15,-19,9,6,'#843933');rect(6,-32,2,16,'#163440')
 for(let y of [-28,-21])rect(3,y,3,3,gold)
 rect(-14,-58,28,25,dark);rect(-10,-53,26,19,'#efb080');rect(-5,-52,20,16,'#ffdaa1');rect(9,-46,3,5,dark);rect(4,-41,5,3,'#f47e66')
 rect(-14,-56,12,18,'#452331');rect(-5,-54,13,6,'#452331');rect(-18,-47,7,12,'#452331')
 rect(-14,-37,29,7,red);rect(-25,-35,17,6,red);rect(-24,-35,4,6,gold);rect(-13,-36,26,2,'#ff6942')
 rect(-15,-63,29,11,red);rect(-12,-68,22,8,'#ef4241');rect(-17,-64,6,6,red);rect(-17,-56,34,6,cream);disk(-17,-61,5,cream);g.restore()
}
function notify(s){clearTimeout(timer);$('#toast').textContent=s;$('#toast').hidden=false;timer=setTimeout(()=>$('#toast').hidden=true,2400)}
function update(){
 $('#car').innerHTML='<span>'+ (car+1)+'号車</span>　'+names[car]
 $('em').textContent=stamps.length+' / 4'
}
function panel(title,msg,extra=''){
 keys={};target=null;$('#toast').hidden=true
 $('section').innerHTML='<h2>'+title+'</h2><p>'+msg+'</p>'+extra
 if(!dlg.open)dlg.showModal()
}
function album(title){
 panel(title||'ノエル号 記念スタンプ帳',stamps.length===4?'全車両制覇！ 記念乗車証をお届けします。':'各車両に１台ずつあるスタンプ台で<br>謎を解いてスタンプを押そう。','<div class="row">'+icons.map((v,i)=>'<div class="stamp '+(stamps.includes(i)?'ink':'')+'"><strong>'+(stamps.includes(i)?v:'・')+'</strong>'+(i+1)+'号車</div>').join('')+'</div>'+(stamps.length===4?'<p style="border:3px double #e6b870;padding:14px;color:#ffda85">✦　NOEL EXPRESS　✦<br>クリスマス記念乗車証<br>雪あかり発　星降る街ゆき<br>１２月２５日　１号車 １Ａ席</p><button id="replay">終着駅へ行く</button>':''))
 if(stamps.length===4)$('#replay').onclick=arrival
}
function missing(part,count){
 const size='min(25vw,100px)'
 return '<div style="display:flex;justify-content:center;background:white;padding:8px 0;color:black;font:'+size+' / 1 serif">'+Array.from({length:count},(_,k)=>'<div style="width:1em;height:1em;outline:1px dashed #d3c9b5">'+(k?'':'<div style="width:1em;transform-origin:left;transform:translateX(50%) scaleX(.5)">'+part+'</div>')+'</div>').join('')+'</div>'
}
function windowMode(on){
 view=on;keys={};target=null;$('#exit').hidden=!on;$('#toast').hidden=true
 $('header').hidden=$('footer').hidden=on;resize()
}
function act(){
 if(dlg.open)return dlg.close()
 if(view)return windowMode(false)
 if(!near){let p=points.reduce((a,b)=>Math.abs(x-a.x)<Math.abs(x-b.x)?a:b);target=p.x;notify('近くの目印へ移動中');return}
 let {type,i}=near
 if(type===0)windowMode(true)
 if(type===1){lights=!lights;notify(lights?'ツリーに灯りがともった！':'イルミネーションを消しました')}
 if(type===2)puzzle(i)
 if(type===3){
 if(i===3)return windowMode(true)
 panel(['車掌さんのメモ','本日の車内販売','寝台の枕元にある手紙'][i],['車内へようこそ。<br>右へ進むと食堂車、寝台車、展望車です。<br>各車両の中央にスタンプ台があります。','温かいお飲み物をどうぞ。<br>今夜は車掌からのプレゼントです。','「夜ふかしをしても、寝てしまっても、<br>朝には雪の街に着きます。<br>どうぞ、よい夢を。」'][i],i===1?'<div class="row"><button>ホットココア</button><button>アップルティー</button></div>':'')
 for(let b of document.querySelectorAll('section button'))b.onclick=()=>{dlg.close();notify(b.textContent+'で、ほっとひと息。')}
 }
}
function resize(){let ratio=cv.clientWidth/cv.clientHeight;H=Math.max(300,Math.min(520,Math.round(185/ratio)));W=Math.round(H*ratio);cv.width=W;cv.height=H;g.imageSmoothingEnabled=false}
function frame(ms){
 if($('#terminal')){last=ms;requestAnimationFrame(frame);return}
 let dt=Math.min(.12,(ms-last)/1000);last=ms;t+=dt
 if(view){outside(0,H);glow(W*.7,H*.17,40,'#fffbd080');disk(W*.7,H*.17,11,cream);requestAnimationFrame(frame);return}
 let d=Number(!!(keys.right||keys.ArrowRight||keys.d))-Number(!!(keys.left||keys.ArrowLeft||keys.a))
 if(target!==null){if(Math.abs(x-target)<=dt*121){x=target;target=null}else d=Math.sign(target-x)}
 walking=!!d&&!dlg.open;if(walking){dir=d;x=Math.max(28,Math.min(4*L-60,x+d*dt*121))}
 if(car!==Math.floor(x/L)){car=Math.floor(x/L);update()}
 cam=Math.round(Math.max(0,Math.min(4*L-W,x-W/2)))
 let pad=Math.floor((H-300)/2)
 rect(0,0,W,H,dark);g.save();g.translate(0,pad)
 outside(42,106)
 g.translate(-cam,0)
 for(let i=Math.floor(cam/L);i<=Math.min(3,Math.floor((cam+W)/L));i++){let id=i+(lights?4:0)
 if(!layers[id]){let layer=document.createElement('canvas');layer.width=L;layer.height=215;let ctx=g;g=layer.getContext('2d');cabin(i);g=ctx;layers[id]=layer}
 g.drawImage(layers[id],i*L,0)
 if(lights){let u=i*L+267+Math.round(t*2)%5*6-12;glow(u,130+12*Math.sin(t*4),10,'#fff5aa88')}}
 for(let k=0;k<10+pad/8;k++){rect(cam,214+k*9,W,9,k%2?'#542c2a':'#60342c');rect(cam,214+k*9,W,1,'#301b26');for(let a=k%3*40;a<4*L;a+=120)rect(a,214+k*9,1,9,dark)}
 rect(cam,226,W,43,'#551529');rect(cam,230,W,34,'#892335')
 for(let y of [228,233,260,265])rect(cam,y,W,1,'#df9b50')
 for(let a=0;a<4*L;a+=24)for(let y of [230,262])rect(a,y,4,2,gold)
 for(let a=0;a<4*L;a+=16){rect(a,-pad,16,pad,'#412027');rect(a,-pad,1,pad,'#291724')}
 near=null
 for(let p of points){
 if(p.x<cam-70||p.x>cam+W+70)continue
 if(p.type===2)stampDesk(p)
 let active=Math.abs(x-p.x)<76
 if(active)near=p
 let y=(p.type===1?28:119)+Math.sin(t*2+p.x)*2
 if(p.type===1)y=28
 disk(p.x,y,10,dark);disk(p.x,y,9,active?gold:'#182442');txt(p.type===2&&stamps.includes(p.i)?'✓':p.type===2?'✦':p.type===0?'◉':'!',p.x,y+4,12,active?dark:cream)
 }
 hero()
 if(near){let s=['車窓を見る','点灯スイッチ','スタンプ台',['案内板','車内販売','手紙','車窓を見る'][near.i]][near.type],a=Math.max(cam+46,Math.min(cam+W-46,near.x)),y=near.type===1?42:87
 rect(a-41,y,82,20,dark);rect(a-40,y+1,80,18,gold);txt(s,a,y+14,11,dark)}
 g.restore()
 let label=near?['車窓を見る','明かり切替',pending.has(car)?'スタンプを押す':stamps.includes(car)?'もう一度解く':'謎を解く',car===3?'車窓を見る':'調べる'][near.type]:'目印へ移動'
 if($('#act').textContent!==label)$('#act').textContent=label
 requestAnimationFrame(frame)
}
$('#help').onclick=()=>panel('ノエル号の歩き方','左右ボタンの長押し、矢印キー、または車内をタップして歩けます。右へ進むと次の車両です。<br><br>目印の近くで右下のボタンかスペースキーを押してみよう。各車両の中央にある台で謎を解くとスタンプが押せます。全４両のスタンプを集めると記念乗車証がもらえます。','<a href="journey.html">前作「聖夜のひとり旅」へ</a>')
$('#book').onclick=()=>album();$('#back').onclick=()=>dlg.close();$('#act').onclick=act;$('#exit').onclick=()=>windowMode(false)
for(let k of ['left','right']){
 let b=$('#'+k)
 b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);target=null;keys[k]=true}
 b.onlostpointercapture=()=>keys[k]=false
 b.onclick=e=>{if(e.detail===0)target=Math.max(28,Math.min(4*L-60,x+(k==='right'?40:-40)))}
}
cv.onpointerdown=e=>{if(view)return;let v=cam+e.offsetX*W/cv.clientWidth;let p=points.find(p=>Math.abs(p.x-v)<29);if(p&&p===near)act();else target=Math.min(4*L-60,Math.max(28,p?p.x:v))}
window.onkeydown=e=>{if(dlg.open)return;if(['ArrowRight','ArrowLeft','a','d'].includes(e.key)){if(view)return;e.preventDefault();if(e.target.tagName==='BUTTON')e.target.blur();target=null;keys[e.key]=true}
 if([' ','Enter','e'].includes(e.key)&&!e.repeat&&e.target.tagName!=='BUTTON'){e.preventDefault();act()}if(e.key==='Escape'&&view)windowMode(false)}
window.onkeyup=e=>keys[e.key]=false;window.onblur=()=>{keys={};target=null}
window.onresize=resize;resize();update();requestAnimationFrame(frame)
const puzzles=[
 {title:'記号の穴埋め',lead:'同じ記号に同じ文字を入れて、言葉を作ろう。<br>小さい文字も１文字と数えます。',
 clue:'<span style="font-size:1.4em;letter-spacing:.08em">き●■ど▲●■▲</span>',
 example:'ち●▲せ◆■◆♠♡♠♡ぎじ◆■◆き●▲わこく<br>↓<br>ちょうせんみんしゅしゅぎじんみんきょうわこく',
 fields:['完成した言葉（ひらがな８文字）'],answers:[['きょうどりょうり','郷土料理']],
 hint:'４文字ずつに区切って、前半と後半の同じ位置にある記号を比べてみよう。',why:'●＝ょ、■＝う、▲＝り。<br>「きょうどりょうり（郷土料理）」の完成！'},
 {title:'４つの意味',lead:'次の４つの意味をもつ言葉は何でしょう？',
 clue:'〇〇〇<br><div style="display:inline-block;text-align:left">① 差し出す<br>② 広げる<br>③ 説明する<br>④ 小説</div>',
 example:'〇〇〇<br>① 試す　② ラグビー用語<br>③ 外国からやって来る<br>答えは「とらい」（トライ・渡来）',
 fields:['ひらがな３文字'],answers:[['のべる']],
 hint:'４つの意味を、無理に１つの漢字で表そうとしなくてもいいよ。',why:'答えは「のべる」。<br>① 手を伸べる　② 布団を延べる<br>③ 意見を述べる　④ ノベル'},
 {title:'対義語穴埋めクイズ',lead:'同じ番号には同じひらがなが入ります。<br>反対の意味になる２つの言葉を答えよう。',
 clue:'<span style="font-size:clamp(15px,4.5vw,22px)">①②①②③④ ⇔ へ②①②③④</span>',
 example:'①き②③④⑤ ⇔ ③ち②③④⑤<br>ちきゅうじん ⇔ うちゅうじん<hr>そ①②③④③⑤③ ⇔ よ①②③④③⑤③<br>促成栽培 ⇔ 抑制栽培<br>（そくせいさいばい ⇔ よくせいさいばい）',
 fields:['左の言葉','右の言葉'],answers:[['かいかいしき','開会式'],['へいかいしき','閉会式']],
 hint:'左の最初の４文字を、２文字ずつに分けて声に出してみよう。',why:'①か　②い　③し　④き<br>開会式（かいかいしき）<br>⇔ 閉会式（へいかいしき）'},
 {title:'消えた漢字',lead:'漢字の同じ部分が消えています。<br>元の熟語は何でしょう？',
 clue:missing('肖',3),
 example:missing('乍',2)+'答えは「昨日」。<br>「昨」の左側と、２文字目の「日」が消えています。',
 fields:['漢字３文字または読みがな'],answers:[['消去法','しょうきょほう']],
 hint:'空白も手がかり。消えた部分は、別の字の中で同じ位置にあったとは限らないよ。',why:'答えは「消去法」。<br>「消」の氵と「去」は、どちらも「法」に含まれます。重なる部分をすべて消すと「肖」が残ります。'}
]
function matches(q,values){
 return q.answers.every((choices,k)=>choices.includes(values[k].normalize('NFKC').replace(/\s/g,'')))
}
const pending=new Set()
function puzzle(i){
 const q=puzzles[i]
 function solved(){
  pending.add(i)
  panel('正解！',q.why,'<div class="stamp ink" style="margin:auto"><strong>'+icons[i]+'</strong>'+(i+1)+'号車</div><button id="seal" class="red">'+(stamps.includes(i)?'もう一度押す':'スタンプを押す')+'</button>')
  $('#seal').onclick=()=>{
   pending.delete(i)
   if(!stamps.includes(i))stamps.push(i)
   try{localStorage.expressStamps=JSON.stringify(stamps)}catch{}
   update();if(stamps.length===4)return arrival();album((i+1)+'号車のスタンプを押した！')
  }
  $('#seal').focus()
 }
 if(pending.has(i))return solved()

 panel(q.title,q.lead,'<div class="clue">'+q.clue+'</div><details><summary>例題を見る</summary><p>'+q.example+'</p></details><form id="quiz">'+q.fields.map((label,k)=>'<label style="display:block;margin-top:10px">'+label+'<input type="text" id="ans'+k+'" style="display:block;width:100%;font-size:18px;text-align:center;user-select:text;padding:9px;border-radius:6px;margin-top:4px" autocomplete="off" required></label>').join('')+'<div id="feedback" role="status"></div><div class="row"><button type="button" id="hintBtn">ヒント</button><button type="submit" class="red" style="min-width:120px">答え合わせ</button></div><p id="tip" hidden>'+q.hint+'</p></form>')
 const inputs=q.fields.map((_,k)=>$('#ans'+k))
 $('#quiz').onsubmit=e=>{
  e.preventDefault()
  if(matches(q,inputs.map(el=>el.value)))return solved()
  $('#feedback').textContent='もう一度考えてみよう。'+(i===1?'ひらがなで入力してね。':'')
 }
 $('#quiz').oninput=()=>$('#feedback').textContent=''
 $('#hintBtn').onclick=()=>{$('#tip').hidden=!$('#tip').hidden;$('#hintBtn').textContent=$('#tip').hidden?'ヒント':'ヒントを隠す';if(!$('#tip').hidden)$('#tip').scrollIntoView({block:'nearest'})}
 dlg.scrollTop=0
}

function arrival(){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 panel('まもなく、終着駅','４つのスタンプがそろいました！','<canvas id="terminal" width="420" height="240" style="position:static;display:block;width:100%;height:auto;max-height:54dvh;object-fit:contain"></canvas><button id="ticket" class="red">記念乗車証を見る</button>')
 dlg.style.width='min(96vw,780px)'
 dlg.style.padding='20px 12px'
 dlg.scrollTop=0
 const canvas=$('#terminal'),ctx=canvas.getContext('2d'),start=performance.now()
 ctx.imageSmoothingEnabled=false
 let raf,arrived=false
 function finish(){
  cancelAnimationFrame(raf)
  dlg.removeEventListener('close',finish)
  canvas.remove()
  dlg.style.width=dlg.style.padding=''
  window.arrivalMusic?.(false)
 }
 dlg.addEventListener('close',finish)
 $('#ticket').onclick=()=>{finish();album('全４問クリア！');dlg.scrollTop=0}
 window.arrivalMusic?.(true)
 function draw(now){
  const a=reduced?6:(now-start)/1000
  const old=g;g=ctx
  g.save()
  try{
   rect(0,0,420,240,'#12254b')
   if(sky.naturalWidth)g.drawImage(sky,0,0,520,176)
   rect(0,0,420,85,'#06143063')
   rect(0,158,420,82,'#b9d3f3')
   rect(0,160,420,9,'#475579')
   rect(0,168,420,4,gold)
   for(let j=0;j<6;j++)rect(0,180+j*12,420,1,'#9ab6e0')
   for(let j=0;j<30;j++)bulb(j*15,7+7*Math.sin(j*.44),j)
   rect(300,54,5,116,wood);rect(398,54,5,116,wood)
   rect(284,27,132,47,dark);rect(286,29,128,43,cream)
   txt('終 着',350,43,10,wood);txt('星降る街',350,63,17,'#134643')
   g.save();g.translate(-Math.round(340*Math.pow(Math.max(0,1-a/3),2)),0)
   rect(-10,74,253,84,dark);rect(-10,78,251,72,'#b42932')
   rect(-10,71,244,6,cream);rect(-10,124,251,6,gold)
   for(let j=0;j<6;j++){let u=5+j*39;rect(u,85,32,34,wood);rect(u+2,87,28,30,'#ffd588');rect(u+15,87,2,30,wood)}
   txt('NOEL EXPRESS',79,144,11,cream)
   rect(146,81,47,73,dark);rect(149,84,41,68,'#ffe4a5')
   for(let j of [-1,1])rect(169+j*Math.min(21,Math.max(0,a-3)*42)-(j<0?20:0),83,20,69,'#861b2a')
   disk(231,138,5,cream);glow(232,138,24,'#ffea86bb');g.restore()
   g.save();g.translate(1,25);tree(48);g.restore()
   if(a>=3&&!arrived){arrived=true;$('section h2').textContent='終着駅「星降る街」に到着！';$('section p').textContent='サンタ「メリークリスマス！ 全問正解、おめでとう！」'}
   if(a>=3){
    let p=Math.max(0,Math.min(1,(a-3.3)/1.6))
    if(p>0){
     g.save();g.translate(169+43*p,154+55*p);g.scale(.65+.35*p,.65+.35*p)
     const ox=x,od=dir,ow=walking,ot=t
     x=0;dir=1;walking=p<1;t=a;g.translate(0,-246);hero();x=ox;dir=od;walking=ow;t=ot;g.restore()
    }
    g.save();g.translate(304+Math.round(148*Math.max(0,1-(a-3)/.85)),205)
    for(let j of [-1,1])rect(j*11-8,-12,16,13,dark)
    rect(-23,-50,46,40,red);rect(-24,-17,48,7,'white');rect(-23,-29,46,6,dark);rect(-6,-30,12,8,gold)
    rect(20,-47,11,24,red);disk(26,-23,6,'white')
    g.save();g.translate(-19,-44);g.rotate(reduced?-.4:-.55+.48*Math.sin(a*6));rect(-8,-24,13,28,red);rect(-9,-25,15,7,cream);disk(-2,-30,8,'white');g.restore()
    rect(-22,-74,44,31,'white');rect(-16,-71,32,20,'#ffbd8e')
    rect(-17,-53,34,15,'white');rect(-10,-39,20,6,'white')
    for(let j of [-1,1])rect(j*9-2,-63,4,5,dark)
    disk(0,-55,5,'#f77b62');rect(-4,-48,8,3,red)
    rect(-20,-85,40,14,red);rect(-13,-93,31,9,red);rect(8,-91,17,8,red);disk(25,-83,6,'white');rect(-24,-76,48,8,'white');g.restore()
    gift(348,181,35,red);gift(373,195,29,'#197262')
    for(let k=0;k<54;k++)rect((k*137+Math.sin(a+k)*14)%420,((a-3)*41+k*39)%219,3,5,[gold,red,'#50ebce'][k%3])
   }
   for(let j=1;j<90;j++)disk((j*117+Math.sin(a+j)*12)%420,(j*73+a*19)%240,1,'#ffffffcd')
  }finally{g.restore();g=old}
  if(!reduced)raf=requestAnimationFrame(draw)
 }
 draw(start)
}
