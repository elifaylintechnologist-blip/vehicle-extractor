const cors={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST, OPTIONS","Access-Control-Allow-Headers":"Content-Type"};
export default {async fetch(request){
 if(request.method==="OPTIONS")return new Response(null,{headers:cors});
 const u=new URL(request.url);if(u.pathname!=="/extract")return new Response("Yokohama extractor worker",{headers:cors});
 if(request.method!=="POST")return new Response(JSON.stringify({error:"Use POST"}),{status:405,headers:{...cors,"Content-Type":"application/json"}});
 try{
  const {url}=await request.json();const target=new URL(url);
  if(!["http:","https:"].includes(target.protocol))throw new Error("Only http/https URLs are allowed");
  const res=await fetch(target.href,{headers:{"User-Agent":"Mozilla/5.0 (compatible; YokohamaListingExtractor/1.0)","Accept":"text/html,application/xhtml+xml"}});
  if(!res.ok)throw new Error(`Source website returned HTTP ${res.status}`);
  const html=await res.text();const clean=s=>(s||"").replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&nbsp;/g," ").replace(/\s+/g," ").trim();
  const meta=(property)=>{const re=new RegExp(`<meta[^>]+(?:property|name)=["']${property}["'][^>]+content=["']([^"']+)["']|<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${property}["']`,"i");const m=html.match(re);return m?.[1]||m?.[2]||""};
  const specs={model:clean(meta("og:title"))||clean((html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)||[])[1]),year:"",mileage:"",transmission:"",engine:"",fuel:"",drive:"",steering:"",color:"",doors:"",seats:""};
  const photos=[...html.matchAll(/<img[^>]+(?:src|data-src)=["']([^"']+)["']/gi)].map(m=>{try{return new URL(m[1],target).href}catch{return null}}).filter(x=>x&&/^https?:/.test(x));
  const og=meta("og:image");if(og){try{photos.unshift(new URL(og,target).href)}catch{}}
  const unique=[...new Set(photos)].filter(x=>!/(logo|icon|avatar|sprite)/i.test(x)).slice(0,80);
  const textBody=clean(html);
  const patterns={year:/\b(19|20)\d{2}\b/,mileage:/\b\d[\d,]*\s?km\b/i,engine:/\b\d[\d,]*\s?cc\b/i};
  for(const [k,re] of Object.entries(patterns)){const m=textBody.match(re);if(m)specs[k]=m[0]}
  if(/\bautomatic\b|\bAT\b/i.test(textBody))specs.transmission="Automatic (AT)";
  else if(/\bmanual\b|\bMT\b/i.test(textBody))specs.transmission="Manual (MT)";
  if(/\bdiesel\b/i.test(textBody))specs.fuel="Diesel";else if(/\bpetrol\b|\bgasoline\b/i.test(textBody))specs.fuel="Petrol";
  if(/\b4WD\b|\b4x4\b/i.test(textBody))specs.drive="4WD";else if(/\b2WD\b|\bFF\b|\bFR\b/i.test(textBody))specs.drive="2WD";
  return new Response(JSON.stringify({specs,photos:unique,features:[],price:"",note:"Basic HTML extraction only; verify results."}),{headers:{...cors,"Content-Type":"application/json"}});
 }catch(e){return new Response(JSON.stringify({error:e.message}),{status:400,headers:{...cors,"Content-Type":"application/json"}})}
}};