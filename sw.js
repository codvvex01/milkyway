// Filled by tools/package.mjs. A version addresses one immutable set of assets.
const version='a6510aec7a075e37',shell='cosmos-shell-'+version,visits='cosmos-visits-'+version,packs='cosmos-packs-'+version
const core=["assets/field.worker-BcWlOR4M.js","assets/ibm-plex-mono-latin-400-normal-DTeCSTVy.woff2","assets/index-CTrqUJ6m.js","assets/index-Cx-ft2-g.css","assets/manrope-cyrillic-wght-normal-CxyjsQmI.woff2","assets/manrope-extra-wght-normal-3zZWPSWo.woff2","assets/manrope-greek-wght-normal-v5EedjdI.woff2","assets/manrope-latin-ext-wght-normal-pZew50i2.woff2","assets/manrope-latin-wght-normal-DJf-PKTH.woff2","assets/manrope-vietnamese-wght-normal-DbIfQeFN.woff2","data/coarse.png","gpu/blackhole.wgsl","gpu/galaxy.wgsl","gpu/nebula.wgsl","gpu/planet.wgsl","gpu/post.wgsl","gpu/star.wgsl","icon192.png","icon512.png","index.html","manifest.webmanifest","maskable.png","radius.wasm","sources.html","symbol.svg","touch.png"],sizes={"data/arms.bin.gz":1605891,"data/disk.png":4956717,"data/sky/exo.idx.gz":207523,"data/sky/exo0.json.gz":53289,"data/sky/exo1.json.gz":57081,"data/sky/exo10.json.gz":46579,"data/sky/exo11.json.gz":53194,"data/sky/exo12.json.gz":47987,"data/sky/exo13.json.gz":51505,"data/sky/exo14.json.gz":45467,"data/sky/exo15.json.gz":58981,"data/sky/exo16.json.gz":49163,"data/sky/exo17.json.gz":55734,"data/sky/exo18.json.gz":56216,"data/sky/exo19.json.gz":51433,"data/sky/exo2.json.gz":61668,"data/sky/exo20.json.gz":60371,"data/sky/exo21.json.gz":48741,"data/sky/exo22.json.gz":52537,"data/sky/exo23.json.gz":53401,"data/sky/exo24.json.gz":56779,"data/sky/exo25.json.gz":49907,"data/sky/exo26.json.gz":52144,"data/sky/exo27.json.gz":56110,"data/sky/exo28.json.gz":53503,"data/sky/exo29.json.gz":52845,"data/sky/exo3.json.gz":51578,"data/sky/exo30.json.gz":50316,"data/sky/exo31.json.gz":49176,"data/sky/exo4.json.gz":48930,"data/sky/exo5.json.gz":56423,"data/sky/exo6.json.gz":55339,"data/sky/exo7.json.gz":51710,"data/sky/exo8.json.gz":50302,"data/sky/exo9.json.gz":47461,"data/sky/g.idx.gz":236494,"data/sky/g0.bin.gz":2654,"data/sky/g0.json.gz":13953,"data/sky/g1.bin.gz":33680,"data/sky/g1.json.gz":174345,"data/sky/g10.bin.gz":33613,"data/sky/g10.json.gz":174468,"data/sky/g11.bin.gz":33800,"data/sky/g11.json.gz":173890,"data/sky/g12.bin.gz":33844,"data/sky/g12.json.gz":175550,"data/sky/g13.bin.gz":34017,"data/sky/g13.json.gz":177077,"data/sky/g14.bin.gz":33720,"data/sky/g14.json.gz":175116,"data/sky/g15.bin.gz":33678,"data/sky/g15.json.gz":175821,"data/sky/g16.bin.gz":33181,"data/sky/g16.json.gz":174338,"data/sky/g2.bin.gz":33844,"data/sky/g2.json.gz":175824,"data/sky/g3.bin.gz":34025,"data/sky/g3.json.gz":175718,"data/sky/g4.bin.gz":33903,"data/sky/g4.json.gz":174953,"data/sky/g5.bin.gz":33875,"data/sky/g5.json.gz":173375,"data/sky/g6.bin.gz":34038,"data/sky/g6.json.gz":175370,"data/sky/g7.bin.gz":33720,"data/sky/g7.json.gz":175829,"data/sky/g8.bin.gz":33671,"data/sky/g8.json.gz":174390,"data/sky/g9.bin.gz":33983,"data/sky/g9.json.gz":176431,"data/sky/h.names.gz":45884,"data/sky/h0.bin.gz":164216,"data/sky/h0.idx.gz":253443,"data/sky/h0.json.gz":633387,"data/sky/h1.bin.gz":47771,"data/sky/h1.idx.gz":159976,"data/sky/h1.json.gz":164601,"data/sky/h10.bin.gz":48221,"data/sky/h10.json.gz":167151,"data/sky/h11.bin.gz":47919,"data/sky/h11.json.gz":168189,"data/sky/h12.bin.gz":47866,"data/sky/h12.json.gz":166499,"data/sky/h13.bin.gz":47711,"data/sky/h13.json.gz":166939,"data/sky/h14.bin.gz":47877,"data/sky/h14.json.gz":166339,"data/sky/h15.bin.gz":47664,"data/sky/h15.json.gz":163539,"data/sky/h16.bin.gz":47576,"data/sky/h16.json.gz":163800,"data/sky/h17.bin.gz":47358,"data/sky/h17.json.gz":162743,"data/sky/h18.bin.gz":47616,"data/sky/h18.json.gz":162584,"data/sky/h19.bin.gz":47672,"data/sky/h19.json.gz":165600,"data/sky/h2.bin.gz":47393,"data/sky/h2.idx.gz":205348,"data/sky/h2.json.gz":165338,"data/sky/h20.bin.gz":47699,"data/sky/h20.json.gz":164191,"data/sky/h21.bin.gz":47841,"data/sky/h21.json.gz":163632,"data/sky/h22.bin.gz":48164,"data/sky/h22.json.gz":166732,"data/sky/h23.bin.gz":48172,"data/sky/h23.json.gz":163791,"data/sky/h24.bin.gz":48094,"data/sky/h24.json.gz":162272,"data/sky/h25.bin.gz":47888,"data/sky/h25.json.gz":165504,"data/sky/h26.bin.gz":48081,"data/sky/h26.json.gz":164969,"data/sky/h27.bin.gz":48110,"data/sky/h27.json.gz":168388,"data/sky/h28.bin.gz":47603,"data/sky/h28.json.gz":164820,"data/sky/h29.bin.gz":47395,"data/sky/h29.json.gz":165216,"data/sky/h3.bin.gz":47161,"data/sky/h3.idx.gz":16643,"data/sky/h3.json.gz":164221,"data/sky/h30.bin.gz":47554,"data/sky/h30.json.gz":163891,"data/sky/h31.bin.gz":47416,"data/sky/h31.json.gz":162756,"data/sky/h32.bin.gz":47605,"data/sky/h32.json.gz":161458,"data/sky/h4.bin.gz":47540,"data/sky/h4.json.gz":168227,"data/sky/h5.bin.gz":47568,"data/sky/h5.json.gz":163439,"data/sky/h6.bin.gz":47811,"data/sky/h6.json.gz":163209,"data/sky/h7.bin.gz":47761,"data/sky/h7.json.gz":161988,"data/sky/h8.bin.gz":47930,"data/sky/h8.json.gz":161069,"data/sky/h9.bin.gz":48088,"data/sky/h9.json.gz":166019,"data/sky/ism.png":654401,"data/sky/sources.json":1269,"data/solar/callisto.jpg":681760,"data/solar/ceres.jpg":497811,"data/solar/de440.bin":6620372,"data/solar/earthField.webp":6028558,"data/solar/earthJ.jpg":1262594,"data/solar/earthW.jpg":1428244,"data/solar/enceladus.jpg":948595,"data/solar/europa.jpg":471950,"data/solar/ganymede.jpg":573764,"data/solar/io.jpg":549862,"data/solar/jupiter.jpg":1712729,"data/solar/mars-dem.png":1641774,"data/solar/mercury.jpg":931698,"data/solar/moon-dem.png":2743073,"data/solar/moon.jpg":2407725,"data/solar/neptune.jpg":63640,"data/solar/pluto.jpg":381891,"data/solar/saturn.jpg":725188,"data/solar/titan.jpg":38082,"data/solar/uranus.jpg":11005,"data/solar/venus.jpg":45040}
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
