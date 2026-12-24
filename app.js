const $=s=>document.querySelector(s),dlg=$('dialog'),area=$('section'),stations=['始発駅','贈り物駅','ココア駅','星見駅','聖夜駅'],pick=a=>a[Math.floor(Math.random()*a.length)]
let state={n:0},serial=0
try{state=JSON.parse(localStorage.noelTrip)||state}catch{}
function save(){try{localStorage.noelTrip=JSON.stringify(state)}catch{} home()}
function home(){
 $('footer').innerHTML=stations.map((s,i)=>'<div class="stop '+(i<=state.n?'on':'')+'">'+s+'</div>').join('')
 $('#intro').innerHTML=['今夜は、自分だけのクリスマス。<br>雪降る街をめぐる夜行列車へ。','贈り物駅に到着。<br>同じプレゼントを見つけよう。','ココア駅に到着。<br>自分好みの一杯で、ひと休み。','星見駅に到着。<br>夜空に光の線を描こう。','終点、聖夜駅です。<br>メリークリスマス、素敵な夜を。'][state.n]
 $('#label').textContent=state.n===0?'旅をはじめる':state.n===4?'記念きっぷを見る':'旅をつづける'
}
home()
for(let j=0;j<85;j++){let f=document.createElement('i'),w=1+Math.random()*3;f.style.cssText='left:'+Math.random()*108+'%;opacity:'+Math.random()+';width:'+w+'px;height:'+w+'px;animation-duration:'+(6+Math.random()*14)+'s;animation-delay:-'+Math.random()*20+'s';$('#snow').append(f)}
function snow(off){$('#snow').hidden=off;$('#flakes').style.opacity=off?.55:1;$('#flakes').setAttribute('aria-pressed',!off)}
snow(matchMedia('(prefers-reduced-motion: reduce)').matches)
$('#flakes').onclick=()=>snow(!$('#snow').hidden)
$('#close').onclick=()=>dlg.close()
function panel(title,msg,body='',sub=stations[state.n]){
 serial++;area.innerHTML='<div class="gold">✦ '+sub+' ✦</div><h2>'+title+'</h2><p id="msg">'+msg+'</p>'+body
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
}
function btn(t,fn,parent=area,cls='primary'){let b=document.createElement('button');b.textContent=t;b.className=cls;b.onclick=fn;parent.append(b);return b}
$('#help').onclick=()=>{panel('旅のしおり','贈り物駅で絵合わせ、ココア駅で一杯。<br>星見駅で星をつなぐと、終点で<br>記念きっぷとクリスマスくじが待っています。<br><br>時間制限はありません。途中で閉じても<br>同じブラウザなら駅の最初から再開できます。<br>雪の結晶ボタンで雪を止められます。','','NOEL EXPRESS');btn('閉じる',()=>dlg.close())}
function go(n){state.n=n;save();[null,memory,cafe,stars,ticket][n]()}
$('#start').onclick=()=>go(state.n||1)
function memory(){
 panel('サンタの忘れ物','箱を２つずつ開けて、同じ絵を４組そろえよう。','<div class="board"></div>')
 let deck=Array.from('🧸🎄🔔🎁🧸🎄🔔🎁'),first,lock=false,count=0,id=serial,tries=0
 while(deck.length){
 let icon=deck.splice(Math.floor(Math.random()*deck.length),1)[0]
 let b=btn('✦',()=>{
 if(lock||b.disabled)return
 b.textContent=icon;b.disabled=true;b.className='open'
 if(!first){first=b;return}
 tries++
 if(first.textContent===icon){count++;first=null;$('#msg').textContent=count+' / 4 組　・　'+tries+' 回挑戦'
 if(count===4){$('#msg').textContent=tries+'回で全部そろった！ サンタもひと安心。';btn('ココア駅へ',()=>go(2));dlg.scrollTop=dlg.scrollHeight}
 }else{lock=true;setTimeout(()=>{if(serial!==id)return;for(let x of [first,b]){x.disabled=false;x.className='';x.textContent='✦'}first=null;lock=false},850)}
 },$('.board'),'')
 }
}
function cafe(){
 panel('夜ふけの喫茶室','ココアの味とトッピングを選ぼう。','<div id="cup"></div><div class="row" id="base"></div><br><div class="row" id="top"></div><br>')
 let a='ミルク',c='クッキー',icons={'クッキー':'🍪','いちご':'🍓','チョコ':'🍫'}
 function render(){
 $('#cup').innerHTML=({'ミルク':'☕','ビター':'🍵','ホワイト':'🥛'})[a]+'<span>'+icons[c]+'</span>'
 for(let b of area.querySelectorAll('.row button')){let on=[a,c].includes(b.textContent);b.className=on?'selected':'';b.setAttribute('aria-pressed',on)}
 }
 for(let x of ['ミルク','ビター','ホワイト'])btn(x,()=>{a=x;render()},$('#base'),'')
 for(let x of Object.keys(icons))btn(x,()=>{c=x;render()},$('#top'),'')
 render()
 btn('ココアを作る',()=>{state.drink=a+'ココア ＋ '+c;save();panel('できあがり！',state.drink+'<br>'+({'ビター':'ほろ苦いひと口。窓に映る街灯が流れていく。','ミルク':'両手でカップを包むと、指先までぽかぽか。','ホワイト':'雪みたいな白い泡に、星明かりがひとつ。'})[a],'<div id="cup">'+$('#cup').innerHTML+'</div>');btn('星見駅へ',()=>go(3));btn('作り直す',cafe,area,'')})
}
function stars(){
 panel('夜空の星つなぎ','１から順に数字をタップしよう。','<div id="sky"><svg viewBox="0 0 100 100"><polyline points=""/></svg></div>')
 let pts=[[50,10],[76,89],[9,40],[91,40],[24,89]],n=0
 ;[2,0,4,1,3].forEach(j=>{
 let b=btn(j+1,()=>{
 if(j!==n){$('#msg').textContent='次は '+(n+1)+' 番の星を探そう。';return}
 b.className='done';b.textContent='★';b.disabled=true;n++
 $('polyline').setAttribute('points',pts.slice(0,n).join(' ')+(n===5?' 50,10':''))
 $('#msg').textContent=n===5?'一番星が輝いた！ まもなく終点です。':'次は '+(n+1)+' 番の星を探そう。'
 if(n===5){btn('聖夜駅へ',()=>go(4));dlg.scrollTop=dlg.scrollHeight}
 },$('#sky'),'');b.style.left=pts[j][0]+'%';b.style.top=pts[j][1]+'%'
 })
}
function ticket(){
 panel('聖夜のひとり旅','始発駅　───　聖夜駅<br>１号車　１Ａ席　窓側<br>'+state.drink,'<div style="border-top:2px dashed #e9be77;padding-top:18px" class="gold">★　MERRY CHRISTMAS　★</div>','乗車記念きっぷ')
 if(state.gift){let p=document.createElement('p');p.textContent=state.gift;area.append(p)}
 btn(state.gift?'もう一度くじを引く':'クリスマスくじを引く',()=>{
 state.gift=pick(['映画館の夜。好きな映画を一本、部屋を暗くして特等席で。','甘い夜。お気に入りのお菓子を一番きれいなお皿に盛ろう。','旅の夜。次に降りてみたい駅をひとつ、地図で探そう。','思い出の夜。今年の写真からベスト３を選んでみよう。','音楽の夜。好きな曲を３つ選んで、今夜だけのプレイリストに。'].filter(x=>x!==state.gift));save();ticket()
 })
 btn('もう一度旅をする',()=>{state={n:0};save();dlg.close()},area,'')
}
