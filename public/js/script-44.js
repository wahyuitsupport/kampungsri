
/* V315: peta dipotret langsung dari atas kampung di dalam game, jadi selalu sesuai bangunan terbaru tanpa file foto */
var FOTO15=(function(){"use strict";
var A={n:0,sig:"",ms:0},X0=-116,Z0=-284,W=322,H=474,K=(typeof MOB!="undefined"&&MOB)?3:4,NX=2,NZ=3,cv=null,kc=null,rt=null,i=-1,px=null,tc=null;
function sig(){var o=[];try{o.push(JSON.stringify(rsS19().L.map(function(l){return[l.x,l.z,l.lv,l.st,l.t]})))}catch(e){}try{o.push(RS7.trees.length)}catch(e){}try{o.push(hlv12(),tpsLv10())}catch(e){}try{o.push(JSON.stringify((V306.d().rw||{}).L||[]).length)}catch(e){}try{o.push(JSON.stringify(rsS19().rd||rsS19().j||[]).length)}catch(e){}return o.join("|")}
function punya(g){var y=false;g.traverse(function(o){if(o.isSprite)y=true});return y}
function jepret(k){var tw=W/NX,th=H/NZ,ix=k%NX,iz=k/NX|0,pw=tw*K,ph=th*K,q=1.5,hid=[],i,sv={hi:hemi.intensity,hc:hemi.color.getHex(),hg:hemi.groundColor.getHex(),si:sun.intensity,sc:sun.color.getHex(),sp:sun.position.clone(),m:sun.shadow.matrix.clone(),au:R.shadowMap.autoUpdate,nu:R.shadowMap.needsUpdate,fn:sc.fog&&sc.fog.near,ff:sc.fog&&sc.fog.far};
 if(!rt){rt=new THREE.WebGLRenderTarget(Math.round(pw*q),Math.round(ph*q));px=new Uint8Array(rt.width*rt.height*4);tc=document.createElement("canvas");tc.width=rt.width;tc.height=rt.height}
 if(!kc){kc=new THREE.OrthographicCamera(-tw/2,tw/2,th/2,-th/2,1,420);kc.up.set(0,0,-1)}kc.position.set(X0+tw*(ix+.5),260,Z0+th*(iz+.5));kc.lookAt(kc.position.x,0,kc.position.z);kc.updateMatrixWorld(true);
 var L=(window.LST307||[]).map(function(v){return v.g});sc.children.forEach(function(g){if(!g.visible)return;if(g===pl||g.legL||g.armL||g.wh||L.indexOf(g)>=0||g===SKY10.g||g.position.z<-95&&g.children.length<9&&punya(g)){hid.push(g)}});sc.traverse(function(o){if(o.visible&&(o.isSprite||o.isPoints||o.isLine||o.isMesh&&o.material&&o.material.blending===THREE.AdditiveBlending))hid.push(o)});hid.forEach(function(o){o.visible=false});
 try{hemi.intensity=.78;hemi.color.setHex(0xffffff);hemi.groundColor.setHex(0xb8c0a0);sun.intensity=.72;sun.color.setHex(0xfff3dc);sun.position.set(sun.target.position.x+30,60,sun.target.position.z+24);sun.shadow.matrix.set(0,0,0,2,0,0,0,2,0,0,0,2,0,0,0,1);R.shadowMap.autoUpdate=false;R.shadowMap.needsUpdate=false;if(sc.fog){sc.fog.near=1e5;sc.fog.far=2e5}
  R.setRenderTarget(rt);R.setClearColor&&0;R.clear();R.render(sc,kc);R.readRenderTargetPixels(rt,0,0,rt.width,rt.height,px)}
 finally{R.setRenderTarget(null);hemi.intensity=sv.hi;hemi.color.setHex(sv.hc);hemi.groundColor.setHex(sv.hg);sun.intensity=sv.si;sun.color.setHex(sv.sc);sun.position.copy(sv.sp);sun.shadow.matrix.copy(sv.m);R.shadowMap.autoUpdate=sv.au;R.shadowMap.needsUpdate=sv.nu;if(sc.fog){sc.fog.near=sv.fn;sc.fog.far=sv.ff}hid.forEach(function(o){o.visible=true})}
 var x=tc.getContext("2d"),D=x.createImageData(rt.width,rt.height),w4=rt.width*4;for(i=0;i<rt.height;i++)D.data.set(px.subarray((rt.height-1-i)*w4,(rt.height-i)*w4),i*w4);for(i=3;i<D.data.length;i+=4)D.data[i]=255;x.putImageData(D,0,0);
 if(!cv){cv=document.createElement("canvas");cv.width=W*K;cv.height=H*K}var y=cv.getContext("2d");y.imageSmoothingEnabled=true;y.imageSmoothingQuality="high";y.drawImage(tc,Math.round(ix*pw),Math.round(iz*ph),Math.ceil(pw),Math.ceil(ph))}
function rapikan(){if(rt)rt.dispose();rt=px=tc=null}
/* dipanggil layar muat: satu petak per frame. true = selesai */
A.langkah=function(){if(A.n||A.gagal)return true;var t=performance.now();if(!A.t0)A.t0=t;if(t-A.t0>4500)return true;try{if(i<0){i=0;A.sig=sig()}if(i<NX*NZ){jepret(i++);A.ms+=performance.now()-t;return false}PASANG15(cv);A.n=1;rapikan()}catch(e){A.gagal=1;errOnce("ft315",e)}return true};
A.ulang=function(){try{var s=sig();if(s===A.sig&&A.n)return;A.sig=s;for(var k=0;k<NX*NZ;k++)jepret(k);PASANG15(cv);rapikan();A.n++}catch(e){errOnce("fu315",e)}};
var q=fullMap16;fullMap16=function(){if(!A.gagal&&!document.body.classList.contains("bertamu"))A.ulang();return q.apply(this,arguments)};
A.cv=function(){return cv};A.jepret=jepret;return A})();
