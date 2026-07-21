const assert=require('node:assert/strict');
const A=require('../audio-engine.js');
const small=A.burstProfile(.4,1),finale=A.burstProfile(1,8);
assert(finale.boomGain>small.boomGain);
assert(finale.snapHz>=650&&finale.snapHz<=1800,'휴대폰용 폭발 스냅은 중역대여야 합니다.');
assert(finale.crackleCount>small.crackleCount);
assert(A.launchProfile().whistleStart>A.launchProfile().whistleEnd,'발사 휘슬은 위로 날며 피치가 변해야 합니다.');
console.log('PASS: launch whistle, boom, phone snap and finale crackles');
