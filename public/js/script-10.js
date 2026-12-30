
/* ===== V304: penumpang cegatan tidak lagi memicu galat; lampu angkot hanya menyala saat gelap ===== */
var FIX304=1;
(function(){
/* berhenti di luar halte (k=-1): hanya pemain yang turun; penumpang lain tetap duduk */
var q=paxArrive12;paxArrive12=function(a,k){if(SP12[k])return q.apply(this,arguments);var L=a.pax.filter(function(p){return !p.ply}),r;a.pax=a.pax.filter(function(p){return p.ply});try{r=q.call(this,a,k)}finally{L.forEach(function(p){if(!p.hail&&!SP12[p.dest])p.dest=0});a.pax=L.concat(a.pax)}return r};
/* sorot lampu selalu memakai bahan bersama yang mengikuti siang/malam (efek pudar dulu membuat salinan yang menyala terus) */
function sorot(g){var h=g&&g.hlq;if(h&&HLB12&&h.material!==HLB12)h.material=HLB12}
var u=upd;upd=function(){var r=u.apply(this,arguments);try{if(HLB12){semuaAk283().forEach(function(a){sorot(a.g)});DPA297.L.forEach(function(s){sorot(s.a.g)});VEH.forEach(function(v){sorot(v.g)});KV12.forEach(function(v){sorot(v.g)});MT12.forEach(function(v){sorot(v.g)});S.cr.forEach(function(c){sorot(c.g)})}}catch(e){errOnce("fix304",e)}return r};
})();

