const shell=["index.html","game-99c4e59680f7e9.js","manifest.webmanifest","icon-192.png","icon-180.png","icon-512.png"],version="99c4e59680f7e9",models=["cars/0-cbf54c7ed0d4ca.bin","cars/1-7cbaf660a601f6.bin","cars/2-0c48bc8c3c627b.bin","cars/3-4ea81eab30633a.bin","cars/4-7153dd04a4b7d0.bin","cars/5-7594544c5b56e0.bin","cars/6-6e7f3ef3611016.bin","cars/7-0489731e81d685.bin","cars/8-7f4062ff32eb1f.bin","cars/9-252ae4e610bb93.bin","cars/10-8f51edbf5e7a97.bin","cars/11-59170a5fc4b0f8.bin","cars/12-c2f166105afb7d.bin","cars/13-746fe4b9ffac41.bin","cars/14-c254b7e14ae1bc.bin","cars/15-2359c65f734a51.bin","cars/16-178770589ff5bd.bin","cars/17-26d6dc094ca913.bin","cars/18-1afa6a9bd57622.bin","cars/19-481369f3056f80.bin","cars/20-81f6797e1c1525.bin","cars/21-fa620a0151884a.bin","cars/22-fcdbe4b136cada.bin","cars/23-3632c85960759c.bin","cars/24-5795eaead6044c.bin","cars/25-d7f717e6796eaa.bin","cars/26-b31a585f83951b.bin","cars/27-e070fc1322ab1f.bin","cars/28-7700c7cfd016dd.bin","cars/29-0a385270804464.bin","cars/30-7d31ad3acb54ff.bin","cars/31-f06b2d4cf12131.bin","cars/32-597fc6ec2fa889.bin","cars/33-5a63ae785810fc.bin","cars/34-fabf87b54e0165.bin","cars/35-10b93c7d1985c0.bin","cars/36-428e21a3dda7e5.bin","cars/37-62e80627b6c72d.bin","cars/38-4c6146c5edea4f.bin","cars/39-50486424c092e8.bin","cars/40-a542d5009cd4ad.bin","cars/41-8d5bebb880e095.bin","cars/42-92567f46bdd8de.bin","cars/43-caec7c990f39cb.bin","cars/44-829daed81c6fe3.bin","cars/45-13a65068f4c103.bin","cars/46-dbe7fe335da480.bin","cars/47-d548646dc232e0.bin","cars/48-e59c748a68635d.bin","cars/49-17fa19eac4357c.bin","cars/50-323bb948ca4e12.bin","cars/51-214ca6b8254fc3.bin","cars/52-939204558af286.bin","cars/53-17003acf3d5268.bin","cars/54-2580371dbb73e8.bin","cars/55-2847f208c897e3.bin","cars/56-68efbb4f46e1d1.bin","cars/57-7ede3a00c7f0b5.bin","cars/58-f10817760871a5.bin","cars/59-d07ece7d626004.bin","cars/60-b2406dd9c9b2eb.bin","cars/61-2578322fa69bbd.bin","cars/62-2544531baf6c1d.bin","cars/63-818b4b657c9376.bin","cars/64-d51501fa732282.bin","cars/65-635099215d6a5e.bin","cars/66-8cccab56b4a1a6.bin","cars/67-55d476047886a2.bin","cars/68-5df73bce52452c.bin","cars/69-ebbc0f138c87d7.bin","cars/70-f6462a9852b5ae.bin","cars/71-04ca72527af6d1.bin"]
const root=self.registration.scope
const prefix='overdrive-'+new URL(root).pathname+'-'
const store=prefix+version
const url=file=>new URL(file,root).href
const files=new Set([...shell,...models].map(url))
const pending=new Map()
async function get(cache,key){
 const old=await cache.match(key)
 if(old)return old
 if(!pending.has(key)){
   pending.set(key,(async()=>{
     const response=await fetch(key,{cache:'no-cache'})
     if(!response.ok)throw Error('Download failed')
     await cache.put(key,response)
   })().finally(()=>pending.delete(key)))
 }
 await pending.get(key)
 return cache.match(key)
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(store)
 await Promise.all(shell.map(file=>get(cache,url(file))))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const cache=await caches.open(store),wanted=new Set(models.map(url))
 let updated=false
 for(const name of await caches.keys()){
   if(!name.startsWith(prefix)||name===store)continue
   updated=true
   const old=await caches.open(name)
   for(const req of await old.keys()){
     if(!wanted.has(req.url)||await cache.match(req.url))continue
     const res=await old.match(req)
     if(res)await cache.put(req.url,res)
   }
   await caches.delete(name)
 }
 await self.clients.claim()
 if(updated)for(const client of await self.clients.matchAll({type:'window'}))client.navigate(client.url).catch(()=>{})
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(root))return
 const key=u.pathname===new URL(root).pathname?url('index.html'):u.origin+u.pathname
 if(files.has(key))e.respondWith(caches.open(store).then(c=>get(c,key)).catch(()=>fetch(e.request)))
})
self.addEventListener('message',e=>{
 if(e.data!=='save')return
 e.waitUntil((async()=>{
   const cache=await caches.open(store)
   const cached=new Set((await cache.keys()).map(r=>r.url))
   const queue=models.map(url).filter(k=>!cached.has(k))
   let count=models.length-queue.length
   const send=n=>e.source?.postMessage({percent:n})
   const progress=()=>send(Math.floor(100*count/models.length))
   let failed=false
   progress()
   async function lane(){
     while(queue.length){
       try{await get(cache,queue.shift());count++;progress()}
       catch{failed=true}
     }
   }
   await Promise.all([lane(),lane(),lane()])
   if(failed)send(-1)
 })())
})
