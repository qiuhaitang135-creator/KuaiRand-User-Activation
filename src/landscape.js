// Original procedural landscape. Cache the terrain, animate water and birds separately.
function scenery(id){
 const pic=document.createElement('canvas');pic.width=720;pic.height=1280
 const c=pic.getContext('2d'),x=[263,429,318][id],y=[456,380,494][id]
 let seed=113+id*734
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const sky=c.createLinearGradient(0,0,0,850)
 const colors=[['#364868','#9d7e90','#fe9263','#ffdb95','#e37d56'],['#1e405e','#5087a4','#e1cba8','#ffe2bb','#86a5b0'],['#122446','#42476d','#b87689','#ffa17b','#a27486']][id]
 colors.forEach((a,i)=>sky.addColorStop([0,.3,.53,.68,1][i],a))
 c.fillStyle=sky;c.fillRect(0,0,720,1280)
 const light=c.createRadialGradient(x,y,38,x,y,348)
 light.addColorStop(0,'#fff4afbd');light.addColorStop(1,'#ffb67500');c.fillStyle=light;c.fillRect(0,0,720,900)
 for(let j=0;j<56;j++){
 let u=rand()*880-140,v=rand()*470
 c.fillStyle=j%2?'#fff1cd15':'#5636510c'
 for(let i=0;i<80;i++){c.beginPath();c.ellipse(u+rand()*200,v+rand()*10,2+rand()*77,.2+rand()*1.3,-.035,0,7);c.fill()}
 }
 c.fillStyle='#fff6d3';c.beginPath();c.arc(x,y,43,0,7);c.fill()
 function ridge(base,amp,phase,color,trees=0){
  c.fillStyle=color;c.beginPath();c.moveTo(0,1280)
  let z=0
  for(let i=0;i<=720;i++){
   z=z*.97+(rand()-.5)*4
   let h=base+amp*(Math.sin(i*.006+phase)+.29*Math.cos(i*.016+phase)+.1*Math.sin(i*.04+id))+z
   c.lineTo(i,h)
   if(trees&&rand()<.32){
    let height=trees*(.2+rand())
    c.lineTo(i,h-height)
    for(let j=1;j<=8;j++){
      let tip=h-height*(1-j/10)
      c.lineTo(i-height*j*.018,tip+rand()*6);c.lineTo(i,tip-3)
      c.lineTo(i+height*j*.018,tip+rand()*6);c.lineTo(i,tip-3)
    }
    c.lineTo(i,h)
   }
  }
  c.lineTo(720,1280);c.fill()
 }
 ridge(555,65,3.7+id,'#91677365');ridge(610,65,.3+id,'#754e6580')
 ridge(676,87,5+id,'#4b445cbd',7)
 const lake=c.createLinearGradient(0,717,0,1150)
 lake.addColorStop(0,colors[3]);lake.addColorStop(.4,colors[1]);lake.addColorStop(1,'#203144')
 c.fillStyle=lake;c.fillRect(0,717,720,563)
 for(let i=0;i<5400;i++){
  let u=rand()*720,v=rand()*410
  c.fillStyle=Math.abs(u-x)<rand()*(42+v*.33)?'#fff4c350':'#55527624'
  c.fillRect(u,718+v,rand()*32,rand()*2)
 }
 ridge(936,204,1+id*.22,'#283448',17);ridge(1040,187,4.7+id*.25,'#182334',48)
 ridge(1170,80,2,'#101d24',100)
 return pic
}
const backgrounds=[0,1,2].map(scenery)
let frame=0,elapsed=0,paused=false,clip=0
function animate(){
 const cv=$('view'),c=cv.getContext('2d')
 let prev=performance.now()
 function draw(now){
  if(!cv.isConnected)return
  if(!paused)elapsed=(elapsed+Math.min(100,now-prev))%12000
  prev=now
  const t=elapsed/12000
  c.drawImage(backgrounds[clip],0,0)
  for(let j=0;j<8;j++){
   let x=800-995*t+j*23,y=300+Math.abs(j-3)*13+Math.sin(6*t+j)*17,w=7+j%3*3
   let wing=Math.sin(92*t+j)*6
   c.beginPath();c.moveTo(x-w,y-wing);c.quadraticCurveTo(x-4,y-4,x,y+2);c.quadraticCurveTo(x+4,y-5,x+w,y-wing);c.strokeStyle='#362e42';c.lineWidth=2.4;c.stroke()
  }
  c.fillStyle='#ffedbc'
  for(let j=0;j<115;j++){
   c.globalAlpha=.36+.34*Math.sin(j*43+44*t)
   c.fillRect([263,429,318][clip]+Math.sin(j*7)*j*.55,723+j*1.12,3+j%15,1.6)
  }
  c.globalAlpha=1
  $('progress').style.width=t*100+'%'
  if(!paused)frame=requestAnimationFrame(draw)
 }
 draw(prev)
}
