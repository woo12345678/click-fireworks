const assert=require('node:assert/strict'),fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8'),css=fs.readFileSync(path.join(root,'styles.css'),'utf8'),app=fs.readFileSync(path.join(root,'app.js'),'utf8');
['skyCanvas','soundButton','finaleButton','comboValue','burstCount','finaleFill','patternControls','colorControls'].forEach(id=>assert(html.includes(`id="${id}"`),`${id}가 필요합니다.`));
['bloom','ring','willow','heart'].forEach(pattern=>assert(html.includes(`data-pattern="${pattern}"`),`${pattern} 패턴이 필요합니다.`));
assert((html.match(/data-color=/g)||[]).length>=6,'최소 6개 폭죽 색상이 필요합니다.');
assert(/pointerdown/.test(app)&&/pointermove/.test(app),'터치와 드래그 발사가 필요합니다.');
assert(/navigator\.vibrate/.test(app),'Android 폭발 진동이 필요합니다.');
assert(/prefers-reduced-motion/.test(css));assert(/touch-action:none/.test(css));assert(html.includes('rel="icon"'));
console.log('PASS: fireworks canvas, sound, finale, patterns, palette and mobile gestures');
