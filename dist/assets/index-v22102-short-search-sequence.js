var e=Object.defineProperty,t=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},n=(t,n)=>{let r={};for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n||e(r,Symbol.toStringTag,{value:`Module`}),r};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function r(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var i={},a=[],o=()=>{},s=()=>!1,c=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),l=e=>e.startsWith(`onUpdate:`),u=Object.assign,d=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},f=Object.prototype.hasOwnProperty,p=(e,t)=>f.call(e,t),m=Array.isArray,h=e=>w(e)===`[object Map]`,g=e=>w(e)===`[object Set]`,_=e=>w(e)===`[object Date]`,v=e=>typeof e==`function`,y=e=>typeof e==`string`,b=e=>typeof e==`symbol`,x=e=>typeof e==`object`&&!!e,S=e=>(x(e)||v(e))&&v(e.then)&&v(e.catch),C=Object.prototype.toString,w=e=>C.call(e),T=e=>w(e).slice(8,-1),E=e=>w(e)===`[object Object]`,D=e=>y(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,O=r(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),k=e=>{let t=Object.create(null);return(n=>t[n]||(t[n]=e(n)))},A=/-\w/g,j=k(e=>e.replace(A,e=>e.slice(1).toUpperCase())),ee=/\B([A-Z])/g,M=k(e=>e.replace(ee,`-$1`).toLowerCase()),N=k(e=>e.charAt(0).toUpperCase()+e.slice(1)),P=k(e=>e?`on${N(e)}`:``),F=(e,t)=>!Object.is(e,t),te=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},ne=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},I=e=>{let t=parseFloat(e);return isNaN(t)?e:t},re=e=>{let t=y(e)?Number(e):NaN;return isNaN(t)?e:t},ie,ae=()=>ie||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function oe(e){if(m(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=y(r)?le(r):oe(r);if(i)for(let e in i)t[e]=i[e]}return t}if(y(e)||x(e))return e}var L=/;(?![^(]*\))/g,se=/:([^]+)/,ce=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function le(e){let t={};return e.replace(ce,e=>e.startsWith(`/*`)?``:e).split(L).forEach(e=>{if(e){let n=e.split(se);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function R(e){let t=``;if(y(e))t=e;else if(m(e))for(let n=0;n<e.length;n++){let r=R(e[n]);r&&(t+=r+` `)}else if(x(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var ue=r(`itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`);function de(e){return!!e||e===``}function fe(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=ge(e[i],t[i],n);return r}function pe(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&ge(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}function me(e,t,n){let r=h(e),i=h(t);if(r||i||(r=g(e),i=g(t),r||i))return r&&i?pe(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=e.hasOwnProperty(r),a=t.hasOwnProperty(r);if(i&&!a||!i&&a||!ge(e[r],t[r],n))return!1}return String(e)===String(t)}function he(e,t,n,r){n||=[new Map,new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function ge(e,t,n){if(e===t)return!0;let r=_(e),i=_(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=b(e),i=b(t),r||i?e===t:(r=m(e),i=m(t),r||i?r&&i?he(e,t,n,fe):!1:(r=x(e),i=x(t),r||i?!r||!i?!1:he(e,t,n,me):String(e)===String(t))))}function _e(e,t){return e.findIndex(e=>ge(e,t))}var ve=e=>!!(e&&e.__v_isRef===!0),z=e=>y(e)?e:e==null?``:m(e)||x(e)&&(e.toString===C||!v(e.toString))?ve(e)?z(e.value):JSON.stringify(e,ye,2):String(e),ye=(e,t)=>ve(t)?ye(e,t.value):h(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[be(t,r)+` =>`]=n,e),{})}:g(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>be(e))}:b(t)?be(t):x(t)&&!m(t)&&!E(t)?String(t):t,be=(e,t=``)=>b(e)?`Symbol(${e.description??t})`:e,xe,Se=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&xe&&(xe.active?(this.parent=xe,this.index=(xe.scopes||(xe.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=xe;try{return xe=this,e()}finally{xe=t}}}on(){++this._on===1&&(this.prevScope=xe,xe=this)}off(){if(this._on>0&&--this._on===0){if(xe===this)xe=this.prevScope;else{let e=xe;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function Ce(){return xe}function we(e,t=!1){xe&&xe.cleanups.push(e)}var B,Te=new WeakSet,Ee=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,xe&&(xe.active?xe.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Te.has(this)&&(Te.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Ae(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Ue(this),Ne(this);let e=B,t=ze;B=this,ze=!0;try{return this.fn()}finally{Pe(this),B=e,ze=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)Le(e);this.deps=this.depsTail=void 0,Ue(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Te.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Fe(this)&&this.run()}get dirty(){return Fe(this)}},De=0,Oe,ke;function Ae(e,t=!1){e.flags|=8,t?(e.next=ke,ke=e):(e.next=Oe,Oe=e)}function je(){De++}function Me(){if(--De>0)return;if(ke){let e=ke;for(ke=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Oe;){let t=Oe;for(Oe=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function Ne(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Pe(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),Le(r),Re(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function Fe(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Ie(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function Ie(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===We)||(e.globalVersion=We,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!Fe(e))))return;e.flags|=2;let t=e.dep,n=B,r=ze;B=e,ze=!0;try{Ne(e);let n=e.fn(e._value);(t.version===0||F(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{B=n,ze=r,Pe(e),e.flags&=-3}}function Le(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)Le(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function Re(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var ze=!0,Be=[];function Ve(){Be.push(ze),ze=!1}function He(){let e=Be.pop();ze=e===void 0||e}function Ue(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=B;B=void 0;try{t()}finally{B=e}}}var We=0,Ge=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},Ke=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!B||!ze||B===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==B)t=this.activeLink=new Ge(B,this),B.deps?(t.prevDep=B.depsTail,B.depsTail.nextDep=t,B.depsTail=t):B.deps=B.depsTail=t,qe(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=B.depsTail,t.nextDep=void 0,B.depsTail.nextDep=t,B.depsTail=t,B.deps===t&&(B.deps=e)}return t}trigger(e){this.version++,We++,this.notify(e)}notify(e){je();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Me()}}};function qe(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)qe(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var Je=new WeakMap,Ye=Symbol(``),Xe=Symbol(``),Ze=Symbol(``);function Qe(e,t,n){if(ze&&B){let t=Je.get(e);t||Je.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new Ke),r.map=t,r.key=n),r.track()}}function $e(e,t,n,r,i,a){let o=Je.get(e);if(!o){We++;return}let s=e=>{e&&e.trigger()};if(je(),t===`clear`)o.forEach(s);else{let i=m(e),a=i&&D(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===Ze||!b(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(Ze)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(Ye)),h(e)&&s(o.get(Xe)));break;case`delete`:i||(s(o.get(Ye)),h(e)&&s(o.get(Xe)));break;case`set`:h(e)&&s(o.get(Ye))}}Me()}function et(e){let t=Ht(e);return t===e||(Qe(t,`iterate`,Ze),Bt(e))?t:zt(e)?Rt(e)?t.map(e=>Gt(Wt(e))):t.map(Gt):t.map(Wt)}function tt(e){return Qe(e=Ht(e),`iterate`,Ze),e}function nt(e,t){return zt(e)?Gt(Rt(e)?Wt(t):t):Wt(t)}var rt={__proto__:null,[Symbol.iterator](){return it(this,Symbol.iterator,e=>nt(this,e))},concat(...e){return et(this).concat(...e.map(e=>m(e)?et(e):e))},entries(){return it(this,`entries`,e=>(e[1]=nt(this,e[1]),e))},every(e,t){return st(this,`every`,e,t,void 0,arguments)},filter(e,t){return st(this,`filter`,e,t,e=>e.map(e=>nt(this,e)),arguments)},find(e,t){return st(this,`find`,e,t,e=>nt(this,e),arguments)},findIndex(e,t){return st(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return st(this,`findLast`,e,t,e=>nt(this,e),arguments)},findLastIndex(e,t){return st(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return st(this,`forEach`,e,t,void 0,arguments)},includes(...e){return lt(this,`includes`,e)},indexOf(...e){return lt(this,`indexOf`,e)},join(e){return et(this).join(e)},lastIndexOf(...e){return lt(this,`lastIndexOf`,e)},map(e,t){return st(this,`map`,e,t,void 0,arguments)},pop(){return ut(this,`pop`)},push(...e){return ut(this,`push`,e)},reduce(e,...t){return ct(this,`reduce`,e,t)},reduceRight(e,...t){return ct(this,`reduceRight`,e,t)},shift(){return ut(this,`shift`)},some(e,t){return st(this,`some`,e,t,void 0,arguments)},splice(...e){return ut(this,`splice`,e)},toReversed(){return et(this).toReversed()},toSorted(e){return et(this).toSorted(e)},toSpliced(...e){return et(this).toSpliced(...e)},unshift(...e){return ut(this,`unshift`,e)},values(){return it(this,`values`,e=>nt(this,e))}};function it(e,t,n){let r=tt(e),i=r[t],a=i.call(r);if(r!==e&&!Bt(e)){if(a[Symbol.toStringTag]===`Array Iterator`){let e=Object.create(Object.getPrototypeOf(a));return e.next=()=>at(a.next(),n),i!==ot[t]&&Object.defineProperties(e,{return:{get(){let e=a.return;return typeof e==`function`?e.bind(a):e}},throw:{get(){let e=a.throw;return typeof e==`function`?e.bind(a):e}}}),e}a._next=a.next,a.next=()=>at(a._next(),n)}return a}function at(e,t){return e.done||(e.value=t(e.value)),e}var ot=Array.prototype;function st(e,t,n,r,i,a){let o=tt(e),s=o!==e&&!Bt(e),c=o[t];if(c!==ot[t]){let t=c.apply(e,a);return s?Wt(t):t}let l=n;o!==e&&(s?l=function(t,r){return n.call(this,nt(e,t),r,e)}:n.length>2&&(l=function(t,r){return n.call(this,t,r,e)}));let u=c.call(o,l,r);return s&&i?i(u):u}function ct(e,t,n,r){let i=tt(e),a=i!==e&&!Bt(e),o=n,s=!1;i!==e&&(a?(s=r.length===0,o=function(t,r,i){return s&&(s=!1,t=nt(e,t)),n.call(this,t,nt(e,r),i,e)}):n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)}));let c=i[t](o,...r);return s?nt(e,c):c}function lt(e,t,n){let r=Ht(e);Qe(r,`iterate`,Ze);let i=r[t](...n);return(i===-1||i===!1)&&Vt(n[0])?(n[0]=Ht(n[0]),r[t](...n)):i}function ut(e,t,n=[]){Ve(),je();let r=Ht(e)[t].apply(e,n);return Me(),He(),r}var dt=r(`__proto__,__v_isRef,__isVue`),ft=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(b));function pt(e){b(e)||(e=String(e));let t=Ht(this);return Qe(t,`has`,e),t.hasOwnProperty(e)}var mt=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?Mt:jt:i?At:kt).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=m(e);if(!r){let e;if(a&&(e=rt[t]))return e;if(t===`hasOwnProperty`)return pt}let o=Reflect.get(e,t,Kt(e)?e:n);if((b(t)?ft.has(t):dt(t))||(r||Qe(e,`get`,t),i))return o;if(Kt(o)){let e=a&&D(t)?o:o.value;return r&&x(e)?It(e):e}return x(o)?r?It(o):Pt(o):o}},ht=class extends mt{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=m(e)&&D(t);if(!this._isShallow){let e=zt(i);if(!Bt(n)&&!zt(n)&&(i=Ht(i),n=Ht(n)),!a&&Kt(i)&&!Kt(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:p(e,t),s=Reflect.set(e,t,n,Kt(e)?e:r);return e===Ht(r)&&s&&(o?F(n,i)&&$e(e,`set`,t,n,i):$e(e,`add`,t,n)),s}deleteProperty(e,t){let n=p(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&$e(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return b(t)&&ft.has(t)||Qe(e,`has`,t),n}ownKeys(e){return Qe(e,`iterate`,m(e)?`length`:Ye),Reflect.ownKeys(e)}},gt=class extends mt{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},_t=new ht,vt=new gt,yt=new ht(!0),bt=e=>e,xt=e=>Reflect.getPrototypeOf(e);function St(e,t,n){return function(...r){let i=this.__v_raw,a=Ht(i),o=h(a),s=e===`entries`||e===Symbol.iterator&&o,c=e===`keys`&&o,l=i[e](...r),d=n?bt:t?Gt:Wt;return!t&&Qe(a,`iterate`,c?Xe:Ye),u(Object.create(l),{next(){let{value:e,done:t}=l.next();return t?{value:e,done:t}:{value:s?[d(e[0]),d(e[1])]:d(e),done:t}}})}}function Ct(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function wt(e,t){let n={get(n){let r=this.__v_raw,i=Ht(r),a=Ht(n);e||(F(n,a)&&Qe(i,`get`,n),Qe(i,`get`,a));let{has:o}=xt(i),s=t?bt:e?Gt:Wt;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&Qe(Ht(t),`iterate`,Ye),t.size},has(t){let n=this.__v_raw,r=Ht(n),i=Ht(t);return e||(F(t,i)&&Qe(r,`has`,t),Qe(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=Ht(a),s=t?bt:e?Gt:Wt;return!e&&Qe(o,`iterate`,Ye),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return u(n,e?{add:Ct(`add`),set:Ct(`set`),delete:Ct(`delete`),clear:Ct(`clear`)}:{add(e){let n=Ht(this),r=xt(n),i=Ht(e),a=!t&&!Bt(e)&&!zt(e)?i:e;return r.has.call(n,a)||F(e,a)&&r.has.call(n,e)||F(i,a)&&r.has.call(n,i)||(n.add(a),$e(n,`add`,a,a)),this},set(e,n){t||Bt(n)||zt(n)||(n=Ht(n));let r=Ht(this),{has:i,get:a}=xt(r),o=i.call(r,e);o||=(e=Ht(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?F(n,s)&&$e(r,`set`,e,n,s):$e(r,`add`,e,n),this},delete(e){let t=Ht(this),{has:n,get:r}=xt(t),i=n.call(t,e);i||=(e=Ht(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&$e(t,`delete`,e,void 0,a),o},clear(){let e=Ht(this),t=e.size!==0,n=e.clear();return t&&$e(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=St(r,e,t)}),n}function Tt(e,t){let n=wt(e,t);return(r,i,a)=>i===`__v_isReactive`?!e:i===`__v_isReadonly`?e:i===`__v_isShallow`?t:i===`__v_raw`?r:Reflect.get(p(n,i)&&i in r?n:r,i,a)}var Et={get:Tt(!1,!1)},Dt={get:Tt(!1,!0)},Ot={get:Tt(!0,!1)},kt=new WeakMap,At=new WeakMap,jt=new WeakMap,Mt=new WeakMap;function Nt(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}function Pt(e){return zt(e)?e:Lt(e,!1,_t,Et,kt)}function Ft(e){return Lt(e,!1,yt,Dt,At)}function It(e){return Lt(e,!0,vt,Ot,jt)}function Lt(e,t,n,r,i){if(!x(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=Nt(T(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function Rt(e){return zt(e)?Rt(e.__v_raw):!!(e&&e.__v_isReactive)}function zt(e){return!!(e&&e.__v_isReadonly)}function Bt(e){return!!(e&&e.__v_isShallow)}function Vt(e){return e?!!e.__v_raw:!1}function Ht(e){let t=e&&e.__v_raw;return t?Ht(t):e}function Ut(e){return!p(e,`__v_skip`)&&Object.isExtensible(e)&&ne(e,`__v_skip`,!0),e}var Wt=e=>x(e)?Pt(e):e,Gt=e=>x(e)?It(e):e;function Kt(e){return e?e.__v_isRef===!0:!1}function V(e){return Jt(e,!1)}function qt(e){return Jt(e,!0)}function Jt(e,t){return Kt(e)?e:new Yt(e,t)}var Yt=class{constructor(e,t){this.dep=new Ke,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:Ht(e),this._value=t?e:Wt(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||Bt(e)||zt(e);e=n?e:Ht(e),F(e,t)&&(this._rawValue=e,this._value=n?e:Wt(e),this.dep.trigger())}};function H(e){return Kt(e)?e.value:e}var Xt={get:(e,t,n)=>t===`__v_raw`?e:H(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return Kt(i)&&!Kt(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function Zt(e){return Rt(e)?e:new Proxy(e,Xt)}var Qt=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new Ke(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=We-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&B!==this)return Ae(this,!0),!0}get value(){let e=this.dep.track();return Ie(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function $t(e,t,n=!1){let r,i;return v(e)?r=e:(r=e.get,i=e.set),new Qt(r,i,n)}var en={},tn=new WeakMap,nn=void 0;function rn(e,t=!1,n=nn){if(n){let t=tn.get(n);t||tn.set(n,t=[]),t.push(e)}}function an(e,t,n=i){let{immediate:r,deep:a,once:s,scheduler:c,augmentJob:l,call:u}=n,f=e=>a?e:Bt(e)||a===!1||a===0?on(e,1):on(e),p,h,g,_,y=!1,b=!1;if(Kt(e)?(h=()=>e.value,y=Bt(e)):Rt(e)?(h=()=>f(e),y=!0):m(e)?(b=!0,y=e.some(e=>Rt(e)||Bt(e)),h=()=>e.map(e=>{if(Kt(e))return e.value;if(Rt(e))return f(e);if(v(e))return u?u(e,2):e()})):h=v(e)?t?u?()=>u(e,2):e:()=>{if(g){Ve();try{g()}finally{He()}}let t=nn;nn=p;try{return u?u(e,3,[_]):e(_)}finally{nn=t}}:o,t&&a){let e=h,t=a===!0?1/0:a;h=()=>on(e(),t)}let x=Ce(),S=()=>{p.stop(),x&&x.active&&d(x.effects,p)};if(s&&t){let e=t;t=(...t)=>{try{return e(...t)}finally{S()}}}let C=b?Array(e.length).fill(en):en,w=e=>{if(p.flags&1&&(p.dirty||e)){if(t){let n=p.run();if(e||a||y||(b?n.some((e,t)=>F(e,C[t])):F(n,C))){let e=nn;Ve();try{g&&g(),nn=p;let e=[n,C===en?void 0:b&&C[0]===en?[]:C,_];C=n,u?u(t,3,e):t(...e)}finally{nn=e,He()}}}else p.run()}};return l&&l(w),p=new Ee(h),p.scheduler=c?()=>c(w,!1):w,_=e=>rn(e,!1,p),g=p.onStop=()=>{let e=tn.get(p);if(e){if(u)u(e,4);else for(let t of e)t();tn.delete(p)}},t?r?w(!0):C=p.run():c?c(w.bind(null,!0),!0):p.run(),S.pause=p.pause.bind(p),S.resume=p.resume.bind(p),S.stop=S,S}function on(e,t=1/0,n){if(t<=0||!x(e)||e.__v_skip||(n||=new Map,(n.get(e)||0)>=t))return e;if(n.set(e,t),t--,Kt(e))on(e.value,t,n);else if(m(e))for(let r=0;r<e.length;r++)on(e[r],t,n);else if(g(e)||h(e))e.forEach(e=>{on(e,t,n)});else if(E(e)){for(let r in e)on(e[r],t,n);for(let r of Object.getOwnPropertySymbols(e))Object.prototype.propertyIsEnumerable.call(e,r)&&on(e[r],t,n)}return e}function sn(e,t,n,r){try{return r?e(...r):e()}catch(e){ln(e,t,n)}}function cn(e,t,n,r){if(v(e)){let i=sn(e,t,n,r);return i&&S(i)&&i.catch(e=>{ln(e,t,n)}),i}if(m(e)){let i=[];for(let a=0;a<e.length;a++)i.push(cn(e[a],t,n,r));return i}}function ln(e,t,n,r=!0){let a=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||i;if(t){let r=t.parent,i=t.proxy,a=`https://vuejs.org/error-reference/#runtime-${n}`;for(;r;){let t=r.ec;if(t){for(let n=0;n<t.length;n++)if(t[n](e,i,a)===!1)return}r=r.parent}if(o){Ve(),sn(o,null,10,[e,i,a]),He();return}}un(e,n,a,r,s)}function un(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var dn=[],fn=-1,pn=[],mn=null,hn=0,gn=Promise.resolve(),_n=null;function vn(e){let t=_n||gn;return e?t.then(this?e.bind(this):e):t}function yn(e){let t=fn+1,n=dn.length;for(;t<n;){let r=t+n>>>1,i=dn[r],a=Dn(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}function bn(e){if(!(e.flags&1)){let t=Dn(e),n=dn[dn.length-1];!n||!(e.flags&2)&&t>=Dn(n)?dn.push(e):dn.splice(yn(t),0,e),e.flags|=1,xn()}}function xn(){_n||=gn.then(On)}function Sn(e){if(!m(e))mn&&e.id===-1?mn.splice(hn+1,0,e):e.flags&1||(pn.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)pn.push(e[t]);xn()}function Cn(e,t,n,r=fn+1){for(;r<dn.length;r++){let n=dn[r];if(n&&n.flags&2){if(e&&n.id!==e.uid||t!==void 0&&!(n.id>=t))continue;dn.splice(r,1),r=e?r-1:fn,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function wn(e,t,n=0){if(pn.length){let e=pn,r=0;if(t){e=[];for(let i=0;i<pn.length;i++){let a=pn[i];(a.i===void 0?t.has(a):!a.i||a.i.uid<n)?pn[r++]=a:e.push(a)}}let i=[...new Set(e)].sort((e,t)=>Dn(e)-Dn(t));if(pn.length=r,mn){for(let e=0;e<i.length;e++)mn.push(i[e]);return}for(mn=i,hn=0;hn<mn.length;hn++){let e=mn[hn];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}mn=null,hn=0}}var Tn=!1;function En(e,t){if(Tn){e();return}let n=t===void 0?void 0:new Set(pn);e(),Tn=!0;try{Cn(void 0,t),wn(void 0,n,t)}finally{Tn=!1}}var Dn=e=>e.id==null?e.flags&2?-1:1/0:e.id;function On(e){try{for(fn=0;fn<dn.length;fn++){let e=dn[fn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),sn(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;fn<dn.length;fn++){let e=dn[fn];e&&(e.flags&=-2)}fn=-1,dn.length=0,wn(e),_n=null,(dn.length||pn.length)&&On(e)}}var kn=null,An=null;function jn(e){let t=kn;return kn=e,An=e&&e.type.__scopeId||null,t}function Mn(e,t=kn,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&aa(-1);let i=jn(t),a=ta.length,o;try{o=e(...n)}finally{for(let e=ta.length;e>a;e--)ra();jn(i),r._d&&aa(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function Nn(e,t){if(kn===null)return e;let n=Ra(kn),r=e.dirs||=[];for(let e=0;e<t.length;e++){let[a,o,s,c=i]=t[e];a&&(v(a)&&(a={mounted:a,updated:a}),a.deep&&on(o),r.push({dir:a,instance:n,value:o,oldValue:void 0,arg:s,modifiers:c}))}return e}function Pn(e,t,n,r){let i=e.dirs,a=t&&t.dirs;for(let o=0;o<i.length;o++){let s=i[o];a&&(s.oldValue=a[o].value);let c=s.dir[r];c&&(Ve(),cn(c,n,8,[e.el,s,e,t]),He())}}function Fn(e,t){if(wa){let n=wa.provides,r=wa.parent&&wa.parent.provides;r===n&&(n=wa.provides=Object.create(r)),n[e]=t}}function In(e,t,n=!1){let r=Ta();if(r||si){let i=si?si._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&v(t)?t.call(r&&r.proxy):t}}var Ln=Symbol.for(`v-scx`),Rn=()=>In(Ln);function U(e,t,n){return zn(e,t,n)}function zn(e,t,n=i){let{immediate:r,deep:a,flush:s,once:c}=n,l=u({},n),d=t&&r||!t&&s!==`post`,f;if(ja){if(s===`sync`){let e=Rn();f=e.__watcherHandles||=[]}else if(!d){let e=()=>{};return e.stop=o,e.resume=o,e.pause=o,e}}let p=wa;l.call=(e,t,n)=>cn(e,p,t,n);let m=!1;s===`post`?l.scheduler=e=>{e.i=p,zi(e,p&&p.suspense)}:s!==`sync`&&(m=!0,l.scheduler=(e,t)=>{t?e():bn(e)}),l.augmentJob=e=>{t&&(e.flags|=4),m&&(e.flags|=2,p&&(e.id=p.uid,e.i=p))};let h=an(e,t,l);return ja&&(f?f.push(h):d&&h()),h}function Bn(e,t,n){let r=this.proxy,i=y(e)?e.includes(`.`)?Vn(r,e):()=>r[e]:e.bind(r,r),a;v(t)?a=t:(a=t.handler,n=t);let o=Oa(this),s=zn(i,a.bind(r),n);return o(),s}function Vn(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var Hn=Symbol(`_vte`),Un=e=>e.__isTeleport,Wn=Symbol(`_leaveCb`),Gn=Symbol(`_enterCb`);function Kn(){let e={isMounted:!1,isLeaving:!1,isUnmounting:!1,leavingVNodes:new Map};return xr(()=>{e.isMounted=!0}),wr(()=>{e.isUnmounting=!0}),e}var qn=[Function,Array],Jn={mode:String,appear:Boolean,persisted:Boolean,onBeforeEnter:qn,onEnter:qn,onAfterEnter:qn,onEnterCancelled:qn,onBeforeLeave:qn,onLeave:qn,onAfterLeave:qn,onLeaveCancelled:qn,onBeforeAppear:qn,onAppear:qn,onAfterAppear:qn,onAppearCancelled:qn},Yn={name:`BaseTransition`,props:Jn,setup(e,{slots:t}){let n=Ta(),r=Kn();return()=>{let i=t.default&&rr(t.default(),!0),a=i&&i.length?Xn(i):n.subTree?Q():void 0;if(!a)return;let o=Ht(e),{mode:s}=o;if(r.isLeaving)return er(a);let c=tr(a);if(!c)return er(a);let l=$n(c,o,r,n,e=>l=e);c.type!==$i&&nr(c,l);let u=n.subTree&&tr(n.subTree);if(u&&u.type!==$i&&!ca(u,c)&&ir(n.subTree)){let e=$n(u,o,r,n);if(nr(u,e),s===`out-in`&&c.type!==$i)return r.isLeaving=!0,e.afterLeave=()=>{r.isLeaving=!1,n.job.flags&8||n.update(),delete e.afterLeave,u=void 0},er(a);s===`in-out`&&c.type!==$i?e.delayLeave=(e,t,n)=>{let i=Qn(r,u);i[String(u.key)]=u,e[Wn]=()=>{t(),e[Wn]=void 0,delete l.delayedLeave,u=void 0},l.delayedLeave=()=>{n(),delete l.delayedLeave,u=void 0}}:u=void 0}else u&&=void 0;return a}}};function Xn(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==$i){t=n;break}}return t}var Zn=Yn;function Qn(e,t){let{leavingVNodes:n}=e,r=n.get(t.type);return r||(r=Object.create(null),n.set(t.type,r)),r}function $n(e,t,n,r,i){let{appear:a,mode:o,persisted:s=!1,onBeforeEnter:c,onEnter:l,onAfterEnter:u,onEnterCancelled:d,onBeforeLeave:f,onLeave:p,onAfterLeave:h,onLeaveCancelled:g,onBeforeAppear:_,onAppear:v,onAfterAppear:y,onAppearCancelled:b}=t,x=String(e.key),S=Qn(n,e),C=(e,t)=>{e&&cn(e,r,9,t)},w=(e,t)=>{let n=t[1];C(e,t),m(e)?e.every(e=>e.length<=1)&&n():e.length<=1&&n()},T={mode:o,persisted:s,beforeEnter(t){let r=c;if(!n.isMounted){if(a)r=_||c;else return}t[Wn]&&t[Wn](!0);let i=S[x];if(i&&ca(e,i)){let e=i.el[Wn];if(!e){let t=ir(i);e=t&&t.el[Wn]}e&&e()}C(r,[t])},enter(t){if(S[x]===e)return;let r=l,i=u,o=d;if(!n.isMounted){if(a)r=v||l,i=y||u,o=b||d;else return}let s=!1;t[Gn]=e=>{s||(s=!0,C(e?o:i,[t]),T.delayedLeave&&T.delayedLeave(),t[Gn]=void 0)};let c=t[Gn].bind(null,!1);r?w(r,[t,c]):c()},leave(t,r){let i=String(e.key);if(t[Gn]&&t[Gn](!0),n.isUnmounting)return r();C(f,[t]);let a=!1;t[Wn]=n=>{a||(a=!0,r(),C(n?g:h,[t]),t[Wn]=void 0,S[i]===e&&delete S[i])};let o=t[Wn].bind(null,!1);S[i]=e,p?w(p,[t,o]):o()},clone(e){let a=$n(e,t,n,r,i);return i&&i(a),a}};return T}function er(e){if(pr(e))return e=pa(e),e.children=null,e}function tr(e){if(!pr(e))return Un(e.type)&&e.children?Xn(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&v(n.default))return n.default()}}function nr(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;nr(Un(n.type)&&tr(n)||n,t)}else if(e.shapeFlag&128)e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback);else if(e.transition=t,e.type===G&&m(e.children)){let n=mi(e.children,!1);n&&nr(n,t)}}function rr(e,t=!1,n){let r=[],i=0;for(let a=0;a<e.length;a++){let o=e[a],s=n==null?o.key:String(n)+String(o.key==null?a:o.key);o.type===G?(o.patchFlag&128&&i++,r=r.concat(rr(o.children,t,s))):(t||o.type!==$i)&&r.push(s==null?o:pa(o,{key:s}))}if(i>1)for(let e=0;e<r.length;e++)r[e].patchFlag=-2;return r}function ir(e){if(e.component)return ir(e.component.subTree);if(e.type===G){let t=m(e.children)&&mi(e.children,!1);return t?ir(t):void 0}if(e.type!==$i)return e}function ar(e,t){return v(e)?u({name:e.name},t,{setup:e}):e}function or(){let e=Ta();return e?(e.appContext.config.idPrefix||`v`)+`-`+e.ids[0]+e.ids[1]++:``}function sr(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function cr(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var lr=new WeakMap;function ur(e,t,n,r,a=!1){if(m(e)){e.forEach((e,i)=>ur(e,t&&(m(t)?t[i]:t),n,r,a));return}if(fr(r)&&!a){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&ur(e,t,n,r.component.subTree);return}let o=r.shapeFlag&4?Ra(r.component):r.el,c=a?null:o,{i:l,r:u}=e,f=t&&t.r,h=l.refs===i?l.refs={}:l.refs,g=l.setupState,_=Ht(g),b=g===i?s:e=>!cr(h,e)&&p(_,e),x=(e,t)=>!(t&&cr(h,t));if(f!=null&&f!==u){if(dr(t),y(f))h[f]=null,b(f)&&(g[f]=null);else if(Kt(f)){let e=t;x(f,e.k)&&(f.value=null),e.k&&(h[e.k]=null)}}if(v(u))sn(u,l,12,[c,h]);else{let t=y(u),r=Kt(u);if(t||r){let i=()=>{if(e.f){let n=t?b(u)?g[u]:h[u]:x(u)||!e.k?u.value:h[e.k];if(a)m(n)&&d(n,o);else if(m(n))n.includes(o)||n.push(o);else if(t)h[u]=[o],b(u)&&(g[u]=h[u]);else{let t=[o];x(u,e.k)&&(u.value=t),e.k&&(h[e.k]=t)}}else t?(h[u]=c,b(u)&&(g[u]=c)):r&&(x(u,e.k)&&(u.value=c),e.k&&(h[e.k]=c))};if(c){let t=()=>{i(),lr.delete(e)};t.id=-1,lr.set(e,t),zi(t,n)}else dr(e),i()}}}function dr(e){let t=lr.get(e);t&&(t.flags|=8,lr.delete(e))}ae().requestIdleCallback,ae().cancelIdleCallback;var fr=e=>!!e.type.__asyncLoader,pr=e=>e.type.__isKeepAlive;function mr(e,t){gr(e,`a`,t)}function hr(e,t){gr(e,`da`,t)}function gr(e,t,n=wa){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(vr(t,r,n),n){let e=n.parent;for(;e&&e.parent;)pr(e.parent.vnode)&&_r(r,t,n,e),e=e.parent}}function _r(e,t,n,r){let i=vr(t,e,r,!0);Tr(()=>{d(r[t],i)},n)}function vr(e,t,n=wa,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{Ve();let i=Oa(n),a=cn(t,n,e,r);return i(),He(),a};return r?i.unshift(a):i.push(a),a}}var yr=e=>(t,n=wa)=>{ja&&e!==`sp`||vr(e,(...e)=>t(...e),n)},br=yr(`bm`),xr=yr(`m`),Sr=yr(`bu`),Cr=yr(`u`),wr=yr(`bum`),Tr=yr(`um`),Er=yr(`sp`),Dr=yr(`rtg`),Or=yr(`rtc`);function kr(e,t=wa){vr(`ec`,e,t)}var Ar=`components`;function jr(e,t){return Pr(Ar,e,!0,t)||e}var Mr=Symbol.for(`v-ndc`);function Nr(e){return y(e)?Pr(Ar,e,!1)||e:e||Mr}function Pr(e,t,n=!0,r=!1){let i=kn||wa;if(i){let n=i.type;if(e===Ar){let e=za(n,!1);if(e&&(e===t||e===j(t)||e===N(j(t))))return n}let a=Fr(i[e]||n[e],t)||Fr(i.appContext[e],t);return!a&&r?n:a}}function Fr(e,t){return e&&(e[t]||e[j(t)]||e[N(j(t))])}function W(e,t,n,r){let i,a=n&&n[r],o=m(e);if(o||y(e)){let n=o&&Rt(e),r=!1,s=!1;n&&(r=!Bt(e),s=zt(e),e=tt(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?Gt(Wt(e[n])):Wt(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){if(!Number.isInteger(e)||e<0)i=[];else{i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}}else if(x(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}function Ir(e,t,n,r,i,a){if(n??={},kn.ce||kn.parent&&fr(kn.parent)&&kn.parent.ce){let e=a!=null&&n.key==null?u({},n,{key:a}):n,i=Object.keys(e).length>0;return t!=="default"&&(e.name=t),K(),J(G,null,[X(`slot`,e,r&&r())],i?-2:64)}let o=e[t];o&&o._c&&(o._d=!1);let s=ta.length;K();let c;try{let i=o&&Lr(o(n)),s=n.key||a||i&&i.key;c=J(G,{key:(s&&!b(s)?s:`_${t}`)+(!i&&r?`_fb`:``)},i||(r?r():[]),i&&e._===1?64:-2)}catch(e){for(let e=ta.length;e>s;e--)ra();throw e}finally{o&&o._c&&(o._d=!0)}return!i&&c.scopeId&&(c.slotScopeIds=[c.scopeId+`-s`]),c}function Lr(e){return e.some(e=>!sa(e)||!(e.type===$i||e.type===G&&!Lr(e.children)))?e:null}var Rr=e=>e?Aa(e)?Ra(e):Rr(e.parent):null,zr=u(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>Rr(e.parent),$root:e=>Rr(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>Jr(e),$forceUpdate:e=>e.f||=()=>{bn(e.update)},$nextTick:e=>e.n||=vn.bind(e.proxy),$watch:e=>Bn.bind(e)}),Br=(e,t)=>e!==i&&!e.__isScriptSetup&&p(e,t),Vr={get({_:e},t){if(t===`__v_skip`)return!0;let{ctx:n,setupState:r,data:a,props:o,accessCache:s,type:c,appContext:l}=e;if(t[0]!==`$`){let e=s[t];if(e!==void 0)switch(e){case 1:return r[t];case 2:return a[t];case 4:return n[t];case 3:return o[t]}else if(Br(r,t))return s[t]=1,r[t];else if(a!==i&&p(a,t))return s[t]=2,a[t];else if(p(o,t))return s[t]=3,o[t];else if(n!==i&&p(n,t))return s[t]=4,n[t];else Ur&&(s[t]=0)}let u=zr[t],d,f;if(u)return t===`$attrs`&&Qe(e.attrs,`get`,``),u(e);if((d=c.__cssModules)&&(d=d[t]))return d;if(n!==i&&p(n,t))return s[t]=4,n[t];if(f=l.config.globalProperties,p(f,t))return f[t]},set({_:e},t,n){let{data:r,setupState:a,ctx:o}=e;return Br(a,t)?(a[t]=n,!0):r!==i&&p(r,t)?(r[t]=n,!0):p(e.props,t)||t[0]===`$`&&t.slice(1)in e?!1:(o[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:a,props:o,type:s}},c){let l;return!!(n[c]||e!==i&&c[0]!==`$`&&p(e,c)||Br(t,c)||p(o,c)||p(r,c)||p(zr,c)||p(a.config.globalProperties,c)||(l=s.__cssModules)&&l[c])},defineProperty(e,t,n){return n.get==null?p(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function Hr(e){return m(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}var Ur=!0;function Wr(e){let t=Jr(e),n=e.proxy,r=e.ctx;Ur=!1,t.beforeCreate&&Kr(t.beforeCreate,e,`bc`);let{data:i,computed:a,methods:s,watch:c,provide:l,inject:u,created:d,beforeMount:f,mounted:p,beforeUpdate:h,updated:g,activated:_,deactivated:y,beforeDestroy:b,beforeUnmount:S,destroyed:C,unmounted:w,render:T,renderTracked:E,renderTriggered:D,errorCaptured:O,serverPrefetch:k,expose:A,inheritAttrs:j,components:ee,directives:M,filters:N}=t;if(u&&Gr(u,r,null),s)for(let e in s){let t=s[e];v(t)&&(r[e]=t.bind(n))}if(i){let t=i.call(n,n);x(t)&&(e.data=Pt(t))}if(Ur=!0,a)for(let e in a){let t=a[e],i=$({get:v(t)?t.bind(n,n):v(t.get)?t.get.bind(n,n):o,set:!v(t)&&v(t.set)?t.set.bind(n):o});Object.defineProperty(r,e,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e})}if(c)for(let e in c)qr(c[e],r,n,e);if(l){let e=v(l)?l.call(n):l;Reflect.ownKeys(e).forEach(t=>{Fn(t,e[t])})}d&&Kr(d,e,`c`);function P(e,t){m(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(P(br,f),P(xr,p),P(Sr,h),P(Cr,g),P(mr,_),P(hr,y),P(kr,O),P(Or,E),P(Dr,D),P(wr,S),P(Tr,w),P(Er,k),m(A)){if(A.length){let t=e.exposed||={};A.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}T&&e.render===o&&(e.render=T),j!=null&&(e.inheritAttrs=j),ee&&(e.components=ee),M&&(e.directives=M),k&&sr(e)}function Gr(e,t,n=o){m(e)&&(e=$r(e));for(let n in e){let r=e[n],i;i=x(r)?`default`in r?In(r.from||n,r.default,!0):In(r.from||n):In(r),Kt(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function Kr(e,t,n){cn(m(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function qr(e,t,n,r){let i=r.includes(`.`)?Vn(n,r):()=>n[r];if(y(e)){let n=t[e];v(n)&&U(i,n)}else if(v(e))U(i,e.bind(n));else if(x(e)){if(m(e))e.forEach(e=>qr(e,t,n,r));else{let r=v(e.handler)?e.handler.bind(n):t[e.handler];v(r)&&U(i,r,e)}}}function Jr(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>Yr(c,e,o,!0)),Yr(c,t,o)),x(t)&&a.set(t,c),c}function Yr(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&Yr(e,a,n,!0),i&&i.forEach(t=>Yr(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=Xr[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var Xr={data:Zr,props:ni,emits:ni,methods:ti,computed:ti,beforeCreate:ei,created:ei,beforeMount:ei,mounted:ei,beforeUpdate:ei,updated:ei,beforeDestroy:ei,beforeUnmount:ei,destroyed:ei,unmounted:ei,activated:ei,deactivated:ei,errorCaptured:ei,serverPrefetch:ei,components:ti,directives:ti,watch:ri,provide:Zr,inject:Qr};function Zr(e,t){return t?e?function(){return u(v(e)?e.call(this,this):e,v(t)?t.call(this,this):t)}:t:e}function Qr(e,t){return ti($r(e),$r(t))}function $r(e){if(m(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function ei(e,t){return e?[...new Set([].concat(e,t))]:t}function ti(e,t){return e?u(Object.create(null),e,t):t}function ni(e,t){return e?m(e)&&m(t)?[...new Set([...e,...t])]:u(Object.create(null),Hr(e),Hr(t??{})):t}function ri(e,t){if(!e)return t;if(!t)return e;let n=u(Object.create(null),e);for(let r in t)n[r]=ei(e[r],t[r]);return n}function ii(){return{app:null,config:{isNativeTag:s,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var ai=0;function oi(e,t){return function(n,r=null){v(n)||(n=u({},n)),r!=null&&!x(r)&&(r=null);let i=ii(),a=new WeakSet,o=[],s=!1,c=i.app={_uid:ai++,_component:n,_props:r,_container:null,_context:i,_instance:null,version:Ha,get config(){return i.config},set config(e){},use(e,...t){return a.has(e)||(e&&v(e.install)?(a.add(e),e.install(c,...t)):v(e)&&(a.add(e),e(c,...t))),c},mixin(e){return i.mixins.includes(e)||i.mixins.push(e),c},component(e,t){return t?(i.components[e]=t,c):i.components[e]},directive(e,t){return t?(i.directives[e]=t,c):i.directives[e]},mount(a,o,l){if(!s){let u=c._ceVNode||X(n,r);return u.appContext=i,l===!0?l=`svg`:l===!1&&(l=void 0),o&&t?t(u,a):e(u,a,l),s=!0,c._container=a,a.__vue_app__=c,Ra(u.component)}},onUnmount(e){o.push(e)},unmount(){s&&(cn(o,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(e,t){return i.provides[e]=t,c},runWithContext(e){let t=si;si=c;try{return e()}finally{si=t}}};return c}}var si=null,ci=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${j(t)}Modifiers`]||e[`${M(t)}Modifiers`];function li(e,t,...n){if(e.isUnmounted)return;let r=e.vnode.props||i,a=n,o=t.startsWith(`update:`),s=o&&ci(r,t.slice(7));s&&(s.trim&&(a=n.map(e=>y(e)?e.trim():e)),s.number&&(a=a.map(I)));let c,l=r[c=P(t)]||r[c=P(j(t))];!l&&o&&(l=r[c=P(M(t))]),l&&cn(l,e,6,a);let u=r[c+`Once`];if(u){if(!e.emitted)e.emitted={};else if(e.emitted[c])return;e.emitted[c]=!0,cn(u,e,6,a)}}var ui=new WeakMap;function di(e,t,n=!1){let r=n?ui:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},s=!1;if(!v(e)){let r=e=>{let n=di(e,t,!0);n&&(s=!0,u(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!s?(x(e)&&r.set(e,null),null):(m(a)?a.forEach(e=>o[e]=null):u(o,a),x(e)&&r.set(e,o),o)}function fi(e,t){return!e||!c(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),p(e,t[0].toLowerCase()+t.slice(1))||p(e,M(t))||p(e,t))}function pi(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:o,attrs:s,emit:c,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=jn(e),v,y;try{if(n.shapeFlag&4){let e=i||r,t=e;v=ha(u.call(t,e,d,f,m,p,h)),y=s}else{let e=t;v=ha(e.length>1?e(f,{attrs:s,slots:o,emit:c}):e(f,null)),y=t.props?s:hi(s)}}catch(t){ta.length=0,ln(t,e,1),v=X($i)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(l)&&(y=gi(y,a)),b=pa(b,y,!1,!0))}return n.dirs&&(b=pa(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&nr(Un(b.type)&&tr(b)||b,n.transition),v=b,jn(_),v}function mi(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(sa(r)){if(r.type!==$i||r.children===`v-if`){if(n)return;n=r}}else return}return n}var hi=e=>{let t;for(let n in e)(n===`class`||n===`style`||c(n))&&((t||={})[n]=e[n]);return t},gi=(e,t)=>{let n={};for(let r in e)l(r)&&r.slice(9)in t||(n[r]=e[r]);return n};function _i(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?vi(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(yi(o,r,n)&&!fi(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||vi(r,o,l):!!o;return!1}function vi(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(!p(e,a)||yi(t,e,a)&&!fi(n,a))return!0}return!1}function yi(e,t,n){let r=e[n],i=t[n];return n===`style`&&x(r)&&x(i)?!ge(r,i):r!==i}function bi({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var xi={},Si=()=>Object.create(xi),Ci=e=>Object.getPrototypeOf(e)===xi;function wi(e,t,n,r=!1){let i={},a=Si();e.propsDefaults=Object.create(null),Ei(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:Ft(i):e.type.props?i:a,e.attrs=a}function Ti(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=Ht(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(fi(e.emitsOptions,o))continue;let u=t[o];if(c){if(p(a,o))u!==a[o]&&(a[o]=u,l=!0);else{let t=j(o);i[t]=Di(c,s,t,u,e,!1)}}else u!==a[o]&&(a[o]=u,l=!0)}}}else{Ei(e,t,i,a)&&(l=!0);let r;for(let a in s)t&&(p(t,a)||(r=M(a))!==a&&p(t,r))||(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=Di(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)t&&p(t,e)||(delete a[e],l=!0)}l&&$e(e.attrs,`set`,``)}function Ei(e,t,n,r){let[a,o]=e.propsOptions,s=!1,c;if(t)for(let i in t){if(O(i))continue;let l=t[i],u;a&&p(a,u=j(i))?!o||!o.includes(u)?n[u]=l:(c||={})[u]=l:fi(e.emitsOptions,i)||i in r&&l===r[i]||(r[i]=l,s=!0)}if(o){let t=Ht(n),r=c||i;for(let i=0;i<o.length;i++){let s=o[i];n[s]=Di(a,t,s,r[s],e,!p(r,s))}}return s}function Di(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=p(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&v(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=Oa(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===M(n))&&(r=!0))}return r}var Oi=new WeakMap;function ki(e,t,n=!1){let r=n?Oi:t.propsCache,o=r.get(e);if(o)return o;let s=e.props,c={},l=[],d=!1;if(!v(e)){let r=e=>{d=!0;let[n,r]=ki(e,t,!0);u(c,n),r&&l.push(...r)};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}if(!s&&!d)return x(e)&&r.set(e,a),a;if(m(s))for(let e=0;e<s.length;e++){let t=j(s[e]);Ai(t)&&(c[t]=i)}else if(s)for(let e in s){let t=j(e);if(Ai(t)){let n=s[e],r=c[t]=m(n)||v(n)?{type:n}:u({},n),i=r.type,a=!1,o=!0;if(m(i))for(let e=0;e<i.length;++e){let t=i[e],n=v(t)&&t.name;if(n===`Boolean`){a=!0;break}n===`String`&&(o=!1)}else a=v(i)&&i.name===`Boolean`;r[0]=a,r[1]=o,(a||p(r,`default`))&&l.push(t)}}let f=[c,l];return x(e)&&r.set(e,f),f}function Ai(e){return e[0]!==`$`&&!O(e)}var ji=e=>e===`_`||e===`_ctx`||e===`$stable`,Mi=e=>m(e)?e.map(ha):[ha(e)],Ni=(e,t,n)=>{if(t._n)return t;let r=Mn((...e)=>Mi(t(...e)),n);return r._c=!1,r},Pi=(e,t,n)=>{let r=e._ctx;for(let n in e){if(ji(n))continue;let i=e[n];if(v(i))t[n]=Ni(n,i,r);else if(i!=null){let e=Mi(i);t[n]=()=>e}}},Fi=(e,t)=>{let n=Mi(t);e.slots.default=()=>n},Ii=(e,t,n)=>{for(let r in t)(n||!ji(r))&&(e[r]=t[r])},Li=(e,t,n)=>{let r=e.slots=Si();if(e.vnode.shapeFlag&32){let e=t._;e?(Ii(r,t,n),n&&ne(r,`_`,e,!0)):Pi(t,r)}else t&&Fi(e,t)},Ri=(e,t,n)=>{let{vnode:r,slots:a}=e,o=!0,s=i;if(r.shapeFlag&32){let e=t._;e?n&&e===1?o=!1:Ii(a,t,n):(o=!t.$stable,Pi(t,a)),s=t}else t&&(Fi(e,t),s={default:1});if(o)for(let e in a)!ji(e)&&s[e]==null&&delete a[e]},zi=Zi;function Bi(e){return Vi(e)}function Vi(e,t){let n=ae();n.__VUE__=!0;let{insert:r,remove:s,patchProp:c,createElement:l,createText:u,createComment:d,setText:f,setElementText:p,parentNode:m,nextSibling:h,setScopeId:g=o,insertStaticContent:_}=e,v=(e,t,n,r=null,i=null,o=null,s=void 0,c=null,l=!!t.dynamicChildren)=>{if(e===t)return;e&&!ca(e,t)&&(r=ue(e),L(e,i,o,!0),e=null),t.patchFlag===-2&&(l=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===a&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:u,ref:d,shapeFlag:f}=t;switch(u){case Qi:y(e,t,n,r);break;case $i:b(e,t,n,r);break;case ea:e??x(t,n,r,s);break;case G:ee(e,t,n,r,i,o,s,c,l);break;default:f&1?w(e,t,n,r,i,o,s,c,l):f&6?M(e,t,n,r,i,o,s,c,l):(f&64||f&128)&&u.process(e,t,n,r,i,o,s,c,l,fe)}d!=null&&i?ur(d,e&&e.ref,o,t||e,!t):d==null&&e&&e.ref!=null&&ur(e.ref,null,o,e,!0)},y=(e,t,n,i)=>{if(e==null)r(t.el=u(t.children),n,i);else{let n=t.el=e.el;t.children!==e.children&&f(n,t.children)}},b=(e,t,n,i)=>{e==null?r(t.el=d(t.children||``),n,i):t.el=e.el},x=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},S=({el:e,anchor:t},n,i)=>{let a;for(;e&&e!==t;)a=h(e),r(e,n,i),e=a;r(t,n,i)},C=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=h(e),s(e),e=n;s(t)},w=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)T(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),k(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},T=(e,t,n,i,a,o,s,u)=>{let d,f,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=l(e.type,o,m&&m.is,m),h&8?p(d,e.children):h&16&&D(e.children,d,null,i,a,Hi(e,o),s,u),_&&Pn(e,null,i,`created`),E(d,e,e.scopeId,s,i),m){for(let e in m)e!==`value`&&!O(e)&&c(d,e,null,m[e],o,i);`value`in m&&c(d,`value`,null,m.value,o),(f=m.onVnodeBeforeMount)&&ya(f,i,e)}_&&Pn(e,null,i,`beforeMount`);let v=Wi(a,g);v&&g.beforeEnter(d),r(d,t,n),((f=m&&m.onVnodeMounted)||v||_)&&zi(()=>{try{f&&ya(f,i,e),v&&g.enter(d),_&&Pn(e,null,i,`mounted`)}finally{}},a)},E=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||Xi(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;E(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},D=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?ga(e[l]):ha(e[l]);v(null,c,t,n,r,i,a,o,s)}},k=(e,t,n,r,a,o,s)=>{let l=t.el=e.el,{patchFlag:u,dynamicChildren:d,dirs:f}=t;u|=e.patchFlag&16;let m=e.props||i,h=t.props||i,g;if(n&&Ui(n,!1),(g=h.onVnodeBeforeUpdate)&&ya(g,n,t,e),f&&Pn(t,e,n,`beforeUpdate`),n&&Ui(n,!0),d&&(!e.dynamicChildren||e.dynamicChildren.length!==d.length)&&(u=0,s=!1,d=null),(m.innerHTML&&h.innerHTML==null||m.textContent&&h.textContent==null)&&p(l,``),d?A(e.dynamicChildren,d,l,n,r,Hi(t,a),o):s||I(e,t,l,null,n,r,Hi(t,a),o,!1),u>0){if(u&16)j(l,m,h,n,a);else if(u&2&&m.class!==h.class&&c(l,`class`,null,h.class,a),u&4&&c(l,`style`,m.style,h.style,a),u&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let r=e[t],i=m[r],o=h[r];(o!==i||r===`value`)&&c(l,r,i,o,a,n)}}u&1&&e.children!==t.children&&p(l,t.children)}else!s&&d==null&&j(l,m,h,n,a);((g=h.onVnodeUpdated)||f)&&zi(()=>{g&&ya(g,n,t,e),f&&Pn(t,e,n,`updated`)},r)},A=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el||Yi(c),d=u&&(c.type===G||!ca(c,l)||c.shapeFlag&198)?m(u):n;v(c,l,d,null,r,i,a,o,!0)}},j=(e,t,n,r,a)=>{if(t!==n){if(t!==i)for(let i in t)!O(i)&&!(i in n)&&c(e,i,t[i],null,a,r);for(let i in n){if(O(i))continue;let o=n[i],s=t[i];o!==s&&i!==`value`&&c(e,i,s,o,a,r)}`value`in n&&c(e,`value`,t.value,n.value,a)}},ee=(e,t,n,i,a,o,s,c,l)=>{let d=t.el=e?e.el:u(``),f=t.anchor=e?e.anchor:u(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(c=c?c.concat(h):h),e==null?(r(d,n,i),r(f,n,i),D(t.children||[],n,f,a,o,s,c,l)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(A(e.dynamicChildren,m,n,a,o,s,c),(t.key!=null||a&&t===a.subTree)&&Gi(e,t,!0)):I(e,t,n,f,a,o,s,c,l)},M=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):N(t,n,r,i,a,o,c):P(e,t,c)},N=(e,t,n,r,i,a,o)=>{let s=e.component=Ca(e,r,i);if(pr(e)&&(s.ctx.renderer=fe),Ma(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,F,o,a),!e.el){let r=s.subTree=X($i);b(null,r,t,n),e.placeholder=r.el}}else F(s,e,t,n,i,a,o)},P=(e,t,n)=>{let r=t.component=e.component;if(_i(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,ne(r,t,n);return}r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},F=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=qi(e);if(n){t&&(t.el=c.el,ne(e,t,o)),n.asyncDep.then(()=>{zi(()=>{e.isUnmounted||l()},i)});return}}let u=t,d;Ui(e,!1),t?(t.el=c.el,ne(e,t,o)):t=c,n&&te(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&ya(d,s,t,c),Ui(e,!0);let f=pi(e),p=e.subTree;e.subTree=f,v(p,f,m(p.el),ue(p),e,i,a),t.el=f.el,u===null&&bi(e,f.el),r&&zi(r,i),(d=t.props&&t.props.onVnodeUpdated)&&zi(()=>ya(d,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=fr(t);if(Ui(e,!1),l&&te(l),!m&&(o=c&&c.onVnodeBeforeMount)&&ya(o,d,t),Ui(e,!0),s&&me){let t=()=>{e.subTree=pi(e),me(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=pi(e);v(null,o,n,r,e,i,a),t.el=o.el}if(u&&zi(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;zi(()=>ya(o,d,e),i)}(t.shapeFlag&256||d&&fr(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&zi(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new Ee(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>bn(u),Ui(e,!0),l()},ne=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,Ti(e,t.props,r,n),Ri(e,t.children,n),Ve(),Cn(e),He()},I=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:f,shapeFlag:m}=t;if(f>0){if(f&128){ie(l,d,n,r,i,a,o,s,c);return}if(f&256){re(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&R(l,i,a),d!==l&&p(n,d)):u&16?m&16?ie(l,d,n,r,i,a,o,s,c):R(l,i,a,!0):(u&8&&p(n,``),m&16&&D(d,n,r,i,a,o,s,c))},re=(e,t,n,r,i,o,s,c,l)=>{e||=a,t||=a;let u=e.length,d=t.length,f=Math.min(u,d),p=0;for(;p<f;p++){let r=t[p]=l?ga(t[p]):ha(t[p]);v(e[p],r,n,null,i,o,s,c,l)}u>d?R(e,i,o,!0,!1,f):D(t,n,r,i,o,s,c,l,f)},ie=(e,t,n,r,i,o,s,c,l)=>{let u=0,d=t.length,f=e.length-1,p=d-1;for(;u<=f&&u<=p;){let r=e[u],a=t[u]=l?ga(t[u]):ha(t[u]);if(ca(r,a))v(r,a,n,null,i,o,s,c,l);else break;u++}for(;u<=f&&u<=p;){let r=e[f],a=t[p]=l?ga(t[p]):ha(t[p]);if(ca(r,a))v(r,a,n,null,i,o,s,c,l);else break;f--,p--}if(u>f){if(u<=p){let e=p+1,a=e<d?t[e].el:r;for(;u<=p;)v(null,t[u]=l?ga(t[u]):ha(t[u]),n,a,i,o,s,c,l),u++}}else if(u>p)for(;u<=f;)L(e[u],i,o,!0),u++;else{let m=u,h=u,g=new Map;for(u=h;u<=p;u++){let e=t[u]=l?ga(t[u]):ha(t[u]);e.key!=null&&g.set(e.key,u)}let _,y=0,b=p-h+1,x=!1,S=0,C=Array(b);for(u=0;u<b;u++)C[u]=0;for(u=m;u<=f;u++){let r=e[u];if(y>=b){L(r,i,o,!0);continue}let a;if(r.key!=null)a=g.get(r.key);else for(_=h;_<=p;_++)if(C[_-h]===0&&ca(r,t[_])){a=_;break}a===void 0?L(r,i,o,!0):(C[a-h]=u+1,a>=S?S=a:x=!0,v(r,t[a],n,null,i,o,s,c,l),y++)}let w=x?Ki(C):a;for(_=w.length-1,u=b-1;u>=0;u--){let e=h+u,a=t[e],f=t[e+1],p=e+1<d?f.el||Yi(f):r;C[u]===0?v(null,a,n,p,i,o,s,c,l):x&&(_<0||u!==w[_]?oe(a,n,p,2):_--)}}},oe=(e,t,n,i,a=null)=>{let{el:o,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6)oe(e.component.subTree,t,n,i);else if(d&128)e.suspense.move(t,n,i);else if(d&64)c.move(e,t,n,fe);else if(c===G){r(o,t,n);for(let e=0;e<u.length;e++)oe(u[e],t,n,i);r(e.anchor,t,n)}else if(c===ea)S(e,t,n);else if(i!==2&&d&1&&l){if(i===0)l.persisted&&!o[Wn]?r(o,t,n):(l.beforeEnter(o),r(o,t,n),zi(()=>l.enter(o),a));else{let{leave:i,delayLeave:a,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?s(o):r(o,t,n)},d=()=>{let e=o._isLeaving||!!o[Wn];o._isLeaving&&o[Wn](!0),l.persisted&&!e?u():i(o,()=>{u(),c&&c()})};a?a(o,u,d):d()}}else r(o,t,n)},L=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(Ve(),ur(s,null,n,e,!0),He()),p==null||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),u&256){t.ctx.deactivate(e);return}let h=u&1&&f,g=!fr(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&ya(_,t,e),u&6)le(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&Pn(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,fe,r):l&&!l.hasOnce&&(a!==G||d>0&&d&64)?R(l,t,n,!1,!0):(a===G&&d&384||!i&&u&16)&&R(c,t,n),r&&se(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&zi(()=>{_&&ya(_,t,e),h&&Pn(e,null,t,`unmounted`),v&&(e.el=null)},n)},se=e=>{let{type:t,el:n,anchor:r,transition:i}=e,a=t===G;if(a&&!i){ce(n,r);return}if(t===ea){C(e),i&&!i.persisted&&i.afterLeave&&i.afterLeave();return}let o=a?ir(e):e,c=()=>{a?m(n)&&ce(n,r):s(n),i&&!i.persisted&&i.afterLeave&&i.afterLeave()};if(o&&o.shapeFlag&1&&i&&!i.persisted){let{leave:e,delayLeave:t}=i,n=o.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},ce=(e,t)=>{let n;for(;e!==t;)n=h(e),s(e),e=n;s(t)},le=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;Ji(c),Ji(l),r&&te(r),i.stop(),a?(a.flags|=8,L(o,e,t,n)):e.vnode.el&&o&&(o.transition=e.vnode.transition,L(o,e,t,n)),s&&zi(s,t),zi(()=>{e.isUnmounted=!0},t)},R=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)L(e[o],t,n,r,i)},ue=e=>{if(e.shapeFlag&6)return ue(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=h(e.anchor||e.el),n=t&&t[Hn];return n?h(n):t},de=(e,t,n)=>{En(()=>{e==null?t._vnode&&L(t._vnode,null,null,!0):v(t._vnode||null,e,t,null,null,null,n),t._vnode=e},e&&t._vnode?void 0:e&&e.component?e.component.uid:Sa())},fe={p:v,um:L,m:oe,r:se,mt:N,mc:D,pc:I,pbc:A,n:ue,o:e},pe,me;return t&&([pe,me]=t(fe)),{render:de,hydrate:pe,createApp:oi(de,pe)}}function Hi({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function Ui({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function Wi(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}function Gi(e,t,n=!1){let r=e.children,i=t.children;if(m(r)&&m(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=ga(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&Gi(t,a)),a.type===Qi&&(a.patchFlag===-1&&(a=i[e]=ga(a)),a.el=t.el),a.type===$i&&!a.el&&(a.el=t.el)}}function Ki(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}function qi(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:qi(t)}function Ji(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function Yi(e){if(e.placeholder)return e.placeholder;let t=e.component;return t?Yi(t.subTree):null}var Xi=e=>e.__isSuspense;function Zi(e,t){t&&t.pendingBranch?m(e)?t.effects.push(...e):t.effects.push(e):Sn(e)}var G=Symbol.for(`v-fgt`),Qi=Symbol.for(`v-txt`),$i=Symbol.for(`v-cmt`),ea=Symbol.for(`v-stc`),ta=[],na=null;function K(e=!1){ta.push(na=e?null:[])}function ra(){ta.pop(),na=ta[ta.length-1]||null}var ia=1;function aa(e,t=!1){ia+=e,e<0&&na&&t&&(na.hasOnce=!0)}function oa(e){return e.dynamicChildren=ia>0?na||a:null,ra(),ia>0&&na&&na.push(e),e}function q(e,t,n,r,i,a){return oa(Y(e,t,n,r,i,a,!0))}function J(e,t,n,r,i){return oa(X(e,t,n,r,i,!0))}function sa(e){return e?e.__v_isVNode===!0:!1}function ca(e,t){return e.type===t.type&&e.key===t.key}var la=({key:e})=>e??null,ua=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:y(e)||Kt(e)||v(e)?{i:kn,r:e,k:t,f:!!n}:e);function Y(e,t=null,n=null,r=0,i=null,a=e===G?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&la(t),ref:t&&ua(t),scopeId:An,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:kn};return s?(_a(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=y(n)?8:16),ia>0&&!o&&na&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&na.push(c),c}var X=da;function da(e,t=null,n=null,r=0,i=null,a=!1){if(e&&e!==Mr||(e=$i),sa(e)){let r=pa(e,t,!0);return n&&_a(r,n),ia>0&&!a&&na&&(r.shapeFlag&6?na[na.indexOf(e)]=r:na.push(r)),r.patchFlag=-2,r}if(Ba(e)&&(e=e.__vccOpts),t){t=fa(t);let{class:e,style:n}=t;e&&!y(e)&&(t.class=R(e)),x(n)&&(Vt(n)&&!m(n)&&(n=u({},n)),t.style=oe(n))}let o=y(e)?1:Xi(e)?128:Un(e)?64:x(e)?4:v(e)?2:0;return Y(e,t,n,r,i,o,a,!0)}function fa(e){return e?Vt(e)||Ci(e)?u({},e):e:null}function pa(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?va(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&la(l),ref:t&&t.ref?n&&a?m(a)?a.concat(ua(t)):[a,ua(t)]:ua(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==G?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&pa(e.ssContent),ssFallback:e.ssFallback&&pa(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&nr(u,c.clone(u)),u}function Z(e=` `,t=0){return X(Qi,null,e,t)}function ma(e,t){let n=X(ea,null,e);return n.staticCount=t,n}function Q(e=``,t=!1){return t?(K(),J($i,null,e)):X($i,null,e)}function ha(e){return e==null||typeof e==`boolean`?X($i):m(e)?X(G,null,e.slice()):sa(e)?ga(e):X(Qi,null,String(e))}function ga(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:pa(e)}function _a(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(m(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),_a(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!Ci(t)?t._ctx=kn:r===3&&kn&&(kn.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(v(t)){if(r&65){_a(e,{default:t});return}t={default:t,_ctx:kn},n=32}else t=String(t),r&64?(n=16,t=[Z(t)]):n=8;e.children=t,e.shapeFlag|=n}function va(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=R([t.class,r.class]));else if(e===`style`)t.style=oe([t.style,r.style]);else if(c(e)){let n=t[e],i=r[e];i&&n!==i&&!(m(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!l(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function ya(e,t,n,r=null){cn(e,t,7,[n,r])}var ba=ii(),xa=0;function Sa(){return xa}function Ca(e,t,n){let r=e.type,a=(t?t.appContext:e.appContext)||ba,o={uid:xa++,vnode:e,type:r,parent:t,appContext:a,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Se(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(a.provides),ids:t?t.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:ki(r,a),emitsOptions:di(r,a),emit:null,emitted:null,propsDefaults:i,inheritAttrs:r.inheritAttrs,ctx:i,data:i,props:i,attrs:i,slots:i,refs:i,setupState:i,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return o.ctx={_:o},o.root=t?t.root:o,o.emit=li.bind(null,o),e.ce&&e.ce(o),o}var wa=null,Ta=()=>wa||kn,Ea,Da;{let e=ae(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};Ea=t(`__VUE_INSTANCE_SETTERS__`,e=>wa=e),Da=t(`__VUE_SSR_SETTERS__`,e=>ja=e)}var Oa=e=>{let t=wa;return Ea(e),e.scope.on(),()=>{e.scope.off(),Ea(t)}},ka=()=>{wa&&wa.scope.off(),Ea(null)};function Aa(e){return e.vnode.shapeFlag&4}var ja=!1;function Ma(e,t=!1,n=!1){t&&Da(t);let{props:r,children:i}=e.vnode,a=Aa(e);wi(e,r,a,t),Li(e,i,n||t);let o=a?Na(e,t):void 0;return t&&Da(!1),o}function Na(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,Vr);let{setup:r}=n;if(r){Ve();let n=e.setupContext=r.length>1?La(e):null,i=Oa(e),a=sn(r,e,0,[e.props,n]),o=S(a);if(He(),i(),(o||e.sp)&&!fr(e)&&sr(e),o){if(a.then(ka,ka),t)return a.then(n=>{Da(!0);try{Pa(e,n,t)}finally{Da(!1)}}).catch(t=>{ln(t,e,0)});e.asyncDep=a}else Pa(e,a,t)}else Fa(e,t)}function Pa(e,t,n){v(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:x(t)&&(e.setupState=Zt(t)),Fa(e,n)}function Fa(e,t,n){let r=e.type;e.render||=r.render||o;{let t=Oa(e);Ve();try{Wr(e)}finally{He(),t()}}}var Ia={get(e,t){return Qe(e,`get`,``),e[t]}};function La(e){return{attrs:new Proxy(e.attrs,Ia),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}function Ra(e){return e.exposed?e.exposeProxy||=new Proxy(Zt(Ut(e.exposed)),{get(t,n){if(n in t)return t[n];if(n in zr)return zr[n](e)},has(e,t){return t in e||t in zr}}):e.proxy}function za(e,t=!0){return v(e)?e.displayName||e.name:e.name||t&&e.__name}function Ba(e){return v(e)&&`__vccOpts`in e}var $=(e,t)=>$t(e,t,ja);function Va(e,t,n){try{aa(-1);let r=arguments.length;return r===2?x(t)&&!m(t)?sa(t)?X(e,null,[t]):X(e,t):X(e,null,t):(r>3?n=Array.prototype.slice.call(arguments,2):r===3&&sa(n)&&(n=[n]),X(e,t,n))}finally{aa(1)}}var Ha=`3.5.44`,Ua=void 0,Wa=typeof window<`u`&&window.trustedTypes;if(Wa)try{Ua=Wa.createPolicy(`vue`,{createHTML:e=>e})}catch{}var Ga=Ua?e=>Ua.createHTML(e):e=>e,Ka=`http://www.w3.org/2000/svg`,qa=`http://www.w3.org/1998/Math/MathML`,Ja=typeof document<`u`?document:null,Ya=Ja&&Ja.createElement(`template`),Xa={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?Ja.createElementNS(Ka,e):t===`mathml`?Ja.createElementNS(qa,e):n?Ja.createElement(e,{is:n}):Ja.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>Ja.createTextNode(e),createComment:e=>Ja.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>Ja.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{Ya.innerHTML=Ga(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=Ya.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},Za=`transition`,Qa=`animation`,$a=Symbol(`_vtc`),eo={name:String,type:String,css:{type:Boolean,default:!0},duration:[String,Number,Object],enterFromClass:String,enterActiveClass:String,enterToClass:String,appearFromClass:String,appearActiveClass:String,appearToClass:String,leaveFromClass:String,leaveActiveClass:String,leaveToClass:String},to=u({},Jn,eo),no=(e=>(e.displayName=`Transition`,e.props=to,e))((e,{slots:t})=>Va(Zn,ao(e),t)),ro=(e,t=[])=>{m(e)?e.forEach(e=>e(...t)):e&&e(...t)},io=e=>e?m(e)?e.some(e=>e.length>1):e.length>1:!1;function ao(e){let t={};for(let n in e)n in eo||(t[n]=e[n]);if(e.css===!1)return t;let{name:n=`v`,type:r,duration:i,enterFromClass:a=`${n}-enter-from`,enterActiveClass:o=`${n}-enter-active`,enterToClass:s=`${n}-enter-to`,appearFromClass:c=a,appearActiveClass:l=o,appearToClass:d=s,leaveFromClass:f=`${n}-leave-from`,leaveActiveClass:p=`${n}-leave-active`,leaveToClass:m=`${n}-leave-to`}=e,h=oo(i),g=h&&h[0],_=h&&h[1],{onBeforeEnter:v,onEnter:y,onEnterCancelled:b,onLeave:x,onLeaveCancelled:S,onBeforeAppear:C=v,onAppear:w=y,onAppearCancelled:T=b}=t,E=(e,t,n,r)=>{e._enterCancelled=r,lo(e,t?d:s),lo(e,t?l:o),n&&n()},D=(e,t)=>{e._isLeaving=!1,lo(e,f),lo(e,m),lo(e,p),t&&t()},O=e=>(t,n)=>{let i=e?w:y,o=()=>E(t,e,n);ro(i,[t,o]),uo(()=>{lo(t,e?c:a),co(t,e?d:s),io(i)||po(t,r,g,o)})};return u(t,{onBeforeEnter(e){ro(v,[e]),co(e,a),co(e,o)},onBeforeAppear(e){ro(C,[e]),co(e,c),co(e,l)},onEnter:O(!1),onAppear:O(!0),onLeave(e,t){e._isLeaving=!0;let n=()=>D(e,t);co(e,f),e._enterCancelled?(co(e,p),_o(e)):(_o(e),co(e,p)),uo(()=>{e._isLeaving&&(lo(e,f),co(e,m),io(x)||po(e,r,_,n))}),ro(x,[e,n])},onEnterCancelled(e){E(e,!1,void 0,!0),ro(b,[e])},onAppearCancelled(e){E(e,!0,void 0,!0),ro(T,[e])},onLeaveCancelled(e){D(e),ro(S,[e])}})}function oo(e){if(e==null)return null;if(x(e))return[so(e.enter),so(e.leave)];{let t=so(e);return[t,t]}}function so(e){return re(e)}function co(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.add(t)),(e[$a]||(e[$a]=new Set)).add(t)}function lo(e,t){t.split(/\s+/).forEach(t=>t&&e.classList.remove(t));let n=e[$a];n&&(n.delete(t),n.size||(e[$a]=void 0))}function uo(e){requestAnimationFrame(()=>{requestAnimationFrame(e)})}var fo=0;function po(e,t,n,r){let i=e._endId=++fo,a=()=>{i===e._endId&&r()};if(n!=null)return setTimeout(a,n);let{type:o,timeout:s,propCount:c}=mo(e,t);if(!o)return r();let l=o+`end`,u=0,d=()=>{e.removeEventListener(l,f),a()},f=t=>{t.target===e&&++u>=c&&d()};setTimeout(()=>{u<c&&d()},s+1),e.addEventListener(l,f)}function mo(e,t){let n=window.getComputedStyle(e),r=e=>(n[e]||``).split(`, `),i=r(`${Za}Delay`),a=r(`${Za}Duration`),o=ho(i,a),s=r(`${Qa}Delay`),c=r(`${Qa}Duration`),l=ho(s,c),u=null,d=0,f=0;t===Za?o>0&&(u=Za,d=o,f=a.length):t===Qa?l>0&&(u=Qa,d=l,f=c.length):(d=Math.max(o,l),u=d>0?o>l?Za:Qa:null,f=u?u===Za?a.length:c.length:0);let p=u===Za&&/\b(?:transform|all)(?:,|$)/.test(r(`${Za}Property`).toString());return{type:u,timeout:d,propCount:f,hasTransform:p}}function ho(e,t){for(;e.length<t.length;)e=e.concat(e);return Math.max(...t.map((t,n)=>go(t)+go(e[n])))}function go(e){return e===`auto`?0:Number(e.slice(0,-1).replace(`,`,`.`))*1e3}function _o(e){return(e?e.ownerDocument:document).body.offsetHeight}function vo(e,t,n){let r=e[$a];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}var yo=Symbol(`_vod`),bo=Symbol(`_vsh`),xo={name:`show`,beforeMount(e,{value:t},{transition:n}){e[yo]=e.style.display===`none`?``:e.style.display,n&&t?n.beforeEnter(e):So(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),So(e,!0),r.enter(e)):r.leave(e,()=>{So(e,!1)}):So(e,t))},beforeUnmount(e,{value:t}){So(e,t)}};function So(e,t){e.style.display=t?e[yo]:`none`,e[bo]=!t}var Co=Symbol(``),wo=/(?:^|;)\s*display\s*:/;function To(e,t,n){let r=e.style,i=y(n),a=!1;if(n&&!i){if(t){if(y(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??Do(r,t,``)}else for(let e in t)n[e]??Do(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?Do(r,i,``):jo(e,i,!y(t)&&t?t[i]:void 0,o)||Do(r,i,o)}}else if(i){if(t!==n){let e=r[Co];e&&(n+=`;`+e),r.cssText=n,a=wo.test(n)}}else t&&e.removeAttribute(`style`);yo in e&&(i&&t===n||(e[yo]=a?r.display:``),e[bo]&&(r.display=`none`))}var Eo=/\s*!important$/;function Do(e,t,n){if(m(n))n.forEach(n=>Do(e,t,n));else if(n??=``,t.startsWith(`--`))Eo.test(n)?e.setProperty(t,n.replace(Eo,``),`important`):e.setProperty(t,n);else{let r=Ao(e,t);Eo.test(n)?e.setProperty(M(r),n.replace(Eo,``),`important`):e[r]=n}}var Oo=[`Webkit`,`Moz`,`ms`],ko={};function Ao(e,t){let n=ko[t];if(n)return n;let r=j(t);if(r!==`filter`&&r in e)return ko[t]=r;r=N(r);for(let n=0;n<Oo.length;n++){let i=Oo[n]+r;if(i in e)return ko[t]=i}return t}function jo(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&y(r)&&n===r}var Mo=`http://www.w3.org/1999/xlink`;function No(e,t,n,r,i,a=ue(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(Mo,t.slice(6,t.length)):e.setAttributeNS(Mo,t,n):n==null||a&&!de(n)?e.removeAttribute(t):e.setAttribute(t,a?``:b(n)?String(n):n)}function Po(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?Ga(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);r===i&&`_value`in e||(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=de(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function Fo(e,t,n,r){e.addEventListener(t,n,r)}function Io(e,t,n,r){e.removeEventListener(t,n,r)}var Lo=Symbol(`_vei`);function Ro(e,t,n,r,i=null){let a=e[Lo]||(e[Lo]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=Vo(t);r?Fo(e,n,a[t]=Go(r,i),s):o&&(Io(e,n,o,s),a[t]=void 0)}}var zo=/(Once|Passive|Capture)$/,Bo=/^on:?(?:Once|Passive|Capture)$/;function Vo(e){let t,n;for(;(n=e.match(zo))&&!Bo.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):M(e.slice(2)),t]}var Ho=0,Uo=Promise.resolve(),Wo=()=>Ho||=(Uo.then(()=>Ho=0),Date.now());function Go(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(m(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&cn(e,t,5,a)}}else cn(r,t,5,[e])};return n.value=e,n.attached=Wo(),n}var Ko=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,qo=(e,t,n,r,i,a)=>{let o=i===`svg`;t===`class`?vo(e,r,o):t===`style`?To(e,n,r):c(t)?l(t)||Ro(e,t,n,r,a):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):Jo(e,t,r,o))?(Po(e,t,r),e.tagName.includes(`-`)||t!==`value`&&t!==`checked`&&t!==`selected`||No(e,t,r,o,a,t!==`value`)):e._isVueCE&&(Yo(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!y(r)))?Po(e,j(t),r,a,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),No(e,t,r,o))};function Jo(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&Ko(t)&&v(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return Ko(t)&&y(n)?!1:t in e}function Yo(e,t){let n=e._def.props;if(!n)return!1;let r=j(t);return Array.isArray(n)?n.some(e=>j(e)===r):Object.keys(n).some(e=>j(e)===r)}var Xo=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return m(t)?e=>te(t,e):t};function Zo(e){e.target.composing=!0}function Qo(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}var $o=Symbol(`_assign`),es=Symbol(`_initialValue`);function ts(e,t,n){return t&&(e=e.trim()),n&&(e=I(e)),e}var ns={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e.parentNode&&(e.type===`text`?e[es]=e.defaultValue.replace(/[\r\n]/g,``):e.type===`textarea`&&(e[es]=e.defaultValue.replace(/\r\n?/g,`
`))),e[$o]=Xo(i);let a=r||i.props&&i.props.type===`number`;Fo(e,t?`change`:`input`,t=>{t.target.composing||e[$o](ts(e.value,n,a))}),(n||a)&&Fo(e,`change`,()=>{e.value=ts(e.value,n,a)}),t||(Fo(e,`compositionstart`,Zo),Fo(e,`compositionend`,Qo),Fo(e,`change`,Qo))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){let i=t??``,a=e[es];delete e[es],a!==void 0&&(e.type===`text`||e.type===`textarea`)&&e.value!==a?e[$o](ts(e.value,n,r)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[$o]=Xo(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?I(e.value):e.value,c=t??``;if(s===c)return;let l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c)}},rs={deep:!0,created(e,t,n){e[$o]=Xo(n),Fo(e,`change`,()=>{let t=e._modelValue,n=cs(e),r=e.checked,i=e[$o];if(m(t)){let e=_e(t,n),a=e!==-1;if(r&&!a)i(t.concat(n));else if(!r&&a){let n=[...t];n.splice(e,1),i(n)}}else if(g(t)){let e=new Set(t);r?e.add(n):e.delete(n),i(e)}else i(ls(e,r))})},mounted:is,beforeUpdate(e,t,n){e[$o]=Xo(n),is(e,t,n)}};function is(e,{value:t,oldValue:n},r){e._modelValue=t;let i;if(m(t))i=_e(t,r.props.value)>-1;else if(g(t))i=t.has(r.props.value);else{if(t===n)return;i=ge(t,ls(e,!0))}e.checked!==i&&(e.checked=i)}var as={deep:!0,created(e,{value:t,modifiers:{number:n}},r){e._modelValue=t,Fo(e,`change`,()=>{let t=Array.prototype.filter.call(e.options,e=>e.selected).map(e=>n?I(cs(e)):cs(e)),r=e.multiple,i=r?g(e._modelValue)?new Set(t):t:t[0],a=e._pendingValue=[r,r?m(i)?t.slice():t:i];try{e[$o](i)}finally{vn(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[$o]=Xo(r)},mounted(e,{value:t}){ss(e,t)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[$o]=Xo(n)},updated(e,{value:t}){let n=e._pendingValue;e._pendingValue=void 0,n&&n[0]===e.multiple&&os(t,n[1],n[0])||ss(e,t)}};function os(e,t,n){if(!n||m(e))return ge(e,t);if(g(e)){if(e.size!==t.length)return!1;for(let n of t)if(!e.has(n))return!1;return!0}return!1}function ss(e,t){let n=e.multiple,r=m(t);if(!n||r||g(t)){for(let i=0,a=e.options.length;i<a;i++){let a=e.options[i],o=cs(a);if(n){if(r){let e=typeof o;a.selected=e===`string`||e===`number`?t.some(e=>String(e)===String(o)):_e(t,o)>-1}else a.selected=t.has(o)}else if(ge(cs(a),t)){e.selectedIndex!==i&&(e.selectedIndex=i);return}}!n&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function cs(e){return`_value`in e?e._value:e.value}function ls(e,t){let n=t?`_trueValue`:`_falseValue`;return n in e?e[n]:t}var us=[`ctrl`,`shift`,`alt`,`meta`],ds={stop:e=>e.stopPropagation(),prevent:e=>e.preventDefault(),self:e=>e.target!==e.currentTarget,ctrl:e=>!e.ctrlKey,shift:e=>!e.shiftKey,alt:e=>!e.altKey,meta:e=>!e.metaKey,left:e=>`button`in e&&e.button!==0,middle:e=>`button`in e&&e.button!==1,right:e=>`button`in e&&e.button!==2,exact:(e,t)=>us.some(n=>e[`${n}Key`]&&!t.includes(n))},fs=(e,t)=>{if(!e)return e;let n=e._withMods||={},r=t.join(`.`);return n[r]||(n[r]=((n,...r)=>{for(let e=0;e<t.length;e++){let r=ds[t[e]];if(r&&r(n,t))return}return e(n,...r)}))},ps={esc:`escape`,space:` `,up:`arrow-up`,left:`arrow-left`,right:`arrow-right`,down:`arrow-down`,delete:`backspace`},ms=(e,t)=>{let n=e._withKeys||={},r=t.join(`.`);return n[r]||(n[r]=(n=>{if(!(`key`in n))return;let r=M(n.key);if(t.some(e=>e===r||ps[e]===r))return e(n)}))},hs=u({patchProp:qo},Xa),gs;function _s(){return gs||=Bi(hs)}var vs=((...e)=>{let t=_s().createApp(...e),{mount:n}=t;return t.mount=e=>{let r=bs(e);if(!r)return;let i=t._component;v(i)||i.render||i.template||(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,ys(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t});function ys(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}function bs(e){return y(e)?document.querySelector(e):e}var xs=e=>e.startsWith(`/`);function Ss(e){return typeof e==`object`||`displayName`in e||`props`in e||`__vccOpts`in e}function Cs(e){return e.__esModule||e[Symbol.toStringTag]===`Module`||e.default&&Ss(e.default)}var ws=Object.assign;function Ts(e,t){let n={};for(let r in t){let i=t[r];n[r]=Ds(i)?i.map(e):e(i)}return n}var Es=()=>{},Ds=Array.isArray;function Os(e,t){let n={};for(let r in e)n[r]=r in t?t[r]:e[r];return n}var ks=Symbol(``);function As(e,t){return ws(Error(),{type:e,[ks]:!0},t)}function js(e,t){return e instanceof Error&&ks in e&&(t==null||!!(e.type&t))}var Ms=Symbol(``),Ns=Symbol(``),Ps=Symbol(``),Fs=Symbol(``),Is=Symbol(``),Ls=Symbol(``);function Rs(){return In(Ps)}function zs(e){return In(Fs)}var Bs=typeof document<`u`,Vs=/#/g,Hs=/&/g,Us=/\//g,Ws=/=/g,Gs=/\?/g,Ks=/\+/g,qs=/%5B/g,Js=/%5D/g,Ys=/%5E/g,Xs=/%60/g,Zs=/%7B/g,Qs=/%7C/g,$s=/%7D/g,ec=/%20/g;function tc(e){return e==null?``:encodeURI(``+e).replace(Qs,`|`).replace(qs,`[`).replace(Js,`]`)}function nc(e){return tc(e).replace(Zs,`{`).replace($s,`}`).replace(Ys,`^`)}function rc(e){return tc(e).replace(Ks,`%2B`).replace(ec,`+`).replace(Vs,`%23`).replace(Hs,`%26`).replace(Xs,"`").replace(Zs,`{`).replace($s,`}`).replace(Ys,`^`)}function ic(e){return rc(e).replace(Ws,`%3D`)}function ac(e){return tc(e).replace(Vs,`%23`).replace(Gs,`%3F`)}function oc(e){return ac(e).replace(Us,`%2F`)}function sc(e){if(e==null)return null;try{return decodeURIComponent(``+e)}catch{}return``+e}var cc=/\/$/,lc=e=>e.replace(cc,``);function uc(e,t,n=`/`){let r,i={},a=``,o=``,s=t.indexOf(`#`),c=t.indexOf(`?`);return c=s>=0&&c>s?-1:c,c>=0&&(r=t.slice(0,c),a=t.slice(c,s>0?s:t.length),i=e(a.slice(1))),s>=0&&(r||=t.slice(0,s),o=t.slice(s,t.length)),r=vc(r??t,n),{fullPath:r+a+o,path:r,query:i,hash:sc(o)}}function dc(e,t){let n=t.query?e(t.query):``;return t.path+(n&&`?`)+n+(t.hash||``)}function fc(e,t){return!t||!e.toLowerCase().startsWith(t.toLowerCase())?e:e.slice(t.length)||`/`}function pc(e,t,n){let r=t.matched.length-1,i=n.matched.length-1;return r>-1&&r===i&&mc(t.matched[r],n.matched[i])&&hc(t.params,n.params)&&e(t.query)===e(n.query)&&t.hash===n.hash}function mc(e,t){return(e.aliasOf||e)===(t.aliasOf||t)}function hc(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(var n in e)if(!gc(e[n],t[n]))return!1;return!0}function gc(e,t){return Ds(e)?_c(e,t):Ds(t)?_c(t,e):(e&&e.valueOf())===(t&&t.valueOf())}function _c(e,t){return Ds(t)?e.length===t.length&&e.every((e,n)=>e===t[n]):e.length===1&&e[0]===t}function vc(e,t){if(xs(e))return e;if(!e)return t;let n=t.split(`/`),r=e.split(`/`),i=r[r.length-1];(i===`..`||i===`.`)&&r.push(``);let a=n.length-1,o,s;for(o=0;o<r.length;o++)if(s=r[o],s!==`.`){if(s===`..`)a>1&&a--;else break}return n.slice(0,a).join(`/`)+`/`+r.slice(o).join(`/`)}var yc={path:`/`,name:void 0,params:{},query:{},hash:``,fullPath:`/`,matched:[],meta:{},redirectedFrom:void 0};function bc(e){if(!e){if(Bs){let t=document.querySelector(`base`);e=t&&t.getAttribute(`href`)||`/`,e=e.replace(/^\w+:\/\/[^/]+/,``)}else e=`/`}return e[0]!==`/`&&e[0]!==`#`&&(e=`/`+e),lc(e)}var xc=/^[^#]+#/;function Sc(e,t){return e.replace(xc,`#`)+t}function Cc(e,t){let n=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{behavior:t.behavior,left:r.left-n.left-(t.left||0),top:r.top-n.top-(t.top||0)}}var wc=()=>history.scrollRestoration===`manual`?{left:window.scrollX,top:window.scrollY}:null;function Tc(e){let t;if(`el`in e){let n=e.el,r=typeof n==`string`&&n.startsWith(`#`),i=typeof n==`string`?r?document.getElementById(n.slice(1)):document.querySelector(n):n;if(!i)return;t=Cc(i,e)}else t=e;`scrollBehavior`in document.documentElement.style?window.scrollTo(t):window.scrollTo(t.left==null?window.scrollX:t.left,t.top==null?window.scrollY:t.top)}function Ec(e,t){return(history.state?history.state.position-t:-1)+e}var Dc=new Map;function Oc(e){Dc.set(e,wc())}function kc(e){let t=Dc.get(e);return Dc.delete(e),t}function Ac(e,t=!1){for(let n of Dc.keys()){let r=parseInt(n,10);(r===e||!t&&r>e)&&Dc.delete(n)}}function jc(e){return typeof e==`string`||e&&typeof e==`object`}function Mc(e){return typeof e==`string`||typeof e==`symbol`}function Nc(e){let t={};if(e===``||e===`?`)return t;let n=(e[0]===`?`?e.slice(1):e).split(`&`);for(let e=0;e<n.length;++e){let r=n[e].replace(Ks,` `),i=r.indexOf(`=`),a=sc(i<0?r:r.slice(0,i)),o=i<0?null:sc(r.slice(i+1));if(a in t){let e=t[a];Ds(e)||(e=t[a]=[e]),e.push(o)}else t[a]=o}return t}function Pc(e){let t=``;for(let n in e){let r=e[n];n=ic(n),r==null?r!==void 0&&(t+=(t.length?`&`:``)+n):(Ds(r)?r.map(e=>e&&rc(e)):[r&&rc(r)]).forEach(e=>{e!==void 0&&(t+=(t.length?`&`:``)+n,e!=null&&(t+=`=`+e))})}return t}function Fc(e){let t={};for(let n in e){let r=e[n];r!==void 0&&(t[n]=Ds(r)?r.map(e=>e==null?null:``+e):r==null?r:``+r)}return t}function Ic(){let e=[];function t(t){return e.push(t),()=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)}}function n(){e=[]}return{add:t,list:()=>e.slice(),reset:n}}function Lc(e,t,n,r,i,a=e=>e()){let o=r&&(r.enterCallbacks[i]=r.enterCallbacks[i]||[]);return()=>new Promise((s,c)=>{let l=e=>{e===!1?c(As(4,{from:n,to:t})):e instanceof Error?c(e):jc(e)?c(As(2,{from:t,to:e})):(o&&r.enterCallbacks[i]===o&&typeof e==`function`&&o.push(e),s())},u=a(()=>e.call(r&&r.instances[i],t,n,l)),d=Promise.resolve(u);e.length<3&&(d=d.then(l)),d.catch(e=>c(e))})}function Rc(e,t,n,r,i=e=>e()){let a=[];for(let o of e)for(let e in o.components){let s=o.components[e];if(t===`beforeRouteEnter`||o.instances[e]){if(Ss(s)){let c=(s.__vccOpts||s)[t];c&&a.push(Lc(c,n,r,o,e,i))}else{let c=s();a.push(()=>c.then(a=>{if(!a)throw Error(`Couldn't resolve component "${e}" at "${o.path}"`);let s=Cs(a)?a.default:a;o.mods[e]=a,o.components[e]=s;let c=(s.__vccOpts||s)[t];return c&&Lc(c,n,r,o,e,i)()}))}}}return a}function zc(e,t){let n=[],r=[],i=[],a=Math.max(t.matched.length,e.matched.length);for(let o=0;o<a;o++){let a=t.matched[o];a&&(e.matched.find(e=>mc(e,a))?r.push(a):n.push(a));let s=e.matched[o];s&&(t.matched.find(e=>mc(e,s))||i.push(s))}return[n,r,i]}var Bc=()=>location.protocol+`//`+location.host;function Vc(e,t){let{pathname:n,search:r,hash:i}=t,a=e.indexOf(`#`);if(a>-1){let t=i.includes(e.slice(a))?e.slice(a).length:1,n=i.slice(t);return n[0]!==`/`&&(n=`/`+n),fc(n,``)}return fc(n,e)+r+i}function Hc(e,t,n,r){let i=[],a=[],o=null,s=({state:a})=>{let s=Vc(e,location),c=n.value,l=t.value,u=0;if(a){if(n.value=s,t.value=a,o&&o===c){o=null;return}u=l?a.position-l.position:0}else r(s);i.forEach(e=>{e(n.value,c,{delta:u,type:`pop`,direction:u?u>0?`forward`:`back`:``})})};function c(){o=n.value}function l(e){i.push(e);let t=()=>{let t=i.indexOf(e);t>-1&&i.splice(t,1)};return a.push(t),t}function u(){let{history:e}=window;e.state&&e.replaceState(ws({},e.state,{scroll:wc()}),``)}function d(){for(let e of a)e();a=[],window.removeEventListener(`popstate`,s),window.removeEventListener(`pagehide`,u)}return window.addEventListener(`popstate`,s),window.addEventListener(`pagehide`,u),{pauseListeners:c,listen:l,destroy:d}}function Uc(e,t,n,r=!1){return{back:e,current:t,forward:n,replaced:r,position:window.history.length,scroll:null}}function Wc(e){let{history:t,location:n}=window,r={value:Vc(e,n)},i={value:t.state};i.value||a(r.value,{back:null,current:r.value,forward:null,position:t.length-1,replaced:!0,scroll:null},!0);function a(r,a,o){let s=e.indexOf(`#`),c=s>-1?(n.host&&document.querySelector(`base`)?e:e.slice(s))+r:Bc()+e+r;try{t[o?`replaceState`:`pushState`](a,``,c),i.value=a}catch(e){console.error(e),n[o?`replace`:`assign`](c)}}function o(e,n){let o=ws({},t.state,Uc(i.value.back,e,i.value.forward,!0),n,{position:i.value.position});a(e,o,!0),Ac(o.position,!0),r.value=e}function s(e,n){let o=ws({},i.value,t.state,{forward:e,scroll:wc()});a(o.current,o,!0),a(e,ws({},Uc(r.value,e,null),{position:o.position+1},n),!1),Ac(o.position),r.value=e}return{location:r,state:i,push:s,replace:o}}function Gc(e){e=bc(e);let t=Wc(e),n=Hc(e,t.state,t.location,t.replace);function r(e,t=!0){t||n.pauseListeners(),history.go(e)}let i=ws({location:``,base:e,go:r,createHref:Sc.bind(null,e)},t,n);return Object.defineProperty(i,"location",{enumerable:!0,get:()=>t.location.value}),Object.defineProperty(i,"state",{enumerable:!0,get:()=>t.state.value}),i}var Kc={type:0,value:``},qc=/[a-zA-Z0-9_]/;function Jc(e){if(!e)return[[]];if(e===`/`)return[[Kc]];if(!xs(e))throw Error(`Invalid path "${e}"`);function t(e){throw Error(`ERR (${n})/"${l}": ${e}`)}let n=0,r=n,i=[],a;function o(){a&&i.push(a),a=[]}let s=0,c,l=``,u=``;function d(){l&&=(n===0?a.push({type:0,value:l}):n===1||n===2||n===3?(a.length>1&&(c===`*`||c===`+`)&&t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`),a.push({type:1,value:l,regexp:u,repeatable:c===`*`||c===`+`,optional:c===`*`||c===`?`})):t(`Invalid state to consume buffer`),``)}function f(){l+=c}for(;s<e.length;)switch(c=e[s++],n){case 0:c===`\\`?(r=n,n=4):c===`/`?(l&&d(),o()):c===`:`?(d(),n=1):f();break;case 4:f(),n=r;break;case 1:c===`(`?n=2:qc.test(c)?f():(d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--);break;case 2:c===`)`?u[u.length-1]==`\\`?u=u.slice(0,-1)+c:n=3:u+=c;break;case 3:d(),n=0,c!==`*`&&c!==`?`&&c!==`+`&&s--,u=``;break;default:t(`Unknown state`)}return n===2&&t(`Unfinished custom RegExp for param "${l}"`),d(),o(),i}var Yc=`[^/]+?`,Xc={sensitive:!1,strict:!1,start:!0,end:!0},Zc=/[.+*?^${}()[\]/\\]/g;function Qc(e,t){let n=ws({},Xc,t),r=[],i=n.start?`^`:``,a=[];for(let t of e){let e=t.length?[]:[90];n.strict&&!t.length&&(i+=`/`);for(let r=0;r<t.length;r++){let o=t[r],s=40+(n.sensitive?.25:0);if(o.type===0)r||(i+=`/`),i+=o.value.replace(Zc,`\\$&`),s+=40;else if(o.type===1){let{value:e,repeatable:n,optional:c,regexp:l}=o;a.push({name:e,repeatable:n,optional:c});let u=l||Yc;if(u!==Yc){s+=10;try{RegExp(`(${u})`)}catch(t){throw Error(`Invalid custom RegExp for param "${e}" (${u}): `+t.message)}}let d=n?`((?:${u})(?:/(?:${u}))*)`:`(${u})`;r||(d=c&&t.length<2?`(?:/${d})`:`/`+d),c&&(d+=`?`),i+=d,s+=20,c&&(s+=-8),n&&(s+=-20),u===`.*`&&(s+=-50)}e.push(s)}r.push(e)}if(n.strict&&n.end){let e=r.length-1;r[e][r[e].length-1]+=.7000000000000001}n.strict||(i+=`/?`),n.end?i+=`$`:n.strict&&!i.endsWith(`/`)&&(i+=`(?:/|$)`);let o=new RegExp(i,n.sensitive?``:`i`);function s(e){let t=e.match(o),n={};if(!t)return null;for(let e=1;e<t.length;e++){let r=t[e]||``,i=a[e-1];n[i.name]=r&&i.repeatable?r.split(`/`):r}return n}function c(t){let n=``,r=!1;for(let i of e){r&&n.endsWith(`/`)||(n+=`/`),r=!1;for(let e of i)if(e.type===0)n+=e.value;else if(e.type===1){let{value:a,repeatable:o,optional:s}=e,c=a in t?t[a]:``;if(Ds(c)&&!o)throw Error(`Provided param "${a}" is an array but it is not repeatable (* or + modifiers)`);let l=Ds(c)?c.join(`/`):c;if(!l){if(s)i.length<2&&(n.endsWith(`/`)?n=n.slice(0,-1):r=!0);else throw Error(`Missing required param "${a}"`)}n+=l}}return n||`/`}return{re:o,score:r,keys:a,parse:s,stringify:c}}function $c(e,t){let n=0;for(;n<e.length&&n<t.length;){let r=t[n]-e[n];if(r)return r;n++}return e.length<t.length?e.length===1&&e[0]===80?-1:1:e.length>t.length?t.length===1&&t[0]===80?1:-1:0}function el(e,t){let n=0,r=e.score,i=t.score;for(;n<r.length&&n<i.length;){let e=$c(r[n],i[n]);if(e)return e;n++}if(Math.abs(i.length-r.length)===1){if(tl(r))return 1;if(tl(i))return-1}return i.length-r.length}function tl(e){let t=e[e.length-1];return e.length>0&&t[t.length-1]<0}var nl={strict:!1,end:!0,sensitive:!1};function rl(e,t,n){let r=ws(Qc(Jc(e.path),n),{record:e,parent:t,children:[],alias:[]});return t&&!r.record.aliasOf==!t.record.aliasOf&&t.children.push(r),r}function il(e,t){let n=[],r=new Map;t=Os(nl,t);function i(e){return r.get(e)}function a(e,n,r){let i=!r,s=ol(e);s.aliasOf=r&&r.record;let l=Os(t,e),u=[s];if(`alias`in e){let t=typeof e.alias==`string`?[e.alias]:e.alias;for(let e of t)u.push(ol(ws({},s,{components:r?r.record.components:s.components,path:e,aliasOf:r?r.record:s})))}let d,f;for(let t of u){let{path:u}=t;if(n&&!xs(u)){let e=n.record.path,r=e[e.length-1]===`/`?``:`/`;t.path=n.record.path+(u&&r+u)}if(d=rl(t,n,l),r?r.alias.push(d):(f||=d,f!==d&&f.alias.push(d),i&&e.name&&!cl(d)&&o(e.name)),fl(d)&&c(d),s.children){let e=s.children;for(let t=0;t<e.length;t++)a(e[t],d,r&&r.children[t])}r||=d}return f?()=>{o(f)}:Es}function o(e){if(Mc(e)){let t=r.get(e);t&&(r.delete(e),n.splice(n.indexOf(t),1),t.children.forEach(o),t.alias.forEach(o))}else{let t=n.indexOf(e);t>-1&&(n.splice(t,1),e.record.name&&r.delete(e.record.name),e.children.forEach(o),e.alias.forEach(o))}}function s(){return n}function c(e){let t=ul(e,n);n.splice(t,0,e),e.record.name&&!cl(e)&&r.set(e.record.name,e)}function l(e,t){let i,a={},o,s;if(`name`in e&&e.name){if(i=r.get(e.name),!i)throw As(1,{location:e});s=i.record.name,a=ws(al(t.params,i.keys.filter(e=>!e.optional).concat(i.parent?i.parent.keys.filter(e=>e.optional):[]).map(e=>e.name)),e.params&&al(e.params,i.keys.map(e=>e.name))),o=i.stringify(a)}else if(e.path!=null)o=e.path,i=n.find(e=>e.re.test(o)),i&&(a=i.parse(o),s=i.record.name,i.keys.forEach(e=>{e.optional&&!a[e.name]&&delete a[e.name]}));else{if(i=t.name?r.get(t.name):n.find(e=>e.re.test(t.path)),!i)throw As(1,{location:e,currentLocation:t});s=i.record.name,a=ws({},t.params,e.params),o=i.stringify(a)}let c=[],l=i;for(;l;)c.unshift(l.record),l=l.parent;return{name:s,path:o,params:a,matched:c,meta:ll(c)}}e.forEach(e=>a(e));function u(){n.length=0,r.clear()}return{addRoute:a,resolve:l,removeRoute:o,clearRoutes:u,getRoutes:s,getRecordMatcher:i}}function al(e,t){let n={};for(let r of t)r in e&&(n[r]=e[r]);return n}function ol(e){let t={path:e.path,redirect:e.redirect,name:e.name,meta:e.meta||{},aliasOf:e.aliasOf,beforeEnter:e.beforeEnter,props:sl(e),children:e.children||[],instances:{},leaveGuards:new Set,updateGuards:new Set,enterCallbacks:{},components:`components`in e?e.components||null:e.component&&{default:e.component}};return Object.defineProperty(t,"mods",{value:{}}),t}function sl(e){let t={},n=e.props||!1;if(`component`in e)t.default=n;else for(let r in e.components)t[r]=typeof n==`object`?n[r]:n;return t}function cl(e){for(;e;){if(e.record.aliasOf)return!0;e=e.parent}return!1}function ll(e){return e.reduce((e,t)=>ws(e,t.meta),{})}function ul(e,t){let n=0,r=t.length;for(;n!==r;){let i=n+r>>1;el(e,t[i])<0?r=i:n=i+1}let i=dl(e);return i&&(r=t.lastIndexOf(i,r-1)),r}function dl(e){let t=e;for(;t=t.parent;)if(fl(t)&&el(e,t)===0)return t}function fl({record:e}){return!!(e.name||e.components&&Object.keys(e.components).length||e.redirect)}function pl(e){let t=In(Ps),n=In(Fs),r=$(()=>{let n=H(e.to);return t.resolve(n)}),i=$(()=>{let{matched:e}=r.value,{length:t}=e,i=e[t-1],a=n.matched;if(!i||!a.length)return-1;let o=a.findIndex(mc.bind(null,i));if(o>-1)return o;let s=vl(e[t-2]);return t>1&&vl(i)===s&&a[a.length-1].path!==s?a.findIndex(mc.bind(null,e[t-2])):o}),a=$(()=>i.value>-1&&_l(n.params,r.value.params)),o=$(()=>i.value>-1&&i.value===n.matched.length-1&&hc(n.params,r.value.params));function s(n={}){if(gl(n)){let n=t[H(e.replace)?`replace`:`push`](H(e.to)).catch(Es);return e.viewTransition&&typeof document<`u`&&`startViewTransition`in document&&document.startViewTransition(()=>n),n}return Promise.resolve()}return{route:r,href:$(()=>r.value.href),isActive:a,isExactActive:o,navigate:s}}function ml(e){return e.length===1?e[0]:e}var hl=ar({name:`RouterLink`,compatConfig:{MODE:3},props:{to:{type:[String,Object],required:!0},replace:Boolean,activeClass:String,exactActiveClass:String,custom:Boolean,ariaCurrentValue:{type:String,default:`page`},viewTransition:Boolean},useLink:pl,setup(e,{slots:t}){let n=Pt(pl(e)),{options:r}=In(Ps),i=$(()=>({[yl(e.activeClass,r.linkActiveClass,`router-link-active`)]:n.isActive,[yl(e.exactActiveClass,r.linkExactActiveClass,`router-link-exact-active`)]:n.isExactActive}));return()=>{let r=t.default&&ml(t.default(n));return e.custom?r:Va(`a`,{"aria-current":n.isExactActive?e.ariaCurrentValue:null,href:n.href,onClick:n.navigate,class:i.value},r)}}});function gl(e){if(!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)&&!e.defaultPrevented&&(e.button===void 0||e.button===0)){if(e.currentTarget&&e.currentTarget.getAttribute){let t=e.currentTarget.getAttribute(`target`);if(/\b_blank\b/i.test(t))return}return e.preventDefault&&e.preventDefault(),!0}}function _l(e,t){for(let n in t){let r=t[n],i=e[n];if(Ds(r)){if(!Ds(i)||i.length!==r.length||r.some((e,t)=>e.valueOf()!==i[t].valueOf()))return!1}else if(r!==i)return!1}return!0}function vl(e){return e?e.aliasOf?e.aliasOf.path:e.path:``}var yl=(e,t,n)=>e??t??n,bl=ar({name:`RouterView`,inheritAttrs:!1,props:{name:{type:String,default:`default`},route:Object},compatConfig:{MODE:3},setup(e,{attrs:t,slots:n}){let r=In(Is),i=$(()=>e.route||r.value),a=In(Ns,0),o=$(()=>{let e=H(a),{matched:t}=i.value,n;for(;(n=t[e])&&!n.components;)e++;return e}),s=$(()=>i.value.matched[o.value]);Fn(Ns,$(()=>o.value+1)),Fn(Ms,s),Fn(Is,i);let c=new Set;Fn(Ls,c);let l=V(),u=yc,{app:d}=Ta().appContext;return U(()=>[l.value,s.value,e.name],([e,t,n],[r,i,a])=>{t&&(t.instances[n]=e,i&&i!==t&&e&&e===r&&(t.leaveGuards.size||(t.leaveGuards=i.leaveGuards),t.updateGuards.size||(t.updateGuards=i.updateGuards))),!e||!t||i&&mc(t,i)&&r||(t.enterCallbacks[n]||[]).forEach(t=>t(e))},{flush:`post`}),()=>{let r=i.value,a=e.name,o=s.value,f=o&&o.components[a];if(!f)return xl(n.default,{Component:f,route:r});let p=o.props[a],m=p?p===!0?r.params:typeof p==`function`?p(r):p:null,h=e=>{e.component.isUnmounted&&(o.instances[a]=null)},g=e=>vn(()=>{if(u===r||i.value!==r||e.el.getRootNode()!==d._container.getRootNode())return;let t=u;u=r;for(let e of c)e(r,t)}),_=Va(f,ws({},m,t,{onVnodeUnmounted:h,onVnodeMounted:g,onVnodeUpdated:g,ref:l}));return xl(n.default,{Component:_,route:r})||_}}});function xl(e,t){if(!e)return null;let n=e(t);return n.length===1?n[0]:n}var Sl=bl;function Cl(e){let t=e.matcher||il(e.routes,e),n=e.parseQuery||Nc,r=e.stringifyQuery||Pc,i=e.history,a=Ic(),o=Ic(),s=Ic(),c=qt(yc),l=qt(0),u=yc;Bs&&e.scrollBehavior&&`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let d=Ts.bind(null,e=>``+e),f=Ts.bind(null,oc),p=Ts.bind(null,sc);function m(e,n){let r,i;Mc(e)?(r=t.getRecordMatcher(e),i=n):i=e;let a=t.addRoute(i,r);return l.value++,()=>{a(),l.value++}}function h(e){let n=t.getRecordMatcher(e);n&&(t.removeRoute(n),l.value++)}function g(){t.clearRoutes(),l.value++}function _(){return t.getRoutes().map(e=>e.record)}function v(e){return!!t.getRecordMatcher(e)}function y(e,a){if(l.value,typeof e==`string`){a||=e.startsWith(`/`)?yc:c.value;let r=uc(n,e,a.path),o=t.resolve({path:r.path},a),s=i.createHref(r.fullPath);return ws(r,o,{params:p(o.params),redirectedFrom:void 0,href:s})}a=ws({},a||(e.path!=null&&e.path.startsWith(`/`)&&!(`name`in e&&e.name)?yc:c.value));let o;if(e.path!=null)o=ws({},e,{path:uc(n,e.path,a.path).path});else{let t=ws({},e.params);for(let e in t)t[e]??delete t[e];o=ws({},e,{params:f(t)}),a.params=f(a.params)}let s=t.resolve(o,a),u=e.hash||``;s.params=d(p(s.params));let m=dc(r,ws({},e,{hash:nc(u),path:s.path})),h=i.createHref(m);return ws({fullPath:m,hash:u,query:r===Pc?Fc(e.query):e.query||{}},s,{redirectedFrom:void 0,href:h})}function b(e){return typeof e==`string`?uc(n,e,c.value.path):ws({},e)}function x(e,t){if(u!==e)return As(8,{from:t,to:e})}function S(e){return T(e)}function C(e){return S(ws(b(e),{replace:!0}))}function w(e,t){let n=e.matched[e.matched.length-1];if(n&&n.redirect){let{redirect:r}=n,i=typeof r==`function`?r(e,t):r;return typeof i==`string`&&(i=i.includes(`?`)||i.includes(`#`)?i=b(i):{path:i},i.params={}),ws({query:e.query,hash:e.hash,params:i.path==null?e.params:{}},i)}}function T(e,t){let n=u=y(e),i=c.value,a=e.state,o=e.force,s=e.replace===!0,l=w(n,i);if(l)return T(ws(b(l),{state:typeof l==`object`?ws({},a,l.state):a,force:o,replace:s}),t||n);let d=n;d.redirectedFrom=t;let f;return!o&&pc(r,i,n)&&(f=As(16,{to:d,from:i}),I(i,i,!0,!1)),(f?Promise.resolve(f):O(d,i)).catch(e=>js(e)?js(e,2)?e:ne(e):F(e,d,i)).then(e=>{if(e){if(js(e,2))return T(ws({replace:s},b(e.to),{state:typeof e.to==`object`?ws({},a,e.to.state):a,force:o}),t||d)}else e=A(d,i,!0,s,a);return k(d,i,e),e})}function E(e,t){let n=x(e,t);return n?Promise.reject(n):Promise.resolve()}function D(e){let t=ae.values().next().value;return t&&typeof t.runWithContext==`function`?t.runWithContext(e):e()}function O(e,t){let n,[r,i,s]=zc(e,t);n=Rc(r.reverse(),`beforeRouteLeave`,e,t);for(let i of r)i.leaveGuards.forEach(r=>{n.push(Lc(r,e,t))});let c=E.bind(null,e,t);return n.push(c),L(n).then(()=>{n=[];for(let r of a.list())n.push(Lc(r,e,t));return n.push(c),L(n)}).then(()=>{n=Rc(i,`beforeRouteUpdate`,e,t);for(let r of i)r.updateGuards.forEach(r=>{n.push(Lc(r,e,t))});return n.push(c),L(n)}).then(()=>{n=[];for(let r of s)if(r.beforeEnter){if(Ds(r.beforeEnter))for(let i of r.beforeEnter)n.push(Lc(i,e,t));else n.push(Lc(r.beforeEnter,e,t))}return n.push(c),L(n)}).then(()=>(e.matched.forEach(e=>e.enterCallbacks={}),n=Rc(s,`beforeRouteEnter`,e,t,D),n.push(c),L(n))).then(()=>{n=[];for(let r of o.list())n.push(Lc(r,e,t));return n.push(c),L(n)}).catch(e=>js(e,8)?e:Promise.reject(e))}function k(e,t,n){s.list().forEach(r=>D(()=>r(e,t,n)))}function A(e,t,n,r,a){let o=x(e,t);if(o)return o;let s=t===yc,l=Bs?history.state:{};n&&(r||s?i.replace(e.fullPath,ws({scroll:s&&l&&l.scroll},a)):i.push(e.fullPath,a)),c.value=e,I(e,t,n,s),ne()}let j;function ee(){j||=i.listen((e,t,n)=>{if(!oe.listening)return;let r=y(e),a=w(r,oe.currentRoute.value);if(a){T(ws(a,{replace:!0,force:!0}),r).catch(Es);return}u=r;let o=c.value;Bs&&n.delta&&Oc(Ec(o.fullPath,n.delta)),O(r,o).catch(e=>js(e,12)?e:js(e,2)?(T(ws(b(e.to),{force:!0}),r).then(e=>{js(e,20)&&!n.delta&&n.type===`pop`&&i.go(-1,!1)}).catch(Es),Promise.reject()):(n.delta&&i.go(-n.delta,!1),F(e,r,o))).then(e=>{e||=A(r,o,!1),e&&(n.delta&&!js(e,8)?i.go(-n.delta,!1):n.type===`pop`&&js(e,20)&&i.go(-1,!1)),k(r,o,e)}).catch(Es)})}let M=Ic(),N=Ic(),P;function F(e,t,n){ne(e);let r=N.list();return r.length?r.forEach(r=>r(e,t,n)):console.error(e),Promise.reject(e)}function te(){return P&&c.value!==yc?Promise.resolve():new Promise((e,t)=>{M.add([e,t])})}function ne(e){return P||(P=!e,ee(),M.list().forEach(([t,n])=>e?n(e):t()),M.reset()),e}function I(t,n,r,i){let{scrollBehavior:a}=e;if(!Bs||!a)return Promise.resolve();let o=!r&&kc(Ec(t.fullPath,0))||(i||!r)&&history.state&&history.state.scroll||null;return vn().then(()=>a(t,n,o)).then(e=>t===c.value&&e&&Tc(e)).catch(e=>t===c.value&&F(e,t,n))}let re=e=>i.go(e),ie,ae=new Set,oe={currentRoute:c,listening:!0,addRoute:m,removeRoute:h,clearRoutes:g,hasRoute:v,getRoutes:_,resolve:y,options:e,push:S,replace:C,go:re,back:()=>re(-1),forward:()=>re(1),beforeEach:a.add,beforeResolve:o.add,afterEach:s.add,onError:N.add,isReady:te,install(e){e.component(`RouterLink`,hl),e.component(`RouterView`,Sl),e.config.globalProperties.$router=oe,Object.defineProperty(e.config.globalProperties,"$route",{enumerable:!0,get:()=>H(c)}),Bs&&!ie&&c.value===yc&&(ie=!0,S(i.location).catch(e=>{}));let t={};for(let e in yc)Object.defineProperty(t,e,{get:()=>c.value[e],enumerable:!0});e.provide(Ps,oe),e.provide(Fs,Ft(t)),e.provide(Is,c);let n=e.unmount;ae.add(e),e.unmount=function(){ae.delete(e),ae.size<1&&(u=yc,j&&j(),j=null,c.value=yc,ie=!1,P=!1),n()}}};function L(e){return e.reduce((e,t)=>e.then(()=>D(t)),Promise.resolve())}return oe}var wl=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsCAYAAAB5fY51AAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAADzpJREFUeNrs3aF3HMcdB/B1Q8Lisj6RnllZ5CcSphMzq8xSZImV2foLbP0FtlChZBgUGQb5xBKglwtrUc5IYT2zBrU70Vyi2LUt63ZmZ3Y/n/fuyX4vubNmZ7/3m9nZ2aYBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYnluaYNy2tramV/662b5uf+B/Wbav+eov5+fnM62IwKLrUFqF0Xb8udnxx8xjmJ2tQk2YIbD4UDhtxjDajj83e/4nzePrLIbY3FFCYI03oEK1tBsDavcaQ7q+herrNAbYaRtgS0cRgTXskJrEcHpQQAXVRQX2PIbXwtFFYA2rkgohNR3orzm7El4qLwRWhUEVKqiHlQz3uh42HpnzQmDVEVS7MaimI2+KWQyuU70CgVVeUO21Px63r4nW+J1F+zpsg+tEUwgsBJXgQmDxwaAKQ75jQXWj4Nq3OFVgkSeoJjGoplpjLbMYXAtNIbDoPqjClb5HcfhHdw7b1zPLIQQWhn+GiQiskVVVj2NlRXrPmsuJedWWwOIjwyos/PxaVZXdPFZbFp4OyB80QdKwChXV98KqF+GL4vt4DFBh8YEhYJir2tUaRTiN1ZYhYuU+0QTJhoBTrVGMv7SvexsbG99dXFz8pDlUWDS/XgUMYXVbaxQpVFj3XUUUWMLq8taa40r/+Yv4CsIk9et3/HefNb/tvzVp6p2b23drj8Aac1g9aepYCLrarviH+HOx7grxuGJ/EoPs86aMbZmvIyx7eKL3CqyxhVWoqvYKDqgw/HnRXO6nvszUJmFIHIbH2/FnqQF20rbJvl4ssIRVf05jQM1Kub/uypbOq33nhRYCa8RhFYLpqKlgX/Qr4fWwKWcOTGgJLGGVqZo6qvWqV7yq+rCQqktoCSxhlerkai4njRcDadNQaT0uoV2FlsAaUliFE6rPpQuDCqpCg8uSB4ElrNYUhnwHY7mRN94t8LTp724BoSWwqj+BXjb5V7Av48lzOtJ2341fEn20+46dHgRWjSdNOFl+7OGksadT0+teYqHd77hhWmDVdsKE7WE2M58o7nd7+ziE4WHu+zTDYtu7Wr8c9sN6/0nyNHNYzeK3urB6Q2yTO7GNctmMfQAVVvFhtRu/0XNxb9v1j82TJu+9m/c9eVpglXxCTJrLnUJzDD9GPbG+5hfKccZjdNejxAwJS5XzRNgRVjcaIoY224ltmNpqB1kEVnHf3OFq1DTDR4VL5ndcOl8rtH5pw9iWqU3tD29IONah4DxWVi6Zd3PcwvEK6+RSXyAxNFRhjW4oKKy6r7SWcXiYutIyNBRYxXxL72YYCgqr+kNrGvsKhoS9DilSPz9QWA1neLiIQ0PHUoXVi0eJw2q1dEEHz1Np7Tdprx5Omvy3CqHCyjbRftfVwOzHdTMe15RfQibgVVjZPU4cVvvCqpdKax4rrVRWN2WjwspaXf2Y8CPsYNn/MU69Q+wdVZYKK2d1lUr4hj/QxXp30KS9cqjKUmFVX13ZAK6sY516A0ZVlgqr6urqUFiVIx6LQ1WWCqvWb9yUu4iGB5ju6FpFHvdQZU0TVdR2J1VhJfMo4fDAvFW5Uh2b2411WQIroQeGgoaGlfQpxhxY8T6wSaJhwTNdqnjPmjSr4CfuMRRYNX0THpjDqKLKWiYcGqqyEhvVpHucbP93grdetCfCHd2pqr7wY6JK+4++uFRYXdlL9L6HulJ1DivrY4wwsFKU7AuPNa9yaBiO2cKwUGCVOgQI5X+KPZJUV6qsqzZjX0NgrSXFFZwwV+GJN/U6bdJcMXS1UGCtbTvBe56YYK16WBiO3UklfQ0V1tqOdKHqHVXS1xhLYCVa0Dd3h/4gqqxwDOeV9DmBZTiouiLJsTQsFFg3luLqoMn24TitpM8JrJH8ntOO329msn1Qw8JlgmHhVMsKrI+2tbWVouO80HUG53klfU9gGQ5+fIWl6wzOrJK+J7AG7vOO329hz6tBDgvDMV0W3vcElgrrowkrVZYKS2BVE1hnus1gnRXe9wTWkH+5RDehqrCGa15JHxRYA9V5Zzk/P5/pNsOU6NgKLIHVW0muulJlGRYKrGS6fpSXxaLDtyy8DwqsAftzx+9nwn34zgrvgwJrwCYOMfqgwBqrmSZwjBFYqZg/QB8UWNXo+gqNSffhWxbeBwUW1+MeQscYgQUgsACBBSCwAAQWILAABFahtra2rKlxjBFYyXS9psaq5eHr+hjPNKnAui4r00FgjdZUEzjGCKxUFg4x+qDAqsWrjt9vW5cZvO3C+6DAGjDb3dL3MTaPKrCuzQMF6PsY2/1BYF3bous33Nramuo2w5To2C60rMC6lvPz8xSdRZWluuq7Dwosw8JrM/E+XNuF9z2BJbBUWPxqWnjfE1gj+B1/6Pj9Ju43G554TG8X3vcElgqriG9ihlddqbAE1sc7Pz+fJXjbv+o6g/Ogkr4nsEag644zbYcQFpEOZzgYjuVm4X2OEQVWitJ8V/cZjN1K+pzAGsnveZbgPR/qPoOR4li+0KzduzWisv+/Cd72joWB1feLSfvjx67ft+0Xt7SuCmsdp6osMh3DU80qsEocFu6ZfK+6ugrHbq+SvoYKa22hw5t8r9duk2bLIBWWwFpPnGtKceXmsW5UrRTHbm5eU2B15XmC9wy36uzpStUNB8Mxm1TSxxhpYJ1U9E1NfdVVyj7G2AKrLdXDdrUp5hdUWaqr4DT2MQRW8SX7U1cMqwircIyeVta3GGtgtd+AocJaJHjrcCI80qWK96hJc2VwEfsWAquab8LH9soquroKx+ZxZX0KgdU8a9I9fumpblWsVMdmGfsUAivJsDDV5HsQtp4xNCyvugrHZJro7U22C6zkDhO+t6HheIaCqfsSAuvXle8nid4+TOoeu2pYRFj9ciyadE/tPrGyXWANocoK3+rms/r3tEn7pCPVVUafjPmXv7i4WG5sbEwSdujN9v1ftZ9j98l+qqu99seThB8RqitXB1VY2auslBOmx+azegmrzTgUTGWpuhJY2cX5h6PEH/NSaGUPq5eJP+bI3JXA6ktYQ5Oy85mEzxdWqSfZm9hXrLsSWL1VWaG8P0j8MZux0hJaacPqZZN2kj04sO6qHzbK/32HD519mvhjwgT8jg5fbVjN2mO3o8VVWCXYb9JOwKu06g6rZewjCKwihoaLJs+VH6FVX1gFhybaDQnHOjRcfWOH4aF1Wjc7TqurgTmC31BQhTXqoWETT7RQaXnyzseH1W7GsAp94b5W798nmuBtcQX8v9o/fpnh4z4Nn9N+3q32c2da/1ph9aT98Y/Ydjn8TRVsSFjDiRHuQ8u5VUwIrPuuIL7zeIRq6utMw/WVZ+3xOND6AquWk+T7Js+E7u+GH+1Jotp6ewiYekHom8IzBu9q/XKYw/qwnSbPfNbKal7LQy1iVRUr3a8zh9UyHntUWNWdNDmvRr150uyP9eEGPVVVv4aVeSuBVfPJs9ekvfv/fcLw8GAsJ1D8gghV1bSnf0L4kjjR6wWW0FpPOIkGu3ixbd9Jc7mV8V6P/wxhJbAGdVId93xCDS64CgmqX9q1bVO33ggsoZVImNs6qvWKYtuOYcj3sH2VsHBWWAksoZVJqLTCJoSnpVddsZrajUE1KeSfJawEltDqseo6Kym8roTUdiHVlLASWEKrQOGq4iwG2CzXCvq4fmwaAyr8LHV7aGElsEYZWk+atA/q7DLAwuuH+HOxbhUWq6dJDKXP489a9q+3maLAGm1ohSrruNJ//qL5bU/7cBK/fsd/99mVMFoFVe2ElsAabWiF4U/uW0gQWqPhXsIOxeUFO/EEoB45HgtGB+yH1bGLi4ufNjY2vmr/+Jf4og5/Ck8Bb4/fC00hsMYWWv9pX1+1J0CYC7qnReqptISWwBpzcH3bngCh838RvsG1iNBCYNUyRPw0BhdCC4FV/BDxm/YkCAs4p42riLWEln32Bdaog2vRngTP2z/+3PS31xPXN22P16v2uLnqWwjrsHoSV4gfC64q2CNLYBGDaxqDa6I1Psoic5sJrQJYONqzsNi0fd1pLh/eutAi1wqq/SttlstxvP0KFRZXKq5wUjxWcf3foDp8s8rp4R7OHY9gE1i8HVyrTe6mI2+KEA5H73tyUOYtfjxRR2DxnpNxs/ltG+GxLIcIobDa/nl+zXYSWgKLgoLrdgytBwOuukI1FZZ9nN5k5wShJbAoM7wmV8Jrs/JfZ34lpBYdtI3QElhUUHltVzJsXA33zm5aSRUYWnfspSWwuNnJutqieLspY7vi1bbMIaDmOaqRGOIvM/7uNgAUWHR4Ak/jyXs7BtntBCfzPFYbZ/HnvM/L/0JLYDHcMFuZNB9e/7VsruyoWvKaJKElsKC2QBZaA+LWHAYtBkfOffZDMB5reYEF64TWfhzO5rAbr1RiSAg3Hh6uno6Ta+mHJ0sLLBBaAguEltAqnC2SGZ34YJBv2j/+PdNHhv3hX4enKGl9gQU3Da1XzeXtTDncsz+8wIJ1QmueObR2hZbAAqElsEBoCS2BBaWG1uv2j/cyhtaLMJem9QUW3CS0vg2PqG/y3Xf4ZbhaKbSuzzoseINdSwUWCC2hJbBAaAks4DK0vm7yXT20l9YH2F4G3m+/ybuX1su46SAqLLhRlWXXUoEFQktoCSwQWgNlDguu6cr+8LkCJATjUy0vsKCW0NqzP7whIaw7PLRrqcACoSW03s3Nz3BDV7Za/rJ9fZrhI8NWy7fbz/1GYAE3Da3vmny38Hwx5r20BBasH1oLGwAKLKgptOxaKrBAaAktgQVDCq0f2s/9p8ACbhpaYcnQNNNH3hvLVsvWYUEiPWwAePf8/Hwx5DZ1aw4kEhd5nmT6uLB4dfC38KiwYFiV1t0hb7OswoJhVVoPDAmBLkIrR+UzFVhAF3YyhNbmkBtQYEG+KmuZKbQEFiC0BBYIrS4NOggFFvQXWveb7rdangksIEVoLZru94d/LrCAVKE17zC0ZkNeNCqwYDihFf7fwe/3LrCg/tD6ZRJ/6Dc+CywoM7Q+JngWMaxGsUzCflhQkPhQizBx/nP7mjTvfoRYCKqjMAwcQ2W1YrcGKFh89uH0SnCF4d9sLBUVAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAGPxPgAEAc+PiJNCG+nkAAAAASUVORK5CYII=`,Tl=`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAASwAAAEsAgMAAAAEE2bmAAAADFBMVEX////MzMzMzMzMzMybt6bAAAAAA3RSTlMAT6vMk+10AAAD3ElEQVR42u1bu3HbQBAlwBkhQICMiQOUgBKAEpzIgZtQCUQJDpzQuWOVAJYAd8BABTBgQGtIwDaJASnyPrt7b0a0uC/UgA+4d7vv7vZWk4lCoVAoFAqFQqFQKIx4XCweMUyz5/4vXr8DqL72A34GU33qR7wEUj30Z/gWRBU151xdFcL11L/Bb9QIA0c5v+Tai6mS/got7LPkHxb3BtQyrsLEtZXFVm+EKMZSM9cKpLw0Xi1DFA0ytXGtglMxZJDWIQoGeZ4/r4sfzyF5dArU7uD0s0YeruNPu8FnHk5/EefiaFkzaU6OEbE5/S0XRkVhsPjR/LcyuVamj+1E0dWZ31BJouvFvPCyIiw3f0B0PSF+lBaRhynZCaRvLWPv+JHaWV9Ss6XfWuOOIX5m/cXwljU76itr4DEif27/QcFdvh0DGfKIO43GyZoyJzJxvbvhTWTm0rfkTWThSrqMN5GlaxgJLyMbl0lFvIx0P91wgiJ2K1JwgmLq9rujTy4561nrjr4VJ7xqtwRrTnhV7jVqywivzuMiO4bj7Dzv2jNCdeNZ8DpGqK59c8NY/1ufJVX0UF36HqjpXJXvw0mBn3jloDtr6p2mhpxEmTcUS3IS5d4UKcj7Jv+TOTkhC+8IMjJX6VU2JSf33DvjCTm5kVyNN6qnZKNovNkWk7n8LhCRTQfIRXmQamARQYyGyBVTuep34NoTwvk/5ppSuZZErh3BlpTrvrhA8XUP+XirXoj0e+Q6dKtrLXQ/gdzn3OpeDrlfRe6jkft75LkDeR5CntOQ58cEeK6NgedtZB0AWZ+A1k2Q9Rxfnalh1JlySv2LeOWBrMsh64XIOiayvoqs+0Lr0cg6ubN+n/Pq985yf8G7V0DedyDvYZD3Q657q5J7b4W8T0Pe8yHvH5H3osj7Wug9MvJ+G3nvjuwHQPYpQPsnkH0dyH4TZB+Mqz+HzeXoG6Ku2VcRZsKa+2FPdi52E1Jq52IL5hpkDRzkCjjILXCQbMHMfY/CNrfYzsVvF51buTaTkDwa8Evcemroq51Lmx8N/b6FVDBDH3IqTG9Tf3Qs79W97ttuuJu56+V1XHgLmR8ecNnnnga0117238eC7ckZ3v5fgDS9HSm/RHBlIYKZTwtbBFeEFKwM6iw3bkAhgiVSP7QLtocIJvZDu2DthxasAQqGTO8UKFigHxoFQ/phDRRsjeBC+iFUsFv1w3taQD62H97qAnLjfgjdH1ZAwWqgYBCuCXCRHATDcGVArhioVwTkOvphheHKYXF/XEB2IK4I5RODYC2KKwV59AFfPk8UCoVCoVAoFAqFQvEPfwDZfFjAnNz0OQAAAABJRU5ErkJggg==`,El=`https://siatube.com`;Object.freeze([El]);var Dl=new TextEncoder;function Ol(e,t){return e>>>t|e<<32-t}var kl=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function Al(e){let t=typeof e==`string`?Dl.encode(e):new Uint8Array(e),n=t.length*8,r=Math.ceil((t.length+9)/64)*64,i=new Uint8Array(r);i.set(t),i[t.length]=128;let a=new DataView(i.buffer);a.setUint32(r-8,Math.floor(n/4294967296)),a.setUint32(r-4,n>>>0);let o=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),s=new Uint32Array(64);for(let e=0;e<r;e+=64){for(let t=0;t<16;t+=1)s[t]=a.getUint32(e+t*4);for(let e=16;e<64;e+=1){let t=s[e-15],n=s[e-2],r=Ol(t,7)^Ol(t,18)^t>>>3,i=Ol(n,17)^Ol(n,19)^n>>>10;s[e]=s[e-16]+r+s[e-7]+i>>>0}let[t,n,r,i,c,l,u,d]=o;for(let e=0;e<64;e+=1){let a=Ol(c,6)^Ol(c,11)^Ol(c,25),o=c&l^~c&u,f=d+a+o+kl[e]+s[e]>>>0,p=(Ol(t,2)^Ol(t,13)^Ol(t,22))+(t&n^t&r^n&r)>>>0;d=u,u=l,l=c,c=i+f>>>0,i=r,r=n,n=t,t=f+p>>>0}o[0]=o[0]+t>>>0,o[1]=o[1]+n>>>0,o[2]=o[2]+r>>>0,o[3]=o[3]+i>>>0,o[4]=o[4]+c>>>0,o[5]=o[5]+l>>>0,o[6]=o[6]+u>>>0,o[7]=o[7]+d>>>0}let c=new Uint8Array(32),l=new DataView(c.buffer);return o.forEach((e,t)=>l.setUint32(t*4,e)),c}function jl(e,t){if(!Number.isInteger(t)||t<0||t>e.length*8)return!1;let n=Math.floor(t/8);for(let t=0;t<n;t+=1)if(e[t]!==0)return!1;let r=t%8;return r===0||!(e[n]&255<<8-r)}function Ml(e,t,n,r=1){return jl(Al(`v${r}:${e}:${t}`),n)}var Nl=`siatube.guard.session.v1`,Pl=864e5,Fl=`siatube-guard-v1`,Il=/^[A-Za-z0-9_-]{43}$/,Ll=[`guard_sid`,`challenge_id`,`counter`],Rl=null,zl=null;function Bl(e){return typeof e==`string`&&Il.test(e)}function Vl(e,t=Date.now()){return!e||typeof e!=`object`||e.version!==1||!Bl(e.sessionId)||!Number.isFinite(e.expiresAt)||e.expiresAt<=t?null:{version:1,sessionId:e.sessionId,expiresAt:e.expiresAt,verifiedUntil:Number.isFinite(e.verifiedUntil)?e.verifiedUntil:0}}function Hl(){try{return globalThis.localStorage||null}catch{return null}}function Ul(){try{Hl()?.removeItem?.(Nl)}catch{}}function Wl(e=Date.now()){let t=null,n=!1,r=!1,i=!1;try{let e=Hl()?.getItem?.(Nl);if(n=e!=null,e)try{t=JSON.parse(e)}catch{i=!0}}catch{r=!0}let a=Vl(t,e);if(a)return Rl=a,{...a};if(n||i)return Rl=null,r||Ul(),null;let o=Vl(Rl,e);return o||(Rl=null),o?{...o}:null}function Gl(e){try{zl?.postMessage(e)}catch{}}function Kl(e,{broadcast:t=!0}={}){let n=Vl(e);if(!n)return ql({broadcast:t}),null;Rl=n;try{Hl()?.setItem?.(Nl,JSON.stringify(n))}catch{}return t&&Gl(n),{...n}}function ql({broadcast:e=!0}={}){Rl=null,Ul(),e&&Gl(null)}function Jl(e,{now:t=Date.now(),renew:n=!1}={}){if(!e||!Bl(e.sessionId))return Wl(t);let r=Wl(t),i=r?.sessionId!==e.sessionId,a=Number(e.verifiedUntil)*1e3;return Kl({version:1,sessionId:e.sessionId,expiresAt:i||n||!r?t+Pl:r.expiresAt,verifiedUntil:Number.isFinite(a)&&a>0?a:i?0:r?.verifiedUntil||0})}function Yl(){try{return globalThis.location?.origin||`https://siatube.com`}catch{return`https://siatube.com`}}function Xl(e,t){let n=new URL(e,Yl());return Bl(t)?n.searchParams.set(`guard_sid`,t):n.searchParams.delete(`guard_sid`),n.toString()}function Zl(e){try{let t=new URL(e,Yl());for(let e of Ll)t.searchParams.delete(e);return t.toString()}catch{return`[invalid URL]`}}function Ql(e){if(!e||typeof e!=`object`||Array.isArray(e))return e;let t=[`sessionId`,`guard_sid`,`challengeId`,`challenge_id`,`counter`];if(!t.some(t=>Object.prototype.hasOwnProperty.call(e,t)))return e;let n={...e};for(let e of t)delete n[e];return n}function $l(){if(typeof window<`u`){try{window.addEventListener(`storage`,e=>{if(e?.key===`siatube.guard.session.v1`){if(!e.newValue)Rl=null;else try{Rl=Vl(JSON.parse(e.newValue))}catch{Rl=null}}})}catch{}try{typeof BroadcastChannel==`function`&&(zl=new BroadcastChannel(Fl),zl.addEventListener(`message`,e=>{let t=Vl(e?.data);t?Kl(t,{broadcast:!1}):ql({broadcast:!1})}))}catch{}}}$l();var eu=`modulepreload`,tu=function(e,t){return new URL(e,t).href},nu={},ru=function(e){return e.pathname.endsWith(`.css`)},iu=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},au=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=tu(t,n);let r=s(t),i=ru(r);return iu(nu,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:eu,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{t.addEventListener(`load`,e),t.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${r}`)))})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})};function ou(e){let t;try{if(t=cu&&(self.URL||self.webkitURL).createObjectURL(cu),!t)throw``;let n=new Worker(t,{name:e?.name});return n.addEventListener(`error`,()=>{(self.URL||self.webkitURL).revokeObjectURL(t)}),n}catch{return new Worker(`data:text/javascript;charset=utf-8,`+encodeURIComponent(su),{name:e?.name})}}var su,cu,lu=t((()=>{su="(function(){let e=new TextEncoder;function t(e,t){return e>>>t|e<<32-t}let n=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function r(r){let i=typeof r==`string`?e.encode(r):new Uint8Array(r),a=i.length*8,o=Math.ceil((i.length+9)/64)*64,s=new Uint8Array(o);s.set(i),s[i.length]=128;let c=new DataView(s.buffer);c.setUint32(o-8,Math.floor(a/4294967296)),c.setUint32(o-4,a>>>0);let l=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),u=/* @__PURE__ */ new Uint32Array(64);for(let e=0;e<o;e+=64){for(let t=0;t<16;t+=1)u[t]=c.getUint32(e+t*4);for(let e=16;e<64;e+=1){let n=u[e-15],r=u[e-2],i=t(n,7)^t(n,18)^n>>>3,a=t(r,17)^t(r,19)^r>>>10;u[e]=u[e-16]+i+u[e-7]+a>>>0}let[r,i,a,o,s,d,f,p]=l;for(let e=0;e<64;e+=1){let c=t(s,6)^t(s,11)^t(s,25),l=s&d^~s&f,m=p+c+l+n[e]+u[e]>>>0,h=(t(r,2)^t(r,13)^t(r,22))+(r&i^r&a^i&a)>>>0;p=f,f=d,d=s,s=o+m>>>0,o=a,a=i,i=r,r=m+h>>>0}l[0]=l[0]+r>>>0,l[1]=l[1]+i>>>0,l[2]=l[2]+a>>>0,l[3]=l[3]+o>>>0,l[4]=l[4]+s>>>0,l[5]=l[5]+d>>>0,l[6]=l[6]+f>>>0,l[7]=l[7]+p>>>0}let d=/* @__PURE__ */ new Uint8Array(32),f=new DataView(d.buffer);return l.forEach((e,t)=>f.setUint32(t*4,e)),d}function i(e,t){if(!Number.isInteger(t)||t<0||t>e.length*8)return!1;let n=Math.floor(t/8);for(let t=0;t<n;t+=1)if(e[t]!==0)return!1;let r=t%8;return r===0||!(e[n]&255<<8-r)}function a(e,t,n,a=1){return i(r(`v${a}:${e}:${t}`),n)}let o=/* @__PURE__ */ new Set;self.addEventListener(`message`,e=>{let t=e.data||{};if(t.type===`cancel`){o.add(t.requestId);return}let{requestId:n,nonce:r,difficultyBits:i,version:s,expiresAt:c}=t;try{for(let e=0;e<=2**53-1;e+=1){if(!(e&4095)){if(o.delete(n))return;if(Date.now()>=c-2e3){self.postMessage({requestId:n,code:`LOCAL_CHALLENGE_EXPIRED`});return}}if(a(r,e,i,s)){self.postMessage({requestId:n,counter:e});return}}self.postMessage({requestId:n,code:`COUNTER_EXHAUSTED`})}catch{self.postMessage({requestId:n,code:`POW_FAILED`})}})})();",cu=typeof self<`u`&&self.Blob&&new Blob([`(self.URL || self.webkitURL).revokeObjectURL(self.location.href);`,su],{type:`text/javascript;charset=utf-8`})})),uu=n({createGuardWorker:()=>du});function du(){return new ou}var fu=t((()=>{lu()})),pu=`/api/__guard/challenge`,mu=`/api/__guard/verify`,hu=`/api/__guard/status`,gu=`siatube-guard-challenge-v1`,_u=`siatube-guard-progress`,vu=/^[A-Za-z0-9_-]{22}$/,yu=null,bu=0,xu=class extends Error{constructor(e,{code:t=`GUARD_ERROR`,status:n=null,retryable:r=!1,cause:i}={}){super(e),this.name=t===`ABORTED`?`AbortError`:`GuardError`,this.code=t,this.status=Number.isFinite(n)?n:null,this.retryable=r,i!==void 0&&(this.cause=i)}};function Su(e,t){let n=e?.payload,r=typeof n?.code==`string`?n.code:t;return new xu(r===`RATE_LIMITED`?`アクセスが集中しています。しばらく待ってから再試行してください。`:`接続の認証に失敗しました。もう一度お試しください。`,{code:r,status:e?.status,retryable:r===`INTERNAL_GUARD_ERROR`})}function Cu(e){return new xu(`Request was aborted`,{code:`ABORTED`,cause:e?.reason})}function wu(e,t){return t?.aborted?Promise.reject(Cu(t)):new Promise((n,r)=>{let i=(e,n)=>{t?.removeEventListener?.(`abort`,o),e(n)},a=setTimeout(()=>i(n),Math.max(0,e)),o=()=>{clearTimeout(a),i(r,Cu(t))};t?.addEventListener?.(`abort`,o,{once:!0})})}function Tu(e){return new URL(e,El).toString()}function Eu(e,t){return Jl(e?.payload,t)}async function Du(e,t,n){let r;try{r=await e(t,{signal:n,cache:`no-store`})}catch(e){throw n?.aborted||e?.name===`AbortError`||e?.code===`ABORTED`?e:new xu(`接続の認証中に通信できませんでした。`,{code:typeof e?.code==`string`?e.code:`GUARD_NETWORK_ERROR`,status:e?.status,retryable:!1})}if(Eu(r),r.status===429&&r.payload?.code===`RATE_LIMITED`){let i=Number(r.payload.retryAfter);if(Number.isFinite(i)&&i>=0){ku(`rate-limited`,Math.ceil(i)),await wu(i*1e3+Math.floor(Math.random()*251),n);try{r=await e(t,{signal:n,cache:`no-store`})}catch(e){throw n?.aborted||e?.name===`AbortError`||e?.code===`ABORTED`?e:new xu(`接続の認証中に通信できませんでした。`,{code:typeof e?.code==`string`?e.code:`GUARD_NETWORK_ERROR`,status:e?.status,retryable:!1})}Eu(r)}}return r}function Ou(e){if(!e?.ok)throw Su(e,`CHALLENGE_FAILED`);let t=e.payload,n=Number(t?.expiresAt)*1e3;if(!t||t.version!==1||!Bl(t.sessionId)||Wl()?.sessionId!==t.sessionId||!vu.test(t.challengeId||``)||typeof t.nonce!=`string`||t.nonce.length===0||!Number.isInteger(t.difficultyBits)||t.difficultyBits<0||t.difficultyBits>256||!Number.isFinite(n)||n<=Date.now()+2e3)throw new xu(`接続の認証情報が正しくありません。`,{code:`INVALID_CHALLENGE`});return{...t,expiresAt:n}}function ku(e,t=null){try{typeof window<`u`&&typeof CustomEvent==`function`&&window.dispatchEvent(new CustomEvent(_u,{detail:{state:e,retryAfter:t}}))}catch{}}async function Au(e,t){for(let n=0;n<=2**53-1;n+=1){if(!(n&4095)){if(t?.aborted)throw Cu(t);if(Date.now()>=e.expiresAt-2e3)throw new xu(`Challenge expired before it could be solved`,{code:`LOCAL_CHALLENGE_EXPIRED`});await new Promise(e=>setTimeout(e,0))}if(Ml(e.nonce,n,e.difficultyBits,e.version))return n}throw new xu(`No valid proof could be found`,{code:`COUNTER_EXHAUSTED`})}async function ju(e,{signal:t,workerFactory:n}={}){if(t?.aborted)return Promise.reject(Cu(t));if(typeof Worker!=`function`)return Au(e,t);if(!n){let{createGuardWorker:e}=await au(async()=>{let{createGuardWorker:e}=await Promise.resolve().then(()=>(fu(),uu));return{createGuardWorker:e}},void 0,import.meta.url);n=e}if(t?.aborted)throw Cu(t);return new Promise((r,i)=>{let a=n(),o=`${Date.now().toString(36)}-${(bu+=1).toString(36)}`,s=!1,c=()=>{t?.removeEventListener?.(`abort`,u),a.removeEventListener?.(`message`,f),a.removeEventListener?.(`error`,d),a.terminate?.()},l=(e,t)=>{s||(s=!0,c(),e(t))},u=()=>{try{a.postMessage({type:`cancel`,requestId:o})}catch{}l(i,Cu(t))},d=e=>l(i,new xu(`Proof of work failed`,{code:`POW_FAILED`,cause:e})),f=e=>{e?.data?.requestId===o&&(Number.isSafeInteger(e.data.counter)&&e.data.counter>=0?l(r,e.data.counter):l(i,new xu(`Proof of work failed`,{code:e.data.code||`POW_FAILED`})))};t?.addEventListener?.(`abort`,u,{once:!0}),a.addEventListener(`message`,f),a.addEventListener(`error`,d),a.postMessage({requestId:o,nonce:e.nonce,difficultyBits:e.difficultyBits,version:e.version,expiresAt:e.expiresAt})})}async function Mu(e,t){let n=Wl();if(!n)return!1;let r=await Du(e,Xl(Tu(hu),n.sessionId),t);return Eu(r),r.ok&&r.payload?.verified===!0}async function Nu({send:e,signal:t,solve:n=ju}){for(let r=0;r<2;r+=1){if(t?.aborted)throw Cu(t);let i=Wl(),a=await Du(e,Xl(Tu(pu),i?.sessionId),t);Eu(a,{renew:!0});let o=Ou(a),s=Wl()?.sessionId,c=await n(o,{signal:t}),l=new URL(mu,El);l.searchParams.set(`guard_sid`,s),l.searchParams.set(`challenge_id`,o.challengeId),l.searchParams.set(`counter`,String(c));let u=await Du(e,l.toString(),t);if(Eu(u),u.ok&&u.payload?.ok===!0){let e=Number(u.payload.verifiedUntil)*1e3;if(!Bl(u.payload.sessionId)||!Number.isFinite(e)||e<=Date.now())throw new xu(`接続の認証結果が正しくありません。`,{code:`INVALID_VERIFY_RESPONSE`});Jl(u.payload);return}if(u.payload?.code!==`CHALLENGE_EXPIRED`||r===1)throw Su(u,`VERIFY_FAILED`)}}async function Pu(e){let t=setTimeout(()=>ku(`working`),250);try{let t=globalThis.navigator?.locks;t&&typeof t.request==`function`?await t.request(gu,async()=>{await Mu(e.send,e.signal)||await Nu(e)}):await Nu(e)}finally{clearTimeout(t),ku(`idle`)}}function Fu(e){return yu||(yu=Pu(e).finally(()=>{yu=null}),yu)}var Iu=`https://siatube.com`;function Lu(e){try{let t=new URL(e);return t.origin===Iu&&t.pathname.startsWith(`/api/`)}catch{return!1}}function Ru(e){return e?.status===403&&e?.payload?.code===`CHALLENGE_REQUIRED`}function zu(e){return Xl(e,Wl()?.sessionId)}async function Bu(e,{send:t,signal:n}){if(!Lu(e))return t(e,{signal:n});let r=await t(zu(e),{signal:n});return Jl(r?.payload),Ru(r)&&(await Fu({send:t,signal:n}),r=await t(zu(e),{signal:n}),Jl(r?.payload)),r}var Vu={DEFAULT_PLAYBACK:`defaultPlaybackMode`,AUTOPLAY_ENABLED:`yt_autoplay_enabled_v1`,AMBIENT_LIGHT_ENABLED:`yt_ambient_light_enabled_v1`,SHORT_VIDEO_FILTER_ENABLED:`shortVideoFilterEnabled`,SHORT_VIDEO_FILTER_MINUTES:`shortVideoFilterMinutes`,DARK_MODE:`darkMode`,DISPLAY_MODE:`displayMode`,DISABLE_TIMEOUTS:`disableTimeouts`,PREFERRED_QUALITY:`preferredQuality`},Hu={DEFAULT_PLAYBACK_MODE:`1`,AUTOPLAY_ENABLED:!0,AMBIENT_LIGHT_ENABLED:!0,SHORT_VIDEO_MINUTES:4,PREFERRED_QUALITY:`auto`},Uu=`yt-autoplay-setting-changed`,Wu=`yt-ambient-light-setting-changed`;function Gu(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch(t){console.error(`safeSetItem error [${e}]`,t)}}function Ku(e,t=null){try{let n=localStorage.getItem(e);if(n===null)return t;try{return JSON.parse(n)}catch{return n}}catch(n){return console.error(`safeGetItem error [${e}]`,n),t}}function qu(e,t,n=3650){let r=new Date(Date.now()+n*24*60*60*1e3).toUTCString();document.cookie=`${e}=${encodeURIComponent(t)}; expires=${r}; path=/`}function Ju(e){try{let t=document.cookie.split(`; `).find(t=>t.startsWith(`${e}=`));return t?decodeURIComponent(t.split(`=`)[1]||``):null}catch(t){return console.error(`getCookie error [${e}]`,t),null}}let kazuPlaybackSessionMode=null;function Yu(e){const value=String(e);if(!["1","2","3","mp4"].includes(value))return;try{localStorage.setItem(Vu.DEFAULT_PLAYBACK,JSON.stringify(value));kazuPlaybackSessionMode=null}catch{kazuPlaybackSessionMode=value}try{qu("StreamType",value,3650)}catch{}try{window.dispatchEvent(new CustomEvent("kazu-playback-mode-changed",{detail:{mode:value}}))}catch{}}function Xu(){try{if(kazuPlaybackSessionMode)return kazuPlaybackSessionMode;let e=Ku(Vu.DEFAULT_PLAYBACK,null);if(["1","2","3","mp4"].includes(String(e)))return String(e);let t=Ju("StreamType");return ["1","2","3","mp4"].includes(t)?(Gu(Vu.DEFAULT_PLAYBACK,String(t)),t):Hu.DEFAULT_PLAYBACK_MODE}catch(e){return Hu.DEFAULT_PLAYBACK_MODE}}function Zu(e){let t=!!e;try{localStorage.setItem(Vu.AUTOPLAY_ENABLED,t?`1`:`0`)}catch(e){console.error(`saveAutoplay error`,e)}try{window.dispatchEvent(new CustomEvent(Uu,{detail:{enabled:t}}))}catch{}}function Qu(){try{let e=Ku(Vu.AUTOPLAY_ENABLED,null);return e==null?Hu.AUTOPLAY_ENABLED:e===!0||e===1||e===`1`}catch(e){return console.error(`loadAutoplay error`,e),Hu.AUTOPLAY_ENABLED}}function $u(e){let t=!!e;try{localStorage.setItem(Vu.AMBIENT_LIGHT_ENABLED,t?`1`:`0`)}catch(e){console.error(`saveAmbientLight error`,e)}try{window.dispatchEvent(new CustomEvent(Wu,{detail:{enabled:t}}))}catch{}}function ed(){let e=Ku(Vu.AMBIENT_LIGHT_ENABLED,null);return e==null?Hu.AMBIENT_LIGHT_ENABLED:e===!0||e===1||e===`1`}function td(e,t){try{Gu(Vu.SHORT_VIDEO_FILTER_ENABLED,!!e),Gu(Vu.SHORT_VIDEO_FILTER_MINUTES,Number(t)),window.__autoplayDurationFilter={enabled:!!e,minutes:Number(t),maxSeconds:Number(t)*60},console.log(`[settings] saveShortVideoFilter:`,window.__autoplayDurationFilter)}catch(e){console.error(`saveShortVideoFilter error`,e)}}function nd(){try{let e=Ku(Vu.SHORT_VIDEO_FILTER_ENABLED,null),t=Ku(Vu.SHORT_VIDEO_FILTER_MINUTES,null),n={enabled:e!==null&&!!e,minutes:t===null?Hu.SHORT_VIDEO_MINUTES:Number(t)};return window.__autoplayDurationFilter={enabled:n.enabled,minutes:n.minutes,maxSeconds:n.minutes*60},console.log(`[settings] loadShortVideoFilter:`,window.__autoplayDurationFilter),n}catch(e){return console.error(`loadShortVideoFilter error`,e),{enabled:!1,minutes:Hu.SHORT_VIDEO_MINUTES}}}function rd(e){try{let t=String(e||`device`);Gu(Vu.DISPLAY_MODE,t)}catch(e){console.error(`saveDisplayMode error`,e)}}function id(){try{let e=Ku(Vu.DISPLAY_MODE,null);if(e!=null&&e!==``)return String(e);let t=Ku(Vu.DARK_MODE,null);return t==null?`device`:t?`dark`:`light`}catch(e){return console.error(`loadDisplayMode error`,e),`device`}}function ad(e){try{Gu(Vu.DISABLE_TIMEOUTS,!!e)}catch(e){console.error(`saveDisableTimeouts error`,e)}}function od(e){try{let t=String(e||Hu.PREFERRED_QUALITY);Gu(Vu.PREFERRED_QUALITY,t)}catch(e){console.error(`savePreferredQuality error`,e)}}function sd(){try{let e=Ku(Vu.PREFERRED_QUALITY,null);return e!=null&&e!==``?String(e):Hu.PREFERRED_QUALITY}catch(e){return console.error(`loadPreferredQuality error`,e),Hu.PREFERRED_QUALITY}}function cd(){try{let e=Ku(Vu.DISABLE_TIMEOUTS,null);return e==null||!!e}catch(e){return console.error(`loadDisableTimeouts error`,e),!0}}function ld(e){try{let t=String(e||`device`);return t===`device`?typeof window<`u`&&window.matchMedia?window.matchMedia(`(prefers-color-scheme: dark)`).matches:!1:t===`dark`}catch(e){return console.error(`computeIsDarkFromMode error`,e),!1}}var ud=`https://img.youtube.com`,dd=`https://siatube-web.online`,fd=`dQw4w9WgXcQ`,pd=/^[A-Za-z0-9_-]{11}$/,md=3e3,hd=3e5,gd=3e4,_d=new Map,vd=`youtube`;function yd(e){let t=Error(`Thumbnail selection was aborted`,{cause:e?.reason});return t.name=`AbortError`,t.code=`ABORTED`,t}function bd(e){if(e?.aborted)throw yd(e)}function xd(){let e=Wl();return e?.verifiedUntil>Date.now()?e:null}function Sd(e,t=xd()){if(!t)return``;let n=new URL(dd);return n.searchParams.set(`token`,e),n.searchParams.set(`guard_sid`,t.sessionId),n.toString()}function Cd(e,t){return t?(bd(t),new Promise((n,r)=>{let i=()=>{t.removeEventListener(`abort`,i),r(yd(t))};t.addEventListener(`abort`,i,{once:!0}),e.then(e=>{t.removeEventListener(`abort`,i),t.aborted?r(yd(t)):n(e)},e=>{t.removeEventListener(`abort`,i),r(e)})})):e}function wd(e,t){bd(t);let n=Date.now();for(let[e,t]of _d)t.expiresAt<=n&&_d.delete(e);let r=_d.get(e);return r||(r={expiresAt:1/0,promise:null},r.promise=new Promise(t=>{let n,i,a=!1,o=e=>{a||(a=!0,clearTimeout(i),n&&(n.onload=null,n.onerror=null,n.removeAttribute?.(`src`)),t(e))};r.cancel=()=>o(!1);try{n=new globalThis.Image,n.referrerPolicy=`no-referrer`,n.onload=()=>o(n.naturalWidth>0&&n.naturalHeight>0),n.onerror=()=>o(!1),i=setTimeout(()=>o(!1),md),n.src=e}catch{o(!1)}}).then(e=>(r.expiresAt=Date.now()+(e?hd:gd),e)),_d.set(e,r)),Cd(r.promise,t)}async function Td({signal:e}={}){bd(e);let t=xd();return!t||typeof globalThis.Image!=`function`?!1:wd(Sd(fd,t),e)}async function Ed({signal:e}={}){return bd(e),vd=typeof globalThis.Image==`function`?await wd(`${ud}/vi/${fd}/default.jpg`,e)?`youtube`:xd()?await Td({signal:e})?`url`:`txt`:`url`:`txt`}function Dd(e){if(e.origin===dd){let t=e.searchParams.get(`token`);return pd.test(t||``)?t:``}if(e.hostname===`img.youtube.com`||/^(?:i|i[1-4])\.ytimg\.com$/.test(e.hostname)){let t=e.pathname.match(/^\/vi(?:_webp)?\/([^/]+)\//)?.[1];return pd.test(t||``)?t:``}return``}function Od(e,t){return t===`url`?Sd(e):t===`youtube`?`${ud}/vi/${e}/sddefault.jpg`:``}function embeddedThumbnailSource(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return "";
  for (const candidate of [value.base64, value.data, value.url]) {
    const normalized = normalizeKazuEmbeddedRaster(candidate);
    if (normalized) return normalized;
  }
  return "";
}

/** Turn API thumbnail IDs/base64/URLs into browser image sources. */
function kd(value, mode = vd) {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return embeddedThumbnailSource(value) || (typeof value.url === "string" ? kd(value.url, mode) : "");
  }
  if (typeof value !== "string" || !value.trim()) return "";
  const source = value.trim();
  if (pd.test(source)) return Od(source, mode);
  const embedded = normalizeKazuEmbeddedRaster(source);
  if (embedded) return embedded;
  if (/^data:image\//i.test(source)) return source;
  try {
    const url = new URL(source);
    const id = Dd(url);
    if (id && (mode === "youtube" || mode === "url")) {
      if (mode === "youtube" && url.origin !== dd) {
        url.protocol = "https:";
        url.host = new URL(ud).host;
        url.searchParams.delete("guard_sid");
        return url.toString();
      }
      return Od(id, mode);
    }
    // A saved proxy reference must always use the current verified session.
    if (url.origin === dd && id) return Od(id, mode);
    return source;
  } catch {}
  if (source.length % 4 === 0 && /^[A-Za-z0-9+/]+={0,2}$/.test(source)) {
    return `data:image/jpeg;base64,${source}`;
  }
  return source;
}

function Ad(e){if(typeof e!=`string`)return``;try{let t=new URL(e);return t.origin===dd?Dd(t):t.searchParams.has(`guard_sid`)?(t.searchParams.delete(`guard_sid`),t.toString()):e}catch{return e}}function jd(value, mode) {
  if (typeof value === "string") return [{ url: kd(value, mode) }];
  if (Array.isArray(value)) {
    return value.map((item) => typeof item === "string"
      ? { url: kd(item, mode) }
      : jd(item, mode));
  }
  if (!value || typeof value !== "object") return value;
  const embedded = embeddedThumbnailSource(value);
  if (embedded) return { ...value, url: embedded };
  return Object.fromEntries(Object.entries(value).map(([key, item]) => [
    key,
    key === "url" ? kd(item, mode)
      : item && typeof item === "object" ? jd(item, mode) : item,
  ]));
}

/** Normalize only thumbnail fields, leaving icons, links and continuation data intact. */
function Md(payload, { mode } = {}) {
  if (mode) vd = mode;
  const selectedMode = mode || vd;
  const visit = (value) => {
    if (Array.isArray(value)) return value.map(visit);
    if (!value || typeof value !== "object") return value;
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [
      key,
      (key === "thumbnail" || key === "thumbnailUrl") && (typeof item === "string" || (item && typeof item === "object" && !Array.isArray(item)))
        ? kd(item, selectedMode)
        : key === "thumbnails" ? jd(item, selectedMode) : visit(item),
    ]));
  };
  return visit(payload);
}

var Nd=`requestProxyUrl`,Pd=`requestProxyJsonpEnabled`,Fd=`https://siatube.com/`,Id=`requestProxyHealth.v2`,Ld=`requestProxyHealth.v1`,Rd=`requestProxyLoadFailures.v1`,zd=864e5,Bd=18e5,Vd=15e3,Hd=3e5,Ud=5,Wd=`request-proxy-health-change`,Gd=`request-proxy-config-change`,Kd=new Map,qd=0;function Jd(e,t,n){try{let r=globalThis[e];if(!r||typeof r.getItem!=`function`)return n;let i=r.getItem(t);if(i===null)return n;try{return JSON.parse(i)}catch{return i}}catch{return n}}function Yd(e,t,n){try{let r=globalThis[e];if(!r||typeof r.setItem!=`function`)return;r.setItem(t,JSON.stringify(n))}catch(e){console.error(`requestProxy: failed to save ${t}`,e)}}function Xd(e,t){try{globalThis[e]?.removeItem?.(t)}catch(e){console.error(`requestProxy: failed to remove ${t}`,e)}}function Zd(e,t){return Jd(`localStorage`,e,t)}function Qd(e,t){Yd(`localStorage`,e,t)}function $d(e){let t=typeof e==`function`?e():e;return Number.isFinite(t)?t:Date.now()}const KAZU_DEFAULT_PROXY_URL = "https://script.google.com/macros/s/AKfycbwGwtBr4xx4pCODEB7E3vrKKErB5hc6enRo0duliif-kiaGTnymEV5wfJWN3cj1e0g82w/exec";
let defaultRequestProxyUrl = "";

// App-level default only. Keep explicit saved preferences, including an empty URL.
function configureDefaultRequestProxy(url = "") {
  defaultRequestProxyUrl = cf(url);
}

const KAZU_JSONP_PROXY_URL="https://script.google.com/macros/s/AKfycbw1jOd5EoWpPbhjCwaRgQr_LKZeOk9cN_O8wEsugF44dleFVVtz-iKzLaxar8WLkgbDFQ/exec";function kazuMp4ProxyLocked(){return Xu()==="mp4"}function ef(){if(kazuMp4ProxyLocked())return{url:""};const url=String(Zd(Nd,defaultRequestProxyUrl)||"").trim();if(url===KAZU_JSONP_PROXY_URL)return{url:defaultRequestProxyUrl===KAZU_JSONP_PROXY_URL?"":defaultRequestProxyUrl};if(Zd(Pd,!1)===!0&&url!==KAZU_DEFAULT_PROXY_URL&&url!==defaultRequestProxyUrl)return{url:""};return{url}}function tf(e){if(kazuMp4ProxyLocked())return"";let t=cf(e);if(t===KAZU_JSONP_PROXY_URL)throw TypeError("JSONPプロキシは現在利用できません。");return Qd(Nd,t),Qd(Pd,!1),t}function nf(){return!1}function rf(e){return!1}function af(e=nf()){return"fetch"}function of(e){return e===`jsonp`?`jsonp`:`fetch`}function sf(e,t){return`${of(t)}:${e}`}function cf(e){let t=String(e||``).trim();if(!t)return``;let n;try{n=new URL(t)}catch{throw TypeError(`Proxy URL must be a valid HTTP(S) URL`)}if(![`http:`,`https:`].includes(n.protocol))throw TypeError(`Proxy URL must be a valid HTTP(S) URL`);if(n.username||n.password)throw TypeError(`Proxy URL must not contain credentials`);if(n.search||n.hash)throw TypeError(`Proxy URL must not contain a query string or fragment`);return t.replace(/[?#]+$/,``)}function lf(e){if(!e||typeof e!=`object`)return null;let t;try{t=cf(e.url)}catch{return null}let n=Number(e.checkedAt),r=Number(e.expiresAt),i=Number(e.guaranteedUntil)||0;return!t||![`success`,`error`].includes(e.status)||!Number.isFinite(n)||!Number.isFinite(r)||r<=n?null:{url:t,transport:of(e.transport),status:e.status,checkedAt:n,expiresAt:r,guaranteedUntil:Number.isFinite(i)?i:0,reason:typeof e.reason==`string`?e.reason:``}}function uf(){let e=Zd(Id,null);return e?e.version!==2||!Array.isArray(e.entries)?[]:e.entries.map(lf).filter(Boolean):(Xd(`localStorage`,Ld),[])}function df(e){e.length?Qd(Id,{version:2,entries:e.slice(0,Ud)}):Xd(`localStorage`,Id)}function ff(e){let t=uf().filter(t=>sf(t.url,t.transport)!==sf(e.url,e.transport)&&t.expiresAt>e.checkedAt);return t.unshift(e),t.sort((e,t)=>t.checkedAt-e.checkedAt),df(t),e}function pf(e){try{let t=globalThis.window,n=t?.CustomEvent||globalThis.CustomEvent;if(!t||typeof t.dispatchEvent!=`function`||typeof n!=`function`)return;t.dispatchEvent(new n(Wd,{detail:e}))}catch{}}function mf(e){try{let t=globalThis.window,n=t?.CustomEvent||globalThis.CustomEvent;if(!t||typeof t.dispatchEvent!=`function`||typeof n!=`function`)return;t.dispatchEvent(new n(Gd,{detail:e}))}catch{}}function hf(e,{now:t,transport:n=af()}={}){let r;try{r=cf(e)}catch{return null}if(!r)return null;let i=$d(t),a=of(n),o=uf().find(e=>sf(e.url,e.transport)===sf(r,a));return o&&o.expiresAt>i?{...o}:null}function gf(e,t={}){let n;try{n=cf(e)}catch{return}if(!n)return;let r=Object.prototype.hasOwnProperty.call(t,`transport`),i=of(t.transport);df(uf().filter(e=>e.url!==n||r&&e.transport!==i))}function _f(e,t=ef()){let n=typeof e==`string`?e:e?.toString?.();if(!n)return n;let r=typeof t==`string`?t:t?.url;if(!String(r||``).trim())return n;try{let e=new URL(n);if(![`http:`,`https:`].includes(e.protocol))return n}catch{return n}return`${cf(r)}?url=${encodeURIComponent(n)}`}function vf(e,t,n){let r=cf(t);if(!r)throw TypeError(`Proxy URL is required`);let i=typeof e==`string`?e:e?.toString?.(),a;try{a=new URL(i)}catch{throw TypeError(`JSONP target must be a valid HTTP(S) URL`)}if(![`http:`,`https:`].includes(a.protocol))throw TypeError(`JSONP target must be a valid HTTP(S) URL`);let o=String(n||``);if(!/^[A-Za-z_$][0-9A-Za-z_$]*$/.test(o))throw TypeError(`JSONP callback must be a valid JavaScript identifier`);return`${r}?callback=${encodeURIComponent(o)}&url=${encodeURIComponent(i)}`}function yf(e,t,n){let r=Error(e);return r.code=t,n!==void 0&&(r.cause=n),r}function bf(e){let t=yf(`JSONP request was aborted`,`ABORTED`,e?.reason);return t.name=`AbortError`,t}function xf(e){let t;do qd+=1,t=`__siatubeJsonp_${Date.now().toString(36)}_`+qd.toString(36);while(Object.prototype.hasOwnProperty.call(e,t));return t}function Sf(e){let t=typeof e==`object`&&!!e,n=t&&Object.prototype.hasOwnProperty.call(e,`ok`),r=t&&Object.prototype.hasOwnProperty.call(e,`status`);if(n&&r){let t=Number(e.status);if(typeof e.ok!=`boolean`||!Number.isFinite(t)||e.ok&&!Object.prototype.hasOwnProperty.call(e,`data`)&&!(t>=200&&t<300&&e.streams&&typeof e.streams===`object`))throw yf(`Proxy returned an invalid JSONP response`,`INVALID_JSON`);if(e.ok&&t>=200&&t<300&&!Object.prototype.hasOwnProperty.call(e,`data`)&&e.streams&&typeof e.streams===`object`)return{ok:!0,status:t,data:e};return{...e,status:t}}let i=typeof e;if(!(e===null||t||i===`string`||i===`boolean`||i===`number`&&Number.isFinite(e)))throw yf(`Proxy returned an invalid JSONP response`,`INVALID_JSON`);return{ok:!0,status:200,data:e}}function Cf(e,{proxyUrl:t=ef().url,signal:n,documentRef:r=globalThis.document,callbackTarget:i=globalThis.window||globalThis}={}){if(n?.aborted)return Promise.reject(bf(n));if(!r||typeof r.createElement!=`function`||!i)return Promise.reject(yf(`JSONP is not available in this environment`,`NETWORK_ERROR`));let a=r.head||r.body||r.documentElement;if(!a||typeof a.appendChild!=`function`)return Promise.reject(yf(`JSONP script cannot be attached to the document`,`NETWORK_ERROR`));let o=xf(i),s;try{s=vf(e,t,o)}catch(e){return Promise.reject(e)}return new Promise((e,t)=>{let c=r.createElement(`script`),l=!1,u=null,d=e=>{try{if(i[o]!==e)return;delete i[o]}catch{try{i[o]===e&&(i[o]=void 0)}catch{}}},f=()=>{try{typeof c.remove==`function`?c.remove():c.parentNode?.removeChild?.(c)}catch{}},p,m=({keepCallbackAlive:e=!1}={})=>{if(n?.removeEventListener?.(`abort`,g),e){let e=()=>{},t=p;try{i[o]=e,t=e}catch{}let n=()=>{u!==null&&(clearTimeout(u),u=null),c.onload=null,c.onerror=null,d(t)};c.onload=n,c.onerror=n,u=setTimeout(n,Hd),u?.unref?.(),f()}else c.onload=null,c.onerror=null,f(),d(p)},h=(e,t,n)=>{l||(l=!0,m(n),e(t))},g=()=>h(t,bf(n),{keepCallbackAlive:!0});p=n=>{try{h(e,Sf(n))}catch(e){h(t,e)}},i[o]=p,c.async=!0,c.src=s,c.onerror=e=>h(t,yf(`Failed to load the JSONP proxy response`,`NETWORK_ERROR`,e)),c.onload=()=>{l||h(t,yf(`JSONP script loaded without calling its callback`,`INVALID_JSON`))},n?.addEventListener?.(`abort`,g,{once:!0});try{a.appendChild(c)}catch(e){h(t,yf(`Failed to attach the JSONP proxy script`,`NETWORK_ERROR`,e))}})}async function wf(e,{fetchImpl:t=globalThis.fetch,jsonpRequestImpl:n=Cf,signal:r,transport:i=af()}={}){let a=cf(e);if(!a)throw TypeError(`Proxy URL is required`);let o=of(i),s;if(o===`jsonp`){if(typeof n!=`function`)throw TypeError(`JSONP request is not available`);let e=await n(Fd,{proxyUrl:a,signal:r}),t=Number(e?.status);if(!e?.ok||t<200||t>=300)throw Error(e?.error||`Proxy check failed with HTTP ${Number.isFinite(t)?t:`unknown`}`);s=e.data}else{if(typeof t!=`function`)throw TypeError(`fetch is not available`);let e=await t(_f(Fd,{url:a}),{method:`GET`,headers:{Accept:`application/json`},credentials:`omit`,redirect:`follow`,signal:r});if(!e?.ok)throw Error(`Proxy check failed with HTTP ${e?.status??`unknown`}`);try{s=await e.json()}catch(e){let t=Error(`Proxy check returned invalid JSON`);throw t.cause=e,t}}try{if(typeof s!=`object`||!s||typeof s.status!=`string`||!s.status.trim()||s.error)throw TypeError(`Proxy check JSON must contain a valid status`);return s}catch(e){if(e?.message===`Proxy check returned invalid JSON`)throw e;let t=Error(`Proxy check returned invalid JSON`);throw t.cause=e,t}}function Tf(e,{fetchImpl:t=globalThis.fetch,jsonpRequestImpl:n=Cf,force:r=!1,recovery:i=!1,reason:a=`settings`,now:o,timeoutMs:s=Vd,transport:c=af()}={}){let l=cf(e);if(!l)return Promise.reject(TypeError(`Proxy URL is required`));let u=of(c),d=sf(l,u);if(!r){let e=hf(l,{now:o,transport:u});if(e)return Promise.resolve(e)}let f=Kd.get(d);if(f)return i&&(f.recovery=!0,f.reason=a),f.promise;let p={recovery:i===!0,reason:a,promise:null};return p.promise=(async()=>{let e=hf(l,{now:o,transport:u});pf({url:l,transport:u,status:`checking`,reason:p.reason});let r=new AbortController,i=null,a=`success`;try{let e=wf(l,{fetchImpl:t,jsonpRequestImpl:n,signal:r.signal,transport:u});if(Number.isFinite(s)&&s>0){let t=new Promise((e,t)=>{i=setTimeout(()=>{r.abort(),t(Error(`Proxy check timed out`))},s)});await Promise.race([e,t])}else await e}catch{a=`error`}finally{i!==null&&clearTimeout(i)}let c=$d(o),d=e?.guaranteedUntil>c?e.guaranteedUntil:0,f=ff({url:l,transport:u,status:a,checkedAt:c,expiresAt:c+zd,guaranteedUntil:a===`success`?Math.max(d,p.recovery?c+Bd:0):0,reason:p.reason});return Af(l,u),pf(f),{...f}})().finally(()=>{Kd.get(d)===p&&Kd.delete(d)}),Kd.set(d,p),p.promise}function Ef(e){if(!e||typeof e!=`object`)return null;let t;try{t=cf(e.url)}catch{return null}let n=Number(e.count),r=Number(e.firstFailureAt),i=Number(e.lastFailureAt);return!t||!Number.isInteger(n)||n<1||!Number.isFinite(r)||!Number.isFinite(i)?null:{url:t,transport:of(e.transport),count:n,firstFailureAt:r,lastFailureAt:i}}function Df(){let e=Jd(`sessionStorage`,Rd,null);return!e||e.version!==1||!Array.isArray(e.entries)?[]:e.entries.map(Ef).filter(Boolean)}function Of(e){e.length?Yd(`sessionStorage`,Rd,{version:1,entries:e.slice(0,Ud)}):Xd(`sessionStorage`,Rd)}function kf(e){let t=Df().filter(t=>sf(t.url,t.transport)!==sf(e.url,e.transport));t.unshift(e),t.sort((e,t)=>t.lastFailureAt-e.lastFailureAt),Of(t)}function Af(e,t){let n=t!==void 0,r=of(t);Of(Df().filter(t=>t.url!==e||n&&t.transport!==r))}function jf(e){if(!e||typeof e!=`object`)return!1;let t=Number(e.status);return t===408||t>=500||[`NETWORK_ERROR`,`TIMEOUT`,`INVALID_JSON`].includes(e.code)}function Mf(e,{transport:t=af()}={}){try{let n=cf(e);n&&Af(n,of(t))}catch{}}function Nf(e,{error:t,now:n,fetchImpl:r=globalThis.fetch,jsonpRequestImpl:i=Cf,timeoutMs:a=Vd,transport:o=af()}={}){let s;try{s=cf(e)}catch{return Promise.resolve(null)}if(!s||!jf(t))return Promise.resolve(null);let c=of(o),l=sf(s,c),u=$d(n),d=hf(s,{now:u,transport:c});if(d?.status===`success`&&d.guaranteedUntil>u)return Af(s,c),Promise.resolve(d);let f=Kd.get(l);if(f?.recovery)return f.promise;let p=Df().find(e=>sf(e.url,e.transport)===l),m=p&&u>=p.firstFailureAt&&u-p.firstFailureAt<3e5?{...p,count:p.count+1,lastFailureAt:u}:{url:s,transport:c,count:1,firstFailureAt:u,lastFailureAt:u};return kf(m),m.count<2?Promise.resolve(null):(Af(s,c),gf(s,{transport:c}),Tf(s,{fetchImpl:r,jsonpRequestImpl:i,force:!0,recovery:!0,reason:`load-errors`,now:n,timeoutMs:a,transport:c}))}var Pf=3e4,Ff=250,If=`siatube-api-connection-failure`,Lf=new Set([`members_only`,`private`,`deleted`,`copyright_removed`,`account_terminated`,`unavailable`,`premiere_scheduled`]),Rf=`${El}/health`,zf=1e4,Bf=new Map,Vf=new Map,Hf=null;function Uf(e){typeof window>`u`||Hf||(Hf=(async()=>{let t=new AbortController,n=setTimeout(()=>t.abort(),zf),r=!1;try{let e=await fetch(Rf,{method:`GET`,headers:{Accept:`application/json`},credentials:`omit`,cache:`no-store`,signal:t.signal}),n=await e.json();r=e.ok&&typeof n==`object`&&!!n}catch{r=!1}finally{clearTimeout(n)}if(!r)try{window.dispatchEvent(new CustomEvent(If,{detail:{error:e,healthUrl:Rf,healthJsonReceived:!1}}))}catch{}})().finally(()=>{Hf=null}))}function Wf(e=Date.now()){for(let[t,n]of Bf)(!n||e-n.createdAt>=3e5)&&Bf.delete(t)}var Gf=class extends Error{constructor(e,t={}){super(e||`SiaTube API request failed`),this.name=`SiaTubeApiError`,this.code=t.code||`SIATUBE_API_ERROR`,this.status=Number.isFinite(t.status)?t.status:null,this.url=t.url||null,this.payload=t.payload??null,this.unavailable=t.unavailable===!0,this.retryable=t.retryable===!0,this.proxyUsed=t.proxyUsed===!0,this.proxyUrl=t.proxyUrl||null,this.proxyTransport=t.proxyTransport||null,this.connectionFailure=t.connectionFailure===!0,t.cause!==void 0&&(this.cause=t.cause)}};function Kf(e){return new Gf(e,{code:`VALIDATION_ERROR`,retryable:!1})}function qf(e,t){if(typeof e!=`string`||e.trim()===``)throw Kf(`${t} is required`);return e.trim()}function Jf(e,t){return encodeURIComponent(qf(e,t))}function Yf(e){return e===!0?`true`:void 0}function Xf(e={}){let t={};for(let n of["timeout", "retries", "signal", "headers", "cache", "onRequestState"])e[n]!==void 0&&(t[n]=e[n]);return t}function Zf(e,t={}){if(typeof e!=`string`||!e.startsWith(`/`))throw Kf(`API path must start with '/'`);let n=new URL(e,`${El}/`);for(let[e,r]of Object.entries(t||{}))if(r!=null&&r!==``){if(Array.isArray(r))for(let t of r)t!=null&&n.searchParams.append(e,String(t));else n.searchParams.set(e,String(r))}return n}function Qf(e){if(e===void 0)return Pf;let t=Number(e);if(!Number.isFinite(t)||t<0)throw Kf(`timeout must be a non-negative number`);return t}function $f(e){if(e===void 0)return 1;let t=Number(e);if(!Number.isInteger(t)||t<0)throw Kf(`retries must be a non-negative integer`);return t}function ep(e,t=null){let n=new Gf(`Request was aborted`,{code:`ABORTED`,url:t,cause:e?.reason,retryable:!1});return n.name=`AbortError`,n}function tp(e,t){return new Gf(`Request timed out after ${e}ms`,{code:`TIMEOUT`,url:t,retryable:!0})}function np(e,t){if(e&&typeof e==`object`){if(typeof e.message==`string`&&e.message.trim())return e.message;if(typeof e.reason==`string`&&e.reason.trim())return e.reason;if(typeof e.error==`string`&&e.error.trim())return e.error}return t}function rp(e,t){return e&&typeof e.code==`string`&&e.code.trim()?e.code:e&&typeof e.error==`string`&&e.error.trim()?e.error:t}function ip(e){return Lf.has(e?.code)}async function ap(e,t){try{if(typeof e.json==`function`)return await e.json();if(typeof e.text==`function`){let t=await e.text();return JSON.parse(t)}throw Error(`Response does not expose a JSON body reader`)}catch{let n=Number(e?.status)||null;throw e?.ok??(n!==null&&n>=200&&n<300)?new Gf(`SiaTube API returned invalid JSON`,{code:`INVALID_JSON`,status:n,url:t,retryable:!0}):new Gf(n===null?`SiaTube API request failed`:`SiaTube API returned HTTP ${n}`,{code:`HTTP_ERROR`,status:n,url:t,retryable:n===null||n===408||n===429||n>=500})}}function op(e,t,n){let r=Number(t?.status)||null,i=t?.ok??(r!==null&&r>=200&&r<300),a=Ql(e);if(!i)throw new Gf(np(a,r===null?`SiaTube API request failed`:`SiaTube API returned HTTP ${r}`),{code:rp(e,`HTTP_ERROR`),status:r,url:n,payload:a,retryable:r===null||r===408||r===429||r>=500});if(e&&typeof e==`object`&&e.error)throw new Gf(np(e,`SiaTube API returned an error`),{code:rp(e,`API_ERROR`),status:r,url:n,payload:a,retryable:!1});if(e&&typeof e==`object`&&e.unavailable===!0)throw new Gf(np(e,`This video is unavailable`),{code:`UNAVAILABLE`,status:r,url:n,payload:a,unavailable:!0,retryable:!1});return a}// Preserve the upstream result when a GAS transport returns HTTP 200 around it.
function normalizeKazuProxyResponse(result, proxyUsed) {
  if (!proxyUsed || Number(result.status) !== 200) return result;
  let normalized = { ...result };
  const envelope = normalized.payload;
  const envelopeStatus = Number(envelope?.status);
  if (envelope && typeof envelope === "object" &&
      typeof envelope.ok === "boolean" &&
      Number.isInteger(envelopeStatus) && envelopeStatus >= 100 && envelopeStatus <= 599 &&
      (Object.prototype.hasOwnProperty.call(envelope, "data") || !envelope.ok)) {
    normalized.status = envelopeStatus;
    normalized.ok = envelope.ok && envelopeStatus >= 200 && envelopeStatus < 300;
    normalized.payload = envelope.data ?? {
      error: typeof envelope.error === "string" ? envelope.error : "Proxy request failed",
      ...(typeof envelope.code === "string" ? {code:envelope.code} : {}),
    };
    normalized.retryAfter = normalized.retryAfter ?? envelope.retryAfter;
  }
  const payload = normalized.payload;
  if (normalized.status === 200) {
    if (payload?.code === "CHALLENGE_REQUIRED") normalized.status = 403;
    else if (payload?.code === "RATE_LIMITED") normalized.status = 429;
    else {
      const message = typeof payload === "string" ? payload :
        typeof payload?.error === "string" ? payload.error :
        typeof payload?.message === "string" ? payload.message : "";
      const match = /^(?:Request failed with status(?: code)?|HTTP)\s*:?\s*(401|403|429)\b/i.exec(message.trim());
      if (match) {
        normalized.status = Number(match[1]);
        if (typeof payload === "string") normalized.payload = {error:payload};
      } else if (payload?.ok === false && [401,403,429].includes(Number(payload.status))) {
        normalized.status = Number(payload.status);
      }
    }
  }
  normalized.ok = normalized.ok && normalized.status >= 200 && normalized.status < 300;
  return normalized;
}

async function sp(url, options, proxyUrl, proxyTransport) {
  let result;
  if (proxyUrl && proxyTransport === "jsonp") {
    const proxyResponse = await Cf(url, {
      proxyUrl,
      signal: options.signal,
    });
    const status = Number(proxyResponse.status);
    const errorText = typeof proxyResponse.error === "string" && proxyResponse.error.trim()
      ? proxyResponse.error
      : `JSONP proxy returned HTTP ${status}`;
    const payload = Object.prototype.hasOwnProperty.call(proxyResponse, "data")
      ? proxyResponse.data
      : { error: errorText };
    result = {
      ok: proxyResponse.ok === true && status >= 200 && status < 300,
      status,
      payload,
      retryAfter: proxyResponse.retryAfter ?? proxyResponse.data?.retryAfter ?? null,
      guardAction: null,
    };
  } else {
    const response = await fetch(_f(url, { url: proxyUrl }), options);
    const retryAfter = response.headers?.get?.("Retry-After") || null;
    let payload;
    try { payload = await ap(response, Zl(url)); }
    catch(error) {
      if (![429,503].includes(Number(response.status))) throw error;
      payload = {code:Number(response.status)===429?"RATE_LIMITED":"HTTP_ERROR"};
    }
    result = {
      ok: response.ok,
      status: response.status,
      payload,
      retryAfter,
      guardAction: response.headers?.get?.("X-Guard-Action") || null,
    };
  }

  result = normalizeKazuProxyResponse(result, Boolean(proxyUrl));
  if (kazuIsRateLimited(result)) { result.status=429;result.ok=false; }
  return result;
}
const KAZU_DIAGNOSTIC_VERSION="2.2.102";
// Clear only disposable application data. Never reset authorization, traffic
// cooldowns, failure state, saved history, preferences, or active playback.
let kazuMusicCacheClearers=[];
function kazuRegisterMusicCacheCleanup(clearers){
  kazuMusicCacheClearers=clearers.filter(clear=>typeof clear==="function");
}
function kazuClearMusicCachesOnError(error, root=globalThis.document?.documentElement){
  if(root?.getAttribute?.("data-kazu-edition")!=="music")return false;
  if(error?.name==="AbortError"||["ABORTED","TEST"].includes(error?.code))return false;
  if(!kazuMusicCacheClearers.length)return false;
  let complete=true,removed=0;
  for(const clear of kazuMusicCacheClearers){
    try{const count=clear();if(Number.isInteger(count)&&count>0)removed+=count;}catch{complete=false}
  }
  if(complete)kazuNotifyMusicCacheDeletion(removed,root);
  return complete&&removed>0;
}
function kazuNotifyMusicCacheDeletion(removed,root=globalThis.document?.documentElement){
  if(removed>0&&root?.getAttribute?.("data-kazu-edition")==="music"){
    try{kazuShowMusicCacheCleared(root?.ownerDocument)}catch{}
  }
}
let kazuMusicCacheNoticeTimer=null;
function kazuShowMusicCacheCleared(doc){
  if(!doc?.body)return;
  const id="kazu-music-cache-cleared-notice";
  let notice=doc.getElementById(id);
  if(!notice){
    notice=doc.createElement("div");
    notice.id=id;
    notice.setAttribute("role","status");
    notice.setAttribute("aria-live","polite");
    notice.style.cssText="position:fixed;left:50%;bottom:calc(88px + env(safe-area-inset-bottom, 0px));transform:translateX(-50%);z-index:2147483647;max-width:calc(100vw - 32px);box-sizing:border-box;padding:11px 18px;border-radius:12px;background:#242424;color:#fff;box-shadow:0 4px 18px #0003;font:500 14px/1.4 system-ui,sans-serif;text-align:center;pointer-events:none;";
    doc.body.appendChild(notice);
    notice.textContent="キャッシュを削除しました";
  }
  if(kazuMusicCacheNoticeTimer!==null)clearTimeout(kazuMusicCacheNoticeTimer);
  kazuMusicCacheNoticeTimer=setTimeout(()=>{
    notice.remove();
    kazuMusicCacheNoticeTimer=null;
  },3000);
}

const KAZU_DIAG_PAGES=["home","search","watch","channel","playlist","subscriptions","playlists","history","settings","other"];
const KAZU_DIAG_OPS=["search","suggest","video","stream","comments","channel","playlist","trending","guard","api","runtime","vue","media","test"];
const KAZU_DIAG_CODES=["HTTP_ERROR","API_ERROR","SIATUBE_API_ERROR","NETWORK_ERROR","INVALID_JSON","TIMEOUT","RATE_LIMITED","CHALLENGE_REQUIRED","CHALLENGE_FAILED","VERIFY_FAILED","GUARD_NETWORK_ERROR","INVALID_VERIFY_RESPONSE","POW_FAILED","CHALLENGE_EXPIRED","INTERNAL_GUARD_ERROR","UNAVAILABLE","members_only","private","deleted","copyright_removed","account_terminated","unavailable","premiere_scheduled","TypeError","ReferenceError","SyntaxError","RangeError","SecurityError","NotSupportedError","Error","MEDIA_NETWORK","MEDIA_DECODE","MEDIA_UNSUPPORTED","MEDIA_ERROR","TEST"];
const KAZU_DIAG_TRANSPORTS=["direct","fetch","jsonp","none"];
function kazuDiagEnum(v,allowed,fallback){return allowed.includes(v)?v:fallback;}
const KAZU_ERROR_LOG_ENDPOINT="https://script.google.com/macros/s/AKfycbxxTEm-5fegygmlcDbSG7qeb4gX1pk6EQNMpQwIgRK7Iw_g_xW8TheiS2HAlBgjA_JNpw/exec";
const KAZU_DIAG_OPT_OUT="kazuErrorDiagnosticsDisabled";
let kazuDiagSessionPreference=null;
function kazuDiagnosticsConfigured(){return /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(KAZU_ERROR_LOG_ENDPOINT);}
function kazuDiagnosticsEnabled(){if(!kazuDiagnosticsConfigured())return false;if(kazuDiagSessionPreference!==null)return kazuDiagSessionPreference;try{return globalThis.localStorage?.getItem(KAZU_DIAG_OPT_OUT)!=="1";}catch{return true;}}
const kazuDiagQueue=new Map();
const KAZU_DIAG_PENDING="kazuErrorDiagnosticsPendingV1";
let kazuDiagTimer=null,kazuDiagWindow=0,kazuDiagSent=0,kazuDiagInFlight=false,kazuDiagRetryAt=0,kazuDiagRestored=false,kazuDiagEpoch=0,kazuDiagTesting=false;
function kazuDiagKey(e){return JSON.stringify([e.version,e.page,e.operation,e.code,e.status,e.transport]);}
function kazuSaveDiagnostics(){
 try{if(kazuDiagQueue.size&&kazuDiagnosticsEnabled())globalThis.localStorage?.setItem(KAZU_DIAG_PENDING,JSON.stringify([...kazuDiagQueue.values()]));else globalThis.localStorage?.removeItem(KAZU_DIAG_PENDING);}catch{}
}
function kazuRestoreDiagnostics(){
 if(kazuDiagRestored)return;kazuDiagRestored=true;
 if(!kazuDiagnosticsEnabled()){kazuSaveDiagnostics();return;}
 try{const saved=JSON.parse(globalThis.localStorage?.getItem(KAZU_DIAG_PENDING)||"[]");
 if(!Array.isArray(saved))return;
 for(const e of saved.slice(0,10)){
  if(!e||typeof e.version!=="string"||!/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(e.version)||!KAZU_DIAG_PAGES.includes(e.page)||!KAZU_DIAG_OPS.includes(e.operation)||!KAZU_DIAG_CODES.includes(e.code)||!KAZU_DIAG_TRANSPORTS.includes(e.transport)||!Number.isInteger(e.count)||e.count<1||e.count>1000||!Number.isInteger(e.status)||(e.status!==0&&(e.status<400||e.status>599)))continue;
  const record={version:e.version,page:e.page,operation:e.operation,code:e.code,status:e.status,transport:e.transport,count:e.count};kazuDiagQueue.set(kazuDiagKey(record),record);
 }}catch{}
}
function kazuSetDiagnosticsEnabled(on){
 kazuDiagSessionPreference=Boolean(on);try{globalThis.localStorage?.setItem(KAZU_DIAG_OPT_OUT,on?"0":"1");}catch{}
 if(!on){kazuDiagEpoch++;kazuDiagQueue.clear();if(kazuDiagTimer!==null)clearTimeout(kazuDiagTimer);kazuDiagTimer=null;kazuSaveDiagnostics();}
 else{kazuRestoreDiagnostics();kazuScheduleDiagnostics();}
}
let kazuDiagRouteReader=null;
function kazuDiagnosticPage(route){
 const path=String(route?.path||"");
 if(path==="/music"){
  if(route?.query?.v)return "watch";
  if(route?.query?.section==="history")return "history";
  if(route?.query?.q)return "search";
  return "home";
 }
 if(path==="/shorts")return "watch";
 return kazuDiagEnum(path.split("/").filter(Boolean)[0]||"home",KAZU_DIAG_PAGES,"other");
}
function kazuDiagPage(){
 try{const route=kazuDiagRouteReader?.();if(route)return kazuDiagnosticPage(route);}catch{}
 return kazuDiagnosticPage({path:globalThis.location?.pathname||""});
}
function kazuDiagnosticVueContext(instance){
 const name=instance?.$options?.name||instance?.$?.type?.__name||"";
 if(name==="SettingsView"||name==="SettingsModal")return {page:"settings",operation:"vue"};
 if(["StreamPlayer","StreamMp4","StreamType1","StreamType2","StreamType3","Type2PlayerControls","ExternalHlsPlayer","PlayerLoading"].includes(name))return {page:"watch",operation:"media"};
 if(name==="Comment")return {page:"watch",operation:"comments"};
 if(name==="ChannelView")return {page:"channel",operation:"channel"};
 return {page:kazuDiagPage(),operation:"vue"};
}
function kazuDiagnosticApiOperation(url){const segment=/^https?:\/\/[^/?#]+\/api\/([a-z_]+)(?:[/?#]|$)/i.exec(String(url||""))?.[1];return segment==="__guard"?"guard":kazuDiagEnum(segment,KAZU_DIAG_OPS,"api");}
function kazuDiagnosticRecord(error,{operation="runtime",transport="none",page=kazuDiagPage()}={}){
 if(error?.name==="AbortError"||["ABORTED","VALIDATION_ERROR"].includes(error?.code))return null;
 const status=Number(error?.status);
 let code=kazuDiagEnum(error?.code,KAZU_DIAG_CODES,kazuDiagEnum(error?.name,KAZU_DIAG_CODES,"Error"));
 // Preserve confirmed HTTP failures and recognized authorization/video codes.
 if([401,403].includes(status)&&["Error","API_ERROR","SIATUBE_API_ERROR"].includes(code))code="HTTP_ERROR";
 return {version:KAZU_DIAGNOSTIC_VERSION,page:kazuDiagEnum(page,KAZU_DIAG_PAGES,"other"),operation:kazuDiagEnum(operation,KAZU_DIAG_OPS,"runtime"),code,status:Number.isInteger(status)&&status>=400&&status<=599?status:0,transport:kazuDiagEnum(transport,KAZU_DIAG_TRANSPORTS,"none"),count:1};
}
async function kazuSendDiagnosticBatch(events){
 const response=await fetch(KAZU_ERROR_LOG_ENDPOINT,{method:"POST",mode:"cors",redirect:"follow",credentials:"omit",referrerPolicy:"no-referrer",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify({schema:1,events}),keepalive:true});
 if(!response.ok)throw new Error("HTTP "+response.status);
 const result=await response.json();
 if(result?.ok===true&&result.saved===events.length)return result;
 const allowed=["invalid_payload","invalid_json","invalid_batch","invalid_event","busy","not_configured","rate_limited","missing_sheet","sheet_limit","write_failed"];
 const error=new Error(allowed.includes(result?.error)?result.error:"invalid_response");
 error.retryable=["busy","rate_limited"].includes(result?.error);throw error;
}
function kazuScheduleDiagnostics(delay=4000){
 if(!kazuDiagnosticsEnabled()||!kazuDiagQueue.size||kazuDiagTimer!==null||kazuDiagInFlight)return;
 kazuDiagTimer=setTimeout(()=>{void kazuFlushDiagnostics();},Math.max(delay,kazuDiagRetryAt-Date.now()));
}
async function kazuFlushDiagnostics(){
 if(kazuDiagTimer!==null)clearTimeout(kazuDiagTimer);kazuDiagTimer=null;
 if(!kazuDiagnosticsEnabled()){kazuDiagQueue.clear();kazuSaveDiagnostics();return;}
 if(kazuDiagInFlight||!kazuDiagQueue.size)return;
 if(globalThis.navigator?.onLine===false)return;
 const now=Date.now();if(now<kazuDiagRetryAt){kazuScheduleDiagnostics();return;}
 if(now-kazuDiagWindow>=60000){kazuDiagWindow=now;kazuDiagSent=0;}
 const entries=[...kazuDiagQueue.entries()].slice(0,Math.min(10,Math.max(0,20-kazuDiagSent)));
 if(!entries.length){kazuScheduleDiagnostics(Math.max(1000,kazuDiagWindow+60000-now));return;}
 const events=entries.map(([,e])=>({...e})),epoch=kazuDiagEpoch;
 kazuDiagInFlight=true;kazuDiagSent+=events.length;
 let acknowledged=false,retryable=false;
 try{
  await kazuSendDiagnosticBatch(events);acknowledged=true;
  if(epoch===kazuDiagEpoch&&kazuDiagnosticsEnabled()){
   for(let i=0;i<entries.length;i++){const key=entries[i][0],current=kazuDiagQueue.get(key);if(!current)continue;if(current.count<=events[i].count)kazuDiagQueue.delete(key);else current.count-=events[i].count;}
   kazuDiagRetryAt=0;
  }
 }catch(error){
  // An unreadable response may still have reached GAS. Keep the batch but do
  // not immediately repeat it: the current receiver has no idempotency key.
  retryable=error?.retryable===true;kazuDiagRetryAt=Date.now()+60000;
 }finally{
  kazuDiagInFlight=false;kazuSaveDiagnostics();
  if(acknowledged||retryable)kazuScheduleDiagnostics(retryable?60000:4000);
 }
}
function kazuReportError(error,details={}){
 try{kazuClearMusicCachesOnError(error)}catch{}
 try{if(typeof window==="undefined"||!kazuDiagnosticsEnabled())return;kazuRestoreDiagnostics();const e=kazuDiagnosticRecord(error,details);if(!e)return;
 const key=kazuDiagKey(e),old=kazuDiagQueue.get(key);
 if(old)old.count=Math.min(1000,old.count+1);else if(kazuDiagQueue.size<10)kazuDiagQueue.set(key,e);
 kazuSaveDiagnostics();kazuScheduleDiagnostics();}catch{}
}
async function kazuTestDiagnostics(event){
 if(kazuDiagTesting)return;
 if(!kazuDiagnosticsEnabled()){globalThis.alert?.("エラー診断が停止されています。自動送信の停止を解除してからテストしてください。");return;}
 kazuDiagTesting=true;const button=event?.currentTarget;if(button)button.disabled=true;
 try{
  const result=await kazuSendDiagnosticBatch([kazuDiagnosticRecord({code:"TEST"},{operation:"test",page:"settings",transport:"none"})]);
  globalThis.alert?.("通信成功：GASから "+result.saved+" 件の保存完了応答が返りました。");
  kazuDiagRetryAt=0;kazuRestoreDiagnostics();kazuScheduleDiagnostics(100);
 }catch(error){
  const message=String(error?.message||"");
  const known=/^(?:HTTP \d{3}|invalid_payload|invalid_json|invalid_batch|invalid_event|busy|not_configured|rate_limited|missing_sheet|sheet_limit|write_failed|invalid_response)$/.test(message);
  globalThis.alert?.("保存確認に失敗："+(known?message:"GASの応答を確認できません。公開設定・通信・CORSを確認してください。"));
 }finally{kazuDiagTesting=false;if(button)button.disabled=false;}
}
function kazuUserErrorMessage(error, operation="load"){
  kazuClearMusicCachesOnError(error);
  const code=String(error?.code||error?.name||"").toUpperCase();
  const raw=String(error?.message??(typeof error==="string"?error:""));
  const status=Number(error?.status)||Number(raw.match(/(?:HTTP|status)\s*[:=]?\s*([45]\d\d)\b/i)?.[1])||0;
  const task=({music:"曲",search:"検索結果",ai:"プレイリストの候補",video:"動画情報",play:"再生データ",home:"ホームの動画",shorts:"ショート動画",bgm:"音源",save:"保存用データ"})[operation]||"データ";
  const playback=operation==="play"||operation==="bgm";
  if(code==="MEMBERS_ONLY")return "メンバー限定の動画です。視聴資格のある公式サービスで確認するか、公開されている別の曲を選んでください。";
  if(code==="PRIVATE")return "非公開の動画です。投稿者に公開状況を確認するか、別の曲を選んでください。";
  if(code==="DELETED"||code==="COPYRIGHT_REMOVED"||code==="ACCOUNT_TERMINATED"||code==="YT_100")return "この動画は削除・非公開などにより利用できない可能性があります。別の公開動画を検索してください。";
  if(code==="PREMIERE_SCHEDULED")return "この動画はまだ公開されていません。公開予定時刻を過ぎてから再度開いてください。";
  if(code==="YT_101"||code==="YT_150"||code==="YT_152"||code==="YT_153"||/\b152\s*-\s*2\b/.test(raw))return "この動画は埋め込みプレーヤーで再生できないか、再生が許可されていません。配信元の視聴条件を確認し、視聴可能な公式ページまたは別の動画を利用してください。";
  if(code==="UNAVAILABLE"||error?.unavailable===true||status===404||status===410)return playback||operation==="video"?"この動画は現在利用できません。公開状態を確認するか、別の曲を選んでください。":"取得先が見つかりません。検索語を変えて再試行し、続く場合は運営者へ連絡してください。";
  if(status===429||code==="RATE_LIMITED"||/too many requests|rate.limit|通信制限/i.test(raw)){
    const wait=Number(raw.match(/約(\d+)秒後に再試行/)?.[1]);
    return "短時間にアクセスが集中したため、配信元が通信を一時制限しています。"+(wait>0?"約"+wait+"秒以上":"少し時間を")+"おいて再試行してください。連続でボタンを押す必要はありません。";
  }
  if(/CHALLENGE|VERIFY|POW_FAILED/.test(code))return "接続の確認が完了しませんでした。ページを一度再読み込みし、改善しなければ利用権限や接続状況を運営者に確認してください。";
  if(status===401||status===403||/^(?:UNAUTHORIZED|FORBIDDEN|DENIED|ACCESS_DENIED|PERMISSION_DENIED)$/.test(code)){
    const route=error?.proxyUsed===true?(error.proxyTransport==="jsonp"?"JSONP中継経由":"中継サーバー経由"):error?.proxyUsed===false?"APIへの直接接続":"接続処理";
    const detail=status===401||status===403?"（"+status+"）":"";
    if(status===401||code==="UNAUTHORIZED")return route+"の"+task+"取得で認証エラーが発生しました"+detail+"。利用権限・ログイン状態を確認し、続く場合は運営者へ連絡してください。";
    return route+"の"+task+"取得が拒否されました"+detail+"。この応答だけでは中継・API側の拒否か動画の視聴制限かを特定できません。接続先の状態・利用権限を運営者に確認してください。";
  }
  if(status===400||code==="VALIDATION_ERROR"||code==="YT_2")return "入力内容または動画の指定が正しくありません。曲名や歌手名を確認し、一覧から選び直してください。";
  if(code==="TIMEOUT"||code==="ABORTERROR"||status===408||status===504||/timed?\s*out|タイムアウト/i.test(raw))return task+"の取得に時間がかかっています。通信が安定していることを確認し、少し時間をおいて再試行してください。";
  if(code==="NOTALLOWEDERROR")return "ブラウザが自動再生を停止しました。再生ボタンを手動で押してください。";
  if(code==="MEDIA_DECODE"||code==="YT_5")return "この動画の映像や音声を端末で読み取れませんでした。再取得し、改善しなければ対応する画質に変更するか別の曲を選んでください。";
  if(code==="MEDIA_UNSUPPORTED"||code==="NOTSUPPORTEDERROR")return "この端末は現在の動画形式に対応していません。対応する画質で再試行するか、別の曲を選んでください。";
  if(code==="QUOTAEXCEEDEDERROR")return "端末の保存容量が不足しています。不要な保存データを削除してから再試行してください。";
  if(code==="INVALID_JSON"||code==="INVALID_VERIFY_RESPONSE"||/invalid json|形式が不正/i.test(raw))return "配信元から正常なデータを取得できませんでした。少し時間をおいて再試行してください。繰り返す場合は運営者へ連絡してください。";
  if(code==="NETWORK_ERROR"||code==="GUARD_NETWORK_ERROR"||code==="MEDIA_NETWORK"||error?.connectionFailure||/failed to fetch|network error|load failed|接続できません|通信が中断/i.test(raw))return task+"を取得するための通信が途切れたか、接続先に到達できませんでした。インターネット接続と利用可能な接続設定を確認し、再試行してください。";
  if(status>=500)return "配信サーバーが一時的に正常な応答を返せません。少し時間をおいて再試行してください。繰り返す場合は運営者へ連絡してください。";
  if(playback)return "再生を開始できませんでした。再取得し、改善しなければ別の曲を試してください。ほかの曲も再生できない場合は運営者へ連絡してください。";
  return task+"を取得できませんでした。もう一度操作し、改善しなければページを再読み込みしてください。繰り返す場合は運営者へ連絡してください。";
}

function kazuReportApiError(error,proxyUrl,proxyTransport){kazuReportError(error,{operation:kazuDiagnosticApiOperation(error?.url),transport:proxyUrl?(proxyTransport==="jsonp"?"jsonp":"fetch"):"direct"});return error;}
function kazuInstallDiagnostics(app,readRoute){
 if(typeof window==="undefined")return;
 kazuDiagRouteReader=typeof readRoute==="function"?readRoute:null;
 const previous=app.config.errorHandler;
 app.config.errorHandler=(e,instance,info)=>{kazuReportError(e,kazuDiagnosticVueContext(instance));if(previous)previous(e,instance,info);else console.error(e);};
 window.addEventListener("error",e=>{const t=e.target;if(t?.tagName==="VIDEO"||t?.tagName==="AUDIO"){const n=Number(t.error?.code);if(n!==1)kazuReportError({code:({2:"MEDIA_NETWORK",3:"MEDIA_DECODE",4:"MEDIA_UNSUPPORTED"})[n]||"MEDIA_ERROR"},{operation:"media"});}else if(t?.tagName==="IMG"){kazuClearMusicCachesOnError({code:"IMAGE_LOAD_ERROR"});}else if(e.error)kazuReportError(e.error,{operation:"runtime"});},true);
 window.addEventListener("unhandledrejection",e=>kazuReportError(e.reason,{operation:"runtime"}));
 kazuRestoreDiagnostics();kazuScheduleDiagnostics();
 window.addEventListener("online",()=>{kazuDiagRetryAt=0;kazuScheduleDiagnostics(100);});
 window.addEventListener("pagehide",()=>{kazuSaveDiagnostics();void kazuFlushDiagnostics();});
}

// Invalidate only a denied video's cached playback data. Do not retry playback,
// reset authorization, change transport, or modify provider restrictions.
function discardDeniedPlaybackCache(error, videoId) {
  const code = String(error?.code || "").toUpperCase();
  const denied = /^(?:MEMBERS_ONLY|PRIVATE|COPYRIGHT_REMOVED|ACCOUNT_TERMINATED|DELETED|UNAVAILABLE|YT_100|YT_101|YT_150|YT_152|YT_153)$/.test(code) || error?.unavailable === true;
  if (!denied) return false;
  let id = videoId;
  if (!id) {
    try {
      id = /^\/api\/(?:stream\/(?:youtubeeducation\/)?|video\/)([A-Za-z0-9_-]{11})(?:\/|$)/.exec(new URL(error.url).pathname)?.[1];
    } catch {}
  }
  if (!/^[A-Za-z0-9_-]{11}$/.test(id || "")) return false;
  for (const key of Bf.keys()) if (key.startsWith(id+"\u0000")) Bf.delete(key);
  return true;
}

function cp(error, proxyUrl, proxyTransport) {
  const finalError = error instanceof Gf
    ? error
    : new Gf("Failed to reach the SiaTube API", {
      code: "NETWORK_ERROR",
      cause: error,
      retryable: true,
    });
  const proxyUsed = Boolean(proxyUrl);
  finalError.proxyUsed = proxyUsed;
  finalError.proxyUrl = proxyUsed ? proxyUrl : null;
  finalError.proxyTransport = proxyUsed ? proxyTransport : null;
  if (kazuIsRateLimited(finalError)) {
    // Music keeps valid successful responses during rate limits. The existing
    // retry budget, cooldown and authorization policy remain unchanged.
    if(!isStandaloneMusicEdition()){
      clearApiResponseCache();
      Bf.clear();
    }
    finalError.status=429;
    finalError.code="RATE_LIMITED";
    finalError.connectionFailure=false;
    finalError.message=kazuRateMessage(Math.ceil(kazuApiTraffic.remaining()/1000));
    return kazuReportApiError(finalError, proxyUrl, proxyTransport);
  }
  // Discard transient successful-response caches in both editions on denial.
  // Keep authorization, cooldowns, user storage, and the existing no-retry rule intact.
  if (!/CHALLENGE|VERIFY|POW_FAILED/i.test(String(finalError.code || "")) &&
      ([401,403].includes(Number(finalError.status)) ||
       /UNAUTHORIZED|FORBIDDEN|DENIED/i.test(String(finalError.code || "")))) {
    // An authorization refusal can invalidate all data for this connection.
    // Preserve this existing safety rule; never reuse data after authorization fails.
    const removed=clearApiResponseCache()+Bf.size;
    Bf.clear();
    kazuNotifyMusicCacheDeletion(removed);
  }
  const streamCountBeforeDenial=Bf.size;
  discardDeniedPlaybackCache(finalError);
  kazuNotifyMusicCacheDeletion(streamCountBeforeDenial-Bf.size);
  // A generic access denial is not a challenge. Do not retry or switch routes.
  if (finalError.status === 401 || finalError.status === 403) {
    finalError.retryable = false;
    finalError.connectionFailure = false;
    if (finalError.code === "CHALLENGE_REQUIRED") {
      finalError.message = "接続の認証が完了しませんでした（HTTP 403）。認証状態を確認してから再試行してください。";
    } else {
      finalError.message = proxyUsed
        ? "接続先またはプロキシがアクセスを拒否しました（HTTP " + finalError.status + "）。利用権限・接続設定を確認してください。"
        : "配信元がアクセスを拒否しました（HTTP " + finalError.status + "）。利用権限を確認してください。";
    }
    return kazuReportApiError(finalError, proxyUrl, proxyTransport);
  }
  finalError.connectionFailure = jf(finalError);

  if (finalError.connectionFailure) {
    finalError.originalMessage ||= finalError.message;
    finalError.message = proxyUsed
      ? proxyTransport === "jsonp"
        ? "JSONPプロキシ経由でしあtubeサーバーに接続できませんでした。JSONPまたはプロキシ設定を確認してください。"
        : "プロキシ経由でしあtubeサーバーに接続できませんでした。プロキシ設定またはネットワーク接続を確認してください。"
      : "しあtubeサーバーに接続できませんでした。ネットワーク接続を確認してください。";

    if (!proxyUsed) Uf(finalError);
  }

  if (proxyUsed) {
    void Nf(proxyUrl, {
      error: finalError,
      transport: proxyTransport,
    }).catch(() => {});
  }
  return kazuReportApiError(finalError, proxyUrl, proxyTransport);
}
function lp(e,t){return e<=0?Promise.resolve():t?.aborted?Promise.reject(ep(t)):new Promise((n,r)=>{let i=setTimeout(()=>{t?.removeEventListener?.(`abort`,a),n()},e),a=()=>{clearTimeout(i),t?.removeEventListener?.(`abort`,a),r(ep(t))};t?.addEventListener?.(`abort`,a,{once:!0})})}function kazuIsRateLimited(value) {
  const status=Number(value?.status);
  if(status===401||status===403)return false;
  return status===429 || value?.code==="RATE_LIMITED" || value?.payload?.code==="RATE_LIMITED";
}
function kazuRetryAfterMs(value,now = Date.now()) {
  const delays = [];
  for (const raw of [value?.retryAfter,value?.payload?.retryAfter]) {
    if (raw === undefined || raw === null || String(raw).trim() === "") continue;
    const seconds = Number(raw);
    if (Number.isFinite(seconds) && seconds >= 0) delays.push(seconds*1000);
    else if (typeof raw === "string") {
      const date = Date.parse(raw);
      if (Number.isFinite(date)) delays.push(Math.max(0,date-now));
    }
  }
  return delays.length ? Math.max(1000,...delays) : null;
}
// Respect temporary service failures, never permission refusals.
function kazuIsTemporaryServiceFailure(value){
  return Number(value?.status)===503;
}
function kazuRateMessage(seconds) {
  return "配信元の通信制限中です。約"+Math.max(1,Math.ceil(seconds))+"秒後に再試行してください。";
}
function kazuInvalidCacheValue(value){
  return value==null || value?.ok===false || value?.unavailable===true ||
    Boolean(value?.error) || Number(value?.status)>=400;
}
function createKazuApiTraffic({
  now = Date.now, sleep, makeAbort, makeController = () => new AbortController(),
  maxConcurrent = 2, maxWait = 60000, cacheLimit = 12, minSpacing = 0,
  onRateLimitWait,
}) {
  let cooldownUntil = 0, consecutiveLimits = 0, active = 0, nextStartAt=0, cooldownStatus=429;
  const waiting = [], cache = new Map(), flights = new Map();
  let lastRateLimitWaitUntil = null;
  const remaining = () => Math.max(0,cooldownUntil-now());
  function record(value) {
    if (kazuIsRateLimited(value)||kazuIsTemporaryServiceFailure(value)) {
      const prescribed = kazuRetryAfterMs(value,now());
      const fallback = Math.min(60000,5000*2**Math.min(consecutiveLimits,4));
      consecutiveLimits++;
      const until=now()+(prescribed ?? fallback);
      if(until>=cooldownUntil){cooldownUntil=until;cooldownStatus=kazuIsRateLimited(value)?429:503;}
    } else if (value?.ok && remaining() === 0) consecutiveLimits = 0;
  }
  function waitError() {
    const seconds = Math.max(1,Math.ceil(remaining()/1000));
    return Object.assign(new Error(cooldownStatus===429?kazuRateMessage(seconds):"配信サーバーの復旧を待っています。約"+seconds+"秒後に再試行してください。"),{code:cooldownStatus===429?"RATE_LIMITED":"HTTP_ERROR",status:cooldownStatus,retryable:false,payload:{retryAfter:seconds}});
  }
  async function wait(signal, onState) {
    if (signal?.aborted) throw makeAbort(signal);
    const start = now();
    while (remaining() > 0) {
      const ms = remaining();
      // Observe the existing cooldown once per deadline. Cleanup must never
      // change Retry-After, pacing, retry budgets, or the wait itself.
      if(cooldownStatus===429 && lastRateLimitWaitUntil!==cooldownUntil){
        lastRateLimitWaitUntil=cooldownUntil;
        try{onRateLimitWait?.()}catch{}
      }
      onState?.("cooldown");
      if (ms > maxWait-(now()-start)) throw waitError();
      await sleep(ms,signal);
      if (signal?.aborted) throw makeAbort(signal);
    }
  }
  function drain() {
    while (active < maxConcurrent && waiting.length) {
      const priorityIndex = waiting.findIndex(job => job.priority);
      const [job] = waiting.splice(priorityIndex < 0 ? 0 : priorityIndex, 1);
      job.signal?.removeEventListener("abort",job.abort);
      if (job.signal?.aborted) { job.reject(makeAbort(job.signal)); continue; }
      active++;
      let released = false;
      job.resolve(() => { if (!released) { released=true;active--;drain(); } });
    }
  }
  function acquire(signal, priority = false) {
    if (signal?.aborted) return Promise.reject(makeAbort(signal));
    return new Promise((resolve,reject)=>{
      const job={signal,resolve,reject,abort:null,priority};
      job.abort=()=>{
        const index=waiting.indexOf(job);
        if(index>=0)waiting.splice(index,1);
        signal?.removeEventListener("abort",job.abort);
        reject(makeAbort(signal));
      };
      waiting.push(job);
      signal?.addEventListener("abort",job.abort,{once:true});
      drain();
    });
  }
  async function run(send,signal,{priority=false,onState}={}) {
    onState?.("queued");
    const release=await acquire(signal,priority);
    try {
      for(;;){
        await wait(signal,onState);
        if(signal?.aborted)throw makeAbort(signal);
        const gap=nextStartAt-now();
        if(gap>0){await sleep(gap,signal);continue;}
        nextStartAt=now()+minSpacing;break;
      }
      let value;
      try { value=await send(); }
      catch(error) { if(kazuIsRateLimited(error)||kazuIsTemporaryServiceFailure(error))record(error);throw error; }
      record(value);
      return value;
    } finally { release(); }
  }
  function cached(key,ttl,request,signal,onState) {
    if (signal?.aborted) return Promise.reject(makeAbort(signal));
    for (const [k,v] of cache) if(v.expires<=now())cache.delete(k);
    const hit=cache.get(key);
    if(hit){cache.delete(key);cache.set(key,hit);return Promise.resolve(hit.value);}
    let flight=flights.get(key);
    if(!flight){
      flight={controller:makeController(),users:0,done:false,promise:null,listeners:new Set(),phase:null};
      const current=flight;
      flight.promise=Promise.resolve().then(()=>{
        if(current.controller.signal.aborted)throw makeAbort(current.controller.signal);
        return request(current.controller.signal,phase=>{current.phase=phase;for(const listener of current.listeners){try{listener(phase);}catch{}}});
      }).then(value=>{
        if(!current.controller.signal.aborted && flights.get(key)===current){
          cache.set(key,{value,expires:now()+ttl});
          while(cache.size>cacheLimit)cache.delete(cache.keys().next().value);
        }
        return value;
      }).finally(()=>{
        current.done=true;
        if(flights.get(key)===current)flights.delete(key);
      });
      flights.set(key,flight);
    }
    flight.users++;
    if(typeof onState==="function"){flight.listeners.add(onState);if(flight.phase)try{onState(flight.phase);}catch{}}
    return new Promise((resolve,reject)=>{
      let finished=false;
      function finish(fn,value){
        if(finished)return;
        finished=true;signal?.removeEventListener("abort",onAbort);flight.listeners.delete(onState);
        flight.users--;
        if(!flight.done && flight.users===0){
          if(flights.get(key)===flight)flights.delete(key);
          flight.controller.abort();
        }
        fn(value);
      }
      const onAbort=()=>finish(reject,makeAbort(signal));
      signal?.addEventListener("abort",onAbort,{once:true});
      flight.promise.then(value=>finish(resolve,value),error=>finish(reject,error));
      if(signal?.aborted)onAbort();
    });
  }
  function pruneInvalidCache(){
    let removed=0;
    for(const [key,entry] of cache){
      if(!entry || entry.expires<=now() || kazuInvalidCacheValue(entry.value)){
        cache.delete(key);removed++;
      }
    }
    return removed;
  }
  return {run,wait,remaining,cached,pruneInvalidCache,clearCache:()=>{const count=cache.size;cache.clear();return count;}};
}
function kazuMetadataCacheTtl(path,options={}) {
  const query=options.query || {};
  if(options.cache && options.cache!=="default" || Object.keys(options.headers || {}).length ||
     query.raw || query.token || query.continuation || path.includes("====token"))return 0;
  if(path==="/api/search" || path==="/api/suggest/")return 300000;
  if(path.startsWith("/api/video/"))return 180000;
  if(path.startsWith("/api/channel/"))return 180000;
  return 0;
}
const kazuApiTraffic = createKazuApiTraffic({sleep:lp,makeAbort:ep,minSpacing:300,cacheLimit:20,onRateLimitWait:()=>kazuClearMusicCachesOnError({status:429,code:"RATE_LIMITED"})});
function clearApiResponseCache() { return kazuApiTraffic.clearCache(); }
function pruneInvalidMusicApiCaches(){
  let removed=kazuApiTraffic.pruneInvalidCache();
  const now=Date.now();
  for(const [key,entry] of Bf){
    if(!entry || now-entry.createdAt>=300000 || kazuInvalidCacheValue(entry.data)){
      Bf.delete(key);removed++;
    }
  }
  return removed;
}
async function up(path, options = {}) {
  let timeout=Qf(options.timeout);
  try { if(cd())timeout=0; } catch {}
  const retries=$f(options.retries);
  const url=Zf(path,options.query).toString();
  const safeUrl=Zl(url);
  const proxyUrl=options.disableProxy===true?"":ef().url;
  const proxyTransport=af(Boolean(proxyUrl)&&nf());
  const priority=/^\/api\/stream\/[A-Za-z0-9_-]{11}$/.test(path);
  const context={timeout,retries,url,safeUrl,proxyUrl,proxyTransport,priority};
  const request=(signal,onState=options.onRequestState)=>kazuGetJsonNetwork({...options,signal,onRequestState:onState},context);
  const ttl=kazuMetadataCacheTtl(path,options);
  if(!ttl)return request(options.signal);
  const key=JSON.stringify([url,proxyUrl,proxyTransport,timeout,retries,options.retries===0]);
  return kazuApiTraffic.cached(key,ttl,request,options.signal,options.onRequestState);
}
async function kazuGetJsonNetwork(options, context) {
  const {
    query = {},
    signal,
    headers = {},
    cache,
  } = options;
  const {timeout,retries,url,safeUrl,proxyUrl,proxyTransport,priority}=context;
  const onState=phase=>{try{options.onRequestState?.(phase);}catch{}};
  const maxRateRetries=options.retries===0 ? 0 : 2;
  let rateRetries=0;

  if (signal?.aborted) {
    throw cp(ep(signal, safeUrl), proxyUrl, proxyTransport);
  }

  let lastError = null;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try { await kazuApiTraffic.wait(signal,onState); }
    catch(error) {
      const problem=signal?.aborted ? ep(signal,safeUrl) : new Gf(error.message,{code:error.code,status:error.status,payload:error.payload,retryable:false});
      throw cp(problem,proxyUrl,proxyTransport);
    }
    const controller = new AbortController();
    let timedOut = false;
    let timeoutId = null;
    const onExternalAbort = () => controller.abort(signal?.reason);

    if (signal) signal.addEventListener("abort", onExternalAbort, { once: true });
    if (timeout > 0) {
      timeoutId = setTimeout(() => {
        timedOut = true;
        controller.abort();
      }, timeout);
    }

    try {
      const send = (targetUrl, overrides = {}) => kazuApiTraffic.run(() => {
        onState(targetUrl.includes("/api/__guard/") ? "auth" : "fetching");
        return sp(targetUrl, {
        method: "GET",
        headers: {
          Accept: "application/json",
          ...headers,
        },
        credentials: "omit",
        redirect: "follow",
        ...(overrides.cache || cache ? { cache: overrides.cache || cache } : {}),
        signal: overrides.signal || controller.signal,
      }, proxyUrl, proxyTransport);
      },overrides.signal || controller.signal,{priority,onState});
      const response = await Bu(url, {
        send,
        signal: controller.signal,
      });
      const result = op(response.payload, response, safeUrl);
      if (proxyUrl) {
        Mf(proxyUrl, { transport: proxyTransport });
      }
      return result;
    } catch (cause) {
      if (signal?.aborted) {
        lastError = ep(signal, safeUrl);
      } else if (timedOut) {
        lastError = tp(timeout, safeUrl);
      } else if (cause instanceof Gf) {
        lastError = cause;
      } else if (cause?.code === "INVALID_JSON") {
        lastError = new Gf("SiaTube API returned invalid JSONP", {
          code: "INVALID_JSON",
          url: safeUrl,
          retryable: true,
        });
      } else if (typeof cause?.code === "string") {
        lastError = new Gf(cause.message, {
          code: cause.code,
          status: cause.status,
          payload: cause.payload,
          url: safeUrl,
          retryable: cause.retryable === true,
        });
        if (cause.name === "AbortError") lastError.name = "AbortError";
      } else {
        lastError = new Gf("Failed to reach the SiaTube API", {
          code: "NETWORK_ERROR",
          url: safeUrl,
          retryable: true,
        });
      }
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
      if (signal) signal.removeEventListener("abort", onExternalAbort);
    }

    if ([401,403].includes(Number(lastError.status))) throw cp(lastError,proxyUrl,proxyTransport);
    if (kazuIsRateLimited(lastError)) {
      if (!lastError.retryable || rateRetries>=maxRateRetries) throw cp(lastError,proxyUrl,proxyTransport);
      rateRetries++;
      // Independent bounded rate-limit retry budget. The shared gate respects
      // Retry-After and prevents every caller from immediately retrying.
      attempt--;
      continue;
    }
    if (!lastError.retryable || attempt >= retries) {
      throw cp(lastError, proxyUrl, proxyTransport);
    }
    const retryDelay = Ff * (attempt + 1);
    onState("retrying");
    try {
      await lp(retryDelay, signal);
    } catch (cause) {
      throw cp(cause, proxyUrl, proxyTransport);
    }
  }

  throw cp(
    lastError || new Gf("SiaTube API request failed"),
    proxyUrl,
    proxyTransport,
  );
}
async function dp(path, options = {}, videoId = "") {
  const { signal } = options;
  if (signal?.aborted) throw ep(signal);

  // Request the API's embedded-image representation, as used by the
  // earlier working thumbnail release. Keep existing authentication,
  // transport, request limits, cancellation, and error handling intact.
  const mode = "txt";
  const payload = await up(path, {
    ...options,
    query: { ...options.query, img: mode },
  });
  if (signal?.aborted) throw ep(signal);
  return Md(payload, { mode, videoId });
}

function fp(e,t={}){let n=typeof e==`string`?{q:e}:e||{},r=typeof e==`object`&&e?{...Xf(e),...Xf(t)}:Xf(t),i=n.q??n.query,a=typeof i==`string`?i.trim():``,o=typeof n.token==`string`?n.token.trim():``;if(!a&&!o)throw Kf(`q or token is required`);return dp(`/api/search`,{...r,query:{q:a||void 0,token:o||void 0,raw:Yf(n.raw)}})}function pp(e,t={}){let n=qf(e,`keyword`);return up(`/api/suggest/`,{...Xf(t),query:{keyword:n}})}function mp(e,t={}){let n=t.depth;if(n!==void 0&&(!Number.isInteger(Number(n))||Number(n)<0))throw Kf(`depth must be a non-negative integer`);let r=qf(e,`id`),i=r,a=t.token,o=n;return n!==void 0&&(i=t.token?`${r}====token==i==${t.token}==p==depth==i==${n}`:`${r}====depth==i==${n}`,a=void 0,o=void 0),dp(`/api/video/${Jf(i,`id`)}`,{...Xf(t),query:{token:a,depth:o,raw:Yf(t.raw)}},r)}function hp(e,t={}){let n=qf(e,`videoId`);if(t.sort!==void 0&&t.sort!==`top`&&t.sort!==`new`)throw Kf(`sort must be 'top' or 'new'`);return up(`/api/comments`,{...Xf(t),query:{videoId:n,sort:t.sort,continuation:t.continuation,raw:Yf(t.raw)}})}function gp(e,t,n={}){return up(`/api/comment/replies`,{...Xf(n),query:{videoId:qf(e,`videoId`),continuation:qf(t,`continuation`),raw:Yf(n.raw)}})}function _p(e,t={}){return dp(`/api/channel/${Jf(e,`id`)}`,{...Xf(t),query:{raw:Yf(t.raw)}})}function vp(e,t={}){return dp(`/api/playlist/${Jf(e,`id`)}`,{...Xf(t),query:{token:t.token,v:t.v,raw:Yf(t.raw)}})}function yp(e,t){return t?t.aborted?Promise.reject(ep(t)):new Promise((n,r)=>{let i=()=>{t.removeEventListener(`abort`,i),r(ep(t))};t.addEventListener(`abort`,i,{once:!0}),e.then(e=>{t.removeEventListener(`abort`,i),n(e)},e=>{t.removeEventListener(`abort`,i),r(e)})}):e}function bp(e,t={}){let n=qf(e,`videoId`);if(!/^[A-Za-z0-9_-]{11}$/.test(n))throw Kf(`videoId must be an 11-character YouTube video ID`);if(t.signal?.aborted)return Promise.reject(ep(t.signal));let r=t.origin===void 0?``:qf(t.origin,`origin`),i=`${n}\u0000${r}`,a=Date.now();Wf(a);let o=Bf.get(i);if(!t.forceRefresh&&o&&a-o.createdAt<3e5)return yp(Promise.resolve(o.data),t.signal);o&&Bf.delete(i);let s=Vf.get(i);if(!s){let e=new AbortController;s=up(`/api/stream/${Jf(n,`videoId`)}`,{...Xf({...t,signal:e.signal}),query:{origin:r||void 0}}).then(e=>(Bf.set(i,{createdAt:Date.now(),data:e}),e)).finally(()=>{Vf.get(i)===s&&Vf.delete(i)}),s.cancel=()=>e.abort(),Vf.set(i,s)}return yp(s,t.signal)}function xp(e,t={}){let n=qf(e,`videoId`);if(!/^[A-Za-z0-9_-]{11}$/.test(n))throw Kf(`videoId must be an 11-character YouTube video ID`);return up(`/api/stream/youtubeeducation/${Jf(n,`videoId`)}`,{...Xf(t),query:{origin:`siatube`},cache:`no-store`})}function Sp(e={}){return up(`/api/stream/status`,{...Xf(e),cache:`no-store`})}async function Cp(e,t){if(!e)return[];try{let n=await pp(e,{signal:t});return Array.isArray(n)?n.filter(e=>typeof e==`string`):[]}catch(e){return e.name!==`AbortError`&&console.error(`fetchSearchSuggestions error`,e),[]}}function wp(e,t,n){if(n===0)return-1;let r=e+t;return r<0&&(r=n-1),r>=n&&(r=0),r}var Tp=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n},Ep={class:`header-wrapper fixed-header`},Dp=[`aria-expanded`],Op={style:{width:`100%`,height:`100%`,display:`block`,fill:`currentcolor`}},kp={xmlns:`http://www.w3.org/2000/svg`,height:`24`,viewBox:`0 0 24 24`,width:`24`,focusable:`false`,"aria-hidden":`true`,style:{"pointer-events":`none`,display:`inherit`,width:`100%`,height:`100%`}},Ap=[`onKeydown`],jp={type:`submit`,class:`search-button`,"aria-label":`検索`},Mp=[`src`],Np={key:1,class:`suggestions-list`,role:`listbox`},Pp=[`onMousedown`,`aria-selected`],Fp=Tp({__name:`HeaderSearch`,props:{sidebarOpen:{type:Boolean,default:!0}},emits:[`search`,`toggle-dark-mode`,`toggle-sidebar`,`open-settings`],setup(e,{emit:t}){let n=t,r=V(``),i=V([]),a=V(-1),o=null,s=null,c=()=>{clearTimeout(s),s=null,o&&o.abort(),o=null},l=V(null),u=V(`device`),d=V(!1),f=null,p=()=>{try{d.value=document&&document.documentElement&&document.documentElement.classList?document.documentElement.classList.contains(`dark-mode`):!1}catch{d.value=!1}},m=e,h=e=>{l.value&&!l.value.contains(e.target)&&closeSearchSuggestions()};
const SEARCH_HISTORY_KEY = "kazu-search-history-v1";
const SEARCH_HISTORY_LIMIT = 20;
const searchHistory = V(loadSearchHistory());
const historyMode = V(false);
function loadSearchHistory() {
  try {
    const values = JSON.parse(localStorage.getItem(SEARCH_HISTORY_KEY) || "[]");
    return Array.isArray(values)
      ? [...new Set(values.filter(value => typeof value === "string" && value.trim()).map(value => value.trim()))].slice(0, SEARCH_HISTORY_LIMIT)
      : [];
  } catch { return []; }
}
function rememberSearch(keyword) {
  searchHistory.value = [keyword, ...searchHistory.value.filter(value => value !== keyword)].slice(0, SEARCH_HISTORY_LIMIT);
  try { localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(searchHistory.value)); } catch {}
}
function showSearchHistory() {
  c();
  historyMode.value = true;
  i.value = [...searchHistory.value];
  a.value = -1;
}
function closeSearchSuggestions() {
  c();
  historyMode.value = false;
  i.value = [];
  a.value = -1;
}

xr(()=>{document.addEventListener(`click`,h);try{u.value=id(),d.value=ld(u.value)}catch{u.value=`device`,d.value=ld(u.value)}try{p(),window.MutationObserver&&(f=new MutationObserver(()=>p()),f.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`]}))}catch{}}),wr(()=>{c(),document.removeEventListener(`click`,h);try{f&&f.disconnect()}catch{}});let g=()=>{closeSearchSuggestions();let e=r.value.trim();if(!e){showSearchHistory();return;}s=setTimeout(async()=>{s=null;let t=new AbortController;o=t;let n=await Cp(e,t.signal);t.signal.aborted||o!==t||(i.value=n,a.value=-1,o=null)},2e3)},_=e=>{a.value=wp(a.value,e,i.value.length),a.value>=0&&(r.value=i.value[a.value])},v=e=>{if(e?.isComposing||e?.keyCode===229)return;e?.preventDefault();e?.target?.blur();b()},y=e=>{r.value=i.value[e],b()},b=()=>{l.value?.querySelector("input")?.blur();c();let e=r.value.trim();e&&(rememberSearch(e),closeSearchSuggestions(),n(`search`,e))},x=()=>{r.value=``,showSearchHistory()};U(d,e=>{},{deep:!0});let S=()=>{n(`toggle-sidebar`,!m.sidebarOpen)};return(t,n)=>(K(),q(`div`,{...Ep,class:R([Ep.class,{"kazu-music-header":t.$route.path===`/music`}])},[Y(`button`,{type:`button`,class:`toggle-sidebar-button`,onClick:S,"aria-label":`サイドバーを切り替え`,"aria-expanded":e.sidebarOpen},[Y(`div`,Op,[(K(),q(`svg`,kp,[...n[4]||=[Y(`path`,{d:`M20 5H4a1 1 0 000 2h16a1 1 0 100-2Zm0 6H4a1 1 0 000 2h16a1 1 0 000-2Zm0 6H4a1 1 0 000 2h16a1 1 0 000-2Z`},null,-1)]]))])],8,Dp),Y(`button`,{type:`button`,class:`home-button header-brand`,onClick:n[0]||=e=>t.$router.push(t.$route.path===`/music`?`/music`:`/`),"aria-label":`トップページへ戻る`},[Y("span",{class:"brand-play-icon","aria-hidden":"true"}),Y("span",{class:"brand-name"},[Y("span",{class:"brand-main"},t.$route.path==="/music"?"KazuMusic":"Kazu Tube"),Y("small",null,"for LINK BASE")])]),isStandaloneMusicEdition()?Y("button",{class:"kazu-music-header-action",type:"button",style:"flex-shrink:0;border:1px solid var(--border-color);border-radius:999px;background:var(--bg-secondary);color:var(--text-primary);padding:8px 10px;min-height:40px;font-size:12px;cursor:pointer","aria-label":"設定",onClick:()=>t.$emit("open-settings")},"⚙ 設定"):Y("a",{class:"kazu-music-header-action",href:"https://script.google.com/macros/s/AKfycbwtumg4suF9CifsEX_KpxaHX1CjPoAEBH8Rf7OZSDitE52NNZOGw6-MdiH-zKK3Kcsd/exec",target:"_blank",rel:"noopener noreferrer",style:"display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;border:1px solid var(--border-color);border-radius:999px;background:var(--bg-secondary);color:var(--text-primary);padding:8px 10px;min-height:40px;box-sizing:border-box;font-size:12px;font-weight:600;white-space:nowrap;text-decoration:none;cursor:pointer","aria-label":"KazuMusicを新しいタブで開く"},"♫ KazuMusic"),Y(`form`,{onSubmit:fs(b,[`prevent`]),class:`header-search`,ref_key:`searchFormRef`,ref:l},[Nn(Y(`input`,{type:`text`,"onUpdate:modelValue":n[1]||=e=>r.value=e,onInput:g,onFocus:showSearchHistory,onClick:showSearchHistory,onKeydown:[ms(fs(closeSearchSuggestions,[`prevent`]),[`esc`]),n[2]||=ms(fs(e=>_(1),[`prevent`]),[`down`]),n[3]||=ms(fs(e=>_(-1),[`prevent`]),[`up`]),ms(v,[`enter`])],placeholder:`キーワードを入力...`,autocomplete:`off`,class:`search-input`,"aria-label":`動画を検索`,enterkeyhint:`search`},null,40,[`onKeydown`,`onFocus`,`onClick`]),[[ns,r.value]]),r.value?(K(),q(`button`,{key:0,type:`button`,class:`clear-button`,onClick:x,"aria-label":`入力をクリア`},` × `)):Q(``,!0),Y(`button`,jp,[Y(`img`,{src:d.value?H(Tl):H(wl),alt:`🔍`,style:{width:`20px`,height:`20px`}},null,8,Mp)]),i.value.length?(K(),q(`ul`,{...Np,"aria-label":historyMode.value?`検索履歴`:`検索候補`},[(K(!0),q(G,null,W(i.value,(e,t)=>(K(),q(`li`,{key:t,class:R({selected:t===a.value}),onMousedown:fs(()=>{},[`prevent`]),onClick:()=>y(t),role:`option`,"aria-selected":t===a.value},z(historyMode.value?`◷  `+e:e),43,[`onClick`,`aria-selected`]))),128))])):Q(``,!0)],544)]))}},[[`__scopeId`,`data-v-58aa4175`]]);
// One interruptible physical spring, shared by pointer and route changes.
const glassClamp = (v, min, max) => Math.max(min, Math.min(max, v));
function stepGlassDockSpring(state, target, elapsed, stiffness = 250, damping = 20) {
  let remaining = glassClamp(elapsed, 0, 0.05);
  let { position, velocity } = state;
  while (remaining > 0) {
    const dt = Math.min(remaining, 1 / 120);
    velocity += (stiffness * (target - position) - damping * velocity) * dt;
    position += velocity * dt;
    remaining -= dt;
  }
  return Math.abs(position - target) < 0.001 && Math.abs(velocity) < 0.015
    ? { position: target, velocity: 0 } : { position, velocity };
}
function glassDockShape(velocity, pressed) {
  const stretch = Math.min(0.27, Math.abs(velocity) * 0.018);
  const touch = glassClamp(pressed, -0.1, 1.2);
  return { x: 1 + stretch + touch * 0.13, y: 1 - stretch * 0.44 + touch * 0.07 };
}
function mountGlassDockMotion(nav) {
  const doc = nav?.ownerDocument, win = doc?.defaultView;
  if (!nav || !win?.requestAnimationFrame || !win.MutationObserver) return () => {};
  const items = Array.from(nav.querySelectorAll(".sidebar-item"));
  if (items.length !== 5) return () => {};
  const reduced = win.matchMedia?.("(prefers-reduced-motion: reduce)");
  const selected = () => doc.body.classList.contains("settings-modal-open")
    ? 4 : items.findIndex(item => item.classList.contains("active"));
  const still = position => ({ position, velocity: 0 });
  let active = selected(), target = Math.max(0, active);
  let x = still(target), press = still(0), opacity = still(active >= 0 ? 1 : 0);
  let pressTarget = 0, opacityTarget = opacity.position;
  let frame = null, lastTime = null, timer = null, pointer = null, pressedIndex = -1;
  let disposed = false;
  function paint() {
    const shape = glassDockShape(x.velocity, press.position);
    nav.style.setProperty("--kg-lens-offset", (glassClamp(x.position, -0.08, 4.08) * 100).toFixed(3) + "%");
    nav.style.setProperty("--kg-lens-scale-x", shape.x.toFixed(4));
    nav.style.setProperty("--kg-lens-scale-y", shape.y.toFixed(4));
    nav.style.setProperty("--kg-lens-opacity", String(glassClamp(opacity.position, 0, 1)));
  }
  function settled(s, t) { return s.position === t && s.velocity === 0; }
  function tick(now) {
    frame = null;
    if (disposed) return;
    const dt = lastTime === null ? 1 / 60 : Math.max(0, (now - lastTime) / 1000);
    lastTime = now;
    x = stepGlassDockSpring(x, target, dt);
    press = stepGlassDockSpring(press, pressTarget, dt, 360, 22);
    opacity = stepGlassDockSpring(opacity, opacityTarget, dt, 300, 30);
    paint();
    if (!settled(x, target) || !settled(press, pressTarget) || !settled(opacity, opacityTarget)) frame = win.requestAnimationFrame(tick);
    else lastTime = null;
  }
  function wake() {
    if (disposed) return;
    if (reduced?.matches) {
      if (frame !== null) win.cancelAnimationFrame(frame);
      frame = null; lastTime = null;
      x = still(target); press = still(0); opacity = still(opacityTarget); paint();
    } else if (frame === null) frame = win.requestAnimationFrame(tick);
  }
  function clearRelease() {
    if (timer !== null) win.clearTimeout(timer);
    timer = null;
  }
  function sync() {
    const next = selected(), changed = next !== active;
    active = next;
    if (pointer !== null || (timer !== null && !changed)) return;
    clearRelease();
    if (active >= 0) {
      if (opacity.position < 0.05) x = still(active);
      target = active;
    }
    pressTarget = 0;
    opacityTarget = active >= 0 ? 1 : 0;
    wake();
  }
  function follow(event) {
    const bounds = items[pressedIndex]?.getBoundingClientRect();
    if (!bounds?.width) return;
    const offset = glassClamp((event.clientX - bounds.left - bounds.width / 2) / bounds.width, -0.14, 0.14);
    target = glassClamp(pressedIndex + offset, 0, 4);
    wake();
  }
  function down(event) {
    if (pointer !== null || event.button !== 0 || event.isPrimary === false) return;
    const index = items.indexOf(event.target?.closest?.(".sidebar-item"));
    if (index < 0) return;
    clearRelease();
    pointer = event.pointerId; pressedIndex = index;
    items[index].dataset.kgPressed = "true";
    if (opacity.position < 0.05) x = still(index);
    pressTarget = 1; opacityTarget = 1; follow(event);
  }
  function move(event) { if (pointer !== null && event.pointerId === pointer) follow(event); }
  function release(event, cancelled = false) {
    if (pointer === null || (event && event.pointerId !== pointer)) return;
    const index = pressedIndex;
    delete items[index].dataset.kgPressed;
    pointer = null; pressedIndex = -1; pressTarget = 0;
    clearRelease();
    if (cancelled) { sync(); return; }
    target = index; opacityTarget = 1; wake();
    timer = win.setTimeout(() => { timer = null; sync(); }, 140);
  }
  const up = event => release(event), cancel = event => release(event, true), blur = () => release(null, true);
  const observer = new win.MutationObserver(sync);
  observer.observe(nav, { attributes: true, subtree: true, attributeFilter: ["class"] });
  observer.observe(doc.body, { attributes: true, attributeFilter: ["class"] });
  nav.addEventListener("pointerdown", down, { passive: true });
  win.addEventListener("pointermove", move, { passive: true });
  win.addEventListener("pointerup", up, { passive: true });
  win.addEventListener("pointercancel", cancel, { passive: true });
  win.addEventListener("blur", blur);
  if (reduced?.addEventListener) reduced.addEventListener("change", wake);
  else reduced?.addListener?.(wake);
  paint(); nav.dataset.kgSpring = "true";
  return () => {
    disposed = true; clearRelease();
    if (frame !== null) win.cancelAnimationFrame(frame);
    observer.disconnect();
    nav.removeEventListener("pointerdown", down);
    win.removeEventListener("pointermove", move);
    win.removeEventListener("pointerup", up);
    win.removeEventListener("pointercancel", cancel);
    win.removeEventListener("blur", blur);
    if (reduced?.removeEventListener) reduced.removeEventListener("change", wake);
    else reduced?.removeListener?.(wake);
    if (pressedIndex >= 0) delete items[pressedIndex].dataset.kgPressed;
    delete nav.dataset.kgSpring;
    for (const key of ["offset", "scale-x", "scale-y", "opacity"]) nav.style.removeProperty("--kg-lens-" + key);
  };
}

var Ip={name:`Sidebar`,props:{open:{type:Boolean,default:!0},isWatchPage:{type:Boolean,default:!1}},setup(e){let dockNav=V(null),disposeGlassDock=()=>{},t=V(e.open),n=V(window.innerWidth),r=In(`settingsModal`,{}),i=`youtube_sidebar_state`,a=$(()=>{let t=e.isWatchPage?1e3:790;return n.value<t}),o=()=>{t.value=e.open},s=()=>{n.value=window.innerWidth,o(),l()},c=()=>{a.value&&(t.value=!t.value)},l=()=>{let e=document.body,n=`open`;a.value?n=`hidden`:t.value||(n=`compact`),e.classList.toggle(`sidebar-compact`,n===`compact`),e.classList.toggle(`sidebar-hidden`,n===`hidden`);let r={open:`250px`,compact:`70px`,hidden:`0px`}[n]||`250px`;e.style.setProperty(`--sidebar-offset`,r),console.log(`[Sidebar.vue] updateBodyClass: isOpen=${t.value}, isHidden=${a.value}, state=${n}, stored=${localStorage.getItem(i)}`);try{localStorage.setItem(i,n),console.log(`[Sidebar.vue] Saved to localStorage: youtube_sidebar_state=${n}`)}catch(e){console.error(`[Sidebar.vue] Failed to save to localStorage`,e)}},u=()=>{console.log(`[Sidebar.vue] openSettings called`),console.log(`[Sidebar.vue] settingsModal object:`,r),console.log(`[Sidebar.vue] settingsModal.openSettingsModal exists:`,!!r?.openSettingsModal),r?.openSettingsModal?(console.log(`[Sidebar.vue] Calling openSettingsModal()`),r.openSettingsModal()):console.warn(`[Sidebar.vue] WARNING: openSettingsModal is not available`)},d=zs();return xr(()=>{try{localStorage.removeItem(i),console.log(`[Sidebar.vue] Cleared persisted sidebar state, using screen-size defaults`)}catch(e){console.warn(`[Sidebar.vue] Failed to clear sidebar state from localStorage`,e)}o(),l();try{vn(()=>{l()})}catch{l()}window.addEventListener(`resize`,s)}),U(()=>e.open,e=>{t.value=e}),U([t,a],()=>{l()}),Tr(()=>{disposeGlassDock();window.removeEventListener(`resize`,s);let e=document.body;e.classList.remove(`sidebar-compact`),e.classList.remove(`sidebar-hidden`)}),{dockNav,isOpen:t,isHidden:a,viewportWidth:n,settingsModal:r,openSettings:u,isActive:e=>d.path===e,toggleSidebarInHiddenMode:c}},methods:{isActive(e){return this.$route.path===e}}},Lp={ref:"dockNav",class:`sidebar-nav`,"aria-label":`メインメニュー`},Rp={class:`sidebar-icon`},zp={class:`yt-icon-shape style-scope yt-icon ytSpecIconShapeHost`},Bp={style:{width:`100%`,height:`100%`,display:`block`,fill:`currentcolor`}},Vp={xmlns:`http://www.w3.org/2000/svg`,height:`24`,viewBox:`0 0 24 24`,width:`24`,focusable:`false`,"aria-hidden":`true`,style:{"pointer-events":`none`,display:`inherit`,width:`100%`,height:`100%`}},Hp={class:`sidebar-icon`},Up={class:`yt-icon-shape style-scope yt-icon ytSpecIconShapeHost`},Wp={style:{width:`100%`,height:`100%`,display:`block`,fill:`currentcolor`}},Gp={xmlns:`http://www.w3.org/2000/svg`,height:`24`,viewBox:`0 0 24 24`,width:`24`,focusable:`false`,"aria-hidden":`true`,style:{"pointer-events":`none`,display:`inherit`,width:`100%`,height:`100%`}},Kp={class:`sidebar-icon`},qp={class:`yt-icon-shape style-scope yt-icon ytSpecIconShapeHost`},Jp={style:{width:`100%`,height:`100%`,display:`block`,fill:`currentcolor`}},Yp={xmlns:`http://www.w3.org/2000/svg`,height:`24`,viewBox:`0 0 24 24`,width:`24`,focusable:`false`,"aria-hidden":`true`,style:{"pointer-events":`none`,display:`inherit`,width:`100%`,height:`100%`}},Xp={class:`sidebar-icon`},Zp={class:`yt-icon-shape style-scope yt-icon ytSpecIconShapeHost`},Qp={style:{width:`100%`,height:`100%`,display:`block`,fill:`currentcolor`}},$p={xmlns:`http://www.w3.org/2000/svg`,height:`24`,viewBox:`0 0 24 24`,width:`24`,focusable:`false`,"aria-hidden":`true`,style:{"pointer-events":`none`,display:`inherit`,width:`100%`,height:`100%`}},em={class:`sidebar-icon`},tm={class:`yt-icon-shape style-scope yt-icon ytSpecIconShapeHost`},nm={style:{width:`100%`,height:`100%`,display:`block`,fill:`currentcolor`}},rm={xmlns:`http://www.w3.org/2000/svg`,height:`24`,viewBox:`0 0 24 24`,width:`24`,focusable:`false`,"aria-hidden":`true`,style:{"pointer-events":`none`,display:`inherit`,width:`100%`,height:`100%`}};function im(e,t,n,r,i,a){let o=jr(`router-link`);return K(),q(`aside`,{class:R([`sidebar`,{"watch-sidebar":n.isWatchPage,"compact-mode":!r.isOpen&&!r.isHidden,"hidden-mode":r.isHidden,"is-open":r.isHidden&&r.isOpen}])},[Y(`nav`,Lp,[X(o,{to:`/`,class:R([`sidebar-item`,{active:a.isActive(`/`)}])},{default:Mn(()=>[Y(`span`,Rp,[Y(`span`,zp,[Y(`div`,Bp,[(K(),q(`svg`,Vp,[...t[1]||=[Y(`path`,{d:`m11.485 2.143-8 4.8-2 1.2a1 1 0 001.03 1.714L3 9.567V20a2 2 0 002 2h6v-7h2v7h6a2 2 0 002-2V9.567l.485.29a1 1 0 001.03-1.714l-2-1.2-8-4.8a1 1 0 00-1.03 0ZM5 8.366l7-4.2 7 4.2V20h-4v-5.5a1.5 1.5 0 00-1.5-1.5h-3A1.5 1.5 0 009 14.5V20H5V8.366Z`},null,-1)]]))])])]),t[2]||=Y(`span`,{class:`sidebar-label`},`ホーム`,-1)]),_:1},8,[`class`]),X(o,{to:`/subscriptions`,class:R([`sidebar-item`,{active:a.isActive(`/subscriptions`)}])},{default:Mn(()=>[Y(`span`,Hp,[Y(`span`,Up,[Y(`div`,Wp,[(K(),q(`svg`,Gp,[...t[3]||=[Y(`path`,{d:`M18 1H6a2 2 0 00-2 2h16a2 2 0 00-2-2Zm3 4H3a2 2 0 00-2 2v13a2 2 0 002 2h18a2 2 0 002-2V7a2 2 0 00-2-2ZM3 20V7h18v13H3Zm13-6.5L10 10v7l6-3.5Z`},null,-1)]]))])])]),t[4]||=Y(`span`,{class:`sidebar-label`},`登録チャンネル`,-1)]),_:1},8,[`class`]),X(o,{to:`/playlists`,class:R([`sidebar-item`,{active:a.isActive(`/playlists`)}])},{default:Mn(()=>[Y(`span`,Kp,[Y(`span`,qp,[Y(`div`,Jp,[(K(),q(`svg`,Yp,[...t[5]||=[Y(`path`,{d:`M16 15.395a.5.5 0 01.762-.426L22.5 18.5l-5.738 3.531a.5.5 0 01-.762-.425v-6.212ZM14 19H4a1 1 0 110-2h10v2Zm6-8a1 1 0 110 2H4a1 1 0 110-2h16Zm0-6a1 1 0 110 2H4a1 1 0 010-2h16Z`},null,-1)]]))])])]),t[6]||=Y(`span`,{class:`sidebar-label`},`再生リスト`,-1)]),_:1},8,[`class`]),X(o,{to:`/history`,class:R([`sidebar-item`,{active:a.isActive(`/history`)}])},{default:Mn(()=>[Y(`span`,Xp,[Y(`span`,Zp,[Y(`div`,Qp,[(K(),q(`svg`,$p,[...t[7]||=[Y(`path`,{d:`M8.76 1.487a11 11 0 11-7.54 12.706 1 1 0 011.96-.4 9 9 0 0014.254 5.38A9 9 0 0016.79 4.38 9 9 0 004.518 7H7a1 1 0 010 2H1V3a1 1 0 012 0v2.678a11 11 0 015.76-4.192ZM12 6a1 1 0 00-1 1v5.58l.504.288 3.5 2a1 1 0 10.992-1.736L13 11.42V7a1 1 0 00-1-1Z`},null,-1)]]))])])]),t[8]||=Y(`span`,{class:`sidebar-label`},`履歴`,-1)]),_:1},8,[`class`]),X(o,{to:"/downloads",class:R(["sidebar-item",{active:a.isActive("/downloads")}])},{default:Mn(()=>[Y("span",{class:"sidebar-icon"},[Y("svg",{viewBox:"0 0 24 24",width:"24",height:"24",fill:"none",stroke:"currentColor","stroke-width":"2","stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[Y("path",{d:"M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3"})])]),Y("span",{class:"sidebar-label"},"ダウンロード")]),_:1},8,["class"]),Y(`button`,{type:`button`,class:R([`sidebar-item sidebar-button`,{active:a.isActive(`/settings`)}]),onClick:t[0]||=(...e)=>r.openSettings&&r.openSettings(...e)},[Y(`span`,em,[Y(`span`,tm,[Y(`div`,nm,[(K(),q(`svg`,rm,[...t[9]||=[Y(`path`,{d:`M12.844 1h-1.687a2 2 0 00-1.962 1.616 3 3 0 01-3.92 2.263 2 2 0 00-2.38.891l-.842 1.46a2 2 0 00.417 2.507 3 3 0 010 4.525 2 2 0 00-.417 2.507l.843 1.46a2 2 0 002.38.892 3.001 3.001 0 013.918 2.263A2 2 0 0011.157 23h1.686a2 2 0 001.963-1.615 3.002 3.002 0 013.92-2.263 2 2 0 002.38-.892l.842-1.46a2 2 0 00-.418-2.507 3 3 0 010-4.526 2 2 0 00.418-2.508l-.843-1.46a2 2 0 00-2.38-.891 3 3 0 01-3.919-2.263A2 2 0 0012.844 1Zm-1.767 2.347a6 6 0 00.08-.347h1.687a4.98 4.98 0 002.407 3.37 4.98 4.98 0 004.122.4l.843 1.46A4.98 4.98 0 0018.5 12a4.98 4.98 0 001.716 3.77l-.843 1.46a4.98 4.98 0 00-4.123.4A4.979 4.979 0 0012.843 21h-1.686a4.98 4.98 0 00-2.408-3.371 4.999 4.999 0 00-4.12-.399l-.844-1.46A4.979 4.979 0 005.5 12a4.98 4.98 0 00-1.715-3.77l.842-1.459a4.98 4.98 0 004.123-.399 4.981 4.981 0 002.327-3.025ZM16 12a4 4 0 11-7.999 0 4 4 0 018 0Zm-4 2a2 2 0 100-4 2 2 0 000 4Z`},null,-1)]]))])])]),t[10]||=Y(`span`,{class:`sidebar-label`},`設定`,-1)],2)])],2)}var am=Tp(Ip,[[`render`,im],[`__scopeId`,`data-v-ded0e45f`]]),om={},sm={class:`watch-footer`,"aria-label":`サイト情報`};function cm(e,t){return K(),q(`footer`,sm,[...t[0]||=[Y(`nav`,{"aria-label":`外部リンク`},[Y(`a`,{href:`https://github.com/morigu812-svg/siatube`,target:`_blank`,rel:`noopener noreferrer`},`GitHub`)],-1)]])}var lm=Tp(om,[[`render`,cm],[`__scopeId`,`data-v-855a3251`]]),um={key:0,class:`settings-wrapper`},dm={class:`settings-modal-content`},fm={class:`settings-section`},pm=[`value`,`disabled`,`placeholder`,`style`,`aria-invalid`,`aria-describedby`],gm=[`disabled`,`aria-pressed`],_m={class:`proxy-jsonp-indicator`,"aria-hidden":`true`},vm={key:2,class:`proxy-jsonp-help`},ym={key:3,class:`proxy-check-status proxy-check-status-checking`,role:`status`,"aria-live":`polite`},bm={key:5,class:`proxy-check-status proxy-check-status-error`,role:`status`,"aria-live":`polite`},xm={class:`settings-section`},Sm=[`checked`],Cm=[`checked`],wm={class:`settings-section`},Tm=[`value`],Em=[`value`],Dm={class:`settings-section`},Om=[`checked`],km={class:`settings-section`},Am={class:`autoplay-setting-group`},jm=[`checked`],Mm={class:`autoplay-setting-group`},Nm=[`checked`],Pm={key:0,class:`filter-time`},Fm=[`value`],Im={class:`settings-section`},Lm=[`checked`],Rm=[`checked`],zm=[`checked`],Bm={class:`settings-section`},Vm=[`checked`],Um=`プロキシを経由して、正しくしあtubeサーバーに接続ができ有効なレスポンスが返って来ました来ました`,Wm=`youtube_settings`,Gm=Tp({__name:`SettingsView`,setup(e){const settingsRouter=Rs(),ambientTapCounter=createAmbientTapCounter();const handleAmbientHeadingTap=()=>{if(!D.value||!ambientTapCounter.tap())return;j();void enterShortsFromSettings(settingsRouter).catch(()=>{})};let t=In(`settingsModal`,{}),n=or(),r=`${n}-request-proxy-url`,i=`${n}-request-proxy-help`,a=`${n}-request-proxy-error`,o=`${n}-request-proxy-status-tooltip`,l=V(Xu()),u=V(!0),d=V(!0),f=V(!1),p=V(4),m=V(`device`),designMode=V(kazuGetDesign()),h=V(!0),g=V(`auto`),_=V(``),y=V(!1),b=V(`idle`),x=``,S=`fetch`,C=0,w=[`auto`,`2160p`,`1440p`,`1080p`,`720p`,`480p`,`360p`,`240p`,`144p`,`audio`],T={auto:`自動`,audio:`音声のみ`},E=V({});const mp4Quality=V(loadMp4Quality());const setMp4Quality=value=>{mp4Quality.value=saveMp4Quality(value)};const shortsMinimumViews=V(loadShortsMinimumViews());const handleShortsMinimumViewsChange=event=>{shortsMinimumViews.value=saveShortsMinimumViews(Number(event.target.value)*10000);event.target.value=String(shortsMinimumViews.value/10000)};xr(()=>{k(),typeof window<`u`&&(window.addEventListener(Wd,ue),window.addEventListener(Gd,de),window.addEventListener(Wu,P),window.addEventListener("kazu-playback-mode-changed",syncPlaybackSetting),window.addEventListener(`storage`,F)),pe();try{re(m.value)}catch{}A(),U([l,u,d,f,p,m,h,g],()=>{_e()},{deep:!0})});let D=$(()=>{return !!t?.isOpen?.value}),O=$(()=>{if(!_.value.trim())return``;try{return cf(_.value)===KAZU_JSONP_PROXY_URL?"JSONPプロキシは現在利用できません。":``}catch{return`http:// または https:// で始まり、認証情報・クエリ・ハッシュを含まないURLを入力してください。この値はまだ適用されていません。`}});U(D,e=>{ambientTapCounter.reset();if(e){l.value=Xu(),designMode.value=kazuGetDesign(),shortsMinimumViews.value=loadShortsMinimumViews(),u.value=Qu(),d.value=ed();let e=ef().url;y.value=nf(),_.value=e,pe(e),A()}}),U(m,e=>{try{re(e)}catch{}});let k=()=>{_.value=ef().url,y.value=nf(),u.value=Qu(),d.value=ed();try{let e=ve();if(e){l.value=Xu(),f.value=e.shortVideoFilterEnabled||!1,p.value=e.shortVideoFilterMinutes||4,td(f.value,p.value),m.value=e.displayMode||`device`,g.value=e.preferredQuality||`auto`;return}}catch{}l.value=Xu();let e=nd();f.value=e.enabled,p.value=e.minutes;try{m.value=id()}catch{m.value=`device`}try{g.value=sd()}catch{g.value=`auto`}try{h.value=cd()}catch{h.value=!0}},A=()=>{E.value={defaultPlaybackMode:l.value,autoplayEnabled:u.value,ambientLightEnabled:d.value,shortVideoFilterEnabled:f.value,shortVideoFilterMinutes:p.value,displayMode:m.value,preferredQuality:g.value,requestProxyUrl:_.value,requestProxyJsonpEnabled:y.value}},j=()=>{ambientTapCounter.reset();t?.closeSettingsModal&&t.closeSettingsModal()},syncPlaybackSetting=e=>{const mode=e?.detail?.mode;l.value=["1","2","3","mp4"].includes(mode)?mode:Xu();_.value=ef().url;y.value=nf();pe()},ee=e=>{l.value=e,Yu(e);if(_.value!==ef().url||y.value!==nf())syncPlaybackSetting()},M=e=>{u.value=!!e,Zu(u.value)},N=e=>{d.value=!!e,$u(d.value)},P=e=>{d.value=typeof e?.detail?.enabled==`boolean`?e.detail.enabled:ed()},F=e=>{(e.key===`yt_ambient_light_enabled_v1`||e.key===null)&&(d.value=ed())},te=e=>{f.value=e,td(e,p.value)},ne=e=>{p.value=e,td(f.value,e)},I=e=>{g.value=e;try{od(e)}catch{}},re=e=>{if(kazuIsYouTubeDesign())return;try{ld(e)?document.documentElement.classList.add(`dark-mode`):document.documentElement.classList.remove(`dark-mode`)}catch{}},ie=e=>{designMode.value=kazuSetDesign(e)},ae=e=>{h.value=!!e;try{ad(!!e)}catch{}},oe=e=>{if(kazuMp4ProxyLocked())return;_.value=e;try{(tf(e)!==x||se()!==S)&&L()}catch{L()}},L=()=>{C+=1,x=``,S=`fetch`,b.value=`idle`},se=()=>af(y.value),ce=()=>{try{return cf(_.value)}catch{return null}},le=e=>!e||![`checking`,`success`,`error`].includes(e.status)||e.url!==ef().url||e.url!==ce()||e.transport!==se()?!1:(x=e.url,S=e.transport,b.value=e.status,!0),ue=e=>{le(e?.detail)},de=()=>{let e=nf();e!==y.value&&(y.value=e,pe())},fe=async(e,t=`settings`,{force:n=!1}={})=>{L();let r=se();x=e,S=r,b.value=`checking`;let i=C;try{let a=await Tf(e,{reason:t,transport:r,force:n});if(i!==C)return;le(a)}catch{if(i!==C)return;b.value=`error`}},pe=(e=ef().url)=>{if(L(),!e)return;let t=hf(e,{transport:se()});t?le(t):fe(e,`restore`)},he=()=>{let e=ce();!e||e!==ef().url?L():fe(e,`manual-retry`,{force:!0})},ge=e=>{if(kazuMp4ProxyLocked())return;_.value=e;let t;try{t=tf(e)}catch{L();return}t?fe(t,`settings`):L()};wr(()=>{L(),typeof window<`u`&&(window.removeEventListener(Wd,ue),window.removeEventListener(Gd,de),window.removeEventListener(Wu,P),window.removeEventListener("kazu-playback-mode-changed",syncPlaybackSetting),window.removeEventListener(`storage`,F))});let _e=()=>{try{let e={defaultPlaybackMode:l.value,autoplayEnabled:u.value,ambientLightEnabled:d.value,shortVideoFilterEnabled:f.value,shortVideoFilterMinutes:p.value,disableTimeouts:h.value,displayMode:m.value,preferredQuality:g.value,timestamp:Date.now()};localStorage.setItem(Wm,JSON.stringify(e))}catch{}},ve=()=>{try{let e=localStorage.getItem(Wm);if(e){let t=JSON.parse(e);return t.disableTimeouts!==void 0&&(h.value=!!t.disableTimeouts),t}}catch{}return null};return(e,t)=>X(no,{name:`kg-sheet`},{default:Mn(()=>[D.value?(K(),q(`div`,um,[Y(`div`,{class:`settings-modal-overlay`,onClick:fs(j,[`self`])}),Y(`div`,{class:`settings-modal`,onClick:t[15]||=fs(()=>{},[`stop`])},[Y(`div`,{class:`settings-modal-header`},[isStandaloneMusicEdition()?Y("div",{class:"kazu-settings-heading"},[Y("h2",null,"設定"),Y("small",null,"再生・表示・通信の設定")]):(t[18]||=Y(`h2`,null,`設定`,-1)),Y(`button`,{type:`button`,class:`close-button`,onClick:j,"aria-label":`設定を閉じる`},` ✕ `)]),Y(`div`,dm,(sections=>isStandaloneMusicEdition()?[sections[2],sections[8],sections[7],sections[1],sections[9]]:sections)([(isStandaloneMusicEdition()?Q(``,!0):Y(`section`,{class:`settings-section`},[Y(`h3`,null,`エラー診断`),Y(`p`,{style:`font-size:.85rem;line-height:1.5`},"障害調査のため、匿名のエラー診断情報は初期設定で自動送信されます。チェック操作は不要です。検索語、動画ID、認証情報は送信しません。"),Y(`label`,null,[Y(`input`,{type:`checkbox`,checked:!kazuDiagnosticsEnabled(),disabled:!kazuDiagnosticsConfigured(),onChange:e=>kazuSetDiagnosticsEnabled(!e.target.checked)}),Z(` 匿名エラーログの自動送信を停止`)]),!kazuDiagnosticsConfigured()?Y(`small`,{style:`display:block`},`受信APIの設定待ち`):Q(``,!0),Y(`button`,{type:`button`,class:`proxy-default-button`,onClick:kazuTestDiagnostics},`エラー通信のテスト`),Y(`small`,{style:`display:block`},`GASから保存完了の応答が返るか確認します。`)])),Y(`section`,fm,[t[28]||=Y(`h3`,null,`リクエストプロキシ`,-1),Y(`label`,{for:r,class:`proxy-url-label`},[t[19]||=Z(` プロキシURL: `,-1),Y(`input`,{id:r,type:`url`,class:`proxy-url-input`,value:_.value,disabled:l.value==="mp4",placeholder:l.value==="mp4"?"MP4：プロキシ無効":"空欄の場合はプロキシ無効",style:l.value==="mp4"?{opacity:.45,cursor:"not-allowed"}:{},autocomplete:`off`,spellcheck:`false`,"aria-invalid":O.value?`true`:`false`,"aria-describedby":O.value?`${i} ${a}`:i,onInput:t[0]||=e=>oe(e.target.value),onChange:t[1]||=e=>ge(e.target.value),onKeydown:t[2]||=ms(e=>e.target.blur(),[`enter`])},null,40,pm)]),Y(`small`,{id:i,class:`proxy-url-help`},l.value==="mp4"?[Z("MP4再生時は通常プロキシ・JSONPプロキシを自動で無効にします（直接通信）。")]:[Z("未設定の場合はサイト既定のURLが自動設定されます。"),Y(`br`),Z("API通信は設定したプロキシを経由します。空欄にすると無効になります。")]),l.value!=="mp4"&&_.value.trim()!==KAZU_DEFAULT_PROXY_URL?Y(`button`,{key:`default-proxy`,type:`button`,class:`proxy-default-button`,onClick:()=>ge(KAZU_DEFAULT_PROXY_URL)},`既定のURLに戻す`):Q(``,!0),O.value?(K(),q(`small`,{key:1,id:a,class:`setting-error`,role:`alert`},z(O.value),1)):Q(``,!0),Y(`button`,{type:`button`,class:`proxy-jsonp-toggle`,disabled:!0,style:{opacity:.45,cursor:"not-allowed"},"aria-pressed":"false","aria-label":"JSONPは現在利用できません"},[Y(`span`,_m),Y(`span`,null,"JSONP（利用停止中）")]),Y(`small`,{class:`proxy-jsonp-help`},"現在JSONPは利用できません。"),b.value===`checking`?(K(),q(`div`,ym,[Y(KazuSkeleton,{variant:"menu",count:1,label:"プロキシ接続を確認しています",style:"flex:1;min-width:0"}),Y(`span`,null,z(y.value?`JSONPプロキシを確認しています…`:`プロキシを確認しています…`),1)])):b.value===`success`?(K(),q(`div`,{key:4,class:`proxy-check-status proxy-check-status-success`,role:`status`,"aria-live":`polite`,tabindex:`0`,"aria-describedby":o},[t[24]||=Y(`span`,{class:`proxy-check-icon`,"aria-hidden":`true`},`✔`,-1),t[25]||=Y(`strong`,null,`プロキシが有効です`,-1),t[26]||=Y(`span`,{class:`proxy-check-info`,"aria-hidden":`true`},`ⓘ`,-1),Y(`span`,{id:o,class:`proxy-check-tooltip`,role:`tooltip`},z(Um))])):b.value===`error`?(K(),q(`div`,bm,[t[27]||=Y(`span`,{class:`proxy-check-icon`,"aria-hidden":`true`},`!`,-1),Y(`span`,null,z(y.value?`JSONPプロキシを確認できませんでした`:`プロキシを確認できませんでした`),1),Y(`button`,{type:`button`,class:`proxy-check-retry`,onClick:he},` 再確認 `)])):Q(``,!0)]),Y(`section`,xm,[t[31]||=Y(`h3`,null,`デフォルト再生方式`,-1),Y(`label`,null,[Y(`input`,{type:`radio`,name:"kazu-default-playback",checked:l.value===`1`,onChange:t[4]||=e=>ee(`1`)},null,40,Sm),t[29]||=Z(` 通常`,-1)]),(isStandaloneMusicEdition()?Y(G,null,[Y(`div`,{class:"kazu-settings-mode-row",key:"music-type2"},[Y(`label`,{style:{margin:0,flex:"1 1 auto",minWidth:0}},[Y(`input`,{type:`radio`,name:"kazu-default-playback",checked:l.value===`2`,onChange:()=>ee(`2`)},null,40,[`checked`,`onChange`]),Z(` タイプ2`)]),Y(`select`,{class:`selector`,"aria-label":"タイプ2優先画質",style:{width:"auto",maxWidth:"100%",minWidth:0,flex:"0 1 auto"},value:g.value,onChange:e=>I(e.target.value)},[(K(),q(G,null,W(w,e=>Y(`option`,{key:e,value:e},z(T[e]||e),9,Em)),64))],40,[`value`,`onChange`])]),Y(`div`,{class:"kazu-settings-mode-row",key:"music-mp4"},[Y(`label`,{style:{margin:0,flex:"1 1 auto",minWidth:0}},[Y(`input`,{type:`radio`,name:"kazu-default-playback",checked:l.value===`mp4`,onChange:()=>ee(`mp4`)},null,40,[`checked`,`onChange`]),Z(` MP4モード`)]),Y(`select`,{class:`selector`,"aria-label":"MP4の画質",style:{width:"auto",maxWidth:"100%",minWidth:0,flex:"0 1 auto"},value:mp4Quality.value,onChange:e=>setMp4Quality(e.target.value)},[Y(`option`,{value:`360p`},`360p（速度優先）`),Y(`option`,{value:`720p`},`720p（画質優先）`),Y(`option`,{value:`auto`},`自動（720p優先）`)],40,[`value`,`onChange`])])]):Y(G,null,[Y(`label`,null,[Y(`input`,{type:`radio`,name:"kazu-default-playback",checked:l.value===`2`,onChange:t[5]||=e=>ee(`2`)},null,40,Cm),t[30]||=Z(` タイプ２(ストリームurl)`,-1)]),Y(`label`,null,[Y(`input`,{type:`radio`,name:"kazu-default-playback",checked:l.value===`mp4`,onChange:()=>ee(`mp4`)},null,8,[`checked`]),Z(` MP4モード`)])]))]),(isStandaloneMusicEdition()?Q(``,!0):Y(`section`,{class:`settings-section`},[Y(`h3`,null,`MP4モードの画質`),Y(`label`,null,[Z(`画質: `),Y(`select`,{class:`selector`,value:mp4Quality.value,onChange:e=>setMp4Quality(e.target.value)},[Y(`option`,{value:`360p`},`360p（速度優先）`),Y(`option`,{value:`720p`},`720p（画質優先）`),Y(`option`,{value:`auto`},`自動（720p優先）`)],40,[`value`,`onChange`])]),Y(`small`,null,`720pの音声付きMP4がなければ映像と音声を同期再生します。自動では720pが使えない場合に360pを試します。次の動画から適用されます。`)])),(isStandaloneMusicEdition()?Q(``,!0):Y(`section`,{class:`settings-section`},[Y(`h3`,null,`ショート動画の最低再生回数`),Y(`label`,null,[Y(`input`,{type:`number`,min:`0`,step:`any`,inputmode:`decimal`,value:shortsMinimumViews.value/10000,onChange:handleShortsMinimumViewsChange,style:{width:`7em`,maxWidth:`60%`,padding:`6px 8px`,border:`1px solid var(--border-color)`,borderRadius:`8px`,background:`var(--bg-primary)`,color:`var(--text-primary)`}},null,40,[`value`,`onChange`]),Z(` 万回以上`)]),Y(`small`,null,`0＝制限なし。例：10＝10万回以上、100＝100万回以上。設定変更はショートにすぐ適用されます。再生回数不明の動画は、制限ありの場合に除外されます。`)])),(isStandaloneMusicEdition()?Q(``,!0):Y(`section`,wm,[t[33]||=Y(`h3`,null,`タイプ２優先画質`,-1),Y(`label`,null,[t[32]||=Z(` 画質: `,-1),Y(`select`,{class:`selector`,value:g.value,onChange:t[6]||=e=>I(e.target.value)},[(K(),q(G,null,W(w,e=>Y(`option`,{key:e,value:e},z(T[e]||e),9,Em)),64))],40,Tm)]),t[34]||=Y(`small`,null,`自動、または指定解像度がない場合は自動選択になります`,-1)])),(isStandaloneMusicEdition()?Q(``,!0):Y(`section`,Dm,[Y(`h3`,null,[(isStandaloneMusicEdition()?Y(`span`,null,`アンビエントライト`):Y(`button`,{type:`button`,onClick:handleAmbientHeadingTap,style:{appearance:`none`,border:`0`,background:`transparent`,padding:`0`,color:`inherit`,font:`inherit`,cursor:`pointer`,touchAction:`manipulation`}},`アンビエントライト`))]),Y(`label`,null,[Y(`input`,{type:`checkbox`,checked:d.value,onChange:t[7]||=e=>N(e.target.checked)},null,40,Om),t[35]||=Z(` アンビエントライトを有効にする `,-1)]),t[37]||=Y(`small`,{class:`ambient-light-help`},` 動画の色をプレーヤーの周囲に広げます。タイプ２は再生映像に連動します。通常（タイプ１／YouTube Education）は初期状態でオフです。動画内の再生設定でオンにするたびに「このタブ」の共有許可が必要です。ここでオフにすると共有も終了します。 `,-1)])),Y(`section`,km,[t[45]||=Y(`h3`,null,`自動再生`,-1),Y(`div`,Am,[t[39]||=Y(`h4`,null,`自動再生モード`,-1),Y(`label`,null,[Y(`input`,{type:`checkbox`,checked:u.value,onChange:t[8]||=e=>M(e.target.checked)},null,40,jm),t[38]||=Z(` 自動再生を有効にする `,-1)]),Y(`small`,null,isStandaloneMusicEdition()?`対応する再生方式で動画の再生開始を自動化します`:`動画の再生開始と、終了後の次の動画への移動を自動化します`)]),(isStandaloneMusicEdition()?Q(``,!0):Y(`div`,Mm,[t[44]||=Y(`h4`,null,`自動再生フィルタ`,-1),Y(`label`,null,[Y(`input`,{type:`checkbox`,checked:f.value,onChange:t[9]||=e=>te(e.target.checked)},null,40,Nm),t[41]||=Z(` 指定時間以下の動画のみ自動再生 `,-1)]),f.value?(K(),q(`div`,Pm,[Y(`label`,null,[t[42]||=Z(` 制限時間（分）: `,-1),Y(`input`,{type:`number`,value:p.value,onChange:t[10]||=e=>ne(+e.target.value),min:`1`,max:`120`,step:`1`},null,40,Fm)]),t[43]||=Y(`br`,null,null,-1),Y(`small`,null,z(p.value)+`分以下の動画のみが自動再生対象になります`,1)])):Q(``,!0)]))]),Y(`section`,Im,[Y(`h3`,null,`表示設定`),Y(`div`,{class:`kazu-design-choices`,role:`radiogroup`,"aria-label":`デザイン`},[Y(`label`,null,[Y(`input`,{type:`radio`,name:`kazu-design`,checked:designMode.value===`liquid-glass`,onChange:()=>ie(`liquid-glass`)},null,40,Lm),Z(` リキッドグラス`)]),Y(`label`,null,[Y(`input`,{type:`radio`,name:`kazu-design`,checked:designMode.value===`youtube`,onChange:()=>ie(`youtube`)},null,40,Rm),Z(` YouTubeデザイン`)])]),Y(`small`,null,`デザインだけを切り替えます。再生設定などは変わりません。`)]),Y(`section`,Bm,[t[51]||=Y(`h3`,null,`その他`,-1),Y(`label`,null,[Y(`input`,{type:`checkbox`,checked:h.value,onChange:t[14]||=e=>ae(e.target.checked)},null,40,Vm),t[50]||=Z(` タイムアウトを無効化 `,-1)])])])),t[52]||=Y(`div`,{class:`settings-modal-footer`},null,-1)])])):Q(``,!0)]),_:1})}},[[`__scopeId`,`data-v-292ec7e9`]]),Km=`2.2.102`,qm=`https://raw.githubusercontent.com/morigu812-svg/siatube/refs/heads/main/version.txt`,Jm=`https://raw.githubusercontent.com/morigu812-svg/siatube/refs/heads/main/dist/`+(isStandaloneMusicEdition()?`kazutube-music-full.html.txt`:`siatube-full.html.txt`);function Ym(e){return String(e??``).trim().replace(/^["']|["']$/g,``).replace(/^v/i,``).trim()}function Xm(e,t){let n=Ym(e).split(/[.-]/),r=Ym(t).split(/[.-]/),i=Math.max(n.length,r.length);for(let e=0;e<i;e+=1){let t=n[e]??`0`,i=r[e]??`0`,a=/^\d+$/.test(t)?Number(t):null,o=/^\d+$/.test(i)?Number(i):null,s=a!==null&&o!==null?a-o:t.localeCompare(i,void 0,{numeric:!0});if(s!==0)return s<0?-1:1}return 0}async function fetchReleaseText(url, accept, timeoutMs) {
  const controller = new AbortController();
  let timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error("Release request timed out"));
    }, timeoutMs);
  });
  try {
    return await Promise.race([
      (async () => {
        const releaseUrl=isStandaloneMusicEdition()?url+(url.includes("?")?"&":"?")+"refresh="+Date.now():url;
        const response = await fetch(releaseUrl, {
          cache: "no-store", redirect: "follow",
          headers: { Accept: accept }, signal: controller.signal,
        });
        if (!response.ok) throw new Error("Release request failed: " + response.status);
        return await response.text();
      })(),
      deadline,
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function Zm(e){const n=Ym(await fetchReleaseText(e,"text/plain",10000));if(!n||!/^\d+(?:\.\d+)*(?:[-.][0-9A-Za-z]+)*$/.test(n))throw Error("Invalid version response");return n}
async function Qm(){const r=await fetchReleaseText(Jm,"text/html,text/plain",15000);if(!/<(?:!doctype\s+html|html)(?:\s|>)/i.test(r))throw Error("Invalid latest build response");if(isStandaloneMusicEdition()&&!/<html\b[^>]*\bdata-kazu-edition="music"/i.test(r))throw Error("Invalid Music edition build");return r}
function $m(e){document.open(),document.write(e),document.close()}async function eh(){let e=Ym(Km),t=[qm];let r=``;for(let e of[...new Set(t)])try{r=await Zm(e);break}catch{}return{currentVersion:e,latestVersion:r,updateAvailable:!!r&&Xm(e,r)<0}}function th(e){let t=!1,n=V(!1),r=V(``),i=V(!1),a=V(``),o=V(``),s=V(!1),c=V(!1);function l(){n.value=!0}function u(e){e?.detail?.state===`working`?r.value=`接続を確認しています…`:e?.detail?.state===`rate-limited`?r.value=`アクセスが集中しています。${e.detail.retryAfter}秒後に再試行します…`:r.value=``}function d(){n.value=!1,e()}async function f(){if(!(isStandaloneMusicEdition()||t||s.value)){s.value=!0,c.value=!1;try{let e=await Qm();if(t)return;$m(e)}catch(e){if(t)return;console.error(`Failed to load the latest temporary build`,e),c.value=!0,s.value=!1}}}return window.addEventListener(If,l),window.addEventListener(_u,u),wr(()=>{t=!0,window.removeEventListener(If,l),window.removeEventListener(_u,u)}),(isStandaloneMusicEdition()||eh().then(async e=>{t||(a.value=e.currentVersion,o.value=e.latestVersion,i.value=e.updateAvailable,e.updateAvailable&&await f())}).catch(()=>{})),{connectionFailurePrompt:n,guardProgressMessage:r,openProxySettings:d,updateAvailable:i,currentVersion:a,latestVersion:o,temporaryUpdateLoading:s,temporaryUpdateError:c,useLatestVersionTemporarily:f}}var nh=`settingsModalOpen`;function rh(){let e=V(!1),hasOpened=V(!1);function apply(v){if(v)hasOpened.value=true;e.value=v;try{document.body.classList.toggle("settings-modal-open",v)}catch{}}function t(){apply(true)}function n(){apply(false)}wr(()=>{try{document.body.classList.remove("settings-modal-open")}catch{}});let i={isOpen:e,hasOpened,openSettingsModal:t,closeSettingsModal:n};return Fn(`settingsModal`,i),i}var ih=1315;function ah(e){let t=V(window.innerWidth>=ih),n=null;function r(e){t.value=e}function i(){t.value=e.path!==`/watch`&&window.innerWidth>=ih}function closeMobileMusicMenu(){if(e.path==="/music"&&window.innerWidth<=789)t.value=false}return window.addEventListener("kazu-music-close-menu",closeMobileMusicMenu),U(()=>e.fullPath,closeMobileMusicMenu),window.addEventListener(`resize`,i),wr(()=>{window.removeEventListener(`resize`,i);window.removeEventListener("kazu-music-close-menu",closeMobileMusicMenu)}),U(()=>e.path,e=>{e===`/watch`?(n===null&&(n=t.value),t.value=!1):n!==null&&(t.value=n,n=null)},{immediate:!0}),{sidebarOpen:t,handleToggleSidebar:r}}var oh={key:0,class:`guard-progress`,role:`status`,"aria-live":`polite`},sh={key:0,class:`version-warning`,role:`alert`},ch={key:0,class:`temporary-update-error`},lh={class:`version-warning-actions`},uh=[`disabled`],dh={key:1,class:`proxy-connection-prompt`,role:`alert`},fh={class:`proxy-connection-actions`},ph={__name:`App`,setup(e){let t=zs(),n=Rs(),{sidebarOpen:r,handleToggleSidebar:i}=ah(t),{openSettingsModal:a,hasOpened:settingsHasOpened}=rh(),{connectionFailurePrompt:o,guardProgressMessage:s,openProxySettings:c,updateAvailable:l,currentVersion:u,latestVersion:d,temporaryUpdateLoading:f,temporaryUpdateError:p,useLatestVersionTemporarily:m}=th(a);const kazuOpenMusicSettings=()=>{try{document.activeElement?.blur();window.dispatchEvent(new Event("kazu-music-close-menu"))}catch{}a()};function h(e){e&&e.trim()&&n.push({path:t.path===`/music`?`/music`:`/search`,query:{q:e.trim()}})}function g(e){if(kazuIsYouTubeDesign())return;document.documentElement.classList.toggle(`dark-mode`,e);try{localStorage.setItem(`darkMode`,e?`true`:`false`)}catch{}}return xr(()=>{if(kazuIsYouTubeDesign())return;try{document.documentElement.classList.toggle(`dark-mode`,ld(id()))}catch(e){console.warn(`Failed to apply the saved display mode`,e)}}),(e,n)=>{let a=jr(`router-view`);return K(),q(G,null,[X(Fp,{class:R({"watch-header":H(t).path===`/watch`}),onSearch:h,onOpenSettings:kazuOpenMusicSettings,onToggleDarkMode:g,onToggleSidebar:H(i),"sidebar-open":H(r)},null,8,[`class`,`onToggleSidebar`,`sidebar-open`]),H(t).path===`/music`?Q(``,!0):X(am,{open:H(r),"is-watch-page":H(t).path===`/watch`},null,8,[`open`,`is-watch-page`]),H(s)?(K(),q(`div`,oh,[n[4]||=Y(`span`,{class:`kazu-inline-skeleton`,"aria-hidden":`true`},null,-1),Z(` `+z(H(s)),1)])):Q(``,!0),Y(`main`,{class:R([`app-content`,{"sidebar-closed":!H(r)||H(t).path===`/music`,"kazu-music-shell":H(t).path===`/music`,"kazu-music-expanded":H(t).path===`/music`&&H(r),"watch-page":H(t).path===`/watch`,"design-home":H(t).path===`/`,"design-search":H(t).path===`/search`}])},[H(l)&&H(p)?(K(),q(`div`,sh,[Y(`div`,null,[n[5]||=Y(`strong`,null,`自動更新に失敗しました`,-1),Y(`p`,null,`現在: `+z(H(u))+` ／ 最新: `+z(H(d)),1),H(p)?(K(),q(`p`,ch,` 最新バージョンを読み込めませんでした。通信またはプロキシ設定を確認してください。 `)):Q(``,!0)]),Y(`div`,lh,[Y(`button`,{type:`button`,class:`use-latest-version`,disabled:H(f),onClick:n[0]||=(...e)=>H(m)&&H(m)(...e)},z(H(f)?`読み込み中…`:`最新バージョンへの切り替えを再試行`),9,uh),Y(`button`,{type:`button`,class:`dismiss-version-warning`,"aria-label":`更新のお知らせを閉じる`,onClick:n[1]||=e=>l.value=!1},`✕`)])])):Q(``,!0),H(o)?(K(),q(`div`,dh,[n[6]||=Y(`div`,{class:`proxy-connection-message`},[Y(`strong`,null,`API通信がブロックされている可能性が高いです`),Y(`p`,null,`接続確認用のJSONを取得できませんでした。通信設定や接続先の稼働状況を確認してください。`)],-1),Y(`div`,fh,[Y(`button`,{type:`button`,class:`open-proxy-settings`,onClick:n[2]||=(...e)=>H(c)&&H(c)(...e)},` プロキシ設定を開く `),Y(`button`,{type:`button`,class:`dismiss-proxy-prompt`,"aria-label":`プロキシ設定の案内を閉じる`,onClick:n[3]||=e=>o.value=!1},` ✕ `)])])):Q(``,!0),X(a),H(t).path===`/watch`?(K(),J(lm,{key:2})):Q(``,!0)],2),H(settingsHasOpened)?X(Gm):Q(``,!0),X(kazuOfflineDownloadStatus)],64)}}};function mh(e){if(!e)return``;let t=e.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/),n=e=>e.toString().padStart(2,`0`);if(t){let[e,r,i]=t.slice(1).map(e=>parseInt(e||`0`)),a=e*3600+r*60+i,o=Math.floor(a/3600),s=Math.floor(a%3600/60),c=a%60;return o?`${o}:${n(s)}:${n(c)}`:`${s}:${n(c)}`}let r=e.split(`:`),i=r.every(e=>/^\d+$/.test(e));if(r.length===2&&i){let[e,t]=r;return`${parseInt(e)}:${n(parseInt(t))}`}if(r.length===3&&i){let[e,t,i]=r;return`${parseInt(e)}:${n(parseInt(t))}:${n(parseInt(i))}`}return``}function hh(e){if(!e)return`不明`;let t=new Date(e);if(!isNaN(t.getTime())){let e=new Date-t,n=Math.floor(e/6e4),r=Math.floor(n/60),i=Math.floor(r/24);return n<1?`たった今`:n<60?`${n}分前`:r<24?`${r}時間前`:i===1?`1日前`:`${i}日前`}return/^\d+(?:日|時間|分)前$|^たった今$/.test(e),e}function gh(e){return e?e<1e4?e.toLocaleString():e<1e8?(e/1e4).toFixed(1).replace(/\.0$/,``)+`万`:(e/1e8).toFixed(1).replace(/\.0$/,``)+`億`:`0`}function _h(e){return kazuNativeWebpUrl(e)}// Normalize only embedded raster images, never fetch or rewrite remote URLs.
const KAZU_B64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
const KAZU_IMAGE_LIMIT = 16 * 1024 * 1024;

function kazuRasterMime(data) {
  const bytes = [];
  let bits = 0, value = 0;
  for (const ch of data.slice(0, 48)) {
    const digit = KAZU_B64.indexOf(ch);
    if (digit < 0) break;
    value = (value << 6) | digit;
    bits += 6;
    if (bits >= 8) { bits -= 8; bytes.push((value >> bits) & 255); }
  }
  const starts = (...signature) => signature.every((b, i) => bytes[i] === b);
  const ascii = (offset, count) => String.fromCharCode(...bytes.slice(offset, offset + count));
  if (starts(255, 216, 255)) return "image/jpeg";
  if (starts(137, 80, 78, 71, 13, 10, 26, 10)) return "image/png";
  if (ascii(0, 6) === "GIF87a" || ascii(0, 6) === "GIF89a") return "image/gif";
  if (ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP") return "image/webp";
  if (ascii(0, 2) === "BM") return "image/bmp";
  if (starts(0, 0, 1, 0)) return "image/x-icon";
  if (starts(73, 73, 42, 0) || starts(77, 77, 0, 42)) return "image/tiff";
  if (ascii(4, 4) === "ftyp") {
    const brands = [ascii(8, 4)];
    for (let i = 16; i + 4 <= bytes.length; i += 4) brands.push(ascii(i, 4));
    if (brands.some(b => b === "avif" || b === "avis")) return "image/avif";
    if (brands.some(b => /^(heic|heix|hevc|hevx)$/.test(b))) return "image/heic";
  }
  return "";
}

function kazuEmbeddedRaster(value) {
  if (typeof value !== "string" || value.length > KAZU_IMAGE_LIMIT) return null;
  const source = value.trim();
  if (!source || /^(?:https?:|blob:|\/\/)/i.test(source)) return null;
  let body = source;
  if (/^data:/i.test(source)) {
    const comma = source.indexOf(",");
    if (comma < 0 || !/;base64\s*$/i.test(source.slice(0, comma))) return null;
    body = source.slice(comma + 1);
    if (body.includes("%")) { try { body = decodeURIComponent(body); } catch { return null; } }
  }
  body = body.replace(/\s/g, "").replace(/-/g, "+").replace(/_/g, "/");
  if (body.length < 8 || !/^[A-Za-z0-9+/]+={0,2}$/.test(body)) return null;
  const unpadded = body.replace(/=+$/, "");
  if (unpadded.length % 4 === 1) return null;
  const data = unpadded + "=".repeat((4 - unpadded.length % 4) % 4);
  const mime = kazuRasterMime(data);
  return mime ? { mime, source: "data:" + mime + ";base64," + data } : null;
}

// Cache only bounded, successfully validated raster data. Remote URLs are
// returned unchanged; the total retained source + normalized text is capped.
const kazuRasterCache=new Map();
let kazuRasterCacheSize=0;
function clearKazuRasterCache(){kazuRasterCache.clear();kazuRasterCacheSize=0;}
const KAZU_RASTER_CACHE_LIMIT=2*1024*1024;
function normalizeKazuEmbeddedRaster(value) {
  if(typeof value!=="string"||value.length>KAZU_IMAGE_LIMIT||/^(?:https?:|blob:|\/\/)/i.test(value))return "";
  const hit=kazuRasterCache.get(value);
  if(hit!==undefined){kazuRasterCache.delete(value);kazuRasterCache.set(value,hit);return hit;}
  const result=kazuEmbeddedRaster(value)?.source||"";
  if(!result)return "";
  const size=value.length+result.length;
  if(size<=KAZU_RASTER_CACHE_LIMIT/2){
    while(kazuRasterCache.size>=128||kazuRasterCacheSize+size>KAZU_RASTER_CACHE_LIMIT){
      const key=kazuRasterCache.keys().next().value;
      kazuRasterCacheSize-=key.length+kazuRasterCache.get(key).length;
      kazuRasterCache.delete(key);
    }
    kazuRasterCache.set(value,result);kazuRasterCacheSize+=size;
  }
  return result;
}

function normalizeKazuImageSource(value) {
  return normalizeKazuEmbeddedRaster(value) || value;
}

// Keep the existing image event hooks compatible without re-encoding or
// resizing the original image. MIME normalization alone preserves its bytes.
function onKazuThumbnailLoad() {
  return false;
}

function restoreKazuThumbnail() {
  return false;
}

var vh={props:{videos:{type:Array,required:!0},title:{type:String,default:`動画リスト`},sequentialThumbnails:{type:Boolean,default:false}},
  data() {
    return {
      thumbnailCursor: -1,
      thumbnailFinished: 0,
      thumbnailFailed: [],
      thumbnailFrame: null,
      thumbnailTimer: null,
    };
  },
  watch: {
    "videos.length"() { this.scheduleNextThumbnail(); },
  },
  mounted() { this.scheduleNextThumbnail(); },
  beforeUnmount() {
    if (this.thumbnailFrame !== null) cancelAnimationFrame(this.thumbnailFrame);
    clearTimeout(this.thumbnailTimer);
    this.thumbnailFrame = null;
    this.thumbnailTimer = null;
    this.thumbnailCursor = -1;
  },
methods:{
    thumbnailSource(video) {
      if (video.type === "channel") return this.normalizeKazuImageSource(video.channelIcon || video.icon || "");
      return kazuVideoWebpSources(video,this.sequentialThumbnails)[0];
    },
    onOrderedThumbnailLoad(event, index) {
      if (this.sequentialThumbnails &&
          (this.thumbnailFailed.includes(index) ||
           (index !== this.thumbnailCursor && index >= this.thumbnailFinished))) return;
      const video = this.videos[index];
      if (video && video.type !== "channel" &&
          kazuWebpPlaceholder(event.target,video.videoId || video.id)) {
        this.onOrderedThumbnailError(event,video,index);
        return;
      }
      // Reveal a decoded image immediately without any re-encoding.
      this.finishThumbnail(index, true);
      this.onKazuThumbnailLoad(event);
    },
    canLoadThumbnail(index) {
      return !this.sequentialThumbnails ||
        (!this.thumbnailFailed.includes(index) &&
          (index < this.thumbnailFinished || index === this.thumbnailCursor));
    },
    thumbnailPending(index) {
      return this.sequentialThumbnails && index === this.thumbnailCursor;
    },
    scheduleNextThumbnail() {
      if (!this.sequentialThumbnails || this.thumbnailCursor !== -1 ||
          this.thumbnailFrame !== null || this.thumbnailFinished >= this.videos.length) return;
      // Vue mounts the text cards first. Give the browser a paint opportunity
      // before assigning the next image src, including embedded data URLs.
      this.thumbnailFrame = requestAnimationFrame(() => {
        this.thumbnailFrame = requestAnimationFrame(() => {
          this.thumbnailFrame = null;
          this.startNextThumbnail();
        });
      });
    },
    startNextThumbnail() {
      if (!this.sequentialThumbnails || this.thumbnailCursor !== -1 ||
          this.thumbnailFinished >= this.videos.length) return;
      const index = this.thumbnailFinished;
      this.thumbnailCursor = index;
      if (!this.thumbnailSource(this.videos[index])) {
        this.finishThumbnail(index, false);
        return;
      }
      // Advance after a stalled load, but keep the image mounted so a
      // late successful response can still appear instead of being discarded.
      this.thumbnailTimer = setTimeout(() => this.finishThumbnail(index, true), 8000);
    },
    finishThumbnail(index, success) {
      if (!this.sequentialThumbnails || index !== this.thumbnailCursor) return;
      clearTimeout(this.thumbnailTimer);
      this.thumbnailTimer = null;
      if (!success) this.thumbnailFailed.push(index);
      this.thumbnailFinished = index + 1;
      this.thumbnailCursor = -1;
      this.scheduleNextThumbnail();
    },
    onOrderedThumbnailError(event, video, index) {
      if (video.type === "channel" && this.restoreKazuThumbnail(event)) return;
      if (this.sequentialThumbnails &&
          (this.thumbnailFailed.includes(index) ||
           (index !== this.thumbnailCursor && index >= this.thumbnailFinished))) return;
      if (video.type === "channel") {
        if (!this.sequentialThumbnails) { this.onChannelIconError(event); return; }
      } else {
        if (kazuAdvanceWebp(event.target,kazuVideoWebpSources(video,this.sequentialThumbnails))) return;
      }
      if (!this.sequentialThumbnails) return;
      if (index < this.thumbnailFinished) this.thumbnailFailed.push(index);
      else this.finishThumbnail(index,false);
    },
normalizeKazuImageSource,onKazuThumbnailLoad,restoreKazuThumbnail,formatDuration:mh,formatPublishedAt:hh,formatViewCount:gh,getPrimaryThumbnail:_h,videoRoute(e){let t={v:e.id};return e.type===`playlist`&&e.playlistId&&(t.list=e.playlistId),{path:`/watch`,query:t}},onImageError(e,t){e.target.dataset.error||(e.target.src=_h(t),e.target.dataset.error=!0)},onChannelIconError(e){if(!restoreKazuThumbnail(e))e.target.style.display=`none`}}},yh={style:{"margin-inline-start":`7px`,color:`var(--text-primary)`}},bh={class:`video-list`},xh=[`data-duration`],Sh=[`src`,`alt`,`onError`],Ch={class:`info`},wh={class:`channel-info`},Th=[`src`,`alt`],Eh={class:`channel-thumbnail-wrapper`},Dh=[`src`,`alt`],Oh={class:`info`},kh={class:`channel-name`},Ah={class:`subscriber-count`};function jh(e,t,n,r,i,a){let o=jr(`router-link`);return K(),q(`section`,null,[Y(`h2`,yh,z(n.title),1),Y(`ul`,bh,[(K(!0),q(G,null,W(n.videos,(e,index)=>(K(),q(`li`,{key:`${e.type}:${e.id}:${e.playlistId||``}`,class:`video-item`},[e.type===`channel`?e.type===`channel`?(K(),q(G,{key:1},[X(o,{to:`/channel/${e.id}`,class:`thumbnail-link`},{default:Mn(()=>[Y(`div`,Eh,[a.canLoadThumbnail(index)?(K(),q(`img`,{key:0,src:a.thumbnailSource(e),alt:e.channel||e.name+`のアイコン`,decoding:`async`,loading:n.sequentialThumbnails?`eager`:`lazy`,class:a.thumbnailPending(index)?`channel-icon-large kazu-ordered-thumbnail-pending`:`channel-icon-large`,onLoad:t=>a.onOrderedThumbnailLoad(t,index),onError:t=>a.onOrderedThumbnailError(t,e,index)},null,42,[`src`,`alt`,`onLoad`,`onError`])):(K(),q(`span`,{key:1,class:`kazu-ordered-channel-placeholder`,"aria-hidden":`true`}))])]),_:2},1032,[`to`]),Y(`div`,Oh,[Y(`h2`,kh,[X(o,{to:`/channel/${e.id}`,class:`title-link`},{default:Mn(()=>[Z(z(e.channel||e.name),1)]),_:2},1032,[`to`])]),Y(`p`,Ah,` 登録者数: `+z(e.subscriberCount),1)])],64)):Q(``,!0):(K(),q(G,{key:0},[X(o,{to:a.videoRoute(e),class:`thumbnail-link`},{default:Mn(()=>[Y(`div`,{class:`thumbnail-wrapper`,"data-duration":a.formatDuration(e.duration)},[a.canLoadThumbnail(index)?(K(),q(`img`,{key:0,src:a.thumbnailSource(e),alt:e.title,decoding:`async`,loading:n.sequentialThumbnails?`eager`:`lazy`,class:a.thumbnailPending(index)?`kazu-ordered-thumbnail-pending`:``,onLoad:t=>a.onOrderedThumbnailLoad(t,index),onError:t=>a.onOrderedThumbnailError(t,e,index)},null,42,[`src`,`alt`,`onLoad`,`onError`])):Q(``,!0)],8,xh)]),_:2},1032,[`to`]),Y(`div`,Ch,[Y(`h3`,null,[X(o,{to:a.videoRoute(e),class:`title-link`},{default:Mn(()=>[Z(z(e.title),1)]),_:2},1032,[`to`])]),X(o,{to:`/channel/${e.channelId}`,class:`channel-link`},{default:Mn(()=>[Y(`div`,wh,[Y(`img`,{src:normalizeKazuImageSource(e.channelIcon),onLoad:onKazuThumbnailLoad,alt:e.channel+`のアイコン`,class:`channel-icon`,onError:t[0]||=(...e)=>a.onChannelIconError&&a.onChannelIconError(...e)},null,40,Th),Z(` `+z(e.channel),1)])]),_:2},1032,[`to`]),Y(`p`,null,z(a.formatViewCount(e.viewCount))+`回視聴・ `+z(a.formatPublishedAt(e.publishedAt)),1)])],64))]))),128))])])}var Mh=Tp(vh,[[`render`,jh],[`__scopeId`,`data-v-b5c275af`]]);var Nh={components:{VideoList:Mh},data(){return{appVersion:Km,trend:{trending:[],music:[],gaming:[]},loading:!1,error:null,selectedCategory:`trending`,categories:[{key:`trending`,label:`急上昇`},{key:`gaming`,label:`ゲーム`}]}},computed:{selectedVideos(){return this.trend[this.selectedCategory]||[]},currentCategoryLabel(){let e=this.categories.find(e=>e.key===this.selectedCategory);return e?e.label:``}},created(){document.title=`Kazu Tube for LINK BASE - ホーム`,this.fetchTrendData()},methods:{async fetchTrendData(){this.loading=!0,this.error=null;try{this.trend=await loadSharedTrendData()}catch(e){this.error=kazuUserErrorMessage(e,"home")}finally{this.loading=!1}}}},Ph={class:`category-nav`},Fh=[`onClick`],Ih={key:0,class:`loading`},Lh={key:1,class:`error`},Rh={class:`footer`},zh={style:{color:`var(--text-secondary)`}};function Bh(e,t,n,r,i,a){let o=jr(`VideoList`);return K(),q(`div`,null,[Y(`nav`,Ph,[(K(!0),q(G,null,W(i.categories,e=>(K(),q(`button`,{key:e.key,class:R({active:i.selectedCategory===e.key}),onClick:t=>i.selectedCategory=e.key},z(e.label),11,Fh))),128))]),Y(`main`,null,[i.loading?(K(),J(KazuSkeleton,{key:0,variant:"grid",count:6,label:"急上昇の動画を読み込んでいます",heading:true},null,0)):Q(``,!0),i.error?(K(),q(`div`,Lh,z(i.error),1)):Q(``,!0),!i.loading&&!i.error&&a.selectedVideos.length?(K(),J(o,{key:2,videos:a.selectedVideos,title:a.currentCategoryLabel},null,8,[`videos`,`title`])):Q(``,!0)]),Y(`footer`,Rh,[t[0]||=ma(`<p style="margin-block-start:1px;color:var(--text-primary);" data-v-6750b1b1>Kazu Tube for LINK BASE</p><p style="color:var(--text-primary);" data-v-6750b1b1><a href="https://github.com/morigu812-svg/siatube" target="_blank" rel="noopener noreferrer" data-v-6750b1b1>GitHub</a></p><div class="Accesscount" data-v-6750b1b1> 表示回数 <img loading="eager" decoding="async" referrerpolicy="no-referrer" alt="Kazu Tube for LINK BASEの表示回数" src="https://count.getloli.com/@morigu812-svg-kazutube-linkbase?name=morigu812-svg-kazutube-linkbase&amp;theme=minecraft&amp;padding=7&amp;offset=0&amp;align=top&amp;scale=1&amp;pixelated=1&amp;darkmode=auto" style="width:50%;max-width:380px;" data-v-6750b1b1></div>`,3),Y(`div`,zh,`バージョン`+z(i.appVersion),1)])])}var Vh=Tp(Nh,[[`render`,Bh],[`__scopeId`,`data-v-6750b1b1`]]);
/**
 * Decode a base64 thumbnail or data URL for storage in IndexedDB.
 * Missing or unreadable thumbnails retain the existing null fallback.
 * @param {string} base64String
 * @returns {ArrayBuffer | null}
 */
function Hh(base64String) {
  if (!base64String) return null;
  if (typeof base64String !== 'string' ||
      /^(?:https?:|blob:|\/\/)/i.test(base64String) ||
      /^[A-Za-z0-9_-]{11}$/.test(base64String)) return null;

  try {
    const source = normalizeKazuImageSource(base64String);
    const base64 = source.includes(',')
      ? source.split(',')[1]
      : source;
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) {
      bytes[index] = binary.charCodeAt(index);
    }
    return bytes.buffer;
  } catch {
    return null;
  }
}

/** Keep binary thumbnails compatible while preserving URL or video ID sources. */
function Uh(value) {
  const thumbnailBinary = Hh(value);
  return {
    thumbnailBinary,
    thumbnailSource: thumbnailBinary === null && typeof value === 'string' ? value : null,
  };
}

function Wh(record) {
  return record?.thumbnailSource || Gh(record?.thumbnailBinary);
}

/**
 * Convert a stored thumbnail into a browser image source.
 * @param {ArrayBuffer} arrayBuffer
 * @param {string} mimeType
 * @returns {string | null}
 */
function Gh(arrayBuffer, mimeType = 'image/jpeg') {
  if (!arrayBuffer) return null;

  try {
    const bytes = new Uint8Array(arrayBuffer);
    let binary = '';
    // Avoid spreading image bytes into function arguments: large images can
    // exceed the browser's argument limit.
    for (let index = 0; index < bytes.length; index += 1) {
      binary += String.fromCharCode(bytes[index]);
    }
    return normalizeKazuImageSource(`data:${mimeType};base64,${btoa(binary)}`);
  } catch {
    return null;
  }
}
var Kh=`VideoHistory`,qh=1,Jh=`videos`,Yh=null;async function Xh(){return new Promise((e,t)=>{if(Yh){console.log(`DB already initialized`),e(Yh);return}console.log(`Opening IndexedDB...`);let n=indexedDB.open(Kh,qh);n.onerror=()=>{console.error(`IndexedDB open error:`,n.error),t(n.error)},n.onsuccess=()=>{Yh=n.result,console.log(`IndexedDB opened successfully`),e(Yh)},n.onupgradeneeded=e=>{console.log(`Upgrading DB schema...`);let t=e.target.result;t.objectStoreNames.contains(Jh)||(t.createObjectStore(Jh,{keyPath:`id`}).createIndex(`timestamp`,`timestamp`,{unique:!1}),console.log(`Store created`))}})}async function Zh(e){try{await Xh();let t={id:e.id,title:e.title||``,views:e.views||0,authorName:e.author?.name||``,description:e.description?.run0||``,...Uh(Ad(e.thumbnail)),timestamp:Date.now()};return new Promise((e,n)=>{let r=Yh.transaction([Jh],`readwrite`).objectStore(Jh).put(t);r.onerror=()=>n(r.error),r.onsuccess=()=>e(t)})}catch(e){throw console.error(`Failed to add video to history:`,e),e}}async function Qh(){try{return console.log(`getHistoryVideos called`),await Xh(),await Ed(),console.log(`DB initialized`),new Promise((e,t)=>{console.log(`Starting transaction...`);let n=Yh.transaction([Jh],`readonly`).objectStore(Jh).index(`timestamp`).getAll();n.onerror=()=>{console.error(`getAll error:`,n.error),t(n.error)},n.onsuccess=()=>{console.log(`getAll success, records count:`,n.result.length);let t=n.result;t.sort((e,t)=>t.timestamp-e.timestamp),e(t.map(e=>(console.log(`Converting record:`,e.id),{id:e.id,title:e.title,views:e.views,authorName:e.authorName,description:e.description,thumbnail:kd(Wh(e)),timestamp:e.timestamp})))}})}catch(e){throw console.error(`Failed to get history videos:`,e),e}}async function $h(e){try{return await Xh(),new Promise((t,n)=>{let r=Yh.transaction([Jh],`readwrite`).objectStore(Jh).delete(e);r.onerror=()=>n(r.error),r.onsuccess=()=>t()})}catch(e){throw console.error(`Failed to remove video from history:`,e),e}}async function eg(){try{return await Xh(),new Promise((e,t)=>{let n=Yh.transaction([Jh],`readwrite`).objectStore(Jh).clear();n.onerror=()=>t(n.error),n.onsuccess=()=>e()})}catch(e){throw console.error(`Failed to clear history:`,e),e}}var tg=`PlaylistsDB`,ng=1,rg=`playlists`,ig=null;async function ag(){return new Promise((e,t)=>{if(ig)return e(ig);let n=indexedDB.open(tg,ng);n.onerror=()=>t(n.error),n.onsuccess=()=>{ig=n.result,e(ig)},n.onupgradeneeded=e=>{let t=e.target.result;t.objectStoreNames.contains(rg)||t.createObjectStore(rg,{keyPath:`id`,autoIncrement:!0}).createIndex(`name`,`name`,{unique:!1})}})}async function og(e,t=null){await ag();let n=Uh(Ad(t));return new Promise((t,r)=>{let i=ig.transaction([rg],`readwrite`).objectStore(rg),a={name:e,...n,items:[],createdAt:Date.now()},o=i.add(a);o.onerror=()=>r(o.error),o.onsuccess=()=>t({id:o.result,...a})})}async function sg(){return await ag(),await Ed(),new Promise((e,t)=>{let n=ig.transaction([rg],`readonly`).objectStore(rg).getAll();n.onerror=()=>t(n.error),n.onsuccess=()=>{e(n.result.map(e=>({id:e.id,name:e.name,thumbnail:kd(Wh(e)),items:(e.items||[]).map(ug),createdAt:e.createdAt})))}})}async function cg(e,t){return await ag(),new Promise((n,r)=>{let i=ig.transaction([rg],`readwrite`).objectStore(rg),a=i.get(e);a.onerror=()=>r(a.error),a.onsuccess=()=>{let e=a.result;if(!e)return r(Error(`Playlist not found`));let o={id:t.id,title:t.title||``,authorName:t.author?.name||``,views:t.views||0,description:t.description?.run0||``,timestamp:Date.now()};Object.assign(o,Uh(Ad(t.thumbnail))),e.items=e.items||[],e.items=e.items.filter(e=>e.id!==o.id),e.items.push(o);let s=i.put(e);s.onerror=()=>r(s.error),s.onsuccess=()=>n(o)}})}async function lg(e){return await ag(),await Ed(),new Promise((t,n)=>{let r=ig.transaction([rg],`readonly`).objectStore(rg).get(e);r.onerror=()=>n(r.error),r.onsuccess=()=>{let e=r.result;if(!e)return t(null);t({id:e.id,name:e.name,thumbnail:kd(Wh(e)),items:(e.items||[]).map(ug),createdAt:e.createdAt})}})}function ug(e){return{...e,thumbnail:kd(Wh(e))}}async function dg(e){return await ag(),new Promise((t,n)=>{let r=ig.transaction([rg],`readwrite`).objectStore(rg).delete(e);r.onerror=()=>n(r.error),r.onsuccess=()=>t()})}async function fg(e,t){return await ag(),new Promise((n,r)=>{let i=ig.transaction([rg],`readwrite`).objectStore(rg),a=i.get(e);a.onerror=()=>r(a.error),a.onsuccess=()=>{let e=a.result;if(!e)return r(Error(`Playlist not found`));e.items=(e.items||[]).filter(e=>e.id!==t);let o=i.put(e);o.onerror=()=>r(o.error),o.onsuccess=()=>n()}})}function pg(...e){return e.find(e=>e!=null&&e!==``)??``}function mg(e){return Array.isArray(e)?e:[]}function hg(e){return String(e||`ja`).replace(`_`,`-`).toLowerCase()}function gg(e,t){let n=hg(e),r=hg(t);return n===r||n.split(`-`)[0]===r.split(`-`)[0]}// Inspect image headers without resizing, decoding pixels or changing the bytes.
function kazuThumbnailWidth(entry) {
  const source = entry?.url || "";
  const declared = Number(entry?.width) || 0;
  const match = /^data:image\/(jpeg|png|webp);base64,/i.exec(source);
  if (!match) return declared;
  try {
    // Read only the bytes needed by the image header, not 49 KB of
    // decoded pixels/metadata for every search item.
    const encoded = source.slice(match[0].length, match[0].length + 65536);
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
    const length = Math.floor(encoded.replace(/=+$/,"").length * 3 / 4);
    const byte = i => {
      if (i < 0 || i >= length) return 0;
      const p = Math.floor(i / 3) * 4, offset = i % 3;
      const a = alphabet.indexOf(encoded[p+offset]);
      const b = alphabet.indexOf(encoded[p+offset+1]);
      if (a < 0 || b < 0) return 0;
      return offset === 0 ? (a << 2 | b >> 4) & 255 :
        offset === 1 ? (a << 4 | b >> 2) & 255 : (a << 6 | b) & 255;
    };
    const be16 = i => byte(i) * 256 + byte(i+1);
    const be32 = i => be16(i) * 65536 + be16(i+2);
    if (match[1].toLowerCase() === "png" && length >= 24) return be32(16) || declared;
    if (match[1].toLowerCase() === "jpeg" && byte(0) === 255 && byte(1) === 216) {
      let p = 2;
      while (p + 4 < length) {
        if (byte(p++) !== 255) break;
        while (byte(p) === 255) p++;
        const marker = byte(p++);
        if (marker === 218 || marker === 217) break;
        if (marker === 1 || (marker >= 208 && marker <= 216)) continue;
        const segmentLength = be16(p);
        if (segmentLength < 2 || p + segmentLength > length) break;
        if (marker >= 192 && marker <= 207 && ![196,200,204].includes(marker) && segmentLength >= 7) {
          return be16(p+5) || declared;
        }
        p += segmentLength;
      }
    }
    if (match[1].toLowerCase() === "webp" && length >= 30) {
      const kind = String.fromCharCode(byte(12),byte(13),byte(14),byte(15));
      if (kind === "VP8X") return 1 + byte(24) + 256*byte(25) + 65536*byte(26);
      if (kind === "VP8 " && byte(23) === 157 && byte(24) === 1 && byte(25) === 42) return ((byte(26) + 256*byte(27)) & 16383) || declared;
      if (kind === "VP8L" && byte(20) === 47) return 1 + byte(21) + ((byte(22) & 63) << 8);
    }
  } catch {}
  return declared;
}
function kazuRankThumbnailSet(entries) {
  const seen = new Set();
  const ranked = entries.filter(entry => {
    if (!entry?.url || seen.has(entry.url)) return false;
    seen.add(entry.url);return true;
  }).map(entry => ({entry, width:kazuThumbnailWidth(entry), embedded:/^data:image\//i.test(entry.url)}))
    .sort((a,b) => b.width-a.width || Number(b.embedded)-Number(a.embedded))
    .map(item => item.entry);
  return {standard:ranked[0], medium:ranked[0], default:ranked.at(-1), candidates:ranked};
}
// Video thumbnails use original WebP bytes only. Never re-encode or resize.
function kazuNativeWebpUrl(id) {
  return /^[A-Za-z0-9_-]{11}$/.test(id || "") ? "https://i.ytimg.com/vi_webp/" + id + "/hqdefault.webp" : "";
}
function kazuIsWebp(entry) {
  const url = entry?.url || "";
  if (typeof url !== "string") return false;
  const embedded = normalizeKazuEmbeddedRaster(url);
  if (embedded) return embedded.startsWith("data:image/webp;base64,");
  return /^https:\/\/[^\s?#]+\.webp(?:[?#][^\s]*)?$/i.test(url);
}
function kazuVideoWebpEntries(item) {
  if (!item || item.type === "channel") return [];
  const original = item.thumbnails || {};
  const supplied = [
    ...(Array.isArray(original) ? original : [original.standard,original.medium,original.default,
      ...(Array.isArray(original.candidates) ? original.candidates : [])]),
    item.base64imge,item.thumbnail,item.thumbnailUrl
  ];
  const seen = new Set(),rawSeen=new Set();
  const entries = supplied.flatMap(entry => {
    const raw = typeof entry === "string" ? {url:entry} : entry;
    const source = raw?.url || raw?.base64 || raw?.data;
    if (!source||rawSeen.has(source)) return [];
    rawSeen.add(source);
    const embedded=normalizeKazuEmbeddedRaster(source);
    const url=embedded||source;
    const webp=embedded?embedded.startsWith("data:image/webp;base64,"):typeof url==="string"&&/^https:\/\/[^\s?#]+\.webp(?:[?#][^\s]*)?$/i.test(url);
    if (!webp || seen.has(url)) return [];
    seen.add(url);
    return [{...raw,url}];
  });
  const ids = [item.videoId,item.id,...supplied.map(entry => {
    const url = typeof entry === "string" ? entry : entry?.url;
    return typeof url === "string" ? url.match(/^https:\/\/(?:img\.youtube\.com|i[1-4]?\.ytimg\.com)\/vi(?:_webp)?\/([A-Za-z0-9_-]{11})\//i)?.[1] : "";
  })];
  const nativeUrl = ids.map(kazuNativeWebpUrl).find(Boolean);
  if (nativeUrl && !seen.has(nativeUrl)) entries.push({url:nativeUrl,width:480,height:360});
  return kazuRankThumbnailSet(entries).candidates;
}
function kazuVideoWebpSources(item) {
  return kazuVideoWebpEntries(item).map(entry=>entry.url);
}
function kazuVideoWebpSource(item) {
  return kazuVideoWebpSources(item)[0] || "";
}
function kazuPlaylistWebpItem(playlist) {
  const first = playlist?.items?.[0];
  return first ? {...first,thumbnail:playlist.thumbnail || first.thumbnail,thumbnailUrl:first.thumbnailUrl || first.thumbnail} : playlist;
}
function kazuPreferWebp(items) {
  return items.map(item => {
    if (!item || item.type === "channel") return item;
    const candidates = kazuVideoWebpEntries(item);
    return {...item,thumbnails:{standard:candidates[0],medium:candidates[0],
      default:candidates.at(-1),candidates}};
  });
}
function kazuRelatedWebpSource(item) {
  return kazuVideoWebpSource(item);
}
function kazuWebpPlaceholder(image, id) {
  const url = image?.getAttribute?.("src") || "";
  return /^https:\/\/i\.ytimg\.com\/vi_webp\/[A-Za-z0-9_-]{11}\/hqdefault\.webp$/.test(url) &&
    Number(image.naturalWidth) > 0 && Number(image.naturalWidth) < 320;
}
function kazuAdvanceWebp(image,sources) {
  if (!image || typeof image.getAttribute !== "function") return false;
  const current = image.getAttribute("src");
  const index = sources.indexOf(current);
  const next = index >= 0 ? sources[index+1] : "";
  if (next && next !== current) {
    if (image.style) image.style.display = "";
    image.src = next;
    return true;
  }
  if (image.style) image.style.display = "none";
  image.removeAttribute?.("src");
  return false;
}
function kazuRelatedWebpError(event,item) {
  return kazuAdvanceWebp(event?.target,kazuVideoWebpSources(item));
}
function kazuRelatedWebpLoad(event,item) {
  if (kazuWebpPlaceholder(event?.target,item?.videoId || item?.id)) kazuRelatedWebpError(event,item);
}
const KAZU_TREND_DATA_URL = "https://raw.githubusercontent.com/ajgpw/youtubedata/refs/heads/main/trend-base64.json";
let kazuTrendSnapshot = null;
function clearKazuTrendCache(){kazuTrendSnapshot=null;}
let kazuTrendRequest = null;
let kazuTrendRetryAt = 0;
function getCachedTrendData() { return kazuTrendSnapshot; }
async function loadSharedTrendData(fetchImpl = globalThis.fetch) {
  if (kazuTrendSnapshot) return kazuTrendSnapshot;
  if (kazuTrendRequest) return kazuTrendRequest;
  if (Date.now() < kazuTrendRetryAt) throw new Error("急上昇データの再取得待ち");
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 12000);
  kazuTrendRequest = (async () => {
    const response = await fetchImpl(KAZU_TREND_DATA_URL, {redirect:"follow", signal:controller.signal});
    if (!response.ok) throw new Error("データ取得失敗");
    const data = await response.json();
    if (!Array.isArray(data?.trending)) throw new Error("急上昇データ形式が不正です");
    kazuTrendSnapshot = data;
    return data;
  })();
  try { return await kazuTrendRequest; }
  catch (error) { kazuTrendRetryAt = Date.now()+30000; throw error; }
  finally { clearTimeout(timeout);kazuTrendRequest=null; }
}
function applySharedTrendThumbnails(items, data) {
  if (!data || !Array.isArray(items)) return items;
  const wanted=new Set(items.filter(item=>item?.type==="video").map(item=>item.videoId||item.id).filter(Boolean));
  if(!wanted.size)return items;
  const byId = new Map();
  for (const key of ["trending","music","gaming"]) {
    for (const video of Array.isArray(data[key]) ? data[key] : []) {
      const id = video?.id || video?.videoId;
      if(!wanted.has(id)||byId.has(id))continue;
      const entry = video?.thumbnails?.standard;
      const url = normalizeKazuEmbeddedRaster(entry?.url);
      if (url) byId.set(id, {...entry,url});
      if(byId.size===wanted.size)break;
    }
    if(byId.size===wanted.size)break;
  }
  return items.map(item => {
    if (item?.type !== "video") return item;
    const matching = byId.get(item.videoId || item.id);
    if (!matching) return item;
    const existing = item.thumbnails || {};
    const candidates = Array.isArray(existing.candidates) ? existing.candidates : [existing.standard,existing.medium,existing.default];
    const thumbnails = kazuRankThumbnailSet([matching,...candidates]);
    // Reuse the exact home image at the same resolution; do not replace a sharper API image.
    if (existing.standard?.url === thumbnails.standard?.url && candidates.some(entry => entry?.url === matching.url)) return item;
    return {...item,thumbnails};
  });
}
function _g(thumbnails, fallback = "") {
  const entries = Array.isArray(thumbnails) ? thumbnails
    : typeof thumbnails === "string" || thumbnails?.url || thumbnails?.base64 || thumbnails?.data
      ? [thumbnails]
      : thumbnails && typeof thumbnails === "object" ? Object.values(thumbnails) : [];
  const list = entries.map((item) => {
    const url = kd(item);
    return url ? { ...(item && typeof item === "object" ? item : {}), url } : null;
  }).filter(Boolean);
  if (fallback && !list.some(item => item.url === fallback)) list.push({url:fallback});
  return kazuRankThumbnailSet(list);
}

function kazuAvatarImage(value,depth=0){
  if(!value||depth>5)return "";
  if(typeof value==="string"){
    const src=value.trim(),embedded=normalizeKazuEmbeddedRaster(src);
    if(embedded)return embedded;
    if(/^\/\/[a-z0-9.-]+\//i.test(src))return "https:"+src;
    return /^https:\/\/[^\s]+$/i.test(src)?src:"";
  }
  if(Array.isArray(value)){for(const item of value){const src=kazuAvatarImage(item,depth+1);if(src)return src;}return "";}
  if(typeof value!=="object")return "";
  for(const key of ["base64","data","base64imge","url","src","thumbnail","thumbnails","avatar","icon","standard","medium","default"]){
    const src=kazuAvatarImage(value[key],depth+1);if(src)return src;
  }
  return "";
}
function kazuChannelIcon(item) {
  const author=item?.author,channel=item?.channel;
  for(const value of [item?.channelIcons,item?.channelIcon,author?.collaborators?.[0]?.thumbnail,author?.thumbnail,author?.avatar,author?.icon,item?.avatar,item?.authorThumbnail,item?.channelAvatar,channel?.avatar,channel?.thumbnail,channel?.icon,item?.icon]){
    const src=kazuAvatarImage(value);if(src)return src;
  }
  return "";
}

function vg(e){if(!e||typeof e!=`object`)return null;if(e.type===`channel`){let t=kazuChannelIcon(e);return{type:`channel`,id:e.channelId||``,channelId:e.channelId||``,channel:e.channelName||``,name:e.channelName||``,channelIcon:t,icon:t,subscriberCount:e.subscriberCount||``,videoCount:e.videoCount||``,description:e.description||``,handle:e.handle||``,badges:mg(e.badges)}}let t=e.videoId||``,n=kazuChannelIcon(e),r=String(e.viewCounts?.raw||``).replace(/[^0-9]/g,``),i=r?Number(r):0;return{type:e.type===`playlist`?`playlist`:`video`,id:t,videoId:t,playlistId:e.playlistId||``,title:e.title||``,thumbnails:_g(e.thumbnails,kd(e.thumbnail)||kd(e.thumbnailUrl)||(t?kd(t):``)),duration:e.duration||``,badges:mg(e.badges),channelId:e.channelId||``,channel:e.channelName||``,channelIcon:n,viewCount:Number.isFinite(i)?i:0,viewCountText:pg(e.viewCounts?.short,e.viewCounts?.full),publishedAt:e.publishedTime||``}}function yg(e){return mg(e).map(vg).filter(e=>e?.id)}function bg(e,t=0){let n=e?.likes,r=e?.replies;return{id:e?.commentId||e?.id||`comment-${t}`,author:e?.author?.name||e?.author||`匿名`,authorId:e?.author?.channelId||``,authorIcon:e?.author?.avatar||e?.authorIcon||null,text:e?.text||``,date:e?.publishedTime||e?.date||``,likes:pg(n?.text,n?.count,n,0),replyCount:Number(r?.count??r??0)||0,replyContinuation:e?.replyContinuation||null,replies:[],repliesNextContinuation:null,repliesLoaded:!1,repliesExpanded:!1,repliesLoading:!1,repliesError:``,isExpanded:!1,isClamped:!1}}function xg(e){return!e||typeof e!=`object`?null:{...e,videoId:e.videoId||``,title:e.title||``,duration:e.duration||``,published:e.published||``,author:e.author||``,views:pg(e.views,e.viewCount),viewCount:pg(e.viewCount,e.views),thumbnail:e.thumbnail||``,icon:e.icon||``}}function Sg(e){return!e||typeof e!=`object`?null:{...e,type:e.type||`unknown`,videoId:e.videoId||``,title:e.title||``,images:mg(e.images).filter(Boolean),choices:mg(e.choices).filter(Boolean),totalVotes:e.totalVotes||``}}function Cg(e){if(!e||typeof e!=`object`)return null;let t=e.type||(e.postId?`post`:e.playlistId?`playlist`:`video`);return{...e,type:t,contentType:e.contentType||``,videoId:e.videoId||``,playlistId:e.playlistId||``,postId:e.postId||``,title:e.title||``,text:e.text||``,duration:e.duration||``,published:e.published||``,author:e.author||``,authorId:e.authorId||``,viewCount:pg(e.viewCount,e.views),videoCount:e.videoCount||``,voteCount:e.voteCount||``,commentCount:e.commentCount||``,description:e.description||``,thumbnail:e.thumbnail||``,thumbnailUrl:e.thumbnailUrl||``,icon:e.icon||``,iconUrl:e.iconUrl||``,url:e.url||``,isLive:e.isLive===!0,isUpcoming:e.isUpcoming===!0,streamStatus:e.streamStatus||``,badges:mg(e.badges).filter(Boolean),metadataRows:mg(e.metadataRows).map(e=>mg(e).filter(Boolean)).filter(e=>e.length),attachment:Sg(e.attachment)}}function wg(e){return!!(e&&(e.videoId||e.playlistId||e.postId||e.title||e.text))}function Tg(e){return mg(e).map(Cg).filter(wg)}function Eg(e,t=``){return!e||typeof e!=`object`?null:{...e,requestedPlaylistId:t||e.requestedPlaylistId||e.playlistId||``,items:mg(e.items).map(xg).filter(e=>e?.videoId),nextToken:e.nextToken||null}}function Dg(e){if(!e||typeof e!=`object`)return null;let t=mg(e.playlists).map(e=>({...e,title:e?.title||``,type:e?.type||`videos`,browseId:e?.browseId||``,playlistId:e?.playlistId||``,items:Tg(e?.items)})),n=mg(e.sections).length?mg(e.sections).map(e=>({...e,title:e?.title||`コンテンツ`,type:e?.type||`mixed`,browseId:e?.browseId||``,playlistId:e?.playlistId||``,items:Tg(e?.items)})):t.map(e=>({...e}));return{...e,channelId:e.channelId||``,title:e.title||``,avatar:e.avatar||``,banner:e.banner||``,videoCount:e.videoCount||``,description:e.description||``,uploadsPlaylistId:e.uploadsPlaylistId||``,topVideo:Cg(e.topVideo),playlists:t,sections:n,posts:Tg(e.posts),live:Tg(e.live),shorts:Tg(e.shorts)}}function Og(e,t,n=``){let r=e?.value?.language||{},i=e?.key||r.code||``,a=Number(r.preference)||0;return n&&gg(i,n)&&(a+=2e3),r.isDefault&&(a+=1e3),r.isOriginal&&(a+=900),gg(i,t)&&(a+=700),gg(i,`ja`)&&(a+=500),i===`und`&&(a+=100),r.isDrc&&(a-=20),a}function kg(e,t=`ja`,n=``){let r=Object.entries(e||{}).map(([e,t])=>({key:e,value:t}));return r.sort((e,r)=>Og(r,t,n)-Og(e,t,n)),r[0]||null}function Ag(e,t,n,r){if(r)return`application/vnd.apple.mpegurl`;let i=String(e?.ext||e?.videoExt||e?.audioExt||``).toLowerCase(),a;a=t?i===`webm`?`video/webm`:`video/mp4`:i===`webm`?`audio/webm`:i===`mp3`?`audio/mpeg`:i===`aac`?`audio/aac`:`audio/mp4`;let o=[];return t&&e?.vcodec&&e.vcodec!==`none`&&o.push(e.vcodec),n&&e?.acodec&&e.acodec!==`none`&&o.push(e.acodec),o.length?`${a}; codecs="${o.join(`, `)}"`:a}function jg(e){if(!e||typeof e!=`object`)return null;let t=e.streamUrl||e.url||``;if(!t||e.hasDrm)return null;let n=!!e.isM3u8||String(e.protocol||``).startsWith(`m3u8`)||/mpegurl/i.test(e.mimeType||``)||/\.m3u8(?:[?#]|$)/i.test(t),r=e.mediaType!==`audio_only`&&(e.hasVideo??!!(e.mediaType===`muxed`||e.mediaType===`video_only`||e.vcodec&&e.vcodec!==`none`||e.width||e.height)),i=e.mediaType!==`video_only`&&(e.hasAudio??!!(e.acodec&&e.acodec!==`none`||e.mediaType===`audio_only`||e.mediaType===`muxed`||n));return{...e,url:t,itag:e.formatId||e.itag||``,hasVideo:r,hasAudio:i,isM3u8:n,resolution:e.resolution||(e.height?`0x${e.height}`:`audio only`),mimeType:e.mimeType||Ag(e,r,i,n)}}function Mg(e){let t=new Set;return e.filter(e=>!e?.url||t.has(e.url)?!1:(t.add(e.url),!0))}function Ng(e,t=`ja`){let n=kg(e?.streams?.audioByLanguage,t),r=n?.key||``,i=mg(kg(e?.m3u8?.byLanguage,t,r)?.value?.streams),a=i.length?i:mg(e?.m3u8?.list);return Mg([...mg(e?.streams?.muxed),...mg(e?.streams?.videoOnly),...mg(n?.value?.streams),...a].map(jg).filter(Boolean))}function Pg(e,t){let n=mg(e?.value?.captions).find(e=>e?.ext===`vtt`&&e.url);if(!n||e.key===`live_chat`)return null;let r=e.value?.language||n.language||{};return{src:n.url,srclang:r.code||e.key||`ja`,label:`${r.name||n.name||e.key}${t?`（自動生成）`:``}`,kind:`subtitles`,default:!1,automatic:t}}function Fg(e,t=`ja`){let n=Object.entries(e?.subtitles?.manualByLanguage||{}).map(([e,t])=>({key:e,value:t})),r=Object.entries(e?.subtitles?.automaticByLanguage||{}).map(([e,t])=>({key:e,value:t})),i=n.map(e=>Pg(e,!1)).filter(Boolean),a=new Set(i.map(e=>hg(e.srclang)));r.sort((e,n)=>Og(n,t)-Og(e,t));let o=r.map(e=>Pg(e,!0)).filter(e=>{if(!e)return!1;let t=hg(e.srclang);return!a.has(t)&&(a.add(t),!0)});return[...i,...o]}function Ig(e){return{muxed:Mg(mg(e?.streams?.muxed).map(jg).filter(Boolean)),audio:Mg(Object.values(e?.streams?.audioByLanguage||{}).flatMap(e=>mg(e?.streams)).map(jg).filter(Boolean)),video:Mg(mg(e?.streams?.videoOnly).map(jg).filter(Boolean)),hls:Mg(mg(e?.m3u8?.list).map(jg).filter(Boolean))}}var Lg={key:0,class:`error-message`,style:{color:`var(--text-primary)`}},Rg={class:`playlist-title`,style:{color:`var(--text-primary)`}},zg={class:`playlist-meta`,style:{color:`var(--text-primary)`}},Bg={key:0,class:`views`},Vg=[`data-video-id`],Hg={key:0,class:`watch-layout`},Ug={class:`thumbnail-wrapper small-thumb`},Wg=[`src`,`onError`],Gg={key:0,class:`duration`},Kg={class:`text-content`},qg={class:`title`},Jg={class:`author`},Yg={key:0,class:`meta-info`},Xg={key:0},Zg={key:1},Qg={key:2},$g={key:1},e_={class:`thumbnail-wrapper`},t_=[`src`,`onError`],n_={key:0,class:`duration`},r_={class:`title`},i_={class:`author`},a_={key:0,class:`meta-info`},o_={key:0},s_={key:1},c_={key:2},l_={key:0,class:`playlist-more`},u_=[`disabled`],d_={key:2},f_=Tp({__name:`Playlist`,props:{playlistId:String,playVideoId:String,displayType:{type:String,default:`default`}},emits:[`next-video`],setup(e,{emit:t}){let n=e,r=t,i=zs(),a=V(null),o=V(!1),s=V(!1),c=V(``),l=V(null),u=V(null),d=0,f=$(()=>n.playlistId||i.query.list||``),p=$(()=>n.playVideoId||i.query.play||i.query.v||``),m=$(()=>n.displayType||i.query.type||`default`),h=$(()=>a.value?.requestedPlaylistId||f.value);function g(e){return e==null?!1:typeof e==`number`||typeof e==`string`&&/^[0-9]+$/.test(e)}function _(){let e=a.value?.items||[],t=e.findIndex(e=>e.videoId===p.value);r(`next-video`,t>=0&&e[t+1]?.videoId||``)}async function v(e){let t=e.slice(6);if(!/^\d+$/.test(t))throw Error(`Invalid local playlist ID`);let n=await lg(Number(t));if(!n)throw Error(`プレイリストが見つかりません`);return{title:n.name,playlistId:e,requestedPlaylistId:e,totalItems:n.items.length,items:n.items.map(e=>({videoId:e.id,title:e.title,author:e.authorName,thumbnail:e.thumbnail||Gh(e.thumbnailBinary),duration:null,views:e.views||null,published:e.published||null})),nextToken:null,isCustom:!0}}async function y(){if(await vn(),p.value&&l.value){let e=l.value.querySelector(`.playlist-item[data-video-id="${p.value}"]`);e&&l.value.scrollTo({top:e.offsetTop-l.value.clientHeight/2+e.clientHeight/2,behavior:`smooth`})}}async function b({append:e=!1}={}){if(!f.value){console.error(`playlistId が指定されていません`),c.value=`プレイリストIDが指定されていません。`;return}let t=e?d:++d;e?s.value=!0:(s.value=!1,o.value=!0,a.value=null,u.value=null),c.value=``;try{let n;if(n=f.value&&f.value.startsWith(`local-`)?await v(f.value):await vp(f.value,{token:e?u.value:void 0,v:i.query.v||void 0,retries:1,timeout:3e4}),t!==d)return;let r=Eg(n,f.value);if(e&&a.value){let e=new Set(a.value.items.map(e=>e.videoId));a.value.items.push(...r.items.filter(t=>!e.has(t.videoId))),a.value.responseItems=String(a.value.items.length),a.value.nextToken=r.nextToken}else a.value=r;u.value=r?.nextToken||null,_(),e||await y()}catch(n){if(t!==d)return;console.error(`プレイリスト取得失敗:`,n),e||(c.value=n?.connectionFailure?n.message:`プレイリストの取得に失敗しました。`)}finally{t===d&&(o.value=!1,s.value=!1)}}function x(){u.value&&!s.value&&b({append:!0})}U(f,()=>b(),{immediate:!0}),U(p,(e,t)=>{e&&e!==t&&(_(),y())});function S(e){return kazuNativeWebpUrl(e)}function C(e,t){e.target.dataset.error||(e.target.src=S(t),e.target.dataset.error=`true`)}return(e,t)=>{let n=jr(`router-link`);return c.value?(K(),q(`section`,Lg,z(c.value),1)):a.value?(K(),q(`section`,{key:1,class:R([`playlist-section`,`type-${m.value}`])},[m.value===`channel`?Q(``,!0):(K(),q(G,{key:0},[Y(`h2`,Rg,z(a.value.title),1),Y(`p`,zg,[Z(` 動画本数: `+z(a.value.totalItems)+` `,1),m.value!==`watch`&&a.value.views?(K(),q(`span`,Bg,` ｜ `+z(a.value.views),1)):Q(``,!0)])],64)),Y(`div`,{ref_key:`scrollContainer`,ref:l,class:R([`playlist-items-scroll`,`scroll-${m.value}`])},[(K(!0),q(G,null,W(a.value.items,(e,t)=>(K(),q(`div`,{key:e.videoId||t,class:R([`playlist-item`,{active:e.videoId===p.value}]),"data-video-id":e.videoId},[X(n,{to:m.value===`channel`?`/watch?v=${e.videoId}`:`/watch?v=${e.videoId}&list=${h.value}`,class:`video-link`},{default:Mn(()=>[m.value===`watch`?(K(),q(`div`,Hg,[Y(`div`,Ug,[Y(`img`,{src:kazuVideoWebpSource(e),class:`thumbnail`,loading:`lazy`,decoding:`async`,onLoad:t=>kazuRelatedWebpLoad(t,e),onError:t=>kazuRelatedWebpError(t,e)},null,40,Wg),e.duration?(K(),q(`span`,Gg,z(e.duration),1)):Q(``,!0)]),Y(`div`,Kg,[Y(`p`,qg,z(e.title),1),Y(`p`,Jg,z(e.author),1),e.views||e.published?(K(),q(`p`,Yg,[e.views?(K(),q(`span`,Xg,[g(e.views)?(K(),q(G,{key:0},[Z(z(e.views)+`人が待機中 `,1)],64)):(K(),q(G,{key:1},[Z(z(e.views),1)],64))])):Q(``,!0),e.views&&e.published?(K(),q(`span`,Zg,` • `)):Q(``,!0),e.published?(K(),q(`span`,Qg,z(e.published),1)):Q(``,!0)])):Q(``,!0)])])):(K(),q(`div`,$g,[Y(`div`,e_,[Y(`img`,{src:kazuVideoWebpSource(e),class:`thumbnail`,loading:`lazy`,decoding:`async`,onLoad:t=>kazuRelatedWebpLoad(t,e),onError:t=>kazuRelatedWebpError(t,e)},null,40,t_),e.duration?(K(),q(`span`,n_,z(e.duration),1)):Q(``,!0)]),Y(`p`,r_,z(e.title),1),Y(`p`,i_,z(e.author),1),e.views||e.published?(K(),q(`p`,a_,[e.views?(K(),q(`span`,o_,[g(e.views)?(K(),q(G,{key:0},[Z(z(e.views)+`人が待機中 `,1)],64)):(K(),q(G,{key:1},[Z(z(e.views),1)],64))])):Q(``,!0),e.views&&e.published?(K(),q(`span`,s_,` • `)):Q(``,!0),e.published?(K(),q(`span`,c_,z(e.published),1)):Q(``,!0)])):Q(``,!0)]))]),_:2},1032,[`to`])],10,Vg))),128)),s.value?(K(),J(KazuSkeleton,{key:"playlist-more",variant:m.value==="watch"?"rows":"grid",count:2,label:"動画をさらに読み込んでいます"},null,8,["variant"])):Q(``,!0),u.value?(K(),q(`div`,l_,[Y(`button`,{type:`button`,class:`load-more-btn`,disabled:s.value,onClick:x},z(s.value?`さらに読み込み中…`:`動画をさらに表示`),9,u_)])):Q(``,!0)],2)],2)):(K(),J(KazuSkeleton,{key:2,variant:m.value==="watch"?"rows":"grid",count:4,label:"プレイリストを読み込んでいます"},null,8,["variant"]))}}},[[`__scopeId`,`data-v-d6136ba4`]]),p_={name:`Comment`,props:{videoId:{type:String,required:!0},commentToken:{type:String,default:null}},data(){return{comments:[],totalCommentCount:null,displayedCommentCount:0,error:null,loading:!1,loadingMore:!1,sort:`top`,nextContinuation:null,requestSequence:0,scrollAnimationFrame:null}},watch:{videoId:{immediate:!0,handler(){this.resetComments()}},commentToken:{immediate:!0,handler(e){e&&this.fetchComments()}}},mounted(){this.$nextTick(()=>{this.checkCommentsHeight()})},updated(){this.$nextTick(()=>{this.checkCommentsHeight()})},beforeUnmount(){this.scrollAnimationFrame!==null&&cancelAnimationFrame(this.scrollAnimationFrame)},methods:{resetComments(){this.requestSequence+=1,this.comments=[],this.totalCommentCount=null,this.displayedCommentCount=0,this.nextContinuation=null,this.error=null,this.loading=!1,this.loadingMore=!1},async fetchComments(e={}){let t=e?.append===!0;if(!t&&!this.commentToken)return;let n=t?this.requestSequence:++this.requestSequence;this.error=null,t?this.loadingMore=!0:(this.loadingMore=!1,this.comments=[],this.totalCommentCount=null,this.displayedCommentCount=0,this.nextContinuation=null,this.loading=!0);try{let e=await hp(this.videoId,{sort:this.sort,continuation:t?this.nextContinuation:this.commentToken,retries:1,timeout:15e3});if(n!==this.requestSequence)return;let r=Array.isArray(e?.comments)?e.comments.map((e,t)=>bg(e,this.comments.length+t)):[];if(t){let e=new Set(this.comments.map(e=>e.id));this.comments.push(...r.filter(t=>!e.has(t.id)))}else this.comments=r;t||(this.totalCommentCount=e?.totalComments??this.comments.length);let i=Number(e?.CommentsCount),a=Number.isFinite(i)?i:r.length;this.displayedCommentCount=t?this.displayedCommentCount+a:a,this.nextContinuation=e?.nextContinuation||null}catch(e){if(n!==this.requestSequence)return;console.warn(`fetchComments error:`,e),this.error=e?.connectionFailure?e.message:t?`コメントの追加取得に失敗しました`:`コメントの取得に失敗しました`,t||(this.comments=[])}finally{n===this.requestSequence&&(this.loading=!1,this.loadingMore=!1)}},fetchMoreComments(){this.nextContinuation&&!this.loadingMore&&this.fetchComments({append:!0})},scrollToPageTop(){window.scrollTo({top:0,behavior:`smooth`})},async toggleReplies(e){if(e&&!e.repliesLoading){if(e.repliesLoaded){let t=e.repliesExpanded;e.repliesExpanded=!e.repliesExpanded,t&&this.$nextTick(()=>{let t=this.comments.indexOf(e),n=this.$el.querySelectorAll(`.comment-item`);this.scrollElementToCenter(n[t])})}else await this.loadReplies(e),e.repliesLoaded&&(e.repliesExpanded=!0)}},scrollElementToCenter(e){if(!e)return;this.scrollAnimationFrame!==null&&cancelAnimationFrame(this.scrollAnimationFrame);let t=window.scrollY,n=e.getBoundingClientRect(),r=Math.max(0,document.documentElement.scrollHeight-window.innerHeight),i=Math.min(r,Math.max(0,t+n.top-(window.innerHeight-n.height)/2)),a=i-t;if(window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches||Math.abs(a)<1){window.scrollTo(0,i),this.scrollAnimationFrame=null;return}let o=Math.min(800,Math.max(300,Math.abs(a)/.92)),s=performance.now(),c=e=>{let n=Math.min(1,(e-s)/o),r=(1-Math.cos(Math.PI*n))/2;window.scrollTo(0,t+a*r),this.scrollAnimationFrame=n<1?requestAnimationFrame(c):null};this.scrollAnimationFrame=requestAnimationFrame(c)},async loadReplies(e){if(!e||e.repliesLoading)return;let t=e.repliesLoaded?e.repliesNextContinuation:e.replyContinuation;if(t){e.repliesLoading=!0,e.repliesError=``;try{let n=await gp(this.videoId,t,{retries:1,timeout:15e3}),r=Array.isArray(n?.replies)?n.replies.map((e,t)=>bg(e,t)):[],i=new Set(e.replies.map(e=>e.id));e.replies.push(...r.filter(e=>!i.has(e.id))),e.repliesLoaded=!0,e.repliesNextContinuation=n?.nextContinuation||null}catch(t){console.warn(`fetchCommentReplies error:`,t),e.repliesError=t?.connectionFailure?t.message:`返信の取得に失敗しました`}finally{e.repliesLoading=!1}}},checkCommentsHeight(){this.$el.querySelectorAll(`.comment-text[data-index]`).forEach(e=>{let t=Number(e.dataset.index);if(t===void 0||!this.comments[t])return;let n=e.scrollHeight;this.comments[t].isClamped=n>250,!this.comments[t].isExpanded&&n<=250&&(this.comments[t].isClamped=!1)}),this.$el.querySelectorAll(`.comment-text[data-comment-index][data-reply-index]`).forEach(e=>{let t=Number(e.dataset.commentIndex),n=Number(e.dataset.replyIndex),r=this.comments[t]?.replies?.[n];if(!r)return;let i=e.scrollHeight>250;r.isClamped=i,!r.isExpanded&&!i&&(r.isClamped=!1)})},toggleExpand(e){let t=this.comments[e];t.isExpanded=!t.isExpanded,t.isExpanded||this.$nextTick(()=>{let t=this.$el.querySelectorAll(`.comment-item`)[e];t&&t.scrollIntoView({behavior:`smooth`,block:`start`})})},toggleReplyExpand(e,t){let n=this.comments[e]?.replies?.[t];n&&(n.isExpanded=!n.isExpanded,n.isExpanded||this.$nextTick(()=>{let t=this.comments[e]?.replies?.indexOf(n);this.$el.querySelectorAll(`.comment-item:nth-child(${e+1}) .reply-item`)[t]?.scrollIntoView({behavior:`smooth`,block:`start`})}))}}},m_={class:`comments-section`},h_={class:`comments-heading`},g_={style:{color:`var(--text-primary)`,"margin-block-start":`0px`}},__=[`disabled`],v_={key:0,style:{color:`var(--text-primary)`}},y_={key:1,class:`comment-list`},b_=[`src`],x_={class:`comment-content`},S_={class:`comment-header`},C_={class:`comment-author`},w_={class:`comment-meta comment-date`},T_=[`data-index`],E_=[`onClick`],D_={class:`comment-meta`},O_={class:`comment-likes`},k_=[`disabled`,`onClick`],A_={key:2,class:`error-msg`},j_={key:3,class:`reply-list`},M_=[`src`],N_={class:`comment-content`},P_={class:`comment-header`},F_={class:`comment-author`},I_={class:`comment-meta comment-date`},L_=[`data-comment-index`,`data-reply-index`],R_=[`onClick`],z_={class:`comment-meta`},B_={key:4,class:`reply-actions`},V_=[`disabled`,`onClick`],H_=[`onClick`],U_={key:2,class:`comments-more`},W_=[`disabled`],G_={key:3,style:{color:`var(--text-primary)`}},K_={key:4,class:`error-msg`,style:{color:`var(--accent-weak)`}};function q_(e,t,n,r,i,a){return K(),q(`section`,m_,[Y(`div`,h_,[Y(`h2`,g_,[i.totalCommentCount===null?(K(),q(G,{key:1},[Z(`コメント`)],64)):(K(),q(G,{key:0},[Z(z(i.totalCommentCount)+`件のコメント (`+z(i.displayedCommentCount)+`件表示中) `,1)],64))]),Nn(Y(`select`,{"onUpdate:modelValue":t[0]||=e=>i.sort=e,disabled:i.loading,onChange:t[1]||=e=>a.fetchComments(),"aria-label":`コメントの並び順`},[...t[5]||=[Y(`option`,{value:`top`},`評価順`,-1),Y(`option`,{value:`new`},`新しい順`,-1)]],40,__),[[as,i.sort]])]),i.loading?(K(),J(KazuSkeleton,{key:0,variant:"comment",count:3,label:"コメントを読み込んでいます"},null,0)):i.comments.length>0?(K(),q(`ul`,y_,[(K(!0),q(G,null,W(i.comments,(e,t)=>(K(),q(`li`,{key:e.id||t,class:`comment-item`},[e.authorIcon?(K(),q(`img`,{key:0,src:e.authorIcon,alt:`アイコン`,class:`comment-author-icon`,width:`32`,height:`32`,loading:`lazy`},null,8,b_)):Q(``,!0),Y(`div`,x_,[Y(`div`,S_,[Y(`div`,C_,z(e.author),1),Y(`span`,w_,z(e.date),1)]),Y(`div`,{class:R([`comment-text`,{clamped:e.isClamped&&!e.isExpanded,expanded:e.isExpanded}]),"data-index":t},z(e.text),11,T_),e.isClamped?(K(),q(`button`,{key:0,onClick:e=>a.toggleExpand(t),class:`read-more-btn`,type:`button`},z(e.isExpanded?`閉じる`:`もっと見る`),9,E_)):Q(``,!0),Y(`div`,D_,[Y(`span`,O_,`👍 `+z(e.likes),1)]),!e.repliesLoading&&!e.repliesExpanded&&(e.replyContinuation||e.repliesLoaded)?(K(),q(`button`,{key:1,class:`replies-btn`,type:`button`,disabled:e.repliesLoading,onClick:t=>a.toggleReplies(e)},z(e.repliesLoading?`返信を読み込み中…`:(e.repliesLoaded,`返信を表示${e.replyCount?` (${e.replyCount})`:``}`)),9,k_)):Q(``,!0),e.repliesLoading?Y(KazuSkeleton,{variant:"comment",count:2,label:"返信を読み込んでいます"}):Q(``,!0),e.repliesError?(K(),q(`p`,A_,z(e.repliesError),1)):Q(``,!0),e.repliesExpanded&&e.replies.length?(K(),q(`ul`,j_,[(K(!0),q(G,null,W(e.replies,(e,n)=>(K(),q(`li`,{key:e.id||n,class:`reply-item`},[e.authorIcon?(K(),q(`img`,{key:0,src:e.authorIcon,alt:`アイコン`,class:`comment-author-icon`,width:`28`,height:`28`,loading:`lazy`},null,8,M_)):Q(``,!0),Y(`div`,N_,[Y(`div`,P_,[Y(`div`,F_,z(e.author),1),Y(`span`,I_,z(e.date),1)]),Y(`div`,{class:R([`comment-text`,{clamped:e.isClamped&&!e.isExpanded,expanded:e.isExpanded}]),"data-comment-index":t,"data-reply-index":n},z(e.text),11,L_),e.isClamped?(K(),q(`button`,{key:0,class:`read-more-btn`,type:`button`,onClick:e=>a.toggleReplyExpand(t,n)},z(e.isExpanded?`閉じる`:`もっと見る`),9,R_)):Q(``,!0),Y(`div`,z_,`👍 `+z(e.likes),1)])]))),128))])):Q(``,!0),e.repliesExpanded?(K(),q(`div`,B_,[e.repliesNextContinuation&&!e.repliesLoading?(K(),q(`button`,{key:0,class:`replies-btn`,type:`button`,disabled:e.repliesLoading,onClick:t=>a.loadReplies(e)},z(e.repliesLoading?`返信を読み込み中…`:`返信をさらに表示`),9,V_)):Q(``,!0),Y(`button`,{class:`replies-btn`,type:`button`,onClick:t=>a.toggleReplies(e)},` 返信を閉じる `,8,H_)])):Q(``,!0)])]))),128))])):Q(``,!0),i.loadingMore&&!i.loading?(K(),J(KazuSkeleton,{key:"comment-more",variant:"comment",count:2,label:"コメントをさらに読み込んでいます"},null,0)):Q(``,!0),i.comments.length&&i.nextContinuation?(K(),q(`div`,U_,[Y(`button`,{type:`button`,class:`retry-btn`,disabled:i.loadingMore,onClick:t[2]||=(...e)=>a.fetchMoreComments&&a.fetchMoreComments(...e)},z(i.loadingMore?`さらに読み込み中…`:`コメントをさらに表示`),9,W_),Y(`button`,{type:`button`,class:`retry-btn`,onClick:t[3]||=(...e)=>a.scrollToPageTop&&a.scrollToPageTop(...e)},` 戻る `)])):Q(``,!0),!i.loading&&!i.error&&i.comments.length===0?(K(),q(`p`,G_,`コメントが見つかりません。ライブ配信の場合は取得できません`)):Q(``,!0),i.error?(K(),q(`p`,K_,[Z(`⚠️ `+z(i.error),1),t[6]||=Y(`br`,null,null,-1),Y(`button`,{onClick:t[4]||=(...e)=>a.fetchComments&&a.fetchComments(...e),class:`retry-btn`,type:`button`},`再取得`)])):Q(``,!0)])}var J_=Tp(p_,[[`render`,q_],[`__scopeId`,`data-v-de89da20`]]);function Y_(){let e=V(ed());function t(t){e.value=typeof t.detail?.enabled==`boolean`?t.detail.enabled:ed()}function n(t){(t.key===`yt_ambient_light_enabled_v1`||t.key===null)&&(e.value=ed())}function r(t){e.value=!!t,$u(e.value)}return xr(()=>{e.value=ed(),window.addEventListener(Wu,t),window.addEventListener(`storage`,n)}),wr(()=>{window.removeEventListener(Wu,t),window.removeEventListener(`storage`,n)}),{enabled:e,setEnabled:r}}var X_=1e3/15,Z_=96,Q_=54;function $_(e,t,{onFrame:n=()=>{},onReset:r=()=>{},visibilityTarget:i=e,document:a=globalThis.document,window:o=globalThis.window}={}){let s;try{s=t?.getContext(`2d`)}catch{}if(!e||!s)return{dispose(){}};t.width=Z_,t.height=Q_;let c=!1,l=!1,u=!1,d=!0,f=!1,p=!!e.webkitDisplayingFullscreen,m=-1/0,h=null,g=0,_,v=[],y=i||e,b=typeof e.requestVideoFrameCallback==`function`,x=()=>o?.performance?.now?.()??globalThis.performance?.now?.()??0;function S(e){try{e()}catch{}}function C(){let t=a?.fullscreenElement||a?.webkitFullscreenElement,n=y!==e&&t&&(t===y||t.contains?.(y)||y.contains?.(t));return!!(a?.hidden||a?.visibilityState===`hidden`||!d||f||a?.pictureInPictureElement===e||e.webkitPresentationMode===`picture-in-picture`||e.webkitPresentationMode===`fullscreen`||p||e.webkitDisplayingFullscreen||a?.fullscreenElement===e||a?.webkitFullscreenElement===e||n)}function w(){return!c&&!l&&!C()&&e.readyState>=2&&e.videoWidth>0&&e.videoHeight>0}function T(){return w()&&!u&&!e.paused&&!e.ended}function E(){if(g++,!h)return;let t=h;h=null;try{t.videoFrame?e.cancelVideoFrameCallback?.(t.id):o?.cancelAnimationFrame?.(t.id)}catch{}}function D(){try{s.clearRect(0,0,Z_,Q_)}catch{}S(r)}function O(t,r=!1){if(w()&&!u&&!(!r&&t-m<X_)){try{s.drawImage(e,0,0,Z_,Q_),m=t}catch{l=!0,E(),D();return}S(n)}}function k(){if(h||!T())return;let t=g,n=e=>{c||t!==g||(h=null,T()&&(O(Number.isFinite(e)?e:x()),k()))};try{b?h={videoFrame:!0,id:e.requestVideoFrameCallback(n)}:typeof o?.requestAnimationFrame==`function`&&(h={videoFrame:!1,id:o.requestAnimationFrame(n)})}catch{}}function A(e=!1){c||(C()?(E(),D()):(e&&O(x(),!0),T()?k():E()))}function j(e,t,n){e?.addEventListener&&(e.addEventListener(t,n),v.push(()=>e.removeEventListener(t,n)))}function ee(){E(),u=!0,m=-1/0,D()}j(e,`loadeddata`,()=>{l=!1,u=!1,m=-1/0,A(!0)});for(let t of[`playing`,`canplay`])j(e,t,()=>{u=!1,A(!0)});for(let t of[`pause`,`ended`])j(e,t,()=>{E(),O(x(),!0)});for(let t of[`waiting`,`seeking`])j(e,t,()=>{u=!0,E()});j(e,`seeked`,()=>{e.readyState>=2&&(u=!1),A(!0)}),j(e,`resize`,()=>A(!0));for(let t of[`loadstart`,`emptied`])j(e,t,ee);j(e,`error`,()=>{l=!0,ee()}),j(e,`enterpictureinpicture`,()=>{f=!0,A()}),j(e,`leavepictureinpicture`,()=>{f=!1,A(!0)}),j(e,`webkitbeginfullscreen`,()=>{p=!0,A()}),j(e,`webkitendfullscreen`,()=>{p=!1,A(!0)}),j(e,`webkitpresentationmodechanged`,()=>A(!0));for(let e of[`visibilitychange`,`fullscreenchange`,`webkitfullscreenchange`])j(a,e,()=>A(!0));let M=o?.IntersectionObserver??globalThis.IntersectionObserver;if(typeof M==`function`)try{_=new M(e=>{if(!c)for(let t of e)t.target===y&&(d=t.isIntersecting&&t.intersectionRatio!==0,A(!0))}),_.observe(y)}catch{_?.disconnect(),_=void 0}return A(!0),{dispose(){if(!c){c=!0,E();for(let e of v)e();_?.disconnect(),D()}}}}var ev={key:0,class:`ambient-light`,"aria-hidden":`true`},tv=[`src`],nv=Tp({__name:`AmbientLight`,props:{video:{type:Object,default:null},visibilityTarget:{type:Object,default:null},thumbnail:{type:String,default:``}},setup(e){let t=e,{enabled:n}=Y_(),r=V(null),i=V(!1),a=V(!1),o=V(!1),s=null,c=null;function l(){s?.dispose(),s=null,i.value=!1}function u(){o.value=!!c?.matches}return U(()=>t.thumbnail,()=>{a.value=!1}),U([n,o,()=>t.video,()=>t.visibilityTarget,r],()=>{l(),n.value&&!o.value&&t.video&&r.value&&(s=$_(t.video,r.value,{visibilityTarget:t.visibilityTarget,onFrame:()=>{i.value=!0},onReset:()=>{i.value=!1}}))},{flush:`post`}),xr(()=>{c=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)||null,u(),c?.addEventListener?c.addEventListener(`change`,u):c?.addListener?.(u)}),wr(()=>{l(),c?.removeEventListener?c.removeEventListener(`change`,u):c?.removeListener?.(u)}),(t,o)=>H(n)?(K(),q(`div`,ev,[e.thumbnail?(K(),q(`img`,{key:e.thumbnail,src:e.thumbnail,alt:``,class:R([`ambient-light-source`,{"is-visible":a.value&&!i.value}]),draggable:`false`,onLoad:o[0]||=e=>a.value=!0,onError:o[1]||=e=>a.value=!1},null,42,tv)):Q(``,!0),Y(`canvas`,{ref_key:`canvasRef`,ref:r,width:`96`,height:`54`,class:R([`ambient-light-source`,{"is-visible":i.value}])},null,2)])):Q(``,!0)}},[[`__scopeId`,`data-v-6932eaae`]]),rv=[`aria-expanded`],iv={class:`player-settings-header`},av={class:`player-settings-fields`},ov=Tp({__name:`PlayerSettings`,props:{visible:{type:Boolean,default:!0}},emits:[`interaction`],setup(e,{emit:t}){let n=t,r=window.matchMedia(`(max-width: 789px)`),a=V(!1),o=V(null);function s(){n(`interaction`),o.value?.showModal(),a.value=!0}function c(e){if(e.target!==o.value)return;let t=o.value.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&o.value.close()}function l(e){o.value?.close(),a.value=!1}return r.addEventListener(`change`,l),wr(()=>{o.value?.close(),r.removeEventListener(`change`,l)}),(t,n)=>(K(),q(G,{key:1},[Nn(Y(`button`,{type:`button`,class:`player-settings-toggle`,"aria-label":`再生設定を開く`,"aria-haspopup":`dialog`,"aria-expanded":a.value,onClick:fs(s,[`stop`])},[...n[4]||=[Y(`span`,{"aria-hidden":`true`},null,-1),Z(` 設定 `,-1)]],8,rv),[[xo,e.visible]]),Y(`dialog`,{ref_key:`dialog`,ref:o,class:`player-settings-dialog`,"aria-label":`再生設定`,onClose:n[3]||=e=>a.value=!1,onClick:c},[Y(`header`,iv,[n[5]||=Y(`strong`,null,`再生設定`,-1),Y(`button`,{type:`button`,autofocus:``,"aria-label":`再生設定を閉じる`,onClick:n[2]||=e=>o.value.close()},`閉じる`)]),Y(`div`,av,[Ir(t.$slots,`default`,{},void 0,!0)])],544)],64))}},[[`__scopeId`,`data-v-07829ce9`]]),sv={class:`player-loading-content`},cv=Tp({__name:`PlayerLoading`,props:{overlay:{type:Boolean,default:!1}},setup(e){return(t,n)=>(K(),q(`div`,{class:R([`player-loading`,{"is-overlay":e.overlay}]),role:`status`,"aria-live":`polite`,"aria-label":`動画を読み込んでいます`},[n[0]||=Y("div",{class:"kazu-player-placeholder","aria-hidden":"true"},[Y("span",{class:"kazu-player-track"}),Y("div",{class:"kazu-player-controls"},[Y("span",{class:"kazu-skeleton-shape"}),Y("span",{class:"kazu-skeleton-shape"}),Y("span",{class:"kazu-skeleton-shape kazu-player-time"}),Y("span",{class:"kazu-skeleton-shape"}),Y("span",{class:"kazu-skeleton-shape"})])]),Y(`div`,sv,[Ir(t.$slots,`default`,{},void 0,!0)]),n[1]||=Y(`span`,{class:`visually-hidden`},`動画を読み込んでいます`,-1)],2))}},[[`__scopeId`,`data-v-5861d7bb`]]);function lv(e,t,n){return Object.assign(Error(t,n?{cause:n}:void 0),{code:e})}function uv(){let e=lv(`EDUCATION_CAPTURE_ABORTED`,`画面共有を中止しました。`);return e.name=`AbortError`,e}function dv(e){for(let t of e?.getTracks?.()??[])try{t.stop()}catch{}}function fv({navigator:e=globalThis.navigator,window:t=globalThis.window,document:n=globalThis.document}={}){return t?.isSecureContext!==!1&&typeof e?.mediaDevices?.getDisplayMedia==`function`&&typeof t?.CropTarget?.fromElement==`function`&&typeof n?.createElement==`function`}async function pv(e,{signal:t,onEnded:n=()=>{},navigator:r=globalThis.navigator,window:i=globalThis.window,document:a=globalThis.document}={}){if(t?.aborted)throw uv();if(!fv({navigator:r,window:i,document:a}))throw lv(`EDUCATION_CAPTURE_UNSUPPORTED`,`この環境では再生画面の共有に対応していません。対応するPCブラウザとHTTPSが必要です。`);if(!e||e.isConnected===!1)throw lv(`EDUCATION_CAPTURE_CURRENT_TAB`,`動画プレイヤーを表示してから共有してください。`);let o=null,s=null,c=!1,l=null,u,d=[],f=new Promise((e,t)=>{u=t});function p(){if(!c){c=!0,t?.removeEventListener(`abort`,h);for(let e of d)e();if(s){try{s.pause()}catch{}try{s.srcObject=null}catch{}}dv(o),o=null}}function m(e,t=!1){if(!c&&(l=e,p(),u(e),t))try{n(e)}catch{}}function h(){m(uv())}async function g(e){let t=await Promise.race([e,f]);if(c)throw l??uv();return t}function _(e,t,n){e.addEventListener(t,n),d.push(()=>e.removeEventListener(t,n))}t?.addEventListener(`abort`,h,{once:!0});try{let t=r.mediaDevices.getDisplayMedia({video:{displaySurface:`browser`,frameRate:{max:15}},audio:!1,preferCurrentTab:!0,selfBrowserSurface:`include`,surfaceSwitching:`exclude`});await g(Promise.resolve(t).then(e=>{if(c)throw dv(e),l??uv();o=e}));let n=o.getVideoTracks()[0];if(!n||typeof n.cropTo!=`function`||n.getSettings?.().displaySurface!==`browser`)throw lv(`EDUCATION_CAPTURE_CURRENT_TAB`,`共有画面で、この動画を再生しているタブを選択してください。`);let u=()=>m(lv(`EDUCATION_CAPTURE_ENDED`,`画面共有が終了しました。`),!0);if(_(n,`ended`,u),n.readyState===`ended`)throw u(),l;try{let t=await g(i.CropTarget.fromElement(e));await g(n.cropTo(t))}catch(e){throw l||lv(`EDUCATION_CAPTURE_CURRENT_TAB`,`共有画面で、この動画を再生しているタブを選択してください。`,e)}s=a.createElement(`video`),s.muted=!0,s.playsInline=!0,s.disablePictureInPicture=!0,s.disableRemotePlayback=!0,_(s,`error`,()=>m(lv(`EDUCATION_CAPTURE_VIDEO`,`共有した映像を取得できませんでした。`),!0)),s.srcObject=o;try{await g(s.play())}catch(e){throw l||lv(`EDUCATION_CAPTURE_VIDEO`,`共有した映像を取得できませんでした。`,e)}return{video:s,stop:p}}catch(e){throw p(),e}}var mv=`yt_play_history_v1`;function hv(){try{let e=localStorage.getItem(mv),t=e?JSON.parse(e):[];return Array.isArray(t)?t:[]}catch{return[]}}function gv(e){try{localStorage.setItem(mv,JSON.stringify(e.slice(-3)))}catch{}}function _v(e){if(!e)return;let t=hv();t[t.length-1]!==e&&(t.push(e),gv(t))}function vv(e,{onNoSuitableVideo:t}={}){try{let n=new Set(hv());n.add(e);let r=window.__autoplayDurationFilter||{enabled:!1,maxSeconds:240},i=r.enabled?Number(r.maxSeconds)||240:1/0,a=e=>{if(!r.enabled||!e)return!0;let t=Number.parseInt(e,10);return Number.isNaN(t)||t<=i};if(Array.isArray(window.__autoplayCandidates)){for(let e of window.__autoplayCandidates)if(e&&!n.has(e))return e}let o=!1,s=document.querySelectorAll(`[data-video-id]`);for(let e of s){let t=e.getAttribute(`data-video-id`);if(t&&!n.has(t)&&(o=!0,a(e.getAttribute(`data-duration`))))return t}o&&r.enabled&&t?.()}catch{}return null}var yv=`1dily2wiik92TAyK3zyIsu8TDuyYNoF20IM1iMk_X-pg`,bv=`Youtube-education-parameter`,xv=36e5,Sv=`youtube-education-widget-api`,Cv=null,wv=0,Tv=null;function Ev(e){let t=e.indexOf(`google.visualization.Query.setResponse(`),n=e.lastIndexOf(`);`);if(t<0||n<t)throw Error(`スプレッドシートのレスポンス形式が不正です`);return JSON.parse(e.slice(t+39,n))}async function Dv({forceRefresh:e=!1}={}){let t=Date.now();if(!e&&Cv&&t-wv<xv)return Cv;let n=new URLSearchParams({tqx:`out:json`,sheet:bv,range:`A1:A2`,headers:`0`}),r=await fetch(`https://docs.google.com/spreadsheets/d/${yv}/gviz/tq?${n}`);if(!r.ok)throw Error(`スプレッドシートの取得に失敗しました (${r.status})`);let i=Ev(await r.text());if(i?.status===`error`)throw Error(`スプレッドシートからプレイヤー設定を取得できませんでした`);let a=i?.table?.rows?.[0]?.c?.[0]?.v,o=i?.table?.rows?.[1]?.c?.[0]?.v;if(typeof a!=`string`||!a.trim())throw Error(`スプレッドシートのA1にパラメータがありません`);if(typeof o!=`string`||!o.trim())throw Error(`スプレッドシートのA2にPlayer APIコードがありません`);return Cv={parameterText:a,widgetApiSource:o},wv=t,Cv}function Ov(e,{autoplay:t=!1,controls:kazuControls=true}={}){let n=String(e||``).trim().replace(/&amp;/gi,`&`).replace(/&#0*38;/gi,`&`).replace(/&#x0*26;/gi,`&`).replace(/^\?/,``),r=new URLSearchParams(n);return r.set(`enablejsapi`,`1`),r.set(`controls`,kazuControls?`1`:`0`),r.set(`playsinline`,`1`),r.set(`autoplay`,t?`1`:`0`),r.set(`cc_load_policy`,`0`),r.has(`widgetid`)||r.set(`widgetid`,`1`),typeof window<`u`&&(window.location.protocol===`http:`||window.location.protocol===`https:`)&&(r.set(`origin`,window.location.origin),r.set(`forigin`,window.location.href)),r}function kv(e,t={}){let n=new URL(e);return n.search=Ov(n.search,t).toString(),n.href}// Some embedded players inherit the viewer's saved caption preference.
// Only reset during initialization; later manual caption choices are untouched.
function createInitialEducationCaptionReset(){
  let finished=false;
  return function reset(player,{firstPlaying=false}={}){
    if(finished||!player)return false;
    let modules=[];
    try{modules=player.getOptions?.()||[];}catch{}
    const loaded=Array.isArray(modules)&&modules.includes("captions");
    if(!loaded&&!firstPlaying)return false;
    finished=true;
    try{
      if(typeof player.unloadModule==="function"){player.unloadModule("captions");return true;}
    }catch{}
    try{
      const options=player.getOptions?.("captions")||[];
      if(typeof player.setOption==="function"&&options.includes("track")){
        player.setOption("captions","track",{});return true;
      }
    }catch{}
    return false;
  };
}

function Av(e){return window.YT&&typeof window.YT.Player==`function`?Promise.resolve(window.YT):Tv||(Tv=new Promise((t,n)=>{let r=!1,i=null,a=null,o=()=>{i!==null&&window.clearInterval(i),a!==null&&window.clearTimeout(a)},s=()=>r||!window.YT||typeof window.YT.Player!=`function`?!1:(r=!0,o(),t(window.YT),!0),c=window.onYouTubeIframeAPIReady;window.onYouTubeIframeAPIReady=(...e)=>{if(typeof c==`function`)try{c(...e)}catch{}s()},i=window.setInterval(s,50),a=window.setTimeout(()=>{s()||(r=!0,o(),document.getElementById(Sv)?.remove(),n(Error(`IFrame Player APIの初期化がタイムアウトしました`)))},5e3);let l=document.getElementById(Sv);l||(l=document.createElement(`script`),l.id=Sv,typeof e==`string`&&e.trim()?l.textContent=e:l.src=`https://www.youtube.com/iframe_api`,document.head.appendChild(l)),s()}).catch(e=>{throw Tv=null,e}),Tv)}var jv={key:0,class:`error-box`,role:`alert`},Mv=[`src`,`title`],Nv=[`checked`,`disabled`],Pv={id:`education-ambient-help`,class:`ambient-capture-help`},Fv={key:0,class:`ambient-capture-help`,role:`status`},Iv={key:1,class:`ambient-capture-help`,role:`alert`},Lv=[`disabled`],Rv=`yt_user_gesture_v1`,zv=Tp({__name:`StreamType1`,props:{videoId:{type:String,required:!0},videoTitle:{type:String,default:``},shortsMode:{type:Boolean,default:false},sequencePlayback:{type:Boolean,default:false},shortsPrefetch:{type:Function,default:null}},emits:[`ended`,`play-autoplay-candidate`,`autoplay-no-suitable-video`,`ambient-source`],setup(e,{emit:t}){let n=e,r=t,i=V(``),a=V(``),o=V(!1),s=V(!1),c=V(null),l=V(null),u=V(0),d=V(n.sequencePlayback||Qu()),{enabled:f,setEnabled:p}=Y_(),m=V(!1),h=V(!1),g=V(``),_=V(!1),v=V(!1),y=V(!1),x=V(!1),S=null,C=!1,w=0,T=!1,D=new Set,O=new Set,k=null,A=null,j=0,ee=!1,M=null;function N(){j+=1,A?.abort(),A=null,k?.stop(),k=null,m.value=!1,h.value=!1,g.value=``,r(`ambient-source`,null)}function P(e){return e?.name===`NotAllowedError`?`共有が許可されませんでした。オンにして「このタブ」を選び直してください。`:e?.code===`EDUCATION_CAPTURE_CURRENT_TAB`?`現在開いているこのタブを選択してください。画面全体や別のタブでは開始できません。`:e?.code===`EDUCATION_CAPTURE_UNSUPPORTED`?`このブラウザではタブ共有による映像連動を利用できません。`:`共有映像を利用できませんでした。もう一度オンにしてください。`}async function F(e){if(!e.target.checked){N();return}if(ee||h.value||m.value)return;g.value=``;let t=l.value;if(!t||v.value||!fv()){e.target.checked=!1,g.value=t&&!v.value?`このブラウザではタブ共有による映像連動を利用できません。`:`プレイヤーを表示してから、もう一度オンにしてください。`;return}let n=++j,i=new AbortController;A=i,m.value=!0,h.value=!0;try{let e=await pv(t,{signal:i.signal,onEnded:e=>{n!==j||ee||(N(),e?.code!==`EDUCATION_CAPTURE_ENDED`&&(g.value=e?P(e):``))}});if(n!==j||i.signal.aborted||ee){e.stop();return}k=e,h.value=!1,p(!0),r(`ambient-source`,{video:e.video,visibilityTarget:t})}catch(e){if(n!==j||ee)return;N(),g.value=P(e)}}function te(){v.value=!!M?.matches,v.value&&N()}function ne(e){e.type===`storage`&&e.key!==`yt_ambient_light_enabled_v1`&&e.key!==null||(typeof e.detail?.enabled==`boolean`?e.detail.enabled:ed())||!h.value&&!m.value||N()}function I(){for(let e of D)window.clearTimeout(e);D.clear()}function re(){for(let e of O)window.clearTimeout(e);O.clear()}function ie(){if(C=!1,T=!1,x.value=!1,I(),re(),S){try{S.destroy()}catch{}S=null}}function ae(){if(T)return;if(T=!0,y.value&&S){L();return}try{r(`ended`)}catch{}if(_v(n.videoId),!d.value)return;let e=vv(n.videoId,{onNoSuitableVideo:()=>r(`autoplay-no-suitable-video`)});e&&r(`play-autoplay-candidate`,{id:e})}function oe(e,{seek:t=!1}={}){let n=window.setTimeout(()=>{if(D.delete(n),y.value&&S)try{if(S.getPlayerState?.()===1){T=!1,I();return}t&&S.seekTo(0,!0),S.playVideo()}catch{}},e);D.add(n)}function L(){if(I(),S){try{S.seekTo(0,!0),S.playVideo()}catch{}oe(150),oe(500,{seek:!0}),oe(1e3)}}function se(){try{return localStorage.getItem(Rv)===`1`}catch{return!1}}function ce(e=S){if(e)try{se()||(e.mute(),x.value=!0),e.playVideo()}catch{}}function le(e,t){if(re(),d.value&&t){ce(t);for(let n of[300,1e3]){let r=window.setTimeout(()=>{if(O.delete(r),e===w&&d.value&&C)try{let e=t.getPlayerState?.();(e===-1||e===5)&&ce(t)}catch{}},n);O.add(r)}}}function ue(){try{localStorage.setItem(Rv,`1`)}catch{}x.value=!1;try{S?.unMute(),S?.playVideo()}catch{}}function de(e){const resetInitialCaptions=createInitialEducationCaptionReset();e===w&&c.value&&window.YT&&typeof window.YT.Player==`function`&&(ie(),S=new window.YT.Player(c.value,{events:{onReady:t=>{e===w&&(C=!0,s.value=!0,resetInitialCaptions(t.target),d.value?le(e,t.target):y.value&&ce(t.target))},onStateChange:t=>{e===w&&([0,1,2,3,5].includes(t.data)&&(s.value=!0),t.data===1&&(resetInitialCaptions(t.target,{firstPlaying:true}),T=!1,I(),re()),t.data===5&&d.value&&ce(t.target),t.data===0&&ae())},onError:t=>{if(e!==w)return;console.warn(`YouTube Education Player API error:`,t.data);const failure={code:"YT_"+String(t.data)};discardDeniedPlaybackCache(failure,n.videoId);a.value=kazuUserErrorMessage(failure,"play")}}}))}async function fe(e,t,forceRefresh=false){let opts={retries:1,timeout:6e4,forceRefresh},data=await (n.shortsPrefetch?n.shortsPrefetch("1",e,opts,xp):xp(e,opts));if(t!==w)return;let r=typeof data==`string`?data:data?.url;if(typeof r!=`string`||!r.trim())throw Error(`YouTube EducationのURLが空です (JSON)`);i.value=kv(r,{autoplay:d.value,controls:!n.shortsMode}),u.value+=1}async function pe(e,t=!1){let n=++w;N(),ie(),i.value=``,a.value=``,o.value=!0,s.value=!1;try{if(await fe(e,n,t),n!==w)return;let r=null;try{r=await Dv({forceRefresh:t})}catch(e){console.warn(`スプレッドシート取得失敗:`,e)}if(n!==w||(await vn(),n!==w))return;try{await Av(r?.widgetApiSource),await vn(),de(n)}catch(e){console.warn(`IFrame Player API初期化失敗:`,e)}}catch(e){if(n!==w)return;a.value=kazuUserErrorMessage(e,"play")}finally{n===w&&(o.value=!1)}}function me(){pe(n.videoId,!0)}function he(e){if(n.sequencePlayback)return;let t=e?.detail?.enabled,next=typeof t==`boolean`?t:Qu();next&&y.value&&(y.value=!1),d.value=next}return xr(()=>{_.value=fv(),M=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)||null,te(),M?.addEventListener?M.addEventListener(`change`,te):M?.addListener?.(te),window.addEventListener(`pagehide`,N),window.addEventListener(Wu,ne),window.addEventListener(`storage`,ne),window.addEventListener(Uu,he)}),wr(()=>{ee=!0,N(),window.removeEventListener(`pagehide`,N),window.removeEventListener(Wu,ne),window.removeEventListener(`storage`,ne),M?.removeEventListener?M.removeEventListener(`change`,te):M?.removeListener?.(te),w+=1,window.removeEventListener(Uu,he),ie()}),U(f,e=>{e||N()},{flush:`sync`}),U(y,e=>{e?(d.value=!1,C&&ce()):I()}),U(d,e=>{if(!n.sequencePlayback)Zu(e);e&&C&&S?le(w,S):e||re()}),U(()=>n.videoId,e=>{e&&pe(e)},{immediate:!0}),(t,n)=>a.value?(K(),q(`div`,jv,[Z(` ⚠️ `+z(a.value)+` `,1),Y(`button`,{onClick:me,class:`reload-button`},`再取得`)])):i.value?(K(),q(`div`,{key:1,class:`video-container`},[Y(`div`,{ref_key:`playerHostRef`,ref:l,class:`player-host`},[(K(),q(`iframe`,{key:u.value,ref_key:`iframeRef`,ref:c,src:i.value,frameborder:`0`,allow:`accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen`,allowfullscreen:``,referrerpolicy:`strict-origin-when-cross-origin`,title:e.videoTitle||`動画ストリーム`,onLoad:n[0]||=e=>s.value=!0},null,40,Mv))],512),x.value?(K(),q(`div`,{key:0,class:`unmute-prompt`,onClick:fs(ue,[`stop`])},` ミュートを解除する `)):Q(``,!0),X(ov,null,{default:Mn(()=>[Y(`label`,null,[n[3]||=Z(` アンビエントライト: `,-1),Y(`input`,{type:`checkbox`,checked:m.value,disabled:!_.value||v.value||!s.value,"aria-describedby":`education-ambient-help`,onChange:F},null,40,Nv)]),Y(`small`,Pv,[_.value?v.value?(K(),q(G,{key:1},[Z(`端末の「視差効果を減らす」設定が有効です。`)],64)):(K(),q(G,{key:2},[Z(`オンにするたびに、共有画面で「このタブ」を選んで許可してください。`)],64)):(K(),q(G,{key:0},[Z(`このブラウザではタブ共有による映像連動を利用できません。`)],64))]),h.value?(K(),q(`small`,Fv,`共有の許可を待っています…`)):Q(``,!0),g.value?(K(),q(`small`,Iv,z(g.value),1)):Q(``,!0),Y(`label`,null,[n[4]||=Z(` 繰り返し: `,-1),Nn(Y(`input`,{type:`checkbox`,"onUpdate:modelValue":n[1]||=e=>y.value=e},null,512),[[rs,y.value]])]),Y(`label`,{class:R({"autoplay-disabled":y.value})},[n[5]||=Z(` 自動再生: `,-1),Nn(Y(`input`,{type:`checkbox`,"onUpdate:modelValue":n[2]||=e=>d.value=e,disabled:y.value},null,8,Lv),[[rs,d.value]])],2),Y(`button`,{onClick:me,class:`reload-button`},`再読込み`)]),_:1},8,[`visible`])],0)):o.value?(K(),J(cv,{key:2})):Q(``,!0)}},[[`__scopeId`,`data-v-d048beab`]]),Bv={viewBox:`0 0 24 24`,"aria-hidden":`true`,focusable:`false`},Vv=[`d`],Hv={__name:`PlayerControlIcon`,props:{name:{type:String,default:`play`}},setup(e){let t={play:`M8 5v14l11-7z`,pause:`M6 5h4v14H6zm8 0h4v14h-4z`,replay:`M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z`,volume:`M3 9v6h4l5 4V5L7 9H3zm11-1v8a5 5 0 0 0 0-8zm0-4v2a7 7 0 0 1 0 12v2a9 9 0 0 0 0-16z`,muted:`M3 9v6h4l5 4V5L7 9H3zm12-1-1 1 3 3-3 3 1 1 3-3 3 3 1-1-3-3 3-3-1-1-3 3z`,settings:`m19.4 13 .1-1-.1-1 2-1.5-2-3.5-2.3 1a8 8 0 0 0-1.7-1L15 3h-4l-.5 3a8 8 0 0 0-1.7 1l-2.3-1-2 3.5 2 1.5-.1 1 .1 1-2 1.5 2 3.5 2.3-1a8 8 0 0 0 1.7 1l.5 3h4l.5-3a8 8 0 0 0 1.7-1l2.3 1 2-3.5zM13 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7z`,captions:`M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm6 6V8H5v8h5v-2H7v-4zm9 0V8h-5v8h5v-2h-3v-4z`,pip:`M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zm1 2v14h16V5zm7 6h7v6h-7z`,fullscreen:`M3 3h6v2H5v4H3zm12 0h6v6h-2V5h-4zM3 15h2v4h4v2H3zm16 0h2v6h-6v-2h4z`,exitFullscreen:`M7 3h2v6H3V7h4zm8 0h2v4h4v2h-6zM3 15h6v6H7v-4H3zm12 0h6v2h-4v4h-2z`,close:`m6 4 6 6 6-6 2 2-6 6 6 6-2 2-6-6-6 6-2-2 6-6-6-6z`};return(n,r)=>(K(),q(`svg`,Bv,[Y(`path`,{d:t[e.name]||t.play},null,8,Vv)]))}},Uv={key:1,class:`audio-backdrop`,"aria-hidden":`true`},Wv={key:1},Gv=[`aria-label`],Kv={key:2,class:`player-buffering`,role:`status`,"aria-label":`読み込み中`},qv=[`inert`],Jv=[`onKeydown`],Yv={class:`player-settings-content`},Xv={key:0,class:`player-status`,role:`status`},Zv={class:`player-bottom`},Qv={class:`timeline-track`},$v=[`aria-valuetext`,`min`,`max`,`value`,`disabled`],ey={class:`player-toolbar`},ty=[`aria-label`,`data-tooltip`],ny={class:`player-volume`},ry=[`aria-label`,`data-tooltip`],iy={class:`volume-slider-wrap`},ay=[`value`],oy={class:`player-time`},sy={key:0},cy={key:1,class:`live-label`},ly=[`aria-pressed`],uy=[`aria-expanded`],dy=[`aria-pressed`,`disabled`],fy=[`aria-label`,`disabled`,`data-tooltip`],py=Tp({__name:`Type2PlayerControls`,props:{media:{type:Object,default:null},playbackIntent:{type:Boolean,default:null},buffering:{type:Boolean,default:!1},audioOnly:{type:Boolean,default:!1},captionsAvailable:{type:Boolean,default:!1},captionsEnabled:{type:Boolean,default:!1},pipSupported:{type:Boolean,default:!1},pipActive:{type:Boolean,default:!1},unmutePrompt:{type:Boolean,default:!1}},emits:[`play`,`pause`,`toggle-captions`,`toggle-pip`,`unmute`,`volume-change`],setup(e,{emit:t}){let n=e,r=t,i=V(null),a=V(null),o=V(null),s=`player-settings-${or()}`,c=V(!0),l=V(!1),u=V(!1),d=V(!1),f=V(!0),p=V(!1),m=V(0),h=V(0),g=V(0),_=V(0),v=V([]),y=V(1),b=V(!1),x=V(!1),S=V(0),C=V(null),w=V(!1),T=V(!1),E=V(``),D=V(``),O=V(0),k,A,j,ee,M=null,N=0,P=()=>{},F,te=1,ne=null,I=$(()=>n.playbackIntent??(!f.value&&!p.value)),re=$(()=>c.value||l.value||x.value),ie=$(()=>h.value===1/0),ae=$(()=>_.value>g.value),L=$(()=>x.value?S.value:m.value),se=e=>ae.value?Math.min(100,Math.max(0,(e-g.value)/(_.value-g.value)*100)):0,ce=$(()=>se(L.value)),le=$(()=>Math.min(96,Math.max(4,se(x.value?S.value:C.value)))),ue=$(()=>p.value?`もう一度再生 (k)`:I.value?`一時停止 (k)`:`再生 (k)`);function de(e){let t=Number.isFinite(e)?Math.max(0,Math.floor(e)):0,n=Math.floor(t/3600),r=Math.floor(t/60)%60,i=String(t%60).padStart(2,`0`);return n?`${n}:${String(r).padStart(2,`0`)}:${i}`:`${r}:${i}`}function fe(){clearTimeout(k)}function pe(){if(l.value||x.value)return;let e=document.activeElement;e&&e!==i.value&&i.value?.contains(e)&&i.value.focus({preventScroll:!0}),fe(),c.value=!1}function me(){c.value=!0,fe(),!(l.value||x.value)&&(k=setTimeout(pe,3e3))}function he(e){e.pointerType!==`touch`&&(d.value=!1,me())}function ge(e){e.pointerType!==`touch`&&pe()}function _e(e){e.target.matches(`:focus-visible`)&&(u.value=!0,me())}function ve(e){i.value?.contains(e.relatedTarget)||(u.value=!1,l.value=!1,c.value&&me())}function ye(e){clearTimeout(A),D.value=e,O.value++,A=setTimeout(()=>{D.value=``},550)}function be(){if(!n.media)return;me();let e=I.value;r(e?`pause`:`play`),ye(e?`pause`:`play`)}function xe(e){Date.now()-N<700||e.pointerType===`touch`||(l.value?Pe(!1):(clearTimeout(j),j=setTimeout(be,220)))}function Se(e){clearTimeout(j),!(Date.now()-N<700||e.pointerType===`touch`)&&Le()}function Ce(e){if(e.pointerType!==`touch`)return;d.value=!0,N=Date.now();let t=i.value.getBoundingClientRect(),n=e.clientX-t.left<t.width/2?-1:1;M&&M.side===n&&Date.now()-M.time<300?(clearTimeout(ee),M=null,B(n*10)):(M={time:Date.now(),side:n},re.value?l.value?Pe(!1):ee=setTimeout(()=>{pe(),M=null},300):me())}function we(e){n.media&&ae.value&&Number.isFinite(e)&&(n.media.currentTime=Math.max(g.value,Math.min(e,_.value)),m.value=n.media.currentTime,me())}function B(e){ae.value&&(we((n.media?.currentTime||0)+e),ye(`${e>0?`+`:`−`}${Math.abs(e)}秒`))}function Te(){x.value=!0,S.value=m.value}function Ee(e){S.value=Number(e.target.value),x.value||we(S.value)}function De(e){we(Number(e.target.value)),x.value=!1}function Oe(){x.value=!1}function ke(e){if(!ae.value||e.pointerType===`touch`)return;let t=e.currentTarget.getBoundingClientRect();C.value=g.value+Math.max(0,Math.min(1,(e.clientX-t.left)/t.width))*(_.value-g.value)}function Ae(e){n.media&&(n.media.volume=Math.max(0,Math.min(1,e)),n.media.muted=e===0,Me(),r(`volume-change`,{volume:y.value,muted:b.value}),me())}function je(){n.media&&(n.media.muted||n.media.volume===0?(n.media.muted=!1,n.media.volume===0&&(n.media.volume=te||1)):n.media.muted=!0,Me(),r(`volume-change`,{volume:y.value,muted:b.value}),me())}function Me(){n.media&&(y.value=n.media.volume,b.value=n.media.muted,y.value>0&&(te=y.value),ne=b.value)}function Ne(){l.value=!l.value,me(),l.value&&u.value&&vn(()=>o.value?.querySelector(`button, select, input`)?.focus())}function Pe(e=!0){l.value=!1,e&&a.value?.focus(),me()}function Fe(){return i.value?.parentElement}function Ie(){w.value=(document.fullscreenElement||document.webkitFullscreenElement)===Fe(),me()}async function Le(){let e=Fe();if(e&&T.value){l.value=!1,E.value=``;try{w.value?document.exitFullscreen?await document.exitFullscreen():await document.webkitExitFullscreen():e.requestFullscreen?await e.requestFullscreen():await e.webkitRequestFullscreen(),Ie()}catch{E.value=`全画面に切り替えられませんでした。`}}}function Re(e){if(e.target.matches(`input, select, textarea`)||e.target.isContentEditable||e.altKey||e.ctrlKey||e.metaKey||e.target.closest(`button`)&&(e.key===` `||e.key===`Enter`))return;let t=e.key.toLowerCase(),i={" ":be,k:be,m:je,f:Le,arrowleft:()=>B(-5),arrowright:()=>B(5),j:()=>B(-10),l:()=>B(10),arrowup:()=>Ae((b.value?0:y.value)+.05),arrowdown:()=>Ae((b.value?0:y.value)-.05),home:()=>we(g.value),end:()=>we(_.value),c:()=>{n.captionsAvailable&&r(`toggle-captions`)},escape:()=>{l.value&&Pe()}};i[t]&&(e.preventDefault(),u.value=!0,i[t](),me())}function ze(){let e=n.media;f.value=!e||e.paused,p.value=!!e?.ended,m.value=e?.currentTime||0,h.value=e?.duration||0,g.value=0,_.value=Number.isFinite(h.value)?h.value:0,h.value===1/0&&e?.seekable?.length&&(g.value=e.seekable.start(0),_.value=e.seekable.end(e.seekable.length-1));let t=[];if(e?.buffered&&ae.value)for(let n=0;n<e.buffered.length;n++){let r=se(e.buffered.start(n));t.push({left:r,width:se(e.buffered.end(n))-r})}v.value=t}U(()=>n.media,e=>{if(P(),Oe(),l.value=!1,E.value=``,e){e.volume=y.value,ne!==null&&(e.muted=ne);let t=[`play`,`pause`,`playing`,`ended`,`timeupdate`,`durationchange`,`loadedmetadata`,`progress`,`emptied`,`seeking`,`seeked`];t.forEach(t=>e.addEventListener(t,ze)),e.addEventListener(`volumechange`,Me),P=()=>{t.forEach(t=>e.removeEventListener(t,ze)),e.removeEventListener(`volumechange`,Me)},Me()}ze(),me()},{immediate:!0,flush:`post`}),U([I,l,x],me);function Be(e){d.value=e.matches}return xr(()=>{let e=Fe();T.value=!!(e?.requestFullscreen||e?.webkitRequestFullscreen),document.addEventListener(`fullscreenchange`,Ie),document.addEventListener(`webkitfullscreenchange`,Ie),F=window.matchMedia(`(hover: none) and (pointer: coarse)`),d.value=F.matches,F.addEventListener(`change`,Be)}),wr(()=>{P(),fe(),[A,j,ee].forEach(clearTimeout),F?.removeEventListener(`change`,Be),document.removeEventListener(`fullscreenchange`,Ie),document.removeEventListener(`webkitfullscreenchange`,Ie)}),(t,n)=>(K(),q(`div`,{ref_key:`root`,ref:i,class:R([`type2-controls`,{"controls-hidden":!re.value,"settings-open":l.value}]),role:`region`,"aria-label":`動画プレイヤー`,tabindex:`0`,onPointermove:he,onPointerleave:ge,onPointerdown:n[6]||=e=>u.value=!1,onFocusin:_e,onFocusout:ve,onKeydown:Re},[Y(`div`,{class:`player-hit-area`,"aria-hidden":`true`,onClick:xe,onDblclick:fs(Se,[`prevent`]),onPointerup:Ce},null,32),e.unmutePrompt&&re.value?(K(),q(`button`,{key:0,type:`button`,class:`player-unmute`,onClick:n[0]||=fs(e=>t.$emit(`unmute`),[`stop`])},[X(Hv,{name:`muted`}),n[7]||=Z(` ミュートを解除 `,-1)])):Q(``,!0),e.audioOnly?(K(),q(`div`,Uv,[...n[8]||=[Y(`span`,{class:`audio-disc`},`♪`,-1),Y(`span`,null,`音声のみ`,-1)]])):Q(``,!0),X(no,{name:`player-feedback`},{default:Mn(()=>[D.value?(K(),q(`div`,{key:O.value,class:`player-feedback`,"aria-hidden":`true`},[D.value===`play`||D.value===`pause`?(K(),J(Hv,{key:0,name:D.value},null,8,[`name`])):(K(),q(`span`,Wv,z(D.value),1))])):Q(``,!0)]),_:1}),X(no,{name:`player-center`},{default:Mn(()=>[re.value&&!I.value&&!e.buffering?(K(),q(`button`,{key:0,type:`button`,class:`center-play`,"aria-label":p.value?`もう一度再生`:`再生`,onClick:fs(be,[`stop`])},[X(Hv,{name:p.value?`replay`:`play`},null,8,[`name`])],8,Gv)):d.value&&re.value&&!e.buffering&&!l.value?(K(),q(`button`,{key:1,type:`button`,class:`center-play touch-pause`,"aria-label":`一時停止`,onClick:fs(be,[`stop`])},[X(Hv,{name:`pause`})])):Q(``,!0)]),_:1}),e.buffering&&I.value?(K(),q(`div`,Kv)):Q(``,!0),Y(`div`,{class:`player-chrome`,inert:!re.value},[X(no,{name:`player-menu`},{default:Mn(()=>[l.value?(K(),q(`section`,{key:0,id:s,ref_key:`settingsPanel`,ref:o,class:`player-settings-menu`,"aria-label":`再生設定`,onKeydown:ms(fs(Pe,[`stop`]),[`esc`]),onClick:n[1]||=fs(()=>{},[`stop`])},[Y(`header`,null,[n[9]||=Y(`strong`,null,`再生設定`,-1),Y(`button`,{type:`button`,class:`control-button menu-close`,"aria-label":`設定を閉じる`,onClick:Pe},[X(Hv,{name:`close`})])]),Y(`div`,Yv,[Ir(t.$slots,`settings`,{},void 0,!0)])],40,Jv)):Q(``,!0)]),_:3}),E.value?(K(),q(`div`,Xv,z(E.value),1)):Q(``,!0),Y(`div`,Zv,[Y(`div`,{class:R([`player-timeline`,{scrubbing:x.value,"timeline-disabled":!ae.value}]),onPointermove:ke,onPointerleave:n[2]||=e=>C.value=null},[Y(`div`,Qv,[(K(!0),q(G,null,W(v.value,(e,t)=>(K(),q(`span`,{key:t,class:`timeline-buffered`,style:oe({left:`${e.left}%`,width:`${e.width}%`})},null,4))),128)),Y(`span`,{class:`timeline-played`,style:oe({width:`${ce.value}%`})},null,4),Y(`span`,{class:`timeline-thumb`,style:oe({left:`${ce.value}%`})},null,4)]),Y(`input`,{class:`timeline-input`,type:`range`,"aria-label":`再生位置`,"aria-valuetext":`${de(L.value)} / ${de(_.value)}`,min:g.value,max:_.value||1,step:`0.1`,value:L.value,disabled:!ae.value,onPointerdown:Te,onInput:Ee,onChange:De,onPointercancel:Oe,onLostpointercapture:Oe,onBlur:Oe},null,40,$v),ae.value&&(C.value!==null||x.value)?(K(),q(`div`,{key:0,class:`timeline-preview`,style:oe({left:`${le.value}%`})},z(de(x.value?S.value:C.value)),5)):Q(``,!0)],34),Y(`div`,ey,[Y(`button`,{type:`button`,class:`control-button`,"aria-label":ue.value,"data-tooltip":ue.value,onClick:be},[X(Hv,{name:p.value?`replay`:I.value?`pause`:`play`},null,8,[`name`])],8,ty),Y(`div`,ny,[Y(`button`,{type:`button`,class:`control-button`,"aria-label":b.value||y.value===0?`ミュート解除 (m)`:`ミュート (m)`,"data-tooltip":b.value||y.value===0?`ミュート解除 (m)`:`ミュート (m)`,onClick:je},[X(Hv,{name:b.value||y.value===0?`muted`:`volume`},null,8,[`name`])],8,ry),Y(`div`,iy,[Y(`input`,{type:`range`,class:`volume-slider`,"aria-label":`音量`,min:`0`,max:`1`,step:`0.05`,value:b.value?0:y.value,style:oe({"--volume":`${b.value?0:y.value*100}%`}),onInput:n[3]||=e=>Ae(Number(e.target.value))},null,44,ay)])]),Y(`span`,oy,[Y(`span`,null,z(de(L.value)),1),n[10]||=Y(`span`,{class:`time-separator`},` / `,-1),ie.value?(K(),q(`span`,cy,`ライブ`)):(K(),q(`span`,sy,z(de(h.value)),1))]),n[11]||=Y(`div`,{class:`toolbar-spacer`},null,-1),e.captionsAvailable?(K(),q(`button`,{key:0,type:`button`,class:R([`control-button captions-button`,{active:e.captionsEnabled}]),"aria-label":`字幕 (c)`,"aria-pressed":e.captionsEnabled,"data-tooltip":`字幕 (c)`,onClick:n[4]||=e=>t.$emit(`toggle-captions`)},[X(Hv,{name:`captions`})],10,ly)):Q(``,!0),Y(`button`,{ref_key:`settingsButton`,ref:a,type:`button`,class:R([`control-button settings-button`,{active:l.value}]),"aria-label":`再生設定`,"aria-expanded":l.value,"aria-controls":s,"data-tooltip":`設定`,onClick:Ne},[X(Hv,{name:`settings`})],10,uy),e.audioOnly?Q(``,!0):(K(),q(`button`,{key:1,type:`button`,class:R([`control-button pip-control`,{active:e.pipActive}]),"aria-label":`ピクチャインピクチャ`,"aria-pressed":e.pipActive,disabled:!e.pipSupported,"data-tooltip":`ピクチャインピクチャ`,onClick:n[5]||=e=>t.$emit(`toggle-pip`)},[X(Hv,{name:`pip`})],10,dy)),Y(`button`,{type:`button`,class:`control-button fullscreen-control`,"aria-label":w.value?`全画面を終了 (f)`:`全画面 (f)`,disabled:!T.value,"data-tooltip":w.value?`全画面を終了 (f)`:`全画面 (f)`,onClick:Le},[X(Hv,{name:w.value?`exitFullscreen`:`fullscreen`},null,8,[`name`])],8,fy)])])],8,qv)],34))}},[[`__scopeId`,`data-v-e69dafa7`]]),my={class:`external-hls-player`},hy={key:0,class:`external-hls-quality`},gy=[`value`],_y=[`value`],vy=[`href`],yy=Tp({__name:`ExternalHlsPlayer`,props:{url:{type:String,required:!0},selectedQuality:{type:String,default:``},availableQualities:{type:Array,default:()=>[]},qualityLabels:{type:Object,default:()=>({})}},emits:[`update:selectedQuality`],setup(e){return(t,n)=>(K(),q(`div`,my,[n[2]||=Y(`div`,{class:`external-hls-copy`},[Y(`strong`,null,`このストリームは外部プレイヤーで再生します`),Y(`span`,null,`通常形式の動画URLがないため、m3u8を直接開きます。`)],-1),e.availableQualities.length>1?(K(),q(`label`,hy,[n[1]||=Z(` 画質 `,-1),Y(`select`,{value:e.selectedQuality,onChange:n[0]||=e=>t.$emit(`update:selectedQuality`,e.target.value)},[(K(!0),q(G,null,W(e.availableQualities,t=>(K(),q(`option`,{key:t,value:t},z(e.qualityLabels[t]||t),9,_y))),128))],40,gy)])):Q(``,!0),Y(`a`,{href:e.url,target:`_blank`,rel:`noopener noreferrer`,class:`external-hls-link`},`新しいタブで再生`,8,vy)]))}},[[`__scopeId`,`data-v-b1b9861b`]]),by=100,xy=.04,Sy=.5,Cy=1500,wy=.04;function Ty(e){return(Array.isArray(e)?e:e?.sources?.length?e.sources:[e]).map(e=>typeof e==`string`?{url:e}:e).filter(e=>e?.url)}function Ey(e,t){e.querySelectorAll(`:scope > source`).forEach(e=>e.remove()),e.removeAttribute(`src`);for(let n of Ty(t)){let t=document.createElement(`source`);t.src=n.url,n.mimeType&&(t.type=n.mimeType),e.appendChild(t)}e.load()}function Dy({
  video, audio, videoSources, audioSources, initialTime = 0, playbackRate = 1,
  onDrift = () => {}, onPlayError = () => {}, onPlaybackIntent = () => {}, clockOwner = "audio",
}) {
  if (clockOwner === "mp4") return createMp4AudioMasterPlayback({video,audio,videoSources,audioSources,initialTime,playbackRate,onDrift,onPlayError,onPlaybackIntent});
  if (!video || !audio) return null;
  video.__syncPlaybackCleanup?.();
  audio.__syncPlaybackCleanup?.();
  video.pause();
  audio.pause();

  let disposed = false;
  let wantsPlay = false;
  let baseRate = playbackRate;
  let timer = null;
  let generation = 0;
  let userSeeking = false;
  let internalVideoSeek = null;
  let audioSeekTarget = null;
  let lastHardSync = -Infinity;
  let largeDriftSince = null;
  const listeners = [];
  const internalPauses = new Map();
  const heldMedia = new Set();
  const pendingPlay = new Map();
  const initialPositions = new Map(initialTime > 0 ? [[video, initialTime], [audio, initialTime]] : []);
  const mediaElements = [video, audio];

  function listen(media, event, handler) {
    media.addEventListener(event, handler);
    listeners.push(() => media.removeEventListener(event, handler));
  }

  function resetRates() {
    video.playbackRate = baseRate;
    audio.playbackRate = baseRate;
    largeDriftSince = null;
  }

  function hold(media) {
    pendingPlay.delete(media);
    if (media.paused) return;
    // pause events are queued by browsers; a synchronous reentrancy flag is insufficient.
    heldMedia.add(media);
    internalPauses.set(media, (internalPauses.get(media) || 0) + 1);
    media.pause();
  }

  function pause() {
    if (wantsPlay) onPlaybackIntent(false);
    wantsPlay = false;
    generation++;
    clearTimeout(timer);
    timer = null;
    for (const media of mediaElements) hold(media);
    resetRates();
  }

  function fail(error, media, requestGeneration, request) {
    if (disposed || requestGeneration !== generation || pendingPlay.get(media) !== request) return;
    pendingPlay.delete(media);
    // A seek or a coordinated buffer hold can interrupt play without invalidating the source.
    if (error?.name === "AbortError") return;
    pause();
    onPlayError(error, media);
  }

  function start(media) {
    if (disposed || !wantsPlay || !media.paused || media.ended || pendingPlay.has(media)) return;
    heldMedia.delete(media);
    const requestGeneration = generation;
    const request = {};
    pendingPlay.set(media, request);
    try {
      Promise.resolve(media.play()).then(() => {
        if (pendingPlay.get(media) === request) pendingPlay.delete(media);
      }, (error) => fail(error, media, requestGeneration, request));
    } catch (error) {
      fail(error, media, requestGeneration, request);
    }
  }

  function seek(media, time) {
    if (media.readyState < 1 || !Number.isFinite(time)) return false;
    const target = Math.max(0, Number.isFinite(media.duration) ? Math.min(time, media.duration) : time);
    if (Math.abs(media.currentTime - target) <= 0.01) return true;
    try {
      if (media === video) internalVideoSeek = target;
      media.currentTime = target;
      return true;
    } catch {
      if (media === video) internalVideoSeek = null;
      return false;
    }
  }

  function restorePositions() {
    for (const [media, time] of initialPositions) {
      if (seek(media, time)) initialPositions.delete(media);
    }
    if (audioSeekTarget !== null && seek(audio, audioSeekTarget)) audioSeekTarget = null;
  }

  function ready(media) {
    return media.readyState >= 3 && !media.seeking && !media.error;
  }

  function observeUserPause() {
    // pause() changes .paused immediately; its event can arrive after a timeupdate/timer.
    if (wantsPlay && mediaElements.some((media) => media.paused && !media.ended &&
      !heldMedia.has(media) && !pendingPlay.has(media))) {
      pause();
      return true;
    }
    return false;
  }

  function resume() {
    if (disposed || !wantsPlay || observeUserPause()) return;
    restorePositions();
    if (userSeeking || initialPositions.size || audioSeekTarget !== null) return;
    if (!mediaElements.every(ready)) return;
    // Invoke both play methods in the same task, without awaiting the first promise.
    start(video);
    start(audio);
  }

  function schedule() {
    if (timer !== null || disposed || !wantsPlay) return;
    // Timers also run when requestAnimationFrame is suspended (background/PiP).
    timer = setTimeout(() => {
      timer = null;
      sample();
      schedule();
    }, by);
  }

  function play() {
    if (disposed) return;
    if (!wantsPlay) {
      wantsPlay = true;
      onPlaybackIntent(true);
      generation++;
      resetRates();
      if (!initialPositions.size) audioSeekTarget = video.currentTime;
    }
    restorePositions();
    // Keep user activation for both media, even if metadata has not arrived yet.
    start(video);
    start(audio);
    schedule();
  }

  function sample() {
    if (disposed || !wantsPlay || observeUserPause()) return;
    restorePositions();
    if (userSeeking || initialPositions.size || audioSeekTarget !== null || !mediaElements.every(ready)) {
      resetRates();
      // Leave the starved element waiting; hold its peer so neither clock runs ahead.
      if (!ready(video) || userSeeking) hold(audio);
      if (!ready(audio)) hold(video);
      return;
    }
    resume();
    if (video.paused || audio.paused || audio.ended) return;
    const diff = video.currentTime - audio.currentTime;
    if (!Number.isFinite(diff)) return;
    onDrift(diff);
    const now = performance.now();
    if (Math.abs(diff) >= Sy) {
      largeDriftSince ??= now;
      if (now - largeDriftSince >= 300 && now - lastHardSync >= Cy) {
        // Correct the silent video, preserving the audio timeline and pitch.
        seek(video, audio.currentTime);
        lastHardSync = now;
        resetRates();
        return;
      }
    } else {
      largeDriftSince = null;
    }
    const adjustment = Math.abs(diff) <= xy ? 0
      : Math.max(-wy, Math.min(wy, diff * 0.25));
    video.playbackRate = baseRate * (1 - adjustment);
    audio.playbackRate = baseRate;
  }

  listen(video, "play", () => {
    if (!video.paused) {
      heldMedia.delete(video);
      play();
    }
  });
  for (const media of mediaElements) {
    listen(media, "pause", () => {
      const count = internalPauses.get(media) || 0;
      if (count) {
        internalPauses.set(media, count - 1);
        return;
      }
      if (media === audio && audio.ended && !video.ended) return;
      if (media.paused) pause();
    });
    listen(media, "waiting", () => {
      if (!wantsPlay || ready(media)) return;
      resetRates();
      hold(media === video ? audio : video);
    });
    for (const event of ["loadedmetadata", "canplay", "playing", "progress", "seeked"]) {
      listen(media, event, () => {
        if (disposed) return;
        restorePositions();
        resume();
      });
    }
    listen(media, "timeupdate", sample);
    listen(media, "error", pause);
  }
  listen(video, "seeking", () => {
    if (internalVideoSeek !== null && Math.abs(video.currentTime - internalVideoSeek) < 0.05) return;
    internalVideoSeek = null;
    initialPositions.clear();
    userSeeking = true;
    audioSeekTarget = video.currentTime;
    hold(audio);
    resetRates();
    restorePositions();
  });
  listen(video, "seeked", () => {
    internalVideoSeek = null;
    if (userSeeking) {
      audioSeekTarget = video.currentTime;
      userSeeking = false;
    }
    restorePositions();
    resume();
  });
  listen(video, "volumechange", () => {
    audio.volume = video.volume;
    audio.muted = video.muted;
  });
  listen(video, "ended", pause);


  function dispose() {
    if (disposed) return;
    disposed = true;
    listeners.forEach((remove) => remove());
    pause();
    for (const media of mediaElements) {
      if (media.__syncPlaybackCleanup === dispose) delete media.__syncPlaybackCleanup;
    }
  }

  video.__syncPlaybackCleanup = dispose;
  audio.__syncPlaybackCleanup = dispose;
  // Only the video controls autoplay, looping, volume and the visible playback state.
  audio.autoplay = false;
  audio.loop = false;
  audio.volume = video.volume;
  audio.muted = video.muted;
  resetRates();
  onDrift(0);
  Ey(video, videoSources);
  Ey(audio, Ty(audioSources).slice(0, 1));
  return {
    play, pause, dispose,
    get wantsPlay() { return wantsPlay; },
    setPlaybackRate(rate) { baseRate = rate; resetRates(); },
  };
}

/**
 * Split MP4 has one master clock: the audible track.
 * Native buffering never causes an automatic seek of audio or a backward seek of video.
 * Only explicit user seeks change the audio position. Video can catch up forwards,
 * but cannot repeatedly pause/restart the music while its own buffer fills.
 */
function createMp4AudioMasterPlayback({
  video, audio, videoSources, audioSources, initialTime = 0, playbackRate = 1,
  onDrift = () => {}, onPlayError = () => {}, onPlaybackIntent = () => {},
}) {
  if (!video || !audio) return null;
  video.__syncPlaybackCleanup?.();
  audio.__syncPlaybackCleanup?.();
  video.pause();
  audio.pause();

  let disposed = false, wantsPlay = false, timer = null, generation = 0;
  let baseRate = Number(playbackRate) > 0 ? Number(playbackRate) : 1;
  let userSeeking = false, internalVideoSeek = null, audioTarget = null;
  let videoHeld = false, audioHeldForSeek = false;
  let audioClock = 0, audioAdvancedAt = performance.now();
  let lastForwardSync = -Infinity, lagSince = null;
  const pending = new Map(), internalPauses = new Map(), listeners = [];
  const now = () => performance.now();

  function listen(media, type, fn) {
    media.addEventListener(type, fn);
    listeners.push(() => media.removeEventListener(type, fn));
  }
  function setRate(media, rate) {
    if (Math.abs(Number(media.playbackRate) - rate) > 0.004) media.playbackRate = rate;
  }
  function resetVideoRate() { setRate(video, baseRate); lagSince = null; }
  function internalPause(media) {
    pending.delete(media);
    if (media.paused) return;
    internalPauses.set(media, (internalPauses.get(media) || 0) + 1);
    media.pause();
  }
  function pause() {
    const changed = wantsPlay;
    wantsPlay = false;
    generation++;
    clearTimeout(timer); timer = null;
    pending.clear();
    videoHeld = audioHeldForSeek = false;
    internalPause(video);
    internalPause(audio);
    resetVideoRate();
    if (changed) onPlaybackIntent(false);
  }
  function interrupted(error, media) {
    if (disposed || !wantsPlay) return;
    pause();
    onPlayError(error, media);
  }
  function start(media) {
    if (disposed || !wantsPlay || !media.paused || media.ended || pending.has(media)) return;
    const request = {}, epoch = generation;
    pending.set(media, request);
    const fail = error => {
      if (disposed || epoch !== generation || pending.get(media) !== request) return;
      pending.delete(media);
      // A browser interruption needs a fresh play gesture, not an automatic retry loop.
      interrupted(error?.name === "AbortError" ? {name:"NotAllowedError",message:"Playback interrupted"} : error, media);
    };
    try {
      Promise.resolve(media.play()).then(() => {
        if (pending.get(media) === request) pending.delete(media);
      }, fail);
    } catch (error) { fail(error); }
  }
  function holdVideo() {
    if (!wantsPlay || video.ended) return;
    videoHeld = true;
    resetVideoRate();
    internalPause(video);
  }
  function applyAudioTarget() {
    if (audioTarget === null || audio.readyState < 1 || audio.seeking) return;
    const target = Math.max(0, Number.isFinite(audio.duration) ? Math.min(audioTarget, audio.duration) : audioTarget);
    if (Math.abs(audio.currentTime - target) <= 0.02 && !audio.ended) { audioTarget = null; return; }
    try { audio.currentTime = target; audioTarget = null; } catch {}
  }
  function restoreInitialVideo() {
    if (!(initialTime > 0) || video.readyState < 1) return;
    const target = Math.max(0, Number.isFinite(video.duration) ? Math.min(initialTime, video.duration) : initialTime);
    initialTime = 0;
    try { internalVideoSeek = target; video.currentTime = target; } catch { internalVideoSeek = null; }
  }
  function resumeAudioAfterSeek() {
    if (disposed || !wantsPlay || userSeeking || audioTarget !== null || audio.seeking || !audioHeldForSeek || audio.readyState < 2) return;
    audioHeldForSeek = false;
    audioClock = audio.currentTime;
    audioAdvancedAt = now();
    start(audio);
  }
  function schedule() {
    if (disposed || !wantsPlay || timer !== null) return;
    timer = setTimeout(() => { timer = null; sample(); schedule(); }, 150);
  }
  function play() {
    if (disposed) return;
    if (wantsPlay) {
      // Native play events from an internal video resume must not seek/restart audio.
      if (videoHeld && !video.paused) internalPause(video);
      return;
    }
    wantsPlay = true;
    generation++;
    videoHeld = false;
    resetVideoRate();
    setRate(audio, baseRate);
    onPlaybackIntent(true);
    restoreInitialVideo();
    // A fresh gesture can replay an ended track; ordinary resumes preserve audio time.
    if (audio.ended && !video.ended) audioTarget = video.currentTime;
    applyAudioTarget();
    audioClock = audio.currentTime;
    audioAdvancedAt = now();
    if (audioTarget !== null || userSeeking || audio.seeking) {
      audioHeldForSeek = true;
      holdVideo();
      resumeAudioAfterSeek();
    } else {
      audioHeldForSeek = false;
      // Both calls happen in the user gesture task on Safari.
      start(audio);
      if (wantsPlay) start(video);
    }
    schedule();
  }
  function bufferedAt(media, position) {
    try {
      for (let i = 0; i < media.buffered.length; i++) {
        if (media.buffered.start(i) <= position + 0.025 &&
            media.buffered.end(i) >= position + 0.10) return true;
      }
    } catch {}
    return false;
  }
  function sample() {
    if (disposed || !wantsPlay) return;
    if (userSeeking) return;
    restoreInitialVideo();
    applyAudioTarget();
    if (audioTarget !== null || audio.seeking || audioHeldForSeek) {
      holdVideo();
      resumeAudioAfterSeek();
      return;
    }
    if (audio.ended) { pause(); return; }
    // Only native video user pause is a user command. An unexpected audio pause
    // is an interruption and must not silently leave the video playing.
    if (audio.paused && !pending.has(audio)) {
      interrupted({name:"NotAllowedError",message:"Audio playback interrupted"}, audio);
      return;
    }
    if (video.paused && !videoHeld && !video.ended && !pending.has(video)) { pause(); return; }
    const t = now(), a = Number(audio.currentTime), v = Number(video.currentTime);
    if (!Number.isFinite(a) || !Number.isFinite(v)) return;
    if (Math.abs(a - audioClock) > 0.005) { audioClock = a; audioAdvancedAt = t; }
    const diff = v - a;
    onDrift(diff);
    const audioFlowing = !audio.paused && audio.readyState >= 2 && !audio.seeking &&
      t - audioAdvancedAt < 500;
    if (!audioFlowing) {
      // Let native audio buffering recover on its own. Never pause it because
      // the video is waiting, and never let video run far into silence.
      if (diff > 0.30 && t - audioAdvancedAt >= 350) holdVideo();
      return;
    }
    if (videoHeld) {
      // One held video resumes only after audio catches up; no repeated play calls.
      if (diff > 0.18 || video.seeking || video.readyState < 2) return;
      videoHeld = false;
      start(video);
      return;
    }
    if (video.ended || video.seeking || video.paused || video.readyState < 2) return;
    if (diff > 1.0) { holdVideo(); return; }
    if (diff < -0.8) {
      lagSince ??= t;
      if (t - lagSince >= 450 && t - lastForwardSync >= 3000 && bufferedAt(video, a)) {
        // Strictly forward catch-up of the silent video only, in buffered data.
        try { internalVideoSeek = a; video.currentTime = a; lastForwardSync = t; } catch { internalVideoSeek = null; }
        resetVideoRate();
        return;
      }
    } else lagSince = null;
    // Keep audio pitch, rate and position untouched by every automatic drift sample.
    const adjustment = Math.abs(diff) <= 0.12 ? 0 : Math.max(-0.04, Math.min(0.04, -diff * 0.20));
    setRate(video, baseRate * (1 + adjustment));
  }

  listen(video, "play", () => { if (!video.paused) play(); });
  for (const media of [video, audio]) {
    listen(media, "pause", () => {
      const count = internalPauses.get(media) || 0;
      if (count) { internalPauses.set(media, count - 1); return; }
      if (!wantsPlay || !media.paused || media.ended) return;
      if (media === audio && !userSeeking && !audioHeldForSeek) {
        interrupted({name:"NotAllowedError",message:"Audio playback interrupted"}, audio);
      } else if (media === video && !videoHeld) pause();
    });
    listen(media, "error", () => { if (wantsPlay) pause(); });
  }
  listen(video, "loadedmetadata", restoreInitialVideo);
  listen(video, "seeking", () => {
    if (internalVideoSeek !== null && Math.abs(video.currentTime - internalVideoSeek) < 0.15) return;
    internalVideoSeek = null;
    initialTime = 0;
    userSeeking = true;
    audioTarget = null;
    audioHeldForSeek = true;
    internalPause(audio);
    resetVideoRate();
  });
  listen(video, "seeked", () => {
    if (internalVideoSeek !== null) {
      const internal = Math.abs(video.currentTime - internalVideoSeek) < 0.15;
      internalVideoSeek = null;
      if (internal && !userSeeking) return;
    }
    if (!userSeeking) return;
    userSeeking = false;
    audioTarget = video.currentTime;
    applyAudioTarget();
    if (wantsPlay) { holdVideo(); resumeAudioAfterSeek(); }
    else audioHeldForSeek = false;
  });
  for (const type of ["loadedmetadata", "seeked", "canplay"]) {
    listen(audio, type, () => { applyAudioTarget(); resumeAudioAfterSeek(); });
  }
  listen(video, "volumechange", () => { audio.volume = video.volume; audio.muted = video.muted; });
  // The audio track, not a prematurely ended silent video, completes a song.
  listen(audio, "ended", () => { if (audio.ended) pause(); });

  function dispose() {
    if (disposed) return;
    disposed = true;
    listeners.forEach(remove => remove());
    pause();
    for (const media of [video, audio]) if (media.__syncPlaybackCleanup === dispose) delete media.__syncPlaybackCleanup;
  }
  video.__syncPlaybackCleanup = audio.__syncPlaybackCleanup = dispose;
  audio.autoplay = false; audio.loop = false;
  audio.volume = video.volume; audio.muted = video.muted;
  setRate(audio, baseRate); setRate(video, baseRate);
  if (initialTime > 0) audioTarget = initialTime;
  Ey(video, videoSources);
  Ey(audio, Ty(audioSources).slice(0, 1));
  return { play, pause, dispose, get wantsPlay() { return wantsPlay; },
    setPlaybackRate(rate) { if (Number.isFinite(rate) && rate > 0) { baseRate = rate; setRate(audio, rate); resetVideoRate(); } } };
}
var Oy=3e3,ky=4,Ay=5,jy=`yt_user_gesture_v1`;function My(e){try{if(!e?.buffered)return 0;let t=e.currentTime||0,n=e.buffered;for(let e=n.length-1;e>=0;--e){n.start(e);let r=n.end(e);if(r>t)return r-t}return 0}catch{return 0}}function Ny({videoRef:e,audioRef:t,getSynchronizedPlayback:n=()=>null,settingsVisible:r,showUnmutePrompt:i,autoplayEnabled:a,repeatEnabled:o,isCurrentlyUsingM3u8:s,startM3u8LoadTimeout:c,clearM3u8LoadTimeout:l}){let u=null,d=!1,f=[],p=null,m=[],h=null;function g(){let r=n();if(r)r.play();else for(let n of[e.value,t.value])try{n?.play()?.catch(()=>{})}catch{}}function _(){try{r.value=!0,clearTimeout(h),h=setTimeout(()=>{r.value=!1},3e3)}catch{}}function v(){let n=My(e.value),r=t.value?My(t.value):n;d&&n>=ky&&r>=ky&&(d=!1,g(),b())}function y(){if(!n()&&!f.length){f=[e.value,t.value].filter(Boolean);try{e.value&&(e.value.addEventListener(`waiting`,x),e.value.addEventListener(`progress`,S),e.value.addEventListener(`playing`,C)),t.value&&(t.value.addEventListener(`waiting`,x),t.value.addEventListener(`progress`,S),t.value.addEventListener(`playing`,C))}catch{}}}function b(){for(let e of f)e.removeEventListener(`waiting`,x),e.removeEventListener(`progress`,S),e.removeEventListener(`playing`,C);f=[],d=!1}function x(){d=!0,y(),s()&&c()}function S(){d&&v()}function C(){d=!1,l(),b()}function w(){try{localStorage.setItem(jy,`1`)}catch{}i.value=!1;try{e.value&&(e.value.muted=!1),t.value&&(t.value.muted=!1)}catch{}g()}function T(){try{u&&=(clearTimeout(u),null)}catch{}a.value&&(u=setTimeout(()=>{g(),u=null},Oy))}function E(){try{u&&=(clearTimeout(u),null)}catch{}}function D(){if(!n())try{if(!e.value||!o.value)return;(e.value.currentTime||0)<=.12&&e.value.paused&&O()}catch{}}function O(){try{k()}catch{}p=setTimeout(()=>{try{A()}catch{}},Ay*1e3)}function k(){try{p&&=(clearTimeout(p),null)}catch{}ee()}function A(){let n=My(e.value),r=t.value?My(t.value):n;n>=Ay&&r>=Ay?(g(),k()):j()}function j(){if(!m.length){m=[e.value,t.value].filter(Boolean);try{e.value&&(e.value.addEventListener(`progress`,M),e.value.addEventListener(`playing`,M)),t.value&&(t.value.addEventListener(`progress`,M),t.value.addEventListener(`playing`,M))}catch{}}}function ee(){for(let e of m)e.removeEventListener(`progress`,M),e.removeEventListener(`playing`,M);m=[]}function M(){try{let n=My(e.value),r=t.value?My(t.value):n;n>=Ay&&r>=Ay&&(g(),k())}catch{}}function N(){E(),k(),b()}return{attachBufferListeners:y,cancelAutoplay:E,detachBufferListeners:b,detachLoopBufferListeners:ee,reset:N,dispose(){N(),clearTimeout(h),window.removeEventListener(`click`,w),window.removeEventListener(`touchstart`,w)},handleUnmuteClick:w,onFirstUserGesture:w,onTimeUpdateLoopHandler:D,scheduleAutoplay:T,showSettingsBox:_}}function Py(e){if(!e)return[];try{let t=new URL(e,globalThis.document?.baseURI);return[`https:`,`http:`,`data:`,`blob:`].includes(t.protocol)?[{src:t.href}]:[]}catch{return[]}}function Fy(e){let t=null,n=globalThis.navigator?.mediaSession;function r(){t&&n?.metadata===t&&(n.metadata=null),t=null}function i(){if(!n||typeof globalThis.MediaMetadata!=`function`)return;let{videoId:i,title:a,artist:o,thumbnailUrl:s}=e();if(!i)r();else try{let e=new MediaMetadata({title:a||``,artist:o||``,artwork:Py(s)});n.metadata=e,t=e}catch{r()}}return U(e,i,{immediate:!0,deep:!0}),we(r),{updateMetadata:i}}var Iy=5e3;function Ly(e){let t=e?.processing,n=Array.isArray(t?.ids)?t.ids.filter(e=>typeof e==`string`&&e):[],r=Number(t?.count);return{status:e?.status===`ok`?`ok`:`unknown`,generatedAt:typeof e?.generatedAt==`string`?e.generatedAt:``,processing:{count:Number.isFinite(r)&&r>=0?Math.max(Math.floor(r),n.length):n.length,ids:n,longest:t?.longest&&typeof t.longest==`object`?t.longest:null}}}function Ry(e,t,n=0){let{count:r,ids:i,longest:a}=Ly(e).processing,o=i.indexOf(t);if(r===0)return Iy;let s=Number(a?.durationMs),c=(i.length===0||!a?.videoid||a.videoid===i[0])&&Number.isFinite(s)?Math.max(0,s)+Math.max(0,n):0,l=Math.max(0,Iy-c);return o>=0?l+o*Iy:l+r*Iy}var zy=6e4;function By(e){let t=V(null),n=V(!1),r=V(0),i=V(Date.now()),a=null,o=null,s=!1,c=$(()=>{if(!t.value&&!n.value)return`サーバー状況を確認しています…`;if(n.value&&!t.value)return`サーバー状況を取得できませんでした`;let e=t.value?.processing?.count||0;return e===0?`サーバーは空いています`:`サーバーで${e}件を処理中です`}),l=$(()=>{let n=(t.value?.processing?.ids||[]).indexOf(e());return n<0?``:`この動画を処理中です（${n+1}番目）`}),u=$(()=>{if(!t.value)return``;let n=Math.max(0,i.value-r.value),a=Ry(t.value,e(),n);return a<=0?`まもなく完了予定`:`約${Math.max(1,Math.ceil(a/1e3))}秒`});async function d(){try{let e=await Sp({retries:0,timeout:1e4});if(s)return;t.value=Ly(e),r.value=Date.now(),i.value=r.value,n.value=!1}catch{s||(n.value=!0)}}return xr(()=>{d(),a=window.setInterval(d,zy),o=window.setInterval(()=>{i.value=Date.now()},1e3)}),wr(()=>{s=!0,a!==null&&window.clearInterval(a),o!==null&&window.clearInterval(o),a=null,o=null}),{estimatedWaitText:u,statusClock:i,streamStatusDetail:l,streamStatusTitle:c}}function Vy(){try{let e=globalThis.MediaSource;return!!(e&&typeof e.isTypeSupported==`function`&&e.isTypeSupported(`video/mp4; codecs="avc1.42E01E,mp4a.40.2"`))}catch{return!1}}function Hy(e){try{if(e.isM3u8)return`application/x-mpegURL`;if(e._probeByUrl)return null;if(e.mimeType)return e.mimeType;let t=(e.container||e.ext||``).toLowerCase();if(!t)return null;let n=`${e.hasVideo===!1?`audio`:`video`}/${t}`;t===`mp3`&&(n=`audio/mpeg`),t===`m4a`&&(n=`audio/mp4`),t===`aac`&&(n=`audio/aac`);let r=e.codecs;if(!r){let t=[];e.vcodec&&e.vcodec!==`none`&&t.push(e.vcodec),e.acodec&&e.acodec!==`none`&&t.push(e.acodec),t.length>0&&(r=t.join(`, `))}return r?`${n}; codecs="${r}"`:n}catch{return null}}function Uy(e,{allowM3u8:t=!1}={}){try{if(e.isM3u8){let e=document.createElement(`video`);return e.canPlayType(`application/vnd.apple.mpegurl`)||e.canPlayType(`application/x-mpegURL`)||(t?`probably`:``)||(Vy()?`probably`:``)}let n=Hy(e);if(!n)return`unknown`;if(window.MediaSource&&typeof window.MediaSource.isTypeSupported==`function`&&window.MediaSource.isTypeSupported(n))return`probably`;let r=document.createElement(e.hasVideo===!1?`audio`:`video`).canPlayType(n);return r===`maybe`&&/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&n.includes(`av01`)?``:r}catch{return``}}function Wy(e){try{if(!e||typeof e!=`string`)return``;let t=e.trim();if(t===`audio only`)return`audio`;let n=t.match(/(\d+)\s*[xX]\s*(\d+)/);return n?`${n[2]}p`:(/^\d+p$/.test(t),t)}catch{return``}}function Gy(e){try{let t=e=>{let t=e.replace(/_\d+$/,``).match(/^(\d+)p$/);return t?parseInt(t[1],10):-1};return e.slice().sort((e,n)=>{let r=t(e),i=t(n);return r===i?e.includes(`_2`)&&!n.includes(`_2`)?1:n.includes(`_2`)&&!e.includes(`_2`)?-1:e.localeCompare(n):i-r})}catch{return e||[]}}function Ky(e,t){try{if(!Array.isArray(e)||e.length===0)return null;let n=139;t>=720&&(n=140),t>=1080&&(n=141);let r=e.filter(e=>Number(e.itag)>=n),i=r.length>0?r:e,a={m4a:0,webm:1,mp3:2},o=i.map(e=>({fmt:e,itag:Number(e.itag)||0,extRank:a[e.ext?.toLowerCase()]??3,supportScore:e._supportLevel===`probably`?2:+(e._supportLevel===`maybe`)}));return o.sort((e,t)=>e.supportScore===t.supportScore?t.itag-e.itag||e.extRank-t.extRank:t.supportScore-e.supportScore),o[0]?.fmt||null}catch{return null}}function qy(e,t=[`mp4`,`webm`]){try{if(!Array.isArray(e)||e.length===0)return[];let n=e.map(e=>{let n=(e.ext||``).toLowerCase(),r=t.indexOf(n);return{fmt:e,rank:r===-1?t.length:r,itag:Number(e.itag)||0,supportScore:e._supportLevel===`probably`?2:+(e._supportLevel===`maybe`)}});return n.sort((e,t)=>e.supportScore===t.supportScore?e.rank===t.rank?t.itag-e.itag:e.rank-t.rank:t.supportScore-e.supportScore),n.map(e=>e.fmt)}catch{return[]}}function Jy(e,t={}){try{if(!Array.isArray(e))return null;let n=e.filter(e=>e?.url).map(e=>({...e,_supportLevel:Uy(e,t)})),r=n.filter(e=>e?.url&&e.hasVideo&&e.hasAudio).map(e=>({url:e.url,mimeType:e._supportLevel?Hy(e):null,isM3u8:!!e.isM3u8}));e=n.filter(e=>e._supportLevel),e.length===0?e=n.map(e=>({...e,_probeByUrl:!0})):e.some(e=>e.hasVideo)||e.push(...n.filter(e=>e.hasVideo&&!e._supportLevel).map(e=>({...e,_probeByUrl:!0})));let i={};for(let t of e)try{if(!t||!t.url)continue;let e=Wy(t.resolution);if(!e)continue;i[e]||(i[e]=[]),i[e].push(t)}catch{continue}let a=e.filter(e=>!e.hasVideo&&e.hasAudio),o={},s={},c=!1;for(let[e,t]of Object.entries(i))try{let n=qy(t.filter(e=>e.hasVideo&&e.hasAudio),[`mp4`,`webm`]);if(n.length>0){let t=n.map(e=>(e.isM3u8&&(c=!0),{url:e.url,mimeType:Hy(e),isM3u8:!!e.isM3u8}));o[e]={url:t[0].url,mimeType:t[0].mimeType,isM3u8:t[0].isM3u8,sources:t},s[e]=e===`audio`?`Audio`:e}let r=t.filter(e=>e.hasVideo&&!e.hasAudio);if(n.length>0&&r.length===0)continue;let i=n.length>0?`${e}_2`:e,l=t.filter(e=>!e.hasVideo&&e.hasAudio);l.length===0&&(l=a);let u=parseInt(e.replace(`p`,``))||0,d=qy(r,[`mp4`,`webm`]),f=d[0]||null,p=Ky(l,u);if(f||p){if(f&&!p){let t=!!f.isM3u8;t&&(c=!0),o[i]={url:f.url,mimeType:Hy(f),isM3u8:t,sources:d.map(e=>({url:e.url,mimeType:Hy(e),isM3u8:!!e.isM3u8}))},s[i]=i===e?e:`${e} (映像・音声別)`;continue}let t={};f&&(f.isM3u8&&(c=!0),t.video={url:f.url,mimeType:Hy(f),sources:d.map(e=>({url:e.url,mimeType:Hy(e),isM3u8:!!e.isM3u8}))}),p&&(p.isM3u8&&(c=!0),t.audio={url:p.url,mimeType:Hy(p)}),o[i]=t,s[i]=e===`audio`?`Audio`:i===e?e:`${e} (映像・音声別)`}}catch{continue}let l=Gy(Object.keys(o)),u=l.filter(e=>o[e]?.url);return{sources:o,availableQualities:l,qualityLabels:s,defaultQuality:u[0]?u[0]:l.includes(`1080p`)?`1080p`:l[0]||``,hasM3u8:c,muxedFallbackSources:r}}catch{}return{sources:{},availableQualities:[],qualityLabels:{},defaultQuality:``,hasM3u8:!1,muxedFallbackSources:[]}}function Yy(e,t={}){try{if(Array.isArray(e?.formats),!e||typeof e!=`object`)return{sources:{},availableQualities:[],qualityLabels:{},defaultQuality:``,hasM3u8:!1};if(Array.isArray(e.formats))return Jy(e.formats,t);let n={},r=[],i={},a=[];try{Array.isArray(e.videourl)?e.videourl.forEach(e=>{try{let t=Object.keys(e)[0];if(/^\d{3,4}p$/.test(t)){r.push(t);let i=e[t];n[t]={video:i.video?{url:i.video.url,mimeType:i.video.mimeType}:null,audio:i.audio?{url:i.audio.url,mimeType:i.audio.mimeType}:null}}}catch{}}):typeof e.videourl==`object`&&e.videourl!==null&&Object.keys(e.videourl).forEach(t=>{try{if(/^\d{3,4}p$/.test(t)){r.push(t);let i=e.videourl[t];n[t]={video:i.video?{url:i.video.url,mimeType:i.video.mimeType}:null,audio:i.audio?{url:i.audio.url,mimeType:i.audio.mimeType}:null}}}catch{}})}catch{}try{Array.isArray(e.m3u8)?e.m3u8.forEach(e=>{try{let t=Object.keys(e)[0];if(/^\d{3,4}p$/.test(t)){let n=e[t]?.url;typeof n==`object`&&n?.url&&(n=n.url),n&&(a.push(t),i[t]={url:n,mimeType:`application/x-mpegURL`})}}catch{}}):typeof e.m3u8==`object`&&e.m3u8!==null&&Object.keys(e.m3u8).forEach(t=>{try{if(/^\d{3,4}p$/.test(t)){let n=e.m3u8[t]?.url;typeof n==`object`&&n?.url&&(n=n.url),n&&(a.push(t),i[t]={url:n,mimeType:`application/x-mpegURL`})}}catch{}})}catch{}let o=a.length>0,s=new Set([...r||[],...a||[]]),c=Gy(Array.from(s)),l={},u={};c.forEach(e=>{try{if(i[e]&&(l[e]={url:i[e].url,mimeType:i[e].mimeType,isM3u8:!0},u[e]=`[${e}]`),n[e]){if(i[e]){let t=`${e}_2`;l[t]=n[e],u[t]=`[${e}2]`}else l[e]=n[e],u[e]=e}}catch{}});let d=Object.keys(l),f=Gy(d.filter(e=>l[e]?.url).map(e=>e.replace(/_2$/,``))),p=``;if(f[0]){let e=f[0];p=l[e]?e:l[`${e}_2`]?`${e}_2`:e}else if(l[`1080p`]||l[`1080p_2`])p=l[`1080p`]?`1080p`:`1080p_2`;else{let e=Gy(d.map(e=>e.replace(/_2$/,``)))[0]||``;e&&(p=l[e]?e:l[`${e}_2`]?`${e}_2`:e)}return{sources:l,availableQualities:Object.keys(l).sort((e,t)=>{let n=parseInt(e.replace(/_2$/,``)),r=parseInt(t.replace(/_2$/,``));return r===n?e.includes(`_2`)?1:-1:r-n}),qualityLabels:u,defaultQuality:p,hasM3u8:o}}catch{}return{sources:{},availableQualities:[],qualityLabels:{},defaultQuality:``,hasM3u8:!1}}function Xy(e,t=5){let n=Array.isArray(e)?e:[],r=n.filter(e=>e?.automatic!==!0),i=n.filter(e=>e?.automatic===!0).slice(0,Math.max(0,Number(t)||0));return[...r,...i]}async function Zy(e){return(await Promise.all((Array.isArray(e)?e:[]).map(async e=>{try{let t=await fetch(_f(e.src),{headers:{Accept:`text/vtt,text/plain;q=0.9`},credentials:`omit`});if(!t.ok)return null;let n=await t.text();if(!n.trim())return null;let r=URL.createObjectURL(new Blob([n],{type:`text/vtt`}));return{...e,src:r,objectUrl:r}}catch{return null}}))).filter(Boolean)}function Qy(e){for(let t of Array.isArray(e)?e:[])if(t?.objectUrl)try{URL.revokeObjectURL(t.objectUrl)}catch{}}function $y(e,t){let n=()=>{let n=t();for(let t of Array.from(e.textTracks||[])){if(t.kind!==`subtitles`&&t.kind!==`captions`)continue;let e=t===n?`showing`:`disabled`;t.mode!==e&&(t.mode=e)}},r=[`loadedmetadata`,`loadeddata`,`canplay`,`play`];for(let t of r)e.addEventListener(t,n);return e.addEventListener(`load`,n,!0),e.textTracks?.addEventListener(`addtrack`,n),e.textTracks?.addEventListener(`change`,n),n(),{sync:n,dispose(){for(let t of r)e.removeEventListener(t,n);e.removeEventListener(`load`,n,!0),e.textTracks?.removeEventListener(`addtrack`,n),e.textTracks?.removeEventListener(`change`,n)}}}var eb=3e4,tb=0,nb=null;function rb(e,t=Date.now()){let n=Number(t);if(!Number.isFinite(n))return eb;let r=Math.max(0,tb-n);return r>0&&e!==nb?r:(nb=e,tb=n+eb,0)}function ib(e,t){return new Promise(n=>{let r=()=>{clearTimeout(i),t.removeEventListener(`abort`,r),n()},i=setTimeout(r,e);t.addEventListener(`abort`,r,{once:!0}),t.aborted&&r()})}function ab({fetchStream:e,onState:t=()=>{},onStart:n=()=>{},onResponse:r=()=>{},onError:i=()=>{},claimSlot:a=rb,wait:o=ib}){let s=null,c=!1;function l(){let e=s;s=null,e?.controller.abort(),t({phase:`idle`,waitUntil:0})}function u(u,d=!1){if(c)return Promise.resolve();if(s?.id===u)return s.promise;if(l(),!u)return Promise.resolve();let f=new AbortController,p={id:u,controller:f,isCurrent:()=>!c&&s===p};return s=p,p.promise=m(),p.promise;async function m(){try{for(n();p.isCurrent();){let e=a(u);if(e===0)break;t({phase:`cooldown`,waitUntil:Date.now()+e}),await o(e,f.signal)}if(!p.isCurrent())return;t({phase:`requesting`,waitUntil:0});let i=await e(u,{forceRefresh:d,origin:`siatube`,retries:1,timeout:3e4,signal:f.signal});if(!p.isCurrent())return;t({phase:`preparing`,waitUntil:0}),await r(i,p),p.isCurrent()&&t({phase:`ready`,waitUntil:0})}catch(e){if(!p.isCurrent())return;i(e),t({phase:`error`,waitUntil:0})}finally{s===p&&(s=null)}}}return{load:u,cancel:l,dispose(){c=!0,l()}}}function ob(e=typeof navigator<`u`?navigator:null){if(!e)return!1;let t=e.userAgent||``,n=e.platform||``,r=/iPhone|iPad|iPod/i.test(t)||n===`MacIntel`&&typeof e.maxTouchPoints==`number`&&e.maxTouchPoints>1,i=/Macintosh|Mac OS X/i.test(t)||n===`MacIntel`;return r||i}function sb(e){if(!e)return!1;if(e.isM3u8)return!0;let t=(e.mimeType||``).toLowerCase(),n=(e.url||``).toLowerCase();return t.includes(`application/x-mpegurl`)||t.includes(`application/vnd.apple.mpegurl`)||n.includes(`.m3u8`)}function cb(e,t=[]){let n=e?.currentSrc||e?.src||``;return sb(n?t.find(e=>e?.url===n)||{url:n}:t.find(e=>e?.url))}function lb({attempted:e,disabled:t,active:n}){return!!(e&&!t&&n)}function ub(e,{useM3u8:t=!0}={}){if(!Array.isArray(e))return[];let n=e.filter(sb);return t&&n.length>0?n:t?e:e.filter(e=>!sb(e))}function db(e){return sb(e)?`application/vnd.apple.mpegurl`:e?.mimeType||void 0}function fb(e){return e?[e,...Array.isArray(e.sources)?e.sources:[],e.video,...Array.isArray(e.video?.sources)?e.video.sources:[],e.audio].filter(e=>e?.url):[]}function pb(e){return fb(e).find(sb)?.url||``}function mb(e,t=[]){return(e&&typeof e==`object`?Object.values(e):[]).some(e=>xb(e,{useM3u8:!1}))?!0:t.some(e=>e?.url&&!sb(e))}function hb(e,t,n,r=[]){if(mb(e,r))return``;let i=pb(e?.[n]);if(i)return i;for(let n of Array.isArray(t)?t:[]){let t=pb(e?.[n]);if(t)return t}return``}function gb(e){try{if(!Array.isArray(e)||e.length<=1)return e||[];let t=e=>{let t=e&&e.mimeType?String(e.mimeType).toLowerCase():``,n=e&&e.url?String(e.url).toLowerCase():``;return!!(t.includes(`video/mp4`)||t.includes(`avc1`)||t.includes(`h264`)||n.endsWith(`.mp4`)||n.includes(`codecs=avc1`)||n.includes(`codecs%3davc1`))};return e.slice().sort((e,n)=>{let r=+!!t(e);return+!!t(n)-r})}catch{return e||[]}}function _b(e,{useM3u8:t=!0}={}){try{if(!e)return[];let n=Array.isArray(e.sources)?e.sources:e.url?[{url:e.url,mimeType:e.mimeType,isM3u8:!!e.isM3u8}]:[];return n.length===0?[]:t?n:gb(n.filter(e=>!sb(e)))}catch{return[]}}function vb(e,{isApple:t=!1,fallbackActive:n=!1,sourceIndex:r=0,useM3u8:i=!0}={}){try{let a=_b(e,{useM3u8:i});return a.length===0?[]:t&&n?[a[Math.min(Math.max(0,r),a.length-1)]]:a}catch{return[]}}function yb(e){try{let t=e?.video?.sources;return Array.isArray(t)&&t.length>0?gb(t):e?.video?.url?gb([{url:e.video.url,mimeType:e.video.mimeType}]):[]}catch{return[]}}function bb(e,{isApple:t=!1,fallbackActive:n=!1,sourceIndex:r=0}={}){try{let i=yb(e);return i.length===0?[]:t&&n?[i[Math.min(Math.max(0,r),i.length-1)]]:i}catch{return[]}}function xb(e,{useM3u8:t=!0}={}){if(!e)return!1;let n=vb(e,{isApple:!1,fallbackActive:!1,useM3u8:t});if(n.length>0&&n.some(e=>e?.url&&(t||!sb(e))))return!0;let r=bb(e,{isApple:!1,fallbackActive:!1}).filter(e=>e?.url&&(t||!sb(e))),i=!(!e.audio?.url||!t&&sb(e.audio));return!!(r.length>0&&i||e.audio?.url&&!e.video&&!e.url&&(t||!sb(e.audio)))}function Sb(e,t,n=``,{useM3u8:r=!0}={}){if(!e||!Array.isArray(t)||t.length===0)return``;let i=t.filter(t=>{let n=e[t];return xb(n,{useM3u8:r})});if(i.length===0)return``;if(n&&n!==`auto`){if(i.includes(n))return n;let e=`${n}_2`;if(i.includes(e))return e}let a=e=>{let t=String(e||``).match(/^(\d+)p/);return t?parseInt(t[1],10):0};return i.slice().sort((t,n)=>{let r=+!!e[t]?.url,i=+!!e[n]?.url;if(r!==i)return i-r;let o=a(t),s=a(n);return o===s?t.localeCompare(n):s-o})[0]||i[0]||``}var Cb={class:`error-title`},wb={class:`error-message`},Tb={key:0,class:`premiere-scheduled-at`},Eb={key:1,class:`video-container`},Db=[`crossorigin`,`preload`,`autoplay`,`loop`],Ob=[`src`,`type`],kb={key:0,class:`audio-only`},Ab=[`autoplay`],jb=[`src`,`type`],Mb=[`autoplay`,`crossorigin`],Nb=[`src`,`type`],Pb=[`src`,`type`],Fb=[`value`],Ib=[`value`],Lb=[`disabled`],Rb=[`value`],zb=[`checked`],Bb=[`disabled`],Vb={class:`stream-status-panel`},Hb={class:`stream-status-title`},Ub={key:0,class:`stream-status-detail`},Wb={key:1,class:`stream-status-detail`},Gb={key:2,class:`stream-status-detail`},Kb={key:3,class:`stream-status-wait`},qb=8e3,Jb=15e3,Yb=`yt_user_gesture_v1`,Xb=Tp({__name:`StreamType2`,props:{videoId:{type:String,required:!0},videoTitle:{type:String,default:``},videoArtist:{type:String,default:``},videoThumbnail:{type:String,default:``},sequencePlayback:{type:Boolean,default:false},shortsPrefetch:{type:Function,default:null}},emits:[`video-element`,`ended`,`play-autoplay-candidate`,`autoplay-no-suitable-video`],setup(e,{emit:t}){let n=e,{updateMetadata:r}=Fy(()=>({videoId:n.videoId,title:n.videoTitle,artist:n.videoArtist,thumbnailUrl:n.videoThumbnail})),i=t;function a(){Ft(n.videoId,!0)}let o=V(``),s=V(``),c=V(0),l=$(()=>s.value===`premiere_scheduled`),u=$(()=>l.value&&c.value>0&&ce.value<c.value),d=$(()=>{if(!l.value||c.value<=0)return``;try{return new Intl.DateTimeFormat(`ja-JP`,{year:`numeric`,month:`long`,day:`numeric`,hour:`2-digit`,minute:`2-digit`,timeZoneName:`short`}).format(new Date(c.value))}catch{return``}}),f=V({}),p=V(``),m=V([]),h=V({}),g=V([]),_=V(``),v=null,y=V(1),b=[.25,.5,.75,1,1.25,1.5,1.75,2,3,4],x=V(`0`),S=V(null),{enabled:C,setEnabled:w}=Y_(),T=V(null),E=V(!1),D=$(()=>{let e=S.value;return e?!!(document.pictureInPictureEnabled&&typeof e.requestPictureInPicture==`function`||typeof e.webkitSetPresentationMode==`function`):!1}),O=V(0),k=V(0),A=V(!1),j=V(0),ee=0,M=V(!1),N=V(!1),P=null,F=null,te=null,ne=V(!1),I=V(n.sequencePlayback||Qu()),re=V({phase:`idle`,waitUntil:0}),ie=$(()=>[`cooldown`,`requesting`,`preparing`].includes(re.value.phase)),ae=V(!1),oe=V(!1),L=V(!1),{estimatedWaitText:se,statusClock:ce,streamStatusDetail:le,streamStatusTitle:ue}=By(()=>n.videoId),de=$(()=>({cooldown:`次のストリームURL取得まで待機しています…`,requesting:`ストリームURLを取得しています…`,preparing:`取得したストリームを準備しています…`})[re.value.phase]||``),fe=$(()=>Math.max(0,Math.ceil((re.value.waitUntil-ce.value)/1e3))),pe=V([]),me=$(()=>hb(f.value,m.value,p.value,pe.value)),he=0,ge=!1,_e=!1,ve=!1,ye=new Set,be=``,Se=V(!1),Ce=null,we=null,B=V(!1),Te=V(!0),Ee=V(null),De=V(null),Oe=!1,ke=0,Ae=null;function je(){Ae!==null&&(window.clearTimeout(Ae),Ae=null)}function Me(){Ce!==null&&(window.clearTimeout(Ce),Ce=null),Se.value=!1}function Ne(e=4e3){Me(),Se.value=!0,Ce=window.setTimeout(Me,e)}function Pe(){F!==null&&(window.clearTimeout(F),F=null),te=null}function Fe(e=S.value||T.value){if(!e)return!1;let t=e.duration;return t===1/0||Number.isFinite(t)&&t>0}function Ie(e){return e===S.value||!S.value&&e===T.value}function Le(){te&&(F!==null&&window.clearTimeout(F),F=window.setTimeout(ze,Jb))}function Re(e,t,n){Pe(),n&&!me.value&&(te={sequence:e,id:t,quality:n},Le())}function ze(e=!1){F!==null&&window.clearTimeout(F),F=null;let t=te||(e&&p.value?{sequence:ke,id:n.videoId,quality:p.value}:null);if(!t||!e&&(L.value||!S.value?.error&&!T.value?.error&&Fe())){Pe();return}let r=S.value||T.value;if(!e&&r?.paused&&r.networkState<2||t.sequence!==ke||t.id!==n.videoId||p.value!==t.quality||$e()){Pe();return}if(Xe()&&ot())return;ye.add(t.quality);let i=Sb(f.value,m.value.filter(e=>!ye.has(e)),``,{useM3u8:Ze()});if(i)Pe(),A.value=!1,j.value=0,k.value+=1,ve=!0,p.value=i;else{if(Pe(),dt())return;Me(),e&&(we?.dispose(),we=null,Ee.value=null,vt(),o.value=`動画を再生できませんでした。再取得してもう一度お試しください。`)}}let Be={fn:async()=>{try{i(`ended`)}catch{}try{_v(n.videoId)}catch{}if(I.value)try{let e=He();if(!e)return;i(`play-autoplay-candidate`,{id:e})}catch{}}},Ve=async()=>{await Be.fn()};function He(){return vv(n.videoId,{onNoSuitableVideo:()=>i(`autoplay-no-suitable-video`)})}function Ue(e){if(n.sequencePlayback)return;let t=e?.detail?.enabled,next=typeof t==`boolean`?t:Qu();next&&ne.value&&(ne.value=!1),I.value=next,At(),I.value?St():_t()}function We(){let e=S.value;E.value=!(!e||document.pictureInPictureElement!==e&&e.webkitPresentationMode!==`picture-in-picture`)}function Ge(e){e&&(e.addEventListener(`enterpictureinpicture`,We),e.addEventListener(`leavepictureinpicture`,We),e.addEventListener(`webkitpresentationmodechanged`,We))}function Ke(e){e&&(e.removeEventListener(`enterpictureinpicture`,We),e.removeEventListener(`leavepictureinpicture`,We),e.removeEventListener(`webkitpresentationmodechanged`,We))}async function qe(){let e=S.value;if(e&&D.value)try{if(document.pictureInPictureEnabled&&typeof e.requestPictureInPicture==`function`)document.pictureInPictureElement===e?await document.exitPictureInPicture():(document.pictureInPictureElement&&await document.exitPictureInPicture(),await e.requestPictureInPicture());else if(typeof e.webkitSetPresentationMode==`function`){let t=e.webkitPresentationMode===`picture-in-picture`?`inline`:`picture-in-picture`;e.webkitSetPresentationMode(t)}We()}catch(e){console.warn(`Picture-in-Picture failed:`,e)}}let Je=V(!1),Ye=V(!1);xr(()=>{try{let e=document.createElement(`video`),t=e.canPlayType&&e.canPlayType(`application/vnd.apple.mpegurl`),n=e.canPlayType&&e.canPlayType(`application/x-mpegURL`);Je.value=!!(t||n)}catch{Je.value=!1}if(S.value){try{S.value.addEventListener(`ended`,Ve),Oe=!0}catch{}At()}window.addEventListener(Uu,Ue);try{S.value&&S.value.addEventListener(`timeupdate`,xt)}catch{}}),wr(()=>{++ke,v?.dispose(),Pt.dispose(),Pe(),Qe(),je(),Me(),we?.dispose(),we=null,Ee.value=null,Qy(g.value),yt();try{Ke(S.value)}catch{}try{window.removeEventListener(Uu,Ue)}catch{}try{S.value&&S.value.removeEventListener(`timeupdate`,xt)}catch{}});function Xe(){return ob()}function Ze(){try{return M.value||!Ye.value?!1:Je.value===!0}catch{return!1}}function Qe(){P!==null&&(window.clearTimeout(P),P=null)}function $e(){if(M.value)return!1;let e=p.value,t=f.value[e];if(!t)return!1;let n=t.url||Array.isArray(t.sources)?it(t):ht(t);return cb(S.value,n)}function et(){if(!Ze())return!1;let e=f.value[p.value];return e?(e.url||Array.isArray(e.sources)?it(e):ht(e)).some(sb):!1}function tt(){P===null&&lb({attempted:N.value,disabled:M.value,active:$e()})&&(P=window.setTimeout(()=>{nt()},qb))}async function nt(){if(P=null,!N.value||L.value||ut()||M.value)return;console.warn(`m3u8 playback did not start within 8s. Falling back to non-m3u8 sources.`),M.value=!0;let e=Sb(f.value,m.value,p.value,{useM3u8:!1});A.value=!1,j.value=0,ae.value=!1,oe.value=!1,e&&e!==p.value?p.value=e:k.value+=1}function rt(e){try{let t=it(e);return Array.isArray(t)&&t.length>0}catch{return!1}}function it(e){let t=Ze();return ub(vb(e,{isApple:Xe(),fallbackActive:A.value,sourceIndex:j.value,useM3u8:t}),{useM3u8:t})}function at(){let e=p.value,t=f.value[e];return t?rt(t)?vb(t,{isApple:!1,fallbackActive:!1,useM3u8:Ze()}):t.video?bb(t,{isApple:!1,fallbackActive:!1}):[]:[]}function ot(){if(!Xe())return!1;let e=at();if(!e||e.length<=1)return!1;let t=Date.now();return t-ee<150||(ee=t,A.value?j.value+=1:(A.value=!0,j.value=+(1<e.length)),j.value<e.length&&(ae.value=!1,oe.value=!1,k.value+=1,Le(),!0))}function st(e){e?.currentTarget&&e.currentTarget!==S.value||(Me(),$e()?tt():ut()||ze(!0))}function ct(e){e?.currentTarget===T.value&&(Me(),ut()||ze(!0))}function lt(e){let t=e?.currentTarget;t?.parentElement&&t.parentElement!==S.value&&t.parentElement!==T.value||sb({url:t?.src,mimeType:t?.type})||Le()}function ut(){if(L.value||ge)return!1;let e=`${ke}:${k.value}:${p.value}`;return be!==e&&(be=e,he+=1,he===2&&dt())}function dt(){let e=pe.value.filter(e=>e?.url&&!sb(e));if(e.length===0||ge)return!1;ge=!0;let t=`__muxed_fallback`;return f.value[t]={url:e[0].url,mimeType:e[0].mimeType,isM3u8:e[0].isM3u8,sources:e},m.value.includes(t)||(m.value=[...m.value,t]),h.value[t]=`再試行 (muxed)`,k.value+=1,_e=!0,p.value=t,!0}function ft(e,t){if(e)try{e.querySelectorAll(`:scope > source`).forEach(e=>e.remove());let n=t.filter(e=>!e?.isM3u8),r=!M.value&&(e.canPlayType(`application/vnd.apple.mpegurl`)||e.canPlayType(`application/x-mpegURL`))&&!M.value||n.length===0?t:n;for(let t of r){if(!t?.url||M.value&&t.isM3u8)continue;let n=document.createElement(`source`);n.src=t.url;let r=db(t);r&&(n.type=r),n.addEventListener(`error`,lt),e.appendChild(n)}e.load()}catch{}}function pt(e,t){if(v?.dispose(),v=null,e)try{e.querySelectorAll(`:scope > track[data-type2-subtitle]`).forEach(e=>e.remove());for(let[n,r]of(Array.isArray(t)?t:[]).entries()){if(!r?.src)continue;let t=document.createElement(`track`);t.dataset.type2Subtitle=String(n),t.src=r.src,t.srclang=r.srclang||`ja`,t.label=r.label||t.srclang,t.kind=r.kind||`subtitles`,t.default=!1,e.appendChild(t),t.track.mode=`disabled`}v=$y(e,()=>_.value===``?null:Array.from(e.querySelectorAll(`:scope > track[data-type2-subtitle]`)).find(e=>e.dataset.type2Subtitle===_.value)?.track)}catch{}}function mt(e){try{return!(!e||!e.audio||e.video||e.url)}catch{return!1}}function ht(e){return ub(bb(e,{isApple:Xe(),fallbackActive:A.value,sourceIndex:j.value}),{useM3u8:Ze()})}let{attachBufferListeners:gt,cancelAutoplay:_t,reset:vt,dispose:yt,handleUnmuteClick:bt,onTimeUpdateLoopHandler:xt,scheduleAutoplay:St}=Ny({videoRef:S,audioRef:T,getSynchronizedPlayback:()=>we,settingsVisible:Te,showUnmutePrompt:B,autoplayEnabled:I,repeatEnabled:ne,isCurrentlyUsingM3u8:$e,startM3u8LoadTimeout:tt,clearM3u8LoadTimeout:Qe});function Ct(){De.value=!1,bt()}function wt({muted:e}){De.value=e,B.value=!1;try{localStorage.setItem(Yb,`1`)}catch{}}function Tt(){if(_t(),B.value)Ct();else if(we)we.play();else{let e=S.value||T.value;if(e)try{e.play()?.catch(()=>{})}catch{}}}function Et(){_t(),we?we.pause():(S.value||T.value)?.pause()}U(ne,e=>{try{if(e){I.value=!1;try{_t()}catch{}}else try{I.value&&St()}catch{}}catch{}}),U(I,e=>{try{if(!n.sequencePlayback)Zu(!!e)}catch{}});function Dt(e){if(!I.value||e?.currentTarget&&e.currentTarget!==S.value&&e.currentTarget!==T.value)return;let t=Ot();if(we)we.play();else for(let e of[S.value,T.value].filter(Boolean)){let n=n=>{!t()||e!==S.value&&e!==T.value||(n?.name===`NotAllowedError`?(Me(),Qe(),oe.value=!1):n?.name!==`AbortError`&&(n?.name===`NotSupportedError`||e.error)&&(e===S.value?st({currentTarget:e}):(Me(),ut()||ze(!0))))};try{e.play()?.catch(n)}catch(e){n(e)}}}function Ot(){let e=ke,t=p.value,n=k.value;return()=>e===ke&&t===p.value&&n===k.value}function kt(e=0){let t=Ot();Ne(1e3);try{S.value&&(e=S.value.currentTime||e,S.value.pause())}catch{}try{if(T.value){T.value.pause();let e=T.value.querySelector(`source`);e&&e.removeAttribute(`src`),T.value.removeAttribute(`src`),T.value.load()}}catch{}vn(()=>{if(!t())return;let n=f.value[p.value];S.value&&rt(n)&&(ft(S.value,it(n)),It());try{if(S.value){let n=S.value;n.readyState<1&&n.addEventListener(`loadedmetadata`,()=>{if(!(!t()||n!==S.value||n.currentTime>0))try{n.currentTime=e}catch{}},{once:!0}),n.currentTime=e}}catch{}if(S.value)try{S.value.removeEventListener(`ended`,Ve),S.value.addEventListener(`ended`,Ve),Oe=!0}catch{}let r=(()=>{try{return localStorage.getItem(Yb)===`1`}catch{return!1}})();try{S.value&&(S.value.muted=De.value??!r,I.value&&St()),T.value&&(T.value.muted=De.value??!r,I.value&&St()),gt(),B.value=De.value===null&&!r,r&&St()}catch{}S.value&&S.value.addEventListener(`canplay`,Dt,{once:!0})})}U([p,k],([e],[t])=>{let r=we?.wantsPlay??!(!S.value||S.value.paused);Me(),we?.dispose(),we=null,Ee.value=null,vt();let i=Ot();je(),N.value=!1,L.value=!1;let a=_e;_e=!1,e!==t&&!a&&!ve&&(he=0,ge=!1,ye.clear(),be=``),ve=!1,ae.value=!1,oe.value=!1,e!==t&&(A.value=!1,j.value=0,ee=0),Qe(),te&&e&&e!==te.quality&&Pe();let o=p.value,s=f.value[o];if(s&&!me.value){if(vn(()=>{i()&&!L.value&&!Fe()&&Re(ke,n.videoId,e)}),rt(s)){let e=0;try{S.value&&(e=S.value.currentTime||0)}catch{}kt(e)}else if(mt(s))Ne(1e3),vn(()=>{if(!i())return;try{if(T.value&&s.audio?.url){let e=T.value.querySelector(`source`);e?(e.src=s.audio.url,s.audio.mimeType&&(e.type=s.audio.mimeType)):T.value.src=s.audio.url,T.value.load(),It()}}catch{}At();let e=(()=>{try{return localStorage.getItem(Yb)===`1`}catch{return!1}})();try{T.value&&(T.value.muted=De.value??!e,I.value&&St()),gt(),B.value=De.value===null&&!e,e&&St()}catch{}T.value&&T.value.addEventListener(`canplay`,Dt,{once:!0})});else if(s.video){O.value+=1,Ne();let e=0;S.value&&(e=S.value.currentTime,S.value.pause()),T.value&&T.value.pause(),vn(()=>{if(!i())return;if(we=Dy({video:S.value,audio:T.value,videoSources:ht(s),audioSources:s.audio,initialTime:e,playbackRate:y.value,onPlaybackIntent:e=>{Ee.value=e,_t()},onDrift:e=>{x.value=`${(e*1e3).toFixed(0)} ms`},onPlayError:(e,t)=>{i()&&(e?.name===`NotAllowedError`?(Me(),oe.value=!1):(e?.name===`NotSupportedError`||t.error)&&(t===S.value?st({currentTarget:t}):ct({currentTarget:t})))}}),(S.value||T.value)&&It(),At(),S.value)try{S.value.removeEventListener(`ended`,Ve),S.value.addEventListener(`ended`,Ve),Oe=!0}catch{}let t=(()=>{try{return localStorage.getItem(Yb)===`1`}catch{return!1}})();try{S.value&&(S.value.muted=De.value??!t,I.value&&St()),T.value&&(T.value.muted=De.value??!t,I.value&&St()),gt(),B.value=De.value===null&&!t,t&&St()}catch{}r&&we?.play()})}}});function At(){S.value&&(S.value.loop=!!ne.value,S.value.autoplay=!!I.value,we||(S.value.playbackRate=y.value)),T.value&&(T.value.loop=!we&&!!ne.value,T.value.autoplay=!we&&!!I.value,T.value.playbackRate=y.value)}function jt(){++ke,Me(),we?.dispose(),we=null,Ee.value=null,vt(),Pe(),Qe(),je(),M.value=!1,N.value=!1,A.value=!1,j.value=0,o.value=``,s.value=``,c.value=0,f.value={},p.value=``,y.value=1,x.value=`0`,m.value=[],ae.value=!1,oe.value=!1,L.value=!1,he=0,ge=!1,_e=!1,ve=!1,ye.clear(),be=``,pe.value=[],Ye.value=!1,Qy(g.value),g.value=[],_.value=``,v?.sync()}async function Mt(e,{id:t,isCurrent:r}){let i=ke,a=typeof navigator<`u`?navigator.language:`ja`,o=Yy({formats:Ng(e,a)},{allowM3u8:Je.value});if(Zy(Xy(Fg(e,a))).then(e=>{i!==ke||t!==n.videoId?Qy(e):(Qy(g.value),g.value=e,pt(S.value,e))}).catch(()=>{}),!o||Object.keys(o.sources||{}).length===0)throw Error(`利用可能なストリームがありません。`);f.value=o.sources,h.value=o.qualityLabels||{},m.value=o.availableQualities||[],pe.value=Array.isArray(o.muxedFallbackSources)?o.muxedFallbackSources:[],Ye.value=!!o.hasM3u8;let s=(()=>{try{return sd()}catch{return`auto`}})(),c=Sb(f.value,m.value,s,{useM3u8:Ze()});!c&&dt()&&(c=p.value);let l=c||o.defaultQuality||m.value[0]||``;if(!l||!f.value[l])throw Error(`利用可能なストリームがありません。`);if(k.value+=1,p.value=l,await vn(),r())try{I.value&&He()}catch{}}function Nt(e){if(Me(),ip(e)){s.value=e.code||``;let t=Date.parse(e.payload?.expiresAt||``);c.value=Number.isFinite(t)?t:0,o.value=kazuUserErrorMessage(e,"play")}else o.value=kazuUserErrorMessage(e,"play");f.value={},m.value=[],p.value=``}let Pt=ab({fetchStream:(id,opts)=>n.shortsPrefetch?n.shortsPrefetch("2",id,opts,bp):bp(id,opts),onState:e=>{re.value=e},onStart:jt,onResponse:Mt,onError:Nt});function Ft(e,t=!1){return Pt.load(e,t)}function It(e){let t=e?.currentTarget||S.value||T.value;!Ie(t)||!t||t.readyState<1||(ae.value=!0,oe.value=!1,Me(),e?.currentTarget&&Ie(e.currentTarget)&&Fe(e.currentTarget)&&Pe())}function Lt(e){if(!e?.currentTarget||!Ie(e.currentTarget))return;r(),N.value=!0,ae.value=!0,oe.value=!1,L.value=!0,he=0,Me(),Qe(),je();let t=e?.currentTarget;t&&(Ae=window.setTimeout(()=>{Ae=null,(t===S.value||t===T.value)&&(L.value=!0)},500)),e?.currentTarget&&Ie(e.currentTarget)&&Pe()}function Rt(e){e?.currentTarget&&e.currentTarget!==S.value||$e()&&(N.value=!0,tt())}function zt(e){(!e?.currentTarget||Ie(e.currentTarget))&&(ae.value&&(oe.value=!0),$e()&&(N.value=!0,tt()))}function Bt(e){Ie(e?.currentTarget)&&Le()}return U(()=>n.videoId,e=>{e?Ft(e):(Pt.cancel(),jt())},{immediate:!0}),U(y,()=>{we?we.setPlaybackRate(y.value):(S.value&&(S.value.playbackRate=y.value),T.value&&(T.value.playbackRate=y.value))}),U(_,()=>v?.sync(),{flush:`sync`}),U(S,(e,t)=>{if(i(`video-element`,e),v?.dispose(),v=null,Ke(t),t&&Oe){try{t.removeEventListener(`ended`,Ve)}catch{}Oe=!1}if(e)try{Ge(e),We(),e.removeEventListener(`ended`,Ve),e.addEventListener(`ended`,Ve),Oe=!0,pt(e,g.value)}catch{}e||(E.value=!1)},{flush:`post`}),(e,t)=>o.value?(K(),q(`div`,{key:0,class:R([`error-box`,{"premiere-scheduled":l.value}]),role:`alert`,"aria-live":`polite`},[Y(`div`,Cb,z(l.value?`プレミア公開を待っています`:`⚠️ エラー`),1),Y(`div`,wb,z(o.value),1),l.value&&d.value?(K(),q(`div`,Tb,` 公開予定: `+z(d.value),1)):Q(``,!0),u.value?Q(``,!0):(K(),q(`button`,{key:1,onClick:a,class:`reload-button`},` 再取得 `))],2)):p.value&&m.value.length>0?(K(),q(`div`,Eb,[me.value?(K(),J(yy,{key:0,"selected-quality":p.value,"onUpdate:selectedQuality":t[0]||=e=>p.value=e,url:me.value,"available-qualities":m.value,"quality-labels":h.value},null,8,[`selected-quality`,`url`,`available-qualities`,`quality-labels`])):rt(f.value[p.value])?(K(),q(`video`,{ref_key:`videoRef`,ref:S,playsinline:``,"webkit-playsinline":``,controls:!1,disableRemotePlayback:``,tabindex:`-1`,name:`media`,crossorigin:et()?`anonymous`:void 0,preload:et()?`auto`:`metadata`,autoplay:I.value,loop:ne.value,key:`${k.value}:${p.value}:${j.value}:${f.value[p.value]?.url||``}`,onCanplay:It,onLoadedmetadata:It,onLoadeddata:It,onPlay:Rt,onPlaying:Lt,onWaiting:zt,onProgress:Bt,onError:st},[(K(!0),q(G,null,W(it(f.value[p.value]),e=>(K(),q(`source`,{key:e.url,src:e.url,type:H(db)(e),onError:lt},null,40,Ob))),128))],40,Db)):(K(),q(G,{key:2},[mt(f.value[p.value])?(K(),q(`div`,kb,[(K(),q(`audio`,{ref_key:`audioRef`,ref:T,preload:`auto`,autoplay:I.value,controls:!1,tabindex:`-1`,key:`${k.value}:audio:${p.value}`,onCanplay:It,onLoadedmetadata:It,onLoadeddata:It,onPlaying:Lt,onWaiting:zt,onProgress:Bt,onError:ct},[Y(`source`,{src:f.value[p.value]?.audio?.url,type:f.value[p.value]?.audio?.mimeType,onError:lt},null,40,jb)],40,Ab))])):(K(),q(G,{key:1},[(K(),q(`video`,{ref_key:`videoRef`,ref:S,playsinline:``,"webkit-playsinline":``,controls:!1,disableRemotePlayback:``,tabindex:`-1`,preload:`auto`,autoplay:I.value,name:`media`,crossorigin:et()?`anonymous`:void 0,key:`${k.value}:${O.value}:${p.value}:${j.value}:video`,onCanplay:It,onLoadedmetadata:It,onLoadeddata:It,onPlay:Rt,onPlaying:Lt,onWaiting:zt,onProgress:Bt,onError:st},[(K(!0),q(G,null,W(ht(f.value[p.value]),e=>(K(),q(`source`,{key:e.url,src:e.url,type:H(db)(e),onError:lt},null,40,Nb))),128))],40,Mb)),(K(),q(`audio`,{ref_key:`audioRef`,ref:T,preload:`auto`,style:{display:`none`},autoplay:!1,key:`${k.value}:${O.value}:audio`,onCanplay:It,onLoadedmetadata:It,onLoadeddata:It,onPlaying:Lt,onWaiting:zt,onError:ct},[Y(`source`,{src:f.value[p.value]?.audio?.url,type:f.value[p.value]?.audio?.mimeType,onError:lt},null,40,Pb)],32))],64))],64)),me.value?Q(``,!0):(K(),J(py,{key:3,media:S.value||T.value,"playback-intent":Ee.value,buffering:oe.value||Se.value,"audio-only":mt(f.value[p.value]),"captions-available":g.value.length>0&&!!S.value,"captions-enabled":_.value!==``,"pip-supported":D.value,"pip-active":E.value,"unmute-prompt":B.value,onPlay:Tt,onPause:Et,onToggleCaptions:t[7]||=e=>_.value=_.value===``?`0`:``,onTogglePip:qe,onUnmute:Ct,onVolumeChange:wt},{settings:Mn(()=>[Y(`label`,null,[t[8]||=Z(` 画質: `,-1),Nn(Y(`select`,{"onUpdate:modelValue":t[1]||=e=>p.value=e},[(K(!0),q(G,null,W(m.value,e=>(K(),q(`option`,{key:e,value:e},z(h.value[e]||e),9,Fb))),128))],512),[[as,p.value]])]),Y(`label`,null,[t[9]||=Z(` 再生速度: `,-1),Nn(Y(`select`,{"onUpdate:modelValue":t[2]||=e=>y.value=e},[(K(),q(G,null,W(b,e=>Y(`option`,{key:e,value:e},z(e)+`x `,9,Ib)),64))],512),[[as,y.value,void 0,{number:!0}]])]),Y(`label`,null,[t[11]||=Z(` 字幕: `,-1),Nn(Y(`select`,{"onUpdate:modelValue":t[3]||=e=>_.value=e,disabled:!S.value||!g.value.length},[t[10]||=Y(`option`,{value:``},`オフ`,-1),(K(!0),q(G,null,W(g.value,(e,t)=>(K(),q(`option`,{key:e.src,value:String(t)},z(e.label||e.srclang||`字幕 ${t+1}`),9,Rb))),128))],8,Lb),[[as,_.value]])]),Y(`label`,null,[t[12]||=Z(` アンビエントライト: `,-1),Y(`input`,{type:`checkbox`,checked:H(C),onChange:t[4]||=e=>H(w)(e.target.checked)},null,40,zb)]),Y(`label`,null,[t[13]||=Z(` 繰り返し: `,-1),Nn(Y(`input`,{type:`checkbox`,"onUpdate:modelValue":t[5]||=e=>ne.value=e},null,512),[[rs,ne.value]])]),Y(`label`,{class:R({"autoplay-disabled":ne.value})},[t[14]||=Z(` 自動再生: `,-1),Nn(Y(`input`,{type:`checkbox`,"onUpdate:modelValue":t[6]||=e=>I.value=e,disabled:ne.value},null,8,Bb),[[rs,I.value]])],2),Y(`button`,{onClick:a},`再読込み`)]),_:1},8,[`media`,`playback-intent`,`buffering`,`audio-only`,`captions-available`,`captions-enabled`,`pip-supported`,`pip-active`,`unmute-prompt`]))])):ie.value?(K(),J(cv,{key:2},{default:Mn(()=>[Y(`div`,Vb,[Y(`div`,Hb,z(de.value),1),re.value.phase===`cooldown`?(K(),q(`div`,Ub,` あと約`+z(fe.value)+`秒で取得を開始します。 `,1)):(K(),q(`div`,Wb,z(H(ue)),1)),re.value.phase===`requesting`&&H(le)?(K(),q(`div`,Gb,z(H(le)),1)):Q(``,!0),re.value.phase===`requesting`&&H(se)?(K(),q(`div`,Kb,` おおよその待ち時間: `+z(H(se)),1)):Q(``,!0)])]),_:1})):Q(``,!0)}},[[`__scopeId`,`data-v-d78163f8`]]),Zb={style:{width:`90%`,height:`90%`,display:`block`,fill:`currentcolor`}},Qb={xmlns:`http://www.w3.org/2000/svg`,height:`24`,viewBox:`0 0 24 24`,width:`24`,focusable:`false`,"aria-hidden":`true`,style:{"pointer-events":`none`,display:`inherit`,width:`100%`,height:`100%`}},$b={key:0,class:`popup-overlay`},ex={class:`popup`},tx={key:0},nx={key:1,class:`error`},rx={key:2},ix={class:`main-flex-row`},ax={class:`main-options`},ox={key:0,class:`option`},sx=[`href`],cx={key:1,class:`option`},lx=[`href`],ux={key:2,class:`option`},dx=[`href`],fx={key:3,class:`option`},px={class:`meta`},mx=[`onClick`],hx={class:`url-line`},gx={key:0,class:`copied`},_x={key:4,class:`option`},vx={class:`meta`},yx=[`onClick`],bx={class:`url-line`},xx={key:0,class:`copied`},Sx={key:5,class:`option`},Cx=[`href`],wx=Tp({__name:`StreamType3`,props:{videoId:{type:String,required:!0}},setup(e){let t=e,n=V(!1),r=V(null),i=V(``),a=V(!1),o=V([]),s=V([]),c=V([]),l=V([]),u=V([]),d=V([]),f=V(``),p=0;function m(){n.value=!0,r.value||g()}function h(){p+=1,n.value=!1,r.value=null,o.value=[],s.value=[],c.value=[],l.value=[],u.value=[],d.value=[],i.value=``,a.value=!1,f.value=``}async function g(e=!1){let n=t.videoId,f=++p;a.value=!0,i.value=``,r.value=null;try{let i=await bp(n,{forceRefresh:e===!0,retries:1,timeout:3e4});if(f!==p||n!==t.videoId)return;r.value=i}catch(e){if(f!==p||n!==t.videoId)return;i.value=kazuUserErrorMessage(e,"play"),r.value=null,o.value=[],s.value=[],c.value=[],l.value=[],u.value=[],d.value=[]}finally{if(f!==p||n!==t.videoId)return;if(r.value){let e=r.value,t=Ig(e),n=t.muxed.filter(e=>Number(e.height)===360||e.formatNote===`360p`);o.value=(n.length?n:t.muxed).map(e=>({url:e.url,resolution:e.formatNote||e.resolution})),s.value=t.audio.map(e=>({ext:e.ext,url:e.url,language:e.language?.name||``})),c.value=t.video.map(e=>({resolution:e.formatNote||e.resolution,ext:e.ext,url:e.url})),l.value=t.hls.map(e=>({url:e.url,resolution:e.formatNote||e.resolution})),u.value=[];let i=typeof navigator<`u`?navigator.language:`ja`;d.value=Fg(e,i)}a.value=!1}}U(()=>t.videoId,()=>h());async function _(e){try{if(navigator.clipboard&&navigator.clipboard.writeText)await navigator.clipboard.writeText(e);else{let t=document.createElement(`textarea`);t.value=e,document.body.appendChild(t),t.select(),document.execCommand(`copy`),document.body.removeChild(t)}f.value=e,setTimeout(()=>{f.value===e&&(f.value=``)},1500)}catch{f.value=``}}return(e,t)=>(K(),q(G,null,[Y(`button`,{type:`button`,onClick:m,class:`download-main-btn`,style:{display:`flex`}},[Y(`span`,null,[Y(`div`,Zb,[(K(),q(`svg`,Qb,[...t[1]||=[Y(`path`,{d:`M12 2a1 1 0 00-1 1v11.586l-4.293-4.293a1 1 0 10-1.414 1.414L12 18.414l6.707-6.707a1 1 0 10-1.414-1.414L13 14.586V3a1 1 0 00-1-1Zm7 18H5a1 1 0 000 2h14a1 1 0 000-2Z`},null,-1)]]))])]),t[2]||=Z(` ダウンロード `,-1)]),n.value?(K(),q(`div`,$b,[Y(`div`,ex,[Y(`button`,{class:`close-btn`,onClick:h},`×`),a.value?(K(),J(KazuSkeleton,{key:0,variant:"menu",count:3,label:"動画情報を読み込んでいます"},null,0)):i.value?(K(),q(`div`,nx,[Z(z(i.value)+` `,1),Y(`button`,{class:`retry-btn`,onClick:t[0]||=e=>g(!0)},`再取得`)])):(K(),q(`div`,rx,[t[9]||=Y(`h3`,null,`ダウンロード`,-1),Y(`div`,ix,[Y(`div`,ax,[o.value.length?(K(),q(`div`,ox,[t[3]||=Y(`strong`,null,`標準（360p）:`,-1),(K(!0),q(G,null,W(o.value,e=>(K(),q(`div`,{key:e.url},[Y(`a`,{href:e.url,target:`_blank`,rel:`noopener`,download:``},`ダウンロード`,8,sx)]))),128))])):Q(``,!0),s.value.length?(K(),q(`div`,cx,[t[4]||=Y(`strong`,null,`音声のみ:`,-1),(K(!0),q(G,null,W(s.value,e=>(K(),q(`div`,{key:e.url},[Z(z(e.ext)+`: `,1),Y(`a`,{href:e.url,target:`_blank`,rel:`noopener`,download:``},`ダウンロード`,8,lx)]))),128))])):Q(``,!0),c.value.length?(K(),q(`div`,ux,[t[5]||=Y(`strong`,null,`映像のみ:`,-1),(K(!0),q(G,null,W(c.value,e=>(K(),q(`div`,{key:e.url},[Z(z(e.resolution)+` (`+z(e.ext)+`): `,1),Y(`a`,{href:e.url,target:`_blank`,rel:`noopener`,download:``},`ダウンロード`,8,dx)]))),128))])):Q(``,!0),u.value.length?(K(),q(`div`,fx,[t[6]||=Y(`strong`,null,[Z(`m3u8（proxy）`),Y(`span`,{style:{"font-weight":`normal`}},[Z(`*外部サイト(`),Y(`a`,{href:`https://m3u8.dev`},`https://m3u8.dev`),Z(`)との併用でダウンロード可能 *制限がない環境:`)])],-1),(K(!0),q(G,null,W(u.value,e=>(K(),q(`div`,{key:e.url,class:`m3u8-row`},[Y(`div`,px,z(e.resolution||`-`),1),Y(`button`,{class:`copy-link`,onClick:t=>_(e.url)},[Y(`span`,hx,z(e.url),1)],8,mx),f.value===e.url?(K(),q(`span`,gx,`コピーしました`)):Q(``,!0)]))),128))])):Q(``,!0),l.value.length?(K(),q(`div`,_x,[t[7]||=Y(`strong`,null,[Z(`m3u8　`),Y(`span`,{style:{"font-weight":`normal`}},`直接のダウンロードはできません`),Z(`:`)],-1),(K(!0),q(G,null,W(l.value,e=>(K(),q(`div`,{key:e.url,class:`m3u8-row`},[Y(`div`,vx,z(e.resolution||`-`),1),Y(`button`,{class:`copy-link`,onClick:t=>_(e.url)},[Y(`span`,bx,z(e.url),1)],8,yx),f.value===e.url?(K(),q(`span`,xx,`コピーしました`)):Q(``,!0)]))),128))])):Q(``,!0),d.value.length?(K(),q(`div`,Sx,[t[8]||=Y(`strong`,null,`字幕（VTT）:`,-1),(K(!0),q(G,null,W(d.value,e=>(K(),q(`div`,{key:e.src},[Z(z(e.label)+`: `,1),Y(`a`,{href:e.src,target:`_blank`,rel:`noopener`,download:``},`ダウンロード`,8,Cx)]))),128))])):Q(``,!0)])])]))])])):Q(``,!0)],64))}},[[`__scopeId`,`data-v-113f0ff7`]]);
function defaultMp4Quality(){return isStandaloneMusicEdition()?"720p":"360p"}
function normalizeMp4Quality(value) {
  return ["360p", "720p", "auto"].includes(value) ? value : defaultMp4Quality();
}
function loadMp4Quality(storage) {
  try { return normalizeMp4Quality((storage ?? globalThis.localStorage).getItem("kazuMp4Quality")); }
  catch { return defaultMp4Quality(); }
}
function saveMp4Quality(value, storage) {
  const normalized = normalizeMp4Quality(value);
  try { (storage ?? globalThis.localStorage).setItem("kazuMp4Quality", normalized); } catch {}
  return normalized;
}
function kazuSelectMp4DownloadCandidates(data, quality = "360p") {
  const formats = Ig(data).muxed.filter((item) =>
    !item.isM3u8 && item.hasVideo && item.hasAudio &&
    (String(item.ext || "").toLowerCase() === "mp4" || /^video\/mp4(?:;|$)/i.test(item.mimeType || "")) &&
    /^https:\/\//i.test(item.url)
  );
  function height(item) {
    const n = Number(item.height);
    if (Number.isFinite(n) && n > 0) return n;
    for (const value of [item.resolution, item.formatNote]) {
      const match = String(value || "").trim().match(/^(?:\d+\s*x\s*)?(\d+)(?:p)?$/i);
      if (match) return Number(match[1]);
    }
    return 0;
  }
  const at = (n) => formats.filter(item => height(item) === n);
  if (quality === "720p") return at(720);
  if (quality === "auto") return [...at(720), ...at(360)];
  return at(360);
}
function kazuSelectMp4Download360Candidates(data) {
  return kazuSelectMp4DownloadCandidates(data, "360p");
}
function kazuSelectMp4Download360(data) {
  return kazuSelectMp4Download360Candidates(data)[0] || null;
}
function selectMp4PlaybackCandidates(data, quality = "360p", locale = "ja") {
  if (quality !== "720p" && quality !== "auto") return kazuSelectMp4DownloadCandidates(data, "360p");
  const muxed720 = kazuSelectMp4DownloadCandidates(data, "720p");
  const muxed360 = quality === "auto" ? kazuSelectMp4DownloadCandidates(data, "360p") : [];
  const valid = item => item && !item.isM3u8 && !item.hasDrm && /^https:\/\//i.test(item.url);
  const videoHeight = item => {
    const declared = Number(item.height);
    if (declared > 0) return declared;
    for (const label of [item.resolution,item.formatNote]) {
      const match = String(label || "").trim().match(/^(?:\d+\s*x\s*)?(\d+)(?:p)?$/i);
      if (match) return Number(match[1]);
    }
    return 0;
  };
  const videoScore = item => /avc1|h264/i.test(item.vcodec || item.mimeType || "") ? 1 : 0;
  const audioScore = item => /^(?:m4a|mp4|aac)$/i.test(item.ext || item.audioExt || "") ||
    /^audio\/(?:mp4|aac)(?:;|$)/i.test(item.mimeType || "") ? 2 : /^audio\/mpeg(?:;|$)/i.test(item.mimeType || "") ? 1 : 0;
  const videos = Ig(data).video.filter(item =>
    valid(item) && item.hasVideo && !item.hasAudio && videoHeight(item) === 720 &&
    (/^mp4$/i.test(item.ext || item.videoExt || "") || /^video\/mp4(?:;|$)/i.test(item.mimeType || ""))
  ).sort((a,b) => videoScore(b)-videoScore(a));
  const audios = Ng(data, locale).filter(item =>
    valid(item) && item.hasAudio && !item.hasVideo &&
    /^audio\/(?:mp4|aac|mpeg|webm)(?:;|$)/i.test(item.mimeType || "")
  ).sort((a,b) => audioScore(b)-audioScore(a) ||
    (Number(b.abr) || Number(b.bitrate) || 0)-(Number(a.abr) || Number(a.bitrate) || 0));
  const pairs = [];
  for (const video of videos.slice(0,3)) {
    for (const audio of audios.slice(0,2)) {
      if (video.url !== audio.url) pairs.push({...video, audioUrl:audio.url, height:720});
    }
  }
  return [...muxed720,...pairs,...muxed360];
}
function createMp4PairBinding({
  video, audio, videoUrl, audioUrl, createSyncPlayback, isCurrent,
  onEvent, getPercent, autoplay = true, onEnded = () => {},
}) {
  let disposed = false, controller = null, finished = false;
  let audioStarted = false, lastAudioPosition = 0;
  let baseRate = Number(video.playbackRate) || 1;
  const cleanups = [];
  const valid = () => !disposed && isCurrent();
  const emit = (type, percent = getPercent()) => { if (valid()) onEvent(type,percent); };
  function listen(media,type,fn,capture=false) {
    media.addEventListener(type,fn,capture);
    cleanups.push(() => media.removeEventListener(type,fn,capture));
  }
  function bothPlaying() {
    const audioAtEnd = audio.ended && Number.isFinite(video.duration) && video.duration-video.currentTime <= 2;
    return !video.paused && !video.seeking && !video.ended && video.readyState >= 3 &&
      (audioAtEnd || (!audio.paused && !audio.seeking && audio.readyState >= 3));
  }
  function inspect() {
    if (!valid() || !controller) return;
    const position = Number(audio.currentTime) || 0;
    if (position > lastAudioPosition + 0.005 && !audio.paused && !audio.seeking) audioStarted = true;
    lastAudioPosition = position;
    const audible = audioStarted && !audio.paused && !audio.seeking && !audio.ended && audio.readyState >= 3;
    if (bothPlaying() || audible) emit("playing");
    else if (controller.wantsPlay) {
      if (video.seeking || audio.seeking || video.readyState < 3 || audio.readyState < 3 ||
          video.paused || audio.paused) emit("waiting");
    } else if (!autoplay && video.readyState >= 1 && audio.readyState >= 1) {
      emit("ready");
    }
  }
  for (const media of [video,audio]) {
    // Capture errors emitted by the media's single source as well.
    listen(media,"error",() => emit("error"),true);
    for (const type of ["loadedmetadata","progress","canplay","playing","timeupdate","seeked","waiting","stalled"]) {
      listen(media,type,() => {
        if (!valid()) return;
        if (media === audio && type === "playing") audioStarted = true;
        if (type === "loadedmetadata" || type === "progress") emit(type === "progress" ? "progress" : "metadata");
        inspect();
      });
    }
  }
  listen(audio,"ended",() => {
    if (!valid() || finished || !audio.ended) return;
    finished = true;
    onEnded();
  });
  listen(video,"ratechange",() => {
    if (!valid() || !controller) return;
    const rate = Number(video.playbackRate);
    if (rate > 0 && Math.abs(rate/baseRate-1) > 0.05) {
      baseRate=rate;controller.setPlaybackRate(rate);
    }
  });
  function dispose() {
    if (disposed) return;
    disposed = true;
    cleanups.forEach(fn => fn());
    controller?.dispose();
  }
  try {
    controller = createSyncPlayback({
      video,audio,videoSources:[{url:videoUrl}],audioSources:{url:audioUrl},
      playbackRate:baseRate,clockOwner:"mp4",
      onPlaybackIntent(playing) { if (playing) finished = false; emit(playing ? "play" : "pause"); },
      onPlayError(error) {
        if (error?.name === "NotAllowedError") emit("manual");
        else if (error?.name !== "AbortError") emit("error");
      },
    });
    if (!controller) throw new Error("同期プレーヤーを初期化できませんでした");
  } catch (error) { dispose(); throw error; }
  return {
    play() { if (valid()) controller.play(); },
    dispose, inspect, bothPlaying,
    get wantsPlay() { return controller.wantsPlay; },
  };
}
function getMp4BufferedPercent(media, decimal = false) {
  const duration = media?.duration;
  if (!Number.isFinite(duration) || duration <= 0 || !media.buffered) return null;
  let seconds = 0, end = 0;
  try {
    for (let i = 0; i < media.buffered.length; i++) {
      const start = Math.max(end, 0, media.buffered.start(i));
      const stop = Math.min(duration, media.buffered.end(i));
      if (!Number.isFinite(start) || !Number.isFinite(stop)) continue;
      if (stop > start) { seconds += stop - start; end = stop; }
    }
  } catch { return null; }
  return Math.min(100, Math.max(0, (decimal ? Math.floor(seconds / duration * 1000) / 10 : Math.floor(seconds / duration * 100))));
}
function createMp4PlaybackSession({
  fetchStream, selectCandidates, onChange = () => {}, onFailure = () => {}, now = Date.now,
  makeController = () => new AbortController(),
  apiDeadline = 120000, mediaIdleDeadline = 30000, mediaTotalDeadline = 120000,
}) {
  let active = null, sequence = 0, state = {phase:"request", key:0, src:"", audioSrc:"", error:"", elapsed:0, percent:null, index:0, count:0, hasPlayed:false};
  function set(next) {
    if (Object.keys(next).every(key => Object.is(state[key], next[key]))) return;
    state = {...state, ...next};
    onChange({...state});
  }
  function cancel() {
    const previous = active;
    active = null;
    previous?.controller.abort();
  }
  function fail(message, code = "MEDIA_ERROR") {
    cancel();
    set({phase:"error", src:"", audioSrc:"", error:message});
    try { onFailure({code}); } catch {}
  }
  function choose(index, reason = "") {
    if (!active) return;
    if (index >= active.urls.length) {
      fail(reason || "MP4を再生できませんでした。再取得してください。");
      return;
    }
    active.mediaStart = active.lastProgress = now();
    active.hasPlayed = false;
    active.lastPlaybackTime = 0;
    const candidate = active.urls[index];
    set({phase:"media", key:++sequence, src:candidate.url, audioSrc:candidate.audioUrl, error:"", elapsed:0,
      percent:null, index:index+1, count:active.urls.length, hasPlayed:false});
  }
  async function start(id, quality = "360p") {
    cancel();
    const ctx = {controller:makeController(), started:now(), urls:[], mediaStart:0, lastProgress:0, hasPlayed:false};
    active = ctx;
    set({phase:"request", requestPhase:"queued", key:++sequence, src:"", audioSrc:"", error:"", elapsed:0, percent:null, index:0, count:0, hasPlayed:false});
    try {
      if (!/^[A-Za-z0-9_-]{11}$/.test(id || "")) throw new Error("動画IDが不正です。");
      const data = await fetchStream(id, {
        signal:ctx.controller.signal, timeout:apiDeadline, retries:1, cache:"no-store",
        onRequestState: phase => {
          if (active === ctx && state.phase === "request") set({requestPhase:phase});
        },
      });
      if (active !== ctx) return;
      const seen = new Set();
      ctx.urls = selectCandidates(data, quality).filter(item => {
        if (!item?.url) return false;
        const key = JSON.stringify([item.url,item.audioUrl || ""]);
        if (seen.has(key)) return false;
        seen.add(key);return true;
      }).map(item => ({url:item.url,audioUrl:item.audioUrl || ""}));
      if (!ctx.urls.length) { fail(quality === "auto" ? "この動画には対応するMP4が提供されていません。別の曲を選んでください。" : quality === "720p" ? "720pの音声付きMP4、または同期再生に必要な映像・音声が提供されていません。設定で画質を変更してください。" : "360pの音声付きMP4が提供されていません。設定で画質を変更してください。", "UNAVAILABLE"); return; }
      choose(0);
    } catch (error) {
      if (active !== ctx) return;
      fail(kazuUserErrorMessage(error,"play"), error?.code === "TIMEOUT" ? "TIMEOUT" : "API_ERROR");
    }
  }
  function tryNext(message) {
    if (!active) return;
    if (!active.hasPlayed && state.index < active.urls.length) choose(state.index, message);
    else fail(message);
  }
  function tick() {
    if (!active) return;
    const t = now();
    if (state.phase === "request") {
      const elapsed = t - active.started;
      if (elapsed >= apiDeadline) { fail("配信サーバーから動画情報が返りませんでした。再取得してください。", "TIMEOUT"); return; }
      set({elapsed:Math.floor(elapsed/1000)});
    } else if (state.phase === "media" || state.phase === "waiting") {
      const elapsed = t - active.mediaStart;
      if (t-active.lastProgress >= mediaIdleDeadline || elapsed >= mediaTotalDeadline) {
        tryNext("動画データの読み込みが停止しました。再取得してください。");
        return;
      }
      set({elapsed:Math.floor(elapsed/1000)});
    }
  }
  function event(key, type, percent = null) {
    if (!active || !state.src || key !== state.key) return;
    const t = now();
    if (percent !== null && (state.percent === null || percent > state.percent)) active.lastProgress = t;
    if (type === "error" || type === "media-network" || type === "media-decode" || type === "media-unsupported") { const message = type === "media-network" ? "MP4の通信が中断されました。再取得してください。" : type === "media-decode" ? "この動画の映像や音声を読み取れません。再取得するか、設定で対応する画質に変更してください。" : type === "media-unsupported" ? "この端末は現在の動画形式に対応していません。設定で対応する画質を選択するか、別の曲を選んでください。" : "MP4を再生できませんでした。再取得してください。"; tryNext(message); return; }
    if (type === "progress" || type === "metadata") active.lastProgress = t;
    if (type === "manual") { set({phase:"manual", percent}); return; }
    if (type === "play") {
      if (state.phase === "manual" || state.phase === "ready") {
        active.mediaStart = active.lastProgress = t;
        set({phase:"media", elapsed:0, percent});
      }
      return;
    }
    if (type === "playing") {
      active.hasPlayed = true;
      active.lastProgress = t;
      set({phase:"ready", percent, hasPlayed:true});
      return;
    }
    if (type === "ready" || type === "pause") {
      if (state.phase !== "manual") set({phase:"ready", percent});
      else set({percent});
      return;
    }
    if (type === "waiting") {
      if (state.phase === "ready") {
        active.mediaStart = active.lastProgress = t;
        set({phase:"waiting", elapsed:0, percent});
      } else set({percent});
      return;
    }
    set({percent});
  }
  // Media clocks are a second source of truth when Safari skips a playing event,
  // or when a network stall is reported while already-buffered media keeps playing.
  function observe(key, media, percent = null) {
    if (!active || !state.src || key !== state.key || !media) return;
    const position = Number(media.currentTime);
    if (!Number.isFinite(position)) return;
    const advanced = position > (active.lastPlaybackTime ?? 0) + 0.001;
    active.lastPlaybackTime = position;
    if (advanced && !media.paused && !media.seeking && !media.ended) {
      event(key, "playing", percent);
    } else {
      event(key, "update", percent);
    }
  }
  return {start, cancel, tick, event, observe, getState:() => ({...state})};
}
function kazuMp4RequestLabel(phase) {
  return ({queued:"再生用の通信枠を待っています",cooldown:"配信元の通信制限による待機中",auth:"接続認証を確認中",fetching:"配信サーバーの応答待ち",retrying:"通信を再試行する準備中"})[phase] || "配信サーバーに接続中";
}
var KazuStreamMp4={__name:"StreamMp4",props:{videoId:{type:String,required:true},sequencePlayback:{type:Boolean,default:false},shortsPrefetch:{type:Function,default:null}},emits:["ended","play-autoplay-candidate","autoplay-no-suitable-video"],setup(props,{emit}){
const state = V({phase:"request", key:0, src:"", audioSrc:"", error:"", elapsed:0, percent:null, index:0, count:0, hasPlayed:false});
const player = V(null);
const audioPlayer = V(null);
let pair = null, pairIdentity = null;
function disposePair() { const previous = pair; pair = null; pairIdentity = null; previous?.dispose(); }
const refresh = V(0);
const quality = V(loadMp4Quality());
const session = createMp4PlaybackSession({
  fetchStream: (id,options) => {const fetcher=(videoId,opts)=>up("/api/stream/"+encodeURIComponent(videoId),{...opts,disableProxy:true});return props.shortsPrefetch?props.shortsPrefetch("mp4",id,options,fetcher):fetcher(id,options)},
  selectCandidates: selectMp4PlaybackCandidates,
  onFailure: error => kazuReportError(error, {operation:"media", page:"watch"}),
  onChange: next => {
    if (next.key !== state.value.key || !next.src) disposePair();
    state.value = next;
  },
});
U([() => props.videoId, refresh], ([id], _previous, onCleanup) => {
  quality.value = loadMp4Quality();
  void session.start(id, quality.value);
  const timer = setInterval(() => {
    if (state.value.audioSrc) pair?.inspect();
    else observePlayback(player.value);
    session.tick();
  }, 500);
  onCleanup(() => { clearInterval(timer); disposePair(); session.cancel(); });
}, {immediate:true});
U([() => state.value.key, player, audioPlayer], ([key,video,audio]) => {
  if (!state.value.audioSrc || !video || !audio ||
      Number(video.getAttribute("data-mp4-key")) !== key ||
      Number(audio.getAttribute("data-mp4-key")) !== key) return;
  if (pair && pairIdentity?.key === key && pairIdentity.video === video && pairIdentity.audio === audio) return;
  disposePair();
  const isCurrent = () => state.value.key === key && !!state.value.audioSrc && player.value === video && audioPlayer.value === audio;
  const getPercent = () => {
    const v = getMp4BufferedPercent(video,true), a = getMp4BufferedPercent(audio,true);
    return v === null || a === null ? null : Math.min(v,a);
  };
  try {
    const binding = createMp4PairBinding({
      video,audio,videoUrl:state.value.src,audioUrl:state.value.audioSrc,createSyncPlayback:Dy,isCurrent,getPercent,
      onEvent: (type,percent) => session.event(key,type,percent),autoplay:(props.sequencePlayback||Qu()),onEnded:()=>{if(isCurrent())finishPlayback();},
    });
    if (!isCurrent()) { binding.dispose(); return; }
    pair = binding;
    pairIdentity = {key,video,audio};
    if ((props.sequencePlayback||Qu())) binding.play();
    else binding.inspect();
  } catch {
    if (isCurrent()) session.event(key,"error");
  }
}, {flush:"post"});
function retry() { refresh.value += 1; }
function current(event) {
  const element = event.currentTarget;
  return element === player.value && Number(element?.getAttribute("data-mp4-key")) === state.value.key;
}
function send(type, event) {
  if (!current(event) || state.value.audioSrc) return;
  session.event(state.value.key, type, getMp4BufferedPercent(event.currentTarget, true));
}
function mediaProgress(event) { send("progress",event); }
function observePlayback(element) {
  if (state.value.audioSrc || !element || Number(element.getAttribute("data-mp4-key")) !== state.value.key) return;
  session.observe(state.value.key, element, getMp4BufferedPercent(element, true));
}
function mediaUpdate(event) {
  if (current(event)) observePlayback(event.currentTarget);
}
function mediaReady(event) { send("ready",event); }
function mediaPlaying(event) { send("playing",event); }
function mediaWaiting(event) {
  if (!current(event)) return;
  const element = event.currentTarget;
  if (!element.seeking && element.readyState >= 3) return;
  if (!element.paused || state.value.phase === "media") send("waiting",event);
}
function mediaStalled(event) {
  if (!current(event)) return;
  // "stalled" is a network event, not proof playback itself has stopped.
  observePlayback(event.currentTarget);
  if (!event.currentTarget.paused && event.currentTarget.readyState < 3) mediaWaiting(event);
}
function mediaPaused(event) {
  if (current(event) && event.currentTarget.readyState >= 2) send("pause",event);
}
function mediaError(event) { if (!current(event) || state.value.audioSrc) return; const code = Number(event.currentTarget?.error?.code); if (code === 1) return; send(({2:"media-network",3:"media-decode",4:"media-unsupported"})[code] || "error",event); }
function playNow() {
  const element = player.value, key = state.value.key;
  if (!element || !state.value.src) return;
  if (state.value.audioSrc) { pair?.play(); return; }
  session.event(key,"play",getMp4BufferedPercent(element,true));
  try {
    Promise.resolve(element.play()).catch(error => {
      if (player.value !== element || state.value.key !== key) return;
      if (error?.name === "NotAllowedError") {
        if (element.paused) session.event(key,"manual",getMp4BufferedPercent(element,true));
      }
      else if (error?.name !== "AbortError") session.event(key,"error");
    });
  } catch { session.event(key,"error"); }
}
function metadataReady(event) {
  if (!current(event) || state.value.audioSrc) return;
  send("metadata",event);
  if (!(props.sequencePlayback||Qu())) send("ready",event);
  else if (event.currentTarget.paused && state.value.phase === "media") playNow();
}
function mediaCanPlay(event) {
  if (!current(event)) return;
  if (state.value.phase === "manual") { mediaUpdate(event); return; }
  mediaReady(event);
}
function ended(event) {
  if (!current(event) || state.value.audioSrc) return;
  finishPlayback();
}
function finishPlayback() {
  _v(props.videoId);
  emit("ended");
  if (!(props.sequencePlayback||Qu()) || !window.__autoplayDurationFilter?.enabled) return;
  const id = vv(props.videoId, {
    onNoSuitableVideo: () => emit("autoplay-no-suitable-video"),
  });
  if (id) emit("play-autoplay-candidate", { id });
}
return () => {
const s=state.value;
return X("div",{style:"position:relative;aspect-ratio:16/9;background:#000;color:#fff;display:grid;place-items:center;overflow:hidden"},s.phase==="request"?[
X(cv,{key:"loading"},{default:()=>[X("span",{style:"position:relative;z-index:2;color:#fff;font-size:15px;font-weight:600;text-align:center"},"MP4（"+(quality.value==="auto"?"自動":quality.value)+"）配信URLを取得中… "+s.elapsed+"秒"),X("small",{style:"color:#fff;text-align:center"},kazuMp4RequestLabel(s.requestPhase)+"・v2.2.102"),X("button",{type:"button",style:"pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer",onClick:retry},"取得し直す")]})
]:s.phase==="error"?[
X("div",{key:"error",role:"alert",style:"padding:16px;text-align:center"},[X("p",null,s.error),X("button",{type:"button",style:"pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer",onClick:retry},"再取得")])
]:s.src?[
X("video",{ref:player,key:s.key,"data-mp4-key":s.key,src:s.audioSrc?undefined:s.src,controls:true,playsinline:true,autoplay:!s.audioSrc&&(props.sequencePlayback||Qu()),preload:s.audioSrc||(props.sequencePlayback||Qu())?"auto":"metadata",style:"width:100%;height:100%;object-fit:contain",onLoadedmetadata:metadataReady,onDurationchange:mediaUpdate,onProgress:mediaProgress,onLoadeddata:mediaUpdate,onTimeupdate:mediaUpdate,onCanplay:mediaCanPlay,onPlaying:mediaPlaying,onWaiting:mediaWaiting,onStalled:mediaStalled,onSeeking:mediaWaiting,onSeeked:mediaCanPlay,onPause:mediaPaused,onError:mediaError,onEnded:ended}),
s.audioSrc?X("audio",{ref:audioPlayer,key:"audio-"+s.key,"data-mp4-key":s.key,preload:"auto",style:"display:none","aria-hidden":"true"}):null,
s.phase!=="manual"&&!s.hasPlayed&&s.phase!=="ready"?X(cv,{key:"media-loading",overlay:true,style:"pointer-events:none"},{default:()=>[X("small",{style:"color:#fff"},"候補 "+s.index+"/"+s.count+"・"+s.elapsed+"秒"),X("button",{type:"button",style:"pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer",onClick:playNow},"再生する"),X("button",{type:"button",style:"pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer",onClick:retry},"再取得")]}):s.phase==="manual"?X("div",{key:"overlay",style:"position:absolute;inset:0;z-index:2;display:grid;place-items:center;pointer-events:none"},[X("div",{role:"status",style:"display:grid;gap:8px;justify-items:center;padding:12px 20px;background:rgba(0,0,0,.75);color:#fff;border-radius:12px;font-size:14px;font-variant-numeric:tabular-nums"},[X("span",null,"再生ボタンを押してください"),X("button",{type:"button",style:"pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer",onClick:playNow},"再生する"),X("button",{type:"button",style:"pointer-events:auto;border:1px solid #ffffff70;background:#fff;color:#111;border-radius:8px;padding:7px 14px;font:inherit;cursor:pointer",onClick:retry},"再取得")])]):null
]:[]);
};}};
var Tx={class:`video-wrapper`},Ex=Tp({__name:`StreamPlayer`,props:{videoId:{type:String,required:!0},videoTitle:{type:String,default:``},videoArtist:{type:String,default:``},videoThumbnail:{type:String,default:``},streamType:{type:String,default:``},shortsMode:{type:Boolean,default:false},sequencePlayback:{type:Boolean,default:false},shortsPrefetch:{type:Function,default:null}},emits:[`ended`,`play-autoplay-candidate`,`autoplay-no-suitable-video`],setup(e,{emit:t}){let n=e,r=t;function i(){return ["1","2","3","mp4"].includes(n.streamType)?n.streamType:Xu()}function syncDefaultStreamType(event){if(n.streamType)return;const mode=event?.detail?.mode;a.value=["1","2","3","mp4"].includes(mode)?mode:i()}function syncStoredStreamType(event){if(event.key==="defaultPlaybackMode"||event.key===null)syncDefaultStreamType()}let a=V(i()),o=qt(null),s=qt(null);function c(e){a.value===`1`&&(o.value=e?.video||null,s.value=e?.visibilityTarget||null)}function l(e){a.value===`2`&&(o.value=e,s.value=null)}console.log(`[StreamPlayer] setup`,{propStreamType:n.streamType,initial:a.value});function u(e){r(`ended`,e)}function d({id:e}){e&&r(`play-autoplay-candidate`,{id:e})}function f(){r(`autoplay-no-suitable-video`)}return xr(()=>{window.addEventListener("kazu-playback-mode-changed",syncDefaultStreamType);window.addEventListener("storage",syncStoredStreamType);if(!n.streamType)a.value=i()}),wr(()=>{window.removeEventListener("kazu-playback-mode-changed",syncDefaultStreamType);window.removeEventListener("storage",syncStoredStreamType)}),U(()=>n.streamType,()=>{a.value=i()}),U(a,e=>{o.value=null,s.value=null,console.log(`[StreamPlayer] currentStreamType changed`,{val:e})},{flush:`sync`}),(t,n)=>(K(),q(`div`,Tx,[a.value===`2`||a.value===`1`&&o.value?(K(),J(nv,{key:`${e.videoId}:${a.value}`,video:o.value,"visibility-target":s.value,thumbnail:a.value===`2`?e.videoThumbnail:``},null,8,[`video`,`visibility-target`,`thumbnail`])):Q(``,!0),Y(`div`,{class:R({"player-surface":a.value===`1`||a.value===`2`||a.value===`mp4`})},[a.value===`1`?(K(),J(zv,{key:0,videoId:e.videoId,videoTitle:e.videoTitle,shortsMode:e.shortsMode,sequencePlayback:e.sequencePlayback,shortsPrefetch:e.shortsPrefetch,onAmbientSource:c,onEnded:u,onPlayAutoplayCandidate:d,onAutoplayNoSuitableVideo:f},null,8,[`videoId`,`videoTitle`,`shortsMode`,`shortsPrefetch`,`sequencePlayback`])):a.value===`2`?(K(),J(Xb,{key:1,videoId:e.videoId,videoTitle:e.videoTitle,videoArtist:e.videoArtist,videoThumbnail:e.videoThumbnail,sequencePlayback:e.sequencePlayback,shortsPrefetch:e.shortsPrefetch,onVideoElement:l,onEnded:u,onPlayAutoplayCandidate:d,onAutoplayNoSuitableVideo:f},null,8,[`videoId`,`videoTitle`,`videoArtist`,`videoThumbnail`,`shortsPrefetch`,`sequencePlayback`])):a.value===`3`?(K(),J(wx,{key:2,videoId:e.videoId,onEnded:u},null,8,[`videoId`])):a.value===`mp4`?(K(),J(KazuStreamMp4,{key:3,videoId:e.videoId,sequencePlayback:e.sequencePlayback,shortsPrefetch:e.shortsPrefetch,onEnded:u,onPlayAutoplayCandidate:d,onAutoplayNoSuitableVideo:f},null,8,[`videoId`,`shortsPrefetch`,`sequencePlayback`])):Q(``,!0)],2)]))}},[[`__scopeId`,`data-v-90745410`]]),Dx={name:`StreamTypeDropdown`,props:{resolvedStreamType:{type:String,default:``},isOpen:{type:Boolean,default:!1}},emits:[`toggle`,`select`],computed:{labelText(){return this.resolvedStreamType?this.resolvedStreamType===`1`?`ブロックされた場合はこちら`:this.resolvedStreamType===`2`?`再生モード：タイプ２`:this.resolvedStreamType===`mp4`?`再生モード：MP4`:`再生出来ない場合`:`再生出来ない場合`}},methods:{onToggle(){this.$emit(`toggle`)},select(e){this.$emit(`select`,e)}}},Ox=[`aria-expanded`],kx={class:`custom-dropdown-label`},Ax={key:0,class:`custom-dropdown-menu`};function jx(e,t,n,r,i,a){return K(),q(`div`,{class:`custom-dropdown`,onClick:t[2]||=(...e)=>a.onToggle&&a.onToggle(...e),"aria-expanded":n.isOpen?`true`:`false`},[Y(`span`,kx,[Z(z(a.labelText)+` `,1),t[3]||=Y(`span`,{class:`dropdown-ending`},`▼`,-1)]),n.isOpen?(K(),q(`div`,Ax,[Y(`div`,{class:`custom-dropdown-item`,onClick:t[0]||=fs(e=>a.select(`1`),[`stop`])},`通常`),Y(`div`,{class:`custom-dropdown-item`,onClick:t[1]||=fs(e=>a.select(`2`),[`stop`]),style:{color:`red`}},`再生できない場合こちら`),Y(`div`,{class:`custom-dropdown-item`,onClick:fs(()=>a.select(`mp4`),[`stop`])},`MP4モード`)])):Q(``,!0)],8,Ox)}var Mx=Tp(Dx,[[`render`,jx],[`__scopeId`,`data-v-24aa9b1a`]]),Nx={name:`VideoDescription`,props:{descriptionRun0:{type:String,default:``},descriptionRun1:{type:String,default:``},formattedDescription:{type:String,default:``},showFull:{type:Boolean,default:!1}},emits:[`toggle`],data(){return{localShowFull:this.showFull,scrollAnimationFrame:null}},watch:{showFull(e){this.localShowFull=e}},beforeUnmount(){this.scrollAnimationFrame!==null&&cancelAnimationFrame(this.scrollAnimationFrame)},methods:{toggle(){this.localShowFull=!this.localShowFull,this.$emit(`toggle`,this.localShowFull),this.$nextTick(()=>{if(!this.localShowFull){let e=this.$refs.descTop;this.scrollToDescription(e)}})},scrollToDescription(e){if(!e)return;this.scrollAnimationFrame!==null&&cancelAnimationFrame(this.scrollAnimationFrame);let t=window.scrollY,n=e.getBoundingClientRect(),r=Math.max(0,document.documentElement.scrollHeight-window.innerHeight),i=Math.min(r,Math.max(0,t+n.top)),a=i-t;if(window.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches||Math.abs(a)<1){window.scrollTo(0,i),this.scrollAnimationFrame=null;return}let o=Math.min(800,Math.max(300,Math.abs(a)/.8)),s=performance.now(),c=e=>{let n=Math.min(1,(e-s)/o),r=(1-Math.cos(Math.PI*n))/2;window.scrollTo(0,t+a*r),this.scrollAnimationFrame=n<1?requestAnimationFrame(c):null};this.scrollAnimationFrame=requestAnimationFrame(c)}}},Px={class:`video-description`,ref:`descTop`},Fx={key:0,class:`description-preview`},Ix={key:0},Lx={key:1},Rx=[`innerHTML`];function zx(e,t,n,r,i,a){return K(),q(`div`,Px,[i.localShowFull?(K(),q(`div`,{key:1,class:`description-full`,innerHTML:n.formattedDescription},null,8,Rx)):(K(),q(`div`,Fx,[n.descriptionRun0?(K(),q(`p`,Ix,z(n.descriptionRun0),1)):Q(``,!0),n.descriptionRun1?(K(),q(`p`,Lx,z(n.descriptionRun1),1)):Q(``,!0)])),Y(`span`,{class:`description-toggle`,role:`button`,tabindex:`0`,onClick:t[0]||=(...e)=>a.toggle&&a.toggle(...e),onKeydown:[t[1]||=ms((...e)=>a.toggle&&a.toggle(...e),[`enter`]),t[2]||=ms(fs((...e)=>a.toggle&&a.toggle(...e),[`prevent`]),[`space`])]},z(i.localShowFull?`一部を表示`:`...もっと見る`),33)],512)}var Bx=Tp(Nx,[[`render`,zx],[`__scopeId`,`data-v-02963c36`]]),Vx={name:`RelatedList`,components:{PlaylistComponent:f_},props:{relatedVideos:{type:Array,default:()=>[]},playlistId:{type:[String,null],default:null},currentVideoId:{type:String,default:``},loadingMore:{type:Boolean,default:!1}},data(){return{lastItem:null,observer:null}},mounted(){this.observeLastItem()},beforeUnmount(){this.observer&&this.observer.disconnect()},watch:{relatedVideos(){this.$nextTick(()=>{this.observeLastItem()})}},methods:{rLink(e){return e.type===`playlist`?`/watch?v=${e.videoId}&list=${e.replaylistId}`:e.replaylistId&&this.playlistId&&e.replaylistId===this.playlistId?`/watch?v=${e.videoId}&list=${this.playlistId}`:`/watch?v=${e.videoId}`},observeLastItem(){this.observer&&this.observer.disconnect(),this.lastItem&&(this.observer=new IntersectionObserver(e=>{e[0].isIntersecting&&this.$emit(`load-more`)}),this.observer.observe(this.lastItem))}}},Hx={key:0,class:`related-section`},Ux={class:`related-list`},Wx=[`data-video-id`],Gx={class:`thumb-wrapper`},Kx=[`src`,`alt`],qx={class:`video-info`},Jx=[`title`],Yx={class:`video-metadata`},Xx={style:{display:`flex`,"align-items":`center`},class:`one-line re-actername`},Zx={key:0,xmlns:`http://www.w3.org/2000/svg`,height:`12`,viewBox:`0 0 12 12`,width:`12`,focusable:`false`,"aria-hidden":`true`,style:{"padding-left":`5px`,"pointer-events":`none`,display:`inherit`}},Qx={key:0},$x={key:1,class:`dot`},eS={key:0,class:`badge-display`},tS={key:2,class:`loading-more`};function nS(e,t,n,r,i,a){let o=jr(`PlaylistComponent`),s=jr(`router-link`);return n.playlistId||n.relatedVideos.length?(K(),q(`aside`,Hx,[n.playlistId?(K(),J(o,{key:0,displayType:`watch`,playlistId:n.playlistId,playVideoId:n.currentVideoId,onNextVideo:t[0]||=t=>e.$emit(`playlist-next-video`,t)},null,8,[`playlistId`,`playVideoId`])):Q(``,!0),n.relatedVideos.length?(K(),q(G,{key:1},[t[2]||=Y(`h3`,{class:`related-title`},`関連動画`,-1),Y(`ul`,Ux,[(K(!0),q(G,null,W(n.relatedVideos,(e,r)=>(K(),q(`li`,{key:`${e.type}:${e.videoId}:${e.replaylistId||``}`,ref_for:!0,ref:e=>{r===n.relatedVideos.length-1&&(i.lastItem=e)},class:`related-item`,"data-video-id":e.videoId},[e.videoId?(K(),J(s,{key:0,to:a.rLink(e),class:`page-link`},{default:Mn(()=>[Y(`div`,Gx,[Y(`img`,{src:kazuRelatedWebpSource(e),alt:e.title,class:`thumb-img`,loading:`lazy`,decoding:`async`,onLoad:t=>kazuRelatedWebpLoad(t,e),onError:t=>kazuRelatedWebpError(t,e)},null,8,Kx),e.duration?(K(),q(`span`,{key:0,class:R([`duration-badge`,{"badge-live":e.badge&&e.badge.toLowerCase().includes(`ライブ`)}])},z(e.duration),3)):Q(``,!0)])]),_:2},1032,[`to`])):Q(``,!0),e.videoId?(K(),J(s,{key:1,to:a.rLink(e),class:`page-link`},{default:Mn(()=>[Y(`div`,qx,[Y(`span`,{class:`video-title-related`,title:e.title},z(e.title),9,Jx),Y(`div`,Yx,[Y(`div`,Xx,[Z(z(e.metadataRow1),1),e.verifiedIcon===`CHECK_CIRCLE_FILLED`?(K(),q(`svg`,Zx,[...t[1]||=[Y(`path`,{fill:`#888`,d:`M6 0.5C2.962 0.5 0.5 2.962 0.5 6s2.462 5.5 5.5 5.5 5.5 -2.462 5.5 -5.5S9.037 0.5 6 0.5m2.853 3.647a0.5 0.5 0 0 1 0 0.707L5 8.707l-1.853 -1.853a0.5 0.5 0 1 1 0.707 -0.707L5 7.293l3.147 -3.147a0.5 0.5 0 0 1 0.707 0`},null,-1)]])):Q(``,!0)]),e.metadataRow2Part1&&e.metadataRow2Part1.replace(/\s+/g,``)!==`本日更新`?(K(),q(`span`,Qx,z(e.metadataRow2Part1.replace(/\s+/g,``)===`再生リストの全体を見る`?`再生リスト`:e.metadataRow2Part1.replace(/\s+/g,``)),1)):Q(``,!0),e.metadataRow2Part2&&e.metadataRow2Part2.replace(/\s+/g,``)?(K(),q(`span`,$x,`・`)):Q(``,!0),Z(z(e.metadataRow2Part2?e.metadataRow2Part2.replace(/\s+/g,``):``),1)]),e.badge&&e.badge!==null?(K(),q(`span`,eS,z(e.badge),1)):Q(``,!0)])]),_:2},1032,[`to`])):Q(``,!0)],8,Wx))),128))])],64)):Q(``,!0),n.loadingMore?(K(),J(KazuSkeleton,{key:"related-more",variant:"rows",count:2,label:"関連動画をさらに読み込んでいます"},null,0)):Q(``,!0)])):Q(``,!0)}var rS=Tp(Vx,[[`render`,nS],[`__scopeId`,`data-v-3f7c786d`]]),iS={name:`AutoplayNotification`,props:{message:{type:String,default:``}}},aS={class:`autoplay-notification`},oS={class:`notification-text`};function sS(e,t,n,r,i,a){return K(),q(`div`,aS,[Y(`span`,oS,z(n.message),1),Y(`button`,{class:`notification-close`,onClick:t[0]||=t=>e.$emit(`close`)},`×`)])}var cS=Tp(iS,[[`render`,sS],[`__scopeId`,`data-v-640c67c1`]]),lS={class:`playlist-modal`},uS={class:`existing-list`},dS={key:0},fS=[`onClick`],pS=[`src`],mS={style:{color:`var(--normal-text)`},class:`pl-name`},hS={style:{color:`var(--normal-text)`},class:`pl-count`},gS={class:`create-new`},_S=[`disabled`],vS=Tp({__name:`PlaylistModal`,props:{video:{type:Object,required:!0}},emits:[`close`,`added`],setup(e,{emit:t}){let n=e,r=t,i=V([]),a=V(``);async function o(){i.value=await sg()}xr(o);async function s(e){try{await cg(e,n.video),r(`added`,{playlistId:e}),l()}catch(e){console.error(e)}}async function c(){try{let e=await og(a.value,n.video.thumbnail);await cg(e.id,n.video),r(`added`,{playlistId:e.id}),l()}catch(e){console.error(e)}}function l(){r(`close`)}return(e,t)=>(K(),q(`div`,{class:`playlist-modal-backdrop`,onClick:fs(l,[`self`])},[Y(`div`,lS,[t[2]||=Y(`h3`,null,`プレイリストに追加`,-1),Y(`div`,uS,[i.value.length===0?(K(),q(`p`,dS,`既存のプレイリストがありません。新規作成してください。`)):Q(``,!0),Y(`ul`,null,[(K(!0),q(G,null,W(i.value,e=>(K(),q(`li`,{key:e.id},[Y(`button`,{class:`pl-item`,onClick:t=>s(e.id)},[e.thumbnail?(K(),q(`img`,{key:0,src:e.thumbnail,class:`pl-thumb`},null,8,pS)):Q(``,!0),Y(`span`,mS,z(e.name),1),Y(`span`,hS,`(`+z(e.items?.length||0)+`)`,1)],8,fS)]))),128))])]),Y(`div`,gS,[t[1]||=Y(`h4`,null,`新規作成`,-1),Nn(Y(`input`,{"onUpdate:modelValue":t[0]||=e=>a.value=e,placeholder:`プレイリスト名`},null,512),[[ns,a.value]]),Y(`button`,{onClick:c,disabled:!a.value},`作成して追加`,8,_S)]),Y(`button`,{class:`close-btn`,onClick:l},`閉じる`)])]))}},[[`__scopeId`,`data-v-a2c3bd76`]]),yS={class:`collab-modal`,role:`dialog`,"aria-modal":`true`},bS={class:`collab-list`},xS=[`src`],SS={class:`collab-meta`},CS={class:`collab-name`},wS={class:`collab-sub`},TS=[`aria-label`],ES=[`src`],DS={class:`collab-meta`},OS={class:`collab-name`},kS={class:`collab-sub`},AS=Tp({__name:`CollaboratorsPopup`,props:{collaborators:{type:Array,default:()=>[]}},emits:[`close`],setup(e,{emit:t}){let n=t;function r(){n(`close`)}function i(e){e.target.src=`https://via.placeholder.com/48?text=?`}return(t,n)=>{let a=jr(`router-link`);return K(),q(`div`,{class:`collab-overlay`,onClick:fs(r,[`self`])},[Y(`div`,yS,[Y(`button`,{class:`collab-close`,onClick:r,"aria-label":`閉じる`},`✕`),n[2]||=Y(`h2`,{class:`collab-title`},`コラボレーター`,-1),Y(`ul`,bS,[(K(!0),q(G,null,W(e.collaborators,(e,t)=>(K(),q(`li`,{key:e.id||t,class:`collab-item`},[e.channelId?(K(),J(a,{key:0,to:`/channel/${e.channelId}`,class:`collab-link`,onClick:r,"aria-label":e.name?`チャンネル ${e.name} を開く`:`チャンネルを開く`},{default:Mn(()=>[Y(`img`,{src:e.thumbnail||``,class:`collab-thumb`,alt:`コラボチャンネルのサムネイル`,onError:n[0]||=e=>i(e)},null,40,xS),Y(`div`,SS,[Y(`div`,CS,z(e.name||`情報なし`),1),Y(`div`,wS,z(e.subtitle||e.subscribers||``),1)])]),_:2},1032,[`to`,`aria-label`])):(K(),q(`div`,{key:1,class:`collab-link`,tabindex:`0`,role:`group`,"aria-label":e.name||`情報なし`},[Y(`img`,{src:e.thumbnail||``,class:`collab-thumb`,alt:`コラボチャンネルのサムネイル`,onError:n[1]||=e=>i(e)},null,40,ES),Y(`div`,DS,[Y(`div`,OS,z(e.name||`情報なし`),1),Y(`div`,kS,z(e.subtitle||e.subscribers||``),1)])],8,TS))]))),128))])])])}}},[[`__scopeId`,`data-v-fb994ad8`]]),jS=`subscriptions_v1`;function MS(){try{let e=localStorage.getItem(jS);return e?JSON.parse(e):[]}catch(e){return console.error(`subscriptionManager: read error`,e),[]}}function NS(e){try{localStorage.setItem(jS,JSON.stringify(e))}catch(e){console.error(`subscriptionManager: write error`,e)}}function PS(){return MS()}function FS(e){return e?MS().some(t=>t.id===e):!1}function IS({id:e,name:t,icon:n}){if(!e)return;let r=MS();if(!r.find(t=>t.id===e)){r.push({id:e,name:t||``,icon:n||``,addedAt:Date.now()}),NS(r);try{window.dispatchEvent(new CustomEvent(`subscriptions-changed`))}catch{}}}function LS(e){if(e){NS(MS().filter(t=>t.id!==e));try{window.dispatchEvent(new CustomEvent(`subscriptions-changed`))}catch{}}}async function RS(e){if(!e)return null;try{if(typeof e==`string`&&e.startsWith(`data:`))return e;if(typeof e!=`string`||!e.startsWith(`http://`)&&!e.startsWith(`https://`))return null;let t=await fetch(_f(e));if(!t.ok)return null;let n=await t.blob();return await new Promise(e=>{let t=new FileReader;t.onloadend=()=>e(t.result),t.readAsDataURL(n)})}catch(e){return console.warn(`fetchImageAsBase64 error`,e),null}}var zS={getSubscriptions:PS,isSubscribed:FS,addSubscription:IS,removeSubscription:LS,fetchImageAsBase64:RS},BS={components:{PlayerLoading:cv,PlaylistComponent:f_,Comment:J_,StreamPlayer:Ex,StreamTypeDropdown:Mx,VideoDescription:Bx,RelatedList:rS,AutoplayNotification:cS,PlaylistModal:vS,CollaboratorsPopup:AS},props:{videoId:{type:String,required:!0},streamType:{type:String,default:``}},data(){return{video:null,error:null,hoverId:null,showFullDescription:!1,localStreamType:Xu(),isDropdownOpen:!1,_autoplayTimer:null,_autoplayDecisionTimer:null,showAutoplayNotification:!1,autoplayNotificationMessage:``,showPlaylistModal:!1,nextContinuationToken:null,loadingMore:!1,subscribedLocal:!1,showCollaboratorsPopup:!1,videoRequestSequence:0,relatedRequestSequence:0,nextPlaylistVideoId:``}},computed:{playlistId(){return this.$route.query.list},resolvedStreamType(){return this.streamType||this.localStreamType},viewCount(){return this.video?.views||`情報なし`},title(){return this.video?.title||`情報なし`},relativeDate(){return this.video?.relativeDate||``},likeCount(){return this.video?.likes||`情報なし`},extended_title(){return this.video?.extended_superTitle||``},subscriberCount(){return this.video?.author?.subscribers||`情報なし`},authorId(){return this.video?.author?.id||`情報なし`},authorName(){let e=this.video?.author;if(!e)return`情報なし`;let t=e.name||`情報なし`;return e.collaborator&&Array.isArray(e.collaborators)&&e.collaborators.length>1?`${t}、他${e.collaborators.length-1}チャンネル`:t},authorBadge(){return this.video?.extended_badges?.[0]?.metadataBadgeRenderer?.icon?.iconType||``},authorThumbnailUrl(){let e=this.video?.author;return e?e.collaborator&&Array.isArray(e.collaborators)&&e.collaborators.length>0?e.collaborators[0].thumbnail||e.thumbnail||`情報なし`:e.thumbnail||`情報なし`:`情報なし`},isSubscribedComputed(){return zS.isSubscribed(this.authorId)},descriptionText(){return this.video?.description?.text||`情報なし`},formattedDescription(){return(this.video?.description?.text||`この動画には説明が追加されていません。`).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/\n/g,`<br>`)},shouldShowToggle(){return this.descriptionRun3?.trim()!==``},descriptionRun0(){return this.video?.description?.run0||`情報なし`},descriptionRun1(){return this.video?.description?.run1||``},descriptionRun2(){return this.video?.description?.run2||``},descriptionRun3(){return this.video?.description?.run3||``},relatedVideos(){return(this.video?.[`Related-videos`]?.relatedVideos||[]).map(e=>e.type===`playlist`?{type:e.type,base64imge:kazuVideoWebpSource(e),thumbnails:e.thumbnails,badge:``,title:e.title||``,metadataRow1:`再生リスト`,metadataRow2Part1:``,metadataRow2Part2:``,videoId:e.videoId||``,replaylistId:e.playlistId||``,duration:0,verifiedIcon:null}:{type:e.type,base64imge:kazuVideoWebpSource(e),thumbnails:e.thumbnails,badge:e.badge||``,title:e.title||``,metadataRow1:e.channelName||``,metadataRow2Part1:e.viewCountText||``,metadataRow2Part2:e.publishedTimeText||``,videoId:e.videoId||``,replaylistId:``,duration:e.duration||0,verifiedIcon:e.verifiedIcon||null})}},methods:{async toggleSubscribe(){try{let e=this.authorId;if(console.debug(`toggleSubscribe clicked`,{id:e,subscribedBefore:zS.isSubscribed(e)}),!e||e===`情報なし`)return;if(zS.isSubscribed(e)){zS.removeSubscription(e),this.subscribedLocal=!1;try{window.dispatchEvent(new CustomEvent(`subscriptions-changed`))}catch{}console.debug(`after remove, subscriptions`,zS.getSubscriptions()),this.autoplayNotificationMessage=`チャンネル登録を解除しました`,this.showAutoplayNotification=!0,setTimeout(()=>this.showAutoplayNotification=!1,2e3)}else{let t=this.authorThumbnailUrl&&this.authorThumbnailUrl!==`情報なし`?this.authorThumbnailUrl:null,n=this.video?.author||{},r=n.name||n.collaborator&&Array.isArray(n.collaborators)&&n.collaborators[0]?.name||this.authorName;zS.addSubscription({id:e,name:r,icon:t}),this.subscribedLocal=!0;try{window.dispatchEvent(new CustomEvent(`subscriptions-changed`))}catch{}console.debug(`after add, subscriptions`,zS.getSubscriptions()),this.autoplayNotificationMessage=`チャンネルを登録しました`,this.showAutoplayNotification=!0,setTimeout(()=>this.showAutoplayNotification=!1,2e3),(async()=>{try{let t=await zS.fetchImageAsBase64(this.authorThumbnailUrl);t?zS.updateSubscription(e,{icon:t}):this.authorThumbnailUrl&&this.authorThumbnailUrl!==`情報なし`&&zS.updateSubscription(e,{icon:this.authorThumbnailUrl})}catch(e){console.warn(`icon fetch failed`,e)}})()}setTimeout(()=>{try{this.subscribedLocal=zS.isSubscribed(this.authorId)}catch{}},50)}catch(e){console.error(`toggleSubscribe error`,e)}},onStreamTypeChange(){Yu(this.localStreamType)},onPlayerEnded(){try{try{this._autoplayTimer&&=(clearTimeout(this._autoplayTimer),null)}catch{}try{this._autoplayDecisionTimer&&=(clearTimeout(this._autoplayDecisionTimer),null)}catch{}if(!Qu())return;this._autoplayDecisionTimer=setTimeout(()=>{try{if(!Qu())return;let e=(()=>{try{return sessionStorage.getItem(`yt_autoplay_lock`)}catch{return null}})();if(e)try{let t=JSON.parse(e);if(t&&t.expires&&Date.now()<t.expires)return}catch{}if((window.__autoplayDurationFilter||{enabled:!1}).enabled&&!this.$route.query.list)return;this._autoplayTimer=setTimeout(()=>{if(!Qu())return;let e=this.$route.query.list;if(e){if(!this.nextPlaylistVideoId)return;this.$router.push({path:`/watch`,query:{v:this.nextPlaylistVideoId,list:e,autoplay:`1`}});return}let t=this.relatedVideos&&this.relatedVideos.length?this.relatedVideos[0]:null;if(t&&t.videoId){let e={v:t.videoId,autoplay:`1`};t.replaylistId&&t.replaylistId.length>0&&(e.list=t.replaylistId),this.$router.push({path:`/watch`,query:e})}},3e3)}catch(e){console.error(`autoplay decision error`,e)}},300)}catch(e){console.error(`onPlayerEnded error`,e)}},onPlayAutoplayCandidate({id:e}){try{if(!Qu())return;let t=this.$route.query.list;if(t&&!this.nextPlaylistVideoId)return;let n=t?this.nextPlaylistVideoId:e;if(!n)return;try{let e={target:n,expires:Date.now()+5e3};sessionStorage.setItem(`yt_autoplay_lock`,JSON.stringify(e))}catch{}try{this._autoplayDecisionTimer&&=(clearTimeout(this._autoplayDecisionTimer),null)}catch{}try{this._autoplayTimer&&=(clearTimeout(this._autoplayTimer),null)}catch{}let r={v:n};t&&(r.list=t),this.$router.push({path:`/watch`,query:r})}catch(e){console.error(`onPlayAutoplayCandidate error`,e)}},onPlaylistNextVideo(e){this.nextPlaylistVideoId=e||``},onAutoplayNoSuitableVideo(){if(!this.$route.query.list)try{let e=window.__autoplayDurationFilter||{enabled:!1,minutes:4};this.autoplayNotificationMessage=`指定条件（${e.minutes}分以下）に合う関連動画がないため、自動再生をストップしました。`,this.showAutoplayNotification=!0,setTimeout(()=>{this.showAutoplayNotification=!1},5e3)}catch(e){console.error(`onAutoplayNoSuitableVideo error:`,e)}},openPlaylistModal(){this.showPlaylistModal=!0},closePlaylistModal(){this.showPlaylistModal=!1},onPlaylistAdded({playlistId:e}){try{this.autoplayNotificationMessage=`プレイリストに追加しました`,this.showAutoplayNotification=!0,setTimeout(()=>this.showAutoplayNotification=!1,2e3)}catch{}this.closePlaylistModal()},async fetchVideoData(e){let t=++this.videoRequestSequence;if(this.relatedRequestSequence+=1,this.loadingMore=!1,this.nextContinuationToken=null,!e)this.video=null,this.error=`動画IDが指定されていません。`;else try{this.video=null,this.error=null;let n=await mp(e,{depth:2,retries:3,timeout:15e3});if(t!==this.videoRequestSequence||e!==this.videoId)return;this.video=n,this.nextContinuationToken=n[`Related-videos`]?.nextContinuationToken||null;try{this.subscribedLocal=zS.isSubscribed(this.authorId)}catch(e){console.warn(`subscribed sync error`,e)}try{if(await Zh({id:n.id,title:n.title,views:n.views,author:n.author,description:n.description,thumbnail:kazuVideoWebpSource({...n,videoId:e})}),t!==this.videoRequestSequence||e!==this.videoId)return}catch(e){console.warn(`Failed to save to history:`,e)}if(t!==this.videoRequestSequence||e!==this.videoId)return;n[`Related-videos`]&&Array.isArray(n[`Related-videos`].relatedVideos)&&n[`Related-videos`].relatedVideos.length!==0||(this.error=`関連動画が見つかりませんでした。再生はそのまま続けられます。別の曲は検索してください。`),this.showCollaboratorsPopup=!1;return}catch(n){if(t!==this.videoRequestSequence||e!==this.videoId)return;console.error(`fetchVideoData error:`,n),this.video=null,this.error=kazuUserErrorMessage(n,"video")}},reloadVideo(){this.fetchVideoData(this.videoId)},getPrimaryThumbnail(e){return kazuNativeWebpUrl(e)},onImageError(e){e.target.style.display=`none`},toggleDescription(){this.showFullDescription=!this.showFullDescription,this.$nextTick(()=>{let e=this.$refs.videoTitle;e?.scrollIntoView&&e.scrollIntoView({behavior:`smooth`,block:`start`})})},toggleDropdown(){this.isDropdownOpen=!this.isDropdownOpen},selectStreamType(e){this.localStreamType=e,this.isDropdownOpen=!1,this.onStreamTypeChange()},async loadMoreRelatedVideos(){if(!this.nextContinuationToken||this.loadingMore)return;let e=this.videoId,t=this.nextContinuationToken,n=++this.relatedRequestSequence;this.loadingMore=!0;try{let r=await mp(e,{token:t,depth:2,retries:3,timeout:15e3});if(n!==this.relatedRequestSequence||e!==this.videoId)return;if(r[`Related-videos`]&&Array.isArray(r[`Related-videos`].relatedVideos)){let e=this.video[`Related-videos`].relatedVideos,t=new Set(e.map(e=>`${e.type||`video`}:${e.videoId}:${e.playlistId||``}`));e.push(...r[`Related-videos`].relatedVideos.filter(e=>{let n=`${e.type||`video`}:${e.videoId}:${e.playlistId||``}`;return!e.videoId||t.has(n)?!1:(t.add(n),!0)})),this.nextContinuationToken=r[`Related-videos`].nextContinuationToken||null}}catch(t){if(n!==this.relatedRequestSequence||e!==this.videoId)return;console.error(`loadMoreRelatedVideos error:`,t)}finally{n===this.relatedRequestSequence&&(this.loadingMore=!1)}},handleClickOutside(e){this.isDropdownOpen&&!this.$el.contains(e.target)&&(this.isDropdownOpen=!1)},handleEscape(e){e.key===`Escape`&&(this.isDropdownOpen=!1)},onSubscriptionsChanged(){try{let e=zS.isSubscribed(this.authorId);console.debug(`subscriptions-changed received on watch page`,{id:this.authorId,subscribed:e}),this.subscribedLocal=e}catch(e){console.warn(`onSubscriptionsChanged error`,e)}},onChannelClick(e){try{let e=this.video?.author;if(e&&e.collaborator&&Array.isArray(e.collaborators)&&e.collaborators.length>0){this.showCollaboratorsPopup=!0;return}if(!this.authorId||this.authorId===`情報なし`)return;this.$router.push({path:`/channel/${this.authorId}`})}catch(e){console.error(`onChannelClick error`,e)}}},mounted(){window.scrollTo(0,0),this._playbackSettingHandler=event=>{const mode=event?.detail?.mode;this.localStreamType=["1","2","3","mp4"].includes(mode)?mode:Xu()},window.addEventListener("kazu-playback-mode-changed",this._playbackSettingHandler),document.addEventListener(`click`,this.handleClickOutside),document.addEventListener(`keydown`,this.handleEscape),window.addEventListener(`subscriptions-changed`,this.onSubscriptionsChanged),this.subscribedLocal=zS.isSubscribed(this.authorId),this._storageHandler=e=>{if(e.key==="defaultPlaybackMode"||e.key===null)this._playbackSettingHandler();if(e.key===`subscriptions_v1`){let t=zS.isSubscribed(this.authorId);console.debug(`storage event on watch page`,{key:e.key,subscribed:t}),this.subscribedLocal=t}},window.addEventListener(`storage`,this._storageHandler)},beforeUnmount(){document.removeEventListener(`click`,this.handleClickOutside),document.removeEventListener(`keydown`,this.handleEscape),window.removeEventListener(`subscriptions-changed`,this.onSubscriptionsChanged),window.removeEventListener(`storage`,this._storageHandler),window.removeEventListener("kazu-playback-mode-changed",this._playbackSettingHandler),this._autoplayTimer&&=(clearTimeout(this._autoplayTimer),null)},watch:{videoId:{immediate:!0,handler(e){this.localStreamType=Xu(),this.showFullDescription=!1;if(this.resolvedStreamType==="mp4"){this.video=null;this.error=null;this.videoRequestSequence+=1;const seq=this.videoRequestSequence;this.$nextTick(()=>{if(this.videoId===e&&seq===this.videoRequestSequence)this.fetchVideoData(e)})}else this.fetchVideoData(e)}},title(e){e&&e!==`情報なし`&&(document.title=e)},authorId(e){this.subscribedLocal=zS.isSubscribed(e)}}},VS={class:`page-container yt-watch-page`},HS={key:0,class:`main-content`},US={class:`main-video-wrapper`},WS={class:`video-info channel-info`},GS=[`src`],KS={class:`channel-text`},qS={key:0,style:{"margin-left":`5px`}},JS={key:1,style:{"margin-left":`5px`}},YS={class:`subscriber-count`},XS={class:`channel-controls`},ZS=[`title`],QS={style:{padding:`10px 10px 0 10px`,"border-radius":`8px`,"background-color":`var(--video-meta-bg)`}},$S={class:`video-meta`},eC={key:0,class:`extended_title`},tC={style:{"padding-top":`10px`,display:`flex`,"align-items":`center`,gap:`8px`}},nC={id:`mainvideo-likeCount`},rC={style:{"padding-top":`2px`,"padding-right":`4px`},width:`20`,height:`20`,xmlns:`http://www.w3.org/2000/svg`,"xmlns:svg":`http://www.w3.org/2000/svg`,preserveAspectRatio:`xMidYMid meet`,transform:`translate3d(0px, 0px, 0px)`},iC={style:{"padding-right":`3px`},width:`20`,height:`20`,xmlns:`http://www.w3.org/2000/svg`,"xmlns:svg":`http://www.w3.org/2000/svg`,display:`inherit`},aC={key:1,class:`main-content watch-loading-state`,"aria-busy":`true`},oC={class:`main-video-wrapper`},sC={key:2,class:`main-content watch-error-state`,role:`alert`},cC={class:`video-error-player`},lC={key:4,class:`error-msg`},uC={key:5,class:`related-section loading-related`,"aria-hidden":`true`};function dC(e,t,n,r,i,a){let o=jr(`StreamPlayer`),s=jr(`StreamTypeDropdown`),c=jr(`VideoDescription`),l=jr(`Comment`),u=jr(`PlayerLoading`),d=jr(`RelatedList`),f=jr(`AutoplayNotification`),p=jr(`PlaylistModal`),m=jr(`CollaboratorsPopup`);return K(),q(`div`,VS,[(i.video||a.resolvedStreamType===`mp4`&&n.videoId)?(K(),q(`div`,HS,[Y(`div`,US,[X(o,{videoId:n.videoId,videoTitle:a.title,videoArtist:i.video?.author?.name||``,videoThumbnail:kazuVideoWebpSource({...i.video,videoId:n.videoId}),streamType:a.resolvedStreamType,onEnded:a.onPlayerEnded,onPlayAutoplayCandidate:a.onPlayAutoplayCandidate,onAutoplayNoSuitableVideo:a.onAutoplayNoSuitableVideo},null,8,[`videoId`,`videoTitle`,`videoArtist`,`videoThumbnail`,`streamType`,`onEnded`,`onPlayAutoplayCandidate`,`onAutoplayNoSuitableVideo`])]),X(kazuOfflineSaveComponent,{key:n.videoId,videoId:n.videoId,title:i.video?.title||n.videoId,author:i.video?.author?.name||"",denied:i.video?.downloadAllowed===false||i.video?.offlineDownloadAllowed===false||i.video?.isDownloadable===false||i.video?.hasDrm===true},null,8,["videoId","title","author","denied"]),i.video?(K(),q(G,{key:0},[Y(`h1`,{class:`video-title`,ref:`videoTitle`},z(a.title),513),Y(`div`,WS,[Y(`div`,{class:`channel-icon-link`,onClick:t[1]||=fs((...e)=>a.onChannelClick&&a.onChannelClick(...e),[`stop`]),onKeydown:t[2]||=ms((...e)=>a.onChannelClick&&a.onChannelClick(...e),[`enter`]),tabindex:`0`,role:`button`},[Y(`img`,{src:a.authorThumbnailUrl,alt:`チャンネルアイコン`,class:`channel-icon`,onError:t[0]||=(...e)=>a.onImageError&&a.onImageError(...e)},null,40,GS)],32),Y(`div`,KS,[Y(`div`,{class:`channel-name`,onClick:t[3]||=fs((...e)=>a.onChannelClick&&a.onChannelClick(...e),[`stop`]),onKeydown:t[4]||=ms((...e)=>a.onChannelClick&&a.onChannelClick(...e),[`enter`]),tabindex:`0`,role:`button`},[Z(z(a.authorName)+` `,1),a.authorBadge===`AUDIO_BADGE`?(K(),q(`span`,qS,[...t[12]||=[Y(`svg`,{width:`18`,height:`18`,xmlns:`http://www.w3.org/2000/svg`,"xmlns:svg":`http://www.w3.org/2000/svg`,display:`inherit`},[Y(`g`,{class:`layer`},[Y(`title`,null,`認証済み音楽チャンネル`),Y(`path`,{fill:`var(--svg-color)`,d:`m6.6,1.04l-0.62,0.62l-0.87,0a3.41,3.43 0 0 0 -3.41,3.43l0,0.87l-0.62,0.62a3.41,3.43 0 0 0 0,4.85l0.62,0.62l0,0.87a3.41,3.43 0 0 0 3.41,3.43l0.87,0l0.62,0.62a3.41,3.43 0 0 0 4.82,0l0.62,-0.62l0.87,0a3.41,3.43 0 0 0 3.41,-3.43l0,-0.87l0.62,-0.62a3.41,3.43 0 0 0 0,-4.85l-0.62,-0.62l0,-0.87a3.41,3.43 0 0 0 -3.41,-3.43l-0.87,0l-0.62,-0.62a3.41,3.43 0 0 0 -4.82,0zm6.28,5.42a0.41,0.41 0 0 1 0.19,0.35l0,1.42a0.21,0.21 0 0 1 -0.32,0.18l-2.12,-1.28l0,3.72a2.23,2.25 0 1 1 -1.62,-2.16l0,-3.85a0.41,0.41 0 0 1 0.62,-0.35l3.25,1.98z`,id:`svg_1`})])],-1)]])):a.authorBadge===`CHECK_CIRCLE_THICK`?(K(),q(`span`,JS,[...t[13]||=[Y(`svg`,{width:`18`,height:`18`,xmlns:`http://www.w3.org/2000/svg`,"xmlns:svg":`http://www.w3.org/2000/svg`,display:`inherit`},[Y(`g`,{class:`layer`},[Y(`title`,null,`認証済み`),Y(`path`,{fill:`var(--svg-color)`,d:`m9.04,0.16c-4.94,0 -8.93,3.98 -8.93,8.91s4,8.91 8.93,8.91s8.93,-3.99 8.93,-8.91s-4,-8.91 -8.93,-8.91zm4.64,5.9a0.81,0.81 0 0 1 0,1.15l-6.26,6.23l-3.01,-3a0.81,0.81 0 1 1 1.15,-1.15l1.86,1.86l5.11,-5.1a0.81,0.81 0 0 1 1.15,0z`,id:`svg_1`})])],-1)]])):Q(``,!0)],32),Y(`p`,YS,z(a.subscriberCount),1)]),Y(`div`,XS,[Y(`button`,{class:R([`subscribe-btn`,{subscribed:i.subscribedLocal}]),onClick:t[5]||=fs((...e)=>a.toggleSubscribe&&a.toggleSubscribe(...e),[`stop`]),title:i.subscribedLocal?`登録解除`:`登録`},z(i.subscribedLocal?`登録解除`:`登録`),11,ZS),X(s,{resolvedStreamType:a.resolvedStreamType,isOpen:i.isDropdownOpen,onToggle:a.toggleDropdown,onSelect:a.selectStreamType},null,8,[`resolvedStreamType`,`isOpen`,`onToggle`,`onSelect`])])]),Y(`div`,QS,[Y(`div`,$S,[Y(`span`,null,z(a.viewCount.replace(/\s+/g,``)),1),Y(`span`,null,`・`+z(a.relativeDate),1),a.extended_title&&a.extended_title.trim()!==``?(K(),q(`span`,eC,z(a.extended_title),1)):Q(``,!0),Y(`div`,tC,[Y(`div`,nC,[(K(),q(`svg`,rC,[...t[14]||=[ma(`<defs data-v-5692c12e><clipPath id="__lottie_element_402" data-v-5692c12e><rect height="48" id="svg_1" width="48" x="0" y="0" data-v-5692c12e></rect></clipPath><clipPath id="__lottie_element_419" data-v-5692c12e><path d="m-37.97,-32.54l480,0l0,480l-480,0l0,-480z" id="svg_2" data-v-5692c12e></path></clipPath><clipPath id="__lottie_element_429" data-v-5692c12e><path d="m-37.97,-32.54l480,0l0,480l-480,0l0,-480z" id="svg_3" data-v-5692c12e></path></clipPath><clipPath id="__lottie_element_439" data-v-5692c12e><path d="m-37.97,-32.54l480,0l0,480l-480,0l0,-480z" id="svg_4" data-v-5692c12e></path></clipPath><clipPath id="__lottie_element_449" data-v-5692c12e><path d="m-37.97,-32.54l480,0l0,480l-480,0l0,-480z" id="svg_5" data-v-5692c12e></path></clipPath><clipPath id="__lottie_element_459" data-v-5692c12e><path d="m-37.97,-32.54l480,0l0,480l-480,0l0,-480z" id="svg_6" data-v-5692c12e></path></clipPath></defs><g class="layer" data-v-5692c12e><title data-v-5692c12e>レイヤー1</title><g clip-path="url(#__lottie_element_402)" id="svg_7" data-v-5692c12e><g clip-path="url(#__lottie_element_459)" display="none" id="svg_8" transform="matrix(0.0567383 -0.166685 0.174622 0.0541596 -11.6766 76.011)" data-v-5692c12e><g display="block" id="svg_9" transform="matrix(0.750315 0.66108 -0.66108 0.750315 286.276 187.478)" data-v-5692c12e><path d="m-51.09,-298.22c0,0 0,-0.62 0,-0.62" fill-opacity="0" id="svg_10" stroke="var(--normal-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" data-v-5692c12e></path><g id="svg_11" transform="matrix(1 0 0 1.2 0 0)" data-v-5692c12e></g></g><g display="block" id="svg_12" transform="matrix(0.994522 -0.104524 0.104524 0.994522 231.638 160.438)" data-v-5692c12e><path d="m97.01,-278.06c0,0 0,-0.63 0,-0.63" fill-opacity="0" id="svg_13" stroke="var(--normal-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" data-v-5692c12e></path><g id="svg_14" transform="matrix(1 0 0 1.2 0 0)" data-v-5692c12e></g></g></g><g clip-path="url(#__lottie_element_449)" display="none" id="svg_15" transform="matrix(-0.148543 -0.103018 0.107923 -0.141791 53.5988 107.759)" data-v-5692c12e><g display="block" id="svg_16" transform="matrix(0.750315 0.66108 -0.66108 0.750315 286.276 187.478)" data-v-5692c12e><path d="m154.29,-223.23c0,0 0,-0.62 0,-0.62" fill-opacity="0" id="svg_17" stroke="var(--normal-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" data-v-5692c12e></path><g id="svg_18" transform="matrix(1 0 0 1.2 0 0)" data-v-5692c12e></g></g><g display="block" id="svg_19" transform="matrix(0.994522 -0.104524 0.104524 0.994522 231.638 160.438)" data-v-5692c12e><path d="m180.9,-76.15c0,0 0,-0.63 0,-0.63" fill-opacity="0" id="svg_20" stroke="var(--normal-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" data-v-5692c12e></path><g id="svg_21" transform="matrix(1 0 0 1.2 0 0)" data-v-5692c12e></g></g></g><g clip-path="url(#__lottie_element_439)" display="none" id="svg_22" transform="matrix(-0.148543 0.103018 -0.107923 -0.141791 105.402 58.3104)" data-v-5692c12e><g display="block" id="svg_23" transform="matrix(0.750315 0.66108 -0.66108 0.750315 286.276 187.478)" data-v-5692c12e><path d="m146.45,-4.73c0,0 0,-0.62 0,-0.62" fill-opacity="0" id="svg_24" stroke="var(--normal-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" data-v-5692c12e></path><g id="svg_25" transform="matrix(1 0 0 1.2 0 0)" data-v-5692c12e></g></g><g display="block" id="svg_26" transform="matrix(0.994522 -0.104524 0.104524 0.994522 231.638 160.438)" data-v-5692c12e><path d="m14.8,66.03c0,0 0,-0.63 0,-0.63" fill-opacity="0" id="svg_27" stroke="var(--normal-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" data-v-5692c12e></path><g id="svg_28" transform="matrix(1 0 0 1.2 0 0)" data-v-5692c12e></g></g></g><g clip-path="url(#__lottie_element_429)" display="none" id="svg_29" transform="matrix(0.0567383 0.166685 -0.174622 0.0541596 72.1421 -3.99831)" data-v-5692c12e><g display="block" id="svg_30" transform="matrix(0.750315 0.66108 -0.66108 0.750315 286.276 187.478)" data-v-5692c12e><path d="m-63.78,55.33c0,0 0,-0.62 0,-0.62" fill-opacity="0" id="svg_31" stroke="var(--normal-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" data-v-5692c12e></path><g id="svg_32" transform="matrix(1 0 0 1.2 0 0)" data-v-5692c12e></g></g><g display="block" id="svg_33" transform="matrix(0.994522 -0.104524 0.104524 0.994522 231.638 160.438)" data-v-5692c12e><path d="m-171.76,-48.01c0,0 0,-0.63 0,-0.63" fill-opacity="0" id="svg_34" stroke="var(--normal-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" data-v-5692c12e></path><g id="svg_35" transform="matrix(1 0 0 1.2 0 0)" data-v-5692c12e></g></g></g><g clip-path="url(#__lottie_element_419)" display="none" id="svg_36" transform="matrix(0.183609 0 0 0.175264 -0.216196 6.94126)" data-v-5692c12e><g display="block" id="svg_37" transform="matrix(0.750315 0.66108 -0.66108 0.750315 286.276 187.478)" data-v-5692c12e><path d="m-185.88,-126.05c0,0 0,-0.62 0,-0.62" fill-opacity="0" id="svg_38" stroke="var(--normal-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" data-v-5692c12e></path><g id="svg_39" transform="matrix(1 0 0 1.2 0 0)" data-v-5692c12e></g></g><g display="block" id="svg_40" transform="matrix(0.994522 -0.104524 0.104524 0.994522 231.638 160.438)" data-v-5692c12e><path d="m-120.94,-260.67c0,0 0,-0.63 0,-0.63" fill-opacity="0" id="svg_41" stroke="var(--normal-color)" stroke-linecap="round" stroke-linejoin="round" stroke-width="0" data-v-5692c12e></path><g id="svg_42" transform="matrix(1 0 0 1.2 0 0)" data-v-5692c12e></g></g></g><g display="none" id="svg_43" transform="matrix(0.183609 0 0 0.175264 43.85 49.0047)" data-v-5692c12e></g><g display="none" id="svg_44" transform="matrix(1.83609 0 0 1.75264 39.9942 42.345)" data-v-5692c12e><path d="m-13.5,-16.04c1.79,0 3.25,1.46 3.25,3.25c0,1.79 -1.46,3.25 -3.25,3.25c-1.79,0 -3.25,-1.46 -3.25,-3.25c0,-1.79 1.46,-3.25 3.25,-3.25zm0.8,-6.74c1.79,0.44 2.78,2.29 2.35,4.06c-0.19,0.76 -0.39,1.52 -0.71,2.47c-0.31,0.96 1.35,1.32 0.19,3.91c-0.88,1.98 -6.38,0.28 -5.36,-2.62c0.89,-2.51 1.71,-4.88 2.56,-7.3c0.15,-0.43 0.56,-0.63 0.97,-0.52z" fill="var(--normal-color)" id="svg_45" data-v-5692c12e></path></g><g display="none" id="svg_46" transform="matrix(1.83609 0 0 1.75264 43.85 41.9945)" data-v-5692c12e><path d="m-13.71,-15.25c0.48,0.44 0.87,0.45 1.54,0.45c0,0 5.29,0 5.29,0c0.85,0 1.62,0.48 2,1.24c0,0 0.18,0.36 0.18,0.36c0.4,0.8 0.14,1.78 -0.6,2.28c-0.13,0.08 -0.2,0.22 -0.2,0.37c0,0 0,0.07 0,0.07c0,0.12 0.04,0.25 0.12,0.35c0.77,1.02 0.58,2.47 -0.42,3.27c0,0 -0.49,0.4 -0.49,0.4c-0.13,0.1 -0.18,0.27 -0.13,0.42c0,0 0.07,0.2 0.07,0.2c0.22,0.66 0.1,1.38 -0.31,1.93c-0.53,0.7 -1.36,1.12 -2.24,1.12c0,0 -3.91,-0.01 -3.91,-0.01c-2.09,0 -4.14,-0.54 -5.95,-1.58c0,0 -0.28,-0.15 -0.28,-0.15c-0.3,-0.18 -0.64,-0.27 -0.99,-0.27c0,0 -2.47,0 -2.47,0c-0.55,0 -1,-0.45 -1,-1c0,0 0,-5.99 0,-5.99c0,-0.56 0.45,-1.01 1,-1c0,0 2.79,0 2.79,0c0.43,0 0.8,-0.27 0.95,-0.67c0,0 0.2,-0.16 0.36,-0.6c0.6,-1.68 4.04,-1.95 4.69,-1.19z" fill="var(--normal-color)" id="svg_47" data-v-5692c12e></path></g><g display="none" id="svg_48" transform="matrix(0.547972 0.0549741 -0.0575915 0.523066 49.7345 48.9309)" data-v-5692c12e><path d="m-59.33,-53.69c3,-0.13 1.79,1.3 1.18,1.73c3.79,0.17 5.52,0.57 5.5,1.53c-0.09,3.7 -0.43,6.83 -2.85,9.66c-6.53,1.38 -11.75,-2.2 -14.5,-2.02c-0.05,-1.73 -0.24,-4.32 0.13,-6.58c3.91,-0.29 6.93,-4.18 10.54,-4.32z" fill="var(--normal-color)" id="svg_49" data-v-5692c12e></path></g><g display="block" id="svg_50" transform="matrix(0.959954 0 0 0.909324 22.9493 21.8543)" data-v-5692c12e><path d="m-16.06,-22.78c0.16,-0.46 0.63,-0.74 1.11,-0.66c0,0 1.04,0.17 1.04,0.17c2.25,0.38 3.73,2.55 3.25,4.78c0,0 -0.62,2.91 -0.62,2.91c0,0 4.06,0 4.06,0c1.72,0 3.21,1.19 3.58,2.87c0.23,1.03 -0.01,2.13 -0.64,2.98c0,0 0.02,0.09 0.02,0.09c0.3,1.28 -0.09,2.63 -1.02,3.56c0,0 0,0.04 0,0.04c0,0 -0.01,0.23 -0.01,0.23c-0.02,0.22 -0.06,0.45 -0.13,0.66c0,0 -0.11,0.29 -0.11,0.29c-0.59,1.37 -1.94,2.28 -3.45,2.28c0,0 -3.61,0 -3.61,0c0,0 -0.39,-0.01 -0.39,-0.01c-1.83,-0.06 -3.61,-0.53 -5.23,-1.39c0,0 -0.34,-0.18 -0.34,-0.18c0,0 -0.27,-0.16 -0.27,-0.16c-0.26,-0.15 -0.56,-0.24 -0.86,-0.26c0,0 -0.13,0 -0.13,0c0,0 -1.97,0 -1.97,0c-0.83,0 -1.5,-0.67 -1.5,-1.5c0,0 0,-6 0,-6c0,-0.83 0.67,-1.5 1.5,-1.5c0,0 1.79,0 1.79,0c0,0 0.16,-0.01 0.16,-0.01c0.31,-0.05 0.57,-0.24 0.72,-0.52c0,0 0.06,-0.14 0.06,-0.14c0,0 2.99,-8.53 2.99,-8.53zm-1.1,9.19c-0.42,1.2 -1.55,2.01 -2.83,2.01c0,0 -1.29,0 -1.29,0c0,0 0,5 0,5c0,0 1.47,0 1.47,0c0.69,0 1.38,0.18 1.98,0.53c0,0 0.27,0.15 0.27,0.15c0,0 0.29,0.16 0.29,0.16c1.44,0.76 3.05,1.16 4.68,1.16c0,0 3.61,0 3.61,0c0.75,0 1.42,-0.48 1.66,-1.2c0,0 0.03,-0.13 0.03,-0.13c0.01,-0.04 0.01,-0.08 0.01,-0.13c0,0 0,-0.87 0,-0.87c0,0 0.59,-0.58 0.59,-0.58c0.38,-0.39 0.57,-0.93 0.52,-1.47c0,0 -0.04,-0.23 -0.04,-0.23c0,0 -0.02,-0.09 -0.02,-0.09c0,0 -0.21,-0.9 -0.21,-0.9c0,0 0.55,-0.74 0.55,-0.74c0.29,-0.39 0.4,-0.89 0.29,-1.36c-0.17,-0.76 -0.84,-1.3 -1.62,-1.3c0,0 -4.06,0 -4.06,0c-0.6,0 -1.18,-0.27 -1.56,-0.74c-0.38,-0.47 -0.52,-1.09 -0.4,-1.68c0,0 0.63,-2.9 0.63,-2.9c0.24,-1.12 -0.5,-2.21 -1.63,-2.4c0,0 -0.21,-0.03 -0.21,-0.03c0,0 -2.71,7.74 -2.71,7.74z" fill="var(--normal-color)" id="svg_51" data-v-5692c12e></path></g></g></g>`,2)]])),Z(` `+z(a.likeCount),1)]),X(o,{videoId:n.videoId,streamType:`3`},null,8,[`videoId`]),Y(`button`,{class:`add-playlist-btn`,onClick:t[6]||=fs((...e)=>a.openPlaylistModal&&a.openPlaylistModal(...e),[`stop`]),title:`プレイリストに追加`},[(K(),q(`svg`,iC,[...t[15]||=[Y(`g`,{class:`layer`},[Y(`title`,null,`Layer 1`),Y(`path`,{d:`m16.41,0.98l-12.69,0a1.81,1.79 0 0 0 -1.81,1.79l0,15.09c0,1.13 1.25,1.83 2.24,1.25l5.92,-3.5l5.92,3.5c0.99,0.58 2.24,-0.13 2.24,-1.25l0,-15.09a1.81,1.79 0 0 0 -1.81,-1.79zm-12.69,16.28l0,-14.5l12.69,0l0,14.5l-5.88,-3.47l-0.47,-0.28l-0.47,0.28l-5.88,3.47z`,id:`svg_1`,fill:`var(--normal-color)`})],-1)]])),t[16]||=Z(` プレイリスト `,-1)])])]),X(c,{descriptionRun0:a.descriptionRun0,descriptionRun1:a.descriptionRun1,formattedDescription:a.formattedDescription,showFull:i.showFullDescription,onToggle:t[7]||=e=>{i.showFullDescription=e}},null,8,[`descriptionRun0`,`descriptionRun1`,`formattedDescription`,`showFull`])]),X(l,{videoId:n.videoId,commentToken:i.video?.Commenttoken||null},null,8,[`videoId`,`commentToken`])],64)):(K(),q(`div`,{key:1,class:`loading-video-details`,role:`status`},[Y(`span`,null,z(i.error?`動画の詳細情報を取得できませんでした。下のボタンで再取得してください。`:`タイトル・関連動画を別途取得中…`),1),i.error?X(`button`,{class:`reload-btn`,type:`button`,onClick:()=>a.reloadVideo()},`詳細情報を再取得`):Q(``,!0)]))])):i.error?(K(),q(`section`,sC,[Y(`div`,cC,[t[18]||=Y(`span`,{class:`video-error-icon`,"aria-hidden":`true`},`!`,-1),Y(`p`,null,z(i.error),1),Y(`button`,{class:`reload-btn`,type:`button`,onClick:t[8]||=(...e)=>a.reloadVideo&&a.reloadVideo(...e)},`再取得`)])])):(K(),q(`section`,aC,[Y(`div`,oC,[X(u)]),t[17]||=ma(`<div class="loading-video-details" aria-hidden="true" data-v-5692c12e><span class="watch-skeleton loading-title-line" data-v-5692c12e></span><div class="loading-channel-row" data-v-5692c12e><span class="watch-skeleton loading-channel-avatar" data-v-5692c12e></span><span class="watch-skeleton loading-channel-name" data-v-5692c12e></span><span class="watch-skeleton loading-action" data-v-5692c12e></span></div><span class="watch-skeleton loading-description-line" data-v-5692c12e></span></div>`,1)])),a.playlistId||a.relatedVideos.length?(K(),J(d,{key:3,relatedVideos:a.relatedVideos,playlistId:a.playlistId,currentVideoId:n.videoId,loadingMore:i.loadingMore,onLoadMore:a.loadMoreRelatedVideos,onPlaylistNextVideo:a.onPlaylistNextVideo},null,8,[`relatedVideos`,`playlistId`,`currentVideoId`,`loadingMore`,`onLoadMore`,`onPlaylistNextVideo`])):i.error&&i.video?(K(),q(`div`,lC,[Z(` ⚠️ `+z(i.error),1),t[19]||=Y(`br`,null,null,-1),Y(`button`,{class:`reload-btn`,onClick:t[9]||=(...e)=>a.reloadVideo&&a.reloadVideo(...e)},`再取得`)])):i.error?Q(``,!0):(K(),q(`aside`,uC,[(K(),q(G,null,W(5,e=>Y(`div`,{key:e,class:`loading-related-row`},[...t[20]||=[Y(`span`,{class:`watch-skeleton loading-related-thumb`},null,-1),Y(`span`,{class:`loading-related-copy`},[Y(`span`,{class:`watch-skeleton`}),Y(`span`,{class:`watch-skeleton short`})],-1)]])),64))])),i.showAutoplayNotification?(K(),J(f,{key:6,message:i.autoplayNotificationMessage,onClose:t[10]||=e=>i.showAutoplayNotification=!1},null,8,[`message`])):Q(``,!0),i.showPlaylistModal?(K(),J(p,{key:7,video:i.video,onClose:a.closePlaylistModal,onAdded:a.onPlaylistAdded},null,8,[`video`,`onClose`,`onAdded`])):Q(``,!0),i.showCollaboratorsPopup&&i.video?.author?.collaborators?(K(),J(m,{key:8,collaborators:i.video.author.collaborators,onClose:t[11]||=e=>i.showCollaboratorsPopup=!1},null,8,[`collaborators`])):Q(``,!0)])}var fC=Tp(BS,[[`render`,dC],[`__scopeId`,`data-v-5692c12e`]]),pC=createKazuSearchOptions(fp,yg,rows=>kazuPreferWebp(applySharedTrendThumbnails(rows,getCachedTrendData())),Xu);var SC=Tp(pC,[["render",function(){return renderKazuFilteredSearch(X,Mh,KazuSkeleton,this,Ex)}],["__scopeId","data-v-0bf26a5f"]]),CC={class:`post-author`},wC=[`src`],TC={key:1,class:`author-avatar author-placeholder`,"aria-hidden":`true`},EC={key:1,class:`author-name`},DC={key:2,class:`post-date`},OC=[`href`],kC=[`src`,`alt`],AC={key:4,class:`poll`,"aria-label":`投稿の投票項目`},jC={key:0,class:`poll-votes`},MC={class:`post-footer`},NC={class:`post-stats`},PC={key:0},FC={key:1},IC=[`href`],LC={class:`thumbnail-frame`},RC=[`src`,`alt`],zC={key:1,class:`thumbnail-placeholder`,"aria-hidden":`true`},BC={key:3,class:`duration`},VC={key:4,class:`playlist-count`},HC={class:`card-body`},UC={class:`title-row`},WC={key:0,class:`author-line`},GC=[`src`],KC={key:2},qC={key:1,class:`primary-meta`},JC={key:2,class:`description`},YC={key:3,class:`badge-list`},XC={key:4,class:`metadata-list`},ZC=Tp({__name:`ChannelContentCard`,props:{item:{type:Object,required:!0},playbackPlaylistId:{type:String,default:``},layout:{type:String,default:`shelf`}},setup(e){let t=e,n=V(!1),r=V(!1),i=$(()=>t.item.type===`post`),a=$(()=>t.item.type===`playlist`),o=$(()=>t.item.type===`short`),s=$(()=>kazuVideoWebpSource(t.item)),c=$(()=>t.item.icon||t.item.iconUrl||``),l=$(()=>(t.item.author||`C`).trim().slice(0,1).toUpperCase()),d=$(()=>{if(a.value&&t.item.playlistId)return`/playlist?list=${encodeURIComponent(t.item.playlistId)}`;if(t.item.videoId){let e=`/watch?v=${encodeURIComponent(t.item.videoId)}`;return t.playbackPlaylistId?`${e}&list=${encodeURIComponent(t.playbackPlaylistId)}`:e}return``}),f=$(()=>d.value?hl:t.item.url?`a`:`div`),p=$(()=>d.value?{to:d.value}:t.item.url?{href:t.item.url,target:`_blank`,rel:`noopener noreferrer`}:{}),m=$(()=>a.value?`再生リスト`:o.value?`ショート`:`動画`),h=$(()=>t.item.isLive||t.item.streamStatus===`live`?`ライブ配信中`:t.item.isUpcoming||t.item.streamStatus===`upcoming`?`配信予定`:t.item.streamStatus===`ended`?`配信済み`:``),g=$(()=>t.item.isLive||t.item.streamStatus===`live`?`is-live`:t.item.isUpcoming||t.item.streamStatus===`upcoming`?`is-upcoming`:`is-ended`),_=$(()=>[t.item.viewCount,t.item.videoCount,t.item.published].filter(Boolean).filter((e,t,n)=>n.indexOf(e)===t)),v=$(()=>{let e=String(t.item.duration||``).trim();return(t.item.badges||[]).map(e=>String(e||``).trim()).filter(Boolean).filter(t=>t!==e).filter(e=>!/^\d{1,3}(?::\d{2}){1,2}$/.test(e)).filter(e=>!/^(?:video|動画|lockup_content_type_video)$/i.test(e)).filter((e,t,n)=>n.indexOf(e)===t)}),y=$(()=>{let e=new Set([..._.value,...v.value,t.item.author,t.item.duration].filter(Boolean));return(t.item.metadataRows||[]).flat().filter(Boolean).filter((e,t,n)=>n.indexOf(e)===t).filter(t=>!e.has(t))}),b=$(()=>t.item.attachment?.images||[]),x=$(()=>t.item.attachment?.choices||[]),S=$(()=>w(t.item.text)),C=$(()=>S.value.length>180||S.value.split(`
`).length>4);function w(e){return String(e||``).replace(/<br\s*\/?>/gi,`
`).replace(/<[^>]+>/g,``).trim()}function T(e){if(!kazuAdvanceWebp(e.currentTarget,kazuVideoWebpSources(t.item)))n.value=!0}function kazuCardLoad(e){if(kazuWebpPlaceholder(e.target,t.item.videoId))T(e)}function E(e){e.currentTarget.style.display=`none`}return U(()=>[t.item.thumbnail,t.item.thumbnailUrl,t.item.videoId,t.item.postId],()=>{n.value=!1,r.value=!1}),(t,u)=>(K(),q(`article`,{class:R([`content-card`,[`layout-${e.layout}`,`kind-${e.item.type||`video`}`]])},[i.value?(K(),q(G,{key:0},[Y(`header`,CC,[c.value?(K(),q(`img`,{key:0,src:c.value,class:`author-avatar`,alt:``,loading:`lazy`,onError:E},null,40,wC)):(K(),q(`div`,TC,z(l.value),1)),Y(`div`,null,[e.item.authorId?(K(),J(H(hl),{key:0,to:`/channel/${e.item.authorId}`,class:`author-name`},{default:Mn(()=>[Z(z(e.item.author||`チャンネル`),1)]),_:1},8,[`to`])):(K(),q(`strong`,EC,z(e.item.author||`チャンネル`),1)),e.item.published?(K(),q(`span`,DC,z(e.item.published),1)):Q(``,!0)])]),S.value?(K(),q(`p`,{key:0,class:R([`post-text`,{expanded:r.value}])},z(S.value),3)):Q(``,!0),C.value?(K(),q(`button`,{key:1,type:`button`,class:`post-expand-button`,onClick:u[0]||=e=>r.value=!r.value},z(r.value?`閉じる`:`もっと見る`),1)):Q(``,!0),b.value.length?(K(),q(`div`,{key:2,class:R([`post-gallery`,{single:b.value.length===1}])},[(K(!0),q(G,null,W(b.value,(e,t)=>(K(),q(`a`,{key:`${e}-${t}`,href:e,target:`_blank`,rel:`noopener noreferrer`,class:`gallery-link`},[Y(`img`,{src:e,alt:`投稿画像 ${t+1}`,loading:`lazy`,onError:E},null,40,kC)],8,OC))),128))],2)):Q(``,!0),e.item.attachment?.videoId?(K(),J(H(hl),{key:3,to:`/watch?v=${e.item.attachment.videoId}`,class:`attachment-video`},{default:Mn(()=>[u[2]||=Y(`div`,{class:`attachment-play`,"aria-hidden":`true`},`▶`,-1),Y(`div`,null,[u[1]||=Y(`span`,{class:`attachment-label`},`添付動画`,-1),Y(`strong`,null,z(e.item.attachment.title||`動画を再生`),1)])]),_:1},8,[`to`])):Q(``,!0),x.value.length?(K(),q(`div`,AC,[(K(!0),q(G,null,W(x.value,(e,t)=>(K(),q(`div`,{key:`${e}-${t}`,class:`poll-choice`},[Y(`span`,null,z(e),1)]))),128)),e.item.attachment?.totalVotes?(K(),q(`span`,jC,z(e.item.attachment.totalVotes),1)):Q(``,!0)])):Q(``,!0),Y(`footer`,MC,[Y(`div`,NC,[e.item.voteCount?(K(),q(`span`,PC,`♡ `+z(e.item.voteCount),1)):Q(``,!0),e.item.commentCount?(K(),q(`span`,FC,`○ `+z(e.item.commentCount),1)):Q(``,!0)]),e.item.url?(K(),q(`a`,{key:0,href:e.item.url,target:`_blank`,rel:`noopener noreferrer`,class:`external-link`},`YouTubeで見る ↗`,8,IC)):Q(``,!0)])],64)):(K(),q(G,{key:1},[(K(),J(Nr(f.value),va(p.value,{class:`media-link`}),{default:Mn(()=>[Y(`div`,LC,[s.value&&!n.value?(K(),q(`img`,{key:0,src:s.value,alt:e.item.title||`コンテンツのサムネイル`,class:`thumbnail`,loading:`lazy`,onLoad:kazuCardLoad,onError:e=>restoreKazuThumbnail(e)||T(e)},null,40,RC)):(K(),q(`div`,zC,[Y(`span`,null,z(a.value?`▤`:o.value?`▶`:`▷`),1)])),u[3]||=Y(`div`,{class:`thumbnail-shade`},null,-1),h.value?(K(),q(`span`,{key:2,class:R([`status-badge`,g.value])},z(h.value),3)):Q(``,!0),e.item.duration?(K(),q(`span`,BC,z(e.item.duration),1)):Q(``,!0),a.value&&e.item.videoCount?(K(),q(`span`,VC,` ▤ `+z(e.item.videoCount),1)):Q(``,!0)])]),_:1},16)),Y(`div`,HC,[Y(`div`,UC,[(K(),J(Nr(f.value),va(p.value,{class:`card-title`}),{default:Mn(()=>[Z(z(e.item.title||m.value),1)]),_:1},16))]),e.item.author||c.value?(K(),q(`div`,WC,[c.value?(K(),q(`img`,{key:0,src:c.value,class:`mini-avatar`,alt:``,loading:`lazy`,onError:E},null,40,GC)):Q(``,!0),e.item.authorId?(K(),J(H(hl),{key:1,to:`/channel/${e.item.authorId}`},{default:Mn(()=>[Z(z(e.item.author||`チャンネル`),1)]),_:1},8,[`to`])):(K(),q(`span`,KC,z(e.item.author),1))])):Q(``,!0),_.value.length?(K(),q(`div`,qC,[(K(!0),q(G,null,W(_.value,e=>(K(),q(`span`,{key:e},z(e),1))),128))])):Q(``,!0),e.item.description?(K(),q(`p`,JC,z(w(e.item.description)),1)):Q(``,!0),v.value.length?(K(),q(`div`,YC,[(K(!0),q(G,null,W(v.value,e=>(K(),q(`span`,{key:e,class:`metadata-badge`},z(e),1))),128))])):Q(``,!0),y.value.length?(K(),q(`div`,XC,[(K(!0),q(G,null,W(y.value,e=>(K(),q(`span`,{key:e},z(e),1))),128))])):Q(``,!0)])],64))],2))}},[[`__scopeId`,`data-v-d8e3e332`]]),QC={class:`channel-page`},$C={key:0,class:`channel-shell loading-shell`,role:`status`,"aria-label":`チャンネル情報を読み込んでいます`,"aria-busy":`true`},ew={class:`loading-grid`},tw={key:1,class:`error-state`},nw={class:`channel-hero`},rw=[`src`],iw={class:`hero-content channel-shell`},aw={class:`channel-avatar-wrap`},ow=[`src`,`alt`],sw={key:1,class:`channel-avatar avatar-fallback`,"aria-hidden":`true`},cw={class:`identity`},lw={class:`title-line`},uw={class:`hero-actions`},dw=[`aria-pressed`],fw={"aria-hidden":`true`},pw=[`href`],mw={class:`channel-meta`},hw={key:0,class:`important-meta`},gw={key:1},_w={key:0,class:`hero-description-wrap`},vw={class:`channel-nav`,"aria-label":`チャンネル内メニュー`},yw={class:`channel-shell tab-strip`,role:`tablist`},bw=[`aria-selected`,`onClick`],xw={key:0,class:`tab-count`},Sw={class:`channel-shell page-content`},Cw={key:0,class:`featured-section`},ww={class:`featured-media`},Tw=[`src`,`alt`],Ew={key:1,class:`feature-placeholder`,"aria-hidden":`true`},Dw={key:2,class:`feature-duration`},Ow={class:`featured-copy`},kw={key:0,class:`feature-status`},Aw={key:1,class:`feature-meta`},jw={key:2},Mw={key:3,class:`feature-badges`},Nw={class:`section-heading`},Pw={class:`heading-main`},Fw={key:1,class:`section-icon`,"aria-hidden":`true`},Iw=[`aria-label`,`onClick`],Lw=[`onScrollPassive`],Rw=[`aria-label`,`onClick`],zw={key:1,class:`empty-state`},Bw={key:0,class:`content-grid video-grid`},Vw={key:1,class:`all-uploads`},Hw={class:`subsection-heading`},Uw={key:2,class:`empty-state`},Ww={class:`page-heading`},Gw={class:`content-grid shorts-grid`},Kw={class:`page-heading`},qw={class:`content-grid video-grid`},Jw={class:`page-heading`},Yw={class:`posts-grid`},Xw={class:`page-heading`},Zw={key:0,class:`content-grid video-grid`},Qw={key:1,class:`playlist-directory`},$w={class:`about-layout`},eT={class:`about-card description-card`},tT={key:0},nT={key:1,class:`muted`},rT={class:`about-card details-card`},iT={key:0},aT={key:1},oT=[`href`],sT={key:0,class:`section-directory about-card`},cT={class:`section-table-wrap`},lT=Tp({__name:`ChannelView`,props:{channelId:String},setup(e){let t=e,n=zs(),r=$(()=>t.channelId||n.params.id||``),i=V(null),a=V(`home`),o=V(!1),s=V(``),c=V(!1),l=V(!1),u=V(!1),d=V(!1),f=V(!1),p=Pt({}),m=new Map,h=0,g=null,_=$(()=>(i.value?.sections||[]).filter(e=>e?.items?.length)),v=$(()=>i.value?.topVideo||null),y=$(()=>{let e=v.value?.videoId;return _.value.map((t,n)=>n!==0||!e?t:{...t,items:t.items.filter(t=>t.videoId!==e)}).filter(e=>e.items.length)}),b=$(()=>ne(i.value?.description)),x=$(()=>b.value.length>180||b.value.split(`
`).length>3),S=$(()=>(i.value?.title||`C`).trim().slice(0,1).toUpperCase()),C=$(()=>`https://www.youtube.com/channel/${encodeURIComponent(i.value?.channelId||r.value)}`),w=$(()=>_.value.flatMap(e=>e.items)),T=$(()=>te([...i.value?.posts||[],...w.value.filter(e=>e.type===`post`)])),E=$(()=>te([...i.value?.live||[],...w.value.filter(e=>e.type!==`post`&&(e.isLive||e.isUpcoming||e.streamStatus))])),D=$(()=>te([...i.value?.shorts||[],...w.value.filter(e=>e.type===`short`)])),O=$(()=>te(w.value.filter(e=>e.type===`playlist`))),k=$(()=>te(w.value.filter(e=>e.type===`video`&&!e.isLive&&!e.isUpcoming&&!e.streamStatus))),A=$(()=>te(w.value)),j=$(()=>A.value.length),ee=$(()=>{let e=new Set;return _.value.filter(t=>!t.playlistId||e.has(t.playlistId)?!1:(e.add(t.playlistId),!0))}),M=$(()=>{let e=[{id:`home`,label:`ホーム`,count:null}];return(k.value.length||i.value?.uploadsPlaylistId)&&e.push({id:`videos`,label:`動画`,count:k.value.length||null}),D.value.length&&e.push({id:`shorts`,label:`ショート`,count:D.value.length}),E.value.length&&e.push({id:`live`,label:`ライブ`,count:E.value.length}),T.value.length&&e.push({id:`posts`,label:`投稿`,count:T.value.length}),(O.value.length||ee.value.length)&&e.push({id:`playlists`,label:`再生リスト`,count:O.value.length||ee.value.length}),e.push({id:`about`,label:`概要`,count:null}),e}),N=$(()=>kazuVideoWebpSource(v.value)),P=$(()=>{let e=ne(v.value?.title).replace(/\s+/g,` `).toLocaleLowerCase();return[v.value?.author,v.value?.viewCount,v.value?.published].filter(Boolean).filter(t=>{let n=ne(t).replace(/\s+/g,` `).toLocaleLowerCase();return n&&(!e||n!==e&&!(e.length>=6&&n.includes(e)))}).filter((e,t,n)=>n.indexOf(e)===t)}),F=$(()=>v.value?.isLive||v.value?.streamStatus===`live`?`● ライブ配信中`:v.value?.isUpcoming||v.value?.streamStatus===`upcoming`?`配信予定`:v.value?.streamStatus===`ended`?`配信済み`:`注目のコンテンツ`);function te(e){let t=new Set;return(e||[]).filter((e,n)=>{if(!e)return!1;let r=e.videoId||e.playlistId||e.postId||e.url||`${e.type}:${e.title}:${n}`;return!t.has(r)&&(t.add(r),!0)})}function ne(e){return String(e||``).replace(/<br\s*\/?>/gi,`
`).replace(/<[^>]+>/g,``).trim()}function I(e,t){return e.videoId||e.playlistId||e.postId||e.url||`${e.type}-${t}`}function re(e,t){return e.playlistId||e.browseId||`${e.type}-${e.title}-${t}`}function ie(e){return{videos:`動画`,shorts:`ショート`,live:`ライブ`,posts:`投稿`,playlists:`再生リスト`,members:`メンバー向け`,mixed:`ミックス`}[e]||`コンテンツ`}function ae(e){return{videos:`▷`,shorts:`▯`,live:`◉`,posts:`◫`,playlists:`▤`,members:`♢`,mixed:`◇`}[e]||`◇`}function oe(e){return e.type===`posts`?`post`:e.type===`shorts`?`short`:`shelf`}function L(e,t){let n=m.get(e);n!==t&&(n&&g?.unobserve(n),t?(m.set(e,t),g?.observe(t),vn(()=>se(e))):(m.delete(e),delete p[e]))}function se(e){let t=m.get(e);if(!t)return;let n=Math.max(0,t.scrollWidth-t.clientWidth),r=Math.max(0,t.scrollLeft),i=r>2,a=n-r>2,o=p[e];(o?.canScrollLeft!==i||o?.canScrollRight!==a)&&(p[e]={canScrollLeft:i,canScrollRight:a})}function ce(e){return p[e]?.canScrollLeft===!0}function le(e){return p[e]?.canScrollRight===!0}function ue(e,t){let n=m.get(e);if(!n)return;let r=window.matchMedia?.(`(prefers-reduced-motion: reduce)`)?.matches;n.scrollBy({left:t*n.clientWidth*.85,behavior:r?`auto`:`smooth`})}function de(){c.value=zS.isSubscribed(r.value)}function fe(e){e.key===`subscriptions_v1`&&de()}async function pe(){let e=r.value;if(e&&i.value)try{if(zS.isSubscribed(e))zS.removeSubscription(e),c.value=!1;else{let t=i.value.avatar||null;if(zS.addSubscription({id:e,name:i.value.title||``,icon:t}),c.value=!0,t&&!t.startsWith(`data:`))try{let n=await zS.fetchImageAsBase64(t);n&&zS.updateSubscription(e,{icon:n})}catch(e){console.warn(`チャンネルアイコンの保存に失敗しました`,e)}}window.dispatchEvent(new CustomEvent(`subscriptions-changed`))}catch(e){console.error(`チャンネル登録状態の更新に失敗しました`,e)}}function me(){u.value=!1,d.value=!1,f.value=!1,l.value=!1}async function he(e){if(!e){i.value=null,s.value=`チャンネルIDが指定されていません。`;return}let t=++h;o.value=!0,s.value=``,i.value=null,me();try{let n=await _p(e,{retries:2,timeout:3e4});if(t!==h||e!==r.value)return;let a=Dg(n);if(!a?.title)throw Error(`チャンネル名を取得できませんでした`);i.value=a}catch(n){if(t!==h||e!==r.value)return;console.error(`チャンネル情報取得失敗:`,n),i.value=null,s.value=n?.message||`チャンネル情報の取得に失敗しました。`}finally{t===h&&(o.value=!1)}}function ge(){he(r.value)}function _e(e){if(!kazuAdvanceWebp(e.currentTarget,kazuVideoWebpSources(v.value)))f.value=!0}function kazuFeatureLoad(e){if(kazuWebpPlaceholder(e.target,v.value?.videoId))_e(e)}return xr(()=>{typeof ResizeObserver<`u`&&(g=new ResizeObserver(e=>{e.forEach(({target:e})=>{for(let[t,n]of m)if(n===e){se(t);break}})}),m.forEach(e=>g.observe(e))),he(r.value),de(),window.addEventListener(`subscriptions-changed`,de),window.addEventListener(`storage`,fe)}),U(r,(e,t)=>{e!==t&&(a.value=`home`,he(e),de(),window.scrollTo({top:0,behavior:`auto`}))}),U(M,e=>{e.some(e=>e.id===a.value)||(a.value=`home`)}),U(()=>i.value?.title,e=>{document.title=e||(o.value?`読み込み中…`:`チャンネル`)},{immediate:!0}),Tr(()=>{h+=1,g?.disconnect(),g=null,m.clear(),window.removeEventListener(`subscriptions-changed`,de),window.removeEventListener(`storage`,fe)}),(e,t)=>{let n=jr(`router-link`);return K(),q(`main`,QC,[o.value?(K(),q(`section`,$C,[t[4]||=ma(`<div class="skeleton banner-skeleton" data-v-04a71afe></div><div class="loading-identity" data-v-04a71afe><div class="skeleton avatar-skeleton" data-v-04a71afe></div><div class="loading-copy" data-v-04a71afe><div class="skeleton line line-title" data-v-04a71afe></div><div class="skeleton line line-meta" data-v-04a71afe></div><div class="skeleton line line-description" data-v-04a71afe></div></div></div><div class="skeleton tabs-skeleton" data-v-04a71afe></div>`,3),Y(`div`,ew,[(K(),q(G,null,W(8,e=>Y(`div`,{key:e,class:`loading-card`},[...t[3]||=[Y(`div`,{class:`skeleton loading-thumbnail`},null,-1),Y(`div`,{class:`skeleton line`},null,-1),Y(`div`,{class:`skeleton line line-short`},null,-1)]])),64))])])):s.value||!i.value?(K(),q(`section`,tw,[t[5]||=Y(`div`,{class:`error-mark`,"aria-hidden":`true`},`!`,-1),t[6]||=Y(`h1`,null,`チャンネルを読み込めませんでした`,-1),Y(`p`,null,z(s.value||`チャンネル情報を取得できませんでした。`),1),Y(`button`,{type:`button`,class:`primary-button`,onClick:ge},`もう一度試す`)])):(K(),q(G,{key:2},[Y(`header`,nw,[Y(`div`,{class:R([`banner`,{"has-image":i.value.banner&&!d.value}])},[i.value.banner&&!d.value?(K(),q(`img`,{key:0,src:i.value.banner,alt:``,class:`banner-image`,onError:t[0]||=e=>d.value=!0},null,40,rw)):Q(``,!0),t[7]||=Y(`div`,{class:`banner-pattern`,"aria-hidden":`true`},null,-1)],2),Y(`div`,iw,[Y(`div`,aw,[i.value.avatar&&!u.value?(K(),q(`img`,{key:0,src:i.value.avatar,alt:`${i.value.title}のチャンネルアイコン`,class:`channel-avatar`,onError:t[1]||=e=>u.value=!0},null,40,ow)):(K(),q(`div`,sw,z(S.value),1))]),Y(`div`,cw,[Y(`div`,lw,[Y(`div`,null,[Y(`h1`,null,z(i.value.title),1)]),Y(`div`,uw,[Y(`button`,{type:`button`,class:R([`subscribe-button`,{subscribed:c.value}]),"aria-pressed":c.value,onClick:pe},[Y(`span`,fw,z(c.value?`✓`:`+`),1),Z(` `+z(c.value?`登録済み`:`チャンネル登録`),1)],10,dw),Y(`a`,{href:C.value,target:`_blank`,rel:`noopener noreferrer`,class:`secondary-button`},`YouTube ↗`,8,pw)])]),Y(`div`,mw,[i.value.videoCount?(K(),q(`span`,hw,z(i.value.videoCount),1)):Q(``,!0),i.value.channelId?(K(),q(`span`,gw,`ID:`+z(i.value.channelId),1)):Q(``,!0)]),b.value?(K(),q(`div`,_w,[Y(`p`,{class:R([`hero-description`,{expanded:l.value}])},z(b.value),3),x.value?(K(),q(`button`,{key:0,type:`button`,class:`text-button`,onClick:t[2]||=e=>l.value=!l.value},z(l.value?`閉じる`:`もっと見る`),1)):Q(``,!0)])):Q(``,!0)])])]),Y(`nav`,vw,[Y(`div`,yw,[(K(!0),q(G,null,W(M.value,e=>(K(),q(`button`,{key:e.id,type:`button`,role:`tab`,"aria-selected":a.value===e.id,class:R({active:a.value===e.id}),onClick:t=>a.value=e.id},[Z(z(e.label)+` `,1),e.count===null?Q(``,!0):(K(),q(`span`,xw,z(e.count),1))],10,bw))),128))])]),Y(`div`,Sw,[a.value===`home`?(K(),q(G,{key:0},[v.value?.videoId?(K(),q(`section`,Cw,[t[11]||=Y(`div`,{class:`section-kicker`},`FEATURED`,-1),X(n,{to:`/watch?v=${v.value.videoId}`,class:`featured-card`},{default:Mn(()=>[Y(`div`,ww,[N.value&&!f.value?(K(),q(`img`,{key:0,src:N.value,alt:v.value.title,onLoad:kazuFeatureLoad,onError:_e},null,40,Tw)):(K(),q(`div`,Ew,`▶`)),t[8]||=Y(`div`,{class:`feature-overlay`},null,-1),t[9]||=Y(`span`,{class:`feature-play`,"aria-hidden":`true`},`▶`,-1),v.value.duration?(K(),q(`span`,Dw,z(v.value.duration),1)):Q(``,!0)]),Y(`div`,Ow,[F.value?(K(),q(`div`,kw,z(F.value),1)):Q(``,!0),Y(`h2`,null,z(v.value.title||`注目の動画`),1),P.value.length?(K(),q(`div`,Aw,[(K(!0),q(G,null,W(P.value,e=>(K(),q(`span`,{key:e},z(e),1))),128))])):Q(``,!0),v.value.description?(K(),q(`p`,jw,z(ne(v.value.description)),1)):Q(``,!0),v.value.badges?.length?(K(),q(`div`,Mw,[(K(!0),q(G,null,W(v.value.badges,e=>(K(),q(`span`,{key:e},z(e),1))),128))])):Q(``,!0),t[10]||=Y(`strong`,{class:`watch-action`},[Z(`今すぐ見る `),Y(`span`,null,`→`)],-1)])]),_:1},8,[`to`])])):Q(``,!0),(K(!0),q(G,null,W(y.value,(e,r)=>(K(),q(`section`,{key:re(e,r),class:`channel-section`},[Y(`div`,Nw,[Y(`div`,Pw,[e.playlistId?(K(),J(n,{key:0,to:`/playlist?list=${encodeURIComponent(e.playlistId)}`,class:`section-icon section-icon-link`,"aria-label":`${e.title}をすべて再生`,title:`すべて再生`},{default:Mn(()=>[Z(z(ae(e.type)),1)]),_:2},1032,[`to`,`aria-label`])):(K(),q(`span`,Fw,z(ae(e.type)),1)),Y(`div`,null,[Y(`h2`,null,z(e.title),1),Y(`p`,null,z(e.items.length)+`件 · `+z(ie(e.type)),1)])]),e.playlistId?(K(),J(n,{key:0,to:`/playlist?list=${encodeURIComponent(e.playlistId)}`,class:`section-link`},{default:Mn(()=>[...t[12]||=[Z(` すべて再生 → `,-1)]]),_:1},8,[`to`])):Q(``,!0)]),Y(`div`,{class:R([`section-track-shell`,e.type])},[ce(re(e,r))?(K(),q(`button`,{key:0,type:`button`,class:`section-scroll-button scroll-left`,"aria-label":`${e.title}を左にスクロール`,onClick:t=>ue(re(e,r),-1)},[...t[13]||=[Y(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`},[Y(`path`,{d:`m14.5 5-7 7 7 7`})],-1)]],8,Iw)):Q(``,!0),Y(`div`,{ref_for:!0,ref:t=>L(re(e,r),t),class:R([`section-track`,e.type]),onScrollPassive:t=>se(re(e,r))},[(K(!0),q(G,null,W(e.items,(t,n)=>(K(),J(ZC,{key:I(t,n),item:t,layout:oe(e),"playback-playlist-id":e.playlistId||``},null,8,[`item`,`layout`,`playback-playlist-id`]))),128))],42,Lw),le(re(e,r))?(K(),q(`button`,{key:1,type:`button`,class:`section-scroll-button scroll-right`,"aria-label":`${e.title}を右にスクロール`,onClick:t=>ue(re(e,r),1)},[...t[14]||=[Y(`svg`,{viewBox:`0 0 24 24`,"aria-hidden":`true`},[Y(`path`,{d:`m9.5 5 7 7-7 7`})],-1)]],8,Rw)):Q(``,!0)],2)]))),128)),!y.value.length&&!v.value?.videoId?(K(),q(`section`,zw,[...t[15]||=[Y(`span`,{"aria-hidden":`true`},`□`,-1),Y(`h2`,null,`ホームコンテンツがありません`,-1),Y(`p`,null,`「動画」タブからアップロード一覧を確認できます。`,-1)]])):Q(``,!0)],64)):a.value===`videos`?(K(),q(G,{key:1},[t[19]||=Y(`div`,{class:`page-heading`},[Y(`div`,null,[Y(`span`,{class:`section-kicker`},`VIDEOS`),Y(`h2`,null,`動画`),Y(`p`,null,`ホームで取得できた詳細情報と、アップロード一覧をまとめて表示します。`)])],-1),k.value.length?(K(),q(`section`,Bw,[(K(!0),q(G,null,W(k.value,(e,t)=>(K(),J(ZC,{key:I(e,t),item:e,layout:`grid`},null,8,[`item`]))),128))])):Q(``,!0),i.value.uploadsPlaylistId?(K(),q(`section`,Vw,[Y(`div`,Hw,[t[17]||=Y(`h3`,null,`すべてのアップロード`,-1),X(n,{to:`/playlist?list=${encodeURIComponent(i.value.uploadsPlaylistId)}`},{default:Mn(()=>[...t[16]||=[Z(` 再生リストで開く → `,-1)]]),_:1},8,[`to`])]),X(f_,{"playlist-id":i.value.uploadsPlaylistId,displayType:`channel`},null,8,[`playlist-id`])])):Q(``,!0),!k.value.length&&!i.value.uploadsPlaylistId?(K(),q(`section`,Uw,[...t[18]||=[Y(`h2`,null,`動画が見つかりませんでした`,-1)]])):Q(``,!0)],64)):a.value===`shorts`?(K(),q(G,{key:2},[Y(`div`,Ww,[Y(`div`,null,[t[20]||=Y(`span`,{class:`section-kicker`},`SHORTS`,-1),t[21]||=Y(`h2`,null,`ショート`,-1),Y(`p`,null,z(D.value.length)+`件のコンテンツ`,1)])]),Y(`section`,Gw,[(K(!0),q(G,null,W(D.value,(e,t)=>(K(),J(ZC,{key:I(e,t),item:e,layout:`short`},null,8,[`item`]))),128))])],64)):a.value===`live`?(K(),q(G,{key:3},[Y(`div`,Kw,[Y(`div`,null,[t[22]||=Y(`span`,{class:`section-kicker`},`LIVE`,-1),t[23]||=Y(`h2`,null,`ライブ・配信`,-1),Y(`p`,null,z(E.value.length)+`件のコンテンツ`,1)])]),Y(`section`,qw,[(K(!0),q(G,null,W(E.value,(e,t)=>(K(),J(ZC,{key:I(e,t),item:e,layout:`grid`},null,8,[`item`]))),128))])],64)):a.value===`posts`?(K(),q(G,{key:4},[Y(`div`,Jw,[Y(`div`,null,[t[24]||=Y(`span`,{class:`section-kicker`},`COMMUNITY`,-1),t[25]||=Y(`h2`,null,`投稿`,-1),Y(`p`,null,z(T.value.length)+`件のコンテンツ`,1)])]),Y(`section`,Yw,[(K(!0),q(G,null,W(T.value,(e,t)=>(K(),J(ZC,{key:I(e,t),item:e,layout:`post`},null,8,[`item`]))),128))])],64)):a.value===`playlists`?(K(),q(G,{key:5},[Y(`div`,Xw,[Y(`div`,null,[t[26]||=Y(`span`,{class:`section-kicker`},`COLLECTIONS`,-1),t[27]||=Y(`h2`,null,`再生リスト`,-1),Y(`p`,null,z(O.value.length||ee.value.length)+`件のコンテンツ`,1)])]),O.value.length?(K(),q(`section`,Zw,[(K(!0),q(G,null,W(O.value,(e,t)=>(K(),J(ZC,{key:I(e,t),item:e,layout:`grid`},null,8,[`item`]))),128))])):Q(``,!0),ee.value.length?(K(),q(`section`,Qw,[t[30]||=Y(`h3`,null,`ホームの再生セクション`,-1),(K(!0),q(G,null,W(ee.value,(e,r)=>(K(),J(n,{key:re(e,r),to:`/playlist?list=${encodeURIComponent(e.playlistId)}`,class:`directory-row`},{default:Mn(()=>[t[28]||=Y(`span`,{class:`directory-icon`,"aria-hidden":`true`},`▤`,-1),Y(`span`,null,[Y(`strong`,null,z(e.title),1),Y(`small`,null,z(e.items.length)+`件`,1)]),t[29]||=Y(`span`,{class:`directory-arrow`},`→`,-1)]),_:2},1032,[`to`]))),128))])):Q(``,!0)],64)):a.value===`about`?(K(),q(G,{key:6},[t[40]||=Y(`div`,{class:`page-heading`},[Y(`div`,null,[Y(`span`,{class:`section-kicker`},`ABOUT`),Y(`h2`,null,`チャンネル概要`)])],-1),Y(`div`,$w,[Y(`section`,eT,[t[31]||=Y(`h3`,null,`説明`,-1),b.value?(K(),q(`p`,tT,z(b.value),1)):(K(),q(`p`,nT,`説明はありません。`))]),Y(`aside`,rT,[t[37]||=Y(`h3`,null,`詳細`,-1),Y(`dl`,null,[i.value.videoCount?(K(),q(`div`,iT,[t[32]||=Y(`dt`,null,`チャンネル情報`,-1),Y(`dd`,null,z(i.value.videoCount),1)])):Q(``,!0),Y(`div`,null,[t[33]||=Y(`dt`,null,`チャンネルID`,-1),Y(`dd`,null,[Y(`code`,null,z(i.value.channelId||r.value),1)])]),i.value.uploadsPlaylistId?(K(),q(`div`,aT,[t[34]||=Y(`dt`,null,`アップロードID`,-1),Y(`dd`,null,[Y(`code`,null,z(i.value.uploadsPlaylistId),1)])])):Q(``,!0),Y(`div`,null,[t[35]||=Y(`dt`,null,`ホームセクション`,-1),Y(`dd`,null,z(_.value.length),1)]),Y(`div`,null,[t[36]||=Y(`dt`,null,`取得コンテンツ`,-1),Y(`dd`,null,z(j.value),1)])]),Y(`a`,{href:C.value,target:`_blank`,rel:`noopener noreferrer`,class:`wide-link`},` YouTubeでチャンネルを開く ↗ `,8,oT)])]),_.value.length?(K(),q(`section`,sT,[t[39]||=Y(`h3`,null,`取得したセクション`,-1),Y(`div`,cT,[Y(`table`,null,[t[38]||=Y(`thead`,null,[Y(`tr`,null,[Y(`th`,null,`セクション`),Y(`th`,null,`種類`),Y(`th`,null,`件数`),Y(`th`,null,`参照ID`)])],-1),Y(`tbody`,null,[(K(!0),q(G,null,W(_.value,(e,t)=>(K(),q(`tr`,{key:re(e,t)},[Y(`td`,null,z(e.title),1),Y(`td`,null,z(ie(e.type)),1),Y(`td`,null,z(e.items.length),1),Y(`td`,null,[Y(`code`,null,z(e.playlistId||e.browseId||`—`),1)])]))),128))])])])])):Q(``,!0)],64)):Q(``,!0)])],64))])}}},[[`__scopeId`,`data-v-04a71afe`]]),uT={class:`subscriptions-container`},dT={class:`subs-topbar`},fT=[`onClick`,`onContextmenu`],pT=[`src`],mT={key:1,class:`round-icon fallback`},hT={class:`name`},gT={class:`subs-content`},_T={key:2,class:`empty`},vT=Tp({__name:`SubscriptionsView`,setup(e){let t=V([]),n=V(``),r=V(``),i=V(``);function a(){t.value=zS.getSubscriptions()}function o(){a(),i.value===`new`&&s()}function s(){r.value=``;let e=[...t.value].sort((e,t)=>t.addedAt-e.addedAt).map(e=>e.id);e.length?(n.value=e.join(`====`),i.value=`new`):(n.value=``,i.value=``)}function c(e){r.value=e.id,n.value=``,i.value=e.id}function l(e){confirm(`このチャンネル登録を解除しますか？`)&&(zS.removeSubscription(e),a(),i.value===e&&(n.value=``,r.value=``,i.value=``))}return xr(()=>{a(),s(),window.addEventListener(`subscriptions-changed`,o)}),Tr(()=>{window.removeEventListener(`subscriptions-changed`,o)}),(e,a)=>(K(),q(`div`,uT,[a[1]||=Y(`h1`,{style:{"margin-block-start":`5px`,"margin-block-end":`8px`}},`登録チャンネル`,-1),Y(`div`,dT,[Y(`div`,{style:{outline:`0px`},class:R([`subs-item special`,{active:i.value===`new`}]),onClick:s},[...a[0]||=[Y(`div`,{class:`name special-label`},`新しい順`,-1)]],2),(K(!0),q(G,null,W(t.value,e=>(K(),q(`div`,{key:e.id,class:R([`subs-item`,{active:i.value===e.id}]),onClick:t=>c(e),onContextmenu:fs(t=>l(e.id),[`prevent`]),title:`右クリックで登録解除`},[e.icon?(K(),q(`img`,{key:0,src:e.icon,class:`round-icon`},null,8,pT)):(K(),q(`div`,mT)),Y(`div`,hT,z(e.name),1)],42,fT))),128))]),Y(`div`,gT,[r.value?(K(),J(lT,{key:0,"channel-id":r.value},null,8,[`channel-id`])):n.value?(K(),J(f_,{key:1,"playlist-id":n.value},null,8,[`playlist-id`])):(K(),q(`div`,_T,`登録がありません。動画の視聴ページで「登録」ボタンを押すとここに表示されます。`))])]))}},[[`__scopeId`,`data-v-9bee950b`]]),yT={class:`playlists-container`},bT={class:`playlists-header`},xT={key:0,class:`create-row`},ST=[`disabled`],CT={key:0,class:`loading-msg`},wT={key:1,class:`empty-msg`},TT={class:`playlists-grid`},ET=[`onClick`],DT={class:`pl-thumb`},OT=[`src`],kT={key:1,class:`pl-placeholder`},AT={class:`pl-overlay`},jT={class:`overlay-count`},MT={class:`pl-info`},NT={style:{color:`var(--normal-text)`},class:`pl-name`},PT={class:`pl-meta`},FT={class:`pl-count`},IT=[`onClick`],LT={key:1,class:`playlist-detail-view`},RT={class:`detail-content`},zT={class:`detail-sidebar`},BT={class:`sidebar-content`},VT={class:`detail-thumb`},HT=[`src`],UT={key:1,class:`detail-placeholder`},WT={class:`detail-title`},GT={class:`detail-stats`},KT={class:`detail-actions`},qT={class:`detail-list`},JT={key:0,class:`playlist-items`},YT={class:`index-number`},XT=[`onClick`],ZT=[`src`],QT={key:1,class:`item-thumb-placeholder`},$T={class:`item-meta`},eE=[`onClick`],tE={class:`item-sub`},nE={class:`item-actions`},rE=[`onClick`],iE={key:1,class:`empty-detail-msg`},aE=Tp({__name:`PlaylistsView`,setup(e){let t=V([]),n=V(!0),r=V(!1),i=V(``),a=V(null),o=Rs(),s=async()=>{n.value=!0,t.value=await sg(),n.value=!1};xr(s);let c=async()=>{if(i.value)try{await og(i.value,null),i.value=``,r.value=!1,await s()}catch(e){console.error(e)}},l=async e=>{if(confirm(`このプレイリストを削除しますか？`))try{await dg(e),a.value&&a.value.id===e&&(a.value=null),await s()}catch(e){console.error(e)}},u=async e=>{try{let t=await lg(e.id);a.value=t,window.scrollTo(0,0)}catch(e){console.error(e)}},d=()=>{a.value=null},f=e=>{if(!e.items||e.items.length===0)return;let t=e.items[0].id;o.push(`/watch?v=${t}&list=local-${e.id}`)},p=e=>{a.value&&o.push(`/watch?v=${e}&list=local-${a.value.id}`)},m=async(e,t)=>{try{await fg(e,t);let n=await lg(e);a.value=n,await s()}catch(e){console.error(e)}};return(e,o)=>(K(),q(`div`,yT,[a.value?(K(),q(`div`,LT,[Y(`div`,{class:`detail-header`},[Y(`button`,{class:`btn-back`,onClick:d,title:`一覧に戻る`},[...o[9]||=[Y(`svg`,{viewBox:`0 0 24 24`,class:`icon-back`},[Y(`path`,{fill:`currentColor`,d:`M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z`})],-1),Z(` 一覧に戻る `,-1)]])]),Y(`div`,RT,[Y(`div`,zT,[Y(`div`,BT,[Y(`div`,VT,[kazuVideoWebpSource(a.value.items?.[0])?(K(),q(`img`,{key:0,src:kazuVideoWebpSource(a.value.items[0]),onLoad:t=>kazuRelatedWebpLoad(t,a.value.items[0]),onError:t=>kazuRelatedWebpError(t,a.value.items[0])},null,8,HT)):(K(),q(`div`,UT,z(a.value.name.charAt(0)),1))]),Y(`h2`,WT,z(a.value.name),1),Y(`div`,GT,[Y(`span`,null,z(a.value.items?.length||0)+` 本の動画`,1),o[10]||=Y(`span`,null,`・更新: 今日`,-1)]),Y(`div`,KT,[Y(`button`,{class:`btn-play-all`,onClick:o[3]||=e=>f(a.value)},[...o[11]||=[Y(`svg`,{viewBox:`0 0 24 24`,class:`icon-play`},[Y(`path`,{fill:`currentColor`,d:`M8 5v14l11-7z`})],-1),Z(` すべて再生 `,-1)]])])]),o[12]||=Y(`div`,{class:`sidebar-bg-blur`},null,-1)]),Y(`div`,qT,[a.value.items&&a.value.items.length>0?(K(),q(`ul`,JT,[(K(!0),q(G,null,W(a.value.items,(e,t)=>(K(),q(`li`,{key:e.id,class:`list-item`},[Y(`div`,YT,z(t+1),1),Y(`div`,{class:`item-thumb-wrapper`,onClick:t=>p(e.id)},[kazuVideoWebpSource(e)?(K(),q(`img`,{key:0,src:kazuVideoWebpSource(e),class:`item-thumb`,onLoad:t=>kazuRelatedWebpLoad(t,e),onError:t=>kazuRelatedWebpError(t,e)},null,8,ZT)):(K(),q(`div`,QT))],8,XT),Y(`div`,$T,[Y(`div`,{class:`item-title`,onClick:t=>p(e.id)},z(e.title),9,eE),Y(`div`,tE,[Z(z(e.authorName)+` `,1),o[13]||=Y(`span`,{class:`separator`},`•`,-1),Z(` `+z(e.views)+` 回視聴 `,1)])]),Y(`div`,nE,[Y(`button`,{class:`btn-delete-item`,onClick:fs(t=>m(a.value.id,e.id),[`stop`]),title:`リストから削除`},[...o[14]||=[Y(`svg`,{viewBox:`0 0 24 24`},[Y(`path`,{fill:`currentColor`,d:`M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z`})],-1)]],8,rE)])]))),128))])):(K(),q(`div`,iE,` 動画が追加されていません `))])])])):(K(),q(G,{key:0},[Y(`div`,bT,[o[5]||=Y(`h1`,null,`ライブラリ`,-1),Y(`button`,{class:`create-btn`,onClick:o[0]||=e=>r.value=!r.value},[...o[4]||=[Y(`span`,{class:`icon-plus`},`+`,-1),Z(` 新規作成 `,-1)]])]),X(no,{name:`slide-down`},{default:Mn(()=>[r.value?(K(),q(`div`,xT,[Nn(Y(`input`,{"onUpdate:modelValue":o[1]||=e=>i.value=e,placeholder:`新しいプレイリスト名`,onKeyup:ms(c,[`enter`])},null,544),[[ns,i.value]]),Y(`button`,{class:`btn-primary`,onClick:c,disabled:!i.value},`作成`,8,ST),Y(`button`,{class:`btn-text`,onClick:o[2]||=e=>r.value=!1},`キャンセル`)])):Q(``,!0)]),_:1}),n.value&&!t.value.length?(K(),J(KazuSkeleton,{key:0,variant:"library",count:4,label:"ライブラリを読み込んでいます"},null,0)):!n.value&&t.value.length===0?(K(),q(`div`,wT,`プレイリストがありません`)):Q(``,!0),Y(`div`,TT,[(K(!0),q(G,null,W(t.value,e=>(K(),q(`div`,{key:e.id,class:`playlist-card`,onClick:t=>u(e)},[Y(`div`,DT,[kazuVideoWebpSource(kazuPlaylistWebpItem(e))?(K(),q(`img`,{key:0,src:kazuVideoWebpSource(kazuPlaylistWebpItem(e)),loading:`lazy`,onLoad:t=>kazuRelatedWebpLoad(t,kazuPlaylistWebpItem(e)),onError:t=>kazuRelatedWebpError(t,kazuPlaylistWebpItem(e))},null,8,OT)):(K(),q(`div`,kT,z(e.name.charAt(0)||`P`),1)),Y(`div`,AT,[Y(`span`,jT,z(e.items?.length||0),1),o[6]||=Y(`svg`,{viewBox:`0 0 24 24`,class:`icon-playlist`},[Y(`path`,{fill:`currentColor`,d:`M22 7H2v2h20V7zm-9 5H2v2h11v-2zm0 5H2v2h11v-2zm2-6v8l7-4-7-4z`})],-1)]),o[7]||=Y(`div`,{class:`hover-play`},[Y(`span`,{class:`play-all-text`},`すべて表示`)],-1)]),Y(`div`,MT,[Y(`div`,NT,z(e.name),1),Y(`div`,PT,[Y(`span`,FT,z(e.items?.length||0)+` 本の動画`,1),Y(`button`,{class:`pl-delete-icon`,onClick:fs(t=>l(e.id),[`stop`]),title:`削除`},[...o[8]||=[Y(`svg`,{viewBox:`0 0 24 24`},[Y(`path`,{fill:`currentColor`,d:`M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z`})],-1)]],8,IT)])])],8,ET))),128))])],64))]))}},[[`__scopeId`,`data-v-6a434fac`]]),oE={class:`history-header`},sE={key:0,class:`loading-msg`},cE={key:1,class:`empty-msg`},lE={key:2,class:`video-list`},uE=[`onClick`],dE={class:`thumbnail-wrapper`},fE=[`src`,`alt`],pE={class:`video-info`},mE={class:`video-title`},hE={class:`meta-info`},gE={class:`channel-name`},_E={class:`view-count`},vE={class:`video-description`},yE=[`onClick`],bE=[{path:`/shorts`,name:`Shorts`,component:createKazuShortsView(X,fp,Ex,Xu,{"1":xp,"2":(id,options)=>bp(id,{...options,origin:"siatube"}),mp4:(id,options)=>up("/api/stream/"+encodeURIComponent(id),{...options,cache:"no-store",disableProxy:true})},mp)},{path:`/`,name:`Home`,component:Vh},{path:`/watch`,name:`VideoPlayer`,component:fC,props:e=>({videoId:e.query.v})},{path:`/search`,name:`Search`,component:SC,props:e=>({query:e.query.q||``})},{path:`/channel/:id`,name:`Channel`,component:lT,props:e=>({channelId:e.params.id})},{path:`/playlist`,name:`Playlist`,component:f_,props:e=>({playlistId:e.query.list||``})},{path:`/subscriptions`,name:`Subscriptions`,component:vT},{path:`/playlists`,name:`Playlists`,component:aE},{path:`/history`,name:`History`,component:Tp(Object.assign({name:`HistoryView`},{setup(e){let t=Rs(),n=V([]),r=V(!0),i=V(window.innerWidth),a=$(()=>i.value>=1315?`with-sidebar`:i.value>=790?`compact-mode`:`no-sidebar`),o=async()=>{try{console.log(`[HistoryView] Starting loadHistory...`),r.value=!0,n.value=await Qh()}catch(e){console.error(`[HistoryView] Failed to load history:`,e),console.error(`[HistoryView] Error stack:`,e.stack),n.value=[]}finally{r.value=!1}},s=async e=>{try{await $h(e),n.value=n.value.filter(t=>t.id!==e)}catch(e){console.error(`[HistoryView] Failed to remove video:`,e)}},c=async()=>{if(confirm(`本当に履歴をクリアしますか？`))try{await eg(),n.value=[]}catch(e){console.error(`[HistoryView] Failed to clear history:`,e)}},l=e=>{t.push({path:`/watch`,query:{v:e}})},u=e=>{e.target.style.display=`none`};return xr(()=>{console.log(`[HistoryView] Component mounted`),o();let e=()=>{i.value=window.innerWidth};return window.addEventListener(`resize`,e),()=>{window.removeEventListener(`resize`,e)}}),(e,t)=>(K(),q(`div`,{class:R([`history-container`,a.value])},[Y(`div`,oE,[t[0]||=Y(`h1`,null,`履歴`,-1),n.value.length>0?(K(),q(`button`,{key:0,class:`clear-btn`,onClick:c},` 履歴をクリア `)):Q(``,!0)]),r.value?(K(),J(KazuSkeleton,{key:0,variant:"history",count:4,label:"履歴を読み込んでいます"},null,0)):n.value.length===0?(K(),q(`div`,cE,[...t[1]||=[Z(` 視聴履歴がありません`,-1),Y(`br`,null,null,-1),Z(`プライベートモードの場合、正しく動作しない場合があります。 `,-1)]])):(K(),q(`div`,lE,[(K(!0),q(G,null,W(n.value,e=>(K(),q(`div`,{key:e.id,class:`video-item`,onClick:t=>l(e.id)},[Y(`div`,dE,[Y(`img`,{src:kazuVideoWebpSource(e),alt:e.title,class:`thumbnail`,onLoad:t=>kazuRelatedWebpLoad(t,e),onError:t=>kazuRelatedWebpError(t,e)},null,40,fE)]),Y(`div`,pE,[Y(`h3`,mE,z(e.title),1),Y(`div`,hE,[Y(`span`,gE,z(e.authorName),1),t[2]||=Y(`span`,{class:`meta-separator`},`・`,-1),Y(`span`,_E,z(e.views),1)]),Y(`p`,vE,z(e.description),1)]),Y(`button`,{class:`remove-btn`,onClick:fs(t=>s(e.id),[`stop`]),title:`削除`},` ✕ `,8,yE)],8,uE))),128))]))],2))}}),[[`__scopeId`,`data-v-8d19fc92`]])},{path:`/downloads`,name:`Downloads`,component:createDownloadsView(X,createOfflineSaveButton(X))},{path:`/settings`,name:`Settings`,component:Gm},{path:`/:pathMatch(.*)*`,name:`NotFound`,redirect:`/`}],xE=Cl({history:isStandaloneMusicEdition()?createMusicMemoryHistory():Gc(),routes:bE});
// A UI navigation gate, not a security or authorization boundary.
let kazuShortsEntryAllowed=false;

function createAmbientTapCounter(){
  let taps=0;
  return {
    reset(){taps=0},
    tap(){taps+=1;if(taps!==5)return false;taps=0;return true},
  };
}
function guardShortsEntry(to){
  if(to.name!=="Shorts"){kazuShortsEntryAllowed=false;return true}
  const permitted=kazuShortsEntryAllowed;
  kazuShortsEntryAllowed=false;
  return permitted?true:{name:"Home",replace:true};
}
async function enterShortsFromSettings(router){
  if(router.currentRoute.value.name==="Shorts")return;
  kazuShortsEntryAllowed=true;
  try{await router.push({name:"Shorts"})}
  finally{kazuShortsEntryAllowed=false}
}
function isStandaloneMusicEdition(root=globalThis.document?.documentElement){
  return root?.getAttribute?.("data-kazu-edition")==="music";
}
function guardMusicEdition(to,standalone=isStandaloneMusicEdition()){
  if(standalone)return to.name==="Music"?true:{name:"Music",replace:true};
  return to.name==="Music"?{name:"Home",replace:true}:true;
}
// Keep GAS /exec and iframe addresses unchanged during Music navigation.
function createMusicMemoryHistory(){
  let entries=["/music"],index=0;
  const listeners=new Set();
  return {
    base:"",get location(){return entries[index]},get state(){return {}},
    createHref(to){return to},
    push(to){entries.splice(index+1);entries.push(to);index++},
    replace(to){entries[index]=to},
    listen(fn){listeners.add(fn);return ()=>listeners.delete(fn)},
    destroy(){listeners.clear();entries=["/music"];index=0},
    go(delta,trigger=true){
      const from=entries[index],next=Math.max(0,Math.min(entries.length-1,index+delta)),actual=next-index;
      index=next;
      if(trigger&&actual)for(const fn of listeners)fn(entries[index],from,{type:"pop",direction:actual<0?"back":"forward",delta:actual});
    }
  };
}

xE.beforeEach(to=>{const edition=guardMusicEdition(to);return edition===true?guardShortsEntry(to):edition});typeof console<`u`&&[`log`,`warn`,`error`,`info`,`debug`].forEach(e=>{try{console[e]=()=>{}}catch{}});
// Decorative placeholders: no network requests or interactive controls.
function renderKazuSkeleton(create, props = {}) {
  const variant = ["grid", "library", "history", "rows", "comment", "menu"].includes(props.variant) ? props.variant : "grid";
  const count = Math.max(1, Math.min(8, Math.trunc(Number(props.count) || 6)));
  const shape = kind => create("span", { class: "kazu-skeleton-shape kazu-skeleton-" + kind });
  const copy = () => create("div", { class: "kazu-skeleton-copy" }, [shape("line"), shape("line-mid"), shape("line-short")]);
  const items = Array.from({ length: count }, (_, index) => {
    let children;
    if (variant === "grid") children = [shape("thumb"), create("div", { class: "kazu-skeleton-details" }, [shape("avatar"), copy()])];
    else if (variant === "library") children = [shape("thumb"), create("div", { class: "kazu-skeleton-details" }, [copy()])];
    else if (variant === "comment") children = [shape("avatar"), copy()];
    else if (variant === "menu") children = [copy()];
    else children = [shape("thumb"), copy()];
    return create("div", { class: "kazu-skeleton-item", key: index }, children);
  });
  return create("div", { class: "kazu-skeleton kazu-skeleton--" + variant, role: "status", "aria-live": "polite", "aria-busy": "true" }, [
    create("span", { class: "kazu-skeleton-sr" }, props.label || "読み込み中"),
    create("div", { class: "kazu-skeleton-content", "aria-hidden": "true" }, [
      ...(props.heading ? [shape("heading")] : []),
      create("div", { class: "kazu-skeleton-items" }, items),
    ]),
  ]);
}

const KazuSkeleton = {
  name: "KazuSkeleton",
  props: {
    variant: { type: String, default: "grid" },
    count: { type: Number, default: 6 },
    label: { type: String, default: "読み込み中" },
    heading: { type: Boolean, default: false },
  },
  render() { return renderKazuSkeleton(Y, this); },
};


function finishKazuStartup({
  documentRef = globalThis.document,
  frame = globalThis.requestAnimationFrame?.bind(globalThis),
  now = () => globalThis.performance.now(),
  schedule = setTimeout,
  minimumMs = 1800,
} = {}) {
  const splash = documentRef?.getElementById("kazu-startup");
  if (!splash || splash.dataset.finishing === "1") return;
  splash.dataset.finishing = "1";
  const nextFrame = frame || (callback => schedule(callback, 0));
  nextFrame(() => nextFrame(() => {
    const measured = Number(splash.dataset.paintedAt);
    const firstPaint = splash.dataset.paintedAt !== undefined && Number.isFinite(measured)
      ? measured : now();
    const remaining = Math.max(0, minimumMs - Math.max(0, now() - firstPaint));
    schedule(() => {
      if (!splash.isConnected) return;
      splash.classList.add("kazu-startup-exit");
      schedule(() => splash.remove(), 200);
    }, remaining);
  }));
}

const KAZU_DESIGN_KEY = "kazu.design.v1";
function createKazuDesignController({documentRef,getStorage=()=>globalThis.localStorage,liquidGlassCss,youtubeCss,getLegacyDark=()=>false,mediaQuery}){
 const root=documentRef.documentElement;
 const style=documentRef.getElementById("kazu-active-design")||documentRef.createElement("style");
 style.id="kazu-active-design";
 let current="liquid-glass",previousDark=root.classList.contains("dark-mode"),saved;
 try{saved=getStorage()?.getItem(KAZU_DESIGN_KEY);}catch{}
 function apply(value,persist=false){
  const next=value==="youtube"?"youtube":"liquid-glass";
  if(current!=="youtube"&&next==="youtube")previousDark=root.classList.contains("dark-mode");
  if(current==="youtube"&&next!=="youtube")root.classList.toggle("dark-mode",previousDark);
  current=next;
  const css=next==="youtube"?youtubeCss:liquidGlassCss;
  if(style.textContent!==css)style.textContent=css;
  if(root.dataset.kazuDesign!==next)root.dataset.kazuDesign=next;
  if(next==="youtube")root.classList.toggle("dark-mode",Boolean(mediaQuery?.matches));
  if(!style.isConnected)documentRef.head.appendChild(style);
  if(persist){try{getStorage()?.setItem(KAZU_DESIGN_KEY,next);}catch{}}
  return current;
 }
 try{previousDark=Boolean(getLegacyDark());}catch{}
 root.classList.toggle("dark-mode",previousDark);
 apply(saved);
 const syncAppearance=()=>{if(current==="youtube")root.classList.toggle("dark-mode",Boolean(mediaQuery?.matches));};
 if(mediaQuery?.addEventListener)mediaQuery.addEventListener("change",syncAppearance);else mediaQuery?.addListener?.(syncAppearance);
 return {get:()=>current,set:value=>apply(value,true),dispose:()=>{if(mediaQuery?.removeEventListener)mediaQuery.removeEventListener("change",syncAppearance);else mediaQuery?.removeListener?.(syncAppearance);}};
}
let kazuDesignController;
function kazuInstallDesign({liquidGlassCss,youtubeCss,getLegacyDark}){
 if(typeof document==="undefined")return;
 let mediaQuery;
 try{mediaQuery=globalThis.matchMedia?.("(prefers-color-scheme: dark)");}catch{}
 kazuDesignController?.dispose();
 kazuDesignController=createKazuDesignController({documentRef:document,liquidGlassCss,youtubeCss,getLegacyDark,mediaQuery});
}
function kazuGetDesign(){return kazuDesignController?.get()||"liquid-glass";}
function kazuSetDesign(value){return kazuDesignController?.set(value)||"liquid-glass";}
function kazuIsYouTubeDesign(){return kazuGetDesign()==="youtube";}

kazuInstallDesign({liquidGlassCss:"/* KazuTube — Liquid Glass, inspired by LINK BASE luxury mode. */\nhtml:root,html:root.dark-mode {\n  color-scheme:dark;min-height:100%;background-color:#0c2353;\n  --kg-wallpaper:url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%201920%201200%22%20width%3D%221920%22%20height%3D%221200%22%3E%3Cdefs%3E%3ClinearGradient%20id%3D%22base%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20stop-color%3D%22%23071b46%22%2F%3E%3Cstop%20offset%3D%22.48%22%20stop-color%3D%22%23194ea0%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23102d72%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22ribbon%22%20x1%3D%225%25%22%20y1%3D%2210%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20stop-color%3D%22%23257fc6%22%2F%3E%3Cstop%20offset%3D%22.4%22%20stop-color%3D%22%231565b6%22%2F%3E%3Cstop%20offset%3D%22.7%22%20stop-color%3D%22%23244caf%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23142a69%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22wave%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20stop-color%3D%22%230c4988%22%2F%3E%3Cstop%20offset%3D%22.5%22%20stop-color%3D%22%23087d9d%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%23123877%22%2F%3E%3C%2FlinearGradient%3E%3ClinearGradient%20id%3D%22edge%22%20x1%3D%220%25%22%20y1%3D%220%25%22%20x2%3D%22100%25%22%20y2%3D%22100%25%22%3E%3Cstop%20stop-color%3D%22%2392dcff%22%20stop-opacity%3D%22.58%22%2F%3E%3Cstop%20offset%3D%22.55%22%20stop-color%3D%22%235bbdf5%22%20stop-opacity%3D%22.3%22%2F%3E%3Cstop%20offset%3D%221%22%20stop-color%3D%22%2380caff%22%20stop-opacity%3D%22.15%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Cpath%20fill%3D%22url%28%23base%29%22%20d%3D%22M0%200h1920v1200H0z%22%2F%3E%3Cpath%20fill%3D%22url%28%23ribbon%29%22%20d%3D%22M-220%201110C180%20720%20350%20110%20840%2078c370-40%20600%20212%201300-165v500c-730%2035-905-303-1275-120C570%20438%20600%201020-220%201360z%22%2F%3E%3Cpath%20fill%3D%22none%22%20stroke%3D%22url%28%23edge%29%22%20stroke-width%3D%223%22%20d%3D%22M-220%201110C180%20720%20350%20110%20840%2078c370-40%20600%20212%201300-165%22%2F%3E%3Cpath%20fill%3D%22%2312336f%22%20fill-opacity%3D%22.8%22%20d%3D%22M-80%201200C600%20930%20660%20410%201130%20318c315-61%20560%2088%20880-160v1100z%22%2F%3E%3Cpath%20fill%3D%22url%28%23wave%29%22%20d%3D%22M-120%201360C560%201095%20682%20696%201150%20619c292-48%20524%2075%20950-210v900z%22%2F%3E%3Cpath%20fill%3D%22none%22%20stroke%3D%22url%28%23edge%29%22%20stroke-width%3D%224%22%20d%3D%22M-120%201360C560%201095%20682%20696%201150%20619c292-48%20524%2075%20950-210%22%2F%3E%3Cpath%20fill%3D%22none%22%20stroke%3D%22%2367caff%22%20stroke-opacity%3D%22.18%22%20stroke-width%3D%221.5%22%20d%3D%22M-90%201330C550%201070%20690%20680%201150%20590c300-55%20524%2075%20950-210%22%2F%3E%3C%2Fsvg%3E\");\n  --kg-surface:rgba(8,29,65,.32);--kg-panel:rgba(10,31,67,.88);\n  --kg-border:rgba(218,239,255,.24);--kg-highlight:rgba(220,242,255,.13);\n  --kg-spring:cubic-bezier(.22,1.36,.38,1);\n  --kg-shadow:0 6px 24px rgba(3,17,43,.19),inset 0 1px 0 rgba(255,255,255,.16);\n  --bg-primary:#153768;--bg-secondary:#214775;\n  --text-primary:#f2f8ff;--text-secondary:#d1e4f8;--border-color:var(--kg-border);--hover-bg:rgba(205,233,255,.16);\n  --accent-color:#a9dfff;--accent-weak:#d3edff;--accent-dark:#84c7f4;--on-accent:#092345;\n  --normal-color:#f2f8ff;--normal-text:#f2f8ff;--normal-back-color:#173b70;--svg-color:#ecf7ff;\n  --search-border:var(--kg-border);--link-color:#c2e7ff;--link-hover:#fff;--subscription-bc-collar:#b0dfff;\n  --video-meta-bg:var(--kg-surface);--description-bg:var(--kg-surface);--download-button:#274b78;\n  --ui-dark:#13294a;--ui-darker:#1d365c;--ui-darker2:#2d4c76;\n}\nhtml body {margin:0;min-height:100vh;min-height:100dvh;background:transparent!important;isolation:isolate;font-family:-apple-system,BlinkMacSystemFont,\"Helvetica Neue\",\"Hiragino Sans\",\"Yu Gothic\",Meiryo,sans-serif;}\nhtml body::before {content:\"\";position:fixed;inset:0;z-index:-1;pointer-events:none;background:linear-gradient(rgba(7,23,41,.5),rgba(7,23,41,.5)),var(--kg-wallpaper) center/cover no-repeat #0c2353;background-size:cover;}\nhtml body #app,html body .app-content:not(.watch-page) {background:transparent!important;min-width:0;}\n/* Fixed navigation geometry stays unchanged. */\nhtml body .header-wrapper {background:rgba(13,36,72,.76)!important;border-bottom:1px solid var(--kg-border)!important;border-radius:0 0 20px 20px;box-shadow:var(--kg-shadow)!important;-webkit-backdrop-filter:none;backdrop-filter:none;}\nhtml body .brand-name {color:#f2f8ff!important;font-weight:700!important;letter-spacing:-.045em!important;text-shadow:none!important;}\nhtml body .brand-play-icon {background:#d9efff!important;clip-path:none!important;border-radius:8px!important;}\nhtml body .brand-play-icon::after {border-left-color:#153768!important;}\nhtml body .home-button {background:transparent!important;border-radius:12px;}\nhtml body .sidebar {background:rgba(12,36,73,.78)!important;border-color:var(--kg-border)!important;border-radius:0 20px 20px 0;box-shadow:var(--kg-shadow)!important;}\nhtml body .sidebar-item {border-radius:15px!important;border-color:transparent!important;}\nhtml body .sidebar-item.active {background:rgba(184,218,255,.22)!important;color:var(--text-primary)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.13);}\nhtml body .search-input {background:rgba(6,22,49,.32)!important;border-color:var(--kg-border)!important;border-radius:999px 0 0 999px!important;color:var(--text-primary)!important;}\nhtml body .search-input:focus {border-color:#c7e9ff!important;}\nhtml body .search-input::placeholder {color:#c3d5eb;}\nhtml body .search-button {background:rgba(210,236,255,.17)!important;border-color:var(--kg-border)!important;border-radius:0 999px 999px 0!important;}\nhtml body .search-button img {filter:brightness(0) invert(1);}\nhtml body .suggestions-list {background:var(--kg-panel)!important;border:1px solid var(--kg-border)!important;margin-top:6px;border-radius:17px!important;box-shadow:var(--kg-shadow);}\nhtml body .suggestions-list li {border-radius:10px;}\nhtml body .suggestions-list li.selected {background:var(--kg-highlight)!important;}\n/* Tinted surfaces rather than expensive per-card backdrop blur. */\nhtml body :is(.video-item,.content-card,.playlist-card) {background:var(--kg-surface)!important;border:1px solid var(--kg-border)!important;border-radius:20px!important;box-shadow:var(--kg-shadow)!important;transition:transform 360ms var(--kg-spring),background-color 180ms ease,box-shadow 180ms ease;}\nhtml body :is(.thumbnail,.thumbnail-wrapper,.thumbnail-frame,.thumb-wrapper) {border-radius:15px!important;}\nhtml body :is(.thumbnail-wrapper,.thumbnail-frame,.thumb-wrapper) {background-color:rgba(4,16,38,.32);}\nhtml body .video-item .thumbnail-wrapper {border-radius:19px 19px 12px 12px!important;}\nhtml body :is(.video-title,.card-title) {color:var(--text-primary)!important;}\nhtml body :is(.video-meta,.video-metadata) {color:var(--text-secondary)!important;}\nhtml body .category-nav button {background:var(--kg-surface)!important;color:var(--text-secondary)!important;border:1px solid var(--kg-border)!important;border-radius:999px!important;}\nhtml body .category-nav button.active {background:#c8e7ff!important;color:#102b51!important;border-color:#e4f4ff!important;box-shadow:inset 0 1px 0 #fff8;}\nhtml body :is(.settings-modal,.playlist-modal,.collab-modal,.player-settings-dialog) {background:var(--kg-panel)!important;color:var(--text-primary)!important;border:1px solid var(--kg-border)!important;border-radius:24px!important;box-shadow:0 16px 48px #03142d55,inset 0 1px 0 #ffffff26!important;}\nhtml body .settings-modal {-webkit-backdrop-filter:none;backdrop-filter:none;animation-timing-function:var(--kg-spring);}\nhtml body .settings-modal-overlay {background:rgba(2,10,28,.58);}\nhtml body .settings-modal-header {border-bottom:1px solid var(--kg-border)!important;}\nhtml body .settings-modal :is(input:not([type=\"radio\"]):not([type=\"checkbox\"]):not([type=\"range\"]),select,textarea) {background:rgba(5,20,45,.50);color:var(--text-primary);border:1px solid var(--kg-border);border-radius:12px;}\nhtml body .settings-modal .proxy-jsonp-toggle.is-active {color:#b2f5ce!important;border-color:#93ddb5!important;}\nhtml body .settings-modal .proxy-check-status-success {color:#b2f5ce!important;}\nhtml body .settings-modal :is(.proxy-check-status-error,.setting-error) {color:#ffc3cf!important;}\nhtml body :is(.proxy-default-button,.proxy-jsonp-toggle,.proxy-check-retry,.cancel-button,.retry-btn,.load-more-btn,.subscribe-button) {border-radius:999px!important;}\nhtml body div.video-description {background:var(--kg-surface)!important;border:1px solid var(--kg-border);border-radius:18px;}\nhtml body .video-container {border-radius:16px;}\nhtml body input,html body select,html body textarea {accent-color:#a9dfff;}\n/* Brief press and spring release, no perpetual interaction animation. */\nhtml body :is(.sidebar-item,.category-nav button,.home-button,.toggle-sidebar-button,.settings-modal button,.retry-btn,.load-more-btn,.search-button) {transition:transform 340ms var(--kg-spring),background-color 160ms ease,color 160ms ease,border-color 160ms ease;touch-action:manipulation;}\nhtml body :is(.sidebar-item,.category-nav button,.home-button,.toggle-sidebar-button,.settings-modal button,.retry-btn,.load-more-btn,.search-button):not(:disabled):active {transform:scale(.94);transition:transform 90ms ease-out;}\nhtml body :is(.video-item,.content-card,.playlist-card):active {transform:scale(.98);transition:transform 100ms ease-out;}\nhtml body :is(.sidebar-item,.category-nav button,.home-button,.toggle-sidebar-button,.settings-modal button,.retry-btn,.load-more-btn,.search-button):focus-visible {outline:2px solid #d3edff;outline-offset:-2px;}\n@media(hover:hover) and (pointer:fine) {\n  html body .sidebar-item:not(.active):hover {background:var(--kg-highlight)!important;color:var(--text-primary)!important;}\n  html body :is(.video-item,.content-card,.playlist-card):hover:not(:active) {background:rgba(24,55,96,.52)!important;transform:translateY(-2px);box-shadow:0 9px 26px #03142d44,inset 0 1px 0 #ffffff26!important;}\n  html body .category-nav button:not(.active):hover {background:var(--kg-highlight)!important;color:var(--text-primary)!important;}\n}\n@media(max-width:789px) {\n  html body .brand-name {display:block!important;font-size:14px!important;letter-spacing:-.03em!important;}\n  html body .brand-play-icon {width:23px!important;height:17px!important;}\n  html body .header-search {min-width:0;}\n  html body .sidebar {border-radius:22px 22px 0 0;box-shadow:0 -4px 18px #03142d44!important;}\n  html body .sidebar-item {border-radius:13px!important;}\n  html body .sidebar-item.active {border-color:transparent!important;}\n  html body .settings-modal {border-radius:20px 20px 0 0!important;}\n}\n@media(prefers-reduced-motion:reduce) {\n  html body :is(.video-item,.content-card,.playlist-card,.sidebar-item,.category-nav button,.home-button,.toggle-sidebar-button,.settings-modal,.settings-modal button,.retry-btn,.load-more-btn,.search-button) {transition:none!important;animation:none!important;}\n  html body :is(.video-item,.content-card,.playlist-card,.sidebar-item,.category-nav button,.home-button,.toggle-sidebar-button,.settings-modal button,.retry-btn,.load-more-btn,.search-button) {transform:none!important;}\n}\n@media(prefers-reduced-transparency:reduce) {\n  html body :is(.header-wrapper,.sidebar,.settings-modal,.playlist-modal,.collab-modal,.player-settings-dialog,.suggestions-list) {background:#173b70!important;backdrop-filter:none!important;-webkit-backdrop-filter:none!important;}\n  html body :is(.video-item,.content-card,.playlist-card,.video-description) {background:#214775!important;}\n}\n::-webkit-scrollbar {width:6px;height:6px;}\n::-webkit-scrollbar-track {background:transparent;}\n::-webkit-scrollbar-thumb {background:rgba(205,234,255,.30);border-radius:5px;}\n::selection {background:#c8e7ff;color:#102b51;}\n\n/* KazuTube loading states. Animate one group, not each placeholder. */\n.kazu-skeleton {min-width:0;width:100%;box-sizing:border-box;}\n.kazu-skeleton-sr {position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0,0,0,0);clip-path:inset(50%);white-space:nowrap;border:0;}\n.kazu-skeleton-content {animation:kazu-skeleton-pulse 1.8s ease-in-out infinite;}\n.kazu-skeleton-items {display:grid;gap:12px;}\n.kazu-skeleton-item {min-width:0;overflow:hidden;}\n.kazu-skeleton-shape {display:block;background:#1d3045;border-radius:6px;min-width:0;}\n.kazu-skeleton-heading {width:min(220px,55%);height:21px;margin:12px 10px 4px;}\n.kazu-skeleton-thumb {aspect-ratio:16/9;width:100%;height:auto;border-radius:6px;}\n.kazu-skeleton-copy {display:flex;flex:1;min-width:0;flex-direction:column;gap:9px;}\n.kazu-skeleton-line {height:15px;width:92%;}\n.kazu-skeleton-line-mid {height:12px;width:71%;}\n.kazu-skeleton-line-short {height:11px;width:45%;}\n.kazu-skeleton-avatar {width:32px;height:32px;flex:0 0 32px;border-radius:50%;}\n.kazu-skeleton-details {display:flex;gap:10px;padding:16px;min-height:78px;box-sizing:border-box;}\n.kazu-skeleton--grid .kazu-skeleton-items {grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:1.2rem;padding:10px;}\n.kazu-skeleton--grid .kazu-skeleton-item {background:var(--bg-primary,#060b15);border:1px solid var(--border-color,#203c50);border-radius:7px;max-width:450px;}\n.kazu-skeleton--library .kazu-skeleton-items {grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr));gap:16px;}\n.kazu-skeleton--library .kazu-skeleton-details {padding:12px 0 4px;min-height:60px;}\n.kazu-skeleton--rows .kazu-skeleton-item,.kazu-skeleton--history .kazu-skeleton-item,.kazu-skeleton--comment .kazu-skeleton-item {display:flex;align-items:flex-start;gap:12px;}\n.kazu-skeleton--rows .kazu-skeleton-thumb {width:clamp(90px,42%,168px);flex-shrink:0;}\n.kazu-skeleton--history .kazu-skeleton-item {padding:12px;border-radius:7px;background:var(--bg-secondary,#101b2b);}\n.kazu-skeleton--history .kazu-skeleton-thumb {width:clamp(100px,35%,250px);flex-shrink:0;}\n.kazu-skeleton--rows .kazu-skeleton-copy,.kazu-skeleton--history .kazu-skeleton-copy {padding-top:6px;}\n.kazu-skeleton--comment .kazu-skeleton-item {padding:8px 0;border-bottom:1px solid var(--border-color,#203c50);}\n.kazu-skeleton--comment .kazu-skeleton-line {width:min(140px,45%);}\n.kazu-skeleton--comment .kazu-skeleton-line-mid {width:94%;}\n.kazu-skeleton--comment .kazu-skeleton-line-short {width:65%;}\n.kazu-skeleton--menu .kazu-skeleton-item {padding:8px 0;}\n.player-loading {isolation:isolate;background:#080f1c!important;}\n.player-loading .player-loading-content {position:relative;z-index:1;}\n.kazu-player-placeholder {position:absolute;inset:8px;display:flex;flex-direction:column;justify-content:flex-end;gap:12px;pointer-events:none;border-radius:6px;padding:14px;box-sizing:border-box;background:#132236;animation:kazu-skeleton-pulse 1.8s ease-in-out infinite;}\n.kazu-player-track {display:block;height:4px;background:#2b4259;border-radius:3px;}\n.kazu-player-controls {display:flex;align-items:center;gap:12px;}\n.kazu-player-controls .kazu-skeleton-shape {width:24px;height:14px;background:#2b4259;}\n.kazu-player-controls .kazu-player-time {width:56px;margin-right:auto;}\n.kazu-inline-skeleton {display:inline-block;flex:0 0 14px;width:14px;height:14px;border-radius:4px;background:#2b4259;animation:kazu-skeleton-pulse 1.8s ease-in-out infinite;}\n.loading-shell .skeleton,.watch-loading-state .watch-skeleton,.loading-related .watch-skeleton {background:#1d3045!important;animation:none!important;}\n.loading-shell,.loading-video-details,.loading-related {animation:kazu-skeleton-pulse 1.8s ease-in-out infinite;}\n@keyframes kazu-skeleton-pulse {0%,100%{opacity:.72;}50%{opacity:1;}}\n@media(max-width:789px) {\n  .kazu-skeleton--grid .kazu-skeleton-items {grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;}\n  .kazu-skeleton--grid .kazu-skeleton-item {max-width:none;}\n  .kazu-skeleton-details {padding:12px;gap:8px;}\n}\n@media(max-width:539px) {\n  .kazu-skeleton--grid .kazu-skeleton-items {grid-template-columns:minmax(0,1fr);padding:8px;}\n  .kazu-skeleton--history .kazu-skeleton-item {padding:8px;gap:8px;}\n  .kazu-player-placeholder {inset:4px;padding:8px;gap:8px;}\n}\n@media(prefers-reduced-motion:reduce) {\n  .kazu-skeleton-content,.kazu-player-placeholder,.kazu-inline-skeleton,.loading-shell,.loading-video-details,.loading-related {animation:none!important;opacity:1;}\n}\n\n/* Glass placeholder palette. No additional animated layers. */\nhtml body .kazu-skeleton-shape {background:rgba(210,235,255,.15);}\nhtml body :is(.kazu-skeleton--grid .kazu-skeleton-item,.kazu-skeleton--history .kazu-skeleton-item) {background:var(--kg-surface);border-color:var(--kg-border);border-radius:20px;}\nhtml body .kazu-skeleton-thumb {border-radius:15px;}\nhtml body :is(.loading-shell .skeleton,.watch-loading-state .watch-skeleton,.loading-related .watch-skeleton) {background:rgba(210,235,255,.15)!important;}\nhtml body .player-loading {background:#13294a!important;}\nhtml body .kazu-player-placeholder {background:#1d365c;border-radius:14px;}\nhtml body :is(.kazu-player-track,.kazu-player-controls .kazu-skeleton-shape,.kazu-inline-skeleton) {background:#405d83;}\n\n/* Search thumbnails are assigned only in result order; text never waits on images. */\nhtml body .kazu-ordered-thumbnail-pending {visibility:hidden;}\nhtml body .kazu-ordered-channel-placeholder {\n  display:block;width:110px;height:110px;flex:0 0 110px;\n  border-radius:50%;background:rgba(210,235,255,.10);\n}\n\n\n/* Liquid Glass 2: a single floating tab bar for every viewport.\n   Keep route handling, search, media, and the existing modal state untouched. */\nhtml:root,html:root.dark-mode {\n  --kg-surface:rgba(8,29,65,.16);\n  --kg-panel:rgba(10,31,67,.68);\n  --kg-border:rgba(225,244,255,.30);\n  --kg-dock-height:72px;\n  --kg-dock-gap:12px;\n  --kg-dock-clearance:calc(var(--kg-dock-height) + var(--kg-dock-gap) * 2 + env(safe-area-inset-bottom,0px));\n  --kg-header-height:54px;\n  --kg-tab-spring:cubic-bezier(.22,1.42,.36,1);\n}\nhtml body::before {\n  background-image:linear-gradient(rgba(7,23,41,.31),rgba(7,23,41,.31)),var(--kg-wallpaper);\n}\nhtml body #app {\n  padding-top:var(--kg-header-height)!important;\n  padding-bottom:var(--kg-dock-clearance)!important;\n  box-sizing:border-box;\n}\nhtml body #app .app-content {\n  margin-left:0!important;margin-right:0!important;\n  min-height:calc(100vh - var(--kg-header-height) - var(--kg-dock-clearance));\n  min-height:calc(100dvh - var(--kg-header-height) - var(--kg-dock-clearance));\n  transition:none;\n}\nhtml body #app .header-wrapper {\n  background:rgba(12,35,70,.35)!important;\n  -webkit-backdrop-filter:none;\n  backdrop-filter:none;\n}\nhtml body #app .toggle-sidebar-button {display:none!important;}\nhtml body #app .header-search {margin-inline:auto;min-width:0;}\nhtml body #app .search-input {background:rgba(6,22,49,.18)!important;}\nhtml body #app .search-button {background:rgba(210,236,255,.13)!important;}\nhtml body #app :is(.sidebar,.sidebar.compact-mode,.sidebar.hidden-mode,.sidebar.hidden-mode.is-open,.sidebar.watch-sidebar) {\n  position:fixed!important;display:block!important;box-sizing:border-box;\n  top:auto!important;left:0!important;right:0!important;\n  bottom:calc(var(--kg-dock-gap) + env(safe-area-inset-bottom,0px))!important;\n  width:min(570px,calc(100% - 24px))!important;\n  height:var(--kg-dock-height)!important;max-height:none!important;\n  margin:0 auto!important;padding:6px!important;\n  overflow:hidden!important;overscroll-behavior:contain;\n  border:1px solid rgba(224,244,255,.40)!important;border-radius:36px!important;\n  background:linear-gradient(160deg,rgba(230,247,255,.13),rgba(198,231,255,.035) 58%),rgba(9,30,66,.29)!important;\n  box-shadow:0 8px 30px #02142f40,inset 0 1px 1px #ffffff55,inset 0 -1px 1px #d5edff22!important;\n  -webkit-backdrop-filter:none!important;\n  backdrop-filter:none!important;\n  touch-action:manipulation;z-index:1200!important;transition:none!important;\n}\nhtml body #app .sidebar .sidebar-nav {\n  position:relative;isolation:isolate;\n  display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr));\n  flex-direction:row!important;\n  width:100%;height:100%;min-width:0;\n  padding:0!important;margin:0;gap:0;overflow:visible!important;\n}\nhtml body #app .sidebar :is(.sidebar-item,.sidebar-item.sidebar-button) {\n  position:relative;z-index:1;display:flex!important;\n  flex-direction:column!important;align-items:center;justify-content:center;\n  width:100%!important;height:100%;min-height:0!important;min-width:0;\n  margin:0!important;padding:4px 2px!important;gap:3px;\n  border:0!important;border-radius:30px!important;\n  color:var(--text-primary)!important;background:transparent!important;box-shadow:none!important;\n  font:inherit;text-align:center;\n  transition:transform 360ms var(--kg-tab-spring),color 160ms ease!important;\n}\nhtml body #app .sidebar .sidebar-item.active {\n  background:rgba(214,238,255,.22)!important;color:#f6fbff!important;\n}\nhtml body #app .sidebar .sidebar-icon {margin:0!important;flex-shrink:0;transition:transform 360ms var(--kg-tab-spring);}\nhtml body #app .sidebar .sidebar-label {\n  display:block!important;width:100%;max-width:100%!important;min-width:0;\n  font-size:clamp(10px,1.8vw,12px)!important;\n  line-height:1.2!important;text-align:center;white-space:nowrap;\n  overflow:hidden;text-overflow:ellipsis;text-shadow:0 1px 2px #06193488;\n}\nhtml body #app .sidebar .sidebar-item:active {transform:scale(.91);transition:transform 95ms ease-out!important;}\nhtml body #app .sidebar .sidebar-item:active .sidebar-icon {transform:scale(1.13);}\nhtml body #app .sidebar .sidebar-item:focus-visible {outline:2px solid #d3edff;outline-offset:-3px;}\n@media (hover:hover) and (pointer:fine) {\n  html body #app .sidebar .sidebar-item:not(.active):hover .sidebar-icon {transform:translateY(-2px) scale(1.06);}\n}\n\n/* One moving lens, not five independently animated glass surfaces.\n   :has() uses the existing active route classes; older browsers retain a\n   conventional selected-tab background without requiring any JavaScript. */\n@supports selector(.sidebar-nav:has(.sidebar-item.active)) {\n  html body #app .sidebar .sidebar-nav {--kg-tab-index:0;--kg-tab-visible:0;--kg-tab-x:1;--kg-tab-y:1;}\n  html body #app .sidebar .sidebar-nav:has(.sidebar-item:nth-child(1).active) {--kg-tab-index:0;--kg-tab-visible:1;}\n  html body #app .sidebar .sidebar-nav:has(.sidebar-item:nth-child(2).active) {--kg-tab-index:1;--kg-tab-visible:1;}\n  html body #app .sidebar .sidebar-nav:has(.sidebar-item:nth-child(3).active) {--kg-tab-index:2;--kg-tab-visible:1;}\n  html body #app .sidebar .sidebar-nav:has(.sidebar-item:nth-child(4).active) {--kg-tab-index:3;--kg-tab-visible:1;}\n  html body #app .sidebar .sidebar-nav:has(.sidebar-item:nth-child(5).active) {--kg-tab-index:4;--kg-tab-visible:1;}\n  html body #app .sidebar .sidebar-nav:has(.sidebar-item:nth-child(6).active),\n  html body.settings-modal-open #app .sidebar .sidebar-nav {--kg-tab-index:5;--kg-tab-visible:1;}\n  html body #app .sidebar .sidebar-nav:has(.sidebar-item:nth-child(1):active) {--kg-tab-index:0;--kg-tab-visible:1;--kg-tab-x:1.07;--kg-tab-y:.92;}\n  html body #app .sidebar .sidebar-nav:has(.sidebar-item:nth-child(2):active) {--kg-tab-index:1;--kg-tab-visible:1;--kg-tab-x:1.07;--kg-tab-y:.92;}\n  html body #app .sidebar .sidebar-nav:has(.sidebar-item:nth-child(3):active) {--kg-tab-index:2;--kg-tab-visible:1;--kg-tab-x:1.07;--kg-tab-y:.92;}\n  html body #app .sidebar .sidebar-nav:has(.sidebar-item:nth-child(4):active) {--kg-tab-index:3;--kg-tab-visible:1;--kg-tab-x:1.07;--kg-tab-y:.92;}\n  html body #app .sidebar .sidebar-nav:has(.sidebar-item:nth-child(5):active) {--kg-tab-index:4;--kg-tab-visible:1;--kg-tab-x:1.07;--kg-tab-y:.92;}\n  html body #app .sidebar .sidebar-nav:has(.sidebar-item:nth-child(6):active) {--kg-tab-index:5;--kg-tab-visible:1;--kg-tab-x:1.07;--kg-tab-y:.92;}\n  html body #app .sidebar .sidebar-nav::before {\n    content:\"\";position:absolute;z-index:0;pointer-events:none;\n    top:0;bottom:0;left:0;width:calc(100% / 6);box-sizing:border-box;border-radius:999px;\n    background:linear-gradient(155deg,rgba(247,253,255,.30),rgba(208,235,255,.12) 60%,rgba(228,246,255,.21));\n    border:1px solid rgba(232,249,255,.44);\n    box-shadow:0 3px 12px #00163030,inset 0 1px 2px #ffffff66,inset 0 -1px 1px #ffffff33;\n    opacity:var(--kg-tab-visible);\n    transform:translateX(calc(var(--kg-tab-index) * 100%)) scale(var(--kg-tab-x),var(--kg-tab-y));\n    transition:transform 440ms var(--kg-tab-spring),opacity 150ms ease;\n  }\n  html body #app .sidebar .sidebar-item.active {background:transparent!important;}\n}\n/* Settings is a floating glass sheet above the tab bar. The existing modal\n   overlay still captures outside clicks; the dock remains visible underneath. */\nhtml body #app .settings-modal-overlay {inset:0!important;background:rgba(2,10,28,.27)!important;}\nhtml body #app .settings-modal {\n  box-sizing:border-box;top:auto!important;left:0!important;right:0!important;\n  bottom:var(--kg-dock-clearance)!important;\n  width:min(520px,calc(100% - 24px))!important;max-width:none!important;\n  height:min(700px,calc(100vh - var(--kg-header-height) - var(--kg-dock-clearance) - 12px));\n  height:min(700px,calc(100dvh - var(--kg-header-height) - var(--kg-dock-clearance) - 12px));\n  margin:0 auto!important;padding-bottom:0!important;\n  background:rgba(10,31,67,.68)!important;border-radius:28px!important;\n  -webkit-backdrop-filter:none;\n  backdrop-filter:none;\n  animation:kg-glass-sheet-in 400ms var(--kg-tab-spring) both!important;\n}\nhtml body #app .settings-modal-content {min-height:0;overscroll-behavior:contain;}\n@keyframes kg-glass-sheet-in {\n  from {opacity:0;transform:translateY(18px) scale(.96);}\n  to {opacity:1;transform:translateY(0) scale(1);}\n}\nhtml body #app .watch-footer {background:var(--kg-surface)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;border-radius:20px;}\nhtml body #app .autoplay-notification {bottom:var(--kg-dock-clearance)!important;}\n@media(max-width:789px) {\n  html:root,html:root.dark-mode {--kg-header-height:64px;--kg-dock-gap:9px;--kg-dock-height:68px;}\n}\n@media(max-height:440px) and (orientation:landscape) {\n  html:root,html:root.dark-mode {--kg-dock-height:54px;--kg-dock-gap:5px;}\n  html body #app .sidebar .sidebar-item {gap:1px;}\n  html body #app .sidebar .sidebar-icon svg {height:20px;width:20px;}\n}\n@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))) {\n  html body #app :is(.sidebar,.header-wrapper,.settings-modal) {background:#173b70!important;}\n}\n@media(prefers-reduced-motion:reduce) {\n  html body #app .sidebar .sidebar-nav::before,\n  html body #app .sidebar .sidebar-item,\n  html body #app .sidebar .sidebar-icon {transition:none!important;}\n  html body #app .sidebar .sidebar-item,\n  html body #app .sidebar .sidebar-icon {transform:none!important;}\n  html body #app .settings-modal {animation:none!important;}\n}\n@media(prefers-reduced-transparency:reduce) {\n  html body #app :is(.header-wrapper,.sidebar,.settings-modal) {background:#173b70!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important;}\n  html body #app .sidebar .sidebar-nav::before {background:#416e9d;border-color:#85aaca;}\n  html body :is(.video-item,.content-card,.playlist-card,.video-description) {background:#214775!important;}\n}\n\n/* Description readability: a padded glass panel on watch pages, plain text in history. */\nhtml body #app div.video-description {\n  box-sizing:border-box;\n  min-width:0;\n  padding:clamp(12px,1.7vw,20px);\n  margin:16px 0 20px;\n  font-size:.95rem;\n  line-height:1.8;\n  overflow-wrap:anywhere;\n  word-break:normal;\n}\nhtml body #app .video-description > .description-preview {\n  max-height:7.2em;\n  margin:0;\n  overflow:hidden;\n  white-space:pre-wrap;\n}\nhtml body #app .description-preview p {margin:0;}\nhtml body #app .video-description > .description-full {\n  margin:0;\n  white-space:pre-wrap;\n  overflow-wrap:anywhere;\n  word-break:normal;\n}\nhtml body #app .video-description > .description-toggle {\n  display:inline-flex;\n  align-items:center;\n  box-sizing:border-box;\n  min-height:36px;\n  margin:12px 0 0;\n  padding:5px 12px;\n  border:1px solid var(--kg-border);\n  border-radius:999px;\n  background:var(--kg-highlight);\n  color:var(--text-primary);\n  font-size:.875rem;\n  line-height:1.4;\n  white-space:normal;\n}\nhtml body #app .description-toggle:focus-visible {\n  outline:2px solid var(--accent-color);\n  outline-offset:3px;\n}\nhtml body #app .history-container .video-info > p.video-description {\n  background:transparent!important;\n  border:0!important;\n  border-radius:0;\n  padding:0;\n  margin:2px 0 0;\n  color:var(--text-secondary);\n  font-size:.875rem;\n  line-height:1.65;\n  white-space:normal;\n  overflow-wrap:anywhere;\n  word-break:normal;\n  display:-webkit-box;\n  -webkit-box-orient:vertical;\n  -webkit-line-clamp:2;\n  overflow:hidden;\n}\n\n/* Liquid Glass 3: a single continuously moving, interruptible spring lens. */\nhtml body #app .sidebar .sidebar-nav[data-kg-spring] .sidebar-item.active {background:transparent!important;}\nhtml body #app .sidebar .sidebar-nav[data-kg-spring]::before {\n  content:\"\";position:absolute;pointer-events:none;z-index:0;\n  left:0;top:1px;bottom:1px;width:calc(100% / 6);box-sizing:border-box;border-radius:999px;\n  border:1px solid rgba(245,253,255,.67);\n  background:linear-gradient(161deg,rgba(255,255,255,.38),rgba(208,235,255,.07) 46%,rgba(230,247,255,.23));\n  box-shadow:0 5px 14px rgba(0,16,45,.22),inset 0 1.5px 2px rgba(255,255,255,.75),inset 0 -1px 2px rgba(225,244,255,.35);\n  opacity:var(--kg-lens-opacity,0);\n  transform:translate3d(var(--kg-lens-offset,0%),0,0) scale(var(--kg-lens-scale-x,1),var(--kg-lens-scale-y,1));\n  transform-origin:50% 50%;transition:none!important;will-change:transform,opacity;\n}\nhtml body #app .sidebar .sidebar-nav[data-kg-spring] .sidebar-item {\n  -webkit-tap-highlight-color:transparent;transition:transform 440ms cubic-bezier(.16,1.55,.42,1),color 180ms ease!important;\n}\nhtml body #app .sidebar .sidebar-nav[data-kg-spring] .sidebar-icon {transition:transform 480ms cubic-bezier(.16,1.65,.38,1);}\nhtml body #app .sidebar .sidebar-nav[data-kg-spring] .sidebar-item[data-kg-pressed] {transform:scale(.95,.92);transition:transform 100ms ease-out!important;}\nhtml body #app .sidebar .sidebar-nav[data-kg-spring] .sidebar-item[data-kg-pressed] .sidebar-icon {transform:translateY(-2px) scale(1.16);transition:transform 125ms ease-out;}\n/* Settings sheet expands from the dock and settles; reverse on dismissal. */\nhtml body #app .settings-wrapper {position:fixed;inset:0;z-index:9998;pointer-events:none;}\nhtml body #app .settings-wrapper .settings-modal {pointer-events:auto;transform-origin:50% 100%;animation:none!important;}\nhtml body #app .settings-wrapper .settings-modal-overlay {animation:none!important;}\nhtml body #app .settings-wrapper.kg-sheet-enter-active {transition:opacity 520ms ease;}\nhtml body #app .settings-wrapper.kg-sheet-leave-active {transition:opacity 300ms ease;pointer-events:none;}\nhtml body #app .settings-wrapper.kg-sheet-leave-active :is(.settings-modal,.settings-modal-overlay) {pointer-events:none;}\nhtml body #app .settings-wrapper.kg-sheet-enter-from,\nhtml body #app .settings-wrapper.kg-sheet-leave-to {opacity:0;}\nhtml body #app .settings-wrapper.kg-sheet-enter-active .settings-modal {animation:kg-elastic-sheet-in 520ms both!important;}\nhtml body #app .settings-wrapper.kg-sheet-leave-active .settings-modal {animation:kg-elastic-sheet-out 300ms both!important;}\n@keyframes kg-elastic-sheet-in {\n  0% {transform:translate3d(0,34px,0) scale(.88,.76);animation-timing-function:cubic-bezier(.12,.76,.25,1);}\n  55% {transform:translate3d(0,-7px,0) scale(1.018,1.024);animation-timing-function:ease-in-out;}\n  77% {transform:translate3d(0,2px,0) scale(.996,.991);animation-timing-function:ease-out;}\n  100% {transform:translate3d(0,0,0) scale(1);}\n}\n@keyframes kg-elastic-sheet-out {\n  0% {transform:translate3d(0,0,0) scale(1);animation-timing-function:ease-in-out;}\n  30% {transform:translate3d(0,-3px,0) scale(1.006,1.012);animation-timing-function:cubic-bezier(.36,0,.7,.45);}\n  100% {transform:translate3d(0,38px,0) scale(.88,.77);}\n}\n@media(prefers-reduced-motion:reduce) {\n  html body #app .sidebar .sidebar-nav[data-kg-spring] .sidebar-item,\n  html body #app .sidebar .sidebar-nav[data-kg-spring] .sidebar-icon {transform:none!important;transition:none!important;}\n  html body #app .settings-wrapper:is(.kg-sheet-enter-active,.kg-sheet-leave-active) {transition:none!important;}\n  html body #app .settings-wrapper:is(.kg-sheet-enter-active,.kg-sheet-leave-active) .settings-modal {animation:none!important;}\n}\n@media(prefers-reduced-transparency:reduce) {\n  html body #app .sidebar .sidebar-nav[data-kg-spring]::before {background:#416e9d;border-color:#85aaca;box-shadow:none;}\n}\n\n/* KazuTube performance glass: preserve tinted surfaces and dock geometry\n   without live background sampling or a per-frame JavaScript spring. */\nhtml:root,html:root.dark-mode {\n  --kg-shadow:0 2px 8px rgba(3,17,43,.15);\n  --kg-spring:cubic-bezier(.22,1.12,.36,1);\n  --kg-tab-spring:cubic-bezier(.22,1.18,.36,1);\n  --kg-panel:rgba(10,31,67,.94);\n}\nhtml body #app .header-wrapper {\n  background:rgba(13,36,72,.88)!important;\n  -webkit-backdrop-filter:none!important;backdrop-filter:none!important;\n  box-shadow:var(--kg-shadow)!important;\n}\nhtml body #app :is(.sidebar,.sidebar.compact-mode,.sidebar.hidden-mode,.sidebar.hidden-mode.is-open,.sidebar.watch-sidebar) {\n  background:linear-gradient(160deg,rgba(230,247,255,.12),rgba(198,231,255,.025) 58%),rgba(9,30,66,.88)!important;\n  -webkit-backdrop-filter:none!important;backdrop-filter:none!important;\n  box-shadow:0 3px 10px #02142f40,inset 0 1px 0 #ffffff40!important;\n}\nhtml body #app .settings-modal {\n  background:var(--kg-panel)!important;\n  -webkit-backdrop-filter:none!important;backdrop-filter:none!important;\n  box-shadow:0 5px 18px #03142d55!important;\n}\nhtml body #app :is(.watch-footer,.sidebar-bg-blur,.unmute-prompt,.playlist-modal,.collab-modal,.player-settings-dialog,.suggestions-list) {\n  -webkit-backdrop-filter:none!important;backdrop-filter:none!important;\n}\nhtml body #app .sidebar .sidebar-nav::before {\n  transition:transform 220ms var(--kg-tab-spring),opacity 100ms ease;\n  box-shadow:0 1px 4px #00163028,inset 0 1px 0 #ffffff66;\n  will-change:auto;\n}\nhtml body #app .sidebar .sidebar-item,\nhtml body #app .sidebar .sidebar-icon {\n  transition:transform 140ms var(--kg-tab-spring),color 120ms ease!important;\n}\nhtml body #app .sidebar .sidebar-item:active {transform:scale(.96);}\nhtml body #app :is(.video-item,.content-card,.playlist-card) {\n  box-shadow:var(--kg-shadow)!important;\n  transition:background-color 120ms ease!important;\n}\nhtml body #app .video-item {contain:paint;}\nhtml body #app :is(.video-item,.content-card,.playlist-card):is(:hover,:active) {\n  transform:none!important;box-shadow:var(--kg-shadow)!important;\n}\nhtml body #app .settings-wrapper.kg-sheet-enter-active {transition:opacity 200ms ease;}\nhtml body #app .settings-wrapper.kg-sheet-leave-active {transition:opacity 140ms ease;}\nhtml body #app .settings-wrapper.kg-sheet-enter-active .settings-modal {animation:kg-lite-sheet-in 200ms var(--kg-tab-spring) both!important;}\nhtml body #app .settings-wrapper.kg-sheet-leave-active .settings-modal {animation:kg-lite-sheet-out 140ms ease-in both!important;}\n@keyframes kg-lite-sheet-in {from{transform:translateY(12px) scale(.98);opacity:.5}to{transform:none;opacity:1}}\n@keyframes kg-lite-sheet-out {from{transform:none;opacity:1}to{transform:translateY(9px);opacity:0}}\nhtml body #app :is(.kazu-skeleton-content,.kazu-player-placeholder,.kazu-inline-skeleton,.loading-shell,.loading-video-details,.loading-related) {\n  animation:none!important;opacity:1;\n}\n@media(prefers-reduced-motion:reduce) {\n  html body #app .sidebar .sidebar-nav::before,\n  html body #app .sidebar .sidebar-item,\n  html body #app .sidebar .sidebar-icon,\n  html body #app .settings-wrapper:is(.kg-sheet-enter-active,.kg-sheet-leave-active) {transition:none!important;}\n  html body #app .settings-wrapper:is(.kg-sheet-enter-active,.kg-sheet-leave-active) .settings-modal {animation:none!important;}\n}\n@media(prefers-reduced-transparency:reduce) {\n  html body #app :is(.sidebar,.sidebar.compact-mode,.sidebar.hidden-mode,.sidebar.hidden-mode.is-open,.sidebar.watch-sidebar,.header-wrapper,.settings-modal) {background:#173b70!important;}\n}\n\nhtml body #app .header-brand{box-sizing:border-box;display:flex;flex:0 0 164px;width:164px;height:40px;align-items:center;justify-content:flex-start;gap:10px;padding:0 8px 0 6px}\nhtml body #app .header-brand .brand-play-icon{width:30px!important;height:21px!important;flex:none}\nhtml body #app .header-brand .brand-name{display:flex!important;flex-direction:column;align-items:flex-start;justify-content:center;gap:3px;flex:none;white-space:nowrap;text-align:left;line-height:1!important}\nhtml body #app .header-brand .brand-main{display:block;font-size:17px;font-weight:750;letter-spacing:-.025em;line-height:1}\nhtml body #app .header-brand .brand-name small{display:block;font-size:9.5px;font-weight:650;letter-spacing:.035em;line-height:1;opacity:.9}\nhtml body #app .header-search{min-width:0}\n@media(max-width:789px){\n  html body #app .header-brand{flex-basis:146px;width:146px;height:44px;gap:8px;padding:0 6px}\n  html body #app .header-brand .brand-play-icon{width:28px!important;height:20px!important}\n  html body #app .header-brand .brand-main{font-size:16px}\n  html body #app .header-brand .brand-name small{font-size:9px}\n}\n@media(max-width:480px){\n  html body #app .header-brand{flex-basis:118px;width:118px;gap:7px;padding:0 2px}\n  html body #app .header-brand .brand-play-icon{width:24px!important;height:17px!important}\n  html body #app .header-brand .brand-main{font-size:14px}\n  html body #app .header-brand .brand-name small{font-size:8px}\n}\n@media(max-width:320px){\n  html body #app .header-brand{flex-basis:106px;width:106px;gap:6px;padding:0}\n  html body #app .header-brand .brand-main{font-size:13px}\n  html body #app .header-brand .brand-name small{font-size:7.5px}\n}\n",youtubeCss:"\n/* Independent presentation for YouTube design. Loaded exclusively by designManager. */\nhtml[data-kazu-design=\"youtube\"]{\n color-scheme:light;background:#fff;\n --bg-primary:#fff;--bg-secondary:#f2f2f2;--text-primary:#0f0f0f;--text-secondary:#606060;--border-color:#dedede;--hover-bg:#e5e5e5;\n --accent-color:#065fd4;--on-accent:#fff;--accent-weak:#c00;--accent-dark:#0553bb;--search-border:#ccc;\n --normal-color:#0f0f0f;--normal-text:#0f0f0f;--normal-back-color:#f9f9f9;--svg-color:#0f0f0f;--link-color:#065fd4;--link-hover:#065fd4;\n --subscription-bc-collar:#0f0f0f;--video-meta-bg:#f2f2f2;--description-bg:#f2f2f2;--download-button:#f2f2f2;\n --yt-chip:#f2f2f2;--yt-selected:#0f0f0f;--yt-selected-text:#fff;--yt-placeholder:#e5e5e5;--yt-header:56px;\n}\nhtml[data-kazu-design=\"youtube\"].dark-mode{\n color-scheme:dark;background:#0f0f0f;--bg-primary:#0f0f0f;--bg-secondary:#272727;--text-primary:#f1f1f1;--text-secondary:#aaa;\n --border-color:#303030;--hover-bg:#3d3d3d;--accent-color:#3ea6ff;--on-accent:#0f0f0f;--accent-weak:#ff7777;--accent-dark:#65b8ff;--search-border:#303030;\n --normal-color:#f1f1f1;--normal-text:#f1f1f1;--normal-back-color:#0f0f0f;--svg-color:#f1f1f1;--link-color:#3ea6ff;--link-hover:#3ea6ff;\n --subscription-bc-collar:#f1f1f1;--video-meta-bg:#272727;--description-bg:#272727;--download-button:#272727;\n --yt-chip:#272727;--yt-selected:#f1f1f1;--yt-selected-text:#0f0f0f;--yt-placeholder:#272727;\n}\nhtml[data-kazu-design=\"youtube\"] body{margin:0;min-height:100vh;background:var(--bg-primary);color:var(--text-primary);font-family:Roboto,Arial,\"Hiragino Sans\",Meiryo,sans-serif}\n#app{padding:var(--yt-header) 0 0;min-height:100vh;box-sizing:border-box}\n#app .header-wrapper{height:var(--yt-header);padding:0 16px;gap:8px;justify-content:flex-start;background:var(--bg-primary);border:0;box-shadow:none;backdrop-filter:none;-webkit-backdrop-filter:none;z-index:1200}\n#app .toggle-sidebar-button{display:flex;width:40px;height:40px;margin:0;border-radius:50%;flex:none}\n#app .header-brand{height:40px;padding:0 8px;gap:6px;justify-content:flex-start;flex:none;background:transparent}\n#app .header-brand .brand-play-icon{width:31px;height:21px;background:#ff0033;border-radius:7px}\n#app .header-brand .brand-play-icon::after{border-left-color:#fff}\n#app .header-brand .brand-name{display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;font-size:18px;font-weight:750;letter-spacing:-.04em;line-height:1;white-space:nowrap;color:var(--text-primary)}\n#app .header-brand .brand-name small{font-size:9px;letter-spacing:.03em;color:var(--text-secondary)}\n#app .header-search{height:40px;flex:1 1 auto;min-width:0;max-width:640px;margin-inline:auto}\n#app .header-search .search-input{background:var(--bg-primary);border:1px solid var(--search-border);border-radius:20px 0 0 20px;padding:0 44px 0 16px;font-size:16px;min-width:0}\n#app .header-search .search-button{flex:0 0 64px;height:40px;background:var(--yt-chip);border:1px solid var(--search-border);border-left:0;border-radius:0 20px 20px 0}\n#app .header-search .search-input:focus{border-color:var(--accent-color)}\n#app .header-search .suggestions-list{margin-top:4px;border:1px solid var(--border-color);border-radius:12px;box-shadow:0 4px 16px #0002}\n#app .app-content{min-width:0;min-height:calc(100vh - var(--yt-header));margin:0 0 0 240px;transition:none}\n#app .app-content.sidebar-closed{margin-left:72px}\n#app .app-content.watch-page{margin-left:0}\n#app .sidebar{top:var(--yt-header);height:calc(100vh - var(--yt-header));width:240px;box-sizing:border-box;background:var(--bg-primary);border:0;box-shadow:none;z-index:1000;transition:none}\n#app .sidebar .sidebar-nav{display:flex;flex-direction:column;gap:2px;padding:12px}\n#app .sidebar .sidebar-item{display:flex;align-items:center;min-height:40px;padding:8px 12px;border:0;border-radius:8px;background:none;color:var(--text-primary);font-size:14px;gap:20px}\n#app .sidebar .sidebar-icon{margin:0}\n#app .sidebar .sidebar-item.active{background:var(--yt-chip);font-weight:600}\n#app .sidebar .sidebar-item:hover{background:var(--hover-bg)}\n#app .sidebar.compact-mode{width:72px}\n#app .sidebar.compact-mode .sidebar-nav{padding:4px}\n#app .sidebar.compact-mode .sidebar-item{flex-direction:column;justify-content:center;min-height:68px;padding:6px 2px;gap:6px}\n#app .sidebar.compact-mode .sidebar-label{font-size:10px}\n#app .sidebar.watch-sidebar.compact-mode{display:none}\n#app .sidebar.watch-sidebar:not(.compact-mode){z-index:1100}\n#app .sidebar.hidden-mode.is-open{width:240px}\n#app .design-home .category-nav{position:sticky;top:var(--yt-header);z-index:6;justify-content:flex-start;align-items:center;gap:12px;padding:12px 24px;background:var(--bg-primary);overflow-x:auto;scrollbar-width:none}\n#app .design-home .category-nav::-webkit-scrollbar{display:none}\n#app .design-home .category-nav button{flex:none;white-space:nowrap;padding:6px 12px;height:32px;box-sizing:border-box;border:0;border-radius:8px;font-size:14px;font-weight:500;background:var(--yt-chip);color:var(--text-primary)}\n#app .design-home .category-nav button.active{background:var(--yt-selected);color:var(--yt-selected-text)}\n#app .design-home main{padding:12px 24px 24px;background:var(--bg-primary)}\n#app .design-home main section>h2{font-size:20px;margin:8px 0 18px!important}\n#app .design-home .video-list{grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:32px 16px;margin:0;padding:0;align-items:start}\n#app :is(.design-home,.design-search) .video-item{background:none;border:0;border-radius:0;max-width:none;min-width:0;box-shadow:none;overflow:visible;transform:none}\n#app :is(.design-home,.design-search) .video-item:hover{transform:none;box-shadow:none}\n#app :is(.design-home,.design-search) .thumbnail-link{display:block;min-width:0}\n#app :is(.design-home,.design-search) .thumbnail-wrapper{border-radius:12px;overflow:hidden}\n#app .design-home .video-item .info{padding:12px 0 0 48px;position:relative}\n#app .design-home .video-item .channel-icon{position:absolute;top:12px;left:0;width:36px;height:36px}\n#app :is(.design-home,.design-search) .video-item .info h3{font-size:16px;font-weight:600;margin:0 0 4px;line-height:1.4;-webkit-line-clamp:2;line-clamp:2}\n#app :is(.design-home,.design-search) .video-item .info p,#app :is(.design-home,.design-search) .channel-info{font-size:14px;line-height:1.4;color:var(--text-secondary)}\n#app .design-search>div{max-width:1120px;margin:0 auto;padding:16px 24px}\n#app .design-search .video-list{display:flex;flex-direction:column;gap:20px;padding:0}\n#app .design-search .video-item{display:grid;grid-template-columns:minmax(0,min(42%,360px)) minmax(0,1fr);gap:16px;align-items:start}\n#app .design-search .video-item .info{padding:4px 0;min-width:0}\n#app .design-search .video-item .info h3{font-size:18px}\n#app .yt-watch-page{max-width:1800px;margin:0 auto;padding:24px;box-sizing:border-box;display:flex;gap:24px;flex-wrap:nowrap;align-items:flex-start}\n#app .yt-watch-page .main-content{flex:1 1 0;min-width:0;width:auto}\n#app .yt-watch-page .related-section{width:clamp(300px,28vw,402px);flex:none;min-width:0;margin:0}\n#app .yt-watch-page .main-video-wrapper{width:100%;min-width:0;max-width:100%}\n#app .yt-watch-page .video-description{background:var(--description-bg);border-radius:12px;padding:12px;overflow-wrap:anywhere}\n#app .settings-modal-overlay{inset:0;z-index:9998}\n#app .settings-modal{position:fixed;left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);box-sizing:border-box;width:min(520px,calc(100vw - 32px));max-width:calc(100vw - 32px);height:min(760px,calc(100vh - 48px));height:min(760px,calc(100dvh - 48px));border:1px solid var(--border-color);border-radius:12px;background:var(--bg-primary);animation:none;z-index:9999;box-shadow:0 8px 24px #0003}\n#app .settings-modal-content{min-height:0;overflow-y:auto;overscroll-behavior:contain}\n#app .settings-section{background:var(--bg-primary);border-color:var(--border-color)}\n#app .settings-wrapper.kg-sheet-leave-active{pointer-events:none}\nhtml[data-kazu-design=\"youtube\"] #app .settings-wrapper{position:fixed!important;inset:0!important;z-index:9998!important;pointer-events:none}\nhtml[data-kazu-design=\"youtube\"] #app .settings-wrapper .settings-modal-overlay{position:fixed!important;inset:0!important;pointer-events:auto}\nhtml[data-kazu-design=\"youtube\"] #app .settings-wrapper .settings-modal{position:fixed!important;inset:0!important;margin:auto!important;width:min(520px,calc(100vw - 32px))!important;max-width:calc(100vw - 32px)!important;height:min(760px,calc(100dvh - 32px))!important;max-height:calc(100vh - 32px)!important;transform:none!important;animation:none!important;transition:none!important;pointer-events:auto}\nhtml[data-kazu-design=\"youtube\"] #app .settings-wrapper.kg-sheet-leave-active :is(.settings-modal,.settings-modal-overlay){pointer-events:none!important}\n\n#app .kazu-skeleton{width:100%;min-width:0;box-sizing:border-box}\n#app .kazu-skeleton-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}\n#app .kazu-skeleton-items{display:grid;gap:16px}\n#app .kazu-skeleton--grid .kazu-skeleton-items{grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:32px 16px}\n#app .kazu-skeleton--library .kazu-skeleton-items{grid-template-columns:repeat(auto-fill,minmax(min(100%,210px),1fr))}\n#app .kazu-skeleton-item{min-width:0}\n#app .kazu-skeleton-shape{display:block;background:var(--yt-placeholder);border-radius:5px}\n#app .kazu-skeleton-thumb{width:100%;aspect-ratio:16/9;border-radius:12px}\n#app .kazu-skeleton-heading{width:min(220px,55%);height:18px;margin:8px 0 18px}\n#app .kazu-skeleton-details{display:flex;gap:12px;padding:12px 0 0;min-height:72px;box-sizing:border-box}\n#app .kazu-skeleton-avatar{width:36px;height:36px;flex:0 0 36px;border-radius:50%}\n#app .kazu-skeleton-copy{flex:1;min-width:0;display:flex;flex-direction:column;gap:8px}\n#app .kazu-skeleton-line{width:92%;height:15px}\n#app .kazu-skeleton-line-mid{width:70%;height:12px}\n#app .kazu-skeleton-line-short{width:45%;height:11px}\n#app :is(.kazu-skeleton--rows,.kazu-skeleton--history,.kazu-skeleton--comment) .kazu-skeleton-item{display:flex;gap:12px;align-items:flex-start}\n#app :is(.kazu-skeleton--rows,.kazu-skeleton--history) .kazu-skeleton-thumb{width:min(42%,320px);flex:none}\n#app .design-search .kazu-skeleton--grid .kazu-skeleton-items{grid-template-columns:1fr;gap:20px}\n#app .design-search .kazu-skeleton--grid .kazu-skeleton-item{display:grid;grid-template-columns:minmax(0,min(42%,360px)) minmax(0,1fr);gap:16px}\n#app .player-loading{background:#000!important;isolation:isolate}\n#app .player-loading-content{position:relative;z-index:1}\n#app .kazu-player-placeholder{position:absolute;inset:12px;pointer-events:none;display:flex;flex-direction:column;justify-content:flex-end;gap:12px;padding:12px}\n#app .kazu-player-track{height:4px;background:#333}\n#app .kazu-player-controls{display:flex;gap:12px;align-items:center}\n#app .kazu-player-controls .kazu-skeleton-shape{width:24px;height:14px;background:#333}\n#app .kazu-player-controls .kazu-player-time{width:56px;margin-right:auto}\n#app .kazu-inline-skeleton{display:inline-block;flex:0 0 14px;width:14px;height:14px;border-radius:50%;background:var(--yt-placeholder)}\n#app .kazu-ordered-thumbnail-pending{visibility:hidden}\n#app .kazu-ordered-channel-placeholder{display:block;width:110px;height:110px;flex:0 0 110px;border-radius:50%;background:var(--yt-placeholder)}\n@media(min-width:1100px){#app .header-search{position:absolute;left:50%;transform:translateX(-50%);width:min(640px,calc(100% - 460px));margin:0}}\n@media(max-width:999px){#app .yt-watch-page{flex-direction:column;padding:16px;gap:20px}#app .yt-watch-page .main-content,#app .yt-watch-page .related-section{width:100%;flex:none}}\n@media(max-width:789px){\n #app{padding-bottom:calc(56px + env(safe-area-inset-bottom,0px))}\n #app .header-wrapper{padding:0 12px}\n #app .toggle-sidebar-button{display:none}\n #app .header-brand .brand-name{font-size:15px}\n #app .header-brand .brand-name small{font-size:8px}\n #app .header-search .search-button{flex-basis:44px}\n #app .app-content,#app .app-content.sidebar-closed{margin-left:0}\n #app .sidebar,#app .sidebar.hidden-mode.is-open,#app .sidebar.compact-mode,#app .sidebar.watch-sidebar.compact-mode{display:block;top:auto;bottom:0;left:0;right:0;width:100%;height:auto;max-height:none;padding:0 0 env(safe-area-inset-bottom,0px);border-top:1px solid var(--border-color);z-index:1000}\n #app .sidebar .sidebar-nav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));padding:0;gap:0}\n #app .sidebar .sidebar-item{min-height:56px;flex-direction:column;justify-content:center;gap:4px;padding:4px 2px;border-radius:0}\n #app .sidebar .sidebar-label{font-size:10px;max-width:100%;text-align:center}\n #app .design-home .category-nav{padding:8px 12px;gap:8px}\n #app .design-home main,#app .design-search>div{padding:12px}\n #app .design-home .video-list,#app .design-home .kazu-skeleton--grid .kazu-skeleton-items{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 12px}\n}\n@media(max-width:539px){\n #app .header-brand{padding:0;gap:5px}\n #app .header-brand .brand-play-icon{width:24px;height:17px}\n #app .header-brand .brand-name{font-size:13px}\n #app .header-search .search-input{font-size:14px;padding-left:10px}\n #app .design-home .video-list,#app .design-home .kazu-skeleton--grid .kazu-skeleton-items{grid-template-columns:1fr}\n #app .design-search .video-item,#app .design-search .kazu-skeleton--grid .kazu-skeleton-item{display:block}\n #app .design-search .video-item .info{padding:10px 0}\n #app .yt-watch-page{padding:12px;gap:16px}\n}\n",getLegacyDark:()=>ld(id())});
configureDefaultRequestProxy(KAZU_DEFAULT_PROXY_URL);
// Parse explicit counts, not arbitrary numbers in titles or dates.
function shortViewCount(value,depth=0) {
  if(depth>5)return 0;
  if(typeof value==="number")return Number.isFinite(value)&&value>=0?Math.floor(value):0;
  if(Array.isArray(value))return shortViewCount(value.map(part=>typeof part==="string"?part:part?.text||"").join(""),depth+1);
  if(value&&typeof value==="object"){
    for(const key of ["raw","count","full","short","value","text","simpleText","runs","label"]){
      const count=shortViewCount(value[key],depth+1);if(count>0)return count;
    }
    return 0;
  }
  let text=String(value??"").normalize("NFKC").trim().replace(/[,，\s]/g,"");
  text=text.replace(/^(?:視聴回数|再生回数|views?|viewcount)[:：]?/i,"").replace(/(?:回視聴|回再生|回|views?|視聴回数|再生回数|視聴|再生)$/i,"");
  const direct=text.match(/^(\d+(?:\.\d+)?)(億|万|千|[kmb])?$/i);
  const scales={"億":1e8,"万":1e4,"千":1e3,k:1e3,m:1e6,b:1e9};
  if(direct)return Math.floor(Number(direct[1])*(scales[(direct[2]||"").toLowerCase()]||1));
  const compound=text.match(/^(?:(\d+)億)?(?:(\d+)万)?(?:(\d+)千)?(\d+)?$/);
  if(compound&&text&&/[億万千]/.test(text))return Number(compound[1]||0)*1e8+Number(compound[2]||0)*1e4+Number(compound[3]||0)*1e3+Number(compound[4]||0);
  return 0;
}
function shortsText(value){
  if(typeof value==="string")return value;
  if(Array.isArray(value))return value.map(shortsText).join("");
  return value?.simpleText||value?.text||value?.label||shortsText(value?.runs||"");
}
function readShortsViews(item){
  if(!item||typeof item!=="object")return 0;
  for(const key of ["viewCounts","viewCount","views","viewCountText","shortViewCountText","view_count","viewsCount","view_count_text","statistics"]){
    const count=shortViewCount(key==="statistics"?item.statistics?.viewCount:item[key]);if(count>0)return count;
  }
  const rows=[item.metadataRows,item.metadata,item.secondaryText,item.overlayMetadata?.secondaryText,item.accessibilityText,item.accessibility?.label];
  function fromMetadata(value,depth=0){
    if(depth>5)return 0;
    if(Array.isArray(value)){for(const part of value){const count=fromMetadata(part,depth+1);if(count)return count}}
    const text=shortsText(value);
    // Metadata may contain dates, likes or other numbers. Require a view label.
    if(typeof text==="string"&&/(?:視聴|再生|\bviews?\b)/i.test(text)){
      const parts=text.split(/[·•｜|、\n]/);
      for(const part of parts){if(/(?:視聴|再生|\bviews?\b)/i.test(part)){const count=shortViewCount(part);if(count)return count}}
    }
    return 0;
  }
  for(const row of rows){const count=fromMetadata(row);if(count)return count}
  return 0;
}
function shortsIdFromUrl(value){
  if(typeof value!=="string")return "";
  const match=value.match(/^(?:https?:\/\/(?:(?:www|m)\.)?youtube\.com)?\/shorts\/([A-Za-z0-9_-]{11})(?:[/?#]|$)/i);
  return match?.[1]||"";
}
function shortKind(value){
  return ["short","shorts","shortvideo","shortshelf","shortsshelf","reel","reelitem","shortslockupviewmodel"].includes(String(value||"").toLowerCase().replace(/[\s_-]/g,""));
}
function rankShorts(items,seen=new Set(),minimumViews=0){
  const minimum=Number.isFinite(Number(minimumViews))?Math.max(0,Number(minimumViews)):0;
  const candidates=new Map();
  function collect(item,inherited=false,depth=0){
    if(!item||typeof item!=="object"||depth>7)return;
    if(Array.isArray(item)){for(const child of item)collect(child,inherited,depth+1);return}
    const type=String(item.type||"").toLowerCase();
    const urlId=[item.url,item.videoUrl,item.href,item.navigationEndpoint?.commandMetadata?.webCommandMetadata?.url].map(shortsIdFromUrl).find(Boolean)||"";
    const reelId=item.navigationEndpoint?.reelWatchEndpoint?.videoId||item.reelWatchEndpoint?.videoId;
    const explicit=inherited||shortKind(type)||shortKind(item.contentType)||shortKind(item.videoType)||item.isShort===true||item.isShorts===true||Boolean(urlId||reelId);
    const id=String(item.videoId||reelId||urlId||item.id||"");
    if(explicit&&!["channel","playlist","post","live"].includes(type)&&/^[A-Za-z0-9_-]{11}$/.test(id)&&!seen.has(id)&&!item.isLive&&!item.isUpcoming&&!["live","upcoming"].includes(item.streamStatus)){
      const views=readShortsViews(item);
      const record={id,title:shortsText(item.title)||"ショート",channel:shortsText(item.channelName||item.author?.name||item.author||item.channel),views,searchText:[shortsText(item.description),shortsText(item.descriptionSnippet),shortsText(item.tags),shortsText(item.keywords),shortsText(item.overlayMetadata?.primaryText)].filter(Boolean).join(" ")};
      if(views>=minimum&&(!candidates.has(id)||candidates.get(id).views<views))candidates.set(id,record);
    }
    for(const key of ["items","contents","sections","results","videos"])if(Array.isArray(item[key]))collect(item[key],explicit,depth+1);
    if(Array.isArray(item.shorts))collect(item.shorts,true,depth+1);
    for(const key of ["reelItemRenderer","shortsLockupViewModel"])if(item[key]&&typeof item[key]==="object")collect(item[key],true,depth+1);
  }
  collect(items);
  return [...candidates.values()].sort((a,b)=>b.views-a.views);
}
function advanceShortCursor(cursor,continuationToken,usedTokens,queryCount){
  const next=typeof continuationToken==="string"?continuationToken.trim():"";
  const key=cursor.queryIndex+":"+next;
  if(next&&!usedTokens.has(key)){usedTokens.add(key);return {queryIndex:cursor.queryIndex,token:next}}
  return {queryIndex:Math.min(queryCount,cursor.queryIndex+1),token:""};
}
// Visit each query before spending another request on any one query.
function nextShortsSearch(positions,start=0){
  for(let offset=0;offset<positions.length;offset++){
    const index=(start+offset)%positions.length;
    if(!positions[index].done)return index;
  }
  return -1;
}
function updateShortsSearch(positions,index,token,usedTokens){
  const next=typeof token==="string"?token.trim():"",key=index+":"+next;
  if(next&&!usedTokens.has(key)){usedTokens.add(key);positions[index]={token:next,done:false}}
  else positions[index]={token:"",done:true};
}
// Confirm missing counts through the normal video metadata API. Never assume
// an unknown count passes a positive minimum or lower the user's threshold.
async function qualifyShorts(candidates,minimum,readVideo,cache,budget,signal){
  if(!(minimum>0))return candidates;
  const accepted=candidates.filter(item=>item.views>=minimum);
  if(accepted.length||typeof readVideo!=="function")return accepted;
  for(const item of candidates){
    if(signal?.aborted)break;
    if(item.views>0)continue;
    let count=cache.get(item.id);
    if(count===undefined){
      if(budget.remaining<=0)continue;
      budget.remaining--;
      try{
        const detail=await readVideo(item.id,{signal,retries:0,timeout:10000});
        if(signal?.aborted)break;
        count=readShortsViews(detail?.video)||readShortsViews(detail);
        cache.set(item.id,count);
      }catch(error){if(signal?.aborted)break;if(error?.status===429)throw error;continue}
    }
    if(count>=minimum)accepted.push({...item,views:count});
    if(accepted.length>=3)break;
  }
  return accepted.sort((a,b)=>b.views-a.views);
}


function normalizeShortsKeyword(value){
  return String(value??"").normalize("NFKC").trim().replace(/\s+/g," ").slice(0,120);
}
function shortsQueriesFor(keyword){
  const text=normalizeShortsKeyword(keyword);
  return text?[text+" #shorts",text+" ショート",text]:["人気 ショート #shorts","急上昇 ショート #shorts","#shorts","面白い ショート"];
}
function matchesShortsKeyword(item,keyword){
  const terms=normalizeShortsKeyword(keyword).toLowerCase().split(/\s+/).filter(Boolean);
  if(!terms.length)return true;
  const haystack=[item.title,item.channel,item.searchText].filter(Boolean).join(" ").normalize("NFKC").toLowerCase();
  return terms.every(term=>haystack.includes(term));
}

function createShortsPreloader(fetchers={},now=Date.now){
  let slot=null;
  function clear(){const old=slot;slot=null;old?.controller.abort()}
  function prime(mode,id){
    if(!id||typeof fetchers[mode]!=="function"){clear();return}
    if(slot?.mode===mode&&slot.id===id&&now()-slot.created<45000)return;
    clear();
    const entry={mode,id,created:now(),controller:new AbortController(),promise:null};
    slot=entry;
    entry.promise=Promise.resolve().then(()=>fetchers[mode](id,{signal:entry.controller.signal,retries:0,timeout:30000})).then(data=>({ok:true,data}),()=>({ok:false}));
  }
  function take(mode,id,options={},fallback){
    const entry=slot;
    if(options.forceRefresh||!entry||entry.mode!==mode||entry.id!==id||now()-entry.created>=45000)return fallback(id,options);
    slot=null;
    const signal=options.signal;
    if(signal?.aborted){entry.controller.abort();return Promise.reject(signal.reason||new DOMException("Aborted","AbortError"))}
    return new Promise((resolve,reject)=>{
      let settled=false;
      const finish=(fn,value)=>{if(settled)return;settled=true;signal?.removeEventListener("abort",abort);fn(value)};
      const abort=()=>{entry.controller.abort();finish(reject,signal.reason||new DOMException("Aborted","AbortError"))};
      signal?.addEventListener("abort",abort,{once:true});
      entry.promise.then(result=>{
        if(settled)return;
        if(result.ok)finish(resolve,result.data);
        else{signal?.removeEventListener("abort",abort);settled=true;Promise.resolve().then(()=>fallback(id,options)).then(resolve,reject)}
      });
    });
  }
  return {prime,take,clear};
}

function normalizeShortsMinimumViews(value) {
  const number=Number(value);
  return Number.isFinite(number)&&number>=0?Math.min(Number.MAX_SAFE_INTEGER,Math.round(number)):0;
}
function loadShortsMinimumViews(storage) {
  try{return normalizeShortsMinimumViews((storage??globalThis.localStorage).getItem("kazuShortsMinimumViews"))}catch{return 0}
}
function saveShortsMinimumViews(value,storage) {
  const normalized=normalizeShortsMinimumViews(value);
  try{(storage??globalThis.localStorage).setItem("kazuShortsMinimumViews",String(normalized))}catch{}
  try{globalThis.window?.dispatchEvent(new CustomEvent("kazu-shorts-minimum-views-changed",{detail:{value:normalized}}))}catch{}
  return normalized;
}

function resolveShortsPlaybackMode(loadDefaultPlayback) {
  const mode=String(loadDefaultPlayback() || "1");
  return ["1","2","mp4"].includes(mode) ? mode : "1";
}
function createKazuShortsView(h, search, StreamPlayer, loadDefaultPlayback, preloadFetchers = {}, readVideo = null) {
  const labels={"1":"通常","2":"タイプ2","mp4":"MP4モード"};
  return {
    name:"ShortsView",
    data(){return {
      keyword:"", keywordDraft:"", queries:shortsQueriesFor(""), items:[], seen:new Set(), tokens:new Set(), positions:shortsQueriesFor("").map(()=>({token:"",done:false})), nextQuery:0, viewCountCache:new Map(), checkedShorts:0, missingCounts:0,
      active:0, loading:false, error:"", disposed:false, controller:null, scrollFrame:null, preloadTimer:null, preloader:createShortsPreloader(preloadFetchers),
      playbackMode:resolveShortsPlaybackMode(loadDefaultPlayback), minimumViews:loadShortsMinimumViews(), visible:true, retryKey:0
    }},
    computed:{exhausted(){return nextShortsSearch(this.positions,this.nextQuery)===-1}},
    mounted(){
      document.title="Kazu Tube for LINK BASE - ショート";
      this.visible=!document.hidden;
      this.syncMode();
      document.addEventListener("visibilitychange",this.onVisibility);
      window.addEventListener("kazu-playback-mode-changed",this.syncMode);
      window.addEventListener("kazu-shorts-minimum-views-changed",this.syncMinimumViews);
      window.addEventListener("storage",this.onStorage);
      void this.loadMore();
    },
    beforeUnmount(){
      this.disposed=true;this.controller?.abort();if(this.scrollFrame!==null)cancelAnimationFrame(this.scrollFrame);clearTimeout(this.preloadTimer);this.preloader.clear();
      document.removeEventListener("visibilitychange",this.onVisibility);
      window.removeEventListener("kazu-playback-mode-changed",this.syncMode);
      window.removeEventListener("kazu-shorts-minimum-views-changed",this.syncMinimumViews);
      window.removeEventListener("storage",this.onStorage);
    },
    methods:{
      syncMode(){const mode=resolveShortsPlaybackMode(loadDefaultPlayback);if(mode!==this.playbackMode){this.preloader.clear();this.playbackMode=mode;this.queuePreload()}},
      queuePreload(){clearTimeout(this.preloadTimer);const next=this.items[this.active+1]?.id;if(this.disposed||!this.visible||!next){this.preloader.clear();return}const mode=this.playbackMode;this.preloadTimer=setTimeout(()=>{if(!this.disposed&&this.visible&&this.items[this.active+1]?.id===next&&this.playbackMode===mode)this.preloader.prime(mode,next)},350)},
      onStorage(event){if(event.key==="defaultPlaybackMode"||event.key===null)this.syncMode();if(event.key==="kazuShortsMinimumViews"||event.key===null)this.syncMinimumViews()},
      syncMinimumViews(event){
        const next=event?.detail?.value!==undefined?normalizeShortsMinimumViews(event.detail.value):loadShortsMinimumViews();
        if(this.disposed||next===this.minimumViews)return;
        this.minimumViews=next;
        this.resetFeed();
      },
      submitKeyword(value=this.keywordDraft){
        const keyword=normalizeShortsKeyword(value);this.keywordDraft=keyword;
        if(keyword===this.keyword)return;
        this.keyword=keyword;this.queries=shortsQueriesFor(keyword);this.resetFeed();
      },
      resetFeed(){
        if(this.disposed)return;
        this.controller?.abort();this.controller=null;this.loading=false;
        if(this.scrollFrame!==null){cancelAnimationFrame(this.scrollFrame);this.scrollFrame=null}
        clearTimeout(this.preloadTimer);this.preloader.clear();
        this.positions=this.queries.map(()=>({token:"",done:false}));this.nextQuery=0;this.tokens.clear();this.seen.clear();this.checkedShorts=0;this.missingCounts=0;
        this.items=[];this.active=0;this.error="";
        void this.loadMore();
      },
      onVisibility(){this.visible=!document.hidden;if(this.visible)this.syncMode();this.queuePreload()},
      async loadMore(){
        if(this.disposed||this.loading||this.exhausted)return false;
        const req=new AbortController();this.controller=req;this.loading=true;this.error="";
        let added=0;
        const budget={remaining:4};
        try{
          for(let i=0;i<4&&!this.exhausted&&!added;i++){
            const index=nextShortsSearch(this.positions,this.nextQuery);
            if(index<0)break;
            const token=this.positions[index].token;
            const data=await search({q:token?"":this.queries[index],token},{signal:req.signal,retries:0,timeout:15000});
            if(this.disposed||req.signal.aborted)return false;
            const candidates=rankShorts(data,this.seen).filter(item=>matchesShortsKeyword(item,this.keyword));
            this.checkedShorts+=candidates.length;
            this.missingCounts+=candidates.filter(item=>!item.views).length;
            // Save the continuation only after qualification succeeds.
            const batch=await qualifyShorts(candidates,this.minimumViews,readVideo,this.viewCountCache,budget,req.signal);
            if(this.disposed||req.signal.aborted)return false;
            batch.forEach(item=>this.seen.add(item.id));this.items.push(...batch);added+=batch.length;
            updateShortsSearch(this.positions,index,data?.continuationToken||data?.nextToken,this.tokens);
            this.nextQuery=(index+1)%this.queries.length;
          }
          return added>0;
        }catch(e){
          if(!this.disposed&&!req.signal.aborted)this.error=e?.status===429?"アクセスが集中しています。時間をおいて再試行してください。":"ショートの取得に失敗しました。再試行してください。";
          return false;
        }finally{if(this.controller===req){this.controller=null;this.loading=false;if(!this.disposed)this.queuePreload()}}
      },
      go(index){
        const feed=this.$refs.feed;
        if(!feed||!this.items.length||this.disposed)return;
        const target=Math.max(0,Math.min(index,this.items.length-1));
        const slide=feed.children[target];if(!slide)return;
        const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        feed.scrollTo({top:slide.offsetTop,behavior:reduced?"auto":"smooth"});
      },
      async goNext(index){
        if(index+1<this.items.length){this.go(index+1);return}
        if(await this.loadMore()){await this.$nextTick();this.go(index+1)}
      },
      settle(){
        const feed=this.$refs.feed;if(!feed||!this.items.length||this.disposed)return;
        const next=Math.max(0,Math.min(this.items.length-1,Math.round(feed.scrollTop/Math.max(1,feed.clientHeight))));
        if(next===this.active)return;
        this.active=next;this.syncMode();this.queuePreload();
        if(next>=this.items.length-2&&!this.error)void this.loadMore();
      },
      onScroll(){if(this.scrollFrame!==null)return;this.scrollFrame=requestAnimationFrame(()=>{this.scrollFrame=null;this.settle()})},
      onKey(event){
        if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.target?.matches?.("button,a,input,textarea,video"))return;
        if(event.key==="ArrowDown"||event.key==="PageDown"){event.preventDefault();void this.goNext(this.active)}
        if(event.key==="ArrowUp"||event.key==="PageUp"){event.preventDefault();this.go(this.active-1)}
      }
    },
    render(){
      const button=(text,aria,handler,disabled=false)=>h("button",{type:"button","aria-label":aria,onClick:handler,disabled},text);
      const heading=h("header",{class:"shorts-topic-header"},[
        h("form",{class:"shorts-topic-form",onSubmit:event=>{event.preventDefault();event.currentTarget?.querySelector("input")?.blur();this.submitKeyword()}},[
          h("input",{type:"search",value:this.keywordDraft,placeholder:"ショートのキーワード","aria-label":"ショートのキーワード",maxlength:120,onInput:event=>{this.keywordDraft=event.target.value}}),
          h("button",{type:"submit"},"検索"),
          this.keyword||this.keywordDraft?h("button",{type:"button",onClick:()=>this.submitKeyword(""),"aria-label":"キーワードを解除"},"×"):null
        ])
      ]);
      if(!this.items.length){
        const topic=this.keyword?`「${this.keyword}」の`:"";
        const condition=topic+(this.minimumViews>0?`${new Intl.NumberFormat("ja-JP",{maximumFractionDigits:4}).format(this.minimumViews/10000)}万回以上のショート`:"ショート動画");
        const message=this.loading?`${condition}を取得中…`:this.error||(this.exhausted?`${condition}が見つかりませんでした。`:this.minimumViews>0?`この検索範囲に${condition}がありません。さらに探すか、設定で最低再生回数を変更してください。`:"ショート動画を探す");
        return h("section",{class:"shorts-page","aria-label":"ショート"},[heading,h("div",{class:"shorts-empty",role:"status"},[h("p",null,message),!this.loading&&this.checkedShorts>0?h("small",null,`確認したショート: ${this.checkedShorts}件（検索結果で再生回数不明: ${this.missingCounts}件）`):null,!this.loading&&!this.exhausted?button(this.error?"再試行":"さらに探す","ショートを取得",()=>void this.loadMore()):null])]);
      }
      const slides=this.items.map((item,index)=>{
        const isActive=index===this.active;
        const player=isActive&&this.visible?h(StreamPlayer,{
          key:item.id+":"+this.playbackMode+":"+this.retryKey,
          videoId:item.id,videoTitle:item.title,videoArtist:item.channel,
          streamType:this.playbackMode,shortsMode:true,shortsPrefetch:this.preloader.take
        }):index===this.active+1&&this.visible?h("img",{class:"shorts-preview",src:"https://i.ytimg.com/vi/"+item.id+"/mqdefault.jpg",alt:"",decoding:"async"}):h("div",{class:"shorts-placeholder","aria-hidden":"true"});
        return h("article",{class:"shorts-slide",key:item.id,"aria-label":item.title},[
          h("div",{class:"shorts-card"},[
            h("div",{class:"shorts-stage"},[player]),
            h("div",{class:"shorts-controls"},[
              button("↑","前のショート",()=>this.go(index-1),index===0),
              button("↓","次のショート",()=>void this.goNext(index),index===this.items.length-1&&(this.loading||this.exhausted)),
              isActive?button("↻","動画を再取得",()=>{this.syncMode();this.preloader.clear();this.retryKey++;this.queuePreload()}):null,
              h("a",{href:"https://www.youtube.com/shorts/"+item.id,target:"_blank",rel:"noopener noreferrer","aria-label":"YouTubeで開く"},"↗")
            ])
          ])
        ]);
      });
      if(this.loading||this.error||this.exhausted||this.active>=this.items.length-2){
        const text=this.loading?"次のショートを取得中…":this.error||(this.exhausted?"条件に合う候補をすべて表示しました":"");
        slides.push(h("footer",{class:"shorts-tail",key:"tail","aria-live":"polite"},[h("span",null,text),!this.loading&&!this.exhausted?button(this.error?"再試行":"次のショートを取得","ショートを取得",()=>void this.loadMore()):null]));
      }
      return h("section",{class:"shorts-page","aria-label":"ショート"},[heading,h("div",{class:"shorts-feed",ref:"feed",tabindex:0,"aria-label":"動画の横をスワイプ、または上下キーで切り替え",onScrollPassive:this.onScroll,onKeydown:this.onKey},slides)]);
    }
  };
}

// Only user-selected, authorized local files are imported. No remote extraction.
const KAZU_OFFLINE_DB="kazuOfflineVideosV1";
function localVideoMime(file){
  const ext=String(file?.name||"").toLowerCase().split(".").pop();
  const formats={mp4:"video/mp4",m4v:"video/mp4",webm:"video/webm",mov:"video/quicktime",ogv:"video/ogg"};
  const type=String(file?.type||"").toLowerCase();
  if(!file||!Number.isFinite(file.size)||file.size<=0)return "";
  if(/^video\/(?:mp4|webm|quicktime|ogg|x-m4v)$/.test(type))return type;
  return (!type||type==="application/octet-stream")?formats[ext]||"":"";
}
function offlineVideoRecord(file,metadata={},now=Date.now(),localId=""){
  const mime=localVideoMime(file);
  if(!mime)throw new Error("MP4・WebM・MOVなどの動画ファイルを選択してください。");
  const videoId=/^[A-Za-z0-9_-]{11}$/.test(metadata.videoId||"")?metadata.videoId:"";
  const id=videoId?"video:"+videoId:"local:"+localId;
  if(!videoId&&!localId)throw new Error("ファイルIDを生成できませんでした。");
  return {id,videoId,title:String(metadata.title||file.name||"動画").slice(0,240),author:String(metadata.author||"").slice(0,160),name:String(file.name||"video"),size:file.size,mime,savedAt:now};
}
function openKazuOfflineDb(){
  return new Promise((resolve,reject)=>{
    if(!globalThis.indexedDB){reject(new Error("このブラウザでは端末内保存が利用できません。"));return}
    const req=globalThis.indexedDB.open(KAZU_OFFLINE_DB,1);
    req.onupgradeneeded=()=>{const db=req.result;db.createObjectStore("videos",{keyPath:"id"});db.createObjectStore("media")};
    req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(new Error("別のタブを閉じて再試行してください。"));
  });
}
async function offlineTransaction(stores,mode,action){
  const db=await openKazuOfflineDb();
  try{return await new Promise((resolve,reject)=>{
    const tx=db.transaction(stores,mode);let request;
    tx.oncomplete=()=>resolve(request?.result);
    tx.onerror=()=>reject(tx.error||request?.error||new Error("端末内保存に失敗しました。"));
    tx.onabort=()=>reject(tx.error||new Error("保存処理が中断されました。"));
    try{request=action(tx)}catch(error){try{tx.abort()}catch{}reject(error)}
  })}finally{db.close()}
}
function announceOfflineChange(){try{globalThis.window?.dispatchEvent(new Event("kazu-offline-library-changed"))}catch{}}
async function saveLocalOfflineVideo(file,metadata={}){
  const id=globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+"-"+Math.random().toString(36).slice(2);
  const record=offlineVideoRecord(file,metadata,Date.now(),id);
  const blob=file.type===record.mime?file:new Blob([file],{type:record.mime});
  await offlineTransaction(["videos","media"],"readwrite",tx=>{tx.objectStore("videos").put(record);return tx.objectStore("media").put(blob,record.id)});
  announceOfflineChange();return record;
}
async function listLocalOfflineVideos(){
  const rows=await offlineTransaction(["videos"],"readonly",tx=>tx.objectStore("videos").getAll());
  return (rows||[]).sort((a,b)=>b.savedAt-a.savedAt);
}
function readLocalOfflineVideo(id){return offlineTransaction(["media"],"readonly",tx=>tx.objectStore("media").get(id))}
async function deleteLocalOfflineVideo(id){
  await offlineTransaction(["videos","media"],"readwrite",tx=>{tx.objectStore("videos").delete(id);return tx.objectStore("media").delete(id)});
  announceOfflineChange();
}
// Downloads use the existing standard MP4 download option. No alternate
// proxy, DRM removal, extraction, or bypass of a denied/blocked download.
function offlineDownloadDenied(data){
  return !!data&&(data.downloadAllowed===false||data.offlineDownloadAllowed===false||data.isDownloadable===false||data.hasDrm===true||data.isDrm===true||data.drm===true);
}
function offlineFetchError(code,message){
  return Object.assign(new Error(message),{code});
}
function explainOfflineFetchError(error,online=globalThis.navigator?.onLine){
  if(online===false)return offlineFetchError("OFFLINE","インターネットに接続されていません。接続後に再試行してください。");
  return offlineFetchError("MEDIA_NETWORK","動画URLは取得できましたが、ブラウザから動画データを読み取れませんでした（CORSまたは通信エラー）。");
}
function selectOfflineMuxedMp4(data,normalize){
  if(offlineDownloadDenied(data)||offlineDownloadDenied(data?.streams))return null;
  const candidates=normalize(data).muxed.filter(item=>{
    if(!item||offlineDownloadDenied(item)||item.isM3u8||!item.hasVideo||!item.hasAudio||item.audioUrl)return false;
    if(!(/^mp4$/i.test(item.ext||"")||/^video\/mp4(?:;|$)/i.test(item.mimeType||"")))return false;
    return /^https:\/\//i.test(item.url||"");
  });
  function height(item){
    if(Number(item.height)>0)return Number(item.height);
    for(const label of [item.resolution,item.formatNote]){
      const match=String(label||"").trim().match(/^(?:\d+\s*x\s*)?(\d+)(?:p)?$/i);
      if(match)return Number(match[1]);
    }
    return 0;
  }
  const score=item=>height(item)===360?0:height(item)>0?Math.abs(height(item)-360)+1:10000;
  return candidates.sort((a,b)=>score(a)-score(b))[0]||null;
}
function explainOfflineApiError(error){
  const status=Number(error?.status),code=String(error?.code||"").toUpperCase();
  if(status===401||status===403||["PRIVATE","MEMBERS_ONLY","AGE_RESTRICTED","COPYRIGHT_REMOVED","DRM","DENIED"].includes(code))return offlineFetchError("DENIED","配信元が保存用データへのアクセスを拒否しました。"+(status?"（HTTP "+status+"）":""));
  if(status===429||code==="RATE_LIMITED")return offlineFetchError("HTTP_429","配信元の通信制限中です（HTTP 429）。時間をおいて再試行してください。");
  if(code==="TIMEOUT"||status===408)return offlineFetchError("API_TIMEOUT","保存用動画の取得がタイムアウトしました。時間をおいて再試行してください。");
  if(globalThis.navigator?.onLine===false)return offlineFetchError("OFFLINE","インターネットに接続されていません。");
  if(status>=500)return offlineFetchError("HTTP_"+status,"配信元で一時的な障害が発生しています（HTTP "+status+"）。");
  if(code==="UNAVAILABLE"||status===404)return offlineFetchError("UNAVAILABLE","配信元から保存可能な動画データが提供されていません。");
  return offlineFetchError("API_NETWORK","保存用動画情報を取得できませんでした。"+(status?"（HTTP "+status+"）":""));
}
async function resolveOfflineMedia(id,signal,streamApi,selectMp4){
  if(globalThis.navigator?.onLine===false)throw offlineFetchError("OFFLINE","インターネットに接続されていません。");
  let data;
  try{data=await streamApi(id,{signal,forceRefresh:true,retries:0,timeout:120000});}
  catch(error){if(signal.aborted)throw error;throw explainOfflineApiError(error)}
  if(offlineDownloadDenied(data)||offlineDownloadDenied(data?.streams))throw offlineFetchError("DENIED","配信元がこの動画の保存を許可していません。");
  const media=selectMp4(data);
  if(offlineDownloadDenied(media))throw offlineFetchError("DENIED","配信元がこの動画の保存を許可していません。");
  if(!media)throw offlineFetchError("UNAVAILABLE","保存可能な音声付きMP4が提供されていません。");
  return media;
}
function offlineDownloadActive(job){
  return !!job&&["queued","requesting","downloading","saving"].includes(job.state);
}
function createOfflineDownloadQueue({resolveMedia,fetchMedia,saveMedia,readSaved,makeController=()=>new AbortController(),maxConcurrent=2,now=Date.now}){
  const jobs=new Map(),pending=[],listeners=new Set(),controllers=new Map();
  let active=0;
  const snapshot=()=>Array.from(jobs.values(),job=>({...job})).sort((a,b)=>b.createdAt-a.createdAt);
  function notify(){const state=snapshot();for(const listener of listeners){try{listener(state)}catch{}}}
  function change(job,patch){Object.assign(job,patch);notify()}
  function subscribe(listener){listeners.add(listener);listener(snapshot());return ()=>listeners.delete(listener)}
  function enqueue(metadata){
    const id=String(metadata?.videoId||"");
    if(!/^[A-Za-z0-9_-]{11}$/.test(id))throw Error("動画IDが正しくありません。");
    if(metadata.denied)throw Error("この動画のオフライン保存は許可されていません。");
    const previous=jobs.get(id);
    if(offlineDownloadActive(previous))return {...previous};
    const job={id,videoId:id,title:String(metadata.title||id).slice(0,240),author:String(metadata.author||"").slice(0,160),state:"queued",received:0,total:null,error:"",errorCode:"",createdAt:now()};
    jobs.set(id,job);pending.push(job);notify();pump();return {...job};
  }
  function cancel(id){
    const job=jobs.get(id);if(!job||!offlineDownloadActive(job)||job.state==="saving")return false;
    if(job.state==="queued"){const index=pending.indexOf(job);if(index>=0)pending.splice(index,1);change(job,{state:"cancelled"});return true}
    controllers.get(id)?.abort();return true;
  }
  function dismiss(id){if(!offlineDownloadActive(jobs.get(id))){jobs.delete(id);notify()}}
  function pump(){
    while(active<maxConcurrent&&pending.length){const job=pending.shift();if(job.state!=="queued")continue;active++;void run(job).finally(()=>{active--;pump()})}
  }
  async function run(job){
    const controller=makeController(),signal=controller.signal;controllers.set(job.id,controller);
    const ensure=()=>{if(signal.aborted)throw Error("中止しました。")};
    try{
      change(job,{state:"requesting"});
      const existing=await readSaved("video:"+job.id);ensure();
      if(existing?.size){change(job,{state:"done",received:existing.size,total:existing.size});return}
      const media=await resolveMedia(job.videoId,signal);ensure();
      if(!media?.url||offlineDownloadDenied(media))throw offlineFetchError("UNAVAILABLE","保存可能な標準MP4がありません。");
      change(job,{state:"downloading"});
      let last=-Infinity;
      const file=await fetchMedia(media,signal,(received,total)=>{const time=now();if(time-last>=180||received===total){last=time;change(job,{received,total})}});
      ensure();change(job,{state:"saving",received:file.size,total:file.size});
      await saveMedia(file,{videoId:job.videoId,title:job.title,author:job.author});
      change(job,{state:"done"});
    }catch(error){
      change(job,{state:signal.aborted?"cancelled":"error",errorCode:signal.aborted?"":String(error?.code||""),error:signal.aborted?"":error?.name==="QuotaExceededError"?"端末の保存容量が不足しています。":String(error?.message||"保存に失敗しました。")});
    }finally{controllers.delete(job.id)}
  }
  return {enqueue,cancel,dismiss,subscribe,snapshot};
}
async function fetchStandardOfflineFile(media,signal,onProgress,fetchImpl=globalThis.fetch,maxBytes=250*1024*1024){
  const url=new URL(media.url);
  if(url.protocol!=="https:"||url.username||url.password||offlineDownloadDenied(media)||media.isM3u8)throw Error("保存可能なMP4ではありません。");
  let response;
  try{response=await fetchImpl(url.href,{signal,mode:"cors",credentials:"same-origin",redirect:"follow"})}
  catch(error){if(signal.aborted)throw error;throw explainOfflineFetchError(error)}
  if(response.type==="opaque")throw offlineFetchError("MEDIA_NETWORK","配信元の応答をブラウザで読み取れません。");
  if(response.status===401||response.status===403)throw offlineFetchError("DENIED","配信元が動画データの取得を拒否しました（HTTP "+response.status+"）。");
  if(response.status!==200||!response.ok)throw offlineFetchError("HTTP_"+response.status,"動画の取得に失敗しました（HTTP "+response.status+"）。");
  const mime=String(response.headers.get("content-type")||"").split(";")[0].trim().toLowerCase();
  if(mime&&!["video/mp4","application/mp4","application/octet-stream"].includes(mime))throw Error("配信元からMP4以外のデータが返されました。");
  const declared=Number(response.headers.get("content-length"));
  const total=Number.isFinite(declared)&&declared>0&&!response.headers.get("content-encoding")?declared:null;
  if(total&&total>maxBytes){await response.body?.cancel();throw Error("動画が保存上限（250MB）を超えています。")}
  const chunks=[];let received=0;
  if(!response.body?.getReader){await response.body?.cancel();throw Error("このブラウザではストリーミング保存を利用できません。")}
  const reader=response.body.getReader();
  try{
    while(true){
      const {done,value}=await reader.read();if(done)break;
      if(signal.aborted)throw Error("中止しました。");
      received+=value.byteLength;
      if(received>maxBytes)throw Error("動画が保存上限（250MB）を超えています。");
      chunks.push(value);onProgress(received,total);
    }
  }catch(error){try{await reader.cancel()}catch{}if(signal.aborted||error?.message?.includes("250MB"))throw error;throw explainOfflineFetchError(error)}
  finally{reader.releaseLock()}
  if(!received||(total!==null&&received!==total))throw Error("動画データを最後まで取得できませんでした。");
  const blob=new Blob(chunks,{type:"video/mp4"});
  const prefix=new Uint8Array(await blob.slice(0,12).arrayBuffer());
  if(prefix.length<12||String.fromCharCode(...prefix.slice(4,8))!=="ftyp")throw Error("正常なMP4ファイルではありません。");
  return typeof File==="function"?new File([blob],"video.mp4",{type:"video/mp4"}):blob;
}
const kazuOfflineQueue=createOfflineDownloadQueue({
  resolveMedia:(id,signal)=>resolveOfflineMedia(id,signal,bp,data=>selectOfflineMuxedMp4(data,Ig)),
  fetchMedia:fetchStandardOfflineFile,
  saveMedia:saveLocalOfflineVideo,
  readSaved:readLocalOfflineVideo
});
function createOfflineSaveButton(h){
  return {name:"OfflineSaveButton",props:{videoId:{type:String,default:""},title:{type:String,default:""},author:{type:String,default:""},denied:{type:Boolean,default:false}},
    data(){return{jobs:[],busy:false,message:"",failed:false,disposed:false,stopQueue:null}},
    mounted(){this.stopQueue=kazuOfflineQueue.subscribe(rows=>{this.jobs=rows})},
    beforeUnmount(){this.disposed=true;this.stopQueue?.()},
    computed:{job(){return this.jobs.find(job=>job.id===this.videoId)},running(){return offlineDownloadActive(this.job)}},
    methods:{
      choose(){if(this.busy||this.running)return;this.message="";this.failed=false;
        if(!this.videoId){this.$refs.file?.click();return}
        try{kazuOfflineQueue.enqueue({videoId:this.videoId,title:this.title,author:this.author,denied:this.denied})}catch(error){this.failed=true;this.message=error.message}
      },
      async importFile(event){
        const file=event.target.files?.[0];event.target.value="";if(!file||this.busy)return;
        this.busy=true;this.failed=false;this.message="端末に保存中…";
        try{await saveLocalOfflineVideo(file);if(!this.disposed)this.message="保存しました。ダウンロードから再生できます。"}
        catch(error){if(!this.disposed){this.failed=true;this.message=error?.name==="QuotaExceededError"?"端末の保存容量が不足しています。":error?.message||"保存に失敗しました。"}}
        finally{if(!this.disposed)this.busy=false}
      }
    },
    render(){return h("div",{class:"offline-save"},[
      h("button",{type:"button",class:"offline-action",disabled:this.busy||this.running||this.denied,title:this.videoId?"保存可能な標準MP4を端末に保存":"保存が許可された動画ファイルを選択",onClick:this.choose},this.running?"保存処理中…":this.busy?"保存中…":this.videoId?"↓ オフライン用に保存":"＋ 動画ファイルを追加"),
      !this.videoId?h("input",{ref:"file",type:"file",accept:"video/mp4,video/webm,video/quicktime,video/ogg,.mp4,.m4v,.webm,.mov,.ogv",style:{display:"none"},onChange:this.importFile}):null,
      (this.message||this.job?.error||this.job?.state==="done")?h("small",{role:this.failed||this.job?.error?"alert":"status",class:"offline-status"},this.message||this.job?.error||"端末に保存しました。ダウンロード一覧から再生できます。"):null
    ])}
  };
}
function createOfflineDownloadStatus(h){
  return {name:"OfflineDownloadStatus",data(){return{jobs:[],stopQueue:null}},
    mounted(){this.stopQueue=kazuOfflineQueue.subscribe(rows=>{this.jobs=rows})},
    beforeUnmount(){this.stopQueue?.()},
    methods:{
      openLibrary(){void this.$router.push({name:"Downloads"}).catch(()=>{})}
    },
    render(){
      if(!this.jobs.length)return null;
      const active=this.jobs.filter(offlineDownloadActive),finished=this.jobs.filter(job=>!offlineDownloadActive(job)).slice(0,4);
      const label=job=>({queued:"ダウンロード待機中",requesting:"ダウンロード準備中",downloading:"ダウンロード中",saving:"端末に保存中",done:"ダウンロード完了",error:"ダウンロード失敗",cancelled:"中止済み"})[job.state];
      const mb=bytes=>(bytes/1048576).toFixed(1)+" MB";
      return h("aside",{class:"offline-download-status","aria-label":"ダウンロード状況"},[
        h("div",{class:"offline-download-header"},[h("strong",null,active.length?"ダウンロード中 · "+active.length+"件":"ダウンロード"),h("button",{type:"button",onClick:this.openLibrary},"一覧")]),
        h("div",{class:"offline-download-jobs"},[...active,...finished].map(job=>{
          const percent=job.total>0?Math.min(100,Math.floor(job.received/job.total*100)):null;
          const cancellable=offlineDownloadActive(job)&&job.state!=="saving";
          return h("div",{key:job.id,class:"offline-download-job"},[
            h("div",{class:"offline-download-title"},[h("strong",{title:job.title},job.title),h("span",null,label(job))]),
            job.state==="downloading"?h("progress",{max:100,value:percent??undefined,"aria-label":job.title+"の進捗"}):null,
            job.received>0?h("small",null,mb(job.received)+(job.total?" / "+mb(job.total)+(job.state==="downloading"?" · "+percent+"%":""):"")):null,
            job.error?h("small",{role:"alert",class:"offline-download-error"},job.error):null,
            job.errorCode==="MEDIA_NETWORK"?h("small",null,"自動保存できない場合は、保存が許可された手元の動画ファイルを一覧の「動画ファイルを追加」から登録できます。"):null,
            h("div",{class:"offline-download-buttons"},[
              cancellable?h("button",{type:"button",onClick:()=>kazuOfflineQueue.cancel(job.id)},"中止"):null,
              job.state==="error"&&job.errorCode!=="DENIED"?h("button",{type:"button",onClick:()=>kazuOfflineQueue.enqueue(job)},"再試行"):null,
              !offlineDownloadActive(job)?h("button",{type:"button",onClick:()=>kazuOfflineQueue.dismiss(job.id)},"閉じる"):null
            ])
          ])
        }))
      ])
    }
  };
}
function createDownloadsView(h,SaveButton){
  return {name:"DownloadsView",data(){return{rows:[],busy:true,error:"",selected:null,mediaUrl:"",playSequence:0,loadSequence:0,disposed:false}},
    mounted(){document.title="ダウンロード - Kazu Tube for LINK BASE";window.addEventListener("kazu-offline-library-changed",this.refresh);void this.refresh()},
    beforeUnmount(){this.disposed=true;this.playSequence++;this.loadSequence++;window.removeEventListener("kazu-offline-library-changed",this.refresh);this.closePlayer()},
    methods:{
      async refresh(){const seq=++this.loadSequence;this.error="";this.busy=true;try{const rows=await listLocalOfflineVideos();if(!this.disposed&&seq===this.loadSequence)this.rows=rows}catch(error){if(!this.disposed&&seq===this.loadSequence)this.error=error?.message||"保存動画を読み込めませんでした。"}finally{if(!this.disposed&&seq===this.loadSequence)this.busy=false}},
      closePlayer(){this.playSequence++;if(this.mediaUrl)URL.revokeObjectURL(this.mediaUrl);this.mediaUrl="";this.selected=null},
      async play(row){this.closePlayer();const seq=++this.playSequence;this.error="";try{const blob=await readLocalOfflineVideo(row.id);if(this.disposed||seq!==this.playSequence)return;if(!blob?.size)throw Error("保存したファイルが見つかりません。");this.mediaUrl=URL.createObjectURL(blob);this.selected=row}catch(error){if(!this.disposed&&seq===this.playSequence)this.error=error.message}},
      async remove(row){if(!window.confirm("この端末から保存動画を削除しますか？"))return;try{if(this.selected?.id===row.id)this.closePlayer();await deleteLocalOfflineVideo(row.id);await this.refresh()}catch(error){this.error=error?.message||"削除に失敗しました。"}}
    },
    render(){
      const bytes=this.rows.reduce((sum,row)=>sum+(row.size||0),0);
      const mb=value=>(value/1048576).toLocaleString("ja-JP",{maximumFractionDigits:1})+" MB";
      return h("section",{class:"offline-library","aria-label":"ダウンロード"},[
        h("header",{class:"offline-library-header"},[h("div",null,[h("h1",null,"ダウンロード"),h("small",null,this.rows.length+"件 · "+mb(bytes))]),h(SaveButton)]),
        h("p",{class:"offline-help"},"再生画面から保存した動画や追加した動画ファイルを、この端末で通信なしで再生できます。"),
        this.error?h("p",{role:"alert"},this.error):null,
        this.selected?h("div",{class:"offline-player"},[h("div",{class:"offline-library-header"},[h("strong",null,this.selected.title),h("button",{type:"button",class:"offline-action",onClick:this.closePlayer},"閉じる")]),h("video",{key:this.mediaUrl,src:this.mediaUrl,controls:true,playsinline:true,autoplay:true,onError:()=>{this.error="この端末で再生できない動画形式です。"}})]):null,
        this.busy?h("p",{role:"status"},"保存動画を読み込み中…"):!this.rows.length?h("p",null,"保存した動画はありません。"):null,
        h("div",{class:"offline-list"},this.rows.map(row=>h("article",{key:row.id,class:"offline-row"},[
          h("button",{type:"button",class:"offline-play",onClick:()=>void this.play(row)},[h("span",{class:"offline-play-icon","aria-hidden":"true"},"▶"),h("span",null,[h("strong",null,row.title),h("small",null,[row.author,mb(row.size),new Date(row.savedAt).toLocaleDateString("ja-JP")].filter(Boolean).join(" · "))])]),
          h("button",{type:"button",class:"offline-action",onClick:()=>void this.remove(row),"aria-label":row.title+"を削除"},"削除")
        ])))
      ])
    }
  };
}
const kazuOfflineSaveComponent=createOfflineSaveButton(X);
const kazuOfflineDownloadStatus=createOfflineDownloadStatus(X);
// Keep the existing search API and classify only on explicit Shorts metadata.
function searchQueryForKind(keyword,kind){
  const query=String(keyword||"").trim();
  return kind==="short"&&query&&!/(?:^|\s)#shorts(?:\s|$)/i.test(query)?query+" #shorts":query;
}
function splitSearchVideoKinds(data,normalize){
  const shortRecords=rankShorts(data),shortIds=new Set(shortRecords.map(row=>row.id));
  const rows=normalize(Array.isArray(data)?data:data?.items);
  const long=[],other=[];
  for(const row of rows){
    if(row.type==="channel"||row.type==="playlist"){other.push(row);continue}
    if(!shortIds.has(row.videoId||row.id)&&row.type!=="short"&&row.type!=="shorts")long.push(row);
  }
  const rawById=new Map();
  function visit(value,depth=0){
    if(!value||typeof value!=="object"||depth>7)return;
    if(Array.isArray(value)){value.forEach(item=>visit(item,depth+1));return}
    const possible=[value.videoId,value.navigationEndpoint?.reelWatchEndpoint?.videoId,value.reelWatchEndpoint?.videoId,value.id];
    for(const url of [value.url,value.videoUrl,value.href,value.navigationEndpoint?.commandMetadata?.webCommandMetadata?.url]){
      if(typeof url==="string"){const match=url.match(/\/shorts\/([A-Za-z0-9_-]{11})(?:[/?#]|$)/);if(match)possible.push(match[1])}
    }
    const id=possible.find(value=>shortIds.has(value));
    if(id&&!rawById.has(id))rawById.set(id,value);
    for(const key of ["items","contents","sections","results","videos","shorts","reelItemRenderer","shortsLockupViewModel"])visit(value[key],depth+1);
  }
  visit(data);
  const byId=new Map(shortRecords.map(row=>[row.id,row]));
  const ordered=[...rawById.keys(),...shortRecords.map(row=>row.id).filter(id=>!rawById.has(id))];
  const short=ordered.map(id=>{
    const record=byId.get(id),raw=rawById.get(id)||{};
    const normalized=normalize([{...raw,type:"video",videoId:id,title:record.title,channelName:record.channel||raw.channelName}])[0]||{};
    return {...normalized,type:"short",id,videoId:id,title:record.title,channel:record.channel||normalized.channel||"",channelId:raw.channelId||raw.author?.id||normalized.channelId||"",viewCount:record.views};
  });
  return {long,short,other};
}
function mergeSearchRows(previous,incoming){
  const result=previous.slice(),seen=new Set(result.map(row=>row.type+":"+row.id+":"+(row.playlistId||"")));
  for(const row of incoming){const key=row.type+":"+row.id+":"+(row.playlistId||"");if(!seen.has(key)){seen.add(key);result.push(row)}}
  return result;
}
function orderedShortSearchQueue(rows){
  const seen=new Set(),queue=[];
  for(const row of rows||[]){
    const id=String(row?.videoId||row?.id||"");
    if(row?.type!=="short"||!/^[A-Za-z0-9_-]{11}$/.test(id)||seen.has(id))continue;
    seen.add(id);
    queue.push({id,title:String(row.title||"ショート"),channel:String(row.channel||"")});
  }
  return queue;
}
function createKazuSearchOptions(search,normalize,decorate=rows=>rows,readPlaybackMode=()=>"1"){
  return {
    name:"SearchView",props:{query:{type:String,default:""}},
    data(){return {searchKind:"long",videos:[],otherResults:[],loading:false,error:null,lastQuery:"",retrying:false,loadingMore:false,continuationToken:null,loadMoreError:null,searchSequence:0,searchController:null,usedTokens:new Set(),shortSequence:[],shortSequenceIndex:0,shortSequenceRun:0,shortSequenceMode:"1"}},
    watch:{query:{immediate:true,handler(query){
      this.stopShortSequence();
      document.title=query?query+" - 検索":"検索結果";
      this.lastQuery=String(query||"").trim();
      if(this.lastQuery){void this.fetchSearchResults(this.lastQuery);return}
      this.searchSequence++;this.searchController?.abort();this.searchController=null;
      this.videos=[];this.otherResults=[];this.usedTokens.clear();this.continuationToken=null;
      this.loading=false;this.loadingMore=false;this.retrying=false;this.error=null;this.loadMoreError=null;
    }}},
    beforeUnmount(){this.searchSequence++;this.searchController?.abort();this.searchController=null},
    methods:{
      startShortSequence(){
        if(this.searchKind!=="short"||this.loading||this.error)return;
        const queue=orderedShortSearchQueue(this.videos);
        if(!queue.length)return;
        this.shortSequenceRun++;
        this.shortSequence=queue;
        this.shortSequenceIndex=0;
        const mode=String(readPlaybackMode());
        this.shortSequenceMode=["1","2","mp4"].includes(mode)?mode:"1";
      },
      stopShortSequence(){
        this.shortSequenceRun++;
        this.shortSequence=[];
        this.shortSequenceIndex=0;
      },
      moveShortSequence(run,index,target){
        if(run!==this.shortSequenceRun||index!==this.shortSequenceIndex||!this.shortSequence.length)return;
        if(!Number.isInteger(target)||target<0||target>this.shortSequence.length)return;
        this.shortSequenceIndex=target;
      },
      setSearchKind(kind){
        if(!["long","short"].includes(kind)||kind===this.searchKind)return;
        this.stopShortSequence();
        this.searchKind=kind;
        if(this.lastQuery){this.retrying=false;void this.fetchSearchResults(this.lastQuery)}
      },
      async fetchSearchResults(query,{append=false,token=null}={}){
        if(!query||(append&&(this.loadingMore||this.loading)))return;
        if(!append)this.stopShortSequence();
        const sequence=append?this.searchSequence:++this.searchSequence,kind=this.searchKind;
        this.searchController?.abort();
        const controller=new AbortController();this.searchController=controller;
        const current=()=>sequence===this.searchSequence&&!controller.signal.aborted&&kind===this.searchKind;
        if(append){this.loadingMore=true;this.loadMoreError=null}
        else{this.loading=true;this.loadingMore=false;this.error=null;this.loadMoreError=null;this.videos=[];this.otherResults=[];this.usedTokens.clear();this.continuationToken=null}
        let next=token;
        try{
          // If the first page has no matching videos, check one extra page.
          // The continuation button remains usable even when both pages are empty.
          for(let page=0;page<(append?1:2);page++){
            const data=await search({query:next?"":searchQueryForKind(query,kind),token:next},{signal:controller.signal});
            if(!current())return;
            const groups=splitSearchVideoKinds(data,normalize),incoming=decorate(groups[kind]);
            this.videos=mergeSearchRows(this.videos,incoming);
            if(kind==="long")this.otherResults=mergeSearchRows(this.otherResults,decorate(groups.other));
            const continuation=String(data?.continuationToken||data?.nextToken||"").trim();
            next=continuation&&!this.usedTokens.has(continuation)?continuation:null;
            if(next)this.usedTokens.add(next);
            this.continuationToken=next;
            if(this.videos.length||!next)break;
          }
        }catch(error){
          if(!current()||error?.name==="AbortError")return;
          const message=kazuUserErrorMessage(error,"search");
          if(append||this.videos.length||this.otherResults.length)this.loadMoreError=message;
          else this.error=message;
        }finally{
          if(this.searchController===controller)this.searchController=null;
          if(sequence===this.searchSequence&&kind===this.searchKind){this.loading=false;this.loadingMore=false;this.retrying=false}
        }
      },
      loadMore(){if(this.continuationToken&&!this.loading&&!this.loadingMore)return this.fetchSearchResults(this.lastQuery,{append:true,token:this.continuationToken})},
      retry(){if(this.lastQuery){this.retrying=true;return this.fetchSearchResults(this.lastQuery)}}
    }
  };
}
// Equivalent render for the checked-in standalone distribution.
function renderShortSearchSequence(h,StreamPlayer,vm){
  if(vm.searchKind!=="short"||vm.loading||vm.error||!vm.videos.length)return null;
  const btn=(text,action,disabled=false,primary=false)=>h("button",{type:"button",class:"search-kind-button",disabled,onClick:action,style:primary?{fontWeight:"700",background:"var(--accent-color)",color:"var(--on-accent)",borderColor:"transparent"}:undefined},text);
  const run=vm.shortSequenceRun,index=vm.shortSequenceIndex,items=vm.shortSequence,item=items[index];
  return h("section",{class:"kazu-short-search-sequence",style:"padding:8px 10px 12px;min-width:0;"},[
    h("div",{style:"display:flex;flex-wrap:wrap;gap:8px;align-items:center;"},[
      btn("▶ 順番に再生する",()=>vm.startShortSequence(),false,true),
      items.length?btn("終了",()=>vm.stopShortSequence()):null,
      items.length?h("span",{role:"status","aria-live":"polite",style:"font-size:.9rem;color:var(--text-secondary)"},item?(index+1)+" / "+items.length+" 本目":"すべて再生しました（"+items.length+"本）"):null
    ]),
    item?h("div",{style:"margin:12px auto 0;max-width:760px;width:100%;min-width:0;"},[
      h("div",{style:"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px"},[
        h("strong",{style:"color:var(--text-primary);overflow-wrap:anywhere;min-width:0;"},item.title),
        h("div",{style:"display:flex;gap:8px;flex-wrap:wrap;"},[
          btn("前へ",()=>vm.moveShortSequence(run,index,index-1),index===0),
          btn("次へ",()=>vm.moveShortSequence(run,index,index+1),index>=items.length-1)
        ])
      ]),
      h(StreamPlayer,{key:"short-sequence:"+run+":"+index,videoId:item.id,videoTitle:item.title,videoArtist:item.channel,streamType:vm.shortSequenceMode,sequencePlayback:true,onEnded:()=>vm.moveShortSequence(run,index,index+1)})
    ]):null
  ]);
}

function renderKazuFilteredSearch(h,VideoList,Skeleton,vm,StreamPlayer){
  const label=vm.searchKind==="short"?"ショート":"ロング";
  const tab=(kind,text)=>h("button",{type:"button",class:["search-kind-button",{active:vm.searchKind===kind}],"aria-pressed":vm.searchKind===kind,onClick:()=>vm.setSearchKind(kind)},text);
  const skeleton=(count,heading,label)=>h(Skeleton,{variant:"grid",count,heading,label});
  return h("div",{class:"search-results-page"},[
    h("div",{class:"search-kind-tabs",role:"group","aria-label":"動画の種類"},[tab("long","ロング"),tab("short","ショート")]),
    renderShortSearchSequence(h,StreamPlayer,vm),
    vm.loading||vm.retrying?skeleton(6,true,"検索結果を読み込んでいます"):null,
    vm.error?h("div",{class:"error"},[vm.error,h("button",{class:"retry-btn",type:"button",disabled:vm.retrying,onClick:vm.retry},vm.retrying?"再読み込み中…":"再試行")]):null,
    !vm.loading&&!vm.error&&vm.videos.length?h(VideoList,{key:vm.searchSequence,videos:vm.videos,title:label+"の検索結果: "+vm.query,sequentialThumbnails:true}):null,
    !vm.loading&&!vm.loadingMore&&!vm.error&&!vm.videos.length?h("div",{class:"no-results"},label+"動画が見つかりませんでした。"):null,
    !vm.loading&&!vm.error&&vm.searchKind==="long"&&vm.otherResults.length?h(VideoList,{key:"other-"+vm.searchSequence,videos:vm.otherResults,title:"チャンネル・再生リスト",sequentialThumbnails:true}):null,
    vm.loadingMore&&!vm.loading&&!vm.error?skeleton(3,false,"検索結果をさらに読み込んでいます"):null,
    !vm.loading&&!vm.error&&(vm.continuationToken||vm.loadMoreError)?h("div",{class:"load-more-row"},[
      h("div",null,[vm.continuationToken?h("button",{type:"button",class:"retry-btn",disabled:vm.loadingMore,onClick:vm.loadMore},vm.loadingMore?"さらに読み込み中…":"検索結果をさらに表示"):null,
      vm.loadMoreError?h("p",{class:"error"},vm.loadMoreError):null])
    ]):null
  ]);
}
// Use explicit music-video metadata or a recognizable MV label.
// Do not treat every music-category video, audio track or Shorts result as a music video.
// Use explicit music-video metadata or a recognizable MV label.
// Do not treat every music-category video, audio track or Shorts result as a music video.
// Use explicit music-video metadata or a recognizable MV label.
// Do not treat every music-category video, audio track or Shorts result as a music video.




// Work with provider-supplied image bytes; never resize or recompress.
function musicImageSource(value){
  if(typeof value!=="string")return "";
  const src=value.trim(),embedded=normalizeKazuEmbeddedRaster(src);
  if(embedded)return embedded;
  if(/^\/\/[a-z0-9.-]+\//i.test(src))return "https:"+src;
  return /^https:\/\/[^\s]+$/i.test(src)?src:"";
}
function collectMusicImages(value,entries=[],width=0,depth=0){
  if(!value||depth>5||entries.length>=80)return entries;
  if(typeof value==="string"){
    const url=musicImageSource(value);if(url)entries.push({url,width});return entries;
  }
  if(Array.isArray(value)){for(const item of value)collectMusicImages(item,entries,width,depth+1);return entries}
  if(typeof value!=="object")return entries;
  const w=Number(value.width)||width;
  for(const key of ["url","src","base64","data","base64imge"])collectMusicImages(value[key],entries,w,depth+1);
  for(const [key,item] of Object.entries(value)){
    if(["url","src","base64","data","base64imge","width","height"].includes(key))continue;
    if(typeof item==="object"||/^(?:maxres|standard|medium|high|default|large|small|original|thumbnail|avatar|icon)$/i.test(key))
      collectMusicImages(item,entries,w,depth+1);
  }
  return entries;
}
function musicImageWidth(entry){
  const actual=kazuThumbnailWidth(entry);
  if(/^data:image\//i.test(entry.url))return actual;
  const name=entry.url.match(/\/(maxresdefault|sddefault|hq720|hqdefault|mqdefault|default)\.(?:webp|jpg|jpeg)(?:[?#]|$)/i)?.[1]?.toLowerCase();
  return Math.max(actual,({maxresdefault:1280,sddefault:640,hq720:720,hqdefault:480,mqdefault:320,default:120})[name]||0);
}
function rankMusicImages(entries,preferWebp=false){
  const best=new Map();
  for(const entry of entries){
    if(!entry?.url)continue;
    const width=musicImageWidth(entry),previous=best.get(entry.url);
    if(!previous||width>previous.width)best.set(entry.url,{url:entry.url,width});
  }
  const webp=url=>/^data:image\/webp;base64,|\.webp(?:[?#]|$)/i.test(url);
  return [...best.values()].sort((a,b)=>b.width-a.width||(preferWebp?Number(webp(b.url))-Number(webp(a.url)):0)||Number(/^data:image\//i.test(b.url))-Number(/^data:image\//i.test(a.url))).map(item=>item.url);
}
function musicThumbnailSources(row,id){
  const entries=collectMusicImages([row.thumbnails,row.thumbnail,row.thumbnailUrl,row.base64imge,row.thumbnailBase64]);
  // Request only ordinary, publicly available YouTube thumbnail files.
  // If a resolution is not supplied, retain the provider's original image.
  if(/^[A-Za-z0-9_-]{11}$/.test(id||"")){
    for(const [name,width] of [["maxresdefault",1280],["sddefault",640],["hqdefault",480]])
      entries.push({url:"https://i.ytimg.com/vi_webp/"+id+"/"+name+".webp",width});
  }
  return rankMusicImages(entries,true);
}
function musicAvatarSources(row,depth=0){
  if(!row||typeof row!=="object"||depth>2)return [];
  const author=row.author&&typeof row.author==="object"?row.author:{};
  const channel=row.channel&&typeof row.channel==="object"?row.channel:{};
  const primary=kazuChannelIcon(row);
  const alternatives=rankMusicImages(collectMusicImages([
    row.channelIcon,row.channelIcons,row.channelThumbnail,row.channelThumbnails,row.channelAvatar,row.channelAvatarUrl,
    row.authorIcon,row.authorThumbnail,row.authorThumbnails,row.avatar,row.avatars,row.avatarUrl,row.icon,row.icons,row.iconUrl,
    author.collaborators?.[0]?.thumbnail,author.avatar,author.avatars,author.avatarUrl,author.thumbnail,author.thumbnails,author.icon,author.icons,author.channelIcons,
    channel.avatar,channel.avatars,channel.avatarUrl,channel.thumbnail,channel.thumbnails,channel.icon,channel.icons,channel.channelIcons
  ]),true);
  const nested=[row.data,row.video,row.result].flatMap(item=>item&&typeof item==="object"&&!Array.isArray(item)?musicAvatarSources(item,depth+1):[]);
  const all=[primary,...alternatives,...nested].filter(Boolean);
  // Use existing embedded image bytes first when available; never fetch through an alternate route.
  return [...new Set([...all.filter(src=>src.startsWith("data:image/")),...all])];
}
function musicChannelIdentity(row){
  const candidates=[row.channelId,row.authorId,row.author?.channelId,row.author?.id,row.channel?.channelId,row.channel?.id,row.handle,row.author?.handle,row.channel?.handle];
  return candidates.find(id=>typeof id==="string"&&(/^UC[A-Za-z0-9_-]{22}$/.test(id)||/^@[A-Za-z0-9_.-]{1,80}$/.test(id)))||"";
}
function advanceMusicImage(row,key,current){
  if(!row||row[key]!==current)return false;
  const sources=row[key+"Sources"]||[],next=sources[sources.indexOf(current)+1]||"";
  row[key]=next===current?"":next;
  return !!row[key];
}
const musicAvatarCache=new Map();
function clearKazuMusicAvatarCache(){musicAvatarCache.clear();}
const avatarRequests=new WeakMap();
function musicAvatarUnavailable(error){
  return [401,403,429].includes(Number(error?.status))||/RATE_LIMIT|CHALLENGE_REQUIRED|DENIED|FORBIDDEN/i.test(String(error?.code||""));
}
function cachedAvatarSources(key,sources){
  if(!sources.length)return;
  if(musicAvatarCache.size>=300)musicAvatarCache.delete(musicAvatarCache.keys().next().value);
  musicAvatarCache.set(key,sources);
}
function availableMusicAvatars(row,sources){
  return [...new Set(sources)].filter(url=>!row.avatarFailedSources?.includes(url));
}
function applyMusicAvatars(row,sources,signal){
  if(signal?.aborted||row.avatar)return false;
  const candidates=availableMusicAvatars(row,sources);
  if(!candidates.length)return false;
  row.avatarSources=candidates;row.avatar=candidates[0];return true;
}
// Resolve provider metadata through the existing authorized API, preserving its
// request limits and cancellation. Cache by channel and share in-flight requests.
async function hydrateMusicAvatars(rows,fetchChannel,fetchVideo,signal){
  if(!signal||signal.aborted)return;
  let state=avatarRequests.get(signal);
  if(!state){state={pending:new Map(),stopped:false};avatarRequests.set(signal,state)}
  const groups=new Map();
  for(const row of rows){
    if(row.avatar||row.avatarLookupDone)continue;
    const key=row.channelId?"channel:"+row.channelId:"video:"+row.id;
    if(!groups.has(key))groups.set(key,[]);
    groups.get(key).push(row);
  }
  const options={signal,retries:0,timeout:15000};
  async function resolve(key,request){
    if(signal.aborted||state.stopped)return [];
    if(musicAvatarCache.has(key))return musicAvatarCache.get(key);
    if(state.pending.has(key))return state.pending.get(key);
    const pending=(async()=>{
      try{
        const payload=await request();
        if(signal.aborted)return [];
        const sources=musicAvatarSources(payload);
        cachedAvatarSources(key,sources);
        return sources;
      }catch(error){if(musicAvatarUnavailable(error))state.stopped=true;return []}
    })();
    state.pending.set(key,pending);
    try{return await pending}finally{state.pending.delete(key)}
  }
  const work=[...groups.entries()];let cursor=0;
  async function worker(){
    while(!signal.aborted&&!state.stopped&&cursor<work.length){
      const [key,group]=work[cursor++];
      const first=group[0];
      if(first.channelId&&typeof fetchChannel==="function"){
        const sources=await resolve(key,()=>fetchChannel(first.channelId,options));
        for(const row of group)applyMusicAvatars(row,sources,signal);
      }
      for(const row of group){
        if(signal.aborted||state.stopped)return;
        if(row.avatar||row.avatarLookupDone)continue;
        // A channel response can repeat the failed URL. Only use a different
        // source if the provider's video metadata actually contains one.
        if(typeof fetchVideo==="function"){
          const sources=await resolve("video:"+row.id,()=>fetchVideo(row.id,options));
          if(signal.aborted||state.stopped)return;
          applyMusicAvatars(row,sources,signal);
        }
        row.avatarLookupDone=true;
      }
    }
  }
  await Promise.all([worker(),worker()]);
}
// Only look up missing avatars near the viewport. One serialized batch
// per feed keeps the existing two-worker limit even during rapid scrolling.
const musicAvatarSchedulers=new WeakMap();
function createMusicAvatarScheduler(rows,fetchChannel,fetchVideo,signal,Observer=globalThis.IntersectionObserver){
  const byId=new Map(rows.map(row=>[row.id,row])),pending=new Set(),active=new Set();
  let observer=null,running=false,scheduled=false,disposed=false;
  async function drain(){
    scheduled=false;if(running||disposed||signal.aborted)return;
    running=true;
    try{
      while(pending.size&&!disposed&&!signal.aborted){
        const batch=[...pending].filter(row=>!row.avatar&&!row.avatarLookupDone);pending.clear();
        if(!batch.length)break;
        batch.forEach(row=>active.add(row));
        try{await hydrateMusicAvatars(batch,fetchChannel,fetchVideo,signal)}
        finally{active.clear()}
      }
    }finally{running=false}
  }
  function enqueue(row){
    if(disposed||signal.aborted||!row||row.avatar||row.avatarLookupDone||active.has(row))return;
    pending.add(row);
    if(!running&&!scheduled){scheduled=true;void Promise.resolve().then(drain).catch(()=>{})}
  }
  function refresh(root){
    if(disposed||signal.aborted)return;
    observer?.disconnect();observer=null;
    if(typeof Observer!=="function"||!root?.querySelectorAll){rows.forEach(enqueue);return;}
    try{
      observer=new Observer(entries=>{
        for(const entry of entries){
          if(!entry.isIntersecting)continue;
          observer?.unobserve(entry.target);
          enqueue(byId.get(entry.target.getAttribute("data-kazu-avatar-id")));
        }
      },{rootMargin:"280px 0px"});
      for(const node of root.querySelectorAll("[data-kazu-avatar-id]")){
        const row=byId.get(node.getAttribute("data-kazu-avatar-id"));
        if(row&&!row.avatar&&!row.avatarLookupDone)observer.observe(node);
      }
    }catch{observer?.disconnect();observer=null;rows.forEach(enqueue)}
  }
  function dispose(){disposed=true;observer?.disconnect();observer=null;pending.clear();}
  signal.addEventListener?.("abort",dispose,{once:true});
  return {refresh,enqueue,dispose};
}
function failMusicAvatar(row,current){
  if(!row||!current||row.avatar!==current)return false;
  row.avatarFailedSources=[...new Set([...(row.avatarFailedSources||[]),current])];
  const next=availableMusicAvatars(row,row.avatarSources||[]);
  row.avatarSources=next;row.avatar=next[0]||"";
  return !row.avatar;
}
// Use explicit music-video metadata or a recognizable MV label.
// Do not treat every music-category video, audio track or Shorts result as a music video.
function musicViewNumber(value,depth=0){
  if(depth>5||value==null)return 0;
  if(typeof value==="number")return Number.isFinite(value)&&value>=0?Math.floor(value):0;
  if(Array.isArray(value))return musicViewNumber(value.map(part=>typeof part==="string"?part:part?.text||"").join(""),depth+1);
  if(typeof value==="object"){for(const k of ["raw","count","full","short","value","text","simpleText","runs","label"]){const n=musicViewNumber(value[k],depth+1);if(n>0)return n;}return 0;}
  let s=String(value).normalize("NFKC").trim().replace(/[,，\s]/g,"").replace(/^(?:視聴回数|再生回数|views?|viewcount)[:：]?/i,"").replace(/(?:回視聴|回再生|回|views?|視聴回数|再生回数|視聴|再生)$/i,"");
  const m=s.match(/^(\d+(?:\.\d+)?)(億|万|千|[kmb])?$/i),scale={"億":1e8,"万":1e4,"千":1e3,k:1e3,m:1e6,b:1e9};
  if(m)return Math.floor(Number(m[1])*(scale[(m[2]||"").toLowerCase()]||1));
  const x=s.match(/^(?:(\d+)億)?(?:(\d+)万)?(?:(\d+)千)?(\d+)?$/);return x&&/[億万千]/.test(s)?Number(x[1]||0)*1e8+Number(x[2]||0)*1e4+Number(x[3]||0)*1e3+Number(x[4]||0):0;
}
function musicViewCount(row){for(const v of [row.viewCount,row.statistics?.viewCount,row.viewCounts,row.views,row.viewCountText,row.view_count,row.viewsCount,row.view_count_text,row.stats]){const n=musicViewNumber(v);if(n>0)return n;}return 0;}
function musicVideoRows(data){
  const rows=Array.isArray(data)?data:Array.isArray(data?.items)?data.items:[];
  const seen=new Set(),result=[];
  function text(value){
    if(typeof value==="string")return value;
    if(Array.isArray(value))return value.map(text).join(" ");
    return value?.simpleText||value?.text||text(value?.runs||[]);
  }
  for(const row of rows){
    if(!row||typeof row!=="object")continue;
    const id=String(row.videoId||row.id||""),title=text(row.title).normalize("NFKC");
    const type=String(row.type||"").toLowerCase(),kind=String(row.musicVideoType||row.videoType||row.contentType||"").toUpperCase();
    if(!/^[A-Za-z0-9_-]{11}$/.test(id)||seen.has(id)||row.isLive||row.isUpcoming||row.isShort||row.isShorts||
      ["live","upcoming","short","shorts","channel","playlist","post","reel"].includes(type)||
      /SHORT|REEL/.test(kind)||/\/shorts\//i.test(row.url||row.videoUrl||""))continue;
    if(/(?:lyric(?:s)?\s*video|official\s*audio|audio\s*only|歌詞動画|リリックビデオ|カラオケ|karaoke|reaction|リアクション|\bteaser\b|予告|#shorts|メイキング|behind the scenes|making of)/i.test(title))continue;
    if(["MUSIC_VIDEO_TYPE_ATV","MUSIC_VIDEO_TYPE_UGC","MUSIC_VIDEO_TYPE_PODCAST_EPISODE"].includes(kind))continue;
    const explicit=row.isMusicVideo===true||["MUSIC_VIDEO_TYPE_OMV","MUSIC_VIDEO","OFFICIAL_MUSIC_VIDEO"].includes(kind);
    const label=/(?:music\s*video|ミュージック[・\s]?ビデオ|ミュージックビデオ|(?:^|[^A-Za-z0-9])M\.?V\.?(?:$|[^A-Za-z0-9]))/i.test(title);
    if(!explicit&&!label)continue;
    seen.add(id);
    const thumbnailSources=musicThumbnailSources(row,id),avatarSources=musicAvatarSources(row);
    const duration=typeof row.duration==="string"&&/^\d{1,3}(?::\d{2}){1,2}$/.test(row.duration)?row.duration:"";
    const stats=text(row.viewCounts?.short||row.viewCounts?.full||row.viewCountText||"");
    result.push({id,title:title||"Music Video",channel:text(row.channelName||row.channel?.name||row.channel||row.author?.name||row.author),channelId:musicChannelIdentity(row),duration,stats,viewCount:musicViewCount(row),thumbnail:thumbnailSources[0]||"",thumbnailSources,avatar:avatarSources[0]||"",avatarSources});
  }
  return result;
}

const KAZU_MUSIC_LAYOUT_CSS="\n.kazu-music-header.header-wrapper{display:flex!important;align-items:center!important;justify-content:initial!important;gap:8px!important;height:56px!important;padding:0 16px!important;background:var(--bg-primary,#fff)!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important}\n.kazu-music-header .toggle-sidebar-button{display:flex!important;order:0;flex:0 0 40px;margin:0!important;border-radius:50%!important}\n.kazu-music-header .header-brand{order:1;flex:0 0 auto;min-width:0;padding:0 6px!important;background:transparent!important}\n.kazu-music-header .brand-name{font-size:18px!important;letter-spacing:-.7px!important}\n.kazu-music-header .brand-name small{display:none!important}\n.kazu-music-header .header-search{order:2;flex:1 1 640px!important;max-width:640px!important;min-width:0!important;position:relative!important;margin:0 auto!important;height:40px!important}\n.kazu-music-header .search-input{border-radius:40px 0 0 40px!important;background:var(--bg-primary,#fff)!important;font-size:16px!important;padding-left:16px!important}\n.kazu-music-header .search-button{border-radius:0 40px 40px 0!important;flex:0 0 64px!important}\n.kazu-music-header .clear-button{right:64px!important}\n.kazu-music-header .kazu-music-header-action{order:3;flex:0 0 auto;min-width:40px;white-space:nowrap;margin-left:8px!important}\n#app:has(.kazu-music-shell){padding-top:56px!important;padding-bottom:0!important}\n.app-content.kazu-music-shell{margin:0!important;padding:0!important;width:100%!important;max-width:none!important;min-height:calc(100dvh - 56px);transition:none!important}\n.kazu-music-view{--music-side:72px;--music-bg:var(--bg-primary,#fff);--music-muted:var(--text-secondary,#606060);--music-chip:var(--bg-secondary,#f2f2f2);color:var(--text-primary,#0f0f0f);background:var(--music-bg);font-family:Arial,\"Hiragino Kaku Gothic ProN\",Meiryo,sans-serif;line-height:1.4;min-height:calc(100dvh - 56px);box-sizing:border-box}\n.kazu-music-expanded .kazu-music-view{--music-side:240px}\n.kazu-music-view *, .kazu-music-view *:before,.kazu-music-view *:after{box-sizing:border-box}\n.kazu-music-nav{position:fixed;top:56px;bottom:0;left:0;z-index:990;width:var(--music-side);padding:8px 4px;overflow-y:auto;background:var(--music-bg);scrollbar-width:thin;transition:none}\n.kazu-music-expanded .kazu-music-nav{padding:8px 12px}\n.kazu-music-nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;width:100%;height:64px;border:0;border-radius:10px;background:transparent;color:inherit;font:400 10px/1.2 inherit;font-size:10px;cursor:pointer}\n.kazu-music-expanded .kazu-music-nav button{flex-direction:row;justify-content:flex-start;gap:22px;height:40px;padding:0 12px;font-size:14px;text-align:left}\n.kazu-music-nav button.active,.kazu-music-nav button:hover{background:var(--music-chip)}\n.kazu-music-nav button.active{font-weight:600}\n.kazu-music-nav svg{flex:none;width:24px;height:24px}\n.kazu-music-nav hr{border:0;border-top:1px solid var(--border-color,#ddd);margin:12px 8px}\n.kazu-music-nav-label{display:none;font-size:16px;font-weight:600;padding:8px 12px}\n.kazu-music-expanded .kazu-music-nav-label{display:block}\n.kazu-music-feed{margin-left:var(--music-side);padding:0 24px 32px;min-width:0;max-width:none}\n.kazu-music-chips{position:sticky;top:56px;z-index:50;display:flex;gap:12px;align-items:center;overflow-x:auto;scrollbar-width:none;padding:12px 0 16px;background:var(--music-bg)}\n.kazu-music-chips::-webkit-scrollbar{display:none}\n.kazu-music-chips button{flex:none;border:0;border-radius:8px;background:var(--music-chip);color:inherit;padding:7px 12px;font-size:14px;font-weight:500;line-height:18px;cursor:pointer;white-space:nowrap}\n.kazu-music-chips button.active{color:var(--music-bg);background:var(--text-primary,#0f0f0f)}\n.kazu-music-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px 16px;padding:8px 0}\n@media(min-width:1640px){.kazu-music-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}\n@media(max-width:1100px){.kazu-music-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.kazu-music-card{display:block;text-align:left;min-width:0;color:inherit;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;border-radius:0!important;cursor:pointer;font:inherit}\n.kazu-music-thumb{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:var(--music-chip);display:grid;place-items:center}\n.kazu-music-thumb img{width:100%;height:100%;object-fit:cover;display:block}\n.kazu-music-thumb .kazu-music-placeholder{font-size:32px;color:var(--music-muted)}\n.kazu-music-duration{position:absolute;bottom:7px;right:7px;color:#fff;background:#000c;border-radius:4px;font-size:12px;line-height:18px;padding:0 4px}\n.kazu-music-detail{display:flex;gap:12px;padding-top:12px;min-width:0}\n.kazu-music-avatar{width:36px;height:36px;flex:none;border-radius:50%;overflow:hidden;background:var(--music-chip);display:grid;place-items:center;font-size:14px;font-weight:600}\n.kazu-music-avatar img{width:100%;height:100%;object-fit:cover}\n.kazu-music-meta{min-width:0}\n.kazu-music-card-title{font-size:16px;font-weight:600;line-height:22px;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;margin:0 0 4px}\n.kazu-music-byline,.kazu-music-stats{font-size:14px;color:var(--music-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.kazu-music-results{max-width:1120px;margin:0 auto;display:grid;gap:16px;padding:8px 0}\n.kazu-music-results .kazu-music-card{display:grid;grid-template-columns:minmax(220px,40%) minmax(0,1fr);gap:16px}\n.kazu-music-results .kazu-music-detail{padding:4px 0;gap:8px;align-items:flex-start;flex-direction:column}\n.kazu-music-results .kazu-music-card-title{font-size:18px;line-height:25px}\n.kazu-music-results .kazu-music-avatar{display:grid}\n.kazu-music-status{padding:28px 12px;color:var(--music-muted);font-size:14px;text-align:center}\n.kazu-music-status button,.kazu-music-back{border:0;border-radius:18px;padding:9px 16px;color:inherit;background:var(--music-chip);font-weight:500;cursor:pointer}\n.kazu-music-skeleton .kazu-music-thumb,.kazu-music-skeleton .kazu-music-line{background:var(--music-chip)}\n.kazu-music-line{display:block;height:14px;border-radius:8px;margin-top:12px;width:85%}\n.kazu-music-line.short{width:48%;margin-top:8px}\n.kazu-music-view.is-watching .kazu-music-nav{display:none}\n.kazu-music-view.is-watching .kazu-music-feed{margin-left:0}\n.kazu-music-watch{display:grid;grid-template-columns:minmax(0,1fr) minmax(290px,402px);gap:24px;max-width:1800px;margin:0 auto;padding:24px 0}\n.kazu-music-watch-primary{min-width:0}\n.kazu-music-watch-player{border-radius:12px;overflow:hidden;background:#000}\n.kazu-music-watch-player .video-wrapper{width:100%!important}\n.kazu-music-watch-title{font-size:20px;line-height:28px;font-weight:650;margin:14px 0 12px}\n.kazu-music-watch-info{display:flex;align-items:center;gap:12px;flex-wrap:wrap}\n.kazu-music-watch-info .kazu-music-back{margin-left:auto}\n.kazu-music-upnext{min-width:0;display:grid;align-content:start;gap:10px}\n.kazu-music-upnext h2{font-size:16px;margin:0 0 4px}\n.kazu-music-upnext .kazu-music-card{display:grid;grid-template-columns:minmax(110px,168px) minmax(0,1fr);gap:8px}\n.kazu-music-upnext .kazu-music-thumb{border-radius:8px}\n.kazu-music-upnext .kazu-music-detail{padding:0}\n.kazu-music-upnext .kazu-music-avatar{display:grid;width:28px;height:28px}\n.kazu-music-upnext .kazu-music-card-title{font-size:14px;line-height:19px}\n.kazu-music-upnext .kazu-music-byline,.kazu-music-upnext .kazu-music-stats{font-size:12px}\n.kazu-music-overlay{display:none}\n@media(max-width:1050px){.kazu-music-watch{grid-template-columns:minmax(0,1fr)}.kazu-music-upnext .kazu-music-card{grid-template-columns:minmax(128px,200px) minmax(0,1fr)}}\n@media(max-width:789px){\n.kazu-music-header.header-wrapper{padding:0 8px!important;gap:5px!important}\n.kazu-music-header .toggle-sidebar-button{flex-basis:32px;height:40px!important}\n.kazu-music-header .header-brand{padding:0 2px!important}\n.kazu-music-header .brand-name{display:none!important}\n.kazu-music-header .search-button{flex-basis:40px!important}\n.kazu-music-header .clear-button{right:40px!important}\n.kazu-music-header .kazu-music-header-action{margin:0!important;padding:6px!important;min-width:36px!important}\n.kazu-music-view{--music-side:0px!important}\n.kazu-music-nav{display:none}\n.kazu-music-expanded .kazu-music-nav{display:block;width:240px;z-index:995}\n.kazu-music-expanded .kazu-music-overlay{display:block;position:fixed;z-index:980;inset:56px 0 0;background:#0006;pointer-events:none}\n.kazu-music-feed{margin-left:0;padding:0 12px 24px}\n.kazu-music-chips{gap:8px;padding:10px 0 12px}\n.kazu-music-grid{gap:24px 12px}\n.kazu-music-results .kazu-music-card{grid-template-columns:minmax(110px,43%) minmax(0,1fr);gap:10px}\n.kazu-music-results .kazu-music-card-title{font-size:14px;line-height:20px}\n.kazu-music-watch{padding:12px 0}\n.kazu-music-watch-player{border-radius:8px}\n.kazu-music-card-title{font-size:14px;line-height:19px}\n.kazu-music-byline,.kazu-music-stats{font-size:12px}\n.kazu-music-avatar{width:30px;height:30px}\n.kazu-music-detail{gap:8px;padding-top:8px}\n}\n@media(max-width:480px){.kazu-music-grid{grid-template-columns:minmax(0,1fr);gap:24px}.kazu-music-thumb{border-radius:8px}.kazu-music-upnext .kazu-music-card{grid-template-columns:44% minmax(0,1fr)}}\n\n/* Music-only responsive layout: use the iframe's own viewport, not the parent. */\n.kazu-music-mobile-nav{display:none}\n.kazu-music-card,.kazu-music-nav button,.kazu-music-chips button,.kazu-music-back,.kazu-music-header button{touch-action:manipulation;-webkit-tap-highlight-color:transparent}\n.kazu-music-card:focus-visible,.kazu-music-mobile-nav button:focus-visible,.kazu-music-nav button:focus-visible,.kazu-music-chips button:focus-visible{outline:2px solid var(--accent-color,#1683e7);outline-offset:2px}\n.kazu-music-view{width:100%;min-width:0}\n.kazu-music-watch-info strong,.kazu-music-card-title{overflow-wrap:anywhere}\n@media(max-width:789px){\n.kazu-music-header.header-wrapper{height:calc(56px + env(safe-area-inset-top,0px))!important;padding:env(safe-area-inset-top,0px) max(8px,env(safe-area-inset-right,0px)) 0 max(8px,env(safe-area-inset-left,0px))!important;gap:4px!important}\n#app:has(.kazu-music-shell){padding-top:calc(56px + env(safe-area-inset-top,0px))!important;padding-bottom:0!important}\n.kazu-music-header .toggle-sidebar-button{flex:0 0 44px!important;width:44px!important;height:44px!important;padding:10px!important}\n.kazu-music-header .header-brand{height:44px!important;min-width:32px!important}\n.kazu-music-header .brand-play-icon{width:28px!important;height:20px!important}\n.kazu-music-header .header-search{height:44px!important;min-width:0!important}\n.kazu-music-header .search-input{width:0!important;min-width:0!important;font-size:16px!important;padding-left:12px!important;padding-right:36px!important}\n.kazu-music-header .search-button{flex:0 0 44px!important;min-height:44px!important}\n.kazu-music-header .clear-button{right:44px!important;width:36px!important;min-height:44px!important}\n.kazu-music-header .kazu-music-header-action{min-height:44px!important;min-width:44px!important;padding:6px 8px!important;border:0!important;background:transparent!important}\n.kazu-music-header .suggestions-list{left:0!important;right:0!important;max-height:min(45vh,300px)!important;overscroll-behavior:contain}\n.kazu-music-header .suggestions-list li{min-height:44px!important;line-height:1.4;overflow-wrap:anywhere}\n.app-content.kazu-music-shell,.kazu-music-view{min-height:calc(100vh - 56px);min-height:calc(100dvh - 56px - env(safe-area-inset-top,0px))}\n.kazu-music-view{padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}\n.kazu-music-nav{top:calc(56px + env(safe-area-inset-top,0px));bottom:0;overscroll-behavior:contain}\n.kazu-music-expanded .kazu-music-nav{display:block!important;width:min(280px,85vw);max-width:100%;padding:12px;z-index:995}\n.kazu-music-expanded .kazu-music-nav button{min-height:48px}\n.kazu-music-expanded .kazu-music-overlay{display:block!important;position:fixed;inset:calc(56px + env(safe-area-inset-top,0px)) 0 0;z-index:980;pointer-events:auto;border:0;border-radius:0;padding:0;background:#0007;touch-action:manipulation}\n.kazu-music-mobile-nav{display:flex;position:fixed;z-index:900;left:0;right:0;bottom:0;align-items:stretch;justify-content:space-around;min-height:56px;padding:4px max(6px,env(safe-area-inset-right,0px)) calc(4px + env(safe-area-inset-bottom,0px)) max(6px,env(safe-area-inset-left,0px));background:var(--music-bg);border-top:1px solid var(--border-color,#ddd)}\n.kazu-music-mobile-nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;flex:1;min-width:44px;min-height:48px;padding:3px 2px;border:0;background:transparent;color:inherit;font-size:11px;line-height:1.25;cursor:pointer;touch-action:manipulation}\n.kazu-music-mobile-nav button.active{font-weight:700}\n.kazu-music-mobile-nav button.active svg{stroke-width:2.5}\n.kazu-music-mobile-nav svg{width:24px;height:24px}\nbody:has(.kazu-music-header .search-input:focus) .kazu-music-mobile-nav{display:none}\n.kazu-music-feed{margin:0!important;width:100%;padding:0 max(12px,env(safe-area-inset-right,0px)) 16px max(12px,env(safe-area-inset-left,0px))}\n.kazu-music-chips{top:calc(56px + env(safe-area-inset-top,0px));gap:8px;padding:8px 0 12px;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch}\n.kazu-music-chips button{min-height:40px;padding:9px 13px}\n.kazu-music-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 12px}\n.kazu-music-results{max-width:100%;gap:18px}\n.kazu-music-watch{display:flex;flex-direction:column;gap:20px;padding:0;max-width:100%}\n.kazu-music-watch-primary{width:100%;min-width:0}\n.kazu-music-watch-player{width:100%;min-width:0;max-width:100%;border-radius:0}\n.kazu-music-watch-player .player-surface{border-radius:0!important}\n.kazu-music-watch-player .video-container{width:100%!important;max-width:100%!important}\n.kazu-music-watch-title{font-size:18px;line-height:24px;margin:12px 0}\n.kazu-music-watch-info{gap:10px}\n.kazu-music-watch-info .kazu-music-back{min-height:44px;margin-left:auto}\n.kazu-music-upnext{gap:14px}\n.kazu-music-upnext .kazu-music-card{grid-template-columns:minmax(0,44%) minmax(0,1fr);gap:10px}\n.kazu-music-status button{min-height:44px}\n}\n@media(max-width:600px){\n.kazu-music-grid,.kazu-music-results{grid-template-columns:minmax(0,1fr);gap:24px}\n.kazu-music-grid .kazu-music-card,.kazu-music-results .kazu-music-card{display:block}\n.kazu-music-grid .kazu-music-thumb,.kazu-music-results .kazu-music-thumb{border-radius:10px}\n.kazu-music-results .kazu-music-detail{flex-direction:row;align-items:flex-start;gap:10px;padding-top:10px}\n.kazu-music-results .kazu-music-avatar{display:grid}\n.kazu-music-card-title,.kazu-music-results .kazu-music-card-title{font-size:15px;line-height:21px}\n.kazu-music-avatar{width:36px;height:36px}\n.kazu-music-detail{gap:10px;padding-top:10px}\n.kazu-music-byline,.kazu-music-stats{font-size:13px;line-height:18px}\n.kazu-music-view.is-watching .kazu-music-feed{padding-left:0;padding-right:0}\n.kazu-music-watch-title,.kazu-music-watch-info,.kazu-music-upnext{padding-left:max(12px,env(safe-area-inset-left,0px));padding-right:max(12px,env(safe-area-inset-right,0px))}\n}\n@media(max-width:360px){.kazu-music-header .header-brand{display:none!important}.kazu-music-header .kazu-music-header-action{font-size:11px!important}.kazu-music-header .search-input{padding-left:9px!important}}\n@media(max-width:950px) and (orientation:landscape) and (max-height:500px){.kazu-music-view.is-watching .kazu-music-mobile-nav{display:none}.kazu-music-view.is-watching{padding-bottom:12px}}\n\n.kazu-music-results .kazu-music-detail{flex-direction:row;align-items:flex-start;gap:10px}\n.kazu-music-avatar img{display:block!important;min-width:0;min-height:0;object-fit:cover;opacity:1!important;visibility:visible!important}\n.kazu-music-upnext .kazu-music-detail{gap:6px}\n@media(max-width:400px){.kazu-music-upnext .kazu-music-avatar{width:24px;height:24px}}\n\n.kazu-bgm-page{max-width:900px;margin:0 auto;padding:24px 0 40px;min-width:0}\n.kazu-bgm-heading{display:flex;gap:18px;align-items:center;margin-bottom:20px}\n.kazu-bgm-heading img{width:96px;height:96px;border-radius:14px;object-fit:cover;background:var(--music-chip);flex:none}\n.kazu-bgm-heading h1{font-size:26px;margin:0 0 6px}\n.kazu-bgm-heading p{font-size:14px;color:var(--music-muted);margin:0}\n.kazu-bgm-player{position:sticky;top:calc(56px + env(safe-area-inset-top,0px));z-index:60;background:var(--music-bg);padding:14px;border:1px solid var(--border-color,#ddd);border-radius:14px;margin-bottom:16px}\n.kazu-bgm-now{display:grid;gap:3px;margin-bottom:10px;min-width:0}\n.kazu-bgm-now small{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--music-muted)}\n.kazu-bgm-player audio{display:block;width:100%;height:54px}\n.kazu-bgm-controls{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}\n.kazu-bgm-controls button{min-height:44px;border:0;border-radius:24px;padding:8px 14px;color:inherit;background:var(--music-chip);font-size:13px;cursor:pointer;touch-action:manipulation}\n.kazu-bgm-controls button:disabled{opacity:.4;cursor:default}\n.kazu-bgm-controls button.kazu-bgm-active{background:var(--text-primary,#0f0f0f);color:var(--music-bg)}\n.kazu-bgm-error{font-size:13px;color:#c63838;margin:8px 0 0}\n.kazu-bgm-filter{width:100%;height:44px;border:1px solid var(--border-color,#ddd);border-radius:24px;background:var(--music-bg);color:inherit;padding:0 16px;font-size:16px;margin-bottom:12px}\n.kazu-bgm-list{display:grid;gap:4px}\n.kazu-bgm-row{display:flex;align-items:center;gap:12px;width:100%;min-width:0;padding:12px 10px;min-height:56px;border:0;border-radius:10px;background:transparent;color:inherit;text-align:left;cursor:pointer;touch-action:manipulation}\n.kazu-bgm-row.active,.kazu-bgm-row:hover{background:var(--music-chip)}\n.kazu-bgm-index{width:26px;text-align:center;color:var(--music-muted);flex:none}\n.kazu-bgm-name{min-width:0;flex:1;display:grid;gap:3px}\n.kazu-bgm-name strong{font-size:15px}\n.kazu-bgm-name small{font-size:12px;color:var(--music-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.kazu-bgm-size{font-size:12px;color:var(--music-muted);white-space:nowrap}\n@media(max-width:600px){.kazu-bgm-page{padding-top:12px}.kazu-bgm-heading img{width:70px;height:70px}.kazu-bgm-heading h1{font-size:22px}.kazu-bgm-player{padding:10px}.kazu-bgm-controls{gap:5px}.kazu-bgm-controls button{flex:1;padding:6px;font-size:12px}.kazu-bgm-size{display:none}.kazu-bgm-row{gap:8px}}\n\n.kazu-music-release{display:block;padding:12px 0;color:var(--music-muted);font-size:11px;text-align:right}\n@media(max-width:789px){.kazu-music-mobile-nav{display:flex!important}.kazu-music-mobile-nav button{flex:1 1 25%;min-width:0}body:has(.kazu-music-header .search-input:focus) .kazu-music-mobile-nav{display:none!important}}\n";

// Snapshot of the public GitHub folder explicitly selected for KazuMusic.
// No LINK BASE authentication, publication settings, or audio files are modified.
const KAZU_BGM_ARTWORK="https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/now-playing-square.jpg";
const KAZU_BGM_TRACKS=[{"path":"audio/bgm/redpandacompress_ScreenRecording_08-24-2026 16-53-59_1.mp3","filename":"redpandacompress_ScreenRecording_08-24-2026 16-53-59_1.mp3","size":3555559,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_08-24-2026%2016-53-59_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-25-2026 20-07-23_1.mp3","filename":"redpandacompress_ScreenRecording_11-25-2026 20-07-23_1.mp3","size":20069127,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-25-2026%2020-07-23_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-25-2026 20-49-49_1.mp3","filename":"redpandacompress_ScreenRecording_11-25-2026 20-49-49_1.mp3","size":5322851,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-25-2026%2020-49-49_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-28-2026 22-13-06_1.mp3","filename":"redpandacompress_ScreenRecording_11-28-2026 22-13-06_1.mp3","size":4917897,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-28-2026%2022-13-06_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-28-2026 22-28-04_1.mp3","filename":"redpandacompress_ScreenRecording_11-28-2026 22-28-04_1.mp3","size":6895262,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-28-2026%2022-28-04_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-28-2026 22-51-34_1.mp3","filename":"redpandacompress_ScreenRecording_11-28-2026 22-51-34_1.mp3","size":5072075,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-28-2026%2022-51-34_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-28-2026 23-08-00_1.mp3","filename":"redpandacompress_ScreenRecording_11-28-2026 23-08-00_1.mp3","size":6857646,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-28-2026%2023-08-00_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-29-2026 09-59-42_1.mp3","filename":"redpandacompress_ScreenRecording_11-29-2026 09-59-42_1.mp3","size":4848307,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-29-2026%2009-59-42_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-29-2026 10-09-20_1.mp3","filename":"redpandacompress_ScreenRecording_11-29-2026 10-09-20_1.mp3","size":7176131,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-29-2026%2010-09-20_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-29-2026 10-47-33_1.mp3","filename":"redpandacompress_ScreenRecording_11-29-2026 10-47-33_1.mp3","size":7778619,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-29-2026%2010-47-33_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-29-2026 11-07-44_1.mp3","filename":"redpandacompress_ScreenRecording_11-29-2026 11-07-44_1.mp3","size":6521607,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-29-2026%2011-07-44_1.mp3"},{"path":"audio/bgm/redpandacompress_ScreenRecording_11-29-2026 13-40-27_1.mp3","filename":"redpandacompress_ScreenRecording_11-29-2026 13-40-27_1.mp3","size":5935419,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/redpandacompress_ScreenRecording_11-29-2026%2013-40-27_1.mp3"},{"path":"audio/bgm/upload-24b7a9959a9cbbe1f5b0b30f76ab3122fd68460003e79beb2809228eec8a56b7.mp3","filename":"upload-24b7a9959a9cbbe1f5b0b30f76ab3122fd68460003e79beb2809228eec8a56b7.mp3","size":3251348,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-24b7a9959a9cbbe1f5b0b30f76ab3122fd68460003e79beb2809228eec8a56b7.mp3"},{"path":"audio/bgm/upload-2ae54dd5ca48654020385938f85d9df3a47dc73f45e7c26521456b2d9fec72ed.mp3","filename":"upload-2ae54dd5ca48654020385938f85d9df3a47dc73f45e7c26521456b2d9fec72ed.mp3","size":4490806,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-2ae54dd5ca48654020385938f85d9df3a47dc73f45e7c26521456b2d9fec72ed.mp3"},{"path":"audio/bgm/upload-5d4ca649da449dfe7e222c7f8c1e709ad71499a6a180e18499b2fa972fea7f14.mp3","filename":"upload-5d4ca649da449dfe7e222c7f8c1e709ad71499a6a180e18499b2fa972fea7f14.mp3","size":4571054,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-5d4ca649da449dfe7e222c7f8c1e709ad71499a6a180e18499b2fa972fea7f14.mp3"},{"path":"audio/bgm/upload-876e1de0a63625768947e0dcfb0af7be26616ab23ea774d660d95a98195edb57.mp3","filename":"upload-876e1de0a63625768947e0dcfb0af7be26616ab23ea774d660d95a98195edb57.mp3","size":5634969,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-876e1de0a63625768947e0dcfb0af7be26616ab23ea774d660d95a98195edb57.mp3"},{"path":"audio/bgm/upload-c5c4784991fbf9746c68a63ee287c7c6c11593a7aaf826169a5961baf04c2a49.mp3","filename":"upload-c5c4784991fbf9746c68a63ee287c7c6c11593a7aaf826169a5961baf04c2a49.mp3","size":3649454,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-c5c4784991fbf9746c68a63ee287c7c6c11593a7aaf826169a5961baf04c2a49.mp3"},{"path":"audio/bgm/upload-cdc43f7f400578295374dcc37d119f9c9bea9fb5153a0fb4d9c821e225e31f92.mp3","filename":"upload-cdc43f7f400578295374dcc37d119f9c9bea9fb5153a0fb4d9c821e225e31f92.mp3","size":3587387,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-cdc43f7f400578295374dcc37d119f9c9bea9fb5153a0fb4d9c821e225e31f92.mp3"},{"path":"audio/bgm/upload-dca0cf841e814fe3539796550c8fd58fc6ea8747f807a0cd832416b02d9924f5.mp3","filename":"upload-dca0cf841e814fe3539796550c8fd58fc6ea8747f807a0cd832416b02d9924f5.mp3","size":4494568,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-dca0cf841e814fe3539796550c8fd58fc6ea8747f807a0cd832416b02d9924f5.mp3"},{"path":"audio/bgm/upload-f9768652ea24dcea70c2115f38ba51f00dee7c70cc6f9f23e843da414f22049d.mp3","filename":"upload-f9768652ea24dcea70c2115f38ba51f00dee7c70cc6f9f23e843da414f22049d.mp3","size":4014960,"url":"https://raw.githubusercontent.com/morigu812-svg/My-Links/main/audio/bgm/upload-f9768652ea24dcea70c2115f38ba51f00dee7c70cc6f9f23e843da414f22049d.mp3"}];
// Shared read-only catalog. Only GitHub repository writers can change
// canonical names. The public application never sends mutation requests.
const KAZU_BGM_NAMES_URL="https://raw.githubusercontent.com/morigu812-svg/siatube/refs/heads/main/config/linkbase-bgm-names.json";
function linkBaseBgmTracks(names=[]){
  const map=new Map();
  for(const row of Array.isArray(names)?names:[]){
    if(typeof row?.file!=="string"||typeof row?.name!=="string")continue;
    const name=row.name.trim();
    if(name&&name.length<=80)map.set(row.file,name);
  }
  return KAZU_BGM_TRACKS.map((track,index)=>({
    ...track,id:"bgm-"+(index+1),title:track.filename.replace(/\.mp3$/i,""),label:"BGM "+(index+1),displayName:map.get(track.filename)||"BGM "+(index+1)
  }));
}
async function loadLinkBaseBgmNames(fetchImpl=globalThis.fetch,signal){
  const response=await fetchImpl(KAZU_BGM_NAMES_URL+"?refresh="+Date.now(),{cache:"no-store",signal});
  if(!response.ok)throw Error("曲名一覧を取得できませんでした。");
  const names=await response.json();
  if(!Array.isArray(names))throw Error("曲名一覧の形式が不正です。");
  return names;
}
function linkBaseBgmNext(index,length,delta=1,wrap=false){
  if(!Number.isInteger(index)||!Number.isInteger(length)||length<1||!Number.isInteger(delta))return -1;
  const next=index+delta;
  return wrap?((next%length)+length)%length:next>=0&&next<length?next:-1;
}
function createLinkBaseBgmView(h){
  return {name:"LinkBaseBgm",emits:["start-playback"],data(){return {tracks:linkBaseBgmTracks(),index:-1,query:"",error:"",playing:false,repeat:false,requestId:0,namesController:null}},computed:{
    current(){return this.tracks[this.index]||null},
    filtered(){const q=this.query.normalize("NFKC").trim().toLowerCase();return this.tracks.filter(row=>!q||(row.displayName+" "+row.title+" "+row.label).normalize("NFKC").toLowerCase().includes(q))}
  },
  mounted(){
    const controller=new AbortController();this.namesController=controller;
    void loadLinkBaseBgmNames(globalThis.fetch,controller.signal).then(names=>{
      if(controller.signal.aborted)return;
      const byFile=new Map(linkBaseBgmTracks(names).map(row=>[row.filename,row.displayName]));
      // Keep track identity and audio element unchanged while names arrive.
      for(const track of this.tracks)track.displayName=byFile.get(track.filename)||track.label;
    }).catch(()=>{});
  },
  beforeUnmount(){this.namesController?.abort();this.requestId++;const audio=this.$refs.audio;if(audio){audio.pause();audio.removeAttribute("src");audio.load()}},
  methods:{
    playTrack(index){
      const track=this.tracks[index],audio=this.$refs.audio;
      if(!track||!audio)return;
      this.$emit?.("start-playback");const req=++this.requestId;this.error="";this.index=index;
      if(audio.getAttribute("src")!==track.url){audio.src=track.url;audio.load()}
      // Preserve the actual tap/click activation on mobile Safari.
      try{
        const promise=audio.play();
        if(promise&&typeof promise.catch==="function")promise.catch(error=>{
          if(req!==this.requestId)return;
          this.error=kazuUserErrorMessage(error,"bgm");
        });
      }catch(error){if(req===this.requestId)this.error=kazuUserErrorMessage(error,"bgm")}
    },
    togglePlay(){const audio=this.$refs.audio;if(!audio)return;if(!audio.paused){audio.pause();return}this.playTrack(this.index<0?0:this.index)},
    move(delta,wrap=false){const next=linkBaseBgmNext(this.index,this.tracks.length,delta,wrap);if(next>=0)this.playTrack(next)},
    ended(){if(this.repeat){this.$refs.audio.currentTime=0;this.playTrack(this.index)}else this.move(1)},
    audioError(){if(this.index>=0){this.playing=false;this.error="音源を読み込めませんでした。通信を確認して別の曲を選択するか、再生し直してください。"}},
    formatSize(bytes){return (Number(bytes)/1048576).toFixed(1)+" MB"}
  },
  render(){
    const current=this.current;
    const icon=(name,fn,disabled=false,active=false)=>h("button",{type:"button",class:{"kazu-bgm-active":active},disabled,onClick:fn,"aria-label":name},name);
    return h("section",{class:"kazu-bgm-page"},[
      h("div",{class:"kazu-bgm-heading"},[h("img",{src:KAZU_BGM_ARTWORK,alt:"",loading:"lazy",onError:event=>{event.target.style.visibility="hidden"}}),h("div",null,[h("h1",null,"LINK BASE BGM"),h("p",null,this.tracks.length+"曲・GitHubの音源")])]),
      h("section",{class:"kazu-bgm-player","aria-label":"BGMプレーヤー"},[
        h("div",{class:"kazu-bgm-now"},[h("strong",null,current?current.displayName:"曲を選択してください"),current?h("small",{title:current.title},current.displayName===current.label?current.title:current.label):null]),
        h("audio",{ref:"audio",controls:true,preload:"none","aria-label":"音楽再生",onPlay:()=>{this.playing=true;this.error=""},onPause:()=>{this.playing=false},onEnded:()=>{this.playing=false;this.ended()},onError:this.audioError}),
        h("div",{class:"kazu-bgm-controls"},[
          icon("前の曲",()=>this.move(-1),this.index<=0),
          icon(this.playing?"一時停止":"再生",this.togglePlay),
          icon("次の曲",()=>this.move(1),this.index>=this.tracks.length-1),
          icon("リピート",()=>{this.repeat=!this.repeat},false,this.repeat)
        ]),
        this.error?h("p",{class:"kazu-bgm-error",role:"alert"},this.error):null
      ]),
      h("input",{class:"kazu-bgm-filter",type:"search",placeholder:"BGMを検索",value:this.query,onInput:event=>{this.query=event.target.value},"aria-label":"BGMを検索"}),
      h("div",{class:"kazu-bgm-list"},this.filtered.map(row=>{
        const i=this.tracks.indexOf(row);
        return h("button",{type:"button",class:["kazu-bgm-row",{active:i===this.index}],key:row.id,onClick:()=>this.playTrack(i),"aria-label":row.displayName+" "+row.title},[
          h("span",{class:"kazu-bgm-index"},i===this.index&&this.playing?"♫":String(i+1)),
          h("span",{class:"kazu-bgm-name"},[h("strong",null,row.displayName),h("small",null,row.displayName===row.label?row.title:row.label)]),
          h("small",{class:"kazu-bgm-size"},this.formatSize(row.size)),h("span",{"aria-hidden":"true"},"▶")
        ]);
      })),
      this.filtered.length?null:h("p",{class:"kazu-music-status"},"一致するBGMがありません。")
    ]);
  }};
}

const musicSections=[["","すべて"],["人気","人気"],["J-POP","J-POP"],["K-POP","K-POP"],["洋楽","洋楽"],["ロック","ロック"],["アニメ","アニメ"]];

const AI_PLAYLIST_KEY="kazu-music-ai-playlist-v1";
const AI_PLAYLIST_LIMIT=20;
const AI_MINIMUM_VIEWS=1000000;
const isPopularAiTrack=row=>musicViewCount(row)>=AI_MINIMUM_VIEWS;
const KAZU_MUSIC_SETTINGS_CSS="/* Readable KazuMusic settings, shared by both themes; no positioning changes. */\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-header{flex:0 0 auto;padding:16px 20px;gap:12px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-heading{min-width:0;display:grid;gap:3px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-heading h2{font-size:22px;font-weight:700;line-height:1.3}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-heading small{font-size:12px;line-height:1.5;color:var(--text-secondary)}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-header .close-button{flex:0 0 44px;width:44px;height:44px;min-height:44px;border:1px solid var(--border-color);border-radius:50%;background:var(--bg-secondary);font-size:19px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-content{min-height:0;gap:12px;padding:16px;overscroll-behavior:contain;scrollbar-width:thin}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section{box-sizing:border-box;flex:0 0 auto;min-width:0;display:flex;flex-direction:column;gap:10px;padding:14px;border:1px solid var(--border-color);border-radius:14px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section h3{font-size:16px;line-height:1.4;font-weight:700;margin:0 0 2px;letter-spacing:0}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section small{display:block;font-size:12px;line-height:1.6;color:var(--text-secondary);overflow-wrap:anywhere;margin:0}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section .setting-error{color:var(--danger)}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section label{font-size:14px;line-height:1.5;margin:0;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section label:has(>input[type=\"radio\"]),html[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section label:has(>input[type=\"checkbox\"]){display:flex;align-items:center;gap:10px;min-height:44px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section :is(input[type=\"radio\"],input[type=\"checkbox\"]){width:20px;height:20px;min-width:20px;flex:0 0 20px;margin:0;accent-color:var(--accent-color)}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section>label:has(>input[name=\"kazu-default-playback\"]),html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row,html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-design-choices>label{box-sizing:border-box;min-height:48px;padding:6px 11px;border:1px solid var(--border-color);border-radius:10px;background:var(--bg-primary);transition:none}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper :is(.settings-section>label,.kazu-settings-mode-row,.kazu-design-choices>label):has(input[type=\"radio\"]:checked){border-color:var(--accent-color);box-shadow:inset 0 0 0 1px var(--accent-color);font-weight:600}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row{display:grid!important;grid-template-columns:minmax(0,1fr) minmax(0,46%);align-items:center;gap:8px!important;margin:0!important}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row label{min-height:40px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row select{box-sizing:border-box;width:100%!important;min-width:0!important;max-width:100%!important;min-height:42px;padding:6px 8px;border:1px solid var(--border-color);border-radius:8px;background:var(--bg-secondary);color:var(--text-primary);font-size:14px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-design-choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-design-choices>label{display:flex;align-items:center;gap:8px;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .autoplay-setting-group{gap:6px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section .proxy-url-input{min-height:44px;padding:9px 10px;border-radius:8px;font-size:16px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section :is(.proxy-default-button,.proxy-jsonp-toggle,.proxy-check-retry){min-height:44px;align-self:flex-start;padding:8px 12px;border-radius:8px;font-size:13px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .proxy-check-status{width:100%;max-width:100%;margin:0;flex-wrap:wrap}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-footer{display:none}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper :is(button,input,select):focus-visible{outline:2px solid var(--accent-color);outline-offset:2px}\n@media(max-width:789px){html[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-header{padding:12px 14px}html[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-content{padding:12px;gap:10px}html[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section{padding:12px}html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row select{font-size:16px}}\n@media(max-width:430px){html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-design-choices{grid-template-columns:1fr}html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row{grid-template-columns:minmax(0,1fr) minmax(0,48%);padding:6px 8px}}\n@media(max-width:350px){html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row{grid-template-columns:1fr}html[data-kazu-edition=\"music\"] #app .settings-wrapper .kazu-settings-mode-row select{margin-bottom:4px}}\n";
const KAZU_MUSIC_NARROW_CSS="\n/* Narrow phones and resizable LINK BASE iframe: reserve text space before controls. */\n@media(max-width:789px){\nhtml[data-kazu-edition=\"music\"] body #app:has(.kazu-music-shell){padding-top:var(--kazu-mobile-header)!important;padding-bottom:0!important;}\nhtml[data-kazu-edition=\"music\"] body #app .kazu-music-header.header-wrapper{box-sizing:border-box;max-width:100%;background:var(--bg-primary,#fff)!important;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info{display:grid;grid-template-columns:36px minmax(0,1fr) auto;grid-template-areas:\"avatar channel back\" \"avatar stats back\";align-items:center;gap:4px 8px;min-width:0;max-width:100%;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info>.kazu-music-avatar{grid-area:avatar;width:36px;height:36px;align-self:center;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info>strong{grid-area:channel;display:block;min-width:0;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;overflow-wrap:normal;word-break:normal;line-height:1.4;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info>.kazu-music-stats{grid-area:stats;min-width:0;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info>.kazu-music-back{grid-area:back;min-width:0;max-width:100%;margin:0;white-space:nowrap;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-primary>.kazu-ai-actions{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);align-items:center;gap:6px;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-primary>.kazu-ai-actions>span{min-width:0;white-space:nowrap;font-size:12px;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-primary>.kazu-ai-actions>button{min-width:0;margin:0;padding:6px 4px;white-space:nowrap;font-size:12px;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-mobile-nav{background:var(--bg-primary,#fff)!important;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-mini-controls strong{min-width:0;word-break:normal;overflow-wrap:anywhere;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-mini-controls button{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\n}\n@media(max-width:600px){\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header.header-wrapper{grid-template-columns:auto minmax(0,1fr) auto;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .header-brand{max-width:100%;min-width:0!important;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .brand-main{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}\n}\n@media(max-width:480px){\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info{grid-template-columns:36px minmax(0,1fr);grid-template-areas:\"avatar channel\" \"avatar stats\" \"back back\";gap:4px 8px;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info>.kazu-music-back{justify-self:stretch;width:100%;margin-top:6px;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-card{grid-template-columns:minmax(0,36%) minmax(0,1fr);gap:8px;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-detail{display:grid;grid-template-columns:20px minmax(0,1fr);gap:3px 5px;min-width:0;align-items:center;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-meta{display:contents;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-card-title{grid-column:1 / -1;grid-row:1;min-width:0;word-break:normal;overflow-wrap:anywhere;line-height:1.4;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-avatar{grid-column:1;grid-row:2;width:20px;height:20px;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-byline{grid-column:2;grid-row:2;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-stats{grid-column:2;grid-row:3;min-width:0;}\n}\n@media(max-width:350px){\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header.header-wrapper{padding-inline:max(6px,env(safe-area-inset-left,0px)) max(6px,env(safe-area-inset-right,0px))!important;column-gap:4px!important;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .kazu-music-header-action{min-width:48px!important;padding-inline:6px!important;font-size:12px!important;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .brand-name{font-size:14px!important;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-queue-heading{display:grid;grid-template-columns:minmax(0,1fr);}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-queue-heading .kazu-ai-actions>button{width:100%;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-heading{gap:10px;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-heading>div{min-width:0;overflow-wrap:anywhere;}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-mini-controls{grid-template-columns:minmax(0,1fr);}\n}\n@media(max-width:260px){\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-card{grid-template-columns:minmax(0,1fr);}\n}\n";
const KAZU_MUSIC_PHONE_CSS="/* Smartphone-first KazuMusic layout; desktop and ordinary KazuTube remain unchanged. */\n@media (max-width:789px){\nhtml[data-kazu-edition=\"music\"]{--kazu-mobile-header:calc(56px + env(safe-area-inset-top,0px));--kazu-mobile-nav:calc(64px + env(safe-area-inset-bottom,0px));--kazu-phone-gutter:12px}\nhtml[data-kazu-edition=\"music\"] #app:has(.kazu-music-shell){padding-top:var(--kazu-mobile-header)!important;padding-bottom:0!important;max-width:100%;overflow-x:clip}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-shell{min-height:calc(100dvh - var(--kazu-mobile-header));width:100%;min-width:0;max-width:100%}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-view{min-height:calc(100dvh - var(--kazu-mobile-header));padding-bottom:var(--kazu-mobile-nav);width:100%;min-width:0;max-width:100%}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-feed:not(.kazu-music-docked){padding-left:max(var(--kazu-phone-gutter),env(safe-area-inset-left,0px));padding-right:max(var(--kazu-phone-gutter),env(safe-area-inset-right,0px));width:100%;min-width:0;max-width:100%}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .header-search{min-width:0;max-width:100%;left:auto!important;right:auto!important;transform:none!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .search-input{flex:1 1 0!important;width:0!important;min-width:0!important;height:44px!important;font-size:16px!important;padding-right:44px!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .search-button{flex:0 0 48px!important;min-width:48px!important;min-height:44px!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .clear-button{right:48px!important;width:44px!important;height:44px!important;min-height:44px!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .suggestions-list{top:100%;max-height:min(44dvh,320px)!important;border-radius:0 0 12px 12px;overflow-y:auto;overscroll-behavior:contain;z-index:1050}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .suggestions-list li{display:flex;align-items:center;padding:10px 12px;font-size:15px;min-height:44px!important;white-space:normal}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-nav{top:var(--kazu-mobile-header);bottom:0;padding-bottom:env(safe-area-inset-bottom,0px)}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-expanded .kazu-music-overlay{inset:var(--kazu-mobile-header) 0 0;pointer-events:auto}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-mobile-nav{display:flex!important;position:fixed;inset:auto 0 0;box-sizing:border-box;min-height:var(--kazu-mobile-nav);height:var(--kazu-mobile-nav);gap:0;padding:4px max(4px,env(safe-area-inset-right,0px)) calc(4px + env(safe-area-inset-bottom,0px)) max(4px,env(safe-area-inset-left,0px));border-top:1px solid var(--border-color);z-index:900;background:var(--music-bg)}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-mobile-nav button{flex:1 1 0!important;min-width:0!important;min-height:48px;gap:4px;padding:4px 1px;font-size:11px!important;line-height:1.2;white-space:nowrap;color:var(--text-primary);border-radius:10px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-mobile-nav button.active{background:var(--music-chip);font-weight:700}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-mobile-nav button svg{width:23px;height:23px;flex:none}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-chips{top:var(--kazu-mobile-header);gap:8px;padding:10px 0;background:var(--music-bg);max-width:100%;overscroll-behavior-x:contain}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-chips button{min-height:44px;padding:8px 13px;font-size:14px;border-radius:10px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-mobile-page-title{display:block;font-size:20px;line-height:1.35;overflow-wrap:anywhere;margin:12px 0 4px;font-weight:700}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-grid{gap:22px 12px;padding:8px 0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-grid .kazu-music-card{width:100%;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-thumb{width:100%;min-width:0;aspect-ratio:16/9;border-radius:12px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-grid .kazu-music-detail{gap:10px;padding:10px 0 0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-card-title{font-size:15px;line-height:1.4;font-weight:600;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-meta{min-width:0;flex:1;overflow:hidden}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-byline,html[data-kazu-edition=\"music\"] #app .kazu-music-stats{font-size:13px;line-height:1.4}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext){display:grid;grid-template-columns:minmax(0,1fr);gap:12px;max-width:100%;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-card{display:grid;grid-template-columns:minmax(0,39%) minmax(0,1fr);gap:11px;align-items:start;min-width:0;width:100%}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-thumb{border-radius:9px}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-detail{display:flex;align-items:flex-start;gap:7px;padding:1px 0;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-avatar{width:24px;height:24px;flex:0 0 24px}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-card-title{font-size:14px;line-height:1.4;-webkit-line-clamp:3;margin-bottom:4px}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) :is(.kazu-music-byline,.kazu-music-stats){font-size:12px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-results .kazu-music-skeleton{display:grid;grid-template-columns:minmax(0,39%) minmax(0,1fr);grid-template-rows:1fr 1fr;gap:0 11px;align-items:center}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-results .kazu-music-skeleton .kazu-music-thumb{grid-column:1;grid-row:1 / 3}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-results .kazu-music-skeleton .kazu-music-line{grid-column:2;margin-top:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-status{padding:24px 12px;font-size:14px;line-height:1.6;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-status button,html[data-kazu-edition=\"music\"] #app .kazu-music-back{min-height:44px;white-space:normal}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-playlist{padding:14px!important;gap:12px;margin:12px 0 18px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-playlist h1{font-size:20px;line-height:1.4}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-playlist p{font-size:14px;line-height:1.6;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-playlist textarea{font-size:16px;line-height:1.55;min-height:124px;max-width:100%;width:100%}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-actions{gap:8px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-actions button{min-height:44px;max-width:100%;white-space:normal;line-height:1.3}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-queue-heading{flex-wrap:wrap;gap:10px;margin-bottom:12px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-ai-queue-heading h2{font-size:18px;line-height:1.4}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch{display:flex;flex-direction:column;gap:18px;padding:0 0 12px;width:100%;max-width:100%;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-primary{width:100%;min-width:0;max-width:100%}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-player{width:100%;min-width:0;max-width:100%;overflow:hidden;border-radius:10px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-player :is(.video-wrapper,.player-surface,.video-container){width:100%!important;min-width:0;max-width:100%!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-player [role=\"alert\"]{max-width:100%;max-height:100%;overflow:auto;overflow-wrap:anywhere;font-size:13px;line-height:1.45}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-player [role=\"alert\"] button{min-height:40px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-title{font-size:18px;line-height:1.45;margin:12px 0 8px;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info{gap:8px;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info strong{flex:1;min-width:0;overflow-wrap:anywhere;font-size:14px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-watch-info .kazu-music-back{margin-left:auto}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-upnext h2{font-size:18px;margin:8px 0 4px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked{position:fixed!important;left:max(8px,env(safe-area-inset-left,0px));right:max(8px,env(safe-area-inset-right,0px));bottom:calc(var(--kazu-mobile-nav) + 8px);width:auto!important;max-width:480px;margin:0 auto!important;padding:8px!important;z-index:980;border-radius:14px;box-shadow:0 3px 14px #0003}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-watch{display:block!important;padding:0!important;margin:0!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-watch-primary{display:grid;grid-template-columns:minmax(0,42%) minmax(0,1fr);grid-template-areas:'video controls' 'queue queue';gap:6px 10px;align-items:center}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-watch-primary:not(:has(>.kazu-ai-actions)){grid-template-areas:'video controls'}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-watch-player{grid-area:video;max-height:none;overflow:hidden;border-radius:8px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-mini-controls{grid-area:controls;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;padding:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-mini-controls strong{grid-column:1 / -1;font-size:13px;line-height:1.35;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;white-space:normal}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-mini-controls button{min-height:44px;padding:6px 4px;font-size:12px;border-radius:8px;line-height:1.2}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-ai-actions{grid-area:queue;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0!important;align-items:center;font-size:12px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-ai-actions button{padding:6px 4px;font-size:12px;border-radius:8px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-view.has-docked-player .kazu-music-feed:not(.kazu-music-docked){padding-bottom:190px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-page{width:100%;min-width:0;padding:16px 0 20px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-heading{gap:12px;margin:0 0 14px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-heading img{width:64px;height:64px;flex:0 0 64px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-heading h1{font-size:20px;line-height:1.35;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-heading p{font-size:13px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-player{top:var(--kazu-mobile-header);padding:12px;border-radius:12px;min-width:0;max-width:100%;margin-bottom:12px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-now strong{font-size:15px;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-player audio{width:100%;max-width:100%;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-controls{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-controls button{min-height:44px;min-width:0;padding:7px 4px;border-radius:10px;font-size:12px;white-space:normal}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-filter{min-height:44px;font-size:16px;max-width:100%;min-width:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-row{min-height:60px;padding:10px 6px;gap:10px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-name strong{font-size:14px;line-height:1.45;overflow-wrap:anywhere}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-name small{font-size:12px;line-height:1.4}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-error{overflow-wrap:anywhere;font-size:13px;line-height:1.5}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-content{overscroll-behavior:contain;min-height:0}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-section select{font-size:16px;min-width:0;max-width:100%}\nhtml[data-kazu-edition=\"music\"] body:has(.kazu-music-header .search-input:focus) #app .kazu-music-mobile-nav{display:none!important}\nhtml[data-kazu-edition=\"music\"] body:has(.kazu-music-header .search-input:focus) #app .kazu-music-docked{opacity:0;pointer-events:none}\n}\n@media (max-width:600px){\nhtml[data-kazu-edition=\"music\"]{--kazu-mobile-header:calc(108px + env(safe-area-inset-top,0px))}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header.header-wrapper{display:grid!important;grid-template-columns:44px minmax(0,1fr) auto;grid-template-rows:44px 44px;align-content:center;gap:4px 6px!important;box-sizing:border-box;height:var(--kazu-mobile-header)!important;padding:calc(6px + env(safe-area-inset-top,0px)) max(10px,env(safe-area-inset-right,0px)) 6px max(10px,env(safe-area-inset-left,0px))!important;border-bottom:1px solid var(--border-color)!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .toggle-sidebar-button{grid-column:1;grid-row:1;width:44px!important;height:44px!important;margin:0!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .header-brand{grid-column:2;grid-row:1;display:flex!important;justify-self:start;justify-content:flex-start;align-items:center;min-width:0!important;width:auto!important;height:44px!important;padding:0!important;gap:7px!important;max-width:100%;overflow:hidden}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .brand-name{display:block!important;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:18px!important;line-height:1.2}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .brand-play-icon{width:28px!important;height:20px!important;flex:none}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .kazu-music-header-action{grid-column:3;grid-row:1;justify-self:end;width:auto;min-width:64px!important;min-height:44px!important;font-size:14px!important;white-space:nowrap;border-radius:10px!important;padding:6px 10px!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .header-search{grid-column:1 / -1;grid-row:2;width:100%!important;max-width:none!important;height:44px!important;margin:0!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-grid{grid-template-columns:minmax(0,1fr);gap:22px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-grid .kazu-music-card-title{font-size:16px;line-height:1.4}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-grid .kazu-music-avatar{width:36px;height:36px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-view.is-watching .kazu-music-feed:not(.kazu-music-docked){padding-left:0!important;padding-right:0!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-view.is-watching .kazu-music-watch-player{border-radius:0}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-view.is-watching :is(.kazu-music-watch-title,.kazu-music-watch-info,.kazu-music-upnext,.kazu-music-watch-primary>.kazu-ai-actions){padding-left:max(12px,env(safe-area-inset-left,0px));padding-right:max(12px,env(safe-area-inset-right,0px))}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal{box-sizing:border-box!important;inset:max(8px,env(safe-area-inset-top,0px)) max(8px,env(safe-area-inset-right,0px)) max(8px,env(safe-area-inset-bottom,0px)) max(8px,env(safe-area-inset-left,0px))!important;width:auto!important;max-width:none!important;height:auto!important;max-height:none!important;margin:0!important;padding:0!important;border-radius:16px!important;overflow:hidden}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-header{padding:12px 14px}\nhtml[data-kazu-edition=\"music\"] #app .settings-wrapper .settings-modal-content{padding:12px;gap:12px}\n}\n@media(max-width:350px){\nhtml[data-kazu-edition=\"music\"]{--kazu-phone-gutter:9px}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-header .brand-name{font-size:16px!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-mobile-nav button{font-size:10px!important}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-docked .kazu-music-watch-primary{grid-template-columns:minmax(0,38%) minmax(0,1fr)}\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-controls{grid-template-columns:repeat(2,minmax(0,1fr))}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-detail{gap:5px}\nhtml[data-kazu-edition=\"music\"] #app :is(.kazu-music-results,.kazu-music-upnext) .kazu-music-avatar{width:20px;height:20px;flex-basis:20px}\n}\n@media(max-width:789px) and (orientation:landscape) and (max-height:450px){\nhtml[data-kazu-edition=\"music\"] #app .kazu-bgm-player{position:relative;top:auto}\nhtml[data-kazu-edition=\"music\"] #app .kazu-music-view.is-watching{padding-bottom:var(--kazu-mobile-nav)!important}\n}\n@media(min-width:790px){html[data-kazu-edition=\"music\"] #app .kazu-mobile-page-title{display:none}}\n";
const KAZU_MUSIC_PERSISTENT_CSS=".kazu-music-docked{position:fixed!important;bottom:12px;right:12px;width:min(340px,calc(100vw - 24px));margin:0!important;padding:8px!important;background:var(--music-bg);border:1px solid var(--border-color,#ddd);border-radius:12px;box-shadow:0 3px 18px #0003;z-index:980}\n.kazu-music-docked .kazu-music-watch{display:block!important;margin:0!important;padding:0!important}\n.kazu-music-docked .kazu-music-watch-player{max-height:190px;overflow:auto}\n.kazu-music-mini-controls{display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding-top:6px}\n.kazu-music-mini-controls strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 100%;font-size:13px}\n.kazu-music-view.has-docked-player .kazu-music-feed:not(.kazu-music-docked){padding-bottom:300px}\n.kazu-bgm-offscreen{display:none!important}\n@media(max-width:789px){.kazu-music-docked{bottom:calc(68px + env(safe-area-inset-bottom,0px));width:min(260px,calc(100vw - 20px));right:10px}.kazu-music-docked .kazu-music-watch-player{max-height:140px}.kazu-music-view.has-docked-player .kazu-music-feed:not(.kazu-music-docked){padding-bottom:260px}}";
const AI_PREFERENCE_LIMIT=8;
const KAZU_AI_PLAYLIST_CSS="html[data-kazu-edition='music'] .kazu-ai-playlist{display:grid;gap:12px;margin:14px 0 20px;padding:16px;border:1px solid var(--border-color);border-radius:16px;background:var(--bg-secondary);min-width:0} .kazu-ai-playlist h1{font-size:22px;margin:0} .kazu-ai-playlist p{margin:0;line-height:1.5;color:var(--text-secondary)} .kazu-ai-playlist textarea{box-sizing:border-box;width:100%;min-height:112px;resize:vertical;border:1px solid var(--border-color);border-radius:12px;background:var(--bg-primary);color:var(--text-primary);font:inherit;font-size:16px;padding:12px} .kazu-ai-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center} .kazu-ai-actions button{appearance:none;border:1px solid var(--border-color);border-radius:22px;background:var(--bg-primary);color:var(--text-primary);padding:10px 16px;min-height:44px;font:inherit;font-weight:600;cursor:pointer} .kazu-ai-actions .kazu-ai-primary{background:var(--text-primary);color:var(--bg-primary)} .kazu-ai-actions button:disabled{opacity:.45;cursor:default} .kazu-ai-playlist .kazu-ai-warning{color:var(--text-primary)} .kazu-ai-queue-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 12px} .kazu-ai-queue-heading h2{margin:0;font-size:18px} @media(max-width:789px){html[data-kazu-edition='music'] .kazu-music-mobile-nav button{flex:1 1 0;min-width:0;font-size:10px} .kazu-ai-playlist{padding:12px!important} .kazu-ai-actions button{flex:1 1 auto;padding:9px 12px}}";

function preferenceKey(value){return String(value||"").normalize("NFKC").toLowerCase().replace(/[\s\p{P}\p{S}]+/gu,"");}
function parseMusicPreferences(value){
  const terms=[],seen=new Set();
  for(const item of String(value||"").split(/[\r\n,、，;；]+/)){
    const term=item.trim(),key=preferenceKey(term);
    if(!key||seen.has(key))continue;
    if(term.length>100)throw Error("1つの曲名・歌手名は100文字以内で入力してください。");
    seen.add(key);terms.push(term);
  }
  if(!terms.length)throw Error("好きな曲名や歌手名を入力してください。");
  if(terms.length>AI_PREFERENCE_LIMIT)throw Error("一度に入力できるのは8件までです。");
  return terms;
}
function preferenceScore(row,term){
  const key=preferenceKey(term),title=preferenceKey(row.title),channel=preferenceKey(row.channel);
  return (channel===key?8:channel.includes(key)?5:0)+(title.includes(key)?6:0);
}
function musicRequestDenied(error){return [401,403,429].includes(Number(error?.status))||/RATE_LIMIT|CHALLENGE_REQUIRED|DENIED|FORBIDDEN/i.test(String(error?.code||""));}
function mergePlaylistGroups(groups,limit=AI_PLAYLIST_LIMIT){
  const result=[],seen=new Set(),indices=groups.map(()=>0);
  while(result.length<limit){
    let advanced=false;
    for(let g=0;g<groups.length&&result.length<limit;g++){
      const rows=groups[g];
      while(indices[g]<rows.length){
        const row=rows[indices[g]++];
        if(seen.has(row.id))continue;
        seen.add(row.id);result.push(row);advanced=true;break;
      }
    }
    if(!advanced)break;
  }
  return result;
}
// Recommendation-based playlist generator. Only real, eligible music videos
// returned by the existing authorized API are used; no invented video IDs.
async function generateMusicPlaylist(input,{search,fetchVideo,signal,onProgress=()=>{},limit=AI_PLAYLIST_LIMIT}={}){
  const terms=parseMusicPreferences(input),groups=[],seedIds=new Set();
  if(typeof search!=="function")throw Error("検索機能を利用できません。");
  let warning="",stopped=false,lastFailure=null;
  const check=()=>{if(signal?.aborted)throw new DOMException("Aborted","AbortError");};
  const options={signal,retries:1,timeout:15000,onRequestState:phase=>{if(phase==="cooldown"||phase==="retrying")onProgress("通信の回復を待っています。回復後に自動で再開します。");else if(phase==="fetching")onProgress("曲の情報を取得しています…");}};
  const notice=error=>{
    warning=kazuUserErrorMessage(error,"ai");lastFailure=error;
    stopped=musicRequestDenied(error);
  };
  for(let i=0;i<terms.length&&!stopped;i++){
    check();onProgress("好みを分析中 ("+(i+1)+"/"+terms.length+")");
    try{
      const data=await search({query:terms[i]+" official music video",token:null},options);
      check();
      const rows=musicVideoRows(data).filter(isPopularAiTrack).sort((a,b)=>b.viewCount-a.viewCount||preferenceScore(b,terms[i])-preferenceScore(a,terms[i]));
      if(rows.length){groups.push(rows);seedIds.add(rows[0].id);}
    }catch(error){check();notice(error);}
  }
  // At most two related-video calls, sequentially. The API may retry temporary
  // limits within its bounded budget; stop on terminal refusals and keep partial results.
  const related=[];
  if(typeof fetchVideo==="function"&&!stopped){
    let count=0;
    for(const id of [...seedIds].slice(0,2)){
      check();onProgress("関連する曲を選んでいます ("+(++count)+"/"+Math.min(seedIds.size,2)+")");
      try{
        const data=await fetchVideo(id,options);
        check();
        const candidates=data?.["Related-videos"]?.relatedVideos||data?.relatedVideos||[];
        related.push(...musicVideoRows(candidates).filter(isPopularAiTrack));
      }catch(error){check();notice(error);if(stopped)break;}
    }
  }
  const direct=mergePlaylistGroups(groups,limit);
  if(!direct.length){if(lastFailure)throw lastFailure;return {rows:[],warning:""};}
  const rows=[],seen=new Set(direct.map(row=>row.id)),relatedOnly=[];
  for(const row of related.sort((a,b)=>b.viewCount-a.viewCount)){if(seen.has(row.id))continue;seen.add(row.id);relatedOnly.push(row);}
  // Keep at least three matching tracks before introducing related discovery.
  const maximum=Math.max(1,Math.min(AI_PLAYLIST_LIMIT,Number(limit)||AI_PLAYLIST_LIMIT));
  let d=0,r=0;
  while(rows.length<maximum&&(d<direct.length||r<relatedOnly.length)){
    if(d<direct.length&&(rows.length%4!==3||r>=relatedOnly.length))rows.push(direct[d++]);
    else if(r<relatedOnly.length)rows.push(relatedOnly[r++]);
    else if(d<direct.length)rows.push(direct[d++]);
  }
  return {rows,warning};
}
function aiPublicImage(value){return /^https:\/\/(?:i[1-4]?\.ytimg\.com|img\.youtube\.com|yt3\.ggpht\.com|yt3\.googleusercontent\.com|lh3\.googleusercontent\.com)\//i.test(value||"")&&!/[?&](?:guard_sid|token|signature|sig)=/i.test(value)?value:"";}
function loadAiPlaylist(storage){
  try{
    const data=JSON.parse((storage??globalThis.localStorage).getItem(AI_PLAYLIST_KEY)||"null");
    if(!data||!Array.isArray(data.rows))return {prompt:"",rows:[]};
    const seen=new Set(),rows=[];
    for(const row of data.rows.slice(0,AI_PLAYLIST_LIMIT)){
      if(!row||!/^[A-Za-z0-9_-]{11}$/.test(row.id)||seen.has(row.id)||typeof row.title!=="string"||!isPopularAiTrack(row))continue;
      seen.add(row.id);
      const clean={id:row.id,title:row.title,channel:String(row.channel||""),channelId:String(row.channelId||""),duration:String(row.duration||""),stats:String(row.stats||""),viewCount:musicViewCount(row),thumbnail:aiPublicImage(row.thumbnail),avatar:aiPublicImage(row.avatar)};
      const thumbnailSources=musicThumbnailSources(clean,clean.id),avatarSources=musicAvatarSources(clean);
      rows.push({...clean,thumbnailSources,avatarSources,thumbnail:thumbnailSources[0]||"",avatar:avatarSources[0]||""});
    }
    return {prompt:typeof data.prompt==="string"?data.prompt.slice(0,1000):"",rows};
  }catch{return {prompt:"",rows:[]};}
}
function saveAiPlaylist(prompt,rows,storage){
  try{
    const clean=rows.slice(0,AI_PLAYLIST_LIMIT).filter(isPopularAiTrack).map(({id,title,channel,channelId,duration,stats,viewCount,thumbnail,avatar})=>({id,title,channel,channelId,duration,stats,viewCount,thumbnail:aiPublicImage(thumbnail),avatar:aiPublicImage(avatar)}));
    (storage??globalThis.localStorage).setItem(AI_PLAYLIST_KEY,JSON.stringify({prompt,rows:clean}));return true;
  }catch{return false;}
}

function musicHistoryRead(){
  try{const value=JSON.parse(localStorage.getItem("kazu-music-history-v1")||"[]");return Array.isArray(value)?value.filter(row=>row&&/^[A-Za-z0-9_-]{11}$/.test(row.id||"")).slice(0,150):[]}catch{return []}
}
function musicHistoryAdd(row){
  const {thumbnailSources,avatarSources,avatarFailedSources,avatarLookupDone,...record}=row;
  // Persist only public image locations, never expiring authenticated image URLs.
  const publicUrl=value=>/^https:\/\/(?:i[1-4]?\.ytimg\.com|img\.youtube\.com|yt3\.ggpht\.com|yt3\.googleusercontent\.com|lh3\.googleusercontent\.com)\//i.test(value||"")&&!/[?&](?:guard_sid|token|signature|sig)=/i.test(value)?value:"";
  record.thumbnail=publicUrl(row.thumbnail);record.avatar=publicUrl(row.avatar);
  try{localStorage.setItem("kazu-music-history-v1",JSON.stringify([record,...musicHistoryRead().filter(item=>item.id!==row.id)].slice(0,150)))}catch{}
}
function musicNavIcon(h,name){
  const paths={sparkles:"M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z",search:"M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14m5-2 5 5",home:"M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z",popular:"M12 22c4.5 0 7-3 7-7 0-3-2-6-4-8 0 3-2 4-3 5 0-5-3-8-5-10 1 5-2 8-2 13 0 4 3 7 7 7z",music:"M9 18V5l11-2v13 M9 18a3 3 0 1 1-3-3c1 0 2 .4 3 1 M20 16a3 3 0 1 1-3-3c1 0 2 .4 3 1",history:"M3 11a9 9 0 1 1 2.2 6.4 M3 5v6h6 M12 7v5l4 2"};
  return h("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[h("path",{d:paths[name]||paths.music})]);
}
function createKazuMusicView(h,search,loadTrends,StreamPlayer,fetchChannel,fetchVideo){
  const BgmView=createLinkBaseBgmView(h);
  return {name:"KazuMusic",props:{query:{type:String,default:""},videoId:{type:String,default:""},section:{type:String,default:""}},
    data(){const saved=loadAiPlaylist();return {rows:[],loading:false,requestWaiting:false,error:"",controller:null,avatarController:null,sequence:0,activeTrack:null,activeQueue:[],activeRoute:{},activeIsAi:false,bgmMounted:false,aiPrompt:saved.prompt,aiPlaylistRows:saved.rows,aiGenerating:false,aiProgress:"",aiError:"",aiWarning:""}},
    computed:{
      feedKey(){return JSON.stringify([this.query,this.section])},
      selected(){return this.videoId?(this.rows.find(row=>row.id===this.videoId)||(this.activeTrack?.id===this.videoId?this.activeTrack:null)):null},
      isResults(){return !!this.query||this.section==="history"||this.section==="ai"}
    },
    watch:{
      feedKey:{immediate:true,handler(){void this.loadMusic(this.query)}},
      selected(row){
        if(row){if(this.activeTrack?.id!==row.id)this.activateTrack(row);document.title=row.title+" - KazuMusic";}
        this.$nextTick(()=>{
          if(row)window.scrollTo({top:0,behavior:"instant"});
          const signal=this.avatarController?.signal;
          if(signal)musicAvatarSchedulers.get(signal)?.refresh(this.$el);
        });
      }
    },
    beforeUnmount(){this.sequence++;this.controller?.abort();this.avatarController?.abort()},
    methods:{
      async loadMusic(value){
        const query=String(value||"").trim(),seq=++this.sequence;
        this.controller?.abort();this.avatarController?.abort();const controller=new AbortController();this.controller=controller;
        this.rows=[];this.loading=true;this.requestWaiting=false;this.error="";this.aiGenerating=false;this.aiProgress="";
        document.title=(this.section==="bgm"?"LINK BASE BGM - ":this.section==="ai"?"AIプレイリスト - ":query?query+" - ":"")+"KazuMusic";
        const current=()=>seq===this.sequence&&!controller.signal.aborted;
        try{
          if(this.section==="bgm"){this.bgmMounted=true;return;}
          if(this.section==="ai"){this.rows=this.aiPlaylistRows;return;}
          if(this.section==="history"){this.rows=musicHistoryRead().map(row=>{const thumbnailSources=musicThumbnailSources(row,row.id),avatarSources=musicAvatarSources(row);return {...row,thumbnailSources,avatarSources,thumbnail:thumbnailSources[0]||"",avatar:avatarSources[0]||""}});return}
          if(!query){
            try{const trend=await loadTrends();if(!current())return;this.rows=musicVideoRows(trend?.music)}catch(error){if(!current())return;kazuClearMusicCachesOnError(error)}
            if(this.rows.length)return;
          }
          let token="",seenTokens=new Set();
          const requestQuery=query?query+" official music video":"人気 official music video";
          for(let page=0;page<3;page++){
            const data=await search({query:token?"":requestQuery,token:token||null},{signal:controller.signal,onRequestState:phase=>{if(current())this.requestWaiting=phase==="cooldown"||phase==="retrying";}});
            if(!current())return;
            const byId=new Map(this.rows.map(row=>[row.id,row]));
            for(const row of musicVideoRows(data))if(!byId.has(row.id))byId.set(row.id,row);
            this.rows=[...byId.values()];
            const next=String(data?.continuationToken||data?.nextToken||"");
            if(this.rows.length||!next||seenTokens.has(next))break;
            seenTokens.add(next);token=next;
          }
        }catch(error){if(current())this.error=kazuUserErrorMessage(error,this.query?"search":"music")}
        finally{if(seq===this.sequence){this.loading=false;this.requestWaiting=false;this.controller=null;if(this.section!=="bgm")this.scheduleMusicAvatars(seq);}}
      },
      scheduleMusicAvatars(seq){
        this.avatarController?.abort();
        if(!this.rows.length)return;
        const avatars=new AbortController();this.avatarController=avatars;
        const scheduler=createMusicAvatarScheduler(this.rows,fetchChannel,fetchVideo,avatars.signal);
        musicAvatarSchedulers.set(avatars.signal,scheduler);
        this.$nextTick(()=>{if(seq===this.sequence&&!avatars.signal.aborted)scheduler.refresh(this.$el)});
      },
      async createAiPlaylist(){
        if(this.aiGenerating||this.section!=="ai")return;
        let terms;
        try{terms=parseMusicPreferences(this.aiPrompt);}catch(error){kazuClearMusicCachesOnError(error);this.aiError=error.message;return;}
        this.controller?.abort();this.avatarController?.abort();
        const seq=++this.sequence,controller=new AbortController();this.controller=controller;
        this.aiGenerating=true;this.aiError="";this.aiWarning="";this.aiProgress="候補を検索しています…";
        const current=()=>seq===this.sequence&&!controller.signal.aborted&&this.section==="ai";
        try{
          const result=await generateMusicPlaylist(terms.join("\n"),{search,fetchVideo,signal:controller.signal,onProgress:message=>{if(current())this.aiProgress=message;}});
          if(!current())return;
          if(!result.rows.length){this.aiError="100万回以上再生されたミュージックビデオが見つかりませんでした。曲名や歌手名を変えてください。";return;}
          this.aiPrompt=terms.join("\n");this.aiPlaylistRows=result.rows;this.rows=this.aiPlaylistRows;
          const saved=saveAiPlaylist(this.aiPrompt,result.rows);
          this.aiWarning=[result.warning?"取得できた曲で作成しました。 "+result.warning:"",saved?"":"この端末に保存できませんでした。端末の保存容量やブラウザの設定を確認してください。"].filter(Boolean).join(" ");
        }catch(error){if(current())this.aiError=kazuUserErrorMessage(error,"ai")}
        finally{if(seq===this.sequence){this.aiGenerating=false;this.aiProgress="";this.controller=null;if(this.section==="ai")this.scheduleMusicAvatars(seq);}}
      },
      cancelAiPlaylist(){
        if(!this.aiGenerating)return;
        this.controller?.abort();this.controller=null;this.aiGenerating=false;this.aiProgress="";this.sequence++;
        this.scheduleMusicAvatars(this.sequence);
      },
      activateTrack(row){
        if(!row)return;
        const bgm=this.$refs?.bgm?.$refs?.audio;if(bgm&&!bgm.paused)bgm.pause();
        this.activeTrack=row;this.activeQueue=this.rows.slice();this.activeIsAi=this.section==="ai";
        this.activeRoute={...(this.$route?.query||{})};delete this.activeRoute.v;
        musicHistoryAdd(row);
      },
      startBgm(){this.stopMusic(true);},
      stopMusic(close=false){this.activeTrack=null;this.activeQueue=[];this.activeIsAi=false;if(close&&this.videoId)this.closePlayer();},
      openCurrentTrack(){if(this.activeTrack)this.$router.push({name:"Music",query:{...this.activeRoute,v:this.activeTrack.id}});},
      moveAiTrack(delta,from=this.activeTrack?.id){
        if(!this.activeIsAi||this.activeTrack?.id!==from)return;
        const index=this.activeQueue.findIndex(row=>row.id===from);
        if(index<0)return;
        const next=this.activeQueue[index+delta];if(!next)return;
        const expanded=this.videoId===from;
        this.activeTrack=next;musicHistoryAdd(next);
        if(expanded)this.$router.replace({name:"Music",query:{...this.activeRoute,v:next.id}});
      },
      onAvatarError(row,event){
        const current=event?.currentTarget?.getAttribute("src")||event?.target?.getAttribute("src");
        if(row.avatar!==current)return;
        if(!failMusicAvatar(row,current))return;
        kazuReportError({code:"NETWORK_ERROR"},{operation:"channel",page:"other"});
        const controller=this.avatarController;
        if(controller&&!controller.signal.aborted)musicAvatarSchedulers.get(controller.signal)?.enqueue(row);
      },
      closeMobileMenu(){try{if(window.innerWidth<=789)window.dispatchEvent(new Event("kazu-music-close-menu"))}catch{}},
      focusSearch(){this.closeMobileMenu();this.$nextTick(()=>{document.querySelector(".kazu-music-header .search-input")?.focus()})},
      navigate(query="",section=""){
        this.closeMobileMenu();const next={};if(query)next.q=query;if(section)next.section=section;
        this.$router.push({name:"Music",query:next});
        window.scrollTo({top:0,behavior:"instant"});
      },
      select(row){
        if(!this.rows.some(item=>item.id===row.id)){if(this.activeIsAi&&this.activeQueue.some(item=>item.id===row.id))this.moveAiTrack(this.activeQueue.findIndex(item=>item.id===row.id)-this.activeQueue.findIndex(item=>item.id===this.activeTrack?.id));return;}
        if(this.activeTrack?.id!==row.id)this.activateTrack(row);
        this.closeMobileMenu();
        const next={...this.$route.query,v:row.id};
        this.$router.push({name:"Music",query:next});
      },
      closePlayer(){const next={...this.$route.query};delete next.v;this.$router.push({name:"Music",query:next})}
    },
    render(){
      const avatar=row=>h("span",{class:"kazu-music-avatar","data-kazu-avatar-id":row.id,"aria-hidden":"true"},row.avatar?h("img",{key:row.avatar,src:row.avatar,alt:"",loading:row.id===this.videoId?"eager":"lazy",decoding:"async",onError:event=>this.onAvatarError(row,event)}):h("span",{style:"color:var(--text-primary,#fff);font-weight:600;line-height:1"},Array.from(row.channel||"♫")[0]));
      const thumbnail=row=>h("div",{class:"kazu-music-thumb"},[
        row.thumbnail?h("img",{key:row.thumbnail,src:row.thumbnail,alt:"",loading:"lazy",decoding:"async",referrerpolicy:"no-referrer",onError:event=>advanceMusicImage(row,"thumbnail",event.target.getAttribute("src")),onLoad:event=>{const image=event.target,src=image.getAttribute("src");if(/^https:\/\/i\.ytimg\.com\/vi_webp\//i.test(src||"")&&image.naturalWidth>0&&image.naturalWidth<320)advanceMusicImage(row,"thumbnail",src)}}):h("span",{class:"kazu-music-placeholder"},"♫"),
        row.duration?h("span",{class:"kazu-music-duration"},row.duration):null]);
      const card=row=>h("button",{type:"button",key:row.id,class:"kazu-music-card",onClick:()=>this.select(row),"aria-label":row.title},[
        thumbnail(row),h("div",{class:"kazu-music-detail"},[avatar(row),h("div",{class:"kazu-music-meta"},[
          h("div",{class:"kazu-music-card-title"},row.title),h("div",{class:"kazu-music-byline"},row.channel),
          row.stats?h("div",{class:"kazu-music-stats"},row.stats):null])])]);
      const nav=(name,label,active,go)=>h("button",{type:"button",class:{active},onClick:go,"aria-current":active?"page":undefined},[musicNavIcon(h,name),h("span",null,label)]);
      const chip=(q,label)=>h("button",{type:"button",key:q,class:{active:this.query===q&&!this.section},"aria-pressed":this.query===q&&!this.section,onClick:()=>this.navigate(q)},label);
      const selected=this.selected,playing=this.activeTrack||selected,queue=this.activeQueue?.length?this.activeQueue:this.rows,aiPlaying=this.activeIsAi||(!this.activeTrack&&this.section==="ai");
      const navPanel=h("nav",{class:"kazu-music-nav","aria-label":"ナビゲーション"},[
        nav("home","ホーム",!this.query&&!this.section,()=>this.navigate()),nav("popular","人気",this.query==="人気",()=>this.navigate("人気")),
        h("hr"),h("div",{class:"kazu-music-nav-label"},"探索"),
        nav("music","J-POP",this.query==="J-POP",()=>this.navigate("J-POP")),nav("music","K-POP",this.query==="K-POP",()=>this.navigate("K-POP")),
        nav("music","洋楽",this.query==="洋楽",()=>this.navigate("洋楽")),h("hr"),
        nav("sparkles","AIプレイリスト",this.section==="ai",()=>this.navigate("","ai")),
        nav("music","LINK BASE BGM",this.section==="bgm",()=>this.navigate("","bgm")),
        nav("history","履歴",this.section==="history",()=>this.navigate("","history"))]);
      const mobileNav=h("nav",{class:"kazu-music-mobile-nav","aria-label":"モバイルナビゲーション"},[
        nav("home","ホーム",!this.query&&!this.section&&!selected,()=>this.navigate()),
        nav("popular","人気",this.query==="人気"&&!selected,()=>this.navigate("人気")),
        nav("sparkles","AIリスト",this.section==="ai",()=>this.navigate("","ai")),
        nav("music","BGM",this.section==="bgm",()=>this.navigate("","bgm")),
        nav("history","履歴",this.section==="history"&&!selected,()=>this.navigate("","history"))]);
      const listClass=this.isResults?"kazu-music-results":"kazu-music-grid";
      const skeleton=h("div",{class:listClass,"aria-busy":"true","aria-label":"読み込み中"},Array.from({length:6},(_,i)=>h("div",{key:i,class:"kazu-music-skeleton"},[h("div",{class:"kazu-music-thumb"}),h("span",{class:"kazu-music-line"}),h("span",{class:"kazu-music-line short"})])));
      const status=this.loading?(this.requestWaiting?h("div",{class:"kazu-music-status",role:"status","aria-live":"polite"},[h("p",null,"通信の回復を待っています。回復後に自動で読み込みます。"),skeleton]):skeleton):this.error?h("div",{class:"kazu-music-status",role:"alert"},[h("p",null,this.error),h("button",{type:"button",onClick:()=>this.loadMusic(this.query)},"再試行")]):!this.rows.length?h("p",{class:"kazu-music-status"},this.section==="history"?"再生履歴はまだありません。":"ミュージックビデオが見つかりませんでした。"):h("div",{class:listClass},this.rows.map(card));
      const browse=h("div",{class:"kazu-music-feed"},[
        h("nav",{class:"kazu-music-chips","aria-label":"カテゴリ"},[chip("","すべて"),h("button",{type:"button",class:{active:this.section==="bgm"},onClick:()=>this.navigate("","bgm"),"aria-pressed":this.section==="bgm"},"LINK BASE BGM"),h("button",{type:"button",onClick:()=>this.navigate("","ai")},"✦ AIプレイリスト"),...musicSections.slice(1).map(([q,label])=>chip(q,label))]),
        this.section==="history"?h("h2",{style:"font-size:20px;margin:12px 0"},"再生履歴"):this.query?h("h2",{class:"kazu-mobile-page-title"},this.query==="人気"?"人気の曲":this.query+" の検索結果"):null,status,h("small",{class:"kazu-music-release"},"KazuMusic v2.2.102")]);
      const aiPage=h("div",{class:"kazu-music-feed"},[
        h("section",{class:"kazu-ai-playlist"},[
          h("h1",null,"✦ AIプレイリスト"),
          h("p",null,"好きな曲名・歌手名を最大8件入力すると、好みに合う曲と関連する100万回以上再生されたミュージックビデオを最大20曲選びます。"),
          h("form",{onSubmit:event=>{event.preventDefault();void this.createAiPlaylist();}},[
            h("textarea",{value:this.aiPrompt,rows:4,maxlength:1000,disabled:this.aiGenerating,"aria-label":"好きな曲名や歌手名",placeholder:"例：Mrs. GREEN APPLE\nYOASOBI\n水平線\n米津玄師",onInput:event=>{this.aiPrompt=event.target.value;this.aiError="";}}),
            h("div",{class:"kazu-ai-actions",style:"margin-top:8px"},[
              h("button",{type:"submit",class:"kazu-ai-primary",disabled:this.aiGenerating||!String(this.aiPrompt||"").trim()},this.aiGenerating?"作成中…":"プレイリストを作成"),
              this.aiGenerating?h("button",{type:"button",onClick:this.cancelAiPlaylist},"中止"):null
            ])
          ]),
          this.aiProgress?h("p",{role:"status","aria-live":"polite"},this.aiProgress):null,
          this.aiError?h("p",{role:"alert",class:"kazu-ai-warning"},this.aiError):null,
          this.aiWarning?h("p",{role:"status",class:"kazu-ai-warning"},this.aiWarning):null,
          h("p",{style:"font-size:12px"},"改行・カンマで区切れます。既存の検索・関連動画情報を使った自動選曲です。")
        ]),
        this.rows.length?h("div",null,[
          h("div",{class:"kazu-ai-queue-heading"},[h("h2",null,this.rows.length+"曲のプレイリスト"),h("div",{class:"kazu-ai-actions"},[h("button",{type:"button",class:"kazu-ai-primary",disabled:this.aiGenerating,onClick:()=>this.select(this.rows[0])},"▶ 先頭から再生")])]),
          h("div",{class:"kazu-music-results"},this.rows.map(card))
        ]):null
      ]);
      const watch=playing?h("div",{key:"persistent-music-player",class:["kazu-music-feed",{"kazu-music-docked":!selected}]},[h("div",{class:"kazu-music-watch"},[
        h("section",{class:"kazu-music-watch-primary"},[
          h("div",{class:"kazu-music-watch-player"},[h(StreamPlayer,{key:playing.id,videoId:playing.id,videoTitle:playing.title,videoArtist:playing.channel,videoThumbnail:playing.thumbnail,onEnded:()=>{if(aiPlaying&&loadAutoplay())this.moveAiTrack(1,playing.id)}})]),
          selected?h("h1",{class:"kazu-music-watch-title"},playing.title):null,
          aiPlaying?h("div",{class:"kazu-ai-actions",style:"margin:8px 0"},[h("span",null,(queue.findIndex(row=>row.id===playing.id)+1)+" / "+queue.length+"曲"),h("button",{type:"button",disabled:queue[0]?.id===playing.id,onClick:()=>this.moveAiTrack(-1,playing.id)},"前の曲"),h("button",{type:"button",disabled:queue[queue.length-1]?.id===playing.id,onClick:()=>this.moveAiTrack(1,playing.id)},"次の曲")]):null,
          selected?h("div",{class:"kazu-music-watch-info"},[avatar(playing),h("strong",{title:playing.channel},playing.channel),playing.stats?h("span",{class:"kazu-music-stats"},playing.stats):null,h("button",{type:"button",class:"kazu-music-back",onClick:this.closePlayer},"一覧に戻る")]):h("div",{class:"kazu-music-mini-controls"},[h("strong",null,playing.title),h("button",{type:"button",class:"kazu-music-back",onClick:this.openCurrentTrack},"再生画面"),h("button",{type:"button",class:"kazu-music-back",onClick:()=>this.stopMusic()},"終了")])
        ]),
        selected?h("aside",{class:"kazu-music-upnext","aria-label":"次のミュージックビデオ"},[h("h2",null,aiPlaying?"プレイリスト（次の曲）":"次の動画"),...(aiPlaying?queue.slice(queue.findIndex(row=>row.id===playing.id)+1):this.rows.filter(row=>row.id!==playing.id)).map(card)]):null])]):null;
      const bgm=this.bgmMounted||this.section==="bgm"?h("div",{key:"persistent-bgm",class:["kazu-music-feed",{"kazu-bgm-offscreen":this.section!=="bgm"}]},[h(BgmView,{ref:"bgm",onStartPlayback:this.startBgm})]):null;
      return h("section",{class:["kazu-music-view",{"is-watching":!!selected,"has-docked-player":!!playing&&!selected}]},[h("style",null,KAZU_MUSIC_LAYOUT_CSS+KAZU_AI_PLAYLIST_CSS+KAZU_MUSIC_PERSISTENT_CSS+KAZU_MUSIC_SETTINGS_CSS+KAZU_MUSIC_PHONE_CSS+KAZU_MUSIC_NARROW_CSS),navPanel,h("button",{type:"button",class:"kazu-music-overlay","aria-label":"メニューを閉じる",onClick:this.closeMobileMenu}),watch,bgm,!selected&&this.section!=="bgm"?(this.section==="ai"?aiPage:browse):null,mobileNav]);
    }};
}
if(isStandaloneMusicEdition())xE.addRoute({path:"/music",name:"Music",component:createKazuMusicView(X,fp,loadSharedTrendData,Ex,_p,mp),props:route=>({query:route.query.q||"",videoId:route.query.v||"",section:route.query.section||""})});
const kazuApp=vs(ph).use(xE).component("KazuSkeleton", KazuSkeleton);kazuRegisterMusicCacheCleanup([pruneInvalidMusicApiCaches]);
kazuInstallDiagnostics(kazuApp,()=>xE.currentRoute.value);kazuApp.mount(`#app`);
void xE.isReady().then(()=>finishKazuStartup(),()=>finishKazuStartup());