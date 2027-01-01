(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var yv={exports:{}},wu={},Mv={exports:{}},rt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var el=Symbol.for("react.element"),Ny=Symbol.for("react.portal"),Dy=Symbol.for("react.fragment"),Uy=Symbol.for("react.strict_mode"),zy=Symbol.for("react.profiler"),Fy=Symbol.for("react.provider"),Oy=Symbol.for("react.context"),ky=Symbol.for("react.forward_ref"),By=Symbol.for("react.suspense"),Hy=Symbol.for("react.memo"),Gy=Symbol.for("react.lazy"),Im=Symbol.iterator;function Vy(n){return n===null||typeof n!="object"?null:(n=Im&&n[Im]||n["@@iterator"],typeof n=="function"?n:null)}var Sv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},wv=Object.assign,Ev={};function Pa(n,e,t){this.props=n,this.context=e,this.refs=Ev,this.updater=t||Sv}Pa.prototype.isReactComponent={};Pa.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Pa.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Tv(){}Tv.prototype=Pa.prototype;function np(n,e,t){this.props=n,this.context=e,this.refs=Ev,this.updater=t||Sv}var ip=np.prototype=new Tv;ip.constructor=np;wv(ip,Pa.prototype);ip.isPureReactComponent=!0;var Nm=Array.isArray,Av=Object.prototype.hasOwnProperty,rp={current:null},bv={key:!0,ref:!0,__self:!0,__source:!0};function Rv(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Av.call(e,i)&&!bv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:el,type:n,key:s,ref:a,props:r,_owner:rp.current}}function Wy(n,e){return{$$typeof:el,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function sp(n){return typeof n=="object"&&n!==null&&n.$$typeof===el}function Xy(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Dm=/\/+/g;function Yu(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Xy(""+n.key):e.toString(36)}function mc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case el:case Ny:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+Yu(a,0):i,Nm(r)?(t="",n!=null&&(t=n.replace(Dm,"$&/")+"/"),mc(r,e,t,"",function(c){return c})):r!=null&&(sp(r)&&(r=Wy(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Dm,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Nm(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+Yu(s,o);a+=mc(s,e,t,l,r)}else if(l=Vy(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+Yu(s,o++),a+=mc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function hl(n,e,t){if(n==null)return n;var i=[],r=0;return mc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function Yy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Hn={current:null},gc={transition:null},qy={ReactCurrentDispatcher:Hn,ReactCurrentBatchConfig:gc,ReactCurrentOwner:rp};function Cv(){throw Error("act(...) is not supported in production builds of React.")}rt.Children={map:hl,forEach:function(n,e,t){hl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return hl(n,function(){e++}),e},toArray:function(n){return hl(n,function(e){return e})||[]},only:function(n){if(!sp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};rt.Component=Pa;rt.Fragment=Dy;rt.Profiler=zy;rt.PureComponent=np;rt.StrictMode=Uy;rt.Suspense=By;rt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=qy;rt.act=Cv;rt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=wv({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=rp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)Av.call(e,l)&&!bv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:el,type:n.type,key:r,ref:s,props:i,_owner:a}};rt.createContext=function(n){return n={$$typeof:Oy,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Fy,_context:n},n.Consumer=n};rt.createElement=Rv;rt.createFactory=function(n){var e=Rv.bind(null,n);return e.type=n,e};rt.createRef=function(){return{current:null}};rt.forwardRef=function(n){return{$$typeof:ky,render:n}};rt.isValidElement=sp;rt.lazy=function(n){return{$$typeof:Gy,_payload:{_status:-1,_result:n},_init:Yy}};rt.memo=function(n,e){return{$$typeof:Hy,type:n,compare:e===void 0?null:e}};rt.startTransition=function(n){var e=gc.transition;gc.transition={};try{n()}finally{gc.transition=e}};rt.unstable_act=Cv;rt.useCallback=function(n,e){return Hn.current.useCallback(n,e)};rt.useContext=function(n){return Hn.current.useContext(n)};rt.useDebugValue=function(){};rt.useDeferredValue=function(n){return Hn.current.useDeferredValue(n)};rt.useEffect=function(n,e){return Hn.current.useEffect(n,e)};rt.useId=function(){return Hn.current.useId()};rt.useImperativeHandle=function(n,e,t){return Hn.current.useImperativeHandle(n,e,t)};rt.useInsertionEffect=function(n,e){return Hn.current.useInsertionEffect(n,e)};rt.useLayoutEffect=function(n,e){return Hn.current.useLayoutEffect(n,e)};rt.useMemo=function(n,e){return Hn.current.useMemo(n,e)};rt.useReducer=function(n,e,t){return Hn.current.useReducer(n,e,t)};rt.useRef=function(n){return Hn.current.useRef(n)};rt.useState=function(n){return Hn.current.useState(n)};rt.useSyncExternalStore=function(n,e,t){return Hn.current.useSyncExternalStore(n,e,t)};rt.useTransition=function(){return Hn.current.useTransition()};rt.version="18.3.1";Mv.exports=rt;var fo=Mv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $y=fo,Ky=Symbol.for("react.element"),Zy=Symbol.for("react.fragment"),Jy=Object.prototype.hasOwnProperty,Qy=$y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,jy={key:!0,ref:!0,__self:!0,__source:!0};function Pv(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)Jy.call(e,i)&&!jy.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Ky,type:n,key:s,ref:a,props:r,_owner:Qy.current}}wu.Fragment=Zy;wu.jsx=Pv;wu.jsxs=Pv;yv.exports=wu;var Lv=yv.exports;const vc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},eM="arcade-sdk",tM="arcade-host",Iv=2,pf=/^[a-z][a-z0-9-]{1,23}$/,Nv=4096;let _c={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:vc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Um=!1,mf=new Set,gf="",vf=null,po=!1,_f=null,ro=!1,xc="",so=null;function ss(n){window.parent!==window&&window.parent.postMessage({ns:eM,v:Iv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==tM||e.v!==Iv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(mf=new Set(e.owned.filter(t=>typeof t=="string"&&pf.test(t))),typeof e.saved=="string"&&e.saved.length<=Nv&&(gf=e.saved),ro=e.store===!0,xc=typeof e.coin=="string"&&pf.test(e.coin)?e.coin:"",so==null||so(),so=null):e.type==="continue"&&po&&vf?(po=!1,vf()):e.type==="pause"&&_f&&_f())});function nM(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);so=()=>{window.clearTimeout(t),e()},ss({type:"hello"})})}const xn={ready(){Um||(Um=!0,ss({type:"ready"}))},gameplayStart(){po=!1,ss({type:"gameplayStart"})},gameOver(n,e){po=!e,ss({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){_c=n},owns(n){return mf.has(n)},setOwnedForPreview(n){mf=new Set(n.filter(e=>pf.test(e)))},onContinue(n){vf=n},onPause(n){_f=n},hasStore(){return ro},hasContinue(){return ro&&xc!==""},openStore(){ro&&ss({type:"store"})},offerContinue(){ro&&xc&&po&&ss({type:"store",item:xc})},loadSaved(){return gf},save(n){n.length>Nv||(gf=n,ss({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({..._c,stats:{..._c.stats},camera:[..._c.camera]}),writable:!1,configurable:!1});var Dv={exports:{}},ui={},Uv={exports:{}},zv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(F,O){var k=F.length;F.push(O);e:for(;0<k;){var X=k-1>>>1,ee=F[X];if(0<r(ee,O))F[X]=O,F[k]=ee,k=X;else break e}}function t(F){return F.length===0?null:F[0]}function i(F){if(F.length===0)return null;var O=F[0],k=F.pop();if(k!==O){F[0]=k;e:for(var X=0,ee=F.length,ne=ee>>>1;X<ne;){var K=2*(X+1)-1,ie=F[K],oe=K+1,me=F[oe];if(0>r(ie,k))oe<ee&&0>r(me,ie)?(F[X]=me,F[oe]=k,X=oe):(F[X]=ie,F[K]=k,X=K);else if(oe<ee&&0>r(me,k))F[X]=me,F[oe]=k,X=oe;else break e}}return O}function r(F,O){var k=F.sortIndex-O.sortIndex;return k!==0?k:F.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],c=[],u=1,h=null,p=3,f=!1,m=!1,S=!1,_=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,g=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(F){for(var O=t(c);O!==null;){if(O.callback===null)i(c);else if(O.startTime<=F)i(c),O.sortIndex=O.expirationTime,e(l,O);else break;O=t(c)}}function y(F){if(S=!1,x(F),!m)if(t(l)!==null)m=!0,H(T);else{var O=t(c);O!==null&&N(y,O.startTime-F)}}function T(F,O){m=!1,S&&(S=!1,d(w),w=-1),f=!0;var k=p;try{for(x(O),h=t(l);h!==null&&(!(h.expirationTime>O)||F&&!L());){var X=h.callback;if(typeof X=="function"){h.callback=null,p=h.priorityLevel;var ee=X(h.expirationTime<=O);O=n.unstable_now(),typeof ee=="function"?h.callback=ee:h===t(l)&&i(l),x(O)}else i(l);h=t(l)}if(h!==null)var ne=!0;else{var K=t(c);K!==null&&N(y,K.startTime-O),ne=!1}return ne}finally{h=null,p=k,f=!1}}var M=!1,v=null,w=-1,P=5,b=-1;function L(){return!(n.unstable_now()-b<P)}function I(){if(v!==null){var F=n.unstable_now();b=F;var O=!0;try{O=v(!0,F)}finally{O?A():(M=!1,v=null)}}else M=!1}var A;if(typeof g=="function")A=function(){g(I)};else if(typeof MessageChannel<"u"){var R=new MessageChannel,D=R.port2;R.port1.onmessage=I,A=function(){D.postMessage(null)}}else A=function(){_(I,0)};function H(F){v=F,M||(M=!0,A())}function N(F,O){w=_(function(){F(n.unstable_now())},O)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(F){F.callback=null},n.unstable_continueExecution=function(){m||f||(m=!0,H(T))},n.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<F?Math.floor(1e3/F):5},n.unstable_getCurrentPriorityLevel=function(){return p},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(F){switch(p){case 1:case 2:case 3:var O=3;break;default:O=p}var k=p;p=O;try{return F()}finally{p=k}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(F,O){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var k=p;p=F;try{return O()}finally{p=k}},n.unstable_scheduleCallback=function(F,O,k){var X=n.unstable_now();switch(typeof k=="object"&&k!==null?(k=k.delay,k=typeof k=="number"&&0<k?X+k:X):k=X,F){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=k+ee,F={id:u++,callback:O,priorityLevel:F,startTime:k,expirationTime:ee,sortIndex:-1},k>X?(F.sortIndex=k,e(c,F),t(l)===null&&F===t(c)&&(S?(d(w),w=-1):S=!0,N(y,k-X))):(F.sortIndex=ee,e(l,F),m||f||(m=!0,H(T))),F},n.unstable_shouldYield=L,n.unstable_wrapCallback=function(F){var O=p;return function(){var k=p;p=O;try{return F.apply(this,arguments)}finally{p=k}}}})(zv);Uv.exports=zv;var iM=Uv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rM=fo,ci=iM;function Me(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Fv=new Set,Ro={};function Ss(n,e){va(n,e),va(n+"Capture",e)}function va(n,e){for(Ro[n]=e,n=0;n<e.length;n++)Fv.add(e[n])}var hr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),xf=Object.prototype.hasOwnProperty,sM=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,zm={},Fm={};function aM(n){return xf.call(Fm,n)?!0:xf.call(zm,n)?!1:sM.test(n)?Fm[n]=!0:(zm[n]=!0,!1)}function oM(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function lM(n,e,t,i){if(e===null||typeof e>"u"||oM(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Gn(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var mn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){mn[n]=new Gn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];mn[e]=new Gn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){mn[n]=new Gn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){mn[n]=new Gn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){mn[n]=new Gn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){mn[n]=new Gn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){mn[n]=new Gn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){mn[n]=new Gn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){mn[n]=new Gn(n,5,!1,n.toLowerCase(),null,!1,!1)});var ap=/[\-:]([a-z])/g;function op(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(ap,op);mn[e]=new Gn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(ap,op);mn[e]=new Gn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(ap,op);mn[e]=new Gn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){mn[n]=new Gn(n,1,!1,n.toLowerCase(),null,!1,!1)});mn.xlinkHref=new Gn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){mn[n]=new Gn(n,1,!1,n.toLowerCase(),null,!0,!0)});function lp(n,e,t,i){var r=mn.hasOwnProperty(e)?mn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(lM(e,t,r,i)&&(t=null),i||r===null?aM(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var mr=rM.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,fl=Symbol.for("react.element"),Zs=Symbol.for("react.portal"),Js=Symbol.for("react.fragment"),cp=Symbol.for("react.strict_mode"),yf=Symbol.for("react.profiler"),Ov=Symbol.for("react.provider"),kv=Symbol.for("react.context"),up=Symbol.for("react.forward_ref"),Mf=Symbol.for("react.suspense"),Sf=Symbol.for("react.suspense_list"),hp=Symbol.for("react.memo"),Tr=Symbol.for("react.lazy"),Bv=Symbol.for("react.offscreen"),Om=Symbol.iterator;function Fa(n){return n===null||typeof n!="object"?null:(n=Om&&n[Om]||n["@@iterator"],typeof n=="function"?n:null)}var Gt=Object.assign,qu;function ao(n){if(qu===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);qu=e&&e[1]||""}return`
`+qu+n}var $u=!1;function Ku(n,e){if(!n||$u)return"";$u=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{$u=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ao(n):""}function cM(n){switch(n.tag){case 5:return ao(n.type);case 16:return ao("Lazy");case 13:return ao("Suspense");case 19:return ao("SuspenseList");case 0:case 2:case 15:return n=Ku(n.type,!1),n;case 11:return n=Ku(n.type.render,!1),n;case 1:return n=Ku(n.type,!0),n;default:return""}}function wf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Js:return"Fragment";case Zs:return"Portal";case yf:return"Profiler";case cp:return"StrictMode";case Mf:return"Suspense";case Sf:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case kv:return(n.displayName||"Context")+".Consumer";case Ov:return(n._context.displayName||"Context")+".Provider";case up:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case hp:return e=n.displayName||null,e!==null?e:wf(n.type)||"Memo";case Tr:e=n._payload,n=n._init;try{return wf(n(e))}catch{}}return null}function uM(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return wf(e);case 8:return e===cp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Vr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Hv(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function hM(n){var e=Hv(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function dl(n){n._valueTracker||(n._valueTracker=hM(n))}function Gv(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=Hv(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function kc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function Ef(n,e){var t=e.checked;return Gt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function km(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Vr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Vv(n,e){e=e.checked,e!=null&&lp(n,"checked",e,!1)}function Tf(n,e){Vv(n,e);var t=Vr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Af(n,e.type,t):e.hasOwnProperty("defaultValue")&&Af(n,e.type,Vr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Bm(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Af(n,e,t){(e!=="number"||kc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var oo=Array.isArray;function ca(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Vr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function bf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Me(91));return Gt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Hm(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(Me(92));if(oo(t)){if(1<t.length)throw Error(Me(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Vr(t)}}function Wv(n,e){var t=Vr(e.value),i=Vr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Gm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function Xv(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Rf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?Xv(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var pl,Yv=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(pl=pl||document.createElement("div"),pl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=pl.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Co(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var mo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},fM=["Webkit","ms","Moz","O"];Object.keys(mo).forEach(function(n){fM.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),mo[e]=mo[n]})});function qv(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||mo.hasOwnProperty(n)&&mo[n]?(""+e).trim():e+"px"}function $v(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=qv(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var dM=Gt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Cf(n,e){if(e){if(dM[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Me(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Me(62))}}function Pf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Lf=null;function fp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var If=null,ua=null,ha=null;function Vm(n){if(n=il(n)){if(typeof If!="function")throw Error(Me(280));var e=n.stateNode;e&&(e=Ru(e),If(n.stateNode,n.type,e))}}function Kv(n){ua?ha?ha.push(n):ha=[n]:ua=n}function Zv(){if(ua){var n=ua,e=ha;if(ha=ua=null,Vm(n),e)for(n=0;n<e.length;n++)Vm(e[n])}}function Jv(n,e){return n(e)}function Qv(){}var Zu=!1;function jv(n,e,t){if(Zu)return n(e,t);Zu=!0;try{return Jv(n,e,t)}finally{Zu=!1,(ua!==null||ha!==null)&&(Qv(),Zv())}}function Po(n,e){var t=n.stateNode;if(t===null)return null;var i=Ru(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(Me(231,e,typeof t));return t}var Nf=!1;if(hr)try{var Oa={};Object.defineProperty(Oa,"passive",{get:function(){Nf=!0}}),window.addEventListener("test",Oa,Oa),window.removeEventListener("test",Oa,Oa)}catch{Nf=!1}function pM(n,e,t,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var go=!1,Bc=null,Hc=!1,Df=null,mM={onError:function(n){go=!0,Bc=n}};function gM(n,e,t,i,r,s,a,o,l){go=!1,Bc=null,pM.apply(mM,arguments)}function vM(n,e,t,i,r,s,a,o,l){if(gM.apply(this,arguments),go){if(go){var c=Bc;go=!1,Bc=null}else throw Error(Me(198));Hc||(Hc=!0,Df=c)}}function ws(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function e_(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Wm(n){if(ws(n)!==n)throw Error(Me(188))}function _M(n){var e=n.alternate;if(!e){if(e=ws(n),e===null)throw Error(Me(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return Wm(r),n;if(s===i)return Wm(r),e;s=s.sibling}throw Error(Me(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(Me(189))}}if(t.alternate!==i)throw Error(Me(190))}if(t.tag!==3)throw Error(Me(188));return t.stateNode.current===t?n:e}function t_(n){return n=_M(n),n!==null?n_(n):null}function n_(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=n_(n);if(e!==null)return e;n=n.sibling}return null}var i_=ci.unstable_scheduleCallback,Xm=ci.unstable_cancelCallback,xM=ci.unstable_shouldYield,yM=ci.unstable_requestPaint,qt=ci.unstable_now,MM=ci.unstable_getCurrentPriorityLevel,dp=ci.unstable_ImmediatePriority,r_=ci.unstable_UserBlockingPriority,Gc=ci.unstable_NormalPriority,SM=ci.unstable_LowPriority,s_=ci.unstable_IdlePriority,Eu=null,qi=null;function wM(n){if(qi&&typeof qi.onCommitFiberRoot=="function")try{qi.onCommitFiberRoot(Eu,n,void 0,(n.current.flags&128)===128)}catch{}}var Ii=Math.clz32?Math.clz32:AM,EM=Math.log,TM=Math.LN2;function AM(n){return n>>>=0,n===0?32:31-(EM(n)/TM|0)|0}var ml=64,gl=4194304;function lo(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Vc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=lo(o):(s&=a,s!==0&&(i=lo(s)))}else a=t&~r,a!==0?i=lo(a):s!==0&&(i=lo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Ii(e),r=1<<t,i|=n[t],e&=~r;return i}function bM(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function RM(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-Ii(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=bM(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function Uf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function a_(){var n=ml;return ml<<=1,!(ml&4194240)&&(ml=64),n}function Ju(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function tl(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Ii(e),n[e]=t}function CM(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Ii(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function pp(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Ii(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var yt=0;function o_(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var l_,mp,c_,u_,h_,zf=!1,vl=[],Ur=null,zr=null,Fr=null,Lo=new Map,Io=new Map,Rr=[],PM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ym(n,e){switch(n){case"focusin":case"focusout":Ur=null;break;case"dragenter":case"dragleave":zr=null;break;case"mouseover":case"mouseout":Fr=null;break;case"pointerover":case"pointerout":Lo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Io.delete(e.pointerId)}}function ka(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=il(e),e!==null&&mp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function LM(n,e,t,i,r){switch(e){case"focusin":return Ur=ka(Ur,n,e,t,i,r),!0;case"dragenter":return zr=ka(zr,n,e,t,i,r),!0;case"mouseover":return Fr=ka(Fr,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Lo.set(s,ka(Lo.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Io.set(s,ka(Io.get(s)||null,n,e,t,i,r)),!0}return!1}function f_(n){var e=cs(n.target);if(e!==null){var t=ws(e);if(t!==null){if(e=t.tag,e===13){if(e=e_(t),e!==null){n.blockedOn=e,h_(n.priority,function(){c_(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function yc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Ff(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Lf=i,t.target.dispatchEvent(i),Lf=null}else return e=il(t),e!==null&&mp(e),n.blockedOn=t,!1;e.shift()}return!0}function qm(n,e,t){yc(n)&&t.delete(e)}function IM(){zf=!1,Ur!==null&&yc(Ur)&&(Ur=null),zr!==null&&yc(zr)&&(zr=null),Fr!==null&&yc(Fr)&&(Fr=null),Lo.forEach(qm),Io.forEach(qm)}function Ba(n,e){n.blockedOn===e&&(n.blockedOn=null,zf||(zf=!0,ci.unstable_scheduleCallback(ci.unstable_NormalPriority,IM)))}function No(n){function e(r){return Ba(r,n)}if(0<vl.length){Ba(vl[0],n);for(var t=1;t<vl.length;t++){var i=vl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Ur!==null&&Ba(Ur,n),zr!==null&&Ba(zr,n),Fr!==null&&Ba(Fr,n),Lo.forEach(e),Io.forEach(e),t=0;t<Rr.length;t++)i=Rr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Rr.length&&(t=Rr[0],t.blockedOn===null);)f_(t),t.blockedOn===null&&Rr.shift()}var fa=mr.ReactCurrentBatchConfig,Wc=!0;function NM(n,e,t,i){var r=yt,s=fa.transition;fa.transition=null;try{yt=1,gp(n,e,t,i)}finally{yt=r,fa.transition=s}}function DM(n,e,t,i){var r=yt,s=fa.transition;fa.transition=null;try{yt=4,gp(n,e,t,i)}finally{yt=r,fa.transition=s}}function gp(n,e,t,i){if(Wc){var r=Ff(n,e,t,i);if(r===null)oh(n,e,i,Xc,t),Ym(n,i);else if(LM(r,n,e,t,i))i.stopPropagation();else if(Ym(n,i),e&4&&-1<PM.indexOf(n)){for(;r!==null;){var s=il(r);if(s!==null&&l_(s),s=Ff(n,e,t,i),s===null&&oh(n,e,i,Xc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else oh(n,e,i,null,t)}}var Xc=null;function Ff(n,e,t,i){if(Xc=null,n=fp(i),n=cs(n),n!==null)if(e=ws(n),e===null)n=null;else if(t=e.tag,t===13){if(n=e_(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Xc=n,null}function d_(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(MM()){case dp:return 1;case r_:return 4;case Gc:case SM:return 16;case s_:return 536870912;default:return 16}default:return 16}}var Lr=null,vp=null,Mc=null;function p_(){if(Mc)return Mc;var n,e=vp,t=e.length,i,r="value"in Lr?Lr.value:Lr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Mc=r.slice(n,1<i?1-i:void 0)}function Sc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function _l(){return!0}function $m(){return!1}function hi(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?_l:$m,this.isPropagationStopped=$m,this}return Gt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=_l)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=_l)},persist:function(){},isPersistent:_l}),e}var La={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_p=hi(La),nl=Gt({},La,{view:0,detail:0}),UM=hi(nl),Qu,ju,Ha,Tu=Gt({},nl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xp,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ha&&(Ha&&n.type==="mousemove"?(Qu=n.screenX-Ha.screenX,ju=n.screenY-Ha.screenY):ju=Qu=0,Ha=n),Qu)},movementY:function(n){return"movementY"in n?n.movementY:ju}}),Km=hi(Tu),zM=Gt({},Tu,{dataTransfer:0}),FM=hi(zM),OM=Gt({},nl,{relatedTarget:0}),eh=hi(OM),kM=Gt({},La,{animationName:0,elapsedTime:0,pseudoElement:0}),BM=hi(kM),HM=Gt({},La,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),GM=hi(HM),VM=Gt({},La,{data:0}),Zm=hi(VM),WM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},XM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},YM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=YM[n])?!!e[n]:!1}function xp(){return qM}var $M=Gt({},nl,{key:function(n){if(n.key){var e=WM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Sc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?XM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xp,charCode:function(n){return n.type==="keypress"?Sc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Sc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),KM=hi($M),ZM=Gt({},Tu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jm=hi(ZM),JM=Gt({},nl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xp}),QM=hi(JM),jM=Gt({},La,{propertyName:0,elapsedTime:0,pseudoElement:0}),e1=hi(jM),t1=Gt({},Tu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),n1=hi(t1),i1=[9,13,27,32],yp=hr&&"CompositionEvent"in window,vo=null;hr&&"documentMode"in document&&(vo=document.documentMode);var r1=hr&&"TextEvent"in window&&!vo,m_=hr&&(!yp||vo&&8<vo&&11>=vo),Qm=" ",jm=!1;function g_(n,e){switch(n){case"keyup":return i1.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function v_(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Qs=!1;function s1(n,e){switch(n){case"compositionend":return v_(e);case"keypress":return e.which!==32?null:(jm=!0,Qm);case"textInput":return n=e.data,n===Qm&&jm?null:n;default:return null}}function a1(n,e){if(Qs)return n==="compositionend"||!yp&&g_(n,e)?(n=p_(),Mc=vp=Lr=null,Qs=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return m_&&e.locale!=="ko"?null:e.data;default:return null}}var o1={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function e0(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!o1[n.type]:e==="textarea"}function __(n,e,t,i){Kv(i),e=Yc(e,"onChange"),0<e.length&&(t=new _p("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var _o=null,Do=null;function l1(n){C_(n,0)}function Au(n){var e=ta(n);if(Gv(e))return n}function c1(n,e){if(n==="change")return e}var x_=!1;if(hr){var th;if(hr){var nh="oninput"in document;if(!nh){var t0=document.createElement("div");t0.setAttribute("oninput","return;"),nh=typeof t0.oninput=="function"}th=nh}else th=!1;x_=th&&(!document.documentMode||9<document.documentMode)}function n0(){_o&&(_o.detachEvent("onpropertychange",y_),Do=_o=null)}function y_(n){if(n.propertyName==="value"&&Au(Do)){var e=[];__(e,Do,n,fp(n)),jv(l1,e)}}function u1(n,e,t){n==="focusin"?(n0(),_o=e,Do=t,_o.attachEvent("onpropertychange",y_)):n==="focusout"&&n0()}function h1(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Au(Do)}function f1(n,e){if(n==="click")return Au(e)}function d1(n,e){if(n==="input"||n==="change")return Au(e)}function p1(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var Di=typeof Object.is=="function"?Object.is:p1;function Uo(n,e){if(Di(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!xf.call(e,r)||!Di(n[r],e[r]))return!1}return!0}function i0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function r0(n,e){var t=i0(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=i0(t)}}function M_(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?M_(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function S_(){for(var n=window,e=kc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=kc(n.document)}return e}function Mp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function m1(n){var e=S_(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&M_(t.ownerDocument.documentElement,t)){if(i!==null&&Mp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=r0(t,s);var a=r0(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var g1=hr&&"documentMode"in document&&11>=document.documentMode,js=null,Of=null,xo=null,kf=!1;function s0(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;kf||js==null||js!==kc(i)||(i=js,"selectionStart"in i&&Mp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),xo&&Uo(xo,i)||(xo=i,i=Yc(Of,"onSelect"),0<i.length&&(e=new _p("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=js)))}function xl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var ea={animationend:xl("Animation","AnimationEnd"),animationiteration:xl("Animation","AnimationIteration"),animationstart:xl("Animation","AnimationStart"),transitionend:xl("Transition","TransitionEnd")},ih={},w_={};hr&&(w_=document.createElement("div").style,"AnimationEvent"in window||(delete ea.animationend.animation,delete ea.animationiteration.animation,delete ea.animationstart.animation),"TransitionEvent"in window||delete ea.transitionend.transition);function bu(n){if(ih[n])return ih[n];if(!ea[n])return n;var e=ea[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in w_)return ih[n]=e[t];return n}var E_=bu("animationend"),T_=bu("animationiteration"),A_=bu("animationstart"),b_=bu("transitionend"),R_=new Map,a0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function qr(n,e){R_.set(n,e),Ss(e,[n])}for(var rh=0;rh<a0.length;rh++){var sh=a0[rh],v1=sh.toLowerCase(),_1=sh[0].toUpperCase()+sh.slice(1);qr(v1,"on"+_1)}qr(E_,"onAnimationEnd");qr(T_,"onAnimationIteration");qr(A_,"onAnimationStart");qr("dblclick","onDoubleClick");qr("focusin","onFocus");qr("focusout","onBlur");qr(b_,"onTransitionEnd");va("onMouseEnter",["mouseout","mouseover"]);va("onMouseLeave",["mouseout","mouseover"]);va("onPointerEnter",["pointerout","pointerover"]);va("onPointerLeave",["pointerout","pointerover"]);Ss("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ss("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ss("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ss("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ss("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ss("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var co="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),x1=new Set("cancel close invalid load scroll toggle".split(" ").concat(co));function o0(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,vM(i,e,void 0,n),n.currentTarget=null}function C_(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;o0(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;o0(r,o,c),s=l}}}if(Hc)throw n=Df,Hc=!1,Df=null,n}function Ct(n,e){var t=e[Wf];t===void 0&&(t=e[Wf]=new Set);var i=n+"__bubble";t.has(i)||(P_(e,n,2,!1),t.add(i))}function ah(n,e,t){var i=0;e&&(i|=4),P_(t,n,i,e)}var yl="_reactListening"+Math.random().toString(36).slice(2);function zo(n){if(!n[yl]){n[yl]=!0,Fv.forEach(function(t){t!=="selectionchange"&&(x1.has(t)||ah(t,!1,n),ah(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[yl]||(e[yl]=!0,ah("selectionchange",!1,e))}}function P_(n,e,t,i){switch(d_(e)){case 1:var r=NM;break;case 4:r=DM;break;default:r=gp}t=r.bind(null,e,t,n),r=void 0,!Nf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function oh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=cs(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}jv(function(){var c=s,u=fp(t),h=[];e:{var p=R_.get(n);if(p!==void 0){var f=_p,m=n;switch(n){case"keypress":if(Sc(t)===0)break e;case"keydown":case"keyup":f=KM;break;case"focusin":m="focus",f=eh;break;case"focusout":m="blur",f=eh;break;case"beforeblur":case"afterblur":f=eh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Km;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=FM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=QM;break;case E_:case T_:case A_:f=BM;break;case b_:f=e1;break;case"scroll":f=UM;break;case"wheel":f=n1;break;case"copy":case"cut":case"paste":f=GM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Jm}var S=(e&4)!==0,_=!S&&n==="scroll",d=S?p!==null?p+"Capture":null:p;S=[];for(var g=c,x;g!==null;){x=g;var y=x.stateNode;if(x.tag===5&&y!==null&&(x=y,d!==null&&(y=Po(g,d),y!=null&&S.push(Fo(g,y,x)))),_)break;g=g.return}0<S.length&&(p=new f(p,m,null,t,u),h.push({event:p,listeners:S}))}}if(!(e&7)){e:{if(p=n==="mouseover"||n==="pointerover",f=n==="mouseout"||n==="pointerout",p&&t!==Lf&&(m=t.relatedTarget||t.fromElement)&&(cs(m)||m[fr]))break e;if((f||p)&&(p=u.window===u?u:(p=u.ownerDocument)?p.defaultView||p.parentWindow:window,f?(m=t.relatedTarget||t.toElement,f=c,m=m?cs(m):null,m!==null&&(_=ws(m),m!==_||m.tag!==5&&m.tag!==6)&&(m=null)):(f=null,m=c),f!==m)){if(S=Km,y="onMouseLeave",d="onMouseEnter",g="mouse",(n==="pointerout"||n==="pointerover")&&(S=Jm,y="onPointerLeave",d="onPointerEnter",g="pointer"),_=f==null?p:ta(f),x=m==null?p:ta(m),p=new S(y,g+"leave",f,t,u),p.target=_,p.relatedTarget=x,y=null,cs(u)===c&&(S=new S(d,g+"enter",m,t,u),S.target=x,S.relatedTarget=_,y=S),_=y,f&&m)t:{for(S=f,d=m,g=0,x=S;x;x=Ls(x))g++;for(x=0,y=d;y;y=Ls(y))x++;for(;0<g-x;)S=Ls(S),g--;for(;0<x-g;)d=Ls(d),x--;for(;g--;){if(S===d||d!==null&&S===d.alternate)break t;S=Ls(S),d=Ls(d)}S=null}else S=null;f!==null&&l0(h,p,f,S,!1),m!==null&&_!==null&&l0(h,_,m,S,!0)}}e:{if(p=c?ta(c):window,f=p.nodeName&&p.nodeName.toLowerCase(),f==="select"||f==="input"&&p.type==="file")var T=c1;else if(e0(p))if(x_)T=d1;else{T=h1;var M=u1}else(f=p.nodeName)&&f.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(T=f1);if(T&&(T=T(n,c))){__(h,T,t,u);break e}M&&M(n,p,c),n==="focusout"&&(M=p._wrapperState)&&M.controlled&&p.type==="number"&&Af(p,"number",p.value)}switch(M=c?ta(c):window,n){case"focusin":(e0(M)||M.contentEditable==="true")&&(js=M,Of=c,xo=null);break;case"focusout":xo=Of=js=null;break;case"mousedown":kf=!0;break;case"contextmenu":case"mouseup":case"dragend":kf=!1,s0(h,t,u);break;case"selectionchange":if(g1)break;case"keydown":case"keyup":s0(h,t,u)}var v;if(yp)e:{switch(n){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else Qs?g_(n,t)&&(w="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(w="onCompositionStart");w&&(m_&&t.locale!=="ko"&&(Qs||w!=="onCompositionStart"?w==="onCompositionEnd"&&Qs&&(v=p_()):(Lr=u,vp="value"in Lr?Lr.value:Lr.textContent,Qs=!0)),M=Yc(c,w),0<M.length&&(w=new Zm(w,n,null,t,u),h.push({event:w,listeners:M}),v?w.data=v:(v=v_(t),v!==null&&(w.data=v)))),(v=r1?s1(n,t):a1(n,t))&&(c=Yc(c,"onBeforeInput"),0<c.length&&(u=new Zm("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=v))}C_(h,e)})}function Fo(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Yc(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Po(n,t),s!=null&&i.unshift(Fo(n,s,r)),s=Po(n,e),s!=null&&i.push(Fo(n,s,r))),n=n.return}return i}function Ls(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function l0(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=Po(t,s),l!=null&&a.unshift(Fo(t,l,o))):r||(l=Po(t,s),l!=null&&a.push(Fo(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var y1=/\r\n?/g,M1=/\u0000|\uFFFD/g;function c0(n){return(typeof n=="string"?n:""+n).replace(y1,`
`).replace(M1,"")}function Ml(n,e,t){if(e=c0(e),c0(n)!==e&&t)throw Error(Me(425))}function qc(){}var Bf=null,Hf=null;function Gf(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Vf=typeof setTimeout=="function"?setTimeout:void 0,S1=typeof clearTimeout=="function"?clearTimeout:void 0,u0=typeof Promise=="function"?Promise:void 0,w1=typeof queueMicrotask=="function"?queueMicrotask:typeof u0<"u"?function(n){return u0.resolve(null).then(n).catch(E1)}:Vf;function E1(n){setTimeout(function(){throw n})}function lh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),No(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);No(e)}function Or(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function h0(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Ia=Math.random().toString(36).slice(2),Vi="__reactFiber$"+Ia,Oo="__reactProps$"+Ia,fr="__reactContainer$"+Ia,Wf="__reactEvents$"+Ia,T1="__reactListeners$"+Ia,A1="__reactHandles$"+Ia;function cs(n){var e=n[Vi];if(e)return e;for(var t=n.parentNode;t;){if(e=t[fr]||t[Vi]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=h0(n);n!==null;){if(t=n[Vi])return t;n=h0(n)}return e}n=t,t=n.parentNode}return null}function il(n){return n=n[Vi]||n[fr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ta(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(Me(33))}function Ru(n){return n[Oo]||null}var Xf=[],na=-1;function $r(n){return{current:n}}function Pt(n){0>na||(n.current=Xf[na],Xf[na]=null,na--)}function bt(n,e){na++,Xf[na]=n.current,n.current=e}var Wr={},Pn=$r(Wr),Jn=$r(!1),ms=Wr;function _a(n,e){var t=n.type.contextTypes;if(!t)return Wr;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Qn(n){return n=n.childContextTypes,n!=null}function $c(){Pt(Jn),Pt(Pn)}function f0(n,e,t){if(Pn.current!==Wr)throw Error(Me(168));bt(Pn,e),bt(Jn,t)}function L_(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Me(108,uM(n)||"Unknown",r));return Gt({},t,i)}function Kc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Wr,ms=Pn.current,bt(Pn,n),bt(Jn,Jn.current),!0}function d0(n,e,t){var i=n.stateNode;if(!i)throw Error(Me(169));t?(n=L_(n,e,ms),i.__reactInternalMemoizedMergedChildContext=n,Pt(Jn),Pt(Pn),bt(Pn,n)):Pt(Jn),bt(Jn,t)}var ir=null,Cu=!1,ch=!1;function I_(n){ir===null?ir=[n]:ir.push(n)}function b1(n){Cu=!0,I_(n)}function Kr(){if(!ch&&ir!==null){ch=!0;var n=0,e=yt;try{var t=ir;for(yt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}ir=null,Cu=!1}catch(r){throw ir!==null&&(ir=ir.slice(n+1)),i_(dp,Kr),r}finally{yt=e,ch=!1}}return null}var ia=[],ra=0,Zc=null,Jc=0,pi=[],mi=0,gs=null,rr=1,sr="";function as(n,e){ia[ra++]=Jc,ia[ra++]=Zc,Zc=n,Jc=e}function N_(n,e,t){pi[mi++]=rr,pi[mi++]=sr,pi[mi++]=gs,gs=n;var i=rr;n=sr;var r=32-Ii(i)-1;i&=~(1<<r),t+=1;var s=32-Ii(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,rr=1<<32-Ii(e)+r|t<<r|i,sr=s+n}else rr=1<<s|t<<r|i,sr=n}function Sp(n){n.return!==null&&(as(n,1),N_(n,1,0))}function wp(n){for(;n===Zc;)Zc=ia[--ra],ia[ra]=null,Jc=ia[--ra],ia[ra]=null;for(;n===gs;)gs=pi[--mi],pi[mi]=null,sr=pi[--mi],pi[mi]=null,rr=pi[--mi],pi[mi]=null}var li=null,oi=null,Dt=!1,Ci=null;function D_(n,e){var t=vi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function p0(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,li=n,oi=Or(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,li=n,oi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=gs!==null?{id:rr,overflow:sr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=vi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,li=n,oi=null,!0):!1;default:return!1}}function Yf(n){return(n.mode&1)!==0&&(n.flags&128)===0}function qf(n){if(Dt){var e=oi;if(e){var t=e;if(!p0(n,e)){if(Yf(n))throw Error(Me(418));e=Or(t.nextSibling);var i=li;e&&p0(n,e)?D_(i,t):(n.flags=n.flags&-4097|2,Dt=!1,li=n)}}else{if(Yf(n))throw Error(Me(418));n.flags=n.flags&-4097|2,Dt=!1,li=n}}}function m0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;li=n}function Sl(n){if(n!==li)return!1;if(!Dt)return m0(n),Dt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Gf(n.type,n.memoizedProps)),e&&(e=oi)){if(Yf(n))throw U_(),Error(Me(418));for(;e;)D_(n,e),e=Or(e.nextSibling)}if(m0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(Me(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){oi=Or(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}oi=null}}else oi=li?Or(n.stateNode.nextSibling):null;return!0}function U_(){for(var n=oi;n;)n=Or(n.nextSibling)}function xa(){oi=li=null,Dt=!1}function Ep(n){Ci===null?Ci=[n]:Ci.push(n)}var R1=mr.ReactCurrentBatchConfig;function Ga(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(Me(309));var i=t.stateNode}if(!i)throw Error(Me(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(Me(284));if(!t._owner)throw Error(Me(290,n))}return n}function wl(n,e){throw n=Object.prototype.toString.call(e),Error(Me(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function g0(n){var e=n._init;return e(n._payload)}function z_(n){function e(d,g){if(n){var x=d.deletions;x===null?(d.deletions=[g],d.flags|=16):x.push(g)}}function t(d,g){if(!n)return null;for(;g!==null;)e(d,g),g=g.sibling;return null}function i(d,g){for(d=new Map;g!==null;)g.key!==null?d.set(g.key,g):d.set(g.index,g),g=g.sibling;return d}function r(d,g){return d=Gr(d,g),d.index=0,d.sibling=null,d}function s(d,g,x){return d.index=x,n?(x=d.alternate,x!==null?(x=x.index,x<g?(d.flags|=2,g):x):(d.flags|=2,g)):(d.flags|=1048576,g)}function a(d){return n&&d.alternate===null&&(d.flags|=2),d}function o(d,g,x,y){return g===null||g.tag!==6?(g=gh(x,d.mode,y),g.return=d,g):(g=r(g,x),g.return=d,g)}function l(d,g,x,y){var T=x.type;return T===Js?u(d,g,x.props.children,y,x.key):g!==null&&(g.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Tr&&g0(T)===g.type)?(y=r(g,x.props),y.ref=Ga(d,g,x),y.return=d,y):(y=Cc(x.type,x.key,x.props,null,d.mode,y),y.ref=Ga(d,g,x),y.return=d,y)}function c(d,g,x,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==x.containerInfo||g.stateNode.implementation!==x.implementation?(g=vh(x,d.mode,y),g.return=d,g):(g=r(g,x.children||[]),g.return=d,g)}function u(d,g,x,y,T){return g===null||g.tag!==7?(g=ds(x,d.mode,y,T),g.return=d,g):(g=r(g,x),g.return=d,g)}function h(d,g,x){if(typeof g=="string"&&g!==""||typeof g=="number")return g=gh(""+g,d.mode,x),g.return=d,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case fl:return x=Cc(g.type,g.key,g.props,null,d.mode,x),x.ref=Ga(d,null,g),x.return=d,x;case Zs:return g=vh(g,d.mode,x),g.return=d,g;case Tr:var y=g._init;return h(d,y(g._payload),x)}if(oo(g)||Fa(g))return g=ds(g,d.mode,x,null),g.return=d,g;wl(d,g)}return null}function p(d,g,x,y){var T=g!==null?g.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return T!==null?null:o(d,g,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case fl:return x.key===T?l(d,g,x,y):null;case Zs:return x.key===T?c(d,g,x,y):null;case Tr:return T=x._init,p(d,g,T(x._payload),y)}if(oo(x)||Fa(x))return T!==null?null:u(d,g,x,y,null);wl(d,x)}return null}function f(d,g,x,y,T){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(x)||null,o(g,d,""+y,T);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case fl:return d=d.get(y.key===null?x:y.key)||null,l(g,d,y,T);case Zs:return d=d.get(y.key===null?x:y.key)||null,c(g,d,y,T);case Tr:var M=y._init;return f(d,g,x,M(y._payload),T)}if(oo(y)||Fa(y))return d=d.get(x)||null,u(g,d,y,T,null);wl(g,y)}return null}function m(d,g,x,y){for(var T=null,M=null,v=g,w=g=0,P=null;v!==null&&w<x.length;w++){v.index>w?(P=v,v=null):P=v.sibling;var b=p(d,v,x[w],y);if(b===null){v===null&&(v=P);break}n&&v&&b.alternate===null&&e(d,v),g=s(b,g,w),M===null?T=b:M.sibling=b,M=b,v=P}if(w===x.length)return t(d,v),Dt&&as(d,w),T;if(v===null){for(;w<x.length;w++)v=h(d,x[w],y),v!==null&&(g=s(v,g,w),M===null?T=v:M.sibling=v,M=v);return Dt&&as(d,w),T}for(v=i(d,v);w<x.length;w++)P=f(v,d,w,x[w],y),P!==null&&(n&&P.alternate!==null&&v.delete(P.key===null?w:P.key),g=s(P,g,w),M===null?T=P:M.sibling=P,M=P);return n&&v.forEach(function(L){return e(d,L)}),Dt&&as(d,w),T}function S(d,g,x,y){var T=Fa(x);if(typeof T!="function")throw Error(Me(150));if(x=T.call(x),x==null)throw Error(Me(151));for(var M=T=null,v=g,w=g=0,P=null,b=x.next();v!==null&&!b.done;w++,b=x.next()){v.index>w?(P=v,v=null):P=v.sibling;var L=p(d,v,b.value,y);if(L===null){v===null&&(v=P);break}n&&v&&L.alternate===null&&e(d,v),g=s(L,g,w),M===null?T=L:M.sibling=L,M=L,v=P}if(b.done)return t(d,v),Dt&&as(d,w),T;if(v===null){for(;!b.done;w++,b=x.next())b=h(d,b.value,y),b!==null&&(g=s(b,g,w),M===null?T=b:M.sibling=b,M=b);return Dt&&as(d,w),T}for(v=i(d,v);!b.done;w++,b=x.next())b=f(v,d,w,b.value,y),b!==null&&(n&&b.alternate!==null&&v.delete(b.key===null?w:b.key),g=s(b,g,w),M===null?T=b:M.sibling=b,M=b);return n&&v.forEach(function(I){return e(d,I)}),Dt&&as(d,w),T}function _(d,g,x,y){if(typeof x=="object"&&x!==null&&x.type===Js&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case fl:e:{for(var T=x.key,M=g;M!==null;){if(M.key===T){if(T=x.type,T===Js){if(M.tag===7){t(d,M.sibling),g=r(M,x.props.children),g.return=d,d=g;break e}}else if(M.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Tr&&g0(T)===M.type){t(d,M.sibling),g=r(M,x.props),g.ref=Ga(d,M,x),g.return=d,d=g;break e}t(d,M);break}else e(d,M);M=M.sibling}x.type===Js?(g=ds(x.props.children,d.mode,y,x.key),g.return=d,d=g):(y=Cc(x.type,x.key,x.props,null,d.mode,y),y.ref=Ga(d,g,x),y.return=d,d=y)}return a(d);case Zs:e:{for(M=x.key;g!==null;){if(g.key===M)if(g.tag===4&&g.stateNode.containerInfo===x.containerInfo&&g.stateNode.implementation===x.implementation){t(d,g.sibling),g=r(g,x.children||[]),g.return=d,d=g;break e}else{t(d,g);break}else e(d,g);g=g.sibling}g=vh(x,d.mode,y),g.return=d,d=g}return a(d);case Tr:return M=x._init,_(d,g,M(x._payload),y)}if(oo(x))return m(d,g,x,y);if(Fa(x))return S(d,g,x,y);wl(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,g!==null&&g.tag===6?(t(d,g.sibling),g=r(g,x),g.return=d,d=g):(t(d,g),g=gh(x,d.mode,y),g.return=d,d=g),a(d)):t(d,g)}return _}var ya=z_(!0),F_=z_(!1),Qc=$r(null),jc=null,sa=null,Tp=null;function Ap(){Tp=sa=jc=null}function bp(n){var e=Qc.current;Pt(Qc),n._currentValue=e}function $f(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function da(n,e){jc=n,Tp=sa=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Kn=!0),n.firstContext=null)}function xi(n){var e=n._currentValue;if(Tp!==n)if(n={context:n,memoizedValue:e,next:null},sa===null){if(jc===null)throw Error(Me(308));sa=n,jc.dependencies={lanes:0,firstContext:n}}else sa=sa.next=n;return e}var us=null;function Rp(n){us===null?us=[n]:us.push(n)}function O_(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Rp(e)):(t.next=r.next,r.next=t),e.interleaved=t,dr(n,i)}function dr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Ar=!1;function Cp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function k_(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function lr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function kr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,ut&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,dr(n,t)}return r=i.interleaved,r===null?(e.next=e,Rp(i)):(e.next=r.next,r.next=e),i.interleaved=e,dr(n,t)}function wc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,pp(n,t)}}function v0(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function eu(n,e,t,i){var r=n.updateQueue;Ar=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var u=n.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;a=0,u=c=l=null,o=s;do{var p=o.lane,f=o.eventTime;if((i&p)===p){u!==null&&(u=u.next={eventTime:f,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var m=n,S=o;switch(p=e,f=t,S.tag){case 1:if(m=S.payload,typeof m=="function"){h=m.call(f,h,p);break e}h=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=S.payload,p=typeof m=="function"?m.call(f,h,p):m,p==null)break e;h=Gt({},h,p);break e;case 2:Ar=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,p=r.effects,p===null?r.effects=[o]:p.push(o))}else f={eventTime:f,lane:p,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=f,l=h):u=u.next=f,a|=p;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;p=o,o=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);_s|=a,n.lanes=a,n.memoizedState=h}}function _0(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(Me(191,r));r.call(i)}}}var rl={},$i=$r(rl),ko=$r(rl),Bo=$r(rl);function hs(n){if(n===rl)throw Error(Me(174));return n}function Pp(n,e){switch(bt(Bo,e),bt(ko,n),bt($i,rl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Rf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Rf(e,n)}Pt($i),bt($i,e)}function Ma(){Pt($i),Pt(ko),Pt(Bo)}function B_(n){hs(Bo.current);var e=hs($i.current),t=Rf(e,n.type);e!==t&&(bt(ko,n),bt($i,t))}function Lp(n){ko.current===n&&(Pt($i),Pt(ko))}var Ft=$r(0);function tu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var uh=[];function Ip(){for(var n=0;n<uh.length;n++)uh[n]._workInProgressVersionPrimary=null;uh.length=0}var Ec=mr.ReactCurrentDispatcher,hh=mr.ReactCurrentBatchConfig,vs=0,Ht=null,Qt=null,on=null,nu=!1,yo=!1,Ho=0,C1=0;function yn(){throw Error(Me(321))}function Np(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!Di(n[t],e[t]))return!1;return!0}function Dp(n,e,t,i,r,s){if(vs=s,Ht=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ec.current=n===null||n.memoizedState===null?N1:D1,n=t(i,r),yo){s=0;do{if(yo=!1,Ho=0,25<=s)throw Error(Me(301));s+=1,on=Qt=null,e.updateQueue=null,Ec.current=U1,n=t(i,r)}while(yo)}if(Ec.current=iu,e=Qt!==null&&Qt.next!==null,vs=0,on=Qt=Ht=null,nu=!1,e)throw Error(Me(300));return n}function Up(){var n=Ho!==0;return Ho=0,n}function Hi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return on===null?Ht.memoizedState=on=n:on=on.next=n,on}function yi(){if(Qt===null){var n=Ht.alternate;n=n!==null?n.memoizedState:null}else n=Qt.next;var e=on===null?Ht.memoizedState:on.next;if(e!==null)on=e,Qt=n;else{if(n===null)throw Error(Me(310));Qt=n,n={memoizedState:Qt.memoizedState,baseState:Qt.baseState,baseQueue:Qt.baseQueue,queue:Qt.queue,next:null},on===null?Ht.memoizedState=on=n:on=on.next=n}return on}function Go(n,e){return typeof e=="function"?e(n):e}function fh(n){var e=yi(),t=e.queue;if(t===null)throw Error(Me(311));t.lastRenderedReducer=n;var i=Qt,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var u=c.lane;if((vs&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=h,a=i):l=l.next=h,Ht.lanes|=u,_s|=u}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,Di(i,e.memoizedState)||(Kn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Ht.lanes|=s,_s|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function dh(n){var e=yi(),t=e.queue;if(t===null)throw Error(Me(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);Di(s,e.memoizedState)||(Kn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function H_(){}function G_(n,e){var t=Ht,i=yi(),r=e(),s=!Di(i.memoizedState,r);if(s&&(i.memoizedState=r,Kn=!0),i=i.queue,zp(X_.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||on!==null&&on.memoizedState.tag&1){if(t.flags|=2048,Vo(9,W_.bind(null,t,i,r,e),void 0,null),cn===null)throw Error(Me(349));vs&30||V_(t,e,r)}return r}function V_(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Ht.updateQueue,e===null?(e={lastEffect:null,stores:null},Ht.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function W_(n,e,t,i){e.value=t,e.getSnapshot=i,Y_(e)&&q_(n)}function X_(n,e,t){return t(function(){Y_(e)&&q_(n)})}function Y_(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!Di(n,t)}catch{return!0}}function q_(n){var e=dr(n,1);e!==null&&Ni(e,n,1,-1)}function x0(n){var e=Hi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Go,lastRenderedState:n},e.queue=n,n=n.dispatch=I1.bind(null,Ht,n),[e.memoizedState,n]}function Vo(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Ht.updateQueue,e===null?(e={lastEffect:null,stores:null},Ht.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function $_(){return yi().memoizedState}function Tc(n,e,t,i){var r=Hi();Ht.flags|=n,r.memoizedState=Vo(1|e,t,void 0,i===void 0?null:i)}function Pu(n,e,t,i){var r=yi();i=i===void 0?null:i;var s=void 0;if(Qt!==null){var a=Qt.memoizedState;if(s=a.destroy,i!==null&&Np(i,a.deps)){r.memoizedState=Vo(e,t,s,i);return}}Ht.flags|=n,r.memoizedState=Vo(1|e,t,s,i)}function y0(n,e){return Tc(8390656,8,n,e)}function zp(n,e){return Pu(2048,8,n,e)}function K_(n,e){return Pu(4,2,n,e)}function Z_(n,e){return Pu(4,4,n,e)}function J_(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function Q_(n,e,t){return t=t!=null?t.concat([n]):null,Pu(4,4,J_.bind(null,e,n),t)}function Fp(){}function j_(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Np(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function ex(n,e){var t=yi();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Np(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function tx(n,e,t){return vs&21?(Di(t,e)||(t=a_(),Ht.lanes|=t,_s|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Kn=!0),n.memoizedState=t)}function P1(n,e){var t=yt;yt=t!==0&&4>t?t:4,n(!0);var i=hh.transition;hh.transition={};try{n(!1),e()}finally{yt=t,hh.transition=i}}function nx(){return yi().memoizedState}function L1(n,e,t){var i=Hr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},ix(n))rx(e,t);else if(t=O_(n,e,t,i),t!==null){var r=On();Ni(t,n,i,r),sx(t,e,i)}}function I1(n,e,t){var i=Hr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(ix(n))rx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,Di(o,a)){var l=e.interleaved;l===null?(r.next=r,Rp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=O_(n,e,r,i),t!==null&&(r=On(),Ni(t,n,i,r),sx(t,e,i))}}function ix(n){var e=n.alternate;return n===Ht||e!==null&&e===Ht}function rx(n,e){yo=nu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function sx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,pp(n,t)}}var iu={readContext:xi,useCallback:yn,useContext:yn,useEffect:yn,useImperativeHandle:yn,useInsertionEffect:yn,useLayoutEffect:yn,useMemo:yn,useReducer:yn,useRef:yn,useState:yn,useDebugValue:yn,useDeferredValue:yn,useTransition:yn,useMutableSource:yn,useSyncExternalStore:yn,useId:yn,unstable_isNewReconciler:!1},N1={readContext:xi,useCallback:function(n,e){return Hi().memoizedState=[n,e===void 0?null:e],n},useContext:xi,useEffect:y0,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Tc(4194308,4,J_.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Tc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Tc(4,2,n,e)},useMemo:function(n,e){var t=Hi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Hi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=L1.bind(null,Ht,n),[i.memoizedState,n]},useRef:function(n){var e=Hi();return n={current:n},e.memoizedState=n},useState:x0,useDebugValue:Fp,useDeferredValue:function(n){return Hi().memoizedState=n},useTransition:function(){var n=x0(!1),e=n[0];return n=P1.bind(null,n[1]),Hi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Ht,r=Hi();if(Dt){if(t===void 0)throw Error(Me(407));t=t()}else{if(t=e(),cn===null)throw Error(Me(349));vs&30||V_(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,y0(X_.bind(null,i,s,n),[n]),i.flags|=2048,Vo(9,W_.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Hi(),e=cn.identifierPrefix;if(Dt){var t=sr,i=rr;t=(i&~(1<<32-Ii(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Ho++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=C1++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},D1={readContext:xi,useCallback:j_,useContext:xi,useEffect:zp,useImperativeHandle:Q_,useInsertionEffect:K_,useLayoutEffect:Z_,useMemo:ex,useReducer:fh,useRef:$_,useState:function(){return fh(Go)},useDebugValue:Fp,useDeferredValue:function(n){var e=yi();return tx(e,Qt.memoizedState,n)},useTransition:function(){var n=fh(Go)[0],e=yi().memoizedState;return[n,e]},useMutableSource:H_,useSyncExternalStore:G_,useId:nx,unstable_isNewReconciler:!1},U1={readContext:xi,useCallback:j_,useContext:xi,useEffect:zp,useImperativeHandle:Q_,useInsertionEffect:K_,useLayoutEffect:Z_,useMemo:ex,useReducer:dh,useRef:$_,useState:function(){return dh(Go)},useDebugValue:Fp,useDeferredValue:function(n){var e=yi();return Qt===null?e.memoizedState=n:tx(e,Qt.memoizedState,n)},useTransition:function(){var n=dh(Go)[0],e=yi().memoizedState;return[n,e]},useMutableSource:H_,useSyncExternalStore:G_,useId:nx,unstable_isNewReconciler:!1};function bi(n,e){if(n&&n.defaultProps){e=Gt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Kf(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Gt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Lu={isMounted:function(n){return(n=n._reactInternals)?ws(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=On(),r=Hr(n),s=lr(i,r);s.payload=e,t!=null&&(s.callback=t),e=kr(n,s,r),e!==null&&(Ni(e,n,r,i),wc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=On(),r=Hr(n),s=lr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=kr(n,s,r),e!==null&&(Ni(e,n,r,i),wc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=On(),i=Hr(n),r=lr(t,i);r.tag=2,e!=null&&(r.callback=e),e=kr(n,r,i),e!==null&&(Ni(e,n,i,t),wc(e,n,i))}};function M0(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Uo(t,i)||!Uo(r,s):!0}function ax(n,e,t){var i=!1,r=Wr,s=e.contextType;return typeof s=="object"&&s!==null?s=xi(s):(r=Qn(e)?ms:Pn.current,i=e.contextTypes,s=(i=i!=null)?_a(n,r):Wr),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Lu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function S0(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Lu.enqueueReplaceState(e,e.state,null)}function Zf(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Cp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=xi(s):(s=Qn(e)?ms:Pn.current,r.context=_a(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Kf(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Lu.enqueueReplaceState(r,r.state,null),eu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Sa(n,e){try{var t="",i=e;do t+=cM(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function ph(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Jf(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var z1=typeof WeakMap=="function"?WeakMap:Map;function ox(n,e,t){t=lr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){su||(su=!0,od=i),Jf(n,e)},t}function lx(n,e,t){t=lr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){Jf(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){Jf(n,e),typeof i!="function"&&(Br===null?Br=new Set([this]):Br.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function w0(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new z1;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=Z1.bind(null,n,e,t),e.then(n,n))}function E0(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function T0(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=lr(-1,1),e.tag=2,kr(t,e,1))),t.lanes|=1),n)}var F1=mr.ReactCurrentOwner,Kn=!1;function Fn(n,e,t,i){e.child=n===null?F_(e,null,t,i):ya(e,n.child,t,i)}function A0(n,e,t,i,r){t=t.render;var s=e.ref;return da(e,r),i=Dp(n,e,t,i,s,r),t=Up(),n!==null&&!Kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,pr(n,e,r)):(Dt&&t&&Sp(e),e.flags|=1,Fn(n,e,i,r),e.child)}function b0(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!Xp(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,cx(n,e,s,i,r)):(n=Cc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:Uo,t(a,i)&&n.ref===e.ref)return pr(n,e,r)}return e.flags|=1,n=Gr(s,i),n.ref=e.ref,n.return=e,e.child=n}function cx(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Uo(s,i)&&n.ref===e.ref)if(Kn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Kn=!0);else return e.lanes=n.lanes,pr(n,e,r)}return Qf(n,e,t,i,r)}function ux(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},bt(oa,ri),ri|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,bt(oa,ri),ri|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,bt(oa,ri),ri|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,bt(oa,ri),ri|=i;return Fn(n,e,r,t),e.child}function hx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Qf(n,e,t,i,r){var s=Qn(t)?ms:Pn.current;return s=_a(e,s),da(e,r),t=Dp(n,e,t,i,s,r),i=Up(),n!==null&&!Kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,pr(n,e,r)):(Dt&&i&&Sp(e),e.flags|=1,Fn(n,e,t,r),e.child)}function R0(n,e,t,i,r){if(Qn(t)){var s=!0;Kc(e)}else s=!1;if(da(e,r),e.stateNode===null)Ac(n,e),ax(e,t,i),Zf(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=t.contextType;typeof c=="object"&&c!==null?c=xi(c):(c=Qn(t)?ms:Pn.current,c=_a(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&S0(e,a,i,c),Ar=!1;var p=e.memoizedState;a.state=p,eu(e,i,a,r),l=e.memoizedState,o!==i||p!==l||Jn.current||Ar?(typeof u=="function"&&(Kf(e,t,u,i),l=e.memoizedState),(o=Ar||M0(e,t,o,i,p,l,c))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,k_(n,e),o=e.memoizedProps,c=e.type===e.elementType?o:bi(e.type,o),a.props=c,h=e.pendingProps,p=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=xi(l):(l=Qn(t)?ms:Pn.current,l=_a(e,l));var f=t.getDerivedStateFromProps;(u=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||p!==l)&&S0(e,a,i,l),Ar=!1,p=e.memoizedState,a.state=p,eu(e,i,a,r);var m=e.memoizedState;o!==h||p!==m||Jn.current||Ar?(typeof f=="function"&&(Kf(e,t,f,i),m=e.memoizedState),(c=Ar||M0(e,t,c,i,p,m,l)||!1)?(u||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,m,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,m,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&p===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&p===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=m),a.props=i,a.state=m,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&p===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&p===n.memoizedState||(e.flags|=1024),i=!1)}return jf(n,e,t,i,s,r)}function jf(n,e,t,i,r,s){hx(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&d0(e,t,!1),pr(n,e,s);i=e.stateNode,F1.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=ya(e,n.child,null,s),e.child=ya(e,null,o,s)):Fn(n,e,o,s),e.memoizedState=i.state,r&&d0(e,t,!0),e.child}function fx(n){var e=n.stateNode;e.pendingContext?f0(n,e.pendingContext,e.pendingContext!==e.context):e.context&&f0(n,e.context,!1),Pp(n,e.containerInfo)}function C0(n,e,t,i,r){return xa(),Ep(r),e.flags|=256,Fn(n,e,t,i),e.child}var ed={dehydrated:null,treeContext:null,retryLane:0};function td(n){return{baseLanes:n,cachePool:null,transitions:null}}function dx(n,e,t){var i=e.pendingProps,r=Ft.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),bt(Ft,r&1),n===null)return qf(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Du(a,i,0,null),n=ds(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=td(t),e.memoizedState=ed,n):Op(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return O1(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Gr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Gr(o,s):(s=ds(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?td(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=ed,i}return s=n.child,n=s.sibling,i=Gr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Op(n,e){return e=Du({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function El(n,e,t,i){return i!==null&&Ep(i),ya(e,n.child,null,t),n=Op(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function O1(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=ph(Error(Me(422))),El(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Du({mode:"visible",children:i.children},r,0,null),s=ds(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&ya(e,n.child,null,a),e.child.memoizedState=td(a),e.memoizedState=ed,s);if(!(e.mode&1))return El(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(Me(419)),i=ph(s,i,void 0),El(n,e,a,i)}if(o=(a&n.childLanes)!==0,Kn||o){if(i=cn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,dr(n,r),Ni(i,n,r,-1))}return Wp(),i=ph(Error(Me(421))),El(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=J1.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,oi=Or(r.nextSibling),li=e,Dt=!0,Ci=null,n!==null&&(pi[mi++]=rr,pi[mi++]=sr,pi[mi++]=gs,rr=n.id,sr=n.overflow,gs=e),e=Op(e,i.children),e.flags|=4096,e)}function P0(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),$f(n.return,e,t)}function mh(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function px(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Fn(n,e,i.children,t),i=Ft.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&P0(n,t,e);else if(n.tag===19)P0(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(bt(Ft,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&tu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),mh(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&tu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}mh(e,!0,t,null,s);break;case"together":mh(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Ac(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function pr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),_s|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(Me(153));if(e.child!==null){for(n=e.child,t=Gr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Gr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function k1(n,e,t){switch(e.tag){case 3:fx(e),xa();break;case 5:B_(e);break;case 1:Qn(e.type)&&Kc(e);break;case 4:Pp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;bt(Qc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(bt(Ft,Ft.current&1),e.flags|=128,null):t&e.child.childLanes?dx(n,e,t):(bt(Ft,Ft.current&1),n=pr(n,e,t),n!==null?n.sibling:null);bt(Ft,Ft.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return px(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),bt(Ft,Ft.current),i)break;return null;case 22:case 23:return e.lanes=0,ux(n,e,t)}return pr(n,e,t)}var mx,nd,gx,vx;mx=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};nd=function(){};gx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,hs($i.current);var s=null;switch(t){case"input":r=Ef(n,r),i=Ef(n,i),s=[];break;case"select":r=Gt({},r,{value:void 0}),i=Gt({},i,{value:void 0}),s=[];break;case"textarea":r=bf(n,r),i=bf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=qc)}Cf(t,i);var a;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ro.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ro.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Ct("scroll",n),s||o===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};vx=function(n,e,t,i){t!==i&&(e.flags|=4)};function Va(n,e){if(!Dt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function Mn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function B1(n,e,t){var i=e.pendingProps;switch(wp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Mn(e),null;case 1:return Qn(e.type)&&$c(),Mn(e),null;case 3:return i=e.stateNode,Ma(),Pt(Jn),Pt(Pn),Ip(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Sl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ci!==null&&(ud(Ci),Ci=null))),nd(n,e),Mn(e),null;case 5:Lp(e);var r=hs(Bo.current);if(t=e.type,n!==null&&e.stateNode!=null)gx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Me(166));return Mn(e),null}if(n=hs($i.current),Sl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Vi]=e,i[Oo]=s,n=(e.mode&1)!==0,t){case"dialog":Ct("cancel",i),Ct("close",i);break;case"iframe":case"object":case"embed":Ct("load",i);break;case"video":case"audio":for(r=0;r<co.length;r++)Ct(co[r],i);break;case"source":Ct("error",i);break;case"img":case"image":case"link":Ct("error",i),Ct("load",i);break;case"details":Ct("toggle",i);break;case"input":km(i,s),Ct("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ct("invalid",i);break;case"textarea":Hm(i,s),Ct("invalid",i)}Cf(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Ml(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Ml(i.textContent,o,n),r=["children",""+o]):Ro.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Ct("scroll",i)}switch(t){case"input":dl(i),Bm(i,s,!0);break;case"textarea":dl(i),Gm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=qc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Xv(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[Vi]=e,n[Oo]=i,mx(n,e,!1,!1),e.stateNode=n;e:{switch(a=Pf(t,i),t){case"dialog":Ct("cancel",n),Ct("close",n),r=i;break;case"iframe":case"object":case"embed":Ct("load",n),r=i;break;case"video":case"audio":for(r=0;r<co.length;r++)Ct(co[r],n);r=i;break;case"source":Ct("error",n),r=i;break;case"img":case"image":case"link":Ct("error",n),Ct("load",n),r=i;break;case"details":Ct("toggle",n),r=i;break;case"input":km(n,i),r=Ef(n,i),Ct("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Gt({},i,{value:void 0}),Ct("invalid",n);break;case"textarea":Hm(n,i),r=bf(n,i),Ct("invalid",n);break;default:r=i}Cf(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?$v(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Yv(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Co(n,l):typeof l=="number"&&Co(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Ro.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ct("scroll",n):l!=null&&lp(n,s,l,a))}switch(t){case"input":dl(n),Bm(n,i,!1);break;case"textarea":dl(n),Gm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Vr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?ca(n,!!i.multiple,s,!1):i.defaultValue!=null&&ca(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=qc)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Mn(e),null;case 6:if(n&&e.stateNode!=null)vx(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Me(166));if(t=hs(Bo.current),hs($i.current),Sl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Vi]=e,(s=i.nodeValue!==t)&&(n=li,n!==null))switch(n.tag){case 3:Ml(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ml(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Vi]=e,e.stateNode=i}return Mn(e),null;case 13:if(Pt(Ft),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Dt&&oi!==null&&e.mode&1&&!(e.flags&128))U_(),xa(),e.flags|=98560,s=!1;else if(s=Sl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(Me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Me(317));s[Vi]=e}else xa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Mn(e),s=!1}else Ci!==null&&(ud(Ci),Ci=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ft.current&1?jt===0&&(jt=3):Wp())),e.updateQueue!==null&&(e.flags|=4),Mn(e),null);case 4:return Ma(),nd(n,e),n===null&&zo(e.stateNode.containerInfo),Mn(e),null;case 10:return bp(e.type._context),Mn(e),null;case 17:return Qn(e.type)&&$c(),Mn(e),null;case 19:if(Pt(Ft),s=e.memoizedState,s===null)return Mn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Va(s,!1);else{if(jt!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=tu(n),a!==null){for(e.flags|=128,Va(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return bt(Ft,Ft.current&1|2),e.child}n=n.sibling}s.tail!==null&&qt()>wa&&(e.flags|=128,i=!0,Va(s,!1),e.lanes=4194304)}else{if(!i)if(n=tu(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Va(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Dt)return Mn(e),null}else 2*qt()-s.renderingStartTime>wa&&t!==1073741824&&(e.flags|=128,i=!0,Va(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=qt(),e.sibling=null,t=Ft.current,bt(Ft,i?t&1|2:t&1),e):(Mn(e),null);case 22:case 23:return Vp(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ri&1073741824&&(Mn(e),e.subtreeFlags&6&&(e.flags|=8192)):Mn(e),null;case 24:return null;case 25:return null}throw Error(Me(156,e.tag))}function H1(n,e){switch(wp(e),e.tag){case 1:return Qn(e.type)&&$c(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ma(),Pt(Jn),Pt(Pn),Ip(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Lp(e),null;case 13:if(Pt(Ft),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));xa()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Pt(Ft),null;case 4:return Ma(),null;case 10:return bp(e.type._context),null;case 22:case 23:return Vp(),null;case 24:return null;default:return null}}var Tl=!1,En=!1,G1=typeof WeakSet=="function"?WeakSet:Set,Ue=null;function aa(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Vt(n,e,i)}else t.current=null}function id(n,e,t){try{t()}catch(i){Vt(n,e,i)}}var L0=!1;function V1(n,e){if(Bf=Wc,n=S_(),Mp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,c=0,u=0,h=n,p=null;t:for(;;){for(var f;h!==t||r!==0&&h.nodeType!==3||(o=a+r),h!==s||i!==0&&h.nodeType!==3||(l=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(f=h.firstChild)!==null;)p=h,h=f;for(;;){if(h===n)break t;if(p===t&&++c===r&&(o=a),p===s&&++u===i&&(l=a),(f=h.nextSibling)!==null)break;h=p,p=h.parentNode}h=f}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Hf={focusedElem:n,selectionRange:t},Wc=!1,Ue=e;Ue!==null;)if(e=Ue,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ue=n;else for(;Ue!==null;){e=Ue;try{var m=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(m!==null){var S=m.memoizedProps,_=m.memoizedState,d=e.stateNode,g=d.getSnapshotBeforeUpdate(e.elementType===e.type?S:bi(e.type,S),_);d.__reactInternalSnapshotBeforeUpdate=g}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Me(163))}}catch(y){Vt(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,Ue=n;break}Ue=e.return}return m=L0,L0=!1,m}function Mo(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&id(e,t,s)}r=r.next}while(r!==i)}}function Iu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function rd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function _x(n){var e=n.alternate;e!==null&&(n.alternate=null,_x(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Vi],delete e[Oo],delete e[Wf],delete e[T1],delete e[A1])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function xx(n){return n.tag===5||n.tag===3||n.tag===4}function I0(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||xx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function sd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=qc));else if(i!==4&&(n=n.child,n!==null))for(sd(n,e,t),n=n.sibling;n!==null;)sd(n,e,t),n=n.sibling}function ad(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(ad(n,e,t),n=n.sibling;n!==null;)ad(n,e,t),n=n.sibling}var hn=null,Ri=!1;function _r(n,e,t){for(t=t.child;t!==null;)yx(n,e,t),t=t.sibling}function yx(n,e,t){if(qi&&typeof qi.onCommitFiberUnmount=="function")try{qi.onCommitFiberUnmount(Eu,t)}catch{}switch(t.tag){case 5:En||aa(t,e);case 6:var i=hn,r=Ri;hn=null,_r(n,e,t),hn=i,Ri=r,hn!==null&&(Ri?(n=hn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):hn.removeChild(t.stateNode));break;case 18:hn!==null&&(Ri?(n=hn,t=t.stateNode,n.nodeType===8?lh(n.parentNode,t):n.nodeType===1&&lh(n,t),No(n)):lh(hn,t.stateNode));break;case 4:i=hn,r=Ri,hn=t.stateNode.containerInfo,Ri=!0,_r(n,e,t),hn=i,Ri=r;break;case 0:case 11:case 14:case 15:if(!En&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&id(t,e,a),r=r.next}while(r!==i)}_r(n,e,t);break;case 1:if(!En&&(aa(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Vt(t,e,o)}_r(n,e,t);break;case 21:_r(n,e,t);break;case 22:t.mode&1?(En=(i=En)||t.memoizedState!==null,_r(n,e,t),En=i):_r(n,e,t);break;default:_r(n,e,t)}}function N0(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new G1),e.forEach(function(i){var r=Q1.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function wi(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:hn=o.stateNode,Ri=!1;break e;case 3:hn=o.stateNode.containerInfo,Ri=!0;break e;case 4:hn=o.stateNode.containerInfo,Ri=!0;break e}o=o.return}if(hn===null)throw Error(Me(160));yx(s,a,r),hn=null,Ri=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Vt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Mx(e,n),e=e.sibling}function Mx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(wi(e,n),Oi(n),i&4){try{Mo(3,n,n.return),Iu(3,n)}catch(S){Vt(n,n.return,S)}try{Mo(5,n,n.return)}catch(S){Vt(n,n.return,S)}}break;case 1:wi(e,n),Oi(n),i&512&&t!==null&&aa(t,t.return);break;case 5:if(wi(e,n),Oi(n),i&512&&t!==null&&aa(t,t.return),n.flags&32){var r=n.stateNode;try{Co(r,"")}catch(S){Vt(n,n.return,S)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Vv(r,s),Pf(o,a);var c=Pf(o,s);for(a=0;a<l.length;a+=2){var u=l[a],h=l[a+1];u==="style"?$v(r,h):u==="dangerouslySetInnerHTML"?Yv(r,h):u==="children"?Co(r,h):lp(r,u,h,c)}switch(o){case"input":Tf(r,s);break;case"textarea":Wv(r,s);break;case"select":var p=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var f=s.value;f!=null?ca(r,!!s.multiple,f,!1):p!==!!s.multiple&&(s.defaultValue!=null?ca(r,!!s.multiple,s.defaultValue,!0):ca(r,!!s.multiple,s.multiple?[]:"",!1))}r[Oo]=s}catch(S){Vt(n,n.return,S)}}break;case 6:if(wi(e,n),Oi(n),i&4){if(n.stateNode===null)throw Error(Me(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(S){Vt(n,n.return,S)}}break;case 3:if(wi(e,n),Oi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{No(e.containerInfo)}catch(S){Vt(n,n.return,S)}break;case 4:wi(e,n),Oi(n);break;case 13:wi(e,n),Oi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Hp=qt())),i&4&&N0(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(En=(c=En)||u,wi(e,n),En=c):wi(e,n),Oi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(Ue=n,u=n.child;u!==null;){for(h=Ue=u;Ue!==null;){switch(p=Ue,f=p.child,p.tag){case 0:case 11:case 14:case 15:Mo(4,p,p.return);break;case 1:aa(p,p.return);var m=p.stateNode;if(typeof m.componentWillUnmount=="function"){i=p,t=p.return;try{e=i,m.props=e.memoizedProps,m.state=e.memoizedState,m.componentWillUnmount()}catch(S){Vt(i,t,S)}}break;case 5:aa(p,p.return);break;case 22:if(p.memoizedState!==null){U0(h);continue}}f!==null?(f.return=p,Ue=f):U0(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=h.stateNode,l=h.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=qv("display",a))}catch(S){Vt(n,n.return,S)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(S){Vt(n,n.return,S)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:wi(e,n),Oi(n),i&4&&N0(n);break;case 21:break;default:wi(e,n),Oi(n)}}function Oi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(xx(t)){var i=t;break e}t=t.return}throw Error(Me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Co(r,""),i.flags&=-33);var s=I0(n);ad(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=I0(n);sd(n,o,a);break;default:throw Error(Me(161))}}catch(l){Vt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function W1(n,e,t){Ue=n,Sx(n)}function Sx(n,e,t){for(var i=(n.mode&1)!==0;Ue!==null;){var r=Ue,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Tl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||En;o=Tl;var c=En;if(Tl=a,(En=l)&&!c)for(Ue=r;Ue!==null;)a=Ue,l=a.child,a.tag===22&&a.memoizedState!==null?z0(r):l!==null?(l.return=a,Ue=l):z0(r);for(;s!==null;)Ue=s,Sx(s),s=s.sibling;Ue=r,Tl=o,En=c}D0(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ue=s):D0(n)}}function D0(n){for(;Ue!==null;){var e=Ue;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:En||Iu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!En)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:bi(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&_0(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}_0(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&No(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Me(163))}En||e.flags&512&&rd(e)}catch(p){Vt(e,e.return,p)}}if(e===n){Ue=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ue=t;break}Ue=e.return}}function U0(n){for(;Ue!==null;){var e=Ue;if(e===n){Ue=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ue=t;break}Ue=e.return}}function z0(n){for(;Ue!==null;){var e=Ue;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Iu(4,e)}catch(l){Vt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Vt(e,r,l)}}var s=e.return;try{rd(e)}catch(l){Vt(e,s,l)}break;case 5:var a=e.return;try{rd(e)}catch(l){Vt(e,a,l)}}}catch(l){Vt(e,e.return,l)}if(e===n){Ue=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ue=o;break}Ue=e.return}}var X1=Math.ceil,ru=mr.ReactCurrentDispatcher,kp=mr.ReactCurrentOwner,_i=mr.ReactCurrentBatchConfig,ut=0,cn=null,Zt=null,pn=0,ri=0,oa=$r(0),jt=0,Wo=null,_s=0,Nu=0,Bp=0,So=null,qn=null,Hp=0,wa=1/0,nr=null,su=!1,od=null,Br=null,Al=!1,Ir=null,au=0,wo=0,ld=null,bc=-1,Rc=0;function On(){return ut&6?qt():bc!==-1?bc:bc=qt()}function Hr(n){return n.mode&1?ut&2&&pn!==0?pn&-pn:R1.transition!==null?(Rc===0&&(Rc=a_()),Rc):(n=yt,n!==0||(n=window.event,n=n===void 0?16:d_(n.type)),n):1}function Ni(n,e,t,i){if(50<wo)throw wo=0,ld=null,Error(Me(185));tl(n,t,i),(!(ut&2)||n!==cn)&&(n===cn&&(!(ut&2)&&(Nu|=t),jt===4&&Cr(n,pn)),jn(n,i),t===1&&ut===0&&!(e.mode&1)&&(wa=qt()+500,Cu&&Kr()))}function jn(n,e){var t=n.callbackNode;RM(n,e);var i=Vc(n,n===cn?pn:0);if(i===0)t!==null&&Xm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Xm(t),e===1)n.tag===0?b1(F0.bind(null,n)):I_(F0.bind(null,n)),w1(function(){!(ut&6)&&Kr()}),t=null;else{switch(o_(i)){case 1:t=dp;break;case 4:t=r_;break;case 16:t=Gc;break;case 536870912:t=s_;break;default:t=Gc}t=Px(t,wx.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function wx(n,e){if(bc=-1,Rc=0,ut&6)throw Error(Me(327));var t=n.callbackNode;if(pa()&&n.callbackNode!==t)return null;var i=Vc(n,n===cn?pn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=ou(n,i);else{e=i;var r=ut;ut|=2;var s=Tx();(cn!==n||pn!==e)&&(nr=null,wa=qt()+500,fs(n,e));do try{$1();break}catch(o){Ex(n,o)}while(!0);Ap(),ru.current=s,ut=r,Zt!==null?e=0:(cn=null,pn=0,e=jt)}if(e!==0){if(e===2&&(r=Uf(n),r!==0&&(i=r,e=cd(n,r))),e===1)throw t=Wo,fs(n,0),Cr(n,i),jn(n,qt()),t;if(e===6)Cr(n,i);else{if(r=n.current.alternate,!(i&30)&&!Y1(r)&&(e=ou(n,i),e===2&&(s=Uf(n),s!==0&&(i=s,e=cd(n,s))),e===1))throw t=Wo,fs(n,0),Cr(n,i),jn(n,qt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(Me(345));case 2:os(n,qn,nr);break;case 3:if(Cr(n,i),(i&130023424)===i&&(e=Hp+500-qt(),10<e)){if(Vc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){On(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=Vf(os.bind(null,n,qn,nr),e);break}os(n,qn,nr);break;case 4:if(Cr(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-Ii(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=qt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*X1(i/1960))-i,10<i){n.timeoutHandle=Vf(os.bind(null,n,qn,nr),i);break}os(n,qn,nr);break;case 5:os(n,qn,nr);break;default:throw Error(Me(329))}}}return jn(n,qt()),n.callbackNode===t?wx.bind(null,n):null}function cd(n,e){var t=So;return n.current.memoizedState.isDehydrated&&(fs(n,e).flags|=256),n=ou(n,e),n!==2&&(e=qn,qn=t,e!==null&&ud(e)),n}function ud(n){qn===null?qn=n:qn.push.apply(qn,n)}function Y1(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!Di(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Cr(n,e){for(e&=~Bp,e&=~Nu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Ii(e),i=1<<t;n[t]=-1,e&=~i}}function F0(n){if(ut&6)throw Error(Me(327));pa();var e=Vc(n,0);if(!(e&1))return jn(n,qt()),null;var t=ou(n,e);if(n.tag!==0&&t===2){var i=Uf(n);i!==0&&(e=i,t=cd(n,i))}if(t===1)throw t=Wo,fs(n,0),Cr(n,e),jn(n,qt()),t;if(t===6)throw Error(Me(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,os(n,qn,nr),jn(n,qt()),null}function Gp(n,e){var t=ut;ut|=1;try{return n(e)}finally{ut=t,ut===0&&(wa=qt()+500,Cu&&Kr())}}function xs(n){Ir!==null&&Ir.tag===0&&!(ut&6)&&pa();var e=ut;ut|=1;var t=_i.transition,i=yt;try{if(_i.transition=null,yt=1,n)return n()}finally{yt=i,_i.transition=t,ut=e,!(ut&6)&&Kr()}}function Vp(){ri=oa.current,Pt(oa)}function fs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,S1(t)),Zt!==null)for(t=Zt.return;t!==null;){var i=t;switch(wp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&$c();break;case 3:Ma(),Pt(Jn),Pt(Pn),Ip();break;case 5:Lp(i);break;case 4:Ma();break;case 13:Pt(Ft);break;case 19:Pt(Ft);break;case 10:bp(i.type._context);break;case 22:case 23:Vp()}t=t.return}if(cn=n,Zt=n=Gr(n.current,null),pn=ri=e,jt=0,Wo=null,Bp=Nu=_s=0,qn=So=null,us!==null){for(e=0;e<us.length;e++)if(t=us[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}us=null}return n}function Ex(n,e){do{var t=Zt;try{if(Ap(),Ec.current=iu,nu){for(var i=Ht.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}nu=!1}if(vs=0,on=Qt=Ht=null,yo=!1,Ho=0,kp.current=null,t===null||t.return===null){jt=1,Wo=e,Zt=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=pn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=o,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var p=u.alternate;p?(u.updateQueue=p.updateQueue,u.memoizedState=p.memoizedState,u.lanes=p.lanes):(u.updateQueue=null,u.memoizedState=null)}var f=E0(a);if(f!==null){f.flags&=-257,T0(f,a,o,s,e),f.mode&1&&w0(s,c,e),e=f,l=c;var m=e.updateQueue;if(m===null){var S=new Set;S.add(l),e.updateQueue=S}else m.add(l);break e}else{if(!(e&1)){w0(s,c,e),Wp();break e}l=Error(Me(426))}}else if(Dt&&o.mode&1){var _=E0(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),T0(_,a,o,s,e),Ep(Sa(l,o));break e}}s=l=Sa(l,o),jt!==4&&(jt=2),So===null?So=[s]:So.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=ox(s,l,e);v0(s,d);break e;case 1:o=l;var g=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof g.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Br===null||!Br.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=lx(s,o,e);v0(s,y);break e}}s=s.return}while(s!==null)}bx(t)}catch(T){e=T,Zt===t&&t!==null&&(Zt=t=t.return);continue}break}while(!0)}function Tx(){var n=ru.current;return ru.current=iu,n===null?iu:n}function Wp(){(jt===0||jt===3||jt===2)&&(jt=4),cn===null||!(_s&268435455)&&!(Nu&268435455)||Cr(cn,pn)}function ou(n,e){var t=ut;ut|=2;var i=Tx();(cn!==n||pn!==e)&&(nr=null,fs(n,e));do try{q1();break}catch(r){Ex(n,r)}while(!0);if(Ap(),ut=t,ru.current=i,Zt!==null)throw Error(Me(261));return cn=null,pn=0,jt}function q1(){for(;Zt!==null;)Ax(Zt)}function $1(){for(;Zt!==null&&!xM();)Ax(Zt)}function Ax(n){var e=Cx(n.alternate,n,ri);n.memoizedProps=n.pendingProps,e===null?bx(n):Zt=e,kp.current=null}function bx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=H1(t,e),t!==null){t.flags&=32767,Zt=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{jt=6,Zt=null;return}}else if(t=B1(t,e,ri),t!==null){Zt=t;return}if(e=e.sibling,e!==null){Zt=e;return}Zt=e=n}while(e!==null);jt===0&&(jt=5)}function os(n,e,t){var i=yt,r=_i.transition;try{_i.transition=null,yt=1,K1(n,e,t,i)}finally{_i.transition=r,yt=i}return null}function K1(n,e,t,i){do pa();while(Ir!==null);if(ut&6)throw Error(Me(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(Me(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(CM(n,s),n===cn&&(Zt=cn=null,pn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Al||(Al=!0,Px(Gc,function(){return pa(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=_i.transition,_i.transition=null;var a=yt;yt=1;var o=ut;ut|=4,kp.current=null,V1(n,t),Mx(t,n),m1(Hf),Wc=!!Bf,Hf=Bf=null,n.current=t,W1(t),yM(),ut=o,yt=a,_i.transition=s}else n.current=t;if(Al&&(Al=!1,Ir=n,au=r),s=n.pendingLanes,s===0&&(Br=null),wM(t.stateNode),jn(n,qt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(su)throw su=!1,n=od,od=null,n;return au&1&&n.tag!==0&&pa(),s=n.pendingLanes,s&1?n===ld?wo++:(wo=0,ld=n):wo=0,Kr(),null}function pa(){if(Ir!==null){var n=o_(au),e=_i.transition,t=yt;try{if(_i.transition=null,yt=16>n?16:n,Ir===null)var i=!1;else{if(n=Ir,Ir=null,au=0,ut&6)throw Error(Me(331));var r=ut;for(ut|=4,Ue=n.current;Ue!==null;){var s=Ue,a=s.child;if(Ue.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Ue=c;Ue!==null;){var u=Ue;switch(u.tag){case 0:case 11:case 15:Mo(8,u,s)}var h=u.child;if(h!==null)h.return=u,Ue=h;else for(;Ue!==null;){u=Ue;var p=u.sibling,f=u.return;if(_x(u),u===c){Ue=null;break}if(p!==null){p.return=f,Ue=p;break}Ue=f}}}var m=s.alternate;if(m!==null){var S=m.child;if(S!==null){m.child=null;do{var _=S.sibling;S.sibling=null,S=_}while(S!==null)}}Ue=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ue=a;else e:for(;Ue!==null;){if(s=Ue,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Mo(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Ue=d;break e}Ue=s.return}}var g=n.current;for(Ue=g;Ue!==null;){a=Ue;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,Ue=x;else e:for(a=g;Ue!==null;){if(o=Ue,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Iu(9,o)}}catch(T){Vt(o,o.return,T)}if(o===a){Ue=null;break e}var y=o.sibling;if(y!==null){y.return=o.return,Ue=y;break e}Ue=o.return}}if(ut=r,Kr(),qi&&typeof qi.onPostCommitFiberRoot=="function")try{qi.onPostCommitFiberRoot(Eu,n)}catch{}i=!0}return i}finally{yt=t,_i.transition=e}}return!1}function O0(n,e,t){e=Sa(t,e),e=ox(n,e,1),n=kr(n,e,1),e=On(),n!==null&&(tl(n,1,e),jn(n,e))}function Vt(n,e,t){if(n.tag===3)O0(n,n,t);else for(;e!==null;){if(e.tag===3){O0(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Br===null||!Br.has(i))){n=Sa(t,n),n=lx(e,n,1),e=kr(e,n,1),n=On(),e!==null&&(tl(e,1,n),jn(e,n));break}}e=e.return}}function Z1(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=On(),n.pingedLanes|=n.suspendedLanes&t,cn===n&&(pn&t)===t&&(jt===4||jt===3&&(pn&130023424)===pn&&500>qt()-Hp?fs(n,0):Bp|=t),jn(n,e)}function Rx(n,e){e===0&&(n.mode&1?(e=gl,gl<<=1,!(gl&130023424)&&(gl=4194304)):e=1);var t=On();n=dr(n,e),n!==null&&(tl(n,e,t),jn(n,t))}function J1(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Rx(n,t)}function Q1(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(Me(314))}i!==null&&i.delete(e),Rx(n,t)}var Cx;Cx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Jn.current)Kn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Kn=!1,k1(n,e,t);Kn=!!(n.flags&131072)}else Kn=!1,Dt&&e.flags&1048576&&N_(e,Jc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Ac(n,e),n=e.pendingProps;var r=_a(e,Pn.current);da(e,t),r=Dp(null,e,i,n,r,t);var s=Up();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Qn(i)?(s=!0,Kc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Cp(e),r.updater=Lu,e.stateNode=r,r._reactInternals=e,Zf(e,i,n,t),e=jf(null,e,i,!0,s,t)):(e.tag=0,Dt&&s&&Sp(e),Fn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Ac(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=eS(i),n=bi(i,n),r){case 0:e=Qf(null,e,i,n,t);break e;case 1:e=R0(null,e,i,n,t);break e;case 11:e=A0(null,e,i,n,t);break e;case 14:e=b0(null,e,i,bi(i.type,n),t);break e}throw Error(Me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),Qf(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),R0(n,e,i,r,t);case 3:e:{if(fx(e),n===null)throw Error(Me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,k_(n,e),eu(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Sa(Error(Me(423)),e),e=C0(n,e,i,t,r);break e}else if(i!==r){r=Sa(Error(Me(424)),e),e=C0(n,e,i,t,r);break e}else for(oi=Or(e.stateNode.containerInfo.firstChild),li=e,Dt=!0,Ci=null,t=F_(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(xa(),i===r){e=pr(n,e,t);break e}Fn(n,e,i,t)}e=e.child}return e;case 5:return B_(e),n===null&&qf(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,Gf(i,r)?a=null:s!==null&&Gf(i,s)&&(e.flags|=32),hx(n,e),Fn(n,e,a,t),e.child;case 6:return n===null&&qf(e),null;case 13:return dx(n,e,t);case 4:return Pp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=ya(e,null,i,t):Fn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),A0(n,e,i,r,t);case 7:return Fn(n,e,e.pendingProps,t),e.child;case 8:return Fn(n,e,e.pendingProps.children,t),e.child;case 12:return Fn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,bt(Qc,i._currentValue),i._currentValue=a,s!==null)if(Di(s.value,a)){if(s.children===r.children&&!Jn.current){e=pr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=lr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),$f(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(Me(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),$f(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Fn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,da(e,t),r=xi(r),i=i(r),e.flags|=1,Fn(n,e,i,t),e.child;case 14:return i=e.type,r=bi(i,e.pendingProps),r=bi(i.type,r),b0(n,e,i,r,t);case 15:return cx(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:bi(i,r),Ac(n,e),e.tag=1,Qn(i)?(n=!0,Kc(e)):n=!1,da(e,t),ax(e,i,r),Zf(e,i,r,t),jf(null,e,i,!0,n,t);case 19:return px(n,e,t);case 22:return ux(n,e,t)}throw Error(Me(156,e.tag))};function Px(n,e){return i_(n,e)}function j1(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function vi(n,e,t,i){return new j1(n,e,t,i)}function Xp(n){return n=n.prototype,!(!n||!n.isReactComponent)}function eS(n){if(typeof n=="function")return Xp(n)?1:0;if(n!=null){if(n=n.$$typeof,n===up)return 11;if(n===hp)return 14}return 2}function Gr(n,e){var t=n.alternate;return t===null?(t=vi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Cc(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")Xp(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case Js:return ds(t.children,r,s,e);case cp:a=8,r|=8;break;case yf:return n=vi(12,t,e,r|2),n.elementType=yf,n.lanes=s,n;case Mf:return n=vi(13,t,e,r),n.elementType=Mf,n.lanes=s,n;case Sf:return n=vi(19,t,e,r),n.elementType=Sf,n.lanes=s,n;case Bv:return Du(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case Ov:a=10;break e;case kv:a=9;break e;case up:a=11;break e;case hp:a=14;break e;case Tr:a=16,i=null;break e}throw Error(Me(130,n==null?n:typeof n,""))}return e=vi(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function ds(n,e,t,i){return n=vi(7,n,i,e),n.lanes=t,n}function Du(n,e,t,i){return n=vi(22,n,i,e),n.elementType=Bv,n.lanes=t,n.stateNode={isHidden:!1},n}function gh(n,e,t){return n=vi(6,n,null,e),n.lanes=t,n}function vh(n,e,t){return e=vi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function tS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ju(0),this.expirationTimes=Ju(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ju(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Yp(n,e,t,i,r,s,a,o,l){return n=new tS(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=vi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cp(s),n}function nS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Zs,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Lx(n){if(!n)return Wr;n=n._reactInternals;e:{if(ws(n)!==n||n.tag!==1)throw Error(Me(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Qn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Me(171))}if(n.tag===1){var t=n.type;if(Qn(t))return L_(n,t,e)}return e}function Ix(n,e,t,i,r,s,a,o,l){return n=Yp(t,i,!0,n,r,s,a,o,l),n.context=Lx(null),t=n.current,i=On(),r=Hr(t),s=lr(i,r),s.callback=e??null,kr(t,s,r),n.current.lanes=r,tl(n,r,i),jn(n,i),n}function Uu(n,e,t,i){var r=e.current,s=On(),a=Hr(r);return t=Lx(t),e.context===null?e.context=t:e.pendingContext=t,e=lr(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=kr(r,e,a),n!==null&&(Ni(n,r,a,s),wc(n,r,a)),a}function lu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function k0(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function qp(n,e){k0(n,e),(n=n.alternate)&&k0(n,e)}function iS(){return null}var Nx=typeof reportError=="function"?reportError:function(n){console.error(n)};function $p(n){this._internalRoot=n}zu.prototype.render=$p.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(Me(409));Uu(n,e,null,null)};zu.prototype.unmount=$p.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;xs(function(){Uu(null,n,null,null)}),e[fr]=null}};function zu(n){this._internalRoot=n}zu.prototype.unstable_scheduleHydration=function(n){if(n){var e=u_();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Rr.length&&e!==0&&e<Rr[t].priority;t++);Rr.splice(t,0,n),t===0&&f_(n)}};function Kp(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Fu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function B0(){}function rS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=lu(a);s.call(c)}}var a=Ix(e,i,n,0,null,!1,!1,"",B0);return n._reactRootContainer=a,n[fr]=a.current,zo(n.nodeType===8?n.parentNode:n),xs(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=lu(l);o.call(c)}}var l=Yp(n,0,!1,null,null,!1,!1,"",B0);return n._reactRootContainer=l,n[fr]=l.current,zo(n.nodeType===8?n.parentNode:n),xs(function(){Uu(e,l,t,i)}),l}function Ou(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=lu(a);o.call(l)}}Uu(e,a,n,r)}else a=rS(t,e,n,r,i);return lu(a)}l_=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=lo(e.pendingLanes);t!==0&&(pp(e,t|1),jn(e,qt()),!(ut&6)&&(wa=qt()+500,Kr()))}break;case 13:xs(function(){var i=dr(n,1);if(i!==null){var r=On();Ni(i,n,1,r)}}),qp(n,1)}};mp=function(n){if(n.tag===13){var e=dr(n,134217728);if(e!==null){var t=On();Ni(e,n,134217728,t)}qp(n,134217728)}};c_=function(n){if(n.tag===13){var e=Hr(n),t=dr(n,e);if(t!==null){var i=On();Ni(t,n,e,i)}qp(n,e)}};u_=function(){return yt};h_=function(n,e){var t=yt;try{return yt=n,e()}finally{yt=t}};If=function(n,e,t){switch(e){case"input":if(Tf(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Ru(i);if(!r)throw Error(Me(90));Gv(i),Tf(i,r)}}}break;case"textarea":Wv(n,t);break;case"select":e=t.value,e!=null&&ca(n,!!t.multiple,e,!1)}};Jv=Gp;Qv=xs;var sS={usingClientEntryPoint:!1,Events:[il,ta,Ru,Kv,Zv,Gp]},Wa={findFiberByHostInstance:cs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},aS={bundleType:Wa.bundleType,version:Wa.version,rendererPackageName:Wa.rendererPackageName,rendererConfig:Wa.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:mr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=t_(n),n===null?null:n.stateNode},findFiberByHostInstance:Wa.findFiberByHostInstance||iS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bl.isDisabled&&bl.supportsFiber)try{Eu=bl.inject(aS),qi=bl}catch{}}ui.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sS;ui.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Kp(e))throw Error(Me(200));return nS(n,e,null,t)};ui.createRoot=function(n,e){if(!Kp(n))throw Error(Me(299));var t=!1,i="",r=Nx;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Yp(n,1,!1,null,null,t,!1,i,r),n[fr]=e.current,zo(n.nodeType===8?n.parentNode:n),new $p(e)};ui.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(Me(188)):(n=Object.keys(n).join(","),Error(Me(268,n)));return n=t_(e),n=n===null?null:n.stateNode,n};ui.flushSync=function(n){return xs(n)};ui.hydrate=function(n,e,t){if(!Fu(e))throw Error(Me(200));return Ou(null,n,e,!0,t)};ui.hydrateRoot=function(n,e,t){if(!Kp(n))throw Error(Me(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=Nx;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=Ix(e,null,n,1,t??null,r,!1,s,a),n[fr]=e.current,zo(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new zu(e)};ui.render=function(n,e,t){if(!Fu(e))throw Error(Me(200));return Ou(null,n,e,!1,t)};ui.unmountComponentAtNode=function(n){if(!Fu(n))throw Error(Me(40));return n._reactRootContainer?(xs(function(){Ou(null,null,n,!1,function(){n._reactRootContainer=null,n[fr]=null})}),!0):!1};ui.unstable_batchedUpdates=Gp;ui.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Fu(t))throw Error(Me(200));if(n==null||n._reactInternals===void 0)throw Error(Me(38));return Ou(n,e,t,!1,i)};ui.version="18.3.1-next-f1338f8080-20240426";function Dx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Dx)}catch(n){console.error(n)}}Dx(),Dv.exports=ui;var oS=Dv.exports,Ux,H0=oS;Ux=H0.createRoot,H0.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Zp="187",lS=0,G0=1,cS=2,Pc=1,zx=2,uo=3,ys=0,Rn=1,ln=2,ps=0,Eo=1,ei=2,V0=3,W0=4,uS=5,Ks=100,hS=101,fS=102,dS=103,pS=104,mS=200,gS=201,vS=202,_S=203,Fx=204,Ox=205,xS=206,yS=207,MS=208,SS=209,wS=210,ES=211,TS=212,AS=213,bS=214,hd=0,fd=1,dd=2,Xo=3,pd=4,md=5,gd=6,vd=7,ku=0,RS=1,CS=2,cr=0,Jp=1,Qp=2,jp=3,Bu=4,em=5,tm=6,nm=7,kx=300,Ea=301,Yo=302,_h=303,xh=304,qo=1e3,ar=1001,_d=1002,fn=1003,PS=1004,Rl=1005,Zn=1006,yh=1007,Nr=1008,ai=1009,Bx=1010,Hx=1011,$o=1012,im=1013,Ki=1014,Pi=1015,kn=1016,rm=1017,sm=1018,Ta=1020,Gx=35902,Vx=35899,Wx=1021,Xx=1022,Xi=1023,Xr=1026,Dr=1027,am=1028,om=1029,Ms=1030,lm=1031,cm=1033,Lc=33776,Ic=33777,Nc=33778,Dc=33779,xd=35840,yd=35841,Md=35842,Sd=35843,wd=36196,Ed=37492,Td=37496,Ad=37488,bd=37489,cu=37490,Rd=37491,Cd=37808,Pd=37809,Ld=37810,Id=37811,Nd=37812,Dd=37813,Ud=37814,zd=37815,Fd=37816,Od=37817,kd=37818,Bd=37819,Hd=37820,Gd=37821,Vd=36492,Wd=36494,Xd=36495,Yd=36283,qd=36284,uu=36285,$d=36286,LS=3200,Aa=0,IS=1,Pr="",si="srgb",hu="srgb-linear",fu="linear",_t="srgb",Mh=7680,NS=519,DS=512,US=513,zS=514,Yx=515,FS=516,OS=517,qx=518,$x=519,Kx=35044,ma=35048,X0="300 es",Li=2e3,Ko=2001;function kS(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function du(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function BS(){const n=du("canvas");return n.style.display="block",n}const Y0={};function pu(...n){const e="THREE."+n.shift();console.log(e,...n)}function Zx(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=Zx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ft(...n){n=Zx(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Uc(...n){const e=n.join(" ");e in Y0||(Y0[e]=!0,We(...n))}function HS(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const GS={[hd]:hd,[dd]:gd,[pd]:pd,[Xo]:md,[fd]:fd,[gd]:dd,[vd]:vd,[md]:Xo};class Es{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Sh=Math.PI/180,mu=180/Math.PI;function Ts(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]+"-"+Sn[e&255]+Sn[e>>8&255]+"-"+Sn[e>>16&15|64]+Sn[e>>24&255]+"-"+Sn[t&63|128]+Sn[t>>8&255]+"-"+Sn[t>>16&255]+Sn[t>>24&255]+Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function VS(n,e){return(n%e+e)%e}function wh(n,e,t){return(1-t)*n+t*e}function WS(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Jx(n,e){if(e.constructor===Float32Array)return n;const t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Qx(n,e){if(e.constructor===Float32Array)return n;const t=Hu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const bm=class bm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};bm.prototype.isVector2=!0;let Ae=bm;class As{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],p=s[a+0],f=s[a+1],m=s[a+2],S=s[a+3];if(h!==S||l!==p||c!==f||u!==m){let _=l*p+c*f+u*m+h*S;_<0&&(p=-p,f=-f,m=-m,S=-S,_=-_);let d=1-o;if(_<.9995){const g=Math.acos(_),x=Math.sin(g);d=Math.sin(d*g)/x,o=Math.sin(o*g)/x,l=l*d+p*o,c=c*d+f*o,u=u*d+m*o,h=h*d+S*o}else{l=l*d+p*o,c=c*d+f*o,u=u*d+m*o,h=h*d+S*o;const g=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=g,c*=g,u*=g,h*=g}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],p=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+u*h+l*f-c*p,e[t+1]=l*m+u*p+c*h-o*f,e[t+2]=c*m+u*f+o*p-l*h,e[t+3]=u*m-o*h-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),p=l(i/2),f=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=p*u*h+c*f*m,this._y=c*f*h-p*u*m,this._z=c*u*m+p*f*h,this._w=c*u*h-p*f*m;break;case"YXZ":this._x=p*u*h+c*f*m,this._y=c*f*h-p*u*m,this._z=c*u*m-p*f*h,this._w=c*u*h+p*f*m;break;case"ZXY":this._x=p*u*h-c*f*m,this._y=c*f*h+p*u*m,this._z=c*u*m+p*f*h,this._w=c*u*h-p*f*m;break;case"ZYX":this._x=p*u*h-c*f*m,this._y=c*f*h+p*u*m,this._z=c*u*m-p*f*h,this._w=c*u*h+p*f*m;break;case"YZX":this._x=p*u*h+c*f*m,this._y=c*f*h+p*u*m,this._z=c*u*m-p*f*h,this._w=c*u*h-p*f*m;break;case"XZY":this._x=p*u*h-c*f*m,this._y=c*f*h-p*u*m,this._z=c*u*m+p*f*h,this._w=c*u*h+p*f*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=i+o+h;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Rm=class Rm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(q0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(q0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Eh.copy(this).projectOnVector(e),this.sub(Eh)}reflect(e){return this.sub(Eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rm.prototype.isVector3=!0;let B=Rm;const Eh=new B,q0=new As,Cm=class Cm{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],p=i[2],f=i[5],m=i[8],S=r[0],_=r[3],d=r[6],g=r[1],x=r[4],y=r[7],T=r[2],M=r[5],v=r[8];return s[0]=a*S+o*g+l*T,s[3]=a*_+o*x+l*M,s[6]=a*d+o*y+l*v,s[1]=c*S+u*g+h*T,s[4]=c*_+u*x+h*M,s[7]=c*d+u*y+h*v,s[2]=p*S+f*g+m*T,s[5]=p*_+f*x+m*M,s[8]=p*d+f*y+m*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,p=o*l-u*s,f=c*s-a*l,m=t*h+i*p+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/m;return e[0]=h*S,e[1]=(r*c-u*i)*S,e[2]=(o*i-r*a)*S,e[3]=p*S,e[4]=(u*t-r*l)*S,e[5]=(r*s-o*t)*S,e[6]=f*S,e[7]=(i*l-c*t)*S,e[8]=(a*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Uc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(e,t)),this}rotate(e){return Uc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return Uc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Cm.prototype.isMatrix3=!0;let Ze=Cm;const Th=new Ze,$0=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),K0=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function XS(){const n={enabled:!0,workingColorSpace:hu,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===_t&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(r.r=ga(r.r),r.g=ga(r.g),r.b=ga(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pr?fu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[hu]:{primaries:e,whitePoint:i,transfer:fu,toXYZ:$0,fromXYZ:K0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:$0,fromXYZ:K0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),n}const st=XS();function ur(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ga(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Is;class YS{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Is===void 0&&(Is=du("canvas")),Is.width=e.width,Is.height=e.height;const r=Is.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Is}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=du("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ur(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ur(t[i]/255)*255):t[i]=ur(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let qS=0;class um{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qS++}),this.uuid=Ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ah(r[a].image)):s.push(Ah(r[a]))}else s=Ah(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ah(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?YS.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let $S=0;const bh=new B;class Cn extends Es{constructor(e=Cn.DEFAULT_IMAGE,t=Cn.DEFAULT_MAPPING,i=ar,r=ar,s=Zn,a=Nr,o=Xi,l=ai,c=Cn.DEFAULT_ANISOTROPY,u=Pr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$S++}),this.uuid=Ts(),this.name="",this.source=new um(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bh).x}get height(){return this.source.getSize(bh).y}get depth(){return this.source.getSize(bh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qo:e.x=e.x-Math.floor(e.x);break;case ar:e.x=e.x<0?0:1;break;case _d:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qo:e.y=e.y-Math.floor(e.y);break;case ar:e.y=e.y<0?0:1;break;case _d:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=kx;Cn.DEFAULT_ANISOTROPY=1;const Pm=class Pm{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],f=l[5],m=l[9],S=l[2],_=l[6],d=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-S)<.01&&Math.abs(m-_)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+S)<.1&&Math.abs(m+_)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(f+1)/2,T=(d+1)/2,M=(u+p)/4,v=(h+S)/4,w=(m+_)/4;return x>y&&x>T?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=M/i,s=v/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=M/r,s=w/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=v/s,r=w/s),this.set(i,r,s,t),this}let g=Math.sqrt((_-m)*(_-m)+(h-S)*(h-S)+(p-u)*(p-u));return Math.abs(g)<.001&&(g=1),this.x=(_-m)/g,this.y=(h-S)/g,this.z=(p-u)/g,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Pm.prototype.isVector4=!0;let Bt=Pm;class KS extends Es{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Cn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new um(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bn extends KS{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class jx extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ZS extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Su=class Su{constructor(e,t,i,r,s,a,o,l,c,u,h,p,f,m,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,p,f,m,S,_)}set(e,t,i,r,s,a,o,l,c,u,h,p,f,m,S,_){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=p,d[3]=f,d[7]=m,d[11]=S,d[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Su().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const p=a*u,f=a*h,m=o*u,S=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=p-S*c,t[9]=-o*l,t[2]=S-p*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*u,f=l*h,m=c*u,S=c*h;t[0]=p+S*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=S+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*u,f=l*h,m=c*u,S=c*h;t[0]=p-S*o,t[4]=-a*h,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=S-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*u,f=a*h,m=o*u,S=o*h;t[0]=l*u,t[4]=m*c-f,t[8]=p*c+S,t[1]=l*h,t[5]=S*c+p,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,f=a*c,m=o*l,S=o*c;t[0]=l*u,t[4]=S-p*h,t[8]=m*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+m,t[10]=p-S*h}else if(e.order==="XZY"){const p=a*l,f=a*c,m=o*l,S=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+S,t[5]=a*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=o*u,t[10]=S*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(JS,e,QS)}lookAt(e,t,i){const r=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),xr.crossVectors(i,ni),xr.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),xr.crossVectors(i,ni)),xr.normalize(),Cl.crossVectors(ni,xr),r[0]=xr.x,r[4]=Cl.x,r[8]=ni.x,r[1]=xr.y,r[5]=Cl.y,r[9]=ni.y,r[2]=xr.z,r[6]=Cl.z,r[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],p=i[9],f=i[13],m=i[2],S=i[6],_=i[10],d=i[14],g=i[3],x=i[7],y=i[11],T=i[15],M=r[0],v=r[4],w=r[8],P=r[12],b=r[1],L=r[5],I=r[9],A=r[13],R=r[2],D=r[6],H=r[10],N=r[14],F=r[3],O=r[7],k=r[11],X=r[15];return s[0]=a*M+o*b+l*R+c*F,s[4]=a*v+o*L+l*D+c*O,s[8]=a*w+o*I+l*H+c*k,s[12]=a*P+o*A+l*N+c*X,s[1]=u*M+h*b+p*R+f*F,s[5]=u*v+h*L+p*D+f*O,s[9]=u*w+h*I+p*H+f*k,s[13]=u*P+h*A+p*N+f*X,s[2]=m*M+S*b+_*R+d*F,s[6]=m*v+S*L+_*D+d*O,s[10]=m*w+S*I+_*H+d*k,s[14]=m*P+S*A+_*N+d*X,s[3]=g*M+x*b+y*R+T*F,s[7]=g*v+x*L+y*D+T*O,s[11]=g*w+x*I+y*H+T*k,s[15]=g*P+x*A+y*N+T*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],f=e[14],m=e[3],S=e[7],_=e[11],d=e[15],g=l*f-c*p,x=o*f-c*h,y=o*p-l*h,T=a*f-c*u,M=a*p-l*u,v=a*h-o*u;return t*(S*g-_*x+d*y)-i*(m*g-_*T+d*M)+r*(m*x-S*T+d*v)-s*(m*y-S*M+_*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],f=e[11],m=e[12],S=e[13],_=e[14],d=e[15],g=t*o-i*a,x=t*l-r*a,y=t*c-s*a,T=i*l-r*o,M=i*c-s*o,v=r*c-s*l,w=u*S-h*m,P=u*_-p*m,b=u*d-f*m,L=h*_-p*S,I=h*d-f*S,A=p*d-f*_,R=g*A-x*I+y*L+T*b-M*P+v*w;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/R;return e[0]=(o*A-l*I+c*L)*D,e[1]=(r*I-i*A-s*L)*D,e[2]=(S*v-_*M+d*T)*D,e[3]=(p*M-h*v-f*T)*D,e[4]=(l*b-a*A-c*P)*D,e[5]=(t*A-r*b+s*P)*D,e[6]=(_*y-m*v-d*x)*D,e[7]=(u*v-p*y+f*x)*D,e[8]=(a*I-o*b+c*w)*D,e[9]=(i*b-t*I-s*w)*D,e[10]=(m*M-S*y+d*g)*D,e[11]=(h*y-u*M-f*g)*D,e[12]=(o*P-a*L-l*w)*D,e[13]=(t*L-i*P+r*w)*D,e[14]=(S*x-m*T-_*g)*D,e[15]=(u*T-h*x+p*g)*D,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,p=s*c,f=s*u,m=s*h,S=a*u,_=a*h,d=o*h,g=l*c,x=l*u,y=l*h,T=i.x,M=i.y,v=i.z;return r[0]=(1-(S+d))*T,r[1]=(f+y)*T,r[2]=(m-x)*T,r[3]=0,r[4]=(f-y)*M,r[5]=(1-(p+d))*M,r[6]=(_+g)*M,r[7]=0,r[8]=(m+x)*v,r[9]=(_-g)*v,r[10]=(1-(p+S))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Ns.set(r[0],r[1],r[2]).length();const o=Ns.set(r[4],r[5],r[6]).length(),l=Ns.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ei.copy(this);const c=1/a,u=1/o,h=1/l;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=h,Ei.elements[9]*=h,Ei.elements[10]*=h,t.setFromRotationMatrix(Ei),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Li,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),p=(t+e)/(t-e),f=(i+r)/(i-r);let m,S;if(l)m=s/(a-s),S=a*s/(a-s);else if(o===Li)m=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===Ko)m=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Li,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),p=-(t+e)/(t-e),f=-(i+r)/(i-r);let m,S;if(l)m=1/(a-s),S=a/(a-s);else if(o===Li)m=-2/(a-s),S=-(a+s)/(a-s);else if(o===Ko)m=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Su.prototype.isMatrix4=!0;let pt=Su;const Ns=new B,Ei=new pt,JS=new B(0,0,0),QS=new B(1,1,1),xr=new B,Cl=new B,ni=new B,Z0=new pt,J0=new As;class Ui{constructor(e=0,t=0,i=0,r=Ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Z0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Z0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return J0.setFromEuler(this),this.setFromQuaternion(J0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ui.DEFAULT_ORDER="XYZ";class ey{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jS=0;const Q0=new B,Ds=new As,Ji=new pt,Pl=new B,Xa=new B,ew=new B,tw=new As,j0=new B(1,0,0),eg=new B(0,1,0),tg=new B(0,0,1),ng={type:"added"},nw={type:"removed"},Us={type:"childadded",child:null},Rh={type:"childremoved",child:null};class Rt extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jS++}),this.uuid=Ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new B,t=new Ui,i=new As,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ze}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ey,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(j0,e)}rotateY(e){return this.rotateOnAxis(eg,e)}rotateZ(e){return this.rotateOnAxis(tg,e)}translateOnAxis(e,t){return Q0.copy(e).applyQuaternion(this.quaternion),this.position.add(Q0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(j0,e)}translateY(e){return this.translateOnAxis(eg,e)}translateZ(e){return this.translateOnAxis(tg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pl.copy(e):Pl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Xa,Pl,this.up):Ji.lookAt(Pl,Xa,this.up),this.quaternion.setFromRotationMatrix(Ji),r&&(Ji.extractRotation(r.matrixWorld),Ds.setFromRotationMatrix(Ji),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ng),Us.child=e,this.dispatchEvent(Us),Us.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nw),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ng),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,ew),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,tw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),p=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Rt.DEFAULT_UP=new B(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Ot extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const iw={type:"move"};class Ch{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ot,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ot,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ot,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const S of e.hand.values()){const _=t.getJointPose(S,i),d=this._getHandJoint(c,S);_!==null&&(d.matrix.fromArray(_.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=_.radius),d.visible=_!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&p>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(iw)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ot;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ty={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yr={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function Ph(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Oe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=VS(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ph(a,s,e+1/3),this.g=Ph(a,s,e),this.b=Ph(a,s,e-1/3)}return st.colorSpaceToWorking(this,r),this}setStyle(e,t=si){function i(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){const i=ty[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return st.workingToColorSpace(wn.copy(this),e),Math.round(nt(wn.r*255,0,255))*65536+Math.round(nt(wn.g*255,0,255))*256+Math.round(nt(wn.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(wn.copy(this),t);const i=wn.r,r=wn.g,s=wn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=si){st.workingToColorSpace(wn.copy(this),e);const t=wn.r,i=wn.g,r=wn.b;return e!==si?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(yr),this.setHSL(yr.h+e,yr.s+t,yr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(yr),e.getHSL(Ll);const i=wh(yr.h,Ll.h,t),r=wh(yr.s,Ll.s,t),s=wh(yr.l,Ll.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new Oe;Oe.NAMES=ty;class hm{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Oe(e),this.density=t}clone(){return new hm(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fm extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ti=new B,Qi=new B,Lh=new B,ji=new B,zs=new B,Fs=new B,ig=new B,Ih=new B,Nh=new B,Dh=new B,Uh=new Bt,zh=new Bt,Fh=new Bt;class gi{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ti.subVectors(e,t),r.cross(Ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ti.subVectors(r,t),Qi.subVectors(i,t),Lh.subVectors(e,t);const a=Ti.dot(Ti),o=Ti.dot(Qi),l=Ti.dot(Lh),c=Qi.dot(Qi),u=Qi.dot(Lh),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const p=1/h,f=(c*l-o*u)*p,m=(a*u-o*l)*p;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ji)===null?!1:ji.x>=0&&ji.y>=0&&ji.x+ji.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ji.x),l.addScaledVector(a,ji.y),l.addScaledVector(o,ji.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Uh.setScalar(0),zh.setScalar(0),Fh.setScalar(0),Uh.fromBufferAttribute(e,t),zh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Uh,s.x),a.addScaledVector(zh,s.y),a.addScaledVector(Fh,s.z),a}static isFrontFacing(e,t,i,r){return Ti.subVectors(i,t),Qi.subVectors(e,t),Ti.cross(Qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ti.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return gi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return gi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;zs.subVectors(r,i),Fs.subVectors(s,i),Ih.subVectors(e,i);const l=zs.dot(Ih),c=Fs.dot(Ih);if(l<=0&&c<=0)return t.copy(i);Nh.subVectors(e,r);const u=zs.dot(Nh),h=Fs.dot(Nh);if(u>=0&&h<=u)return t.copy(r);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(zs,a);Dh.subVectors(e,s);const f=zs.dot(Dh),m=Fs.dot(Dh);if(m>=0&&f<=m)return t.copy(s);const S=f*c-l*m;if(S<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Fs,o);const _=u*m-f*h;if(_<=0&&h-u>=0&&f-m>=0)return ig.subVectors(s,r),o=(h-u)/(h-u+(f-m)),t.copy(r).addScaledVector(ig,o);const d=1/(_+S+p);return a=S*d,o=p*d,t.copy(i).addScaledVector(zs,a).addScaledVector(Fs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zr{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Ai):Ai.fromBufferAttribute(s,a),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Il.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Il.copy(i.boundingBox)),Il.applyMatrix4(e.matrixWorld),this.union(Il)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ya),Nl.subVectors(this.max,Ya),Os.subVectors(e.a,Ya),ks.subVectors(e.b,Ya),Bs.subVectors(e.c,Ya),Mr.subVectors(ks,Os),Sr.subVectors(Bs,ks),es.subVectors(Os,Bs);let t=[0,-Mr.z,Mr.y,0,-Sr.z,Sr.y,0,-es.z,es.y,Mr.z,0,-Mr.x,Sr.z,0,-Sr.x,es.z,0,-es.x,-Mr.y,Mr.x,0,-Sr.y,Sr.x,0,-es.y,es.x,0];return!Oh(t,Os,ks,Bs,Nl)||(t=[1,0,0,0,1,0,0,0,1],!Oh(t,Os,ks,Bs,Nl))?!1:(Dl.crossVectors(Mr,Sr),t=[Dl.x,Dl.y,Dl.z],Oh(t,Os,ks,Bs,Nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(er[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),er[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),er[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),er[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),er[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),er[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),er[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),er[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(er),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const er=[new B,new B,new B,new B,new B,new B,new B,new B],Ai=new B,Il=new Zr,Os=new B,ks=new B,Bs=new B,Mr=new B,Sr=new B,es=new B,Ya=new B,Nl=new B,Dl=new B,ts=new B;function Oh(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ts.fromArray(n,s);const o=r.x*Math.abs(ts.x)+r.y*Math.abs(ts.y)+r.z*Math.abs(ts.z),l=e.dot(ts),c=t.dot(ts),u=i.dot(ts);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Kt=new B,Ul=new Ae;let rw=0;class Ut extends Es{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kx,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=e!==void 0?Hu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jx(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qx(e,this.array)}}class ny extends Ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class iy extends Ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Je extends Ut{constructor(e,t,i){super(new Float32Array(e),t,i)}}const sw=new Zr,qa=new B,kh=new B;class bs{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):sw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qa.subVectors(e,this.center);const t=qa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(qa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qa.copy(e.center).add(kh)),this.expandByPoint(qa.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let aw=0;const di=new pt,Bh=new Rt,Hs=new B,ii=new Zr,$a=new Zr,an=new B;class St extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:aw++}),this.uuid=Ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kS(e)?iy:ny)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,i){return di.makeTranslation(e,t,i),this.applyMatrix4(di),this}scale(e,t,i){return di.makeScale(e,t,i),this.applyMatrix4(di),this}lookAt(e){return Bh.lookAt(e),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ii.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(ii.min,$a.min),ii.expandByPoint(an),an.addVectors(ii.max,$a.max),ii.expandByPoint(an)):(ii.expandByPoint($a.min),ii.expandByPoint($a.max))}ii.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)an.fromBufferAttribute(o,c),l&&(Hs.fromBufferAttribute(e,c),an.add(Hs)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ut(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new B,l[P]=new B;const u=new B,h=new B,p=new B,f=new Ae,m=new Ae,S=new Ae,_=new B,d=new B;function g(P,b,L){c[P]=c[b]=c[L]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,b),p.fromBufferAttribute(i,L),f.fromBufferAttribute(s,P),m.fromBufferAttribute(s,b),S.fromBufferAttribute(s,L),h.sub(u),p.sub(u),m.sub(f),S.sub(f);const I=1/(m.x*S.y-S.x*m.y);isFinite(I)&&(_.copy(h).multiplyScalar(S.y).addScaledVector(p,-m.y).multiplyScalar(I),d.copy(p).multiplyScalar(m.x).addScaledVector(h,-S.x).multiplyScalar(I),o[P].add(_),o[b].add(_),o[L].add(_),l[P].add(d),l[b].add(d),l[L].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,b=x.length;P<b;++P){const L=x[P],I=L.start,A=L.count;for(let R=I,D=I+A;R<D;R+=3)g(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const y=new B,T=new B,M=new B,v=new B;function w(P){M.fromBufferAttribute(r,P),v.copy(M);const b=o[P];y.copy(b),y.sub(M.multiplyScalar(M.dot(b))).normalize(),T.crossVectors(v,b);const I=T.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,I)}for(let P=0,b=i.count;P<b;++P)c[P]&&w(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const r=new B,s=new B,a=new B,o=new B,l=new B,c=new B,u=new B,h=new B;if(e)for(let p=0,f=e.count;p<f;p+=3){const m=e.getX(p+0),S=e.getX(p+1),_=e.getX(p+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,S),a.fromBufferAttribute(t,_),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,S),c.fromBufferAttribute(i,_),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(S,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,p=new c.constructor(l.length*u);let f=0,m=0;for(let S=0,_=l.length;S<_;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*u;for(let d=0;d<u;d++)p[m++]=c[f++]}return new Ut(p,u,h)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new St,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const p=c[u],f=e(p,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let p=0,f=h.length;p<f;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ow{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kx,this.updateRanges=[],this.version=0,this.uuid=Ts()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=rg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=rg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function rg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ts()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Dn=new B;class gu{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Hu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){pu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new gu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Jx(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qx(e,this.data.array)}}const Hh=new B,lw=new B,cw=new Ze;class br{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Hh.subVectors(i,t).cross(lw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Hh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||cw.getNormalMatrix(e),r=this.coplanarPoint(Hh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let uw=0;class zi extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uw++}),this.uuid=Ts(),this.name="",this.type="Material",this.blending=Eo,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fx,this.blendDst=Ox,this.blendEquation=Ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Xo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=NS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mh,this.stencilZFail=Mh,this.stencilZPass=Mh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new br().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ry extends zi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gs;const Ka=new B,Vs=new B,Ws=new B,Xs=new Ae,Za=new Ae,sy=new pt,zl=new B,Ja=new B,Fl=new B,sg=new Ae,Gh=new Ae,ag=new Ae;class hw extends Rt{constructor(e=new ry){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new St;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ow(t,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new gu(i,3,0,!1)),Gs.setAttribute("uv",new gu(i,2,3,!1))}this.geometry=Gs,this.material=e,this.center=new Ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),sy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Ws.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Ol(zl.set(-.5,-.5,0),Ws,a,Vs,r,s),Ol(Ja.set(.5,-.5,0),Ws,a,Vs,r,s),Ol(Fl.set(.5,.5,0),Ws,a,Vs,r,s),sg.set(0,0),Gh.set(1,0),ag.set(1,1);let o=e.ray.intersectTriangle(zl,Ja,Fl,!1,Ka);if(o===null&&(Ol(Ja.set(-.5,.5,0),Ws,a,Vs,r,s),Gh.set(0,1),o=e.ray.intersectTriangle(zl,Fl,Ja,!1,Ka),o===null))return;const l=e.ray.origin.distanceTo(Ka);l<e.near||l>e.far||t.push({distance:l,point:Ka.clone(),uv:gi.getInterpolation(Ka,zl,Ja,Fl,sg,Gh,ag,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Ol(n,e,t,i,r,s){Xs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Za.x=s*Xs.x-r*Xs.y,Za.y=r*Xs.x+s*Xs.y):Za.copy(Xs),n.copy(e),n.x+=Za.x,n.y+=Za.y,n.applyMatrix4(sy)}const tr=new B,Vh=new B,kl=new B,Bl=new B;class dm{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=tr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tr.copy(this.origin).addScaledVector(this.direction,t),tr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Vh.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),Bl.copy(this.origin).sub(Vh);const s=e.distanceTo(t)*.5,a=-this.direction.dot(kl),o=Bl.dot(this.direction),l=-Bl.dot(kl),c=Bl.lengthSq(),u=Math.abs(1-a*a);let h,p,f,m;if(u>0)if(h=a*l-o,p=a*o-l,m=s*u,h>=0)if(p>=-m)if(p<=m){const S=1/u;h*=S,p*=S,f=h*(h+a*p+2*o)+p*(a*h+p+2*l)+c}else p=s,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*l)+c;else p=-s,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*l)+c;else p<=-m?(h=Math.max(0,-(-a*s+o)),p=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+p*(p+2*l)+c):p<=m?(h=0,p=Math.min(Math.max(-s,-l),s),f=p*(p+2*l)+c):(h=Math.max(0,-(a*s+o)),p=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+p*(p+2*l)+c);else p=a>0?-s:s,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Vh).addScaledVector(kl,p),f}intersectSphere(e,t){if(e.radius<0)return null;tr.subVectors(e.center,this.origin);const i=tr.dot(this.direction),r=tr.dot(tr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,tr)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,p=e.y-a.y,f=e.z-a.z,m=t.x-a.x,S=t.y-a.y,_=t.z-a.z,d=i.x-a.x,g=i.y-a.y,x=i.z-a.z,y=Math.abs(l),T=Math.abs(c),M=Math.abs(u);let v,w,P,b,L,I,A,R,D,H,N,F;if(y>=T&&y>=M?(P=l,I=h,D=m,F=d,l>=0?(v=c,w=u,b=p,L=f,A=S,R=_,H=g,N=x):(v=u,w=c,b=f,L=p,A=_,R=S,H=x,N=g)):T>=M?(P=c,I=p,D=S,F=g,c>=0?(v=u,w=l,b=f,L=h,A=_,R=m,H=x,N=d):(v=l,w=u,b=h,L=f,A=m,R=_,H=d,N=x)):(P=u,I=f,D=_,F=x,u>=0?(v=l,w=c,b=h,L=p,A=m,R=S,H=d,N=g):(v=c,w=l,b=p,L=h,A=S,R=m,H=g,N=d)),P===0)return null;const O=v/P,k=w/P,X=1/P,ee=b-O*I,ne=L-k*I,K=A-O*D,ie=R-k*D,oe=H-O*F,me=N-k*F,fe=oe*ie-me*K,be=ee*me-ne*oe,ke=K*ne-ie*ee;if(r){if(fe<0||be<0||ke<0)return null}else if((fe<0||be<0||ke<0)&&(fe>0||be>0||ke>0))return null;const Fe=fe+be+ke;if(Fe===0)return null;const qe=X*(fe*I+be*D+ke*F);return(Fe>0?qe<0:qe>0)?null:this.at(qe/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ti extends zi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const og=new pt,ns=new dm,Hl=new bs,lg=new B,Gl=new B,Vl=new B,Wl=new B,Wh=new B,Xl=new B,cg=new B,Yl=new B;class it extends Rt{constructor(e=new St,t=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Xl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Wh.fromBufferAttribute(h,e),a?Xl.addScaledVector(Wh,u):Xl.addScaledVector(Wh.sub(t),u))}t.add(Xl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(s),ns.copy(e.ray).recast(e.near),!(Hl.containsPoint(ns.origin)===!1&&(ns.intersectSphere(Hl,lg)===null||ns.origin.distanceToSquared(lg)>(e.far-e.near)**2))&&(og.copy(s).invert(),ns.copy(e.ray).applyMatrix4(og),!(i.boundingBox!==null&&ns.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ns)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,S=p.length;m<S;m++){const _=p[m],d=a[_.materialIndex],g=Math.max(_.start,f.start),x=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let y=g,T=x;y<T;y+=3){const M=o.getX(y),v=o.getX(y+1),w=o.getX(y+2);r=ql(this,d,e,i,c,u,h,M,v,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let _=m,d=S;_<d;_+=3){const g=o.getX(_),x=o.getX(_+1),y=o.getX(_+2);r=ql(this,a,e,i,c,u,h,g,x,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,S=p.length;m<S;m++){const _=p[m],d=a[_.materialIndex],g=Math.max(_.start,f.start),x=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let y=g,T=x;y<T;y+=3){const M=y,v=y+1,w=y+2;r=ql(this,d,e,i,c,u,h,M,v,w),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let _=m,d=S;_<d;_+=3){const g=_,x=_+1,y=_+2;r=ql(this,a,e,i,c,u,h,g,x,y),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function fw(n,e,t,i,r,s,a,o){let l;if(e.side===Rn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ys,o),l===null)return null;Yl.copy(o),Yl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Yl);return c<t.near||c>t.far?null:{distance:c,point:Yl.clone(),object:n}}function ql(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Gl),n.getVertexPosition(l,Vl),n.getVertexPosition(c,Wl);const u=fw(n,e,t,i,Gl,Vl,Wl,cg);if(u){const h=new B;gi.getBarycoord(cg,Gl,Vl,Wl,h),r&&(u.uv=gi.getInterpolatedAttribute(r,o,l,c,h,new Ae)),s&&(u.uv1=gi.getInterpolatedAttribute(s,o,l,c,h,new Ae)),a&&(u.normal=gi.getInterpolatedAttribute(a,o,l,c,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new B,materialIndex:0};gi.getNormal(Gl,Vl,Wl,p.normal),u.face=p,u.barycoord=h}return u}class ay extends Cn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=fn,u=fn,h,p){super(null,a,o,l,c,u,r,s,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ug extends Ut{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ys=new pt,hg=new pt,$l=[],fg=new Zr,dw=new pt,Qa=new it,ja=new bs;class Xh extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ug(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,dw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),fg.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(fg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ys),ja.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(ja)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ja.copy(this.boundingSphere),ja.applyMatrix4(i),e.ray.intersectsSphere(ja)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ys),hg.multiplyMatrices(i,Ys),Qa.matrixWorld=hg,Qa.raycast(e,$l);for(let a=0,o=$l.length;a<o;a++){const l=$l[a];l.instanceId=s,l.object=this,t.push(l)}$l.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ug(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new ay(new Float32Array(r*this.count),r,this.count,am,Pi));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const is=new bs,pw=new Ae(.5,.5),Kl=new B;class Zo{constructor(e=new br,t=new br,i=new br,r=new br,s=new br,a=new br){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],p=s[6],f=s[7],m=s[8],S=s[9],_=s[10],d=s[11],g=s[12],x=s[13],y=s[14],T=s[15];if(r[0].setComponents(c-a,f-u,d-m,T-g).normalize(),r[1].setComponents(c+a,f+u,d+m,T+g).normalize(),r[2].setComponents(c+o,f+h,d+S,T+x).normalize(),r[3].setComponents(c-o,f-h,d-S,T-x).normalize(),i)r[4].setComponents(l,p,_,y).normalize(),r[5].setComponents(c-l,f-p,d-_,T-y).normalize();else if(r[4].setComponents(c-l,f-p,d-_,T-y).normalize(),t===Li)r[5].setComponents(c+l,f+p,d+_,T+y).normalize();else if(t===Ko)r[5].setComponents(l,p,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(e){is.center.set(0,0,0);const t=pw.distanceTo(e.center);return is.radius=.7071067811865476+t,is.applyMatrix4(e.matrixWorld),this.intersectsSphere(is)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Kl.x=r.normal.x>0?e.max.x:e.min.x,Kl.y=r.normal.y>0?e.max.y:e.min.y,Kl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const dg=new pt;class pm{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];dg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Zo),i[r].setFromProjectionMatrix(dg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Zo),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new pm().copy(this)}}class oy extends zi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const vu=new B,_u=new B,pg=new pt,eo=new dm,Zl=new bs,Yh=new B,mg=new B;class mw extends Rt{constructor(e=new St,t=new oy){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)vu.fromBufferAttribute(t,r-1),_u.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=vu.distanceTo(_u);e.setAttribute("lineDistance",new Je(i,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zl.copy(i.boundingSphere),Zl.applyMatrix4(r),Zl.radius+=s,e.ray.intersectsSphere(Zl)===!1)return;pg.copy(r).invert(),eo.copy(e.ray).applyMatrix4(pg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,p=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let S=f,_=m-1;S<_;S+=c){const d=u.getX(S),g=u.getX(S+1),x=Jl(this,e,eo,l,d,g,S);x&&t.push(x)}if(this.isLineLoop){const S=u.getX(m-1),_=u.getX(f),d=Jl(this,e,eo,l,S,_,m-1);d&&t.push(d)}}else{const f=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let S=f,_=m-1;S<_;S+=c){const d=Jl(this,e,eo,l,S,S+1,S);d&&t.push(d)}if(this.isLineLoop){const S=Jl(this,e,eo,l,m-1,f,m-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Jl(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(vu.fromBufferAttribute(o,r),_u.fromBufferAttribute(o,s),t.distanceSqToSegment(vu,_u,Yh,mg)>i)return;Yh.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Yh);if(!(c<e.near||c>e.far))return{distance:c,point:mg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const gg=new B,vg=new B;class ly extends mw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)gg.fromBufferAttribute(t,r),vg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+gg.distanceTo(vg);e.setAttribute("lineDistance",new Je(i,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gw extends zi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const _g=new pt,Kd=new dm,Ql=new bs,jl=new B;class vw extends Rt{constructor(e=new St,t=new gw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(r),Ql.radius+=s,e.ray.intersectsSphere(Ql)===!1)return;_g.copy(r).invert(),Kd.copy(e.ray).applyMatrix4(_g);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=p,S=f;m<S;m++){const _=c.getX(m);jl.fromBufferAttribute(h,_),xg(jl,_,l,r,e,t,this)}}else{const p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=p,S=f;m<S;m++)jl.fromBufferAttribute(h,m),xg(jl,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function xg(n,e,t,i,r,s,a){const o=Kd.distanceSqToPoint(n);if(o<t){const l=new B;Kd.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class cy extends Cn{constructor(e=[],t=Ea,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class _w extends Cn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ba extends Cn{constructor(e,t,i=Ki,r,s,a,o=fn,l=fn,c,u=Xr,h=1){if(u!==Xr&&u!==Dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:h};super(p,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new um(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class uy extends ba{constructor(e,t=Ki,i=Ea,r,s,a=fn,o=fn,l,c=Xr){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class hy extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ge extends St{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let p=0,f=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2));function m(S,_,d,g,x,y,T,M,v,w,P){const b=y/v,L=T/w,I=y/2,A=T/2,R=M/2,D=v+1,H=w+1;let N=0,F=0;const O=new B;for(let k=0;k<H;k++){const X=k*L-A;for(let ee=0;ee<D;ee++){const ne=ee*b-I;O[S]=ne*g,O[_]=X*x,O[d]=R,c.push(O.x,O.y,O.z),O[S]=0,O[_]=0,O[d]=M>0?1:-1,u.push(O.x,O.y,O.z),h.push(ee/v),h.push(1-k/w),N+=1}}for(let k=0;k<w;k++)for(let X=0;X<v;X++){const ee=p+X+D*k,ne=p+X+D*(k+1),K=p+(X+1)+D*(k+1),ie=p+(X+1)+D*k;l.push(ee,ne,ie),l.push(ne,K,ie),F+=6}o.addGroup(f,F,P),f+=F,p+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ge(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Yi extends St{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,p=t,f=2*h+p,m=i*2+s,S=r+1,_=new B,d=new B;for(let g=0;g<=m;g++){let x=0,y=0,T=0,M=0;if(g<=i){const P=g/i,b=P*Math.PI/2;y=-u-e*Math.cos(b),T=e*Math.sin(b),M=-e*Math.cos(b),x=P*h}else if(g<=i+s){const P=(g-i)/s;y=-u+P*t,T=e,M=0,x=h+P*p}else{const P=(g-i-s)/i,b=P*Math.PI/2;y=u+e*Math.sin(b),T=e*Math.cos(b),M=e*Math.sin(b),x=h+p+P*h}const v=Math.max(0,Math.min(1,x/f));let w=0;g===0?w=.5/r:g===m&&(w=-.5/r);for(let P=0;P<=r;P++){const b=P/r,L=b*Math.PI*2,I=Math.sin(L),A=Math.cos(L);d.x=-T*A,d.y=y,d.z=T*I,o.push(d.x,d.y,d.z),_.set(-T*A,M,T*I),_.normalize(),l.push(_.x,_.y,_.z),c.push(b+w,v)}if(g>0){const P=(g-1)*S;for(let b=0;b<r;b++){const L=P+b,I=P+b+1,A=g*S+b,R=g*S+b+1;a.push(L,I,A),a.push(I,R,A)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Gu extends St{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new B,u=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){const f=i+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[p]/e+1)/2,u.y=(a[p+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gu(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Xe extends St{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],p=[],f=[];let m=0;const S=[],_=i/2;let d=0;g(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(p,3)),this.setAttribute("uv",new Je(f,2));function g(){const y=new B,T=new B;let M=0;const v=(t-e)/i;for(let w=0;w<=s;w++){const P=[],b=w/s,L=b*(t-e)+e;for(let I=0;I<=r;I++){const A=I/r,R=A*l+o,D=Math.sin(R),H=Math.cos(R);T.x=L*D,T.y=-b*i+_,T.z=L*H,h.push(T.x,T.y,T.z),y.set(D,v,H).normalize(),p.push(y.x,y.y,y.z),f.push(A,1-b),P.push(m++)}S.push(P)}for(let w=0;w<r;w++)for(let P=0;P<s;P++){const b=S[P][w],L=S[P+1][w],I=S[P+1][w+1],A=S[P][w+1];(e>0||P!==0)&&(u.push(b,L,A),M+=3),(t>0||P!==s-1)&&(u.push(L,I,A),M+=3)}c.addGroup(d,M,0),d+=M}function x(y){const T=m,M=new Ae,v=new B;let w=0;const P=y===!0?e:t,b=y===!0?1:-1;for(let I=1;I<=r;I++)h.push(0,_*b,0),p.push(0,b,0),f.push(.5,.5),m++;const L=m;for(let I=0;I<=r;I++){const R=I/r*l+o,D=Math.cos(R),H=Math.sin(R);v.x=P*H,v.y=_*b,v.z=P*D,h.push(v.x,v.y,v.z),p.push(0,b,0),M.x=D*.5+.5,M.y=H*.5*b+.5,f.push(M.x,M.y),m++}for(let I=0;I<r;I++){const A=T+I,R=L+I;y===!0?u.push(R,R+1,A):u.push(R+1,R,A),w+=3}c.addGroup(d,w,y===!0?1:2),d+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xe(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Yr extends Xe{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Yr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],p=i[r+1]-u,f=(a-u)/p;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Ae:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new B,r=[],s=[],a=[],o=new B,l=new pt;for(let f=0;f<=e;f++){const m=f/e;r[f]=this.getTangentAt(m,new B)}s[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(nt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,m))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(nt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(l.makeRotationAxis(r[m],f*m)),a[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class fy extends gr{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*u-f*h+this.aX,c=p*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xw extends fy{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function mm(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let p=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;p*=u,f*=u,r(a,o,p,f)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const yg=new B,Mg=new B,qh=new mm,$h=new mm,Kh=new mm;class yw extends gr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new B){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Mg.subVectors(r[0],r[1]).add(r[0]),c=Mg);const h=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(yg.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=yg),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),f),S=Math.pow(h.distanceToSquared(p),f),_=Math.pow(p.distanceToSquared(u),f);S<1e-4&&(S=1),m<1e-4&&(m=S),_<1e-4&&(_=S),qh.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,m,S,_),$h.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,m,S,_),Kh.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,m,S,_)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),$h.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),Kh.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return i.set(qh.calc(l),$h.calc(l),Kh.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Sg(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function Mw(n,e){const t=1-n;return t*t*e}function Sw(n,e){return 2*(1-n)*n*e}function ww(n,e){return n*n*e}function To(n,e,t,i){return Mw(n,e)+Sw(n,t)+ww(n,i)}function Ew(n,e){const t=1-n;return t*t*t*e}function Tw(n,e){const t=1-n;return 3*t*t*n*e}function Aw(n,e){return 3*(1-n)*n*n*e}function bw(n,e){return n*n*n*e}function Ao(n,e,t,i,r){return Ew(n,e)+Tw(n,t)+Aw(n,i)+bw(n,r)}class Rw extends gr{constructor(e=new Ae,t=new Ae,i=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ae){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ao(e,r.x,s.x,a.x,o.x),Ao(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Cw extends gr{constructor(e=new B,t=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new B){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Ao(e,r.x,s.x,a.x,o.x),Ao(e,r.y,s.y,a.y,o.y),Ao(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Pw extends gr{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lw extends gr{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Iw extends gr{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(To(e,r.x,s.x,a.x),To(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gm extends gr{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(To(e,r.x,s.x,a.x),To(e,r.y,s.y,a.y),To(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dy extends gr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(Sg(o,l.x,c.x,u.x,h.x),Sg(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}}var Nw=Object.freeze({__proto__:null,ArcCurve:xw,CatmullRomCurve3:yw,CubicBezierCurve:Rw,CubicBezierCurve3:Cw,EllipseCurve:fy,LineCurve:Pw,LineCurve3:Lw,QuadraticBezierCurve:Iw,QuadraticBezierCurve3:gm,SplineCurve:dy});class sl extends St{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=nt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,h=new B,p=new Ae,f=new B,m=new B,S=new B;let _=0,d=0;for(let g=0;g<=e.length-1;g++)switch(g){case 0:_=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,f.x=d*1,f.y=-_,f.z=d*0,S.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:S.normalize(),l.push(S.x,S.y,S.z);break;default:_=e[g+1].x-e[g].x,d=e[g+1].y-e[g].y,f.x=d*1,f.y=-_,f.z=d*0,m.copy(f),f.x+=S.x,f.y+=S.y,f.z+=S.z,f.normalize(),l.push(f.x,f.y,f.z),S.copy(m)}for(let g=0;g<=t;g++){const x=i+g*u*r,y=Math.sin(x),T=Math.cos(x);for(let M=0;M<=e.length-1;M++){h.x=e[M].x*y,h.y=e[M].y,h.z=e[M].x*T,a.push(h.x,h.y,h.z),p.x=g/t,p.y=M/(e.length-1),o.push(p.x,p.y);const v=l[3*M+0]*y,w=l[3*M+1],P=l[3*M+0]*T;c.push(v,w,P)}}for(let g=0;g<t;g++)for(let x=0;x<e.length-1;x++){const y=x+g*e.length,T=y,M=y+e.length,v=y+e.length+1,w=y+1;s.push(T,M,w),s.push(v,w,M)}this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.points,e.segments,e.phiStart,e.phiLength)}}class or extends St{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,p=t/l,f=[],m=[],S=[],_=[];for(let d=0;d<u;d++){const g=d*p-a;for(let x=0;x<c;x++){const y=x*h-s;m.push(y,-g,0),S.push(0,0,1),_.push(x/o),_.push(1-d/l)}}for(let d=0;d<l;d++)for(let g=0;g<o;g++){const x=g+c*d,y=g+c*(d+1),T=g+1+c*(d+1),M=g+1+c*d;f.push(x,y,M),f.push(y,T,M)}this.setIndex(f),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(S,3)),this.setAttribute("uv",new Je(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new or(e.width,e.height,e.widthSegments,e.heightSegments)}}class vm extends St{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let h=e;const p=(t-e)/r,f=new B,m=new Ae;for(let S=0;S<=r;S++){for(let _=0;_<=i;_++){const d=s+_/i*a;f.x=h*Math.cos(d),f.y=h*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,u.push(m.x,m.y)}h+=p}for(let S=0;S<r;S++){const _=S*(i+1);for(let d=0;d<i;d++){const g=d+_,x=g,y=g+i+1,T=g+i+2,M=g+1;o.push(x,y,M),o.push(y,T,M)}}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vm(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Jt extends St{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new B,p=new B,f=[],m=[],S=[],_=[];for(let d=0;d<=i;d++){const g=[],x=d/i,y=a+x*o,T=e*Math.cos(y),M=Math.sqrt(e*e-T*T);let v=0;d===0&&a===0?v=.5/t:d===i&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const P=w/t,b=r+P*s;h.x=-M*Math.cos(b),h.y=T,h.z=M*Math.sin(b),m.push(h.x,h.y,h.z),p.copy(h).normalize(),S.push(p.x,p.y,p.z),_.push(P+v,1-x),g.push(c++)}u.push(g)}for(let d=0;d<i;d++)for(let g=0;g<t;g++){const x=u[d][g+1],y=u[d][g],T=u[d+1][g],M=u[d+1][g+1];(d!==0||a>0)&&f.push(x,y,M),(d!==i-1||l<Math.PI)&&f.push(y,T,M)}this.setIndex(f),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(S,3)),this.setAttribute("uv",new Je(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class dn extends St{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],p=new B,f=new B,m=new B;for(let S=0;S<=i;S++){const _=a+S/i*o;for(let d=0;d<=r;d++){const g=d/r*s;f.x=(e+t*Math.cos(_))*Math.cos(g),f.y=(e+t*Math.cos(_))*Math.sin(g),f.z=t*Math.sin(_),c.push(f.x,f.y,f.z),p.x=e*Math.cos(g),p.y=e*Math.sin(g),m.subVectors(f,p).normalize(),u.push(m.x,m.y,m.z),h.push(d/r),h.push(S/i)}}for(let S=1;S<=i;S++)for(let _=1;_<=r;_++){const d=(r+1)*S+_-1,g=(r+1)*(S-1)+_-1,x=(r+1)*(S-1)+_,y=(r+1)*S+_;l.push(d,g,y),l.push(g,x,y)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class _m extends St{constructor(e=new gm(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new B,l=new B,c=new Ae;let u=new B;const h=[],p=[],f=[],m=[];S(),this.setIndex(m),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(p,3)),this.setAttribute("uv",new Je(f,2));function S(){for(let x=0;x<t;x++)_(x);_(s===!1?t:0),g(),d()}function _(x){u=e.getPointAt(x/t,u);const y=a.normals[x],T=a.binormals[x];for(let M=0;M<=r;M++){const v=M/r*Math.PI*2,w=Math.sin(v),P=-Math.cos(v);l.x=P*y.x+w*T.x,l.y=P*y.y+w*T.y,l.z=P*y.z+w*T.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function d(){for(let x=1;x<=t;x++)for(let y=1;y<=r;y++){const T=(r+1)*(x-1)+(y-1),M=(r+1)*x+(y-1),v=(r+1)*x+y,w=(r+1)*(x-1)+y;m.push(T,M,w),m.push(M,v,w)}}function g(){for(let x=0;x<=t;x++)for(let y=0;y<=r;y++)c.x=x/t,c.y=y/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new _m(new Nw[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Ra(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(wg(r))r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(wg(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function zn(n){const e={};for(let t=0;t<n.length;t++){const i=Ra(n[t]);for(const r in i)e[r]=i[r]}return e}function wg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Dw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function py(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Jo={clone:Ra,merge:zn};var Uw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tn extends zi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uw,this.fragmentShader=zw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ra(e.uniforms),this.uniformsGroups=Dw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ae().fromArray(r.value);break;case"v3":this.uniforms[i].value=new B().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Bt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class my extends Tn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ot extends zi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fw extends zi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=ku,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Eg extends zi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Oe(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Ow extends zi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Aa,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=ku,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class kw extends zi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=LS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bw extends zi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class al extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class gy extends al{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Zh=new pt,Tg=new B,Ag=new B;class xm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Tg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Tg),Ag.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ag),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Zh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Zh,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Ko||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ec=new B,tc=new As,ki=new B;class vy extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ec,tc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ec,tc,ki),ki.x===1&&ki.y===1&&ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ec,tc,ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const wr=new B,bg=new Ae,Rg=new Ae;class $n extends vy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=mu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mu*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wr.x,wr.y).multiplyScalar(-e/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wr.x,wr.y).multiplyScalar(-e/wr.z)}getViewSize(e,t){return this.getViewBounds(e,bg,Rg),t.subVectors(Rg,bg)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Sh*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Hw extends xm{constructor(){super(new $n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=mu*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class ym extends al{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new Hw}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Gw extends xm{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0}}class xu extends al{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Gw}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Mm extends vy{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Vw extends xm{constructor(){super(new Mm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zd extends al{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new Vw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const qs=-90,$s=1;class Jd extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $n(qs,$s,e,t);r.layers=this.layers,this.add(r);const s=new $n(qs,$s,e,t);s.layers=this.layers,this.add(s);const a=new $n(qs,$s,e,t);a.layers=this.layers,this.add(a);const o=new $n(qs,$s,e,t);o.layers=this.layers,this.add(o);const l=new $n(qs,$s,e,t);l.layers=this.layers,this.add(l);const c=new $n(qs,$s,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,p,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Ww extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Xw{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Yw.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Yw(){this._document.hidden===!1&&this.reset()}function Cg(n,e,t,i){const r=qw(i);switch(t){case Wx:return n*e;case am:return n*e/r.components*r.byteLength;case om:return n*e/r.components*r.byteLength;case Ms:return n*e*2/r.components*r.byteLength;case lm:return n*e*2/r.components*r.byteLength;case Xx:return n*e*3/r.components*r.byteLength;case Xi:return n*e*4/r.components*r.byteLength;case cm:return n*e*4/r.components*r.byteLength;case Lc:case Ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nc:case Dc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yd:case Sd:return Math.max(n,16)*Math.max(e,8)/4;case xd:case Md:return Math.max(n,8)*Math.max(e,8)/2;case wd:case Ed:case Ad:case bd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Td:case cu:case Rd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Cd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Pd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ld:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Id:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Dd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ud:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case zd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Fd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Od:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case kd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Bd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Hd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Gd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vd:case Wd:case Xd:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yd:case qd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case uu:case $d:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qw(n){switch(n){case ai:case Bx:return{byteLength:1,components:1};case $o:case Hx:case kn:return{byteLength:2,components:1};case rm:case sm:return{byteLength:2,components:4};case Ki:case im:case Pi:return{byteLength:4,components:1};case Gx:case Vx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Zp}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Zp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function _y(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function $w(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let p=0;for(let f=1;f<h.length;f++){const m=h[p],S=h[f];S.start<=m.start+m.count+1?m.count=Math.max(m.count,S.start+S.count-m.start):(++p,h[p]=S)}h.length=p+1;for(let f=0,m=h.length;f<m;f++){const S=h[f];n.bufferSubData(c,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var Kw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zw=`#ifdef USE_ALPHAHASH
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
#endif`,Jw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tE=`#ifdef USE_AOMAP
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
#endif`,nE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iE=`#ifdef USE_BATCHING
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
#endif`,rE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lE=`#ifdef USE_IRIDESCENCE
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
#endif`,cE=`#ifdef USE_BUMPMAP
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
#endif`,uE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_E=`#define PI 3.141592653589793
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
} // validated`,xE=`vec3 transformedNormal = objectNormal;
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
#endif`,yE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ME=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,SE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,EE="gl_FragColor = linearToOutputTexel( gl_FragColor );",TE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AE=`#ifdef USE_ENVMAP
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
#endif`,bE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RE=`#ifdef USE_ENVMAP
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
#endif`,CE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PE=`#ifdef USE_ENVMAP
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
#endif`,LE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,IE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,DE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,UE=`#ifdef USE_GRADIENTMAP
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
}`,zE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,BE=`#ifdef USE_ENVMAP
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
#endif`,HE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,GE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,VE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,XE=`PhysicalMaterial material;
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
#endif`,YE=`uniform sampler2D dfgLUT;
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
}`,qE=`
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
#endif`,$E=`#if defined( RE_IndirectDiffuse )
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
#endif`,KE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ZE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,JE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r2=`#if defined( USE_POINTS_UV )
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
#endif`,s2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l2=`#if defined( USE_MORPHCOLORS )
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
#endif`,c2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u2=`#ifdef USE_MORPHTARGETS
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
#endif`,h2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,v2=`#ifdef USE_NORMALMAP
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
#endif`,_2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,w2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,N2=`float getShadowMask() {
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
}`,D2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U2=`#ifdef USE_SKINNING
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
#endif`,z2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F2=`#ifdef USE_SKINNING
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
#endif`,O2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G2=`#ifdef USE_TRANSMISSION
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
#endif`,V2=`#ifdef USE_TRANSMISSION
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
#endif`,W2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K2=`uniform sampler2D t2D;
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
}`,Z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J2=`uniform float backgroundBlurriness;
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
}`,Q2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eT=`#include <common>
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
}`,tT=`#if DEPTH_PACKING == 3200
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
}`,nT=`#define DISTANCE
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
}`,iT=`#define DISTANCE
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
}`,rT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aT=`uniform float scale;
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
}`,oT=`uniform vec3 diffuse;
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
}`,lT=`#include <common>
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
}`,cT=`uniform vec3 diffuse;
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
}`,uT=`#define LAMBERT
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
}`,hT=`#define LAMBERT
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
}`,fT=`#define MATCAP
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
}`,dT=`#define MATCAP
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
}`,pT=`#define NORMAL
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
}`,mT=`#define NORMAL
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
}`,gT=`#define PHONG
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
}`,vT=`#define PHONG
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
}`,_T=`#define STANDARD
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
}`,xT=`#define STANDARD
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
}`,yT=`#define TOON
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
}`,MT=`#define TOON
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
}`,ST=`uniform float size;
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
}`,wT=`uniform vec3 diffuse;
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
}`,ET=`#include <common>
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
}`,TT=`uniform vec3 color;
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
}`,AT=`uniform float rotation;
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
}`,bT=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:Kw,alphahash_pars_fragment:Zw,alphamap_fragment:Jw,alphamap_pars_fragment:Qw,alphatest_fragment:jw,alphatest_pars_fragment:eE,aomap_fragment:tE,aomap_pars_fragment:nE,batching_pars_vertex:iE,batching_vertex:rE,begin_vertex:sE,beginnormal_vertex:aE,bsdfs:oE,iridescence_fragment:lE,bumpmap_pars_fragment:cE,clipping_planes_fragment:uE,clipping_planes_pars_fragment:hE,clipping_planes_pars_vertex:fE,clipping_planes_vertex:dE,color_fragment:pE,color_pars_fragment:mE,color_pars_vertex:gE,color_vertex:vE,common:_E,defaultnormal_vertex:xE,displacementmap_pars_vertex:yE,displacementmap_vertex:ME,emissivemap_fragment:SE,emissivemap_pars_fragment:wE,colorspace_fragment:EE,colorspace_pars_fragment:TE,envmap_fragment:AE,envmap_common_pars_fragment:bE,envmap_pars_fragment:RE,envmap_pars_vertex:CE,envmap_physical_pars_fragment:BE,envmap_vertex:PE,fog_vertex:LE,fog_pars_vertex:IE,fog_fragment:NE,fog_pars_fragment:DE,gradientmap_pars_fragment:UE,lightmap_pars_fragment:zE,lights_lambert_fragment:FE,lights_lambert_pars_fragment:OE,lights_pars_begin:kE,lights_toon_fragment:HE,lights_toon_pars_fragment:GE,lights_phong_fragment:VE,lights_phong_pars_fragment:WE,lights_physical_fragment:XE,lights_physical_pars_fragment:YE,lights_fragment_begin:qE,lights_fragment_maps:$E,lights_fragment_end:KE,lightprobes_pars_fragment:ZE,logdepthbuf_fragment:JE,logdepthbuf_pars_fragment:QE,logdepthbuf_pars_vertex:jE,logdepthbuf_vertex:e2,map_fragment:t2,map_pars_fragment:n2,map_particle_fragment:i2,map_particle_pars_fragment:r2,metalnessmap_fragment:s2,metalnessmap_pars_fragment:a2,morphinstance_vertex:o2,morphcolor_vertex:l2,morphnormal_vertex:c2,morphtarget_pars_vertex:u2,morphtarget_vertex:h2,normal_fragment_begin:f2,normal_fragment_maps:d2,normal_pars_fragment:p2,normal_pars_vertex:m2,normal_vertex:g2,normalmap_pars_fragment:v2,clearcoat_normal_fragment_begin:_2,clearcoat_normal_fragment_maps:x2,clearcoat_pars_fragment:y2,iridescence_pars_fragment:M2,opaque_fragment:S2,packing:w2,premultiplied_alpha_fragment:E2,project_vertex:T2,dithering_fragment:A2,dithering_pars_fragment:b2,roughnessmap_fragment:R2,roughnessmap_pars_fragment:C2,shadowmap_pars_fragment:P2,shadowmap_pars_vertex:L2,shadowmap_vertex:I2,shadowmask_pars_fragment:N2,skinbase_vertex:D2,skinning_pars_vertex:U2,skinning_vertex:z2,skinnormal_vertex:F2,specularmap_fragment:O2,specularmap_pars_fragment:k2,tonemapping_fragment:B2,tonemapping_pars_fragment:H2,transmission_fragment:G2,transmission_pars_fragment:V2,uv_pars_fragment:W2,uv_pars_vertex:X2,uv_vertex:Y2,worldpos_vertex:q2,background_vert:$2,background_frag:K2,backgroundCube_vert:Z2,backgroundCube_frag:J2,cube_vert:Q2,cube_frag:j2,depth_vert:eT,depth_frag:tT,distance_vert:nT,distance_frag:iT,equirect_vert:rT,equirect_frag:sT,linedashed_vert:aT,linedashed_frag:oT,meshbasic_vert:lT,meshbasic_frag:cT,meshlambert_vert:uT,meshlambert_frag:hT,meshmatcap_vert:fT,meshmatcap_frag:dT,meshnormal_vert:pT,meshnormal_frag:mT,meshphong_vert:gT,meshphong_frag:vT,meshphysical_vert:_T,meshphysical_frag:xT,meshtoon_vert:yT,meshtoon_frag:MT,points_vert:ST,points_frag:wT,shadow_vert:ET,shadow_frag:TT,sprite_vert:AT,sprite_frag:bT},Le={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},Gi={basic:{uniforms:zn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:zn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:zn([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:zn([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:zn([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new Oe(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:zn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:zn([Le.points,Le.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:zn([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:zn([Le.common,Le.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:zn([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:zn([Le.sprite,Le.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distance:{uniforms:zn([Le.common,Le.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distance_vert,fragmentShader:et.distance_frag},shadow:{uniforms:zn([Le.lights,Le.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};Gi.physical={uniforms:zn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};const nc={r:0,b:0,g:0},RT=new pt,xy=new Ze;xy.set(-1,0,0,0,1,0,0,0,1);function CT(n,e,t,i,r,s){const a=new Oe(0);let o=r===!0?0:1,l,c,u=null,h=0,p=null;function f(g){let x=g.isScene===!0?g.background:null;if(x&&x.isTexture){const y=g.backgroundBlurriness>0;x=e.get(x,y)}return x}function m(g){let x=!1;const y=f(g);y===null?_(a,o):y&&y.isColor&&(_(y,1),x=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function S(g,x){const y=f(x);y&&y.isCubeTexture?(c===void 0&&(c=new it(new Ge(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:Ra(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,M,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(RT.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(xy),c.material.toneMapped=st.getTransfer(y.colorSpace)!==_t,(u!==y||h!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new it(new or(2,2),new Tn({name:"BackgroundMaterial",uniforms:Ra(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=st.getTransfer(y.colorSpace)!==_t,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,p=n.toneMapping),l.layers.enableAll(),g.unshift(l,l.geometry,l.material,0,0,null))}function _(g,x){g.getRGB(nc,py(n)),t.buffers.color.setClear(nc.r,nc.g,nc.b,x,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(g,x=1){a.set(g),o=x,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(g){o=g,_(a,o)},render:m,addToRenderList:S,dispose:d}}function PT(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,a=!1;function o(L,I,A,R,D){let H=!1;const N=h(L,R,A,I);s!==N&&(s=N,c(s.object)),H=f(L,R,A,D),H&&m(L,R,A,D),D!==null&&e.update(D,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(L,I,A,R),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(D).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function u(L){return n.deleteVertexArray(L)}function h(L,I,A,R){const D=R.wireframe===!0;let H=i[I.id];H===void 0&&(H={},i[I.id]=H);const N=L.isInstancedMesh===!0?L.id:0;let F=H[N];F===void 0&&(F={},H[N]=F);let O=F[A.id];O===void 0&&(O={},F[A.id]=O);let k=O[D];return k===void 0&&(k=p(l()),O[D]=k),k}function p(L){const I=[],A=[],R=[];for(let D=0;D<t;D++)I[D]=0,A[D]=0,R[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:A,attributeDivisors:R,object:L,attributes:{},index:null}}function f(L,I,A,R){const D=s.attributes,H=I.attributes;let N=0;const F=A.getAttributes();for(const O in F)if(F[O].location>=0){const X=D[O];let ee=H[O];if(ee===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),X===void 0||X.attribute!==ee||ee&&X.data!==ee.data)return!0;N++}return s.attributesNum!==N||s.index!==R}function m(L,I,A,R){const D={},H=I.attributes;let N=0;const F=A.getAttributes();for(const O in F)if(F[O].location>=0){let X=H[O];X===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(X=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(X=L.instanceColor));const ee={};ee.attribute=X,X&&X.data&&(ee.data=X.data),D[O]=ee,N++}s.attributes=D,s.attributesNum=N,s.index=R}function S(){const L=s.newAttributes;for(let I=0,A=L.length;I<A;I++)L[I]=0}function _(L){d(L,0)}function d(L,I){const A=s.newAttributes,R=s.enabledAttributes,D=s.attributeDivisors;A[L]=1,R[L]===0&&(n.enableVertexAttribArray(L),R[L]=1),D[L]!==I&&(n.vertexAttribDivisor(L,I),D[L]=I)}function g(){const L=s.newAttributes,I=s.enabledAttributes;for(let A=0,R=I.length;A<R;A++)I[A]!==L[A]&&(n.disableVertexAttribArray(A),I[A]=0)}function x(L,I,A,R,D,H,N){N===!0?n.vertexAttribIPointer(L,I,A,D,H):n.vertexAttribPointer(L,I,A,R,D,H)}function y(L,I,A,R){S();const D=R.attributes,H=A.getAttributes(),N=I.defaultAttributeValues;for(const F in H){const O=H[F];if(O.location>=0){let k=D[F];if(k===void 0&&(F==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),F==="instanceColor"&&L.instanceColor&&(k=L.instanceColor)),k!==void 0){const X=k.normalized,ee=k.itemSize,ne=e.get(k);if(ne===void 0)continue;const K=ne.buffer,ie=ne.type,oe=ne.bytesPerElement,me=ie===n.INT||ie===n.UNSIGNED_INT||k.gpuType===im;if(k.isInterleavedBufferAttribute){const fe=k.data,be=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,ke=k.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Fe=0;Fe<O.locationSize;Fe++)d(O.location+Fe,fe.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Fe=0;Fe<O.locationSize;Fe++)_(O.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Fe=0;Fe<O.locationSize;Fe++)x(O.location+Fe,ee/O.locationSize,ie,X,be*oe,(ke+ee/O.locationSize*Fe)*oe,me)}else{if(k.isInstancedBufferAttribute){for(let fe=0;fe<O.locationSize;fe++)d(O.location+fe,k.meshPerAttribute);L.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let fe=0;fe<O.locationSize;fe++)_(O.location+fe);n.bindBuffer(n.ARRAY_BUFFER,K);for(let fe=0;fe<O.locationSize;fe++)x(O.location+fe,ee/O.locationSize,ie,X,ee*oe,ee/O.locationSize*fe*oe,me)}}else if(N!==void 0){const X=N[F];if(X!==void 0)switch(X.length){case 2:n.vertexAttrib2fv(O.location,X);break;case 3:n.vertexAttrib3fv(O.location,X);break;case 4:n.vertexAttrib4fv(O.location,X);break;default:n.vertexAttrib1fv(O.location,X)}}}}g()}function T(){P();for(const L in i){const I=i[L];for(const A in I){const R=I[A];for(const D in R){const H=R[D];for(const N in H)u(H[N].object),delete H[N];delete R[D]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;const I=i[L.id];for(const A in I){const R=I[A];for(const D in R){const H=R[D];for(const N in H)u(H[N].object),delete H[N];delete R[D]}}delete i[L.id]}function v(L){for(const I in i){const A=i[I];for(const R in A){const D=A[R];if(D[L.id]===void 0)continue;const H=D[L.id];for(const N in H)u(H[N].object),delete H[N];delete D[L.id]}}}function w(L){for(const I in i){const A=i[I],R=L.isInstancedMesh===!0?L.id:0,D=A[R];if(D!==void 0){for(const H in D){const N=D[H];for(const F in N)u(N[F].object),delete N[F];delete D[H]}delete A[R],Object.keys(A).length===0&&delete i[I]}}}function P(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:_,disableUnusedAttributes:g}}function LT(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let p=0;for(let f=0;f<u;f++)p+=c[f];t.update(p,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function IT(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(v){return!(v!==Xi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const w=v===kn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ai&&v!==Pi&&!w&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:S,maxCubemapSize:_,maxAttributes:d,maxVertexUniforms:g,maxVaryings:x,maxFragmentUniforms:y,maxSamples:T,samples:M}}function NT(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new br,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const f=h.length!==0||p||i!==0||r;return r=p,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,f){const m=h.clippingPlanes,S=h.clipIntersection,_=h.clipShadows,d=n.get(h);if(!r||m===null||m.length===0||s&&!_)s?u(null):c();else{const g=s?0:i,x=g*4;let y=d.clippingState||null;l.value=y,y=u(m,p,x,f);for(let T=0;T!==x;++T)y[T]=t[T];d.clippingState=y,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,f,m){const S=h!==null?h.length:0;let _=null;if(S!==0){if(_=l.value,m!==!0||_===null){const d=f+S*4,g=p.matrixWorldInverse;o.getNormalMatrix(g),(_===null||_.length<d)&&(_=new Float32Array(d));for(let x=0,y=f;x!==S;++x,y+=4)a.copy(h[x]).applyMatrix4(g,o),a.normal.toArray(_,y),_[y+3]=a.constant}l.value=_,l.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,_}}class Sm extends Bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new cy(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ge(5,5,5),s=new Tn({name:"CubemapFromEquirect",uniforms:Ra(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:ps});s.uniforms.tEquirect.value=t;const a=new it(r,s),o=t.minFilter;return t.minFilter===Nr&&(t.minFilter=Zn),new Jd(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Pg=256,DT=3,UT=20,yy=256,My=16,zT=3,FT=new B,OT=new Oe;class Qo{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Jd(1,10,null),this._boxMesh=new it(new Ge(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=FT}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,S=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(e.background=l.getClearColor(OT));const _=new Jd(i,r,u);return _.position.copy(o),_.update(l,e),l.autoClear=h,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=m,e.background=S,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ig(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pg,WS(e))}_fromTexture(e,t){e.mapping===Ea||e.mapping===Yo?this._setSize(e.image.length===0?Pg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Lg(e,!1,!1),i=Math.log2(e)-DT;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Lg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ea||e.mapping===Yo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ng()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ig()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=kT(),this._integrationMaterial=BT());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/My);for(let a=0;a<=i;a++){const o=Qo.lodToRoughness(a,i);if(a>i-zT)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(yy*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=HT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Lg(n,e,t){return new Sm(n,{minFilter:Nr,generateMipmaps:e,type:kn,colorSpace:hu,depthBuffer:t})}function ol(n,e,t){return new Tn({name:n,uniforms:e,vertexShader:et.cube_vert,fragmentShader:t,side:Rn,blending:ps,depthTest:!1,depthWrite:!1})}function kT(){return ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yy}u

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
	`)}function BT(){return ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:My}},`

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
	`)}function HT(){return ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${UT}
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
	`)}function Ig(){return ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ng(){return ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function GT(n){let e=new WeakMap,t=new WeakMap,i=null;function r(p,f=!1){return p==null?null:f?a(p):s(p)}function s(p){if(p&&p.isTexture){const f=p.mapping;if(f===_h||f===xh)if(e.has(p)){const m=e.get(p).texture;return o(m,p.mapping)}else{const m=p.image;if(m&&m.height>0){const S=new Sm(m.height);return S.fromEquirectangularTexture(n,p),e.set(p,S),p.addEventListener("dispose",c),o(S.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const f=p.mapping,m=f===_h||f===xh,S=f===Ea||f===Yo;if(m||S){let _=t.get(p);const d=_!==void 0?_.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==d)return i===null&&(i=new Qo(n)),_=m?i.fromEquirectangular(p,_):i.fromCubemap(p,_),_.texture.pmremVersion=p.pmremVersion,t.set(p,_),_.texture;if(_!==void 0)return _.texture;{const g=p.image;return m&&g&&g.height>0||S&&g&&l(g)?(i===null&&(i=new Qo(n)),_=m?i.fromEquirectangular(p):i.fromCubemap(p),_.texture.pmremVersion=p.pmremVersion,t.set(p,_),p.addEventListener("dispose",u),_.texture):null}}}return p}function o(p,f){return f===_h?p.mapping=Ea:f===xh&&(p.mapping=Yo),p}function l(p){let f=0;const m=6;for(let S=0;S<m;S++)p[S]!==void 0&&f++;return f===m}function c(p){const f=p.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(p){const f=p.target;f.removeEventListener("dispose",u);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function VT(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Uc("WebGLRenderer: "+i+" extension not supported."),r}}}function WT(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(m=>delete r[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const _ in m.attributes)e.remove(m.attributes[_]);m.removeEventListener("dispose",o),delete r[m.id],a.unregister(m);const S=s.get(m);S&&(e.remove(S),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),t.memory.geometries++),S}function u(m){const S=m.attributes;for(const _ in S)e.update(S[_],n.ARRAY_BUFFER)}function h(m){const S=m.index,_=m.attributes.position;let d=0;if(_===void 0)return;const g=S!==null?S.array.length:_.array.length/3-1,x=_.count>=65535?iy:ny,y=new x(Math.ceil(g/3)*6,1),T=y.array;if(S!==null){const v=S.array;d=S.version;for(let w=0,P=0;w<g;w+=3){const b=v[w+0],L=v[w+1],I=v[w+2];T[P++]=b,T[P++]=L,T[P++]=L,T[P++]=I,T[P++]=I,T[P++]=b}}else{d=_.version;for(let v=0,w=0;v<g;v+=3){const P=v+0,b=v+1,L=v+2;T[w++]=P,T[w++]=b,T[w++]=b,T[w++]=L,T[w++]=L,T[w++]=P}}y.version=d;const M=s.get(m);M&&e.remove(M),s.set(m,y)}function p(m){const S=s.get(m);if(S){const _=m.index;_!==null&&S.version<_.version&&h(m)}else h(m);return s.get(m)}function f(){for(const m in r){const S=r[m].deref();S!==void 0&&l(S)}}return{get:c,update:u,getWireframeAttribute:p,dispose:f}}function XT(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,p){n.drawElements(i,p,s,h*a),t.update(p,i,1)}function c(h,p,f){f!==0&&(n.drawElementsInstanced(i,p,s,h*a,f),t.update(p,i,f))}function u(h,p,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,f);let S=0;for(let _=0;_<f;_++)S+=p[_];t.update(S,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function YT(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:ft("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function qT(n,e,t){const i=new WeakMap,r=new Bt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==h){let b=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",b)};var f=b;p!==void 0&&p.texture.dispose();const m=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;m===!0&&(y=1),S===!0&&(y=2),_===!0&&(y=3);let T=o.attributes.position.count*y,M=1;T>e.maxTextureSize&&(M=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const v=new Float32Array(T*M*4*h),w=new jx(v,T,M,h);w.type=Pi,w.needsUpdate=!0;const P=y*4;for(let L=0;L<h;L++){const I=d[L],A=g[L],R=x[L],D=T*M*4*L;for(let H=0;H<I.count;H++){const N=H*P;m===!0&&(r.fromBufferAttribute(I,H),v[D+N+0]=r.x,v[D+N+1]=r.y,v[D+N+2]=r.z,v[D+N+3]=0),S===!0&&(r.fromBufferAttribute(A,H),v[D+N+4]=r.x,v[D+N+5]=r.y,v[D+N+6]=r.z,v[D+N+7]=0),_===!0&&(r.fromBufferAttribute(R,H),v[D+N+8]=r.x,v[D+N+9]=r.y,v[D+N+10]=r.z,v[D+N+11]=R.itemSize===4?r.w:1)}}p={count:h,texture:w,size:new Ae(T,M)},i.set(o,p),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];const S=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",S),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function $T(n,e,t,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,h=c.geometry,p=e.get(c,h);if(s.get(p)!==u&&(e.update(p),s.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return p}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const KT={[Jp]:"LINEAR_TONE_MAPPING",[Qp]:"REINHARD_TONE_MAPPING",[jp]:"CINEON_TONE_MAPPING",[Bu]:"ACES_FILMIC_TONE_MAPPING",[tm]:"AGX_TONE_MAPPING",[nm]:"NEUTRAL_TONE_MAPPING",[em]:"CUSTOM_TONE_MAPPING"};function ZT(n,e,t,i,r,s){const a=new Bn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new St;u.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Je([0,2,0,0,2,0],2));const h=new my({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new it(u,h),f=new Mm(-1,1,1,-1,0,1);let m=null,S=null,_=!1,d,g=null,x=[],y=!1;this.setSize=function(T,M){a.setSize(T,M),o!==null&&o.setSize(T,M),l!==null&&l.setSize(T,M);for(let v=0;v<x.length;v++){const w=x[v];w.setSize&&w.setSize(T,M)}},this.setEffects=function(T){x=T,y=x.length>0&&x[0].isRenderPass===!0;const M=a.width,v=a.height;x.length>0&&o===null&&(o=new Bn(M,v,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new Bn(M,v,{type:kn,depthBuffer:!1,stencilBuffer:!1}));const w=r===!0&&x.some(P=>P.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new ba(M,v),s===!0&&(c.format=Dr,c.type=Ta)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let P=0;P<x.length;P++){const b=x[P];b.setSize&&b.setSize(M,v),w&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(T,M){if(_||T.toneMapping===cr&&x.length===0)return!1;if(g=M,M!==null){const v=M.width,w=M.height;(a.width!==v||a.height!==w)&&this.setSize(v,w)}return y===!1&&T.setRenderTarget(a),d=T.toneMapping,T.toneMapping=cr,!0},this.hasRenderPass=function(){return y},this.end=function(T,M){T.toneMapping=d,_=!0;let v=a,w=o;for(let P=0;P<x.length;P++){const b=x[P];b.enabled!==!1&&(b.render(T,w,v,M),b.needsSwap!==!1&&(v=w,w=w===o?l:o))}if(m!==T.outputColorSpace||S!==T.toneMapping){m=T.outputColorSpace,S=T.toneMapping,h.defines={},st.getTransfer(m)===_t&&(h.defines.SRGB_TRANSFER="");const P=KT[S];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(g),T.render(p,f),g=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const Sy=new Cn,wy=new ba(1,1),Ey=new uy(1),Ty=new jx,Ay=new ZS,by=new cy,Dg=[],Ug=[],zg=new Float32Array(16),Fg=new Float32Array(9),Og=new Float32Array(4);function Na(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Dg[r];if(s===void 0&&(s=new Float32Array(r),Dg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vu(n,e){let t=Ug[e];t===void 0&&(t=new Int32Array(e),Ug[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function JT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function QT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function jT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function eA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function tA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Og.set(i),n.uniformMatrix2fv(this.addr,!1,Og),tn(t,i)}}function nA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;Fg.set(i),n.uniformMatrix3fv(this.addr,!1,Fg),tn(t,i)}}function iA(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;zg.set(i),n.uniformMatrix4fv(this.addr,!1,zg),tn(t,i)}}function rA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function sA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function aA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function oA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function lA(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function uA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function hA(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function Wu(n){return n.version===0&&(n.compareFunction=$x,n.needsUpdate=!0),n}function fA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Wu(wy):s=Sy,t.setTexture2D(e||s,r)}function dA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ay,r)}function pA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Wu(Ey):s=by,t.setTextureCube(e||s,r)}function mA(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ty,r)}function gA(n){switch(n){case 5126:return JT;case 35664:return QT;case 35665:return jT;case 35666:return eA;case 35674:return tA;case 35675:return nA;case 35676:return iA;case 5124:case 35670:return rA;case 35667:case 35671:return sA;case 35668:case 35672:return aA;case 35669:case 35673:return oA;case 5125:return lA;case 36294:return cA;case 36295:return uA;case 36296:return hA;case 35678:case 36198:case 36298:case 36306:case 35682:return fA;case 35679:case 36299:case 36307:return dA;case 35680:case 36300:case 36308:case 36293:return pA;case 36289:case 36303:case 36311:case 36292:return mA}}function vA(n,e){n.uniform1fv(this.addr,e)}function _A(n,e){const t=Na(e,this.size,2);n.uniform2fv(this.addr,t)}function xA(n,e){const t=Na(e,this.size,3);n.uniform3fv(this.addr,t)}function yA(n,e){const t=Na(e,this.size,4);n.uniform4fv(this.addr,t)}function MA(n,e){const t=Na(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function SA(n,e){const t=Na(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function wA(n,e){const t=Na(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function EA(n,e){n.uniform1iv(this.addr,e)}function TA(n,e){n.uniform2iv(this.addr,e)}function AA(n,e){n.uniform3iv(this.addr,e)}function bA(n,e){n.uniform4iv(this.addr,e)}function RA(n,e){n.uniform1uiv(this.addr,e)}function CA(n,e){n.uniform2uiv(this.addr,e)}function PA(n,e){n.uniform3uiv(this.addr,e)}function LA(n,e){n.uniform4uiv(this.addr,e)}function IA(n,e,t){const i=this.cache,r=e.length,s=Vu(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Wu(wy):a=Sy;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function NA(n,e,t){const i=this.cache,r=e.length,s=Vu(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ay,s[a])}function DA(n,e,t){const i=this.cache,r=e.length,s=Vu(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Wu(Ey):a=by;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function UA(n,e,t){const i=this.cache,r=e.length,s=Vu(t,r);en(i,s)||(n.uniform1iv(this.addr,s),tn(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Ty,s[a])}function zA(n){switch(n){case 5126:return vA;case 35664:return _A;case 35665:return xA;case 35666:return yA;case 35674:return MA;case 35675:return SA;case 35676:return wA;case 5124:case 35670:return EA;case 35667:case 35671:return TA;case 35668:case 35672:return AA;case 35669:case 35673:return bA;case 5125:return RA;case 36294:return CA;case 36295:return PA;case 36296:return LA;case 35678:case 36198:case 36298:case 36306:case 35682:return IA;case 35679:case 36299:case 36307:return NA;case 35680:case 36300:case 36308:case 36293:return DA;case 36289:case 36303:case 36311:case 36292:return UA}}class FA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gA(t.type)}}class OA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zA(t.type)}}class kA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Jh=/(\w+)(\])?(\[|\.)?/g;function kg(n,e){n.seq.push(e),n.map[e.id]=e}function BA(n,e,t){const i=n.name,r=i.length;for(Jh.lastIndex=0;;){const s=Jh.exec(i),a=Jh.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){kg(t,c===void 0?new FA(o,n,e):new OA(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new kA(o),kg(t,h)),t=h}}}class zc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);BA(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Bg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const HA=37297;let GA=0;function VA(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Hg=new Ze;function WA(n){st._getMatrix(Hg,st.workingColorSpace,n);const e=`mat3( ${Hg.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case fu:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Gg(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+VA(n.getShaderSource(e),o)}else return s}function XA(n,e){const t=WA(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const YA={[Jp]:"Linear",[Qp]:"Reinhard",[jp]:"Cineon",[Bu]:"ACESFilmic",[tm]:"AgX",[nm]:"Neutral",[em]:"Custom"};function qA(n,e){const t=YA[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ic=new B;function $A(){st.getLuminanceCoefficients(ic);const n=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function KA(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function ZA(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function JA(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ho(n){return n!==""}function Vg(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const QA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qd(n){return n.replace(QA,jA)}function jA(n,e){const t=et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qd(t)}const e3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xg(n){return n.replace(e3,t3)}function t3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Yg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const n3={[Pc]:"SHADOWMAP_TYPE_PCF",[uo]:"SHADOWMAP_TYPE_VSM"};function i3(n){return n3[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const r3={[Yo]:"ENVMAP_MODE_REFRACTION"};function s3(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":r3[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const a3={[ku]:"ENVMAP_BLENDING_MULTIPLY",[RS]:"ENVMAP_BLENDING_MIX",[CS]:"ENVMAP_BLENDING_ADD"};function o3(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":a3[n.combine]||"ENVMAP_BLENDING_NONE"}function l3(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=i3(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=s3(t),h=o3(t),p=KA(t),f=ZA(s),m=r.createProgram();let S,_,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ho).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(ho).join(`
`),_.length>0&&(_+=`
`)):(S=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),_=[Yg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cr?"#define TONE_MAPPING":"",t.toneMapping!==cr?et.tonemapping_pars_fragment:"",t.toneMapping!==cr?qA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,XA("linearToOutputTexel",t.outputColorSpace),$A(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),a=Qd(a),a=Vg(a,t),a=Wg(a,t),o=Qd(o),o=Vg(o,t),o=Wg(o,t),a=Xg(a),o=Xg(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,S=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",t.glslVersion===X0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===X0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const g=d+S+a,x=d+_+o,y=Bg(r,r.VERTEX_SHADER,g),T=Bg(r,r.FRAGMENT_SHADER,x);r.attachShader(m,y),r.attachShader(m,T),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function M(b){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(m)||"",I=r.getShaderInfoLog(y)||"",A=r.getShaderInfoLog(T)||"",R=L.trim(),D=I.trim(),H=A.trim();let N=!0,F=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,y,T);else{const O=Gg(r,y,"vertex"),k=Gg(r,T,"fragment");ft("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+R+`
`+O+`
`+k)}else R!==""?We("WebGLProgram: Program Info Log:",R):(D===""||H==="")&&(F=!1);F&&(b.diagnostics={runnable:N,programLog:R,vertexShader:{log:D,prefix:S},fragmentShader:{log:H,prefix:_}})}r.deleteShader(y),r.deleteShader(T),v=new zc(r,m),w=JA(r,m)}let v;this.getUniforms=function(){return v===void 0&&M(this),v};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,HA)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=GA++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=T,this}let c3=0;class u3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new h3(e),t.set(e,i)),i}}class h3{constructor(e){this.id=c3++,this.code=e,this.usedTimes=0}}function f3(n){return n===Ms||n===cu||n===uu}function d3(n,e,t,i,r,s){const a=new ey,o=new u3,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,w,P,b,L,I){const A=b.fog,R=L.geometry,D=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?b.environment:null,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=e.get(v.envMap||D,H),F=p[v.type];let O=i.precision;v.precision!==null&&(O=i.getMaxPrecision(v.precision),O!==v.precision&&We("WebGLProgram.getParameters:",v.precision,"not supported, using",O,"instead."));const k=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,X=k!==void 0?k.length:0;let ee=0;R.morphAttributes.position!==void 0&&(ee=1),R.morphAttributes.normal!==void 0&&(ee=2),R.morphAttributes.color!==void 0&&(ee=3);let ne,K,ie,oe;if(F){const xe=Gi[F];ne=xe.vertexShader,K=xe.fragmentShader}else{ne=v.vertexShader,K=v.fragmentShader;const xe=o.getVertexShaderStage(v),Qe=o.getFragmentShaderStage(v);o.update(v,xe,Qe),ie=xe.id,oe=Qe.id}const me=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),be=L.isInstancedMesh===!0,ke=L.isBatchedMesh===!0,Fe=!!v.map,qe=!!v.matcap,$e=!!N,Ke=$e&&N.isPMREMTexture===!0,xt=!!v.aoMap,mt=!!v.lightMap,Ve=!!v.bumpMap&&v.wireframe===!1,lt=!!v.normalMap,Wt=!!v.displacementMap,wt=!!v.emissiveMap,Xt=!!v.metalnessMap,gt=!!v.roughnessMap,Yt=v.anisotropy>0,$=v.clearcoat>0,Lt=v.diffuseRoughness>0,tt=v.dispersion>0,ht=v.retroreflectivity>0,Te=v.iridescence>0,vt=v.sheen>0,Pe=v.transmission>0,Be=Yt&&!!v.anisotropyMap,U=$&&!!v.clearcoatMap,C=$&&!!v.clearcoatNormalMap,Q=$&&!!v.clearcoatRoughnessMap,ue=Lt&&!!v.diffuseRoughnessMap,he=Te&&!!v.iridescenceMap,ye=Te&&!!v.iridescenceThicknessMap,we=vt&&!!v.sheenColorMap,ce=vt&&!!v.sheenRoughnessMap,le=!!v.specularMap,pe=!!v.specularColorMap,V=!!v.specularIntensityMap,se=Pe&&!!v.transmissionMap,ae=Pe&&!!v.thicknessMap,G=!!v.gradientMap,_e=!!v.alphaMap,W=v.alphaTest>0,te=!!v.alphaHash,de=!!v.extensions;let j=cr;v.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(j=n.toneMapping);const ve=Ke?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,De={shaderID:F,shaderType:v.type,shaderName:v.name,vertexShader:ne,fragmentShader:K,defines:v.defines,customVertexShaderID:ie,customFragmentShaderID:oe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:O,batching:ke,batchingColor:ke&&L._colorsTexture!==null,instancing:be,instancingColor:be&&L.instanceColor!==null,instancingMorph:be&&L.morphTexture!==null,outputColorSpace:me===null?n.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Fe,matcap:qe,envMap:$e,envMapMode:$e&&N.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?ve.length-1:null,envMapSize:Ke?ve[0].width:null,aoMap:xt,lightMap:mt,bumpMap:Ve,normalMap:lt,displacementMap:Wt,emissiveMap:wt,normalMapObjectSpace:lt&&v.normalMapType===IS,normalMapTangentSpace:lt&&v.normalMapType===Aa,packedNormalMap:lt&&v.normalMapType===Aa&&f3(v.normalMap.format),metalnessMap:Xt,roughnessMap:gt,anisotropy:Yt,anisotropyMap:Be,clearcoat:$,clearcoatMap:U,clearcoatNormalMap:C,clearcoatRoughnessMap:Q,diffuseRoughness:Lt,diffuseRoughnessMap:ue,dispersion:tt,retroreflection:ht,iridescence:Te,iridescenceMap:he,iridescenceThicknessMap:ye,sheen:vt,sheenColorMap:we,sheenRoughnessMap:ce,specularMap:le,specularColorMap:pe,specularIntensityMap:V,transmission:Pe,transmissionMap:se,thicknessMap:ae,gradientMap:G,opaque:v.transparent===!1&&v.blending===Eo&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:W,alphaHash:te,combine:v.combine,mapUv:Fe&&f(v.map.channel),aoMapUv:xt&&f(v.aoMap.channel),lightMapUv:mt&&f(v.lightMap.channel),bumpMapUv:Ve&&f(v.bumpMap.channel),normalMapUv:lt&&f(v.normalMap.channel),displacementMapUv:Wt&&f(v.displacementMap.channel),emissiveMapUv:wt&&f(v.emissiveMap.channel),metalnessMapUv:Xt&&f(v.metalnessMap.channel),roughnessMapUv:gt&&f(v.roughnessMap.channel),anisotropyMapUv:Be&&f(v.anisotropyMap.channel),clearcoatMapUv:U&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:C&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:he&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:ce&&f(v.sheenRoughnessMap.channel),specularMapUv:le&&f(v.specularMap.channel),specularColorMapUv:pe&&f(v.specularColorMap.channel),specularIntensityMapUv:V&&f(v.specularIntensityMap.channel),transmissionMapUv:se&&f(v.transmissionMap.channel),thicknessMapUv:ae&&f(v.thicknessMap.channel),alphaMapUv:_e&&f(v.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(lt||Yt),vertexNormals:!!R.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!R.attributes.uv&&(Fe||_e),fog:!!A,useFog:v.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||R.attributes.normal===void 0&&lt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:ee,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:I.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:j,decodeVideoTexture:Fe&&v.map.isVideoTexture===!0&&st.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:wt&&v.emissiveMap.isVideoTexture===!0&&st.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ln,flipSided:v.side===Rn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:de&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&v.extensions.multiDraw===!0||ke)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function S(v){const w=[];if(v.shaderID?w.push(v.shaderID):(w.push(v.customVertexShaderID),w.push(v.customFragmentShaderID)),v.defines!==void 0)for(const P in v.defines)w.push(P),w.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(_(w,v),d(w,v),w.push(n.outputColorSpace)),w.push(v.customProgramCacheKey),w.join()}function _(v,w){v.push(w.precision),v.push(w.outputColorSpace),v.push(w.envMapMode),v.push(w.envMapPMREM),v.push(w.envMapMaxLod),v.push(w.envMapSize),v.push(w.mapUv),v.push(w.alphaMapUv),v.push(w.lightMapUv),v.push(w.aoMapUv),v.push(w.bumpMapUv),v.push(w.normalMapUv),v.push(w.displacementMapUv),v.push(w.emissiveMapUv),v.push(w.metalnessMapUv),v.push(w.roughnessMapUv),v.push(w.anisotropyMapUv),v.push(w.clearcoatMapUv),v.push(w.clearcoatNormalMapUv),v.push(w.clearcoatRoughnessMapUv),v.push(w.diffuseRoughnessMapUv),v.push(w.iridescenceMapUv),v.push(w.iridescenceThicknessMapUv),v.push(w.sheenColorMapUv),v.push(w.sheenRoughnessMapUv),v.push(w.specularMapUv),v.push(w.specularColorMapUv),v.push(w.specularIntensityMapUv),v.push(w.transmissionMapUv),v.push(w.thicknessMapUv),v.push(w.combine),v.push(w.fogExp2),v.push(w.sizeAttenuation),v.push(w.morphTargetsCount),v.push(w.numSunLights),v.push(w.numDirLights),v.push(w.numPointLights),v.push(w.numSpotLights),v.push(w.numSpotLightMaps),v.push(w.numHemiLights),v.push(w.numRectAreaLights),v.push(w.numSunLightShadows),v.push(w.numDirLightShadows),v.push(w.numPointLightShadows),v.push(w.numSpotLightShadows),v.push(w.numSpotLightShadowsWithMaps),v.push(w.numLightProbes),v.push(w.numLightProbeGrids),v.push(w.shadowMapType),v.push(w.toneMapping),v.push(w.numClippingPlanes),v.push(w.numClipIntersection),v.push(w.depthPacking)}function d(v,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function g(v){const w=p[v.type];let P;if(w){const b=Gi[w];P=Jo.clone(b.uniforms)}else P=v.uniforms;return P}function x(v,w){let P=u.get(w);return P!==void 0?++P.usedTimes:(P=new l3(n,w,v,r),c.push(P),u.set(w,P)),P}function y(v){if(--v.usedTimes===0){const w=c.indexOf(v);c[w]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:S,getUniforms:g,acquireProgram:x,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:M}}function p3(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function m3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function $g(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,m,S,_,d){let g=n[e];return g===void 0?(g={id:p.id,object:p,geometry:f,material:m,materialVariant:a(p),groupOrder:S,renderOrder:p.renderOrder,z:_,group:d},n[e]=g):(g.id=p.id,g.object=p,g.geometry=f,g.material=m,g.materialVariant=a(p),g.groupOrder=S,g.renderOrder=p.renderOrder,g.z=_,g.group=d),e++,g}function l(p,f,m,S,_,d,g){g.reversedDepth===!0&&(_=-_);const x=o(p,f,m,S,_,d);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):t.push(x)}function c(p,f,m,S,_,d){const g=o(p,f,m,S,_,d);m.transmission>0?i.unshift(g):m.transparent===!0?r.unshift(g):t.unshift(g)}function u(p,f){t.length>1&&t.sort(p||m3),i.length>1&&i.sort(f||qg),r.length>1&&r.sort(f||qg)}function h(){for(let p=e,f=n.length;p<f;p++){const m=n[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function g3(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new $g,n.set(i,[a])):r>=s.length?(a=new $g,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function v3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Oe};break;case"SpotLight":t={position:new B,direction:new B,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":t={color:new Oe,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function _3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let x3=0;function y3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function M3(n){const e=new v3,t=_3(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const r=new B,s=new pt,a=new pt;function o(c){let u=0,h=0,p=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let f=0,m=0,S=0,_=0,d=0,g=0,x=0,y=0,T=0,M=0,v=0,w=0,P=0,b=0;c.sort(y3);for(let I=0,A=c.length;I<A;I++){const R=c[I],D=R.color,H=R.intensity,N=R.distance;let F=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ms?F=R.shadow.map.texture:F=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)u+=D.r*H,h+=D.g*H,p+=D.b*H;else if(R.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(R.sh.coefficients[O],H);b++}else if(R.isSunLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const k=R.shadow,X=t.get(R);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[m]=X,i.sunShadowMap[m]=F;const ee=k.getViewportCount();for(let ne=0;ne<ee;ne++)i.sunShadowMatrix[S+ne]=k.getMatrix(ne),i.sunShadowCascade[S+ne]=k._cascadeData[ne];S+=ee,m++}i.sun[f]=O,f++}else if(R.isDirectionalLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const k=R.shadow,X=t.get(R);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,i.directionalShadow[_]=X,i.directionalShadowMap[_]=F,i.directionalShadowMatrix[_]=R.shadow.matrix,T++}i.directional[_]=O,_++}else if(R.isSpotLight){const O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(D).multiplyScalar(H),O.distance=N,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,i.spot[g]=O;const k=R.shadow;if(R.map&&(i.spotLightMap[w]=R.map,w++,k.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[g]=k.matrix,R.castShadow){const X=t.get(R);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,i.spotShadow[g]=X,i.spotShadowMap[g]=F,v++}g++}else if(R.isRectAreaLight){const O=e.get(R);O.color.copy(D).multiplyScalar(H),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),i.rectArea[x]=O,x++}else if(R.isPointLight){const O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const k=R.shadow,X=t.get(R);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,i.pointShadow[d]=X,i.pointShadowMap[d]=F,i.pointShadowMatrix[d]=R.shadow.matrix,M++}i.point[d]=O,d++}else if(R.isHemisphereLight){const O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(H),O.groundColor.copy(R.groundColor).multiplyScalar(H),i.hemi[y]=O,y++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;const L=i.hash;(L.sunLength!==f||L.directionalLength!==_||L.pointLength!==d||L.spotLength!==g||L.rectAreaLength!==x||L.hemiLength!==y||L.numSunShadows!==m||L.numDirectionalShadows!==T||L.numPointShadows!==M||L.numSpotShadows!==v||L.numSpotMaps!==w||L.numLightProbes!==b)&&(i.sun.length=f,i.directional.length=_,i.spot.length=g,i.rectArea.length=x,i.point.length=d,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+w-P,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=b,L.sunLength=f,L.directionalLength=_,L.pointLength=d,L.spotLength=g,L.rectAreaLength=x,L.hemiLength=y,L.numSunShadows=m,L.numDirectionalShadows=T,L.numPointShadows=M,L.numSpotShadows=v,L.numSpotMaps=w,L.numLightProbes=b,i.version=x3++)}function l(c,u){let h=0,p=0,f=0,m=0,S=0,_=0;const d=u.matrixWorldInverse;for(let g=0,x=c.length;g<x;g++){const y=c[g];if(y.isSunLight){const T=i.sun[h];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(d),h++}else if(y.isDirectionalLight){const T=i.directional[p];T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),p++}else if(y.isSpotLight){const T=i.spot[m];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),T.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(d),m++}else if(y.isRectAreaLight){const T=i.rectArea[S];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),a.identity(),s.copy(y.matrixWorld),s.premultiply(d),a.extractRotation(s),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),S++}else if(y.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(d),f++}else if(y.isHemisphereLight){const T=i.hemi[_];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(d),_++}}}return{setup:o,setupView:l,state:i}}function Kg(n){const e=new M3(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),r.sort((h,p)=>h.priority-p.priority||h.id-p.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S3(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Kg(n),e.set(r,[o])):s>=a.length?(o=new Kg(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const w3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E3=`uniform sampler2D shadow_pass;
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
}`,T3=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],A3=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Zg=new pt,to=new B,Qh=new B;function b3(n,e,t){let i=new Zo;const r=new Ae,s=new Ae,a=new Bt,o=new kw,l=new Bw,c={},u=t.maxTextureSize,h={[ys]:Rn,[Rn]:ys,[ln]:ln},p=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:w3,fragmentShader:E3}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const m=new St;m.setAttribute("position",new Ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new it(m,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pc;let d=this.type;this.render=function(M,v,w){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||M.length===0)return;this.type===zx&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pc);const P=n.getRenderTarget(),b=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),I=n.state;I.setBlending(ps),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const A=d!==this.type;A&&v.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(D=>D.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,D=M.length;R<D;R++){const H=M[R],N=H.shadow;if(N===void 0){We("WebGLShadowMap:",H,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const F=N.getFrameExtents();r.multiply(F),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/F.x),r.x=s.x*F.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/F.y),r.y=s.y*F.y,N.mapSize.y=s.y));const O=n.state.buffers.depth.getReversed();if(N.camera._reversedDepth=O,N.map===null||A===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===uo){if(H.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Bn(r.x,r.y,{format:Ms,type:kn,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),N.map.texture.name=H.name+".shadowMap",N.map.depthTexture=new ba(r.x,r.y,Pi),N.map.depthTexture.name=H.name+".shadowMapDepth",N.map.depthTexture.format=Xr,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=fn,N.map.depthTexture.magFilter=fn}else H.isPointLight?(N.map=new Sm(r.x),N.map.depthTexture=new uy(r.x,Ki)):(N.map=new Bn(r.x,r.y),N.map.depthTexture=new ba(r.x,r.y,Ki)),N.map.depthTexture.name=H.name+".shadowMap",N.map.depthTexture.format=Xr,this.type===Pc?(N.map.depthTexture.compareFunction=O?qx:Yx,N.map.depthTexture.minFilter=Zn,N.map.depthTexture.magFilter=Zn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=fn,N.map.depthTexture.magFilter=fn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);const k=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();H.isPointLight!==!0&&N.updateMatrices(H,w);const X=N.camera.layers.mask&4294967294?N.camera.layers:w.layers;for(let ee=0;ee<k;ee++){const ne=N.getCamera(ee);if(H.isPointLight){const K=N.camera,ie=N.matrix,oe=H.distance||K.far;oe!==K.far&&(K.far=oe,K.updateProjectionMatrix()),to.setFromMatrixPosition(H.matrixWorld),K.position.copy(to),Qh.copy(K.position),Qh.add(T3[ee]),K.up.copy(A3[ee]),K.lookAt(Qh),K.updateMatrixWorld(),ie.makeTranslation(-to.x,-to.y,-to.z),Zg.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),N._frustum.setFromProjectionMatrix(Zg,K.coordinateSystem,K.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)n.setRenderTarget(N.map,ee),n.clear();else{ee===0&&(n.setRenderTarget(N.map),n.clear());const K=N.getViewport(ee);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),I.viewport(a)}i=N.getFrustum(ee),y(v,w,ne,H,X,this.type)}N.isPointLightShadow!==!0&&this.type===uo&&g(N,w),N.needsUpdate=!1}d=this.type,_.needsUpdate=!1,n.setRenderTarget(P,b,L)};function g(M,v){const w=e.update(S);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Bn(r.x,r.y,{format:Ms,type:kn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(v,null,w,p,S,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(v,null,w,f,S,null)}function x(M,v,w,P){let b=null;const L=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)b=L;else if(b=w.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const I=b.uuid,A=v.uuid;let R=c[I];R===void 0&&(R={},c[I]=R);let D=R[A];D===void 0&&(D=b.clone(),R[A]=D,v.addEventListener("dispose",T)),b=D}if(b.visible=v.visible,b.wireframe=v.wireframe,P===uo?b.side=v.shadowSide!==null?v.shadowSide:v.side:b.side=v.shadowSide!==null?v.shadowSide:h[v.side],b.alphaMap=v.alphaMap,b.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,b.map=v.map,b.clipShadows=v.clipShadows,b.clippingPlanes=v.clippingPlanes,b.clipIntersection=v.clipIntersection,b.displacementMap=v.displacementMap,b.displacementScale=v.displacementScale,b.displacementBias=v.displacementBias,b.wireframeLinewidth=v.wireframeLinewidth,b.linewidth=v.linewidth,w.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=n.properties.get(b);I.light=w}return b}function y(M,v,w,P,b,L){if(M.visible===!1)return;if(M.layers.test(b)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===uo)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);const R=e.update(M),D=M.material;if(Array.isArray(D)){const H=R.groups;for(let N=0,F=H.length;N<F;N++){const O=H[N],k=D[O.materialIndex];if(k&&k.visible){const X=x(M,k,P,L);M.onBeforeShadow(n,M,v,w,R,X,O),n.renderBufferDirect(w,null,R,X,M,O),M.onAfterShadow(n,M,v,w,R,X,O)}}}else if(D.visible){const H=x(M,D,P,L);M.onBeforeShadow(n,M,v,w,R,H,null),n.renderBufferDirect(w,null,R,H,M,null),M.onAfterShadow(n,M,v,w,R,H,null)}}const A=M.children;for(let R=0,D=A.length;R<D;R++)y(A[R],v,w,P,b,L)}function T(M){M.target.removeEventListener("dispose",T);for(const w in c){const P=c[w],b=M.target.uuid;b in P&&(P[b].dispose(),delete P[b])}}}function R3(n,e){function t(){let V=!1;const se=new Bt;let ae=null;const G=new Bt(0,0,0,0);return{setMask:function(_e){ae!==_e&&!V&&(n.colorMask(_e,_e,_e,_e),ae=_e)},setLocked:function(_e){V=_e},setClear:function(_e,W,te,de,j){j===!0&&(_e*=de,W*=de,te*=de),se.set(_e,W,te,de),G.equals(se)===!1&&(n.clearColor(_e,W,te,de),G.copy(se))},reset:function(){V=!1,ae=null,G.set(-1,0,0,0)}}}function i(){let V=!1,se=!1,ae=null,G=null,_e=null;return{setReversed:function(W){if(se!==W){const te=e.get("EXT_clip_control");W?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),se=W;const de=_e;_e=null,this.setClear(de)}},getReversed:function(){return se},setTest:function(W){W?fe(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(W){ae!==W&&!V&&(n.depthMask(W),ae=W)},setFunc:function(W){if(se&&(W=GS[W]),G!==W){switch(W){case hd:n.depthFunc(n.NEVER);break;case fd:n.depthFunc(n.ALWAYS);break;case dd:n.depthFunc(n.LESS);break;case Xo:n.depthFunc(n.LEQUAL);break;case pd:n.depthFunc(n.EQUAL);break;case md:n.depthFunc(n.GEQUAL);break;case gd:n.depthFunc(n.GREATER);break;case vd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}G=W}},setLocked:function(W){V=W},setClear:function(W){_e!==W&&(_e=W,se&&(W=1-W),n.clearDepth(W))},reset:function(){V=!1,ae=null,G=null,_e=null,se=!1}}}function r(){let V=!1,se=null,ae=null,G=null,_e=null,W=null,te=null,de=null,j=null;return{setTest:function(ve){V||(ve?fe(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(ve){se!==ve&&!V&&(n.stencilMask(ve),se=ve)},setFunc:function(ve,De,xe){(ae!==ve||G!==De||_e!==xe)&&(n.stencilFunc(ve,De,xe),ae=ve,G=De,_e=xe)},setOp:function(ve,De,xe){(W!==ve||te!==De||de!==xe)&&(n.stencilOp(ve,De,xe),W=ve,te=De,de=xe)},setLocked:function(ve){V=ve},setClear:function(ve){j!==ve&&(n.clearStencil(ve),j=ve)},reset:function(){V=!1,se=null,ae=null,G=null,_e=null,W=null,te=null,de=null,j=null}}}const s=new t,a=new i,o=new r;let l={};const c=new WeakMap;let u={},h={},p={},f=new WeakMap,m=[],S=null,_=!1,d=null,g=null,x=null,y=null,T=null,M=null,v=null,w=new Oe(0,0,0),P=0,b=!1,L=null,I=null,A=null,R=null,D=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,F=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(O)[1]),N=F>=1):O.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),N=F>=2);let k=null,X={};const ee=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),K=new Bt().fromArray(ee),ie=new Bt().fromArray(ne);function oe(V,se,ae,G){const _e=new Uint8Array(4),W=n.createTexture();n.bindTexture(V,W),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let te=0;te<ae;te++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,G,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(se+te,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return W}const me={};me[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),me[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),me[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),me[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc(Xo),Ve(!1),lt(G0),fe(n.CULL_FACE),xt(ps);function fe(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function be(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function ke(V,se){return p[V]!==se?(n.bindFramebuffer(V,se),p[V]=se,V===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=se),V===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=se),!0):!1}function Fe(V,se){let ae=m,G=!1;if(V){ae=f.get(se),ae===void 0&&(ae=[],f.set(se,ae));const _e=V.textures;if(ae.length!==_e.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let W=0,te=_e.length;W<te;W++)ae[W]=n.COLOR_ATTACHMENT0+W;ae.length=_e.length,G=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,G=!0);G&&n.drawBuffers(ae)}function qe(V){return S!==V?(n.useProgram(V),S=V,!0):!1}const $e={[Ks]:n.FUNC_ADD,[hS]:n.FUNC_SUBTRACT,[fS]:n.FUNC_REVERSE_SUBTRACT};$e[dS]=n.MIN,$e[pS]=n.MAX;const Ke={[mS]:n.ZERO,[gS]:n.ONE,[vS]:n.SRC_COLOR,[Fx]:n.SRC_ALPHA,[wS]:n.SRC_ALPHA_SATURATE,[MS]:n.DST_COLOR,[xS]:n.DST_ALPHA,[_S]:n.ONE_MINUS_SRC_COLOR,[Ox]:n.ONE_MINUS_SRC_ALPHA,[SS]:n.ONE_MINUS_DST_COLOR,[yS]:n.ONE_MINUS_DST_ALPHA,[ES]:n.CONSTANT_COLOR,[TS]:n.ONE_MINUS_CONSTANT_COLOR,[AS]:n.CONSTANT_ALPHA,[bS]:n.ONE_MINUS_CONSTANT_ALPHA};function xt(V,se,ae,G,_e,W,te,de,j,ve){if(V===ps){_===!0&&(be(n.BLEND),_=!1);return}if(_===!1&&(fe(n.BLEND),_=!0),V!==uS){if(V!==d||ve!==b){if((g!==Ks||T!==Ks)&&(n.blendEquation(n.FUNC_ADD),g=Ks,T=Ks),ve)switch(V){case Eo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFunc(n.ONE,n.ONE);break;case V0:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case W0:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ft("WebGLState: Invalid blending: ",V);break}else switch(V){case Eo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ei:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case V0:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case W0:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",V);break}x=null,y=null,M=null,v=null,w.set(0,0,0),P=0,d=V,b=ve}return}_e=_e||se,W=W||ae,te=te||G,(se!==g||_e!==T)&&(n.blendEquationSeparate($e[se],$e[_e]),g=se,T=_e),(ae!==x||G!==y||W!==M||te!==v)&&(n.blendFuncSeparate(Ke[ae],Ke[G],Ke[W],Ke[te]),x=ae,y=G,M=W,v=te),(de.equals(w)===!1||j!==P)&&(n.blendColor(de.r,de.g,de.b,j),w.copy(de),P=j),d=V,b=!1}function mt(V,se){V.side===ln?be(n.CULL_FACE):fe(n.CULL_FACE);let ae=V.side===Rn;se&&(ae=!ae),Ve(ae),V.blending===Eo&&V.transparent===!1?xt(ps):xt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);const G=V.stencilWrite;o.setTest(G),G&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),wt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ve(V){L!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),L=V)}function lt(V){V!==lS?(fe(n.CULL_FACE),V!==I&&(V===G0?n.cullFace(n.BACK):V===cS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),I=V}function Wt(V){V!==A&&(N&&n.lineWidth(V),A=V)}function wt(V,se,ae){V?(fe(n.POLYGON_OFFSET_FILL),(R!==se||D!==ae)&&(R=se,D=ae,a.getReversed()&&(se=-se,ae=-ae),n.polygonOffset(se,ae))):be(n.POLYGON_OFFSET_FILL)}function Xt(V){V?fe(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function gt(V){V===void 0&&(V=n.TEXTURE0+H-1),k!==V&&(n.activeTexture(V),k=V)}function Yt(V,se,ae){ae===void 0&&(k===null?ae=n.TEXTURE0+H-1:ae=k);let G=X[ae];G===void 0&&(G={type:void 0,texture:void 0},X[ae]=G),(G.type!==V||G.texture!==se)&&(k!==ae&&(n.activeTexture(ae),k=ae),n.bindTexture(V,se||me[V]),G.type=V,G.texture=se)}function $(){const V=X[k];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Lt(){try{n.compressedTexImage2D(...arguments)}catch(V){ft("WebGLState:",V)}}function tt(){try{n.compressedTexImage3D(...arguments)}catch(V){ft("WebGLState:",V)}}function ht(){try{n.texSubImage2D(...arguments)}catch(V){ft("WebGLState:",V)}}function Te(){try{n.texSubImage3D(...arguments)}catch(V){ft("WebGLState:",V)}}function vt(){try{n.compressedTexSubImage2D(...arguments)}catch(V){ft("WebGLState:",V)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(V){ft("WebGLState:",V)}}function Be(){try{n.texStorage2D(...arguments)}catch(V){ft("WebGLState:",V)}}function U(){try{n.texStorage3D(...arguments)}catch(V){ft("WebGLState:",V)}}function C(){try{n.texImage2D(...arguments)}catch(V){ft("WebGLState:",V)}}function Q(){try{n.texImage3D(...arguments)}catch(V){ft("WebGLState:",V)}}function ue(V){return h[V]!==void 0?h[V]:n.getParameter(V)}function he(V,se){h[V]!==se&&(n.pixelStorei(V,se),h[V]=se)}function ye(V){K.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),K.copy(V))}function we(V){ie.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),ie.copy(V))}function ce(V,se){let ae=c.get(se);ae===void 0&&(ae=new WeakMap,c.set(se,ae));let G=ae.get(V);G===void 0&&(G=n.getUniformBlockIndex(se,V.name),n.uniformBlockBinding(se,G,G),ae.set(V,G))}function le(V,se,ae){const _e=c.get(se).get(V);l[_e]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,_e,ae),l[_e]=ae)}function pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},k=null,X={},p={},l={},f=new WeakMap,m=[],S=null,_=!1,d=null,g=null,x=null,y=null,T=null,M=null,v=null,w=new Oe(0,0,0),P=0,b=!1,L=null,I=null,A=null,R=null,D=null,K.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:fe,disable:be,bindFramebuffer:ke,drawBuffers:Fe,useProgram:qe,setBlending:xt,setMaterial:mt,setFlipSided:Ve,setCullFace:lt,setLineWidth:Wt,setPolygonOffset:wt,setScissorTest:Xt,activeTexture:gt,bindTexture:Yt,unbindTexture:$,compressedTexImage2D:Lt,compressedTexImage3D:tt,texImage2D:C,texImage3D:Q,pixelStorei:he,getParameter:ue,updateUBOMapping:ce,uniformBlockBinding:le,texStorage2D:Be,texStorage3D:U,texSubImage2D:ht,texSubImage3D:Te,compressedTexSubImage2D:vt,compressedTexSubImage3D:Pe,scissor:ye,viewport:we,reset:pe}}function C3(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,h=new Set;let p;const f=new WeakMap,m=new Set,S=new FinalizationRegistry(U=>m.delete(U));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(U,C){return _?new OffscreenCanvas(U,C):du("canvas")}function g(U,C,Q){let ue=1;const he=Be(U);if((he.width>Q||he.height>Q)&&(ue=Q/Math.max(he.width,he.height)),ue<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ye=Math.floor(ue*he.width),we=Math.floor(ue*he.height);p===void 0&&(p=d(ye,we));const ce=C?d(ye,we):p;return ce.width=ye,ce.height=we,ce.getContext("2d").drawImage(U,0,0,ye,we),We("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+ye+"x"+we+")."),ce}else return"data"in U&&We("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),U;return U}function x(U){return U.generateMipmaps}function y(U){n.generateMipmap(U)}function T(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(U,C,Q,ue,he,ye=!1){if(U!==null){if(n[U]!==void 0)return n[U];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let we;ue&&(we=e.get("EXT_texture_norm16"),we||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=C;if(C===n.RED&&(Q===n.FLOAT&&(ce=n.R32F),Q===n.HALF_FLOAT&&(ce=n.R16F),Q===n.UNSIGNED_BYTE&&(ce=n.R8),Q===n.UNSIGNED_SHORT&&we&&(ce=we.R16_EXT),Q===n.SHORT&&we&&(ce=we.R16_SNORM_EXT)),C===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ce=n.R8UI),Q===n.UNSIGNED_SHORT&&(ce=n.R16UI),Q===n.UNSIGNED_INT&&(ce=n.R32UI),Q===n.BYTE&&(ce=n.R8I),Q===n.SHORT&&(ce=n.R16I),Q===n.INT&&(ce=n.R32I)),C===n.RG&&(Q===n.FLOAT&&(ce=n.RG32F),Q===n.HALF_FLOAT&&(ce=n.RG16F),Q===n.UNSIGNED_BYTE&&(ce=n.RG8),Q===n.UNSIGNED_SHORT&&we&&(ce=we.RG16_EXT),Q===n.SHORT&&we&&(ce=we.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ce=n.RG8UI),Q===n.UNSIGNED_SHORT&&(ce=n.RG16UI),Q===n.UNSIGNED_INT&&(ce=n.RG32UI),Q===n.BYTE&&(ce=n.RG8I),Q===n.SHORT&&(ce=n.RG16I),Q===n.INT&&(ce=n.RG32I)),C===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ce=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(ce=n.RGB16UI),Q===n.UNSIGNED_INT&&(ce=n.RGB32UI),Q===n.BYTE&&(ce=n.RGB8I),Q===n.SHORT&&(ce=n.RGB16I),Q===n.INT&&(ce=n.RGB32I)),C===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ce=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(ce=n.RGBA16UI),Q===n.UNSIGNED_INT&&(ce=n.RGBA32UI),Q===n.BYTE&&(ce=n.RGBA8I),Q===n.SHORT&&(ce=n.RGBA16I),Q===n.INT&&(ce=n.RGBA32I)),C===n.RGB&&(Q===n.UNSIGNED_SHORT&&we&&(ce=we.RGB16_EXT),Q===n.SHORT&&we&&(ce=we.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(ce=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ce=n.R11F_G11F_B10F)),C===n.RGBA){const le=ye?fu:st.getTransfer(he);Q===n.FLOAT&&(ce=n.RGBA32F),Q===n.HALF_FLOAT&&(ce=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(ce=le===_t?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&we&&(ce=we.RGBA16_EXT),Q===n.SHORT&&we&&(ce=we.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(ce=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(ce=n.RGB5_A1)}return(ce===n.R16F||ce===n.R32F||ce===n.RG16F||ce===n.RG32F||ce===n.RGBA16F||ce===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function v(U,C){let Q;return U?C===null||C===Ki||C===Ta?Q=n.DEPTH24_STENCIL8:C===Pi?Q=n.DEPTH32F_STENCIL8:C===$o&&(Q=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Ki||C===Ta?Q=n.DEPTH_COMPONENT24:C===Pi?Q=n.DEPTH_COMPONENT32F:C===$o&&(Q=n.DEPTH_COMPONENT16),Q}function w(U,C){return x(U)===!0||U.isFramebufferTexture&&U.minFilter!==fn&&U.minFilter!==Zn?Math.log2(Math.max(C.width,C.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?C.mipmaps.length:1}function P(U){const C=new WeakRef(U);i.get(U).__ref=C,m.add(C),S.register(U,C,C)}function b(U){const C=i.get(U).__ref;C!==void 0&&(m.delete(C),S.unregister(C))}function L(U){A(U.target)}function I(U){R(U.target)}function A(U){U.removeEventListener("dispose",L),b(U),H(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&h.delete(U)}function R(U){U.removeEventListener("dispose",I),b(U),F(U)}function D(){for(const U of m){const C=U.deref();C!==void 0&&(C.isRenderTarget===!0?R(C):A(C))}m.clear(),h.clear()}function H(U){const C=i.get(U);if(C.__webglInit===void 0)return;const Q=U.source,ue=f.get(Q);if(ue){const he=ue[C.__cacheKey];he.usedTimes--,he.usedTimes===0&&N(U),Object.keys(ue).length===0&&f.delete(Q)}i.remove(U)}function N(U){const C=i.get(U);n.deleteTexture(C.__webglTexture);const Q=U.source,ue=f.get(Q);delete ue[C.__cacheKey],a.memory.textures--}function F(U){const C=i.get(U);C.__depthDisposeCallback&&C.__depthDisposeCallback();const Q=U.depthTexture;if(Q&&Q.renderTarget===U&&A(Q),U.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(C.__webglFramebuffer[he]))for(let ye=0;ye<C.__webglFramebuffer[he].length;ye++)n.deleteFramebuffer(C.__webglFramebuffer[he][ye]);else n.deleteFramebuffer(C.__webglFramebuffer[he]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[he])}else{if(Array.isArray(C.__webglFramebuffer))for(let he=0;he<C.__webglFramebuffer.length;he++)n.deleteFramebuffer(C.__webglFramebuffer[he]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let he=0;he<C.__webglColorRenderbuffer.length;he++)C.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[he]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const ue=U.textures;for(let he=0,ye=ue.length;he<ye;he++){const we=i.get(ue[he]);we.__webglTexture&&(n.deleteTexture(we.__webglTexture),a.memory.textures--),i.remove(ue[he])}i.remove(U)}let O=0;function k(){O=0}function X(){return O}function ee(U){O=U}function ne(){const U=O;return U>=r.maxTextures&&We("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+r.maxTextures),O+=1,U}function K(U){const C=[];return C.push(U.wrapS),C.push(U.wrapT),C.push(U.wrapR||0),C.push(U.magFilter),C.push(U.minFilter),C.push(U.anisotropy),C.push(U.internalFormat),C.push(U.format),C.push(U.type),C.push(U.generateMipmaps),C.push(U.mipmapsAutoUpdate),C.push(U.premultiplyAlpha),C.push(U.flipY),C.push(U.unpackAlignment),C.push(U.colorSpace),C.join()}function ie(U,C){const Q=i.get(U);if(U.isVideoTexture&&vt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){const ue=U.image;if(ue===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Q,U,C);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+C)}function oe(U,C){const Q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){mt(Q,U,C);return}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+C)}function me(U,C){const Q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){mt(Q,U,C);return}t.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+C)}function fe(U,C){const Q=i.get(U);if(U.version>0&&Q.__version!==U.version){Ve(Q,U,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+C)}const be={[qo]:n.REPEAT,[ar]:n.CLAMP_TO_EDGE,[_d]:n.MIRRORED_REPEAT},ke={[fn]:n.NEAREST,[PS]:n.NEAREST_MIPMAP_NEAREST,[Rl]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[yh]:n.LINEAR_MIPMAP_NEAREST,[Nr]:n.LINEAR_MIPMAP_LINEAR},Fe={[DS]:n.NEVER,[$x]:n.ALWAYS,[US]:n.LESS,[Yx]:n.LEQUAL,[zS]:n.EQUAL,[qx]:n.GEQUAL,[FS]:n.GREATER,[OS]:n.NOTEQUAL};function qe(U,C){if(C.type===Pi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===Zn||C.magFilter===yh||C.magFilter===Rl||C.magFilter===Nr||C.minFilter===Zn||C.minFilter===yh||C.minFilter===Rl||C.minFilter===Nr)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,be[C.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,be[C.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,be[C.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,ke[C.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,ke[C.minFilter]),C.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Fe[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===fn||C.minFilter!==Rl&&C.minFilter!==Nr||C.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const Q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function $e(U,C){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,C.addEventListener("dispose",L),P(C));const ue=C.source;let he=f.get(ue);he===void 0&&(he={},f.set(ue,he));const ye=K(C);if(ye!==U.__cacheKey){he[ye]===void 0&&(he[ye]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),he[ye].usedTimes++;const we=he[U.__cacheKey];we!==void 0&&(he[U.__cacheKey].usedTimes--,we.usedTimes===0&&N(C)),U.__cacheKey=ye,U.__webglTexture=he[ye].texture}return Q}function Ke(U,C,Q){return Math.floor(Math.floor(U/Q)/C)}function xt(U,C,Q,ue){const ye=U.updateRanges;if(ye.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,Q,ue,C.data);else{ye.sort((V,se)=>V.start-se.start);let we=0;for(let V=1;V<ye.length;V++){const se=ye[we],ae=ye[V],G=se.start+se.count,_e=Ke(ae.start,C.width,4),W=Ke(se.start,C.width,4);ae.start<=G+1&&_e===W&&Ke(ae.start+ae.count-1,C.width,4)===_e?se.count=Math.max(se.count,ae.start+ae.count-se.start):(++we,ye[we]=ae)}ye.length=we+1;const ce=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),pe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let V=0,se=ye.length;V<se;V++){const ae=ye[V],G=Math.floor(ae.start/4),_e=Math.ceil(ae.count/4),W=G%C.width,te=Math.floor(G/C.width),de=_e,j=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,W),t.pixelStorei(n.UNPACK_SKIP_ROWS,te),t.texSubImage2D(n.TEXTURE_2D,0,W,te,de,j,Q,ue,C.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ce),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,pe)}}function mt(U,C,Q){let ue=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ue=n.TEXTURE_3D);const he=$e(U,C),ye=C.source;t.bindTexture(ue,U.__webglTexture,n.TEXTURE0+Q);const we=i.get(ye);if(ye.version!==we.__version||he===!0){if(t.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){const j=st.getPrimaries(st.workingColorSpace),ve=C.colorSpace===Pr?null:st.getPrimaries(C.colorSpace),De=C.colorSpace===Pr||j===ve?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let le=g(C.image,!1,r.maxTextureSize);le=Pe(C,le);const pe=s.convert(C.format,C.colorSpace),V=s.convert(C.type);let se=M(C.internalFormat,pe,V,C.normalized,C.colorSpace,C.isVideoTexture);qe(ue,C);let ae;const G=C.mipmaps,_e=C.isVideoTexture!==!0,W=we.__version===void 0||he===!0,te=ye.dataReady,de=w(C,le);if(C.isDepthTexture)se=v(C.format===Dr,C.type),W&&(_e?t.texStorage2D(n.TEXTURE_2D,1,se,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,se,le.width,le.height,0,pe,V,null));else if(C.isDataTexture)if(G.length>0){_e&&W&&t.texStorage2D(n.TEXTURE_2D,de,se,G[0].width,G[0].height);for(let j=0,ve=G.length;j<ve;j++)ae=G[j],_e?te&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,ae.width,ae.height,pe,V,ae.data):t.texImage2D(n.TEXTURE_2D,j,se,ae.width,ae.height,0,pe,V,ae.data);C.generateMipmaps=!1}else _e?(W&&t.texStorage2D(n.TEXTURE_2D,de,se,le.width,le.height),te&&xt(C,le,pe,V)):t.texImage2D(n.TEXTURE_2D,0,se,le.width,le.height,0,pe,V,le.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){_e&&W&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,se,G[0].width,G[0].height,le.depth);for(let j=0,ve=G.length;j<ve;j++)if(ae=G[j],C.format!==Xi)if(pe!==null)if(_e){if(te)if(C.layerUpdates.size>0){const De=Cg(ae.width,ae.height,C.format,C.type);for(const xe of C.layerUpdates){const Qe=ae.data.subarray(xe*De/ae.data.BYTES_PER_ELEMENT,(xe+1)*De/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,xe,ae.width,ae.height,1,pe,Qe)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,le.depth,pe,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,se,ae.width,ae.height,le.depth,0,ae.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?te&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,ae.width,ae.height,le.depth,pe,V,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,se,ae.width,ae.height,le.depth,0,pe,V,ae.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{_e&&W&&t.texStorage2D(n.TEXTURE_2D,de,se,G[0].width,G[0].height);for(let j=0,ve=G.length;j<ve;j++)ae=G[j],C.format!==Xi?pe!==null?_e?te&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,ae.width,ae.height,pe,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,j,se,ae.width,ae.height,0,ae.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?te&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,ae.width,ae.height,pe,V,ae.data):t.texImage2D(n.TEXTURE_2D,j,se,ae.width,ae.height,0,pe,V,ae.data)}else if(C.isDataArrayTexture)if(_e){if(W&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,se,le.width,le.height,le.depth),te)if(C.layerUpdates.size>0){const j=Cg(le.width,le.height,C.format,C.type);for(const ve of C.layerUpdates){const De=le.data.subarray(ve*j/le.data.BYTES_PER_ELEMENT,(ve+1)*j/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ve,le.width,le.height,1,pe,V,De)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,pe,V,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,se,le.width,le.height,le.depth,0,pe,V,le.data);else if(C.isData3DTexture)_e?(W&&t.texStorage3D(n.TEXTURE_3D,de,se,le.width,le.height,le.depth),te&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,pe,V,le.data)):t.texImage3D(n.TEXTURE_3D,0,se,le.width,le.height,le.depth,0,pe,V,le.data);else if(C.isFramebufferTexture){if(W)if(_e)t.texStorage2D(n.TEXTURE_2D,de,se,le.width,le.height);else{let j=le.width,ve=le.height;for(let De=0;De<de;De++)t.texImage2D(n.TEXTURE_2D,De,se,j,ve,0,pe,V,null),j>>=1,ve>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in n){const j=n.canvas;if(j.hasAttribute("layoutsubtree")||j.setAttribute("layoutsubtree","true"),le.parentNode!==j){j.appendChild(le),h.add(C),j.onpaint=ve=>{const De=ve.changedElements;for(const xe of h)De.includes(xe.image)&&(xe.needsUpdate=!0)},j.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,le);else{const De=n.RGBA,xe=n.RGBA,Qe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,De,xe,Qe,le)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(G.length>0){if(_e&&W){const j=Be(G[0]);t.texStorage2D(n.TEXTURE_2D,de,se,j.width,j.height)}for(let j=0,ve=G.length;j<ve;j++)ae=G[j],_e?te&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,pe,V,ae):t.texImage2D(n.TEXTURE_2D,j,se,pe,V,ae);C.generateMipmaps=!1}else if(_e){if(W){const j=Be(le);t.texStorage2D(n.TEXTURE_2D,de,se,j.width,j.height)}te&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,V,le)}else t.texImage2D(n.TEXTURE_2D,0,se,pe,V,le);x(C)&&C.mipmapsAutoUpdate===!0&&y(ue),we.__version=ye.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function Ve(U,C,Q){if(C.image.length!==6)return;const ue=$e(U,C),he=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Q);const ye=i.get(he);if(he.version!==ye.__version||ue===!0){t.activeTexture(n.TEXTURE0+Q);const we=st.getPrimaries(st.workingColorSpace),ce=C.colorSpace===Pr?null:st.getPrimaries(C.colorSpace),le=C.colorSpace===Pr||we===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);const pe=C.isCompressedTexture||C.image[0].isCompressedTexture,V=C.image[0]&&C.image[0].isDataTexture,se=[];for(let xe=0;xe<6;xe++)!pe&&!V?se[xe]=g(C.image[xe],!0,r.maxCubemapSize):se[xe]=V?C.image[xe].image:C.image[xe],se[xe]=Pe(C,se[xe]);const ae=se[0],G=s.convert(C.format,C.colorSpace),_e=s.convert(C.type);let W=M(C.internalFormat,G,_e,C.normalized,C.colorSpace);const te=C.isVideoTexture!==!0,de=ye.__version===void 0||ue===!0,j=he.dataReady;let ve=w(C,ae);qe(n.TEXTURE_CUBE_MAP,C);let De;if(C.isDepthTexture){if(W=v(C.format===Dr,C.type),de)if(te)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,W,ae.width,ae.height);else for(let xe=0;xe<6;xe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,W,ae.width,ae.height,0,G,_e,null)}else if(pe){te&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,W,ae.width,ae.height);for(let xe=0;xe<6;xe++){De=se[xe].mipmaps;for(let Qe=0;Qe<De.length;Qe++){const Mt=De[Qe];C.format!==Xi?G!==null?te?j&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe,0,0,Mt.width,Mt.height,G,Mt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe,W,Mt.width,Mt.height,0,Mt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):te?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe,0,0,Mt.width,Mt.height,G,_e,Mt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe,W,Mt.width,Mt.height,0,G,_e,Mt.data)}}}else{if(De=C.mipmaps,te&&de){De.length>0&&ve++;const xe=Be(se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ve,W,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(V){te?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,se[xe].width,se[xe].height,G,_e,se[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,W,se[xe].width,se[xe].height,0,G,_e,se[xe].data);for(let Qe=0;Qe<De.length;Qe++){const Tt=De[Qe].image[xe].image;te?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe+1,0,0,Tt.width,Tt.height,G,_e,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe+1,W,Tt.width,Tt.height,0,G,_e,Tt.data)}}else{te?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,G,_e,se[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,W,G,_e,se[xe]);for(let Qe=0;Qe<De.length;Qe++){const Mt=De[Qe];te?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe+1,0,0,G,_e,Mt.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Qe+1,W,G,_e,Mt.image[xe])}}}x(C)&&C.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),ye.__version=he.version,C.onUpdate&&C.onUpdate(C)}U.__version=C.version}function lt(U,C,Q,ue,he,ye){const we=s.convert(Q.format,Q.colorSpace),ce=s.convert(Q.type),le=M(Q.internalFormat,we,ce,Q.normalized,Q.colorSpace),pe=i.get(C),V=i.get(Q);if(V.__renderTarget=C,!pe.__hasExternalTextures){const se=Math.max(1,C.width>>ye),ae=Math.max(1,C.height>>ye);he===n.TEXTURE_3D||he===n.TEXTURE_2D_ARRAY?t.texImage3D(he,ye,le,se,ae,C.depth,0,we,ce,null):t.texImage2D(he,ye,le,se,ae,0,we,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Te(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,he,V.__webglTexture,0,ht(C)):(he===n.TEXTURE_2D||he>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,he,V.__webglTexture,ye),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Wt(U,C,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,U),C.depthBuffer){const ue=C.depthTexture,he=ue&&ue.isDepthTexture?ue.type:null,ye=v(C.stencilBuffer,he),we=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(C),ye,C.width,C.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(C),ye,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ye,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,we,n.RENDERBUFFER,U)}else{const ue=C.textures;for(let he=0;he<ue.length;he++){const ye=ue[he],we=s.convert(ye.format,ye.colorSpace),ce=s.convert(ye.type),le=M(ye.internalFormat,we,ce,ye.normalized,ye.colorSpace);Te(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(C),le,C.width,C.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(C),le,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,le,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wt(U,C,Q){const ue=C.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=i.get(C.depthTexture);he.__renderTarget=C;const ye=ue?C.depthTexture.image[0]:C.depthTexture.image;(!he.__webglTexture||ye.width!==C.width||ye.height!==C.height)&&(ye.width=C.width,ye.height=C.height,C.depthTexture.needsUpdate=!0),ue?fe(C.depthTexture,0):ie(C.depthTexture,0);const we=he.__webglTexture,ce=ht(C),le=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,pe=C.depthTexture.format===Dr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Xr)Te(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,le,we,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,pe,le,we,0);else if(C.depthTexture.format===Dr)Te(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,le,we,0,ce):n.framebufferTexture2D(n.FRAMEBUFFER,pe,le,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Xt(U){const C=i.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==U.depthTexture){const ue=U.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ue){const he=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ue.removeEventListener("dispose",he)};ue.addEventListener("dispose",he),C.__depthDisposeCallback=he}C.__boundDepthTexture=ue}if(U.depthTexture&&!C.__autoAllocateDepthBuffer)if(Q)for(let ue=0;ue<6;ue++)wt(C.__webglFramebuffer[ue],U,ue);else U.texture.mipmaps.length>0?wt(C.__webglFramebuffer[0],U,0):wt(C.__webglFramebuffer,U,0);else if(Q){C.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[ue]),C.__webglDepthbuffer[ue]===void 0)C.__webglDepthbuffer[ue]=n.createRenderbuffer(),Wt(C.__webglDepthbuffer[ue],U,!1);else{const he=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=C.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ye)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Wt(C.__webglDepthbuffer,U,!1);else{const he=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ye),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ye)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function gt(U,C,Q){const ue=i.get(U);C!==void 0&&lt(ue.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Xt(U)}function Yt(U){const C=U.texture,Q=i.get(U),ue=i.get(C);U.addEventListener("dispose",I),P(U);const he=U.textures,ye=U.isWebGLCubeRenderTarget===!0,we=he.length>1;if(we||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=C.version,a.memory.textures++),ye){Q.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(C.mipmaps.length>0){Q.__webglFramebuffer[ce]=[];for(let le=0;le<C.mipmaps.length;le++)Q.__webglFramebuffer[ce][le]=n.createFramebuffer()}else Q.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(C.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ce=0;ce<C.mipmaps.length;ce++)Q.__webglFramebuffer[ce]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(we)for(let ce=0,le=he.length;ce<le;ce++){const pe=i.get(he[ce]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&Te(U)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ce=0;ce<he.length;ce++){const le=he[ce];Q.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[ce]);const pe=s.convert(le.format,le.colorSpace),V=s.convert(le.type),se=M(le.internalFormat,pe,V,le.normalized,le.colorSpace,U.isXRRenderTarget===!0),ae=ht(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,se,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,Q.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),Wt(Q.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ye){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),qe(n.TEXTURE_CUBE_MAP,C);for(let ce=0;ce<6;ce++)if(C.mipmaps.length>0)for(let le=0;le<C.mipmaps.length;le++)lt(Q.__webglFramebuffer[ce][le],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,le);else lt(Q.__webglFramebuffer[ce],U,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);x(C)?y(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ce=0,le=he.length;ce<le;ce++){const pe=he[ce],V=i.get(pe);let se=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(se=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,V.__webglTexture),qe(se,pe),lt(Q.__webglFramebuffer,U,pe,n.COLOR_ATTACHMENT0+ce,se,0),x(pe)&&y(se)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ce=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,ue.__webglTexture),qe(ce,C),C.mipmaps.length>0)for(let le=0;le<C.mipmaps.length;le++)lt(Q.__webglFramebuffer[le],U,C,n.COLOR_ATTACHMENT0,ce,le);else lt(Q.__webglFramebuffer,U,C,n.COLOR_ATTACHMENT0,ce,0);x(C)?y(ce):C.mipmaps.length>0&&n.texParameteri(ce,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Xt(U)}function $(U){const C=U.textures;for(let Q=0,ue=C.length;Q<ue;Q++){const he=C[Q];if(x(he)&&he.mipmapsAutoUpdate===!0){const ye=T(U),we=i.get(he).__webglTexture;t.bindTexture(ye,we),y(ye),t.unbindTexture()}}}const Lt=[];function tt(U){if(U.samples>0){if(Te(U)===!1){const C=U.textures,Q=U.width,ue=U.height;let he=n.COLOR_BUFFER_BIT;const ye=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,we=i.get(U),ce=C.length>1;if(ce)for(let pe=0;pe<C.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let pe=0;pe<C.length;pe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(he|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(he|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,we.__webglColorRenderbuffer[pe]);const V=i.get(C[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,V,0)}n.blitFramebuffer(0,0,Q,ue,0,0,Q,ue,he,n.NEAREST),l===!0&&(Lt.length=0,Lt.push(n.COLOR_ATTACHMENT0+pe),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Lt.push(ye),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Lt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let pe=0;pe<C.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,we.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,we.__webglColorRenderbuffer[pe]);const V=i.get(C[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,we.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,V,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){const C=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function ht(U){return Math.min(r.maxSamples,U.samples)}function Te(U){const C=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function vt(U){const C=a.render.frame;u.get(U)!==C&&(u.set(U,C),U.update())}function Pe(U,C){const Q=U.colorSpace,ue=U.format,he=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==hu&&Q!==Pr&&(st.getTransfer(Q)===_t?(ue!==Xi||he!==ai)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",Q)),C}function Be(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=k,this.getTextureUnits=X,this.setTextureUnits=ee,this.setTexture2D=ie,this.setTexture2DArray=oe,this.setTexture3D=me,this.setTextureCube=fe,this.rebindTextures=gt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=Te,this.dispose=D}function P3(n,e){function t(i,r=Pr){let s;const a=st.getTransfer(r);if(i===ai)return n.UNSIGNED_BYTE;if(i===rm)return n.UNSIGNED_SHORT_4_4_4_4;if(i===sm)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gx)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vx)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bx)return n.BYTE;if(i===Hx)return n.SHORT;if(i===$o)return n.UNSIGNED_SHORT;if(i===im)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===Pi)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===Wx)return n.ALPHA;if(i===Xx)return n.RGB;if(i===Xi)return n.RGBA;if(i===Xr)return n.DEPTH_COMPONENT;if(i===Dr)return n.DEPTH_STENCIL;if(i===am)return n.RED;if(i===om)return n.RED_INTEGER;if(i===Ms)return n.RG;if(i===lm)return n.RG_INTEGER;if(i===cm)return n.RGBA_INTEGER;if(i===Lc||i===Ic||i===Nc||i===Dc)if(a===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Lc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Lc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ic)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xd||i===yd||i===Md||i===Sd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Md)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wd||i===Ed||i===Td||i===Ad||i===bd||i===cu||i===Rd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===wd||i===Ed)return a===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Td)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ad)return s.COMPRESSED_R11_EAC;if(i===bd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===cu)return s.COMPRESSED_RG11_EAC;if(i===Rd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Cd||i===Pd||i===Ld||i===Id||i===Nd||i===Dd||i===Ud||i===zd||i===Fd||i===Od||i===kd||i===Bd||i===Hd||i===Gd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Cd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Pd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ld)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Id)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ud)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===zd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Od)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===kd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Hd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gd)return a===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vd||i===Wd||i===Xd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Vd)return a===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yd||i===qd||i===uu||i===$d)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Yd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===qd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===uu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===$d)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ta?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const L3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I3=`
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

}`;class N3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new hy(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Tn({vertexShader:L3,fragmentShader:I3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D3 extends Es{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,p=null,f=null,m=null;const S=typeof XRWebGLBinding<"u",_=new N3,d={},g=t.getContextAttributes();let x=null,y=null;const T=[],M=[],v=new Ae;let w=null,P=null;const b=new $n;b.viewport=new Bt;const L=new $n;L.viewport=new Bt;const I=[b,L],A=new Ww;let R=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ie=T[K];return ie===void 0&&(ie=new Ch,T[K]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(K){let ie=T[K];return ie===void 0&&(ie=new Ch,T[K]=ie),ie.getGripSpace()},this.getHand=function(K){let ie=T[K];return ie===void 0&&(ie=new Ch,T[K]=ie),ie.getHandSpace()};function H(K){const ie=M.indexOf(K.inputSource);if(ie===-1)return;const oe=T[ie];oe!==void 0&&(oe.update(K.inputSource,K.frame,c||a),oe.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",F);for(let K=0;K<T.length;K++){const ie=M[K];ie!==null&&(M[K]=null,T[K].disconnect(ie))}R=null,D=null,_.reset();for(const K in d)delete d[K];if(e.setRenderTarget(x),f=null,p=null,h=null,r=null,y=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(v.width,v.height,!1),P!==null){const K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",N),r.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let oe=null,me=null,fe=null;g.depth&&(fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?Dr:Xr,me=g.stencil?Ta:Ki);const be={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};h=this.getBinding(),p=h.createProjectionLayer(be),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Bn(p.textureWidth,p.textureHeight,{format:Xi,type:ai,depthTexture:new ba(p.textureWidth,p.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,oe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Bn(f.framebufferWidth,f.framebufferHeight,{format:Xi,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(K){for(let ie=0;ie<K.removed.length;ie++){const oe=K.removed[ie],me=M.indexOf(oe);me>=0&&(M[me]=null,T[me].disconnect(oe))}for(let ie=0;ie<K.added.length;ie++){const oe=K.added[ie];let me=M.indexOf(oe);if(me===-1){for(let be=0;be<T.length;be++)if(be>=M.length){M.push(oe),me=be;break}else if(M[be]===null){M[be]=oe,me=be;break}if(me===-1)break}const fe=T[me];fe&&fe.connect(oe)}}function O(K,ie){ie===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ie.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let ie=K.near,oe=K.far;_.texture!==null&&(_.depthNear>0&&(ie=_.depthNear),_.depthFar>0&&(oe=_.depthFar)),A.near=L.near=b.near=ie,A.far=L.far=b.far=oe,(R!==A.near||D!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),R=A.near,D=A.far),A.layers.mask=K.layers.mask|6,b.layers.mask=A.layers.mask&-5,L.layers.mask=A.layers.mask&-3;const me=K.parent,fe=A.cameras;O(A,me);for(let be=0;be<fe.length;be++)O(fe[be],me);A.projectionMatrix.copy(b.projectionMatrix),A.projectionMatrixInverse.copy(b.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),k(K,A,me)};function k(K,ie,oe){oe===null?K.matrix.copy(ie.matrixWorld):(K.matrix.copy(oe.matrixWorld),K.matrix.invert(),K.matrix.multiply(ie.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ie.projectionMatrix),K.projectionMatrixInverse.copy(ie.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=mu*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(K){return d[K]};let X=null;function ee(K,ie){if(u=ie.getViewerPose(c||a),m=ie,u!==null){const oe=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let me=!1;oe.length!==A.cameras.length&&(A.cameras.length=0,me=!0);for(let Fe=0;Fe<oe.length;Fe++){const qe=oe[Fe];let $e=null;if(f!==null)$e=f.getViewport(qe);else{const xt=h.getViewSubImage(p,qe);$e=xt.viewport,Fe===0&&(e.setRenderTargetTextures(y,xt.colorTexture,xt.depthStencilTexture),e.setRenderTarget(y))}let Ke=I[Fe];Ke===void 0&&(Ke=new $n,Ke.layers.enable(Fe),Ke.viewport=new Bt,I[Fe]=Ke),Ke.matrix.fromArray(qe.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(qe.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set($e.x,$e.y,$e.width,$e.height),Fe===0&&(A.matrix.copy(Ke.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),me===!0&&A.cameras.push(Ke)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){h=i.getBinding();const Fe=h.getDepthInformation(oe[0]);Fe&&Fe.isValid&&Fe.texture&&_.init(Fe,r.renderState)}if(fe&&fe.includes("camera-access")&&S){e.state.unbindTexture(),h=i.getBinding();for(let Fe=0;Fe<oe.length;Fe++){const qe=oe[Fe].camera;if(qe){let $e=d[qe];$e||($e=new hy,d[qe]=$e);const Ke=h.getCameraImage(qe);$e.sourceTexture=Ke}}}}for(let oe=0;oe<T.length;oe++){const me=M[oe],fe=T[oe];me!==null&&fe!==void 0&&fe.update(me,ie,c||a)}X&&X(K,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),m=null}const ne=new _y;ne.setAnimationLoop(ee),this.setAnimationLoop=function(K){X=K},this.dispose=function(){}}}const U3=new pt,Ry=new Ze;Ry.set(-1,0,0,0,1,0,0,0,1);function z3(n,e){function t(_,d){_.matrixAutoUpdate===!0&&_.updateMatrix(),d.value.copy(_.matrix)}function i(_,d){d.color.getRGB(_.fogColor.value,py(n)),d.isFog?(_.fogNear.value=d.near,_.fogFar.value=d.far):d.isFogExp2&&(_.fogDensity.value=d.density)}function r(_,d,g,x,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(_,d):d.isMeshLambertMaterial?(s(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(_,d),h(_,d)):d.isMeshPhongMaterial?(s(_,d),u(_,d),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(_,d),p(_,d),d.isMeshPhysicalMaterial&&f(_,d,y)):d.isMeshMatcapMaterial?(s(_,d),m(_,d)):d.isMeshDepthMaterial?s(_,d):d.isMeshDistanceMaterial?(s(_,d),S(_,d)):d.isMeshNormalMaterial?s(_,d):d.isLineBasicMaterial?(a(_,d),d.isLineDashedMaterial&&o(_,d)):d.isPointsMaterial?l(_,d,g,x):d.isSpriteMaterial?c(_,d):d.isShadowMaterial?(_.color.value.copy(d.color),_.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(_,d){_.opacity.value=d.opacity,d.color&&_.diffuse.value.copy(d.color),d.emissive&&_.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.bumpMap&&(_.bumpMap.value=d.bumpMap,t(d.bumpMap,_.bumpMapTransform),_.bumpScale.value=d.bumpScale,d.side===Rn&&(_.bumpScale.value*=-1)),d.normalMap&&(_.normalMap.value=d.normalMap,t(d.normalMap,_.normalMapTransform),_.normalScale.value.copy(d.normalScale),d.side===Rn&&_.normalScale.value.negate()),d.displacementMap&&(_.displacementMap.value=d.displacementMap,t(d.displacementMap,_.displacementMapTransform),_.displacementScale.value=d.displacementScale,_.displacementBias.value=d.displacementBias),d.emissiveMap&&(_.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,_.emissiveMapTransform)),d.specularMap&&(_.specularMap.value=d.specularMap,t(d.specularMap,_.specularMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest);const g=e.get(d),x=g.envMap,y=g.envMapRotation;x&&(_.envMap.value=x,_.envMapRotation.value.setFromMatrix4(U3.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Ry),_.reflectivity.value=d.reflectivity,_.ior.value=d.ior,_.refractionRatio.value=d.refractionRatio),d.lightMap&&(_.lightMap.value=d.lightMap,_.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,_.lightMapTransform)),d.aoMap&&(_.aoMap.value=d.aoMap,_.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,_.aoMapTransform))}function a(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform))}function o(_,d){_.dashSize.value=d.dashSize,_.totalSize.value=d.dashSize+d.gapSize,_.scale.value=d.scale}function l(_,d,g,x){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.size.value=d.size*g,_.scale.value=x*.5,d.map&&(_.map.value=d.map,t(d.map,_.uvTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function c(_,d){_.diffuse.value.copy(d.color),_.opacity.value=d.opacity,_.rotation.value=d.rotation,d.map&&(_.map.value=d.map,t(d.map,_.mapTransform)),d.alphaMap&&(_.alphaMap.value=d.alphaMap,t(d.alphaMap,_.alphaMapTransform)),d.alphaTest>0&&(_.alphaTest.value=d.alphaTest)}function u(_,d){_.specular.value.copy(d.specular),_.shininess.value=Math.max(d.shininess,1e-4)}function h(_,d){d.gradientMap&&(_.gradientMap.value=d.gradientMap)}function p(_,d){_.metalness.value=d.metalness,d.metalnessMap&&(_.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,_.metalnessMapTransform)),_.roughness.value=d.roughness,d.roughnessMap&&(_.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,_.roughnessMapTransform)),d.envMap&&(_.envMapIntensity.value=d.envMapIntensity)}function f(_,d,g){_.ior.value=d.ior,d.diffuseRoughness>0&&(_.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),d.sheen>0&&(_.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),_.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(_.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,_.sheenColorMapTransform)),d.sheenRoughnessMap&&(_.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,_.sheenRoughnessMapTransform))),d.clearcoat>0&&(_.clearcoat.value=d.clearcoat,_.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(_.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,_.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(_.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Rn&&_.clearcoatNormalScale.value.negate())),d.dispersion>0&&(_.dispersion.value=d.dispersion),d.retroreflectivity>0&&(_.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(_.iridescence.value=d.iridescence,_.iridescenceIOR.value=d.iridescenceIOR,_.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(_.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,_.iridescenceMapTransform)),d.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),d.transmission>0&&(_.transmission.value=d.transmission,_.transmissionSamplerMap.value=g.texture,_.transmissionSamplerSize.value.set(g.width,g.height),d.transmissionMap&&(_.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,_.transmissionMapTransform)),_.thickness.value=d.thickness,d.thicknessMap&&(_.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=d.attenuationDistance,_.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(_.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(_.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=d.specularIntensity,_.specularColor.value.copy(d.specularColor),d.specularColorMap&&(_.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,_.specularColorMapTransform)),d.specularIntensityMap&&(_.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,_.specularIntensityMapTransform))}function m(_,d){d.matcap&&(_.matcap.value=d.matcap)}function S(_,d){const g=e.get(d).light;_.referencePosition.value.setFromMatrixPosition(g.matrixWorld),_.nearDistance.value=g.shadow.camera.near,_.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function F3(n,e,t,i){let r={},s={};function a(g,x){const y=x.program;i.uniformBlockBinding(g,y,r[g.id])}function o(g,x){let y=r[g.id];y===void 0&&(m(g),y=l(g),r[g.id]=y,g.addEventListener("dispose",_));const T=x.program;i.updateUBOMapping(g,T);const M=e.render.frame;s[g.id]!==M&&(c(g),s[g.id]=M)}function l(g){const x=n.createBuffer(),y=g.__size,T=g.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,T),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(g){const x=r[g.id],y=g.uniforms,T=g.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let M=0,v=y.length;M<v;M++){const w=y[M];if(Array.isArray(w))for(let P=0,b=w.length;P<b;P++)u(w[P],M,P,T);else u(w,M,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(g,x,y,T){if(p(g,x,y,T)===!0){const M=g.__offset,v=g.value;if(Array.isArray(v)){let w=0;for(let P=0;P<v.length;P++){const b=v[P],L=S(b,!0);h(b,g.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,g.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,g.__data)}}function h(g,x,y){typeof g=="number"||typeof g=="boolean"?x[y]=g:g.isMatrix3?(x[y]=g.elements[0],x[y+1]=g.elements[1],x[y+2]=g.elements[2],x[y+3]=0,x[y+4]=g.elements[3],x[y+5]=g.elements[4],x[y+6]=g.elements[5],x[y+7]=0,x[y+8]=g.elements[6],x[y+9]=g.elements[7],x[y+10]=g.elements[8],x[y+11]=0):ArrayBuffer.isView(g)?x.set(g.subarray(0,x.length-y),y):g.toArray(x,y)}function p(g,x,y,T){const M=g.value,v=x+"_"+y;if(Array.isArray(M)){T[v]===void 0&&(T[v]=[]);const w=T[v];let P=!1;for(let b=0;b<M.length;b++)f(M[b],w,b)===!0&&(P=!0);return P}return f(M,T,v)}function f(g,x,y){if(x[y]===void 0)return typeof g=="number"||typeof g=="boolean"?x[y]=g:ArrayBuffer.isView(g)?x[y]=g.slice():x[y]=g.clone(),!0;{const T=x[y];if(typeof g=="number"||typeof g=="boolean"){if(T!==g)return x[y]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(T.equals(g)===!1)return T.copy(g),!0}}return!1}function m(g){const x=g.uniforms;let y=0;const T=16;for(let v=0,w=x.length;v<w;v++){const P=Array.isArray(x[v])?x[v]:[x[v]];for(let b=0,L=P.length;b<L;b++){const I=P[b],A=Array.isArray(I.value)?I.value:[I.value],R=Array.isArray(x[v])||Array.isArray(I.value);let D=y;for(let N=0,F=A.length;N<F;N++){const O=A[N],k=S(O,R),X=y%T,ee=X%k.boundary,ne=X+ee;y+=ee,ne!==0&&T-ne<k.storage&&(y+=T-ne),N===0&&(D=y),y+=k.storage}const H=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new H((y-D)/Float32Array.BYTES_PER_ELEMENT),I.__offset=D}}const M=y%T;return M>0&&(y+=T-M),g.__size=y,g.__cache={},this}function S(g,x){const y={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(y.boundary=4,y.storage=4):g.isVector2?(y.boundary=8,y.storage=8):g.isVector3||g.isColor?(y.boundary=16,y.storage=12):g.isVector4?(y.boundary=16,y.storage=16):g.isMatrix3?(y.boundary=16,y.storage=48):g.isMatrix4?(y.boundary=16,y.storage=64):g.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(y.boundary=16,y.storage=g.byteLength):We("WebGLRenderer: Unsupported uniform value type.",g),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function _(g){const x=g.target;x.removeEventListener("dispose",_),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const g in r)n.deleteBuffer(r[g]);r={},s={}}return{bind:a,update:o,dispose:d}}const O3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Bi=null;function k3(){return Bi===null&&(Bi=new ay(O3,16,16,Ms,kn),Bi.name="DFG_LUT",Bi.minFilter=Zn,Bi.magFilter=Zn,Bi.wrapS=ar,Bi.wrapT=ar,Bi.generateMipmaps=!1,Bi.needsUpdate=!0),Bi}class B3{constructor(e={}){const{canvas:t=BS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1,outputBufferType:f=ai}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const S=f,_=new Set([cm,lm,om]),d=new Set([ai,Ki,$o,Ta,rm,sm]),g=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let T=null,M=null;const v=[],w=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let L=!1,I=null,A=null,R=null,D=null;this._outputColorSpace=si;let H=0,N=0,F=null,O=-1,k=null;const X=new Bt,ee=new Bt;let ne=null;const K=new Oe(0);let ie=0,oe=t.width,me=t.height,fe=1,be=null,ke=null;const Fe=new Bt(0,0,oe,me),qe=new Bt(0,0,oe,me);let $e=!1;const Ke=new Zo,xt=new pm;let mt=!1,Ve=!1;const lt=new pt,Wt=new B,wt=new Bt,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gt=!1;function Yt(){return F===null?fe:1}let $=i;function Lt(E,z){return t.getContext(E,z)}let tt,ht,Te,vt,Pe,Be,U,C,Q,ue,he,ye,we,ce,le,pe,V,se,ae,G,_e,W,te;try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Zp}`),t.addEventListener("webglcontextlost",ve,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",xe,!1),$===null){const z="webgl2";if($=Lt(z,E),$===null)throw Lt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(E){throw t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),ft("WebGLRenderer: "+E.message),E}function de(){tt=new VT($),tt.init(),_e=new P3($,tt),ht=new IT($,tt,e,_e),Te=new R3($,tt),ht.reversedDepthBuffer&&p&&Te.buffers.depth.setReversed(!0),A=$.createFramebuffer(),R=$.createFramebuffer(),D=$.createFramebuffer(),vt=new YT($),Pe=new p3,Be=new C3($,tt,Te,Pe,ht,_e,vt),U=new GT(b),C=new $w($),W=new PT($,C),Q=new WT($,C,vt,W),ue=new $T($,Q,C,W,vt),se=new qT($,ht,Be),le=new NT(Pe),he=new d3(b,U,tt,ht,W,le),ye=new z3(b,Pe),we=new g3,ce=new S3(tt),V=new CT(b,U,Te,ue,m,l),pe=new b3(b,ue,ht),te=new F3($,vt,ht,Te),ae=new LT($,tt,vt),G=new XT($,tt,vt),vt.programs=he.programs,b.capabilities=ht,b.extensions=tt,b.properties=Pe,b.renderLists=we,b.shadowMap=pe,b.state=Te,b.info=vt}S!==ai&&(P=new ZT(S,t.width,t.height,o,r,s));const j=new D3(b,$);this.xr=j,this.getContext=function(){return $},this.getContextAttributes=function(){return $.getContextAttributes()},this.forceContextLoss=function(){const E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(E){E!==void 0&&(fe=E,this.setSize(oe,me,!1))},this.getSize=function(E){return E.set(oe,me)},this.setSize=function(E,z,Z=!0){if(j.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=E,me=z,t.width=Math.floor(E*fe),t.height=Math.floor(z*fe),Z===!0&&(t.style.width=E+"px",t.style.height=z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(oe*fe,me*fe).floor()},this.setDrawingBufferSize=function(E,z,Z){oe=E,me=z,fe=Z,t.width=Math.floor(E*Z),t.height=Math.floor(z*Z),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(S===ai){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(X)},this.getViewport=function(E){return E.copy(Fe)},this.setViewport=function(E,z,Z,q){E.isVector4?Fe.set(E.x,E.y,E.z,E.w):Fe.set(E,z,Z,q),Te.viewport(X.copy(Fe).multiplyScalar(Yt()).round())},this.getScissor=function(E){return E.copy(qe)},this.setScissor=function(E,z,Z,q){E.isVector4?qe.set(E.x,E.y,E.z,E.w):qe.set(E,z,Z,q),Te.scissor(ee.copy(qe).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return $e},this.setScissorTest=function(E){Te.setScissorTest($e=E)},this.setOpaqueSort=function(E){be=E},this.setTransparentSort=function(E){ke=E},this.getClearColor=function(E){return E.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,Z=!0){let q=0;if(E){let J=!1;if(F!==null){const ge=F.texture.format;J=_.has(ge)}if(J){const ge=F.texture.type,Re=d.has(ge),Ee=V.getClearColor(),Se=V.getClearAlpha(),Ne=Ee.r,Ye=Ee.g,He=Ee.b;Re?(g[0]=Ne,g[1]=Ye,g[2]=He,g[3]=Se,$.clearBufferuiv($.COLOR,0,g)):(x[0]=Ne,x[1]=Ye,x[2]=He,x[3]=Se,$.clearBufferiv($.COLOR,0,x))}else q|=$.COLOR_BUFFER_BIT}z&&(q|=$.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(q|=$.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&$.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),I=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ve,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),V.dispose(),we.dispose(),ce.dispose(),Be.dispose(),Pe.dispose(),U.dispose(),ue.dispose(),Q.dispose(),W.dispose(),te.dispose(),he.dispose(),j.dispose(),j.removeEventListener("sessionstart",Mi),j.removeEventListener("sessionend",Vn),Nt.stop()};function ve(E){E.preventDefault(),pu("WebGLRenderer: Context Lost."),L=!0}function De(){pu("WebGLRenderer: Context Restored."),L=!1;const E=vt.autoReset,z=pe.enabled,Z=pe.autoUpdate,q=pe.needsUpdate,J=pe.type;de(),vt.autoReset=E,pe.enabled=z,pe.autoUpdate=Z,pe.needsUpdate=q,pe.type=J}function xe(E){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Qe(E){const z=E.target;z.removeEventListener("dispose",Qe),Mt(z)}function Mt(E){Tt(E),Pe.remove(E)}function Tt(E){const z=Pe.get(E).programs;z!==void 0&&(z.forEach(function(Z){he.releaseProgram(Z)}),E.isShaderMaterial&&he.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Z,q,J,ge){z===null&&(z=Xt);const Re=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ee=Xu(E,z,Z,q,J);Te.setMaterial(q,Re);let Se=Z.index,Ne=1;if(q.wireframe===!0){if(Se=Q.getWireframeAttribute(Z),Se===void 0)return;Ne=2}const Ye=Z.drawRange,He=Z.attributes.position;let Ie=Ye.start*Ne,je=(Ye.start+Ye.count)*Ne;ge!==null&&(Ie=Math.max(Ie,ge.start*Ne),je=Math.min(je,(ge.start+ge.count)*Ne)),Se!==null?(Ie=Math.max(Ie,0),je=Math.min(je,Se.count)):He!=null&&(Ie=Math.max(Ie,0),je=Math.min(je,He.count));const $t=je-Ie;if($t<0||$t===1/0)return;W.setup(J,q,Ee,Z,Se);let At,Et=ae;if(Se!==null&&(At=C.get(Se),Et=G,Et.setIndex(At)),J.isMesh)q.wireframe===!0?(Te.setLineWidth(q.wireframeLinewidth*Yt()),Et.setMode($.LINES)):Et.setMode($.TRIANGLES);else if(J.isLine){let vn=q.linewidth;vn===void 0&&(vn=1),Te.setLineWidth(vn*Yt()),J.isLineSegments?Et.setMode($.LINES):J.isLineLoop?Et.setMode($.LINE_LOOP):Et.setMode($.LINE_STRIP)}else J.isPoints?Et.setMode($.POINTS):J.isSprite&&Et.setMode($.TRIANGLES);if(J.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Et.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const vn=J._multiDrawStarts,ze=J._multiDrawCounts,Nn=J._multiDrawCount,dt=Se?C.get(Se).bytesPerElement:1,Qr=Pe.get(q).currentProgram.getUniforms();for(let _n=0;_n<Nn;_n++)Qr.setValue($,"_gl_DrawID",_n),Et.render(vn[_n]/dt,ze[_n])}else if(J.isInstancedMesh)Et.renderInstances(Ie,$t,J.count);else if(Z.isInstancedBufferGeometry){const vn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ze=Math.min(Z.instanceCount,vn);Et.renderInstances(Ie,$t,ze)}else Et.render(Ie,$t)};function It(E,z,Z,q){I!==null&&E.isNodeMaterial&&I.setObject(q,E),mt===!0&&le.setState(E,Z,!1),E.transparent===!0&&E.side===ln&&E.forceSinglePass===!1?(E.side=Rn,E.needsUpdate=!0,Jr(E,z,q),E.side=ys,E.needsUpdate=!0,Jr(E,z,q),E.side=ln):Jr(E,z,q)}this.compile=function(E,z,Z=null){Z===null&&(Z=E),I!==null&&I.renderStart(E,z,Z),M=ce.get(Z),M.init(z),w.push(M),Z.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),E!==Z&&E.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),Ve=this.localClippingEnabled,mt=le.init(this.clippingPlanes,Ve),mt===!0&&le.setGlobalState(this.clippingPlanes,z),I!==null&&pe.render(M.state.shadowsArray,Z,z);const q=new Set;return E.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const ge=J.material;if(ge)if(Array.isArray(ge))for(let Re=0;Re<ge.length;Re++){const Ee=ge[Re];It(Ee,Z,z,J),q.add(Ee)}else It(ge,Z,z,J),q.add(ge)}),M=w.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(E,z,Z=null){const q=this.compile(E,z,Z);return new Promise(J=>{function ge(){if(q.forEach(function(Re){const Se=Pe.get(Re).currentProgram;(Se===void 0||Se.isReady())&&q.delete(Re)}),q.size===0){J(E);return}setTimeout(ge,10)}tt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let nn=null;function Ln(E){nn&&nn(E)}function Mi(){Nt.stop()}function Vn(){Nt.start()}const Nt=new _y;Nt.setAnimationLoop(Ln),typeof self<"u"&&Nt.setContext(self),this.setAnimationLoop=function(E){nn=E,j.setAnimationLoop(E),E===null?Nt.stop():Nt.start()},j.addEventListener("sessionstart",Mi),j.addEventListener("sessionend",Vn),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;I!==null&&I.renderStart(E,z);const Z=j.enabled===!0&&j.isPresenting===!0,q=P!==null&&(F===null||Z)&&P.begin(b,F);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),E.isScene===!0&&E.onBeforeRender(b,E,z,F),M=ce.get(E,w.length),M.init(z),M.state.textureUnits=Be.getTextureUnits(),w.push(M),lt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?xt.setFromArrayCamera(z):Ke.setFromProjectionMatrix(lt,Li,z.reversedDepth),Ve=this.localClippingEnabled,mt=le.init(this.clippingPlanes,Ve),T=we.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){const Re=b.xr.getDepthSensingMesh();Re!==null&&rn(Re,z,-1/0,b.sortObjects)}rn(E,z,0,b.sortObjects),T.finish(),I!==null&&I.updateLights(M.state.lightsArray),b.sortObjects===!0&&T.sort(be,ke),gt=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,gt&&V.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),mt===!0&&le.beginShadows();const J=M.state.shadowsArray;if(pe.render(J,E,z),mt===!0&&le.endShadows(),(q&&P.hasRenderPass())===!1){const Re=T.opaque,Ee=T.transmissive;if(M.setupLights(),z.isArrayCamera){const Se=z.cameras;if(Ee.length>0)for(let Ne=0,Ye=Se.length;Ne<Ye;Ne++){const He=Se[Ne];gn(Re,Ee,E,He)}gt&&V.render(E);for(let Ne=0,Ye=Se.length;Ne<Ye;Ne++){const He=Se[Ne];In(T,E,He,He.viewport)}}else Ee.length>0&&gn(Re,Ee,E,z),gt&&V.render(E),In(T,E,z)}F!==null&&N===0&&(Be.updateMultisampleRenderTarget(F),Be.updateRenderTargetMipmap(F)),q&&P.end(b),E.isScene===!0&&E.onAfterRender(b,E,z),W.resetDefaultState(),O=-1,k=null,w.pop(),w.length>0?(M=w[w.length-1],Be.setTextureUnits(M.state.textureUnits),mt===!0&&le.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,I!==null&&I.renderEnd()};function rn(E,z,Z,q){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){const Re=z.isArrayCamera?xt:Ke;if(!E.frustumCulled||E.intersectsFrustum(Re)){q&&wt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(lt);const Ee=ue.update(E),Se=E.material;Se.visible&&T.push(E,Ee,Se,Z,wt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){const Re=z.isArrayCamera?xt:Ke;if(!E.frustumCulled||E.intersectsFrustum(Re)){const Ee=ue.update(E),Se=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),wt.copy(E.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),wt.copy(Ee.boundingSphere.center)),wt.applyMatrix4(E.matrixWorld).applyMatrix4(lt)),Array.isArray(Se)){const Ne=Ee.groups;for(let Ye=0,He=Ne.length;Ye<He;Ye++){const Ie=Ne[Ye],je=Se[Ie.materialIndex];je&&je.visible&&T.push(E,Ee,je,Z,wt.z,Ie,z)}}else Se.visible&&T.push(E,Ee,Se,Z,wt.z,null,z)}}}const ge=E.children;for(let Re=0,Ee=ge.length;Re<Ee;Re++)rn(ge[Re],z,Z,q)}function In(E,z,Z,q){const{opaque:J,transmissive:ge,transparent:Re}=E;M.setupLightsView(Z),mt===!0&&le.setGlobalState(b.clippingPlanes,Z),q&&Te.viewport(X.copy(q)),J.length>0&&Wn(J,z,Z),ge.length>0&&Wn(ge,z,Z),Re.length>0&&Wn(Re,z,Z),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function gn(E,z,Z,q){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){const Ie=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new Bn(1,1,{generateMipmaps:!0,type:Ie?kn:ai,minFilter:Nr,samples:Math.max(4,ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}const ge=M.state.transmissionRenderTarget[q.id],Re=q.viewport||X;ge.setSize(Re.z*b.transmissionResolutionScale,Re.w*b.transmissionResolutionScale);const Ee=b.getRenderTarget(),Se=b.getActiveCubeFace(),Ne=b.getActiveMipmapLevel();b.setRenderTarget(ge),b.getClearColor(K),ie=b.getClearAlpha(),ie<1&&b.setClearColor(16777215,.5),b.clear(),gt&&V.render(Z);const Ye=b.toneMapping;b.toneMapping=cr;const He=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),mt===!0&&le.setGlobalState(b.clippingPlanes,q),Wn(E,Z,q),Be.updateMultisampleRenderTarget(ge),Be.updateRenderTargetMipmap(ge),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ie=!1;for(let je=0,$t=z.length;je<$t;je++){const At=z[je],{object:Et,geometry:vn,material:ze,group:Nn}=At;if(ze.side===ln&&Et.layers.test(q.layers)){const dt=ze.side;ze.side=Rn,ze.needsUpdate=!0,Ps(Et,Z,q,vn,ze,Nn),ze.side=dt,ze.needsUpdate=!0,Ie=!0}}Ie===!0&&(Be.updateMultisampleRenderTarget(ge),Be.updateRenderTargetMipmap(ge))}b.setRenderTarget(Ee,Se,Ne),b.setClearColor(K,ie),He!==void 0&&(q.viewport=He),b.toneMapping=Ye}function Wn(E,z,Z){const q=z.isScene===!0?z.overrideMaterial:null;for(let J=0,ge=E.length;J<ge;J++){const Re=E[J],{object:Ee,geometry:Se,group:Ne}=Re;let Ye=Re.material;Ye.allowOverride===!0&&q!==null&&(Ye=q),Ee.layers.test(Z.layers)&&Ps(Ee,z,Z,Se,Ye,Ne)}}function Ps(E,z,Z,q,J,ge){I!==null&&J.isNodeMaterial&&I.setObject(E,J),E.onBeforeRender(b,z,Z,q,J,ge),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),J.onBeforeRender(b,z,Z,q,E,ge),J.transparent===!0&&J.side===ln&&J.forceSinglePass===!1?(J.side=Rn,J.needsUpdate=!0,b.renderBufferDirect(Z,z,q,J,E,ge),J.side=ys,J.needsUpdate=!0,b.renderBufferDirect(Z,z,q,J,E,ge),J.side=ln):b.renderBufferDirect(Z,z,q,J,E,ge),E.onAfterRender(b,z,Z,q,J,ge)}function ll(E){let z=0;for(const Z of E)Z.texture!==null&&z++;return z}function Jr(E,z,Z){z.isScene!==!0&&(z=Xt);const q=Pe.get(E),J=M.state.lights,ge=M.state.shadowsArray,Re=J.state.version,Ee=he.getParameters(E,J.state,ge,z,Z,M.state.lightProbeGridArray),Se=he.getProgramCacheKey(Ee);let Ne=q.programs;q.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;const Ye=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;q.envMap=U.get(E.envMap||q.environment,Ye),q.envMapRotation=q.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",Qe),Ne=new Map,q.programs=Ne,q.programVariants=new Map);let He=Ne.get(Se);if(He!==void 0){if(q.currentProgram===He&&q.lightsStateVersion===Re)return za(E,Ee),He}else Ee.uniforms=he.getUniforms(E),I!==null&&E.isNodeMaterial&&I.build(E,Z,Ee),E.onBeforeCompile(Ee,b),He=he.acquireProgram(Ee,Se),Ne.set(Se,He),q.uniforms=Ee.uniforms;const Ie=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ie.clippingPlanes=le.uniform),za(E,Ee),q.needsLights=Y(E),q.lightsStateVersion=Re,q.needsLights&&(Ie.ambientLightColor.value=J.state.ambient,Ie.lightProbe.value=J.state.probe,Ie.sunLights.value=J.state.sun,Ie.sunLightShadows.value=J.state.sunShadow,Ie.directionalLights.value=J.state.directional,Ie.directionalLightShadows.value=J.state.directionalShadow,Ie.spotLights.value=J.state.spot,Ie.spotLightShadows.value=J.state.spotShadow,Ie.rectAreaLights.value=J.state.rectArea,Ie.ltc_1.value=J.state.rectAreaLTC1,Ie.ltc_2.value=J.state.rectAreaLTC2,Ie.pointLights.value=J.state.point,Ie.pointLightShadows.value=J.state.pointShadow,Ie.hemisphereLights.value=J.state.hemi,Ie.sunShadowMatrix.value=J.state.sunShadowMatrix,Ie.sunShadowCascade.value=J.state.sunShadowCascade,Ie.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ie.spotLightMatrix.value=J.state.spotLightMatrix,Ie.spotLightMap.value=J.state.spotLightMap,Ie.pointShadowMatrix.value=J.state.pointShadowMatrix),q.numLightProbeGrids=ll(M.state.lightProbeGridArray),q.currentProgram=He,q.uniformsList=null,He}function Fi(E,z,Z,q,J){const ge=Pe.get(E),Re=ge.currentProgram.id+","+q+","+J;let Ee=ge.programVariants.get(Re);return Ee===void 0?(Ee=Jr(E,z,Z),ge.programVariants.set(Re,Ee)):(ge.currentProgram=Ee,ge.uniformsList=null,ge.outputColorSpace=q,ge.toneMapping=J),Ee}function fi(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=zc.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function za(E,z){const Z=Pe.get(E);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Xu(E,z,Z,q,J){z.isScene!==!0&&(z=Xt),Be.resetTextureUnits();const ge=z.fog,Re=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,Ee=F===null?b.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:st.workingColorSpace,Se=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ne=U.get(q.envMap||Re,Se),Ye=q.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,He=!!Z.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ie=!!Z.morphAttributes.position,je=!!Z.morphAttributes.normal,$t=!!Z.morphAttributes.color;let At=cr;q.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(At=b.toneMapping);const Et=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,vn=Et!==void 0?Et.length:0,ze=Pe.get(q),Nn=M.state.lights;if(mt===!0&&(Ve===!0||E!==k)){const zt=E===k&&q.id===O;le.setState(q,E,zt)}let dt=!1,Qr=!1;q.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Nn.state.version||J.isBatchedMesh&&ze.batching===!1||!J.isBatchedMesh&&ze.batching===!0||J.isBatchedMesh&&ze.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ze.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ze.instancing===!1||!J.isInstancedMesh&&ze.instancing===!0||J.isSkinnedMesh&&ze.skinning===!1||!J.isSkinnedMesh&&ze.skinning===!0||J.isInstancedMesh&&ze.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ze.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ze.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ze.instancingMorph===!1&&J.morphTexture!==null||ze.envMap!==Ne||q.fog===!0&&ze.fog!==ge||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==le.numPlanes||ze.numIntersection!==le.numIntersection)||ze.vertexAlphas!==Ye||ze.vertexTangents!==He||ze.morphTargets!==Ie||ze.morphNormals!==je||ze.morphColors!==$t||ze.morphTargetsCount!==vn||ze.numLightProbeGrids!==ll(M.state.lightProbeGridArray)?dt=!0:(ze.outputColorSpace!==Ee||ze.toneMapping!==At)&&(Qr=!0):(dt=!0,ze.__version=q.version);let _n=ze.currentProgram;(dt===!0||Qr===!0)&&(_n=Qr===!0?Fi(q,z,J,Ee,At):Jr(q,z,J),I&&q.isNodeMaterial&&I.onUpdateProgram(q,_n,ze));let ul=!1,vr=!1,jr=!1;const ct=_n.getUniforms(),un=ze.uniforms;if(Te.useProgram(_n.program)&&(ul=!0,vr=!0,jr=!0),q.id!==O&&(O=q.id,vr=!0),ul||k!==E){Te.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),ct.setValue($,"projectionMatrix",E.projectionMatrix),ct.setValue($,"viewMatrix",E.matrixWorldInverse);const sn=ct.map.cameraPosition;sn!==void 0&&sn.setValue($,Wt.setFromMatrixPosition(E.matrixWorld)),ht.logarithmicDepthBuffer&&ct.setValue($,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&ct.setValue($,"isOrthographic",E.isOrthographicCamera===!0),k!==E&&(k=E,vr=!0,jr=!0)}if(ze.needsLights&&(Nn.state.sunShadowMap.length>0&&ct.setValue($,"sunShadowMap",Nn.state.sunShadowMap,Be),Nn.state.directionalShadowMap.length>0&&ct.setValue($,"directionalShadowMap",Nn.state.directionalShadowMap,Be),Nn.state.spotShadowMap.length>0&&ct.setValue($,"spotShadowMap",Nn.state.spotShadowMap,Be),Nn.state.pointShadowMap.length>0&&ct.setValue($,"pointShadowMap",Nn.state.pointShadowMap,Be)),J.isSkinnedMesh){ct.setOptional($,J,"bindMatrix"),ct.setOptional($,J,"bindMatrixInverse");const zt=J.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),ct.setValue($,"boneTexture",zt.boneTexture,Be))}J.isBatchedMesh&&(ct.setOptional($,J,"batchingTexture"),ct.setValue($,"batchingTexture",J._matricesTexture,Be),ct.setOptional($,J,"batchingIdTexture"),ct.setValue($,"batchingIdTexture",J._indirectTexture,Be),ct.setOptional($,J,"batchingColorTexture"),J._colorsTexture!==null&&ct.setValue($,"batchingColorTexture",J._colorsTexture,Be));const Si=Z.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&se.update(J,Z,_n),(vr||ze.receiveShadow!==J.receiveShadow)&&(ze.receiveShadow=J.receiveShadow,ct.setValue($,"receiveShadow",J.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(un.envMapIntensity.value=z.environmentIntensity),un.dfgLUT!==void 0&&(un.dfgLUT.value=k3()),vr){if(ct.setValue($,"toneMappingExposure",b.toneMappingExposure),ze.needsLights&&cl(un,jr),ge&&q.fog===!0&&ye.refreshFogUniforms(un,ge),ye.refreshMaterialUniforms(un,q,fe,me,M.state.transmissionRenderTarget[E.id]),ze.needsLights&&ze.numLightProbeGrids>0){const zt=y;let sn=0;for(const Zi of M.state.lightProbeGridArray)Zi.texture!==null&&(zt.textures[sn]=Zi.texture,zt.min[sn]=Zi.boundingBox.min,zt.max[sn]=Zi.boundingBox.max,zt.resolution[sn]=Zi.resolution,sn++);for(const Zi in zt)zt[Zi].length=sn;un.probesSH.value=zt.textures,un.probesMin.value=zt.min,un.probesMax.value=zt.max,un.probesResolution.value=zt.resolution}zc.upload($,fi(ze),un,Be)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(zc.upload($,fi(ze),un,Be),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&ct.setValue($,"center",J.center),ct.setValue($,"modelViewMatrix",J.modelViewMatrix),ct.setValue($,"normalMatrix",J.normalMatrix),ct.setValue($,"modelMatrix",J.matrixWorld),q.uniformsGroups!==void 0){const zt=q.uniformsGroups;for(let sn=0,Zi=zt.length;sn<Zi;sn++){const Lm=zt[sn];te.update(Lm,_n),te.bind(Lm,_n)}}return _n}function cl(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Y(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(E,z,Z){const q=Pe.get(E);q.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Pe.get(E.texture).__webglTexture=z,Pe.get(E.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Z,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const Z=Pe.get(E);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,Z=0){F=E,H=z,N=Z;let q=null,J=!1,ge=!1;if(E){const Ee=Pe.get(E);if(Ee.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer($.FRAMEBUFFER,Ee.__webglFramebuffer),X.copy(E.viewport),ee.copy(E.scissor),ne=E.scissorTest,Te.viewport(X),Te.scissor(ee),Te.setScissorTest(ne),O=-1;return}else if(Ee.__webglFramebuffer===void 0)Be.setupRenderTarget(E);else if(Ee.__hasExternalTextures)Be.rebindTextures(E,Pe.get(E.texture).__webglTexture,Pe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ye=E.depthTexture;if(Ee.__boundDepthTexture!==Ye){if(Ye!==null&&Pe.has(Ye)&&(E.width!==Ye.image.width||E.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(E)}}const Se=E.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ge=!0);const Ne=Pe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ne[z])?q=Ne[z][Z]:q=Ne[z],J=!0):E.samples>0&&Be.useMultisampledRTT(E)===!1?q=Pe.get(E).__webglMultisampledFramebuffer:Array.isArray(Ne)?q=Ne[Z]:q=Ne,X.copy(E.viewport),ee.copy(E.scissor),ne=E.scissorTest}else X.copy(Fe).multiplyScalar(fe).floor(),ee.copy(qe).multiplyScalar(fe).floor(),ne=$e;if(Z!==0&&(q=A),Te.bindFramebuffer($.FRAMEBUFFER,q)&&Te.drawBuffers(E,q),Te.viewport(X),Te.scissor(ee),Te.setScissorTest(ne),J){const Ee=Pe.get(E.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ee.__webglTexture,Z)}else if(ge){const Ee=z;for(let Se=0;Se<E.textures.length;Se++){const Ne=Pe.get(E.textures[Se]);$.framebufferTextureLayer($.FRAMEBUFFER,$.COLOR_ATTACHMENT0+Se,Ne.__webglTexture,Z,Ee)}}else if(E!==null&&Z!==0){const Ee=Pe.get(E.texture);$.framebufferTexture2D($.FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,Ee.__webglTexture,Z)}O=-1};function re(E){const z=Pe.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=ht.textureFormatReadable(E.format),z.__typeReadable=ht.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,Z,q,J,ge,Re,Ee=0){if(!(E&&E.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re],Array.isArray(Se)&&(Se=Se[0])),Se){Te.bindFramebuffer($.FRAMEBUFFER,Se);try{const Ne=E.textures[Ee],Ye=Ne.format,He=Ne.type;E.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ee);const Ie=re(Ne);if(Ie.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-q&&Z>=0&&Z<=E.height-J&&$.readPixels(z,Z,q,J,_e.convert(Ye),_e.convert(He),ge)}finally{const Ne=F!==null?Pe.get(F).__webglFramebuffer:null;Te.bindFramebuffer($.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,z,Z,q,J,ge,Re,Ee=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Pe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Re!==void 0&&(Se=Se[Re],Array.isArray(Se)&&(Se=Se[0])),Se)if(z>=0&&z<=E.width-q&&Z>=0&&Z<=E.height-J){Te.bindFramebuffer($.FRAMEBUFFER,Se);const Ne=E.textures[Ee],Ye=Ne.format,He=Ne.type;E.textures.length>1&&$.readBuffer($.COLOR_ATTACHMENT0+Ee);const Ie=re(Ne);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const je=$.createBuffer();$.bindBuffer($.PIXEL_PACK_BUFFER,je),$.bufferData($.PIXEL_PACK_BUFFER,ge.byteLength,$.STREAM_READ),$.readPixels(z,Z,q,J,_e.convert(Ye),_e.convert(He),0),$.bindBuffer($.PIXEL_PACK_BUFFER,null);const $t=F!==null?Pe.get(F).__webglFramebuffer:null;Te.bindFramebuffer($.FRAMEBUFFER,$t);const At=$.fenceSync($.SYNC_GPU_COMMANDS_COMPLETE,0);return $.flush(),await HS($,At,4),$.bindBuffer($.PIXEL_PACK_BUFFER,je),$.getBufferSubData($.PIXEL_PACK_BUFFER,0,ge),$.bindBuffer($.PIXEL_PACK_BUFFER,null),$.deleteBuffer(je),$.deleteSync(At),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,Z=0){const q=Math.pow(2,-Z),J=Math.floor(E.image.width*q),ge=Math.floor(E.image.height*q),Re=z!==null?z.x:0,Ee=z!==null?z.y:0;Be.setTexture2D(E,0),$.copyTexSubImage2D($.TEXTURE_2D,Z,0,0,Re,Ee,J,ge),Te.unbindTexture()},this.copyTextureToTexture=function(E,z,Z=null,q=null,J=0,ge=0){let Re,Ee,Se,Ne,Ye,He,Ie,je,$t;const At=E.isCompressedTexture?E.mipmaps[ge]:E.image;if(Z!==null)Re=Z.max.x-Z.min.x,Ee=Z.max.y-Z.min.y,Se=Z.isBox3?Z.max.z-Z.min.z:1,Ne=Z.min.x,Ye=Z.min.y,He=Z.isBox3?Z.min.z:0;else{const ct=Math.pow(2,-J);Re=Math.floor(At.width*ct),Ee=Math.floor(At.height*ct),E.isDataArrayTexture?Se=At.depth:E.isData3DTexture?Se=Math.floor(At.depth*ct):Se=1,Ne=0,Ye=0,He=0}q!==null?(Ie=q.x,je=q.y,$t=q.z):(Ie=0,je=0,$t=0);const Et=_e.convert(z.format),vn=_e.convert(z.type);let ze;z.isData3DTexture?(Be.setTexture3D(z,0),ze=$.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Be.setTexture2DArray(z,0),ze=$.TEXTURE_2D_ARRAY):(Be.setTexture2D(z,0),ze=$.TEXTURE_2D),Te.activeTexture($.TEXTURE0),Te.pixelStorei($.UNPACK_FLIP_Y_WEBGL,z.flipY),Te.pixelStorei($.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Te.pixelStorei($.UNPACK_ALIGNMENT,z.unpackAlignment);const Nn=Te.getParameter($.UNPACK_ROW_LENGTH),dt=Te.getParameter($.UNPACK_IMAGE_HEIGHT),Qr=Te.getParameter($.UNPACK_SKIP_PIXELS),_n=Te.getParameter($.UNPACK_SKIP_ROWS),ul=Te.getParameter($.UNPACK_SKIP_IMAGES);Te.pixelStorei($.UNPACK_ROW_LENGTH,At.width),Te.pixelStorei($.UNPACK_IMAGE_HEIGHT,At.height),Te.pixelStorei($.UNPACK_SKIP_PIXELS,Ne),Te.pixelStorei($.UNPACK_SKIP_ROWS,Ye),Te.pixelStorei($.UNPACK_SKIP_IMAGES,He);const vr=E.isDataArrayTexture||E.isData3DTexture,jr=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const ct=Pe.get(E),un=Pe.get(z),Si=Pe.get(ct.__renderTarget),zt=Pe.get(un.__renderTarget);Te.bindFramebuffer($.READ_FRAMEBUFFER,Si.__webglFramebuffer),Te.bindFramebuffer($.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let sn=0;sn<Se;sn++)vr&&($.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Pe.get(E).__webglTexture,J,He+sn),$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,Pe.get(z).__webglTexture,ge,$t+sn)),$.blitFramebuffer(Ne,Ye,Ne+Re,Ye+Ee,Ie,je,Ie+Re,je+Ee,$.DEPTH_BUFFER_BIT,$.NEAREST);Te.bindFramebuffer($.READ_FRAMEBUFFER,null),Te.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else if(J!==0||E.isRenderTargetTexture||Pe.has(E)){const ct=Pe.get(E),un=Pe.get(z);Te.bindFramebuffer($.READ_FRAMEBUFFER,R),Te.bindFramebuffer($.DRAW_FRAMEBUFFER,D);for(let Si=0;Si<Se;Si++)vr?$.framebufferTextureLayer($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,ct.__webglTexture,J,He+Si):$.framebufferTexture2D($.READ_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,ct.__webglTexture,J),jr?$.framebufferTextureLayer($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,un.__webglTexture,ge,$t+Si):$.framebufferTexture2D($.DRAW_FRAMEBUFFER,$.COLOR_ATTACHMENT0,$.TEXTURE_2D,un.__webglTexture,ge),J!==0?$.blitFramebuffer(Ne,Ye,Ne+Re,Ye+Ee,Ie,je,Ie+Re,je+Ee,$.COLOR_BUFFER_BIT,$.NEAREST):jr?$.copyTexSubImage3D(ze,ge,Ie,je,$t+Si,Ne,Ye,Re,Ee):$.copyTexSubImage2D(ze,ge,Ie,je,Ne,Ye,Re,Ee);Te.bindFramebuffer($.READ_FRAMEBUFFER,null),Te.bindFramebuffer($.DRAW_FRAMEBUFFER,null)}else jr?E.isDataTexture||E.isData3DTexture?$.texSubImage3D(ze,ge,Ie,je,$t,Re,Ee,Se,Et,vn,At.data):z.isCompressedArrayTexture?$.compressedTexSubImage3D(ze,ge,Ie,je,$t,Re,Ee,Se,Et,At.data):$.texSubImage3D(ze,ge,Ie,je,$t,Re,Ee,Se,Et,vn,At):E.isDataTexture?$.texSubImage2D($.TEXTURE_2D,ge,Ie,je,Re,Ee,Et,vn,At.data):E.isCompressedTexture?$.compressedTexSubImage2D($.TEXTURE_2D,ge,Ie,je,At.width,At.height,Et,At.data):$.texSubImage2D($.TEXTURE_2D,ge,Ie,je,Re,Ee,Et,vn,At);Te.pixelStorei($.UNPACK_ROW_LENGTH,Nn),Te.pixelStorei($.UNPACK_IMAGE_HEIGHT,dt),Te.pixelStorei($.UNPACK_SKIP_PIXELS,Qr),Te.pixelStorei($.UNPACK_SKIP_ROWS,_n),Te.pixelStorei($.UNPACK_SKIP_IMAGES,ul),ge===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&$.generateMipmap(ze),Te.unbindTexture()},this.initRenderTarget=function(E){Pe.get(E).__webglFramebuffer===void 0&&Be.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Be.setTextureCube(E,0):E.isData3DTexture?Be.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Be.setTexture2DArray(E,0):Be.setTexture2D(E,0),Te.unbindTexture()},this.resetState=function(){H=0,N=0,F=null,Te.reset(),W.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const Fc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Da{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const H3=new Mm(-1,1,1,-1,0,1);class G3 extends St{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}}const V3=new G3;class wm{constructor(e){this._mesh=new it(V3,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,H3)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Cy extends Da{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Tn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Jo.clone(e.uniforms),this.material=new Tn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new wm(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Jg extends Da{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class W3 extends Da{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class X3{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ae);this._width=i.width,this._height=i.height,t=new Bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cy(Fc),this.copyPass.material.blending=ps,this.timer=new Xw}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jg!==void 0&&(a instanceof Jg?i=!0:a instanceof W3&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const rc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Y3 extends Da{constructor(){super(),this.isOutputPass=!0,this.uniforms=Jo.clone(rc.uniforms),this.material=new my({name:rc.name,uniforms:this.uniforms,vertexShader:rc.vertexShader,fragmentShader:rc.fragmentShader}),this._fsQuad=new wm(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},st.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Jp?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Qp?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===jp?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Bu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===tm?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===nm?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===em&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class q3 extends Da{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Oe}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const $3={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Oe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ca extends Da{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new Oe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bn(s,a,{type:kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Bn(s,a,{type:kn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const p=new Bn(s,a,{type:kn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+u,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),s=Math.round(s/2),a=Math.round(a/2)}const o=$3;this.highPassUniforms=Jo.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Tn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ae(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Jo.clone(Fc.uniforms),this.blendMaterial=new Tn({uniforms:this.copyUniforms,vertexShader:Fc.vertexShader,fragmentShader:Fc.fragmentShader,premultipliedAlpha:!0,blending:ei,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Oe,this._oldClearAlpha=1,this._basic=new ti,this._fsQuad=new wm(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ae(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ca.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ca.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new Tn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Tn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ca.BlurDirectionX=new Ae(1,0);Ca.BlurDirectionY=new Ae(0,1);function K3(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new St;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let p=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in h.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(h.attributes[m]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in h.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(h.morphAttributes[m]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=h.index.count;else if(h.attributes.position!==void 0)m=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0;const h=[];for(let p=0;p<n.length;++p){const f=n[p].index;for(let m=0;m<f.count;++m)h.push(f.getX(m)+u);u+=n[p].attributes.position.count}l.setIndex(h)}for(const u in s){const h=Qg(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<h;++p){const f=[];for(let S=0;S<a[u].length;++S)f.push(a[u][S][p]);const m=Qg(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(m)}}}return l}function Qg(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Ut(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let p=0,f=u.count;p<f;p++)for(let m=0;m<t;m++){const S=u.getComponent(p,m);o.setComponent(p+h,m,S)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function Ua(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const Yn=44,Wi=5,sc=Yn*(Wi+.62),jg=["Tannery Row","Glasshouse Hill","Crane Yards"],jo=3,jd=[[-3,2,60],[3,1,62],[-1,-4,60]],jh=[[-1,3,56,0],[-4,0,66,0],[3,4,54,1],[4,-1,68,1],[2,-3,58,2],[-3,-3,64,2]],ef=[0,5,66],Z3=[[0,2],[2,-1],[-2,-1]];function Em(n,e){if(Math.hypot(n,e)<Yn*1.05)return jo;let t=0,i=1/0;return jd.forEach(([r,s],a)=>{const o=Math.hypot(n-r*Yn,e-s*Yn);o<i&&(i=o,t=a)}),t}function J3(){const n=Ua(90417),e=[],t=[],i=[],r=[],s=[],a=[],o=[],l=[],c=[],u=[];let h={x:0,y:0,z:0,district:0},p={x:0,y:0,z:0,district:jo};const f=(_,d,g,x,y,T,M)=>{const v={x0:_-g/2,x1:_+g/2,z0:d-x/2,z1:d+x/2,base:y,top:T,hook:M};return t.push(v),v},m=(_,d,g)=>{const x=n(),y=_.top,T=n(),M=(v,w=0)=>i.push({kind:v,x:d,y,z:g,turn:w,district:_.district,tint:T});x<.24?(M("shed"),f(d,g,4.2,3.2,y,y+3,!1)):x<.44?(M("tank"),f(d,g,3.2,3.2,y,y+6.4,!1)):x<.7?(M("cooler"),f(d,g,3,2.2,y,y+1.7,!1)):x<.84?(M("stack"),f(d,g,1.4,1.4,y,y+4.2,!1)):(M("skylight"),f(d,g,4,2.8,y,y+1.1,!1))};for(let _=-Wi;_<=Wi;_+=1)for(let d=-Wi;d<=Wi;d+=1){const g=jd.findIndex(([F,O])=>F===d&&O===_),x=jh.findIndex(([F,O])=>F===d&&O===_),y=d===ef[0]&&_===ef[1],T=d===0&&_===0,M=g>=0||x>=0||y||T,v=d*Yn+(M?0:(n()-.5)*5),w=_*Yn+(M?0:(n()-.5)*5),P=T?34:M?30:22+n()*9,b=T?34:M?30:22+n()*9,L=Math.hypot(d,_);let I=38+n()*32+Math.max(0,3-L)*3,A="plain";g>=0&&(I=jd[g][2],A="generator"),x>=0&&(I=jh[x][2],A="coil"),y&&(I=ef[2],A="start"),T&&(I=64,A="beacon");const R=T?jo:Em(v,w),D=f(v,w,P,b,0,I,!0),H=T?0:R===1?n()<.7?1:2:R===2?n()<.65?2:0:n()<.7?0:2,N={col:d,row:_,x:v,z:w,w:P,d:b,top:I,district:R,use:A,solid:D,style:H,tint:n()};if(e.push(N),A==="generator")s.push({x:v,y:I,z:w,district:R}),f(v,w,5.4,3.4,I,I+3,!1),c.push({roof:N,count:2,late:!1}),i.push({kind:"mast",x:v+10,y:I,z:w-10,turn:0,district:R,tint:0});else if(A==="coil"){a.push({x:v,y:I,z:w,district:jh[x][3]}),o.push({x:v+11,y:I,z:w+11,district:R}),c.push({roof:N,count:x===0?1:2,late:!1});for(const[F,O]of[[-1,1],[1,-1]])m(N,v+F*5.2,w+O*5)}else if(A==="start")h={x:v,y:I,z:w+3,district:R},m(N,v-9,w+8),i.push({kind:"mast",x:v+11,y:I,z:w+11,turn:0,district:R,tint:.5});else if(A==="beacon"){const F=f(v,w,21,21,I,I+18,!0),O=f(v,w,12,12,F.top,F.top+16,!0);e.push({col:d,row:_,x:v,z:w,w:21,d:21,top:F.top,district:R,use:A,solid:F,style:0,tint:N.tint}),e.push({col:d,row:_,x:v,z:w,w:12,d:12,top:O.top,district:R,use:A,solid:O,style:0,tint:N.tint}),p={x:v,y:O.top,z:w,district:R},c.push({roof:N,count:3,late:!1})}else{const F=P/2-5,O=b/2-5,k=[[-1,-1],[1,1],[-1,1],[1,-1]],X=1+Math.floor(n()*3);for(let ne=0;ne<X;ne+=1)m(N,v+k[ne][0]*F*(.65+n()*.35),w+k[ne][1]*O*(.65+n()*.35));const ee=n();ee<.24?r.push({x:v,y:I,z:w,district:R,gas:n()<.4}):ee<.4?o.push({x:v,y:I,z:w,district:R}):ee<.55?i.push({kind:"sign",x:v,y:I,z:w+b/2-1.6,turn:n()<.5?0:Math.PI,district:R,tint:n()}):ee<.68&&i.push({kind:"mast",x:v,y:I,z:w,turn:0,district:R,tint:n()})}}for(const[_,d]of Z3){const g=e.find(T=>T.col===_&&T.row===d);if(!g)continue;let x={x:g.x,z:g.z},y=-1;for(let T=0;T<49;T+=1){const M=g.x+(T%7/3-1)*(g.w/2-4),v=g.z+(Math.floor(T/7)/3-1)*(g.d/2-4);let w=9;for(const P of i)P.y===g.top&&(w=Math.min(w,Math.hypot(P.x-M,P.z-v)-(P.kind==="sign"?5:0)));for(const P of[...r,...o])P.y===g.top&&(w=Math.min(w,Math.hypot(P.x-M,P.z-v)));w>y+.2&&(y=w,x={x:M,z:v})}u.push({x:x.x,y:g.top,z:x.z,district:g.district}),f(x.x,x.z,1.7,1.7,g.top,g.top+1.5,!1),c.push({roof:g,count:1,late:!0})}const S=e.filter(_=>_.use!=="beacon");for(const _ of S){if(Math.hypot(_.x-h.x,_.z-h.z)<Yn*.9)continue;const d=S.find(x=>n()<.5?x.col===_.col+1&&x.row===_.row:x.col===_.col&&x.row===_.row+1);if(!d||n()<.56)continue;const g=(_.top+d.top)/2+3+n()*9;l.push({x:(_.x+d.x)/2+(n()-.5)*6,y:g,z:(_.z+d.z)/2+(n()-.5)*6,district:_.district})}return{roofs:e,solids:t,props:i,drafts:r,generators:s,coils:a,cells:o,start:h,beacon:p,guarded:c,winches:u,moorings:l}}class Q3{constructor(e){this.solids=e}floor(e,t,i,r=.25){let s=0;for(const a of this.solids)a.top<=i+.45&&a.top>s&&e>a.x0-r&&e<a.x1+r&&t>a.z0-r&&t<a.z1+r&&(s=a.top);return s}push(e,t,i,r=1.7){let s=null;for(const a of this.solids){if(i>=a.top-.45||i+r<=a.base)continue;const o=e.x-(a.x0-t),l=a.x1+t-e.x,c=e.z-(a.z0-t),u=a.z1+t-e.z;if(o<=0||l<=0||c<=0||u<=0)continue;const h=Math.min(o,l,c,u);h===o?(e.x-=o,s={solid:a,nx:-1,nz:0}):h===l?(e.x+=l,s={solid:a,nx:1,nz:0}):h===c?(e.z-=c,s={solid:a,nx:0,nz:-1}):(e.z+=u,s={solid:a,nx:0,nz:1})}return s}sight(e,t,i=null,r=0){const s=t.x-e.x,a=t.y-e.y,o=t.z-e.z;let l=1;for(const c of this.solids){if(c===i)continue;let u=0,h=l;const p=(f,m,S,_)=>{if(Math.abs(m)<1e-6){(f<S||f>_)&&(h=-1);return}const d=(S-f)/m,g=(_-f)/m;u=Math.max(u,Math.min(d,g)),h=Math.min(h,Math.max(d,g))};p(e.x,s,c.x0-r,c.x1+r),h>=u&&p(e.z,o,c.z0-r,c.z1+r),h>=u&&p(e.y,a,c.base,c.top+r),h>=u&&u<l&&(l=u)}return l}ledge(e,t,i,r){let s=null,a=.62;for(const o of this.solids)if(!(!o.hook||o.top<e.y-7||o.top>e.y+r)&&!(e.x>o.x0-.2&&e.x<o.x1+.2&&e.z>o.z0-.2&&e.z<o.z1+.2)&&!(e.x<o.x0-r||e.x>o.x1+r||e.z<o.z0-r||e.z>o.z1+r))for(let l=10;l<=r+6;l+=6){const c=t.x+i.x*l,u=t.z+i.z*l;let h=Math.min(o.x1,Math.max(o.x0,c)),p=Math.min(o.z1,Math.max(o.z0,u));const f=e.x<o.x0?o.x0:e.x>o.x1?o.x1:null,m=e.z<o.z0?o.z0:e.z>o.z1?o.z1:null;f!==null&&(m===null||Math.abs(e.x-f)>Math.abs(e.z-m))?h=f:m!==null&&(p=m);const S=h-e.x,_=o.top-e.y,d=p-e.z,g=Math.hypot(S,_,d);if(g>r||g<5)continue;const x=h-t.x,y=o.top-t.y,T=p-t.z,M=Math.hypot(x,T)||1,v=Math.hypot(i.x,i.z)||.001,w=Math.acos(Math.max(-1,Math.min(1,(x*i.x+T*i.z)/(M*v)))),P=Math.abs(Math.atan2(y,M)-Math.atan2(i.y,v)),b=w+P*.45+g*.002;if(b>=a)continue;const L={x:e.x,y:e.y+1.2,z:e.z},I={x:h,y:o.top+.3,z:p};this.sight(L,I,o)<.995||(a=b,s={point:{x:h,y:o.top,z:p},solid:o})}return s}}function An(n,e){const t=new _w(n);return t.wrapS=qo,t.wrapT=qo,e&&(t.colorSpace=si),t.anisotropy=8,t}function bn(n){return n.getContext("2d")}const Xn=n=>{const e=Math.max(0,Math.min(255,Math.round(n)));return`rgb(${e}, ${e}, ${e})`};function Rs(n,e,t,i,r=0){const s=Ua(t);for(let a=0;a<90;a+=1){const o=s()*e,l=s()*e,c=e*(.03+s()*.13),u=s()<r?"255, 240, 220":"6, 10, 14";for(const h of[-e,0,e])for(const p of[-e,0,e]){if(o+h+c<0||o+h-c>e||l+p+c<0||l+p-c>e)continue;const f=n.createRadialGradient(o+h,l+p,0,o+h,l+p,c);f.addColorStop(0,`rgba(${u}, ${(i*(.3+s()*.7)).toFixed(3)})`),f.addColorStop(1,`rgba(${u}, 0)`),n.fillStyle=f,n.fillRect(o+h-c,l+p-c,c*2,c*2)}}for(let a=0;a<e*14;a+=1)n.fillStyle=s()<.5?`rgba(0, 0, 0, ${i*.55})`:`rgba(255, 255, 255, ${i*.3})`,n.fillRect(s()*e,s()*e,1+s()*1.6,1+s()*1.6)}function tf(n,e,t){const r=Ua(t),s=n.canvas2d(1024,1024),a=n.canvas2d(1024,1024),o=n.canvas2d(1024,1024),l=n.canvas2d(1024,1024),c=bn(s),u=bn(a),h=bn(o),p=bn(l);if(c.fillStyle=e===0?"#8a5e4c":e===1?"#4d7a78":"#8b8c84",c.fillRect(0,0,1024,1024),u.fillStyle=Xn(150),u.fillRect(0,0,1024,1024),h.fillStyle="#000000",h.fillRect(0,0,1024,1024),p.fillStyle=Xn(e===1?120:225),p.fillRect(0,0,1024,1024),e===0)for(let m=0;m<1024;m+=8){for(let S=m/8%2===0?0:-10;S<1024;S+=20){const _=r();c.fillStyle=`rgba(${_<.5?"40, 14, 10":"210, 150, 120"}, ${(r()*.22).toFixed(3)})`,c.fillRect(S,m,19,7),u.fillStyle=Xn(150+_*30),u.fillRect(S,m,19,7)}u.fillStyle=Xn(100),u.fillRect(0,m+7,1024,1)}Rs(c,1024,t+3,.16,.25);const f=1024/8;for(let m=0;m<8;m+=1){const S=e===1?"rgba(180, 108, 62, 0.9)":e===0?"rgba(206, 188, 160, 0.55)":"rgba(46, 52, 54, 0.55)";c.fillStyle=S,c.fillRect(0,m*f,1024,e===0?7:10),u.fillStyle=Xn(e===2?70:230),u.fillRect(0,m*f,1024,e===0?7:10);for(let _=0;_<8;_+=1){const d=e===1?8:e===0?34:22,g=_*f+d,x=m*f+(e===1?14:28),y=f-d*2,T=f-(e===1?20:50);c.fillStyle=e===0?"#cdbb9c":e===1?"#a8693f":"#55595a",c.fillRect(g-5,x-5,y+10,T+12),u.fillStyle=Xn(225),u.fillRect(g-5,x-5,y+10,T+12);const M=c.createLinearGradient(g,x,g+y,x+T);if(M.addColorStop(0,"#16292f"),M.addColorStop(.5,"#0b161b"),M.addColorStop(1,"#1d3a40"),c.fillStyle=M,c.fillRect(g,x,y,T),u.fillStyle=Xn(40),u.fillRect(g,x,y,T),p.fillStyle=Xn(45),p.fillRect(g,x,y,T),r()<.62){const P=["255, 190, 104","255, 214, 150","255, 168, 92","190, 236, 224"][Math.floor(r()*4)],b=.45+r()*.55,L=h.createLinearGradient(g,x,g,x+T);L.addColorStop(0,`rgba(${P}, ${b.toFixed(2)})`),L.addColorStop(1,`rgba(${P}, ${(b*.45).toFixed(2)})`),h.fillStyle=L,h.fillRect(g,x,y,T),h.fillStyle="rgba(0, 0, 0, 0.7)";const I=r();I<.35?h.fillRect(g,x,y,T*(.2+r()*.4)):I<.6&&(h.fillRect(g,x,y*.22,T),h.fillRect(g+y*.78,x,y*.22,T))}c.fillStyle=e===0?"#cdbb9c":e===1?"#7c4c30":"#3c4244",h.fillStyle="#000000",u.fillStyle=Xn(170);const v=e===1?[[g+y/3-1,x,3,T],[g+y*2/3-1,x,3,T]]:[[g+y/2-2,x,4,T],[g,x+T*.45,y,4]];for(const[P,b,L,I]of v)c.fillRect(P,b,L,I),h.fillRect(P,b,L,I),u.fillRect(P,b,L,I);const w=c.createLinearGradient(0,x+T,0,x+T+26);w.addColorStop(0,"rgba(8, 12, 14, 0.4)"),w.addColorStop(1,"rgba(8, 12, 14, 0)"),c.fillStyle=w,c.fillRect(g,x+T+7,y,20)}}return{map:An(s,!0),bump:An(a,!1),glow:An(o,!0),rough:An(l,!1)}}function j3(n){const t=Ua(77),i=n.canvas2d(512,512),r=n.canvas2d(512,512),s=bn(i),a=bn(r);s.fillStyle="#6b7472",s.fillRect(0,0,512,512),a.fillStyle=Xn(120),a.fillRect(0,0,512,512);for(let o=0;o<9e3;o+=1){const l=t()*512,c=t()*512,u=t();s.fillStyle=u<.5?"rgba(26, 36, 40, 0.35)":"rgba(190, 196, 184, 0.26)",s.fillRect(l,c,2.4,2.4),a.fillStyle=Xn(80+u*130),a.fillRect(l,c,2.4,2.4)}for(let o=0;o<4;o+=1)s.fillStyle="rgba(28, 36, 40, 0.65)",s.fillRect(0,o*128,512,5),s.fillRect(o*191%384+30,o*128,5,128),a.fillStyle=Xn(215),a.fillRect(0,o*128,512,5),a.fillRect(o*191%384+30,o*128,5,128);return Rs(s,512,78,.18,.2),{map:An(i,!0),bump:An(r,!1)}}function Cs(n){const t=Ua(12),i=n.canvas2d(256,256),r=n.canvas2d(256,256),s=bn(i),a=bn(r);s.fillStyle="#d6d3cb",s.fillRect(0,0,256,256);for(let o=0;o<256;o+=1){const l=.5+.5*Math.sin(o/256*Math.PI*16);a.fillStyle=Xn(90+l*120),a.fillRect(o,0,1,256),s.fillStyle=`rgba(20, 26, 30, ${(.22*(1-l)).toFixed(3)})`,s.fillRect(o,0,1,256)}for(let o=0;o<70;o+=1){s.strokeStyle=`rgba(${t()<.5?"255, 250, 240":"40, 30, 26"}, ${(t()*.3).toFixed(3)})`,s.lineWidth=.6+t(),s.beginPath();const l=t()*256,c=t()*256;s.moveTo(l,c),s.lineTo(l+(t()-.5)*60,c+(t()-.5)*24),s.stroke()}return Rs(s,256,13,.14,.2),{map:An(i,!0),bump:An(r,!1)}}function Tm(n){const t=n.canvas2d(128,128),i=n.canvas2d(128,128),r=bn(t),s=bn(i);r.fillStyle="#ece8e0",r.fillRect(0,0,128,128),s.fillStyle=Xn(128),s.fillRect(0,0,128,128);for(let a=0;a<128;a+=4)r.fillStyle="rgba(40, 40, 46, 0.13)",r.fillRect(a,0,1.5,128),r.fillRect(0,a,128,1.5),s.fillStyle="rgba(20, 20, 20, 0.5)",s.fillRect(a,0,1.5,128),s.fillRect(0,a,128,1.5);return Rs(r,128,41,.08,.3),{map:An(t,!0),bump:An(i,!1)}}function eb(n){const t=n.canvas2d(256,256),i=bn(t);for(let r=0;r<8;r+=1){i.fillStyle=r%2===0?"#ef6a45":"#f6ead2",i.fillRect(r*256/8,0,256/8,256),i.fillStyle="rgba(60, 30, 24, 0.55)";for(let s=0;s<256;s+=8)i.fillRect(r*256/8,s,1.5,5)}return Rs(i,256,5,.06,.4),An(t,!0)}function tb(n){const t=n.canvas2d(512,512),i=n.canvas2d(512,512),r=bn(t),s=bn(i);r.fillStyle="#2f3b40",r.fillRect(0,0,512,512),r.fillStyle="#5a6260",r.fillRect(64,64,384,384),r.fillStyle="#c9b98a";for(let a=0;a<512;a+=32)r.fillRect(a,0,16,3),r.fillRect(0,a,3,16),r.fillRect(a,509,16,3),r.fillRect(509,a,3,16);Rs(r,512,9,.2,.1),s.fillStyle="#000000",s.fillRect(0,0,512,512);for(let a=0;a<4;a+=1)for(const[o,l]of[[64+a*128,52],[64+a*128,460],[52,64+a*128],[460,64+a*128]]){const c=s.createRadialGradient(o,l,0,o,l,62);c.addColorStop(0,"rgba(255, 214, 150, 1)"),c.addColorStop(.12,"rgba(255, 176, 96, 0.7)"),c.addColorStop(1,"rgba(255, 150, 70, 0)"),s.fillStyle=c,s.fillRect(o-62,l-62,124,124)}return{map:An(t,!0),glow:An(i,!0)}}function nb(n){const t=n.canvas2d(256,256),i=bn(t),r=i.createImageData(256,256);for(let s=0;s<256;s+=1)for(let a=0;a<256;a+=1){const o=a/256*Math.PI*2,l=s/256*Math.PI*2,c=Math.sin(o*3+Math.sin(l*2)*1.4)+Math.sin(l*5+Math.sin(o*2)*1.8)*.8+Math.sin(o*7-l*6)*.4,u=Math.max(0,Math.min(255,128+c*44)),h=(s*256+a)*4;r.data[h]=u,r.data[h+1]=u,r.data[h+2]=u,r.data[h+3]=255}return i.putImageData(r,0,0),An(t,!1)}function ib(n){const e=n.canvas2d(512,512),t=bn(e);return[["PELL & DAUGHTERS","#12393d","#ffd08a"],["QUAY LAUNDRY","#6e2f22","#ffe9c8"],["TALLOW TEA","#d8c69c","#7a2f20"],["NIGHT FERRY","#0f2630","#8ff0dc"]].forEach(([r,s,a],o)=>{t.fillStyle=s,t.fillRect(0,o*128,512,128),t.strokeStyle=a,t.lineWidth=5,t.strokeRect(10,o*128+10,492,108),t.fillStyle=a,t.font="800 50px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillText(r,256,o*128+66,460)}),Rs(t,512,61,.07,.1),An(e,!0)}function Py(n){const e=n.canvas2d(128,128),t=bn(e),i=t.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.25,"rgba(255, 255, 255, 0.4)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,128,128),An(e,!0)}class kt{constructor(){this.pieces=[]}add(e,t,i,r,s,a=0,o=0,l=0){const c=e.index?e.toNonIndexed():e.clone();c.applyMatrix4(new pt().compose(new B(t,i,r),new As().setFromEuler(new Ui(a,o,l)),new B(1,1,1)));const u=new Oe(s),h=c.attributes.position.count,p=new Float32Array(h*3);for(let f=0;f<h;f+=1)p[f*3]=u.r,p[f*3+1]=u.g,p[f*3+2]=u.b;c.setAttribute("color",new Ut(p,3)),this.pieces.push(c)}build(e,t=!0){const i=new it(this.pieces.length>0?K3(this.pieces):new St,e);return i.castShadow=t,i.receiveShadow=!0,this.pieces=[],i}}function rb(n,e,t,i,r,s,a){const o=[],l=[],c=[],u=(m,S,_,d,g,x,y)=>{const T=y/i,M=e/r,v=[[m,0,S,0,0],[_,0,d,T,0],[_,e,d,T,M],[m,0,S,0,0],[_,e,d,T,M],[m,e,S,0,M]];for(const[w,P,b,L,I]of v)o.push(w,P,b),l.push(g,0,x),c.push(L+s,I+a)},h=n/2,p=t/2;u(-h,p,h,p,0,1,n),u(h,-p,-h,-p,0,-1,n),u(h,p,h,-p,1,0,t),u(-h,-p,-h,p,-1,0,t);const f=new St;return f.setAttribute("position",new Je(o,3)),f.setAttribute("normal",new Je(l,3)),f.setAttribute("uv",new Je(c,2)),f}const ev=[16777215,14203040,12560284,15125940,11056304],sb=new Oe(16758123);function ab(n,e,t){const i=Ua(5150),r=[0,0,0,0],s=[0,0,0,0],a=[[],[],[],[]],o=[tf(n,0,301),tf(n,1,302),tf(n,2,303)],l=j3(n),c=Cs(n),u=[0,1,2,3].map(()=>o.map(()=>new kt)),h=new kt,p=new kt;for(const b of t.roofs){const{w:L,d:I,x:A,z:R}=b,D=b.solid.base,H=b.top-D,N=Math.floor(i()*8)/8,F=new Oe(ev[Math.floor(b.tint*ev.length)]);u[b.district][b.style].add(rb(L,H,I,24,28,N,-(H/28)),A,D,R,F);const O=new or(L,I).rotateX(-Math.PI/2),k=O.attributes.uv;for(let ee=0;ee<k.count;ee+=1)k.setXY(ee,k.getX(ee)*L/9,k.getY(ee)*I/9);h.add(O,A,b.top+.01,R,new Oe(16777215).lerp(F,.35));const X=b.use==="beacon"?14267530:b.style===1?12089936:12171176;if(p.add(new Ge(L+.9,.7,.8),A,b.top-.05,R+I/2,X),p.add(new Ge(L+.9,.7,.8),A,b.top-.05,R-I/2,X),p.add(new Ge(.8,.7,I-.7),A+L/2,b.top-.05,R,X),p.add(new Ge(.8,.7,I-.7),A-L/2,b.top-.05,R,X),b.style!==1)for(const[ee,ne]of[[-1,-1],[1,-1],[-1,1],[1,1]])p.add(new Ge(1.3,H-.6,1.3),A+ee*L/2,D+H/2-.4,R+ne*I/2,new Oe(X).multiplyScalar(.62))}u.forEach((b,L)=>b.forEach((I,A)=>{const R=o[A],D=new ot({map:R.map,bumpMap:R.bump,bumpScale:2.2,roughnessMap:R.rough,roughness:1,metalness:A===1?.35:.06,emissiveMap:R.glow,emissive:16777215,emissiveIntensity:.02,vertexColors:!0});a[L].push({material:D,full:1.35,dim:.015}),e.add(I.build(D))})),e.add(h.build(new ot({map:l.map,bumpMap:l.bump,bumpScale:1.6,roughness:.9,metalness:.05,vertexColors:!0}),!1));const f=new ot({map:c.map,bumpMap:c.bump,bumpScale:.5,roughness:.62,metalness:.3,vertexColors:!0}),m=new kt,S=[0,1,2,3].map(()=>new kt),_=[0,1,2,3].map(()=>new kt);for(const b of t.props){const{x:L,y:I,z:A}=b;if(b.kind==="shed")m.add(new Ge(4,2.8,3),L,I+1.4,A,b.tint<.5?10250832:9081740),m.add(new Ge(4.6,.25,3.6),L,I+2.9,A,3951437),m.add(new Ge(1.1,2.1,.12),L+.6,I+1.05,A+1.52,3040356),S[b.district].add(new Ge(.5,.22,.16),L+.6,I+2.4,A+1.56,16777215);else if(b.kind==="tank"){for(const[R,D]of[[-1,-1],[1,-1],[-1,1],[1,1]])m.add(new Xe(.1,.12,2.4,6),L+R,I+1.2,A+D,3424319);m.add(new Xe(1.6,1.7,3.2,18),L,I+3.9,A,b.tint<.5?10842444:6259840),m.add(new Yr(1.85,1.1,18),L,I+6,A,4938328);for(const R of[2.8,3.9,5])m.add(new dn(1.68,.06,5,20),L,I+R,A,3095098,Math.PI/2)}else if(b.kind==="cooler")m.add(new Ge(2.8,1.4,2),L,I+.85,A,10465450),m.add(new Xe(.62,.62,.2,14),L-.65,I+1.62,A,2568239),m.add(new Xe(.62,.62,.2,14),L+.65,I+1.62,A,2568239),m.add(new Xe(.16,.16,3,8),L+2.4,I+.3,A,11561536,0,0,Math.PI/2);else if(b.kind==="stack")m.add(new Ge(1.3,3.4,1.3),L,I+1.7,A,9592906),m.add(new Ge(1.6,.3,1.6),L,I+3.5,A,12365460),m.add(new Xe(.28,.36,.7,10),L-.3,I+3.95,A,11561536),m.add(new Xe(.28,.36,.6,10),L+.32,I+3.9,A,11561536);else if(b.kind==="skylight")m.add(new Ge(4,.6,2.8),L,I+.3,A,12167562),S[b.district].add(new Xe(.2,1.7,.7,4,1),L,I+.85,A,16777215,0,Math.PI/4);else if(b.kind==="mast"){const R=11+b.tint*5;for(let D=0;D<3;D+=1){const H=D/3*Math.PI*2;m.add(new Xe(.05,.08,R,5),L+Math.cos(H)*.5,I+R/2,A+Math.sin(H)*.5,12866863)}for(let D=1;D<R;D+=1.4)m.add(new dn(.5,.035,4,3),L,I+D,A,D%2.8<1.4?15327176:12866863,Math.PI/2);S[b.district].add(new Jt(.28,10,8),L,I+R+.2,A,16777215)}else{const R=new or(13,3.3),D=R.attributes.uv,H=Math.floor(b.tint*4);for(let N=0;N<D.count;N+=1)D.setY(N,(D.getY(N)+H)/4);_[b.district].add(R,L,I+4.2,A+.12,16777215),_[b.district].add(R,L,I+4.2,A-.12,16777215,0,Math.PI),m.add(new Ge(13.4,3.7,.18),L,I+4.2,A,3621962);for(const N of[-5,0,5])m.add(new Xe(.09,.09,3,6),L+N,I+1.4,A,3095098),m.add(new Xe(.06,.06,4.2,6),L+N,I+1.8,A-1.4,3095098,-.75)}}for(const b of t.drafts){m.add(new Xe(2.1,2.4,.8,24,1,!0),b.x,b.y+.4,b.z,b.gas?13072964:8361873),m.add(new dn(2.1,.16,8,28),b.x,b.y+.8,b.z,b.gas?14721128:12044480,Math.PI/2);for(let L=0;L<6;L+=1)m.add(new Ge(4,.08,.12),b.x,b.y+.72,b.z,2765876,0,L/6*Math.PI)}for(let b=0;b<t.roofs.length;b+=1){const L=t.roofs[b],I=t.roofs[b+1];if(!I||L.row!==I.row||I.col!==L.col+1||i()<.55||L.use==="beacon"||I.use==="beacon")continue;const A=new B(L.x+L.w/2,L.top-.4,L.z),R=new B(I.x-I.w/2,I.top-.4,I.z),D=new B().addVectors(A,R).multiplyScalar(.5);D.y-=4,p.add(new _m(new gm(A,D,R),14,.05,4),0,0,0,1844777)}e.add(m.build(f)),e.add(p.build(new ot({map:l.map,bumpMap:l.bump,bumpScale:.7,roughness:.85,vertexColors:!0})));const d=ib(n);for(let b=0;b<4;b+=1){const L=new ot({map:c.map,color:14206112,emissive:sb,emissiveMap:c.map,emissiveIntensity:.03,roughness:.35,metalness:.1,vertexColors:!0});a[b].push({material:L,full:2.6,dim:.03}),e.add(S[b].build(L,!1));const I=new ot({map:d,emissiveMap:d,emissive:16777215,emissiveIntensity:.02,roughness:.6,vertexColors:!0});a[b].push({material:I,full:.95,dim:.02}),e.add(_[b].build(I,!1))}const g=tb(n),x=[0,1,2,3].map(()=>new kt);for(let b=-Wi;b<=Wi;b+=1)for(let L=-Wi;L<=Wi;L+=1)x[Em(L*Yn,b*Yn)].add(new or(Yn,Yn).rotateX(-Math.PI/2),L*Yn,0,b*Yn,16777215);x.forEach((b,L)=>{const I=new ot({map:g.map,emissiveMap:g.glow,emissive:16777215,emissiveIntensity:0,roughness:.55,metalness:.1,vertexColors:!0});a[L].push({material:I,full:1.7,dim:0}),e.add(b.build(I,!1))});const y=Yn*(Wi+.5),T=nb(n);T.repeat.set(70,70);const M=new it(new or(1700,1700).rotateX(-Math.PI/2),new ot({color:930360,bumpMap:T,bumpScale:5,roughness:.24,metalness:.45}));M.position.y=-3,e.add(M);const v=new it(new Ge(y*2+12,6,y*2+12),new ot({map:l.map,bumpMap:l.bump,color:8358534,roughness:.9}));v.position.y=-3.1,e.add(v);const w=new kt;for(let b=0;b<90;b+=1){const L=b/90*Math.PI*2+i()*.05,I=400+i()*90,A=24+i()*80*(.6+.4*Math.sin(L*3));w.add(new Ge(18+i()*26,A,18+i()*20),Math.cos(L)*I,A/2-3,Math.sin(L)*I,5139052,0,-L)}for(let b=0;b<5;b+=1){const L=-130+b*62,I=-y-26;for(const A of[-6,6])for(const R of[-6,6])w.add(new Ge(1.3,58,1.3),L+A,26,I+R,12607546);w.add(new Ge(5,5,62),L,57,I-8,12607546),w.add(new Ge(7,5,8),L,52,I+2,3491658),w.add(new Ge(.4,26,.4),L,42,I-30,2107691)}e.add(w.build(new ot({map:l.map,bumpMap:l.bump,roughness:.9,vertexColors:!0}),!1));let P=0;return{power:r,setPower(b,L){s[b]=L?1:0,L&&(P=1.2)},reset(){s.fill(0),r.fill(0),P=0},update(b,L,I,A){P=Math.max(0,P-b);for(let R=0;R<4;R+=1){r[R]+=(s[R]-r[R])*Math.min(1,b*1.6);const D=!n.reducedMotion&&P>0&&r[R]>.02&&r[R]<.9?Math.sin(L*47)+Math.sin(L*31)>-.5?1:.35:1;for(const H of a[R])H.material.emissiveIntensity=H.dim+(H.full-H.dim)*r[R]*D}T.offset.set(L*.012,L*.007);for(const R of t.drafts){if(!R.gas&&r[R.district]<.5||Math.hypot(R.x-I.x,R.z-I.z)>110||Math.random()>b*13)continue;const D=Math.random()*Math.PI*2,H=Math.random()*1.9;A.emit({x:R.x+Math.cos(D)*H,y:R.y+1,z:R.z+Math.sin(D)*H,vx:Math.cos(D)*.5,vy:9+Math.random()*5,vz:Math.sin(D)*.5,life:2.2,size:.8,r:.16,g:.2,b:.18,drag:.15})}}}}const Oc=4.6,no=6.4,ob=142,tv=[330,250,175];class lb{constructor(e,t,i,r){this.plan=i,this.ground=r,this.at=new B,this.state="far",this.watch=0,this.group=new Ot,this.fans=[],this.drums=[],this.cables=[],this.shafts=[],this.light=new ym(16769720,0,150,.12,.5,1),this.pool=new B,this.strikeAt=new B,this.strikeIn=0,this.cool=0,this.near=0,this.from=new B,this.to=new B,this.down=new B(0,-1,0);const s=Cs(e),a=new ot({map:s.map,bumpMap:s.bump,bumpScale:.7,roughness:.5,metalness:.45,vertexColors:!0,emissive:2376266,emissiveIntensity:.35});this.lamps=new ot({map:s.map,color:8003608,emissive:16730668,emissiveIntensity:4,fog:!1});const o=new kt,l=62,c=M=>10.2*Math.pow(Math.max(0,1-Math.pow(Math.abs(M*2-.9)/1.12,2.3)),.62),u=[9325108,3955302,12089674,3098192,14272416,4481130,10705466,3559514,12159578,3098192];u.forEach((M,v)=>{const w=[];for(let P=0;P<=3;P+=1){const b=(v+P/3)/u.length;w.push(new Ae(c(b)+(P===0||P===3?.1:0),(b-.5)*l))}o.add(new sl(w,26),0,0,0,M,Math.PI/2),v>0&&o.add(new dn(c(v/u.length)+.12,.2,5,30),0,0,(v/u.length-.5)*l,14195292)}),o.add(new Yr(1.9,6.5,14),0,-.8,l/2+.2,12946005,Math.PI/2+.18);for(let M=0;M<4;M+=1){const v=M/4*Math.PI*2+Math.PI/4;o.add(new Ge(.35,9.5,8),Math.sin(v)*7,Math.cos(v)*7,-l/2+4.5,M%2===0?14272416:9325108,0,0,-v)}o.add(new Ge(4.6,3,19),0,-11.6,3,6048314),o.add(new Ge(5.2,.4,20),0,-10,3,14195292),o.add(new Xe(2.3,2.3,4.6,16,1,!1,0,Math.PI),0,-13,12.5,6048314,0,0,Math.PI/2);for(const[M,v]of[[-1.8,-4],[1.8,-4],[-1.8,10],[1.8,10]])o.add(new Xe(.1,.1,4,6),M,-8.6,v,2831682);for(let M=0;M<9;M+=1)o.add(new dn(.8+M%3*.25,.22,6,14),M*7%5-2,-13.8-M%2*.6,-4+M*1.5,14715466,M,M*2);const h=o.build(a);this.group.add(h);const p=new kt;for(const M of[-1,1]){p.add(new Jt(1.1,16,12),M*4.4,2.2,l/2-5.5,16777215);for(let v=0;v<6;v+=1)p.add(new Ge(.12,.8,1.2),M*2.36,-11.4,-4+v*2.8,16777215);p.add(new Jt(.5,10,8),M*9.6,0,-4,16777215)}p.add(new Jt(.8,12,10),0,9,-l/2+8,16777215),this.lamps.vertexColors=!0,this.group.add(p.build(this.lamps,!1));const f=new kt;for(let M=0;M<3;M+=1)f.add(new Ge(6,.5,.12),0,0,0,14721128,.3,0,M/3*Math.PI);f.add(new Jt(.6,10,8),0,0,0,2831682);const m=f.build(a).geometry;for(const[M,v]of[[-9.5,-13],[9.5,-13],[-10.5,9],[10.5,9]]){const w=new it(m,a);w.position.set(M,-4,v),this.group.add(w),this.fans.push(w)}this.group.traverse(M=>{M.frustumCulled=!1}),this.group.name="airship",t.add(this.group);const S=new Xe(.06,1,1,56,6,!0).translate(0,-.5,0),_=S.attributes.position,d=new Float32Array(_.count*3);for(let M=0;M<_.count;M+=1){const v=.25+Math.pow(1+_.getY(M),1.5);d.fill(v,M*3,M*3+3)}S.setAttribute("color",new Ut(d,3)),this.coneLook=new ti({color:16767392,transparent:!0,opacity:.1,blending:ei,depthWrite:!1,side:ln,vertexColors:!0,fog:!1}),this.cone=new it(S,this.coneLook),this.cone.frustumCulled=!1,this.cone.renderOrder=4,this.ringLook=new ti({color:16734774,transparent:!0,opacity:.9,blending:ei,depthWrite:!1,side:ln,fog:!1}),this.ring=new it(new vm(.93,1,44).rotateX(-Math.PI/2),this.ringLook),this.ring.name="strike-ring",this.ring.renderOrder=4,t.add(this.cone,this.light,this.light.target,this.ring),this.winches=i.winches.map(M=>({at:{x:M.x,y:M.y,z:M.z},cut:!1,charge:0}));const g=new kt;g.add(new Ge(2,.3,2),0,.15,0,3098192);for(const M of[-1,1])g.add(new Ge(.2,1.3,1.2),M*.85,.8,0,12867375);const x=new kt;x.add(new Xe(.42,.42,1.5,18),0,0,0,14195292,0,0,Math.PI/2);for(const M of[-1,1])x.add(new dn(.56,.08,6,22),M*.7,0,0,15327172,0,Math.PI/2);x.add(new Ge(.1,1.5,.14),1.1,0,0,15327172);const y=g.build(a).geometry,T=x.build(a).geometry;this.cableLook=new ot({map:s.map,color:10119752,emissive:16734768,emissiveIntensity:1.4,roughness:.5,metalness:.4}),this.shaftLook=new ti({color:16738888,transparent:!0,opacity:.3,blending:ei,depthWrite:!1,side:ln,fog:!1});for(const M of this.winches){const v=new it(y,a);v.position.set(M.at.x,M.at.y,M.at.z),v.castShadow=!0,v.receiveShadow=!0;const w=new it(T,a);w.position.set(M.at.x,M.at.y+1.05,M.at.z),w.castShadow=!0;const P=new it(new Xe(.16,.16,1,7).translate(0,.5,0),this.cableLook);P.frustumCulled=!1;const b=new it(new Xe(.55,.55,1,10,1,!0).translate(0,.5,0),this.shaftLook);b.frustumCulled=!1,b.renderOrder=3,t.add(v,w,P,b),this.drums.push(w),this.cables.push(P),this.shafts.push(b)}this.reset()}reset(){this.state="far",this.watch=0,this.strikeIn=0,this.cool=3,this.near=tv[0];for(const e of this.winches)e.cut=!1,e.charge=0;this.pool.set(0,64,40),this.group.rotation.set(0,0,0),this.hang(0,0)}get left(){return this.winches.filter(e=>!e.cut).length}cut(e,t){const i=this.winches[e];if(!i.cut){i.cut=!0,i.charge=1,this.anchor(e,this.to),this.from.set(i.at.x,i.at.y+1.4,i.at.z);for(let r=0;r<3;r+=1)t.strike(this.from,this.to,16756848,.3,.55);this.left===0&&(this.state="broken",this.watch=0,this.strikeIn=0)}}hang(e,t){const{beacon:i}=this.plan;if(this.state==="far"){const r=-2+Math.sin(e*.05)*.25;this.at.set(i.x+Math.cos(r)*this.near,128+Math.sin(e*.3)*2,i.z+Math.sin(r)*this.near),this.group.rotation.set(0,Math.sin(e*.05)*.4+.9,0)}else this.at.y+=Math.sin(e*.7)*t*.5;this.group.position.copy(this.at)}anchor(e,t){const i=this.winches[e].at,r=Math.hypot(i.x-this.at.x,i.z-this.at.z)||1;return t.set(this.at.x+(i.x-this.at.x)/r*5,this.at.y-9,this.at.z+(i.z-this.at.z)/r*5)}update(e,t,i,r,s,a,o,l,c,u){const{beacon:h}=this.plan,p=this.state==="coming";if(this.state==="far")this.near+=(tv[Math.min(2,i)]-this.near)*Math.min(1,e*.25),i>=3&&(this.state="coming");else if(p){const m=Math.hypot(h.x-this.at.x,h.z-this.at.z),S=Math.min(m,Math.max(4,m*.5)*e);m>.01&&(this.at.x+=(h.x-this.at.x)/m*S,this.at.z+=(h.z-this.at.z)/m*S),this.at.y+=(ob-this.at.y)*Math.min(1,e*.6),m<2&&(this.state="moored",u.moored())}else this.state==="broken"&&(this.at.x+=e*9,this.at.y+=e*5,this.at.z-=e*13,this.group.rotation.z+=(.42-this.group.rotation.z)*e*.4,this.group.rotation.x+=(.14-this.group.rotation.x)*e*.4,this.at.y<330&&Math.random()<e*24&&l.emit({x:this.at.x+(Math.random()-.5)*20,y:this.at.y-13,z:this.at.z+(Math.random()-.5)*20,vx:0,vy:-4,vz:0,life:2.2,size:.7,r:2.2,g:1.1,b:.4,lift:-7}));if(this.hang(t,e),this.state==="moored"){const m=3-this.left;this.group.rotation.z+=(Math.sin(t*.6)*.03+m*.07-this.group.rotation.z)*Math.min(1,e),this.group.rotation.y+=(.6+m*.35-this.group.rotation.y)*Math.min(1,e*.3)}this.group.visible=this.at.y<420;for(const m of this.fans)m.rotation.z+=e*(p?16:6);this.lamps.emissiveIntensity=this.state==="broken"?.6+Math.random():3.4+Math.sin(t*2.4)*1.2;const f=this.state==="moored";this.cableLook.emissiveIntensity=1.2+Math.sin(t*6)*.7,this.shaftLook.opacity=.14+Math.sin(t*6)*.05,this.winches.forEach((m,S)=>{const _=f&&!m.cut;if(this.cables[S].visible=_,this.shafts[S].visible=_,this.drums[S].rotation.x+=e*(m.cut?Math.max(0,14-m.charge*14):m.charge*16),!_)return;this.anchor(S,this.to),this.from.set(m.at.x,m.at.y+1.3,m.at.z),this.to.sub(this.from);const d=this.to.length();for(const g of[this.cables[S],this.shafts[S]])g.position.copy(this.from),g.scale.set(1,d,1),g.quaternion.setFromUnitVectors(Rt.DEFAULT_UP,this.to.clone().normalize());Math.random()<e*9&&l.emit({x:m.at.x,y:m.at.y+1.6,z:m.at.z,vx:(Math.random()-.5)*4,vy:2+Math.random()*3,vz:(Math.random()-.5)*4,life:.6,size:.16,r:2.4,g:1,b:.4,lift:-9})}),this.hunt(e,t,r,s,a,o&&f,c,u)}hunt(e,t,i,r,s,a,o,l){if(this.cone.visible=a,this.light.intensity=a?760:0,this.ring.visible=a&&this.strikeIn>0,this.watch=a?this.watch:0,!a){this.strikeIn=0;return}this.from.set(this.at.x,this.at.y-13,this.at.z),this.cool=Math.max(0,this.cool-e);const u=Math.hypot(i.x-this.at.x,i.z-this.at.z)<135&&this.strikeIn<=0;this.to.set(this.at.x+Math.cos(t*.27)*80,58,this.at.z+Math.sin(t*.54)*74),u&&this.to.set(i.x+Math.sin(t*1.1)*4,i.y,i.z+Math.cos(t*.9)*4),this.to.sub(this.pool);const h=this.to.length()||1;this.pool.addScaledVector(this.to,Math.min(1,(u?(h>13?19:8.4)*s:20)*e/h)),this.pool.y+=((u?i.y:58)-this.pool.y)*Math.min(1,e*3);const p=Math.hypot(i.x-this.pool.x,i.z-this.pool.z),f=p<no&&Math.abs(i.y-this.pool.y)<9&&this.ground.sight(this.from,{x:i.x,y:i.y+1,z:i.z})>.97;if(this.watch=Math.max(0,Math.min(1,this.watch+(f&&this.cool<=0?e/(1.5/s):-e*.8))),this.watch>=1&&this.strikeIn<=0&&(this.watch=0,this.strikeIn=1.15/s,this.strikeAt.set(i.x+r.x*.35,i.y,i.z+r.z*.35),l.marked(this.strikeAt)),this.strikeIn>0){this.strikeIn-=e;const _=Math.max(0,this.strikeIn/(1.15/s));if(this.ring.position.set(this.strikeAt.x,this.strikeAt.y+.15,this.strikeAt.z),this.ring.scale.setScalar(Oc*(1+_*1.6)),this.ringLook.opacity=.5+(1-_)*.5,this.strikeIn<=0){this.cool=2.6/s;for(let d=0;d<3;d+=1)o.strike(this.from,this.strikeAt,11072762,.3,.45);l.struck({x:this.strikeAt.x,y:this.strikeAt.y,z:this.strikeAt.z})}}this.to.subVectors(this.pool,this.from);const m=this.to.length();this.cone.position.copy(this.from),this.cone.scale.set(no,m,no),this.cone.quaternion.setFromUnitVectors(this.down,this.to.normalize());const S=this.strikeIn>0?1:this.watch;this.coneLook.color.setRGB(1,.85-S*.45,.62-S*.42),this.coneLook.opacity=(.09+S*.1)*Math.min(1,.3+Math.max(0,p-no)/14),this.light.color.copy(this.coneLook.color),this.light.position.copy(this.from),this.light.angle=Math.atan2(no,m),this.light.target.position.copy(this.pool),this.light.target.updateMatrixWorld()}}const cb=110,at=n=>cb*Math.pow(2,n/12),nv=[[0,7,10,15],[5,9,12,19],[-2,5,10,14],[3,7,10,17]],ac=[0,5,-2,3],ub=[0,2,1,3,2,1,3,2],iv=60/104/2;function hb(n){const{ctx:e,out:t}=n.audio,i=e.createGain();i.connect(t);const s=e.createBuffer(2,Math.floor(e.sampleRate*2.2),e.sampleRate);for(let A=0;A<2;A+=1){const R=s.getChannelData(A);for(let D=0;D<R.length;D+=1)R[D]=(Math.random()*2-1)*Math.pow(1-D/R.length,2.8)}const a=e.createConvolver();a.buffer=s;const o=e.createGain();o.gain.value=.26,a.connect(o).connect(t);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=l.getChannelData(0);for(let A=0;A<c.length;A+=1)c[A]=Math.random()*2-1;const u=(A,R,D)=>{const H=e.createBufferSource();H.buffer=l,H.loop=!0;const N=e.createBiquadFilter();N.type=A,N.frequency.value=R,N.Q.value=D;const F=e.createGain();return F.gain.value=0,H.connect(N).connect(F).connect(i),H.start(0,Math.random()),{filter:N,gain:F}},h=(A,R,D)=>{const H=e.createOscillator();H.type=A,H.frequency.value=R;const N=e.createBiquadFilter();N.type="lowpass",N.frequency.value=D;const F=e.createGain();return F.gain.value=0,H.connect(N).connect(F).connect(i),H.start(),{osc:H,filter:N,gain:F}},p=u("bandpass",380,.8),f=u("bandpass",900,.5),m=u("lowpass",95,.5),S=h("sawtooth",100,700),_=h("sawtooth",55,260),d=h("sawtooth",41,170),g=h("sawtooth",43.4,150),x=h("triangle",220,2600),y=nv[0].map(A=>[-6,7].map(R=>{const D=h("sawtooth",at(A),420);return D.osc.detune.value=R,D.gain.connect(a),D})),T=(A,R,D,H,N,F)=>{if(A.gain.setValueAtTime(1e-4,R),A.gain.exponentialRampToValueAtTime(H,R+N),A.gain.exponentialRampToValueAtTime(1e-4,R+D),A.connect(i),F>0){const O=e.createGain();O.gain.value=F,A.connect(O).connect(a)}},M=(A,R,D,H,N,F,O=.3,k=.008)=>{const X=e.createOscillator(),ee=e.createGain();X.type=A,X.frequency.setValueAtTime(R,H),D!==R&&X.frequency.exponentialRampToValueAtTime(Math.max(20,D),H+N),X.connect(ee),T(ee,H,N,F,k,O),X.start(H),X.stop(H+N+.05)},v=(A,R,D,H,N,F,O=.2,k=.01,X=.8)=>{const ee=e.createBufferSource();ee.buffer=l,ee.loop=!0;const ne=e.createBiquadFilter();ne.type=A,ne.Q.value=X,ne.frequency.setValueAtTime(R,H),D!==R&&ne.frequency.exponentialRampToValueAtTime(D,H+N);const K=e.createGain();ee.connect(ne).connect(K),T(K,H,N,F,k,O),ee.start(H,Math.random()),ee.stop(H+N+.05)},w=new Map([["jump",A=>{v("bandpass",500,1300,A,.16,.12),M("sine",190,320,A,.12,.07,.1)}],["open",A=>{v("lowpass",1800,300,A,.3,.5,.3,.004),v("bandpass",700,1500,A+.04,.35,.18)}],["close",A=>{v("bandpass",1500,500,A,.2,.2)}],["land",A=>{M("sine",110,55,A,.16,.24,.1),v("lowpass",700,200,A,.14,.24)}],["thud",A=>{M("sine",90,32,A,.4,.55,.2),v("lowpass",500,90,A,.4,.55)}],["bump",A=>{M("triangle",150,60,A,.22,.3,.2),v("lowpass",900,200,A,.2,.35)}],["throw",A=>{v("highpass",1800,4200,A,.2,.16,.2,.004),M("sawtooth",320,1250,A,.16,.05,.2),M("square",1500,1500,A+.15,.05,.06,.6)}],["catch",A=>{M("triangle",620,420,A,.1,.14,.3),v("lowpass",1200,300,A,.12,.26)}],["dash",A=>{v("bandpass",450,2600,A,.3,.36,.2,.02,1.2)}],["ready",A=>{M("sine",at(24),at(24),A,.18,.03,.5)}],["step",A=>{v("lowpass",900+Math.random()*500,300,A,.06,.1,.05,.003)}],["nohook",A=>{M("square",170,130,A,.09,.04,0)}],["dud",A=>{M("square",150,90,A,.16,.06,0)}],["flash",A=>{v("highpass",3e3,7e3,A,.35,.22,.5,.003),M("sine",1600,500,A,.3,.13,.6),M("sine",90,45,A,.25,.28,.1)}],["shock",A=>{for(let R=0;R<5;R+=1)M("sawtooth",1900-R*260,220,A+R*.035,.07,.13,.4,.002);v("highpass",2500,900,A,.4,.4,.5,.002),M("sine",120,38,A,.5,.5,.3)}],["pop",A=>{v("bandpass",2400,700,A,.22,.34,.5,.002),M("triangle",1300,300,A,.2,.12,.5)}],["hurt",A=>{M("square",140,52,A,.24,.2,.2),v("lowpass",700,140,A,.26,.45)}],["noticed",A=>{M("square",520,520,A,.09,.09,.4),M("square",780,780,A+.1,.16,.1,.5)}],["swing",A=>{v("bandpass",600,1900,A+.2,.24,.28,.1,.12,1.4)}],["stomp",A=>{M("sine",230,60,A,.26,.42,.2),M("triangle",900,1500,A+.03,.2,.09,.5)}],["daze",A=>{[12,15,19].forEach((R,D)=>M("sine",at(R+12),at(R+11),A+D*.07,.4,.06,.6))}],["coil",A=>{[12,19,24].forEach((R,D)=>M("triangle",at(R),at(R),A+D*.08,.6,.15,.7))}],["fit",A=>{M("square",190,120,A,.09,.16,.4),M("triangle",at(19),at(19),A+.09,.5,.13,.6)}],["cell",A=>{[27,34].forEach((R,D)=>M("sine",at(R),at(R),A+D*.07,.35,.12,.5))}],["power",A=>{M("sine",42,84,A,1.6,.6,.2,.2),v("lowpass",200,2600,A,1.5,.45,.5,.5),[0,7,12,16,19,24,28].forEach((R,D)=>M("triangle",at(R),at(R),A+.2+D*.09,2.2,.12,.9))}],["thunder",A=>{v("lowpass",260,60,A+.6,3.4,.5,.6,.3),v("lowpass",500,90,A+.9,1.3,.24,.5,.05)}],["low",A=>{M("square",880,880,A,.07,.05,.2),M("square",660,660,A+.13,.1,.05,.2)}],["skim",A=>{M("sawtooth",300,2400,A,.2,.05,.6,.02),[24,31].forEach((R,D)=>M("sine",at(R),at(R+1),A+D*.06,.3,.09,.7))}],["full",A=>{[12,19,24,31].forEach((R,D)=>M("sawtooth",at(R),at(R),A+D*.05,.35,.05,.7))}],["arc",A=>{for(let R=0;R<7;R+=1)M("sawtooth",2600-R*240,140,A+R*.03,.13,.13,.6,.002);v("highpass",1800,500,A,.7,.5,.7,.002),M("sine",150,28,A,.9,.6,.4)}],["lock",A=>{[0,.16,.32].forEach(R=>M("square",1040,1240,A+R,.1,.07,.5))}],["dive",A=>{M("sawtooth",1500,420,A,.85,.12,.5,.05),v("bandpass",2200,600,A,.85,.28,.3,.15,1.6)}],["call",A=>{[0,.2,.4].forEach(R=>M("sawtooth",1350,820,A+R,.17,.09,.9,.02))}],["crash",A=>{v("lowpass",1600,120,A,.7,.6,.5,.003),M("triangle",420,60,A,.5,.3,.5),M("square",240,90,A+.06,.2,.08,.5)}],["surge",A=>{M("sawtooth",220,880,A,.2,.09,.5),[19,26].forEach((R,D)=>M("triangle",at(R),at(R),A+.05+D*.05,.35,.14,.6))}],["slip",A=>{M("square",210,70,A,.28,.16,.4),v("bandpass",1500,400,A,.3,.4,.6,.003,2.5)}],["marked",A=>{[0,.22,.44,.62,.78,.9].forEach(R=>M("square",700,700,A+R,.07,.09,.3))}],["bolt",A=>{v("highpass",3200,300,A,.6,.7,.7,.001),M("sine",130,24,A,1.3,.75,.5),v("lowpass",700,70,A+.05,1.8,.5,.7)}],["cable",A=>{M("sawtooth",90,900,A,.5,.14,.8),v("highpass",900,5200,A,.6,.4,.6,.004),M("sine",70,30,A+.1,1,.55,.4),[7,12,19].forEach((R,D)=>M("triangle",at(R),at(R),A+.25+D*.09,1.2,.13,.9))}],["horn",A=>{[-14,-7,-2].forEach(R=>M("sawtooth",at(R),at(R-.3),A,2.6,.13,.9,.35)),M("sine",41,39,A,2.8,.5,.4,.3)}],["win",A=>{[0,7,12,16,19,24,28,31].forEach((R,D)=>M("triangle",at(R),at(R),A+D*.13,2.8,.14,1)),M("sine",55,55,A,3.4,.4,.3,.3)}],["lose",A=>{[10,7,3,0].forEach((R,D)=>M("triangle",at(R),at(R-.4),A+D*.3,1.7,.16,.9,.03)),M("sine",70,30,A,1.4,.4,.3)}]]);let P=0,b=0,L=0;const I=(A,R)=>{const D=Math.floor(b/16)%4,H=b%16,N=nv[D],F=A.danger>.5;H===0&&y.forEach((k,X)=>k.forEach(ee=>ee.osc.frequency.setTargetAtTime(at(N[X]),R,.25))),(H%8===0||H===6||A.lit>0&&H===11)&&M("triangle",at(ac[D]-12),at(ac[D]-12),R,.42,.17,.05,.01);const O=A.lit>1||F||A.siege?1:2;if(H%O===0){const k=at(N[ub[Math.floor(b/O)%8]]+12);M("triangle",k,k,R,.34,.032+A.lit*.008,.6,.005)}(A.lit>0||F)&&v("highpass",6500,6500,R,.035,H%4===2?.05:.02,.05,.002),(F||A.siege)&&H%4===0&&M("sine",120,45,R,.18,.32,.05,.004),A.lit>1&&H===8&&M("sine",at(N[3]+24),at(N[3]+24),R,1.2,.035,.9,.02),A.siege&&(H===4||H===12||H===15)&&v("bandpass",1700,900,R,.12,.13,.3,.002),A.siege&&H===0&&M("sawtooth",at(ac[D]-24),at(ac[D]-24),R,1.4,.09,.5,.03),b+=1};return{update(A,R){P+=A;const D=e.currentTime;for(p.filter.frequency.setTargetAtTime(360+Math.sin(P*.21)*150+Math.sin(P*.57)*80,D,.4),p.gain.gain.setTargetAtTime(.09+Math.sin(P*.29)*.03,D,.4),m.gain.gain.setTargetAtTime(.2,D,.5),f.filter.frequency.setTargetAtTime(500+R.rush*1700,D,.12),f.gain.gain.setTargetAtTime(R.rush*R.rush*.3,D,.12),S.gain.gain.setTargetAtTime(Math.max(0,R.hum)*.05*(.7+.3*Math.sin(P*37)),D,.05),_.gain.gain.setTargetAtTime(R.engine*.16,D,.2),d.gain.gain.setTargetAtTime(R.ship*.12,D,.3),g.gain.gain.setTargetAtTime(R.ship*.12,D,.3),y.forEach(H=>H.forEach(N=>{N.gain.gain.setTargetAtTime(.011+R.lit*.002,D,1),N.filter.frequency.setTargetAtTime(380+R.lit*330+R.danger*300,D,.6)})),L<D-.5&&(L=D+.05);L<D+.18;)I(R,L),L+=R.siege?iv*.9:iv},crank(A){const R=e.currentTime;x.gain.gain.setTargetAtTime(A>0?.045:0,R,.05),x.osc.frequency.setTargetAtTime(160+A*560,R,.06)},play(A){var R;(R=w.get(A))==null||R(e.currentTime+.004)}}}const fb=12,rv=6.2;class db{constructor(e,t,i){this.dummy=new Rt,this.hum=0,this.skimmed=null,this.all=i.moorings.map((u,h)=>({home:new B(u.x,u.y,u.z),at:new B(u.x,u.y,u.z),live:!0,closest:99,rest:0,phase:h*1.7,size:.92+h*37%10/28,crackle:0}));const r=Cs(e),s=this.all.length,a=[[.02,-1.5],[.2,-1.42],[.24,-1.2],[.62,-.8],[1.08,-.1],[1.2,.45],[1,1],[.55,1.36],[.02,1.5]].map(([u,h])=>new Ae(u,h)),o=new sl(new dy(a).getPoints(18),30),l=o.attributes.position;for(let u=0;u<l.count;u+=1){const h=Math.atan2(l.getZ(u),l.getX(u)),p=.93+.07*Math.abs(Math.cos(h*5));l.setXYZ(u,l.getX(u)*p,l.getY(u),l.getZ(u)*p)}o.computeVertexNormals(),this.bags=new Xh(o,new ot({color:15043151,map:r.map,bumpMap:r.bump,bumpScale:.4,metalness:.75,roughness:.3,emissive:3135172,emissiveIntensity:.16}),s),this.caps=new Xh(new dn(.32,.075,8,18).rotateX(Math.PI/2).translate(0,-1.3,0),new ot({color:10485744,map:r.map,emissive:5239004,emissiveIntensity:2.4}),s),this.halo=new Xh(new or(6.4,6.4),new ti({map:Py(e),color:3787194,transparent:!0,opacity:.32,blending:ei,depthWrite:!1,fog:!1}),s),this.bags.name="balloons",this.bags.castShadow=!0,this.linePoints=new Float32Array(s*6);const c=new St;c.setAttribute("position",new Ut(this.linePoints,3).setUsage(ma)),this.lines=new ly(c,new oy({color:12110272,transparent:!0,opacity:.55}));for(const u of[this.bags,this.caps,this.halo,this.lines])u.frustumCulled=!1,t.add(u);this.halo.renderOrder=4}reset(){for(const e of this.all)e.live=!0,e.closest=99,e.rest=0,e.at.copy(e.home)}flash(e,t,i){const r=[];for(const s of this.all){if(!s.live)continue;const a=s.at.x-e.x,o=s.at.y-e.y-1,l=s.at.z-e.z,c=Math.hypot(a,o,l)||1;c>i||(a*t.x+o*t.y+l*t.z)/c<.8||(s.live=!1,r.push({x:s.at.x,y:s.at.y,z:s.at.z}))}return r}hit(e,t){const i=this.all.find(r=>r.live&&Math.hypot(r.at.x-e.x,r.at.y-e.y,r.at.z-e.z)<t);return i?(i.live=!1,{x:i.at.x,y:i.at.y,z:i.at.z}):null}arc(e,t){const i=[];for(;;){const r=this.hit(e,t);if(!r)return i;i.push(r)}}nearest(e){let t=1/0;for(const i of this.all)i.live&&(t=Math.min(t,Math.hypot(i.at.x-e.x,i.at.y-e.y,i.at.z-e.z)));return t}update(e,t,i,r,s,a,o,l){let c=null;return this.skimmed=null,this.hum=0,this.all.forEach((u,h)=>{const p=h*6;if(!u.live){this.dummy.scale.setScalar(0),this.dummy.position.set(0,-50,0),this.dummy.updateMatrix(),this.linePoints.fill(0,p,p+6),this.bags.setMatrixAt(h,this.dummy.matrix),this.caps.setMatrixAt(h,this.dummy.matrix),this.halo.setMatrixAt(h,this.dummy.matrix);return}let f=u.home.x+Math.sin(t*.5+u.phase)*2.2,m=u.home.y+Math.sin(t*.8+u.phase*2)*1.1,S=u.home.z+Math.cos(t*.43+u.phase)*2.2;const _=i.x-u.at.x,d=i.y+1-u.at.y,g=i.z-u.at.z,x=Math.hypot(_,d,g)||1;if(o&&r>0&&x<20){const T=Math.min(fb,4+r*7);f+=_/x*T,m+=d/x*T,S+=g/x*T}const y=Math.min(1,e*(.7+r*.5));if(u.at.x+=(f-u.at.x)*y,u.at.y+=(m-u.at.y)*y,u.at.z+=(S-u.at.z)*y,this.hum=Math.max(this.hum,1-x/24),o&&x<1.2*u.size+.75&&(u.live=!1,c={x:u.at.x,y:u.at.y,z:u.at.z}),u.rest=Math.max(0,u.rest-e),!u.live||!o||!l||x>rv+1.5?u.closest=99:x<u.closest?u.closest=x:u.closest<rv&&x>u.closest+.35&&u.rest<=0&&(u.rest=7,u.closest=99,this.skimmed={x:u.at.x,y:u.at.y,z:u.at.z}),u.crackle-=e,u.crackle<=0&&x<80){u.crackle=.12+Math.random()*.5;const T=Math.random()*Math.PI*2;for(let M=0;M<5;M+=1)a.emit({x:u.at.x+Math.cos(T+M*.16)*1.25,y:u.at.y+.6-M*.3,z:u.at.z+Math.sin(T+M*.16)*1.25,vx:0,vy:0,vz:0,life:.16,size:.26,r:.7,g:2.4,b:2.1})}this.dummy.position.copy(u.at),this.dummy.scale.setScalar(u.size),this.dummy.rotation.set((u.at.z-u.home.z)*.05,u.phase+t*.15,(u.home.x-u.at.x)*.05),this.dummy.updateMatrix(),this.bags.setMatrixAt(h,this.dummy.matrix),this.caps.setMatrixAt(h,this.dummy.matrix),this.dummy.quaternion.copy(s.quaternion),this.dummy.scale.setScalar(u.size*(1+Math.sin(t*7+u.phase)*.06)),this.dummy.updateMatrix(),this.halo.setMatrixAt(h,this.dummy.matrix),this.linePoints[p]=u.at.x,this.linePoints[p+1]=u.at.y-1.4*u.size,this.linePoints[p+2]=u.at.z,this.linePoints[p+3]=u.home.x,this.linePoints[p+4]=u.home.y-30,this.linePoints[p+5]=u.home.z}),this.bags.instanceMatrix.needsUpdate=!0,this.caps.instanceMatrix.needsUpdate=!0,this.halo.instanceMatrix.needsUpdate=!0,this.lines.geometry.attributes.position.needsUpdate=!0,c}}const nf=18,Er=11;class pb{constructor(e){this.strength=e,this.pool=[],this.spots=new Float32Array(nf*Er*6*3),this.tints=new Float32Array(nf*Er*6*3),this.shape=new St,this.a=new B,this.b=new B,this.along=new B,this.side=new B,this.lift=new B,this.eye=new B;for(let t=0;t<nf;t+=1)this.pool.push({from:new B,to:new B,life:0,full:1,wide:.1,colour:new Oe,jag:1,next:0,offsets:new Float32Array((Er+1)*2)});this.shape.setAttribute("position",new Ut(this.spots,3).setUsage(ma)),this.shape.setAttribute("color",new Ut(this.tints,3).setUsage(ma)),this.mesh=new it(this.shape,new ti({vertexColors:!0,transparent:!0,blending:ei,depthWrite:!1,side:ln,fog:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.visible=!1}strike(e,t,i,r=.12,s=.32){const a=this.pool.reduce((o,l)=>l.life<o.life?l:o);a.from.set(e.x,e.y,e.z),a.to.set(t.x,t.y,t.z),a.life=s,a.full=s,a.wide=r,a.jag=Math.min(3.2,a.from.distanceTo(a.to)*.07+.12),a.next=0,a.colour.set(i)}clear(){for(const e of this.pool)e.life=0;this.mesh.visible=!1}update(e,t){let i=!1;this.spots.fill(0),this.pool.forEach((r,s)=>{if(r.life<=0)return;if(r.life-=e,r.next-=e,i=!0,r.next<=0){r.next=.07;for(let o=0;o<=Er;o+=1){const l=o===0||o===Er?0:1;r.offsets[o*2]=(Math.random()-.5)*2*r.jag*l,r.offsets[o*2+1]=(Math.random()-.5)*2*r.jag*l}}const a=Math.max(0,r.life/r.full)*this.strength;this.along.subVectors(r.to,r.from).normalize(),this.eye.subVectors(t,r.from).normalize(),this.side.crossVectors(this.along,this.eye).normalize(),this.lift.crossVectors(this.side,this.along);for(let o=0;o<Er;o+=1){this.joint(r,o,this.a),this.joint(r,o+1,this.b);const l=(s*Er+o)*18,{side:c,a:u,b:h}=this,p=r.wide;[[u,-p],[h,-p],[h,p],[u,-p],[h,p],[u,p]].forEach(([m,S],_)=>{this.spots[l+_*3]=m.x+c.x*S,this.spots[l+_*3+1]=m.y+c.y*S,this.spots[l+_*3+2]=m.z+c.z*S,this.tints[l+_*3]=r.colour.r*a,this.tints[l+_*3+1]=r.colour.g*a,this.tints[l+_*3+2]=r.colour.b*a})}}),this.mesh.visible=i,i&&(this.shape.attributes.position.needsUpdate=!0,this.shape.attributes.color.needsUpdate=!0)}joint(e,t,i){i.lerpVectors(e.from,e.to,t/Er).addScaledVector(this.side,e.offsets[t*2]).addScaledVector(this.lift,e.offsets[t*2+1])}}const mb={primary:"left click",secondary:"right click",jump:"Space",dash:"Shift",use:"E"},gb={primary:"right trigger",secondary:"left trigger",jump:"A",dash:"B",use:"X"},vb={primary:"Grapple",secondary:"Flash",jump:"Jump",dash:"Boost",use:"Crank"};class _b{constructor(e){this.kit=e,this.taught=new Set,this.device="keyboard",this.busy=0,this.weight=0,this.again=0,this.open=null}reset(){this.taught.clear(),this.busy=0,this.weight=0,this.open=null}key(e){return this.device==="touch"?vb[e]:this.device==="gamepad"?gb[e]:mb[e]}say(e,t,i=1){this.busy>0&&i<this.weight||(this.kit.hud.say(e,t),this.busy=t,this.weight=i)}teach(e,t=!1){return this.taught.has(e)||this.busy>.4&&this.weight>0||this.busy>.4&&!t&&this.open!==null?!1:(this.taught.add(e),this.open=t?e:null,this.show(e),!0)}done(e){this.taught.add(e),this.open===e&&(this.open=null,this.busy=0,this.kit.hud.say("",.1))}update(e,t){this.device=t,this.busy=Math.max(0,this.busy-e),this.again-=e,this.open&&this.busy<=0&&this.again<=0&&this.show(this.open)}show(e){this.again=9,this.say(this.words(e),7,0)}words(e){const t=i=>this.key(i);switch(e){case"jump":return`Run to the edge of the roof and press ${t("jump")} to leap off.`;case"wing":return`Now press ${t("jump")} again, in the air, to open your wing.`;case"hook":return`See the turning ring on a ledge? Press ${t("primary")} to throw a line to it.`;case"glide":return"Look down to dive and gain speed, then look up to climb.";case"magpie":return`A Magpie with a torch. Blind him with ${t("secondary")}, or drop on him from above.`;case"skim":return"Glide close past a spark balloon without touching it. A skim fills Static and your battery.";case"arc":return`Static is full. Press ${t("secondary")} for an arc that drops everyone near you.`;case"surge":return`Press ${t("dash")} as the needle crosses the bright band to surge. Miss, and they hear it.`;case"shrike":return`A Shrike. When its lamp flickers it is about to dive: ${t("dash")} dodges, ${t("secondary")} blinds.`;default:return`Hold ${t("use")} at each winch to free a cable. When the red ring closes, get out of it.`}}}const oc=Math.PI/2;function xb(n){const e=Tm(n),t=Cs(n),i=(X,ee=.82)=>new ot({color:X,map:e.map,bumpMap:e.bump,bumpScale:.6,roughness:ee}),r=i(15229756),s=i(2068363),a=i(12088658,.7),o=i(3813164,.6),l=new ot({color:15984328,map:t.map,roughness:.36,metalness:.15}),c=new ot({color:14260814,map:t.map,bumpMap:t.bump,bumpScale:.3,roughness:.34,metalness:.8}),u=new ot({color:16773836,map:t.map,emissive:16769700,emissiveIntensity:2,roughness:.2}),h=new ot({map:eb(n),bumpMap:e.bump,bumpScale:.4,roughness:.7,side:ln,emissive:15229756,emissiveIntensity:.03}),p=new Ot;p.name="juno";const f=new Ot;f.position.y=.9,p.add(f);const m=(X,ee,ne,K=0,ie=0,oe=0)=>{const me=new it(X,ee);return me.position.set(K,ie,oe),me.castShadow=!0,me.receiveShadow=!0,ne.add(me),me};m(new Yi(.19,.3,6,14),r,f,0,.26,0).scale.set(1.12,1,.82),m(new Xe(.215,.2,.13,16),o,f,0,.02,0).scale.z=.85;for(const X of[-1,1])m(new Ge(.05,.46,.05),c,f,X*.12,.3,.135).rotation.x=-.05,m(new Ge(.09,.12,.07),c,f,X*.22,0,.04);const S=new Ot;S.position.y=.66,f.add(S),m(new Jt(.135,18,14),a,S,0,.06,.01),m(new Jt(.175,20,10,0,Math.PI*2,0,oc*1.05),l,S,0,.09,-.01),m(new Xe(.2,.21,.025,20),l,S,0,.09,.02),m(new dn(.055,.018,8,14),c,S,-.055,.055,.135),m(new dn(.055,.018,8,14),c,S,.055,.055,.135),m(new Xe(.05,.06,.07,14),u,S,0,.19,.16).rotation.x=oc,m(new dn(.125,.05,8,16),s,f,0,.55,0).rotation.x=oc;const _=[-.05,.06].map((X,ee)=>{const ne=new Ot;return ne.position.set(X,.55,-.12),f.add(ne),m(new Ge(.1,.62-ee*.12,.018),s,ne,0,-.29+ee*.05,0),ne}),d=(X,ee,ne,K,ie,oe,me,fe)=>{const be=new Ot;be.position.set(X,ee,0),f.add(be),m(new Yi(ie,ne-ie,4,10),oe,be,0,-ne/2,0);const ke=new Ot;return ke.position.y=-ne,be.add(ke),m(new Yi(ie*.86,K-ie,4,10),oe,ke,0,-K/2,0),m(fe?new Ge(.13,.11,.27):new Jt(.062,10,8),me,ke,0,-K,fe?.055:0),fe&&m(new Xe(.09,.085,.16,12),me,ke,0,-K+.13,0),{root:be,joint:ke}},g=d(-.26,.46,.27,.27,.06,r,o,!1),x=d(.26,.46,.27,.27,.06,r,o,!1),y=d(-.11,0,.42,.42,.085,r,o,!0),T=d(.11,0,.42,.42,.085,r,o,!0);m(new Xe(.075,.075,.09,14),c,x.joint,.05,-.17,0).rotation.z=oc;const M=new Rt;M.position.set(0,-.3,.05),x.joint.add(M);const v=new Ot;v.position.set(0,.32,-.24),f.add(v),m(new Yi(.085,.72,5,12),h,v).rotation.z=.5,m(new Ge(.24,.3,.1),c,v,0,-.02,.05);const w=new Ot;w.position.y=2.15,p.add(w);const P=[0,.05,1.45],b=[],L=[],I=(X,ee,ne)=>{const K=ee*X*3.3,ie=P[2]-X*2.2,oe=-.75-X*.35+Math.sin(X*Math.PI*4)*.08;return[K,.05+X*.42+Math.sin(ne*Math.PI)*.2*(1-X*.6),ie+(oe-ie)*ne]};for(const X of[-1,1])for(let ee=0;ee<8;ee+=1)for(let ne=0;ne<4;ne+=1){const K=[[ee,ne],[ee+1,ne],[ee+1,ne+1],[ee,ne],[ee+1,ne+1],[ee,ne+1]];for(const[ie,oe]of K)b.push(...I(ie/8,X,oe/4)),L.push(ie/8*1,oe/4)}const A=new St;A.setAttribute("position",new Je(b,3)),A.setAttribute("uv",new Je(L,2)),A.computeVertexNormals(),m(A,h,w);const R=(X,ee,ne)=>{const K=m(new Xe(ne,ne,X.distanceTo(ee),7),c,w);K.position.copy(X).add(ee).multiplyScalar(.5),K.quaternion.setFromUnitVectors(new B(0,1,0),ee.clone().sub(X).normalize())},D=[-1,1].map(X=>{const ee=new B(...I(1,X,0));R(new B(...P),ee,.03),R(new B(0,0,.35),new B(X*.42,-.95,.42),.022);const ne=new Rt;return ne.position.copy(ee),w.add(ne),ne});R(new B(...P),new B(0,.05,-.85),.03),R(new B(-.42,-.95,.42),new B(.42,-.95,.42),.024);let H=0,N=0,F=0,O=0;const k=(X,ee,ne,K)=>{X.rotation.x+=(ee-X.rotation.x)*K,X.rotation.z+=(ne-X.rotation.z)*K};return{group:p,wrist:M,tips:D,lamp(X){u.emissiveIntensity=.15+X*1.3},update(X,ee){const{stance:ne,time:K,pace:ie}=ee,oe=Math.min(1,X*14),me=ne==="glide";H+=((me?1:0)-H)*Math.min(1,X*(me?11:16)),w.visible=H>.03;const fe=H+Math.sin(H*Math.PI)*.14;w.scale.set(.06+fe*.94,.4+fe*.6,.3+fe*.7),w.rotation.set(-ee.pitch*.9,0,0),w.position.y=1.2+H*.75+(me?Math.sin(K*9)*.012:0),v.visible=H<.4,N+=((me?1.18-ee.pitch*.8:ne==="zip"?.35:ne==="air"?.12:ie*.22)-N)*oe,O=ee.rolling>0?O+X*21:0,f.rotation.x=N+O,f.position.y=.9-(ee.rolling>0?.35:0)+(ne==="ground"?Math.abs(Math.sin(F))*.05*ie:0),p.rotation.z=ee.bank,S.rotation.x=me?-.85:-N*.6,F+=X*(4+ie*9);const be=Math.sin(F);if(ne==="crank"){const ke=K*9;k(g.root,-1.25+Math.sin(ke)*.45,.25,oe),k(x.root,-1.25+Math.sin(ke)*.45,-.25,oe),k(g.joint,-.5+Math.cos(ke)*.35,0,oe),k(x.joint,-.5+Math.cos(ke)*.35,0,oe),k(y.root,-.3,0,oe),k(T.root,.25,0,oe),k(y.joint,.3,0,oe),k(T.joint,.1,0,oe),f.rotation.x=.28+Math.sin(ke)*.1}else if(me){k(g.root,-2.3,.18,oe),k(x.root,-2.3,-.18,oe),k(g.joint,-.35,0,oe),k(x.joint,-.35,0,oe);const ke=Math.sin(K*3)*.05;k(y.root,.12+ke,.04,oe),k(T.root,.12-ke,-.04,oe),k(y.joint,.22,0,oe),k(T.joint,.3,0,oe)}else if(ne==="zip")k(x.root,-2.75,-.1,oe),k(x.joint,0,0,oe),k(g.root,.5,.5,oe),k(g.joint,-.8,0,oe),k(y.root,-.7,0,oe),k(y.joint,1.3,0,oe),k(T.root,.3,0,oe),k(T.joint,.5,0,oe);else if(ne==="air"||ee.rolling>0)k(g.root,-.5,.9,oe),k(x.root,-.5,-.9,oe),k(g.joint,-.7,0,oe),k(x.joint,-.7,0,oe),k(y.root,-.9,0,oe),k(y.joint,1.2,0,oe),k(T.root,-.1,0,oe),k(T.joint,.8,0,oe);else{const ke=Math.sin(K*1.8)*.03;k(g.root,be*.95*ie+ke,.13,oe),k(x.root,-be*.95*ie+ke,-.13,oe),k(g.joint,-.2-ie*.9,0,oe),k(x.joint,-.2-ie*.9,0,oe),k(y.root,-be*.95*ie,0,oe),k(T.root,be*.95*ie,0,oe),k(y.joint,Math.max(0,Math.cos(F))*1.35*ie,0,oe),k(T.joint,Math.max(0,-Math.cos(F))*1.35*ie,0,oe)}_.forEach((ke,Fe)=>{const qe=me||ne==="zip"?.25:ne==="air"?1.4:.35+ie*1.1;ke.rotation.x=qe+Math.sin(K*(me?15:6)+Fe*1.7)*.16,ke.rotation.z=Math.sin(K*5+Fe)*.12}),p.visible=ee.hurt<=0||n.reducedMotion||Math.floor(K*14)%2===0}}}function sv(n,e,t){const i=n.attributes.position,r=new Float32Array(i.count*3);for(let s=0;s<i.count;s+=1)r.fill(Math.pow(Math.max(0,1-i.getY(s)/e),t),s*3,s*3+3);n.setAttribute("color",new Ut(r,3))}const av=(n,e)=>Math.min(1,Math.max(0,(Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)-14)/40));function yb(n,e,t){const i=Cs(n),r=new ot({map:i.map,bumpMap:i.bump,bumpScale:.4,roughness:.45,metalness:.5,vertexColors:!0}),s=new ot({color:15766362,map:i.map,bumpMap:i.bump,bumpScale:.8,roughness:.28,metalness:.9}),a=(N,F,O,k)=>{const X=new ti({color:N,transparent:!0,opacity:k,blending:ei,depthWrite:!1,side:ln,vertexColors:!0,fog:!1}),ee=new Xe(F,F*.7,O,16,6,!0).translate(0,O/2,0);sv(ee,O,2);const ne=new it(ee,X);return ne.renderOrder=3,{mesh:ne,material:X}},o=[],l=t.generators.map((N,F)=>{const O=new Ot;O.name=`generator-${F}`,O.position.set(N.x,N.y,N.z);const k=new kt;k.add(new Ge(5.4,.5,3.4),0,.25,0,4019543),k.add(new Xe(1.15,1.15,2.6,28),-.5,1.6,0,3116936,0,0,Math.PI/2);for(const fe of[-1.6,-.9,-.2,.5])k.add(new dn(1.17,.07,6,30),fe,1.6,0,15327172,0,Math.PI/2);k.add(new Ge(1.1,1.7,1.8),2,1.3,0,12867375),k.add(new Ge(.9,.4,.6),-.5,2.8,0,12867375),k.add(new Xe(.14,.18,2.6,10),2.2,3.2,-.5,4872794),k.add(new Xe(.22,.14,.4,10),2.2,4.6,-.5,13208149);for(const fe of[-1.2,1.2])k.add(new Ge(2.2,.5,.3),-.5,.65,fe,2636091);O.add(k.build(r));const X=new kt;X.add(new dn(1.25,.15,10,34),0,0,0,15327172);for(let fe=0;fe<3;fe+=1)X.add(new Ge(2.4,.16,.12),0,0,0,13208149,0,0,fe/3*Math.PI);X.add(new Xe(.09,.09,.6,10),.95,0,.32,12867375,Math.PI/2);const ee=X.build(r),ne=new Ot;ne.position.set(-2.15,1.6,0),ne.rotation.y=-Math.PI/2,ne.add(ee),O.add(ne);const K=[.52,-.52].map(fe=>{const be=new it(new dn(.3,.13,8,20),s);return be.position.set(2,2.25,fe),be.rotation.x=Math.PI/2,be.castShadow=!0,O.add(be),be}),ie=new ot({color:4464664,map:i.map,emissive:16734768,emissiveIntensity:2,roughness:.3});for(const[fe,be,ke,Fe]of[[2,1.6,.93,.32],[2,1.6,-.93,.32],[-.5,3.12,0,.2]]){const qe=new it(new Jt(Fe,16,10),ie);qe.position.set(fe,be,ke),ke!==0&&(qe.scale.z=.3),O.add(qe)}const oe=new xu(16738874,30,34,1.5);oe.position.set(0,5,0),O.add(oe);const me=a(16742984,.7,60,.3);return me.mesh.position.y=3,O.add(me.mesh),e.add(O),o.push({at:{x:N.x,y:N.y,z:N.z},district:N.district,running:!1,fitted:0,charge:0}),{wheel:ee,fitted:K,dial:ie,light:oe,column:me,spin:0}}),c=t.coils.map(N=>({at:{x:N.x,y:N.y,z:N.z},taken:!1,district:N.district})),u=new kt;for(let N=0;N<4;N+=1)u.add(new dn(.4,.12,8,24),0,(N-1.5)*.17,0,16777215,Math.PI/2);const h=u.build(s).geometry,p=new kt;p.add(new Ge(1.3,.7,1.3),0,.35,0,8350282),p.add(new Ge(1.4,.12,1.4),0,.72,0,4934206);const f=p.build(r).geometry,m=c.map((N,F)=>{const O=new it(f,r);O.position.set(N.at.x,N.at.y,N.at.z),O.castShadow=!0,O.receiveShadow=!0;const k=new it(h,s);k.name=`coil-${F}`,k.castShadow=!0;const X=a(16756848,.45,34,.34);return X.mesh.position.set(N.at.x,N.at.y+.8,N.at.z),e.add(O,k,X.mesh),{mesh:k,column:X}}),S=t.cells.map(N=>({at:{x:N.x,y:N.y,z:N.z},taken:!1})),_=new ot({map:i.map,color:15984328,emissive:16761946,emissiveIntensity:.9,roughness:.4,metalness:.3,vertexColors:!0}),d=new kt;d.add(new Xe(.22,.22,.55,14),0,0,0,16765562),d.add(new Xe(.24,.24,.1,14),0,.3,0,4864556),d.add(new Xe(.24,.24,.1,14),0,-.3,0,4864556),d.add(new Xe(.08,.08,.12,10),0,.4,0,14721120);const g=d.build(_).geometry,x=new ry({map:Py(n),color:16758872,transparent:!0,opacity:.5,blending:ei,depthWrite:!1}),y=S.map(()=>{const N=new it(g,_);N.name="cell",N.castShadow=!0;const F=new hw(x);return F.scale.setScalar(2),N.add(F),e.add(N),N}),T=new Ot;T.name="beacon",T.position.set(t.beacon.x,t.beacon.y,t.beacon.z);const M=new kt;M.add(new Xe(3.6,4,.8,8),0,3.6,0,13208149);for(let N=0;N<8;N+=1){const F=N/8*Math.PI*2+Math.PI/8;M.add(new Xe(.13,.13,6.4,8),Math.cos(F)*3.3,7,Math.sin(F)*3.3,3495770)}for(const[N,F]of[[-2.4,-2.4],[2.4,-2.4],[-2.4,2.4],[2.4,2.4]])M.add(new Xe(.2,.26,3.6,8),N,1.7,F,3495770);M.add(new Yr(4.3,3.4,8),0,11.8,0,3116936),M.add(new Jt(.5,14,10),0,13.8,0,14721120),M.add(new Xe(.07,.07,5,6),0,16,0,12867375),T.add(M.build(r));const v=new ot({color:16773071,map:i.map,emissive:16762992,emissiveIntensity:.05,roughness:.12,metalness:.2}),w=Array.from({length:15},(N,F)=>{const O=F/14*2-1;return new Ae(1.5*Math.sqrt(1-O*O*.75)+F%2*.16,O*2.1)}),P=new it(new sl(w,28),v);P.position.y=7,P.castShadow=!0,T.add(P);const b=new Ot;b.position.y=7;const L=new ti({color:16765066,transparent:!0,opacity:0,blending:ei,depthWrite:!1,side:ln,vertexColors:!0,fog:!1}),I=new Xe(16,1.4,230,28,8,!0).translate(0,115,0);sv(I,231,1.3);for(const N of[-1,1]){const F=new it(I,L);F.rotation.z=N*(Math.PI/2+.04),F.renderOrder=6,b.add(F)}T.add(b);const A=a(16765066,2.2,90,0);A.mesh.position.y=13,T.add(A.mesh);const R=new xu(16761978,0,120,1.2);R.position.y=7,T.add(R),e.add(T);let D=0;const H={generators:o,coils:c,cells:S,beaconLit:!1,beaconCharge:0,reset(){for(const N of o)N.running=!1,N.fitted=0,N.charge=0;for(const N of c)N.taken=!1;for(const N of S)N.taken=!1;H.beaconLit=!1,H.beaconCharge=0,D=0},update(N,F,O,k,X){o.forEach((ne,K)=>{const ie=l[K];ie.spin+=((ne.running?9:ne.charge*7)-ie.spin)*Math.min(1,N*2.5),ie.wheel.rotation.z+=ie.spin*N,ie.fitted.forEach((fe,be)=>{fe.visible=ne.fitted>be});const oe=.55+.45*Math.sin(F*3+K);ne.running?(ie.dial.emissive.setRGB(.25,1,.82),ie.dial.emissiveIntensity=2.4,ie.light.color.setRGB(1,.76,.46),ie.light.intensity=190):(ie.dial.emissive.setRGB(1,.35+ne.charge*.4,.18),ie.dial.emissiveIntensity=.6+oe*1.8+ne.charge*2,ie.light.color.setRGB(1,.42+ne.charge*.3,.2),ie.light.intensity=26+oe*26+ne.charge*90),ie.column.mesh.visible=!ne.running,ie.column.material.opacity=(.2+oe*.12)*av(ne.at,O);const me=ne.running?5:ne.charge*22;Math.random()<N*me&&Math.hypot(ne.at.x-O.x,ne.at.z-O.z)<90&&X.emit({x:ne.at.x-.5+(Math.random()-.5)*2.4,y:ne.at.y+2.7,z:ne.at.z+(Math.random()-.5),vx:(Math.random()-.5)*4,vy:2+Math.random()*4,vz:(Math.random()-.5)*4,life:.7,size:.14,r:2.4,g:1.4,b:.5,lift:-9})}),c.forEach((ne,K)=>{const ie=m[K];ie.mesh.visible=!ne.taken,ie.column.mesh.visible=!ne.taken,ie.column.material.opacity=.34*av(ne.at,O),ie.mesh.position.set(ne.at.x,ne.at.y+1.5+Math.sin(F*2+K)*.12,ne.at.z),ie.mesh.rotation.set(.35,F*1.3+K,0)}),S.forEach((ne,K)=>{const ie=y[K];ie.visible=!ne.taken&&Math.hypot(ne.at.x-O.x,ne.at.z-O.z)<190,ie.position.set(ne.at.x,ne.at.y+.95+Math.sin(F*2.4+K)*.12,ne.at.z),ie.rotation.y=F+K}),D+=((H.beaconLit?1:0)-D)*Math.min(1,N*1.4);const ee=k&&!H.beaconLit?.5+.5*Math.sin(F*3):0;v.emissiveIntensity=.05+ee*1.6+H.beaconCharge*3+D*5,L.opacity=D*.3,b.visible=D>.01,b.rotation.y=F*(n.reducedMotion?.15:.45),A.mesh.visible=k&&!H.beaconLit,A.material.opacity=.16+ee*.16,R.intensity=ee*60+H.beaconCharge*240+D*900,P.rotation.y+=N*(.3+H.beaconCharge*5+D*1.5)}};return H}const ov=17,lv=.46,Mb=4.2,lc=new Oe(16768922),Sb=new Oe(16734774);class wb{constructor(e,t,i,r){this.ground=r,this.flock=[],this.spots=[],this.notice=0,this.chasing=0,this.siege=!1;const s=Tm(e),a=Cs(e),o=new ot({map:s.map,bumpMap:s.bump,bumpScale:.5,roughness:.78,vertexColors:!0}),l=new ot({map:s.map,color:2898502,roughness:.8}),c=new ot({map:a.map,bumpMap:a.bump,color:12159578,roughness:.4,metalness:.7}),u=new kt;u.add(new Xe(.2,.36,.95,14),0,1.02,0,2503487),u.add(new Xe(.22,.2,.3,14),0,1.6,0,2503487),u.add(new Ge(.26,.5,.06),0,1.42,.185,15854556,-.06),u.add(new Jt(.16,14,10),0,1.86,0,9264969),u.add(new Yr(.1,.36,10),0,1.83,.26,12946005,Math.PI/2+.25),u.add(new Xe(.2,.21,.1,16),0,1.99,-.01,4612202),u.add(new Ge(.28,.03,.2),0,1.96,.18,4612202),u.add(new Ge(.12,.52,.12),-.3,1.42,.02,2503487,.1,0,-.16);for(const y of[-1,1])u.add(new Ge(.17,.62,.05),y*.12,.72,-.31,1779248,.3,0,y*.08);u.add(new Jt(.24,12,8),-.12,1.4,-.3,11041358),u.add(new dn(.15,.04,6,14),-.12,1.66,-.32,14715466,1.2);const h=u.build(o).geometry,p=new Yi(.085,.46,4,8),f=new Yi(.07,.42,4,8),m=new Xe(.075,.045,.32,12).rotateX(Math.PI/2),S=new Gu(.068,14),_=2.1,d=new Yr(_,11,28,10,!0).rotateX(-Math.PI/2).translate(0,0,5.5),g=d.attributes.position,x=new Float32Array(g.count*3);for(let y=0;y<g.count;y+=1){const T=Math.pow(Math.max(0,1-g.getZ(y)/11),1.6);x.fill(T,y*3,y*3+3)}d.setAttribute("color",new Ut(x,3));for(const{roof:y,count:T,late:M}of i.guarded)for(let v=0;v<T;v+=1){const w=new Ot;w.name="magpie";const P=(O,k,X,ee=0,ne=0,K=0)=>{const ie=new it(O,k);return ie.position.set(ee,ne,K),ie.castShadow=!0,X.add(ie),ie};P(h,o,w);const b=[-1,1].map(O=>{const k=new Ot;return k.position.set(O*.12,.68,0),w.add(k),P(p,l,k,0,-.34,0),k}),L=new Ot;L.position.set(.3,1.62,0),w.add(L),P(f,l,L,0,-.06,.26).rotation.x=Math.PI/2,P(m,c,L,0,-.06,.62);const I=new ot({color:16777215,map:a.map,emissive:lc.clone(),emissiveIntensity:3});P(S,I,L,0,-.06,.785).castShadow=!1;const A=new ti({color:lc.clone(),transparent:!0,opacity:.12,blending:ei,depthWrite:!1,side:ln,vertexColors:!0,fog:!1}),R=P(d,A,L,0,-.06,.78);R.castShadow=!1,R.rotation.x=.02,R.renderOrder=3,t.add(w);const D=y.w/2-3.4,H=y.d/2-3.4,N=[[-D,-H],[D,-H],[D,H],[-D,H]],F=(v%2===0?N:N.slice().reverse()).map(([O,k])=>[y.x+O,y.z+k]);this.flock.push({group:w,legs:b,arm:L,beam:A,bulb:I,roof:y,route:F,leg:0,at:new B,facing:0,state:"patrol",timer:0,seen:0,stride:0,moving:0,sway:v*2.1,late:M,drop:0})}for(let y=0;y<2;y+=1){const T=new ym(lc.getHex(),0,26,lv,.5,1.4);t.add(T,T.target),this.spots.push(T)}this.reset()}reset(){const e=new Map;for(const t of this.flock){const i=e.get(t.roof)??0;e.set(t.roof,i+1);const r=i*2%4,[s,a]=t.route[r];t.leg=(r+1)%4,t.at.set(s,t.roof.top,a);const[o,l]=t.route[t.leg];t.facing=Math.atan2(o-s,l-a),t.state="patrol",t.timer=0,t.seen=0,t.moving=0,t.drop=0}this.siege=!1,this.notice=0,this.chasing=0}land(){this.siege=!0;for(const e of this.flock)e.late&&(e.drop=40)}alert(e,t){let i=0;for(const r of this.flock)r.late&&!this.siege||r.state!=="patrol"&&r.state!=="home"||Math.abs(r.at.y-e.y)>5||Math.hypot(r.at.x-e.x,r.at.z-e.z)>t||(r.state="notice",r.timer=.6,r.seen=1,i+=1);return i}fell(e,t,i){const r=[];for(const s of this.flock)s.late&&!this.siege||s.state==="dazed"||Math.hypot(s.at.x-e.x,s.at.y-e.y,s.at.z-e.z)>t||(s.state="dazed",s.timer=i,s.seen=0,r.push({x:s.at.x,y:s.at.y+1,z:s.at.z}));return r}dazzle(e,t,i,r){let s=0;for(const a of this.flock){const o=a.at.x-e.x,l=a.at.z-e.z,c=Math.hypot(o,l);c>r||Math.abs(a.at.y-e.y)>6||a.state==="dazed"||a.late&&!this.siege||c>3.2&&(o*t+l*i)/c<.45||(a.state="dazed",a.timer=5,a.seen=0,s+=1)}return s}stomp(e){for(const t of this.flock){if(t.state==="dazed"&&t.timer>5||t.late&&!this.siege)continue;const i=e.y-t.at.y;if(i>.2&&i<2.4&&Math.hypot(e.x-t.at.x,e.z-t.at.z)<1.25)return t.state="dazed",t.timer=11,t.seen=0,!0}return!1}near(e,t){return this.flock.some(i=>!(i.late&&!this.siege)&&i.state!=="dazed"&&Math.abs(i.at.y-e.y)<6&&Math.hypot(i.at.x-e.x,i.at.z-e.z)<t)}update(e,t,i,r,s,a,o,l){this.notice=0,this.chasing=0;let c=null,u=null,h=1/0,p=1/0;for(const f of this.flock){const m=i.x-f.at.x,S=i.z-f.at.z,_=Math.hypot(m,S)||.001,d=i.y-f.at.y,g=Math.hypot(_,d);if(f.group.visible=g<170&&(!f.late||this.siege),!f.group.visible)continue;g<h?(u=c,p=h,c=f,h=g):g<p&&(u=f,p=g);const x=Math.abs(d)<3.5&&i.x>f.roof.solid.x0-1&&i.x<f.roof.solid.x1+1&&i.z>f.roof.solid.z0-1&&i.z<f.roof.solid.z1+1,y=Math.atan2(m,S);let T=y-f.facing;T=Math.atan2(Math.sin(T),Math.cos(T));let M=!1;f.drop>0&&(f.drop=Math.max(0,f.drop-e*16)),a&&f.drop<=0&&g<ov&&Math.abs(d)<7&&(M=Math.abs(T)<lv&&g<ov||_<2.6||r>.4&&x,M&&this.ground.sight({x:f.at.x,y:f.at.y+1.7,z:f.at.z},{x:i.x,y:i.y+1.2,z:i.z})<.98&&(M=!1));let v=0,w=0,P=0,b=f.facing;if(f.timer-=e,f.state==="patrol"||f.state==="home"){f.seen=M?Math.min(1,f.seen+e*(g<6?3.4:1.7)*s):Math.max(0,f.seen-e*.6);const[H,N]=f.route[f.leg],F=Math.hypot(H-f.at.x,N-f.at.z);F<.4&&(f.leg=(f.leg+1)%4,f.timer=1.1,f.state="patrol"),b=Math.atan2(H-f.at.x,N-f.at.z),(f.timer<=0||f.state==="home")&&(P=2.1,v=(H-f.at.x)/Math.max(F,.01),w=(N-f.at.z)/Math.max(F,.01)),f.seen>.35&&(b=y,P*=.3),f.seen>=1&&(f.state="notice",f.timer=.45,l.noticed())}else if(f.state==="notice")b=y,f.timer<=0&&(f.state="chase",f.timer=6);else if(f.state==="chase")b=y,this.chasing+=1,M&&x&&(f.timer=4),f.timer<=0||!a?(f.state="home",f.seen=0):x&&_<2.1&&Math.abs(d)<1.8?(f.state="windup",f.timer=.42/s,l.swing()):_>1.4&&(P=6.3*s,v=m/_,w=S/_);else if(f.state==="windup")this.chasing+=1,b=y,f.timer<=0&&(a&&_<2.7&&Math.abs(d)<1.5&&l.prod(f.at),f.state="rest",f.timer=.9);else if(f.state==="rest")this.chasing+=1,f.timer<=0&&(f.state="chase",f.timer=4);else{if(Math.random()<e*9){const H=t*5+f.sway;o.emit({x:f.at.x+Math.cos(H)*.45,y:f.at.y+1.7,z:f.at.z+Math.sin(H)*.45,vx:0,vy:.4,vz:0,life:.6,size:.16,r:1.8,g:1.5,b:.7})}f.timer<=0&&(f.state="home",f.seen=0)}this.notice=Math.max(this.notice,f.state==="patrol"||f.state==="home"?f.seen:f.state==="dazed"?0:1);let L=b-f.facing;L=Math.atan2(Math.sin(L),Math.cos(L)),f.state!=="dazed"&&(f.facing+=L*Math.min(1,e*(f.state==="patrol"?2.6:8))),f.moving+=(P-f.moving)*Math.min(1,e*8),f.at.x+=v*f.moving*e,f.at.z+=w*f.moving*e,this.ground.push(f.at,.45,f.at.y);const I=f.roof.solid;f.at.x=Math.max(I.x0+.9,Math.min(I.x1-.9,f.at.x)),f.at.z=Math.max(I.z0+.9,Math.min(I.z1-.9,f.at.z)),f.stride+=e*f.moving*Mb*.5;const A=f.state==="dazed"&&f.timer<11?Math.min(1,f.timer*2):0;f.group.position.set(f.at.x,f.at.y+f.drop+Math.abs(Math.sin(f.stride))*.05*Math.min(1,f.moving),f.at.z),f.group.rotation.set(A*-.35,f.facing,A*Math.sin(t*3+f.sway)*.14,"YXZ"),f.legs[0].rotation.x=Math.sin(f.stride)*.6*Math.min(1,f.moving/2),f.legs[1].rotation.x=-f.legs[0].rotation.x;const R=f.state==="windup"?-1.3:f.state==="rest"&&f.timer>.6?.5:0;f.arm.rotation.x+=((f.state==="dazed"?1.1:R)-f.arm.rotation.x)*Math.min(1,e*14),f.arm.rotation.y=f.state==="patrol"?Math.sin(t*.9+f.sway)*.28:0;const D=f.state==="patrol"||f.state==="home"?f.seen:1;f.beam.color.copy(lc).lerp(Sb,D),f.bulb.emissive.copy(f.beam.color),f.beam.opacity=f.state==="dazed"?0:.12+D*.08,f.bulb.emissiveIntensity=f.state==="dazed"?.1:3}[c,u].forEach((f,m)=>{const S=this.spots[m],_=m===0?h:p;if(!f||f.state==="dazed"||_>80){S.intensity=0;return}const d=f.facing+f.arm.rotation.y;S.color.copy(f.beam.color),S.intensity=130,S.position.set(f.at.x+Math.sin(d)*.9+Math.cos(d)*.3,f.at.y+1.55,f.at.z+Math.cos(d)*.9-Math.sin(d)*.3),S.target.position.set(S.position.x+Math.sin(d)*9,f.at.y+.2,S.position.z+Math.cos(d)*9)})}}const yu=8.6,Ly=52,bo=2,Eb=.45,Tb=27,Ab=11.2,bb=3.4,rf=33;class Rb{constructor(e,t){this.ground=e,this.tell=t,this.at=new B,this.velocity=new B,this.mode="ground",this.heading=0,this.pitch=-.12,this.bank=0,this.airspeed=0,this.rolling=0,this.charges=bo,this.recharge=0,this.impact=0,this.aim=null,this.line=null,this.lift=0,this.hooked=null,this.zipFor=0,this.cool=0,this.coyote=0,this.wish=0,this.stepIn=0,this.aimIn=0,this.openFor=0}reset(e,t,i,r){this.at.set(e,t,i),this.velocity.set(0,0,0),this.mode="ground",this.heading=r,this.pitch=-.12,this.bank=0,this.airspeed=0,this.rolling=0,this.charges=bo,this.recharge=0,this.impact=0,this.aim=null,this.line=null,this.hooked=null,this.lift=0,this.zipFor=0,this.cool=0,this.coyote=0,this.wish=0,this.aimIn=0}shove(e,t,i){if(this.mode==="zip"&&(this.line=null,this.hooked=null),this.mode==="glide"){this.airspeed=Math.max(9,this.airspeed*.6),this.velocity.set(e,t,i);return}this.velocity.set(e,t,i),this.mode="air",this.coyote=0}step(e,t,i,r,s,a,o,l){let c=0;const u=-Math.sin(i),h=-Math.cos(i);let p=u*t.move.y+Math.cos(i)*t.move.x,f=h*t.move.y-Math.sin(i)*t.move.x;l&&(p=0,f=0);const m=Math.hypot(p,f);this.cool=Math.max(0,this.cool-e),this.rolling=Math.max(0,this.rolling-e),this.wish=Math.max(0,this.wish-e),this.lift+=(o-this.lift)*Math.min(1,e*4),this.charges<bo&&(this.recharge+=e,this.recharge>=bb&&(this.recharge=0,this.charges+=1,this.tell("ready"))),this.aimIn-=e,this.aimIn<=0&&(this.aimIn=.07,this.aim=this.mode==="zip"?null:this.ground.ledge(this.at,s,a,Ly)),t.pressed("primary")&&this.mode!=="zip"&&(this.aim&&this.cool<=0?(this.line=this.aim.point,this.hooked=this.aim.solid,this.mode="zip",this.zipFor=0,this.rolling=0,this.tell("throw")):this.tell("nohook"));const S=this.at.y;if(this.mode==="zip"&&this.line&&this.hooked){this.zipFor+=e;const x=this.line.x-this.at.x,y=this.line.y+.5-this.at.y,T=this.line.z-this.at.z,M=Math.hypot(x,y,T)||1,v=Math.hypot(x,T),w=Math.min(36,12+this.zipFor*70);if(this.velocity.set(x/M*w,y/M*w,T/M*w),v>.4&&(this.heading=Math.atan2(x,T)),t.pressed("jump"))this.line=null,this.hooked=null,this.cool=.35,this.openWing();else if(M<1.5||v<1.1&&y<.6||this.zipFor>2.6){const P=this.hooked,b=M<4;if(this.line=null,this.hooked=null,this.cool=.35,b){const L=Math.min(P.x1-.7,Math.max(P.x0+.7,this.at.x)),I=Math.min(P.z1-.7,Math.max(P.z0+.7,this.at.z)),A=L-this.at.x,R=I-this.at.z;this.at.set(L,P.top+.1,I);const D=Math.hypot(A,R)||1;this.velocity.set(A/D*6,5.5,R/D*6),this.mode="air",this.coyote=.2,this.tell("catch")}else this.velocity.multiplyScalar(.5),this.mode="air"}}else if(this.mode==="glide"){c=-t.move.x*1.75*e;const x=Math.max(-.95,Math.min(.34,-.13-(r-.2)*.95-Math.max(0,t.move.y)*.05+Math.max(0,-t.move.y)*.34));this.pitch+=(x-this.pitch)*Math.min(1,e*5),this.airspeed+=(-Math.sin(this.pitch)*24-this.airspeed*this.airspeed*.0092)*e,this.airspeed<9.5&&(this.pitch=Math.min(this.pitch,-.2)),this.airspeed=Math.max(7,Math.min(rf,this.airspeed)),t.pressed("dash")&&this.charges>0&&(this.charges-=1,this.airspeed=Math.min(rf,this.airspeed+12),this.rolling=0,this.pitch=Math.max(this.pitch,.12),this.tell("dash"));let y=Math.atan2(u,h)-this.heading;y=Math.atan2(Math.sin(y),Math.cos(y)),this.heading+=y*Math.min(1,e*7),this.bank+=(Math.max(-.75,Math.min(.75,y*1.4+t.move.x*.5))-this.bank)*Math.min(1,e*7);const T=Math.cos(this.pitch)*this.airspeed,M=Math.min(1,e*7);this.velocity.x+=(Math.sin(this.heading)*T-this.velocity.x)*M,this.velocity.z+=(Math.cos(this.heading)*T-this.velocity.z)*M,this.velocity.y+=(Math.sin(this.pitch)*this.airspeed+this.lift*13-this.velocity.y)*M,this.openFor+=e,t.pressed("jump")&&this.openFor>.4&&(this.mode="air",this.tell("close"))}else{if(t.pressed("jump")&&(this.wish=.13),this.mode==="ground"?this.coyote=.12:this.coyote=Math.max(0,this.coyote-e),t.pressed("dash")&&this.charges>0&&!l){this.charges-=1,this.rolling=.32;const y=m>.2?p/m:Math.sin(this.heading),T=m>.2?f/m:Math.cos(this.heading);this.velocity.x=y*19,this.velocity.z=T*19,this.tell("dash")}if(this.rolling<=0){const y=Math.min(1,e*(this.mode==="ground"?13:3.2));this.velocity.x+=(p*yu-this.velocity.x)*y,this.velocity.z+=(f*yu-this.velocity.z)*y}this.wish>0&&this.coyote>0&&!l?(this.velocity.y=Ab,this.mode="air",this.wish=0,this.coyote=0,this.tell("jump")):this.mode==="air"&&t.pressed("jump")&&(this.openWing(),this.wish=0),this.velocity.y=Math.max(-44,this.velocity.y-Tb*e);const x=Math.hypot(this.velocity.x,this.velocity.z);if(x>.6&&m>.1){let y=Math.atan2(this.velocity.x,this.velocity.z)-this.heading;y=Math.atan2(Math.sin(y),Math.cos(y)),this.heading+=y*Math.min(1,e*13)}this.bank+=(0-this.bank)*Math.min(1,e*9),this.mode==="ground"&&x>2&&(this.stepIn-=e*x,this.stepIn<=0&&(this.stepIn=2.6,this.tell("step")))}Math.abs(this.at.x)>sc&&(this.velocity.x-=Math.sign(this.at.x)*(Math.abs(this.at.x)-sc)*6*e+Math.sign(this.at.x)*20*e),Math.abs(this.at.z)>sc&&(this.velocity.z-=Math.sign(this.at.z)*(Math.abs(this.at.z)-sc)*6*e+Math.sign(this.at.z)*20*e),this.at.x+=this.velocity.x*e,this.at.z+=this.velocity.z*e;const _=this.ground.push(this.at,Eb,S);if(_&&this.mode!=="zip"){const x=-(this.velocity.x*_.nx+this.velocity.z*_.nz),y=_.solid.top-S;x>.5&&this.mode!=="ground"&&y<2.8?(this.at.x-=_.nx*.9,this.at.z-=_.nz*.9,this.at.y=_.solid.top,this.velocity.set(-_.nx*5,2,-_.nz*5),this.mode="air",this.coyote=.2,this.tell("catch")):(x>0&&(this.velocity.x+=_.nx*x,this.velocity.z+=_.nz*x),this.mode==="glide"&&x>5&&(this.mode="air",this.velocity.x+=_.nx*6,this.velocity.z+=_.nz*6,this.velocity.y=Math.min(this.velocity.y,1),this.tell("bump")))}const d=this.at.y;this.at.y+=this.velocity.y*e;const g=this.ground.floor(this.at.x,this.at.z,d);return this.at.y<=g?(this.at.y=g,this.mode!=="ground"&&this.velocity.y<=0&&(this.impact=-this.velocity.y,this.mode==="glide"&&(this.airspeed=0),this.mode==="zip"&&(this.line=null,this.hooked=null),this.mode="ground",this.tell(this.impact>27?"thud":"land")),this.velocity.y=0):this.mode==="ground"&&this.at.y>g+.35&&(this.mode="air"),c}openWing(){const e=Math.hypot(this.velocity.x,this.velocity.z);this.airspeed=Math.max(13,Math.min(rf,e+Math.max(0,-this.velocity.y)*.5)),this.pitch=Math.max(-.5,Math.min(.2,Math.atan2(this.velocity.y,Math.max(6,e)))),this.mode="glide",this.openFor=0,this.rolling=0,this.tell("open")}}function sf(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let cv=null,cc=null;function Iy(n){if(cc&&n===cv)return cc;const{width:e,height:t,inset:i,free:r}=n,s=e-i.right,a=sf(n.objective,i.left,i.top),o=sf(n.pause,s,i.top),l=sf(n.actions,s,t-i.bottom);let c=s;for(const h of[n.pause,n.counters])h&&h.top+h.bottom<t&&h.left>a.r&&(c=Math.min(c,h.left));const u=n.shape==="upright";return cv=n,cc={shape:u?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:a,pause:o,buttons:l,clear:{l:r.left+(u?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:a.r+8,t:i.top+8,r:c-8,b:Math.max(i.top+8,r.top)},tight:!u&&n.shape==="short"&&r.bottom-r.top<150},cc}function Cb(n,e){const t=e.free,i=Iy(e);n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.slot.r>i.slot.l&&n.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,t.top-e.inset.top),n.clip()}const uv="#f6ead2",ls="rgba(6, 22, 27, 0.72)",af="#7ff3e0",of="#ff6a40",Mu={coil:"#ffb070",generator:"#ff7d50",winch:"#ff9f7a",cell:"#ffd27a",beacon:"#ffe09a"},Pb="600 13px ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",rs=new B;function hv(n){var e;(e=n.getContext("2d"))==null||e.clearRect(0,0,n.width,n.height)}function Lb(n,e,t,i,r){if(n.fillStyle=ls,n.beginPath(),n.arc(t,i,r+5,0,Math.PI*2),n.fill(),n.strokeStyle=Mu[e],n.fillStyle=Mu[e],n.lineWidth=2,n.beginPath(),e==="coil")n.arc(t,i,r*.8,0,Math.PI*2),n.moveTo(t+r*.35,i),n.arc(t,i,r*.35,0,Math.PI*2),n.stroke();else if(e==="generator"){const s=[[.25,-1],[-.6,.2],[-.02,.2],[-.25,1],[.6,-.25],[.02,-.25]];for(const[a,o]of s)n.lineTo(t+a*r,i+o*r);n.closePath(),n.fill()}else if(e==="cell")n.strokeRect(t-r*.5,i-r*.6,r,r*1.4),n.fillRect(t-r*.22,i-r,r*.44,r*.3),n.fillRect(t-r*.28,i,r*.56,r*.6);else if(e==="winch")n.moveTo(t,i-r),n.lineTo(t,i),n.arc(t-r*.35,i+r*.2,r*.45,-.4,Math.PI*1.05),n.stroke();else{n.arc(t,i,r*.35,0,Math.PI*2),n.fill(),n.beginPath();for(let s=0;s<6;s+=1){const a=s/6*Math.PI*2;n.moveTo(t+Math.cos(a)*r*.55,i+Math.sin(a)*r*.55),n.lineTo(t+Math.cos(a)*r,i+Math.sin(a)*r)}n.stroke()}}function Ib(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const a=(v,w,P)=>{const b=i.createRadialGradient(r/2,s/2,Math.min(r,s)*P,r/2,s/2,Math.hypot(r,s)*.55);b.addColorStop(0,`rgba(${v}, 0)`),b.addColorStop(1,`rgba(${v}, ${w.toFixed(3)})`),i.fillStyle=b,i.fillRect(0,0,r,s)};a("3, 14, 18",.42,.4),t.cold>0&&a("120, 214, 220",.3*t.cold,.34);const o=Math.max(0,.5-t.health)*.64+(t.reducedMotion?0:t.hurt*.45);o>.01&&a("214, 58, 30",Math.min(.7,o),.32);const l=Iy(e),{clear:c}=l,u=Math.tan(t.camera.fov*Math.PI/360),h=v=>{rs.set(v.x,v.y,v.z).applyMatrix4(t.camera.matrixWorldInverse);const w=Math.max(.1,Math.abs(rs.z));return{x:r/2+rs.x/(w*u*t.camera.aspect)*(r/2),y:s/2-rs.y/(w*u)*(s/2),ahead:rs.z<-.1}};i.save(),Cb(i,e),i.font=Pb,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";const p=l.shape!=="wide",f=p?8:9,m=(v,w,P)=>{i.lineWidth=3,i.strokeStyle=ls,i.strokeText(v,w,P),i.fillStyle=uv,i.fillText(v,w,P)},S=(v,w,P,b,L,I,A)=>{i.lineWidth=b,i.strokeStyle=L,i.beginPath(),i.arc(v,w,P,I,A),i.stroke()};if(t.hook){const v=h(t.hook);if(v.ahead){const w=t.reducedMotion?0:t.time*1.4;S(v.x,v.y,14,5,ls,0,Math.PI*2);for(let P=0;P<3;P+=1)S(v.x,v.y,14,2.5,af,w+P/3*Math.PI*2,w+P/3*Math.PI*2+1.4);i.fillStyle=af,i.beginPath(),i.arc(v.x,v.y,2.5,0,Math.PI*2),i.fill()}}const _=26,d=c.l+_,g=Math.max(d+1,c.r-_),x=c.t+_+14,y=Math.max(x+1,c.b-_-12),T=[];for(const v of t.markers){const w=Math.hypot(v.at.x-t.juno.x,v.at.y-t.juno.y,v.at.z-t.juno.z),P=h(v.at);let{x:b,y:L}=P;const I=P.ahead&&b>d&&b<g&&L>x&&L<y;let A=0;if(I&&w<7)continue;if(!I){const F=(d+g)/2,O=(x+y)/2,k=P.ahead?b-F:(rs.x>=0?1:-1)*r,X=P.ahead?L-O:s*.25;A=Math.atan2(X,k);const ee=1/Math.max(Math.abs(Math.cos(A))/((g-d)/2),Math.abs(Math.sin(A))/((y-x)/2));b=F+Math.cos(A)*ee,L=O+Math.sin(A)*ee}const R=F=>T.some(([O,k])=>Math.abs(O-b)<66&&Math.abs(k-F)<42);let D=L;for(let F=1;F<9&&(R(D)||D<x||D>y);F+=1)D=L+(F%2===0?-1:1)*Math.ceil(F/2)*42;if(R(D)||D<x||D>y)continue;L=D,T.push([b,L]),Lb(i,v.kind,b,L,f),I||(i.fillStyle=Mu[v.kind],i.save(),i.translate(b,L),i.rotate(A),i.beginPath(),i.moveTo(f+13,0),i.lineTo(f+6,-5),i.lineTo(f+6,5),i.closePath(),i.fill(),i.restore());const H=p||!I?`${Math.round(w)} m`:`${v.label}, ${Math.round(w)} m`,N=i.measureText(H).width/2+2;m(H,Math.max(c.l+N,Math.min(c.r-N,b)),L+f+16)}if(t.dial){const v=h(t.dial.at);if(v.ahead){const w=Math.max(c.l+46,Math.min(c.r-46,v.x)),P=Math.max(c.t+72,Math.min(c.b-46,v.y));S(w,P,26,9,ls,0,Math.PI*2),S(w,P,26,5,Mu.beacon,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.dial.progress));const b=-Math.PI/2,L=b+t.dial.band*Math.PI*2,I=t.dial.width*Math.PI;S(w,P,37,9,ls,0,Math.PI*2),t.dial.live&&S(w,P,37,6,af,L-I,L+I);const A=b+t.dial.needle*Math.PI*2;i.strokeStyle=t.dial.live?uv:of,i.lineWidth=3,i.beginPath(),i.moveTo(w+Math.cos(A)*31,P+Math.sin(A)*31),i.lineTo(w+Math.cos(A)*43,P+Math.sin(A)*43),i.stroke(),m(`${Math.round(t.dial.progress*100)}%`,w,P)}}for(const v of t.threats){const w=h(v.at);let{x:P,y:b}=w;const L=w.ahead&&P>d&&P<g&&b>x&&b<y,I=(d+g)/2,A=(x+y)/2,R=w.ahead?P-I:(rs.x>=0?1:-1)*r,D=w.ahead?b-A:-s*.1,H=L?Math.PI/2:Math.atan2(D,R);if(L)b-=34;else{const O=1/Math.max(Math.abs(Math.cos(H))/((g-d)/2),Math.abs(Math.sin(H))/((y-x)/2));P=I+Math.cos(H)*O*.86,b=A+Math.sin(H)*O*.86}const N=v.heat>=1||t.reducedMotion?1:.75+.25*Math.sin(t.time*24),F=(13+v.heat*6)*N;i.save(),i.translate(P,b),i.rotate(H),i.beginPath(),i.moveTo(F,0),i.lineTo(-F*.7,-F*.85),i.lineTo(-F*.25,0),i.lineTo(-F*.7,F*.85),i.closePath(),i.lineWidth=5,i.strokeStyle=ls,i.stroke(),i.fillStyle=v.heat>=1?of:"#ffb070",i.fill(),i.restore(),m(v.heat>=1?"Dodge":"Shrike",Math.max(c.l+26,Math.min(c.r-26,P)),L?b-F-10:b+F+14)}t.pops.forEach((v,w)=>{const P=h(v.at);if(!P.ahead||v.life<=0)return;const b=i.measureText(v.text).width/2+4;i.globalAlpha=Math.min(1,v.life*2),m(v.text,Math.max(c.l+b,Math.min(c.r-b,P.x)),Math.max(c.t+44,Math.min(c.b-10,P.y-(1.4-v.life)*(t.reducedMotion?0:34)-w*17))),i.globalAlpha=1});const M=(v,w,P)=>{const b=Math.min(150,(c.r-c.l)*.5),L=(c.l+c.r)/2,I=c.t+10;i.fillStyle=ls,i.fillRect(L-b/2-3,I+10,b+6,10),i.fillStyle=P?of:"#ffdf9a",i.fillRect(L-b/2,I+13,b*Math.min(1,w),4),m(v,L,I)};t.marked?M("Bolt coming, get clear",1,!0):t.watch>.05?M("In the searchlight",t.watch,t.watch>.7):t.notice>.05&&M(t.notice>=1?"Magpies on to you":"In the torchlight",t.notice,t.notice>=1),i.restore()}const Nb=`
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
}`,Db=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,la=class la{constructor(e){this.count=0,this.geometry=new St,this.scale={value:600},this.capacity=e,this.data=new Float32Array(e*la.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new Ut(this.positions,3).setUsage(ma)),this.geometry.setAttribute("aColor",new Ut(this.colors,4).setUsage(ma)),this.geometry.setAttribute("aSize",new Ut(this.sizes,1).setUsage(ma)),this.material=new Tn({vertexShader:Nb,fragmentShader:Db,uniforms:{uScale:this.scale},blending:ei,depthWrite:!1,transparent:!0}),this.points=new vw(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*la.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,a,o,l,c,u,h=0){for(let p=0;p<r;p+=1){const f=Math.random()*Math.PI*2,m=Math.random()*2-1,S=Math.sqrt(1-m*m),_=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(f)*S*_,vy:m*_*.6+s*.2,vz:Math.sin(f)*S*_,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:l,g:c,b:u,lift:h,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=la.STRIDE;let a=0;for(;a<this.count;){const o=a*s;if(r[o+6]-=e,r[o+6]<=0){this.count-=1;const h=this.count*s;if(h!==o)for(let p=0;p<s;p+=1)r[o+p]=r[h+p];continue}const l=Math.max(0,1-r[o+13]*e);r[o+3]*=l,r[o+4]=r[o+4]*l+r[o+12]*e,r[o+5]*=l,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;const c=r[o+6]/r[o+7],u=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[a*3]=r[o],this.positions[a*3+1]=r[o+1],this.positions[a*3+2]=r[o+2],this.colors[a*4]=r[o+9],this.colors[a*4+1]=r[o+10],this.colors[a*4+2]=r[o+11],this.colors[a*4+3]=u,this.sizes[a]=r[o+8]*(.6+.4*c),a+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.scale.value=t/(2*Math.tan(i*Math.PI/360))}};la.STRIDE=14;let ep=la;const Ub=`
attribute float aEnd;
attribute float aPick;
uniform float uTime;
uniform float uAmount;
uniform vec3 uEye;
varying float vShow;
void main() {
  vec3 box = vec3(46.0, 34.0, 46.0);
  vec3 fall = vec3(5.0, -38.0, 2.0);
  vec3 p = mod(position * box + fall * uTime * (0.85 + aPick * 0.3) - uEye, box) - box * 0.5;
  p += uEye + fall * aEnd * 0.026;
  float far = length(p - uEye);
  vShow = step(aPick, uAmount) * smoothstep(1.5, 5.0, far) * smoothstep(24.0, 12.0, far) * (1.0 - aEnd * 0.8);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,zb=`
varying float vShow;
void main() { gl_FragColor = vec4(vec3(0.5, 0.72, 0.74) * vShow * 0.34, 1.0); }`;function Fb(n,e){const t=n.quality==="low"?500:n.quality==="medium"?1300:2200,i=new Float32Array(t*6),r=new Float32Array(t*2),s=new Float32Array(t*2);for(let c=0;c<t;c+=1){const u=[Math.random(),Math.random(),Math.random()];i.set(u,c*6),i.set(u,c*6+3),r[c*2+1]=1,s.fill(c/t,c*2,c*2+2)}const a=new St;a.setAttribute("position",new Ut(i,3)),a.setAttribute("aEnd",new Ut(r,1)),a.setAttribute("aPick",new Ut(s,1));const o={uTime:{value:0},uAmount:{value:0},uEye:{value:new B}},l=new ly(a,new Tn({uniforms:o,vertexShader:Ub,fragmentShader:zb,transparent:!0,blending:ei,depthWrite:!1}));return l.frustumCulled=!1,l.renderOrder=5,e.add(l),{update(c,u,h){l.visible=h>.01,o.uTime.value=c,o.uAmount.value=n.reducedMotion?h*.4:h,o.uEye.value.copy(u)}}}const lf=37,Ob=62;class kb{constructor(e,t,i,r=5){this.ground=i,this.all=[],this.awake=0,this.want=new B,this.look=new B;const s=Tm(e),a=Cs(e),o=new ot({map:s.map,bumpMap:s.bump,bumpScale:.5,roughness:.75,vertexColors:!0,side:ln,emissive:3820134,emissiveIntensity:.5}),l=new ot({map:a.map,bumpMap:a.bump,roughness:.45,metalness:.55,vertexColors:!0}),c=d=>{const g=new St,x=[],y=[];for(let T=1;T<d.length-1;T+=1)for(const M of[d[0],d[T],d[T+1]])x.push(...M),y.push(M[0]*.5,M[2]*.5);return g.setAttribute("position",new Je(x,3)),g.setAttribute("uv",new Je(y,2)),g.computeVertexNormals(),g},u=new kt;for(const d of[-1,1])u.add(c([[0,0,1.2],[d*1.5,.35,.7],[d*1.5,.3,-.9],[0,0,-.7]]),0,0,0,3952499),u.add(c([[d*1.5,.35,.7],[d*2.1,.42,.35],[d*2.1,.36,-1.1],[d*1.5,.3,-.9]]),0,0,0,15853260),u.add(c([[d*2.1,.42,.35],[d*3.7,.2,-1.3],[d*3.1,.24,-1.2],[d*2.8,.3,-1.7],[d*2.1,.36,-1.1]]),0,0,0,3952499),u.add(c([[0,0,-2.2],[d*.35,.05,-2.2],[d*1.2,.35,-3.7],[d*.3,.1,-3]]),0,0,0,12996666);const h=u.build(o).geometry,p=new kt;p.add(new Xe(.06,.06,4.4,8),0,-.05,-.8,2831682,Math.PI/2),p.add(new Yi(.2,.75,4,10),0,-.45,-.1,5849194,Math.PI/2-.2),p.add(new Jt(.17,12,10),0,-.3,.62,9264969),p.add(new Jt(.19,12,6,0,Math.PI*2,0,1.7),0,-.27,.6,15853260),p.add(new Yr(.08,.34,8),0,-.34,.86,12946005,Math.PI/2+.2);for(const d of[-1,1])p.add(new Xe(.035,.035,.9,6),d*.35,-.2,.35,12946005,0,0,d*.9),p.add(new Yi(.08,.6,3,8),d*.13,-.62,-.95,2831682,Math.PI/2-.1);const f=p.build(l).geometry,m=new kt;for(const d of[0,1])m.add(new Ge(1.7,.13,.04),0,0,0,14721128,0,0,d*Math.PI/2);const S=m.build(l).geometry,_=new Jt(.15,12,10);for(let d=0;d<r;d+=1){const g=new Ot;g.name=`shrike-${d}`;const x=new ot({color:8003608,map:a.map,emissive:16729648,emissiveIntensity:3}),y=(M,v,w=0)=>{const P=new it(M,v);return P.position.z=w,P.castShadow=!0,g.add(P),P};y(h,o),y(f,l);const T=y(S,l,-1.75);y(_,x,1.45),g.scale.setScalar(1.25),g.visible=!1,t.add(g),this.all.push({group:g,prop:T,lamp:x,at:new B,velocity:new B,aim:new B,state:"gone",timer:0,rest:0,over:0,phase:d*2.4,roll:0,nearest:99})}}reset(){this.awake=0;for(const e of this.all)e.state="gone",e.timer=0,e.group.visible=!1}threats(){return this.all.filter(e=>e.state==="lock"||e.state==="dive").map(e=>({at:e.at,heat:e.state==="dive"?1:1-Math.max(0,e.timer)}))}fell(e,t,i){const r=[];for(const s of this.all){if(s.state==="gone"||s.state==="fall")continue;const a=s.at.x-e.x,o=s.at.y-e.y-1,l=s.at.z-e.z,c=Math.hypot(a,o,l)||1;c>t||i&&c>5&&(a*i.x+o*i.y+l*i.z)/c<.6||(this.drop(s),r.push({x:s.at.x,y:s.at.y,z:s.at.z}))}return r}drop(e){e.state="fall",e.timer=3.4,e.velocity.multiplyScalar(.35)}update(e,t,i,r,s,a,o,l,c){let u=this.all.some(h=>h.state==="lock"||h.state==="dive");this.all.forEach((h,p)=>{if(h.timer-=e,h.rest=Math.max(0,h.rest-e),h.state==="gone"){if(!o||p>=this.awake||h.timer>0)return;const T=t*1.3+p*2.1;h.at.set(i.x+Math.cos(T)*95,Math.max(92,i.y+34),i.z+Math.sin(T)*95),h.velocity.set(-Math.cos(T)*14,0,-Math.sin(T)*14),h.state="circle",h.rest=3+p*2.5,h.over=0,h.group.visible=!0}const f=i.x-h.at.x,m=i.y+1-h.at.y,S=i.z-h.at.z,_=Math.hypot(f,m,S)||1;let d=1.6,g=17*a;if(h.state==="circle"||h.state==="climb"){const T=t*.42*(p%2===0?1:-1)+h.phase,M=s?30:17;this.want.set(i.x+Math.cos(T)*M,i.y+(s?13:12)+p*2.5,i.z+Math.sin(T)*M),this.want.y=Math.max(this.want.y,this.ground.floor(h.at.x,h.at.z,1e3)+7),h.state==="climb"&&h.timer<=0&&(h.state="circle"),_>70&&(g=26),o&&h.state==="circle"&&(s?(h.over=0,!u&&h.rest<=0&&_<Ob&&this.ground.sight(h.at,i)>.98&&(h.state="lock",h.timer=1/a,u=!0,c.lock(h.at))):_<44&&(h.over+=e,h.over>3.4/a&&(h.over=-9,c.call(h.at))))}else if(h.state==="lock"){if(this.want.set(i.x,i.y+9,i.z),g=11,d=4,!s||!o)h.state="circle",h.rest=1.5;else if(h.timer<=0){const T=Math.min(1.1,_/lf)*.85;h.aim.set(i.x+r.x*T,i.y+1+r.y*T*.7,i.z+r.z*T),h.velocity.subVectors(h.aim,h.at).normalize().multiplyScalar(lf*(.94+a*.06)),h.state="dive",h.timer=_/lf+.75,h.nearest=_,c.dive(h.at)}}else if(h.state==="dive"){h.nearest=Math.min(h.nearest,_),this.want.set(i.x,i.y+1,i.z).sub(h.at).normalize().multiplyScalar(h.velocity.length()),_>9&&h.velocity.lerp(this.want,Math.min(1,e*.9));const T=c.balloon(h.at);T?(this.drop(h),c.crash(T,!0)):h.at.y<this.ground.floor(h.at.x,h.at.z,1e3)?(this.drop(h),c.crash(h.at,!1),h.velocity.multiplyScalar(-.5)):o&&_<2.5?(c.strike(h.at),h.state="climb",h.timer=3.5,h.rest=6/a):h.timer<=0&&(h.nearest<9&&c.miss(h.at),h.state="climb",h.timer=2.4,h.rest=4.5/a)}else if(h.velocity.y-=16*e,h.roll+=e*7,Math.random()<e*40&&l.emit({x:h.at.x,y:h.at.y,z:h.at.z,vx:0,vy:1,vz:0,life:.9,size:.5,r:1.2,g:.45,b:.2}),h.timer<=0||h.at.y<2){h.state="gone",h.timer=15/a,h.roll=0,h.group.visible=!1;return}if(h.state==="circle"||h.state==="climb"||h.state==="lock"){this.want.sub(h.at);const T=this.want.length()||1;this.want.multiplyScalar(Math.min(g,T*1.4)/T),h.velocity.lerp(this.want,Math.min(1,e*d))}h.at.addScaledVector(h.velocity,e),h.group.position.copy(h.at),h.state==="lock"?this.look.set(i.x,i.y+1,i.z):this.look.copy(h.at).add(h.velocity),this.look.distanceToSquared(h.at)>.01&&h.group.lookAt(this.look);const x=Math.sin(t*1.4+h.phase)*.22;h.group.rotateZ(h.state==="fall"?h.roll:x),h.prop.rotation.z+=e*(h.state==="fall"?4:26);const y=h.state==="lock"?Math.sin(t*34)>0?9:1.5:h.state==="dive"?9:h.state==="fall"?.2:2.6;h.lamp.emissiveIntensity=y,(h.state==="dive"||h.state==="lock")&&Math.random()<e*60&&l.emit({x:h.at.x,y:h.at.y,z:h.at.z,vx:0,vy:0,vz:0,life:.45,size:.4,r:2.2,g:.5,b:.25})})}}const cf=new Oe(1192763),uc=new B(-.55,.62,-.56).normalize(),Bb=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,Hb=`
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
}`;function Gb(n){const e=new fm,t=new Jt(20,24,12),i=new Float32Array(t.attributes.position.count*3);for(let o=0;o<t.attributes.position.count;o+=1){const l=Math.min(1,Math.max(0,t.attributes.position.getY(o)/40+.5));i[o*3]=.03+l*.07,i[o*3+1]=.07+l*.17,i[o*3+2]=.09+l*.21}t.setAttribute("color",new Ut(i,3)),e.add(new it(t,new ti({side:Rn,vertexColors:!0})));const r=(o,l,c,u,h,p,f)=>{const m=new ti;m.color.setRGB(h,p,f);const S=new it(new Jt(u,12,8),m);S.position.set(o,l,c),e.add(S)};r(-10,12,-10,3,5,6.4,6),r(12,-2,6,2.4,7,3.4,1.4),r(-4,-3,14,2,5,2.6,1.2);const s=new Qo(n.renderer),a=s.fromScene(e,.05).texture;return s.dispose(),a}function Vb(n,e){const t={uTime:{value:0},uFlash:{value:0},uWarm:{value:0},uHaze:{value:cf.clone()},uMoon:{value:uc.clone()}},i=new it(new Jt(800,40,24),new Tn({uniforms:t,vertexShader:Bb,fragmentShader:Hb,side:Rn,depthWrite:!1,fog:!1}));i.renderOrder=-10,i.frustumCulled=!1,e.add(i);const r=new hm(cf.getHex(),n.quality==="low"?.0052:.0042);e.fog=r,e.environment=Gb(n),e.environmentIntensity=.75;const s=new gy(9422540,3812390,.95);e.add(s);const a=new Zd(13233382,2.5);a.castShadow=n.quality!=="low";const o=n.quality==="high"?2048:1024;a.shadow.mapSize.set(o,o);const l=n.quality==="high"?62:48;a.shadow.camera.left=-l,a.shadow.camera.right=l,a.shadow.camera.top=l,a.shadow.camera.bottom=-l,a.shadow.camera.near=1,a.shadow.camera.far=260,a.shadow.bias=-6e-4,a.shadow.normalBias=.06,e.add(a,a.target);let c=0,u=9,h=!1;const p=new Oe(2896432);return{update(f,m,S,_){h=!1,t.uTime.value+=f,u-=f,u<=0&&(u=13+Math.random()*16,c=1,h=!0),c=Math.max(0,c-f*1.9);const d=n.reducedMotion?0:c*(.6+.4*Math.sin(c*40));t.uFlash.value=d,t.uWarm.value=_,t.uHaze.value.copy(cf).lerp(p,_*.55),r.color.copy(t.uHaze.value),s.intensity=.95+d*1.1+_*.25,i.position.copy(S);const g=Math.round(m.x/4)*4,x=Math.round(m.y/4)*4,y=Math.round(m.z/4)*4;a.target.position.set(g,x,y),a.position.set(g+uc.x*130,x+uc.y*130,y+uc.z*130)},struck:()=>h}}const Wb=8,Xb=5.5,Yb=7,qb=.16,$b=.08,fv=.34,hc=32,uf=4,io=2,Kb=20,dv=.1,fc=17,hf=.7,pv=["health","coils","cables","lit","dash","score"],Zb=new Map([["breeze",{harm:.16,drain:92,pace:.85,shrikes:[1,2,2],band:.2}],["clear",{harm:.26,drain:78,pace:1,shrikes:[1,2,3],band:.16}],["storm",{harm:.3,drain:64,pace:1.15,shrikes:[2,3,5],band:.12}]]),mv={harm:.16,drain:92,pace:.85,shrikes:[1,2,2],band:.2},Jb={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main() { gl_FragColor = vec4(clamp(texture2D(tDiffuse, vUv).rgb, vec3(0.0), vec3(6.0)), 1.0); }"};function Qb(n){const e=new fm,t=new $n(62,16/9,.15,1e3);n.renderer.toneMappingExposure=1.15;const i=J3(),r=new Q3(i.solids),s=Vb(n,e),a=ab(n,e,i),o=yb(n,e,i),l=new wb(n,e,i,r),c=new db(n,e,i),u=new ep(n.quality==="low"?700:1800);e.add(u.points);const h=xb(n);e.add(h.group);const p=hb(n),f=new kb(n,e,r),m=new lb(n,e,i,r),S=new pb(n.reducedMotion?.7:1.6);e.add(S.mesh);const _=Fb(n,e),d=new _b(n),g=new ym(16769968,90,46,.5,.6,1.2),x=new xu(16763024,7,13,1.5),y=new xu(16777215,0,60,1.4);e.add(g,g.target,x,y);const T=new it(new Xe(.028,.028,1,6).translate(0,.5,0),new ti({color:10485744}));T.visible=!1,T.frustumCulled=!1,e.add(T);let M=0,v=.2,w=0,P=0,b=0,L=0,I=1,A=1,R=0,D=0,H=0,N=0,F=0,O=0,k=!1,X=0,ee=!1,ne=!1,K=mv,ie=K.harm,oe=K.drain,me=K.pace,fe=0,be=0,ke=0,Fe=0,qe=0,$e=0,Ke=.5,xt=0,mt=0,Ve=0,lt=0,Wt=9,wt=.1,Xt=!1;const gt=[];let Yt=0,$=0,Lt=0,tt=0,ht="",Te=0,vt=0,Pe=0,Be=0,U=62;const C=new B,Q=new B,ue=new B(0,0,-1),he=new B,ye=new B,we=new B(0,1,0),ce=new Ae,le=Y=>{n.reducedMotion||(w=Math.max(w,Y))},pe=(Y,re,E)=>{const z=Math.hypot(Y.x-G.at.x,Y.y-G.at.y,Y.z-G.at.z)<3;y.position.set(Y.x,Y.y+(z?4.2:.8),Y.z),y.color.set(re),y.intensity=E*(n.reducedMotion?.3:1)*(z?.35:1)},V=(Y,re)=>{gt.unshift({at:{x:Y.x,y:Y.y+1.4,z:Y.z},text:re,life:1.4}),gt.length>4&&gt.pop()},se=(Y,re,E)=>{L+=Y,V(re,`${E} +${Y}`)},ae=(Y,re)=>ee||N>0?!1:(I=Math.max(0,I-Y),ht=re,F=1,N=1.8,le(.45),qe=n.reducedMotion?0:.12,be=0,fe=Math.max(0,fe-fv),pe(G.at,16734774,120),V(G.at,`Health -${Math.round(Y*100)}`),!0),G=new Rb(r,Y=>{p.play(Y);const{x:re,y:E,z}=G.at;Y==="throw"?(Yt+=1,d.done("hook"),G.line&&pe(G.line,8385504,40)):Y==="land"?u.burst(re,E+.1,z,8,3,.5,.35,.3,.34,.32):Y==="thud"?(u.burst(re,E+.1,z,22,6,.5,.35,.3,.34,.32),E>hf&&(le(.4),ae(ie*.6,"A hard landing finished you."))):Y==="bump"?le(.25):Y==="jump"?u.burst(re,E+.1,z,6,2.5,.35,.3,.3,.34,.32):Y==="open"?(d.done("jump"),d.done("wing"),u.burst(re,E+2,z,14,5,.4,.25,.9,.7,.5)):Y==="dash"&&(N=Math.max(N,.45),Wt=0,n.reducedMotion||(U+=7),pe(G.at,8385504,50),u.burst(re,E+1,z,14,8,.4,.22,.2,.5,.46))}),_e=(Y,re,E)=>{ee||(ee=!0,ne=Y,p.play(Y?"win":"lose"),p.crank(0),n.store.set("best",Math.max(Math.floor(L),Number(n.store.get("best"))||0)),n.end({won:Y,title:re,reason:E,results:[{label:"Time",value:`${Math.floor(b/60)}:${String(Math.floor(b%60)).padStart(2,"0")}`},{label:"Districts lit",value:`${H} of 3`},{label:"Balloons skimmed",value:String(ke)},{label:"Thieves put down",value:String(Lt)},{label:"Lines thrown",value:String(Yt)},{label:"Highest point",value:`${Math.round(tt)} m`}]}))},W=()=>{let Y=-1,re=1/0;o.generators.forEach((E,z)=>{if(E.running)return;const Z=Math.hypot(E.at.x-G.at.x,E.at.z-G.at.z)-(z===Be?26:0);Z<re&&(re=Z,Y=z)}),Be=Y},te=Y=>{$+=1,p.play("pop"),u.burst(Y.x,Y.y,Y.z,40,9,.8,.35,.6,2.2,2)},de=Y=>{if(m.state!=="moored"||m.winches[Y].cut)return;m.cut(Y,S);const re=m.winches[Y].at;p.play("cable"),se(300,re,"Cable cut"),pe(re,16756848,260),le(.4),A=Math.min(1,A+.5),I=Math.min(1,I+.15),u.burst(re.x,re.y+1.5,re.z,70,12,1.2,.3,2.4,1.3,.5,-5),m.left>0?d.say(m.left===1?"One cable left. The Hoard is listing.":"A cable is away. Two more hold the Hoard to the Beacon.",4.5,3):(p.play("horn"),d.say("The Hoard is adrift. Climb the Harbour Beacon and crank it.",7,3))},j=()=>{fe=0,O=.15,qe=n.reducedMotion?0:.16,p.play("arc"),le(.5),pe(G.at,8382704,110);const Y={x:G.at.x,y:G.at.y+1.2,z:G.at.z},re=l.fell(G.at,hc-6,9),E=f.fell(G.at,hc+8,null),z=c.arc(G.at,hc-8);for(const q of[...re,...E])S.strike(Y,q,5236462,.09,.45),u.burst(q.x,q.y,q.z,20,7,.6,.3,.6,2.2,2.2);for(const q of z)S.strike(Y,q,5236462,.08,.4),te(q);for(let q=0;q<5;q+=1){const J=Math.random()*Math.PI*2;S.strike(Y,{x:Y.x+Math.cos(J)*9,y:Y.y+Math.random()*5-1,z:Y.z+Math.sin(J)*9},5236462,.05,.3)}const Z=re.length+E.length;Lt+=Z,se(50+Z*90+z.length*30,G.at,"Arc"),m.winches.forEach((q,J)=>{Math.hypot(q.at.x-G.at.x,q.at.y-G.at.y,q.at.z-G.at.z)<13&&(S.strike(Y,q.at,9434879,.2,.5),de(J))})},ve=()=>{if(fe>=1){j();return}if(A<dv){p.play("dud"),d.say("The battery is too low to flash. Find a cell or skim a balloon.",2.5,2);return}A-=dv,O=1,p.play("flash");const Y=Math.hypot(ue.x,ue.z)||1,re=l.dazzle(G.at,ue.x/Y,ue.z/Y,fc);re>0&&(Lt+=re,se(re*50,G.at,"Dazzled"),p.play("daze"));for(const E of f.fell(G.at,fc+15,ue))Lt+=1,se(90,E,"Shrike blinded"),p.play("daze"),u.burst(E.x,E.y,E.z,24,7,.6,.3,2,1.6,.8);for(const E of c.flash(G.at,ue,fc+7))te(E),se(30,E,"Popped");u.burst(G.at.x+ue.x*1.5,G.at.y+1.6+ue.y,G.at.z+ue.z*1.5,18,8,.3,.3,2,1.8,1.3)},De=Y=>{be+=1,ke+=1;const re=fe;fe=Math.min(1,fe+fv),A=Math.min(1,A+.1),G.charges=Math.min(bo,G.charges+1),se(60*Math.min(5,be),Y,be>1?`Skim x${Math.min(5,be)}`:"Skim");const E={x:G.at.x,y:G.at.y+1.6,z:G.at.z};for(let z=0;z<2;z+=1)S.strike(Y,E,8385504,.1,.4);pe(E,8385504,110),u.burst(E.x,E.y,E.z,22,6,.6,.25,.6,2.2,2),p.play("skim"),re<1&&fe>=1&&(p.play("full"),d.teach("arc")||d.say(`Static full. ${d.key("secondary")} lets off an arc.`,3,1))},xe=(Y,re)=>Math.hypot(Y.x-G.at.x,Y.z-G.at.z)<re&&Math.abs(Y.y-G.at.y)<3,Qe=()=>{for(const Y of o.coils)Y.taken||!xe(Y.at,2.3)||(Y.taken=!0,D+=1,A=Math.min(1,A+.35),se(100,Y.at,"Coil"),pe(Y.at,16756848,90),p.play("coil"),u.burst(Y.at.x,Y.at.y+1.5,Y.at.z,30,6,.8,.25,2.2,1.1,.5),d.say(D>=io?"Two coils. Fit them to a generator and crank it.":"Copper coil recovered. A generator needs two.",3.5,2));for(const Y of o.cells)Y.taken||!xe(Y.at,1.8)||(Y.taken=!0,A=Math.min(1,A+.45),se(20,Y.at,"Battery"),pe(Y.at,16761946,60),p.play("cell"),u.burst(Y.at.x,Y.at.y+1,Y.at.z,20,5,.6,.22,2,1.5,.6))},Mt=Y=>{const re=o.generators[Y];re.running=!0,re.charge=1,H+=1,A=1,I=Math.min(1,I+.35),se(400,re.at,"District lit"),a.setPower(re.district,!0),p.play("power"),le(.3),pe({x:re.at.x,y:re.at.y+4,z:re.at.z},16763024,500),u.burst(re.at.x,re.at.y+3,re.at.z,90,13,1.4,.3,2.2,1.6,.7,-4),f.awake=K.shrikes[H-1];const E=jg[re.district];H===3?(p.play("horn"),d.say(`${E} is lit, and the Magpies have had enough. Their airship is coming for the Beacon.`,6,3)):H===1?d.say(`${E} is lit, and its roof vents blow warm again: glide over one to climb. The Magpies have sent up a Shrike.`,6.5,3):d.say(`${E} is lit. One district is still dark, and more Shrikes are up.`,5,3)},Tt=()=>{const Y=(re,E)=>Math.hypot(re.x-G.at.x,re.z-G.at.z)<E&&Math.abs(re.y-G.at.y)<1.6;for(let re=0;re<o.generators.length;re+=1){const E=o.generators[re];if(!(E.running||!Y(E.at,5.2))){for(;E.fitted<io&&D>0;)E.fitted+=1,D-=1,se(50,E.at,"Fitted"),p.play("fit"),pe(E.at,16756848,80);return E.fitted<io?(Pe<=0&&(Pe=6,d.say(E.fitted===0?"This generator is missing both its coils. The Magpies have them.":"This generator needs one more coil.",3,1)),null):{kind:"generator",index:re,at:E.at,lift:3.6,charge:E.charge}}}if(m.state==="moored"){const re=m.winches.findIndex(E=>!E.cut&&Y(E.at,3.6));if(re>=0)return{kind:"winch",index:re,at:m.winches[re].at,lift:2.4,charge:m.winches[re].charge}}return m.state==="broken"&&!o.beaconLit&&Y(i.beacon,8)?{kind:"beacon",index:0,at:i.beacon,lift:3,charge:o.beaconCharge}:null},It=(Y,re)=>{Y.charge=Math.max(0,Math.min(1,re)),Y.kind==="generator"?o.generators[Y.index].charge=Y.charge:Y.kind==="winch"?m.winches[Y.index].charge=Y.charge:o.beaconCharge=Y.charge},nn=()=>{Ke=($e+.35+Math.random()*.4)%1},Ln=(Y,re)=>{const E=k;k=!1,xt=Math.max(0,xt-Y);for(const q of o.generators)q.running||(q.charge=Math.max(0,q.charge-Y*.03));const z=Tt();if(!z)return null;if(!re.held("use")||G.mode!=="ground")return Pe<=0&&(Pe=5,d.say(`Hold ${d.key("use")} to crank`,3,1)),z;k=!0,E||($e=0,nn());const Z=z.kind==="generator"?Wb:z.kind==="winch"?Xb:Yb;return $e=($e+Y*.62*(.85+me*.15))%1,xt<=0&&It(z,z.charge+Y/Z),re.pressed("dash")&&xt<=0&&(Math.abs(($e-Ke+1.5)%1-.5)<K.band/2+.015?(It(z,z.charge+qb),se(40,z.at,"Surge"),p.play("surge"),pe({x:z.at.x,y:z.at.y+2,z:z.at.z},8385504,160),u.burst(z.at.x,z.at.y+2.4,z.at.z,26,8,.6,.25,.8,2.2,2,-6),nn()):(xt=.7,It(z,z.charge-$b),p.play("slip"),le(.25),pe({x:z.at.x,y:z.at.y+1.5,z:z.at.z},16734774,110),V(z.at,l.alert(G.at,30)>0?"Slipped, and they heard":"Slipped"))),G.heading=Math.atan2(z.at.x-G.at.x,z.at.z-G.at.z),z.charge>=1?(k=!1,z.kind==="generator"?Mt(z.index):z.kind==="winch"?de(z.index):Mi(),null):z},Mi=()=>{Ve=uf,o.beaconLit=!0,a.setPower(jo,!0),f.fell(i.beacon,400,null),f.awake=0,R=1,L+=1e3+Math.round(Math.max(0,600-b)*2+I*300),p.play("power"),p.crank(0),pe({x:i.beacon.x,y:i.beacon.y+5,z:i.beacon.z},16765066,600),u.burst(i.beacon.x,i.beacon.y+7,i.beacon.z,140,20,1.8,.35,2.4,1.8,.8,-3),d.say("The Beacon is turning. Every ship in the bay can see the harbour again.",uf,9)},Vn=(Y,re)=>{const E=G.mode==="glide"||G.mode==="zip";Q.set(G.at.x,G.at.y+(E?1.9:1.75),G.at.z),re?C.copy(Q):(C.x=Q.x,C.z=Q.z,C.y+=(Q.y-C.y)*(1-Math.exp(-Y*16)));const z=t.aspect<.8,Z=(E?8.6:6.6)*(z?1.3:1),q=Math.cos(v)*Z,J=E?0:.7;Q.set(C.x+Math.sin(M)*q+Math.cos(M)*J,C.y+Math.sin(v)*Z+.4,C.z+Math.cos(M)*q-Math.sin(M)*J);const ge=r.sight(C,Q,null,.3);t.position.lerpVectors(C,Q,Math.max(.12,ge*.97)),w>.001&&(t.position.x+=(Math.random()-.5)*w,t.position.y+=(Math.random()-.5)*w,w*=Math.max(0,1-Y*7)),ue.set(-Math.sin(M)*Math.cos(v-.08),-Math.sin(v-.08),-Math.cos(M)*Math.cos(v-.08)),he.copy(t.position).add(ue),t.lookAt(he),z&&t.rotateX(-.13),E&&!n.reducedMotion&&t.rotateZ(-G.bank*.16);const Re=n.reducedMotion?0:Math.min(15,Math.max(0,G.velocity.length()-14)*.75);U+=(62+Re-U)*(re?1:Math.min(1,Y*4)),Math.abs(t.fov-U)>.02&&(t.fov=U,t.updateProjectionMatrix()),t.updateMatrixWorld()},Nt=Y=>{P+=Y,F=Math.max(0,F-Y*2.2),O=Math.max(0,O-Y*3.4),y.intensity*=Math.max(0,1-Y*6);for(const Se of gt)Se.life-=Y;for(;gt.length>0&&gt[gt.length-1].life<=0;)gt.pop();const{at:re,velocity:E}=G,z=G.mode==="glide",Z=k?"crank":G.mode,q=Math.hypot(E.x,E.z);h.group.position.copy(re),h.group.rotation.y=G.heading,h.update(Y,{stance:Z,time:P,pace:G.mode==="ground"?Math.min(1,q/yu):0,pitch:z?G.pitch:0,bank:z?G.bank:0,rolling:G.rolling,hurt:ee||Ve>0?0:N-.45}),h.group.updateMatrixWorld(!0);const J=A>0?.35+.65*Math.min(1,A*3):.08+(Math.sin(P*21)>.6?.2:0);if(h.lamp(J),g.intensity=90*J*(k?.3:1)+(n.reducedMotion?90:900)*O,x.intensity=7*(.4+J*.6),g.position.set(re.x+ue.x*1.9,re.y+1.7+ue.y*1.9,re.z+ue.z*1.9),g.target.position.set(re.x+ue.x*13,re.y+1.5+ue.y*13,re.z+ue.z*13),x.position.set(re.x-ue.x*2.2,re.y+1.6,re.z-ue.z*2.2),T.visible=G.mode==="zip"&&G.line!==null,G.line&&T.visible&&(h.wrist.getWorldPosition(ye),he.set(G.line.x,G.line.y,G.line.z).sub(ye),T.position.copy(ye),T.scale.set(1,Math.max(.1,he.length()),1),T.quaternion.setFromUnitVectors(we,he.normalize())),vt-=Y,vt<=0&&z){vt=.025;const Se=.12+Math.min(1,G.airspeed/30)*.4;for(const Ne of h.tips)Ne.getWorldPosition(he),u.emit({x:he.x,y:he.y,z:he.z,vx:0,vy:0,vz:0,life:.7,size:.14,r:Se,g:Se*1.25,b:Se*1.2})}if(Math.random()<Y*14){const Se=Math.random()*Math.PI*2,Ne=4+Math.random()*26;u.emit({x:re.x+Math.cos(Se)*Ne,y:re.y-2+Math.random()*9,z:re.z+Math.sin(Se)*Ne,vx:4,vy:-.4,vz:1.6,life:2.6,size:.1,r:.16,g:.24,b:.25})}fe>=1&&Math.random()<Y*26&&u.emit({x:re.x+(Math.random()-.5)*2,y:re.y+.4+Math.random()*1.8,z:re.z+(Math.random()-.5)*2,vx:0,vy:1,vz:0,life:.22,size:.24,r:.6,g:2.2,b:2});const ge=m.state==="coming"||m.state==="moored";wt+=((ne||Ve>0?0:ge?1:m.state==="broken"?.35:.1+H*.22)-wt)*Math.min(1,Y*.5),_.update(P,t.position,wt),S.update(Y,t.position),s.update(Y,re,t.position,(a.power[0]+a.power[1]+a.power[2]+a.power[jo])/4),s.struck()&&p.play("thunder"),a.update(Y,P,t.position,u),o.update(Y,P,re,m.state==="broken",u),n.renderer.getDrawingBufferSize(ce),u.update(Y,ce.y,t.fov);let Re=0;for(const Se of o.generators)Se.running&&(Re=Math.max(Re,1-Math.hypot(Se.at.x-re.x,Se.at.y-re.y,Se.at.z-re.z)/40));const Ee=ee?0:Math.max(l.chasing>0||mt>0?1:l.notice*.6,f.threats().length>0?.9:0,I<.3?.7:0,A<=0?.8:0);p.update(Y,{lit:H,rush:G.mode==="ground"?0:Math.min(1,E.length()/32),hum:c.hum,engine:Re,danger:Ee,siege:ge,ship:Math.max(0,1-Math.hypot(m.at.x-re.x,m.at.y-re.y,m.at.z-re.z)/190)})},rn=(Y,re)=>{const E=Math.hypot(G.at.x-Y.x,G.at.z-Y.z)||1;G.shove((G.at.x-Y.x)/E*9,re,(G.at.z-Y.z)/E*9)},In={prod(Y){return ae(ie*.8,"The Magpies caught you on their roof.")?(p.play("hurt"),rn(Y,6),!0):!1},noticed(){p.play("noticed")},swing(){p.play("swing")}},gn={lock(){p.play("lock"),d.teach("shrike")},dive(){p.play("dive")},strike(Y){if(Wt<.6){Wn(Y);return}ae(ie*.9,"A Shrike knocked you out of the air.")&&(p.play("hurt"),u.burst(G.at.x,G.at.y+1,G.at.z,26,8,.6,.3,2,.8,.4),rn(Y,-5))},miss(Y){Wt<1.6&&Wn(Y)},call(Y){l.alert(G.at,32)!==0&&(p.play("call"),S.strike(Y,{x:G.at.x,y:G.at.y+1,z:G.at.z},16734774,.05,.5),d.say("A Shrike has cried out over you. The Magpies here are looking.",3.5,2))},crash(Y,re){p.play("crash"),re&&te(Y),Lt+=1,se(150,Y,re?"Shrike fried":"Shrike wrecked"),pe(Y,16752736,220),u.burst(Y.x,Y.y,Y.z,50,11,1,.35,2.2,1,.5,-6)},balloon(Y){return c.hit(Y,3)}},Wn=Y=>{Wt=9,fe=Math.min(1,fe+.15),se(60,Y,"Dodged"),pe(Y,8385504,90)},Ps={marked(Y){mt=1.2,p.play("marked"),pe(Y,16734774,120)},struck(Y){mt=0,p.play("bolt"),le(.6),pe(Y,12451071,260),u.burst(Y.x,Y.y+.5,Y.z,80,14,.9,.35,1.2,2.2,2.4);const re=l.fell(Y,Oc+1.5,9);re.length>0&&(Lt+=re.length,se(120*re.length,Y,"Struck by their own bolt")),m.winches.forEach((E,z)=>{E.cut||Math.hypot(E.at.x-Y.x,E.at.z-Y.z)>Oc+1||Math.abs(E.at.y-Y.y)>3||(E.charge=Math.min(1,E.charge+.5),E.charge>=1?de(z):V(E.at,"The bolt burned the winch"))}),Math.hypot(G.at.x-Y.x,G.at.y-Y.y,G.at.z-Y.z)<Oc&&ae(ie*1.1,"The airship called a bolt down on you.")&&(p.play("hurt"),rn(Y,8))},moored(){ee||(l.land(),p.play("horn"),le(.3),d.say("The Hoard has moored over the Beacon. Free the three red cables at their winches.",6,3))}},ll=()=>{const Y=G.mode==="glide";b>.6&&d.teach("jump",!0),G.mode==="air"&&G.velocity.y<6&&d.teach("wing",!0),Y&&lt>1&&d.teach("glide"),G.aim&&lt>4&&G.mode!=="zip"&&d.teach("hook",!0),l.near(G.at,19)&&d.teach("magpie"),Y&&Yt>0&&c.nearest(G.at)<38&&d.teach("skim"),k&&X>.6&&d.teach("surge"),m.state==="moored"&&m.winches.some(re=>!re.cut&&Math.hypot(re.at.x-G.at.x,re.at.z-G.at.z)<40)&&d.teach("winch")},Jr=Y=>{const re=n.hud,E=Be>=0?o.generators[Be]:null,z=[];if(H===3)if(m.state==="broken"){const Z=Math.hypot(G.at.x-i.beacon.x,G.at.z-i.beacon.z)<9&&G.at.y>i.beacon.y-1;re.objective(Z?"Crank the Harbour Beacon":"Climb the Harbour Beacon"),Z||z.push({at:{x:i.beacon.x,y:i.beacon.y+5,z:i.beacon.z},label:"Harbour Beacon",kind:"beacon"})}else if(m.state==="moored"){re.objective(`Free the Beacon: ${m.left} cable${m.left===1?"":"s"} left`);for(const Z of m.winches)Z.cut||z.push({at:{x:Z.at.x,y:Z.at.y+3,z:Z.at.z},label:"Winch",kind:"winch"})}else re.objective("Get back to the Beacon: the Hoard is coming");else if(E){const Z=io-E.fitted-D,q=jg[E.district];if(re.objective(Z<=0?`Crank the ${q} generator`:`${q}: find ${Z} coil${Z===1?"":"s"}`),Z>0){const J=o.coils.filter(Re=>!Re.taken),ge=J.filter(Re=>Re.district===E.district);for(const Re of ge.length>=Z?ge:J)z.push({at:{x:Re.at.x,y:Re.at.y+3,z:Re.at.z},label:"Coil",kind:"coil"})}z.push({at:{x:E.at.x,y:E.at.y+5.4,z:E.at.z},label:"Generator",kind:"generator"})}if(A<.35){let Z=null,q=150;for(const J of o.cells){const ge=J.taken?1/0:Math.hypot(J.at.x-G.at.x,J.at.y-G.at.y,J.at.z-G.at.z);ge<q&&(q=ge,Z=J.at)}Z&&z.push({at:{x:Z.x,y:Z.y+1.5,z:Z.z},label:"Battery cell",kind:"cell"})}if(re.meter("health","Health",I),re.meter("battery","Battery",A),re.meter("static","Static",fe),H===3&&!Xt){Xt=!0;for(const Z of pv)re.counter(Z,"",null)}re.counter("health","Health",String(Math.ceil(I*100))),H===3?re.counter("cables","Cables",`${3-m.left} / 3`):re.counter("coils","Coils",String(D)),re.counter("lit","Districts",`${H} / 3`),re.counter("dash","Boosts",String(G.charges)),re.counter("score","Score",String(Math.floor(L))),Ib(re.canvas,re.layout(),{camera:t,markers:z,juno:G.at,health:I,hurt:F,cold:A<=0?1:0,hook:G.aim&&G.mode!=="zip"&&!k?G.aim.point:null,dial:Y&&(k||Y.charge>.01)?{at:{x:Y.at.x,y:Y.at.y+Y.lift,z:Y.at.z},progress:Y.charge,needle:$e,band:Ke,width:K.band,live:k&&xt<=0}:null,notice:l.notice,watch:m.watch,marked:mt>0,threats:f.threats(),pops:gt,reducedMotion:n.reducedMotion,time:P})};let Fi=null;const fi=new Ae;let za="";const Xu=Y=>{if(n.quality==="low"){Y.render(e,t);return}Y.getDrawingBufferSize(fi),Fi||(Fi=new X3(Y,new Bn(fi.x,fi.y,{type:kn,samples:n.quality==="high"?4:0})),Fi.addPass(new q3(e,t)),Fi.addPass(new Cy(Jb)),Fi.addPass(new Ca(new Ae(fi.x/2,fi.y/2),.42,.6,.95)),Fi.addPass(new Y3));const re=`${fi.x}x${fi.y}`;re!==za&&(za=re,Fi.setSize(fi.x,fi.y)),Fi.render()},cl=()=>{G.reset(i.start.x,i.start.y,i.start.z,Math.PI),M=.25,v=.16};return cl(),Vn(0,!0),{scene:e,camera:t,render:Xu,start(Y){K=Zb.get(Y.difficulty)??mv,ie=K.harm,oe=K.drain,me=K.pace,fe=0,be=0,ke=0,Fe=0,qe=0,$e=0,xt=0,mt=0,Ve=0,lt=0,Wt=9,wt=.1,gt.length=0,y.intensity=0,cl(),b=0,L=0,I=1,A=1,R=0,D=0,H=0,N=0,F=0,O=0,w=0,k=!1,X=0,ee=!1,ne=!1,Yt=0,$=0,Lt=0,tt=i.start.y,ht="",Te=0,Pe=0,Be=0,a.reset(),o.reset(),l.reset(),c.reset(),f.reset(),m.reset(),S.clear(),d.reset(),Xt=!1;for(const re of pv)n.hud.counter(re,"",null);if(u.clear(),p.crank(0),Vn(0,!0),Number(n.store.get("wins"))>0)for(const re of["jump","wing","glide","hook"])d.done(re)},update(Y,re){if(Ve>0){Ve-=Y,k=!1,G.velocity.set(0,0,0);const He=1-Math.max(0,Ve)/uf,Ie=9+He*He*62;M+=Y*(n.reducedMotion?.05:.22),C.set(i.beacon.x,i.beacon.y+3+He*4,i.beacon.z),t.position.set(C.x+Math.sin(M)*Ie,C.y+2+He*24,C.z+Math.cos(M)*Ie),t.lookAt(C),t.updateMatrixWorld(),l.update(Y,P,G.at,0,1,!1,u,In),f.update(Y,P,G.at,G.velocity,!1,1,!1,u,gn),c.update(Y,P,G.at,0,t,u,!1,!1),m.update(Y,P,H,G.at,G.velocity,1,!1,u,S,Ps),d.update(Y,re.device),Nt(Y),gt.length=0,n.hud.objective("The Harbour Beacon is lit"),n.hud.counter("score","Score",String(Math.floor(L))),hv(n.hud.canvas),Ve<=0&&(n.store.set("wins",(Number(n.store.get("wins"))||0)+1),_e(!0,"Halden Quay is lit","Three generators running, the airship cut loose, and the Harbour Beacon turning over the water."));return}const E=qe>0?Y*.3:Y;qe=Math.max(0,qe-Y),b+=Y,Wt+=E,mt=Math.max(0,mt-E),Fe=G.mode==="ground"?Fe+E:0,Fe>.6&&(be=0),G.mode==="glide"&&(lt+=E),d.update(Y,re.device),ll(),N=Math.max(0,N-E),Pe=Math.max(0,Pe-E),M-=re.look.x,v=Math.max(-.75,Math.min(1.1,v-re.look.y));let z=0;for(const He of i.drafts){if(!He.gas&&a.power[He.district]<.5)continue;const Ie=Math.hypot(He.x-G.at.x,He.z-G.at.z),je=G.at.y-He.y;Ie<6.5&&je>-1&&je<34&&(z=Math.max(z,(1-Ie/9)*(1-Math.max(0,je)/44)))}M+=G.step(E,re,M,v,t.position,ue,z,k),G.mode==="glide"&&Math.abs(re.look.y)<5e-4&&(v+=(.2-v)*Math.min(1,E*.7)),tt=Math.max(tt,G.at.y),G.velocity.y<-2&&l.stomp(G.at)&&(Lt+=1,se(80,G.at,"Dropped on"),pe(G.at,16765066,110),G.velocity.y=10,G.mode="air",p.play("stomp"),u.burst(G.at.x,G.at.y,G.at.z,20,6,.5,.25,1.8,1.4,.7)),re.pressed("secondary")&&ve(),Qe();const Z=Ln(E,re);if(X=k?X+E:0,Ve>0)return;p.crank(k&&Z?Math.max(.01,Z.charge):0);const q=m.state==="coming"||m.state==="moored",J=a.power[Em(G.at.x,G.at.z)]<.5;A=Math.max(0,A-E/oe*(q?1.1:J?1+H*.08:.35)),Te=Math.max(0,Te-E),A<=0&&(I=Math.max(0,I-E/Kb),ht="Your battery ran out and the cold of the storm got in."),A<.25&&Te<=0&&(Te=A<=0?5:9,p.play("low"),d.say(A<=0?"Battery out. The cold is taking your health: find a cell or light a generator.":"Battery low. Find a glowing cell on a roof, or skim a balloon.",4,2)),Vn(E,!1),l.update(E,P,G.at,X>.8?1:0,me*(1+H*.06),!0,u,In);const ge=c.update(E,P,G.at,H/3,t,u,!0,G.mode==="glide"||G.mode==="air");c.skimmed&&!ge&&De(c.skimmed);const Re=G.mode==="glide"||G.mode==="air"&&G.at.y-r.floor(G.at.x,G.at.z,G.at.y)>6;f.update(E,P,G.at,G.velocity,Re,me,!0,u,gn),m.update(E,P,H,G.at,G.velocity,me,!0,u,S,Ps),ge&&(p.play("shock"),O=Math.max(O,.5),u.burst(ge.x,ge.y,ge.z,60,11,.9,.35,.7,2.4,2.2),pe(ge,8385504,300),ae(ie,"A spark balloon brought you down."),rn(ge,7)),W(),Nt(E);let Ee=0;for(const He of o.generators)He.running||(Ee=Math.max(Ee,He.fitted/io*.6+He.charge*.4));const Se=Math.max(0,1-Math.hypot(G.at.x-i.beacon.x,G.at.y-i.beacon.y,G.at.z-i.beacon.z)/200);let Ne=0;for(const He of m.winches)Ne+=He.cut?1:He.charge*.6;const Ye=H<3?(H+Ee)*.25:m.state!=="broken"?.75+Ne*.06:.93+Se*.03+o.beaconCharge*.03;R=Math.max(R,Math.min(.99,Ye)),H<3&&Pe<=0&&Math.hypot(G.at.x-i.beacon.x,G.at.z-i.beacon.z)<9&&G.at.y>i.beacon.y-.5&&(Pe=6,d.say("The Beacon has no power yet. Light all three districts first.",3,1)),G.at.y<hf&&(I=0),Jr(Z),G.at.y<hf?_e(!1,"You fell to the street",`A line-rigger lives on the roofs. You lit ${H} of 3 districts.`):I<=0&&_e(!1,"The lights stay out",ht||"You ran out of health.")},idle(Y){k=!1,G.velocity.multiplyScalar(Math.max(0,1-Y*4)),M+=Y*(n.reducedMotion?.03:.09);const re=ne?58:11,E=ne?i.beacon:G.at;Q.set(E.x+Math.sin(M)*re,E.y+(ne?22:ee?5:3.4),E.z+Math.cos(M)*re),C.set(E.x,E.y+(ne?4:2.4),E.z),t.position.lerpVectors(C,Q,ne?1:Math.max(.2,r.sight(C,Q,null,.3)*.97)),t.lookAt(C),ue.set(Math.sin(G.heading),-.1,Math.cos(G.heading)),t.fov!==55&&(U=55,t.fov=55,t.updateProjectionMatrix()),t.updateMatrixWorld(),l.update(Y,P,G.at,0,1,!1,u,In),c.update(Y,P,G.at,0,t,u,!1,!1),f.update(Y,P,G.at,G.velocity,!1,1,!1,u,gn),m.update(Y,P,ne?3:0,G.at,G.velocity,1,!1,u,S,Ps),Nt(Y),hv(n.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(L)),progress:R,health:I,stats:{runSpeed:yu,airspeed:Math.round(G.velocity.length()*10)/10,altitude:Math.round(G.at.y*10)/10,grappleRange:Ly,boostCharges:G.charges,maxBoosts:bo,battery:Math.round(A*100)/100,batterySeconds:oe,flashRange:fc,balloonDamage:ie,coils:D,districtsLit:H,static:Math.round(fe*100)/100,skims:ke,balloonsPopped:$,arcRange:hc,shrikes:f.awake,cablesCut:3-m.left,surgeBand:K.band,aloft:G.mode==="ground"?0:1}}}}}const jb={title:"Skyrigger Blackout",tagline:"Glide the dark rooftops. Bring the lights back.",briefing:"Halden Quay has lost its power, and the Magpies have stolen the copper. Take back two coils for each rooftop generator, crank all three, then free the Harbour Beacon from their airship. Keep off the street, and mind the spark balloons.",theme:{accent:"#ff9a5c",ink:"#f6ead2",surface:"#0b2329"},actions:{primary:"Grapple",secondary:"Flash",jump:"Jump",dash:"Boost",use:"Crank"},options:[{id:"difficulty",label:"Night",choices:[{id:"breeze",label:"Light air"},{id:"clear",label:"Steady wind"},{id:"storm",label:"Storm watch"}]}],setup:Qb},eR=["primary","secondary","jump","dash","use"],gv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],vv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},dc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},tR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},ff=56,nR=.16;class iR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,ff);this.stickVector={x:s/o*(l/ff),y:-a/o*(l/ff)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var p,f;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const m of t)dc[m]&&o.add(dc[m]);for(const m of this.tapped)dc[m]&&o.add(dc[m]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const m of l){if(!m||!m.connected)continue;const S=T=>Math.abs(m.axes[T]??0)>nR?m.axes[T]:0,_=S(0),d=S(1),g=S(2),x=S(3);let y=_!==0||d!==0||g!==0||x!==0;i+=_,r-=d,s+=g*2.6*e,a-=x*1.8*e;for(const[T,M]of Object.entries(tR))(p=m.buttons[Number(T)])!=null&&p.pressed&&(o.add(M),y=!0);(f=m.buttons[9])!=null&&f.pressed&&(c=!0),y&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:a*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const rR=[],df={items:rR},_v=df==null?void 0:df.items,Am=(Array.isArray(_v)?_v:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),sR=new Set(Am.map(n=>n.id)),xv=Am.some(n=>n.kind==="coin"),pc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},aR={low:1,medium:1.5,high:2},oR={low:1e6,medium:16e5,high:16e5},tp=new Set,Un=n=>(n&&tp.size<4e3&&tp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...tp],writable:!1,configurable:!1});function Ce(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function lR(n,e){var _e;await nM();let t={...pc},i={},r=0;try{const W=JSON.parse(xn.loadSaved()||"{}");if(W&&typeof W=="object"){const te=W.settings||{};t={volume:typeof te.volume=="number"?Math.min(1,Math.max(0,te.volume)):pc.volume,sensitivity:typeof te.sensitivity=="number"?Math.min(3,Math.max(.2,te.sensitivity)):pc.sensitivity,invertY:te.invertY===!0,quality:["low","medium","high"].includes(te.quality)?te.quality:pc.quality,reducedMotion:typeof te.reducedMotion=="boolean"?te.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},W.store&&typeof W.store=="object"&&(i=W.store),typeof W.best=="number"&&Number.isFinite(W.best)&&(r=Math.max(0,Math.floor(W.best)))}}catch{}const s=()=>xn.save(JSON.stringify({settings:t,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),c=Ce("canvas",{id:"toki-view",tabindex:0}),u=Ce("canvas",{id:"toki-hud-canvas"}),h=Ce("div",{class:"toki-objective"}),p=Ce("div",{class:"toki-meters"}),f=Ce("div",{class:"toki-counters"}),m=Ce("div",{class:"toki-say",role:"status"}),S=Ce("div",{class:"toki-crosshair",hidden:!0}),_=Ce("div",{class:"toki-say-room"},[m]),d=Ce("div",{id:"toki-hud"},[h,p,f,_,S]),g=Ce("div",{class:"toki-safe"}),x=Ce("div",{class:"toki-stick",hidden:!0},[Ce("div",{class:"toki-knob"})]),y=Ce("div",{class:"toki-touch-buttons",hidden:!0}),T=Ce("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>gt()}),M=Ce("div",{id:"toki-screen",hidden:!0}),v=Ce("div",{id:"toki-shell"},[c,u,d,x,y,T,M,g]);v.style.setProperty("--accent",n.theme.accent),v.style.setProperty("--ink",n.theme.ink),v.style.setProperty("--surface",n.theme.surface),e.replaceChildren(v),document.title=n.title;const w=new B3({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});w.shadowMap.enabled=t.quality!=="low",w.shadowMap.type=zx,w.toneMapping=Bu,w.info.autoReset=!1;let P=1,b=0,L=!1;const I=()=>{const W=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),te=Math.sqrt(oR[t.quality]/W),de=Math.min(window.devicePixelRatio||1,aR[t.quality],te)*P;Math.abs(de-w.getPixelRatio())>.01&&w.setPixelRatio(de)};I();const A=new AudioContext,R=A.createGain(),D=A.createAnalyser();D.fftSize=512,R.gain.value=t.volume,R.connect(D),D.connect(A.destination);const H=new Float32Array(D.fftSize);let N=0;const F=new Map,O=new Map;let k=0,X=null,ee=!1;const ne=[],K=()=>{const W=v.getBoundingClientRect(),te=e.clientWidth||1,de=e.clientHeight||1,j=gn=>{const Wn=gn.getBoundingClientRect();return Wn.width<1||Wn.height<1?null:Object.freeze({left:Math.floor(Wn.left-W.left),top:Math.floor(Wn.top-W.top),right:Math.ceil(Wn.right-W.left),bottom:Math.ceil(Wn.bottom-W.top)})},ve=window.getComputedStyle(g),De=gn=>Math.max(0,Math.round(parseFloat(gn)||0)),xe=Object.freeze({top:De(ve.paddingTop),right:De(ve.paddingRight),bottom:De(ve.paddingBottom),left:De(ve.paddingLeft)}),Qe=window.getComputedStyle(v).getPropertyValue("--toki-shape").trim(),Mt=j(h),Tt=j(p),It=j(f),nn=j(_),Ln=j(y),Mi=j(T);let Vn=xe.left,Nt=xe.top,rn=te-xe.right,In=de-xe.bottom;for(const gn of[Mt,Mi,It,Tt,nn])gn&&(gn.top+gn.bottom<de?Nt=Math.max(Nt,gn.bottom):In=Math.min(In,gn.top));return Ln&&Ln.top<In&&Ln.bottom>Nt&&((Ln.left-Vn)*(In-Nt)>=(rn-Vn)*(Ln.top-Nt)?rn=Math.min(rn,Ln.left):In=Ln.top),rn=Math.max(Vn,rn),In=Math.max(Nt,In),Object.freeze({width:te,height:de,shape:Qe==="upright"||Qe==="short"?Qe:"wide",touch:!T.hidden,inset:xe,objective:Mt,meters:Tt,counters:It,say:nn,actions:Ln,pause:Mi,free:Object.freeze({left:Vn,top:Nt,right:rn,bottom:In})})},ie={layout(){return X??(X=K())},onLayout(W){typeof W=="function"&&ne.length<8&&ne.push(W)},objective(W){h.textContent!==W&&(X=null),h.textContent=Un(W),h.hidden=!W},meter(W,te,de){let j=F.get(W);if(de===null){j==null||j.row.remove(),F.delete(W),X=null;return}if(!j){X=null;const ve=Ce("div",{class:"toki-meter-fill"}),De=Ce("div",{class:"toki-meter"},[Ce("span",{text:Un(te)}),Ce("div",{class:"toki-meter-track"},[ve])]);p.append(De),j={row:De,fill:ve},F.set(W,j)}j.fill.style.width=`${Math.round(Math.min(1,Math.max(0,de))*100)}%`},counter(W,te,de){let j=O.get(W);if(de===null){j==null||j.row.remove(),O.delete(W),X=null;return}if(!j){X=null;const ve=Ce("strong"),De=Ce("div",{class:"toki-counter"},[Ce("span",{text:Un(te)}),ve]);f.append(De),j={row:De,value:ve},O.set(W,j)}j.value.textContent!==de&&((j.value.textContent||"").length!==de.length&&(X=null),j.value.textContent=Un(de))},say(W,te=4){m.textContent=Un(W),m.hidden=!W,X=null,window.clearTimeout(k),W&&(k=window.setTimeout(()=>{m.hidden=!0,X=null},te*1e3))},crosshair(W){S.hidden=!W},canvas:u},oe=()=>{var W;ie.objective("");for(const te of[...F.keys()])ie.meter(te,"",null);for(const te of[...O.keys()])ie.counter(te,"",null);ie.say(""),ie.crosshair(!1),(W=u.getContext("2d"))==null||W.clearRect(0,0,u.width,u.height)};let me=o?"preview":"title",fe=!1,be={title:"",reason:"",results:[],newBest:!1};const ke=(W,te)=>typeof W=="string"||typeof W=="number"?String(W).replace(/\s+/g," ").trim().slice(0,te):"",Fe={renderer:w,audio:{ctx:A,out:R},hud:ie,owns:W=>sR.has(W)&&xn.owns(W),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(W,te){const de=document.createElement("canvas");return de.width=Math.max(1,Math.min(4096,Math.floor(W))),de.height=Math.max(1,Math.min(4096,Math.floor(te))),de},end(W){if(me!=="playing")return;me="ended",fe=!!(W!=null&&W.won),$e.releaseAll(),mt();const te=Math.max(0,Math.floor(Ve.snapshot().score||0)),de=(Array.isArray(W==null?void 0:W.results)?W.results:[]).slice(0,6).map(ve=>({label:ke(ve==null?void 0:ve.label,24),value:ke(ve==null?void 0:ve.value,24)})).filter(ve=>ve.label&&ve.value),j=te>r;j&&(r=te,s()),be={title:ke(W==null?void 0:W.title,40),reason:ke(W==null?void 0:W.reason,160),results:de,newBest:j},xn.gameOver(te,fe),ue("ended")},store:{get:W=>i[W],set(W,te){W.length>32||Object.keys(i).length>=16&&!(W in i)||(i[W]=typeof te=="string"?te.slice(0,120):te,s())}}};if(o){const W=(a.get("preview")||"").split(",").filter(Boolean);xn.setOwnedForPreview(W),d.hidden=!0;const te=new fm;te.background=new Oe(1645345),te.add(new gy(14673663,2105898,1.1));const de=new Zd(16777215,2.4);de.position.set(3,5,4),de.castShadow=!0,te.add(de);const j=new Zd(10467327,1.2);j.position.set(-4,2,-3),te.add(j);const ve=new it(new Gu(1.6,48),new ot({color:2369070,roughness:.9}));ve.rotation.x=-Math.PI/2,ve.receiveShadow=!0,te.add(ve);const De=n.preview?n.preview(Fe,W):new Ot,xe=new Zr().setFromObject(De),Qe=xe.getSize(new B),Mt=xe.getCenter(new B),Tt=1.5/Math.max(Qe.x,Qe.y,Qe.z,.001),It=new Ot;De.position.sub(Mt),It.add(De),It.scale.setScalar(Tt),It.position.y=Qe.y*Tt/2+.02,te.add(It);const nn=new $n(38,1,.1,50);nn.position.set(2.1,1.5,2.6),nn.lookAt(0,.7,0);const Ln=()=>{const Nt=e.clientWidth||1,rn=e.clientHeight||1;w.setSize(Nt,rn,!1),nn.aspect=Nt/rn,nn.updateProjectionMatrix()};new ResizeObserver(Ln).observe(e),Ln();let Mi=0;const Vn=Nt=>{l||(It.rotation.y=Nt*6e-4),w.info.reset(),w.render(te,nn),Mi+=1,xn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Mi,runSeconds:0,fps:0,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:!0,look:vc,audioPeak:0,camera:[nn.position.x,nn.position.y,nn.position.z],yaw:0,pitch:0,device:"keyboard"}),Mi===3&&xn.ready(),window.requestAnimationFrame(Vn)};window.requestAnimationFrame(Vn);return}const qe=eR.filter(W=>typeof n.actions[W]=="string"),$e=new iR({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{me==="playing"?gt():me==="paused"&&tt==="pause"&&Yt()},onTouch:()=>{ht=!0,Te()},onStick:W=>{x.hidden=!W,W&&(x.style.left=`${W.x}px`,x.style.top=`${W.y}px`,x.firstElementChild.style.transform=`translate(${W.dx}px, ${W.dy}px)`)}});for(const W of qe){const te=Ce("button",{type:"button",class:`toki-touch toki-touch-${W}`,text:Un(n.actions[W])}),de=j=>ve=>{ve.preventDefault(),$e.setTouchAction(W,j)};te.addEventListener("pointerdown",de(!0));for(const j of["pointerup","pointercancel","pointerleave"])te.addEventListener(j,de(!1));y.append(te)}let Ke=!1;const xt=()=>{var W;if($e.device==="keyboard")try{const te=c.requestPointerLock();(W=te==null?void 0:te.catch)==null||W.call(te,()=>{})}catch{}},mt=()=>{document.pointerLockElement&&document.exitPointerLock(),Ke=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?Ke=!0:Ke&&me==="playing"&&(Ke=!1,gt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&me==="playing"&&gt()}),c.addEventListener("pointerdown",W=>{window.focus(),me==="playing"&&W.pointerType==="mouse"&&xt()});const Ve=n.setup(Fe),lt={};for(const W of n.options||[])lt[W.id]=((_e=W.choices[0])==null?void 0:_e.id)??"";let Wt=0,wt=0;const Xt=()=>{oe(),$e.releaseAll(),Ve.start({...lt}),Wt=0,wt=0,N=0,me="playing",ue(null),A.resume(),xn.gameplayStart(),xt(),L=!1,b=0},gt=()=>{me==="playing"&&(me="paused",$e.releaseAll(),mt(),A.suspend(),ue("pause"))},Yt=()=>{me==="paused"&&(me="playing",ue(null),A.resume(),xt())},$=()=>{oe(),me="title",A.resume(),ue("title")};xn.onPause(()=>gt()),xn.onContinue(()=>{me!=="ended"||fe||!xv||!Ve.resume||($e.releaseAll(),Ve.resume(),me="playing",ue(null),A.resume())}),window.addEventListener("keydown",W=>{W.code!=="Enter"||W.repeat||tt!=="title"&&tt!=="ended"&&tt!=="pause"||(W.preventDefault(),tt==="pause"?Yt():Xt())});const Lt=W=>{var te;W&&(window.parent===window||(te=navigator.userActivation)!=null&&te.hasBeenActive)&&W.focus({preventScroll:!0})};let tt=null,ht=!1;function Te(){const W=ht&&tt===null;y.hidden===W&&(X=null,ee=!0),y.hidden=!W,T.hidden=!W}let vt="title";const Pe=(W,te,de,j=!1)=>Ce("button",{id:W,type:"button",class:j?"toki-button toki-primary":"toki-button",text:te,onclick:de}),Be=(W,te,de,j)=>Ce("div",{class:"toki-field"},[Ce("span",{class:"toki-label",text:W}),Ce("div",{class:"toki-segmented",role:"group","aria-label":W},te.map(ve=>Ce("button",{type:"button",class:"toki-segment","aria-pressed":String(de()===ve.id),text:ve.label,onclick:()=>{j(ve.id),ue(tt)}})))]),U=(W,te,de,j,ve,De)=>{const xe=Ce("input",{type:"range",min:te,max:de,step:j,value:ve,"aria-label":W,oninput:()=>{De(Number(xe.value)),s()}});return Ce("label",{class:"toki-field"},[Ce("span",{class:"toki-label",text:W}),xe])},C=(W,te,de)=>{const j=Ce("input",{type:"checkbox","aria-label":W,oninput:()=>{de(j.checked),s()}});return j.checked=te,Ce("label",{class:"toki-field toki-toggle"},[Ce("span",{class:"toki-label",text:W}),j])},Q=()=>Am.length>0&&xn.hasStore()?Pe("toki-store","Store",()=>xn.openStore()):null;function ue(W){if(tt=W,Te(),M.hidden=W===null,M.dataset.screen=W??"",d.hidden=me!=="playing"&&me!=="paused",X=null,W===null){M.replaceChildren(),Lt(c);return}let te;if(W==="title")te=Ce("div",{class:"toki-panel toki-title"},[Ce("h1",{text:Un(n.title)}),Ce("p",{class:"toki-tagline",text:Un(n.tagline)}),Ce("p",{class:"toki-briefing",text:Un(n.briefing)}),...(n.options||[]).map(de=>Be(Un(de.label),de.choices.map(j=>({id:j.id,label:Un(j.label)})),()=>lt[de.id],j=>{lt[de.id]=j})),Ce("div",{class:"toki-row"},[Pe("toki-play","Play",Xt,!0),Q(),Pe("toki-settings","Settings",()=>{vt="title",ue("settings")}),Pe("toki-controls","Controls",()=>{vt="title",ue("controls")})])]);else if(W==="pause")te=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Paused"}),Ce("div",{class:"toki-column"},[Pe("toki-resume","Resume",Yt,!0),Q(),Pe("toki-settings","Settings",()=>{vt="pause",ue("settings")}),Pe("toki-controls","Controls",()=>{vt="pause",ue("controls")}),Pe("toki-restart","Restart",Xt),Pe("toki-title","Quit to title",$)])]);else if(W==="ended"){const de=Math.max(0,Math.floor(Ve.snapshot().score||0)),j=ve=>ve.toLocaleString("en-US");te=Ce("div",{class:`toki-panel toki-ended ${fe?"toki-won":"toki-lost"}`},[Ce("p",{class:"toki-tagline",text:fe?"Run complete":"Run over"}),Ce("h2",{text:Un(be.title)||(fe?"You made it":"Not this time")}),be.reason?Ce("p",{class:"toki-briefing",text:Un(be.reason)}):null,Ce("div",{class:"toki-scoreline"},[Ce("div",{class:"toki-score"},[Ce("span",{class:"toki-label",text:"Score"}),Ce("strong",{text:j(de)})]),Ce("div",{class:"toki-score toki-best"},[Ce("span",{class:"toki-label",text:be.newBest?"New best":"Best"}),Ce("strong",{text:j(Math.max(r,de))})])]),be.results.length?Ce("dl",{class:"toki-results"},be.results.flatMap(ve=>[Ce("dt",{text:Un(ve.label)}),Ce("dd",{text:Un(ve.value)})])):null,Ce("div",{class:"toki-row"},[Pe("toki-again","Play again",Xt,!0),!fe&&xv&&Ve.resume&&xn.hasContinue()?Pe("toki-continue","Continue",()=>xn.offerContinue()):null,Q(),Pe("toki-title","Title",$)])])}else if(W==="settings")te=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Settings"}),U("Volume",0,1,.05,t.volume,de=>{t.volume=de,R.gain.value=de}),U("Look sensitivity",.2,3,.1,t.sensitivity,de=>{t.sensitivity=de}),C("Invert look up and down",t.invertY,de=>{t.invertY=de}),Be("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,de=>{t.quality=de,w.shadowMap.enabled=de!=="low",P=1,L=!1,b=0,I(),s()}),C("Reduce motion",t.reducedMotion,de=>{t.reducedMotion=de}),Ce("div",{class:"toki-row"},[Pe("toki-back","Back",()=>ue(vt),!0)])]);else{const de=[["Move",gv[0][1],"Left stick"],["Look",gv[1][1],"Right stick"],...qe.map(j=>[n.actions[j],vv[j].keyboard,vv[j].controller]),["Pause","Esc or P","Start"]];te=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Controls"}),Ce("table",{class:"toki-table"},[Ce("thead",{},[Ce("tr",{},[Ce("th",{text:""}),Ce("th",{text:"Keyboard and mouse"}),Ce("th",{text:"Controller"})])]),Ce("tbody",{},de.map(([j,ve,De])=>Ce("tr",{},[Ce("th",{text:j}),Ce("td",{text:ve}),Ce("td",{text:De})])))]),Ce("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ce("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ce("div",{class:"toki-row"},[Pe("toki-back","Back",()=>ue(vt),!0)])])}M.replaceChildren(te),M.scrollTop=0,Lt(te.querySelector(".toki-primary"))}const he=()=>{var de;const W=e.clientWidth||1,te=e.clientHeight||1;I(),w.setSize(W,te,!1),Ve.camera.aspect=W/te,Ve.camera.updateProjectionMatrix(),u.width=W,u.height=te,X=null,ee=!0,(de=Ve.resize)==null||de.call(Ve,W,te)};new ResizeObserver(he).observe(e),he();const ye=new B,we=new B;let ce=vc;const le=()=>{const W=Ve.scene,te={...vc,environment:W.environment!==null,fog:W.fog!==null,post:typeof Ve.render=="function"};return W.traverseVisible(de=>{if(de instanceof al){te.lights+=1,de.castShadow&&(te.shadowLights+=1);return}if(!(de instanceof it))return;te.meshes+=1,de.castShadow&&(te.casters+=1);const j=Array.isArray(de.material)?de.material[0]:de.material;j&&(j instanceof ot?(te.lit+=1,(j.map||j.bumpMap||j.normalMap||j.roughnessMap)&&(te.textured+=1),(j.bumpMap||j.normalMap)&&(te.relief+=1),(te.environment||j.envMap)&&(te.reflecting+=1)):j instanceof Ow||j instanceof Fw||j instanceof Eg?(te.lit+=1,(j.map||j.bumpMap||j.normalMap)&&(te.textured+=1),(j.bumpMap||j.normalMap)&&(te.relief+=1),!(j instanceof Eg)&&j.envMap&&(te.reflecting+=1)):j instanceof ti?te.unlit+=1:te.custom+=1)}),te},pe=[];let V=performance.now(),se=0,ae=0;const G=W=>{var Mt;const te=(W-V)/1e3;V=W;const de=Math.min(Math.max(te,0),1/20);if(ae+=1,ee){ee=!1;const Tt=ie.layout();for(const It of ne)It(Tt)}me==="playing"?($e.beginFrame(de),Ve.update(de,$e),Wt+=1,wt+=de):(me==="title"||me==="ended")&&((Mt=Ve.idle)==null||Mt.call(Ve,de)),w.info.reset(),Ve.render?Ve.render(w):w.render(Ve.scene,Ve.camera);const j=te>.25;me!=="paused"&&!j&&(pe.push(te),pe.length>90&&pe.shift());const ve=pe.reduce((Tt,It)=>Tt+It,0)/Math.max(1,pe.length),De=ve>0?1/ve:0;if(ae%6===0&&A.state==="running"){D.getFloatTimeDomainData(H);let Tt=0;for(let It=0;It<H.length;It+=1)Tt+=H[It]*H[It];N=Math.max(N,Math.sqrt(Tt/H.length))}if(j)se=0;else if(me!=="paused"&&pe.length>=45&&!L){if(b>0)De<b*1.1&&(L=!0,P=1,I(),pe.length=0),b=0,se=0;else if(se=De<50?se+te:0,se>1.5&&P>.5){const Tt=P===1;Tt&&(b=De),P=Math.max(.5,P*(Tt?.7:.85)),I(),se=0,pe.length=0}}(ae===2||ae%60===0)&&(ce=le());const xe=Ve.snapshot();Ve.camera.getWorldPosition(we),Ve.camera.getWorldDirection(ye);const Qe={phase:me,score:Math.max(0,Math.floor(xe.score||0)),progress:Math.min(1,Math.max(0,xe.progress||0)),health:Math.min(1,Math.max(0,xe.health??1)),stats:xe.stats||{},tick:Wt,runSeconds:wt,fps:De,triangles:w.info.render.triangles,drawCalls:w.info.render.calls,shadows:w.shadowMap.enabled,look:ce,audioPeak:N,camera:[we.x,we.y,we.z],yaw:Math.atan2(ye.x,ye.z),pitch:Math.asin(Math.max(-1,Math.min(1,ye.y))),device:$e.device};xn.report(Qe),ae===2&&xn.ready(),window.requestAnimationFrame(G)};ue("title"),window.requestAnimationFrame(G)}function cR(){const n=fo.useRef(null),e=fo.useRef(!1);return fo.useEffect(()=>{e.current||!n.current||(e.current=!0,lR(jb,n.current))},[]),Lv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Ux(document.getElementById("root")).render(Lv.jsx(cR,{}));
