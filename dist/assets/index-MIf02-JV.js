(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Jg={exports:{}},ou={},Qg={exports:{}},je={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vo=Symbol.for("react.element"),my=Symbol.for("react.portal"),gy=Symbol.for("react.fragment"),vy=Symbol.for("react.strict_mode"),_y=Symbol.for("react.profiler"),xy=Symbol.for("react.provider"),yy=Symbol.for("react.context"),My=Symbol.for("react.forward_ref"),Sy=Symbol.for("react.suspense"),wy=Symbol.for("react.memo"),Ey=Symbol.for("react.lazy"),mm=Symbol.iterator;function Ty(n){return n===null||typeof n!="object"?null:(n=mm&&n[mm]||n["@@iterator"],typeof n=="function"?n:null)}var jg={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ev=Object.assign,tv={};function ya(n,e,t){this.props=n,this.context=e,this.refs=tv,this.updater=t||jg}ya.prototype.isReactComponent={};ya.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};ya.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function nv(){}nv.prototype=ya.prototype;function Od(n,e,t){this.props=n,this.context=e,this.refs=tv,this.updater=t||jg}var zd=Od.prototype=new nv;zd.constructor=Od;ev(zd,ya.prototype);zd.isPureReactComponent=!0;var gm=Array.isArray,iv=Object.prototype.hasOwnProperty,Bd={current:null},rv={key:!0,ref:!0,__self:!0,__source:!0};function sv(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)iv.call(e,i)&&!rv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Vo,type:n,key:s,ref:a,props:r,_owner:Bd.current}}function Ay(n,e){return{$$typeof:Vo,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function kd(n){return typeof n=="object"&&n!==null&&n.$$typeof===Vo}function by(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var vm=/\/+/g;function Pu(n,e){return typeof n=="object"&&n!==null&&n.key!=null?by(""+n.key):e.toString(36)}function jl(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case Vo:case my:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+Pu(a,0):i,gm(r)?(t="",n!=null&&(t=n.replace(vm,"$&/")+"/"),jl(r,e,t,"",function(c){return c})):r!=null&&(kd(r)&&(r=Ay(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(vm,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",gm(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+Pu(s,o);a+=jl(s,e,t,l,r)}else if(l=Ty(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+Pu(s,o++),a+=jl(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function Qo(n,e,t){if(n==null)return n;var i=[],r=0;return jl(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Ry(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var In={current:null},ec={transition:null},Cy={ReactCurrentDispatcher:In,ReactCurrentBatchConfig:ec,ReactCurrentOwner:Bd};function av(){throw Error("act(...) is not supported in production builds of React.")}je.Children={map:Qo,forEach:function(n,e,t){Qo(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Qo(n,function(){e++}),e},toArray:function(n){return Qo(n,function(e){return e})||[]},only:function(n){if(!kd(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};je.Component=ya;je.Fragment=gy;je.Profiler=_y;je.PureComponent=Od;je.StrictMode=vy;je.Suspense=Sy;je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Cy;je.act=av;je.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=ev({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Bd.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)iv.call(e,l)&&!rv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:Vo,type:n.type,key:r,ref:s,props:i,_owner:a}};je.createContext=function(n){return n={$$typeof:yy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:xy,_context:n},n.Consumer=n};je.createElement=sv;je.createFactory=function(n){var e=sv.bind(null,n);return e.type=n,e};je.createRef=function(){return{current:null}};je.forwardRef=function(n){return{$$typeof:My,render:n}};je.isValidElement=kd;je.lazy=function(n){return{$$typeof:Ey,_payload:{_status:-1,_result:n},_init:Ry}};je.memo=function(n,e){return{$$typeof:wy,type:n,compare:e===void 0?null:e}};je.startTransition=function(n){var e=ec.transition;ec.transition={};try{n()}finally{ec.transition=e}};je.unstable_act=av;je.useCallback=function(n,e){return In.current.useCallback(n,e)};je.useContext=function(n){return In.current.useContext(n)};je.useDebugValue=function(){};je.useDeferredValue=function(n){return In.current.useDeferredValue(n)};je.useEffect=function(n,e){return In.current.useEffect(n,e)};je.useId=function(){return In.current.useId()};je.useImperativeHandle=function(n,e,t){return In.current.useImperativeHandle(n,e,t)};je.useInsertionEffect=function(n,e){return In.current.useInsertionEffect(n,e)};je.useLayoutEffect=function(n,e){return In.current.useLayoutEffect(n,e)};je.useMemo=function(n,e){return In.current.useMemo(n,e)};je.useReducer=function(n,e,t){return In.current.useReducer(n,e,t)};je.useRef=function(n){return In.current.useRef(n)};je.useState=function(n){return In.current.useState(n)};je.useSyncExternalStore=function(n,e,t){return In.current.useSyncExternalStore(n,e,t)};je.useTransition=function(){return In.current.useTransition()};je.version="18.3.1";Qg.exports=je;var no=Qg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Py=no,Ly=Symbol.for("react.element"),Iy=Symbol.for("react.fragment"),Ny=Object.prototype.hasOwnProperty,Dy=Py.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Uy={key:!0,ref:!0,__self:!0,__source:!0};function ov(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Ny.call(e,i)&&!Uy.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Ly,type:n,key:s,ref:a,props:r,_owner:Dy.current}}ou.Fragment=Iy;ou.jsx=ov;ou.jsxs=ov;Jg.exports=ou;var lv=Jg.exports;const tc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},Fy="arcade-sdk",Oy="arcade-host",cv=2,$f=/^[a-z][a-z0-9-]{1,23}$/,uv=4096;let nc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:tc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},_m=!1,Kf=new Set,Zf="",Jf=null,io=!1,Qf=null,qa=!1,ic="",$a=null;function Jr(n){window.parent!==window&&window.parent.postMessage({ns:Fy,v:cv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==Oy||e.v!==cv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Kf=new Set(e.owned.filter(t=>typeof t=="string"&&$f.test(t))),typeof e.saved=="string"&&e.saved.length<=uv&&(Zf=e.saved),qa=e.store===!0,ic=typeof e.coin=="string"&&$f.test(e.coin)?e.coin:"",$a==null||$a(),$a=null):e.type==="continue"&&io&&Jf?(io=!1,Jf()):e.type==="pause"&&Qf&&Qf())});function zy(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);$a=()=>{window.clearTimeout(t),e()},Jr({type:"hello"})})}const un={ready(){_m||(_m=!0,Jr({type:"ready"}))},gameplayStart(){io=!1,Jr({type:"gameplayStart"})},gameOver(n,e){io=!e,Jr({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){nc=n},owns(n){return Kf.has(n)},setOwnedForPreview(n){Kf=new Set(n.filter(e=>$f.test(e)))},onContinue(n){Jf=n},onPause(n){Qf=n},hasStore(){return qa},hasContinue(){return qa&&ic!==""},openStore(){qa&&Jr({type:"store"})},offerContinue(){qa&&ic&&io&&Jr({type:"store",item:ic})},loadSaved(){return Zf},save(n){n.length>uv||(Zf=n,Jr({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...nc,stats:{...nc.stats},camera:[...nc.camera]}),writable:!1,configurable:!1});var fv={exports:{}},ni={},hv={exports:{}},dv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(O,F){var B=O.length;O.push(F);e:for(;0<B;){var W=B-1>>>1,te=O[W];if(0<r(te,F))O[W]=F,O[B]=te,B=W;else break e}}function t(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var F=O[0],B=O.pop();if(B!==F){O[0]=B;e:for(var W=0,te=O.length,ae=te>>>1;W<ae;){var K=2*(W+1)-1,re=O[K],oe=K+1,de=O[oe];if(0>r(re,B))oe<te&&0>r(de,re)?(O[W]=de,O[oe]=B,W=oe):(O[W]=re,O[K]=B,W=K);else if(oe<te&&0>r(de,B))O[W]=de,O[oe]=B,W=oe;else break e}}return F}function r(O,F){var B=O.sortIndex-F.sortIndex;return B!==0?B:O.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],c=[],u=1,p=null,h=3,f=!1,g=!1,M=!1,_=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(O){for(var F=t(c);F!==null;){if(F.callback===null)i(c);else if(F.startTime<=O)i(c),F.sortIndex=F.expirationTime,e(l,F);else break;F=t(c)}}function x(O){if(M=!1,y(O),!g)if(t(l)!==null)g=!0,V(T);else{var F=t(c);F!==null&&D(x,F.startTime-O)}}function T(O,F){g=!1,M&&(M=!1,d(S),S=-1),f=!0;var B=h;try{for(y(F),p=t(l);p!==null&&(!(p.expirationTime>F)||O&&!w());){var W=p.callback;if(typeof W=="function"){p.callback=null,h=p.priorityLevel;var te=W(p.expirationTime<=F);F=n.unstable_now(),typeof te=="function"?p.callback=te:p===t(l)&&i(l),y(F)}else i(l);p=t(l)}if(p!==null)var ae=!0;else{var K=t(c);K!==null&&D(x,K.startTime-F),ae=!1}return ae}finally{p=null,h=B,f=!1}}var E=!1,v=null,S=-1,I=5,A=-1;function w(){return!(n.unstable_now()-A<I)}function R(){if(v!==null){var O=n.unstable_now();A=O;var F=!0;try{F=v(!0,O)}finally{F?L():(E=!1,v=null)}}else E=!1}var L;if(typeof m=="function")L=function(){m(R)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,z=P.port2;P.port1.onmessage=R,L=function(){z.postMessage(null)}}else L=function(){_(R,0)};function V(O){v=O,E||(E=!0,L())}function D(O,F){S=_(function(){O(n.unstable_now())},F)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(O){O.callback=null},n.unstable_continueExecution=function(){g||f||(g=!0,V(T))},n.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<O?Math.floor(1e3/O):5},n.unstable_getCurrentPriorityLevel=function(){return h},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(O){switch(h){case 1:case 2:case 3:var F=3;break;default:F=h}var B=h;h=F;try{return O()}finally{h=B}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(O,F){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var B=h;h=O;try{return F()}finally{h=B}},n.unstable_scheduleCallback=function(O,F,B){var W=n.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?W+B:W):B=W,O){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=B+te,O={id:u++,callback:F,priorityLevel:O,startTime:B,expirationTime:te,sortIndex:-1},B>W?(O.sortIndex=B,e(c,O),t(l)===null&&O===t(c)&&(M?(d(S),S=-1):M=!0,D(x,B-W))):(O.sortIndex=te,e(l,O),g||f||(g=!0,V(T))),O},n.unstable_shouldYield=w,n.unstable_wrapCallback=function(O){var F=h;return function(){var B=h;h=F;try{return O.apply(this,arguments)}finally{h=B}}}})(dv);hv.exports=dv;var By=hv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ky=no,ti=By;function ve(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var pv=new Set,vo={};function ds(n,e){aa(n,e),aa(n+"Capture",e)}function aa(n,e){for(vo[n]=e,n=0;n<e.length;n++)pv.add(e[n])}var ar=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),jf=Object.prototype.hasOwnProperty,Hy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,xm={},ym={};function Gy(n){return jf.call(ym,n)?!0:jf.call(xm,n)?!1:Hy.test(n)?ym[n]=!0:(xm[n]=!0,!1)}function Vy(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function Wy(n,e,t,i){if(e===null||typeof e>"u"||Vy(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Nn(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var on={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){on[n]=new Nn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];on[e]=new Nn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){on[n]=new Nn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){on[n]=new Nn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){on[n]=new Nn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){on[n]=new Nn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){on[n]=new Nn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){on[n]=new Nn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){on[n]=new Nn(n,5,!1,n.toLowerCase(),null,!1,!1)});var Hd=/[\-:]([a-z])/g;function Gd(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(Hd,Gd);on[e]=new Nn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(Hd,Gd);on[e]=new Nn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(Hd,Gd);on[e]=new Nn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){on[n]=new Nn(n,1,!1,n.toLowerCase(),null,!1,!1)});on.xlinkHref=new Nn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){on[n]=new Nn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Vd(n,e,t,i){var r=on.hasOwnProperty(e)?on[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Wy(e,t,r,i)&&(t=null),i||r===null?Gy(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var ur=ky.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,jo=Symbol.for("react.element"),ks=Symbol.for("react.portal"),Hs=Symbol.for("react.fragment"),Wd=Symbol.for("react.strict_mode"),eh=Symbol.for("react.profiler"),mv=Symbol.for("react.provider"),gv=Symbol.for("react.context"),Xd=Symbol.for("react.forward_ref"),th=Symbol.for("react.suspense"),nh=Symbol.for("react.suspense_list"),Yd=Symbol.for("react.memo"),xr=Symbol.for("react.lazy"),vv=Symbol.for("react.offscreen"),Mm=Symbol.iterator;function ba(n){return n===null||typeof n!="object"?null:(n=Mm&&n[Mm]||n["@@iterator"],typeof n=="function"?n:null)}var Nt=Object.assign,Lu;function Ka(n){if(Lu===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Lu=e&&e[1]||""}return`
`+Lu+n}var Iu=!1;function Nu(n,e){if(!n||Iu)return"";Iu=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{Iu=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Ka(n):""}function Xy(n){switch(n.tag){case 5:return Ka(n.type);case 16:return Ka("Lazy");case 13:return Ka("Suspense");case 19:return Ka("SuspenseList");case 0:case 2:case 15:return n=Nu(n.type,!1),n;case 11:return n=Nu(n.type.render,!1),n;case 1:return n=Nu(n.type,!0),n;default:return""}}function ih(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Hs:return"Fragment";case ks:return"Portal";case eh:return"Profiler";case Wd:return"StrictMode";case th:return"Suspense";case nh:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case gv:return(n.displayName||"Context")+".Consumer";case mv:return(n._context.displayName||"Context")+".Provider";case Xd:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Yd:return e=n.displayName||null,e!==null?e:ih(n.type)||"Memo";case xr:e=n._payload,n=n._init;try{return ih(n(e))}catch{}}return null}function Yy(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ih(e);case 8:return e===Wd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function zr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function _v(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function qy(n){var e=_v(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function el(n){n._valueTracker||(n._valueTracker=qy(n))}function xv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=_v(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Ec(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function rh(n,e){var t=e.checked;return Nt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Sm(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=zr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function yv(n,e){e=e.checked,e!=null&&Vd(n,"checked",e,!1)}function sh(n,e){yv(n,e);var t=zr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?ah(n,e.type,t):e.hasOwnProperty("defaultValue")&&ah(n,e.type,zr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function wm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function ah(n,e,t){(e!=="number"||Ec(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Za=Array.isArray;function js(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+zr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function oh(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ve(91));return Nt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Em(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(ve(92));if(Za(t)){if(1<t.length)throw Error(ve(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:zr(t)}}function Mv(n,e){var t=zr(e.value),i=zr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Tm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Sv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function lh(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Sv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var tl,wv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(tl=tl||document.createElement("div"),tl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=tl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function _o(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ro={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$y=["Webkit","ms","Moz","O"];Object.keys(ro).forEach(function(n){$y.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ro[e]=ro[n]})});function Ev(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ro.hasOwnProperty(n)&&ro[n]?(""+e).trim():e+"px"}function Tv(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=Ev(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var Ky=Nt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ch(n,e){if(e){if(Ky[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ve(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ve(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ve(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ve(62))}}function uh(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var fh=null;function qd(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var hh=null,ea=null,ta=null;function Am(n){if(n=Yo(n)){if(typeof hh!="function")throw Error(ve(280));var e=n.stateNode;e&&(e=hu(e),hh(n.stateNode,n.type,e))}}function Av(n){ea?ta?ta.push(n):ta=[n]:ea=n}function bv(){if(ea){var n=ea,e=ta;if(ta=ea=null,Am(n),e)for(n=0;n<e.length;n++)Am(e[n])}}function Rv(n,e){return n(e)}function Cv(){}var Du=!1;function Pv(n,e,t){if(Du)return n(e,t);Du=!0;try{return Rv(n,e,t)}finally{Du=!1,(ea!==null||ta!==null)&&(Cv(),bv())}}function xo(n,e){var t=n.stateNode;if(t===null)return null;var i=hu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(ve(231,e,typeof t));return t}var dh=!1;if(ar)try{var Ra={};Object.defineProperty(Ra,"passive",{get:function(){dh=!0}}),window.addEventListener("test",Ra,Ra),window.removeEventListener("test",Ra,Ra)}catch{dh=!1}function Zy(n,e,t,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var so=!1,Tc=null,Ac=!1,ph=null,Jy={onError:function(n){so=!0,Tc=n}};function Qy(n,e,t,i,r,s,a,o,l){so=!1,Tc=null,Zy.apply(Jy,arguments)}function jy(n,e,t,i,r,s,a,o,l){if(Qy.apply(this,arguments),so){if(so){var c=Tc;so=!1,Tc=null}else throw Error(ve(198));Ac||(Ac=!0,ph=c)}}function ps(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function Lv(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function bm(n){if(ps(n)!==n)throw Error(ve(188))}function eM(n){var e=n.alternate;if(!e){if(e=ps(n),e===null)throw Error(ve(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return bm(r),n;if(s===i)return bm(r),e;s=s.sibling}throw Error(ve(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(ve(189))}}if(t.alternate!==i)throw Error(ve(190))}if(t.tag!==3)throw Error(ve(188));return t.stateNode.current===t?n:e}function Iv(n){return n=eM(n),n!==null?Nv(n):null}function Nv(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Nv(n);if(e!==null)return e;n=n.sibling}return null}var Dv=ti.unstable_scheduleCallback,Rm=ti.unstable_cancelCallback,tM=ti.unstable_shouldYield,nM=ti.unstable_requestPaint,Ot=ti.unstable_now,iM=ti.unstable_getCurrentPriorityLevel,$d=ti.unstable_ImmediatePriority,Uv=ti.unstable_UserBlockingPriority,bc=ti.unstable_NormalPriority,rM=ti.unstable_LowPriority,Fv=ti.unstable_IdlePriority,lu=null,Bi=null;function sM(n){if(Bi&&typeof Bi.onCommitFiberRoot=="function")try{Bi.onCommitFiberRoot(lu,n,void 0,(n.current.flags&128)===128)}catch{}}var Ti=Math.clz32?Math.clz32:lM,aM=Math.log,oM=Math.LN2;function lM(n){return n>>>=0,n===0?32:31-(aM(n)/oM|0)|0}var nl=64,il=4194304;function Ja(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Rc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=Ja(o):(s&=a,s!==0&&(i=Ja(s)))}else a=t&~r,a!==0?i=Ja(a):s!==0&&(i=Ja(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ti(e),r=1<<t,i|=n[t],e&=~r;return i}function cM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-Ti(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=cM(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function mh(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ov(){var n=nl;return nl<<=1,!(nl&4194240)&&(nl=64),n}function Uu(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Wo(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ti(e),n[e]=t}function fM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ti(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Kd(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ti(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var pt=0;function zv(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Bv,Zd,kv,Hv,Gv,gh=!1,rl=[],Pr=null,Lr=null,Ir=null,yo=new Map,Mo=new Map,Sr=[],hM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Cm(n,e){switch(n){case"focusin":case"focusout":Pr=null;break;case"dragenter":case"dragleave":Lr=null;break;case"mouseover":case"mouseout":Ir=null;break;case"pointerover":case"pointerout":yo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Mo.delete(e.pointerId)}}function Ca(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Yo(e),e!==null&&Zd(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function dM(n,e,t,i,r){switch(e){case"focusin":return Pr=Ca(Pr,n,e,t,i,r),!0;case"dragenter":return Lr=Ca(Lr,n,e,t,i,r),!0;case"mouseover":return Ir=Ca(Ir,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return yo.set(s,Ca(yo.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Mo.set(s,Ca(Mo.get(s)||null,n,e,t,i,r)),!0}return!1}function Vv(n){var e=es(n.target);if(e!==null){var t=ps(e);if(t!==null){if(e=t.tag,e===13){if(e=Lv(t),e!==null){n.blockedOn=e,Gv(n.priority,function(){kv(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function rc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=vh(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);fh=i,t.target.dispatchEvent(i),fh=null}else return e=Yo(t),e!==null&&Zd(e),n.blockedOn=t,!1;e.shift()}return!0}function Pm(n,e,t){rc(n)&&t.delete(e)}function pM(){gh=!1,Pr!==null&&rc(Pr)&&(Pr=null),Lr!==null&&rc(Lr)&&(Lr=null),Ir!==null&&rc(Ir)&&(Ir=null),yo.forEach(Pm),Mo.forEach(Pm)}function Pa(n,e){n.blockedOn===e&&(n.blockedOn=null,gh||(gh=!0,ti.unstable_scheduleCallback(ti.unstable_NormalPriority,pM)))}function So(n){function e(r){return Pa(r,n)}if(0<rl.length){Pa(rl[0],n);for(var t=1;t<rl.length;t++){var i=rl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Pr!==null&&Pa(Pr,n),Lr!==null&&Pa(Lr,n),Ir!==null&&Pa(Ir,n),yo.forEach(e),Mo.forEach(e),t=0;t<Sr.length;t++)i=Sr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Sr.length&&(t=Sr[0],t.blockedOn===null);)Vv(t),t.blockedOn===null&&Sr.shift()}var na=ur.ReactCurrentBatchConfig,Cc=!0;function mM(n,e,t,i){var r=pt,s=na.transition;na.transition=null;try{pt=1,Jd(n,e,t,i)}finally{pt=r,na.transition=s}}function gM(n,e,t,i){var r=pt,s=na.transition;na.transition=null;try{pt=4,Jd(n,e,t,i)}finally{pt=r,na.transition=s}}function Jd(n,e,t,i){if(Cc){var r=vh(n,e,t,i);if(r===null)Xu(n,e,i,Pc,t),Cm(n,i);else if(dM(r,n,e,t,i))i.stopPropagation();else if(Cm(n,i),e&4&&-1<hM.indexOf(n)){for(;r!==null;){var s=Yo(r);if(s!==null&&Bv(s),s=vh(n,e,t,i),s===null&&Xu(n,e,i,Pc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else Xu(n,e,i,null,t)}}var Pc=null;function vh(n,e,t,i){if(Pc=null,n=qd(i),n=es(n),n!==null)if(e=ps(n),e===null)n=null;else if(t=e.tag,t===13){if(n=Lv(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Pc=n,null}function Wv(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(iM()){case $d:return 1;case Uv:return 4;case bc:case rM:return 16;case Fv:return 536870912;default:return 16}default:return 16}}var Tr=null,Qd=null,sc=null;function Xv(){if(sc)return sc;var n,e=Qd,t=e.length,i,r="value"in Tr?Tr.value:Tr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return sc=r.slice(n,1<i?1-i:void 0)}function ac(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function sl(){return!0}function Lm(){return!1}function ii(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?sl:Lm,this.isPropagationStopped=Lm,this}return Nt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=sl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=sl)},persist:function(){},isPersistent:sl}),e}var Ma={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jd=ii(Ma),Xo=Nt({},Ma,{view:0,detail:0}),vM=ii(Xo),Fu,Ou,La,cu=Nt({},Xo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ep,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==La&&(La&&n.type==="mousemove"?(Fu=n.screenX-La.screenX,Ou=n.screenY-La.screenY):Ou=Fu=0,La=n),Fu)},movementY:function(n){return"movementY"in n?n.movementY:Ou}}),Im=ii(cu),_M=Nt({},cu,{dataTransfer:0}),xM=ii(_M),yM=Nt({},Xo,{relatedTarget:0}),zu=ii(yM),MM=Nt({},Ma,{animationName:0,elapsedTime:0,pseudoElement:0}),SM=ii(MM),wM=Nt({},Ma,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),EM=ii(wM),TM=Nt({},Ma,{data:0}),Nm=ii(TM),AM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},bM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},RM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function CM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=RM[n])?!!e[n]:!1}function ep(){return CM}var PM=Nt({},Xo,{key:function(n){if(n.key){var e=AM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=ac(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?bM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ep,charCode:function(n){return n.type==="keypress"?ac(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ac(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),LM=ii(PM),IM=Nt({},cu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Dm=ii(IM),NM=Nt({},Xo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ep}),DM=ii(NM),UM=Nt({},Ma,{propertyName:0,elapsedTime:0,pseudoElement:0}),FM=ii(UM),OM=Nt({},cu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),zM=ii(OM),BM=[9,13,27,32],tp=ar&&"CompositionEvent"in window,ao=null;ar&&"documentMode"in document&&(ao=document.documentMode);var kM=ar&&"TextEvent"in window&&!ao,Yv=ar&&(!tp||ao&&8<ao&&11>=ao),Um=" ",Fm=!1;function qv(n,e){switch(n){case"keyup":return BM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $v(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Gs=!1;function HM(n,e){switch(n){case"compositionend":return $v(e);case"keypress":return e.which!==32?null:(Fm=!0,Um);case"textInput":return n=e.data,n===Um&&Fm?null:n;default:return null}}function GM(n,e){if(Gs)return n==="compositionend"||!tp&&qv(n,e)?(n=Xv(),sc=Qd=Tr=null,Gs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Yv&&e.locale!=="ko"?null:e.data;default:return null}}var VM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Om(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!VM[n.type]:e==="textarea"}function Kv(n,e,t,i){Av(i),e=Lc(e,"onChange"),0<e.length&&(t=new jd("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var oo=null,wo=null;function WM(n){a_(n,0)}function uu(n){var e=Xs(n);if(xv(e))return n}function XM(n,e){if(n==="change")return e}var Zv=!1;if(ar){var Bu;if(ar){var ku="oninput"in document;if(!ku){var zm=document.createElement("div");zm.setAttribute("oninput","return;"),ku=typeof zm.oninput=="function"}Bu=ku}else Bu=!1;Zv=Bu&&(!document.documentMode||9<document.documentMode)}function Bm(){oo&&(oo.detachEvent("onpropertychange",Jv),wo=oo=null)}function Jv(n){if(n.propertyName==="value"&&uu(wo)){var e=[];Kv(e,wo,n,qd(n)),Pv(WM,e)}}function YM(n,e,t){n==="focusin"?(Bm(),oo=e,wo=t,oo.attachEvent("onpropertychange",Jv)):n==="focusout"&&Bm()}function qM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return uu(wo)}function $M(n,e){if(n==="click")return uu(e)}function KM(n,e){if(n==="input"||n==="change")return uu(e)}function ZM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var bi=typeof Object.is=="function"?Object.is:ZM;function Eo(n,e){if(bi(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!jf.call(e,r)||!bi(n[r],e[r]))return!1}return!0}function km(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Hm(n,e){var t=km(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=km(t)}}function Qv(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Qv(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function jv(){for(var n=window,e=Ec();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Ec(n.document)}return e}function np(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function JM(n){var e=jv(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Qv(t.ownerDocument.documentElement,t)){if(i!==null&&np(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=Hm(t,s);var a=Hm(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var QM=ar&&"documentMode"in document&&11>=document.documentMode,Vs=null,_h=null,lo=null,xh=!1;function Gm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;xh||Vs==null||Vs!==Ec(i)||(i=Vs,"selectionStart"in i&&np(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),lo&&Eo(lo,i)||(lo=i,i=Lc(_h,"onSelect"),0<i.length&&(e=new jd("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=Vs)))}function al(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var Ws={animationend:al("Animation","AnimationEnd"),animationiteration:al("Animation","AnimationIteration"),animationstart:al("Animation","AnimationStart"),transitionend:al("Transition","TransitionEnd")},Hu={},e_={};ar&&(e_=document.createElement("div").style,"AnimationEvent"in window||(delete Ws.animationend.animation,delete Ws.animationiteration.animation,delete Ws.animationstart.animation),"TransitionEvent"in window||delete Ws.transitionend.transition);function fu(n){if(Hu[n])return Hu[n];if(!Ws[n])return n;var e=Ws[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in e_)return Hu[n]=e[t];return n}var t_=fu("animationend"),n_=fu("animationiteration"),i_=fu("animationstart"),r_=fu("transitionend"),s_=new Map,Vm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Hr(n,e){s_.set(n,e),ds(e,[n])}for(var Gu=0;Gu<Vm.length;Gu++){var Vu=Vm[Gu],jM=Vu.toLowerCase(),eS=Vu[0].toUpperCase()+Vu.slice(1);Hr(jM,"on"+eS)}Hr(t_,"onAnimationEnd");Hr(n_,"onAnimationIteration");Hr(i_,"onAnimationStart");Hr("dblclick","onDoubleClick");Hr("focusin","onFocus");Hr("focusout","onBlur");Hr(r_,"onTransitionEnd");aa("onMouseEnter",["mouseout","mouseover"]);aa("onMouseLeave",["mouseout","mouseover"]);aa("onPointerEnter",["pointerout","pointerover"]);aa("onPointerLeave",["pointerout","pointerover"]);ds("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ds("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ds("onBeforeInput",["compositionend","keypress","textInput","paste"]);ds("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ds("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ds("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qa="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Qa));function Wm(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,jy(i,e,void 0,n),n.currentTarget=null}function a_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;Wm(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;Wm(r,o,c),s=l}}}if(Ac)throw n=ph,Ac=!1,ph=null,n}function Mt(n,e){var t=e[Eh];t===void 0&&(t=e[Eh]=new Set);var i=n+"__bubble";t.has(i)||(o_(e,n,2,!1),t.add(i))}function Wu(n,e,t){var i=0;e&&(i|=4),o_(t,n,i,e)}var ol="_reactListening"+Math.random().toString(36).slice(2);function To(n){if(!n[ol]){n[ol]=!0,pv.forEach(function(t){t!=="selectionchange"&&(tS.has(t)||Wu(t,!1,n),Wu(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[ol]||(e[ol]=!0,Wu("selectionchange",!1,e))}}function o_(n,e,t,i){switch(Wv(e)){case 1:var r=mM;break;case 4:r=gM;break;default:r=Jd}t=r.bind(null,e,t,n),r=void 0,!dh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function Xu(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=es(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}Pv(function(){var c=s,u=qd(t),p=[];e:{var h=s_.get(n);if(h!==void 0){var f=jd,g=n;switch(n){case"keypress":if(ac(t)===0)break e;case"keydown":case"keyup":f=LM;break;case"focusin":g="focus",f=zu;break;case"focusout":g="blur",f=zu;break;case"beforeblur":case"afterblur":f=zu;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Im;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=xM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=DM;break;case t_:case n_:case i_:f=SM;break;case r_:f=FM;break;case"scroll":f=vM;break;case"wheel":f=zM;break;case"copy":case"cut":case"paste":f=EM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Dm}var M=(e&4)!==0,_=!M&&n==="scroll",d=M?h!==null?h+"Capture":null:h;M=[];for(var m=c,y;m!==null;){y=m;var x=y.stateNode;if(y.tag===5&&x!==null&&(y=x,d!==null&&(x=xo(m,d),x!=null&&M.push(Ao(m,x,y)))),_)break;m=m.return}0<M.length&&(h=new f(h,g,null,t,u),p.push({event:h,listeners:M}))}}if(!(e&7)){e:{if(h=n==="mouseover"||n==="pointerover",f=n==="mouseout"||n==="pointerout",h&&t!==fh&&(g=t.relatedTarget||t.fromElement)&&(es(g)||g[or]))break e;if((f||h)&&(h=u.window===u?u:(h=u.ownerDocument)?h.defaultView||h.parentWindow:window,f?(g=t.relatedTarget||t.toElement,f=c,g=g?es(g):null,g!==null&&(_=ps(g),g!==_||g.tag!==5&&g.tag!==6)&&(g=null)):(f=null,g=c),f!==g)){if(M=Im,x="onMouseLeave",d="onMouseEnter",m="mouse",(n==="pointerout"||n==="pointerover")&&(M=Dm,x="onPointerLeave",d="onPointerEnter",m="pointer"),_=f==null?h:Xs(f),y=g==null?h:Xs(g),h=new M(x,m+"leave",f,t,u),h.target=_,h.relatedTarget=y,x=null,es(u)===c&&(M=new M(d,m+"enter",g,t,u),M.target=y,M.relatedTarget=_,x=M),_=x,f&&g)t:{for(M=f,d=g,m=0,y=M;y;y=ys(y))m++;for(y=0,x=d;x;x=ys(x))y++;for(;0<m-y;)M=ys(M),m--;for(;0<y-m;)d=ys(d),y--;for(;m--;){if(M===d||d!==null&&M===d.alternate)break t;M=ys(M),d=ys(d)}M=null}else M=null;f!==null&&Xm(p,h,f,M,!1),g!==null&&_!==null&&Xm(p,_,g,M,!0)}}e:{if(h=c?Xs(c):window,f=h.nodeName&&h.nodeName.toLowerCase(),f==="select"||f==="input"&&h.type==="file")var T=XM;else if(Om(h))if(Zv)T=KM;else{T=qM;var E=YM}else(f=h.nodeName)&&f.toLowerCase()==="input"&&(h.type==="checkbox"||h.type==="radio")&&(T=$M);if(T&&(T=T(n,c))){Kv(p,T,t,u);break e}E&&E(n,h,c),n==="focusout"&&(E=h._wrapperState)&&E.controlled&&h.type==="number"&&ah(h,"number",h.value)}switch(E=c?Xs(c):window,n){case"focusin":(Om(E)||E.contentEditable==="true")&&(Vs=E,_h=c,lo=null);break;case"focusout":lo=_h=Vs=null;break;case"mousedown":xh=!0;break;case"contextmenu":case"mouseup":case"dragend":xh=!1,Gm(p,t,u);break;case"selectionchange":if(QM)break;case"keydown":case"keyup":Gm(p,t,u)}var v;if(tp)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Gs?qv(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(Yv&&t.locale!=="ko"&&(Gs||S!=="onCompositionStart"?S==="onCompositionEnd"&&Gs&&(v=Xv()):(Tr=u,Qd="value"in Tr?Tr.value:Tr.textContent,Gs=!0)),E=Lc(c,S),0<E.length&&(S=new Nm(S,n,null,t,u),p.push({event:S,listeners:E}),v?S.data=v:(v=$v(t),v!==null&&(S.data=v)))),(v=kM?HM(n,t):GM(n,t))&&(c=Lc(c,"onBeforeInput"),0<c.length&&(u=new Nm("onBeforeInput","beforeinput",null,t,u),p.push({event:u,listeners:c}),u.data=v))}a_(p,e)})}function Ao(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Lc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=xo(n,t),s!=null&&i.unshift(Ao(n,s,r)),s=xo(n,e),s!=null&&i.push(Ao(n,s,r))),n=n.return}return i}function ys(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Xm(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=xo(t,s),l!=null&&a.unshift(Ao(t,l,o))):r||(l=xo(t,s),l!=null&&a.push(Ao(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var nS=/\r\n?/g,iS=/\u0000|\uFFFD/g;function Ym(n){return(typeof n=="string"?n:""+n).replace(nS,`
`).replace(iS,"")}function ll(n,e,t){if(e=Ym(e),Ym(n)!==e&&t)throw Error(ve(425))}function Ic(){}var yh=null,Mh=null;function Sh(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var wh=typeof setTimeout=="function"?setTimeout:void 0,rS=typeof clearTimeout=="function"?clearTimeout:void 0,qm=typeof Promise=="function"?Promise:void 0,sS=typeof queueMicrotask=="function"?queueMicrotask:typeof qm<"u"?function(n){return qm.resolve(null).then(n).catch(aS)}:wh;function aS(n){setTimeout(function(){throw n})}function Yu(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),So(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);So(e)}function Nr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function $m(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Sa=Math.random().toString(36).slice(2),Fi="__reactFiber$"+Sa,bo="__reactProps$"+Sa,or="__reactContainer$"+Sa,Eh="__reactEvents$"+Sa,oS="__reactListeners$"+Sa,lS="__reactHandles$"+Sa;function es(n){var e=n[Fi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[or]||t[Fi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=$m(n);n!==null;){if(t=n[Fi])return t;n=$m(n)}return e}n=t,t=n.parentNode}return null}function Yo(n){return n=n[Fi]||n[or],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Xs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(ve(33))}function hu(n){return n[bo]||null}var Th=[],Ys=-1;function Gr(n){return{current:n}}function St(n){0>Ys||(n.current=Th[Ys],Th[Ys]=null,Ys--)}function xt(n,e){Ys++,Th[Ys]=n.current,n.current=e}var Br={},yn=Gr(Br),Hn=Gr(!1),as=Br;function oa(n,e){var t=n.type.contextTypes;if(!t)return Br;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Gn(n){return n=n.childContextTypes,n!=null}function Nc(){St(Hn),St(yn)}function Km(n,e,t){if(yn.current!==Br)throw Error(ve(168));xt(yn,e),xt(Hn,t)}function l_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(ve(108,Yy(n)||"Unknown",r));return Nt({},t,i)}function Dc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Br,as=yn.current,xt(yn,n),xt(Hn,Hn.current),!0}function Zm(n,e,t){var i=n.stateNode;if(!i)throw Error(ve(169));t?(n=l_(n,e,as),i.__reactInternalMemoizedMergedChildContext=n,St(Hn),St(yn),xt(yn,n)):St(Hn),xt(Hn,t)}var Ji=null,du=!1,qu=!1;function c_(n){Ji===null?Ji=[n]:Ji.push(n)}function cS(n){du=!0,c_(n)}function Vr(){if(!qu&&Ji!==null){qu=!0;var n=0,e=pt;try{var t=Ji;for(pt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}Ji=null,du=!1}catch(r){throw Ji!==null&&(Ji=Ji.slice(n+1)),Dv($d,Vr),r}finally{pt=e,qu=!1}}return null}var qs=[],$s=0,Uc=null,Fc=0,ai=[],oi=0,os=null,Qi=1,ji="";function Qr(n,e){qs[$s++]=Fc,qs[$s++]=Uc,Uc=n,Fc=e}function u_(n,e,t){ai[oi++]=Qi,ai[oi++]=ji,ai[oi++]=os,os=n;var i=Qi;n=ji;var r=32-Ti(i)-1;i&=~(1<<r),t+=1;var s=32-Ti(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Qi=1<<32-Ti(e)+r|t<<r|i,ji=s+n}else Qi=1<<s|t<<r|i,ji=n}function ip(n){n.return!==null&&(Qr(n,1),u_(n,1,0))}function rp(n){for(;n===Uc;)Uc=qs[--$s],qs[$s]=null,Fc=qs[--$s],qs[$s]=null;for(;n===os;)os=ai[--oi],ai[oi]=null,ji=ai[--oi],ai[oi]=null,Qi=ai[--oi],ai[oi]=null}var jn=null,Qn=null,At=!1,Si=null;function f_(n,e){var t=ci(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Jm(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,jn=n,Qn=Nr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,jn=n,Qn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=os!==null?{id:Qi,overflow:ji}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=ci(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,jn=n,Qn=null,!0):!1;default:return!1}}function Ah(n){return(n.mode&1)!==0&&(n.flags&128)===0}function bh(n){if(At){var e=Qn;if(e){var t=e;if(!Jm(n,e)){if(Ah(n))throw Error(ve(418));e=Nr(t.nextSibling);var i=jn;e&&Jm(n,e)?f_(i,t):(n.flags=n.flags&-4097|2,At=!1,jn=n)}}else{if(Ah(n))throw Error(ve(418));n.flags=n.flags&-4097|2,At=!1,jn=n}}}function Qm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;jn=n}function cl(n){if(n!==jn)return!1;if(!At)return Qm(n),At=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Sh(n.type,n.memoizedProps)),e&&(e=Qn)){if(Ah(n))throw h_(),Error(ve(418));for(;e;)f_(n,e),e=Nr(e.nextSibling)}if(Qm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(ve(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){Qn=Nr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}Qn=null}}else Qn=jn?Nr(n.stateNode.nextSibling):null;return!0}function h_(){for(var n=Qn;n;)n=Nr(n.nextSibling)}function la(){Qn=jn=null,At=!1}function sp(n){Si===null?Si=[n]:Si.push(n)}var uS=ur.ReactCurrentBatchConfig;function Ia(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(ve(309));var i=t.stateNode}if(!i)throw Error(ve(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(ve(284));if(!t._owner)throw Error(ve(290,n))}return n}function ul(n,e){throw n=Object.prototype.toString.call(e),Error(ve(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function jm(n){var e=n._init;return e(n._payload)}function d_(n){function e(d,m){if(n){var y=d.deletions;y===null?(d.deletions=[m],d.flags|=16):y.push(m)}}function t(d,m){if(!n)return null;for(;m!==null;)e(d,m),m=m.sibling;return null}function i(d,m){for(d=new Map;m!==null;)m.key!==null?d.set(m.key,m):d.set(m.index,m),m=m.sibling;return d}function r(d,m){return d=Or(d,m),d.index=0,d.sibling=null,d}function s(d,m,y){return d.index=y,n?(y=d.alternate,y!==null?(y=y.index,y<m?(d.flags|=2,m):y):(d.flags|=2,m)):(d.flags|=1048576,m)}function a(d){return n&&d.alternate===null&&(d.flags|=2),d}function o(d,m,y,x){return m===null||m.tag!==6?(m=ef(y,d.mode,x),m.return=d,m):(m=r(m,y),m.return=d,m)}function l(d,m,y,x){var T=y.type;return T===Hs?u(d,m,y.props.children,x,y.key):m!==null&&(m.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===xr&&jm(T)===m.type)?(x=r(m,y.props),x.ref=Ia(d,m,y),x.return=d,x):(x=dc(y.type,y.key,y.props,null,d.mode,x),x.ref=Ia(d,m,y),x.return=d,x)}function c(d,m,y,x){return m===null||m.tag!==4||m.stateNode.containerInfo!==y.containerInfo||m.stateNode.implementation!==y.implementation?(m=tf(y,d.mode,x),m.return=d,m):(m=r(m,y.children||[]),m.return=d,m)}function u(d,m,y,x,T){return m===null||m.tag!==7?(m=rs(y,d.mode,x,T),m.return=d,m):(m=r(m,y),m.return=d,m)}function p(d,m,y){if(typeof m=="string"&&m!==""||typeof m=="number")return m=ef(""+m,d.mode,y),m.return=d,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case jo:return y=dc(m.type,m.key,m.props,null,d.mode,y),y.ref=Ia(d,null,m),y.return=d,y;case ks:return m=tf(m,d.mode,y),m.return=d,m;case xr:var x=m._init;return p(d,x(m._payload),y)}if(Za(m)||ba(m))return m=rs(m,d.mode,y,null),m.return=d,m;ul(d,m)}return null}function h(d,m,y,x){var T=m!==null?m.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return T!==null?null:o(d,m,""+y,x);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case jo:return y.key===T?l(d,m,y,x):null;case ks:return y.key===T?c(d,m,y,x):null;case xr:return T=y._init,h(d,m,T(y._payload),x)}if(Za(y)||ba(y))return T!==null?null:u(d,m,y,x,null);ul(d,y)}return null}function f(d,m,y,x,T){if(typeof x=="string"&&x!==""||typeof x=="number")return d=d.get(y)||null,o(m,d,""+x,T);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case jo:return d=d.get(x.key===null?y:x.key)||null,l(m,d,x,T);case ks:return d=d.get(x.key===null?y:x.key)||null,c(m,d,x,T);case xr:var E=x._init;return f(d,m,y,E(x._payload),T)}if(Za(x)||ba(x))return d=d.get(y)||null,u(m,d,x,T,null);ul(m,x)}return null}function g(d,m,y,x){for(var T=null,E=null,v=m,S=m=0,I=null;v!==null&&S<y.length;S++){v.index>S?(I=v,v=null):I=v.sibling;var A=h(d,v,y[S],x);if(A===null){v===null&&(v=I);break}n&&v&&A.alternate===null&&e(d,v),m=s(A,m,S),E===null?T=A:E.sibling=A,E=A,v=I}if(S===y.length)return t(d,v),At&&Qr(d,S),T;if(v===null){for(;S<y.length;S++)v=p(d,y[S],x),v!==null&&(m=s(v,m,S),E===null?T=v:E.sibling=v,E=v);return At&&Qr(d,S),T}for(v=i(d,v);S<y.length;S++)I=f(v,d,S,y[S],x),I!==null&&(n&&I.alternate!==null&&v.delete(I.key===null?S:I.key),m=s(I,m,S),E===null?T=I:E.sibling=I,E=I);return n&&v.forEach(function(w){return e(d,w)}),At&&Qr(d,S),T}function M(d,m,y,x){var T=ba(y);if(typeof T!="function")throw Error(ve(150));if(y=T.call(y),y==null)throw Error(ve(151));for(var E=T=null,v=m,S=m=0,I=null,A=y.next();v!==null&&!A.done;S++,A=y.next()){v.index>S?(I=v,v=null):I=v.sibling;var w=h(d,v,A.value,x);if(w===null){v===null&&(v=I);break}n&&v&&w.alternate===null&&e(d,v),m=s(w,m,S),E===null?T=w:E.sibling=w,E=w,v=I}if(A.done)return t(d,v),At&&Qr(d,S),T;if(v===null){for(;!A.done;S++,A=y.next())A=p(d,A.value,x),A!==null&&(m=s(A,m,S),E===null?T=A:E.sibling=A,E=A);return At&&Qr(d,S),T}for(v=i(d,v);!A.done;S++,A=y.next())A=f(v,d,S,A.value,x),A!==null&&(n&&A.alternate!==null&&v.delete(A.key===null?S:A.key),m=s(A,m,S),E===null?T=A:E.sibling=A,E=A);return n&&v.forEach(function(R){return e(d,R)}),At&&Qr(d,S),T}function _(d,m,y,x){if(typeof y=="object"&&y!==null&&y.type===Hs&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case jo:e:{for(var T=y.key,E=m;E!==null;){if(E.key===T){if(T=y.type,T===Hs){if(E.tag===7){t(d,E.sibling),m=r(E,y.props.children),m.return=d,d=m;break e}}else if(E.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===xr&&jm(T)===E.type){t(d,E.sibling),m=r(E,y.props),m.ref=Ia(d,E,y),m.return=d,d=m;break e}t(d,E);break}else e(d,E);E=E.sibling}y.type===Hs?(m=rs(y.props.children,d.mode,x,y.key),m.return=d,d=m):(x=dc(y.type,y.key,y.props,null,d.mode,x),x.ref=Ia(d,m,y),x.return=d,d=x)}return a(d);case ks:e:{for(E=y.key;m!==null;){if(m.key===E)if(m.tag===4&&m.stateNode.containerInfo===y.containerInfo&&m.stateNode.implementation===y.implementation){t(d,m.sibling),m=r(m,y.children||[]),m.return=d,d=m;break e}else{t(d,m);break}else e(d,m);m=m.sibling}m=tf(y,d.mode,x),m.return=d,d=m}return a(d);case xr:return E=y._init,_(d,m,E(y._payload),x)}if(Za(y))return g(d,m,y,x);if(ba(y))return M(d,m,y,x);ul(d,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,m!==null&&m.tag===6?(t(d,m.sibling),m=r(m,y),m.return=d,d=m):(t(d,m),m=ef(y,d.mode,x),m.return=d,d=m),a(d)):t(d,m)}return _}var ca=d_(!0),p_=d_(!1),Oc=Gr(null),zc=null,Ks=null,ap=null;function op(){ap=Ks=zc=null}function lp(n){var e=Oc.current;St(Oc),n._currentValue=e}function Rh(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function ia(n,e){zc=n,ap=Ks=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(zn=!0),n.firstContext=null)}function fi(n){var e=n._currentValue;if(ap!==n)if(n={context:n,memoizedValue:e,next:null},Ks===null){if(zc===null)throw Error(ve(308));Ks=n,zc.dependencies={lanes:0,firstContext:n}}else Ks=Ks.next=n;return e}var ts=null;function cp(n){ts===null?ts=[n]:ts.push(n)}function m_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,cp(e)):(t.next=r.next,r.next=t),e.interleaved=t,lr(n,i)}function lr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var yr=!1;function up(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function g_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function nr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Dr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,at&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,lr(n,t)}return r=i.interleaved,r===null?(e.next=e,cp(i)):(e.next=r.next,r.next=e),i.interleaved=e,lr(n,t)}function oc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Kd(n,t)}}function e0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Bc(n,e,t,i){var r=n.updateQueue;yr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var u=n.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(s!==null){var p=r.baseState;a=0,u=c=l=null,o=s;do{var h=o.lane,f=o.eventTime;if((i&h)===h){u!==null&&(u=u.next={eventTime:f,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=n,M=o;switch(h=e,f=t,M.tag){case 1:if(g=M.payload,typeof g=="function"){p=g.call(f,p,h);break e}p=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=M.payload,h=typeof g=="function"?g.call(f,p,h):g,h==null)break e;p=Nt({},p,h);break e;case 2:yr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,h=r.effects,h===null?r.effects=[o]:h.push(o))}else f={eventTime:f,lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=f,l=p):u=u.next=f,a|=h;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;h=o,o=h.next,h.next=null,r.lastBaseUpdate=h,r.shared.pending=null}}while(!0);if(u===null&&(l=p),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);cs|=a,n.lanes=a,n.memoizedState=p}}function t0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(ve(191,r));r.call(i)}}}var qo={},ki=Gr(qo),Ro=Gr(qo),Co=Gr(qo);function ns(n){if(n===qo)throw Error(ve(174));return n}function fp(n,e){switch(xt(Co,e),xt(Ro,n),xt(ki,qo),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:lh(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=lh(e,n)}St(ki),xt(ki,e)}function ua(){St(ki),St(Ro),St(Co)}function v_(n){ns(Co.current);var e=ns(ki.current),t=lh(e,n.type);e!==t&&(xt(Ro,n),xt(ki,t))}function hp(n){Ro.current===n&&(St(ki),St(Ro))}var Pt=Gr(0);function kc(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var $u=[];function dp(){for(var n=0;n<$u.length;n++)$u[n]._workInProgressVersionPrimary=null;$u.length=0}var lc=ur.ReactCurrentDispatcher,Ku=ur.ReactCurrentBatchConfig,ls=0,It=null,Wt=null,Qt=null,Hc=!1,co=!1,Po=0,fS=0;function fn(){throw Error(ve(321))}function pp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!bi(n[t],e[t]))return!1;return!0}function mp(n,e,t,i,r,s){if(ls=s,It=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,lc.current=n===null||n.memoizedState===null?mS:gS,n=t(i,r),co){s=0;do{if(co=!1,Po=0,25<=s)throw Error(ve(301));s+=1,Qt=Wt=null,e.updateQueue=null,lc.current=vS,n=t(i,r)}while(co)}if(lc.current=Gc,e=Wt!==null&&Wt.next!==null,ls=0,Qt=Wt=It=null,Hc=!1,e)throw Error(ve(300));return n}function gp(){var n=Po!==0;return Po=0,n}function Di(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qt===null?It.memoizedState=Qt=n:Qt=Qt.next=n,Qt}function hi(){if(Wt===null){var n=It.alternate;n=n!==null?n.memoizedState:null}else n=Wt.next;var e=Qt===null?It.memoizedState:Qt.next;if(e!==null)Qt=e,Wt=n;else{if(n===null)throw Error(ve(310));Wt=n,n={memoizedState:Wt.memoizedState,baseState:Wt.baseState,baseQueue:Wt.baseQueue,queue:Wt.queue,next:null},Qt===null?It.memoizedState=Qt=n:Qt=Qt.next=n}return Qt}function Lo(n,e){return typeof e=="function"?e(n):e}function Zu(n){var e=hi(),t=e.queue;if(t===null)throw Error(ve(311));t.lastRenderedReducer=n;var i=Wt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var u=c.lane;if((ls&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var p={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=p,a=i):l=l.next=p,It.lanes|=u,cs|=u}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,bi(i,e.memoizedState)||(zn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,It.lanes|=s,cs|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Ju(n){var e=hi(),t=e.queue;if(t===null)throw Error(ve(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);bi(s,e.memoizedState)||(zn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function __(){}function x_(n,e){var t=It,i=hi(),r=e(),s=!bi(i.memoizedState,r);if(s&&(i.memoizedState=r,zn=!0),i=i.queue,vp(S_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||Qt!==null&&Qt.memoizedState.tag&1){if(t.flags|=2048,Io(9,M_.bind(null,t,i,r,e),void 0,null),jt===null)throw Error(ve(349));ls&30||y_(t,e,r)}return r}function y_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=It.updateQueue,e===null?(e={lastEffect:null,stores:null},It.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function M_(n,e,t,i){e.value=t,e.getSnapshot=i,w_(e)&&E_(n)}function S_(n,e,t){return t(function(){w_(e)&&E_(n)})}function w_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!bi(n,t)}catch{return!0}}function E_(n){var e=lr(n,1);e!==null&&Ai(e,n,1,-1)}function n0(n){var e=Di();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Lo,lastRenderedState:n},e.queue=n,n=n.dispatch=pS.bind(null,It,n),[e.memoizedState,n]}function Io(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=It.updateQueue,e===null?(e={lastEffect:null,stores:null},It.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function T_(){return hi().memoizedState}function cc(n,e,t,i){var r=Di();It.flags|=n,r.memoizedState=Io(1|e,t,void 0,i===void 0?null:i)}function pu(n,e,t,i){var r=hi();i=i===void 0?null:i;var s=void 0;if(Wt!==null){var a=Wt.memoizedState;if(s=a.destroy,i!==null&&pp(i,a.deps)){r.memoizedState=Io(e,t,s,i);return}}It.flags|=n,r.memoizedState=Io(1|e,t,s,i)}function i0(n,e){return cc(8390656,8,n,e)}function vp(n,e){return pu(2048,8,n,e)}function A_(n,e){return pu(4,2,n,e)}function b_(n,e){return pu(4,4,n,e)}function R_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function C_(n,e,t){return t=t!=null?t.concat([n]):null,pu(4,4,R_.bind(null,e,n),t)}function _p(){}function P_(n,e){var t=hi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&pp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function L_(n,e){var t=hi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&pp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function I_(n,e,t){return ls&21?(bi(t,e)||(t=Ov(),It.lanes|=t,cs|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,zn=!0),n.memoizedState=t)}function hS(n,e){var t=pt;pt=t!==0&&4>t?t:4,n(!0);var i=Ku.transition;Ku.transition={};try{n(!1),e()}finally{pt=t,Ku.transition=i}}function N_(){return hi().memoizedState}function dS(n,e,t){var i=Fr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},D_(n))U_(e,t);else if(t=m_(n,e,t,i),t!==null){var r=Cn();Ai(t,n,i,r),F_(t,e,i)}}function pS(n,e,t){var i=Fr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(D_(n))U_(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,bi(o,a)){var l=e.interleaved;l===null?(r.next=r,cp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=m_(n,e,r,i),t!==null&&(r=Cn(),Ai(t,n,i,r),F_(t,e,i))}}function D_(n){var e=n.alternate;return n===It||e!==null&&e===It}function U_(n,e){co=Hc=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function F_(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Kd(n,t)}}var Gc={readContext:fi,useCallback:fn,useContext:fn,useEffect:fn,useImperativeHandle:fn,useInsertionEffect:fn,useLayoutEffect:fn,useMemo:fn,useReducer:fn,useRef:fn,useState:fn,useDebugValue:fn,useDeferredValue:fn,useTransition:fn,useMutableSource:fn,useSyncExternalStore:fn,useId:fn,unstable_isNewReconciler:!1},mS={readContext:fi,useCallback:function(n,e){return Di().memoizedState=[n,e===void 0?null:e],n},useContext:fi,useEffect:i0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,cc(4194308,4,R_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return cc(4194308,4,n,e)},useInsertionEffect:function(n,e){return cc(4,2,n,e)},useMemo:function(n,e){var t=Di();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Di();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=dS.bind(null,It,n),[i.memoizedState,n]},useRef:function(n){var e=Di();return n={current:n},e.memoizedState=n},useState:n0,useDebugValue:_p,useDeferredValue:function(n){return Di().memoizedState=n},useTransition:function(){var n=n0(!1),e=n[0];return n=hS.bind(null,n[1]),Di().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=It,r=Di();if(At){if(t===void 0)throw Error(ve(407));t=t()}else{if(t=e(),jt===null)throw Error(ve(349));ls&30||y_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,i0(S_.bind(null,i,s,n),[n]),i.flags|=2048,Io(9,M_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Di(),e=jt.identifierPrefix;if(At){var t=ji,i=Qi;t=(i&~(1<<32-Ti(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Po++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=fS++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},gS={readContext:fi,useCallback:P_,useContext:fi,useEffect:vp,useImperativeHandle:C_,useInsertionEffect:A_,useLayoutEffect:b_,useMemo:L_,useReducer:Zu,useRef:T_,useState:function(){return Zu(Lo)},useDebugValue:_p,useDeferredValue:function(n){var e=hi();return I_(e,Wt.memoizedState,n)},useTransition:function(){var n=Zu(Lo)[0],e=hi().memoizedState;return[n,e]},useMutableSource:__,useSyncExternalStore:x_,useId:N_,unstable_isNewReconciler:!1},vS={readContext:fi,useCallback:P_,useContext:fi,useEffect:vp,useImperativeHandle:C_,useInsertionEffect:A_,useLayoutEffect:b_,useMemo:L_,useReducer:Ju,useRef:T_,useState:function(){return Ju(Lo)},useDebugValue:_p,useDeferredValue:function(n){var e=hi();return Wt===null?e.memoizedState=n:I_(e,Wt.memoizedState,n)},useTransition:function(){var n=Ju(Lo)[0],e=hi().memoizedState;return[n,e]},useMutableSource:__,useSyncExternalStore:x_,useId:N_,unstable_isNewReconciler:!1};function yi(n,e){if(n&&n.defaultProps){e=Nt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Ch(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Nt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var mu={isMounted:function(n){return(n=n._reactInternals)?ps(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Cn(),r=Fr(n),s=nr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Dr(n,s,r),e!==null&&(Ai(e,n,r,i),oc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Cn(),r=Fr(n),s=nr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Dr(n,s,r),e!==null&&(Ai(e,n,r,i),oc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Cn(),i=Fr(n),r=nr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Dr(n,r,i),e!==null&&(Ai(e,n,i,t),oc(e,n,i))}};function r0(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Eo(t,i)||!Eo(r,s):!0}function O_(n,e,t){var i=!1,r=Br,s=e.contextType;return typeof s=="object"&&s!==null?s=fi(s):(r=Gn(e)?as:yn.current,i=e.contextTypes,s=(i=i!=null)?oa(n,r):Br),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=mu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function s0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&mu.enqueueReplaceState(e,e.state,null)}function Ph(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},up(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=fi(s):(s=Gn(e)?as:yn.current,r.context=oa(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Ch(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&mu.enqueueReplaceState(r,r.state,null),Bc(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function fa(n,e){try{var t="",i=e;do t+=Xy(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Qu(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Lh(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var _S=typeof WeakMap=="function"?WeakMap:Map;function z_(n,e,t){t=nr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Wc||(Wc=!0,Hh=i),Lh(n,e)},t}function B_(n,e,t){t=nr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Lh(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Lh(n,e),typeof i!="function"&&(Ur===null?Ur=new Set([this]):Ur.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function a0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new _S;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=IS.bind(null,n,e,t),e.then(n,n))}function o0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function l0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=nr(-1,1),e.tag=2,Dr(t,e,1))),t.lanes|=1),n)}var xS=ur.ReactCurrentOwner,zn=!1;function An(n,e,t,i){e.child=n===null?p_(e,null,t,i):ca(e,n.child,t,i)}function c0(n,e,t,i,r){t=t.render;var s=e.ref;return ia(e,r),i=mp(n,e,t,i,s,r),t=gp(),n!==null&&!zn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,cr(n,e,r)):(At&&t&&ip(e),e.flags|=1,An(n,e,i,r),e.child)}function u0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Ap(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,k_(n,e,s,i,r)):(n=dc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:Eo,t(a,i)&&n.ref===e.ref)return cr(n,e,r)}return e.flags|=1,n=Or(s,i),n.ref=e.ref,n.return=e,e.child=n}function k_(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Eo(s,i)&&n.ref===e.ref)if(zn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(zn=!0);else return e.lanes=n.lanes,cr(n,e,r)}return Ih(n,e,t,i,r)}function H_(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},xt(Js,$n),$n|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,xt(Js,$n),$n|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,xt(Js,$n),$n|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,xt(Js,$n),$n|=i;return An(n,e,r,t),e.child}function G_(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Ih(n,e,t,i,r){var s=Gn(t)?as:yn.current;return s=oa(e,s),ia(e,r),t=mp(n,e,t,i,s,r),i=gp(),n!==null&&!zn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,cr(n,e,r)):(At&&i&&ip(e),e.flags|=1,An(n,e,t,r),e.child)}function f0(n,e,t,i,r){if(Gn(t)){var s=!0;Dc(e)}else s=!1;if(ia(e,r),e.stateNode===null)uc(n,e),O_(e,t,i),Ph(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=t.contextType;typeof c=="object"&&c!==null?c=fi(c):(c=Gn(t)?as:yn.current,c=oa(e,c));var u=t.getDerivedStateFromProps,p=typeof u=="function"||typeof a.getSnapshotBeforeUpdate=="function";p||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&s0(e,a,i,c),yr=!1;var h=e.memoizedState;a.state=h,Bc(e,i,a,r),l=e.memoizedState,o!==i||h!==l||Hn.current||yr?(typeof u=="function"&&(Ch(e,t,u,i),l=e.memoizedState),(o=yr||r0(e,t,o,i,h,l,c))?(p||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,g_(n,e),o=e.memoizedProps,c=e.type===e.elementType?o:yi(e.type,o),a.props=c,p=e.pendingProps,h=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=fi(l):(l=Gn(t)?as:yn.current,l=oa(e,l));var f=t.getDerivedStateFromProps;(u=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==p||h!==l)&&s0(e,a,i,l),yr=!1,h=e.memoizedState,a.state=h,Bc(e,i,a,r);var g=e.memoizedState;o!==p||h!==g||Hn.current||yr?(typeof f=="function"&&(Ch(e,t,f,i),g=e.memoizedState),(c=yr||r0(e,t,c,i,h,g,l)||!1)?(u||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&h===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&h===n.memoizedState||(e.flags|=1024),i=!1)}return Nh(n,e,t,i,s,r)}function Nh(n,e,t,i,r,s){G_(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&Zm(e,t,!1),cr(n,e,s);i=e.stateNode,xS.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=ca(e,n.child,null,s),e.child=ca(e,null,o,s)):An(n,e,o,s),e.memoizedState=i.state,r&&Zm(e,t,!0),e.child}function V_(n){var e=n.stateNode;e.pendingContext?Km(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Km(n,e.context,!1),fp(n,e.containerInfo)}function h0(n,e,t,i,r){return la(),sp(r),e.flags|=256,An(n,e,t,i),e.child}var Dh={dehydrated:null,treeContext:null,retryLane:0};function Uh(n){return{baseLanes:n,cachePool:null,transitions:null}}function W_(n,e,t){var i=e.pendingProps,r=Pt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),xt(Pt,r&1),n===null)return bh(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=_u(a,i,0,null),n=rs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=Uh(t),e.memoizedState=Dh,n):xp(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return yS(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Or(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Or(o,s):(s=rs(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?Uh(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=Dh,i}return s=n.child,n=s.sibling,i=Or(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function xp(n,e){return e=_u({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function fl(n,e,t,i){return i!==null&&sp(i),ca(e,n.child,null,t),n=xp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function yS(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=Qu(Error(ve(422))),fl(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=_u({mode:"visible",children:i.children},r,0,null),s=rs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ca(e,n.child,null,a),e.child.memoizedState=Uh(a),e.memoizedState=Dh,s);if(!(e.mode&1))return fl(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(ve(419)),i=Qu(s,i,void 0),fl(n,e,a,i)}if(o=(a&n.childLanes)!==0,zn||o){if(i=jt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,lr(n,r),Ai(i,n,r,-1))}return Tp(),i=Qu(Error(ve(421))),fl(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=NS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,Qn=Nr(r.nextSibling),jn=e,At=!0,Si=null,n!==null&&(ai[oi++]=Qi,ai[oi++]=ji,ai[oi++]=os,Qi=n.id,ji=n.overflow,os=e),e=xp(e,i.children),e.flags|=4096,e)}function d0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Rh(n.return,e,t)}function ju(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function X_(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(An(n,e,i.children,t),i=Pt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&d0(n,t,e);else if(n.tag===19)d0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(xt(Pt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&kc(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),ju(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&kc(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}ju(e,!0,t,null,s);break;case"together":ju(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function uc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function cr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),cs|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(ve(153));if(e.child!==null){for(n=e.child,t=Or(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Or(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function MS(n,e,t){switch(e.tag){case 3:V_(e),la();break;case 5:v_(e);break;case 1:Gn(e.type)&&Dc(e);break;case 4:fp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;xt(Oc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(xt(Pt,Pt.current&1),e.flags|=128,null):t&e.child.childLanes?W_(n,e,t):(xt(Pt,Pt.current&1),n=cr(n,e,t),n!==null?n.sibling:null);xt(Pt,Pt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return X_(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),xt(Pt,Pt.current),i)break;return null;case 22:case 23:return e.lanes=0,H_(n,e,t)}return cr(n,e,t)}var Y_,Fh,q_,$_;Y_=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Fh=function(){};q_=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ns(ki.current);var s=null;switch(t){case"input":r=rh(n,r),i=rh(n,i),s=[];break;case"select":r=Nt({},r,{value:void 0}),i=Nt({},i,{value:void 0}),s=[];break;case"textarea":r=oh(n,r),i=oh(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Ic)}ch(t,i);var a;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(vo.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(vo.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Mt("scroll",n),s||o===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};$_=function(n,e,t,i){t!==i&&(e.flags|=4)};function Na(n,e){if(!At)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function hn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function SS(n,e,t){var i=e.pendingProps;switch(rp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return hn(e),null;case 1:return Gn(e.type)&&Nc(),hn(e),null;case 3:return i=e.stateNode,ua(),St(Hn),St(yn),dp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(cl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Si!==null&&(Wh(Si),Si=null))),Fh(n,e),hn(e),null;case 5:hp(e);var r=ns(Co.current);if(t=e.type,n!==null&&e.stateNode!=null)q_(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ve(166));return hn(e),null}if(n=ns(ki.current),cl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Fi]=e,i[bo]=s,n=(e.mode&1)!==0,t){case"dialog":Mt("cancel",i),Mt("close",i);break;case"iframe":case"object":case"embed":Mt("load",i);break;case"video":case"audio":for(r=0;r<Qa.length;r++)Mt(Qa[r],i);break;case"source":Mt("error",i);break;case"img":case"image":case"link":Mt("error",i),Mt("load",i);break;case"details":Mt("toggle",i);break;case"input":Sm(i,s),Mt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Mt("invalid",i);break;case"textarea":Em(i,s),Mt("invalid",i)}ch(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&ll(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&ll(i.textContent,o,n),r=["children",""+o]):vo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Mt("scroll",i)}switch(t){case"input":el(i),wm(i,s,!0);break;case"textarea":el(i),Tm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Ic)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Sv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[Fi]=e,n[bo]=i,Y_(n,e,!1,!1),e.stateNode=n;e:{switch(a=uh(t,i),t){case"dialog":Mt("cancel",n),Mt("close",n),r=i;break;case"iframe":case"object":case"embed":Mt("load",n),r=i;break;case"video":case"audio":for(r=0;r<Qa.length;r++)Mt(Qa[r],n);r=i;break;case"source":Mt("error",n),r=i;break;case"img":case"image":case"link":Mt("error",n),Mt("load",n),r=i;break;case"details":Mt("toggle",n),r=i;break;case"input":Sm(n,i),r=rh(n,i),Mt("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Nt({},i,{value:void 0}),Mt("invalid",n);break;case"textarea":Em(n,i),r=oh(n,i),Mt("invalid",n);break;default:r=i}ch(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?Tv(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&wv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&_o(n,l):typeof l=="number"&&_o(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(vo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Mt("scroll",n):l!=null&&Vd(n,s,l,a))}switch(t){case"input":el(n),wm(n,i,!1);break;case"textarea":el(n),Tm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+zr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?js(n,!!i.multiple,s,!1):i.defaultValue!=null&&js(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=Ic)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return hn(e),null;case 6:if(n&&e.stateNode!=null)$_(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ve(166));if(t=ns(Co.current),ns(ki.current),cl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Fi]=e,(s=i.nodeValue!==t)&&(n=jn,n!==null))switch(n.tag){case 3:ll(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ll(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Fi]=e,e.stateNode=i}return hn(e),null;case 13:if(St(Pt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(At&&Qn!==null&&e.mode&1&&!(e.flags&128))h_(),la(),e.flags|=98560,s=!1;else if(s=cl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(ve(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(ve(317));s[Fi]=e}else la(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;hn(e),s=!1}else Si!==null&&(Wh(Si),Si=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Pt.current&1?Xt===0&&(Xt=3):Tp())),e.updateQueue!==null&&(e.flags|=4),hn(e),null);case 4:return ua(),Fh(n,e),n===null&&To(e.stateNode.containerInfo),hn(e),null;case 10:return lp(e.type._context),hn(e),null;case 17:return Gn(e.type)&&Nc(),hn(e),null;case 19:if(St(Pt),s=e.memoizedState,s===null)return hn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Na(s,!1);else{if(Xt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=kc(n),a!==null){for(e.flags|=128,Na(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return xt(Pt,Pt.current&1|2),e.child}n=n.sibling}s.tail!==null&&Ot()>ha&&(e.flags|=128,i=!0,Na(s,!1),e.lanes=4194304)}else{if(!i)if(n=kc(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Na(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!At)return hn(e),null}else 2*Ot()-s.renderingStartTime>ha&&t!==1073741824&&(e.flags|=128,i=!0,Na(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Ot(),e.sibling=null,t=Pt.current,xt(Pt,i?t&1|2:t&1),e):(hn(e),null);case 22:case 23:return Ep(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?$n&1073741824&&(hn(e),e.subtreeFlags&6&&(e.flags|=8192)):hn(e),null;case 24:return null;case 25:return null}throw Error(ve(156,e.tag))}function wS(n,e){switch(rp(e),e.tag){case 1:return Gn(e.type)&&Nc(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ua(),St(Hn),St(yn),dp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return hp(e),null;case 13:if(St(Pt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(ve(340));la()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return St(Pt),null;case 4:return ua(),null;case 10:return lp(e.type._context),null;case 22:case 23:return Ep(),null;case 24:return null;default:return null}}var hl=!1,mn=!1,ES=typeof WeakSet=="function"?WeakSet:Set,Le=null;function Zs(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Dt(n,e,i)}else t.current=null}function Oh(n,e,t){try{t()}catch(i){Dt(n,e,i)}}var p0=!1;function TS(n,e){if(yh=Cc,n=jv(),np(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,c=0,u=0,p=n,h=null;t:for(;;){for(var f;p!==t||r!==0&&p.nodeType!==3||(o=a+r),p!==s||i!==0&&p.nodeType!==3||(l=a+i),p.nodeType===3&&(a+=p.nodeValue.length),(f=p.firstChild)!==null;)h=p,p=f;for(;;){if(p===n)break t;if(h===t&&++c===r&&(o=a),h===s&&++u===i&&(l=a),(f=p.nextSibling)!==null)break;p=h,h=p.parentNode}p=f}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Mh={focusedElem:n,selectionRange:t},Cc=!1,Le=e;Le!==null;)if(e=Le,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Le=n;else for(;Le!==null;){e=Le;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var M=g.memoizedProps,_=g.memoizedState,d=e.stateNode,m=d.getSnapshotBeforeUpdate(e.elementType===e.type?M:yi(e.type,M),_);d.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ve(163))}}catch(x){Dt(e,e.return,x)}if(n=e.sibling,n!==null){n.return=e.return,Le=n;break}Le=e.return}return g=p0,p0=!1,g}function uo(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&Oh(e,t,s)}r=r.next}while(r!==i)}}function gu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function zh(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function K_(n){var e=n.alternate;e!==null&&(n.alternate=null,K_(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Fi],delete e[bo],delete e[Eh],delete e[oS],delete e[lS])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Z_(n){return n.tag===5||n.tag===3||n.tag===4}function m0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Z_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Bh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ic));else if(i!==4&&(n=n.child,n!==null))for(Bh(n,e,t),n=n.sibling;n!==null;)Bh(n,e,t),n=n.sibling}function kh(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(kh(n,e,t),n=n.sibling;n!==null;)kh(n,e,t),n=n.sibling}var rn=null,Mi=!1;function dr(n,e,t){for(t=t.child;t!==null;)J_(n,e,t),t=t.sibling}function J_(n,e,t){if(Bi&&typeof Bi.onCommitFiberUnmount=="function")try{Bi.onCommitFiberUnmount(lu,t)}catch{}switch(t.tag){case 5:mn||Zs(t,e);case 6:var i=rn,r=Mi;rn=null,dr(n,e,t),rn=i,Mi=r,rn!==null&&(Mi?(n=rn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):rn.removeChild(t.stateNode));break;case 18:rn!==null&&(Mi?(n=rn,t=t.stateNode,n.nodeType===8?Yu(n.parentNode,t):n.nodeType===1&&Yu(n,t),So(n)):Yu(rn,t.stateNode));break;case 4:i=rn,r=Mi,rn=t.stateNode.containerInfo,Mi=!0,dr(n,e,t),rn=i,Mi=r;break;case 0:case 11:case 14:case 15:if(!mn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Oh(t,e,a),r=r.next}while(r!==i)}dr(n,e,t);break;case 1:if(!mn&&(Zs(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Dt(t,e,o)}dr(n,e,t);break;case 21:dr(n,e,t);break;case 22:t.mode&1?(mn=(i=mn)||t.memoizedState!==null,dr(n,e,t),mn=i):dr(n,e,t);break;default:dr(n,e,t)}}function g0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new ES),e.forEach(function(i){var r=DS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function gi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:rn=o.stateNode,Mi=!1;break e;case 3:rn=o.stateNode.containerInfo,Mi=!0;break e;case 4:rn=o.stateNode.containerInfo,Mi=!0;break e}o=o.return}if(rn===null)throw Error(ve(160));J_(s,a,r),rn=null,Mi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Dt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Q_(e,n),e=e.sibling}function Q_(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(gi(e,n),Li(n),i&4){try{uo(3,n,n.return),gu(3,n)}catch(M){Dt(n,n.return,M)}try{uo(5,n,n.return)}catch(M){Dt(n,n.return,M)}}break;case 1:gi(e,n),Li(n),i&512&&t!==null&&Zs(t,t.return);break;case 5:if(gi(e,n),Li(n),i&512&&t!==null&&Zs(t,t.return),n.flags&32){var r=n.stateNode;try{_o(r,"")}catch(M){Dt(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&yv(r,s),uh(o,a);var c=uh(o,s);for(a=0;a<l.length;a+=2){var u=l[a],p=l[a+1];u==="style"?Tv(r,p):u==="dangerouslySetInnerHTML"?wv(r,p):u==="children"?_o(r,p):Vd(r,u,p,c)}switch(o){case"input":sh(r,s);break;case"textarea":Mv(r,s);break;case"select":var h=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var f=s.value;f!=null?js(r,!!s.multiple,f,!1):h!==!!s.multiple&&(s.defaultValue!=null?js(r,!!s.multiple,s.defaultValue,!0):js(r,!!s.multiple,s.multiple?[]:"",!1))}r[bo]=s}catch(M){Dt(n,n.return,M)}}break;case 6:if(gi(e,n),Li(n),i&4){if(n.stateNode===null)throw Error(ve(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){Dt(n,n.return,M)}}break;case 3:if(gi(e,n),Li(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{So(e.containerInfo)}catch(M){Dt(n,n.return,M)}break;case 4:gi(e,n),Li(n);break;case 13:gi(e,n),Li(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Sp=Ot())),i&4&&g0(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(mn=(c=mn)||u,gi(e,n),mn=c):gi(e,n),Li(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(Le=n,u=n.child;u!==null;){for(p=Le=u;Le!==null;){switch(h=Le,f=h.child,h.tag){case 0:case 11:case 14:case 15:uo(4,h,h.return);break;case 1:Zs(h,h.return);var g=h.stateNode;if(typeof g.componentWillUnmount=="function"){i=h,t=h.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(M){Dt(i,t,M)}}break;case 5:Zs(h,h.return);break;case 22:if(h.memoizedState!==null){_0(p);continue}}f!==null?(f.return=h,Le=f):_0(p)}u=u.sibling}e:for(u=null,p=n;;){if(p.tag===5){if(u===null){u=p;try{r=p.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=p.stateNode,l=p.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Ev("display",a))}catch(M){Dt(n,n.return,M)}}}else if(p.tag===6){if(u===null)try{p.stateNode.nodeValue=c?"":p.memoizedProps}catch(M){Dt(n,n.return,M)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===n)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===n)break e;for(;p.sibling===null;){if(p.return===null||p.return===n)break e;u===p&&(u=null),p=p.return}u===p&&(u=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:gi(e,n),Li(n),i&4&&g0(n);break;case 21:break;default:gi(e,n),Li(n)}}function Li(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Z_(t)){var i=t;break e}t=t.return}throw Error(ve(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(_o(r,""),i.flags&=-33);var s=m0(n);kh(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=m0(n);Bh(n,o,a);break;default:throw Error(ve(161))}}catch(l){Dt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function AS(n,e,t){Le=n,j_(n)}function j_(n,e,t){for(var i=(n.mode&1)!==0;Le!==null;){var r=Le,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||hl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||mn;o=hl;var c=mn;if(hl=a,(mn=l)&&!c)for(Le=r;Le!==null;)a=Le,l=a.child,a.tag===22&&a.memoizedState!==null?x0(r):l!==null?(l.return=a,Le=l):x0(r);for(;s!==null;)Le=s,j_(s),s=s.sibling;Le=r,hl=o,mn=c}v0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Le=s):v0(n)}}function v0(n){for(;Le!==null;){var e=Le;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:mn||gu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!mn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:yi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&t0(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}t0(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var p=u.dehydrated;p!==null&&So(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ve(163))}mn||e.flags&512&&zh(e)}catch(h){Dt(e,e.return,h)}}if(e===n){Le=null;break}if(t=e.sibling,t!==null){t.return=e.return,Le=t;break}Le=e.return}}function _0(n){for(;Le!==null;){var e=Le;if(e===n){Le=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Le=t;break}Le=e.return}}function x0(n){for(;Le!==null;){var e=Le;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{gu(4,e)}catch(l){Dt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Dt(e,r,l)}}var s=e.return;try{zh(e)}catch(l){Dt(e,s,l)}break;case 5:var a=e.return;try{zh(e)}catch(l){Dt(e,a,l)}}}catch(l){Dt(e,e.return,l)}if(e===n){Le=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Le=o;break}Le=e.return}}var bS=Math.ceil,Vc=ur.ReactCurrentDispatcher,yp=ur.ReactCurrentOwner,ui=ur.ReactCurrentBatchConfig,at=0,jt=null,Vt=null,an=0,$n=0,Js=Gr(0),Xt=0,No=null,cs=0,vu=0,Mp=0,fo=null,Fn=null,Sp=0,ha=1/0,Zi=null,Wc=!1,Hh=null,Ur=null,dl=!1,Ar=null,Xc=0,ho=0,Gh=null,fc=-1,hc=0;function Cn(){return at&6?Ot():fc!==-1?fc:fc=Ot()}function Fr(n){return n.mode&1?at&2&&an!==0?an&-an:uS.transition!==null?(hc===0&&(hc=Ov()),hc):(n=pt,n!==0||(n=window.event,n=n===void 0?16:Wv(n.type)),n):1}function Ai(n,e,t,i){if(50<ho)throw ho=0,Gh=null,Error(ve(185));Wo(n,t,i),(!(at&2)||n!==jt)&&(n===jt&&(!(at&2)&&(vu|=t),Xt===4&&wr(n,an)),Vn(n,i),t===1&&at===0&&!(e.mode&1)&&(ha=Ot()+500,du&&Vr()))}function Vn(n,e){var t=n.callbackNode;uM(n,e);var i=Rc(n,n===jt?an:0);if(i===0)t!==null&&Rm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Rm(t),e===1)n.tag===0?cS(y0.bind(null,n)):c_(y0.bind(null,n)),sS(function(){!(at&6)&&Vr()}),t=null;else{switch(zv(i)){case 1:t=$d;break;case 4:t=Uv;break;case 16:t=bc;break;case 536870912:t=Fv;break;default:t=bc}t=ox(t,ex.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function ex(n,e){if(fc=-1,hc=0,at&6)throw Error(ve(327));var t=n.callbackNode;if(ra()&&n.callbackNode!==t)return null;var i=Rc(n,n===jt?an:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Yc(n,i);else{e=i;var r=at;at|=2;var s=nx();(jt!==n||an!==e)&&(Zi=null,ha=Ot()+500,is(n,e));do try{PS();break}catch(o){tx(n,o)}while(!0);op(),Vc.current=s,at=r,Vt!==null?e=0:(jt=null,an=0,e=Xt)}if(e!==0){if(e===2&&(r=mh(n),r!==0&&(i=r,e=Vh(n,r))),e===1)throw t=No,is(n,0),wr(n,i),Vn(n,Ot()),t;if(e===6)wr(n,i);else{if(r=n.current.alternate,!(i&30)&&!RS(r)&&(e=Yc(n,i),e===2&&(s=mh(n),s!==0&&(i=s,e=Vh(n,s))),e===1))throw t=No,is(n,0),wr(n,i),Vn(n,Ot()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(ve(345));case 2:jr(n,Fn,Zi);break;case 3:if(wr(n,i),(i&130023424)===i&&(e=Sp+500-Ot(),10<e)){if(Rc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Cn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=wh(jr.bind(null,n,Fn,Zi),e);break}jr(n,Fn,Zi);break;case 4:if(wr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-Ti(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Ot()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*bS(i/1960))-i,10<i){n.timeoutHandle=wh(jr.bind(null,n,Fn,Zi),i);break}jr(n,Fn,Zi);break;case 5:jr(n,Fn,Zi);break;default:throw Error(ve(329))}}}return Vn(n,Ot()),n.callbackNode===t?ex.bind(null,n):null}function Vh(n,e){var t=fo;return n.current.memoizedState.isDehydrated&&(is(n,e).flags|=256),n=Yc(n,e),n!==2&&(e=Fn,Fn=t,e!==null&&Wh(e)),n}function Wh(n){Fn===null?Fn=n:Fn.push.apply(Fn,n)}function RS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!bi(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function wr(n,e){for(e&=~Mp,e&=~vu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ti(e),i=1<<t;n[t]=-1,e&=~i}}function y0(n){if(at&6)throw Error(ve(327));ra();var e=Rc(n,0);if(!(e&1))return Vn(n,Ot()),null;var t=Yc(n,e);if(n.tag!==0&&t===2){var i=mh(n);i!==0&&(e=i,t=Vh(n,i))}if(t===1)throw t=No,is(n,0),wr(n,e),Vn(n,Ot()),t;if(t===6)throw Error(ve(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,jr(n,Fn,Zi),Vn(n,Ot()),null}function wp(n,e){var t=at;at|=1;try{return n(e)}finally{at=t,at===0&&(ha=Ot()+500,du&&Vr())}}function us(n){Ar!==null&&Ar.tag===0&&!(at&6)&&ra();var e=at;at|=1;var t=ui.transition,i=pt;try{if(ui.transition=null,pt=1,n)return n()}finally{pt=i,ui.transition=t,at=e,!(at&6)&&Vr()}}function Ep(){$n=Js.current,St(Js)}function is(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,rS(t)),Vt!==null)for(t=Vt.return;t!==null;){var i=t;switch(rp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Nc();break;case 3:ua(),St(Hn),St(yn),dp();break;case 5:hp(i);break;case 4:ua();break;case 13:St(Pt);break;case 19:St(Pt);break;case 10:lp(i.type._context);break;case 22:case 23:Ep()}t=t.return}if(jt=n,Vt=n=Or(n.current,null),an=$n=e,Xt=0,No=null,Mp=vu=cs=0,Fn=fo=null,ts!==null){for(e=0;e<ts.length;e++)if(t=ts[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}ts=null}return n}function tx(n,e){do{var t=Vt;try{if(op(),lc.current=Gc,Hc){for(var i=It.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Hc=!1}if(ls=0,Qt=Wt=It=null,co=!1,Po=0,yp.current=null,t===null||t.return===null){Xt=1,No=e,Vt=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=an,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=o,p=u.tag;if(!(u.mode&1)&&(p===0||p===11||p===15)){var h=u.alternate;h?(u.updateQueue=h.updateQueue,u.memoizedState=h.memoizedState,u.lanes=h.lanes):(u.updateQueue=null,u.memoizedState=null)}var f=o0(a);if(f!==null){f.flags&=-257,l0(f,a,o,s,e),f.mode&1&&a0(s,c,e),e=f,l=c;var g=e.updateQueue;if(g===null){var M=new Set;M.add(l),e.updateQueue=M}else g.add(l);break e}else{if(!(e&1)){a0(s,c,e),Tp();break e}l=Error(ve(426))}}else if(At&&o.mode&1){var _=o0(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),l0(_,a,o,s,e),sp(fa(l,o));break e}}s=l=fa(l,o),Xt!==4&&(Xt=2),fo===null?fo=[s]:fo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=z_(s,l,e);e0(s,d);break e;case 1:o=l;var m=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof m.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(Ur===null||!Ur.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var x=B_(s,o,e);e0(s,x);break e}}s=s.return}while(s!==null)}rx(t)}catch(T){e=T,Vt===t&&t!==null&&(Vt=t=t.return);continue}break}while(!0)}function nx(){var n=Vc.current;return Vc.current=Gc,n===null?Gc:n}function Tp(){(Xt===0||Xt===3||Xt===2)&&(Xt=4),jt===null||!(cs&268435455)&&!(vu&268435455)||wr(jt,an)}function Yc(n,e){var t=at;at|=2;var i=nx();(jt!==n||an!==e)&&(Zi=null,is(n,e));do try{CS();break}catch(r){tx(n,r)}while(!0);if(op(),at=t,Vc.current=i,Vt!==null)throw Error(ve(261));return jt=null,an=0,Xt}function CS(){for(;Vt!==null;)ix(Vt)}function PS(){for(;Vt!==null&&!tM();)ix(Vt)}function ix(n){var e=ax(n.alternate,n,$n);n.memoizedProps=n.pendingProps,e===null?rx(n):Vt=e,yp.current=null}function rx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=wS(t,e),t!==null){t.flags&=32767,Vt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{Xt=6,Vt=null;return}}else if(t=SS(t,e,$n),t!==null){Vt=t;return}if(e=e.sibling,e!==null){Vt=e;return}Vt=e=n}while(e!==null);Xt===0&&(Xt=5)}function jr(n,e,t){var i=pt,r=ui.transition;try{ui.transition=null,pt=1,LS(n,e,t,i)}finally{ui.transition=r,pt=i}return null}function LS(n,e,t,i){do ra();while(Ar!==null);if(at&6)throw Error(ve(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(ve(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(fM(n,s),n===jt&&(Vt=jt=null,an=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||dl||(dl=!0,ox(bc,function(){return ra(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=ui.transition,ui.transition=null;var a=pt;pt=1;var o=at;at|=4,yp.current=null,TS(n,t),Q_(t,n),JM(Mh),Cc=!!yh,Mh=yh=null,n.current=t,AS(t),nM(),at=o,pt=a,ui.transition=s}else n.current=t;if(dl&&(dl=!1,Ar=n,Xc=r),s=n.pendingLanes,s===0&&(Ur=null),sM(t.stateNode),Vn(n,Ot()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(Wc)throw Wc=!1,n=Hh,Hh=null,n;return Xc&1&&n.tag!==0&&ra(),s=n.pendingLanes,s&1?n===Gh?ho++:(ho=0,Gh=n):ho=0,Vr(),null}function ra(){if(Ar!==null){var n=zv(Xc),e=ui.transition,t=pt;try{if(ui.transition=null,pt=16>n?16:n,Ar===null)var i=!1;else{if(n=Ar,Ar=null,Xc=0,at&6)throw Error(ve(331));var r=at;for(at|=4,Le=n.current;Le!==null;){var s=Le,a=s.child;if(Le.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Le=c;Le!==null;){var u=Le;switch(u.tag){case 0:case 11:case 15:uo(8,u,s)}var p=u.child;if(p!==null)p.return=u,Le=p;else for(;Le!==null;){u=Le;var h=u.sibling,f=u.return;if(K_(u),u===c){Le=null;break}if(h!==null){h.return=f,Le=h;break}Le=f}}}var g=s.alternate;if(g!==null){var M=g.child;if(M!==null){g.child=null;do{var _=M.sibling;M.sibling=null,M=_}while(M!==null)}}Le=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Le=a;else e:for(;Le!==null;){if(s=Le,s.flags&2048)switch(s.tag){case 0:case 11:case 15:uo(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Le=d;break e}Le=s.return}}var m=n.current;for(Le=m;Le!==null;){a=Le;var y=a.child;if(a.subtreeFlags&2064&&y!==null)y.return=a,Le=y;else e:for(a=m;Le!==null;){if(o=Le,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:gu(9,o)}}catch(T){Dt(o,o.return,T)}if(o===a){Le=null;break e}var x=o.sibling;if(x!==null){x.return=o.return,Le=x;break e}Le=o.return}}if(at=r,Vr(),Bi&&typeof Bi.onPostCommitFiberRoot=="function")try{Bi.onPostCommitFiberRoot(lu,n)}catch{}i=!0}return i}finally{pt=t,ui.transition=e}}return!1}function M0(n,e,t){e=fa(t,e),e=z_(n,e,1),n=Dr(n,e,1),e=Cn(),n!==null&&(Wo(n,1,e),Vn(n,e))}function Dt(n,e,t){if(n.tag===3)M0(n,n,t);else for(;e!==null;){if(e.tag===3){M0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ur===null||!Ur.has(i))){n=fa(t,n),n=B_(e,n,1),e=Dr(e,n,1),n=Cn(),e!==null&&(Wo(e,1,n),Vn(e,n));break}}e=e.return}}function IS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Cn(),n.pingedLanes|=n.suspendedLanes&t,jt===n&&(an&t)===t&&(Xt===4||Xt===3&&(an&130023424)===an&&500>Ot()-Sp?is(n,0):Mp|=t),Vn(n,e)}function sx(n,e){e===0&&(n.mode&1?(e=il,il<<=1,!(il&130023424)&&(il=4194304)):e=1);var t=Cn();n=lr(n,e),n!==null&&(Wo(n,e,t),Vn(n,t))}function NS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),sx(n,t)}function DS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(ve(314))}i!==null&&i.delete(e),sx(n,t)}var ax;ax=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Hn.current)zn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return zn=!1,MS(n,e,t);zn=!!(n.flags&131072)}else zn=!1,At&&e.flags&1048576&&u_(e,Fc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;uc(n,e),n=e.pendingProps;var r=oa(e,yn.current);ia(e,t),r=mp(null,e,i,n,r,t);var s=gp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Gn(i)?(s=!0,Dc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,up(e),r.updater=mu,e.stateNode=r,r._reactInternals=e,Ph(e,i,n,t),e=Nh(null,e,i,!0,s,t)):(e.tag=0,At&&s&&ip(e),An(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(uc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=FS(i),n=yi(i,n),r){case 0:e=Ih(null,e,i,n,t);break e;case 1:e=f0(null,e,i,n,t);break e;case 11:e=c0(null,e,i,n,t);break e;case 14:e=u0(null,e,i,yi(i.type,n),t);break e}throw Error(ve(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),Ih(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),f0(n,e,i,r,t);case 3:e:{if(V_(e),n===null)throw Error(ve(387));i=e.pendingProps,s=e.memoizedState,r=s.element,g_(n,e),Bc(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=fa(Error(ve(423)),e),e=h0(n,e,i,t,r);break e}else if(i!==r){r=fa(Error(ve(424)),e),e=h0(n,e,i,t,r);break e}else for(Qn=Nr(e.stateNode.containerInfo.firstChild),jn=e,At=!0,Si=null,t=p_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(la(),i===r){e=cr(n,e,t);break e}An(n,e,i,t)}e=e.child}return e;case 5:return v_(e),n===null&&bh(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,Sh(i,r)?a=null:s!==null&&Sh(i,s)&&(e.flags|=32),G_(n,e),An(n,e,a,t),e.child;case 6:return n===null&&bh(e),null;case 13:return W_(n,e,t);case 4:return fp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=ca(e,null,i,t):An(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),c0(n,e,i,r,t);case 7:return An(n,e,e.pendingProps,t),e.child;case 8:return An(n,e,e.pendingProps.children,t),e.child;case 12:return An(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,xt(Oc,i._currentValue),i._currentValue=a,s!==null)if(bi(s.value,a)){if(s.children===r.children&&!Hn.current){e=cr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=nr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),Rh(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(ve(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),Rh(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}An(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ia(e,t),r=fi(r),i=i(r),e.flags|=1,An(n,e,i,t),e.child;case 14:return i=e.type,r=yi(i,e.pendingProps),r=yi(i.type,r),u0(n,e,i,r,t);case 15:return k_(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:yi(i,r),uc(n,e),e.tag=1,Gn(i)?(n=!0,Dc(e)):n=!1,ia(e,t),O_(e,i,r),Ph(e,i,r,t),Nh(null,e,i,!0,n,t);case 19:return X_(n,e,t);case 22:return H_(n,e,t)}throw Error(ve(156,e.tag))};function ox(n,e){return Dv(n,e)}function US(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ci(n,e,t,i){return new US(n,e,t,i)}function Ap(n){return n=n.prototype,!(!n||!n.isReactComponent)}function FS(n){if(typeof n=="function")return Ap(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Xd)return 11;if(n===Yd)return 14}return 2}function Or(n,e){var t=n.alternate;return t===null?(t=ci(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function dc(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")Ap(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case Hs:return rs(t.children,r,s,e);case Wd:a=8,r|=8;break;case eh:return n=ci(12,t,e,r|2),n.elementType=eh,n.lanes=s,n;case th:return n=ci(13,t,e,r),n.elementType=th,n.lanes=s,n;case nh:return n=ci(19,t,e,r),n.elementType=nh,n.lanes=s,n;case vv:return _u(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case mv:a=10;break e;case gv:a=9;break e;case Xd:a=11;break e;case Yd:a=14;break e;case xr:a=16,i=null;break e}throw Error(ve(130,n==null?n:typeof n,""))}return e=ci(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function rs(n,e,t,i){return n=ci(7,n,i,e),n.lanes=t,n}function _u(n,e,t,i){return n=ci(22,n,i,e),n.elementType=vv,n.lanes=t,n.stateNode={isHidden:!1},n}function ef(n,e,t){return n=ci(6,n,null,e),n.lanes=t,n}function tf(n,e,t){return e=ci(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function OS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Uu(0),this.expirationTimes=Uu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Uu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function bp(n,e,t,i,r,s,a,o,l){return n=new OS(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ci(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},up(s),n}function zS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ks,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function lx(n){if(!n)return Br;n=n._reactInternals;e:{if(ps(n)!==n||n.tag!==1)throw Error(ve(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Gn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ve(171))}if(n.tag===1){var t=n.type;if(Gn(t))return l_(n,t,e)}return e}function cx(n,e,t,i,r,s,a,o,l){return n=bp(t,i,!0,n,r,s,a,o,l),n.context=lx(null),t=n.current,i=Cn(),r=Fr(t),s=nr(i,r),s.callback=e??null,Dr(t,s,r),n.current.lanes=r,Wo(n,r,i),Vn(n,i),n}function xu(n,e,t,i){var r=e.current,s=Cn(),a=Fr(r);return t=lx(t),e.context===null?e.context=t:e.pendingContext=t,e=nr(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Dr(r,e,a),n!==null&&(Ai(n,r,a,s),oc(n,r,a)),a}function qc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function S0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Rp(n,e){S0(n,e),(n=n.alternate)&&S0(n,e)}function BS(){return null}var ux=typeof reportError=="function"?reportError:function(n){console.error(n)};function Cp(n){this._internalRoot=n}yu.prototype.render=Cp.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(ve(409));xu(n,e,null,null)};yu.prototype.unmount=Cp.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;us(function(){xu(null,n,null,null)}),e[or]=null}};function yu(n){this._internalRoot=n}yu.prototype.unstable_scheduleHydration=function(n){if(n){var e=Hv();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Sr.length&&e!==0&&e<Sr[t].priority;t++);Sr.splice(t,0,n),t===0&&Vv(n)}};function Pp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Mu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function w0(){}function kS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=qc(a);s.call(c)}}var a=cx(e,i,n,0,null,!1,!1,"",w0);return n._reactRootContainer=a,n[or]=a.current,To(n.nodeType===8?n.parentNode:n),us(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=qc(l);o.call(c)}}var l=bp(n,0,!1,null,null,!1,!1,"",w0);return n._reactRootContainer=l,n[or]=l.current,To(n.nodeType===8?n.parentNode:n),us(function(){xu(e,l,t,i)}),l}function Su(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=qc(a);o.call(l)}}xu(e,a,n,r)}else a=kS(t,e,n,r,i);return qc(a)}Bv=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Ja(e.pendingLanes);t!==0&&(Kd(e,t|1),Vn(e,Ot()),!(at&6)&&(ha=Ot()+500,Vr()))}break;case 13:us(function(){var i=lr(n,1);if(i!==null){var r=Cn();Ai(i,n,1,r)}}),Rp(n,1)}};Zd=function(n){if(n.tag===13){var e=lr(n,134217728);if(e!==null){var t=Cn();Ai(e,n,134217728,t)}Rp(n,134217728)}};kv=function(n){if(n.tag===13){var e=Fr(n),t=lr(n,e);if(t!==null){var i=Cn();Ai(t,n,e,i)}Rp(n,e)}};Hv=function(){return pt};Gv=function(n,e){var t=pt;try{return pt=n,e()}finally{pt=t}};hh=function(n,e,t){switch(e){case"input":if(sh(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=hu(i);if(!r)throw Error(ve(90));xv(i),sh(i,r)}}}break;case"textarea":Mv(n,t);break;case"select":e=t.value,e!=null&&js(n,!!t.multiple,e,!1)}};Rv=wp;Cv=us;var HS={usingClientEntryPoint:!1,Events:[Yo,Xs,hu,Av,bv,wp]},Da={findFiberByHostInstance:es,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},GS={bundleType:Da.bundleType,version:Da.version,rendererPackageName:Da.rendererPackageName,rendererConfig:Da.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ur.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Iv(n),n===null?null:n.stateNode},findFiberByHostInstance:Da.findFiberByHostInstance||BS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var pl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!pl.isDisabled&&pl.supportsFiber)try{lu=pl.inject(GS),Bi=pl}catch{}}ni.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=HS;ni.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Pp(e))throw Error(ve(200));return zS(n,e,null,t)};ni.createRoot=function(n,e){if(!Pp(n))throw Error(ve(299));var t=!1,i="",r=ux;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=bp(n,1,!1,null,null,t,!1,i,r),n[or]=e.current,To(n.nodeType===8?n.parentNode:n),new Cp(e)};ni.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(ve(188)):(n=Object.keys(n).join(","),Error(ve(268,n)));return n=Iv(e),n=n===null?null:n.stateNode,n};ni.flushSync=function(n){return us(n)};ni.hydrate=function(n,e,t){if(!Mu(e))throw Error(ve(200));return Su(null,n,e,!0,t)};ni.hydrateRoot=function(n,e,t){if(!Pp(n))throw Error(ve(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=ux;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=cx(e,null,n,1,t??null,r,!1,s,a),n[or]=e.current,To(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new yu(e)};ni.render=function(n,e,t){if(!Mu(e))throw Error(ve(200));return Su(null,n,e,!1,t)};ni.unmountComponentAtNode=function(n){if(!Mu(n))throw Error(ve(40));return n._reactRootContainer?(us(function(){Su(null,null,n,!1,function(){n._reactRootContainer=null,n[or]=null})}),!0):!1};ni.unstable_batchedUpdates=wp;ni.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Mu(t))throw Error(ve(200));if(n==null||n._reactInternals===void 0)throw Error(ve(38));return Su(n,e,t,!1,i)};ni.version="18.3.1-next-f1338f8080-20240426";function fx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(fx)}catch(n){console.error(n)}}fx(),fv.exports=ni;var VS=fv.exports,hx,E0=VS;hx=E0.createRoot,E0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lp="187",WS=0,T0=1,XS=2,pc=1,dx=2,ja=3,fs=0,_n=1,Zn=2,ss=0,po=1,ir=2,A0=3,b0=4,YS=5,Bs=100,qS=101,$S=102,KS=103,ZS=104,JS=200,QS=201,jS=202,e1=203,px=204,mx=205,t1=206,n1=207,i1=208,r1=209,s1=210,a1=211,o1=212,l1=213,c1=214,Xh=0,Yh=1,qh=2,Do=3,$h=4,Kh=5,Zh=6,Jh=7,wu=0,u1=1,f1=2,rr=0,Ip=1,Np=2,Dp=3,Eu=4,Up=5,Fp=6,Op=7,gx=300,da=301,Uo=302,nf=303,rf=304,Fo=1e3,er=1001,Qh=1002,sn=1003,h1=1004,ml=1005,Bn=1006,sf=1007,br=1008,Jn=1009,vx=1010,_x=1011,Oo=1012,zp=1013,Hi=1014,wi=1015,Pn=1016,Bp=1017,kp=1018,pa=1020,xx=35902,yx=35899,Mx=1021,Sx=1022,zi=1023,kr=1026,Rr=1027,Hp=1028,Gp=1029,hs=1030,Vp=1031,Wp=1033,mc=33776,gc=33777,vc=33778,_c=33779,jh=35840,ed=35841,td=35842,nd=35843,id=36196,rd=37492,sd=37496,ad=37488,od=37489,$c=37490,ld=37491,cd=37808,ud=37809,fd=37810,hd=37811,dd=37812,pd=37813,md=37814,gd=37815,vd=37816,_d=37817,xd=37818,yd=37819,Md=37820,Sd=37821,wd=36492,Ed=36494,Td=36495,Ad=36283,bd=36284,Kc=36285,Rd=36286,d1=3200,ma=0,p1=1,Er="",Kn="srgb",Zc="srgb-linear",Jc="linear",ft="srgb",af=7680,m1=519,g1=512,v1=513,_1=514,wx=515,x1=516,y1=517,Ex=518,Tx=519,Ax=35044,xc=35048,R0="300 es",Ei=2e3,zo=2001;function M1(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function S1(){const n=Qc("canvas");return n.style.display="block",n}const C0={};function jc(...n){const e="THREE."+n.shift();console.log(e,...n)}function bx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=bx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ot(...n){n=bx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function yc(...n){const e=n.join(" ");e in C0||(C0[e]=!0,Ve(...n))}function w1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const E1={[Xh]:Xh,[qh]:Zh,[$h]:$h,[Do]:Kh,[Yh]:Yh,[Zh]:qh,[Jh]:Jh,[Kh]:Do};class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],of=Math.PI/180,eu=180/Math.PI;function gs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[e&255]+dn[e>>8&255]+"-"+dn[e>>16&15|64]+dn[e>>24&255]+"-"+dn[t&63|128]+dn[t>>8&255]+"-"+dn[t>>16&255]+dn[t>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function Qe(n,e,t){return Math.max(e,Math.min(t,n))}function T1(n,e){return(n%e+e)%e}function lf(n,e,t){return(1-t)*n+t*e}function A1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Tu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rx(n,e){if(e.constructor===Float32Array)return n;const t=Tu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Cx(n,e){if(e.constructor===Float32Array)return n;const t=Tu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const sm=class sm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};sm.prototype.isVector2=!0;let Se=sm;class vs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],p=i[r+3],h=s[a+0],f=s[a+1],g=s[a+2],M=s[a+3];if(p!==M||l!==h||c!==f||u!==g){let _=l*h+c*f+u*g+p*M;_<0&&(h=-h,f=-f,g=-g,M=-M,_=-_);let d=1-o;if(_<.9995){const m=Math.acos(_),y=Math.sin(m);d=Math.sin(d*m)/y,o=Math.sin(o*m)/y,l=l*d+h*o,c=c*d+f*o,u=u*d+g*o,p=p*d+M*o}else{l=l*d+h*o,c=c*d+f*o,u=u*d+g*o,p=p*d+M*o;const m=1/Math.sqrt(l*l+c*c+u*u+p*p);l*=m,c*=m,u*=m,p*=m}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],p=s[a],h=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*p+l*f-c*h,e[t+1]=l*g+u*h+c*p-o*f,e[t+2]=c*g+u*f+o*h-l*p,e[t+3]=u*g-o*p-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),p=o(s/2),h=l(i/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=h*u*p+c*f*g,this._y=c*f*p-h*u*g,this._z=c*u*g+h*f*p,this._w=c*u*p-h*f*g;break;case"YXZ":this._x=h*u*p+c*f*g,this._y=c*f*p-h*u*g,this._z=c*u*g-h*f*p,this._w=c*u*p+h*f*g;break;case"ZXY":this._x=h*u*p-c*f*g,this._y=c*f*p+h*u*g,this._z=c*u*g+h*f*p,this._w=c*u*p-h*f*g;break;case"ZYX":this._x=h*u*p-c*f*g,this._y=c*f*p+h*u*g,this._z=c*u*g-h*f*p,this._w=c*u*p+h*f*g;break;case"YZX":this._x=h*u*p+c*f*g,this._y=c*f*p+h*u*g,this._z=c*u*g-h*f*p,this._w=c*u*p-h*f*g;break;case"XZY":this._x=h*u*p-c*f*g,this._y=c*f*p-h*u*g,this._z=c*u*g+h*f*p,this._w=c*u*p+h*f*g;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],p=t[10],h=i+o+p;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>p){const f=2*Math.sqrt(1+i-o-p);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>p){const f=2*Math.sqrt(1+o-i-p);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+p-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const am=class am{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(P0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(P0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),p=2*(s*i-a*t);return this.x=t+l*c+a*p-o*u,this.y=i+l*u+o*c-s*p,this.z=r+l*p+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return cf.copy(this).projectOnVector(e),this.sub(cf)}reflect(e){return this.sub(cf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Qe(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};am.prototype.isVector3=!0;let H=am;const cf=new H,P0=new vs,om=class om{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],p=i[7],h=i[2],f=i[5],g=i[8],M=r[0],_=r[3],d=r[6],m=r[1],y=r[4],x=r[7],T=r[2],E=r[5],v=r[8];return s[0]=a*M+o*m+l*T,s[3]=a*_+o*y+l*E,s[6]=a*d+o*x+l*v,s[1]=c*M+u*m+p*T,s[4]=c*_+u*y+p*E,s[7]=c*d+u*x+p*v,s[2]=h*M+f*m+g*T,s[5]=h*_+f*y+g*E,s[8]=h*d+f*x+g*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=u*a-o*c,h=o*l-u*s,f=c*s-a*l,g=t*p+i*h+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=p*M,e[1]=(r*c-u*i)*M,e[2]=(o*i-r*a)*M,e[3]=h*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=f*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return yc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uf.makeScale(e,t)),this}rotate(e){return yc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uf.makeRotation(-e)),this}translate(e,t){return yc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};om.prototype.isMatrix3=!0;let We=om;const uf=new We,L0=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),I0=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b1(){const n={enabled:!0,workingColorSpace:Zc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ft&&(r.r=sr(r.r),r.g=sr(r.g),r.b=sr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ft&&(r.r=sa(r.r),r.g=sa(r.g),r.b=sa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Er?Jc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Zc]:{primaries:e,whitePoint:i,transfer:Jc,toXYZ:L0,fromXYZ:I0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kn},outputColorSpaceConfig:{drawingBufferColorSpace:Kn}},[Kn]:{primaries:e,whitePoint:i,transfer:ft,toXYZ:L0,fromXYZ:I0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kn}}}),n}const nt=b1();function sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ms;class R1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ms===void 0&&(Ms=Qc("canvas")),Ms.width=e.width,Ms.height=e.height;const r=Ms.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ms}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=sr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(sr(t[i]/255)*255):t[i]=sr(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let C1=0;class Xp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=gs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(ff(r[a].image)):s.push(ff(r[a]))}else s=ff(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function ff(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?R1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}let P1=0;const hf=new H;class xn extends ms{constructor(e=xn.DEFAULT_IMAGE,t=xn.DEFAULT_MAPPING,i=er,r=er,s=Bn,a=br,o=zi,l=Jn,c=xn.DEFAULT_ANISOTROPY,u=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=gs(),this.name="",this.source=new Xp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hf).x}get height(){return this.source.getSize(hf).y}get depth(){return this.source.getSize(hf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fo:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case Qh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fo:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case Qh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=gx;xn.DEFAULT_ANISOTROPY=1;const lm=class lm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],p=l[8],h=l[1],f=l[5],g=l[9],M=l[2],_=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(p-M)<.01&&Math.abs(g-_)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+M)<.1&&Math.abs(g+_)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(c+1)/2,x=(f+1)/2,T=(d+1)/2,E=(u+h)/4,v=(p+M)/4,S=(g+_)/4;return y>x&&y>T?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=v/i):x>T?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=E/r,s=S/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=v/s,r=S/s),this.set(i,r,s,t),this}let m=Math.sqrt((_-g)*(_-g)+(p-M)*(p-M)+(h-u)*(h-u));return Math.abs(m)<.001&&(m=1),this.x=(_-g)/m,this.y=(p-M)/m,this.z=(h-u)/m,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Qe(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lm.prototype.isVector4=!0;let Lt=lm;class L1 extends ms{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Lt(0,0,e,t),this.scissorTest=!1,this.viewport=new Lt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new xn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Xp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends L1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Px extends xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class I1 extends xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const au=class au{constructor(e,t,i,r,s,a,o,l,c,u,p,h,f,g,M,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,p,h,f,g,M,_)}set(e,t,i,r,s,a,o,l,c,u,p,h,f,g,M,_){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=p,d[14]=h,d[3]=f,d[7]=g,d[11]=M,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new au().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ss.setFromMatrixColumn(e,0).length(),s=1/Ss.setFromMatrixColumn(e,1).length(),a=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){const h=a*u,f=a*p,g=o*u,M=o*p;t[0]=l*u,t[4]=-l*p,t[8]=c,t[1]=f+g*c,t[5]=h-M*c,t[9]=-o*l,t[2]=M-h*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*p,g=c*u,M=c*p;t[0]=h+M*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*p,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=M+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*p,g=c*u,M=c*p;t[0]=h-M*o,t[4]=-a*p,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=M-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*p,g=o*u,M=o*p;t[0]=l*u,t[4]=g*c-f,t[8]=h*c+M,t[1]=l*p,t[5]=M*c+h,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*u,t[4]=M-h*p,t[8]=g*p+f,t[1]=p,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*p+g,t[10]=h-M*p}else if(e.order==="XZY"){const h=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*u,t[4]=-p,t[8]=c*u,t[1]=h*p+M,t[5]=a*u,t[9]=f*p-g,t[2]=g*p-f,t[6]=o*u,t[10]=M*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(N1,e,D1)}lookAt(e,t,i){const r=this.elements;return Yn.subVectors(e,t),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),pr.crossVectors(i,Yn),pr.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),pr.crossVectors(i,Yn)),pr.normalize(),gl.crossVectors(Yn,pr),r[0]=pr.x,r[4]=gl.x,r[8]=Yn.x,r[1]=pr.y,r[5]=gl.y,r[9]=Yn.y,r[2]=pr.z,r[6]=gl.z,r[10]=Yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],p=i[5],h=i[9],f=i[13],g=i[2],M=i[6],_=i[10],d=i[14],m=i[3],y=i[7],x=i[11],T=i[15],E=r[0],v=r[4],S=r[8],I=r[12],A=r[1],w=r[5],R=r[9],L=r[13],P=r[2],z=r[6],V=r[10],D=r[14],O=r[3],F=r[7],B=r[11],W=r[15];return s[0]=a*E+o*A+l*P+c*O,s[4]=a*v+o*w+l*z+c*F,s[8]=a*S+o*R+l*V+c*B,s[12]=a*I+o*L+l*D+c*W,s[1]=u*E+p*A+h*P+f*O,s[5]=u*v+p*w+h*z+f*F,s[9]=u*S+p*R+h*V+f*B,s[13]=u*I+p*L+h*D+f*W,s[2]=g*E+M*A+_*P+d*O,s[6]=g*v+M*w+_*z+d*F,s[10]=g*S+M*R+_*V+d*B,s[14]=g*I+M*L+_*D+d*W,s[3]=m*E+y*A+x*P+T*O,s[7]=m*v+y*w+x*z+T*F,s[11]=m*S+y*R+x*V+T*B,s[15]=m*I+y*L+x*D+T*W,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],p=e[6],h=e[10],f=e[14],g=e[3],M=e[7],_=e[11],d=e[15],m=l*f-c*h,y=o*f-c*p,x=o*h-l*p,T=a*f-c*u,E=a*h-l*u,v=a*p-o*u;return t*(M*m-_*y+d*x)-i*(g*m-_*T+d*E)+r*(g*y-M*T+d*v)-s*(g*x-M*E+_*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],p=e[9],h=e[10],f=e[11],g=e[12],M=e[13],_=e[14],d=e[15],m=t*o-i*a,y=t*l-r*a,x=t*c-s*a,T=i*l-r*o,E=i*c-s*o,v=r*c-s*l,S=u*M-p*g,I=u*_-h*g,A=u*d-f*g,w=p*_-h*M,R=p*d-f*M,L=h*d-f*_,P=m*L-y*R+x*w+T*A-E*I+v*S;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/P;return e[0]=(o*L-l*R+c*w)*z,e[1]=(r*R-i*L-s*w)*z,e[2]=(M*v-_*E+d*T)*z,e[3]=(h*E-p*v-f*T)*z,e[4]=(l*A-a*L-c*I)*z,e[5]=(t*L-r*A+s*I)*z,e[6]=(_*x-g*v-d*y)*z,e[7]=(u*v-h*x+f*y)*z,e[8]=(a*R-o*A+c*S)*z,e[9]=(i*A-t*R-s*S)*z,e[10]=(g*E-M*x+d*m)*z,e[11]=(p*x-u*E-f*m)*z,e[12]=(o*I-a*w-l*S)*z,e[13]=(t*w-i*I+r*S)*z,e[14]=(M*y-g*T-_*m)*z,e[15]=(u*T-p*y+h*m)*z,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,p=o+o,h=s*c,f=s*u,g=s*p,M=a*u,_=a*p,d=o*p,m=l*c,y=l*u,x=l*p,T=i.x,E=i.y,v=i.z;return r[0]=(1-(M+d))*T,r[1]=(f+x)*T,r[2]=(g-y)*T,r[3]=0,r[4]=(f-x)*E,r[5]=(1-(h+d))*E,r[6]=(_+m)*E,r[7]=0,r[8]=(g+y)*v,r[9]=(_-m)*v,r[10]=(1-(h+M))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Ss.set(r[0],r[1],r[2]).length();const o=Ss.set(r[4],r[5],r[6]).length(),l=Ss.set(r[8],r[9],r[10]).length();s<0&&(a=-a),vi.copy(this);const c=1/a,u=1/o,p=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=u,vi.elements[5]*=u,vi.elements[6]*=u,vi.elements[8]*=p,vi.elements[9]*=p,vi.elements[10]*=p,t.setFromRotationMatrix(vi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Ei,l=!1){const c=this.elements,u=2*s/(t-e),p=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let g,M;if(l)g=s/(a-s),M=a*s/(a-s);else if(o===Ei)g=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===zo)g=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Ei,l=!1){const c=this.elements,u=2/(t-e),p=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,M;if(l)g=1/(a-s),M=a/(a-s);else if(o===Ei)g=-2/(a-s),M=-(a+s)/(a-s);else if(o===zo)g=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};au.prototype.isMatrix4=!0;let ct=au;const Ss=new H,vi=new ct,N1=new H(0,0,0),D1=new H(1,1,1),pr=new H,gl=new H,Yn=new H,N0=new ct,D0=new vs;class Ri{constructor(e=0,t=0,i=0,r=Ri.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],p=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Qe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return N0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(N0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return D0.setFromEuler(this),this.setFromQuaternion(D0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ri.DEFAULT_ORDER="XYZ";class Lx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let U1=0;const U0=new H,ws=new vs,Xi=new ct,vl=new H,Ua=new H,F1=new H,O1=new vs,F0=new H(1,0,0),O0=new H(0,1,0),z0=new H(0,0,1),B0={type:"added"},z1={type:"removed"},Es={type:"childadded",child:null},df={type:"childremoved",child:null};class wt extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new H,t=new Ri,i=new vs,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new We}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(F0,e)}rotateY(e){return this.rotateOnAxis(O0,e)}rotateZ(e){return this.rotateOnAxis(z0,e)}translateOnAxis(e,t){return U0.copy(e).applyQuaternion(this.quaternion),this.position.add(U0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(F0,e)}translateY(e){return this.translateOnAxis(O0,e)}translateZ(e){return this.translateOnAxis(z0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vl.copy(e):vl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ua,vl,this.up):Xi.lookAt(vl,Ua,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),ws.setFromRotationMatrix(Xi),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(B0),Es.child=e,this.dispatchEvent(Es),Es.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(z1),df.child=e,this.dispatchEvent(df),df.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(B0),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,e,F1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ua,O1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const p=l[c];s(e.shapes,p)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),p=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}wt.DEFAULT_UP=new H(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ft extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const B1={type:"move"};class pf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const _=t.getJointPose(M,i),d=this._getHandJoint(c,M);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}const u=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],h=u.position.distanceTo(p.position),f=.02,g=.005;c.inputState.pinching&&h>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Ix={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mr={h:0,s:0,l:0},_l={h:0,s:0,l:0};function mf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Oe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=T1(e,1),t=Qe(t,0,1),i=Qe(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=mf(a,s,e+1/3),this.g=mf(a,s,e),this.b=mf(a,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=Kn){function i(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kn){const i=Ix[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kn){return nt.workingToColorSpace(pn.copy(this),e),Math.round(Qe(pn.r*255,0,255))*65536+Math.round(Qe(pn.g*255,0,255))*256+Math.round(Qe(pn.b*255,0,255))}getHexString(e=Kn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(pn.copy(this),t);const i=pn.r,r=pn.g,s=pn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const p=a-o;switch(c=u<=.5?p/(a+o):p/(2-a-o),a){case i:l=(r-s)/p+(r<s?6:0);break;case r:l=(s-i)/p+2;break;case s:l=(i-r)/p+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Kn){nt.workingToColorSpace(pn.copy(this),e);const t=pn.r,i=pn.g,r=pn.b;return e!==Kn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(mr),this.setHSL(mr.h+e,mr.s+t,mr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(mr),e.getHSL(_l);const i=lf(mr.h,_l.h,t),r=lf(mr.s,_l.s,t),s=lf(mr.l,_l.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new Oe;Oe.NAMES=Ix;class Yp{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new Yp(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qp extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _i=new H,Yi=new H,gf=new H,qi=new H,Ts=new H,As=new H,k0=new H,vf=new H,_f=new H,xf=new H,yf=new Lt,Mf=new Lt,Sf=new Lt;class li{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),_i.subVectors(e,t),r.cross(_i);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){_i.subVectors(r,t),Yi.subVectors(i,t),gf.subVectors(e,t);const a=_i.dot(_i),o=_i.dot(Yi),l=_i.dot(gf),c=Yi.dot(Yi),u=Yi.dot(gf),p=a*c-o*o;if(p===0)return s.set(0,0,0),null;const h=1/p,f=(c*l-o*u)*h,g=(a*u-o*l)*h;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qi.x),l.addScaledVector(a,qi.y),l.addScaledVector(o,qi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return yf.setScalar(0),Mf.setScalar(0),Sf.setScalar(0),yf.fromBufferAttribute(e,t),Mf.fromBufferAttribute(e,i),Sf.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(yf,s.x),a.addScaledVector(Mf,s.y),a.addScaledVector(Sf,s.z),a}static isFrontFacing(e,t,i,r){return _i.subVectors(i,t),Yi.subVectors(e,t),_i.cross(Yi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _i.subVectors(this.c,this.b),Yi.subVectors(this.a,this.b),_i.cross(Yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return li.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return li.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return li.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return li.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return li.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ts.subVectors(r,i),As.subVectors(s,i),vf.subVectors(e,i);const l=Ts.dot(vf),c=As.dot(vf);if(l<=0&&c<=0)return t.copy(i);_f.subVectors(e,r);const u=Ts.dot(_f),p=As.dot(_f);if(u>=0&&p<=u)return t.copy(r);const h=l*p-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Ts,a);xf.subVectors(e,s);const f=Ts.dot(xf),g=As.dot(xf);if(g>=0&&f<=g)return t.copy(s);const M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(As,o);const _=u*g-f*p;if(_<=0&&p-u>=0&&f-g>=0)return k0.subVectors(s,r),o=(p-u)/(p-u+(f-g)),t.copy(r).addScaledVector(k0,o);const d=1/(_+M+h);return a=M*d,o=h*d,t.copy(i).addScaledVector(Ts,a).addScaledVector(As,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Wr{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(xi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(xi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=xi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,xi):xi.fromBufferAttribute(s,a),xi.applyMatrix4(e.matrixWorld),this.expandByPoint(xi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xl.copy(i.boundingBox)),xl.applyMatrix4(e.matrixWorld),this.union(xl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xi),xi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fa),yl.subVectors(this.max,Fa),bs.subVectors(e.a,Fa),Rs.subVectors(e.b,Fa),Cs.subVectors(e.c,Fa),gr.subVectors(Rs,bs),vr.subVectors(Cs,Rs),qr.subVectors(bs,Cs);let t=[0,-gr.z,gr.y,0,-vr.z,vr.y,0,-qr.z,qr.y,gr.z,0,-gr.x,vr.z,0,-vr.x,qr.z,0,-qr.x,-gr.y,gr.x,0,-vr.y,vr.x,0,-qr.y,qr.x,0];return!wf(t,bs,Rs,Cs,yl)||(t=[1,0,0,0,1,0,0,0,1],!wf(t,bs,Rs,Cs,yl))?!1:(Ml.crossVectors(gr,vr),t=[Ml.x,Ml.y,Ml.z],wf(t,bs,Rs,Cs,yl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $i=[new H,new H,new H,new H,new H,new H,new H,new H],xi=new H,xl=new Wr,bs=new H,Rs=new H,Cs=new H,gr=new H,vr=new H,qr=new H,Fa=new H,yl=new H,Ml=new H,$r=new H;function wf(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){$r.fromArray(n,s);const o=r.x*Math.abs($r.x)+r.y*Math.abs($r.y)+r.z*Math.abs($r.z),l=e.dot($r),c=t.dot($r),u=i.dot($r);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Gt=new H,Sl=new Se;let k1=0;class en extends ms{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ax,this.updateRanges=[],this.gpuType=wi,this.version=0,this._normalizationScale=e!==void 0?Tu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXY(t,Sl.x,Sl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix3(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyMatrix4(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.applyNormalMatrix(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Gt.fromBufferAttribute(this,t),Gt.transformDirection(e),this.setXYZ(t,Gt.x,Gt.y,Gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cx(e,this.array)}}class Nx extends en{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Dx extends en{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Je extends en{constructor(e,t,i){super(new Float32Array(e),t,i)}}const H1=new Wr,Oa=new H,Ef=new H;class _s{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):H1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Oa.subVectors(e,this.center);const t=Oa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Oa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ef.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Oa.copy(e.center).add(Ef)),this.expandByPoint(Oa.copy(e.center).sub(Ef))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let G1=0;const si=new ct,Tf=new wt,Ps=new H,qn=new Wr,za=new Wr,Jt=new H;class bt extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(M1(e)?Dx:Nx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,i){return si.makeTranslation(e,t,i),this.applyMatrix4(si),this}scale(e,t,i){return si.makeScale(e,t,i),this.applyMatrix4(si),this}lookAt(e){return Tf.lookAt(e),Tf.updateMatrix(),this.applyMatrix4(Tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];qn.setFromBufferAttribute(s),this.morphTargetsRelative?(Jt.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(Jt),Jt.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Jt)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){const i=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];za.setFromBufferAttribute(o),this.morphTargetsRelative?(Jt.addVectors(qn.min,za.min),qn.expandByPoint(Jt),Jt.addVectors(qn.max,za.max),qn.expandByPoint(Jt)):(qn.expandByPoint(za.min),qn.expandByPoint(za.max))}qn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Jt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Jt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Jt.fromBufferAttribute(o,c),l&&(Ps.fromBufferAttribute(e,c),Jt.add(Ps)),r=Math.max(r,i.distanceToSquared(Jt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new en(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new H,l[I]=new H;const u=new H,p=new H,h=new H,f=new Se,g=new Se,M=new Se,_=new H,d=new H;function m(I,A,w){c[I]=c[A]=c[w]=1,u.fromBufferAttribute(i,I),p.fromBufferAttribute(i,A),h.fromBufferAttribute(i,w),f.fromBufferAttribute(s,I),g.fromBufferAttribute(s,A),M.fromBufferAttribute(s,w),p.sub(u),h.sub(u),g.sub(f),M.sub(f);const R=1/(g.x*M.y-M.x*g.y);isFinite(R)&&(_.copy(p).multiplyScalar(M.y).addScaledVector(h,-g.y).multiplyScalar(R),d.copy(h).multiplyScalar(g.x).addScaledVector(p,-M.x).multiplyScalar(R),o[I].add(_),o[A].add(_),o[w].add(_),l[I].add(d),l[A].add(d),l[w].add(d))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,A=y.length;I<A;++I){const w=y[I],R=w.start,L=w.count;for(let P=R,z=R+L;P<z;P+=3)m(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const x=new H,T=new H,E=new H,v=new H;function S(I){E.fromBufferAttribute(r,I),v.copy(E);const A=o[I];x.copy(A),x.sub(E.multiplyScalar(E.dot(A))).normalize(),T.crossVectors(v,A);const R=T.dot(l[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,R)}for(let I=0,A=i.count;I<A;++I)c[I]&&S(I);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const r=new H,s=new H,a=new H,o=new H,l=new H,c=new H,u=new H,p=new H;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),M=e.getX(h+1),_=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,_),u.subVectors(a,s),p.subVectors(r,s),u.cross(p),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,_),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),p.subVectors(r,s),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Jt.fromBufferAttribute(e,t),Jt.normalize(),e.setXYZ(t,Jt.x,Jt.y,Jt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,p=o.normalized,h=new c.constructor(l.length*u);let f=0,g=0;for(let M=0,_=l.length;M<_;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*u;for(let d=0;d<u;d++)h[g++]=c[f++]}return new en(h,u,p)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new bt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,p=c.length;u<p;u++){const h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let p=0,h=c.length;p<h;p++){const f=c[p];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],p=s[c];for(let h=0,f=p.length;h<f;h++)u.push(p[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class V1{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ax,this.updateRanges=[],this.version=0,this.uuid=gs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=H0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=H0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function H0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=gs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const wn=new H;class tu{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Tu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){jc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new en(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new tu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){jc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rx(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Cx(e,this.data.array)}}const Af=new H,W1=new H,X1=new We;class Mr{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Af.subVectors(i,t).cross(W1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Af),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||X1.getNormalMatrix(e),r=this.coplanarPoint(Af).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Y1=0;class Ci extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=gs(),this.name="",this.type="Material",this.blending=po,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=px,this.blendDst=mx,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=m1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=af,this.stencilZFail=af,this.stencilZPass=af,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Mr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ux extends Ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ls;const Ba=new H,Is=new H,Ns=new H,Ds=new Se,ka=new Se,Fx=new ct,wl=new H,Ha=new H,El=new H,G0=new Se,bf=new Se,V0=new Se;class q1 extends wt{constructor(e=new Ux){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new bt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new V1(t,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new tu(i,3,0,!1)),Ls.setAttribute("uv",new tu(i,2,3,!1))}this.geometry=Ls,this.material=e,this.center=new Se(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ot('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),Fx.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ns.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ns.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Tl(wl.set(-.5,-.5,0),Ns,a,Is,r,s),Tl(Ha.set(.5,-.5,0),Ns,a,Is,r,s),Tl(El.set(.5,.5,0),Ns,a,Is,r,s),G0.set(0,0),bf.set(1,0),V0.set(1,1);let o=e.ray.intersectTriangle(wl,Ha,El,!1,Ba);if(o===null&&(Tl(Ha.set(-.5,.5,0),Ns,a,Is,r,s),bf.set(0,1),o=e.ray.intersectTriangle(wl,El,Ha,!1,Ba),o===null))return;const l=e.ray.origin.distanceTo(Ba);l<e.near||l>e.far||t.push({distance:l,point:Ba.clone(),uv:li.getInterpolation(Ba,wl,Ha,El,G0,bf,V0,new Se),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Tl(n,e,t,i,r,s){Ds.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(ka.x=s*Ds.x-r*Ds.y,ka.y=r*Ds.x+s*Ds.y):ka.copy(Ds),n.copy(e),n.x+=ka.x,n.y+=ka.y,n.applyMatrix4(Fx)}const Ki=new H,Rf=new H,Al=new H,bl=new H;class $p{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Rf.copy(e).add(t).multiplyScalar(.5),Al.copy(t).sub(e).normalize(),bl.copy(this.origin).sub(Rf);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Al),o=bl.dot(this.direction),l=-bl.dot(Al),c=bl.lengthSq(),u=Math.abs(1-a*a);let p,h,f,g;if(u>0)if(p=a*l-o,h=a*o-l,g=s*u,p>=0)if(h>=-g)if(h<=g){const M=1/u;p*=M,h*=M,f=p*(p+a*h+2*o)+h*(a*p+h+2*l)+c}else h=s,p=Math.max(0,-(a*h+o)),f=-p*p+h*(h+2*l)+c;else h=-s,p=Math.max(0,-(a*h+o)),f=-p*p+h*(h+2*l)+c;else h<=-g?(p=Math.max(0,-(-a*s+o)),h=p>0?-s:Math.min(Math.max(-s,-l),s),f=-p*p+h*(h+2*l)+c):h<=g?(p=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(p=Math.max(0,-(a*s+o)),h=p>0?s:Math.min(Math.max(-s,-l),s),f=-p*p+h*(h+2*l)+c);else h=a>0?-s:s,p=Math.max(0,-(a*h+o)),f=-p*p+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Rf).addScaledVector(Al,h),f}intersectSphere(e,t){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);const i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),p>=0?(o=(e.min.z-h.z)*p,l=(e.max.z-h.z)*p):(o=(e.max.z-h.z)*p,l=(e.min.z-h.z)*p),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,p=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,M=t.y-a.y,_=t.z-a.z,d=i.x-a.x,m=i.y-a.y,y=i.z-a.z,x=Math.abs(l),T=Math.abs(c),E=Math.abs(u);let v,S,I,A,w,R,L,P,z,V,D,O;if(x>=T&&x>=E?(I=l,R=p,z=g,O=d,l>=0?(v=c,S=u,A=h,w=f,L=M,P=_,V=m,D=y):(v=u,S=c,A=f,w=h,L=_,P=M,V=y,D=m)):T>=E?(I=c,R=h,z=M,O=m,c>=0?(v=u,S=l,A=f,w=p,L=_,P=g,V=y,D=d):(v=l,S=u,A=p,w=f,L=g,P=_,V=d,D=y)):(I=u,R=f,z=_,O=y,u>=0?(v=l,S=c,A=p,w=h,L=g,P=M,V=d,D=m):(v=c,S=l,A=h,w=p,L=M,P=g,V=m,D=d)),I===0)return null;const F=v/I,B=S/I,W=1/I,te=A-F*R,ae=w-B*R,K=L-F*z,re=P-B*z,oe=V-F*O,de=D-B*O,fe=oe*re-de*K,Te=te*de-ae*oe,Be=K*ae-re*te;if(r){if(fe<0||Te<0||Be<0)return null}else if((fe<0||Te<0||Be<0)&&(fe>0||Te>0||Be>0))return null;const Ce=fe+Te+Be;if(Ce===0)return null;const Ge=W*(fe*R+Te*z+Be*O);return(Ce>0?Ge<0:Ge>0)?null:this.at(Ge/Ce,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gi extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const W0=new ct,Kr=new $p,Rl=new _s,X0=new H,Cl=new H,Pl=new H,Ll=new H,Cf=new H,Il=new H,Y0=new H,Nl=new H;class dt extends wt{constructor(e=new bt,t=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Il.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],p=s[l];u!==0&&(Cf.fromBufferAttribute(p,e),a?Il.addScaledVector(Cf,u):Il.addScaledVector(Cf.sub(t),u))}t.add(Il)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Rl.copy(i.boundingSphere),Rl.applyMatrix4(s),Kr.copy(e.ray).recast(e.near),!(Rl.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(Rl,X0)===null||Kr.origin.distanceToSquared(X0)>(e.far-e.near)**2))&&(W0.copy(s).invert(),Kr.copy(e.ray).applyMatrix4(W0),!(i.boundingBox!==null&&Kr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Kr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=h.length;g<M;g++){const _=h[g],d=a[_.materialIndex],m=Math.max(_.start,f.start),y=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let x=m,T=y;x<T;x+=3){const E=o.getX(x),v=o.getX(x+1),S=o.getX(x+2);r=Dl(this,d,e,i,c,u,p,E,v,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let _=g,d=M;_<d;_+=3){const m=o.getX(_),y=o.getX(_+1),x=o.getX(_+2);r=Dl(this,a,e,i,c,u,p,m,y,x),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=h.length;g<M;g++){const _=h[g],d=a[_.materialIndex],m=Math.max(_.start,f.start),y=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let x=m,T=y;x<T;x+=3){const E=x,v=x+1,S=x+2;r=Dl(this,d,e,i,c,u,p,E,v,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let _=g,d=M;_<d;_+=3){const m=_,y=_+1,x=_+2;r=Dl(this,a,e,i,c,u,p,m,y,x),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function $1(n,e,t,i,r,s,a,o){let l;if(e.side===_n?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===fs,o),l===null)return null;Nl.copy(o),Nl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Nl);return c<t.near||c>t.far?null:{distance:c,point:Nl.clone(),object:n}}function Dl(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Cl),n.getVertexPosition(l,Pl),n.getVertexPosition(c,Ll);const u=$1(n,e,t,i,Cl,Pl,Ll,Y0);if(u){const p=new H;li.getBarycoord(Y0,Cl,Pl,Ll,p),r&&(u.uv=li.getInterpolatedAttribute(r,o,l,c,p,new Se)),s&&(u.uv1=li.getInterpolatedAttribute(s,o,l,c,p,new Se)),a&&(u.normal=li.getInterpolatedAttribute(a,o,l,c,p,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new H,materialIndex:0};li.getNormal(Cl,Pl,Ll,h.normal),u.face=h,u.barycoord=p}return u}class Ox extends xn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=sn,u=sn,p,h){super(null,a,o,l,c,u,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class q0 extends en{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Us=new ct,$0=new ct,Ul=[],K0=new Wr,K1=new ct,Ga=new dt,Va=new _s;class Pf extends dt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new q0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,K1)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Us),K0.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(K0)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Us),Va.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Va)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Ga.geometry=this.geometry,Ga.material=this.material,Ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Va.copy(this.boundingSphere),Va.applyMatrix4(i),e.ray.intersectsSphere(Va)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Us),$0.multiplyMatrices(i,Us),Ga.matrixWorld=$0,Ga.raycast(e,Ul);for(let a=0,o=Ul.length;a<o;a++){const l=Ul[a];l.instanceId=s,l.object=this,t.push(l)}Ul.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new q0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ox(new Float32Array(r*this.count),r,this.count,Hp,wi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Zr=new _s,Z1=new Se(.5,.5),Fl=new H;class Bo{constructor(e=new Mr,t=new Mr,i=new Mr,r=new Mr,s=new Mr,a=new Mr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],p=s[5],h=s[6],f=s[7],g=s[8],M=s[9],_=s[10],d=s[11],m=s[12],y=s[13],x=s[14],T=s[15];if(r[0].setComponents(c-a,f-u,d-g,T-m).normalize(),r[1].setComponents(c+a,f+u,d+g,T+m).normalize(),r[2].setComponents(c+o,f+p,d+M,T+y).normalize(),r[3].setComponents(c-o,f-p,d-M,T-y).normalize(),i)r[4].setComponents(l,h,_,x).normalize(),r[5].setComponents(c-l,f-h,d-_,T-x).normalize();else if(r[4].setComponents(c-l,f-h,d-_,T-x).normalize(),t===Ei)r[5].setComponents(c+l,f+h,d+_,T+x).normalize();else if(t===zo)r[5].setComponents(l,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(e){Zr.center.set(0,0,0);const t=Z1.distanceTo(e.center);return Zr.radius=.7071067811865476+t,Zr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Fl.x=r.normal.x>0?e.max.x:e.min.x,Fl.y=r.normal.y>0?e.max.y:e.min.y,Fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Z0=new ct;class Kp{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Z0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Bo),i[r].setFromProjectionMatrix(Z0,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Bo),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Kp().copy(this)}}class zx extends Ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const nu=new H,iu=new H,J0=new ct,Wa=new $p,Ol=new _s,Lf=new H,Q0=new H;class J1 extends wt{constructor(e=new bt,t=new zx){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)nu.fromBufferAttribute(t,r-1),iu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=nu.distanceTo(iu);e.setAttribute("lineDistance",new Je(i,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(r),Ol.radius+=s,e.ray.intersectsSphere(Ol)===!1)return;J0.copy(r).invert(),Wa.copy(e.ray).applyMatrix4(J0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let M=f,_=g-1;M<_;M+=c){const d=u.getX(M),m=u.getX(M+1),y=zl(this,e,Wa,l,d,m,M);y&&t.push(y)}if(this.isLineLoop){const M=u.getX(g-1),_=u.getX(f),d=zl(this,e,Wa,l,M,_,g-1);d&&t.push(d)}}else{const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let M=f,_=g-1;M<_;M+=c){const d=zl(this,e,Wa,l,M,M+1,M);d&&t.push(d)}if(this.isLineLoop){const M=zl(this,e,Wa,l,g-1,f,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function zl(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(nu.fromBufferAttribute(o,r),iu.fromBufferAttribute(o,s),t.distanceSqToSegment(nu,iu,Lf,Q0)>i)return;Lf.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Lf);if(!(c<e.near||c>e.far))return{distance:c,point:Q0.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const j0=new H,eg=new H;class Q1 extends J1{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)j0.fromBufferAttribute(t,r),eg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+j0.distanceTo(eg);e.setAttribute("lineDistance",new Je(i,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class j1 extends Ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const tg=new ct,Cd=new $p,Bl=new _s,kl=new H;class ew extends wt{constructor(e=new bt,t=new j1){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bl.copy(i.boundingSphere),Bl.applyMatrix4(r),Bl.radius+=s,e.ray.intersectsSphere(Bl)===!1)return;tg.copy(r).invert(),Cd.copy(e.ray).applyMatrix4(tg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,p=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=h,M=f;g<M;g++){const _=c.getX(g);kl.fromBufferAttribute(p,_),ng(kl,_,l,r,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let g=h,M=f;g<M;g++)kl.fromBufferAttribute(p,g),ng(kl,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ng(n,e,t,i,r,s,a){const o=Cd.distanceSqToPoint(n);if(o<t){const l=new H;Cd.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Bx extends xn{constructor(e=[],t=da,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tw extends xn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ga extends xn{constructor(e,t,i=Hi,r,s,a,o=sn,l=sn,c,u=kr,p=1){if(u!==kr&&u!==Rr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:p};super(h,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class kx extends ga{constructor(e,t=Hi,i=da,r,s,a=sn,o=sn,l,c=kr){const u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Hx extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class qe extends bt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],p=[];let h=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(p,2));function g(M,_,d,m,y,x,T,E,v,S,I){const A=x/v,w=T/S,R=x/2,L=T/2,P=E/2,z=v+1,V=S+1;let D=0,O=0;const F=new H;for(let B=0;B<V;B++){const W=B*w-L;for(let te=0;te<z;te++){const ae=te*A-R;F[M]=ae*m,F[_]=W*y,F[d]=P,c.push(F.x,F.y,F.z),F[M]=0,F[_]=0,F[d]=E>0?1:-1,u.push(F.x,F.y,F.z),p.push(te/v),p.push(1-B/S),D+=1}}for(let B=0;B<S;B++)for(let W=0;W<v;W++){const te=h+W+z*B,ae=h+W+z*(B+1),K=h+(W+1)+z*(B+1),re=h+(W+1)+z*B;l.push(te,ae,re),l.push(ae,K,re),O+=6}o.addGroup(f,O,I),f+=O,h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Cr extends bt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],u=t/2,p=Math.PI/2*e,h=t,f=2*p+h,g=i*2+s,M=r+1,_=new H,d=new H;for(let m=0;m<=g;m++){let y=0,x=0,T=0,E=0;if(m<=i){const I=m/i,A=I*Math.PI/2;x=-u-e*Math.cos(A),T=e*Math.sin(A),E=-e*Math.cos(A),y=I*p}else if(m<=i+s){const I=(m-i)/s;x=-u+I*t,T=e,E=0,y=p+I*h}else{const I=(m-i-s)/i,A=I*Math.PI/2;x=u+e*Math.sin(A),T=e*Math.cos(A),E=e*Math.sin(A),y=p+h+I*p}const v=Math.max(0,Math.min(1,y/f));let S=0;m===0?S=.5/r:m===g&&(S=-.5/r);for(let I=0;I<=r;I++){const A=I/r,w=A*Math.PI*2,R=Math.sin(w),L=Math.cos(w);d.x=-T*L,d.y=x,d.z=T*R,o.push(d.x,d.y,d.z),_.set(-T*L,E,T*R),_.normalize(),l.push(_.x,_.y,_.z),c.push(A+S,v)}if(m>0){const I=(m-1)*M;for(let A=0;A<r;A++){const w=I+A,R=I+A+1,L=m*M+A,P=m*M+A+1;a.push(w,R,L),a.push(R,P,L)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Au extends bt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new H,u=new Se;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,h=3;p<=t;p++,h+=3){const f=i+p/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,l.push(u.x,u.y)}for(let p=1;p<=t;p++)s.push(p,p+1,0);this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Au(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ze extends bt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],p=[],h=[],f=[];let g=0;const M=[],_=i/2;let d=0;m(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function m(){const x=new H,T=new H;let E=0;const v=(t-e)/i;for(let S=0;S<=s;S++){const I=[],A=S/s,w=A*(t-e)+e;for(let R=0;R<=r;R++){const L=R/r,P=L*l+o,z=Math.sin(P),V=Math.cos(P);T.x=w*z,T.y=-A*i+_,T.z=w*V,p.push(T.x,T.y,T.z),x.set(z,v,V).normalize(),h.push(x.x,x.y,x.z),f.push(L,1-A),I.push(g++)}M.push(I)}for(let S=0;S<r;S++)for(let I=0;I<s;I++){const A=M[I][S],w=M[I+1][S],R=M[I+1][S+1],L=M[I][S+1];(e>0||I!==0)&&(u.push(A,w,L),E+=3),(t>0||I!==s-1)&&(u.push(w,R,L),E+=3)}c.addGroup(d,E,0),d+=E}function y(x){const T=g,E=new Se,v=new H;let S=0;const I=x===!0?e:t,A=x===!0?1:-1;for(let R=1;R<=r;R++)p.push(0,_*A,0),h.push(0,A,0),f.push(.5,.5),g++;const w=g;for(let R=0;R<=r;R++){const P=R/r*l+o,z=Math.cos(P),V=Math.sin(P);v.x=I*V,v.y=_*A,v.z=I*z,p.push(v.x,v.y,v.z),h.push(0,A,0),E.x=z*.5+.5,E.y=V*.5*A+.5,f.push(E.x,E.y),g++}for(let R=0;R<r;R++){const L=T+R,P=w+R;x===!0?u.push(P,P+1,L):u.push(P+1,P,L),S+=3}c.addGroup(d,S,x===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ze(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class va extends Ze{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new va(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],h=i[r+1]-u,f=(a-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Se:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new H,r=[],s=[],a=[],o=new H,l=new ct;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new H)}s[0]=new H,a[0]=new H;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),p=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),p<=c&&(c=p,i.set(0,1,0)),h<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Qe(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(Qe(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Gx extends fr{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Se){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),p=Math.sin(this.aRotation),h=l-this.aX,f=c-this.aY;l=h*u-f*p+this.aX,c=h*p+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class nw extends Gx{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Zp(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,p){let h=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+p)+(l-o)/p;h*=u,f*=u,r(a,o,h,f)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const ig=new H,rg=new H,If=new Zp,Nf=new Zp,Df=new Zp;class iw extends fr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(rg.subVectors(r[0],r[1]).add(r[0]),c=rg);const p=r[o%s],h=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(ig.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=ig),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(p),f),M=Math.pow(p.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(u),f);M<1e-4&&(M=1),g<1e-4&&(g=M),_<1e-4&&(_=M),If.initNonuniformCatmullRom(c.x,p.x,h.x,u.x,g,M,_),Nf.initNonuniformCatmullRom(c.y,p.y,h.y,u.y,g,M,_),Df.initNonuniformCatmullRom(c.z,p.z,h.z,u.z,g,M,_)}else this.curveType==="catmullrom"&&(If.initCatmullRom(c.x,p.x,h.x,u.x,this.tension),Nf.initCatmullRom(c.y,p.y,h.y,u.y,this.tension),Df.initCatmullRom(c.z,p.z,h.z,u.z,this.tension));return i.set(If.calc(l),Nf.calc(l),Df.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function sg(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function rw(n,e){const t=1-n;return t*t*e}function sw(n,e){return 2*(1-n)*n*e}function aw(n,e){return n*n*e}function mo(n,e,t,i){return rw(n,e)+sw(n,t)+aw(n,i)}function ow(n,e){const t=1-n;return t*t*t*e}function lw(n,e){const t=1-n;return 3*t*t*n*e}function cw(n,e){return 3*(1-n)*n*n*e}function uw(n,e){return n*n*n*e}function go(n,e,t,i,r){return ow(n,e)+lw(n,t)+cw(n,i)+uw(n,r)}class fw extends fr{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(go(e,r.x,s.x,a.x,o.x),go(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hw extends fr{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(go(e,r.x,s.x,a.x,o.x),go(e,r.y,s.y,a.y,o.y),go(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class dw extends fr{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pw extends fr{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mw extends fr{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(mo(e,r.x,s.x,a.x),mo(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Jp extends fr{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(mo(e,r.x,s.x,a.x),mo(e,r.y,s.y,a.y),mo(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Vx extends fr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],p=r[a>r.length-3?r.length-1:a+2];return i.set(sg(o,l.x,c.x,u.x,p.x),sg(o,l.y,c.y,u.y,p.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Se().fromArray(r))}return this}}var gw=Object.freeze({__proto__:null,ArcCurve:nw,CatmullRomCurve3:iw,CubicBezierCurve:fw,CubicBezierCurve3:hw,EllipseCurve:Gx,LineCurve:dw,LineCurve3:pw,QuadraticBezierCurve:mw,QuadraticBezierCurve3:Jp,SplineCurve:Vx});class bu extends bt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Qe(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,p=new H,h=new Se,f=new H,g=new H,M=new H;let _=0,d=0;for(let m=0;m<=e.length-1;m++)switch(m){case 0:_=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,f.x=d*1,f.y=-_,f.z=d*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:_=e[m+1].x-e[m].x,d=e[m+1].y-e[m].y,f.x=d*1,f.y=-_,f.z=d*0,g.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(g)}for(let m=0;m<=t;m++){const y=i+m*u*r,x=Math.sin(y),T=Math.cos(y);for(let E=0;E<=e.length-1;E++){p.x=e[E].x*x,p.y=e[E].y,p.z=e[E].x*T,a.push(p.x,p.y,p.z),h.x=m/t,h.y=E/(e.length-1),o.push(h.x,h.y);const v=l[3*E+0]*x,S=l[3*E+1],I=l[3*E+0]*T;c.push(v,S,I)}}for(let m=0;m<t;m++)for(let y=0;y<e.length-1;y++){const x=y+m*e.length,T=x,E=x+e.length,v=x+e.length+1,S=x+1;s.push(T,E,S),s.push(v,S,E)}this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bu(e.points,e.segments,e.phiStart,e.phiLength)}}class tr extends bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,p=e/o,h=t/l,f=[],g=[],M=[],_=[];for(let d=0;d<u;d++){const m=d*h-a;for(let y=0;y<c;y++){const x=y*p-s;g.push(x,-m,0),M.push(0,0,1),_.push(y/o),_.push(1-d/l)}}for(let d=0;d<l;d++)for(let m=0;m<o;m++){const y=m+c*d,x=m+c*(d+1),T=m+1+c*(d+1),E=m+1+c*d;f.push(y,x,E),f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(M,3)),this.setAttribute("uv",new Je(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tr(e.width,e.height,e.widthSegments,e.heightSegments)}}class ei extends bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],p=new H,h=new H,f=[],g=[],M=[],_=[];for(let d=0;d<=i;d++){const m=[],y=d/i,x=a+y*o,T=e*Math.cos(x),E=Math.sqrt(e*e-T*T);let v=0;d===0&&a===0?v=.5/t:d===i&&l===Math.PI&&(v=-.5/t);for(let S=0;S<=t;S++){const I=S/t,A=r+I*s;p.x=-E*Math.cos(A),p.y=T,p.z=E*Math.sin(A),g.push(p.x,p.y,p.z),h.copy(p).normalize(),M.push(h.x,h.y,h.z),_.push(I+v,1-y),m.push(c++)}u.push(m)}for(let d=0;d<i;d++)for(let m=0;m<t;m++){const y=u[d][m+1],x=u[d][m],T=u[d+1][m],E=u[d+1][m+1];(d!==0||a>0)&&f.push(y,x,E),(d!==i-1||l<Math.PI)&&f.push(x,T,E)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(M,3)),this.setAttribute("uv",new Je(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ei(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class kn extends bt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],p=[],h=new H,f=new H,g=new H;for(let M=0;M<=i;M++){const _=a+M/i*o;for(let d=0;d<=r;d++){const m=d/r*s;f.x=(e+t*Math.cos(_))*Math.cos(m),f.y=(e+t*Math.cos(_))*Math.sin(m),f.z=t*Math.sin(_),c.push(f.x,f.y,f.z),h.x=e*Math.cos(m),h.y=e*Math.sin(m),g.subVectors(f,h).normalize(),u.push(g.x,g.y,g.z),p.push(d/r),p.push(M/i)}}for(let M=1;M<=i;M++)for(let _=1;_<=r;_++){const d=(r+1)*M+_-1,m=(r+1)*(M-1)+_-1,y=(r+1)*(M-1)+_,x=(r+1)*M+_;l.push(d,m,x),l.push(m,y,x)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class Qp extends bt{constructor(e=new Jp(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new H,l=new H,c=new Se;let u=new H;const p=[],h=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Je(p,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function M(){for(let y=0;y<t;y++)_(y);_(s===!1?t:0),m(),d()}function _(y){u=e.getPointAt(y/t,u);const x=a.normals[y],T=a.binormals[y];for(let E=0;E<=r;E++){const v=E/r*Math.PI*2,S=Math.sin(v),I=-Math.cos(v);l.x=I*x.x+S*T.x,l.y=I*x.y+S*T.y,l.z=I*x.z+S*T.z,l.normalize(),h.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,p.push(o.x,o.y,o.z)}}function d(){for(let y=1;y<=t;y++)for(let x=1;x<=r;x++){const T=(r+1)*(y-1)+(x-1),E=(r+1)*y+(x-1),v=(r+1)*y+x,S=(r+1)*(y-1)+x;g.push(T,E,S),g.push(E,v,S)}}function m(){for(let y=0;y<=t;y++)for(let x=0;x<=r;x++)c.x=y/t,c.y=x/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Qp(new gw[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function _a(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(ag(r))r.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(ag(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Tn(n){const e={};for(let t=0;t<n.length;t++){const i=_a(n[t]);for(const r in i)e[r]=i[r]}return e}function ag(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function vw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Wx(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}const ko={clone:_a,merge:Tn};var _w=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_w,this.fragmentShader=xw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_a(e.uniforms),this.uniformsGroups=vw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Se().fromArray(r.value);break;case"v3":this.uniforms[i].value=new H().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Lt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new We().fromArray(r.value);break;case"m4":this.uniforms[i].value=new ct().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Xx extends Rn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class mt extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yw extends Ci{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=wu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class og extends Ci{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Oe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Mw extends Ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=wu,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Sw extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=d1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ww extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class $o extends wt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Yx extends $o{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Uf=new ct,lg=new H,cg=new H;class jp{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Se(512,512),this.mapType=Jn,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new Se(1,1),this._viewportCount=1,this._viewports=[new Lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;lg.setFromMatrixPosition(e.matrixWorld),t.position.copy(lg),cg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Uf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Uf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===zo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Uf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Hl=new H,Gl=new vs,Ii=new H;class qx extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Hl,Gl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,Ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Hl,Gl,Ii),Ii.x===1&&Ii.y===1&&Ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,Ii.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const _r=new H,ug=new Se,fg=new Se;class On extends qx{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=eu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(of*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eu*2*Math.atan(Math.tan(of*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,ug,fg),t.subVectors(fg,ug)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(of*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Ew extends jp{constructor(){super(new On(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=eu*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class $x extends $o{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Ew}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Tw extends jp{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}}class Pd extends $o{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Tw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class em extends qx{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Aw extends jp{constructor(){super(new em(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ld extends $o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Aw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Fs=-90,Os=1;class Id extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new On(Fs,Os,e,t);r.layers=this.layers,this.add(r);const s=new On(Fs,Os,e,t);s.layers=this.layers,this.add(s);const a=new On(Fs,Os,e,t);a.layers=this.layers,this.add(a);const o=new On(Fs,Os,e,t);o.layers=this.layers,this.add(o);const l=new On(Fs,Os,e,t);l.layers=this.layers,this.add(l);const c=new On(Fs,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class bw extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Rw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Cw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Cw(){this._document.hidden===!1&&this.reset()}function hg(n,e,t,i){const r=Pw(i);switch(t){case Mx:return n*e;case Hp:return n*e/r.components*r.byteLength;case Gp:return n*e/r.components*r.byteLength;case hs:return n*e*2/r.components*r.byteLength;case Vp:return n*e*2/r.components*r.byteLength;case Sx:return n*e*3/r.components*r.byteLength;case zi:return n*e*4/r.components*r.byteLength;case Wp:return n*e*4/r.components*r.byteLength;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vc:case _c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ed:case nd:return Math.max(n,16)*Math.max(e,8)/4;case jh:case td:return Math.max(n,8)*Math.max(e,8)/2;case id:case rd:case ad:case od:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sd:case $c:case ld:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ud:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case hd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case dd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case pd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case md:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case gd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _d:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case xd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Md:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wd:case Ed:case Td:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ad:case bd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Kc:case Rd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pw(n){switch(n){case Jn:case vx:return{byteLength:1,components:1};case Oo:case _x:case Pn:return{byteLength:2,components:1};case Bp:case kp:return{byteLength:2,components:4};case Hi:case zp:case wi:return{byteLength:4,components:1};case xx:case yx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lp}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kx(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Lw(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,p=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){const u=l.array,p=l.updateRanges;if(n.bindBuffer(c,o),p.length===0)n.bufferSubData(c,0,u);else{p.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<p.length;f++){const g=p[h],M=p[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++h,p[h]=M)}p.length=h+1;for(let f=0,g=p.length;f<g;f++){const M=p[f];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Iw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nw=`#ifdef USE_ALPHAHASH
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
#endif`,Dw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ow=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zw=`#ifdef USE_AOMAP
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
#endif`,Bw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kw=`#ifdef USE_BATCHING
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
#endif`,Hw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ww=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xw=`#ifdef USE_IRIDESCENCE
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
#endif`,Yw=`#ifdef USE_BUMPMAP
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
#endif`,qw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$w=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tE=`#define PI 3.141592653589793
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
} // validated`,nE=`vec3 transformedNormal = objectNormal;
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
#endif`,iE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,aE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oE="gl_FragColor = linearToOutputTexel( gl_FragColor );",lE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cE=`#ifdef USE_ENVMAP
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
#endif`,uE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fE=`#ifdef USE_ENVMAP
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
#endif`,hE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dE=`#ifdef USE_ENVMAP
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
#endif`,pE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_E=`#ifdef USE_GRADIENTMAP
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
}`,xE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ME=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,SE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,EE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
#endif`,CE=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,PE=`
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,LE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,IE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,NE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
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
#endif`,DE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,FE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,BE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HE=`#if defined( USE_POINTS_UV )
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
#endif`,GE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,VE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,YE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qE=`#ifdef USE_MORPHTARGETS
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
#endif`,$E=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ZE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,JE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eT=`#ifdef USE_NORMALMAP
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
#endif`,tT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,uT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
#endif`,pT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gT=`float getShadowMask() {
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
}`,vT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_T=`#ifdef USE_SKINNING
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
#endif`,xT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yT=`#ifdef USE_SKINNING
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
#endif`,MT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ST=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ET=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,TT=`#ifdef USE_TRANSMISSION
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
#endif`,AT=`#ifdef USE_TRANSMISSION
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
#endif`,bT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,RT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,CT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,PT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const LT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IT=`uniform sampler2D t2D;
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
}`,NT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DT=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,FT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,OT=`#include <common>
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
}`,zT=`#if DEPTH_PACKING == 3200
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
}`,BT=`#define DISTANCE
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
}`,kT=`#define DISTANCE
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
}`,HT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VT=`uniform float scale;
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
}`,WT=`uniform vec3 diffuse;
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
}`,XT=`#include <common>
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
}`,YT=`uniform vec3 diffuse;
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
}`,qT=`#define LAMBERT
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
}`,$T=`#define LAMBERT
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
}`,KT=`#define MATCAP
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
}`,ZT=`#define MATCAP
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
}`,JT=`#define NORMAL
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
}`,QT=`#define NORMAL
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
}`,jT=`#define PHONG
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
}`,e2=`#define PHONG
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
}`,t2=`#define STANDARD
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
}`,n2=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`,i2=`#define TOON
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
}`,r2=`#define TOON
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
}`,s2=`uniform float size;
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
}`,a2=`uniform vec3 diffuse;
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
}`,o2=`#include <common>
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
}`,l2=`uniform vec3 color;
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
}`,c2=`uniform float rotation;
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
}`,u2=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Iw,alphahash_pars_fragment:Nw,alphamap_fragment:Dw,alphamap_pars_fragment:Uw,alphatest_fragment:Fw,alphatest_pars_fragment:Ow,aomap_fragment:zw,aomap_pars_fragment:Bw,batching_pars_vertex:kw,batching_vertex:Hw,begin_vertex:Gw,beginnormal_vertex:Vw,bsdfs:Ww,iridescence_fragment:Xw,bumpmap_pars_fragment:Yw,clipping_planes_fragment:qw,clipping_planes_pars_fragment:$w,clipping_planes_pars_vertex:Kw,clipping_planes_vertex:Zw,color_fragment:Jw,color_pars_fragment:Qw,color_pars_vertex:jw,color_vertex:eE,common:tE,defaultnormal_vertex:nE,displacementmap_pars_vertex:iE,displacementmap_vertex:rE,emissivemap_fragment:sE,emissivemap_pars_fragment:aE,colorspace_fragment:oE,colorspace_pars_fragment:lE,envmap_fragment:cE,envmap_common_pars_fragment:uE,envmap_pars_fragment:fE,envmap_pars_vertex:hE,envmap_physical_pars_fragment:wE,envmap_vertex:dE,fog_vertex:pE,fog_pars_vertex:mE,fog_fragment:gE,fog_pars_fragment:vE,gradientmap_pars_fragment:_E,lightmap_pars_fragment:xE,lights_lambert_fragment:yE,lights_lambert_pars_fragment:ME,lights_pars_begin:SE,lights_toon_fragment:EE,lights_toon_pars_fragment:TE,lights_phong_fragment:AE,lights_phong_pars_fragment:bE,lights_physical_fragment:RE,lights_physical_pars_fragment:CE,lights_fragment_begin:PE,lights_fragment_maps:LE,lights_fragment_end:IE,lightprobes_pars_fragment:NE,logdepthbuf_fragment:DE,logdepthbuf_pars_fragment:UE,logdepthbuf_pars_vertex:FE,logdepthbuf_vertex:OE,map_fragment:zE,map_pars_fragment:BE,map_particle_fragment:kE,map_particle_pars_fragment:HE,metalnessmap_fragment:GE,metalnessmap_pars_fragment:VE,morphinstance_vertex:WE,morphcolor_vertex:XE,morphnormal_vertex:YE,morphtarget_pars_vertex:qE,morphtarget_vertex:$E,normal_fragment_begin:KE,normal_fragment_maps:ZE,normal_pars_fragment:JE,normal_pars_vertex:QE,normal_vertex:jE,normalmap_pars_fragment:eT,clearcoat_normal_fragment_begin:tT,clearcoat_normal_fragment_maps:nT,clearcoat_pars_fragment:iT,iridescence_pars_fragment:rT,opaque_fragment:sT,packing:aT,premultiplied_alpha_fragment:oT,project_vertex:lT,dithering_fragment:cT,dithering_pars_fragment:uT,roughnessmap_fragment:fT,roughnessmap_pars_fragment:hT,shadowmap_pars_fragment:dT,shadowmap_pars_vertex:pT,shadowmap_vertex:mT,shadowmask_pars_fragment:gT,skinbase_vertex:vT,skinning_pars_vertex:_T,skinning_vertex:xT,skinnormal_vertex:yT,specularmap_fragment:MT,specularmap_pars_fragment:ST,tonemapping_fragment:wT,tonemapping_pars_fragment:ET,transmission_fragment:TT,transmission_pars_fragment:AT,uv_pars_fragment:bT,uv_pars_vertex:RT,uv_vertex:CT,worldpos_vertex:PT,background_vert:LT,background_frag:IT,backgroundCube_vert:NT,backgroundCube_frag:DT,cube_vert:UT,cube_frag:FT,depth_vert:OT,depth_frag:zT,distance_vert:BT,distance_frag:kT,equirect_vert:HT,equirect_frag:GT,linedashed_vert:VT,linedashed_frag:WT,meshbasic_vert:XT,meshbasic_frag:YT,meshlambert_vert:qT,meshlambert_frag:$T,meshmatcap_vert:KT,meshmatcap_frag:ZT,meshnormal_vert:JT,meshnormal_frag:QT,meshphong_vert:jT,meshphong_frag:e2,meshphysical_vert:t2,meshphysical_frag:n2,meshtoon_vert:i2,meshtoon_frag:r2,points_vert:s2,points_frag:a2,shadow_vert:o2,shadow_frag:l2,sprite_vert:c2,sprite_frag:u2},be={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},Ui={basic:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:Tn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:Tn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:Tn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new Oe(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:Tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:Tn([be.points,be.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:Tn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:Tn([be.common,be.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:Tn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:Tn([be.sprite,be.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:Tn([be.common,be.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:Tn([be.lights,be.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ui.physical={uniforms:Tn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new We},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};const Vl={r:0,b:0,g:0},f2=new ct,Zx=new We;Zx.set(-1,0,0,0,1,0,0,0,1);function h2(n,e,t,i,r,s){const a=new Oe(0);let o=r===!0?0:1,l,c,u=null,p=0,h=null;function f(m){let y=m.isScene===!0?m.background:null;if(y&&y.isTexture){const x=m.backgroundBlurriness>0;y=e.get(y,x)}return y}function g(m){let y=!1;const x=f(m);x===null?_(a,o):x&&x.isColor&&(_(x,1),y=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||y)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(m,y){const x=f(y);x&&x.isCubeTexture?(c===void 0&&(c=new dt(new qe(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:_a(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(f2.makeRotationFromEuler(y.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zx),c.material.toneMapped=nt.getTransfer(x.colorSpace)!==ft,(u!==x||p!==x.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,p=x.version,h=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new dt(new tr(2,2),new Rn({name:"BackgroundMaterial",uniforms:_a(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=nt.getTransfer(x.colorSpace)!==ft,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||p!==x.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,p=x.version,h=n.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,y){m.getRGB(Vl,Wx(n)),t.buffers.color.setClear(Vl.r,Vl.g,Vl.b,y,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(m,y=1){a.set(m),o=y,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(m){o=m,_(a,o)},render:g,addToRenderList:M,dispose:d}}function d2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(w,R,L,P,z){let V=!1;const D=p(w,P,L,R);s!==D&&(s=D,c(s.object)),V=f(w,P,L,z),V&&g(w,P,L,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,x(w,R,L,P),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function p(w,R,L,P){const z=P.wireframe===!0;let V=i[R.id];V===void 0&&(V={},i[R.id]=V);const D=w.isInstancedMesh===!0?w.id:0;let O=V[D];O===void 0&&(O={},V[D]=O);let F=O[L.id];F===void 0&&(F={},O[L.id]=F);let B=F[z];return B===void 0&&(B=h(l()),F[z]=B),B}function h(w){const R=[],L=[],P=[];for(let z=0;z<t;z++)R[z]=0,L[z]=0,P[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:P,object:w,attributes:{},index:null}}function f(w,R,L,P){const z=s.attributes,V=R.attributes;let D=0;const O=L.getAttributes();for(const F in O)if(O[F].location>=0){const W=z[F];let te=V[F];if(te===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(te=w.instanceColor)),W===void 0||W.attribute!==te||te&&W.data!==te.data)return!0;D++}return s.attributesNum!==D||s.index!==P}function g(w,R,L,P){const z={},V=R.attributes;let D=0;const O=L.getAttributes();for(const F in O)if(O[F].location>=0){let W=V[F];W===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(W=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(W=w.instanceColor));const te={};te.attribute=W,W&&W.data&&(te.data=W.data),z[F]=te,D++}s.attributes=z,s.attributesNum=D,s.index=P}function M(){const w=s.newAttributes;for(let R=0,L=w.length;R<L;R++)w[R]=0}function _(w){d(w,0)}function d(w,R){const L=s.newAttributes,P=s.enabledAttributes,z=s.attributeDivisors;L[w]=1,P[w]===0&&(n.enableVertexAttribArray(w),P[w]=1),z[w]!==R&&(n.vertexAttribDivisor(w,R),z[w]=R)}function m(){const w=s.newAttributes,R=s.enabledAttributes;for(let L=0,P=R.length;L<P;L++)R[L]!==w[L]&&(n.disableVertexAttribArray(L),R[L]=0)}function y(w,R,L,P,z,V,D){D===!0?n.vertexAttribIPointer(w,R,L,z,V):n.vertexAttribPointer(w,R,L,P,z,V)}function x(w,R,L,P){M();const z=P.attributes,V=L.getAttributes(),D=R.defaultAttributeValues;for(const O in V){const F=V[O];if(F.location>=0){let B=z[O];if(B===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),B!==void 0){const W=B.normalized,te=B.itemSize,ae=e.get(B);if(ae===void 0)continue;const K=ae.buffer,re=ae.type,oe=ae.bytesPerElement,de=re===n.INT||re===n.UNSIGNED_INT||B.gpuType===zp;if(B.isInterleavedBufferAttribute){const fe=B.data,Te=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Be=B.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ce=0;Ce<F.locationSize;Ce++)d(F.location+Ce,fe.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ce=0;Ce<F.locationSize;Ce++)_(F.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ce=0;Ce<F.locationSize;Ce++)y(F.location+Ce,te/F.locationSize,re,W,Te*oe,(Be+te/F.locationSize*Ce)*oe,de)}else{if(B.isInstancedBufferAttribute){for(let fe=0;fe<F.locationSize;fe++)d(F.location+fe,B.meshPerAttribute);w.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let fe=0;fe<F.locationSize;fe++)_(F.location+fe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let fe=0;fe<F.locationSize;fe++)y(F.location+fe,te/F.locationSize,re,W,te*oe,te/F.locationSize*fe*oe,de)}}else if(D!==void 0){const W=D[O];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(F.location,W);break;case 3:n.vertexAttrib3fv(F.location,W);break;case 4:n.vertexAttrib4fv(F.location,W);break;default:n.vertexAttrib1fv(F.location,W)}}}}m()}function T(){I();for(const w in i){const R=i[w];for(const L in R){const P=R[L];for(const z in P){const V=P[z];for(const D in V)u(V[D].object),delete V[D];delete P[z]}}delete i[w]}}function E(w){if(i[w.id]===void 0)return;const R=i[w.id];for(const L in R){const P=R[L];for(const z in P){const V=P[z];for(const D in V)u(V[D].object),delete V[D];delete P[z]}}delete i[w.id]}function v(w){for(const R in i){const L=i[R];for(const P in L){const z=L[P];if(z[w.id]===void 0)continue;const V=z[w.id];for(const D in V)u(V[D].object),delete V[D];delete z[w.id]}}}function S(w){for(const R in i){const L=i[R],P=w.isInstancedMesh===!0?w.id:0,z=L[P];if(z!==void 0){for(const V in z){const D=z[V];for(const O in D)u(D[O].object),delete D[O];delete z[V]}delete L[P],Object.keys(L).length===0&&delete i[R]}}}function I(){A(),a=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:A,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:_,disableUnusedAttributes:m}}function p2(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function m2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==zi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const S=v===Pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Jn&&v!==wi&&!S&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Ve("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:x,maxSamples:T,samples:E}}function g2(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Mr,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){const f=p.length!==0||h||i!==0||r;return r=h,i=p.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,f){const g=p.clippingPlanes,M=p.clipIntersection,_=p.clipShadows,d=n.get(p);if(!r||g===null||g.length===0||s&&!_)s?u(null):c();else{const m=s?0:i,y=m*4;let x=d.clippingState||null;l.value=x,x=u(g,h,y,f);for(let T=0;T!==y;++T)x[T]=t[T];d.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,f,g){const M=p!==null?p.length:0;let _=null;if(M!==0){if(_=l.value,g!==!0||_===null){const d=f+M*4,m=h.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<d)&&(_=new Float32Array(d));for(let y=0,x=f;y!==M;++y,x+=4)a.copy(p[y]).applyMatrix4(m,o),a.normal.toArray(_,x),_[x+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,_}}class tm extends Ln{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Bx(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new qe(5,5,5),s=new Rn({name:"CubemapFromEquirect",uniforms:_a(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:ss});s.uniforms.tEquirect.value=t;const a=new dt(r,s),o=t.minFilter;return t.minFilter===br&&(t.minFilter=Bn),new Id(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const dg=256,v2=3,_2=20,Jx=256,Qx=16,x2=3,y2=new H,M2=new Oe;class Ho{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Id(1,10,null),this._boxMesh=new dt(new qe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=y2}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const p=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(M2));const _=new Id(i,r,u);return _.position.copy(o),_.update(l,e),l.autoClear=p,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=g,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dg,A1(e))}_fromTexture(e,t){e.mapping===da||e.mapping===Uo?this._setSize(e.image.length===0?dg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=pg(e,!1,!1),i=Math.log2(e)-v2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===da||e.mapping===Uo?(this._cubemapMaterial===null&&(this._cubemapMaterial=gg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=S2(),this._integrationMaterial=w2());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Qx);for(let a=0;a<=i;a++){const o=Ho.lodToRoughness(a,i);if(a>i-x2)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Jx*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=E2());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function pg(n,e,t){return new tm(n,{minFilter:br,generateMipmaps:e,type:Pn,colorSpace:Zc,depthBuffer:t})}function Ko(n,e,t){return new Rn({name:n,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:_n,blending:ss,depthTest:!1,depthWrite:!1})}function S2(){return Ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jx}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function w2(){return Ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qx}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function E2(){return Ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function mg(){return Ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function gg(){return Ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function T2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?a(h):s(h)}function s(h){if(h&&h.isTexture){const f=h.mapping;if(f===nf||f===rf)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const M=new tm(g.height);return M.fromEquirectangularTexture(n,h),e.set(h,M),h.addEventListener("dispose",c),o(M.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){const f=h.mapping,g=f===nf||f===rf,M=f===da||f===Uo;if(g||M){let _=t.get(h);const d=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Ho(n)),_=g?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),_.texture;if(_!==void 0)return _.texture;{const m=h.image;return g&&m&&m.height>0||M&&m&&l(m)?(i===null&&(i=new Ho(n)),_=g?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,t.set(h,_),h.addEventListener("dispose",u),_.texture):null}}}return h}function o(h,f){return f===nf?h.mapping=da:f===rf&&(h.mapping=Uo),h}function l(h){let f=0;const g=6;for(let M=0;M<g;M++)h[M]!==void 0&&f++;return f===g}function c(h){const f=h.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){const f=h.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function A2(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&yc("WebGLRenderer: "+i+" extension not supported."),r}}}function b2(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const M=s.get(g);M&&(e.remove(M),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(g){const M=g.attributes;for(const _ in M)e.update(M[_],n.ARRAY_BUFFER)}function p(g){const M=g.index,_=g.attributes.position;let d=0;if(_===void 0)return;const m=M!==null?M.array.length:_.array.length/3-1,y=_.count>=65535?Dx:Nx,x=new y(Math.ceil(m/3)*6,1),T=x.array;if(M!==null){const v=M.array;d=M.version;for(let S=0,I=0;S<m;S+=3){const A=v[S+0],w=v[S+1],R=v[S+2];T[I++]=A,T[I++]=w,T[I++]=w,T[I++]=R,T[I++]=R,T[I++]=A}}else{d=_.version;for(let v=0,S=0;v<m;v+=3){const I=v+0,A=v+1,w=v+2;T[S++]=I,T[S++]=A,T[S++]=A,T[S++]=w,T[S++]=w,T[S++]=I}}x.version=d;const E=s.get(g);E&&e.remove(E),s.set(g,x)}function h(g){const M=s.get(g);if(M){const _=g.index;_!==null&&M.version<_.version&&p(g)}else p(g);return s.get(g)}function f(){for(const g in r){const M=r[g].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function R2(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,h){n.drawElements(i,h,s,p*a),t.update(h,i,1)}function c(p,h,f){f!==0&&(n.drawElementsInstanced(i,h,s,p*a,f),t.update(h,i,f))}function u(p,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,f);let M=0;for(let _=0;_<f;_++)M+=h[_];t.update(M,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function C2(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:ot("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function P2(n,e,t){const i=new WeakMap,r=new Lt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==p){let A=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",A)};var f=A;h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),M===!0&&(x=2),_===!0&&(x=3);let T=o.attributes.position.count*x,E=1;T>e.maxTextureSize&&(E=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const v=new Float32Array(T*E*4*p),S=new Px(v,T,E,p);S.type=wi,S.needsUpdate=!0;const I=x*4;for(let w=0;w<p;w++){const R=d[w],L=m[w],P=y[w],z=T*E*4*w;for(let V=0;V<R.count;V++){const D=V*I;g===!0&&(r.fromBufferAttribute(R,V),v[z+D+0]=r.x,v[z+D+1]=r.y,v[z+D+2]=r.z,v[z+D+3]=0),M===!0&&(r.fromBufferAttribute(L,V),v[z+D+4]=r.x,v[z+D+5]=r.y,v[z+D+6]=r.z,v[z+D+7]=0),_===!0&&(r.fromBufferAttribute(P,V),v[z+D+8]=r.x,v[z+D+9]=r.y,v[z+D+10]=r.z,v[z+D+11]=P.itemSize===4?r.w:1)}}h={count:p,texture:S,size:new Se(T,E)},i.set(o,h),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let _=0;_<c.length;_++)g+=c[_];const M=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function L2(n,e,t,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,p=c.geometry,h=e.get(c,p);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const I2={[Ip]:"LINEAR_TONE_MAPPING",[Np]:"REINHARD_TONE_MAPPING",[Dp]:"CINEON_TONE_MAPPING",[Eu]:"ACES_FILMIC_TONE_MAPPING",[Fp]:"AGX_TONE_MAPPING",[Op]:"NEUTRAL_TONE_MAPPING",[Up]:"CUSTOM_TONE_MAPPING"};function N2(n,e,t,i,r,s){const a=new Ln(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new bt;u.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Je([0,2,0,0,2,0],2));const p=new Xx({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new dt(u,p),f=new em(-1,1,1,-1,0,1);let g=null,M=null,_=!1,d,m=null,y=[],x=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),l!==null&&l.setSize(T,E);for(let v=0;v<y.length;v++){const S=y[v];S.setSize&&S.setSize(T,E)}},this.setEffects=function(T){y=T,x=y.length>0&&y[0].isRenderPass===!0;const E=a.width,v=a.height;y.length>0&&o===null&&(o=new Ln(E,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new Ln(E,v,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&y.some(I=>I.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new ga(E,v),s===!0&&(c.format=Rr,c.type=pa)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let I=0;I<y.length;I++){const A=y[I];A.setSize&&A.setSize(E,v),S&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(T,E){if(_||T.toneMapping===rr&&y.length===0)return!1;if(m=E,E!==null){const v=E.width,S=E.height;(a.width!==v||a.height!==S)&&this.setSize(v,S)}return x===!1&&T.setRenderTarget(a),d=T.toneMapping,T.toneMapping=rr,!0},this.hasRenderPass=function(){return x},this.end=function(T,E){T.toneMapping=d,_=!0;let v=a,S=o;for(let I=0;I<y.length;I++){const A=y[I];A.enabled!==!1&&(A.render(T,S,v,E),A.needsSwap!==!1&&(v=S,S=S===o?l:o))}if(g!==T.outputColorSpace||M!==T.toneMapping){g=T.outputColorSpace,M=T.toneMapping,p.defines={},nt.getTransfer(g)===ft&&(p.defines.SRGB_TRANSFER="");const I=I2[M];I&&(p.defines[I]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(m),T.render(h,f),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}const jx=new xn,ey=new ga(1,1),ty=new kx(1),ny=new Px,iy=new I1,ry=new Bx,vg=[],_g=[],xg=new Float32Array(16),yg=new Float32Array(9),Mg=new Float32Array(4);function wa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=vg[r];if(s===void 0&&(s=new Float32Array(r),vg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Yt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function qt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ru(n,e){let t=_g[e];t===void 0&&(t=new Int32Array(e),_g[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function D2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function U2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2fv(this.addr,e),qt(t,e)}}function F2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Yt(t,e))return;n.uniform3fv(this.addr,e),qt(t,e)}}function O2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4fv(this.addr,e),qt(t,e)}}function z2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,i))return;Mg.set(i),n.uniformMatrix2fv(this.addr,!1,Mg),qt(t,i)}}function B2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,i))return;yg.set(i),n.uniformMatrix3fv(this.addr,!1,yg),qt(t,i)}}function k2(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Yt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Yt(t,i))return;xg.set(i),n.uniformMatrix4fv(this.addr,!1,xg),qt(t,i)}}function H2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function G2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2iv(this.addr,e),qt(t,e)}}function V2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3iv(this.addr,e),qt(t,e)}}function W2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4iv(this.addr,e),qt(t,e)}}function X2(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Y2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Yt(t,e))return;n.uniform2uiv(this.addr,e),qt(t,e)}}function q2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Yt(t,e))return;n.uniform3uiv(this.addr,e),qt(t,e)}}function $2(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Yt(t,e))return;n.uniform4uiv(this.addr,e),qt(t,e)}}function Cu(n){return n.version===0&&(n.compareFunction=Tx,n.needsUpdate=!0),n}function K2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Cu(ey):s=jx,t.setTexture2D(e||s,r)}function Z2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||iy,r)}function J2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Cu(ty):s=ry,t.setTextureCube(e||s,r)}function Q2(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||ny,r)}function j2(n){switch(n){case 5126:return D2;case 35664:return U2;case 35665:return F2;case 35666:return O2;case 35674:return z2;case 35675:return B2;case 35676:return k2;case 5124:case 35670:return H2;case 35667:case 35671:return G2;case 35668:case 35672:return V2;case 35669:case 35673:return W2;case 5125:return X2;case 36294:return Y2;case 36295:return q2;case 36296:return $2;case 35678:case 36198:case 36298:case 36306:case 35682:return K2;case 35679:case 36299:case 36307:return Z2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return Q2}}function eA(n,e){n.uniform1fv(this.addr,e)}function tA(n,e){const t=wa(e,this.size,2);n.uniform2fv(this.addr,t)}function nA(n,e){const t=wa(e,this.size,3);n.uniform3fv(this.addr,t)}function iA(n,e){const t=wa(e,this.size,4);n.uniform4fv(this.addr,t)}function rA(n,e){const t=wa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function sA(n,e){const t=wa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function aA(n,e){const t=wa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function oA(n,e){n.uniform1iv(this.addr,e)}function lA(n,e){n.uniform2iv(this.addr,e)}function cA(n,e){n.uniform3iv(this.addr,e)}function uA(n,e){n.uniform4iv(this.addr,e)}function fA(n,e){n.uniform1uiv(this.addr,e)}function hA(n,e){n.uniform2uiv(this.addr,e)}function dA(n,e){n.uniform3uiv(this.addr,e)}function pA(n,e){n.uniform4uiv(this.addr,e)}function mA(n,e,t){const i=this.cache,r=e.length,s=Ru(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Cu(ey):a=jx;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function gA(n,e,t){const i=this.cache,r=e.length,s=Ru(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||iy,s[a])}function vA(n,e,t){const i=this.cache,r=e.length,s=Ru(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Cu(ty):a=ry;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function _A(n,e,t){const i=this.cache,r=e.length,s=Ru(t,r);Yt(i,s)||(n.uniform1iv(this.addr,s),qt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||ny,s[a])}function xA(n){switch(n){case 5126:return eA;case 35664:return tA;case 35665:return nA;case 35666:return iA;case 35674:return rA;case 35675:return sA;case 35676:return aA;case 5124:case 35670:return oA;case 35667:case 35671:return lA;case 35668:case 35672:return cA;case 35669:case 35673:return uA;case 5125:return fA;case 36294:return hA;case 36295:return dA;case 36296:return pA;case 35678:case 36198:case 36298:case 36306:case 35682:return mA;case 35679:case 36299:case 36307:return gA;case 35680:case 36300:case 36308:case 36293:return vA;case 36289:case 36303:case 36311:case 36292:return _A}}class yA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=j2(t.type)}}class MA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xA(t.type)}}class SA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Ff=/(\w+)(\])?(\[|\.)?/g;function Sg(n,e){n.seq.push(e),n.map[e.id]=e}function wA(n,e,t){const i=n.name,r=i.length;for(Ff.lastIndex=0;;){const s=Ff.exec(i),a=Ff.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Sg(t,c===void 0?new yA(o,n,e):new MA(o,n,e));break}else{let p=t.map[o];p===void 0&&(p=new SA(o),Sg(t,p)),t=p}}}class Mc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);wA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function wg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const EA=37297;let TA=0;function AA(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Eg=new We;function bA(n){nt._getMatrix(Eg,nt.workingColorSpace,n);const e=`mat3( ${Eg.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Jc:return[e,"LinearTransferOETF"];case ft:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+AA(n.getShaderSource(e),o)}else return s}function RA(n,e){const t=bA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const CA={[Ip]:"Linear",[Np]:"Reinhard",[Dp]:"Cineon",[Eu]:"ACESFilmic",[Fp]:"AgX",[Op]:"Neutral",[Up]:"Custom"};function PA(n,e){const t=CA[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Wl=new H;function LA(){nt.getLuminanceCoefficients(Wl);const n=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function NA(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function DA(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function eo(n){return n!==""}function Ag(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const UA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nd(n){return n.replace(UA,FA)}function FA(n,e){const t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nd(t)}const OA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rg(n){return n.replace(OA,zA)}function zA(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Cg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const BA={[pc]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};function kA(n){return BA[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const HA={[Uo]:"ENVMAP_MODE_REFRACTION"};function GA(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":HA[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const VA={[wu]:"ENVMAP_BLENDING_MULTIPLY",[u1]:"ENVMAP_BLENDING_MIX",[f1]:"ENVMAP_BLENDING_ADD"};function WA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":VA[n.combine]||"ENVMAP_BLENDING_NONE"}function XA(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=kA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=GA(t),p=WA(t),h=IA(t),f=NA(s),g=r.createProgram();let M,_,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(eo).join(`
`),M.length>0&&(M+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(eo).join(`
`),_.length>0&&(_+=`
`)):(M=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),_=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==rr?"#define TONE_MAPPING":"",t.toneMapping!==rr?Ke.tonemapping_pars_fragment:"",t.toneMapping!==rr?PA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,RA("linearToOutputTexel",t.outputColorSpace),LA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(eo).join(`
`)),a=Nd(a),a=Ag(a,t),a=bg(a,t),o=Nd(o),o=Ag(o,t),o=bg(o,t),a=Rg(a),o=Rg(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,_=["#define varying in",t.glslVersion===R0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===R0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const m=d+M+a,y=d+_+o,x=wg(r,r.VERTEX_SHADER,m),T=wg(r,r.FRAGMENT_SHADER,y);r.attachShader(g,x),r.attachShader(g,T),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(A){if(n.debug.checkShaderErrors){const w=r.getProgramInfoLog(g)||"",R=r.getShaderInfoLog(x)||"",L=r.getShaderInfoLog(T)||"",P=w.trim(),z=R.trim(),V=L.trim();let D=!0,O=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,x,T);else{const F=Tg(r,x,"vertex"),B=Tg(r,T,"fragment");ot("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+P+`
`+F+`
`+B)}else P!==""?Ve("WebGLProgram: Program Info Log:",P):(z===""||V==="")&&(O=!1);O&&(A.diagnostics={runnable:D,programLog:P,vertexShader:{log:z,prefix:M},fragmentShader:{log:V,prefix:_}})}r.deleteShader(x),r.deleteShader(T),v=new Mc(r,g),S=DA(r,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(g,EA)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=TA++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=T,this}let YA=0;class qA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new $A(e),t.set(e,i)),i}}class $A{constructor(e){this.id=YA++,this.code=e,this.usedTimes=0}}function KA(n){return n===hs||n===$c||n===Kc}function ZA(n,e,t,i,r,s){const a=new Lx,o=new qA,l=new Set,c=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,S,I,A,w,R){const L=A.fog,P=w.geometry,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,V=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,D=e.get(v.envMap||z,V),O=h[v.type];let F=i.precision;v.precision!==null&&(F=i.getMaxPrecision(v.precision),F!==v.precision&&Ve("WebGLProgram.getParameters:",v.precision,"not supported, using",F,"instead."));const B=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,W=B!==void 0?B.length:0;let te=0;P.morphAttributes.position!==void 0&&(te=1),P.morphAttributes.normal!==void 0&&(te=2),P.morphAttributes.color!==void 0&&(te=3);let ae,K,re,oe;if(O){const _e=Ui[O];ae=_e.vertexShader,K=_e.fragmentShader}else{ae=v.vertexShader,K=v.fragmentShader;const _e=o.getVertexShaderStage(v),$e=o.getFragmentShaderStage(v);o.update(v,_e,$e),re=_e.id,oe=$e.id}const de=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Te=w.isInstancedMesh===!0,Be=w.isBatchedMesh===!0,Ce=!!v.map,Ge=!!v.matcap,ze=!!D,ke=ze&&D.isPMREMTexture===!0,yt=!!v.aoMap,Et=!!v.lightMap,Ye=!!v.bumpMap&&v.wireframe===!1,rt=!!v.normalMap,$t=!!v.displacementMap,he=!!v.emissiveMap,Ut=!!v.metalnessMap,zt=!!v.roughnessMap,Kt=v.anisotropy>0,q=v.clearcoat>0,tn=v.diffuseRoughness>0,it=v.dispersion>0,ht=v.retroreflectivity>0,Me=v.iridescence>0,ut=v.sheen>0,Pe=v.transmission>0,He=Kt&&!!v.anisotropyMap,N=q&&!!v.clearcoatMap,b=q&&!!v.clearcoatNormalMap,J=q&&!!v.clearcoatRoughnessMap,ue=tn&&!!v.diffuseRoughnessMap,le=Me&&!!v.iridescenceMap,xe=Me&&!!v.iridescenceThicknessMap,ye=ut&&!!v.sheenColorMap,G=ut&&!!v.sheenRoughnessMap,X=!!v.specularMap,ne=!!v.specularColorMap,U=!!v.specularIntensityMap,ie=Pe&&!!v.transmissionMap,ee=Pe&&!!v.thicknessMap,me=!!v.gradientMap,pe=!!v.alphaMap,k=v.alphaTest>0,$=!!v.alphaHash,ce=!!v.extensions;let Z=rr;v.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(Z=n.toneMapping);const ge=ke?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Ie={shaderID:O,shaderType:v.type,shaderName:v.name,vertexShader:ae,fragmentShader:K,defines:v.defines,customVertexShaderID:re,customFragmentShaderID:oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:F,batching:Be,batchingColor:Be&&w._colorsTexture!==null,instancing:Te,instancingColor:Te&&w.instanceColor!==null,instancingMorph:Te&&w.morphTexture!==null,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ce,matcap:Ge,envMap:ze,envMapMode:ze&&D.mapping,envMapPMREM:ke,envMapMaxLod:ke?ge.length-1:null,envMapSize:ke?ge[0].width:null,aoMap:yt,lightMap:Et,bumpMap:Ye,normalMap:rt,displacementMap:$t,emissiveMap:he,normalMapObjectSpace:rt&&v.normalMapType===p1,normalMapTangentSpace:rt&&v.normalMapType===ma,packedNormalMap:rt&&v.normalMapType===ma&&KA(v.normalMap.format),metalnessMap:Ut,roughnessMap:zt,anisotropy:Kt,anisotropyMap:He,clearcoat:q,clearcoatMap:N,clearcoatNormalMap:b,clearcoatRoughnessMap:J,diffuseRoughness:tn,diffuseRoughnessMap:ue,dispersion:it,retroreflection:ht,iridescence:Me,iridescenceMap:le,iridescenceThicknessMap:xe,sheen:ut,sheenColorMap:ye,sheenRoughnessMap:G,specularMap:X,specularColorMap:ne,specularIntensityMap:U,transmission:Pe,transmissionMap:ie,thicknessMap:ee,gradientMap:me,opaque:v.transparent===!1&&v.blending===po&&v.alphaToCoverage===!1,alphaMap:pe,alphaTest:k,alphaHash:$,combine:v.combine,mapUv:Ce&&f(v.map.channel),aoMapUv:yt&&f(v.aoMap.channel),lightMapUv:Et&&f(v.lightMap.channel),bumpMapUv:Ye&&f(v.bumpMap.channel),normalMapUv:rt&&f(v.normalMap.channel),displacementMapUv:$t&&f(v.displacementMap.channel),emissiveMapUv:he&&f(v.emissiveMap.channel),metalnessMapUv:Ut&&f(v.metalnessMap.channel),roughnessMapUv:zt&&f(v.roughnessMap.channel),anisotropyMapUv:He&&f(v.anisotropyMap.channel),clearcoatMapUv:N&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:G&&f(v.sheenRoughnessMap.channel),specularMapUv:X&&f(v.specularMap.channel),specularColorMapUv:ne&&f(v.specularColorMap.channel),specularIntensityMapUv:U&&f(v.specularIntensityMap.channel),transmissionMapUv:ie&&f(v.transmissionMap.channel),thicknessMapUv:ee&&f(v.thicknessMap.channel),alphaMapUv:pe&&f(v.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(rt||Kt),vertexNormals:!!P.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!P.attributes.uv&&(Ce||pe),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||P.attributes.normal===void 0&&rt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:fe,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:R.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Z,decodeVideoTexture:Ce&&v.map.isVideoTexture===!0&&nt.getTransfer(v.map.colorSpace)===ft,decodeVideoTextureEmissive:he&&v.emissiveMap.isVideoTexture===!0&&nt.getTransfer(v.emissiveMap.colorSpace)===ft,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Zn,flipSided:v.side===_n,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ce&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&v.extensions.multiDraw===!0||Be)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function M(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const I in v.defines)S.push(I),S.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(_(S,v),d(S,v),S.push(n.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function _(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function d(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function m(v){const S=h[v.type];let I;if(S){const A=Ui[S];I=ko.clone(A.uniforms)}else I=v.uniforms;return I}function y(v,S){let I=u.get(S);return I!==void 0?++I.usedTimes:(I=new XA(n,S,v,r),c.push(I),u.set(S,I)),I}function x(v){if(--v.usedTimes===0){const S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:m,acquireProgram:y,releaseProgram:x,releaseShaderCache:T,programs:c,dispose:E}}function JA(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function QA(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Pg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Lg(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,M,_,d){let m=n[e];return m===void 0?(m={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:M,renderOrder:h.renderOrder,z:_,group:d},n[e]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=g,m.materialVariant=a(h),m.groupOrder=M,m.renderOrder=h.renderOrder,m.z=_,m.group=d),e++,m}function l(h,f,g,M,_,d,m){m.reversedDepth===!0&&(_=-_);const y=o(h,f,g,M,_,d);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):t.push(y)}function c(h,f,g,M,_,d){const m=o(h,f,g,M,_,d);g.transmission>0?i.unshift(m):g.transparent===!0?r.unshift(m):t.unshift(m)}function u(h,f){t.length>1&&t.sort(h||QA),i.length>1&&i.sort(f||Pg),r.length>1&&r.sort(f||Pg)}function p(){for(let h=e,f=n.length;h<f;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:p,sort:u}}function jA(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Lg,n.set(i,[a])):r>=s.length?(a=new Lg,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function eb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Oe};break;case"SpotLight":t={position:new H,direction:new H,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function tb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let nb=0;function ib(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function rb(n){const e=new eb,t=tb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new H);const r=new H,s=new ct,a=new ct;function o(c){let u=0,p=0,h=0;for(let R=0;R<9;R++)i.probe[R].set(0,0,0);let f=0,g=0,M=0,_=0,d=0,m=0,y=0,x=0,T=0,E=0,v=0,S=0,I=0,A=0;c.sort(ib);for(let R=0,L=c.length;R<L;R++){const P=c[R],z=P.color,V=P.intensity,D=P.distance;let O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===hs?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=z.r*V,p+=z.g*V,h+=z.b*V;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],V);A++}else if(P.isSunLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const B=P.shadow,W=t.get(P);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[g]=W,i.sunShadowMap[g]=O;const te=B.getViewportCount();for(let ae=0;ae<te;ae++)i.sunShadowMatrix[M+ae]=B.getMatrix(ae),i.sunShadowCascade[M+ae]=B._cascadeData[ae];M+=te,g++}i.sun[f]=F,f++}else if(P.isDirectionalLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const B=P.shadow,W=t.get(P);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.directionalShadow[_]=W,i.directionalShadowMap[_]=O,i.directionalShadowMatrix[_]=P.shadow.matrix,T++}i.directional[_]=F,_++}else if(P.isSpotLight){const F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(z).multiplyScalar(V),F.distance=D,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[m]=F;const B=P.shadow;if(P.map&&(i.spotLightMap[S]=P.map,S++,B.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[m]=B.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,i.spotShadow[m]=W,i.spotShadowMap[m]=O,v++}m++}else if(P.isRectAreaLight){const F=e.get(P);F.color.copy(z).multiplyScalar(V),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=F,y++}else if(P.isPointLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){const B=P.shadow,W=t.get(P);W.shadowIntensity=B.intensity,W.shadowBias=B.bias,W.shadowNormalBias=B.normalBias,W.shadowRadius=B.radius,W.shadowMapSize=B.mapSize,W.shadowCameraNear=B.camera.near,W.shadowCameraFar=B.camera.far,i.pointShadow[d]=W,i.pointShadowMap[d]=O,i.pointShadowMatrix[d]=P.shadow.matrix,E++}i.point[d]=F,d++}else if(P.isHemisphereLight){const F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(V),F.groundColor.copy(P.groundColor).multiplyScalar(V),i.hemi[x]=F,x++}}y>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;const w=i.hash;(w.sunLength!==f||w.directionalLength!==_||w.pointLength!==d||w.spotLength!==m||w.rectAreaLength!==y||w.hemiLength!==x||w.numSunShadows!==g||w.numDirectionalShadows!==T||w.numPointShadows!==E||w.numSpotShadows!==v||w.numSpotMaps!==S||w.numLightProbes!==A)&&(i.sun.length=f,i.directional.length=_,i.spot.length=m,i.rectArea.length=y,i.point.length=d,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-I,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=A,w.sunLength=f,w.directionalLength=_,w.pointLength=d,w.spotLength=m,w.rectAreaLength=y,w.hemiLength=x,w.numSunShadows=g,w.numDirectionalShadows=T,w.numPointShadows=E,w.numSpotShadows=v,w.numSpotMaps=S,w.numLightProbes=A,i.version=nb++)}function l(c,u){let p=0,h=0,f=0,g=0,M=0,_=0;const d=u.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){const x=c[m];if(x.isSunLight){const T=i.sun[p];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(d),p++}else if(x.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),h++}else if(x.isSpotLight){const T=i.spot[g];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),g++}else if(x.isRectAreaLight){const T=i.rectArea[M];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(d),a.identity(),s.copy(x.matrixWorld),s.premultiply(d),a.extractRotation(s),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),M++}else if(x.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(d),f++}else if(x.isHemisphereLight){const T=i.hemi[_];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(d),_++}}}return{setup:o,setupView:l,state:i}}function Ig(n){const e=new rb(n),t=[],i=[],r=[];function s(p){u.camera=p,t.length=0,i.length=0,r.length=0}function a(p){p.isLightProbeGrid?r.push(p):t.push(p)}function o(p){i.push(p)}function l(){e.setup(t),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function c(p){e.setupView(t,p)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sb(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Ig(n),e.set(r,[o])):s>=a.length?(o=new Ig(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const ab=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ob=`uniform sampler2D shadow_pass;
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
}`,lb=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],cb=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Ng=new ct,Xa=new H,Of=new H;function ub(n,e,t){let i=new Bo;const r=new Se,s=new Se,a=new Lt,o=new Sw,l=new ww,c={},u=t.maxTextureSize,p={[fs]:_n,[_n]:fs,[Zn]:Zn},h=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:ab,fragmentShader:ob}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new bt;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new dt(g,h),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pc;let d=this.type;this.render=function(E,v,S){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||E.length===0)return;this.type===dx&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pc);const I=n.getRenderTarget(),A=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),R=n.state;R.setBlending(ss),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);const L=d!==this.type;L&&v.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(z=>z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,z=E.length;P<z;P++){const V=E[P],D=V.shadow;if(D===void 0){Ve("WebGLShadowMap:",V,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);const O=D.getFrameExtents();r.multiply(O),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/O.x),r.x=s.x*O.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/O.y),r.y=s.y*O.y,D.mapSize.y=s.y));const F=n.state.buffers.depth.getReversed();if(D.camera._reversedDepth=F,D.map===null||L===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ja){if(V.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new Ln(r.x,r.y,{format:hs,type:Pn,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),D.map.texture.name=V.name+".shadowMap",D.map.depthTexture=new ga(r.x,r.y,wi),D.map.depthTexture.name=V.name+".shadowMapDepth",D.map.depthTexture.format=kr,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=sn,D.map.depthTexture.magFilter=sn}else V.isPointLight?(D.map=new tm(r.x),D.map.depthTexture=new kx(r.x,Hi)):(D.map=new Ln(r.x,r.y),D.map.depthTexture=new ga(r.x,r.y,Hi)),D.map.depthTexture.name=V.name+".shadowMap",D.map.depthTexture.format=kr,this.type===pc?(D.map.depthTexture.compareFunction=F?Ex:wx,D.map.depthTexture.minFilter=Bn,D.map.depthTexture.magFilter=Bn):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=sn,D.map.depthTexture.magFilter=sn);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==r.x||D.map.height!==r.y)&&D.map.setSize(r.x,r.y);const B=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();V.isPointLight!==!0&&D.updateMatrices(V,S);const W=D.camera.layers.mask&4294967294?D.camera.layers:S.layers;for(let te=0;te<B;te++){const ae=D.getCamera(te);if(V.isPointLight){const K=D.camera,re=D.matrix,oe=V.distance||K.far;oe!==K.far&&(K.far=oe,K.updateProjectionMatrix()),Xa.setFromMatrixPosition(V.matrixWorld),K.position.copy(Xa),Of.copy(K.position),Of.add(lb[te]),K.up.copy(cb[te]),K.lookAt(Of),K.updateMatrixWorld(),re.makeTranslation(-Xa.x,-Xa.y,-Xa.z),Ng.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Ng,K.coordinateSystem,K.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)n.setRenderTarget(D.map,te),n.clear();else{te===0&&(n.setRenderTarget(D.map),n.clear());const K=D.getViewport(te);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),R.viewport(a)}i=D.getFrustum(te),x(v,S,ae,V,W,this.type)}D.isPointLightShadow!==!0&&this.type===ja&&m(D,S),D.needsUpdate=!1}d=this.type,_.needsUpdate=!1,n.setRenderTarget(I,A,w)};function m(E,v){const S=e.update(M);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ln(r.x,r.y,{format:hs,type:Pn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,S,h,M,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,S,f,M,null)}function y(E,v,S,I){let A=null;const w=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)A=w;else if(A=S.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const R=A.uuid,L=v.uuid;let P=c[R];P===void 0&&(P={},c[R]=P);let z=P[L];z===void 0&&(z=A.clone(),P[L]=z,v.addEventListener("dispose",T)),A=z}if(A.visible=v.visible,A.wireframe=v.wireframe,I===ja?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:p[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const R=n.properties.get(A);R.light=S}return A}function x(E,v,S,I,A,w){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===ja)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const P=e.update(E),z=E.material;if(Array.isArray(z)){const V=P.groups;for(let D=0,O=V.length;D<O;D++){const F=V[D],B=z[F.materialIndex];if(B&&B.visible){const W=y(E,B,I,w);E.onBeforeShadow(n,E,v,S,P,W,F),n.renderBufferDirect(S,null,P,W,E,F),E.onAfterShadow(n,E,v,S,P,W,F)}}}else if(z.visible){const V=y(E,z,I,w);E.onBeforeShadow(n,E,v,S,P,V,null),n.renderBufferDirect(S,null,P,V,E,null),E.onAfterShadow(n,E,v,S,P,V,null)}}const L=E.children;for(let P=0,z=L.length;P<z;P++)x(L[P],v,S,I,A,w)}function T(E){E.target.removeEventListener("dispose",T);for(const S in c){const I=c[S],A=E.target.uuid;A in I&&(I[A].dispose(),delete I[A])}}}function fb(n,e){function t(){let U=!1;const ie=new Lt;let ee=null;const me=new Lt(0,0,0,0);return{setMask:function(pe){ee!==pe&&!U&&(n.colorMask(pe,pe,pe,pe),ee=pe)},setLocked:function(pe){U=pe},setClear:function(pe,k,$,ce,Z){Z===!0&&(pe*=ce,k*=ce,$*=ce),ie.set(pe,k,$,ce),me.equals(ie)===!1&&(n.clearColor(pe,k,$,ce),me.copy(ie))},reset:function(){U=!1,ee=null,me.set(-1,0,0,0)}}}function i(){let U=!1,ie=!1,ee=null,me=null,pe=null;return{setReversed:function(k){if(ie!==k){const $=e.get("EXT_clip_control");k?$.clipControlEXT($.LOWER_LEFT_EXT,$.ZERO_TO_ONE_EXT):$.clipControlEXT($.LOWER_LEFT_EXT,$.NEGATIVE_ONE_TO_ONE_EXT),ie=k;const ce=pe;pe=null,this.setClear(ce)}},getReversed:function(){return ie},setTest:function(k){k?fe(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(k){ee!==k&&!U&&(n.depthMask(k),ee=k)},setFunc:function(k){if(ie&&(k=E1[k]),me!==k){switch(k){case Xh:n.depthFunc(n.NEVER);break;case Yh:n.depthFunc(n.ALWAYS);break;case qh:n.depthFunc(n.LESS);break;case Do:n.depthFunc(n.LEQUAL);break;case $h:n.depthFunc(n.EQUAL);break;case Kh:n.depthFunc(n.GEQUAL);break;case Zh:n.depthFunc(n.GREATER);break;case Jh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=k}},setLocked:function(k){U=k},setClear:function(k){pe!==k&&(pe=k,ie&&(k=1-k),n.clearDepth(k))},reset:function(){U=!1,ee=null,me=null,pe=null,ie=!1}}}function r(){let U=!1,ie=null,ee=null,me=null,pe=null,k=null,$=null,ce=null,Z=null;return{setTest:function(ge){U||(ge?fe(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(ge){ie!==ge&&!U&&(n.stencilMask(ge),ie=ge)},setFunc:function(ge,Ie,_e){(ee!==ge||me!==Ie||pe!==_e)&&(n.stencilFunc(ge,Ie,_e),ee=ge,me=Ie,pe=_e)},setOp:function(ge,Ie,_e){(k!==ge||$!==Ie||ce!==_e)&&(n.stencilOp(ge,Ie,_e),k=ge,$=Ie,ce=_e)},setLocked:function(ge){U=ge},setClear:function(ge){Z!==ge&&(n.clearStencil(ge),Z=ge)},reset:function(){U=!1,ie=null,ee=null,me=null,pe=null,k=null,$=null,ce=null,Z=null}}}const s=new t,a=new i,o=new r;let l={};const c=new WeakMap;let u={},p={},h={},f=new WeakMap,g=[],M=null,_=!1,d=null,m=null,y=null,x=null,T=null,E=null,v=null,S=new Oe(0,0,0),I=0,A=!1,w=null,R=null,L=null,P=null,z=null;const V=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,O=0;const F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=O>=2);let B=null,W={};const te=n.getParameter(n.SCISSOR_BOX),ae=n.getParameter(n.VIEWPORT),K=new Lt().fromArray(te),re=new Lt().fromArray(ae);function oe(U,ie,ee,me){const pe=new Uint8Array(4),k=n.createTexture();n.bindTexture(U,k),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $=0;$<ee;$++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(ie+$,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return k}const de={};de[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc(Do),Ye(!1),rt(T0),fe(n.CULL_FACE),yt(ss);function fe(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Te(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Be(U,ie){return h[U]!==ie?(n.bindFramebuffer(U,ie),h[U]=ie,U===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=ie),U===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ce(U,ie){let ee=g,me=!1;if(U){ee=f.get(ie),ee===void 0&&(ee=[],f.set(ie,ee));const pe=U.textures;if(ee.length!==pe.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let k=0,$=pe.length;k<$;k++)ee[k]=n.COLOR_ATTACHMENT0+k;ee.length=pe.length,me=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,me=!0);me&&n.drawBuffers(ee)}function Ge(U){return M!==U?(n.useProgram(U),M=U,!0):!1}const ze={[Bs]:n.FUNC_ADD,[qS]:n.FUNC_SUBTRACT,[$S]:n.FUNC_REVERSE_SUBTRACT};ze[KS]=n.MIN,ze[ZS]=n.MAX;const ke={[JS]:n.ZERO,[QS]:n.ONE,[jS]:n.SRC_COLOR,[px]:n.SRC_ALPHA,[s1]:n.SRC_ALPHA_SATURATE,[i1]:n.DST_COLOR,[t1]:n.DST_ALPHA,[e1]:n.ONE_MINUS_SRC_COLOR,[mx]:n.ONE_MINUS_SRC_ALPHA,[r1]:n.ONE_MINUS_DST_COLOR,[n1]:n.ONE_MINUS_DST_ALPHA,[a1]:n.CONSTANT_COLOR,[o1]:n.ONE_MINUS_CONSTANT_COLOR,[l1]:n.CONSTANT_ALPHA,[c1]:n.ONE_MINUS_CONSTANT_ALPHA};function yt(U,ie,ee,me,pe,k,$,ce,Z,ge){if(U===ss){_===!0&&(Te(n.BLEND),_=!1);return}if(_===!1&&(fe(n.BLEND),_=!0),U!==YS){if(U!==d||ge!==A){if((m!==Bs||T!==Bs)&&(n.blendEquation(n.FUNC_ADD),m=Bs,T=Bs),ge)switch(U){case po:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ir:n.blendFunc(n.ONE,n.ONE);break;case A0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case b0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ot("WebGLState: Invalid blending: ",U);break}else switch(U){case po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ir:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case A0:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case b0:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",U);break}y=null,x=null,E=null,v=null,S.set(0,0,0),I=0,d=U,A=ge}return}pe=pe||ie,k=k||ee,$=$||me,(ie!==m||pe!==T)&&(n.blendEquationSeparate(ze[ie],ze[pe]),m=ie,T=pe),(ee!==y||me!==x||k!==E||$!==v)&&(n.blendFuncSeparate(ke[ee],ke[me],ke[k],ke[$]),y=ee,x=me,E=k,v=$),(ce.equals(S)===!1||Z!==I)&&(n.blendColor(ce.r,ce.g,ce.b,Z),S.copy(ce),I=Z),d=U,A=!1}function Et(U,ie){U.side===Zn?Te(n.CULL_FACE):fe(n.CULL_FACE);let ee=U.side===_n;ie&&(ee=!ee),Ye(ee),U.blending===po&&U.transparent===!1?yt(ss):yt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),s.setMask(U.colorWrite);const me=U.stencilWrite;o.setTest(me),me&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),he(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(U){w!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),w=U)}function rt(U){U!==WS?(fe(n.CULL_FACE),U!==R&&(U===T0?n.cullFace(n.BACK):U===XS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),R=U}function $t(U){U!==L&&(D&&n.lineWidth(U),L=U)}function he(U,ie,ee){U?(fe(n.POLYGON_OFFSET_FILL),(P!==ie||z!==ee)&&(P=ie,z=ee,a.getReversed()&&(ie=-ie,ee=-ee),n.polygonOffset(ie,ee))):Te(n.POLYGON_OFFSET_FILL)}function Ut(U){U?fe(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function zt(U){U===void 0&&(U=n.TEXTURE0+V-1),B!==U&&(n.activeTexture(U),B=U)}function Kt(U,ie,ee){ee===void 0&&(B===null?ee=n.TEXTURE0+V-1:ee=B);let me=W[ee];me===void 0&&(me={type:void 0,texture:void 0},W[ee]=me),(me.type!==U||me.texture!==ie)&&(B!==ee&&(n.activeTexture(ee),B=ee),n.bindTexture(U,ie||de[U]),me.type=U,me.texture=ie)}function q(){const U=W[B];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function tn(){try{n.compressedTexImage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function it(){try{n.compressedTexImage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function ht(){try{n.texSubImage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function Me(){try{n.texSubImage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function ut(){try{n.compressedTexSubImage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function He(){try{n.texStorage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function N(){try{n.texStorage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function b(){try{n.texImage2D(...arguments)}catch(U){ot("WebGLState:",U)}}function J(){try{n.texImage3D(...arguments)}catch(U){ot("WebGLState:",U)}}function ue(U){return p[U]!==void 0?p[U]:n.getParameter(U)}function le(U,ie){p[U]!==ie&&(n.pixelStorei(U,ie),p[U]=ie)}function xe(U){K.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),K.copy(U))}function ye(U){re.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),re.copy(U))}function G(U,ie){let ee=c.get(ie);ee===void 0&&(ee=new WeakMap,c.set(ie,ee));let me=ee.get(U);me===void 0&&(me=n.getUniformBlockIndex(ie,U.name),n.uniformBlockBinding(ie,me,me),ee.set(U,me))}function X(U,ie,ee){const pe=c.get(ie).get(U);l[pe]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,pe,ee),l[pe]=ee)}function ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},B=null,W={},h={},l={},f=new WeakMap,g=[],M=null,_=!1,d=null,m=null,y=null,x=null,T=null,E=null,v=null,S=new Oe(0,0,0),I=0,A=!1,w=null,R=null,L=null,P=null,z=null,K.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:fe,disable:Te,bindFramebuffer:Be,drawBuffers:Ce,useProgram:Ge,setBlending:yt,setMaterial:Et,setFlipSided:Ye,setCullFace:rt,setLineWidth:$t,setPolygonOffset:he,setScissorTest:Ut,activeTexture:zt,bindTexture:Kt,unbindTexture:q,compressedTexImage2D:tn,compressedTexImage3D:it,texImage2D:b,texImage3D:J,pixelStorei:le,getParameter:ue,updateUBOMapping:G,uniformBlockBinding:X,texStorage2D:He,texStorage3D:N,texSubImage2D:ht,texSubImage3D:Me,compressedTexSubImage2D:ut,compressedTexSubImage3D:Pe,scissor:xe,viewport:ye,reset:ne}}function hb(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Se,u=new WeakMap,p=new Set;let h;const f=new WeakMap,g=new Set,M=new FinalizationRegistry(N=>g.delete(N));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(N,b){return _?new OffscreenCanvas(N,b):Qc("canvas")}function m(N,b,J){let ue=1;const le=He(N);if((le.width>J||le.height>J)&&(ue=J/Math.max(le.width,le.height)),ue<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const xe=Math.floor(ue*le.width),ye=Math.floor(ue*le.height);h===void 0&&(h=d(xe,ye));const G=b?d(xe,ye):h;return G.width=xe,G.height=ye,G.getContext("2d").drawImage(N,0,0,xe,ye),Ve("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+xe+"x"+ye+")."),G}else return"data"in N&&Ve("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),N;return N}function y(N){return N.generateMipmaps}function x(N){n.generateMipmap(N)}function T(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(N,b,J,ue,le,xe=!1){if(N!==null){if(n[N]!==void 0)return n[N];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ye;ue&&(ye=e.get("EXT_texture_norm16"),ye||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=b;if(b===n.RED&&(J===n.FLOAT&&(G=n.R32F),J===n.HALF_FLOAT&&(G=n.R16F),J===n.UNSIGNED_BYTE&&(G=n.R8),J===n.UNSIGNED_SHORT&&ye&&(G=ye.R16_EXT),J===n.SHORT&&ye&&(G=ye.R16_SNORM_EXT)),b===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(G=n.R8UI),J===n.UNSIGNED_SHORT&&(G=n.R16UI),J===n.UNSIGNED_INT&&(G=n.R32UI),J===n.BYTE&&(G=n.R8I),J===n.SHORT&&(G=n.R16I),J===n.INT&&(G=n.R32I)),b===n.RG&&(J===n.FLOAT&&(G=n.RG32F),J===n.HALF_FLOAT&&(G=n.RG16F),J===n.UNSIGNED_BYTE&&(G=n.RG8),J===n.UNSIGNED_SHORT&&ye&&(G=ye.RG16_EXT),J===n.SHORT&&ye&&(G=ye.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(G=n.RG8UI),J===n.UNSIGNED_SHORT&&(G=n.RG16UI),J===n.UNSIGNED_INT&&(G=n.RG32UI),J===n.BYTE&&(G=n.RG8I),J===n.SHORT&&(G=n.RG16I),J===n.INT&&(G=n.RG32I)),b===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(G=n.RGB8UI),J===n.UNSIGNED_SHORT&&(G=n.RGB16UI),J===n.UNSIGNED_INT&&(G=n.RGB32UI),J===n.BYTE&&(G=n.RGB8I),J===n.SHORT&&(G=n.RGB16I),J===n.INT&&(G=n.RGB32I)),b===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(G=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(G=n.RGBA16UI),J===n.UNSIGNED_INT&&(G=n.RGBA32UI),J===n.BYTE&&(G=n.RGBA8I),J===n.SHORT&&(G=n.RGBA16I),J===n.INT&&(G=n.RGBA32I)),b===n.RGB&&(J===n.UNSIGNED_SHORT&&ye&&(G=ye.RGB16_EXT),J===n.SHORT&&ye&&(G=ye.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(G=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(G=n.R11F_G11F_B10F)),b===n.RGBA){const X=xe?Jc:nt.getTransfer(le);J===n.FLOAT&&(G=n.RGBA32F),J===n.HALF_FLOAT&&(G=n.RGBA16F),J===n.UNSIGNED_BYTE&&(G=X===ft?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&ye&&(G=ye.RGBA16_EXT),J===n.SHORT&&ye&&(G=ye.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(G=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(G=n.RGB5_A1)}return(G===n.R16F||G===n.R32F||G===n.RG16F||G===n.RG32F||G===n.RGBA16F||G===n.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function v(N,b){let J;return N?b===null||b===Hi||b===pa?J=n.DEPTH24_STENCIL8:b===wi?J=n.DEPTH32F_STENCIL8:b===Oo&&(J=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hi||b===pa?J=n.DEPTH_COMPONENT24:b===wi?J=n.DEPTH_COMPONENT32F:b===Oo&&(J=n.DEPTH_COMPONENT16),J}function S(N,b){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==sn&&N.minFilter!==Bn?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function I(N){const b=new WeakRef(N);i.get(N).__ref=b,g.add(b),M.register(N,b,b)}function A(N){const b=i.get(N).__ref;b!==void 0&&(g.delete(b),M.unregister(b))}function w(N){L(N.target)}function R(N){P(N.target)}function L(N){N.removeEventListener("dispose",w),A(N),V(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&p.delete(N)}function P(N){N.removeEventListener("dispose",R),A(N),O(N)}function z(){for(const N of g){const b=N.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):L(b))}g.clear(),p.clear()}function V(N){const b=i.get(N);if(b.__webglInit===void 0)return;const J=N.source,ue=f.get(J);if(ue){const le=ue[b.__cacheKey];le.usedTimes--,le.usedTimes===0&&D(N),Object.keys(ue).length===0&&f.delete(J)}i.remove(N)}function D(N){const b=i.get(N);n.deleteTexture(b.__webglTexture);const J=N.source,ue=f.get(J);delete ue[b.__cacheKey],a.memory.textures--}function O(N){const b=i.get(N);b.__depthDisposeCallback&&b.__depthDisposeCallback();const J=N.depthTexture;if(J&&J.renderTarget===N&&L(J),N.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(b.__webglFramebuffer[le]))for(let xe=0;xe<b.__webglFramebuffer[le].length;xe++)n.deleteFramebuffer(b.__webglFramebuffer[le][xe]);else n.deleteFramebuffer(b.__webglFramebuffer[le]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[le])}else{if(Array.isArray(b.__webglFramebuffer))for(let le=0;le<b.__webglFramebuffer.length;le++)n.deleteFramebuffer(b.__webglFramebuffer[le]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let le=0;le<b.__webglColorRenderbuffer.length;le++)b.__webglColorRenderbuffer[le]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[le]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ue=N.textures;for(let le=0,xe=ue.length;le<xe;le++){const ye=i.get(ue[le]);ye.__webglTexture&&(n.deleteTexture(ye.__webglTexture),a.memory.textures--),i.remove(ue[le])}i.remove(N)}let F=0;function B(){F=0}function W(){return F}function te(N){F=N}function ae(){const N=F;return N>=r.maxTextures&&Ve("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+r.maxTextures),F+=1,N}function K(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.mipmapsAutoUpdate),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function re(N,b){const J=i.get(N);if(N.isVideoTexture&&ut(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){const ue=N.image;if(ue===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{Et(J,N,b);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+b)}function oe(N,b){const J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Et(J,N,b);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+b)}function de(N,b){const J=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Et(J,N,b);return}t.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+b)}function fe(N,b){const J=i.get(N);if(N.version>0&&J.__version!==N.version){Ye(J,N,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+b)}const Te={[Fo]:n.REPEAT,[er]:n.CLAMP_TO_EDGE,[Qh]:n.MIRRORED_REPEAT},Be={[sn]:n.NEAREST,[h1]:n.NEAREST_MIPMAP_NEAREST,[ml]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[sf]:n.LINEAR_MIPMAP_NEAREST,[br]:n.LINEAR_MIPMAP_LINEAR},Ce={[g1]:n.NEVER,[Tx]:n.ALWAYS,[v1]:n.LESS,[wx]:n.LEQUAL,[_1]:n.EQUAL,[Ex]:n.GEQUAL,[x1]:n.GREATER,[y1]:n.NOTEQUAL};function Ge(N,b){if(b.type===wi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Bn||b.magFilter===sf||b.magFilter===ml||b.magFilter===br||b.minFilter===Bn||b.minFilter===sf||b.minFilter===ml||b.minFilter===br)&&Ve("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Te[b.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Te[b.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Te[b.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Be[b.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Be[b.minFilter]),b.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Ce[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===sn||b.minFilter!==ml&&b.minFilter!==br||b.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ze(N,b){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",w),I(b));const ue=b.source;let le=f.get(ue);le===void 0&&(le={},f.set(ue,le));const xe=K(b);if(xe!==N.__cacheKey){le[xe]===void 0&&(le[xe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),le[xe].usedTimes++;const ye=le[N.__cacheKey];ye!==void 0&&(le[N.__cacheKey].usedTimes--,ye.usedTimes===0&&D(b)),N.__cacheKey=xe,N.__webglTexture=le[xe].texture}return J}function ke(N,b,J){return Math.floor(Math.floor(N/J)/b)}function yt(N,b,J,ue){const xe=N.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,J,ue,b.data);else{xe.sort((U,ie)=>U.start-ie.start);let ye=0;for(let U=1;U<xe.length;U++){const ie=xe[ye],ee=xe[U],me=ie.start+ie.count,pe=ke(ee.start,b.width,4),k=ke(ie.start,b.width,4);ee.start<=me+1&&pe===k&&ke(ee.start+ee.count-1,b.width,4)===pe?ie.count=Math.max(ie.count,ee.start+ee.count-ie.start):(++ye,xe[ye]=ee)}xe.length=ye+1;const G=t.getParameter(n.UNPACK_ROW_LENGTH),X=t.getParameter(n.UNPACK_SKIP_PIXELS),ne=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let U=0,ie=xe.length;U<ie;U++){const ee=xe[U],me=Math.floor(ee.start/4),pe=Math.ceil(ee.count/4),k=me%b.width,$=Math.floor(me/b.width),ce=pe,Z=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,k),t.pixelStorei(n.UNPACK_SKIP_ROWS,$),t.texSubImage2D(n.TEXTURE_2D,0,k,$,ce,Z,J,ue,b.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,G),t.pixelStorei(n.UNPACK_SKIP_PIXELS,X),t.pixelStorei(n.UNPACK_SKIP_ROWS,ne)}}function Et(N,b,J){let ue=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ue=n.TEXTURE_3D);const le=ze(N,b),xe=b.source;t.bindTexture(ue,N.__webglTexture,n.TEXTURE0+J);const ye=i.get(xe);if(xe.version!==ye.__version||le===!0){if(t.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const Z=nt.getPrimaries(nt.workingColorSpace),ge=b.colorSpace===Er?null:nt.getPrimaries(b.colorSpace),Ie=b.colorSpace===Er||Z===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let X=m(b.image,!1,r.maxTextureSize);X=Pe(b,X);const ne=s.convert(b.format,b.colorSpace),U=s.convert(b.type);let ie=E(b.internalFormat,ne,U,b.normalized,b.colorSpace,b.isVideoTexture);Ge(ue,b);let ee;const me=b.mipmaps,pe=b.isVideoTexture!==!0,k=ye.__version===void 0||le===!0,$=xe.dataReady,ce=S(b,X);if(b.isDepthTexture)ie=v(b.format===Rr,b.type),k&&(pe?t.texStorage2D(n.TEXTURE_2D,1,ie,X.width,X.height):t.texImage2D(n.TEXTURE_2D,0,ie,X.width,X.height,0,ne,U,null));else if(b.isDataTexture)if(me.length>0){pe&&k&&t.texStorage2D(n.TEXTURE_2D,ce,ie,me[0].width,me[0].height);for(let Z=0,ge=me.length;Z<ge;Z++)ee=me[Z],pe?$&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,ee.width,ee.height,ne,U,ee.data):t.texImage2D(n.TEXTURE_2D,Z,ie,ee.width,ee.height,0,ne,U,ee.data);b.generateMipmaps=!1}else pe?(k&&t.texStorage2D(n.TEXTURE_2D,ce,ie,X.width,X.height),$&&yt(b,X,ne,U)):t.texImage2D(n.TEXTURE_2D,0,ie,X.width,X.height,0,ne,U,X.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){pe&&k&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,ie,me[0].width,me[0].height,X.depth);for(let Z=0,ge=me.length;Z<ge;Z++)if(ee=me[Z],b.format!==zi)if(ne!==null)if(pe){if($)if(b.layerUpdates.size>0){const Ie=hg(ee.width,ee.height,b.format,b.type);for(const _e of b.layerUpdates){const $e=ee.data.subarray(_e*Ie/ee.data.BYTES_PER_ELEMENT,(_e+1)*Ie/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,_e,ee.width,ee.height,1,ne,$e)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,ee.width,ee.height,X.depth,ne,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,ie,ee.width,ee.height,X.depth,0,ee.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,ee.width,ee.height,X.depth,ne,U,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Z,ie,ee.width,ee.height,X.depth,0,ne,U,ee.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{pe&&k&&t.texStorage2D(n.TEXTURE_2D,ce,ie,me[0].width,me[0].height);for(let Z=0,ge=me.length;Z<ge;Z++)ee=me[Z],b.format!==zi?ne!==null?pe?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,ee.width,ee.height,ne,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,Z,ie,ee.width,ee.height,0,ee.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?$&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,ee.width,ee.height,ne,U,ee.data):t.texImage2D(n.TEXTURE_2D,Z,ie,ee.width,ee.height,0,ne,U,ee.data)}else if(b.isDataArrayTexture)if(pe){if(k&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ce,ie,X.width,X.height,X.depth),$)if(b.layerUpdates.size>0){const Z=hg(X.width,X.height,b.format,b.type);for(const ge of b.layerUpdates){const Ie=X.data.subarray(ge*Z/X.data.BYTES_PER_ELEMENT,(ge+1)*Z/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,X.width,X.height,1,ne,U,Ie)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,ne,U,X.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ie,X.width,X.height,X.depth,0,ne,U,X.data);else if(b.isData3DTexture)pe?(k&&t.texStorage3D(n.TEXTURE_3D,ce,ie,X.width,X.height,X.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,ne,U,X.data)):t.texImage3D(n.TEXTURE_3D,0,ie,X.width,X.height,X.depth,0,ne,U,X.data);else if(b.isFramebufferTexture){if(k)if(pe)t.texStorage2D(n.TEXTURE_2D,ce,ie,X.width,X.height);else{let Z=X.width,ge=X.height;for(let Ie=0;Ie<ce;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,ie,Z,ge,0,ne,U,null),Z>>=1,ge>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const Z=n.canvas;if(Z.hasAttribute("layoutsubtree")||Z.setAttribute("layoutsubtree","true"),X.parentNode!==Z){Z.appendChild(X),p.add(b),Z.onpaint=ge=>{const Ie=ge.changedElements;for(const _e of p)Ie.includes(_e.image)&&(_e.needsUpdate=!0)},Z.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,X);else{const Ie=n.RGBA,_e=n.RGBA,$e=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ie,_e,$e,X)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(pe&&k){const Z=He(me[0]);t.texStorage2D(n.TEXTURE_2D,ce,ie,Z.width,Z.height)}for(let Z=0,ge=me.length;Z<ge;Z++)ee=me[Z],pe?$&&t.texSubImage2D(n.TEXTURE_2D,Z,0,0,ne,U,ee):t.texImage2D(n.TEXTURE_2D,Z,ie,ne,U,ee);b.generateMipmaps=!1}else if(pe){if(k){const Z=He(X);t.texStorage2D(n.TEXTURE_2D,ce,ie,Z.width,Z.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,U,X)}else t.texImage2D(n.TEXTURE_2D,0,ie,ne,U,X);y(b)&&b.mipmapsAutoUpdate===!0&&x(ue),ye.__version=xe.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function Ye(N,b,J){if(b.image.length!==6)return;const ue=ze(N,b),le=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+J);const xe=i.get(le);if(le.version!==xe.__version||ue===!0){t.activeTexture(n.TEXTURE0+J);const ye=nt.getPrimaries(nt.workingColorSpace),G=b.colorSpace===Er?null:nt.getPrimaries(b.colorSpace),X=b.colorSpace===Er||ye===G?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);const ne=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,ie=[];for(let _e=0;_e<6;_e++)!ne&&!U?ie[_e]=m(b.image[_e],!0,r.maxCubemapSize):ie[_e]=U?b.image[_e].image:b.image[_e],ie[_e]=Pe(b,ie[_e]);const ee=ie[0],me=s.convert(b.format,b.colorSpace),pe=s.convert(b.type);let k=E(b.internalFormat,me,pe,b.normalized,b.colorSpace);const $=b.isVideoTexture!==!0,ce=xe.__version===void 0||ue===!0,Z=le.dataReady;let ge=S(b,ee);Ge(n.TEXTURE_CUBE_MAP,b);let Ie;if(b.isDepthTexture){if(k=v(b.format===Rr,b.type),ce)if($)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,k,ee.width,ee.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,k,ee.width,ee.height,0,me,pe,null)}else if(ne){$&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,k,ee.width,ee.height);for(let _e=0;_e<6;_e++){Ie=ie[_e].mipmaps;for(let $e=0;$e<Ie.length;$e++){const vt=Ie[$e];b.format!==zi?me!==null?$?Z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e,0,0,vt.width,vt.height,me,vt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e,k,vt.width,vt.height,0,vt.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e,0,0,vt.width,vt.height,me,pe,vt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e,k,vt.width,vt.height,0,me,pe,vt.data)}}}else{if(Ie=b.mipmaps,$&&ce){Ie.length>0&&ge++;const _e=He(ie[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,k,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(U){$?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,ie[_e].width,ie[_e].height,me,pe,ie[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,k,ie[_e].width,ie[_e].height,0,me,pe,ie[_e].data);for(let $e=0;$e<Ie.length;$e++){const Tt=Ie[$e].image[_e].image;$?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e+1,0,0,Tt.width,Tt.height,me,pe,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e+1,k,Tt.width,Tt.height,0,me,pe,Tt.data)}}else{$?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,me,pe,ie[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,k,me,pe,ie[_e]);for(let $e=0;$e<Ie.length;$e++){const vt=Ie[$e];$?Z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e+1,0,0,me,pe,vt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e+1,k,me,pe,vt.image[_e])}}}y(b)&&b.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),xe.__version=le.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function rt(N,b,J,ue,le,xe){const ye=s.convert(J.format,J.colorSpace),G=s.convert(J.type),X=E(J.internalFormat,ye,G,J.normalized,J.colorSpace),ne=i.get(b),U=i.get(J);if(U.__renderTarget=b,!ne.__hasExternalTextures){const ie=Math.max(1,b.width>>xe),ee=Math.max(1,b.height>>xe);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,xe,X,ie,ee,b.depth,0,ye,G,null):t.texImage2D(le,xe,X,ie,ee,0,ye,G,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),Me(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,le,U.__webglTexture,0,ht(b)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,le,U.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function $t(N,b,J){if(n.bindRenderbuffer(n.RENDERBUFFER,N),b.depthBuffer){const ue=b.depthTexture,le=ue&&ue.isDepthTexture?ue.type:null,xe=v(b.stencilBuffer,le),ye=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Me(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(b),xe,b.width,b.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(b),xe,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,xe,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ye,n.RENDERBUFFER,N)}else{const ue=b.textures;for(let le=0;le<ue.length;le++){const xe=ue[le],ye=s.convert(xe.format,xe.colorSpace),G=s.convert(xe.type),X=E(xe.internalFormat,ye,G,xe.normalized,xe.colorSpace);Me(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(b),X,b.width,b.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(b),X,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,X,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(N,b,J){const ue=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const le=i.get(b.depthTexture);le.__renderTarget=b;const xe=ue?b.depthTexture.image[0]:b.depthTexture.image;(!le.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),ue?fe(b.depthTexture,0):re(b.depthTexture,0);const ye=le.__webglTexture,G=ht(b),X=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,ne=b.depthTexture.format===Rr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===kr)Me(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,X,ye,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,ne,X,ye,0);else if(b.depthTexture.format===Rr)Me(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ne,X,ye,0,G):n.framebufferTexture2D(n.FRAMEBUFFER,ne,X,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(N){const b=i.get(N),J=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const ue=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ue){const le=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ue.removeEventListener("dispose",le)};ue.addEventListener("dispose",le),b.__depthDisposeCallback=le}b.__boundDepthTexture=ue}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(J)for(let ue=0;ue<6;ue++)he(b.__webglFramebuffer[ue],N,ue);else N.texture.mipmaps.length>0?he(b.__webglFramebuffer[0],N,0):he(b.__webglFramebuffer,N,0);else if(J){b.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ue]),b.__webglDepthbuffer[ue]===void 0)b.__webglDepthbuffer[ue]=n.createRenderbuffer(),$t(b.__webglDepthbuffer[ue],N,!1);else{const le=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,xe)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),$t(b.__webglDepthbuffer,N,!1);else{const le=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function zt(N,b,J){const ue=i.get(N);b!==void 0&&rt(ue.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&Ut(N)}function Kt(N){const b=N.texture,J=i.get(N),ue=i.get(b);N.addEventListener("dispose",R),I(N);const le=N.textures,xe=N.isWebGLCubeRenderTarget===!0,ye=le.length>1;if(ye||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=b.version,a.memory.textures++),xe){J.__webglFramebuffer=[];for(let G=0;G<6;G++)if(b.mipmaps.length>0){J.__webglFramebuffer[G]=[];for(let X=0;X<b.mipmaps.length;X++)J.__webglFramebuffer[G][X]=n.createFramebuffer()}else J.__webglFramebuffer[G]=n.createFramebuffer()}else{if(b.mipmaps.length>0){J.__webglFramebuffer=[];for(let G=0;G<b.mipmaps.length;G++)J.__webglFramebuffer[G]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(ye)for(let G=0,X=le.length;G<X;G++){const ne=i.get(le[G]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&Me(N)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let G=0;G<le.length;G++){const X=le[G];J.__webglColorRenderbuffer[G]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[G]);const ne=s.convert(X.format,X.colorSpace),U=s.convert(X.type),ie=E(X.internalFormat,ne,U,X.normalized,X.colorSpace,N.isXRRenderTarget===!0),ee=ht(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ie,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+G,n.RENDERBUFFER,J.__webglColorRenderbuffer[G])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),$t(J.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,b);for(let G=0;G<6;G++)if(b.mipmaps.length>0)for(let X=0;X<b.mipmaps.length;X++)rt(J.__webglFramebuffer[G][X],N,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,X);else rt(J.__webglFramebuffer[G],N,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);y(b)?x(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ye){for(let G=0,X=le.length;G<X;G++){const ne=le[G],U=i.get(ne);let ie=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ie=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,U.__webglTexture),Ge(ie,ne),rt(J.__webglFramebuffer,N,ne,n.COLOR_ATTACHMENT0+G,ie,0),y(ne)&&x(ie)}t.unbindTexture()}else{let G=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(G=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,ue.__webglTexture),Ge(G,b),b.mipmaps.length>0)for(let X=0;X<b.mipmaps.length;X++)rt(J.__webglFramebuffer[X],N,b,n.COLOR_ATTACHMENT0,G,X);else rt(J.__webglFramebuffer,N,b,n.COLOR_ATTACHMENT0,G,0);y(b)?x(G):b.mipmaps.length>0&&n.texParameteri(G,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Ut(N)}function q(N){const b=N.textures;for(let J=0,ue=b.length;J<ue;J++){const le=b[J];if(y(le)&&le.mipmapsAutoUpdate===!0){const xe=T(N),ye=i.get(le).__webglTexture;t.bindTexture(xe,ye),x(xe),t.unbindTexture()}}}const tn=[];function it(N){if(N.samples>0){if(Me(N)===!1){const b=N.textures,J=N.width,ue=N.height;let le=n.COLOR_BUFFER_BIT;const xe=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(N),G=b.length>1;if(G)for(let ne=0;ne<b.length;ne++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ne=0;ne<b.length;ne++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),G){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ne]);const U=i.get(b[ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,J,ue,0,0,J,ue,le,n.NEAREST),l===!0&&(tn.length=0,tn.push(n.COLOR_ATTACHMENT0+ne),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&tn.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),G)for(let ne=0;ne<b.length;ne++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,ye.__webglColorRenderbuffer[ne]);const U=i.get(b[ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const b=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ht(N){return Math.min(r.maxSamples,N.samples)}function Me(N){const b=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ut(N){const b=a.render.frame;u.get(N)!==b&&(u.set(N,b),N.update())}function Pe(N,b){const J=N.colorSpace,ue=N.format,le=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==Zc&&J!==Er&&(nt.getTransfer(J)===ft?(ue!==zi||le!==Jn)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",J)),b}function He(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=ae,this.resetTextureUnits=B,this.getTextureUnits=W,this.setTextureUnits=te,this.setTexture2D=re,this.setTexture2DArray=oe,this.setTexture3D=de,this.setTextureCube=fe,this.rebindTextures=zt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=rt,this.useMultisampledRTT=Me,this.dispose=z}function db(n,e){function t(i,r=Er){let s;const a=nt.getTransfer(r);if(i===Jn)return n.UNSIGNED_BYTE;if(i===Bp)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kp)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vx)return n.BYTE;if(i===_x)return n.SHORT;if(i===Oo)return n.UNSIGNED_SHORT;if(i===zp)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===wi)return n.FLOAT;if(i===Pn)return n.HALF_FLOAT;if(i===Mx)return n.ALPHA;if(i===Sx)return n.RGB;if(i===zi)return n.RGBA;if(i===kr)return n.DEPTH_COMPONENT;if(i===Rr)return n.DEPTH_STENCIL;if(i===Hp)return n.RED;if(i===Gp)return n.RED_INTEGER;if(i===hs)return n.RG;if(i===Vp)return n.RG_INTEGER;if(i===Wp)return n.RGBA_INTEGER;if(i===mc||i===gc||i===vc||i===_c)if(a===ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===mc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_c)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===mc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_c)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===jh||i===ed||i===td||i===nd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===jh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ed)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===td)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===nd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===id||i===rd||i===sd||i===ad||i===od||i===$c||i===ld)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===id||i===rd)return a===ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===sd)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ad)return s.COMPRESSED_R11_EAC;if(i===od)return s.COMPRESSED_SIGNED_R11_EAC;if(i===$c)return s.COMPRESSED_RG11_EAC;if(i===ld)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===cd||i===ud||i===fd||i===hd||i===dd||i===pd||i===md||i===gd||i===vd||i===_d||i===xd||i===yd||i===Md||i===Sd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===cd)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ud)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fd)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hd)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===dd)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===pd)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===md)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===gd)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vd)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_d)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xd)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yd)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Md)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sd)return a===ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wd||i===Ed||i===Td)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wd)return a===ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ed)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Td)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ad||i===bd||i===Kc||i===Rd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ad)return s.COMPRESSED_RED_RGTC1_EXT;if(i===bd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const pb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mb=`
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

}`;class gb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Hx(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Rn({vertexShader:pb,fragmentShader:mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new dt(new tr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vb extends ms{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,p=null,h=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",_=new gb,d={},m=t.getContextAttributes();let y=null,x=null;const T=[],E=[],v=new Se;let S=null,I=null;const A=new On;A.viewport=new Lt;const w=new On;w.viewport=new Lt;const R=[A,w],L=new bw;let P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let re=T[K];return re===void 0&&(re=new pf,T[K]=re),re.getTargetRaySpace()},this.getControllerGrip=function(K){let re=T[K];return re===void 0&&(re=new pf,T[K]=re),re.getGripSpace()},this.getHand=function(K){let re=T[K];return re===void 0&&(re=new pf,T[K]=re),re.getHandSpace()};function V(K){const re=E.indexOf(K.inputSource);if(re===-1)return;const oe=T[re];oe!==void 0&&(oe.update(K.inputSource,K.frame,c||a),oe.dispatchEvent({type:K.type,data:K.inputSource}))}function D(){r.removeEventListener("select",V),r.removeEventListener("selectstart",V),r.removeEventListener("selectend",V),r.removeEventListener("squeeze",V),r.removeEventListener("squeezestart",V),r.removeEventListener("squeezeend",V),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",O);for(let K=0;K<T.length;K++){const re=E[K];re!==null&&(E[K]=null,T[K].disconnect(re))}P=null,z=null,_.reset();for(const K in d)delete d[K];if(e.setRenderTarget(y),f=null,h=null,p=null,r=null,x=null,ae.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(v.width,v.height,!1),I!==null){const K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return p===null&&M&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",V),r.addEventListener("selectstart",V),r.addEventListener("selectend",V),r.addEventListener("squeeze",V),r.addEventListener("squeezestart",V),r.addEventListener("squeezeend",V),r.addEventListener("end",D),r.addEventListener("inputsourceschange",O),m.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,de=null,fe=null;m.depth&&(fe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?Rr:kr,de=m.stencil?pa:Hi);const Te={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(Te),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new Ln(h.textureWidth,h.textureHeight,{format:zi,type:Jn,depthTexture:new ga(h.textureWidth,h.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ln(f.framebufferWidth,f.framebufferHeight,{format:zi,type:Jn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ae.setContext(r),ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(K){for(let re=0;re<K.removed.length;re++){const oe=K.removed[re],de=E.indexOf(oe);de>=0&&(E[de]=null,T[de].disconnect(oe))}for(let re=0;re<K.added.length;re++){const oe=K.added[re];let de=E.indexOf(oe);if(de===-1){for(let Te=0;Te<T.length;Te++)if(Te>=E.length){E.push(oe),de=Te;break}else if(E[Te]===null){E[Te]=oe,de=Te;break}if(de===-1)break}const fe=T[de];fe&&fe.connect(oe)}}function F(K,re){re===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(re.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let re=K.near,oe=K.far;_.texture!==null&&(_.depthNear>0&&(re=_.depthNear),_.depthFar>0&&(oe=_.depthFar)),L.near=w.near=A.near=re,L.far=w.far=A.far=oe,(P!==L.near||z!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),P=L.near,z=L.far),L.layers.mask=K.layers.mask|6,A.layers.mask=L.layers.mask&-5,w.layers.mask=L.layers.mask&-3;const de=K.parent,fe=L.cameras;F(L,de);for(let Te=0;Te<fe.length;Te++)F(fe[Te],de);L.projectionMatrix.copy(A.projectionMatrix),L.projectionMatrixInverse.copy(A.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),B(K,L,de)};function B(K,re,oe){oe===null?K.matrix.copy(re.matrixWorld):(K.matrix.copy(oe.matrixWorld),K.matrix.invert(),K.matrix.multiply(re.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(re.projectionMatrix),K.projectionMatrixInverse.copy(re.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=eu*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(K){l=K,h!==null&&(h.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(L)},this.getCameraTexture=function(K){return d[K]};let W=null;function te(K,re){if(u=re.getViewerPose(c||a),g=re,u!==null){const oe=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let de=!1;oe.length!==L.cameras.length&&(L.cameras.length=0,de=!0);for(let Ce=0;Ce<oe.length;Ce++){const Ge=oe[Ce];let ze=null;if(f!==null)ze=f.getViewport(Ge);else{const yt=p.getViewSubImage(h,Ge);ze=yt.viewport,Ce===0&&(e.setRenderTargetTextures(x,yt.colorTexture,yt.depthStencilTexture),e.setRenderTarget(x))}let ke=R[Ce];ke===void 0&&(ke=new On,ke.layers.enable(Ce),ke.viewport=new Lt,R[Ce]=ke),ke.matrix.fromArray(Ge.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(Ge.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(ze.x,ze.y,ze.width,ze.height),Ce===0&&(L.matrix.copy(ke.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),de===!0&&L.cameras.push(ke)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){p=i.getBinding();const Ce=p.getDepthInformation(oe[0]);Ce&&Ce.isValid&&Ce.texture&&_.init(Ce,r.renderState)}if(fe&&fe.includes("camera-access")&&M){e.state.unbindTexture(),p=i.getBinding();for(let Ce=0;Ce<oe.length;Ce++){const Ge=oe[Ce].camera;if(Ge){let ze=d[Ge];ze||(ze=new Hx,d[Ge]=ze);const ke=p.getCameraImage(Ge);ze.sourceTexture=ke}}}}for(let oe=0;oe<T.length;oe++){const de=E[oe],fe=T[oe];de!==null&&fe!==void 0&&fe.update(de,re,c||a)}W&&W(K,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),g=null}const ae=new Kx;ae.setAnimationLoop(te),this.setAnimationLoop=function(K){W=K},this.dispose=function(){}}}const _b=new ct,sy=new We;sy.set(-1,0,0,0,1,0,0,0,1);function xb(n,e){function t(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function i(_,d){d.color.getRGB(_.fogColor.value,Wx(n)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function r(_,d,m,y,x){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(_,d):d.isMeshLambertMaterial?(s(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(_,d),p(_,d)):d.isMeshPhongMaterial?(s(_,d),u(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(_,d),h(_,d),d.isMeshPhysicalMaterial&&f(_,d,x)):d.isMeshMatcapMaterial?(s(_,d),g(_,d)):d.isMeshDepthMaterial?s(_,d):d.isMeshDistanceMaterial?(s(_,d),M(_,d)):d.isMeshNormalMaterial?s(_,d):d.isLineBasicMaterial?(a(_,d),d.isLineDashedMaterial&&o(_,d)):d.isPointsMaterial?l(_,d,m,y):d.isSpriteMaterial?c(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,t(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===_n&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,t(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===_n&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,t(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,t(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);const m=e.get(d),y=m.envMap,x=m.envMapRotation;y&&(_.envMap.value=y,_.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(x)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(sy),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,_.aoMapTransform))}function a(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform))}function o(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function l(_,d,m,y){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*m,_.scale.value=y*.5,d.map&&(_.map.value=d.map,t(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function c(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function u(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function p(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function h(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function f(_,d,m){_.ior.value=d.ior,d.diffuseRoughness>0&&(_.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===_n&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,d){d.matcap&&(_.matcap.value=d.matcap)}function M(_,d){const m=e.get(d).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function yb(n,e,t,i){let r={},s={};function a(m,y){const x=y.program;i.uniformBlockBinding(m,x,r[m.id])}function o(m,y){let x=r[m.id];x===void 0&&(g(m),x=l(m),r[m.id]=x,m.addEventListener("dispose",_));const T=y.program;i.updateUBOMapping(m,T);const E=e.render.frame;s[m.id]!==E&&(c(m),s[m.id]=E)}function l(m){const y=n.createBuffer(),x=m.__size,T=m.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,x,T),n.bindBuffer(n.UNIFORM_BUFFER,null),y}function c(m){const y=r[m.id],x=m.uniforms,T=m.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,v=x.length;E<v;E++){const S=x[E];if(Array.isArray(S))for(let I=0,A=S.length;I<A;I++)u(S[I],E,I,T);else u(S,E,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(m,y,x,T){if(h(m,y,x,T)===!0){const E=m.__offset,v=m.value;if(Array.isArray(v)){let S=0;for(let I=0;I<v.length;I++){const A=v[I],w=M(A,!0);p(A,m.__data,S),S+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else p(v,m.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,m.__data)}}function p(m,y,x){typeof m=="number"||typeof m=="boolean"?y[x]=m:m.isMatrix3?(y[x]=m.elements[0],y[x+1]=m.elements[1],y[x+2]=m.elements[2],y[x+3]=0,y[x+4]=m.elements[3],y[x+5]=m.elements[4],y[x+6]=m.elements[5],y[x+7]=0,y[x+8]=m.elements[6],y[x+9]=m.elements[7],y[x+10]=m.elements[8],y[x+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-x),x):m.toArray(y,x)}function h(m,y,x,T){const E=m.value,v=y+"_"+x;if(Array.isArray(E)){T[v]===void 0&&(T[v]=[]);const S=T[v];let I=!1;for(let A=0;A<E.length;A++)f(E[A],S,A)===!0&&(I=!0);return I}return f(E,T,v)}function f(m,y,x){if(y[x]===void 0)return typeof m=="number"||typeof m=="boolean"?y[x]=m:ArrayBuffer.isView(m)?y[x]=m.slice():y[x]=m.clone(),!0;{const T=y[x];if(typeof m=="number"||typeof m=="boolean"){if(T!==m)return y[x]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(T.equals(m)===!1)return T.copy(m),!0}}return!1}function g(m){const y=m.uniforms;let x=0;const T=16;for(let v=0,S=y.length;v<S;v++){const I=Array.isArray(y[v])?y[v]:[y[v]];for(let A=0,w=I.length;A<w;A++){const R=I[A],L=Array.isArray(R.value)?R.value:[R.value],P=Array.isArray(y[v])||Array.isArray(R.value);let z=x;for(let D=0,O=L.length;D<O;D++){const F=L[D],B=M(F,P),W=x%T,te=W%B.boundary,ae=W+te;x+=te,ae!==0&&T-ae<B.storage&&(x+=T-ae),D===0&&(z=x),x+=B.storage}const V=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new V((x-z)/Float32Array.BYTES_PER_ELEMENT),R.__offset=z}}const E=x%T;return E>0&&(x+=T-E),m.__size=x,m.__cache={},this}function M(m,y){const x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=16,x.storage=48):m.isMatrix4?(x.boundary=16,x.storage=64):m.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(x.boundary=16,x.storage=m.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function _(m){const y=m.target;y.removeEventListener("dispose",_),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(const m in r)n.deleteBuffer(r[m]);r={},s={}}return{bind:a,update:o,dispose:d}}const Mb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ni=null;function Sb(){return Ni===null&&(Ni=new Ox(Mb,16,16,hs,Pn),Ni.name="DFG_LUT",Ni.minFilter=Bn,Ni.magFilter=Bn,Ni.wrapS=er,Ni.wrapT=er,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}class wb{constructor(e={}){const{canvas:t=S1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Jn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const M=f,_=new Set([Wp,Vp,Gp]),d=new Set([Jn,Hi,Oo,pa,Bp,kp]),m=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let T=null,E=null;const v=[],S=[];let I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=rr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const A=this;let w=!1,R=null,L=null,P=null,z=null;this._outputColorSpace=Kn;let V=0,D=0,O=null,F=-1,B=null;const W=new Lt,te=new Lt;let ae=null;const K=new Oe(0);let re=0,oe=t.width,de=t.height,fe=1,Te=null,Be=null;const Ce=new Lt(0,0,oe,de),Ge=new Lt(0,0,oe,de);let ze=!1;const ke=new Bo,yt=new Kp;let Et=!1,Ye=!1;const rt=new ct,$t=new H,he=new Lt,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function Kt(){return O===null?fe:1}let q=i;function tn(C,Y){return t.getContext(C,Y)}let it,ht,Me,ut,Pe,He,N,b,J,ue,le,xe,ye,G,X,ne,U,ie,ee,me,pe,k,$;try{const C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lp}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",_e,!1),q===null){const Y="webgl2";if(q=tn(Y,C),q===null)throw tn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(C){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ot("WebGLRenderer: "+C.message),C}function ce(){it=new A2(q),it.init(),pe=new db(q,it),ht=new m2(q,it,e,pe),Me=new fb(q,it),ht.reversedDepthBuffer&&h&&Me.buffers.depth.setReversed(!0),L=q.createFramebuffer(),P=q.createFramebuffer(),z=q.createFramebuffer(),ut=new C2(q),Pe=new JA,He=new hb(q,it,Me,Pe,ht,pe,ut),N=new T2(A),b=new Lw(q),k=new d2(q,b),J=new b2(q,b,ut,k),ue=new L2(q,J,b,k,ut),ie=new P2(q,ht,He),X=new g2(Pe),le=new ZA(A,N,it,ht,k,X),xe=new xb(A,Pe),ye=new jA,G=new sb(it),U=new h2(A,N,Me,ue,g,l),ne=new ub(A,ue,ht),$=new yb(q,ut,ht,Me),ee=new p2(q,it,ut),me=new R2(q,it,ut),ut.programs=le.programs,A.capabilities=ht,A.extensions=it,A.properties=Pe,A.renderLists=ye,A.shadowMap=ne,A.state=Me,A.info=ut}M!==Jn&&(I=new N2(M,t.width,t.height,o,r,s));const Z=new vb(A,q);this.xr=Z,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const C=it.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=it.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(C){C!==void 0&&(fe=C,this.setSize(oe,de,!1))},this.getSize=function(C){return C.set(oe,de)},this.setSize=function(C,Y,se=!0){if(Z.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=C,de=Y,t.width=Math.floor(C*fe),t.height=Math.floor(Y*fe),se===!0&&(t.style.width=C+"px",t.style.height=Y+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,C,Y)},this.getDrawingBufferSize=function(C){return C.set(oe*fe,de*fe).floor()},this.setDrawingBufferSize=function(C,Y,se){oe=C,de=Y,fe=se,t.width=Math.floor(C*se),t.height=Math.floor(Y*se),this.setViewport(0,0,C,Y)},this.setEffects=function(C){if(M===Jn){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Y=0;Y<C.length;Y++)if(C[Y].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(W)},this.getViewport=function(C){return C.copy(Ce)},this.setViewport=function(C,Y,se,Q){C.isVector4?Ce.set(C.x,C.y,C.z,C.w):Ce.set(C,Y,se,Q),Me.viewport(W.copy(Ce).multiplyScalar(Kt()).round())},this.getScissor=function(C){return C.copy(Ge)},this.setScissor=function(C,Y,se,Q){C.isVector4?Ge.set(C.x,C.y,C.z,C.w):Ge.set(C,Y,se,Q),Me.scissor(te.copy(Ge).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(C){Me.setScissorTest(ze=C)},this.setOpaqueSort=function(C){Te=C},this.setTransparentSort=function(C){Be=C},this.getClearColor=function(C){return C.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(C=!0,Y=!0,se=!0){let Q=0;if(C){let j=!1;if(O!==null){const Ee=O.texture.format;j=_.has(Ee)}if(j){const Ee=O.texture.type,Ne=d.has(Ee),we=U.getClearColor(),Re=U.getClearAlpha(),Fe=we.r,Xe=we.g,et=we.b;Ne?(m[0]=Fe,m[1]=Xe,m[2]=et,m[3]=Re,q.clearBufferuiv(q.COLOR,0,m)):(y[0]=Fe,y[1]=Xe,y[2]=et,y[3]=Re,q.clearBufferiv(q.COLOR,0,y))}else Q|=q.COLOR_BUFFER_BIT}Y&&(Q|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(Q|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&q.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),U.dispose(),ye.dispose(),G.dispose(),He.dispose(),Pe.dispose(),N.dispose(),ue.dispose(),J.dispose(),k.dispose(),$.dispose(),le.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Vi),Z.removeEventListener("sessionend",Pi),kt.stop()};function ge(C){C.preventDefault(),jc("WebGLRenderer: Context Lost."),w=!0}function Ie(){jc("WebGLRenderer: Context Restored."),w=!1;const C=ut.autoReset,Y=ne.enabled,se=ne.autoUpdate,Q=ne.needsUpdate,j=ne.type;ce(),ut.autoReset=C,ne.enabled=Y,ne.autoUpdate=se,ne.needsUpdate=Q,ne.type=j}function _e(C){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $e(C){const Y=C.target;Y.removeEventListener("dispose",$e),vt(Y)}function vt(C){Tt(C),Pe.remove(C)}function Tt(C){const Y=Pe.get(C).programs;Y!==void 0&&(Y.forEach(function(se){le.releaseProgram(se)}),C.isShaderMaterial&&le.releaseShaderCache(C))}this.renderBufferDirect=function(C,Y,se,Q,j,Ee){Y===null&&(Y=Ut);const Ne=j.isMesh&&j.matrixWorld.determinantAffine()<0,we=hy(C,Y,se,Q,j);Me.setMaterial(Q,Ne);let Re=se.index,Fe=1;if(Q.wireframe===!0){if(Re=J.getWireframeAttribute(se),Re===void 0)return;Fe=2}const Xe=se.drawRange,et=se.attributes.position;let De=Xe.start*Fe,tt=(Xe.start+Xe.count)*Fe;Ee!==null&&(De=Math.max(De,Ee.start*Fe),tt=Math.min(tt,(Ee.start+Ee.count)*Fe)),Re!==null?(De=Math.max(De,0),tt=Math.min(tt,Re.count)):et!=null&&(De=Math.max(De,0),tt=Math.min(tt,et.count));const Ht=tt-De;if(Ht<0||Ht===1/0)return;k.setup(j,Q,we,se,Re);let _t,gt=ee;if(Re!==null&&(_t=b.get(Re),gt=me,gt.setIndex(_t)),j.isMesh)Q.wireframe===!0?(Me.setLineWidth(Q.wireframeLinewidth*Kt()),gt.setMode(q.LINES)):gt.setMode(q.TRIANGLES);else if(j.isLine){let ln=Q.linewidth;ln===void 0&&(ln=1),Me.setLineWidth(ln*Kt()),j.isLineSegments?gt.setMode(q.LINES):j.isLineLoop?gt.setMode(q.LINE_LOOP):gt.setMode(q.LINE_STRIP)}else j.isPoints?gt.setMode(q.POINTS):j.isSprite&&gt.setMode(q.TRIANGLES);if(j.isBatchedMesh)if(it.get("WEBGL_multi_draw"))gt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const ln=j._multiDrawStarts,Ue=j._multiDrawCounts,Sn=j._multiDrawCount,lt=Re?b.get(Re).bytesPerElement:1,Xr=Pe.get(Q).currentProgram.getUniforms();for(let cn=0;cn<Sn;cn++)Xr.setValue(q,"_gl_DrawID",cn),gt.render(ln[cn]/lt,Ue[cn])}else if(j.isInstancedMesh)gt.renderInstances(De,Ht,j.count);else if(se.isInstancedBufferGeometry){const ln=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ue=Math.min(se.instanceCount,ln);gt.renderInstances(De,Ht,Ue)}else gt.render(De,Ht)};function Bt(C,Y,se,Q){R!==null&&C.isNodeMaterial&&R.setObject(Q,C),Et===!0&&X.setState(C,se,!1),C.transparent===!0&&C.side===Zn&&C.forceSinglePass===!1?(C.side=_n,C.needsUpdate=!0,Aa(C,Y,Q),C.side=fs,C.needsUpdate=!0,Aa(C,Y,Q),C.side=Zn):Aa(C,Y,Q)}this.compile=function(C,Y,se=null){se===null&&(se=C),R!==null&&R.renderStart(C,Y,se),E=G.get(se),E.init(Y),S.push(E),se.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),C!==se&&C.traverseVisible(function(j){j.isLight&&j.layers.test(Y.layers)&&(E.pushLight(j),j.castShadow&&E.pushShadow(j))}),E.setupLights(),R!==null&&R.updateLights(E.state.lightsArray),Ye=this.localClippingEnabled,Et=X.init(this.clippingPlanes,Ye),Et===!0&&X.setGlobalState(this.clippingPlanes,Y),R!==null&&ne.render(E.state.shadowsArray,se,Y);const Q=new Set;return C.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const Ee=j.material;if(Ee)if(Array.isArray(Ee))for(let Ne=0;Ne<Ee.length;Ne++){const we=Ee[Ne];Bt(we,se,Y,j),Q.add(we)}else Bt(Ee,se,Y,j),Q.add(Ee)}),E=S.pop(),R!==null&&R.renderEnd(),Q},this.compileAsync=function(C,Y,se=null){const Q=this.compile(C,Y,se);return new Promise(j=>{function Ee(){if(Q.forEach(function(Ne){const Re=Pe.get(Ne).currentProgram;(Re===void 0||Re.isReady())&&Q.delete(Ne)}),Q.size===0){j(C);return}setTimeout(Ee,10)}it.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let Mn=null;function Wn(C){Mn&&Mn(C)}function Vi(){kt.stop()}function Pi(){kt.start()}const kt=new Kx;kt.setAnimationLoop(Wn),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(C){Mn=C,Z.setAnimationLoop(C),C===null?kt.stop():kt.start()},Z.addEventListener("sessionstart",Vi),Z.addEventListener("sessionend",Pi),this.render=function(C,Y){if(Y!==void 0&&Y.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;R!==null&&R.renderStart(C,Y);const se=Z.enabled===!0&&Z.isPresenting===!0,Q=I!==null&&(O===null||se)&&I.begin(A,O);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(Y),Y=Z.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,Y,O),E=G.get(C,S.length),E.init(Y),E.state.textureUnits=He.getTextureUnits(),S.push(E),rt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?yt.setFromArrayCamera(Y):ke.setFromProjectionMatrix(rt,Ei,Y.reversedDepth),Ye=this.localClippingEnabled,Et=X.init(this.clippingPlanes,Ye),T=ye.get(C,v.length),T.init(),v.push(T),this.info.render.frame++,Z.enabled===!0&&Z.isPresenting===!0){const Ne=A.xr.getDepthSensingMesh();Ne!==null&&Xn(Ne,Y,-1/0,A.sortObjects)}Xn(C,Y,0,A.sortObjects),T.finish(),R!==null&&R.updateLights(E.state.lightsArray),A.sortObjects===!0&&T.sort(Te,Be),zt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,zt&&U.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),Et===!0&&X.beginShadows();const j=E.state.shadowsArray;if(ne.render(j,C,Y),Et===!0&&X.endShadows(),(Q&&I.hasRenderPass())===!1){const Ne=T.opaque,we=T.transmissive;if(E.setupLights(),Y.isArrayCamera){const Re=Y.cameras;if(we.length>0)for(let Fe=0,Xe=Re.length;Fe<Xe;Fe++){const et=Re[Fe];ri(Ne,we,C,et)}zt&&U.render(C);for(let Fe=0,Xe=Re.length;Fe<Xe;Fe++){const et=Re[Fe];di(T,C,et,et.viewport)}}else we.length>0&&ri(Ne,we,C,Y),zt&&U.render(C),di(T,C,Y)}O!==null&&D===0&&(He.updateMultisampleRenderTarget(O),He.updateRenderTargetMipmap(O)),Q&&I.end(A),C.isScene===!0&&C.onAfterRender(A,C,Y),k.resetDefaultState(),F=-1,B=null,S.pop(),S.length>0?(E=S[S.length-1],He.setTextureUnits(E.state.textureUnits),Et===!0&&X.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,R!==null&&R.renderEnd()};function Xn(C,Y,se,Q){if(C.visible===!1)return;if(C.layers.test(Y.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Y);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){const Ne=Y.isArrayCamera?yt:ke;if(!C.frustumCulled||C.intersectsFrustum(Ne)){Q&&he.setFromMatrixPosition(C.matrixWorld).applyMatrix4(rt);const we=ue.update(C),Re=C.material;Re.visible&&T.push(C,we,Re,se,he.z,null,Y)}}else if(C.isMesh||C.isLine||C.isPoints){const Ne=Y.isArrayCamera?yt:ke;if(!C.frustumCulled||C.intersectsFrustum(Ne)){const we=ue.update(C),Re=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),he.copy(C.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),he.copy(we.boundingSphere.center)),he.applyMatrix4(C.matrixWorld).applyMatrix4(rt)),Array.isArray(Re)){const Fe=we.groups;for(let Xe=0,et=Fe.length;Xe<et;Xe++){const De=Fe[Xe],tt=Re[De.materialIndex];tt&&tt.visible&&T.push(C,we,tt,se,he.z,De,Y)}}else Re.visible&&T.push(C,we,Re,se,he.z,null,Y)}}}const Ee=C.children;for(let Ne=0,we=Ee.length;Ne<we;Ne++)Xn(Ee[Ne],Y,se,Q)}function di(C,Y,se,Q){const{opaque:j,transmissive:Ee,transparent:Ne}=C;E.setupLightsView(se),Et===!0&&X.setGlobalState(A.clippingPlanes,se),Q&&Me.viewport(W.copy(Q)),j.length>0&&pi(j,Y,se),Ee.length>0&&pi(Ee,Y,se),Ne.length>0&&pi(Ne,Y,se),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function ri(C,Y,se,Q){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){const De=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new Ln(1,1,{generateMipmaps:!0,type:De?Pn:Jn,minFilter:br,samples:Math.max(4,ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}const Ee=E.state.transmissionRenderTarget[Q.id],Ne=Q.viewport||W;Ee.setSize(Ne.z*A.transmissionResolutionScale,Ne.w*A.transmissionResolutionScale);const we=A.getRenderTarget(),Re=A.getActiveCubeFace(),Fe=A.getActiveMipmapLevel();A.setRenderTarget(Ee),A.getClearColor(K),re=A.getClearAlpha(),re<1&&A.setClearColor(16777215,.5),A.clear(),zt&&U.render(se);const Xe=A.toneMapping;A.toneMapping=rr;const et=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),Et===!0&&X.setGlobalState(A.clippingPlanes,Q),pi(C,se,Q),He.updateMultisampleRenderTarget(Ee),He.updateRenderTargetMipmap(Ee),it.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let tt=0,Ht=Y.length;tt<Ht;tt++){const _t=Y[tt],{object:gt,geometry:ln,material:Ue,group:Sn}=_t;if(Ue.side===Zn&&gt.layers.test(Q.layers)){const lt=Ue.side;Ue.side=_n,Ue.needsUpdate=!0,cm(gt,se,Q,ln,Ue,Sn),Ue.side=lt,Ue.needsUpdate=!0,De=!0}}De===!0&&(He.updateMultisampleRenderTarget(Ee),He.updateRenderTargetMipmap(Ee))}A.setRenderTarget(we,Re,Fe),A.setClearColor(K,re),et!==void 0&&(Q.viewport=et),A.toneMapping=Xe}function pi(C,Y,se){const Q=Y.isScene===!0?Y.overrideMaterial:null;for(let j=0,Ee=C.length;j<Ee;j++){const Ne=C[j],{object:we,geometry:Re,group:Fe}=Ne;let Xe=Ne.material;Xe.allowOverride===!0&&Q!==null&&(Xe=Q),we.layers.test(se.layers)&&cm(we,Y,se,Re,Xe,Fe)}}function cm(C,Y,se,Q,j,Ee){R!==null&&j.isNodeMaterial&&R.setObject(C,j),C.onBeforeRender(A,Y,se,Q,j,Ee),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),j.onBeforeRender(A,Y,se,Q,C,Ee),j.transparent===!0&&j.side===Zn&&j.forceSinglePass===!1?(j.side=_n,j.needsUpdate=!0,A.renderBufferDirect(se,Y,Q,j,C,Ee),j.side=fs,j.needsUpdate=!0,A.renderBufferDirect(se,Y,Q,j,C,Ee),j.side=Zn):A.renderBufferDirect(se,Y,Q,j,C,Ee),C.onAfterRender(A,Y,se,Q,j,Ee)}function um(C){let Y=0;for(const se of C)se.texture!==null&&Y++;return Y}function Aa(C,Y,se){Y.isScene!==!0&&(Y=Ut);const Q=Pe.get(C),j=E.state.lights,Ee=E.state.shadowsArray,Ne=j.state.version,we=le.getParameters(C,j.state,Ee,Y,se,E.state.lightProbeGridArray),Re=le.getProgramCacheKey(we);let Fe=Q.programs;Q.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Y.environment:null,Q.fog=Y.fog;const Xe=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Q.envMap=N.get(C.envMap||Q.environment,Xe),Q.envMapRotation=Q.environment!==null&&C.envMap===null?Y.environmentRotation:C.envMapRotation,Fe===void 0&&(C.addEventListener("dispose",$e),Fe=new Map,Q.programs=Fe,Q.programVariants=new Map);let et=Fe.get(Re);if(et!==void 0){if(Q.currentProgram===et&&Q.lightsStateVersion===Ne)return hm(C,we),et}else we.uniforms=le.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,se,we),C.onBeforeCompile(we,A),et=le.acquireProgram(we,Re),Fe.set(Re,et),Q.uniforms=we.uniforms;const De=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(De.clippingPlanes=X.uniform),hm(C,we),Q.needsLights=py(C),Q.lightsStateVersion=Ne,Q.needsLights&&(De.ambientLightColor.value=j.state.ambient,De.lightProbe.value=j.state.probe,De.sunLights.value=j.state.sun,De.sunLightShadows.value=j.state.sunShadow,De.directionalLights.value=j.state.directional,De.directionalLightShadows.value=j.state.directionalShadow,De.spotLights.value=j.state.spot,De.spotLightShadows.value=j.state.spotShadow,De.rectAreaLights.value=j.state.rectArea,De.ltc_1.value=j.state.rectAreaLTC1,De.ltc_2.value=j.state.rectAreaLTC2,De.pointLights.value=j.state.point,De.pointLightShadows.value=j.state.pointShadow,De.hemisphereLights.value=j.state.hemi,De.sunShadowMatrix.value=j.state.sunShadowMatrix,De.sunShadowCascade.value=j.state.sunShadowCascade,De.directionalShadowMatrix.value=j.state.directionalShadowMatrix,De.spotLightMatrix.value=j.state.spotLightMatrix,De.spotLightMap.value=j.state.spotLightMap,De.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.numLightProbeGrids=um(E.state.lightProbeGridArray),Q.currentProgram=et,Q.uniformsList=null,et}function fy(C,Y,se,Q,j){const Ee=Pe.get(C),Ne=Ee.currentProgram.id+","+Q+","+j;let we=Ee.programVariants.get(Ne);return we===void 0?(we=Aa(C,Y,se),Ee.programVariants.set(Ne,we)):(Ee.currentProgram=we,Ee.uniformsList=null,Ee.outputColorSpace=Q,Ee.toneMapping=j),we}function fm(C){if(C.uniformsList===null){const Y=C.currentProgram.getUniforms();C.uniformsList=Mc.seqWithValue(Y.seq,C.uniforms)}return C.uniformsList}function hm(C,Y){const se=Pe.get(C);se.outputColorSpace=Y.outputColorSpace,se.batching=Y.batching,se.batchingColor=Y.batchingColor,se.instancing=Y.instancing,se.instancingColor=Y.instancingColor,se.instancingMorph=Y.instancingMorph,se.skinning=Y.skinning,se.morphTargets=Y.morphTargets,se.morphNormals=Y.morphNormals,se.morphColors=Y.morphColors,se.morphTargetsCount=Y.morphTargetsCount,se.numClippingPlanes=Y.numClippingPlanes,se.numIntersection=Y.numClipIntersection,se.vertexAlphas=Y.vertexAlphas,se.vertexTangents=Y.vertexTangents,se.toneMapping=Y.toneMapping}function hy(C,Y,se,Q,j){Y.isScene!==!0&&(Y=Ut),He.resetTextureUnits();const Ee=Y.fog,Ne=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?Y.environment:null,we=O===null?A.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:nt.workingColorSpace,Re=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Fe=N.get(Q.envMap||Ne,Re),Xe=Q.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,et=!!se.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),De=!!se.morphAttributes.position,tt=!!se.morphAttributes.normal,Ht=!!se.morphAttributes.color;let _t=rr;Q.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(_t=A.toneMapping);const gt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,ln=gt!==void 0?gt.length:0,Ue=Pe.get(Q),Sn=E.state.lights;if(Et===!0&&(Ye===!0||C!==B)){const Rt=C===B&&Q.id===F;X.setState(Q,C,Rt)}let lt=!1,Xr=!1;Q.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Sn.state.version||j.isBatchedMesh&&Ue.batching===!1||!j.isBatchedMesh&&Ue.batching===!0||j.isBatchedMesh&&Ue.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Ue.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Ue.instancing===!1||!j.isInstancedMesh&&Ue.instancing===!0||j.isSkinnedMesh&&Ue.skinning===!1||!j.isSkinnedMesh&&Ue.skinning===!0||j.isInstancedMesh&&Ue.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ue.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ue.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ue.instancingMorph===!1&&j.morphTexture!==null||Ue.envMap!==Fe||Q.fog===!0&&Ue.fog!==Ee||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==X.numPlanes||Ue.numIntersection!==X.numIntersection)||Ue.vertexAlphas!==Xe||Ue.vertexTangents!==et||Ue.morphTargets!==De||Ue.morphNormals!==tt||Ue.morphColors!==Ht||Ue.morphTargetsCount!==ln||Ue.numLightProbeGrids!==um(E.state.lightProbeGridArray)?lt=!0:(Ue.outputColorSpace!==we||Ue.toneMapping!==_t)&&(Xr=!0):(lt=!0,Ue.__version=Q.version);let cn=Ue.currentProgram;(lt===!0||Xr===!0)&&(cn=Xr===!0?fy(Q,Y,j,we,_t):Aa(Q,Y,j),R&&Q.isNodeMaterial&&R.onUpdateProgram(Q,cn,Ue));let Jo=!1,hr=!1,Yr=!1;const st=cn.getUniforms(),nn=Ue.uniforms;if(Me.useProgram(cn.program)&&(Jo=!0,hr=!0,Yr=!0),Q.id!==F&&(F=Q.id,hr=!0),Jo||B!==C){Me.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),st.setValue(q,"projectionMatrix",C.projectionMatrix),st.setValue(q,"viewMatrix",C.matrixWorldInverse);const Zt=st.map.cameraPosition;Zt!==void 0&&Zt.setValue(q,$t.setFromMatrixPosition(C.matrixWorld)),ht.logarithmicDepthBuffer&&st.setValue(q,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&st.setValue(q,"isOrthographic",C.isOrthographicCamera===!0),B!==C&&(B=C,hr=!0,Yr=!0)}if(Ue.needsLights&&(Sn.state.sunShadowMap.length>0&&st.setValue(q,"sunShadowMap",Sn.state.sunShadowMap,He),Sn.state.directionalShadowMap.length>0&&st.setValue(q,"directionalShadowMap",Sn.state.directionalShadowMap,He),Sn.state.spotShadowMap.length>0&&st.setValue(q,"spotShadowMap",Sn.state.spotShadowMap,He),Sn.state.pointShadowMap.length>0&&st.setValue(q,"pointShadowMap",Sn.state.pointShadowMap,He)),j.isSkinnedMesh){st.setOptional(q,j,"bindMatrix"),st.setOptional(q,j,"bindMatrixInverse");const Rt=j.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),st.setValue(q,"boneTexture",Rt.boneTexture,He))}j.isBatchedMesh&&(st.setOptional(q,j,"batchingTexture"),st.setValue(q,"batchingTexture",j._matricesTexture,He),st.setOptional(q,j,"batchingIdTexture"),st.setValue(q,"batchingIdTexture",j._indirectTexture,He),st.setOptional(q,j,"batchingColorTexture"),j._colorsTexture!==null&&st.setValue(q,"batchingColorTexture",j._colorsTexture,He));const mi=se.morphAttributes;if((mi.position!==void 0||mi.normal!==void 0||mi.color!==void 0)&&ie.update(j,se,cn),(hr||Ue.receiveShadow!==j.receiveShadow)&&(Ue.receiveShadow=j.receiveShadow,st.setValue(q,"receiveShadow",j.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&Y.environment!==null&&(nn.envMapIntensity.value=Y.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Sb()),hr){if(st.setValue(q,"toneMappingExposure",A.toneMappingExposure),Ue.needsLights&&dy(nn,Yr),Ee&&Q.fog===!0&&xe.refreshFogUniforms(nn,Ee),xe.refreshMaterialUniforms(nn,Q,fe,de,E.state.transmissionRenderTarget[C.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const Rt=x;let Zt=0;for(const Wi of E.state.lightProbeGridArray)Wi.texture!==null&&(Rt.textures[Zt]=Wi.texture,Rt.min[Zt]=Wi.boundingBox.min,Rt.max[Zt]=Wi.boundingBox.max,Rt.resolution[Zt]=Wi.resolution,Zt++);for(const Wi in Rt)Rt[Wi].length=Zt;nn.probesSH.value=Rt.textures,nn.probesMin.value=Rt.min,nn.probesMax.value=Rt.max,nn.probesResolution.value=Rt.resolution}Mc.upload(q,fm(Ue),nn,He)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Mc.upload(q,fm(Ue),nn,He),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&st.setValue(q,"center",j.center),st.setValue(q,"modelViewMatrix",j.modelViewMatrix),st.setValue(q,"normalMatrix",j.normalMatrix),st.setValue(q,"modelMatrix",j.matrixWorld),Q.uniformsGroups!==void 0){const Rt=Q.uniformsGroups;for(let Zt=0,Wi=Rt.length;Zt<Wi;Zt++){const pm=Rt[Zt];$.update(pm,cn),$.bind(pm,cn)}}return cn}function dy(C,Y){C.ambientLightColor.needsUpdate=Y,C.lightProbe.needsUpdate=Y,C.sunLights.needsUpdate=Y,C.sunLightShadows.needsUpdate=Y,C.directionalLights.needsUpdate=Y,C.directionalLightShadows.needsUpdate=Y,C.pointLights.needsUpdate=Y,C.pointLightShadows.needsUpdate=Y,C.spotLights.needsUpdate=Y,C.spotLightShadows.needsUpdate=Y,C.rectAreaLights.needsUpdate=Y,C.hemisphereLights.needsUpdate=Y}function py(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(C,Y,se){const Q=Pe.get(C);Q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),Pe.get(C.texture).__webglTexture=Y,Pe.get(C.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:se,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Y){const se=Pe.get(C);se.__webglFramebuffer=Y,se.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(C,Y=0,se=0){O=C,V=Y,D=se;let Q=null,j=!1,Ee=!1;if(C){const we=Pe.get(C);if(we.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(q.FRAMEBUFFER,we.__webglFramebuffer),W.copy(C.viewport),te.copy(C.scissor),ae=C.scissorTest,Me.viewport(W),Me.scissor(te),Me.setScissorTest(ae),F=-1;return}else if(we.__webglFramebuffer===void 0)He.setupRenderTarget(C);else if(we.__hasExternalTextures)He.rebindTextures(C,Pe.get(C.texture).__webglTexture,Pe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Xe=C.depthTexture;if(we.__boundDepthTexture!==Xe){if(Xe!==null&&Pe.has(Xe)&&(C.width!==Xe.image.width||C.height!==Xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(C)}}const Re=C.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(Ee=!0);const Fe=Pe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Fe[Y])?Q=Fe[Y][se]:Q=Fe[Y],j=!0):C.samples>0&&He.useMultisampledRTT(C)===!1?Q=Pe.get(C).__webglMultisampledFramebuffer:Array.isArray(Fe)?Q=Fe[se]:Q=Fe,W.copy(C.viewport),te.copy(C.scissor),ae=C.scissorTest}else W.copy(Ce).multiplyScalar(fe).floor(),te.copy(Ge).multiplyScalar(fe).floor(),ae=ze;if(se!==0&&(Q=L),Me.bindFramebuffer(q.FRAMEBUFFER,Q)&&Me.drawBuffers(C,Q),Me.viewport(W),Me.scissor(te),Me.setScissorTest(ae),j){const we=Pe.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,we.__webglTexture,se)}else if(Ee){const we=Y;for(let Re=0;Re<C.textures.length;Re++){const Fe=Pe.get(C.textures[Re]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Re,Fe.__webglTexture,se,we)}}else if(C!==null&&se!==0){const we=Pe.get(C.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,we.__webglTexture,se)}F=-1};function dm(C){const Y=Pe.get(C);return(Y.__readFormat!==C.format||Y.__readType!==C.type)&&(Y.__readFormat=C.format,Y.__readType=C.type,Y.__formatReadable=ht.textureFormatReadable(C.format),Y.__typeReadable=ht.textureTypeReadable(C.type)),Y}this.readRenderTargetPixels=function(C,Y,se,Q,j,Ee,Ne,we=0){if(!(C&&C.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne],Array.isArray(Re)&&(Re=Re[0])),Re){Me.bindFramebuffer(q.FRAMEBUFFER,Re);try{const Fe=C.textures[we],Xe=Fe.format,et=Fe.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+we);const De=dm(Fe);if(De.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=C.width-Q&&se>=0&&se<=C.height-j&&q.readPixels(Y,se,Q,j,pe.convert(Xe),pe.convert(et),Ee)}finally{const Fe=O!==null?Pe.get(O).__webglFramebuffer:null;Me.bindFramebuffer(q.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(C,Y,se,Q,j,Ee,Ne,we=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ne!==void 0&&(Re=Re[Ne],Array.isArray(Re)&&(Re=Re[0])),Re)if(Y>=0&&Y<=C.width-Q&&se>=0&&se<=C.height-j){Me.bindFramebuffer(q.FRAMEBUFFER,Re);const Fe=C.textures[we],Xe=Fe.format,et=Fe.type;C.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+we);const De=dm(Fe);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,tt),q.bufferData(q.PIXEL_PACK_BUFFER,Ee.byteLength,q.STREAM_READ),q.readPixels(Y,se,Q,j,pe.convert(Xe),pe.convert(et),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const Ht=O!==null?Pe.get(O).__webglFramebuffer:null;Me.bindFramebuffer(q.FRAMEBUFFER,Ht);const _t=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await w1(q,_t,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,tt),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ee),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(tt),q.deleteSync(_t),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Y=null,se=0){const Q=Math.pow(2,-se),j=Math.floor(C.image.width*Q),Ee=Math.floor(C.image.height*Q),Ne=Y!==null?Y.x:0,we=Y!==null?Y.y:0;He.setTexture2D(C,0),q.copyTexSubImage2D(q.TEXTURE_2D,se,0,0,Ne,we,j,Ee),Me.unbindTexture()},this.copyTextureToTexture=function(C,Y,se=null,Q=null,j=0,Ee=0){let Ne,we,Re,Fe,Xe,et,De,tt,Ht;const _t=C.isCompressedTexture?C.mipmaps[Ee]:C.image;if(se!==null)Ne=se.max.x-se.min.x,we=se.max.y-se.min.y,Re=se.isBox3?se.max.z-se.min.z:1,Fe=se.min.x,Xe=se.min.y,et=se.isBox3?se.min.z:0;else{const st=Math.pow(2,-j);Ne=Math.floor(_t.width*st),we=Math.floor(_t.height*st),C.isDataArrayTexture?Re=_t.depth:C.isData3DTexture?Re=Math.floor(_t.depth*st):Re=1,Fe=0,Xe=0,et=0}Q!==null?(De=Q.x,tt=Q.y,Ht=Q.z):(De=0,tt=0,Ht=0);const gt=pe.convert(Y.format),ln=pe.convert(Y.type);let Ue;Y.isData3DTexture?(He.setTexture3D(Y,0),Ue=q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(He.setTexture2DArray(Y,0),Ue=q.TEXTURE_2D_ARRAY):(He.setTexture2D(Y,0),Ue=q.TEXTURE_2D),Me.activeTexture(q.TEXTURE0),Me.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Y.flipY),Me.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Me.pixelStorei(q.UNPACK_ALIGNMENT,Y.unpackAlignment);const Sn=Me.getParameter(q.UNPACK_ROW_LENGTH),lt=Me.getParameter(q.UNPACK_IMAGE_HEIGHT),Xr=Me.getParameter(q.UNPACK_SKIP_PIXELS),cn=Me.getParameter(q.UNPACK_SKIP_ROWS),Jo=Me.getParameter(q.UNPACK_SKIP_IMAGES);Me.pixelStorei(q.UNPACK_ROW_LENGTH,_t.width),Me.pixelStorei(q.UNPACK_IMAGE_HEIGHT,_t.height),Me.pixelStorei(q.UNPACK_SKIP_PIXELS,Fe),Me.pixelStorei(q.UNPACK_SKIP_ROWS,Xe),Me.pixelStorei(q.UNPACK_SKIP_IMAGES,et);const hr=C.isDataArrayTexture||C.isData3DTexture,Yr=Y.isDataArrayTexture||Y.isData3DTexture;if(C.isDepthTexture){const st=Pe.get(C),nn=Pe.get(Y),mi=Pe.get(st.__renderTarget),Rt=Pe.get(nn.__renderTarget);Me.bindFramebuffer(q.READ_FRAMEBUFFER,mi.__webglFramebuffer),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Zt=0;Zt<Re;Zt++)hr&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Pe.get(C).__webglTexture,j,et+Zt),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Pe.get(Y).__webglTexture,Ee,Ht+Zt)),q.blitFramebuffer(Fe,Xe,Fe+Ne,Xe+we,De,tt,De+Ne,tt+we,q.DEPTH_BUFFER_BIT,q.NEAREST);Me.bindFramebuffer(q.READ_FRAMEBUFFER,null),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(j!==0||C.isRenderTargetTexture||Pe.has(C)){const st=Pe.get(C),nn=Pe.get(Y);Me.bindFramebuffer(q.READ_FRAMEBUFFER,P),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,z);for(let mi=0;mi<Re;mi++)hr?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,st.__webglTexture,j,et+mi):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,st.__webglTexture,j),Yr?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,nn.__webglTexture,Ee,Ht+mi):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,nn.__webglTexture,Ee),j!==0?q.blitFramebuffer(Fe,Xe,Fe+Ne,Xe+we,De,tt,De+Ne,tt+we,q.COLOR_BUFFER_BIT,q.NEAREST):Yr?q.copyTexSubImage3D(Ue,Ee,De,tt,Ht+mi,Fe,Xe,Ne,we):q.copyTexSubImage2D(Ue,Ee,De,tt,Fe,Xe,Ne,we);Me.bindFramebuffer(q.READ_FRAMEBUFFER,null),Me.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Yr?C.isDataTexture||C.isData3DTexture?q.texSubImage3D(Ue,Ee,De,tt,Ht,Ne,we,Re,gt,ln,_t.data):Y.isCompressedArrayTexture?q.compressedTexSubImage3D(Ue,Ee,De,tt,Ht,Ne,we,Re,gt,_t.data):q.texSubImage3D(Ue,Ee,De,tt,Ht,Ne,we,Re,gt,ln,_t):C.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ee,De,tt,Ne,we,gt,ln,_t.data):C.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ee,De,tt,_t.width,_t.height,gt,_t.data):q.texSubImage2D(q.TEXTURE_2D,Ee,De,tt,Ne,we,gt,ln,_t);Me.pixelStorei(q.UNPACK_ROW_LENGTH,Sn),Me.pixelStorei(q.UNPACK_IMAGE_HEIGHT,lt),Me.pixelStorei(q.UNPACK_SKIP_PIXELS,Xr),Me.pixelStorei(q.UNPACK_SKIP_ROWS,cn),Me.pixelStorei(q.UNPACK_SKIP_IMAGES,Jo),Ee===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&q.generateMipmap(Ue),Me.unbindTexture()},this.initRenderTarget=function(C){Pe.get(C).__webglFramebuffer===void 0&&He.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?He.setTextureCube(C,0):C.isData3DTexture?He.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?He.setTexture2DArray(C,0):He.setTexture2D(C,0),Me.unbindTexture()},this.resetState=function(){V=0,D=0,O=null,Me.reset(),k.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}}const Sc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ea{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Eb=new em(-1,1,1,-1,0,1);class Tb extends bt{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}}const Ab=new Tb;class nm{constructor(e){this._mesh=new dt(Ab,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Eb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ay extends Ea{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Rn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ko.clone(e.uniforms),this.material=new Rn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new nm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Dg extends Ea{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class bb extends Ea{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Rb{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Se);this._width=i.width,this._height=i.height,t=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ay(Sc),this.copyPass.material.blending=ss,this.timer=new Rw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Dg!==void 0&&(a instanceof Dg?i=!0:a instanceof bb&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Xl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Cb extends Ea{constructor(){super(),this.isOutputPass=!0,this.uniforms=ko.clone(Xl.uniforms),this.material=new Xx({name:Xl.name,uniforms:this.uniforms,vertexShader:Xl.vertexShader,fragmentShader:Xl.fragmentShader}),this._fsQuad=new nm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},nt.getTransfer(this._outputColorSpace)===ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ip?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Np?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Dp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Eu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fp?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Op?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Up&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Pb extends Ea{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Oe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const Lb={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class xa extends Ea{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Se(e.x,e.y):new Se(256,256),this.clearColor=new Oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(s,a,{type:Pn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const p=new Ln(s,a,{type:Pn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+u,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const h=new Ln(s,a,{type:Pn,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),s=Math.round(s/2),a=Math.round(a/2)}const o=Lb;this.highPassUniforms=ko.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Rn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Se(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ko.clone(Sc.uniforms),this.blendMaterial=new Rn({uniforms:this.copyUniforms,vertexShader:Sc.vertexShader,fragmentShader:Sc.fragmentShader,premultipliedAlpha:!0,blending:ir,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Oe,this._oldClearAlpha=1,this._basic=new Gi,this._fsQuad=new nm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Se(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=xa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=xa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new Rn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Se(.5,.5)},direction:{value:new Se(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Rn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}xa.BlurDirectionX=new Se(1,0);xa.BlurDirectionY=new Se(0,1);const Ib=110,Ct=n=>Ib*Math.pow(2,n/12),Ug=[[0,7,10,15],[5,9,12,19],[-2,5,10,14],[3,7,10,17]],Fg=[0,5,-2,3],Nb=[0,2,1,3,2,1,3,2],Db=60/104/2;function Ub(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.connect(t);const s=e.createBuffer(2,Math.floor(e.sampleRate*2.2),e.sampleRate);for(let w=0;w<2;w+=1){const R=s.getChannelData(w);for(let L=0;L<R.length;L+=1)R[L]=(Math.random()*2-1)*Math.pow(1-L/R.length,2.8)}const a=e.createConvolver();a.buffer=s;const o=e.createGain();o.gain.value=.26,a.connect(o).connect(t);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=l.getChannelData(0);for(let w=0;w<c.length;w+=1)c[w]=Math.random()*2-1;const u=(w,R,L)=>{const P=e.createBufferSource();P.buffer=l,P.loop=!0;const z=e.createBiquadFilter();z.type=w,z.frequency.value=R,z.Q.value=L;const V=e.createGain();return V.gain.value=0,P.connect(z).connect(V).connect(i),P.start(0,Math.random()),{filter:z,gain:V}},p=(w,R,L)=>{const P=e.createOscillator();P.type=w,P.frequency.value=R;const z=e.createBiquadFilter();z.type="lowpass",z.frequency.value=L;const V=e.createGain();return V.gain.value=0,P.connect(z).connect(V).connect(i),P.start(),{osc:P,filter:z,gain:V}},h=u("bandpass",380,.8),f=u("bandpass",900,.5),g=u("lowpass",95,.5),M=p("sawtooth",100,700),_=p("sawtooth",55,260),d=p("triangle",220,2600),m=Ug[0].map(w=>[-6,7].map(R=>{const L=p("sawtooth",Ct(w),420);return L.osc.detune.value=R,L.gain.connect(a),L})),y=(w,R,L,P,z,V)=>{if(w.gain.setValueAtTime(1e-4,R),w.gain.exponentialRampToValueAtTime(P,R+z),w.gain.exponentialRampToValueAtTime(1e-4,R+L),w.connect(i),V>0){const D=e.createGain();D.gain.value=V,w.connect(D).connect(a)}},x=(w,R,L,P,z,V,D=.3,O=.008)=>{const F=e.createOscillator(),B=e.createGain();F.type=w,F.frequency.setValueAtTime(R,P),L!==R&&F.frequency.exponentialRampToValueAtTime(Math.max(20,L),P+z),F.connect(B),y(B,P,z,V,O,D),F.start(P),F.stop(P+z+.05)},T=(w,R,L,P,z,V,D=.2,O=.01,F=.8)=>{const B=e.createBufferSource();B.buffer=l,B.loop=!0;const W=e.createBiquadFilter();W.type=w,W.Q.value=F,W.frequency.setValueAtTime(R,P),L!==R&&W.frequency.exponentialRampToValueAtTime(L,P+z);const te=e.createGain();B.connect(W).connect(te),y(te,P,z,V,O,D),B.start(P,Math.random()),B.stop(P+z+.05)},E=new Map([["jump",w=>{T("bandpass",500,1300,w,.16,.12),x("sine",190,320,w,.12,.07,.1)}],["open",w=>{T("lowpass",1800,300,w,.3,.5,.3,.004),T("bandpass",700,1500,w+.04,.35,.18)}],["close",w=>{T("bandpass",1500,500,w,.2,.2)}],["land",w=>{x("sine",110,55,w,.16,.24,.1),T("lowpass",700,200,w,.14,.24)}],["thud",w=>{x("sine",90,32,w,.4,.55,.2),T("lowpass",500,90,w,.4,.55)}],["bump",w=>{x("triangle",150,60,w,.22,.3,.2),T("lowpass",900,200,w,.2,.35)}],["throw",w=>{T("highpass",1800,4200,w,.2,.16,.2,.004),x("sawtooth",320,1250,w,.16,.05,.2),x("square",1500,1500,w+.15,.05,.06,.6)}],["catch",w=>{x("triangle",620,420,w,.1,.14,.3),T("lowpass",1200,300,w,.12,.26)}],["dash",w=>{T("bandpass",450,2600,w,.3,.36,.2,.02,1.2)}],["ready",w=>{x("sine",Ct(24),Ct(24),w,.18,.03,.5)}],["step",w=>{T("lowpass",900+Math.random()*500,300,w,.06,.1,.05,.003)}],["nohook",w=>{x("square",170,130,w,.09,.04,0)}],["dud",w=>{x("square",150,90,w,.16,.06,0)}],["flash",w=>{T("highpass",3e3,7e3,w,.35,.22,.5,.003),x("sine",1600,500,w,.3,.13,.6),x("sine",90,45,w,.25,.28,.1)}],["shock",w=>{for(let R=0;R<5;R+=1)x("sawtooth",1900-R*260,220,w+R*.035,.07,.13,.4,.002);T("highpass",2500,900,w,.4,.4,.5,.002),x("sine",120,38,w,.5,.5,.3)}],["pop",w=>{T("bandpass",2400,700,w,.22,.34,.5,.002),x("triangle",1300,300,w,.2,.12,.5)}],["hurt",w=>{x("square",140,52,w,.24,.2,.2),T("lowpass",700,140,w,.26,.45)}],["noticed",w=>{x("square",520,520,w,.09,.09,.4),x("square",780,780,w+.1,.16,.1,.5)}],["swing",w=>{T("bandpass",600,1900,w+.2,.24,.28,.1,.12,1.4)}],["stomp",w=>{x("sine",230,60,w,.26,.42,.2),x("triangle",900,1500,w+.03,.2,.09,.5)}],["daze",w=>{[12,15,19].forEach((R,L)=>x("sine",Ct(R+12),Ct(R+11),w+L*.07,.4,.06,.6))}],["coil",w=>{[12,19,24].forEach((R,L)=>x("triangle",Ct(R),Ct(R),w+L*.08,.6,.15,.7))}],["fit",w=>{x("square",190,120,w,.09,.16,.4),x("triangle",Ct(19),Ct(19),w+.09,.5,.13,.6)}],["cell",w=>{[27,34].forEach((R,L)=>x("sine",Ct(R),Ct(R),w+L*.07,.35,.12,.5))}],["power",w=>{x("sine",42,84,w,1.6,.6,.2,.2),T("lowpass",200,2600,w,1.5,.45,.5,.5),[0,7,12,16,19,24,28].forEach((R,L)=>x("triangle",Ct(R),Ct(R),w+.2+L*.09,2.2,.12,.9))}],["thunder",w=>{T("lowpass",260,60,w+.6,3.4,.5,.6,.3),T("lowpass",500,90,w+.9,1.3,.24,.5,.05)}],["low",w=>{x("square",880,880,w,.07,.05,.2),x("square",660,660,w+.13,.1,.05,.2)}],["win",w=>{[0,7,12,16,19,24,28,31].forEach((R,L)=>x("triangle",Ct(R),Ct(R),w+L*.13,2.8,.14,1)),x("sine",55,55,w,3.4,.4,.3,.3)}],["lose",w=>{[10,7,3,0].forEach((R,L)=>x("triangle",Ct(R),Ct(R-.4),w+L*.3,1.7,.16,.9,.03)),x("sine",70,30,w,1.4,.4,.3)}]]);let v=0,S=0,I=0;const A=(w,R)=>{const L=Math.floor(S/16)%4,P=S%16,z=Ug[L],V=w.danger>.5;P===0&&m.forEach((O,F)=>O.forEach(B=>B.osc.frequency.setTargetAtTime(Ct(z[F]),R,.25))),(P%8===0||P===6||w.lit>0&&P===11)&&x("triangle",Ct(Fg[L]-12),Ct(Fg[L]-12),R,.42,.17,.05,.01);const D=w.lit>1||V?1:2;if(P%D===0){const O=Ct(z[Nb[Math.floor(S/D)%8]]+12);x("triangle",O,O,R,.34,.032+w.lit*.008,.6,.005)}(w.lit>0||V)&&T("highpass",6500,6500,R,.035,P%4===2?.05:.02,.05,.002),V&&P%4===0&&x("sine",120,45,R,.18,.32,.05,.004),w.lit>1&&P===8&&x("sine",Ct(z[3]+24),Ct(z[3]+24),R,1.2,.035,.9,.02),S+=1};return{update(w,R){v+=w;const L=e.currentTime;for(h.filter.frequency.setTargetAtTime(360+Math.sin(v*.21)*150+Math.sin(v*.57)*80,L,.4),h.gain.gain.setTargetAtTime(.09+Math.sin(v*.29)*.03,L,.4),g.gain.gain.setTargetAtTime(.2,L,.5),f.filter.frequency.setTargetAtTime(500+R.rush*1700,L,.12),f.gain.gain.setTargetAtTime(R.rush*R.rush*.3,L,.12),M.gain.gain.setTargetAtTime(Math.max(0,R.hum)*.05*(.7+.3*Math.sin(v*37)),L,.05),_.gain.gain.setTargetAtTime(R.engine*.16,L,.2),m.forEach(P=>P.forEach(z=>{z.gain.gain.setTargetAtTime(.011+R.lit*.002,L,1),z.filter.frequency.setTargetAtTime(380+R.lit*330+R.danger*300,L,.6)})),I<L-.5&&(I=L+.05);I<L+.18;)A(R,I),I+=Db},crank(w){const R=e.currentTime;d.gain.gain.setTargetAtTime(w>0?.045:0,R,.05),d.osc.frequency.setTargetAtTime(160+w*560,R,.06)},play(w){var R;(R=E.get(w))==null||R(e.currentTime+.004)}}}function Ta(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Un=44,Oi=5,Yl=Un*(Oi+.62),Og=["Tannery Row","Glasshouse Hill","Crane Yards"],Go=3,Dd=[[-3,2,60],[3,1,62],[-1,-4,60]],zf=[[-1,3,56,0],[-4,0,66,0],[3,4,54,1],[4,-1,68,1],[2,-3,58,2],[-3,-3,64,2]],Bf=[0,5,66];function im(n,e){if(Math.hypot(n,e)<Un*1.05)return Go;let t=0,i=1/0;return Dd.forEach(([r,s],a)=>{const o=Math.hypot(n-r*Un,e-s*Un);o<i&&(i=o,t=a)}),t}function Fb(){const n=Ta(90417),e=[],t=[],i=[],r=[],s=[],a=[],o=[],l=[],c=[];let u={x:0,y:0,z:0,district:0},p={x:0,y:0,z:0,district:Go};const h=(M,_,d,m,y,x,T)=>{const E={x0:M-d/2,x1:M+d/2,z0:_-m/2,z1:_+m/2,base:y,top:x,hook:T};return t.push(E),E},f=(M,_,d)=>{const m=n(),y=M.top,x=n(),T=(E,v=0)=>i.push({kind:E,x:_,y,z:d,turn:v,district:M.district,tint:x});m<.24?(T("shed"),h(_,d,4.2,3.2,y,y+3,!1)):m<.44?(T("tank"),h(_,d,3.2,3.2,y,y+6.4,!1)):m<.7?(T("cooler"),h(_,d,3,2.2,y,y+1.7,!1)):m<.84?(T("stack"),h(_,d,1.4,1.4,y,y+4.2,!1)):(T("skylight"),h(_,d,4,2.8,y,y+1.1,!1))};for(let M=-Oi;M<=Oi;M+=1)for(let _=-Oi;_<=Oi;_+=1){const d=Dd.findIndex(([D,O])=>D===_&&O===M),m=zf.findIndex(([D,O])=>D===_&&O===M),y=_===Bf[0]&&M===Bf[1],x=_===0&&M===0,T=d>=0||m>=0||y||x,E=_*Un+(T?0:(n()-.5)*5),v=M*Un+(T?0:(n()-.5)*5),S=x?34:T?30:22+n()*9,I=x?34:T?30:22+n()*9,A=Math.hypot(_,M);let w=38+n()*32+Math.max(0,3-A)*3,R="plain";d>=0&&(w=Dd[d][2],R="generator"),m>=0&&(w=zf[m][2],R="coil"),y&&(w=Bf[2],R="start"),x&&(w=64,R="beacon");const L=x?Go:im(E,v),P=h(E,v,S,I,0,w,!0),z=x?0:L===1?n()<.7?1:2:L===2?n()<.65?2:0:n()<.7?0:2,V={col:_,row:M,x:E,z:v,w:S,d:I,top:w,district:L,use:R,solid:P,style:z,tint:n()};if(e.push(V),R==="generator")s.push({x:E,y:w,z:v,district:L}),h(E,v,5.4,3.4,w,w+3,!1),c.push({roof:V,count:2}),i.push({kind:"mast",x:E+10,y:w,z:v-10,turn:0,district:L,tint:0});else if(R==="coil"){a.push({x:E,y:w,z:v,district:zf[m][3]}),o.push({x:E+11,y:w,z:v+11,district:L}),c.push({roof:V,count:m===0?1:2});for(const[D,O]of[[-1,1],[1,-1]])f(V,E+D*5.2,v+O*5)}else if(R==="start")u={x:E,y:w,z:v+3,district:L},f(V,E-9,v+8),i.push({kind:"mast",x:E+11,y:w,z:v+11,turn:0,district:L,tint:.5});else if(R==="beacon"){const D=h(E,v,21,21,w,w+18,!0),O=h(E,v,12,12,D.top,D.top+16,!0);e.push({col:_,row:M,x:E,z:v,w:21,d:21,top:D.top,district:L,use:R,solid:D,style:0,tint:V.tint}),e.push({col:_,row:M,x:E,z:v,w:12,d:12,top:O.top,district:L,use:R,solid:O,style:0,tint:V.tint}),p={x:E,y:O.top,z:v,district:L},c.push({roof:V,count:3})}else{const D=S/2-5,O=I/2-5,F=[[-1,-1],[1,1],[-1,1],[1,-1]],B=1+Math.floor(n()*3);for(let te=0;te<B;te+=1)f(V,E+F[te][0]*D*(.65+n()*.35),v+F[te][1]*O*(.65+n()*.35));const W=n();W<.24?r.push({x:E,y:w,z:v,district:L,gas:n()<.4}):W<.4?o.push({x:E,y:w,z:v,district:L}):W<.55?i.push({kind:"sign",x:E,y:w,z:v+I/2-1.6,turn:n()<.5?0:Math.PI,district:L,tint:n()}):W<.68&&i.push({kind:"mast",x:E,y:w,z:v,turn:0,district:L,tint:n()})}}const g=e.filter(M=>M.use!=="beacon");for(const M of g){if(Math.hypot(M.x-u.x,M.z-u.z)<Un*.9)continue;const _=g.find(m=>n()<.5?m.col===M.col+1&&m.row===M.row:m.col===M.col&&m.row===M.row+1);if(!_||n()<.56)continue;const d=(M.top+_.top)/2+3+n()*9;l.push({x:(M.x+_.x)/2+(n()-.5)*6,y:d,z:(M.z+_.z)/2+(n()-.5)*6,district:M.district})}return{roofs:e,solids:t,props:i,drafts:r,generators:s,coils:a,cells:o,start:u,beacon:p,guarded:c,moorings:l}}class Ob{constructor(e){this.solids=e}floor(e,t,i,r=.25){let s=0;for(const a of this.solids)a.top<=i+.45&&a.top>s&&e>a.x0-r&&e<a.x1+r&&t>a.z0-r&&t<a.z1+r&&(s=a.top);return s}push(e,t,i,r=1.7){let s=null;for(const a of this.solids){if(i>=a.top-.45||i+r<=a.base)continue;const o=e.x-(a.x0-t),l=a.x1+t-e.x,c=e.z-(a.z0-t),u=a.z1+t-e.z;if(o<=0||l<=0||c<=0||u<=0)continue;const p=Math.min(o,l,c,u);p===o?(e.x-=o,s={solid:a,nx:-1,nz:0}):p===l?(e.x+=l,s={solid:a,nx:1,nz:0}):p===c?(e.z-=c,s={solid:a,nx:0,nz:-1}):(e.z+=u,s={solid:a,nx:0,nz:1})}return s}sight(e,t,i=null,r=0){const s=t.x-e.x,a=t.y-e.y,o=t.z-e.z;let l=1;for(const c of this.solids){if(c===i)continue;let u=0,p=l;const h=(f,g,M,_)=>{if(Math.abs(g)<1e-6){(f<M||f>_)&&(p=-1);return}const d=(M-f)/g,m=(_-f)/g;u=Math.max(u,Math.min(d,m)),p=Math.min(p,Math.max(d,m))};h(e.x,s,c.x0-r,c.x1+r),p>=u&&h(e.z,o,c.z0-r,c.z1+r),p>=u&&h(e.y,a,c.base,c.top+r),p>=u&&u<l&&(l=u)}return l}ledge(e,t,i,r){let s=null,a=.62;for(const o of this.solids)if(!(!o.hook||o.top<e.y-7||o.top>e.y+r)&&!(e.x>o.x0-.2&&e.x<o.x1+.2&&e.z>o.z0-.2&&e.z<o.z1+.2)&&!(e.x<o.x0-r||e.x>o.x1+r||e.z<o.z0-r||e.z>o.z1+r))for(let l=10;l<=r+6;l+=6){const c=t.x+i.x*l,u=t.z+i.z*l;let p=Math.min(o.x1,Math.max(o.x0,c)),h=Math.min(o.z1,Math.max(o.z0,u));const f=e.x<o.x0?o.x0:e.x>o.x1?o.x1:null,g=e.z<o.z0?o.z0:e.z>o.z1?o.z1:null;f!==null&&(g===null||Math.abs(e.x-f)>Math.abs(e.z-g))?p=f:g!==null&&(h=g);const M=p-e.x,_=o.top-e.y,d=h-e.z,m=Math.hypot(M,_,d);if(m>r||m<5)continue;const y=p-t.x,x=o.top-t.y,T=h-t.z,E=Math.hypot(y,T)||1,v=Math.hypot(i.x,i.z)||.001,S=Math.acos(Math.max(-1,Math.min(1,(y*i.x+T*i.z)/(E*v)))),I=Math.abs(Math.atan2(x,E)-Math.atan2(i.y,v)),A=S+I*.45+m*.002;if(A>=a)continue;const w={x:e.x,y:e.y+1.2,z:e.z},R={x:p,y:o.top+.3,z:h};this.sight(w,R,o)<.995||(a=A,s={point:{x:p,y:o.top,z:h},solid:o})}return s}}function gn(n,e){const t=new tw(n);return t.wrapS=Fo,t.wrapT=Fo,e&&(t.colorSpace=Kn),t.anisotropy=8,t}function vn(n){return n.getContext("2d")}const Dn=n=>{const e=Math.max(0,Math.min(255,Math.round(n)));return`rgb(${e}, ${e}, ${e})`};function xs(n,e,t,i,r=0){const s=Ta(t);for(let a=0;a<90;a+=1){const o=s()*e,l=s()*e,c=e*(.03+s()*.13),u=s()<r?"255, 240, 220":"6, 10, 14";for(const p of[-e,0,e])for(const h of[-e,0,e]){if(o+p+c<0||o+p-c>e||l+h+c<0||l+h-c>e)continue;const f=n.createRadialGradient(o+p,l+h,0,o+p,l+h,c);f.addColorStop(0,`rgba(${u}, ${(i*(.3+s()*.7)).toFixed(3)})`),f.addColorStop(1,`rgba(${u}, 0)`),n.fillStyle=f,n.fillRect(o+p-c,l+h-c,c*2,c*2)}}for(let a=0;a<e*14;a+=1)n.fillStyle=s()<.5?`rgba(0, 0, 0, ${i*.55})`:`rgba(255, 255, 255, ${i*.3})`,n.fillRect(s()*e,s()*e,1+s()*1.6,1+s()*1.6)}function kf(n,e,t){const r=Ta(t),s=n.canvas2d(1024,1024),a=n.canvas2d(1024,1024),o=n.canvas2d(1024,1024),l=n.canvas2d(1024,1024),c=vn(s),u=vn(a),p=vn(o),h=vn(l);if(c.fillStyle=e===0?"#8a5e4c":e===1?"#4d7a78":"#8b8c84",c.fillRect(0,0,1024,1024),u.fillStyle=Dn(150),u.fillRect(0,0,1024,1024),p.fillStyle="#000000",p.fillRect(0,0,1024,1024),h.fillStyle=Dn(e===1?120:225),h.fillRect(0,0,1024,1024),e===0)for(let g=0;g<1024;g+=8){for(let M=g/8%2===0?0:-10;M<1024;M+=20){const _=r();c.fillStyle=`rgba(${_<.5?"40, 14, 10":"210, 150, 120"}, ${(r()*.22).toFixed(3)})`,c.fillRect(M,g,19,7),u.fillStyle=Dn(150+_*30),u.fillRect(M,g,19,7)}u.fillStyle=Dn(100),u.fillRect(0,g+7,1024,1)}xs(c,1024,t+3,.16,.25);const f=1024/8;for(let g=0;g<8;g+=1){const M=e===1?"rgba(180, 108, 62, 0.9)":e===0?"rgba(206, 188, 160, 0.55)":"rgba(46, 52, 54, 0.55)";c.fillStyle=M,c.fillRect(0,g*f,1024,e===0?7:10),u.fillStyle=Dn(e===2?70:230),u.fillRect(0,g*f,1024,e===0?7:10);for(let _=0;_<8;_+=1){const d=e===1?8:e===0?34:22,m=_*f+d,y=g*f+(e===1?14:28),x=f-d*2,T=f-(e===1?20:50);c.fillStyle=e===0?"#cdbb9c":e===1?"#a8693f":"#55595a",c.fillRect(m-5,y-5,x+10,T+12),u.fillStyle=Dn(225),u.fillRect(m-5,y-5,x+10,T+12);const E=c.createLinearGradient(m,y,m+x,y+T);if(E.addColorStop(0,"#16292f"),E.addColorStop(.5,"#0b161b"),E.addColorStop(1,"#1d3a40"),c.fillStyle=E,c.fillRect(m,y,x,T),u.fillStyle=Dn(40),u.fillRect(m,y,x,T),h.fillStyle=Dn(45),h.fillRect(m,y,x,T),r()<.62){const I=["255, 190, 104","255, 214, 150","255, 168, 92","190, 236, 224"][Math.floor(r()*4)],A=.45+r()*.55,w=p.createLinearGradient(m,y,m,y+T);w.addColorStop(0,`rgba(${I}, ${A.toFixed(2)})`),w.addColorStop(1,`rgba(${I}, ${(A*.45).toFixed(2)})`),p.fillStyle=w,p.fillRect(m,y,x,T),p.fillStyle="rgba(0, 0, 0, 0.7)";const R=r();R<.35?p.fillRect(m,y,x,T*(.2+r()*.4)):R<.6&&(p.fillRect(m,y,x*.22,T),p.fillRect(m+x*.78,y,x*.22,T))}c.fillStyle=e===0?"#cdbb9c":e===1?"#7c4c30":"#3c4244",p.fillStyle="#000000",u.fillStyle=Dn(170);const v=e===1?[[m+x/3-1,y,3,T],[m+x*2/3-1,y,3,T]]:[[m+x/2-2,y,4,T],[m,y+T*.45,x,4]];for(const[I,A,w,R]of v)c.fillRect(I,A,w,R),p.fillRect(I,A,w,R),u.fillRect(I,A,w,R);const S=c.createLinearGradient(0,y+T,0,y+T+26);S.addColorStop(0,"rgba(8, 12, 14, 0.4)"),S.addColorStop(1,"rgba(8, 12, 14, 0)"),c.fillStyle=S,c.fillRect(m,y+T+7,x,20)}}return{map:gn(s,!0),bump:gn(a,!1),glow:gn(o,!0),rough:gn(l,!1)}}function zb(n){const t=Ta(77),i=n.canvas2d(512,512),r=n.canvas2d(512,512),s=vn(i),a=vn(r);s.fillStyle="#6b7472",s.fillRect(0,0,512,512),a.fillStyle=Dn(120),a.fillRect(0,0,512,512);for(let o=0;o<9e3;o+=1){const l=t()*512,c=t()*512,u=t();s.fillStyle=u<.5?"rgba(26, 36, 40, 0.35)":"rgba(190, 196, 184, 0.26)",s.fillRect(l,c,2.4,2.4),a.fillStyle=Dn(80+u*130),a.fillRect(l,c,2.4,2.4)}for(let o=0;o<4;o+=1)s.fillStyle="rgba(28, 36, 40, 0.65)",s.fillRect(0,o*128,512,5),s.fillRect(o*191%384+30,o*128,5,128),a.fillStyle=Dn(215),a.fillRect(0,o*128,512,5),a.fillRect(o*191%384+30,o*128,5,128);return xs(s,512,78,.18,.2),{map:gn(i,!0),bump:gn(r,!1)}}function Zo(n){const t=Ta(12),i=n.canvas2d(256,256),r=n.canvas2d(256,256),s=vn(i),a=vn(r);s.fillStyle="#d6d3cb",s.fillRect(0,0,256,256);for(let o=0;o<256;o+=1){const l=.5+.5*Math.sin(o/256*Math.PI*16);a.fillStyle=Dn(90+l*120),a.fillRect(o,0,1,256),s.fillStyle=`rgba(20, 26, 30, ${(.22*(1-l)).toFixed(3)})`,s.fillRect(o,0,1,256)}for(let o=0;o<70;o+=1){s.strokeStyle=`rgba(${t()<.5?"255, 250, 240":"40, 30, 26"}, ${(t()*.3).toFixed(3)})`,s.lineWidth=.6+t(),s.beginPath();const l=t()*256,c=t()*256;s.moveTo(l,c),s.lineTo(l+(t()-.5)*60,c+(t()-.5)*24),s.stroke()}return xs(s,256,13,.14,.2),{map:gn(i,!0),bump:gn(r,!1)}}function oy(n){const t=n.canvas2d(128,128),i=n.canvas2d(128,128),r=vn(t),s=vn(i);r.fillStyle="#ece8e0",r.fillRect(0,0,128,128),s.fillStyle=Dn(128),s.fillRect(0,0,128,128);for(let a=0;a<128;a+=4)r.fillStyle="rgba(40, 40, 46, 0.13)",r.fillRect(a,0,1.5,128),r.fillRect(0,a,128,1.5),s.fillStyle="rgba(20, 20, 20, 0.5)",s.fillRect(a,0,1.5,128),s.fillRect(0,a,128,1.5);return xs(r,128,41,.08,.3),{map:gn(t,!0),bump:gn(i,!1)}}function Bb(n){const t=n.canvas2d(256,256),i=vn(t);for(let r=0;r<8;r+=1){i.fillStyle=r%2===0?"#ef6a45":"#f6ead2",i.fillRect(r*256/8,0,256/8,256),i.fillStyle="rgba(60, 30, 24, 0.55)";for(let s=0;s<256;s+=8)i.fillRect(r*256/8,s,1.5,5)}return xs(i,256,5,.06,.4),gn(t,!0)}function kb(n){const t=n.canvas2d(512,512),i=n.canvas2d(512,512),r=vn(t),s=vn(i);r.fillStyle="#2f3b40",r.fillRect(0,0,512,512),r.fillStyle="#5a6260",r.fillRect(64,64,384,384),r.fillStyle="#c9b98a";for(let a=0;a<512;a+=32)r.fillRect(a,0,16,3),r.fillRect(0,a,3,16),r.fillRect(a,509,16,3),r.fillRect(509,a,3,16);xs(r,512,9,.2,.1),s.fillStyle="#000000",s.fillRect(0,0,512,512);for(let a=0;a<4;a+=1)for(const[o,l]of[[64+a*128,52],[64+a*128,460],[52,64+a*128],[460,64+a*128]]){const c=s.createRadialGradient(o,l,0,o,l,62);c.addColorStop(0,"rgba(255, 214, 150, 1)"),c.addColorStop(.12,"rgba(255, 176, 96, 0.7)"),c.addColorStop(1,"rgba(255, 150, 70, 0)"),s.fillStyle=c,s.fillRect(o-62,l-62,124,124)}return{map:gn(t,!0),glow:gn(i,!0)}}function Hb(n){const t=n.canvas2d(256,256),i=vn(t),r=i.createImageData(256,256);for(let s=0;s<256;s+=1)for(let a=0;a<256;a+=1){const o=a/256*Math.PI*2,l=s/256*Math.PI*2,c=Math.sin(o*3+Math.sin(l*2)*1.4)+Math.sin(l*5+Math.sin(o*2)*1.8)*.8+Math.sin(o*7-l*6)*.4,u=Math.max(0,Math.min(255,128+c*44)),p=(s*256+a)*4;r.data[p]=u,r.data[p+1]=u,r.data[p+2]=u,r.data[p+3]=255}return i.putImageData(r,0,0),gn(t,!1)}function Gb(n){const e=n.canvas2d(512,512),t=vn(e);return[["PELL & DAUGHTERS","#12393d","#ffd08a"],["QUAY LAUNDRY","#6e2f22","#ffe9c8"],["TALLOW TEA","#d8c69c","#7a2f20"],["NIGHT FERRY","#0f2630","#8ff0dc"]].forEach(([r,s,a],o)=>{t.fillStyle=s,t.fillRect(0,o*128,512,128),t.strokeStyle=a,t.lineWidth=5,t.strokeRect(10,o*128+10,492,108),t.fillStyle=a,t.font="800 50px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillText(r,256,o*128+66,460)}),xs(t,512,61,.07,.1),gn(e,!0)}function ly(n){const e=n.canvas2d(128,128),t=vn(e),i=t.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.25,"rgba(255, 255, 255, 0.4)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,128,128),gn(e,!0)}const Vb=12;class Wb{constructor(e,t,i){this.dummy=new wt,this.hum=0,this.all=i.moorings.map((u,p)=>({home:new H(u.x,u.y,u.z),at:new H(u.x,u.y,u.z),live:!0,phase:p*1.7,size:.92+p*37%10/28,crackle:0}));const r=Zo(e),s=this.all.length,a=[[.02,-1.5],[.2,-1.42],[.24,-1.2],[.62,-.8],[1.08,-.1],[1.2,.45],[1,1],[.55,1.36],[.02,1.5]].map(([u,p])=>new Se(u,p)),o=new bu(new Vx(a).getPoints(18),30),l=o.attributes.position;for(let u=0;u<l.count;u+=1){const p=Math.atan2(l.getZ(u),l.getX(u)),h=.93+.07*Math.abs(Math.cos(p*5));l.setXYZ(u,l.getX(u)*h,l.getY(u),l.getZ(u)*h)}o.computeVertexNormals(),this.bags=new Pf(o,new mt({color:15043151,map:r.map,bumpMap:r.bump,bumpScale:.4,metalness:.75,roughness:.3,emissive:3135172,emissiveIntensity:.16}),s),this.caps=new Pf(new kn(.32,.075,8,18).rotateX(Math.PI/2).translate(0,-1.3,0),new mt({color:10485744,map:r.map,emissive:5239004,emissiveIntensity:2.4}),s),this.halo=new Pf(new tr(6.4,6.4),new Gi({map:ly(e),color:3787194,transparent:!0,opacity:.32,blending:ir,depthWrite:!1,fog:!1}),s),this.bags.castShadow=!0,this.linePoints=new Float32Array(s*6);const c=new bt;c.setAttribute("position",new en(this.linePoints,3).setUsage(xc)),this.lines=new Q1(c,new zx({color:12110272,transparent:!0,opacity:.55}));for(const u of[this.bags,this.caps,this.halo,this.lines])u.frustumCulled=!1,t.add(u);this.halo.renderOrder=4}reset(){for(const e of this.all)e.live=!0,e.at.copy(e.home)}flash(e,t,i){const r=[];for(const s of this.all){if(!s.live)continue;const a=s.at.x-e.x,o=s.at.y-e.y-1,l=s.at.z-e.z,c=Math.hypot(a,o,l)||1;c>i||(a*t.x+o*t.y+l*t.z)/c<.8||(s.live=!1,r.push({x:s.at.x,y:s.at.y,z:s.at.z}))}return r}update(e,t,i,r,s,a,o){let l=null;return this.hum=0,this.all.forEach((c,u)=>{const p=u*6;if(!c.live){this.dummy.scale.setScalar(0),this.dummy.position.set(0,-50,0),this.dummy.updateMatrix(),this.linePoints.fill(0,p,p+6),this.bags.setMatrixAt(u,this.dummy.matrix),this.caps.setMatrixAt(u,this.dummy.matrix),this.halo.setMatrixAt(u,this.dummy.matrix);return}let h=c.home.x+Math.sin(t*.5+c.phase)*2.2,f=c.home.y+Math.sin(t*.8+c.phase*2)*1.1,g=c.home.z+Math.cos(t*.43+c.phase)*2.2;const M=i.x-c.at.x,_=i.y+1-c.at.y,d=i.z-c.at.z,m=Math.hypot(M,_,d)||1;if(o&&r>0&&m<20){const x=Math.min(Vb,4+r*7);h+=M/m*x,f+=_/m*x,g+=d/m*x}const y=Math.min(1,e*(.7+r*.5));if(c.at.x+=(h-c.at.x)*y,c.at.y+=(f-c.at.y)*y,c.at.z+=(g-c.at.z)*y,this.hum=Math.max(this.hum,1-m/24),o&&m<1.2*c.size+.75&&(c.live=!1,l={x:c.at.x,y:c.at.y,z:c.at.z}),c.crackle-=e,c.crackle<=0&&m<80){c.crackle=.12+Math.random()*.5;const x=Math.random()*Math.PI*2;for(let T=0;T<5;T+=1)a.emit({x:c.at.x+Math.cos(x+T*.16)*1.25,y:c.at.y+.6-T*.3,z:c.at.z+Math.sin(x+T*.16)*1.25,vx:0,vy:0,vz:0,life:.16,size:.26,r:.7,g:2.4,b:2.1})}this.dummy.position.copy(c.at),this.dummy.scale.setScalar(c.size),this.dummy.rotation.set((c.at.z-c.home.z)*.05,c.phase+t*.15,(c.home.x-c.at.x)*.05),this.dummy.updateMatrix(),this.bags.setMatrixAt(u,this.dummy.matrix),this.caps.setMatrixAt(u,this.dummy.matrix),this.dummy.quaternion.copy(s.quaternion),this.dummy.scale.setScalar(c.size*(1+Math.sin(t*7+c.phase)*.06)),this.dummy.updateMatrix(),this.halo.setMatrixAt(u,this.dummy.matrix),this.linePoints[p]=c.at.x,this.linePoints[p+1]=c.at.y-1.4*c.size,this.linePoints[p+2]=c.at.z,this.linePoints[p+3]=c.home.x,this.linePoints[p+4]=c.home.y-30,this.linePoints[p+5]=c.home.z}),this.bags.instanceMatrix.needsUpdate=!0,this.caps.instanceMatrix.needsUpdate=!0,this.halo.instanceMatrix.needsUpdate=!0,this.lines.geometry.attributes.position.needsUpdate=!0,l}}function Xb(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new bt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const p=n[u];let h=0,f=0;if(t!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in p.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(p.attributes[g]),h++}if(h!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in p.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(p.morphAttributes[g]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=p.index.count;else if(p.attributes.position!==void 0)g=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const p=[];for(let h=0;h<n.length;++h){const f=n[h].index;for(let g=0;g<f.count;++g)p.push(f.getX(g)+u);u+=n[h].attributes.position.count}l.setIndex(p)}for(const u in s){const p=zg(s[u]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,p)}for(const u in a){const p=a[u][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let h=0;h<p;++h){const f=[];for(let M=0;M<a[u].length;++M)f.push(a[u][M][h]);const g=zg(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function zg(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new en(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const p=l/t;for(let h=0,f=u.count;h<f;h++)for(let g=0;g<t;g++){const M=u.getComponent(h,g);o.setComponent(h+p,g,M)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}class bn{constructor(){this.pieces=[]}add(e,t,i,r,s,a=0,o=0,l=0){const c=e.index?e.toNonIndexed():e.clone();c.applyMatrix4(new ct().compose(new H(t,i,r),new vs().setFromEuler(new Ri(a,o,l)),new H(1,1,1)));const u=new Oe(s),p=c.attributes.position.count,h=new Float32Array(p*3);for(let f=0;f<p;f+=1)h[f*3]=u.r,h[f*3+1]=u.g,h[f*3+2]=u.b;c.setAttribute("color",new en(h,3)),this.pieces.push(c)}build(e,t=!0){const i=new dt(this.pieces.length>0?Xb(this.pieces):new bt,e);return i.castShadow=t,i.receiveShadow=!0,this.pieces=[],i}}function Yb(n,e,t,i,r,s,a){const o=[],l=[],c=[],u=(g,M,_,d,m,y,x)=>{const T=x/i,E=e/r,v=[[g,0,M,0,0],[_,0,d,T,0],[_,e,d,T,E],[g,0,M,0,0],[_,e,d,T,E],[g,e,M,0,E]];for(const[S,I,A,w,R]of v)o.push(S,I,A),l.push(m,0,y),c.push(w+s,R+a)},p=n/2,h=t/2;u(-p,h,p,h,0,1,n),u(p,-h,-p,-h,0,-1,n),u(p,h,p,-h,1,0,t),u(-p,-h,-p,h,-1,0,t);const f=new bt;return f.setAttribute("position",new Je(o,3)),f.setAttribute("normal",new Je(l,3)),f.setAttribute("uv",new Je(c,2)),f}const Bg=[16777215,14203040,12560284,15125940,11056304],qb=new Oe(16758123);function $b(n,e,t){const i=Ta(5150),r=[0,0,0,0],s=[0,0,0,0],a=[[],[],[],[]],o=[kf(n,0,301),kf(n,1,302),kf(n,2,303)],l=zb(n),c=Zo(n),u=[0,1,2,3].map(()=>o.map(()=>new bn)),p=new bn,h=new bn;for(const A of t.roofs){const{w,d:R,x:L,z:P}=A,z=A.solid.base,V=A.top-z,D=Math.floor(i()*8)/8,O=new Oe(Bg[Math.floor(A.tint*Bg.length)]);u[A.district][A.style].add(Yb(w,V,R,24,28,D,-(V/28)),L,z,P,O);const F=new tr(w,R).rotateX(-Math.PI/2),B=F.attributes.uv;for(let te=0;te<B.count;te+=1)B.setXY(te,B.getX(te)*w/9,B.getY(te)*R/9);p.add(F,L,A.top+.01,P,new Oe(16777215).lerp(O,.35));const W=A.use==="beacon"?14267530:A.style===1?12089936:12171176;if(h.add(new qe(w+.9,.7,.8),L,A.top-.05,P+R/2,W),h.add(new qe(w+.9,.7,.8),L,A.top-.05,P-R/2,W),h.add(new qe(.8,.7,R-.7),L+w/2,A.top-.05,P,W),h.add(new qe(.8,.7,R-.7),L-w/2,A.top-.05,P,W),A.style!==1)for(const[te,ae]of[[-1,-1],[1,-1],[-1,1],[1,1]])h.add(new qe(1.3,V-.6,1.3),L+te*w/2,z+V/2-.4,P+ae*R/2,new Oe(W).multiplyScalar(.62))}u.forEach((A,w)=>A.forEach((R,L)=>{const P=o[L],z=new mt({map:P.map,bumpMap:P.bump,bumpScale:2.2,roughnessMap:P.rough,roughness:1,metalness:L===1?.35:.06,emissiveMap:P.glow,emissive:16777215,emissiveIntensity:.02,vertexColors:!0});a[w].push({material:z,full:1.35,dim:.015}),e.add(R.build(z))})),e.add(p.build(new mt({map:l.map,bumpMap:l.bump,bumpScale:1.6,roughness:.9,metalness:.05,vertexColors:!0}),!1));const f=new mt({map:c.map,bumpMap:c.bump,bumpScale:.5,roughness:.62,metalness:.3,vertexColors:!0}),g=new bn,M=[0,1,2,3].map(()=>new bn),_=[0,1,2,3].map(()=>new bn);for(const A of t.props){const{x:w,y:R,z:L}=A;if(A.kind==="shed")g.add(new qe(4,2.8,3),w,R+1.4,L,A.tint<.5?10250832:9081740),g.add(new qe(4.6,.25,3.6),w,R+2.9,L,3951437),g.add(new qe(1.1,2.1,.12),w+.6,R+1.05,L+1.52,3040356),M[A.district].add(new qe(.5,.22,.16),w+.6,R+2.4,L+1.56,16777215);else if(A.kind==="tank"){for(const[P,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])g.add(new Ze(.1,.12,2.4,6),w+P,R+1.2,L+z,3424319);g.add(new Ze(1.6,1.7,3.2,18),w,R+3.9,L,A.tint<.5?10842444:6259840),g.add(new va(1.85,1.1,18),w,R+6,L,4938328);for(const P of[2.8,3.9,5])g.add(new kn(1.68,.06,5,20),w,R+P,L,3095098,Math.PI/2)}else if(A.kind==="cooler")g.add(new qe(2.8,1.4,2),w,R+.85,L,10465450),g.add(new Ze(.62,.62,.2,14),w-.65,R+1.62,L,2568239),g.add(new Ze(.62,.62,.2,14),w+.65,R+1.62,L,2568239),g.add(new Ze(.16,.16,3,8),w+2.4,R+.3,L,11561536,0,0,Math.PI/2);else if(A.kind==="stack")g.add(new qe(1.3,3.4,1.3),w,R+1.7,L,9592906),g.add(new qe(1.6,.3,1.6),w,R+3.5,L,12365460),g.add(new Ze(.28,.36,.7,10),w-.3,R+3.95,L,11561536),g.add(new Ze(.28,.36,.6,10),w+.32,R+3.9,L,11561536);else if(A.kind==="skylight")g.add(new qe(4,.6,2.8),w,R+.3,L,12167562),M[A.district].add(new Ze(.2,1.7,.7,4,1),w,R+.85,L,16777215,0,Math.PI/4);else if(A.kind==="mast"){const P=11+A.tint*5;for(let z=0;z<3;z+=1){const V=z/3*Math.PI*2;g.add(new Ze(.05,.08,P,5),w+Math.cos(V)*.5,R+P/2,L+Math.sin(V)*.5,12866863)}for(let z=1;z<P;z+=1.4)g.add(new kn(.5,.035,4,3),w,R+z,L,z%2.8<1.4?15327176:12866863,Math.PI/2);M[A.district].add(new ei(.28,10,8),w,R+P+.2,L,16777215)}else{const P=new tr(13,3.3),z=P.attributes.uv,V=Math.floor(A.tint*4);for(let D=0;D<z.count;D+=1)z.setY(D,(z.getY(D)+V)/4);_[A.district].add(P,w,R+4.2,L+.12,16777215),_[A.district].add(P,w,R+4.2,L-.12,16777215,0,Math.PI),g.add(new qe(13.4,3.7,.18),w,R+4.2,L,3621962);for(const D of[-5,0,5])g.add(new Ze(.09,.09,3,6),w+D,R+1.4,L,3095098),g.add(new Ze(.06,.06,4.2,6),w+D,R+1.8,L-1.4,3095098,-.75)}}for(const A of t.drafts){g.add(new Ze(2.1,2.4,.8,24,1,!0),A.x,A.y+.4,A.z,A.gas?13072964:8361873),g.add(new kn(2.1,.16,8,28),A.x,A.y+.8,A.z,A.gas?14721128:12044480,Math.PI/2);for(let w=0;w<6;w+=1)g.add(new qe(4,.08,.12),A.x,A.y+.72,A.z,2765876,0,w/6*Math.PI)}for(let A=0;A<t.roofs.length;A+=1){const w=t.roofs[A],R=t.roofs[A+1];if(!R||w.row!==R.row||R.col!==w.col+1||i()<.55||w.use==="beacon"||R.use==="beacon")continue;const L=new H(w.x+w.w/2,w.top-.4,w.z),P=new H(R.x-R.w/2,R.top-.4,R.z),z=new H().addVectors(L,P).multiplyScalar(.5);z.y-=4,h.add(new Qp(new Jp(L,z,P),14,.05,4),0,0,0,1844777)}e.add(g.build(f)),e.add(h.build(new mt({map:l.map,bumpMap:l.bump,bumpScale:.7,roughness:.85,vertexColors:!0})));const d=Gb(n);for(let A=0;A<4;A+=1){const w=new mt({map:c.map,color:14206112,emissive:qb,emissiveMap:c.map,emissiveIntensity:.03,roughness:.35,metalness:.1,vertexColors:!0});a[A].push({material:w,full:2.6,dim:.03}),e.add(M[A].build(w,!1));const R=new mt({map:d,emissiveMap:d,emissive:16777215,emissiveIntensity:.02,roughness:.6,vertexColors:!0});a[A].push({material:R,full:.95,dim:.02}),e.add(_[A].build(R,!1))}const m=kb(n),y=[0,1,2,3].map(()=>new bn);for(let A=-Oi;A<=Oi;A+=1)for(let w=-Oi;w<=Oi;w+=1)y[im(w*Un,A*Un)].add(new tr(Un,Un).rotateX(-Math.PI/2),w*Un,0,A*Un,16777215);y.forEach((A,w)=>{const R=new mt({map:m.map,emissiveMap:m.glow,emissive:16777215,emissiveIntensity:0,roughness:.55,metalness:.1,vertexColors:!0});a[w].push({material:R,full:1.7,dim:0}),e.add(A.build(R,!1))});const x=Un*(Oi+.5),T=Hb(n);T.repeat.set(70,70);const E=new dt(new tr(1700,1700).rotateX(-Math.PI/2),new mt({color:930360,bumpMap:T,bumpScale:5,roughness:.24,metalness:.45}));E.position.y=-3,e.add(E);const v=new dt(new qe(x*2+12,6,x*2+12),new mt({map:l.map,bumpMap:l.bump,color:8358534,roughness:.9}));v.position.y=-3.1,e.add(v);const S=new bn;for(let A=0;A<90;A+=1){const w=A/90*Math.PI*2+i()*.05,R=400+i()*90,L=24+i()*80*(.6+.4*Math.sin(w*3));S.add(new qe(18+i()*26,L,18+i()*20),Math.cos(w)*R,L/2-3,Math.sin(w)*R,5139052,0,-w)}for(let A=0;A<5;A+=1){const w=-130+A*62,R=-x-26;for(const L of[-6,6])for(const P of[-6,6])S.add(new qe(1.3,58,1.3),w+L,26,R+P,12607546);S.add(new qe(5,5,62),w,57,R-8,12607546),S.add(new qe(7,5,8),w,52,R+2,3491658),S.add(new qe(.4,26,.4),w,42,R-30,2107691)}e.add(S.build(new mt({map:l.map,bumpMap:l.bump,roughness:.9,vertexColors:!0}),!1));let I=0;return{power:r,setPower(A,w){s[A]=w?1:0,w&&(I=1.2)},reset(){s.fill(0),r.fill(0),I=0},update(A,w,R,L){I=Math.max(0,I-A);for(let P=0;P<4;P+=1){r[P]+=(s[P]-r[P])*Math.min(1,A*1.6);const z=!n.reducedMotion&&I>0&&r[P]>.02&&r[P]<.9?Math.sin(w*47)+Math.sin(w*31)>-.5?1:.35:1;for(const V of a[P])V.material.emissiveIntensity=V.dim+(V.full-V.dim)*r[P]*z}T.offset.set(w*.012,w*.007);for(const P of t.drafts){if(!P.gas&&r[P.district]<.5||Math.hypot(P.x-R.x,P.z-R.z)>110||Math.random()>A*13)continue;const z=Math.random()*Math.PI*2,V=Math.random()*1.9;L.emit({x:P.x+Math.cos(z)*V,y:P.y+1,z:P.z+Math.sin(z)*V,vx:Math.cos(z)*.5,vy:9+Math.random()*5,vz:Math.sin(z)*.5,life:2.2,size:.8,r:.16,g:.2,b:.18,drag:.15})}}}}const ql=Math.PI/2;function Kb(n){const e=oy(n),t=Zo(n),i=(W,te=.82)=>new mt({color:W,map:e.map,bumpMap:e.bump,bumpScale:.6,roughness:te}),r=i(15229756),s=i(2068363),a=i(12088658,.7),o=i(3813164,.6),l=new mt({color:15984328,map:t.map,roughness:.36,metalness:.15}),c=new mt({color:14260814,map:t.map,bumpMap:t.bump,bumpScale:.3,roughness:.34,metalness:.8}),u=new mt({color:16773836,map:t.map,emissive:16769700,emissiveIntensity:2,roughness:.2}),p=new mt({map:Bb(n),bumpMap:e.bump,bumpScale:.4,roughness:.7,side:Zn,emissive:15229756,emissiveIntensity:.03}),h=new Ft;h.name="juno";const f=new Ft;f.position.y=.9,h.add(f);const g=(W,te,ae,K=0,re=0,oe=0)=>{const de=new dt(W,te);return de.position.set(K,re,oe),de.castShadow=!0,de.receiveShadow=!0,ae.add(de),de};g(new Cr(.19,.3,6,14),r,f,0,.26,0).scale.set(1.12,1,.82),g(new Ze(.215,.2,.13,16),o,f,0,.02,0).scale.z=.85;for(const W of[-1,1])g(new qe(.05,.46,.05),c,f,W*.12,.3,.135).rotation.x=-.05,g(new qe(.09,.12,.07),c,f,W*.22,0,.04);const M=new Ft;M.position.y=.66,f.add(M),g(new ei(.135,18,14),a,M,0,.06,.01),g(new ei(.175,20,10,0,Math.PI*2,0,ql*1.05),l,M,0,.09,-.01),g(new Ze(.2,.21,.025,20),l,M,0,.09,.02),g(new kn(.055,.018,8,14),c,M,-.055,.055,.135),g(new kn(.055,.018,8,14),c,M,.055,.055,.135),g(new Ze(.05,.06,.07,14),u,M,0,.19,.16).rotation.x=ql,g(new kn(.125,.05,8,16),s,f,0,.55,0).rotation.x=ql;const _=[-.05,.06].map((W,te)=>{const ae=new Ft;return ae.position.set(W,.55,-.12),f.add(ae),g(new qe(.1,.62-te*.12,.018),s,ae,0,-.29+te*.05,0),ae}),d=(W,te,ae,K,re,oe,de,fe)=>{const Te=new Ft;Te.position.set(W,te,0),f.add(Te),g(new Cr(re,ae-re,4,10),oe,Te,0,-ae/2,0);const Be=new Ft;return Be.position.y=-ae,Te.add(Be),g(new Cr(re*.86,K-re,4,10),oe,Be,0,-K/2,0),g(fe?new qe(.13,.11,.27):new ei(.062,10,8),de,Be,0,-K,fe?.055:0),fe&&g(new Ze(.09,.085,.16,12),de,Be,0,-K+.13,0),{root:Te,joint:Be}},m=d(-.26,.46,.27,.27,.06,r,o,!1),y=d(.26,.46,.27,.27,.06,r,o,!1),x=d(-.11,0,.42,.42,.085,r,o,!0),T=d(.11,0,.42,.42,.085,r,o,!0);g(new Ze(.075,.075,.09,14),c,y.joint,.05,-.17,0).rotation.z=ql;const E=new wt;E.position.set(0,-.3,.05),y.joint.add(E);const v=new Ft;v.position.set(0,.32,-.24),f.add(v),g(new Cr(.085,.72,5,12),p,v).rotation.z=.5,g(new qe(.24,.3,.1),c,v,0,-.02,.05);const S=new Ft;S.position.y=2.15,h.add(S);const I=[0,.05,1.45],A=[],w=[],R=(W,te,ae)=>{const K=te*W*3.3,re=I[2]-W*2.2,oe=-.75-W*.35+Math.sin(W*Math.PI*4)*.08;return[K,.05+W*.42+Math.sin(ae*Math.PI)*.2*(1-W*.6),re+(oe-re)*ae]};for(const W of[-1,1])for(let te=0;te<8;te+=1)for(let ae=0;ae<4;ae+=1){const K=[[te,ae],[te+1,ae],[te+1,ae+1],[te,ae],[te+1,ae+1],[te,ae+1]];for(const[re,oe]of K)A.push(...R(re/8,W,oe/4)),w.push(re/8*1,oe/4)}const L=new bt;L.setAttribute("position",new Je(A,3)),L.setAttribute("uv",new Je(w,2)),L.computeVertexNormals(),g(L,p,S);const P=(W,te,ae)=>{const K=g(new Ze(ae,ae,W.distanceTo(te),7),c,S);K.position.copy(W).add(te).multiplyScalar(.5),K.quaternion.setFromUnitVectors(new H(0,1,0),te.clone().sub(W).normalize())},z=[-1,1].map(W=>{const te=new H(...R(1,W,0));P(new H(...I),te,.03),P(new H(0,0,.35),new H(W*.42,-.95,.42),.022);const ae=new wt;return ae.position.copy(te),S.add(ae),ae});P(new H(...I),new H(0,.05,-.85),.03),P(new H(-.42,-.95,.42),new H(.42,-.95,.42),.024);let V=0,D=0,O=0,F=0;const B=(W,te,ae,K)=>{W.rotation.x+=(te-W.rotation.x)*K,W.rotation.z+=(ae-W.rotation.z)*K};return{group:h,wrist:E,tips:z,lamp(W){u.emissiveIntensity=.15+W*1.3},update(W,te){const{stance:ae,time:K,pace:re}=te,oe=Math.min(1,W*14),de=ae==="glide";V+=((de?1:0)-V)*Math.min(1,W*(de?11:16)),S.visible=V>.03;const fe=V+Math.sin(V*Math.PI)*.14;S.scale.set(.06+fe*.94,.4+fe*.6,.3+fe*.7),S.rotation.set(-te.pitch*.9,0,0),S.position.y=1.2+V*.75+(de?Math.sin(K*9)*.012:0),v.visible=V<.4,D+=((de?1.18-te.pitch*.8:ae==="zip"?.35:ae==="air"?.12:re*.22)-D)*oe,F=te.rolling>0?F+W*21:0,f.rotation.x=D+F,f.position.y=.9-(te.rolling>0?.35:0)+(ae==="ground"?Math.abs(Math.sin(O))*.05*re:0),h.rotation.z=te.bank,M.rotation.x=de?-.85:-D*.6,O+=W*(4+re*9);const Te=Math.sin(O);if(ae==="crank"){const Be=K*9;B(m.root,-1.25+Math.sin(Be)*.45,.25,oe),B(y.root,-1.25+Math.sin(Be)*.45,-.25,oe),B(m.joint,-.5+Math.cos(Be)*.35,0,oe),B(y.joint,-.5+Math.cos(Be)*.35,0,oe),B(x.root,-.3,0,oe),B(T.root,.25,0,oe),B(x.joint,.3,0,oe),B(T.joint,.1,0,oe),f.rotation.x=.28+Math.sin(Be)*.1}else if(de){B(m.root,-2.3,.18,oe),B(y.root,-2.3,-.18,oe),B(m.joint,-.35,0,oe),B(y.joint,-.35,0,oe);const Be=Math.sin(K*3)*.05;B(x.root,.12+Be,.04,oe),B(T.root,.12-Be,-.04,oe),B(x.joint,.22,0,oe),B(T.joint,.3,0,oe)}else if(ae==="zip")B(y.root,-2.75,-.1,oe),B(y.joint,0,0,oe),B(m.root,.5,.5,oe),B(m.joint,-.8,0,oe),B(x.root,-.7,0,oe),B(x.joint,1.3,0,oe),B(T.root,.3,0,oe),B(T.joint,.5,0,oe);else if(ae==="air"||te.rolling>0)B(m.root,-.5,.9,oe),B(y.root,-.5,-.9,oe),B(m.joint,-.7,0,oe),B(y.joint,-.7,0,oe),B(x.root,-.9,0,oe),B(x.joint,1.2,0,oe),B(T.root,-.1,0,oe),B(T.joint,.8,0,oe);else{const Be=Math.sin(K*1.8)*.03;B(m.root,Te*.95*re+Be,.13,oe),B(y.root,-Te*.95*re+Be,-.13,oe),B(m.joint,-.2-re*.9,0,oe),B(y.joint,-.2-re*.9,0,oe),B(x.root,-Te*.95*re,0,oe),B(T.root,Te*.95*re,0,oe),B(x.joint,Math.max(0,Math.cos(O))*1.35*re,0,oe),B(T.joint,Math.max(0,-Math.cos(O))*1.35*re,0,oe)}_.forEach((Be,Ce)=>{const Ge=de||ae==="zip"?.25:ae==="air"?1.4:.35+re*1.1;Be.rotation.x=Ge+Math.sin(K*(de?15:6)+Ce*1.7)*.16,Be.rotation.z=Math.sin(K*5+Ce)*.12}),h.visible=te.hurt<=0||n.reducedMotion||Math.floor(K*14)%2===0}}}function kg(n,e,t){const i=n.attributes.position,r=new Float32Array(i.count*3);for(let s=0;s<i.count;s+=1)r.fill(Math.pow(Math.max(0,1-i.getY(s)/e),t),s*3,s*3+3);n.setAttribute("color",new en(r,3))}const Hg=(n,e)=>Math.min(1,Math.max(0,(Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)-14)/40));function Zb(n,e,t){const i=Zo(n),r=new mt({map:i.map,bumpMap:i.bump,bumpScale:.4,roughness:.45,metalness:.5,vertexColors:!0}),s=new mt({color:15766362,map:i.map,bumpMap:i.bump,bumpScale:.8,roughness:.28,metalness:.9}),a=(D,O,F,B)=>{const W=new Gi({color:D,transparent:!0,opacity:B,blending:ir,depthWrite:!1,side:Zn,vertexColors:!0,fog:!1}),te=new Ze(O,O*.7,F,16,6,!0).translate(0,F/2,0);kg(te,F,2);const ae=new dt(te,W);return ae.renderOrder=3,{mesh:ae,material:W}},o=[],l=t.generators.map((D,O)=>{const F=new Ft;F.name=`generator-${O}`,F.position.set(D.x,D.y,D.z);const B=new bn;B.add(new qe(5.4,.5,3.4),0,.25,0,4019543),B.add(new Ze(1.15,1.15,2.6,28),-.5,1.6,0,3116936,0,0,Math.PI/2);for(const fe of[-1.6,-.9,-.2,.5])B.add(new kn(1.17,.07,6,30),fe,1.6,0,15327172,0,Math.PI/2);B.add(new qe(1.1,1.7,1.8),2,1.3,0,12867375),B.add(new qe(.9,.4,.6),-.5,2.8,0,12867375),B.add(new Ze(.14,.18,2.6,10),2.2,3.2,-.5,4872794),B.add(new Ze(.22,.14,.4,10),2.2,4.6,-.5,13208149);for(const fe of[-1.2,1.2])B.add(new qe(2.2,.5,.3),-.5,.65,fe,2636091);F.add(B.build(r));const W=new bn;W.add(new kn(1.25,.15,10,34),0,0,0,15327172);for(let fe=0;fe<3;fe+=1)W.add(new qe(2.4,.16,.12),0,0,0,13208149,0,0,fe/3*Math.PI);W.add(new Ze(.09,.09,.6,10),.95,0,.32,12867375,Math.PI/2);const te=W.build(r),ae=new Ft;ae.position.set(-2.15,1.6,0),ae.rotation.y=-Math.PI/2,ae.add(te),F.add(ae);const K=[.52,-.52].map(fe=>{const Te=new dt(new kn(.3,.13,8,20),s);return Te.position.set(2,2.25,fe),Te.rotation.x=Math.PI/2,Te.castShadow=!0,F.add(Te),Te}),re=new mt({color:4464664,map:i.map,emissive:16734768,emissiveIntensity:2,roughness:.3});for(const[fe,Te,Be,Ce]of[[2,1.6,.93,.32],[2,1.6,-.93,.32],[-.5,3.12,0,.2]]){const Ge=new dt(new ei(Ce,16,10),re);Ge.position.set(fe,Te,Be),Be!==0&&(Ge.scale.z=.3),F.add(Ge)}const oe=new Pd(16738874,30,34,1.5);oe.position.set(0,5,0),F.add(oe);const de=a(16742984,.7,60,.3);return de.mesh.position.y=3,F.add(de.mesh),e.add(F),o.push({at:{x:D.x,y:D.y,z:D.z},district:D.district,running:!1,fitted:0,charge:0}),{wheel:te,fitted:K,dial:re,light:oe,column:de,spin:0}}),c=t.coils.map(D=>({at:{x:D.x,y:D.y,z:D.z},taken:!1,district:D.district})),u=new bn;for(let D=0;D<4;D+=1)u.add(new kn(.4,.12,8,24),0,(D-1.5)*.17,0,16777215,Math.PI/2);const p=u.build(s).geometry,h=new bn;h.add(new qe(1.3,.7,1.3),0,.35,0,8350282),h.add(new qe(1.4,.12,1.4),0,.72,0,4934206);const f=h.build(r).geometry,g=c.map((D,O)=>{const F=new dt(f,r);F.position.set(D.at.x,D.at.y,D.at.z),F.castShadow=!0,F.receiveShadow=!0;const B=new dt(p,s);B.name=`coil-${O}`,B.castShadow=!0;const W=a(16756848,.45,34,.34);return W.mesh.position.set(D.at.x,D.at.y+.8,D.at.z),e.add(F,B,W.mesh),{mesh:B,column:W}}),M=t.cells.map(D=>({at:{x:D.x,y:D.y,z:D.z},taken:!1})),_=new mt({map:i.map,color:15984328,emissive:16761946,emissiveIntensity:.9,roughness:.4,metalness:.3,vertexColors:!0}),d=new bn;d.add(new Ze(.22,.22,.55,14),0,0,0,16765562),d.add(new Ze(.24,.24,.1,14),0,.3,0,4864556),d.add(new Ze(.24,.24,.1,14),0,-.3,0,4864556),d.add(new Ze(.08,.08,.12,10),0,.4,0,14721120);const m=d.build(_).geometry,y=new Ux({map:ly(n),color:16758872,transparent:!0,opacity:.5,blending:ir,depthWrite:!1}),x=M.map(()=>{const D=new dt(m,_);D.castShadow=!0;const O=new q1(y);return O.scale.setScalar(2),D.add(O),e.add(D),D}),T=new Ft;T.name="beacon",T.position.set(t.beacon.x,t.beacon.y,t.beacon.z);const E=new bn;E.add(new Ze(3.6,4,.8,8),0,3.6,0,13208149);for(let D=0;D<8;D+=1){const O=D/8*Math.PI*2+Math.PI/8;E.add(new Ze(.13,.13,6.4,8),Math.cos(O)*3.3,7,Math.sin(O)*3.3,3495770)}for(const[D,O]of[[-2.4,-2.4],[2.4,-2.4],[-2.4,2.4],[2.4,2.4]])E.add(new Ze(.2,.26,3.6,8),D,1.7,O,3495770);E.add(new va(4.3,3.4,8),0,11.8,0,3116936),E.add(new ei(.5,14,10),0,13.8,0,14721120),E.add(new Ze(.07,.07,5,6),0,16,0,12867375),T.add(E.build(r));const v=new mt({color:16773071,map:i.map,emissive:16762992,emissiveIntensity:.05,roughness:.12,metalness:.2}),S=Array.from({length:15},(D,O)=>{const F=O/14*2-1;return new Se(1.5*Math.sqrt(1-F*F*.75)+O%2*.16,F*2.1)}),I=new dt(new bu(S,28),v);I.position.y=7,I.castShadow=!0,T.add(I);const A=new Ft;A.position.y=7;const w=new Gi({color:16765066,transparent:!0,opacity:0,blending:ir,depthWrite:!1,side:Zn,vertexColors:!0,fog:!1}),R=new Ze(16,1.4,230,28,8,!0).translate(0,115,0);kg(R,231,1.3);for(const D of[-1,1]){const O=new dt(R,w);O.rotation.z=D*(Math.PI/2+.04),O.renderOrder=6,A.add(O)}T.add(A);const L=a(16765066,2.2,90,0);L.mesh.position.y=13,T.add(L.mesh);const P=new Pd(16761978,0,120,1.2);P.position.y=7,T.add(P),e.add(T);let z=0;const V={generators:o,coils:c,cells:M,beaconLit:!1,reset(){for(const D of o)D.running=!1,D.fitted=0,D.charge=0;for(const D of c)D.taken=!1;for(const D of M)D.taken=!1;V.beaconLit=!1,z=0},update(D,O,F,B,W){o.forEach((ae,K)=>{const re=l[K];re.spin+=((ae.running?9:ae.charge*7)-re.spin)*Math.min(1,D*2.5),re.wheel.rotation.z+=re.spin*D,re.fitted.forEach((fe,Te)=>{fe.visible=ae.fitted>Te});const oe=.55+.45*Math.sin(O*3+K);ae.running?(re.dial.emissive.setRGB(.25,1,.82),re.dial.emissiveIntensity=2.4,re.light.color.setRGB(1,.76,.46),re.light.intensity=190):(re.dial.emissive.setRGB(1,.35+ae.charge*.4,.18),re.dial.emissiveIntensity=.6+oe*1.8+ae.charge*2,re.light.color.setRGB(1,.42+ae.charge*.3,.2),re.light.intensity=26+oe*26+ae.charge*90),re.column.mesh.visible=!ae.running,re.column.material.opacity=(.2+oe*.12)*Hg(ae.at,F);const de=ae.running?5:ae.charge*22;Math.random()<D*de&&Math.hypot(ae.at.x-F.x,ae.at.z-F.z)<90&&W.emit({x:ae.at.x-.5+(Math.random()-.5)*2.4,y:ae.at.y+2.7,z:ae.at.z+(Math.random()-.5),vx:(Math.random()-.5)*4,vy:2+Math.random()*4,vz:(Math.random()-.5)*4,life:.7,size:.14,r:2.4,g:1.4,b:.5,lift:-9})}),c.forEach((ae,K)=>{const re=g[K];re.mesh.visible=!ae.taken,re.column.mesh.visible=!ae.taken,re.column.material.opacity=.34*Hg(ae.at,F),re.mesh.position.set(ae.at.x,ae.at.y+1.5+Math.sin(O*2+K)*.12,ae.at.z),re.mesh.rotation.set(.35,O*1.3+K,0)}),M.forEach((ae,K)=>{const re=x[K];re.visible=!ae.taken&&Math.hypot(ae.at.x-F.x,ae.at.z-F.z)<190,re.position.set(ae.at.x,ae.at.y+.95+Math.sin(O*2.4+K)*.12,ae.at.z),re.rotation.y=O+K}),z+=((V.beaconLit?1:0)-z)*Math.min(1,D*1.4);const te=B&&!V.beaconLit?.5+.5*Math.sin(O*3):0;v.emissiveIntensity=.05+te*1.6+z*5,w.opacity=z*.3,A.visible=z>.01,A.rotation.y=O*(n.reducedMotion?.15:.45),L.mesh.visible=B&&!V.beaconLit,L.material.opacity=.16+te*.16,P.intensity=te*60+z*900,I.rotation.y=O*.3}};return V}const Gg=17,Vg=.46,Jb=4.2,$l=new Oe(16768922),Qb=new Oe(16734774);class jb{constructor(e,t,i,r){this.ground=r,this.flock=[],this.spots=[],this.notice=0,this.chasing=0;const s=oy(e),a=Zo(e),o=new mt({map:s.map,bumpMap:s.bump,bumpScale:.5,roughness:.78,vertexColors:!0}),l=new mt({map:s.map,color:2898502,roughness:.8}),c=new mt({map:a.map,bumpMap:a.bump,color:12159578,roughness:.4,metalness:.7}),u=new bn;u.add(new Ze(.2,.36,.95,14),0,1.02,0,2503487),u.add(new Ze(.22,.2,.3,14),0,1.6,0,2503487),u.add(new qe(.26,.5,.06),0,1.42,.185,15854556,-.06),u.add(new ei(.16,14,10),0,1.86,0,9264969),u.add(new va(.1,.36,10),0,1.83,.26,12946005,Math.PI/2+.25),u.add(new Ze(.2,.21,.1,16),0,1.99,-.01,4612202),u.add(new qe(.28,.03,.2),0,1.96,.18,4612202),u.add(new qe(.12,.52,.12),-.3,1.42,.02,2503487,.1,0,-.16);for(const x of[-1,1])u.add(new qe(.17,.62,.05),x*.12,.72,-.31,1779248,.3,0,x*.08);u.add(new ei(.24,12,8),-.12,1.4,-.3,11041358),u.add(new kn(.15,.04,6,14),-.12,1.66,-.32,14715466,1.2);const p=u.build(o).geometry,h=new Cr(.085,.46,4,8),f=new Cr(.07,.42,4,8),g=new Ze(.075,.045,.32,12).rotateX(Math.PI/2),M=new Au(.068,14),_=2.1,d=new va(_,11,28,10,!0).rotateX(-Math.PI/2).translate(0,0,5.5),m=d.attributes.position,y=new Float32Array(m.count*3);for(let x=0;x<m.count;x+=1){const T=Math.pow(Math.max(0,1-m.getZ(x)/11),1.6);y.fill(T,x*3,x*3+3)}d.setAttribute("color",new en(y,3));for(const{roof:x,count:T}of i.guarded)for(let E=0;E<T;E+=1){const v=new Ft;v.name="magpie";const S=(O,F,B,W=0,te=0,ae=0)=>{const K=new dt(O,F);return K.position.set(W,te,ae),K.castShadow=!0,B.add(K),K};S(p,o,v);const I=[-1,1].map(O=>{const F=new Ft;return F.position.set(O*.12,.68,0),v.add(F),S(h,l,F,0,-.34,0),F}),A=new Ft;A.position.set(.3,1.62,0),v.add(A),S(f,l,A,0,-.06,.26).rotation.x=Math.PI/2,S(g,c,A,0,-.06,.62);const w=new mt({color:16777215,map:a.map,emissive:$l.clone(),emissiveIntensity:3});S(M,w,A,0,-.06,.785).castShadow=!1;const R=new Gi({color:$l.clone(),transparent:!0,opacity:.12,blending:ir,depthWrite:!1,side:Zn,vertexColors:!0,fog:!1}),L=S(d,R,A,0,-.06,.78);L.castShadow=!1,L.rotation.x=.02,L.renderOrder=3,t.add(v);const P=x.w/2-3.4,z=x.d/2-3.4,V=[[-P,-z],[P,-z],[P,z],[-P,z]],D=(E%2===0?V:V.slice().reverse()).map(([O,F])=>[x.x+O,x.z+F]);this.flock.push({group:v,legs:I,arm:A,beam:R,bulb:w,roof:x,route:D,leg:0,at:new H,facing:0,state:"patrol",timer:0,seen:0,stride:0,moving:0,sway:E*2.1})}for(let x=0;x<2;x+=1){const T=new $x($l.getHex(),0,26,Vg,.5,1.4);t.add(T,T.target),this.spots.push(T)}this.reset()}reset(){const e=new Map;for(const t of this.flock){const i=e.get(t.roof)??0;e.set(t.roof,i+1);const r=i*2%4,[s,a]=t.route[r];t.leg=(r+1)%4,t.at.set(s,t.roof.top,a);const[o,l]=t.route[t.leg];t.facing=Math.atan2(o-s,l-a),t.state="patrol",t.timer=0,t.seen=0,t.moving=0}this.notice=0,this.chasing=0}dazzle(e,t,i,r){let s=0;for(const a of this.flock){const o=a.at.x-e.x,l=a.at.z-e.z,c=Math.hypot(o,l);c>r||Math.abs(a.at.y-e.y)>6||a.state==="dazed"||c>3.2&&(o*t+l*i)/c<.45||(a.state="dazed",a.timer=5,a.seen=0,s+=1)}return s}stomp(e){for(const t of this.flock){if(t.state==="dazed"&&t.timer>5)continue;const i=e.y-t.at.y;if(i>.2&&i<2.4&&Math.hypot(e.x-t.at.x,e.z-t.at.z)<1.25)return t.state="dazed",t.timer=11,t.seen=0,!0}return!1}near(e,t){return this.flock.some(i=>i.state!=="dazed"&&Math.abs(i.at.y-e.y)<6&&Math.hypot(i.at.x-e.x,i.at.z-e.z)<t)}update(e,t,i,r,s,a,o,l){this.notice=0,this.chasing=0;let c=null,u=null,p=1/0,h=1/0;for(const f of this.flock){const g=i.x-f.at.x,M=i.z-f.at.z,_=Math.hypot(g,M)||.001,d=i.y-f.at.y,m=Math.hypot(_,d);if(f.group.visible=m<170,!f.group.visible)continue;m<p?(u=c,h=p,c=f,p=m):m<h&&(u=f,h=m);const y=Math.abs(d)<3.5&&i.x>f.roof.solid.x0-1&&i.x<f.roof.solid.x1+1&&i.z>f.roof.solid.z0-1&&i.z<f.roof.solid.z1+1,x=Math.atan2(g,M);let T=x-f.facing;T=Math.atan2(Math.sin(T),Math.cos(T));let E=!1;a&&m<Gg&&Math.abs(d)<7&&(E=Math.abs(T)<Vg&&m<Gg||_<2.6||r>.4&&y,E&&this.ground.sight({x:f.at.x,y:f.at.y+1.7,z:f.at.z},{x:i.x,y:i.y+1.2,z:i.z})<.98&&(E=!1));let v=0,S=0,I=0,A=f.facing;if(f.timer-=e,f.state==="patrol"||f.state==="home"){f.seen=E?Math.min(1,f.seen+e*(m<6?3.4:1.7)*s):Math.max(0,f.seen-e*.6);const[V,D]=f.route[f.leg],O=Math.hypot(V-f.at.x,D-f.at.z);O<.4&&(f.leg=(f.leg+1)%4,f.timer=1.1,f.state="patrol"),A=Math.atan2(V-f.at.x,D-f.at.z),(f.timer<=0||f.state==="home")&&(I=2.1,v=(V-f.at.x)/Math.max(O,.01),S=(D-f.at.z)/Math.max(O,.01)),f.seen>.35&&(A=x,I*=.3),f.seen>=1&&(f.state="notice",f.timer=.45,l.noticed())}else if(f.state==="notice")A=x,f.timer<=0&&(f.state="chase",f.timer=6);else if(f.state==="chase")A=x,this.chasing+=1,E&&y&&(f.timer=4),f.timer<=0||!a?(f.state="home",f.seen=0):y&&_<2.1&&Math.abs(d)<1.8?(f.state="windup",f.timer=.42/s,l.swing()):_>1.4&&(I=6.3*s,v=g/_,S=M/_);else if(f.state==="windup")this.chasing+=1,A=x,f.timer<=0&&(a&&_<2.7&&Math.abs(d)<1.5&&l.prod(f.at),f.state="rest",f.timer=.9);else if(f.state==="rest")this.chasing+=1,f.timer<=0&&(f.state="chase",f.timer=4);else{if(Math.random()<e*9){const V=t*5+f.sway;o.emit({x:f.at.x+Math.cos(V)*.45,y:f.at.y+1.7,z:f.at.z+Math.sin(V)*.45,vx:0,vy:.4,vz:0,life:.6,size:.16,r:1.8,g:1.5,b:.7})}f.timer<=0&&(f.state="home",f.seen=0)}this.notice=Math.max(this.notice,f.state==="patrol"||f.state==="home"?f.seen:f.state==="dazed"?0:1);let w=A-f.facing;w=Math.atan2(Math.sin(w),Math.cos(w)),f.state!=="dazed"&&(f.facing+=w*Math.min(1,e*(f.state==="patrol"?2.6:8))),f.moving+=(I-f.moving)*Math.min(1,e*8),f.at.x+=v*f.moving*e,f.at.z+=S*f.moving*e,this.ground.push(f.at,.45,f.at.y);const R=f.roof.solid;f.at.x=Math.max(R.x0+.9,Math.min(R.x1-.9,f.at.x)),f.at.z=Math.max(R.z0+.9,Math.min(R.z1-.9,f.at.z)),f.stride+=e*f.moving*Jb*.5;const L=f.state==="dazed"&&f.timer<11?Math.min(1,f.timer*2):0;f.group.position.set(f.at.x,f.at.y+Math.abs(Math.sin(f.stride))*.05*Math.min(1,f.moving),f.at.z),f.group.rotation.set(L*-.35,f.facing,L*Math.sin(t*3+f.sway)*.14,"YXZ"),f.legs[0].rotation.x=Math.sin(f.stride)*.6*Math.min(1,f.moving/2),f.legs[1].rotation.x=-f.legs[0].rotation.x;const P=f.state==="windup"?-1.3:f.state==="rest"&&f.timer>.6?.5:0;f.arm.rotation.x+=((f.state==="dazed"?1.1:P)-f.arm.rotation.x)*Math.min(1,e*14),f.arm.rotation.y=f.state==="patrol"?Math.sin(t*.9+f.sway)*.28:0;const z=f.state==="patrol"||f.state==="home"?f.seen:1;f.beam.color.copy($l).lerp(Qb,z),f.bulb.emissive.copy(f.beam.color),f.beam.opacity=f.state==="dazed"?0:.12+z*.08,f.bulb.emissiveIntensity=f.state==="dazed"?.1:3}[c,u].forEach((f,g)=>{const M=this.spots[g],_=g===0?p:h;if(!f||f.state==="dazed"||_>80){M.intensity=0;return}const d=f.facing+f.arm.rotation.y;M.color.copy(f.beam.color),M.intensity=130,M.position.set(f.at.x+Math.sin(d)*.9+Math.cos(d)*.3,f.at.y+1.55,f.at.z+Math.cos(d)*.9-Math.sin(d)*.3),M.target.position.set(M.position.x+Math.sin(d)*9,f.at.y+.2,M.position.z+Math.cos(d)*9)})}}const ru=8.6,cy=52,wc=2,eR=.45,tR=27,nR=11.2,iR=3.4,Hf=33;class rR{constructor(e,t){this.ground=e,this.tell=t,this.at=new H,this.velocity=new H,this.mode="ground",this.heading=0,this.pitch=-.12,this.bank=0,this.airspeed=0,this.rolling=0,this.charges=wc,this.recharge=0,this.impact=0,this.aim=null,this.line=null,this.lift=0,this.hooked=null,this.zipFor=0,this.cool=0,this.coyote=0,this.wish=0,this.stepIn=0,this.aimIn=0,this.openFor=0}reset(e,t,i,r){this.at.set(e,t,i),this.velocity.set(0,0,0),this.mode="ground",this.heading=r,this.pitch=-.12,this.bank=0,this.airspeed=0,this.rolling=0,this.charges=wc,this.recharge=0,this.impact=0,this.aim=null,this.line=null,this.hooked=null,this.lift=0,this.zipFor=0,this.cool=0,this.coyote=0,this.wish=0,this.aimIn=0}shove(e,t,i){if(this.mode==="zip"&&(this.line=null,this.hooked=null),this.mode==="glide"){this.airspeed=Math.max(9,this.airspeed*.6),this.velocity.set(e,t,i);return}this.velocity.set(e,t,i),this.mode="air",this.coyote=0}step(e,t,i,r,s,a,o,l){let c=0;const u=-Math.sin(i),p=-Math.cos(i);let h=u*t.move.y+Math.cos(i)*t.move.x,f=p*t.move.y-Math.sin(i)*t.move.x;l&&(h=0,f=0);const g=Math.hypot(h,f);this.cool=Math.max(0,this.cool-e),this.rolling=Math.max(0,this.rolling-e),this.wish=Math.max(0,this.wish-e),this.lift+=(o-this.lift)*Math.min(1,e*4),this.charges<wc&&(this.recharge+=e,this.recharge>=iR&&(this.recharge=0,this.charges+=1,this.tell("ready"))),this.aimIn-=e,this.aimIn<=0&&(this.aimIn=.07,this.aim=this.mode==="zip"?null:this.ground.ledge(this.at,s,a,cy)),t.pressed("primary")&&this.mode!=="zip"&&(this.aim&&this.cool<=0?(this.line=this.aim.point,this.hooked=this.aim.solid,this.mode="zip",this.zipFor=0,this.rolling=0,this.tell("throw")):this.tell("nohook"));const M=this.at.y;if(this.mode==="zip"&&this.line&&this.hooked){this.zipFor+=e;const y=this.line.x-this.at.x,x=this.line.y+.5-this.at.y,T=this.line.z-this.at.z,E=Math.hypot(y,x,T)||1,v=Math.hypot(y,T),S=Math.min(36,12+this.zipFor*70);if(this.velocity.set(y/E*S,x/E*S,T/E*S),v>.4&&(this.heading=Math.atan2(y,T)),t.pressed("jump"))this.line=null,this.hooked=null,this.cool=.35,this.openWing();else if(E<1.5||v<1.1&&x<.6||this.zipFor>2.6){const I=this.hooked,A=E<4;if(this.line=null,this.hooked=null,this.cool=.35,A){const w=Math.min(I.x1-.7,Math.max(I.x0+.7,this.at.x)),R=Math.min(I.z1-.7,Math.max(I.z0+.7,this.at.z)),L=w-this.at.x,P=R-this.at.z;this.at.set(w,I.top+.1,R);const z=Math.hypot(L,P)||1;this.velocity.set(L/z*6,5.5,P/z*6),this.mode="air",this.coyote=.2,this.tell("catch")}else this.velocity.multiplyScalar(.5),this.mode="air"}}else if(this.mode==="glide"){c=-t.move.x*1.75*e;const y=Math.max(-.95,Math.min(.34,-.13-(r-.2)*.95-Math.max(0,t.move.y)*.05+Math.max(0,-t.move.y)*.34));this.pitch+=(y-this.pitch)*Math.min(1,e*5),this.airspeed+=(-Math.sin(this.pitch)*24-this.airspeed*this.airspeed*.0092)*e,this.airspeed<9.5&&(this.pitch=Math.min(this.pitch,-.2)),this.airspeed=Math.max(7,Math.min(Hf,this.airspeed)),t.pressed("dash")&&this.charges>0&&(this.charges-=1,this.airspeed=Math.min(Hf,this.airspeed+12),this.rolling=0,this.pitch=Math.max(this.pitch,.12),this.tell("dash"));let x=Math.atan2(u,p)-this.heading;x=Math.atan2(Math.sin(x),Math.cos(x)),this.heading+=x*Math.min(1,e*7),this.bank+=(Math.max(-.75,Math.min(.75,x*1.4+t.move.x*.5))-this.bank)*Math.min(1,e*7);const T=Math.cos(this.pitch)*this.airspeed,E=Math.min(1,e*7);this.velocity.x+=(Math.sin(this.heading)*T-this.velocity.x)*E,this.velocity.z+=(Math.cos(this.heading)*T-this.velocity.z)*E,this.velocity.y+=(Math.sin(this.pitch)*this.airspeed+this.lift*13-this.velocity.y)*E,this.openFor+=e,t.pressed("jump")&&this.openFor>.4&&(this.mode="air",this.tell("close"))}else{if(t.pressed("jump")&&(this.wish=.13),this.mode==="ground"?this.coyote=.12:this.coyote=Math.max(0,this.coyote-e),t.pressed("dash")&&this.charges>0&&!l){this.charges-=1,this.rolling=.32;const x=g>.2?h/g:Math.sin(this.heading),T=g>.2?f/g:Math.cos(this.heading);this.velocity.x=x*19,this.velocity.z=T*19,this.tell("dash")}if(this.rolling<=0){const x=Math.min(1,e*(this.mode==="ground"?13:3.2));this.velocity.x+=(h*ru-this.velocity.x)*x,this.velocity.z+=(f*ru-this.velocity.z)*x}this.wish>0&&this.coyote>0&&!l?(this.velocity.y=nR,this.mode="air",this.wish=0,this.coyote=0,this.tell("jump")):this.mode==="air"&&t.pressed("jump")&&(this.openWing(),this.wish=0),this.velocity.y=Math.max(-44,this.velocity.y-tR*e);const y=Math.hypot(this.velocity.x,this.velocity.z);if(y>.6&&g>.1){let x=Math.atan2(this.velocity.x,this.velocity.z)-this.heading;x=Math.atan2(Math.sin(x),Math.cos(x)),this.heading+=x*Math.min(1,e*13)}this.bank+=(0-this.bank)*Math.min(1,e*9),this.mode==="ground"&&y>2&&(this.stepIn-=e*y,this.stepIn<=0&&(this.stepIn=2.6,this.tell("step")))}Math.abs(this.at.x)>Yl&&(this.velocity.x-=Math.sign(this.at.x)*(Math.abs(this.at.x)-Yl)*6*e+Math.sign(this.at.x)*20*e),Math.abs(this.at.z)>Yl&&(this.velocity.z-=Math.sign(this.at.z)*(Math.abs(this.at.z)-Yl)*6*e+Math.sign(this.at.z)*20*e),this.at.x+=this.velocity.x*e,this.at.z+=this.velocity.z*e;const _=this.ground.push(this.at,eR,M);if(_&&this.mode!=="zip"){const y=-(this.velocity.x*_.nx+this.velocity.z*_.nz),x=_.solid.top-M;y>.5&&this.mode!=="ground"&&x<2.8?(this.at.x-=_.nx*.9,this.at.z-=_.nz*.9,this.at.y=_.solid.top,this.velocity.set(-_.nx*5,2,-_.nz*5),this.mode="air",this.coyote=.2,this.tell("catch")):(y>0&&(this.velocity.x+=_.nx*y,this.velocity.z+=_.nz*y),this.mode==="glide"&&y>5&&(this.mode="air",this.velocity.x+=_.nx*6,this.velocity.z+=_.nz*6,this.velocity.y=Math.min(this.velocity.y,1),this.tell("bump")))}const d=this.at.y;this.at.y+=this.velocity.y*e;const m=this.ground.floor(this.at.x,this.at.z,d);return this.at.y<=m?(this.at.y=m,this.mode!=="ground"&&this.velocity.y<=0&&(this.impact=-this.velocity.y,this.mode==="glide"&&(this.airspeed=0),this.mode==="zip"&&(this.line=null,this.hooked=null),this.mode="ground",this.tell(this.impact>27?"thud":"land")),this.velocity.y=0):this.mode==="ground"&&this.at.y>m+.35&&(this.mode="air"),c}openWing(){const e=Math.hypot(this.velocity.x,this.velocity.z);this.airspeed=Math.max(13,Math.min(Hf,e+Math.max(0,-this.velocity.y)*.5)),this.pitch=Math.max(-.5,Math.min(.2,Math.atan2(this.velocity.y,Math.max(6,e)))),this.mode="glide",this.openFor=0,this.rolling=0,this.tell("open")}}function Gf(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let Wg=null,Kl=null;function uy(n){if(Kl&&n===Wg)return Kl;const{width:e,height:t,inset:i,free:r}=n,s=e-i.right,a=Gf(n.objective,i.left,i.top),o=Gf(n.pause,s,i.top),l=Gf(n.actions,s,t-i.bottom);let c=s;for(const p of[n.pause,n.counters])p&&p.top+p.bottom<t&&p.left>a.r&&(c=Math.min(c,p.left));const u=n.shape==="upright";return Wg=n,Kl={shape:u?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:a,pause:o,buttons:l,clear:{l:r.left+(u?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:a.r+8,t:i.top+8,r:c-8,b:Math.max(i.top+8,r.top)},tight:!u&&n.shape==="short"&&r.bottom-r.top<150},Kl}function sR(n,e){const t=e.free,i=uy(e);n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.slot.r>i.slot.l&&n.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,t.top-e.inset.top),n.clip()}const aR="#f6ead2",to="rgba(6, 22, 27, 0.72)",Xg="#7ff3e0",su={coil:"#ffb070",generator:"#ff7d50",beacon:"#ffe09a"},oR="600 13px ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",zs=new H;function lR(n){var e;(e=n.getContext("2d"))==null||e.clearRect(0,0,n.width,n.height)}function cR(n,e,t,i,r){if(n.fillStyle=to,n.beginPath(),n.arc(t,i,r+5,0,Math.PI*2),n.fill(),n.strokeStyle=su[e],n.fillStyle=su[e],n.lineWidth=2,n.beginPath(),e==="coil")n.arc(t,i,r*.8,0,Math.PI*2),n.moveTo(t+r*.35,i),n.arc(t,i,r*.35,0,Math.PI*2),n.stroke();else if(e==="generator"){const s=[[.25,-1],[-.6,.2],[-.02,.2],[-.25,1],[.6,-.25],[.02,-.25]];for(const[a,o]of s)n.lineTo(t+a*r,i+o*r);n.closePath(),n.fill()}else{n.arc(t,i,r*.35,0,Math.PI*2),n.fill(),n.beginPath();for(let s=0;s<6;s+=1){const a=s/6*Math.PI*2;n.moveTo(t+Math.cos(a)*r*.55,i+Math.sin(a)*r*.55),n.lineTo(t+Math.cos(a)*r,i+Math.sin(a)*r)}n.stroke()}}function uR(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const a=(E,v,S)=>{const I=i.createRadialGradient(r/2,s/2,Math.min(r,s)*S,r/2,s/2,Math.hypot(r,s)*.55);I.addColorStop(0,`rgba(${E}, 0)`),I.addColorStop(1,`rgba(${E}, ${v.toFixed(3)})`),i.fillStyle=I,i.fillRect(0,0,r,s)};a("3, 14, 18",.42,.4),t.cold>0&&a("120, 214, 220",.3*t.cold,.34);const o=Math.max(0,.5-t.health)*.64+(t.reducedMotion?0:t.hurt*.45);o>.01&&a("214, 58, 30",Math.min(.7,o),.32);const l=uy(e),{clear:c}=l,u=Math.tan(t.camera.fov*Math.PI/360),p=E=>{zs.set(E.x,E.y,E.z).applyMatrix4(t.camera.matrixWorldInverse);const v=Math.max(.1,Math.abs(zs.z));return{x:r/2+zs.x/(v*u*t.camera.aspect)*(r/2),y:s/2-zs.y/(v*u)*(s/2),ahead:zs.z<-.1}};i.save(),sR(i,e),i.font=oR,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";const h=l.shape!=="wide",f=h?8:9,g=(E,v,S)=>{i.lineWidth=3,i.strokeStyle=to,i.strokeText(E,v,S),i.fillStyle=aR,i.fillText(E,v,S)},M=(E,v,S,I,A,w,R)=>{i.lineWidth=I,i.strokeStyle=A,i.beginPath(),i.arc(E,v,S,w,R),i.stroke()};if(t.hook){const E=p(t.hook);if(E.ahead){const v=t.reducedMotion?0:t.time*1.4;M(E.x,E.y,14,5,to,0,Math.PI*2);for(let S=0;S<3;S+=1)M(E.x,E.y,14,2.5,Xg,v+S/3*Math.PI*2,v+S/3*Math.PI*2+1.4);i.fillStyle=Xg,i.beginPath(),i.arc(E.x,E.y,2.5,0,Math.PI*2),i.fill()}}const _=26,d=c.l+_,m=Math.max(d+1,c.r-_),y=c.t+_+14,x=Math.max(y+1,c.b-_-12),T=[];for(const E of t.markers){const v=Math.hypot(E.at.x-t.juno.x,E.at.y-t.juno.y,E.at.z-t.juno.z),S=p(E.at);let{x:I,y:A}=S;const w=S.ahead&&I>d&&I<m&&A>y&&A<x;let R=0;if(w&&v<7)continue;if(!w){const D=(d+m)/2,O=(y+x)/2,F=S.ahead?I-D:(zs.x>=0?1:-1)*r,B=S.ahead?A-O:s*.25;R=Math.atan2(B,F);const W=1/Math.max(Math.abs(Math.cos(R))/((m-d)/2),Math.abs(Math.sin(R))/((x-y)/2));I=D+Math.cos(R)*W,A=O+Math.sin(R)*W}const L=D=>T.some(([O,F])=>Math.abs(O-I)<66&&Math.abs(F-D)<42);let P=A;for(let D=1;D<9&&(L(P)||P<y||P>x);D+=1)P=A+(D%2===0?-1:1)*Math.ceil(D/2)*42;if(L(P)||P<y||P>x)continue;A=P,T.push([I,A]),cR(i,E.kind,I,A,f),w||(i.fillStyle=su[E.kind],i.save(),i.translate(I,A),i.rotate(R),i.beginPath(),i.moveTo(f+13,0),i.lineTo(f+6,-5),i.lineTo(f+6,5),i.closePath(),i.fill(),i.restore());const z=h||!w?`${Math.round(v)} m`:`${E.label}, ${Math.round(v)} m`,V=i.measureText(z).width/2+2;g(z,Math.max(c.l+V,Math.min(c.r-V,I)),A+f+16)}if(t.dial){const E=p(t.dial.at);if(E.ahead){const v=Math.max(c.l+40,Math.min(c.r-40,E.x)),S=Math.max(c.t+40,Math.min(c.b-40,E.y));M(v,S,26,9,to,0,Math.PI*2),M(v,S,26,5,su.beacon,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.dial.progress)),g(`${Math.round(t.dial.progress*100)}%`,v,S)}}if(t.notice>.05){const E=Math.min(150,(c.r-c.l)*.5),v=(c.l+c.r)/2,S=c.t+10,I=t.notice>=1;i.fillStyle=to,i.fillRect(v-E/2-3,S+10,E+6,10),i.fillStyle=I?"#ff6a40":"#ffdf9a",i.fillRect(v-E/2,S+13,E*Math.min(1,t.notice),4),g(I?"Magpies on to you":"In the torchlight",v,S)}i.restore()}const fR=`
attribute float aSize;
attribute vec4 aColor;
uniform float uScale;
varying vec4 vColor;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float haze = exp(-0.00004 * mv.z * mv.z);
  vColor = vec4(aColor.rgb, aColor.a * haze);
  gl_PointSize = min(aSize * uScale / max(0.1, -mv.z), uScale * 0.032);
  gl_Position = projectionMatrix * mv;
}`,hR=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Qs=class Qs{constructor(e){this.count=0,this.geometry=new bt,this.scale={value:600},this.capacity=e,this.data=new Float32Array(e*Qs.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new en(this.positions,3).setUsage(xc)),this.geometry.setAttribute("aColor",new en(this.colors,4).setUsage(xc)),this.geometry.setAttribute("aSize",new en(this.sizes,1).setUsage(xc)),this.material=new Rn({vertexShader:fR,fragmentShader:hR,uniforms:{uScale:this.scale},blending:ir,depthWrite:!1,transparent:!0}),this.points=new ew(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*Qs.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,a,o,l,c,u,p=0){for(let h=0;h<r;h+=1){const f=Math.random()*Math.PI*2,g=Math.random()*2-1,M=Math.sqrt(1-g*g),_=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(f)*M*_,vy:g*_*.6+s*.2,vz:Math.sin(f)*M*_,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:l,g:c,b:u,lift:p,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=Qs.STRIDE;let a=0;for(;a<this.count;){const o=a*s;if(r[o+6]-=e,r[o+6]<=0){this.count-=1;const p=this.count*s;if(p!==o)for(let h=0;h<s;h+=1)r[o+h]=r[p+h];continue}const l=Math.max(0,1-r[o+13]*e);r[o+3]*=l,r[o+4]=r[o+4]*l+r[o+12]*e,r[o+5]*=l,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;const c=r[o+6]/r[o+7],u=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[a*3]=r[o],this.positions[a*3+1]=r[o+1],this.positions[a*3+2]=r[o+2],this.colors[a*4]=r[o+9],this.colors[a*4+1]=r[o+10],this.colors[a*4+2]=r[o+11],this.colors[a*4+3]=u,this.sizes[a]=r[o+8]*(.6+.4*c),a+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.scale.value=t/(2*Math.tan(i*Math.PI/360))}};Qs.STRIDE=14;let Ud=Qs;const Vf=new Oe(1192763),Zl=new H(-.55,.62,-.56).normalize(),dR=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,pR=`
uniform float uTime;
uniform float uFlash;
uniform float uWarm;
uniform vec3 uHaze;
uniform vec3 uMoon;
varying vec3 vDir;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float cloud(vec2 p) { return noise(p) * 0.5 + noise(p * 2.1 + 7.0) * 0.27 + noise(p * 4.3 + 3.0) * 0.15 + noise(p * 9.1) * 0.08; }
void main() {
  vec3 d = normalize(vDir);
  float up = max(0.0, d.y);
  vec3 col = mix(uHaze, vec3(0.008, 0.028, 0.052), smoothstep(0.0, 0.55, up));
  vec2 cell = floor(d.xz / (0.25 + up) * 90.0);
  float star = step(0.9965, hash(cell)) * smoothstep(0.12, 0.5, up);
  col += star * vec3(0.7, 0.85, 0.9) * (0.5 + 0.5 * sin(uTime * 2.0 + hash(cell + 3.0) * 40.0));
  float m = dot(d, uMoon);
  col += vec3(1.5, 1.42, 1.2) * smoothstep(0.99885, 0.9991, m) * (0.75 + 0.25 * noise(d.xy * 70.0));
  col += vec3(0.22, 0.3, 0.3) * pow(max(0.0, m), 48.0);
  float c = cloud(d.xz / (0.18 + up) * 1.5 + vec2(uTime * 0.012, uTime * 0.005));
  float cover = smoothstep(0.5, 0.82, c) * smoothstep(0.0, 0.16, up);
  vec3 lit = mix(vec3(0.028, 0.075, 0.09), vec3(0.16, 0.22, 0.23), pow(max(0.0, m), 5.0));
  lit += vec3(0.11, 0.05, 0.02) * uWarm * (1.0 - smoothstep(0.0, 0.5, up));
  lit += vec3(0.4, 0.62, 0.62) * uFlash * smoothstep(0.5, 0.9, c);
  col = mix(col, lit, cover * 0.85);
  col += vec3(0.07, 0.032, 0.012) * uWarm * (1.0 - smoothstep(0.0, 0.25, up));
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function mR(n){const e=new qp,t=new ei(20,24,12),i=new Float32Array(t.attributes.position.count*3);for(let o=0;o<t.attributes.position.count;o+=1){const l=Math.min(1,Math.max(0,t.attributes.position.getY(o)/40+.5));i[o*3]=.03+l*.07,i[o*3+1]=.07+l*.17,i[o*3+2]=.09+l*.21}t.setAttribute("color",new en(i,3)),e.add(new dt(t,new Gi({side:_n,vertexColors:!0})));const r=(o,l,c,u,p,h,f)=>{const g=new Gi;g.color.setRGB(p,h,f);const M=new dt(new ei(u,12,8),g);M.position.set(o,l,c),e.add(M)};r(-10,12,-10,3,5,6.4,6),r(12,-2,6,2.4,7,3.4,1.4),r(-4,-3,14,2,5,2.6,1.2);const s=new Ho(n.renderer),a=s.fromScene(e,.05).texture;return s.dispose(),a}function gR(n,e){const t={uTime:{value:0},uFlash:{value:0},uWarm:{value:0},uHaze:{value:Vf.clone()},uMoon:{value:Zl.clone()}},i=new dt(new ei(800,40,24),new Rn({uniforms:t,vertexShader:dR,fragmentShader:pR,side:_n,depthWrite:!1,fog:!1}));i.renderOrder=-10,i.frustumCulled=!1,e.add(i);const r=new Yp(Vf.getHex(),n.quality==="low"?.0052:.0042);e.fog=r,e.environment=mR(n),e.environmentIntensity=.75;const s=new Yx(9422540,3812390,.95);e.add(s);const a=new Ld(13233382,2.5);a.castShadow=n.quality!=="low";const o=n.quality==="high"?2048:1024;a.shadow.mapSize.set(o,o);const l=n.quality==="high"?62:48;a.shadow.camera.left=-l,a.shadow.camera.right=l,a.shadow.camera.top=l,a.shadow.camera.bottom=-l,a.shadow.camera.near=1,a.shadow.camera.far=260,a.shadow.bias=-6e-4,a.shadow.normalBias=.06,e.add(a,a.target);let c=0,u=9,p=!1;const h=new Oe(2896432);return{update(f,g,M,_){p=!1,t.uTime.value+=f,u-=f,u<=0&&(u=13+Math.random()*16,c=1,p=!0),c=Math.max(0,c-f*1.9);const d=n.reducedMotion?0:c*(.6+.4*Math.sin(c*40));t.uFlash.value=d,t.uWarm.value=_,t.uHaze.value.copy(Vf).lerp(h,_*.55),r.color.copy(t.uHaze.value),s.intensity=.95+d*1.1+_*.25,i.position.copy(M);const m=Math.round(g.x/4)*4,y=Math.round(g.y/4)*4,x=Math.round(g.z/4)*4;a.target.position.set(m,y,x),a.position.set(m+Zl.x*130,y+Zl.y*130,x+Zl.z*130)},struck:()=>p}}const vR=5,Ya=2,_R=20,Yg=.1,Wf=17,Xf=.7,xR={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main() { gl_FragColor = vec4(clamp(texture2D(tDiffuse, vUv).rgb, vec3(0.0), vec3(6.0)), 1.0); }"};function yR(n){const e=new qp,t=new On(62,16/9,.15,1e3);n.renderer.toneMappingExposure=1.15;const i=Fb(),r=new Ob(i.solids),s=gR(n,e),a=$b(n,e,i),o=Zb(n,e,i),l=new jb(n,e,i,r),c=new Wb(n,e,i),u=new Ud(n.quality==="low"?700:1800);e.add(u.points);const p=Kb(n);e.add(p.group);const h=Ub(n),f=new $x(16769968,90,46,.5,.6,1.2),g=new Pd(16763024,7,13,1.5);e.add(f,f.target,g);const M=new dt(new Ze(.028,.028,1,6).translate(0,.5,0),new Gi({color:10485744}));M.visible=!1,M.frustumCulled=!1,e.add(M);let _=0,d=.2,m=0,y=0,x=0,T=0,E=1,v=1,S=0,I=0,A=0,w=0,R=0,L=0,P=!1,z=0,V=!1,D=!1,O=.25,F=84,B=1,W=0,te=0,ae=0,K=0,re="",oe=0,de=0,fe=0,Te=0,Be=62;const Ce=new H,Ge=new H,ze=new H(0,0,-1),ke=new H,yt=new H,Et=new H(0,1,0),Ye=new Se,rt=G=>{n.reducedMotion||(m=Math.max(m,G))},$t=(G,X)=>V||w>0?!1:(E=Math.max(0,E-G),re=X,R=1,w=1.3,rt(.45),!0),he=new rR(r,G=>{h.play(G);const{x:X,y:ne,z:U}=he.at;G==="throw"?W+=1:G==="land"?u.burst(X,ne+.1,U,8,3,.5,.35,.3,.34,.32):G==="thud"?(u.burst(X,ne+.1,U,22,6,.5,.35,.3,.34,.32),ne>Xf&&(rt(.4),$t(O*.6,"A hard landing finished you."))):G==="bump"?rt(.25):G==="open"?u.burst(X,ne+2,U,14,5,.4,.25,.9,.7,.5):G==="dash"&&(w=Math.max(w,.4),u.burst(X,ne+1,U,16,6,.4,.3,.6,1.2,1.1))}),Ut=(G,X,ne)=>{V||(V=!0,D=G,h.play(G?"win":"lose"),h.crank(0),n.store.set("best",Math.max(Math.floor(T),Number(n.store.get("best"))||0)),n.end({won:G,title:X,reason:ne,results:[{label:"Time",value:`${Math.floor(x/60)}:${String(Math.floor(x%60)).padStart(2,"0")}`},{label:"Districts lit",value:`${A} of 3`},{label:"Lines thrown",value:String(W)},{label:"Balloons popped",value:String(te)},{label:"Magpies dazed",value:String(ae)},{label:"Highest point",value:`${Math.round(K)} m`}]}))},zt=()=>{let G=-1,X=1/0;o.generators.forEach((ne,U)=>{if(ne.running)return;const ie=Math.hypot(ne.at.x-he.at.x,ne.at.z-he.at.z)-(U===Te?26:0);ie<X&&(X=ie,G=U)}),Te=G},Kt=()=>{if(v<Yg){h.play("dud"),n.hud.say("The battery is too low to flash. Find a cell.",2.5);return}v-=Yg,L=1,h.play("flash");const G=Math.hypot(ze.x,ze.z)||1,X=l.dazzle(he.at,ze.x/G,ze.z/G,Wf);X>0&&(ae+=X,T+=X*50,h.play("daze"));for(const ne of c.flash(he.at,ze,Wf+7))te+=1,T+=30,h.play("pop"),u.burst(ne.x,ne.y,ne.z,40,9,.8,.35,.6,2.2,2);u.burst(he.at.x+ze.x*1.5,he.at.y+1.6+ze.y,he.at.z+ze.z*1.5,18,8,.3,.3,2,1.8,1.3)},q=(G,X)=>Math.hypot(G.x-he.at.x,G.z-he.at.z)<X&&Math.abs(G.y-he.at.y)<3,tn=()=>{for(const G of o.coils)G.taken||!q(G.at,2.3)||(G.taken=!0,I+=1,v=Math.min(1,v+.25),T+=100,h.play("coil"),u.burst(G.at.x,G.at.y+1.5,G.at.z,30,6,.8,.25,2.2,1.1,.5),n.hud.say(I>=Ya?"Two coils. Fit them to a generator and crank it.":"Copper coil recovered. A generator needs two.",3.5));for(const G of o.cells)G.taken||!q(G.at,1.8)||(G.taken=!0,v=Math.min(1,v+.45),T+=20,h.play("cell"),u.burst(G.at.x,G.at.y+1,G.at.z,20,5,.6,.22,2,1.5,.6))},it=G=>{const X=o.generators[G];X.running=!0,X.charge=1,A+=1,v=1,E=Math.min(1,E+.35),T+=400,a.setPower(X.district,!0),h.play("power"),rt(.3),u.burst(X.at.x,X.at.y+3,X.at.z,90,13,1.4,.3,2.2,1.6,.7,-4);const ne=Og[X.district];A===3?n.hud.say(`${ne} is lit, and that is all three. Climb the Harbour Beacon and throw the switch.`,7):A===1?n.hud.say(`${ne} is lit. Glide over its roof vents to climb. The balloons have started to lean your way.`,6):n.hud.say(`${ne} is lit. One district is still dark.`,5)},ht=G=>G.device==="touch"?"Hold Crank":G.device==="gamepad"?"Hold X":"Hold E",Me=(G,X)=>{P=!1;let ne=-1;return o.generators.forEach((U,ie)=>{if(U.running)return;if(Math.hypot(U.at.x-he.at.x,U.at.z-he.at.z)<5.2&&Math.abs(U.at.y-he.at.y)<1.6){for(;U.fitted<Ya&&I>0;)U.fitted+=1,I-=1,T+=50,h.play("fit");if(U.fitted<Ya){fe<=0&&(fe=6,n.hud.say(U.fitted===0?"This generator is missing both its coils. The Magpies have them.":"This generator needs one more coil.",3));return}if(ne=ie,X.held("use")&&he.mode==="ground"){P=!0,U.charge+=G/vR,he.heading=Math.atan2(U.at.x-he.at.x,U.at.z-he.at.z),U.charge>=1&&(P=!1,ne=-1,it(ie));return}fe<=0&&(fe=5,n.hud.say(`${ht(X)} to crank the generator`,3))}U.charge=Math.max(0,U.charge-G*.12)}),ne},ut=(G,X)=>{const ne=he.mode==="glide"||he.mode==="zip";Ge.set(he.at.x,he.at.y+(ne?1.9:1.75),he.at.z),X?Ce.copy(Ge):(Ce.x=Ge.x,Ce.z=Ge.z,Ce.y+=(Ge.y-Ce.y)*(1-Math.exp(-G*16)));const U=t.aspect<.8,ie=(ne?8.6:6.6)*(U?1.3:1),ee=Math.cos(d)*ie,me=ne?0:.7;Ge.set(Ce.x+Math.sin(_)*ee+Math.cos(_)*me,Ce.y+Math.sin(d)*ie+.4,Ce.z+Math.cos(_)*ee-Math.sin(_)*me);const pe=r.sight(Ce,Ge,null,.3);t.position.lerpVectors(Ce,Ge,Math.max(.12,pe*.97)),m>.001&&(t.position.x+=(Math.random()-.5)*m,t.position.y+=(Math.random()-.5)*m,m*=Math.max(0,1-G*7)),ze.set(-Math.sin(_)*Math.cos(d-.08),-Math.sin(d-.08),-Math.cos(_)*Math.cos(d-.08)),ke.copy(t.position).add(ze),t.lookAt(ke),U&&t.rotateX(-.13),ne&&!n.reducedMotion&&t.rotateZ(-he.bank*.16);const k=n.reducedMotion?0:Math.min(15,Math.max(0,he.velocity.length()-14)*.75);Be+=(62+k-Be)*(X?1:Math.min(1,G*4)),Math.abs(t.fov-Be)>.02&&(t.fov=Be,t.updateProjectionMatrix()),t.updateMatrixWorld()},Pe=G=>{y+=G,R=Math.max(0,R-G*2.2),L=Math.max(0,L-G*3.4);const{at:X,velocity:ne}=he,U=he.mode==="glide",ie=P?"crank":he.mode,ee=Math.hypot(ne.x,ne.z);p.group.position.copy(X),p.group.rotation.y=he.heading,p.update(G,{stance:ie,time:y,pace:he.mode==="ground"?Math.min(1,ee/ru):0,pitch:U?he.pitch:0,bank:U?he.bank:0,rolling:he.rolling,hurt:V?0:w-.45}),p.group.updateMatrixWorld(!0);const me=v>0?.35+.65*Math.min(1,v*3):.08+(Math.sin(y*21)>.6?.2:0);if(p.lamp(me),f.intensity=90*me+(n.reducedMotion?90:900)*L,g.intensity=7*(.4+me*.6),f.position.set(X.x+ze.x*1.9,X.y+1.7+ze.y*1.9,X.z+ze.z*1.9),f.target.position.set(X.x+ze.x*13,X.y+1.5+ze.y*13,X.z+ze.z*13),g.position.set(X.x-ze.x*2.2,X.y+1.6,X.z-ze.z*2.2),M.visible=he.mode==="zip"&&he.line!==null,he.line&&M.visible&&(p.wrist.getWorldPosition(yt),ke.set(he.line.x,he.line.y,he.line.z).sub(yt),M.position.copy(yt),M.scale.set(1,Math.max(.1,ke.length()),1),M.quaternion.setFromUnitVectors(Et,ke.normalize())),de-=G,de<=0&&U){de=.025;const $=.12+Math.min(1,he.airspeed/30)*.4;for(const ce of p.tips)ce.getWorldPosition(ke),u.emit({x:ke.x,y:ke.y,z:ke.z,vx:0,vy:0,vz:0,life:.7,size:.14,r:$,g:$*1.25,b:$*1.2})}if(Math.random()<G*14){const $=Math.random()*Math.PI*2,ce=4+Math.random()*26;u.emit({x:X.x+Math.cos($)*ce,y:X.y-2+Math.random()*9,z:X.z+Math.sin($)*ce,vx:4,vy:-.4,vz:1.6,life:2.6,size:.1,r:.16,g:.24,b:.25})}s.update(G,X,t.position,(a.power[0]+a.power[1]+a.power[2]+a.power[Go])/4),s.struck()&&h.play("thunder"),a.update(G,y,t.position,u),o.update(G,y,X,A===3,u),n.renderer.getDrawingBufferSize(Ye),u.update(G,Ye.y,t.fov);let pe=0;for(const $ of o.generators)$.running&&(pe=Math.max(pe,1-Math.hypot($.at.x-X.x,$.at.y-X.y,$.at.z-X.z)/40));const k=V?0:Math.max(l.chasing>0?1:l.notice*.6,E<.3?.7:0,v<=0?.8:0);h.update(G,{lit:A,rush:he.mode==="ground"?0:Math.min(1,ne.length()/32),hum:c.hum,engine:pe,danger:k})},He=(G,X)=>{const ne=Math.hypot(he.at.x-G.x,he.at.z-G.z)||1;he.shove((he.at.x-G.x)/ne*9,X,(he.at.z-G.z)/ne*9)},N={prod(G){return $t(O*.8,"The Magpies caught you on their roof.")?(h.play("hurt"),He(G,6),!0):!1},noticed(){h.play("noticed")},swing(){h.play("swing")}},b=G=>{const X=n.hud,ne=Te>=0?o.generators[Te]:null,U=[];if(A===3)X.objective("Climb the Harbour Beacon"),U.push({at:{x:i.beacon.x,y:i.beacon.y+5,z:i.beacon.z},label:"Harbour Beacon",kind:"beacon"});else if(ne){const ee=Ya-ne.fitted-I,me=Og[ne.district];if(X.objective(ee<=0?`Crank the ${me} generator`:`${me}: find ${ee} coil${ee===1?"":"s"}`),ee>0){const pe=o.coils.filter($=>!$.taken),k=pe.filter($=>$.district===ne.district);for(const $ of k.length>=ee?k:pe)U.push({at:{x:$.at.x,y:$.at.y+3,z:$.at.z},label:"Coil",kind:"coil"})}U.push({at:{x:ne.at.x,y:ne.at.y+5.4,z:ne.at.z},label:"Generator",kind:"generator"})}X.meter("health","Health",E),X.meter("battery","Battery",v),X.counter("coils","Coils",String(I)),X.counter("lit","Districts",`${A} / 3`),X.counter("dash","Boosts",String(he.charges)),X.counter("score","Score",String(Math.floor(T)));const ie=G>=0?o.generators[G]:null;uR(X.canvas,X.layout(),{camera:t,markers:U,juno:he.at,health:E,hurt:R,cold:v<=0?1:0,hook:he.aim&&he.mode!=="zip"?he.aim.point:null,dial:ie&&ie.charge>.01?{at:{x:ie.at.x,y:ie.at.y+3.6,z:ie.at.z},progress:ie.charge}:null,notice:l.notice,reducedMotion:n.reducedMotion,time:y})};let J=null;const ue=new Se;let le="";const xe=G=>{if(n.quality==="low"){G.render(e,t);return}G.getDrawingBufferSize(ue),J||(J=new Rb(G,new Ln(ue.x,ue.y,{type:Pn,samples:n.quality==="high"?4:0})),J.addPass(new Pb(e,t)),J.addPass(new ay(xR)),J.addPass(new xa(new Se(ue.x/2,ue.y/2),.42,.6,.95)),J.addPass(new Cb));const X=`${ue.x}x${ue.y}`;X!==le&&(le=X,J.setSize(ue.x,ue.y)),J.render()},ye=()=>{he.reset(i.start.x,i.start.y,i.start.z,Math.PI),_=.25,d=.16};return ye(),ut(0,!0),{scene:e,camera:t,render:xe,start(G){const X=G.difficulty==="storm";O=X?.34:.25,F=X?66:84,B=X?1.18:1,ye(),x=0,T=0,E=1,v=1,S=0,I=0,A=0,w=0,R=0,L=0,m=0,P=!1,z=0,V=!1,D=!1,W=0,te=0,ae=0,K=i.start.y,re="",oe=0,fe=0,Te=0,a.reset(),o.reset(),l.reset(),c.reset(),u.clear(),h.crank(0),ut(0,!0);const ne=Number(n.store.get("best"))||0;n.hud.say(`Jump off the roof, then press Jump again in the air to open your wing.${ne>0?` Best score: ${ne}.`:""}`,7)},update(G,X){x+=G,w=Math.max(0,w-G),fe=Math.max(0,fe-G),_-=X.look.x,d=Math.max(-.75,Math.min(1.1,d-X.look.y));let ne=0;for(const k of i.drafts){if(!k.gas&&a.power[k.district]<.5)continue;const $=Math.hypot(k.x-he.at.x,k.z-he.at.z),ce=he.at.y-k.y;$<6.5&&ce>-1&&ce<34&&(ne=Math.max(ne,(1-$/9)*(1-Math.max(0,ce)/44)))}_+=he.step(G,X,_,d,t.position,ze,ne,P),he.mode==="glide"&&Math.abs(X.look.y)<5e-4&&(d+=(.2-d)*Math.min(1,G*.7)),K=Math.max(K,he.at.y),he.velocity.y<-2&&l.stomp(he.at)&&(ae+=1,T+=80,he.velocity.y=10,he.mode="air",h.play("stomp"),u.burst(he.at.x,he.at.y,he.at.z,20,6,.5,.25,1.8,1.4,.7)),X.pressed("secondary")&&Kt(),tn();const U=Me(G,X);z=P?z+G:0,h.crank(P&&U>=0?o.generators[U].charge:0);const ie=a.power[im(he.at.x,he.at.z)]<.5;v=Math.max(0,v-G/F*(ie?1+A*.08:.35)),oe=Math.max(0,oe-G),v<=0&&(E=Math.max(0,E-G/_R),re="Your battery ran out and the cold of the storm got in."),v<.25&&oe<=0&&(oe=v<=0?5:9,h.play("low"),n.hud.say(v<=0?"Battery out. The cold is taking your health: find a cell or light a generator.":"Battery low. Look for a glowing cell on a roof.",4)),ut(G,!1),l.update(G,y,he.at,z>.8?1:0,B,!0,u,N);const ee=c.update(G,y,he.at,A/3,t,u,!0);ee&&(h.play("shock"),L=Math.max(L,.5),u.burst(ee.x,ee.y,ee.z,60,11,.9,.35,.7,2.4,2.2),$t(O,"A spark balloon brought you down."),He(ee,7)),zt(),Pe(G);let me=0;for(const k of o.generators)k.running||(me=Math.max(me,k.fitted/Ya*.6+k.charge*.4));const pe=A===3?Math.max(0,1-Math.hypot(he.at.x-i.beacon.x,he.at.y-i.beacon.y,he.at.z-i.beacon.z)/200)*.09:0;if(S=Math.max(S,Math.min(.99,(A+me)*.3+pe)),Math.hypot(he.at.x-i.beacon.x,he.at.z-i.beacon.z)<9&&he.at.y>i.beacon.y-.5){if(A===3){o.beaconLit=!0,a.setPower(Go,!0),T+=1e3+Math.round(Math.max(0,480-x)*3+E*300),S=1,b(-1),Ut(!0,"Halden Quay is lit","Three generators running and the Harbour Beacon turning over the water.");return}fe<=0&&(fe=6,n.hud.say("The Beacon has no power yet. Light all three districts first.",3))}he.at.y<Xf&&(E=0),b(U),he.at.y<Xf?Ut(!1,"You fell to the street",`A line-rigger lives on the roofs. You lit ${A} of 3 districts.`):E<=0&&Ut(!1,"The lights stay out",re||"You ran out of health.")},idle(G){P=!1,he.velocity.multiplyScalar(Math.max(0,1-G*4)),_+=G*(n.reducedMotion?.03:.09);const X=D?58:11,ne=D?i.beacon:he.at;Ge.set(ne.x+Math.sin(_)*X,ne.y+(D?22:V?5:3.4),ne.z+Math.cos(_)*X),Ce.set(ne.x,ne.y+(D?4:2.4),ne.z),t.position.lerpVectors(Ce,Ge,D?1:Math.max(.2,r.sight(Ce,Ge,null,.3)*.97)),t.lookAt(Ce),ze.set(Math.sin(he.heading),-.1,Math.cos(he.heading)),t.fov!==55&&(Be=55,t.fov=55,t.updateProjectionMatrix()),t.updateMatrixWorld(),l.update(G,y,he.at,0,1,!1,u,N),c.update(G,y,he.at,0,t,u,!1),Pe(G),lR(n.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(T)),progress:S,health:E,stats:{runSpeed:ru,airspeed:Math.round(he.velocity.length()*10)/10,altitude:Math.round(he.at.y*10)/10,grappleRange:cy,boostCharges:he.charges,maxBoosts:wc,battery:Math.round(v*100)/100,batterySeconds:F,flashRange:Wf,balloonDamage:O,coils:I,districtsLit:A}}}}}const MR={title:"Skyrigger Blackout",tagline:"Glide the dark rooftops. Bring the lights back.",briefing:"Halden Quay has lost its power, and the Magpies have stolen the copper. Take back two coils for each rooftop generator, crank all three, then climb the Harbour Beacon. Keep off the street and clear of the spark balloons.",theme:{accent:"#ff9a5c",ink:"#f6ead2",surface:"#0b2329"},actions:{primary:"Grapple",secondary:"Flash",jump:"Jump",dash:"Boost",use:"Crank"},options:[{id:"difficulty",label:"Night",choices:[{id:"clear",label:"Steady wind"},{id:"storm",label:"Storm watch"}]}],setup:yR},SR=["primary","secondary","jump","dash","use"],qg=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],$g={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Jl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},wR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Yf=56,ER=.16;class TR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,Yf);this.stickVector={x:s/o*(l/Yf),y:-a/o*(l/Yf)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var h,f;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const g of t)Jl[g]&&o.add(Jl[g]);for(const g of this.tapped)Jl[g]&&o.add(Jl[g]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const g of l){if(!g||!g.connected)continue;const M=T=>Math.abs(g.axes[T]??0)>ER?g.axes[T]:0,_=M(0),d=M(1),m=M(2),y=M(3);let x=_!==0||d!==0||m!==0||y!==0;i+=_,r-=d,s+=m*2.6*e,a-=y*1.8*e;for(const[T,E]of Object.entries(wR))(h=g.buttons[Number(T)])!=null&&h.pressed&&(o.add(E),x=!0);(f=g.buttons[9])!=null&&f.pressed&&(c=!0),x&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const p=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*p,y:a*p*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const AR=[],qf={items:AR},Kg=qf==null?void 0:qf.items,rm=(Array.isArray(Kg)?Kg:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),bR=new Set(rm.map(n=>n.id)),Zg=rm.some(n=>n.kind==="coin"),Ql={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},RR={low:1,medium:1.5,high:2},CR={low:1e6,medium:16e5,high:16e5},Fd=new Set,En=n=>(n&&Fd.size<4e3&&Fd.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...Fd],writable:!1,configurable:!1});function Ae(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function PR(n,e){var pe;await zy();let t={...Ql},i={},r=0;try{const k=JSON.parse(un.loadSaved()||"{}");if(k&&typeof k=="object"){const $=k.settings||{};t={volume:typeof $.volume=="number"?Math.min(1,Math.max(0,$.volume)):Ql.volume,sensitivity:typeof $.sensitivity=="number"?Math.min(3,Math.max(.2,$.sensitivity)):Ql.sensitivity,invertY:$.invertY===!0,quality:["low","medium","high"].includes($.quality)?$.quality:Ql.quality,reducedMotion:typeof $.reducedMotion=="boolean"?$.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},k.store&&typeof k.store=="object"&&(i=k.store),typeof k.best=="number"&&Number.isFinite(k.best)&&(r=Math.max(0,Math.floor(k.best)))}}catch{}const s=()=>un.save(JSON.stringify({settings:t,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),c=Ae("canvas",{id:"toki-view",tabindex:0}),u=Ae("canvas",{id:"toki-hud-canvas"}),p=Ae("div",{class:"toki-objective"}),h=Ae("div",{class:"toki-meters"}),f=Ae("div",{class:"toki-counters"}),g=Ae("div",{class:"toki-say",role:"status"}),M=Ae("div",{class:"toki-crosshair",hidden:!0}),_=Ae("div",{class:"toki-say-room"},[g]),d=Ae("div",{id:"toki-hud"},[p,h,f,_,M]),m=Ae("div",{class:"toki-safe"}),y=Ae("div",{class:"toki-stick",hidden:!0},[Ae("div",{class:"toki-knob"})]),x=Ae("div",{class:"toki-touch-buttons",hidden:!0}),T=Ae("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>zt()}),E=Ae("div",{id:"toki-screen",hidden:!0}),v=Ae("div",{id:"toki-shell"},[c,u,d,y,x,T,E,m]);v.style.setProperty("--accent",n.theme.accent),v.style.setProperty("--ink",n.theme.ink),v.style.setProperty("--surface",n.theme.surface),e.replaceChildren(v),document.title=n.title;const S=new wb({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=dx,S.toneMapping=Eu,S.info.autoReset=!1;let I=1,A=0,w=!1;const R=()=>{const k=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),$=Math.sqrt(CR[t.quality]/k),ce=Math.min(window.devicePixelRatio||1,RR[t.quality],$)*I;Math.abs(ce-S.getPixelRatio())>.01&&S.setPixelRatio(ce)};R();const L=new AudioContext,P=L.createGain(),z=L.createAnalyser();z.fftSize=512,P.gain.value=t.volume,P.connect(z),z.connect(L.destination);const V=new Float32Array(z.fftSize);let D=0;const O=new Map,F=new Map;let B=0,W=null,te=!1;const ae=[],K=()=>{const k=v.getBoundingClientRect(),$=e.clientWidth||1,ce=e.clientHeight||1,Z=ri=>{const pi=ri.getBoundingClientRect();return pi.width<1||pi.height<1?null:Object.freeze({left:Math.floor(pi.left-k.left),top:Math.floor(pi.top-k.top),right:Math.ceil(pi.right-k.left),bottom:Math.ceil(pi.bottom-k.top)})},ge=window.getComputedStyle(m),Ie=ri=>Math.max(0,Math.round(parseFloat(ri)||0)),_e=Object.freeze({top:Ie(ge.paddingTop),right:Ie(ge.paddingRight),bottom:Ie(ge.paddingBottom),left:Ie(ge.paddingLeft)}),$e=window.getComputedStyle(v).getPropertyValue("--toki-shape").trim(),vt=Z(p),Tt=Z(h),Bt=Z(f),Mn=Z(_),Wn=Z(x),Vi=Z(T);let Pi=_e.left,kt=_e.top,Xn=$-_e.right,di=ce-_e.bottom;for(const ri of[vt,Vi,Bt,Tt,Mn])ri&&(ri.top+ri.bottom<ce?kt=Math.max(kt,ri.bottom):di=Math.min(di,ri.top));return Wn&&Wn.top<di&&Wn.bottom>kt&&((Wn.left-Pi)*(di-kt)>=(Xn-Pi)*(Wn.top-kt)?Xn=Math.min(Xn,Wn.left):di=Wn.top),Xn=Math.max(Pi,Xn),di=Math.max(kt,di),Object.freeze({width:$,height:ce,shape:$e==="upright"||$e==="short"?$e:"wide",touch:!T.hidden,inset:_e,objective:vt,meters:Tt,counters:Bt,say:Mn,actions:Wn,pause:Vi,free:Object.freeze({left:Pi,top:kt,right:Xn,bottom:di})})},re={layout(){return W??(W=K())},onLayout(k){typeof k=="function"&&ae.length<8&&ae.push(k)},objective(k){p.textContent!==k&&(W=null),p.textContent=En(k),p.hidden=!k},meter(k,$,ce){let Z=O.get(k);if(ce===null){Z==null||Z.row.remove(),O.delete(k),W=null;return}if(!Z){W=null;const ge=Ae("div",{class:"toki-meter-fill"}),Ie=Ae("div",{class:"toki-meter"},[Ae("span",{text:En($)}),Ae("div",{class:"toki-meter-track"},[ge])]);h.append(Ie),Z={row:Ie,fill:ge},O.set(k,Z)}Z.fill.style.width=`${Math.round(Math.min(1,Math.max(0,ce))*100)}%`},counter(k,$,ce){let Z=F.get(k);if(ce===null){Z==null||Z.row.remove(),F.delete(k),W=null;return}if(!Z){W=null;const ge=Ae("strong"),Ie=Ae("div",{class:"toki-counter"},[Ae("span",{text:En($)}),ge]);f.append(Ie),Z={row:Ie,value:ge},F.set(k,Z)}Z.value.textContent!==ce&&((Z.value.textContent||"").length!==ce.length&&(W=null),Z.value.textContent=En(ce))},say(k,$=4){g.textContent=En(k),g.hidden=!k,W=null,window.clearTimeout(B),k&&(B=window.setTimeout(()=>{g.hidden=!0,W=null},$*1e3))},crosshair(k){M.hidden=!k},canvas:u},oe=()=>{var k;re.objective("");for(const $ of[...O.keys()])re.meter($,"",null);for(const $ of[...F.keys()])re.counter($,"",null);re.say(""),re.crosshair(!1),(k=u.getContext("2d"))==null||k.clearRect(0,0,u.width,u.height)};let de=o?"preview":"title",fe=!1,Te={title:"",reason:"",results:[],newBest:!1};const Be=(k,$)=>typeof k=="string"||typeof k=="number"?String(k).replace(/\s+/g," ").trim().slice(0,$):"",Ce={renderer:S,audio:{ctx:L,out:P},hud:re,owns:k=>bR.has(k)&&un.owns(k),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(k,$){const ce=document.createElement("canvas");return ce.width=Math.max(1,Math.min(4096,Math.floor(k))),ce.height=Math.max(1,Math.min(4096,Math.floor($))),ce},end(k){if(de!=="playing")return;de="ended",fe=!!(k!=null&&k.won),ze.releaseAll(),Et();const $=Math.max(0,Math.floor(Ye.snapshot().score||0)),ce=(Array.isArray(k==null?void 0:k.results)?k.results:[]).slice(0,6).map(ge=>({label:Be(ge==null?void 0:ge.label,24),value:Be(ge==null?void 0:ge.value,24)})).filter(ge=>ge.label&&ge.value),Z=$>r;Z&&(r=$,s()),Te={title:Be(k==null?void 0:k.title,40),reason:Be(k==null?void 0:k.reason,160),results:ce,newBest:Z},un.gameOver($,fe),ue("ended")},store:{get:k=>i[k],set(k,$){k.length>32||Object.keys(i).length>=16&&!(k in i)||(i[k]=typeof $=="string"?$.slice(0,120):$,s())}}};if(o){const k=(a.get("preview")||"").split(",").filter(Boolean);un.setOwnedForPreview(k),d.hidden=!0;const $=new qp;$.background=new Oe(1645345),$.add(new Yx(14673663,2105898,1.1));const ce=new Ld(16777215,2.4);ce.position.set(3,5,4),ce.castShadow=!0,$.add(ce);const Z=new Ld(10467327,1.2);Z.position.set(-4,2,-3),$.add(Z);const ge=new dt(new Au(1.6,48),new mt({color:2369070,roughness:.9}));ge.rotation.x=-Math.PI/2,ge.receiveShadow=!0,$.add(ge);const Ie=n.preview?n.preview(Ce,k):new Ft,_e=new Wr().setFromObject(Ie),$e=_e.getSize(new H),vt=_e.getCenter(new H),Tt=1.5/Math.max($e.x,$e.y,$e.z,.001),Bt=new Ft;Ie.position.sub(vt),Bt.add(Ie),Bt.scale.setScalar(Tt),Bt.position.y=$e.y*Tt/2+.02,$.add(Bt);const Mn=new On(38,1,.1,50);Mn.position.set(2.1,1.5,2.6),Mn.lookAt(0,.7,0);const Wn=()=>{const kt=e.clientWidth||1,Xn=e.clientHeight||1;S.setSize(kt,Xn,!1),Mn.aspect=kt/Xn,Mn.updateProjectionMatrix()};new ResizeObserver(Wn).observe(e),Wn();let Vi=0;const Pi=kt=>{l||(Bt.rotation.y=kt*6e-4),S.info.reset(),S.render($,Mn),Vi+=1,un.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Vi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:tc,audioPeak:0,camera:[Mn.position.x,Mn.position.y,Mn.position.z],yaw:0,pitch:0,device:"keyboard"}),Vi===3&&un.ready(),window.requestAnimationFrame(Pi)};window.requestAnimationFrame(Pi);return}const Ge=SR.filter(k=>typeof n.actions[k]=="string"),ze=new TR({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{de==="playing"?zt():de==="paused"&&it==="pause"&&Kt()},onTouch:()=>{ht=!0,Me()},onStick:k=>{y.hidden=!k,k&&(y.style.left=`${k.x}px`,y.style.top=`${k.y}px`,y.firstElementChild.style.transform=`translate(${k.dx}px, ${k.dy}px)`)}});for(const k of Ge){const $=Ae("button",{type:"button",class:`toki-touch toki-touch-${k}`,text:En(n.actions[k])}),ce=Z=>ge=>{ge.preventDefault(),ze.setTouchAction(k,Z)};$.addEventListener("pointerdown",ce(!0));for(const Z of["pointerup","pointercancel","pointerleave"])$.addEventListener(Z,ce(!1));x.append($)}let ke=!1;const yt=()=>{var k;if(ze.device==="keyboard")try{const $=c.requestPointerLock();(k=$==null?void 0:$.catch)==null||k.call($,()=>{})}catch{}},Et=()=>{document.pointerLockElement&&document.exitPointerLock(),ke=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?ke=!0:ke&&de==="playing"&&(ke=!1,zt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&de==="playing"&&zt()}),c.addEventListener("pointerdown",k=>{window.focus(),de==="playing"&&k.pointerType==="mouse"&&yt()});const Ye=n.setup(Ce),rt={};for(const k of n.options||[])rt[k.id]=((pe=k.choices[0])==null?void 0:pe.id)??"";let $t=0,he=0;const Ut=()=>{oe(),ze.releaseAll(),Ye.start({...rt}),$t=0,he=0,D=0,de="playing",ue(null),L.resume(),un.gameplayStart(),yt(),w=!1,A=0},zt=()=>{de==="playing"&&(de="paused",ze.releaseAll(),Et(),L.suspend(),ue("pause"))},Kt=()=>{de==="paused"&&(de="playing",ue(null),L.resume(),yt())},q=()=>{oe(),de="title",L.resume(),ue("title")};un.onPause(()=>zt()),un.onContinue(()=>{de!=="ended"||fe||!Zg||!Ye.resume||(ze.releaseAll(),Ye.resume(),de="playing",ue(null),L.resume())}),window.addEventListener("keydown",k=>{k.code!=="Enter"||k.repeat||it!=="title"&&it!=="ended"&&it!=="pause"||(k.preventDefault(),it==="pause"?Kt():Ut())});const tn=k=>{var $;k&&(window.parent===window||($=navigator.userActivation)!=null&&$.hasBeenActive)&&k.focus({preventScroll:!0})};let it=null,ht=!1;function Me(){const k=ht&&it===null;x.hidden===k&&(W=null,te=!0),x.hidden=!k,T.hidden=!k}let ut="title";const Pe=(k,$,ce,Z=!1)=>Ae("button",{id:k,type:"button",class:Z?"toki-button toki-primary":"toki-button",text:$,onclick:ce}),He=(k,$,ce,Z)=>Ae("div",{class:"toki-field"},[Ae("span",{class:"toki-label",text:k}),Ae("div",{class:"toki-segmented",role:"group","aria-label":k},$.map(ge=>Ae("button",{type:"button",class:"toki-segment","aria-pressed":String(ce()===ge.id),text:ge.label,onclick:()=>{Z(ge.id),ue(it)}})))]),N=(k,$,ce,Z,ge,Ie)=>{const _e=Ae("input",{type:"range",min:$,max:ce,step:Z,value:ge,"aria-label":k,oninput:()=>{Ie(Number(_e.value)),s()}});return Ae("label",{class:"toki-field"},[Ae("span",{class:"toki-label",text:k}),_e])},b=(k,$,ce)=>{const Z=Ae("input",{type:"checkbox","aria-label":k,oninput:()=>{ce(Z.checked),s()}});return Z.checked=$,Ae("label",{class:"toki-field toki-toggle"},[Ae("span",{class:"toki-label",text:k}),Z])},J=()=>rm.length>0&&un.hasStore()?Pe("toki-store","Store",()=>un.openStore()):null;function ue(k){if(it=k,Me(),E.hidden=k===null,E.dataset.screen=k??"",d.hidden=de!=="playing"&&de!=="paused",W=null,k===null){E.replaceChildren(),tn(c);return}let $;if(k==="title")$=Ae("div",{class:"toki-panel toki-title"},[Ae("h1",{text:En(n.title)}),Ae("p",{class:"toki-tagline",text:En(n.tagline)}),Ae("p",{class:"toki-briefing",text:En(n.briefing)}),...(n.options||[]).map(ce=>He(En(ce.label),ce.choices.map(Z=>({id:Z.id,label:En(Z.label)})),()=>rt[ce.id],Z=>{rt[ce.id]=Z})),Ae("div",{class:"toki-row"},[Pe("toki-play","Play",Ut,!0),J(),Pe("toki-settings","Settings",()=>{ut="title",ue("settings")}),Pe("toki-controls","Controls",()=>{ut="title",ue("controls")})])]);else if(k==="pause")$=Ae("div",{class:"toki-panel"},[Ae("h2",{text:"Paused"}),Ae("div",{class:"toki-column"},[Pe("toki-resume","Resume",Kt,!0),J(),Pe("toki-settings","Settings",()=>{ut="pause",ue("settings")}),Pe("toki-controls","Controls",()=>{ut="pause",ue("controls")}),Pe("toki-restart","Restart",Ut),Pe("toki-title","Quit to title",q)])]);else if(k==="ended"){const ce=Math.max(0,Math.floor(Ye.snapshot().score||0)),Z=ge=>ge.toLocaleString("en-US");$=Ae("div",{class:`toki-panel toki-ended ${fe?"toki-won":"toki-lost"}`},[Ae("p",{class:"toki-tagline",text:fe?"Run complete":"Run over"}),Ae("h2",{text:En(Te.title)||(fe?"You made it":"Not this time")}),Te.reason?Ae("p",{class:"toki-briefing",text:En(Te.reason)}):null,Ae("div",{class:"toki-scoreline"},[Ae("div",{class:"toki-score"},[Ae("span",{class:"toki-label",text:"Score"}),Ae("strong",{text:Z(ce)})]),Ae("div",{class:"toki-score toki-best"},[Ae("span",{class:"toki-label",text:Te.newBest?"New best":"Best"}),Ae("strong",{text:Z(Math.max(r,ce))})])]),Te.results.length?Ae("dl",{class:"toki-results"},Te.results.flatMap(ge=>[Ae("dt",{text:En(ge.label)}),Ae("dd",{text:En(ge.value)})])):null,Ae("div",{class:"toki-row"},[Pe("toki-again","Play again",Ut,!0),!fe&&Zg&&Ye.resume&&un.hasContinue()?Pe("toki-continue","Continue",()=>un.offerContinue()):null,J(),Pe("toki-title","Title",q)])])}else if(k==="settings")$=Ae("div",{class:"toki-panel"},[Ae("h2",{text:"Settings"}),N("Volume",0,1,.05,t.volume,ce=>{t.volume=ce,P.gain.value=ce}),N("Look sensitivity",.2,3,.1,t.sensitivity,ce=>{t.sensitivity=ce}),b("Invert look up and down",t.invertY,ce=>{t.invertY=ce}),He("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,ce=>{t.quality=ce,S.shadowMap.enabled=ce!=="low",I=1,w=!1,A=0,R(),s()}),b("Reduce motion",t.reducedMotion,ce=>{t.reducedMotion=ce}),Ae("div",{class:"toki-row"},[Pe("toki-back","Back",()=>ue(ut),!0)])]);else{const ce=[["Move",qg[0][1],"Left stick"],["Look",qg[1][1],"Right stick"],...Ge.map(Z=>[n.actions[Z],$g[Z].keyboard,$g[Z].controller]),["Pause","Esc or P","Start"]];$=Ae("div",{class:"toki-panel"},[Ae("h2",{text:"Controls"}),Ae("table",{class:"toki-table"},[Ae("thead",{},[Ae("tr",{},[Ae("th",{text:""}),Ae("th",{text:"Keyboard and mouse"}),Ae("th",{text:"Controller"})])]),Ae("tbody",{},ce.map(([Z,ge,Ie])=>Ae("tr",{},[Ae("th",{text:Z}),Ae("td",{text:ge}),Ae("td",{text:Ie})])))]),Ae("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ae("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ae("div",{class:"toki-row"},[Pe("toki-back","Back",()=>ue(ut),!0)])])}E.replaceChildren($),E.scrollTop=0,tn($.querySelector(".toki-primary"))}const le=()=>{var ce;const k=e.clientWidth||1,$=e.clientHeight||1;R(),S.setSize(k,$,!1),Ye.camera.aspect=k/$,Ye.camera.updateProjectionMatrix(),u.width=k,u.height=$,W=null,te=!0,(ce=Ye.resize)==null||ce.call(Ye,k,$)};new ResizeObserver(le).observe(e),le();const xe=new H,ye=new H;let G=tc;const X=()=>{const k=Ye.scene,$={...tc,environment:k.environment!==null,fog:k.fog!==null,post:typeof Ye.render=="function"};return k.traverseVisible(ce=>{if(ce instanceof $o){$.lights+=1,ce.castShadow&&($.shadowLights+=1);return}if(!(ce instanceof dt))return;$.meshes+=1,ce.castShadow&&($.casters+=1);const Z=Array.isArray(ce.material)?ce.material[0]:ce.material;Z&&(Z instanceof mt?($.lit+=1,(Z.map||Z.bumpMap||Z.normalMap||Z.roughnessMap)&&($.textured+=1),(Z.bumpMap||Z.normalMap)&&($.relief+=1),($.environment||Z.envMap)&&($.reflecting+=1)):Z instanceof Mw||Z instanceof yw||Z instanceof og?($.lit+=1,(Z.map||Z.bumpMap||Z.normalMap)&&($.textured+=1),(Z.bumpMap||Z.normalMap)&&($.relief+=1),!(Z instanceof og)&&Z.envMap&&($.reflecting+=1)):Z instanceof Gi?$.unlit+=1:$.custom+=1)}),$},ne=[];let U=performance.now(),ie=0,ee=0;const me=k=>{var vt;const $=(k-U)/1e3;U=k;const ce=Math.min(Math.max($,0),1/20);if(ee+=1,te){te=!1;const Tt=re.layout();for(const Bt of ae)Bt(Tt)}de==="playing"?(ze.beginFrame(ce),Ye.update(ce,ze),$t+=1,he+=ce):(de==="title"||de==="ended")&&((vt=Ye.idle)==null||vt.call(Ye,ce)),S.info.reset(),Ye.render?Ye.render(S):S.render(Ye.scene,Ye.camera);const Z=$>.25;de!=="paused"&&!Z&&(ne.push($),ne.length>90&&ne.shift());const ge=ne.reduce((Tt,Bt)=>Tt+Bt,0)/Math.max(1,ne.length),Ie=ge>0?1/ge:0;if(ee%6===0&&L.state==="running"){z.getFloatTimeDomainData(V);let Tt=0;for(let Bt=0;Bt<V.length;Bt+=1)Tt+=V[Bt]*V[Bt];D=Math.max(D,Math.sqrt(Tt/V.length))}if(Z)ie=0;else if(de!=="paused"&&ne.length>=45&&!w){if(A>0)Ie<A*1.1&&(w=!0,I=1,R(),ne.length=0),A=0,ie=0;else if(ie=Ie<50?ie+$:0,ie>1.5&&I>.5){const Tt=I===1;Tt&&(A=Ie),I=Math.max(.5,I*(Tt?.7:.85)),R(),ie=0,ne.length=0}}(ee===2||ee%60===0)&&(G=X());const _e=Ye.snapshot();Ye.camera.getWorldPosition(ye),Ye.camera.getWorldDirection(xe);const $e={phase:de,score:Math.max(0,Math.floor(_e.score||0)),progress:Math.min(1,Math.max(0,_e.progress||0)),health:Math.min(1,Math.max(0,_e.health??1)),stats:_e.stats||{},tick:$t,runSeconds:he,fps:Ie,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:G,audioPeak:D,camera:[ye.x,ye.y,ye.z],yaw:Math.atan2(xe.x,xe.z),pitch:Math.asin(Math.max(-1,Math.min(1,xe.y))),device:ze.device};un.report($e),ee===2&&un.ready(),window.requestAnimationFrame(me)};ue("title"),window.requestAnimationFrame(me)}function LR(){const n=no.useRef(null),e=no.useRef(!1);return no.useEffect(()=>{e.current||!n.current||(e.current=!0,PR(MR,n.current))},[]),lv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}hx(document.getElementById("root")).render(lv.jsx(LR,{}));
