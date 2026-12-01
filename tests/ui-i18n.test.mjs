import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const load=(file,name)=>{
  const sandbox={};
  vm.runInNewContext(readFileSync('public/'+file,'utf8'),sandbox);
  return sandbox[name];
};
const tour=load('tour-i18n.js','MercekTourI18n');
const jury=load('jury-i18n.js','MercekJuryI18n');
const education=load('education-i18n.js','MercekEducationI18n');
const languages=['tr','en','de','ru','es','it'];
const foreign=languages.slice(1);

// Letters that exist only in Turkish, plus common Turkish words that would show a missed translation.
const turkishLetters=/[ğĞşŞıİ]/;
const turkishWords=/\b(veri|kaynak|için|değer|piyasa|fiyat|hacim|örnek|karne|bakiye|cüzdan|likidite|varlık|nasıl|adım|öğren\w*|keşfet|takip|jüri|önizleme\w*)\b/i;
const placeholders=text=>[...text.matchAll(/\{(\w+)\}/g)].map(match=>match[1]).sort();

function strings(value,path=''){
  if(typeof value==='string')return [[path,value]];
  if(Array.isArray(value))return value.flatMap((item,index)=>strings(item,path+'['+index+']'));
  return Object.entries(value).flatMap(([key,item])=>strings(item,path?path+'.'+key:key));
}
function shape(value){
  if(typeof value==='string')return 's';
  if(Array.isArray(value))return value.map(shape);
  return Object.fromEntries(Object.entries(value).map(([key,item])=>[key,shape(item)]));
}

for(const [name,pack] of [['tour',tour],['jury',jury],['education',education]]){
  test(`${name} texts exist in all six languages with the Turkish structure`,()=>{
    assert.deepEqual(Object.keys(pack).sort(),[...languages].sort());
    const reference=strings(pack.tr);
    for(const language of foreign){
      assert.deepEqual(shape(pack[language]),shape(pack.tr),language+' differs in structure');
      const table=new Map(strings(pack[language]));
      for(const [path,turkish] of reference){
        const text=table.get(path);
        assert.ok(text.trim().length>0,language+' '+path+' is empty');
        assert.deepEqual(placeholders(text),placeholders(turkish),language+' '+path+' placeholders');
      }
    }
  });

  for(const language of foreign){
    test(`${name} ${language} contains no Turkish text`,()=>{
      const leaks=strings(pack[language]).filter(([,text])=>turkishLetters.test(text)||(language!=='it'&&turkishWords.test(text)||language==='it'&&/\b(örnek|karne|nasıl)\b/i.test(text)));
      assert.deepEqual(leaks,[]);
    });
  }
}

test('non-Turkish tour, jury and education texts are real translations',()=>{
  const skip=new Set(['locale','pct','metadataRow','chainSource','solLabel']);
  for(const [name,pack] of [['tour',tour],['jury',jury],['education',education]]){
    const turkish=new Map(strings(pack.tr));
    for(const language of foreign){
      for(const [path,text] of strings(pack[language])){
        const key=path.split('.').at(-1);
        if(skip.has(key)||text.length<14)continue;
        assert.notEqual(text,turkish.get(path),`${name} ${language} ${path} copies the Turkish text`);
      }
    }
  }
  for(const [path,text] of strings(tour.ru))if(path.includes('steps')&&text!=='Solana Lab')assert.match(text,/[А-Яа-я]/,path);
  for(const [path,text] of strings(education.ru.hub))assert.match(text,/[А-Яа-я]|^$/,path);
});

