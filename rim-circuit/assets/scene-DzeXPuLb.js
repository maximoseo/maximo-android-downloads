import{$ as e,$a as t,$i as n,$r as r,$t as i,A as a,Aa as o,Ai as s,Ar as c,B as l,Ba as u,Bi as d,Br as f,Bt as p,C as m,Ca as h,Ci as g,Cr as _,Ct as v,D as y,Da as b,Di as x,Dr as S,Dt as C,E as w,Ea as T,Ei as E,Er as D,Et as O,F as k,Fa as A,Fi as ee,Fr as j,Ft as M,G as N,Ga as te,Gi as ne,Gn as re,Gr as ie,Gt as P,Ha as F,Hi as ae,Hr as I,Ht as L,I as oe,Ia as se,Ii as ce,Ir as le,It as ue,Ja as de,Ji as fe,Jr as pe,Jt as me,K as R,Ka as he,Ki as ge,Kn as _e,Kr as ve,Kt as ye,L as be,La as xe,Li as Se,Lr as Ce,Lt as we,M as Te,Ma as Ee,Mi as De,Mr as z,Mt as Oe,N as ke,Na as Ae,Ni as B,Nr as je,Nt as V,O as H,Oa as Me,Oi as Ne,Or as U,Ot as Pe,P as Fe,Pa as Ie,Pi as Le,Pr as Re,Pt as ze,Q as W,Qa as Be,Qi as Ve,Qn as G,Qr as He,Qt as Ue,R as We,Ra as Ge,Ri as Ke,Rr as qe,Rt as Je,S as Ye,Sa as Xe,Si as Ze,St as K,T as Qe,Ta as $e,Ti as et,Tr as tt,Tt as nt,U as rt,Ua as it,Ui as at,Ur as ot,Ut as st,V as ct,Va as lt,Vi as ut,Vr as dt,Vt as q,W as ft,Wa as pt,Wi as mt,Wr as ht,Wt as J,X as gt,Xa as _t,Xi as vt,Xn as yt,Xr as bt,Xt as xt,Y as St,Ya as Ct,Yi as wt,Yn as Tt,Yr as Et,Yt as Y,Z as Dt,Za as Ot,Zi as kt,Zn as At,Zr as jt,Zt as Mt,_ as Nt,_a as X,_i as Pt,_o as Ft,_r as It,_t as Z,a as Lt,aa as Rt,ai as zt,an as Bt,ao as Vt,ar as Ht,at as Ut,b as Wt,ba as Gt,bi as Kt,bo as qt,bt as Jt,c as Yt,ca as Xt,ci as Zt,co as Qt,ct as $t,d as en,da as tn,di as nn,do as rn,dr as an,dt as on,ea as sn,ei as cn,en as ln,eo as un,et as dn,f as fn,fa as pn,fi as mn,fo as hn,fr as gn,ft as _n,g as vn,ga as yn,gi as bn,go as xn,gr as Sn,gt as Cn,h as wn,ha as Tn,hi as En,hn as Dn,ho as On,hr as kn,ht as An,i as jn,ia as Mn,ii as Nn,in as Pn,io as Fn,ir as In,it as Ln,j as Rn,ja as zn,ji as Bn,jr as Vn,jt as Hn,k as Un,ka as Wn,ki as Gn,kr as Kn,kt as qn,l as Jn,la as Yn,li as Xn,ln as Zn,lo as Qn,lr as $n,lt as er,m as tr,ma as nr,mi as rr,mn as ir,mo as ar,mr as or,mt as sr,n as cr,na as lr,ni as ur,nn as dr,no as fr,nt as pr,o as mr,oa as hr,oi as gr,on as _r,oo as vr,or as yr,ot as br,p as xr,pa as Sr,pi as Cr,pn as wr,po as Tr,pr as Er,pt as Dr,q as Or,qa as kr,qi as Ar,qn as jr,qr as Mr,qt as Nr,r as Pr,ra as Fr,ri as Ir,rn as Lr,ro as Rr,rr as zr,rt as Br,s as Vr,sa as Hr,si as Ur,sn as Wr,so as Gr,sr as Kr,st as qr,t as Jr,ta as Yr,ti as Xr,tn as Zr,to as Qr,tt as $r,u as ei,ua as ti,ui as ni,uo as ri,ur as ii,ut as ai,v as oi,va as si,vi as ci,vo as li,vr as ui,vt as di,w as fi,wa as pi,wi as mi,wr as hi,wt as gi,x as _i,xa as vi,xi as yi,xo as bi,xr as xi,y as Si,ya as Ci,yi as wi,yo as Ti,yr as Ei,yt as Di,z as Oi,za as ki,zi as Ai,zr as ji,zt as Mi}from"./index-D-rcgs1s.js";import{a as Ni,i as Pi,n as Fi,r as Ii,t as Li}from"./athlete-models-CKjbI8Dv.js";function Ri(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function zi(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Bi={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Q={common:{diffuse:{value:new W(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new L},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new L}},envmap:{envMap:{value:null},envMapRotation:{value:new L},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new L}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new L}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new L},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new L},normalScale:{value:new S(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new L},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new L}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new L}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new L}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new W(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new U},probesMax:{value:new U},probesResolution:{value:new U}},points:{diffuse:{value:new W(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0},uvTransform:{value:new L}},sprite:{diffuse:{value:new W(16777215)},opacity:{value:1},center:{value:new S(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new L},alphaMap:{value:null},alphaMapTransform:{value:new L},alphaTest:{value:0}}},Vi={basic:{uniforms:f([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Bi.meshbasic_vert,fragmentShader:Bi.meshbasic_frag},lambert:{uniforms:f([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new W(0)},envMapIntensity:{value:1}}]),vertexShader:Bi.meshlambert_vert,fragmentShader:Bi.meshlambert_frag},phong:{uniforms:f([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new W(0)},specular:{value:new W(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bi.meshphong_vert,fragmentShader:Bi.meshphong_frag},standard:{uniforms:f([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new W(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bi.meshphysical_vert,fragmentShader:Bi.meshphysical_frag},toon:{uniforms:f([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new W(0)}}]),vertexShader:Bi.meshtoon_vert,fragmentShader:Bi.meshtoon_frag},matcap:{uniforms:f([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Bi.meshmatcap_vert,fragmentShader:Bi.meshmatcap_frag},points:{uniforms:f([Q.points,Q.fog]),vertexShader:Bi.points_vert,fragmentShader:Bi.points_frag},dashed:{uniforms:f([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bi.linedashed_vert,fragmentShader:Bi.linedashed_frag},depth:{uniforms:f([Q.common,Q.displacementmap]),vertexShader:Bi.depth_vert,fragmentShader:Bi.depth_frag},normal:{uniforms:f([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Bi.meshnormal_vert,fragmentShader:Bi.meshnormal_frag},sprite:{uniforms:f([Q.sprite,Q.fog]),vertexShader:Bi.sprite_vert,fragmentShader:Bi.sprite_frag},background:{uniforms:{uvTransform:{value:new L},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bi.background_vert,fragmentShader:Bi.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new L}},vertexShader:Bi.backgroundCube_vert,fragmentShader:Bi.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bi.cube_vert,fragmentShader:Bi.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bi.equirect_vert,fragmentShader:Bi.equirect_frag},distance:{uniforms:f([Q.common,Q.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bi.distance_vert,fragmentShader:Bi.distance_frag},shadow:{uniforms:f([Q.lights,Q.fog,{color:{value:new W(0)},opacity:{value:1}}]),vertexShader:Bi.shadow_vert,fragmentShader:Bi.shadow_frag}};Vi.physical={uniforms:f([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new L},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new L},clearcoatNormalScale:{value:new S(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new L},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new L},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new L},sheen:{value:0},sheenColor:{value:new W(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new L},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new L},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new L},transmissionSamplerSize:{value:new S},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new L},attenuationDistance:{value:0},attenuationColor:{value:new W(0)},specularColor:{value:new W(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new L},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new L},anisotropyVector:{value:new S},anisotropyMap:{value:null},anisotropyMapTransform:{value:new L}}]),vertexShader:Bi.meshphysical_vert,fragmentShader:Bi.meshphysical_frag};var Hi={r:0,b:0,g:0},Ui=new st,Wi=new L;Wi.set(-1,0,0,0,1,0,0,0,1);function Gi(t,n,r,i,a,o){let s=new W(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let t=e.isScene===!0?e.background:null;if(t&&t.isTexture){let r=e.backgroundBlurriness>0;t=n.get(t,r)}return t}function h(e){let n=!1,i=m(e);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=t.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(t.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(n,r){let a=m(r);a&&(a.isCubeTexture||a.mapping===306)?(u===void 0&&(u=new J(new ft(1,1,1),new yr({name:`BackgroundCubeMaterial`,uniforms:je(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=a,u.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ui.makeRotationFromEuler(r.backgroundRotation)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Wi),u.material.toneMapped=e.getTransfer(a.colorSpace)!==In,(d!==a||f!==a.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,d=a,f=a.version,p=t.toneMapping),u.layers.enableAll(),n.unshift(u,u.geometry,u.material,0,0,null)):a&&a.isTexture&&(l===void 0&&(l=new J(new Pn(2,2),new yr({name:`BackgroundMaterial`,uniforms:je(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=a,l.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,l.material.toneMapped=e.getTransfer(a.colorSpace)!==In,a.matrixAutoUpdate===!0&&a.updateMatrix(),l.material.uniforms.uvTransform.value.copy(a.matrix),(d!==a||f!==a.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,d=a,f=a.version,p=t.toneMapping),l.layers.enableAll(),n.unshift(l,l.geometry,l.material,0,0,null))}function _(e,n){e.getRGB(Hi,qe(t)),r.buffers.color.setClear(Hi.r,Hi.g,Hi.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function Ki(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function qi(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Ji(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(I(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&I(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Yi(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Lr,s=new L,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Xi=4,Zi=6,Qi=20,$i=256,ea=new Zr,ta=new W,na=null,ra=0,ia=0,aa=!1,oa=new U,sa=new U,ca=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=oa}=i;na=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ha(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ma(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(na,ra,ia),this._renderer.xr.enabled=aa,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),na=this._renderer.getRenderTarget(),ra=this._renderer.getActiveCubeFace(),ia=this._renderer.getActiveMipmapLevel(),aa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:M,minFilter:M,generateMipmaps:!1,type:v,format:ir,colorSpace:Je,depthBuffer:!1},r=ua(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ua(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=la(r)),this._blurMaterial=pa(r,e,t),this._ggxMaterial=fa(r,e,t)}return r}_compileMaterial(e){let t=new J(new R,e);this._renderer.compile(t,ea)}_sceneToCubeUV(e,t,n,r,i){let a=new dr(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(ta),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new J(new ft,new P({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(ta),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;da(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ha()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ma());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;da(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,ea)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Xi?n-d+Xi:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,da(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,ea),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,da(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,ea)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];da(t,3*l*(r>this._lodMax-Xi?r-this._lodMax+Xi:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,ea)}};function la(e){let t=[],n=[],r=e,i=e-Xi+1+Zi;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?sa.set(1,r,n):e===1?sa.set(-n,1,-r):e===2?sa.set(-n,r,1):e===3?sa.set(-1,r,-n):e===4?sa.set(-n,-1,r):sa.set(n,r,-1),sa.toArray(l,(e*6+t)*3)}}let u=new R;u.setAttribute(`position`,new N(c,3)),u.setAttribute(`outputDirection`,new N(l,3)),n.push(new J(u,null)),r>Xi&&r--}return{lodMeshes:n,sizeLods:t}}function ua(e,t,n){let r=new Vn(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function da(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function fa(e,t,n){return new yr({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:$i,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ga(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function pa(e,t,n){return new yr({name:`SphericalGaussianBlur`,defines:{SAMPLES:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ga(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ma(){return new yr({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:ga(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ha(){return new yr({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function ga(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var _a=class extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Br(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ft(5,5,5),i=new yr({name:`CubemapFromEquirect`,uniforms:je(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new J(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=M),new $r(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function va(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new _a(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ca(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ca(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function ya(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&ot(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ba(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Sn:kn)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function xa(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Sa(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:le(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ca(e,t,n){let r=new WeakMap,i=new Kn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new br(h,p,m,u);g.type=di,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new S(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function wa(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Ta={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Ea(t,n,r,i,a,o){let s=new Vn(n,r,{type:t,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=new R;u.setAttribute(`position`,new Z([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Z([0,2,0,0,2,0],2));let d=new jr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new J(u,d),p=new Zr(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,y=null,b=[],x=!1;this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=s.width,n=s.height;b.length>0&&c===null&&(c=new Vn(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<b.length;e++){let r=b[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(g||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(s),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(t,n){t.toneMapping=_,g=!0;let r=s,i=c;for(let e=0;e<b.length;e++){let a=b[e];a.enabled!==!1&&(a.render(t,i,r,n),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(m!==t.outputColorSpace||h!==t.toneMapping){m=t.outputColorSpace,h=t.toneMapping,d.defines={},e.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let n=Ta[h];n&&(d.defines[n]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,t.setRenderTarget(y),t.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Da=new gn,Oa=new ai(1,1),ka=new br,Aa=new Ut,ja=new Br,Ma=[],Na=[],Pa=new Float32Array(16),Fa=new Float32Array(9),Ia=new Float32Array(4);function La(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ma[i];if(a===void 0&&(a=new Float32Array(i),Ma[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ra(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function za(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ba(e,t){let n=Na[t];n===void 0&&(n=new Int32Array(t),Na[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Va(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ha(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ra(n,t))return;e.uniform2fv(this.addr,t),za(n,t)}}function Ua(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ra(n,t))return;e.uniform3fv(this.addr,t),za(n,t)}}function Wa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ra(n,t))return;e.uniform4fv(this.addr,t),za(n,t)}}function Ga(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ra(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),za(n,t)}else{if(Ra(n,r))return;Ia.set(r),e.uniformMatrix2fv(this.addr,!1,Ia),za(n,r)}}function Ka(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ra(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),za(n,t)}else{if(Ra(n,r))return;Fa.set(r),e.uniformMatrix3fv(this.addr,!1,Fa),za(n,r)}}function qa(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ra(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),za(n,t)}else{if(Ra(n,r))return;Pa.set(r),e.uniformMatrix4fv(this.addr,!1,Pa),za(n,r)}}function Ja(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ya(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ra(n,t))return;e.uniform2iv(this.addr,t),za(n,t)}}function Xa(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ra(n,t))return;e.uniform3iv(this.addr,t),za(n,t)}}function Za(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ra(n,t))return;e.uniform4iv(this.addr,t),za(n,t)}}function Qa(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function $a(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ra(n,t))return;e.uniform2uiv(this.addr,t),za(n,t)}}function eo(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ra(n,t))return;e.uniform3uiv(this.addr,t),za(n,t)}}function to(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ra(n,t))return;e.uniform4uiv(this.addr,t),za(n,t)}}function no(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Oa.compareFunction=n.isReversedDepthBuffer()?518:515,a=Oa):a=Da,n.setTexture2D(t||a,i)}function ro(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Aa,i)}function io(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||ja,i)}function ao(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ka,i)}function oo(e){switch(e){case 5126:return Va;case 35664:return Ha;case 35665:return Ua;case 35666:return Wa;case 35674:return Ga;case 35675:return Ka;case 35676:return qa;case 5124:case 35670:return Ja;case 35667:case 35671:return Ya;case 35668:case 35672:return Xa;case 35669:case 35673:return Za;case 5125:return Qa;case 36294:return $a;case 36295:return eo;case 36296:return to;case 35678:case 36198:case 36298:case 36306:case 35682:return no;case 35679:case 36299:case 36307:return ro;case 35680:case 36300:case 36308:case 36293:return io;case 36289:case 36303:case 36311:case 36292:return ao}}function so(e,t){e.uniform1fv(this.addr,t)}function co(e,t){let n=La(t,this.size,2);e.uniform2fv(this.addr,n)}function lo(e,t){let n=La(t,this.size,3);e.uniform3fv(this.addr,n)}function uo(e,t){let n=La(t,this.size,4);e.uniform4fv(this.addr,n)}function fo(e,t){let n=La(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function po(e,t){let n=La(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function mo(e,t){let n=La(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function ho(e,t){e.uniform1iv(this.addr,t)}function go(e,t){e.uniform2iv(this.addr,t)}function _o(e,t){e.uniform3iv(this.addr,t)}function vo(e,t){e.uniform4iv(this.addr,t)}function yo(e,t){e.uniform1uiv(this.addr,t)}function bo(e,t){e.uniform2uiv(this.addr,t)}function xo(e,t){e.uniform3uiv(this.addr,t)}function So(e,t){e.uniform4uiv(this.addr,t)}function Co(e,t,n){let r=this.cache,i=t.length,a=Ba(n,i);Ra(r,a)||(e.uniform1iv(this.addr,a),za(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Oa:Da;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function wo(e,t,n){let r=this.cache,i=t.length,a=Ba(n,i);Ra(r,a)||(e.uniform1iv(this.addr,a),za(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Aa,a[e])}function To(e,t,n){let r=this.cache,i=t.length,a=Ba(n,i);Ra(r,a)||(e.uniform1iv(this.addr,a),za(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||ja,a[e])}function Eo(e,t,n){let r=this.cache,i=t.length,a=Ba(n,i);Ra(r,a)||(e.uniform1iv(this.addr,a),za(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ka,a[e])}function Do(e){switch(e){case 5126:return so;case 35664:return co;case 35665:return lo;case 35666:return uo;case 35674:return fo;case 35675:return po;case 35676:return mo;case 5124:case 35670:return ho;case 35667:case 35671:return go;case 35668:case 35672:return _o;case 35669:case 35673:return vo;case 5125:return yo;case 36294:return bo;case 36295:return xo;case 36296:return So;case 35678:case 36198:case 36298:case 36306:case 35682:return Co;case 35679:case 36299:case 36307:return wo;case 35680:case 36300:case 36308:case 36293:return To;case 36289:case 36303:case 36311:case 36292:return Eo}}var Oo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=oo(t.type)}},ko=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Do(t.type)}},Ao=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},jo=/(\w+)(\])?(\[|\.)?/g;function Mo(e,t){e.seq.push(t),e.map[t.id]=t}function No(e,t,n){let r=e.name,i=r.length;for(jo.lastIndex=0;;){let a=jo.exec(r),o=jo.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Mo(n,l===void 0?new Oo(s,e,t):new ko(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ao(s),Mo(n,e)),n=e}}}var Po=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);No(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Fo(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Io=37297,Lo=0;function Ro(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var zo=new L;function Bo(t){e._getMatrix(zo,e.workingColorSpace,t);let n=`mat3( ${zo.elements.map(e=>e.toFixed(4))} )`;switch(e.getTransfer(t)){case Mi:return[n,`LinearTransferOETF`];case In:return[n,`sRGBTransferOETF`];default:return I(`WebGLProgram: Unsupported color space: `,t),[n,`LinearTransferOETF`]}}function Vo(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ro(e.getShaderSource(t),r)}return i}function Ho(e,t){let n=Bo(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Uo={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Wo(e,t){let n=Uo[t];return n===void 0?(I(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Go=new U;function Ko(){return e.getLuminanceCoefficients(Go),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Go.x.toFixed(4)}, ${Go.y.toFixed(4)}, ${Go.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function qo(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Xo).join(`
`)}function Jo(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Yo(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Xo(e){return e!==``}function Zo(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qo(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $o=/^[ \t]*#include +<([\w\d./]+)>/gm;function es(e){return e.replace($o,ns)}var ts=new Map;function ns(e,t){let n=Bi[t];if(n===void 0){let e=ts.get(t);if(e!==void 0)n=Bi[e],I(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return es(n)}var rs=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function is(e){return e.replace(rs,as)}function as(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function os(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ss={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function cs(e){return ss[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var ls={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function us(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:ls[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var ds={302:`ENVMAP_MODE_REFRACTION`};function fs(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ds[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ps={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ms(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ps[e.combine]||`ENVMAP_BLENDING_NONE`}function hs(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function gs(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=cs(n),l=us(n),u=fs(n),d=ms(n),f=hs(n),p=qo(n),m=Jo(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Xo).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Xo).join(`
`),_.length>0&&(_+=`
`)):(g=[os(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Xo).join(`
`),_=[os(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Bi.tonemapping_pars_fragment,n.toneMapping===0?``:Wo(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Bi.colorspace_pars_fragment,Ho(`linearToOutputTexel`,n.outputColorSpace),Ko(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Xo).join(`
`)),o=es(o),o=Zo(o,n),o=Qo(o,n),s=es(s),s=Zo(s,n),s=Qo(s,n),o=is(o),s=is(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Fo(i,i.VERTEX_SHADER,y),S=Fo(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Vo(i,x,`vertex`),n=Vo(i,S,`fragment`);le(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):I(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Po(i,h),T=Yo(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Io)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Lo++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var _s=0,vs=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ys(e),t.set(e,n)),n}},ys=class{constructor(e){this.id=_s++,this.code=e,this.usedTimes=0}};function bs(e){return e===1030||e===37490||e===36285}function xs(t,n,r,i,a,o){let s=new Oe,c=new vs,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,d,g,_){let v=d.fog,y=g.geometry,b=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?d.environment:null,x=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,S=n.get(a.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&I(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0;y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3);let O,k,A,ee;if(w){let e=Vi[w];O=e.vertexShader,k=e.fragmentShader}else{O=a.vertexShader,k=a.fragmentShader;let e=c.getVertexShaderStage(a),t=c.getFragmentShaderStage(a);c.update(a,e,t),A=e.id,ee=t.id}let j=t.getRenderTarget(),M=t.state.buffers.depth.getReversed(),N=g.isInstancedMesh===!0,te=g.isBatchedMesh===!0,ne=!!a.map,re=!!a.matcap,ie=!!S,P=!!a.aoMap,F=!!a.lightMap,ae=!!a.bumpMap&&a.wireframe===!1,L=!!a.normalMap,oe=!!a.displacementMap,se=!!a.emissiveMap,ce=!!a.metalnessMap,le=!!a.roughnessMap,ue=a.anisotropy>0,de=a.clearcoat>0,fe=a.dispersion>0,pe=a.retroreflectivity>0,me=a.iridescence>0,R=a.sheen>0,he=a.transmission>0,ge=ue&&!!a.anisotropyMap,_e=de&&!!a.clearcoatMap,ve=de&&!!a.clearcoatNormalMap,ye=de&&!!a.clearcoatRoughnessMap,be=me&&!!a.iridescenceMap,xe=me&&!!a.iridescenceThicknessMap,Se=R&&!!a.sheenColorMap,Ce=R&&!!a.sheenRoughnessMap,we=!!a.specularMap,Te=!!a.specularColorMap,Ee=!!a.specularIntensityMap,De=he&&!!a.transmissionMap,z=he&&!!a.thicknessMap,Oe=!!a.gradientMap,ke=!!a.alphaMap,Ae=a.alphaTest>0,B=!!a.alphaHash,je=!!a.extensions,V=0;a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(V=t.toneMapping);let H={shaderID:w,shaderType:a.type,shaderName:a.name,vertexShader:O,fragmentShader:k,defines:a.defines,customVertexShaderID:A,customFragmentShaderID:ee,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:te,batchingColor:te&&g._colorsTexture!==null,instancing:N,instancingColor:N&&g.instanceColor!==null,instancingMorph:N&&g.morphTexture!==null,outputColorSpace:j===null?t.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:e.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:ne,matcap:re,envMap:ie,envMapMode:ie&&S.mapping,envMapCubeUVHeight:C,aoMap:P,lightMap:F,bumpMap:ae,normalMap:L,displacementMap:oe,emissiveMap:se,normalMapObjectSpace:L&&a.normalMapType===1,normalMapTangentSpace:L&&a.normalMapType===0,packedNormalMap:L&&a.normalMapType===0&&bs(a.normalMap.format),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ge,clearcoat:de,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:R,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:De,thicknessMap:z,gradientMap:Oe,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:ke,alphaTest:Ae,alphaHash:B,combine:a.combine,mapUv:ne&&h(a.map.channel),aoMapUv:P&&h(a.aoMap.channel),lightMapUv:F&&h(a.lightMap.channel),bumpMapUv:ae&&h(a.bumpMap.channel),normalMapUv:L&&h(a.normalMap.channel),displacementMapUv:oe&&h(a.displacementMap.channel),emissiveMapUv:se&&h(a.emissiveMap.channel),metalnessMapUv:ce&&h(a.metalnessMap.channel),roughnessMapUv:le&&h(a.roughnessMap.channel),anisotropyMapUv:ge&&h(a.anisotropyMap.channel),clearcoatMapUv:_e&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:ve&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&h(a.sheenRoughnessMap.channel),specularMapUv:we&&h(a.specularMap.channel),specularColorMapUv:Te&&h(a.specularColorMap.channel),specularIntensityMapUv:Ee&&h(a.specularIntensityMap.channel),transmissionMapUv:De&&h(a.transmissionMap.channel),thicknessMapUv:z&&h(a.thicknessMap.channel),alphaMapUv:ke&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(L||ue),vertexNormals:!!y.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:g.isPoints===!0&&!!y.attributes.uv&&(ne||ke),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||y.attributes.normal===void 0&&L===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:M,skinning:g.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numLightProbeGrids:_.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:t.shadowMap.enabled&&u.length>0,shadowMapType:t.shadowMap.type,toneMapping:V,decodeVideoTexture:ne&&a.map.isVideoTexture===!0&&e.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&a.emissiveMap.isVideoTexture===!0&&e.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:je&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&a.extensions.multiDraw===!0||te)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return H.vertexUv1s=l.has(1),H.vertexUv2s=l.has(2),H.vertexUv3s=l.has(3),l.clear(),H}function _(e){let n=[];if(e.shaderID?n.push(e.shaderID):(n.push(e.customVertexShaderID),n.push(e.customFragmentShaderID)),e.defines!==void 0)for(let t in e.defines)n.push(t),n.push(e.defines[t]);return e.isRawShaderMaterial===!1&&(v(n,e),y(n,e),n.push(t.outputColorSpace)),n.push(e.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=Vi[t];n=ui.clone(e.uniforms)}else n=e.uniforms;return n}function x(e,n){let r=d.get(n);return r===void 0?(r=new gs(t,n,e,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function Ss(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Cs(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function ws(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ts(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Cs),r.length>1&&r.sort(t||ws),i.length>1&&i.sort(t||ws)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Es(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ts,e.set(t,[i])):n>=r.length?(i=new Ts,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ds(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new W};break;case`SpotLight`:n={position:new U,direction:new U,color:new W,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new W,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new W,groundColor:new W};break;case`RectAreaLight`:n={color:new W,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function Os(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new S};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new S};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new S,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ks=0;function As(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function js(e){let t=new Ds,n=Os(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new U);let i=new U,a=new st,o=new st;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(As);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ks++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ms(e){let t=new js(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Ns(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ms(e),t.set(n,[a])):r>=i.length?(a=new Ms(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ps=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fs=`uniform sampler2D shadow_pass;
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
}`,Is=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Ls=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Rs=new st,zs=new U,Bs=new U;function Vs(e,t,n){let r=new Jt,i=new S,a=new S,o=new Kn,s=new ye,c=new Nr,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new yr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new S},radius:{value:4}},vertexShader:Ps,fragmentShader:Fs}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new R;m.setAttribute(`position`,new N(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new J(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(I(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){I(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){I(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Vn(i.x,i.y,{format:re,type:v,minFilter:M,magFilter:M,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ai(i.x,i.y,di),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=$t,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Mt,d.map.depthTexture.magFilter=Mt}else l.isPointLight?(d.map=new _a(i.x),d.map.depthTexture=new pr(i.x,_)):(d.map=new Vn(i.x,i.y),d.map.depthTexture=new ai(i.x,i.y,_)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=$t,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=M,d.map.depthTexture.magFilter=M):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=Mt,d.map.depthTexture.magFilter=Mt);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),zs.setFromMatrixPosition(l.matrixWorld),e.position.copy(zs),Bs.copy(e.position),Bs.add(Is[t]),e.up.copy(Ls[t]),e.lookAt(Bs),e.updateMatrixWorld(),n.makeTranslation(-zs.x,-zs.y,-zs.z),Rs.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Rs,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),C(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Vn(i.x,i.y,{format:re,type:v}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)C(c[e],i,a,o,s)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Hs(e,t){function n(){let t=!1,n=new Kn,r=null,i=new Kn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):se(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=At[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):se(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,te=e.getParameter(e.VERSION);te.indexOf(`WebGL`)===-1?te.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(te)[1]),M=N>=1);let ne=null,re={},ie=e.getParameter(e.SCISSOR_BOX),P=e.getParameter(e.VIEWPORT),F=new Kn().fromArray(ie),ae=new Kn().fromArray(P);function I(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let L={};L[e.TEXTURE_2D]=I(e.TEXTURE_2D,e.TEXTURE_2D,1),L[e.TEXTURE_CUBE_MAP]=I(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),L[e.TEXTURE_2D_ARRAY]=I(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),L[e.TEXTURE_3D]=I(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),oe(e.DEPTH_TEST),o.setFunc(3),he(!1),ge(1),oe(e.CULL_FACE),me(0);function oe(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function se(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ce(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ue(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function de(t){return h!==t&&(e.useProgram(t),h=t,!0)}let fe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};fe[103]=e.MIN,fe[104]=e.MAX;let pe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function me(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(se(e.BLEND),g=!1);else if(g===!1&&(oe(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:le(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:le(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:le(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:le(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(fe[n],fe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(pe[r],pe[i],pe[o],pe[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function R(t,n){t.side===2?se(e.CULL_FACE):oe(e.CULL_FACE);let r=t.side===1;n&&(r=!r),he(r),t.blending===1&&t.transparent===!1?me(0):me(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):se(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ge(t){t===0?se(e.CULL_FACE):(oe(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function _e(t){t!==k&&(M&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(oe(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):se(e.POLYGON_OFFSET_FILL)}function ye(t){t?oe(e.SCISSOR_TEST):se(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+j-1),ne!==t&&(e.activeTexture(t),ne=t)}function xe(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+j-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||L[t]),i.type=t,i.texture=n)}function Se(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ce(){try{e.compressedTexImage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function De(){try{e.compressedTexSubImage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Oe(){try{e.texStorage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function ke(){try{e.texStorage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function Ae(){try{e.texImage2D(...arguments)}catch(e){le(`WebGLState:`,e)}}function B(){try{e.texImage3D(...arguments)}catch(e){le(`WebGLState:`,e)}}function je(t){return d[t]===void 0?e.getParameter(t):d[t]}function V(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function H(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function Me(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function U(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new W(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,F.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:oe,disable:se,bindFramebuffer:ce,drawBuffers:ue,useProgram:de,setBlending:me,setMaterial:R,setFlipSided:he,setCullFace:ge,setLineWidth:_e,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:Se,compressedTexImage2D:Ce,compressedTexImage3D:we,texImage2D:Ae,texImage3D:B,pixelStorei:V,getParameter:je,updateUBOMapping:Ne,uniformBlockBinding:U,texStorage2D:Oe,texStorage3D:ke,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:De,compressedTexSubImage3D:z,scissor:H,viewport:Me,reset:Pe}}function Us(t,n,r,a,o,s,c){let l=n.has(`WEBGL_multisampled_render_to_texture`)?n.get(`WEBGL_multisampled_render_to_texture`):null,u=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),d=new S,f=new WeakMap,p=new Set,m,h=new WeakMap,g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):j(`canvas`)}function v(e,t,n){let r=1,i=B(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=_(n,a));let o=t?_(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),I(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&I(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(e){t.generateMipmap(e)}function x(e){return e.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?t.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function C(r,i,a,o,s,c=!1){if(r!==null){if(t[r]!==void 0)return t[r];I(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+r+`'`)}let l;o&&(l=n.get(`EXT_texture_norm16`),l||I(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=i;if(i===t.RED&&(a===t.FLOAT&&(u=t.R32F),a===t.HALF_FLOAT&&(u=t.R16F),a===t.UNSIGNED_BYTE&&(u=t.R8),a===t.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===t.SHORT&&l&&(u=l.R16_SNORM_EXT)),i===t.RED_INTEGER&&(a===t.UNSIGNED_BYTE&&(u=t.R8UI),a===t.UNSIGNED_SHORT&&(u=t.R16UI),a===t.UNSIGNED_INT&&(u=t.R32UI),a===t.BYTE&&(u=t.R8I),a===t.SHORT&&(u=t.R16I),a===t.INT&&(u=t.R32I)),i===t.RG&&(a===t.FLOAT&&(u=t.RG32F),a===t.HALF_FLOAT&&(u=t.RG16F),a===t.UNSIGNED_BYTE&&(u=t.RG8),a===t.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===t.SHORT&&l&&(u=l.RG16_SNORM_EXT)),i===t.RG_INTEGER&&(a===t.UNSIGNED_BYTE&&(u=t.RG8UI),a===t.UNSIGNED_SHORT&&(u=t.RG16UI),a===t.UNSIGNED_INT&&(u=t.RG32UI),a===t.BYTE&&(u=t.RG8I),a===t.SHORT&&(u=t.RG16I),a===t.INT&&(u=t.RG32I)),i===t.RGB_INTEGER&&(a===t.UNSIGNED_BYTE&&(u=t.RGB8UI),a===t.UNSIGNED_SHORT&&(u=t.RGB16UI),a===t.UNSIGNED_INT&&(u=t.RGB32UI),a===t.BYTE&&(u=t.RGB8I),a===t.SHORT&&(u=t.RGB16I),a===t.INT&&(u=t.RGB32I)),i===t.RGBA_INTEGER&&(a===t.UNSIGNED_BYTE&&(u=t.RGBA8UI),a===t.UNSIGNED_SHORT&&(u=t.RGBA16UI),a===t.UNSIGNED_INT&&(u=t.RGBA32UI),a===t.BYTE&&(u=t.RGBA8I),a===t.SHORT&&(u=t.RGBA16I),a===t.INT&&(u=t.RGBA32I)),i===t.RGB&&(a===t.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===t.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===t.UNSIGNED_INT_5_9_9_9_REV&&(u=t.RGB9_E5),a===t.UNSIGNED_INT_10F_11F_11F_REV&&(u=t.R11F_G11F_B10F)),i===t.RGBA){let n=c?Mi:e.getTransfer(s);a===t.FLOAT&&(u=t.RGBA32F),a===t.HALF_FLOAT&&(u=t.RGBA16F),a===t.UNSIGNED_BYTE&&(u=n===`srgb`?t.SRGB8_ALPHA8:t.RGBA8),a===t.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===t.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===t.UNSIGNED_SHORT_4_4_4_4&&(u=t.RGBA4),a===t.UNSIGNED_SHORT_5_5_5_1&&(u=t.RGB5_A1)}return(u===t.R16F||u===t.R32F||u===t.RG16F||u===t.RG32F||u===t.RGBA16F||u===t.RGBA32F)&&n.get(`EXT_color_buffer_float`),u}function w(e,n){let r;return e?n===null||n===1014||n===1020?r=t.DEPTH24_STENCIL8:n===1015?r=t.DEPTH32F_STENCIL8:n===1012&&(r=t.DEPTH24_STENCIL8,I(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=t.DEPTH_COMPONENT24:n===1015?r=t.DEPTH_COMPONENT32F:n===1012&&(r=t.DEPTH_COMPONENT16),r}function T(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=e.target;t.removeEventListener(`dispose`,E),O(t),t.isVideoTexture&&f.delete(t),t.isHTMLTexture&&p.delete(t)}function D(e){let t=e.target;t.removeEventListener(`dispose`,D),A(t)}function O(e){let t=a.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=h.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&k(e),Object.keys(r).length===0&&h.delete(n)}a.remove(e)}function k(e){let n=a.get(e);t.deleteTexture(n.__webglTexture);let r=e.source,i=h.get(r);delete i[n.__cacheKey],c.memory.textures--}function A(e){let n=a.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),a.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(n.__webglFramebuffer[e]))for(let r=0;r<n.__webglFramebuffer[e].length;r++)t.deleteFramebuffer(n.__webglFramebuffer[e][r]);else t.deleteFramebuffer(n.__webglFramebuffer[e]);n.__webglDepthbuffer&&t.deleteRenderbuffer(n.__webglDepthbuffer[e])}else{if(Array.isArray(n.__webglFramebuffer))for(let e=0;e<n.__webglFramebuffer.length;e++)t.deleteFramebuffer(n.__webglFramebuffer[e]);else t.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&t.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&t.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let e=0;e<n.__webglColorRenderbuffer.length;e++)n.__webglColorRenderbuffer[e]&&t.deleteRenderbuffer(n.__webglColorRenderbuffer[e]);n.__webglDepthRenderbuffer&&t.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,n=r.length;e<n;e++){let n=a.get(r[e]);n.__webglTexture&&(t.deleteTexture(n.__webglTexture),c.memory.textures--),a.remove(r[e])}a.remove(e)}let ee=0;function N(){ee=0}function te(){return ee}function ne(e){ee=e}function re(){let e=ee;return e>=o.maxTextures&&I(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+o.maxTextures),ee+=1,e}function ie(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function P(e,n){let i=a.get(e);if(e.isVideoTexture&&ke(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&i.__version!==e.version){let t=e.image;if(t===null)I(`WebGLRenderer: Texture marked for update but no image data found.`);else if(t.complete===!1)I(`WebGLRenderer: Texture marked for update but image is incomplete`);else{R(i,e,n);return}}else e.isExternalTexture&&(i.__webglTexture=e.sourceTexture?e.sourceTexture:null);r.bindTexture(t.TEXTURE_2D,i.__webglTexture,t.TEXTURE0+n)}function F(e,n){let i=a.get(e);e.isRenderTargetTexture===!1&&e.version>0&&i.__version!==e.version?R(i,e,n):(e.isExternalTexture&&(i.__webglTexture=e.sourceTexture?e.sourceTexture:null),r.bindTexture(t.TEXTURE_2D_ARRAY,i.__webglTexture,t.TEXTURE0+n))}function ae(e,n){let i=a.get(e);e.isRenderTargetTexture===!1&&e.version>0&&i.__version!==e.version?R(i,e,n):r.bindTexture(t.TEXTURE_3D,i.__webglTexture,t.TEXTURE0+n)}function L(e,n){let i=a.get(e);e.isCubeDepthTexture!==!0&&e.version>0&&i.__version!==e.version?he(i,e,n):r.bindTexture(t.TEXTURE_CUBE_MAP,i.__webglTexture,t.TEXTURE0+n)}let oe={[yt]:t.REPEAT,[Dt]:t.CLAMP_TO_EDGE,[xt]:t.MIRRORED_REPEAT},se={[Mt]:t.NEAREST,[i]:t.NEAREST_MIPMAP_NEAREST,[Ue]:t.NEAREST_MIPMAP_LINEAR,[M]:t.LINEAR,[we]:t.LINEAR_MIPMAP_NEAREST,[ue]:t.LINEAR_MIPMAP_LINEAR},ce={512:t.NEVER,519:t.ALWAYS,513:t.LESS,515:t.LEQUAL,514:t.EQUAL,518:t.GEQUAL,516:t.GREATER,517:t.NOTEQUAL};function de(e,r){if(r.type===1015&&n.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&I(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),t.texParameteri(e,t.TEXTURE_WRAP_S,oe[r.wrapS]),t.texParameteri(e,t.TEXTURE_WRAP_T,oe[r.wrapT]),(e===t.TEXTURE_3D||e===t.TEXTURE_2D_ARRAY)&&t.texParameteri(e,t.TEXTURE_WRAP_R,oe[r.wrapR]),t.texParameteri(e,t.TEXTURE_MAG_FILTER,se[r.magFilter]),t.texParameteri(e,t.TEXTURE_MIN_FILTER,se[r.minFilter]),r.compareFunction&&(t.texParameteri(e,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(e,t.TEXTURE_COMPARE_FUNC,ce[r.compareFunction])),n.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&n.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||a.get(r).__currentAnisotropy){let i=n.get(`EXT_texture_filter_anisotropic`);t.texParameterf(e,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,o.getMaxAnisotropy())),a.get(r).__currentAnisotropy=r.anisotropy}}}function fe(e,n){let r=!1;e.__webglInit===void 0&&(e.__webglInit=!0,n.addEventListener(`dispose`,E));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let o=ie(n);if(o!==e.__cacheKey){a[o]===void 0&&(a[o]={texture:t.createTexture(),usedTimes:0},c.memory.textures++,r=!0),a[o].usedTimes++;let i=a[e.__cacheKey];i!==void 0&&(a[e.__cacheKey].usedTimes--,i.usedTimes===0&&k(n)),e.__cacheKey=o,e.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(e,n,i,a){let o=e.updateRanges;if(o.length===0)r.texSubImage2D(t.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=pe(r.start,n.width,4),c=pe(t.start,n.width,4);r.start<=i+1&&a===c&&pe(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(t.UNPACK_ROW_LENGTH),l=r.getParameter(t.UNPACK_SKIP_PIXELS),u=r.getParameter(t.UNPACK_SKIP_ROWS);r.pixelStorei(t.UNPACK_ROW_LENGTH,n.width);for(let e=0,s=o.length;e<s;e++){let s=o[e],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(t.UNPACK_SKIP_PIXELS,u),r.pixelStorei(t.UNPACK_SKIP_ROWS,d),r.texSubImage2D(t.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}e.clearUpdateRanges(),r.pixelStorei(t.UNPACK_ROW_LENGTH,c),r.pixelStorei(t.UNPACK_SKIP_PIXELS,l),r.pixelStorei(t.UNPACK_SKIP_ROWS,u)}}function R(n,i,c){let l=t.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(l=t.TEXTURE_2D_ARRAY),i.isData3DTexture&&(l=t.TEXTURE_3D);let u=fe(n,i),d=i.source;r.bindTexture(l,n.__webglTexture,t.TEXTURE0+c);let f=a.get(d);if(d.version!==f.__version||u===!0){if(r.activeTexture(t.TEXTURE0+c),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let n=e.getPrimaries(e.workingColorSpace),a=i.colorSpace===``?null:e.getPrimaries(i.colorSpace),o=i.colorSpace===``||n===a?t.NONE:t.BROWSER_DEFAULT_WEBGL;r.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,i.flipY),r.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),r.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,o)}r.pixelStorei(t.UNPACK_ALIGNMENT,i.unpackAlignment);let n=v(i.image,!1,o.maxTextureSize);n=Ae(i,n);let a=s.convert(i.format,i.colorSpace),m=s.convert(i.type),h=C(i.internalFormat,a,m,i.normalized,i.colorSpace,i.isVideoTexture);de(l,i);let g,_=i.mipmaps,x=i.isVideoTexture!==!0,S=f.__version===void 0||u===!0,E=d.dataReady,D=T(i,n);if(i.isDepthTexture)h=w(i.format===er,i.type),S&&(x?r.texStorage2D(t.TEXTURE_2D,1,h,n.width,n.height):r.texImage2D(t.TEXTURE_2D,0,h,n.width,n.height,0,a,m,null));else if(i.isDataTexture){if(_.length>0){x&&S&&r.texStorage2D(t.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let e=0,n=_.length;e<n;e++)g=_[e],x?E&&r.texSubImage2D(t.TEXTURE_2D,e,0,0,g.width,g.height,a,m,g.data):r.texImage2D(t.TEXTURE_2D,e,h,g.width,g.height,0,a,m,g.data);i.generateMipmaps=!1}else x?(S&&r.texStorage2D(t.TEXTURE_2D,D,h,n.width,n.height),E&&me(i,n,a,m)):r.texImage2D(t.TEXTURE_2D,0,h,n.width,n.height,0,a,m,n.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){x&&S&&r.texStorage3D(t.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,n.depth);for(let e=0,o=_.length;e<o;e++)if(g=_[e],i.format!==1023){if(a!==null){if(x){if(E){if(i.layerUpdates.size>0){let n=Ce(g.width,g.height,i.format,i.type);for(let o of i.layerUpdates){let i=g.data.subarray(o*n/g.data.BYTES_PER_ELEMENT,(o+1)*n/g.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,o,g.width,g.height,1,a,i)}}else r.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,g.width,g.height,n.depth,a,g.data)}}else r.compressedTexImage3D(t.TEXTURE_2D_ARRAY,e,h,g.width,g.height,n.depth,0,g.data,0,0)}else I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&r.texSubImage3D(t.TEXTURE_2D_ARRAY,e,0,0,0,g.width,g.height,n.depth,a,m,g.data):r.texImage3D(t.TEXTURE_2D_ARRAY,e,h,g.width,g.height,n.depth,0,a,m,g.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{x&&S&&r.texStorage2D(t.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let e=0,n=_.length;e<n;e++)g=_[e],i.format===1023?x?E&&r.texSubImage2D(t.TEXTURE_2D,e,0,0,g.width,g.height,a,m,g.data):r.texImage2D(t.TEXTURE_2D,e,h,g.width,g.height,0,a,m,g.data):a===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&r.compressedTexSubImage2D(t.TEXTURE_2D,e,0,0,g.width,g.height,a,g.data):r.compressedTexImage2D(t.TEXTURE_2D,e,h,g.width,g.height,0,g.data)}}else if(i.isDataArrayTexture){if(x){if(S&&r.texStorage3D(t.TEXTURE_2D_ARRAY,D,h,n.width,n.height,n.depth),E){if(i.layerUpdates.size>0){let e=Ce(n.width,n.height,i.format,i.type);for(let o of i.layerUpdates){let i=n.data.subarray(o*e/n.data.BYTES_PER_ELEMENT,(o+1)*e/n.data.BYTES_PER_ELEMENT);r.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,o,n.width,n.height,1,a,m,i)}i.clearLayerUpdates()}else r.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,n.width,n.height,n.depth,a,m,n.data)}}else r.texImage3D(t.TEXTURE_2D_ARRAY,0,h,n.width,n.height,n.depth,0,a,m,n.data)}else if(i.isData3DTexture)x?(S&&r.texStorage3D(t.TEXTURE_3D,D,h,n.width,n.height,n.depth),E&&r.texSubImage3D(t.TEXTURE_3D,0,0,0,0,n.width,n.height,n.depth,a,m,n.data)):r.texImage3D(t.TEXTURE_3D,0,h,n.width,n.height,n.depth,0,a,m,n.data);else if(i.isFramebufferTexture){if(S){if(x)r.texStorage2D(t.TEXTURE_2D,D,h,n.width,n.height);else{let e=n.width,i=n.height;for(let n=0;n<D;n++)r.texImage2D(t.TEXTURE_2D,n,h,e,i,0,a,m,null),e>>=1,i>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in t){let e=t.canvas;if(e.hasAttribute(`layoutsubtree`)||e.setAttribute(`layoutsubtree`,`true`),n.parentNode!==e){e.appendChild(n),p.add(i),e.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},e.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,n);else{let e=t.RGBA,r=t.RGBA,i=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,e,r,i,n)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&S){let e=B(_[0]);r.texStorage2D(t.TEXTURE_2D,D,h,e.width,e.height)}for(let e=0,n=_.length;e<n;e++)g=_[e],x?E&&r.texSubImage2D(t.TEXTURE_2D,e,0,0,a,m,g):r.texImage2D(t.TEXTURE_2D,e,h,a,m,g);i.generateMipmaps=!1}else if(x){if(S){let e=B(n);r.texStorage2D(t.TEXTURE_2D,D,h,e.width,e.height)}E&&r.texSubImage2D(t.TEXTURE_2D,0,0,0,a,m,n)}else r.texImage2D(t.TEXTURE_2D,0,h,a,m,n);y(i)&&b(l),f.__version=d.version,i.onUpdate&&i.onUpdate(i)}n.__version=i.version}function he(n,i,c){if(i.image.length!==6)return;let l=fe(n,i),u=i.source;r.bindTexture(t.TEXTURE_CUBE_MAP,n.__webglTexture,t.TEXTURE0+c);let d=a.get(u);if(u.version!==d.__version||l===!0){r.activeTexture(t.TEXTURE0+c);let n=e.getPrimaries(e.workingColorSpace),a=i.colorSpace===``?null:e.getPrimaries(i.colorSpace),f=i.colorSpace===``||n===a?t.NONE:t.BROWSER_DEFAULT_WEBGL;r.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,i.flipY),r.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),r.pixelStorei(t.UNPACK_ALIGNMENT,i.unpackAlignment),r.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=i.isCompressedTexture||i.image[0].isCompressedTexture,m=i.image[0]&&i.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=v(i.image[e],!0,o.maxCubemapSize):h[e]=m?i.image[e].image:i.image[e],h[e]=Ae(i,h[e]);let g=h[0],_=s.convert(i.format,i.colorSpace),x=s.convert(i.type),S=C(i.internalFormat,_,x,i.normalized,i.colorSpace),w=i.isVideoTexture!==!0,E=d.__version===void 0||l===!0,D=u.dataReady,O=T(i,g);de(t.TEXTURE_CUBE_MAP,i);let k;if(p){w&&E&&r.texStorage2D(t.TEXTURE_CUBE_MAP,O,S,g.width,g.height);for(let e=0;e<6;e++){k=h[e].mipmaps;for(let n=0;n<k.length;n++){let a=k[n];i.format===1023?w?D&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,a.width,a.height,_,x,a.data):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,S,a.width,a.height,0,_,x,a.data):_===null?I(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?D&&r.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,a.width,a.height,_,a.data):r.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,S,a.width,a.height,0,a.data)}}}else{if(k=i.mipmaps,w&&E){k.length>0&&O++;let e=B(h[0]);r.texStorage2D(t.TEXTURE_CUBE_MAP,O,S,e.width,e.height)}for(let e=0;e<6;e++)if(m){w?D&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,h[e].width,h[e].height,_,x,h[e].data):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,S,h[e].width,h[e].height,0,_,x,h[e].data);for(let n=0;n<k.length;n++){let i=k[n].image[e].image;w?D&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n+1,0,0,i.width,i.height,_,x,i.data):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n+1,S,i.width,i.height,0,_,x,i.data)}}else{w?D&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,_,x,h[e]):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,S,_,x,h[e]);for(let n=0;n<k.length;n++){let i=k[n];w?D&&r.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n+1,0,0,_,x,i.image[e]):r.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+e,n+1,S,_,x,i.image[e])}}}y(i)&&b(t.TEXTURE_CUBE_MAP),d.__version=u.version,i.onUpdate&&i.onUpdate(i)}n.__version=i.version}function ge(e,n,i,o,c,u){let d=s.convert(i.format,i.colorSpace),f=s.convert(i.type),p=C(i.internalFormat,d,f,i.normalized,i.colorSpace),m=a.get(n),h=a.get(i);if(h.__renderTarget=n,!m.__hasExternalTextures){let e=Math.max(1,n.width>>u),i=Math.max(1,n.height>>u);c===t.TEXTURE_3D||c===t.TEXTURE_2D_ARRAY?r.texImage3D(c,u,p,e,i,n.depth,0,d,f,null):r.texImage2D(c,u,p,e,i,0,d,f,null)}r.bindFramebuffer(t.FRAMEBUFFER,e),Oe(n)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,o,c,h.__webglTexture,0,z(n)):(c===t.TEXTURE_2D||c>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&c<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,o,c,h.__webglTexture,u),r.bindFramebuffer(t.FRAMEBUFFER,null)}function _e(e,n,r){if(t.bindRenderbuffer(t.RENDERBUFFER,e),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),s=n.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Oe(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,z(n),o,n.width,n.height):r?t.renderbufferStorageMultisample(t.RENDERBUFFER,z(n),o,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,o,n.width,n.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,s,t.RENDERBUFFER,e)}else{let e=n.textures;for(let i=0;i<e.length;i++){let a=e[i],o=s.convert(a.format,a.colorSpace),c=s.convert(a.type),u=C(a.internalFormat,o,c,a.normalized,a.colorSpace);Oe(n)?l.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,z(n),u,n.width,n.height):r?t.renderbufferStorageMultisample(t.RENDERBUFFER,z(n),u,n.width,n.height):t.renderbufferStorage(t.RENDERBUFFER,u,n.width,n.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function ve(e,n,i){let o=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(t.FRAMEBUFFER,e),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=a.get(n.depthTexture);if(c.__renderTarget=n,c.__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),o){if(c.__webglInit===void 0&&(c.__webglInit=!0,n.depthTexture.addEventListener(`dispose`,E)),c.__webglTexture===void 0){c.__webglTexture=t.createTexture(),r.bindTexture(t.TEXTURE_CUBE_MAP,c.__webglTexture),de(t.TEXTURE_CUBE_MAP,n.depthTexture);let e=s.convert(n.depthTexture.format),i=s.convert(n.depthTexture.type),a;n.depthTexture.format===1026?a=t.DEPTH_COMPONENT24:n.depthTexture.format===1027&&(a=t.DEPTH24_STENCIL8);for(let r=0;r<6;r++)t.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+r,0,a,n.width,n.height,0,e,i,null)}}else P(n.depthTexture,0);let u=c.__webglTexture,d=z(n),f=o?t.TEXTURE_CUBE_MAP_POSITIVE_X+i:t.TEXTURE_2D,p=n.depthTexture.format===1027?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Oe(n)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,p,f,u,0,d):t.framebufferTexture2D(t.FRAMEBUFFER,p,f,u,0);else if(n.depthTexture.format===1027)Oe(n)?l.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,p,f,u,0,d):t.framebufferTexture2D(t.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ye(e){let n=a.get(e),i=e.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==e.depthTexture){let t=e.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),t){let e=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,t.removeEventListener(`dispose`,e)};t.addEventListener(`dispose`,e),n.__depthDisposeCallback=e}n.__boundDepthTexture=t}if(e.depthTexture&&!n.__autoAllocateDepthBuffer){if(i)for(let t=0;t<6;t++)ve(n.__webglFramebuffer[t],e,t);else{let t=e.texture.mipmaps;t&&t.length>0?ve(n.__webglFramebuffer[0],e,0):ve(n.__webglFramebuffer,e,0)}}else if(i){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(t.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=t.createRenderbuffer(),_e(n.__webglDepthbuffer[i],e,!1);else{let r=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];t.bindRenderbuffer(t.RENDERBUFFER,a),t.framebufferRenderbuffer(t.FRAMEBUFFER,r,t.RENDERBUFFER,a)}}else{let i=e.texture.mipmaps;if(i&&i.length>0?r.bindFramebuffer(t.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(t.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=t.createRenderbuffer(),_e(n.__webglDepthbuffer,e,!1);else{let r=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,i),t.framebufferRenderbuffer(t.FRAMEBUFFER,r,t.RENDERBUFFER,i)}}r.bindFramebuffer(t.FRAMEBUFFER,null)}function be(e,n,r){let i=a.get(e);n!==void 0&&ge(i.__webglFramebuffer,e,e.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),r!==void 0&&ye(e)}function xe(e){let n=e.texture,i=a.get(e),o=a.get(n);e.addEventListener(`dispose`,D);let l=e.textures,u=e.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(o.__webglTexture===void 0&&(o.__webglTexture=t.createTexture()),o.__version=n.version,c.memory.textures++),u){i.__webglFramebuffer=[];for(let e=0;e<6;e++)if(n.mipmaps&&n.mipmaps.length>0){i.__webglFramebuffer[e]=[];for(let r=0;r<n.mipmaps.length;r++)i.__webglFramebuffer[e][r]=t.createFramebuffer()}else i.__webglFramebuffer[e]=t.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){i.__webglFramebuffer=[];for(let e=0;e<n.mipmaps.length;e++)i.__webglFramebuffer[e]=t.createFramebuffer()}else i.__webglFramebuffer=t.createFramebuffer();if(d)for(let e=0,n=l.length;e<n;e++){let n=a.get(l[e]);n.__webglTexture===void 0&&(n.__webglTexture=t.createTexture(),c.memory.textures++)}if(e.samples>0&&Oe(e)===!1){i.__webglMultisampledFramebuffer=t.createFramebuffer(),i.__webglColorRenderbuffer=[],r.bindFramebuffer(t.FRAMEBUFFER,i.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];i.__webglColorRenderbuffer[n]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,i.__webglColorRenderbuffer[n]);let a=s.convert(r.format,r.colorSpace),o=s.convert(r.type),c=C(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),u=z(e);t.renderbufferStorageMultisample(t.RENDERBUFFER,u,c,e.width,e.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+n,t.RENDERBUFFER,i.__webglColorRenderbuffer[n])}t.bindRenderbuffer(t.RENDERBUFFER,null),e.depthBuffer&&(i.__webglDepthRenderbuffer=t.createRenderbuffer(),_e(i.__webglDepthRenderbuffer,e,!0)),r.bindFramebuffer(t.FRAMEBUFFER,null)}}if(u){r.bindTexture(t.TEXTURE_CUBE_MAP,o.__webglTexture),de(t.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)ge(i.__webglFramebuffer[r][a],e,n,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+r,a);else ge(i.__webglFramebuffer[r],e,n,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);y(n)&&b(t.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=a.get(o),c=t.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(c=e.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),r.bindTexture(c,s.__webglTexture),de(c,o),ge(i.__webglFramebuffer,e,o,t.COLOR_ATTACHMENT0+n,c,0),y(o)&&b(c)}r.unbindTexture()}else{let a=t.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(a=e.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),r.bindTexture(a,o.__webglTexture),de(a,n),n.mipmaps&&n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)ge(i.__webglFramebuffer[r],e,n,t.COLOR_ATTACHMENT0,a,r);else ge(i.__webglFramebuffer,e,n,t.COLOR_ATTACHMENT0,a,0);y(n)&&b(a),r.unbindTexture()}e.depthBuffer&&ye(e)}function Se(e){let t=e.textures;for(let n=0,i=t.length;n<i;n++){let i=t[n];if(y(i)){let t=x(e),n=a.get(i).__webglTexture;r.bindTexture(t,n),b(t),r.unbindTexture()}}}let Te=[],Ee=[];function De(e){if(e.samples>0){if(Oe(e)===!1){let n=e.textures,i=e.width,o=e.height,s=t.COLOR_BUFFER_BIT,c=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,l=a.get(e),d=n.length>1;if(d)for(let e=0;e<n.length;e++)r.bindFramebuffer(t.FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,null),r.bindFramebuffer(t.FRAMEBUFFER,l.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,null,0);r.bindFramebuffer(t.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer);let f=e.texture.mipmaps;f&&f.length>0?r.bindFramebuffer(t.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):r.bindFramebuffer(t.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let r=0;r<n.length;r++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(s|=t.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(s|=t.STENCIL_BUFFER_BIT)),d){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,l.__webglColorRenderbuffer[r]);let e=a.get(n[r]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,e,0)}t.blitFramebuffer(0,0,i,o,0,0,i,o,s,t.NEAREST),u===!0&&(Te.length=0,Ee.length=0,Te.push(t.COLOR_ATTACHMENT0+r),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&(Te.push(c),Ee.push(c),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,Ee)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Te))}if(r.bindFramebuffer(t.READ_FRAMEBUFFER,null),r.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),d)for(let e=0;e<n.length;e++){r.bindFramebuffer(t.FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.RENDERBUFFER,l.__webglColorRenderbuffer[e]);let i=a.get(n[e]).__webglTexture;r.bindFramebuffer(t.FRAMEBUFFER,l.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+e,t.TEXTURE_2D,i,0)}r.bindFramebuffer(t.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&u){let n=e.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[n])}}}function z(e){return Math.min(o.maxSamples,e.samples)}function Oe(e){let t=a.get(e);return e.samples>0&&n.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ke(e){let t=c.render.frame;f.get(e)!==t&&(f.set(e,t),e.update())}function Ae(t,n){let r=t.colorSpace,i=t.format,a=t.type;return t.isCompressedTexture===!0||t.isVideoTexture===!0||r!==`srgb-linear`&&r!==``&&(e.getTransfer(r)===`srgb`?(i!==1023||a!==1009)&&I(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):le(`WebGLTextures: Unsupported texture color space:`,r)),n}function B(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(d.width=e.naturalWidth||e.width,d.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(d.width=e.displayWidth,d.height=e.displayHeight):(d.width=e.width,d.height=e.height),d}this.allocateTextureUnit=re,this.resetTextureUnits=N,this.getTextureUnits=te,this.setTextureUnits=ne,this.setTexture2D=P,this.setTexture2DArray=F,this.setTexture3D=ae,this.setTextureCube=L,this.rebindTextures=be,this.setupRenderTarget=xe,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Oe,this.isReversedDepthBuffer=function(){return r.buffers.depth.getReversed()}}function Ws(t,n){function r(r,i=``){let a,o=e.getTransfer(i);if(r===1009)return t.UNSIGNED_BYTE;if(r===1017)return t.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return t.UNSIGNED_SHORT_5_5_5_1;if(r===35902)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===35899)return t.UNSIGNED_INT_10F_11F_11F_REV;if(r===1010)return t.BYTE;if(r===1011)return t.SHORT;if(r===1012)return t.UNSIGNED_SHORT;if(r===1013)return t.INT;if(r===1014)return t.UNSIGNED_INT;if(r===1015)return t.FLOAT;if(r===1016)return t.HALF_FLOAT;if(r===1021)return t.ALPHA;if(r===1022)return t.RGB;if(r===1023)return t.RGBA;if(r===1026)return t.DEPTH_COMPONENT;if(r===1027)return t.DEPTH_STENCIL;if(r===1028)return t.RED;if(r===1029)return t.RED_INTEGER;if(r===1030)return t.RG;if(r===1031)return t.RG_INTEGER;if(r===1033)return t.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779){if(o===`srgb`){if(a=n.get(`WEBGL_compressed_texture_s3tc_srgb`),a!==null){if(r===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(a=n.get(`WEBGL_compressed_texture_s3tc`),a!==null){if(r===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(r===35840||r===35841||r===35842||r===35843){if(a=n.get(`WEBGL_compressed_texture_pvrtc`),a!==null){if(r===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(r===36196||r===37492||r===37496||r===37488||r===37489||r===37490||r===37491){if(a=n.get(`WEBGL_compressed_texture_etc`),a!==null){if(r===36196||r===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===37488)return a.COMPRESSED_R11_EAC;if(r===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(r===37490)return a.COMPRESSED_RG11_EAC;if(r===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null}if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821){if(a=n.get(`WEBGL_compressed_texture_astc`),a!==null){if(r===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(r===36492||r===36494||r===36495){if(a=n.get(`EXT_texture_compression_bptc`),a!==null){if(r===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(r===36283||r===36284||r===36285||r===36286){if(a=n.get(`EXT_texture_compression_rgtc`),a!==null){if(r===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return r===1020?t.UNSIGNED_INT_24_8:t[r]===void 0?null:t[r]}return{convert:r}}var Gs=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ks=`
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

}`,qs=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new An(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yr({vertexShader:Gs,fragmentShader:Ks,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new J(new Pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Js=class extends sr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new qs,g={},v=t.getContextAttributes(),y=null,b=null,x=[],C=[],w=new S,T=null,E=null,D=new dr;D.viewport=new Kn;let O=new dr;O.viewport=new Kn;let k=[D,O],A=new rt,ee=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new z,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new z,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new z,x[e]=t),t.getHandSpace()};function M(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,te);for(let e=0;e<x.length;e++){let t=C[e];t!==null&&(C[e]=null,x[e].disconnect(t))}ee=null,j=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(y),f=null,d=null,u=null,r=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&I(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(y=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,te),v.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;v.depth&&(o=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=v.stencil?er:$t,a=v.stencil?xi:_);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Vn(d.textureWidth,d.textureHeight,{format:ir,type:Ei,depthTexture:new ai(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Vn(f.framebufferWidth,f.framebufferHeight,{format:ir,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function te(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}let ne=new U,re=new U;function ie(e,t,n){ne.setFromMatrixPosition(t.matrixWorld),re.setFromMatrixPosition(n.matrixWorld);let r=ne.distanceTo(re),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),A.near=O.near=D.near=t,A.far=O.far=D.far=n,(ee!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ee=A.near,j=A.far),A.layers.mask=e.layers.mask|6,D.layers.mask=A.layers.mask&-5,O.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;P(A,i);for(let e=0;e<a.length;e++)P(a[e],i);a.length===2?ie(A,D,O):A.projectionMatrix.copy(D.projectionMatrix),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),F(e,A,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=Zn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(A)},this.getCameraTexture=function(e){return g[e]};let ae=null;function L(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=k[n];o===void 0&&(o=new dr,o.layers.enable(n),o.viewport=new Kn,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new An,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=C[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let oe=new Ri;oe.setAnimationLoop(L),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},Ys=new st,Xs=new L;Xs.set(-1,0,0,0,1,0,0,0,1);function Zs(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,qe(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ys.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Xs),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Qs(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return le(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?I(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):I(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var $s=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ec=null;function tc(){return ec===null&&(ec=new qr($s,16,16,re,v),ec.name=`DFG_LUT`,ec.minFilter=M,ec.magFilter=M,ec.wrapS=Dt,ec.wrapT=Dt,ec.generateMipmaps=!1,ec.needsUpdate=!0),ec}var nc=class{constructor(t={}){let{canvas:n=Re(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Ei}=t;this.isWebGLRenderer=!0;let h;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=r.getContextAttributes().alpha}else h=o;let g=m,y=new Set([Dn,_e,Tt]),b=new Set([Ei,_,D,xi,hi,tt]),x=new Uint32Array(4),S=new Int32Array(4),C=new U,w=null,T=null,E=[],O=[],k=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,ee=!1,j=null,M=null,N=null,te=null;this._outputColorSpace=zr;let ne=0,re=0,ie=null,P=-1,F=null,ae=new Kn,L=new Kn,oe=null,se=new W(0),ce=0,de=n.width,fe=n.height,pe=1,me=null,R=null,he=new Kn(0,0,de,fe),ge=new Kn(0,0,de,fe),ve=!1,ye=new Jt,be=!1,xe=!1,Se=new st,Ce=new U,we=new Kn,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function De(){return ie===null?pe:1}let z=r;function Oe(e,t){return n.getContext(e,t)}let ke,Ae,B,je,V,H,Me,Ne,Pe,Fe,Ie,Le,ze,Be,Ve,G,He,Ue,We,Ge,Ke,qe,Je;try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r186`),n.addEventListener(`webglcontextlost`,Ze,!1),n.addEventListener(`webglcontextrestored`,K,!1),n.addEventListener(`webglcontextcreationerror`,Qe,!1),z===null){let t=`webgl2`;if(z=Oe(t,e),z===null)throw Oe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Ye()}catch(e){throw n.removeEventListener(`webglcontextlost`,Ze,!1),n.removeEventListener(`webglcontextrestored`,K,!1),n.removeEventListener(`webglcontextcreationerror`,Qe,!1),le(`WebGLRenderer: `+e.message),e}function Ye(){ke=new ya(z),ke.init(),Ke=new Ws(z,ke),Ae=new Ji(z,ke,t,Ke),B=new Hs(z,ke),Ae.reversedDepthBuffer&&p&&B.buffers.depth.setReversed(!0),M=z.createFramebuffer(),N=z.createFramebuffer(),te=z.createFramebuffer(),je=new Sa(z),V=new Ss,H=new Us(z,ke,B,V,Ae,Ke,je),Me=new va(A),Ne=new zi(z),qe=new Ki(z,Ne),Pe=new ba(z,Ne,je,qe),Fe=new wa(z,Pe,Ne,qe,je),Ue=new Ca(z,Ae,H),Ve=new Yi(V),Ie=new xs(A,Me,ke,Ae,qe,Ve),Le=new Zs(A,V),ze=new Es,Be=new Ns(ke),He=new Gi(A,Me,B,Fe,h,l),G=new Vs(A,Fe,Ae),Je=new Qs(z,je,Ae,B),We=new qi(z,ke,je),Ge=new xa(z,ke,je),je.programs=Ie.programs,A.capabilities=Ae,A.extensions=ke,A.properties=V,A.renderLists=ze,A.shadowMap=G,A.state=B,A.info=je}g!==1009&&(k=new Ea(g,n.width,n.height,s,i,a));let Xe=new Js(A,z);this.xr=Xe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&(pe=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,t,r=!0){Xe.isPresenting?I(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=t,n.width=Math.floor(e*pe),n.height=Math.floor(t*pe),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),k!==null&&k.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(de*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,t,r){de=e,fe=t,pe=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(g===1009)le(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){I(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(ae)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),B.viewport(ae.copy(he).multiplyScalar(pe).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),B.scissor(L.copy(ge).multiplyScalar(pe).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){B.setScissorTest(ve=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){R=e},this.getClearColor=function(e){return e.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ie!==null){let t=ie.texture.format;e=y.has(t)}if(e){let e=ie.texture.type,t=b.has(e),n=He.getClearColor(),r=He.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,z.clearBufferuiv(z.COLOR,0,x)):(S[0]=i,S[1]=a,S[2]=o,S[3]=r,z.clearBufferiv(z.COLOR,0,S))}else r|=z.COLOR_BUFFER_BIT}t&&(r|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&z.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),j=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,Ze,!1),n.removeEventListener(`webglcontextrestored`,K,!1),n.removeEventListener(`webglcontextcreationerror`,Qe,!1),He.dispose(),ze.dispose(),Be.dispose(),V.dispose(),Me.dispose(),Fe.dispose(),qe.dispose(),Je.dispose(),Ie.dispose(),Xe.dispose(),Xe.removeEventListener(`sessionstart`,ot),Xe.removeEventListener(`sessionend`,ct),lt.stop()};function Ze(e){e.preventDefault(),ji(`WebGLRenderer: Context Lost.`),ee=!0}function K(){ji(`WebGLRenderer: Context Restored.`),ee=!1;let e=je.autoReset,t=G.enabled,n=G.autoUpdate,r=G.needsUpdate,i=G.type;Ye(),je.autoReset=e,G.enabled=t,G.autoUpdate=n,G.needsUpdate=r,G.type=i}function Qe(e){le(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function $e(e){let t=e.target;t.removeEventListener(`dispose`,$e),et(t)}function et(e){nt(e),V.remove(e)}function nt(e){let t=V.get(e).programs;t!==void 0&&(t.forEach(function(e){Ie.releaseProgram(e)}),e.isShaderMaterial&&Ie.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=vt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Pe.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;qe.setup(i,r,s,n,c);let h,g=We;if(c!==null&&(h=Ne.get(c),g=Ge,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*De()),g.setMode(z.LINES)):g.setMode(z.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*De()),i.isLineSegments?g.setMode(z.LINES):i.isLineLoop?g.setMode(z.LINE_LOOP):g.setMode(z.LINE_STRIP)}else i.isPoints?g.setMode(z.POINTS):i.isSprite&&g.setMode(z.TRIANGLES);if(i.isBatchedMesh){if(ke.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ne.get(c).bytesPerElement:1,o=V.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(z,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function rt(e,t,n,r){j!==null&&e.isNodeMaterial&&j.setObject(r,e),be===!0&&Ve.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ht(e,t,r),e.side=0,e.needsUpdate=!0,ht(e,t,r),e.side=2):ht(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),j!==null&&j.renderStart(e,t,n),T=Be.get(n),T.init(t),O.push(T),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(T.pushLight(e),e.castShadow&&T.pushShadow(e))}),T.setupLights(),j!==null&&j.updateLights(T.state.lightsArray),xe=this.localClippingEnabled,be=Ve.init(this.clippingPlanes,xe),be===!0&&Ve.setGlobalState(this.clippingPlanes,t),j!==null&&G.render(T.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];rt(o,n,t,e),r.add(o)}else rt(i,n,t,e),r.add(i)}}),T=O.pop(),j!==null&&j.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=V.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ke.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let it=null;function at(e){it&&it(e)}function ot(){lt.stop()}function ct(){lt.start()}let lt=new Ri;lt.setAnimationLoop(at),typeof self<`u`&&lt.setContext(self),this.setAnimationLoop=function(e){it=e,Xe.setAnimationLoop(e),e===null?lt.stop():lt.start()},Xe.addEventListener(`sessionstart`,ot),Xe.addEventListener(`sessionend`,ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){le(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;j!==null&&j.renderStart(e,t);let n=Xe.enabled===!0&&Xe.isPresenting===!0,r=k!==null&&(ie===null||n)&&k.begin(A,ie);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Xe.enabled===!0&&Xe.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(Xe.cameraAutoUpdate===!0&&Xe.updateCamera(t),t=Xe.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,ie),T=Be.get(e,O.length),T.init(t),T.state.textureUnits=H.getTextureUnits(),O.push(T),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ye.setFromProjectionMatrix(Se,c,t.reversedDepth),xe=this.localClippingEnabled,be=Ve.init(this.clippingPlanes,xe),w=ze.get(e,E.length),w.init(),E.push(w),Xe.enabled===!0&&Xe.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&ut(e,t,-1/0,A.sortObjects)}ut(e,t,0,A.sortObjects),w.finish(),j!==null&&j.updateLights(T.state.lightsArray),A.sortObjects===!0&&w.sort(me,R),Ee=Xe.enabled===!1||Xe.isPresenting===!1||Xe.hasDepthSensing()===!1,Ee&&He.addToRenderList(w,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),be===!0&&Ve.beginShadows();let i=T.state.shadowsArray;if(G.render(i,e,t),be===!0&&Ve.endShadows(),(r&&k.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(T.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];ft(n,r,e,a)}Ee&&He.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];q(w,e,n,n.viewport)}}else r.length>0&&ft(n,r,e,t),Ee&&He.render(e),q(w,e,t)}ie!==null&&re===0&&(H.updateMultisampleRenderTarget(ie),H.updateRenderTargetMipmap(ie)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),qe.resetDefaultState(),P=-1,F=null,O.pop(),O.length>0?(T=O[O.length-1],H.setTextureUnits(T.state.textureUnits),be===!0&&Ve.setGlobalState(A.clippingPlanes,T.state.camera)):T=null,E.pop(),w=E.length>0?E[E.length-1]:null,j!==null&&j.renderEnd()};function ut(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)T.pushLightProbeGrid(e);else if(e.isLight)T.pushLight(e),e.castShadow&&T.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(ye)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=Fe.update(e),a=e.material;a.visible&&w.push(e,i,a,n,we.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(ye))){let i=Fe.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,we.z,s,t)}}else a.visible&&w.push(e,i,a,n,we.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ut(i[e],t,n,r)}function q(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;T.setupLightsView(n),be===!0&&Ve.setGlobalState(A.clippingPlanes,n),r&&B.viewport(ae.copy(r)),i.length>0&&pt(i,t,n),a.length>0&&pt(a,t,n),o.length>0&&pt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function ft(t,n,r,i){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[i.id]===void 0){let t=ke.has(`EXT_color_buffer_half_float`)||ke.has(`EXT_color_buffer_float`);T.state.transmissionRenderTarget[i.id]=new Vn(1,1,{generateMipmaps:!0,type:t?v:Ei,minFilter:ue,samples:Math.max(4,Ae.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:e.workingColorSpace})}let o=T.state.transmissionRenderTarget[i.id],s=i.viewport||ae;o.setSize(s.z*A.transmissionResolutionScale,s.w*A.transmissionResolutionScale);let c=A.getRenderTarget(),l=A.getActiveCubeFace(),u=A.getActiveMipmapLevel();A.setRenderTarget(o),A.getClearColor(se),ce=A.getClearAlpha(),ce<1&&A.setClearColor(16777215,.5),A.clear(),Ee&&He.render(r);let d=A.toneMapping;A.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),T.setupLightsView(i),be===!0&&Ve.setGlobalState(A.clippingPlanes,i),pt(t,r,i),H.updateMultisampleRenderTarget(o),H.updateRenderTargetMipmap(o),ke.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let t=0,a=n.length;t<a;t++){let{object:a,geometry:o,material:s,group:c}=n[t];if(s.side===2&&a.layers.test(i.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,mt(a,r,i,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(H.updateMultisampleRenderTarget(o),H.updateRenderTargetMipmap(o))}A.setRenderTarget(c,l,u),A.setClearColor(se,ce),f!==void 0&&(i.viewport=f),A.toneMapping=d}function pt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&mt(o,t,n,s,l,c)}}function mt(e,t,n,r,i,a){j!==null&&i.isNodeMaterial&&j.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function ht(e,t,n){t.isScene!==!0&&(t=Te);let r=V.get(e),i=T.state.lights,a=T.state.shadowsArray,o=i.state.version,s=Ie.getParameters(e,i.state,a,t,n,T.state.lightProbeGridArray),c=Ie.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Me.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,$e),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return gt(e,s),d}else s.uniforms=Ie.getUniforms(e),j!==null&&e.isNodeMaterial&&j.build(e,n,s),e.onBeforeCompile(s,A),d=Ie.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ve.uniform),gt(e,s),r.needsLights=bt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=T.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function J(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Po.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function gt(e,t){let n=V.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function _t(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];C.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(C))return n}return null}function vt(t,n,r,i,a){n.isScene!==!0&&(n=Te),H.resetTextureUnits();let o=n.fog,s=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?n.environment:null,c=ie===null?A.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:e.workingColorSpace,l=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,u=Me.get(i.envMap||s,l),d=i.vertexColors===!0&&!!r.attributes.color&&r.attributes.color.itemSize===4,f=!!r.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),p=!!r.morphAttributes.position,m=!!r.morphAttributes.normal,h=!!r.morphAttributes.color,g=0;i.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(g=A.toneMapping);let _=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,v=_===void 0?0:_.length,y=V.get(i),b=T.state.lights;if(be===!0&&(xe===!0||t!==F)){let e=t===F&&i.id===P;Ve.setState(i,t,e)}let x=!1;i.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version?x=!0:y.outputColorSpace===c?a.isBatchedMesh&&y.batching===!1||!a.isBatchedMesh&&y.batching===!0||a.isBatchedMesh&&y.batchingColor===!0&&a._colorsTexture===null||a.isBatchedMesh&&y.batchingColor===!1&&a._colorsTexture!==null||a.isInstancedMesh&&y.instancing===!1||!a.isInstancedMesh&&y.instancing===!0||a.isSkinnedMesh&&y.skinning===!1||!a.isSkinnedMesh&&y.skinning===!0||a.isInstancedMesh&&y.instancingColor===!0&&a.instanceColor===null||a.isInstancedMesh&&y.instancingColor===!1&&a.instanceColor!==null||a.isInstancedMesh&&y.instancingMorph===!0&&a.morphTexture===null||a.isInstancedMesh&&y.instancingMorph===!1&&a.morphTexture!==null?x=!0:y.envMap===u?i.fog===!0&&y.fog!==o||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Ve.numPlanes||y.numIntersection!==Ve.numIntersection)?x=!0:y.vertexAlphas===d&&y.vertexTangents===f&&y.morphTargets===p&&y.morphNormals===m&&y.morphColors===h&&y.toneMapping===g&&y.morphTargetsCount===v?!!y.lightProbeGrid!=T.state.lightProbeGridArray.length>0&&(x=!0):x=!0:x=!0:x=!0:(x=!0,y.__version=i.version);let S=y.currentProgram;x===!0&&(S=ht(i,n,a),j&&i.isNodeMaterial&&j.onUpdateProgram(i,S,y));let C=!1,w=!1,E=!1,D=S.getUniforms(),O=y.uniforms;if(B.useProgram(S.program)&&(C=!0,w=!0,E=!0),i.id!==P&&(P=i.id,w=!0),y.needsLights){let e=_t(T.state.lightProbeGridArray,a);y.lightProbeGrid!==e&&(y.lightProbeGrid=e,w=!0)}if(C||F!==t){B.buffers.depth.getReversed()&&t.reversedDepth!==!0&&(t._reversedDepth=!0,t.updateProjectionMatrix()),D.setValue(z,`projectionMatrix`,t.projectionMatrix),D.setValue(z,`viewMatrix`,t.matrixWorldInverse);let e=D.map.cameraPosition;e!==void 0&&e.setValue(z,Ce.setFromMatrixPosition(t.matrixWorld)),Ae.logarithmicDepthBuffer&&D.setValue(z,`logDepthBufFC`,2/(Math.log(t.far+1)/Math.LN2)),(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)&&D.setValue(z,`isOrthographic`,t.isOrthographicCamera===!0),F!==t&&(F=t,w=!0,E=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&D.setValue(z,`sunShadowMap`,b.state.sunShadowMap,H),b.state.directionalShadowMap.length>0&&D.setValue(z,`directionalShadowMap`,b.state.directionalShadowMap,H),b.state.spotShadowMap.length>0&&D.setValue(z,`spotShadowMap`,b.state.spotShadowMap,H),b.state.pointShadowMap.length>0&&D.setValue(z,`pointShadowMap`,b.state.pointShadowMap,H)),a.isSkinnedMesh){D.setOptional(z,a,`bindMatrix`),D.setOptional(z,a,`bindMatrixInverse`);let e=a.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),D.setValue(z,`boneTexture`,e.boneTexture,H))}a.isBatchedMesh&&(D.setOptional(z,a,`batchingTexture`),D.setValue(z,`batchingTexture`,a._matricesTexture,H),D.setOptional(z,a,`batchingIdTexture`),D.setValue(z,`batchingIdTexture`,a._indirectTexture,H),D.setOptional(z,a,`batchingColorTexture`),a._colorsTexture!==null&&D.setValue(z,`batchingColorTexture`,a._colorsTexture,H));let k=r.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&Ue.update(a,r,S),(w||y.receiveShadow!==a.receiveShadow)&&(y.receiveShadow=a.receiveShadow,D.setValue(z,`receiveShadow`,a.receiveShadow)),(i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial)&&i.envMap===null&&n.environment!==null&&(O.envMapIntensity.value=n.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=tc()),w){if(D.setValue(z,`toneMappingExposure`,A.toneMappingExposure),y.needsLights&&yt(O,E),o&&i.fog===!0&&Le.refreshFogUniforms(O,o),Le.refreshMaterialUniforms(O,i,pe,fe,T.state.transmissionRenderTarget[t.id]),y.needsLights&&y.lightProbeGrid){let e=y.lightProbeGrid;O.probesSH.value=e.texture,O.probesMin.value.copy(e.boundingBox.min),O.probesMax.value.copy(e.boundingBox.max),O.probesResolution.value.copy(e.resolution)}Po.upload(z,J(y),O,H)}if(i.isShaderMaterial&&i.uniformsNeedUpdate===!0&&(Po.upload(z,J(y),O,H),i.uniformsNeedUpdate=!1),i.isSpriteMaterial&&D.setValue(z,`center`,a.center),D.setValue(z,`modelViewMatrix`,a.modelViewMatrix),D.setValue(z,`normalMatrix`,a.normalMatrix),D.setValue(z,`modelMatrix`,a.matrixWorld),i.uniformsGroups!==void 0){let e=i.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Je.update(n,S),Je.bind(n,S)}}return S}function yt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function bt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return re},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(e,t,n){let r=V.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),V.get(e.texture).__webglTexture=t,V.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=V.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ie=e,ne=t,re=n;let r=null,i=!1,a=!1;if(e){let o=V.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(z.FRAMEBUFFER,o.__webglFramebuffer),ae.copy(e.viewport),L.copy(e.scissor),oe=e.scissorTest,B.viewport(ae),B.scissor(L),B.setScissorTest(oe),P=-1;return}if(o.__webglFramebuffer===void 0)H.setupRenderTarget(e);else if(o.__hasExternalTextures)H.rebindTextures(e,V.get(e.texture).__webglTexture,V.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&V.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);H.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=V.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&H.useMultisampledRTT(e)===!1?V.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,ae.copy(e.viewport),L.copy(e.scissor),oe=e.scissorTest}else ae.copy(he).multiplyScalar(pe).floor(),L.copy(ge).multiplyScalar(pe).floor(),oe=ve;if(n!==0&&(r=M),B.bindFramebuffer(z.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(ae),B.scissor(L),B.setScissorTest(oe),i){let r=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=V.get(e.textures[t]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=V.get(e.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,t.__webglTexture,n)}P=-1};function xt(e){let t=V.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ae.textureFormatReadable(e.format),t.__typeReadable=Ae.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){le(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){B.bindFramebuffer(z.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let u=xt(o);if(u.__formatReadable===!1){le(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){le(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&z.readPixels(t,n,r,i,Ke.convert(c),Ke.convert(l),a)}finally{let e=ie===null?null:V.get(ie).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=V.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(z.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+s);let d=xt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.bufferData(z.PIXEL_PACK_BUFFER,a.byteLength,z.STREAM_READ),z.readPixels(t,n,r,i,Ke.convert(l),Ke.convert(u),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let p=ie===null?null:V.get(ie).__webglFramebuffer;B.bindFramebuffer(z.FRAMEBUFFER,p);let m=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await dt(z,m,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,f),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,a),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(f),z.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;H.setTexture2D(e,0),z.copyTexSubImage2D(z.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ke.convert(t.format),_=Ke.convert(t.type),v;t.isData3DTexture?(H.setTexture3D(t,0),v=z.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(H.setTexture2DArray(t,0),v=z.TEXTURE_2D_ARRAY):(H.setTexture2D(t,0),v=z.TEXTURE_2D),B.activeTexture(z.TEXTURE0),B.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(z.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(z.UNPACK_ROW_LENGTH),b=B.getParameter(z.UNPACK_IMAGE_HEIGHT),x=B.getParameter(z.UNPACK_SKIP_PIXELS),S=B.getParameter(z.UNPACK_SKIP_ROWS),C=B.getParameter(z.UNPACK_SKIP_IMAGES);B.pixelStorei(z.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(z.UNPACK_SKIP_PIXELS,l),B.pixelStorei(z.UNPACK_SKIP_ROWS,u),B.pixelStorei(z.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=V.get(e),r=V.get(t),h=V.get(n.__renderTarget),g=V.get(r.__renderTarget);B.bindFramebuffer(z.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(e).__webglTexture,i,d+n),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,V.get(t).__webglTexture,a,m+n)),z.blitFramebuffer(l,u,o,s,f,p,o,s,z.DEPTH_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||V.has(e)){let n=V.get(e),r=V.get(t);B.bindFramebuffer(z.READ_FRAMEBUFFER,N),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,n.__webglTexture,i),T?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,r.__webglTexture,a),i===0?T?z.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):z.copyTexSubImage2D(v,a,f,p,l,u,o,s):z.blitFramebuffer(l,u,o,s,f,p,o,s,z.COLOR_BUFFER_BIT,z.NEAREST);B.bindFramebuffer(z.READ_FRAMEBUFFER,null),B.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?z.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):z.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):z.texSubImage2D(z.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(z.UNPACK_ROW_LENGTH,y),B.pixelStorei(z.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(z.UNPACK_SKIP_PIXELS,x),B.pixelStorei(z.UNPACK_SKIP_ROWS,S),B.pixelStorei(z.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&z.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){V.get(e).__webglFramebuffer===void 0&&H.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?H.setTextureCube(e,0):e.isData3DTexture?H.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?H.setTexture2DArray(e,0):H.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ne=0,re=0,ie=null,B.reset(),qe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return c}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=e._getDrawingBufferColorSpace(t),n.unpackColorSpace=e._getUnpackColorSpace()}};function rc(){let e=[-1,1].map(e=>({side:e,x:0,z:0,lift:0,pitch:0,restX:0,restZ:0})),t=!1,n=-1,r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0;function d(d,f,p,m,h,g){let _=Math.sin(p),v=Math.cos(p);for(let t of e){let e=t.side*m,n=-t.side*.058;t.restX=d+e*v+n*_,t.restZ=f-e*_+n*v}if(!t||!h){for(let t of e)t.x=t.restX,t.z=t.restZ,t.lift=t.pitch=0;t=h,n=-1,l=d,u=f;return}if(g<=0)return;let y=(d-l)/g,b=(f-u)/g;l=d,u=f;let x=Math.max(.078,Math.min(.185,.32/Math.max(Math.hypot(y,b),.1)));if(n<0){let t=x*1.5,l=.065;for(let r=0;r<e.length;r++){let i=e[r],a=i.restX+y*t,c=i.restZ+b*t,u=Math.hypot(a-i.x,c-i.z),d=y*v-b*_,f=u+.009*Math.sign(d)*i.side;f>l&&(l=f,n=r,o=a,s=c)}if(n<0){for(let t of e)t.pitch=0;return}i=e[n].x,a=e[n].z,c=Math.min(.119,Math.max(.046,Math.hypot(o-i,s-a)*.25)),r=0}r=Math.min(1,r+g/x);let S=r*r*(3-2*r),C=e[n],w=(1.5-r)*x;o=C.restX+y*w,s=C.restZ+b*w,C.x=i+(o-i)*S,C.z=a+(s-a)*S,C.lift=4*r*(1-r)*c,r===1&&(n=-1)}return{feet:e,update(e,n,r,i,a,o){let s=a&&t?Math.max(1,Math.ceil(o*60-1e-6)):1,c=l,f=u;for(let t=1;t<=s;t++){let l=t/s;d(c+(e-c)*l,f+(n-f)*l,r,i,a,o/s)}}}}var ic=[0,-.06,.06,-.12,.12,-.17,.17],ac=[0,.07,.14,.21,.28],oc=[1,1.1,1.22];function sc(e){let t=[...document.querySelectorAll(`#actions button, #stick, .player-id, #scoreboard, .clock-box, #streak-chip, #shot-options button`)],n=[],r=!0,i=1/0,a=0,o=0,s=1,c=0,l=0,u=1,d=[];function f(a=!1){r=!1;let o=e.getBoundingClientRect();if(o.width&&o.height){n.length=0;for(let e of t){if(e.hidden)continue;let t=e.getBoundingClientRect();t.width>1&&t.height>1&&n.push({left:(t.left-o.left)/o.width,right:(t.right-o.left)/o.width,top:(t.top-o.top)/o.height,bottom:(t.bottom-o.top)/o.height})}a||(i=1/0)}}let p=()=>{r||(r=!0,requestAnimationFrame(()=>f(!1)))},m=new ResizeObserver(p);for(let n of[e,...t])m.observe(n);let h=new MutationObserver(p);h.observe(document.body,{attributes:!0,attributeFilter:[`data-handedness`,`data-screen`]});let g=document.getElementById(`stick`);return g&&h.observe(g,{attributes:!0,attributeFilter:[`data-floating`,`style`]}),requestAnimationFrame(()=>f(!1)),{apply(e,t,r,f,p,m,h,g,_){if(!_||m>1280||!n.length){e.view?.enabled&&e.clearViewOffset(),a=o=c=l=0,s=u=1,i=1/0;return}if(i+=g,i>=.12){i=0,e.updateMatrixWorld();let a=0;function o(t,n,i,o){if(r.set(t,n,i).applyMatrix4(e.matrixWorldInverse),r.z>=-.05)return;let s=.5-.5*r.x/(r.z*f),c=.5+.5*r.y/(r.z*p);if(s<-.06||s>1.06||c<-.08||c>1.08)return;let l=d[a]??(d[a]={});a++,Object.assign(l,{x:s,y:c,weight:o})}for(let e of t.players){let n=e.jump||0,r=e.stature||1,i=e.id===t.owner?4.5:e.id===t.controlled?3.5:1;o(e.x,n+.95*r,e.z,i),o(e.x,n+1.8*r,e.z,i)}o(t.ball.x,t.ball.y,t.ball.z,5);let s=t.possession===1?-12.4:12.4;s*t.ball.x>=-2.5&&o(s,3.15,0,4);let g=m/h;function _(e,t,r){let i=.19*(Math.abs(e)*g+t)+.7*(r-1)+.06*(Math.abs(e-c)+Math.abs(t-l)+Math.abs(r-u));for(let o=0;o<a;o++){let a=d[o],s=.5+(a.x-.5-e)/r,c=.5+(a.y-.5-t)/r,l=Math.max(0,(.025-s)*g,(s-.975)*g,.035-c,c-.965)*3;for(let e of n){let t=Math.min((s-e.left)*g,(e.right-s)*g,c-e.top,e.bottom-c);l=Math.max(l,t+.034)}i+=a.weight*l}return i}let v=_(0,0,1),y=0,b=0,x=1;if(v>.022)for(let e of oc)for(let t of ac)for(let n of ic){let r=_(n,t,e);r<v&&(v=r,y=n,b=t,x=e)}c=y,l=b,u=x}let v=-Math.expm1(-5*g);a+=(c-a)*v,o+=(l-o)*v,s+=(u-s)*v;let y=m*s,b=h*s,x=(m-y)*.5+m*a,S=(h-b)*.5+h*o;if(x||S||y!==m||b!==h){let t=e.view;t?.enabled&&t.fullWidth===m&&t.fullHeight===h&&t.width===y&&t.height===b&&t.offsetX===x&&t.offsetY===S||e.setViewOffset(m,h,x,S,y,b)}else e.view?.enabled&&e.clearViewOffset()},remeasure(e=!1){f(e)},dispose(){m.disconnect(),h.disconnect()}}}function cc(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new R,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=lc(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=lc(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function lc(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new N(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function uc(e,t){let n=new K,r=[],i=new ln;function a(e,n,a,o,s,c,l,u,d=0,f=0,p=0){let m=t[e].clone();i.position.set(a,o,s),i.scale.set(c,l,u),i.rotation.set(d,f,p),i.updateMatrix(),m.applyMatrix4(i.matrix);let h=new W(n),g=new Float32Array(m.attributes.position.count*3);for(let e=0;e<g.length;e+=3)h.toArray(g,e);m.setAttribute(`color`,new N(g,3)),r.push(m)}a(`box`,`#23383c`,0,.49,-8.66,6.18,.98,.81),a(`box`,`#526364`,0,.997,-8.66,6.28,.065,.94),a(`box`,`#121e26`,0,.1,-8.28,6.13,.15,.11);for(let[e,t,n,r,i]of[[-1.46,`#aa7659`,`#3a2c26`,`#4a5969`,.22],[1.35,`#9a6147`,`#302726`,`#716359`,-.3]]){a(`box`,`#273c46`,e,.91,-9.3,.46,.63,.12,-.09),a(`crowdShirt`,r,e,1.02,-9.1,.47,.54,.3,.13,i),a(`crowdHead`,t,e,1.422,-9.06,.225,.276,.218,.1,i),a(`crowdHead`,n,e,1.49,-9.07,.237,.168,.223,.1,i);for(let n of[-1,1])a(`tube`,r,e+n*.2,1.1,-8.99,.126,.28,.132,-.5,0,n*.18),a(`tube`,t,e+n*.18,1.04,-8.85,.084,.23,.086,1.19);a(`box`,`#354448`,e+.36,1.038,-8.74,.52,.035,.29),a(`box`,`#263337`,e+.36,1.17,-8.63,.51,.28,.026,-.2),a(`box`,`#7fa29e`,e+.36,1.16,-8.608,.053,.014,.01)}let o=cc(r);for(let e of r)e.dispose();let s=new J(o,new Y({vertexColors:!0,roughness:.74}));n.add(s);let c=Fr(),l=new St(c.canvas);l.colorSpace=zr,l.generateMipmaps=!1,l.minFilter=M;let u=new J(new Pn(5.55,1.04),new P({map:l,toneMapped:!1}));return u.position.set(0,.57,-8.215),n.add(u),n.visible=!1,e.add(n),{map:l,get visible(){return n.visible},update(e,t){n.visible=Mn(e.mode),n.visible&&c.update(e,t)&&(l.needsUpdate=!0)},dispose:c.dispose}}var dc=10.4,fc=7.75,pc=1.25,mc=9.620000000000001,hc=.09;function gc(){let e=[];function t(t,n,r,i,a,o,s){let c=new ft(a,o,s).toNonIndexed().translate(n,r,i);_c(c,t),e.push(c)}function n(t,n,r,i,a,o,s,c){let l=new Pn(n,r).toNonIndexed();l.rotateX(i).rotateY(a).translate(o,s,c),_c(l,t),e.push(l)}let r=()=>e.reduce((e,t)=>e+t.attributes.position.count,0);n(`#1a2632`,64,5.2,0,0,0,8.100000000000001,-14.6),n(`#121b25`,44,5.2,0,Math.PI/2,-21,8.100000000000001,0),n(`#121b25`,44,5.2,0,-Math.PI/2,21,8.100000000000001,0),t(`#d9b47c`,0,8.05,-14.5,42,.42,.05),t(`#2c9d93`,0,9.200000000000001,-14.5,42,.12,.05);for(let e=-18;e<=18;e+=4.5)t(`#0f171f`,e,8.05,-14.45,.32,.5,.06);let i=r();n(`#0d141c`,64,44,Math.PI/2,0,0,10.700000000000001,0);for(let e of[-12,-6,0,6])t(`#2a3743`,0,9.85,e,40,.16,.16);for(let e of[-16,-8,0,8,16])t(`#24303b`,e,10,0,.14,.14,24);for(let e of[-5.6,0,5.6])t(`#fff0d2`,0,mc,e,26,hc,.34);let a=r();t(`#1a252e`,0,fc,0,3.5,pc,3.5),t(`#33444f`,0,8.950000000000001,0,.08,1.2,.08);let o=cc(e);o.userData={walls:i,roof:a};for(let t of e)t.dispose();return o}function _c(e,t){let n=new W(t),r=new Float32Array(e.attributes.position.count*3);for(let e=0;e<r.length;e+=3)n.toArray(r,e);e.setAttribute(`color`,new N(r,3))}function vc(){let e=[];for(let t=0;t<4;t++){let n=new Pn(3.4,.64).toNonIndexed();n.rotateY(t*Math.PI/2).translate(Math.sin(t*Math.PI/2)*1.76,fc,Math.cos(t*Math.PI/2)*1.76),e.push(n)}let t=cc(e);for(let t of e)t.dispose();return t}function yc(e,t){let n=new qr(new Uint8Array([255,255,255,255]),1,1);n.colorSpace=zr,n.needsUpdate=!0;let r=new J(gc(),new P({map:n,vertexColors:!0,toneMapped:!1})),i=new J(vc(),new P({map:t,toneMapped:!1}));r.name=`Arena ceiling`,i.name=`Hung scoreboard`,e.add(r,i);let{walls:a,roof:o}=r.geometry.userData;return{setScoreboard(e,t){let n=t<fc-pc/2,s=t<mc-hc/2;r.geometry.setDrawRange(0,n?1/0:s?o:a),i.visible=e&&n},dispose(){n.dispose(),r.geometry.dispose(),r.material.dispose(),i.geometry.dispose(),i.material.dispose()}}}function bc(e){let t=new K,n=[];function r(e,t,r,i,a,o,s,c=0){let l=new ft(i,a,o).rotateX(c).translate(e,t,r),u=new W(s),d=new Float32Array(l.attributes.position.count*3);for(let e=0;e<d.length;e+=3)u.toArray(d,e);l.setAttribute(`color`,new N(d,3)),n.push(l)}let i=new J(new Pn(1.86,1.08).rotateY(-Math.PI/2),e);i.position.y=.39,t.add(i);for(let e of[-1,1]){r(.025,.39,e*.926,.06,1.09,.034,`#97adb0`),r(-.005,.39,e*.922,.014,1.06,.013,`#84c5be`),r(.012,-.066,e*.921,.095,.21,.072,`#27504e`),r(.092,.38,e*.49,.029,.76,.032,`#73838a`,e*.9);for(let t of[-.087,.867])r(.012,t,e*.85,.061,.065,.068,`#52646b`),r(-.023,t,e*.85,.017,.027,.03,`#d2dad5`)}for(let e of[-.15,.93])r(.024,e,0,.074,.043,1.88,`#dce1db`);for(let e of[-.65,0,.65])r(.014,-.16,e,.105,.073,.611,`#284c4c`);r(.008,-.184,0,.096,.013,1.85,`#c97840`);let a=cc(n);for(let e of n)e.dispose();return t.add(new J(a,new Y({vertexColors:!0,roughness:.52,metalness:.19}))),t}function xc(e,t){let n=new me({map:e,transparent:!0,shininess:105,specular:13953262,side:2,depthWrite:!1,forceSinglePass:!0});return n.onBeforeCompile=e=>{e.uniforms.basketFloor=t,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        #include <opaque_fragment>`)},n}function Sc(){let e=Mr(()=>{t.needsUpdate=!0}),t=new St(e.canvas);t.colorSpace=zr,t.anisotropy=2;let n=[],r=[],i=[];for(let[e,[t,a]]of[[.28,-.558],[.91,-.522],[1.57,-.385],[1.68,-.361]].entries()){let o=(t-.28)/1.4;for(let e of[-.412,.412])n.push(a,t,e),r.push(e<0?.002:.498,.002+.996*o);if(e){let t=(e-1)*2;i.push(t,t+1,t+2,t+1,t+3,t+2)}}for(let e of[-1,1]){let t=n.length/3,a=[[-.24,.37],[.88,.37],[.88,.62],[.67,.79],[-.18,.93]];for(let[t,i]of a){n.push(t,i,e*.509);let a=(t+.24)/1.12;r.push(.503+.494*(e>0?a:1-a),.66+.335*(i-.37)/.56)}for(let n=1;n<a.length-1;n++)e>0?i.push(t,t+n,t+n+1):i.push(t,t+n+1,t+n)}let a=new R;a.setAttribute(`position`,new Z(n,3)),a.setAttribute(`uv`,new Z(r,2)),a.setIndex(i),a.computeVertexNormals();let o=new Y({map:t,roughness:.59});return{mesh:new Pe(a,o,2),set:e.set,dispose(){e.dispose(),t.dispose()}}}function Cc(e){let t=[],n=new W,r=new U(0,1,0);function i(e,r){let i=e.index?e.toNonIndexed():e;i!==e&&e.dispose(),i.deleteAttribute(`uv`);let a=new Float32Array(i.attributes.position.count*3);n.set(r);for(let e=0;e<a.length;e+=3)n.toArray(a,e);i.setAttribute(`color`,new N(a,3)),t.push(i)}function a(e,t,n,r,a){let o=new Kr;for(let[t,[n,r]]of e.entries())t===0?o.moveTo(n,r):o.lineTo(n,r);o.closePath(),i(new Cn(o,{depth:t,bevelEnabled:r>0,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:1}).translate(0,0,n-t/2),a)}function o(e,t,n,a,o=!1){let s=new U(...e),c=new U(...t).sub(s),l=c.length(),u=new Ln(n,n,l,o?6:10,1,o);u.applyQuaternion(new Wr().setFromUnitVectors(r,c.normalize())),s.addScaledVector(c,l/2),i(u.translate(s.x,s.y,s.z),a)}function s(e,t,n,r,a,o){i(new Ln(r,r,a,12).rotateX(Math.PI/2).translate(e,t,n),o)}a([[-.42,.17],[.93,.17],[1.04,.28],[1.04,.49],[.89,.6],[-.39,.59]],.93,0,.032,`#26363c`),a([[-.49,.21],[-.3,.2],[.02,1.61],[-.03,1.76],[-.27,1.77],[-.45,.93]],.87,0,.058,`#245554`);for(let e of[-1,1]){a([[-.41,.33],[-.32,.33],[-.07,1.58],[-.19,1.61],[-.33,.95]],.017,e*.444,.016,`#44706c`),a([[-.31,.47],[.68,.47],[.85,.6],[.73,.82],[.23,.92],[-.18,.87]],.12,e*.398,.035,`#2c4a4c`);for(let t of[-.26,.85])s(t,.135,e*.445,.134,.126,`#192023`),s(t,.135,e*.513,.072,.02,`#617076`),s(t,.135,e*.527,.027,.016,`#263437`);a([[-.18,1.02],[.11,.9],[.33,2.27],[.24,2.43],[.07,2.35]],.1,e*.25,.014,`#3e5058`),a([[-1.84,3.41],[-1.74,3.51],[.22,2.42],[.25,2.27],[.13,2.22]],.074,e*.25,.011,`#799296`),a([[-1.84,3.14],[-1.77,3.22],[.13,2.18],[.1,2.09],[-.02,2.08]],.057,e*.25,.008,`#51666d`);for(let t of[-1.57,-1.09,-.61,-.13])o([t,2.15-.52*t,e*.25],[t+.26,2.36-.54*(t+.26),e*.25],.026,`#b1bdc0`,!0);o([-1.73,3.49,e*.274],[.18,2.45,e*.274],.017,`#c4d0ce`,!0);for(let[t,n]of[[.16,2.31],[-1.79,3.43],[.06,2.12]])s(t,n,e*.307,.081,.04,`#485d63`),s(t,n,e*.331,.037,.02,`#a0a9a4`)}o([.69,.68,0],[.23,1.65,0],.092,`#35484e`),o([.23,1.65,0],[-.045,2.24,0],.042,`#a0b2ae`),o([-1.79,3.46,-.255],[-1.79,3.46,.255],.053,`#71878b`),o([-1.79,3.46,0],[-1.9,3.48,0],.095,`#4e656d`);let c=cc(t);for(let e of t)e.dispose();let l=new Pe(c,new Y({vertexColors:!0,roughness:.65,metalness:.16}),2),u=Sc(),d=new st;for(let e=0;e<2;e++){let t=e===0?1:-1;d.makeRotationY(e*Math.PI).setPosition(t*14.8,0,0),l.setMatrixAt(e,d),u.mesh.setMatrixAt(e,d)}return l.castShadow=!0,l.receiveShadow=!0,u.mesh.receiveShadow=!0,e.add(l,u.mesh),u}var wc=.9,Tc=e=>{let t=Math.sin(e*127.1+11.7)*43758.5453;return t-Math.floor(t)};function Ec(e=54){return Array.from({length:e},(e,t)=>{let n=Tc(t),r=Math.floor(Tc(t+90)*7),i=t%4;if(i<2){let e=(n-.5)*36;return{x:e,y:1.25+r*.62,z:-9.5-r*.48,team:Ne(e)}}let a=i===2?-1:1;return{x:a*(17.1+r*.48),y:1.25+r*.62,z:-8+n*15.5,team:Ne(a*17)}})}function Dc(e,t,n,r){if(r||!(t>=0))return 0;let i=t/wc+Tc(e+300),a=Math.floor(i),o=.028+.62*Math.max(0,Math.min(1,n));if(Tc(e*7.3+a*3.1)>o)return 0;let s=(i-a)*wc-.55*Tc(e*1.7+a);return s<0||s>.12?0:s<.018?s/.018:Math.max(0,1-(s-.018)/.102)}function Oc(e){let t=Ec(),n=new Float32Array(t.length*3),r=new Float32Array(t.length),i=new Float32Array(t.length*3);t.forEach((e,t)=>n.set([e.x,e.y,e.z],t*3));for(let e=0;e<t.length;e++)i.set([.88,.95,1],e*3);let a=new R;a.setAttribute(`position`,new N(n,3));let o=new N(r,1).setUsage(_n);a.setAttribute(`level`,o);let s=new N(i,3).setUsage(_n);a.setAttribute(`flashColor`,s);let c=new yr({transparent:!0,depthWrite:!1,blending:2,uniforms:{pixels:{value:600}},vertexShader:`
      attribute float level;attribute vec3 flashColor;uniform float pixels;varying float vLevel;varying vec3 vColor;
      void main(){
        vLevel=level;
        vColor=flashColor;
        vec4 view=modelViewMatrix*vec4(position,1.);
        gl_Position=level>0.?projectionMatrix*view:vec4(2.,2.,2.,1.);
        gl_PointSize=clamp(pixels*(.35+.45*level)/max(1.,-view.z),2.,64.);
      }`,fragmentShader:`
      varying float vLevel;varying vec3 vColor;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;float r=length(p);
        float core=1.-smoothstep(.05,.26,r),halo=pow(max(0.,1.-r),2.6);
        float star=max(0.,1.-abs(p.x)*9.)*(1.-abs(p.y))+max(0.,1.-abs(p.y)*9.)*(1.-abs(p.x));
        gl_FragColor=vec4(vColor*(core+.52*halo+.45*star*(1.-r*.7))*vLevel,1.);
      }`}),l=new Bt(a,c);l.name=`Crowd camera flashes`,l.frustumCulled=!1,l.renderOrder=2,l.visible=!1;let u=[],d=[],f=[];for(let[e,[t,n,r]]of[[-10.5,-7.9,.9],[-3.6,-8.3,.3],[3.6,-8.3,-.3],[10.5,-7.9,-.9]].entries()){let i=dc-.9;for(let[e,a]of[[0,0],[1,0],[1,1],[0,1]]){let o=a?.75:2.7;u.push(t+(a?0:r)+(e*2-1)*o,a?i:.7,n),d.push(e,a)}let a=e*4;f.push(a,a+1,a+2,a,a+2,a+3)}let p=new R;p.setAttribute(`position`,new Z(u,3)),p.setAttribute(`place`,new Z(d,2)),p.setIndex(f);let m=new yr({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,blending:2,uniforms:{strength:{value:.105},tint:{value:new W(`#ffe9c6`)},time:{value:0}},vertexShader:`attribute vec2 place;varying vec2 vPlace;void main(){vPlace=place;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      uniform float strength;uniform vec3 tint;uniform float time;varying vec2 vPlace;
      void main(){
        float across=1.-abs(vPlace.x*2.-1.);
        float beam=across*across*(3.-2.*across)*smoothstep(0.,.45,vPlace.y)*(.35+.65*vPlace.y)*(1.-smoothstep(.94,1.,vPlace.y));
        // Dual-frequency convection motes drift softly through the overhead spotlight cones.
        float drift=sin(vPlace.y*31.-time*.5+sin(vPlace.x*8.+time*.17)*1.9);
        float fineDrift=sin(vPlace.y*59.+time*.38+cos(vPlace.x*15.-time*.29)*1.4);
        float motes=(smoothstep(.60,.96,drift)*.7+smoothstep(.68,.98,fineDrift)*.45)*smoothstep(0.,.28,vPlace.y);
        beam*=1.+motes*.46+.06*sin(time*.33+vPlace.x*4.);
        gl_FragColor=vec4(tint*beam*strength,1.);
      }`}),h=new J(p,m);h.name=`Ceiling light shafts`,h.renderOrder=1,h.visible=!1,e.add(h,l);let g=new W(`#ffe9c6`),_=new W,v=new W(`#ffd675`);return{flashes:l,shafts:h,update(e,n,a,c,u=null){h.visible=!a,m.uniforms.time.value=a||c?0:e;let d=!a&&!c&&u?.boost>0?Math.min(1,u.boost):0;d>0&&u?.color?(_.set(u.color).lerp(v,.32),m.uniforms.tint.value.copy(g).lerp(_,d*.48),m.uniforms.strength.value=.105+.055*d):(m.uniforms.tint.value.copy(g),m.uniforms.strength.value=.105);let f=!1;if(!a&&!c)for(let a=0;a<t.length;a++){let o=t[a],s=E(n,e,o.x,o.team),l=Dc(a,e,s,c);if(r[a]=l,f||(f=l>0),l>0){if(u?.color&&(s>.16||d>.2)&&a%3!=0){let t=.5+.5*Math.sin(e*7.5-o.x*.35),n=a%3==2||t>.74&&d>.35?v:_.set(u.color),r=.32+.08*t;i[a*3]=r+(1-r)*n.r,i[a*3+1]=r+(1-r)*n.g,i[a*3+2]=r+(1-r)*n.b}else i[a*3]=.88,i[a*3+1]=.95,i[a*3+2]=1}}l.visible=f,f&&(o.needsUpdate=!0,s.needsUpdate=!0)},resize(e){c.uniforms.pixels.value=e},dispose(){for(let e of[a,c,p,m])e.dispose()}}}function kc(e,t,n){let r={value:1},i={value:new Kn(0,1,0,0)},a={value:new Kn(1,.78,.35,0)},o={value:1},s={value:0};return r.ball=i,r.pulse=a,r.pulseSide=o,r.outdoor=s,e.onBeforeCompile=e=>{e.uniforms.courtLacquer=r,e.uniforms.courtBoards=t,e.uniforms.basketGlow=n,e.uniforms.courtBall=i,e.uniforms.courtPulse=a,e.uniforms.courtPulseSide=o,e.uniforms.outdoorSheen=s,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vCourtPoint;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vCourtPoint=(modelMatrix*vec4(transformed,1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vCourtPoint;
uniform float courtLacquer;
uniform sampler2D courtBoards;
uniform vec4 basketGlow;
uniform vec4 courtBall;
uniform vec4 courtPulse;
uniform float courtPulseSide;
uniform float outdoorSheen;
float courtHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float courtSmoothNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);
  vec2 u=f*f*(3.-2.*f);
  return mix(mix(courtHash(i),courtHash(i+vec2(1.,0.)),u.x),
             mix(courtHash(i+vec2(0.,1.)),courtHash(i+vec2(1.,1.)),u.x),u.y);
}`).replace(`#include <opaque_fragment>`,`
        // 1.60: the banks light a pool over the court and leave the run-off darker.
        if(courtLacquer>0.0){
          float pool=smoothstep(.42,1.12,length(vCourtPoint.xz/vec2(17.,10.8)));
          outgoingLight*=mix(vec3(1.),vec3(.99,.94,.875)*mix(1.07,.67,pool),courtLacquer);
        }
        if(courtLacquer>0.0 && abs(vCourtPoint.x)<14. && abs(vCourtPoint.z)<7.5){
          vec3 eye=normalize(cameraPosition-vCourtPoint);
          vec3 bounce=reflect(-eye,vec3(0.,1.,0.));
          vec2 ceiling=vCourtPoint.xz+bounce.xz*(7.6/max(.075,bounce.y));
          vec2 cell=abs(mod(ceiling+vec2(3.1,3.4),vec2(6.2,6.8))-vec2(3.1,3.4));
          float strip=(1.-smoothstep(1.07,1.42,cell.x))*(1.-smoothstep(.03,.32,abs(cell.y-.22)));
          float halo=(1.-smoothstep(1.15,2.0,cell.x))*(1.-smoothstep(.1,.93,cell.y));
          float roof=(1.-smoothstep(15.,19.,abs(ceiling.x)))*(1.-smoothstep(10.,14.,abs(ceiling.y)));
          float fresnel=.055+.43*pow(1.-clamp(eye.y,0.,1.),2.);
          // View-angle maple board anisotropy and subtle paint-key micro-wear.
          float plankIdx=floor(vCourtPoint.z*9.5)+floor(vCourtPoint.x*1.15)*3.0;
          float plankHash=fract(sin(plankIdx*127.1+31.7)*43758.5453);
          float aniso=abs(eye.x)-abs(eye.z);
          float woodShift=(plankHash-.5)*(.045+.058*aniso);
          outgoingLight*=1.+woodShift*.72*courtLacquer;
          float paintWear=1.-.22*(1.-smoothstep(1.2,4.4,length(vec2(abs(vCourtPoint.x)-10.6,vCourtPoint.z*1.15))));
          float grain=clamp(.62+.45*diffuseColor.r,.62,1.)*paintWear;
          // Slight satin micro-sheen difference between open maple lanes and painted keys.
          float keyMask=(1.-smoothstep(4.6,5.8,abs(vCourtPoint.x-sign(vCourtPoint.x)*10.6)))*(1.-smoothstep(2.2,2.8,abs(vCourtPoint.z)));
          grain*=1.-.10*keyMask;
          vec3 reflected=vec3(1.,.91,.77)*roof*(.92*strip+.48*halo);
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
          // Live specular reflection of the basketball across the varnished maple.
          if(courtBall.w>0.001){
            vec2 ballDelta=vCourtPoint.xz-courtBall.xz;
            float ballH=max(.12,courtBall.y);
            float ballSpread=.22+.36*ballH;
            float ballSpot=exp(-dot(ballDelta,ballDelta)/(ballSpread*ballSpread));
            float ballFade=1./(1.+.65*ballH*ballH);
            vec3 ballTint=mix(vec3(1.,.54,.22),vec3(1.,.82,.36),clamp(courtBall.w-.5,0.,1.));
            outgoingLight+=ballTint*ballSpot*ballFade*fresnel*(.52*courtBall.w)*grain*courtLacquer;
          }
          // Club-color celebration wash anchored to the scored basket key.
          if(courtPulse.a>0.001){
            float endSign=courtPulseSide>=0.?1.:-1.;
            float keyZone=(1.-smoothstep(4.8,9.4,abs(vCourtPoint.x-endSign*10.8)))*(1.-smoothstep(2.6,6.0,abs(vCourtPoint.z)));
            outgoingLight+=courtPulse.rgb*courtPulse.a*(.12+.24*keyZone)*(.55+.45*fresnel)*courtLacquer;
          }
        } else if(outdoorSheen>0.0 && abs(vCourtPoint.x)<14.2 && abs(vCourtPoint.z)<7.7){
          vec3 eyeOut=normalize(cameraPosition-vCourtPoint);
          float graze=pow(1.-clamp(eyeOut.y,0.,1.),2.6);
          float centerLift=1.-smoothstep(.35,1.15,length(vCourtPoint.xz/vec2(15.5,9.2)));
          // Smooth bilinear multi-octave acrylic/asphalt micro-grain (no blocky cells) plus subtle key wear.
          float gritMed=courtSmoothNoise(vCourtPoint.xz*7.5)-.5;
          float gritFine=courtSmoothNoise(vCourtPoint.xz*24.0+vec2(17.3,9.1))-.5;
          float keyScuff=1.-smoothstep(1.3,4.2,length(vec2(abs(vCourtPoint.x)-10.5,vCourtPoint.z*1.1)));
          float tooth=1.+(gritMed*.026+gritFine*.022)*(1.+.32*keyScuff)*outdoorSheen;
          outgoingLight*=mix(.95,1.045,centerLift*outdoorSheen)*tooth;
          outgoingLight+=vec3(1.,.93,.82)*graze*(.082-.022*keyScuff)*outdoorSheen;
          // Subtle warm bounce glow under the live ball on sunlit outdoor acrylic.
          if(courtBall.w>0.001){
            vec2 bDelta=vCourtPoint.xz-courtBall.xz;
            float bH=max(.14,courtBall.y);
            float bSpread=.20+.32*bH;
            float bSpot=exp(-dot(bDelta,bDelta)/(bSpread*bSpread))/(1.+.85*bH*bH);
            outgoingLight+=vec3(1.,.64,.30)*bSpot*(.065+.09*graze)*courtBall.w*outdoorSheen;
          }
        }
        #include <opaque_fragment>`)},r}function Ac(e,t){let n=t.map(e=>{let t=[[e.torso,e.head,.19,e.kit.body],[e.head,e.head,.115,e.skin]];for(let{hip:n,knee:r,shoe:i,calfColor:a}of e.legs)t.push([i,r,.087,a],[r,n,.112,e.kit.shade]);for(let{arm:n,fore:r,wrist:i,armColor:a}of e.arms)t.push([n,r,.077,a],[r,i,.058,e.skin]);return{root:e.root,parts:t}}),r=n.reduce((e,t)=>e+t.parts.length,0),i=new Pn(1,1),a=new C().copy(i);i.dispose();function o(e,t){let n=new O(new Float32Array(r*t),t);return n.setUsage(_n),a.setAttribute(e,n),n}let s=o(`segmentStart`,4),c=o(`segmentEnd`,3),l=o(`segmentInk`,3),u=new yr({transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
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
      }`}),d=new J(a,u);return d.name=`Parquet athlete reflections`,d.frustumCulled=!1,d.renderOrder=-1,e.add(d),function(e){if(d.visible=e,!e)return;let t=0;for(let{root:e,parts:r}of n)if(e.visible)for(let[e,n,i,a]of r){let r=e.matrixWorld.elements,o=n.matrixWorld.elements;s.setXYZW(t,r[12],r[13],r[14],i),c.setXYZ(t,o[12],o[13],o[14]),l.setXYZ(t,a.r,a.g,a.b),t++}a.instanceCount=t;for(let e of[s,c,l])e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0}}var jc=new URL(`ball-leather-DTqUVSB2.webp`,import.meta.url).href,Mc=new URL(`ball-bonus-CaxLozmH.webp`,import.meta.url).href,Nc=new URL(`ball-relief-C_qsITaT.webp`,import.meta.url).href;function Pc(e){let t=new Uint8Array(18432);for(let n=0;n<48;n++){let r=Math.PI*((n+.5)/48-.5),i=Math.sin(r),a=Math.cos(r);for(let r=0;r<96;r++){let o=2*Math.PI*(r+.5)/96,s=a*Math.cos(o),c=a*Math.sin(o),l=Math.min(Math.abs(s),Math.abs(i),Math.abs(Math.abs(s)-.61-.14*i*i+.08*c)),u=q.clamp((l-.008)/.05,0,1),d=e?s>0==i>0?[234,182,80]:[22,139,126]:[201,99,47],f=4*(n*96+r);t[f]=43+(d[0]-43)*u,t[f+1]=29+(d[1]-29)*u,t[f+2]=23+(d[2]-23)*u,t[f+3]=255}}let n=new qr(t,96,48);return n.colorSpace=zr,n.wrapS=yt,n.magFilter=M,n.minFilter=ue,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Fc(e=!1,t){let n=Pc(e),r=new qr(new Uint8Array([128,128,128,255]),1,1);r.needsUpdate=!0;let i=new Y({map:n,bumpMap:r,roughness:.62,bumpScale:.0019});i.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      vec3 ballView=normalize(vViewPosition);
      float edge=pow(1.-clamp(dot(normal,ballView),0.,1.),2.);
      float overhead=smoothstep(-.25,.75,normal.y-.38*normal.x);
      // Subtle pebbled leather top highlight keeps spin readable under both sunlight and arena rigs.
      vec3 ballHalf=normalize(ballView+normalize(vec3(.26,.88,.38)));
      float pebbleSpec=pow(clamp(dot(normal,ballHalf),0.,1.),18.)*overhead;
      outgoingLight*=1.-.26*edge*(1.-overhead);
      outgoingLight+=vec3(.58,.35,.15)*edge*overhead+vec3(.20,.14,.09)*pebbleSpec;
      #include <opaque_fragment>`)};let a=new st;if(i.onBeforeRender=(e,t,n,r,i)=>{let o=i?.userData?.trueMatrixWorld;o&&n?.matrixWorldInverse&&(a.multiplyMatrices(n.matrixWorldInverse,o),i.normalMatrix.getNormalMatrix(a))},typeof document>`u`)return i.addEventListener(`dispose`,()=>{n.dispose(),r.dispose()}),i;let o=new Er,s=!1,c=o.load(e?Mc:jc,e=>{s||(e.colorSpace=zr,e.wrapS=yt,i.map=e,n.dispose(),i.needsUpdate=!0,t?.())}),l=o.load(Nc,e=>{s||(e.wrapS=yt,i.bumpMap=e,r.dispose(),i.needsUpdate=!0,t?.())});return i.addEventListener(`dispose`,()=>{s=!0,i.map===n&&n.dispose(),i.bumpMap===r&&r.dispose(),l.dispose(),c.dispose()}),i}function Ic(e,t,n,r){let i=new K,a=[],o=(e,t,n,r,i,o)=>a.push(new st().makeScale(r,i,o).setPosition(e,t,n));for(let e of[-1,1]){o(e*.115,.8,0,.043,.045,1.52),o(e*.18,.19,0,.045,.04,1.53);for(let t of[-1,1])o(e*.17,.47,t*.74,.055,.85,.055);o(0,.19,e*.74,.4,.045,.05)}let s=new Pe(new ft,new Y({color:`#88969a`,metalness:.58,roughness:.38}),a.length);a.forEach((e,t)=>s.setMatrixAt(t,e)),i.add(s);let c=Array.from({length:5},(e,a)=>{let o=new J(t,a===4?r:n);return o.position.set(0,kt,Ve(a)),o.rotation.set(.4,a*1.2,.37),i.add(o),o});return i.visible=!1,e.add(i),e=>{if(i.visible=!!e,!e)return;let t=e.nextLayout||e.layout;i.position.set(t.x,0,t.z),i.rotation.y=t.yaw;for(let t=0;t<5;t++)c[t].visible=!!e.nextLayout||t>=e.ball;return i.position}}var Lc=new URL(`jersey-folds-CrCMy_S8.webp`,import.meta.url).href,Rc=new Map;function zc(e,t){let n=Rc.get(e);if(!n){let t=new qr(new Uint8Array([128,128,128,255]),1,1);t.needsUpdate=!0,n={value:t,waiting:new Set},Rc.set(e,n),typeof document<`u`&&new Er().load(e,e=>{e.wrapS=yt,e.colorSpace=``,e.anisotropy=2,n.value=e,t.dispose();for(let e of n.waiting)e();n.waiting.clear()})}return t&&n.value.isDataTexture&&n.waiting.add(t),n}var Bc=e=>`{
        vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition);
        vec3 r1=cross(py,normal),r2=cross(normal,px);
        float area=dot(px,r1)*faceDirection;
        vec2 rise=${e};
        normal=normalize(abs(area)*normal-sign(area)*(rise.x*r1+rise.y*r2));
      }`,Vc=new URL(`athlete-faces-CvFn-vEM.webp`,import.meta.url).href,Hc=new URL(`athlete-complexion-Ca3PrKh-.webp`,import.meta.url).href,Uc=new WeakMap,Wc;function Gc(e){let t=e*e,n=new Float32Array(t),r=new Uint8Array(t*4),i=51254;function a(){return i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296}let o=(t,n)=>(n&e-1)*e+(t&e-1);for(let e=0;e<t;e++)n[e]=(a()-.5)*.1;for(let t=0;t<450;t++){let t=a()*e,r=a()*e,i=.65+a()*1.15;for(let e=-3;e<=3;e++)for(let a=-3;a<=3;a++){let s=Math.floor(t)+e,c=Math.floor(r)+a,l=((s-t)**2+(c-r)**2*.77)/(i*i);n[o(s,c)]-=.42*Math.exp(-l*1.9)}}for(let t=0;t<e;t++)for(let i=0;i<e;i++){let e=o(i,t),a=e*4;r[a]=128+Math.round(96*(n[o(i-1,t)]-n[o(i+1,t)])),r[a+1]=128+Math.round(96*(n[o(i,t-1)]-n[o(i,t+1)])),r[a+2]=Math.max(0,Math.min(255,Math.round(135+122*n[e]))),r[a+3]=255}return r}function Kc(e){if(Uc.has(e))return Uc.get(e);Wc??(Wc=Gc(128));let t=new qr(Wc,128,128);return t.wrapS=t.wrapT=yt,t.minFilter=ue,t.magFilter=M,t.generateMipmaps=!0,t.needsUpdate=!0,Uc.set(e,t),t}var qc={value:0};function Jc(e,t,n,r,i=1,a=`.30`,o=`0.`){e.uniforms.skinGrain={value:Kc(t)},e.uniforms.athleteSweat=qc,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vSkinSurface;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
      vSkinSurface=vec2(position.x+.71*position.z,position.y+.35*position.z)*${(i*16).toFixed(3)};`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D skinGrain; uniform float athleteSweat; varying vec2 vSkinSurface;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
      float exposedSkin=clamp(${n},0.,1.);
      float skinSheen=clamp(${r},0.,1.);
      float sweatFilm=clamp(athleteSweat,0.,1.)*(.45+.55*skinSheen);
      vec3 dermis=texture2D(skinGrain,vSkinSurface).rgb;
      float pore=dermis.b-.50;
      // 1.56: matte skin, 0.78-0.92; exertion adds a subtle sweat film under arena spots.
      float baseSkinRough=clamp(.86-.07*skinSheen-.10*pore,.78,.92)-${o};
      roughnessFactor=mix(roughnessFactor,clamp(baseSkinRough-.24*sweatFilm,.52,.92),exposedSkin);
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
      material.specularColor*=mix(1.,mix(.55,.85,skinSheen)+.34*sweatFilm+${o},exposedSkin);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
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
        if(sweatFilm>.01){
          vec3 sweatH=normalize(directionalLights[0].direction+skinView);
          float sweatSpec=pow(clamp(dot(normal,sweatH),0.,1.),28.)*smoothstep(-.1,.55,skinNoL);
          float sweatUp=clamp(dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz)*.65+.35,0.,1.);
          reflectedLight.directSpecular+=exposedSkin*sweatFilm*sweatSpec*sweatUp*.42*directionalLights[0].color;
        }
      #endif`)}var Yc={color:{value:new W(`#cfe5ff`)},strength:{value:.3},wrap:{value:.35}};function Xc(e){e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying float vAthleteHeight;`).replace(`#include <project_vertex>`,`#include <project_vertex>
      #ifdef USE_INSTANCING
        vAthleteHeight=(modelMatrix*instanceMatrix*vec4(transformed,1.)).y;
      #else
        vAthleteHeight=(modelMatrix*vec4(transformed,1.)).y;
      #endif`),e.uniforms.athleteRimColor=Yc.color,e.uniforms.athleteRimStrength=Yc.strength,e.uniforms.athleteWrap=Yc.wrap,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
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
      reflectedLight.indirectSpecular*=athleteFloor;
      // Warm parquet/stone court bounce catches the undersides of arms, chin and jersey hem.
      float athleteDown=clamp(-dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz),0.,1.);
      float athleteNearFloor=1.-smoothstep(.35,2.05,vAthleteHeight);
      reflectedLight.indirectDiffuse+=athleteDown*athleteNearFloor*vec3(.078,.058,.036)*material.diffuseColor;`).replace(`#include <opaque_fragment>`,`
      // 1.60: the back light comes from the roof rig, so it catches the top of a
      // shoulder and fades down the limb. An even outline reads as plastic.
      float athleteEdge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      athleteEdge*=athleteEdge;
      float athleteSky=clamp(dot(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz)*.62+.38,0.,1.);
      outgoingLight+=athleteEdge*athleteEdge*athleteSky*(.30+.70*diffuseColor.rgb)*athleteRimColor*athleteRimStrength;
      #include <opaque_fragment>`)}function Zc(e){if(e.userData.athleteLight)return e;e.userData.athleteLight=!0;let t=e.onBeforeCompile,n=e.customProgramCacheKey,r=n===p.prototype.customProgramCacheKey;return e.onBeforeCompile=function(e,n){t.call(this,e,n),Xc(e)},e.customProgramCacheKey=function(){return(r?t.toString():n.call(this))+`|athlete-light`},e}var Qc={strength:{value:.62}};function $c(e){e.uniforms.fabricSheenStrength=Qc.strength,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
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
        reflectedLight.indirectSpecular+=clothTint*pow(1.-clothNoV,3.6)*.24*irradiance;
      #endif`)}function el(e){if(e.userData.fabricSheen)return e;e.userData.fabricSheen=!0;let t=e.onBeforeCompile,n=e.customProgramCacheKey,r=n===p.prototype.customProgramCacheKey;return e.onBeforeCompile=function(e,n){t.call(this,e,n),$c(e)},e.customProgramCacheKey=function(){return(r?t.toString():n.call(this))+`|fabric-sheen`},e}var tl=new URL(`arm-muscles-AeCgGT9U.webp`,import.meta.url).href,nl=new URL(`leg-muscles-i0ktekB7.webp`,import.meta.url).href,rl=new URL(`arm-skin-BG_tpquY.webp`,import.meta.url).href,il=new URL(`leg-skin-CpdYOX0U.webp`,import.meta.url).href,al={arm:.06,leg:0};function ol(e,t,n,r,i){let{upper:a,lower:o}=F[t],s=al[t];e.uniforms.muscleRelief=r,e.uniforms.skinPhoto=i,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vBareLimb;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vBareLimb=position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D muscleRelief,skinPhoto; varying vec3 vBareLimb;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      vec3 bare=vec3(vBareLimb.x*${n?`-1.`:`1.`},vBareLimb.yz);
      float bareRadius=max(length(bare.xz),.004);
      // The angle jumps at the back of the limb; its slope on screen does not.
      vec3 bareX=dFdx(bare),bareY=dFdy(bare);
      vec2 ringStep=vec2(bare.x*bareX.z-bare.z*bareX.x,bare.x*bareY.z-bare.z*bareY.x)/bareRadius;
      vec2 boneStep=vec2(bareX.y,bareY.y);
      const float muscleSpan=${(a+o+s).toFixed(4)};
      vec2 muscleUV=vec2(atan(bare.z,bare.x)/6.2831853,(bare.y+${(a+o).toFixed(4)})/muscleSpan);
      vec2 muscleX=vec2(ringStep.x/(6.2831853*bareRadius),boneStep.x/muscleSpan);
      vec2 muscleY=vec2(ringStep.y/(6.2831853*bareRadius),boneStep.y/muscleSpan);
      vec3 muscle=textureGrad(muscleRelief,muscleUV,muscleX,muscleY).rgb*2.-1.;
      // Pigment, knees, elbows and veins, relative to this player's own tone.
      vec3 pigment=(textureGrad(skinPhoto,muscleUV,muscleX,muscleY).rgb-128./255.)*1.2;
      float muscleShow=1.-.6*knit;
      // Blood shows in the bellies, and less light reaches the grooves.
      diffuseColor.rgb*=exp(muscleShow*(1.35*pigment+(muscle.b>0.?.09:.25)*muscle.b*vec3(.78,1.,1.10)));`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      // A steep groove would read as a cut, so slopes level off as they grow.
      float muscleSlope=length(muscle.rg);
      ${Bc(`(muscle.r*ringStep+muscle.g*boneStep)*1.3/(1.+4.*muscleSlope*muscleSlope)*muscleShow`)}`)}function sl(e,t,n,r,i,a,o,s){return e.customProgramCacheKey=()=>`athlete-limb-`+t+`-`+r+`-`+!!a,e.onBeforeCompile=(e,c)=>{let l=`
      attribute vec4 bendRotation;
      attribute vec4 limbWeight;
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
      // Joints keep nearly the same width in every build; bellies carry it.
      float girthAt(){ return 1.+(limbStyle.w-1.)*2.*limbWeight.w; }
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
        float span=${F.arm.elbowBlend}, y=p.y-hinge.y;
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
        if(abs(p.y-hinge.y)>=${F.arm.elbowBlend} || bendRotation.w>.999)return turnLimb(n);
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
`+l).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vec3 hinge=vec3(0.,${t},0.);
        transformed.xz*=(1.+muscleGain*muscleProfile(position.y).x)*girthAt();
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
          diffuseColor.rgb*=mix(vec3(1.),vec3(.22,.36,.39),stamp*.85*(1.-knit));`)),r&&(e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vLimbSkin;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vLimbSkin;`),Jc(e,c,`vLimbSkin.x`,`vLimbSkin.y`,1,`.22`,`.17`),e.vertexShader=e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
          vec2 profile=muscleProfile(position.y);
          vec2 stretch=(1.+muscleGain*profile.x)*girthAt();
          objectNormal.xz/=stretch;
          objectNormal.y-=dot(objectNormal.xz,position.xz*muscleGain*profile.y*girthAt());
          objectNormal=${n?`collarAnchor(elbowNormal(vec3(position.x*stretch.x,position.y,position.z*stretch.y),objectNormal,vec3(0.,${t},0.)))`:`turnLimb(objectNormal)`};`).replace(`#include <color_vertex>`,`#include <color_vertex>
          float jointWarmth=1.-smoothstep(.012,.095,abs(position.y-float(${t})));
          vec3 skin=instanceColor.rgb*mix(vec3(1.),vec3(1.035,.94,.91),jointWarmth);
          float sleeve=step(.001,distance(limbStyle.rgb,instanceColor.rgb))*limbWeight.y;
          // Damp shoulder caps and the ridge of the forearm pick up broader highlights.
          // The knit sleeve remains rough, including around a flexing elbow.
          float shoulder=1.-smoothstep(.04,.21,abs(position.y+.045));
          float extensor=smoothstep(.05,.90,abs(normal.z))*(1.-shoulder);
          vLimbSkin=vec2(1.-step(.5,sleeve),${n?`clamp(.25+.65*shoulder+.34*extensor,0.,1.)`:`.24+.27*extensor`});
          vColor.rgb=color.rgb*skin;
          vSleeve=vec4(color.rgb*limbStyle.rgb,sleeve);`),ol(e,n?`arm`:`leg`,a,o,s),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec4 vSleeve;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec4 vSleeve;`).replace(`#include <color_fragment>`,`#include <color_fragment>
          float knitEdge=max(.02,fwidth(vSleeve.a));
          float knit=smoothstep(.5-knitEdge,.5+knitEdge,vSleeve.a);
          diffuseColor.rgb=mix(diffuseColor.rgb,vSleeve.rgb,knit);`))},e}function cl(e,t,n){let r=new O(new Float32Array(t*4),4).setUsage(_n);for(let e=0;e<t;e++)r.setW(e,1);e.setAttribute(`bendRotation`,r),e.setAttribute(`limbStyle`,new O(new Float32Array(t*4),4));let i=e.userData.hinge,a=e.userData.limb===`arm`,o;if(a){let n=new O(new Float32Array(t*4),4).setUsage(_n);for(let e=0;e<t;e++)n.setW(e,1);e.setAttribute(`inverseShoulder`,n),e.setAttribute(`shoulderInk`,new O(new Float32Array(t),1)),o=new St(te())}let s=sl(new Y({vertexColors:!0,roughness:.83}),i,a,!0,o,e.userData.mirrored,zc(a?tl:nl,n),zc(a?rl:il,n)),c=sl(new ye({depthPacking:wr}),i,a,!1);return s.addEventListener(`dispose`,()=>{c.dispose(),o?.dispose()}),{material:s,depth:c}}var{width:ll,length:ul,depth:dl}=F.hand,fl=[.72,.98,.58],pl=[.2,.46,.62],ml=[1,.84,.95,1.05,1.16],hl=[-.1,-.13,-.02,.1,.22],gl=Ni.digits.map(({joints:e,radius:t},n)=>{let r=e.map(([e,t,n])=>new U(e*ll,t*ul,n*dl)),i=r[1].clone().sub(r[0]).normalize();return{points:r,radius:t,axis:(n?i.cross(new U(0,0,1)):i.cross(r[3].clone().sub(r[1]))).normalize(),bend:n?fl:pl}}),_l=new U;function vl(e,t,n,r,i){let{points:a,axis:o,bend:s}=gl[t];for(let t=2;t>=0;t--){let i=n[t]*s[t]*r;i&&e.copy(_l.copy(e).sub(a[t]).applyAxisAngle(o,i)).add(a[t])}let c=n[0]*i*hl[t];if(c){let t=Math.cos(c),n=Math.sin(c),r=e.x-a[0].x,i=e.y-a[0].y;e.x=a[0].x+t*r-n*i,e.y=a[0].y+n*r+t*i}return e}var yl=e=>`vec3(${e.x.toFixed(5)},${e.y.toFixed(5)},${e.z.toFixed(5)})`,bl=(e,t,n)=>`const ${t} ${e}[${n.length}]=${t}[${n.length}](${n.join(`,`)});`,xl=`
  attribute vec4 digitSkin;
  attribute float wristFlex;
  attribute vec4 fingerCurl;
  attribute vec2 thumbSpread;
  attribute vec4 inverseWrist;
  ${bl(`HAND_JOINT`,`vec3`,gl.flatMap(e=>e.points.slice(0,3).map(yl)))}
  ${bl(`HAND_AXIS`,`vec3`,gl.map(e=>yl(e.axis)))}
  ${bl(`HAND_BEND`,`vec3`,gl.map(e=>`vec3(${e.bend.map(e=>e.toFixed(3))})`))}
  ${bl(`HAND_OPEN`,`float`,hl.map(e=>e.toFixed(3)))}
  vec3 turnAbout(vec3 p,vec3 k,float a){float c=cos(a);return p*c+cross(k,p)*sin(a)+k*dot(k,p)*(1.-c);}
  vec3 openDigit(vec3 p,float a){float c=cos(a),s=sin(a);return vec3(c*p.x-s*p.y,s*p.x+c*p.y,p.z);}
  vec3 turnHand(vec3 p,vec4 q){return p+2.*cross(q.xyz,cross(q.xyz,p)+q.w*p);}`,Sl=`
  float handSide=digitSkin.x<0.?-1.:1.;
  int digit=int(abs(digitSkin.x)+.5)-1;
  float digitCurl=digit==0?thumbSpread.x:digit==1?fingerCurl.x:digit==2?fingerCurl.y:digit==3?fingerCurl.z:fingerCurl.w;
  vec3 digitBend=digitSkin.yzw*HAND_BEND[digit]*digitCurl;
  float digitOpen=digitSkin.y*thumbSpread.y*HAND_OPEN[digit];
  objectNormal.x*=handSide;
  objectNormal=openDigit(turnAbout(objectNormal,HAND_AXIS[digit],digitBend.x+digitBend.y+digitBend.z),digitOpen);
  objectNormal.x*=handSide;
  vec4 wq=normalize(mix(vec4(0.,0.,0.,1.),inverseWrist,wristFlex));
  objectNormal=turnHand(objectNormal,wq);`,Cl=`
  transformed.x*=handSide;
  for(int j=2;j>=0;j--){
    vec3 joint=HAND_JOINT[digit*3+j];
    transformed=joint+turnAbout(transformed-joint,HAND_AXIS[digit],digitBend[j]);
  }
  vec3 knuckle=HAND_JOINT[digit*3];
  transformed=knuckle+openDigit(transformed-knuckle,digitOpen);
  transformed.x*=handSide;
  transformed=turnHand(transformed,wq);`,wl=()=>({curls:new Float32Array(5).fill(.2),spread:.1}),Tl=gl.map(({points:e,radius:t},n)=>{let r=[],i=(n,i,a,o,s)=>r.push({rest:e[n].clone().lerp(e[i],a),weights:o,skin:t*s*.92});return n?(i(0,1,.55,[1,0,0],1),i(0,1,1,[1,.5,0],1),i(1,2,.5,[1,1,0],.94),i(2,3,.15,[1,1,1],.92),i(2,3,.6,[1,1,1],.86),i(2,3,1,[1,1,1],.55)):(i(0,1,.9,[1,.3,0],1.25),i(1,2,.45,[1,1,0],1.05),i(2,3,.1,[1,1,.6],1),i(2,3,.6,[1,1,1],.95),i(2,3,1,[1,1,1],.7)),r}),El=new U,Dl=new U,Ol=new U(1,1,1),kl=e=>Math.hypot((e.x-Dl.x)*Ol.x,(e.y-Dl.y)*Ol.y,(e.z-Dl.z)*Ol.z);function Al(e,t,n,r){let i=1/0;for(let{rest:a,weights:o,skin:s}of Tl[e])i=Math.min(i,kl(vl(El.copy(a),e,o,t,n))-r-s);return i}var jl=-.42,Ml=.86,Nl=.34,Pl=6,Fl=new Float32Array(5);function Il(e,t,n){let r=1.28/Pl,i=r=>Al(e,r,t,n),a=(e,t)=>{for(let n=0;n<7;n++){let n=(e+t)*.5;i(n)<0?t=n:e=n}return e},o=jl,s=i(jl);if(s<0)return jl;for(let e=1;e<=Pl;e++){let t=jl+r*e,n=i(t);if(n<0)return a(t-r,t);if(n>=s)break;s=n,o=t}let c=Math.max(jl,o-r),l=c,u=Math.min(Ml,o+r);for(let e=0;e<7;e++){let e=l+(u-l)/3,t=u-(u-l)/3;i(e)<i(t)?u=t:l=e}return i(l)<0?a(c,l):l}function Ll(e,t,n=0,r=null,i=1,a=0,o=null,s=1/0){e.spread=t.spread;let c=!1,l=0;r&&(Dl.set(r.x*i,r.y,r.z),o?Ol.copy(o):Ol.set(1,1,1),El.set(-.01*ll,-.145*ul,.02*dl),l=q.smoothstep(Dl.z,-.09,-.05),c=l>0&&kl(El)<a+.12);for(let e=0;e<5;e++){let r=t.curl*ml[e]*(e?1:.8)+(e?n*(.04+.05*e):0),i=r;if(c){let n=Il(e,t.spread,a),o=Al(e,n,t.spread,a);i+=(n-r)*l*(1-q.smoothstep(o,.014,.055))}Fl[e]=i}for(let t=0;t<5;t++){let n=Fl[t];t>1&&(n=Math.min(n,Fl[t-1]+Nl)),t&&t<4&&(n=Math.min(n,Fl[t+1]+Nl)),e.curls[t]+=(n-e.curls[t])*(1-Math.exp(-s*(n<e.curls[t]&&c?1e4:22)))}return e}var Rl=(e,t,n,r)=>{let{rest:i,weights:a,skin:o}=Tl[e][t],s=vl(i.clone(),e,a,n,.1);return s.z+=r*o,s},zl=[1,2,3,4],Bl=([e,t,n])=>new U(e*ll,t*ul,n*dl),Vl=[[0,.002,.018],[0,.002,-.018],[.001,.055,.022],[.001,.055,-.022]].map(Bl).concat([1,2,3].map(e=>Rl(0,e,jl*.9,1)),[1,2,3].map(e=>Rl(0,e,jl*.9,-1))),Hl=[[0,-.038,.0238],[-.026,-.04,.033],[.028,-.045,.0235],[0,-.055,.0207],[0,-.07,.0187],[-.026,-.075,.0245],[.03,-.07,.0227],[-.03,-.095,.0241],[-.009,-.1,.0243],[.013,-.098,.0231],[.034,-.088,.0227]].map(Bl).concat(zl.flatMap(e=>[1,3,5].map(t=>Rl(e,t,jl*.9,1))),Vl),Ul=[[0,-.038,-.0166],[0,-.07,-.0115],[-.026,-.075,-.0078],[.03,-.07,-.0035],[-.009,-.1,-.0062],[.013,-.098,-.0052]].map(Bl).concat(zl.flatMap(e=>[1,3,5].map(t=>Rl(e,t,.35,-1))),Vl),Wl=(e,t,n)=>Math.max(t,Math.min(n,e));function Gl(e,t){let n=3.1+t%5*.47,r=Math.floor(e/n),i=e-r*n-(1.9+t%3*.61),a=(r+t)%7==0,o=e=>e>=0&&e<=.14?Math.sin(Math.PI*e/.14):0;return Wl(o(i)+(a?o(i-.2):0),0,1)}function Kl(e){let{side:t,shotSide:n,shooting:r,lift:i,form:a,dribbling:o,pushBeat:s,receiving:c,reception:l,defending:u,rest:d,gathering:f}=e,p=.2+.05*d,m=.12*d;if(u&&(p=.3,m=.42),o&&(t===e.dribbleSide?(p=.34+.38*s,m=.22*(1-s)):(p=.26,m=.3)),f||r){if(t===n)p=r?.24*(1-(a?.recovery||0))+.18:.45+.5*i,m=r?.05+.25*(a?.snap||0)*(1-(a?.recovery||0)):.18*(1-i);else{let e=(a?.guide??1)*(1-(a?.guideLeave||0));p=.3+.4*e,m=.16+.12*e}}if(c&&l?.weight>0){let e=Wl(1-l.weight,0,1);m=.85*l.weight+.15,p=.12+.7*e}return{curl:Wl(p,0,1),spread:Wl(m,0,1)}}function ql(e,t,n,r){return{x:Wl(-e*45e-5-n*.004,-.008,.008)-r*.003,z:Wl(-t*45e-5,-.008,.008)+r*.004}}function Jl(e,t,n){let r=1-Math.exp(-n/.09);return{x:e.x+(t.x-e.x)*r,z:e.z+(t.z-e.z)*r}}function Yl(e,t,n,r){return r?0:(e||0)*.034*.5*t*(1-n)}var Xl=(e,t,n)=>{let r=1-Math.exp(-n/.07);return{curl:e.curl+(t.curl-e.curl)*r,spread:e.spread+(t.spread-e.spread)*r}},Zl=Object.freeze({league:{backdrop:{gain:.8,tint:`#f3e9e6`,haze:`#151c27`,hazeAlpha:.26},athleteEnv:.42,exposure:1.1,key:1.52,sky:1.42,rim:`#cfe5ff`,rimStrength:.46,env:{top:`#202c3a`,bottom:`#0d1218`,strip:`#fff1da`,level:4.2,strips:4,height:.62}},dock:{backdrop:{gain:.93,tint:`#fff4e6`,haze:`#bccfd8`,hazeAlpha:.4},athleteEnv:.55,exposure:1.06,key:1.1,sky:1.3,rim:`#fff1d6`,rimStrength:.22,env:{top:`#9fbccb`,bottom:`#4a5658`,strip:`#fff5e2`,level:2.4,strips:3,height:.42}},dusk:{backdrop:{gain:.88,tint:`#ffd6c4`,haze:`#d7a2a6`,hazeAlpha:.44},athleteEnv:.5,exposure:1.06,key:1.1,sky:1.3,rim:`#ffd2b5`,rimStrength:.3,env:{top:`#c59aa8`,bottom:`#4b4250`,strip:`#ffc896`,level:2.6,strips:3,height:.3}},valley:{backdrop:{gain:.94,tint:`#fff3e0`,haze:`#d2dde2`,hazeAlpha:.34},athleteEnv:.55,exposure:1.03,key:1.06,sky:1.12,rim:`#fff0d4`,rimStrength:.22,env:{top:`#b9cfdc`,bottom:`#6b604c`,strip:`#fff0d4`,level:2.2,strips:3,height:.45}},street:{backdrop:{gain:.86,tint:`#e4ebff`,haze:`#596d8a`,hazeAlpha:.3},athleteEnv:.38,exposure:1.1,key:1.2,sky:1.9,rim:`#c8e6ff`,rimStrength:.32,env:{top:`#3d5271`,bottom:`#272c33`,strip:`#ffe2b8`,level:3.4,strips:4,height:.4}},harbor:{backdrop:{gain:.9,tint:`#fff0dc`,haze:`#93a8bd`,hazeAlpha:.36},athleteEnv:.4,exposure:1.1,key:1.16,sky:1.65,rim:`#ffe7c2`,rimStrength:.32,env:{top:`#435b78`,bottom:`#2a3138`,strip:`#ffd7a1`,level:3.4,strips:4,height:.38}},roof:{backdrop:{gain:.9,tint:`#ffe4da`,haze:`#d69a8c`,hazeAlpha:.4},athleteEnv:.5,exposure:1.1,key:1.14,sky:1.62,rim:`#bfe0ff`,rimStrength:.3,env:{top:`#8e86a6`,bottom:`#3e4352`,strip:`#ffe3c0`,level:2.8,strips:4,height:.3}},promenade:{backdrop:{gain:.9,tint:`#ffe9d8`,haze:`#c9ced4`,hazeAlpha:.42},athleteEnv:.45,exposure:1.08,key:1.18,sky:1.58,rim:`#ffd8a8`,rimStrength:.38,env:{top:`#36587a`,bottom:`#29333e`,strip:`#ffe1b3`,level:3.3,strips:4,height:.38}},galilee:{backdrop:{gain:.86,tint:`#ffefdc`,haze:`#4c4139`,hazeAlpha:.3},athleteEnv:.44,exposure:1.09,key:1.21,sky:1.52,rim:`#d9ecff`,rimStrength:.44,env:{top:`#2b2622`,bottom:`#121417`,strip:`#fff0d6`,level:4,strips:4,height:.58}}});function Ql({mode:e,roof:t,venue:n}){return t?`roof`:n?.promenade?`promenade`:n?.galilee?`galilee`:n?.harbor?`harbor`:n?.type===`street`?`street`:n?`valley`:e===`glass`?`dusk`:e===`rush`?`dock`:`league`}var $l=Object.freeze({floor:.32,ball:.54,metal:.5,glass:.22});function eu(e,t,n){if(e.envMap!==t){let n=!e.envMap!=!t;e.envMap=t,n&&(e.needsUpdate=!0)}e.isMeshPhongMaterial?(e.combine=2,e.reflectivity=n):e.envMapIntensity=n}function tu(e){let t=new Ht,n=[],r=[],i=new $n(40,24,12),a=new W(e.top),o=new W(e.bottom),s=new W,c=i.attributes.position,l=new Float32Array(c.count*3);for(let e=0;e<c.count;e++){let t=q.smoothstep(c.getY(e)/40,-.25,.55);s.copy(o).lerp(a,t).toArray(l,e*3)}i.setAttribute(`color`,new N(l,3));let u=new P({vertexColors:!0,side:1,fog:!1,toneMapped:!1});t.add(new J(i,u)),n.push(i),r.push(u);let d=new ft(22,1.2,2.6),f=new P({color:new W(e.strip).multiplyScalar(e.level),fog:!1,toneMapped:!1});n.push(d),r.push(f);for(let n=0;n<e.strips;n++){let r=new J(d,f),i=(n-(e.strips-1)/2)*12;r.position.set(0,40*e.height,i),r.lookAt(0,0,i*.4),t.add(r)}return{scene:t,dispose(){for(let e of n)e.dispose();for(let e of r)e.dispose()}}}function nu(e,t=64){let n=new Map;function r(r){let i=n.get(r);if(i)return i;let a=performance.now(),o=tu((Zl[r]||Zl.league).env),s=new ca(e),c=s.fromScene(o.scene,0,.1,100,{size:t});return s.dispose(),o.dispose(),i={texture:c.texture,target:c,ms:performance.now()-a},n.set(r,i),i}return{get:r,dispose(){for(let{target:e}of n.values())e.dispose();n.clear()}}}function ru(e,t,n,r){let i=e.shadowMap;i.enabled=!0,t.shadow.intensity=n?r:0,i.autoUpdate=!!n,n&&(i.needsUpdate=!0)}var iu=.88,au=.78;function ou(e,t,n,r,i=e.length){for(let e=0;e<i;e++)r[e].x=0,r[e].z=0;for(let a=0;a<i;a++){let o=e[a];for(let s=a+1;s<i;s++){let i=e[s],c=i.x-o.x,l=i.z-o.z,u=Math.hypot(c,l),d=a===t||s===t||n(a)||n(s)?iu:au;if(u>=d)continue;u<1e-4?(c=1,l=0):(c/=u,l/=u);let f=d-u,p=a===t?0:s===t?1:.5,m=1-p;r[a].x-=c*f*p,r[a].z-=l*f*p,r[s].x+=c*f*m,r[s].z+=l*f*m}}return r}var su=new st,cu=new st,lu=new U;function uu(e,t,n,r){t.updateMatrix(),su.makeRotationFromQuaternion(n.quaternion).transpose(),lu.set(F.halfBelt*r/(.335*t.scale.x),1,.9*F.beltDepth),cu.copy(t.matrix).scale(lu),e.copy(t.matrix).invert().multiply(su).multiply(cu)}var du=`
        vec2 t=clamp((vec2(abs(position.x),position.y)-vec2(.10,-.22))/vec2(.31,.57),0.,1.);
        // Keep the central neck column anchored under the skull while the outer straps follow shoulder travel.
        float neckLock=smoothstep(.46,.56,position.y)*(1.-smoothstep(.11,.25,abs(position.x)));
        vec2 influence=t*t*(3.-2.*t)*vec2(1.-neckLock,1.);
        vec2 slope=6.*t*(1.-t)/vec2(.31,.57)*vec2(1.-neckLock,1.);
        vec3 gradient=vec3(sign(position.x)*slope.x*influence.y,influence.x*slope.y,0.);
        vec3 travel=position.x<0.?jerseyShoulders[0]:jerseyShoulders[1];
        // The lowest rows sit inside the shorts even when the chest rolls.
        // Across the abdomen the cloth gradually takes on the ribcage rotation.
        float q=clamp((position.y+.168)/.39,0.,1.);
        float hem=1.-q*q*(3.-2.*q);
        vec3 delta=(jerseyWaist*vec4(position,1.)).xyz-position;`;function fu(e,t,n,r){e.uniforms.jerseyShoulders={value:t},e.uniforms.jerseyWaist={value:n},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
    uniform vec3 jerseyShoulders[2];
    uniform mat4 jerseyWaist;`),e.vertexShader=r?e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>${du}
        mat3 stretch=mat3(1.)+(mat3(jerseyWaist)-mat3(1.))*hem;
        stretch[0]+=travel*gradient.x;
        stretch[1]+=travel*gradient.y-delta*(6.*q*(1.-q)/.39);
        // Cofactors rotate the normal with the same local cloth deformation.
        objectNormal=objectNormal.x*cross(stretch[1],stretch[2])
                    +objectNormal.y*cross(stretch[2],stretch[0])
                    +objectNormal.z*cross(stretch[0],stretch[1]);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        transformed+=delta*hem+travel*(influence.x*influence.y);`):e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>${du}
        transformed+=delta*hem+travel*(influence.x*influence.y);`)}function pu(e,t){e.uniforms.clothFolds=t,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D clothFolds;`).replace(`#include <color_fragment>`,`#include <color_fragment>
      vec2 foldUV=vec2(vMapUv.x,(vMapUv.y-.035)/.925);
      float foldShow=(1.-step(.5,vNeckSkin))*(1.-smoothstep(.955,.965,vMapUv.y))*(1.-.45*smoothstep(.42,.75,foldUV.y));
      vec3 fold=texture2D(clothFolds,foldUV).rgb*2.-1.;
      vec2 foldStep=vec2(dFdx(foldUV.y),dFdy(foldUV.y))*.47;
      vec2 foldTurn=vec2(dFdx(foldUV.x),dFdy(foldUV.x))*.91;
      diffuseColor.rgb*=1.+foldShow*(fold.b>0.?.06:.20)*fold.b;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      ${Bc(`(fold.r*foldTurn+fold.g*foldStep)*.80*foldShow`)}`)}function mu(e){let t=[new U,new U],n=new st,r=new Y({vertexColors:!0,roughness:.86});r.onBeforeCompile=(r,i)=>{r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
varying float vNeckSkin;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
        vNeckSkin=1.-step(.0001,distance(uv,vec2(.5,.994)));`),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vNeckSkin;`),Jc(r,i,`vNeckSkin`,`.37`,.6),pu(r,e),fu(r,t,n,!0)};let i=new ye({depthPacking:wr});return i.onBeforeCompile=e=>fu(e,t,n,!1),i.customProgramCacheKey=()=>`moving-jersey-depth`,{material:r,depth:i,shoulders:t,waist:n}}var hu=.123,gu=.198,{halfHips:_u,waistRise:vu,halfBelt:yu,beltDepth:bu}=F;function xu(e){let t=e?Pi.portrait:Pi.court,n=Float32Array.from(t.points,e=>e*1e-4),r=n.slice();for(let e=0;e<n.length;e+=3){let t=n[e],i=n[e+1],a=n[e+2],o=q.smoothstep(-i,.045,.345),s=q.smoothstep(-i,.1,.26);if(o>0){let i=q.smoothstep(Math.abs(t),.085,.225),c=+(a>0);n[e]=t*(1-(.052*s+.018*(1-s))*o*i),r[e]=t*(1+(.024*s-.012*(1-s))*o*i),n[e+2]=r[e+2]=a*(c?1+.056*s*o:1-.042*o)}}let i=_u/hu,a=yu/gu,o=new Int8Array(t.normals);for(let e=0;e<n.length;e+=3){let t=q.smoothstep(n[e+1],-.18,.005),r=i+(a-i)*t,s=1-(1-bu)*t;n[e]*=r,n[e+1]+=vu*t,n[e+2]*=s,n[e+1]<-.18&&(n[e+1]=-.18+(n[e+1]+.18)*.84);let c=o[e]/r,l=o[e+2]/s,u=Math.hypot(c,o[e+1],l)||1;o[e]=Math.round(127*c/u),o[e+1]=Math.round(127*o[e+1]/u),o[e+2]=Math.round(127*l/u)}let s=new R;return s.setAttribute(`position`,new N(n,3)),s.setAttribute(`normal`,new qn(o,3,!0)),s.setAttribute(`pattern`,new N(r,3)),s.setAttribute(`cloth`,new It(t.cloth,4,!0)),s.setIndex(t.indices),s}function Su(e,t,n,r){for(let n of[`leftHip`,`rightHip`]){let r=new O(new Float32Array(t*4),4).setUsage(_n);for(let e=0;e<t;e++)r.setW(e,1);e.setAttribute(n,r)}e.setAttribute(`piping`,new O(new Float32Array(t*4),4)),e.setAttribute(`panelColor`,new O(new Float32Array(t*3),3));let i=new gn(n);i.wrapS=i.wrapT=yt;let a={value:0};function o(){i.needsUpdate=!0,a.value=1,r?.()}n.naturalWidth?(i.needsUpdate=!0,a.value=1):n.complete||n.addEventListener(`load`,o,{once:!0});function s(e,t){return e.customProgramCacheKey=()=>`rim-shorts-`+t,e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec4 leftHip, rightHip, cloth;
        attribute vec4 piping;
        vec3 rotatedDelta(vec3 p, vec4 q) {
          return 2.0 * cross(q.xyz, cross(q.xyz, p) + q.w * p);
        }`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
          transformed.x *= mix(piping.w, 1.0, clamp(cloth.x+cloth.y,0.0,1.0));
          transformed += cloth.x * rotatedDelta(position - vec3(-${_u},0.,0.), leftHip)
                       + cloth.y * rotatedDelta(position - vec3( ${_u},0.,0.), rightHip);`),t&&(e.uniforms.knitGrain={value:i},e.uniforms.knitReady=a,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
            attribute vec3 panelColor, pattern;
            varying vec3 vCut, vStripe, vPanel;`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
          objectNormal += cloth.x * rotatedDelta(normal,leftHip) + cloth.y * rotatedDelta(normal,rightHip);`).replace(`#include <color_vertex>`,`#include <color_vertex>
          vCut=pattern;
          vStripe=piping.rgb;
          vPanel=panelColor*cloth.w;
          vColor.rgb=instanceColor.rgb*cloth.w;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
            uniform sampler2D knitGrain;
            uniform float knitReady;
            varying vec3 vCut, vStripe, vPanel;`).replace(`#include <color_fragment>`,`#include <color_fragment>
            // Printed from the flat cutting pattern so it moves with the leg.
            float flank=abs(vCut.x);
            float taper=smoothstep(.015,.355,-vCut.y);
            float cut=flank-mix(.180,.149,taper)+.004*sin(6.283*taper);
            float aa=max(.0012,fwidth(cut));
            float panel=smoothstep(-aa,aa,cut);
            float stitch=1.-smoothstep(.0016-aa,.0016+aa,abs(cut));
            // Widen the inserts toward the split hem to continue the jersey side panels.
            float stripeWidth=mix(.016,.039,taper);
            float inset=1.-smoothstep(stripeWidth-aa,stripeWidth+aa,abs(cut-.010-stripeWidth));
            float height=vCut.y+.358-.017*smoothstep(.19,.224,flank);
            float hemAA=max(.001,fwidth(height));
            float hem=1.-smoothstep(.006-hemAA,.006+hemAA,abs(height-.012));
            float belt=smoothstep(-.004,.004,vCut.y);
            diffuseColor.rgb=mix(diffuseColor.rgb,vPanel,panel*(1.-belt))*(1.-.12*belt);
            diffuseColor.rgb=mix(diffuseColor.rgb,vStripe,max(hem,inset*(1.-belt)));
            diffuseColor.rgb=mix(diffuseColor.rgb,mix(vStripe,vec3(.82),.55),stitch*(1.-belt));
            // Follow the fabric's original panel coordinates through both hips.
            vec2 clothUV=vec2(.50+1.64*vCut.x+.42*vCut.z,.08+2.45*(vCut.y+.333));
            float relief=texture2D(knitGrain,clothUV).g-.5;
            diffuseColor.rgb*=1.+.64*relief*knitReady*(1.-belt);
            float elastic=.5+.5*cos(900.*vCut.x);
            float rows=min(abs(vCut.y-.008),abs(vCut.y-.026));
            float seam=1.-smoothstep(.0007,.0017+fwidth(vCut.y),rows);
            diffuseColor.rgb*=1.-belt*(.11*elastic*(1.-smoothstep(.0005,.004,fwidth(vCut.x)))
                                     +.13*seam*(1.-smoothstep(.001,.005,fwidth(vCut.y))));`))},e}let c=s(new Y({roughness:.88,side:2}),!0),l=s(new ye({depthPacking:wr}),!1);return c.addEventListener(`dispose`,()=>{n.removeEventListener(`load`,o),i.dispose(),l.dispose()}),{material:c,depth:l}}var Cu=e=>Math.max(0,Math.min(1,e)),wu=(e,t,n)=>{let r=Cu((e-t)/(n-t));return r*r*(3-2*r)},Tu=(e,t,n)=>{let r=(e-t)/n;return Math.abs(r)>=1?0:(1-r*r)**2};function Eu(e,t,n,r){let i=Math.hypot(t,r),a=wu(r/Math.max(i,1e-4),-.35,.65);if(e===`arm`){let e=wu(t/Math.max(i,1e-4),-.35,.45),o=Tu(n,-.065,.086)*(1-wu(n,.005,.022))*e,s=Tu(n,-.191,.102),c=Tu(n,-.421,.088),l=Tu(n,-.306,.112);return[t*(1+.045*o+.012*s-.05*l+.015*c),n,r*(1+.03*o+(.014+.047*a)*s-.035*l+.01*c)]}if(e===`leg`){let e=Tu(n,-.263,.13),i=Tu(n,-.568,.088);return[t*(1+.022*e+.03*i),n,r*(1+(.046*a-.012*(1-a))*e+(.034*(1-a)-.012*a)*i)]}return[t,n,r]}function Du(e,t,n){let r=Tu(t,-.06,.125),i=Tu(t,.18,.175),a=wu(n,-.035,.08),o=Tu(t,-.09,.152);return[e*(1-.008*r+.012*i+.085*o),t,n*(1-.026*r+.06*o-(.018+.014*a)*i)]}function Ou(e,t){let n=e.getAttribute(`position`),r=e.getAttribute(`normal`),i=1e-4;for(let e=0;e<n.count;e++){let a=n.getX(e),o=n.getY(e),s=n.getZ(e),c=Eu(t,a,o,s),l=Eu(t,a+i,o,s),u=Eu(t,a-i,o,s),d=Eu(t,a,o+i,s),f=Eu(t,a,o-i,s),p=Eu(t,a,o,s+i),m=Eu(t,a,o,s-i),h=(l[0]-u[0])/(2*i),g=(d[0]-f[0])/(2*i),_=(p[0]-m[0])/(2*i),v=(l[2]-u[2])/(2*i),y=(d[2]-f[2])/(2*i),b=(p[2]-m[2])/(2*i),x=h*b-_*v,S=(b*r.getX(e)-v*r.getZ(e))/x,C=(h*r.getZ(e)-_*r.getX(e))/x,w=r.getY(e)-g*S-y*C,T=Math.hypot(S,w,C)||1;n.setXYZ(e,...c),r.setXYZ(e,S/T,w/T,C/T)}return e}function ku(e){let{position:t,normal:n,uv:r}=e.attributes,i=new Map;for(let e=0;e<t.count;e++){if(Math.abs(r.getX(e)-.5)>1e-5||Math.abs(r.getY(e)-.994)>1e-5)continue;let n=[t.getX(e),t.getY(e),t.getZ(e)].map(e=>Math.round(e*1e6)).join(`,`);i.has(n)||i.set(n,[]),i.get(n).push(e)}for(let e of i.values()){if(e.length<2)continue;let t=0,r=0,i=0;for(let a of e)t+=n.getX(a),r+=n.getY(a),i+=n.getZ(a);let a=Math.hypot(t,r,i);if(!(a<1e-5))for(let o of e)n.setXYZ(o,t/a,r/a,i/a)}return e}var Au={arm:{top:.05935,bottom:-.60935,rows:52,columns:24,radius:[625,598,591,602,608,582,533,513,510,509,516,538,565,574,563,555,566,602,666,707,713,698,678,656,625,598,591,601,607,582,533,513,510,508,515,537,565,574,563,555,565,602,666,707,713,698,678,656,625,598,591,601,607,582,533,513,509,508,514,537,564,573,561,553,564,601,665,706,712,697,678,656,626,598,591,601,607,581,533,512,508,507,513,535,562,571,559,551,562,599,663,706,712,698,679,657,626,598,591,601,607,581,532,512,508,506,512,534,560,569,557,549,560,597,662,706,713,700,681,657,624,596,592,605,611,584,534,513,509,507,514,536,563,573,562,554,564,599,662,709,718,705,684,657,616,591,593,611,619,590,538,515,511,511,520,544,575,587,578,570,577,607,665,715,728,715,689,655,604,580,590,616,625,593,538,515,511,513,526,554,589,606,600,591,593,617,667,720,736,726,695,650,589,565,579,609,616,580,527,508,507,513,531,564,604,627,625,614,610,627,671,720,737,731,698,643,571,547,561,582,578,537,501,494,500,512,534,571,616,647,651,638,627,640,679,722,737,729,694,632,553,532,539,539,514,480,467,475,488,505,531,571,622,663,676,661,647,657,693,726,735,721,677,610,536,517,510,492,461,443,445,460,475,491,517,558,614,669,693,682,666,675,704,724,727,708,653,583,516,493,477,457,439,433,440,454,465,474,493,530,590,660,701,698,684,690,708,716,712,686,632,563,501,472,452,438,432,438,449,463,469,464,466,495,556,639,697,707,697,698,703,704,690,663,620,554,494,457,433,422,429,449,469,485,489,467,448,462,520,610,684,705,698,694,693,694,682,657,618,554,484,440,412,407,428,465,496,516,516,477,436,438,489,578,660,692,687,680,681,688,692,674,629,554,473,420,393,397,436,489,528,549,541,482,426,419,465,548,632,670,667,658,663,680,699,697,646,553,461,403,380,399,457,523,564,583,562,485,419,409,449,524,603,643,641,630,635,663,699,711,657,552,450,391,377,410,486,562,604,619,582,488,417,406,442,507,576,612,611,599,604,635,679,701,652,547,443,390,383,427,518,605,646,656,601,493,421,410,440,494,548,576,575,565,571,601,645,669,629,534,445,401,400,451,555,651,690,691,617,499,429,416,439,479,516,535,534,529,537,565,604,625,596,521,456,422,426,483,595,695,729,716,626,504,437,421,434,459,481,493,494,494,504,530,561,579,563,512,468,444,455,518,633,730,752,723,622,506,443,422,424,435,446,454,458,463,475,497,522,538,535,506,478,462,478,545,658,744,750,705,606,505,446,421,412,412,415,421,427,436,451,470,490,507,515,503,486,475,494,560,664,731,722,672,587,504,450,420,403,394,392,395,402,414,430,448,467,485,501,502,490,482,502,565,655,703,686,640,572,504,454,421,398,383,377,378,385,398,415,433,452,470,489,498,488,485,505,561,635,671,652,614,559,501,455,420,396,379,370,370,378,392,410,427,444,460,478,490,482,484,504,551,610,638,622,592,546,494,451,419,395,379,370,372,383,402,421,435,444,454,468,480,476,485,504,538,579,598,588,566,530,485,447,418,397,382,375,381,403,434,457,463,458,453,458,469,476,491,508,526,546,554,549,538,514,478,446,422,404,390,383,394,430,475,504,501,477,455,452,462,482,503,518,519,515,512,511,511,500,475,452,433,419,405,395,402,437,483,511,505,477,452,448,462,493,519,531,516,490,476,478,489,490,477,461,449,438,423,407,402,419,448,468,467,452,441,446,466,505,534,544,518,476,452,455,472,483,479,471,465,458,445,424,407,405,414,426,431,431,435,448,473,517,547,556,525,474,441,439,457,472,474,472,472,473,467,450,429,414,412,417,424,432,443,460,485,531,557,567,538,481,439,427,438,453,457,457,463,473,482,478,462,444,433,433,440,451,464,480,503,542,565,577,555,496,442,417,417,426,430,430,438,455,477,491,488,472,457,451,457,470,484,499,518,545,569,584,571,516,451,411,398,399,401,401,407,424,452,478,490,485,471,461,464,478,494,507,523,540,565,585,582,534,462,410,385,378,376,374,376,389,415,447,472,479,473,463,463,477,495,508,520,527,552,577,582,543,470,410,378,365,359,352,348,355,375,407,440,460,464,459,458,470,490,504,512,510,528,554,566,537,469,407,373,358,350,340,329,326,338,365,401,431,447,450,450,460,481,498,504,494,499,515,528,511,455,396,363,352,347,336,319,306,306,325,359,395,422,435,439,448,469,490,496,479,468,467,474,466,427,378,347,340,342,338,319,296,284,291,318,355,390,412,423,433,453,477,488,465,441,421,414,409,388,353,328,323,333,339,325,297,273,267,282,314,352,383,401,414,432,457,474,447,417,382,362,354,344,326,310,307,321,336,332,306,274,255,257,280,315,349,373,389,405,429,451,423,394,352,322,309,306,301,296,297,312,332,338,317,284,256,246,257,284,316,344,362,376,396,420,394,370,328,294,278,276,281,287,295,311,332,342,328,296,265,247,247,265,293,321,339,351,366,386,364,344,307,274,258,256,264,279,297,316,337,349,337,307,275,253,247,258,282,309,327,336,345,358,335,315,284,256,240,237,247,267,293,321,346,358,346,315,282,259,251,259,281,307,325,331,333,337,307,284,257,233,219,217,227,250,284,322,353,365,351,319,285,262,253,260,281,308,326,328,324,318,285,260,234,212,200,198,209,235,275,322,358,368,351,317,283,260,251,258,277,304,322,325,317,304,279,254,226,203,191,189,201,228,273,328,365,370,347,311,277,254,245,250,268,293,313,318,312,299,284,259,231,206,192,190,202,230,277,334,371,371,344,307,273,249,239,242,258,283,304,313,311,301]},leg:{top:-85e-5,bottom:-.86615,rows:56,columns:24,radius:[1048,1044,1072,1106,1123,1128,1133,1048,880,677,497,390,344,331,336,356,395,463,578,738,905,1035,1070,1067,1045,1041,1071,1108,1125,1127,1126,1043,880,686,513,406,357,342,344,361,395,457,570,733,904,1034,1069,1066,1035,1031,1065,1110,1131,1129,1115,1039,891,721,566,458,402,378,373,382,407,458,558,714,882,1013,1056,1056,1020,1019,1054,1106,1134,1132,1108,1045,920,772,636,530,462,425,409,409,426,469,555,691,844,970,1029,1037,1010,1014,1041,1087,1119,1121,1100,1056,961,834,714,612,532,477,446,434,443,477,547,660,788,901,981,1009,1015,1028,1037,1059,1086,1096,1091,1067,1004,895,789,690,598,525,478,454,454,478,531,617,716,811,908,978,1026,1054,1045,1041,1053,1071,1083,1078,1040,950,855,760,657,566,502,466,455,467,502,563,637,719,822,939,1034,1068,1052,1035,1038,1059,1080,1087,1060,983,894,801,693,589,511,463,443,446,470,518,582,662,774,919,1044,1074,1055,1033,1031,1053,1079,1092,1070,1e3,910,818,709,599,512,457,430,427,445,487,550,636,758,921,1052,1076,1055,1029,1025,1046,1074,1089,1070,1002,907,812,705,597,512,457,428,423,440,481,548,641,770,937,1056,1074,1052,1026,1019,1038,1066,1082,1064,995,892,794,691,590,513,463,438,436,456,503,573,668,795,954,1058,1072,1049,1022,1012,1027,1055,1074,1055,981,872,772,674,584,516,474,455,459,486,539,613,704,824,972,1060,1070,1047,1019,1006,1016,1041,1061,1040,958,843,744,654,576,518,485,475,486,522,581,655,741,852,986,1057,1066,1045,1019,1003,1006,1023,1039,1013,918,797,702,624,561,517,494,493,513,558,622,695,774,874,993,1049,1058,1044,1029,1015,1008,1010,1015,978,866,742,653,587,539,509,497,504,531,581,648,718,792,883,990,1036,1048,1048,1052,1051,1036,1013,993,935,802,677,593,540,508,493,494,509,544,598,663,730,799,882,978,1016,1035,1053,1079,1097,1085,1042,980,880,724,601,524,482,465,467,483,511,553,610,672,733,797,871,956,990,1019,1048,1086,1118,1119,1071,977,829,659,540,468,433,426,440,469,508,558,617,677,733,790,855,930,959,995,1032,1081,1121,1131,1084,963,780,608,493,426,396,395,417,454,502,558,621,681,734,783,838,902,924,960,1005,1065,1112,1122,1070,931,737,569,461,400,375,378,401,440,491,551,618,681,733,776,820,874,895,930,978,1040,1086,1090,1032,893,707,549,448,395,375,377,397,430,476,535,606,672,724,764,803,850,864,902,950,1006,1044,1039,977,849,681,537,445,401,385,385,396,419,456,512,584,653,705,745,782,823,832,872,920,968,993,979,915,800,654,527,448,412,399,394,394,406,435,487,555,625,679,719,756,794,795,833,881,923,938,918,854,748,623,517,453,427,418,405,391,392,416,464,529,594,648,689,725,761,761,791,839,885,903,886,821,712,596,505,456,443,438,420,396,389,413,463,525,582,628,665,700,733,722,741,789,846,879,876,810,687,566,486,455,458,461,441,412,406,434,489,549,593,620,645,676,704,668,675,719,788,842,862,808,674,537,462,449,471,486,471,447,447,482,540,593,618,623,630,648,664,606,600,633,700,768,810,783,663,521,444,439,472,500,500,491,502,544,602,642,648,633,622,622,619,537,514,529,582,653,709,710,629,509,435,429,464,503,527,539,564,614,676,707,692,656,625,602,574,461,423,423,459,520,579,605,570,493,435,428,460,506,552,588,624,679,751,785,751,692,638,585,524,366,322,315,335,377,433,482,489,462,435,438,469,521,582,639,688,749,834,885,841,753,659,558,450,287,250,241,251,279,329,388,422,430,432,450,485,536,604,674,736,805,901,971,930,816,677,517,374,235,205,196,202,223,264,323,376,408,434,466,503,551,619,695,766,844,950,1037,1008,876,689,475,314,207,180,173,178,195,231,287,351,404,448,486,519,564,630,706,781,867,981,1085,1074,934,704,447,280,200,173,167,172,188,223,280,351,416,465,498,527,569,632,706,784,873,993,1110,1114,976,725,447,274,204,175,168,173,190,225,284,362,432,478,502,526,568,630,703,781,871,994,1119,1139,1008,749,464,285,214,181,173,178,195,231,293,373,442,480,498,521,563,625,698,775,865,988,1117,1147,1025,768,489,305,229,190,179,183,200,236,298,377,440,473,489,512,554,617,692,768,854,974,1101,1135,1022,776,513,329,241,196,183,185,201,236,296,371,432,463,479,502,545,609,685,760,842,956,1073,1105,998,767,525,347,249,200,184,184,199,232,290,361,420,451,469,493,536,602,679,753,830,934,1036,1057,953,740,524,357,251,199,181,180,194,226,281,349,406,440,459,484,529,596,674,747,816,906,984,986,880,691,506,355,245,194,175,174,187,219,272,338,394,429,451,477,523,591,669,740,801,875,929,910,800,632,474,341,234,187,168,167,181,211,262,325,381,419,443,470,517,584,662,728,780,837,869,831,717,569,434,319,221,180,163,161,173,202,250,311,367,408,435,464,510,575,649,710,749,788,798,746,634,503,388,292,209,175,160,158,169,194,239,299,357,400,429,460,504,564,633,688,717,741,736,676,568,450,349,268,198,171,158,157,166,189,231,290,351,397,428,459,499,552,616,664,684,695,680,615,510,400,311,244,186,166,157,157,167,188,227,287,351,398,430,458,492,538,597,639,651,655,631,563,460,354,274,220,168,157,153,157,169,192,230,290,357,403,432,456,481,519,572,608,617,617,589,519,412,305,233,191,150,144,146,155,172,199,239,299,365,407,432,448,465,495,544,577,587,588,561,488,374,265,198,165,133,132,138,152,176,211,255,315,373,407,426,435,443,467,512,544,558,563,540,464,342,232,171,143,126,126,136,156,189,234,284,339,382,403,414,416,414,433,475,507,525,538,521,440,315,212,157,134,133,135,146,170,212,268,323,367,392,399,402,396,387,403,443,472,494,515,504,418,295,204,159,140,151,155,168,196,248,320,378,403,406,400,391,376,363,377,411,435,457,488,484,395,280,205,169,154,182,187,202,234,297,394,457,450,423,400,379,358,348,362,386,398,418,461,470,388,291,230,199,185,219,226,246,288,373,506,577,521,448,399,364,343,341,358,375,374,391,446,475,410,327,271,238,222,228,237,262,312,412,569,642,560,462,396,354,332,334,355,370,366,380,440,481,422,338,280,246,230]}},ju=e=>Math.max(0,Math.min(1,e)),Mu=(e,t,n)=>{let r=ju((e-t)/(n-t));return r*r*(3-2*r)},Nu=(e,t,n,r,i)=>t+.5*i*(n-e+i*(2*e-5*t+4*n-r+i*(3*(t-n)+r-e)));function Pu(e,t,n){let{top:r,bottom:i,rows:a,columns:o,radius:s}=Au[e],c=ju((r-t)/(r-i))*(a-1),l=Math.min(a-2,Math.floor(c)),u=(n/(2*Math.PI)%1+1)%1*o,d=Math.floor(u),f=u-d,p=(e,t)=>s[Math.max(0,Math.min(a-1,e))*o+(t%o+o)%o],m=e=>Nu(p(e,d-1),p(e,d),p(e,d+1),p(e,d+2),f);return Nu(m(l-1),m(l),m(l+1),m(l+2),c-l)*1e-4}function Fu(e,t,n){if(e===`leg`)return(1-Mu(t,-.285,-.215))*Mu(t,-.866,-.835);let r=.5+.5*Math.cos(n);return(1-Mu(t,-.15+.055*(1-r),-.08+.055*(1-r)))*Mu(t,-.6,-.572)}function Iu(e,t){let{position:n,normal:r}=e.attributes,i=.004,a=.07;for(let e=0;e<n.count;e++){let o=n.getX(e),s=n.getY(e),c=n.getZ(e),l=Math.hypot(o,c);if(l<.006)continue;let u=Math.atan2(c,o),d=Fu(t,s,u);if(!d)continue;let f=o/l,p=c/l,m=Pu(t,s,u),h=l+(m-l)*d,g=t===`leg`?1-Mu(s,-.395,-.35):1,_=h>l?l+(h-l)*g:h,v=(Pu(t,s,u+a)-Pu(t,s,u-a))/(2*a*m),y=(Pu(t,s+i,u)-Pu(t,s-i,u))/(2*i),b=[f+v*p,-y,p-v*f],x=Math.hypot(...b),S=[r.getX(e),r.getY(e),r.getZ(e)].map((e,t)=>e+(b[t]/x-e)*d),C=Math.hypot(...S)||1;n.setXYZ(e,f*_,s,p*_),r.setXYZ(e,S[0]/C,S[1]/C,S[2]/C)}return e}var{scalp:Lu}=Ii,Ru=new Uint16Array(Uint8Array.from(atob(Lu.radii),e=>e.charCodeAt(0)).buffer),{lerp:zu,smoothstep:Bu}=q,Vu=2*Math.PI,Hu=[[0,.092],[.17,.101],[.28,.093],[.37,.066],[.415,.047],[.444,.034],[.472,.048],[.545,.046],[.604,.019],[.76,-.015],[1,-.026]];function Uu(e){let t=Math.acos(Math.cos(e))/Math.PI,n=Math.max(1,Hu.findIndex(([e])=>e>=t)),[r,i]=Hu[n-1],[a,o]=Hu[n];return zu(i,o,Bu(t,r,a))}function Wu(e,t){let n=q.clamp((e-Lu.yMin)/Lu.step,0,Ru.length/Lu.sectors-1),r=(t/Vu%1+1)%1*Lu.sectors,i=Math.floor(r),a=Math.floor(n),o=e=>zu(Ru[e*Lu.sectors+i],Ru[e*Lu.sectors+(i+1)%Lu.sectors],r-i);return 1e-4*zu(o(a),o(Math.min(a+1,Ru.length/Lu.sectors-1)),n-a)}var Gu=Array.from({length:168},(e,t)=>{let n=(t+.5)/168,r=Math.sqrt(1-n*n),i=t*2.39996323+.16*Math.sin(t*2.7);return{x:r*Math.sin(i),y:n,z:r*Math.cos(i)}});function Ku(e,t,n){let r=1/0;for(let i of Gu){let a=(e-i.x)**2+(t-i.y)**2+(n-i.z)**2;r=Math.min(r,a)}return Math.exp(-r*128)}function qu(e,t){let n=e===`curls`,r=e===`crop`,i=e===`high-top`,a=t?n?88:e===`locs`?60:80:n?44:32,o=t?n?22:e===`locs`?17:24:n?12:8,s=[],c=[],l=[],u=[],d=[];for(let t=0;t<o;t++){let f=t/o,p=f*Math.PI/2,m=Math.sin(p),h=Math.cos(p);for(let o=0;o<a;o++){let p=o*Vu/a,g=Math.sin(p),_=Math.cos(p),v=Math.max(0,_),y=g*g,b=Bu(f,0,r?.17:i?.1:.12),x=n?-.009*v*(.58+.42*Math.sin(8*p+.4)):r?-.0032*v:0,S=zu(Uu(p)+x+(r?4e-4:.0014)*Math.sin(15*p+.6),.176,m),C=n||r||i?Ku(g*h,m,_*h):0,w=.005,T=.006,E=1;if(n){let e=(.5+.5*g)*h;w=.013+.013*C+.01*e,T=.022+.013*C+.01*e,E=.62+.6*C}else if(i)w=.012+.015*Math.sin(Math.PI*f)+.006*C,T=.054+.01*C,E=.75+.39*C;else if(r){let e=.5+.5*Math.cos(34*m+1.6*Math.sin(3*p+1.1))*h;w=.004+.0012*e+.0012*C,T=.0052+.0012*e+.001*C,E=.81+.13*e+.12*C}else if(e===`bun`){let e=Math.cos(p*16+2.3*_+1.8*f)*Math.sqrt(h);w=.004+.003*(1+e),T=.008,E=.86+.16*e}else if(e===`locs`){let e=Math.cos(12*p+3*Math.sin(f*1.7))*h;w=.006+.005*(1+e),T=.013,E=.88+.2*e}let D=Wu(S,p)+h*zu(-.0015,w,b);if(i){let e=(.112+.007*C)*h**.28;D=zu(D,Math.max(D,e),Bu(f,.16,.52))}let O=n?.008*g*h*m:0;s.push(g*D,S+m*T+O,_*D),u.push(i||n?m*Math.min(1,Math.max(0,T-.01)/.055):0);let k=.052*h*Math.sin(21*p+9*f+Math.sin(13*p-3*f));c.push(E+k,E+.65*k,E+.4*k);let A=y*.53+.25*(1-_)*.5,ee=n||r||i,j=r||i?Math.min(1,.97+.1*A):n?Math.min(1,.4+.8*A):.16+.2*A;if(l.push(Math.round(255*j*(1-Bu(f,0,r||i?.13+.2*Math.min(1,A*1.8):ee?.22:.1)))),t){let e=t*a+o,n=t*a+(o+1)%a;d.push(e-a,n-a,e,n-a,n,e)}}}let f=s.length/3,p=n?.214:i?.235:e===`locs`?.189:e===`bun`?.184:.182;s.push(0,p,0),c.push(1,1,1),l.push(0),u.push(i?.9:n?.35:0);for(let e=0;e<a;e++)d.push(f-a+e,f-a+(e+1)%a,f);return Ju(s,c,l,u,d)}function Ju(e,t,n,r,i){let a=new R;return a.setAttribute(`position`,new Z(e,3)),a.setAttribute(`color`,new Z(t,3)),a.setAttribute(`hairFade`,new It(n,1,!0)),a.setAttribute(`hairLoose`,new It(r.map(e=>Math.round(255*e)),1,!0)),a.setIndex(i),a.computeVertexNormals(),a}function Yu(e){let t=e?40:18,n=e?17:9,r=[],i=[],a=[],o=[],s=[];for(let e=0;e<=n;e++){let c=e*Math.PI/n,l=Math.sin(c),u=Math.cos(c);for(let n=0;n<t;n++){let d=Vu*n/t,f=Math.cos(3*d+c*4.6+.4*Math.sin(2*d-c)),p=l*(1+.085*f),m=.78+.24*f;if(r.push(.005+.069*Math.sin(d)*p,.139+.055*u+.006*Math.cos(d)*p,-.138+.068*Math.cos(d)*p-.012*u),i.push(m,m*.99,m*.96),o.push(0),s.push(.3),e){let r=e*t+n,i=e*t+(n+1)%t;a.push(r-t,r,i-t,i-t,r,i)}}}return Ju(r,i,o,s,a)}var Xu=[{count:9,from:.168,layer:2},{count:14,from:.146,layer:1},{count:19,from:.112,layer:0}];function Zu(e){let t=[],n=[],r=[],i=[],a=[],o=e?5:4,s=e?8:4,c=0;for(let l of Xu)for(let u=0,d=e?l.count:Math.ceil(l.count*.6);u<d;u++,c++){let f=Math.sin(c*12.99),p=(u+.5+.22*f)*Vu/d+l.layer*.31,m=Math.atan2(Math.sin(p),Math.cos(p)),h=Math.sign(m)||1,g=Math.max(0,Math.cos(m)),_=h*Math.max(Math.abs(m),1.12+.16*Math.abs(f)+.1*l.layer),v=(1-Math.cos(_))*.5,y=l.from-.012*g*(2-l.layer),b=.012-.062*v+.02*Math.sin(c*4.6+.8)+.008*l.layer,x=t.length/3;for(let u=0;u<s;u++){let d=u/(s-1),f=zu(m,_,Bu(d,0,.72-.34*g))+.055*Math.sin(3.1*d+c)*d,p=zu(y,b,d**(1+2.6*g)),h=Bu(Math.sin(f)*Math.sin(f),.55,.95)*(1-Bu(p,.055,.092)),v=Wu(Math.max(p,.034),f)+.004+.0072*l.layer+.0085*Bu(d,0,.25)+.013*h+.005*Math.sin(d*Math.PI),S=Math.sin(f)*v,C=Math.cos(f)*v,w=(e?1:1.5)*(.0088+.001*Math.sin(c*3.4))*(1-.22*d)*(u===s-1?.45:1);for(let e=0;e<o;e++){let s=e*Vu/o+d*2.1,l=.8+.2*Math.cos(2*s+u*1.9+c);if(t.push(S+w*Math.sin(s),p+(d<.3?w*.5*Math.cos(s):0),C+w*Math.cos(s)),n.push(l,l*.98,l*.94),r.push(0),i.push(d*d),u){let t=x+u*o+e,n=x+u*o+(e+1)%o;a.push(t-o,t,n-o,n-o,t,n)}}}let S=x+(s-1)*o;for(let e=1;e<o-1;e++)a.push(S,S+e+1,S+e)}return Ju(t,n,r,i,a)}function Qu(e){let t=e?80:40,n=[],r=[],i=[[-.011,.002],[-.01,.0055],[.009,.006],[.012,.002]];for(let e=0;e<i.length;e++)for(let a=0;a<t;a++){let o=a*Vu/t,s=Math.cos(o),c=Math.sin(o),l=.039+.024*s+.009*Math.max(0,s)**2+i[e][0],u=.003+.013*c*c+.017*Math.max(0,-s),d=Wu(l,o)+u+i[e][1];if(n.push(c*d,l,s*d),e){let n=e*t+a,i=e*t+(a+1)%t;r.push(n-t,i-t,n,i-t,i,n)}}let a=new R;return a.setAttribute(`position`,new Z(n,3)),a.setIndex(r),a.computeVertexNormals(),a}function $u(e=!1){let t={};for(let n of[`crop`,`curls`,`bun`,`locs`,`high-top`]){let r=qu(n,e),i=n===`bun`?Yu(e):n===`locs`?Zu(e):null,a=i?cc([r,i]):r;i&&(r.dispose(),i.dispose()),a.userData.hair=!0,t[n]=a}return t}var ed=new Or,td=.02;function nd(e,t){let n=t?Li.portrait:Li.court,r=ed.parse(n[e]);r.scale(.76,1,.93);let i=r.getAttribute(`position`);for(let e=0;e<i.count;e++){let t=i.getY(e);t>td&&i.setY(e,td+(t-td)*.62)}return r.userData.footwear=!0,r}function rd(e,t=!1){return nd(e?`outsole`:`sneaker`,t)}function id(e=!1){return nd(`shoeOverlay`,e)}function ad(e=!1){let t={};for(let[n,r]of Object.entries(e?Fi.portrait:Fi.court)){let i=new R,a=Float32Array.from(r.points,e=>e*1e-4),o=new Uint8Array(r.shades.length*3);for(let e=0;e<r.shades.length;e++)o.fill(r.shades[e],e*3,e*3+3);i.setAttribute(`position`,new N(a,3)),i.setAttribute(`normal`,new qn(r.normals,3,!0)),i.setAttribute(`color`,new N(o,3,!0)),i.setIndex(r.indices);let s=new Uint8Array(r.shades.length*4);i.setAttribute(`limbWeight`,new It(s,4,!0));let c=F[n],l=c.upper/-r.hinge,u=c.lower/c.donorLower,d=i.getAttribute(`position`),f=i.getAttribute(`normal`),p=new U,m=i.getAttribute(`limbWeight`);for(let e=0;e<d.count;e++){let t=d.getX(e),i=d.getY(e),a=i>0?c.radius:i>=r.hinge?l:u,o=i>=r.hinge?i*a:-c.upper+(i-r.hinge)*a,s=n===`arm`?q.smoothstep(i,-.155,-.046):0,h=c.radius*(1-.16*s),g=c.radius;if(n===`arm`){let e=-c.upper-c.lower,t=Math.max(0,e-o);if(t>0){o=e+Math.min(.006,t*.25);let n=Math.max(.62,1-t*14);h*=n,g*=n}}d.setXYZ(e,t*h,o,d.getZ(e)*g);let _=n===`arm`?q.clamp((c.elbowBlend-c.upper-o)/(2*c.elbowBlend),0,1):1-q.smoothstep(o,-c.upper-.1,-c.upper+.1);if(m.setX(e,_),m.setY(e,r.weights[2*e+1]/255),m.setW(e,r.bulk[e]/255),n===`arm`){let n=q.smoothstep(o,-.058,.038),r=q.smoothstep(o,.022,.039),i=q.smoothstep(t*h,-.05,.025);m.setZ(e,n*q.lerp(.12+.36*i,.23+.77*i,r))}p.fromBufferAttribute(f,e);let v=q.clamp((i+.155)/.109,0,1),y=n===`arm`?-.16*c.radius*6*v*(1-v)/.109:0,b=p.x/h;p.set(b,(p.y-b*t*y)/a,p.z/c.radius).normalize(),f.setXYZ(e,p.x,p.y,p.z)}i.userData.hinge=-c.upper,i.userData.limb=n,t[n]=Iu(Ou(i,n),n),n===`arm`&&(cd(t.arm),sd(t.arm,e?28:16))}return t}var od=[[-.151,.049,-.151,-.05,-.151,.06,.064],[-.119,.052,-.119,-.059,-.12,.063,.067],[-.087,.061,-.087,-.068,-.09,.067,.069],[-.049,.07,-.049,-.074,-.057,.07,.07],[-.001,.074,-.001,-.074,-.022,.069,.068],[.027,.076,.027,-.067,.007,.064,.062],[.052,.076,.052,-.054,.029,.055,.054],[.068,.07,.066,-.034,.045,.042,.041],[.074,.055,.072,-.006,.056,.024,.023],[.072,.045,.071,.018,.064,.006,.006]];function sd(e,t){let{position:n,normal:r}=e.attributes,i=n.count/t,a=[];for(let e=0;e<i;e++){let r=n.getY(e*t+t/4);if(r<-.16)continue;let[,i,o,s,c,l,u]=od.reduce((e,t)=>Math.abs(t[0]-r)<Math.abs(e[0]-r)?t:e);for(let r=0;r<t;r++){let d=r/t*2*Math.PI,f=.5+.5*Math.sin(d),p=Math.cos(d);n.setXYZ(e*t+r,s+(i-s)*f,c+(o-c)*f,p*(p>0?l:u)),a.push(e*t+r)}}let o=new R;o.setAttribute(`position`,n),o.setIndex(e.index),o.computeVertexNormals();for(let e of a)r.setXYZ(e,o.attributes.normal.getX(e),o.attributes.normal.getY(e),o.attributes.normal.getZ(e))}function cd(e){let t=e.attributes.position,n=-F.arm.upper-F.arm.lower;for(let e=0;e<t.count;e++){let r=t.getY(e)-n;if(r>.075)continue;let i=1-q.smoothstep(r,.028,.075),a=1-q.smoothstep(r,0,.028);t.setX(e,t.getX(e)*(1-.155*i)*(1-.24*a)+.0022*i),t.setZ(e,t.getZ(e)*(1-.235*i)*(1-.3*a)+.0018*i)}}function ld(e){let t=e.clone();t.userData.mirrored=!0;let{position:n,normal:r}=t.attributes;for(let e=0;e<n.count;e++)n.array[3*e]*=-1,r.array[3*e]*=-1;let i=t.index.array;for(let e=0;e<i.length;e+=3){let t=i[e];i[e]=i[e+2],i[e+2]=t}return t}function ud(e=!1){let{arm:t,leg:n}=ad(e),r=dd(e),i=fd(e);return{arm:t,leg:n,sock:r,wrap:i,oppositeArm:ld(t),oppositeLeg:ld(n),oppositeSock:ld(r),oppositeWrap:ld(i)}}function dd(e=!1){return pd(e,`leg`,[[-.386,.002,.82],[-.359,.003,.88],[-.329,.002,.97],[-.293,.003,1],[-.266,.003,.97],[-.248,.004,.95],[-.244,.005,.49],[-.24,.005,.49],[-.236,.005,.98],[-.231,.005,.98],[-.227,.005,.56],[-.223,.005,.56],[-.219,.005,.95],[-.213,.005,.96],[-.21,.002,.81]])}function fd(e=!1){return pd(e,`arm`,e?[[-.198,.001,.65],[-.196,.003,.9],[-.193,.004,1],[-.189,.004,.97],[-.188,.004,.57],[-.185,.004,.57],[-.184,.004,.98],[-.17,.003,.96],[-.167,.003,.86],[-.166,.001,.71]]:[[-.198,.001,.73],[-.193,.004,1],[-.17,.003,.97],[-.166,.001,.73]])}function pd(e,t,n){let r=F[t],i=r.lower/r.donorLower,a=e?28:16,o=[],s=[],c=[];for(let[l,[u,d,f]]of n.entries()){let n=u*i;for(let i=0;i<a;i++){let u=i/a*Math.PI*2,p=Pu(t,n-r.upper,u)+d*r.radius;o.push(p*Math.cos(u),n,p*Math.sin(u));let m=f*(e&&i%2?.95:1);if(s.push(m,m,m),l){let e=(l-1)*a+i,t=(l-1)*a+(i+1)%a;c.push(e,e+a,t,t,e+a,t+a)}}}let l=new R;return l.setAttribute(`position`,new Z(o,3)),l.setAttribute(`color`,new Z(s,3)),l.setIndex(c),l.computeVertexNormals(),l.userData.footwear=!0,l}var md=.17;function hd(e){return e>=md?e:md-(md-e)*(1-F.waistRise/.66/.555)}function gd(e,t,n){let{rows:r,cols:i,depths:a}=Fi.chest,o=q.clamp((e+.385)/.035,0,r-1),s=Math.min(Math.abs(t)/.04,i-1),c=Math.floor(o),l=Math.floor(s),u=Math.min(l+1,i-1),d=s-l,f=e=>{let t=(e*2+Number(n))*i;return q.lerp(a[t+l],a[t+u],d)};return q.lerp(f(c),f(Math.min(c+1,r-1)),o-c)/180}function _d(e=!1){let t=[],n=[],r=[],i=[],a=[[-.385,.335,.35,0],[-.351,.366,.373,0],[-.316,.37,.381,0],[-.288,.364,.37,0],[-.226,.357,.353,0],[-.12,.379,.364,0],[-.004,.396,.384,0],[.075,.409,.402,0],[.16,.422,.412,0],[.22,.429,.418,.21],[.286,.428,.406,.44],[.339,.427,.38,.64],[.392,.424,.34,.74],[.429,.394,.302,.76],[.458,.34,.262,.62],[.488,.26,.23,.36],[.518,.151,.206,0],[.531,.13,.188,0]],o=a.concat([[.548,.121,.185,0],[.568,.114,.18,0],[.591,.112,.177,0],[.613,.11,.169,0],[.636,.103,.151,0],[.655,.092,.126,0]]),s=e?36:24;function c(c,l){let u=t.length/3,d=[],f=l?o:a;for(let t=l?6:0;t<(l?f.length:f.length-2);t++){if(l&&!c&&t>10&&t<a.length){let n=f[t-1],r=f[t],i=e?4:2;for(let e=1;e<i;e++)d.push(n.map((t,n)=>t+(r[n]-t)*e/i))}d.push(f[t])}let p=d.length;for(let e=0;e<p;e++){let[o,m,,h]=d[e];for(let e=0;e<=s;e++){let i=e/s,u=(c?Math.PI:0)+(i-.5)*Math.PI,d=u-(l?0:h)*(2*i-1)**3,g=Math.sin(d),_=Math.cos(d),v=(1-g*g)**2.45,y=o-(l?0:Math.max(0,(o-.23)/.258)**2*v*(c?.07:.132)),b=f.length-1;for(;b>0&&f[b][0]>y;)b--;let x=f[b],S=f[Math.min(b+1,f.length-1)],C=S===x?0:(y-x[0])/(S[0]-x[0]),w=x[1]+(S[1]-x[1])*C,T=x[2]+(S[2]-x[2])*C,E=.76*Math.sin(9*d+o*6.2)+.47*Math.sin(15*d-o*10.5),D=Math.exp(-(((o+.197-.11*Math.abs(g))/.052)**2)),O=l?0:E*(1-g*g)*(.029+.033*D)*q.clamp((.17-o)/.4,0,1),k=Math.exp(-(((o-.205)/.108)**2)),A=c?0:k*(.007+.009*Math.abs(g))*Math.max(0,_),ee=l?.94:1,j=g*(m+O)*ee,M=Math.sqrt(Math.max(0,1-(g*m/w)**2)),N=(1-q.smoothstep(Math.abs(g),.69,.98))*(1-q.smoothstep(y,.39,.49)),te=q.clamp(gd(y,j,c)-M,-.09,c?.04:.09),ne=c?1-.12*q.smoothstep(y,-.16,.16):1,re=Math.sign(_)*(M+.52*te*N)*(T*ne+A+O)*ee;if(l){let e=Math.min(1,Math.abs(j)/.33),i=.416+.038*Math.sin(e*Math.PI*.64)-.01*Math.cos(e*Math.PI*2),a=Math.exp(-(((y-i)/.018)**2)),o=Math.exp(-(((y-i+.025)/.021)**2)),s=Math.exp(-((j/.048)**2)-((y-.446)/.032)**2),l=Math.exp(-(((Math.abs(j)-.036-.31*(y-.425))/.019)**2))*Math.exp(-(((y-.533)/.097)**2)),u=Math.exp(-(((y-.633)/.038)**2)),d=Math.exp(-((j/.035)**2)-((y-.565)/.039)**2),f=c?0:Math.max(0,_),p=.044*a*(.35+.65*e)-.024*o-.024*s+.029*l+.016*d,m=q.smoothstep(y,.462,.56),h=q.clamp((y-.462)/.193,0,1),v=.098+.176*(1-h)**3.2-.01*h*h,b=.125+.089*(1-h)+.039*(1-h)**2,x=.38+.41*h,S=Math.exp(-(((Math.abs(g)-x)/.14)**2))*(1-h)*Math.max(0,_)*.012,C=g*(v+S),w=_*(b+S)-.015*h;t.push(q.lerp(j,C,m),y,q.lerp(re+f*p,w,m));let T=1-f*(.4*o+.32*s+.14*(1-l)*Math.exp(-(((y-.53)/.066)**2))+.14*u);r.push(T,T*(1-.045*f*o),T*(1-.085*f*o)),n.push(.5,.994)}else{t.push(j,y,re);let e=q.clamp(-O*1.9,0,.14);r.push(1-e,1-e,1-e),n.push(u/(2*Math.PI),.035+.925*(o-a[0][0])/(a[p-1][0]-a[0][0]))}}if(!e)continue;let g=u+(e-1)*(s+1);for(let e=0;e<s;e++){let t=g+e,n=t+s+1;i.push(t,t+1,n,t+1,n+1,n)}}if(l)return;function m(e,a,o,s=!1){let c=t.length/3;for(let l=0;l<e.length;l++){let u=e[l]*3,d=a[l]*3,f=Math.hypot((t[u]-t[d])*.6,(t[u+1]-t[d+1])*.66,(t[u+2]-t[d+2])*.378),p=Math.min(.96,o/Math.max(1e-4,f));for(let i of[0,1]){let a=p*i,o=q.lerp(t[u],t[d],a),s=q.lerp(t[u+1],t[d+1],a),c=q.lerp(t[u+2],t[d+2],a);t.push(o*1.008,s+5e-4,c*1.01),r.push(1,1,1),n.push(.012+.45*l/(e.length-1),.998-.025*i)}if(l){let e=c+2*l-2;s?i.push(e,e+2,e+1,e+1,e+2,e+3):i.push(e,e+1,e+2,e+1,e+3,e+2)}}}let h=u+(p-1)*(s+1),g=Array.from({length:s+1},(e,t)=>h+t);m(g,g.map(e=>e-s-1),.014);for(let e of[-1,1]){let t=[];for(let n=8;n<p;n++)t.push(u+n*(s+1)+(e===1?s:0));e===-1&&t.reverse(),m(t,t.map(t=>t-e),.016,!0)}}for(let e of[!1,!0])c(e,!0),c(e,!1);{let a=t.length/3,o=[[-.08,.352,.346],[.01,.376,.368],[.105,.389,.386],[.195,.406,.398],[.285,.405,.382],[.365,.401,.344],[.43,.354,.288],[.482,.248,.22],[.525,.156,.198],[.568,.122,.18],[.615,.11,.166],[.665,.1,.15],[.712,.09,.136]],s=e?32:20;for(let e=0;e<o.length;e++){let[c,l,u]=o[e],d=q.smoothstep(c,.465,.565),f=q.clamp((c-.465)/.247,0,1),p=.098+.162*(1-f)**3.2-.01*f*f,m=.128+.084*(1-f)+.034*(1-f)**2;for(let e=0;e<=s;e++){let i=e/s*Math.PI*2,a=Math.sin(i),o=Math.cos(i),h=q.smoothstep(Math.abs(a),.58,.95)*q.smoothstep(c,.14,.25)*(1-q.smoothstep(c,.43,.52)),g=.91+.052*h,_=a*l*g,v=o*u*g*(o<0?.86:1),y=a*p,b=o*m-.014*f;t.push(q.lerp(_,y,d),c,q.lerp(v,b,d));let x=h*.18,S=q.smoothstep(c,.61,.7)*.14,C=1-x-S;r.push(C,C*(1-.03*x),C*(1-.06*x)),n.push(.5,.994)}if(e>0){let t=a+(e-1)*(s+1);for(let e=0;e<s;e++){let n=t+e,r=n+s+1;i.push(n,r,n+1,n+1,r,r+1)}}}}for(let e=0;e<t.length;e+=3){let n=t[e+1],r=q.smoothstep(n,-.31,.055)*(1-q.smoothstep(n,.4,.55)),i=q.smoothstep(n,.19,.42)*(1-q.smoothstep(n,.47,.63));if(t[e]*=1-.072*r-.03*i,t[e+1]+=.03*i,t[e+2]*=1-(t[e+2]<0?.09:.04)*r,n<-.255){let r=.005+t[e+2]*.378*.9,i=Math.hypot(t[e]*.198/(.335*.225),r/(r>0?.131:.139)),a=Math.min(1,.96/i),o=q.lerp(a,1,q.smoothstep(n,-.324,-.255));t[e]*=o,t[e+2]=(r*o-.005)/.3402}}for(let e=0;e<t.length;e+=3)t[e+1]=hd(t[e+1]);{let e=hd(a[0][0]),t=a[a.length-3][0];for(let r=0;r<n.length;r+=2)n[r+1]<.94&&n[r+1]>.034&&(n[r+1]=.035+.925*(hd(a[0][0]+(n[r+1]-.035)/.925*(t-a[0][0]))-e)/(t-e))}for(let e=0;e<t.length;e+=3){let n=Du(t[e],t[e+1],t[e+2]);t[e]=n[0],t[e+2]=n[2]}let l=new R;l.setAttribute(`position`,new Z(t,3)),l.setAttribute(`uv`,new Z(n,2)),l.setAttribute(`color`,new It(r.map(e=>Math.round(e*255)),3,!0)),l.setIndex(i),l.computeVertexNormals();let u=new U,d=l.attributes.normal;for(let e=0;e<d.count;e++){let r=t[3*e],i=t[3*e+1],a=t[3*e+2],o=q.smoothstep(i,.47,.569);o===0||Math.abs(n[2*e+1]-.994)>1e-5||(u.set(r*1.6,0,a+.008).normalize(),u.y=.3-.49*q.smoothstep(i,.503,.631),u.normalize(),u.set(q.lerp(d.getX(e),u.x,o),q.lerp(d.getY(e),u.y,o),q.lerp(d.getZ(e),u.z,o)).normalize(),d.setXYZ(e,u.x,u.y,u.z))}return ku(l)}function vd(e=!1,t=!1){let n=e?Ni.portrait:Ni.court,r=Float32Array.from(n.points,e=>e*1e-4),i=new Int8Array(n.normals),a=new Uint16Array(n.indices);if(t){for(let e=0;e<r.length;e+=3)r[e]*=-1,i[e]*=-1;for(let e=0;e<a.length;e+=3){let t=a[e];a[e]=a[e+2],a[e+2]=t}}let o=new Uint8Array(n.tones.length*3);for(let e=0;e<n.tones.length;e++)o.fill(n.tones[e],e*3,e*3+3);let s=new R,c=n.tones.length,l=new Float32Array(c*4),u=new Float32Array(c),d=F.hand;for(let e=0;e<c;e++){let[i,...a]=n.joints.slice(e*4,e*4+4);l.set([t?-i-1:i+1,...a.map(e=>e*.01)],e*4),u[e]=q.smoothstep(r[3*e+1],-.026,.026)}return s.setAttribute(`digitSkin`,new N(l,4)),s.setAttribute(`wristFlex`,new N(u,1)),s.setAttribute(`position`,new N(r,3)),s.setAttribute(`normal`,new N(i,3,!0)),s.setAttribute(`color`,new N(o,3,!0)),s.setIndex(new N(a,1)),s.scale(d.width,d.length,d.depth),s}function yd(e=!1){let t=e?Ii.portrait:Ii.court,n=(e,t)=>new t(Uint8Array.from(atob(e),e=>e.charCodeAt(0)).buffer),r=Float32Array.from(n(t.points,Int16Array),e=>e*1e-4),i=[],a=[],o=[[-.151,.06],[-.071,.28],[-.037,.41],[.021,.56],[.113,.85],[.177,1]],s=0;for(let e=1;e<r.length;e+=3)s=Math.max(s,r[e]);for(let e=0;e<r.length;e+=3){let t=r[e],n=r[e+2];r[e+1]>.1&&(r[e+1]=.1+(r[e+1]-.1)*(.177-.1)/(s-.1));let c=r[e+1],l=1;for(;l<o.length-1&&c>o[l][0];)l++;let[u,d]=o[l-1],[f,p]=o[l],m=q.clamp(d+(p-d)*(c-u)/(f-u),0,1);i.push(.5+t/.285,m);let h=(1-q.smoothstep(c,-.158,-.08))*(1-q.smoothstep(n,-.023,.054));r[e]*=1-.09*h,r[e+1]-=.032*h,r[e+2]=n*(1-.13*h);let g=Math.exp(-(((c+.151)/.043)**2))*.14*q.smoothstep(n,.013,.1),_=Math.exp(-(((Math.abs(t)-.135)/.02)**2)-((c+.012)/.05)**2),v=1-g-.095*_;a.push(v,v-.045*_,v-.085*_)}let c=new R;c.setAttribute(`position`,new N(r,3));let l=new Uint8Array(r.length/3);for(let e of t.eyes)l[e]=1;c.setAttribute(`eyeSurface`,new It(l,1)),c.setAttribute(`uv`,new Z(i,2)),c.setAttribute(`color`,new Z(a,3)),c.setIndex(new N(n(t.indices,Uint16Array),1)),c.computeVertexNormals();let u=c.getAttribute(`normal`),d=n(t.normals,Int8Array);for(let e=0;e<r.length;e+=3){let t=(1-q.smoothstep(r[e+1],-.15,-.096))*(1-q.smoothstep(r[e+2],-.023,.054));if(t===0)continue;let n=Math.hypot(r[e],r[e+2]-.014)||1,i=[r[e]/n,-.1,(r[e+2]-.014)/n];for(let n=0;n<3;n++){let r=q.lerp(u.array[e+n],i[n],t);d[e+n]=Math.round(q.lerp(d[e+n],127*r,t))}}return c.setAttribute(`normal`,new qn(d,3,!0)),c}var bd={jersey:[[.04,-.5],[.4,-.5],[.43,-.46],[.42,-.21],[.46,.07],[.5,.31],[.44,.38],[.22,.48],[.13,.5]],upperArm:[[.18,-.5],[.38,-.45],[.42,-.2],[.5,.14],[.46,.34],[.28,.47],[.08,.5]],forearm:[[.22,-.5],[.29,-.4],[.37,-.04],[.48,.23],[.45,.39],[.28,.49]],thigh:[[.28,-.5],[.38,-.43],[.45,-.04],[.5,.24],[.48,.4],[.28,.5]],shin:[[.23,-.5],[.29,-.36],[.36,-.07],[.49,.2],[.45,.36],[.32,.5]]};function xd(e,t=null){let n=[],r=new ln,i=new U(0,1,0),a=new W;function o(n,i,o,s,c,l,u,d){let f=bd[n],p=f?new Hn(f.map(([e,t])=>new S(e,t)),10):e[n];p.boundingBox||p.computeBoundingBox();let m=p.boundingBox,h=m.getCenter(new U),g=m.getSize(new U),_=p.index?p.toNonIndexed():p.clone();for(let e of Object.keys(_.attributes))e!==`position`&&e!==`normal`&&_.deleteAttribute(e);let v=_.attributes.normal;if(v.normalized){let e=new Z(new Float32Array(v.count*3),3);for(let t=0;t<v.count;t++)e.setXYZ(t,v.getX(t),v.getY(t),v.getZ(t));_.setAttribute(`normal`,e)}f&&p.dispose(),_.translate(-h.x,-h.y,-h.z),_.scale(l/g.x,u/g.y,d/g.z);let y=new Float32Array(_.attributes.position.count*3);a.set(i);for(let e=0;e<y.length;e+=3)a.toArray(y,e);if(_.setAttribute(`color`,new N(y,3)),t){let e=new Float32Array(_.attributes.position.count*2);for(let t=0;t<e.length;t+=2)e[t]=.98,e[t+1]=.02;_.setAttribute(`uv`,new N(e,2))}return r.position.set(o,s,c),r.rotation.set(0,0,0),_}function s(e){r.updateMatrix(),e.applyMatrix4(r.matrix),n.push(e)}function c(e,t,n,i,a,c,l,u,d=0,f=0,p=0){let m=o(e,t,n,i,a,c,l,u);r.rotation.set(d,f,p),s(m)}function l(e,t,n,a,c,l){let[u,d,f]=n,p=u-a[0],m=d-a[1],h=f-a[2],g=Math.hypot(p,m,h),_=o(e,t,u-p*.5,d-m*.5,f-h*.5,c,g,l);r.quaternion.setFromUnitVectors(i,new U(p/g,m/g,h/g)),s(_)}function u(e,t,n,r,i){c(`neck`,r,e,t-.133,n-.012,.128,.135,.129),c(`skull`,r,e,t,n,.218,.273,.206),c(`crop`,i,e,t+.074,n-.016,.222,.151,.212);for(let i of[-1,1])c(`orb`,r,e+i*.111,t-.008,n-.006,.029,.055,.034),c(`orb`,`#42342e`,e+i*.04,t+.018,n+.09,.028,.01,.012);c(`orb`,r,e,t-.006,n+.104,.036,.056,.036)}function d(e,t,n){c(`outsole`,`#494b49`,e,t+.019,n,.159,.041,.282),c(`sneaker`,`#a9a59b`,e,t+.083,n-.002,.159,.132,.278),c(`shoeOverlay`,`#d9d1bb`,e,t+.09,n+.011,.16,.13,.26)}return{shape:c,limb:l,head:u,shoes:d,addGeometry:e=>n.push(e),finish(){let e=cc(n);for(let e of n)e.dispose();return new J(e,new Y({vertexColors:!0,roughness:.84,map:t}))}}}function Sd(e){let t=[],n=[],r=[];function i(e,i,a,o){let s=t.length/3;t.push(e,.009,i),n.push(.015,.019,.021,.47);for(let c=0;c<12;c++){let l=c*Math.PI/6;t.push(e+a*Math.cos(l),.009,i+o*Math.sin(l)),n.push(.015,.019,.021,0),r.push(s,s+1+(c+1)%12,s+1+c)}}for(let e=0;e<2;e++){let t=e?1:-1;for(let t=0;t<4;t++)i(h(e,t),-8.13,.42,.19);i(t*2.84,-8.1,.34,.19),i(t*15.02,-2.3,.43,.34)}let a=new R;a.setAttribute(`position`,new Z(t,3)),a.setAttribute(`color`,new Z(n,4)),a.setIndex(r);let o=new J(a,new P({vertexColors:!0,transparent:!0,depthWrite:!1}));e.add(o)}function Cd(e,t,n){let r=xd(t),i=n?`#bb8b6b`:`#91674e`,a=n?`#494135`:`#342b25`,o=n?`#3e5262`:`#485a59`,s=`#373c40`;r.shape(`jersey`,o,0,1.1,0,.52,.58,.31,.035),r.shape(`orb`,s,0,.834,-.006,.42,.22,.29),r.shape(`box`,`#d8c8ae`,-.09,1.24,.148,.048,.073,.012,-.04);let c=xd(t);c.head(0,0,0,i,a);for(let e of[-1,1]){r.limb(`thigh`,s,[e*.105,.86,-.002],[e*.128,.48,.014],.195,.214),r.limb(`shin`,s,[e*.128,.493,.019],[e*.17,.095,.006],.144,.154),r.shoes(e*.17,.01,.04);let t=[e*.27,.98,.039],n=e===1?[.18,.86,.184]:[-.22,1.01,.164];r.limb(`upperArm`,o,[e*.221,1.316,0],t,.147,.157),r.limb(`forearm`,o,t,n,.117,.119),r.shape(`hand`,i,n[0],n[1]-.028,n[2]+.005,.073,.11,.066,-.17)}r.shape(`box`,`#b59970`,.14,.88,.208,.2,.255,.021,-.36,-.18,-.26),r.shape(`box`,`#dddcc8`,.14,.89,.223,.16,.195,.009,-.36,-.18,-.26);let l=r.finish();l.position.set(n?2.84:-2.84,0,-8.1),l.rotation.y=n?-.36:.32,e.add(l);let u=c.finish();return u.position.set(0,1.52,.019),l.add(u),{body:l,head:u}}function wd(e,t,n){let r=new N(new Float32Array(48),3).setUsage(_n),i=new N(new Float32Array(32),2).setUsage(_n),a=new R,o=[];for(let e=0;e<4;e++){let t=e*4;o.push(t,t+1,t+2,t,t+2,t+3)}a.setAttribute(`position`,r),a.setAttribute(`uv`,i),a.setIndex(o);let s=new J(a,new P({map:n,alphaTest:.39,toneMapped:!1,color:`#e1dace`,side:2}));s.frustumCulled=!1,s.visible=!1,e.add(s);let c=Gt.columns*Gt.looks,l=[1,1,1,1],u=[0,0,0,0],d=[-1,-1,-1,-1],f=1/0,p=1/0,m=!0;return s.onBeforeRender=(e,n,a)=>{let{x:o,z:s}=a.position;if(!m&&Math.abs(o-f)+Math.abs(s-p)<.025)return;f=o,p=s,m=!1;let g=!1;for(let e=0;e<4;e++){let n=h(t,e),a=pi(e),f=o-n,p=s-a,m=Gt.height*Xe(e),_=.5*m*Gt.cellWidth/Gt.cellHeight/Math.max(.05,Math.hypot(f,p)),v=p*_,y=-f*_,b=e*4;r.setXYZ(b,n-v,.006,a-y),r.setXYZ(b+1,n+v,.006,a+y),r.setXYZ(b+2,n+v,m,a+y),r.setXYZ(b+3,n-v,m,a-y);let x=Ci(t,e,u[e],l[e],Math.atan2(f,p));if(x===d[e])continue;d[e]=x,g=!0;let S=x%c/c,C=1-Math.floor(x/c)/Gt.rows,w=S+1/c,T=C-1/Gt.rows;i.setXY(b,S,T),i.setXY(b+1,w,T),i.setXY(b+2,w,C),i.setXY(b+3,S,C)}r.needsUpdate=!0,g&&(i.needsUpdate=!0)},{mesh:s,pose(e,n,r){for(let i=0;i<4;i++){let a=si(e,i,n),o=X(t,i,n?vi:r,l[i]);(a!==u[i]||o!==l[i])&&(u[i]=a,l[i]=o,m=!0)}}}}function Td(e,t,n){let r=[],i=[],a=[];Sd(e);let o=yn(()=>{for(let e=0;e<2;e++)r[e].needsUpdate=!0,i[e].mesh.visible=!0});for(let s=0;s<2;s++){for(let e=0;e<4;e++){let t=h(s,e);n(`#27383f`,t,.42,-8.395,.5,.072,.34),n(`#344954`,t,.67,-8.57,.48,.38,.045);for(let e of[-1,1])n(`#737777`,t+e*.195,.21,-8.389999999999999,.032,.41,.22)}a.push(Cd(e,t,s));let c=new St(o.canvases[s]);c.colorSpace=zr,c.anisotropy=2,r.push(c),i.push(wd(e,s,c))}let s=null,c=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`);return{setTeams:o.setTeams,update(e,t,n){let r=s===null?1:-Math.expm1(-5*Math.min(.15,Math.max(0,e-s)));s=e;for(let o=0;o<2;o++){i[o].pose(e-t[o],c?.matches,n);let{body:s,head:l}=a[o],u=c?.matches?0:Math.atan2(n.x-s.position.x,Math.max(.4,n.z-s.position.z))-s.rotation.y;l.rotation.y+=(q.clamp(u,-.93,.93)-l.rotation.y)*r}},dispose:o.dispose}}function Ed(e,t,n=.022){let r=[],i=[],a=[],o=[],[s,c,l,u]=t,d=e.map(e=>new U(...e.slice(0,3))),f=new U,p=new U,m=new U;for(let t=0;t<e.length;t++){let h=t/(e.length-1),[g,_,v,y,b]=e[t];f.subVectors(d[Math.min(t+1,e.length-1)],d[Math.max(0,t-1)]).normalize(),p.set(1,0,0).addScaledVector(f,-f.x).normalize(),m.crossVectors(p,f).normalize();for(let e=0;e<=16;e++){let d=e/16,f=Math.PI*(1-2*d),x=Math.cos(f),S=Math.sin(f),C=n*(Math.sin(f*3+h*4)+.48*Math.cos(f*5-h*8)),w=y*x*(1+C),T=b*S*(1+C);r.push(g+p.x*w+m.x*T,_+p.y*w+m.y*T,v+p.z*w+m.z*T);let E=.94+C*.86+.06*S;if(i.push(E,E,E),a.push((s+1+d*(l-2))/512,1-(c+1+(1-h)*(u-2))/512),t&&e){let n=t*17+e;o.push(n-16-2,n-16-1,n,n-16-2,n,n-1)}}}let h=new R;h.setAttribute(`position`,new Z(r,3)),h.setAttribute(`color`,new Z(i,3)),h.setAttribute(`uv`,new Z(a,2)),h.setIndex(o),h.computeVertexNormals();let g=h.attributes.normal,_=new U,v=new U;for(let t=0;t<e.length;t++){let e=t*17,n=e+16;_.fromBufferAttribute(g,e).add(v.fromBufferAttribute(g,n)).normalize(),g.setXYZ(e,_.x,_.y,_.z),g.setXYZ(n,_.x,_.y,_.z)}let y=h.toNonIndexed();return h.dispose(),y}var Dd=new URL(`photographer-cloth--C-lb0-t.webp`,import.meta.url).href;function Od(e,t,n){let r=new Er().load(Dd);r.colorSpace=zr,r.anisotropy=2;let i=[0,0,512,256],a=[0,256,238,256],o=[265,256,209,256],s=[1,-1].map(t=>{let s=15.02*t,c=-2.3,l=-1.02*t,u=t===1?`#c58b6b`:`#a96f52`,d=t===1?`#493930`:`#382c26`,f=xd(n,r);f.shape(`orb`,`#303b3c`,0,.39,-.068,.35,.065,.34);for(let e of[-1,1]){f.limb(`tube`,`#68767a`,[e*.12,.37,-.14],[e*.16,.014,.14],.029,.03),f.limb(`tube`,`#576366`,[e*.12,.37,.05],[e*.16,.014,-.21],.026,.028);let n=e*(e===t?.234:.182),r=e===t?.421:.155,i=e*(e===t?.165:.2),a=e===t?.32:.27;f.addGeometry(Ed([[n,.099,r,.058,.059],[n,.132,r-.009,.068,.07],[n,.151,r-.01,.057,.061],[(n+i)/2,.288,(r+a)/2,.068,.078],[i,.42,a-.006,.084,.09],[i,.486,a,.092,.095],[i*.92,.496,a-.089,.096,.102],[e*.125,.479,.082,.106,.117],[e*.097,.499,-.043,.106,.115]],o,.045)),f.shape(`outsole`,`#d1c7a7`,n,.03,r+.034,.144,.038,.277),f.shape(`sneaker`,`#3a4447`,n,.08,r+.039,.145,.117,.268),f.shape(`orb`,`#827b6d`,n,.079,r+.113,.129,.038,.102,-.18);for(let t=0;t<3;t++)f.shape(`box`,`#b2ad9e`,n,.129-t*.007,r+.049+t*.021,.064,.006,.009,-.24,0,e*.11)}f.shape(`orb`,`#444a4b`,0,.481,-.031,.394,.201,.32),f.shape(`orb`,`#313b3b`,-.397,.124,-.109,.296,.223,.24),f.shape(`orb`,`#576263`,-.397,.188,-.091,.294,.114,.238,.13),f.limb(`tube`,`#202b2c`,[-.49,.207,-.125],[-.334,.237,-.139],.02,.02);let p=f.finish();p.position.set(s,0,c),p.rotation.y=l,e.add(p);let m=xd(n,r);m.addGeometry(Ed([[0,.035,.01,.168,.142],[0,.062,.021,.192,.164],[-.008,.103,.041,.19,.153],[-.011,.16,.056,.184,.139],[-.014,.251,.076,.19,.137],[-.015,.339,.098,.211,.145],[-.017,.416,.101,.226,.129],[-.017,.457,.102,.197,.111],[-.021,.483,.106,.131,.099],[-.023,.492,.11,.077,.075]],i)),m.shape(`neck`,u,-.026,.487,.13,.116,.155,.118,.21),m.head(-.033,.608,.161,u,d),m.shape(`orb`,`#2d393d`,-.033,.706,.15,.229,.115,.224,.1),m.shape(`orb`,`#3c4a4c`,-.034,.685,.251,.217,.025,.149,.13);for(let e of[-1,1]){let t=e*(e===1?.245:.269),n=e===1?.24:.185;m.addGeometry(Ed([[t,.201,n,.065,.064],[t,.221,n-.013,.072,.071],[e*.245,.277,.165,.074,.077],[e*.235,.351,.127,.081,.081],[e*.213,.416,.101,.087,.082],[e*.155,.446,.101,.079,.076]],a,.035));let r=e===1?[.106,.535,.331]:[-.06,.467,.455],i=[t,.212,n];m.limb(`forearm`,u,r,i,.083,.089),m.shape(`orb`,u,t,.216,n,.11,.11,.101),e===1?(m.shape(`hand`,u,.099,.545,.319,.079,.099,.086,-.39),m.shape(`box`,`#242d2e`,.125,.494,.319,.081,.03,.046,-.34)):m.shape(`leftHand`,u,-.046,.486,.457,.08,.071,.12,-.71)}m.shape(`box`,`#292f32`,.013,.569,.304,.189,.123,.1,-.04),m.shape(`orb`,`#232c2e`,.095,.549,.324,.066,.109,.081,-.08),m.shape(`box`,`#444a4b`,.069,.63,.291,.04,.023,.059),m.shape(`box`,`#202729`,.015,.623,.261,.079,.058,.075),m.shape(`tube`,`#353d3d`,.008,.565,.382,.119,.141,.119,Math.PI/2),m.shape(`tube`,`#d4cdb5`,.008,.565,.491,.143,.216,.143,Math.PI/2);for(let e of[.395,.456,.556])m.shape(`tube`,`#394244`,.008,.565,e,.147,.023,.147,Math.PI/2);m.shape(`tube`,`#b65437`,.008,.565,.588,.157,.014,.157,Math.PI/2),m.shape(`tube`,`#273337`,.008,.565,.632,.173,.077,.173,Math.PI/2),m.shape(`tube`,`#17252b`,.008,.565,.672,.144,.005,.144,Math.PI/2),m.shape(`orb`,`#40555d`,.008,.565,.675,.114,.114,.01),m.shape(`orb`,`#6e929c`,-.008,.586,.682,.03,.019,.003,0,0,-.41);let h=m.finish();return h.rotation.order=`YXZ`,h.position.set(s,.475,c),h.rotation.y=l,e.add(h),{upper:h,x:s,z:c,yaw:l}}),c=-1/0;return(e,t,n)=>{if(e>=c&&e-c<1/15)return;let r=Number.isFinite(c)&&e>c?1-Math.exp(-5*(e-c)):1;c=e;for(let{upper:e,x:i,z:a,yaw:o}of s){let s=t.x-i,c=t.z-a,l=Math.atan2(s,c)-o,u=Math.atan2(Math.sin(l),Math.cos(l)),d=n?o:o+q.clamp(u,-1.03,1.03),f=n?0:q.clamp(-Math.atan2(t.y-1.06,Math.hypot(s,c)),-.22,.1);e.rotation.y+=(d-e.rotation.y)*(n?1:r),e.rotation.x+=(f-e.rotation.x)*(n?1:r)}}}function kd(e,t,n){let r=2*Math.PI*e/(t*n),i=2*Math.max(1,Math.round(r/2));return{repeatX:i,offsetX:i%4==0?.5:-.5}}function Ad(e,t){let n=new G(3,e+.18,96,9),r=n.attributes.position,i=new N(new Float32Array(r.count*2),2);for(let n=0;n<r.count;n++){let a=n%97/96+.25;i.setXY(n,a*t.repeatX+t.offsetX,Math.hypot(r.getX(n),r.getY(n))/e)}return n.setAttribute(`coast`,i),n}function jd(e,t,n,r){let i={value:new U(t,n,r/(2*Math.PI))},a={value:e.map},o={value:0},s={value:0};return e.customProgramCacheKey=()=>`harbor-water-v1`,e.onBeforeCompile=e=>{Object.assign(e.uniforms,{quayPlate:a,quayWeight:o,quayDusk:s,portShape:i}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
      uniform vec3 portShape;
      attribute vec2 coast;
      varying vec2 vCoast;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
      vCoast=coast;
      // Shoot the eye ray through this ripple to the opposite quay. Interpolate
      // only the small signed angle correction, never a wrapped UV coordinate.
      vec2 pointXZ=(modelMatrix*vec4(position,1.)).xz/portShape.xy;
      vec2 rayXZ=pointXZ-cameraPosition.xz/portShape.xy;
      rayXZ/=max(length(rayXZ),.0001);
      float along=dot(pointXZ,rayXZ);
      float run=sqrt(max(0.,1.-dot(pointXZ,pointXZ)+along*along))-along;
      vec2 shore=pointXZ+rayXZ*max(0.,run);
      float crossXZ=pointXZ.y*shore.x-pointXZ.x*shore.y;
      vCoast.x+=portShape.z*atan(crossXZ,dot(pointXZ,shore));`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
      varying vec2 vCoast;
      uniform sampler2D quayPlate;
      uniform float quayWeight;
      uniform float quayDusk;`).replace(`#include <map_fragment>`,`#ifdef USE_MAP
      vec3 ripple=texture2D(map,vMapUv).rgb;
      float offshore=smoothstep(.28,1.,vCoast.y);
      float wave=clamp(ripple.g-.18,-.14,.25)*(1.-offshore*.85);
      vec2 coord=vec2(vCoast.x+wave*.067,clamp(.014+.282*offshore+wave*.062,.005,.30));
      vec3 reflected=texture2D(quayPlate,coord).rgb;
      vec3 water=ripple*diffuseColor.rgb;
      float gain=mix(.46,.58,quayDusk)+.22*offshore;
      diffuseColor.rgb=mix(water,reflected,quayWeight*gain)*(.86+.14*offshore);
      #endif`)},(t,n)=>{a.value=t||e.map,o.value=+!!t,s.value=+!!n}}function Md(e,t){return e(1024,512,(e,n,r)=>{e.fillStyle=`white`,e.fillRect(0,0,n,r),e.save(),e.scale(n/64,r/32),e.translate(32,16);let i=(t,n,r,i,a)=>{e.save(),e.translate(t,n),e.scale(r,i);let o=e.createRadialGradient(0,0,0,0,0,1);o.addColorStop(0,`rgba(28,39,59,${a})`),o.addColorStop(.58,`rgba(39,48,63,${a*.6})`),o.addColorStop(1,`rgba(39,48,63,0)`),e.fillStyle=o,e.fillRect(-1,-1,2,2),e.restore()};if(i(0,-9.45,25,.5,.22),t===`dock`){for(let e=-30;e<=30;e+=6)i(e+.12,-9.75,.56,.3,.52);for(let e of[-1,1]){for(let t of[21,29])i(e*t+.24,-6.51,1.75,.64,.44);for(let t=0;t<7;t++)i(18*e,-8.72+2.5*t,.24,.22,.44)}}else{for(let e of[-12,9])i(e,-10.49,5.1,2.1,.55);for(let e of[-19.7,19.7])i(e,-4.1,2.3,.93,.49);if(t===`timber`){i(0,-13.8,38,4.3,.27);for(let e=-24;e<=24;e+=6)i(e,-12.25,.95,.56,.59)}if(t===`field`)for(let e of[-18,-15,16])i(e,-14.5,2.95,1.8,.56)}let a=843,o=()=>(a=Math.imul(1664525,a)+1013904223>>>0)/4294967296;for(let e=0;e<120;e++)i(o()*60-30,o()*30-15,1+o()*5,.5+o()*2,.019+o()*.05);e.restore(),e.fillStyle=`#fff`,e.fillRect(0,0,18,18)})}function Nd(e,t){let{position:n,uv:r}=e.attributes;for(let e=0;e<r.count;e++)t?r.setXY(e,.5+n.getX(e)/64,.5-n.getZ(e)/32):r.setXY(e,.006,.994)}function Pd(){let e=[],t=[],n=[],r=[],i=0;for(let a of[-12,9])for(let o=0;o<2;o++)for(let s=0;s<6;s++){if(s===(o?4:1))continue;let c=(i*7+(a>0?3:0))%12,l=1.66+c%5*.045,u=l*160/288,d=a+(s-2.5)*(o?.81:.83),f=.085+.42*o,p=o?-10.76:-9.77,m=(o?.75:.91)+c%3*.025;for(let[n,o]of[[0,0],[1,0],[1,1],[0,1]]){let s=(n-.5)*u;e.push(d+s,f+l*o,p+s*Math.sign(a)*.14),t.push((c+.012+(i%3?n:1-n)*.976)/12,.507+.485*o),r.push(m,m*.98,m*.93)}let h=i++*4;n.push(h,h+1,h+2,h,h+2,h+3)}let a=new R;return a.setAttribute(`position`,new Z(e,3)),a.setAttribute(`color`,new Z(r,3)),a.setAttribute(`uv`,new Z(t,2)),a.setIndex(n),a}var Fd=1.08;function Id(e){return e.userData.backdrop=!0,e}function Ld(e,t=1,n=new W){let r=e.backdrop,i=r.gain*e.exposure*t/Fd;return n.set(r.tint).multiplyScalar(i)}function Rd(e,t,n=1){let r=Ld(t,n,new W),i=new W(t.backdrop.haze),a=new Set;return e.traverse(e=>{let n=e.material?Array.isArray(e.material)?e.material:[e.material]:null;if(n)for(let e of n){if(a.has(e))continue;a.add(e);let n=e.userData;if(n.haze)e.color.copy(i),e.opacity=t.backdrop.hazeAlpha;else if(n.backdrop)n.backdropBase??(n.backdropBase=e.color.clone()),e.color.copy(n.backdropBase).multiply(r);else continue;n.backdropGain=(n.backdropGain||new W).copy(r)}}),r}function zd(){let e=document.createElement(`canvas`);e.width=4,e.height=128;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.45,`rgba(255,255,255,.35)`),n.addColorStop(.78,`rgba(255,255,255,1)`),n.addColorStop(.92,`rgba(255,255,255,.8)`),n.addColorStop(1,`rgba(255,255,255,.25)`),t.fillStyle=n,t.fillRect(0,0,4,128);let r=new St(e);return r.colorSpace=zr,r}function Bd(e){if(!e.radius)return{geometry:new Pn(e.width,e.height),z:e.z};let t=Math.min(e.width/e.radius,Math.PI*2),n=t>=Math.PI*1.999,r=Math.max(16,Math.ceil(t*20));return{geometry:new Ln(e.radius,e.radius,e.height,r,1,!0,n?0:Math.PI-t/2,n?Math.PI*2:t),z:0,full:n}}function Vd(e,t){let n=document.createElement(`canvas`);n.width=128,n.height=16;let r=n.getContext(`2d`,{willReadFrequently:!0});r.drawImage(e,0,0,e.width,Math.max(1,Math.round(e.height*.12)),0,0,128,16);let i=r.getImageData(0,0,128,16).data,a=e=>i[e]*.3+i[e+1]*.59+i[e+2]*.11,o=[];for(let e=0;e<i.length;e+=4)o.push(a(e));let s=o.slice().sort((e,t)=>e-t)[Math.floor(o.length*.45)],c=(e,t)=>{let n=0,r=0,o=0,c=0;for(let l=0;l<16;l++)for(let u=e;u<t;u++){let e=(l*128+u)*4;a(e)>=s&&(n+=i[e],r+=i[e+1],o+=i[e+2],c++)}return c?[n/c,r/c,o/c,c/((t-e)*16)]:[0,0,0,0]},l=c(0,128),u=[];for(let e=0;e<8;e++){let t=c(e*16,e*16+16),n=.5*Math.min(1,t[3]*1.5);u.push([0,1,2].map(e=>l[e]+(t[e]-l[e])*n))}let d=new Float32Array(t*4);for(let e=0;e<t;e++){let n=Math.max(0,Math.min(7,(e+.5)/t*8-.5)),r=Math.min(6,Math.floor(n)),i=n-r,a=i*i*(3-2*i);for(let t=0;t<3;t++)d[e*4+t]=u[r][t]+(u[r+1][t]-u[r][t])*a;d[e*4+3]=255}return d}function Hd(e,t=.16){let n=document.createElement(`canvas`);n.width=e.width,n.height=e.height;let r=n.getContext(`2d`),i=Math.round(e.height*t);r.drawImage(e,0,0);let a=document.createElement(`canvas`);a.width=256,a.height=i;let o=a.getContext(`2d`),s=Vd(e,256),c=o.createImageData(256,i);for(let e=0;e<i;e++){let t=1-e/(i-1),n=t*t*(3-2*t);for(let t=0;t<256;t++){let r=(e*256+t)*4;c.data[r]=s[t*4],c.data[r+1]=s[t*4+1],c.data[r+2]=s[t*4+2],c.data[r+3]=Math.round(255*n)}}return o.putImageData(c,0,0),r.drawImage(a,0,0,256,i,0,0,e.width,i),n}function Ud(e,t,n,{repeatX:r=6,offsetX:i=0,fallback:a=`#4a6482`,segments:o=64,scaleX:s=1}={}){let c=[],l=[],u=[];for(let r=0;r<=8;r++){let i=r/8,a=e*Math.cos(i*Math.PI*.5),s=t+(n-t)*Math.sin(i*Math.PI*.5);for(let e=0;e<=o;e++){let t=e/o,n=t*Math.PI*2;c.push(a*Math.sin(n),s,a*Math.cos(n)),l.push(t,1-i)}}let d=o+1;for(let e=0;e<8;e++)for(let t=0;t<o;t++){let n=e*d+t,r=n+1,i=n+d,a=i+1;u.push(n,r,i,r,a,i)}let f=new R;f.setAttribute(`position`,new Z(c,3)),f.setAttribute(`uv`,new Z(l,2)),f.setIndex(u);let p=document.createElement(`canvas`);p.width=256,p.height=32;let m=p.getContext(`2d`);m.fillStyle=a,m.fillRect(0,0,256,32);let h=new St(p);h.colorSpace=zr,h.wrapS=xt,h.wrapT=Dt,h.repeat.x=r,h.offset.x=i;let g=Id(new P({map:h,side:1,fog:!1,toneMapped:!1,depthWrite:!1})),_=new J(f,g);_.scale.x=s,_.name=`backdrop-sky-cap`,_.renderOrder=-2;function v(e,{zenithScale:t=.84}={}){if(!e||!(e.width>0&&e.height>0))return;let n=p.width,r=p.height,i=Vd(e,n),a=0,o=0,s=0;for(let e=0;e<n*4;e+=4)a+=i[e],o+=i[e+1],s+=i[e+2];a=a/n*t,o=o/n*t,s=s/n*t;let c=m.createImageData(n,r);for(let e=0;e<r;e++){let t=e/(r-1),l=t*t*(3-2*t);for(let t=0;t<n;t++){let r=t*4,u=(e*n+t)*4;c.data[u]=Math.round(i[r]+(a-i[r])*l),c.data[u+1]=Math.round(i[r+1]+(o-i[r+1])*l),c.data[u+2]=Math.round(i[r+2]+(s-i[r+2])*l),c.data[u+3]=255}}m.putImageData(c,0,0),h.needsUpdate=!0}return{mesh:_,syncFromImage:v,dispose(){f.dispose(),g.dispose(),h.dispose()}}}function Wd(e){let t=new K;t.name=`backdrop-depth`;let n=zd(),r=new P({map:n,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,side:+!!e.radius});r.userData.haze=!0;let{geometry:i,z:a}=Bd(e),o=new J(i,r);return o.scale.x=e.scaleX||1,o.position.set(0,e.y+e.height/2,a),o.renderOrder=-1,t.add(o),{group:t,dispose(){n.dispose(),r.dispose(),i.dispose()}}}var Gd={dock:{z:-28.8,radius:28.8,scaleX:55/28.8,y:-.6,height:7.5,width:245},valley:{z:-22.6,radius:22.6,scaleX:47/22.6,y:-.05,height:6.2,width:214},promenade:{z:-20,radius:20,scaleX:45.5/20,y:-.05,height:6.4,width:208},galilee:{z:-19,radius:19,scaleX:43.5/19,y:-.05,height:9.2,width:200},street:{z:-17.1,y:-.2,height:10.5,width:56},harbor:{z:-17.1,y:-.6,height:9.5,width:56},roof:{z:-35,radius:35,y:-12,height:20,width:120}};function Kd(){let e=new qr(new Uint8Array([0,0,0,0]),1,1);return e.colorSpace=zr,e.needsUpdate=!0,e}var qd=`#f6ecd7`,Jd=`#e9eef0`,Yd=`#bd4435`,Xd=`#e75c3c`,Zd=`#365565`,Qd=`#394951`,$d=`#adbac1`;function ef(e){let t=[],n=[],r=new W;function i(e,i){r.set(i);for(let i=1;i<e.length-1;i++)for(let a of[e[0],e[i],e[i+1]])t.push(...a),n.push(r.r,r.g,r.b)}function a(e,t,n,r){let a=e.map(([e,t,n,r])=>[[e,t,-r*.61],[e,n-(n-t)*.18,-r],[e,n,-r*.74],[e,n,r*.74],[e,n-(n-t)*.18,r],[e,t,r*.61]]);i(a[0],t);for(let e=1;e<a.length;e++)for(let o=0;o<6;o++){let s=(o+1)%6;i([a[e-1][o],a[e][o],a[e][s],a[e-1][s]],o===2?n:o===5?r:t)}i(a.at(-1),t)}function o(e,t,n){let r=e.map(([e,n])=>[e,n,-t]),a=e.map(([e,n])=>[e,n,t]);i(r,n),i(a,n);for(let t=0;t<e.length;t++){let o=(t+1)%e.length;i([r[t],r[o],a[o],a[t]],n)}}function s(r){let i=new R;i.setAttribute(`position`,new Z(t,3)),i.setAttribute(`color`,new Z(n,3));let a=new J(i,e);return a.name=r,a}return{polygon:i,hull:a,fin:o,mesh:s}}function tf(e){let t=ef(e);t.hull([[-2.05,.25,.42,.05],[-.7,.06,.46,.22],[.67,-.11,.43,.3],[1.24,-.04,.28,.18]],Yd,qd,Qd),t.hull([[-.56,.37,.51,.23],[-.34,.41,.76,.25],[.44,.41,.75,.27],[.87,.36,.44,.25]],Zd,qd,Qd);for(let e of[-1,1]){let n=t=>t*e;t.polygon([[-.55,.74,n(.14)],[.39,.75,n(.14)],[.29,.8,n(1.93)],[-.42,.76,n(1.98)]],qd),t.polygon([[-.42,.76,n(1.98)],[.29,.8,n(1.93)],[.23,.8,n(2.2)],[-.4,.77,n(2.19)]],Yd),t.polygon([[-1.89,.35,0],[-1.28,.36,0],[-1.56,.39,n(.83)],[-1.88,.39,n(.82)]],qd),t.polygon([[.1,.06,n(.21)],[.17,.05,n(.21)],[-.09,.76,n(1.5)],[-.15,.76,n(1.5)]],$d);for(let e of[-.54,.59])t.polygon([[e,.14,n(.22)],[e+.08,.13,n(.22)],[e-.04,-.37,n(.46)],[e-.12,-.37,n(.46)]],Qd);let r=[[-1.04,-.41,.05],[-.82,-.47,.12],[.72,-.47,.13],[1.16,-.32,.04]];for(let e=1;e<r.length;e++){let[i,a,o]=r[e-1],[s,c,l]=r[e];t.polygon([[i,a,n(.48-o)],[s,c,n(.48-l)],[s,c,n(.48+l)],[i,a,n(.48+o)]],qd),t.polygon([[i,a,n(.48+o)],[s,c,n(.48+l)],[s,c-.105,n(.48)],[i,a-.105,n(.48)]],$d)}}t.fin([[-1.99,.33],[-1.93,1.03],[-1.74,1],[-1.22,.36]],.045,Yd);for(let e of[-.048,.048])t.polygon([[-1.94,.81,e],[-1.65,.81,e],[-1.56,.7,e],[-1.96,.7,e]],qd);for(let e of[-1,1])t.polygon([[-1.71,.31,e*.1],[-.67,.2,e*.228],[.68,.12,e*.302],[1.15,.13,e*.21],[.68,.19,e*.305],[-.67,.26,e*.23]],qd);t.hull([[1.2,.01,.28,.16],[1.45,.12,.18,.035]],Qd,$d,Qd);let n=t.mesh(`Harbor floatplane`),r=ef(e);for(let e of[-1,1])r.polygon([[0,0,-.03],[0,0,.03],[0,e*.62,.08],[0,e*.67,-.035]],Qd);let i=r.mesh(`Floatplane propeller`);return i.position.set(1.37,.15,0),n.add(i),{aircraft:n,propeller:i}}function nf(e){let t=ef(e);t.hull([[-2.25,.32,.48,.055],[-.84,.13,.42,.13],[-.5,-.16,.49,.3],[.6,-.29,.52,.39],[1.1,-.12,.27,.19]],Xd,qd,Qd),t.hull([[-.51,.21,.49,.31],[-.2,.22,.65,.36],[.53,.18,.57,.39],[1.05,.08,.27,.22]],Zd,qd,Qd),t.fin([[-2.13,.35],[-2.28,1],[-2.07,.96],[-1.76,.36]],.045,qd),t.fin([[-.08,.61],[-.07,.89],[.03,.89],[.06,.61]],.05,Qd);for(let e of[-.38,.38]){t.polygon([[-.83,-.38,e],[.87,-.38,e],[1,-.3,e],[.9,-.45,e],[-.82,-.45,e]],Qd);for(let n of[-.4,.51])t.polygon([[n,-.12,e*.68],[n+.08,-.12,e*.68],[n+.18,-.42,e],[n+.1,-.42,e]],Qd);t.polygon([[.13,.19,e*1.01],[.19,.19,e*1.01],[.1,.57,e*.95],[.04,.57,e*.95]],qd)}let n=t.mesh(`Harbor helicopter`),r=ef(e);for(let e of[-1,1])r.polygon([[0,0,-.035],[0,0,.035],[e*1.86,0,.1],[e*1.87,0,-.045]],Qd);let i=r.mesh(`Main rotor`);return i.position.y=.89,n.add(i),{aircraft:n,rotor:i}}function rf(e){let t=ef(e);t.hull([[-1.96,.02,.38,.44],[-1.31,-.06,.43,.62],[.9,-.05,.48,.57],[2.06,.23,.58,.034]],`#194454`,qd,`#182e3d`),t.hull([[-1.91,.31,.4,.46],[-1.3,.34,.44,.63],[.9,.39,.49,.58],[2.07,.5,.59,.035]],Xd,qd,Qd),t.hull([[-.7,.42,.91,.38],[-.45,.42,1.04,.42],[.55,.44,1.01,.42],[.93,.46,.64,.32]],qd,qd,Qd),t.hull([[-.54,.68,.89,.4],[-.42,.68,.95,.44],[.55,.68,.93,.44],[.86,.65,.72,.36]],Zd,$d,Qd);for(let e of[-.446,.446])t.polygon([[-.04,.66,e],[.03,.66,e],[.04,.96,e],[-.025,.96,e]],qd);t.hull([[-.73,.96,1.03,.46],[.62,.96,1.04,.46],[.66,1,1.04,.4]],Yd,Xd,Qd),t.fin([[-.28,1.03],[-.27,1.41],[-.21,1.41],[-.2,1.03]],.03,Jd);for(let e of[-1,1])t.polygon([[-1.65,.06,e*.42],[-2.3,.06,e*.51],[-3.76,.06,e*.9],[-2.22,.06,e*.65]],`#bedbd4`),t.polygon([[-2.65,.05,e*.36],[-4.02,.05,e*.56],[-3.43,.05,e*.38]],`#83b5b3`);return t.mesh(`Pilot launch and wake`)}function af(e){let t=ef(e);t.hull([[-.4,0,.055,.04],[-.13,-.095,.11,.13],[.15,-.06,.13,.11],[.27,.01,.11,.075]],qd,Jd,Qd),t.polygon([[.22,.06,-.04],[.45,.03,0],[.22,.06,.04]],`#dda05a`),t.polygon([[-.13,.03,0],[-.46,.08,-.21],[-.54,.08,.13]],qd);for(let e of[-1,1]){let n=t=>e*t;t.polygon([[-.22,.045,n(.08)],[.14,.08,n(.07)],[.12,.23,n(.57)],[-.09,.22,n(.77)],[-.13,.14,n(.39)]],$d),t.polygon([[.12,.23,n(.57)],[.01,.17,n(.98)],[-.19,.1,n(1.13)],[-.09,.22,n(.77)]],Jd),t.polygon([[.01,.17,n(.98)],[-.31,.02,n(1.3)],[-.19,.1,n(1.13)],[-.09,.22,n(.77)]],Qd)}let n=t.mesh(`Harbor gull`),r=n.geometry,i=r.attributes.position,a=i.clone();for(let e=0;e<i.count;e++){let t=Math.max(0,Math.abs(i.getZ(e))-.14);a.setY(e,i.getY(e)-t*t*.56)}return r.morphAttributes.position=[a],n.updateMorphTargets(),n}function of(e){let t=new K;t.name=`North Dock harbor traffic`,e.add(t);let n=new P({vertexColors:!0,side:2}),{aircraft:r,propeller:i}=tf(n),{aircraft:a,rotor:o}=nf(n),s=rf(n),c=af(n),l=[c,c.clone(),c.clone()];t.add(r,a,s,...l);let u=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`);function d(e,t=!1){let n=u?.matches?0:e,c=n+10,d=Math.floor(c/30)%2,f=c%30/22,p=d?a:r;if(r.visible=!d&&f<1,a.visible=!!d&&f<1,p.visible){let e=d?-1:1;p.position.set(e*(-27+f*54),2.48+.14*Math.sin(f*Math.PI),-17.15),p.rotation.set(.035*Math.cos(f*Math.PI*2),d?Math.PI-.14:.11,e*.026),d?o.rotation.y=n*9:i.rotation.x=.32+n*12}let m=(n+13)%76,h=m>=38;s.rotation.y=h?.12:Math.PI-.12,s.position.set((h?-1:1)*(25-m%38*50/38),-.57,-13.55);for(let e=0;e<l.length;e++){let r=l[e],i=n*.129+e*.17+.48;if(r.visible=!t||e<2,!r.visible)continue;let a=n*1.07+e*2.3;r.position.set(-3+12*Math.sin(i)-e*2.95,.94+e*.2+.14*Math.sin(i*2),-11.85-.95*(1-Math.cos(i))-.24*e),r.rotation.order=`YXZ`,r.rotation.y=Math.atan2(1.45*Math.sin(i),12*Math.cos(i))+.78,r.rotation.x=.2+.19*Math.sin(i-.3),r.morphTargetInfluences[0]=.15+Math.max(0,Math.sin(a*.34))*(.45+.4*Math.sin(a*5.6)),r.scale.setScalar(1-e*.12)}}return d(0),{update:d}}function sf(e,t){let n=e.createLinearGradient(-12,-7,11,7);n.addColorStop(0,`#427b82`),n.addColorStop(.57,`#50878b`),n.addColorStop(1,`#447781`),e.fillStyle=n,e.fillRect(-14,-7.5,28,15);for(let n=0;n<36;n++){let r=t()*28-14,i=t()*15-7.5,a=1+t()*2.8,o=e.createRadialGradient(r,i,0,r,i,a);o.addColorStop(0,n%2?`rgba(215,231,213,.13)`:`rgba(26,68,79,.15)`),o.addColorStop(1,`rgba(157,183,170,0)`),e.fillStyle=o,e.fillRect(r-a,i-a,2*a,2*a)}for(let n=0;n<34e3;n++)e.fillStyle=n%2?`rgba(221,226,207,.14)`:`rgba(31,50,55,.16)`,e.fillRect(t()*28-14,t()*15-7.5,.013+t()*.025,.016+t()*.022)}function cf(e,t){let n=new K,r=[];function i(e,t,n,i,a){let o=e.attributes.position,s=new W(t),c=new Float32Array(o.count*3);for(let e=0;e<c.length;e+=3)c[e]=s.r,c[e+1]=s.g,c[e+2]=s.b;e.setAttribute(`color`,new N(c,3)),e.translate(n,i,a),Nd(e,r.length===0),r.push(e)}function a(e,t,n,r,a,o,s){i(new ft(a,o,s),e,t,n,r)}function o(e,t,n,r,a,o){i(new Ln(a,a,o,10),e,t,n,r)}let s=72877;function c(){return s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296}let u=29.5,d=56/u;a(`#a19983`,0,-.32,4.4,72,.61,29.2),a(`#a08e72`,0,-.48,-10.26,72,.77,.47),a(`#d7c6a0`,0,-.035,-10.23,72,.12,.52);for(let e=-36;e<=36;e+=2.6)a(`#d8ae58`,e,.029,-10.19,1.31,.018,.17),a(`#625c51`,e,.032,-9.74,.027,.012,.66);for(let e=-30;e<=30;e+=6)o(`#575856`,e,.025,-9.76,.25,.08),o(`#504e48`,e,.2,-9.76,.13,.32),o(`#dcac55`,e,.39,-9.76,.19,.1);for(let e of[-1,1]){for(let t=18;t<=36;t+=3.4)a(`#8d8779`,t*e,-.003,-2,.022,.014,17);for(let t of[-6,-2,2,6])a(`#918b7d`,e*27,-.002,t,22,.014,.021);for(let t of[21,29,35]){let n=t*e;for(let e of[-.7,.7])a(`#486063`,n+e,.2,-6.6,.09,.4,.55);for(let e=0;e<3;e++)a(`#966e4e`,n,.43,-6.82+e*.18,2,.09,.15)}for(let t of[23.5,34.5]){let n=t*e;o(`#536368`,n,1.64,-8.8,.073,3.28),a(`#4b5f66`,n,3.29,-8.8,.8,.16,.32),a(`#f5ce94`,n,3.2,-8.8,.67,.043,.27)}}let f=e(128,128,e=>{e.strokeStyle=`#405b60`,e.lineWidth=3.6,e.beginPath();for(let t=-1;t<=2;t++)e.moveTo(64*t,0),e.lineTo(64*t+64,128),e.moveTo(64*t,0),e.lineTo(64*t-64,128);e.stroke()});f.wrapS=f.wrapT=yt,f.anisotropy=Math.min(4,t);let p=new P({map:f,side:2,transparent:!0,depthWrite:!1}),m=[];function h(e,t,n,r){let a=1.02,s=new Pn(e,a),c=s.attributes.uv;for(let t=0;t<c.count;t++)c.setXY(t,c.getX(t)*e/.56,c.getY(t)*a/.54);s.rotateY(r),s.translate(t,.59,n),m.push(s);let l=Math.cos(r),u=-Math.sin(r),d=Math.ceil(e/2.65);for(let r=0;r<=d;r++){let i=e*(r/d-.5);o(`#4c6263`,t+l*i,.62,n+u*i,.041,1.2)}i(new ft(e,.048,.046).rotateY(r),`#728781`,t,1.14,n)}h(36,0,-8.72,0);for(let e of[-1,1])h(15,e*18,-1.22,Math.PI/2);n.add(new J(cc(m),p));for(let e of m)e.dispose();let g=e(512,256,(e,t,n)=>{e.fillStyle=`#367984`,e.fillRect(0,0,t,n);for(let r=0;r<2300;r++){let i=c()*t,a=c()*n,o=2+c()**2*35;e.strokeStyle=r%3?`rgba(24,76,93,.25)`:`rgba(232,220,176,.36)`,e.lineWidth=.7+c()*1.6,e.beginPath(),e.moveTo(i,a),e.quadraticCurveTo(i+o*.45,a+c()*2,i+o,a-.55),e.stroke()}});g.wrapS=g.wrapT=yt,g.repeat.set(16,16),g.anisotropy=Math.min(t,8);let _=kd(56,13,1792/717);_.offsetX+=.33;let{repeatX:v,offsetX:y}=_,b=new J(Ad(u,_),new P({map:g,fog:!1,toneMapped:!1})),x=jd(b.material,56,u,v);b.rotation.x=-Math.PI/2,b.scale.x=d,b.position.set(0,-.59,0),n.add(b);let S=new Ln(u,u,13,64,1,!0),C=new J(S,Id(new P({side:1,fog:!1,toneMapped:!1,map:Kd()})));C.scale.x=d,C.visible=!1,C.position.set(0,2.01,0),n.add(C);let w=Ud(u,8.47,34,{repeatX:v,offsetX:y,fallback:`#8bb4cc`,scaleX:d});w.mesh.visible=!1,n.add(w.mesh);let T=new Map,E=new Er,D=!1,O=null;function A(e){if(e===O)return;O=e,b.material.color.set(e?`#cc9bb5`:`#ffffff`),x(null,e);let t=e?l:k;function n(t){x(t,e),C.material.map=t,C.material.needsUpdate=!0,C.visible=!0,w.syncFromImage(t.userData.picture||t.image,{zenithScale:e?.78:.88}),w.mesh.visible=!0}if(T.has(t)){let e=T.get(t);C.visible=!!e,w.mesh.visible=!!e,e&&n(e)}else C.visible=!1,w.mesh.visible=!1,T.set(t,null),E.load(t,r=>{D?r.dispose():(r.colorSpace=zr,r.wrapS=xt,r.repeat.x=v,r.offset.x=y,r.anisotropy=8,r.userData.picture=r.image,r.image=Hd(r.image),T.set(t,r),O===e&&n(r))},void 0,()=>T.delete(t))}let ee=new J(cc(r),new Y({vertexColors:!0,roughness:.95,map:Md(e,`dock`)}));n.add(ee);for(let e of r)e.dispose();let j=of(n),M=window.matchMedia(`(prefers-reduced-motion: reduce)`);return{group:n,setDusk:A,update(e,t){M.matches||(g.offset.x=Math.sin(e*.11)*.012,g.offset.y=e*.007),j.update(e,t)},dispose(){D=!0,S.dispose(),w.dispose();for(let e of T.values())e&&e!==C.material.map&&e.dispose();T.clear()}}}function lf(e,t,n=null){let r=Xr[e],i=new K,a=[],o=new U,s=new U(0,1,0);function c(e,t,n,r,i){let o=new W(t),s=e.attributes.position.count,c=new Float32Array(s*3);for(let e=0;e<s;e++)o.toArray(c,e*3);e.setAttribute(`color`,new N(c,3)),e.translate(n,r,i),Nd(e,a.length===0),a.push(e)}function l(e,t,n,r,i,a,o){c(new ft(i,a,o),e,t,n,r)}function u(e,t,n,r,i=6){o.set(n[0]-t[0],n[1]-t[1],n[2]-t[2]);let a=new Ln(r,r,o.length(),i);a.applyQuaternion(new Wr().setFromUnitVectors(s,o.normalize())),c(a,e,(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2)}let d=72017;function f(){return d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296}function p(e,t,n,i=.46){for(let a of[-1,1])l(r.apron,e+a*n*.38,i/2,t,.12,i,.4);for(let r=0;r<3;r++)l(`#ad8a62`,e,i,t+.18*(r-1),n,.085,.16)}let m=r.galilee?19.5:r.promenade?20.5:23.2,h=r.galilee?44:r.promenade?46:48,g=new Ln(m+.2,m+.2,.42,64);if(g.scale(h/m,1,1),c(g,r.ground,0,-.23,0),l(r.accent,0,-.04,-9.86,52,.13,.32),!r.galilee)for(let e of[-12,9]){l(r.type===`river`?`#8b7554`:r.type===`field`?`#a48b67`:`#9e9482`,e,.035,-10.64,6.55,.075,2.2);for(let t=0;t<9;t++)l(`#766f60`,e,.077,-9.63-t*.245,6.48,.01,.022);p(e,-10.15,6.1),p(e,-11.14,6.1,.88)}function _(e,t,n){l(`#877761`,e,.16,t,n,.34,.82),l(`#c5b598`,e,.34,t,n+.07,.065,.88),l(`#4d4a37`,e,.38,t,n-.1,.045,.68);let i=[],o=[],s=[],c=new W,u=r.promenade?[`#527363`,`#72a079`,`#a6af70`]:[`#465936`,`#778344`,`#9caa55`];for(let e=0;e<n*10;e++){let t=(f()-.5)*(n-.3),r=(f()-.5)*.5,a=.21+f()*.48;for(let n=0;n<11;n++){let l=n*2.4+e,d=Math.cos(l),p=Math.sin(l),m=.12+.36*f(),h=a*(1.16-m),g=i.length/3;i.push(t,0,r,t+d*m*.46+p*.073,h*.76,r+p*m*.46-d*.073,t+d*m,h,r+p*m,t+d*m*.46-p*.073,h*.76,r+p*m*.46+d*.073),c.set(u[Math.floor(f()*3)]);for(let e of[.38,.84,1.38,1])s.push(c.r*e,c.g*e,c.b*e);o.push(g,g+1,g+2,g+2,g+3,g,g,g+2,g+1,g+2,g,g+3)}}let d=new R;d.setAttribute(`position`,new Z(i,3)),d.setIndex(o),d.setAttribute(`uv`,new N(new Float32Array(2*i.length/3),2)),d.setAttribute(`color`,new Z(s,3)),d.setAttribute(`normal`,new N(new Float32Array(i.length),3));let p=d.attributes.normal;for(let e=0;e<p.count;e++)p.setXYZ(e,0,1,0);d.translate(e,.392,t),Nd(d,!1),a.push(d)}if(!r.galilee&&r.type!==`river`)for(let[e,t]of[[-21,4.7],[-5.9,3.4],[3.7,2.8],[16.7,5.9]])_(e,-10.35,t);for(let e of[-1,1]){for(let t of[-7.1,-4.4,-1.7,1,3.7,6.4]){let n=e*16.36;if(l(r.accent,n,.02,t,.12,.035,1.55),r.type===`field`)for(let n=0;n<7;n++)l(n%2?`#b69b57`:`#c5a76a`,e*(21.4+n*.71),.05,t,.28,.14,2.6);else l(`#9b9882`,e*18.1,-.003,t,3,.035,.026)}if(p(e*19.7,-4.1,2.5),r.galilee)for(let t of[-6.8,0,6.8])l(r.apron,e*20.6,.42,t,.45,.84,2.4);else for(let t of[-7.5,2.1,6.3]){let n=e*(21.5+f()*1.9);l(`#a39679`,n,.14,t,1.38,.29,1.08),u(`#786947`,[n,.2,t],[n,1.5,t],.115);for(let e=0;e<3;e++){let r=new $n(1,6,4).rotateY(e*.65);r.scale(.67+e*.09,.55+e*.08,.65),c(r,e===0?`#596345`:e===1?`#748156`:`#83905d`,n+(e-1)*.48,1.57+(e===1?.33:0),t)}}}if(r.galilee)l(`#46382b`,0,.012,-13.4,50,.03,7.2),l(`#3a2e25`,0,.34,-10.6,34,.68,.26),l(`#e8c478`,0,.7,-10.58,34,.05,.3),l(`#5e4632`,0,.44,-14.9,50,.88,.32),l(`#e8c478`,0,.9,-14.88,50,.06,.36);else if(r.type===`timber`){for(let e=-24;e<=24;e+=6)l(`#856647`,e,3,-12.25,.24,6,.3),l(`#42604f`,e,1.13,-12.25,.31,2.26,.37),u(`#a48257`,[e,4.22,-12.25],[e+1.4,5.82,-12.25],.106),u(`#a48257`,[e,4.22,-12.25],[e-1.4,5.82,-12.25],.106),e<24&&(u(`#c09b6b`,[e,5.76,-12.25],[e+3,6.61,-12.25],.11),u(`#c09b6b`,[e+3,6.61,-12.25],[e+6,5.76,-12.25],.11));l(`#785b40`,0,5.79,-12.25,52,.22,.36),l(`#baa480`,0,6.64,-13.8,52,.22,4.8);for(let e=-24;e<=24;e+=6)l(`#e0d5b5`,e,5.69,-12.2,1.85,.09,.3)}else if(r.type===`school`){for(let e of[-15,12]){for(let t of[-3.5,3.5])for(let n of[-11.8,-13.6])l(`#e0e3d9`,e+t,1.45,n,.105,2.9,.13);for(let t of[-11.8,-13.6])l(`#32688a`,e,2.92,t,7.7,.18,.16);for(let t=-8;t<=8;t++)l(`#b9d3d7`,e+t*.47,3.04,-12.75,.24,.09,2.64)}for(let e=-24;e<=24;e+=3)l(`#5b91aa`,e,.8,-14.75,.065,1.62,.065);for(let e of[.61,1.52])l(`#8baab1`,0,e,-14.75,50,.035,.04)}else if(r.type===`river`){l(`#59918c`,0,-.003,-16,50,.025,8.8);for(let e=0;e<74;e++)l(e%3?`#78a29a`:`#acc3a7`,f()*46-23,.013,-12-f()*6.4,1+f()*2,.008,.022);for(let e=0;e<62;e++){let e=f()*46-23,t=-11.63-f()*.9;for(let n=0;n<3;n++){let r=e+n*.14,i=r+f()*.25,a=.46+f()*.89;u(n%2?`#83875b`:`#a29b5e`,[r,0,t],[i,a,t-.06],.035,4),n===0&&u(`#835e3d`,[i-.015,a-.18,t-.058],[i+.012,a+.06,t-.063],.053,6)}}for(let e of[-19,16]){for(let t=0;t<8;t++)l(`#a08b69`,e,.12,-11.7-t*.29,1.54,.11,.25);for(let t of[-.62,.62])u(`#705e4e`,[e+t,0,-13.5],[e+t,.43,-13.5],.085)}}else if(r.type===`promenade`){l(`#c8b798`,0,.06,-13.2,52,.12,3.4),l(`#dfd1b2`,0,.34,-14.85,52,.56,.34);for(let e=-25;e<=25;e+=2.5)l(`#9cb2bf`,e,.86,-14.82,.055,.52,.055);for(let e of[.82,1.1])l(`#e4edf2`,0,e,-14.82,50,.045,.05);for(let e of[-16,15]){for(let t of[-3.4,3.4])for(let n of[-11.9,-13.9])l(`#e6eef2`,e+t,1.42,n,.13,2.84,.13);for(let t of[-11.9,-13.9])l(`#286078`,e,2.86,t,7.4,.17,.16);for(let t=-8;t<=8;t++)l(`#cfa36e`,e+t*.44,2.98,-12.9,.22,.08,2.42)}l(`#dbc79e`,0,-.006,-16,50,.022,2.2),l(`#286680`,0,-.004,-17.8,48,.025,2.4);for(let e=0;e<28;e++)l(e%2?`#8ad0dc`:`#d8f3f7`,f()*44-22,.014,-16.8-f()*1.6,1.4+f()*2.4,.008,.05)}else{for(let e of[-18,-15,16]){let t=-14.5,n=1.25,r=2.73+(e===16?.4:0);c(new Ln(n,n,r,18),`#a9aa96`,e,r/2,t),c(new dn(1.35,.68,18),`#8c9383`,e,r+.34,t);for(let n of[.27,.94,1.67,2.36])c(new Ln(1.268,1.268,.053,18),`#7b897b`,e,n,t)}l(`#938b70`,1,1.05,-15.95,8.2,2.1,2.5);for(let e=0;e<48;e++)l(`#aaa68c`,-3+e*.17,1.04,-14.68,.042,2.05,.033);for(let e of[-1,1])c(new ft(8.6,.105,1.52).rotateX(e*.24),`#91694d`,1,2.22,-15.95+e*.7);for(let e=0;e<8;e++)l(`#c0a168`,0,-.004,-18-e*.48,44,.03,.23)}let v=new J(cc(a),new Y({vertexColors:!0,roughness:.91,map:Md(t,r.galilee?`indoor`:r.type)}));i.add(v);for(let e of a)e.dispose();if(n&&!r.galilee){let e=new J(Pd(),new P({map:n,vertexColors:!0,alphaTest:.42,toneMapped:!1}));e.name=`Local supporters`,Id(e.material),i.add(e)}let y=t(1024,128,(e,t,n)=>{e.fillStyle=r.apron,e.fillRect(0,0,t,n),e.fillStyle=r.accent,e.fillRect(0,0,t,8),e.fillRect(0,120,t,8),e.fillStyle=`#fbf2dd`,e.textAlign=`center`,e.textBaseline=`middle`,e.font=`900 61px Arial,sans-serif`,e.fillText(r.name,335,68,570),e.fillStyle=r.accent,e.fillRect(644,30,4,66),e.direction=`rtl`,e.font=`bold 62px Arial,sans-serif`,e.fillText(r.he,818,65,304)}),b=new J(new Pn(7.1,.89),new P({map:y}));b.position.set(-1.45,.53,-8.95),i.add(b);let x=-.25,S=r.galilee?10.8:r.promenade?11:13.6,C=r.promenade?.23:r.type===`timber`&&!r.galilee?.38:0,w=h/m,T=new Ln(m,m,S,64,1,!0),E=new J(T,Id(new P({side:1,fog:!1,toneMapped:!1,map:Kd()})));E.scale.x=w,E.position.y=x+S/2,E.visible=!1,i.add(E);let D=typeof document<`u`?Ud(m,x+S-.04,30,{fallback:r.sky,scaleX:w}):null;D&&(D.mesh.visible=!1,i.add(D.mesh));let O=!1,k=jt(e);return{group:i,ready:k&&typeof document<`u`?new Promise(e=>{new Er().load(k,t=>{if(O){t.dispose(),e();return}let n=t.image;r.galilee||(t.image=Hd(n)),t.colorSpace=zr,t.wrapS=xt;let i=kd(h,S,t.image.width/t.image.height);t.repeat.x=i.repeatX,t.offset.x=i.offsetX+C,t.anisotropy=8,E.material.map=t,E.material.needsUpdate=!0,E.visible=!0,D&&(D.mesh.material.map.repeat.x=t.repeat.x,D.mesh.material.map.offset.x=t.offset.x,D.syncFromImage(n,{zenithScale:r.galilee?.74:.86}),D.mesh.visible=!0),e()},void 0,()=>e())}):Promise.resolve(),dispose(){O=!0,T.dispose(),D?.dispose()}}}function uf(e){let t=new St(e);return t.colorSpace=zr,t}function df(e,t){let n=oi(t),r=new Map,i=n.map(t=>{if(!r.has(t.kind)){let e=uf(Wt(t.kind));r.set(t.kind,Id(new P({map:e,transparent:!0,depthWrite:!1,toneMapped:!1})))}let n=new Pn(t.width,t.height),i=new J(n,r.get(t.kind));return i.name=`Scenery `+t.kind,e.add(i),i}),a=n.map(()=>-1);return function(e,r,o){let s=Si(n,t,e,r,o);for(let e=0;e<n.length;e++){let t=n[e],r=i[e];if(r.visible=t.visible,!r.visible)continue;r.position.set(t.x,t.y,t.z);let o=t.frame+(t.facing<0?t.frames:0);if(a[e]===o)continue;a[e]=o;let s=r.geometry.attributes.uv,c=(t.frame+ +(t.facing<0))/t.frames,l=(t.frame+(t.facing<0?0:1))/t.frames;s.setX(0,c),s.setX(1,l),s.setX(2,c),s.setX(3,l),s.needsUpdate=!0}return s}}function ff(e){let t=new P({toneMapped:!1,color:`#bac4c7`}),n=new J(new Pn(39,.67),t);n.position.set(0,3.54,-11.05),e.add(n);let r=null,i=null,a=null,o=-1;return{set(e){if(r===e)return;r=e,i?.dispose();let n=uf(tr(e));n.wrapS=yt,n.repeat.x=5.7,n.anisotropy=2,i=n,t.map=n,t.needsUpdate=!0},update(e,n,r){r?(a||(a=uf(r.image),a.wrapS=yt,a.repeat.x=5.7),o!==r.version&&(a.needsUpdate=!0,o=r.version),t.map=a):(t.map=i,i&&(i.offset.x=wn(e,n)))},dispose(){i?.dispose(),a?.dispose()}}}function pf(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`);t.fillStyle=`#3c4654`,t.fillRect(0,0,256,256);let n=[`#797e87`,`#80848a`,`#6f7883`,`#868788`,`#747c85`];for(let e=0;e<8;e++)for(let r=-1;r<5;r++){let i=64*r+e%2*32,a=e*32,o=Math.abs(e*11+r*5);t.fillStyle=n[o%5],t.fillRect(i+1,a+1,62,30),t.fillStyle=`#c5c4bc40`,t.fillRect(i+2,a+1,60,1),t.fillRect(i+1,a+2,1,28),t.fillStyle=`#242c3742`,t.fillRect(i+2,a+30,60,1);for(let e=0;e<7;e++){let n=i+4+(o*17+e*29)%54,r=a+4+(o*13+e*19)%23;t.fillStyle=e%2?`#d6d1c626`:`#2d354026`,t.fillRect(n,r,2+e%2,1+e%2)}}let r=new St(e);r.colorSpace=zr,r.wrapS=r.wrapT=yt,r.repeat.set(22,22),r.anisotropy=4;let i=new J(new Pn(75,75),new Y({map:r,roughness:.95}));return i.rotation.x=-Math.PI/2,i.position.y=-.022,i}function mf(e){let t=[[-28,-17.5],[28,-17.5],[28,24],[-28,24],[-28,-17.5]],n=[1.75,1.25,1.75,1.25],r=[],i=[],a=[],o=e?-3.6:-1.55,s=e?13.8:14.9,c=2.5-n[0]/2;for(let e=0;e<4;e++){let[l,u]=t[e],[d,f]=t[e+1],p=c+n[e];r.push(l,o,u,d,o,f,l,s,u,d,s,f),i.push(c,0,p,0,c,1,p,1);let m=r.length/3-4;a.push(m,m+1,m+2,m+1,m+3,m+2),r.push(l,s,u,d,s,f,0,32,3.25),i.push(c,.992,p,.992,(c+p)*.5,.996);let h=r.length/3-3;a.push(h,h+1,h+2),c=p}let l=new R;return l.setAttribute(`position`,new Z(r,3)),l.setAttribute(`uv`,new Z(i,2)),l.setIndex(a),l}function hf(e){if(typeof document>`u`)return Kd();let t=document.createElement(`canvas`);t.width=512,t.height=256;let n=t.getContext(`2d`);if(!n)return Kd();let r=n.createLinearGradient(0,0,0,t.height);e?(r.addColorStop(0,`#213552`),r.addColorStop(.38,`#496584`),r.addColorStop(.54,`#ba8c69`),r.addColorStop(.6,`#546b7d`),r.addColorStop(1,`#1e3343`)):(r.addColorStop(0,`#396191`),r.addColorStop(.44,`#6d92b8`),r.addColorStop(.62,`#d4ccbc`),r.addColorStop(.72,`#6b747d`),r.addColorStop(1,`#3a4651`)),n.fillStyle=r,n.fillRect(0,0,t.width,t.height);let i=e?142:154;n.fillStyle=e?`#344456`:`#4e5d6c`;let a=e?[[0,42,26],[40,34,38],[72,56,22],[126,28,44],[152,64,18],[214,38,34],[250,48,26],[296,36,48],[330,68,24],[396,42,36],[436,76,20]]:[[0,46,34],[44,36,52],[78,52,38],[128,42,60],[168,58,44],[224,38,50],[260,54,36],[312,44,58],[354,50,42],[402,40,54],[440,72,38]];for(let[e,t,r]of a)n.fillRect(e,i-r,t,r+20);if(e){n.beginPath(),n.arc(140,i-44,12,Math.PI,0),n.fill(),n.fillStyle=`#5c6670`,n.fillRect(311,i-64,3,36),n.fillRect(298,i-64,28,3),n.fillStyle=`rgba(255,205,148,0.18)`;for(let e=0;e<6;e++)n.fillRect(48+e*18,i+14+e*14,190-e*16,2)}else{n.fillStyle=`#5d6e79`;for(let e=18;e<500;e+=54)n.beginPath(),n.arc(e,i+6,15,Math.PI,0),n.fill();n.fillStyle=`#8c6f59`,n.fillRect(0,i+14,t.width,18)}let o=new St(t);return o.colorSpace=zr,o.wrapS=xt,o}function gf(e,t=!1,{timeoutMs:n=4e3,loadTexture:r=null}={}){let i=new K,a=[],o=[];function s(e,t,n,r,i,o,s,c=a){let l=new ft(r,i,o),u=new W(s),d=l.attributes.position.count,f=new Float32Array(d*3);for(let e=0;e<d;e++)u.toArray(f,e*3);l.setAttribute(`color`,new N(f,3)),l.translate(e,t,n),c.push(l)}function c(e,t){i.add(new J(cc(e),t));for(let t of e)t.dispose()}i.add(pf()),s(0,.05,-10.2,41,.12,.24,`#8a9697`);for(let e of[-12,7.4]){for(let t of[-1,1])s(e+t*1.18,.24,-11.08,.26,.47,.66,`#707c86`),s(e+t*1.18,.68,-11.38,.08,.54,.08,`#455565`);for(let t=-1;t<=1;t++)s(e,.48,-11.08+.18*t,3.25,.11,.15,`#ab7f60`);s(e,.9,-11.38,3.25,.17,.09,`#ad8261`)}for(let e of[-1,1]){for(let t of[-6.45,1.8,6.4]){let n=e*17.25;for(let e=-1;e<=1;e++)s(n+e*.15,.54,t,.13,.072,2.95,`#ae7f5a`);for(let e of[-1,1])s(n,.28,t+e*1.06,.4,.48,.09,`#364451`)}for(let t of[-5,4])s(e*16.5,.72,t,.085,.08,6.2,`#6c878e`);for(let t of[-8.1,-5,-1.9,.9,4,7.1])s(e*16.5,.38,t,.085,.75,.085,`#54707a`)}let l=[];for(let[e,n]of[[-19,-2.2],[2.2,19]]){for(let r=e;!t&&r<=n+.86;r+=.43)for(let t of[-1,1]){let i=Math.max(e,r-.86),a=Math.min(n,r);if(a<=i)continue;let o=e=>.15+1.3*(t>0?(e-r+.86)/.86:(r-e)/.86);l.push(i,o(i),-10.23,a,o(a),-10.23)}t&&s((e+n)/2,.53,-10.23,n-e,.047,.047,`#87929a`),s((e+n)/2,t?1.02:1.46,-10.23,n-e,.054,.061,`#71828a`);for(let t=e;t<=n;t+=2.7)s(t,.78,-10.23,.065,1.51,.065,`#687980`);s(n,.78,-10.23,.065,1.51,.065,`#687980`)}if(t){for(let e of Ir)s(e,1.85,-11.9,.085,3.7,.085,`#5d635f`);for(let e=1;e<Ir.length;e++){let t=Ir[e-1],n=(Ir[e]-t)/9;for(let e=0;e<9;e++){let r=ur(e/9),i=ur((e+1)/9);l.push(t+e*n,r,-11.9,t+(e+1)*n,i,-11.9),e&&(s(t+e*n,r-.072,-11.9,.032,.144,.032,`#564940`),s(t+e*n,r-.17,-11.9,.092,.132,.092,e%3?`#ffc58c`:`#fff0be`,o))}}}let u=new R;u.setAttribute(`position`,new Z(l,3)),i.add(new ze(u,new V({color:`#78878c`,transparent:!0,opacity:.42,depthWrite:!1})));for(let e of zt){s(e,.22,-10.35,.44,.44,.44,`#546472`),s(e,2.82,-10.35,.135,5.35,.135,`#7f919b`),s(e,5.47,-10.04,.095,.095,.78,`#a1aeb0`),s(e,5.4,-9.67,1.05,.22,.3,`#35454f`);for(let t of[-1,1])s(e+t*.246,5.37,-9.513,.398,.108,.018,`#ffedca`,o);s(e,5.285,-9.67,.82,.022,.2,`#ffdba4`,o)}c(a,new Y({vertexColors:!0,roughness:.86})),c(o,new P({vertexColors:!0,toneMapped:!1}));let d={value:0},f=hf(t),p=Id(new P({fog:!1,toneMapped:!1,map:f}));p.onBeforeCompile=t?e=>{e.uniforms.harborTime=d,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float harborTime;`).replace(`#include <map_fragment>`,`
        #ifdef USE_MAP
          vec2 coastUv=vMapUv;
          float water=1.-smoothstep(.27,.44,coastUv.y);
          coastUv.x+=water*.00125*sin(coastUv.y*161.+harborTime*1.25);
          coastUv.y+=water*.00085*sin(coastUv.x*47.-harborTime*.78);
          diffuseColor*=texture2D(map,coastUv);
          // Golden-hour Mediterranean water glints and warm coastal horizon air.
          float swell=sin(coastUv.x*132.+harborTime*1.45)*sin(coastUv.y*228.-harborTime*1.12);
          float glint=pow(max(0.,swell),4.)*water*smoothstep(.04,.34,coastUv.y);
          float horizonWarm=smoothstep(.24,.40,coastUv.y)*(1.-smoothstep(.41,.62,coastUv.y));
          diffuseColor.rgb+=vec3(.30,.22,.11)*glint+vec3(.055,.036,.018)*horizonWarm;
        #endif`)}:e=>{e.fragmentShader=e.fragmentShader.replace(`#include <map_fragment>`,`
      #ifdef USE_MAP
        diffuseColor*=texture2D(map,vMapUv);
        // Gentle coastal sun-haze band near the promenade skyline horizon.
        float coastBand=smoothstep(.28,.44,vMapUv.y)*(1.-smoothstep(.45,.66,vMapUv.y));
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.03,1.01,.98)+vec3(.032,.028,.022),coastBand*.65);
      #endif`)};let m=new J(mf(t),p);m.visible=!0,i.add(m);let h=!1,g=!1,_=null,v=null;return{group:i,ready:e&&(r||typeof document<`u`)?new Promise(t=>{let i=()=>{g||(g=!0,v!==null&&(clearTimeout(v),v=null),t())};v=setTimeout(i,n);let a=r||((e,t,n,r)=>new Er().load(e,t,n,r));try{a(e,e=>{h?(e?.dispose?.(),i()):(e.colorSpace=zr,e.wrapS=xt,e.anisotropy=8,_=e,m.material.map=e,m.material.needsUpdate=!0,m.visible=!0,i())},void 0,()=>i())}catch{i()}}):Promise.resolve(),updateWater:t?(e,t)=>{d.value=t?0:e}:null,dispose(){h=!0,v!==null&&(clearTimeout(v),v=null),_?.dispose?.(),f?.dispose?.()}}}function _f(e,t,n){let r=new St(n);r.colorSpace=zr,r.wrapS=r.wrapT=yt,r.repeat.y=2,r.anisotropy=4;function i(e){let t=r.image;(t.width!==e.width||t.height!==e.height)&&r.dispose(),r.image=e,r.needsUpdate=!0}let a=bn(e=>{r.repeat.y=1,r.wrapT=Dt,i(e)}),o=[];function s(e,n,r,i,a,s,c){let l=Pt(e),u=Math.cos(s),d=Math.sin(s),f=(e,t)=>[r+e*u+t*d,a-e*d+t*u];for(let[e,r]of l.entries()){let a=Ne(f(r.center,0)[0]);for(let e=0;e<4;e++){let t=n/4,l=-e*.34,u=new Pn(r.width,t+.025),d=u.attributes.uv,p=[];for(let t=0;t<d.count;t++){let i=d.getX(t),o=d.getY(t),s=(e+.008+o*.984)/4,l=r.width/(n*2);d.setXY(t,r.phase+(r.mirror?1-i:i)*l,(1-a+s)/2);let u=c*(.89+.11*o)*(.98-.055*e);p.push(u*.99,u,u*1.025)}u.setAttribute(`color`,new Z(p,3));let[m,h]=f(r.center,l);u.rotateY(s),u.translate(m,i-n/2+(e+.5)*t,h),o.push(u)}if(e===l.length-1)continue;let u=(r.center+l[e+1].center)/2;for(let e=0;e<8;e++){let r=i-n/2+(e+1)*n/8,a=-e*.17+.045,[o,c]=f(u,a-.1);t.part(null,`box`,e%2?`#35404a`:`#303a45`,o,r-.5,c,.53,1,.24,0,s);let[l,d]=f(u,a+.024);t.part(null,`box`,e%3?`#af925d`:`#e1be77`,l,r-.025,d,.35,.03,.05,0,s)}}}s(40,2.77,0,2.04,-11.32,0,.79);for(let e of[-1,1])s(23,2.75,e*18.22,1.99,-.25,-e*Math.PI/2,.66),s(10.4,2.75,e*14.6,1.99,11.24,Math.PI,.61);let c=cc(o);o.forEach(e=>e.dispose());let l=Id(new P({map:r,vertexColors:!0})),u=new J(c,l);u.name=`Raked supporter sections`,e.add(u);let d=new Pn(1,1,16,4),f=d.attributes.position,p=d.attributes.uv,m=[];f.setUsage(_n),p.setUsage(_n);for(let e=0;e<f.count;e++){let t=p.getX(e),n=.77+.16*Math.cos(7*Math.PI*t)+.05*Math.cos(13*Math.PI*t);m.push(n,n,n)}d.setAttribute(`color`,new Z(m,3));let h=new P({vertexColors:!0,side:2,map:Kd()}),g=new J(d,h);g.visible=!1,g.frustumCulled=!1,g.name=`Three-point supporter banner`,e.add(g);let _=g.clone();_.name=`Baseline three-point banner`,e.add(_);let v=``,y=[];return{setClubs(e){a.setClubs(e);let t=e.map(e=>[e.name,e.colors.body,e.colors.accent,e.colors.shade,e.colors.light].join(`:`)).join(`/`);t!==v&&(v=t,y.forEach(e=>e.dispose()),y=e.map(e=>{let t=new St(ci(e));return t.colorSpace=zr,t}))},setFallback(e){a.atlas||i(e)},update(e,t,n){let r=wi(t,e,n);if(_.visible=g.visible=r>.015&&y.length===2,!g.visible)return;let i=t.team,a=y[i];h.map!==a&&(y.includes(h.map)||h.map.dispose(),h.map=a,h.needsUpdate=!0),g.position.set(En[i],3.56,-10.99);let o=i===0?1:-1;_.position.set(o*17.99,3.42,-2.55),_.rotation.y=-o*Math.PI/2;let s=n?0:Math.sin(e*4);for(let e=0;e<f.count;e++){let t=p.getX(e),n=Math.floor(e/17)/4*r;f.setXYZ(e,(t-.5)*4.65,-n*(1.98+.08*Math.sin(Math.PI*t)),.06*Math.cos(t*Math.PI*7)+n*(.16+.1*s*Math.sin(t*9+n*2))),p.setY(e,1-n)}f.needsUpdate=!0,p.needsUpdate=!0},dispose(){a.dispose(),r.dispose(),y.forEach(e=>e.dispose()),c.dispose(),l.dispose(),d.dispose(),h.dispose()}}}var vf={width:1280,height:720,rows:[[512,720],[340,512],[168,340],[0,168]],seats:[0,115,247,379,511,643,775,907,1039,1171,1280]},yf=2.44/720,bf=.42,xf=.84,Sf=.9;function Cf(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function wf(e,t,n=7.7){let r=Cf(t),i=vf.seats.length-1,a=[];for(let t=-Math.floor(e/2/n)*n;t<=e/2-1e-6;t+=n)Math.abs(t)<e/2-.9&&a.push(t);let o=[],s=[];for(let t=0;t<vf.rows.length;t++){let n=[],c=-e/2+(t%2?.22:0),l=-1,u=[];for(;c<e/2;){let t=a.find(e=>c+.3>e-.9/2&&c<e+.9/2);if(t!=null){c=t+Sf/2;continue}u.length||(u=Array.from({length:i},(e,t)=>t));let o=-1;for(let e=0;e<u.length*2;e++){let e=Math.floor(r()*u.length),t=u[e],n=s.find(e=>Math.abs(e.x+e.w/2-(c+.22))<.25);if(t!==l&&t!==n?.person){o=t,u.splice(e,1);break}}o<0&&(o=u.pop());let[d,f]=[vf.seats[o],vf.seats[o+1]],p=(f-d)*yf,m=a.find(e=>e-.9/2>c&&e-.9/2<c+p),h=Math.min(e/2,m==null?1/0:m-Sf/2);c+p>h?c=h:(n.push({x:c,w:p,person:o,mirror:r()<.45,shade:.9+r()*.2,warm:r()}),l=o,c+=p)}o.push(n),s=n}return{rows:o,aisles:a}}function Tf(e,t,n){let r=wf(e,n),i=[],a=[],o=[],s=[],c=(e,t,n,r,c,l,u,d,f)=>{let p=i.length/3;i.push(...e,...t,...n,...r),a.push(...c,...l,...u,...d),o.push(...f),s.push(p,p+1,p+2,p,p+2,p+3)},l={pos:[],col:[],idx:[]},u=(e,t,n,r,i,a,o)=>{let s=l.pos.length/3;l.pos.push(e,r,i,t,r,i,t,r,a,e,r,a,e,n,i,t,n,i,t,r,i,e,r,i);for(let e=0;e<4;e++)l.col.push(.3*o,.31*o,.33*o);for(let e=0;e<4;e++)l.col.push(.2*o,.21*o,.23*o);l.idx.push(s,s+1,s+2,s,s+2,s+3,s+4,s+5,s+6,s+4,s+6,s+7)},d=0,f=[];for(let[n,i]of r.rows.entries()){let[a,o]=vf.rows[n],s=(o-a)*yf,l=-n*bf,p=1-o/vf.height,m=1-a/vf.height,h=t*xf**n;for(let e of i){let[t,n]=[vf.seats[e.person],vf.seats[e.person+1]],r=t/vf.width,i=n/vf.width;e.mirror&&([r,i]=[i,r]);let a=h*e.shade,o=.97+.06*e.warm,u=a*.86,f=e=>[e*.9*o,e*.97,e*1.06/o];c([e.x,d,l],[e.x+e.w,d,l],[e.x+e.w,d+s,l],[e.x,d+s,l],[r,p],[i,p],[i,m],[r,m],[...f(u),...f(u),...f(a),...f(a)])}if(n<r.rows.length-1){let i=[-e/2,...r.aisles.flatMap(e=>[e-Sf/2,e+Sf/2]),e/2];for(let e=0;e<i.length;e+=2)i[e+1]>i[e]&&u(i[e],i[e+1],d+s-.06,d+s,l-.003,l-bf,xf**n*t*1.1)}f.push(d+s),d+=s}for(let e of r.aisles){let n=0;for(let[i]of r.rows.entries()){let[r,a]=vf.rows[i],o=(a-r)*yf,s=-i*bf;for(let r=0;r<2;r++){let a=n+o*r/2,c=n+o*(r+1)/2;u(e-Sf/2,e+Sf/2,a,c,s+.001-r/2*bf,s-bf*(r+1)/2,xf**i*t*1.5)}n+=o}}let p=(e,t,n,r,i,a)=>u(e,t,n,r,i,a,1.1);p(-e/2,e/2,.5,.54,.08,.04);for(let t=-e/2+.4;t<e/2;t+=1.6)p(t,t+.035,0,.5,.07,.05);let m=new R;m.setAttribute(`position`,new Z(i,3)),m.setAttribute(`uv`,new Z(a,2)),m.setAttribute(`color`,new Z(o,3)),m.setIndex(s);let h=new R;return h.setAttribute(`position`,new Z(l.pos,3)),h.setAttribute(`color`,new Z(l.col,3)),h.setIndex(l.idx),h.computeVertexNormals(),{photo:m,concrete:h,plan:r,height:d}}var Ef=[`#596d78`,`#835f53`,`#376b68`,`#c68a61`,`#777e86`,`#8b4c49`,`#3a536b`,`#b7ad99`,`#414455`],Df=[`#9b6652`,`#cc936e`,`#634639`,`#d2a286`,`#855e51`,`#ac805f`];function Of(){let e=[[.233,.415,.214],[.242,.451,.246],[.162,.478,.258],[-.094,.465,.251],[-.165,.506,.237],[-.206,.716,.254],[-.248,.858,.244],[-.255,.876,.219],[-.277,.853,.22]],t=[],n=[],r=[-1,-.82,0,.82,1];for(let[i,[a,o,s]]of e.entries()){for(let e of r){let n=e*e;t.push(e*s,o+n*(i<5?.021:-.022),a+n*(i<4?-.016:.061))}if(i)for(let e=0;e<r.length-1;e++){let t=(i-1)*r.length+e,a=t+r.length;n.push(t,t+1,a,a,t+1,a+1)}}let i=new R;i.setAttribute(`position`,new Z(t,3)),i.setIndex(n),i.computeVertexNormals();let a=new Y({roughness:.53,metalness:.02,side:2}),o=new Pe(i,a,w.length);o.name=`Lower bowl folding seats`;let s=new ln,c=new W;for(let[e,t]of w.entries())s.position.set(t.x-.22*t.normalX,t.seatY,t.z-.22*t.normalZ),s.rotation.y=Math.atan2(t.normalX,t.normalZ),s.updateMatrix(),o.setMatrixAt(e,s.matrix),c.set(t.tier?`#31515d`:`#32616b`).multiplyScalar(.86+.17*t.eagerness),o.setColorAt(e,c);return o.computeBoundingSphere(),o}function kf(e,t,n,r,i){let o=n(1024,450,(e,t,n)=>{e.fillStyle=`#132131`,e.fillRect(0,0,t,n);for(let n=0;n<9;n++){let i=19+n*47;e.fillStyle=n%2?`#273341`:`#23303e`,e.fillRect(0,i+7,t,36);for(let t=-1;t<25;t++){let a=t*44+n%2*21+r()*5,o=.71+n*.025;if(t%12==4||r()<.08)continue;let s=Ef[Math.floor(r()*Ef.length)],c=Df[Math.floor(r()*Df.length)];e.save(),e.translate(a,i),e.scale(o,o);function l(t,n,r,i,a){e.fillStyle=a,e.beginPath(),e.ellipse(t,n,r,i,0,0,Math.PI*2),e.fill()}l(0,23,14,17,s),l(0,3,7,9,c),l(0,-2,7.4,4.6,`#352d30`),l(-12,25,4,9,s),l(12,25,4,9,s),l(-11,32,3.7,6,c),l(11,32,3.7,6,c),e.restore()}}}),s=Id(new P({map:o,vertexColors:!0})),c={value:0};s.onBeforeCompile=e=>{e.uniforms.crowdTime=c,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float crowdTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        float seatPhase=position.x*2.3+position.z*1.9;
        transformed.y+=crowdTime>0.?sin(crowdTime*1.32+seatPhase)*.011+sin(crowdTime*2.63+position.x*6.7)*.005:0.;
        transformed.x+=crowdTime>0.?sin(crowdTime*.9+position.z*2.7+position.y*3.1)*.006:0.;`)};let l=[o];function u(e){e.colorSpace=zr,e.wrapS=yt,e.anisotropy=4,e.needsUpdate=!0}u(o);let d=_f(e,t,o.image),f=!0;i&&new Er().load(i,e=>{f?(u(e),d.setFallback(e.image),s.map=e,s.needsUpdate=!0,l.push(e)):e.dispose()},void 0,()=>{});let p=[];function h(t,n,r,i,a,o,c,l,u,d=s){let f=new Pn(t,n,16,2),m=f.attributes.uv,h=[];for(let e=0;e<m.count;e++){let t=m.getX(e),n=m.getY(e);m.setX(e,t*c+l);let r=(.44-.21*n)*u*(.95+.05*Math.cos(t*12));h.push(r*.88,r*.96,r*1.07)}if(f.setAttribute(`color`,new Z(h,3)),f.rotateY(o),f.translate(r,i,a),d===s){p.push(f);return}let g=new J(f,d);return e.add(g),g}let _=new P({vertexColors:!0,map:Kd()}),v=h(Kt*2,2.77,0,2.04,-11.29,0,2,0,1,_);v.visible=!1;let b=!1,S=!1,C=!1;function T(e){S=mi(e),v.visible=S&&C,S&&!b&&(b=!0,new Er().load(_i,e=>{f?(u(e),l.push(e),_.map.dispose(),_.map=e,_.needsUpdate=!0,C=!0,v.visible=S):e.dispose()},void 0,()=>{b=!1}))}let D=[];function O(e,t,n,r,i,a,o,s){let{photo:c,concrete:l}=Tf(e,o*.44,s);for(let e of[c,l])e.rotateY(a),e.translate(n,r-t/2,i);p.push(c),D.push(l)}O(42,2.44,0,4.77,-12.5,0,.68,1561);for(let e of[-1,1])O(24,2.48,e*19.3,4.55,-.25,-e*Math.PI/2,.45,1562+e);for(let e of[-1,1])O(11.4,2.48,e*15.1,4.55,12.48,Math.PI,.48,1566+e);let k=new J(cc(p),s);k.name=`Upper terracing`,e.add(k);for(let e of p)e.dispose();let A=new Y({vertexColors:!0,roughness:.86,metalness:.05}),ee=new J(cc(D),A);ee.name=`Upper terrace concrete`,e.add(ee);for(let e of D)e.dispose();let j=t.part;e.add(Of());let M=-1/0,N=0,te=w.length,ne=new R,re=new Z(new Float32Array(te*12),3).setUsage(_n),ie=new Z(new Float32Array(te*8),2).setUsage(_n),F=[],ae=[],I=new Int16Array(te).fill(-1),L=Id(new P({alphaTest:.32,vertexColors:!0,map:Kd()}));for(let[e,t]of w.entries()){let n=e*4;ae.push(n,n+1,n+2,n,n+2,n+3);for(let e=0;e<4;e++){let n=t.shade*(e<2?.82:1);F.push(n*.96,n,n*1.025)}}ne.setAttribute(`position`,re),ne.setAttribute(`uv`,ie),ne.setAttribute(`color`,new Z(F,3)),ne.setIndex(ae);let oe=new J(ne,L);oe.visible=!1,oe.frustumCulled=!1,e.add(oe);let se=[],ce,le,ue,de=Ye.baseRows;function fe(){if(!ce||se.length!==2)return;let e=m(ce,se,le,ue);de=e.height/fi.height,I.fill(-1);let t=new St(e);t.colorSpace=zr,t.anisotropy=4,L.map?.dispose(),L.map=t,L.needsUpdate=!0,oe.visible=!0,M=-1/0}new nt().load(ke,e=>{f&&(ce=e,fe())}),new nt().load(Te,e=>{f&&(le=e,fe())},void 0,()=>{}),new nt().load(Rn,e=>{f&&(ue=e,fe())},void 0,()=>{});function pe(e,t,n,r){let i=t;for(let t of e)t-1.04>i&&r((i+t-1.04)/2,t-1.04-i),i=t+1.04;n>i&&r((i+n)/2,n-i)}let me=H.filter(e=>!e.yaw).map(e=>e.x),he=H.filter(e=>e.x>18).map(e=>e.z);for(let e of[0,1]){let t=e?-10.57:-9.47,n=e?.83:.09;pe(me,-19,19,(r,i)=>{e&&j(null,`box`,`#253943`,r,.39,t-.2,i,.78,.92),j(null,`box`,`#293b46`,r,n+.36,t-.11,i,.065,.1)});for(let t of[-1,1]){let r=t*(e?17.96:16.99);pe(he,-8.81,8.59,(t,i)=>{e&&j(null,`box`,`#25343d`,r,.39,t,.97,.78,i),j(null,`box`,`#293b46`,r,n+.36,t,.1,.065,i)})}}for(let e of w){if(e.normalZ>=0)continue;let t=Math.atan2(e.normalX,e.normalZ),n=.18,r=e.x-e.normalX*n,i=e.z-e.normalZ*n;e.tier&&j(null,`box`,`#263943`,r,.395,i,.71,.79,.75,0,t),j(null,`box`,`#42535b`,r,e.seatY+.21,i,.095,.42,.11,0,t)}let ge=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),_e={},ve={};function ye(e,t,n,r,i=0,a=1){if(!oe.visible)return;let o=!1;for(let s=i;s<te;s+=a){let i=w[s];Qe(_e,i,t,e,n,!!le);let a=i.height*Ye.width/Ye.height,c=r.x-i.x,l=r.z-i.z,u=Math.hypot(c,l)||1,d=l/u,f=-c/u,{row:p,col:m,mirror:h,height:g}=y(ve,i,_e,t,-f,d,!!ue,n),_=p*Ye.columns+m,v=_*2+Number(h),b=u>1.8;for(let e=0;e<4;e++){let t=e===1||e===2,n=e>=2,r=(t?.5:-.5)*a+(n?_e.lean*.22:0),c=s*4+e,l=n?_e.forward:0;re.setXYZ(c,i.x+d*r+i.normalX*l,i.seatY+(n&&b?i.height*g:0),i.z+f*r+i.normalZ*l),I[s]!==v&&(ie.setXY(c,(_%fi.columns+(h===t?0:1))/fi.columns,(de-1-Math.floor(_/fi.columns)+ +!!n)/de),o=!0)}I[s]=v}o&&(ie.needsUpdate=!0),re.needsUpdate=!0}let be=new R,xe=[],Se=new Z(new Float32Array(x.length*12),3).setUsage(_n),Ce=new Z(new Float32Array(x.length*8),2).setUsage(_n);for(let e=0;e<x.length;e++){let t=e*4;xe.push(t,t+1,t+2,t,t+2,t+3)}be.setAttribute(`position`,Se),be.setAttribute(`uv`,Ce),be.setIndex(xe);let we=new P({alphaTest:.2,toneMapped:!1,color:`#ddd9d4`}),Ee=new J(be,we);Ee.frustumCulled=!1,e.add(Ee);function De(e,t){if(T(t),e.every((e,t)=>se[t]===e))return;se.splice(0,2,...e),fe(),d.setClubs(e),we.map?.dispose();let n=new St(et(e));u(n),we.map=n,we.needsUpdate=!0}function z(e,t,n){x.forEach((r,i)=>{let a=Ne(r),o=n?0:E(t,e,r,a),s=g(e,i,o,n),c=Math.cos(s),l=Math.sin(s),u=Ze(e,i,n),d=1.36+o*.16;for(let e=0;e<4;e++){let t=+(e===1||e===2),n=+(e>=2),o=(t-.414)*1.95,s=(n-.031)*1.95;Se.setXYZ(i*4+e,r+o*c-s*l,d+o*l+s*c,-9.94),Ce.setXY(i*4+e,(u+t)/8,(1-a+n)/2)}}),Se.needsUpdate=!0,Ce.needsUpdate=!0}let Oe=[],Ae=new St(Un());Ae.colorSpace=zr,Ae.anisotropy=2,new nt().load(a,e=>{f&&(Ae.image=Un(e),Ae.needsUpdate=!0)});for(let[e,{x:t,z:n,yaw:r}]of H.entries()){let i=new Pn(2.28,2.68),a=i.attributes.uv;for(let t=0;t<a.count;t++)a.setXY(t,(e%4+.004+a.getX(t)*.992)/4,(1-Math.floor(e/4)+.004+a.getY(t)*.992)/2);i.rotateY(r),i.translate(t,2.02,n),Oe.push(i);let o=Math.cos(r),s=Math.sin(r);function c(e,i,a,c,l,u,d){return j(null,`box`,d,t+o*e+s*a,i,n-s*e+o*a,c,l,u,0,r)}c(0,3.4,.035,2.41,.13,.22,`#38464b`);for(let e of[-1,1])c(e*1.175,1.99,.005,.1,2.78,.19,`#536269`);for(let e=0;e<6;e++){let t=.76-e*.127,n=.17+e*.31;c(0,t/2,n,1.97,t,.32,e%2?`#455056`:`#414c50`),c(0,t-.007,n+.135,1.9,.022,.047,`#c0ad7e`)}for(let e of[-1,1]){for(let t of[.22,.97,1.72])c(e*.96,1.08-.41*t,t,.038,.71,.038,`#8b9ba0`);let t=c(e*.96,1.02,.97,.048,.054,1.82,`#a3afb0`);t.rotation.order=`YXZ`,t.rotation.x=.389}}let B=new J(cc(Oe),new P({map:Ae}));e.add(B);for(let e of Oe)e.dispose();j(null,`box`,`#13232e`,0,3.54,-11.91,42,.25,.48),j(null,`box`,`#345551`,0,3.65,-11.62,41,.038,.05);for(let e of[-1,1])j(null,`box`,`#172632`,e*18.7,3.44,-.25,.48,.27,24);for(let e of[-15.4,-7.7,0,7.7,15.4]){j(null,`box`,`#1a2735`,e,4.79,-12.45,.34,2.24,.18);for(let t=0;t<5;t++)j(null,`box`,t%3?`#916440`:`#d08a48`,e-.1,3.8+t*.44,-12.34,.059,.054,.042)}j(null,`box`,`#0b1c2c`,0,6.24,-11.67,42,1.08,.64),j(null,`box`,`#426169`,0,5.83,-11.29,41,.055,.09);for(let e of[-1,1])j(null,`box`,`#1e2c38`,e*18.57,5.75,-.25,.4,.62,24);return{setClubs:De,update(e,t,n,r){let i=ge?.matches;if(c.value=n||i?0:e,n){if(e>=M&&e-M<1/12)return;M=e,d.update(e,t,i),z(e,t,i),ye(e,t,i,r)}else e!==M&&(M=e,N^=1,N?d.update(e,t,i):z(e,t,i),ye(e,t,i,r,N,2))},dispose(){f=!1,d.dispose(),L.map?.dispose(),we.map?.dispose();for(let e of l)e.dispose()}}}var Af=2048,jf=.015,Mf=9,Nf=1.5,Pf=1.6,Ff=26,If=new U,Lf=new U,Rf=new U,zf=new U(0,1,0);function Bf(e,t,n,r,i=Af){If.crossVectors(zf,t),If.lengthSq()<1e-8&&If.set(1,0,0),If.normalize(),Lf.crossVectors(t,If);let a=1/0,o=-1/0,s=1/0,c=-1/0;for(let e=0;e<r;e++){let t=n[3*e],r=n[3*e+1],i=n[3*e+2],l=t*If.x+r*If.y+i*If.z,u=t*Lf.x+r*Lf.y+i*Lf.z;l<a&&(a=l),l>o&&(o=l),u<s&&(s=u),u>c&&(c=u)}r||(a=o=s=c=0);let l=Math.max(Mf,o-a+2*Pf,c-s+2*Pf),u=i*jf,d=Math.min(u,Math.ceil(l/Nf)*Nf),f=d/i,p=Math.round((a+o)/2/f)*f,m=Math.round((s+c)/2/f)*f;Rf.copy(If).multiplyScalar(p).addScaledVector(Lf,m),e.target.position.copy(Rf),e.target.updateMatrixWorld(),e.position.copy(Rf).addScaledVector(t,Ff),e.updateMatrixWorld();let h=e.shadow.camera,g=d/2;return h.right!==g&&(h.left=h.bottom=-g,h.right=h.top=g,h.near=10,h.far=42,h.updateProjectionMatrix()),f}function Vf(e){let t=new P({map:e,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1});return t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#if defined( USE_COLOR )
        diffuseColor.a=clamp(diffuseColor.a*vColor.r,0.,1.);
      #endif`)},t.customProgramCacheKey=()=>`athlete-blob-alpha`,t}function Hf(e,t){let n=Math.max(0,e||0),r=n/Math.max(.35,t.y);return{dx:-t.x*r,dz:-t.z*r,scale:1+.42*n,alpha:1/(1+1.6*n)}}function Uf(e){let t=Math.max(0,e);return{alpha:1.35*(1-q.smoothstep(t,.01,.35)),scale:.86+.5*q.smoothstep(t,0,.35)}}var Wf=(e,t)=>{let n=document.createElement(`canvas`);return n.width=e,n.height=t,n};function Gf(e,t,n,r,i,a=Wf){let o=Math.ceil(t+r),s=Math.ceil(n+i);t=Math.floor(t),n=Math.floor(n),r=o-t,i=s-n;let c=a(r,i);return c.getContext(`2d`).drawImage(e,t,n,r,i,0,0,r,i),{x:t,y:n,copy:c}}function Kf(e,{x:t,y:n,copy:r}){e.clearRect(t,n,r.width,r.height),e.drawImage(r,t,n)}var qf=Math.PI*2,$=q.clamp,Jf={repeatX:3,offsetX:.5,turn:-.672};function Yf(e){return()=>(e=Math.imul(e,1664525)+1013904223|0,(e>>>0)/4294967296)}function Xf(e,t,n,r){let i=r?.image||document.createElement(`canvas`);i.width=e,i.height=t,n(i.getContext(`2d`),e,t);let a=r||new St(i);return a.needsUpdate=!0,a.colorSpace=zr,a}function Zf(e=!1,t=null,n=null,i=!1,a,o,s=null){let c=t||n||i?48:64;return Xf(32*c,19*c,(o,l,u)=>{let d=Yf(73001);o.scale(c,c),o.translate(l/c/2,u/c/2),o.fillStyle=i?`#343848`:n?.colors.shade||s?.colors.shade||t?.apron||(e?`#2b525b`:`#16343a`),o.fillRect(-16,-9.5,32,19),o.lineWidth=.025;for(let e=0;e<4;e++){o.strokeStyle=t?e%2?t.accent:t.floor:e%2?`#37615b`:`#4b776c`;let n=.18+.16*e;o.strokeRect(-14-n,-7.5-n,28+n*2,15+n*2)}if(o.save(),o.beginPath(),o.rect(-14,-7.5,28,15),o.clip(),i)We(o);else if(t)r(o,t);else if(e)sf(o,d);else{Tn(o,a?.image),Sr(o,a?.image),s&&ti(o,s,a?.inlay),pn(o);let e=o.createLinearGradient(-13,7,11,-7);e.addColorStop(0,`rgba(71,60,57,.10)`),e.addColorStop(.55,`rgba(251,236,207,.025)`),e.addColorStop(1,`rgba(255,243,219,.11)`),o.fillStyle=e,o.fillRect(-14,-7.5,28,15);for(let e of[-11,-5,1,7,13]){let t=o.createRadialGradient(e,3,0,e,3,4.6);t.addColorStop(0,`rgba(255,232,179,.23)`),t.addColorStop(1,`rgba(255,229,173,0)`),o.fillStyle=t,o.fillRect(e-4.6,-1.6,9.2,9.2)}}for(let r of[-1,1]){o.save(),o.scale(r,1);let c=i?`#c87e61`:n?.colors.body||t?.paint||(e?`#b47553`:r>0?`rgba(17,67,72,.91)`:`rgba(32,65,69,.90)`);if(s?Yn(o,s):(o.fillStyle=c,o.fillRect(8.2,-2.45,5.8,4.9)),!i&&!t&&!e)nr(o,a?.lane,s);else{o.fillStyle=`rgba(255,255,255,.04)`;for(let e=0;e<8;e++)o.fillRect(8.24+e*.73,-2.45,.35,4.9)}o.lineWidth=.058,o.strokeStyle=e||t||i?`#fff1cb`:`#faf4e7`,o.strokeRect(8.2,-2.45,5.8,4.9);function l(e,t,n,r,i){o.beginPath(),o.arc(e,t,n,r,i),o.stroke()}l(8.2,0,1.8,Math.PI*.5,Math.PI*1.5),o.setLineDash([.25,.21]),l(8.2,0,1.8,-Math.PI*.5,Math.PI*.5),o.setLineDash([]),l(12.4,0,1.25,Math.PI*.5,Math.PI*1.5);let u=Math.asin(6.55/6.75),d=12.4-Math.sqrt(6.75**2-6.55**2);o.beginPath(),o.moveTo(14,-6.55),o.lineTo(d,-6.55),o.arc(12.4,0,6.75,Math.PI+u,Math.PI-u,!0),o.lineTo(14,6.55),o.stroke();for(let e=0;e<4;e++)for(let t of[-1,1])o.beginPath(),o.moveTo(9+e*.96,2.46*t),o.lineTo(9+e*.96,2.65*t),o.stroke();o.restore()}o.fillStyle=`#183f43`,o.beginPath(),o.arc(0,0,1.84,0,qf),o.fill(),o.lineWidth=.06,o.strokeStyle=`#f7e7c1`,o.stroke(),o.strokeStyle=`#f7e7c1`,o.beginPath(),o.moveTo(0,-7.5),o.lineTo(0,-1.84),o.moveTo(0,1.84),o.lineTo(0,7.5),o.stroke(),o.save(),o.transform(1,0,-.27,1,0,0);let f=(e,t,n,r,i)=>{o.fillStyle=i,o.fillRect(e,t,n,r)};if(f(-1.06,-.61,.33,1.2,`#27debd`),f(-.86,-.61,.73,.26,`#27debd`),f(-.37,-.47,.28,.49,`#27debd`),f(-.84,-.07,.64,.23,`#27debd`),o.fillStyle=`#27debd`,o.beginPath(),o.moveTo(-.63,.09),o.lineTo(-.29,.09),o.lineTo(-.01,.58),o.lineTo(-.36,.58),o.fill(),f(.08,-.61,.98,.26,`#ff7969`),f(.08,-.48,.32,.96,`#ff7969`),f(.08,.33,.98,.26,`#ff7969`),o.restore(),t?.harbor&&Nn(o),o.lineWidth=.075,o.strokeStyle=`#fff0cd`,o.strokeRect(-13.96,-7.46,27.92,14.92),o.restore(),i)oe(o);else if(t)cn(o,t);else if(n)vt(o,n);else if(s)Xt(o,s);else{for(let t of[-1,1])o.save(),o.translate(t*14.79,0),o.rotate(t*Math.PI/2),o.fillStyle=`#e0ebd6`,o.font=`italic 900 .56px Arial`,o.textAlign=`center`,o.textBaseline=`middle`,o.fillText(e?`N O R T H   D O C K`:`R I M   C I R C U I T`,0,0),o.restore();for(let t of[-1,1])o.save(),o.translate(t*7.5,8.19),o.fillStyle=`#8ab7a5`,o.font=`bold .28px Arial`,o.textAlign=`center`,o.fillText(e?`P I E R   /   0 4`:`N I G H T   D I V I S I O N`,0,0),o.restore()}},o)}function Qf(e=!1,n=t,r=null){return Xf(1536,96,(t,i,a)=>{t.fillStyle=`#081e28`,t.fillRect(0,0,i,a);let o=e?[[`FAST BREAK`,`#ffe1a0`,`#43362e`],[`NORTH DOCK`,`#c8d4c7`,`#162d36`],[`FAST BREAK`,`#ffe1a0`,`#43362e`],[`RIM CIRCUIT`,`#efc684`,`#27383b`]]:[[n[0].name.toUpperCase(),n[0].colors.accent,n[0].colors.shade],[r?r.he:`NORTH DOCK ARENA`,r?.colors.light||`#b3c8c9`,r?.colors.shade||`#122633`],[n[1].name.toUpperCase(),n[1].colors.accent,n[1].colors.shade],[`RIM CIRCUIT`,`#e7d6a8`,`#1e3136`]];for(let e=0;e<o.length;e++){let[n,r,s]=o[e],c=e*i/4;t.fillStyle=s,t.fillRect(c,0,i/4-5,a),t.fillStyle=r,t.fillRect(c,4,i/4-5,3),t.font=`italic 900 `+(n.length>10?`36`:`45`)+`px Arial`,t.textBaseline=`middle`,t.fillText(n,c+22,54,280);for(let e=0;e<3;e++)t.beginPath(),t.moveTo(c+312+e*16,30),t.lineTo(c+323+e*16,30),t.lineTo(c+304+e*16,72),t.lineTo(c+293+e*16,72),t.fill()}t.fillStyle=`rgba(8,27,38,.17)`;for(let e=0;e<a;e+=4)t.fillRect(0,e,i,1)})}function $f(e){let t=Xf(128,128,(e,t,n)=>{e.fillStyle=`rgba(188,188,188,.502)`,e.fillRect(0,0,t,n);for(let t=0;t<4;t++)for(let n=0;n<4;n++){let r=n*32+16,i=t*32;e.fillStyle=`#503f35`,e.fillRect(r-6,i+14,4,1),e.fillRect(r+2,i+14,4,1),e.fillStyle=`rgba(131,115,105,.51)`,e.fillRect(r-1,i+19,2,1),e.fillStyle=`rgba(119,92,83,.51)`,e.fillRect(r-2,i+23,4,1)}}),n=new Y({map:t,vertexColors:!0,roughness:.64}),r=new qr(new Uint8Array([128,128,128,255]),1,1);r.needsUpdate=!0;let i={value:r},a=!1;return n.addEventListener(`dispose`,()=>{a=!0,i.value.dispose()}),new Er().load(Hc,t=>{a?t.dispose():(t.wrapS=yt,i.value=t,r.dispose(),e?.())}),new Er().load(Vc,r=>{a?r.dispose():(r.colorSpace=zr,n.map=r,t.dispose(),e?.())}),n.onBeforeCompile=(e,t)=>{e.uniforms.headComplexion=i,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 faceTile; attribute float eyeSurface; attribute float lifeBlink; varying vec3 vFaceTile; varying vec4 vHeadPoint; varying float vBlink;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
vFaceTile = faceTile; vHeadPoint = vec4(position,eyeSurface); vBlink = lifeBlink;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        // Sixteen sculpt profiles follow the sixteen atlas faces in one instance batch.
        vec2 faceShape=faceTile.xy/${3 .toFixed(1)};
        float front=smoothstep(0.015,.100,position.z);
        float jaw=exp(-pow(abs(position.y+.097)/.039,2.0));
        float cheek=exp(-pow(abs(position.y+.003)/.044,2.0));
        float bridge=exp(-pow(abs(position.x)/.037,2.0)-pow(abs(position.y+.015)/.066,2.0));
        transformed.x*=1.0+front*((faceShape.x-.5)*.145*jaw+(faceShape.y-.5)*.095*cheek);
        transformed.z+=front*((faceShape.y-.5)*.017*bridge+(faceShape.x-.5)*.010*jaw);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D headComplexion; varying vec3 vFaceTile; varying vec4 vHeadPoint; varying float vBlink;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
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
          // The Blender corneas sit behind actual eyelids. Deeper upper-lid
          // shading and a crisp dark limbal ring give focused, lifelike gaze.
          vec2 eye=vec2(abs(vHeadPoint.x)-.0510,vHeadPoint.y-.0202)/vec2(.0118,.0116);
          float r=length(eye), edge=clamp(fwidth(r),.04,.8);
          float canthus=smoothstep(.95,2.30,abs(eye.x));
          vec3 sclera=mix(vec3(.53,.48,.42),vec3(.38,.27,.22),canthus)
            *mix(.96,.44,smoothstep(-.12,.72,eye.y));
          float fibre=sin(atan(eye.y,eye.x)*23.+sin(r*13.))*(1.-smoothstep(.20,.65,edge));
          vec3 iris=mix(vec3(.135,.074,.034),vec3(.026,.016,.012),smoothstep(.52,.94,r))*(1.+.115*fibre);
          iris=mix(vec3(.008,.006,.005),iris,smoothstep(.42-edge,.42+edge,r));
          diffuseColor.rgb=mix(iris,sclera,smoothstep(.98-edge,.98+edge,r));
          // 1.61: the upper lid sweeps down over the cornea on a blink,
          // carrying the athlete's own skin tone and a soft lash shadow.
          float lid=vBlink*smoothstep(1.45,.80,r);
          diffuseColor.rgb=mix(diffuseColor.rgb,vColor.rgb*.91,lid);
          diffuseColor.rgb*=1.-.30*lid*smoothstep(.10,.80,eye.y);
        }`),Jc(e,t,`1.-vHeadPoint.w`,`max(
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
          reflectedLight.directSpecular+=directionalLights[0].color*.38*catchlight*(1.-vBlink);
        }
      #endif`)},n}function ep(e){let t=new qr(new Uint8Array([126,126,126,255]),1,1);t.needsUpdate=!0;let n={value:t},r=new Y({vertexColors:!0,roughness:.86}),i=!1;return r.addEventListener(`dispose`,()=>{i=!0,n.value.dispose()}),new Er().load(lr,r=>{i?r.dispose():(r.wrapS=r.wrapT=yt,r.colorSpace=``,n.value=r,t.dispose(),e?.())}),r.onBeforeCompile=e=>{e.uniforms.hairGrain=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 hairSkin; attribute float hairFade; attribute float hairLoose; attribute vec2 hairSway; varying vec4 vHair; varying vec3 vHairSkin;`).replace(`#include <color_vertex>`,`#include <color_vertex>
        vHairSkin=hairSkin;
        vHair=vec4(position,1.-hairFade);`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        // Free ends lag the skull under acceleration and landing; roots never leave it.
        transformed.xz+=hairSway*hairLoose;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D hairGrain; varying vec4 vHair; varying vec3 vHairSkin;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        vec3 p=vHair.xyz*7.;
        vec3 w=vHair.xyz*vHair.xyz;
        w/=max(dot(w,vec3(1.)),.00001);
        float fiber=texture2D(hairGrain,p.zy).r*w.x+texture2D(hairGrain,p.xz).r*w.y+texture2D(hairGrain,p.xy).r*w.z;
        // Light scattered by the tips still reaches a very dark lock. Carry
        // that small return independently of pigment so its fibres read.
        float tip=smoothstep(.36,.75,fiber)*vHair.w;
        diffuseColor.rgb*=1.+(fiber-126./255.)*1.45*vHair.w;
        diffuseColor.rgb+=vec3(.009,.007,.005)*tip;
        // Single hairs thin out over the skin; the edge is not one drawn line.
        float bareScalp=1.-vHair.w;
        bareScalp=clamp(bareScalp+(.494-fiber)*5.*bareScalp*(1.-bareScalp),0.,1.);
        diffuseColor.rgb=mix(diffuseColor.rgb,vHairSkin,bareScalp);`)},r}function tp(e,t=13){let n=new Hn(e.map(([e,t])=>new S(e,t)),t),r=n.attributes.position;for(let t=0;t<r.count;t++){let[,,n=0,i=1]=e[t%e.length];r.setZ(t,r.getZ(t)*i+n)}return n.computeVertexNormals(),n}function np(e,t,n,r,i,a){let s=e.colors,c=a?2:1;function l(i){i.save(),i.scale(c,c);let a=i.createLinearGradient(0,0,0,256);a.addColorStop(0,s.shade),a.addColorStop(.3,s.body),a.addColorStop(.72,s.body),a.addColorStop(1,s.shade),i.fillStyle=a,i.fillRect(0,0,512,256);for(let r of[0,256,512]){let a=r;i.save(),i.beginPath(),i.rect(a-128,0,256,256),i.clip(),i.save(),i.translate(r,0),o(i,e,r===256),i.restore(),Ee(i,a-128,9,256,219),i.fillStyle=s.light,i.strokeStyle=s.trim,i.lineJoin=`round`,i.textAlign=`center`;let c=r===256;i.save(),i.translate(a,0),Wn(i,c?Be(e,t):Ot(e),s,c),i.restore(),i.save(),i.translate(a,0),i.scale(.88,1),zn(i,n,s,0,c?101:112,c?102:89),i.restore(),r!==256&&(i.save(),i.translate(a,0),Me(i,e),n===e.roster?.[0]?.[1]&&b(i,s),i.restore()),i.restore()}for(let e of[128,384])i.fillStyle=s.shade,i.fillRect(e-7,10,14,118),i.fillStyle=s.light,i.fillRect(e-2,11,4,115);for(let e of[0,256,512])i.save(),i.translate(e,0),i.fillStyle=`#d7d5c2`,i.fillRect(55,208,17,8),i.fillStyle=s.shade,i.fillRect(57,210,4,4),i.fillRect(63,210,7,1),i.fillRect(63,212,4,1),i.restore();i.fillStyle=s.shade,i.fillRect(0,8,512,12),i.fillStyle=s.accent,i.fillRect(0,13,512,3),i.fillStyle=s.shade,i.fillRect(0,228,512,28),i.fillStyle=s.accent,i.fillRect(0,228,512,3),i.fillStyle=`rgba(255,255,255,.15)`;for(let e=1;e<512;e+=4)i.fillRect(e,232,1,13);i.fillStyle=r,i.fillRect(248,0,16,8),i.fillStyle=s.trim,i.fillRect(0,0,240,8),i.fillStyle=s.light,i.fillRect(0,1,240,1.7),i.fillStyle=s.accent,i.fillRect(0,3.7,240,2.2),i.fillStyle=`rgba(15,24,29,.25)`;for(let e=0;e<240;e+=3)i.fillRect(e,4,1,2);i.restore()}let u=Xf(512*c,256*c,l);u.wrapS=yt,u.anisotropy=4;function d(){Xf(512*c,256*c,l,u),i?.()}for(let t of[T(),Ie(e),$e(e)])t&&!t.complete&&(t.addEventListener(`load`,d,{once:!0}),u.addEventListener(`dispose`,()=>t.removeEventListener(`load`,d)));return u}function rp(e=!1){return{box:new ft(1,1,1),orb:new $n(.5,e?14:8,e?8:5),tube:new Ln(.5,.5,1,10),neck:tp([[.11,-.1,-.015,.81],[.093,-.063,-.008,.86],[.071,-.017,.002,.96],[.068,.035,.008,.97],[.078,.073,.008],[.072,.101,.013]]),taper:new Ln(.42,.52,1,10),jersey:_d(e),hand:vd(e),leftHand:vd(e,!0),...$u(e),headband:Qu(e),kitShorts:xu(e),...ud(e),sneaker:rd(!1,e),outsole:rd(!0,e),shoeOverlay:id(e),skull:yd(e),crowdHead:new $n(.5,7,5),crowdShirt:new Ln(.48,.38,1,7)}}function ip(e){return{...e,...ud(!0),...$u(!0),headband:Qu(!0),kitShorts:xu(!0),skull:yd(!0),hand:vd(!0),leftHand:vd(!0,!0),jersey:_d(!0)}}function ap(e,t,n=!1,r=!1){let i=new Y({color:16777215,roughness:.74,metalness:.025}),a=new Map,o=[],s=new Set([`box`,`tube`,`headband`,`hand`,`leftHand`,`sock`,`oppositeSock`,`wrap`,`oppositeWrap`,`outsole`,`shoeOverlay`,`crop`,`curls`,`bun`,`locs`,`high-top`]);function c(e,t,n,r,i,o,s,c,l,u=0,d=0,f=0){let p=new ln;p.position.set(r,i,o),p.rotation.set(u,d,f),p.scale.set(s,c,l),e&&e.add(p),a.has(t)||a.set(t,[]);let m=e;for(;m&&!m.isGroup;)m=m.parent;return a.get(t).push({node:p,color:n,root:m}),p}function l(c){let l,u,d;for(let[f,p]of a){let a=t[f],m=i,h;if(f===`skull`)a.setAttribute(`faceTile`,new O(new Float32Array(p.length*3),3)),a.setAttribute(`lifeBlink`,new O(new Float32Array(p.length),1).setUsage(_n)),m=$f(c);else if(f===`kitShorts`){let e=Su(a,p.length,Ae(),c);m=e.material,h=e.depth}else if(a.userData.hinge!==void 0){let e=cl(a,p.length,c);m=e.material,h=e.depth}else if(f===`leftHand`||f===`hand`){a.setAttribute(`fingerCurl`,new O(new Float32Array(p.length*4),4).setUsage(_n)),a.setAttribute(`thumbSpread`,new O(new Float32Array(p.length*2),2).setUsage(_n));let e=new O(new Float32Array(p.length*4),4).setUsage(_n);for(let t=0;t<p.length;t++)e.setW(t,1);a.setAttribute(`inverseWrist`,e),d||(d=new Y({vertexColors:!0}),d.onBeforeCompile=(e,t)=>{Jc(e,t,`1.`,`.30`,1,`.95`),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${xl}`).replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>\n${Sl}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${Cl}`)}),m=d}else a.userData.footwear?(u??(u=new Y({vertexColors:!0,roughness:.69,metalness:.015})),m=u):a.userData.hair&&(a.setAttribute(`hairSkin`,new O(new Float32Array(p.length*3),3)),a.setAttribute(`hairSway`,new O(new Float32Array(p.length*2),2).setUsage(_n)),l??(l=ep(c)),m=l);let g=new Pe(a,m,p.length);h&&(g.customDepthMaterial=h),n&&(g.frustumCulled=!1,g.instanceMatrix.setUsage(_n));for(let e=0;e<p.length;e++)p[e].node.updateWorldMatrix(!0,!1),g.setMatrixAt(e,p[e].node.matrixWorld),g.setColorAt(e,new W(p[e].color));n||g.computeBoundingSphere(),g.castShadow=r&&!s.has(f),g.receiveShadow=r,e.add(g),o.push({mesh:g,items:p,active:p})}}function u(){for(let e of o){e.active=e.items.filter(e=>e.root.visible&&e.node.visible),e.mesh.count=e.active.length;let t=e.mesh.geometry.getAttribute(`faceTile`),n=e.mesh.geometry.getAttribute(`limbStyle`),r=e.mesh.geometry.getAttribute(`shoulderInk`),i=e.mesh.geometry.getAttribute(`piping`),a=e.mesh.geometry.getAttribute(`panelColor`),o=e.mesh.geometry.getAttribute(`hairSkin`);for(let s=0;s<e.active.length;s++){let c=e.active[s];if(e.mesh.setColorAt(s,new W(c.color)),o){let e=c.node.userData.skin;o.setXYZ(s,e.r,e.g,e.b)}if(i){let e=c.node.userData.accent;i.setXYZW(s,e.r,e.g,e.b,c.node.userData.waist);let t=c.node.userData.shade;a.setXYZ(s,t.r,t.g,t.b)}if(n){let e=c.node.userData.sleeve;n.setXYZW(s,e.r,e.g,e.b,c.node.userData.girth??1)}if(r&&r.setX(s,c.node.userData.shoulderInk||0),t){let{col:e,row:n}=gr(c.node.userData.faceTile);t.setXYZ(s,e,3-n,+!!c.node.userData.beard)}}t&&(t.needsUpdate=!0),n&&(n.needsUpdate=!0),r&&(r.needsUpdate=!0),i&&(i.needsUpdate=!0,a.needsUpdate=!0),o&&(o.needsUpdate=!0),e.mesh.instanceColor.needsUpdate=!0}}function d(){for(let{mesh:t,active:n}of o){let r=t.geometry.getAttribute(`bendRotation`),i=t.geometry.getAttribute(`inverseShoulder`),a=t.geometry.getAttribute(`fingerCurl`),o=t.geometry.getAttribute(`thumbSpread`),s=t.geometry.getAttribute(`lifeBlink`),c=t.geometry.getAttribute(`hairSway`),l=t.geometry.getAttribute(`inverseWrist`),u=t.geometry.getAttribute(`leftHip`),d=t.geometry.getAttribute(`rightHip`);for(let f=0;f<n.length;f++){let p=n[f].node;if(t.setMatrixAt(f,p.matrixWorld),a){var e;let{curls:t,spread:n}=(e=p.userData).handPose??(e.handPose=wl());a.setXYZW(f,t[1],t[2],t[3],t[4]),o.setXY(f,t[0],n)}if(s&&s.setX(f,p.userData.blink||0),c&&c.setXY(f,p.userData.swayX||0,p.userData.swayZ||0),l){let e=p.parent.quaternion,t=e.w<0?-1:1;l.setXYZW(f,-e.x*t,-e.y*t,-e.z*t,e.w*t)}if(u){let e=p.userData.legs,t=e[0].hip.quaternion,n=e[1].hip.quaternion;u.setXYZW(f,t.x,t.y,t.z,t.w),d.setXYZW(f,n.x,n.y,n.z,n.w)}if(r){let e=p.userData.bend.quaternion,t=e.w<0?-1:1;r.setXYZW(f,e.x*t,e.y*t,e.z*t,e.w*t)}if(i){let e=p.parent.quaternion,t=e.w<0?-1:1;i.setXYZW(f,-e.x*t,-e.y*t,-e.z*t,e.w*t)}}r&&(r.needsUpdate=!0),i&&(i.needsUpdate=!0),a&&(a.needsUpdate=!0,o.needsUpdate=!0),s&&(s.needsUpdate=!0),c&&(c.needsUpdate=!0),l&&(l.needsUpdate=!0),u&&(u.needsUpdate=!0,d.needsUpdate=!0),t.instanceMatrix.needsUpdate=!0}}return{part:c,finish:l,selectVisible:u,update:d,meshes:()=>o.map(e=>e.mesh)}}var op=new U,sp=new U,cp=new U(0,1,0);function lp(e,t,n,r,i){op.set(...n),sp.set(...r).sub(op),e.part(null,`tube`,t,op.x+sp.x/2,op.y+sp.y/2,op.z+sp.z/2,i,sp.length(),i).quaternion.setFromUnitVectors(cp,sp.normalize())}function up(e,t){let n=Xf(192,112,()=>{}),r=n.image.getContext(`2d`),i=new P({map:n,toneMapped:!1}),a=[],o=[`abcdef`,`bc`,`abdeg`,`abcdg`,`bcfg`,`acdfg`,`acdefg`,`abc`,`abcdefg`,`abcdfg`],s=[[4,0,18,4],[22,3,4,16],[22,23,4,16],[4,38,18,4],[0,23,4,16],[0,3,4,16],[4,19,18,4]];for(let e of[-1,1]){let n=e*12.94;t(`#20323b`,n,4.19,0,.09,.31,.11),t(`#15232b`,n,4.42,0,.37,.49,.74),a.push(new Pn(.66,.4).rotateY(-e*Math.PI/2).translate(n-e*.19,4.42,0)),a.push(new Pn(.31,.4).translate(n,4.42,.375))}e.add(new J(cc(a),i));for(let e of a)e.dispose();let c,l;return e=>{let t=e.course?`marks`:e.contest?`points`:`shot`,i=hr(t,Rt()),a=e.course?e.course.cleared:e.contest?e.score[0]:Number.isFinite(e.clock)?$(Math.ceil(e.clock),0,99):-1;if(c===a&&l===i)return;c=a,l=i,r.fillStyle=`#10191c`,r.fillRect(0,0,192,112),r.fillStyle=`#98b5ae`,r.font=`bold 22px Arial`,r.textAlign=`center`,r.textBaseline=`top`,r.fillText(i,96,4);let u=String(a).padStart(2,`0`);for(let e=0;e<2;e++){let n=a>=0?o[Number(u[e])]:`g`;s.forEach(([i,o,s,c],l)=>{r.fillStyle=n.includes(`abcdefg`[l])?t===`shot`&&a>=0&&a<=5?`#ff7156`:`#ffd386`:`#322d29`,r.fillRect(39+e*66+i*1.95,31+o*1.77,s*1.95,c*1.77)})}n.needsUpdate=!0}}function dp(){let e=[];function t(t,n,r=0){let i=new W(n),a=[],o=t.attributes.normal;for(let e=0;e<t.attributes.position.count;e++){let t=r===0?1.14+.34*o.getY(e):1.18;a.push(i.r*t,i.g*t,i.b*t)}t.setAttribute(`color`,new Z(a,3));let s=new Float32Array(o.count).fill(r);t.setAttribute(`cordRadius`,new N(s,1)),e.push(t)}t(new or(.258,.022,9,48).rotateX(Math.PI/2),`#ff691b`);let n=new U,r=new U,i=new Wr;function a(e,a,o,s,c,l,u,d){n.set(e*Math.cos(a),o,e*Math.sin(a)),r.set(s*Math.cos(c),l,s*Math.sin(c)).sub(n);let f=new Ln(u,u,r.length(),5,1,!0);n.addScaledVector(r,.5),f.applyQuaternion(i.setFromUnitVectors(cp,r.normalize())).translate(n.x,n.y,n.z),t(f,d||`#ece8d9`,u)}let o=`#f9f3df`,s=`#c7c8be`;for(let e=0;e<12;e++){let t=e*qf/12,n=(e+.5)*qf/12,r=(e+1)*qf/12;a(.256,t-.032,-.007,.246,t,-.056,.008,`#d8d2c1`),a(.246,t,-.056,.256,t+.032,-.007,.008,`#fff7e6`),a(.246,t,-.05,.23,n,-.115,.0085,o),a(.246,r,-.05,.23,n,-.115,.0085,s),a(.23,n,-.112,.225,n,-.134,.012,o),a(.225,n,-.131,.191,t,-.225,.0085,s),a(.225,n,-.131,.191,r,-.225,.0085,o),a(.191,t,-.223,.186,t,-.246,.011,o),a(.186,t,-.244,.163,n,-.349,.0075,o),a(.186,r,-.244,.163,n,-.349,.0075,s),a(.163,n,-.347,.16,n,-.363,.01,o),a(.16,n,-.361,.151,r-.083,-.438,.0075,o),a(.16,n,-.361,.151,t+.083,-.438,.0075,s),a(.151,t-.083,-.438,.151,t,-.45,.0075,o),a(.151,t,-.45,.151,t+.083,-.438,.0075,o)}let c=cc(e);for(let t of e)t.dispose();let l=c.attributes.position,u=[];for(let e=0;e<l.count;e++){let t=$(-l.getY(e)/.45,0,1);u.push(Math.sin(Math.PI*t),t**1.65,$((.27-l.getX(e))/.53,0,1)*.033,.12*Math.min(1,t*2.6))}return c.setAttribute(`netFlex`,new Z(u,4)),c.computeBoundingSphere(),c.boundingSphere.radius+=.65,c}function fp(e){let t=new Float32Array(13),n={value:1},r=new S,i=new Y({vertexColors:!0,roughness:.63});i.onBeforeRender=e=>{n.value=Math.max(1,e.getDrawingBufferSize(r).y)},i.onBeforeCompile=e=>{e.uniforms.netBufferHeight=n,e.uniforms.netWeights={value:t},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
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
        #include <project_vertex>`)};let a=new J(e,i);return a.userData.netWeights=t,a}function pp(e){let t=document.createElement(`canvas`);t.width=8,t.height=1;let n=t.getContext(`2d`,{willReadFrequently:!0});n.drawImage(e,0,0,e.width,Math.max(1,Math.round(e.height*.02)),0,0,8,1);let r=n.getImageData(0,0,8,1).data,i=[0,0,0];for(let e=0;e<r.length;e+=4)for(let t=0;t<3;t++)i[t]+=r[e+t];return new W().setRGB(i[0]/8/255,i[1]/8/255,i[2]/8/255,zr)}function mp(e){let t=new K,n=ap(t,e),r=(e,t,r,i,a,o,s)=>n.part(null,`box`,e,t,r,i,a,o,s);r(`#464f61`,0,-.29,0,37,.55,22),r(`#354b5a`,0,.26,-10.23,37,.73,.34),r(`#9ca0a1`,0,.66,-10.23,37,.08,.43);for(let e of[-18.36,18.36]){r(`#425363`,e,.23,0,.31,.66,20.7),r(`#949fa4`,e,.59,0,.4,.075,20.7);for(let t of[-8.9,-6.1,-3.3,-.5,2.3,5.1])r(`#354653`,e,.99,t,.045,.83,.045);r(`#727c89`,e,1.38,-1.9,.045,.05,14.3)}for(let e=-18;e<=18;e+=2.4)r(`#354653`,e,1.14,-10.22,.055,.95,.055);for(let e of[1.01,1.6])r(`#8c8b95`,0,e,-10.22,36.7,.05,.055);for(let e of[-13.5,-4.5,4.5,13.5]){r(`#344454`,e,2.5,-10.4,.135,5.02,.14),r(`#243b4c`,e,4.97,-10.39,1.43,.16,.28);for(let t of[-.37,.37]){let n=r(`#303e4f`,e+t,4.91,-10.18,.6,.31,.22);n.rotation.x=.42}}for(let e of[-11.3,1.2,11.3]){for(let t of[-1.04,1.04])r(`#394957`,e+t,.24,-9.12,.13,.48,.48);for(let t of[-9.29,-9.1,-8.91])r(`#b58b78`,e,.49,t,2.65,.09,.16);r(`#9f786b`,e,.72,-9.31,2.65,.27,.06)}for(let e of[-21.9,20.5]){r(`#667381`,e,-1.75,-5.9,5.8,2.4,4.5),r(`#8e969d`,e,-.44,-5.9,6,.2,4.7),r(`#667480`,e,.1,-6.4,2.3,1.1,1.43);for(let t=0;t<7;t++)r(`#3c5260`,e-.89+t*.29,.15,-5.67,.095,.67,.04);r(`#ac9587`,e+1.55,1.05,-6.75,.18,2.6,.18)}r(`#635f6c`,0,.78,-17.92,75,.2,.72),r(`#a29291`,0,.9,-17.88,75,.055,.54);for(let e=-35;e<=35;e+=6.8)r(`#696571`,e,-1.85,-17.89,.27,5.15,.48);n.finish();let i=new Pe(new Pn(.52,.2),new P({color:`#ffdfab`,toneMapped:!1}),8),a=new ln;a.rotation.x=.42;let o=0;for(let e of[-13.5,-4.5,4.5,13.5])for(let t of[-.37,.37])a.position.set(e+t,4.86,-10.055),a.updateMatrix(),i.setMatrixAt(o++,a.matrix);i.computeBoundingSphere(),t.add(i);let s=Xf(32,128,(e,t,n)=>be(e,t,n,null)),c=Id(new P({map:s,side:1,fog:!1,toneMapped:!1})),l=new J(new Ln(38,38,31,42,1,!0),c);l.rotation.y=Jf.turn,l.position.y=-.8,t.add(l);let u=new P({color:`#343857`,fog:!1,toneMapped:!1,side:2}),d=new J(new gt(38.2,42).rotateX(Math.PI/2),u);d.position.y=14.68,t.add(d);let f=new W(`#343857`),p=!1;new Er().load(Oi,e=>{p?e.dispose():(e.colorSpace=zr,e.wrapS=xt,e.repeat.x=Jf.repeatX,e.offset.x=Jf.offsetX,e.anisotropy=8,c.map=e,s.dispose(),f.copy(pp(e.image)))});let m=df(t,`roof`),h=new W(`#ffffff`),g=new W(`#9aaaca`);return{group:t,update(e,t,n){let r=m(e,t,n);c.color.copy(h).lerp(g,r),c.userData.backdropGain&&c.color.multiply(c.userData.backdropGain),u.color.copy(f).multiply(c.color)},dispose(){p=!0,d.geometry.dispose(),u.dispose()}}}function hp(e,n,r){let i=new K;e.add(i);let a=ap(i,n),o=(e,t,n,r,i,o,s)=>a.part(null,`box`,e,t,n,r,i,o,s),s=Yf(332),c=Zf();c.anisotropy=Math.min(8,r);let l=new J(new Pn(32,19),new Y({map:c,roughness:.44,metalness:.045})),u={value:null},d={value:new Kn},f=kc(l.material,u,d);l.rotation.x=-Math.PI/2,l.receiveShadow=!0,e.add(l),o(`#131d27`,0,-.2,0,43,.37,29);let p=A(()=>{m.needsUpdate=!0}),m=new St(p.canvas);m.colorSpace=zr,m.anisotropy=Math.min(8,r);let h=new J(new Pn(3.64,3.64),new Y({map:m,transparent:!0,depthWrite:!1,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-1}));h.rotation.x=-Math.PI/2,h.position.y=.004,h.receiveShadow=!0,e.add(h);let g=Qf(),_=null,v=null,y=null,b=Qf(!0);g.anisotropy=b.anisotropy=Math.min(r,4);let x=Nt(),S=new St(x.canvas);S.colorSpace=zr,S.anisotropy=Math.min(r,4);let C=new W,w=new P({map:g});u.value=g;let T=[];function E(e,t,n,r){T.push(new Pn(n,.58).rotateY(r).translate(e,.38,t))}for(let e of[-1,1])o(`#122626`,e*12.45,.34,-8.65,6.42,.7,.27),E(e*12.45,-8.505,6.34,0);for(let e of[-1,1])o(`#183537`,e*16,.34,-2.8,.28,.7,10.1),E(e*15.85,-2.8,10.05,-e*Math.PI/2);i.add(new J(cc(T),w));for(let e of T)e.dispose();let D=uc(i,n),O=yc(i,D.map),k=Oc(i),ee=t,j=Td(i,n,o),M=Od(i,a,n),N=kf(i,a,Xf,s,Fe),te=ff(i);o(`#121c2b`,0,9.8,-13.45,46,7.2,2.8);for(let e of[-1,1])o(`#121c2b`,e*20.2,9.8,-.25,2.4,7.2,28);o(`#0e1724`,0,13.3,-1,46,.5,30);let ne=new Pe(new ft(1.2,.085,.06),new P({color:`#ffe1a7`}),14),re=new ln;for(let e=0;e<14;e++){let t=(e-6.5)*2.9;o(`#27313b`,t,5.23,-11.19,1.43,.19,.21),re.position.set(t,5.22,-11.047),re.updateMatrix(),ne.setMatrixAt(e,re.matrix)}i.add(ne),o(`#2e414e`,0,.18,-8.86,37,.24,.23),o(`#4bacaa`,0,.25,-8.7,36.8,.045,.045),a.finish();let F=ap(e,n),ae=(e,t,n,r,i,a,o)=>F.part(null,`box`,e,t,n,r,i,a,o),I=Cc(e),L=up(e,ae),oe=Xf(384,224,ve);oe.anisotropy=Math.min(4,r);let se=ie(),ce=``,le=``,ue={value:c},de=xc(oe,ue),fe=[],pe=[],me=dp(),R=bc(de);for(let t of[-1,1]){let n=e=>t*e,r=t===1?R:R.clone();r.position.set(n(bi),3.05,0),r.rotation.y=t===1?0:Math.PI,e.add(r),pe[t===1?0:1]=r,ae(`#aa432b`,n(12.838),3.05,0,.065,.23,.27),ae(`#d65a2a`,n(12.7),3.056,0,.32,.046,.143);for(let e of[-.069,.069])lp(F,`#ae462b`,[n(12.83),2.97,e],[n(12.63),3.049,e],.033),ae(`#9bafb0`,n(12.804),3.106,e,.018,.027,.027);let i=fp(me);i.position.set(n(12.4),3.05,0),i.rotation.y=t===1?0:Math.PI,e.add(i),fe[t===1?0:1]=i}F.finish();let he=new Set(fe.map(e=>e.material));function ge(e){eu(l.material,e,$l.floor),eu(de,e,$l.glass);for(let t of he)eu(t,e,$l.metal)}let _e=c.image.getContext(`2d`),ye=[],be=!1;function xe(e){if(e===be)return;be=e;let t=c.image.width,n=c.image.height,r=t/32;if(e){for(let e of[-1,1]){let i=Math.floor(n/2+e*7.65*r-.73*r);ye.push(Gf(c.image,0,i,t,1.46*r))}let e=t/2-2*r,i=n/2-2*r;ye.push(Gf(c.image,e,i,4*r,4*r)),_e.save(),_e.setTransform(r,0,0,r,t/2,n/2),ei(_e),_e.restore()}else{for(let e of ye)Kf(_e,e);ye.length=0}u.value=w.map=e?b:g,c.needsUpdate=!0}function Se(e,t,n=e[0],a=null,o){ee=e,h.visible=t&&o!==`harbor-ot`,t&&p.set(n)&&(m.needsUpdate=!0),I.set(a||n),i.visible&&(j.setTeams(e),te.set(a||n),N.setClubs(e,o)),(e[0]!==_||e[1]!==v||a!==y)&&(_=e[0],v=e[1],y=a,g.dispose(),g=Qf(!1,e,a),g.anisotropy=Math.min(r,4),be||(u.value=w.map=g))}let Ce=new Map,we=null,Te=null,Ee=null,De=null,z=null,Oe=null,Ae=null,B=[],je=!0;function V(e,t){let n=Wd(Gd[t]);n.group.visible=je,e.add(n.group),B.push(n)}function H(e){je=e;for(let t of B)t.group.visible=e}let Me=null,Ne=null,U=tn(e=>{if(e===`inlay`){Ne&&Ee&&Zf(!1,null,null,!1,U,Ee,Ne);return}let t=be;t&&xe(!1),Zf(!1,null,null,!1,U,c),Ee&&Zf(!1,null,Me,!1,U,Ee,Ne),t&&xe(!0)});function Ie(t,a,o,s,u,d){t||o||u||U.load(!!d),(s!==Me||d!==Ne)&&(Me=s,Ne=d,Ee?.dispose(),Ee=s||d?Zf(!1,null,s,!1,U,null,d):null,Ee&&(Ee.anisotropy=c.anisotropy)),i.visible=!t&&!o&&!u,u&&!De&&(De=mp(n),e.add(De.group),V(De.group,`roof`),z=Zf(!1,null,null,!0),z.anisotropy=c.anisotropy),De&&(De.group.visible=u),t&&!we&&(we=cf(Xf,r),e.add(we.group),V(we.group,`dock`),Te=Zf(!0),Te.anisotropy=c.anisotropy),we&&(we.group.visible=t,t&&we.setDusk(a));let p=Ce.get(o);if(o&&!p){let t=Xr[o];t.type!==`street`&&!Ae&&(Ae=new Er().load(ke),Ae.colorSpace=zr,Ae.anisotropy=Math.min(r,4)),p=t.type===`street`?gf(jt(o),t.harbor):lf(o,Xf,Ae),e.add(p.group),V(p.group,t.promenade?`promenade`:t.galilee?`galilee`:t.harbor?`harbor`:t.type===`street`?`street`:`valley`),p.updateLife=t.galilee?()=>{}:df(p.group,t.type),p.floor=Zf(!1,t),p.floor.anisotropy=c.anisotropy,Ce.set(o,p)}for(let[e,t]of Ce)t.group.visible=e===o;Oe=p,Re=!!(p&&Xr[o]?.type===`timber`),ze=!!(p&&Xr[o]?.galilee),l.material.map=u?z:p?.floor||Ee||(t?Te:c),ue.value=l.material.map,f.value=t||u?0:p?ze?.88:Re?.56:0:1,f.outdoor.value=t||u||p&&!Re?1:0,l.material.roughness=u?.88:p?ze?.45:Re?.52:.94:t?.94:.44}let Le=0,Re=!1,ze=!1,Be=new W(`#ffd675`),Ve={color:`#ffd675`,boost:0};function G(e,t,n,r,a,o,s,c){let l=a.elapsed,p=se(a),m=n?``:ht(a);(p!==ce||m!==le)&&(ce=p,le=m,ve(oe.image.getContext(`2d`),oe.image.width,oe.image.height,p,m),oe.needsUpdate=!0);let h=vn(t.basket,l,o),_=a.hotPlayer>=0,v=a.hotIgniteAt==null?1/0:l-a.hotIgniteAt,y=a.lastShotResult?.alleyOop&&a.lastShotResult.made?l-a.lastShotResult.time:1/0,T=Math.max(h,_?.38:0,v>=0&&v<1.1?(1-v/1.1)*.85:0,y>=0&&y<1.2?1-y/1.2:0),E=h>0?t.basket.team:y<1.2&&a.lastShotResult?a.lastShotResult.team:_?a.players[a.hotPlayer]?.team??0:0,A=ee[E]||ee[0];if(Be.set(A?.colors?.accent||`#ffd675`),f.pulseSide.value=E===0?1:-1,i.visible){if(D.update(a,ee),O.setScoreboard(D.visible,Math.max(c.y,s.y+qt)),h>0){let e=ee[t.basket.team];x.set(e,t.basket.points)&&(S.needsUpdate=!0),C.set(e.colors.accent)}d.value.set(C.r,C.g,C.b,h),f.ball.value.set(s.x,s.y,s.z,n?0:_?1:.72),f.pulse.value.set(Be.r,Be.g,Be.b,n||o?0:T*.62),f.outdoor.value=0,Ve.color=A?.colors?.accent||`#ffd675`,Ve.boost=T,u.value=w.map=h>0?S:be?b:g,Le^=1,N.update(l,t,n,c),k.update(l,t,n,o,Ve),Le&&j.update(e,r,s),te.update(l,o,h>0?S:null),M(l,s,o)}else Re?(f.ball.value.set(s.x,s.y,s.z,n?0:_?.92:.62),f.pulse.value.set(Be.r,Be.g,Be.b,n||o||!ze?0:T*.46),f.outdoor.value=0):(f.ball.value.set(s.x,s.y,s.z,n?0:_?.85:.55),f.pulse.value.w=0,f.outdoor.value=+!n),we?.group.visible?we.update(e,n):De?.group.visible?De.update(l,o,n):Oe&&(Oe.updateLife(l,o,n),Oe.updateWater?.(l,o))}return{update:G,updateClock:L,resizeAtmosphere:k.resize,baskets:fe,boards:pe,setTraining:xe,setOutdoor:Ie,setClubs:Se,setEnvironment:ge,setDepth:H,ready:()=>Oe?.ready||Promise.resolve(),dispose(){for(let e of B)e.dispose();we&&(we.dispose(),Te.dispose()),De&&(De.dispose(),z.dispose());for(let e of Ce.values())e.dispose(),e.floor.dispose();I.dispose(),U.dispose(),p.dispose(),Ee?.dispose(),c.dispose(),g.dispose(),b.dispose(),S.dispose(),te.dispose(),N.dispose(),D.dispose(),j.dispose(),O.dispose(),k.dispose()}}}function gp(e,t,n,r){let i=new ln;return i.position.set(t,n,r),e.add(i),i}function _p(e,n,r,i,a,o=!1){let s=new W,c=new W,l=Object.fromEntries(Object.entries(t[e].colors).map(([e,t])=>[e,new W(t)])),u=l.body,d=l.shade,f=l.light,{material:p,depth:m,shoulders:h,waist:g}=mu(zc(Lc)),_=new K,v=gp(_,0,F.torso,0),y=r.part,b=gp(v,0,.262,.005);b.scale.set(.61,.66,.378);let x=new J(a,p);x.customDepthMaterial=m,x.matrixAutoUpdate=!1,x.matrixWorldAutoUpdate=!1,x.matrixWorld=b.matrixWorld,i.add(x);let S=y(_,`kitShorts`,u,0,F.hip,0,1,1,1);S.userData.accent=l.accent,S.userData.shade=l.shade;let C=gp(v,0,.738,.014),w=y(C,`skull`,s,0,0,0,1,1,1),T=[`crop`,`curls`,`bun`,`locs`,`high-top`].map(e=>[e,y(C,e,c,0,0,0,1,1,1)]);for(let[,e]of T)e.userData.skin=s;let E=y(C,`headband`,l.accent,0,0,0,1,1,1),D=[],O=[];for(let e of[-1,1]){let t=gp(v,e*F.halfShoulders,F.shoulderHeight,0);t.rotation.z=e*.1;let r=new W,i=y(t,e<0?`arm`:`oppositeArm`,s,0,0,0,1,1,1),a=gp(t,0,-F.arm.upper,0);i.userData.bend=a,i.userData.sleeve=r;let o=y(a,e<0?`wrap`:`oppositeWrap`,e===1?f:d,0,0,0,1,1,1),c=gp(a,0,-F.arm.lower,0),p=-e,m=y(c,p===1?`hand`:`leftHand`,s,0,0,0,1,1,1);c.rotation.order=`YXZ`,D.push({arm:t,fore:a,wrist:c,hand:m,side:e,palm:p,twist:0,armColor:r,upper:i,wrap:o,travel:h[D.length]});let g=gp(_,e*F.halfHips,F.hip,0),b=y(g,e<0?`leg`:`oppositeLeg`,s,0,0,0,1,1,1),x=gp(g,0,-F.leg.upper,0),S=new W;b.userData.bend=x,b.userData.sleeve=S;let C=y(x,e<0?`sock`:`oppositeSock`,n%2==0?`#f2efdb`:d,0,0,0,1,1,1),w=gp(x,0,-F.leg.lower,0);y(w,`outsole`,f,0,0,0,1,1,1),y(w,`sneaker`,n%2==0?u:f,0,0,0,1,1,1),y(w,`shoeOverlay`,n%2==0?l.accent:d,0,0,0,1,1,1),O.push({hip:g,knee:x,shoe:w,leg:b,sock:C,side:e,calfColor:S})}S.userData.legs=O,x.onBeforeRender=x.onBeforeShadow=()=>uu(g,b,v,S.userData.waist);let k,A,ee;function j(e,t,r){if(e.number===k&&e.name===A&&t===ee)return;k=e.number,A=e.name,ee=t;for(let e of Object.keys(l))l[e].set(t.colors[e]);let i=Zt(t.id,n);s.set(i.skin),c.set(i.hair),_.scale.set(.91*i.tall*i.build,i.tall,.94*i.tall*i.build),Ur(C.scale,i).divide(_.scale),w.userData.faceTile=w.userData.lineupFace=i.faceTile,w.userData.beard=i.beard;let a=Xn(i);b.scale.x=.6*a,S.userData.waist=i.waist;for(let{arm:e,upper:t,side:n,wrap:r}of D)e.position.x=n*F.halfShoulders*a,e.userData.restAcross=e.position.x,t.userData.girth=i.muscle,t.userData.shoulderInk=Math.sign(i.shoulderInk)===n?i.shoulderInk:0,r.scale.set(1.07*i.muscle,1,1.07*i.muscle);for(let[e,t]of T)t.visible=e===i.style;E.visible=i.headband;for(let e of D)e.armColor.copy(e.side===i.sleeve?d:s);for(let{leg:e,sock:t,side:n,calfColor:r}of O)e.userData.girth=i.legGirth,t.scale.set(i.legGirth,1,i.legGirth),r.copy(n===i.kneeSleeve?d:s);p.map?.dispose(),p.map=np(t,A,k,i.skin,r,o),p.needsUpdate=!0}return{root:_,torso:v,head:C,skull:w,arms:D,legs:O,shirt:b,kit:l,skin:s,uniform:x,dress:j,heading:0,cycle:n*.94+e*1.7,first:!0,driveLean:0,lastVX:0,lastVZ:0,airborne:!1,landAt:-10}}var vp=new st,yp=new U,bp=new U,xp=new U,Sp=new U,Cp=new U,wp=new U(0,-1,0),Tp=new Wr,Ep=new Wr,Dp=new Wr;function Op(e,t,n,r,i){bp.copy(yp).sub(e.position);let a=bp.length();if(a<1e-4)return!1;bp.multiplyScalar(1/a);let o=$(a,Math.abs(n-r)+.001,n+r-i);e.userData.miss=Math.max(0,a-o);let s=(n*n-r*r+o*o)/(2*o);return xp.addScaledVector(bp,-xp.dot(bp)).normalize(),Sp.copy(bp).multiplyScalar(s).addScaledVector(xp,Math.sqrt(Math.max(0,n*n-s*s))),Cp.copy(bp).multiplyScalar(o).sub(Sp).normalize(),e.quaternion.setFromUnitVectors(wp,Sp.normalize()),Cp.applyQuaternion(Tp.copy(e.quaternion).invert()),t.quaternion.setFromUnitVectors(wp,Cp),!0}var kp={stroke:0,snap:0,recovery:0,guide:1,guidePeel:0,highSet:0};function Ap(e,t,n,r=0,i=!1,a=1,o=0){jm(e,t,r,n,r?`dribble`:i?`catch`:`pump`,kp,null,a,o)}var jp=new U,Mp=new U,Np=new U,Pp=new U,Fp=new U,Ip=new L,Lp=new L,Rp=new U,zp=new U,Bp=new U,Vp=new U,Hp=new U,Up=new U,Wp=new U,Gp=new U,Kp=new U,qp=new Wr,Jp=new Wr,Yp=new Wr,Xp=new U,Zp=new U,Qp=new U,$p=new st,em=new Wr,tm=new U,nm=new U,rm=new Wr,im=new Wr;function am(e,t,n){return Zp.crossVectors(e,t).normalize(),Xp.crossVectors(Zp,e),n.setFromRotationMatrix($p.makeBasis(e,Xp,Zp))}function om(e,t,n){let r=1-sm((e.y-.5)/.12);if(e.y<-.05||r<=0||Math.hypot(e.x/t,e.z/n)>=1)return;let i=Math.sqrt(Math.max(0,1-(e.x/t)**2))*n;e.z+=(i-e.z)*r}var sm=e=>(e=$(e,0,1),e*e*(3-2*e)),cm=new U,lm=new U,um=new st,dm={curl:.2,spread:.12};function fm(e,t,n){for(let{hand:r,palm:i}of e.arms){let e=r.userData,a=r.matrixWorld.elements,o=t&&(a[12]-t.x)**2+(a[13]-t.y)**2+(a[14]-t.z)**2<.16;o&&(cm.copy(t).applyMatrix4(um.copy(r.matrixWorld).invert()),lm.setFromMatrixScale(r.matrixWorld)),Ll(e.handPose??(e.handPose=wl()),e.grip??dm,e.releaseCurl||0,o?cm:null,i,qt,lm,n)}}var pm=new Wr,mm=new U,hm=new U;function gm(e,t,n,r,i,a,o){let s=mm.copy(r).sub(e).applyQuaternion(pm.copy(t).invert()).z>-.07;for(let c=0;c<6;c++){let c=5e-4,l=0;for(let a of s?Hl:Ul){mm.set(a.x*n,a.y,a.z).applyQuaternion(t).add(e).sub(r);let o=hm.copy(mm).applyMatrix3(i).length(),s=qt-o;s>c&&o>.001&&(c=s,l=o,_m.copy(mm))}if(!l)return;let u=l/qt;hm.copy(e).sub(r);let d=hm.length()||1;e.addScaledVector(_m,c*u/l).addScaledVector(hm,c*(1-u)/d),mm.copy(e).sub(a),mm.length()>o&&e.copy(a).addScaledVector(mm,o/mm.length())}}var _m=new U,vm=new U,ym=new Wr,bm=new U;function xm(e,t){let n=!1;for(let r of e.arms){let{arm:i,fore:a,wrist:o,palm:s}=r,c=o.matrixWorld.elements;(c[12]-t.x)**2+(c[13]-t.y)**2+(c[14]-t.z)**2>.14||(vp.copy(e.torso.matrixWorld).invert(),Ip.setFromMatrix4(e.torso.matrixWorld),vm.copy(t).applyMatrix4(vp),xp.copy(a.position).applyQuaternion(i.quaternion),ym.multiplyQuaternions(i.quaternion,a.quaternion),yp.copy(o.position).applyQuaternion(ym).add(xp).add(i.position),qp.multiplyQuaternions(ym,o.quaternion),tm.copy(yp),gm(yp,qp,s,vm,Ip,i.position,-a.position.y-o.position.y-7e-4),!tm.equals(yp)&&Op(i,a,-a.position.y,-o.position.y,7e-4)&&(o.quaternion.multiplyQuaternions(i.quaternion,a.quaternion).invert().multiply(qp),r.twist=0,Tm(r),n=!0))}n&&e.torso.updateMatrixWorld(!0)}var Sm=new Wr,Cm=new U(0,1,0);function wm({fore:e,wrist:t},n){e.quaternion.multiply(Sm.setFromAxisAngle(Cm,n)),t.quaternion.premultiply(Sm.invert())}function Tm(e){let{wrist:t,side:n}=e,r=t.quaternion,i=-n*Math.PI/2;e.twist=$((q.euclideanModulo(2*Math.atan2(r.y,r.w)-i+Math.PI,qf)-Math.PI+i)*.5,-1.5,1.5),wm(e,e.twist)}var Em=new Wr,Dm=new U,Om=new Wr,km=new st,Am=new U;function jm(e,t,n,r,i,a,o,s=1,c=0,l=1){e.torso.updateWorldMatrix(!0,!1),vp.copy(e.torso.matrixWorld).invert(),zp.copy(t).applyMatrix4(vp),Ip.setFromMatrix4(e.torso.matrixWorld);let u=i===`layup`,d=i===`floater`,f=i===`dribble`,p=i===`cradle`,m=i===`catch`||i===`pump`||i===`receive`,h=i===`jumper`||i===`three`,g=u||d||i===`dunk`;h&&o&&(e.finishVelocity!==o&&(e.finishVelocity=o,e.finishPocket??(e.finishPocket=new U),e.finishPocket.copy(zp)),zp.copy(e.finishPocket));let{stroke:_,snap:v,recovery:y}=a;o&&Np.set(o.x,o.y,o.z).transformDirection(vp);let b=h&&l<.14;h&&(o?Dm.set(o.x,0,o.z):Dm.set(Math.sin(e.heading),0,Math.cos(e.heading)),Om.setFromAxisAngle(Cm,Math.atan2(Dm.x,Dm.z)),km.makeRotationFromQuaternion(Om).premultiply(vp)),b&&e.torso.getWorldQuaternion(im).invert();for(let{arm:x,fore:S,wrist:C,side:w,palm:T,pickupContact:E}of e.arms){let D=b?nn(l,E.tracking):1,O=w===n;if((f||i===`tip`)&&!O)continue;let k=h&&o,A=k?q.smoothstep(y,0,O?.85:.65):0,ee=s*(k?1-q.smoothstep(y,.5,1):1-y)*(O?1:a.guide+a.guidePeel);if(ee<=.001)continue;if(Ep.copy(x.quaternion),Dp.copy(S.quaternion),Yp.copy(C.quaternion),f){let t=e.dribbleHandPose;Bp.set(w*t.padSide,.96,t.padForward),Vp.set(-w*t.fingerSide,t.fingerUp,t.fingerForward),Em.setFromAxisAngle(Cm,e.heading),Bp.applyQuaternion(Em).transformDirection(vp),Vp.applyQuaternion(Em).transformDirection(vp)}else if(i===`tip`)Bp.set(w*.38,-.87,-.41),Vp.set(-w*.2,.91,.36);else if(i===`dunk`){let t=q.smoothstep(r,.82,1);a.guide>.98&&e.slamInfo?.hands===2?Bp.set(w*.9,-.2+.22*t,-.38):Bp.set(w*(O?.16:.88),O?-.62+.52*t:-.3,O?-.77-.22*t:-.36),Vp.set(-w*.14,.86-.52*t,.5+.36*t)}else if(i===`rim`)Bp.set(w*.3,0,0),Vp.set(0,.42,.9);else if(p)Bp.set(w*.82,-.18,.54),Vp.set(-w*.22,.48,.86);else if(m){let n=i===`receive`?$((1.27-t.y/e.root.scale.y)*1.8,0,1):0;Bp.set(w*.89,-.13-.45*n,-.39),Vp.set(-w*.35,.57-1.18*n,.72)}else if(h&&O){let e=q.smoothstep(r,.26,.7),t=o?$(.92+.08*_,0,1):q.smoothstep(r,.76,1);Bp.set(w*q.lerp(.62,.1-.04*t,e),q.lerp(-.4,-.78+.3*t,e),q.lerp(-.62,-.62-.24*t,e));let n=q.smoothstep(r,.88,1),i=o?n+(1-n)*_:n,a=q.lerp(.42,2.7-1.3*i,e),s=a+(-.2-a)*Math.max(v,o?.55*_:0)-1*A;Vp.set(-w*.16*(1-e)*(1-v),Math.sin(s),Math.cos(s)),Am.set(-w*q.lerp(.95,.06*(1-v),e),-Vp.z*q.lerp(.12,1,e),Vp.y*e+.2*(1-e))}else if(h){Bp.set(w*.98,.03,-.14);let e=q.smoothstep(r,.2,.62);Vp.set(-w*.08,q.lerp(.4,.93,e),q.lerp(.9,.34,e)),Am.set(-w*.95,-.04,.3)}else O&&a.scoop?(Bp.set(w*.2,-.94,-.28),Vp.set(-w*.12,.1+.4*a.stroke,.97)):O?(Bp.set(w*(.52-.36*r),-.33-(u||d?.68:.5)*r,-.78+.19*r),Vp.set(-w*.14,.82-1.68*v,.62+.4*v)):(Bp.set(w*.86,-.5,-.48),Vp.set(-w*.28,.81,.5));if(h&&(Bp.transformDirection(km),Vp.transformDirection(km),Am.transformDirection(km)),Wp.copy(Bp).applyMatrix3(Ip),i===`rim`?Hp.copy(zp).x+=w*(e.slamInfo?.hands===2?.13:0):Hp.copy(zp).addScaledVector(Bp,qt/Wp.length()),D<1){tm.copy(E.pad),E.tracking&&tm.add(t),Hp.lerp(tm.applyMatrix4(vp),1-D),Wp.copy(Hp).sub(zp).applyMatrix3(Ip);let e=Wp.length();e>1e-4&&e<.121&&Hp.sub(zp).multiplyScalar(qt/e).add(zp)}if(i===`receive`&&(Hp.x+=w*c),h&&!O){let e=a.guideLeave;Hp.x+=w*(.015*e+a.guideClearance),Hp.y-=.08*e,Hp.z-=.07*e}if(f){let t=Math.max(0,c-at(1,e.root.scale.y));Wp.set(0,t,0).applyMatrix3(Lp.setFromMatrix4(vp)),Hp.add(Wp),Hp.z-=.11*e.dribbleHandPose.trail*sm(t/.3)}if(O&&o&&h?Hp.addScaledVector(Np,(.052+.04*(1-r))*_):O&&o&&(Up.copy(x.position).addScaledVector(Np,u?.56:.59),a.scoop&&(Up.x+=w*.17*a.scoop),Hp.lerp(Up,_)),h){let e=O?$((a.armDrive??0)*.72+_*.28,0,1):.28;it(jp,T,e)}else f?it(jp,T,.7):pt(jp,T);Mp.copy(jp).normalize(),Vp.normalize(),Qp.copy(Vp);let j=-S.position.y-C.position.y-7e-4,M=j+jp.length();if(h&&O&&!o&&D===1&&Hp.distanceToSquared(x.position)>M*M){Gp.subVectors(x.position,zp).normalize(),Bp.normalize();let e=0,t=1;for(let n=0;n<9;n++){let n=(e+t)*.5;Kp.copy(Bp).lerp(Gp,n),Wp.copy(Kp).applyMatrix3(Ip),Kp.multiplyScalar(qt/Wp.length()).add(zp),Kp.distanceToSquared(x.position)>M*M?e=n:t=n}Hp.copy(Bp).lerp(Gp,t),Wp.copy(Hp).applyMatrix3(Ip),Hp.multiplyScalar(qt/Wp.length()).add(zp)}let N=f?sm((c-at(1,e.root.scale.y))/.22):0;if(Fp.copy(Hp).sub(x.position),Pp.copy(Fp).addScaledVector(Vp,-jp.length()),Pp.length()>j&&Fp.lengthSq()>1e-4){let e=Fp.length(),t=jp.length();Fp.multiplyScalar(1/e);let n=$((e*e+t*t-j*j)/(2*e*t),-1,1),r=Vp.dot(Fp);Vp.addScaledVector(Fp,-r).normalize().multiplyScalar(Math.sqrt(1-n*n)).addScaledVector(Fp,n).normalize(),N&&Vp.lerp(Qp,N).normalize()}if(h?(O&&o&&Vp.copy(Qp),Xp.set(0,0,1),am(Mp,Xp,em).invert(),O||a.guidePeel&&Vp.lerp(Up.set(-w*.1,.8-1.25*A,.58+.27*A).transformDirection(km),a.guidePeel).normalize(),Xp.copy(Am),am(Vp,Xp,qp).multiply(em)):(Xp.set(0,0,1),am(Mp,Xp,em).invert(),i===`rim`?Xp.set(0,-1,.2):Xp.copy(Bp).negate(),am(Vp,Xp,qp).multiply(em)),D<1&&qp.slerp(rm.multiplyQuaternions(im,E.palm),1-D),yp.copy(jp).applyQuaternion(qp).multiplyScalar(-1).add(Hp),h&&O&&o){Up.set(w*(.03+.03*a.settle+.05*A),.9-.05*a.settle-1.25*A,.44+.09*a.settle+.16*A).transformDirection(km).multiplyScalar(j*(.99-.012*a.settle-.22*A)).add(x.position);let e=$(.44+.56*(a.followReach||_),0,1);yp.lerp(Up,e)}if(h&&!O&&a.guidePeel){let e=.04+.06*a.settle+.03*A,t=.3-.1*a.settle-.58*A,n=.27+.04*A;Up.set(w*e,t,n).transformDirection(km).multiplyScalar(Math.hypot(e,t,n)*j/.56).add(x.position),yp.lerp(Up,a.guidePeel)}if(h&&!O){Fp.copy(yp).sub(x.position);let e=Fp.length(),t=.77*j,n=.1*j;e>t&&yp.copy(x.position).addScaledVector(Fp,(t+n*(1-Math.exp((t-e)/n)))/e)}let te=p?.16:f?e.dribbleHandPose.elbowSpread:m?.68:O?.1+.19*(1-r):.82;if(xp.set(w*te,-.92,f?-e.dribbleHandPose.elbowBack:-.41),h&&O?xp.set(w*(.14-.1*a.raise),-.76,.22+.78*a.raise):h&&xp.set(w*.42,-.82,.18),D<1&&(nm.copy(E.elbow).applyMatrix4(vp).sub(x.position).normalize(),xp.normalize().lerp(nm,1-D)),f){Fp.copy(yp).sub(x.position);let e=Fp.length(),t=.8*j,n=.145*j;if(e>t){let r=t+n*(1-Math.exp((t-e)/n));yp.copy(x.position).addScaledVector(Fp,(e+(r-e)*N)/e)}}g&&!O&&(xp.set(w*1.05,-.62,.62),om(yp,.205,.165)),Op(x,S,-S.position.y,-C.position.y,7e-4)&&(Jp.multiplyQuaternions(x.quaternion,S.quaternion).invert().multiply(qp),C.quaternion.copy(Jp).slerp(Yp,1-ee),S.quaternion.slerp(Dp,1-ee),x.quaternion.slerp(Ep,1-ee))}}var Mm=new Dr,Nm=new Wr,Pm=new Wr,Fm=new Wr,Im=new Wr;function Lm(e,t,n,r,i=!1,a=.012){let o=Math.sin(e.root.rotation.y),s=Math.cos(e.root.rotation.y),c=1-$(e.root.position.y/.045,0,1);for(let n=0;n<e.legs.length;n++){let l=e.legs[n],{hip:u,knee:d,shoe:f}=l,p=t[n],m=e.root.scale,h=p.x-e.root.position.x,g=p.z-e.root.position.z;l.across=(h*s-g*o)/m.x-u.position.x,l.along=(h*o+g*s)/m.z-u.position.z;let _=c*(1-$(p.lift/.1,0,1)),v=p.pitch||0,y=v>0?.158:-.062,b=Math.sin(v),x=Math.cos(v);l.along+=_*(.068*b+y*(1-x)),l.lift=p.lift/m.y+(i?1:_)*(y*b+.068*(x-1));let S=-d.position.y-f.position.y-a,C=Math.sqrt(Math.max(.18,S*S-l.across**2-l.along**2)),w=i?1-q.smoothstep(p.lift,0,.1):1;r+=w*Math.max(0,u.position.y-C-l.lift-r)}for(let i=0;i<t.length;i++)Gm(e.legs[i],t[i],r,n);return r}var Rm=.15,zm=.13,Bm=.3,Vm=new U,Hm=new st,Um={pitch:0};function Wm(e,t,n,r,i,a){let o=e.legs[0].hip.parent,s=e.root.scale.y;o.updateWorldMatrix(!0,!1),Hm.copy(o.matrixWorld).invert(),e.steps??(e.steps=e.legs.map(()=>({x:0,z:0,gx:0,gz:0,gy:0,fromX:0,fromZ:0,age:-1,seen:!1})));let c=1/0;for(let t=0;t<e.legs.length;t++){let n=e.steps[t],{shoe:r}=e.legs[t];r.updateWorldMatrix(!0,!1),Vm.setFromMatrixPosition(r.matrixWorld),n.gx=Vm.x,n.gz=Vm.z,n.gy=Vm.applyMatrix4(Hm).y,c=Math.min(c,n.gy)}for(let o=0;o<e.legs.length;o++){let l=e.steps[o],u=e.steps[1-o],d=(l.gy-c)*s>.035;if(t>.01||n||!l.seen){l.x=l.gx,l.z=l.gz,l.age=-1,l.seen=!0;continue}if(i){let e=i[o].planted,t=e?1:Math.exp(-24*r);l.age=-1,l.awayX=(l.awayX??0)*t,l.awayZ=(l.awayZ??0)*t,(!l.gait||e&&a)&&(l.awayX=l.x-l.gx,l.awayZ=l.z-l.gz);let n=Math.hypot(l.awayX,l.awayZ);n>Bm&&(l.awayX*=Bm/n,l.awayZ*=Bm/n),l.x=l.gx+l.awayX,l.z=l.gz+l.awayZ}else if(d){let e=1-Math.exp(-38*r);l.age=-1,l.x+=(l.gx-l.x)*e,l.z+=(l.gz-l.z)*e,Math.hypot(l.gx-l.x,l.gz-l.z)>.25&&(l.x=l.gx,l.z=l.gz)}l.gait=!!i;let f=Math.hypot(l.gx-l.x,l.gz-l.z);!i&&!d&&l.age<0&&(f>Bm||f>zm&&u.age<0)&&(l.age=0,l.fromX=l.x,l.fromZ=l.z);let p=0;if(l.age>=0){l.age+=r;let e=Math.min(1,l.age/Rm),t=e*e*(3-2*e);l.x=l.fromX+(l.gx-l.fromX)*t,l.z=l.fromZ+(l.gz-l.fromZ)*t,p=Math.sin(Math.PI*e)*Math.min(.105,.03+.3*Math.hypot(l.gx-l.fromX,l.gz-l.fromZ)),e===1&&(l.age=-1)}let m=Math.hypot(l.gx-l.x,l.gz-l.z);if(m<.004&&p<.004)continue;let h=e.legs[o];Vm.set(l.x,0,l.z).applyMatrix4(Hm),h.across=Vm.x-h.hip.position.x,h.along=Vm.z-h.hip.position.z,h.lift=l.gy+p/s,Um.pitch=i?i[o].pitch:.9*p,Gm(h,Um,0,q.smoothstep(m+p,.004,.022))}}function Gm(e,t,n,r){let{hip:i,knee:a,shoe:o,across:s,along:c}=e,l=i.position.y-n-e.lift,u=Math.hypot(s,l),d=Math.hypot(u,c),f=-a.position.y,p=-o.position.y,m=$(d,Math.abs(f-p)+.001,f+p-.001),h=Math.acos($((m*m-f*f-p*p)/(2*f*p),-1,1)),g=-Math.atan2(c,u)-Math.atan2(p*Math.sin(h),f+p*Math.cos(h));Nm.setFromEuler(Mm.set(g,0,Math.atan2(s,l),`ZXY`)),Pm.setFromEuler(Mm.set(h,0,0,`XYZ`)),Fm.multiplyQuaternions(Nm,Pm).invert(),t.pitch&&Fm.multiply(Im.setFromEuler(Mm.set(t.pitch,0,0))),i.quaternion.slerp(Nm,r),a.quaternion.slerp(Pm,r),o.quaternion.slerp(Fm,r)}function Km(e,t,n,r,i,a,o=!1){let s=Math.hypot(t.vx||0,t.vz||0),c=$(s/4.5,0,1),l=n.owner===r,u=n.pick?.screener===t.id?n.pick.phase:null,f=Number.isFinite(t.faceX)?t.faceX:s>.1?t.vx:t.team===0?1:-1,p=Number.isFinite(t.faceZ)?t.faceZ:s>.1?t.vz:0,m=n.ballMode===`pass`&&n.passReceiver===r,h=n.ball.x-t.x,g=n.ball.z-t.z,_=m?Math.hypot(h,g):1/0,v=t.team!==n.possession,y=v?n.players[t.markedId]:null,b=y?Math.hypot(y.x-t.x,y.z-t.z):1/0,x=e.first||n.cutFade&&n.cutFade.elapsed<.05||Math.hypot(t.x-e.root.position.x,t.z-e.root.position.z)>1.2||n.elapsed<e.poseTime||n.elapsed-e.poseTime>.35;e.poseTime=n.elapsed;for(let t of e.arms)t.twist&&(wm(t,-t.twist),t.twist=0);x&&(e.covering=!1),e.covering=v&&n.owner>=0&&r!==n.controlled&&b<(e.covering?3.8:3.15)&&!t.actionTime;let S=e.covering&&b>.15?Math.atan2(y.x-t.x,y.z-t.z):m?_>.17?Math.atan2(h,g):e.heading:Math.atan2(f,p);x&&(e.footwork??(e.footwork=rc()),e.guardWeight=0,e.footworkWeight=0,e.closeout=0,e.footwork.update(t.x,t.z,S,.3,!1,0),e.heading=S,e.lastVX=t.vx||0,e.lastVZ=t.vz||0,e.driveLean=0,e.cutLean=0,e.airborne=!1,e.landAt=-10,e.receivePose={},e.head.rotation.y=0,e.first=!1);let C=lt(e.receivePose,n,t);xe(C,n,t);let w=q.euclideanModulo(S-e.heading+Math.PI,qf)-Math.PI;e.heading+=w*(1-Math.exp(-15*a));let T=(t.vx||0)*Math.cos(e.heading)-(t.vz||0)*Math.sin(e.heading),E=v?$(Math.abs(T)/3.6,0,1):0,D=t.vx*Math.sin(e.heading)+t.vz*Math.cos(e.heading),O=D<-.3&&E<.45?-1:1;e.cycle+=a*s*(2.55+.65*E)*O;let k=t.cutStep,A=t.readyWeight||0,ee=n.euro?.player===t.id?n.euro:null,j=ee?ee.footWeight:t.runWeight||0,M=ee?.feet||k?.feet||t.runningFeet,N=k?.load||0,te=k?.push||0,re=k?k.tx*Math.cos(e.heading)-k.tz*Math.sin(e.heading):0,ie=k?Math.atan2(re,k.tx*Math.sin(e.heading)+k.tz*Math.cos(e.heading)):0,P=k?$(ie,-1.3,1.3)*k.anticipate*.38:0,I=q.lerp(Math.sin(e.cycle),t.runBeat||0,j*(1-e.guardWeight)),L=c*(1-E*.75),oe=(t.runWalk||0)*j*(1-e.guardWeight),se=((t.vx-e.lastVX)*Math.sin(e.heading)+(t.vz-e.lastVZ)*Math.cos(e.heading))/Math.max(.008,a),ce=((t.vx-e.lastVX)*Math.cos(e.heading)-(t.vz-e.lastVZ)*Math.sin(e.heading))/Math.max(.008,a),le=1-Math.exp(-a/.11);e.cutLean+=($(ce/22,-1,1)-e.cutLean)*le,e.lastVX=t.vx,e.lastVZ=t.vz,e.driveLean+=($(se/17,-1,1)-e.driveLean)*le;let ue=$(D/6,-.45,1),de=$(T/5.4,-1,1);e.velLean=(e.velLean??0)+(ue-(e.velLean??0))*le,e.latVelLean=(e.latVelLean??0)+(de-(e.latVelLean??0))*le;let pe=t.windup,me=pe?Math.sin(Math.PI*$(1-pe.remaining/Math.max(.05,pe.duration),0,1)):0;e.windupCoil=(e.windupCoil??0)+(me-(e.windupCoil??0))*(1-Math.exp(-a/.09));let R=t.jump||0;R>.06&&(e.airborne=!0),e.airborne&&R<=.014&&(e.airborne=!1,e.landAt=i);let he=i-e.landAt,_e=he<.44?Math.sin(Math.min(1,he/.065)*Math.PI/2)*Math.exp(-Math.max(0,he-.065)*10.5):0,ve=n.crossover&&n.elapsed>=n.crossover.since?n.crossover:null,ye=ve?.handler===r,be=ve?.beat&&ve.defender===r,Se=ye||be?$((n.elapsed-ve.since)/ve.duration,0,1):0,Ce=Math.sin(Math.PI*$(Se/.44,0,1)),we=Math.sin(Math.PI*$((Se-.34)/.66,0,1)),Te=ye&&ve.retreat,Ee=Te?fe(Se):0,De=ye?(Te?.28:1)*ve.side*(.19*Ce-.24*we):0,z=-(t.dribbleHand||1),Oe=0;if(be){let t=n.players[ve.handler],r=-t.faceZ*Math.cos(e.heading)-t.faceX*Math.sin(e.heading),i=ve.ankleBreaker&&!o?1.48:1;Oe=-ve.side*r*Math.sin(Math.PI*Se)*i}let ke=t.action,Ae=t.collectingDribble?0:t.gather,B=!!(Ae&&l);if(B&&(!e.gathering||x)){e.pickupTime=x?i-.14:i-a;for(let t of e.arms){let r=t.pickupPose??(t.pickupPose=[new Wr,new Wr,new Wr]);if(r[0].copy(t.arm.quaternion),r[1].copy(t.fore.quaternion),r[2].copy(t.wrist.quaternion),n.shotType===`jumper`||n.shotType===`three`){let n=t.pickupContact??(t.pickupContact={pad:new U,elbow:new U,palm:new Wr});pt(n.pad,t.palm).applyMatrix4(t.wrist.matrixWorld),n.tracking=t.side===z&&!!e.dribbleBall,n.tracking&&n.pad.sub(e.dribbleBall),n.elbow.setFromMatrixPosition(t.fore.matrixWorld),t.wrist.getWorldQuaternion(n.palm)}}}e.gathering=B;let je=t.actionDuration?1-$(t.actionTime/t.actionDuration,0,1):0,V=ke===`pump-fake`,H=V?$((n.ball.y-.75)/1.12,0,1):0,Me=Ae||H,Ne=$(Me,0,1),Pe=l&&!Me&&!n.reboundCatch?ae(t.dribblePhase)*(1-.5*c):0,Fe=ke===`block-jump`||ke===`fake-closeout`,Ie=ke===`rebound-jump`||ke===`tip-jump`,Le=rr(n,t),Re=!!Le,ze=ke===`contest`||Fe||Ie,W=-(Le?.hand||t.shotHand||1),Be=Le?.shotType||(Me?n.shotType:null),Ve=Be===`layup`,G=Ve||Be===`floater`,He=Le?$(Le.power/Le.target,0,1.35):Me,Ue=Math.hypot(12.4*(t.basket??(t.team===0?1:-1))-t.x,t.z),We=Le?.shotArc||(t.team===0&&n.highArcAvailable?n.shotArc:`normal`),Ge=Le?.plantFoot||(B&&n.plantShot?t.plantFoot:0),Ke=Le?.target?Le:Ae?n.shotWindow:null,qe=Ke?.target?{open:Ke.min/Ke.target,close:Ke.max/Ke.target}:null,Je=n.dunk?.player===t.id?n.dunk:Le?.finish===`dunk`||Le?.finish===`alley-oop`?Le:null,Ye=Je?Ti(Je.dunkStyle||Je.style):null,Xe=Je?e.slamInfo??(e.slamInfo={}):null;Xe&&(Xe.hands=Ye.hands,Xe.hang=Le?.hang||0);let Ze=!!(Le?.fadeaway||B&&n.fadeawayShot),K=mn(e.shotForm??(e.shotForm={}),Be,He,Le?Math.max(0,n.elapsed-Le.time):-1,Le?.jumpFlight,Le?.range??Ue,We,Ge,Le?.finish??t.layupFinish,qe,Xe,Ze),Qe=ke===`bounce-pass`,$e=ke===`pass`||Qe,et=ke===`reach`||ke===`steal-reach`,tt=(n.ball.x-t.x)*Math.cos(e.heading)-(n.ball.z-t.z)*Math.sin(e.heading)>0?1:-1,nt=et?Math.sin(Math.PI*je):0,rt=q.smoothstep,it=Qe?1-rt(je,.12,.48):0,ot=$e?rt(je,0,Qe?.42:.22)*(1-rt(je,.54,1)):0,st=K.raise,ct=Re?1-K.recovery:0,dt=v&&(t.guardRole===`closeout`||!!(y&&(y.gather>0||n.ballMode===`pass`))),ft=(t.guarding||e.covering)&&R<.01&&!be&&!ze&&!et?1-rt(Math.max(0,D),2.6,4.15)*+!dt:0;e.guardWeight+=(ft-e.guardWeight)*(1-Math.exp(-19*a)),e.guardWeight<.004&&(e.guardWeight=0),e.guardWeight>.996&&(e.guardWeight=1);let ht=v&&R<.01&&!be,J=+!!ht;e.footworkWeight=(e.footworkWeight??0)+(J-(e.footworkWeight??0))*(1-Math.exp(-14*a)),e.footworkWeight<.004&&(e.footworkWeight=0),e.closeout=(e.closeout??0)+((dt&&R<.01?1:0)-(e.closeout??0))*(1-Math.exp(-9*a)),e.footwork.update(t.x,t.z,e.heading,(.31-.09*rt(Math.max(0,D),1.6,4.2))*e.root.scale.x,ht,a);let gt=t.rackReach||l&&n.contest&&!Ae&&t.rackBend||0,_t=K.load,vt=Ae?rt(Ne,0,.32):ct,yt=A*(1-vt),bt=(u===`set`?.94:v?t.guarding?1:.53*e.guardWeight:l?.25+.48*gt:0)*(1-(G?.45:1)*vt),xt=Je&&!Re?1-rt(R,.01,.12):0,St=L*(1-vt*(G?.6*(1-xt):1)),Ct=K.kneeDrive,wt=t.shotStyle===`high`?1:t.shotStyle===`quick`?-.65:0,Tt=!v&&!l&&n.owner>=0&&!m&&!C.weight&&!u&&!k&&!Re&&!R&&(ke===`idle`||ke===`run`),Et=Tt?(1-rt(s,.12,1.05))*(1-j):0;x||!Tt?e.restWeight=Et:e.restWeight+=(Et-e.restWeight)*(1-Math.exp(-5*a));let Y=e.restWeight,Dt=r*2.4+(t.number||0)*.57,Ot=o?0:n.elapsed,kt=Y?Y*Math.sin(Ot*(1.77+r%4*.074)+Dt):0,At=Y?Y*Math.sin(Ot*.64+1.63*Dt):0,jt=j&&M?$((M[0].lift-M[1].lift)/.2,-1,1)*j*(1-e.guardWeight):0,Mt=!G&&!V&&(Be===`jumper`||Be===`three`),Nt=!G&&(Be===`jumper`||Be===`three`)?-W*.15*vt*(1-.45*K.recovery):0,X=I*.105*j*(1-e.guardWeight)*(1-vt);e.root.rotation.y=e.heading-X+P+Nt;let Pt=ge(yt,Pe),Ft=jt*.023+(k?k.side*.058*N+re*.07*te:0)+z*Pt.shift+Ge*.085*K.brace;if(e.root.position.set(t.x+Math.cos(e.heading)*Ft,R,t.z-Math.sin(e.heading)*Ft),Mt){let t=(.046*K.airSweep+.045*K.fadeaway-.082*_t)*e.root.scale.z;e.root.position.x+=Math.sin(e.heading)*t,e.root.position.z+=Math.cos(e.heading)*t}let It=jt*.03+I*.032*E+De*.58+Oe*.095+e.cutLean*.038*j+re*(.065*N+.095*te)+z*Pt.reach+Ge*.075*K.brace;e.torso.rotation.set(.045+L*.155+e.velLean*.085*j+e.windupCoil*.24+_t*.18+bt*.21+e.driveLean*.19+_e*.15+.2*e.closeout+.15*K.brace+(ye?.23*Ce:0),I*L*.115+X+De*.87,-I*L*.033-e.latVelLean*.075*j-E*.08*Math.sign(T)-De-.18*Oe),e.torso.rotation.z-=e.cutLean*.2*j+jt*.036+$(It*1.2,-.14,.14),e.torso.rotation.z-=re*(.2*N+.27*te)+z*Pt.roll,e.torso.rotation.y+=P*.7-z*Pt.turn,e.torso.rotation.x+=.3*N+.17*te+Pt.bend,e.torso.rotation.x+=.24*gt,e.torso.rotation.x-=oe*(.03+.155*L)*(l?.55:1),e.torso.rotation.y+=gt*z*.18;let Z=l&&!Me&&!Re&&!ye&&!o&&R<.01&&t.pacePush||0,Rt=Math.sin(Math.PI*Z)*Z*1.7;e.torso.rotation.x+=.135*Rt,e.torso.rotation.y-=z*.085*Rt,e.torso.rotation.z-=Ge*.14*K.brace+(ee?.lean||0),e.torso.rotation.x+=nt*.26-H*.2+.23*it-.12*ot-(G?.16:.095)*st,Te&&(e.torso.rotation.x+=.26*Ee-.3*we),e.torso.rotation.y-=W*(Mt?.065*st:.15*st+.09*(K.armDrive||0)+.21*K.scoop),e.torso.rotation.z+=W*(.048*st+.025*K.highSet),e.torso.rotation.x+=K.distanceDrive*.055*_t-(Mt?.033:.072)*K.highSet-.035*(K.armDrive||0)*(1-K.recovery),e.torso.rotation.x+=Mt?.065*st:-.03*(K.airSweep||0),K.fadeaway&&(e.torso.rotation.x-=.25*K.fadeaway),e.torso.rotation.z-=tt*nt*.19,Je&&(e.torso.rotation.x+=-.34*K.cock+.3*K.crunch+.1*xt,Ye.hands===1&&(e.torso.rotation.y-=W*.34*K.cock)),e.torso.rotation.x+=C.incoming?.11*C.bend:-.16*C.bend,e.torso.rotation.x+=.024*Y+.017*kt,e.torso.rotation.z-=.048*At,e.torso.rotation.y+=.044*At;let zt=n.owner<0,Bt=v||zt&&!Re,Vt=B&&t.id===n.controlled?n.bankTarget||n.shotAimTarget:null,Ht=Le?.velocity,Ut=Bt?h:Ht?Ht.x:(Vt?.x??12.4*(t.basket??(t.team===0?1:-1)))-t.x,Wt=Bt?g:Ht?Ht.z:(Vt?.z??0)-t.z,Gt=e.root.rotation.y+e.torso.rotation.y*.62,Kt=$(q.euclideanModulo(Math.atan2(Ut,Wt)-Gt+Math.PI,qf)-Math.PI,-.68,.68);if(Y){let r=n.players[n.owner],i=Math.atan2(r.x-t.x,r.z-t.z)-e.heading,a=q.euclideanModulo(i+Math.PI,qf)-Math.PI;Kt=q.lerp(Kt,$(a,-.64,.64),.79*Y+.13*At)}e.head.rotation.y+=(Kt-e.head.rotation.y)*(1-Math.exp(-10*a));let qt=$(Math.atan2(3.05-1.66*e.root.scale.y-R,Math.max(.25,Ue)),0,.44);if(e.head.rotation.x=-.72*e.torso.rotation.x-qt*vt-.045*K.highSet,C.weight){let t=Math.atan2(n.ball.y-1.66*e.root.scale.y,Math.max(.54,Math.hypot(h,g)));e.head.rotation.x-=$(t,-.51,.42)*C.weight}e.head.rotation.z=-(.68*vt+.51*j*(1-vt))*e.torso.rotation.z,e.head.rotation.z-=Y*.56*e.torso.rotation.z;let Jt=t.dribbleHeight??$(((n.ball?.y??.7)-.2)/.9,0,1),Yt=l&&!Me?mt(t.dribblePhase):0,Xt=l&&!Me?ne(n,t):0,Zt=Re&&!x?Math.exp(-24*a)*(1-rt(je,0,.32)):0;for(let{arm:n,fore:r,wrist:i,side:a,travel:o}of e.arms){var Qt;(Qt=n.userData).restHeight??(Qt.restHeight=n.position.y);let s=Be===`jumper`||Be===`three`,f=a!==W,p=f&&s&&Re?.28+.72*K.guide:1,h=st*p,g=K.highSet*p,_=f?Math.max(g,s?.5*h:0):0;n.position.x=n.userData.restAcross-a*.022*_,n.position.y=n.userData.restHeight+.01*a*jt+(f?.028:.024)*h+(s?.016*(K.armDrive||0)*(1-K.recovery)*p:0)+.014*g+.008*_,n.position.z=-a*I*.034*St+h*(f?.026:.022)+.014*_,n.position.y+=.005*kt-.004*a*At,n.position.z+=.009*a*At,a===z&&(n.position.y-=Pt.dip,n.position.z+=.02*Pe),C.incoming&&(n.position.z+=.045*C.weight),o.set(n.position.x-n.userData.restAcross,n.position.y-n.userData.restHeight,n.position.z).divide(e.shirt.scale),Zt&&(Ep.copy(n.quaternion),Dp.copy(r.quaternion));let y=a*I,b=a*(.12*W*Y+.1*At),x=-.16+.17*L+y*L*.82-.15*Y-b,S=-.32-L*(1.1-.24*y)-.28*Y-1.36*b,w=.15+.035*Y+.03*a*At,D=0;if(oe&&(x+=(-.01+.4*y-x)*oe,S+=(-.25+.17*y-S)*oe,w+=(.105-w)*oe),v){let t=e.guardWeight;x+=(-.48+y*L*.36-x)*t,S+=(-.56-S)*t,w+=(.34+.39*bt+a*Math.sign(T)*E*.15)*t}if(l&&!Me){let t=ye?d(Se,a===-ve.side):Number(a===z),n=$(Xt*(.35+.65*A)+.48*N+.2*te,0,1),r=ut(e.freeArm??(e.freeArm={}),y,L,n,Yt);x=q.lerp(r.shoulder,-.25-Jt*.55,t),S=q.lerp(r.elbow,-.17-Jt*.48,t),w=q.lerp(r.spread,.16,t),D=r.inward*(1-t)}if(Me&&(x=(a===W?-.57:-.65)-Ne*(a===W?1.97:1.57)-wt*.1*Ne,S=(a===W?-.8:-.64)-(1-Math.abs(Ne-.56))*.86+Ne*.64,w=a===W?.1:.19),u===`set`&&(x=-.66,S=-1.24,w=-.2),u===`roll`&&a>0&&(x=-1.63,S=-.62,w=.36),Re&&!G){let e=a===W?ct:ct*(K.guide+.42*K.guidePeel);x=q.lerp(x,a===W?-2.46:-1.14,e),S=q.lerp(S,a===W?-.07:-1.26,e),w=q.lerp(w,a===W?.06:.14,e),w+=.05*(K.balanceArms||0),s&&a===W&&(S-=.4*Math.sin(Math.PI*K.recovery))}if(G){let e=Re?He+(1-He)*K.stroke:Ne,t=Re?ct:1;x=q.lerp(x,a===W?-.96-1.8*e:-.67-.4*K.guide+.24*e,t),S=q.lerp(S,a===W?-.7+.6*e:-.92-.2*K.guide,t),w=q.lerp(w,a===W?.22-.12*e:.37,t),a!==W&&K.scoop&&(x-=.3*K.scoop,S-=.53*K.scoop,w+=.47*K.scoop)}if(e.closeout>.01&&a===tt&&!ze){let t=.8*e.closeout;x=q.lerp(x,-1.52,t),S=q.lerp(S,-.38,t),w=q.lerp(w,.2,t)}if(ze){let e=ke===`contest`?Lt(t):1;x=q.lerp(x,-2.69+.12*je,e),S=q.lerp(S,-.18,e),w=q.lerp(w,.3,e)}if(Fe&&a!==tt&&(x=-1.2-.4*Math.sin(Math.PI*je),S=-.66,w=.55),Ie&&(w=.54-.33*Math.sin(Math.PI*je),S=-.44+.3*Math.sin(Math.PI*je)),ke===`tip-jump`&&a!==W&&(x=-1.04,S=-.87,w=.67),be&&(x-=.32*Math.abs(Oe),w+=.42*a*Oe),et&&a===tt?(x=-.64-1.12*nt,S=-.59+.47*nt,w=.3-.18*nt):e.windupCoil>.02&&(pe?.kind===`block`?(x-=.78*e.windupCoil,S-=.42*e.windupCoil,w+=.16*e.windupCoil):a===tt&&(x+=.38*e.windupCoil,S-=.52*e.windupCoil,w+=.24*e.windupCoil)),$e){let e=Qe?-.89:-1.55;x=q.lerp(x,e,ot),S=q.lerp(S,-.12,ot)-.68*it,w=q.lerp(w,-.1,ot)}if(t.route===`cut`&&c>.45&&a>0&&!$e&&!m){let e=.62*rt(c,.45,.75);x+=(-1.05-x)*e,S+=(-1.3-S)*e}n.rotation.x=x,n.rotation.z=a*w,r.rotation.set(S,0,0),n.rotation.y=-a*Math.max(D,.17*St*(1-vt));let O=-a*(1.25+1.15*rt(-x,1.5,2.4));i.rotation.set(Re&&a===W?(Ve?.42:1.3)*ct*(1-.5*(K.wristRelax||0))+.12*(K.wristRelax||0):$e?.66*ot-.22*rt(je,.55,.85):.04*L,O,$e?-a*.6*ot:0),Zt&&(n.quaternion.slerp(Ep,Zt),r.quaternion.slerp(Dp,Zt))}for(let{hip:t,knee:n,shoe:r,side:i}of e.legs){if(t.rotation.y=r.rotation.y=0,t.rotation.x=-i*I*.91*St-.65*_t-.4*bt-Math.min(R,.3)*.5,t.rotation.z=i*(.022+.2*bt)+I*.27*E,n.rotation.x=Math.max(0,i*I)*1.17*St+1.15*_t+.65*bt+.04+Math.min(R,.32)*.65,t.rotation.x-=.35*it+.51*_e+.16*Math.abs(e.driveLean),n.rotation.x+=.66*it+.97*_e+.31*Math.abs(e.driveLean),t.rotation.x-=.075*Pe+.067*Rt,n.rotation.x+=.16*Pe+.14*Rt,t.rotation.x-=.35*C.bend,n.rotation.x+=.69*C.bend,ye){let e=Te?Ee*(i===ve.side?.84:1):i===ve.side?Ce:we;t.rotation.x-=.49*e,t.rotation.z+=i*(Te?.11:.26)*e,n.rotation.x+=.91*e}else be&&(t.rotation.z+=.29*Oe,n.rotation.x+=.37*Math.max(0,i*Oe));G?i===W?(t.rotation.x-=1.02*Ct,n.rotation.x+=1.19*Ct):(t.rotation.x+=.35*Ct-.41*K.trailStep,n.rotation.x+=(Je?Ye.hands===2?1.12:.72:.34)*Ct+.42*K.trailStep):(t.rotation.x-=i*W*.092*vt,K.fadeaway&&i===W&&(t.rotation.x-=.22*K.fadeaway),t.rotation.z+=i*.056*vt);let a=i*I;r.rotation.x=-(t.rotation.x+n.rotation.x)*.82+Math.max(0,a)*.34*St;let o=Ae?rt(Ne,.26,.55)*(1-rt(Ne,.68,.98)):0;r.rotation.x+=(.33+.115*K.distanceDrive)*o*(Ve&&i===W?.25:1),r.rotation.z=-t.rotation.z*.64}let $t=j&&!k&&!yt&&!Ae&&!Re&&!R&&!Ee&&!C.bend,en=0;if(j){let n=rt(s,1.2,3.6),r=F.hip-F.leg.upper-F.leg.lower,i=r+.022-.014*n+(l?.045:0)+.02*(t.runLoad||0)-(o?0:.034*(t.runBob||0)),a=r+.008+.036*(t.runDip||0)+(l?.036:0);en=Lm(e,M,j,q.lerp(i,a,t.runWalk||0)+.045*Math.abs(e.cutLean)+N*.164+te*.054+Ee*.16+C.bend*.13+e.windupCoil*.055,$t,.012-.006*(t.runWalk||0))}if(yt>.001){let n=e.dribbleFeet??(e.dribbleFeet=[{},{}]),r=Math.sin(e.heading),i=Math.cos(e.heading);for(let a=0;a<2;a++){let o=n[a],s=e.legs[a].side,c=s*.263*e.root.scale.x,l=-s*z*.158*e.root.scale.z;o.x=t.x+c*i+l*r,o.z=t.z-c*r+l*i,o.lift=0,o.pitch=s===z?.12:0}Lm(e,n,yt,.261+.033*Pe)}e.footworkWeight&&Lm(e,e.footwork.feet,Math.max(e.guardWeight,e.footworkWeight),.25+.055*e.windupCoil);let tn=0;if(!G&&(Ae||Re)||K.trailStep>0){let n=(G?K.trailStep:Ae?rt(Ne,.03,.24):1-K.recovery)*(1-.8*j),r=Math.sin(e.root.rotation.y),i=Math.cos(e.root.rotation.y),a=e.shotFeet??(e.shotFeet=[{},{}]),o=K.airSweep*rt(R,.015,.16),s=G?0:$(Math.max(R/.075,rt(Ne,.62,.96),(K.armDrive||0)*(1-K.recovery)),0,1),c=G?0:(1-$(R/.03,0,1))*s*(1-K.recovery);tn=.042*c*n*e.root.scale.y;for(let n=0;n<2;n++){let s=a[n],l=e.legs[n].side,u=l===W,d=.072*(1-.66*o),f=o*(u?.05:.046)*(1+.32*K.distanceDrive)+(u&&K.fadeaway?.085*K.fadeaway:0),p=l*(G?.15:.168-.02*o)*e.root.scale.x,m=(l*W*(G?-.15:d)+f)*e.root.scale.z,h=Re&&he>=0&&he<.18&&R<.015;h&&s.contact===e.landAt||(s.x=t.x+p*i+m*r,s.z=t.z-p*r+m*i,s.contact=h?e.landAt:null),s.lift=(u?.004:.009)*o*e.root.scale.y,s.pitch=$(R/.14,0,1)*.42+o*(u?.06:.17)+.22*c,K.brace&&l===Ge?(s.x=q.lerp(s.x,t.plantX,K.brace),s.z=q.lerp(s.z,t.plantZ,K.brace)):K.closingStep&&(s.x+=l*i*.095*K.closingStep,s.z-=l*r*.095*K.closingStep,s.lift=.13*K.closingStep,s.pitch+=.2*K.closingStep)}let l=.012*(1-.88*s);Lm(e,a,n,.024*(1-.95*s)+K.load*.175+_e*.13-.05*K.brace,!1,l)}Wm(e,R,x,a,$t&&j>.2&&!e.guardWeight&&!e.footworkWeight?M:null,j<.995);let rn=1/0;for(let{shoe:t}of e.legs){t.updateWorldMatrix(!0,!1);let e=t.matrixWorld.elements,n=e[13]-.068*e[5],r=n-.062*e[9],i=n+.158*e[9]+.007*e[5];rn=Math.min(rn,r,i)}let an=R+.007-rn,on=(.068-en)*e.root.scale.y+.007;if(e.root.position.y+=($t?q.lerp(an,on,j*(1-e.guardWeight)):an)+tn,$e&&n.ballMode===`pass`&&je<(Qe?.43:.22)){let t=1-rt(je,Qe?.26:.06,Qe?.43:.22);Ap(e,n.ball,0,0,!0,t)}else if(Le?.origin){if(Rp.copy(Le.origin),Je){if(Le.hang>0){let e=12.4*(t.basket??(t.team===0?1:-1)),n=e-Le.takeoff.x,r=-Le.takeoff.z,i=Math.max(.01,Math.hypot(n,r));Rp.set(e-n/i*.215,3.07,-r/i*.215)}jm(e,Rp,W,1,Le.hang>0?`rim`:`dunk`,K,null)}else{G||(Rp.x+=t.x-(Le.shooterX??t.x),Rp.z+=t.z-(Le.shooterZ??t.z),Rp.y+=R-t.releaseJump);let r=Cr(n);Rp.x+=r.x-n.ball.x,Rp.y+=r.y-n.ball.y,Rp.z+=r.z-n.ball.z,jm(e,Rp,W,Math.min(1,He),Be,K,Le.velocity)}}else if(B){let t=i-e.pickupTime;if(jm(e,Cr(n),W,Ne,Je&&Ne>.12?`dunk`:Be,K,null,1,0,t),G)for(let{arm:t,fore:n,wrist:r,side:a,pickupPose:o}of e.arms){let s=1-nn(i-e.pickupTime,a===z);s>0&&(t.quaternion.slerp(o[0],s),n.quaternion.slerp(o[1],s),r.quaternion.slerp(o[2],s))}}else if(t.rackReach&&n.contest?.nextSlot)jm(e,n.contest.nextSlot,0,0,`cradle`,kp,null,t.rackReach);else if(l&&n.contest)jm(e,n.ball,0,0,`cradle`,kp,null);else if(l&&V&&H>.12)Ap(e,n.ball,Ne);else if(l){e.dribbleBall??(e.dribbleBall=new U),e.dribbleBall.copy(n.ball);let r=e.dribbleHandPose??(e.dribbleHandPose={}),i=at(Jt,e.root.scale.y,t.dribblePhase,t.dribbleTravel,(1-yt)*(1+c));if(r.trail=1-yt,ye)for(let{side:a}of e.arms){let o=d(Se,a===-ve.side);o>0&&(Ar(r,t.dribblePhase,Se,a===-ve.side),Ap(e,n.ball,0,a,!1,o,i))}else Ar(r,t.dribblePhase),Ap(e,n.ball,0,z,!1,1,i)}if(C.weight>0){let n=ke===`tip-jump`;jm(e,C,n?-t.shotHand:0,0,n?`tip`:`receive`,kp,null,C.weight,C.spread)}e.skull.userData.blink=o?0:Gl(n.elapsed,r*7+(t.number||0));let sn=Math.sin(e.heading),cn=Math.cos(e.heading),ln=e.driveLean*17*sn+e.cutLean*22*cn,un=e.driveLean*17*cn-e.cutLean*22*sn;e.sway=Jl(e.sway??{x:0,z:0},ql(ln,un,w/Math.max(.008,a),_e),a);for(let t of e.head.children)t.userData.swayX=e.sway.x,t.userData.swayZ=e.sway.z;e.head.position.y=.738-Yl(t.runBob,j,e.guardWeight,o)/e.root.scale.y;for(let{side:t,hand:n}of e.arms){n.userData.releaseCurl=t===W&&Re?K.snap*(1-K.recovery):0;let e=Kl({side:t,shotSide:W,shooting:Re,lift:Ne,form:K,dribbling:l&&!Me,pushBeat:Yt,receiving:m,reception:C,defending:v,rest:Y,gathering:!!Me,dribbleSide:z});n.userData.grip=Xl(n.userData.grip??{curl:.2,spread:.12},e,a)}for(let t of e.arms)Tm(t);e.root.updateMatrixWorld(!0)}var qm=0,Jm=0;function Ym(e){e.matrixWorld.elements[12]+=qm,e.matrixWorld.elements[14]+=Jm}function Xm(e,t,n){e.position.x+=t,e.position.z+=n,qm=t,Jm=n,e.traverse(Ym)}var Zm=[];function Qm(e,t,n){return Zm.length=0,Zm.push(t),n&&n!==t&&Zm.push(n),Zm}var $m=2.5;function eh(e,t,n){let r=e.players[e.passTarget];return r&&r!==t&&r!==n&&(r.x-t.x)**2+(r.z-t.z)**2<49?r:null}function th(e){let t=e.material?Array.isArray(e.material)?e.material:[e.material]:null;if(t)for(let e of t)e.toneMapped&&(e.isMeshBasicMaterial||e.isSpriteMaterial||e.isPointsMaterial)&&(e.toneMapped=!1,e.needsUpdate=!0)}function nh(e,t){let n=Xf(64,64,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,0,t/2,n/2,t/2);r.addColorStop(0,`rgba(25,17,26,.65)`),r.addColorStop(.48,`rgba(31,23,31,.34)`),r.addColorStop(1,`rgba(35,24,25,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),r=new Pe(new Pn(1,1),Vf(n),t);for(let e=0;e<t;e++)r.setColorAt(e,new W(1,1,1));return r.instanceColor.setUsage(_n),r.frustumCulled=!1,r.instanceMatrix.setUsage(_n),r.renderOrder=1,e.add(r),r}function rh(e){let r=new nc({canvas:e,antialias:!0,powerPreference:`high-performance`,alpha:!1});r.outputColorSpace=zr,r.setClearColor(`#101a28`),r.shadowMap.enabled=!0,r.shadowMap.type=1,r.toneMapping=4,r.toneMappingExposure=1.04;let i=new Ht,a=new Di(`#172737`,25,57),o=new Di(`#bbd1d1`,35,85);i.fog=a;let c=new Di(`#d8c29e`,32,89),l=new Di(`#c9a1a9`,34,85),d=new Di(`#817e96`,23,59),f=new gi(`#fff4e4`,`#92a8b1`,1.18);i.add(f);let p=new on(`#ffe9c8`,2.08);p.position.set(-7.5,13,-7),i.add(p);let m=.84;p.castShadow=!0,p.shadow.mapSize.set(Af,Af),p.shadow.bias=-3e-4,p.shadow.normalBias=.014,p.shadow.intensity=m,p.shadow.radius=2.2,Object.assign(p.shadow.camera,{left:-19,right:19,top:14,bottom:-14,near:.5,far:45}),p.shadow.camera.updateProjectionMatrix(),i.add(p.target);let h=new U,g=new Float32Array(90),_=0,v=rp(),y=hp(i,v,r.capabilities.getMaxAnisotropy()),b=ap(i,ip(v),!0,!0),x=[0,1].map(e=>Array.from({length:5},(t,n)=>_p(e,n,b,i,v.jersey))),S=x.flat();for(let e of S)e.uniform.castShadow=!0,e.uniform.receiveShadow=!0;let C=Ac(i,S);b.finish();let w=new Set(b.meshes().map(e=>e.material));for(let e of S)w.add(e.uniform.material),el(e.uniform.material);for(let e of b.meshes())e.geometry===v.kitShorts&&el(e.material);for(let e of w)Zc(e);let T=nu(r);for(let e of w)eu(e,T.get(`league`).texture,Zl.league.athleteEnv);let E=null,D=null,O=null,k=[],A=null,j=Promise.resolve(),M=0,te=null,ne=0,re=0,ie=0,F=0,ae=0,I=Array.from({length:10},()=>({x:0,z:0})),L=[],oe=e=>!!(k[e]?.covering||L[e]?.guarding);function le(e,t,n){let r=[0,0];for(let e of x)for(let t of e)t.root.visible=!1,t.uniform.visible=!1;k=e.map(e=>{let i=r[e.team]++,a=x[e.team][e.slot??i];return a.root.visible=n==null||e.id===n,a.uniform.visible=a.root.visible,a.first=!0,a.sepX=a.sepZ=0,a.held=0,a.heldDt=0,a.root.visible&&a.dress(e,t[e.team]),a});let i=k.filter(e=>e.root.visible);ni(i.map(e=>e.skull.userData.lineupFace)).forEach((e,t)=>{i[t].skull.userData.faceTile=e}),b.selectVisible(),E=e}let ue=new J(new $n(qt,36,24),Fc()),fe=ue.material,me=Fc(!0),ge=Ic(i,ue.geometry,fe,me);ue.rotation.set(.32,-.47,-.29),ue.castShadow=!0,i.add(ue);let _e=new J(ue.geometry,me);_e.visible=!1,i.add(_e);let ve=B(),ye=new U,be=De(),xe=new R,Ce=new N(ve.positions,3).setUsage(_n);xe.setAttribute(`position`,Ce);let we=Xf(32,32,e=>{e.fillStyle=`#423426`,e.beginPath(),e.arc(16,16,15,0,qf),e.fill(),e.fillStyle=`#ffdb98`,e.beginPath(),e.arc(16,16,10,0,qf),e.fill()}),Te=new Bt(xe,new _r({size:4.8,sizeAttenuation:!1,map:we,transparent:!0,depthWrite:!1,toneMapped:!1}));Te.frustumCulled=!1,Te.visible=!1,i.add(Te);let Ee={open:0,x:0,z:0,ring:0},z=new K,Oe=new K,ke=new st,Ae=new st,je=!1;z.matrixAutoUpdate=!1,i.add(z),z.add(Oe),Oe.add(ue),ue.userData.trueMatrixWorld=new st,ue.onBeforeRender=()=>{ue.userData.trueMatrixWorld.copy(ue.matrixWorld),je&&(z.matrix.copy(Ae),z.updateMatrixWorld(!0))},ue.onAfterRender=()=>{je&&(z.matrix.copy(ke),z.updateMatrixWorld(!0))};let V=nh(i,3*(x[0].length+x[1].length)),H=new ln;H.rotation.x=-Math.PI/2;let Me=new J(V.geometry,new P({map:V.material.map,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}));Me.rotation.x=-Math.PI/2,Me.renderOrder=1,i.add(Me);let Ne=ct(i),Pe=new J(new G(.55,.76,40).rotateX(-Math.PI/2),new P({color:`#ffaa3b`,transparent:!0,opacity:.68,depthWrite:!1,side:2,blending:2,toneMapped:!1}));Pe.visible=!1,Pe.renderOrder=2,i.add(Pe);let Fe=new J(new G(.52,.7,40).rotateX(-Math.PI/2),new P({color:`#ffd966`,transparent:!0,opacity:.72,depthWrite:!1,side:2,blending:2,toneMapped:!1}));Fe.visible=!1,Fe.renderOrder=2,i.add(Fe);let Ie=new K;i.add(Ie);let Re=(e,t,n,r=0,i=qf)=>{let a=new J(new G(e,t,58,1,r,i),new P({color:n,depthWrite:!1,side:2}));return a.rotation.x=-Math.PI/2,Ie.add(a),a};Re(.47,.62,`#103640`);let ze=Re(.505,.58,`#84ffe4`),Be=Xf(96,64,(e,t,n)=>{e.translate(t/2,n),e.scale(t,t),de(e)}),Ve=new ii(new an({map:Be,depthWrite:!1,depthTest:!1,fog:!1,toneMapped:!1}));Ve.center.set(.5,-.22),Ve.renderOrder=5,i.add(Ve);let Ue=Xf(96,96,(e,t,n)=>{e.translate(t/2,n/2),e.scale(t,n),Vr(e)}),We=new J(new Pn(1.1,1.1),new P({map:Ue,transparent:!0,depthWrite:!1,toneMapped:!1}));We.rotation.order=`YXZ`,We.rotation.x=-Math.PI/2,We.renderOrder=1,We.visible=!1,i.add(We);function qe(e,t){let n=Xf(96,96,(e,n,r)=>{e.translate(n/2,r/2),e.scale(n,r),t(e)}),r=new J(new Pn(e,e),new P({map:n,transparent:!0,depthWrite:!1,side:2,toneMapped:!1}));return r.visible=!1,r.renderOrder=2,i.add(r),r}let Je=qe(1.34,kr);Je.rotation.x=-Math.PI/2;let Ye=qe(1,Le),Xe=qe(u,ki);Xe.rotation.x=-Math.PI/2;let Ze=qe(u,Ge);Ze.rotation.order=`YXZ`,Ze.rotation.x=-Math.PI/2;let Qe=qe(.52,Jn);Qe.material.depthTest=!1,Qe.renderOrder=6;let $e=qe(1,mr),et={};$e.rotation.order=`YXZ`,$e.rotation.x=-Math.PI/2,Ye.material.depthTest=!1,Ye.renderOrder=7;let tt=[qe(1.56,e=>Yt(e)),qe(1.66,e=>Yt(e,!0))];for(let e of tt)e.rotation.order=`YXZ`,e.rotation.x=-Math.PI/2;let nt=[];function rt(e){if(e&&!nt.length){let e=sn*2+.12;for(let[t,r]of n.entries()){let n=[!1,!0].map(n=>{let i=qe(e,r=>{r.scale(1/e,1/e),Yr(r,t,n)});return i.rotation.x=-Math.PI/2,i.position.set(r.x,.028,r.z),i});nt.push(n)}}for(let[t,[n,r]]of nt.entries())n.visible=!!(e&&t>e.cleared),r.visible=!!(e&&t===e.cleared)}let it={x:0,z:0,angle:0,rolling:!1},at=qe(2.5,pe),ot=qe(.54,Et),lt=qe(2.5,bt);lt.rotation.order=`YXZ`,lt.rotation.x=-Math.PI/2,at.rotation.order=`YXZ`,at.rotation.x=-Math.PI/2,ot.rotation.y=-Math.PI/2;let ut=new J(new G(.16,.2,32),new P({color:`#fff4c7`,transparent:!0,side:2,depthWrite:!1,toneMapped:!1}));ut.rotation.y=-Math.PI/2,ut.renderOrder=3,ut.visible=!1,i.add(ut);let dt=window.matchMedia(`(prefers-reduced-motion: reduce)`),ft=new J(new G(.26,.315,32).rotateX(-Math.PI/2),new P({color:`#ffe1a0`,transparent:!0,depthWrite:!1,toneMapped:!1}));ft.visible=!1,ft.renderOrder=2,i.add(ft);let pt=new J(new G(.15,.25,24).rotateX(-Math.PI/2),new P({color:`#f7f5ee`,transparent:!0,side:2,depthWrite:!1,toneMapped:!1}));pt.visible=!1,pt.renderOrder=3,i.add(pt);let mt=new J(new G(.12,.3,24).rotateX(-Math.PI/2),new P({color:`#e8dec9`,transparent:!0,depthWrite:!1,toneMapped:!1}));mt.visible=!1,mt.renderOrder=2,i.add(mt);let ht=new J(new G(.04,.11,12),new P({color:`#ffdf9e`,transparent:!0,side:2,depthWrite:!1,toneMapped:!1}));ht.visible=!1,ht.renderOrder=4,i.add(ht);let gt=`standard`,vt=`classic`,yt=yi(),xt={x:0,z:0,angle:0},St=[-10,-10],Tt=[0,0],Y=new K;Y.visible=!1,i.add(Y);function Dt(e,t,n,r,i,a){let o=new J(new G(e,t,a,1,r,i),new P({color:n,depthTest:!1,depthWrite:!1,toneMapped:!1}));return o.renderOrder=8+Y.children.length,Y.add(o),o}let Ot=Dt(.465,.685,`#d8efe9`,Se,ce,96);Ot.material.transparent=!0,Ot.material.opacity=.34,Dt(.485,.665,`#0d222e`,Se,ce,96);let kt=Dt(.505,.645,`#ffd98e`,Se,ce,96);kt.material.transparent=!0,kt.material.opacity=.78;let At=Dt(.505,.645,`#45eba9`,Se,ce,96),jt=Dt(.425,.725,`#fff8e6`,-.056,.112,3),Mt=new U,Nt=Re(.76,.85,`#ffe4a5`,Math.PI*.21,Math.PI*.58),X=new dr(36,1,.1,200),Pt=new J(new Pn(4,4),new P({color:462872,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}));Pt.position.set(0,0,-.3),Pt.renderOrder=999,Pt.visible=!1,X.add(Pt),i.add(X);let It=new U,Z=new U,Lt=new U,Rt=new U,zt=new U,Ut=0,Wt=36,Gt=[],Kt=new U,Jt=new U,Xt=0,Zt=0,$t=0,tn=0,nn=0,cn=0,dn=15,pn=1,mn=!1,gn={on:!1,x:0,z:0},vn=cr(),yn=sc(e);function bn(){let e=Jr(Xt,Zt,window.devicePixelRatio,vn);r.setDrawingBufferSize(Xt,Zt,e),y.resizeAtmosphere(Zt*e)}function Sn(t=!1){let n=Math.max(1,Math.round(e.clientWidth||window.innerWidth)),r=Math.max(1,Math.round(e.clientHeight||window.innerHeight)),i=window.devicePixelRatio||1;if(n===Xt&&r===Zt&&i===$t)return;let a=n!==Xt||r!==Zt;Xt=n,Zt=r,$t=i,bn(),X.aspect=Xt/Zt,Wt=Tr(X.aspect),X.fov=Wt,X.updateProjectionMatrix(),a&&yn.remeasure?.(t)}function Cn(e){let n=e.players,s=e.mode===`duel`,u=He(e),m=Xr[u],g=e.courtLighting||`standard`,_=e.ballFinish||`classic`;if(n===E&&D===u&&O===e.mode&&gt===g&&vt===_)return!1;D=u,O=e.mode,gt=g,vt=_;let v=se(e.teams||t),b=e.shotLab||e.course||e.dunkContest,x=3*(b?1:n.length);if(le(n,v,b?e.controlled:null),x<V.instanceMatrix.count){H.position.set(0,-10,0),H.scale.set(0,0,0),H.updateMatrix();for(let e=x;e<V.instanceMatrix.count;e++)V.setMatrixAt(e,H.matrix),V.instanceColor.setX(e,0);V.instanceMatrix.needsUpdate=!0,V.instanceColor.needsUpdate=!0}V.count=x,mn=!1,Ut=0,re=0,ie=0,F=0,ae=0,Ne.reset(),qc.value=0,X.fov!==Wt&&(X.fov=Wt,X.updateProjectionMatrix());let S=e.mode===`glass`,C=S||e.mode===`rush`,k=wt(e);y.setOutdoor(C,S,u,k,s,Hr(e)),y.setTraining(e.mode===`break`);let A=m&&t.find(e=>e.venueId===u||e.id===u);y.setClubs(v,!!(m||k)||e.mode===`league`||e.mode===`match`||e.mode===`clutch`||e.mode===`doubles`||e.mode===`triples`,A||v[0],k,e.mode),m&&c.color.set(m.sky),i.fog=s?d:m?c:S?l:C?o:a,r.setClearColor(s?`#95859c`:m?.sky||(S?`#cea4a6`:C?`#c3d5d4`:`#101a28`)),p.position.set(C||m?-13:-7.5,S||m?.type===`field`?8:13,C||m?-5:-7),p.color.set(m?.sun||(S?`#ffb77e`:C?`#ffe2af`:`#ffe9c8`)),f.color.set(S?`#efdce7`:`#fff4e4`),f.groundColor.set(S?`#9ba6c5`:`#92a8b1`);let ee=!s&&!m&&!C;p.intensity=ee?2.32:2.08,f.intensity=ee?.94:1.18,ee&&(p.position.set(-9.8,13.4,4.8),p.color.set(`#fff4e5`),p.intensity=2.27,f.color.set(`#dceaff`),f.groundColor.set(`#b49072`),f.intensity=.91),s&&(p.position.set(-8,8.2,-7),p.color.set(`#ffce99`),f.color.set(`#e9dff8`),f.groundColor.set(`#8498be`)),m?.type===`street`&&(p.position.set(-9,13,7),p.color.set(`#fff0d8`),p.intensity=2.35,f.color.set(`#c5dbf5`),f.groundColor.set(`#8e837b`),f.intensity=.91),m?.harbor&&(p.position.set(-8,11,6),p.color.set(`#ffdfb4`),p.intensity=2.35,f.color.set(`#c4d9ef`),f.groundColor.set(`#88939c`),f.intensity=1.08),m?.promenade&&(p.position.set(-10,11.5,6.5),p.color.set(`#ffd29e`),p.intensity=2.3,f.color.set(`#b9d6f2`),f.groundColor.set(`#6d7f8c`),f.intensity=1.05),m?.galilee&&(p.position.set(-9.2,13.6,3.2),p.color.set(`#ffedd2`),p.intensity=2.24,f.color.set(`#dce8f6`),f.groundColor.set(`#9e7d5f`),f.intensity=.98),i.traverse(th),Rd(i,Zl[Ql({mode:e.mode,roof:s,venue:m})],Qr(g).exposureMul);let j=Ql({mode:e.mode,roof:s,venue:m}),N=Zl[j],te=Qr(g),ne=un(_);r.toneMappingExposure=N.exposure*te.exposureMul,te.keyTint&&p.color.lerp(new W(te.keyTint),.32),p.intensity*=N.key,f.intensity*=N.sky,Yc.color.value.set(te.rimTint||N.rim),Yc.strength.value=Math.min(.62,N.rimStrength*te.rimBoost),fe.color.set(_===`classic`?`#ffffff`:ne.base),fe.roughness=ne.roughness,fe.metalness=ne.metalness;let P=T.get(j);y.setEnvironment(P.texture),eu(fe,P.texture,$l.ball),eu(me,P.texture,$l.ball);for(let e of w)eu(e,P.texture,N.athleteEnv);M=P.ms,p.target.position.set(0,0,0),p.target.updateMatrixWorld(),h.copy(p.position).normalize(),St.fill(-10);for(let t=0;t<2;t++)Tt[t]=e.score[t];return!0}function wn(e,t=1/60){let a=$(Number.isFinite(t)?t:1/60,0,.1);(Xt<=1||Zt<=1)&&Sn(),tn+=a;let o=vn.scale,c=vn.sharp;vn.update(a)&&(vn.scale!==o||vn.sharp!==c)&&bn(),In();let l=e.players||[];if(!l.length||!e.ball)return;let u=Cr(e,bm),d=e.mode===`duel`,f=He(e),m=Xr[f];Cn(e)&&A!==jn(e)&&(A=jn(e),j=Promise.resolve(),An(()=>{for(let e of kn())r.compile(e,X,i)})),ne^=1;for(let t=0;t<l.length;t++){let n=l[t],r=k[t];r.root.visible&&(!r.first&&!r.airborne&&!(n.jump>0)&&t!==e.owner&&t!==e.controlled&&t!==e.passReceiver&&(n.x-nn)**2+(n.z-cn)**2>144&&(t&1)===ne&&r.held<2?(r.held++,r.heldDt+=a,r.fresh=!1,Xm(r.root,n.x-r.posedX,n.z-r.posedZ)):(Km(r,n,e,t,tn,a+(r.heldDt||0),dt.matches),r.held=0,r.heldDt=0,r.fresh=!0),r.posedX=n.x,r.posedZ=n.z)}let v=!!(e.shotLab||e.course||e.dunkContest),x=0;v||(L=l,ou(l,e.owner,oe,I,Math.min(l.length,I.length)));let S=1-Math.exp(-20*a);for(let e=0;e<l.length;e++){let t=l[e],n=k[e];if(!n.root.visible)continue;let r=n.fresh?0:n.sepX||0,i=n.fresh?0:n.sepZ||0,a=v?0:I[e].x,o=v?0:I[e].z;n.sepX=(n.sepX||0)+(a-(n.sepX||0))*S,n.sepZ=(n.sepZ||0)+(o-(n.sepZ||0))*S,(n.sepX!==r||n.sepZ!==i)&&Xm(n.root,n.sepX-r,n.sepZ-i);let s=t.x+n.sepX,c=t.z+n.sepZ,u=Hf(t.jump,h);H.position.set(s+.05+u.dx,.013,c-.05+u.dz),H.scale.set(1.02*u.scale,.7*u.scale,1);let d=3*(v?0:e);H.rotation.set(-Math.PI/2,0,0,`YXZ`),H.updateMatrix(),V.setMatrixAt(d,H.matrix),V.instanceColor.setX(d,u.alpha*1.05);for(let t=0;t<2;t++){let n=k[e].legs[t].shoe.matrixWorld.elements,r=Uf(Math.max(0,n[13]-.067*n[5]+.035*n[9]));H.position.set(n[12]+.035*n[8],.012,n[14]+.035*n[10]),H.rotation.y=Math.atan2(n[8],n[10]),H.scale.set(.3*r.scale,.5*r.scale,1),H.updateMatrix(),V.setMatrixAt(d+t+1,H.matrix),V.instanceColor.setX(d+t+1,r.alpha)}if(x<12){let e=6*x++;g[e]=s,g[e+1]=0,g[e+2]=c,g[e+3]=s,g[e+4]=2.35+(t.jump||0),g[e+5]=c}}V.instanceColor.needsUpdate=!0;for(let e=0;e<l.length;e++)k[e].root.visible&&(xm(k[e],u),fm(k[e],u,a));if(b.update(),Nn){let e=2*x;g.set([u.x,u.y,u.z,u.x,0,u.z],3*e),e+=2;for(let t of y.baskets)t.getWorldPosition(Lt),g.set([Lt.x,Lt.y,Lt.z,Lt.x+Math.sign(Lt.x)*1.6,0,Lt.z],3*e),e+=2;_=Bf(p,h,g,e)}C(vn.fullEffects&&!d&&e.mode!==`glass`&&e.mode!==`rush`&&(!m||!!m.galilee));for(let t=0;t<2;t++){e.score[t]>Tt[t]&&(St[t]=tn),Tt[t]=e.score[t];let n=y.baskets[t].userData.netWeights,r=t===0?1:-1;Ai(Ee,e.lastShotResult,t,e.elapsed,dt.matches,u),n[0]=Ee.upper,n[1]=Ee.open,n[2]=r*Ee.upperX,n[3]=r*Ee.upperZ,n[4]=r*Ee.x,n[5]=r*Ee.z,n[6]=Ee.twist,n[9]=r>0?Ee.east:Ee.west,n[10]=r>0?Ee.west:Ee.east,n[11]=r>0?Ee.north:Ee.south,n[12]=r>0?Ee.south:Ee.north,n[7]=Ee.ring;let i=e.lastShotResult?.impactOffsetZ??e.lastShotResult?.offsetZ??0;n[8]=Ee.ring*$(i*4,-1,1)*r;let a=e.boardHit,o=a?.team===t?e.elapsed-a.time:1,s=o>=0&&o<.38&&!dt.matches?Math.sin(o*47)*Math.exp(-o*13):0;y.boards[t].position.x=r*(bi+s*.026),y.boards[t].rotation.y=(t===0?0:Math.PI)+s*.024*(a?.z||0),y.boards[t].rotation.z=-r*s*.017}let w=e.glassRun?.spot||e.shotLab?.spot||(e.matchShot?.status===`live`?e.matchShot.spot:null),T=e.bankTarget,E=e.boardHit;if(at.visible=!(!w||e.contest||e.shotLab?.retry),lt.visible=!!(w&&e.shotLab?.retry),w){let e=lt.visible?lt:at;e.position.set(w.x,.028,w.z),e.rotation.y=-Math.atan2(-w.z,12.4-w.x)}ot.visible=!!(T&&(w||e.charging&&e.shotAim===`bank`)),ot.visible&&ot.position.set(T.team===0?12.83:-12.83,T.y,T.z);let D=E?e.elapsed-E.time:1;if(ut.visible=D>=0&&D<.34,ut.visible){let e=D/.34;ut.position.set(E.team===0?12.82:-12.82,E.y,E.z),ut.scale.setScalar(dt.matches?1:.72+e*.9),ut.material.opacity=1-e}rt(e.course);let O=ge(e.contest);ue.material=e.contest?.moneyBall?me:fe,y.updateClock(e);let M=!!(dt.matches||e.reducedMotion),N=s(e.floorHit,e.elapsed);ft.visible=N>=0,ft.visible&&(ft.position.set(e.floorHit.x,.025,e.floorHit.z),ft.scale.setScalar(M?1:1+N*.9),ft.material.opacity=.75*(1-N));let te=Vt(e,e.elapsed,vn.fullEffects,M);pt.visible=!!te,te&&(pt.position.set(te.rimX,te.drop,0),pt.scale.setScalar(te.radius/.2),pt.material.opacity=te.opacity);let P=Rr(e,e.elapsed,vn.fullEffects,M);mt.visible=!!P,P&&(mt.position.set(P.x,.022,P.z),mt.scale.setScalar(P.radius/.22),mt.material.opacity=P.opacity);let se=Gr(e,e.elapsed,vn.fullEffects,M);ht.visible=!!se,se&&(ht.position.set(se.x,se.y,se.z),ht.quaternion.copy(X.quaternion),ht.scale.setScalar(se.spread/.08),ht.material.opacity=se.opacity);let ce=Gn(e.floorHit,e.elapsed,u.y-qt),le=Math.max(qt*(1-ce),u.y-qt*ce);ke.identity().setPosition(u.x,le,u.z),z.matrix.copy(ke),z.matrixWorldNeedsUpdate=!0,Oe.scale.set(1+ce*.5,1-ce,1+ce*.5),be.update(e,a),be.step&&ue.rotateOnWorldAxis(ye.copy(be.axis),be.step),ve.update(e,dt.matches),Te.visible=ve.count>0,Te.visible&&(xe.setDrawRange(0,ve.count),Ce.needsUpdate=!0,Te.material.opacity=ve.opacity);let de=Math.max(0,u.y-qt);Me.position.set(u.x+.085*de,.018,u.z-.07*de);let pe=.41+Math.min(5,de)*.14;Me.scale.set(pe,pe*.76,1),Me.material.opacity=.96/(1+de*.38),V.instanceMatrix.needsUpdate=!0;let R=l[e.controlled]||l[0],_e=k[R.id];Ie.position.set(R.x+(_e.sepX||0),.025,R.z+(_e.sepZ||0)),Ie.rotation.y=k[R.id].heading+Math.PI;let Se=xr(e,it),we=e.reboundTarget;Ze.visible=!!(we&&e.putbackPlayer>=0),Ze.visible&&(Ze.position.set(we.x,.034,we.z),Ze.rotation.y=Math.atan2(we.z,12.4-we.x)),Xe.visible=!(!we||Ze.visible),Xe.visible&&(Xe.position.set(e.reboundTarget.x,.032,e.reboundTarget.z),e.reboundSweetSpot?(Xe.material.color.set(`#5bffb0`),Xe.scale.setScalar(M?1.12:1.1+.09*Math.sin(tn*22))):(Xe.material.color.set(`#ffffff`),Xe.scale.setScalar(1)));for(let e=0;e<tt.length;e++){let t=tt[e];t.visible=Se&&it.rolling===!!e,t.visible&&(t.position.set(it.x,.03,it.z),t.rotation.y=-it.angle)}$e.visible=en(e,et),$e.visible&&($e.position.set(et.x,.034,et.z),$e.rotation.y=-et.angle,$e.scale.set(et.length,.9,1)),We.visible=!e.shotLab&&fn(e,xt),We.visible&&(We.position.set(xt.x,.027,xt.z),We.rotation.y=-xt.angle,We.material.color.set(e.alleyOopReady?`#ffd966`:e.openKickout&&e.passTarget===e.openKickout.player?`#74ffbe`:`#ffffff`));let De=e.hotPlayer>=0?l[e.hotPlayer]:null;if(Pe.visible=!!(vn.fullEffects&&De&&k[De.id]?.root.visible),Pe.visible){let e=k[De.id];Pe.position.set(De.x+(e.sepX||0),.023,De.z+(e.sepZ||0));let t=M?1:1+.08*Math.sin(tn*9.5);Pe.scale.setScalar(t),Pe.material.opacity=M?.55:.48+.24*Math.sin(tn*9.5)}let B=e.alleyOopReady?e.alleyOopSpot:null,U=!B&&e.openKickout?l[e.openKickout.player]:null;if(Fe.visible=!!(vn.fullEffects&&(B||U&&k[U.id]?.root.visible)),Fe.visible){if(B)Fe.position.set(B.x,.028,B.z),Fe.material.color.set(`#ffd966`),Fe.scale.setScalar(M?1.08:1.02+.12*Math.sin(tn*14)),Fe.material.opacity=M?.68:.55+.25*Math.sin(tn*14);else{let e=k[U.id];Fe.position.set(U.x+(e.sepX||0),.026,U.z+(e.sepZ||0)),Fe.material.color.set(`#66f7b5`),Fe.scale.setScalar(M?1.02:.96+.08*Math.sin(tn*10)),Fe.material.opacity=M?.56:.44+.2*Math.sin(tn*10)}}Nt.visible=R.guarding;let Le=vr(e,e.elapsed,vn.fullEffects,M),Re=!!(Le&&R.id===Le.player);Ie.scale.setScalar(Re?Le.scale:1),ze.material.color.set(Re?`#a8ffd0`:R.hot?`#ffcf59`:R.guarding?`#ffdb84`:`#84ffe4`);let W=Bn(e);Ve.visible=_t(e,W),Ve.visible&&Ve.position.set(0,.26,0).applyMatrix4(k[R.id].head.matrixWorld);let Be=he(e);Je.visible=!!Be,Be&&Je.position.set(Be.x,.031,Be.z);let G=e.possession===1&&!e.matchShot?-1:1,Ue=l[e.owner],Ge=Ue?Ue.x+.16*Ue.vx:u.x,qe=Ue?Ue.z+.12*Ue.vz:u.z,K=$((Ge*G-1)/5.6,0,1),nt=e.mode===`break`,st=nt?.7+.3*K:K,ct=e.course&&n[Math.min(e.course.cleared,n.length-1)],J=d||e.stealDrill?l:e.shotLab||e.course||e.dunkContest?[R]:e.matchShot?[l[e.matchShot.turn===`user`?0:1]]:l.filter(t=>t.team===e.possession),gt=u.x,vt=u.x,bt=u.z,wt=u.z;for(let e of J)gt=Math.min(gt,e.x),vt=Math.max(vt,e.x),bt=Math.min(bt,e.z),wt=Math.max(wt,e.z);let Et=G*12.4;(nt||K>.45)&&(gt=Math.min(gt,Et),vt=Math.max(vt,Et));let Dt=ct?Ge*.67+ct.x*.33:e.shotLab?(R.x+Et)/2:$(q.lerp(.57*Ge+.21*R.x+2.6*G,(gt+vt)*.47+Ge*.06-.58*G,st),-10.3,10.3),Bt=ct?qe*.5+ct.z*.25:e.shotLab?R.z*.4:$((bt+wt)*.34+qe*.2,-2.1,2.1),Ht=ct?8.2:d?$(7.85+(vt-gt)*.14,8,11.5):e.shotLab?$(6.25+Math.hypot(R.x-Et,R.z)*.3,6.75,9.25):$(Math.max(10.65,(vt-gt)*.72,(wt-bt)*1.04)+2.4*(1-K),10.65,13.4),Yt=mn?1-Math.exp(-3.6*a):1;nn+=(Dt-nn)*Yt,cn+=(Bt-cn)*Yt,dn+=(Ht-dn)*Yt,pn+=(G-pn)*(mn?1-Math.exp(-1.75*a):1),mn=!0;let $t=e.mode===`glass`,an=$t||e.mode===`rush`,on=m?.harbor?4.36:d?4.7:e.shotLab?5.32:m?l.length>6?6.2:5.25:an?5.4:l.length>6?6.95:5.85;if(Z.set(nn-pn*($t?7.5:e.shotLab?4.15:3.8),Math.min(5.55,on+(dn-10.65)*.22),cn+dn*($t?.82:1)),It.set(nn,e.shotLab?1.72:d?1.45:m?1.33:an?1.22:.92,cn-.25),On(e.mode)&&e.courtCamera!==`wide`){let e=dn*.74;Z.set(nn-pn*4.25,Math.min(5.3,3.46+(dn-10.65)*.22),cn+e),It.set(nn,1.18,cn-.17)}else if(e.stealDrill){let e=(l[0].x+l[1].x)*.5,t=(l[0].z+l[1].z)*.5;Z.set(e-1.35,2.82,t+5.65),It.set(e,1.04,t)}else if(e.dunkContest||e.protector||e.matchShot){let t=J[0]===void 0||e.protector?l[1]:J[0],n=gn.on?gn.x+(t.x-gn.x)*(1-Math.exp(-7*a)):t.x,r=gn.on?gn.z+(t.z-gn.z)*(1-Math.exp(-5*a)):t.z;gn.on=!0,gn.x=n,gn.z=r;let i=Et-n,o=Math.hypot(i,r),s=e.matchShot?.62:.5,c=Zt>Xt?4.4+.3*o:2.3+.1*o,u=Zt>Xt?3+.1*o:4.7+.32*o;if(Z.set(n+i*s-G*c,2.2+.075*o,r*.4+u),It.set(n+i*s,1.86,r*.4),Zt>Xt&&e.matchShot){let e=i/Math.max(.1,o),t=-r/Math.max(.1,o);Z.set(n-e*5.6-t*2.3*G,3,r-t*5.6+Math.abs(e)*2.3),It.set(n+e*o*.42,1.95,r+t*o*.42)}}else if(e.contest){let e=Et-R.x,t=-R.z,n=Math.max(.1,Math.hypot(e,t)),r=e/n,i=t/n,a=q.smoothstep(R.z,1.05,3.95),o=q.degToRad(106+148*a),s=4.62*Math.cos(o),c=4.62*Math.sin(o);Z.set(R.x+s*r-c*i,3.12,R.z+s*i+c*r);let l=Zt>Xt?R.z<-6?.19:.33:.38;It.set(R.x+l*e,Zt>Xt?1.55:1.83,R.z+l*t)}else if(e.mode===`one-and-one`){let t=e.shotLab.spot;Z.set(t.x-5.3,2.65,t.z+5.1),It.set(t.x+(Et-t.x)*.42,1.78,t.z)}else if(e.shotLab){let t=e.shotLab.spot,n=Et-t.x,r=-t.z,i=Math.max(.1,Math.hypot(n,r)),a=3.05+.37*i;Z.set(t.x+.06*n-a*r/i,3.28+.09*i,t.z+.06*r+a*n/i),It.set(t.x+.43*n,1.94,t.z+.43*r)}let ln=Pr(Xt,Zt),un=!!(e.dunkContest||e.protector||e.matchShot);un||(gn.on=!1);let _n=e.charging||e.ballMode===`shot`,wn=ln&&(l.length>=4||!!ct)&&!d&&!un&&!e.stealDrill&&!e.shotLab&&!e.contest,Tn=wn&&!ct&&_n&&e.possession===0;Gt.length=0,wn&&!Tn&&(Gt.push(R),Gt.push(ct||Ue||u),_n&&K>.4&&Gt.push(Kt.set(Et,0,0)));let En=!1;if(ln){let t=un||e.contest?0:$((Ge-It.x)*.55,-4,4);if(re+=(t-re)*(1-Math.exp(-3.2*a)),It.x+=re,Z.x+=re,wn){let e=Ue||R;if(Gt.length){let t=1/0,n=-1/0,r=1/0,i=-1/0;for(let e of Gt)t=Math.min(t,e.x),n=Math.max(n,e.x),r=Math.min(r,e.z),i=Math.max(i,e.z);let a=$((Math.hypot(n-t,i-r)-10)/6,0,1)*.8,o=Gt[1];e=Jt.set((t+n)*.5+(o.x-(t+n)*.5)*a,0,(r+i)*.5+(o.z-(r+i)*.5)*a)}let t=1-Math.exp(-(Tn?12:3.2)*a);F+=(e.x-It.x-F)*t,ae+=(e.z-It.z-ae)*t,It.x+=F,Z.x+=F,It.z+=ae,Z.z+=ae}zt.copy(Z).sub(It);let n=Math.hypot(zt.x,zt.z),r=Math.atan2(-zt.x*G,zt.z),i=r;if(Tn){let e=n*xn.distance,t=zt.y*xn.distance*xn.height,a=Math.tan(q.degToRad(X.fov*.5)),o=Math.hypot(Et-It.x,It.z),s=Math.atan2(-It.z,(Et-It.x)*G),c=Ft(o,Math.hypot(e,t),Math.atan2(t,e),.8*a*X.aspect*.9,r-s);i=Math.min(ri,s+c)}else Gt.length&&(i=li(Gt,It.x,It.z,G,.8*Math.tan(q.degToRad(X.fov*.5))*X.aspect,r));if(ie+=(i-r-ie)*(1-Math.exp(-(Tn?12:2.2)*a)),En=Tn&&ie<i-r-.02,ie>1e-4){let e=r+ie;zt.x=-G*n*Math.sin(e),zt.z=n*Math.cos(e)}zt.x*=xn.distance,zt.z*=xn.distance,zt.y*=xn.distance*xn.height,Z.copy(It).add(zt)}X.position.copy(Z),X.lookAt(It);let Dn=Wt+Fn(e,e.elapsed,vn.fullEffects,M);Math.abs(X.fov-Dn)>.002&&(X.fov=Dn,X.updateProjectionMatrix()),X.updateMatrixWorld();let Mn=Math.tan(q.degToRad(X.fov*.5)),Pn=Mn*X.aspect,Ln=0;function Rn(e,t,n,r=1/0){Rt.set(e,t,n).applyMatrix4(X.matrixWorldInverse);let i=Math.max(Math.abs(Rt.x)/((ln?.8:.91)*Pn)+Rt.z,Math.abs(Rt.y)/(.89*Mn)+Rt.z);Ln=Math.max(Ln,Math.min(i,r))}for(let t of ln?Qm(e,R,Ue):J)Rn(t.x,0,t.z),Rn(t.x,1.95+(t.jump||0),t.z);if(Rn(R.x,0,R.z+.7),Rn(R.x,0,R.z-.7),Ve.visible&&Rn(Ve.position.x,Ve.position.y+.2,Ve.position.z),O&&(Rn(O.x,.18,O.z-1),Rn(O.x,1.1,O.z+1)),Rn(u.x,u.y,u.z),ln){let t=eh(e,R,Ue);if(t){let e=Ln+$m;Rn(t.x,0,t.z,e),Rn(t.x,1.95+(t.jump||0),t.z,e)}}ct?(Rn(ct.x-sn,0,ct.z-sn),Rn(ct.x+sn,0,ct.z+sn)):(!ln||_n||un)&&!e.stealDrill&&(un||nt||K>.4||Tn)&&Rn(Et,un||e.shotLab&&!e.contest?4.05:4.66,0);let zn=Tn?Math.min(Ln,Ut+36*a,En?5:1/0):Ln,Vn=Z.distanceTo(It),Hn=ln&&!un?Math.max(0,(wn?16:e.contest?rn+3.5:rn)-Vn):1/0,Un=Math.min(Math.max(zn,Ut*Math.exp(-2.8*a)),Hn);Ut=wn&&!Tn&&Un>Ut?Math.min(Un,Ut+Math.max(.06,(Un-Ut)*(1-Math.exp(-7*a)))):Un,X.position.addScaledVector(zt.copy(Z).sub(It).normalize(),Ut);let Wn=ln?Qn.portrait:Qn.landscape;!un&&(X.position.y>Wn||X.position.z<-8.3)&&(X.position.y=Math.min(Wn,X.position.y),X.position.z=Math.max(Qt,X.position.z),X.lookAt(It),X.updateMatrixWorld());let Kn=fr(e,e.elapsed,vn.fullEffects,M);(Kn.x||Kn.y)&&(X.position.x+=Kn.x,X.position.y+=Kn.y,X.updateMatrixWorld()),yn.apply(X,e,Rt,Pn,Mn,Xt,Zt,a,On(e.mode)&&e.courtCamera!==`wide`),X.updateMatrixWorld(),Ne.update(e,X,a,vn.fullEffects,M);let qn=Number.isFinite(e.time)?$((e.elapsed||0)/135,0,.72):0;if(qc.value=vn.fullEffects?$(qn+(e.hotPlayer>=0?.28:0),0,1):0,Rt.set(u.x,le,u.z).applyMatrix4(X.matrixWorldInverse),hn(Ae.elements,u.x,le,u.z,Rt,X.projectionMatrix.elements,X.matrixWorld.elements,Xt,Zt),je=!0,Ve.visible){let e=2*Math.abs(Rt.copy(Ve.position).sub(X.position).dot(zt))*Mn/Zt,t=Ct(1.8*R.stature/e)*e;Ve.scale.set(t,t*2/3,1);let n=ar(Rt.copy(Ve.position).applyMatrix4(X.matrixWorldInverse),Pn,Mn,ln);Ve.material.rotation=n?n.turn:0,n?(Ve.center.set(.5,.5),Ve.scale.multiplyScalar(1.3),Ve.position.set(n.x,n.y,n.z).applyMatrix4(X.matrixWorld)):Ve.center.set(.5,-.22)}if(Qe.visible=!!e.stealCue,Qe.visible){Qe.position.set(u.x,u.y,u.z),Qe.quaternion.copy(X.quaternion);let e=Math.abs(Rt.copy(Qe.position).sub(X.position).dot(zt));Qe.scale.setScalar(Math.max(1,e*Mn*2*21/(Zt*.52)))}let Jn=e.charging&&(Math.abs(e.shotAimX||0)>.025||Math.abs(e.shotAimDrift||0)>.012)?e.shotAimTarget:null;if(Ye.visible=!!Jn,Jn){Ye.position.set(Jn.x,Jn.y,Jn.z),Ye.quaternion.copy(X.quaternion);let e=Rt.copy(Ye.position).sub(X.position).dot(zt);Ye.scale.setScalar(Math.max(.075,Math.abs(e)*Mn*2*14/Zt))}if(Y.visible=!!W,W){let t=$(W.power??e.shotPower,0,1),n=t>=W.min&&t<=W.max;Y.quaternion.copy(X.quaternion);let r=X.matrixWorld.elements,i=(Et-R.x)*r[0]-R.z*r[2]<-.15?1:-1;if(Y.scale.x=i,Mt.set(.56*i,.04,0).applyQuaternion(X.quaternion),Y.position.set(R.x,1.38+(R.jump||0),R.z).add(Mt),ln){Rt.copy(Y.position).applyMatrix4(X.matrixWorldInverse);let e=Math.abs(Rt.x)+.7+.04*Rt.z*Pn+Rt.z*Pn*.92;e>0&&Y.position.add(Mt.set(-Math.sign(Rt.x)*e,0,0).applyQuaternion(X.quaternion))}let a=Math.max(1,Math.round(t*96)),o=!!(R.hot||W===e.lastRelease&&W.hot),s=!!(!o&&(e.charging?e.quickCatch:W===e.lastRelease&&W.quickCatch)),c=!!(e.charging?e.fadeawayShot:W===e.lastRelease&&W.fadeaway);kt.geometry.setDrawRange(0,a*6),kt.material.color.set(n?o?`#ffe680`:s?`#74ffe8`:`#6bffc3`:t>W.max?`#ff9d66`:o?`#ffb84d`:`#ffd98e`);let l=Math.floor(W.min*96),u=Math.ceil(W.max*96);At.geometry.setDrawRange(l*6,(u-l)*6),At.material.color.set(o?n?`#fff2a6`:`#ffae33`:s?n?`#b0fff3`:`#3de8c4`:n?`#9effd8`:`#45eba9`),Ot.material.color.set(o?`#ffd26b`:c?`#ffd48f`:s?`#8cf7e2`:`#d8efe9`),Ot.material.opacity=n?.68:o||s||c?.5:.34,jt.rotation.z=ee(t),jt.material.color.set(Ke(t,W))}if(y.update(tn,yt(e),!vn.fullEffects,St,e,dt.matches,u,X.position),e.cutFade&&e.cutFade.duration>0){let t=Math.max(0,Math.min(1,1-e.cutFade.elapsed/e.cutFade.duration));Pt.material.opacity=t*(dt.matches?.45:.82),Pt.visible=Pt.material.opacity>.01}else Pt.visible=!1;r.render(i,X)}function Tn(){Ne.dispose(),qc.value=0;let e=new Set,t=new Set,n=new Set;i.traverse(r=>{if(r.geometry&&e.add(r.geometry),r.material){let e=Array.isArray(r.material)?r.material:[r.material];for(let r of e)t.add(r),r.map&&n.add(r.map)}r.isInstancedMesh&&r.dispose()});for(let e of n)e.dispose();for(let e of t)e.dispose();for(let t of e)t.dispose();T.dispose(),yn.dispose(),y.dispose(),r.dispose()}function En(e){let t=jn(e);return t===A||(A=t,j=Dn(e)),j}async function Dn(e){if(!e?.players?.length||!e.ball)return;(Xt<=1||Zt<=1)&&Sn();let t=te={configure:0,compile:0,frame:0,parallel:r.extensions.has(`KHR_parallel_shader_compile`)},n=performance.now();Cn(e),await Promise.race([y.ready(),new Promise(e=>setTimeout(e,1500))]),e.course&&rt(e.course),X.position.set(0,7.5,15),X.lookAt(0,1,0),X.updateMatrixWorld(),t.configure=performance.now()-n,n=performance.now(),t.parallel?await An(()=>Promise.all(kn().map(e=>r.compileAsync(e,X,i)))):An(()=>{for(let e of kn())r.compile(e,X,i)}),t.compile=performance.now()-n,n=performance.now(),An(()=>{r.shadowMap.needsUpdate=!0,r.render(i,X)}),t.frame=performance.now()-n}function kn(){return i.children.filter(e=>e.visible)}function An(e){let t=[];for(let e of Mn())e.visible||(e.visible=!0,t.push(e));let n=()=>{for(let e of t)e.visible=!1},r;try{r=e()}catch(e){throw n(),e}return r&&typeof r.then==`function`?r.finally(n):(n(),r)}function Mn(){return[Y,Te,ut,Ze,Xe,Qe,$e,...tt,at,ot,ft,pt,mt,ht,Ne.mesh,Pe,Fe,We,Je,Ye,Nt,Ve,_e,...nt.flat()]}let Nn=null;function In(){Nn!==vn.fullEffects&&(Nn=vn.fullEffects,ru(r,p,Nn,m),y.setDepth(Nn))}function Ln(e){vn.pin=e?{scale:e.scale,fullEffects:e.fullEffects,sharp:e.sharp??e.fullEffects}:null,e&&(vn.scale=e.scale,vn.fullEffects=e.fullEffects,vn.sharp=vn.pin.sharp),bn(),In()}function Rn(){return{rigs:k,renderer:r,scene:i,camera:X,quality:vn,pinQuality:Ln,environmentMs:M,prepare:te,get shadowTexel(){return _}}}Sn();function zn(){T.dispose(),O=null,A=null,Nn=null,r.shadowMap.needsUpdate=!0,Xt=Zt=$t=0,Sn(!0),yn.remeasure?.(!0)}return{render:wn,resize:Sn,restore:zn,dispose:Tn,prepare:En,debugHandles:Rn}}function ih(e,t,n){let r=new nc({canvas:e,antialias:!0,alpha:!0,powerPreference:`low-power`});r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.setClearColor(0,0);let i=new Ht,a=new Zr(-1,1,1,-1,.1,12),o=rp(!0),s=ap(i,o,!0),c=_p(0,n,s,i,o.jersey,!0),l=new K;l.add(c.root),i.add(l);let[u,d]=t.roster[n],f=`full`,p=0,m=!1,h=!1,g=0,_=0,v=()=>{h&&te(p)};c.dress({name:u,number:d},t,v);let y=n%2?1:-1;c.torso.rotation.set(.095,y*.115,-y*.026),c.head.rotation.set(-.085,-y*.1,y*.026);let b=new Wr,x=new U(0,1,0);for(let{hip:e,knee:t,shoe:n,side:r}of c.legs)e.rotation.set(-.192-.103*r*y,0,r*.165),t.rotation.x=.384,n.quaternion.multiplyQuaternions(e.quaternion,t.quaternion).invert().multiply(b.setFromAxisAngle(x,r*.108));c.root.updateMatrixWorld(!0);let S=new U,C=o.outsole.getAttribute(`position`),w=1/0;for(let{shoe:e}of c.legs)for(let t=0;t<C.count;t++)S.fromBufferAttribute(C,t).applyMatrix4(e.matrixWorld),w=Math.min(w,S.y);c.root.position.y-=w;let T=Fc(!1,v),E=new J(new $n(qt,28,18),T);l.add(E),c.torso.localToWorld(E.position.set(y*.084,.193,.303)),E.rotation.set(.32,.45,.15),jm(c,E.position,0,0,`cradle`,kp,null);for(let e of c.arms)Tm(e);c.root.updateMatrixWorld(!0),xm(c,E.position),fm(c,E.position),s.finish(v),s.selectVisible();let D=new gi(`#e7f1ff`,`#b8957b`,1.02),O=new on(`#fff2df`,2.75);O.position.set(-3.3,3.8,4.8);let k=new on(`#bcdeff`,2.58);k.position.set(3,2.5,-2.9),i.add(D,O,k);let A=Xf(64,64,(e,t,n)=>{let r=e.createRadialGradient(t/2,n/2,3,t/2,n/2,t/2);r.addColorStop(0,`rgba(3,9,17,.76)`),r.addColorStop(.52,`rgba(3,9,17,.45)`),r.addColorStop(1,`rgba(3,9,17,0)`),e.fillStyle=r,e.fillRect(0,0,t,n)}),ee=new J(new Pn(1.45,1),new P({map:A,transparent:!0,depthWrite:!1}));ee.rotation.x=-Math.PI/2,i.add(ee);let j=c.root.scale.y*1.85,M=j*.5,N=new U;function te(t){if(m)return;p=t;let n=e.clientWidth||1,o=e.clientHeight||1;(n!==g||o!==_)&&(g=n,_=o,r.setSize(n,o,!1)),l.rotation.y=p,l.updateMatrixWorld(!0),s.update();let u=f===`face`;u?(N.setFromMatrixPosition(c.head.matrixWorld),N.y-=.075):N.set(0,M,0),a.position.set(N.x,N.y+(u?.045:.25),N.z+4.7),a.lookAt(N);let d=u?Math.max(.26,.3*o/n):j*Math.max(.55,.38*o/n);a.left=-d*n/o,a.right=-a.left,a.top=d,a.bottom=-d,a.updateProjectionMatrix(),r.render(i,a)}let ne=new ResizeObserver(()=>te(p));return h=!0,ne.observe(e),te(0),{turn:te,setFraming(e){f=e,te(p)},dispose(){if(m)return;m=!0,ne.disconnect();let e=new Set;i.traverse(t=>{t.material&&e.add(t.material),t.isInstancedMesh&&t.dispose()});for(let t of e)t.map?.dispose(),t.dispose();for(let e of Object.values(o))e.dispose();ee.geometry.dispose(),E.geometry.dispose(),r.dispose(),r.forceContextLoss()}}}export{ih as createPlayerPortrait,rh as createScene};