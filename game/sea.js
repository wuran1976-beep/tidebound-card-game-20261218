const canvas=document.querySelector('canvas'), c=canvas.getContext('2d')
c.scale(2,2)
const ink='#081a29',gold='#efc880',ivory='#fff1ce',mist='#a2c7cb'
const suits=['BEACON','SURGE','LUNA'],accent=['#ff9765','#69e5d1','#c4afff']
let seed=1
function rand(){seed=seed*16807%2147483647;return seed/2147483647}
function box(x,y,w,h,col,r=0,line='',lw=1){
 c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=col;c.fill()
 if(line){c.strokeStyle=line;c.lineWidth=lw;c.stroke()}
}
function dot(x,y,r,col){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=col;c.fill()}
function path(col,...p){
 c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
 c.fillStyle=col;c.fill()
}
function line(col,width,...p){
 c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
 c.strokeStyle=col;c.lineWidth=width;c.stroke()
}
function txt(s,x,y,size,col=ivory,space=0,serif=false){
 c.font=(serif?'bold '+size+'px Georgia,serif':'600 '+size+'px Arial,sans-serif')
 c.textAlign='center';c.textBaseline='middle';c.letterSpacing=space+'px';c.fillStyle=col;c.fillText(s,x,y)
}
function star(x,y,r,col){path(col,x,y-r,x+r*.21,y-r*.2,x+r*.8,y,x+r*.21,y+r*.2,x,y+r,x-r*.21,y+r*.2,x-r*.8,y,x-r*.21,y-r*.2)}
function grad(y,h,...colors){
 const g=c.createLinearGradient(0,y,0,y+h)
 colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g
}
function glow(x,y,r,color){
 const g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,color);g.addColorStop(1,color.slice(0,7)+'00')
 dot(x,y,r,g)
}
function ornament(x,y,w,color){
 for(const d of [-1,1]){
 line(color,1,x+d*10,y,x+d*w,y)
 dot(x+d*w,y,1.5,color)
 }
 star(x,y,6,color)
}
function beam(x,y){
 const g=c.createLinearGradient(x,y,x-740,y);g.addColorStop(0,'#fff4bcaa');g.addColorStop(1,'#ffc58200')
 c.save();c.globalAlpha=.19
 for(let i=0;i<6;i++)path(g,x,y,x-740,y-135-i*9,x-740,y+70+i*9)
 c.restore()
 glow(x,y,130,'#ffd480a0')
}
function tower(x,y,k){
 c.save();c.translate(x,y);c.scale(k,k)
 path(ivory,-6,0,6,0,14,65,-14,65)
 path('#8d4540',0,0,6,0,14,65,4,65)
 for(let i=0;i<2;i++){let w=8+i*3,h=13+i*24;path('#dc4b31',-w,h,w,h-5,w+1,h+7,-w-1,h+13)}
 box(-11,-2,22,4,ink);box(-7,-14,14,12,ink);box(-5,-12,10,9,'#ffcc68')
 path(ink,-11,-14,0,-22,11,-14);line(ink,1,0,-19,0,-27)
 for(let i=0;i<3;i++)box(-2,6+i*21,3,6,ink)
 glow(0,-8,18,'#ffae36cc');c.shadowColor='#ffaf41';c.shadowBlur=26;dot(0,-8,4,'#fffbd0');c.restore()
}
function birds(x,y,k){
 for(let i=0;i<5;i++){
 let a=x+rand()*k*55,b=y+rand()*k*26,w=k*(2+rand()*5)
 path(ink,a-w,b-w*.5,a,b-1,a+w,b-w*.7,a,b+w*.3)
 }
}
function ocean(y,w,h,flux){
 box(0,y,w,h,grad(y,h,'#317a87','#12394e',ink))
 for(let i=0;i<w*1.5;i++){
 let a=rand()*w,b=rand()*h
 const len=rand()*w*.038,thick=rand()*h*.012
 const sun=Math.abs(a-w*.69)<rand()*w*.12
 path(sun?'#ffcd8399':'#73ddd33d',a,y+b,a+len*.55,y+b-thick*.5,a+len,y+b,a+len*.4,y+b+thick*.5)
 }
}
function mountains(w,y,h,col){
 let p=[0,y+h]
 for(let i=0;i<=100;i++)p.push(i*w/100,y-h*(.5+.3*Math.sin(i*.14+seed%2)+rand()*.22))
 path(col,...p,w,y+h)
}
function backdrop(){
 seed=635
 box(0,0,1280,800,grad(0,530,'#040e29','#123554','#316781','#af7985','#fc966a','#ffd285'))
 for(let i=0;i<310;i++)dot(rand()*1280,rand()*345,rand()*1.6,'#ffefbf99')
 glow(920,394,390,'#ffad57dc')
 glow(920,394,198,'#ffdf79ff')
 dot(920,394,126,'#ffde8255');dot(920,394,120,grad(274,210,'#fffad0','#ffe597','#ffab55'))
 for(let i=0;i<90;i++){
 const x=rand()*1280,y=225+rand()*260,w=rand()*210,h=rand()*6
 path('#ffdeb638',x,y,x+w*.35,y-h,x+w,y,x+w*.6,y+h*.3)
 }
 for(const [x,y] of [[810,106],[1130,148],[721,213],[941,64]]){
 glow(x,y,18,'#ffe7aa55');star(x,y,5,ivory)
 }
 mountains(1280,500,95,'#794959');mountains(1280,520,75,'#293749')
 box(0,390,1280,101,grad(390,101,"#ffac7100","#ffab7555"))
 ocean(491,1280,309,0)
 birds(775,280,2.7)
 beam(1050,202);tower(1050,227,3.2)
 path(grad(406,210,'#323048',ink),740,624,825,550,857,544,935,450,1002,425,1012,413,1110,417,1152,392,1280,351,1280,800,620,800)
 for(let i=0;i<95;i++){
 let x=1170+rand()*120,y=540-(x-1170)*.75
 let h=rand()*230
 for(let j=0;j<9;j++)path(ink,x,y-h+j*h/12,x-h*(j+3)/68,y-h+j*h/12+h*.3,x+h*(j+3)/68,y-h+j*h/12+h*.3)
 }
 for(let j=0;j<5;j++){
 let p=[0,800]
 for(let i=0;i<=160;i++)p.push(i*8,624+j*39+Math.sin(i*.091+j)*35+Math.cos(i*.2)*6+rand()*3)
 path(grad(590+j*39,110,['#30748a','#20627b','#124960','#113348',ink][j],ink),...p,1280,800)
 line('#94e5d99a',1.5,...p.slice(2))
 for(let i=2;i<p.length;i+=2)p[i+1]+=5+4*Math.sin(i*.08+j)
 line('#83e6df45',1,...p.slice(2))
 }
}
function illustration(s){
 seed=89+s
 box(-80,-110,160,220,grad(-100,160,...[['#a43633','#ff7543','#ffdc85'],['#075067','#23adac','#fff2b6'],['#241e52','#7053a3','#f6afac']][s]))
 for(let i=0;i<96;i++)dot(rand()*150-75,rand()*140-97,rand()*.9,'#fff8daaa')
 glow(4,-20,80,s===2?'#e7bcff88':'#ffcd60cc')
 for(const r of [44,47,59]){
 c.beginPath();c.arc(4,-20,r,0,7);c.strokeStyle='#fff3bf77';c.lineWidth=.7;c.stroke()
 }
 dot(4,-20,39,grad(-59,78,'#fffde5',s===2?'#ffdfb5':'#ffbd58'))
 if(s===2){
 dot(-7,-31,35,grad(-66,70,'#352464','#805ba9'))
 for(let i=0;i<9;i++)star(rand()*100-50,rand()*76-69,rand()*5+2,ivory)
 c.save();c.translate(-80,0);mountains(160,53,30,'#714f81');c.restore()
 for(let i=-80;i<80;i+=2){
 let h=rand()*37
 path('#302953',i,57,i+3,54-h,i+6,57)
 }
 path(ink,-80,28,-34,48,18,50,80,21,80,90,-80,90)
 for(let i=0;i<28;i++)box(rand()*42-21,50+rand()*20,rand()*19,1,'#dca4cf')
 }else if(!s){
 path('#fff5cda0',14,-38,-75,-53,-75,-28);birds(-52,-46,.61);tower(14,-29,1.17)
 path(ink,-80,64,-19,52,-9,42,21,39,41,22,80,14,80,100,-80,100)
 for(let i=0;i<32;i++)box(rand()*65-80,53+rand()*18,rand()*24,1,'#ffe7a3')
 }else{
 birds(1,-49,.7)
 for(let j=0;j<6;j++){
 c.save();c.translate(-9+j*4,-18+j*15);c.scale(1-j*.04,1-j*.05)
 c.beginPath();c.moveTo(-90,45);c.bezierCurveTo(-48,43,-34,-83,34,-22)
 c.bezierCurveTo(-6,-39,-21,58,95,4);c.lineTo(100,130);c.lineTo(-100,130)
 c.fillStyle=grad(-36,60,j<3?'#57daca':'#24899e',['#127886','#0c5e76','#074967','#143b52','#082d42',ink][j]);c.fill()
 c.strokeStyle='#c0ffed';c.lineWidth=2;c.stroke()
 for(let i=0;i<55;i++){let x=rand()*58-23;dot(x,-36+(x-2)**2*.016+rand()*11,rand()*2,ivory)}
 c.restore()
 }
 }
}
function card(a,x,y,k=1,angle=0,lit=false){
 let [v,s]=a
 c.save();c.translate(x,y);c.rotate(angle);c.scale(k,k)
 c.shadowBlur=32;c.shadowColor='#000e';c.shadowOffsetY=17
 box(-76,-110,152,220,ink,12)
 c.shadowBlur=lit?42:0;c.shadowColor=lit?'#ffd778':'transparent';c.shadowOffsetY=0
 const foil=grad(-110,220,'#fff4c4','#bf813f','#ffefb5','#a96931','#ffdc8d')
 box(-76,-110,152,220,ink,12,lit?ivory:foil,lit?4:2);c.shadowColor='transparent'
 box(-70,-104,140,208,ink,8,accent[s]);c.clip()
 illustration(s)
 const shine=c.createLinearGradient(-75,-70,65,20)
 ;['#ffffff00','#ffffff25','#ffffff04','#ffffff00','#ffffff14','#ffffff00'].forEach((v,i)=>shine.addColorStop(i/5,v))
 box(-70,-104,140,208,shine)
 box(-70,52,140,52,grad(52,26,'#07152500',ink))
 box(-67,-101,134,202,'transparent',6,'#ffe4a599')
 ornament(0,65,47,gold)
 path(grad(-104,78,'#203952','#031221'),-70,-105,-14,-105,-14,-40,-42,-26,-70,-40)
 line(gold,1.5,-14,-105,-14,-40,-42,-26,-70,-40)
 line('#ffe7a588',1,-18,-102,-18,-43,-42,-31,-66,-43,-66,-102)
 star(-42,-42,5,gold)
 txt(v,-42,-71,55,ivory,0,true)
 glow(48,-82,20,'#fff5cb66')
 star(48,-82,10,ivory)
 for(const d of [-1,1])star(d*55,84,4,gold)
 txt(suits[s],0,84,13,accent[s],1.5)
 c.restore()
}
let phase='home',hand,enemy,tide,me,foe,pick,lead,used,last,round,muted=false,ac
function sound(n){
 if(muted)return
 ac??=new AudioContext()
 let o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime
 o.frequency.value=n;o.connect(g);g.connect(ac.destination)
 g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+.6);o.start();o.stop(t+.61)
}
function start(){
 let pack=Array.from({length:7},(_,i)=>[i+1,i%3])
 for(let i=6;i>0;i--){let j=Math.floor(Math.random()*(i+1));[pack[i][1],pack[j][1]]=[pack[j][1],pack[i][1]]}
 hand=pack.slice();enemy=pack.slice();me=foe=0;used=false;tide=Math.floor(Math.random()*3);last='';round=1
 next()
}
function power(a){return a[0]+(a[1]===tide?3:0)}
function next(){
 enemy.sort((a,b)=>power(b)-power(a))
 lead=enemy.splice(Math.floor(Math.random()*Math.min(3,enemy.length)),1)[0]
 pick=0;phase='play';sound(330);draw()
}
function act(){
 if(phase==='home'||phase==='end')return start()
 if(phase==='reveal'){
 if(Math.max(me,foe)===4){phase='end';sound(me===4?880:165);draw();return}
 tide=loser;round++;next();return
 }
 played=hand.splice(pick,1)[0]
 win=power(played)>power(lead)
 if(win)me++;else foe++
 loser=(win?lead:played)[1]
 last=(win?'You took':'Keeper took')+' round '+round+'   ·   '+power(played)+' vs '+power(lead)
 phase='reveal';sound(win?660:196);draw()
}
let loser,played,win
function shift(){
 if(!used&&phase==='play'){used=true;tide=(tide+1)%3;sound(494);draw()}
}
function button(label,x,y,w,filled=true){
 c.save();c.shadowColor='#0009';c.shadowBlur=18;c.shadowOffsetY=7
 box(x-w/2,y-26,w,52,filled?grad(y-26,52,'#ffe8ad',gold,'#d99b50'):grad(y-26,52,'#20394a',ink),6,gold)
 c.restore()
 box(x-w/2+4,y-22,w-8,44,'transparent',3,filled?'#97581e99':'#efc88055')
 for(const d of [-1,1])star(x+d*(w/2-19),y,5,filled?ink:gold)
 txt(label,x,y+1,16,filled?ink:gold,1.6)
}
function score(name,n,x){
 glow(x,312,145,'#03101fec')
 ornament(x,215,58,gold)
 txt(name,x,244,16,mist,3)
 txt(n,x,314,78,ivory,0,true)
 for(let i=0;i<4;i++)star(x-42+28*i,370,12,i<n?gold:'#416174')
}
function hx(i){return 640+(i-(hand.length-1)/2)*166}
const landscape=document.createElement('canvas')
landscape.width=canvas.width;landscape.height=canvas.height
backdrop();landscape.getContext('2d').drawImage(canvas,0,0)
function draw(){
 c.drawImage(landscape,0,0,1280,800)
 if(phase==='home'||phase==='end'){
 let g=c.createLinearGradient(0,0,946,0);g.addColorStop(0,ink);g.addColorStop(.56,'#061928ec');g.addColorStop(1,'#07172b00')
 box(0,0,1280,800,g)
 let home=phase==='home'
 txt(home?'T H E   K E E P E R ’ S   D U E L':'T I D E B O U N D',389,112,16,gold,2)
 ornament(390,76,84,gold)
 c.save();c.shadowColor='#000b';c.shadowBlur=18;c.shadowOffsetY=8
 txt(home?'TIDEBOUND':me===4?'VICTORY':'DEFEAT',390,193,home?88:102,grad(145,88,"#fffdf0",ivory,"#eeb96c"),2,true)
 c.restore()
 txt(home?'Win four tricks to take the lighthouse.':('You   '+me+'    /    '+foe+'   Keeper     •     '+round+' rounds'),390,252,21,mist)
 card([5,2],229,448,1.08,-.24);card([3,1],551,448,1.08,.24);card([7,0],390,420,1.16,0,true)
 button(home?'BEGIN DUEL   ↵':'PLAY AGAIN   ↵',390,626,290)
 txt(home?'Click or press Enter to start':'Esc  /  Return to title',390,692,16,ivory,1)
 }else{
 box(0,0,1280,800,grad(0,800,'#031321ed','#07182994','#021323eb',ink))
 txt('TIDEBOUND',162,57,29,gold,2,true)
 ornament(162,84,98,'#efc880aa')
 ornament(1096,84,119,'#efc880aa')
 line('#efc88088',1,1100,44,1100,62)
 for(const x of [320,960])line('#efc88055',1,x,40,x,151)
 txt('ROUND   '+round+'   /   7',162,110,16,mist,2)
 enemy.forEach((a,i)=>card(a,640+(i-(enemy.length-1)/2)*100,93,.59))
 txt('KEEPER’S RESERVE',640,181,13,mist,3)
 score('YOU',me,162);score('KEEPER',foe,1118)
 const reveal=phase==='reveal',a=reveal?played:hand[pick]
 card(a,410,336,.97,0,reveal&&win);card(lead,870,336,.97,0,reveal&&!win)
 glow(640,315,205,'#03101ff5')
 box(514,204,252,reveal?230:182,grad(204,190,'#142e43ee','#041323f5'),16,'#efc88099')
 ornament(640,281,94,gold)
 txt('CURRENT TIDE',640,225,13,ivory,2)
 txt(suits[tide]+' +3',640,257,28,accent[tide],2,true)
 const totals=[power(a),power(lead)]
 totals.forEach((total,i)=>{
 let x=584+i*112,leading=i===Number(totals[0]<=totals[1])
 if(leading)glow(x,323,65,'#ffc15b38')
 txt(total,x,324,64,leading?gold:ivory,0,true)
 })
 for(const y of [314,332])dot(640,y,3.5,gold)
 if(reveal){
 txt(win?'TRICK WON':'TRICK LOST',640,376,19,gold,2)
 txt(Math.max(me,foe)===4?'Duel complete':'Next tide   ·   '+suits[loser],640,410,16,ivory)
 button(Math.max(me,foe)===4?'RESULT   ↵':'NEXT   ↵',640,475,206)
 }else{
 txt(power(a)>power(lead)?'WINNING':'LOSING',640,368,15,power(a)>power(lead)?accent[1]:accent[0],2)
 if(!used)button('T  ›  '+suits[(tide+1)%3],640,421,202,false)
 else txt('Tide shift spent',640,423,16,mist)
 txt('First to 4  •  High total wins  •  Keeper wins ties  •  Losing suit sets the next tide',640,492,17,ivory)
 }
 txt(last||(used?'Shift used':'One tide shift per duel'),1096,110,15,ivory)
 hand.forEach((a,i)=>{
 let chosen=!reveal&&pick===i
 card(a,hx(i),chosen?617:636,.93,0,chosen)
 if(chosen)star(hx(i),738,7,gold)
 txt(i+1,hx(i),759,14,chosen?gold:mist)
 })
 if(!hand.length)txt('All cards played',640,622,22,mist,2)
 }
 box(18,18,1244,764,'transparent',10,'#eaca8455')
 for(const x of [32,1248])for(const y of [32,768]){
 const dx=x<640?1:-1,dy=y<400?1:-1
 star(x,y,6,gold)
 line('#efc88099',1,x+dx*48,y,x+dx*10,y,x,y+dy*10,x,y+dy*48)
 }
 if(phase==='play')box(300,772,680,23,ink)
 if(phase==='play')txt('← →  Preview      /      Enter or click to play      /      T  Shift tide once',640,782,14,mist,1)
 txt(muted?'M  ·  OFF':'M  ·  SOUND',1175,53,14,ivory,1)
 if(phase!=='home')txt('ESC  ·  TITLE',1026,53,14,ivory,1)
}
function home(){phase='home';draw()}
function mute(){muted=!muted;draw()}
onkeydown=e=>{
 if(e.repeat)return
 let k=e.key.toLowerCase()
 if(k==='escape')home()
 else if(k==='m')mute()
 else if(k==='enter'||k===' ')act()
 else if(k==='t')shift()
 else if(phase==='play'){
 if(k==='arrowright'||k==='arrowleft')pick=(pick+(k==='arrowright'?1:-1)+hand.length)%hand.length
 if(+k>=1&&+k<=hand.length)pick=+k-1
 draw()
 }
}
function pointer(e,click){
 let b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)*1280/b.width,y=(e.clientY-b.top)*800/b.height
 let hit=(u,v,w,h)=>Math.abs(x-u)<w/2&&Math.abs(y-v)<h/2,fn
 if(hit(1175,53,135,48))fn=mute
 else if(phase!=='home'&&hit(1026,53,130,48))fn=home
 else if(phase==='home'||phase==='end'){if(hit(390,626,290,52))fn=act}
 else if(phase==='reveal'){if(hit(640,475,206,52))fn=act}
 else if(!used&&hit(640,421,202,52))fn=shift
 else if(phase==='play'){
 let i=hand.findIndex((a,i)=>hit(hx(i),631,145,220))
 if(i>=0){if(i!==pick){pick=i;draw()}fn=act}
 }
 canvas.style.cursor=fn?'pointer':'default'
 if(click&&fn)fn()
}
canvas.onmousemove=e=>pointer(e,false)
canvas.onclick=e=>pointer(e,true)
draw()