test('every language has the 29 guided-tour steps and matching targets in solana-lab.js',()=>{
  const source=readFileSync('public/solana-lab.js','utf8');
  const block=source.slice(source.indexOf('const guideSteps=['),source.indexOf('const tourPack='));
  const targets=[...block.matchAll(/^\s+\['([\w-]+)','/gm)];
  assert.equal(targets.length,29);
  for(const language of languages){
    assert.equal(tour[language].steps.length,29,language);
    for(const step of tour[language].steps){
      assert.equal(step.length,2);
      assert.ok(step.every(text=>text.length>=6),language+' '+step[0]);
    }
    assert.deepEqual(placeholders(tour[language].coach.progress),['n','total'],language);
    for(const key of ['close','back','next','done'])assert.ok(tour[language].coach[key],language+' '+key);
  }
  assert.equal(tour.tr.steps[0][0],'Keşfet ile başla');
  assert.equal(tour.en.steps[28][0],'You’re ready');
});

test('the client code no longer carries hard-coded Turkish sentences',()=>{
  const labSource=readFileSync('public/solana-lab.js','utf8');
  const code=labSource.slice(labSource.indexOf('const guideSteps=['));
  assert.equal(/Nasıl kullanılır|Hackathon önizlemesini|Birlikte keşfedelim|Şimdilik kapat|Devam et/.test(code),false);
  for(const file of ['public/jury-preview.js','public/education.js'])assert.equal(/[ğĞşŞ]/.test(readFileSync(file,'utf8').replace(/tr: 'Öğrenme Merkezi'/,'')),false,file);
  assert.match(labSource,/tourPack\(\)\.how/);
  assert.match(labSource,/tourPack\(\)\.preview/);
  assert.match(labSource,/meta\[name="description"\]/);
});

test('new translation files are loaded before their users and cached by the service worker',()=>{
  const html=readFileSync('public/index.html','utf8');
  const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(match=>match[1]);
  const before=(a,b)=>assert.ok(scripts.indexOf(a)>=0&&scripts.indexOf(a)<scripts.indexOf(b),a+' must load before '+b);
  before('/education-i18n.js','/education.js');
  before('/jury-i18n.js','/jury-preview.js');
  before('/tour-i18n.js','/solana-lab.js');
  const worker=readFileSync('public/sw.js','utf8');
  for(const file of ['/education-i18n.js','/jury-i18n.js','/tour-i18n.js'])assert.ok(worker.includes("'"+file+"'"),file);
  assert.match(worker,/mercek-jury-full-v17/);
});

test('the jury preview and the Learning Center follow the app language and keep Turkish as is',()=>{
  const preview=readFileSync('public/jury-preview.js','utf8');
  assert.match(preview,/MercekJuryI18n\[lang\]/);
  assert.equal(preview.includes('tr-TR'),false);
  assert.equal(jury.tr.noticeTitle,'Jüri önizlemesi · Örnek veri.');
  assert.equal(education.tr.hub.h1,'Kriptoyu adım adım öğren.');
  assert.equal(education.en.hub.h1,'Learn crypto step by step.');
  assert.match(readFileSync('public/education.js','utf8'),/MercekEducationI18n\[lang\]/);
});

test('the about dialog is filled in the active language instead of keeping its static Turkish HTML',()=>{
  const app=readFileSync('public/app.js','utf8');
  assert.match(app,/function fillInfo\(\)/);
  assert.match(app,/document\.documentElement\.lang=lang;fillInfo\(\);/);
  assert.match(app,/function showInfo\(\)\{fillInfo\(\);/);
});

test('index.html carries no hard-coded Turkish and the open tour follows language changes',()=>{
  const html=readFileSync('public/index.html','utf8');
  assert.equal(/[ğĞşŞıİ]/.test(html),false);
  assert.match(html,/<dialog id="info"><\/dialog>/);
  const lab=readFileSync('public/solana-lab.js','utf8');
  assert.match(lab,/tourLanguage!==lang/);
  assert.match(lab,/if\(changed&&state\.tour>=0\)showGuide\(\)/);
});

test('a language change hides a toast that was written in the previous language',()=>{
  assert.match(readFileSync('public/app.js','utf8'),/l\.onchange=e=>\{lang=e\.target\.value;safeSet\('mercek-lang',lang\);clearTimeout\(toastTimer\);\$\('#toast'\)\.hidden=true;\$\('#toast'\)\.textContent='';render\(\)\}/);
});
