import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {networkHealth,healthConfig} from '../worker/health.mjs';

const req=(method='GET',ip='1.1.1.1')=>new Request('https://x.test/api/network/health',{method,headers:{'CF-Connecting-IP':ip}});
const rpc=slot=>async()=>new Response(JSON.stringify({jsonrpc:'2.0',id:1,result:slot}));
const SECRET='https://rpc.example.test/?api-key=SUPERSECRET123';

test('health reports up networks and never leaks secrets',async()=>{
  const res=await networkHealth(req(),{SOLANA_MAINNET_RPC_URL:SECRET,JUPITER_API_KEY:'KEYVALUE9'},rpc(42),1);
  const text=await res.text();const body=JSON.parse(text);
  assert.equal(res.status,200);assert.equal(body.status,'ok');
  assert.equal(body.config.mainnetRpc,'configured');assert.equal(body.config.jupiter,'configured');
  assert.equal(body.networks.find(n=>n.network==='mainnet').slot,42);
  for(const leak of ['SUPERSECRET123','KEYVALUE9','rpc.example.test','api-key'])assert.equal(text.includes(leak),false,leak);
});
test('health marks a failing provider down without fake data',async()=>{
  const res=await networkHealth(req('GET','2.2.2.2'),{},async()=>{throw new Error('boom '+SECRET)},1);
  const text=await res.text();const body=JSON.parse(text);
  assert.equal(res.status,503);assert.equal(body.status,'down');
  assert.ok(body.networks.every(n=>n.state==='down'&&n.slot===undefined));
  assert.equal(text.includes('SUPERSECRET123'),false);assert.equal(text.includes('boom'),false);
});
test('health reports missing configuration explicitly',()=>{
  assert.deepEqual(healthConfig({}),{mainnetRpc:'missing',devnetRpc:'missing',jupiter:'missing',ai:'missing'});
});
test('health allows only GET and rate-limits repeated callers',async()=>{
  assert.equal((await networkHealth(req('POST','3.3.3.3'),{},rpc(1),1)).status,405);
  let last;for(let i=0;i<11;i++)last=await networkHealth(req('GET','4.4.4.4'),{},rpc(1),1000+i);
  assert.equal(last.status,429);assert.equal(last.headers.get('Retry-After'),'60');
});
test('built worker routes the health endpoint and sets a CSP without wildcards or eval',()=>{
  const build=readFileSync('scripts/build.mjs','utf8');
  assert.match(build,/\/api\/network\/health/);
  const csp=build.match(/"Content-Security-Policy":"([^"]+)"/)[1].replaceAll('\\','');
  assert.match(csp,/frame-ancestors 'none'/);assert.match(csp,/object-src 'none'/);
  assert.equal(/unsafe-eval|\s\*[;\s]/.test(csp),false);
});
test('.env.example holds names only and is not ignored',()=>{
  const env=readFileSync('.env.example','utf8').split('\n').filter(l=>l&&!l.startsWith('#'));
  assert.ok(env.length>=5);for(const line of env)assert.match(line,/^[A-Z0-9_]+=$/);
  assert.match(readFileSync('.gitignore','utf8'),/^!\.env\.example$/m);
});
