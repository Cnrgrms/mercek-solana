import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import vm from 'node:vm';

test('every client script parses',()=>{
  for(const file of readdirSync('public').filter(name=>name.endsWith('.js')&&name!=='sw.js'))
    assert.doesNotThrow(()=>new vm.Script(readFileSync('public/'+file,'utf8'),{filename:file}),file);
});
test('wallet diagnostics show browser state only and warn when framed',()=>{
  const source=readFileSync('public/solana-lab.js','utf8');
  assert.match(source,/function walletDiagnostics\(/);
  assert.match(source,/window\.isSecureContext/);
  assert.match(source,/window\.self!==window\.top/);
  assert.match(source,/\$\{walletDiagnostics\(choices,!!phantom\)\}`;/);
  const block=source.slice(source.indexOf('function walletDiagnostics('),source.indexOf('function walletConnectionControls'));
  assert.equal(/privateKey|secretKey|mnemonic|seed/i.test(block.replace(/Özel anahtar|private key|recovery/gi,'')),false);
});

test('the token report has Overview, Market, Security, On-chain and Actions tabs that keep "All" as the default',()=>{
  const source=readFileSync('public/solana-lab.js','utf8');
  assert.match(source,/const reportTabs=\[\['all',null\],\['overview'/);
  for(const id of ['market','security','onchain','actions'])assert.match(source,new RegExp("\\['"+id+"',\\["));
  assert.match(source,/repaintReport=function\(\)\{repaintBeforeTabs\.apply\(this,arguments\);applyReportTabs\(\);\}/);
  assert.match(readFileSync('public/solana-lab.css','utf8'),/@media print\{\.lab-tabs\{display:none!important;\}\.lab-report section\[hidden\]\{display:block!important;\}\}/);
});

test('Solana Lab opens in live mode unless a demo link asks for the demo',()=>{
  assert.match(readFileSync('public/solana-lab.js','utf8'),/state\.demo=routes\.get\('mode'\)==='demo';/);
});
