// Filled by tools/package.mjs. A version addresses one immutable set of assets.
const version='2e11ead9b91a7fe6',shell='cosmos-shell-'+version,visits='cosmos-visits-'+version,packs='cosmos-packs-'+version
const core=["ibm-plex-mono-latin-400-normal-DTeCSTVy.woff2","index-Cx-ft2-g.css","manrope-cyrillic-wght-normal-CxyjsQmI.woff2","manrope-extra-wght-normal-3zZWPSWo.woff2","manrope-greek-wght-normal-v5EedjdI.woff2","manrope-latin-ext-wght-normal-pZew50i2.woff2","manrope-latin-wght-normal-DJf-PKTH.woff2","manrope-vietnamese-wght-normal-DbIfQeFN.woff2","coarse.png","blackhole.wgsl","galaxy.wgsl","nebula.wgsl","planet.wgsl","post.wgsl","star.wgsl","icon192.png","icon512.png","index.html","manifest.webmanifest","maskable.png","radius.wasm","sources.html","symbol.svg","touch.png"],sizes={"arms.bin.gz":1605891,"disk.png":4956717,"exo.idx.gz":207523,"exo0.json.gz":53289,"exo1.json.gz":57081,"exo10.json.gz":46579,"exo11.json.gz":53194,"exo12.json.gz":47987,"exo13.json.gz":51505,"exo14.json.gz":45467,"exo15.json.gz":58981,"exo16.json.gz":49163,"exo17.json.gz":55734,"exo18.json.gz":56216,"exo19.json.gz":51433,"exo2.json.gz":61668,"exo20.json.gz":60371,"exo21.json.gz":48741,"exo22.json.gz":52537,"exo23.json.gz":53401,"exo24.json.gz":56779,"exo25.json.gz":49907,"exo26.json.gz":52144,"exo27.json.gz":56110,"exo28.json.gz":53503,"exo29.json.gz":52845,"exo3.json.gz":51578,"exo30.json.gz":50316,"exo31.json.gz":49176,"exo4.json.gz":48930,"exo5.json.gz":56423,"exo6.json.gz":55339,"exo7.json.gz":51710,"exo8.json.gz":50302,"exo9.json.gz":47461,"g.idx.gz":236494,"g0.bin.gz":2654,"g0.json.gz":13953,"g1.bin.gz":33680,"g1.json.gz":174345,"g10.bin.gz":33613,"g10.json.gz":174468,"g11.bin.gz":33800,"g11.json.gz":173890,"g12.bin.gz":33844,"g12.json.gz":175550,"g13.bin.gz":34017,"g13.json.gz":177077,"g14.bin.gz":33720,"g14.json.gz":175116,"g15.bin.gz":33678,"g15.json.gz":175821,"g16.bin.gz":33181,"g16.json.gz":174338,"g2.bin.gz":33844,"g2.json.gz":175824,"g3.bin.gz":34025,"g3.json.gz":175718,"g4.bin.gz":33903,"g4.json.gz":174953,"g5.bin.gz":33875,"g5.json.gz":173375,"g6.bin.gz":34038,"g6.json.gz":175370,"g7.bin.gz":33720,"g7.json.gz":175829,"g8.bin.gz":33671,"g8.json.gz":174390,"g9.bin.gz":33983,"g9.json.gz":176431,"h.names.gz":45884,"h0.bin.gz":164216,"h0.idx.gz":253443,"h0.json.gz":633387,"h1.bin.gz":47771,"h1.idx.gz":159976,"h1.json.gz":164601,"h10.bin.gz":48221,"h10.json.gz":167151,"h11.bin.gz":47919,"h11.json.gz":168189,"h12.bin.gz":47866,"h12.json.gz":166499,"h13.bin.gz":47711,"h13.json.gz":166939,"h14.bin.gz":47877,"h14.json.gz":166339,"h15.bin.gz":47664,"h15.json.gz":163539,"h16.bin.gz":47576,"h16.json.gz":163800,"h17.bin.gz":47358,"h17.json.gz":162743,"h18.bin.gz":47616,"h18.json.gz":162584,"h19.bin.gz":47672,"h19.json.gz":165600,"h2.bin.gz":47393,"h2.idx.gz":205348,"h2.json.gz":165338,"h20.bin.gz":47699,"h20.json.gz":164191,"h21.bin.gz":47841,"h21.json.gz":163632,"h22.bin.gz":48164,"h22.json.gz":166732,"h23.bin.gz":48172,"h23.json.gz":163791,"h24.bin.gz":48094,"h24.json.gz":162272,"h25.bin.gz":47888,"h25.json.gz":165504,"h26.bin.gz":48081,"h26.json.gz":164969,"h27.bin.gz":48110,"h27.json.gz":168388,"h28.bin.gz":47603,"h28.json.gz":164820,"h29.bin.gz":47395,"h29.json.gz":165216,"h3.bin.gz":47161,"h3.idx.gz":16643,"h3.json.gz":164221,"h30.bin.gz":47554,"h30.json.gz":163891,"h31.bin.gz":47416,"h31.json.gz":162756,"h32.bin.gz":47605,"h32.json.gz":161458,"h4.bin.gz":47540,"h4.json.gz":168227,"h5.bin.gz":47568,"h5.json.gz":163439,"h6.bin.gz":47811,"h6.json.gz":163209,"h7.bin.gz":47761,"h7.json.gz":161988,"h8.bin.gz":47930,"h8.json.gz":161069,"h9.bin.gz":48088,"h9.json.gz":166019,"ism.png":654401,"sources.json":1269,"callisto.jpg":681760,"ceres.jpg":497811,"de440.bin":6620372,"earthField.webp":6028558,"earthJ.jpg":1262594,"earthW.jpg":1428244,"enceladus.jpg":948595,"europa.jpg":471950,"ganymede.jpg":573764,"io.jpg":549862,"jupiter.jpg":1712729,"mars-dem.png":1641774,"mercury.jpg":931698,"moon-dem.png":2743073,"moon.jpg":2407725,"neptune.jpg":63640,"pluto.jpg":381891,"saturn.jpg":725188,"titan.jpg":38082,"uranus.jpg":11005,"venus.jpg":45040}
const base=self.registration.scope
const absolute=file=>new URL(file,base).href
const keep=new Set([shell,visits,packs])
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const bucket=await caches.open(shell)
 await bucket.addAll(core.map(path=>new Request(absolute(path),{cache:'reload'})))
 // Existing active workers keep serving their build until the user accepts.
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const old=(await caches.keys()).filter(key=>/^cosmos-(shell|visits|packs)-/.test(key)&&!keep.has(key))
 for(const key of old)await caches.delete(key)
 await self.clients.claim()
})()))
self.addEventListener('message',e=>{
 if(e.data?.type==='activate')e.waitUntil(self.skipWaiting())
 if(e.data?.type==='key')e.ports[0]?.postMessage(version)
})
let work=Promise.resolve()
async function remember(req,response){
 const c=await caches.open(visits)
 await c.put(req,response)
 const keys=await c.keys()
 let size=0
 for(let i=keys.length-1;i>=0;i--){
  const item=keys[i]
  size+=sizes[item.url.slice(base.length)]||0
  if(size>64*1048576)await c.delete(item)
 }
}
self.addEventListener('fetch',e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(base))return
 const rel=req.url.slice(base.length).split('?')[0]||'index.html'
 if(core.includes(rel)){
  e.respondWith(caches.open(shell).then(async c=>await c.match(absolute(rel))||fetch(req)))
  return
 }
 if(!Object.hasOwn(sizes,rel))return
 const process=(async()=>{
  for(const key of [packs,visits]){
   const hit=await caches.match(req,{cacheName:key})
   if(hit)return hit
  }
  const response=await fetch(req)
  if(response.ok&&response.type==='basic'&&!response.headers.get('Content-Type')?.includes('text/html')){
   const copy=response.clone()
   work=work.then(()=>remember(req,copy)).catch(error=>console.warn('Кэш посещений',error))
  }
  return response
 })()
 e.respondWith(process)
 e.waitUntil(process.then(()=>work,()=>undefined))
})
