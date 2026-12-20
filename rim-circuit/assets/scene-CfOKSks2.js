import{$ as e,$n as t,$t as n,A as r,An as i,At as a,B as o,Bn as s,Bt as c,C as l,Cn as u,Ct as d,D as f,Dn as p,Dt as m,E as h,En as g,Et as _,F as v,Fn as y,Ft as b,G as x,Gn as S,Gt as C,H as w,Hn as T,Ht as E,I as D,In as O,It as k,J as A,Jn as j,Jt as M,K as N,Kn as P,Kt as F,L as ee,Ln as te,Lt as ne,M as re,Mn as ie,Mt as ae,N as oe,Nn as I,Nt as se,O as ce,On as le,Ot as L,P as ue,Pn as de,Pt as fe,Q as pe,Qn as me,Qt as he,R as ge,Rn as _e,Rt as ve,S as ye,Sn as R,St as be,T as z,Tn as xe,Tt as B,U as Se,Un as V,Ut as H,V as Ce,Vn as we,Vt as Te,W as Ee,Wn as De,Wt as Oe,X as ke,Xn as Ae,Xt as je,Y as Me,Yn as Ne,Yt as Pe,Z as Fe,Zn as Ie,Zt as Le,_ as Re,_n as ze,_t as Be,a as U,an as Ve,at as He,b as Ue,bn as We,bt as Ge,c as Ke,cn as qe,ct as Je,d as Ye,dn as Xe,dt as W,en as Ze,er as Qe,et as $e,f as et,fn as tt,ft as nt,g as rt,gn as it,gt as at,h as ot,hn as st,ht as ct,i as lt,in as ut,it as dt,j as ft,jn as pt,jt as mt,k as ht,kn as gt,kt as _t,l as vt,ln as yt,lt as bt,m as xt,mn as St,mt as Ct,n as wt,nn as Tt,nr as Et,nt as Dt,o as Ot,on as kt,ot as At,p as jt,pn as Mt,pt as Nt,q as Pt,qn as Ft,qt as It,r as Lt,rn as Rt,rt as zt,s as Bt,sn as Vt,st as Ht,t as Ut,tn as Wt,tr as Gt,tt as Kt,u as qt,un as Jt,ut as Yt,v as Xt,vn as Zt,vt as Qt,w as $t,wn as en,wt as tn,x as nn,xn as rn,xt as an,y as on,yn as sn,yt as cn,z as ln,zn as un,zt as dn}from"./index-BAG906zK.js";import{a as fn,i as pn,n as mn,r as hn,t as gn}from"./athlete-models-Cb2Pjflm.js";function _n(){let e=[-1,1].map(e=>({side:e,x:0,z:0,lift:0,pitch:0,restX:0,restZ:0})),t=!1,n=-1,r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0;function d(d,f,p,m,h,g){let _=Math.sin(p),v=Math.cos(p);for(let t of e){let e=t.side*m,n=-t.side*.058;t.restX=d+e*v+n*_,t.restZ=f-e*_+n*v}if(!t||!h){for(let t of e)t.x=t.restX,t.z=t.restZ,t.lift=t.pitch=0;t=h,n=-1,l=d,u=f;return}if(g<=0)return;let y=(d-l)/g,b=(f-u)/g;l=d,u=f;let x=Math.max(.078,Math.min(.185,.32/Math.max(Math.hypot(y,b),.1)));if(n<0){let t=x*1.5,l=.065;for(let r=0;r<e.length;r++){let i=e[r],a=i.restX+y*t,c=i.restZ+b*t,u=Math.hypot(a-i.x,c-i.z),d=y*v-b*_,f=u+.009*Math.sign(d)*i.side;f>l&&(l=f,n=r,o=a,s=c)}if(n<0){for(let t of e)t.pitch=0;return}i=e[n].x,a=e[n].z,c=Math.min(.119,Math.max(.046,Math.hypot(o-i,s-a)*.25)),r=0}r=Math.min(1,r+g/x);let S=r*r*(3-2*r),C=e[n],w=(1.5-r)*x;o=C.restX+y*w,s=C.restZ+b*w,C.x=i+(o-i)*S,C.z=a+(s-a)*S,C.lift=4*r*(1-r)*c,r===1&&(n=-1)}return{feet:e,update(e,n,r,i,a,o){let s=a&&t?Math.max(1,Math.ceil(o*60-1e-6)):1,c=l,f=u;for(let t=1;t<=s;t++){let l=t/s;d(c+(e-c)*l,f+(n-f)*l,r,i,a,o/s)}}}}var vn=[0,-.06,.06,-.12,.12,-.17,.17],yn=[0,.07,.14,.21,.28],bn=[1,1.1,1.22];function xn(e){let t=[...document.querySelectorAll(`#actions button, #stick, .player-id, #scoreboard, .clock-box, #streak-chip, #shot-options button`)],n=[],r=!0,i=1/0,a=0,o=0,s=1,c=0,l=0,u=1,d=[];function f(a=!1){r=!1;let o=e.getBoundingClientRect();if(o.width&&o.height){n.length=0;for(let e of t){if(e.hidden)continue;let t=e.getBoundingClientRect();t.width>1&&t.height>1&&n.push({left:(t.left-o.left)/o.width,right:(t.right-o.left)/o.width,top:(t.top-o.top)/o.height,bottom:(t.bottom-o.top)/o.height})}a||(i=1/0)}}let p=()=>{r||(r=!0,requestAnimationFrame(()=>f(!1)))},m=new ResizeObserver(p);for(let n of[e,...t])m.observe(n);let h=new MutationObserver(p);h.observe(document.body,{attributes:!0,attributeFilter:[`data-handedness`,`data-screen`]});let g=document.getElementById(`stick`);return g&&h.observe(g,{attributes:!0,attributeFilter:[`data-floating`,`style`]}),requestAnimationFrame(()=>f(!1)),{apply(e,t,r,f,p,m,h,g,_){if(!_||m>1280||!n.length){e.view?.enabled&&e.clearViewOffset(),a=o=c=l=0,s=u=1,i=1/0;return}if(i+=g,i>=.12){i=0,e.updateMatrixWorld();let a=0;function o(t,n,i,o){if(r.set(t,n,i).applyMatrix4(e.matrixWorldInverse),r.z>=-.05)return;let s=.5-.5*r.x/(r.z*f),c=.5+.5*r.y/(r.z*p);if(s<-.06||s>1.06||c<-.08||c>1.08)return;let l=d[a]??(d[a]={});a++,Object.assign(l,{x:s,y:c,weight:o})}for(let e of t.players){let n=e.jump||0,r=e.stature||1,i=e.id===t.owner?4.5:e.id===t.controlled?3.5:1;o(e.x,n+.95*r,e.z,i),o(e.x,n+1.8*r,e.z,i)}o(t.ball.x,t.ball.y,t.ball.z,5);let s=t.possession===1?-12.4:12.4;s*t.ball.x>=-2.5&&o(s,3.15,0,4);let g=m/h;function _(e,t,r){let i=.19*(Math.abs(e)*g+t)+.7*(r-1)+.06*(Math.abs(e-c)+Math.abs(t-l)+Math.abs(r-u));for(let o=0;o<a;o++){let a=d[o],s=.5+(a.x-.5-e)/r,c=.5+(a.y-.5-t)/r,l=Math.max(0,(.025-s)*g,(s-.975)*g,.035-c,c-.965)*3;for(let e of n){let t=Math.min((s-e.left)*g,(e.right-s)*g,c-e.top,e.bottom-c);l=Math.max(l,t+.034)}i+=a.weight*l}return i}let v=_(0,0,1),y=0,b=0,x=1;if(v>.022)for(let e of bn)for(let t of yn)for(let n of vn){let r=_(n,t,e);r<v&&(v=r,y=n,b=t,x=e)}c=y,l=b,u=x}let v=-Math.expm1(-5*g);a+=(c-a)*v,o+=(l-o)*v,s+=(u-s)*v;let y=m*s,b=h*s,x=(m-y)*.5+m*a,S=(h-b)*.5+h*o;if(x||S||y!==m||b!==h){let t=e.view;t?.enabled&&t.fullWidth===m&&t.fullHeight===h&&t.width===y&&t.height===b&&t.offsetX===x&&t.offsetY===S||e.setViewOffset(m,h,x,S,y,b)}else e.view?.enabled&&e.clearViewOffset()},remeasure(e=!1){f(e)},dispose(){m.disconnect(),h.disconnect()}}}var Sn,Cn,wn,Tn,En,Dn,On,kn,An,jn=1e3,Mn=1001,Nn=1002,Pn=1003,Fn=1004,In=1005,Ln=1006,Rn=1007,zn=1008,Bn=1009,Vn=1010,Hn=1011,Un=1012,Wn=1013,Gn=1014,Kn=1015,qn=1016,Jn=1017,Yn=1018,Xn=1020,Zn=35902,Qn=35899,$n=1021,er=1022,tr=1023,nr=1026,rr=1027,ir=1028,ar=1029,or=1030,sr=1031,cr=1033,lr=33776,ur=33777,dr=33778,fr=33779,pr=35840,mr=35841,hr=35842,gr=35843,_r=36196,vr=37492,yr=37496,br=37488,xr=37489,Sr=37490,Cr=37491,wr=37808,Tr=37809,Er=37810,Dr=37811,Or=37812,kr=37813,Ar=37814,jr=37815,Mr=37816,Nr=37817,Pr=37818,Fr=37819,Ir=37820,Lr=37821,Rr=36492,zr=36494,Br=36495,Vr=36283,Hr=36284,Ur=36285,Wr=36286,Gr=2300,Kr=2301,qr=2302,Jr=2303,Yr=2400,Xr=2401,Zr=2402,Qr=3200,$r=3201,ei=`srgb`,ti=`srgb-linear`,ni=`linear`,ri=`srgb`,ii=7680,ai=35044,oi=35048,si=2e3;function ci(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var li={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function ui(e,t){return new li[e](t)}function di(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function fi(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function pi(){let e=fi(`canvas`);return e.style.display=`block`,e}var mi={};function hi(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function gi(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function G(...e){e=gi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function K(...e){e=gi(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function _i(...e){let t=e.join(` `);t in mi||(mi[t]=!0,G(...e))}function vi(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var yi={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},bi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},xi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Si=1234567,Ci=Math.PI/180,wi=180/Math.PI;function Ti(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(xi[e&255]+xi[e>>8&255]+xi[e>>16&255]+xi[e>>24&255]+`-`+xi[t&255]+xi[t>>8&255]+`-`+xi[t>>16&15|64]+xi[t>>24&255]+`-`+xi[n&63|128]+xi[n>>8&255]+`-`+xi[n>>16&255]+xi[n>>24&255]+xi[r&255]+xi[r>>8&255]+xi[r>>16&255]+xi[r>>24&255]).toLowerCase()}function Ei(e,t,n){return Math.max(t,Math.min(n,e))}function Di(e,t){return(e%t+t)%t}function Oi(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function ki(e,t,n){return e===t?0:(n-e)/(t-e)}function Ai(e,t,n){return(1-n)*e+n*t}function ji(e,t,n,r){return Ai(e,t,1-Math.exp(-n*r))}function Mi(e,t=1){return t-Math.abs(Di(e,t*2)-t)}function Ni(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function Pi(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Fi(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Ii(e,t){return e+Math.random()*(t-e)}function Li(e){return e*(.5-Math.random())}function Ri(e){e!==void 0&&(Si=e);let t=Si+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zi(e){return e*Ci}function Bi(e){return e*wi}function Vi(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Hi(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ui(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Wi(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:G(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Gi(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function Ki(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var q={DEG2RAD:Ci,RAD2DEG:wi,generateUUID:Ti,clamp:Ei,euclideanModulo:Di,mapLinear:Oi,inverseLerp:ki,lerp:Ai,damp:ji,pingpong:Mi,smoothstep:Ni,smootherstep:Pi,randInt:Fi,randFloat:Ii,randFloatSpread:Li,seededRandom:Ri,degToRad:zi,radToDeg:Bi,isPowerOfTwo:Vi,ceilPowerOfTwo:Hi,floorPowerOfTwo:Ui,setQuaternionFromProperEuler:Wi,normalize:Ki,denormalize:Gi};On=Symbol.iterator;var J=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ei(this.x,e.x,t.x),this.y=Ei(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ei(this.x,e,t),this.y=Ei(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ei(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ei(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[On](){yield this.x,yield this.y}};Sn=J,Sn.prototype.isVector2=!0;var qi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:G(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ei(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};kn=Symbol.iterator;var Y=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ei(this.x,e.x,t.x),this.y=Ei(this.y,e.y,t.y),this.z=Ei(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ei(this.x,e,t),this.y=Ei(this.y,e,t),this.z=Ei(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ei(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ji.copy(this).projectOnVector(e),this.sub(Ji)}reflect(e){return this.sub(Ji.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ei(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[kn](){yield this.x,yield this.y,yield this.z}};Cn=Y,Cn.prototype.isVector3=!0;var Ji=new Y,Yi=new qi,Xi=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return _i(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Zi.makeScale(e,t)),this}rotate(e){return _i(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Zi.makeRotation(-e)),this}translate(e,t){return _i(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Zi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wn=Xi,wn.prototype.isMatrix3=!0;var Zi=new Xi,Qi=new Xi().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$i=new Xi().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ea(){let e={enabled:!0,workingColorSpace:ti,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=na(e.r),e.g=na(e.g),e.b=na(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ra(e.r),e.g=ra(e.g),e.b=ra(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ni:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return _i(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return _i(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ti]:{primaries:t,whitePoint:r,transfer:ni,toXYZ:Qi,fromXYZ:$i,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ei},outputColorSpaceConfig:{drawingBufferColorSpace:ei}},[ei]:{primaries:t,whitePoint:r,transfer:ri,toXYZ:Qi,fromXYZ:$i,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ei}}}),e}var ta=ea();function na(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ra(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ia,aa=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ia===void 0&&(ia=fi(`canvas`)),ia.width=e.width,ia.height=e.height;let t=ia.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ia}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=fi(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=na(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(na(t[e]/255)*255):t[e]=na(t[e]);return{data:t,width:e.width,height:e.height}}return G(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},oa=0,sa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:oa++}),this.uuid=Ti(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ca(r[t].image)):e.push(ca(r[t]))}else e=ca(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ca(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?aa.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(G(`Texture: Unable to serialize Texture.`),{})}var la=0,ua=new Y,da=class e extends bi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=Mn,i=Mn,a=Ln,o=zn,s=tr,c=Bn,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:la++}),this.uuid=Ti(),this.name=``,this.source=new sa(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xi,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(ua).x}get height(){return this.source.getSize(ua).y}get depth(){return this.source.getSize(ua).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){G(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jn:e.x-=Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case Nn:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case jn:e.y-=Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case Nn:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};da.DEFAULT_IMAGE=null,da.DEFAULT_MAPPING=300,da.DEFAULT_ANISOTROPY=1,An=Symbol.iterator;var fa=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ei(this.x,e.x,t.x),this.y=Ei(this.y,e.y,t.y),this.z=Ei(this.z,e.z,t.z),this.w=Ei(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ei(this.x,e,t),this.y=Ei(this.y,e,t),this.z=Ei(this.z,e,t),this.w=Ei(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ei(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[An](){yield this.x,yield this.y,yield this.z,yield this.w}};Tn=fa,Tn.prototype.isVector4=!0;var pa=class extends bi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new fa(0,0,e,t),this.scissorTest=!1,this.viewport=new fa(0,0,e,t),this.textures=[];let r=new da({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new sa(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ma=class extends pa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ha=class extends da{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ga=class extends da{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_a=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/va.setFromMatrixColumn(e,0).length(),i=1/va.setFromMatrixColumn(e,1).length(),a=1/va.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ba,e,xa)}lookAt(e,t,n){let r=this.elements;return wa.subVectors(e,t),wa.lengthSq()===0&&(wa.z=1),wa.normalize(),Sa.crossVectors(n,wa),Sa.lengthSq()===0&&(Math.abs(n.z)===1?wa.x+=1e-4:wa.z+=1e-4,wa.normalize(),Sa.crossVectors(n,wa)),Sa.normalize(),Ca.crossVectors(wa,Sa),r[0]=Sa.x,r[4]=Ca.x,r[8]=wa.x,r[1]=Sa.y,r[5]=Ca.y,r[9]=wa.y,r[2]=Sa.z,r[6]=Ca.z,r[10]=wa.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=va.set(r[0],r[1],r[2]).length(),o=va.set(r[4],r[5],r[6]).length(),s=va.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ya.copy(this);let c=1/a,l=1/o,u=1/s;return ya.elements[0]*=c,ya.elements[1]*=c,ya.elements[2]*=c,ya.elements[4]*=l,ya.elements[5]*=l,ya.elements[6]*=l,ya.elements[8]*=u,ya.elements[9]*=u,ya.elements[10]*=u,t.setFromRotationMatrix(ya),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=si,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=si,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};En=_a,En.prototype.isMatrix4=!0;var va=new Y,ya=new _a,ba=new Y(0,0,0),xa=new Y(1,1,1),Sa=new Y,Ca=new Y,wa=new Y,Ta=new _a,Ea=new qi,Da=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Ei(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Ei(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Ei(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Ei(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Ei(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Ei(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:G(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ta.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ta,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ea.setFromEuler(this),this.setFromQuaternion(Ea,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Da.DEFAULT_ORDER=`XYZ`;var Oa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ka=0,Aa=new Y,ja=new qi,Ma=new _a,Na=new Y,Pa=new Y,Fa=new Y,Ia=new qi,La=new Y(1,0,0),Ra=new Y(0,1,0),za=new Y(0,0,1),Ba={type:`added`},Va={type:`removed`},Ha={type:`childadded`,child:null},Ua={type:`childremoved`,child:null},Wa=class e extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ka++}),this.uuid=Ti(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Y,n=new Da,r=new qi,i=new Y(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new _a},normalMatrix:{value:new Xi}}),this.matrix=new _a,this.matrixWorld=new _a,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ja.setFromAxisAngle(e,t),this.quaternion.multiply(ja),this}rotateOnWorldAxis(e,t){return ja.setFromAxisAngle(e,t),this.quaternion.premultiply(ja),this}rotateX(e){return this.rotateOnAxis(La,e)}rotateY(e){return this.rotateOnAxis(Ra,e)}rotateZ(e){return this.rotateOnAxis(za,e)}translateOnAxis(e,t){return Aa.copy(e).applyQuaternion(this.quaternion),this.position.add(Aa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(La,e)}translateY(e){return this.translateOnAxis(Ra,e)}translateZ(e){return this.translateOnAxis(za,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ma.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Na.copy(e):Na.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ma.lookAt(Pa,Na,this.up):Ma.lookAt(Na,Pa,this.up),this.quaternion.setFromRotationMatrix(Ma),r&&(Ma.extractRotation(r.matrixWorld),ja.setFromRotationMatrix(Ma),this.quaternion.premultiply(ja.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(K(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ba),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null):K(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Va),Ua.child=e,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ma.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ma.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ma),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ba),Ha.child=e,this.dispatchEvent(Ha),Ha.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,Fa),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,Ia,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};Wa.DEFAULT_UP=new Y(0,1,0),Wa.DEFAULT_MATRIX_AUTO_UPDATE=!0,Wa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ga=class extends Wa{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ka={type:`move`},qa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ga,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ga,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ga,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ka)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ga;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ja={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ya={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function Za(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ei){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ta.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ta.workingColorSpace){return this.r=e,this.g=t,this.b=n,ta.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ta.workingColorSpace){if(e=Di(e,1),t=Ei(t,0,1),n=Ei(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Za(i,r,e+1/3),this.g=Za(i,r,e),this.b=Za(i,r,e-1/3)}return ta.colorSpaceToWorking(this,r),this}setStyle(e,t=ei){function n(t){t!==void 0&&parseFloat(t)<1&&G(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:G(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);G(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ei){let n=Ja[e.toLowerCase()];return n===void 0?G(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}copyLinearToSRGB(e){return this.r=ra(e.r),this.g=ra(e.g),this.b=ra(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ei){return ta.workingToColorSpace(Qa.copy(this),e),Math.round(Ei(Qa.r*255,0,255))*65536+Math.round(Ei(Qa.g*255,0,255))*256+Math.round(Ei(Qa.b*255,0,255))}getHexString(e=ei){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ta.workingColorSpace){ta.workingToColorSpace(Qa.copy(this),t);let n=Qa.r,r=Qa.g,i=Qa.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ta.workingColorSpace){return ta.workingToColorSpace(Qa.copy(this),t),e.r=Qa.r,e.g=Qa.g,e.b=Qa.b,e}getStyle(e=ei){ta.workingToColorSpace(Qa.copy(this),e);let t=Qa.r,n=Qa.g,r=Qa.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Ya),this.setHSL(Ya.h+e,Ya.s+t,Ya.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ya),e.getHSL(Xa);let n=Ai(Ya.h,Xa.h,t),r=Ai(Ya.s,Xa.s,t),i=Ai(Ya.l,Xa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qa=new X;X.NAMES=Ja;var $a=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new X(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},eo=class extends Wa{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Da,this.environmentIntensity=1,this.environmentRotation=new Da,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},to=new Y,no=new Y,ro=new Y,io=new Y,ao=new Y,oo=new Y,so=new Y,co=new Y,lo=new Y,uo=new Y,fo=new fa,po=new fa,mo=new fa,ho=class e{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),to.subVectors(e,t),r.cross(to);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){to.subVectors(r,t),no.subVectors(n,t),ro.subVectors(e,t);let a=to.dot(to),o=to.dot(no),s=to.dot(ro),c=no.dot(no),l=no.dot(ro),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,io)!==null&&io.x>=0&&io.y>=0&&io.x+io.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,io)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,io.x),s.addScaledVector(a,io.y),s.addScaledVector(o,io.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fo.setScalar(0),po.setScalar(0),mo.setScalar(0),fo.fromBufferAttribute(e,t),po.fromBufferAttribute(e,n),mo.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fo,i.x),a.addScaledVector(po,i.y),a.addScaledVector(mo,i.z),a}static isFrontFacing(e,t,n,r){return to.subVectors(n,t),no.subVectors(e,t),to.cross(no).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return to.subVectors(this.c,this.b),no.subVectors(this.a,this.b),to.cross(no).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ao.subVectors(r,n),oo.subVectors(i,n),co.subVectors(e,n);let s=ao.dot(co),c=oo.dot(co);if(s<=0&&c<=0)return t.copy(n);lo.subVectors(e,r);let l=ao.dot(lo),u=oo.dot(lo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ao,a);uo.subVectors(e,i);let f=ao.dot(uo),p=oo.dot(uo);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(oo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return so.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(so,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ao,a).addScaledVector(oo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},go=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vo.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vo.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vo.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,vo):vo.fromBufferAttribute(r,t),vo.applyMatrix4(e.matrixWorld),this.expandByPoint(vo);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),yo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),yo.copy(e.boundingBox)),yo.applyMatrix4(e.matrixWorld),this.union(yo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vo),vo.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Eo),Do.subVectors(this.max,Eo),bo.subVectors(e.a,Eo),xo.subVectors(e.b,Eo),So.subVectors(e.c,Eo),Co.subVectors(xo,bo),wo.subVectors(So,xo),To.subVectors(bo,So);let t=[0,-Co.z,Co.y,0,-wo.z,wo.y,0,-To.z,To.y,Co.z,0,-Co.x,wo.z,0,-wo.x,To.z,0,-To.x,-Co.y,Co.x,0,-wo.y,wo.x,0,-To.y,To.x,0];return!Ao(t,bo,xo,So,Do)||(t=[1,0,0,0,1,0,0,0,1],!Ao(t,bo,xo,So,Do))?!1:(Oo.crossVectors(Co,wo),t=[Oo.x,Oo.y,Oo.z],Ao(t,bo,xo,So,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vo).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vo).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_o[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_o[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_o[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_o[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_o[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_o[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_o[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_o[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_o)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_o=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],vo=new Y,yo=new go,bo=new Y,xo=new Y,So=new Y,Co=new Y,wo=new Y,To=new Y,Eo=new Y,Do=new Y,Oo=new Y,ko=new Y;function Ao(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ko.fromArray(e,a);let o=i.x*Math.abs(ko.x)+i.y*Math.abs(ko.y)+i.z*Math.abs(ko.z),s=t.dot(ko),c=n.dot(ko),l=r.dot(ko);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var jo=new Y,Mo=new J,No=0,Po=class extends bi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:No++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ai,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix3(e),this.setXYZ(t,jo.x,jo.y,jo.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyMatrix4(e),this.setXYZ(t,jo.x,jo.y,jo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.applyNormalMatrix(e),this.setXYZ(t,jo.x,jo.y,jo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)jo.fromBufferAttribute(this,t),jo.transformDirection(e),this.setXYZ(t,jo.x,jo.y,jo.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ki(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ki(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ki(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ki(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ki(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ki(t,this.array),n=Ki(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ki(t,this.array),n=Ki(n,this.array),r=Ki(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Ki(t,this.array),n=Ki(n,this.array),r=Ki(r,this.array),i=Ki(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},Fo=class extends Po{constructor(e,t,n){super(new Int8Array(e),t,n)}},Io=class extends Po{constructor(e,t,n){super(new Uint8Array(e),t,n)}},Lo=class extends Po{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ro=class extends Po{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Z=class extends Po{constructor(e,t,n){super(new Float32Array(e),t,n)}},zo=new go,Bo=new Y,Vo=new Y,Ho=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?zo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Bo.subVectors(e,this.center);let t=Bo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Bo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Bo.copy(e.center).add(Vo)),this.expandByPoint(Bo.copy(e.center).sub(Vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Uo=0,Wo=new _a,Go=new Wa,Ko=new Y,qo=new go,Jo=new go,Yo=new Y,Xo=class e extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uo++}),this.uuid=Ti(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ci(e)?Ro:Lo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Xi().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wo.makeRotationFromQuaternion(e),this.applyMatrix4(Wo),this}rotateX(e){return Wo.makeRotationX(e),this.applyMatrix4(Wo),this}rotateY(e){return Wo.makeRotationY(e),this.applyMatrix4(Wo),this}rotateZ(e){return Wo.makeRotationZ(e),this.applyMatrix4(Wo),this}translate(e,t,n){return Wo.makeTranslation(e,t,n),this.applyMatrix4(Wo),this}scale(e,t,n){return Wo.makeScale(e,t,n),this.applyMatrix4(Wo),this}lookAt(e){return Go.lookAt(e),Go.updateMatrix(),this.applyMatrix4(Go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ko).negate(),this.translate(Ko.x,Ko.y,Ko.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Z(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&G(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new go);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];qo.setFromBufferAttribute(n),this.morphTargetsRelative?(Yo.addVectors(this.boundingBox.min,qo.min),this.boundingBox.expandByPoint(Yo),Yo.addVectors(this.boundingBox.max,qo.max),this.boundingBox.expandByPoint(Yo)):(this.boundingBox.expandByPoint(qo.min),this.boundingBox.expandByPoint(qo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&K(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ho);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)K(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new Y,1/0);else if(e){let n=this.boundingSphere.center;if(qo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Jo.setFromBufferAttribute(n),this.morphTargetsRelative?(Yo.addVectors(qo.min,Jo.min),qo.expandByPoint(Yo),Yo.addVectors(qo.max,Jo.max),qo.expandByPoint(Yo)):(qo.expandByPoint(Jo.min),qo.expandByPoint(Jo.max))}qo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Yo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Yo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Yo.fromBufferAttribute(a,t),o&&(Ko.fromBufferAttribute(e,t),Yo.add(Ko)),r=Math.max(r,n.distanceToSquared(Yo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&K(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){K(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Po(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new Y,s[e]=new Y;let c=new Y,l=new Y,u=new Y,d=new J,f=new J,p=new J,m=new Y,h=new Y;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new Y,y=new Y,b=new Y,x=new Y;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Po(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Y,i=new Y,a=new Y,o=new Y,s=new Y,c=new Y,l=new Y,u=new Y;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yo.fromBufferAttribute(e,t),Yo.normalize(),e.setXYZ(t,Yo.x,Yo.y,Yo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Po(a,r,i)}if(this.index===null)return G(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Zo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ai,this.updateRanges=[],this.version=0,this.uuid=Ti()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ti()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},Qo=new Y,$o=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyMatrix4(e),this.setXYZ(t,Qo.x,Qo.y,Qo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.applyNormalMatrix(e),this.setXYZ(t,Qo.x,Qo.y,Qo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qo.fromBufferAttribute(this,t),Qo.transformDirection(e),this.setXYZ(t,Qo.x,Qo.y,Qo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Gi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ki(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ki(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ki(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ki(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ki(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Gi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Gi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Gi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Gi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ki(t,this.array),n=Ki(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ki(t,this.array),n=Ki(n,this.array),r=Ki(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ki(t,this.array),n=Ki(n,this.array),r=Ki(r,this.array),i=Ki(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){hi(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Po(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){hi(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},es=new Y,ts=new Y,ns=new Xi,rs=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=es.subVectors(n,t).cross(ts.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(es),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ns.getNormalMatrix(e),r=this.coplanarPoint(es).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},is=0,as=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:is++}),this.uuid=Ti(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ii,this.stencilZFail=ii,this.stencilZPass=ii,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){G(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?G(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new rs().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new J().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new J().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},os=class extends as{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new X(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ss,cs=new Y,ls=new Y,us=new Y,ds=new J,fs=new J,ps=new _a,ms=new Y,hs=new Y,gs=new Y,_s=new J,vs=new J,ys=new J,bs=class extends Wa{constructor(e=new os){if(super(),this.isSprite=!0,this.type=`Sprite`,ss===void 0){ss=new Xo;let e=new Zo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ss.setIndex([0,1,2,0,2,3]),ss.setAttribute(`position`,new $o(e,3,0,!1)),ss.setAttribute(`uv`,new $o(e,2,3,!1))}this.geometry=ss,this.material=e,this.center=new J(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&K(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ls.setFromMatrixScale(this.matrixWorld),ps.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ls.multiplyScalar(-us.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;xs(ms.set(-.5,-.5,0),us,a,ls,r,i),xs(hs.set(.5,-.5,0),us,a,ls,r,i),xs(gs.set(.5,.5,0),us,a,ls,r,i),_s.set(0,0),vs.set(1,0),ys.set(1,1);let o=e.ray.intersectTriangle(ms,hs,gs,!1,cs);if(o===null&&(xs(hs.set(-.5,.5,0),us,a,ls,r,i),vs.set(0,1),o=e.ray.intersectTriangle(ms,gs,hs,!1,cs),o===null))return;let s=e.ray.origin.distanceTo(cs);s<e.near||s>e.far||t.push({distance:s,point:cs.clone(),uv:ho.getInterpolation(cs,ms,hs,gs,_s,vs,ys,new J),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function xs(e,t,n,r,i,a){ds.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?fs.copy(ds):(fs.x=a*ds.x-i*ds.y,fs.y=i*ds.x+a*ds.y),e.copy(t),e.x+=fs.x,e.y+=fs.y,e.applyMatrix4(ps)}var Ss=new Y,Cs=new Y,ws=new Y,Ts=new Y,Es=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ss.copy(this.origin).addScaledVector(this.direction,t),Ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Cs.copy(e).add(t).multiplyScalar(.5),ws.copy(t).sub(e).normalize(),Ts.copy(this.origin).sub(Cs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ws),o=Ts.dot(this.direction),s=-Ts.dot(ws),c=Ts.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Cs).addScaledVector(ws,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ss.subVectors(e.center,this.origin);let n=Ss.dot(this.direction),r=Ss.dot(Ss)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ss)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,te=T-P*D,ne=E-F*D,re=O-P*A,ie=k-F*A,ae=j-P*N,oe=M-F*N,I=ae*ie-oe*re,se=te*oe-ne*ae,ce=re*ne-ie*te;if(r){if(I<0||se<0||ce<0)return null}else if((I<0||se<0||ce<0)&&(I>0||se>0||ce>0))return null;let le=I+se+ce;if(le===0)return null;let L=ee*(I*D+se*A+ce*N);return(le>0?L<0:L>0)?null:this.at(L/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ds=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Da,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Os=new _a,ks=new Es,As=new Ho,js=new Y,Ms=new Y,Ns=new Y,Ps=new Y,Fs=new Y,Is=new Y,Ls=new Y,Rs=new Y,Q=class extends Wa{constructor(e=new Xo,t=new Ds){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Is.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Fs.fromBufferAttribute(s,e),a?Is.addScaledVector(Fs,r):Is.addScaledVector(Fs.sub(t),r))}t.add(Is)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere),As.applyMatrix4(i),ks.copy(e.ray).recast(e.near),As.containsPoint(ks.origin)===!1&&(ks.intersectSphere(As,js)===null||ks.origin.distanceToSquared(js)>(e.far-e.near)**2)||(Os.copy(i).invert(),ks.copy(e.ray).applyMatrix4(Os),(n.boundingBox===null||ks.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ks)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Bs(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Bs(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Bs(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Bs(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function zs(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Rs.copy(s),Rs.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Rs);return l<n.near||l>n.far?null:{distance:l,point:Rs.clone(),object:e}}function Bs(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Ms),e.getVertexPosition(c,Ns),e.getVertexPosition(l,Ps);let u=zs(e,t,n,r,Ms,Ns,Ps,Ls);if(u){let e=new Y;ho.getBarycoord(Ls,Ms,Ns,Ps,e),i&&(u.uv=ho.getInterpolatedAttribute(i,s,c,l,e,new J)),a&&(u.uv1=ho.getInterpolatedAttribute(a,s,c,l,e,new J)),o&&(u.normal=ho.getInterpolatedAttribute(o,s,c,l,e,new Y),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new Y,materialIndex:0};ho.getNormal(Ms,Ns,Ps,t.normal),u.face=t,u.barycoord=e}return u}var Vs=class extends da{constructor(e=null,t=1,n=1,r,i,a,o,s,c=Pn,l=Pn,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hs=class extends Po{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Us=new _a,Ws=new _a,Gs=[],Ks=new go,qs=new _a,Js=new Q,Ys=new Ho,Xs=class extends Q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,qs)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new go),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),Ks.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(Ks)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ho),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Us),Ys.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Ys)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ys.copy(this.boundingSphere),Ys.applyMatrix4(n),e.ray.intersectsSphere(Ys)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Us),Ws.multiplyMatrices(n,Us),Js.matrixWorld=Ws,Js.raycast(e,Gs);for(let e=0,n=Gs.length;e<n;e++){let n=Gs[e];n.instanceId=i,n.object=this,t.push(n)}Gs.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(r*this.count),r,this.count,ir,Kn));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Zs=new Ho,Qs=new J(.5,.5),$s=new Y,ec=class{constructor(e=new rs,t=new rs,n=new rs,r=new rs,i=new rs,a=new rs){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=si,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){return Zs.center.set(0,0,0),Zs.radius=.7071067811865476+Qs.distanceTo(e.center),Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if($s.x=r.normal.x>0?e.max.x:e.min.x,$s.y=r.normal.y>0?e.max.y:e.min.y,$s.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint($s)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tc=class extends as{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(16777215),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nc=new Y,rc=new Y,ic=new _a,ac=new Es,oc=new Ho,sc=new Y,cc=new Y,lc=class extends Wa{constructor(e=new Xo,t=new tc){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)nc.fromBufferAttribute(t,e-1),rc.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=nc.distanceTo(rc);e.setAttribute(`lineDistance`,new Z(n,1))}else G(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(r),oc.radius+=i,e.ray.intersectsSphere(oc)===!1)return;ic.copy(r).invert(),ac.copy(e.ray).applyMatrix4(ic);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=uc(this,e,ac,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=uc(this,e,ac,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=uc(this,e,ac,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=uc(this,e,ac,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function uc(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(nc.fromBufferAttribute(s,i),rc.fromBufferAttribute(s,a),n.distanceSqToSegment(nc,rc,sc,cc)>r)return;sc.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(sc);if(!(c<t.near||c>t.far))return{distance:c,point:cc.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var dc=new Y,fc=new Y,pc=class extends lc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)dc.fromBufferAttribute(t,e),fc.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+dc.distanceTo(fc);e.setAttribute(`lineDistance`,new Z(n,1))}else G(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},mc=class extends as{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},hc=new _a,gc=new Es,_c=new Ho,vc=new Y,yc=class extends Wa{constructor(e=new Xo,t=new mc){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(r),_c.radius+=i,e.ray.intersectsSphere(_c)===!1)return;hc.copy(r).invert(),gc.copy(e.ray).applyMatrix4(hc);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);vc.fromBufferAttribute(l,n),bc(vc,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)vc.fromBufferAttribute(l,a),bc(vc,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function bc(e,t,n,r,i,a,o){let s=gc.distanceSqToPoint(e);if(s<n){let n=new Y;gc.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var xc=class extends da{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sc=class extends da{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Cc=class extends da{constructor(e,t,n=Gn,r,i,a,o=Pn,s=Pn,c,l=nr,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new sa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wc=class extends Cc{constructor(e,t=Gn,n=301,r,i,a=Pn,o=Pn,s,c=nr){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tc=class extends da{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ec=class e extends Xo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Y;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Dc=class e extends Xo{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new Y,l=new J;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Z(a,3)),this.setAttribute(`normal`,new Z(o,3)),this.setAttribute(`uv`,new Z(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Oc=class e extends Xo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new Z(u,3)),this.setAttribute(`normal`,new Z(d,3)),this.setAttribute(`uv`,new Z(f,2));function _(){let a=new Y,_=new Y,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new J,m=new Y,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kc=class e extends Oc{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ac=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){G(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new J:new Y);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new Y,r=[],i=[],a=[],o=new Y,s=new _a;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new Y)}i[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Ei(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Ei(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},jc=class extends Ac{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new J){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Mc=class extends jc{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Nc(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Pc=new Y,Fc=new Y,Ic=new Nc,Lc=new Nc,Rc=new Nc,zc=class extends Ac{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new Y){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Fc.subVectors(r[0],r[1]).add(r[0]),c=Fc);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Pc.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Pc),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ic.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Lc.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Rc.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ic.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Lc.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Rc.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ic.calc(s),Lc.calc(s),Rc.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new Y().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bc(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Vc(e,t){let n=1-e;return n*n*t}function Hc(e,t){return 2*(1-e)*e*t}function Uc(e,t){return e*e*t}function Wc(e,t,n,r){return Vc(e,t)+Hc(e,n)+Uc(e,r)}function Gc(e,t){let n=1-e;return n*n*n*t}function Kc(e,t){let n=1-e;return 3*n*n*e*t}function qc(e,t){return 3*(1-e)*e*e*t}function Jc(e,t){return e*e*e*t}function Yc(e,t,n,r,i){return Gc(e,t)+Kc(e,n)+qc(e,r)+Jc(e,i)}var Xc=class extends Ac{constructor(e=new J,t=new J,n=new J,r=new J){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new J){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Yc(e,r.x,i.x,a.x,o.x),Yc(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zc=class extends Ac{constructor(e=new Y,t=new Y,n=new Y,r=new Y){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Yc(e,r.x,i.x,a.x,o.x),Yc(e,r.y,i.y,a.y,o.y),Yc(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qc=class extends Ac{constructor(e=new J,t=new J){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new J){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends Ac{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new Y){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},el=class extends Ac{constructor(e=new J,t=new J,n=new J){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new J){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Wc(e,r.x,i.x,a.x),Wc(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tl=class extends Ac{constructor(e=new Y,t=new Y,n=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Y){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Wc(e,r.x,i.x,a.x),Wc(e,r.y,i.y,a.y),Wc(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nl=class extends Ac{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new J){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Bc(o,s.x,c.x,l.x,u.x),Bc(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new J().fromArray(n))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:Mc,CatmullRomCurve3:zc,CubicBezierCurve:Xc,CubicBezierCurve3:Zc,EllipseCurve:jc,LineCurve:Qc,LineCurve3:$c,QuadraticBezierCurve:el,QuadraticBezierCurve3:tl,SplineCurve:nl}),il=class extends Ac{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new rl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new rl[n.type]().fromJSON(n))}return this}},al=class extends il{constructor(e){super(),this.type=`Path`,this.currentPoint=new J,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qc(this.currentPoint.clone(),new J(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new el(this.currentPoint.clone(),new J(e,t),new J(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Xc(this.currentPoint.clone(),new J(e,t),new J(n,r),new J(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new nl([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new jc(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ol=class extends al{constructor(e){super(e),this.uuid=Ti(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new al().fromJSON(n))}return this}};function sl(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=cl(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=hl(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ul(a,o,n,s,c,l,0),o}function cl(e,t,n,r,i){let a;if(i===zl(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Il(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Il(i/r|0,e[i],e[i+1],a);return a&&Ol(a,a.next)&&(Ll(a),a=a.next),a}function ll(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(Ol(n,n.next)||Dl(n.prev,n,n.next)===0)){if(Ll(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ul(e,t,n,r,i,a,o){if(!e)return;!o&&a&&bl(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?fl(e,r,i,a):dl(e))t.push(c.i,e.i,l.i),Ll(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=pl(ll(e),t),ul(e,t,n,r,i,a,2)):o===2&&ml(e,t,n,r,i,a):ul(ll(e),t,n,r,i,a,1);break}}}function dl(e){let t=e.prev,n=e,r=e.next;if(Dl(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Tl(i,s,a,c,o,l,m.x,m.y)&&Dl(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function fl(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Dl(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Sl(p,m,t,n,r),v=Sl(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Tl(s,u,c,d,l,f,y.x,y.y)&&Dl(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Tl(s,u,c,d,l,f,b.x,b.y)&&Dl(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Tl(s,u,c,d,l,f,y.x,y.y)&&Dl(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Tl(s,u,c,d,l,f,b.x,b.y)&&Dl(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function pl(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ol(r,i)&&kl(r,n,n.next,i)&&Nl(r,i)&&Nl(i,r)&&(t.push(r.i,n.i,i.i),Ll(n),Ll(n.next),n=e=i),n=n.next}while(n!==e);return ll(n)}function ml(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&El(o,e)){let s=Fl(o,e);o=ll(o,o.next),s=ll(s,s.next),ul(o,t,n,r,i,a,0),ul(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function hl(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=cl(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Cl(o))}i.sort(gl);for(let e=0;e<i.length;e++)n=_l(i[e],n);return n}function gl(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function _l(e,t){let n=vl(e,t);if(!n)return t;let r=Fl(n,e);return ll(r,r.next),ll(n,n.next)}function vl(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ol(e,n))return n;do{if(Ol(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&wl(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Nl(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&yl(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function yl(e,t){return Dl(e.prev,e,t.prev)<0&&Dl(t.next,e,e.next)<0}function bl(e,t,n,r){let i=e;do i.z===0&&(i.z=Sl(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,xl(i)}function xl(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Sl(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Cl(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function wl(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Tl(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&wl(e,t,n,r,i,a,o,s)}function El(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ml(e,t)&&(Nl(e,t)&&Nl(t,e)&&Pl(e,t)&&(Dl(e.prev,e,t.prev)||Dl(e,t.prev,t))||Ol(e,t)&&Dl(e.prev,e,e.next)>0&&Dl(t.prev,t,t.next)>0)}function Dl(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ol(e,t){return e.x===t.x&&e.y===t.y}function kl(e,t,n,r){let i=jl(Dl(e,t,n)),a=jl(Dl(e,t,r)),o=jl(Dl(n,r,e)),s=jl(Dl(n,r,t));return!!(i!==a&&o!==s||i===0&&Al(e,n,t)||a===0&&Al(e,r,t)||o===0&&Al(n,e,r)||s===0&&Al(n,t,r))}function Al(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function jl(e){return e>0?1:e<0?-1:0}function Ml(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&kl(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Nl(e,t){return Dl(e.prev,e,e.next)<0?Dl(e,t,e.next)>=0&&Dl(e,e.prev,t)>=0:Dl(e,t,e.prev)<0||Dl(e,e.next,t)<0}function Pl(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Fl(e,t){let n=Rl(e.i,e.x,e.y),r=Rl(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Il(e,t,n,r){let i=Rl(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ll(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Rl(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zl(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Bl=class{static triangulate(e,t,n=2){return sl(e,t,n)}},Vl=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Hl(e),Ul(n,e);let a=e.length;t.forEach(Hl);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ul(n,t[e]);let o=Bl.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Hl(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ul(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Wl=class e extends Xo{constructor(e=new ol([new J(.5,.5),new J(-.5,.5),new J(-.5,-.5),new J(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new Z(r,3)),this.setAttribute(`uv`,new Z(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Gl:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new Y,b=new Y,x=new Y}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Vl.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Vl.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||K(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new J(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new J(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=Vl.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=Vl.triangulateShape(e,t)}let ee=F.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}ne(),re();function ne(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];oe(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function re(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);I(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){se(e),se(t),se(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ce(o[0]),ce(o[1]),ce(o[2])}function I(e,t,i,a){se(e),se(t),se(a),se(t),se(i),se(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ce(s[0]),ce(s[1]),ce(s[3]),ce(s[1]),ce(s[2]),ce(s[3])}function se(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ce(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Kl(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new rl[i.type]().fromJSON(i)),new e(r,t.options)}},Gl={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new J(a,o),new J(s,c),new J(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new J(o,1-c),new J(l,1-d),new J(f,1-m),new J(h,1-_)]:[new J(s,1-c),new J(u,1-d),new J(p,1-m),new J(g,1-_)]}};function Kl(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var ql=class e extends Xo{constructor(e=[new J(0,-.5),new J(.5,0),new J(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=Ei(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new Y,d=new J,f=new Y,p=new Y,m=new Y,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new Z(a,3)),this.setAttribute(`uv`,new Z(o,2)),this.setAttribute(`normal`,new Z(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Jl=class e extends Xo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Yl=class e extends Xo{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new Y,p=new J;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new Z(s,3)),this.setAttribute(`normal`,new Z(c,3)),this.setAttribute(`uv`,new Z(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Xl=class e extends Xo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new Y,d=new Y,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Z(p,3)),this.setAttribute(`normal`,new Z(m,3)),this.setAttribute(`uv`,new Z(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Zl=class e extends Xo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new Y,f=new Y,p=new Y;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Z(c,3)),this.setAttribute(`normal`,new Z(l,3)),this.setAttribute(`uv`,new Z(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ql(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(eu(i))i.isRenderTargetTexture?(G(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(eu(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function $l(e){let t={};for(let n=0;n<e.length;n++){let r=Ql(e[n]);for(let e in r)t[e]=r[e]}return t}function eu(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function nu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ta.workingColorSpace}var ru={clone:Ql,merge:$l},iu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ou=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iu,this.fragmentShader=au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ql(e.uniforms),this.uniformsGroups=tu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new J().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new Y().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new fa().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Xi().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new _a().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},su=class extends ou{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},cu=class extends as{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Da,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},lu=class extends as{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new X(16777215),this.specular=new X(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Da,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uu=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Qr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},du=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fu(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function pu(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var mu=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},hu=class extends mu{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yr,endingEnd:Yr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Xr:i=e,o=2*t-n;break;case Zr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Xr:a=e,s=2*n-t;break;case Zr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},gu=class extends mu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},_u=class extends mu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},vu=class extends mu{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=xu(n,t,g,y,r);i[p]=yu(x,o,_,b,m)}return i}};function yu(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function bu(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function xu(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=yu(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=bu(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Su=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=fu(t,this.TimeBufferType),this.values=fu(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:fu(e.times,Array),values:fu(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),pu(e.settings)&&(n.settings={inTangents:fu(e.settings.inTangents,Array),outTangents:fu(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new _u(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new vu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Gr:t=this.InterpolantFactoryMethodDiscrete;break;case Kr:t=this.InterpolantFactoryMethodLinear;break;case qr:t=this.InterpolantFactoryMethodSmooth;break;case Jr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return G(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return Kr;case this.InterpolantFactoryMethodSmooth:return qr;case this.InterpolantFactoryMethodBezier:return Jr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;pu(this.settings)&&(Cu(this.settings.inTangents,e),Cu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(K(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(K(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){K(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){K(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&di(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){K(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,pu(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Cu(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Su.prototype.ValueTypeName=``,Su.prototype.TimeBufferType=Float32Array,Su.prototype.ValueBufferType=Float32Array,Su.prototype.DefaultInterpolation=Kr;var wu=class extends Su{constructor(e,t,n){super(e,t,n)}};wu.prototype.ValueTypeName=`bool`,wu.prototype.ValueBufferType=Array,wu.prototype.DefaultInterpolation=Gr,wu.prototype.InterpolantFactoryMethodLinear=void 0,wu.prototype.InterpolantFactoryMethodSmooth=void 0;var Tu=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}};Tu.prototype.ValueTypeName=`color`;var Eu=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}};Eu.prototype.ValueTypeName=`number`;var Du=class extends mu{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)qi.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ou=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Du(this.times,this.values,this.getValueSize(),e)}};Ou.prototype.ValueTypeName=`quaternion`,Ou.prototype.InterpolantFactoryMethodSmooth=void 0;var ku=class extends Su{constructor(e,t,n){super(e,t,n)}};ku.prototype.ValueTypeName=`string`,ku.prototype.ValueBufferType=Array,ku.prototype.DefaultInterpolation=Gr,ku.prototype.InterpolantFactoryMethodLinear=void 0,ku.prototype.InterpolantFactoryMethodSmooth=void 0;var Au=class extends Su{constructor(e,t,n,r){super(e,t,n,r)}};Au.prototype.ValueTypeName=`vector`;var ju={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Mu(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Mu(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Mu(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var Nu=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pu=class{constructor(e){this.manager=e===void 0?Nu:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Pu.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var Fu={},Iu=class extends Error{constructor(e,t){super(e),this.response=t}},Lu=class extends Pu{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=ju.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(Fu[e]!==void 0){Fu[e].push({onLoad:t,onProgress:n,onError:r});return}Fu[e]=[],Fu[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&G(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=Fu[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new Iu(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{ju.add(`file:${e}`,t);let n=Fu[e];delete Fu[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=Fu[e];if(n===void 0)throw this.manager.itemError(e),t;delete Fu[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Ru=new WeakMap,zu=class extends Pu{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ju.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=Ru.get(a);e===void 0&&(e=[],Ru.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=fi(`img`);function s(){l(),t&&t(this);let n=Ru.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}Ru.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ju.remove(`image:${e}`);let n=Ru.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}Ru.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ju.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},Bu=class extends Pu{constructor(e){super(e)}load(e,t,n,r){let i=new da,a=new zu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Vu=class extends Wa{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hu=class extends Vu{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Wa.DEFAULT_UP),this.updateMatrix(),this.groundColor=new X(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Uu=new _a,Wu=new Y,Gu=new Y,Ku=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new _a,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ec,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new fa(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Wu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Wu),Gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Gu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Uu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Uu,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Uu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qu=new Y,Ju=new qi,Yu=new Y,Xu=class extends Wa{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new _a,this.projectionMatrix=new _a,this.projectionMatrixInverse=new _a,this.coordinateSystem=si,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qu,Ju,Yu),Yu.x===1&&Yu.y===1&&Yu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qu,Ju,Yu.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(qu,Ju,Yu),Yu.x===1&&Yu.y===1&&Yu.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qu,Ju,Yu.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zu=new Y,Qu=new J,$u=new J,ed=class extends Xu{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ci*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wi*2*Math.atan(Math.tan(Ci*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Zu.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zu.x,Zu.y).multiplyScalar(-e/Zu.z),Zu.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zu.x,Zu.y).multiplyScalar(-e/Zu.z)}getViewSize(e,t){return this.getViewBounds(e,Qu,$u),t.subVectors($u,Qu)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ci*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},td=class extends Xu{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nd=class extends Ku{constructor(){super(new td(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rd=class extends Vu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Wa.DEFAULT_UP),this.updateMatrix(),this.target=new Wa,this.shadow=new nd}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},id=class extends Xo{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ad=class extends Pu{constructor(e){super(e)}load(e,t,n,r){let i=this,a=new Lu(i.manager);a.setPath(i.path),a.setRequestHeader(i.requestHeader),a.setWithCredentials(i.withCredentials),a.load(e,function(n){try{t(i.parse(JSON.parse(n)))}catch(t){r?r(t):K(t),i.manager.itemError(e)}},n,r)}parse(e){let t={},n={};function r(e,n){if(t[n]!==void 0)return t[n];let r=e.interleavedBuffers[n],a=i(e,r.buffer),o=new Zo(ui(r.type,a),r.stride);return o.uuid=r.uuid,r.usage!==void 0&&o.setUsage(r.usage),t[n]=o,o}function i(e,t){if(n[t]!==void 0)return n[t];let r=e.arrayBuffers[t],i=new Uint32Array(r).buffer;return n[t]=i,i}let a=e.isInstancedBufferGeometry?new id:new Xo,o=e.data.index;if(o!==void 0){let e=ui(o.type,o.array);a.setIndex(new Po(e,1))}let s=e.data.attributes;for(let t in s){let n=s[t],i;if(n.isInterleavedBufferAttribute)i=new $o(r(e.data,n.data),n.itemSize,n.offset,n.normalized);else{let e=ui(n.type,n.array);i=new(n.isInstancedBufferAttribute?Hs:Po)(e,n.itemSize,n.normalized)}n.name!==void 0&&(i.name=n.name),n.usage!==void 0&&i.setUsage(n.usage),n.gpuType!==void 0&&(i.gpuType=n.gpuType),a.setAttribute(t,i)}let c=e.data.morphAttributes;if(c)for(let t in c){let n=c[t],i=[];for(let t=0,a=n.length;t<a;t++){let a=n[t],o;o=a.isInterleavedBufferAttribute?new $o(r(e.data,a.data),a.itemSize,a.offset,a.normalized):new Po(ui(a.type,a.array),a.itemSize,a.normalized),a.name!==void 0&&(o.name=a.name),a.usage!==void 0&&o.setUsage(a.usage),a.gpuType!==void 0&&(o.gpuType=a.gpuType),i.push(o)}a.morphAttributes[t]=i}e.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);let l=e.data.groups||e.data.drawcalls||e.data.offsets;if(l!==void 0)for(let e=0,t=l.length;e!==t;++e){let t=l[e];a.addGroup(t.start,t.count,t.materialIndex)}let u=e.data.boundingSphere;return u!==void 0&&(a.boundingSphere=new Ho().fromJSON(u)),e.name&&(a.name=e.name),e.userData&&(a.userData=e.userData),a}},od=-90,sd=1,cd=class extends Wa{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ed(od,sd,e,t);r.layers=this.layers,this.add(r);let i=new ed(od,sd,e,t);i.layers=this.layers,this.add(i);let a=new ed(od,sd,e,t);a.layers=this.layers,this.add(a);let o=new ed(od,sd,e,t);o.layers=this.layers,this.add(o);let s=new ed(od,sd,e,t);s.layers=this.layers,this.add(s);let c=new ed(od,sd,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ld=class extends ed{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ud=`\\[\\]\\.:\\/`,dd=RegExp(`[\\[\\]\\.:\\/]`,`g`),fd=`[^\\[\\]\\.:\\/]`,pd=`[^`+ud.replace(`\\.`,``)+`]`,md=`((?:WC+[\\/:])*)`.replace(`WC`,fd),hd=`(WCOD+)?`.replace(`WCOD`,pd),gd=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fd),_d=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fd),vd=RegExp(`^`+md+hd+gd+_d+`$`),yd=[`material`,`materials`,`bones`,`map`],bd=class{constructor(e,t,n){let r=n||xd.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xd=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dd,``)}static parseTrackName(e){let t=vd.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);yd.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){G(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){K(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){K(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){K(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){K(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){K(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){K(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;K(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){K(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xd.Composite=bd,xd.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xd.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xd.prototype.GetterByBindingType=[xd.prototype._getValue_direct,xd.prototype._getValue_array,xd.prototype._getValue_arrayElement,xd.prototype._getValue_toArray],xd.prototype.SetterByBindingTypeAndVersioning=[[xd.prototype._setValue_direct,xd.prototype._setValue_direct_setNeedsUpdate,xd.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xd.prototype._setValue_array,xd.prototype._setValue_array_setNeedsUpdate,xd.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xd.prototype._setValue_arrayElement,xd.prototype._setValue_arrayElement_setNeedsUpdate,xd.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xd.prototype._setValue_fromArray,xd.prototype._setValue_fromArray_setNeedsUpdate,xd.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],Dn=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},Dn.prototype.isMatrix2=!0;function Sd(e,t,n,r){let i=Cd(r);switch(n){case $n:return e*t;case ir:return e*t/i.components*i.byteLength;case ar:return e*t/i.components*i.byteLength;case or:return e*t*2/i.components*i.byteLength;case sr:return e*t*2/i.components*i.byteLength;case er:return e*t*3/i.components*i.byteLength;case tr:return e*t*4/i.components*i.byteLength;case cr:return e*t*4/i.components*i.byteLength;case lr:case ur:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case dr:case fr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mr:case gr:return Math.max(e,16)*Math.max(t,8)/4;case pr:case hr:return Math.max(e,8)*Math.max(t,8)/2;case _r:case vr:case br:case xr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case yr:case Sr:case Cr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wr:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Er:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Dr:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Or:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case kr:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ar:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case jr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Mr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Pr:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Fr:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ir:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Lr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Rr:case zr:case Br:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Vr:case Hr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ur:case Wr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Cd(e){switch(e){case Bn:case Vn:return{byteLength:1,components:1};case Un:case Hn:case qn:return{byteLength:2,components:1};case Jn:case Yn:return{byteLength:2,components:4};case Gn:case Wn:case Kn:return{byteLength:4,components:1};case Zn:case Qn:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?G(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function wd(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Td(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ed={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new X(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xi},alphaMap:{value:null},alphaMapTransform:{value:new Xi},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xi}},envmap:{envMap:{value:null},envMapRotation:{value:new Xi},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xi}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xi}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xi},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xi},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xi},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xi}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xi}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xi}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new Y},probesMax:{value:new Y},probesResolution:{value:new Y}},points:{diffuse:{value:new X(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xi},alphaTest:{value:0},uvTransform:{value:new Xi}},sprite:{diffuse:{value:new X(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xi},alphaMap:{value:null},alphaMapTransform:{value:new Xi},alphaTest:{value:0}}},Dd={basic:{uniforms:$l([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Ed.meshbasic_vert,fragmentShader:Ed.meshbasic_frag},lambert:{uniforms:$l([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:Ed.meshlambert_vert,fragmentShader:Ed.meshlambert_frag},phong:{uniforms:$l([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ed.meshphong_vert,fragmentShader:Ed.meshphong_frag},standard:{uniforms:$l([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ed.meshphysical_vert,fragmentShader:Ed.meshphysical_frag},toon:{uniforms:$l([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new X(0)}}]),vertexShader:Ed.meshtoon_vert,fragmentShader:Ed.meshtoon_frag},matcap:{uniforms:$l([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Ed.meshmatcap_vert,fragmentShader:Ed.meshmatcap_frag},points:{uniforms:$l([$.points,$.fog]),vertexShader:Ed.points_vert,fragmentShader:Ed.points_frag},dashed:{uniforms:$l([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ed.linedashed_vert,fragmentShader:Ed.linedashed_frag},depth:{uniforms:$l([$.common,$.displacementmap]),vertexShader:Ed.depth_vert,fragmentShader:Ed.depth_frag},normal:{uniforms:$l([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Ed.meshnormal_vert,fragmentShader:Ed.meshnormal_frag},sprite:{uniforms:$l([$.sprite,$.fog]),vertexShader:Ed.sprite_vert,fragmentShader:Ed.sprite_frag},background:{uniforms:{uvTransform:{value:new Xi},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ed.background_vert,fragmentShader:Ed.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xi}},vertexShader:Ed.backgroundCube_vert,fragmentShader:Ed.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ed.cube_vert,fragmentShader:Ed.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ed.equirect_vert,fragmentShader:Ed.equirect_frag},distance:{uniforms:$l([$.common,$.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ed.distance_vert,fragmentShader:Ed.distance_frag},shadow:{uniforms:$l([$.lights,$.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:Ed.shadow_vert,fragmentShader:Ed.shadow_frag}};Dd.physical={uniforms:$l([Dd.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xi},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xi},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xi},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xi},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xi},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xi},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xi},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xi},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xi},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xi},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xi},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xi}}]),vertexShader:Ed.meshphysical_vert,fragmentShader:Ed.meshphysical_frag};var Od={r:0,b:0,g:0},kd=new _a,Ad=new Xi;Ad.set(-1,0,0,0,1,0,0,0,1);function jd(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new Q(new Ec(1,1,1),new ou({name:`BackgroundCubeMaterial`,uniforms:Ql(Dd.backgroundCube.uniforms),vertexShader:Dd.backgroundCube.vertexShader,fragmentShader:Dd.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(kd.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ad),l.material.toneMapped=ta.getTransfer(i.colorSpace)!==ri,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Q(new Jl(2,2),new ou({name:`BackgroundMaterial`,uniforms:Ql(Dd.background.uniforms),vertexShader:Dd.background.vertexShader,fragmentShader:Dd.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ta.getTransfer(i.colorSpace)!==ri,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Od,nu(e)),n.buffers.color.setClear(Od.r,Od.g,Od.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Md(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Nd(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Pd(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(G(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&G(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Fd(e){let t=this,n=null,r=0,i=!1,a=!1,o=new rs,s=new Xi,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Id=4,Ld=6,Rd=20,zd=256,Bd=new td,Vd=new X,Hd=null,Ud=0,Wd=0,Gd=!1,Kd=new Y,qd=new Y,Jd=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Kd}=i;Hd=this._renderer.getRenderTarget(),Ud=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),Gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(Hd,Ud,Wd),this._renderer.xr.enabled=Gd,e.scissorTest=!1,Zd(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hd=this._renderer.getRenderTarget(),Ud=this._renderer.getActiveCubeFace(),Wd=this._renderer.getActiveMipmapLevel(),Gd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ln,minFilter:Ln,generateMipmaps:!1,type:qn,format:tr,colorSpace:ti,depthBuffer:!1},r=Xd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xd(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Yd(r)),this._blurMaterial=$d(r,e,t),this._ggxMaterial=Qd(r,e,t)}return r}_compileMaterial(e){let t=new Q(new Xo,e);this._renderer.compile(t,Bd)}_sceneToCubeUV(e,t,n,r,i){let a=new ed(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(Vd),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Q(new Ec,new Ds({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(Vd),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Zd(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=tf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ef());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Zd(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Bd)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Id?n-d+Id:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Zd(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Bd),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Zd(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Bd)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];Zd(t,3*l*(r>this._lodMax-Id?r-this._lodMax+Id:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,Bd)}};function Yd(e){let t=[],n=[],r=e,i=e-Id+1+Ld;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?qd.set(1,r,n):e===1?qd.set(-n,1,-r):e===2?qd.set(-n,r,1):e===3?qd.set(-1,r,-n):e===4?qd.set(-n,-1,r):qd.set(n,r,-1),qd.toArray(l,(e*6+t)*3)}}let u=new Xo;u.setAttribute(`position`,new Po(c,3)),u.setAttribute(`outputDirection`,new Po(l,3)),n.push(new Q(u,null)),r>Id&&r--}return{lodMeshes:n,sizeLods:t}}function Xd(e,t,n){let r=new ma(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Zd(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function Qd(e,t,n){return new ou({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:zd,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:nf(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function $d(e,t,n){return new ou({name:`SphericalGaussianBlur`,defines:{SAMPLES:Rd,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:nf(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ef(){return new ou({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function tf(){return new ou({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:nf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function nf(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var rf=class extends ma{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ec(5,5,5),i=new ou({name:`CubemapFromEquirect`,uniforms:Ql(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ln),new cd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function af(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new rf(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Jd(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Jd(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function of(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&_i(`WebGLRenderer: `+e+` extension not supported.`),t}}}function sf(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Ro:Lo)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function cf(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function lf(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:K(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function uf(e,t,n){let r=new WeakMap,i=new fa;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ha(h,p,m,u);g.type=Kn,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new J(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function df(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ff={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function pf(e,t,n,r,i,a){let o=new ma(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new Xo;l.setAttribute(`position`,new Z([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new Z([0,2,0,0,2,0],2));let u=new su({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Q(l,u),f=new td(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new ma(t,n,{type:qn,depthBuffer:!1,stencilBuffer:!1}),c=new ma(t,n,{type:qn,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},ta.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=ff[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var mf=new da,hf=new Cc(1,1),gf=new ha,_f=new ga,vf=new xc,yf=[],bf=[],xf=new Float32Array(16),Sf=new Float32Array(9),Cf=new Float32Array(4);function wf(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=yf[i];if(a===void 0&&(a=new Float32Array(i),yf[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Tf(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ef(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Df(e,t){let n=bf[t];n===void 0&&(n=new Int32Array(t),bf[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Of(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function kf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Tf(n,t))return;e.uniform2fv(this.addr,t),Ef(n,t)}}function Af(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Tf(n,t))return;e.uniform3fv(this.addr,t),Ef(n,t)}}function jf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Tf(n,t))return;e.uniform4fv(this.addr,t),Ef(n,t)}}function Mf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Tf(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ef(n,t)}else{if(Tf(n,r))return;Cf.set(r),e.uniformMatrix2fv(this.addr,!1,Cf),Ef(n,r)}}function Nf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Tf(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ef(n,t)}else{if(Tf(n,r))return;Sf.set(r),e.uniformMatrix3fv(this.addr,!1,Sf),Ef(n,r)}}function Pf(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Tf(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ef(n,t)}else{if(Tf(n,r))return;xf.set(r),e.uniformMatrix4fv(this.addr,!1,xf),Ef(n,r)}}function Ff(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function If(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Tf(n,t))return;e.uniform2iv(this.addr,t),Ef(n,t)}}function Lf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Tf(n,t))return;e.uniform3iv(this.addr,t),Ef(n,t)}}function Rf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Tf(n,t))return;e.uniform4iv(this.addr,t),Ef(n,t)}}function zf(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Bf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Tf(n,t))return;e.uniform2uiv(this.addr,t),Ef(n,t)}}function Vf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Tf(n,t))return;e.uniform3uiv(this.addr,t),Ef(n,t)}}function Hf(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Tf(n,t))return;e.uniform4uiv(this.addr,t),Ef(n,t)}}function Uf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(hf.compareFunction=n.isReversedDepthBuffer()?518:515,a=hf):a=mf,n.setTexture2D(t||a,i)}function Wf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_f,i)}function Gf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||vf,i)}function Kf(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||gf,i)}function qf(e){switch(e){case 5126:return Of;case 35664:return kf;case 35665:return Af;case 35666:return jf;case 35674:return Mf;case 35675:return Nf;case 35676:return Pf;case 5124:case 35670:return Ff;case 35667:case 35671:return If;case 35668:case 35672:return Lf;case 35669:case 35673:return Rf;case 5125:return zf;case 36294:return Bf;case 36295:return Vf;case 36296:return Hf;case 35678:case 36198:case 36298:case 36306:case 35682:return Uf;case 35679:case 36299:case 36307:return Wf;case 35680:case 36300:case 36308:case 36293:return Gf;case 36289:case 36303:case 36311:case 36292:return Kf}}function Jf(e,t){e.uniform1fv(this.addr,t)}function Yf(e,t){let n=wf(t,this.size,2);e.uniform2fv(this.addr,n)}function Xf(e,t){let n=wf(t,this.size,3);e.uniform3fv(this.addr,n)}function Zf(e,t){let n=wf(t,this.size,4);e.uniform4fv(this.addr,n)}function Qf(e,t){let n=wf(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function $f(e,t){let n=wf(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ep(e,t){let n=wf(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function tp(e,t){e.uniform1iv(this.addr,t)}function np(e,t){e.uniform2iv(this.addr,t)}function rp(e,t){e.uniform3iv(this.addr,t)}function ip(e,t){e.uniform4iv(this.addr,t)}function ap(e,t){e.uniform1uiv(this.addr,t)}function op(e,t){e.uniform2uiv(this.addr,t)}function sp(e,t){e.uniform3uiv(this.addr,t)}function cp(e,t){e.uniform4uiv(this.addr,t)}function lp(e,t,n){let r=this.cache,i=t.length,a=Df(n,i);Tf(r,a)||(e.uniform1iv(this.addr,a),Ef(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?hf:mf;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function up(e,t,n){let r=this.cache,i=t.length,a=Df(n,i);Tf(r,a)||(e.uniform1iv(this.addr,a),Ef(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_f,a[e])}function dp(e,t,n){let r=this.cache,i=t.length,a=Df(n,i);Tf(r,a)||(e.uniform1iv(this.addr,a),Ef(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||vf,a[e])}function fp(e,t,n){let r=this.cache,i=t.length,a=Df(n,i);Tf(r,a)||(e.uniform1iv(this.addr,a),Ef(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||gf,a[e])}function pp(e){switch(e){case 5126:return Jf;case 35664:return Yf;case 35665:return Xf;case 35666:return Zf;case 35674:return Qf;case 35675:return $f;case 35676:return ep;case 5124:case 35670:return tp;case 35667:case 35671:return np;case 35668:case 35672:return rp;case 35669:case 35673:return ip;case 5125:return ap;case 36294:return op;case 36295:return sp;case 36296:return cp;case 35678:case 36198:case 36298:case 36306:case 35682:return lp;case 35679:case 36299:case 36307:return up;case 35680:case 36300:case 36308:case 36293:return dp;case 36289:case 36303:case 36311:case 36292:return fp}}var mp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=qf(t.type)}},hp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pp(t.type)}},gp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},_p=/(\w+)(\])?(\[|\.)?/g;function vp(e,t){e.seq.push(t),e.map[t.id]=t}function yp(e,t,n){let r=e.name,i=r.length;for(_p.lastIndex=0;;){let a=_p.exec(r),o=_p.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){vp(n,l===void 0?new mp(s,e,t):new hp(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new gp(s),vp(n,e)),n=e}}}var bp=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);yp(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function xp(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Sp=37297,Cp=0;function wp(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Tp=new Xi;function Ep(e){ta._getMatrix(Tp,ta.workingColorSpace,e);let t=`mat3( ${Tp.elements.map(e=>e.toFixed(4))} )`;switch(ta.getTransfer(e)){case ni:return[t,`LinearTransferOETF`];case ri:return[t,`sRGBTransferOETF`];default:return G(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Dp(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+wp(e.getShaderSource(t),r)}return i}function Op(e,t){let n=Ep(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var kp={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ap(e,t){let n=kp[t];return n===void 0?(G(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var jp=new Y;function Mp(){return ta.getLuminanceCoefficients(jp),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${jp.x.toFixed(4)}, ${jp.y.toFixed(4)}, ${jp.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Np(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Ip).join(`
`)}function Pp(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Fp(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Ip(e){return e!==``}function Lp(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bp(e){return e.replace(zp,Hp)}var Vp=new Map;function Hp(e,t){let n=Ed[t];if(n===void 0){let e=Vp.get(t);if(e!==void 0)n=Ed[e],G(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return Bp(n)}var Up=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(e){return e.replace(Up,Gp)}function Gp(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Kp(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var qp={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Jp(e){return qp[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Yp={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function Xp(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:Yp[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var Zp={302:`ENVMAP_MODE_REFRACTION`};function Qp(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Zp[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var $p={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function em(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:$p[e.combine]||`ENVMAP_BLENDING_NONE`}function tm(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function nm(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Jp(n),l=Xp(n),u=Qp(n),d=em(n),f=tm(n),p=Np(n),m=Pp(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ip).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Ip).join(`
`),_.length>0&&(_+=`
`)):(g=[Kp(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Ip).join(`
`),_=[Kp(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ed.tonemapping_pars_fragment,n.toneMapping===0?``:Ap(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ed.colorspace_pars_fragment,Op(`linearToOutputTexel`,n.outputColorSpace),Mp(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Ip).join(`
`)),o=Bp(o),o=Lp(o,n),o=Rp(o,n),s=Bp(s),s=Lp(s,n),s=Rp(s,n),o=Wp(o),s=Wp(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=xp(i,i.VERTEX_SHADER,y),S=xp(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Dp(i,x,`vertex`),n=Dp(i,S,`fragment`);K(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):G(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new bp(i,h),T=Fp(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Sp)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Cp++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var rm=0,im=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new am(e),t.set(e,n)),n}},am=class{constructor(e){this.id=rm++,this.code=e,this.usedTimes=0}};function om(e){return e===1030||e===37490||e===36285}function sm(e,t,n,r,i,a){let o=new Oa,s=new im,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&G(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=Dd[C];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=h.isInstancedMesh===!0,P=h.isBatchedMesh===!0,F=!!i.map,ee=!!i.matcap,te=!!x,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,ae=!!i.normalMap,oe=!!i.displacementMap,I=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,L=i.clearcoat>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=le&&!!i.anisotropyMap,ge=L&&!!i.clearcoatMap,_e=L&&!!i.clearcoatNormalMap,ve=L&&!!i.clearcoatRoughnessMap,ye=fe&&!!i.iridescenceMap,R=fe&&!!i.iridescenceThicknessMap,be=pe&&!!i.sheenColorMap,z=pe&&!!i.sheenRoughnessMap,xe=!!i.specularMap,B=!!i.specularColorMap,Se=!!i.specularIntensityMap,V=me&&!!i.transmissionMap,H=me&&!!i.thicknessMap,Ce=!!i.gradientMap,we=!!i.alphaMap,Te=i.alphaTest>0,Ee=!!i.alphaHash,De=!!i.extensions,Oe=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Oe=e.toneMapping);let ke={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:P,batchingColor:P&&h._colorsTexture!==null,instancing:N,instancingColor:N&&h.instanceColor!==null,instancingMorph:N&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ta.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapCubeUVHeight:S,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:oe,emissiveMap:I,normalMapObjectSpace:ae&&i.normalMapType===1,normalMapTangentSpace:ae&&i.normalMapType===0,packedNormalMap:ae&&i.normalMapType===0&&om(i.normalMap.format),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:he,clearcoat:L,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:ye,iridescenceThicknessMap:R,sheen:pe,sheenColorMap:be,sheenRoughnessMap:z,specularMap:xe,specularColorMap:B,specularIntensityMap:Se,transmission:me,transmissionMap:V,thicknessMap:H,gradientMap:Ce,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:we,alphaTest:Te,alphaHash:Ee,combine:i.combine,mapUv:F&&m(i.map.channel),aoMapUv:ne&&m(i.aoMap.channel),lightMapUv:re&&m(i.lightMap.channel),bumpMapUv:ie&&m(i.bumpMap.channel),normalMapUv:ae&&m(i.normalMap.channel),displacementMapUv:oe&&m(i.displacementMap.channel),emissiveMapUv:I&&m(i.emissiveMap.channel),metalnessMapUv:se&&m(i.metalnessMap.channel),roughnessMapUv:ce&&m(i.roughnessMap.channel),anisotropyMapUv:he&&m(i.anisotropyMap.channel),clearcoatMapUv:ge&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:R&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:be&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:z&&m(i.sheenRoughnessMap.channel),specularMapUv:xe&&m(i.specularMap.channel),specularColorMapUv:B&&m(i.specularColorMap.channel),specularIntensityMapUv:Se&&m(i.specularIntensityMap.channel),transmissionMapUv:V&&m(i.transmissionMap.channel),thicknessMapUv:H&&m(i.thicknessMap.channel),alphaMapUv:we&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ae||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(F||we),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ae===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Oe,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&ta.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:I&&i.emissiveMap.isVideoTexture===!0&&ta.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:De&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(De&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Dd[t];n=ru.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new nm(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function cm(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function lm(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function um(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function dm(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||lm),r.length>1&&r.sort(t||um),i.length>1&&i.sort(t||um)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function fm(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new dm,e.set(t,[i])):n>=r.length?(i=new dm,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function pm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new Y,color:new X};break;case`SpotLight`:n={position:new Y,direction:new Y,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Y,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Y,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new Y,halfWidth:new Y,halfHeight:new Y}}return e[t.id]=n,n}}}function mm(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var hm=0;function gm(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _m(e){let t=new pm,n=mm(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new Y);let i=new Y,a=new _a,o=new _a;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(gm);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=hm++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function vm(e){let t=new _m(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function ym(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new vm(e),t.set(n,[a])):r>=i.length?(a=new vm(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var bm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Sm=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],Cm=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],wm=new _a,Tm=new Y,Em=new Y;function Dm(e,t,n){let r=new ec,i=new J,a=new J,o=new fa,s=new uu,c=new du,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ou({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:bm,fragmentShader:xm}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Xo;m.setAttribute(`position`,new Po(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Q(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(G(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){G(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){G(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ma(i.x,i.y,{format:or,type:qn,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Cc(i.x,i.y,Kn),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=nr,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Pn,d.map.depthTexture.magFilter=Pn}else l.isPointLight?(d.map=new rf(i.x),d.map.depthTexture=new wc(i.x,Gn)):(d.map=new ma(i.x,i.y),d.map.depthTexture=new Cc(i.x,i.y,Gn)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=nr,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ln,d.map.depthTexture.magFilter=Ln):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Pn,d.map.depthTexture.magFilter=Pn);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Tm.setFromMatrixPosition(l.matrixWorld),e.position.copy(Tm),Em.copy(e.position),Em.add(Sm[t]),e.up.copy(Cm[t]),e.lookAt(Em),e.updateMatrixWorld(),n.makeTranslation(-Tm.x,-Tm.y,-Tm.z),wm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(wm,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ma(i.x,i.y,{format:or,type:qn}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Om(e,t){function n(){let t=!1,n=new fa,r=null,i=new fa(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=yi[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new X(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,P=0,F=e.getParameter(e.VERSION);F.indexOf(`WebGL`)===-1?F.indexOf(`OpenGL ES`)!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=P>=2):(P=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=P>=1);let ee=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new fa().fromArray(ne),ae=new fa().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),se(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),se(e.CULL_FACE),pe(0);function se(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ce(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function le(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function L(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ue(t){return h!==t&&(e.useProgram(t),h=t,!0)}let de={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};de[103]=e.MIN,de[104]=e.MAX;let fe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function pe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ce(e.BLEND),g=!1);else if(g===!1&&(se(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:K(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:K(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:K(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:K(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(de[n],de[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(fe[r],fe[i],fe[o],fe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function me(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?pe(0):pe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(N&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):ce(e.POLYGON_OFFSET_FILL)}function ye(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)}function R(t){t===void 0&&(t=e.TEXTURE0+M-1),ee!==t&&(e.activeTexture(t),ee=t)}function be(t,n,r){r===void 0&&(r=ee===null?e.TEXTURE0+M-1:ee);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(ee!==r&&(e.activeTexture(r),ee=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)}function z(){let t=te[ee];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function B(){try{e.compressedTexImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Se(){try{e.texSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function V(){try{e.texSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function H(){try{e.compressedTexSubImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Ce(){try{e.compressedTexSubImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function we(){try{e.texStorage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Te(){try{e.texStorage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Ee(){try{e.texImage2D(...arguments)}catch(e){K(`WebGLState:`,e)}}function De(){try{e.texImage3D(...arguments)}catch(e){K(`WebGLState:`,e)}}function Oe(t){return d[t]===void 0?e.getParameter(t):d[t]}function ke(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ae(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function je(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Me(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ne(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ee=null,te={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new X(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:se,disable:ce,bindFramebuffer:le,drawBuffers:L,useProgram:ue,setBlending:pe,setMaterial:me,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:R,bindTexture:be,unbindTexture:z,compressedTexImage2D:xe,compressedTexImage3D:B,texImage2D:Ee,texImage3D:De,pixelStorei:ke,getParameter:Oe,updateUBOMapping:Me,uniformBlockBinding:Ne,texStorage2D:we,texStorage3D:Te,texSubImage2D:Se,texSubImage3D:V,compressedTexSubImage2D:H,compressedTexSubImage3D:Ce,scissor:Ae,viewport:je,reset:Pe}}function km(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new J,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):fi(`canvas`)}function g(e,t,n){let r=1,i=xe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),G(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&G(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];G(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||G(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ni:ta.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,G(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),T(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(e){let t=e.target;t.removeEventListener(`dispose`,w),D(t)}function T(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&E(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function E(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function D(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}let O=0;function k(){O=0}function A(){return O}function j(e){O=e}function M(){let e=O;return e>=i.maxTextures&&G(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),O+=1,e}function N(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function P(t,i){let a=r.get(t);if(t.isVideoTexture&&be(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)G(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)G(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ce(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function F(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function ee(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ce(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function te(t,i){let a=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ne={[jn]:e.REPEAT,[Mn]:e.CLAMP_TO_EDGE,[Nn]:e.MIRRORED_REPEAT},re={[Pn]:e.NEAREST,[Fn]:e.NEAREST_MIPMAP_NEAREST,[In]:e.NEAREST_MIPMAP_LINEAR,[Ln]:e.LINEAR,[Rn]:e.LINEAR_MIPMAP_NEAREST,[zn]:e.LINEAR_MIPMAP_LINEAR},ie={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ae(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&G(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ne[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ne[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ne[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,re[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,re[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ie[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function oe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=N(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&E(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function I(e,t,n){return Math.floor(Math.floor(e/n)/t)}function se(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=I(n.start,r.width,4),c=I(t.start,r.width,4);n.start<=i+1&&a===c&&I(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ce(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=oe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=ta.getPrimaries(ta.workingColorSpace),r=o.colorSpace===``?null:ta.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=z(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);ae(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===rr,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&se(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=Sd(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Sd(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=xe(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=xe(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function le(t,o,s){if(o.image.length!==6)return;let c=oe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=ta.getPrimaries(ta.workingColorSpace),r=o.colorSpace===``?null:ta.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=z(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h);ae(e.TEXTURE_CUBE_MAP,o);let O;if(f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?G(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=xe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function L(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),R(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ye(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ue(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;R(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);R(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ye(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ye(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function de(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else P(i.depthTexture,0);let u=l.__webglTexture,d=ye(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)R(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)R(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function fe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)de(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?de(i.__webglFramebuffer[0],t,0):de(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ue(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ue(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,i){let a=r.get(t);n!==void 0&&L(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&fe(t)}function me(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&R(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ye(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ue(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ae(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)L(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else L(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ae(c,a),L(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ae(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)L(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else L(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&fe(t)}function he(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}}let ge=[],_e=[];function ve(t){if(t.samples>0){if(R(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ge.length=0,_e.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(ge.push(l),_e.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,_e)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function ye(e){return Math.min(i.maxSamples,e.samples)}function R(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function be(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function z(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ta.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&G(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):K(`WebGLTextures: Unsupported texture color space:`,n)),t}function xe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=M,this.resetTextureUnits=k,this.getTextureUnits=A,this.setTextureUnits=j,this.setTexture2D=P,this.setTexture2DArray=F,this.setTexture3D=ee,this.setTextureCube=te,this.rebindTextures=pe,this.setupRenderTarget=me,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=fe,this.setupFrameBufferTexture=L,this.useMultisampledRTT=R,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function Am(e,t){function n(n,r=``){let i,a=ta.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var jm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mm=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ou({vertexShader:jm,fragmentShader:Mm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Q(new Jl(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pm=class extends bi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Nm,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new J,C=null,w=null,T=new ed;T.viewport=new fa;let E=new ed;E.viewport=new fa;let D=[T,E],O=new ld,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new qa,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new qa,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new qa,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&G(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?rr:nr,a=_.stencil?Xn:Gn);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ma(d.textureWidth,d.textureHeight,{format:tr,type:Bn,depthTexture:new Cc(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ma(f.framebufferWidth,f.framebufferHeight,{format:tr,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let P=new Y,F=new Y;function ee(e,t,n){P.setFromMatrixPosition(t.matrixWorld),F.setFromMatrixPosition(n.matrixWorld);let r=P.distanceTo(F),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);a.length===2?ee(O,T,E):O.projectionMatrix.copy(T.projectionMatrix),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=wi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null;function ie(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new ed,o.layers.enable(n),o.viewport=new fa,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Tc,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ae=new wd;ae.setAnimationLoop(ie),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},Fm=new _a,Im=new Xi;Im.set(-1,0,0,0,1,0,0,0,1);function Lm(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,nu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Im),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Rm(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return K(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?G(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):G(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var zm=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bm=null;function Vm(){return Bm===null&&(Bm=new Vs(zm,16,16,or,qn),Bm.name=`DFG_LUT`,Bm.minFilter=Ln,Bm.magFilter=Ln,Bm.wrapS=Mn,Bm.wrapT=Mn,Bm.generateMipmaps=!1,Bm.needsUpdate=!0),Bm}var Hm=class{constructor(e={}){let{canvas:t=pi(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Bn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([cr,sr,ar]),g=new Set([Bn,Gn,Un,Xn,Jn,Yn]),_=new Uint32Array(4),v=new Int32Array(4),y=new Y,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=ei;let j=0,M=0,N=null,P=-1,F=null,ee=new fa,te=new fa,ne=null,re=new X(0),ie=0,ae=t.width,oe=t.height,I=1,se=null,ce=null,le=new fa(0,0,ae,oe),L=new fa(0,0,ae,oe),ue=!1,de=new ec,fe=!1,pe=!1,me=new _a,he=new Y,ge=new fa,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ve=!1;function ye(){return N===null?I:1}let R=n;function be(e,n){return t.getContext(e,n)}let z,xe,B,Se,V,H,Ce,we,Te,Ee,De,Oe,ke,Ae,je,Me,Ne,Pe,Fe,Ie,Le,Re,ze;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,Ve,!1),t.addEventListener(`webglcontextrestored`,He,!1),t.addEventListener(`webglcontextcreationerror`,Ue,!1),R===null){let t=`webgl2`;if(R=be(t,e),R===null)throw be(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Be()}catch(e){throw t.removeEventListener(`webglcontextlost`,Ve,!1),t.removeEventListener(`webglcontextrestored`,He,!1),t.removeEventListener(`webglcontextcreationerror`,Ue,!1),K(`WebGLRenderer: `+e.message),e}function Be(){z=new of(R),z.init(),Le=new Am(R,z),xe=new Pd(R,z,e,Le),B=new Om(R,z),xe.reversedDepthBuffer&&d&&B.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),Se=new lf(R),V=new cm,H=new km(R,z,B,V,xe,Le,Se),Ce=new af(T),we=new Td(R),Re=new Md(R,we),Te=new sf(R,we,Se,Re),Ee=new df(R,Te,we,Re,Se),Pe=new uf(R,xe,H),je=new Fd(V),De=new sm(T,Ce,z,xe,Re,je),Oe=new Lm(T,V),ke=new fm,Ae=new ym(z),Ne=new jd(T,Ce,B,Ee,p,s),Me=new Dm(T,Ee,xe),ze=new Rm(R,Se,xe,B),Fe=new Nd(R,z,Se),Ie=new cf(R,z,Se),Se.programs=De.programs,T.capabilities=xe,T.extensions=z,T.properties=V,T.renderLists=ke,T.shadowMap=Me,T.state=B,T.info=Se}m!==1009&&(w=new pf(m,t.width,t.height,o,r,i));let U=new Pm(T,R);this.xr=U,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=z.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=z.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&(I=e,this.setSize(ae,oe,!1))},this.getSize=function(e){return e.set(ae,oe)},this.setSize=function(e,n,r=!0){U.isPresenting?G(`WebGLRenderer: Can't change size while VR device is presenting.`):(ae=e,oe=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ae*I,oe*I).floor()},this.setDrawingBufferSize=function(e,n,r){ae=e,oe=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)K(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){G(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ee)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),B.viewport(ee.copy(le).multiplyScalar(I).round())},this.getScissor=function(e){return e.copy(L)},this.setScissor=function(e,t,n,r){e.isVector4?L.set(e.x,e.y,e.z,e.w):L.set(e,t,n,r),B.scissor(te.copy(L).multiplyScalar(I).round())},this.getScissorTest=function(){return ue},this.setScissorTest=function(e){B.setScissorTest(ue=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Ne.getClearColor(),r=Ne.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Ve,!1),t.removeEventListener(`webglcontextrestored`,He,!1),t.removeEventListener(`webglcontextcreationerror`,Ue,!1),Ne.dispose(),ke.dispose(),Ae.dispose(),V.dispose(),Ce.dispose(),Ee.dispose(),Re.dispose(),ze.dispose(),De.dispose(),U.dispose(),U.removeEventListener(`sessionstart`,Xe),U.removeEventListener(`sessionend`,W),Ze.stop()};function Ve(e){e.preventDefault(),hi(`WebGLRenderer: Context Lost.`),E=!0}function He(){hi(`WebGLRenderer: Context Restored.`),E=!1;let e=Se.autoReset,t=Me.enabled,n=Me.autoUpdate,r=Me.needsUpdate,i=Me.type;Be(),Se.autoReset=e,Me.enabled=t,Me.autoUpdate=n,Me.needsUpdate=r,Me.type=i}function Ue(e){K(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function We(e){let t=e.target;t.removeEventListener(`dispose`,We),Ge(t)}function Ge(e){Ke(e),V.remove(e)}function Ke(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){De.releaseProgram(e)}),e.isShaderMaterial&&De.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=_e);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=st(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Te.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Re.setup(i,r,s,n,c);let h,g=Fe;if(c!==null&&(h=we.get(c),g=Ie,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*ye()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*ye()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(z.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?we.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function qe(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),fe===!0&&je.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,rt(e,t,r),e.side=0,e.needsUpdate=!0,rt(e,t,r),e.side=2):rt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ae.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),pe=this.localClippingEnabled,fe=je.init(this.clippingPlanes,pe),fe===!0&&je.setGlobalState(this.clippingPlanes,t),D!==null&&Me.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];qe(o,n,t,e),r.add(o)}else qe(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}z.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Je=null;function Ye(e){Je&&Je(e)}function Xe(){Ze.stop()}function W(){Ze.start()}let Ze=new wd;Ze.setAnimationLoop(Ye),typeof self<`u`&&Ze.setContext(self),this.setAnimationLoop=function(e){Je=e,U.setAnimationLoop(e),e===null?Ze.stop():Ze.start()},U.addEventListener(`sessionstart`,Xe),U.addEventListener(`sessionend`,W),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){K(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=U.enabled===!0&&U.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(U.cameraAutoUpdate===!0&&U.updateCamera(t),t=U.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=Ae.get(e,C.length),x.init(t),x.state.textureUnits=H.getTextureUnits(),C.push(x),me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),de.setFromProjectionMatrix(me,si,t.reversedDepth),pe=this.localClippingEnabled,fe=je.init(this.clippingPlanes,pe),b=ke.get(e,S.length),b.init(),S.push(b),U.enabled===!0&&U.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&Qe(e,t,-1/0,T.sortObjects)}Qe(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),ve=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,ve&&Ne.addToRenderList(b,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),fe===!0&&je.beginShadows();let i=x.state.shadowsArray;if(Me.render(i,e,t),fe===!0&&je.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];et(n,r,e,a)}ve&&Ne.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];$e(b,e,n,n.viewport)}}else r.length>0&&et(n,r,e,t),ve&&Ne.render(e),$e(b,e,t)}N!==null&&M===0&&(H.updateMultisampleRenderTarget(N),H.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),Re.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],H.setTextureUnits(x.state.textureUnits),fe===!0&&je.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function Qe(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(de)){r&&ge.setFromMatrixPosition(e.matrixWorld).applyMatrix4(me);let i=Ee.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ge.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(de))){let i=Ee.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ge.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ge.copy(e.boundingSphere.center)),ge.applyMatrix4(e.matrixWorld).applyMatrix4(me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ge.z,s,t)}}else a.visible&&b.push(e,i,a,n,ge.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Qe(i[e],t,n,r)}function $e(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),fe===!0&&je.setGlobalState(T.clippingPlanes,n),r&&B.viewport(ee.copy(r)),i.length>0&&tt(i,t,n),a.length>0&&tt(a,t,n),o.length>0&&tt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function et(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=z.has(`EXT_color_buffer_half_float`)||z.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ma(1,1,{generateMipmaps:!0,type:e?qn:Bn,minFilter:zn,samples:Math.max(4,xe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ta.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||ee;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),ie=T.getClearAlpha(),ie<1&&T.setClearColor(16777215,.5),T.clear(),ve&&Ne.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),fe===!0&&je.setGlobalState(T.clippingPlanes,r),tt(e,n,r),H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a),z.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,nt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(a),H.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function tt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&nt(o,t,n,s,l,c)}}function nt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function rt(e,t,n){t.isScene!==!0&&(t=_e);let r=V.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=De.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=De.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ce.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,We),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return at(e,s),d}else s.uniforms=De.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=De.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=je.uniform),at(e,s),r.needsLights=lt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function it(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=bp.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function at(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function ot(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}function st(e,t,n,r,i){t.isScene!==!0&&(t=_e),H.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ta.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ce.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=V.get(r),y=x.state.lights;if(fe===!0&&(pe===!0||e!==F)){let t=e===F&&r.id===P;je.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==je.numPlanes||v.numIntersection!==je.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;b===!0&&(S=rt(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,S,v));let C=!1,w=!1,E=!1,O=S.getUniforms(),k=v.uniforms;if(B.useProgram(S.program)&&(C=!0,w=!0,E=!0),r.id!==P&&(P=r.id,w=!0),v.needsLights){let e=ot(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,w=!0)}if(C||F!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,he.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,w=!0,E=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,y.state.sunShadowMap,H),y.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,y.state.directionalShadowMap,H),y.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,y.state.spotShadowMap,H),y.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,y.state.pointShadowMap,H)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,H))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,H),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,H),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,H));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Pe.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=Vm()),w){if(O.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&ct(k,E),a&&r.fog===!0&&Oe.refreshFogUniforms(k,a),Oe.refreshMaterialUniforms(k,r,I,oe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;k.probesSH.value=e.texture,k.probesMin.value.copy(e.boundingBox.min),k.probesMax.value.copy(e.boundingBox.max),k.probesResolution.value.copy(e.resolution)}bp.upload(R,it(v),k,H)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(bp.upload(R,it(v),k,H),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ze.update(n,S),ze.bind(n,S)}}return S}function ct(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function lt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest,B.viewport(ee),B.scissor(te),B.setScissorTest(ne),P=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ee.copy(e.viewport),te.copy(e.scissor),ne=e.scissorTest}else ee.copy(le).multiplyScalar(I).floor(),te.copy(L).multiplyScalar(I).floor(),ne=ue;if(n!==0&&(r=O),B.bindFramebuffer(R.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ee),B.scissor(te),B.setScissorTest(ne),i){let r=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1};function ut(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=xe.textureFormatReadable(e.format),t.__typeReadable=xe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){B.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=ut(o);if(u.__formatReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){K(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,Le.convert(c),Le.convert(l),a)}finally{let e=N===null?null:V.get(N).__webglFramebuffer;B.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=ut(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,Le.convert(l),Le.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=N===null?null:V.get(N).__webglFramebuffer;B.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await vi(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Le.convert(t.format),_=Le.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=R.TEXTURE_2D),B.activeTexture(R.TEXTURE0),B.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(R.UNPACK_ROW_LENGTH),b=B.getParameter(R.UNPACK_IMAGE_HEIGHT),x=B.getParameter(R.UNPACK_SKIP_PIXELS),S=B.getParameter(R.UNPACK_SKIP_ROWS),C=B.getParameter(R.UNPACK_SKIP_IMAGES);B.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(R.UNPACK_SKIP_PIXELS,l),B.pixelStorei(R.UNPACK_SKIP_ROWS,u),B.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,o,s,f,p,o,s,R.DEPTH_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(R.READ_FRAMEBUFFER,k),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,o,s,f,p,o,s,R.COLOR_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(R.UNPACK_ROW_LENGTH,y),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(R.UNPACK_SKIP_PIXELS,x),B.pixelStorei(R.UNPACK_SKIP_ROWS,S),B.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&R.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,B.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ta._getDrawingBufferColorSpace(e),t.unpackColorSpace=ta._getUnpackColorSpace()}};function Um(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Xo,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Wm(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Wm(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Wm(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Po(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Gm(e,t){let n=new Ga,r=[],i=new Wa;function a(e,n,a,o,s,c,l,u,d=0,f=0,p=0){let m=t[e].clone();i.position.set(a,o,s),i.scale.set(c,l,u),i.rotation.set(d,f,p),i.updateMatrix(),m.applyMatrix4(i.matrix);let h=new X(n),g=new Float32Array(m.attributes.position.count*3);for(let e=0;e<g.length;e+=3)h.toArray(g,e);m.setAttribute(`color`,new Po(g,3)),r.push(m)}a(`box`,`#23383c`,0,.49,-8.66,6.18,.98,.81),a(`box`,`#526364`,0,.997,-8.66,6.28,.065,.94),a(`box`,`#121e26`,0,.1,-8.28,6.13,.15,.11);for(let[e,t,n,r,i]of[[-1.46,`#aa7659`,`#3a2c26`,`#4a5969`,.22],[1.35,`#9a6147`,`#302726`,`#716359`,-.3]]){a(`box`,`#273c46`,e,.91,-9.3,.46,.63,.12,-.09),a(`crowdShirt`,r,e,1.02,-9.1,.47,.54,.3,.13,i),a(`crowdHead`,t,e,1.422,-9.06,.225,.276,.218,.1,i),a(`crowdHead`,n,e,1.49,-9.07,.237,.168,.223,.1,i);for(let n of[-1,1])a(`tube`,r,e+n*.2,1.1,-8.99,.126,.28,.132,-.5,0,n*.18),a(`tube`,t,e+n*.18,1.04,-8.85,.084,.23,.086,1.19);a(`box`,`#354448`,e+.36,1.038,-8.74,.52,.035,.29),a(`box`,`#263337`,e+.36,1.17,-8.63,.51,.28,.026,-.2),a(`box`,`#7fa29e`,e+.36,1.16,-8.608,.053,.014,.01)}let o=Um(r);for(let e of r)e.dispose();let s=new Q(o,new cu({vertexColors:!0,roughness:.74}));n.add(s);let c=Pe(),l=new Sc(c.canvas);l.colorSpace=ei,l.generateMipmaps=!1,l.minFilter=Ln;let u=new Q(new Jl(5.55,1.04),new Ds({map:l,toneMapped:!1}));return u.position.set(0,.57,-8.215),n.add(u),n.visible=!1,e.add(n),{map:l,get visible(){return n.visible},update(e,t){n.visible=je(e.mode),n.visible&&c.update(e,t)&&(l.needsUpdate=!0)},dispose:c.dispose}}var Km=7.75,qm=1.25,Jm=9.620000000000001,Ym=.09;function Xm(){let e=[];function t(t,n,r,i,a,o,s){let c=new Ec(a,o,s).toNonIndexed().translate(n,r,i);Zm(c,t),e.push(c)}function n(t,n,r,i,a,o,s,c){let l=new Jl(n,r).toNonIndexed();l.rotateX(i).rotateY(a).translate(o,s,c),Zm(l,t),e.push(l)}let r=()=>e.reduce((e,t)=>e+t.attributes.position.count,0);n(`#1a2632`,64,5.2,0,0,0,8.100000000000001,-14.6),n(`#121b25`,44,5.2,0,Math.PI/2,-21,8.100000000000001,0),n(`#121b25`,44,5.2,0,-Math.PI/2,21,8.100000000000001,0),t(`#d9b47c`,0,8.05,-14.5,42,.42,.05),t(`#2c9d93`,0,9.200000000000001,-14.5,42,.12,.05);for(let e=-18;e<=18;e+=4.5)t(`#0f171f`,e,8.05,-14.45,.32,.5,.06);let i=r();n(`#0d141c`,64,44,Math.PI/2,0,0,10.700000000000001,0);for(let e of[-12,-6,0,6])t(`#2a3743`,0,9.85,e,40,.16,.16);for(let e of[-16,-8,0,8,16])t(`#24303b`,e,10,0,.14,.14,24);for(let e of[-5.6,0,5.6])t(`#fff0d2`,0,Jm,e,26,Ym,.34);let a=r();t(`#1a252e`,0,Km,0,3.5,qm,3.5),t(`#33444f`,0,8.950000000000001,0,.08,1.2,.08);let o=Um(e);o.userData={walls:i,roof:a};for(let t of e)t.dispose();return o}function Zm(e,t){let n=new X(t),r=new Float32Array(e.attributes.position.count*3);for(let e=0;e<r.length;e+=3)n.toArray(r,e);e.setAttribute(`color`,new Po(r,3))}function Qm(){let e=[];for(let t=0;t<4;t++){let n=new Jl(3.4,.64).toNonIndexed();n.rotateY(t*Math.PI/2).translate(Math.sin(t*Math.PI/2)*1.76,Km,Math.cos(t*Math.PI/2)*1.76),e.push(n)}let t=Um(e);for(let t of e)t.dispose();return t}function $m(e,t){let n=new Vs(new Uint8Array([255,255,255,255]),1,1);n.colorSpace=ei,n.needsUpdate=!0;let r=new Q(Xm(),new Ds({map:n,vertexColors:!0,toneMapped:!1})),i=new Q(Qm(),new Ds({map:t,toneMapped:!1}));r.name=`Arena ceiling`,i.name=`Hung scoreboard`,e.add(r,i);let{walls:a,roof:o}=r.geometry.userData;return{setScoreboard(e,t){let n=t<Km-qm/2,s=t<Jm-Ym/2;r.geometry.setDrawRange(0,n?1/0:s?o:a),i.visible=e&&n},dispose(){n.dispose(),r.geometry.dispose(),r.material.dispose(),i.geometry.dispose(),i.material.dispose()}}}function eh(e){let t=new Ga,n=[];function r(e,t,r,i,a,o,s,c=0){let l=new Ec(i,a,o).rotateX(c).translate(e,t,r),u=new X(s),d=new Float32Array(l.attributes.position.count*3);for(let e=0;e<d.length;e+=3)u.toArray(d,e);l.setAttribute(`color`,new Po(d,3)),n.push(l)}let i=new Q(new Jl(1.86,1.08).rotateY(-Math.PI/2),e);i.position.y=.39,t.add(i);for(let e of[-1,1]){r(.025,.39,e*.926,.06,1.09,.034,`#97adb0`),r(-.005,.39,e*.922,.014,1.06,.013,`#84c5be`),r(.012,-.066,e*.921,.095,.21,.072,`#27504e`),r(.092,.38,e*.49,.029,.76,.032,`#73838a`,e*.9);for(let t of[-.087,.867])r(.012,t,e*.85,.061,.065,.068,`#52646b`),r(-.023,t,e*.85,.017,.027,.03,`#d2dad5`)}for(let e of[-.15,.93])r(.024,e,0,.074,.043,1.88,`#dce1db`);for(let e of[-.65,0,.65])r(.014,-.16,e,.105,.073,.611,`#284c4c`);r(.008,-.184,0,.096,.013,1.85,`#c97840`);let a=Um(n);for(let e of n)e.dispose();return t.add(new Q(a,new cu({vertexColors:!0,roughness:.52,metalness:.19}))),t}function th(e,t){let n=new lu({map:e,transparent:!0,shininess:105,specular:13953262,side:2,depthWrite:!1,forceSinglePass:!0});return n.onBeforeCompile=e=>{e.uniforms.basketFloor=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vPaneWorld;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vPaneWorld=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vPaneWorld;
uniform sampler2D basketFloor;`).replace(`#include <opaque_fragment>`,`
        // The opaque screen-printed marks keep their whiteness against the crowd.
        float printed=smoothstep(.74,.94,diffuseColor.a);
        outgoingLight=mix(outgoingLight,diffuseColor.rgb,.72*printed);
        vec3 incident=normalize(vPaneWorld-cameraPosition);
        vec3 reflected=reflect(incident,vec3(1.,0.,0.));
        if(reflected.y<-.025){
          vec2 point=vPaneWorld.xz-reflected.xz*(vPaneWorld.y/reflected.y);
          vec2 uv=vec2(.5+point.x/32.,.5-point.y/19.);
          vec2 edge=smoothstep(vec2(0.),vec2(.035),uv)*smoothstep(vec2(0.),vec2(.035),1.-uv);
          float grazing=1.-abs(incident.x);
          float reflection=(.065+.34*pow(grazing,3.))*edge.x*edge.y*(1.-diffuseColor.a);
          vec3 floorColor=texture2D(basketFloor,uv,1.).rgb;
          outgoingLight=(outgoingLight*diffuseColor.a+floorColor*reflection)/max(.001,diffuseColor.a+reflection);
          diffuseColor.a+=reflection;
        }
        #include <opaque_fragment>`)},n}function nh(){let e=w(()=>{t.needsUpdate=!0}),t=new Sc(e.canvas);t.colorSpace=ei,t.anisotropy=2;let n=[],r=[],i=[];for(let[e,[t,a]]of[[.28,-.558],[.91,-.522],[1.57,-.385],[1.68,-.361]].entries()){let o=(t-.28)/1.4;for(let e of[-.412,.412])n.push(a,t,e),r.push(e<0?.002:.498,.002+.996*o);if(e){let t=(e-1)*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}}for(let e of[-1,1]){let t=n.length/3,a=[[-.24,.37],[.88,.37],[.88,.62],[.67,.79],[-.18,.93]];for(let[t,i]of a){n.push(t,i,e*.509);let a=(t+.24)/1.12;r.push(.503+.494*(e>0?a:1-a),.66+.335*(i-.37)/.56)}for(let n=1;n<a.length-1;n++)e>0?i.push(t,t+n,t+n+1):i.push(t,t+n+1,t+n)}let a=new Xo;return a.setAttribute(`position`,new Z(n,3)),a.setAttribute(`uv`,new Z(r,2)),a.setIndex(i),a.computeVertexNormals(),{mesh:new Xs(a,new cu({map:t,roughness:.59}),2),set:e.set,dispose(){e.dispose(),t.dispose()}}}function rh(e){let t=[],n=new X,r=new Y(0,1,0);function i(e,r){let i=e.index?e.toNonIndexed():e;i!==e&&e.dispose(),i.deleteAttribute(`uv`);let a=new Float32Array(i.attributes.position.count*3);n.set(r);for(let e=0;e<a.length;e+=3)n.toArray(a,e);i.setAttribute(`color`,new Po(a,3)),t.push(i)}function a(e,t,n,r,a){let o=new ol;for(let[t,[n,r]]of e.entries())t===0?o.moveTo(n,r):o.lineTo(n,r);o.closePath(),i(new Wl(o,{depth:t,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:1}).translate(0,0,n-t/2),a)}function o(e,t,n,a,o=!1){let s=new Y(...e),c=new Y(...t).sub(s),l=c.length(),u=new Oc(n,n,l,o?6:10,1,o);u.applyQuaternion(new qi().setFromUnitVectors(r,c.normalize())),s.addScaledVector(c,l/2),i(u.translate(s.x,s.y,s.z),a)}function s(e,t,n,r,a,o){i(new Oc(r,r,a,12).rotateX(Math.PI/2).translate(e,t,n),o)}a([[-.42,.17],[.93,.17],[1.04,.28],[1.04,.49],[.89,.6],[-.39,.59]],.93,0,.032,`#26363c`),a([[-.49,.21],[-.3,.2],[.02,1.61],[-.03,1.76],[-.27,1.77],[-.45,.93]],.87,0,.058,`#245554`);for(let e of[-1,1]){a([[-.41,.33],[-.32,.33],[-.07,1.58],[-.19,1.61],[-.33,.95]],.017,e*.444,.016,`#44706c`),a([[-.31,.47],[.68,.47],[.85,.6],[.73,.82],[.23,.92],[-.18,.87]],.12,e*.398,.035,`#2c4a4c`);for(let t of[-.26,.85])s(t,.135,e*.445,.134,.126,`#192023`),s(t,.135,e*.513,.072,.02,`#617076`),s(t,.135,e*.527,.027,.016,`#263437`);a([[-.18,1.02],[.11,.9],[.33,2.27],[.24,2.43],[.07,2.35]],.1,e*.25,.014,`#3e5058`),a([[-1.84,3.41],[-1.74,3.51],[.22,2.42],[.25,2.27],[.13,2.22]],.074,e*.25,.011,`#799296`),a([[-1.84,3.14],[-1.77,3.22],[.13,2.18],[.1,2.09],[-.02,2.08]],.057,e*.25,.008,`#51666d`);for(let t of[-1.57,-1.09,-.61,-.13])o([t,2.15-.52*t,e*.25],[t+.26,2.36-.54*(t+.26),e*.25],.026,`#b1bdc0`,!0);o([-1.73,3.49,e*.274],[.18,2.45,e*.274],.017,`#c4d0ce`,!0);for(let[t,n]of[[.16,2.31],[-1.79,3.43],[.06,2.12]])s(t,n,e*.307,.081,.04,`#485d63`),s(t,n,e*.331,.037,.02,`#a0a9a4`)}o([.69,.68,0],[.23,1.65,0],.092,`#35484e`),o([.23,1.65,0],[-.045,2.24,0],.042,`#a0b2ae`),o([-1.79,3.46,-.255],[-1.79,3.46,.255],.053,`#71878b`),o([-1.79,3.46,0],[-1.9,3.48,0],.095,`#4e656d`);let c=Um(t);for(let e of t)e.dispose();let l=new Xs(c,new cu({vertexColors:!0,roughness:.65,metalness:.16}),2),u=nh(),d=new _a;for(let e=0;e<2;e++){let t=e===0?1:-1;d.makeRotationY(e*Math.PI).setPosition(t*14.8,0,0),l.setMatrixAt(e,d),u.mesh.setMatrixAt(e,d)}return l.castShadow=!0,l.receiveShadow=!0,u.mesh.receiveShadow=!0,e.add(l,u.mesh),u}function ih(e,t,n){let r={value:1};return e.onBeforeCompile=e=>{e.uniforms.courtLacquer=r,e.uniforms.courtBoards=t,e.uniforms.basketGlow=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vCourtPoint;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vCourtPoint=(modelMatrix*vec4(transformed,1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vCourtPoint;
uniform float courtLacquer;
uniform sampler2D courtBoards;
uniform vec4 basketGlow;`).replace(`#include <opaque_fragment>`,`
        if(courtLacquer>0.0 && abs(vCourtPoint.x)<14. && abs(vCourtPoint.z)<7.5){
          vec3 eye=normalize(cameraPosition-vCourtPoint);
          vec3 bounce=reflect(-eye,vec3(0.,1.,0.));
          vec2 ceiling=vCourtPoint.xz+bounce.xz*(7.6/max(.075,bounce.y));
          vec2 cell=abs(mod(ceiling+vec2(3.1,3.4),vec2(6.2,6.8))-vec2(3.1,3.4));
          float strip=(1.-smoothstep(1.07,1.42,cell.x))*(1.-smoothstep(.03,.32,abs(cell.y-.22)));
          float halo=(1.-smoothstep(1.15,2.0,cell.x))*(1.-smoothstep(.1,.93,cell.y));
          float roof=(1.-smoothstep(15.,19.,abs(ceiling.x)))*(1.-smoothstep(10.,14.,abs(ceiling.y)));
          float fresnel=.055+.43*pow(1.-clamp(eye.y,0.,1.),2.);
          float grain=clamp(.62+.45*diffuseColor.r,.62,1.);
          vec3 reflected=vec3(1.,.9,.75)*roof*(.84*strip+.44*halo);
          if(bounce.z<-.02){
            float d=(-8.505-vCourtPoint.z)/bounce.z;
            vec2 board=vCourtPoint.xy+d*bounce.xy;
            float row=smoothstep(-.18,.18,board.y)*(1.-smoothstep(.64,.98,board.y));
            if(row>0. && abs(board.x)<15.65){
              vec2 uv=vec2(fract(board.x/10.5+.5),clamp((board.y-.09)/.58,0.,1.));
              reflected+=row*1.9*texture2D(courtBoards,uv,2.5).rgb;
            }
          }
          // Low LED panels cast a short wash across the far sideline and baseline.
          float farSpill=1.-smoothstep(0.,3.0,vCourtPoint.z+7.5);
          float endSpill=smoothstep(10.8,14.,abs(vCourtPoint.x))*(1.-smoothstep(2.,4.3,vCourtPoint.z));
          outgoingLight+=(reflected*fresnel+.21*basketGlow.rgb*basketGlow.a*max(farSpill,endSpill))*grain*courtLacquer;
        }
        #include <opaque_fragment>`)},r}function ah(e,t){let n=t.map(e=>{let t=[[e.torso,e.head,.19,e.kit.body],[e.head,e.head,.115,e.skin]];for(let{hip:n,knee:r,shoe:i,calfColor:a}of e.legs)t.push([i,r,.087,a],[r,n,.112,e.kit.shade]);for(let{arm:n,fore:r,wrist:i,armColor:a}of e.arms)t.push([n,r,.077,a],[r,i,.058,e.skin]);return{root:e.root,parts:t}}),r=n.reduce((e,t)=>e+t.parts.length,0),i=new Jl(1,1),a=new id().copy(i);i.dispose();function o(e,t){let n=new Hs(new Float32Array(r*t),t);return n.setUsage(oi),a.setAttribute(e,n),n}let s=o(`segmentStart`,4),c=o(`segmentEnd`,3),l=o(`segmentInk`,3),u=new Q(a,new ou({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      attribute vec4 segmentStart;
      attribute vec3 segmentEnd,segmentInk;
      varying vec3 ink;
      varying vec2 local,floorPoint;
      varying float segmentLength,intensity;
      vec2 mirrorPoint(vec3 point){
        float height=max(0.,point.y);
        return mix(point.xz,cameraPosition.xz,height/(max(.2,cameraPosition.y)+height));
      }
      void main(){
        vec2 a=mirrorPoint(segmentStart.xyz),b=mirrorPoint(segmentEnd);
        vec2 delta=b-a;
        float len=length(delta),width=segmentStart.w;
        vec2 dir=len>.001?delta/len:vec2(1.,0.);
        float along=mix(-width,len+width,uv.x),crosswise=(uv.y-.5)*2.*width;
        floorPoint=a+dir*along+vec2(-dir.y,dir.x)*crosswise;
        local=vec2(along,crosswise)/width;
        segmentLength=len/width;
        vec3 eye=normalize(cameraPosition-segmentStart.xyz);
        intensity=(.27-.095*eye.y)/(1.+.42*(segmentStart.y+segmentEnd.y));
        ink=segmentInk;
        gl_Position=projectionMatrix*viewMatrix*vec4(floorPoint.x,.008,floorPoint.y,1.);
      }`,fragmentShader:`
      varying vec3 ink;
      varying vec2 local,floorPoint;
      varying float segmentLength,intensity;
      void main(){
        if(abs(floorPoint.x)>14. || abs(floorPoint.y)>7.5)discard;
        float distanceToBone=length(vec2(local.x-clamp(local.x,0.,segmentLength),local.y));
        float alpha=(1.-smoothstep(.13,1.,distanceToBone))*intensity;
        gl_FragColor=vec4(ink,alpha);
        #include <colorspace_fragment>
      }`}));return u.name=`Parquet athlete reflections`,u.frustumCulled=!1,u.renderOrder=-1,e.add(u),function(e){if(u.visible=e,!e)return;let t=0;for(let{root:e,parts:r}of n)if(e.visible)for(let[e,n,i,a]of r){let r=e.matrixWorld.elements,o=n.matrixWorld.elements;s.setXYZW(t,r[12],r[13],r[14],i),c.setXYZ(t,o[12],o[13],o[14]),l.setXYZ(t,a.r,a.g,a.b),t++}a.instanceCount=t;for(let e of[s,c,l])e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0}}var oh=new URL(`ball-leather-DTqUVSB2.webp`,import.meta.url).href,sh=new URL(`ball-bonus-CaxLozmH.webp`,import.meta.url).href,ch=new URL(`ball-relief-C_qsITaT.webp`,import.meta.url).href;function lh(e){let t=new Uint8Array(18432);for(let n=0;n<48;n++){let r=Math.PI*((n+.5)/48-.5),i=Math.sin(r),a=Math.cos(r);for(let r=0;r<96;r++){let o=2*Math.PI*(r+.5)/96,s=a*Math.cos(o),c=a*Math.sin(o),l=Math.min(Math.abs(s),Math.abs(i),Math.abs(Math.abs(s)-.61-.14*i*i+.08*c)),u=q.clamp((l-.008)/.05,0,1),d=e?s>0==i>0?[234,182,80]:[22,139,126]:[201,99,47],f=4*(n*96+r);t[f]=43+(d[0]-43)*u,t[f+1]=29+(d[1]-29)*u,t[f+2]=23+(d[2]-23)*u,t[f+3]=255}}let n=new Vs(t,96,48);return n.colorSpace=ei,n.wrapS=jn,n.magFilter=Ln,n.minFilter=zn,n.generateMipmaps=!0,n.needsUpdate=!0,n}function uh(e=!1,t){let n=lh(e),r=new Vs(new Uint8Array([128,128,128,255]),1,1);r.needsUpdate=!0;let i=new cu({map:n,bumpMap:r,roughness:.66,bumpScale:.0014});i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float edge=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),2.);
      float overhead=smoothstep(-.25,.75,normal.y-.38*normal.x);
      outgoingLight*=1.-.24*edge*(1.-overhead);
      outgoingLight+=vec3(.54,.31,.13)*edge*overhead;
      #include <opaque_fragment>`)};let a=new _a;if(i.onBeforeRender=(e,t,n,r,i)=>{let o=i?.userData?.trueMatrixWorld;o&&n?.matrixWorldInverse&&(a.multiplyMatrices(n.matrixWorldInverse,o),i.normalMatrix.getNormalMatrix(a))},typeof document>`u`)return i.addEventListener(`dispose`,()=>{n.dispose(),r.dispose()}),i;let o=new Bu,s=!1,c=o.load(e?sh:oh,e=>{s||(e.colorSpace=ei,e.wrapS=jn,i.map=e,n.dispose(),i.needsUpdate=!0,t?.())}),l=o.load(ch,e=>{s||(e.wrapS=jn,i.bumpMap=e,r.dispose(),i.needsUpdate=!0,t?.())});return i.addEventListener(`dispose`,()=>{s=!0,i.map===n&&n.dispose(),i.bumpMap===r&&r.dispose(),l.dispose(),c.dispose()}),i}function dh(e,t,n,r){let i=new Ga,a=[],o=(e,t,n,r,i,o)=>a.push(new _a().makeScale(r,i,o).setPosition(e,t,n));for(let e of[-1,1]){o(e*.115,.8,0,.043,.045,1.52),o(e*.18,.19,0,.045,.04,1.53);for(let t of[-1,1])o(e*.17,.47,t*.74,.055,.85,.055);o(0,.19,e*.74,.4,.045,.05)}let s=new Xs(new Ec,new cu({color:`#88969a`,metalness:.58,roughness:.38}),a.length);a.forEach((e,t)=>s.setMatrixAt(t,e)),i.add(s);let c=Array.from({length:5},(e,a)=>{let o=new Q(t,a===4?r:n);return o.position.set(0,H,Oe(a)),o.rotation.set(.4,a*1.2,.37),i.add(o),o});return i.visible=!1,e.add(i),e=>{if(i.visible=!!e,!e)return;let t=e.nextLayout||e.layout;i.position.set(t.x,0,t.z),i.rotation.y=t.yaw;for(let t=0;t<5;t++)c[t].visible=!!e.nextLayout||t>=e.ball;return i.position}}var fh=new URL(`athlete-faces-CvFn-vEM.webp`,import.meta.url).href,ph=new URL(`athlete-complexion-Ca3PrKh-.webp`,import.meta.url).href,mh=new WeakMap,hh;function gh(e){let t=e*e,n=new Float32Array(t),r=new Uint8Array(t*4),i=51254;function a(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}let o=(t,n)=>(n&e-1)*e+(t&e-1);for(let e=0;e<t;e++)n[e]=(a()-.5)*.1;for(let t=0;t<450;t++){let t=a()*e,r=a()*e,i=.65+a()*1.15;for(let e=-3;e<=3;e++)for(let a=-3;a<=3;a++){let s=Math.floor(t)+e,c=Math.floor(r)+a,l=((s-t)**2+(c-r)**2*.77)/(i*i);n[o(s,c)]-=.42*Math.exp(-l*1.9)}}for(let t=0;t<e;t++)for(let i=0;i<e;i++){let e=o(i,t),a=e*4;r[a]=128+Math.round(96*(n[o(i-1,t)]-n[o(i+1,t)])),r[a+1]=128+Math.round(96*(n[o(i,t-1)]-n[o(i,t+1)])),r[a+2]=Math.max(0,Math.min(255,Math.round(135+122*n[e]))),r[a+3]=255}return r}function _h(e){if(mh.has(e))return mh.get(e);hh??(hh=gh(128));let t=new Vs(hh,128,128);return t.wrapS=t.wrapT=jn,t.minFilter=zn,t.magFilter=Ln,t.generateMipmaps=!0,t.needsUpdate=!0,mh.set(e,t),t}function vh(e,t,n,r,i=1,a=`.30`){e.uniforms.skinGrain={value:_h(t)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vSkinSurface;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
      vSkinSurface=vec2(position.x+.71*position.z,position.y+.35*position.z)*${(i*16).toFixed(3)};`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D skinGrain; varying vec2 vSkinSurface;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
      float exposedSkin=clamp(${n},0.,1.);
      float skinSheen=clamp(${r},0.,1.);
      vec3 dermis=texture2D(skinGrain,vSkinSurface).rgb;
      float pore=dermis.b-.50;
      // 1.56: matte skin, 0.78-0.92; pores stay a touch rougher than the planes.
      roughnessFactor=mix(roughnessFactor,clamp(.86-.07*skinSheen-.10*pore,.78,.92),exposedSkin);
      diffuseColor.rgb*=1.+exposedSkin*pore*vec3(.16,.22,.25);`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      // The projected tangent bases follow the skinned geometry through motion.
      vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition);
      vec2 ux=dFdx(vSkinSurface),uy=dFdy(vSkinSurface);
      vec3 along=sx*uy.y-sy*ux.y,across=sy*ux.x-sx*uy.x;
      float orientation=sign(ux.x*uy.y-ux.y*uy.x);
      along*=inversesqrt(max(dot(along,along),1e-16))*orientation;
      across*=inversesqrt(max(dot(across,across),1e-16))*orientation;
      vec2 slopes=(dermis.rg-vec2(128./255.))*.64;
      normal=normalize(normal+exposedSkin*(slopes.x*along+slopes.y*across));`).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
      // Skin's dielectric surface reflects less evenly than polished plastic.
      material.specularColor*=mix(1.,mix(.55,.85,skinSheen),exposedSkin);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        // Skin scatters warm light close to the light/shadow boundary. Use
        // the received fill so skin in a shaded outdoor court stays shaded.
        float terminator=1.-smoothstep(.02,.58,abs(dot(normal,directionalLights[0].direction)));
        reflectedLight.indirectDiffuse*=1.+exposedSkin*terminator*vec3(.125,.035,.006);
        // A clamped warm back-light keeps the unlit side of skin from going grey.
        float skinBack=clamp(-dot(normal,directionalLights[0].direction),0.,1.);
        reflectedLight.indirectDiffuse+=exposedSkin*skinBack*skinBack*vec3(.075,.032,.012)*material.diffuseColor;
        // 1.56 subsurface: red light wraps further round the body than blue,
        // so the terminator reads as flesh rather than painted plastic.
        float skinNoL=dot(normal,directionalLights[0].direction);
        vec3 skinWrap=max(vec3(0.),(vec3(skinNoL)+vec3(.50,.24,.14))/vec3(1.50,1.24,1.14))-max(skinNoL,0.);
        reflectedLight.directDiffuse+=exposedSkin*.75*skinWrap*directionalLights[0].color*BRDF_Lambert(material.diffuseColor);
        // Light passing through thin tissue toward the camera (ears, nose,
        // fingers): the scattering lobe of the three.js SSS example.
        vec3 skinView=normalize(vViewPosition);
        float skinThrough=pow(clamp(dot(skinView,-normalize(directionalLights[0].direction+normal*.38)),0.,1.),3.);
        float skinThin=clamp(${a},0.,1.);
        reflectedLight.directDiffuse+=exposedSkin*skinThin*(skinThrough*.9+.10*skinBack)*directionalLights[0].color*vec3(.62,.19,.07)*material.diffuseColor;
      #endif`)}var yh={color:{value:new X(`#cfe5ff`)},strength:{value:.3},wrap:{value:.35}};function bh(e){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vAthleteHeight;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      #ifdef USE_INSTANCING
        vAthleteHeight=(modelMatrix*instanceMatrix*vec4(transformed,1.)).y;
      #else
        vAthleteHeight=(modelMatrix*vec4(transformed,1.)).y;
      #endif`),e.uniforms.athleteRimColor=yh.color,e.uniforms.athleteRimStrength=yh.strength,e.uniforms.athleteWrap=yh.wrap,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 athleteRimColor; uniform float athleteRimStrength; uniform float athleteWrap; varying float vAthleteHeight;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        // Wrapped diffuse, (N.L+w)/(1+w), softens the terminator on limbs and kit.
        float keyNoL=dot(normal,directionalLights[0].direction);
        float keyWrap=max(0.,(keyNoL+athleteWrap)/(1.+athleteWrap))-max(0.,keyNoL);
        reflectedLight.directDiffuse+=.6*keyWrap*directionalLights[0].color*BRDF_Lambert(material.diffuseColor);
      #endif
      // 1.56: the floor hides part of the sky from shins and shoes, and the
      // space between the legs. Darken the fill toward the ground.
      float athleteFloor=mix(.50,1.,smoothstep(.02,1.05,vAthleteHeight));
      reflectedLight.indirectDiffuse*=athleteFloor;
      reflectedLight.indirectSpecular*=athleteFloor;`).replace(`#include <opaque_fragment>`,`
      float athleteEdge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      outgoingLight+=athleteEdge*athleteEdge*athleteEdge*athleteRimColor*athleteRimStrength;
      #include <opaque_fragment>`)}function xh(e){if(e.userData.athleteLight)return e;e.userData.athleteLight=!0;let t=e.onBeforeCompile,n=e.customProgramCacheKey,r=n===as.prototype.customProgramCacheKey;return e.onBeforeCompile=function(e,n){t.call(this,e,n),bh(e)},e.customProgramCacheKey=function(){return(r?t.toString():n.call(this))+`|athlete-light`},e}var Sh={strength:{value:.55}};function Ch(e){e.uniforms.fabricSheenStrength=Sh.strength,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float fabricSheenStrength;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      vec3 clothView=normalize(vViewPosition);
      float clothNoV=clamp(dot(normal,clothView),0.,1.);
      vec3 clothTint=mix(vec3(1.),material.diffuseColor/max(max(material.diffuseColor.r,material.diffuseColor.g),max(material.diffuseColor.b,.04)),.45)*fabricSheenStrength;
      #if NUM_DIR_LIGHTS > 0
        vec3 clothL=directionalLights[0].direction;
        vec3 clothH=normalize(clothL+clothView);
        float clothNoL=clamp(dot(normal,clothL),0.,1.),clothNoH=clamp(dot(normal,clothH),0.,1.);
        float clothInv=1./(.62*.62);
        float clothSin2=max(1.-clothNoH*clothNoH,.0078125);
        float clothD=(2.+clothInv)*pow(clothSin2,clothInv*.5)/(2.*PI);
        float clothV=clamp(1./(4.*(clothNoL+clothNoV-clothNoL*clothNoV)),0.,1.);
        reflectedLight.directSpecular+=clothTint*clothD*clothV*clothNoL*directionalLights[0].color*.5;
      #endif
      #if defined( RE_IndirectDiffuse )
        reflectedLight.indirectSpecular+=clothTint*pow(1.-clothNoV,4.)*.20*irradiance;
      #endif`)}function wh(e){if(e.userData.fabricSheen)return e;e.userData.fabricSheen=!0;let t=e.onBeforeCompile,n=e.customProgramCacheKey,r=n===as.prototype.customProgramCacheKey;return e.onBeforeCompile=function(e,n){t.call(this,e,n),Ch(e)},e.customProgramCacheKey=function(){return(r?t.toString():n.call(this))+`|fabric-sheen`},e}function Th(e,t,n,r,i){return e.customProgramCacheKey=()=>`athlete-limb-`+t+`-`+r,e.onBeforeCompile=(e,a)=>{let o=`
      attribute vec4 bendRotation;
      attribute vec3 limbWeight;
      attribute vec4 limbStyle;
      // Bending shortens and thickens the upper muscle belly. Include the
      // slope of that displacement so the moving highlight follows the shape.
      vec2 muscleProfile(float y){
        float span=${n?`.128`:`.14`};
        float u=(y+${n?`.187`:`.295`})/span;
        float cap=max(0.,1.-u*u);
        float lift=clamp(1.-bendRotation.w*bendRotation.w,0.,1.);
        return vec2(cap*cap,-4.*u*cap/span)*lift;
      }
      const vec2 muscleGain=vec2(${n?`.09,.23`:`.05,.10`});
      vec3 turn(vec3 p,vec4 q){
        return p + 2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);
      }
      vec3 turnLimb(vec3 p){
        vec4 q=normalize(mix(vec4(0.,0.,0.,1.),bendRotation,limbWeight.x));
        return turn(p,q);
      }
      ${n?`
      attribute vec4 inverseShoulder;
      vec3 collarAnchor(vec3 p){
        return turn(p, normalize(mix(vec4(0.,0.,0.,1.),inverseShoulder,limbWeight.z)));
      }
      vec3 flexElbow(vec3 p,vec3 hinge){
        // A rational quadratic fillet joins the straight humerus to the
        // straight ulna with matching tangents. Their ends remain rigid.
        float span=${I.arm.elbowBlend}, y=p.y-hinge.y;
        float t=clamp(.5-.5*y/span,0.,1.), u=1.-t;
        vec4 q=normalize(mix(vec4(0.,0.,0.,1.),bendRotation,t));
        vec3 up=vec3(0.,1.,0.), lower=turn(-up,bendRotation);
        float halfCos=sqrt(max(.00001,(1.-lower.y)*.5));
        vec3 arc=span*(u*u*up+t*t*lower)/(u*u+2.*u*t*halfCos+t*t);
        vec3 radial=vec3(p.x,0.,p.z);
        // Soft tissue on the inside of the elbow compresses as the forearm
        // approaches the biceps. Keep the hard outside contour of the ulna.
        vec2 inner=lower.xz/max(length(lower.xz),.0001);
        float fold=.38*(1.-halfCos*halfCos)*4.*t*u;
        radial.xz-=inner*max(0.,dot(radial.xz,inner))*fold;
        // The subcutaneous tip of the ulna stays nearer the bony hinge
        // than the soft tissue in the elbow crease.
        float olecranon=smoothstep(-.012,.041,-dot(radial.xz,inner));
        arc=mix(arc,turn(up*clamp(y,-span,span),q),.50*olecranon*4.*t*u);
        return hinge+arc+up*max(y-span,0.)+lower*max(-y-span,0.)+turn(radial,q);
      }
      vec3 elbowNormal(vec3 p,vec3 n,vec3 hinge){
        if(abs(p.y-hinge.y)>=${I.arm.elbowBlend} || bendRotation.w>.999)return turnLimb(n);
        // Differentiate along the surface so the highlight follows the
        // olecranon and the compressed inner crease in any bending plane.
        vec3 reference=abs(n.y)<.9?vec3(0.,1.,0.):vec3(1.,0.,0.);
        vec3 along=normalize(cross(n,reference)),across=normalize(cross(n,along));
        vec3 center=flexElbow(p,hinge);
        vec3 dx=flexElbow(p+along*.001,hinge)-center;
        vec3 dy=flexElbow(p+across*.001,hinge)-center;
        return normalize(cross(dx,dy));
      }`:``}
    `;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
`+o).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec3 hinge=vec3(0.,${t},0.);
        transformed.xz*=(1.+muscleGain*muscleProfile(position.y).x)*limbStyle.w;
        ${n?``:`// 1.56: keep the knee's volume as it folds; linear blending alone
        // pinches the joint into a rigid tube.
        // Squared by hand: pow() of a negative base is undefined in GLSL ES.
        float kneeSpan=(position.y-hinge.y)/.085;
        float kneeZone=exp(-kneeSpan*kneeSpan);
        transformed.xz*=1.+.12*kneeZone*clamp(1.-bendRotation.w*bendRotation.w,0.,1.);`}
        transformed=${n?`collarAnchor(flexElbow(transformed,hinge))`:`turnLimb(transformed-hinge)+hinge`};`),i&&(e.uniforms.inkAtlas={value:i},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float shoulderInk; varying vec4 vShoulderInk;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
          // Project in rest space. Both the ink and its highlights follow the shoulder joint.
          vec2 radial=position.xz/max(length(position.xz),.001);
          radial.x*=sign(shoulderInk);
          vShoulderInk=vec4(dot(radial,vec2(-.50,.866)),dot(radial,vec2(.866,.50)),
            (.050-position.y)/.374,abs(shoulderInk));`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D inkAtlas; varying vec4 vShoulderInk;`).replace(`#include <color_fragment>`,`#include <color_fragment>
          float piece=clamp(vShoulderInk.w-1.,0.,1.);
          vec2 uvInk=vec2((piece+.5+.49*clamp(vShoulderInk.x,-1.,1.))*.5,clamp(1.-vShoulderInk.z,0.,1.));
          float stamp=texture2D(inkAtlas,uvInk).a*smoothstep(-.20,.34,vShoulderInk.y)*step(.5,vShoulderInk.w);
          diffuseColor.rgb*=mix(vec3(1.),vec3(.22,.36,.39),stamp*.85);`)),r&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vLimbSkin;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vLimbSkin;`),vh(e,a,`vLimbSkin.x`,`vLimbSkin.y`,1,`.22`),e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
          vec2 profile=muscleProfile(position.y);
          vec2 stretch=(1.+muscleGain*profile.x)*limbStyle.w;
          objectNormal.xz/=stretch;
          objectNormal.y-=dot(objectNormal.xz,position.xz*muscleGain*profile.y*limbStyle.w);
          objectNormal=${n?`collarAnchor(elbowNormal(vec3(position.x*stretch.x,position.y,position.z*stretch.y),objectNormal,vec3(0.,${t},0.)))`:`turnLimb(objectNormal)`};`).replace(`#include <color_vertex>`,`#include <color_vertex>
          float jointWarmth=1.-smoothstep(.012,.095,abs(position.y-float(${t})));
          vec3 skin=instanceColor.rgb*mix(vec3(1.),vec3(1.035,.94,.91),jointWarmth);
          float sleeve=step(.001,distance(limbStyle.rgb,instanceColor.rgb))*limbWeight.y;
          // Damp shoulder caps and the ridge of the forearm pick up broader highlights.
          // The knit sleeve remains rough, including around a flexing elbow.
          float shoulder=1.-smoothstep(.04,.21,abs(position.y+.045));
          float extensor=smoothstep(.05,.90,abs(normal.z))*(1.-shoulder);
          vLimbSkin=vec2(1.-sleeve,${n?`clamp(.25+.65*shoulder+.34*extensor,0.,1.)`:`.24+.27*extensor`});
          vColor.rgb=color.rgb*mix(skin,limbStyle.rgb,sleeve);`))},e}function Eh(e,t){let n=new Hs(new Float32Array(t*4),4).setUsage(oi);for(let e=0;e<t;e++)n.setW(e,1);e.setAttribute(`bendRotation`,n),e.setAttribute(`limbStyle`,new Hs(new Float32Array(t*4),4));let r=e.userData.hinge,i=e.userData.limb===`arm`,a;if(i){let n=new Hs(new Float32Array(t*4),4).setUsage(oi);for(let e=0;e<t;e++)n.setW(e,1);e.setAttribute(`inverseShoulder`,n),e.setAttribute(`shoulderInk`,new Hs(new Float32Array(t),1)),a=new Sc(y())}let o=Th(new cu({vertexColors:!0,roughness:.83}),r,i,!0,a),s=Th(new uu({depthPacking:$r}),r,i,!1);return o.addEventListener(`dispose`,()=>{s.dispose(),a?.dispose()}),{material:o,depth:s}}var Dh=Object.freeze({league:{backdrop:{gain:.92,tint:`#fff2e2`,haze:`#151c27`,hazeAlpha:.26},athleteEnv:.42,exposure:1.1,key:1.22,sky:1.7,rim:`#cfe5ff`,rimStrength:.46,env:{top:`#202c3a`,bottom:`#0d1218`,strip:`#fff1da`,level:4.2,strips:4,height:.62}},dock:{backdrop:{gain:.93,tint:`#fff4e6`,haze:`#bccfd8`,hazeAlpha:.4},athleteEnv:.55,exposure:1.06,key:1.1,sky:1.3,rim:`#fff1d6`,rimStrength:.22,env:{top:`#9fbccb`,bottom:`#4a5658`,strip:`#fff5e2`,level:2.4,strips:3,height:.42}},dusk:{backdrop:{gain:.88,tint:`#ffd6c4`,haze:`#d7a2a6`,hazeAlpha:.44},athleteEnv:.5,exposure:1.06,key:1.1,sky:1.3,rim:`#ffd2b5`,rimStrength:.3,env:{top:`#c59aa8`,bottom:`#4b4250`,strip:`#ffc896`,level:2.6,strips:3,height:.3}},valley:{backdrop:{gain:.94,tint:`#fff3e0`,haze:`#d2dde2`,hazeAlpha:.34},athleteEnv:.55,exposure:1.03,key:1.06,sky:1.12,rim:`#fff0d4`,rimStrength:.22,env:{top:`#b9cfdc`,bottom:`#6b604c`,strip:`#fff0d4`,level:2.2,strips:3,height:.45}},street:{backdrop:{gain:.86,tint:`#e4ebff`,haze:`#596d8a`,hazeAlpha:.3},athleteEnv:.38,exposure:1.1,key:1.2,sky:1.9,rim:`#c8e6ff`,rimStrength:.32,env:{top:`#3d5271`,bottom:`#272c33`,strip:`#ffe2b8`,level:3.4,strips:4,height:.4}},harbor:{backdrop:{gain:.9,tint:`#fff0dc`,haze:`#93a8bd`,hazeAlpha:.36},athleteEnv:.4,exposure:1.1,key:1.16,sky:1.65,rim:`#ffe7c2`,rimStrength:.32,env:{top:`#435b78`,bottom:`#2a3138`,strip:`#ffd7a1`,level:3.4,strips:4,height:.38}},roof:{backdrop:{gain:.9,tint:`#ffe4da`,haze:`#d69a8c`,hazeAlpha:.4},athleteEnv:.5,exposure:1.1,key:1.14,sky:1.62,rim:`#bfe0ff`,rimStrength:.3,env:{top:`#8e86a6`,bottom:`#3e4352`,strip:`#ffe3c0`,level:2.8,strips:4,height:.3}},promenade:{backdrop:{gain:.9,tint:`#ffe9d8`,haze:`#c9ced4`,hazeAlpha:.42},athleteEnv:.45,exposure:1.08,key:1.18,sky:1.58,rim:`#ffd8a8`,rimStrength:.38,env:{top:`#36587a`,bottom:`#29333e`,strip:`#ffe1b3`,level:3.3,strips:4,height:.38}},galilee:{backdrop:{gain:.86,tint:`#ffefdc`,haze:`#4c4139`,hazeAlpha:.3},athleteEnv:.44,exposure:1.09,key:1.21,sky:1.52,rim:`#d9ecff`,rimStrength:.44,env:{top:`#2b2622`,bottom:`#121417`,strip:`#fff0d6`,level:4,strips:4,height:.58}}});function Oh({mode:e,roof:t,venue:n}){return t?`roof`:n?.promenade?`promenade`:n?.galilee?`galilee`:n?.harbor?`harbor`:n?.type===`street`?`street`:n?`valley`:e===`glass`?`dusk`:e===`rush`?`dock`:`league`}var kh=Object.freeze({floor:.32,ball:.54,metal:.5,glass:.22});function Ah(e,t,n){if(e.envMap!==t){let n=!e.envMap!=!t;e.envMap=t,n&&(e.needsUpdate=!0)}e.isMeshPhongMaterial?(e.combine=2,e.reflectivity=n):e.envMapIntensity=n}function jh(e){let t=new eo,n=[],r=[],i=new Xl(40,24,12),a=new X(e.top),o=new X(e.bottom),s=new X,c=i.attributes.position,l=new Float32Array(c.count*3);for(let e=0;e<c.count;e++){let t=q.smoothstep(c.getY(e)/40,-.25,.55);s.copy(o).lerp(a,t).toArray(l,e*3)}i.setAttribute(`color`,new Po(l,3));let u=new Ds({vertexColors:!0,side:1,fog:!1,toneMapped:!1});t.add(new Q(i,u)),n.push(i),r.push(u);let d=new Ec(22,1.2,2.6),f=new Ds({color:new X(e.strip).multiplyScalar(e.level),fog:!1,toneMapped:!1});n.push(d),r.push(f);for(let n=0;n<e.strips;n++){let r=new Q(d,f),i=(n-(e.strips-1)/2)*12;r.position.set(0,40*e.height,i),r.lookAt(0,0,i*.4),t.add(r)}return{scene:t,dispose(){for(let e of n)e.dispose();for(let e of r)e.dispose()}}}function Mh(e,t=64){let n=new Map;function r(r){let i=n.get(r);if(i)return i;let a=performance.now(),o=jh((Dh[r]||Dh.league).env),s=new Jd(e),c=s.fromScene(o.scene,0,.1,100,{size:t});return s.dispose(),o.dispose(),i={texture:c.texture,target:c,ms:performance.now()-a},n.set(r,i),i}return{get:r,dispose(){for(let{target:e}of n.values())e.dispose();n.clear()}}}function Nh(e,t,n,r){let i=e.shadowMap;i.enabled=!0,t.shadow.intensity=n?r:0,i.autoUpdate=!!n,n&&(i.needsUpdate=!0)}var Ph=.84,Fh=.7;function Ih(e,t,n,r,i=e.length){for(let e=0;e<i;e++)r[e].x=0,r[e].z=0;for(let a=0;a<i;a++){let o=e[a];for(let s=a+1;s<i;s++){let i=e[s],c=i.x-o.x,l=i.z-o.z,u=Math.hypot(c,l),d=a===t||s===t||n(a)||n(s)?Ph:Fh;if(u>=d)continue;u<1e-4?(c=1,l=0):(c/=u,l/=u);let f=d-u,p=a===t?0:s===t?1:.5,m=1-p;r[a].x-=c*f*p,r[a].z-=l*f*p,r[s].x+=c*f*m,r[s].z+=l*f*m}}return r}var Lh=new _a,Rh=new _a,zh=new Y;function Bh(e,t,n,r){t.updateMatrix(),Lh.makeRotationFromQuaternion(n.quaternion).transpose(),zh.set(.198*r/(.335*t.scale.x),1,.9),Rh.copy(t.matrix).scale(zh),e.copy(t.matrix).invert().multiply(Lh).multiply(Rh)}var Vh=`
        vec2 t=clamp((vec2(abs(position.x),position.y)-vec2(.10,-.22))/vec2(.31,.57),0.,1.);
        vec2 influence=t*t*(3.-2.*t);
        vec2 slope=6.*t*(1.-t)/vec2(.31,.57);
        vec3 gradient=vec3(sign(position.x)*slope.x*influence.y,influence.x*slope.y,0.);
        vec3 travel=position.x<0.?jerseyShoulders[0]:jerseyShoulders[1];
        // The lowest rows sit inside the shorts even when the chest rolls.
        // Across the abdomen the cloth gradually takes on the ribcage rotation.
        float q=clamp((position.y+.275)/.50,0.,1.);
        float hem=1.-q*q*(3.-2.*q);
        vec3 delta=(jerseyWaist*vec4(position,1.)).xyz-position;`;function Hh(e,t,n,r){e.uniforms.jerseyShoulders={value:t},e.uniforms.jerseyWaist={value:n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
    uniform vec3 jerseyShoulders[2];
    uniform mat4 jerseyWaist;`),e.vertexShader=r?e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>${Vh}
        mat3 stretch=mat3(1.)+(mat3(jerseyWaist)-mat3(1.))*hem;
        stretch[0]+=travel*gradient.x;
        stretch[1]+=travel*gradient.y-delta*(6.*q*(1.-q)/.50);
        // Cofactors rotate the normal with the same local cloth deformation.
        objectNormal=objectNormal.x*cross(stretch[1],stretch[2])
                    +objectNormal.y*cross(stretch[2],stretch[0])
                    +objectNormal.z*cross(stretch[0],stretch[1]);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        transformed+=delta*hem+travel*(influence.x*influence.y);`):e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>${Vh}
        transformed+=delta*hem+travel*(influence.x*influence.y);`)}function Uh(){let e=[new Y,new Y],t=new _a,n=new cu({vertexColors:!0,roughness:.86});n.onBeforeCompile=(n,r)=>{n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying float vNeckSkin;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
        vNeckSkin=1.-step(.0001,distance(uv,vec2(.5,.994)));`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vNeckSkin;`),vh(n,r,`vNeckSkin`,`.37`,.6),Hh(n,e,t,!0)};let r=new uu({depthPacking:$r});return r.onBeforeCompile=n=>Hh(n,e,t,!1),r.customProgramCacheKey=()=>`moving-jersey-depth`,{material:n,depth:r,shoulders:e,waist:t}}function Wh(e){let t=e?fn.portrait:fn.court,n=new Xo;return n.setAttribute(`position`,new Z(t.points.map(e=>e*1e-4),3)),n.setAttribute(`normal`,new Fo(t.normals,3,!0)),n.setAttribute(`cloth`,new Io(t.cloth,4,!0)),n.setIndex(t.indices),n}function Gh(e,t,n,r){for(let n of[`leftHip`,`rightHip`]){let r=new Hs(new Float32Array(t*4),4).setUsage(oi);for(let e=0;e<t;e++)r.setW(e,1);e.setAttribute(n,r)}e.setAttribute(`piping`,new Hs(new Float32Array(t*4),4)),e.setAttribute(`panelColor`,new Hs(new Float32Array(t*3),3));let i=new da(n);i.wrapS=i.wrapT=jn;let a={value:0};function o(){i.needsUpdate=!0,a.value=1,r?.()}n.naturalWidth?(i.needsUpdate=!0,a.value=1):n.complete||n.addEventListener(`load`,o,{once:!0});function s(e,t){return e.customProgramCacheKey=()=>`rim-shorts-`+t,e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec4 leftHip, rightHip, cloth;
        attribute vec4 piping;
        vec3 rotatedDelta(vec3 p, vec4 q) {
          return 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p);
        }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          transformed.x *= mix(piping.w, 1.0, clamp(cloth.x+cloth.y,0.0,1.0));
          transformed += cloth.x * rotatedDelta(position - vec3(-0.123,0.,0.), leftHip)
                       + cloth.y * rotatedDelta(position - vec3( 0.123,0.,0.), rightHip);`),t&&(e.uniforms.knitGrain={value:i},e.uniforms.knitReady=a,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
            attribute vec3 panelColor;
            varying vec3 vCut, vStripe, vPanel;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
          objectNormal += cloth.x * rotatedDelta(normal,leftHip) + cloth.y * rotatedDelta(normal,rightHip);`).replace(`#include <color_vertex>`,`#include <color_vertex>
          vCut=position;
          vStripe=piping.rgb;
          vPanel=panelColor*cloth.w;
          vColor.rgb=instanceColor.rgb*cloth.w;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
            uniform sampler2D knitGrain;
            uniform float knitReady;
            varying vec3 vCut, vStripe, vPanel;`).replace(`#include <color_fragment>`,`#include <color_fragment>
            // Printed from the flat cutting pattern so it moves with the leg.
            float flank=abs(vCut.x);
            float taper=smoothstep(.015,.275,-vCut.y);
            float cut=flank-mix(.180,.149,taper)+.004*sin(6.283*taper);
            float aa=max(.0012,fwidth(cut));
            float panel=smoothstep(-aa,aa,cut);
            float stitch=1.-smoothstep(.0016-aa,.0016+aa,abs(cut));
            // Widen the inserts toward the split hem to continue the jersey side panels.
            float stripeWidth=mix(.016,.039,taper);
            float inset=1.-smoothstep(stripeWidth-aa,stripeWidth+aa,abs(cut-.010-stripeWidth));
            float height=vCut.y+.276-.017*smoothstep(.19,.224,flank);
            float hemAA=max(.001,fwidth(height));
            float hem=1.-smoothstep(.006-hemAA,.006+hemAA,abs(height-.012));
            float belt=smoothstep(-.004,.004,vCut.y);
            diffuseColor.rgb=mix(diffuseColor.rgb,vPanel,panel*(1.-belt))*(1.-.12*belt);
            diffuseColor.rgb=mix(diffuseColor.rgb,vStripe,max(hem,inset*(1.-belt)));
            diffuseColor.rgb=mix(diffuseColor.rgb,mix(vStripe,vec3(.82),.55),stitch*(1.-belt));
            // Follow the fabric's original panel coordinates through both hips.
            vec2 clothUV=vec2(.50+1.64*vCut.x+.42*vCut.z,.12+3.08*(vCut.y+.251));
            float relief=texture2D(knitGrain,clothUV).g-.5;
            diffuseColor.rgb*=1.+.64*relief*knitReady*(1.-belt);
            float elastic=.5+.5*cos(900.*vCut.x);
            float rows=min(abs(vCut.y-.008),abs(vCut.y-.026));
            float seam=1.-smoothstep(.0007,.0017+fwidth(vCut.y),rows);
            diffuseColor.rgb*=1.-belt*(.11*elastic*(1.-smoothstep(.0005,.004,fwidth(vCut.x)))
                                     +.13*seam*(1.-smoothstep(.001,.005,fwidth(vCut.y))));`))},e}let c=s(new cu({roughness:.88}),!0),l=s(new uu({depthPacking:$r}),!1);return c.addEventListener(`dispose`,()=>{n.removeEventListener(`load`,o),i.dispose(),l.dispose()}),{material:c,depth:l}}var{scalp:Kh}=pn,qh=new Uint16Array(Uint8Array.from(atob(Kh.radii),e=>e.charCodeAt(0)).buffer),{lerp:Jh,smoothstep:Yh}=q,Xh=2*Math.PI,Zh=[[0,.092],[.17,.101],[.28,.093],[.37,.066],[.415,.047],[.444,.034],[.472,.048],[.545,.046],[.604,.019],[.76,-.015],[1,-.026]];function Qh(e){let t=Math.acos(Math.cos(e))/Math.PI,n=Math.max(1,Zh.findIndex(([e])=>e>=t)),[r,i]=Zh[n-1],[a,o]=Zh[n];return Jh(i,o,Yh(t,r,a))}function $h(e,t){let n=q.clamp((e-Kh.yMin)/Kh.step,0,qh.length/Kh.sectors-1),r=(t/Xh%1+1)%1*Kh.sectors,i=Math.floor(r),a=Math.floor(n),o=e=>Jh(qh[e*Kh.sectors+i],qh[e*Kh.sectors+(i+1)%Kh.sectors],r-i);return 1e-4*Jh(o(a),o(Math.min(a+1,qh.length/Kh.sectors-1)),n-a)}var eg=Array.from({length:76},(e,t)=>{let n=(t+.5)/76,r=Math.sqrt(1-n*n),i=t*2.39996323+.09*Math.sin(t*2);return{x:r*Math.sin(i),y:n,z:r*Math.cos(i)}});function tg(e,t,n){let r=1/0;for(let i of eg){let a=(e-i.x)**2+(t-i.y)**2+(n-i.z)**2;r=Math.min(r,a)}return Math.exp(-r*62)}function ng(e,t){let n=e===`curls`,r=e===`crop`,i=e===`high-top`,a=t?80:n?44:32,o=t?24:n?12:8,s=[],c=[],l=[],u=[];for(let t=0;t<o;t++){let d=t/o,f=d*Math.PI/2,p=Math.sin(f),m=Math.cos(f);for(let o=0;o<a;o++){let f=o*Xh/a,h=Math.sin(f),g=Math.cos(f),_=Math.max(0,g),v=h*h,y=Yh(d,0,.19),b=n?-.009*_*(.58+.42*Math.sin(8*f+.4)):r?-.0045*_*(.7+.3*Math.cos(5*f-.8)):0,x=Jh(Qh(f)+b+.0017*Math.sin(15*f+.6),.176,p),S=n||r||i?tg(h*m,p,g*m):0,C=.005,w=.006,T=1;if(n){let e=(.5+.5*h)*m;C=.012+.018*S+.011*e,w=.02+.019*S+.011*e,T=.7+.53*S}else if(i)C=.012+.015*Math.sin(Math.PI*d)+.006*S,w=.054+.01*S,T=.75+.39*S;else if(r){let e=.5+.5*Math.cos(10*f+3.4*p+1.2*g);C=.0035+.003*e+.003*S,w=.005+.003*e+.002*S,T=.81+.13*e+.12*S}else if(e===`bun`){let e=Math.cos(f*16+2.3*g+1.8*d);C=.004+.003*(1+e),w=.008,T=.86+.16*e}else if(e===`locs`){let e=Math.cos(12*f+3*Math.sin(d*1.7));C=.006+.005*(1+e),w=.013,T=.88+.2*e}let E=$h(x,f)+m*Jh(-.0015,C,y);if(i){let e=(.112+.007*S)*m**.28;E=Jh(E,Math.max(E,e),Yh(d,.16,.52))}let D=n?.008*h*m*p:0;s.push(h*E,x+p*w+D,g*E);let O=.052*Math.sin(21*f+9*d+Math.sin(13*f-3*d));c.push(T+O,T+.65*O,T+.4*O);let k=v*.53+.25*(1-g)*.5,A=n||r||i,j=A?.55+.52*k:.16+.2*k;if(l.push(Math.round(255*j*(1-Yh(d,0,A?.22:.1)))),t){let e=t*a+o,n=t*a+(o+1)%a;u.push(e-a,n-a,e,n-a,n,e)}}}let d=s.length/3,f=n?.214:i?.235:e===`locs`?.189:e===`bun`?.184:.182;s.push(0,f,0),c.push(1,1,1),l.push(0);for(let e=0;e<a;e++)u.push(d-a+e,d-a+(e+1)%a,d);return rg(s,c,l,u)}function rg(e,t,n,r){let i=new Xo;return i.setAttribute(`position`,new Z(e,3)),i.setAttribute(`color`,new Z(t,3)),i.setAttribute(`hairFade`,new Io(n,1,!0)),i.setIndex(r),i.computeVertexNormals(),i}function ig(e){let t=e?40:18,n=e?17:9,r=[],i=[],a=[],o=[];for(let e=0;e<=n;e++){let s=e*Math.PI/n,c=Math.sin(s),l=Math.cos(s);for(let n=0;n<t;n++){let u=Xh*n/t,d=Math.cos(3*u+s*4.6+.4*Math.sin(2*u-s)),f=c*(1+.085*d),p=.78+.24*d;if(r.push(.005+.069*Math.sin(u)*f,.139+.055*l+.006*Math.cos(u)*f,-.138+.068*Math.cos(u)*f-.012*l),i.push(p,p*.99,p*.96),o.push(0),e){let r=e*t+n,i=e*t+(n+1)%t;a.push(r-t,r,i-t,i-t,r,i)}}}return rg(r,i,o,a)}function ag(e){let t=[],n=[],r=[],i=[],a=e?8:5,o=e?9:5;for(let e=0;e<11;e++){let s=.82+e*(Xh-1.64)/10+.045*Math.sin(e*4.1),c=Math.sin(s),l=Math.cos(s),u=.137+.006*Math.cos(e*2.2),d=$h(u,s)-.004,f=.135+.04*(1-l)*.5+.019*Math.sin(e*4.6+.8),p=t.length/3;for(let l=0;l<o;l++){let m=l/(o-1),h=Math.sin(m*Math.PI),g=s+.11*Math.sin(2.7*m+e)*m,_=Jh(d,$h(.054,g)+.014,Yh(m,0,.57))+.012*h+.006*m,v=Math.sin(g)*_+c*.006*m*m,y=u-f*m,b=Math.cos(g)*_-.014*m*m,x=(.013+.002*Math.sin(e*3.4))*(1-.26*m)*(.82+.18*h)*(l===o-1?.32:1);for(let e=0;e<a;e++){let o=e*Xh/a+m*2.1,s=.82+.17*Math.cos(2*o+l*1.14);if(t.push(v+x*Math.sin(o),y,b+x*Math.cos(o)),n.push(s,s*.98,s*.94),r.push(0),l){let t=p+l*a+e,n=p+l*a+(e+1)%a;i.push(t-a,t,n-a,n-a,t,n)}}}let m=p+(o-1)*a;for(let e=1;e<a-1;e++)i.push(m,m+e+1,m+e)}return rg(t,n,r,i)}function og(e){let t=e?80:40,n=[],r=[],i=[[-.011,.002],[-.01,.0055],[.009,.006],[.012,.002]];for(let e=0;e<i.length;e++)for(let a=0;a<t;a++){let o=a*Xh/t,s=Math.cos(o),c=Math.sin(o),l=.039+.024*s+.009*Math.max(0,s)**2+i[e][0],u=.003+.013*c*c+.017*Math.max(0,-s),d=$h(l,o)+u+i[e][1];if(n.push(c*d,l,s*d),e){let n=e*t+a,i=e*t+(a+1)%t;r.push(n-t,i-t,n,i-t,i,n)}}let a=new Xo;return a.setAttribute(`position`,new Z(n,3)),a.setIndex(r),a.computeVertexNormals(),a}function sg(e=!1){let t={};for(let n of[`crop`,`curls`,`bun`,`locs`,`high-top`]){let r=ng(n,e),i=n===`bun`?ig(e):n===`locs`?ag(e):null,a=i?Um([r,i]):r;i&&(r.dispose(),i.dispose()),a.userData.hair=!0,t[n]=a}return t}var cg=new ad;function lg(e,t){let n=t?gn.portrait:gn.court,r=cg.parse(n[e]);return r.scale(.82,1,1),r.userData.footwear=!0,r}function ug(e,t=!1){return lg(e?`outsole`:`sneaker`,t)}function dg(e=!1){return lg(`shoeOverlay`,e)}function fg(e=!1){let t={};for(let[n,r]of Object.entries(e?mn.portrait:mn.court)){let e=new Xo,i=Float32Array.from(r.points,e=>e*1e-4),a=new Uint8Array(r.shades.length*3);for(let e=0;e<r.shades.length;e++)a.fill(r.shades[e],e*3,e*3+3);e.setAttribute(`position`,new Po(i,3)),e.setAttribute(`normal`,new Fo(r.normals,3,!0)),e.setAttribute(`color`,new Po(a,3,!0)),e.setIndex(r.indices);let o=new Uint8Array(r.shades.length*3);e.setAttribute(`limbWeight`,new Io(o,3,!0));let s=I[n],c=s.upper/-r.hinge,l=s.lower/s.donorLower,u=e.getAttribute(`position`),d=e.getAttribute(`normal`),f=new Y,p=e.getAttribute(`limbWeight`);for(let e=0;e<u.count;e++){let t=u.getX(e),i=u.getY(e),a=i>0?s.radius:i>=r.hinge?c:l,o=i>=r.hinge?i*a:-s.upper+(i-r.hinge)*a,m=n===`arm`?q.smoothstep(i,-.155,-.046):0,h=s.radius*(1-.16*m);u.setXYZ(e,t*h,o,u.getZ(e)*s.radius);let g=n===`arm`?q.clamp((s.elbowBlend-s.upper-o)/(2*s.elbowBlend),0,1):1-q.smoothstep(o,-s.upper-.1,-s.upper+.1);if(p.setX(e,g),p.setY(e,r.weights[2*e+1]/255),n===`arm`){let n=q.smoothstep(o,-.071,.043),r=q.smoothstep(t*h,-.053,.026);p.setZ(e,n*(.23+.77*r))}f.fromBufferAttribute(d,e);let _=q.clamp((i+.155)/.109,0,1),v=n===`arm`?-.16*s.radius*6*_*(1-_)/.109:0,y=f.x/h;f.set(y,(f.y-y*t*v)/a,f.z/s.radius).normalize(),d.setXYZ(e,f.x,f.y,f.z)}e.userData.hinge=-s.upper,e.userData.limb=n,t[n]=e}return t}function pg(e){let t=e.clone(),{position:n,normal:r}=t.attributes;for(let e=0;e<n.count;e++)n.array[3*e]*=-1,r.array[3*e]*=-1;let i=t.index.array;for(let e=0;e<i.length;e+=3){let t=i[e];i[e]=i[e+2],i[e+2]=t}return t}function mg(e=!1){let{arm:t,leg:n}=fg(e),r=hg(e),i=gg(e);return{arm:t,leg:n,sock:r,wrap:i,oppositeArm:pg(t),oppositeLeg:pg(n),oppositeSock:pg(r),oppositeWrap:pg(i)}}function hg(e=!1){return _g(e,`leg`,[[-.386,.002,.82],[-.359,.003,.88],[-.329,.002,.97],[-.293,.003,1],[-.266,.003,.97],[-.248,.004,.95],[-.244,.005,.49],[-.24,.005,.49],[-.236,.005,.98],[-.231,.005,.98],[-.227,.005,.56],[-.223,.005,.56],[-.219,.005,.95],[-.213,.005,.96],[-.21,.002,.81]])}function gg(e=!1){return _g(e,`arm`,e?[[-.206,.001,.65],[-.204,.003,.9],[-.201,.004,1],[-.197,.004,.97],[-.196,.004,.57],[-.193,.004,.57],[-.192,.004,.98],[-.178,.003,.96],[-.175,.003,.86],[-.174,.001,.71]]:[[-.206,.001,.73],[-.201,.004,1],[-.178,.003,.97],[-.174,.001,.73]])}function _g(e,t,n){let{points:r,hinge:i}=(e?mn.portrait:mn.court)[t],a=[];for(let e=0;e<r.length;e+=3){let t=r[e+1];a.length&&a.at(-1).y===t||a.push({y:t,points:[]}),a.at(-1).points.push([r[e]*1e-4,r[e+2]*1e-4])}let o=[],s=[],c=[],l=a[0].points.length;for(let[t,[r,u,d]]of n.entries()){let n=(r+i)*1e4,f=a.findIndex(e=>e.y>=n),p=a[Math.max(0,f-1)],m=a[f],h=m===p?0:(n-p.y)/(m.y-p.y);for(let n=0;n<l;n++){let i=q.lerp(p.points[n][0],m.points[n][0],h),a=q.lerp(p.points[n][1],m.points[n][1],h),f=1+u/Math.hypot(i,a);o.push(i*f,r,a*f);let g=d*(e&&n%2?.95:1);if(s.push(g,g,g),t){let e=(t-1)*l+n,r=(t-1)*l+(n+1)%l;c.push(e,r,e+l,r,r+l,e+l)}}}let u=new Xo;u.setAttribute(`position`,new Z(o,3)),u.setAttribute(`color`,new Z(s,3)),u.setIndex(c),u.computeVertexNormals();let d=I[t];return u.scale(d.radius,d.lower/d.donorLower,d.radius),u.userData.footwear=!0,u}function vg(e,t,n){let{rows:r,cols:i,depths:a}=mn.chest,o=q.clamp((e+.385)/.035,0,r-1),s=Math.min(Math.abs(t)/.04,i-1),c=Math.floor(o),l=Math.floor(s),u=Math.min(l+1,i-1),d=s-l,f=e=>{let t=(e*2+Number(n))*i;return q.lerp(a[t+l],a[t+u],d)};return q.lerp(f(c),f(Math.min(c+1,r-1)),o-c)/180}function yg(e=!1){let t=[],n=[],r=[],i=[],a=[[-.385,.335,.35,0],[-.351,.366,.373,0],[-.316,.37,.381,0],[-.288,.351,.37,0],[-.226,.328,.353,0],[-.12,.339,.382,0],[-.004,.399,.419,0],[.075,.447,.472,.08],[.16,.476,.509,.3],[.22,.484,.511,.49],[.286,.473,.469,.62],[.339,.454,.426,.6],[.392,.424,.362,.48],[.429,.394,.315,.35],[.458,.34,.269,.19],[.488,.26,.234,.12],[.518,.151,.21,0],[.531,.13,.19,0]],o=a.concat([[.548,.121,.185,0],[.568,.114,.18,0],[.591,.112,.177,0],[.613,.11,.169,0],[.636,.103,.151,0],[.655,.092,.126,0]]),s=e?36:24;function c(c,l){let u=t.length/3,d=[],f=l?o:a;for(let t=l?6:0;t<(l?f.length:f.length-2);t++){if(l&&!c&&t>10&&t<a.length){let n=f[t-1],r=f[t],i=e?4:2;for(let e=1;e<i;e++)d.push(n.map((t,n)=>t+(r[n]-t)*e/i))}d.push(f[t])}let p=d.length;for(let e=0;e<p;e++){let[o,m,,h]=d[e];for(let e=0;e<=s;e++){let i=e/s,u=(c?Math.PI:0)+(i-.5)*Math.PI,d=u-(l?0:h)*(2*i-1)**3,g=Math.sin(d),_=Math.cos(d),v=(1-g*g)**2.45,y=o-(l?0:Math.max(0,(o-.23)/.258)**2*v*(c?.07:.132)),b=f.length-1;for(;b>0&&f[b][0]>y;)b--;let x=f[b],S=f[Math.min(b+1,f.length-1)],C=S===x?0:(y-x[0])/(S[0]-x[0]),w=x[1]+(S[1]-x[1])*C,T=x[2]+(S[2]-x[2])*C,E=.76*Math.sin(9*d+o*6.2)+.47*Math.sin(15*d-o*10.5),D=Math.exp(-(((o+.197-.11*Math.abs(g))/.052)**2)),O=l?0:E*(1-g*g)*(.029+.033*D)*q.clamp((.17-o)/.4,0,1),k=Math.exp(-(((o-.185)/.104)**2))*(.026+.034*Math.abs(g))*Math.abs(_),A=l?.94:1,j=g*(m+O)*A,M=Math.sqrt(Math.max(0,1-(g*m/w)**2)),N=(1-q.smoothstep(Math.abs(g),.69,.98))*(1-q.smoothstep(y,.39,.49)),P=q.clamp(vg(y,j,c)-M,-.18,.23),F=Math.sign(_)*(M+.86*P*N)*(T+k+O)*A;if(l){let e=Math.min(1,Math.abs(j)/.33),i=.416+.038*Math.sin(e*Math.PI*.64)-.01*Math.cos(e*Math.PI*2),a=Math.exp(-(((y-i)/.018)**2)),o=Math.exp(-(((y-i+.025)/.021)**2)),s=Math.exp(-((j/.048)**2)-((y-.446)/.032)**2),l=Math.exp(-(((Math.abs(j)-.036-.31*(y-.425))/.019)**2))*Math.exp(-(((y-.533)/.097)**2)),u=Math.exp(-(((y-.633)/.038)**2)),d=Math.exp(-((j/.035)**2)-((y-.565)/.039)**2),f=c?0:Math.max(0,_),p=.044*a*(.35+.65*e)-.024*o-.024*s+.029*l+.016*d,m=q.smoothstep(y,.462,.56),h=q.clamp((y-.462)/.193,0,1),v=.105+.171*(1-h)**3-.015*h*h,b=.125+.089*(1-h)+.039*(1-h)**2,x=.38+.41*h,S=Math.exp(-(((Math.abs(g)-x)/.14)**2))*(1-h)*Math.max(0,_)*.012,C=g*(v+S),w=_*(b+S)-.015*h;t.push(q.lerp(j,C,m),y,q.lerp(F+f*p,w,m));let T=1-f*(.4*o+.32*s+.14*(1-l)*Math.exp(-(((y-.53)/.066)**2))+.14*u);r.push(T,T*(1-.045*f*o),T*(1-.085*f*o)),n.push(.5,.994)}else{t.push(j,y,F);let e=q.clamp(-O*1.9,0,.14);r.push(1-e,1-e,1-e),n.push(u/(2*Math.PI),.035+.925*(o-a[0][0])/(a[p-1][0]-a[0][0]))}}if(!e)continue;let g=u+(e-1)*(s+1);for(let e=0;e<s;e++){let t=g+e,n=t+s+1;i.push(t,t+1,n,t+1,n+1,n)}}if(l)return;function m(e,a,o,s=!1){let c=t.length/3;for(let l=0;l<e.length;l++){let u=e[l]*3,d=a[l]*3,f=Math.hypot((t[u]-t[d])*.6,(t[u+1]-t[d+1])*.66,(t[u+2]-t[d+2])*.378),p=Math.min(.96,o/Math.max(1e-4,f));for(let i of[0,1]){let a=p*i,o=q.lerp(t[u],t[d],a),s=q.lerp(t[u+1],t[d+1],a),c=q.lerp(t[u+2],t[d+2],a);t.push(o*1.008,s+5e-4,c*1.01),r.push(1,1,1),n.push(.012+.45*l/(e.length-1),.998-.025*i)}if(l){let e=c+2*l-2;s?i.push(e,e+2,e+1,e+1,e+2,e+3):i.push(e,e+1,e+2,e+1,e+3,e+2)}}}let h=u+(p-1)*(s+1),g=Array.from({length:s+1},(e,t)=>h+t);m(g,g.map(e=>e-s-1),.014);for(let e of[-1,1]){let t=[];for(let n=8;n<p;n++)t.push(u+n*(s+1)+(e===1?s:0));e===-1&&t.reverse(),m(t,t.map(t=>t-e),.016,!0)}}for(let e of[!1,!0])c(e,!0),c(e,!1);for(let e=0;e<t.length;e+=3){let n=t[e+1],r=q.smoothstep(n,-.31,.055)*(1-q.smoothstep(n,.4,.55)),i=q.smoothstep(n,.19,.42)*(1-q.smoothstep(n,.47,.63));if(t[e]*=1-.145*r-.08*i,t[e+1]+=.035*i,t[e+2]*=1-(t[e+2]<0?.37:.3)*r,n<-.255){let r=.005+t[e+2]*.378*.9,i=Math.hypot(t[e]*.198/(.335*.225),r/(r>0?.131:.139)),a=Math.min(1,.96/i),o=q.lerp(a,1,q.smoothstep(n,-.324,-.255));t[e]*=o,t[e+2]=(r*o-.005)/.3402}}let l=new Xo;l.setAttribute(`position`,new Z(t,3)),l.setAttribute(`uv`,new Z(n,2)),l.setAttribute(`color`,new Io(r.map(e=>Math.round(e*255)),3,!0)),l.setIndex(i),l.computeVertexNormals();let u=new Y,d=l.attributes.normal;for(let e=0;e<d.count;e++){let r=t[3*e],i=t[3*e+1],a=t[3*e+2],o=q.smoothstep(i,.47,.569);o===0||Math.abs(n[2*e+1]-.994)>1e-5||(u.set(r*1.6,0,a+.008).normalize(),u.y=.3-.49*q.smoothstep(i,.503,.631),u.normalize(),u.set(q.lerp(d.getX(e),u.x,o),q.lerp(d.getY(e),u.y,o),q.lerp(d.getZ(e),u.z,o)).normalize(),d.setXYZ(e,u.x,u.y,u.z))}return l}function bg(e=!1,t=!1){let n=e?hn.portrait:hn.court,r=Float32Array.from(n.points,e=>e*1e-4),i=new Int8Array(n.normals),a=new Uint16Array(n.indices);if(t){for(let e=0;e<r.length;e+=3)r[e]*=-1,i[e]*=-1;for(let e=0;e<a.length;e+=3){let t=a[e];a[e]=a[e+2],a[e+2]=t}}let o=new Uint8Array(n.tones.length*3);for(let e=0;e<n.tones.length;e++)o.fill(n.tones[e],e*3,e*3+3);let s=new Xo,c=new Float32Array(n.tones.length*4),l=I.hand;for(let e=0;e<n.tones.length;e++){let t=n.points[3*e]*1e-4,i=r[3*e+1],a=t>.03,o=a?-.071:-.077,s=o-(a?.027:.034),u=q.smoothstep(o-i,0,.017),d=t<-.046?0:t<.006?.26:t<.03?.58:.78;c.set([o*l.length,s*l.length,d*u,d*q.smoothstep(s-i,0,.012)],e*4)}return s.setAttribute(`fingerJoints`,new Po(c,4)),s.setAttribute(`position`,new Po(r,3)),s.setAttribute(`normal`,new Po(i,3,!0)),s.setAttribute(`color`,new Po(o,3,!0)),s.setIndex(new Po(a,1)),s.scale(l.width,l.length,l.depth),s}function xg(e=!1){let t=e?pn.portrait:pn.court,n=(e,t)=>new t(Uint8Array.from(atob(e),e=>e.charCodeAt(0)).buffer),r=Float32Array.from(n(t.points,Int16Array),e=>e*1e-4),i=[],a=[],o=[[-.151,.06],[-.071,.28],[-.037,.41],[.021,.56],[.113,.85],[.177,1]],s=0;for(let e=1;e<r.length;e+=3)s=Math.max(s,r[e]);for(let e=0;e<r.length;e+=3){let t=r[e],n=r[e+2];r[e+1]>.1&&(r[e+1]=.1+(r[e+1]-.1)*(.177-.1)/(s-.1));let c=r[e+1],l=1;for(;l<o.length-1&&c>o[l][0];)l++;let[u,d]=o[l-1],[f,p]=o[l],m=q.clamp(d+(p-d)*(c-u)/(f-u),0,1);i.push(.5+t/.285,m);let h=(1-q.smoothstep(c,-.158,-.08))*(1-q.smoothstep(n,-.023,.054));r[e]*=1-.09*h,r[e+1]-=.032*h,r[e+2]=n*(1-.13*h);let g=Math.exp(-(((c+.151)/.043)**2))*.14*q.smoothstep(n,.013,.1),_=Math.exp(-(((Math.abs(t)-.135)/.02)**2)-((c+.012)/.05)**2),v=1-g-.095*_;a.push(v,v-.045*_,v-.085*_)}let c=new Xo;c.setAttribute(`position`,new Po(r,3));let l=new Uint8Array(r.length/3);for(let e of t.eyes)l[e]=1;c.setAttribute(`eyeSurface`,new Io(l,1)),c.setAttribute(`uv`,new Z(i,2)),c.setAttribute(`color`,new Z(a,3)),c.setIndex(new Po(n(t.indices,Uint16Array),1)),c.computeVertexNormals();let u=c.getAttribute(`normal`),d=n(t.normals,Int8Array);for(let e=0;e<r.length;e+=3){let t=(1-q.smoothstep(r[e+1],-.15,-.096))*(1-q.smoothstep(r[e+2],-.023,.054));if(t===0)continue;let n=Math.hypot(r[e],r[e+2]-.014)||1,i=[r[e]/n,-.1,(r[e+2]-.014)/n];for(let n=0;n<3;n++){let r=q.lerp(u.array[e+n],i[n],t);d[e+n]=Math.round(q.lerp(d[e+n],127*r,t))}}return c.setAttribute(`normal`,new Fo(d,3,!0)),c}var Sg={jersey:[[.04,-.5],[.4,-.5],[.43,-.46],[.42,-.21],[.46,.07],[.5,.31],[.44,.38],[.22,.48],[.13,.5]],upperArm:[[.18,-.5],[.38,-.45],[.42,-.2],[.5,.14],[.46,.34],[.28,.47],[.08,.5]],forearm:[[.22,-.5],[.29,-.4],[.37,-.04],[.48,.23],[.45,.39],[.28,.49]],thigh:[[.28,-.5],[.38,-.43],[.45,-.04],[.5,.24],[.48,.4],[.28,.5]],shin:[[.23,-.5],[.29,-.36],[.36,-.07],[.49,.2],[.45,.36],[.32,.5]]};function Cg(e,t=null){let n=[],r=new Wa,i=new Y(0,1,0),a=new X;function o(n,i,o,s,c,l,u,d){let f=Sg[n],p=f?new ql(f.map(([e,t])=>new J(e,t)),10):e[n];p.boundingBox||p.computeBoundingBox();let m=p.boundingBox,h=m.getCenter(new Y),g=m.getSize(new Y),_=p.index?p.toNonIndexed():p.clone();for(let e of Object.keys(_.attributes))e!==`position`&&e!==`normal`&&_.deleteAttribute(e);let v=_.attributes.normal;if(v.normalized){let e=new Z(new Float32Array(v.count*3),3);for(let t=0;t<v.count;t++)e.setXYZ(t,v.getX(t),v.getY(t),v.getZ(t));_.setAttribute(`normal`,e)}f&&p.dispose(),_.translate(-h.x,-h.y,-h.z),_.scale(l/g.x,u/g.y,d/g.z);let y=new Float32Array(_.attributes.position.count*3);a.set(i);for(let e=0;e<y.length;e+=3)a.toArray(y,e);if(_.setAttribute(`color`,new Po(y,3)),t){let e=new Float32Array(_.attributes.position.count*2);for(let t=0;t<e.length;t+=2)e[t]=.98,e[t+1]=.02;_.setAttribute(`uv`,new Po(e,2))}return r.position.set(o,s,c),r.rotation.set(0,0,0),_}function s(e){r.updateMatrix(),e.applyMatrix4(r.matrix),n.push(e)}function c(e,t,n,i,a,c,l,u,d=0,f=0,p=0){let m=o(e,t,n,i,a,c,l,u);r.rotation.set(d,f,p),s(m)}function l(e,t,n,a,c,l){let[u,d,f]=n,p=u-a[0],m=d-a[1],h=f-a[2],g=Math.hypot(p,m,h),_=o(e,t,u-p*.5,d-m*.5,f-h*.5,c,g,l);r.quaternion.setFromUnitVectors(i,new Y(p/g,m/g,h/g)),s(_)}function u(e,t,n,r,i){c(`neck`,r,e,t-.133,n-.012,.128,.135,.129),c(`skull`,r,e,t,n,.218,.273,.206),c(`crop`,i,e,t+.074,n-.016,.222,.151,.212);for(let i of[-1,1])c(`orb`,r,e+i*.111,t-.008,n-.006,.029,.055,.034),c(`orb`,`#42342e`,e+i*.04,t+.018,n+.09,.028,.01,.012);c(`orb`,r,e,t-.006,n+.104,.036,.056,.036)}function d(e,t,n){c(`outsole`,`#494b49`,e,t+.019,n,.159,.041,.282),c(`sneaker`,`#a9a59b`,e,t+.083,n-.002,.159,.132,.278),c(`shoeOverlay`,`#d9d1bb`,e,t+.09,n+.011,.16,.13,.26)}return{shape:c,limb:l,head:u,shoes:d,addGeometry:e=>n.push(e),finish(){let e=Um(n);for(let e of n)e.dispose();return new Q(e,new cu({vertexColors:!0,roughness:.84,map:t}))}}}function wg(e){let t=[],n=[],r=[];function i(e,i,a,o){let s=t.length/3;t.push(e,.009,i),n.push(.015,.019,.021,.47);for(let c=0;c<12;c++){let l=c*Math.PI/6;t.push(e+a*Math.cos(l),.009,i+o*Math.sin(l)),n.push(.015,.019,.021,0),r.push(s,s+1+(c+1)%12,s+1+c)}}for(let e=0;e<2;e++){let t=e?1:-1;for(let t=0;t<4;t++)i(st(e,t),-8.13,.42,.19);i(t*2.84,-8.1,.34,.19),i(t*15.02,-2.3,.43,.34)}let a=new Xo;a.setAttribute(`position`,new Z(t,3)),a.setAttribute(`color`,new Z(n,4)),a.setIndex(r);let o=new Q(a,new Ds({vertexColors:!0,transparent:!0,depthWrite:!1}));e.add(o)}function Tg(e,t,n){let r=Cg(t),i=n?`#bb8b6b`:`#91674e`,a=n?`#494135`:`#342b25`,o=n?`#3e5262`:`#485a59`,s=`#373c40`;r.shape(`jersey`,o,0,1.1,0,.52,.58,.31,.035),r.shape(`orb`,s,0,.834,-.006,.42,.22,.29),r.shape(`box`,`#d8c8ae`,-.09,1.24,.148,.048,.073,.012,-.04);let c=Cg(t);c.head(0,0,0,i,a);for(let e of[-1,1]){r.limb(`thigh`,s,[e*.105,.86,-.002],[e*.128,.48,.014],.195,.214),r.limb(`shin`,s,[e*.128,.493,.019],[e*.17,.095,.006],.144,.154),r.shoes(e*.17,.01,.04);let t=[e*.27,.98,.039],n=e===1?[.18,.86,.184]:[-.22,1.01,.164];r.limb(`upperArm`,o,[e*.221,1.316,0],t,.147,.157),r.limb(`forearm`,o,t,n,.117,.119),r.shape(`hand`,i,n[0],n[1]-.028,n[2]+.005,.073,.11,.066,-.17)}r.shape(`box`,`#b59970`,.14,.88,.208,.2,.255,.021,-.36,-.18,-.26),r.shape(`box`,`#dddcc8`,.14,.89,.223,.16,.195,.009,-.36,-.18,-.26);let l=r.finish();l.position.set(n?2.84:-2.84,0,-8.1),l.rotation.y=n?-.36:.32,e.add(l);let u=c.finish();return u.position.set(0,1.52,.019),l.add(u),{body:l,head:u}}function Eg(e,t,n){let r=new Po(new Float32Array(48),3).setUsage(oi),i=new Po(new Float32Array(32),2).setUsage(oi),a=new Xo,o=[];for(let e=0;e<4;e++){let t=e*4;o.push(t,t+1,t+2,t,t+2,t+3)}a.setAttribute(`position`,r),a.setAttribute(`uv`,i),a.setIndex(o);let s=new Q(a,new Ds({map:n,alphaTest:.39,toneMapped:!1,color:`#e1dace`,side:2}));s.frustumCulled=!1,s.visible=!1,e.add(s);let c=tt.columns*tt.looks,l=[1,1,1,1],u=[0,0,0,0],d=[-1,-1,-1,-1],f=1/0,p=1/0,m=!0;return s.onBeforeRender=(e,n,a)=>{let{x:o,z:s}=a.position;if(!m&&Math.abs(o-f)+Math.abs(s-p)<.025)return;f=o,p=s,m=!1;let h=!1;for(let e=0;e<4;e++){let n=st(t,e),a=it(e),f=o-n,p=s-a,m=tt.height*St(e),g=.5*m*tt.cellWidth/tt.cellHeight/Math.max(.05,Math.hypot(f,p)),_=p*g,v=-f*g,y=e*4;r.setXYZ(y,n-_,.006,a-v),r.setXYZ(y+1,n+_,.006,a+v),r.setXYZ(y+2,n+_,m,a+v),r.setXYZ(y+3,n-_,m,a-v);let b=Xe(t,e,u[e],l[e],Math.atan2(f,p));if(b===d[e])continue;d[e]=b,h=!0;let x=b%c/c,S=1-Math.floor(b/c)/tt.rows,C=x+1/c,w=S-1/tt.rows;i.setXY(y,x,w),i.setXY(y+1,C,w),i.setXY(y+2,C,S),i.setXY(y+3,x,S)}r.needsUpdate=!0,h&&(i.needsUpdate=!0)},{mesh:s,pose(e,n,r){for(let i=0;i<4;i++){let a=Jt(e,i,n),o=yt(t,i,n?Mt:r,l[i]);(a!==u[i]||o!==l[i])&&(u[i]=a,l[i]=o,m=!0)}}}}function Dg(e,t,n){let r=[],i=[],a=[];wg(e);let o=qe(()=>{for(let e=0;e<2;e++)r[e].needsUpdate=!0,i[e].mesh.visible=!0});for(let s=0;s<2;s++){for(let e=0;e<4;e++){let t=st(s,e);n(`#27383f`,t,.44,-8.215,.54,.075,.41),n(`#344954`,t,.685,-8.415,.51,.4,.047);for(let e of[-1,1])n(`#737777`,t+e*.207,.22,-8.209999999999999,.032,.43,.25)}a.push(Tg(e,t,s));let c=new Sc(o.canvases[s]);c.colorSpace=ei,c.anisotropy=2,r.push(c),i.push(Eg(e,s,c))}let s=null,c=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`);return{setTeams:o.setTeams,update(e,t,n){let r=s===null?1:-Math.expm1(-5*Math.min(.15,Math.max(0,e-s)));s=e;for(let o=0;o<2;o++){i[o].pose(e-t[o],c?.matches,n);let{body:s,head:l}=a[o],u=c?.matches?0:Math.atan2(n.x-s.position.x,Math.max(.4,n.z-s.position.z))-s.rotation.y;l.rotation.y+=(q.clamp(u,-.93,.93)-l.rotation.y)*r}},dispose:o.dispose}}function Og(e,t,n=.022){let r=[],i=[],a=[],o=[],[s,c,l,u]=t,d=e.map(e=>new Y(...e.slice(0,3))),f=new Y,p=new Y,m=new Y;for(let t=0;t<e.length;t++){let h=t/(e.length-1),[g,_,v,y,b]=e[t];f.subVectors(d[Math.min(t+1,e.length-1)],d[Math.max(0,t-1)]).normalize(),p.set(1,0,0).addScaledVector(f,-f.x).normalize(),m.crossVectors(p,f).normalize();for(let e=0;e<=16;e++){let d=e/16,f=Math.PI*(1-2*d),x=Math.cos(f),S=Math.sin(f),C=n*(Math.sin(f*3+h*4)+.48*Math.cos(f*5-h*8)),w=y*x*(1+C),T=b*S*(1+C);r.push(g+p.x*w+m.x*T,_+p.y*w+m.y*T,v+p.z*w+m.z*T);let E=.94+C*.86+.06*S;if(i.push(E,E,E),a.push((s+1+d*(l-2))/512,1-(c+1+(1-h)*(u-2))/512),t&&e){let n=t*17+e;o.push(n-16-2,n-16-1,n,n-16-2,n,n-1)}}}let h=new Xo;h.setAttribute(`position`,new Z(r,3)),h.setAttribute(`color`,new Z(i,3)),h.setAttribute(`uv`,new Z(a,2)),h.setIndex(o),h.computeVertexNormals();let g=h.attributes.normal,_=new Y,v=new Y;for(let t=0;t<e.length;t++){let e=t*17,n=e+16;_.fromBufferAttribute(g,e).add(v.fromBufferAttribute(g,n)).normalize(),g.setXYZ(e,_.x,_.y,_.z),g.setXYZ(n,_.x,_.y,_.z)}let y=h.toNonIndexed();return h.dispose(),y}var kg=new URL(`photographer-cloth--C-lb0-t.webp`,import.meta.url).href;function Ag(e,t,n){let r=new Bu().load(kg);r.colorSpace=ei,r.anisotropy=2;let i=[0,0,512,256],a=[0,256,238,256],o=[265,256,209,256],s=[1,-1].map(t=>{let s=15.02*t,c=-2.3,l=-1.02*t,u=t===1?`#c58b6b`:`#a96f52`,d=t===1?`#493930`:`#382c26`,f=Cg(n,r);f.shape(`orb`,`#303b3c`,0,.39,-.068,.35,.065,.34);for(let e of[-1,1]){f.limb(`tube`,`#68767a`,[e*.12,.37,-.14],[e*.16,.014,.14],.029,.03),f.limb(`tube`,`#576366`,[e*.12,.37,.05],[e*.16,.014,-.21],.026,.028);let n=e*(e===t?.234:.182),r=e===t?.421:.155,i=e*(e===t?.165:.2),a=e===t?.32:.27;f.addGeometry(Og([[n,.099,r,.058,.059],[n,.132,r-.009,.068,.07],[n,.151,r-.01,.057,.061],[(n+i)/2,.288,(r+a)/2,.068,.078],[i,.42,a-.006,.084,.09],[i,.486,a,.092,.095],[i*.92,.496,a-.089,.096,.102],[e*.125,.479,.082,.106,.117],[e*.097,.499,-.043,.106,.115]],o,.045)),f.shape(`outsole`,`#d1c7a7`,n,.03,r+.034,.144,.038,.277),f.shape(`sneaker`,`#3a4447`,n,.08,r+.039,.145,.117,.268),f.shape(`orb`,`#827b6d`,n,.079,r+.113,.129,.038,.102,-.18);for(let t=0;t<3;t++)f.shape(`box`,`#b2ad9e`,n,.129-t*.007,r+.049+t*.021,.064,.006,.009,-.24,0,e*.11)}f.shape(`orb`,`#444a4b`,0,.481,-.031,.394,.201,.32),f.shape(`orb`,`#313b3b`,-.397,.124,-.109,.296,.223,.24),f.shape(`orb`,`#576263`,-.397,.188,-.091,.294,.114,.238,.13),f.limb(`tube`,`#202b2c`,[-.49,.207,-.125],[-.334,.237,-.139],.02,.02);let p=f.finish();p.position.set(s,0,c),p.rotation.y=l,e.add(p);let m=Cg(n,r);m.addGeometry(Og([[0,.035,.01,.168,.142],[0,.062,.021,.192,.164],[-.008,.103,.041,.19,.153],[-.011,.16,.056,.184,.139],[-.014,.251,.076,.19,.137],[-.015,.339,.098,.211,.145],[-.017,.416,.101,.226,.129],[-.017,.457,.102,.197,.111],[-.021,.483,.106,.131,.099],[-.023,.492,.11,.077,.075]],i)),m.shape(`neck`,u,-.026,.487,.13,.116,.155,.118,.21),m.head(-.033,.608,.161,u,d),m.shape(`orb`,`#2d393d`,-.033,.706,.15,.229,.115,.224,.1),m.shape(`orb`,`#3c4a4c`,-.034,.685,.251,.217,.025,.149,.13);for(let e of[-1,1]){let t=e*(e===1?.245:.269),n=e===1?.24:.185;m.addGeometry(Og([[t,.201,n,.065,.064],[t,.221,n-.013,.072,.071],[e*.245,.277,.165,.074,.077],[e*.235,.351,.127,.081,.081],[e*.213,.416,.101,.087,.082],[e*.155,.446,.101,.079,.076]],a,.035));let r=e===1?[.106,.535,.331]:[-.06,.467,.455],i=[t,.212,n];m.limb(`forearm`,u,r,i,.083,.089),m.shape(`orb`,u,t,.216,n,.11,.11,.101),e===1?(m.shape(`hand`,u,.099,.545,.319,.079,.099,.086,-.39),m.shape(`box`,`#242d2e`,.125,.494,.319,.081,.03,.046,-.34)):m.shape(`leftHand`,u,-.046,.486,.457,.08,.071,.12,-.71)}m.shape(`box`,`#292f32`,.013,.569,.304,.189,.123,.1,-.04),m.shape(`orb`,`#232c2e`,.095,.549,.324,.066,.109,.081,-.08),m.shape(`box`,`#444a4b`,.069,.63,.291,.04,.023,.059),m.shape(`box`,`#202729`,.015,.623,.261,.079,.058,.075),m.shape(`tube`,`#353d3d`,.008,.565,.382,.119,.141,.119,Math.PI/2),m.shape(`tube`,`#d4cdb5`,.008,.565,.491,.143,.216,.143,Math.PI/2);for(let e of[.395,.456,.556])m.shape(`tube`,`#394244`,.008,.565,e,.147,.023,.147,Math.PI/2);m.shape(`tube`,`#b65437`,.008,.565,.588,.157,.014,.157,Math.PI/2),m.shape(`tube`,`#273337`,.008,.565,.632,.173,.077,.173,Math.PI/2),m.shape(`tube`,`#17252b`,.008,.565,.672,.144,.005,.144,Math.PI/2),m.shape(`orb`,`#40555d`,.008,.565,.675,.114,.114,.01),m.shape(`orb`,`#6e929c`,-.008,.586,.682,.03,.019,.003,0,0,-.41);let h=m.finish();return h.rotation.order=`YXZ`,h.position.set(s,.475,c),h.rotation.y=l,e.add(h),{upper:h,x:s,z:c,yaw:l}}),c=-1/0;return(e,t,n)=>{if(e>=c&&e-c<1/15)return;let r=Number.isFinite(c)&&e>c?1-Math.exp(-5*(e-c)):1;c=e;for(let{upper:e,x:i,z:a,yaw:o}of s){let s=t.x-i,c=t.z-a,l=Math.atan2(s,c)-o,u=Math.atan2(Math.sin(l),Math.cos(l)),d=n?o:o+q.clamp(u,-1.03,1.03),f=n?0:q.clamp(-Math.atan2(t.y-1.06,Math.hypot(s,c)),-.22,.1);e.rotation.y+=(d-e.rotation.y)*(n?1:r),e.rotation.x+=(f-e.rotation.x)*(n?1:r)}}}var jg=1.08;new X;var Mg=new X;function Ng(e){return e.userData.backdrop=!0,e}function Pg(e,t=1,n=new X){let r=e.backdrop,i=r.gain*e.exposure*t/jg;return n.set(r.tint).multiplyScalar(i)}function Fg(e,t,n=1){let r=Pg(t,n,new X),i=new X(t.backdrop.haze),a=new Set;return e.traverse(e=>{let n=e.material?Array.isArray(e.material)?e.material:[e.material]:null;if(n)for(let e of n){if(a.has(e))continue;a.add(e);let n=e.userData;if(n.haze)e.color.copy(i),e.opacity=t.backdrop.hazeAlpha;else if(n.parallax!=null)Mg.set(n.ink).lerp(i,n.parallax),e.color.copy(Mg).multiply(r);else if(n.backdrop)n.backdropBase??(n.backdropBase=e.color.clone()),e.color.copy(n.backdropBase).multiply(r);else continue;n.backdropGain=(n.backdropGain||new X).copy(r)}}),r}function Ig(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var Lg={city(e,t,n,r){for(let i=-10;i<t;){let t=14+r()*34,a=n*(.22+r()**1.6*.7),o=n-a,s=165+r()*55|0;e.fillStyle=`rgb(${s},${s},${s})`,e.fillRect(i,o,t,a),r()<.3&&e.fillRect(i+t*.25,o-n*.04,t*.5,n*.04),r()<.18&&e.fillRect(i+t*.5,o-n*.12,1.5,n*.12),e.fillStyle=`rgba(255,240,210,.9)`;for(let a=o+5;a<n-4;a+=7)for(let n=i+3;n<i+t-4;n+=6)r()<.12&&e.fillRect(n,a,2,3);i+=t+(r()<.35?r()*10:-1)}},pilings(e,t,n,r){e.fillStyle=`rgb(166,166,166)`;for(let i=12;i<t-16;i+=44+r()*64){let t=2+(r()*3|0),a=n*(.72+r()*.08),o=0;for(let a=0;a<t;a++){let t=i+a*(5+r()*3),s=n*(.24+r()*.12),c=2+r()*1.8;e.fillRect(t,n-s,c,s),o=t+c-i}e.fillRect(i-1,a,o+2,2)}},rafters(e,t,n,r){e.fillStyle=`rgb(165,165,165)`,e.fillRect(0,0,t,6),e.fillRect(0,n*.24,t,3);for(let i=18;i<t;i+=88)e.fillRect(i,0,5,n),e.beginPath(),e.moveTo(i+5,n*.24),e.lineTo(i+44,6),e.lineTo(i+48,6),e.lineTo(i+5,n*.28),e.fill(),r()<.72&&(e.fillStyle=`rgb(195,195,195)`,e.fillRect(i+26,n*.28,22,n*.34),e.fillStyle=`rgb(165,165,165)`)},sails(e,t,n,r){for(let i=10;i<t;i+=70+r()*150){let t=.6+r()*.6,a=175+r()*60|0;e.fillStyle=`rgb(${a},${a},${a})`,e.beginPath(),e.moveTo(i,n*.84),e.lineTo(i+40*t,n*.84),e.lineTo(i+34*t,n*.96),e.lineTo(i+5*t,n*.96),e.fill(),r()<.7?(e.fillStyle=`rgb(235,235,235)`,e.beginPath(),e.moveTo(i+18*t,n*.82),e.lineTo(i+18*t,n*(.82-.62*t)),e.lineTo(i+36*t,n*.82),e.fill(),e.fillRect(i+17*t,n*(.82-.66*t),1.5,n*.66*t)):e.fillRect(i+12*t,n*.74,16*t,n*.1)}},poles(e,t,n,r){let i=[];e.fillStyle=e.strokeStyle=`rgb(150,150,150)`;for(let a=20;a<t;a+=90+r()*70){let t=n*(.08+r()*.08);i.push([a,t]),e.fillRect(a,t,2.5,n-t),e.fillRect(a-9,t+5,21,2)}e.lineWidth=1;for(let t=1;t<i.length;t++){let[r,a]=i[t-1],[o,s]=i[t];for(let t of[-8,10])e.beginPath(),e.moveTo(r+t,a+6),e.quadraticCurveTo((r+o)/2+t,(a+s)/2+n*.12,o+t,s+6),e.stroke()}},hedge(e,t,n,r){for(let i=0;i<2600;i++){let i=r()*t,a=n*(.35+.18*Math.sin(i*.021)+.12*Math.sin(i*.067+1.3)),o=a+r()**.6*(n-a),s=1.5+r()*4,c=140+r()*80|0;e.fillStyle=`rgb(${c},${c},${c})`,e.beginPath(),e.arc(i,o,s,0,Math.PI*2),e.fill()}e.fillStyle=`rgb(150,150,150)`,e.fillRect(0,n*.82,t,n*.18)},palms(e,t,n,r){for(let i=16;i<t;i+=46+r()*70){let t=(r()-.5)*n*.22,a=n*(.06+r()*.22),o=150+r()*50|0;e.strokeStyle=e.fillStyle=`rgb(${o},${o},${o})`,e.lineWidth=2.2+r()*1.2,e.beginPath(),e.moveTo(i,n),e.quadraticCurveTo(i+t*.15,n*.5,i+t,a),e.stroke(),e.lineWidth=1.6;for(let o=0;o<12;o++){let s=o/12*Math.PI*2+r()*.3,c=n*(.1+r()*.07),l=i+t+Math.cos(s)*c,u=a+Math.abs(Math.sin(s))*c*.25+c*.3;e.beginPath(),e.moveTo(i+t,a),e.quadraticCurveTo(i+t+Math.cos(s)*c*.55,a-c*.18,l,u),e.stroke()}}},rail(e,t,n,r){e.fillStyle=`rgb(175,175,175)`,e.fillRect(0,n*.3,t,5),e.fillRect(0,n*.92,t,n*.08);for(let r=3;r<t;r+=11)e.fillRect(r,n*.3,2,n*.62);for(let i=40;i<t;i+=170+r()*60)e.fillRect(i,n*.22,6,n*.78)},roofs(e,t,n,r){for(let i=-10;i<t;){let t=50+r()*110,a=n*(.18+r()*.22),o=150+r()*45|0;if(e.fillStyle=`rgb(${o},${o},${o})`,e.fillRect(i,n-a,t,a),r()<.55){let o=10+r()*8,s=n*.16;e.fillRect(i+t*.3,n-a-s-n*.05,o,s),e.fillRect(i+t*.3+1,n-a-n*.05,1.5,n*.05),e.fillRect(i+t*.3+o-2.5,n-a-n*.05,1.5,n*.05)}r()<.5&&e.fillRect(i+t*.7,n-a-n*.3,1.2,n*.3),e.fillStyle=`rgba(255,228,186,.9)`;for(let o=i+6;o<i+t-6;o+=9)r()<.2&&e.fillRect(o,n-a+6,3,4);i+=t+r()*30}}};function Rg(e,t,n){let r=document.createElement(`canvas`);r.width=1024,r.height=128;let i=r.getContext(`2d`);Lg[e](i,r.width,r.height,Ig(t));let a=new Sc(r);return a.colorSpace=ei,a.wrapS=jn,a.anisotropy=n,a}function zg(){let e=document.createElement(`canvas`);e.width=4,e.height=128;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.45,`rgba(255,255,255,.35)`),n.addColorStop(.78,`rgba(255,255,255,1)`),n.addColorStop(.92,`rgba(255,255,255,.8)`),n.addColorStop(1,`rgba(255,255,255,.25)`),t.fillStyle=n,t.fillRect(0,0,4,128);let r=new Sc(e);return r.colorSpace=ei,r}function Bg(e){if(!e.radius)return{geometry:new Jl(e.width,e.height),z:e.z};let t=Math.min(e.width/e.radius,Math.PI*2);return{geometry:new Oc(e.radius,e.radius,e.height,Math.max(8,Math.ceil(t*16)),1,!0,Math.PI-t/2,t),z:0}}function Vg(e,t=4){let n=new Ga,r=[];n.name=`backdrop-depth`;let{haze:i}=e;if(i){let e=zg(),t=new Ds({map:e,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,side:+!!i.radius});t.userData.haze=!0;let{geometry:a,z:o}=Bg(i),s=new Q(a,t);s.position.set(i.x||0,i.y+i.height/2,o),s.rotation.y=i.yaw||0,s.renderOrder=-1,n.add(s),r.push(e,t,s.geometry)}for(let i of e.layers){let e=Rg(i.style,i.seed,t);e.repeat.x=i.width/i.tile;let a=new Ds({map:e,alphaTest:.06,transparent:!0,opacity:i.opacity??.85,depthWrite:!1,fog:!1,toneMapped:!1,side:2});a.userData.parallax=i.depth,a.userData.ink=i.ink;let{geometry:o,z:s}=Bg(i),c=new Q(o,a);c.position.set(i.x||0,i.y+i.height/2,s),c.rotation.y=i.yaw||0,n.add(c),r.push(e,a,c.geometry)}return{group:n,dispose(){for(let e of r)e.dispose()}}}var Hg={dock:{haze:{z:-21.7,y:-.6,height:9,width:340},layers:[{style:`sails`,z:-20.4,y:-.62,height:3.2,width:300,tile:60,depth:.55,ink:`#46525c`,seed:11,opacity:.8},{style:`pilings`,z:-14.2,y:-.62,height:1.5,width:240,tile:24,depth:.18,ink:`#3a3631`,seed:23,opacity:.95}]},valley:{haze:{z:-18.6,y:.02,height:6.5,width:342},layers:[{style:`poles`,z:-17.8,y:.02,height:6.2,width:300,tile:40,depth:.5,ink:`#3e3a33`,seed:5,opacity:.7},{style:`hedge`,z:-15.6,y:.02,height:.9,width:260,tile:18,depth:.3,ink:`#45502f`,seed:9,opacity:.9}]},promenade:{haze:{z:-18.6,y:.02,height:9,width:342},layers:[{style:`city`,z:-18.2,y:.02,height:6.4,width:300,tile:40,depth:.62,ink:`#4f5b6b`,seed:3,opacity:.92},{style:`palms`,z:-15.4,y:.02,height:5.2,width:260,tile:30,depth:.25,ink:`#2f382c`,seed:17,opacity:.95}]},galilee:{haze:{z:-18.6,y:.02,height:10,width:342},layers:[{style:`rafters`,z:-17.9,y:.02,height:7,width:300,tile:42,depth:.45,ink:`#2e2a24`,seed:29,opacity:.6},{style:`rail`,z:-16.6,y:.02,height:1.5,width:260,tile:14,depth:.25,ink:`#3b2f24`,seed:31,opacity:.92}]},street:{haze:{z:-15.8,y:-.2,height:9,width:52},layers:[{style:`poles`,z:-15,y:-.02,height:6.5,width:50,tile:24,depth:.45,ink:`#2c3238`,seed:41,opacity:.7},{style:`hedge`,z:-12.4,y:-.02,height:1.1,width:44,tile:14,depth:.2,ink:`#2d3a31`,seed:43,opacity:.92}]},harbor:{haze:{z:-15.8,y:-.6,height:8,width:52},layers:[{style:`sails`,z:-15.1,y:-.6,height:3,width:50,tile:26,depth:.5,ink:`#3c4955`,seed:47,opacity:.8},{style:`pilings`,z:-12.8,y:-.6,height:1.2,width:44,tile:14,depth:.2,ink:`#36322d`,seed:53,opacity:.95}]},roof:{haze:{z:-35,radius:35,y:-12,height:20,width:120},layers:[{style:`city`,z:-33,radius:33,y:-14,height:13,width:110,tile:22,depth:.72,ink:`#4a4660`,seed:61,opacity:.75},{style:`roofs`,z:-22,y:-6.2,height:6.6,width:61,tile:20,depth:.38,ink:`#2b2d40`,seed:67,opacity:.9}]}};function Ug(){let e=new Vs(new Uint8Array([0,0,0,0]),1,1);return e.colorSpace=ei,e.needsUpdate=!0,e}var Wg=`#f6ecd7`,Gg=`#e9eef0`,Kg=`#bd4435`,qg=`#e75c3c`,Jg=`#365565`,Yg=`#394951`,Xg=`#adbac1`;function Zg(e){let t=[],n=[],r=new X;function i(e,i){r.set(i);for(let i=1;i<e.length-1;i++)for(let a of[e[0],e[i],e[i+1]])t.push(...a),n.push(r.r,r.g,r.b)}function a(e,t,n,r){let a=e.map(([e,t,n,r])=>[[e,t,-r*.61],[e,n-(n-t)*.18,-r],[e,n,-r*.74],[e,n,r*.74],[e,n-(n-t)*.18,r],[e,t,r*.61]]);i(a[0],t);for(let e=1;e<a.length;e++)for(let o=0;o<6;o++){let s=(o+1)%6;i([a[e-1][o],a[e][o],a[e][s],a[e-1][s]],o===2?n:o===5?r:t)}i(a.at(-1),t)}function o(e,t,n){let r=e.map(([e,n])=>[e,n,-t]),a=e.map(([e,n])=>[e,n,t]);i(r,n),i(a,n);for(let t=0;t<e.length;t++){let o=(t+1)%e.length;i([r[t],r[o],a[o],a[t]],n)}}function s(r){let i=new Xo;i.setAttribute(`position`,new Z(t,3)),i.setAttribute(`color`,new Z(n,3));let a=new Q(i,e);return a.name=r,a}return{polygon:i,hull:a,fin:o,mesh:s}}function Qg(e){let t=Zg(e);t.hull([[-2.05,.25,.42,.05],[-.7,.06,.46,.22],[.67,-.11,.43,.3],[1.24,-.04,.28,.18]],Kg,Wg,Yg),t.hull([[-.56,.37,.51,.23],[-.34,.41,.76,.25],[.44,.41,.75,.27],[.87,.36,.44,.25]],Jg,Wg,Yg);for(let e of[-1,1]){let n=t=>t*e;t.polygon([[-.55,.74,n(.14)],[.39,.75,n(.14)],[.29,.8,n(1.93)],[-.42,.76,n(1.98)]],Wg),t.polygon([[-.42,.76,n(1.98)],[.29,.8,n(1.93)],[.23,.8,n(2.2)],[-.4,.77,n(2.19)]],Kg),t.polygon([[-1.89,.35,0],[-1.28,.36,0],[-1.56,.39,n(.83)],[-1.88,.39,n(.82)]],Wg),t.polygon([[.1,.06,n(.21)],[.17,.05,n(.21)],[-.09,.76,n(1.5)],[-.15,.76,n(1.5)]],Xg);for(let e of[-.54,.59])t.polygon([[e,.14,n(.22)],[e+.08,.13,n(.22)],[e-.04,-.37,n(.46)],[e-.12,-.37,n(.46)]],Yg);let r=[[-1.04,-.41,.05],[-.82,-.47,.12],[.72,-.47,.13],[1.16,-.32,.04]];for(let e=1;e<r.length;e++){let[i,a,o]=r[e-1],[s,c,l]=r[e];t.polygon([[i,a,n(.48-o)],[s,c,n(.48-l)],[s,c,n(.48+l)],[i,a,n(.48+o)]],Wg),t.polygon([[i,a,n(.48+o)],[s,c,n(.48+l)],[s,c-.105,n(.48)],[i,a-.105,n(.48)]],Xg)}}t.fin([[-1.99,.33],[-1.93,1.03],[-1.74,1],[-1.22,.36]],.045,Kg);for(let e of[-.048,.048])t.polygon([[-1.94,.81,e],[-1.65,.81,e],[-1.56,.7,e],[-1.96,.7,e]],Wg);for(let e of[-1,1])t.polygon([[-1.71,.31,e*.1],[-.67,.2,e*.228],[.68,.12,e*.302],[1.15,.13,e*.21],[.68,.19,e*.305],[-.67,.26,e*.23]],Wg);t.hull([[1.2,.01,.28,.16],[1.45,.12,.18,.035]],Yg,Xg,Yg);let n=t.mesh(`Harbor floatplane`),r=Zg(e);for(let e of[-1,1])r.polygon([[0,0,-.03],[0,0,.03],[0,e*.62,.08],[0,e*.67,-.035]],Yg);let i=r.mesh(`Floatplane propeller`);return i.position.set(1.37,.15,0),n.add(i),{aircraft:n,propeller:i}}function $g(e){let t=Zg(e);t.hull([[-2.25,.32,.48,.055],[-.84,.13,.42,.13],[-.5,-.16,.49,.3],[.6,-.29,.52,.39],[1.1,-.12,.27,.19]],qg,Wg,Yg),t.hull([[-.51,.21,.49,.31],[-.2,.22,.65,.36],[.53,.18,.57,.39],[1.05,.08,.27,.22]],Jg,Wg,Yg),t.fin([[-2.13,.35],[-2.28,1],[-2.07,.96],[-1.76,.36]],.045,Wg),t.fin([[-.08,.61],[-.07,.89],[.03,.89],[.06,.61]],.05,Yg);for(let e of[-.38,.38]){t.polygon([[-.83,-.38,e],[.87,-.38,e],[1,-.3,e],[.9,-.45,e],[-.82,-.45,e]],Yg);for(let n of[-.4,.51])t.polygon([[n,-.12,e*.68],[n+.08,-.12,e*.68],[n+.18,-.42,e],[n+.1,-.42,e]],Yg);t.polygon([[.13,.19,e*1.01],[.19,.19,e*1.01],[.1,.57,e*.95],[.04,.57,e*.95]],Wg)}let n=t.mesh(`Harbor helicopter`),r=Zg(e);for(let e of[-1,1])r.polygon([[0,0,-.035],[0,0,.035],[e*1.86,0,.1],[e*1.87,0,-.045]],Yg);let i=r.mesh(`Main rotor`);return i.position.y=.89,n.add(i),{aircraft:n,rotor:i}}function e_(e){let t=Zg(e);t.hull([[-1.96,.02,.38,.44],[-1.31,-.06,.43,.62],[.9,-.05,.48,.57],[2.06,.23,.58,.034]],`#194454`,Wg,`#182e3d`),t.hull([[-1.91,.31,.4,.46],[-1.3,.34,.44,.63],[.9,.39,.49,.58],[2.07,.5,.59,.035]],qg,Wg,Yg),t.hull([[-.7,.42,.91,.38],[-.45,.42,1.04,.42],[.55,.44,1.01,.42],[.93,.46,.64,.32]],Wg,Wg,Yg),t.hull([[-.54,.68,.89,.4],[-.42,.68,.95,.44],[.55,.68,.93,.44],[.86,.65,.72,.36]],Jg,Xg,Yg);for(let e of[-.446,.446])t.polygon([[-.04,.66,e],[.03,.66,e],[.04,.96,e],[-.025,.96,e]],Wg);t.hull([[-.73,.96,1.03,.46],[.62,.96,1.04,.46],[.66,1,1.04,.4]],Kg,qg,Yg),t.fin([[-.28,1.03],[-.27,1.41],[-.21,1.41],[-.2,1.03]],.03,Gg);for(let e of[-1,1])t.polygon([[-1.65,.06,e*.42],[-2.3,.06,e*.51],[-3.76,.06,e*.9],[-2.22,.06,e*.65]],`#bedbd4`),t.polygon([[-2.65,.05,e*.36],[-4.02,.05,e*.56],[-3.43,.05,e*.38]],`#83b5b3`);return t.mesh(`Pilot launch and wake`)}function t_(e){let t=Zg(e);t.hull([[-.4,0,.055,.04],[-.13,-.095,.11,.13],[.15,-.06,.13,.11],[.27,.01,.11,.075]],Wg,Gg,Yg),t.polygon([[.22,.06,-.04],[.45,.03,0],[.22,.06,.04]],`#dda05a`),t.polygon([[-.13,.03,0],[-.46,.08,-.21],[-.54,.08,.13]],Wg);for(let e of[-1,1]){let n=t=>e*t;t.polygon([[-.22,.045,n(.08)],[.14,.08,n(.07)],[.12,.23,n(.57)],[-.09,.22,n(.77)],[-.13,.14,n(.39)]],Xg),t.polygon([[.12,.23,n(.57)],[.01,.17,n(.98)],[-.19,.1,n(1.13)],[-.09,.22,n(.77)]],Gg),t.polygon([[.01,.17,n(.98)],[-.31,.02,n(1.3)],[-.19,.1,n(1.13)],[-.09,.22,n(.77)]],Yg)}let n=t.mesh(`Harbor gull`),r=n.geometry,i=r.attributes.position,a=i.clone();for(let e=0;e<i.count;e++){let t=Math.max(0,Math.abs(i.getZ(e))-.14);a.setY(e,i.getY(e)-t*t*.56)}return r.morphAttributes.position=[a],n.updateMorphTargets(),n}function n_(e){let t=new Ga;t.name=`North Dock harbor traffic`,e.add(t);let n=new Ds({vertexColors:!0,side:2}),{aircraft:r,propeller:i}=Qg(n),{aircraft:a,rotor:o}=$g(n),s=e_(n),c=t_(n),l=[c,c.clone(),c.clone()];t.add(r,a,s,...l);let u=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`);function d(e,t=!1){let n=u?.matches?0:e,c=n+10,d=Math.floor(c/30)%2,f=c%30/22,p=d?a:r;if(r.visible=!d&&f<1,a.visible=!!d&&f<1,p.visible){let e=d?-1:1;p.position.set(e*(-27+f*54),2.48+.14*Math.sin(f*Math.PI),-17.15),p.rotation.set(.035*Math.cos(f*Math.PI*2),d?Math.PI-.14:.11,e*.026),d?o.rotation.y=n*9:i.rotation.x=.32+n*12}let m=(n+13)%76,h=m>=38;s.rotation.y=h?.12:Math.PI-.12,s.position.set((h?-1:1)*(25-m%38*50/38),-.57,-13.55);for(let e=0;e<l.length;e++){let r=l[e],i=n*.129+e*.17+.48;if(r.visible=!t||e<2,!r.visible)continue;let a=n*1.07+e*2.3;r.position.set(-3+12*Math.sin(i)-e*2.95,.94+e*.2+.14*Math.sin(i*2),-11.85-.95*(1-Math.cos(i))-.24*e),r.rotation.order=`YXZ`,r.rotation.y=Math.atan2(1.45*Math.sin(i),12*Math.cos(i))+.78,r.rotation.x=.2+.19*Math.sin(i-.3),r.morphTargetInfluences[0]=.15+Math.max(0,Math.sin(a*.34))*(.45+.4*Math.sin(a*5.6)),r.scale.setScalar(1-e*.12)}}return d(0),{update:d}}function r_(e,t){let n=e.createLinearGradient(-12,-7,11,7);n.addColorStop(0,`#427b82`),n.addColorStop(.57,`#50878b`),n.addColorStop(1,`#447781`),e.fillStyle=n,e.fillRect(-14,-7.5,28,15);for(let n=0;n<36;n++){let r=t()*28-14,i=t()*15-7.5,a=1+t()*2.8,o=e.createRadialGradient(r,i,0,r,i,a);o.addColorStop(0,n%2?`rgba(215,231,213,.13)`:`rgba(26,68,79,.15)`),o.addColorStop(1,`rgba(157,183,170,0)`),e.fillStyle=o,e.fillRect(r-a,i-a,2*a,2*a)}for(let n=0;n<34e3;n++)e.fillStyle=n%2?`rgba(221,226,207,.14)`:`rgba(31,50,55,.16)`,e.fillRect(t()*28-14,t()*15-7.5,.013+t()*.025,.016+t()*.022)}function i_(e,t){let n=new Ga,r=[];function i(e,t,n,i,a){let o=e.attributes.position,s=new X(t),c=new Float32Array(o.count*3);for(let e=0;e<c.length;e+=3)c[e]=s.r,c[e+1]=s.g,c[e+2]=s.b;e.setAttribute(`color`,new Po(c,3)),e.translate(n,i,a),r.push(e)}function a(e,t,n,r,a,o,s){i(new Ec(a,o,s),e,t,n,r)}function o(e,t,n,r,a,o){i(new Oc(a,a,o,10),e,t,n,r)}let s=72877;function c(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}a(`#a19983`,0,-.32,7.9,190,.61,36),a(`#a08e72`,0,-.48,-10.26,190,.77,.47),a(`#d7c6a0`,0,-.035,-10.23,190,.12,.52);for(let e=-38;e<=38;e+=2.6)a(`#d8ae58`,e,.029,-10.19,1.31,.018,.17),a(`#625c51`,e,.032,-9.74,.027,.012,.66);for(let e=-30;e<=30;e+=6)o(`#575856`,e,.025,-9.76,.25,.08),o(`#504e48`,e,.2,-9.76,.13,.32),o(`#dcac55`,e,.39,-9.76,.19,.1);for(let e of[-1,1]){for(let t=18;t<=65;t+=3.4)a(`#8d8779`,t*e,-.003,-2,.022,.014,17);for(let t of[-6,-2,2,6])a(`#918b7d`,e*37,-.002,t,42,.014,.021);for(let t of[21,31,41]){let n=t*e;for(let e of[-.7,.7])a(`#486063`,n+e,.2,-6.6,.09,.4,.55);for(let e=0;e<3;e++)a(`#966e4e`,n,.43,-6.82+e*.18,2,.09,.15)}for(let t of[23.5,40]){let n=t*e;o(`#536368`,n,1.64,-8.8,.073,3.28),a(`#4b5f66`,n,3.29,-8.8,.8,.16,.32),a(`#f5ce94`,n,3.2,-8.8,.67,.043,.27)}}let l=e(128,128,e=>{e.strokeStyle=`#405b60`,e.lineWidth=3.6,e.beginPath();for(let t=-1;t<=2;t++)e.moveTo(64*t,0),e.lineTo(64*t+64,128),e.moveTo(64*t,0),e.lineTo(64*t-64,128);e.stroke()});l.wrapS=l.wrapT=jn,l.anisotropy=Math.min(4,t);let u=new Ds({map:l,side:2,transparent:!0,depthWrite:!1}),d=[];function f(e,t,n,r){let a=1.02,s=new Jl(e,a),c=s.attributes.uv;for(let t=0;t<c.count;t++)c.setXY(t,c.getX(t)*e/.56,c.getY(t)*a/.54);s.rotateY(r),s.translate(t,.59,n),d.push(s);let l=Math.cos(r),u=-Math.sin(r),f=Math.ceil(e/2.65);for(let r=0;r<=f;r++){let i=e*(r/f-.5);o(`#4c6263`,t+l*i,.62,n+u*i,.041,1.2)}i(new Ec(e,.048,.046).rotateY(r),`#728781`,t,1.14,n)}f(36,0,-8.72,0);for(let e of[-1,1])f(15,e*18,-1.22,Math.PI/2);n.add(new Q(Um(d),u));for(let e of d)e.dispose();let p=e(512,256,(e,t,n)=>{e.fillStyle=`#367984`,e.fillRect(0,0,t,n);for(let r=0;r<2300;r++){let i=c()*t,a=c()*n,o=2+c()**2*35;e.strokeStyle=r%3?`rgba(24,76,93,.25)`:`rgba(232,220,176,.36)`,e.lineWidth=.7+c()*1.6,e.beginPath(),e.moveTo(i,a),e.quadraticCurveTo(i+o*.45,a+c()*2,i+o,a-.55),e.stroke()}});p.wrapS=p.wrapT=jn,p.repeat.set(29,6),p.anisotropy=Math.min(t,8);let m=new Q(new Jl(320,56),new Ds({map:p}));m.rotation.x=-Math.PI/2,m.position.set(0,-.59,-37.8),n.add(m);let h=new Q(new Jl(333,12.7),Ng(new Ds({fog:!1,map:Ug()})));h.visible=!1,h.position.set(0,1.76,-22),n.add(h);let g=new Map,_=new Bu,v=!1,y=null;function b(e){if(e===y)return;y=e,m.material.color.set(e?`#cc9bb5`:`#ffffff`);let t=e?ln:ue;function n(e){h.material.map=e,h.material.needsUpdate=!0,h.visible=!0}if(g.has(t)){let e=g.get(t);h.visible=!!e,e&&n(e)}else h.visible=!1,g.set(t,null),_.load(t,r=>{v?r.dispose():(r.colorSpace=ei,r.wrapS=Nn,r.repeat.x=9,r.offset.x=-4,g.set(t,r),y===e&&n(r))},void 0,()=>g.delete(t))}let x=new Q(Um(r),new cu({vertexColors:!0,roughness:.95}));n.add(x);for(let e of r)e.dispose();let S=n_(n),C=window.matchMedia(`(prefers-reduced-motion: reduce)`);return{group:n,setDusk:b,update(e,t){C.matches||(p.offset.x=Math.sin(e*.11)*.012,p.offset.y=e*.007),S.update(e,t)},dispose(){v=!0;for(let e of g.values())e&&e!==h.material.map&&e.dispose();g.clear()}}}function a_(e,t){let n=ke[e],r=new Ga,i=[],a=new Y,o=new Y(0,1,0);function s(e,t,n,r,a){let o=new X(t),s=e.attributes.position.count,c=new Float32Array(s*3);for(let e=0;e<s;e++)o.toArray(c,e*3);e.setAttribute(`color`,new Po(c,3)),e.translate(n,r,a),i.push(e)}function c(e,t,n,r,i,a,o){s(new Ec(i,a,o),e,t,n,r)}function l(e,t,n,r,i=6){a.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]);let c=new Oc(r,r,a.length(),i);c.applyQuaternion(new qi().setFromUnitVectors(o,a.normalize())),s(c,e,(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2)}let u=72017;function d(){return u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296}function f(e,t,r,i=.46){for(let a of[-1,1])c(n.apron,e+a*r*.38,i/2,t,.12,i,.4);for(let n=0;n<3;n++)c(`#ad8a62`,e,i,t+.18*(n-1),r,.085,.16)}function p(e,t,r){let i=[n.paint,n.apron,`#c28b4f`,`#91a8a1`,`#e1cdb4`,`#81584e`][Math.floor(d()*6)],a=[`#ac765a`,`#c49270`,`#865a43`,`#be8c63`][Math.floor(d()*4)];c(`#424b4b`,e,r+.065,t+.075,.33,.12,.36),c(i,e,r+.32,t,.36,.4,.23);for(let n of[-1,1])l(a,[e+n*.17,r+.41,t+.02],[e+n*.19,r+.17,t+.17],.052),l(`#4e5553`,[e+n*.105,r+.09,t+.18],[e+n*.105,r-.2,t+.23],.057);s(new Xl(.14,8,6),a,e,r+.64,t),c(`#47392f`,e,r+.735,t-.013,.205,.085,.19)}c(n.ground,0,-.23,-1,220,.42,80),c(n.accent,0,-.04,-9.86,133,.13,.32);for(let e of[-12,9]){c(n.type===`river`?`#8b7554`:n.type===`field`?`#a48b67`:`#9e9482`,e,.035,-10.64,6.55,.075,2.2);for(let t=0;t<9;t++)c(`#766f60`,e,.077,-9.63-t*.245,6.48,.01,.022);f(e,-10.15,6.1),f(e,-11.14,6.1,.88);for(let t=0;t<6;t++)t!==1&&p(e+(t-2.5)*.83,-10.15,.5),t!==4&&p(e+(t-2.5)*.81,-11.14,.92)}for(let e of[-1,1]){for(let t of[-7.1,-4.4,-1.7,1,3.7,6.4]){let r=e*16.36;if(c(n.accent,r,.02,t,.12,.035,1.55),n.type===`field`)for(let n=0;n<7;n++)c(n%2?`#b69b57`:`#c5a76a`,e*(21.4+n*.71),.05,t,.28,.14,2.6);else c(`#9b9882`,e*18.1,-.003,t,3,.035,.026)}if(f(e*19.7,-4.1,2.5),n.galilee)for(let t of[-6.8,0,6.8])c(n.apron,e*20.6,.42,t,.45,.84,2.4);else for(let t of[-7.5,2.1,6.3]){let n=e*(21.5+d()*1.9);c(`#a39679`,n,.14,t,1.38,.29,1.08),l(`#786947`,[n,.2,t],[n,1.5,t],.115);for(let e=0;e<3;e++){let r=new Xl(1,6,4).rotateY(e*.65);r.scale(.67+e*.09,.55+e*.08,.65),s(r,e===0?`#596345`:e===1?`#748156`:`#83905d`,n+(e-1)*.48,1.57+(e===1?.33:0),t)}}}if(n.type===`timber`){for(let e=-29;e<=31;e+=6)c(`#856647`,e,3,-12.25,.24,6,.3),c(`#42604f`,e,1.13,-12.25,.31,2.26,.37),l(`#a48257`,[e,4.22,-12.25],[e+1.4,5.82,-12.25],.106),l(`#a48257`,[e,4.22,-12.25],[e-1.4,5.82,-12.25],.106),l(`#c09b6b`,[e,5.76,-12.25],[e+3,6.61,-12.25],.11),l(`#c09b6b`,[e+3,6.61,-12.25],[e+6,5.76,-12.25],.11);c(`#785b40`,0,5.79,-12.25,74,.22,.36),c(`#baa480`,0,6.64,-13.8,80,.22,4.8);for(let e=-29;e<33;e+=6)c(`#e0d5b5`,e,5.69,-12.2,1.85,.09,.3)}else if(n.type===`school`){for(let e of[-15,12]){for(let t of[-3.5,3.5])for(let n of[-11.8,-13.6])c(`#e0e3d9`,e+t,1.45,n,.105,2.9,.13);for(let t of[-11.8,-13.6])c(`#32688a`,e,2.92,t,7.7,.18,.16);for(let t=-8;t<=8;t++)c(`#b9d3d7`,e+t*.47,3.04,-12.75,.24,.09,2.64)}for(let e=-30;e<30;e+=3)c(`#5b91aa`,e,.8,-14.75,.065,1.62,.065);for(let e of[.61,1.52])c(`#8baab1`,0,e,-14.75,67,.035,.04)}else if(n.type===`river`){c(`#59918c`,0,-.003,-16.95,210,.025,11.5);for(let e=0;e<74;e++)c(e%3?`#78a29a`:`#acc3a7`,d()*70-35,.013,-12-d()*7,1+d()*2,.008,.022);for(let e=0;e<62;e++){let e=d()*64-32,t=-11.63-d()*.9;for(let n=0;n<3;n++){let r=e+n*.14,i=r+d()*.25,a=.46+d()*.89;l(n%2?`#83875b`:`#a29b5e`,[r,0,t],[i,a,t-.06],.035,4),n===0&&l(`#835e3d`,[i-.015,a-.18,t-.058],[i+.012,a+.06,t-.063],.053,6)}}for(let e of[-19,16]){for(let t=0;t<8;t++)c(`#a08b69`,e,.12,-11.7-t*.29,1.54,.11,.25);for(let t of[-.62,.62])l(`#705e4e`,[e+t,0,-13.5],[e+t,.43,-13.5],.085)}}else if(n.type===`promenade`){c(`#c8b798`,0,.06,-13.2,150,.12,3.4),c(`#dfd1b2`,0,.34,-14.85,150,.56,.34);for(let e=-34;e<=34;e+=2.5)c(`#9cb2bf`,e,.86,-14.82,.055,.52,.055);for(let e of[.82,1.1])c(`#e4edf2`,0,e,-14.82,72,.045,.05);for(let e of[-16,15]){for(let t of[-3.4,3.4])for(let n of[-11.9,-13.9])c(`#e6eef2`,e+t,1.42,n,.13,2.84,.13);for(let t of[-11.9,-13.9])c(`#286078`,e,2.86,t,7.4,.17,.16);for(let t=-8;t<=8;t++)c(`#cfa36e`,e+t*.44,2.98,-12.9,.22,.08,2.42)}c(`#dbc79e`,0,-.006,-16.1,190,.022,2.4),c(`#286680`,0,-.004,-18,210,.025,2.6);for(let e=0;e<28;e++)c(e%2?`#8ad0dc`:`#d8f3f7`,d()*76-38,.014,-16.9-d()*1.8,1.4+d()*2.4,.008,.05)}else{for(let e of[-18,-15,16]){let t=-14.5,n=1.25,r=2.73+(e===16?.4:0);s(new Oc(n,n,r,18),`#a9aa96`,e,r/2,t),s(new kc(1.35,.68,18),`#8c9383`,e,r+.34,t);for(let n of[.27,.94,1.67,2.36])s(new Oc(1.268,1.268,.053,18),`#7b897b`,e,n,t)}c(`#938b70`,1,1.05,-15.95,8.2,2.1,2.5);for(let e=0;e<48;e++)c(`#aaa68c`,-3+e*.17,1.04,-14.68,.042,2.05,.033);for(let e of[-1,1])s(new Ec(8.6,.105,1.52).rotateX(e*.24),`#91694d`,1,2.22,-15.95+e*.7);for(let e=0;e<12;e++)c(`#c0a168`,0,-.004,-18-e*.55,140,.03,.23)}let m=new Q(Um(i),new cu({vertexColors:!0,roughness:.91}));r.add(m);for(let e of i)e.dispose();let h=t(1024,128,(e,t,r)=>{e.fillStyle=n.apron,e.fillRect(0,0,t,r),e.fillStyle=n.accent,e.fillRect(0,0,t,8),e.fillRect(0,120,t,8),e.fillStyle=`#fbf2dd`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`900 61px Arial,sans-serif`,e.fillText(n.name,335,68,570),e.fillStyle=n.accent,e.fillRect(644,30,4,66),e.direction=`rtl`,e.font=`bold 62px Arial,sans-serif`,e.fillText(n.he,818,65,304)}),g=new Q(new Jl(7.1,.89),new Ds({map:h}));g.position.set(-1.45,.53,-8.95),r.add(g);let _=new Xo,v=-18.8,y=-9.85,b=11.6;_.setAttribute(`position`,new Z([-171,b,v,171,b,v,-171,.023,v,171,.023,v,-171,.023,y,171,.023,y],3)),_.setAttribute(`uv`,new Z([0,1,1,1,0,.24,1,.24,0,0,1,0],2)),_.setIndex([2,3,1,2,1,0,4,5,3,4,3,2]);let x=new Q(_,Ng(new Ds({fog:!1,map:Ug()})));x.visible=!1,r.add(x);let S=!1,C=N(e);return{group:r,ready:C&&typeof document<`u`?new Promise(e=>{new Bu().load(C,t=>{S?(t.dispose(),e()):(t.colorSpace=ei,t.wrapS=Nn,t.repeat.x=7,t.offset.x=-3,x.material.map=t,x.material.needsUpdate=!0,x.visible=!0,e())},void 0,()=>e())}):Promise.resolve(),dispose(){S=!0}}}function o_(e){let t=new Sc(e);return t.colorSpace=ei,t}function s_(e,t){let n=Re(t),r=new Map,i=n.map(t=>{if(!r.has(t.kind)){let e=o_(on(t.kind));r.set(t.kind,Ng(new Ds({map:e,transparent:!0,depthWrite:!1,toneMapped:!1})))}let n=new Q(new Jl(t.width,t.height),r.get(t.kind));return n.name=`Scenery `+t.kind,e.add(n),n}),a=n.map(()=>-1);return function(e,r,o){let s=Xt(n,t,e,r,o);for(let e=0;e<n.length;e++){let t=n[e],r=i[e];if(r.visible=t.visible,!r.visible)continue;r.position.set(t.x,t.y,t.z);let o=t.frame+(t.facing<0?t.frames:0);if(a[e]===o)continue;a[e]=o;let s=r.geometry.attributes.uv,c=(t.frame+ +(t.facing<0))/t.frames,l=(t.frame+(t.facing<0?0:1))/t.frames;s.setX(0,c),s.setX(1,l),s.setX(2,c),s.setX(3,l),s.needsUpdate=!0}return s}}function c_(e){let t=new Ds({toneMapped:!1,color:`#bac4c7`}),n=new Q(new Jl(39,.67),t);n.position.set(0,3.54,-11.05),e.add(n);let r=null,i=null,a=null,o=-1;return{set(e){if(r===e)return;r=e,i?.dispose();let n=o_(jt(e));n.wrapS=jn,n.repeat.x=5.7,n.anisotropy=2,i=n,t.map=n,t.needsUpdate=!0},update(e,n,r){r?(a||(a=o_(r.image),a.wrapS=jn,a.repeat.x=5.7),o!==r.version&&(a.needsUpdate=!0,o=r.version),t.map=a):(t.map=i,i&&(i.offset.x=xt(e,n)))},dispose(){i?.dispose(),a?.dispose()}}}function l_(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#374355`,t.fillRect(0,0,256,256);let n=[`#717986`,`#757d88`,`#697584`,`#7b828a`,`#6d7985`];for(let e=0;e<8;e++)for(let r=-1;r<5;r++){let i=64*r+e%2*32,a=e*32;t.fillStyle=n[Math.abs(e*7+r*3)%5],t.fillRect(i+1,a+1,63,31),t.fillStyle=`#acb2b34d`,t.fillRect(i+2,a+1,61,1)}let r=new Sc(e);r.colorSpace=ei,r.wrapS=r.wrapT=jn,r.repeat.set(22,22),r.anisotropy=4;let i=new Q(new Jl(75,75),new cu({map:r,roughness:.97}));return i.rotation.x=-Math.PI/2,i.position.y=-.022,i}function u_(e){let t=[[-25,-16],[25,-16],[25,22],[-25,22],[-25,-16]],n=[],r=[],i=[],a=e?-4.2:-1.85,o=e?8.45:10.8,s=e?-.04:.26;for(let c=0;c<4;c++){let[l,u]=t[c],[d,f]=t[c+1],p=s+Math.hypot(d-l,f-u)/(e?57:24);n.push(l,a,u,d,a,f,l,o,u,d,o,f),r.push(s,0,p,0,s,1,p,1);let m=4*c;i.push(m,m+1,m+2,m+1,m+3,m+2),s=p}let c=new Xo;return c.setAttribute(`position`,new Z(n,3)),c.setAttribute(`uv`,new Z(r,2)),c.setIndex(i),c}function d_(e,t=!1){let n=new Ga,r=[],i=[];function a(e,t,n,i,a,o,s,c=r){let l=new Ec(i,a,o),u=new X(s),d=l.attributes.position.count,f=new Float32Array(d*3);for(let e=0;e<d;e++)u.toArray(f,e*3);l.setAttribute(`color`,new Po(f,3)),l.translate(e,t,n),c.push(l)}function o(e,t){n.add(new Q(Um(e),t));for(let t of e)t.dispose()}n.add(l_()),a(0,.05,-10.2,41,.12,.24,`#8a9697`);for(let e of[-12,7.4]){for(let t of[-1,1])a(e+t*1.18,.24,-11.08,.26,.47,.66,`#707c86`),a(e+t*1.18,.68,-11.38,.08,.54,.08,`#455565`);for(let t=-1;t<=1;t++)a(e,.48,-11.08+.18*t,3.25,.11,.15,`#ab7f60`);a(e,.9,-11.38,3.25,.17,.09,`#ad8261`)}for(let e of[-1,1]){for(let t of[-6.45,1.8,6.4]){let n=e*17.25;for(let e=-1;e<=1;e++)a(n+e*.15,.54,t,.13,.072,2.95,`#ae7f5a`);for(let e of[-1,1])a(n,.28,t+e*1.06,.4,.48,.09,`#364451`)}for(let t of[-5,4])a(e*16.5,.72,t,.085,.08,6.2,`#6c878e`);for(let t of[-8.1,-5,-1.9,.9,4,7.1])a(e*16.5,.38,t,.085,.75,.085,`#54707a`)}let s=[];for(let[e,n]of[[-19,-2.2],[2.2,19]]){for(let r=e;!t&&r<=n+.86;r+=.43)for(let t of[-1,1]){let i=Math.max(e,r-.86),a=Math.min(n,r);if(a<=i)continue;let o=e=>.15+1.3*(t>0?(e-r+.86)/.86:(r-e)/.86);s.push(i,o(i),-10.23,a,o(a),-10.23)}t&&a((e+n)/2,.53,-10.23,n-e,.047,.047,`#87929a`),a((e+n)/2,t?1.02:1.46,-10.23,n-e,.054,.061,`#71828a`);for(let t=e;t<=n;t+=2.7)a(t,.78,-10.23,.065,1.51,.065,`#687980`);a(n,.78,-10.23,.065,1.51,.065,`#687980`)}if(t){for(let e of pe)a(e,1.85,-11.9,.085,3.7,.085,`#5d635f`);for(let e=1;e<pe.length;e++){let t=pe[e-1],n=(pe[e]-t)/9;for(let e=0;e<9;e++){let r=Fe(e/9),o=Fe((e+1)/9);s.push(t+e*n,r,-11.9,t+(e+1)*n,o,-11.9),e&&(a(t+e*n,r-.072,-11.9,.032,.144,.032,`#564940`),a(t+e*n,r-.17,-11.9,.092,.132,.092,e%3?`#ffc58c`:`#fff0be`,i))}}}let c=new Xo;c.setAttribute(`position`,new Z(s,3)),n.add(new pc(c,new tc({color:`#78878c`,transparent:!0,opacity:.42,depthWrite:!1})));for(let e of $e){a(e,.22,-10.35,.44,.44,.44,`#546472`),a(e,2.82,-10.35,.135,5.35,.135,`#7f919b`),a(e,5.47,-10.04,.095,.095,.78,`#a1aeb0`),a(e,5.4,-9.67,1.05,.22,.3,`#35454f`);for(let t of[-1,1])a(e+t*.246,5.37,-9.513,.398,.108,.018,`#ffedca`,i)}o(r,new cu({vertexColors:!0,roughness:.86})),o(i,new Ds({vertexColors:!0,toneMapped:!1}));let l={value:0},u=Ng(new Ds({fog:!1,toneMapped:!1,map:Ug()}));t&&(u.onBeforeCompile=e=>{e.uniforms.harborTime=l,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float harborTime;`).replace(`#include <map_fragment>`,`
        #ifdef USE_MAP
          vec2 coastUv=vMapUv;
          float water=1.-smoothstep(.27,.44,coastUv.y);
          coastUv.x+=water*.00125*sin(coastUv.y*161.+harborTime*1.25);
          coastUv.y+=water*.00085*sin(coastUv.x*47.-harborTime*.78);
          diffuseColor*=texture2D(map,coastUv);
        #endif`)});let d=new Q(u_(t),u);d.visible=!1,n.add(d);let f=!1;return new Bu().load(e,e=>{f?e.dispose():(e.colorSpace=ei,e.wrapS=Nn,e.anisotropy=2,d.material.map=e,d.material.needsUpdate=!0,d.visible=!0)}),{group:n,updateWater:t?(e,t)=>{l.value=t?0:e}:null,dispose(){f=!0}}}function f_(e,t,n){let r=new Sc(n);r.colorSpace=ei,r.wrapS=r.wrapT=jn,r.repeat.y=2,r.anisotropy=4;function i(e){let t=r.image;(t.width!==e.width||t.height!==e.height)&&r.dispose(),r.image=e,r.needsUpdate=!0}let a=Yt(e=>{r.repeat.y=1,r.wrapT=Mn,i(e)}),o=[];function s(e,n,r,i,a,s,c){let l=W(e),u=Math.cos(s),d=Math.sin(s),f=(e,t)=>[r+e*u+t*d,a-e*d+t*u];for(let[e,r]of l.entries()){let a=be(f(r.center,0)[0]);for(let e=0;e<4;e++){let t=n/4,l=-e*.34,u=new Jl(r.width,t+.025),d=u.attributes.uv,p=[];for(let t=0;t<d.count;t++){let i=d.getX(t),o=d.getY(t),s=(e+.008+o*.984)/4,l=r.width/(n*2);d.setXY(t,r.phase+(r.mirror?1-i:i)*l,(1-a+s)/2);let u=c*(.89+.11*o)*(.98-.055*e);p.push(u*.99,u,u*1.025)}u.setAttribute(`color`,new Z(p,3));let[m,h]=f(r.center,l);u.rotateY(s),u.translate(m,i-n/2+(e+.5)*t,h),o.push(u)}if(e===l.length-1)continue;let u=(r.center+l[e+1].center)/2;for(let e=0;e<8;e++){let r=i-n/2+(e+1)*n/8,a=-e*.17+.045,[o,c]=f(u,a-.1);t.part(null,`box`,e%2?`#35404a`:`#303a45`,o,r-.5,c,.53,1,.24,0,s);let[l,d]=f(u,a+.024);t.part(null,`box`,e%3?`#af925d`:`#e1be77`,l,r-.025,d,.35,.03,.05,0,s)}}}s(40,2.77,0,2.04,-11.32,0,.79);for(let e of[-1,1])s(23,2.75,e*18.22,1.99,-.25,-e*Math.PI/2,.66),s(10.4,2.75,e*14.6,1.99,11.24,Math.PI,.61);let c=Um(o);o.forEach(e=>e.dispose());let l=Ng(new Ds({map:r,vertexColors:!0})),u=new Q(c,l);u.name=`Raked supporter sections`,e.add(u);let d=new Jl(1,1,16,4),f=d.attributes.position,p=d.attributes.uv,m=[];f.setUsage(oi),p.setUsage(oi);for(let e=0;e<f.count;e++){let t=p.getX(e),n=.77+.16*Math.cos(7*Math.PI*t)+.05*Math.cos(13*Math.PI*t);m.push(n,n,n)}d.setAttribute(`color`,new Z(m,3));let h=new Ds({vertexColors:!0,side:2,map:Ug()}),g=new Q(d,h);g.visible=!1,g.frustumCulled=!1,g.name=`Three-point supporter banner`,e.add(g);let _=g.clone();_.name=`Baseline three-point banner`,e.add(_);let v=``,y=[];return{setClubs(e){a.setClubs(e);let t=e.map(e=>[e.name,e.colors.body,e.colors.accent,e.colors.shade,e.colors.light].join(`:`)).join(`/`);t!==v&&(v=t,y.forEach(e=>e.dispose()),y=e.map(e=>{let t=new Sc(nt(e));return t.colorSpace=ei,t}))},setFallback(e){a.atlas||i(e)},update(e,t,n){let r=Nt(t,e,n);if(_.visible=g.visible=r>.015&&y.length===2,!g.visible)return;let i=t.team,a=y[i];h.map!==a&&(y.includes(h.map)||h.map.dispose(),h.map=a,h.needsUpdate=!0),g.position.set(bt[i],3.56,-10.99);let o=i===0?1:-1;_.position.set(o*17.99,3.42,-2.55),_.rotation.y=-o*Math.PI/2;let s=n?0:Math.sin(e*4);for(let e=0;e<f.count;e++){let t=p.getX(e),n=Math.floor(e/17)/4*r;f.setXYZ(e,(t-.5)*4.65,-n*(1.98+.08*Math.sin(Math.PI*t)),.06*Math.cos(t*Math.PI*7)+n*(.16+.1*s*Math.sin(t*9+n*2))),p.setY(e,1-n)}f.needsUpdate=!0,p.needsUpdate=!0},dispose(){a.dispose(),r.dispose(),y.forEach(e=>e.dispose()),c.dispose(),l.dispose(),d.dispose(),h.dispose()}}}var p_={width:1280,height:720,rows:[[512,720],[340,512],[168,340],[0,168]],seats:[0,115,247,379,511,643,775,907,1039,1171,1280]},m_=2.44/720,h_=.42,g_=.84,__=.9;function v_(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function y_(e,t,n=7.7){let r=v_(t),i=p_.seats.length-1,a=[];for(let t=-Math.floor(e/2/n)*n;t<=e/2-1e-6;t+=n)Math.abs(t)<e/2-.9&&a.push(t);let o=[],s=[];for(let t=0;t<p_.rows.length;t++){let n=[],c=-e/2+(t%2?.22:0),l=-1,u=[];for(;c<e/2;){let t=a.find(e=>c+.3>e-.9/2&&c<e+.9/2);if(t!=null){c=t+__/2;continue}u.length||(u=Array.from({length:i},(e,t)=>t));let o=-1;for(let e=0;e<u.length*2;e++){let e=Math.floor(r()*u.length),t=u[e],n=s.find(e=>Math.abs(e.x+e.w/2-(c+.22))<.25);if(t!==l&&t!==n?.person){o=t,u.splice(e,1);break}}o<0&&(o=u.pop());let[d,f]=[p_.seats[o],p_.seats[o+1]],p=(f-d)*m_,m=a.find(e=>e-.9/2>c&&e-.9/2<c+p),h=Math.min(e/2,m==null?1/0:m-__/2);c+p>h?c=h:(n.push({x:c,w:p,person:o,mirror:r()<.45,shade:.9+r()*.2,warm:r()}),l=o,c+=p)}o.push(n),s=n}return{rows:o,aisles:a}}function b_(e,t,n){let r=y_(e,n),i=[],a=[],o=[],s=[],c=(e,t,n,r,c,l,u,d,f)=>{let p=i.length/3;i.push(...e,...t,...n,...r),a.push(...c,...l,...u,...d),o.push(...f),s.push(p,p+1,p+2,p,p+2,p+3)},l={pos:[],col:[],idx:[]},u=(e,t,n,r,i,a,o)=>{let s=l.pos.length/3;l.pos.push(e,r,i,t,r,i,t,r,a,e,r,a,e,n,i,t,n,i,t,r,i,e,r,i);for(let e=0;e<4;e++)l.col.push(.3*o,.31*o,.33*o);for(let e=0;e<4;e++)l.col.push(.2*o,.21*o,.23*o);l.idx.push(s,s+1,s+2,s,s+2,s+3,s+4,s+5,s+6,s+4,s+6,s+7)},d=0,f=[];for(let[n,i]of r.rows.entries()){let[a,o]=p_.rows[n],s=(o-a)*m_,l=-n*h_,p=1-o/p_.height,m=1-a/p_.height,h=t*g_**n;for(let e of i){let[t,n]=[p_.seats[e.person],p_.seats[e.person+1]],r=t/p_.width,i=n/p_.width;e.mirror&&([r,i]=[i,r]);let a=h*e.shade,o=.97+.06*e.warm,u=a*.86,f=e=>[e*.9*o,e*.97,e*1.06/o];c([e.x,d,l],[e.x+e.w,d,l],[e.x+e.w,d+s,l],[e.x,d+s,l],[r,p],[i,p],[i,m],[r,m],[...f(u),...f(u),...f(a),...f(a)])}if(n<r.rows.length-1){let i=[-e/2,...r.aisles.flatMap(e=>[e-__/2,e+__/2]),e/2];for(let e=0;e<i.length;e+=2)i[e+1]>i[e]&&u(i[e],i[e+1],d+s-.06,d+s,l-.003,l-h_,g_**n*t*1.1)}f.push(d+s),d+=s}for(let e of r.aisles){let n=0;for(let[i]of r.rows.entries()){let[r,a]=p_.rows[i],o=(a-r)*m_,s=-i*h_;for(let r=0;r<2;r++){let a=n+o*r/2,c=n+o*(r+1)/2;u(e-__/2,e+__/2,a,c,s+.001-r/2*h_,s-h_*(r+1)/2,g_**i*t*1.5)}n+=o}}let p=(e,t,n,r,i,a)=>u(e,t,n,r,i,a,1.1);p(-e/2,e/2,.5,.54,.08,.04);for(let t=-e/2+.4;t<e/2;t+=1.6)p(t,t+.035,0,.5,.07,.05);let m=new Xo;m.setAttribute(`position`,new Z(i,3)),m.setAttribute(`uv`,new Z(a,2)),m.setAttribute(`color`,new Z(o,3)),m.setIndex(s);let h=new Xo;return h.setAttribute(`position`,new Z(l.pos,3)),h.setAttribute(`color`,new Z(l.col,3)),h.setIndex(l.idx),h.computeVertexNormals(),{photo:m,concrete:h,plan:r,height:d}}var x_=[`#596d78`,`#835f53`,`#376b68`,`#c68a61`,`#777e86`,`#8b4c49`,`#3a536b`,`#b7ad99`,`#414455`],S_=[`#9b6652`,`#cc936e`,`#634639`,`#d2a286`,`#855e51`,`#ac805f`];function C_(){let e=[[.233,.415,.214],[.242,.451,.246],[.162,.478,.258],[-.094,.465,.251],[-.165,.506,.237],[-.206,.716,.254],[-.248,.858,.244],[-.255,.876,.219],[-.277,.853,.22]],t=[],n=[],r=[-1,-.82,0,.82,1];for(let[i,[a,o,s]]of e.entries()){for(let e of r){let n=e*e;t.push(e*s,o+n*(i<5?.021:-.022),a+n*(i<4?-.016:.061))}if(i)for(let e=0;e<r.length-1;e++){let t=(i-1)*r.length+e,a=t+r.length;n.push(t,t+1,a,a,t+1,a+1)}}let i=new Xo;i.setAttribute(`position`,new Z(t,3)),i.setIndex(n),i.computeVertexNormals();let a=new Xs(i,new cu({roughness:.53,metalness:.02,side:2}),z.length);a.name=`Lower bowl folding seats`;let o=new Wa,s=new X;for(let[e,t]of z.entries())o.position.set(t.x-.22*t.normalX,t.seatY,t.z-.22*t.normalZ),o.rotation.y=Math.atan2(t.normalX,t.normalZ),o.updateMatrix(),a.setMatrixAt(e,o.matrix),s.set(t.tier?`#31515d`:`#32616b`).multiplyScalar(.86+.17*t.eagerness),a.setColorAt(e,s);return a.computeBoundingSphere(),a}function w_(e,t,n,i,a){let o=n(1024,450,(e,t,n)=>{e.fillStyle=`#132131`,e.fillRect(0,0,t,n);for(let n=0;n<9;n++){let r=19+n*47;e.fillStyle=n%2?`#273341`:`#23303e`,e.fillRect(0,r+7,t,36);for(let t=-1;t<25;t++){let a=t*44+n%2*21+i()*5,o=.71+n*.025;if(t%12==4||i()<.08)continue;let s=x_[Math.floor(i()*x_.length)],c=S_[Math.floor(i()*S_.length)];e.save(),e.translate(a,r),e.scale(o,o);function l(t,n,r,i,a){e.fillStyle=a,e.beginPath(),e.ellipse(t,n,r,i,0,0,Math.PI*2),e.fill()}l(0,23,14,17,s),l(0,3,7,9,c),l(0,-2,7.4,4.6,`#352d30`),l(-12,25,4,9,s),l(12,25,4,9,s),l(-11,32,3.7,6,c),l(11,32,3.7,6,c),e.restore()}}}),s=Ng(new Ds({map:o,vertexColors:!0})),c=[o];function u(e){e.colorSpace=ei,e.wrapS=jn,e.anisotropy=4,e.needsUpdate=!0}u(o);let d=f_(e,t,o.image),p=!0;a&&new Bu().load(a,e=>{p?(u(e),d.setFallback(e.image),s.map=e,s.needsUpdate=!0,c.push(e)):e.dispose()},void 0,()=>{});let m=[];function g(t,n,r,i,a,o,c,l,u,d=s){let f=new Jl(t,n,16,2),p=f.attributes.uv,h=[];for(let e=0;e<p.count;e++){let t=p.getX(e),n=p.getY(e);p.setX(e,t*c+l);let r=(.44-.21*n)*u*(.95+.05*Math.cos(t*12));h.push(r*.88,r*.96,r*1.07)}if(f.setAttribute(`color`,new Z(h,3)),f.rotateY(o),f.translate(r,i,a),d===s){m.push(f);return}let g=new Q(f,d);return e.add(g),g}let _=new Ds({vertexColors:!0,map:Ug()}),v=g(Ct*2,2.77,0,2.04,-11.29,0,2,0,1,_);v.visible=!1;let y=!1,b=!1,x=!1;function S(e){b=Qt(e),v.visible=b&&x,b&&!y&&(y=!0,new Bu().load(Ue,e=>{p?(u(e),c.push(e),_.map.dispose(),_.map=e,_.needsUpdate=!0,x=!0,v.visible=b):e.dispose()},void 0,()=>{y=!1}))}let C=[];function w(e,t,n,r,i,a,o,s){let{photo:c,concrete:l}=b_(e,o*.44,s);for(let e of[c,l])e.rotateY(a),e.translate(n,r-t/2,i);m.push(c),C.push(l)}w(42,2.44,0,4.77,-12.5,0,.68,1561);for(let e of[-1,1])w(24,2.48,e*19.3,4.55,-.25,-e*Math.PI/2,.45,1562+e);for(let e of[-1,1])w(11.4,2.48,e*15.1,4.55,12.48,Math.PI,.48,1566+e);let T=new Q(Um(m),s);T.name=`Upper terracing`,e.add(T);for(let e of m)e.dispose();let E=new cu({vertexColors:!0,roughness:.86,metalness:.05}),D=new Q(Um(C),E);D.name=`Upper terrace concrete`,e.add(D);for(let e of C)e.dispose();let O=t.part;e.add(C_());let k=-1/0,A=0,j=z.length,M=new Xo,N=new Z(new Float32Array(j*12),3).setUsage(oi),P=new Z(new Float32Array(j*8),2).setUsage(oi),F=[],ee=[],te=new Int16Array(j).fill(-1),ne=Ng(new Ds({alphaTest:.32,vertexColors:!0,map:Ug()}));for(let[e,t]of z.entries()){let n=e*4;ee.push(n,n+1,n+2,n,n+2,n+3);for(let e=0;e<4;e++){let n=t.shade*(e<2?.82:1);F.push(n*.96,n,n*1.025)}}M.setAttribute(`position`,N),M.setAttribute(`uv`,P),M.setAttribute(`color`,new Z(F,3)),M.setIndex(ee);let ie=new Q(M,ne);ie.visible=!1,ie.frustumCulled=!1,e.add(ie);let ae=[],oe,I,se,le=nn.baseRows;function L(){if(!oe||ae.length!==2)return;let e=ye(oe,ae,I,se);le=e.height/l.height,te.fill(-1);let t=new Sc(e);t.colorSpace=ei,t.anisotropy=4,ne.map?.dispose(),ne.map=t,ne.needsUpdate=!0,ie.visible=!0,k=-1/0}new zu().load(re,e=>{p&&(oe=e,L())}),new zu().load(ft,e=>{p&&(I=e,L())},void 0,()=>{}),new zu().load(r,e=>{p&&(se=e,L())},void 0,()=>{});function ue(e,t,n,r){let i=t;for(let t of e)t-1.04>i&&r((i+t-1.04)/2,t-1.04-i),i=t+1.04;n>i&&r((i+n)/2,n-i)}let de=f.filter(e=>!e.yaw).map(e=>e.x),fe=f.filter(e=>e.x>18).map(e=>e.z);for(let e of[0,1]){let t=e?-10.57:-9.47,n=e?.83:.09;ue(de,-19,19,(r,i)=>{e&&O(null,`box`,`#253943`,r,.39,t-.2,i,.78,.92),O(null,`box`,`#293b46`,r,n+.36,t-.11,i,.065,.1)});for(let t of[-1,1]){let r=t*(e?17.96:16.99);ue(fe,-8.81,8.59,(t,i)=>{e&&O(null,`box`,`#25343d`,r,.39,t,.97,.78,i),O(null,`box`,`#293b46`,r,n+.36,t,.1,.065,i)})}}for(let e of z){if(e.normalZ>=0)continue;let t=Math.atan2(e.normalX,e.normalZ),n=.18,r=e.x-e.normalX*n,i=e.z-e.normalZ*n;e.tier&&O(null,`box`,`#263943`,r,.395,i,.71,.79,.75,0,t),O(null,`box`,`#42535b`,r,e.seatY+.21,i,.095,.42,.11,0,t)}let pe=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),me={},he={};function ge(e,t,n,r,i=0,a=1){if(!ie.visible)return;let o=!1;for(let s=i;s<j;s+=a){let i=z[s];$t(me,i,t,e,n,!!I);let a=i.height*nn.width/nn.height,c=r.x-i.x,u=r.z-i.z,d=Math.hypot(c,u)||1,f=u/d,p=-c/d,{row:m,col:g,mirror:_,height:v}=h(he,i,me,t,-p,f,!!se,n),y=m*nn.columns+g,b=y*2+Number(_),x=d>1.8;for(let e=0;e<4;e++){let t=e===1||e===2,n=e>=2,r=(t?.5:-.5)*a+(n?me.lean*.22:0),c=s*4+e,u=n?me.forward:0;N.setXYZ(c,i.x+f*r+i.normalX*u,i.seatY+(n&&x?i.height*v:0),i.z+p*r+i.normalZ*u),te[s]!==b&&(P.setXY(c,(y%l.columns+(_===t?0:1))/l.columns,(le-1-Math.floor(y/l.columns)+ +!!n)/le),o=!0)}te[s]=b}o&&(P.needsUpdate=!0),N.needsUpdate=!0}let _e=new Xo,ve=[],R=new Z(new Float32Array(an.length*12),3).setUsage(oi),xe=new Z(new Float32Array(an.length*8),2).setUsage(oi);for(let e=0;e<an.length;e++){let t=e*4;ve.push(t,t+1,t+2,t,t+2,t+3)}_e.setAttribute(`position`,R),_e.setAttribute(`uv`,xe),_e.setIndex(ve);let B=new Ds({alphaTest:.2,toneMapped:!1,color:`#ddd9d4`}),Se=new Q(_e,B);Se.frustumCulled=!1,e.add(Se);function V(e,t){if(S(t),e.every((e,t)=>ae[t]===e))return;ae.splice(0,2,...e),L(),d.setClubs(e),B.map?.dispose();let n=new Sc(cn(e));u(n),B.map=n,B.needsUpdate=!0}function H(e,t,n){an.forEach((r,i)=>{let a=be(r),o=n?0:Ge(t,e,r,a),s=Be(e,i,o,n),c=Math.cos(s),l=Math.sin(s),u=at(e,i,n),d=1.36+o*.16;for(let e=0;e<4;e++){let t=+(e===1||e===2),n=+(e>=2),o=(t-.414)*1.95,s=(n-.031)*1.95;R.setXYZ(i*4+e,r+o*c-s*l,d+o*l+s*c,-9.94),xe.setXY(i*4+e,(u+t)/8,(1-a+n)/2)}}),R.needsUpdate=!0,xe.needsUpdate=!0}let Ce=[],we=new Sc(ce());we.colorSpace=ei,we.anisotropy=2,new zu().load(ht,e=>{p&&(we.image=ce(e),we.needsUpdate=!0)});for(let[e,{x:t,z:n,yaw:r}]of f.entries()){let i=new Jl(2.28,2.68),a=i.attributes.uv;for(let t=0;t<a.count;t++)a.setXY(t,(e%4+.004+a.getX(t)*.992)/4,(1-Math.floor(e/4)+.004+a.getY(t)*.992)/2);i.rotateY(r),i.translate(t,2.02,n),Ce.push(i);let o=Math.cos(r),s=Math.sin(r);function c(e,i,a,c,l,u,d){return O(null,`box`,d,t+o*e+s*a,i,n-s*e+o*a,c,l,u,0,r)}c(0,3.4,.035,2.41,.13,.22,`#38464b`);for(let e of[-1,1])c(e*1.175,1.99,.005,.1,2.78,.19,`#536269`);for(let e=0;e<6;e++){let t=.76-e*.127,n=.17+e*.31;c(0,t/2,n,1.97,t,.32,e%2?`#455056`:`#414c50`),c(0,t-.007,n+.135,1.9,.022,.047,`#c0ad7e`)}for(let e of[-1,1]){for(let t of[.22,.97,1.72])c(e*.96,1.08-.41*t,t,.038,.71,.038,`#8b9ba0`);let t=c(e*.96,1.02,.97,.048,.054,1.82,`#a3afb0`);t.rotation.order=`YXZ`,t.rotation.x=.389}}let Te=new Q(Um(Ce),new Ds({map:we}));e.add(Te);for(let e of Ce)e.dispose();O(null,`box`,`#13232e`,0,3.54,-11.91,42,.25,.48),O(null,`box`,`#345551`,0,3.65,-11.62,41,.038,.05);for(let e of[-1,1])O(null,`box`,`#172632`,e*18.7,3.44,-.25,.48,.27,24);for(let e of[-15.4,-7.7,0,7.7,15.4]){O(null,`box`,`#1a2735`,e,4.79,-12.45,.34,2.24,.18);for(let t=0;t<5;t++)O(null,`box`,t%3?`#916440`:`#d08a48`,e-.1,3.8+t*.44,-12.34,.059,.054,.042)}O(null,`box`,`#0b1c2c`,0,6.24,-11.67,42,1.08,.64),O(null,`box`,`#426169`,0,5.83,-11.29,41,.055,.09);for(let e of[-1,1])O(null,`box`,`#1e2c38`,e*18.57,5.75,-.25,.4,.62,24);return{setClubs:V,update(e,t,n,r){let i=pe?.matches;if(n){if(e>=k&&e-k<1/12)return;k=e,d.update(e,t,i),H(e,t,i),ge(e,t,i,r)}else e!==k&&(k=e,A^=1,A?d.update(e,t,i):H(e,t,i),ge(e,t,i,r,A,2))},dispose(){p=!1,d.dispose(),ne.map?.dispose(),B.map?.dispose();for(let e of c)e.dispose()}}}var T_=2048,E_=.015,D_=9,O_=1.5,k_=1.6,A_=26,j_=new Y,M_=new Y,N_=new Y,P_=new Y(0,1,0);function F_(e,t,n,r,i=T_){j_.crossVectors(P_,t),j_.lengthSq()<1e-8&&j_.set(1,0,0),j_.normalize(),M_.crossVectors(t,j_);let a=1/0,o=-1/0,s=1/0,c=-1/0;for(let e=0;e<r;e++){let t=n[3*e],r=n[3*e+1],i=n[3*e+2],l=t*j_.x+r*j_.y+i*j_.z,u=t*M_.x+r*M_.y+i*M_.z;l<a&&(a=l),l>o&&(o=l),u<s&&(s=u),u>c&&(c=u)}r||(a=o=s=c=0);let l=Math.max(D_,o-a+2*k_,c-s+2*k_),u=i*E_,d=Math.min(u,Math.ceil(l/O_)*O_),f=d/i,p=Math.round((a+o)/2/f)*f,m=Math.round((s+c)/2/f)*f;N_.copy(j_).multiplyScalar(p).addScaledVector(M_,m),e.target.position.copy(N_),e.target.updateMatrixWorld(),e.position.copy(N_).addScaledVector(t,A_),e.updateMatrixWorld();let h=e.shadow.camera,g=d/2;return h.right!==g&&(h.left=h.bottom=-g,h.right=h.top=g,h.near=10,h.far=42,h.updateProjectionMatrix()),f}function I_(e){let t=new Ds({map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#if defined( USE_COLOR )
        diffuseColor.a=clamp(diffuseColor.a*vColor.r,0.,1.);
      #endif`)},t.customProgramCacheKey=()=>`athlete-blob-alpha`,t}function L_(e,t){let n=Math.max(0,e||0),r=n/Math.max(.35,t.y);return{dx:-t.x*r,dz:-t.z*r,scale:1+.42*n,alpha:1/(1+1.6*n)}}function R_(e){let t=Math.max(0,e);return{alpha:1.35*(1-q.smoothstep(t,.01,.35)),scale:.86+.5*q.smoothstep(t,0,.35)}}var z_=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n};function B_(e,t,n,r,i,a=z_){let o=Math.ceil(t+r),s=Math.ceil(n+i);t=Math.floor(t),n=Math.floor(n),r=o-t,i=s-n;let c=a(r,i);return c.getContext(`2d`).drawImage(e,t,n,r,i,0,0,r,i),{x:t,y:n,copy:c}}function V_(e,{x:t,y:n,copy:r}){e.clearRect(t,n,r.width,r.height),e.drawImage(r,t,n)}var H_=Math.PI*2,U_=q.clamp;function W_(e){return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}function G_(e,t,n,r){let i=r?.image||document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=r||new Sc(i);return a.needsUpdate=!0,a.colorSpace=ei,a}function K_(t=!1,n=null,r=null,i=!1,a,o,s=null){let c=n||r||i?48:64;return G_(32*c,19*c,(o,l,u)=>{let d=W_(73001);o.scale(c,c),o.translate(l/c/2,u/c/2),o.fillStyle=i?`#343848`:r?.colors.shade||s?.colors.shade||n?.apron||(t?`#2b525b`:`#16343a`),o.fillRect(-16,-9.5,32,19),o.lineWidth=.025;for(let e=0;e<4;e++){o.strokeStyle=n?e%2?n.accent:n.floor:e%2?`#37615b`:`#4b776c`;let t=.18+.16*e;o.strokeRect(-14-t,-7.5-t,28+t*2,15+t*2)}if(o.save(),o.beginPath(),o.rect(-14,-7.5,28,15),o.clip(),i)ee(o);else if(n)A(o,n);else if(t)r_(o,d);else{Vt(o,a?.image),Ve(o,a?.image),s&&Tt(o,s,a?.inlay),ut(o);let e=o.createLinearGradient(-13,7,11,-7);e.addColorStop(0,`rgba(71,60,57,.10)`),e.addColorStop(.55,`rgba(251,236,207,.025)`),e.addColorStop(1,`rgba(255,243,219,.11)`),o.fillStyle=e,o.fillRect(-14,-7.5,28,15);for(let e of[-11,-5,1,7,13]){let t=o.createRadialGradient(e,3,0,e,3,4.6);t.addColorStop(0,`rgba(255,232,179,.23)`),t.addColorStop(1,`rgba(255,229,173,0)`),o.fillStyle=t,o.fillRect(e-4.6,-1.6,9.2,9.2)}}for(let e of[-1,1]){o.save(),o.scale(e,1);let c=i?`#c87e61`:r?.colors.body||n?.paint||(t?`#b47553`:e>0?`rgba(17,67,72,.91)`:`rgba(32,65,69,.90)`);if(s?Wt(o,s):(o.fillStyle=c,o.fillRect(8.2,-2.45,5.8,4.9)),!i&&!n&&!t)kt(o,a?.lane,s);else{o.fillStyle=`rgba(255,255,255,.04)`;for(let e=0;e<8;e++)o.fillRect(8.24+e*.73,-2.45,.35,4.9)}o.lineWidth=.058,o.strokeStyle=t||n||i?`#fff1cb`:`#faf4e7`,o.strokeRect(8.2,-2.45,5.8,4.9);function l(e,t,n,r,i){o.beginPath(),o.arc(e,t,n,r,i),o.stroke()}l(8.2,0,1.8,Math.PI*.5,Math.PI*1.5),o.setLineDash([.25,.21]),l(8.2,0,1.8,-Math.PI*.5,Math.PI*.5),o.setLineDash([]),l(12.4,0,1.25,Math.PI*.5,Math.PI*1.5);let u=Math.asin(6.55/6.75),d=12.4-Math.sqrt(6.75**2-6.55**2);o.beginPath(),o.moveTo(14,-6.55),o.lineTo(d,-6.55),o.arc(12.4,0,6.75,Math.PI+u,Math.PI-u,!0),o.lineTo(14,6.55),o.stroke();for(let e=0;e<4;e++)for(let t of[-1,1])o.beginPath(),o.moveTo(9+e*.96,2.46*t),o.lineTo(9+e*.96,2.65*t),o.stroke();o.restore()}o.fillStyle=`#183f43`,o.beginPath(),o.arc(0,0,1.84,0,H_),o.fill(),o.lineWidth=.06,o.strokeStyle=`#f7e7c1`,o.stroke(),o.strokeStyle=`#f7e7c1`,o.beginPath(),o.moveTo(0,-7.5),o.lineTo(0,-1.84),o.moveTo(0,1.84),o.lineTo(0,7.5),o.stroke(),o.save(),o.transform(1,0,-.27,1,0,0);let f=(e,t,n,r,i)=>{o.fillStyle=i,o.fillRect(e,t,n,r)};if(f(-1.06,-.61,.33,1.2,`#27debd`),f(-.86,-.61,.73,.26,`#27debd`),f(-.37,-.47,.28,.49,`#27debd`),f(-.84,-.07,.64,.23,`#27debd`),o.fillStyle=`#27debd`,o.beginPath(),o.moveTo(-.63,.09),o.lineTo(-.29,.09),o.lineTo(-.01,.58),o.lineTo(-.36,.58),o.fill(),f(.08,-.61,.98,.26,`#ff7969`),f(.08,-.48,.32,.96,`#ff7969`),f(.08,.33,.98,.26,`#ff7969`),o.restore(),n?.harbor&&e(o),o.lineWidth=.075,o.strokeStyle=`#fff0cd`,o.strokeRect(-13.96,-7.46,27.92,14.92),o.restore(),i)v(o);else if(n)Me(o,n);else if(r)E(o,r);else if(s)Ze(o,s);else{for(let e of[-1,1])o.save(),o.translate(e*14.79,0),o.rotate(e*Math.PI/2),o.fillStyle=`#e0ebd6`,o.font=`italic 900 .56px Arial`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(t?`N O R T H   D O C K`:`R I M   C I R C U I T`,0,0),o.restore();for(let e of[-1,1])o.save(),o.translate(e*7.5,8.19),o.fillStyle=`#8ab7a5`,o.font=`bold .28px Arial`,o.textAlign=`center`,o.fillText(t?`P I E R   /   0 4`:`N I G H T   D I V I S I O N`,0,0),o.restore()}},o)}function q_(e=!1,t=we,n=null){return G_(1536,96,(r,i,a)=>{r.fillStyle=`#081e28`,r.fillRect(0,0,i,a);let o=e?[[`FAST BREAK`,`#ffe1a0`,`#43362e`],[`NORTH DOCK`,`#c8d4c7`,`#162d36`],[`FAST BREAK`,`#ffe1a0`,`#43362e`],[`RIM CIRCUIT`,`#efc684`,`#27383b`]]:[[t[0].name.toUpperCase(),t[0].colors.accent,t[0].colors.shade],[n?n.he:`NORTH DOCK ARENA`,n?.colors.light||`#b3c8c9`,n?.colors.shade||`#122633`],[t[1].name.toUpperCase(),t[1].colors.accent,t[1].colors.shade],[`RIM CIRCUIT`,`#e7d6a8`,`#1e3136`]];for(let e=0;e<o.length;e++){let[t,n,s]=o[e],c=e*i/4;r.fillStyle=s,r.fillRect(c,0,i/4-5,a),r.fillStyle=n,r.fillRect(c,4,i/4-5,3),r.font=`italic 900 `+(t.length>10?`36`:`45`)+`px Arial`,r.textBaseline=`middle`,r.fillText(t,c+22,54,280);for(let e=0;e<3;e++)r.beginPath(),r.moveTo(c+312+e*16,30),r.lineTo(c+323+e*16,30),r.lineTo(c+304+e*16,72),r.lineTo(c+293+e*16,72),r.fill()}r.fillStyle=`rgba(8,27,38,.17)`;for(let e=0;e<a;e+=4)r.fillRect(0,e,i,1)})}function J_(e){let t=G_(128,128,(e,t,n)=>{e.fillStyle=`rgba(188,188,188,.502)`,e.fillRect(0,0,t,n);for(let t=0;t<4;t++)for(let n=0;n<4;n++){let r=n*32+16,i=t*32;e.fillStyle=`#503f35`,e.fillRect(r-6,i+14,4,1),e.fillRect(r+2,i+14,4,1),e.fillStyle=`rgba(131,115,105,.51)`,e.fillRect(r-1,i+19,2,1),e.fillStyle=`rgba(119,92,83,.51)`,e.fillRect(r-2,i+23,4,1)}}),n=new cu({map:t,vertexColors:!0,roughness:.64}),r=new Vs(new Uint8Array([128,128,128,255]),1,1);r.needsUpdate=!0;let i={value:r},a=!1;return n.addEventListener(`dispose`,()=>{a=!0,i.value.dispose()}),new Bu().load(ph,t=>{a?t.dispose():(t.wrapS=jn,i.value=t,r.dispose(),e?.())}),new Bu().load(fh,r=>{a?r.dispose():(r.colorSpace=ei,n.map=r,t.dispose(),e?.())}),n.onBeforeCompile=(e,t)=>{e.uniforms.headComplexion=i,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 faceTile; attribute float eyeSurface; varying vec3 vFaceTile; varying vec4 vHeadPoint;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vFaceTile = faceTile; vHeadPoint = vec4(position,eyeSurface);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        // Sixteen sculpt profiles follow the sixteen atlas faces in one instance batch.
        vec2 faceShape=faceTile.xy/${3 .toFixed(1)};
        float front=smoothstep(0.015,.100,position.z);
        float jaw=exp(-pow(abs(position.y+.097)/.039,2.0));
        float cheek=exp(-pow(abs(position.y+.003)/.044,2.0));
        float bridge=exp(-pow(abs(position.x)/.037,2.0)-pow(abs(position.y+.015)/.066,2.0));
        transformed.x*=1.0+front*((faceShape.x-.5)*.145*jaw+(faceShape.y-.5)*.095*cheek);
        transformed.z+=front*((faceShape.y-.5)*.017*bridge+(faceShape.x-.5)*.010*jaw);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D headComplexion; varying vec3 vFaceTile; varying vec4 vHeadPoint;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor=mix(roughnessFactor,.16,vHeadPoint.w);`).replace(`#include <map_fragment>`,``).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec2 faceUV=clamp(vMapUv,.002,.998);
        vec4 paint=texture2D(map,(vFaceTile.xy+faceUV)/${4 .toFixed(1)});
        // Fade a frontal projection into the roster complexion at the temples
        // and below the chin. The oblique crown and neck remain native skin.
        float side=abs(faceUV.x-.5);
        float face=smoothstep(.021,.103,vHeadPoint.z)*(1.-smoothstep(.27,.40,side));
        // Preserve the photographic eyes, brows and lips. On the outer face
        // let the arena lighting define the cheek plane as the athlete turns.
        float eyes=1.-smoothstep(.58,1.32,length(vec2((side-.18)/.115,(faceUV.y-.59)/.105)));
        float center=1.-smoothstep(.62,1.42,length(vec2(side/.155,(faceUV.y-.366)/.128)));
        float contrast=.43+.57*max(eyes,center);
        // Sample the Blender-baked complexion around the ears, temples and nape.
        // Derive texture gradients in an unwrapped neighbourhood at the rear seam.
        float azimuth=atan(vHeadPoint.x,vHeadPoint.z)*.159154943;
        vec2 scalpUv=vec2(.5+azimuth,(vHeadPoint.y+.185)/.375);
        vec2 dx=dFdx(scalpUv),dy=dFdy(scalpUv);
        dx.x-=round(dx.x);dy.x-=round(dy.x);
        vec3 headDetail=textureGrad(headComplexion,scalpUv,dx,dy).rgb-.5;
        float underEar=1.-smoothstep(.035,.105,vHeadPoint.z);
        float napeFade=smoothstep(-.151,-.081,vHeadPoint.y);
        float wrap=mix(1.32,3.15,underEar)*napeFade;
        // The casting photo provides each player's own brows, lips and eyelids.
        // Eye colour is painted only on the cornea that sits inside the eyelid.
        vec3 pigment=mix(vec3(1.),paint.rgb*2.,contrast*(1.-clamp(paint.a*2.-1.,0.,1.)));
        diffuseColor.rgb*=exp2(headDetail*wrap)*mix(vec3(1.),pigment,face);
        float cheekLine=-.092+.065*pow(clamp(abs(vHeadPoint.x)/.12,0.,1.),1.6);
        float beard=(1.-smoothstep(cheekLine-.014,cheekLine+.014,vHeadPoint.y))*smoothstep(-.181,-.141,vHeadPoint.y);
        float lip=exp(-pow(abs(vHeadPoint.x)/.053,2.)-pow(abs(vHeadPoint.y+.072)/.019,2.));
        diffuseColor.rgb*=1.-vFaceTile.z*beard*(1.-lip)*smoothstep(-.062,.04,vHeadPoint.z)*.44;
        if(vHeadPoint.w>.5){
          // The Blender corneas sit behind actual eyelids. The iris follows
          // the convex insert around to the side in both levels of detail.
          vec2 eye=vec2(abs(vHeadPoint.x)-.0510,vHeadPoint.y-.0202)/vec2(.0110,.0109);
          float r=length(eye), edge=clamp(fwidth(r),.04,.8);
          float canthus=smoothstep(1.,2.45,abs(eye.x));
          vec3 sclera=mix(vec3(.59,.53,.46),vec3(.42,.30,.25),canthus)
            *mix(1.,.62,smoothstep(-.23,.88,eye.y));
          float fibre=sin(atan(eye.y,eye.x)*23.+sin(r*13.))*(1.-smoothstep(.20,.65,edge));
          vec3 iris=mix(vec3(.155,.085,.038),vec3(.034,.021,.015),smoothstep(.56,.96,r))*(1.+.115*fibre);
          iris=mix(vec3(.010,.008,.006),iris,smoothstep(.40-edge,.40+edge,r));
          diffuseColor.rgb=mix(iris,sclera,smoothstep(.98-edge,.98+edge,r));
        }`),vh(e,t,`1.-vHeadPoint.w`,`max(
      smoothstep(.018,.087,vHeadPoint.y)*smoothstep(.025,.11,vHeadPoint.z),
      (1.-smoothstep(.018,.060,abs(vHeadPoint.y+.018)))*
      max(1.-smoothstep(.014,.050,abs(vHeadPoint.x)),1.-smoothstep(.015,.052,abs(abs(vHeadPoint.x)-.080)))*
      smoothstep(.035,.11,vHeadPoint.z))`,1,`max(.18,max(
      smoothstep(.060,.080,abs(vHeadPoint.x))*(1.-smoothstep(.015,.060,abs(vHeadPoint.z+.005))),
      (1.-smoothstep(.010,.028,abs(vHeadPoint.x)))*smoothstep(.088,.112,vHeadPoint.z)))`),e.fragmentShader=e.fragmentShader.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      #if NUM_DIR_LIGHTS > 0
        // The wet cornea reflects the area of the arena key through the
        // eyelid opening. Filtering keeps it from flashing at court distance.
        if(vHeadPoint.w>.5){
          vec3 halfVector=normalize(normalize(vViewPosition)+directionalLights[0].direction);
          float radius=length(normal-halfVector);
          float footprint=clamp(fwidth(radius),.015,.40);
          float catchlight=(1.-smoothstep(.038,.12+footprint,radius))/(1.+8.*footprint);
          reflectedLight.directSpecular+=directionalLights[0].color*.38*catchlight;
        }
      #endif`)},n}function Y_(e){let t=new Vs(new Uint8Array([126,126,126,255]),1,1);t.needsUpdate=!0;let n={value:t},r=new cu({vertexColors:!0,roughness:.86}),i=!1;return r.addEventListener(`dispose`,()=>{i=!0,n.value.dispose()}),new Bu().load(M,r=>{i?r.dispose():(r.wrapS=r.wrapT=jn,r.colorSpace=``,n.value=r,t.dispose(),e?.())}),r.onBeforeCompile=e=>{e.uniforms.hairGrain=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 hairSkin; attribute float hairFade; varying vec4 vHair;`).replace(`#include <color_vertex>`,`#include <color_vertex>
        vColor.rgb=mix(vColor.rgb,hairSkin,hairFade);
        vHair=vec4(position,1.-hairFade);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D hairGrain; varying vec4 vHair;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 p=vHair.xyz*7.;
        vec3 w=vHair.xyz*vHair.xyz;
        w/=max(dot(w,vec3(1.)),.00001);
        float fiber=texture2D(hairGrain,p.zy).r*w.x+texture2D(hairGrain,p.xz).r*w.y+texture2D(hairGrain,p.xy).r*w.z;
        // Light scattered by the tips still reaches a very dark lock. Carry
        // that small return independently of pigment so its fibres read.
        float tip=smoothstep(.36,.75,fiber)*vHair.w;
        diffuseColor.rgb*=1.+(fiber-126./255.)*1.45*vHair.w;
        diffuseColor.rgb+=vec3(.009,.007,.005)*tip;`)},r}function X_(e,t=13){let n=new ql(e.map(([e,t])=>new J(e,t)),t),r=n.attributes.position;for(let t=0;t<r.count;t++){let[,,n=0,i=1]=e[t%e.length];r.setZ(t,r.getZ(t)*i+n)}return n.computeVertexNormals(),n}function Z_(e,t,n,r,i,a){let o=e.colors,s=a?2:1;function c(i){i.save(),i.scale(s,s);let a=i.createLinearGradient(0,0,0,256);a.addColorStop(0,o.shade),a.addColorStop(.3,o.body),a.addColorStop(.72,o.body),a.addColorStop(1,o.shade),i.fillStyle=a,i.fillRect(0,0,512,256);for(let r of[0,256,512]){let a=r;i.save(),i.beginPath(),i.rect(a-128,0,256,256),i.clip(),i.save(),i.translate(r,0),rn(i,e,r===256),i.restore(),u(i,a-128,9,256,219),i.fillStyle=o.light,i.strokeStyle=o.trim,i.lineJoin=`round`,i.textAlign=`center`;let s=r===256;i.save(),i.translate(a,0),We(i,s?t:e.name,o,s),i.restore(),R(i,n,o,a,s?101:112,s?102:89),r!==256&&(i.save(),i.translate(a,0),sn(i,e),i.restore()),i.restore()}for(let e of[128,384])i.fillStyle=o.shade,i.fillRect(e-7,10,14,118),i.fillStyle=o.light,i.fillRect(e-2,11,4,115);for(let e of[0,256,512])i.save(),i.translate(e,0),i.fillStyle=`#d7d5c2`,i.fillRect(55,208,17,8),i.fillStyle=o.shade,i.fillRect(57,210,4,4),i.fillRect(63,210,7,1),i.fillRect(63,212,4,1),i.restore();i.fillStyle=o.shade,i.fillRect(0,8,512,12),i.fillStyle=o.accent,i.fillRect(0,13,512,3),i.fillStyle=o.shade,i.fillRect(0,228,512,28),i.fillStyle=o.accent,i.fillRect(0,228,512,3),i.fillStyle=`rgba(255,255,255,.15)`;for(let e=1;e<512;e+=4)i.fillRect(e,232,1,13);i.fillStyle=r,i.fillRect(248,0,16,8),i.fillStyle=o.trim,i.fillRect(0,0,240,8),i.fillStyle=o.light,i.fillRect(0,1,240,1.7),i.fillStyle=o.accent,i.fillRect(0,3.7,240,2.2),i.fillStyle=`rgba(15,24,29,.25)`;for(let e=0;e<240;e+=3)i.fillRect(e,4,1,2);i.restore()}let l=G_(512*s,256*s,c);l.wrapS=jn,l.anisotropy=4;function d(){G_(512*s,256*s,c,l),i?.()}for(let t of[Zt(),xe(e),ze(e)])t&&!t.complete&&(t.addEventListener(`load`,d,{once:!0}),l.addEventListener(`dispose`,()=>t.removeEventListener(`load`,d)));return l}function Q_(e=!1){return{box:new Ec(1,1,1),orb:new Xl(.5,e?14:8,e?8:5),tube:new Oc(.5,.5,1,10),neck:X_([[.11,-.1,-.015,.81],[.093,-.063,-.008,.86],[.071,-.017,.002,.96],[.068,.035,.008,.97],[.078,.073,.008],[.072,.101,.013]]),taper:new Oc(.42,.52,1,10),jersey:yg(e),hand:bg(e),leftHand:bg(e,!0),...sg(e),headband:og(e),kitShorts:Wh(e),...mg(e),sneaker:ug(!1,e),outsole:ug(!0,e),shoeOverlay:dg(e),skull:xg(e),crowdHead:new Xl(.5,7,5),crowdShirt:new Oc(.48,.38,1,7)}}function $_(e){return{...e,...mg(!0),skull:xg(!0),jersey:e.jersey}}function ev(e,t,n=!1,r=!1){let i=new cu({color:16777215,roughness:.74,metalness:.025}),a=new Map,o=[],s=new Set([`box`,`tube`,`headband`,`hand`,`leftHand`,`sock`,`oppositeSock`,`wrap`,`oppositeWrap`,`outsole`,`shoeOverlay`,`crop`,`curls`,`bun`,`locs`,`high-top`]);function c(e,t,n,r,i,o,s,c,l,u=0,d=0,f=0){let p=new Wa;p.position.set(r,i,o),p.rotation.set(u,d,f),p.scale.set(s,c,l),e&&e.add(p),a.has(t)||a.set(t,[]);let m=e;for(;m&&!m.isGroup;)m=m.parent;return a.get(t).push({node:p,color:n,root:m}),p}function l(c){let l,u,d;for(let[f,p]of a){let a=t[f],m=i,h;if(f===`skull`)a.setAttribute(`faceTile`,new Hs(new Float32Array(p.length*3),3)),m=J_(c);else if(f===`kitShorts`){let e=Gh(a,p.length,en(),c);m=e.material,h=e.depth}else if(a.userData.hinge!==void 0){let e=Eh(a,p.length);m=e.material,h=e.depth}else f===`leftHand`||f===`hand`?(a.setAttribute(`releaseCurl`,new Hs(new Float32Array(p.length),1).setUsage(oi)),d||(d=new cu({vertexColors:!0}),d.onBeforeCompile=(e,t)=>{vh(e,t,`1.`,`.30`,1,`.95`),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
              attribute vec4 fingerJoints;
              attribute float releaseCurl;
              vec2 bendDigit(vec2 yz, float angle){
                float c=cos(angle), s=sin(angle);
                return vec2(c*yz.x-s*yz.y,s*yz.x+c*yz.y);
              }`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
                vec2 bends=-releaseCurl*fingerJoints.zw*vec2(.66,.94);
                objectNormal.yz=bendDigit(objectNormal.yz,bends.x+bends.y);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
                vec2 base=vec2(fingerJoints.x,.010), pip=vec2(fingerJoints.y,.017);
                transformed.yz=pip+bendDigit(transformed.yz-pip,bends.y);
                transformed.yz=base+bendDigit(transformed.yz-base,bends.x);`)}),m=d):a.userData.footwear?(u??(u=new cu({vertexColors:!0,roughness:.69,metalness:.015})),m=u):a.userData.hair&&(a.setAttribute(`hairSkin`,new Hs(new Float32Array(p.length*3),3)),l??(l=Y_(c)),m=l);let g=new Xs(a,m,p.length);h&&(g.customDepthMaterial=h),n&&(g.frustumCulled=!1,g.instanceMatrix.setUsage(oi));for(let e=0;e<p.length;e++)p[e].node.updateWorldMatrix(!0,!1),g.setMatrixAt(e,p[e].node.matrixWorld),g.setColorAt(e,new X(p[e].color));n||g.computeBoundingSphere(),g.castShadow=r&&!s.has(f),g.receiveShadow=r,e.add(g),o.push({mesh:g,items:p,active:p})}}function u(){for(let e of o){e.active=e.items.filter(e=>e.root.visible&&e.node.visible),e.mesh.count=e.active.length;let t=e.mesh.geometry.getAttribute(`faceTile`),n=e.mesh.geometry.getAttribute(`limbStyle`),r=e.mesh.geometry.getAttribute(`shoulderInk`),i=e.mesh.geometry.getAttribute(`piping`),a=e.mesh.geometry.getAttribute(`panelColor`),o=e.mesh.geometry.getAttribute(`hairSkin`);for(let s=0;s<e.active.length;s++){let c=e.active[s];if(e.mesh.setColorAt(s,new X(c.color)),o){let e=c.node.userData.skin;o.setXYZ(s,e.r,e.g,e.b)}if(i){let e=c.node.userData.accent;i.setXYZW(s,e.r,e.g,e.b,c.node.userData.waist);let t=c.node.userData.shade;a.setXYZ(s,t.r,t.g,t.b)}if(n){let e=c.node.userData.sleeve;n.setXYZW(s,e.r,e.g,e.b,c.node.userData.girth??1)}if(r&&r.setX(s,c.node.userData.shoulderInk||0),t){let{col:e,row:n}=Kt(c.node.userData.faceTile);t.setXYZ(s,e,3-n,+!!c.node.userData.beard)}}t&&(t.needsUpdate=!0),n&&(n.needsUpdate=!0),r&&(r.needsUpdate=!0),i&&(i.needsUpdate=!0,a.needsUpdate=!0),o&&(o.needsUpdate=!0),e.mesh.instanceColor.needsUpdate=!0}}function d(){for(let{mesh:e,active:t}of o){let n=e.geometry.getAttribute(`bendRotation`),r=e.geometry.getAttribute(`inverseShoulder`),i=e.geometry.getAttribute(`releaseCurl`),a=e.geometry.getAttribute(`leftHip`),o=e.geometry.getAttribute(`rightHip`);for(let s=0;s<t.length;s++){let c=t[s].node;if(e.setMatrixAt(s,c.matrixWorld),i&&i.setX(s,c.userData.releaseCurl||0),a){let e=c.userData.legs,t=e[0].hip.quaternion,n=e[1].hip.quaternion;a.setXYZW(s,t.x,t.y,t.z,t.w),o.setXYZW(s,n.x,n.y,n.z,n.w)}if(n){let e=c.userData.bend.quaternion,t=e.w<0?-1:1;n.setXYZW(s,e.x*t,e.y*t,e.z*t,e.w*t)}if(r){let e=c.parent.quaternion,t=e.w<0?-1:1;r.setXYZW(s,-e.x*t,-e.y*t,-e.z*t,e.w*t)}}n&&(n.needsUpdate=!0),r&&(r.needsUpdate=!0),i&&(i.needsUpdate=!0),a&&(a.needsUpdate=!0,o.needsUpdate=!0),e.instanceMatrix.needsUpdate=!0}}return{part:c,finish:l,selectVisible:u,update:d,meshes:()=>o.map(e=>e.mesh)}}var tv=new Y,nv=new Y,rv=new Y(0,1,0);function iv(e,t,n,r,i){tv.set(...n),nv.set(...r).sub(tv),e.part(null,`tube`,t,tv.x+nv.x/2,tv.y+nv.y/2,tv.z+nv.z/2,i,nv.length(),i).quaternion.setFromUnitVectors(rv,nv.normalize())}function av(e,t){let n=G_(192,112,()=>{}),r=n.image.getContext(`2d`),i=new Ds({map:n,toneMapped:!1}),a=[],o=[`abcdef`,`bc`,`abdeg`,`abcdg`,`bcfg`,`acdfg`,`acdefg`,`abc`,`abcdefg`,`abcdfg`],s=[[4,0,18,4],[22,3,4,16],[22,23,4,16],[4,38,18,4],[0,23,4,16],[0,3,4,16],[4,19,18,4]];for(let e of[-1,1]){let n=e*12.94;t(`#20323b`,n,4.19,0,.09,.31,.11),t(`#15232b`,n,4.42,0,.37,.49,.74),a.push(new Jl(.66,.4).rotateY(-e*Math.PI/2).translate(n-e*.19,4.42,0)),a.push(new Jl(.31,.4).translate(n,4.42,.375))}e.add(new Q(Um(a),i));for(let e of a)e.dispose();let c,l;return e=>{let t=e.course?`marks`:e.contest?`points`:`shot`,i=he(t,Le()),a=e.course?e.course.cleared:e.contest?e.score[0]:Number.isFinite(e.clock)?U_(Math.ceil(e.clock),0,99):-1;if(c===a&&l===i)return;c=a,l=i,r.fillStyle=`#10191c`,r.fillRect(0,0,192,112),r.fillStyle=`#98b5ae`,r.font=`bold 22px Arial`,r.textAlign=`center`,r.textBaseline=`top`,r.fillText(i,96,4);let u=String(a).padStart(2,`0`);for(let e=0;e<2;e++){let n=a>=0?o[Number(u[e])]:`g`;s.forEach(([i,o,s,c],l)=>{r.fillStyle=n.includes(`abcdefg`[l])?t===`shot`&&a>=0&&a<=5?`#ff7156`:`#ffd386`:`#322d29`,r.fillRect(39+e*66+i*1.95,31+o*1.77,s*1.95,c*1.77)})}n.needsUpdate=!0}}function ov(){let e=[];function t(t,n,r=0){let i=new X(n),a=[],o=t.attributes.normal;for(let e=0;e<t.attributes.position.count;e++){let t=r===0?1.14+.34*o.getY(e):1.18;a.push(i.r*t,i.g*t,i.b*t)}t.setAttribute(`color`,new Z(a,3));let s=new Float32Array(o.count).fill(r);t.setAttribute(`cordRadius`,new Po(s,1)),e.push(t)}t(new Zl(.258,.022,9,48).rotateX(Math.PI/2),`#ff691b`);let n=new Y,r=new Y,i=new qi;function a(e,a,o,s,c,l,u,d){n.set(e*Math.cos(a),o,e*Math.sin(a)),r.set(s*Math.cos(c),l,s*Math.sin(c)).sub(n);let f=new Oc(u,u,r.length(),5,1,!0);n.addScaledVector(r,.5),f.applyQuaternion(i.setFromUnitVectors(rv,r.normalize())).translate(n.x,n.y,n.z),t(f,d||`#ece8d9`,u)}let o=`#f9f3df`,s=`#c7c8be`;for(let e=0;e<12;e++){let t=e*H_/12,n=(e+.5)*H_/12,r=(e+1)*H_/12;a(.256,t-.032,-.007,.246,t,-.056,.008,`#d8d2c1`),a(.246,t,-.056,.256,t+.032,-.007,.008,`#fff7e6`),a(.246,t,-.05,.23,n,-.115,.0085,o),a(.246,r,-.05,.23,n,-.115,.0085,s),a(.23,n,-.112,.225,n,-.134,.012,o),a(.225,n,-.131,.191,t,-.225,.0085,s),a(.225,n,-.131,.191,r,-.225,.0085,o),a(.191,t,-.223,.186,t,-.246,.011,o),a(.186,t,-.244,.163,n,-.349,.0075,o),a(.186,r,-.244,.163,n,-.349,.0075,s),a(.163,n,-.347,.16,n,-.363,.01,o),a(.16,n,-.361,.151,r-.083,-.438,.0075,o),a(.16,n,-.361,.151,t+.083,-.438,.0075,s),a(.151,t-.083,-.438,.151,t,-.45,.0075,o),a(.151,t,-.45,.151,t+.083,-.438,.0075,o)}let c=Um(e);for(let t of e)t.dispose();let l=c.attributes.position,u=[];for(let e=0;e<l.count;e++){let t=U_(-l.getY(e)/.45,0,1);u.push(Math.sin(Math.PI*t),t**1.65,U_((.27-l.getX(e))/.53,0,1)*.033,.12*Math.min(1,t*2.6))}return c.setAttribute(`netFlex`,new Z(u,4)),c.computeBoundingSphere(),c.boundingSphere.radius+=.65,c}function sv(e){let t=new Float32Array(13),n={value:1},r=new J,i=new cu({vertexColors:!0,roughness:.63});i.onBeforeRender=e=>{n.value=Math.max(1,e.getDrawingBufferSize(r).y)},i.onBeforeCompile=e=>{e.uniforms.netBufferHeight=n,e.uniforms.netWeights={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute float cordRadius; attribute vec4 netFlex;
        uniform float netBufferHeight; uniform float netWeights[13];`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        float upper=netFlex.x, hem=netFlex.y, hinge=netFlex.z;
        transformed.xz+=position.xz*(.63*upper*netWeights[0]+.81*hem*netWeights[1]);
        transformed.y-=.105*upper*netWeights[0]+.215*hem*netWeights[1];
        transformed.xz+=.12*upper*vec2(netWeights[2],netWeights[3])
          +.29*hem*vec2(netWeights[4],netWeights[5])
          +.38*hem*netWeights[6]*vec2(position.z,-position.x);
        transformed.y+=hinge*(-netWeights[7]+.98*position.z*netWeights[8]);
        vec2 radial=position.xz/max(.01,length(position.xz));
        vec4 walls=max(vec4(radial.x,-radial.x,radial.y,-radial.y),vec4(0.));
        float bulge=netFlex.w*dot(walls*walls*walls,vec4(netWeights[9],netWeights[10],netWeights[11],netWeights[12]));
        transformed+=vec3(radial.x,-.13,radial.y)*bulge;`).replace(`#include <project_vertex>`,`
        if(cordRadius>0.){
          float depth=-(modelViewMatrix*vec4(transformed,1.)).z;
          float pixelRadius=depth/(projectionMatrix[1][1]*netBufferHeight);
          transformed+=objectNormal*clamp(pixelRadius-cordRadius,0.,.0085);
        }
        #include <project_vertex>`)};let a=new Q(e,i);return a.userData.netWeights=t,a}function cv(e){let t=document.createElement(`canvas`);t.width=8,t.height=1;let n=t.getContext(`2d`,{willReadFrequently:!0});n.drawImage(e,0,0,e.width,Math.max(1,Math.round(e.height*.02)),0,0,8,1);let r=n.getImageData(0,0,8,1).data,i=[0,0,0];for(let e=0;e<r.length;e+=4)for(let t=0;t<3;t++)i[t]+=r[e+t];return new X().setRGB(i[0]/8/255,i[1]/8/255,i[2]/8/255,ei)}function lv(e){let t=new Ga,n=ev(t,e),r=(e,t,r,i,a,o,s)=>n.part(null,`box`,e,t,r,i,a,o,s);r(`#464f61`,0,-.29,0,37,.55,22),r(`#354b5a`,0,.26,-10.23,37,.73,.34),r(`#9ca0a1`,0,.66,-10.23,37,.08,.43);for(let e of[-18.36,18.36]){r(`#425363`,e,.23,0,.31,.66,20.7),r(`#949fa4`,e,.59,0,.4,.075,20.7);for(let t of[-8.9,-6.1,-3.3,-.5,2.3,5.1])r(`#354653`,e,.99,t,.045,.83,.045);r(`#727c89`,e,1.38,-1.9,.045,.05,14.3)}for(let e=-18;e<=18;e+=2.4)r(`#354653`,e,1.14,-10.22,.055,.95,.055);for(let e of[1.01,1.6])r(`#8c8b95`,0,e,-10.22,36.7,.05,.055);for(let e of[-13.5,-4.5,4.5,13.5]){r(`#344454`,e,2.5,-10.4,.135,5.02,.14),r(`#243b4c`,e,4.97,-10.39,1.43,.16,.28);for(let t of[-.37,.37]){let n=r(`#303e4f`,e+t,4.91,-10.18,.6,.31,.22);n.rotation.x=.42}}for(let e of[-11.3,1.2,11.3]){for(let t of[-1.04,1.04])r(`#394957`,e+t,.24,-9.12,.13,.48,.48);for(let t of[-9.29,-9.1,-8.91])r(`#b58b78`,e,.49,t,2.65,.09,.16);r(`#9f786b`,e,.72,-9.31,2.65,.27,.06)}for(let e of[-21.9,20.5]){r(`#667381`,e,-1.75,-5.9,5.8,2.4,4.5),r(`#8e969d`,e,-.44,-5.9,6,.2,4.7),r(`#667480`,e,.1,-6.4,2.3,1.1,1.43);for(let t=0;t<7;t++)r(`#3c5260`,e-.89+t*.29,.15,-5.67,.095,.67,.04);r(`#ac9587`,e+1.55,1.05,-6.75,.18,2.6,.18)}r(`#635f6c`,0,.78,-17.92,75,.2,.72),r(`#a29291`,0,.9,-17.88,75,.055,.54);for(let e=-35;e<=35;e+=6.8)r(`#696571`,e,-1.85,-17.89,.27,5.15,.48);n.finish();let i=new Xs(new Jl(.52,.2),new Ds({color:`#ffdfab`,toneMapped:!1}),8),a=new Wa;a.rotation.x=.42;let o=0;for(let e of[-13.5,-4.5,4.5,13.5])for(let t of[-.37,.37])a.position.set(e+t,4.86,-10.055),a.updateMatrix(),i.setMatrixAt(o++,a.matrix);i.computeBoundingSphere(),t.add(i);let s=G_(32,128,(e,t,n)=>D(e,t,n,null)),c=Ng(new Ds({map:s,side:1,fog:!1,toneMapped:!1})),l=new Q(new Oc(38,38,31,42,1,!0),c);l.position.y=-.8,t.add(l);let u=new Ds({color:`#343857`,fog:!1,toneMapped:!1,side:2}),d=new Q(new Dc(38.2,42).rotateX(Math.PI/2),u);d.position.y=14.68,t.add(d);let f=new X(`#343857`),p=!1;new Bu().load(ge,e=>{p?e.dispose():(e.colorSpace=ei,e.wrapS=Nn,e.repeat.x=4,e.offset.x=.5,c.map=e,s.dispose(),f.copy(cv(e.image)))});let m=s_(t,`roof`),h=new X(`#ffffff`),g=new X(`#9aaaca`);return{group:t,update(e,t,n){let r=m(e,t,n);c.color.copy(h).lerp(g,r),c.userData.backdropGain&&c.color.multiply(c.userData.backdropGain),u.color.copy(f).multiply(c.color)},dispose(){p=!0,d.geometry.dispose(),u.dispose()}}}function uv(e,t,n){let r=new Ga;e.add(r);let i=ev(r,t),a=(e,t,n,r,a,o,s)=>i.part(null,`box`,e,t,n,r,a,o,s),s=W_(332),c=K_();c.anisotropy=Math.min(8,n);let l=new Q(new Jl(32,19),new cu({map:c,roughness:.44,metalness:.045})),u={value:null},d={value:new fa},f=ih(l.material,u,d);l.rotation.x=-Math.PI/2,l.receiveShadow=!0,e.add(l),a(`#131d27`,0,-.2,0,43,.37,29);let p=g(()=>{m.needsUpdate=!0}),m=new Sc(p.canvas);m.colorSpace=ei,m.anisotropy=Math.min(8,n);let h=new Q(new Jl(3.64,3.64),new cu({map:m,transparent:!0,depthWrite:!1,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-1}));h.rotation.x=-Math.PI/2,h.position.y=.004,h.receiveShadow=!0,e.add(h);let _=q_(),v=null,y=null,b=null,x=q_(!0);_.anisotropy=x.anisotropy=Math.min(n,4);let S=rt(),C=new Sc(S.canvas);C.colorSpace=ei,C.anisotropy=Math.min(n,4);let w=new X,T=new Ds({map:_});u.value=_;let E=[];function D(e,t,n,r){E.push(new Jl(n,.58).rotateY(r).translate(e,.38,t))}for(let e=-1;e<=1;e++)a(`#122626`,e*10.5,.34,-8.65,10.47,.7,.27),D(e*10.5,-8.505,10.38,0);for(let e of[-1,1])a(`#183537`,e*16,.34,-2.8,.28,.7,10.1),D(e*15.85,-2.8,10.05,-e*Math.PI/2);r.add(new Q(Um(E),T));for(let e of E)e.dispose();let O=Gm(r,t),k=$m(r,O.map),A=we,j=Dg(r,t,a),M=Ag(r,i,t),P=w_(r,i,G_,s,oe),F=c_(r);a(`#121c2b`,0,6.9,-13.14,45,1.35,2.8);let ee=new Xs(new Ec(1.2,.085,.06),new Ds({color:`#ffe1a7`}),14),te=new Wa;for(let e=0;e<14;e++){let t=(e-6.5)*2.9;a(`#27313b`,t,5.23,-11.19,1.43,.19,.21),te.position.set(t,5.22,-11.047),te.updateMatrix(),ee.setMatrixAt(e,te.matrix)}r.add(ee),a(`#2e414e`,0,.18,-8.86,37,.24,.23),a(`#4bacaa`,0,.25,-8.7,36.8,.045,.045),i.finish();let ne=ev(e,t),re=(e,t,n,r,i,a,o)=>ne.part(null,`box`,e,t,n,r,i,a,o),ie=rh(e),ae=av(e,re),I=G_(384,224,Ce);I.anisotropy=Math.min(4,n);let se=o(),ce=``,le={value:c},L=th(I,le),ue=[],de=[],fe=ov(),pe=eh(L);for(let t of[-1,1]){let n=e=>t*e,r=t===1?pe:pe.clone();r.position.set(n(Ae),3.05,0),r.rotation.y=t===1?0:Math.PI,e.add(r),de[t===1?0:1]=r,re(`#aa432b`,n(12.838),3.05,0,.065,.23,.27),re(`#d65a2a`,n(12.7),3.056,0,.32,.046,.143);for(let e of[-.069,.069])iv(ne,`#ae462b`,[n(12.83),2.97,e],[n(12.63),3.049,e],.033),re(`#9bafb0`,n(12.804),3.106,e,.018,.027,.027);let i=sv(fe);i.position.set(n(12.4),3.05,0),i.rotation.y=t===1?0:Math.PI,e.add(i),ue[t===1?0:1]=i}ne.finish();let me=new Set(ue.map(e=>e.material));function he(e){Ah(l.material,e,kh.floor),Ah(L,e,kh.glass);for(let t of me)Ah(t,e,kh.metal)}let ge=c.image.getContext(`2d`),_e=[],ve=!1;function ye(e){if(e===ve)return;ve=e;let t=c.image.width,n=c.image.height,r=t/32;if(e){for(let e of[-1,1]){let i=Math.floor(n/2+e*7.65*r-.73*r);_e.push(B_(c.image,0,i,t,1.46*r))}let e=t/2-2*r,i=n/2-2*r;_e.push(B_(c.image,e,i,4*r,4*r)),ge.save(),ge.setTransform(r,0,0,r,t/2,n/2),vt(ge),ge.restore()}else{for(let e of _e)V_(ge,e);_e.length=0}u.value=T.map=e?x:_,c.needsUpdate=!0}function R(e,t,i=e[0],a=null,o){A=e,h.visible=t&&o!==`harbor-ot`,t&&p.set(i)&&(m.needsUpdate=!0),ie.set(a||i),r.visible&&(j.setTeams(e),F.set(a||i),P.setClubs(e,o)),(e[0]!==v||e[1]!==y||a!==b)&&(v=e[0],y=e[1],b=a,_.dispose(),_=q_(!1,e,a),_.anisotropy=Math.min(n,4),ve||(u.value=T.map=_))}let be=new Map,z=null,xe=null,B=null,Se=null,V=null,H=null,Te=[],Ee=!0;function De(e,t){let r=Vg(Hg[t],Math.min(n,4));r.group.visible=Ee,e.add(r.group),Te.push(r)}function Oe(e){Ee=e;for(let t of Te)t.group.visible=e}let je=null,Me=null,Pe=Rt(e=>{if(e===`inlay`){Me&&B&&K_(!1,null,null,!1,Pe,B,Me);return}let t=ve;t&&ye(!1),K_(!1,null,null,!1,Pe,c),B&&K_(!1,null,je,!1,Pe,B,Me),t&&ye(!0)});function Fe(i,a,o,s,u,d){i||o||u||Pe.load(!!d),(s!==je||d!==Me)&&(je=s,Me=d,B?.dispose(),B=s||d?K_(!1,null,s,!1,Pe,null,d):null,B&&(B.anisotropy=c.anisotropy)),r.visible=!i&&!o&&!u,u&&!Se&&(Se=lv(t),e.add(Se.group),De(Se.group,`roof`),V=K_(!1,null,null,!0),V.anisotropy=c.anisotropy),Se&&(Se.group.visible=u),i&&!z&&(z=i_(G_,n),e.add(z.group),De(z.group,`dock`),xe=K_(!0),xe.anisotropy=c.anisotropy),z&&(z.group.visible=i,i&&z.setDusk(a));let p=be.get(o);if(o&&!p){let t=ke[o];p=t.type===`street`?d_(N(o),t.harbor):a_(o,G_),e.add(p.group),De(p.group,t.promenade?`promenade`:t.galilee?`galilee`:t.harbor?`harbor`:t.type===`street`?`street`:`valley`),p.updateLife=t.galilee?()=>{}:s_(p.group,t.type),p.floor=K_(!1,t),p.floor.anisotropy=c.anisotropy,be.set(o,p)}for(let[e,t]of be)t.group.visible=e===o;H=p,l.material.map=u?V:p?.floor||B||(i?xe:c),le.value=l.material.map,f.value=i||u||p?0:1,l.material.roughness=u?.88:p?o===`hamadia`?.53:.94:i?.94:.44}let Ie=0;function Le(e,t,n,i,a,o,s,c){let l=a.elapsed,f=se(a);if(f!==ce&&(ce=f,Ce(I.image.getContext(`2d`),I.image.width,I.image.height,f),I.needsUpdate=!0),r.visible){O.update(a,A),k.setScoreboard(O.visible,Math.max(c.y,s.y+Ne));let r=ot(t.basket,l,o);if(r>0){let e=A[t.basket.team];S.set(e,t.basket.points)&&(C.needsUpdate=!0),w.set(e.colors.accent)}d.value.set(w.r,w.g,w.b,r),u.value=T.map=r>0?C:ve?x:_,Ie^=1,P.update(l,t,n,c),Ie&&j.update(e,i,s),F.update(l,o,r>0?C:null),M(l,s,o)}else z?.group.visible?z.update(e,n):Se?.group.visible?Se.update(l,o,n):H&&(H.updateLife(l,o,n),H.updateWater?.(l,o))}return{update:Le,updateClock:ae,baskets:ue,boards:de,setTraining:ye,setOutdoor:Fe,setClubs:R,setEnvironment:he,setDepth:Oe,ready:()=>H?.ready||Promise.resolve(),dispose(){for(let e of Te)e.dispose();z&&(z.dispose(),xe.dispose()),Se&&(Se.dispose(),V.dispose());for(let e of be.values())e.dispose(),e.floor.dispose();ie.dispose(),Pe.dispose(),p.dispose(),B?.dispose(),c.dispose(),_.dispose(),x.dispose(),C.dispose(),F.dispose(),P.dispose(),O.dispose(),j.dispose(),k.dispose()}}}function dv(e,t,n,r){let i=new Wa;return i.position.set(t,n,r),e.add(i),i}function fv(e,t,n,r,i,a=!1){let o=new X,s=new X,c=Object.fromEntries(Object.entries(we[e].colors).map(([e,t])=>[e,new X(t)])),l=c.body,u=c.shade,d=c.light,{material:f,depth:p,shoulders:m,waist:h}=Uh(),g=new Ga,_=dv(g,0,I.torso,0),v=n.part,y=dv(_,0,.262,.005);y.scale.set(.61,.66,.378);let b=new Q(i,f);b.customDepthMaterial=p,b.matrixAutoUpdate=!1,b.matrixWorldAutoUpdate=!1,b.matrixWorld=y.matrixWorld,r.add(b);let x=v(g,`kitShorts`,l,0,I.hip,0,1,1,1);x.userData.accent=c.accent,x.userData.shade=c.shade;let S=dv(_,0,.775,.018),C=v(S,`skull`,o,0,0,0,1,1,1),w=[`crop`,`curls`,`bun`,`locs`,`high-top`].map(e=>[e,v(S,e,s,0,0,0,1,1,1)]);for(let[,e]of w)e.userData.skin=o;let T=v(S,`headband`,c.accent,0,0,0,1,1,1),E=[],D=[];for(let e of[-1,1]){let n=dv(_,e*I.halfShoulders,I.shoulderHeight,0);n.rotation.z=e*.1;let r=new X,i=v(n,e<0?`arm`:`oppositeArm`,o,0,0,0,1,1,1),a=dv(n,0,-I.arm.upper,0);i.userData.bend=a,i.userData.sleeve=r;let s=v(a,e<0?`wrap`:`oppositeWrap`,e===1?d:u,0,0,0,1,1,1),f=dv(a,0,-I.arm.lower,0),p=v(f,e===1?`hand`:`leftHand`,o,0,0,0,1,1,1);E.push({arm:n,fore:a,wrist:f,hand:p,side:e,armColor:r,upper:i,wrap:s,travel:m[E.length]});let h=dv(g,e*.123,I.hip,0),y=v(h,e<0?`leg`:`oppositeLeg`,o,0,0,0,1,1,1),b=dv(h,0,-I.leg.upper,0),x=new X;y.userData.bend=b,y.userData.sleeve=x;let S=v(b,e<0?`sock`:`oppositeSock`,t%2==0?`#f2efdb`:u,0,0,0,1,1,1),C=dv(b,0,-I.leg.lower,0);v(C,`outsole`,d,0,0,0,1,1,1),v(C,`sneaker`,t%2==0?l:d,0,0,0,1,1,1),v(C,`shoeOverlay`,t%2==0?c.accent:u,0,0,0,1,1,1),D.push({hip:h,knee:b,shoe:C,leg:y,sock:S,side:e,calfColor:x})}x.userData.legs=D,b.onBeforeRender=b.onBeforeShadow=()=>Bh(h,y,_,x.userData.waist);let O,k,A;function j(e,n,r){if(e.number===O&&e.name===k&&n===A)return;O=e.number,k=e.name,A=n;for(let e of Object.keys(c))c[e].set(n.colors[e]);let i=zt(n.id,t);o.set(i.skin),s.set(i.hair),g.scale.set(.91*i.tall*i.build,i.tall,.94*i.tall*i.build),Dt(S.scale,i).divide(g.scale),C.userData.faceTile=C.userData.lineupFace=i.faceTile,C.userData.beard=i.beard;let l=dt(i);y.scale.x=.6*l,x.userData.waist=i.waist;for(let{arm:e,upper:t,side:n,wrap:r}of E)e.position.x=n*I.halfShoulders*l,e.userData.restAcross=e.position.x,t.userData.girth=i.muscle,t.userData.shoulderInk=Math.sign(i.shoulderInk)===n?i.shoulderInk:0,r.scale.set(i.muscle,1,i.muscle);for(let[e,t]of w)t.visible=e===i.style;T.visible=i.headband;for(let e of E)e.armColor.copy(e.side===i.sleeve?u:o);for(let{leg:e,sock:t,side:n,calfColor:r}of D)e.userData.girth=i.legGirth,t.scale.set(i.legGirth,1,i.legGirth),r.copy(n===i.kneeSleeve?u:o);f.map?.dispose(),f.map=Z_(n,k,O,i.skin,r,a),f.needsUpdate=!0}return{root:g,torso:_,head:S,skull:C,arms:E,legs:D,shirt:y,kit:c,skin:o,uniform:b,dress:j,heading:0,cycle:t*.94+e*1.7,first:!0,driveLean:0,lastVX:0,lastVZ:0,airborne:!1,landAt:-10}}var pv=new _a,mv=new Y,hv=new Y,gv=new Y,_v=new Y,vv=new Y,yv=new Y(0,-1,0),bv=new qi,xv=new qi,Sv=new qi;function Cv(e,t,n,r,i){hv.copy(mv).sub(e.position);let a=hv.length();if(a<1e-4)return!1;hv.multiplyScalar(1/a);let o=U_(a,Math.abs(n-r)+.001,n+r-i),s=(n*n-r*r+o*o)/(2*o);return gv.addScaledVector(hv,-gv.dot(hv)).normalize(),_v.copy(hv).multiplyScalar(s).addScaledVector(gv,Math.sqrt(Math.max(0,n*n-s*s))),vv.copy(hv).multiplyScalar(o).sub(_v).normalize(),e.quaternion.setFromUnitVectors(yv,_v.normalize()),vv.applyQuaternion(bv.copy(e.quaternion).invert()),t.quaternion.setFromUnitVectors(yv,vv),!0}var wv={stroke:0,snap:0,recovery:0,guide:1,guidePeel:0,highSet:0};function Tv(e,t,n,r=0,i=!1,a=1,o=0){ty(e,t,r,n,r?`dribble`:i?`catch`:`pump`,wv,null,a,o)}var Ev=new Y,Dv=new Y,Ov=new Y,kv=new Y,Av=new Y,jv=new Xi,Mv=new Xi,Nv=new Y,Pv=new Y,Fv=new Y,Iv=new Y,Lv=new Y,Rv=new Y,zv=new Y,Bv=new Y,Vv=new Y,Hv=new qi,Uv=new qi,Wv=new qi,Gv=new Y,Kv=new Y,qv=new Y,Jv=new _a,Yv=new qi,Xv=new Y,Zv=new Y,Qv=new qi,$v=new qi;function ey(e,t,n){return Kv.crossVectors(e,t).normalize(),Gv.crossVectors(Kv,e),n.setFromRotationMatrix(Jv.makeBasis(e,Gv,Kv))}function ty(e,t,n,r,i,a,o,s=1,c=0,l=1){e.torso.updateWorldMatrix(!0,!1),pv.copy(e.torso.matrixWorld).invert(),Pv.copy(t).applyMatrix4(pv),jv.setFromMatrix4(e.torso.matrixWorld);let u=i===`layup`,d=i===`floater`,f=i===`dribble`,p=i===`cradle`,m=i===`catch`||i===`pump`||i===`receive`,h=i===`jumper`||i===`three`;h&&o&&(e.finishVelocity!==o&&(e.finishVelocity=o,e.finishPocket??(e.finishPocket=new Y),e.finishPocket.copy(Pv)),Pv.copy(e.finishPocket));let{stroke:g,snap:_,recovery:v}=a;o&&Ov.set(o.x,o.y,o.z).transformDirection(pv);let y=h&&l<.14;y&&e.torso.getWorldQuaternion($v).invert();for(let{arm:b,fore:x,wrist:S,side:C,pickupContact:w}of e.arms){let T=y?At(l,w.tracking):1,E=C===n;if((f||i===`tip`)&&!E)continue;let D=s*(1-v)*(E?1:a.guide+a.guidePeel);if(D<=.001)continue;if(xv.copy(b.quaternion),Sv.copy(x.quaternion),Wv.copy(S.quaternion),f){let t=e.dribbleHandPose;Fv.set(C*t.padSide,.96,t.padForward),Iv.set(-C*t.fingerSide,t.fingerUp,t.fingerForward)}else if(i===`tip`)Fv.set(C*.38,-.87,-.41),Iv.set(-C*.2,.91,.36);else if(p)Fv.set(C*.82,-.18,.54),Iv.set(-C*.22,.48,.86);else if(m){let n=i===`receive`?U_((1.27-t.y/e.root.scale.y)*1.8,0,1):0;Fv.set(C*.89,-.13-.45*n,-.39),Iv.set(-C*.35,.57-1.18*n,.72)}else h&&E?(Fv.set(C*a.padSide,a.padUp,a.padForward),Iv.set(-C*(.37-.25*r)*(1-_),Math.sin(a.fingerPitch),Math.cos(a.fingerPitch))):h?(Fv.set(C*(.88+.12*r),-.35+.25*r,-.4+.24*r),Iv.set(-C*.13,.91,.41)):E&&a.scoop?(Fv.set(C*.2,-.94,-.28),Iv.set(-C*.12,.1+.4*a.stroke,.97)):E?(Fv.set(C*(.52-.36*r),-.33-(u||d?.68:.5)*r,-.78+.19*r),Iv.set(-C*.14,.82-1.68*_,.62+.4*_)):(Fv.set(C*.86,-.5,-.48),Iv.set(-C*.28,.81,.5));if(zv.copy(Fv).applyMatrix3(jv),Lv.copy(Pv).addScaledVector(Fv,Ne/zv.length()),T<1){Xv.copy(w.pad),w.tracking&&Xv.add(t),Lv.lerp(Xv.applyMatrix4(pv),1-T),zv.copy(Lv).sub(Pv).applyMatrix3(jv);let e=zv.length();e>1e-4&&e<.121&&Lv.sub(Pv).multiplyScalar(Ne/e).add(Pv)}if(i===`receive`&&(Lv.x+=C*c),h&&!E&&(Lv.x+=C*a.guideClearance,Lv.y-=.044*a.guideLeave,Lv.z-=.052*a.guideLeave),!E&&a.guidePeel&&(Lv.x+=C*.075*a.guidePeel,Lv.y-=.19*a.guidePeel,Lv.z-=.075*a.guidePeel,Iv.y+=.25*a.guidePeel),f){let t=Math.max(0,c-k(1,e.root.scale.y));zv.set(0,t,0).applyMatrix3(Mv.setFromMatrix4(pv)),Lv.add(zv);let n=Math.min(1,t/.34);Lv.z-=.105*n,Lv.x-=C*.045*n}E&&o&&h?Lv.addScaledVector(Ov,(.052+.04*(1-r))*g):E&&o&&(Rv.copy(b.position).addScaledVector(Ov,u?.56:.59),a.scoop&&(Rv.x+=C*.17*a.scoop),Lv.lerp(Rv,g)),de(Ev,C),Dv.copy(Ev).normalize(),Iv.normalize(),qv.copy(Iv);let O=-x.position.y-S.position.y-7e-4,A=O+Ev.length();if(h&&E&&!o&&T===1&&Lv.distanceToSquared(b.position)>A*A){Bv.subVectors(b.position,Pv).normalize(),Fv.normalize();let e=0,t=1;for(let n=0;n<9;n++){let n=(e+t)*.5;Vv.copy(Fv).lerp(Bv,n),zv.copy(Vv).applyMatrix3(jv),Vv.multiplyScalar(Ne/zv.length()).add(Pv),Vv.distanceToSquared(b.position)>A*A?e=n:t=n}Lv.copy(Fv).lerp(Bv,t),zv.copy(Lv).applyMatrix3(jv),Lv.multiplyScalar(Ne/zv.length()).add(Pv)}if(Av.copy(Lv).sub(b.position),kv.copy(Av).addScaledVector(Iv,-Ev.length()),kv.length()>O&&Av.lengthSq()>1e-4){let e=Av.length(),t=Ev.length();Av.multiplyScalar(1/e);let n=U_((e*e+t*t-O*O)/(2*e*t),-1,1),r=Iv.dot(Av);Iv.addScaledVector(Av,-r).normalize().multiplyScalar(Math.sqrt(1-n*n)).addScaledVector(Av,n).normalize()}h?(E&&o&&Iv.lerp(qv,g).normalize(),Gv.set(0,0,1),ey(Dv,Gv,Yv).invert(),E?Gv.set(-C*(.57-.41*r)*(1-_),-Iv.z,Iv.y):Gv.copy(Fv).negate(),ey(Iv,Gv,Hv).multiply(Yv)):f||p||E&&a.scoop?(Gv.set(0,0,1),ey(Dv,Gv,Yv).invert(),Gv.copy(Fv).negate(),ey(Iv,Gv,Hv).multiply(Yv)):Hv.setFromUnitVectors(Dv,Iv),T<1&&Hv.slerp(Qv.multiplyQuaternions($v,w.palm),1-T),mv.copy(Ev).applyQuaternion(Hv).multiplyScalar(-1).add(Lv),h&&E&&o&&(Rv.copy(Pv).sub(b.position).normalize().lerp(Ov,.52+.48*(1-r)).normalize(),Rv.multiplyScalar(O-.004).add(b.position),mv.lerp(Rv,a.followReach));let j=p?.16:f?e.dribbleHandPose.elbowSpread:m?.68:E?.1+.19*(1-r):.82;gv.set(C*j,-.92,f?-e.dribbleHandPose.elbowBack:-.41),h&&E&&(gv.x=C*(.19-.16*a.raise),gv.z+=.85*a.raise),T<1&&(Zv.copy(w.elbow).applyMatrix4(pv).sub(b.position).normalize(),gv.normalize().lerp(Zv,1-T)),Cv(b,x,-x.position.y,-S.position.y,7e-4)&&(Uv.multiplyQuaternions(b.quaternion,x.quaternion).invert().multiply(Hv),S.quaternion.copy(Uv).slerp(Wv,1-D),x.quaternion.slerp(Sv,1-D),b.quaternion.slerp(xv,1-D))}}var ny=new Da,ry=new qi,iy=new qi,ay=new qi,oy=new qi;function sy(e,t,n,r,i=!1){let a=Math.sin(e.root.rotation.y),o=Math.cos(e.root.rotation.y);for(let n=0;n<e.legs.length;n++){let s=e.legs[n],{hip:c,knee:l,shoe:u}=s,d=t[n],f=e.root.scale,p=d.x-e.root.position.x,m=d.z-e.root.position.z;s.across=(p*o-m*a)/f.x-c.position.x,s.along=(p*a+m*o)/f.z-c.position.z;let h=1-U_(d.lift/.1,0,1),g=d.pitch||0,_=g>0?.158:-.062,v=Math.sin(g),y=Math.cos(g);s.along+=h*(.068*v+_*(1-y)),s.lift=d.lift/f.y+(i?1:h)*(_*v+.068*(y-1));let b=-l.position.y-u.position.y-.012,x=Math.sqrt(Math.max(.18,b*b-s.across**2-s.along**2));i&&d.lift!==0||(r=Math.max(r,c.position.y-x-s.lift))}for(let i=0;i<t.length;i++)cy(e.legs[i],t[i],r,n);return r}function cy(e,t,n,r){let{hip:i,knee:a,shoe:o,across:s,along:c}=e,l=i.position.y-n-e.lift,u=Math.hypot(s,l),d=Math.hypot(u,c),f=-a.position.y,p=-o.position.y,m=U_(d,Math.abs(f-p)+.001,f+p-.001),h=Math.acos(U_((m*m-f*f-p*p)/(2*f*p),-1,1)),g=-Math.atan2(c,u)-Math.atan2(p*Math.sin(h),f+p*Math.cos(h));ry.setFromEuler(ny.set(g,0,Math.atan2(s,l),`ZXY`)),iy.setFromEuler(ny.set(h,0,0,`XYZ`)),ay.multiplyQuaternions(ry,iy).invert(),t.pitch&&ay.multiply(oy.setFromEuler(ny.set(t.pitch,0,0))),i.quaternion.slerp(ry,r),a.quaternion.slerp(iy,r),o.quaternion.slerp(ay,r)}function ly(e,t,n,r,i,a,o=!1){let s=Math.hypot(t.vx||0,t.vz||0),l=U_(s/4.5,0,1),u=n.owner===r,d=n.pick?.screener===t.id?n.pick.phase:null,f=Number.isFinite(t.faceX)?t.faceX:s>.1?t.vx:t.team===0?1:-1,p=Number.isFinite(t.faceZ)?t.faceZ:s>.1?t.vz:0,m=n.ballMode===`pass`&&n.passReceiver===r,h=n.ball.x-t.x,g=n.ball.z-t.z,_=m?Math.hypot(h,g):1/0,v=t.team!==n.possession,y=v?n.players[t.markedId]:null,x=y?Math.hypot(y.x-t.x,y.z-t.z):1/0,S=e.first||Math.hypot(t.x-e.root.position.x,t.z-e.root.position.z)>1.2||n.elapsed<e.poseTime||n.elapsed-e.poseTime>.35;e.poseTime=n.elapsed,S&&(e.covering=!1),e.covering=v&&n.owner>=0&&r!==n.controlled&&x<(e.covering?3.8:3.15)&&!t.actionTime;let C=e.covering&&x>.15?Math.atan2(y.x-t.x,y.z-t.z):m?_>.17?Math.atan2(h,g):e.heading:Math.atan2(f,p);S&&(e.footwork??(e.footwork=_n()),e.guardWeight=0,e.footworkWeight=0,e.closeout=0,e.footwork.update(t.x,t.z,C,.3,!1,0),e.heading=C,e.lastVX=t.vx||0,e.lastVZ=t.vz||0,e.driveLean=0,e.cutLean=0,e.airborne=!1,e.landAt=-10,e.receivePose={},e.head.rotation.y=0,e.first=!1);let w=ie(e.receivePose,n,t);le(w,n,t);let T=q.euclideanModulo(C-e.heading+Math.PI,H_)-Math.PI;e.heading+=T*(1-Math.exp(-15*a));let E=(t.vx||0)*Math.cos(e.heading)-(t.vz||0)*Math.sin(e.heading),D=v?U_(Math.abs(E)/3.6,0,1):0,O=t.vx*Math.sin(e.heading)+t.vz*Math.cos(e.heading),A=O<-.3&&D<.45?-1:1;e.cycle+=a*s*(2.55+.65*D)*A;let j=t.cutStep,M=t.readyWeight||0,N=n.euro?.player===t.id?n.euro:null,P=N?N.footWeight:t.runWeight||0,F=N?.feet||j?.feet||t.runningFeet,ee=j?.load||0,te=j?.push||0,re=j?j.tx*Math.cos(e.heading)-j.tz*Math.sin(e.heading):0,ae=j?Math.atan2(re,j.tx*Math.sin(e.heading)+j.tz*Math.cos(e.heading)):0,oe=j?U_(ae,-1.3,1.3)*j.anticipate*.38:0,I=q.lerp(Math.sin(e.cycle),t.runBeat||0,P*(1-e.guardWeight)),se=l*(1-D*.75),ce=((t.vx-e.lastVX)*Math.sin(e.heading)+(t.vz-e.lastVZ)*Math.cos(e.heading))/Math.max(.008,a),L=((t.vx-e.lastVX)*Math.cos(e.heading)-(t.vz-e.lastVZ)*Math.sin(e.heading))/Math.max(.008,a),ue=1-Math.exp(-a/.11);e.cutLean+=(U_(L/22,-1,1)-e.cutLean)*ue,e.lastVX=t.vx,e.lastVZ=t.vz,e.driveLean+=(U_(ce/17,-1,1)-e.driveLean)*ue;let pe=U_(O/6,-.45,1),me=U_(E/5.4,-1,1);e.velLean=(e.velLean??0)+(pe-(e.velLean??0))*ue,e.latVelLean=(e.latVelLean??0)+(me-(e.latVelLean??0))*ue;let he=t.windup,ge=he?Math.sin(Math.PI*U_(1-he.remaining/Math.max(.05,he.duration),0,1)):0;e.windupCoil=(e.windupCoil??0)+(ge-(e.windupCoil??0))*(1-Math.exp(-a/.09));let _e=t.jump||0;_e>.06&&(e.airborne=!0),e.airborne&&_e<=.014&&(e.airborne=!1,e.landAt=i);let ye=i-e.landAt,R=ye<.31?Math.sin(Math.min(1,ye/.065)*Math.PI/2)*Math.exp(-Math.max(0,ye-.065)*16):0,be=n.crossover&&n.elapsed>=n.crossover.since?n.crossover:null,z=be?.handler===r,xe=be?.beat&&be.defender===r,B=z||xe?U_((n.elapsed-be.since)/be.duration,0,1):0,Se=Math.sin(Math.PI*U_(B/.44,0,1)),V=Math.sin(Math.PI*U_((B-.34)/.66,0,1)),H=z&&be.retreat,Ce=H?c(B):0,we=z?(H?.28:1)*be.side*(.19*Se-.24*V):0,Te=-(t.dribbleHand||1),Ee=0;if(xe){let t=n.players[be.handler],r=-t.faceZ*Math.cos(e.heading)-t.faceX*Math.sin(e.heading);Ee=-be.side*r*Math.sin(Math.PI*B)}let De=t.action,Oe=t.collectingDribble?0:t.gather,ke=!!(Oe&&u);if(ke&&(!e.gathering||S)){e.pickupTime=S?i-.14:i-a;for(let t of e.arms){let r=t.pickupPose??(t.pickupPose=[new qi,new qi,new qi]);if(r[0].copy(t.arm.quaternion),r[1].copy(t.fore.quaternion),r[2].copy(t.wrist.quaternion),n.shotType===`jumper`||n.shotType===`three`){let n=t.pickupContact??(t.pickupContact={pad:new Y,elbow:new Y,palm:new qi});de(n.pad,t.side).applyMatrix4(t.wrist.matrixWorld),n.tracking=t.side===Te&&!!e.dribbleBall,n.tracking&&n.pad.sub(e.dribbleBall),n.elbow.setFromMatrixPosition(t.fore.matrixWorld),t.wrist.getWorldQuaternion(n.palm)}}}e.gathering=ke;let Ae=t.actionDuration?1-U_(t.actionTime/t.actionDuration,0,1):0,je=De===`pump-fake`,Me=je?U_((n.ball.y-.75)/1.12,0,1):0,Ne=Oe||Me,Pe=U_(Ne,0,1),Fe=u&&!Ne&&!n.reboundCatch?b(t.dribblePhase)*(1-.5*l):0,Ie=De===`block-jump`||De===`fake-closeout`,Le=De===`rebound-jump`||De===`tip-jump`,Re=Je(n,t),ze=!!Re,Be=De===`contest`||Ie||Le,U=-(Re?.hand||t.shotHand||1),Ve=Re?.shotType||(Ne?n.shotType:null),He=Ve===`layup`,Ue=He||Ve===`floater`,We=Re?U_(Re.power/Re.target,0,1.35):Ne,Ge=Math.hypot((t.team===0?12.4:-12.4)-t.x,t.z),Ke=Re?.shotArc||(t.team===0&&n.highArcAvailable?n.shotArc:`normal`),qe=Re?.plantFoot||(ke&&n.plantShot?t.plantFoot:0),Ye=Re?.target?Re:Oe?n.shotWindow:null,Xe=Ye?.target?{open:Ye.min/Ye.target,close:Ye.max/Ye.target}:null,W=Ht(e.shotForm??(e.shotForm={}),Ve,We,Re?Math.max(0,n.elapsed-Re.time):-1,Re?.jumpFlight,Re?.range??Ge,Ke,qe,Re?.finish??t.layupFinish,Xe),Ze=De===`bounce-pass`,Qe=De===`pass`||Ze,$e=De===`reach`||De===`steal-reach`,et=(n.ball.x-t.x)*Math.cos(e.heading)-(n.ball.z-t.z)*Math.sin(e.heading)>0?1:-1,tt=$e?Math.sin(Math.PI*Ae):0,nt=q.smoothstep,rt=Ze?1-nt(Ae,.12,.48):0,it=Qe?nt(Ae,0,Ze?.42:.22)*(1-nt(Ae,.54,1)):0,at=W.raise,ot=ze?1-W.recovery:0,st=v&&(t.guardRole===`closeout`||!!(y&&(y.gather>0||n.ballMode===`pass`))),ct=(t.guarding||e.covering)&&_e<.01&&!xe&&!Be&&!$e?1-nt(Math.max(0,O),2.6,4.15)*+!st:0;e.guardWeight+=(ct-e.guardWeight)*(1-Math.exp(-19*a)),e.guardWeight<.004&&(e.guardWeight=0),e.guardWeight>.996&&(e.guardWeight=1);let ut=v&&_e<.01&&!xe,dt=+!!ut;e.footworkWeight=(e.footworkWeight??0)+(dt-(e.footworkWeight??0))*(1-Math.exp(-14*a)),e.footworkWeight<.004&&(e.footworkWeight=0),e.closeout=(e.closeout??0)+((st&&_e<.01?1:0)-(e.closeout??0))*(1-Math.exp(-9*a)),e.footwork.update(t.x,t.z,e.heading,(.31-.09*nt(Math.max(0,O),1.6,4.2))*e.root.scale.x,ut,a);let ft=t.rackReach||u&&n.contest&&!Oe&&t.rackBend||0,pt=d===`set`?.94:v?t.guarding?1:.53*e.guardWeight:u?.25+.48*ft:0,mt=W.load,ht=Oe?nt(Pe,0,.36):ot,gt=se*(1-ht*(Ue?.6:1)),_t=W.kneeDrive,vt=t.shotStyle===`high`?1:t.shotStyle===`quick`?-.65:0,yt=!v&&!u&&n.owner>=0&&!m&&!w.weight&&!d&&!j&&!ze&&!_e&&(De===`idle`||De===`run`),bt=yt?(1-nt(s,.12,1.05))*(1-P):0;S||!yt?e.restWeight=bt:e.restWeight+=(bt-e.restWeight)*(1-Math.exp(-5*a));let xt=e.restWeight,St=r*2.4+(t.number||0)*.57,Ct=o?0:n.elapsed,wt=xt?xt*Math.sin(Ct*(1.77+r%4*.074)+St):0,Tt=xt?xt*Math.sin(Ct*.64+1.63*St):0,Et=P&&F?U_((F[0].lift-F[1].lift)/.2,-1,1)*P*(1-e.guardWeight):0,Dt=I*.105*P*(1-e.guardWeight)*(1-ht);e.root.rotation.y=e.heading-Dt+oe;let Ot=Et*.023+(j?j.side*.058*ee+re*.07*te:0)+Te*.039*M+qe*.085*W.brace;e.root.position.set(t.x+Math.cos(e.heading)*Ot,_e,t.z-Math.sin(e.heading)*Ot);let kt=Et*.03+I*.032*D+we*.58+Ee*.095+e.cutLean*.038*P+re*(.065*ee+.095*te)+Te*.036*M+qe*.075*W.brace;e.torso.rotation.set(.045+se*.155+e.velLean*.085*P+e.windupCoil*.24+mt*.18+pt*.21+e.driveLean*.19+R*.15+.2*e.closeout+.15*W.brace+(z?.23*Se:0),I*se*.115+Dt+we*.87,-I*se*.033-e.latVelLean*.075*P-D*.08*Math.sign(E)-we-.18*Ee),e.torso.rotation.z-=e.cutLean*.2*P+Et*.036+U_(kt*1.2,-.14,.14),e.torso.rotation.z-=re*(.2*ee+.27*te)+Te*.1*M,e.torso.rotation.y+=oe*.7-Te*.28*M,e.torso.rotation.x+=.3*ee+.17*te+.2*M,e.torso.rotation.x+=.24*ft,e.torso.rotation.y+=ft*Te*.18,e.torso.rotation.x+=.066*Fe,e.torso.rotation.z-=Te*.043*Fe,e.torso.rotation.z-=qe*.14*W.brace+(N?.lean||0),e.torso.rotation.x+=tt*.26-Me*.2+.23*rt-.12*it-.16*at,H&&(e.torso.rotation.x+=.26*Ce-.3*V),e.torso.rotation.y-=U*(.16*at+.21*W.scoop),e.torso.rotation.z+=U*(.052*at+.025*W.highSet),e.torso.rotation.x+=W.distanceDrive*.068*mt-.072*W.highSet,e.torso.rotation.z-=et*tt*.19,e.torso.rotation.x+=w.incoming?.11*w.bend:-.16*w.bend,e.torso.rotation.x+=.024*xt+.017*wt,e.torso.rotation.z-=.048*Tt,e.torso.rotation.y+=.044*Tt;let jt=n.owner<0,Mt=v||jt&&!ze,Nt=ke&&t.id===n.controlled?n.bankTarget||n.shotAimTarget:null,Pt=Re?.velocity,Ft=Mt?h:Pt?Pt.x:(Nt?.x??(t.team===0?12.4:-12.4))-t.x,It=Mt?g:Pt?Pt.z:(Nt?.z??0)-t.z,Lt=U_(q.euclideanModulo(Math.atan2(Ft,It)-e.heading+Math.PI,H_)-Math.PI,-.58,.58);if(xt){let r=n.players[n.owner],i=Math.atan2(r.x-t.x,r.z-t.z)-e.heading,a=q.euclideanModulo(i+Math.PI,H_)-Math.PI;Lt=q.lerp(Lt,U_(a,-.64,.64),.79*xt+.13*Tt)}e.head.rotation.y+=(Lt-e.head.rotation.y)*(1-Math.exp(-10*a));let Rt=U_(Math.atan2(3.05-1.66*e.root.scale.y-_e,Math.max(.25,Ge)),0,.44);if(e.head.rotation.x=-.72*e.torso.rotation.x-Rt*ht-.045*W.highSet,w.weight){let t=Math.atan2(n.ball.y-1.66*e.root.scale.y,Math.max(.54,Math.hypot(h,g)));e.head.rotation.x-=U_(t,-.51,.42)*w.weight}e.head.rotation.z=-(.68*ht+.51*P*(1-ht))*e.torso.rotation.z,e.head.rotation.z-=xt*.56*e.torso.rotation.z;let zt=t.dribbleHeight??U_(((n.ball?.y??.7)-.2)/.9,0,1),Bt=u&&!Ne?ne(t.dribblePhase):0,Vt=u&&!Ne?ve(n,t):0,Ut=ze&&!S?Math.exp(-24*a)*(1-nt(Ae,0,.32)):0;for(let{arm:n,fore:r,wrist:i,side:a,travel:o}of e.arms){var Wt;(Wt=n.userData).restHeight??(Wt.restHeight=n.position.y);let s=Ve===`jumper`||Ve===`three`,c=a!==U,f=c&&s&&ze?.28+.72*W.guide:1,p=at*f,h=W.highSet*f,g=c?Math.max(h,s?.64*p:0):0;n.position.x=n.userData.restAcross-a*.045*g,n.position.y=n.userData.restHeight+.012*a*Et+(c?.076:.052)*p+.03*h+.019*g,n.position.z=-a*I*.037*gt+p*(c?.071:.041)+.038*g,n.position.y+=.005*wt-.004*a*Tt,n.position.z+=.009*a*Tt,a===Te&&(n.position.y-=.026*Fe,n.position.z+=.032*Fe),w.incoming&&(n.position.z+=.045*w.weight),o.set(n.position.x-n.userData.restAcross,n.position.y-n.userData.restHeight,n.position.z).divide(e.shirt.scale),Ut&&(xv.copy(n.quaternion),Sv.copy(r.quaternion));let _=a*I,y=a*(.12*U*xt+.1*Tt),b=-.16+_*se*.86-.15*xt-y,x=-.32-se*(.83-.34*_)-.28*xt-1.36*y,S=.15+.035*xt+.03*a*Tt;if(v){let t=e.guardWeight;b+=(-.48+_*se*.36-b)*t,x+=(-.56-x)*t,S+=(.34+.39*pt+a*Math.sign(E)*D*.15)*t}if(u&&!Ne){let e=z?fe(B,a===-be.side):Number(a===Te);if(b=q.lerp(-.31+_*se*.79,-.25-zt*.55,e),x=q.lerp(-.64-se*(.45-.31*_),-.17-zt*.48,e),S=q.lerp(.42-.19*se,.26,e),a!==Te){let e=Vt*(.35+.65*M)+.48*ee+.2*te;b-=.16+.24*e-.075*Bt,x-=.43+.25*e+.085*Bt,S+=.21*e-.13*(1-se)}}if(Ne&&(b=(a===U?-.57:-.65)-Pe*(a===U?1.97:1.57)-vt*.1*Pe,x=(a===U?-.8:-.64)-(1-Math.abs(Pe-.56))*.86+Pe*.64,S=a===U?.1:.19),d===`set`&&(b=-.66,x=-1.24,S=-.2),d===`roll`&&a>0&&(b=-1.63,x=-.62,S=.36),ze&&!Ue){let e=a===U?ot:ot*(W.guide+.34*W.guidePeel);b=q.lerp(b,a===U?-2.94:-2.22,e),x=q.lerp(x,a===U?-.1:-.54,e),S=q.lerp(S,a===U?.09:.35,e)}if(Ue){let e=ze?We+(1-We)*W.stroke:Pe,t=ze?ot:1;b=q.lerp(b,a===U?-.96-1.8*e:-.67-.4*W.guide+.24*e,t),x=q.lerp(x,a===U?-.7+.6*e:-.92-.2*W.guide,t),S=q.lerp(S,a===U?.22-.12*e:.37,t),a!==U&&W.scoop&&(b-=.3*W.scoop,x-=.53*W.scoop,S+=.47*W.scoop)}if(e.closeout>.01&&a===et&&!Be){let t=.8*e.closeout;b=q.lerp(b,-1.52,t),x=q.lerp(x,-.38,t),S=q.lerp(S,.2,t)}if(Be){let e=De===`contest`?lt(t):1;b=q.lerp(b,-2.69+.12*Ae,e),x=q.lerp(x,-.18,e),S=q.lerp(S,.3,e)}if(Ie&&a!==et&&(b=-1.2-.4*Math.sin(Math.PI*Ae),x=-.66,S=.55),Le&&(S=.54-.33*Math.sin(Math.PI*Ae),x=-.44+.3*Math.sin(Math.PI*Ae)),De===`tip-jump`&&a!==U&&(b=-1.04,x=-.87,S=.67),xe&&(b-=.32*Math.abs(Ee),S+=.42*a*Ee),$e&&a===et?(b=-.64-1.12*tt,x=-.59+.47*tt,S=.3-.18*tt):e.windupCoil>.02&&(he?.kind===`block`?(b-=.78*e.windupCoil,x-=.42*e.windupCoil,S+=.16*e.windupCoil):a===et&&(b+=.38*e.windupCoil,x-=.52*e.windupCoil,S+=.24*e.windupCoil)),Qe){let e=Ze?-.89:-1.55;b=q.lerp(b,e,it),x=q.lerp(x,-.12,it)-.68*rt,S=q.lerp(S,-.1,it)}t.route===`cut`&&l>.45&&a>0&&!Qe&&!m&&(b=-1.14,x=-1.08),n.rotation.x=b,n.rotation.z=a*S,r.rotation.set(x,0,0),n.rotation.y=-a*.17*gt*(1-ht),i.rotation.set(ze&&a===U?(He?.42:1.3)*ot:Qe?.66*it:.04*se,0,Qe?-a*.6*it:0),Ut&&(n.quaternion.slerp(xv,Ut),r.quaternion.slerp(Sv,Ut))}for(let{hip:t,knee:n,shoe:r,side:i}of e.legs){if(t.rotation.y=r.rotation.y=0,t.rotation.x=-i*I*.91*gt-.65*mt-.4*pt-Math.min(_e,.3)*.5,t.rotation.z=i*(.022+.2*pt)+I*.27*D,n.rotation.x=Math.max(0,i*I)*1.17*gt+1.15*mt+.65*pt+.04+Math.min(_e,.32)*.65,t.rotation.x-=.35*rt+.51*R+.16*Math.abs(e.driveLean),n.rotation.x+=.66*rt+.97*R+.31*Math.abs(e.driveLean),t.rotation.x-=.075*Fe,n.rotation.x+=.16*Fe,t.rotation.x-=.35*w.bend,n.rotation.x+=.69*w.bend,z){let e=H?Ce*(i===be.side?.84:1):i===be.side?Se:V;t.rotation.x-=.49*e,t.rotation.z+=i*(H?.11:.26)*e,n.rotation.x+=.91*e}else xe&&(t.rotation.z+=.29*Ee,n.rotation.x+=.37*Math.max(0,i*Ee));Ue?i===U?(t.rotation.x-=1.02*_t,n.rotation.x+=1.19*_t):(t.rotation.x+=.35*_t-.41*W.trailStep,n.rotation.x+=.34*_t+.42*W.trailStep):(t.rotation.x-=i*U*.092*ht,t.rotation.z+=i*.056*ht);let a=i*I;r.rotation.x=-(t.rotation.x+n.rotation.x)*.82+Math.max(0,a)*.34*gt;let o=Oe?nt(Pe,.26,.55)*(1-nt(Pe,.68,.98)):0;r.rotation.x+=(.33+.115*W.distanceDrive)*o*(He&&i===U?.25:1),r.rotation.z=-t.rotation.z*.64}let Gt=P&&!j&&!M&&!Oe&&!ze&&!_e&&!Ce&&!w.bend,Kt=0;if(P&&(Kt=sy(e,F,P,.185+.052*(t.runLoad||0)+.035*Math.abs(e.cutLean)+ee*.164+te*.054+Ce*.16+w.bend*.13,Gt)),M){let n=e.dribbleFeet??(e.dribbleFeet=[{},{}]),r=Math.sin(e.heading),i=Math.cos(e.heading);for(let a=0;a<2;a++){let o=n[a],s=e.legs[a].side,c=s*.263*e.root.scale.x,l=-s*Te*.158*e.root.scale.z;o.x=t.x+c*i+l*r,o.z=t.z-c*r+l*i,o.lift=0,o.pitch=s===Te?.12:0}sy(e,n,M,.261+.033*Fe)}if(e.footworkWeight&&sy(e,e.footwork.feet,Math.max(e.guardWeight,e.footworkWeight),.25),!Ue&&(Oe||ze)||W.trailStep>0){let n=(Ue?W.trailStep:Oe?nt(Pe,.03,.3):1-W.recovery)*(1-.8*P),r=Math.sin(e.heading),i=Math.cos(e.heading),a=e.shotFeet??(e.shotFeet=[{},{}]);for(let n=0;n<2;n++){let o=a[n],s=e.legs[n].side,c=W.airSweep*nt(_e,.015,.17),l=s===U,u=c*(l?.076:.038)*(1+.45*W.distanceDrive),d=s*(Ue?.15:.175)*e.root.scale.x,f=(s*U*(Ue?-.15:.079)+u)*e.root.scale.z,p=ze&&ye>=0&&ye<.18&&_e<.015;p&&o.contact===e.landAt||(o.x=t.x+d*i+f*r,o.z=t.z-d*r+f*i,o.contact=p?e.landAt:null),o.lift=l?0:c*.056*e.root.scale.y,o.pitch=U_(_e/.18,0,1)*.29+c*(l?-.037:.095),W.brace&&s===qe?(o.x=q.lerp(o.x,t.plantX,W.brace),o.z=q.lerp(o.z,t.plantZ,W.brace)):W.closingStep&&(o.x+=s*i*.095*W.closingStep,o.z-=s*r*.095*W.closingStep,o.lift=.13*W.closingStep,o.pitch+=.2*W.closingStep)}sy(e,a,n,.121-.061*(Ue?0:Math.min(1,_e/.1))+W.load*.176+R*.14-.06*W.brace)}let qt=1/0;for(let{shoe:t}of e.legs){t.updateWorldMatrix(!0,!1);let e=t.matrixWorld.elements,n=e[13]-.068*e[5],r=n-.062*e[9],i=n+.158*e[9]+.007*e[5];qt=Math.min(qt,r,i)}let Jt=_e+.007-qt,Yt=(o?0:t.runBob||0)*.052*e.root.scale.y*P*(1-e.guardWeight)-e.windupCoil*.055,Xt=(.068-Kt)*e.root.scale.y+.007;if(e.root.position.y+=(Gt?q.lerp(Jt,Xt,P*(1-e.guardWeight)):Jt)+Yt,Qe&&n.ballMode===`pass`&&Ae<(Ze?.43:.22)){let t=1-nt(Ae,Ze?.26:.06,Ze?.43:.22);Tv(e,n.ball,0,0,!0,t)}else if(Re?.origin)Nv.copy(Re.origin),Ue||(Nv.x+=t.x-(Re.shooterX??t.x),Nv.z+=t.z-(Re.shooterZ??t.z),Nv.y+=_e-t.releaseJump),ty(e,Nv,U,Math.min(1,We),Ve,W,Re.velocity);else if(ke){let t=i-e.pickupTime;if(ty(e,n.ball,U,Pe,Ve,W,null,1,0,t),Ue)for(let{arm:t,fore:n,wrist:r,side:a,pickupPose:o}of e.arms){let s=1-At(i-e.pickupTime,a===Te);s>0&&(t.quaternion.slerp(o[0],s),n.quaternion.slerp(o[1],s),r.quaternion.slerp(o[2],s))}}else if(t.rackReach&&n.contest?.nextSlot)ty(e,n.contest.nextSlot,0,0,`cradle`,wv,null,t.rackReach);else if(u&&n.contest)ty(e,n.ball,0,0,`cradle`,wv,null);else if(u&&je&&Me>.12)Tv(e,n.ball,Pe);else if(u){e.dribbleBall??(e.dribbleBall=new Y),e.dribbleBall.copy(n.ball);let r=e.dribbleHandPose??(e.dribbleHandPose={}),i=k(zt,e.root.scale.y,t.dribblePhase,t.dribbleTravel);if(z)for(let{side:a}of e.arms){let o=fe(B,a===-be.side);o>0&&(dn(r,t.dribblePhase,B,a===-be.side),Tv(e,n.ball,0,a,!1,o,i))}else dn(r,t.dribblePhase),Tv(e,n.ball,0,Te,!1,1,i)}if(w.weight>0){let n=De===`tip-jump`;ty(e,w,n?-t.shotHand:0,0,n?`tip`:`receive`,wv,null,w.weight,w.spread)}for(let{side:t,hand:n}of e.arms)n.userData.releaseCurl=t===U&&ze?W.snap*(1-W.recovery):0;e.root.updateMatrixWorld(!0)}var uy=0,dy=0;function fy(e){e.matrixWorld.elements[12]+=uy,e.matrixWorld.elements[14]+=dy}function py(e,t,n){e.position.x+=t,e.position.z+=n,uy=t,dy=n,e.traverse(fy)}var my=[];function hy(e,t,n){return my.length=0,my.push(t),n&&n!==t&&my.push(n),my}var gy=2.5;function _y(e,t,n){let r=e.players[e.passTarget];return r&&r!==t&&r!==n&&(r.x-t.x)**2+(r.z-t.z)**2<49?r:null}function vy(e){let t=e.material?Array.isArray(e.material)?e.material:[e.material]:null;if(t)for(let e of t)e.toneMapped&&(e.isMeshBasicMaterial||e.isSpriteMaterial||e.isPointsMaterial)&&(e.toneMapped=!1,e.needsUpdate=!0)}function yy(e,t){let n=G_(64,64,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(25,17,26,.65)`),r.addColorStop(.48,`rgba(31,23,31,.34)`),r.addColorStop(1,`rgba(35,24,25,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),r=new Xs(new Jl(1,1),I_(n),t);for(let e=0;e<t;e++)r.setColorAt(e,new X(1,1,1));return r.instanceColor.setUsage(oi),r.frustumCulled=!1,r.instanceMatrix.setUsage(oi),r.renderOrder=1,e.add(r),r}function by(e){let r=new Hm({canvas:e,antialias:!0,powerPreference:`high-performance`,alpha:!1});r.outputColorSpace=ei,r.setClearColor(`#101a28`),r.shadowMap.enabled=!0,r.shadowMap.type=1,r.toneMapping=4,r.toneMappingExposure=1.04;let o=new eo,c=new $a(`#172737`,25,57),l=new $a(`#bbd1d1`,35,85);o.fog=c;let u=new $a(`#d8c29e`,32,89),f=new $a(`#c9a1a9`,34,85),h=new $a(`#817e96`,23,59),g=new Hu(`#fff4e4`,`#92a8b1`,1.18);o.add(g);let v=new rd(`#ffe9c8`,2.08);v.position.set(-7.5,13,-7),o.add(v);let y=.84;v.castShadow=!0,v.shadow.mapSize.set(T_,T_),v.shadow.bias=-3e-4,v.shadow.normalBias=.014,v.shadow.intensity=y,Object.assign(v.shadow.camera,{left:-19,right:19,top:14,bottom:-14,near:.5,far:45}),v.shadow.camera.updateProjectionMatrix(),o.add(v.target);let b=new Y,w=new Float32Array(90),E=0,D=Q_(),k=uv(o,D,r.capabilities.getMaxAnisotropy()),A=ev(o,$_(D),!0,!0),M=[0,1].map(e=>Array.from({length:5},(t,n)=>fv(e,n,A,o,D.jersey))),N=M.flat();for(let e of N)e.uniform.castShadow=!0,e.uniform.receiveShadow=!0;let ee=ah(o,N);A.finish();let ne=new Set(A.meshes().map(e=>e.material));for(let e of N)ne.add(e.uniform.material),wh(e.uniform.material);for(let e of A.meshes())e.geometry===D.kitShorts&&wh(e.material);for(let e of ne)xh(e);let re=Mh(r);for(let e of ne)Ah(e,re.get(`league`).texture,Dh.league.athleteEnv);let ie=null,oe=null,I=null,ce=[],le=null,ue=Promise.resolve(),de=0,fe=null,pe=0,he=0,ge=0,ve=0,ye=0,R=Array.from({length:10},()=>({x:0,z:0})),be=[],z=e=>!!(ce[e]?.covering||be[e]?.guarding);function xe(e,t,n){let r=[0,0];for(let e of M)for(let t of e)t.root.visible=!1,t.uniform.visible=!1;ce=e.map(e=>{let i=r[e.team]++,a=M[e.team][e.slot??i];return a.root.visible=n==null||e.id===n,a.uniform.visible=a.root.visible,a.first=!0,a.sepX=a.sepZ=0,a.held=0,a.heldDt=0,a.root.visible&&a.dress(e,t[e.team]),a});let i=ce.filter(e=>e.root.visible);He(i.map(e=>e.skull.userData.lineupFace)).forEach((e,t)=>{i[t].skull.userData.faceTile=e}),A.selectVisible(),ie=e}let H=new Q(new Xl(Ne,36,24),uh()),Ce=H.material,Oe=uh(!0),je=dh(o,H.geometry,Ce,Oe);H.rotation.set(.32,-.47,-.29),H.castShadow=!0,o.add(H);let Me=new Q(H.geometry,Oe);Me.visible=!1,o.add(Me);let Pe=m(),Fe=new Y,Le=_(),Re=new Xo,ze=new Po(Pe.positions,3).setUsage(oi);Re.setAttribute(`position`,ze);let Be=new yc(Re,new mc({size:4.8,sizeAttenuation:!1,map:G_(32,32,e=>{e.fillStyle=`#423426`,e.beginPath(),e.arc(16,16,15,0,H_),e.fill(),e.fillStyle=`#ffdb98`,e.beginPath(),e.arc(16,16,10,0,H_),e.fill()}),transparent:!0,depthWrite:!1,toneMapped:!1}));Be.frustumCulled=!1,Be.visible=!1,o.add(Be);let Ve={open:0,x:0,z:0,ring:0},Ue=new Ga,We=new Ga,Ge=new _a,qe=new _a,Je=!1;Ue.matrixAutoUpdate=!1,o.add(Ue),Ue.add(We),We.add(H),H.userData.trueMatrixWorld=new _a,H.onBeforeRender=()=>{H.userData.trueMatrixWorld.copy(H.matrixWorld),Je&&(Ue.matrix.copy(qe),Ue.updateMatrixWorld(!0))},H.onAfterRender=()=>{Je&&(Ue.matrix.copy(Ge),Ue.updateMatrixWorld(!0))};let Xe=yy(o,3*(M[0].length+M[1].length)),W=new Wa;W.rotation.x=-Math.PI/2;let Ze=new Q(Xe.geometry,new Ds({map:Xe.material.map,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));Ze.rotation.x=-Math.PI/2,Ze.renderOrder=1,o.add(Ze);let $e=new Ga;o.add($e);let tt=(e,t,n,r=0,i=H_)=>{let a=new Q(new Yl(e,t,58,1,r,i),new Ds({color:n,depthWrite:!1,side:2}));return a.rotation.x=-Math.PI/2,$e.add(a),a};tt(.47,.62,`#103640`);let nt=tt(.505,.58,`#84ffe4`),rt=new bs(new os({map:G_(96,64,(e,t,n)=>{e.translate(t/2,n),e.scale(t,t),_e(e)}),depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1}));rt.center.set(.5,-.22),rt.renderOrder=5,o.add(rt);let it=G_(96,96,(e,t,n)=>{e.translate(t/2,n/2),e.scale(t,n),Ot(e)}),at=new Q(new Jl(1.1,1.1),new Ds({map:it,transparent:!0,depthWrite:!1,toneMapped:!1}));at.rotation.order=`YXZ`,at.rotation.x=-Math.PI/2,at.renderOrder=1,at.visible=!1,o.add(at);function ot(e,t){let n=G_(96,96,(e,n,r)=>{e.translate(n/2,r/2),e.scale(n,r),t(e)}),r=new Q(new Jl(e,e),new Ds({map:n,transparent:!0,depthWrite:!1,side:2,toneMapped:!1}));return r.visible=!1,r.renderOrder=2,o.add(r),r}let st=ot(1.34,te);st.rotation.x=-Math.PI/2;let lt=ot(1,L),ut=ot(pt,i);ut.rotation.x=-Math.PI/2;let dt=ot(pt,gt);dt.rotation.order=`YXZ`,dt.rotation.x=-Math.PI/2;let ft=ot(.52,Ke);ft.material.depthTest=!1,ft.renderOrder=6;let ht=ot(1,U),vt={};ht.rotation.order=`YXZ`,ht.rotation.x=-Math.PI/2,lt.material.depthTest=!1,lt.renderOrder=7;let yt=[ot(1.56,e=>Bt(e)),ot(1.66,e=>Bt(e,!0))];for(let e of yt)e.rotation.order=`YXZ`,e.rotation.x=-Math.PI/2;let bt=[];function xt(e){if(e&&!bt.length){let e=F*2+.12;for(let[t,n]of C.entries()){let r=[!1,!0].map(r=>{let i=ot(e,n=>{n.scale(1/e,1/e),It(n,t,r)});return i.rotation.x=-Math.PI/2,i.position.set(n.x,.028,n.z),i});bt.push(r)}}for(let[t,[n,r]]of bt.entries())n.visible=!!(e&&t>e.cleared),r.visible=!!(e&&t===e.cleared)}let St={x:0,z:0,angle:0,rolling:!1},Ct=ot(2.5,Se),Tt=ot(.54,Ee),Dt=ot(2.5,x);Dt.rotation.order=`YXZ`,Dt.rotation.x=-Math.PI/2,Ct.rotation.order=`YXZ`,Ct.rotation.x=-Math.PI/2,Tt.rotation.y=-Math.PI/2;let kt=new Q(new Yl(.16,.2,32),new Ds({color:`#fff4c7`,transparent:!0,side:2,depthWrite:!1,toneMapped:!1}));kt.rotation.y=-Math.PI/2,kt.renderOrder=3,kt.visible=!1,o.add(kt);let At=window.matchMedia(`(prefers-reduced-motion: reduce)`),jt=new Q(new Yl(.26,.315,32).rotateX(-Math.PI/2),new Ds({color:`#ffe1a0`,transparent:!0,depthWrite:!1,toneMapped:!1}));jt.visible=!1,jt.renderOrder=2,o.add(jt);let Mt=new Q(new Yl(.15,.25,24).rotateX(-Math.PI/2),new Ds({color:`#f7f5ee`,transparent:!0,side:2,depthWrite:!1,toneMapped:!1}));Mt.visible=!1,Mt.renderOrder=3,o.add(Mt);let Nt=new Q(new Yl(.12,.3,24).rotateX(-Math.PI/2),new Ds({color:`#e8dec9`,transparent:!0,depthWrite:!1,toneMapped:!1}));Nt.visible=!1,Nt.renderOrder=2,o.add(Nt);let Rt=new Q(new Yl(.04,.11,12),new Ds({color:`#ffdf9e`,transparent:!0,side:2,depthWrite:!1,toneMapped:!1}));Rt.visible=!1,Rt.renderOrder=4,o.add(Rt);let zt=`standard`,Vt=`classic`,Ht=ct(),Wt={x:0,z:0,angle:0},Kt=[-10,-10],Jt=[0,0],Yt=new Ga;Yt.visible=!1,o.add(Yt);function Xt(e,t,n,r,i,a){let o=new Q(new Yl(e,t,a,1,r,i),new Ds({color:n,depthTest:!1,depthWrite:!1,toneMapped:!1}));return o.renderOrder=8+Yt.children.length,Yt.add(o),o}Xt(.49,.66,`#102733`,mt,a,96);let Zt=Xt(.515,.635,`#50dfa8`,mt,a,96),Qt=Xt(.435,.715,`#fff5de`,-.052,.104,3),$t=new Y,en=tt(.76,.85,`#ffe4a5`,Math.PI*.21,Math.PI*.58),nn=new ed(36,1,.1,200),rn=new Y,an=new Y,on=new Y,sn=new Y,cn=new Y,ln=0,dn=0,fn=0,pn=0,mn=0,hn=0,gn=0,_n=15,vn=1,yn=!1,bn=Ut(),Sn=xn(e);function Cn(){let e=Math.min(1.5,Math.sqrt(106e4/(dn*fn))),t=Math.min(window.devicePixelRatio||1,e)*bn.scale;r.setDrawingBufferSize(dn,fn,t)}function wn(n=!1){let r=Math.max(1,Math.round(e.clientWidth||window.innerWidth)),i=Math.max(1,Math.round(e.clientHeight||window.innerHeight)),a=window.devicePixelRatio||1;if(r===dn&&i===fn&&a===pn)return;let o=r!==dn||i!==fn;dn=r,fn=i,pn=a,Cn(),nn.aspect=dn/fn,nn.fov=t(nn.aspect),nn.updateProjectionMatrix(),o&&Sn.remeasure?.(n)}function Tn(e){let t=e.players,i=e.mode===`duel`,a=Pt(e),s=ke[a],d=e.courtLighting||`standard`,m=e.ballFinish||`classic`;if(t===ie&&oe===a&&I===e.mode&&zt===d&&Vt===m)return!1;oe=a,I=e.mode,zt=d,Vt=m;let _=p(e.teams||we),y=e.shotLab||e.course,x=3*(y?1:t.length);if(xe(t,_,y?e.controlled:null),x<Xe.instanceMatrix.count){W.position.set(0,-10,0),W.scale.set(0,0,0),W.updateMatrix();for(let e=x;e<Xe.instanceMatrix.count;e++)Xe.setMatrixAt(e,W.matrix),Xe.instanceColor.setX(e,0);Xe.instanceMatrix.needsUpdate=!0,Xe.instanceColor.needsUpdate=!0}Xe.count=x,yn=!1,ln=0,he=0,ge=0,ve=0,ye=0;let S=e.mode===`glass`,C=S||e.mode===`rush`,w=Te(e);k.setOutdoor(C,S,a,w,i,n(e)),k.setTraining(e.mode===`break`);let E=s&&we.find(e=>e.venueId===a||e.id===a);k.setClubs(_,!!(s||w)||e.mode===`league`||e.mode===`match`||e.mode===`clutch`||e.mode===`doubles`||e.mode===`triples`,E||_[0],w,e.mode),s&&u.color.set(s.sky),o.fog=i?h:s?u:S?f:C?l:c,r.setClearColor(i?`#95859c`:s?.sky||(S?`#cea4a6`:C?`#c3d5d4`:`#101a28`)),v.position.set(C||s?-13:-7.5,S||s?.type===`field`?8:13,C||s?-5:-7),v.color.set(s?.sun||(S?`#ffb77e`:C?`#ffe2af`:`#ffe9c8`)),g.color.set(S?`#efdce7`:`#fff4e4`),g.groundColor.set(S?`#9ba6c5`:`#92a8b1`);let D=!i&&!s&&!C;v.intensity=D?2.32:2.08,g.intensity=D?.94:1.18,D&&(v.position.set(-9.8,13.4,2.8),v.color.set(`#fff2df`),v.intensity=2.16,g.color.set(`#e3effb`),g.groundColor.set(`#b49072`),g.intensity=.99),i&&(v.position.set(-6,11,-7),v.color.set(`#fff0da`),g.color.set(`#f6dded`),g.groundColor.set(`#96a9c2`)),s?.type===`street`&&(v.position.set(-9,13,7),v.color.set(`#fff0d8`),v.intensity=2.35,g.color.set(`#c5dbf5`),g.groundColor.set(`#8e837b`),g.intensity=.91),s?.harbor&&(v.position.set(-8,11,6),v.color.set(`#ffdfb4`),v.intensity=2.35,g.color.set(`#c4d9ef`),g.groundColor.set(`#88939c`),g.intensity=1.08),s?.promenade&&(v.position.set(-10,11.5,6.5),v.color.set(`#ffd29e`),v.intensity=2.3,g.color.set(`#b9d6f2`),g.groundColor.set(`#6d7f8c`),g.intensity=1.05),s?.galilee&&(v.position.set(-9.2,13.6,3.2),v.color.set(`#ffedd2`),v.intensity=2.24,g.color.set(`#dce8f6`),g.groundColor.set(`#9e7d5f`),g.intensity=.98),o.traverse(vy),Fg(o,Dh[Oh({mode:e.mode,roof:i,venue:s})],V(d).exposureMul);let O=Oh({mode:e.mode,roof:i,venue:s}),A=Dh[O],j=V(d),M=T(m);r.toneMappingExposure=A.exposure*j.exposureMul,j.keyTint&&v.color.lerp(new X(j.keyTint),.32),v.intensity*=A.key,g.intensity*=A.sky,yh.color.value.set(j.rimTint||A.rim),yh.strength.value=Math.min(.62,A.rimStrength*j.rimBoost),Ce.color.set(m===`classic`?`#ffffff`:M.base),Ce.roughness=M.roughness,Ce.metalness=M.metalness;let N=re.get(O);k.setEnvironment(N.texture),Ah(Ce,N.texture,kh.ball),Ah(Oe,N.texture,kh.ball);for(let e of ne)Ah(e,N.texture,A.athleteEnv);de=N.ms,v.target.position.set(0,0,0),v.target.updateMatrixWorld(),b.copy(v.position).normalize(),Kt.fill(-10);for(let t=0;t<2;t++)Jt[t]=e.score[t];return!0}function En(e,t=1/60){let n=U_(Number.isFinite(t)?t:1/60,0,.1);(dn<=1||fn<=1)&&wn(),mn+=n;let i=bn.scale;bn.update(n)&&bn.scale!==i&&Cn(),Pn();let a=e.players||[],c=e.ball;if(!a.length||!c)return;let l=e.mode===`duel`,u=Pt(e),f=ke[u];Tn(e)&&le!==Lt(e)&&(le=Lt(e),ue=Promise.resolve(),jn(()=>{for(let e of An())r.compile(e,nn,o)})),pe^=1;for(let t=0;t<a.length;t++){let r=a[t],i=ce[t];i.root.visible&&(!i.first&&!i.airborne&&!(r.jump>0)&&t!==e.owner&&t!==e.controlled&&t!==e.passReceiver&&(r.x-hn)**2+(r.z-gn)**2>144&&(t&1)===pe&&i.held<2?(i.held++,i.heldDt+=n,i.fresh=!1,py(i.root,r.x-i.posedX,r.z-i.posedZ)):(ly(i,r,e,t,mn,n+(i.heldDt||0),At.matches),i.held=0,i.heldDt=0,i.fresh=!0),i.posedX=r.x,i.posedZ=r.z)}let p=!!(e.shotLab||e.course),m=0;p||(be=a,Ih(a,e.owner,z,R,Math.min(a.length,R.length)));let h=1-Math.exp(-20*n);for(let e=0;e<a.length;e++){let t=a[e],n=ce[e];if(!n.root.visible)continue;let r=n.fresh?0:n.sepX||0,i=n.fresh?0:n.sepZ||0,o=p?0:R[e].x,s=p?0:R[e].z;n.sepX=(n.sepX||0)+(o-(n.sepX||0))*h,n.sepZ=(n.sepZ||0)+(s-(n.sepZ||0))*h,(n.sepX!==r||n.sepZ!==i)&&py(n.root,n.sepX-r,n.sepZ-i);let c=t.x+n.sepX,l=t.z+n.sepZ,u=L_(t.jump,b);W.position.set(c+.05+u.dx,.013,l-.05+u.dz),W.scale.set(1.02*u.scale,.7*u.scale,1);let d=3*(p?0:e);W.rotation.set(-Math.PI/2,0,0,`YXZ`),W.updateMatrix(),Xe.setMatrixAt(d,W.matrix),Xe.instanceColor.setX(d,u.alpha*1.05);for(let t=0;t<2;t++){let n=ce[e].legs[t].shoe.matrixWorld.elements,r=R_(Math.max(0,n[13]-.067*n[5]+.035*n[9]));W.position.set(n[12]+.035*n[8],.012,n[14]+.035*n[10]),W.rotation.y=Math.atan2(n[8],n[10]),W.scale.set(.3*r.scale,.5*r.scale,1),W.updateMatrix(),Xe.setMatrixAt(d+t+1,W.matrix),Xe.instanceColor.setX(d+t+1,r.alpha)}if(m<12){let e=6*m++;w[e]=c,w[e+1]=0,w[e+2]=l,w[e+3]=c,w[e+4]=2.35+(t.jump||0),w[e+5]=l}}if(Xe.instanceColor.needsUpdate=!0,A.update(),Nn){let e=2*m;w.set([c.x,c.y,c.z,c.x,0,c.z],3*e),e+=2;for(let t of k.baskets)t.getWorldPosition(on),w.set([on.x,on.y,on.z,on.x+Math.sign(on.x)*1.6,0,on.z],3*e),e+=2;E=F_(v,b,w,e)}ee(bn.fullEffects&&!l&&!f&&e.mode!==`glass`&&e.mode!==`rush`);for(let t=0;t<2;t++){e.score[t]>Jt[t]&&(Kt[t]=mn),Jt[t]=e.score[t];let n=k.baskets[t].userData.netWeights,r=t===0?1:-1;se(Ve,e.lastShotResult,t,e.elapsed,At.matches,c),n[0]=Ve.upper,n[1]=Ve.open,n[2]=r*Ve.upperX,n[3]=r*Ve.upperZ,n[4]=r*Ve.x,n[5]=r*Ve.z,n[6]=Ve.twist,n[9]=r>0?Ve.east:Ve.west,n[10]=r>0?Ve.west:Ve.east,n[11]=r>0?Ve.north:Ve.south,n[12]=r>0?Ve.south:Ve.north,n[7]=Ve.ring;let i=e.lastShotResult?.impactOffsetZ??e.lastShotResult?.offsetZ??0;n[8]=Ve.ring*U_(i*4,-1,1)*r;let a=e.boardHit,o=a?.team===t?e.elapsed-a.time:1,s=o>=0&&o<.38&&!At.matches?Math.sin(o*47)*Math.exp(-o*13):0;k.boards[t].position.x=r*(Ae+s*.026),k.boards[t].rotation.y=(t===0?0:Math.PI)+s*.024*(a?.z||0),k.boards[t].rotation.z=-r*s*.017}let g=e.glassRun?.spot||e.shotLab?.spot,_=e.bankTarget,y=e.boardHit;if(Ct.visible=!(!g||e.contest||e.shotLab?.retry),Dt.visible=!!(g&&e.shotLab?.retry),g){let e=Dt.visible?Dt:Ct;e.position.set(g.x,.028,g.z),e.rotation.y=-Math.atan2(-g.z,12.4-g.x)}Tt.visible=!!(_&&(g||e.charging&&e.shotAim===`bank`)),Tt.visible&&Tt.position.set(_.team===0?12.83:-12.83,_.y,_.z);let x=y?e.elapsed-y.time:1;if(kt.visible=x>=0&&x<.34,kt.visible){let e=x/.34;kt.position.set(y.team===0?12.82:-12.82,y.y,y.z),kt.scale.setScalar(At.matches?1:.72+e*.9),kt.material.opacity=1-e}xt(e.course);let T=je(e.contest);H.material=e.contest?.moneyBall?Oe:Ce,k.updateClock(e);let D=!!(At.matches||e.reducedMotion),M=tn(e.floorHit,e.elapsed);jt.visible=M>=0,jt.visible&&(jt.position.set(e.floorHit.x,.025,e.floorHit.z),jt.scale.setScalar(D?1:1+M*.9),jt.material.opacity=.75*(1-M));let N=P(e,e.elapsed,bn.fullEffects,D);Mt.visible=!!N,N&&(Mt.position.set(N.rimX,N.drop,0),Mt.scale.setScalar(N.radius/.2),Mt.material.opacity=N.opacity);let te=S(e,e.elapsed,bn.fullEffects,D);Nt.visible=!!te,te&&(Nt.position.set(te.x,.022,te.z),Nt.scale.setScalar(te.radius/.22),Nt.material.opacity=te.opacity);let ne=j(e,e.elapsed,bn.fullEffects,D);Rt.visible=!!ne,ne&&(Rt.position.set(ne.x,ne.y,ne.z),Rt.quaternion.copy(nn.quaternion),Rt.scale.setScalar(ne.spread/.08),Rt.material.opacity=ne.opacity);let re=d(e.floorHit,e.elapsed),ie=Math.max(Ne*(1-re),c.y-Ne*re);Ge.identity().setPosition(c.x,ie,c.z),Ue.matrix.copy(Ge),Ue.matrixWorldNeedsUpdate=!0,We.scale.set(1+re*.5,1-re,1+re*.5),Le.update(e,n),Le.step&&H.rotateOnWorldAxis(Fe.copy(Le.axis),Le.step),Pe.update(e,At.matches),Be.visible=Pe.count>0,Be.visible&&(Re.setDrawRange(0,Pe.count),ze.needsUpdate=!0,Be.material.opacity=Pe.opacity);let oe=Math.max(0,c.y-Ne);Ze.position.set(c.x+.085*oe,.018,c.z-.07*oe);let I=.41+Math.min(5,oe)*.14;Ze.scale.set(I,I*.76,1),Ze.material.opacity=.96/(1+oe*.38),Xe.instanceMatrix.needsUpdate=!0;let L=a[e.controlled]||a[0],de=ce[L.id];$e.position.set(L.x+(de.sepX||0),.025,L.z+(de.sepZ||0)),$e.rotation.y=ce[L.id].heading+Math.PI;let fe=et(e,St),_e=e.reboundTarget;dt.visible=!!(_e&&e.putbackPlayer>=0),dt.visible&&(dt.position.set(_e.x,.034,_e.z),dt.rotation.y=Math.atan2(_e.z,12.4-_e.x)),ut.visible=!(!_e||dt.visible),ut.visible&&ut.position.set(e.reboundTarget.x,.032,e.reboundTarget.z);for(let e=0;e<yt.length;e++){let t=yt[e];t.visible=fe&&St.rolling===!!e,t.visible&&(t.position.set(St.x,.03,St.z),t.rotation.y=-St.angle)}ht.visible=qt(e,vt),ht.visible&&(ht.position.set(vt.x,.034,vt.z),ht.rotation.y=-vt.angle,ht.scale.set(vt.length,.9,1)),at.visible=!e.shotLab&&Ye(e,Wt),at.visible&&(at.position.set(Wt.x,.027,Wt.z),at.rotation.y=-Wt.angle),en.visible=L.guarding;let xe=Ft(e,e.elapsed,bn.fullEffects,D),Se=!!(xe&&L.id===xe.player);$e.scale.setScalar(Se?xe.scale:1),nt.material.color.set(Se?`#a8ffd0`:L.guarding?`#ffdb84`:`#84ffe4`);let V=B(e);rt.visible=s(e,V),rt.visible&&rt.position.set(0,.26,0).applyMatrix4(ce[L.id].head.matrixWorld);let we=O(e);st.visible=!!we,we&&st.position.set(we.x,.031,we.z);let Te=e.possession===1?-1:1,Ee=a[e.owner],Me=Ee?Ee.x+.16*Ee.vx:c.x,U=Ee?Ee.z+.12*Ee.vz:c.z,He=U_((Me*Te-1)/5.6,0,1),Ke=e.mode===`break`,tt=Ke?.7+.3*He:He,it=e.course&&C[Math.min(e.course.cleared,C.length-1)],ot=l||e.stealDrill?a:e.shotLab||e.course?[L]:a.filter(t=>t.team===e.possession),ct=c.x,pt=c.x,mt=c.z,gt=c.z;for(let e of ot)ct=Math.min(ct,e.x),pt=Math.max(pt,e.x),mt=Math.min(mt,e.z),gt=Math.max(gt,e.z);let bt=Te*12.4;(Ke||He>.45)&&(ct=Math.min(ct,bt),pt=Math.max(pt,bt));let Ot=it?Me*.67+it.x*.33:e.shotLab?(L.x+bt)/2:U_(q.lerp(.57*Me+.21*L.x+2.6*Te,(ct+pt)*.47+Me*.06-.58*Te,tt),-10.3,10.3),It=it?U*.5+it.z*.25:e.shotLab?L.z*.4:U_((mt+gt)*.34+U*.2,-2.1,2.1),zt=it?8.2:l?U_(7.85+(pt-ct)*.14,8,11.5):e.shotLab?U_(6.25+Math.hypot(L.x-bt,L.z)*.3,6.75,9.25):U_(Math.max(10.65,(pt-ct)*.72,(gt-mt)*1.04)+2.4*(1-He),10.65,18.5),Bt=yn?1-Math.exp(-3.6*n):1;hn+=(Ot-hn)*Bt,gn+=(It-gn)*Bt,_n+=(zt-_n)*Bt,vn+=(Te-vn)*(yn?1-Math.exp(-1.75*n):1),yn=!0;let Vt=e.mode===`glass`,Ut=Vt||e.mode===`rush`,Xt=f?.harbor?4.36:l?4.7:e.shotLab?5.32:f?a.length>6?6.2:5.25:Ut?5.4:a.length>6?6.95:5.85;if(an.set(hn-vn*(Vt?7.5:e.shotLab?4.15:3.8),Xt+(_n-10.65)*.54,gn+_n*(Vt?.82:1)),rn.set(hn,e.shotLab?1.72:l?1.45:f?1.33:Ut?1.22:.92,gn-.25),Qe(e.mode)&&e.courtCamera!==`wide`){let e=_n*.74;an.set(hn-vn*4.25,3.42+(_n-10.65)*.36,gn+e),rn.set(hn,1.09,gn-.17)}else if(e.stealDrill){let e=(a[0].x+a[1].x)*.5,t=(a[0].z+a[1].z)*.5;an.set(e-1.35,2.82,t+5.65),rn.set(e,1.04,t)}else if(e.contest){let e=bt-L.x,t=-L.z,n=Math.max(.1,Math.hypot(e,t)),r=e/n,i=t/n,a=q.smoothstep(L.z,1.05,3.95),o=q.degToRad(106+148*a),s=4.62*Math.cos(o),c=4.62*Math.sin(o);an.set(L.x+s*r-c*i,3.12,L.z+s*i+c*r),rn.set(L.x+.38*e,1.83,L.z+.38*t)}else if(e.mode===`one-and-one`){let t=e.shotLab.spot;an.set(t.x-5.3,2.65,t.z+5.1),rn.set(t.x+(bt-t.x)*.42,1.78,t.z)}else if(e.shotLab){let t=e.shotLab.spot,n=bt-t.x,r=-t.z,i=Math.max(.1,Math.hypot(n,r)),a=3.05+.37*i;an.set(t.x+.06*n-a*r/i,3.28+.09*i,t.z+.06*r+a*n/i),rn.set(t.x+.43*n,1.94,t.z+.43*r)}let pn=wt(dn,fn),xn=e.charging||e.ballMode===`shot`,En=pn&&xn&&e.possession===0&&Qe(e.mode)&&!e.stealDrill&&!it,Dn=!1;if(pn){let t=U_((Me-rn.x)*.55,-4,4);if(he+=(t-he)*(1-Math.exp(-3.2*n)),rn.x+=he,an.x+=he,Qe(e.mode)&&!e.stealDrill){let e=Ee||L,t=1-Math.exp(-(En?12:3.2)*n);ve+=(e.x-rn.x-ve)*t,ye+=(e.z-rn.z-ye)*t,rn.x+=ve,an.x+=ve,rn.z+=ye,an.z+=ye}cn.copy(an).sub(rn);let r=Math.hypot(cn.x,cn.z),i=Math.atan2(-cn.x*Te,cn.z),a=i;if(En){let e=r*Gt.distance,t=cn.y*Gt.distance*Gt.height,n=Math.tan(q.degToRad(nn.fov*.5)),o=Math.hypot(bt-rn.x,rn.z),s=Math.atan2(-rn.z,(bt-rn.x)*Te),c=Et(o,Math.hypot(e,t),Math.atan2(t,e),.8*n*nn.aspect*.9,i-s);a=Math.min(Ie,s+c)}if(ge+=(a-i-ge)*(1-Math.exp(-12*n)),Dn=En&&ge<a-i-.02,ge>1e-4){let e=i+ge;cn.x=-Te*r*Math.sin(e),cn.z=r*Math.cos(e)}cn.x*=Gt.distance,cn.z*=Gt.distance,cn.y*=Gt.distance*Gt.height,an.copy(rn).add(cn)}nn.position.copy(an),nn.lookAt(rn),nn.updateMatrixWorld();let On=Math.tan(q.degToRad(nn.fov*.5)),kn=On*nn.aspect,Mn=0;function Fn(e,t,n,r=1/0){sn.set(e,t,n).applyMatrix4(nn.matrixWorldInverse);let i=Math.max(Math.abs(sn.x)/((pn?.8:.91)*kn)+sn.z,Math.abs(sn.y)/(.89*On)+sn.z);Mn=Math.max(Mn,Math.min(i,r))}for(let t of pn?hy(e,L,Ee):ot)Fn(t.x,0,t.z),Fn(t.x,1.95+(t.jump||0),t.z);if(Fn(L.x,0,L.z+.7),Fn(L.x,0,L.z-.7),rt.visible&&Fn(rt.position.x,rt.position.y+.2,rt.position.z),T&&(Fn(T.x,.18,T.z-1),Fn(T.x,1.1,T.z+1)),Fn(c.x,c.y,c.z),pn){let t=_y(e,L,Ee);if(t){let e=Mn+gy;Fn(t.x,0,t.z,e),Fn(t.x,1.95+(t.jump||0),t.z,e)}}it?(Fn(it.x-F,0,it.z-F),Fn(it.x+F,0,it.z+F)):(!pn||xn)&&!e.stealDrill&&(Ke||He>.4||En)&&Fn(bt,e.shotLab&&!e.contest?4.05:4.66,0);let In=En?Math.min(Mn,ln+36*n,Dn?5:1/0):Mn;ln=Math.max(In,ln*Math.exp(-2.8*n)),nn.position.addScaledVector(cn.copy(an).sub(rn).normalize(),ln);let Ln=De(e,e.elapsed,bn.fullEffects,D);if((Ln.x||Ln.y)&&(nn.position.x+=Ln.x,nn.position.y+=Ln.y,nn.updateMatrixWorld()),Sn.apply(nn,e,sn,kn,On,dn,fn,n,Qe(e.mode)&&e.courtCamera!==`wide`),nn.updateMatrixWorld(),sn.set(c.x,ie,c.z).applyMatrix4(nn.matrixWorldInverse),me(qe.elements,c.x,ie,c.z,sn,nn.projectionMatrix.elements,nn.matrixWorld.elements,dn,fn),Je=!0,rt.visible){let e=2*Math.abs(sn.copy(rt.position).sub(nn.position).dot(cn))*On/fn,t=un(1.8*L.stature/e)*e;rt.scale.set(t,t*2/3,1)}if(ft.visible=!!e.stealCue,ft.visible){ft.position.set(c.x,c.y,c.z),ft.quaternion.copy(nn.quaternion);let e=Math.abs(sn.copy(ft.position).sub(nn.position).dot(cn));ft.scale.setScalar(Math.max(1,e*On*2*21/(fn*.52)))}let Rn=e.charging&&(Math.abs(e.shotAimX||0)>.025||Math.abs(e.shotAimDrift||0)>.012)?e.shotAimTarget:null;if(lt.visible=!!Rn,Rn){lt.position.set(Rn.x,Rn.y,Rn.z),lt.quaternion.copy(nn.quaternion);let e=sn.copy(lt.position).sub(nn.position).dot(cn);lt.scale.setScalar(Math.max(.075,Math.abs(e)*On*2*14/fn))}if(Yt.visible=!!V,V){let t=V.power??e.shotPower;Yt.quaternion.copy(nn.quaternion);let n=nn.matrixWorld.elements,r=(bt-L.x)*n[0]-L.z*n[2]<-.15?1:-1;Yt.scale.x=r,$t.set(.48*r,.15,0).applyQuaternion(nn.quaternion),Yt.position.set(L.x,1.65+(L.jump||0),L.z).add($t);let i=Math.floor(V.min*96),a=Math.ceil(V.max*96);Zt.geometry.setDrawRange(i*6,(a-i)*6),Qt.rotation.z=_t(t),Qt.material.color.set(ae(t,V))}k.update(mn,Ht(e),!bn.fullEffects,Kt,e,At.matches,c,nn.position),r.render(o,nn)}function Dn(){let e=new Set,t=new Set,n=new Set;o.traverse(r=>{if(r.geometry&&e.add(r.geometry),r.material){let e=Array.isArray(r.material)?r.material:[r.material];for(let r of e)t.add(r),r.map&&n.add(r.map)}r.isInstancedMesh&&r.dispose()});for(let e of n)e.dispose();for(let e of t)e.dispose();for(let t of e)t.dispose();re.dispose(),Sn.dispose(),k.dispose(),r.dispose()}function On(e){let t=Lt(e);return t===le||(le=t,ue=kn(e)),ue}async function kn(e){if(!e?.players?.length||!e.ball)return;(dn<=1||fn<=1)&&wn();let t=fe={configure:0,compile:0,frame:0,parallel:r.extensions.has(`KHR_parallel_shader_compile`)},n=performance.now();Tn(e),await Promise.race([k.ready(),new Promise(e=>setTimeout(e,1500))]),e.course&&xt(e.course),nn.position.set(0,7.5,15),nn.lookAt(0,1,0),nn.updateMatrixWorld(),t.configure=performance.now()-n,n=performance.now(),t.parallel?await jn(()=>Promise.all(An().map(e=>r.compileAsync(e,nn,o)))):jn(()=>{for(let e of An())r.compile(e,nn,o)}),t.compile=performance.now()-n,n=performance.now(),jn(()=>{r.shadowMap.needsUpdate=!0,r.render(o,nn)}),t.frame=performance.now()-n}function An(){return o.children.filter(e=>e.visible)}function jn(e){let t=[];for(let e of Mn())e.visible||(e.visible=!0,t.push(e));let n=()=>{for(let e of t)e.visible=!1},r;try{r=e()}catch(e){throw n(),e}return r&&typeof r.then==`function`?r.finally(n):(n(),r)}function Mn(){return[Yt,Be,kt,dt,ut,ft,ht,...yt,Ct,Tt,jt,Mt,Nt,Rt,at,st,lt,en,rt,Me,...bt.flat()]}let Nn=null;function Pn(){Nn!==bn.fullEffects&&(Nn=bn.fullEffects,Nh(r,v,Nn,y),k.setDepth(Nn))}function Fn(e){bn.pin=e?{scale:e.scale,fullEffects:e.fullEffects}:null,e&&(bn.scale=e.scale,bn.fullEffects=e.fullEffects),Cn(),Pn()}function In(){return{renderer:r,scene:o,camera:nn,quality:bn,pinQuality:Fn,environmentMs:de,prepare:fe,get shadowTexel(){return E}}}wn();function Ln(){re.dispose(),I=null,le=null,Nn=null,r.shadowMap.needsUpdate=!0,dn=fn=pn=0,wn(!0),Sn.remeasure?.(!0)}return{render:En,resize:wn,restore:Ln,dispose:Dn,prepare:On,debugHandles:In}}function xy(e,t,n){let r=new Hm({canvas:e,antialias:!0,alpha:!0,powerPreference:`low-power`});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.setClearColor(0,0);let i=new eo,a=new td(-1,1,1,-1,.1,12),o=Q_(!0),s=ev(i,o,!0),c=fv(0,n,s,i,o.jersey,!0),l=new Ga;l.add(c.root),i.add(l);let[u,d]=t.roster[n],f=`full`,p=0,m=!1,h=!1,g=0,_=0,v=()=>{h&&P(p)};c.dress({name:u,number:d},t,v),c.torso.rotation.x=.035,c.head.rotation.x=-.035;let y=new qi,b=new Y(0,1,0);for(let{hip:e,knee:t,shoe:n,side:r}of c.legs)e.rotation.set(-.12,0,r*.1),t.rotation.x=.22,n.quaternion.multiplyQuaternions(e.quaternion,t.quaternion).invert().multiply(y.setFromAxisAngle(b,r*.065));c.root.updateMatrixWorld(!0);let x=new Y,S=o.outsole.getAttribute(`position`),C=1/0;for(let{shoe:e}of c.legs)for(let t=0;t<S.count;t++)x.fromBufferAttribute(S,t).applyMatrix4(e.matrixWorld),C=Math.min(C,x.y);c.root.position.y-=C;let w=uh(!1,v),T=new Q(new Xl(Ne,28,18),w);l.add(T),c.torso.localToWorld(T.position.set(0,.228,.298)),T.rotation.set(.32,.45,.15),ty(c,T.position,0,0,`cradle`,wv,null),c.root.updateMatrixWorld(!0),s.finish(v),s.selectVisible();let E=new Hu(`#e5eef8`,`#ad876c`,1.24),D=new rd(`#fff0df`,2.24);D.position.set(-3.6,3.7,3.5);let O=new rd(`#cde5ff`,1.92);O.position.set(3,2.1,-2.1),i.add(E,D,O);let k=G_(64,64,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,3,t/2,n/2,t/2);r.addColorStop(0,`rgba(3,9,17,.76)`),r.addColorStop(.52,`rgba(3,9,17,.45)`),r.addColorStop(1,`rgba(3,9,17,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),A=new Q(new Jl(1.45,1),new Ds({map:k,transparent:!0,depthWrite:!1}));A.rotation.x=-Math.PI/2,i.add(A);let j=c.root.scale.y*1.85,M=j*.5,N=new Y;function P(t){if(m)return;p=t;let n=e.clientWidth||1,o=e.clientHeight||1;(n!==g||o!==_)&&(g=n,_=o,r.setSize(n,o,!1)),l.rotation.y=p,l.updateMatrixWorld(!0),s.update();let u=f===`face`;u?(N.setFromMatrixPosition(c.head.matrixWorld),N.y-=.075):N.set(0,M,0),a.position.set(N.x,N.y+(u?.045:.25),N.z+4.7),a.lookAt(N);let d=u?Math.max(.26,.3*o/n):j*Math.max(.55,.38*o/n);a.left=-d*n/o,a.right=-a.left,a.top=d,a.bottom=-d,a.updateProjectionMatrix(),r.render(i,a)}let F=new ResizeObserver(()=>P(p));return h=!0,F.observe(e),P(0),{turn:P,setFraming(e){f=e,P(p)},dispose(){if(m)return;m=!0,F.disconnect();let e=new Set;i.traverse(t=>{t.material&&e.add(t.material),t.isInstancedMesh&&t.dispose()});for(let t of e)t.map?.dispose(),t.dispose();for(let e of Object.values(o))e.dispose();A.geometry.dispose(),T.geometry.dispose(),r.dispose(),r.forceContextLoss()}}}export{xy as createPlayerPortrait,by as createScene};