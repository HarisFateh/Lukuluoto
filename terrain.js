// Orthographic height-field renderer. One raster cell represents about 1.1 km.
const canvas=$('earth'),ctx=canvas.getContext('2d')
const cities=[['Helsinki',60.17,24.94],['Tampere',61.5,23.76],['Oulu',65.01,25.47],['Rovaniemi',66.5,25.73],['Inari',68.9,27.03],['Kuopio',62.89,27.68]]
const layers=[cities,municipalities,ports]
let mode=0, focus=-1, yaw=-.43, tilt=.84, zoom=1, spinning=false, drag, pending=false
let texture, relief, hits=[], frame
const clamp=(v,min,max)=>Math.max(min,Math.min(v,max))
async function raster(url){
  const img=new Image()
  img.src=url
  await img.decode()
  const buffer=document.createElement('canvas')
  buffer.width=720
  buffer.height=1120
  const c=buffer.getContext('2d')
  c.drawImage(img,0,0)
  return c.getImageData(0,0,720,1120).data
}
function request(){
  if(!pending && relief){pending=true;requestAnimationFrame(render)}
}
function render(){
  pending=false
  const ratio=Math.min(1.7,window.devicePixelRatio||1)
  const w=Math.round(canvas.clientWidth*ratio),h=Math.round(canvas.clientHeight*ratio)
  if(!w||!h)return
  if(canvas.width!==w||canvas.height!==h){
    canvas.width=w;canvas.height=h
    frame=ctx.createImageData(w,h)
  }
  const pixels=frame.data
  pixels.fill(0)
  const a=Math.cos(yaw),b=Math.sin(yaw),c=Math.cos(tilt),s=Math.sin(tilt)
  const scale=Math.min(w/(Math.abs(a)*600+Math.abs(b)*1060+110),h/(c*(Math.abs(a)*1060+Math.abs(b)*600)+120))*zoom
  function project(p){
    const x=(p[2]-26)*100*Math.cos(p[1]*Math.PI/180),y=(64.8-p[1])*100
    const z=relief[4*(Math.floor(x+360)+720*Math.floor(y+560))]||0
    return [(x*a-y*b)*scale,((x*b+y*a)*c-z*.59*s)*scale]
  }
  const chosen=layers[mode][focus]
  const center=chosen?project(chosen):[0,0]
  const factor=clamp((zoom-1)/.8,0,1)
  const cx=w*.5-factor*center[0],cy=h*.52-factor*center[1]
  // Scan from back to front and fill the vertical faces between adjacent samples.
  const step=Math.min(1,1/(scale*c))
  const start=Math.max(-680,(-cy/scale-22)/c),end=Math.min(680,((h-cy)/scale+120)/c)
  for(let i=0;i<w;i++){
    const u=(i-cx)/scale
    let last=-1,previous=0
    for(let d=start;d<end;d+=step){
      const x=Math.floor(360+u*a+d*b),y=Math.floor(560-u*b+d*a)
      if(x<0||x>=720||y<0||y>=1120)continue
      const k=(y*720+x)*4,region=relief[k+1]
      if(!region){last=-1;continue}
      const top=Math.round(cy+(d*c-relief[k]*.59*s)*scale)
      const bottom=Math.min(h,Math.round(cy+(d*c+30*s)*scale)+1)
      if(last===-1||bottom>previous){
        for(let j=Math.max(0,last===-1?top:previous);j<bottom;j++){
          const idx=4*(j*w+i)
          pixels[idx]=22;pixels[idx+1]=65;pixels[idx+2]=74;pixels[idx+3]=255
        }
      }
      const light=mode===0?1.32:1.04
      for(let j=Math.max(0,last===-1?top:Math.min(top,last));j<=Math.min(h-1,top);j++){
        const idx=4*(j*w+i)
        pixels[idx]=texture[k]*light
        pixels[idx+1]=texture[k+1]*light
        pixels[idx+2]=texture[k+2]*light
        pixels[idx+3]=255
      }
      last=top;previous=bottom
    }
  }
  ctx.putImageData(frame,0,0)
  hits=[]
  ctx.font='600 '+13*ratio+'px Arial'
  ctx.textBaseline='middle'
  function marker(p,i){
    const pos=project(p),x=pos[0]+cx,y=pos[1]+cy
    const active=focus===i
    const r=ratio*(active?6:mode===1?Math.min(7,1.8+Math.sqrt(p[4])/125):mode===2?3:3.5)
    hits.push([x/ratio,y/ratio,i])
    ctx.fillStyle=active?'#ffcd68':mode===2?'#5cf5ed':'#f9fcff'
    ctx.strokeStyle='#103041';ctx.lineWidth=ratio
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.stroke()
    if(active||!mode){
      const label=L===2?({Helsinki:'Helsingfors',Tampere:'Tammerfors',Oulu:'Uleåborg',Inari:'Enare'})[p[0]]||p[0]:p[0]
      const width=ctx.measureText(label).width
      const left=x+width+28*ratio>w||(!active&&!mode&&[1,3].includes(i))
      const tx=clamp(x+(left?-width-11*ratio:11*ratio),5,w-width-5)
      ctx.lineWidth=3*ratio;ctx.lineJoin='round';ctx.strokeText(label,tx,y);ctx.fillText(label,tx,y)
    }
  }
  layers[mode].forEach((p,i)=>{if(i!==focus)marker(p,i)})
  if(chosen)marker(chosen,focus)
}
function choose(i){
  focus=i
  $('place').value=i
  const p=layers[mode][i]
  const detail=$('detail')
  detail.replaceChildren()
  const label=document.createElement('span'),value=document.createElement('strong')
  if(!p && mode===2){
    label.textContent=tr('port')+' · GeoNames'
    value.textContent=ports.length
  }else if(p&&mode===2){
    label.textContent=p[0]
    value.textContent=p[1].toFixed(3)+'° N  '+p[2].toFixed(3)+'° E'
  }else{
    label.textContent=tr('people')+' · '+(p?p[0]+' · 2025':tr('total'))
    value.textContent=format(p?p[4]:municipalities.reduce((acc,r)=>acc+r[4],0))
  }
  detail.append(label,value)
  if(p){
    const link=document.createElement('a')
    link.href='https://www.geonames.org/'+p[3]+'/'
    link.textContent='GeoNames →'
    detail.append(link)
  }
  zoom=p?1.9:1
  request()
}
function layer(index){
  mode=index
  document.querySelectorAll('.modes button').forEach((el,i)=>el.setAttribute('aria-pressed',i===mode))
  $('place').hidden=!mode
  $('place').replaceChildren(new Option(tr('pick')+' · '+layers[mode].length,-1))
  layers[mode].forEach((p,i)=>$('place').add(new Option(p[0]+(index===2?' · '+p[1].toFixed(2)+'° N, '+p[2].toFixed(2)+'° E':''),i)))
  choose(-1)
}
document.querySelectorAll('.modes button').forEach((el,i)=>el.onclick=()=>layer(i))
$('place').onchange=e=>choose(+e.target.value)
function spin(on){
  spinning=on
  $('spin').textContent=on?'Ⅱ':'▶︎'
  $('spin').title=tr(on?'stop':'spin')
  $('spin').setAttribute('aria-label',$('spin').title)
}
setInterval(()=>{if(spinning&&!document.hidden){yaw+=.012;request()}},40)
$('spin').onclick=()=>spin(!spinning)
$('reset').onclick=()=>{spin(false);yaw=-.43;tilt=.84;choose(-1)}
$('plus').onclick=()=>{zoom=Math.min(4,zoom*1.25);request()}
$('minus').onclick=()=>{zoom=Math.max(.65,zoom/1.25);request()}
canvas.onpointerdown=e=>{
  spin(false)
  canvas.setPointerCapture(e.pointerId)
  drag=[e.clientX,e.clientY,yaw,tilt]
}
canvas.onpointermove=e=>{
  if(!drag)return
  yaw=drag[2]+(e.clientX-drag[0])*.009
  tilt=clamp(drag[3]+(e.clientY-drag[1])*.006,0,1.22)
  request()
}
canvas.onpointercancel=()=>drag=null
canvas.onpointerup=e=>{
  if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<6&&mode){
    let best=14,match=-1
    for(const [x,y,i] of hits){
      const r=Math.hypot(x-e.offsetX,y-e.offsetY)
      if(r<best){best=r;match=i}
    }
    if(match>=0)choose(match)
  }
  drag=null
}
canvas.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault()
  yaw+=(e.key==='ArrowRight')*.15-(e.key==='ArrowLeft')*.15
  tilt=clamp(tilt+(e.key==='ArrowDown')*.1-(e.key==='ArrowUp')*.1,0,1.22)
  request()
}
layer(0)
new ResizeObserver(request).observe(canvas)
Promise.all([raster('land.jpg'),raster('height.png')]).then(images=>{
  ;[texture,relief]=images
  request()
}).catch(()=>{$('hint').textContent=tr('fail')})
