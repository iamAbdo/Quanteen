const c=document.querySelector('canvas').getContext('2d'),s=document.querySelector('input'),out=document.querySelector('.out');
const sizes=[200,100,50,25,10,5];
// x, y, radius in km, and the largest cell size that still catches the storm
const storms=[[270,300,75,100],[720,230,30,25],[610,760,12,5]];
function draw(){const k=sizes[s.value],n=1000/k,p=600/n;c.clearRect(0,0,600,600);let found=0;
for(const [x,y,r,max] of storms){if(k>max)continue;found++;c.fillStyle='#683a8d';
for(let i=Math.floor((x-r)/k);i<=(x+r)/k;i++)for(let j=Math.floor((y-r)/k);j<=(y+r)/k;j++)if(Math.hypot((i+.5)*k-x,(j+.5)*k-y)<=r)c.fillRect(i*p,j*p,p,p)}
c.strokeStyle='#c9b6dd';c.lineWidth=n>60?.3:1;c.beginPath();for(let i=0;i<=n;i++){c.moveTo(i*p,0);c.lineTo(i*p,600);c.moveTo(0,i*p);c.lineTo(600,i*p)}c.stroke();
out.textContent=`Cell size: ${k} km · Storms found: ${found} of 3 · Work: ${((200/k)**3).toLocaleString('en-US')}× the work at 200 km`}
s.oninput=draw;draw();
