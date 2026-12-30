
/* 1. Misi yang sedang aktif selalu menang atas tombol lain (angkot, kelola TPS, sapa warga) */
(function(){"use strict";var q0=pick8;
function buang(){var q=Q[S.q];if(!q||q.ty!="bin")return;var v=bonus(15000);S.cash+=v;tpsAdd(.1);toast(t16("🗑️ Sampah dibuang! +","🗑️ Trash thrown away! +")+rp(v));next();try{simpan()}catch(e){}}
pick8=function(){try{if(S.on&&!(S.sl||S.dr||S.talk||S.pause||S.cb||S.fi)){var q=Q[S.q],p=pl.position;
  if(q&&q.ty=="bin"&&Math.hypot(p.x-TPS.x,p.z-TPS.z)<5.5)return{t:t16("🗑️ Buang sampah (E)","🗑️ Throw trash away (E)"),f:buang};
  if(q&&q.ty=="collect"&&S.pk&&!S.nt&&S.pk.item==q.item){var k=S.pk;return{t:"Ambil "+EM[k.item]+" (E)",f:function(){if(!k.d)grab(k)}}}}}catch(e){errOnce("misi317",e)}
 return q0.apply(this,arguments)}})();
/* 2. Mang Ujang mendorong gerobak: berdiri di ujung gagang, badan condong, langkah pendek mengikuti laju gerobak */
(function(){"use strict";var X=2.915,LEAN=.15,s0=sy10;
sy10=function(dt,ts){var r=s0.apply(this,arguments);try{var g=SY10.g,m=g&&g.userData.man;if(!m)return r;
 if(!m.__d317){m.__d317=1;m.rotation.order="YXZ";m.position.x=X;g.children.forEach(function(c){if(c.isSprite&&Math.abs(c.position.x-2.3)<.01&&c.position.y<2.8)c.position.x=X})}
 for(var i=0;i<GPR19.length;i++){var e=GPR19[i];if(e.cart&&e.p===m&&e.lean!==LEAN){e.lean=LEAN;e.T=[new THREE.Vector3(-.5,1.133,.549),new THREE.Vector3(.5,1.133,.549)]}}
 m.rotation.y=-Math.PI/2;m.rotation.x=LEAN;var k=Math.min(1,SY10.spd/.6),f=SY10.s*5.4,a=Math.sin(f)*.5*k;
 m.legL.rotation.x=a-LEAN*.6;m.legR.rotation.x=-a-LEAN*.6;m.position.y=Math.abs(Math.cos(f))*.03*k;
 g.position.y=0;
 for(i=0;i<GPR19.length;i++)if(GPR19[i].p===m)gpApply19(GPR19[i])}catch(e){errOnce("dorong317",e)}return r}})();
