const $ = id => document.getElementById(id)
const format = n => n.toLocaleString(lang,{maximumFractionDigits:3})
const compact = n => n.toLocaleString(lang,{notation:'compact',maximumFractionDigits:1})
const topics = [...new Set(series.map(s=>s.group))]
document.querySelectorAll('[data-t]').forEach(el=>el.textContent=tr(el.dataset.t))
document.querySelectorAll('[data-label]').forEach(el=>{
  el.title=tr(el.dataset.label)
  el.setAttribute('aria-label',el.title)
})
document.title='Lukuluoto · '+tr('brand')+' · '+tr('national')
$('search').placeholder=tr('search')
$('lang').value=lang
$('lang').onchange=e=>{
  localStorage.lang=e.target.value
  const url=new URL(location.href)
  url.searchParams.set('lang',e.target.value)
  location.assign(url)
}
function theme(dark){
  document.documentElement.classList.toggle('dark',dark)
  $('theme').textContent=dark?'☀':'☾'
  $('theme').setAttribute('aria-pressed',dark)
}
theme(localStorage.theme?localStorage.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches)
$('theme').onclick=()=>{
  const dark=!document.documentElement.classList.contains('dark')
  localStorage.theme=dark?'dark':'light'
  theme(dark)
}
if(L){
  const groups=groupNames[L-1].split('|')
  series.forEach(s=>{
    s.title=translations[codes.indexOf(s.code)]?.split('|')[L-1]||s.title
    s.group=groups[topics.indexOf(s.group)]
  })
  topics.splice(0,topics.length,...groups)
  regions.forEach((r,i)=>r[0]=regionNames[L-1].split('|')[i])
}
let selected, span=0
$('count').textContent=[series.length+' '+tr('indicators'),topics.length+' '+tr('topics'),regions.length+' '+tr('regions')].join(' · ')
function button(name,action,parent){
  const b=document.createElement('button')
  b.textContent=name
  b.onclick=action
  parent.append(b)
  return b
}
topics.forEach(g=>button(g,()=>select(series.find(s=>s.group===g)),document.querySelector('nav')))
function select(s){
  selected=s
  span=0
  document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.textContent===s.group))
  $('topic').textContent=s.group.toUpperCase()+'   /   '+t('FINLAND','SUOMI','FINLAND')
  $('indicator').replaceChildren()
  series.filter(x=>x.group===s.group).forEach(x=>$('indicator').add(new Option(x.title,x.code)))
  $('indicator').value=s.code
  $('source').href='https://data.worldbank.org/indicator/'+s.code+'?locations=FI'
  $('date').textContent=tr('release')+' · '+new Date(s.updated).toLocaleDateString(lang,{timeZone:'UTC'})
  history.replaceState(null,'','?id='+s.code+'&lang='+lang+location.hash)
  plot()
}
$('indicator').onchange=e=>select(series.find(s=>s.code===e.target.value))
function plot(){
  const data=selected.data, all=Object.keys(data),end=+all.at(-1)
  const years=all.filter(y=>!span||+y>end-span)
  const lo=Math.min(...years.map(y=>data[y])),hi=Math.max(...years.map(y=>data[y]))
  const x=y=>64+512*(y-years[0])/(end-years[0]||1)
  const y=v=>207-180*(v-lo)/(hi-lo||1)
  let svg='<svg viewBox="0 0 600 250" role="img" aria-label="'+tr('trend')+'"><defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="#348afa" stop-opacity=".32"/><stop offset="1" stop-color="#348afa" stop-opacity=".02"/></linearGradient></defs>'
  for(let i=0;i<5;i++){
    const v=lo+(hi-lo)*i/4
    svg+='<path stroke="#dce6f0" stroke-dasharray="4 4" d="M64 '+y(v)+'h512"/><text x="54" text-anchor="end" y="'+(y(v)+4)+'">'+compact(v)+'</text>'
    if(hi===lo)break
  }
  for(const a of new Set([0,1,2,3,4].map(i=>Math.round(+years[0]+(end-years[0])*i/4))))
    svg+='<text x="'+x(a)+'" y="237" text-anchor="middle">'+a+'</text>'
  const line='M'+years.map(a=>x(a)+','+y(data[a])).join(' L')
  $('plot').innerHTML=svg+'<path fill="url(#wash)" d="'+line+' V210 H64Z"/><path fill="none" stroke="#1469df" stroke-width="3.5" stroke-linejoin="round" d="'+line+'"/>'+years.map(a=>'<circle r="2.6" fill="#1469df" cx="'+x(a)+'" cy="'+y(data[a])+'"/>').join('')+'<circle id="point" r="7" stroke="white" stroke-width="3" fill="#1469df"/></svg>'
  function show(a){
    const val=data[a],prev=all[all.indexOf(a)-1]
    $('point').setAttribute('cx',x(a))
    $('point').setAttribute('cy',y(val))
    $('number').textContent=format(val)
    $('change').innerHTML='<strong>'+a+'</strong> '+(prev?((val>=data[prev]?'+':'')+format(val-data[prev])+' '+tr('versus')+' '+prev):tr('first'))
  }
  show(years.at(-1))
  $('plot').onpointermove=e=>{
    const rect=$('plot').getBoundingClientRect(),pos=600*(e.clientX-rect.left)/rect.width
    show(years.reduce((a,b)=>Math.abs(x(a)-pos)<Math.abs(x(b)-pos)?a:b))
  }
  $('plot').onpointerleave=()=>show(years.at(-1))
  $('years').textContent=years[0]+' – '+end
  $('range').replaceChildren()
  for(const n of [5,10,20,0]){
    if(n && (end-all[0]<n||all.filter(a=>+a>end-n).length<2))continue
    button(n?n+t('Y',' v',' år'):tr('all'),()=>{span=n;plot()},$('range')).classList.toggle('active',span===n)
  }
}
$('csv').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob(['country,indicator,title,year,value\r\n'+Object.entries(selected.data).map(([year,v])=>['FIN',selected.code,'"'+selected.title.replaceAll('"','""')+'"',year,v].join(',')).join('\r\n')],{type:'text/csv'}))
  a.download='FIN-'+selected.code+'.csv'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function catalogue(){
  $('list').replaceChildren()
  for(const s of series){
    if(!(s.group+' '+s.title+' '+s.code).toLowerCase().includes($('search').value.toLowerCase().trim()))continue
    const years=Object.keys(s.data)
    const b=button('',()=>{select(s);$('trend').scrollIntoView()},$('list'))
    const tag=document.createElement('span'),period=document.createElement('em')
    tag.textContent=s.group
    period.textContent=years[0]+'–'+years.at(-1)
    b.append(tag,s.title,period)
  }
  if(!$('list').children.length)$('list').textContent=tr('empty')
}
$('search').oninput=catalogue
catalogue()
function region(i){
  $('region').value=i
  $('info').innerHTML=regions[i][0]+' · <strong>'+format(regions[i][1])+'</strong>'
  document.querySelectorAll('#map path').forEach((p,j)=>p.classList.toggle('chosen',j===+i))
}
regions.forEach(([name,pop,d],i)=>{
  $('region').add(new Option(name,i))
  const p=document.createElementNS('http://www.w3.org/2000/svg','path')
  p.setAttribute('d',d)
  const t=Math.log(pop/30344)/Math.log(1714741/30344)
  p.setAttribute('fill','rgb('+[38+83*t,87+142*t,153+68*t].join(',')+')')
  p.setAttribute('aria-label',name)
  p.onclick=()=>region(i)
  $('map').append(p)
})
$('region').onchange=e=>region(e.target.value)
region(0)
select(series.find(s=>s.code===new URLSearchParams(location.search).get('id'))||series[0])
