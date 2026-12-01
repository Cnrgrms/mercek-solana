/* Secret-free service diagnostics. Never returns key values, RPC URLs or stack traces. */
const healthLimits=new Map();
const hasValue=value=>typeof value==='string'&&value.trim().length>0;
const OFFICIAL={mainnet:'https://api.mainnet.solana.com',devnet:'https://api.devnet.solana.com'};
export function healthConfig(env={}) {
  return {
    mainnetRpc:hasValue(env.SOLANA_MAINNET_RPC_URL)?'configured':'missing',
    devnetRpc:hasValue(env.SOLANA_DEVNET_RPC_URL)||hasValue(env.SOLANA_MAINNET_RPC_URL)?'configured':'missing',
    jupiter:hasValue(env.JUPITER_API_KEY)?'configured':'missing',
    ai:hasValue(env.MERCEK_AI_API_KEY)||hasValue(env.OPENAI_API_KEY)?'configured':'missing'
  };
}
function healthEndpoint(env,network) {
  const configured=network==='devnet'?env.SOLANA_DEVNET_RPC_URL:env.SOLANA_MAINNET_RPC_URL;
  if(hasValue(configured)){
    try{const url=new URL(configured);if(url.protocol==='https:')return {url:url.href,kind:'configured'};}catch{}
  }
  return {url:OFFICIAL[network],kind:'public-fallback'};
}
async function probe(env,network,fetcher) {
  const {url,kind}=healthEndpoint(env,network);
  const started=Date.now();
  try{
    const response=await fetcher(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method:'getSlot'}),signal:AbortSignal.timeout(4000)});
    if(!response.ok)return {network,state:'degraded',provider:kind,reason:'http_'+response.status,latencyMs:Date.now()-started};
    const body=await response.json();
    if(!Number.isInteger(body?.result))return {network,state:'degraded',provider:kind,reason:'invalid_response',latencyMs:Date.now()-started};
    return {network,state:'up',provider:kind,slot:body.result,latencyMs:Date.now()-started};
  }catch(error){
    return {network,state:'down',provider:kind,reason:error?.name==='TimeoutError'?'timeout':'unreachable',latencyMs:Date.now()-started};
  }
}
export async function networkHealth(request,env={},fetcher=fetch,now=Date.now()) {
  const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'};
  if(request.method!=='GET')return new Response(JSON.stringify({error:'method_not_allowed'}),{status:405,headers:{...headers,Allow:'GET'}});
  const ip=request.headers.get('CF-Connecting-IP')||'local';
  const bucket=(healthLimits.get(ip)??[]).filter(time=>now-time<60000);
  if(bucket.length>=10)return new Response(JSON.stringify({error:'rate_limit'}),{status:429,headers:{...headers,'Retry-After':'60'}});
  bucket.push(now);healthLimits.set(ip,bucket);
  if(healthLimits.size>500)for(const [key,list] of healthLimits)if(!list.some(time=>now-time<60000))healthLimits.delete(key);
  const networks=await Promise.all([probe(env,'mainnet',fetcher),probe(env,'devnet',fetcher)]);
  const status=networks.every(item=>item.state==='up')?'ok':networks.some(item=>item.state==='up')?'degraded':'down';
  return new Response(JSON.stringify({status,checkedAt:new Date(now).toISOString(),networks,config:healthConfig(env)}),{status:status==='down'?503:200,headers});
}
