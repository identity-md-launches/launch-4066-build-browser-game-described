(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Uv={exports:{}},Iu={},zv={exports:{}},pt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var al=Symbol.for("react.element"),Z_=Symbol.for("react.portal"),J_=Symbol.for("react.fragment"),Q_=Symbol.for("react.strict_mode"),j_=Symbol.for("react.profiler"),ey=Symbol.for("react.provider"),ty=Symbol.for("react.context"),ny=Symbol.for("react.forward_ref"),iy=Symbol.for("react.suspense"),ry=Symbol.for("react.memo"),sy=Symbol.for("react.lazy"),X0=Symbol.iterator;function ay(n){return n===null||typeof n!="object"?null:(n=X0&&n[X0]||n["@@iterator"],typeof n=="function"?n:null)}var Fv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ov=Object.assign,kv={};function Ua(n,e,t){this.props=n,this.context=e,this.refs=kv,this.updater=t||Fv}Ua.prototype.isReactComponent={};Ua.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ua.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Bv(){}Bv.prototype=Ua.prototype;function mp(n,e,t){this.props=n,this.context=e,this.refs=kv,this.updater=t||Fv}var gp=mp.prototype=new Bv;gp.constructor=mp;Ov(gp,Ua.prototype);gp.isPureReactComponent=!0;var q0=Array.isArray,Hv=Object.prototype.hasOwnProperty,vp={current:null},Gv={key:!0,ref:!0,__self:!0,__source:!0};function Vv(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Hv.call(e,i)&&!Gv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:al,type:n,key:s,ref:a,props:r,_owner:vp.current}}function oy(n,e){return{$$typeof:al,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function xp(n){return typeof n=="object"&&n!==null&&n.$$typeof===al}function ly(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Y0=/\/+/g;function nh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?ly(""+n.key):e.toString(36)}function wc(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case al:case Z_:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+nh(a,0):i,q0(r)?(t="",n!=null&&(t=n.replace(Y0,"$&/")+"/"),wc(r,e,t,"",function(c){return c})):r!=null&&(xp(r)&&(r=oy(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Y0,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",q0(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+nh(s,o);a+=wc(s,e,t,l,r)}else if(l=ay(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+nh(s,o++),a+=wc(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function gl(n,e,t){if(n==null)return n;var i=[],r=0;return wc(n,i,"","",function(s){return e.call(t,s,r++)}),i}function cy(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Wn={current:null},Ec={transition:null},uy={ReactCurrentDispatcher:Wn,ReactCurrentBatchConfig:Ec,ReactCurrentOwner:vp};function Wv(){throw Error("act(...) is not supported in production builds of React.")}pt.Children={map:gl,forEach:function(n,e,t){gl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return gl(n,function(){e++}),e},toArray:function(n){return gl(n,function(e){return e})||[]},only:function(n){if(!xp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};pt.Component=Ua;pt.Fragment=J_;pt.Profiler=j_;pt.PureComponent=mp;pt.StrictMode=Q_;pt.Suspense=iy;pt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=uy;pt.act=Wv;pt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Ov({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=vp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)Hv.call(e,l)&&!Gv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:al,type:n.type,key:r,ref:s,props:i,_owner:a}};pt.createContext=function(n){return n={$$typeof:ty,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:ey,_context:n},n.Consumer=n};pt.createElement=Vv;pt.createFactory=function(n){var e=Vv.bind(null,n);return e.type=n,e};pt.createRef=function(){return{current:null}};pt.forwardRef=function(n){return{$$typeof:ny,render:n}};pt.isValidElement=xp;pt.lazy=function(n){return{$$typeof:sy,_payload:{_status:-1,_result:n},_init:cy}};pt.memo=function(n,e){return{$$typeof:ry,type:n,compare:e===void 0?null:e}};pt.startTransition=function(n){var e=Ec.transition;Ec.transition={};try{n()}finally{Ec.transition=e}};pt.unstable_act=Wv;pt.useCallback=function(n,e){return Wn.current.useCallback(n,e)};pt.useContext=function(n){return Wn.current.useContext(n)};pt.useDebugValue=function(){};pt.useDeferredValue=function(n){return Wn.current.useDeferredValue(n)};pt.useEffect=function(n,e){return Wn.current.useEffect(n,e)};pt.useId=function(){return Wn.current.useId()};pt.useImperativeHandle=function(n,e,t){return Wn.current.useImperativeHandle(n,e,t)};pt.useInsertionEffect=function(n,e){return Wn.current.useInsertionEffect(n,e)};pt.useLayoutEffect=function(n,e){return Wn.current.useLayoutEffect(n,e)};pt.useMemo=function(n,e){return Wn.current.useMemo(n,e)};pt.useReducer=function(n,e,t){return Wn.current.useReducer(n,e,t)};pt.useRef=function(n){return Wn.current.useRef(n)};pt.useState=function(n){return Wn.current.useState(n)};pt.useSyncExternalStore=function(n,e,t){return Wn.current.useSyncExternalStore(n,e,t)};pt.useTransition=function(){return Wn.current.useTransition()};pt.version="18.3.1";zv.exports=pt;var _o=zv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var hy=_o,fy=Symbol.for("react.element"),dy=Symbol.for("react.fragment"),py=Object.prototype.hasOwnProperty,my=hy.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,gy={key:!0,ref:!0,__self:!0,__source:!0};function Xv(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)py.call(e,i)&&!gy.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:fy,type:n,key:s,ref:a,props:r,_owner:my.current}}Iu.Fragment=dy;Iu.jsx=Xv;Iu.jsxs=Xv;Uv.exports=Iu;var qv=Uv.exports;const Tc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},vy="arcade-sdk",xy="arcade-host",Yv=2,bf=/^[a-z][a-z0-9-]{1,23}$/,$v=4096;let bc={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:Tc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},$0=!1,Af=new Set,Rf="",Cf=null,yo=!1,Pf=null,uo=!1,Ac="",ho=null;function cs(n){window.parent!==window&&window.parent.postMessage({ns:vy,v:Yv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==xy||e.v!==Yv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Af=new Set(e.owned.filter(t=>typeof t=="string"&&bf.test(t))),typeof e.saved=="string"&&e.saved.length<=$v&&(Rf=e.saved),uo=e.store===!0,Ac=typeof e.coin=="string"&&bf.test(e.coin)?e.coin:"",ho==null||ho(),ho=null):e.type==="continue"&&yo&&Cf?(yo=!1,Cf()):e.type==="pause"&&Pf&&Pf())});function _y(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);ho=()=>{window.clearTimeout(t),e()},cs({type:"hello"})})}const Sn={ready(){$0||($0=!0,cs({type:"ready"}))},gameplayStart(){yo=!1,cs({type:"gameplayStart"})},gameOver(n,e){yo=!e,cs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){bc=n},owns(n){return Af.has(n)},setOwnedForPreview(n){Af=new Set(n.filter(e=>bf.test(e)))},onContinue(n){Cf=n},onPause(n){Pf=n},hasStore(){return uo},hasContinue(){return uo&&Ac!==""},openStore(){uo&&cs({type:"store"})},offerContinue(){uo&&Ac&&yo&&cs({type:"store",item:Ac})},loadSaved(){return Rf},save(n){n.length>$v||(Rf=n,cs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...bc,stats:{...bc.stats},camera:[...bc.camera]}),writable:!1,configurable:!1});var Kv={exports:{}},ui={},Zv={exports:{}},Jv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(z,U){var X=z.length;z.push(U);e:for(;0<X;){var R=X-1>>>1,V=z[R];if(0<r(V,U))z[R]=U,z[X]=V,X=R;else break e}}function t(z){return z.length===0?null:z[0]}function i(z){if(z.length===0)return null;var U=z[0],X=z.pop();if(X!==U){z[0]=X;e:for(var R=0,V=z.length,te=V>>>1;R<te;){var Z=2*(R+1)-1,ee=z[Z],ue=Z+1,se=z[ue];if(0>r(ee,X))ue<V&&0>r(se,ee)?(z[R]=se,z[ue]=X,R=ue):(z[R]=ee,z[Z]=X,R=Z);else if(ue<V&&0>r(se,X))z[R]=se,z[ue]=X,R=ue;else break e}}return U}function r(z,U){var X=z.sortIndex-U.sortIndex;return X!==0?X:z.id-U.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],c=[],u=1,h=null,m=3,f=!1,g=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(z){for(var U=t(c);U!==null;){if(U.callback===null)i(c);else if(U.startTime<=z)i(c),U.sortIndex=U.expirationTime,e(l,U);else break;U=t(c)}}function y(z){if(M=!1,x(z),!g)if(t(l)!==null)g=!0,k(w);else{var U=t(c);U!==null&&I(y,U.startTime-z)}}function w(z,U){g=!1,M&&(M=!1,d(S),S=-1),f=!0;var X=m;try{for(x(U),h=t(l);h!==null&&(!(h.expirationTime>U)||z&&!N());){var R=h.callback;if(typeof R=="function"){h.callback=null,m=h.priorityLevel;var V=R(h.expirationTime<=U);U=n.unstable_now(),typeof V=="function"?h.callback=V:h===t(l)&&i(l),x(U)}else i(l);h=t(l)}if(h!==null)var te=!0;else{var Z=t(c);Z!==null&&I(y,Z.startTime-U),te=!1}return te}finally{h=null,m=X,f=!1}}var E=!1,_=null,S=-1,P=5,T=-1;function N(){return!(n.unstable_now()-T<P)}function L(){if(_!==null){var z=n.unstable_now();T=z;var U=!0;try{U=_(!0,z)}finally{U?H():(E=!1,_=null)}}else E=!1}var H;if(typeof p=="function")H=function(){p(L)};else if(typeof MessageChannel<"u"){var b=new MessageChannel,F=b.port2;b.port1.onmessage=L,H=function(){F.postMessage(null)}}else H=function(){v(L,0)};function k(z){_=z,E||(E=!0,H())}function I(z,U){S=v(function(){z(n.unstable_now())},U)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(z){z.callback=null},n.unstable_continueExecution=function(){g||f||(g=!0,k(w))},n.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<z?Math.floor(1e3/z):5},n.unstable_getCurrentPriorityLevel=function(){return m},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(z){switch(m){case 1:case 2:case 3:var U=3;break;default:U=m}var X=m;m=U;try{return z()}finally{m=X}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(z,U){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var X=m;m=z;try{return U()}finally{m=X}},n.unstable_scheduleCallback=function(z,U,X){var R=n.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?R+X:R):X=R,z){case 1:var V=-1;break;case 2:V=250;break;case 5:V=1073741823;break;case 4:V=1e4;break;default:V=5e3}return V=X+V,z={id:u++,callback:U,priorityLevel:z,startTime:X,expirationTime:V,sortIndex:-1},X>R?(z.sortIndex=X,e(c,z),t(l)===null&&z===t(c)&&(M?(d(S),S=-1):M=!0,I(y,X-R))):(z.sortIndex=V,e(l,z),g||f||(g=!0,k(w))),z},n.unstable_shouldYield=N,n.unstable_wrapCallback=function(z){var U=m;return function(){var X=m;m=U;try{return z.apply(this,arguments)}finally{m=X}}}})(Jv);Zv.exports=Jv;var yy=Zv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var My=_o,ci=yy;function be(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Qv=new Set,Do={};function bs(n,e){Sa(n,e),Sa(n+"Capture",e)}function Sa(n,e){for(Do[n]=e,n=0;n<e.length;n++)Qv.add(e[n])}var mr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lf=Object.prototype.hasOwnProperty,Sy=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,K0={},Z0={};function wy(n){return Lf.call(Z0,n)?!0:Lf.call(K0,n)?!1:Sy.test(n)?Z0[n]=!0:(K0[n]=!0,!1)}function Ey(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function Ty(n,e,t,i){if(e===null||typeof e>"u"||Ey(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Xn(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var Mn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){Mn[n]=new Xn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];Mn[e]=new Xn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){Mn[n]=new Xn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){Mn[n]=new Xn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){Mn[n]=new Xn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){Mn[n]=new Xn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){Mn[n]=new Xn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){Mn[n]=new Xn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){Mn[n]=new Xn(n,5,!1,n.toLowerCase(),null,!1,!1)});var _p=/[\-:]([a-z])/g;function yp(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(_p,yp);Mn[e]=new Xn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(_p,yp);Mn[e]=new Xn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(_p,yp);Mn[e]=new Xn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){Mn[n]=new Xn(n,1,!1,n.toLowerCase(),null,!1,!1)});Mn.xlinkHref=new Xn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){Mn[n]=new Xn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Mp(n,e,t,i){var r=Mn.hasOwnProperty(e)?Mn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Ty(e,t,r,i)&&(t=null),i||r===null?wy(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var _r=My.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,vl=Symbol.for("react.element"),na=Symbol.for("react.portal"),ia=Symbol.for("react.fragment"),Sp=Symbol.for("react.strict_mode"),If=Symbol.for("react.profiler"),jv=Symbol.for("react.provider"),e1=Symbol.for("react.context"),wp=Symbol.for("react.forward_ref"),Nf=Symbol.for("react.suspense"),Df=Symbol.for("react.suspense_list"),Ep=Symbol.for("react.memo"),Rr=Symbol.for("react.lazy"),t1=Symbol.for("react.offscreen"),J0=Symbol.iterator;function Va(n){return n===null||typeof n!="object"?null:(n=J0&&n[J0]||n["@@iterator"],typeof n=="function"?n:null)}var Xt=Object.assign,ih;function fo(n){if(ih===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ih=e&&e[1]||""}return`
`+ih+n}var rh=!1;function sh(n,e){if(!n||rh)return"";rh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{rh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?fo(n):""}function by(n){switch(n.tag){case 5:return fo(n.type);case 16:return fo("Lazy");case 13:return fo("Suspense");case 19:return fo("SuspenseList");case 0:case 2:case 15:return n=sh(n.type,!1),n;case 11:return n=sh(n.type.render,!1),n;case 1:return n=sh(n.type,!0),n;default:return""}}function Uf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ia:return"Fragment";case na:return"Portal";case If:return"Profiler";case Sp:return"StrictMode";case Nf:return"Suspense";case Df:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case e1:return(n.displayName||"Context")+".Consumer";case jv:return(n._context.displayName||"Context")+".Provider";case wp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Ep:return e=n.displayName||null,e!==null?e:Uf(n.type)||"Memo";case Rr:e=n._payload,n=n._init;try{return Uf(n(e))}catch{}}return null}function Ay(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Uf(e);case 8:return e===Sp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Yr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function n1(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Ry(n){var e=n1(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function xl(n){n._valueTracker||(n._valueTracker=Ry(n))}function i1(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=n1(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function Yc(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function zf(n,e){var t=e.checked;return Xt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Q0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Yr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function r1(n,e){e=e.checked,e!=null&&Mp(n,"checked",e,!1)}function Ff(n,e){r1(n,e);var t=Yr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Of(n,e.type,t):e.hasOwnProperty("defaultValue")&&Of(n,e.type,Yr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function j0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Of(n,e,t){(e!=="number"||Yc(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var po=Array.isArray;function ma(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Yr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function kf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(be(91));return Xt({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function em(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(be(92));if(po(t)){if(1<t.length)throw Error(be(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Yr(t)}}function s1(n,e){var t=Yr(e.value),i=Yr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function tm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function a1(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Bf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?a1(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var _l,o1=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(_l=_l||document.createElement("div"),_l.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=_l.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Uo(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var Mo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Cy=["Webkit","ms","Moz","O"];Object.keys(Mo).forEach(function(n){Cy.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),Mo[e]=Mo[n]})});function l1(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||Mo.hasOwnProperty(n)&&Mo[n]?(""+e).trim():e+"px"}function c1(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=l1(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var Py=Xt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Hf(n,e){if(e){if(Py[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(be(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(be(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(be(61))}if(e.style!=null&&typeof e.style!="object")throw Error(be(62))}}function Gf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vf=null;function Tp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Wf=null,ga=null,va=null;function nm(n){if(n=cl(n)){if(typeof Wf!="function")throw Error(be(280));var e=n.stateNode;e&&(e=Fu(e),Wf(n.stateNode,n.type,e))}}function u1(n){ga?va?va.push(n):va=[n]:ga=n}function h1(){if(ga){var n=ga,e=va;if(va=ga=null,nm(n),e)for(n=0;n<e.length;n++)nm(e[n])}}function f1(n,e){return n(e)}function d1(){}var ah=!1;function p1(n,e,t){if(ah)return n(e,t);ah=!0;try{return f1(n,e,t)}finally{ah=!1,(ga!==null||va!==null)&&(d1(),h1())}}function zo(n,e){var t=n.stateNode;if(t===null)return null;var i=Fu(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(be(231,e,typeof t));return t}var Xf=!1;if(mr)try{var Wa={};Object.defineProperty(Wa,"passive",{get:function(){Xf=!0}}),window.addEventListener("test",Wa,Wa),window.removeEventListener("test",Wa,Wa)}catch{Xf=!1}function Ly(n,e,t,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var So=!1,$c=null,Kc=!1,qf=null,Iy={onError:function(n){So=!0,$c=n}};function Ny(n,e,t,i,r,s,a,o,l){So=!1,$c=null,Ly.apply(Iy,arguments)}function Dy(n,e,t,i,r,s,a,o,l){if(Ny.apply(this,arguments),So){if(So){var c=$c;So=!1,$c=null}else throw Error(be(198));Kc||(Kc=!0,qf=c)}}function As(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function m1(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function im(n){if(As(n)!==n)throw Error(be(188))}function Uy(n){var e=n.alternate;if(!e){if(e=As(n),e===null)throw Error(be(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return im(r),n;if(s===i)return im(r),e;s=s.sibling}throw Error(be(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(be(189))}}if(t.alternate!==i)throw Error(be(190))}if(t.tag!==3)throw Error(be(188));return t.stateNode.current===t?n:e}function g1(n){return n=Uy(n),n!==null?v1(n):null}function v1(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=v1(n);if(e!==null)return e;n=n.sibling}return null}var x1=ci.unstable_scheduleCallback,rm=ci.unstable_cancelCallback,zy=ci.unstable_shouldYield,Fy=ci.unstable_requestPaint,Qt=ci.unstable_now,Oy=ci.unstable_getCurrentPriorityLevel,bp=ci.unstable_ImmediatePriority,_1=ci.unstable_UserBlockingPriority,Zc=ci.unstable_NormalPriority,ky=ci.unstable_LowPriority,y1=ci.unstable_IdlePriority,Nu=null,Zi=null;function By(n){if(Zi&&typeof Zi.onCommitFiberRoot=="function")try{Zi.onCommitFiberRoot(Nu,n,void 0,(n.current.flags&128)===128)}catch{}}var Fi=Math.clz32?Math.clz32:Vy,Hy=Math.log,Gy=Math.LN2;function Vy(n){return n>>>=0,n===0?32:31-(Hy(n)/Gy|0)|0}var yl=64,Ml=4194304;function mo(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Jc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=mo(o):(s&=a,s!==0&&(i=mo(s)))}else a=t&~r,a!==0?i=mo(a):s!==0&&(i=mo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Fi(e),r=1<<t,i|=n[t],e&=~r;return i}function Wy(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xy(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-Fi(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=Wy(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function Yf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function M1(){var n=yl;return yl<<=1,!(yl&4194240)&&(yl=64),n}function oh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function ol(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Fi(e),n[e]=t}function qy(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Fi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Ap(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Fi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Lt=0;function S1(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var w1,Rp,E1,T1,b1,$f=!1,Sl=[],Or=null,kr=null,Br=null,Fo=new Map,Oo=new Map,Lr=[],Yy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function sm(n,e){switch(n){case"focusin":case"focusout":Or=null;break;case"dragenter":case"dragleave":kr=null;break;case"mouseover":case"mouseout":Br=null;break;case"pointerover":case"pointerout":Fo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Oo.delete(e.pointerId)}}function Xa(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=cl(e),e!==null&&Rp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function $y(n,e,t,i,r){switch(e){case"focusin":return Or=Xa(Or,n,e,t,i,r),!0;case"dragenter":return kr=Xa(kr,n,e,t,i,r),!0;case"mouseover":return Br=Xa(Br,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return Fo.set(s,Xa(Fo.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Oo.set(s,Xa(Oo.get(s)||null,n,e,t,i,r)),!0}return!1}function A1(n){var e=ds(n.target);if(e!==null){var t=As(e);if(t!==null){if(e=t.tag,e===13){if(e=m1(t),e!==null){n.blockedOn=e,b1(n.priority,function(){E1(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Rc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Kf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Vf=i,t.target.dispatchEvent(i),Vf=null}else return e=cl(t),e!==null&&Rp(e),n.blockedOn=t,!1;e.shift()}return!0}function am(n,e,t){Rc(n)&&t.delete(e)}function Ky(){$f=!1,Or!==null&&Rc(Or)&&(Or=null),kr!==null&&Rc(kr)&&(kr=null),Br!==null&&Rc(Br)&&(Br=null),Fo.forEach(am),Oo.forEach(am)}function qa(n,e){n.blockedOn===e&&(n.blockedOn=null,$f||($f=!0,ci.unstable_scheduleCallback(ci.unstable_NormalPriority,Ky)))}function ko(n){function e(r){return qa(r,n)}if(0<Sl.length){qa(Sl[0],n);for(var t=1;t<Sl.length;t++){var i=Sl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Or!==null&&qa(Or,n),kr!==null&&qa(kr,n),Br!==null&&qa(Br,n),Fo.forEach(e),Oo.forEach(e),t=0;t<Lr.length;t++)i=Lr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Lr.length&&(t=Lr[0],t.blockedOn===null);)A1(t),t.blockedOn===null&&Lr.shift()}var xa=_r.ReactCurrentBatchConfig,Qc=!0;function Zy(n,e,t,i){var r=Lt,s=xa.transition;xa.transition=null;try{Lt=1,Cp(n,e,t,i)}finally{Lt=r,xa.transition=s}}function Jy(n,e,t,i){var r=Lt,s=xa.transition;xa.transition=null;try{Lt=4,Cp(n,e,t,i)}finally{Lt=r,xa.transition=s}}function Cp(n,e,t,i){if(Qc){var r=Kf(n,e,t,i);if(r===null)vh(n,e,i,jc,t),sm(n,i);else if($y(r,n,e,t,i))i.stopPropagation();else if(sm(n,i),e&4&&-1<Yy.indexOf(n)){for(;r!==null;){var s=cl(r);if(s!==null&&w1(s),s=Kf(n,e,t,i),s===null&&vh(n,e,i,jc,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else vh(n,e,i,null,t)}}var jc=null;function Kf(n,e,t,i){if(jc=null,n=Tp(i),n=ds(n),n!==null)if(e=As(n),e===null)n=null;else if(t=e.tag,t===13){if(n=m1(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return jc=n,null}function R1(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Oy()){case bp:return 1;case _1:return 4;case Zc:case ky:return 16;case y1:return 536870912;default:return 16}default:return 16}}var Dr=null,Pp=null,Cc=null;function C1(){if(Cc)return Cc;var n,e=Pp,t=e.length,i,r="value"in Dr?Dr.value:Dr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Cc=r.slice(n,1<i?1-i:void 0)}function Pc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function wl(){return!0}function om(){return!1}function hi(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?wl:om,this.isPropagationStopped=om,this}return Xt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=wl)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=wl)},persist:function(){},isPersistent:wl}),e}var za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lp=hi(za),ll=Xt({},za,{view:0,detail:0}),Qy=hi(ll),lh,ch,Ya,Du=Xt({},ll,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ip,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ya&&(Ya&&n.type==="mousemove"?(lh=n.screenX-Ya.screenX,ch=n.screenY-Ya.screenY):ch=lh=0,Ya=n),lh)},movementY:function(n){return"movementY"in n?n.movementY:ch}}),lm=hi(Du),jy=Xt({},Du,{dataTransfer:0}),eM=hi(jy),tM=Xt({},ll,{relatedTarget:0}),uh=hi(tM),nM=Xt({},za,{animationName:0,elapsedTime:0,pseudoElement:0}),iM=hi(nM),rM=Xt({},za,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),sM=hi(rM),aM=Xt({},za,{data:0}),cm=hi(aM),oM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=cM[n])?!!e[n]:!1}function Ip(){return uM}var hM=Xt({},ll,{key:function(n){if(n.key){var e=oM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Pc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?lM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ip,charCode:function(n){return n.type==="keypress"?Pc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Pc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),fM=hi(hM),dM=Xt({},Du,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),um=hi(dM),pM=Xt({},ll,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ip}),mM=hi(pM),gM=Xt({},za,{propertyName:0,elapsedTime:0,pseudoElement:0}),vM=hi(gM),xM=Xt({},Du,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),_M=hi(xM),yM=[9,13,27,32],Np=mr&&"CompositionEvent"in window,wo=null;mr&&"documentMode"in document&&(wo=document.documentMode);var MM=mr&&"TextEvent"in window&&!wo,P1=mr&&(!Np||wo&&8<wo&&11>=wo),hm=" ",fm=!1;function L1(n,e){switch(n){case"keyup":return yM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function I1(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ra=!1;function SM(n,e){switch(n){case"compositionend":return I1(e);case"keypress":return e.which!==32?null:(fm=!0,hm);case"textInput":return n=e.data,n===hm&&fm?null:n;default:return null}}function wM(n,e){if(ra)return n==="compositionend"||!Np&&L1(n,e)?(n=C1(),Cc=Pp=Dr=null,ra=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return P1&&e.locale!=="ko"?null:e.data;default:return null}}var EM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!EM[n.type]:e==="textarea"}function N1(n,e,t,i){u1(i),e=eu(e,"onChange"),0<e.length&&(t=new Lp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var Eo=null,Bo=null;function TM(n){W1(n,0)}function Uu(n){var e=oa(n);if(i1(e))return n}function bM(n,e){if(n==="change")return e}var D1=!1;if(mr){var hh;if(mr){var fh="oninput"in document;if(!fh){var pm=document.createElement("div");pm.setAttribute("oninput","return;"),fh=typeof pm.oninput=="function"}hh=fh}else hh=!1;D1=hh&&(!document.documentMode||9<document.documentMode)}function mm(){Eo&&(Eo.detachEvent("onpropertychange",U1),Bo=Eo=null)}function U1(n){if(n.propertyName==="value"&&Uu(Bo)){var e=[];N1(e,Bo,n,Tp(n)),p1(TM,e)}}function AM(n,e,t){n==="focusin"?(mm(),Eo=e,Bo=t,Eo.attachEvent("onpropertychange",U1)):n==="focusout"&&mm()}function RM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Uu(Bo)}function CM(n,e){if(n==="click")return Uu(e)}function PM(n,e){if(n==="input"||n==="change")return Uu(e)}function LM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var ki=typeof Object.is=="function"?Object.is:LM;function Ho(n,e){if(ki(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Lf.call(e,r)||!ki(n[r],e[r]))return!1}return!0}function gm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function vm(n,e){var t=gm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=gm(t)}}function z1(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?z1(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function F1(){for(var n=window,e=Yc();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=Yc(n.document)}return e}function Dp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function IM(n){var e=F1(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&z1(t.ownerDocument.documentElement,t)){if(i!==null&&Dp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=vm(t,s);var a=vm(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var NM=mr&&"documentMode"in document&&11>=document.documentMode,sa=null,Zf=null,To=null,Jf=!1;function xm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Jf||sa==null||sa!==Yc(i)||(i=sa,"selectionStart"in i&&Dp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),To&&Ho(To,i)||(To=i,i=eu(Zf,"onSelect"),0<i.length&&(e=new Lp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=sa)))}function El(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var aa={animationend:El("Animation","AnimationEnd"),animationiteration:El("Animation","AnimationIteration"),animationstart:El("Animation","AnimationStart"),transitionend:El("Transition","TransitionEnd")},dh={},O1={};mr&&(O1=document.createElement("div").style,"AnimationEvent"in window||(delete aa.animationend.animation,delete aa.animationiteration.animation,delete aa.animationstart.animation),"TransitionEvent"in window||delete aa.transitionend.transition);function zu(n){if(dh[n])return dh[n];if(!aa[n])return n;var e=aa[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in O1)return dh[n]=e[t];return n}var k1=zu("animationend"),B1=zu("animationiteration"),H1=zu("animationstart"),G1=zu("transitionend"),V1=new Map,_m="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zr(n,e){V1.set(n,e),bs(e,[n])}for(var ph=0;ph<_m.length;ph++){var mh=_m[ph],DM=mh.toLowerCase(),UM=mh[0].toUpperCase()+mh.slice(1);Zr(DM,"on"+UM)}Zr(k1,"onAnimationEnd");Zr(B1,"onAnimationIteration");Zr(H1,"onAnimationStart");Zr("dblclick","onDoubleClick");Zr("focusin","onFocus");Zr("focusout","onBlur");Zr(G1,"onTransitionEnd");Sa("onMouseEnter",["mouseout","mouseover"]);Sa("onMouseLeave",["mouseout","mouseover"]);Sa("onPointerEnter",["pointerout","pointerover"]);Sa("onPointerLeave",["pointerout","pointerover"]);bs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bs("onBeforeInput",["compositionend","keypress","textInput","paste"]);bs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var go="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zM=new Set("cancel close invalid load scroll toggle".split(" ").concat(go));function ym(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,Dy(i,e,void 0,n),n.currentTarget=null}function W1(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;ym(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;ym(r,o,c),s=l}}}if(Kc)throw n=qf,Kc=!1,qf=null,n}function Ut(n,e){var t=e[nd];t===void 0&&(t=e[nd]=new Set);var i=n+"__bubble";t.has(i)||(X1(e,n,2,!1),t.add(i))}function gh(n,e,t){var i=0;e&&(i|=4),X1(t,n,i,e)}var Tl="_reactListening"+Math.random().toString(36).slice(2);function Go(n){if(!n[Tl]){n[Tl]=!0,Qv.forEach(function(t){t!=="selectionchange"&&(zM.has(t)||gh(t,!1,n),gh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Tl]||(e[Tl]=!0,gh("selectionchange",!1,e))}}function X1(n,e,t,i){switch(R1(e)){case 1:var r=Zy;break;case 4:r=Jy;break;default:r=Cp}t=r.bind(null,e,t,n),r=void 0,!Xf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function vh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ds(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}p1(function(){var c=s,u=Tp(t),h=[];e:{var m=V1.get(n);if(m!==void 0){var f=Lp,g=n;switch(n){case"keypress":if(Pc(t)===0)break e;case"keydown":case"keyup":f=fM;break;case"focusin":g="focus",f=uh;break;case"focusout":g="blur",f=uh;break;case"beforeblur":case"afterblur":f=uh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=lm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=eM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=mM;break;case k1:case B1:case H1:f=iM;break;case G1:f=vM;break;case"scroll":f=Qy;break;case"wheel":f=_M;break;case"copy":case"cut":case"paste":f=sM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=um}var M=(e&4)!==0,v=!M&&n==="scroll",d=M?m!==null?m+"Capture":null:m;M=[];for(var p=c,x;p!==null;){x=p;var y=x.stateNode;if(x.tag===5&&y!==null&&(x=y,d!==null&&(y=zo(p,d),y!=null&&M.push(Vo(p,y,x)))),v)break;p=p.return}0<M.length&&(m=new f(m,g,null,t,u),h.push({event:m,listeners:M}))}}if(!(e&7)){e:{if(m=n==="mouseover"||n==="pointerover",f=n==="mouseout"||n==="pointerout",m&&t!==Vf&&(g=t.relatedTarget||t.fromElement)&&(ds(g)||g[gr]))break e;if((f||m)&&(m=u.window===u?u:(m=u.ownerDocument)?m.defaultView||m.parentWindow:window,f?(g=t.relatedTarget||t.toElement,f=c,g=g?ds(g):null,g!==null&&(v=As(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(f=null,g=c),f!==g)){if(M=lm,y="onMouseLeave",d="onMouseEnter",p="mouse",(n==="pointerout"||n==="pointerover")&&(M=um,y="onPointerLeave",d="onPointerEnter",p="pointer"),v=f==null?m:oa(f),x=g==null?m:oa(g),m=new M(y,p+"leave",f,t,u),m.target=v,m.relatedTarget=x,y=null,ds(u)===c&&(M=new M(d,p+"enter",g,t,u),M.target=x,M.relatedTarget=v,y=M),v=y,f&&g)t:{for(M=f,d=g,p=0,x=M;x;x=zs(x))p++;for(x=0,y=d;y;y=zs(y))x++;for(;0<p-x;)M=zs(M),p--;for(;0<x-p;)d=zs(d),x--;for(;p--;){if(M===d||d!==null&&M===d.alternate)break t;M=zs(M),d=zs(d)}M=null}else M=null;f!==null&&Mm(h,m,f,M,!1),g!==null&&v!==null&&Mm(h,v,g,M,!0)}}e:{if(m=c?oa(c):window,f=m.nodeName&&m.nodeName.toLowerCase(),f==="select"||f==="input"&&m.type==="file")var w=bM;else if(dm(m))if(D1)w=PM;else{w=RM;var E=AM}else(f=m.nodeName)&&f.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(w=CM);if(w&&(w=w(n,c))){N1(h,w,t,u);break e}E&&E(n,m,c),n==="focusout"&&(E=m._wrapperState)&&E.controlled&&m.type==="number"&&Of(m,"number",m.value)}switch(E=c?oa(c):window,n){case"focusin":(dm(E)||E.contentEditable==="true")&&(sa=E,Zf=c,To=null);break;case"focusout":To=Zf=sa=null;break;case"mousedown":Jf=!0;break;case"contextmenu":case"mouseup":case"dragend":Jf=!1,xm(h,t,u);break;case"selectionchange":if(NM)break;case"keydown":case"keyup":xm(h,t,u)}var _;if(Np)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else ra?L1(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(P1&&t.locale!=="ko"&&(ra||S!=="onCompositionStart"?S==="onCompositionEnd"&&ra&&(_=C1()):(Dr=u,Pp="value"in Dr?Dr.value:Dr.textContent,ra=!0)),E=eu(c,S),0<E.length&&(S=new cm(S,n,null,t,u),h.push({event:S,listeners:E}),_?S.data=_:(_=I1(t),_!==null&&(S.data=_)))),(_=MM?SM(n,t):wM(n,t))&&(c=eu(c,"onBeforeInput"),0<c.length&&(u=new cm("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=_))}W1(h,e)})}function Vo(n,e,t){return{instance:n,listener:e,currentTarget:t}}function eu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=zo(n,t),s!=null&&i.unshift(Vo(n,s,r)),s=zo(n,e),s!=null&&i.push(Vo(n,s,r))),n=n.return}return i}function zs(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Mm(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=zo(t,s),l!=null&&a.unshift(Vo(t,l,o))):r||(l=zo(t,s),l!=null&&a.push(Vo(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var FM=/\r\n?/g,OM=/\u0000|\uFFFD/g;function Sm(n){return(typeof n=="string"?n:""+n).replace(FM,`
`).replace(OM,"")}function bl(n,e,t){if(e=Sm(e),Sm(n)!==e&&t)throw Error(be(425))}function tu(){}var Qf=null,jf=null;function ed(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var td=typeof setTimeout=="function"?setTimeout:void 0,kM=typeof clearTimeout=="function"?clearTimeout:void 0,wm=typeof Promise=="function"?Promise:void 0,BM=typeof queueMicrotask=="function"?queueMicrotask:typeof wm<"u"?function(n){return wm.resolve(null).then(n).catch(HM)}:td;function HM(n){setTimeout(function(){throw n})}function xh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),ko(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);ko(e)}function Hr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Em(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Fa=Math.random().toString(36).slice(2),$i="__reactFiber$"+Fa,Wo="__reactProps$"+Fa,gr="__reactContainer$"+Fa,nd="__reactEvents$"+Fa,GM="__reactListeners$"+Fa,VM="__reactHandles$"+Fa;function ds(n){var e=n[$i];if(e)return e;for(var t=n.parentNode;t;){if(e=t[gr]||t[$i]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Em(n);n!==null;){if(t=n[$i])return t;n=Em(n)}return e}n=t,t=n.parentNode}return null}function cl(n){return n=n[$i]||n[gr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function oa(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(be(33))}function Fu(n){return n[Wo]||null}var id=[],la=-1;function Jr(n){return{current:n}}function zt(n){0>la||(n.current=id[la],id[la]=null,la--)}function Dt(n,e){la++,id[la]=n.current,n.current=e}var $r={},Pn=Jr($r),Zn=Jr(!1),_s=$r;function wa(n,e){var t=n.type.contextTypes;if(!t)return $r;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Jn(n){return n=n.childContextTypes,n!=null}function nu(){zt(Zn),zt(Pn)}function Tm(n,e,t){if(Pn.current!==$r)throw Error(be(168));Dt(Pn,e),Dt(Zn,t)}function q1(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(be(108,Ay(n)||"Unknown",r));return Xt({},t,i)}function iu(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||$r,_s=Pn.current,Dt(Pn,n),Dt(Zn,Zn.current),!0}function bm(n,e,t){var i=n.stateNode;if(!i)throw Error(be(169));t?(n=q1(n,e,_s),i.__reactInternalMemoizedMergedChildContext=n,zt(Zn),zt(Pn),Dt(Pn,n)):zt(Zn),Dt(Zn,t)}var or=null,Ou=!1,_h=!1;function Y1(n){or===null?or=[n]:or.push(n)}function WM(n){Ou=!0,Y1(n)}function Qr(){if(!_h&&or!==null){_h=!0;var n=0,e=Lt;try{var t=or;for(Lt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}or=null,Ou=!1}catch(r){throw or!==null&&(or=or.slice(n+1)),x1(bp,Qr),r}finally{Lt=e,_h=!1}}return null}var ca=[],ua=0,ru=null,su=0,gi=[],vi=0,ys=null,lr=1,cr="";function us(n,e){ca[ua++]=su,ca[ua++]=ru,ru=n,su=e}function $1(n,e,t){gi[vi++]=lr,gi[vi++]=cr,gi[vi++]=ys,ys=n;var i=lr;n=cr;var r=32-Fi(i)-1;i&=~(1<<r),t+=1;var s=32-Fi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,lr=1<<32-Fi(e)+r|t<<r|i,cr=s+n}else lr=1<<s|t<<r|i,cr=n}function Up(n){n.return!==null&&(us(n,1),$1(n,1,0))}function zp(n){for(;n===ru;)ru=ca[--ua],ca[ua]=null,su=ca[--ua],ca[ua]=null;for(;n===ys;)ys=gi[--vi],gi[vi]=null,cr=gi[--vi],gi[vi]=null,lr=gi[--vi],gi[vi]=null}var li=null,oi=null,Ot=!1,Di=null;function K1(n,e){var t=yi(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Am(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,li=n,oi=Hr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,li=n,oi=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=ys!==null?{id:lr,overflow:cr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=yi(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,li=n,oi=null,!0):!1;default:return!1}}function rd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function sd(n){if(Ot){var e=oi;if(e){var t=e;if(!Am(n,e)){if(rd(n))throw Error(be(418));e=Hr(t.nextSibling);var i=li;e&&Am(n,e)?K1(i,t):(n.flags=n.flags&-4097|2,Ot=!1,li=n)}}else{if(rd(n))throw Error(be(418));n.flags=n.flags&-4097|2,Ot=!1,li=n}}}function Rm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;li=n}function Al(n){if(n!==li)return!1;if(!Ot)return Rm(n),Ot=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!ed(n.type,n.memoizedProps)),e&&(e=oi)){if(rd(n))throw Z1(),Error(be(418));for(;e;)K1(n,e),e=Hr(e.nextSibling)}if(Rm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(be(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){oi=Hr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}oi=null}}else oi=li?Hr(n.stateNode.nextSibling):null;return!0}function Z1(){for(var n=oi;n;)n=Hr(n.nextSibling)}function Ea(){oi=li=null,Ot=!1}function Fp(n){Di===null?Di=[n]:Di.push(n)}var XM=_r.ReactCurrentBatchConfig;function $a(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(be(309));var i=t.stateNode}if(!i)throw Error(be(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(be(284));if(!t._owner)throw Error(be(290,n))}return n}function Rl(n,e){throw n=Object.prototype.toString.call(e),Error(be(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Cm(n){var e=n._init;return e(n._payload)}function J1(n){function e(d,p){if(n){var x=d.deletions;x===null?(d.deletions=[p],d.flags|=16):x.push(p)}}function t(d,p){if(!n)return null;for(;p!==null;)e(d,p),p=p.sibling;return null}function i(d,p){for(d=new Map;p!==null;)p.key!==null?d.set(p.key,p):d.set(p.index,p),p=p.sibling;return d}function r(d,p){return d=Xr(d,p),d.index=0,d.sibling=null,d}function s(d,p,x){return d.index=x,n?(x=d.alternate,x!==null?(x=x.index,x<p?(d.flags|=2,p):x):(d.flags|=2,p)):(d.flags|=1048576,p)}function a(d){return n&&d.alternate===null&&(d.flags|=2),d}function o(d,p,x,y){return p===null||p.tag!==6?(p=bh(x,d.mode,y),p.return=d,p):(p=r(p,x),p.return=d,p)}function l(d,p,x,y){var w=x.type;return w===ia?u(d,p,x.props.children,y,x.key):p!==null&&(p.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Rr&&Cm(w)===p.type)?(y=r(p,x.props),y.ref=$a(d,p,x),y.return=d,y):(y=Fc(x.type,x.key,x.props,null,d.mode,y),y.ref=$a(d,p,x),y.return=d,y)}function c(d,p,x,y){return p===null||p.tag!==4||p.stateNode.containerInfo!==x.containerInfo||p.stateNode.implementation!==x.implementation?(p=Ah(x,d.mode,y),p.return=d,p):(p=r(p,x.children||[]),p.return=d,p)}function u(d,p,x,y,w){return p===null||p.tag!==7?(p=vs(x,d.mode,y,w),p.return=d,p):(p=r(p,x),p.return=d,p)}function h(d,p,x){if(typeof p=="string"&&p!==""||typeof p=="number")return p=bh(""+p,d.mode,x),p.return=d,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case vl:return x=Fc(p.type,p.key,p.props,null,d.mode,x),x.ref=$a(d,null,p),x.return=d,x;case na:return p=Ah(p,d.mode,x),p.return=d,p;case Rr:var y=p._init;return h(d,y(p._payload),x)}if(po(p)||Va(p))return p=vs(p,d.mode,x,null),p.return=d,p;Rl(d,p)}return null}function m(d,p,x,y){var w=p!==null?p.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return w!==null?null:o(d,p,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case vl:return x.key===w?l(d,p,x,y):null;case na:return x.key===w?c(d,p,x,y):null;case Rr:return w=x._init,m(d,p,w(x._payload),y)}if(po(x)||Va(x))return w!==null?null:u(d,p,x,y,null);Rl(d,x)}return null}function f(d,p,x,y,w){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(x)||null,o(p,d,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case vl:return d=d.get(y.key===null?x:y.key)||null,l(p,d,y,w);case na:return d=d.get(y.key===null?x:y.key)||null,c(p,d,y,w);case Rr:var E=y._init;return f(d,p,x,E(y._payload),w)}if(po(y)||Va(y))return d=d.get(x)||null,u(p,d,y,w,null);Rl(p,y)}return null}function g(d,p,x,y){for(var w=null,E=null,_=p,S=p=0,P=null;_!==null&&S<x.length;S++){_.index>S?(P=_,_=null):P=_.sibling;var T=m(d,_,x[S],y);if(T===null){_===null&&(_=P);break}n&&_&&T.alternate===null&&e(d,_),p=s(T,p,S),E===null?w=T:E.sibling=T,E=T,_=P}if(S===x.length)return t(d,_),Ot&&us(d,S),w;if(_===null){for(;S<x.length;S++)_=h(d,x[S],y),_!==null&&(p=s(_,p,S),E===null?w=_:E.sibling=_,E=_);return Ot&&us(d,S),w}for(_=i(d,_);S<x.length;S++)P=f(_,d,S,x[S],y),P!==null&&(n&&P.alternate!==null&&_.delete(P.key===null?S:P.key),p=s(P,p,S),E===null?w=P:E.sibling=P,E=P);return n&&_.forEach(function(N){return e(d,N)}),Ot&&us(d,S),w}function M(d,p,x,y){var w=Va(x);if(typeof w!="function")throw Error(be(150));if(x=w.call(x),x==null)throw Error(be(151));for(var E=w=null,_=p,S=p=0,P=null,T=x.next();_!==null&&!T.done;S++,T=x.next()){_.index>S?(P=_,_=null):P=_.sibling;var N=m(d,_,T.value,y);if(N===null){_===null&&(_=P);break}n&&_&&N.alternate===null&&e(d,_),p=s(N,p,S),E===null?w=N:E.sibling=N,E=N,_=P}if(T.done)return t(d,_),Ot&&us(d,S),w;if(_===null){for(;!T.done;S++,T=x.next())T=h(d,T.value,y),T!==null&&(p=s(T,p,S),E===null?w=T:E.sibling=T,E=T);return Ot&&us(d,S),w}for(_=i(d,_);!T.done;S++,T=x.next())T=f(_,d,S,T.value,y),T!==null&&(n&&T.alternate!==null&&_.delete(T.key===null?S:T.key),p=s(T,p,S),E===null?w=T:E.sibling=T,E=T);return n&&_.forEach(function(L){return e(d,L)}),Ot&&us(d,S),w}function v(d,p,x,y){if(typeof x=="object"&&x!==null&&x.type===ia&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case vl:e:{for(var w=x.key,E=p;E!==null;){if(E.key===w){if(w=x.type,w===ia){if(E.tag===7){t(d,E.sibling),p=r(E,x.props.children),p.return=d,d=p;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Rr&&Cm(w)===E.type){t(d,E.sibling),p=r(E,x.props),p.ref=$a(d,E,x),p.return=d,d=p;break e}t(d,E);break}else e(d,E);E=E.sibling}x.type===ia?(p=vs(x.props.children,d.mode,y,x.key),p.return=d,d=p):(y=Fc(x.type,x.key,x.props,null,d.mode,y),y.ref=$a(d,p,x),y.return=d,d=y)}return a(d);case na:e:{for(E=x.key;p!==null;){if(p.key===E)if(p.tag===4&&p.stateNode.containerInfo===x.containerInfo&&p.stateNode.implementation===x.implementation){t(d,p.sibling),p=r(p,x.children||[]),p.return=d,d=p;break e}else{t(d,p);break}else e(d,p);p=p.sibling}p=Ah(x,d.mode,y),p.return=d,d=p}return a(d);case Rr:return E=x._init,v(d,p,E(x._payload),y)}if(po(x))return g(d,p,x,y);if(Va(x))return M(d,p,x,y);Rl(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,p!==null&&p.tag===6?(t(d,p.sibling),p=r(p,x),p.return=d,d=p):(t(d,p),p=bh(x,d.mode,y),p.return=d,d=p),a(d)):t(d,p)}return v}var Ta=J1(!0),Q1=J1(!1),au=Jr(null),ou=null,ha=null,Op=null;function kp(){Op=ha=ou=null}function Bp(n){var e=au.current;zt(au),n._currentValue=e}function ad(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function _a(n,e){ou=n,Op=ha=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&($n=!0),n.firstContext=null)}function wi(n){var e=n._currentValue;if(Op!==n)if(n={context:n,memoizedValue:e,next:null},ha===null){if(ou===null)throw Error(be(308));ha=n,ou.dependencies={lanes:0,firstContext:n}}else ha=ha.next=n;return e}var ps=null;function Hp(n){ps===null?ps=[n]:ps.push(n)}function j1(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Hp(e)):(t.next=r.next,r.next=t),e.interleaved=t,vr(n,i)}function vr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Cr=!1;function Gp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ex(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function hr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Gr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,wt&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,vr(n,t)}return r=i.interleaved,r===null?(e.next=e,Hp(i)):(e.next=r.next,r.next=e),i.interleaved=e,vr(n,t)}function Lc(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Ap(n,t)}}function Pm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function lu(n,e,t,i){var r=n.updateQueue;Cr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var u=n.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;a=0,u=c=l=null,o=s;do{var m=o.lane,f=o.eventTime;if((i&m)===m){u!==null&&(u=u.next={eventTime:f,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=n,M=o;switch(m=e,f=t,M.tag){case 1:if(g=M.payload,typeof g=="function"){h=g.call(f,h,m);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=M.payload,m=typeof g=="function"?g.call(f,h,m):g,m==null)break e;h=Xt({},h,m);break e;case 2:Cr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,m=r.effects,m===null?r.effects=[o]:m.push(o))}else f={eventTime:f,lane:m,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=f,l=h):u=u.next=f,a|=m;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;m=o,o=m.next,m.next=null,r.lastBaseUpdate=m,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ss|=a,n.lanes=a,n.memoizedState=h}}function Lm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(be(191,r));r.call(i)}}}var ul={},Ji=Jr(ul),Xo=Jr(ul),qo=Jr(ul);function ms(n){if(n===ul)throw Error(be(174));return n}function Vp(n,e){switch(Dt(qo,e),Dt(Xo,n),Dt(Ji,ul),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Bf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Bf(e,n)}zt(Ji),Dt(Ji,e)}function ba(){zt(Ji),zt(Xo),zt(qo)}function tx(n){ms(qo.current);var e=ms(Ji.current),t=Bf(e,n.type);e!==t&&(Dt(Xo,n),Dt(Ji,t))}function Wp(n){Xo.current===n&&(zt(Ji),zt(Xo))}var Ht=Jr(0);function cu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var yh=[];function Xp(){for(var n=0;n<yh.length;n++)yh[n]._workInProgressVersionPrimary=null;yh.length=0}var Ic=_r.ReactCurrentDispatcher,Mh=_r.ReactCurrentBatchConfig,Ms=0,Vt=null,tn=null,cn=null,uu=!1,bo=!1,Yo=0,qM=0;function wn(){throw Error(be(321))}function qp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!ki(n[t],e[t]))return!1;return!0}function Yp(n,e,t,i,r,s){if(Ms=s,Vt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ic.current=n===null||n.memoizedState===null?ZM:JM,n=t(i,r),bo){s=0;do{if(bo=!1,Yo=0,25<=s)throw Error(be(301));s+=1,cn=tn=null,e.updateQueue=null,Ic.current=QM,n=t(i,r)}while(bo)}if(Ic.current=hu,e=tn!==null&&tn.next!==null,Ms=0,cn=tn=Vt=null,uu=!1,e)throw Error(be(300));return n}function $p(){var n=Yo!==0;return Yo=0,n}function qi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return cn===null?Vt.memoizedState=cn=n:cn=cn.next=n,cn}function Ei(){if(tn===null){var n=Vt.alternate;n=n!==null?n.memoizedState:null}else n=tn.next;var e=cn===null?Vt.memoizedState:cn.next;if(e!==null)cn=e,tn=n;else{if(n===null)throw Error(be(310));tn=n,n={memoizedState:tn.memoizedState,baseState:tn.baseState,baseQueue:tn.baseQueue,queue:tn.queue,next:null},cn===null?Vt.memoizedState=cn=n:cn=cn.next=n}return cn}function $o(n,e){return typeof e=="function"?e(n):e}function Sh(n){var e=Ei(),t=e.queue;if(t===null)throw Error(be(311));t.lastRenderedReducer=n;var i=tn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var u=c.lane;if((Ms&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=h,a=i):l=l.next=h,Vt.lanes|=u,Ss|=u}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,ki(i,e.memoizedState)||($n=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,Vt.lanes|=s,Ss|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function wh(n){var e=Ei(),t=e.queue;if(t===null)throw Error(be(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);ki(s,e.memoizedState)||($n=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function nx(){}function ix(n,e){var t=Vt,i=Ei(),r=e(),s=!ki(i.memoizedState,r);if(s&&(i.memoizedState=r,$n=!0),i=i.queue,Kp(ax.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||cn!==null&&cn.memoizedState.tag&1){if(t.flags|=2048,Ko(9,sx.bind(null,t,i,r,e),void 0,null),hn===null)throw Error(be(349));Ms&30||rx(t,e,r)}return r}function rx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Vt.updateQueue,e===null?(e={lastEffect:null,stores:null},Vt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function sx(n,e,t,i){e.value=t,e.getSnapshot=i,ox(e)&&lx(n)}function ax(n,e,t){return t(function(){ox(e)&&lx(n)})}function ox(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!ki(n,t)}catch{return!0}}function lx(n){var e=vr(n,1);e!==null&&Oi(e,n,1,-1)}function Im(n){var e=qi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$o,lastRenderedState:n},e.queue=n,n=n.dispatch=KM.bind(null,Vt,n),[e.memoizedState,n]}function Ko(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Vt.updateQueue,e===null?(e={lastEffect:null,stores:null},Vt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function cx(){return Ei().memoizedState}function Nc(n,e,t,i){var r=qi();Vt.flags|=n,r.memoizedState=Ko(1|e,t,void 0,i===void 0?null:i)}function ku(n,e,t,i){var r=Ei();i=i===void 0?null:i;var s=void 0;if(tn!==null){var a=tn.memoizedState;if(s=a.destroy,i!==null&&qp(i,a.deps)){r.memoizedState=Ko(e,t,s,i);return}}Vt.flags|=n,r.memoizedState=Ko(1|e,t,s,i)}function Nm(n,e){return Nc(8390656,8,n,e)}function Kp(n,e){return ku(2048,8,n,e)}function ux(n,e){return ku(4,2,n,e)}function hx(n,e){return ku(4,4,n,e)}function fx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function dx(n,e,t){return t=t!=null?t.concat([n]):null,ku(4,4,fx.bind(null,e,n),t)}function Zp(){}function px(n,e){var t=Ei();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&qp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function mx(n,e){var t=Ei();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&qp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function gx(n,e,t){return Ms&21?(ki(t,e)||(t=M1(),Vt.lanes|=t,Ss|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,$n=!0),n.memoizedState=t)}function YM(n,e){var t=Lt;Lt=t!==0&&4>t?t:4,n(!0);var i=Mh.transition;Mh.transition={};try{n(!1),e()}finally{Lt=t,Mh.transition=i}}function vx(){return Ei().memoizedState}function $M(n,e,t){var i=Wr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},xx(n))_x(e,t);else if(t=j1(n,e,t,i),t!==null){var r=Hn();Oi(t,n,i,r),yx(t,e,i)}}function KM(n,e,t){var i=Wr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(xx(n))_x(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,ki(o,a)){var l=e.interleaved;l===null?(r.next=r,Hp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=j1(n,e,r,i),t!==null&&(r=Hn(),Oi(t,n,i,r),yx(t,e,i))}}function xx(n){var e=n.alternate;return n===Vt||e!==null&&e===Vt}function _x(n,e){bo=uu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function yx(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Ap(n,t)}}var hu={readContext:wi,useCallback:wn,useContext:wn,useEffect:wn,useImperativeHandle:wn,useInsertionEffect:wn,useLayoutEffect:wn,useMemo:wn,useReducer:wn,useRef:wn,useState:wn,useDebugValue:wn,useDeferredValue:wn,useTransition:wn,useMutableSource:wn,useSyncExternalStore:wn,useId:wn,unstable_isNewReconciler:!1},ZM={readContext:wi,useCallback:function(n,e){return qi().memoizedState=[n,e===void 0?null:e],n},useContext:wi,useEffect:Nm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Nc(4194308,4,fx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Nc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Nc(4,2,n,e)},useMemo:function(n,e){var t=qi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=qi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=$M.bind(null,Vt,n),[i.memoizedState,n]},useRef:function(n){var e=qi();return n={current:n},e.memoizedState=n},useState:Im,useDebugValue:Zp,useDeferredValue:function(n){return qi().memoizedState=n},useTransition:function(){var n=Im(!1),e=n[0];return n=YM.bind(null,n[1]),qi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Vt,r=qi();if(Ot){if(t===void 0)throw Error(be(407));t=t()}else{if(t=e(),hn===null)throw Error(be(349));Ms&30||rx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Nm(ax.bind(null,i,s,n),[n]),i.flags|=2048,Ko(9,sx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=qi(),e=hn.identifierPrefix;if(Ot){var t=cr,i=lr;t=(i&~(1<<32-Fi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Yo++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=qM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},JM={readContext:wi,useCallback:px,useContext:wi,useEffect:Kp,useImperativeHandle:dx,useInsertionEffect:ux,useLayoutEffect:hx,useMemo:mx,useReducer:Sh,useRef:cx,useState:function(){return Sh($o)},useDebugValue:Zp,useDeferredValue:function(n){var e=Ei();return gx(e,tn.memoizedState,n)},useTransition:function(){var n=Sh($o)[0],e=Ei().memoizedState;return[n,e]},useMutableSource:nx,useSyncExternalStore:ix,useId:vx,unstable_isNewReconciler:!1},QM={readContext:wi,useCallback:px,useContext:wi,useEffect:Kp,useImperativeHandle:dx,useInsertionEffect:ux,useLayoutEffect:hx,useMemo:mx,useReducer:wh,useRef:cx,useState:function(){return wh($o)},useDebugValue:Zp,useDeferredValue:function(n){var e=Ei();return tn===null?e.memoizedState=n:gx(e,tn.memoizedState,n)},useTransition:function(){var n=wh($o)[0],e=Ei().memoizedState;return[n,e]},useMutableSource:nx,useSyncExternalStore:ix,useId:vx,unstable_isNewReconciler:!1};function Ii(n,e){if(n&&n.defaultProps){e=Xt({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function od(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:Xt({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Bu={isMounted:function(n){return(n=n._reactInternals)?As(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Hn(),r=Wr(n),s=hr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Gr(n,s,r),e!==null&&(Oi(e,n,r,i),Lc(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Hn(),r=Wr(n),s=hr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Gr(n,s,r),e!==null&&(Oi(e,n,r,i),Lc(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Hn(),i=Wr(n),r=hr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Gr(n,r,i),e!==null&&(Oi(e,n,i,t),Lc(e,n,i))}};function Dm(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Ho(t,i)||!Ho(r,s):!0}function Mx(n,e,t){var i=!1,r=$r,s=e.contextType;return typeof s=="object"&&s!==null?s=wi(s):(r=Jn(e)?_s:Pn.current,i=e.contextTypes,s=(i=i!=null)?wa(n,r):$r),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Bu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Um(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Bu.enqueueReplaceState(e,e.state,null)}function ld(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Gp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=wi(s):(s=Jn(e)?_s:Pn.current,r.context=wa(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(od(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Bu.enqueueReplaceState(r,r.state,null),lu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Aa(n,e){try{var t="",i=e;do t+=by(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Eh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function cd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var jM=typeof WeakMap=="function"?WeakMap:Map;function Sx(n,e,t){t=hr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){du||(du=!0,_d=i),cd(n,e)},t}function wx(n,e,t){t=hr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){cd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){cd(n,e),typeof i!="function"&&(Vr===null?Vr=new Set([this]):Vr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function zm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new jM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=dS.bind(null,n,e,t),e.then(n,n))}function Fm(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Om(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=hr(-1,1),e.tag=2,Gr(t,e,1))),t.lanes|=1),n)}var eS=_r.ReactCurrentOwner,$n=!1;function Bn(n,e,t,i){e.child=n===null?Q1(e,null,t,i):Ta(e,n.child,t,i)}function km(n,e,t,i,r){t=t.render;var s=e.ref;return _a(e,r),i=Yp(n,e,t,i,s,r),t=$p(),n!==null&&!$n?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,xr(n,e,r)):(Ot&&t&&Up(e),e.flags|=1,Bn(n,e,i,r),e.child)}function Bm(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!r0(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Ex(n,e,s,i,r)):(n=Fc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:Ho,t(a,i)&&n.ref===e.ref)return xr(n,e,r)}return e.flags|=1,n=Xr(s,i),n.ref=e.ref,n.return=e,e.child=n}function Ex(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Ho(s,i)&&n.ref===e.ref)if($n=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&($n=!0);else return e.lanes=n.lanes,xr(n,e,r)}return ud(n,e,t,i,r)}function Tx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(da,ii),ii|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Dt(da,ii),ii|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Dt(da,ii),ii|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Dt(da,ii),ii|=i;return Bn(n,e,r,t),e.child}function bx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function ud(n,e,t,i,r){var s=Jn(t)?_s:Pn.current;return s=wa(e,s),_a(e,r),t=Yp(n,e,t,i,s,r),i=$p(),n!==null&&!$n?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,xr(n,e,r)):(Ot&&i&&Up(e),e.flags|=1,Bn(n,e,t,r),e.child)}function Hm(n,e,t,i,r){if(Jn(t)){var s=!0;iu(e)}else s=!1;if(_a(e,r),e.stateNode===null)Dc(n,e),Mx(e,t,i),ld(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=t.contextType;typeof c=="object"&&c!==null?c=wi(c):(c=Jn(t)?_s:Pn.current,c=wa(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Um(e,a,i,c),Cr=!1;var m=e.memoizedState;a.state=m,lu(e,i,a,r),l=e.memoizedState,o!==i||m!==l||Zn.current||Cr?(typeof u=="function"&&(od(e,t,u,i),l=e.memoizedState),(o=Cr||Dm(e,t,o,i,m,l,c))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,ex(n,e),o=e.memoizedProps,c=e.type===e.elementType?o:Ii(e.type,o),a.props=c,h=e.pendingProps,m=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=wi(l):(l=Jn(t)?_s:Pn.current,l=wa(e,l));var f=t.getDerivedStateFromProps;(u=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||m!==l)&&Um(e,a,i,l),Cr=!1,m=e.memoizedState,a.state=m,lu(e,i,a,r);var g=e.memoizedState;o!==h||m!==g||Zn.current||Cr?(typeof f=="function"&&(od(e,t,f,i),g=e.memoizedState),(c=Cr||Dm(e,t,c,i,m,g,l)||!1)?(u||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&m===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&m===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&m===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&m===n.memoizedState||(e.flags|=1024),i=!1)}return hd(n,e,t,i,s,r)}function hd(n,e,t,i,r,s){bx(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&bm(e,t,!1),xr(n,e,s);i=e.stateNode,eS.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=Ta(e,n.child,null,s),e.child=Ta(e,null,o,s)):Bn(n,e,o,s),e.memoizedState=i.state,r&&bm(e,t,!0),e.child}function Ax(n){var e=n.stateNode;e.pendingContext?Tm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Tm(n,e.context,!1),Vp(n,e.containerInfo)}function Gm(n,e,t,i,r){return Ea(),Fp(r),e.flags|=256,Bn(n,e,t,i),e.child}var fd={dehydrated:null,treeContext:null,retryLane:0};function dd(n){return{baseLanes:n,cachePool:null,transitions:null}}function Rx(n,e,t){var i=e.pendingProps,r=Ht.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Dt(Ht,r&1),n===null)return sd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Vu(a,i,0,null),n=vs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=dd(t),e.memoizedState=fd,n):Jp(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return tS(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Xr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Xr(o,s):(s=vs(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?dd(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=fd,i}return s=n.child,n=s.sibling,i=Xr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Jp(n,e){return e=Vu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Cl(n,e,t,i){return i!==null&&Fp(i),Ta(e,n.child,null,t),n=Jp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function tS(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=Eh(Error(be(422))),Cl(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Vu({mode:"visible",children:i.children},r,0,null),s=vs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ta(e,n.child,null,a),e.child.memoizedState=dd(a),e.memoizedState=fd,s);if(!(e.mode&1))return Cl(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(be(419)),i=Eh(s,i,void 0),Cl(n,e,a,i)}if(o=(a&n.childLanes)!==0,$n||o){if(i=hn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,vr(n,r),Oi(i,n,r,-1))}return i0(),i=Eh(Error(be(421))),Cl(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=pS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,oi=Hr(r.nextSibling),li=e,Ot=!0,Di=null,n!==null&&(gi[vi++]=lr,gi[vi++]=cr,gi[vi++]=ys,lr=n.id,cr=n.overflow,ys=e),e=Jp(e,i.children),e.flags|=4096,e)}function Vm(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),ad(n.return,e,t)}function Th(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Cx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Bn(n,e,i.children,t),i=Ht.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Vm(n,t,e);else if(n.tag===19)Vm(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Dt(Ht,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&cu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Th(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&cu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Th(e,!0,t,null,s);break;case"together":Th(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Dc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function xr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ss|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(be(153));if(e.child!==null){for(n=e.child,t=Xr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Xr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function nS(n,e,t){switch(e.tag){case 3:Ax(e),Ea();break;case 5:tx(e);break;case 1:Jn(e.type)&&iu(e);break;case 4:Vp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Dt(au,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Dt(Ht,Ht.current&1),e.flags|=128,null):t&e.child.childLanes?Rx(n,e,t):(Dt(Ht,Ht.current&1),n=xr(n,e,t),n!==null?n.sibling:null);Dt(Ht,Ht.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Cx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Dt(Ht,Ht.current),i)break;return null;case 22:case 23:return e.lanes=0,Tx(n,e,t)}return xr(n,e,t)}var Px,pd,Lx,Ix;Px=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};pd=function(){};Lx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ms(Ji.current);var s=null;switch(t){case"input":r=zf(n,r),i=zf(n,i),s=[];break;case"select":r=Xt({},r,{value:void 0}),i=Xt({},i,{value:void 0}),s=[];break;case"textarea":r=kf(n,r),i=kf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=tu)}Hf(t,i);var a;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Do.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Do.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Ut("scroll",n),s||o===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Ix=function(n,e,t,i){t!==i&&(e.flags|=4)};function Ka(n,e){if(!Ot)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function En(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function iS(n,e,t){var i=e.pendingProps;switch(zp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return En(e),null;case 1:return Jn(e.type)&&nu(),En(e),null;case 3:return i=e.stateNode,ba(),zt(Zn),zt(Pn),Xp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Al(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Di!==null&&(Sd(Di),Di=null))),pd(n,e),En(e),null;case 5:Wp(e);var r=ms(qo.current);if(t=e.type,n!==null&&e.stateNode!=null)Lx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(be(166));return En(e),null}if(n=ms(Ji.current),Al(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[$i]=e,i[Wo]=s,n=(e.mode&1)!==0,t){case"dialog":Ut("cancel",i),Ut("close",i);break;case"iframe":case"object":case"embed":Ut("load",i);break;case"video":case"audio":for(r=0;r<go.length;r++)Ut(go[r],i);break;case"source":Ut("error",i);break;case"img":case"image":case"link":Ut("error",i),Ut("load",i);break;case"details":Ut("toggle",i);break;case"input":Q0(i,s),Ut("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ut("invalid",i);break;case"textarea":em(i,s),Ut("invalid",i)}Hf(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&bl(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&bl(i.textContent,o,n),r=["children",""+o]):Do.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Ut("scroll",i)}switch(t){case"input":xl(i),j0(i,s,!0);break;case"textarea":xl(i),tm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=tu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=a1(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[$i]=e,n[Wo]=i,Px(n,e,!1,!1),e.stateNode=n;e:{switch(a=Gf(t,i),t){case"dialog":Ut("cancel",n),Ut("close",n),r=i;break;case"iframe":case"object":case"embed":Ut("load",n),r=i;break;case"video":case"audio":for(r=0;r<go.length;r++)Ut(go[r],n);r=i;break;case"source":Ut("error",n),r=i;break;case"img":case"image":case"link":Ut("error",n),Ut("load",n),r=i;break;case"details":Ut("toggle",n),r=i;break;case"input":Q0(n,i),r=zf(n,i),Ut("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=Xt({},i,{value:void 0}),Ut("invalid",n);break;case"textarea":em(n,i),r=kf(n,i),Ut("invalid",n);break;default:r=i}Hf(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?c1(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&o1(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Uo(n,l):typeof l=="number"&&Uo(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Do.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ut("scroll",n):l!=null&&Mp(n,s,l,a))}switch(t){case"input":xl(n),j0(n,i,!1);break;case"textarea":xl(n),tm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Yr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?ma(n,!!i.multiple,s,!1):i.defaultValue!=null&&ma(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=tu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return En(e),null;case 6:if(n&&e.stateNode!=null)Ix(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(be(166));if(t=ms(qo.current),ms(Ji.current),Al(e)){if(i=e.stateNode,t=e.memoizedProps,i[$i]=e,(s=i.nodeValue!==t)&&(n=li,n!==null))switch(n.tag){case 3:bl(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&bl(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[$i]=e,e.stateNode=i}return En(e),null;case 13:if(zt(Ht),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Ot&&oi!==null&&e.mode&1&&!(e.flags&128))Z1(),Ea(),e.flags|=98560,s=!1;else if(s=Al(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(be(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(be(317));s[$i]=e}else Ea(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;En(e),s=!1}else Di!==null&&(Sd(Di),Di=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Ht.current&1?rn===0&&(rn=3):i0())),e.updateQueue!==null&&(e.flags|=4),En(e),null);case 4:return ba(),pd(n,e),n===null&&Go(e.stateNode.containerInfo),En(e),null;case 10:return Bp(e.type._context),En(e),null;case 17:return Jn(e.type)&&nu(),En(e),null;case 19:if(zt(Ht),s=e.memoizedState,s===null)return En(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ka(s,!1);else{if(rn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=cu(n),a!==null){for(e.flags|=128,Ka(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Dt(Ht,Ht.current&1|2),e.child}n=n.sibling}s.tail!==null&&Qt()>Ra&&(e.flags|=128,i=!0,Ka(s,!1),e.lanes=4194304)}else{if(!i)if(n=cu(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Ka(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Ot)return En(e),null}else 2*Qt()-s.renderingStartTime>Ra&&t!==1073741824&&(e.flags|=128,i=!0,Ka(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Qt(),e.sibling=null,t=Ht.current,Dt(Ht,i?t&1|2:t&1),e):(En(e),null);case 22:case 23:return n0(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?ii&1073741824&&(En(e),e.subtreeFlags&6&&(e.flags|=8192)):En(e),null;case 24:return null;case 25:return null}throw Error(be(156,e.tag))}function rS(n,e){switch(zp(e),e.tag){case 1:return Jn(e.type)&&nu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return ba(),zt(Zn),zt(Pn),Xp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Wp(e),null;case 13:if(zt(Ht),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(be(340));Ea()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return zt(Ht),null;case 4:return ba(),null;case 10:return Bp(e.type._context),null;case 22:case 23:return n0(),null;case 24:return null;default:return null}}var Pl=!1,An=!1,sS=typeof WeakSet=="function"?WeakSet:Set,Ye=null;function fa(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Jt(n,e,i)}else t.current=null}function md(n,e,t){try{t()}catch(i){Jt(n,e,i)}}var Wm=!1;function aS(n,e){if(Qf=Qc,n=F1(),Dp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,c=0,u=0,h=n,m=null;t:for(;;){for(var f;h!==t||r!==0&&h.nodeType!==3||(o=a+r),h!==s||i!==0&&h.nodeType!==3||(l=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(f=h.firstChild)!==null;)m=h,h=f;for(;;){if(h===n)break t;if(m===t&&++c===r&&(o=a),m===s&&++u===i&&(l=a),(f=h.nextSibling)!==null)break;h=m,m=h.parentNode}h=f}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(jf={focusedElem:n,selectionRange:t},Qc=!1,Ye=e;Ye!==null;)if(e=Ye,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ye=n;else for(;Ye!==null;){e=Ye;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var M=g.memoizedProps,v=g.memoizedState,d=e.stateNode,p=d.getSnapshotBeforeUpdate(e.elementType===e.type?M:Ii(e.type,M),v);d.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(be(163))}}catch(y){Jt(e,e.return,y)}if(n=e.sibling,n!==null){n.return=e.return,Ye=n;break}Ye=e.return}return g=Wm,Wm=!1,g}function Ao(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&md(e,t,s)}r=r.next}while(r!==i)}}function Hu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function gd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Nx(n){var e=n.alternate;e!==null&&(n.alternate=null,Nx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[$i],delete e[Wo],delete e[nd],delete e[GM],delete e[VM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Dx(n){return n.tag===5||n.tag===3||n.tag===4}function Xm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Dx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function vd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=tu));else if(i!==4&&(n=n.child,n!==null))for(vd(n,e,t),n=n.sibling;n!==null;)vd(n,e,t),n=n.sibling}function xd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(xd(n,e,t),n=n.sibling;n!==null;)xd(n,e,t),n=n.sibling}var pn=null,Ni=!1;function Mr(n,e,t){for(t=t.child;t!==null;)Ux(n,e,t),t=t.sibling}function Ux(n,e,t){if(Zi&&typeof Zi.onCommitFiberUnmount=="function")try{Zi.onCommitFiberUnmount(Nu,t)}catch{}switch(t.tag){case 5:An||fa(t,e);case 6:var i=pn,r=Ni;pn=null,Mr(n,e,t),pn=i,Ni=r,pn!==null&&(Ni?(n=pn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):pn.removeChild(t.stateNode));break;case 18:pn!==null&&(Ni?(n=pn,t=t.stateNode,n.nodeType===8?xh(n.parentNode,t):n.nodeType===1&&xh(n,t),ko(n)):xh(pn,t.stateNode));break;case 4:i=pn,r=Ni,pn=t.stateNode.containerInfo,Ni=!0,Mr(n,e,t),pn=i,Ni=r;break;case 0:case 11:case 14:case 15:if(!An&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&md(t,e,a),r=r.next}while(r!==i)}Mr(n,e,t);break;case 1:if(!An&&(fa(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Jt(t,e,o)}Mr(n,e,t);break;case 21:Mr(n,e,t);break;case 22:t.mode&1?(An=(i=An)||t.memoizedState!==null,Mr(n,e,t),An=i):Mr(n,e,t);break;default:Mr(n,e,t)}}function qm(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new sS),e.forEach(function(i){var r=mS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ri(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:pn=o.stateNode,Ni=!1;break e;case 3:pn=o.stateNode.containerInfo,Ni=!0;break e;case 4:pn=o.stateNode.containerInfo,Ni=!0;break e}o=o.return}if(pn===null)throw Error(be(160));Ux(s,a,r),pn=null,Ni=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Jt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)zx(e,n),e=e.sibling}function zx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ri(e,n),Vi(n),i&4){try{Ao(3,n,n.return),Hu(3,n)}catch(M){Jt(n,n.return,M)}try{Ao(5,n,n.return)}catch(M){Jt(n,n.return,M)}}break;case 1:Ri(e,n),Vi(n),i&512&&t!==null&&fa(t,t.return);break;case 5:if(Ri(e,n),Vi(n),i&512&&t!==null&&fa(t,t.return),n.flags&32){var r=n.stateNode;try{Uo(r,"")}catch(M){Jt(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&r1(r,s),Gf(o,a);var c=Gf(o,s);for(a=0;a<l.length;a+=2){var u=l[a],h=l[a+1];u==="style"?c1(r,h):u==="dangerouslySetInnerHTML"?o1(r,h):u==="children"?Uo(r,h):Mp(r,u,h,c)}switch(o){case"input":Ff(r,s);break;case"textarea":s1(r,s);break;case"select":var m=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var f=s.value;f!=null?ma(r,!!s.multiple,f,!1):m!==!!s.multiple&&(s.defaultValue!=null?ma(r,!!s.multiple,s.defaultValue,!0):ma(r,!!s.multiple,s.multiple?[]:"",!1))}r[Wo]=s}catch(M){Jt(n,n.return,M)}}break;case 6:if(Ri(e,n),Vi(n),i&4){if(n.stateNode===null)throw Error(be(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){Jt(n,n.return,M)}}break;case 3:if(Ri(e,n),Vi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{ko(e.containerInfo)}catch(M){Jt(n,n.return,M)}break;case 4:Ri(e,n),Vi(n);break;case 13:Ri(e,n),Vi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(e0=Qt())),i&4&&qm(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(An=(c=An)||u,Ri(e,n),An=c):Ri(e,n),Vi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(Ye=n,u=n.child;u!==null;){for(h=Ye=u;Ye!==null;){switch(m=Ye,f=m.child,m.tag){case 0:case 11:case 14:case 15:Ao(4,m,m.return);break;case 1:fa(m,m.return);var g=m.stateNode;if(typeof g.componentWillUnmount=="function"){i=m,t=m.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(M){Jt(i,t,M)}}break;case 5:fa(m,m.return);break;case 22:if(m.memoizedState!==null){$m(h);continue}}f!==null?(f.return=m,Ye=f):$m(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=h.stateNode,l=h.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=l1("display",a))}catch(M){Jt(n,n.return,M)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(M){Jt(n,n.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ri(e,n),Vi(n),i&4&&qm(n);break;case 21:break;default:Ri(e,n),Vi(n)}}function Vi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Dx(t)){var i=t;break e}t=t.return}throw Error(be(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Uo(r,""),i.flags&=-33);var s=Xm(n);xd(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Xm(n);vd(n,o,a);break;default:throw Error(be(161))}}catch(l){Jt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function oS(n,e,t){Ye=n,Fx(n)}function Fx(n,e,t){for(var i=(n.mode&1)!==0;Ye!==null;){var r=Ye,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Pl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||An;o=Pl;var c=An;if(Pl=a,(An=l)&&!c)for(Ye=r;Ye!==null;)a=Ye,l=a.child,a.tag===22&&a.memoizedState!==null?Km(r):l!==null?(l.return=a,Ye=l):Km(r);for(;s!==null;)Ye=s,Fx(s),s=s.sibling;Ye=r,Pl=o,An=c}Ym(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ye=s):Ym(n)}}function Ym(n){for(;Ye!==null;){var e=Ye;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:An||Hu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!An)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ii(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Lm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Lm(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&ko(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(be(163))}An||e.flags&512&&gd(e)}catch(m){Jt(e,e.return,m)}}if(e===n){Ye=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ye=t;break}Ye=e.return}}function $m(n){for(;Ye!==null;){var e=Ye;if(e===n){Ye=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ye=t;break}Ye=e.return}}function Km(n){for(;Ye!==null;){var e=Ye;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Hu(4,e)}catch(l){Jt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Jt(e,r,l)}}var s=e.return;try{gd(e)}catch(l){Jt(e,s,l)}break;case 5:var a=e.return;try{gd(e)}catch(l){Jt(e,a,l)}}}catch(l){Jt(e,e.return,l)}if(e===n){Ye=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ye=o;break}Ye=e.return}}var lS=Math.ceil,fu=_r.ReactCurrentDispatcher,Qp=_r.ReactCurrentOwner,Si=_r.ReactCurrentBatchConfig,wt=0,hn=null,en=null,yn=0,ii=0,da=Jr(0),rn=0,Zo=null,Ss=0,Gu=0,jp=0,Ro=null,qn=null,e0=0,Ra=1/0,ar=null,du=!1,_d=null,Vr=null,Ll=!1,Ur=null,pu=0,Co=0,yd=null,Uc=-1,zc=0;function Hn(){return wt&6?Qt():Uc!==-1?Uc:Uc=Qt()}function Wr(n){return n.mode&1?wt&2&&yn!==0?yn&-yn:XM.transition!==null?(zc===0&&(zc=M1()),zc):(n=Lt,n!==0||(n=window.event,n=n===void 0?16:R1(n.type)),n):1}function Oi(n,e,t,i){if(50<Co)throw Co=0,yd=null,Error(be(185));ol(n,t,i),(!(wt&2)||n!==hn)&&(n===hn&&(!(wt&2)&&(Gu|=t),rn===4&&Ir(n,yn)),Qn(n,i),t===1&&wt===0&&!(e.mode&1)&&(Ra=Qt()+500,Ou&&Qr()))}function Qn(n,e){var t=n.callbackNode;Xy(n,e);var i=Jc(n,n===hn?yn:0);if(i===0)t!==null&&rm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&rm(t),e===1)n.tag===0?WM(Zm.bind(null,n)):Y1(Zm.bind(null,n)),BM(function(){!(wt&6)&&Qr()}),t=null;else{switch(S1(i)){case 1:t=bp;break;case 4:t=_1;break;case 16:t=Zc;break;case 536870912:t=y1;break;default:t=Zc}t=Xx(t,Ox.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Ox(n,e){if(Uc=-1,zc=0,wt&6)throw Error(be(327));var t=n.callbackNode;if(ya()&&n.callbackNode!==t)return null;var i=Jc(n,n===hn?yn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=mu(n,i);else{e=i;var r=wt;wt|=2;var s=Bx();(hn!==n||yn!==e)&&(ar=null,Ra=Qt()+500,gs(n,e));do try{hS();break}catch(o){kx(n,o)}while(!0);kp(),fu.current=s,wt=r,en!==null?e=0:(hn=null,yn=0,e=rn)}if(e!==0){if(e===2&&(r=Yf(n),r!==0&&(i=r,e=Md(n,r))),e===1)throw t=Zo,gs(n,0),Ir(n,i),Qn(n,Qt()),t;if(e===6)Ir(n,i);else{if(r=n.current.alternate,!(i&30)&&!cS(r)&&(e=mu(n,i),e===2&&(s=Yf(n),s!==0&&(i=s,e=Md(n,s))),e===1))throw t=Zo,gs(n,0),Ir(n,i),Qn(n,Qt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(be(345));case 2:hs(n,qn,ar);break;case 3:if(Ir(n,i),(i&130023424)===i&&(e=e0+500-Qt(),10<e)){if(Jc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Hn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=td(hs.bind(null,n,qn,ar),e);break}hs(n,qn,ar);break;case 4:if(Ir(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-Fi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Qt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*lS(i/1960))-i,10<i){n.timeoutHandle=td(hs.bind(null,n,qn,ar),i);break}hs(n,qn,ar);break;case 5:hs(n,qn,ar);break;default:throw Error(be(329))}}}return Qn(n,Qt()),n.callbackNode===t?Ox.bind(null,n):null}function Md(n,e){var t=Ro;return n.current.memoizedState.isDehydrated&&(gs(n,e).flags|=256),n=mu(n,e),n!==2&&(e=qn,qn=t,e!==null&&Sd(e)),n}function Sd(n){qn===null?qn=n:qn.push.apply(qn,n)}function cS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!ki(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ir(n,e){for(e&=~jp,e&=~Gu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Fi(e),i=1<<t;n[t]=-1,e&=~i}}function Zm(n){if(wt&6)throw Error(be(327));ya();var e=Jc(n,0);if(!(e&1))return Qn(n,Qt()),null;var t=mu(n,e);if(n.tag!==0&&t===2){var i=Yf(n);i!==0&&(e=i,t=Md(n,i))}if(t===1)throw t=Zo,gs(n,0),Ir(n,e),Qn(n,Qt()),t;if(t===6)throw Error(be(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,hs(n,qn,ar),Qn(n,Qt()),null}function t0(n,e){var t=wt;wt|=1;try{return n(e)}finally{wt=t,wt===0&&(Ra=Qt()+500,Ou&&Qr())}}function ws(n){Ur!==null&&Ur.tag===0&&!(wt&6)&&ya();var e=wt;wt|=1;var t=Si.transition,i=Lt;try{if(Si.transition=null,Lt=1,n)return n()}finally{Lt=i,Si.transition=t,wt=e,!(wt&6)&&Qr()}}function n0(){ii=da.current,zt(da)}function gs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,kM(t)),en!==null)for(t=en.return;t!==null;){var i=t;switch(zp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&nu();break;case 3:ba(),zt(Zn),zt(Pn),Xp();break;case 5:Wp(i);break;case 4:ba();break;case 13:zt(Ht);break;case 19:zt(Ht);break;case 10:Bp(i.type._context);break;case 22:case 23:n0()}t=t.return}if(hn=n,en=n=Xr(n.current,null),yn=ii=e,rn=0,Zo=null,jp=Gu=Ss=0,qn=Ro=null,ps!==null){for(e=0;e<ps.length;e++)if(t=ps[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}ps=null}return n}function kx(n,e){do{var t=en;try{if(kp(),Ic.current=hu,uu){for(var i=Vt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}uu=!1}if(Ms=0,cn=tn=Vt=null,bo=!1,Yo=0,Qp.current=null,t===null||t.return===null){rn=1,Zo=e,en=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=yn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=o,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var m=u.alternate;m?(u.updateQueue=m.updateQueue,u.memoizedState=m.memoizedState,u.lanes=m.lanes):(u.updateQueue=null,u.memoizedState=null)}var f=Fm(a);if(f!==null){f.flags&=-257,Om(f,a,o,s,e),f.mode&1&&zm(s,c,e),e=f,l=c;var g=e.updateQueue;if(g===null){var M=new Set;M.add(l),e.updateQueue=M}else g.add(l);break e}else{if(!(e&1)){zm(s,c,e),i0();break e}l=Error(be(426))}}else if(Ot&&o.mode&1){var v=Fm(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Om(v,a,o,s,e),Fp(Aa(l,o));break e}}s=l=Aa(l,o),rn!==4&&(rn=2),Ro===null?Ro=[s]:Ro.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Sx(s,l,e);Pm(s,d);break e;case 1:o=l;var p=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof p.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Vr===null||!Vr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=wx(s,o,e);Pm(s,y);break e}}s=s.return}while(s!==null)}Gx(t)}catch(w){e=w,en===t&&t!==null&&(en=t=t.return);continue}break}while(!0)}function Bx(){var n=fu.current;return fu.current=hu,n===null?hu:n}function i0(){(rn===0||rn===3||rn===2)&&(rn=4),hn===null||!(Ss&268435455)&&!(Gu&268435455)||Ir(hn,yn)}function mu(n,e){var t=wt;wt|=2;var i=Bx();(hn!==n||yn!==e)&&(ar=null,gs(n,e));do try{uS();break}catch(r){kx(n,r)}while(!0);if(kp(),wt=t,fu.current=i,en!==null)throw Error(be(261));return hn=null,yn=0,rn}function uS(){for(;en!==null;)Hx(en)}function hS(){for(;en!==null&&!zy();)Hx(en)}function Hx(n){var e=Wx(n.alternate,n,ii);n.memoizedProps=n.pendingProps,e===null?Gx(n):en=e,Qp.current=null}function Gx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=rS(t,e),t!==null){t.flags&=32767,en=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{rn=6,en=null;return}}else if(t=iS(t,e,ii),t!==null){en=t;return}if(e=e.sibling,e!==null){en=e;return}en=e=n}while(e!==null);rn===0&&(rn=5)}function hs(n,e,t){var i=Lt,r=Si.transition;try{Si.transition=null,Lt=1,fS(n,e,t,i)}finally{Si.transition=r,Lt=i}return null}function fS(n,e,t,i){do ya();while(Ur!==null);if(wt&6)throw Error(be(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(be(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(qy(n,s),n===hn&&(en=hn=null,yn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Ll||(Ll=!0,Xx(Zc,function(){return ya(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Si.transition,Si.transition=null;var a=Lt;Lt=1;var o=wt;wt|=4,Qp.current=null,aS(n,t),zx(t,n),IM(jf),Qc=!!Qf,jf=Qf=null,n.current=t,oS(t),Fy(),wt=o,Lt=a,Si.transition=s}else n.current=t;if(Ll&&(Ll=!1,Ur=n,pu=r),s=n.pendingLanes,s===0&&(Vr=null),By(t.stateNode),Qn(n,Qt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(du)throw du=!1,n=_d,_d=null,n;return pu&1&&n.tag!==0&&ya(),s=n.pendingLanes,s&1?n===yd?Co++:(Co=0,yd=n):Co=0,Qr(),null}function ya(){if(Ur!==null){var n=S1(pu),e=Si.transition,t=Lt;try{if(Si.transition=null,Lt=16>n?16:n,Ur===null)var i=!1;else{if(n=Ur,Ur=null,pu=0,wt&6)throw Error(be(331));var r=wt;for(wt|=4,Ye=n.current;Ye!==null;){var s=Ye,a=s.child;if(Ye.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Ye=c;Ye!==null;){var u=Ye;switch(u.tag){case 0:case 11:case 15:Ao(8,u,s)}var h=u.child;if(h!==null)h.return=u,Ye=h;else for(;Ye!==null;){u=Ye;var m=u.sibling,f=u.return;if(Nx(u),u===c){Ye=null;break}if(m!==null){m.return=f,Ye=m;break}Ye=f}}}var g=s.alternate;if(g!==null){var M=g.child;if(M!==null){g.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}Ye=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ye=a;else e:for(;Ye!==null;){if(s=Ye,s.flags&2048)switch(s.tag){case 0:case 11:case 15:Ao(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Ye=d;break e}Ye=s.return}}var p=n.current;for(Ye=p;Ye!==null;){a=Ye;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,Ye=x;else e:for(a=p;Ye!==null;){if(o=Ye,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Hu(9,o)}}catch(w){Jt(o,o.return,w)}if(o===a){Ye=null;break e}var y=o.sibling;if(y!==null){y.return=o.return,Ye=y;break e}Ye=o.return}}if(wt=r,Qr(),Zi&&typeof Zi.onPostCommitFiberRoot=="function")try{Zi.onPostCommitFiberRoot(Nu,n)}catch{}i=!0}return i}finally{Lt=t,Si.transition=e}}return!1}function Jm(n,e,t){e=Aa(t,e),e=Sx(n,e,1),n=Gr(n,e,1),e=Hn(),n!==null&&(ol(n,1,e),Qn(n,e))}function Jt(n,e,t){if(n.tag===3)Jm(n,n,t);else for(;e!==null;){if(e.tag===3){Jm(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Vr===null||!Vr.has(i))){n=Aa(t,n),n=wx(e,n,1),e=Gr(e,n,1),n=Hn(),e!==null&&(ol(e,1,n),Qn(e,n));break}}e=e.return}}function dS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Hn(),n.pingedLanes|=n.suspendedLanes&t,hn===n&&(yn&t)===t&&(rn===4||rn===3&&(yn&130023424)===yn&&500>Qt()-e0?gs(n,0):jp|=t),Qn(n,e)}function Vx(n,e){e===0&&(n.mode&1?(e=Ml,Ml<<=1,!(Ml&130023424)&&(Ml=4194304)):e=1);var t=Hn();n=vr(n,e),n!==null&&(ol(n,e,t),Qn(n,t))}function pS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Vx(n,t)}function mS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(be(314))}i!==null&&i.delete(e),Vx(n,t)}var Wx;Wx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Zn.current)$n=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return $n=!1,nS(n,e,t);$n=!!(n.flags&131072)}else $n=!1,Ot&&e.flags&1048576&&$1(e,su,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Dc(n,e),n=e.pendingProps;var r=wa(e,Pn.current);_a(e,t),r=Yp(null,e,i,n,r,t);var s=$p();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Jn(i)?(s=!0,iu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Gp(e),r.updater=Bu,e.stateNode=r,r._reactInternals=e,ld(e,i,n,t),e=hd(null,e,i,!0,s,t)):(e.tag=0,Ot&&s&&Up(e),Bn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Dc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=vS(i),n=Ii(i,n),r){case 0:e=ud(null,e,i,n,t);break e;case 1:e=Hm(null,e,i,n,t);break e;case 11:e=km(null,e,i,n,t);break e;case 14:e=Bm(null,e,i,Ii(i.type,n),t);break e}throw Error(be(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ii(i,r),ud(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ii(i,r),Hm(n,e,i,r,t);case 3:e:{if(Ax(e),n===null)throw Error(be(387));i=e.pendingProps,s=e.memoizedState,r=s.element,ex(n,e),lu(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Aa(Error(be(423)),e),e=Gm(n,e,i,t,r);break e}else if(i!==r){r=Aa(Error(be(424)),e),e=Gm(n,e,i,t,r);break e}else for(oi=Hr(e.stateNode.containerInfo.firstChild),li=e,Ot=!0,Di=null,t=Q1(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Ea(),i===r){e=xr(n,e,t);break e}Bn(n,e,i,t)}e=e.child}return e;case 5:return tx(e),n===null&&sd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,ed(i,r)?a=null:s!==null&&ed(i,s)&&(e.flags|=32),bx(n,e),Bn(n,e,a,t),e.child;case 6:return n===null&&sd(e),null;case 13:return Rx(n,e,t);case 4:return Vp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Ta(e,null,i,t):Bn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ii(i,r),km(n,e,i,r,t);case 7:return Bn(n,e,e.pendingProps,t),e.child;case 8:return Bn(n,e,e.pendingProps.children,t),e.child;case 12:return Bn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Dt(au,i._currentValue),i._currentValue=a,s!==null)if(ki(s.value,a)){if(s.children===r.children&&!Zn.current){e=xr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=hr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),ad(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(be(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),ad(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Bn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,_a(e,t),r=wi(r),i=i(r),e.flags|=1,Bn(n,e,i,t),e.child;case 14:return i=e.type,r=Ii(i,e.pendingProps),r=Ii(i.type,r),Bm(n,e,i,r,t);case 15:return Ex(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ii(i,r),Dc(n,e),e.tag=1,Jn(i)?(n=!0,iu(e)):n=!1,_a(e,t),Mx(e,i,r),ld(e,i,r,t),hd(null,e,i,!0,n,t);case 19:return Cx(n,e,t);case 22:return Tx(n,e,t)}throw Error(be(156,e.tag))};function Xx(n,e){return x1(n,e)}function gS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yi(n,e,t,i){return new gS(n,e,t,i)}function r0(n){return n=n.prototype,!(!n||!n.isReactComponent)}function vS(n){if(typeof n=="function")return r0(n)?1:0;if(n!=null){if(n=n.$$typeof,n===wp)return 11;if(n===Ep)return 14}return 2}function Xr(n,e){var t=n.alternate;return t===null?(t=yi(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Fc(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")r0(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case ia:return vs(t.children,r,s,e);case Sp:a=8,r|=8;break;case If:return n=yi(12,t,e,r|2),n.elementType=If,n.lanes=s,n;case Nf:return n=yi(13,t,e,r),n.elementType=Nf,n.lanes=s,n;case Df:return n=yi(19,t,e,r),n.elementType=Df,n.lanes=s,n;case t1:return Vu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case jv:a=10;break e;case e1:a=9;break e;case wp:a=11;break e;case Ep:a=14;break e;case Rr:a=16,i=null;break e}throw Error(be(130,n==null?n:typeof n,""))}return e=yi(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function vs(n,e,t,i){return n=yi(7,n,i,e),n.lanes=t,n}function Vu(n,e,t,i){return n=yi(22,n,i,e),n.elementType=t1,n.lanes=t,n.stateNode={isHidden:!1},n}function bh(n,e,t){return n=yi(6,n,null,e),n.lanes=t,n}function Ah(n,e,t){return e=yi(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function xS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=oh(0),this.expirationTimes=oh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=oh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function s0(n,e,t,i,r,s,a,o,l){return n=new xS(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=yi(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Gp(s),n}function _S(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:na,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function qx(n){if(!n)return $r;n=n._reactInternals;e:{if(As(n)!==n||n.tag!==1)throw Error(be(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Jn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(be(171))}if(n.tag===1){var t=n.type;if(Jn(t))return q1(n,t,e)}return e}function Yx(n,e,t,i,r,s,a,o,l){return n=s0(t,i,!0,n,r,s,a,o,l),n.context=qx(null),t=n.current,i=Hn(),r=Wr(t),s=hr(i,r),s.callback=e??null,Gr(t,s,r),n.current.lanes=r,ol(n,r,i),Qn(n,i),n}function Wu(n,e,t,i){var r=e.current,s=Hn(),a=Wr(r);return t=qx(t),e.context===null?e.context=t:e.pendingContext=t,e=hr(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Gr(r,e,a),n!==null&&(Oi(n,r,a,s),Lc(n,r,a)),a}function gu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Qm(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function a0(n,e){Qm(n,e),(n=n.alternate)&&Qm(n,e)}function yS(){return null}var $x=typeof reportError=="function"?reportError:function(n){console.error(n)};function o0(n){this._internalRoot=n}Xu.prototype.render=o0.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(be(409));Wu(n,e,null,null)};Xu.prototype.unmount=o0.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ws(function(){Wu(null,n,null,null)}),e[gr]=null}};function Xu(n){this._internalRoot=n}Xu.prototype.unstable_scheduleHydration=function(n){if(n){var e=T1();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Lr.length&&e!==0&&e<Lr[t].priority;t++);Lr.splice(t,0,n),t===0&&A1(n)}};function l0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function qu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function jm(){}function MS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=gu(a);s.call(c)}}var a=Yx(e,i,n,0,null,!1,!1,"",jm);return n._reactRootContainer=a,n[gr]=a.current,Go(n.nodeType===8?n.parentNode:n),ws(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=gu(l);o.call(c)}}var l=s0(n,0,!1,null,null,!1,!1,"",jm);return n._reactRootContainer=l,n[gr]=l.current,Go(n.nodeType===8?n.parentNode:n),ws(function(){Wu(e,l,t,i)}),l}function Yu(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=gu(a);o.call(l)}}Wu(e,a,n,r)}else a=MS(t,e,n,r,i);return gu(a)}w1=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=mo(e.pendingLanes);t!==0&&(Ap(e,t|1),Qn(e,Qt()),!(wt&6)&&(Ra=Qt()+500,Qr()))}break;case 13:ws(function(){var i=vr(n,1);if(i!==null){var r=Hn();Oi(i,n,1,r)}}),a0(n,1)}};Rp=function(n){if(n.tag===13){var e=vr(n,134217728);if(e!==null){var t=Hn();Oi(e,n,134217728,t)}a0(n,134217728)}};E1=function(n){if(n.tag===13){var e=Wr(n),t=vr(n,e);if(t!==null){var i=Hn();Oi(t,n,e,i)}a0(n,e)}};T1=function(){return Lt};b1=function(n,e){var t=Lt;try{return Lt=n,e()}finally{Lt=t}};Wf=function(n,e,t){switch(e){case"input":if(Ff(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Fu(i);if(!r)throw Error(be(90));i1(i),Ff(i,r)}}}break;case"textarea":s1(n,t);break;case"select":e=t.value,e!=null&&ma(n,!!t.multiple,e,!1)}};f1=t0;d1=ws;var SS={usingClientEntryPoint:!1,Events:[cl,oa,Fu,u1,h1,t0]},Za={findFiberByHostInstance:ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wS={bundleType:Za.bundleType,version:Za.version,rendererPackageName:Za.rendererPackageName,rendererConfig:Za.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:_r.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=g1(n),n===null?null:n.stateNode},findFiberByHostInstance:Za.findFiberByHostInstance||yS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Il=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Il.isDisabled&&Il.supportsFiber)try{Nu=Il.inject(wS),Zi=Il}catch{}}ui.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=SS;ui.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!l0(e))throw Error(be(200));return _S(n,e,null,t)};ui.createRoot=function(n,e){if(!l0(n))throw Error(be(299));var t=!1,i="",r=$x;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=s0(n,1,!1,null,null,t,!1,i,r),n[gr]=e.current,Go(n.nodeType===8?n.parentNode:n),new o0(e)};ui.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(be(188)):(n=Object.keys(n).join(","),Error(be(268,n)));return n=g1(e),n=n===null?null:n.stateNode,n};ui.flushSync=function(n){return ws(n)};ui.hydrate=function(n,e,t){if(!qu(e))throw Error(be(200));return Yu(null,n,e,!0,t)};ui.hydrateRoot=function(n,e,t){if(!l0(n))throw Error(be(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=$x;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=Yx(e,null,n,1,t??null,r,!1,s,a),n[gr]=e.current,Go(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new Xu(e)};ui.render=function(n,e,t){if(!qu(e))throw Error(be(200));return Yu(null,n,e,!1,t)};ui.unmountComponentAtNode=function(n){if(!qu(n))throw Error(be(40));return n._reactRootContainer?(ws(function(){Yu(null,null,n,!1,function(){n._reactRootContainer=null,n[gr]=null})}),!0):!1};ui.unstable_batchedUpdates=t0;ui.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!qu(t))throw Error(be(200));if(n==null||n._reactInternals===void 0)throw Error(be(38));return Yu(n,e,t,!1,i)};ui.version="18.3.1-next-f1338f8080-20240426";function Kx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Kx)}catch(n){console.error(n)}}Kx(),Kv.exports=ui;var ES=Kv.exports,Zx,eg=ES;Zx=eg.createRoot,eg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const c0="187",TS=0,tg=1,bS=2,Oc=1,Jx=2,vo=3,Es=0,Rn=1,nn=2,xs=0,Po=1,Ti=2,ng=3,ig=4,AS=5,ta=100,RS=101,CS=102,PS=103,LS=104,IS=200,NS=201,DS=202,US=203,Qx=204,jx=205,zS=206,FS=207,OS=208,kS=209,BS=210,HS=211,GS=212,VS=213,WS=214,wd=0,Ed=1,Td=2,Jo=3,bd=4,Ad=5,Rd=6,Cd=7,$u=0,XS=1,qS=2,fr=0,u0=1,h0=2,f0=3,Ku=4,d0=5,p0=6,m0=7,e_=300,Ca=301,Qo=302,Rh=303,Ch=304,jo=1e3,ur=1001,Pd=1002,gn=1003,YS=1004,Nl=1005,Kn=1006,Ph=1007,zr=1008,si=1009,t_=1010,n_=1011,el=1012,g0=1013,Qi=1014,Ui=1015,Gn=1016,v0=1017,x0=1018,Pa=1020,i_=35902,r_=35899,s_=1021,a_=1022,Ki=1023,Kr=1026,Fr=1027,_0=1028,y0=1029,Ts=1030,M0=1031,S0=1033,kc=33776,Bc=33777,Hc=33778,Gc=33779,Ld=35840,Id=35841,Nd=35842,Dd=35843,Ud=36196,zd=37492,Fd=37496,Od=37488,kd=37489,vu=37490,Bd=37491,Hd=37808,Gd=37809,Vd=37810,Wd=37811,Xd=37812,qd=37813,Yd=37814,$d=37815,Kd=37816,Zd=37817,Jd=37818,Qd=37819,jd=37820,ep=37821,tp=36492,np=36494,ip=36495,rp=36283,sp=36284,xu=36285,ap=36286,$S=3200,La=0,KS=1,Nr="",ri="srgb",_u="srgb-linear",yu="linear",Pt="srgb",Lh=7680,ZS=519,JS=512,QS=513,jS=514,o_=515,ew=516,tw=517,l_=518,c_=519,u_=35044,qr=35048,rg="300 es",zi=2e3,tl=2001;function nw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Mu(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function iw(){const n=Mu("canvas");return n.style.display="block",n}const sg={};function Su(...n){const e="THREE."+n.shift();console.log(e,...n)}function h_(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qe(...n){n=h_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Et(...n){n=h_(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Vc(...n){const e=n.join(" ");e in sg||(sg[e]=!0,Qe(...n))}function rw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const sw={[wd]:wd,[Td]:Rd,[bd]:bd,[Jo]:Ad,[Ed]:Ed,[Rd]:Td,[Cd]:Cd,[Ad]:Jo};class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ih=Math.PI/180,wu=180/Math.PI;function Cs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function dt(n,e,t){return Math.max(e,Math.min(t,n))}function aw(n,e){return(n%e+e)%e}function Nh(n,e,t){return(1-t)*n+t*e}function ow(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function f_(n,e){if(e.constructor===Float32Array)return n;const t=Zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function d_(n,e){if(e.constructor===Float32Array)return n;const t=Zu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const B0=class B0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};B0.prototype.isVector2=!0;let Re=B0;class Ps{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],m=s[a+0],f=s[a+1],g=s[a+2],M=s[a+3];if(h!==M||l!==m||c!==f||u!==g){let v=l*m+c*f+u*g+h*M;v<0&&(m=-m,f=-f,g=-g,M=-M,v=-v);let d=1-o;if(v<.9995){const p=Math.acos(v),x=Math.sin(p);d=Math.sin(d*p)/x,o=Math.sin(o*p)/x,l=l*d+m*o,c=c*d+f*o,u=u*d+g*o,h=h*d+M*o}else{l=l*d+m*o,c=c*d+f*o,u=u*d+g*o,h=h*d+M*o;const p=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=p,c*=p,u*=p,h*=p}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],m=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*h+l*f-c*m,e[t+1]=l*g+u*m+c*h-o*f,e[t+2]=c*g+u*f+o*m-l*h,e[t+3]=u*g-o*h-l*m-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),m=l(i/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=m*u*h+c*f*g,this._y=c*f*h-m*u*g,this._z=c*u*g+m*f*h,this._w=c*u*h-m*f*g;break;case"YXZ":this._x=m*u*h+c*f*g,this._y=c*f*h-m*u*g,this._z=c*u*g-m*f*h,this._w=c*u*h+m*f*g;break;case"ZXY":this._x=m*u*h-c*f*g,this._y=c*f*h+m*u*g,this._z=c*u*g+m*f*h,this._w=c*u*h-m*f*g;break;case"ZYX":this._x=m*u*h-c*f*g,this._y=c*f*h+m*u*g,this._z=c*u*g-m*f*h,this._w=c*u*h+m*f*g;break;case"YZX":this._x=m*u*h+c*f*g,this._y=c*f*h+m*u*g,this._z=c*u*g-m*f*h,this._w=c*u*h-m*f*g;break;case"XZY":this._x=m*u*h-c*f*g,this._y=c*f*h-m*u*g,this._z=c*u*g+m*f*h,this._w=c*u*h+m*f*g;break;default:Qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],m=i+o+h;if(m>0){const f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const H0=class H0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ag.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ag.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dh.copy(this).projectOnVector(e),this.sub(Dh)}reflect(e){return this.sub(Dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};H0.prototype.isVector3=!0;let B=H0;const Dh=new B,ag=new Ps,G0=class G0{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],m=i[2],f=i[5],g=i[8],M=r[0],v=r[3],d=r[6],p=r[1],x=r[4],y=r[7],w=r[2],E=r[5],_=r[8];return s[0]=a*M+o*p+l*w,s[3]=a*v+o*x+l*E,s[6]=a*d+o*y+l*_,s[1]=c*M+u*p+h*w,s[4]=c*v+u*x+h*E,s[7]=c*d+u*y+h*_,s[2]=m*M+f*p+g*w,s[5]=m*v+f*x+g*E,s[8]=m*d+f*y+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,m=o*l-u*s,f=c*s-a*l,g=t*h+i*m+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=h*M,e[1]=(r*c-u*i)*M,e[2]=(o*i-r*a)*M,e[3]=m*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=f*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Vc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uh.makeScale(e,t)),this}rotate(e){return Vc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uh.makeRotation(-e)),this}translate(e,t){return Vc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};G0.prototype.isMatrix3=!0;let nt=G0;const Uh=new nt,og=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lg=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lw(){const n={enabled:!0,workingColorSpace:_u,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Pt&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pt&&(r.r=Ma(r.r),r.g=Ma(r.g),r.b=Ma(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nr?yu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_u]:{primaries:e,whitePoint:i,transfer:yu,toXYZ:og,fromXYZ:lg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:og,fromXYZ:lg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),n}const vt=lw();function dr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fs;class cw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=Mu("canvas")),Fs.width=e.width,Fs.height=e.height;const r=Fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Mu("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=dr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(dr(t[i]/255)*255):t[i]=dr(t[i]);return{data:t,width:e.width,height:e.height}}else return Qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uw=0;class w0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uw++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(zh(r[a].image)):s.push(zh(r[a]))}else s=zh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qe("Texture: Unable to serialize Texture."),{})}let hw=0;const Fh=new B;class Cn extends Rs{constructor(e=Cn.DEFAULT_IMAGE,t=Cn.DEFAULT_MAPPING,i=ur,r=ur,s=Kn,a=zr,o=Ki,l=si,c=Cn.DEFAULT_ANISOTROPY,u=Nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hw++}),this.uuid=Cs(),this.name="",this.source=new w0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==e_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jo:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case Pd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jo:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case Pd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=e_;Cn.DEFAULT_ANISOTROPY=1;const V0=class V0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],m=l[1],f=l[5],g=l[9],M=l[2],v=l[6],d=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-M)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+M)<.1&&Math.abs(g+v)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(f+1)/2,w=(d+1)/2,E=(u+m)/4,_=(h+M)/4,S=(g+v)/4;return x>y&&x>w?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=_/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=_/s,r=S/s),this.set(i,r,s,t),this}let p=Math.sqrt((v-g)*(v-g)+(h-M)*(h-M)+(m-u)*(m-u));return Math.abs(p)<.001&&(p=1),this.x=(v-g)/p,this.y=(h-M)/p,this.z=(m-u)/p,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};V0.prototype.isVector4=!0;let kt=V0;class fw extends Rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Cn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new w0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends fw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class p_ extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dw extends Cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=gn,this.minFilter=gn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Lu=class Lu{constructor(e,t,i,r,s,a,o,l,c,u,h,m,f,g,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,m,f,g,M,v)}set(e,t,i,r,s,a,o,l,c,u,h,m,f,g,M,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=m,d[3]=f,d[7]=g,d[11]=M,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Os.setFromMatrixColumn(e,0).length(),s=1/Os.setFromMatrixColumn(e,1).length(),a=1/Os.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const m=a*u,f=a*h,g=o*u,M=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=m-M*c,t[9]=-o*l,t[2]=M-m*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const m=l*u,f=l*h,g=c*u,M=c*h;t[0]=m+M*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=M+m*o,t[10]=a*l}else if(e.order==="ZXY"){const m=l*u,f=l*h,g=c*u,M=c*h;t[0]=m-M*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=M-m*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const m=a*u,f=a*h,g=o*u,M=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=m*c+M,t[1]=l*h,t[5]=M*c+m,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const m=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*u,t[4]=M-m*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=m-M*h}else if(e.order==="XZY"){const m=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=m*h+M,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=M*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pw,e,mw)}lookAt(e,t,i){const r=this.elements;return ti.subVectors(e,t),ti.lengthSq()===0&&(ti.z=1),ti.normalize(),Sr.crossVectors(i,ti),Sr.lengthSq()===0&&(Math.abs(i.z)===1?ti.x+=1e-4:ti.z+=1e-4,ti.normalize(),Sr.crossVectors(i,ti)),Sr.normalize(),Dl.crossVectors(ti,Sr),r[0]=Sr.x,r[4]=Dl.x,r[8]=ti.x,r[1]=Sr.y,r[5]=Dl.y,r[9]=ti.y,r[2]=Sr.z,r[6]=Dl.z,r[10]=ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],m=i[9],f=i[13],g=i[2],M=i[6],v=i[10],d=i[14],p=i[3],x=i[7],y=i[11],w=i[15],E=r[0],_=r[4],S=r[8],P=r[12],T=r[1],N=r[5],L=r[9],H=r[13],b=r[2],F=r[6],k=r[10],I=r[14],z=r[3],U=r[7],X=r[11],R=r[15];return s[0]=a*E+o*T+l*b+c*z,s[4]=a*_+o*N+l*F+c*U,s[8]=a*S+o*L+l*k+c*X,s[12]=a*P+o*H+l*I+c*R,s[1]=u*E+h*T+m*b+f*z,s[5]=u*_+h*N+m*F+f*U,s[9]=u*S+h*L+m*k+f*X,s[13]=u*P+h*H+m*I+f*R,s[2]=g*E+M*T+v*b+d*z,s[6]=g*_+M*N+v*F+d*U,s[10]=g*S+M*L+v*k+d*X,s[14]=g*P+M*H+v*I+d*R,s[3]=p*E+x*T+y*b+w*z,s[7]=p*_+x*N+y*F+w*U,s[11]=p*S+x*L+y*k+w*X,s[15]=p*P+x*H+y*I+w*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],m=e[10],f=e[14],g=e[3],M=e[7],v=e[11],d=e[15],p=l*f-c*m,x=o*f-c*h,y=o*m-l*h,w=a*f-c*u,E=a*m-l*u,_=a*h-o*u;return t*(M*p-v*x+d*y)-i*(g*p-v*w+d*E)+r*(g*x-M*w+d*_)-s*(g*y-M*E+v*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],m=e[10],f=e[11],g=e[12],M=e[13],v=e[14],d=e[15],p=t*o-i*a,x=t*l-r*a,y=t*c-s*a,w=i*l-r*o,E=i*c-s*o,_=r*c-s*l,S=u*M-h*g,P=u*v-m*g,T=u*d-f*g,N=h*v-m*M,L=h*d-f*M,H=m*d-f*v,b=p*H-x*L+y*N+w*T-E*P+_*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/b;return e[0]=(o*H-l*L+c*N)*F,e[1]=(r*L-i*H-s*N)*F,e[2]=(M*_-v*E+d*w)*F,e[3]=(m*E-h*_-f*w)*F,e[4]=(l*T-a*H-c*P)*F,e[5]=(t*H-r*T+s*P)*F,e[6]=(v*y-g*_-d*x)*F,e[7]=(u*_-m*y+f*x)*F,e[8]=(a*L-o*T+c*S)*F,e[9]=(i*T-t*L-s*S)*F,e[10]=(g*E-M*y+d*p)*F,e[11]=(h*y-u*E-f*p)*F,e[12]=(o*P-a*N-l*S)*F,e[13]=(t*N-i*P+r*S)*F,e[14]=(M*x-g*w-v*p)*F,e[15]=(u*w-h*x+m*p)*F,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,m=s*c,f=s*u,g=s*h,M=a*u,v=a*h,d=o*h,p=l*c,x=l*u,y=l*h,w=i.x,E=i.y,_=i.z;return r[0]=(1-(M+d))*w,r[1]=(f+y)*w,r[2]=(g-x)*w,r[3]=0,r[4]=(f-y)*E,r[5]=(1-(m+d))*E,r[6]=(v+p)*E,r[7]=0,r[8]=(g+x)*_,r[9]=(v-p)*_,r[10]=(1-(m+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Os.set(r[0],r[1],r[2]).length();const o=Os.set(r[4],r[5],r[6]).length(),l=Os.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ci.copy(this);const c=1/a,u=1/o,h=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=h,Ci.elements[9]*=h,Ci.elements[10]*=h,t.setFromRotationMatrix(Ci),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=zi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),m=(t+e)/(t-e),f=(i+r)/(i-r);let g,M;if(l)g=s/(a-s),M=a*s/(a-s);else if(o===zi)g=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===tl)g=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=zi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),m=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,M;if(l)g=1/(a-s),M=a/(a-s);else if(o===zi)g=-2/(a-s),M=-(a+s)/(a-s);else if(o===tl)g=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Lu.prototype.isMatrix4=!0;let bt=Lu;const Os=new B,Ci=new bt,pw=new B(0,0,0),mw=new B(1,1,1),Sr=new B,Dl=new B,ti=new B,cg=new bt,ug=new Ps;class Bi{constructor(e=0,t=0,i=0,r=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],m=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ug.setFromEuler(this),this.setFromQuaternion(ug,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class m_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gw=0;const hg=new B,ks=new Ps,tr=new bt,Ul=new B,Ja=new B,vw=new B,xw=new Ps,fg=new B(1,0,0),dg=new B(0,1,0),pg=new B(0,0,1),mg={type:"added"},_w={type:"removed"},Bs={type:"childadded",child:null},Oh={type:"childremoved",child:null};class At extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gw++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new B,t=new Bi,i=new Ps,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new bt},normalMatrix:{value:new nt}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new m_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(fg,e)}rotateY(e){return this.rotateOnAxis(dg,e)}rotateZ(e){return this.rotateOnAxis(pg,e)}translateOnAxis(e,t){return hg.copy(e).applyQuaternion(this.quaternion),this.position.add(hg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fg,e)}translateY(e){return this.translateOnAxis(dg,e)}translateZ(e){return this.translateOnAxis(pg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ul.copy(e):Ul.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(Ja,Ul,this.up):tr.lookAt(Ul,Ja,this.up),this.quaternion.setFromRotationMatrix(tr),r&&(tr.extractRotation(r.matrixWorld),ks.setFromRotationMatrix(tr),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mg),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_w),Oh.child=e,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mg),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,e,vw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ja,xw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),m=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}At.DEFAULT_UP=new B(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Gt extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yw={type:"move"};class kh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const v=t.getJointPose(M,i),d=this._getHandJoint(c,M);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&m>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yw)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const g_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},zl={h:0,s:0,l:0};function Bh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=vt.workingColorSpace){if(e=aw(e,1),t=dt(t,0,1),i=dt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Bh(a,s,e+1/3),this.g=Bh(a,s,e),this.b=Bh(a,s,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=ri){function i(s){s!==void 0&&parseFloat(s)<1&&Qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){const i=g_[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return vt.workingToColorSpace(bn.copy(this),e),Math.round(dt(bn.r*255,0,255))*65536+Math.round(dt(bn.g*255,0,255))*256+Math.round(dt(bn.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(bn.copy(this),t);const i=bn.r,r=bn.g,s=bn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=ri){vt.workingToColorSpace(bn.copy(this),e);const t=bn.r,i=bn.g,r=bn.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(zl);const i=Nh(wr.h,zl.h,t),r=Nh(wr.s,zl.s,t),s=Nh(wr.l,zl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new We;We.NAMES=g_;class E0{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new We(e),this.density=t}clone(){return new E0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class T0 extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Pi=new B,nr=new B,Hh=new B,ir=new B,Hs=new B,Gs=new B,gg=new B,Gh=new B,Vh=new B,Wh=new B,Xh=new kt,qh=new kt,Yh=new kt;class _i{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Pi.subVectors(e,t),r.cross(Pi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Pi.subVectors(r,t),nr.subVectors(i,t),Hh.subVectors(e,t);const a=Pi.dot(Pi),o=Pi.dot(nr),l=Pi.dot(Hh),c=nr.dot(nr),u=nr.dot(Hh),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const m=1/h,f=(c*l-o*u)*m,g=(a*u-o*l)*m;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ir.x),l.addScaledVector(a,ir.y),l.addScaledVector(o,ir.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(e,t),qh.fromBufferAttribute(e,i),Yh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Xh,s.x),a.addScaledVector(qh,s.y),a.addScaledVector(Yh,s.z),a}static isFrontFacing(e,t,i,r){return Pi.subVectors(i,t),nr.subVectors(e,t),Pi.cross(nr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Pi.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return _i.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return _i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Hs.subVectors(r,i),Gs.subVectors(s,i),Gh.subVectors(e,i);const l=Hs.dot(Gh),c=Gs.dot(Gh);if(l<=0&&c<=0)return t.copy(i);Vh.subVectors(e,r);const u=Hs.dot(Vh),h=Gs.dot(Vh);if(u>=0&&h<=u)return t.copy(r);const m=l*h-u*c;if(m<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Hs,a);Wh.subVectors(e,s);const f=Hs.dot(Wh),g=Gs.dot(Wh);if(g>=0&&f<=g)return t.copy(s);const M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Gs,o);const v=u*g-f*h;if(v<=0&&h-u>=0&&f-g>=0)return gg.subVectors(s,r),o=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(gg,o);const d=1/(v+M+m);return a=M*d,o=m*d,t.copy(i).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class jr{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Li):Li.fromBufferAttribute(s,a),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fl.copy(i.boundingBox)),Fl.applyMatrix4(e.matrixWorld),this.union(Fl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qa),Ol.subVectors(this.max,Qa),Vs.subVectors(e.a,Qa),Ws.subVectors(e.b,Qa),Xs.subVectors(e.c,Qa),Er.subVectors(Ws,Vs),Tr.subVectors(Xs,Ws),is.subVectors(Vs,Xs);let t=[0,-Er.z,Er.y,0,-Tr.z,Tr.y,0,-is.z,is.y,Er.z,0,-Er.x,Tr.z,0,-Tr.x,is.z,0,-is.x,-Er.y,Er.x,0,-Tr.y,Tr.x,0,-is.y,is.x,0];return!$h(t,Vs,Ws,Xs,Ol)||(t=[1,0,0,0,1,0,0,0,1],!$h(t,Vs,Ws,Xs,Ol))?!1:(kl.crossVectors(Er,Tr),t=[kl.x,kl.y,kl.z],$h(t,Vs,Ws,Xs,Ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const rr=[new B,new B,new B,new B,new B,new B,new B,new B],Li=new B,Fl=new jr,Vs=new B,Ws=new B,Xs=new B,Er=new B,Tr=new B,is=new B,Qa=new B,Ol=new B,kl=new B,rs=new B;function $h(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){rs.fromArray(n,s);const o=r.x*Math.abs(rs.x)+r.y*Math.abs(rs.y)+r.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),u=i.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const jt=new B,Bl=new Re;let Mw=0;class Wt extends Rs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=u_,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=e!==void 0?Zu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Bl.fromBufferAttribute(this,t),Bl.applyMatrix3(e),this.setXY(t,Bl.x,Bl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):f_(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):d_(e,this.array)}}class v_ extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class x_ extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Je extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Sw=new jr,ja=new B,Kh=new B;class Ls{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Sw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);const t=ja.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ja,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(Kh)),this.expandByPoint(ja.copy(e.center).sub(Kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ww=0;const pi=new bt,Zh=new At,qs=new B,ni=new jr,eo=new jr,ln=new B;class Rt extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ww++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nw(e)?x_:v_)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return Zh.lookAt(e),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ni.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,ni.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(ni.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(ln.addVectors(ni.min,eo.min),ni.expandByPoint(ln),ln.addVectors(ni.max,eo.max),ni.expandByPoint(ln)):(ni.expandByPoint(eo.min),ni.expandByPoint(eo.max))}ni.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ln));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ln.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(e,c),ln.add(qs)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Wt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new B,l[P]=new B;const u=new B,h=new B,m=new B,f=new Re,g=new Re,M=new Re,v=new B,d=new B;function p(P,T,N){c[P]=c[T]=c[N]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,T),m.fromBufferAttribute(i,N),f.fromBufferAttribute(s,P),g.fromBufferAttribute(s,T),M.fromBufferAttribute(s,N),h.sub(u),m.sub(u),g.sub(f),M.sub(f);const L=1/(g.x*M.y-M.x*g.y);isFinite(L)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(m,-g.y).multiplyScalar(L),d.copy(m).multiplyScalar(g.x).addScaledVector(h,-M.x).multiplyScalar(L),o[P].add(v),o[T].add(v),o[N].add(v),l[P].add(d),l[T].add(d),l[N].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,T=x.length;P<T;++P){const N=x[P],L=N.start,H=N.count;for(let b=L,F=L+H;b<F;b+=3)p(e.getX(b+0),e.getX(b+1),e.getX(b+2))}const y=new B,w=new B,E=new B,_=new B;function S(P){E.fromBufferAttribute(r,P),_.copy(E);const T=o[P];y.copy(T),y.sub(E.multiplyScalar(E.dot(T))).normalize(),w.crossVectors(_,T);const L=w.dot(l[P])<0?-1:1;a.setXYZW(P,y.x,y.y,y.z,L)}for(let P=0,T=i.count;P<T;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);const r=new B,s=new B,a=new B,o=new B,l=new B,c=new B,u=new B,h=new B;if(e)for(let m=0,f=e.count;m<f;m+=3){const g=e.getX(m+0),M=e.getX(m+1),v=e.getX(m+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,v),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,v),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let m=0,f=t.count;m<f;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,m=new c.constructor(l.length*u);let f=0,g=0;for(let M=0,v=l.length;M<v;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*u;for(let d=0;d<u;d++)m[g++]=c[f++]}return new Wt(m,u,h)}if(this.index===null)return Qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const m=c[u],f=e(m,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let m=0,f=h.length;m<f;m++)u.push(h[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ew{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=u_,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=vg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=vg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function vg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Cs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Fn=new B;class Eu{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Zu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Su("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Eu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Su("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):f_(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):d_(e,this.data.array)}}const Jh=new B,Tw=new B,bw=new nt;class Pr{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Jh.subVectors(i,t).cross(Tw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Jh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||bw.getNormalMatrix(e),r=this.coplanarPoint(Jh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Aw=0;class Gi extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Aw++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Po,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qx,this.blendDst=jx,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ZS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lh,this.stencilZFail=Lh,this.stencilZPass=Lh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Qe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class __ extends Gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ys;const to=new B,$s=new B,Ks=new B,Zs=new Re,no=new Re,y_=new bt,Hl=new B,io=new B,Gl=new B,xg=new Re,Qh=new Re,_g=new Re;class Rw extends At{constructor(e=new __){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ew(t,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new Eu(i,3,0,!1)),Ys.setAttribute("uv",new Eu(i,2,3,!1))}this.geometry=Ys,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Et('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),y_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Ks.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Vl(Hl.set(-.5,-.5,0),Ks,a,$s,r,s),Vl(io.set(.5,-.5,0),Ks,a,$s,r,s),Vl(Gl.set(.5,.5,0),Ks,a,$s,r,s),xg.set(0,0),Qh.set(1,0),_g.set(1,1);let o=e.ray.intersectTriangle(Hl,io,Gl,!1,to);if(o===null&&(Vl(io.set(-.5,.5,0),Ks,a,$s,r,s),Qh.set(0,1),o=e.ray.intersectTriangle(Hl,Gl,io,!1,to),o===null))return;const l=e.ray.origin.distanceTo(to);l<e.near||l>e.far||t.push({distance:l,point:to.clone(),uv:_i.getInterpolation(to,Hl,io,Gl,xg,Qh,_g,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Vl(n,e,t,i,r,s){Zs.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(no.x=s*Zs.x-r*Zs.y,no.y=r*Zs.x+s*Zs.y):no.copy(Zs),n.copy(e),n.x+=no.x,n.y+=no.y,n.applyMatrix4(y_)}const sr=new B,jh=new B,Wl=new B,Xl=new B;class b0{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){jh.copy(e).add(t).multiplyScalar(.5),Wl.copy(t).sub(e).normalize(),Xl.copy(this.origin).sub(jh);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Wl),o=Xl.dot(this.direction),l=-Xl.dot(Wl),c=Xl.lengthSq(),u=Math.abs(1-a*a);let h,m,f,g;if(u>0)if(h=a*l-o,m=a*o-l,g=s*u,h>=0)if(m>=-g)if(m<=g){const M=1/u;h*=M,m*=M,f=h*(h+a*m+2*o)+m*(a*h+m+2*l)+c}else m=s,h=Math.max(0,-(a*m+o)),f=-h*h+m*(m+2*l)+c;else m=-s,h=Math.max(0,-(a*m+o)),f=-h*h+m*(m+2*l)+c;else m<=-g?(h=Math.max(0,-(-a*s+o)),m=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+m*(m+2*l)+c):m<=g?(h=0,m=Math.min(Math.max(-s,-l),s),f=m*(m+2*l)+c):(h=Math.max(0,-(a*s+o)),m=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+m*(m+2*l)+c);else m=a>0?-s:s,h=Math.max(0,-(a*m+o)),f=-h*h+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(jh).addScaledVector(Wl,m),f}intersectSphere(e,t){if(e.radius<0)return null;sr.subVectors(e.center,this.origin);const i=sr.dot(this.direction),r=sr.dot(sr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),u>=0?(s=(e.min.y-m.y)*u,a=(e.max.y-m.y)*u):(s=(e.max.y-m.y)*u,a=(e.min.y-m.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-m.z)*h,l=(e.max.z-m.z)*h):(o=(e.max.z-m.z)*h,l=(e.min.z-m.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,m=e.y-a.y,f=e.z-a.z,g=t.x-a.x,M=t.y-a.y,v=t.z-a.z,d=i.x-a.x,p=i.y-a.y,x=i.z-a.z,y=Math.abs(l),w=Math.abs(c),E=Math.abs(u);let _,S,P,T,N,L,H,b,F,k,I,z;if(y>=w&&y>=E?(P=l,L=h,F=g,z=d,l>=0?(_=c,S=u,T=m,N=f,H=M,b=v,k=p,I=x):(_=u,S=c,T=f,N=m,H=v,b=M,k=x,I=p)):w>=E?(P=c,L=m,F=M,z=p,c>=0?(_=u,S=l,T=f,N=h,H=v,b=g,k=x,I=d):(_=l,S=u,T=h,N=f,H=g,b=v,k=d,I=x)):(P=u,L=f,F=v,z=x,u>=0?(_=l,S=c,T=h,N=m,H=g,b=M,k=d,I=p):(_=c,S=l,T=m,N=h,H=M,b=g,k=p,I=d)),P===0)return null;const U=_/P,X=S/P,R=1/P,V=T-U*L,te=N-X*L,Z=H-U*F,ee=b-X*F,ue=k-U*z,se=I-X*z,fe=ue*ee-se*Z,ye=V*se-te*ue,$e=Z*te-ee*V;if(r){if(fe<0||ye<0||$e<0)return null}else if((fe<0||ye<0||$e<0)&&(fe>0||ye>0||$e>0))return null;const Ue=fe+ye+$e;if(Ue===0)return null;const Se=R*(fe*L+ye*F+$e*z);return(Ue>0?Se<0:Se>0)?null:this.at(Se/Ue,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jn extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=$u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const yg=new bt,ss=new b0,ql=new Ls,Mg=new B,Yl=new B,$l=new B,Kl=new B,ef=new B,Zl=new B,Sg=new B,Jl=new B;class ht extends At{constructor(e=new Rt,t=new jn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Zl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(ef.fromBufferAttribute(h,e),a?Zl.addScaledVector(ef,u):Zl.addScaledVector(ef.sub(t),u))}t.add(Zl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),ss.copy(e.ray).recast(e.near),!(ql.containsPoint(ss.origin)===!1&&(ss.intersectSphere(ql,Mg)===null||ss.origin.distanceToSquared(Mg)>(e.far-e.near)**2))&&(yg.copy(s).invert(),ss.copy(e.ray).applyMatrix4(yg),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,m=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=m.length;g<M;g++){const v=m[g],d=a[v.materialIndex],p=Math.max(v.start,f.start),x=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let y=p,w=x;y<w;y+=3){const E=o.getX(y),_=o.getX(y+1),S=o.getX(y+2);r=Ql(this,d,e,i,c,u,h,E,_,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let v=g,d=M;v<d;v+=3){const p=o.getX(v),x=o.getX(v+1),y=o.getX(v+2);r=Ql(this,a,e,i,c,u,h,p,x,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=m.length;g<M;g++){const v=m[g],d=a[v.materialIndex],p=Math.max(v.start,f.start),x=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let y=p,w=x;y<w;y+=3){const E=y,_=y+1,S=y+2;r=Ql(this,d,e,i,c,u,h,E,_,S),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let v=g,d=M;v<d;v+=3){const p=v,x=v+1,y=v+2;r=Ql(this,a,e,i,c,u,h,p,x,y),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function Cw(n,e,t,i,r,s,a,o){let l;if(e.side===Rn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Es,o),l===null)return null;Jl.copy(o),Jl.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Jl);return c<t.near||c>t.far?null:{distance:c,point:Jl.clone(),object:n}}function Ql(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Yl),n.getVertexPosition(l,$l),n.getVertexPosition(c,Kl);const u=Cw(n,e,t,i,Yl,$l,Kl,Sg);if(u){const h=new B;_i.getBarycoord(Sg,Yl,$l,Kl,h),r&&(u.uv=_i.getInterpolatedAttribute(r,o,l,c,h,new Re)),s&&(u.uv1=_i.getInterpolatedAttribute(s,o,l,c,h,new Re)),a&&(u.normal=_i.getInterpolatedAttribute(a,o,l,c,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const m={a:o,b:l,c,normal:new B,materialIndex:0};_i.getNormal(Yl,$l,Kl,m.normal),u.face=m,u.barycoord=h}return u}class M_ extends Cn{constructor(e=null,t=1,i=1,r,s,a,o,l,c=gn,u=gn,h,m){super(null,a,o,l,c,u,r,s,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wg extends Wt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Js=new bt,Eg=new bt,jl=[],Tg=new jr,Pw=new bt,ro=new ht,so=new Ls;class Mi extends ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Pw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),Tg.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(Tg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Js),so.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(i),e.ray.intersectsSphere(so)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Js),Eg.multiplyMatrices(i,Js),ro.matrixWorld=Eg,ro.raycast(e,jl);for(let a=0,o=jl.length;a<o;a++){const l=jl[a];l.instanceId=s,l.object=this,t.push(l)}jl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new M_(new Float32Array(r*this.count),r,this.count,_0,Ui));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const as=new Ls,Lw=new Re(.5,.5),ec=new B;class nl{constructor(e=new Pr,t=new Pr,i=new Pr,r=new Pr,s=new Pr,a=new Pr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],m=s[6],f=s[7],g=s[8],M=s[9],v=s[10],d=s[11],p=s[12],x=s[13],y=s[14],w=s[15];if(r[0].setComponents(c-a,f-u,d-g,w-p).normalize(),r[1].setComponents(c+a,f+u,d+g,w+p).normalize(),r[2].setComponents(c+o,f+h,d+M,w+x).normalize(),r[3].setComponents(c-o,f-h,d-M,w-x).normalize(),i)r[4].setComponents(l,m,v,y).normalize(),r[5].setComponents(c-l,f-m,d-v,w-y).normalize();else if(r[4].setComponents(c-l,f-m,d-v,w-y).normalize(),t===zi)r[5].setComponents(c+l,f+m,d+v,w+y).normalize();else if(t===tl)r[5].setComponents(l,m,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);const t=Lw.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ec.x=r.normal.x>0?e.max.x:e.min.x,ec.y=r.normal.y>0?e.max.y:e.min.y,ec.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bg=new bt;class A0{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];bg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new nl),i[r].setFromProjectionMatrix(bg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new nl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new A0().copy(this)}}class S_ extends Gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Tu=new B,bu=new B,Ag=new bt,ao=new b0,tc=new Ls,tf=new B,Rg=new B;class Iw extends At{constructor(e=new Rt,t=new S_){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Tu.fromBufferAttribute(t,r-1),bu.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Tu.distanceTo(bu);e.setAttribute("lineDistance",new Je(i,1))}else Qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(r),tc.radius+=s,e.ray.intersectsSphere(tc)===!1)return;Ag.copy(r).invert(),ao.copy(e.ray).applyMatrix4(Ag);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,m=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let M=f,v=g-1;M<v;M+=c){const d=u.getX(M),p=u.getX(M+1),x=nc(this,e,ao,l,d,p,M);x&&t.push(x)}if(this.isLineLoop){const M=u.getX(g-1),v=u.getX(f),d=nc(this,e,ao,l,M,v,g-1);d&&t.push(d)}}else{const f=Math.max(0,a.start),g=Math.min(m.count,a.start+a.count);for(let M=f,v=g-1;M<v;M+=c){const d=nc(this,e,ao,l,M,M+1,M);d&&t.push(d)}if(this.isLineLoop){const M=nc(this,e,ao,l,g-1,f,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function nc(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Tu.fromBufferAttribute(o,r),bu.fromBufferAttribute(o,s),t.distanceSqToSegment(Tu,bu,tf,Rg)>i)return;tf.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(tf);if(!(c<e.near||c>e.far))return{distance:c,point:Rg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Cg=new B,Pg=new B;class w_ extends Iw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Cg.fromBufferAttribute(t,r),Pg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Cg.distanceTo(Pg);e.setAttribute("lineDistance",new Je(i,1))}else Qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Nw extends Gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lg=new bt,op=new b0,ic=new Ls,rc=new B;class Dw extends At{constructor(e=new Rt,t=new Nw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ic.copy(i.boundingSphere),ic.applyMatrix4(r),ic.radius+=s,e.ray.intersectsSphere(ic)===!1)return;Lg.copy(r).invert(),op.copy(e.ray).applyMatrix4(Lg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const m=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=m,M=f;g<M;g++){const v=c.getX(g);rc.fromBufferAttribute(h,v),Ig(rc,v,l,r,e,t,this)}}else{const m=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=m,M=f;g<M;g++)rc.fromBufferAttribute(h,g),Ig(rc,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ig(n,e,t,i,r,s,a){const o=op.distanceSqToPoint(n);if(o<t){const l=new B;op.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class E_ extends Cn{constructor(e=[],t=Ca,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class T_ extends Cn{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ia extends Cn{constructor(e,t,i=Qi,r,s,a,o=gn,l=gn,c,u=Kr,h=1){if(u!==Kr&&u!==Fr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:t,depth:h};super(m,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new w0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class b_ extends Ia{constructor(e,t=Qi,i=Ca,r,s,a=gn,o=gn,l,c=Kr){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class A_ extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ke extends Rt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let m=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2));function g(M,v,d,p,x,y,w,E,_,S,P){const T=y/_,N=w/S,L=y/2,H=w/2,b=E/2,F=_+1,k=S+1;let I=0,z=0;const U=new B;for(let X=0;X<k;X++){const R=X*N-H;for(let V=0;V<F;V++){const te=V*T-L;U[M]=te*p,U[v]=R*x,U[d]=b,c.push(U.x,U.y,U.z),U[M]=0,U[v]=0,U[d]=E>0?1:-1,u.push(U.x,U.y,U.z),h.push(V/_),h.push(1-X/S),I+=1}}for(let X=0;X<S;X++)for(let R=0;R<_;R++){const V=m+R+F*X,te=m+R+F*(X+1),Z=m+(R+1)+F*(X+1),ee=m+(R+1)+F*X;l.push(V,te,ee),l.push(te,Z,ee),z+=6}o.addGroup(f,z,P),f+=z,m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ke(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class pr extends Rt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,m=t,f=2*h+m,g=i*2+s,M=r+1,v=new B,d=new B;for(let p=0;p<=g;p++){let x=0,y=0,w=0,E=0;if(p<=i){const P=p/i,T=P*Math.PI/2;y=-u-e*Math.cos(T),w=e*Math.sin(T),E=-e*Math.cos(T),x=P*h}else if(p<=i+s){const P=(p-i)/s;y=-u+P*t,w=e,E=0,x=h+P*m}else{const P=(p-i-s)/i,T=P*Math.PI/2;y=u+e*Math.sin(T),w=e*Math.cos(T),E=e*Math.sin(T),x=h+m+P*h}const _=Math.max(0,Math.min(1,x/f));let S=0;p===0?S=.5/r:p===g&&(S=-.5/r);for(let P=0;P<=r;P++){const T=P/r,N=T*Math.PI*2,L=Math.sin(N),H=Math.cos(N);d.x=-w*H,d.y=y,d.z=w*L,o.push(d.x,d.y,d.z),v.set(-w*H,E,w*L),v.normalize(),l.push(v.x,v.y,v.z),c.push(T+S,_)}if(p>0){const P=(p-1)*M;for(let T=0;T<r;T++){const N=P+T,L=P+T+1,H=p*M+T,b=p*M+T+1;a.push(N,L,H),a.push(L,b,H)}}}this.setIndex(a),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(l,3)),this.setAttribute("uv",new Je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class hl extends Rt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new B,u=new Re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){const f=i+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[m]/e+1)/2,u.y=(a[m+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hl(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ve extends Rt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],m=[],f=[];let g=0;const M=[],v=i/2;let d=0;p(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(m,3)),this.setAttribute("uv",new Je(f,2));function p(){const y=new B,w=new B;let E=0;const _=(t-e)/i;for(let S=0;S<=s;S++){const P=[],T=S/s,N=T*(t-e)+e;for(let L=0;L<=r;L++){const H=L/r,b=H*l+o,F=Math.sin(b),k=Math.cos(b);w.x=N*F,w.y=-T*i+v,w.z=N*k,h.push(w.x,w.y,w.z),y.set(F,_,k).normalize(),m.push(y.x,y.y,y.z),f.push(H,1-T),P.push(g++)}M.push(P)}for(let S=0;S<r;S++)for(let P=0;P<s;P++){const T=M[P][S],N=M[P+1][S],L=M[P+1][S+1],H=M[P][S+1];(e>0||P!==0)&&(u.push(T,N,H),E+=3),(t>0||P!==s-1)&&(u.push(N,L,H),E+=3)}c.addGroup(d,E,0),d+=E}function x(y){const w=g,E=new Re,_=new B;let S=0;const P=y===!0?e:t,T=y===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,v*T,0),m.push(0,T,0),f.push(.5,.5),g++;const N=g;for(let L=0;L<=r;L++){const b=L/r*l+o,F=Math.cos(b),k=Math.sin(b);_.x=P*k,_.y=v*T,_.z=P*F,h.push(_.x,_.y,_.z),m.push(0,T,0),E.x=F*.5+.5,E.y=k*.5*T+.5,f.push(E.x,E.y),g++}for(let L=0;L<r;L++){const H=w+L,b=N+L;y===!0?u.push(b,b+1,H):u.push(b+1,b,H),S+=3}c.addGroup(d,S,y===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ve(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hi extends Ve{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Hi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class R0 extends Rt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new Je(s,3)),this.setAttribute("normal",new Je(s.slice(),3)),this.setAttribute("uv",new Je(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(p){const x=new B,y=new B,w=new B;for(let E=0;E<t.length;E+=3)f(t[E+0],x),f(t[E+1],y),f(t[E+2],w),l(x,y,w,p)}function l(p,x,y,w){const E=w+1,_=[];for(let S=0;S<=E;S++){_[S]=[];const P=p.clone().lerp(y,S/E),T=x.clone().lerp(y,S/E),N=E-S;for(let L=0;L<=N;L++)L===0&&S===E?_[S][L]=P:_[S][L]=P.clone().lerp(T,L/N)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){const T=Math.floor(P/2);P%2===0?(m(_[S][T+1]),m(_[S+1][T]),m(_[S][T])):(m(_[S][T+1]),m(_[S+1][T+1]),m(_[S+1][T]))}}function c(p){const x=new B;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(p),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function u(){const p=new B;for(let x=0;x<s.length;x+=3){p.x=s[x+0],p.y=s[x+1],p.z=s[x+2];const y=v(p)/2/Math.PI+.5,w=d(p)/Math.PI+.5;a.push(y,1-w)}g(),h()}function h(){for(let p=0;p<a.length;p+=6){const x=a[p+0],y=a[p+2],w=a[p+4],E=Math.max(x,y,w),_=Math.min(x,y,w);E>.9&&_<.1&&(x<.2&&(a[p+0]+=1),y<.2&&(a[p+2]+=1),w<.2&&(a[p+4]+=1))}}function m(p){s.push(p.x,p.y,p.z)}function f(p,x){const y=p*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){const p=new B,x=new B,y=new B,w=new B,E=new Re,_=new Re,S=new Re;for(let P=0,T=0;P<s.length;P+=9,T+=6){p.set(s[P+0],s[P+1],s[P+2]),x.set(s[P+3],s[P+4],s[P+5]),y.set(s[P+6],s[P+7],s[P+8]),E.set(a[T+0],a[T+1]),_.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),w.copy(p).add(x).add(y).divideScalar(3);const N=v(w);M(E,T+0,p,N),M(_,T+2,x,N),M(S,T+4,y,N)}}function M(p,x,y,w){w<0&&p.x===1&&(a[x]=p.x-1),y.x===0&&y.z===0&&(a[x]=w/2/Math.PI+.5)}function v(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new R0(e.vertices,e.indices,e.radius,e.detail)}}class yr{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],m=i[r+1]-u,f=(a-u)/m;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Re:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new B,r=[],s=[],a=[],o=new B,l=new bt;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new B)}s[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),m=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),m<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(dt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(dt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class R_ extends yr{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,f=c-this.aY;l=m*u-f*h+this.aX,c=m*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Uw extends R_{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function C0(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let m=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;m*=u,f*=u,r(a,o,m,f)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const Ng=new B,Dg=new B,nf=new C0,rf=new C0,sf=new C0;class zw extends yr{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new B){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Dg.subVectors(r[0],r[1]).add(r[0]),c=Dg);const h=r[o%s],m=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Ng.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ng),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),M=Math.pow(h.distanceToSquared(m),f),v=Math.pow(m.distanceToSquared(u),f);M<1e-4&&(M=1),g<1e-4&&(g=M),v<1e-4&&(v=M),nf.initNonuniformCatmullRom(c.x,h.x,m.x,u.x,g,M,v),rf.initNonuniformCatmullRom(c.y,h.y,m.y,u.y,g,M,v),sf.initNonuniformCatmullRom(c.z,h.z,m.z,u.z,g,M,v)}else this.curveType==="catmullrom"&&(nf.initCatmullRom(c.x,h.x,m.x,u.x,this.tension),rf.initCatmullRom(c.y,h.y,m.y,u.y,this.tension),sf.initCatmullRom(c.z,h.z,m.z,u.z,this.tension));return i.set(nf.calc(l),rf.calc(l),sf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ug(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function Fw(n,e){const t=1-n;return t*t*e}function Ow(n,e){return 2*(1-n)*n*e}function kw(n,e){return n*n*e}function Lo(n,e,t,i){return Fw(n,e)+Ow(n,t)+kw(n,i)}function Bw(n,e){const t=1-n;return t*t*t*e}function Hw(n,e){const t=1-n;return 3*t*t*n*e}function Gw(n,e){return 3*(1-n)*n*n*e}function Vw(n,e){return n*n*n*e}function Io(n,e,t,i,r){return Bw(n,e)+Hw(n,t)+Gw(n,i)+Vw(n,r)}class Ww extends yr{constructor(e=new Re,t=new Re,i=new Re,r=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Re){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Io(e,r.x,s.x,a.x,o.x),Io(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xw extends yr{constructor(e=new B,t=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new B){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Io(e,r.x,s.x,a.x,o.x),Io(e,r.y,s.y,a.y,o.y),Io(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qw extends yr{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yw extends yr{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $w extends yr{constructor(e=new Re,t=new Re,i=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Re){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Lo(e,r.x,s.x,a.x),Lo(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class P0 extends yr{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Lo(e,r.x,s.x,a.x),Lo(e,r.y,s.y,a.y),Lo(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class L0 extends yr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(Ug(o,l.x,c.x,u.x,h.x),Ug(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Re().fromArray(r))}return this}}var Kw=Object.freeze({__proto__:null,ArcCurve:Uw,CatmullRomCurve3:zw,CubicBezierCurve:Ww,CubicBezierCurve3:Xw,EllipseCurve:R_,LineCurve:qw,LineCurve3:Yw,QuadraticBezierCurve:$w,QuadraticBezierCurve3:P0,SplineCurve:L0});class I0 extends R0{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new I0(e.radius,e.detail)}}class Oa extends Rt{constructor(e=[new Re(0,-.5),new Re(.5,0),new Re(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=dt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,h=new B,m=new Re,f=new B,g=new B,M=new B;let v=0,d=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:v=e[p+1].x-e[p].x,d=e[p+1].y-e[p].y,f.x=d*1,f.y=-v,f.z=d*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:v=e[p+1].x-e[p].x,d=e[p+1].y-e[p].y,f.x=d*1,f.y=-v,f.z=d*0,g.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(g)}for(let p=0;p<=t;p++){const x=i+p*u*r,y=Math.sin(x),w=Math.cos(x);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*y,h.y=e[E].y,h.z=e[E].x*w,a.push(h.x,h.y,h.z),m.x=p/t,m.y=E/(e.length-1),o.push(m.x,m.y);const _=l[3*E+0]*y,S=l[3*E+1],P=l[3*E+0]*w;c.push(_,S,P)}}for(let p=0;p<t;p++)for(let x=0;x<e.length-1;x++){const y=x+p*e.length,w=y,E=y+e.length,_=y+e.length+1,S=y+1;s.push(w,E,S),s.push(_,S,E)}this.setIndex(s),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oa(e.points,e.segments,e.phiStart,e.phiLength)}}class xi extends Rt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,m=t/l,f=[],g=[],M=[],v=[];for(let d=0;d<u;d++){const p=d*m-a;for(let x=0;x<c;x++){const y=x*h-s;g.push(y,-p,0),M.push(0,0,1),v.push(x/o),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let p=0;p<o;p++){const x=p+c*d,y=p+c*(d+1),w=p+1+c*(d+1),E=p+1+c*d;f.push(x,y,E),f.push(y,w,E)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(M,3)),this.setAttribute("uv",new Je(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.width,e.height,e.widthSegments,e.heightSegments)}}class N0 extends Rt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let h=e;const m=(t-e)/r,f=new B,g=new Re;for(let M=0;M<=r;M++){for(let v=0;v<=i;v++){const d=s+v/i*a;f.x=h*Math.cos(d),f.y=h*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=m}for(let M=0;M<r;M++){const v=M*(i+1);for(let d=0;d<i;d++){const p=d+v,x=p,y=p+i+1,w=p+i+2,E=p+1;o.push(x,y,E),o.push(y,w,E)}}this.setIndex(o),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new N0(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class St extends Rt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new B,m=new B,f=[],g=[],M=[],v=[];for(let d=0;d<=i;d++){const p=[],x=d/i,y=a+x*o,w=e*Math.cos(y),E=Math.sqrt(e*e-w*w);let _=0;d===0&&a===0?_=.5/t:d===i&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){const P=S/t,T=r+P*s;h.x=-E*Math.cos(T),h.y=w,h.z=E*Math.sin(T),g.push(h.x,h.y,h.z),m.copy(h).normalize(),M.push(m.x,m.y,m.z),v.push(P+_,1-x),p.push(c++)}u.push(p)}for(let d=0;d<i;d++)for(let p=0;p<t;p++){const x=u[d][p+1],y=u[d][p],w=u[d+1][p],E=u[d+1][p+1];(d!==0||a>0)&&f.push(x,y,E),(d!==i-1||l<Math.PI)&&f.push(y,w,E)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(M,3)),this.setAttribute("uv",new Je(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class un extends Rt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],m=new B,f=new B,g=new B;for(let M=0;M<=i;M++){const v=a+M/i*o;for(let d=0;d<=r;d++){const p=d/r*s;f.x=(e+t*Math.cos(v))*Math.cos(p),f.y=(e+t*Math.cos(v))*Math.sin(p),f.z=t*Math.sin(v),c.push(f.x,f.y,f.z),m.x=e*Math.cos(p),m.y=e*Math.sin(p),g.subVectors(f,m).normalize(),u.push(g.x,g.y,g.z),h.push(d/r),h.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const d=(r+1)*M+v-1,p=(r+1)*(M-1)+v-1,x=(r+1)*(M-1)+v,y=(r+1)*M+v;l.push(d,p,y),l.push(p,x,y)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new un(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class D0 extends Rt{constructor(e=new P0(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new B,l=new B,c=new Re;let u=new B;const h=[],m=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new Je(h,3)),this.setAttribute("normal",new Je(m,3)),this.setAttribute("uv",new Je(f,2));function M(){for(let x=0;x<t;x++)v(x);v(s===!1?t:0),p(),d()}function v(x){u=e.getPointAt(x/t,u);const y=a.normals[x],w=a.binormals[x];for(let E=0;E<=r;E++){const _=E/r*Math.PI*2,S=Math.sin(_),P=-Math.cos(_);l.x=P*y.x+S*w.x,l.y=P*y.y+S*w.y,l.z=P*y.z+S*w.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function d(){for(let x=1;x<=t;x++)for(let y=1;y<=r;y++){const w=(r+1)*(x-1)+(y-1),E=(r+1)*x+(y-1),_=(r+1)*x+y,S=(r+1)*(x-1)+y;g.push(w,E,S),g.push(E,_,S)}}function p(){for(let x=0;x<=t;x++)for(let y=0;y<=r;y++)c.x=x/t,c.y=y/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new D0(new Kw[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function Na(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(zg(r))r.isRenderTargetTexture?(Qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(zg(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function kn(n){const e={};for(let t=0;t<n.length;t++){const i=Na(n[t]);for(const r in i)e[r]=i[r]}return e}function zg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function C_(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}const il={clone:Na,merge:kn};var Jw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vn extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jw,this.fragmentShader=Qw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Na(e.uniforms),this.uniformsGroups=Zw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(r.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(r.value);break;case"v3":this.uniforms[i].value=new B().fromArray(r.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new bt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class P_ extends vn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ft extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jw extends Gi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new We(16777215),this.specular=new We(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=$u,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fg extends Gi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new We(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class e2 extends Gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=$u,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class t2 extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$S,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class n2 extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class fl extends At{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class L_ extends fl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const af=new bt,Og=new B,kg=new B;class U0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Og.setFromMatrixPosition(e.matrixWorld),t.position.copy(Og),kg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){af.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(af,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===tl||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(af)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const sc=new B,ac=new Ps,Wi=new B;class I_ extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sc,ac,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,ac,Wi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(sc,ac,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sc,ac,Wi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const br=new B,Bg=new Re,Hg=new Re;class Yn extends I_{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=wu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ih*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wu*2*Math.atan(Math.tan(Ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Bg,Hg),t.subVectors(Hg,Bg)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ih*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class i2 extends U0{constructor(){super(new Yn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=wu*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class N_ extends fl{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new i2}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class r2 extends U0{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}}class lp extends fl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new r2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class z0 extends I_{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class s2 extends U0{constructor(){super(new z0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cp extends fl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new s2}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Qs=-90,js=1;class up extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Yn(Qs,js,e,t);r.layers=this.layers,this.add(r);const s=new Yn(Qs,js,e,t);s.layers=this.layers,this.add(s);const a=new Yn(Qs,js,e,t);a.layers=this.layers,this.add(a);const o=new Yn(Qs,js,e,t);o.layers=this.layers,this.add(o);const l=new Yn(Qs,js,e,t);l.layers=this.layers,this.add(l);const c=new Yn(Qs,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===tl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,m,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class a2 extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class o2{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=l2.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function l2(){this._document.hidden===!1&&this.reset()}function Gg(n,e,t,i){const r=c2(i);switch(t){case s_:return n*e;case _0:return n*e/r.components*r.byteLength;case y0:return n*e/r.components*r.byteLength;case Ts:return n*e*2/r.components*r.byteLength;case M0:return n*e*2/r.components*r.byteLength;case a_:return n*e*3/r.components*r.byteLength;case Ki:return n*e*4/r.components*r.byteLength;case S0:return n*e*4/r.components*r.byteLength;case kc:case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hc:case Gc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Id:case Dd:return Math.max(n,16)*Math.max(e,8)/4;case Ld:case Nd:return Math.max(n,8)*Math.max(e,8)/2;case Ud:case zd:case Od:case kd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fd:case vu:case Bd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $d:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Qd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ep:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case tp:case np:case ip:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rp:case sp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case xu:case ap:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c2(n){switch(n){case si:case t_:return{byteLength:1,components:1};case el:case n_:case Gn:return{byteLength:2,components:1};case v0:case x0:return{byteLength:2,components:4};case Qi:case g0:case Ui:return{byteLength:4,components:1};case i_:case r_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:c0}}));typeof window<"u"&&(window.__THREE__?Qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=c0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function D_(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function u2(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let m=0;for(let f=1;f<h.length;f++){const g=h[m],M=h[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++m,h[m]=M)}h.length=m+1;for(let f=0,g=h.length;f<g;f++){const M=h[f];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var h2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f2=`#ifdef USE_ALPHAHASH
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
#endif`,d2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v2=`#ifdef USE_AOMAP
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
#endif`,x2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_2=`#ifdef USE_BATCHING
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
#endif`,y2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E2=`#ifdef USE_IRIDESCENCE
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
#endif`,T2=`#ifdef USE_BUMPMAP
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
#endif`,b2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D2=`#define PI 3.141592653589793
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
} // validated`,U2=`vec3 transformedNormal = objectNormal;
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
#endif`,z2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B2="gl_FragColor = linearToOutputTexel( gl_FragColor );",H2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G2=`#ifdef USE_ENVMAP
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
#endif`,V2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W2=`#ifdef USE_ENVMAP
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
#endif`,X2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q2=`#ifdef USE_ENVMAP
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
#endif`,Y2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J2=`#ifdef USE_GRADIENTMAP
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
}`,Q2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,j2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nE=`#ifdef USE_ENVMAP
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
#endif`,iE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,aE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oE=`PhysicalMaterial material;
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
#endif`,lE=`uniform sampler2D dfgLUT;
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
}`,cE=`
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
#endif`,uE=`#if defined( RE_IndirectDiffuse )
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
#endif`,hE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_E=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yE=`#if defined( USE_POINTS_UV )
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
#endif`,ME=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,SE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,EE=`#if defined( USE_MORPHCOLORS )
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
#endif`,TE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bE=`#ifdef USE_MORPHTARGETS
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
#endif`,AE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,CE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,PE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,NE=`#ifdef USE_NORMALMAP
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
#endif`,DE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,UE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,BE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,XE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,YE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$E=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,KE=`float getShadowMask() {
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
}`,ZE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,JE=`#ifdef USE_SKINNING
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
#endif`,QE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,jE=`#ifdef USE_SKINNING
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
#endif`,eT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rT=`#ifdef USE_TRANSMISSION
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
#endif`,sT=`#ifdef USE_TRANSMISSION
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
#endif`,aT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hT=`uniform sampler2D t2D;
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
}`,fT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dT=`uniform float backgroundBlurriness;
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
}`,pT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gT=`#include <common>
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
}`,vT=`#if DEPTH_PACKING == 3200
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
}`,xT=`#define DISTANCE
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
}`,_T=`#define DISTANCE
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
}`,yT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,MT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ST=`uniform float scale;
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
}`,wT=`uniform vec3 diffuse;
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
}`,ET=`#include <common>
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
}`,TT=`uniform vec3 diffuse;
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
}`,bT=`#define LAMBERT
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
}`,AT=`#define LAMBERT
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
}`,RT=`#define MATCAP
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
}`,CT=`#define MATCAP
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
}`,PT=`#define NORMAL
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
}`,LT=`#define NORMAL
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
}`,IT=`#define PHONG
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
}`,NT=`#define PHONG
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
}`,DT=`#define STANDARD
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
}`,UT=`#define STANDARD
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
}`,zT=`#define TOON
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
}`,FT=`#define TOON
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
}`,OT=`uniform float size;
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
}`,kT=`uniform vec3 diffuse;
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
}`,BT=`#include <common>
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
}`,HT=`uniform vec3 color;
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
}`,GT=`uniform float rotation;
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
}`,VT=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:h2,alphahash_pars_fragment:f2,alphamap_fragment:d2,alphamap_pars_fragment:p2,alphatest_fragment:m2,alphatest_pars_fragment:g2,aomap_fragment:v2,aomap_pars_fragment:x2,batching_pars_vertex:_2,batching_vertex:y2,begin_vertex:M2,beginnormal_vertex:S2,bsdfs:w2,iridescence_fragment:E2,bumpmap_pars_fragment:T2,clipping_planes_fragment:b2,clipping_planes_pars_fragment:A2,clipping_planes_pars_vertex:R2,clipping_planes_vertex:C2,color_fragment:P2,color_pars_fragment:L2,color_pars_vertex:I2,color_vertex:N2,common:D2,defaultnormal_vertex:U2,displacementmap_pars_vertex:z2,displacementmap_vertex:F2,emissivemap_fragment:O2,emissivemap_pars_fragment:k2,colorspace_fragment:B2,colorspace_pars_fragment:H2,envmap_fragment:G2,envmap_common_pars_fragment:V2,envmap_pars_fragment:W2,envmap_pars_vertex:X2,envmap_physical_pars_fragment:nE,envmap_vertex:q2,fog_vertex:Y2,fog_pars_vertex:$2,fog_fragment:K2,fog_pars_fragment:Z2,gradientmap_pars_fragment:J2,lightmap_pars_fragment:Q2,lights_lambert_fragment:j2,lights_lambert_pars_fragment:eE,lights_pars_begin:tE,lights_toon_fragment:iE,lights_toon_pars_fragment:rE,lights_phong_fragment:sE,lights_phong_pars_fragment:aE,lights_physical_fragment:oE,lights_physical_pars_fragment:lE,lights_fragment_begin:cE,lights_fragment_maps:uE,lights_fragment_end:hE,lightprobes_pars_fragment:fE,logdepthbuf_fragment:dE,logdepthbuf_pars_fragment:pE,logdepthbuf_pars_vertex:mE,logdepthbuf_vertex:gE,map_fragment:vE,map_pars_fragment:xE,map_particle_fragment:_E,map_particle_pars_fragment:yE,metalnessmap_fragment:ME,metalnessmap_pars_fragment:SE,morphinstance_vertex:wE,morphcolor_vertex:EE,morphnormal_vertex:TE,morphtarget_pars_vertex:bE,morphtarget_vertex:AE,normal_fragment_begin:RE,normal_fragment_maps:CE,normal_pars_fragment:PE,normal_pars_vertex:LE,normal_vertex:IE,normalmap_pars_fragment:NE,clearcoat_normal_fragment_begin:DE,clearcoat_normal_fragment_maps:UE,clearcoat_pars_fragment:zE,iridescence_pars_fragment:FE,opaque_fragment:OE,packing:kE,premultiplied_alpha_fragment:BE,project_vertex:HE,dithering_fragment:GE,dithering_pars_fragment:VE,roughnessmap_fragment:WE,roughnessmap_pars_fragment:XE,shadowmap_pars_fragment:qE,shadowmap_pars_vertex:YE,shadowmap_vertex:$E,shadowmask_pars_fragment:KE,skinbase_vertex:ZE,skinning_pars_vertex:JE,skinning_vertex:QE,skinnormal_vertex:jE,specularmap_fragment:eT,specularmap_pars_fragment:tT,tonemapping_fragment:nT,tonemapping_pars_fragment:iT,transmission_fragment:rT,transmission_pars_fragment:sT,uv_pars_fragment:aT,uv_pars_vertex:oT,uv_vertex:lT,worldpos_vertex:cT,background_vert:uT,background_frag:hT,backgroundCube_vert:fT,backgroundCube_frag:dT,cube_vert:pT,cube_frag:mT,depth_vert:gT,depth_frag:vT,distance_vert:xT,distance_frag:_T,equirect_vert:yT,equirect_frag:MT,linedashed_vert:ST,linedashed_frag:wT,meshbasic_vert:ET,meshbasic_frag:TT,meshlambert_vert:bT,meshlambert_frag:AT,meshmatcap_vert:RT,meshmatcap_frag:CT,meshnormal_vert:PT,meshnormal_frag:LT,meshphong_vert:IT,meshphong_frag:NT,meshphysical_vert:DT,meshphysical_frag:UT,meshtoon_vert:zT,meshtoon_frag:FT,points_vert:OT,points_frag:kT,shadow_vert:BT,shadow_frag:HT,sprite_vert:GT,sprite_frag:VT},Oe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Yi={basic:{uniforms:kn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:kn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:kn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:kn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:kn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new We(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:kn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:kn([Oe.points,Oe.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:kn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:kn([Oe.common,Oe.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:kn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:kn([Oe.sprite,Oe.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:kn([Oe.common,Oe.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:kn([Oe.lights,Oe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Yi.physical={uniforms:kn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const oc={r:0,b:0,g:0},WT=new bt,U_=new nt;U_.set(-1,0,0,0,1,0,0,0,1);function XT(n,e,t,i,r,s){const a=new We(0);let o=r===!0?0:1,l,c,u=null,h=0,m=null;function f(p){let x=p.isScene===!0?p.background:null;if(x&&x.isTexture){const y=p.backgroundBlurriness>0;x=e.get(x,y)}return x}function g(p){let x=!1;const y=f(p);y===null?v(a,o):y&&y.isColor&&(v(y,1),x=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(p,x){const y=f(x);y&&y.isCubeTexture?(c===void 0&&(c=new ht(new ke(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:Na(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(WT.makeRotationFromEuler(x.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(U_),c.material.toneMapped=vt.getTransfer(y.colorSpace)!==Pt,(u!==y||h!==y.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,m=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new ht(new xi(2,2),new vn({name:"BackgroundMaterial",uniforms:Na(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=vt.getTransfer(y.colorSpace)!==Pt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,m=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function v(p,x){p.getRGB(oc,C_(n)),t.buffers.color.setClear(oc.r,oc.g,oc.b,x,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(p,x=1){a.set(p),o=x,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(p){o=p,v(a,o)},render:g,addToRenderList:M,dispose:d}}function qT(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=m(null);let s=r,a=!1;function o(N,L,H,b,F){let k=!1;const I=h(N,b,H,L);s!==I&&(s=I,c(s.object)),k=f(N,b,H,F),k&&g(N,b,H,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(N,L,H,b),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,L,H,b){const F=b.wireframe===!0;let k=i[L.id];k===void 0&&(k={},i[L.id]=k);const I=N.isInstancedMesh===!0?N.id:0;let z=k[I];z===void 0&&(z={},k[I]=z);let U=z[H.id];U===void 0&&(U={},z[H.id]=U);let X=U[F];return X===void 0&&(X=m(l()),U[F]=X),X}function m(N){const L=[],H=[],b=[];for(let F=0;F<t;F++)L[F]=0,H[F]=0,b[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:b,object:N,attributes:{},index:null}}function f(N,L,H,b){const F=s.attributes,k=L.attributes;let I=0;const z=H.getAttributes();for(const U in z)if(z[U].location>=0){const R=F[U];let V=k[U];if(V===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(V=N.instanceColor)),R===void 0||R.attribute!==V||V&&R.data!==V.data)return!0;I++}return s.attributesNum!==I||s.index!==b}function g(N,L,H,b){const F={},k=L.attributes;let I=0;const z=H.getAttributes();for(const U in z)if(z[U].location>=0){let R=k[U];R===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(R=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(R=N.instanceColor));const V={};V.attribute=R,R&&R.data&&(V.data=R.data),F[U]=V,I++}s.attributes=F,s.attributesNum=I,s.index=b}function M(){const N=s.newAttributes;for(let L=0,H=N.length;L<H;L++)N[L]=0}function v(N){d(N,0)}function d(N,L){const H=s.newAttributes,b=s.enabledAttributes,F=s.attributeDivisors;H[N]=1,b[N]===0&&(n.enableVertexAttribArray(N),b[N]=1),F[N]!==L&&(n.vertexAttribDivisor(N,L),F[N]=L)}function p(){const N=s.newAttributes,L=s.enabledAttributes;for(let H=0,b=L.length;H<b;H++)L[H]!==N[H]&&(n.disableVertexAttribArray(H),L[H]=0)}function x(N,L,H,b,F,k,I){I===!0?n.vertexAttribIPointer(N,L,H,F,k):n.vertexAttribPointer(N,L,H,b,F,k)}function y(N,L,H,b){M();const F=b.attributes,k=H.getAttributes(),I=L.defaultAttributeValues;for(const z in k){const U=k[z];if(U.location>=0){let X=F[z];if(X===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),X!==void 0){const R=X.normalized,V=X.itemSize,te=e.get(X);if(te===void 0)continue;const Z=te.buffer,ee=te.type,ue=te.bytesPerElement,se=ee===n.INT||ee===n.UNSIGNED_INT||X.gpuType===g0;if(X.isInterleavedBufferAttribute){const fe=X.data,ye=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,$e=X.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Ue=0;Ue<U.locationSize;Ue++)d(U.location+Ue,fe.meshPerAttribute);N.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Ue=0;Ue<U.locationSize;Ue++)v(U.location+Ue);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Ue=0;Ue<U.locationSize;Ue++)x(U.location+Ue,V/U.locationSize,ee,R,ye*ue,($e+V/U.locationSize*Ue)*ue,se)}else{if(X.isInstancedBufferAttribute){for(let fe=0;fe<U.locationSize;fe++)d(U.location+fe,X.meshPerAttribute);N.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let fe=0;fe<U.locationSize;fe++)v(U.location+fe);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let fe=0;fe<U.locationSize;fe++)x(U.location+fe,V/U.locationSize,ee,R,V*ue,V/U.locationSize*fe*ue,se)}}else if(I!==void 0){const R=I[z];if(R!==void 0)switch(R.length){case 2:n.vertexAttrib2fv(U.location,R);break;case 3:n.vertexAttrib3fv(U.location,R);break;case 4:n.vertexAttrib4fv(U.location,R);break;default:n.vertexAttrib1fv(U.location,R)}}}}p()}function w(){P();for(const N in i){const L=i[N];for(const H in L){const b=L[H];for(const F in b){const k=b[F];for(const I in k)u(k[I].object),delete k[I];delete b[F]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;const L=i[N.id];for(const H in L){const b=L[H];for(const F in b){const k=b[F];for(const I in k)u(k[I].object),delete k[I];delete b[F]}}delete i[N.id]}function _(N){for(const L in i){const H=i[L];for(const b in H){const F=H[b];if(F[N.id]===void 0)continue;const k=F[N.id];for(const I in k)u(k[I].object),delete k[I];delete F[N.id]}}}function S(N){for(const L in i){const H=i[L],b=N.isInstancedMesh===!0?N.id:0,F=H[b];if(F!==void 0){for(const k in F){const I=F[k];for(const z in I)u(I[z].object),delete I[z];delete F[k]}delete H[b],Object.keys(H).length===0&&delete i[L]}}}function P(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:v,disableUnusedAttributes:p}}function YT(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let m=0;for(let f=0;f<u;f++)m+=c[f];t.update(m,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function $T(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Ki&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const S=_===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==si&&_!==Ui&&!S&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(Qe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:p,maxVaryings:x,maxFragmentUniforms:y,maxSamples:w,samples:E}}function KT(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Pr,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){const f=h.length!==0||m||i!==0||r;return r=m,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,m){t=u(h,m,0)},this.setState=function(h,m,f){const g=h.clippingPlanes,M=h.clipIntersection,v=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!v)s?u(null):c();else{const p=s?0:i,x=p*4;let y=d.clippingState||null;l.value=y,y=u(g,m,x,f);for(let w=0;w!==x;++w)y[w]=t[w];d.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,m,f,g){const M=h!==null?h.length:0;let v=null;if(M!==0){if(v=l.value,g!==!0||v===null){const d=f+M*4,p=m.matrixWorldInverse;o.getNormalMatrix(p),(v===null||v.length<d)&&(v=new Float32Array(d));for(let x=0,y=f;x!==M;++x,y+=4)a.copy(h[x]).applyMatrix4(p,o),a.normal.toArray(v,y),v[y+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class F0 extends Vn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new E_(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ke(5,5,5),s=new vn({name:"CubemapFromEquirect",uniforms:Na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:xs});s.uniforms.tEquirect.value=t;const a=new ht(r,s),o=t.minFilter;return t.minFilter===zr&&(t.minFilter=Kn),new up(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Vg=256,ZT=3,JT=20,z_=256,F_=16,QT=3,jT=new B,e3=new We;class rl{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new up(1,10,null),this._boxMesh=new ht(new ke(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=jT}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,m=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(e3));const v=new up(i,r,u);return v.position.copy(o),v.update(l,e),l.autoClear=h,l.autoClearColor=m,l.autoClearDepth=f,l.autoClearStencil=g,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vg,ow(e))}_fromTexture(e,t){e.mapping===Ca||e.mapping===Qo?this._setSize(e.image.length===0?Vg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Wg(e,!1,!1),i=Math.log2(e)-ZT;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ca||e.mapping===Qo?(this._cubemapMaterial===null&&(this._cubemapMaterial=qg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=t3(),this._integrationMaterial=n3());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/F_);for(let a=0;a<=i;a++){const o=rl.lodToRoughness(a,i);if(a>i-QT)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(z_*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i3());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Wg(n,e,t){return new F0(n,{minFilter:zr,generateMipmaps:e,type:Gn,colorSpace:_u,depthBuffer:t})}function dl(n,e,t){return new vn({name:n,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Rn,blending:xs,depthTest:!1,depthWrite:!1})}function t3(){return dl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${z_}u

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
	`)}function n3(){return dl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:F_}},`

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
	`)}function i3(){return dl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${JT}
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
	`)}function Xg(){return dl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qg(){return dl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function r3(n){let e=new WeakMap,t=new WeakMap,i=null;function r(m,f=!1){return m==null?null:f?a(m):s(m)}function s(m){if(m&&m.isTexture){const f=m.mapping;if(f===Rh||f===Ch)if(e.has(m)){const g=e.get(m).texture;return o(g,m.mapping)}else{const g=m.image;if(g&&g.height>0){const M=new F0(g.height);return M.fromEquirectangularTexture(n,m),e.set(m,M),m.addEventListener("dispose",c),o(M.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const f=m.mapping,g=f===Rh||f===Ch,M=f===Ca||f===Qo;if(g||M){let v=t.get(m);const d=v!==void 0?v.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==d)return i===null&&(i=new rl(n)),v=g?i.fromEquirectangular(m,v):i.fromCubemap(m,v),v.texture.pmremVersion=m.pmremVersion,t.set(m,v),v.texture;if(v!==void 0)return v.texture;{const p=m.image;return g&&p&&p.height>0||M&&p&&l(p)?(i===null&&(i=new rl(n)),v=g?i.fromEquirectangular(m):i.fromCubemap(m),v.texture.pmremVersion=m.pmremVersion,t.set(m,v),m.addEventListener("dispose",u),v.texture):null}}}return m}function o(m,f){return f===Rh?m.mapping=Ca:f===Ch&&(m.mapping=Qo),m}function l(m){let f=0;const g=6;for(let M=0;M<g;M++)m[M]!==void 0&&f++;return f===g}function c(m){const f=m.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(m){const f=m.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function s3(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Vc("WebGLRenderer: "+i+" extension not supported."),r}}}function a3(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const M=s.get(g);M&&(e.remove(M),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(g){const M=g.attributes;for(const v in M)e.update(M[v],n.ARRAY_BUFFER)}function h(g){const M=g.index,v=g.attributes.position;let d=0;if(v===void 0)return;const p=M!==null?M.array.length:v.array.length/3-1,x=v.count>=65535?x_:v_,y=new x(Math.ceil(p/3)*6,1),w=y.array;if(M!==null){const _=M.array;d=M.version;for(let S=0,P=0;S<p;S+=3){const T=_[S+0],N=_[S+1],L=_[S+2];w[P++]=T,w[P++]=N,w[P++]=N,w[P++]=L,w[P++]=L,w[P++]=T}}else{d=v.version;for(let _=0,S=0;_<p;_+=3){const P=_+0,T=_+1,N=_+2;w[S++]=P,w[S++]=T,w[S++]=T,w[S++]=N,w[S++]=N,w[S++]=P}}y.version=d;const E=s.get(g);E&&e.remove(E),s.set(g,y)}function m(g){const M=s.get(g);if(M){const v=g.index;v!==null&&M.version<v.version&&h(g)}else h(g);return s.get(g)}function f(){for(const g in r){const M=r[g].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:m,dispose:f}}function o3(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,m){n.drawElements(i,m,s,h*a),t.update(m,i,1)}function c(h,m,f){f!==0&&(n.drawElementsInstanced(i,m,s,h*a,f),t.update(m,i,f))}function u(h,m,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,h,0,f);let M=0;for(let v=0;v<f;v++)M+=m[v];t.update(M,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function l3(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:Et("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function c3(n,e,t){const i=new WeakMap,r=new kt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let m=i.get(o);if(m===void 0||m.count!==h){let T=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",T)};var f=T;m!==void 0&&m.texture.dispose();const g=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),M===!0&&(y=2),v===!0&&(y=3);let w=o.attributes.position.count*y,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const _=new Float32Array(w*E*4*h),S=new p_(_,w,E,h);S.type=Ui,S.needsUpdate=!0;const P=y*4;for(let N=0;N<h;N++){const L=d[N],H=p[N],b=x[N],F=w*E*4*N;for(let k=0;k<L.count;k++){const I=k*P;g===!0&&(r.fromBufferAttribute(L,k),_[F+I+0]=r.x,_[F+I+1]=r.y,_[F+I+2]=r.z,_[F+I+3]=0),M===!0&&(r.fromBufferAttribute(H,k),_[F+I+4]=r.x,_[F+I+5]=r.y,_[F+I+6]=r.z,_[F+I+7]=0),v===!0&&(r.fromBufferAttribute(b,k),_[F+I+8]=r.x,_[F+I+9]=r.y,_[F+I+10]=r.z,_[F+I+11]=b.itemSize===4?r.w:1)}}m={count:h,texture:S,size:new Re(w,E)},i.set(o,m),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const M=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:s}}function u3(n,e,t,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,h=c.geometry,m=e.get(c,h);if(s.get(m)!==u&&(e.update(m),s.set(m,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return m}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const h3={[u0]:"LINEAR_TONE_MAPPING",[h0]:"REINHARD_TONE_MAPPING",[f0]:"CINEON_TONE_MAPPING",[Ku]:"ACES_FILMIC_TONE_MAPPING",[p0]:"AGX_TONE_MAPPING",[m0]:"NEUTRAL_TONE_MAPPING",[d0]:"CUSTOM_TONE_MAPPING"};function f3(n,e,t,i,r,s){const a=new Vn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new Rt;u.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Je([0,2,0,0,2,0],2));const h=new P_({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ht(u,h),f=new z0(-1,1,1,-1,0,1);let g=null,M=null,v=!1,d,p=null,x=[],y=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let _=0;_<x.length;_++){const S=x[_];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){x=w,y=x.length>0&&x[0].isRenderPass===!0;const E=a.width,_=a.height;x.length>0&&o===null&&(o=new Vn(E,_,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new Vn(E,_,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Ia(E,_),s===!0&&(c.format=Fr,c.type=Pa)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<x.length;P++){const T=x[P];T.setSize&&T.setSize(E,_),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(w,E){if(v||w.toneMapping===fr&&x.length===0)return!1;if(p=E,E!==null){const _=E.width,S=E.height;(a.width!==_||a.height!==S)&&this.setSize(_,S)}return y===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=fr,!0},this.hasRenderPass=function(){return y},this.end=function(w,E){w.toneMapping=d,v=!0;let _=a,S=o;for(let P=0;P<x.length;P++){const T=x[P];T.enabled!==!1&&(T.render(w,S,_,E),T.needsSwap!==!1&&(_=S,S=S===o?l:o))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,h.defines={},vt.getTransfer(g)===Pt&&(h.defines.SRGB_TRANSFER="");const P=h3[M];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(p),w.render(m,f),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const O_=new Cn,k_=new Ia(1,1),B_=new b_(1),H_=new p_,G_=new dw,V_=new E_,Yg=[],$g=[],Kg=new Float32Array(16),Zg=new Float32Array(9),Jg=new Float32Array(4);function ka(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Yg[r];if(s===void 0&&(s=new Float32Array(r),Yg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function an(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ju(n,e){let t=$g[e];t===void 0&&(t=new Int32Array(e),$g[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function d3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function p3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),an(t,e)}}function m3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),an(t,e)}}function g3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),an(t,e)}}function v3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(sn(t,i))return;Jg.set(i),n.uniformMatrix2fv(this.addr,!1,Jg),an(t,i)}}function x3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(sn(t,i))return;Zg.set(i),n.uniformMatrix3fv(this.addr,!1,Zg),an(t,i)}}function _3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(sn(t,i))return;Kg.set(i),n.uniformMatrix4fv(this.addr,!1,Kg),an(t,i)}}function y3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function M3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),an(t,e)}}function S3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),an(t,e)}}function w3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),an(t,e)}}function E3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),an(t,e)}}function b3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),an(t,e)}}function A3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),an(t,e)}}function Qu(n){return n.version===0&&(n.compareFunction=c_,n.needsUpdate=!0),n}function R3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Qu(k_):s=O_,t.setTexture2D(e||s,r)}function C3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||G_,r)}function P3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Qu(B_):s=V_,t.setTextureCube(e||s,r)}function L3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||H_,r)}function I3(n){switch(n){case 5126:return d3;case 35664:return p3;case 35665:return m3;case 35666:return g3;case 35674:return v3;case 35675:return x3;case 35676:return _3;case 5124:case 35670:return y3;case 35667:case 35671:return M3;case 35668:case 35672:return S3;case 35669:case 35673:return w3;case 5125:return E3;case 36294:return T3;case 36295:return b3;case 36296:return A3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return P3;case 36289:case 36303:case 36311:case 36292:return L3}}function N3(n,e){n.uniform1fv(this.addr,e)}function D3(n,e){const t=ka(e,this.size,2);n.uniform2fv(this.addr,t)}function U3(n,e){const t=ka(e,this.size,3);n.uniform3fv(this.addr,t)}function z3(n,e){const t=ka(e,this.size,4);n.uniform4fv(this.addr,t)}function F3(n,e){const t=ka(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O3(n,e){const t=ka(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function k3(n,e){const t=ka(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B3(n,e){n.uniform1iv(this.addr,e)}function H3(n,e){n.uniform2iv(this.addr,e)}function G3(n,e){n.uniform3iv(this.addr,e)}function V3(n,e){n.uniform4iv(this.addr,e)}function W3(n,e){n.uniform1uiv(this.addr,e)}function X3(n,e){n.uniform2uiv(this.addr,e)}function q3(n,e){n.uniform3uiv(this.addr,e)}function Y3(n,e){n.uniform4uiv(this.addr,e)}function $3(n,e,t){const i=this.cache,r=e.length,s=Ju(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Qu(k_):a=O_;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function K3(n,e,t){const i=this.cache,r=e.length,s=Ju(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||G_,s[a])}function Z3(n,e,t){const i=this.cache,r=e.length,s=Ju(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Qu(B_):a=V_;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function J3(n,e,t){const i=this.cache,r=e.length,s=Ju(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||H_,s[a])}function Q3(n){switch(n){case 5126:return N3;case 35664:return D3;case 35665:return U3;case 35666:return z3;case 35674:return F3;case 35675:return O3;case 35676:return k3;case 5124:case 35670:return B3;case 35667:case 35671:return H3;case 35668:case 35672:return G3;case 35669:case 35673:return V3;case 5125:return W3;case 36294:return X3;case 36295:return q3;case 36296:return Y3;case 35678:case 36198:case 36298:case 36306:case 35682:return $3;case 35679:case 36299:case 36307:return K3;case 35680:case 36300:case 36308:case 36293:return Z3;case 36289:case 36303:case 36311:case 36292:return J3}}class j3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I3(t.type)}}class eb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q3(t.type)}}class tb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const of=/(\w+)(\])?(\[|\.)?/g;function Qg(n,e){n.seq.push(e),n.map[e.id]=e}function nb(n,e,t){const i=n.name,r=i.length;for(of.lastIndex=0;;){const s=of.exec(i),a=of.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Qg(t,c===void 0?new j3(o,n,e):new eb(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new tb(o),Qg(t,h)),t=h}}}class Wc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);nb(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function jg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ib=37297;let rb=0;function sb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const ev=new nt;function ab(n){vt._getMatrix(ev,vt.workingColorSpace,n);const e=`mat3( ${ev.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case yu:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return Qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+sb(n.getShaderSource(e),o)}else return s}function ob(n,e){const t=ab(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const lb={[u0]:"Linear",[h0]:"Reinhard",[f0]:"Cineon",[Ku]:"ACESFilmic",[p0]:"AgX",[m0]:"Neutral",[d0]:"Custom"};function cb(n,e){const t=lb[e];return t===void 0?(Qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const lc=new B;function ub(){vt.getLuminanceCoefficients(lc);const n=lc.x.toFixed(4),e=lc.y.toFixed(4),t=lc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xo).join(`
`)}function fb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function db(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function xo(n){return n!==""}function nv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function iv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function hp(n){return n.replace(pb,mb)}function mb(n,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hp(t)}const gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rv(n){return n.replace(gb,vb)}function vb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function sv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const xb={[Oc]:"SHADOWMAP_TYPE_PCF",[vo]:"SHADOWMAP_TYPE_VSM"};function _b(n){return xb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const yb={[Qo]:"ENVMAP_MODE_REFRACTION"};function Mb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":yb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sb={[$u]:"ENVMAP_BLENDING_MULTIPLY",[XS]:"ENVMAP_BLENDING_MIX",[qS]:"ENVMAP_BLENDING_ADD"};function wb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sb[n.combine]||"ENVMAP_BLENDING_NONE"}function Eb(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=_b(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Mb(t),h=wb(t),m=hb(t),f=fb(s),g=r.createProgram();let M,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xo).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(xo).join(`
`),v.length>0&&(v+=`
`)):(M=[sv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xo).join(`
`),v=[sv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?rt.tonemapping_pars_fragment:"",t.toneMapping!==fr?cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,ob("linearToOutputTexel",t.outputColorSpace),ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xo).join(`
`)),a=hp(a),a=nv(a,t),a=iv(a,t),o=hp(o),o=nv(o,t),o=iv(o,t),a=rv(a),o=rv(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===rg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const p=d+M+a,x=d+v+o,y=jg(r,r.VERTEX_SHADER,p),w=jg(r,r.FRAGMENT_SHADER,x);r.attachShader(g,y),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(T){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(g)||"",L=r.getShaderInfoLog(y)||"",H=r.getShaderInfoLog(w)||"",b=N.trim(),F=L.trim(),k=H.trim();let I=!0,z=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,y,w);else{const U=tv(r,y,"vertex"),X=tv(r,w,"fragment");Et("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+b+`
`+U+`
`+X)}else b!==""?Qe("WebGLProgram: Program Info Log:",b):(F===""||k==="")&&(z=!1);z&&(T.diagnostics={runnable:I,programLog:b,vertexShader:{log:F,prefix:M},fragmentShader:{log:k,prefix:v}})}r.deleteShader(y),r.deleteShader(w),_=new Wc(r,g),S=db(r,g)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(g,ib)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}let Tb=0;class bb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ab(e),t.set(e,i)),i}}class Ab{constructor(e){this.id=Tb++,this.code=e,this.usedTimes=0}}function Rb(n){return n===Ts||n===vu||n===xu}function Cb(n,e,t,i,r,s){const a=new m_,o=new bb,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,S,P,T,N,L){const H=T.fog,b=N.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?T.environment:null,k=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,I=e.get(_.envMap||F,k),z=m[_.type];let U=i.precision;_.precision!==null&&(U=i.getMaxPrecision(_.precision),U!==_.precision&&Qe("WebGLProgram.getParameters:",_.precision,"not supported, using",U,"instead."));const X=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,R=X!==void 0?X.length:0;let V=0;b.morphAttributes.position!==void 0&&(V=1),b.morphAttributes.normal!==void 0&&(V=2),b.morphAttributes.color!==void 0&&(V=3);let te,Z,ee,ue;if(z){const we=Yi[z];te=we.vertexShader,Z=we.fragmentShader}else{te=_.vertexShader,Z=_.fragmentShader;const we=o.getVertexShaderStage(_),ot=o.getFragmentShaderStage(_);o.update(_,we,ot),ee=we.id,ue=ot.id}const se=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),ye=N.isInstancedMesh===!0,$e=N.isBatchedMesh===!0,Ue=!!_.map,Se=!!_.matcap,Me=!!I,Ie=Me&&I.isPMREMTexture===!0,Xe=!!_.aoMap,Ke=!!_.lightMap,ze=!!_.bumpMap&&_.wireframe===!1,Pe=!!_.normalMap,ct=!!_.displacementMap,mt=!!_.emissiveMap,st=!!_.metalnessMap,it=!!_.roughnessMap,Nt=_.anisotropy>0,K=_.clearcoat>0,qt=_.diffuseRoughness>0,je=_.dispersion>0,xt=_.retroreflectivity>0,Ne=_.iridescence>0,_t=_.sheen>0,Be=_.transmission>0,Ze=Nt&&!!_.anisotropyMap,O=K&&!!_.clearcoatMap,A=K&&!!_.clearcoatNormalMap,j=K&&!!_.clearcoatRoughnessMap,me=qt&&!!_.diffuseRoughnessMap,de=Ne&&!!_.iridescenceMap,Te=Ne&&!!_.iridescenceThicknessMap,Ae=_t&&!!_.sheenColorMap,he=_t&&!!_.sheenRoughnessMap,oe=!!_.specularMap,ge=!!_.specularColorMap,G=!!_.specularIntensityMap,ce=Be&&!!_.transmissionMap,le=Be&&!!_.thicknessMap,Ce=!!_.gradientMap,Ee=!!_.alphaMap,q=_.alphaTest>0,Q=!!_.alphaHash,pe=!!_.extensions;let J=fr;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(J=n.toneMapping);const xe=Ie?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,W={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:te,fragmentShader:Z,defines:_.defines,customVertexShaderID:ee,customFragmentShaderID:ue,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:U,batching:$e,batchingColor:$e&&N._colorsTexture!==null,instancing:ye,instancingColor:ye&&N.instanceColor!==null,instancingMorph:ye&&N.morphTexture!==null,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:vt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ue,matcap:Se,envMap:Me,envMapMode:Me&&I.mapping,envMapPMREM:Ie,envMapMaxLod:Ie?xe.length-1:null,envMapSize:Ie?xe[0].width:null,aoMap:Xe,lightMap:Ke,bumpMap:ze,normalMap:Pe,displacementMap:ct,emissiveMap:mt,normalMapObjectSpace:Pe&&_.normalMapType===KS,normalMapTangentSpace:Pe&&_.normalMapType===La,packedNormalMap:Pe&&_.normalMapType===La&&Rb(_.normalMap.format),metalnessMap:st,roughnessMap:it,anisotropy:Nt,anisotropyMap:Ze,clearcoat:K,clearcoatMap:O,clearcoatNormalMap:A,clearcoatRoughnessMap:j,diffuseRoughness:qt,diffuseRoughnessMap:me,dispersion:je,retroreflection:xt,iridescence:Ne,iridescenceMap:de,iridescenceThicknessMap:Te,sheen:_t,sheenColorMap:Ae,sheenRoughnessMap:he,specularMap:oe,specularColorMap:ge,specularIntensityMap:G,transmission:Be,transmissionMap:ce,thicknessMap:le,gradientMap:Ce,opaque:_.transparent===!1&&_.blending===Po&&_.alphaToCoverage===!1,alphaMap:Ee,alphaTest:q,alphaHash:Q,combine:_.combine,mapUv:Ue&&f(_.map.channel),aoMapUv:Xe&&f(_.aoMap.channel),lightMapUv:Ke&&f(_.lightMap.channel),bumpMapUv:ze&&f(_.bumpMap.channel),normalMapUv:Pe&&f(_.normalMap.channel),displacementMapUv:ct&&f(_.displacementMap.channel),emissiveMapUv:mt&&f(_.emissiveMap.channel),metalnessMapUv:st&&f(_.metalnessMap.channel),roughnessMapUv:it&&f(_.roughnessMap.channel),anisotropyMapUv:Ze&&f(_.anisotropyMap.channel),clearcoatMapUv:O&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:de&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:he&&f(_.sheenRoughnessMap.channel),specularMapUv:oe&&f(_.specularMap.channel),specularColorMapUv:ge&&f(_.specularColorMap.channel),specularIntensityMapUv:G&&f(_.specularIntensityMap.channel),transmissionMapUv:ce&&f(_.transmissionMap.channel),thicknessMapUv:le&&f(_.thicknessMap.channel),alphaMapUv:Ee&&f(_.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Pe||Nt),vertexNormals:!!b.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!b.attributes.uv&&(Ue||Ee),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||b.attributes.normal===void 0&&Pe===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:V,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(we=>we.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:J,decodeVideoTexture:Ue&&_.map.isVideoTexture===!0&&vt.getTransfer(_.map.colorSpace)===Pt,decodeVideoTextureEmissive:mt&&_.emissiveMap.isVideoTexture===!0&&vt.getTransfer(_.emissiveMap.colorSpace)===Pt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===Rn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:pe&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&_.extensions.multiDraw===!0||$e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return W.vertexUv1s=l.has(1),W.vertexUv2s=l.has(2),W.vertexUv3s=l.has(3),l.clear(),W}function M(_){const S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(const P in _.defines)S.push(P),S.push(_.defines[P]);return _.isRawShaderMaterial===!1&&(v(S,_),d(S,_),S.push(n.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function v(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function d(_,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function p(_){const S=m[_.type];let P;if(S){const T=Yi[S];P=il.clone(T.uniforms)}else P=_.uniforms;return P}function x(_,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new Eb(n,S,_,r),c.push(P),u.set(S,P)),P}function y(_){if(--_.usedTimes===0){const S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:p,acquireProgram:x,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:E}}function Pb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Lb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function av(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ov(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(m){let f=0;return m.isInstancedMesh&&(f+=2),m.isSkinnedMesh&&(f+=1),f}function o(m,f,g,M,v,d){let p=n[e];return p===void 0?(p={id:m.id,object:m,geometry:f,material:g,materialVariant:a(m),groupOrder:M,renderOrder:m.renderOrder,z:v,group:d},n[e]=p):(p.id=m.id,p.object=m,p.geometry=f,p.material=g,p.materialVariant=a(m),p.groupOrder=M,p.renderOrder=m.renderOrder,p.z=v,p.group=d),e++,p}function l(m,f,g,M,v,d,p){p.reversedDepth===!0&&(v=-v);const x=o(m,f,g,M,v,d);g.transmission>0?i.push(x):g.transparent===!0?r.push(x):t.push(x)}function c(m,f,g,M,v,d){const p=o(m,f,g,M,v,d);g.transmission>0?i.unshift(p):g.transparent===!0?r.unshift(p):t.unshift(p)}function u(m,f){t.length>1&&t.sort(m||Lb),i.length>1&&i.sort(f||av),r.length>1&&r.sort(f||av)}function h(){for(let m=e,f=n.length;m<f;m++){const g=n[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function Ib(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new ov,n.set(i,[a])):r>=s.length?(a=new ov,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Nb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new We};break;case"SpotLight":t={position:new B,direction:new B,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Db(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ub=0;function zb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Fb(n){const e=new Nb,t=Db(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const r=new B,s=new bt,a=new bt;function o(c){let u=0,h=0,m=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,g=0,M=0,v=0,d=0,p=0,x=0,y=0,w=0,E=0,_=0,S=0,P=0,T=0;c.sort(zb);for(let L=0,H=c.length;L<H;L++){const b=c[L],F=b.color,k=b.intensity,I=b.distance;let z=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Ts?z=b.shadow.map.texture:z=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)u+=F.r*k,h+=F.g*k,m+=F.b*k;else if(b.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(b.sh.coefficients[U],k);T++}else if(b.isSunLight){const U=e.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const X=b.shadow,R=t.get(b);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=R,i.sunShadowMap[g]=z;const V=X.getViewportCount();for(let te=0;te<V;te++)i.sunShadowMatrix[M+te]=X.getMatrix(te),i.sunShadowCascade[M+te]=X._cascadeData[te];M+=V,g++}i.sun[f]=U,f++}else if(b.isDirectionalLight){const U=e.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const X=b.shadow,R=t.get(b);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,i.directionalShadow[v]=R,i.directionalShadowMap[v]=z,i.directionalShadowMatrix[v]=b.shadow.matrix,w++}i.directional[v]=U,v++}else if(b.isSpotLight){const U=e.get(b);U.position.setFromMatrixPosition(b.matrixWorld),U.color.copy(F).multiplyScalar(k),U.distance=I,U.coneCos=Math.cos(b.angle),U.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),U.decay=b.decay,i.spot[p]=U;const X=b.shadow;if(b.map&&(i.spotLightMap[S]=b.map,S++,X.updateMatrices(b),b.castShadow&&P++),i.spotLightMatrix[p]=X.matrix,b.castShadow){const R=t.get(b);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,i.spotShadow[p]=R,i.spotShadowMap[p]=z,_++}p++}else if(b.isRectAreaLight){const U=e.get(b);U.color.copy(F).multiplyScalar(k),U.halfWidth.set(b.width*.5,0,0),U.halfHeight.set(0,b.height*.5,0),i.rectArea[x]=U,x++}else if(b.isPointLight){const U=e.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),U.distance=b.distance,U.decay=b.decay,b.castShadow){const X=b.shadow,R=t.get(b);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,R.shadowCameraNear=X.camera.near,R.shadowCameraFar=X.camera.far,i.pointShadow[d]=R,i.pointShadowMap[d]=z,i.pointShadowMatrix[d]=b.shadow.matrix,E++}i.point[d]=U,d++}else if(b.isHemisphereLight){const U=e.get(b);U.skyColor.copy(b.color).multiplyScalar(k),U.groundColor.copy(b.groundColor).multiplyScalar(k),i.hemi[y]=U,y++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;const N=i.hash;(N.sunLength!==f||N.directionalLength!==v||N.pointLength!==d||N.spotLength!==p||N.rectAreaLength!==x||N.hemiLength!==y||N.numSunShadows!==g||N.numDirectionalShadows!==w||N.numPointShadows!==E||N.numSpotShadows!==_||N.numSpotMaps!==S||N.numLightProbes!==T)&&(i.sun.length=f,i.directional.length=v,i.spot.length=p,i.rectArea.length=x,i.point.length=d,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=T,N.sunLength=f,N.directionalLength=v,N.pointLength=d,N.spotLength=p,N.rectAreaLength=x,N.hemiLength=y,N.numSunShadows=g,N.numDirectionalShadows=w,N.numPointShadows=E,N.numSpotShadows=_,N.numSpotMaps=S,N.numLightProbes=T,i.version=Ub++)}function l(c,u){let h=0,m=0,f=0,g=0,M=0,v=0;const d=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const y=c[p];if(y.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(d),h++}else if(y.isDirectionalLight){const w=i.directional[m];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),m++}else if(y.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),g++}else if(y.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),a.identity(),s.copy(y.matrixWorld),s.premultiply(d),a.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(y.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(d),f++}else if(y.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:o,setupView:l,state:i}}function lv(n){const e=new Fb(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),r.sort((h,m)=>h.priority-m.priority||h.id-m.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ob(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new lv(n),e.set(r,[o])):s>=a.length?(o=new lv(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const kb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bb=`uniform sampler2D shadow_pass;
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
}`,Hb=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Gb=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],cv=new bt,oo=new B,lf=new B;function Vb(n,e,t){let i=new nl;const r=new Re,s=new Re,a=new kt,o=new t2,l=new n2,c={},u=t.maxTextureSize,h={[Es]:Rn,[Rn]:Es,[nn]:nn},m=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:kb,fragmentShader:Bb}),f=m.clone();f.defines.HORIZONTAL_PASS=1;const g=new Rt;g.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ht(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oc;let d=this.type;this.render=function(E,_,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===Jx&&(Qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oc);const P=n.getRenderTarget(),T=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),L=n.state;L.setBlending(xs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const H=d!==this.type;H&&_.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(F=>F.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,F=E.length;b<F;b++){const k=E[b],I=k.shadow;if(I===void 0){Qe("WebGLShadowMap:",k,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const z=I.getFrameExtents();r.multiply(z),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/z.x),r.x=s.x*z.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/z.y),r.y=s.y*z.y,I.mapSize.y=s.y));const U=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=U,I.map===null||H===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===vo){if(k.isPointLight){Qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Vn(r.x,r.y,{format:Ts,type:Gn,minFilter:Kn,magFilter:Kn,generateMipmaps:!1}),I.map.texture.name=k.name+".shadowMap",I.map.depthTexture=new Ia(r.x,r.y,Ui),I.map.depthTexture.name=k.name+".shadowMapDepth",I.map.depthTexture.format=Kr,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=gn,I.map.depthTexture.magFilter=gn}else k.isPointLight?(I.map=new F0(r.x),I.map.depthTexture=new b_(r.x,Qi)):(I.map=new Vn(r.x,r.y),I.map.depthTexture=new Ia(r.x,r.y,Qi)),I.map.depthTexture.name=k.name+".shadowMap",I.map.depthTexture.format=Kr,this.type===Oc?(I.map.depthTexture.compareFunction=U?l_:o_,I.map.depthTexture.minFilter=Kn,I.map.depthTexture.magFilter=Kn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=gn,I.map.depthTexture.magFilter=gn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==r.x||I.map.height!==r.y)&&I.map.setSize(r.x,r.y);const X=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();k.isPointLight!==!0&&I.updateMatrices(k,S);const R=I.camera.layers.mask&4294967294?I.camera.layers:S.layers;for(let V=0;V<X;V++){const te=I.getCamera(V);if(k.isPointLight){const Z=I.camera,ee=I.matrix,ue=k.distance||Z.far;ue!==Z.far&&(Z.far=ue,Z.updateProjectionMatrix()),oo.setFromMatrixPosition(k.matrixWorld),Z.position.copy(oo),lf.copy(Z.position),lf.add(Hb[V]),Z.up.copy(Gb[V]),Z.lookAt(lf),Z.updateMatrixWorld(),ee.makeTranslation(-oo.x,-oo.y,-oo.z),cv.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),I._frustum.setFromProjectionMatrix(cv,Z.coordinateSystem,Z.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,V),n.clear();else{V===0&&(n.setRenderTarget(I.map),n.clear());const Z=I.getViewport(V);a.set(s.x*Z.x,s.y*Z.y,s.x*Z.z,s.y*Z.w),L.viewport(a)}i=I.getFrustum(V),y(_,S,te,k,R,this.type)}I.isPointLightShadow!==!0&&this.type===vo&&p(I,S),I.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(P,T,N)};function p(E,_){const S=e.update(M);m.defines.VSM_SAMPLES!==E.blurSamples&&(m.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Vn(r.x,r.y,{format:Ts,type:Gn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),m.uniforms.shadow_pass.value=E.map.depthTexture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(_,null,S,m,M,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(_,null,S,f,M,null)}function x(E,_,S,P){let T=null;const N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)T=N;else if(T=S.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const L=T.uuid,H=_.uuid;let b=c[L];b===void 0&&(b={},c[L]=b);let F=b[H];F===void 0&&(F=T.clone(),b[H]=F,_.addEventListener("dispose",w)),T=F}if(T.visible=_.visible,T.wireframe=_.wireframe,P===vo?T.side=_.shadowSide!==null?_.shadowSide:_.side:T.side=_.shadowSide!==null?_.shadowSide:h[_.side],T.alphaMap=_.alphaMap,T.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,T.map=_.map,T.clipShadows=_.clipShadows,T.clippingPlanes=_.clippingPlanes,T.clipIntersection=_.clipIntersection,T.displacementMap=_.displacementMap,T.displacementScale=_.displacementScale,T.displacementBias=_.displacementBias,T.wireframeLinewidth=_.wireframeLinewidth,T.linewidth=_.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=n.properties.get(T);L.light=S}return T}function y(E,_,S,P,T,N){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===vo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const b=e.update(E),F=E.material;if(Array.isArray(F)){const k=b.groups;for(let I=0,z=k.length;I<z;I++){const U=k[I],X=F[U.materialIndex];if(X&&X.visible){const R=x(E,X,P,N);E.onBeforeShadow(n,E,_,S,b,R,U),n.renderBufferDirect(S,null,b,R,E,U),E.onAfterShadow(n,E,_,S,b,R,U)}}}else if(F.visible){const k=x(E,F,P,N);E.onBeforeShadow(n,E,_,S,b,k,null),n.renderBufferDirect(S,null,b,k,E,null),E.onAfterShadow(n,E,_,S,b,k,null)}}const H=E.children;for(let b=0,F=H.length;b<F;b++)y(H[b],_,S,P,T,N)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const P=c[S],T=E.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function Wb(n,e){function t(){let G=!1;const ce=new kt;let le=null;const Ce=new kt(0,0,0,0);return{setMask:function(Ee){le!==Ee&&!G&&(n.colorMask(Ee,Ee,Ee,Ee),le=Ee)},setLocked:function(Ee){G=Ee},setClear:function(Ee,q,Q,pe,J){J===!0&&(Ee*=pe,q*=pe,Q*=pe),ce.set(Ee,q,Q,pe),Ce.equals(ce)===!1&&(n.clearColor(Ee,q,Q,pe),Ce.copy(ce))},reset:function(){G=!1,le=null,Ce.set(-1,0,0,0)}}}function i(){let G=!1,ce=!1,le=null,Ce=null,Ee=null;return{setReversed:function(q){if(ce!==q){const Q=e.get("EXT_clip_control");q?Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.ZERO_TO_ONE_EXT):Q.clipControlEXT(Q.LOWER_LEFT_EXT,Q.NEGATIVE_ONE_TO_ONE_EXT),ce=q;const pe=Ee;Ee=null,this.setClear(pe)}},getReversed:function(){return ce},setTest:function(q){q?fe(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(q){le!==q&&!G&&(n.depthMask(q),le=q)},setFunc:function(q){if(ce&&(q=sw[q]),Ce!==q){switch(q){case wd:n.depthFunc(n.NEVER);break;case Ed:n.depthFunc(n.ALWAYS);break;case Td:n.depthFunc(n.LESS);break;case Jo:n.depthFunc(n.LEQUAL);break;case bd:n.depthFunc(n.EQUAL);break;case Ad:n.depthFunc(n.GEQUAL);break;case Rd:n.depthFunc(n.GREATER);break;case Cd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=q}},setLocked:function(q){G=q},setClear:function(q){Ee!==q&&(Ee=q,ce&&(q=1-q),n.clearDepth(q))},reset:function(){G=!1,le=null,Ce=null,Ee=null,ce=!1}}}function r(){let G=!1,ce=null,le=null,Ce=null,Ee=null,q=null,Q=null,pe=null,J=null;return{setTest:function(xe){G||(xe?fe(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(xe){ce!==xe&&!G&&(n.stencilMask(xe),ce=xe)},setFunc:function(xe,W,we){(le!==xe||Ce!==W||Ee!==we)&&(n.stencilFunc(xe,W,we),le=xe,Ce=W,Ee=we)},setOp:function(xe,W,we){(q!==xe||Q!==W||pe!==we)&&(n.stencilOp(xe,W,we),q=xe,Q=W,pe=we)},setLocked:function(xe){G=xe},setClear:function(xe){J!==xe&&(n.clearStencil(xe),J=xe)},reset:function(){G=!1,ce=null,le=null,Ce=null,Ee=null,q=null,Q=null,pe=null,J=null}}}const s=new t,a=new i,o=new r;let l={};const c=new WeakMap;let u={},h={},m={},f=new WeakMap,g=[],M=null,v=!1,d=null,p=null,x=null,y=null,w=null,E=null,_=null,S=new We(0,0,0),P=0,T=!1,N=null,L=null,H=null,b=null,F=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,z=0;const U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(U)[1]),I=z>=1):U.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),I=z>=2);let X=null,R={};const V=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),Z=new kt().fromArray(V),ee=new kt().fromArray(te);function ue(G,ce,le,Ce){const Ee=new Uint8Array(4),q=n.createTexture();n.bindTexture(G,q),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Q=0;Q<le;Q++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,Ee):n.texImage2D(ce+Q,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ee);return q}const se={};se[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),se[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),se[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc(Jo),ze(!1),Pe(tg),fe(n.CULL_FACE),Xe(xs);function fe(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function ye(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function $e(G,ce){return m[G]!==ce?(n.bindFramebuffer(G,ce),m[G]=ce,G===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=ce),G===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function Ue(G,ce){let le=g,Ce=!1;if(G){le=f.get(ce),le===void 0&&(le=[],f.set(ce,le));const Ee=G.textures;if(le.length!==Ee.length||le[0]!==n.COLOR_ATTACHMENT0){for(let q=0,Q=Ee.length;q<Q;q++)le[q]=n.COLOR_ATTACHMENT0+q;le.length=Ee.length,Ce=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(le)}function Se(G){return M!==G?(n.useProgram(G),M=G,!0):!1}const Me={[ta]:n.FUNC_ADD,[RS]:n.FUNC_SUBTRACT,[CS]:n.FUNC_REVERSE_SUBTRACT};Me[PS]=n.MIN,Me[LS]=n.MAX;const Ie={[IS]:n.ZERO,[NS]:n.ONE,[DS]:n.SRC_COLOR,[Qx]:n.SRC_ALPHA,[BS]:n.SRC_ALPHA_SATURATE,[OS]:n.DST_COLOR,[zS]:n.DST_ALPHA,[US]:n.ONE_MINUS_SRC_COLOR,[jx]:n.ONE_MINUS_SRC_ALPHA,[kS]:n.ONE_MINUS_DST_COLOR,[FS]:n.ONE_MINUS_DST_ALPHA,[HS]:n.CONSTANT_COLOR,[GS]:n.ONE_MINUS_CONSTANT_COLOR,[VS]:n.CONSTANT_ALPHA,[WS]:n.ONE_MINUS_CONSTANT_ALPHA};function Xe(G,ce,le,Ce,Ee,q,Q,pe,J,xe){if(G===xs){v===!0&&(ye(n.BLEND),v=!1);return}if(v===!1&&(fe(n.BLEND),v=!0),G!==AS){if(G!==d||xe!==T){if((p!==ta||w!==ta)&&(n.blendEquation(n.FUNC_ADD),p=ta,w=ta),xe)switch(G){case Po:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFunc(n.ONE,n.ONE);break;case ng:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ig:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Et("WebGLState: Invalid blending: ",G);break}else switch(G){case Po:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ng:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ig:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",G);break}x=null,y=null,E=null,_=null,S.set(0,0,0),P=0,d=G,T=xe}return}Ee=Ee||ce,q=q||le,Q=Q||Ce,(ce!==p||Ee!==w)&&(n.blendEquationSeparate(Me[ce],Me[Ee]),p=ce,w=Ee),(le!==x||Ce!==y||q!==E||Q!==_)&&(n.blendFuncSeparate(Ie[le],Ie[Ce],Ie[q],Ie[Q]),x=le,y=Ce,E=q,_=Q),(pe.equals(S)===!1||J!==P)&&(n.blendColor(pe.r,pe.g,pe.b,J),S.copy(pe),P=J),d=G,T=!1}function Ke(G,ce){G.side===nn?ye(n.CULL_FACE):fe(n.CULL_FACE);let le=G.side===Rn;ce&&(le=!le),ze(le),G.blending===Po&&G.transparent===!1?Xe(xs):Xe(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),s.setMask(G.colorWrite);const Ce=G.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),mt(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function ze(G){N!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),N=G)}function Pe(G){G!==TS?(fe(n.CULL_FACE),G!==L&&(G===tg?n.cullFace(n.BACK):G===bS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),L=G}function ct(G){G!==H&&(I&&n.lineWidth(G),H=G)}function mt(G,ce,le){G?(fe(n.POLYGON_OFFSET_FILL),(b!==ce||F!==le)&&(b=ce,F=le,a.getReversed()&&(ce=-ce,le=-le),n.polygonOffset(ce,le))):ye(n.POLYGON_OFFSET_FILL)}function st(G){G?fe(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function it(G){G===void 0&&(G=n.TEXTURE0+k-1),X!==G&&(n.activeTexture(G),X=G)}function Nt(G,ce,le){le===void 0&&(X===null?le=n.TEXTURE0+k-1:le=X);let Ce=R[le];Ce===void 0&&(Ce={type:void 0,texture:void 0},R[le]=Ce),(Ce.type!==G||Ce.texture!==ce)&&(X!==le&&(n.activeTexture(le),X=le),n.bindTexture(G,ce||se[G]),Ce.type=G,Ce.texture=ce)}function K(){const G=R[X];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function qt(){try{n.compressedTexImage2D(...arguments)}catch(G){Et("WebGLState:",G)}}function je(){try{n.compressedTexImage3D(...arguments)}catch(G){Et("WebGLState:",G)}}function xt(){try{n.texSubImage2D(...arguments)}catch(G){Et("WebGLState:",G)}}function Ne(){try{n.texSubImage3D(...arguments)}catch(G){Et("WebGLState:",G)}}function _t(){try{n.compressedTexSubImage2D(...arguments)}catch(G){Et("WebGLState:",G)}}function Be(){try{n.compressedTexSubImage3D(...arguments)}catch(G){Et("WebGLState:",G)}}function Ze(){try{n.texStorage2D(...arguments)}catch(G){Et("WebGLState:",G)}}function O(){try{n.texStorage3D(...arguments)}catch(G){Et("WebGLState:",G)}}function A(){try{n.texImage2D(...arguments)}catch(G){Et("WebGLState:",G)}}function j(){try{n.texImage3D(...arguments)}catch(G){Et("WebGLState:",G)}}function me(G){return h[G]!==void 0?h[G]:n.getParameter(G)}function de(G,ce){h[G]!==ce&&(n.pixelStorei(G,ce),h[G]=ce)}function Te(G){Z.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Z.copy(G))}function Ae(G){ee.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),ee.copy(G))}function he(G,ce){let le=c.get(ce);le===void 0&&(le=new WeakMap,c.set(ce,le));let Ce=le.get(G);Ce===void 0&&(Ce=n.getUniformBlockIndex(ce,G.name),n.uniformBlockBinding(ce,Ce,Ce),le.set(G,Ce))}function oe(G,ce,le){const Ee=c.get(ce).get(G);l[Ee]!==le&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ee,le),l[Ee]=le)}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},X=null,R={},m={},l={},f=new WeakMap,g=[],M=null,v=!1,d=null,p=null,x=null,y=null,w=null,E=null,_=null,S=new We(0,0,0),P=0,T=!1,N=null,L=null,H=null,b=null,F=null,Z.set(0,0,n.canvas.width,n.canvas.height),ee.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:fe,disable:ye,bindFramebuffer:$e,drawBuffers:Ue,useProgram:Se,setBlending:Xe,setMaterial:Ke,setFlipSided:ze,setCullFace:Pe,setLineWidth:ct,setPolygonOffset:mt,setScissorTest:st,activeTexture:it,bindTexture:Nt,unbindTexture:K,compressedTexImage2D:qt,compressedTexImage3D:je,texImage2D:A,texImage3D:j,pixelStorei:de,getParameter:me,updateUBOMapping:he,uniformBlockBinding:oe,texStorage2D:Ze,texStorage3D:O,texSubImage2D:xt,texSubImage3D:Ne,compressedTexSubImage2D:_t,compressedTexSubImage3D:Be,scissor:Te,viewport:Ae,reset:ge}}function Xb(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,u=new WeakMap,h=new Set;let m;const f=new WeakMap,g=new Set,M=new FinalizationRegistry(O=>g.delete(O));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(O,A){return v?new OffscreenCanvas(O,A):Mu("canvas")}function p(O,A,j){let me=1;const de=Ze(O);if((de.width>j||de.height>j)&&(me=j/Math.max(de.width,de.height)),me<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const Te=Math.floor(me*de.width),Ae=Math.floor(me*de.height);m===void 0&&(m=d(Te,Ae));const he=A?d(Te,Ae):m;return he.width=Te,he.height=Ae,he.getContext("2d").drawImage(O,0,0,Te,Ae),Qe("WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+Te+"x"+Ae+")."),he}else return"data"in O&&Qe("WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),O;return O}function x(O){return O.generateMipmaps}function y(O){n.generateMipmap(O)}function w(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(O,A,j,me,de,Te=!1){if(O!==null){if(n[O]!==void 0)return n[O];Qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Ae;me&&(Ae=e.get("EXT_texture_norm16"),Ae||Qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let he=A;if(A===n.RED&&(j===n.FLOAT&&(he=n.R32F),j===n.HALF_FLOAT&&(he=n.R16F),j===n.UNSIGNED_BYTE&&(he=n.R8),j===n.UNSIGNED_SHORT&&Ae&&(he=Ae.R16_EXT),j===n.SHORT&&Ae&&(he=Ae.R16_SNORM_EXT)),A===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(he=n.R8UI),j===n.UNSIGNED_SHORT&&(he=n.R16UI),j===n.UNSIGNED_INT&&(he=n.R32UI),j===n.BYTE&&(he=n.R8I),j===n.SHORT&&(he=n.R16I),j===n.INT&&(he=n.R32I)),A===n.RG&&(j===n.FLOAT&&(he=n.RG32F),j===n.HALF_FLOAT&&(he=n.RG16F),j===n.UNSIGNED_BYTE&&(he=n.RG8),j===n.UNSIGNED_SHORT&&Ae&&(he=Ae.RG16_EXT),j===n.SHORT&&Ae&&(he=Ae.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(he=n.RG8UI),j===n.UNSIGNED_SHORT&&(he=n.RG16UI),j===n.UNSIGNED_INT&&(he=n.RG32UI),j===n.BYTE&&(he=n.RG8I),j===n.SHORT&&(he=n.RG16I),j===n.INT&&(he=n.RG32I)),A===n.RGB_INTEGER&&(j===n.UNSIGNED_BYTE&&(he=n.RGB8UI),j===n.UNSIGNED_SHORT&&(he=n.RGB16UI),j===n.UNSIGNED_INT&&(he=n.RGB32UI),j===n.BYTE&&(he=n.RGB8I),j===n.SHORT&&(he=n.RGB16I),j===n.INT&&(he=n.RGB32I)),A===n.RGBA_INTEGER&&(j===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),j===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),j===n.UNSIGNED_INT&&(he=n.RGBA32UI),j===n.BYTE&&(he=n.RGBA8I),j===n.SHORT&&(he=n.RGBA16I),j===n.INT&&(he=n.RGBA32I)),A===n.RGB&&(j===n.UNSIGNED_SHORT&&Ae&&(he=Ae.RGB16_EXT),j===n.SHORT&&Ae&&(he=Ae.RGB16_SNORM_EXT),j===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),j===n.UNSIGNED_INT_10F_11F_11F_REV&&(he=n.R11F_G11F_B10F)),A===n.RGBA){const oe=Te?yu:vt.getTransfer(de);j===n.FLOAT&&(he=n.RGBA32F),j===n.HALF_FLOAT&&(he=n.RGBA16F),j===n.UNSIGNED_BYTE&&(he=oe===Pt?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT&&Ae&&(he=Ae.RGBA16_EXT),j===n.SHORT&&Ae&&(he=Ae.RGBA16_SNORM_EXT),j===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function _(O,A){let j;return O?A===null||A===Qi||A===Pa?j=n.DEPTH24_STENCIL8:A===Ui?j=n.DEPTH32F_STENCIL8:A===el&&(j=n.DEPTH24_STENCIL8,Qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Qi||A===Pa?j=n.DEPTH_COMPONENT24:A===Ui?j=n.DEPTH_COMPONENT32F:A===el&&(j=n.DEPTH_COMPONENT16),j}function S(O,A){return x(O)===!0||O.isFramebufferTexture&&O.minFilter!==gn&&O.minFilter!==Kn?Math.log2(Math.max(A.width,A.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?A.mipmaps.length:1}function P(O){const A=new WeakRef(O);i.get(O).__ref=A,g.add(A),M.register(O,A,A)}function T(O){const A=i.get(O).__ref;A!==void 0&&(g.delete(A),M.unregister(A))}function N(O){H(O.target)}function L(O){b(O.target)}function H(O){O.removeEventListener("dispose",N),T(O),k(O),O.isVideoTexture&&u.delete(O),O.isHTMLTexture&&h.delete(O)}function b(O){O.removeEventListener("dispose",L),T(O),z(O)}function F(){for(const O of g){const A=O.deref();A!==void 0&&(A.isRenderTarget===!0?b(A):H(A))}g.clear(),h.clear()}function k(O){const A=i.get(O);if(A.__webglInit===void 0)return;const j=O.source,me=f.get(j);if(me){const de=me[A.__cacheKey];de.usedTimes--,de.usedTimes===0&&I(O),Object.keys(me).length===0&&f.delete(j)}i.remove(O)}function I(O){const A=i.get(O);n.deleteTexture(A.__webglTexture);const j=O.source,me=f.get(j);delete me[A.__cacheKey],a.memory.textures--}function z(O){const A=i.get(O);A.__depthDisposeCallback&&A.__depthDisposeCallback();const j=O.depthTexture;if(j&&j.renderTarget===O&&H(j),O.isWebGLCubeRenderTarget)for(let de=0;de<6;de++){if(Array.isArray(A.__webglFramebuffer[de]))for(let Te=0;Te<A.__webglFramebuffer[de].length;Te++)n.deleteFramebuffer(A.__webglFramebuffer[de][Te]);else n.deleteFramebuffer(A.__webglFramebuffer[de]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[de])}else{if(Array.isArray(A.__webglFramebuffer))for(let de=0;de<A.__webglFramebuffer.length;de++)n.deleteFramebuffer(A.__webglFramebuffer[de]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let de=0;de<A.__webglColorRenderbuffer.length;de++)A.__webglColorRenderbuffer[de]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[de]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const me=O.textures;for(let de=0,Te=me.length;de<Te;de++){const Ae=i.get(me[de]);Ae.__webglTexture&&(n.deleteTexture(Ae.__webglTexture),a.memory.textures--),i.remove(me[de])}i.remove(O)}let U=0;function X(){U=0}function R(){return U}function V(O){U=O}function te(){const O=U;return O>=r.maxTextures&&Qe("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+r.maxTextures),U+=1,O}function Z(O){const A=[];return A.push(O.wrapS),A.push(O.wrapT),A.push(O.wrapR||0),A.push(O.magFilter),A.push(O.minFilter),A.push(O.anisotropy),A.push(O.internalFormat),A.push(O.format),A.push(O.type),A.push(O.generateMipmaps),A.push(O.mipmapsAutoUpdate),A.push(O.premultiplyAlpha),A.push(O.flipY),A.push(O.unpackAlignment),A.push(O.colorSpace),A.join()}function ee(O,A){const j=i.get(O);if(O.isVideoTexture&&_t(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&j.__version!==O.version){const me=O.image;if(me===null)Qe("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)Qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ke(j,O,A);return}}else O.isExternalTexture&&(j.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+A)}function ue(O,A){const j=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&j.__version!==O.version){Ke(j,O,A);return}else O.isExternalTexture&&(j.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+A)}function se(O,A){const j=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&j.__version!==O.version){Ke(j,O,A);return}t.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+A)}function fe(O,A){const j=i.get(O);if(O.version>0&&j.__version!==O.version){ze(j,O,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+A)}const ye={[jo]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[Pd]:n.MIRRORED_REPEAT},$e={[gn]:n.NEAREST,[YS]:n.NEAREST_MIPMAP_NEAREST,[Nl]:n.NEAREST_MIPMAP_LINEAR,[Kn]:n.LINEAR,[Ph]:n.LINEAR_MIPMAP_NEAREST,[zr]:n.LINEAR_MIPMAP_LINEAR},Ue={[JS]:n.NEVER,[c_]:n.ALWAYS,[QS]:n.LESS,[o_]:n.LEQUAL,[jS]:n.EQUAL,[l_]:n.GEQUAL,[ew]:n.GREATER,[tw]:n.NOTEQUAL};function Se(O,A){if(A.type===Ui&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Kn||A.magFilter===Ph||A.magFilter===Nl||A.magFilter===zr||A.minFilter===Kn||A.minFilter===Ph||A.minFilter===Nl||A.minFilter===zr)&&Qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(O,n.TEXTURE_WRAP_S,ye[A.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,ye[A.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,ye[A.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,$e[A.magFilter]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,$e[A.minFilter]),A.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,Ue[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===gn||A.minFilter!==Nl&&A.minFilter!==zr||A.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(O,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Me(O,A){let j=!1;O.__webglInit===void 0&&(O.__webglInit=!0,A.addEventListener("dispose",N),P(A));const me=A.source;let de=f.get(me);de===void 0&&(de={},f.set(me,de));const Te=Z(A);if(Te!==O.__cacheKey){de[Te]===void 0&&(de[Te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),de[Te].usedTimes++;const Ae=de[O.__cacheKey];Ae!==void 0&&(de[O.__cacheKey].usedTimes--,Ae.usedTimes===0&&I(A)),O.__cacheKey=Te,O.__webglTexture=de[Te].texture}return j}function Ie(O,A,j){return Math.floor(Math.floor(O/j)/A)}function Xe(O,A,j,me){const Te=O.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,j,me,A.data);else{Te.sort((G,ce)=>G.start-ce.start);let Ae=0;for(let G=1;G<Te.length;G++){const ce=Te[Ae],le=Te[G],Ce=ce.start+ce.count,Ee=Ie(le.start,A.width,4),q=Ie(ce.start,A.width,4);le.start<=Ce+1&&Ee===q&&Ie(le.start+le.count-1,A.width,4)===Ee?ce.count=Math.max(ce.count,le.start+le.count-ce.start):(++Ae,Te[Ae]=le)}Te.length=Ae+1;const he=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let G=0,ce=Te.length;G<ce;G++){const le=Te[G],Ce=Math.floor(le.start/4),Ee=Math.ceil(le.count/4),q=Ce%A.width,Q=Math.floor(Ce/A.width),pe=Ee,J=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,q),t.pixelStorei(n.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(n.TEXTURE_2D,0,q,Q,pe,J,j,me,A.data)}O.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,he),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function Ke(O,A,j){let me=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=n.TEXTURE_3D);const de=Me(O,A),Te=A.source;t.bindTexture(me,O.__webglTexture,n.TEXTURE0+j);const Ae=i.get(Te);if(Te.version!==Ae.__version||de===!0){if(t.activeTexture(n.TEXTURE0+j),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const J=vt.getPrimaries(vt.workingColorSpace),xe=A.colorSpace===Nr?null:vt.getPrimaries(A.colorSpace),W=A.colorSpace===Nr||J===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,W)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let oe=p(A.image,!1,r.maxTextureSize);oe=Be(A,oe);const ge=s.convert(A.format,A.colorSpace),G=s.convert(A.type);let ce=E(A.internalFormat,ge,G,A.normalized,A.colorSpace,A.isVideoTexture);Se(me,A);let le;const Ce=A.mipmaps,Ee=A.isVideoTexture!==!0,q=Ae.__version===void 0||de===!0,Q=Te.dataReady,pe=S(A,oe);if(A.isDepthTexture)ce=_(A.format===Fr,A.type),q&&(Ee?t.texStorage2D(n.TEXTURE_2D,1,ce,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,ce,oe.width,oe.height,0,ge,G,null));else if(A.isDataTexture)if(Ce.length>0){Ee&&q&&t.texStorage2D(n.TEXTURE_2D,pe,ce,Ce[0].width,Ce[0].height);for(let J=0,xe=Ce.length;J<xe;J++)le=Ce[J],Ee?Q&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,le.width,le.height,ge,G,le.data):t.texImage2D(n.TEXTURE_2D,J,ce,le.width,le.height,0,ge,G,le.data);A.generateMipmaps=!1}else Ee?(q&&t.texStorage2D(n.TEXTURE_2D,pe,ce,oe.width,oe.height),Q&&Xe(A,oe,ge,G)):t.texImage2D(n.TEXTURE_2D,0,ce,oe.width,oe.height,0,ge,G,oe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ee&&q&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ce,Ce[0].width,Ce[0].height,oe.depth);for(let J=0,xe=Ce.length;J<xe;J++)if(le=Ce[J],A.format!==Ki)if(ge!==null)if(Ee){if(Q)if(A.layerUpdates.size>0){const W=Gg(le.width,le.height,A.format,A.type);for(const we of A.layerUpdates){const ot=le.data.subarray(we*W/le.data.BYTES_PER_ELEMENT,(we+1)*W/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,we,le.width,le.height,1,ge,ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,le.width,le.height,oe.depth,ge,le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,ce,le.width,le.height,oe.depth,0,le.data,0,0);else Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Q&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,le.width,le.height,oe.depth,ge,G,le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,ce,le.width,le.height,oe.depth,0,ge,G,le.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ee&&q&&t.texStorage2D(n.TEXTURE_2D,pe,ce,Ce[0].width,Ce[0].height);for(let J=0,xe=Ce.length;J<xe;J++)le=Ce[J],A.format!==Ki?ge!==null?Ee?Q&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,le.width,le.height,ge,le.data):t.compressedTexImage2D(n.TEXTURE_2D,J,ce,le.width,le.height,0,le.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Q&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,le.width,le.height,ge,G,le.data):t.texImage2D(n.TEXTURE_2D,J,ce,le.width,le.height,0,ge,G,le.data)}else if(A.isDataArrayTexture)if(Ee){if(q&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,ce,oe.width,oe.height,oe.depth),Q)if(A.layerUpdates.size>0){const J=Gg(oe.width,oe.height,A.format,A.type);for(const xe of A.layerUpdates){const W=oe.data.subarray(xe*J/oe.data.BYTES_PER_ELEMENT,(xe+1)*J/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,oe.width,oe.height,1,ge,G,W)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,ge,G,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ce,oe.width,oe.height,oe.depth,0,ge,G,oe.data);else if(A.isData3DTexture)Ee?(q&&t.texStorage3D(n.TEXTURE_3D,pe,ce,oe.width,oe.height,oe.depth),Q&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,ge,G,oe.data)):t.texImage3D(n.TEXTURE_3D,0,ce,oe.width,oe.height,oe.depth,0,ge,G,oe.data);else if(A.isFramebufferTexture){if(q)if(Ee)t.texStorage2D(n.TEXTURE_2D,pe,ce,oe.width,oe.height);else{let J=oe.width,xe=oe.height;for(let W=0;W<pe;W++)t.texImage2D(n.TEXTURE_2D,W,ce,J,xe,0,ge,G,null),J>>=1,xe>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const J=n.canvas;if(J.hasAttribute("layoutsubtree")||J.setAttribute("layoutsubtree","true"),oe.parentNode!==J){J.appendChild(oe),h.add(A),J.onpaint=xe=>{const W=xe.changedElements;for(const we of h)W.includes(we.image)&&(we.needsUpdate=!0)},J.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,oe);else{const W=n.RGBA,we=n.RGBA,ot=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,W,we,ot,oe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Ee&&q){const J=Ze(Ce[0]);t.texStorage2D(n.TEXTURE_2D,pe,ce,J.width,J.height)}for(let J=0,xe=Ce.length;J<xe;J++)le=Ce[J],Ee?Q&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,ge,G,le):t.texImage2D(n.TEXTURE_2D,J,ce,ge,G,le);A.generateMipmaps=!1}else if(Ee){if(q){const J=Ze(oe);t.texStorage2D(n.TEXTURE_2D,pe,ce,J.width,J.height)}Q&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,G,oe)}else t.texImage2D(n.TEXTURE_2D,0,ce,ge,G,oe);x(A)&&A.mipmapsAutoUpdate===!0&&y(me),Ae.__version=Te.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function ze(O,A,j){if(A.image.length!==6)return;const me=Me(O,A),de=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+j);const Te=i.get(de);if(de.version!==Te.__version||me===!0){t.activeTexture(n.TEXTURE0+j);const Ae=vt.getPrimaries(vt.workingColorSpace),he=A.colorSpace===Nr?null:vt.getPrimaries(A.colorSpace),oe=A.colorSpace===Nr||Ae===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);const ge=A.isCompressedTexture||A.image[0].isCompressedTexture,G=A.image[0]&&A.image[0].isDataTexture,ce=[];for(let we=0;we<6;we++)!ge&&!G?ce[we]=p(A.image[we],!0,r.maxCubemapSize):ce[we]=G?A.image[we].image:A.image[we],ce[we]=Be(A,ce[we]);const le=ce[0],Ce=s.convert(A.format,A.colorSpace),Ee=s.convert(A.type);let q=E(A.internalFormat,Ce,Ee,A.normalized,A.colorSpace);const Q=A.isVideoTexture!==!0,pe=Te.__version===void 0||me===!0,J=de.dataReady;let xe=S(A,le);Se(n.TEXTURE_CUBE_MAP,A);let W;if(A.isDepthTexture){if(q=_(A.format===Fr,A.type),pe)if(Q)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,q,le.width,le.height);else for(let we=0;we<6;we++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,q,le.width,le.height,0,Ce,Ee,null)}else if(ge){Q&&pe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,q,le.width,le.height);for(let we=0;we<6;we++){W=ce[we].mipmaps;for(let ot=0;ot<W.length;ot++){const Ct=W[ot];A.format!==Ki?Ce!==null?Q?J&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot,0,0,Ct.width,Ct.height,Ce,Ct.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot,q,Ct.width,Ct.height,0,Ct.data):Qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot,0,0,Ct.width,Ct.height,Ce,Ee,Ct.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot,q,Ct.width,Ct.height,0,Ce,Ee,Ct.data)}}}else{if(W=A.mipmaps,Q&&pe){W.length>0&&xe++;const we=Ze(ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,q,we.width,we.height)}for(let we=0;we<6;we++)if(G){Q?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,ce[we].width,ce[we].height,Ce,Ee,ce[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,q,ce[we].width,ce[we].height,0,Ce,Ee,ce[we].data);for(let ot=0;ot<W.length;ot++){const It=W[ot].image[we].image;Q?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot+1,0,0,It.width,It.height,Ce,Ee,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot+1,q,It.width,It.height,0,Ce,Ee,It.data)}}else{Q?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Ce,Ee,ce[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,q,Ce,Ee,ce[we]);for(let ot=0;ot<W.length;ot++){const Ct=W[ot];Q?J&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot+1,0,0,Ce,Ee,Ct.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,ot+1,q,Ce,Ee,Ct.image[we])}}}x(A)&&A.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Te.__version=de.version,A.onUpdate&&A.onUpdate(A)}O.__version=A.version}function Pe(O,A,j,me,de,Te){const Ae=s.convert(j.format,j.colorSpace),he=s.convert(j.type),oe=E(j.internalFormat,Ae,he,j.normalized,j.colorSpace),ge=i.get(A),G=i.get(j);if(G.__renderTarget=A,!ge.__hasExternalTextures){const ce=Math.max(1,A.width>>Te),le=Math.max(1,A.height>>Te);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,Te,oe,ce,le,A.depth,0,Ae,he,null):t.texImage2D(de,Te,oe,ce,le,0,Ae,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,O),Ne(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,de,G.__webglTexture,0,xt(A)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,de,G.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(O,A,j){if(n.bindRenderbuffer(n.RENDERBUFFER,O),A.depthBuffer){const me=A.depthTexture,de=me&&me.isDepthTexture?me.type:null,Te=_(A.stencilBuffer,de),Ae=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ne(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(A),Te,A.width,A.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(A),Te,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Te,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ae,n.RENDERBUFFER,O)}else{const me=A.textures;for(let de=0;de<me.length;de++){const Te=me[de],Ae=s.convert(Te.format,Te.colorSpace),he=s.convert(Te.type),oe=E(Te.internalFormat,Ae,he,Te.normalized,Te.colorSpace);Ne(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt(A),oe,A.width,A.height):j?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt(A),oe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,oe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(O,A,j){const me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,O),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const de=i.get(A.depthTexture);de.__renderTarget=A;const Te=me?A.depthTexture.image[0]:A.depthTexture.image;(!de.__webglTexture||Te.width!==A.width||Te.height!==A.height)&&(Te.width=A.width,Te.height=A.height,A.depthTexture.needsUpdate=!0),me?fe(A.depthTexture,0):ee(A.depthTexture,0);const Ae=de.__webglTexture,he=xt(A),oe=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+j:n.TEXTURE_2D,ge=A.depthTexture.format===Fr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Kr)Ne(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,oe,Ae,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,ge,oe,Ae,0);else if(A.depthTexture.format===Fr)Ne(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ge,oe,Ae,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,ge,oe,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(O){const A=i.get(O),j=O.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==O.depthTexture){const me=O.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){const de=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",de)};me.addEventListener("dispose",de),A.__depthDisposeCallback=de}A.__boundDepthTexture=me}if(O.depthTexture&&!A.__autoAllocateDepthBuffer)if(j)for(let me=0;me<6;me++)mt(A.__webglFramebuffer[me],O,me);else O.texture.mipmaps.length>0?mt(A.__webglFramebuffer[0],O,0):mt(A.__webglFramebuffer,O,0);else if(j){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=n.createRenderbuffer(),ct(A.__webglDepthbuffer[me],O,!1);else{const de=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=A.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Te)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ct(A.__webglDepthbuffer,O,!1);else{const de=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(O,A,j){const me=i.get(O);A!==void 0&&Pe(me.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&st(O)}function Nt(O){const A=O.texture,j=i.get(O),me=i.get(A);O.addEventListener("dispose",L),P(O);const de=O.textures,Te=O.isWebGLCubeRenderTarget===!0,Ae=de.length>1;if(Ae||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=A.version,a.memory.textures++),Te){j.__webglFramebuffer=[];for(let he=0;he<6;he++)if(A.mipmaps.length>0){j.__webglFramebuffer[he]=[];for(let oe=0;oe<A.mipmaps.length;oe++)j.__webglFramebuffer[he][oe]=n.createFramebuffer()}else j.__webglFramebuffer[he]=n.createFramebuffer()}else{if(A.mipmaps.length>0){j.__webglFramebuffer=[];for(let he=0;he<A.mipmaps.length;he++)j.__webglFramebuffer[he]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Ae)for(let he=0,oe=de.length;he<oe;he++){const ge=i.get(de[he]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),a.memory.textures++)}if(O.samples>0&&Ne(O)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let he=0;he<de.length;he++){const oe=de[he];j.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[he]);const ge=s.convert(oe.format,oe.colorSpace),G=s.convert(oe.type),ce=E(oe.internalFormat,ge,G,oe.normalized,oe.colorSpace,O.isXRRenderTarget===!0),le=xt(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,le,ce,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,j.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(j.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),Se(n.TEXTURE_CUBE_MAP,A);for(let he=0;he<6;he++)if(A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)Pe(j.__webglFramebuffer[he][oe],O,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,oe);else Pe(j.__webglFramebuffer[he],O,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);x(A)?y(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let he=0,oe=de.length;he<oe;he++){const ge=de[he],G=i.get(ge);let ce=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(ce=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,G.__webglTexture),Se(ce,ge),Pe(j.__webglFramebuffer,O,ge,n.COLOR_ATTACHMENT0+he,ce,0),x(ge)&&y(ce)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(he=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,me.__webglTexture),Se(he,A),A.mipmaps.length>0)for(let oe=0;oe<A.mipmaps.length;oe++)Pe(j.__webglFramebuffer[oe],O,A,n.COLOR_ATTACHMENT0,he,oe);else Pe(j.__webglFramebuffer,O,A,n.COLOR_ATTACHMENT0,he,0);x(A)?y(he):A.mipmaps.length>0&&n.texParameteri(he,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&st(O)}function K(O){const A=O.textures;for(let j=0,me=A.length;j<me;j++){const de=A[j];if(x(de)&&de.mipmapsAutoUpdate===!0){const Te=w(O),Ae=i.get(de).__webglTexture;t.bindTexture(Te,Ae),y(Te),t.unbindTexture()}}}const qt=[];function je(O){if(O.samples>0){if(Ne(O)===!1){const A=O.textures,j=O.width,me=O.height;let de=n.COLOR_BUFFER_BIT;const Te=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ae=i.get(O),he=A.length>1;if(he)for(let ge=0;ge<A.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let ge=0;ge<A.length;ge++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[ge]);const G=i.get(A[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,G,0)}n.blitFramebuffer(0,0,j,me,0,0,j,me,de,n.NEAREST),l===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+ge),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&qt.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let ge=0;ge<A.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Ae.__webglColorRenderbuffer[ge]);const G=i.get(A[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,G,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){const A=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function xt(O){return Math.min(r.maxSamples,O.samples)}function Ne(O){const A=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function _t(O){const A=a.render.frame;u.get(O)!==A&&(u.set(O,A),O.update())}function Be(O,A){const j=O.colorSpace,me=O.format,de=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||j!==_u&&j!==Nr&&(vt.getTransfer(j)===Pt?(me!==Ki||de!==si)&&Qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",j)),A}function Ze(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=te,this.resetTextureUnits=X,this.getTextureUnits=R,this.setTextureUnits=V,this.setTexture2D=ee,this.setTexture2DArray=ue,this.setTexture3D=se,this.setTextureCube=fe,this.rebindTextures=it,this.setupRenderTarget=Nt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=Ne,this.dispose=F}function qb(n,e){function t(i,r=Nr){let s;const a=vt.getTransfer(r);if(i===si)return n.UNSIGNED_BYTE;if(i===v0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===x0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===i_)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===r_)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===t_)return n.BYTE;if(i===n_)return n.SHORT;if(i===el)return n.UNSIGNED_SHORT;if(i===g0)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===s_)return n.ALPHA;if(i===a_)return n.RGB;if(i===Ki)return n.RGBA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===Fr)return n.DEPTH_STENCIL;if(i===_0)return n.RED;if(i===y0)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===M0)return n.RG_INTEGER;if(i===S0)return n.RGBA_INTEGER;if(i===kc||i===Bc||i===Hc||i===Gc)if(a===Pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===kc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===kc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ld||i===Id||i===Nd||i===Dd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ld)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Id)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ud||i===zd||i===Fd||i===Od||i===kd||i===vu||i===Bd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ud||i===zd)return a===Pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Fd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Od)return s.COMPRESSED_R11_EAC;if(i===kd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===vu)return s.COMPRESSED_RG11_EAC;if(i===Bd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===qd||i===Yd||i===$d||i===Kd||i===Zd||i===Jd||i===Qd||i===jd||i===ep)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$d)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jd)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ep)return a===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tp||i===np||i===ip)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===tp)return a===Pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===np)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ip)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rp||i===sp||i===xu||i===ap)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===rp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ap)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Pa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$b=`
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

}`;class Kb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new A_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vn({vertexShader:Yb,fragmentShader:$b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ht(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zb extends Rs{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,m=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",v=new Kb,d={},p=t.getContextAttributes();let x=null,y=null;const w=[],E=[],_=new Re;let S=null,P=null;const T=new Yn;T.viewport=new kt;const N=new Yn;N.viewport=new kt;const L=[T,N],H=new a2;let b=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ee=w[Z];return ee===void 0&&(ee=new kh,w[Z]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Z){let ee=w[Z];return ee===void 0&&(ee=new kh,w[Z]=ee),ee.getGripSpace()},this.getHand=function(Z){let ee=w[Z];return ee===void 0&&(ee=new kh,w[Z]=ee),ee.getHandSpace()};function k(Z){const ee=E.indexOf(Z.inputSource);if(ee===-1)return;const ue=w[ee];ue!==void 0&&(ue.update(Z.inputSource,Z.frame,c||a),ue.dispatchEvent({type:Z.type,data:Z.inputSource}))}function I(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",z);for(let Z=0;Z<w.length;Z++){const ee=E[Z];ee!==null&&(E[Z]=null,w[Z].disconnect(ee))}b=null,F=null,v.reset();for(const Z in d)delete d[Z];if(e.setRenderTarget(x),f=null,m=null,h=null,r=null,y=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),P!==null){const Z=P.camera;Z.fov=P.fov,Z.zoom=P.zoom,Z.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,i.isPresenting===!0&&Qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",I),r.addEventListener("inputsourceschange",z),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,se=null,fe=null;p.depth&&(fe=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=p.stencil?Fr:Kr,se=p.stencil?Pa:Qi);const ye={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};h=this.getBinding(),m=h.createProjectionLayer(ye),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),y=new Vn(m.textureWidth,m.textureHeight,{format:Ki,type:si,depthTexture:new Ia(m.textureWidth,m.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const ue={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Vn(f.framebufferWidth,f.framebufferHeight,{format:Ki,type:si,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function z(Z){for(let ee=0;ee<Z.removed.length;ee++){const ue=Z.removed[ee],se=E.indexOf(ue);se>=0&&(E[se]=null,w[se].disconnect(ue))}for(let ee=0;ee<Z.added.length;ee++){const ue=Z.added[ee];let se=E.indexOf(ue);if(se===-1){for(let ye=0;ye<w.length;ye++)if(ye>=E.length){E.push(ue),se=ye;break}else if(E[ye]===null){E[ye]=ue,se=ye;break}if(se===-1)break}const fe=w[se];fe&&fe.connect(ue)}}function U(Z,ee){ee===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ee.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let ee=Z.near,ue=Z.far;v.texture!==null&&(v.depthNear>0&&(ee=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),H.near=N.near=T.near=ee,H.far=N.far=T.far=ue,(b!==H.near||F!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),b=H.near,F=H.far),H.layers.mask=Z.layers.mask|6,T.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;const se=Z.parent,fe=H.cameras;U(H,se);for(let ye=0;ye<fe.length;ye++)U(fe[ye],se);H.projectionMatrix.copy(T.projectionMatrix),H.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&Z.isPerspectiveCamera&&(P={camera:Z,fov:Z.fov,zoom:Z.zoom}),X(Z,H,se)};function X(Z,ee,ue){ue===null?Z.matrix.copy(ee.matrixWorld):(Z.matrix.copy(ue.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ee.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ee.projectionMatrix),Z.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=wu*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(m===null&&f===null))return l},this.setFoveation=function(Z){l=Z,m!==null&&(m.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)},this.getCameraTexture=function(Z){return d[Z]};let R=null;function V(Z,ee){if(u=ee.getViewerPose(c||a),g=ee,u!==null){const ue=u.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let se=!1;ue.length!==H.cameras.length&&(H.cameras.length=0,se=!0);for(let Ue=0;Ue<ue.length;Ue++){const Se=ue[Ue];let Me=null;if(f!==null)Me=f.getViewport(Se);else{const Xe=h.getViewSubImage(m,Se);Me=Xe.viewport,Ue===0&&(e.setRenderTargetTextures(y,Xe.colorTexture,Xe.depthStencilTexture),e.setRenderTarget(y))}let Ie=L[Ue];Ie===void 0&&(Ie=new Yn,Ie.layers.enable(Ue),Ie.viewport=new kt,L[Ue]=Ie),Ie.matrix.fromArray(Se.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(Se.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Me.x,Me.y,Me.width,Me.height),Ue===0&&(H.matrix.copy(Ie.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),se===!0&&H.cameras.push(Ie)}const fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const Ue=h.getDepthInformation(ue[0]);Ue&&Ue.isValid&&Ue.texture&&v.init(Ue,r.renderState)}if(fe&&fe.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let Ue=0;Ue<ue.length;Ue++){const Se=ue[Ue].camera;if(Se){let Me=d[Se];Me||(Me=new A_,d[Se]=Me);const Ie=h.getCameraImage(Se);Me.sourceTexture=Ie}}}}for(let ue=0;ue<w.length;ue++){const se=E[ue],fe=w[ue];se!==null&&fe!==void 0&&fe.update(se,ee,c||a)}R&&R(Z,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),g=null}const te=new D_;te.setAnimationLoop(V),this.setAnimationLoop=function(Z){R=Z},this.dispose=function(){}}}const Jb=new bt,W_=new nt;W_.set(-1,0,0,0,1,0,0,0,1);function Qb(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,C_(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,p,x,y){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),m(v,d),d.isMeshPhysicalMaterial&&f(v,d,y)):d.isMeshMatcapMaterial?(s(v,d),g(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),M(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(a(v,d),d.isLineDashedMaterial&&o(v,d)):d.isPointsMaterial?l(v,d,p,x):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Rn&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Rn&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const p=e.get(d),x=p.envMap,y=p.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(W_),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function a(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function o(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,p,x){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*p,v.scale.value=x*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function m(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function f(v,d,p){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Rn&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=p.texture,v.transmissionSamplerSize.value.set(p.width,p.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,d){d.matcap&&(v.matcap.value=d.matcap)}function M(v,d){const p=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(p.matrixWorld),v.nearDistance.value=p.shadow.camera.near,v.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jb(n,e,t,i){let r={},s={};function a(p,x){const y=x.program;i.uniformBlockBinding(p,y,r[p.id])}function o(p,x){let y=r[p.id];y===void 0&&(g(p),y=l(p),r[p.id]=y,p.addEventListener("dispose",v));const w=x.program;i.updateUBOMapping(p,w);const E=e.render.frame;s[p.id]!==E&&(c(p),s[p.id]=E)}function l(p){const x=n.createBuffer(),y=p.__size,w=p.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(p){const x=r[p.id],y=p.uniforms,w=p.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,_=y.length;E<_;E++){const S=y[E];if(Array.isArray(S))for(let P=0,T=S.length;P<T;P++)u(S[P],E,P,w);else u(S,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(p,x,y,w){if(m(p,x,y,w)===!0){const E=p.__offset,_=p.value;if(Array.isArray(_)){let S=0;for(let P=0;P<_.length;P++){const T=_[P],N=M(T,!0);h(T,p.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(_,p.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,p.__data)}}function h(p,x,y){typeof p=="number"||typeof p=="boolean"?x[y]=p:p.isMatrix3?(x[y]=p.elements[0],x[y+1]=p.elements[1],x[y+2]=p.elements[2],x[y+3]=0,x[y+4]=p.elements[3],x[y+5]=p.elements[4],x[y+6]=p.elements[5],x[y+7]=0,x[y+8]=p.elements[6],x[y+9]=p.elements[7],x[y+10]=p.elements[8],x[y+11]=0):ArrayBuffer.isView(p)?x.set(p.subarray(0,x.length-y),y):p.toArray(x,y)}function m(p,x,y,w){const E=p.value,_=x+"_"+y;if(Array.isArray(E)){w[_]===void 0&&(w[_]=[]);const S=w[_];let P=!1;for(let T=0;T<E.length;T++)f(E[T],S,T)===!0&&(P=!0);return P}return f(E,w,_)}function f(p,x,y){if(x[y]===void 0)return typeof p=="number"||typeof p=="boolean"?x[y]=p:ArrayBuffer.isView(p)?x[y]=p.slice():x[y]=p.clone(),!0;{const w=x[y];if(typeof p=="number"||typeof p=="boolean"){if(w!==p)return x[y]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(w.equals(p)===!1)return w.copy(p),!0}}return!1}function g(p){const x=p.uniforms;let y=0;const w=16;for(let _=0,S=x.length;_<S;_++){const P=Array.isArray(x[_])?x[_]:[x[_]];for(let T=0,N=P.length;T<N;T++){const L=P[T],H=Array.isArray(L.value)?L.value:[L.value],b=Array.isArray(x[_])||Array.isArray(L.value);let F=y;for(let I=0,z=H.length;I<z;I++){const U=H[I],X=M(U,b),R=y%w,V=R%X.boundary,te=R+V;y+=V,te!==0&&w-te<X.storage&&(y+=w-te),I===0&&(F=y),y+=X.storage}const k=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new k((y-F)/Float32Array.BYTES_PER_ELEMENT),L.__offset=F}}const E=y%w;return E>0&&(y+=w-E),p.__size=y,p.__cache={},this}function M(p,x){const y={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(y.boundary=4,y.storage=4):p.isVector2?(y.boundary=8,y.storage=8):p.isVector3||p.isColor?(y.boundary=16,y.storage=12):p.isVector4?(y.boundary=16,y.storage=16):p.isMatrix3?(y.boundary=16,y.storage=48):p.isMatrix4?(y.boundary=16,y.storage=64):p.isTexture?Qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(y.boundary=16,y.storage=p.byteLength):Qe("WebGLRenderer: Unsupported uniform value type.",p),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function v(p){const x=p.target;x.removeEventListener("dispose",v),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const p in r)n.deleteBuffer(r[p]);r={},s={}}return{bind:a,update:o,dispose:d}}const eA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Xi=null;function tA(){return Xi===null&&(Xi=new M_(eA,16,16,Ts,Gn),Xi.name="DFG_LUT",Xi.minFilter=Kn,Xi.magFilter=Kn,Xi.wrapS=ur,Xi.wrapT=ur,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}class nA{constructor(e={}){const{canvas:t=iw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1,outputBufferType:f=si}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const M=f,v=new Set([S0,M0,y0]),d=new Set([si,Qi,el,Pa,v0,x0]),p=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const _=[],S=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let N=!1,L=null,H=null,b=null,F=null;this._outputColorSpace=ri;let k=0,I=0,z=null,U=-1,X=null;const R=new kt,V=new kt;let te=null;const Z=new We(0);let ee=0,ue=t.width,se=t.height,fe=1,ye=null,$e=null;const Ue=new kt(0,0,ue,se),Se=new kt(0,0,ue,se);let Me=!1;const Ie=new nl,Xe=new A0;let Ke=!1,ze=!1;const Pe=new bt,ct=new B,mt=new kt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function Nt(){return z===null?fe:1}let K=i;function qt(C,$){return t.getContext(C,$)}let je,xt,Ne,_t,Be,Ze,O,A,j,me,de,Te,Ae,he,oe,ge,G,ce,le,Ce,Ee,q,Q;try{const C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${c0}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",W,!1),t.addEventListener("webglcontextcreationerror",we,!1),K===null){const $="webgl2";if(K=qt($,C),K===null)throw qt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(C){throw t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",W,!1),t.removeEventListener("webglcontextcreationerror",we,!1),Et("WebGLRenderer: "+C.message),C}function pe(){je=new s3(K),je.init(),Ee=new qb(K,je),xt=new $T(K,je,e,Ee),Ne=new Wb(K,je),xt.reversedDepthBuffer&&m&&Ne.buffers.depth.setReversed(!0),H=K.createFramebuffer(),b=K.createFramebuffer(),F=K.createFramebuffer(),_t=new l3(K),Be=new Pb,Ze=new Xb(K,je,Ne,Be,xt,Ee,_t),O=new r3(T),A=new u2(K),q=new qT(K,A),j=new a3(K,A,_t,q),me=new u3(K,j,A,q,_t),ce=new c3(K,xt,Ze),oe=new KT(Be),de=new Cb(T,O,je,xt,q,oe),Te=new Qb(T,Be),Ae=new Ib,he=new Ob(je),G=new XT(T,O,Ne,me,g,l),ge=new Vb(T,me,xt),Q=new jb(K,_t,xt,Ne),le=new YT(K,je,_t),Ce=new o3(K,je,_t),_t.programs=de.programs,T.capabilities=xt,T.extensions=je,T.properties=Be,T.renderLists=Ae,T.shadowMap=ge,T.state=Ne,T.info=_t}M!==si&&(P=new f3(M,t.width,t.height,o,r,s));const J=new Zb(T,K);this.xr=J,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const C=je.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=je.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(C){C!==void 0&&(fe=C,this.setSize(ue,se,!1))},this.getSize=function(C){return C.set(ue,se)},this.setSize=function(C,$,ae=!0){if(J.isPresenting){Qe("WebGLRenderer: Can't change size while VR device is presenting.");return}ue=C,se=$,t.width=Math.floor(C*fe),t.height=Math.floor($*fe),ae===!0&&(t.style.width=C+"px",t.style.height=$+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(ue*fe,se*fe).floor()},this.setDrawingBufferSize=function(C,$,ae){ue=C,se=$,fe=ae,t.width=Math.floor(C*ae),t.height=Math.floor($*ae),this.setViewport(0,0,C,$)},this.setEffects=function(C){if(M===si){Et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let $=0;$<C.length;$++)if(C[$].isOutputPass===!0){Qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(Ue)},this.setViewport=function(C,$,ae,ne){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,$,ae,ne),Ne.viewport(R.copy(Ue).multiplyScalar(Nt()).round())},this.getScissor=function(C){return C.copy(Se)},this.setScissor=function(C,$,ae,ne){C.isVector4?Se.set(C.x,C.y,C.z,C.w):Se.set(C,$,ae,ne),Ne.scissor(V.copy(Se).multiplyScalar(Nt()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(C){Ne.setScissorTest(Me=C)},this.setOpaqueSort=function(C){ye=C},this.setTransparentSort=function(C){$e=C},this.getClearColor=function(C){return C.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,ae=!0){let ne=0;if(C){let ie=!1;if(z!==null){const De=z.texture.format;ie=v.has(De)}if(ie){const De=z.texture.type,qe=d.has(De),Le=G.getClearColor(),D=G.getClearAlpha(),Y=Le.r,re=Le.g,ve=Le.b;qe?(p[0]=Y,p[1]=re,p[2]=ve,p[3]=D,K.clearBufferuiv(K.COLOR,0,p)):(x[0]=Y,x[1]=re,x[2]=ve,x[3]=D,K.clearBufferiv(K.COLOR,0,x))}else ne|=K.COLOR_BUFFER_BIT}$&&(ne|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ae&&(ne|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&K.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",W,!1),t.removeEventListener("webglcontextcreationerror",we,!1),G.dispose(),Ae.dispose(),he.dispose(),Ze.dispose(),Be.dispose(),O.dispose(),me.dispose(),j.dispose(),q.dispose(),Q.dispose(),de.dispose(),J.dispose(),J.removeEventListener("sessionstart",fi),J.removeEventListener("sessionend",di),$t.stop()};function xe(C){C.preventDefault(),Su("WebGLRenderer: Context Lost."),N=!0}function W(){Su("WebGLRenderer: Context Restored."),N=!1;const C=_t.autoReset,$=ge.enabled,ae=ge.autoUpdate,ne=ge.needsUpdate,ie=ge.type;pe(),_t.autoReset=C,ge.enabled=$,ge.autoUpdate=ae,ge.needsUpdate=ne,ge.type=ie}function we(C){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ot(C){const $=C.target;$.removeEventListener("dispose",ot),Ct($)}function Ct(C){It(C),Be.remove(C)}function It(C){const $=Be.get(C).programs;$!==void 0&&($.forEach(function(ae){de.releaseProgram(ae)}),C.isShaderMaterial&&de.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,ae,ne,ie,De){$===null&&($=st);const qe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Le=ml(C,$,ae,ne,ie);Ne.setMaterial(ne,qe);let D=ae.index,Y=1;if(ne.wireframe===!0){if(D=j.getWireframeAttribute(ae),D===void 0)return;Y=2}const re=ae.drawRange,ve=ae.attributes.position;let _e=re.start*Y,He=(re.start+re.count)*Y;De!==null&&(_e=Math.max(_e,De.start*Y),He=Math.min(He,(De.start+De.count)*Y)),D!==null?(_e=Math.max(_e,0),He=Math.min(He,D.count)):ve!=null&&(_e=Math.max(_e,0),He=Math.min(He,ve.count));const at=He-_e;if(at<0||at===1/0)return;q.setup(ie,ne,Le,ae,D);let et,lt=le;if(D!==null&&(et=A.get(D),lt=Ce,lt.setIndex(et)),ie.isMesh)ne.wireframe===!0?(Ne.setLineWidth(ne.wireframeLinewidth*Nt()),lt.setMode(K.LINES)):lt.setMode(K.TRIANGLES);else if(ie.isLine){let Ft=ne.linewidth;Ft===void 0&&(Ft=1),Ne.setLineWidth(Ft*Nt()),ie.isLineSegments?lt.setMode(K.LINES):ie.isLineLoop?lt.setMode(K.LINE_LOOP):lt.setMode(K.LINE_STRIP)}else ie.isPoints?lt.setMode(K.POINTS):ie.isSprite&&lt.setMode(K.TRIANGLES);if(ie.isBatchedMesh)if(je.get("WEBGL_multi_draw"))lt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const Ft=ie._multiDrawStarts,Ge=ie._multiDrawCounts,Kt=ie._multiDrawCount,yt=D?A.get(D).bytesPerElement:1,tt=Be.get(ne).currentProgram.getUniforms();for(let gt=0;gt<Kt;gt++)tt.setValue(K,"_gl_DrawID",gt),lt.render(Ft[gt]/yt,Ge[gt])}else if(ie.isInstancedMesh)lt.renderInstances(_e,at,ie.count);else if(ae.isInstancedBufferGeometry){const Ft=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,Ge=Math.min(ae.instanceCount,Ft);lt.renderInstances(_e,at,Ge)}else lt.render(_e,at)};function Yt(C,$,ae,ne){L!==null&&C.isNodeMaterial&&L.setObject(ne,C),Ke===!0&&oe.setState(C,ae,!1),C.transparent===!0&&C.side===nn&&C.forceSinglePass===!1?(C.side=Rn,C.needsUpdate=!0,ji(C,$,ne),C.side=Es,C.needsUpdate=!0,ji(C,$,ne),C.side=nn):ji(C,$,ne)}this.compile=function(C,$,ae=null){ae===null&&(ae=C),L!==null&&L.renderStart(C,$,ae),E=he.get(ae),E.init($),S.push(E),ae.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(E.pushLight(ie),ie.castShadow&&E.pushShadow(ie))}),C!==ae&&C.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(E.pushLight(ie),ie.castShadow&&E.pushShadow(ie))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),ze=this.localClippingEnabled,Ke=oe.init(this.clippingPlanes,ze),Ke===!0&&oe.setGlobalState(this.clippingPlanes,$),L!==null&&ge.render(E.state.shadowsArray,ae,$);const ne=new Set;return C.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const De=ie.material;if(De)if(Array.isArray(De))for(let qe=0;qe<De.length;qe++){const Le=De[qe];Yt(Le,ae,$,ie),ne.add(Le)}else Yt(De,ae,$,ie),ne.add(De)}),E=S.pop(),L!==null&&L.renderEnd(),ne},this.compileAsync=function(C,$,ae=null){const ne=this.compile(C,$,ae);return new Promise(ie=>{function De(){if(ne.forEach(function(qe){const D=Be.get(qe).currentProgram;(D===void 0||D.isReady())&&ne.delete(qe)}),ne.size===0){ie(C);return}setTimeout(De,10)}je.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let fn=null;function Ln(C){fn&&fn(C)}function fi(){$t.stop()}function di(){$t.start()}const $t=new D_;$t.setAnimationLoop(Ln),typeof self<"u"&&$t.setContext(self),this.setAnimationLoop=function(C){fn=C,J.setAnimationLoop(C),C===null?$t.stop():$t.start()},J.addEventListener("sessionstart",fi),J.addEventListener("sessionend",di),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(C,$);const ae=J.enabled===!0&&J.isPresenting===!0,ne=P!==null&&(z===null||ae)&&P.begin(T,z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera($),$=J.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,$,z),E=he.get(C,S.length),E.init($),E.state.textureUnits=Ze.getTextureUnits(),S.push(E),Pe.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Xe.setFromArrayCamera($):Ie.setFromProjectionMatrix(Pe,zi,$.reversedDepth),ze=this.localClippingEnabled,Ke=oe.init(this.clippingPlanes,ze),w=Ae.get(C,_.length),w.init(),_.push(w),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){const qe=T.xr.getDepthSensingMesh();qe!==null&&In(qe,$,-1/0,T.sortObjects)}In(C,$,0,T.sortObjects),w.finish(),L!==null&&L.updateLights(E.state.lightsArray),T.sortObjects===!0&&w.sort(ye,$e),it=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,it&&G.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),Ke===!0&&oe.beginShadows();const ie=E.state.shadowsArray;if(ge.render(ie,C,$),Ke===!0&&oe.endShadows(),(ne&&P.hasRenderPass())===!1){const qe=w.opaque,Le=w.transmissive;if(E.setupLights(),$.isArrayCamera){const D=$.cameras;if(Le.length>0)for(let Y=0,re=D.length;Y<re;Y++){const ve=D[Y];Dn(qe,Le,C,ve)}it&&G.render(C);for(let Y=0,re=D.length;Y<re;Y++){const ve=D[Y];Nn(w,C,ve,ve.viewport)}}else Le.length>0&&Dn(qe,Le,C,$),it&&G.render(C),Nn(w,C,$)}z!==null&&I===0&&(Ze.updateMultisampleRenderTarget(z),Ze.updateRenderTargetMipmap(z)),ne&&P.end(T),C.isScene===!0&&C.onAfterRender(T,C,$),q.resetDefaultState(),U=-1,X=null,S.pop(),S.length>0?(E=S[S.length-1],Ze.setTextureUnits(E.state.textureUnits),Ke===!0&&oe.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,L!==null&&L.renderEnd()};function In(C,$,ae,ne){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){const qe=$.isArrayCamera?Xe:Ie;if(!C.frustumCulled||C.intersectsFrustum(qe)){ne&&mt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pe);const Le=me.update(C),D=C.material;D.visible&&w.push(C,Le,D,ae,mt.z,null,$)}}else if(C.isMesh||C.isLine||C.isPoints){const qe=$.isArrayCamera?Xe:Ie;if(!C.frustumCulled||C.intersectsFrustum(qe)){const Le=me.update(C),D=C.material;if(ne&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),mt.copy(C.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),mt.copy(Le.boundingSphere.center)),mt.applyMatrix4(C.matrixWorld).applyMatrix4(Pe)),Array.isArray(D)){const Y=Le.groups;for(let re=0,ve=Y.length;re<ve;re++){const _e=Y[re],He=D[_e.materialIndex];He&&He.visible&&w.push(C,Le,He,ae,mt.z,_e,$)}}else D.visible&&w.push(C,Le,D,ae,mt.z,null,$)}}}const De=C.children;for(let qe=0,Le=De.length;qe<Le;qe++)In(De[qe],$,ae,ne)}function Nn(C,$,ae,ne){const{opaque:ie,transmissive:De,transparent:qe}=C;E.setupLightsView(ae),Ke===!0&&oe.setGlobalState(T.clippingPlanes,ae),ne&&Ne.viewport(R.copy(ne)),ie.length>0&&ei(ie,$,ae),De.length>0&&ei(De,$,ae),qe.length>0&&ei(qe,$,ae),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Dn(C,$,ae,ne){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ne.id]===void 0){const _e=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ne.id]=new Vn(1,1,{generateMipmaps:!0,type:_e?Gn:si,minFilter:zr,samples:Math.max(4,xt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:vt.workingColorSpace})}const De=E.state.transmissionRenderTarget[ne.id],qe=ne.viewport||R;De.setSize(qe.z*T.transmissionResolutionScale,qe.w*T.transmissionResolutionScale);const Le=T.getRenderTarget(),D=T.getActiveCubeFace(),Y=T.getActiveMipmapLevel();T.setRenderTarget(De),T.getClearColor(Z),ee=T.getClearAlpha(),ee<1&&T.setClearColor(16777215,.5),T.clear(),it&&G.render(ae);const re=T.toneMapping;T.toneMapping=fr;const ve=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),E.setupLightsView(ne),Ke===!0&&oe.setGlobalState(T.clippingPlanes,ne),ei(C,ae,ne),Ze.updateMultisampleRenderTarget(De),Ze.updateRenderTargetMipmap(De),je.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let He=0,at=$.length;He<at;He++){const et=$[He],{object:lt,geometry:Ft,material:Ge,group:Kt}=et;if(Ge.side===nn&&lt.layers.test(ne.layers)){const yt=Ge.side;Ge.side=Rn,Ge.needsUpdate=!0,pl(lt,ae,ne,Ft,Ge,Kt),Ge.side=yt,Ge.needsUpdate=!0,_e=!0}}_e===!0&&(Ze.updateMultisampleRenderTarget(De),Ze.updateRenderTargetMipmap(De))}T.setRenderTarget(Le,D,Y),T.setClearColor(Z,ee),ve!==void 0&&(ne.viewport=ve),T.toneMapping=re}function ei(C,$,ae){const ne=$.isScene===!0?$.overrideMaterial:null;for(let ie=0,De=C.length;ie<De;ie++){const qe=C[ie],{object:Le,geometry:D,group:Y}=qe;let re=qe.material;re.allowOverride===!0&&ne!==null&&(re=ne),Le.layers.test(ae.layers)&&pl(Le,$,ae,D,re,Y)}}function pl(C,$,ae,ne,ie,De){L!==null&&ie.isNodeMaterial&&L.setObject(C,ie),C.onBeforeRender(T,$,ae,ne,ie,De),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ie.onBeforeRender(T,$,ae,ne,C,De),ie.transparent===!0&&ie.side===nn&&ie.forceSinglePass===!1?(ie.side=Rn,ie.needsUpdate=!0,T.renderBufferDirect(ae,$,ne,ie,C,De),ie.side=Es,ie.needsUpdate=!0,T.renderBufferDirect(ae,$,ne,ie,C,De),ie.side=nn):T.renderBufferDirect(ae,$,ne,ie,C,De),C.onAfterRender(T,$,ae,ne,ie,De)}function ns(C){let $=0;for(const ae of C)ae.texture!==null&&$++;return $}function ji(C,$,ae){$.isScene!==!0&&($=st);const ne=Be.get(C),ie=E.state.lights,De=E.state.shadowsArray,qe=ie.state.version,Le=de.getParameters(C,ie.state,De,$,ae,E.state.lightProbeGridArray),D=de.getProgramCacheKey(Le);let Y=ne.programs;ne.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?$.environment:null,ne.fog=$.fog;const re=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ne.envMap=O.get(C.envMap||ne.environment,re),ne.envMapRotation=ne.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,Y===void 0&&(C.addEventListener("dispose",ot),Y=new Map,ne.programs=Y,ne.programVariants=new Map);let ve=Y.get(D);if(ve!==void 0){if(ne.currentProgram===ve&&ne.lightsStateVersion===qe)return Us(C,Le),ve}else Le.uniforms=de.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,ae,Le),C.onBeforeCompile(Le,T),ve=de.acquireProgram(Le,D),Y.set(D,ve),ne.uniforms=Le.uniforms;const _e=ne.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(_e.clippingPlanes=oe.uniform),Us(C,Le),ne.needsLights=th(C),ne.lightsStateVersion=qe,ne.needsLights&&(_e.ambientLightColor.value=ie.state.ambient,_e.lightProbe.value=ie.state.probe,_e.sunLights.value=ie.state.sun,_e.sunLightShadows.value=ie.state.sunShadow,_e.directionalLights.value=ie.state.directional,_e.directionalLightShadows.value=ie.state.directionalShadow,_e.spotLights.value=ie.state.spot,_e.spotLightShadows.value=ie.state.spotShadow,_e.rectAreaLights.value=ie.state.rectArea,_e.ltc_1.value=ie.state.rectAreaLTC1,_e.ltc_2.value=ie.state.rectAreaLTC2,_e.pointLights.value=ie.state.point,_e.pointLightShadows.value=ie.state.pointShadow,_e.hemisphereLights.value=ie.state.hemi,_e.sunShadowMatrix.value=ie.state.sunShadowMatrix,_e.sunShadowCascade.value=ie.state.sunShadowCascade,_e.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,_e.spotLightMatrix.value=ie.state.spotLightMatrix,_e.spotLightMap.value=ie.state.spotLightMap,_e.pointShadowMatrix.value=ie.state.pointShadowMatrix),ne.numLightProbeGrids=ns(E.state.lightProbeGridArray),ne.currentProgram=ve,ne.uniformsList=null,ve}function Ns(C,$,ae,ne,ie){const De=Be.get(C),qe=De.currentProgram.id+","+ne+","+ie;let Le=De.programVariants.get(qe);return Le===void 0?(Le=ji(C,$,ae),De.programVariants.set(qe,Le)):(De.currentProgram=Le,De.uniformsList=null,De.outputColorSpace=ne,De.toneMapping=ie),Le}function Ds(C){if(C.uniformsList===null){const $=C.currentProgram.getUniforms();C.uniformsList=Wc.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function Us(C,$){const ae=Be.get(C);ae.outputColorSpace=$.outputColorSpace,ae.batching=$.batching,ae.batchingColor=$.batchingColor,ae.instancing=$.instancing,ae.instancingColor=$.instancingColor,ae.instancingMorph=$.instancingMorph,ae.skinning=$.skinning,ae.morphTargets=$.morphTargets,ae.morphNormals=$.morphNormals,ae.morphColors=$.morphColors,ae.morphTargetsCount=$.morphTargetsCount,ae.numClippingPlanes=$.numClippingPlanes,ae.numIntersection=$.numClipIntersection,ae.vertexAlphas=$.vertexAlphas,ae.vertexTangents=$.vertexTangents,ae.toneMapping=$.toneMapping}function ml(C,$,ae,ne,ie){$.isScene!==!0&&($=st),Ze.resetTextureUnits();const De=$.fog,qe=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?$.environment:null,Le=z===null?T.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:vt.workingColorSpace,D=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,Y=O.get(ne.envMap||qe,D),re=ne.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ve=!!ae.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),_e=!!ae.morphAttributes.position,He=!!ae.morphAttributes.normal,at=!!ae.morphAttributes.color;let et=fr;ne.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(et=T.toneMapping);const lt=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Ft=lt!==void 0?lt.length:0,Ge=Be.get(ne),Kt=E.state.lights;if(Ke===!0&&(ze===!0||C!==X)){const Bt=C===X&&ne.id===U;oe.setState(ne,C,Bt)}let yt=!1,tt=!1;ne.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Kt.state.version||ie.isBatchedMesh&&Ge.batching===!1||!ie.isBatchedMesh&&Ge.batching===!0||ie.isBatchedMesh&&Ge.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&Ge.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&Ge.instancing===!1||!ie.isInstancedMesh&&Ge.instancing===!0||ie.isSkinnedMesh&&Ge.skinning===!1||!ie.isSkinnedMesh&&Ge.skinning===!0||ie.isInstancedMesh&&Ge.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&Ge.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&Ge.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&Ge.instancingMorph===!1&&ie.morphTexture!==null||Ge.envMap!==Y||ne.fog===!0&&Ge.fog!==De||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==oe.numPlanes||Ge.numIntersection!==oe.numIntersection)||Ge.vertexAlphas!==re||Ge.vertexTangents!==ve||Ge.morphTargets!==_e||Ge.morphNormals!==He||Ge.morphColors!==at||Ge.morphTargetsCount!==Ft||Ge.numLightProbeGrids!==ns(E.state.lightProbeGridArray)?yt=!0:(Ge.outputColorSpace!==Le||Ge.toneMapping!==et)&&(tt=!0):(yt=!0,Ge.__version=ne.version);let gt=Ge.currentProgram;(yt===!0||tt===!0)&&(gt=tt===!0?Ns(ne,$,ie,Le,et):ji(ne,$,ie),L&&ne.isNodeMaterial&&L.onUpdateProgram(ne,gt,Ge));let Un=!1,zn=!1,bi=!1;const Mt=gt.getUniforms(),dn=Ge.uniforms;if(Ne.useProgram(gt.program)&&(Un=!0,zn=!0,bi=!0),ne.id!==U&&(U=ne.id,zn=!0),Un||X!==C){Ne.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Mt.setValue(K,"projectionMatrix",C.projectionMatrix),Mt.setValue(K,"viewMatrix",C.matrixWorldInverse);const on=Mt.map.cameraPosition;on!==void 0&&on.setValue(K,ct.setFromMatrixPosition(C.matrixWorld)),xt.logarithmicDepthBuffer&&Mt.setValue(K,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Mt.setValue(K,"isOrthographic",C.isOrthographicCamera===!0),X!==C&&(X=C,zn=!0,bi=!0)}if(Ge.needsLights&&(Kt.state.sunShadowMap.length>0&&Mt.setValue(K,"sunShadowMap",Kt.state.sunShadowMap,Ze),Kt.state.directionalShadowMap.length>0&&Mt.setValue(K,"directionalShadowMap",Kt.state.directionalShadowMap,Ze),Kt.state.spotShadowMap.length>0&&Mt.setValue(K,"spotShadowMap",Kt.state.spotShadowMap,Ze),Kt.state.pointShadowMap.length>0&&Mt.setValue(K,"pointShadowMap",Kt.state.pointShadowMap,Ze)),ie.isSkinnedMesh){Mt.setOptional(K,ie,"bindMatrix"),Mt.setOptional(K,ie,"bindMatrixInverse");const Bt=ie.skeleton;Bt&&(Bt.boneTexture===null&&Bt.computeBoneTexture(),Mt.setValue(K,"boneTexture",Bt.boneTexture,Ze))}ie.isBatchedMesh&&(Mt.setOptional(K,ie,"batchingTexture"),Mt.setValue(K,"batchingTexture",ie._matricesTexture,Ze),Mt.setOptional(K,ie,"batchingIdTexture"),Mt.setValue(K,"batchingIdTexture",ie._indirectTexture,Ze),Mt.setOptional(K,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Mt.setValue(K,"batchingColorTexture",ie._colorsTexture,Ze));const Ai=ae.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&ce.update(ie,ae,gt),(zn||Ge.receiveShadow!==ie.receiveShadow)&&(Ge.receiveShadow=ie.receiveShadow,Mt.setValue(K,"receiveShadow",ie.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&$.environment!==null&&(dn.envMapIntensity.value=$.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=tA()),zn){if(Mt.setValue(K,"toneMappingExposure",T.toneMappingExposure),Ge.needsLights&&Ha(dn,bi),De&&ne.fog===!0&&Te.refreshFogUniforms(dn,De),Te.refreshMaterialUniforms(dn,ne,fe,se,E.state.transmissionRenderTarget[C.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){const Bt=y;let on=0;for(const er of E.state.lightProbeGridArray)er.texture!==null&&(Bt.textures[on]=er.texture,Bt.min[on]=er.boundingBox.min,Bt.max[on]=er.boundingBox.max,Bt.resolution[on]=er.resolution,on++);for(const er in Bt)Bt[er].length=on;dn.probesSH.value=Bt.textures,dn.probesMin.value=Bt.min,dn.probesMax.value=Bt.max,dn.probesResolution.value=Bt.resolution}Wc.upload(K,Ds(Ge),dn,Ze)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(Wc.upload(K,Ds(Ge),dn,Ze),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Mt.setValue(K,"center",ie.center),Mt.setValue(K,"modelViewMatrix",ie.modelViewMatrix),Mt.setValue(K,"normalMatrix",ie.normalMatrix),Mt.setValue(K,"modelMatrix",ie.matrixWorld),ne.uniformsGroups!==void 0){const Bt=ne.uniformsGroups;for(let on=0,er=Bt.length;on<er;on++){const W0=Bt[on];Q.update(W0,gt),Q.bind(W0,gt)}}return gt}function Ha(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.sunLights.needsUpdate=$,C.sunLightShadows.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function th(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,$,ae){const ne=Be.get(C);ne.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),Be.get(C.texture).__webglTexture=$,Be.get(C.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:ae,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){const ae=Be.get(C);ae.__webglFramebuffer=$,ae.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,ae=0){z=C,k=$,I=ae;let ne=null,ie=!1,De=!1;if(C){const Le=Be.get(C);if(Le.__useDefaultFramebuffer!==void 0){Ne.bindFramebuffer(K.FRAMEBUFFER,Le.__webglFramebuffer),R.copy(C.viewport),V.copy(C.scissor),te=C.scissorTest,Ne.viewport(R),Ne.scissor(V),Ne.setScissorTest(te),U=-1;return}else if(Le.__webglFramebuffer===void 0)Ze.setupRenderTarget(C);else if(Le.__hasExternalTextures)Ze.rebindTextures(C,Be.get(C.texture).__webglTexture,Be.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const re=C.depthTexture;if(Le.__boundDepthTexture!==re){if(re!==null&&Be.has(re)&&(C.width!==re.image.width||C.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(C)}}const D=C.texture;(D.isData3DTexture||D.isDataArrayTexture||D.isCompressedArrayTexture)&&(De=!0);const Y=Be.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Y[$])?ne=Y[$][ae]:ne=Y[$],ie=!0):C.samples>0&&Ze.useMultisampledRTT(C)===!1?ne=Be.get(C).__webglMultisampledFramebuffer:Array.isArray(Y)?ne=Y[ae]:ne=Y,R.copy(C.viewport),V.copy(C.scissor),te=C.scissorTest}else R.copy(Ue).multiplyScalar(fe).floor(),V.copy(Se).multiplyScalar(fe).floor(),te=Me;if(ae!==0&&(ne=H),Ne.bindFramebuffer(K.FRAMEBUFFER,ne)&&Ne.drawBuffers(C,ne),Ne.viewport(R),Ne.scissor(V),Ne.setScissorTest(te),ie){const Le=Be.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+$,Le.__webglTexture,ae)}else if(De){const Le=$;for(let D=0;D<C.textures.length;D++){const Y=Be.get(C.textures[D]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+D,Y.__webglTexture,ae,Le)}}else if(C!==null&&ae!==0){const Le=Be.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Le.__webglTexture,ae)}U=-1};function Ga(C){const $=Be.get(C);return($.__readFormat!==C.format||$.__readType!==C.type)&&($.__readFormat=C.format,$.__readType=C.type,$.__formatReadable=xt.textureFormatReadable(C.format),$.__typeReadable=xt.textureTypeReadable(C.type)),$}this.readRenderTargetPixels=function(C,$,ae,ne,ie,De,qe,Le=0){if(!(C&&C.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let D=Be.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(D=D[qe],Array.isArray(D)&&(D=D[0])),D){Ne.bindFramebuffer(K.FRAMEBUFFER,D);try{const Y=C.textures[Le],re=Y.format,ve=Y.type;C.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Le);const _e=Ga(Y);if(_e.__formatReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-ne&&ae>=0&&ae<=C.height-ie&&K.readPixels($,ae,ne,ie,Ee.convert(re),Ee.convert(ve),De)}finally{const Y=z!==null?Be.get(z).__webglFramebuffer:null;Ne.bindFramebuffer(K.FRAMEBUFFER,Y)}}},this.readRenderTargetPixelsAsync=async function(C,$,ae,ne,ie,De,qe,Le=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let D=Be.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(D=D[qe],Array.isArray(D)&&(D=D[0])),D)if($>=0&&$<=C.width-ne&&ae>=0&&ae<=C.height-ie){Ne.bindFramebuffer(K.FRAMEBUFFER,D);const Y=C.textures[Le],re=Y.format,ve=Y.type;C.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Le);const _e=Ga(Y);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const He=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,He),K.bufferData(K.PIXEL_PACK_BUFFER,De.byteLength,K.STREAM_READ),K.readPixels($,ae,ne,ie,Ee.convert(re),Ee.convert(ve),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null);const at=z!==null?Be.get(z).__webglFramebuffer:null;Ne.bindFramebuffer(K.FRAMEBUFFER,at);const et=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await rw(K,et,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,He),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,De),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(He),K.deleteSync(et),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,ae=0){const ne=Math.pow(2,-ae),ie=Math.floor(C.image.width*ne),De=Math.floor(C.image.height*ne),qe=$!==null?$.x:0,Le=$!==null?$.y:0;Ze.setTexture2D(C,0),K.copyTexSubImage2D(K.TEXTURE_2D,ae,0,0,qe,Le,ie,De),Ne.unbindTexture()},this.copyTextureToTexture=function(C,$,ae=null,ne=null,ie=0,De=0){let qe,Le,D,Y,re,ve,_e,He,at;const et=C.isCompressedTexture?C.mipmaps[De]:C.image;if(ae!==null)qe=ae.max.x-ae.min.x,Le=ae.max.y-ae.min.y,D=ae.isBox3?ae.max.z-ae.min.z:1,Y=ae.min.x,re=ae.min.y,ve=ae.isBox3?ae.min.z:0;else{const Mt=Math.pow(2,-ie);qe=Math.floor(et.width*Mt),Le=Math.floor(et.height*Mt),C.isDataArrayTexture?D=et.depth:C.isData3DTexture?D=Math.floor(et.depth*Mt):D=1,Y=0,re=0,ve=0}ne!==null?(_e=ne.x,He=ne.y,at=ne.z):(_e=0,He=0,at=0);const lt=Ee.convert($.format),Ft=Ee.convert($.type);let Ge;$.isData3DTexture?(Ze.setTexture3D($,0),Ge=K.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Ze.setTexture2DArray($,0),Ge=K.TEXTURE_2D_ARRAY):(Ze.setTexture2D($,0),Ge=K.TEXTURE_2D),Ne.activeTexture(K.TEXTURE0),Ne.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,$.flipY),Ne.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Ne.pixelStorei(K.UNPACK_ALIGNMENT,$.unpackAlignment);const Kt=Ne.getParameter(K.UNPACK_ROW_LENGTH),yt=Ne.getParameter(K.UNPACK_IMAGE_HEIGHT),tt=Ne.getParameter(K.UNPACK_SKIP_PIXELS),gt=Ne.getParameter(K.UNPACK_SKIP_ROWS),Un=Ne.getParameter(K.UNPACK_SKIP_IMAGES);Ne.pixelStorei(K.UNPACK_ROW_LENGTH,et.width),Ne.pixelStorei(K.UNPACK_IMAGE_HEIGHT,et.height),Ne.pixelStorei(K.UNPACK_SKIP_PIXELS,Y),Ne.pixelStorei(K.UNPACK_SKIP_ROWS,re),Ne.pixelStorei(K.UNPACK_SKIP_IMAGES,ve);const zn=C.isDataArrayTexture||C.isData3DTexture,bi=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){const Mt=Be.get(C),dn=Be.get($),Ai=Be.get(Mt.__renderTarget),Bt=Be.get(dn.__renderTarget);Ne.bindFramebuffer(K.READ_FRAMEBUFFER,Ai.__webglFramebuffer),Ne.bindFramebuffer(K.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let on=0;on<D;on++)zn&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Be.get(C).__webglTexture,ie,ve+on),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Be.get($).__webglTexture,De,at+on)),K.blitFramebuffer(Y,re,Y+qe,re+Le,_e,He,_e+qe,He+Le,K.DEPTH_BUFFER_BIT,K.NEAREST);Ne.bindFramebuffer(K.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(ie!==0||C.isRenderTargetTexture||Be.has(C)){const Mt=Be.get(C),dn=Be.get($);Ne.bindFramebuffer(K.READ_FRAMEBUFFER,b),Ne.bindFramebuffer(K.DRAW_FRAMEBUFFER,F);for(let Ai=0;Ai<D;Ai++)zn?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Mt.__webglTexture,ie,ve+Ai):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Mt.__webglTexture,ie),bi?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,dn.__webglTexture,De,at+Ai):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,dn.__webglTexture,De),ie!==0?K.blitFramebuffer(Y,re,Y+qe,re+Le,_e,He,_e+qe,He+Le,K.COLOR_BUFFER_BIT,K.NEAREST):bi?K.copyTexSubImage3D(Ge,De,_e,He,at+Ai,Y,re,qe,Le):K.copyTexSubImage2D(Ge,De,_e,He,Y,re,qe,Le);Ne.bindFramebuffer(K.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else bi?C.isDataTexture||C.isData3DTexture?K.texSubImage3D(Ge,De,_e,He,at,qe,Le,D,lt,Ft,et.data):$.isCompressedArrayTexture?K.compressedTexSubImage3D(Ge,De,_e,He,at,qe,Le,D,lt,et.data):K.texSubImage3D(Ge,De,_e,He,at,qe,Le,D,lt,Ft,et):C.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,De,_e,He,qe,Le,lt,Ft,et.data):C.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,De,_e,He,et.width,et.height,lt,et.data):K.texSubImage2D(K.TEXTURE_2D,De,_e,He,qe,Le,lt,Ft,et);Ne.pixelStorei(K.UNPACK_ROW_LENGTH,Kt),Ne.pixelStorei(K.UNPACK_IMAGE_HEIGHT,yt),Ne.pixelStorei(K.UNPACK_SKIP_PIXELS,tt),Ne.pixelStorei(K.UNPACK_SKIP_ROWS,gt),Ne.pixelStorei(K.UNPACK_SKIP_IMAGES,Un),De===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&K.generateMipmap(Ge),Ne.unbindTexture()},this.initRenderTarget=function(C){Be.get(C).__webglFramebuffer===void 0&&Ze.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ze.setTextureCube(C,0):C.isData3DTexture?Ze.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ze.setTexture2DArray(C,0):Ze.setTexture2D(C,0),Ne.unbindTexture()},this.resetState=function(){k=0,I=0,z=null,Ne.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}}const Xc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ba{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const iA=new z0(-1,1,1,-1,0,1);class rA extends Rt{constructor(){super(),this.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Je([0,2,0,0,2,0],2))}}const sA=new rA;class O0{constructor(e){this._mesh=new ht(sA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class X_ extends Ba{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof vn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=il.clone(e.uniforms),this.material=new vn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new O0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class uv extends Ba{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class aA extends Ba{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class oA{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Re);this._width=i.width,this._height=i.height,t=new Vn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Gn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new X_(Xc),this.copyPass.material.blending=xs,this.timer=new o2}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}uv!==void 0&&(a instanceof uv?i=!0:a instanceof aA&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const cc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class lA extends Ba{constructor(){super(),this.isOutputPass=!0,this.uniforms=il.clone(cc.uniforms),this.material=new P_({name:cc.name,uniforms:this.uniforms,vertexShader:cc.vertexShader,fragmentShader:cc.fragmentShader}),this._fsQuad=new O0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},vt.getTransfer(this._outputColorSpace)===Pt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===u0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===h0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===f0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ku?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===p0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===m0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===d0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class cA extends Ba{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new We}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const uA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Da extends Ba{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new We(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Vn(s,a,{type:Gn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Vn(s,a,{type:Gn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const m=new Vn(s,a,{type:Gn,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),s=Math.round(s/2),a=Math.round(a/2)}const o=uA;this.highPassUniforms=il.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new vn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Re(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=il.clone(Xc.uniforms),this.blendMaterial=new vn({uniforms:this.copyUniforms,vertexShader:Xc.vertexShader,fragmentShader:Xc.fragmentShader,premultipliedAlpha:!0,blending:Ti,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new We,this._oldClearAlpha=1,this._basic=new jn,this._fsQuad=new O0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Re(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Da.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Da.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new vn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new vn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Da.BlurDirectionX=new Re(1,0);Da.BlurDirectionY=new Re(0,1);function hA(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new Rt;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let m=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const h=[];for(let m=0;m<n.length;++m){const f=n[m].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=n[m].attributes.position.count}l.setIndex(h)}for(const u in s){const h=hv(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<h;++m){const f=[];for(let M=0;M<a[u].length;++M)f.push(a[u][M][m]);const g=hv(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function hv(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Wt(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let m=0,f=u.count;m<f;m++)for(let g=0;g<t;g++){const M=u.getComponent(m,g);o.setComponent(m+h,g,M)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function es(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const mn=44,ai=5,uc=mn*(ai+.62),fv=["Tannery Row","Glasshouse Hill","Crane Yards"],sl=3,fp=[[-3,2,60],[3,1,62],[-1,-4,60]],cf=[[-1,3,56,0],[-4,0,66,0],[3,4,54,1],[4,-1,68,1],[2,-3,58,2],[-3,-3,64,2]],uf=[0,5,66],fA=[[0,2],[2,-1],[-2,-1]];function ju(n,e){if(Math.hypot(n,e)<mn*1.05)return sl;let t=0,i=1/0;return fp.forEach(([r,s],a)=>{const o=Math.hypot(n-r*mn,e-s*mn);o<i&&(i=o,t=a)}),t}function dA(){const n=es(90417),e=[],t=[],i=[],r=[],s=[],a=[],o=[],l=[],c=[],u=[];let h={x:0,y:0,z:0,district:0},m={x:0,y:0,z:0,district:sl};const f=(v,d,p,x,y,w,E)=>{const _={x0:v-p/2,x1:v+p/2,z0:d-x/2,z1:d+x/2,base:y,top:w,hook:E};return t.push(_),_},g=(v,d,p)=>{const x=n(),y=v.top,w=n(),E=(_,S=0)=>i.push({kind:_,x:d,y,z:p,turn:S,district:v.district,tint:w});x<.24?(E("shed"),f(d,p,4.2,3.2,y,y+3,!1)):x<.44?(E("tank"),f(d,p,3.2,3.2,y,y+6.4,!1)):x<.7?(E("cooler"),f(d,p,3,2.2,y,y+1.7,!1)):x<.84?(E("stack"),f(d,p,1.4,1.4,y,y+4.2,!1)):(E("skylight"),f(d,p,4,2.8,y,y+1.1,!1))};for(let v=-ai;v<=ai;v+=1)for(let d=-ai;d<=ai;d+=1){const p=fp.findIndex(([z,U])=>z===d&&U===v),x=cf.findIndex(([z,U])=>z===d&&U===v),y=d===uf[0]&&v===uf[1],w=d===0&&v===0,E=p>=0||x>=0||y||w,_=d*mn+(E?0:(n()-.5)*5),S=v*mn+(E?0:(n()-.5)*5),P=w?34:E?30:22+n()*9,T=w?34:E?30:22+n()*9,N=Math.hypot(d,v);let L=38+n()*32+Math.max(0,3-N)*3,H="plain";p>=0&&(L=fp[p][2],H="generator"),x>=0&&(L=cf[x][2],H="coil"),y&&(L=uf[2],H="start"),w&&(L=64,H="beacon");const b=w?sl:ju(_,S),F=f(_,S,P,T,0,L,!0),k=w?0:b===1?n()<.7?1:2:b===2?n()<.65?2:0:n()<.7?0:2,I={col:d,row:v,x:_,z:S,w:P,d:T,top:L,district:b,use:H,solid:F,style:k,tint:n()};if(e.push(I),H==="generator")s.push({x:_,y:L,z:S,district:b}),f(_,S,5.4,3.4,L,L+3,!1),c.push({roof:I,count:2,late:!1}),i.push({kind:"mast",x:_+10,y:L,z:S-10,turn:0,district:b,tint:0});else if(H==="coil"){a.push({x:_,y:L,z:S,district:cf[x][3]}),o.push({x:_+11,y:L,z:S+11,district:b}),c.push({roof:I,count:x===0?1:2,late:!1});for(const[z,U]of[[-1,1],[1,-1]])g(I,_+z*5.2,S+U*5)}else if(H==="start")h={x:_,y:L,z:S+3,district:b},g(I,_-9,S+8),i.push({kind:"mast",x:_+11,y:L,z:S+11,turn:0,district:b,tint:.5});else if(H==="beacon"){const z=f(_,S,21,21,L,L+18,!0),U=f(_,S,12,12,z.top,z.top+16,!0);e.push({col:d,row:v,x:_,z:S,w:21,d:21,top:z.top,district:b,use:H,solid:z,style:0,tint:I.tint}),e.push({col:d,row:v,x:_,z:S,w:12,d:12,top:U.top,district:b,use:H,solid:U,style:0,tint:I.tint}),m={x:_,y:U.top,z:S,district:b},c.push({roof:I,count:3,late:!1})}else{const z=P/2-5,U=T/2-5,X=[[-1,-1],[1,1],[-1,1],[1,-1]],R=1+Math.floor(n()*3);for(let te=0;te<R;te+=1)g(I,_+X[te][0]*z*(.65+n()*.35),S+X[te][1]*U*(.65+n()*.35));const V=n();V<.24?r.push({x:_,y:L,z:S,district:b,gas:n()<.4}):V<.4?o.push({x:_,y:L,z:S,district:b}):V<.55?i.push({kind:"sign",x:_,y:L,z:S+T/2-1.6,turn:n()<.5?0:Math.PI,district:b,tint:n()}):V<.68&&i.push({kind:"mast",x:_,y:L,z:S,turn:0,district:b,tint:n()})}}for(const[v,d]of fA){const p=e.find(w=>w.col===v&&w.row===d);if(!p)continue;let x={x:p.x,z:p.z},y=-1;for(let w=0;w<49;w+=1){const E=p.x+(w%7/3-1)*(p.w/2-4),_=p.z+(Math.floor(w/7)/3-1)*(p.d/2-4);let S=9;for(const P of i)P.y===p.top&&(S=Math.min(S,Math.hypot(P.x-E,P.z-_)-(P.kind==="sign"?5:0)));for(const P of[...r,...o])P.y===p.top&&(S=Math.min(S,Math.hypot(P.x-E,P.z-_)));S>y+.2&&(y=S,x={x:E,z:_})}u.push({x:x.x,y:p.top,z:x.z,district:p.district}),f(x.x,x.z,1.7,1.7,p.top,p.top+1.5,!1),c.push({roof:p,count:1,late:!0})}const M=e.filter(v=>v.use!=="beacon");for(const v of M){if(Math.hypot(v.x-h.x,v.z-h.z)<mn*.9)continue;const d=M.find(x=>n()<.5?x.col===v.col+1&&x.row===v.row:x.col===v.col&&x.row===v.row+1);if(!d||n()<.56)continue;const p=(v.top+d.top)/2+3+n()*9;l.push({x:(v.x+d.x)/2+(n()-.5)*6,y:p,z:(v.z+d.z)/2+(n()-.5)*6,district:v.district})}return{roofs:e,solids:t,props:i,drafts:r,generators:s,coils:a,cells:o,start:h,beacon:m,guarded:c,winches:u,moorings:l}}class pA{constructor(e){this.solids=e}floor(e,t,i,r=.25){let s=0;for(const a of this.solids)a.top<=i+.45&&a.top>s&&e>a.x0-r&&e<a.x1+r&&t>a.z0-r&&t<a.z1+r&&(s=a.top);return s}push(e,t,i,r=1.7){let s=null;for(const a of this.solids){if(i>=a.top-.45||i+r<=a.base)continue;const o=e.x-(a.x0-t),l=a.x1+t-e.x,c=e.z-(a.z0-t),u=a.z1+t-e.z;if(o<=0||l<=0||c<=0||u<=0)continue;const h=Math.min(o,l,c,u);h===o?(e.x-=o,s={solid:a,nx:-1,nz:0}):h===l?(e.x+=l,s={solid:a,nx:1,nz:0}):h===c?(e.z-=c,s={solid:a,nx:0,nz:-1}):(e.z+=u,s={solid:a,nx:0,nz:1})}return s}sight(e,t,i=null,r=0){const s=t.x-e.x,a=t.y-e.y,o=t.z-e.z;let l=1;for(const c of this.solids){if(c===i)continue;let u=0,h=l;const m=(f,g,M,v)=>{if(Math.abs(g)<1e-6){(f<M||f>v)&&(h=-1);return}const d=(M-f)/g,p=(v-f)/g;u=Math.max(u,Math.min(d,p)),h=Math.min(h,Math.max(d,p))};m(e.x,s,c.x0-r,c.x1+r),h>=u&&m(e.z,o,c.z0-r,c.z1+r),h>=u&&m(e.y,a,c.base,c.top+r),h>=u&&u<l&&(l=u)}return l}ledge(e,t,i,r){let s=null,a=.62;for(const o of this.solids)if(!(!o.hook||o.top<e.y-7||o.top>e.y+r)&&!(e.x>o.x0-.2&&e.x<o.x1+.2&&e.z>o.z0-.2&&e.z<o.z1+.2)&&!(e.x<o.x0-r||e.x>o.x1+r||e.z<o.z0-r||e.z>o.z1+r))for(let l=10;l<=r+6;l+=6){const c=t.x+i.x*l,u=t.z+i.z*l;let h=Math.min(o.x1,Math.max(o.x0,c)),m=Math.min(o.z1,Math.max(o.z0,u));const f=e.x<o.x0?o.x0:e.x>o.x1?o.x1:null,g=e.z<o.z0?o.z0:e.z>o.z1?o.z1:null;f!==null&&(g===null||Math.abs(e.x-f)>Math.abs(e.z-g))?h=f:g!==null&&(m=g);const M=h-e.x,v=o.top-e.y,d=m-e.z,p=Math.hypot(M,v,d);if(p>r||p<5)continue;const x=h-t.x,y=o.top-t.y,w=m-t.z,E=Math.hypot(x,w)||1,_=Math.hypot(i.x,i.z)||.001,S=Math.acos(Math.max(-1,Math.min(1,(x*i.x+w*i.z)/(E*_)))),P=Math.abs(Math.atan2(y,E)-Math.atan2(i.y,_)),T=S+P*.45+p*.002;if(T>=a)continue;const N={x:e.x,y:e.y+1.2,z:e.z},L={x:h,y:o.top+.3,z:m};this.sight(N,L,o)<.995||(a=T,s={point:{x:h,y:o.top,z:m},solid:o})}return s}}function xn(n,e){const t=new T_(n);return t.wrapS=jo,t.wrapT=jo,e&&(t.colorSpace=ri),t.anisotropy=8,t}function _n(n){return n.getContext("2d")}const Zt=n=>{const e=Math.max(0,Math.min(255,Math.round(n)));return`rgb(${e}, ${e}, ${e})`};function Is(n,e,t,i,r=0){const s=es(t);for(let a=0;a<90;a+=1){const o=s()*e,l=s()*e,c=e*(.03+s()*.13),u=s()<r?"255, 240, 220":"6, 10, 14";for(const h of[-e,0,e])for(const m of[-e,0,e]){if(o+h+c<0||o+h-c>e||l+m+c<0||l+m-c>e)continue;const f=n.createRadialGradient(o+h,l+m,0,o+h,l+m,c);f.addColorStop(0,`rgba(${u}, ${(i*(.3+s()*.7)).toFixed(3)})`),f.addColorStop(1,`rgba(${u}, 0)`),n.fillStyle=f,n.fillRect(o+h-c,l+m-c,c*2,c*2)}}for(let a=0;a<e*14;a+=1)n.fillStyle=s()<.5?`rgba(0, 0, 0, ${i*.55})`:`rgba(255, 255, 255, ${i*.3})`,n.fillRect(s()*e,s()*e,1+s()*1.6,1+s()*1.6)}function hf(n,e,t){const r=es(t),s=n.canvas2d(1024,1024),a=n.canvas2d(1024,1024),o=n.canvas2d(1024,1024),l=n.canvas2d(1024,1024),c=_n(s),u=_n(a),h=_n(o),m=_n(l);if(c.fillStyle=e===0?"#8a5e4c":e===1?"#4d7a78":"#8b8c84",c.fillRect(0,0,1024,1024),u.fillStyle=Zt(150),u.fillRect(0,0,1024,1024),h.fillStyle="#000000",h.fillRect(0,0,1024,1024),m.fillStyle=Zt(e===1?120:225),m.fillRect(0,0,1024,1024),e===0)for(let g=0;g<1024;g+=8){for(let M=g/8%2===0?0:-10;M<1024;M+=20){const v=r();c.fillStyle=`rgba(${v<.5?"40, 14, 10":"210, 150, 120"}, ${(r()*.22).toFixed(3)})`,c.fillRect(M,g,19,7),u.fillStyle=Zt(150+v*30),u.fillRect(M,g,19,7)}u.fillStyle=Zt(100),u.fillRect(0,g+7,1024,1)}Is(c,1024,t+3,.16,.25);const f=1024/8;for(let g=0;g<8;g+=1){const M=e===1?"rgba(180, 108, 62, 0.9)":e===0?"rgba(206, 188, 160, 0.55)":"rgba(46, 52, 54, 0.55)";c.fillStyle=M,c.fillRect(0,g*f,1024,e===0?7:10),u.fillStyle=Zt(e===2?70:230),u.fillRect(0,g*f,1024,e===0?7:10);for(let v=0;v<8;v+=1){const d=e===1?8:e===0?34:22,p=v*f+d,x=g*f+(e===1?14:28),y=f-d*2,w=f-(e===1?20:50);c.fillStyle=e===0?"#cdbb9c":e===1?"#a8693f":"#55595a",c.fillRect(p-5,x-5,y+10,w+12),u.fillStyle=Zt(225),u.fillRect(p-5,x-5,y+10,w+12);const E=c.createLinearGradient(p,x,p+y,x+w);if(E.addColorStop(0,"#16292f"),E.addColorStop(.5,"#0b161b"),E.addColorStop(1,"#1d3a40"),c.fillStyle=E,c.fillRect(p,x,y,w),u.fillStyle=Zt(40),u.fillRect(p,x,y,w),m.fillStyle=Zt(45),m.fillRect(p,x,y,w),r()<.62){const P=["255, 190, 104","255, 214, 150","255, 168, 92","190, 236, 224"][Math.floor(r()*4)],T=.45+r()*.55,N=h.createLinearGradient(p,x,p,x+w);N.addColorStop(0,`rgba(${P}, ${T.toFixed(2)})`),N.addColorStop(1,`rgba(${P}, ${(T*.45).toFixed(2)})`),h.fillStyle=N,h.fillRect(p,x,y,w),h.fillStyle="rgba(0, 0, 0, 0.7)";const L=r();L<.35?h.fillRect(p,x,y,w*(.2+r()*.4)):L<.6&&(h.fillRect(p,x,y*.22,w),h.fillRect(p+y*.78,x,y*.22,w))}c.fillStyle=e===0?"#cdbb9c":e===1?"#7c4c30":"#3c4244",h.fillStyle="#000000",u.fillStyle=Zt(170);const _=e===1?[[p+y/3-1,x,3,w],[p+y*2/3-1,x,3,w]]:[[p+y/2-2,x,4,w],[p,x+w*.45,y,4]];for(const[P,T,N,L]of _)c.fillRect(P,T,N,L),h.fillRect(P,T,N,L),u.fillRect(P,T,N,L);const S=c.createLinearGradient(0,x+w,0,x+w+26);S.addColorStop(0,"rgba(8, 12, 14, 0.4)"),S.addColorStop(1,"rgba(8, 12, 14, 0)"),c.fillStyle=S,c.fillRect(p,x+w+7,y,20)}}return{map:xn(s,!0),bump:xn(a,!1),glow:xn(o,!0),rough:xn(l,!1)}}function mA(n,e){const i=es(77+e*31),r=n.canvas2d(1024,1024),s=n.canvas2d(1024,1024),a=n.canvas2d(1024,1024),o=_n(r),l=_n(s),c=_n(a);o.fillStyle=e===0?"#565f60":e===1?"#77786f":"#6f736c",o.fillRect(0,0,1024,1024),l.fillStyle=Zt(128),l.fillRect(0,0,1024,1024),c.fillStyle=Zt(e===0?205:232),c.fillRect(0,0,1024,1024);const u=(m,f,g)=>{for(let M=0;M<m;M+=1){const v=i()*1024,d=i()*1024,p=i(),x=f*(.6+i()*.8);o.fillStyle=p<.5?`rgba(20, 28, 32, ${g})`:`rgba(206, 206, 190, ${g*.7})`,o.fillRect(v,d,x,x),l.fillStyle=Zt(85+p*110),l.fillRect(v,d,x,x)}};if(e===0){u(11e3,2,.16);const m=1024/12;for(let f=0;f<12;f+=1){const g=f*m,M=i();o.fillStyle=`rgba(${M<.5?"18, 26, 30":"176, 184, 176"}, ${(.05+i()*.1).toFixed(3)})`,o.fillRect(g,0,m,1024),o.fillStyle="rgba(14, 20, 23, 0.75)",o.fillRect(g,0,5,1024),l.fillStyle=Zt(205),l.fillRect(g,0,6,1024),c.fillStyle=Zt(95),c.fillRect(g,0,6,1024);const v=i()*1024;o.fillRect(g,v,m,5),l.fillRect(g,v,m,6)}for(let f=0;f<9;f+=1){const g=40+i()*90,M=40+i()*90,v=i()*(1024-g),d=i()*(1024-M),p=i()<.35;o.fillStyle=p?"rgba(188, 198, 196, 0.6)":"rgba(30, 38, 42, 0.7)",o.fillRect(v,d,g,M),l.fillStyle=Zt(165),l.fillRect(v,d,g,M),c.fillStyle=Zt(p?110:170),c.fillRect(v,d,g,M),o.strokeStyle="rgba(12, 17, 20, 0.7)",o.lineWidth=4,o.strokeRect(v,d,g,M)}}else if(e===1){for(let f=0;f<20;f+=1)for(let g=0;g<20;g+=1){const M=i();o.fillStyle=M<.1?"rgba(150, 92, 66, 0.42)":M<.5?`rgba(24, 32, 36, ${(i()*.3).toFixed(3)})`:`rgba(226, 220, 200, ${(i()*.16).toFixed(3)})`,o.fillRect(g*51.2+2,f*51.2+2,51.2-4,51.2-4),l.fillStyle=Zt(140+M*50),l.fillRect(g*51.2+3,f*51.2+3,51.2-6,51.2-6),c.fillStyle=Zt(180+i()*60),c.fillRect(g*51.2+2,f*51.2+2,51.2-4,51.2-4)}for(let f=0;f<=20;f+=1)o.fillStyle="rgba(18, 24, 26, 0.6)",o.fillRect(f*51.2-2,0,4,1024),o.fillRect(0,f*51.2-2,1024,4);u(6e3,2,.14)}else{u(26e3,3.4,.3);for(let m=0;m<1024;m+=16)o.fillStyle=i()<.5?"#6d5a42":"#7d6a4e",o.fillRect(1024*.2,m,96,11),l.fillStyle=Zt(225),l.fillRect(1024*.2,m,96,11),c.fillStyle=Zt(150),c.fillRect(1024*.2,m,96,11)}Is(o,1024,78+e,.17,.2);const h=e===2?4:6;for(let m=0;m<h;m+=1){const f=i()*1024,g=i()*1024;for(let M=0;M<9;M+=1){const v=f+(i()-.5)*190,d=g+(i()-.5)*110,p=18+i()*62;for(const x of[-1024,0,1024])for(const y of[-1024,0,1024]){if(v+x+p<0||v+x-p>1024||d+y+p<0||d+y-p>1024)continue;const w=(E,_,S)=>{const P=E.createRadialGradient(v+x,d+y,0,v+x,d+y,p);P.addColorStop(0,`rgba(${_}, ${S})`),P.addColorStop(.35,`rgba(${_}, ${S*.8})`),P.addColorStop(.7,`rgba(${_}, ${S*.3})`),P.addColorStop(1,`rgba(${_}, 0)`),E.fillStyle=P,E.fillRect(v+x-p,d+y-p,p*2,p*2)};w(o,"17, 27, 31",.42),w(l,"150, 150, 150",.5),w(c,"74, 74, 74",.6)}}}return{map:xn(r,!0),bump:xn(s,!1),rough:xn(a,!1)}}let hc=null;function ts(n){if(hc)return hc;const e=256,t=es(12),i=n.canvas2d(e,e),r=n.canvas2d(e,e),s=_n(i),a=_n(r);s.fillStyle="#d6d3cb",s.fillRect(0,0,e,e);for(let o=0;o<e;o+=1){const l=.5+.5*Math.sin(o/e*Math.PI*16);a.fillStyle=Zt(90+l*120),a.fillRect(o,0,1,e),s.fillStyle=`rgba(20, 26, 30, ${(.22*(1-l)).toFixed(3)})`,s.fillRect(o,0,1,e)}for(let o=0;o<70;o+=1){s.strokeStyle=`rgba(${t()<.5?"255, 250, 240":"40, 30, 26"}, ${(t()*.3).toFixed(3)})`,s.lineWidth=.6+t(),s.beginPath();const l=t()*e,c=t()*e;s.moveTo(l,c),s.lineTo(l+(t()-.5)*60,c+(t()-.5)*24),s.stroke()}return Is(s,e,13,.14,.2),hc={map:xn(i,!0),bump:xn(r,!1)},hc}let fc=null;function eh(n){if(fc)return fc;const e=128,t=n.canvas2d(e,e),i=n.canvas2d(e,e),r=_n(t),s=_n(i);r.fillStyle="#ece8e0",r.fillRect(0,0,e,e),s.fillStyle=Zt(128),s.fillRect(0,0,e,e);for(let a=0;a<e;a+=4)r.fillStyle="rgba(40, 40, 46, 0.13)",r.fillRect(a,0,1.5,e),r.fillRect(0,a,e,1.5),s.fillStyle="rgba(20, 20, 20, 0.5)",s.fillRect(a,0,1.5,e),s.fillRect(0,a,e,1.5);return Is(r,e,41,.08,.3),fc={map:xn(t,!0),bump:xn(i,!1)},fc}function gA(n){const t=n.canvas2d(256,256),i=_n(t);for(let r=0;r<8;r+=1){i.fillStyle=r%2===0?"#ef6a45":"#f6ead2",i.fillRect(r*256/8,0,256/8,256),i.fillStyle="rgba(60, 30, 24, 0.55)";for(let s=0;s<256;s+=8)i.fillRect(r*256/8,s,1.5,5)}return Is(i,256,5,.06,.4),xn(t,!0)}function vA(n){const t=n.canvas2d(512,512),i=n.canvas2d(512,512),r=_n(t),s=_n(i);r.fillStyle="#2f3b40",r.fillRect(0,0,512,512),r.fillStyle="#5a6260",r.fillRect(64,64,384,384),r.fillStyle="#c9b98a";for(let a=0;a<512;a+=32)r.fillRect(a,0,16,3),r.fillRect(0,a,3,16),r.fillRect(a,509,16,3),r.fillRect(509,a,3,16);Is(r,512,9,.2,.1),s.fillStyle="#000000",s.fillRect(0,0,512,512);for(let a=0;a<4;a+=1)for(const[o,l]of[[64+a*128,52],[64+a*128,460],[52,64+a*128],[460,64+a*128]]){const c=s.createRadialGradient(o,l,0,o,l,62);c.addColorStop(0,"rgba(255, 214, 150, 1)"),c.addColorStop(.12,"rgba(255, 176, 96, 0.7)"),c.addColorStop(1,"rgba(255, 150, 70, 0)"),s.fillStyle=c,s.fillRect(o-62,l-62,124,124)}return{map:xn(t,!0),glow:xn(i,!0)}}function xA(n){const t=n.canvas2d(256,256),i=_n(t),r=i.createImageData(256,256);for(let s=0;s<256;s+=1)for(let a=0;a<256;a+=1){const o=a/256*Math.PI*2,l=s/256*Math.PI*2,c=Math.sin(o*3+Math.sin(l*2)*1.4)+Math.sin(l*5+Math.sin(o*2)*1.8)*.8+Math.sin(o*7-l*6)*.4,u=Math.max(0,Math.min(255,128+c*44)),h=(s*256+a)*4;r.data[h]=u,r.data[h+1]=u,r.data[h+2]=u,r.data[h+3]=255}return i.putImageData(r,0,0),xn(t,!1)}function _A(n){const e=n.canvas2d(512,512),t=_n(e);return[["PELL & DAUGHTERS","#12393d","#ffd08a"],["QUAY LAUNDRY","#6e2f22","#ffe9c8"],["TALLOW TEA","#d8c69c","#7a2f20"],["NIGHT FERRY","#0f2630","#8ff0dc"]].forEach(([r,s,a],o)=>{t.fillStyle=s,t.fillRect(0,o*128,512,128),t.strokeStyle=a,t.lineWidth=5,t.strokeRect(10,o*128+10,492,108),t.fillStyle=a,t.font="800 50px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillText(r,256,o*128+66,460)}),Is(t,512,61,.07,.1),xn(e,!0)}function q_(n){const e=n.canvas2d(128,128),t=_n(e),i=t.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.25,"rgba(255, 255, 255, 0.4)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,128,128),xn(e,!0)}const Y_=-40,yA=420;function dv(n,e,t){return{value:new kt(n,e,Y_,t)}}function dc(n,e,t){const i={value:t};n.onBeforeCompile=r=>{r.uniforms.uWave=e,r.uniforms.uDim=i,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSpot;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSpot = position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSpot;
uniform vec4 uWave;
uniform float uDim;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  vec3 waveCell = floor(vSpot / vec3(3.0, 3.5, 3.0));
  float waveLate = fract(sin(dot(waveCell, vec3(12.9, 78.2, 37.7))) * 4375.5) * 26.0;
  float waveGap = uWave.z - distance(vSpot.xz, uWave.xy) - waveLate;
  float waveOn = smoothstep(0.0, 5.0, waveGap);
  totalEmissiveRadiance *= mix(uDim, 1.0, waveOn) + waveOn * uWave.w * exp(-waveGap * 0.09);`)}}class Tt{constructor(){this.pieces=[]}add(e,t,i,r,s,a=0,o=0,l=0){const c=e.index?e.toNonIndexed():e.clone();c.applyMatrix4(new bt().compose(new B(t,i,r),new Ps().setFromEuler(new Bi(a,o,l)),new B(1,1,1)));const u=new We(s),h=c.attributes.position.count,m=new Float32Array(h*3);for(let f=0;f<h;f+=1)m[f*3]=u.r,m[f*3+1]=u.g,m[f*3+2]=u.b;c.setAttribute("color",new Wt(m,3)),this.pieces.push(c)}build(e,t=!0){const i=new ht(this.pieces.length>0?hA(this.pieces):new Rt,e);return i.castShadow=t,i.receiveShadow=!0,this.pieces=[],i}}class pv{constructor(){this.batches=new Map}add(e,t,i,r,s,a=0,o=0,l=0){const c=mn*2.75,u=Math.floor((t+c*2)/c)*10+Math.floor((r+c*2)/c);let h=this.batches.get(u);h||(h=new Tt,this.batches.set(u,h)),h.add(e,t,i,r,s,a,o,l)}build(e,t){for(const i of this.batches.values())e.add(i.build(t))}}function MA(n,e,t,i,r,s,a){const o=[],l=[],c=[],u=(g,M,v,d,p,x,y)=>{const w=y/i,E=e/r,_=[[g,0,M,0,0],[v,0,d,w,0],[v,e,d,w,E],[g,0,M,0,0],[v,e,d,w,E],[g,e,M,0,E]];for(const[S,P,T,N,L]of _)o.push(S,P,T),l.push(p,0,x),c.push(N+s,L+a)},h=n/2,m=t/2;u(-h,m,h,m,0,1,n),u(h,-m,-h,-m,0,-1,n),u(h,m,h,-m,1,0,t),u(-h,-m,-h,m,-1,0,t);const f=new Rt;return f.setAttribute("position",new Je(o,3)),f.setAttribute("normal",new Je(l,3)),f.setAttribute("uv",new Je(c,2)),f}function SA(n,e,t,i,r,s){const o=i+s*(r+.75);for(let l=0;l<5;l+=1){const c=t-2.9-l*3.5;if(c<8)return;n.add(new ke(5,.1,1.4),e,c,o,3814192),n.add(new ke(5,.07,.07),e,c+1,o+s*.68,3814192),n.add(new ke(5,.05,.05),e,c+.5,o+s*.68,3814192);for(let u=0;u<6;u+=1)n.add(new ke(.06,1,.06),e-2.5+u,c+.5,o+s*.68,3814192);l<4&&n.add(new ke(.7,.08,4.6),e+(l%2===0?.4:-.4),c-1.75,o,4865848,(l%2===0?1:-1)*.86,Math.PI/2)}}function wA(n,e,t,i,r,s,a,o,l,c){if(i==="beacon")return;const u=r+(t()<.5?1:-1)*(o/2-1.1),h=a+(t()<.5?1:-1)*(l/2-1.1),m=c===1?11561536:8360072;n.add(new Ve(.11,.11,l-4,8),u,s+.22,a,m,Math.PI/2),n.add(new Ve(.07,.07,o-4,8),r,s+.18,h,6056552,0,0,Math.PI/2);for(let g=-2;g<=2;g+=1)n.add(new ke(.34,.16,.16),u,s+.08,a+g*(l-5)/4,3884098);const f=3+Math.floor(t()*4);for(let g=0;g<f;g+=1){const M=t()<.5,v=t()<.5?1:-1,d=M?r+v*(o/2-1.9-t()):r+(t()-.5)*(o-6),p=M?a+(t()-.5)*(l-6):a+v*(l/2-1.9-t()),x=t();if(x<.24)n.add(new Ve(.17,.19,.5,10),d,s+.25,p,9214613),n.add(new Hi(.34,.22,10),d,s+.64,p,5859434);else if(x<.44){n.add(new Ve(.03,.04,3,5),d,s+1.5,p,12042426);for(let y=0;y<4;y+=1)n.add(new ke(1.3-y*.24,.035,.035),d,s+2.9-y*.24,p,12042426,0,t()*.2+g)}else if(x<.6){n.add(new ke(1.7,.36,.6),d,s+.18,p,9068350,0,g);for(let y=0;y<4;y+=1)e.add(new I0(.2+t()*.1,0),d+Math.cos(g)*(y-1.5)*.38,s+.46,p-Math.sin(g)*(y-1.5)*.38,y%2===0?5212764:7053418)}else if(x<.76)n.add(new ke(.7,.45,.5),d,s+.22,p,10123856,0,g*1.3),n.add(new Ve(.17,.13,.3,10),d+.7,s+.15,p+.2,11121840);else if(x<.9)e.add(new ke(.62,.05,1),d,s+.36,p,g%2===0?14707272:4165514,.3,g),n.add(new ke(.7,.05,.05),d,s+.18,p,9072460,0,g);else{for(const y of[-1,1])n.add(new Ve(.42,.42,.06,14),d,s+.42,p+y*.2,10123856,Math.PI/2);n.add(new Ve(.24,.24,.36,12),d,s+.42,p,2831158,Math.PI/2)}}}const mv=[16777215,14203040,12560284,15125940,11056304],EA=new We(16758123);function TA(n,e,t){const i=es(5150),r=[0,0,0,0],s=[0,0,0,0],a=[0,1,2].map(b=>{const F=t.generators.find(k=>k.district===b)??t.generators[0];return dv(F.x,F.z,n.reducedMotion?0:1.1)});a.push(dv(t.beacon.x,t.beacon.z,n.reducedMotion?0:1.1));const o=[],l=[hf(n,0,301),hf(n,1,302),hf(n,2,303)],c=[0,1,2].map(b=>mA(n,b)),u=c[2],h=ts(n),m=[0,1,2,3].map(()=>l.map(()=>new Tt)),f=[new Tt,new Tt,new Tt],g=new pv,M=[0,1,2,3].map(()=>new Tt),v=new Tt,d=new pv;for(const b of t.roofs){const{w:F,d:k,x:I,z}=b,U=b.solid.base,X=b.top-U,R=Math.floor(i()*8)/8,V=new We(mv[Math.floor(b.tint*mv.length)]);m[b.district][b.style].add(MA(F,X,k,24,28,R,-(X/28)),I,U,z,V);const te=new xi(F,k).rotateX(-Math.PI/2),Z=te.attributes.uv,ee=i(),ue=i();for(let ye=0;ye<Z.count;ye+=1)Z.setXY(ye,Z.getX(ye)*F/14+ee,Z.getY(ye)*k/14+ue);f[b.use==="start"?1:b.use==="plain"?Math.floor(i()*3):b.use==="coil"?0:1].add(te,I,b.top+.01,z,new We(16777215).lerp(V,.35));const se=b.use==="beacon"?14267530:b.style===1?12089936:12171176;if(d.add(new ke(F+.9,.7,.8),I,b.top-.05,z+k/2,se),d.add(new ke(F+.9,.7,.8),I,b.top-.05,z-k/2,se),d.add(new ke(.8,.7,k-.7),I+F/2,b.top-.05,z,se),d.add(new ke(.8,.7,k-.7),I-F/2,b.top-.05,z,se),b.style!==1)for(const[ye,$e]of[[-1,-1],[1,-1],[-1,1],[1,1]])d.add(new ke(1.3,X-.6,1.3),I+ye*F/2,U+X/2-.4,z+$e*k/2,new We(se).multiplyScalar(.62));const fe=new We(se).multiplyScalar(.78);for(const ye of[-1,1])d.add(new ke(F+1.5,.35,.9),I,b.top-.62,z+ye*k/2,fe),d.add(new ke(.9,.35,k+1.5),I+ye*F/2,b.top-.62,z,fe);if(b.style===0&&b.use!=="beacon"&&i()<.5&&SA(g,I+(Math.floor(i()*3)-1)*6,b.top,z,k/2,i()<.5?1:-1),b.style!==1)for(let ye=0;ye<2;ye+=1){if(i()<.35)continue;const $e=i()<.5?1:-1,Ue=Math.floor(i()*Math.floor(F/3-1)),Se=1+Math.floor(i()*6);v.add(new xi(1.25,1.9),I-$e*F/2+$e*(Ue*3+1.5),b.top-Se*3.5-1.85,z+$e*(k/2+.03),[16757854,16752708,16764810][Math.floor(i()*3)],0,$e>0?0:Math.PI)}wA(g,d,i,b.use,I,b.top,z,F,k,b.style)}m.forEach((b,F)=>b.forEach((k,I)=>{const z=l[I],U=new ft({map:z.map,bumpMap:z.bump,bumpScale:2.2,roughnessMap:z.rough,roughness:1,metalness:I===1?.35:.06,emissiveMap:z.glow,emissive:16777215,emissiveIntensity:1.35,vertexColors:!0});dc(U,a[F],.011),e.add(k.build(U))})),f.forEach((b,F)=>{const k=c[F];e.add(b.build(new ft({map:k.map,bumpMap:k.bump,bumpScale:F===1?1.5:1.1,roughnessMap:k.rough,roughness:1,metalness:.06,envMapIntensity:.9,vertexColors:!0}),!1))});const p=new ft({color:3811868,map:h.map,emissive:16757854,emissiveMap:h.map,emissiveIntensity:.9,roughness:.5,vertexColors:!0});e.add(v.build(p,!1));const x=new ft({map:h.map,bumpMap:h.bump,bumpScale:.5,roughness:.62,metalness:.3,vertexColors:!0}),y=[0,1,2,3].map(()=>new Tt);for(const b of t.props){const{x:F,y:k,z:I}=b;if(b.kind!=="sign"&&o.push({x:F,y:k,z:I,wide:b.kind==="shed"?7:b.kind==="skylight"?6.4:b.kind==="cooler"?4.8:b.kind==="tank"?5.6:3,deep:b.kind==="shed"?5.6:b.kind==="skylight"?5:b.kind==="cooler"?3.6:b.kind==="tank"?5.6:3}),b.kind==="shed")g.add(new ke(4,2.8,3),F,k+1.4,I,b.tint<.5?10250832:9081740),g.add(new ke(4.6,.25,3.6),F,k+2.9,I,3951437),g.add(new ke(1.1,2.1,.12),F+.6,k+1.05,I+1.52,3040356),M[b.district].add(new ke(.5,.22,.16),F+.6,k+2.4,I+1.56,16777215);else if(b.kind==="tank"){for(const[z,U]of[[-1,-1],[1,-1],[-1,1],[1,1]])g.add(new Ve(.1,.12,2.4,6),F+z,k+1.2,I+U,3424319);g.add(new Ve(1.6,1.7,3.2,18),F,k+3.9,I,b.tint<.5?10842444:6259840),g.add(new Hi(1.85,1.1,18),F,k+6,I,4938328);for(const z of[2.8,3.9,5])g.add(new un(1.68,.06,5,20),F,k+z,I,3095098,Math.PI/2)}else if(b.kind==="cooler")g.add(new ke(2.8,1.4,2),F,k+.85,I,10465450),g.add(new Ve(.62,.62,.2,14),F-.65,k+1.62,I,2568239),g.add(new Ve(.62,.62,.2,14),F+.65,k+1.62,I,2568239),g.add(new Ve(.16,.16,3,8),F+2.4,k+.3,I,11561536,0,0,Math.PI/2);else if(b.kind==="stack")g.add(new ke(1.3,3.4,1.3),F,k+1.7,I,9592906),g.add(new ke(1.6,.3,1.6),F,k+3.5,I,12365460),g.add(new Ve(.28,.36,.7,10),F-.3,k+3.95,I,11561536),g.add(new Ve(.28,.36,.6,10),F+.32,k+3.9,I,11561536);else if(b.kind==="skylight")g.add(new ke(4,.6,2.8),F,k+.3,I,12167562),M[b.district].add(new Ve(.2,1.7,.7,4,1),F,k+.85,I,16777215,0,Math.PI/4);else if(b.kind==="mast"){const z=11+b.tint*5;for(let U=0;U<3;U+=1){const X=U/3*Math.PI*2;g.add(new Ve(.05,.08,z,5),F+Math.cos(X)*.5,k+z/2,I+Math.sin(X)*.5,12866863)}for(let U=1;U<z;U+=1.4)g.add(new un(.5,.035,4,3),F,k+U,I,U%2.8<1.4?15327176:12866863,Math.PI/2);M[b.district].add(new St(.28,10,8),F,k+z+.2,I,16777215)}else{const z=new xi(13,3.3),U=z.attributes.uv,X=Math.floor(b.tint*4);for(let R=0;R<U.count;R+=1)U.setY(R,(U.getY(R)+X)/4);y[b.district].add(z,F,k+4.2,I+.12,16777215),y[b.district].add(z,F,k+4.2,I-.12,16777215,0,Math.PI),g.add(new ke(13.4,3.7,.18),F,k+4.2,I,3621962);for(const R of[-5,0,5])g.add(new Ve(.09,.09,3,6),F+R,k+1.4,I,3095098),g.add(new Ve(.06,.06,4.2,6),F+R,k+1.8,I-1.4,3095098,-.75)}}for(const b of t.drafts){g.add(new Ve(2.1,2.4,.8,24,1,!0),b.x,b.y+.4,b.z,b.gas?13072964:8361873),g.add(new un(2.1,.16,8,28),b.x,b.y+.8,b.z,b.gas?14721128:12044480,Math.PI/2);for(let F=0;F<6;F+=1)g.add(new ke(4,.08,.12),b.x,b.y+.72,b.z,2765876,0,F/6*Math.PI)}for(let b=0;b<t.roofs.length;b+=1){const F=t.roofs[b],k=t.roofs[b+1];if(!k||F.row!==k.row||k.col!==F.col+1||i()<.55||F.use==="beacon"||k.use==="beacon")continue;const I=new B(F.x+F.w/2,F.top-.4,F.z),z=new B(k.x-k.w/2,k.top-.4,k.z),U=new B().addVectors(I,z).multiplyScalar(.5);U.y-=4;const X=new P0(I,U,z);d.add(new D0(X,14,.05,4).translate(-U.x,0,-U.z),U.x,0,U.z,1844777);const R=Math.floor(I.distanceTo(z)/1.5);for(let V=1;V<R;V+=1){const te=X.getPoint(V/R);M[F.district].add(new St(.15,7,5),te.x,te.y-.16,te.z,[16777215,16767400,16751992,11071712][V%4])}}g.build(e,x),d.build(e,new ft({map:u.map,bumpMap:u.bump,bumpScale:.7,roughness:.85,vertexColors:!0}));const w=_A(n);for(let b=0;b<4;b+=1){const F=new ft({map:h.map,color:14206112,emissive:EA,emissiveMap:h.map,emissiveIntensity:2.6,roughness:.35,metalness:.1,vertexColors:!0});dc(F,a[b],.012),e.add(M[b].build(F,!1));const k=new ft({map:w,emissiveMap:w,emissive:16777215,emissiveIntensity:.95,roughness:.6,vertexColors:!0});dc(k,a[b],.02),e.add(y[b].build(k,!1))}const E=vA(n),_=[0,1,2,3].map(()=>new Tt);for(let b=-ai;b<=ai;b+=1)for(let F=-ai;F<=ai;F+=1)_[ju(F*mn,b*mn)].add(new xi(mn,mn).rotateX(-Math.PI/2),F*mn,0,b*mn,16777215);_.forEach((b,F)=>{const k=new ft({map:E.map,emissiveMap:E.glow,emissive:16777215,emissiveIntensity:2.3,roughness:.4,metalness:.1,vertexColors:!0});dc(k,a[F],0),e.add(b.build(k,!1))});const S=mn*(ai+.5),P=xA(n);P.repeat.set(70,70);const T=new ht(new xi(1700,1700).rotateX(-Math.PI/2),new ft({color:930360,bumpMap:P,bumpScale:5,roughness:.24,metalness:.45}));T.position.y=-3,e.add(T);const N=new ht(new ke(S*2+12,6,S*2+12),new ft({map:u.map,bumpMap:u.bump,color:8358534,roughness:.9}));N.position.y=-3.1,e.add(N);const L=new Tt,H=new Tt;for(let b=0;b<90;b+=1){const F=b/90*Math.PI*2+i()*.05,k=400+i()*90,I=24+i()*80*(.6+.4*Math.sin(F*3)),z=18+i()*26,U=18+i()*20,X=Math.cos(F)*k,R=Math.sin(F)*k;if(L.add(new ke(z,I,U),X,I/2-3,R,5139052,0,-F),I>50){const V=I*(.14+i()*.14);L.add(new ke(z*.6,V,U*.6),X,I-3+V/2,R,5139052,0,-F),i()<.6&&L.add(new Hi(z*.14,V*1.5,6),X,I-3+V*1.75,R,5139052)}else i()<.5&&L.add(new Ve(2.4,2.4,6,8),X,I+2,R,5918792);for(let V=0;V<3;V+=1)i()<.55&&H.add(new xi(1.5,2.2),Math.cos(F)*(k-U*.52-12)+(i()-.5)*z*Math.sin(F),4+i()*(I-8),Math.sin(F)*(k-U*.52-12)+(i()-.5)*z*Math.cos(F),i()<.8?9067050:3959398,0,-F-Math.PI/2)}for(let b=0;b<5;b+=1){const F=-130+b*62,k=-S-26;for(const I of[-6,6])for(const z of[-6,6])L.add(new ke(1.3,58,1.3),F+I,26,k+z,12607546);L.add(new ke(5,5,62),F,57,k-8,12607546),L.add(new ke(7,5,8),F,52,k+2,3491658),L.add(new ke(.4,26,.4),F,42,k-30,2107691)}return e.add(L.build(new ft({map:u.map,bumpMap:u.bump,roughness:.9,vertexColors:!0}),!1)),e.add(H.build(new jn({vertexColors:!0,fog:!1,side:nn}),!1)),{power:r,patches:o,setPower(b,F){s[b]=F?1:0,F&&(a[b].value.z=0)},reset(){s.fill(0),r.fill(0);for(const b of a)b.value.z=Y_},update(b,F,k,I){for(let z=0;z<4;z+=1){r[z]+=(s[z]-r[z])*Math.min(1,b*1.6);const U=a[z].value;s[z]>0&&(U.z=Math.min(yA,U.z+b*(34+U.z*.5)))}p.emissiveIntensity=.95+Math.sin(F*7.3)*.1+Math.sin(F*12.7)*.08,P.offset.set(F*.012,F*.007);for(const z of t.drafts){if(!z.gas&&r[z.district]<.5||Math.hypot(z.x-k.x,z.z-k.z)>110||Math.random()>b*16)continue;const U=Math.random()*Math.PI*2,X=Math.random()*1.9;I.emit({x:z.x+Math.cos(U)*X,y:z.y+1,z:z.z+Math.sin(U)*X,vx:Math.cos(U)*.5,vy:7+Math.random()*7,vz:Math.sin(U)*.5,life:1.6+Math.random()*1.4,size:2.4+Math.random()*1.6,r:.04,g:.052,b:.05,drag:.15})}}}}const bA=`
attribute float aFade;
varying float vFade;
varying vec3 vSide;
varying vec3 vEye;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vFade = aFade;
  vSide = normalMatrix * normal;
  vEye = -mv.xyz;
  gl_Position = projectionMatrix * mv;
}`,AA=`
uniform vec3 uColour;
uniform float uStrength;
uniform float uSoft;
varying float vFade;
varying vec3 vSide;
varying vec3 vEye;
void main() {
  float face = abs(dot(normalize(vSide), normalize(vEye)));
  float near = smoothstep(0.6, 7.0, length(vEye));
  gl_FragColor = vec4(uColour * uStrength * vFade * pow(face, uSoft) * near, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function Au(n,e,t=1.6){const i=new We(n),r={value:e};return{material:new vn({uniforms:{uColour:{value:i},uStrength:r,uSoft:{value:t}},vertexShader:bA,fragmentShader:AA,transparent:!0,blending:Ti,depthWrite:!1,side:nn}),colour:i,strength:r}}function Ru(n,e){const t=n.attributes.position,i=new Float32Array(t.count);for(let r=0;r<t.count;r+=1)i[r]=Math.max(0,e(t.getX(r),t.getY(r),t.getZ(r)));return n.setAttribute("aFade",new Wt(i,1)),n}const qc=4.6,lo=6.4,RA=142,gv=[330,250,175];class CA{constructor(e,t,i,r,s){this.plan=i,this.ground=r,this.light=s,this.at=new B,this.state="far",this.watch=0,this.group=new Gt,this.fans=[],this.drums=[],this.cables=[],this.shafts=[],this.pool=new B,this.strikeAt=new B,this.strikeIn=0,this.holding=!1,this.cool=0,this.near=0,this.from=new B,this.to=new B,this.down=new B(0,-1,0);const a=ts(e),o=new ft({map:a.map,bumpMap:a.bump,bumpScale:.7,roughness:.5,metalness:.45,vertexColors:!0,emissive:2376266,emissiveIntensity:.35});this.lamps=new ft({map:a.map,color:8003608,emissive:16730668,emissiveIntensity:4,fog:!1});const l=new Tt,c=62,u=w=>10.2*Math.pow(Math.max(0,1-Math.pow(Math.abs(w*2-.9)/1.12,2.3)),.62),h=[9325108,3955302,12089674,3098192,14272416,4481130,10705466,3559514,12159578,3098192];h.forEach((w,E)=>{const _=[];for(let S=0;S<=3;S+=1){const P=(E+S/3)/h.length;_.push(new Re(u(P)+(S===0||S===3?.1:0),(P-.5)*c))}l.add(new Oa(_,26),0,0,0,w,Math.PI/2),E>0&&l.add(new un(u(E/h.length)+.12,.2,5,30),0,0,(E/h.length-.5)*c,14195292)}),l.add(new Hi(1.9,6.5,14),0,-.8,c/2+.2,12946005,Math.PI/2+.18);for(let w=0;w<4;w+=1){const E=w/4*Math.PI*2+Math.PI/4;l.add(new ke(.35,9.5,8),Math.sin(E)*7,Math.cos(E)*7,-c/2+4.5,w%2===0?14272416:9325108,0,0,-E)}l.add(new ke(4.6,3,19),0,-11.6,3,6048314),l.add(new ke(5.2,.4,20),0,-10,3,14195292),l.add(new Ve(2.3,2.3,4.6,16,1,!1,0,Math.PI),0,-13,12.5,6048314,0,0,Math.PI/2);for(const[w,E]of[[-1.8,-4],[1.8,-4],[-1.8,10],[1.8,10]])l.add(new Ve(.1,.1,4,6),w,-8.6,E,2831682);for(let w=0;w<9;w+=1)l.add(new un(.8+w%3*.25,.22,6,14),w*7%5-2,-13.8-w%2*.6,-4+w*1.5,14715466,w,w*2);const m=l.build(o);this.group.add(m);const f=new Tt;for(const w of[-1,1]){f.add(new St(1.1,16,12),w*4.4,2.2,c/2-5.5,16777215);for(let E=0;E<6;E+=1)f.add(new ke(.12,.8,1.2),w*2.36,-11.4,-4+E*2.8,16777215);f.add(new St(.5,10,8),w*9.6,0,-4,16777215)}f.add(new St(.8,12,10),0,9,-c/2+8,16777215),this.lamps.vertexColors=!0,this.group.add(f.build(this.lamps,!1));const g=new Tt;for(let w=0;w<3;w+=1)g.add(new ke(6,.5,.12),0,0,0,14721128,.3,0,w/3*Math.PI);g.add(new St(.6,10,8),0,0,0,2831682);const M=g.build(o).geometry;for(const[w,E]of[[-9.5,-13],[9.5,-13],[-10.5,9],[10.5,9]]){const _=new ht(M,o);_.position.set(w,-4,E),this.group.add(_),this.fans.push(_)}this.group.traverse(w=>{w.frustumCulled=!1}),this.group.name="airship",t.add(this.group);const v=Ru(new Ve(.06,1,1,56,8,!0).translate(0,-.5,0),(w,E)=>.3+Math.pow(Math.max(0,1+E),1.5));this.coneLook=Au(16767392,.24,1.8),this.cone=new ht(v,this.coneLook.material),this.cone.frustumCulled=!1,this.cone.renderOrder=4,this.ringLook=new jn({color:16734774,transparent:!0,opacity:.9,blending:Ti,depthWrite:!1,side:nn,fog:!1}),this.ring=new ht(new N0(.93,1,44).rotateX(-Math.PI/2),this.ringLook),this.ring.name="strike-ring",this.ring.renderOrder=4,t.add(this.cone,this.ring),this.winches=i.winches.map(w=>({at:{x:w.x,y:w.y,z:w.z},cut:!1,charge:0}));const d=new Tt;d.add(new ke(2,.3,2),0,.15,0,3098192);for(const w of[-1,1])d.add(new ke(.2,1.3,1.2),w*.85,.8,0,12867375);const p=new Tt;p.add(new Ve(.42,.42,1.5,18),0,0,0,14195292,0,0,Math.PI/2);for(const w of[-1,1])p.add(new un(.56,.08,6,22),w*.7,0,0,15327172,0,Math.PI/2);p.add(new ke(.1,1.5,.14),1.1,0,0,15327172);const x=d.build(o).geometry,y=p.build(o).geometry;this.cableLook=new ft({map:a.map,color:10119752,emissive:16734768,emissiveIntensity:1.4,roughness:.5,metalness:.4}),this.shaftLook=new jn({color:16738888,transparent:!0,opacity:.3,blending:Ti,depthWrite:!1,side:nn,fog:!1});for(const w of this.winches){const E=new ht(x,o);E.position.set(w.at.x,w.at.y,w.at.z),E.castShadow=!0,E.receiveShadow=!0;const _=new ht(y,o);_.position.set(w.at.x,w.at.y+1.05,w.at.z),_.castShadow=!0;const S=new ht(new Ve(.16,.16,1,7).translate(0,.5,0),this.cableLook);S.frustumCulled=!1;const P=new ht(new Ve(.55,.55,1,10,1,!0).translate(0,.5,0),this.shaftLook);P.frustumCulled=!1,P.renderOrder=3,t.add(E,_,S,P),this.drums.push(_),this.cables.push(S),this.shafts.push(P)}this.reset()}reset(){this.state="far",this.watch=0,this.strikeIn=0,this.cool=3,this.near=gv[0];for(const e of this.winches)e.cut=!1,e.charge=0;this.pool.set(0,64,40),this.group.rotation.set(0,0,0),this.hang(0,0)}get left(){return this.winches.filter(e=>!e.cut).length}cut(e,t){const i=this.winches[e];if(!i.cut){i.cut=!0,i.charge=1,this.anchor(e,this.to),this.from.set(i.at.x,i.at.y+1.4,i.at.z);for(let r=0;r<3;r+=1)t.strike(this.from,this.to,13138492,.2,.5);this.left===0&&(this.state="broken",this.watch=0,this.strikeIn=0)}}hang(e,t){const{beacon:i}=this.plan;if(this.state==="far"){const r=-2+Math.sin(e*.05)*.25;this.at.set(i.x+Math.cos(r)*this.near,128+Math.sin(e*.3)*2,i.z+Math.sin(r)*this.near),this.group.rotation.set(0,Math.sin(e*.05)*.4+.9,0)}else this.at.y+=Math.sin(e*.7)*t*.5;this.group.position.copy(this.at)}anchor(e,t){const i=this.winches[e].at,r=Math.hypot(i.x-this.at.x,i.z-this.at.z)||1;return t.set(this.at.x+(i.x-this.at.x)/r*5,this.at.y-9,this.at.z+(i.z-this.at.z)/r*5)}update(e,t,i,r,s,a,o,l,c,u){const{beacon:h}=this.plan,m=this.state==="coming";if(this.state==="far")this.near+=(gv[Math.min(2,i)]-this.near)*Math.min(1,e*.25),i>=3&&(this.state="coming");else if(m){const g=Math.hypot(h.x-this.at.x,h.z-this.at.z),M=Math.min(g,Math.max(4,g*.5)*e);g>.01&&(this.at.x+=(h.x-this.at.x)/g*M,this.at.z+=(h.z-this.at.z)/g*M),this.at.y+=(RA-this.at.y)*Math.min(1,e*.6),g<2&&(this.state="moored",u.moored())}else this.state==="broken"&&(this.at.x+=e*9,this.at.y+=e*5,this.at.z-=e*13,this.group.rotation.z+=(.42-this.group.rotation.z)*e*.4,this.group.rotation.x+=(.14-this.group.rotation.x)*e*.4,this.at.y<330&&Math.random()<e*24&&l.emit({x:this.at.x+(Math.random()-.5)*20,y:this.at.y-13,z:this.at.z+(Math.random()-.5)*20,vx:0,vy:-4,vz:0,life:2.2,size:.7,r:2.2,g:1.1,b:.4,lift:-7}));if(this.hang(t,e),this.state==="moored"){const g=3-this.left;this.group.rotation.z+=(Math.sin(t*.6)*.03+g*.07-this.group.rotation.z)*Math.min(1,e),this.group.rotation.y+=(.6+g*.35-this.group.rotation.y)*Math.min(1,e*.3)}this.group.visible=this.at.y<420;for(const g of this.fans)g.rotation.z+=e*(m?16:6);this.lamps.emissiveIntensity=this.state==="broken"?.6+Math.random():3.4+Math.sin(t*2.4)*1.2;const f=this.state==="moored";this.cableLook.emissiveIntensity=1.2+Math.sin(t*6)*.7,this.shaftLook.opacity=.14+Math.sin(t*6)*.05,this.winches.forEach((g,M)=>{const v=f&&!g.cut;if(this.cables[M].visible=v,this.shafts[M].visible=v,this.drums[M].rotation.x+=e*(g.cut?Math.max(0,14-g.charge*14):g.charge*16),!v)return;this.anchor(M,this.to),this.from.set(g.at.x,g.at.y+1.3,g.at.z),this.to.sub(this.from);const d=this.to.length();for(const p of[this.cables[M],this.shafts[M]])p.position.copy(this.from),p.scale.set(1,d,1),p.quaternion.setFromUnitVectors(At.DEFAULT_UP,this.to.clone().normalize());Math.random()<e*9&&l.emit({x:g.at.x,y:g.at.y+1.6,z:g.at.z,vx:(Math.random()-.5)*4,vy:2+Math.random()*3,vz:(Math.random()-.5)*4,life:.6,size:.16,r:2.4,g:1,b:.4,lift:-9})}),this.hunt(e,t,r,s,a,o&&f,c,u)}hunt(e,t,i,r,s,a,o,l){if(this.cone.visible=a,a?(this.light.intensity=760,this.light.distance=150,this.light.decay=1):this.holding&&(this.light.intensity=0),this.holding=a,this.ring.visible=a&&this.strikeIn>0,this.watch=a?this.watch:0,!a){this.strikeIn=0;return}this.from.set(this.at.x,this.at.y-13,this.at.z),this.cool=Math.max(0,this.cool-e);const u=Math.hypot(i.x-this.at.x,i.z-this.at.z)<135&&this.strikeIn<=0;this.to.set(this.at.x+Math.cos(t*.27)*80,58,this.at.z+Math.sin(t*.54)*74),u&&this.to.set(i.x+Math.sin(t*1.1)*4,i.y,i.z+Math.cos(t*.9)*4),this.to.sub(this.pool);const h=this.to.length()||1;this.pool.addScaledVector(this.to,Math.min(1,(u?(h>13?19:8.4)*s:20)*e/h)),this.pool.y+=((u?i.y:58)-this.pool.y)*Math.min(1,e*3);const m=Math.hypot(i.x-this.pool.x,i.z-this.pool.z),f=m<lo&&Math.abs(i.y-this.pool.y)<9&&this.ground.sight(this.from,{x:i.x,y:i.y+1,z:i.z})>.97;if(this.watch=Math.max(0,Math.min(1,this.watch+(f&&this.cool<=0?e/(1.5/s):-e*.8))),this.watch>=1&&this.strikeIn<=0&&(this.watch=0,this.strikeIn=1.15/s,this.strikeAt.set(i.x+r.x*.35,i.y,i.z+r.z*.35),l.marked(this.strikeAt)),this.strikeIn>0){this.strikeIn-=e;const v=Math.max(0,this.strikeIn/(1.15/s));if(this.ring.position.set(this.strikeAt.x,this.strikeAt.y+.15,this.strikeAt.z),this.ring.scale.setScalar(qc*(1+v*1.6)),this.ringLook.opacity=.5+(1-v)*.5,this.strikeIn<=0){this.cool=2.6/s;for(let d=0;d<3;d+=1)o.strike(this.from,this.strikeAt,11072762,.3,.45);l.struck({x:this.strikeAt.x,y:this.strikeAt.y,z:this.strikeAt.z})}}this.to.subVectors(this.pool,this.from);const g=this.to.length();this.cone.position.copy(this.from),this.cone.scale.set(lo,g,lo),this.cone.quaternion.setFromUnitVectors(this.down,this.to.normalize());const M=this.strikeIn>0?1:this.watch;this.coneLook.colour.setRGB(1,.85-M*.45,.62-M*.42),this.coneLook.strength.value=(.24+M*.22)*Math.min(1,.3+Math.max(0,m-lo)/14),this.light.color.copy(this.coneLook.colour),this.light.position.copy(this.from),this.light.angle=Math.atan2(lo,g),this.light.target.position.copy(this.pool),this.light.target.updateMatrixWorld()}}const PA=110,ut=n=>PA*Math.pow(2,n/12),vv=[[0,7,10,15],[5,9,12,19],[-2,5,10,14],[3,7,10,17]],pc=[0,5,-2,3],LA=[0,2,1,3,2,1,3,2],IA=[[0,12,6],[6,15,2],[8,19,7],[16,17,5],[22,15,2],[24,14,7],[32,10,6],[38,14,2],[40,17,7],[48,15,4],[52,14,4],[56,10,7],[64,12,4],[68,15,4],[72,22,7],[80,21,5],[86,19,2],[88,17,7],[96,17,4],[100,14,4],[104,10,6],[112,15,5],[118,14,2],[120,12,8]],mc=60/104/2;function NA(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-15,i.knee.value=12,i.ratio.value=7,i.attack.value=.004,i.release.value=.22;const r=e.createGain();r.gain.value=.92,i.connect(r).connect(t);const s=e.createGain();s.connect(i);const o=e.createBuffer(2,Math.floor(e.sampleRate*2.2),e.sampleRate);for(let R=0;R<2;R+=1){const V=o.getChannelData(R);for(let te=0;te<V.length;te+=1)V[te]=(Math.random()*2-1)*Math.pow(1-te/V.length,2.8)}const l=e.createConvolver();l.buffer=o;const c=e.createGain();c.gain.value=.26,l.connect(c).connect(i);let u=s;const h={x:0,y:0,z:0,yaw:0},m=e.createBuffer(1,e.sampleRate*2,e.sampleRate),f=m.getChannelData(0);for(let R=0;R<f.length;R+=1)f[R]=Math.random()*2-1;const g=(R,V,te)=>{const Z=e.createBufferSource();Z.buffer=m,Z.loop=!0;const ee=e.createBiquadFilter();ee.type=R,ee.frequency.value=V,ee.Q.value=te;const ue=e.createGain();return ue.gain.value=0,Z.connect(ee).connect(ue).connect(s),Z.start(0,Math.random()),{filter:ee,gain:ue}},M=(R,V,te)=>{const Z=e.createOscillator();Z.type=R,Z.frequency.value=V;const ee=e.createBiquadFilter();ee.type="lowpass",ee.frequency.value=te;const ue=e.createGain();return ue.gain.value=0,Z.connect(ee).connect(ue).connect(s),Z.start(),{osc:Z,filter:ee,gain:ue}},v=g("bandpass",380,.8),d=g("bandpass",900,.5),p=g("lowpass",95,.5),x=g("highpass",3200,.4),y=g("bandpass",1250,.5),w=M("sawtooth",100,700),E=M("sawtooth",55,260),_=M("sawtooth",41,170),S=M("sawtooth",43.4,150),P=M("triangle",220,2600),T=vv[0].map(R=>[-6,7].map(V=>{const te=M("sawtooth",ut(R),420);return te.osc.detune.value=V,te.gain.connect(l),te})),N=(R,V,te,Z,ee,ue)=>{if(R.gain.setValueAtTime(1e-4,V),R.gain.exponentialRampToValueAtTime(Z,V+ee),R.gain.exponentialRampToValueAtTime(1e-4,V+te),R.connect(u),ue>0){const se=e.createGain();se.gain.value=ue,R.connect(se).connect(l)}},L=(R,V,te,Z,ee,ue,se=.3,fe=.008)=>{const ye=e.createOscillator(),$e=e.createGain();ye.type=R,ye.frequency.setValueAtTime(V,Z),te!==V&&ye.frequency.exponentialRampToValueAtTime(Math.max(20,te),Z+ee),ye.connect($e),N($e,Z,ee,ue,fe,se),ye.start(Z),ye.stop(Z+ee+.05)},H=(R,V,te,Z,ee,ue,se=.2,fe=.01,ye=.8)=>{const $e=e.createBufferSource();$e.buffer=m,$e.loop=!0;const Ue=e.createBiquadFilter();Ue.type=R,Ue.Q.value=ye,Ue.frequency.setValueAtTime(V,Z),te!==V&&Ue.frequency.exponentialRampToValueAtTime(te,Z+ee);const Se=e.createGain();$e.connect(Ue).connect(Se),N(Se,Z,ee,ue,fe,se),$e.start(Z,Math.random()),$e.stop(Z+ee+.05)},b=(R,V,te)=>{for(const[Z,ee,ue]of[[1,1,4.2],[2.01,.6,2.8],[2.76,.4,1.9],[5.4,.2,.8]])L("sine",R*Z,R*Z,V,ue,te*ee,1,.004)},F=new Map([["jump",R=>{H("bandpass",500,1300,R,.16,.12),L("sine",190,320,R,.12,.07,.1)}],["open",R=>{H("lowpass",1800,300,R,.3,.5,.3,.004),H("bandpass",700,1500,R+.04,.35,.18)}],["close",R=>{H("bandpass",1500,500,R,.2,.2)}],["land",R=>{L("sine",110,55,R,.16,.24,.1),H("lowpass",700,200,R,.14,.24)}],["thud",R=>{L("sine",90,32,R,.4,.55,.2),H("lowpass",500,90,R,.4,.55)}],["bump",R=>{L("triangle",150,60,R,.22,.3,.2),H("lowpass",900,200,R,.2,.35)}],["throw",R=>{H("highpass",1800,4200,R,.2,.16,.2,.004),L("sawtooth",320,1250,R,.16,.05,.2),L("square",1500,1500,R+.15,.05,.06,.6)}],["catch",R=>{L("triangle",620,420,R,.1,.14,.3),H("lowpass",1200,300,R,.12,.26)}],["dash",R=>{H("bandpass",450,2600,R,.3,.36,.2,.02,1.2)}],["ready",R=>{L("sine",ut(24),ut(24),R,.2,.06,.5)}],["step",R=>{H("lowpass",900+Math.random()*500,300,R,.06,.1,.05,.003)}],["nohook",R=>{L("square",170,130,R,.09,.04,0)}],["dud",R=>{L("square",150,90,R,.16,.06,0)}],["flash",R=>{H("highpass",3e3,7e3,R,.35,.22,.5,.003),L("sine",1600,500,R,.3,.13,.6),L("sine",90,45,R,.25,.28,.1)}],["shock",R=>{for(let V=0;V<5;V+=1)L("sawtooth",1900-V*260,220,R+V*.035,.07,.13,.4,.002);H("highpass",2500,900,R,.4,.4,.5,.002),L("sine",120,38,R,.5,.5,.3)}],["pop",R=>{H("bandpass",2400,700,R,.22,.34,.5,.002),L("triangle",1300,300,R,.2,.12,.5)}],["hurt",R=>{L("square",140,52,R,.24,.2,.2),H("lowpass",700,140,R,.26,.45)}],["noticed",R=>{L("square",520,520,R,.09,.15,.4),L("square",780,780,R+.1,.18,.16,.5)}],["swing",R=>{H("bandpass",600,1900,R+.2,.24,.28,.1,.12,1.4)}],["stomp",R=>{L("sine",230,60,R,.26,.42,.2),L("triangle",900,1500,R+.03,.2,.09,.5)}],["daze",R=>{[12,15,19].forEach((V,te)=>L("sine",ut(V+12),ut(V+11),R+te*.07,.4,.06,.6))}],["coil",R=>{[12,19,24].forEach((V,te)=>L("triangle",ut(V),ut(V),R+te*.08,.6,.15,.7))}],["fit",R=>{L("square",190,120,R,.09,.16,.4),L("triangle",ut(19),ut(19),R+.09,.5,.13,.6)}],["cell",R=>{[27,34].forEach((V,te)=>L("sine",ut(V),ut(V),R+te*.07,.4,.2,.5))}],["power",R=>{L("sine",42,84,R,1.6,.6,.2,.2),H("lowpass",200,2600,R,1.5,.45,.5,.5),[0,7,12,16,19,24,28].forEach((V,te)=>L("triangle",ut(V),ut(V),R+.2+te*.09,2.2,.12,.9))}],["thunder",R=>{H("lowpass",260,60,R+.6,3.4,.5,.6,.3),H("lowpass",500,90,R+.9,1.3,.24,.5,.05)}],["low",R=>{L("square",880,880,R,.08,.11,.3),L("square",660,660,R+.13,.12,.11,.3)}],["skim",R=>{L("sawtooth",300,2400,R,.2,.05,.6,.02),[24,31].forEach((V,te)=>L("sine",ut(V),ut(V+1),R+te*.06,.3,.09,.7))}],["full",R=>{[12,19,24,31].forEach((V,te)=>L("sawtooth",ut(V),ut(V),R+te*.05,.4,.09,.7))}],["arc",R=>{for(let V=0;V<7;V+=1)L("sawtooth",2600-V*240,140,R+V*.03,.13,.13,.6,.002);H("highpass",1800,500,R,.7,.5,.7,.002),L("sine",150,28,R,.9,.6,.4)}],["flock",R=>{for(let V=0;V<13;V+=1)H("bandpass",900+Math.random()*900,500,R+V*.055+Math.random()*.03,.07,.42*(1-V/16),.25,.006,1.2);[0,.13,.3].forEach(V=>L("sine",620,430,R+V,.13,.05,.4,.02))}],["bell",R=>{b(311,R,.05),b(311,R+1.5,.035),b(311,R+2.4,.02)}],["ferry",R=>{for(const V of[0,2.3])L("sawtooth",98,96,R+V,1.9,.028,1,.3),L("sine",147,144,R+V,1.9,.03,1,.3)}],["splash",R=>{H("bandpass",1900,800,R,.1,.09,.1,.004)}],["lock",R=>{[0,.16,.32].forEach(V=>L("square",1040,1240,R+V,.1,.13,.5))}],["dive",R=>{L("sawtooth",1500,420,R,.85,.12,.5,.05),H("bandpass",2200,600,R,.85,.28,.3,.15,1.6)}],["call",R=>{[0,.2,.4].forEach(V=>L("sawtooth",1350,820,R+V,.17,.09,.9,.02))}],["crash",R=>{H("lowpass",1600,120,R,.7,.6,.5,.003),L("triangle",420,60,R,.5,.3,.5),L("square",240,90,R+.06,.2,.08,.5)}],["surge",R=>{L("sawtooth",220,880,R,.2,.09,.5),[19,26].forEach((V,te)=>L("triangle",ut(V),ut(V),R+.05+te*.05,.35,.14,.6))}],["slip",R=>{L("square",210,70,R,.28,.16,.4),H("bandpass",1500,400,R,.3,.4,.6,.003,2.5)}],["marked",R=>{[0,.22,.44,.62,.78,.9].forEach(V=>L("square",700,700,R+V,.07,.15,.3))}],["bolt",R=>{H("highpass",3200,300,R,.6,.7,.7,.001),L("sine",130,24,R,1.3,.75,.5),H("lowpass",700,70,R+.05,1.8,.5,.7)}],["cable",R=>{L("sawtooth",90,900,R,.5,.14,.8),H("highpass",900,5200,R,.6,.4,.6,.004),L("sine",70,30,R+.1,1,.55,.4),[7,12,19].forEach((V,te)=>L("triangle",ut(V),ut(V),R+.25+te*.09,1.2,.13,.9))}],["horn",R=>{[-14,-7,-2].forEach(V=>L("sawtooth",ut(V),ut(V-.3),R,2.6,.13,.9,.35)),L("sine",41,39,R,2.8,.5,.4,.3)}],["win",R=>{[0,7,12,16,19,24,28,31].forEach((V,te)=>L("triangle",ut(V),ut(V),R+te*.13,2.8,.14,1)),L("sine",55,55,R,3.4,.4,.3,.3)}],["lose",R=>{[10,7,3,0].forEach((V,te)=>L("triangle",ut(V),ut(V-.4),R+te*.3,1.7,.16,.9,.03)),L("sine",70,30,R,1.4,.4,.3)}]]);let k=0,I=0,z=0,U=6;const X=(R,V)=>{const te=Math.floor(I/16)%4,Z=I%16,ee=vv[te],ue=R.danger>.5;Z===0&&T.forEach((fe,ye)=>fe.forEach($e=>$e.osc.frequency.setTargetAtTime(ut(ee[ye]),V,.25))),(Z%8===0||Z===6||R.lit>0&&Z===11)&&L("triangle",ut(pc[te]-12),ut(pc[te]-12),V,.42,.17,.05,.01);const se=R.lit>1||ue||R.siege?1:2;if(Z%se===0){const fe=ut(ee[LA[Math.floor(I/se)%8]]+12);L("triangle",fe,fe,V,.34,.032+R.lit*.008,.6,.005)}if((R.lit>0||ue)&&H("highpass",6500,6500,V,.035,Z%4===2?.05:.02,.05,.002),(ue||R.siege)&&Z%4===0&&L("sine",120,45,V,.18,.32,.05,.004),R.lit>1&&Z===8&&L("sine",ut(ee[3]+24),ut(ee[3]+24),V,1.2,.035,.9,.02),!R.siege)for(const[fe,ye,$e]of IA){if(fe!==I%128)continue;const Ue=.03+R.lit*.011;L("triangle",ut(ye+12),ut(ye+12),V,$e*mc*1.35,Ue,.9,.05),L("sine",ut(ye+24),ut(ye+24),V+.02,$e*mc,Ue*.4,1,.09)}R.lit>0&&Z%8===4&&H("bandpass",2100,1500,V,.11,.05+R.lit*.012,.25,.003),R.lit>1&&Z%8===0&&L("sine",105,44,V,.2,.2,.04,.004),R.siege&&(Z===4||Z===12||Z===15)&&H("bandpass",1700,900,V,.12,.13,.3,.002),R.siege&&Z===0&&L("sawtooth",ut(pc[te]-24),ut(pc[te]-24),V,1.4,.09,.5,.03),I+=1};return{update(R,V){var Z;k+=R;const te=e.currentTime;for(h.x=V.ear.x,h.y=V.ear.y,h.z=V.ear.z,h.yaw=V.yaw,U-=R,U<=0&&(U=13+Math.random()*14,V.siege||(Z=F.get(Math.random()<.6?"bell":"ferry"))==null||Z(te+.01)),x.gain.gain.setTargetAtTime(.008+V.rain*.045,te,.6),y.gain.gain.setTargetAtTime(.012+V.rain*.05+Math.sin(k*3.1)*.004,te,.4),v.filter.frequency.setTargetAtTime(360+Math.sin(k*.21)*150+Math.sin(k*.57)*80,te,.4),v.gain.gain.setTargetAtTime(.09+Math.sin(k*.29)*.03,te,.4),p.gain.gain.setTargetAtTime(.2,te,.5),d.filter.frequency.setTargetAtTime(500+V.rush*1700,te,.12),d.gain.gain.setTargetAtTime(V.rush*V.rush*.3,te,.12),w.gain.gain.setTargetAtTime(Math.max(0,V.hum)*.05*(.7+.3*Math.sin(k*37)),te,.05),E.gain.gain.setTargetAtTime(V.engine*.16,te,.2),_.gain.gain.setTargetAtTime(V.ship*.12,te,.3),S.gain.gain.setTargetAtTime(V.ship*.12,te,.3),T.forEach(ee=>ee.forEach(ue=>{ue.gain.gain.setTargetAtTime(.011+V.lit*.002,te,1),ue.filter.frequency.setTargetAtTime(380+V.lit*330+V.danger*300,te,.6)})),z<te-.5&&(z=te+.05);z<te+.18;)X(V,z),z+=V.siege?mc*.9:mc},crank(R){const V=e.currentTime;P.gain.gain.setTargetAtTime(R>0?.045:0,V,.05),P.osc.frequency.setTargetAtTime(160+R*560,V,.06)},play(R,V){const te=F.get(R);if(!te)return;const Z=e.currentTime+.004;if(!V){te(Z);return}const ee=V.x-h.x,ue=V.z-h.z,se=Math.hypot(ee,V.y-h.y,ue),fe=(ee*Math.cos(h.yaw)-ue*Math.sin(h.yaw))/Math.max(6,se),ye=e.createStereoPanner();ye.pan.value=Math.max(-.85,Math.min(.85,fe));const $e=e.createGain();$e.gain.value=1/(1+Math.max(0,se-6)/26),$e.connect(ye).connect(s),u=$e,te(Z),u=s}}}const DA=12,xv=6.2;class UA{constructor(e,t,i){this.dummy=new At,this.hum=0,this.skimmed=null,this.all=i.moorings.map((u,h)=>({home:new B(u.x,u.y,u.z),at:new B(u.x,u.y,u.z),live:!0,closest:99,rest:0,phase:h*1.7,size:.92+h*37%10/28,crackle:0}));const r=ts(e),s=this.all.length,a=[[.02,-1.5],[.2,-1.42],[.24,-1.2],[.62,-.8],[1.08,-.1],[1.2,.45],[1,1],[.55,1.36],[.02,1.5]].map(([u,h])=>new Re(u,h)),o=new Oa(new L0(a).getPoints(18),30),l=o.attributes.position;for(let u=0;u<l.count;u+=1){const h=Math.atan2(l.getZ(u),l.getX(u)),m=.93+.07*Math.abs(Math.cos(h*5));l.setXYZ(u,l.getX(u)*m,l.getY(u),l.getZ(u)*m)}o.computeVertexNormals(),this.bags=new Mi(o,new ft({color:15043151,map:r.map,bumpMap:r.bump,bumpScale:.4,metalness:.75,roughness:.3,emissive:3135172,emissiveIntensity:.16}),s),this.caps=new Mi(new un(.32,.075,8,18).rotateX(Math.PI/2).translate(0,-1.3,0),new ft({color:10485744,map:r.map,emissive:5239004,emissiveIntensity:2.4}),s),this.halo=new Mi(new xi(6.4,6.4),new jn({map:q_(e),color:3787194,transparent:!0,opacity:.32,blending:Ti,depthWrite:!1,fog:!1}),s),this.bags.name="balloons",this.bags.castShadow=!0,this.linePoints=new Float32Array(s*6);const c=new Rt;c.setAttribute("position",new Wt(this.linePoints,3).setUsage(qr)),this.lines=new w_(c,new S_({color:12110272,transparent:!0,opacity:.55}));for(const u of[this.bags,this.caps,this.halo,this.lines])u.frustumCulled=!1,t.add(u);this.halo.renderOrder=4}reset(){for(const e of this.all)e.live=!0,e.closest=99,e.rest=0,e.at.copy(e.home)}flash(e,t,i){const r=[];for(const s of this.all){if(!s.live)continue;const a=s.at.x-e.x,o=s.at.y-e.y-1,l=s.at.z-e.z,c=Math.hypot(a,o,l)||1;c>i||(a*t.x+o*t.y+l*t.z)/c<.8||(s.live=!1,r.push({x:s.at.x,y:s.at.y,z:s.at.z}))}return r}hit(e,t){const i=this.all.find(r=>r.live&&Math.hypot(r.at.x-e.x,r.at.y-e.y,r.at.z-e.z)<t);return i?(i.live=!1,{x:i.at.x,y:i.at.y,z:i.at.z}):null}arc(e,t){const i=[];for(;;){const r=this.hit(e,t);if(!r)return i;i.push(r)}}nearest(e){let t=1/0;for(const i of this.all)i.live&&(t=Math.min(t,Math.hypot(i.at.x-e.x,i.at.y-e.y,i.at.z-e.z)));return t}update(e,t,i,r,s,a,o,l){let c=null;return this.skimmed=null,this.hum=0,this.all.forEach((u,h)=>{const m=h*6;if(!u.live){this.dummy.scale.setScalar(0),this.dummy.position.set(0,-50,0),this.dummy.updateMatrix(),this.linePoints.fill(0,m,m+6),this.bags.setMatrixAt(h,this.dummy.matrix),this.caps.setMatrixAt(h,this.dummy.matrix),this.halo.setMatrixAt(h,this.dummy.matrix);return}let f=u.home.x+Math.sin(t*.5+u.phase)*2.2,g=u.home.y+Math.sin(t*.8+u.phase*2)*1.1,M=u.home.z+Math.cos(t*.43+u.phase)*2.2;const v=i.x-u.at.x,d=i.y+1-u.at.y,p=i.z-u.at.z,x=Math.hypot(v,d,p)||1;if(o&&r>0&&x<20){const w=Math.min(DA,4+r*7);f+=v/x*w,g+=d/x*w,M+=p/x*w}const y=Math.min(1,e*(.7+r*.5));if(u.at.x+=(f-u.at.x)*y,u.at.y+=(g-u.at.y)*y,u.at.z+=(M-u.at.z)*y,this.hum=Math.max(this.hum,1-x/24),o&&x<1.2*u.size+.75&&(u.live=!1,c={x:u.at.x,y:u.at.y,z:u.at.z}),u.rest=Math.max(0,u.rest-e),!u.live||!o||!l||x>xv+1.5?u.closest=99:x<u.closest?u.closest=x:u.closest<xv&&x>u.closest+.35&&u.rest<=0&&(u.rest=7,u.closest=99,this.skimmed={x:u.at.x,y:u.at.y,z:u.at.z}),u.crackle-=e,u.crackle<=0&&x<80){u.crackle=.12+Math.random()*.5;const w=Math.random()*Math.PI*2;for(let E=0;E<5;E+=1)a.emit({x:u.at.x+Math.cos(w+E*.16)*1.25,y:u.at.y+.6-E*.3,z:u.at.z+Math.sin(w+E*.16)*1.25,vx:0,vy:0,vz:0,life:.16,size:.26,r:.7,g:2.4,b:2.1})}this.dummy.position.copy(u.at),this.dummy.scale.setScalar(u.size),this.dummy.rotation.set((u.at.z-u.home.z)*.05,u.phase+t*.15,(u.home.x-u.at.x)*.05),this.dummy.updateMatrix(),this.bags.setMatrixAt(h,this.dummy.matrix),this.caps.setMatrixAt(h,this.dummy.matrix),this.dummy.quaternion.copy(s.quaternion),this.dummy.scale.setScalar(u.size*(1+Math.sin(t*7+u.phase)*.06)),this.dummy.updateMatrix(),this.halo.setMatrixAt(h,this.dummy.matrix),this.linePoints[m]=u.at.x,this.linePoints[m+1]=u.at.y-1.4*u.size,this.linePoints[m+2]=u.at.z,this.linePoints[m+3]=u.home.x,this.linePoints[m+4]=u.home.y-30,this.linePoints[m+5]=u.home.z}),this.bags.instanceMatrix.needsUpdate=!0,this.caps.instanceMatrix.needsUpdate=!0,this.halo.instanceMatrix.needsUpdate=!0,this.lines.geometry.attributes.position.needsUpdate=!0,c}}const _v=7,ff=10;class zA{constructor(e,t,i){this.plan=i,this.flocks=[],this.gulls=[],this.wings=[],this.dummy=new At,this.folded=new At;const r=es(808),s=eh(e),a=new ft({map:s.map,bumpMap:s.bump,bumpScale:.3,roughness:.8,vertexColors:!0,side:nn}),o=new Tt;o.add(new St(.14,10,8).scale(.85,.85,1.6),0,.15,0,10134696),o.add(new St(.075,8,6),0,.3,.17,5599354),o.add(new Hi(.022,.08,5),0,.29,.26,14260814,Math.PI/2),o.add(new ke(.11,.02,.2),0,.15,-.28,3819342);for(const h of[-1,1])o.add(new Ve(.01,.01,.09,4),h*.04,.03,.02,12867375);const l=h=>{const m=new Rt;m.setAttribute("position",new Je([0,0,.12,h*.3,0,.1,0,0,-.14,h*.3,0,.1,h*.26,0,-.14,0,0,-.14,h*.3,0,.1,h*.62,0,-.08,h*.26,0,-.14],3)),m.setAttribute("uv",new Je([0,0,.5,0,0,1,.5,0,.5,1,0,1,.5,0,1,1,.5,1],2)),m.computeVertexNormals();const f=new Tt;return f.add(m,0,0,0,12831691),f.build(a).geometry},c=i.roofs.filter(h=>h.use==="coil"||h.use==="start"||h.use==="plain"&&r()<.06).slice(0,11);for(const h of c){const m=r()<.5?1:-1,f=(r()-.5)*(h.w-12),g=[];for(let M=0;M<_v;M+=1){const v=r()<.6,d=new B(h.x+f+(M-3)*.8+r()*.4,h.top+(v?.31:.01),h.z+m*(h.d/2-(v?0:1+r()*1.6)));g.push({home:d,at:d.clone(),way:new B,turn:r()*6.3,phase:r()*6.3,size:1.25+r()*.35,flap:0})}this.flocks.push({birds:g,centre:g[3].home,up:0})}for(let h=0;h<ff;h+=1)this.gulls.push({home:new B,at:new B,way:new B,turn:0,phase:h/ff*6.3+r(),size:2+r()*.6,flap:1});const u=this.flocks.length*_v+ff;this.bodies=new Mi(o.build(a).geometry,a,u),this.bodies.castShadow=!0,this.wings=[new Mi(l(-1),a,u),new Mi(l(1),a,u)];for(const h of[this.bodies,...this.wings])h.frustumCulled=!1,h.name="birds",t.add(h)}reset(){for(const e of this.flocks){e.up=0;for(const t of e.birds)t.at.copy(t.home),t.flap=0}}update(e,t,i,r){let s=null,a=0;const o=(l,c,u,h)=>{this.dummy.position.copy(l.at),this.dummy.rotation.set(h,l.turn,u,"YXZ"),this.dummy.scale.setScalar(Math.hypot(l.at.x-r.x,l.at.y-r.y,l.at.z-r.z)<(l.size>1.9?13:1.2)?0:l.size),this.dummy.updateMatrix(),this.bodies.setMatrixAt(a,this.dummy.matrix),this.wings.forEach((m,f)=>{const g=f===0?-1:1;this.folded.position.set(g*.09,.2,.02),this.folded.rotation.set(0,g*(1-l.flap)*1.25,g*(l.flap*c-(1-l.flap)*.5)),this.folded.scale.setScalar(.45+l.flap*.55),this.folded.updateMatrix(),m.setMatrixAt(a,this.folded.matrix.premultiply(this.dummy.matrix))}),a+=1};for(const l of this.flocks){const c=Math.hypot(l.centre.x-i.x,l.centre.y-i.y,l.centre.z-i.z);if(l.up<=0&&c<8.5){l.up=9,s=l.centre;for(const u of l.birds){const h=u.at.x-i.x,m=u.at.z-i.z,f=Math.hypot(h,m)||1;u.way.set(h/f*5+(Math.random()-.5)*5,5+Math.random()*3.5,m/f*5+(Math.random()-.5)*5)}}else if(l.up>0&&(l.up-=e,l.up<=0))if(c<55)l.up=1;else for(const u of l.birds)u.at.copy(u.home);for(const u of l.birds){const h=l.up>0;if(u.flap+=((h?1:0)-u.flap)*Math.min(1,e*12),h)u.way.y+=(1.4-u.way.y)*Math.min(1,e*.8),u.way.x*=1+e*.18,u.way.z*=1+e*.18,u.at.addScaledVector(u.way,e),u.turn=Math.atan2(u.way.x,u.way.z),o(u,Math.sin(t*27+u.phase)*.95,0,-.35);else{const m=Math.sin(t*1.1+u.phase*3)>.72?Math.abs(Math.sin(t*9+u.phase))*.6:0;Math.sin(t*.7+u.phase*5)>.97&&(u.turn+=e*4),o(u,0,0,m)}}}this.gulls.forEach((l,c)=>{const{beacon:u}=this.plan,h=t*(.2+c%3*.03)+l.phase,m=20+c%4*8+Math.sin(t*.3+l.phase)*4;l.at.set(u.x+Math.cos(h)*m,u.y+3+c%5*3+Math.sin(t*.5+l.phase)*2.5,u.z+Math.sin(h)*m),l.turn=-h;const f=.12+Math.sin(t*8+l.phase)*.5*Math.max(0,Math.sin(t*.6+l.phase));o(l,f,-.35,0)});for(const l of[this.bodies,...this.wings])l.instanceMatrix.needsUpdate=!0;return s}}const df=18,Ar=11;class FA{constructor(e){this.strength=e,this.pool=[],this.spots=new Float32Array(df*Ar*6*3),this.tints=new Float32Array(df*Ar*6*3),this.shape=new Rt,this.a=new B,this.b=new B,this.along=new B,this.side=new B,this.lift=new B,this.eye=new B;for(let t=0;t<df;t+=1)this.pool.push({from:new B,to:new B,life:0,full:1,wide:.1,colour:new We,jag:1,next:0,offsets:new Float32Array((Ar+1)*2)});this.shape.setAttribute("position",new Wt(this.spots,3).setUsage(qr)),this.shape.setAttribute("color",new Wt(this.tints,3).setUsage(qr)),this.mesh=new ht(this.shape,new jn({vertexColors:!0,transparent:!0,blending:Ti,depthWrite:!1,side:nn,fog:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.visible=!1}strike(e,t,i,r=.12,s=.32,a=3.2){const o=this.pool.reduce((l,c)=>c.life<l.life?c:l);o.from.set(e.x,e.y,e.z),o.to.set(t.x,t.y,t.z),o.life=s,o.full=s,o.wide=r,o.jag=Math.min(a,o.from.distanceTo(o.to)*.07+.12),o.next=0,o.colour.set(i)}clear(){for(const e of this.pool)e.life=0;this.mesh.visible=!1}update(e,t){let i=!1;this.spots.fill(0),this.pool.forEach((r,s)=>{if(r.life<=0)return;if(r.life-=e,r.next-=e,i=!0,r.next<=0){r.next=.07;for(let o=0;o<=Ar;o+=1){const l=o===0||o===Ar?0:1;r.offsets[o*2]=(Math.random()-.5)*2*r.jag*l,r.offsets[o*2+1]=(Math.random()-.5)*2*r.jag*l}}const a=Math.max(0,r.life/r.full)*this.strength;this.along.subVectors(r.to,r.from).normalize(),this.eye.subVectors(t,r.from).normalize(),this.side.crossVectors(this.along,this.eye).normalize(),this.lift.crossVectors(this.side,this.along);for(let o=0;o<Ar;o+=1){this.joint(r,o,this.a),this.joint(r,o+1,this.b);const l=(s*Ar+o)*18,{side:c,a:u,b:h}=this,m=r.wide;[[u,-m],[h,-m],[h,m],[u,-m],[h,m],[u,m]].forEach(([g,M],v)=>{this.spots[l+v*3]=g.x+c.x*M,this.spots[l+v*3+1]=g.y+c.y*M,this.spots[l+v*3+2]=g.z+c.z*M,this.tints[l+v*3]=r.colour.r*a,this.tints[l+v*3+1]=r.colour.g*a,this.tints[l+v*3+2]=r.colour.b*a})}}),this.mesh.visible=i,i&&(this.shape.attributes.position.needsUpdate=!0,this.shape.attributes.color.needsUpdate=!0)}joint(e,t,i){i.lerpVectors(e.from,e.to,t/Ar).addScaledVector(this.side,e.offsets[t*2]).addScaledVector(this.lift,e.offsets[t*2+1])}}const OA={primary:"left click",secondary:"right click",jump:"Space",dash:"Shift",use:"E"},kA={primary:"right trigger",secondary:"left trigger",jump:"A",dash:"B",use:"X"},BA={primary:"Grapple",secondary:"Flash",jump:"Jump",dash:"Boost",use:"Crank"};class HA{constructor(e){this.kit=e,this.taught=new Set,this.device="keyboard",this.busy=0,this.weight=0,this.again=0,this.open=null}reset(){this.taught.clear(),this.busy=0,this.weight=0,this.open=null}key(e){return this.device==="touch"?BA[e]:this.device==="gamepad"?kA[e]:OA[e]}say(e,t,i=1){this.busy>0&&i<this.weight||(this.kit.hud.say(e,t),this.busy=t,this.weight=i)}teach(e,t=!1){return this.taught.has(e)||this.busy>.4&&this.weight>0||this.busy>.4&&!t&&this.open!==null?!1:(this.taught.add(e),this.open=t?e:null,this.show(e),!0)}done(e){this.taught.add(e),this.open===e&&(this.open=null,this.busy=0,this.kit.hud.say("",.1))}update(e,t){this.device=t,this.busy=Math.max(0,this.busy-e),this.again-=e,this.open&&this.busy<=0&&this.again<=0&&this.show(this.open)}show(e){this.again=9,this.say(this.words(e),7,0)}words(e){const t=i=>this.key(i);switch(e){case"jump":return`Run to the edge of the roof and press ${t("jump")} to leap off.`;case"wing":return`Now press ${t("jump")} again, in the air, to open your wing.`;case"hook":return`See the turning ring on a ledge? Press ${t("primary")} to throw a line to it.`;case"glide":return"Look down to dive and gain speed, then look up to climb.";case"magpie":return`A Magpie with a torch. Blind him with ${t("secondary")}, or drop on him from above.`;case"skim":return"Glide close past a spark balloon without touching it. A skim fills Static and your battery.";case"arc":return`Static is full. Press ${t("secondary")} for an arc that drops everyone near you.`;case"surge":return`Press ${t("dash")} as the needle crosses the bright band to surge. Miss, and they hear it.`;case"shrike":return`A Shrike. When its lamp flickers it is about to dive: ${t("dash")} dodges, ${t("secondary")} blinds.`;default:return`Hold ${t("use")} at each winch to free a cable. When the red ring closes, get out of it.`}}}function GA(n){const e=n.canvas2d(64,64),t=e.getContext("2d"),i=t.createRadialGradient(32,32,3,32,32,32);return i.addColorStop(0,"rgba(0, 0, 0, 0.85)"),i.addColorStop(.45,"rgba(0, 0, 0, 0.55)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.fillRect(0,0,64,64),new T_(e)}class VA{constructor(e,t,i,r=32){this.most=r,this.dummy=new At,this.used=0;const s=GA(e),a=new jn({map:s,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new xi(1,1).rotateX(-Math.PI/2),l=new Mi(o,a,Math.max(1,i.length));i.forEach((c,u)=>{this.dummy.position.set(c.x,c.y+.035,c.z),this.dummy.scale.set(c.wide,1,c.deep),this.dummy.updateMatrix(),l.setMatrixAt(u,this.dummy.matrix)}),l.count=i.length,l.frustumCulled=!1,this.moving=new Mi(o,a,r),this.moving.instanceMatrix.setUsage(qr),this.moving.frustumCulled=!1;for(const c of[l,this.moving])c.renderOrder=1,t.add(c)}begin(){this.used=0}put(e,t,i,r){this.used>=this.most||(this.dummy.position.set(e,t+.045,i),this.dummy.scale.set(r,1,r),this.dummy.updateMatrix(),this.moving.setMatrixAt(this.used,this.dummy.matrix),this.used+=1)}end(){this.moving.count=this.used,this.moving.instanceMatrix.needsUpdate=!0}}const os=Math.PI/2;function WA(n){const e=eh(n),t=ts(n),i=(Me,Ie=.82)=>new ft({color:Me,map:e.map,bumpMap:e.bump,bumpScale:.6,roughness:Ie}),r=i(15229756),s=i(2068363),a=i(2401180);a.side=nn;const o=i(12088658,.7),l=i(3813164,.6),c=i(15984328,.85);c.side=nn;const u=i(8015411,.55),h=i(2825498,.5),m=new ft({color:1788748,map:t.map,roughness:.06,metalness:.7}),f=new ft({color:15984328,map:t.map,roughness:.3,metalness:.12}),g=new ft({color:14260814,map:t.map,bumpMap:t.bump,bumpScale:.3,roughness:.34,metalness:.8}),M=new ft({color:16773836,map:t.map,emissive:16769700,emissiveIntensity:2,roughness:.2}),v=new ft({map:gA(n),bumpMap:e.bump,bumpScale:.4,roughness:.7,side:nn,emissive:15229756,emissiveIntensity:.03}),d=new Gt;d.name="juno";const p=new Gt;p.position.y=.9,d.add(p);const x=(Me,Ie,Xe,Ke=0,ze=0,Pe=0)=>{const ct=new ht(Me,Ie);return ct.position.set(Ke,ze,Pe),ct.castShadow=!0,ct.receiveShadow=!0,Xe.add(ct),ct},y=[[.02,-.06],[.17,-.05],[.2,.02],[.185,.12],[.18,.2],[.205,.32],[.225,.42],[.2,.5],[.12,.555],[.06,.58]].map(([Me,Ie])=>new Re(Me,Ie));x(new Oa(new L0(y).getPoints(22),22),r,p).scale.set(1.08,1,.74),x(new Ve(.212,.226,.1,22,1,!0),c,p,0,.43,0).scale.set(1.1,1,.77),x(new Ve(.212,.208,.085,20),l,p,0,.03,0).scale.z=.78,x(new ke(.085,.07,.03),g,p,0,.03,.165);for(const Me of[-1,1])x(new ke(.045,.5,.02),l,p,Me*.105,.29,.155).rotation.x=-.06,x(new ke(.045,.5,.02),l,p,Me*.105,.29,-.15).rotation.x=.06,x(new ke(.1,.13,.075),u,p,Me*.205,-.01,.05),x(new ke(.105,.04,.082),l,p,Me*.205,.045,.05),x(new St(.024,8,6),g,p,Me*.105,.4,.172);const E=new Gt;E.position.y=.66,p.add(E),x(new Ve(.055,.065,.12,12),o,E,0,-.06,0),x(new St(.13,20,16),o,E,0,.06,.012).scale.set(.94,1.08,1),x(new St(.02,8,6),o,E,0,.035,.142),x(new St(.137,18,12),h,E,0,.06,-.022);const _=new Gt;_.position.set(0,0,-.13),E.add(_);for(let Me=0;Me<5;Me+=1)x(new St(.042-Me*.004,10,8),Me===4?r:h,_,0,-Me*.06,-Me*.012).scale.set(1.1,1,.9);x(new St(.172,26,14,0,Math.PI*2,0,os*1.04),f,E,0,.09,-.008).scale.set(.98,.98,1.08),x(new un(.168,.016,8,22,Math.PI),r,E,0,.095,-.008).rotation.y=os,x(new Ve(.2,.212,.022,26),f,E,0,.09,.018).scale.set(.94,1,1.12);for(const Me of[-1,1])x(new ke(.014,.16,.022),l,E,Me*.124,.02,.02).rotation.x=-.25,x(new un(.046,.015,8,18),g,E,Me*.054,.066,.13).rotation.y=Me*.22,x(new St(.041,12,8),m,E,Me*.054,.066,.122).scale.z=.45;x(new ke(.264,.032,.012),l,E,0,.068,.105),x(new Ve(.046,.056,.075,16),g,E,0,.19,.15).rotation.x=os,x(new St(.042,14,10),M,E,0,.19,.188).scale.z=.5,x(new un(.112,.05,10,20),s,p,0,.565,0).rotation.x=os+.12;const S=new At;S.position.set(0,.57,-.13),p.add(S);const P=(Me,Ie,Xe,Ke,ze,Pe,ct,mt)=>{const st=new Gt;st.position.set(Me,Ie,0),p.add(st),x(new St(ze*1.18,14,10),Pe,st),x(new Ve(ze*1.12,ze*.9,Xe,14),Pe,st,0,-Xe/2,0);const it=new Gt;return it.position.y=-Xe,st.add(it),x(new St(ze*.93,12,10),Pe,it),x(new Ve(ze*.92,ze*.72,Ke*.8,14),Pe,it,0,-Ke*.4,0),mt?(x(new St(.072,12,8),g,it,0,-.005,.045).scale.set(.9,1.15,.55),x(new Ve(.084,.07,.2,14),ct,it,0,-Ke+.13,0),x(new un(.08,.018,8,16),u,it,0,-Ke+.225,0).rotation.x=os,x(new pr(.06,.12,5,12),ct,it,0,-Ke+.01,.055).rotation.x=os,x(new ke(.125,.03,.27),u,it,0,-Ke-.045,.045)):(x(new Ve(.062,.046,.11,12),u,it,0,-Ke*.74,0),x(new St(.052,12,10),u,it,0,-Ke,.005).scale.set(.85,1.15,1),x(new pr(.016,.035,4,8),u,it,Me>0?-.045:.045,-Ke+.01,.025)),{root:st,joint:it}},T=P(-.245,.455,.27,.27,.058,r,l,!1),N=P(.245,.455,.27,.27,.058,r,l,!1),L=P(-.11,0,.42,.42,.085,r,l,!0),H=P(.11,0,.42,.42,.085,r,l,!0);x(new Ve(.075,.075,.09,14),g,N.joint,.05,-.17,0).rotation.z=os;const b=new At;b.position.set(0,-.3,.05),N.joint.add(b);const F=new Gt;F.position.set(0,.32,-.24),p.add(F),x(new pr(.085,.72,5,12),v,F).rotation.z=.5,x(new ke(.24,.3,.1),g,F,0,-.02,.05);const k=new Gt;k.position.y=2.15,d.add(k);const I=[0,.05,1.45],z=[],U=[],X=(Me,Ie,Xe)=>{const Ke=Ie*Me*3.3,ze=I[2]-Me*2.2,Pe=-.75-Me*.35+Math.sin(Me*Math.PI*4)*.08;return[Ke,.05+Me*.42+Math.sin(Xe*Math.PI)*.2*(1-Me*.6),ze+(Pe-ze)*Xe]};for(const Me of[-1,1])for(let Ie=0;Ie<8;Ie+=1)for(let Xe=0;Xe<4;Xe+=1){const Ke=[[Ie,Xe],[Ie+1,Xe],[Ie+1,Xe+1],[Ie,Xe],[Ie+1,Xe+1],[Ie,Xe+1]];for(const[ze,Pe]of Ke)z.push(...X(ze/8,Me,Pe/4)),U.push(ze/8*1,Pe/4)}const R=new Rt;R.setAttribute("position",new Je(z,3)),R.setAttribute("uv",new Je(U,2)),R.computeVertexNormals();const V=R.attributes.position,te=Float32Array.from(z);x(R,v,k);const Z=(Me,Ie,Xe)=>{const Ke=x(new Ve(Xe,Xe,Me.distanceTo(Ie),7),g,k);Ke.position.copy(Me).add(Ie).multiplyScalar(.5),Ke.quaternion.setFromUnitVectors(new B(0,1,0),Ie.clone().sub(Me).normalize())},ee=[-1,1].map(Me=>{const Ie=new B(...X(1,Me,0));Z(new B(...I),Ie,.03),Z(new B(0,0,.35),new B(Me*.42,-.95,.42),.022);const Xe=new At;return Xe.position.copy(Ie),k.add(Xe),Xe});Z(new B(...I),new B(0,.05,-.85),.03),Z(new B(-.42,-.95,.42),new B(.42,-.95,.42),.024);let ue=0,se=0,fe=0,ye=0,$e=0,Ue=0;const Se=(Me,Ie,Xe,Ke)=>{Me.rotation.x+=(Ie-Me.rotation.x)*Ke,Me.rotation.z+=(Xe-Me.rotation.z)*Ke};return{group:d,wrist:b,tips:ee,knot:S,cloth:a,lamp(Me){M.emissiveIntensity=.15+Me*1.3},update(Me,Ie){const{stance:Xe,time:Ke,pace:ze}=Ie,Pe=Math.min(1,Me*14),ct=Xe==="glide";ue+=((ct?1:0)-ue)*Math.min(1,Me*(ct?11:16)),k.visible=ue>.03;const mt=ue+Math.sin(ue*Math.PI)*.14;k.scale.set(.06+mt*.94,.4+mt*.6,.3+mt*.7),k.rotation.set(-Ie.pitch*.9,0,0),k.position.y=1.2+ue*.75+(ct?Math.sin(Ke*9)*.012:0),F.visible=ue<.4,se+=((ct?1.18-Ie.pitch*.8:Xe==="zip"?.35:Xe==="air"?.12:ze*.22)-se)*Pe,ye=Ie.rolling>0?ye+Me*21:0,p.rotation.x=se+ye,p.position.y=.9-(Ie.rolling>0?.35:0)+(Xe==="ground"?Math.abs(Math.sin(fe))*.05*ze:0),d.rotation.z=Ie.bank,E.rotation.x=ct?-.85:-se*.6,fe+=Me*(4+ze*9);const st=Math.sin(fe);if(Xe==="crank"){const K=Ke*9;Se(T.root,-1.25+Math.sin(K)*.45,.25,Pe),Se(N.root,-1.25+Math.sin(K)*.45,-.25,Pe),Se(T.joint,-.5+Math.cos(K)*.35,0,Pe),Se(N.joint,-.5+Math.cos(K)*.35,0,Pe),Se(L.root,-.3,0,Pe),Se(H.root,.25,0,Pe),Se(L.joint,.3,0,Pe),Se(H.joint,.1,0,Pe),p.rotation.x=.28+Math.sin(K)*.1}else if(ct){Se(T.root,-2.3,.18,Pe),Se(N.root,-2.3,-.18,Pe),Se(T.joint,-.35,0,Pe),Se(N.joint,-.35,0,Pe);const K=Math.sin(Ke*3)*.05;Se(L.root,.12+K,.04,Pe),Se(H.root,.12-K,-.04,Pe),Se(L.joint,.22,0,Pe),Se(H.joint,.3,0,Pe)}else if(Xe==="zip")Se(N.root,-2.75,-.1,Pe),Se(N.joint,0,0,Pe),Se(T.root,.5,.5,Pe),Se(T.joint,-.8,0,Pe),Se(L.root,-.7,0,Pe),Se(L.joint,1.3,0,Pe),Se(H.root,.3,0,Pe),Se(H.joint,.5,0,Pe);else if(Xe==="air"||Ie.rolling>0)Se(T.root,-.5,.9,Pe),Se(N.root,-.5,-.9,Pe),Se(T.joint,-.7,0,Pe),Se(N.joint,-.7,0,Pe),Se(L.root,-.9,0,Pe),Se(L.joint,1.2,0,Pe),Se(H.root,-.1,0,Pe),Se(H.joint,.8,0,Pe);else{const K=Math.sin(Ke*1.8)*.03;Se(T.root,st*.95*ze+K,.13,Pe),Se(N.root,-st*.95*ze+K,-.13,Pe),Se(T.joint,-.2-ze*.9,0,Pe),Se(N.joint,-.2-ze*.9,0,Pe),Se(L.root,-st*.95*ze,0,Pe),Se(H.root,st*.95*ze,0,Pe),Se(L.joint,Math.max(0,Math.cos(fe))*1.35*ze,0,Pe),Se(H.joint,Math.max(0,-Math.cos(fe))*1.35*ze,0,Pe)}Xe==="ground"&&$e>.25&&Ie.rolling<=0&&(Ue=Math.min(1,.35+$e*.35)),$e=Xe==="ground"||Xe==="crank"?0:$e+Me,Ue=Math.max(0,Ue-Me*3.6);const it=Math.sin(Math.min(1,Ue)*Math.PI*.5);p.position.y-=it*.26,p.rotation.x+=it*.45,L.root.rotation.x-=it*.8,H.root.rotation.x-=it*.6,L.joint.rotation.x+=it*1.3,H.joint.rotation.x+=it*1.1,p.rotation.y=Xe==="ground"?st*.16*ze:0,E.rotation.y=Xe==="ground"?-st*.13*ze+(ze<.05?Math.sin(Ke*.5)*.35*Math.max(0,Math.sin(Ke*.23)):0):0,_.rotation.x=.1+ze*.5+(ct||Xe==="zip"?1.1:0)+Math.sin(Ke*7+fe)*.1,_.rotation.z=Math.sin(fe*.5)*.25*ze;const Nt=V;for(let K=0;K<Nt.count;K+=1){const qt=te[K*3],je=te[K*3+2],xt=Math.min(1,Math.max(0,(.9-je)*.55))*Math.min(1,1.25-Math.abs(qt)*.24);Nt.setY(K,te[K*3+1]+Math.sin(Ke*17+je*4.5+Math.abs(qt)*2.2)*.022*xt+xt*.05*Math.max(0,Ie.pitch+.3))}Nt.needsUpdate=k.visible,d.visible=Ie.hurt<=0||n.reducedMotion||Math.floor(Ke*14)%2===0}}}const yv=(n,e)=>Math.min(1,Math.max(0,(Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)-14)/40));function XA(n,e,t){const i=ts(n),r=new ft({map:i.map,bumpMap:i.bump,bumpScale:.4,roughness:.45,metalness:.5,vertexColors:!0}),s=new ft({color:15766362,map:i.map,bumpMap:i.bump,bumpScale:.8,roughness:.28,metalness:.9}),a=(I,z,U,X)=>{const R=Au(I,X,1.3),V=Ru(new Ve(z*1.15,z*.8,U,20,8,!0).translate(0,U/2,0),(Z,ee)=>Math.pow(Math.max(0,1-ee/U),2)),te=new ht(V,R.material);return te.renderOrder=3,{mesh:te,strength:R.strength}},o=[],l=t.generators.map((I,z)=>{const U=new Gt;U.name=`generator-${z}`,U.position.set(I.x,I.y,I.z);const X=new Tt;X.add(new ke(5.4,.5,3.4),0,.25,0,4019543),X.add(new Ve(1.15,1.15,2.6,28),-.5,1.6,0,3116936,0,0,Math.PI/2);for(const se of[-1.6,-.9,-.2,.5])X.add(new un(1.17,.07,6,30),se,1.6,0,15327172,0,Math.PI/2);X.add(new ke(1.1,1.7,1.8),2,1.3,0,12867375),X.add(new ke(.9,.4,.6),-.5,2.8,0,12867375),X.add(new Ve(.14,.18,2.6,10),2.2,3.2,-.5,4872794),X.add(new Ve(.22,.14,.4,10),2.2,4.6,-.5,13208149);for(const se of[-1.2,1.2])X.add(new ke(2.2,.5,.3),-.5,.65,se,2636091);U.add(X.build(r));const R=new Tt;R.add(new un(1.25,.15,10,34),0,0,0,15327172);for(let se=0;se<3;se+=1)R.add(new ke(2.4,.16,.12),0,0,0,13208149,0,0,se/3*Math.PI);R.add(new Ve(.09,.09,.6,10),.95,0,.32,12867375,Math.PI/2);const V=R.build(r),te=new Gt;te.position.set(-2.15,1.6,0),te.rotation.y=-Math.PI/2,te.add(V),U.add(te);const Z=[.52,-.52].map(se=>{const fe=new ht(new un(.3,.13,8,20),s);return fe.position.set(2,2.25,se),fe.rotation.x=Math.PI/2,fe.castShadow=!0,U.add(fe),fe}),ee=new ft({color:4464664,map:i.map,emissive:16734768,emissiveIntensity:2,roughness:.3});for(const[se,fe,ye,$e]of[[2,1.6,.93,.32],[2,1.6,-.93,.32],[-.5,3.12,0,.2]]){const Ue=new ht(new St($e,16,10),ee);Ue.position.set(se,fe,ye),ye!==0&&(Ue.scale.z=.3),U.add(Ue)}const ue=a(16742984,.7,60,.3);return ue.mesh.position.y=3,U.add(ue.mesh),e.add(U),o.push({at:{x:I.x,y:I.y,z:I.z},district:I.district,running:!1,fitted:0,charge:0}),{wheel:V,fitted:Z,dial:ee,column:ue,spin:0}}),c=new lp(16738874,30,34,1.5);e.add(c);const u=t.coils.map(I=>({at:{x:I.x,y:I.y,z:I.z},taken:!1,district:I.district})),h=new Tt;for(let I=0;I<4;I+=1)h.add(new un(.4,.12,8,24),0,(I-1.5)*.17,0,16777215,Math.PI/2);const m=h.build(s).geometry,f=new Tt;f.add(new ke(1.3,.7,1.3),0,.35,0,8350282),f.add(new ke(1.4,.12,1.4),0,.72,0,4934206);const g=f.build(r).geometry,M=u.map((I,z)=>{const U=new ht(g,r);U.position.set(I.at.x,I.at.y,I.at.z),U.castShadow=!0,U.receiveShadow=!0;const X=new ht(m,s);X.name=`coil-${z}`,X.castShadow=!0;const R=a(16756848,.45,34,.34);return R.mesh.position.set(I.at.x,I.at.y+.8,I.at.z),e.add(U,X,R.mesh),{mesh:X,column:R}}),v=t.cells.map(I=>({at:{x:I.x,y:I.y,z:I.z},taken:!1})),d=new ft({map:i.map,color:15984328,emissive:16761946,emissiveIntensity:.9,roughness:.4,metalness:.3,vertexColors:!0}),p=new Tt;p.add(new Ve(.22,.22,.55,14),0,0,0,16765562),p.add(new Ve(.24,.24,.1,14),0,.3,0,4864556),p.add(new Ve(.24,.24,.1,14),0,-.3,0,4864556),p.add(new Ve(.08,.08,.12,10),0,.4,0,14721120);const x=p.build(d).geometry,y=new __({map:q_(n),color:16758872,transparent:!0,opacity:.5,blending:Ti,depthWrite:!1}),w=v.map(()=>{const I=new ht(x,d);I.name="cell",I.castShadow=!0;const z=new Rw(y);return z.scale.setScalar(2),I.add(z),e.add(I),I}),E=new Gt;E.name="beacon",E.position.set(t.beacon.x,t.beacon.y,t.beacon.z);const _=new Tt;_.add(new Ve(3.6,4,.8,8),0,3.6,0,13208149);for(let I=0;I<8;I+=1){const z=I/8*Math.PI*2+Math.PI/8;_.add(new Ve(.13,.13,6.4,8),Math.cos(z)*3.3,7,Math.sin(z)*3.3,3495770)}for(const[I,z]of[[-2.4,-2.4],[2.4,-2.4],[-2.4,2.4],[2.4,2.4]])_.add(new Ve(.2,.26,3.6,8),I,1.7,z,3495770);_.add(new Hi(4.3,3.4,8),0,11.8,0,3116936),_.add(new St(.5,14,10),0,13.8,0,14721120),_.add(new Ve(.07,.07,5,6),0,16,0,12867375),E.add(_.build(r));const S=new ft({color:16773071,map:i.map,emissive:16762992,emissiveIntensity:.05,roughness:.12,metalness:.2}),P=Array.from({length:15},(I,z)=>{const U=z/14*2-1;return new Re(1.5*Math.sqrt(1-U*U*.75)+z%2*.16,U*2.1)}),T=new ht(new Oa(P,28),S);T.position.y=7,T.castShadow=!0,E.add(T);const N=new Gt;N.position.y=7;const L=Au(16765066,0,2),H=Ru(new Ve(17,1.3,300,36,14,!0).translate(0,150,0),(I,z)=>Math.pow(Math.max(0,1-z/300),2.2));for(const I of[-1,1]){const z=new ht(H,L.material);z.rotation.z=I*(Math.PI/2+.04),z.renderOrder=6,z.frustumCulled=!1,N.add(z)}E.add(N);const b=a(16765066,2.2,90,0);b.mesh.position.y=13,E.add(b.mesh),e.add(E);let F=0;const k={generators:o,coils:u,cells:v,beaconLit:!1,beaconCharge:0,reset(){for(const I of o)I.running=!1,I.fitted=0,I.charge=0;for(const I of u)I.taken=!1;for(const I of v)I.taken=!1;k.beaconLit=!1,k.beaconCharge=0,F=0},update(I,z,U,X,R){let V=1/0;o.forEach((ee,ue)=>{const se=l[ue];se.spin+=((ee.running?9:ee.charge*7)-se.spin)*Math.min(1,I*2.5),se.wheel.rotation.z+=se.spin*I,se.fitted.forEach((Ue,Se)=>{Ue.visible=ee.fitted>Se});const fe=.55+.45*Math.sin(z*3+ue);ee.running?(se.dial.emissive.setRGB(.25,1,.82),se.dial.emissiveIntensity=2.4):(se.dial.emissive.setRGB(1,.35+ee.charge*.4,.18),se.dial.emissiveIntensity=.6+fe*1.8+ee.charge*2),se.column.mesh.visible=!ee.running,se.column.strength.value=(.34+fe*.2)*yv(ee.at,U);const ye=Math.hypot(ee.at.x-U.x,ee.at.y-U.y,ee.at.z-U.z);ye<V&&(V=ye,c.position.set(ee.at.x,ee.at.y+5,ee.at.z),ee.running?(c.color.setRGB(1,.76,.46),c.intensity=190):(c.color.setRGB(1,.42+ee.charge*.3,.2),c.intensity=26+fe*26+ee.charge*90));const $e=ee.running?5:ee.charge*22;Math.random()<I*$e&&Math.hypot(ee.at.x-U.x,ee.at.z-U.z)<90&&R.emit({x:ee.at.x-.5+(Math.random()-.5)*2.4,y:ee.at.y+2.7,z:ee.at.z+(Math.random()-.5),vx:(Math.random()-.5)*4,vy:2+Math.random()*4,vz:(Math.random()-.5)*4,life:.7,size:.14,r:2.4,g:1.4,b:.5,lift:-9})}),u.forEach((ee,ue)=>{const se=M[ue];se.mesh.visible=!ee.taken,se.column.mesh.visible=!ee.taken,se.column.strength.value=.55*yv(ee.at,U),se.mesh.position.set(ee.at.x,ee.at.y+1.5+Math.sin(z*2+ue)*.12,ee.at.z),se.mesh.rotation.set(.35,z*1.3+ue,0)}),v.forEach((ee,ue)=>{const se=w[ue];se.visible=!ee.taken&&Math.hypot(ee.at.x-U.x,ee.at.z-U.z)<190,se.position.set(ee.at.x,ee.at.y+.95+Math.sin(z*2.4+ue)*.12,ee.at.z),se.rotation.y=z+ue}),F+=((k.beaconLit?1:0)-F)*Math.min(1,I*1.4);const te=X&&!k.beaconLit?.5+.5*Math.sin(z*3):0;S.emissiveIntensity=.05+te*1.6+k.beaconCharge*3+F*2.2,L.strength.value=F*.5,N.visible=F>.01,N.rotation.y=z*(n.reducedMotion?.15:.45),b.mesh.visible=X&&!k.beaconLit,b.strength.value=.3+te*.3;const Z=X&&Math.hypot(t.beacon.x-U.x,t.beacon.z-U.z)<70;c.distance=k.beaconLit||Z?120:34,(k.beaconLit||Z)&&(c.position.set(t.beacon.x,t.beacon.y+7,t.beacon.z),c.color.setHex(16761978),c.intensity=(te*60+k.beaconCharge*150+F*260)*.5),T.rotation.y+=I*(.3+k.beaconCharge*5+F*1.5)}};return k}const Mv=17,pf=.46,qA=4.2,gc=new We(16768922),YA=new We(16734774);class $A{constructor(e,t,i,r){this.ground=r,this.flock=[],this.spots=[],this.lent=!1,this.notice=0,this.chasing=0,this.siege=!1;const s=eh(e),a=ts(e),o=new ft({map:s.map,bumpMap:s.bump,bumpScale:.5,roughness:.78,vertexColors:!0}),l=new ft({map:s.map,color:2898502,roughness:.8}),c=new ft({map:a.map,bumpMap:a.bump,color:12159578,roughness:.4,metalness:.7}),u=new Tt;u.add(new Ve(.2,.36,.95,14),0,1.02,0,2503487),u.add(new Ve(.22,.2,.3,14),0,1.6,0,2503487),u.add(new ke(.26,.5,.06),0,1.42,.185,15854556,-.06),u.add(new St(.16,14,10),0,1.86,0,9264969),u.add(new Hi(.1,.36,10),0,1.83,.26,12946005,Math.PI/2+.25),u.add(new Ve(.2,.21,.1,16),0,1.99,-.01,4612202),u.add(new ke(.28,.03,.2),0,1.96,.18,4612202),u.add(new ke(.12,.52,.12),-.3,1.42,.02,2503487,.1,0,-.16);for(const p of[-1,1])u.add(new ke(.17,.62,.05),p*.12,.72,-.31,1779248,.3,0,p*.08);u.add(new St(.24,12,8),-.12,1.4,-.3,11041358),u.add(new un(.15,.04,6,14),-.12,1.66,-.32,14715466,1.2);const h=u.build(o).geometry,m=new pr(.085,.46,4,8),f=new pr(.07,.42,4,8),g=new Ve(.075,.045,.32,12).rotateX(Math.PI/2),M=new hl(.068,14),v=2.1,d=Ru(new Hi(v,11,32,12,!0).rotateX(-Math.PI/2).translate(0,0,5.5),(p,x,y)=>Math.pow(Math.max(0,1-y/11),1.5));for(const{roof:p,count:x,late:y}of i.guarded)for(let w=0;w<x;w+=1){const E=new Gt;E.name="magpie";const _=(I,z,U,X=0,R=0,V=0)=>{const te=new ht(I,z);return te.position.set(X,R,V),te.castShadow=!0,U.add(te),te};_(h,o,E);const S=[-1,1].map(I=>{const z=new Gt;return z.position.set(I*.12,.68,0),E.add(z),_(m,l,z,0,-.34,0),z}),P=new Gt;P.position.set(.3,1.62,0),E.add(P),_(f,l,P,0,-.06,.26).rotation.x=Math.PI/2,_(g,c,P,0,-.06,.62);const T=new ft({color:16777215,map:a.map,emissive:gc.clone(),emissiveIntensity:3});_(M,T,P,0,-.06,.785).castShadow=!1;const N=Au(gc,.3,1.8),L=_(d,N.material,P,0,-.06,.78);L.castShadow=!1,L.rotation.x=.02,L.renderOrder=3,t.add(E);const H=p.w/2-3.4,b=p.d/2-3.4,F=[[-H,-b],[H,-b],[H,b],[-H,b]],k=(w%2===0?F:F.slice().reverse()).map(([I,z])=>[p.x+I,p.z+z]);this.flock.push({group:E,legs:S,arm:P,beam:N,bulb:T,roof:p,route:k,leg:0,at:new B,facing:0,state:"patrol",timer:0,seen:0,stride:0,moving:0,sway:w*2.1,late:y,drop:0})}for(let p=0;p<2;p+=1){const x=new N_(gc.getHex(),0,26,pf,.5,1.4);t.add(x,x.target),this.spots.push(x)}this.reset()}reset(){const e=new Map;for(const t of this.flock){const i=e.get(t.roof)??0;e.set(t.roof,i+1);const r=i*2%4,[s,a]=t.route[r];t.leg=(r+1)%4,t.at.set(s,t.roof.top,a);const[o,l]=t.route[t.leg];t.facing=Math.atan2(o-s,l-a),t.state="patrol",t.timer=0,t.seen=0,t.moving=0,t.drop=0}this.siege=!1,this.notice=0,this.chasing=0}land(){this.siege=!0;for(const e of this.flock)e.late&&(e.drop=40)}alert(e,t){let i=0;for(const r of this.flock)r.late&&!this.siege||r.state!=="patrol"&&r.state!=="home"||Math.abs(r.at.y-e.y)>5||Math.hypot(r.at.x-e.x,r.at.z-e.z)>t||(r.state="notice",r.timer=.6,r.seen=1,i+=1);return i}fell(e,t,i){const r=[];for(const s of this.flock)s.late&&!this.siege||s.state==="dazed"||Math.hypot(s.at.x-e.x,s.at.y-e.y,s.at.z-e.z)>t||(s.state="dazed",s.timer=i,s.seen=0,r.push({x:s.at.x,y:s.at.y+1,z:s.at.z}));return r}dazzle(e,t,i,r){let s=0;for(const a of this.flock){const o=a.at.x-e.x,l=a.at.z-e.z,c=Math.hypot(o,l);c>r||Math.abs(a.at.y-e.y)>6||a.state==="dazed"||a.late&&!this.siege||c>3.2&&(o*t+l*i)/c<.45||(a.state="dazed",a.timer=5,a.seen=0,s+=1)}return s}stomp(e){for(const t of this.flock){if(t.state==="dazed"&&t.timer>5||t.late&&!this.siege)continue;const i=e.y-t.at.y;if(i>.2&&i<2.4&&Math.hypot(e.x-t.at.x,e.z-t.at.z)<1.25)return t.state="dazed",t.timer=11,t.seen=0,!0}return!1}stand(e){for(const t of this.flock)t.group.visible&&t.drop<4&&e.put(t.at.x,t.at.y,t.at.z,1.7-t.drop*.3)}near(e,t){return this.flock.some(i=>!(i.late&&!this.siege)&&i.state!=="dazed"&&Math.abs(i.at.y-e.y)<6&&Math.hypot(i.at.x-e.x,i.at.z-e.z)<t)}update(e,t,i,r,s,a,o,l){this.notice=0,this.chasing=0;let c=null,u=null,h=1/0,m=1/0;for(const f of this.flock){const g=i.x-f.at.x,M=i.z-f.at.z,v=Math.hypot(g,M)||.001,d=i.y-f.at.y,p=Math.hypot(v,d);if(f.group.visible=p<170&&(!f.late||this.siege),!f.group.visible)continue;p<h?(u=c,m=h,c=f,h=p):p<m&&(u=f,m=p);const x=Math.abs(d)<3.5&&i.x>f.roof.solid.x0-1&&i.x<f.roof.solid.x1+1&&i.z>f.roof.solid.z0-1&&i.z<f.roof.solid.z1+1,y=Math.atan2(g,M);let w=y-f.facing;w=Math.atan2(Math.sin(w),Math.cos(w));let E=!1;f.drop>0&&(f.drop=Math.max(0,f.drop-e*16)),a&&f.drop<=0&&p<Mv&&Math.abs(d)<7&&(E=Math.abs(w)<pf&&p<Mv||v<2.6||r>.4&&x,E&&this.ground.sight({x:f.at.x,y:f.at.y+1.7,z:f.at.z},{x:i.x,y:i.y+1.2,z:i.z})<.98&&(E=!1));let _=0,S=0,P=0,T=f.facing;if(f.timer-=e,f.state==="patrol"||f.state==="home"){f.seen=E?Math.min(1,f.seen+e*(p<6?3.4:1.7)*s):Math.max(0,f.seen-e*.6);const[k,I]=f.route[f.leg],z=Math.hypot(k-f.at.x,I-f.at.z);z<.4&&(f.leg=(f.leg+1)%4,f.timer=1.1,f.state="patrol"),T=Math.atan2(k-f.at.x,I-f.at.z),(f.timer<=0||f.state==="home")&&(P=2.1,_=(k-f.at.x)/Math.max(z,.01),S=(I-f.at.z)/Math.max(z,.01)),f.seen>.35&&(T=y,P*=.3),f.seen>=1&&(f.state="notice",f.timer=.45,l.noticed())}else if(f.state==="notice")T=y,f.timer<=0&&(f.state="chase",f.timer=6);else if(f.state==="chase")T=y,this.chasing+=1,E&&x&&(f.timer=4),f.timer<=0||!a?(f.state="home",f.seen=0):x&&v<2.1&&Math.abs(d)<1.8?(f.state="windup",f.timer=.42/s,l.swing()):v>1.4&&(P=6.3*s,_=g/v,S=M/v);else if(f.state==="windup")this.chasing+=1,T=y,f.timer<=0&&(a&&v<2.7&&Math.abs(d)<1.5&&l.prod(f.at),f.state="rest",f.timer=.9);else if(f.state==="rest")this.chasing+=1,f.timer<=0&&(f.state="chase",f.timer=4);else{if(Math.random()<e*9){const k=t*5+f.sway;o.emit({x:f.at.x+Math.cos(k)*.45,y:f.at.y+1.7,z:f.at.z+Math.sin(k)*.45,vx:0,vy:.4,vz:0,life:.6,size:.16,r:1.8,g:1.5,b:.7})}f.timer<=0&&(f.state="home",f.seen=0)}this.notice=Math.max(this.notice,f.state==="patrol"||f.state==="home"?f.seen:f.state==="dazed"?0:1);let N=T-f.facing;N=Math.atan2(Math.sin(N),Math.cos(N)),f.state!=="dazed"&&(f.facing+=N*Math.min(1,e*(f.state==="patrol"?2.6:8))),f.moving+=(P-f.moving)*Math.min(1,e*8),f.at.x+=_*f.moving*e,f.at.z+=S*f.moving*e,this.ground.push(f.at,.45,f.at.y);const L=f.roof.solid;f.at.x=Math.max(L.x0+.9,Math.min(L.x1-.9,f.at.x)),f.at.z=Math.max(L.z0+.9,Math.min(L.z1-.9,f.at.z)),f.stride+=e*f.moving*qA*.5;const H=f.state==="dazed"&&f.timer<11?Math.min(1,f.timer*2):0;f.group.position.set(f.at.x,f.at.y+f.drop+Math.abs(Math.sin(f.stride))*.05*Math.min(1,f.moving),f.at.z),f.group.rotation.set(H*-.35,f.facing,H*Math.sin(t*3+f.sway)*.14,"YXZ"),f.legs[0].rotation.x=Math.sin(f.stride)*.6*Math.min(1,f.moving/2),f.legs[1].rotation.x=-f.legs[0].rotation.x;const b=f.state==="windup"?-1.3:f.state==="rest"&&f.timer>.6?.5:0;f.arm.rotation.x+=((f.state==="dazed"?1.1:b)-f.arm.rotation.x)*Math.min(1,e*14),f.arm.rotation.y=f.state==="patrol"?Math.sin(t*.9+f.sway)*.28:0;const F=f.state==="patrol"||f.state==="home"?f.seen:1;f.beam.colour.copy(gc).lerp(YA,F),f.bulb.emissive.copy(f.beam.colour),f.beam.strength.value=f.state==="dazed"?0:.34+F*.2,f.bulb.emissiveIntensity=f.state==="dazed"?.1:3}[c,u].forEach((f,g)=>{if(g===1&&this.lent)return;const M=this.spots[g];M.angle=pf,M.distance=26,M.decay=1.4;const v=g===0?h:m;if(!f||f.state==="dazed"||v>80){M.intensity=0;return}const d=f.facing+f.arm.rotation.y;M.color.copy(f.beam.colour),M.intensity=130,M.position.set(f.at.x+Math.sin(d)*.9+Math.cos(d)*.3,f.at.y+1.55,f.at.z+Math.cos(d)*.9-Math.sin(d)*.3),M.target.position.set(M.position.x+Math.sin(d)*9,f.at.y+.2,M.position.z+Math.cos(d)*9)})}}const Cu=8.6,$_=52,No=2,KA=.45,ZA=27,JA=11.2,QA=3.4,mf=33;class jA{constructor(e,t){this.ground=e,this.tell=t,this.at=new B,this.velocity=new B,this.mode="ground",this.heading=0,this.pitch=-.12,this.bank=0,this.airspeed=0,this.rolling=0,this.charges=No,this.recharge=0,this.impact=0,this.aim=null,this.line=null,this.lift=0,this.hooked=null,this.zipFor=0,this.cool=0,this.coyote=0,this.wish=0,this.stepIn=0,this.aimIn=0,this.openFor=0}reset(e,t,i,r){this.at.set(e,t,i),this.velocity.set(0,0,0),this.mode="ground",this.heading=r,this.pitch=-.12,this.bank=0,this.airspeed=0,this.rolling=0,this.charges=No,this.recharge=0,this.impact=0,this.aim=null,this.line=null,this.hooked=null,this.lift=0,this.zipFor=0,this.cool=0,this.coyote=0,this.wish=0,this.aimIn=0}shove(e,t,i){if(this.mode==="zip"&&(this.line=null,this.hooked=null),this.mode==="glide"){this.airspeed=Math.max(9,this.airspeed*.6),this.velocity.set(e,t,i);return}this.velocity.set(e,t,i),this.mode="air",this.coyote=0}step(e,t,i,r,s,a,o,l){let c=0;const u=-Math.sin(i),h=-Math.cos(i);let m=u*t.move.y+Math.cos(i)*t.move.x,f=h*t.move.y-Math.sin(i)*t.move.x;l&&(m=0,f=0);const g=Math.hypot(m,f);this.cool=Math.max(0,this.cool-e),this.rolling=Math.max(0,this.rolling-e),this.wish=Math.max(0,this.wish-e),this.lift+=(o-this.lift)*Math.min(1,e*4),this.charges<No&&(this.recharge+=e,this.recharge>=QA&&(this.recharge=0,this.charges+=1,this.tell("ready"))),this.aimIn-=e,this.aimIn<=0&&(this.aimIn=.07,this.aim=this.mode==="zip"?null:this.ground.ledge(this.at,s,a,$_)),t.pressed("primary")&&this.mode!=="zip"&&(this.aim&&this.cool<=0?(this.line=this.aim.point,this.hooked=this.aim.solid,this.mode="zip",this.zipFor=0,this.rolling=0,this.tell("throw")):this.tell("nohook"));const M=this.at.y;if(this.mode==="zip"&&this.line&&this.hooked){this.zipFor+=e;const x=this.line.x-this.at.x,y=this.line.y+.5-this.at.y,w=this.line.z-this.at.z,E=Math.hypot(x,y,w)||1,_=Math.hypot(x,w),S=Math.min(36,12+this.zipFor*70);if(this.velocity.set(x/E*S,y/E*S,w/E*S),_>.4&&(this.heading=Math.atan2(x,w)),t.pressed("jump"))this.line=null,this.hooked=null,this.cool=.35,this.openWing();else if(E<1.5||_<1.1&&y<.6||this.zipFor>2.6){const P=this.hooked,T=E<4;if(this.line=null,this.hooked=null,this.cool=.35,T){const N=Math.min(P.x1-.7,Math.max(P.x0+.7,this.at.x)),L=Math.min(P.z1-.7,Math.max(P.z0+.7,this.at.z)),H=N-this.at.x,b=L-this.at.z;this.at.set(N,P.top+.1,L);const F=Math.hypot(H,b)||1;this.velocity.set(H/F*6,5.5,b/F*6),this.mode="air",this.coyote=.2,this.tell("catch")}else this.velocity.multiplyScalar(.5),this.mode="air"}}else if(this.mode==="glide"){c=-t.move.x*1.75*e;const x=Math.max(-.95,Math.min(.34,-.13-(r-.2)*.95-Math.max(0,t.move.y)*.05+Math.max(0,-t.move.y)*.34));this.pitch+=(x-this.pitch)*Math.min(1,e*5),this.airspeed+=(-Math.sin(this.pitch)*24-this.airspeed*this.airspeed*.0092)*e,this.airspeed<9.5&&(this.pitch=Math.min(this.pitch,-.2)),this.airspeed=Math.max(7,Math.min(mf,this.airspeed)),t.pressed("dash")&&this.charges>0&&(this.charges-=1,this.airspeed=Math.min(mf,this.airspeed+12),this.rolling=0,this.pitch=Math.max(this.pitch,.12),this.tell("dash"));let y=Math.atan2(u,h)-this.heading;y=Math.atan2(Math.sin(y),Math.cos(y)),this.heading+=y*Math.min(1,e*7),this.bank+=(Math.max(-.75,Math.min(.75,y*1.4+t.move.x*.5))-this.bank)*Math.min(1,e*7);const w=Math.cos(this.pitch)*this.airspeed,E=Math.min(1,e*7);this.velocity.x+=(Math.sin(this.heading)*w-this.velocity.x)*E,this.velocity.z+=(Math.cos(this.heading)*w-this.velocity.z)*E,this.velocity.y+=(Math.sin(this.pitch)*this.airspeed+this.lift*13-this.velocity.y)*E,this.openFor+=e,t.pressed("jump")&&this.openFor>.4&&(this.mode="air",this.tell("close"))}else{if(t.pressed("jump")&&(this.wish=.13),this.mode==="ground"?this.coyote=.12:this.coyote=Math.max(0,this.coyote-e),t.pressed("dash")&&this.charges>0&&!l){this.charges-=1,this.rolling=.32;const y=g>.2?m/g:Math.sin(this.heading),w=g>.2?f/g:Math.cos(this.heading);this.velocity.x=y*19,this.velocity.z=w*19,this.tell("dash")}if(this.rolling<=0){const y=Math.min(1,e*(this.mode==="ground"?13:3.2));this.velocity.x+=(m*Cu-this.velocity.x)*y,this.velocity.z+=(f*Cu-this.velocity.z)*y}this.wish>0&&this.coyote>0&&!l?(this.velocity.y=JA,this.mode="air",this.wish=0,this.coyote=0,this.tell("jump")):this.mode==="air"&&t.pressed("jump")&&(this.openWing(),this.wish=0),this.velocity.y=Math.max(-44,this.velocity.y-ZA*e);const x=Math.hypot(this.velocity.x,this.velocity.z);if(x>.6&&g>.1){let y=Math.atan2(this.velocity.x,this.velocity.z)-this.heading;y=Math.atan2(Math.sin(y),Math.cos(y)),this.heading+=y*Math.min(1,e*13)}this.bank+=(0-this.bank)*Math.min(1,e*9),this.mode==="ground"&&x>2&&(this.stepIn-=e*x,this.stepIn<=0&&(this.stepIn=2.6,this.tell("step")))}Math.abs(this.at.x)>uc&&(this.velocity.x-=Math.sign(this.at.x)*(Math.abs(this.at.x)-uc)*6*e+Math.sign(this.at.x)*20*e),Math.abs(this.at.z)>uc&&(this.velocity.z-=Math.sign(this.at.z)*(Math.abs(this.at.z)-uc)*6*e+Math.sign(this.at.z)*20*e),this.at.x+=this.velocity.x*e,this.at.z+=this.velocity.z*e;const v=this.ground.push(this.at,KA,M);if(v&&this.mode!=="zip"){const x=-(this.velocity.x*v.nx+this.velocity.z*v.nz),y=v.solid.top-M;x>.5&&this.mode!=="ground"&&y<2.8?(this.at.x-=v.nx*.9,this.at.z-=v.nz*.9,this.at.y=v.solid.top,this.velocity.set(-v.nx*5,2,-v.nz*5),this.mode="air",this.coyote=.2,this.tell("catch")):(x>0&&(this.velocity.x+=v.nx*x,this.velocity.z+=v.nz*x),this.mode==="glide"&&x>5&&(this.mode="air",this.velocity.x+=v.nx*6,this.velocity.z+=v.nz*6,this.velocity.y=Math.min(this.velocity.y,1),this.tell("bump")))}const d=this.at.y;this.at.y+=this.velocity.y*e;const p=this.ground.floor(this.at.x,this.at.z,d);return this.at.y<=p?(this.at.y=p,this.mode!=="ground"&&this.velocity.y<=0&&(this.impact=-this.velocity.y,this.mode==="glide"&&(this.airspeed=0),this.mode==="zip"&&(this.line=null,this.hooked=null),this.mode="ground",this.tell(this.impact>27?"thud":"land")),this.velocity.y=0):this.mode==="ground"&&this.at.y>p+.35&&(this.mode="air"),c}openWing(){const e=Math.hypot(this.velocity.x,this.velocity.z);this.airspeed=Math.max(13,Math.min(mf,e+Math.max(0,-this.velocity.y)*.5)),this.pitch=Math.max(-.5,Math.min(.2,Math.atan2(this.velocity.y,Math.max(6,e)))),this.mode="glide",this.openFor=0,this.rolling=0,this.tell("open")}}function gf(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let Sv=null,vc=null;function K_(n){if(vc&&n===Sv)return vc;const{width:e,height:t,inset:i,free:r}=n,s=e-i.right,a=gf(n.objective,i.left,i.top),o=gf(n.pause,s,i.top),l=gf(n.actions,s,t-i.bottom);let c=s;for(const h of[n.pause,n.counters])h&&h.top+h.bottom<t&&h.left>a.r&&(c=Math.min(c,h.left));const u=n.shape==="upright";return Sv=n,vc={shape:u?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:a,pause:o,buttons:l,clear:{l:r.left+(u?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:a.r+8,t:i.top+8,r:c-8,b:Math.max(i.top+8,r.top)},tight:!u&&n.shape==="short"&&r.bottom-r.top<150},vc}function eR(n,e){const t=e.free,i=K_(e);n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.slot.r>i.slot.l&&n.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,t.top-e.inset.top),n.clip()}const wv="#f6ead2",fs="rgba(6, 22, 27, 0.72)",vf="#7ff3e0",xf="#ff6a40",Pu={coil:"#ffb070",generator:"#ff7d50",winch:"#ff9f7a",cell:"#ffd27a",beacon:"#ffe09a"},tR="600 13px ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",ls=new B;function Ev(n){var e;(e=n.getContext("2d"))==null||e.clearRect(0,0,n.width,n.height)}function nR(n,e,t,i,r){if(n.fillStyle=fs,n.beginPath(),n.arc(t,i,r+5,0,Math.PI*2),n.fill(),n.strokeStyle=Pu[e],n.fillStyle=Pu[e],n.lineWidth=2,n.beginPath(),e==="coil")n.arc(t,i,r*.8,0,Math.PI*2),n.moveTo(t+r*.35,i),n.arc(t,i,r*.35,0,Math.PI*2),n.stroke();else if(e==="generator"){const s=[[.25,-1],[-.6,.2],[-.02,.2],[-.25,1],[.6,-.25],[.02,-.25]];for(const[a,o]of s)n.lineTo(t+a*r,i+o*r);n.closePath(),n.fill()}else if(e==="cell")n.strokeRect(t-r*.5,i-r*.6,r,r*1.4),n.fillRect(t-r*.22,i-r,r*.44,r*.3),n.fillRect(t-r*.28,i,r*.56,r*.6);else if(e==="winch")n.moveTo(t,i-r),n.lineTo(t,i),n.arc(t-r*.35,i+r*.2,r*.45,-.4,Math.PI*1.05),n.stroke();else{n.arc(t,i,r*.35,0,Math.PI*2),n.fill(),n.beginPath();for(let s=0;s<6;s+=1){const a=s/6*Math.PI*2;n.moveTo(t+Math.cos(a)*r*.55,i+Math.sin(a)*r*.55),n.lineTo(t+Math.cos(a)*r,i+Math.sin(a)*r)}n.stroke()}}function iR(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const a=(S,P,T)=>{const N=i.createRadialGradient(r/2,s/2,Math.min(r,s)*T,r/2,s/2,Math.hypot(r,s)*.55);N.addColorStop(0,`rgba(${S}, 0)`),N.addColorStop(1,`rgba(${S}, ${P.toFixed(3)})`),i.fillStyle=N,i.fillRect(0,0,r,s)};a("3, 14, 18",.42,.4),t.cold>0&&a("120, 214, 220",.3*t.cold,.34);const o=Math.max(0,.5-t.health)*.64+(t.reducedMotion?0:t.hurt*.45);o>.01&&a("214, 58, 30",Math.min(.7,o),.32);const l=K_(e),{clear:c}=l,u=Math.tan(t.camera.fov*Math.PI/360),h=S=>{ls.set(S.x,S.y,S.z).applyMatrix4(t.camera.matrixWorldInverse);const P=Math.max(.1,Math.abs(ls.z));return{x:r/2+ls.x/(P*u*t.camera.aspect)*(r/2),y:s/2-ls.y/(P*u)*(s/2),ahead:ls.z<-.1}};i.save(),eR(i,e),i.font=tR,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";const m=l.shape!=="wide",f=m?8:9,g=(S,P,T)=>{i.lineWidth=3,i.strokeStyle=fs,i.strokeText(S,P,T),i.fillStyle=wv,i.fillText(S,P,T)},M=(S,P,T,N,L,H,b)=>{i.lineWidth=N,i.strokeStyle=L,i.beginPath(),i.arc(S,P,T,H,b),i.stroke()};if(t.hook){const S=h(t.hook);if(S.ahead){const P=t.reducedMotion?0:t.time*1.4;M(S.x,S.y,14,5,fs,0,Math.PI*2);for(let T=0;T<3;T+=1)M(S.x,S.y,14,2.5,vf,P+T/3*Math.PI*2,P+T/3*Math.PI*2+1.4);i.fillStyle=vf,i.beginPath(),i.arc(S.x,S.y,2.5,0,Math.PI*2),i.fill()}}const v=26,d=c.l+v,p=Math.max(d+1,c.r-v),x=c.t+v+14,y=Math.max(x+1,c.b-v-12),w=[];for(const S of t.markers){const P=Math.hypot(S.at.x-t.juno.x,S.at.y-t.juno.y,S.at.z-t.juno.z),T=h(S.at);let{x:N,y:L}=T;const H=T.ahead&&N>d&&N<p&&L>x&&L<y;let b=0;if(H&&P<9)continue;if(!H){const U=(d+p)/2,X=(x+y)/2,R=T.ahead?N-U:(ls.x>=0?1:-1)*r,V=T.ahead?L-X:s*.25;b=Math.atan2(V,R);const te=1/Math.max(Math.abs(Math.cos(b))/((p-d)/2),Math.abs(Math.sin(b))/((y-x)/2));N=U+Math.cos(b)*te,L=X+Math.sin(b)*te}const F=U=>w.some(([X,R])=>Math.abs(X-N)<66&&Math.abs(R-U)<42);let k=L;for(let U=1;U<9&&(F(k)||k<x||k>y);U+=1)k=L+(U%2===0?-1:1)*Math.ceil(U/2)*42;if(F(k)||k<x||k>y)continue;L=k,w.push([N,L]),nR(i,S.kind,N,L,f),H||(i.fillStyle=Pu[S.kind],i.save(),i.translate(N,L),i.rotate(b),i.beginPath(),i.moveTo(f+13,0),i.lineTo(f+6,-5),i.lineTo(f+6,5),i.closePath(),i.fill(),i.restore());const I=m||!H?`${Math.round(P)} m`:`${S.label}, ${Math.round(P)} m`,z=i.measureText(I).width/2+2;g(I,Math.max(c.l+z,Math.min(c.r-z,N)),L+f+16)}let E=null;if(t.dial){const S=h(t.dial.at);if(S.ahead){const P=Math.max(c.l+46,Math.min(c.r-46,S.x)),T=Math.max(c.t+72,Math.min(c.b-46,S.y));E={x:P,y:T},M(P,T,26,9,fs,0,Math.PI*2),M(P,T,26,5,Pu.beacon,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.dial.progress));const N=-Math.PI/2,L=N+t.dial.band*Math.PI*2,H=t.dial.width*Math.PI;M(P,T,37,9,fs,0,Math.PI*2),t.dial.live&&M(P,T,37,6,vf,L-H,L+H);const b=N+t.dial.needle*Math.PI*2;i.strokeStyle=t.dial.live?wv:xf,i.lineWidth=3,i.beginPath(),i.moveTo(P+Math.cos(b)*31,T+Math.sin(b)*31),i.lineTo(P+Math.cos(b)*43,T+Math.sin(b)*43),i.stroke(),g(`${Math.round(t.dial.progress*100)}%`,P,T)}}for(const S of t.threats){const P=h(S.at);let{x:T,y:N}=P;const L=P.ahead&&T>d&&T<p&&N>x&&N<y,H=(d+p)/2,b=(x+y)/2,F=P.ahead?T-H:(ls.x>=0?1:-1)*r,k=P.ahead?N-b:-s*.1,I=L?Math.PI/2:Math.atan2(k,F);if(L)N-=34;else{const X=1/Math.max(Math.abs(Math.cos(I))/((p-d)/2),Math.abs(Math.sin(I))/((y-x)/2));T=H+Math.cos(I)*X*.86,N=b+Math.sin(I)*X*.86}const z=S.heat>=1||t.reducedMotion?1:.75+.25*Math.sin(t.time*24),U=(13+S.heat*6)*z;i.save(),i.translate(T,N),i.rotate(I),i.beginPath(),i.moveTo(U,0),i.lineTo(-U*.7,-U*.85),i.lineTo(-U*.25,0),i.lineTo(-U*.7,U*.85),i.closePath(),i.lineWidth=5,i.strokeStyle=fs,i.stroke(),i.fillStyle=S.heat>=1?xf:"#ffb070",i.fill(),i.restore(),g(S.heat>=1?"Dodge":"Shrike",Math.max(c.l+26,Math.min(c.r-26,T)),L?N-U-10:N+U+14)}t.pops.forEach((S,P)=>{const T=h(S.at);if(!T.ahead||S.life<=0)return;const N=i.measureText(S.text).width/2+4;i.globalAlpha=Math.min(1,S.life*2);const L=Math.max(c.l+N,Math.min(c.r-N,T.x));let H=T.y-(1.4-S.life)*(t.reducedMotion?0:34)-P*17;E&&Math.abs(L-E.x)<46+N&&Math.abs(H-E.y)<56&&(H=E.y+60+P*17),g(S.text,L,Math.max(c.t+44,Math.min(c.b-10,H))),i.globalAlpha=1});const _=(S,P,T)=>{const N=Math.min(150,(c.r-c.l)*.5),L=(c.l+c.r)/2,H=c.t+10;i.fillStyle=fs,i.fillRect(L-N/2-3,H+10,N+6,10),i.fillStyle=T?xf:"#ffdf9a",i.fillRect(L-N/2,H+13,N*Math.min(1,P),4),g(S,L,H)};t.marked?_("Bolt coming, get clear",1,!0):t.watch>.05?_("In the searchlight",t.watch,t.watch>.7):t.notice>.05&&_(t.notice>=1?"Magpies on to you":"In the torchlight",t.notice,t.notice>=1),i.restore()}const rR=`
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
}`,sR=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,pa=class pa{constructor(e){this.count=0,this.geometry=new Rt,this.scale={value:600},this.capacity=e,this.data=new Float32Array(e*pa.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new Wt(this.positions,3).setUsage(qr)),this.geometry.setAttribute("aColor",new Wt(this.colors,4).setUsage(qr)),this.geometry.setAttribute("aSize",new Wt(this.sizes,1).setUsage(qr)),this.material=new vn({vertexShader:rR,fragmentShader:sR,uniforms:{uScale:this.scale},blending:Ti,depthWrite:!1,transparent:!0}),this.points=new Dw(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*pa.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,a,o,l,c,u,h=0){for(let m=0;m<r;m+=1){const f=Math.random()*Math.PI*2,g=Math.random()*2-1,M=Math.sqrt(1-g*g),v=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(f)*M*v,vy:g*v*.6+s*.2,vz:Math.sin(f)*M*v,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:l,g:c,b:u,lift:h,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=pa.STRIDE;let a=0;for(;a<this.count;){const o=a*s;if(r[o+6]-=e,r[o+6]<=0){this.count-=1;const h=this.count*s;if(h!==o)for(let m=0;m<s;m+=1)r[o+m]=r[h+m];continue}const l=Math.max(0,1-r[o+13]*e);r[o+3]*=l,r[o+4]=r[o+4]*l+r[o+12]*e,r[o+5]*=l,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;const c=r[o+6]/r[o+7],u=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[a*3]=r[o],this.positions[a*3+1]=r[o+1],this.positions[a*3+2]=r[o+2],this.colors[a*4]=r[o+9],this.colors[a*4+1]=r[o+10],this.colors[a*4+2]=r[o+11],this.colors[a*4+3]=u,this.sizes[a]=r[o+8]*(.6+.4*c),a+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.scale.value=t/(2*Math.tan(i*Math.PI/360))}};pa.STRIDE=14;let dp=pa;const aR=`
attribute float aEnd;
attribute float aPick;
uniform float uTime;
uniform float uAmount;
uniform vec3 uEye;
uniform vec3 uDrift;
varying float vShow;
void main() {
  vec3 box = vec3(46.0, 34.0, 46.0);
  vec3 fall = vec3(5.0, -38.0, 2.0);
  vec3 p = mod(position * box + fall * uTime * (0.85 + aPick * 0.3) - uEye, box) - box * 0.5;
  // What is seen is the drop's path past a moving eye, so speed leans the rain over.
  p += uEye + (fall - uDrift * 1.25) * aEnd * 0.026;
  float far = length(p - uEye);
  vShow = step(aPick, uAmount) * smoothstep(1.5, 5.0, far) * smoothstep(24.0, 12.0, far) * (1.0 - aEnd * 0.8);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`,oR=`
varying float vShow;
void main() { gl_FragColor = vec4(vec3(0.5, 0.72, 0.74) * vShow * 0.34, 1.0); }`;function lR(n,e){const t=n.quality==="low"?500:n.quality==="medium"?1300:2200,i=new Float32Array(t*6),r=new Float32Array(t*2),s=new Float32Array(t*2);for(let c=0;c<t;c+=1){const u=[Math.random(),Math.random(),Math.random()];i.set(u,c*6),i.set(u,c*6+3),r[c*2+1]=1,s.fill(c/t,c*2,c*2+2)}const a=new Rt;a.setAttribute("position",new Wt(i,3)),a.setAttribute("aEnd",new Wt(r,1)),a.setAttribute("aPick",new Wt(s,1));const o={uTime:{value:0},uAmount:{value:0},uEye:{value:new B},uDrift:{value:new B}},l=new w_(a,new vn({uniforms:o,vertexShader:aR,fragmentShader:oR,transparent:!0,blending:Ti,depthWrite:!1}));return l.frustumCulled=!1,l.renderOrder=5,e.add(l),{update(c,u,h,m){l.visible=h>.01,o.uTime.value=c,o.uAmount.value=n.reducedMotion?h*.4:h,o.uEye.value.copy(u),o.uDrift.value.copy(m)}}}const mi=9,Tv=.105;class cR{constructor(e){this.tails=[],this.spots=new Float32Array(2*(mi+1)*2*3),this.shape=new Rt,this.root=new B,this.step=new B,this.side=new B,this.clock=0;const t=[],i=[];for(let r=0;r<2;r+=1){this.tails.push({now:Array.from({length:mi+1},()=>new B),was:Array.from({length:mi+1},()=>new B),long:r===0?1:.78,offset:r===0?-.05:.06});const s=r*(mi+1)*2;for(let a=0;a<=mi;a+=1)i.push(0,a/4,.5,a/4);for(let a=0;a<mi;a+=1){const o=s+a*2;t.push(o,o+1,o+2,o+1,o+3,o+2)}}this.shape.setAttribute("position",new Wt(this.spots,3).setUsage(qr)),this.shape.setAttribute("uv",new Je(i,2)),this.shape.setIndex(t),this.mesh=new ht(this.shape,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.name="scarf"}update(e,t,i){this.clock+=e;const r=t.matrixWorld.elements;this.side.set(r[0],r[1],r[2]).normalize();const s=Math.min(e,1/30);this.tails.forEach((a,o)=>{if(this.root.setFromMatrixPosition(t.matrixWorld).addScaledVector(this.side,a.offset),a.now[0].distanceToSquared(this.root)>9)for(let c=0;c<=mi;c+=1)a.now[c].copy(this.root),a.now[c].y-=c*Tv,a.was[c].copy(a.now[c]);a.now[0].copy(this.root);const l=Math.sin(this.clock*(9+i*10)+o*2);for(let c=1;c<=mi;c+=1){const u=a.now[c];this.step.subVectors(u,a.was[c]).multiplyScalar(.93),a.was[c].copy(u),u.add(this.step),u.y-=10*s*s,u.x+=(2.4+Math.sin(this.clock*1.7+c*.5)*1.6)*s*s,u.z+=1.2*s*s,u.addScaledVector(this.side,l*(.8+i*16)*s*s*Math.sin(c*1.1-this.clock*12)),u.y+=Math.cos(this.clock*14-c*1.3)*i*9*s*s}for(let c=0;c<3;c+=1)for(let u=1;u<=mi;u+=1){this.step.subVectors(a.now[u],a.now[u-1]);const h=this.step.length()||.001;a.now[u].copy(a.now[u-1]).addScaledVector(this.step,Tv*a.long/h)}for(let c=0;c<=mi;c+=1){const u=.05+c/mi*.035,h=(o*(mi+1)+c)*6,m=a.now[c];this.spots[h]=m.x-this.side.x*u,this.spots[h+1]=m.y-this.side.y*u,this.spots[h+2]=m.z-this.side.z*u,this.spots[h+3]=m.x+this.side.x*u,this.spots[h+4]=m.y+this.side.y*u,this.spots[h+5]=m.z+this.side.z*u}}),this.shape.attributes.position.needsUpdate=!0,this.shape.computeVertexNormals()}}const _f=37,uR=62;class hR{constructor(e,t,i,r=5){this.ground=i,this.all=[],this.awake=0,this.want=new B,this.look=new B;const s=eh(e),a=ts(e),o=new ft({map:s.map,bumpMap:s.bump,bumpScale:.5,roughness:.75,vertexColors:!0,side:nn,emissive:3820134,emissiveIntensity:.5}),l=new ft({map:a.map,bumpMap:a.bump,roughness:.45,metalness:.55,vertexColors:!0}),c=d=>{const p=new Rt,x=[],y=[];for(let w=1;w<d.length-1;w+=1)for(const E of[d[0],d[w],d[w+1]])x.push(...E),y.push(E[0]*.5,E[2]*.5);return p.setAttribute("position",new Je(x,3)),p.setAttribute("uv",new Je(y,2)),p.computeVertexNormals(),p},u=new Tt;for(const d of[-1,1])u.add(c([[0,0,1.2],[d*1.5,.35,.7],[d*1.5,.3,-.9],[0,0,-.7]]),0,0,0,3952499),u.add(c([[d*1.5,.35,.7],[d*2.1,.42,.35],[d*2.1,.36,-1.1],[d*1.5,.3,-.9]]),0,0,0,15853260),u.add(c([[d*2.1,.42,.35],[d*3.7,.2,-1.3],[d*3.1,.24,-1.2],[d*2.8,.3,-1.7],[d*2.1,.36,-1.1]]),0,0,0,3952499),u.add(c([[0,0,-2.2],[d*.35,.05,-2.2],[d*1.2,.35,-3.7],[d*.3,.1,-3]]),0,0,0,12996666);const h=u.build(o).geometry,m=new Tt;m.add(new Ve(.06,.06,4.4,8),0,-.05,-.8,2831682,Math.PI/2),m.add(new pr(.2,.75,4,10),0,-.45,-.1,5849194,Math.PI/2-.2),m.add(new St(.17,12,10),0,-.3,.62,9264969),m.add(new St(.19,12,6,0,Math.PI*2,0,1.7),0,-.27,.6,15853260),m.add(new Hi(.08,.34,8),0,-.34,.86,12946005,Math.PI/2+.2);for(const d of[-1,1])m.add(new Ve(.035,.035,.9,6),d*.35,-.2,.35,12946005,0,0,d*.9),m.add(new pr(.08,.6,3,8),d*.13,-.62,-.95,2831682,Math.PI/2-.1);const f=m.build(l).geometry,g=new Tt;for(const d of[0,1])g.add(new ke(1.7,.13,.04),0,0,0,14721128,0,0,d*Math.PI/2);const M=g.build(l).geometry,v=new St(.15,12,10);for(let d=0;d<r;d+=1){const p=new Gt;p.name=`shrike-${d}`;const x=new ft({color:8003608,map:a.map,emissive:16729648,emissiveIntensity:3}),y=(E,_,S=0)=>{const P=new ht(E,_);return P.position.z=S,P.castShadow=!0,p.add(P),P};y(h,o),y(f,l);const w=y(M,l,-1.75);y(v,x,1.45),p.scale.setScalar(1.25),p.visible=!1,t.add(p),this.all.push({group:p,prop:w,lamp:x,at:new B,velocity:new B,aim:new B,state:"gone",timer:0,rest:0,over:0,phase:d*2.4,roll:0,nearest:99})}}reset(){this.awake=0;for(const e of this.all)e.state="gone",e.timer=0,e.group.visible=!1}threats(){return this.all.filter(e=>e.state==="lock"||e.state==="dive").map(e=>({at:e.at,heat:e.state==="dive"?1:1-Math.max(0,e.timer)}))}fell(e,t,i){const r=[];for(const s of this.all){if(s.state==="gone"||s.state==="fall")continue;const a=s.at.x-e.x,o=s.at.y-e.y-1,l=s.at.z-e.z,c=Math.hypot(a,o,l)||1;c>t||i&&c>5&&(a*i.x+o*i.y+l*i.z)/c<.6||(this.drop(s),r.push({x:s.at.x,y:s.at.y,z:s.at.z}))}return r}drop(e){e.state="fall",e.timer=3.4,e.velocity.multiplyScalar(.35)}update(e,t,i,r,s,a,o,l,c){let u=this.all.some(h=>h.state==="lock"||h.state==="dive");this.all.forEach((h,m)=>{if(h.timer-=e,h.rest=Math.max(0,h.rest-e),h.state==="gone"){if(!o||m>=this.awake||h.timer>0)return;const w=t*1.3+m*2.1;h.at.set(i.x+Math.cos(w)*95,Math.max(92,i.y+34),i.z+Math.sin(w)*95),h.velocity.set(-Math.cos(w)*14,0,-Math.sin(w)*14),h.state="circle",h.rest=3+m*2.5,h.over=0,h.group.visible=!0}const f=i.x-h.at.x,g=i.y+1-h.at.y,M=i.z-h.at.z,v=Math.hypot(f,g,M)||1;let d=1.6,p=17*a;if(h.state==="circle"||h.state==="climb"){const w=t*.42*(m%2===0?1:-1)+h.phase,E=s?30:17;this.want.set(i.x+Math.cos(w)*E,i.y+(s?13:12)+m*2.5,i.z+Math.sin(w)*E),this.want.y=Math.max(this.want.y,this.ground.floor(h.at.x,h.at.z,1e3)+7),h.state==="climb"&&h.timer<=0&&(h.state="circle"),v>70&&(p=26),o&&h.state==="circle"&&(s?(h.over=0,!u&&h.rest<=0&&v<uR&&this.ground.sight(h.at,i)>.98&&(h.state="lock",h.timer=1/a,u=!0,c.lock(h.at))):v<44&&(h.over+=e,h.over>3.4/a&&(h.over=-9,c.call(h.at))))}else if(h.state==="lock"){if(this.want.set(i.x,i.y+9,i.z),p=11,d=4,!s||!o)h.state="circle",h.rest=1.5;else if(h.timer<=0){const w=Math.min(1.1,v/_f)*.85;h.aim.set(i.x+r.x*w,i.y+1+r.y*w*.7,i.z+r.z*w),h.velocity.subVectors(h.aim,h.at).normalize().multiplyScalar(_f*(.94+a*.06)),h.state="dive",h.timer=v/_f+.75,h.nearest=v,c.dive(h.at)}}else if(h.state==="dive"){h.nearest=Math.min(h.nearest,v),this.want.set(i.x,i.y+1,i.z).sub(h.at).normalize().multiplyScalar(h.velocity.length()),v>9&&h.velocity.lerp(this.want,Math.min(1,e*.9));const w=c.balloon(h.at);w?(this.drop(h),c.crash(w,!0)):h.at.y<this.ground.floor(h.at.x,h.at.z,1e3)?(this.drop(h),c.crash(h.at,!1),h.velocity.multiplyScalar(-.5)):o&&v<2.5?(c.strike(h.at),h.state="climb",h.timer=3.5,h.rest=6/a):h.timer<=0&&(h.nearest<9&&c.miss(h.at),h.state="climb",h.timer=2.4,h.rest=4.5/a)}else if(h.velocity.y-=16*e,h.roll+=e*7,Math.random()<e*40&&l.emit({x:h.at.x,y:h.at.y,z:h.at.z,vx:0,vy:1,vz:0,life:.9,size:.5,r:1.2,g:.45,b:.2}),h.timer<=0||h.at.y<2){h.state="gone",h.timer=15/a,h.roll=0,h.group.visible=!1;return}if(h.state==="circle"||h.state==="climb"||h.state==="lock"){this.want.sub(h.at);const w=this.want.length()||1;this.want.multiplyScalar(Math.min(p,w*1.4)/w),h.velocity.lerp(this.want,Math.min(1,e*d))}h.at.addScaledVector(h.velocity,e),h.group.position.copy(h.at),h.state==="lock"?this.look.set(i.x,i.y+1,i.z):this.look.copy(h.at).add(h.velocity),this.look.distanceToSquared(h.at)>.01&&h.group.lookAt(this.look);const x=Math.sin(t*1.4+h.phase)*.22;h.group.rotateZ(h.state==="fall"?h.roll:x),h.prop.rotation.z+=e*(h.state==="fall"?4:26);const y=h.state==="lock"?Math.sin(t*34)>0?9:1.5:h.state==="dive"?9:h.state==="fall"?.2:2.6;h.lamp.emissiveIntensity=y,(h.state==="dive"||h.state==="lock")&&Math.random()<e*60&&l.emit({x:h.at.x,y:h.at.y,z:h.at.z,vx:0,vy:0,vz:0,life:.45,size:.4,r:2.2,g:.5,b:.25})})}}const yf="17.0",fR="0.021";function dR(){rt.fog_pars_vertex=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying float vFogHigh;
#endif`,rt.fog_vertex=`
#ifdef USE_FOG
  vFogDepth = length( mvPosition.xyz );
  vFogHigh = dot( viewMatrix[ 1 ].xyz, mvPosition.xyz ) + cameraPosition.y;
#endif`,rt.fog_pars_fragment=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying float vFogHigh;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
#endif`,rt.fog_fragment=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
  #else
    float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
  #endif
  float mistEye = exp( - clamp( cameraPosition.y, 0.0, 400.0 ) / ${yf} );
  float mistEnd = exp( - clamp( vFogHigh, 0.0, 400.0 ) / ${yf} );
  float mistRise = vFogHigh - cameraPosition.y;
  float mistMean = abs( mistRise ) < 0.5 ? mistEye : ( mistEye - mistEnd ) * ${yf} / mistRise;
  float mist = 1.0 - exp( - ${fR} * max( 0.0, mistMean ) * vFogDepth );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor * 1.5 + vec3( 0.004, 0.01, 0.012 ), mist * 0.82 );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`}const Mf=new We(1192763),xc=new B(-.55,.62,-.56).normalize(),pR=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,mR=`
uniform float uTime;
uniform float uFlash;
uniform float uWarm;
uniform vec3 uHaze;
uniform vec3 uMoon;
varying vec3 vDir;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
// Stars need a hash with no grain in it, or they fall into lines.
float scatter(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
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
  float star = step(0.9965, scatter(cell)) * smoothstep(0.12, 0.5, up);
  col += star * vec3(0.7, 0.85, 0.9) * (0.5 + 0.5 * sin(uTime * 2.0 + scatter(cell + 3.0) * 40.0));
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
}`;function gR(n){const e=new T0,t=new St(20,24,12),i=new Float32Array(t.attributes.position.count*3);for(let o=0;o<t.attributes.position.count;o+=1){const l=Math.min(1,Math.max(0,t.attributes.position.getY(o)/40+.5));i[o*3]=.03+l*.07,i[o*3+1]=.07+l*.17,i[o*3+2]=.09+l*.21}t.setAttribute("color",new Wt(i,3)),e.add(new ht(t,new jn({side:Rn,vertexColors:!0})));const r=(o,l,c,u,h,m,f)=>{const g=new jn;g.color.setRGB(h,m,f);const M=new ht(new St(u,12,8),g);M.position.set(o,l,c),e.add(M)};r(-10,12,-10,3,5,6.4,6),r(12,-2,6,2.4,7,3.4,1.4),r(-4,-3,14,2,5,2.6,1.2),r(6,3,-16,1.6,3.4,2.2,1.1),r(15,9,-4,1.4,1.6,3.6,3.4);const s=new rl(n.renderer),a=s.fromScene(e,.05).texture;return s.dispose(),a}function vR(n,e){dR();const t={uTime:{value:0},uFlash:{value:0},uWarm:{value:0},uHaze:{value:Mf.clone()},uMoon:{value:xc.clone()}},i=new ht(new St(800,40,24),new vn({uniforms:t,vertexShader:pR,fragmentShader:mR,side:Rn,depthWrite:!1,fog:!1}));i.renderOrder=-10,i.frustumCulled=!1,e.add(i);const r=new E0(Mf.getHex(),n.quality==="low"?.0052:.0042);e.fog=r,e.environment=gR(n),e.environmentIntensity=.75;const s=new L_(9422540,3812390,.95);e.add(s);const a=new cp(13233382,2.5),o=n.quality==="high"?2048:1024;a.shadow.mapSize.set(o,o);const l=n.quality==="high"?62:48;a.shadow.camera.left=-l,a.shadow.camera.right=l,a.shadow.camera.top=l,a.shadow.camera.bottom=-l,a.shadow.camera.near=1,a.shadow.camera.far=260,a.shadow.bias=-6e-4,a.shadow.normalBias=.06,e.add(a,a.target);let c=0,u=7,h=!1;const m=new We(2896432);return{update(f,g,M,v){h=!1,a.castShadow=n.quality!=="low",t.uTime.value+=f,u-=f,u<=0&&(u=13+Math.random()*16,c=1,h=!0),c=Math.max(0,c-f*1.9);const d=n.reducedMotion?0:c*(.6+.4*Math.sin(c*40));t.uFlash.value=d,t.uWarm.value=v,t.uHaze.value.copy(Mf).lerp(m,v*.55),r.color.copy(t.uHaze.value),s.intensity=.95+d*1.1+v*.25,i.position.copy(M);const p=Math.round(g.x/4)*4,x=Math.round(g.y/4)*4,y=Math.round(g.z/4)*4;a.target.position.set(p,x,y),a.position.set(p+xc.x*130,x+xc.y*130,y+xc.z*130)},struck:()=>h}}const bv=[10111542,4157299,14207396,2898498,12158286,6122342],ea=mn*(ai+.5);class xR{constructor(e,t){this.cars=[],this.boats=[],this.dummy=new At;const i=es(4242),r=ts(e),s=new ft({map:r.map,bumpMap:r.bump,bumpScale:.2,roughness:.32,metalness:.5,vertexColors:!0}),a=new Tt;a.add(new ke(2,.75,4.6),0,.72,0,16777215),a.add(new Ve(1.1,1.35,.75,4,1).rotateY(Math.PI/4).scale(.95,1,1.5),0,1.45,-.2,3753290);for(const[f,g]of[[-.95,1.5],[.95,1.5],[-.95,-1.5],[.95,-1.5]])a.add(new Ve(.42,.42,.3,10),f,.42,g,1382683,0,0,Math.PI/2);const o=e.quality==="low"?60:130;this.bodies=new Mi(a.build(s).geometry,s,o);const l=new Tt;for(const f of[-1,1])l.add(new ke(.42,.26,.1),f*.68,.8,2.32,new We(5,4,2.6)),l.add(new ke(.4,.2,.1),f*.7,.82,-2.32,new We(4.5,.45,.25));l.add(new hl(1.9,14).rotateX(-Math.PI/2).scale(1,1,2.1),0,.06,7,new We(.75,.56,.32));const c=new jn({vertexColors:!0,blending:Ti,transparent:!0,depthWrite:!1});this.lamps=new Mi(l.build(c).geometry,c,o);for(let f=0;f<o;f+=1){const g=Math.floor(i()*(ai*2+2))-ai-.5,M=i()<.5?1:-1;this.cars.push({along:i()<.5,lane:g*mn+M*2.5,s:(i()*2-1)*ea,way:M,pace:8+i()*7,speed:0,stalled:i()<.28}),this.bodies.setColorAt(f,new We(bv[Math.floor(i()*bv.length)]))}const u=new Tt;u.add(new Ve(3.4,2.4,2.6,12).scale(1,1,3.4),0,1,0,8010540),u.add(new Ve(3.5,3.5,.3,12).scale(1,1,3.4),0,2.3,0,14866104),u.add(new ke(3.4,3,5),0,3.9,-4,14866104),u.add(new Ve(.8,.9,3.4,12),0,6.6,-4.6,12867375),u.add(new Ve(.12,.16,9,6),0,7,4,3095098),this.hulls=new Mi(u.build(s).geometry,s,9);const h=new Tt;h.add(new St(.5,8,6),0,11.6,4,new We(4,3,1.7));for(const f of[-1,1])h.add(new ke(.1,.8,3.4),f*1.75,4.2,-4,new We(2.2,1.5,.75));const m=new jn({vertexColors:!0,fog:!1});this.lanterns=new Mi(h.build(m).geometry,m,9);for(let f=0;f<9;f+=1){const g=f/9*Math.PI*2+i()*.5,M=ea*1.42+20+i()*50;this.boats.push({x:Math.cos(g)*M,z:Math.sin(g)*M,turn:i()*6,phase:i()*6})}for(const f of[this.bodies,this.lamps,this.hulls,this.lanterns])f.frustumCulled=!1,t.add(f);this.lamps.renderOrder=2}update(e,t,i){const{dummy:r}=this;r.rotation.set(0,0,0),this.cars.forEach((s,a)=>{const o=s.along?s.s:s.lane,l=s.along?s.lane:s.s,c=i[ju(o,l)];s.speed+=((c>.6&&!s.stalled?s.pace:0)-s.speed)*Math.min(1,e*.7),s.s+=s.way*s.speed*e,s.s>ea?s.s=-ea:s.s<-ea&&(s.s=ea),r.position.set(o,0,l),r.rotation.set(0,(s.along?Math.PI/2:0)+(s.way>0?0:Math.PI),0),r.scale.setScalar(1),r.updateMatrix(),this.bodies.setMatrixAt(a,r.matrix);const u=c>.3?s.stalled?0:1:s.stalled&&Math.sin(t*4+a)>.2?1:0;r.scale.setScalar(u),r.updateMatrix(),this.lamps.setMatrixAt(a,r.matrix)}),r.scale.setScalar(1),this.boats.forEach((s,a)=>{r.position.set(s.x,-3+Math.sin(t*.8+s.phase)*.35,s.z),r.rotation.set(Math.sin(t*.6+s.phase)*.03,s.turn+Math.sin(t*.1+s.phase)*.2,Math.sin(t*.9+s.phase)*.06),r.updateMatrix(),this.hulls.setMatrixAt(a,r.matrix),this.lanterns.setMatrixAt(a,r.matrix)});for(const s of[this.bodies,this.lamps,this.hulls,this.lanterns])s.instanceMatrix.needsUpdate=!0}}const _R=8,yR=5.5,MR=7,SR=.16,wR=.08,Av=.34,_c=32,Sf=4,co=2,ER=20,Rv=.1,yc=17,wf=.7,Cv=["health","coils","cables","lit","dash","score"],TR=new Map([["breeze",{harm:.16,drain:92,pace:.85,shrikes:[1,2,2],band:.2}],["clear",{harm:.26,drain:78,pace:1,shrikes:[1,2,3],band:.16}],["storm",{harm:.3,drain:64,pace:1.15,shrikes:[2,3,5],band:.12}]]),Pv={harm:.16,drain:92,pace:.85,shrikes:[1,2,2],band:.2},bR={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main() { gl_FragColor = vec4(clamp(texture2D(tDiffuse, vUv).rgb, vec3(0.0), vec3(6.0)), 1.0); }"};function AR(n){const e=new T0,t=new Yn(62,16/9,.15,1e3);n.renderer.toneMappingExposure=1.15;const i=dA(),r=new pA(i.solids),s=vR(n,e),a=TA(n,e,i),o=XA(n,e,i),l=new $A(n,e,i,r),c=new UA(n,e,i),u=new dp(n.quality==="low"?700:1800);e.add(u.points);const h=WA(n);e.add(h.group);const m=new cR(h.cloth);e.add(m.mesh);const f=new VA(n,e,[...a.patches,...i.generators.map(D=>({x:D.x,y:D.y,z:D.z,wide:8.4,deep:6.4})),...i.coils.map(D=>({x:D.x,y:D.y,z:D.z,wide:2.6,deep:2.6})),...i.winches.map(D=>({x:D.x,y:D.y,z:D.z,wide:3.6,deep:3.6}))]),g=new zA(n,e,i),M=new xR(n,e),v=NA(n),d=new hR(n,e,r),p=new CA(n,e,i,r,l.spots[1]),x=new FA(n.reducedMotion?.7:1.6);e.add(x.mesh);const y=lR(n,e),w=new HA(n),E=new N_(16769968,90,46,.5,.6,1.2),_=new lp(16763024,7,13,1.5),S=new lp(16777215,0,60,1.4);e.add(E,E.target,_,S);const P=new ht(new Ve(.028,.028,1,6).translate(0,.5,0),new jn({color:10485744}));P.visible=!1,P.frustumCulled=!1,e.add(P);let T=0,N=.2,L=0,H=0,b=0,F=0,k=1,I=1,z=0,U=0,X=0,R=0,V=0,te=0,Z=!1,ee=0,ue=!1,se=!1,fe=Pv,ye=fe.harm,$e=fe.drain,Ue=fe.pace,Se=0,Me=0,Ie=0,Xe=0,Ke=0,ze=0,Pe=.5,ct=0,mt=0,st=0,it=0,Nt=9,K=.1,qt=!1;const je=[];let xt=0,Ne=0,_t=0,Be=0,Ze="",O=0,A=0,j=0,me=0,de=62,Te=!1,Ae=!1,he=0;const oe=new B,ge=new B,G=new B(0,0,-1),ce=new B,le=new B,Ce=new B(0,1,0),Ee=new Re,q=D=>{n.reducedMotion||(L=Math.max(L,D))},Q=(D,Y,re)=>{const ve=Math.hypot(D.x-W.at.x,D.y-W.at.y,D.z-W.at.z)<3;S.position.set(D.x,D.y+(ve?4.2:.8),D.z),S.color.set(Y),S.intensity=re*(n.reducedMotion?.3:1)*(ve?.35:1)},pe=(D,Y)=>{je.unshift({at:{x:D.x,y:D.y+1.4,z:D.z},text:Y,life:1.4}),je.length>4&&je.pop()},J=(D,Y,re)=>{F+=D,pe(Y,`${re} +${D}`)},xe=(D,Y)=>ue||R>0?!1:(k=Math.max(0,k-D),Ze=Y,V=1,R=1.8,q(.45),Ke=n.reducedMotion?0:.12,Me=0,Se=Math.max(0,Se-Av),Q(W.at,16734774,120),pe(W.at,`Health -${Math.round(D*100)}`),!0),W=new jA(r,D=>{v.play(D);const{x:Y,y:re,z:ve}=W.at;D==="throw"?(xt+=1,w.done("hook"),W.line&&Q(W.line,8385504,40)):D==="land"?u.burst(Y,re+.1,ve,8,3,.5,.35,.3,.34,.32):D==="thud"?(u.burst(Y,re+.1,ve,22,6,.5,.35,.3,.34,.32),re>wf&&(q(.4),xe(ye*.6,"A hard landing finished you."))):D==="bump"?q(.25):D==="jump"?u.burst(Y,re+.1,ve,6,2.5,.35,.3,.3,.34,.32):D==="open"?(w.done("jump"),w.done("wing"),u.burst(Y,re+2,ve,14,5,.4,.25,.9,.7,.5)):D==="dash"&&(R=Math.max(R,.45),Nt=0,n.reducedMotion||(de+=7),Q(W.at,8385504,50),u.burst(Y,re+1,ve,14,8,.4,.22,.2,.5,.46))}),we=(D,Y,re)=>{ue||(ue=!0,se=D,v.play(D?"win":"lose"),v.crank(0),n.store.set("best",Math.max(Math.floor(F),Number(n.store.get("best"))||0)),n.end({won:D,title:Y,reason:re,results:[{label:"Time",value:`${Math.floor(b/60)}:${String(Math.floor(b%60)).padStart(2,"0")}`},{label:"Districts lit",value:`${X} of 3`},{label:"Balloons skimmed",value:String(Ie)},{label:"Thieves put down",value:String(_t)},{label:"Lines thrown",value:String(xt)},{label:"Highest point",value:`${Math.round(Be)} m`}]}))},ot=()=>{let D=-1,Y=1/0;o.generators.forEach((re,ve)=>{if(re.running)return;const _e=Math.hypot(re.at.x-W.at.x,re.at.z-W.at.z)-(ve===me?26:0);_e<Y&&(Y=_e,D=ve)}),me=D},Ct=D=>{Ne+=1,v.play("pop",D),u.burst(D.x,D.y,D.z,40,9,.8,.35,.6,2.2,2)},It=D=>{if(p.state!=="moored"||p.winches[D].cut)return;p.cut(D,x);const Y=p.winches[D].at;v.play("cable",Y),J(300,Y,"Cable cut"),Q(Y,16756848,130),q(.4),I=Math.min(1,I+.5),k=Math.min(1,k+.15),u.burst(Y.x,Y.y+1.5,Y.z,70,12,1.2,.3,2.4,1.3,.5,-5),p.left>0?w.say(p.left===1?"One cable left. The Hoard is listing.":"A cable is away. Two more hold the Hoard to the Beacon.",4.5,3):(v.play("horn"),w.say("The Hoard is adrift. Climb the Harbour Beacon and crank it.",7,3))},Yt=()=>{Se=0,te=.15,Ke=n.reducedMotion?0:.16,v.play("arc"),q(.5),Q(W.at,8382704,110);const D={x:W.at.x,y:W.at.y+1.2,z:W.at.z},Y=l.fell(W.at,_c-6,9),re=d.fell(W.at,_c+8,null),ve=c.arc(W.at,_c-8);for(const He of[...Y,...re])x.strike(D,He,5236462,.09,.45),u.burst(He.x,He.y,He.z,20,7,.6,.3,.6,2.2,2.2);for(const He of ve)x.strike(D,He,5236462,.08,.4),Ct(He);for(let He=0;He<5;He+=1){const at=Math.random()*Math.PI*2;x.strike(D,{x:D.x+Math.cos(at)*9,y:D.y+Math.random()*5-1,z:D.z+Math.sin(at)*9},5236462,.05,.3)}const _e=Y.length+re.length;_t+=_e,J(50+_e*90+ve.length*30,W.at,"Arc"),p.winches.forEach((He,at)=>{Math.hypot(He.at.x-W.at.x,He.at.y-W.at.y,He.at.z-W.at.z)<13&&(x.strike(D,He.at,6281446,.1,.4),It(at))})},fn=()=>{if(Se>=1){Yt();return}if(I<Rv){v.play("dud"),w.say("The battery is too low to flash. Find a cell or skim a balloon.",2.5,2);return}I-=Rv,te=1,v.play("flash");const D=Math.hypot(G.x,G.z)||1,Y=l.dazzle(W.at,G.x/D,G.z/D,yc);Y>0&&(_t+=Y,J(Y*50,W.at,"Dazzled"),v.play("daze"));for(const re of d.fell(W.at,yc+15,G))_t+=1,J(90,re,"Shrike blinded"),v.play("daze",re),u.burst(re.x,re.y,re.z,24,7,.6,.3,2,1.6,.8);for(const re of c.flash(W.at,G,yc+7))Ct(re),J(30,re,"Popped");u.burst(W.at.x+G.x*1.5,W.at.y+1.6+G.y,W.at.z+G.z*1.5,18,8,.3,.3,2,1.8,1.3)},Ln=D=>{Me+=1,Ie+=1;const Y=Se;Se=Math.min(1,Se+Av),I=Math.min(1,I+.1),W.charges=Math.min(No,W.charges+1),J(60*Math.min(5,Me),D,Me>1?`Skim x${Math.min(5,Me)}`:"Skim");const re={x:W.at.x,y:W.at.y+1.6,z:W.at.z};for(let ve=0;ve<2;ve+=1)x.strike(D,re,8385504,.1,.4);Q(re,8385504,110),u.burst(re.x,re.y,re.z,22,6,.6,.25,.6,2.2,2),v.play("skim"),Y<1&&Se>=1&&(v.play("full"),w.teach("arc")||w.say(`Static full. ${w.key("secondary")} lets off an arc.`,3,1))},fi=(D,Y)=>Math.hypot(D.x-W.at.x,D.z-W.at.z)<Y&&Math.abs(D.y-W.at.y)<3,di=()=>{for(const D of o.coils)D.taken||!fi(D.at,2.3)||(D.taken=!0,U+=1,I=Math.min(1,I+.35),J(100,D.at,"Coil"),Q(D.at,16756848,90),v.play("coil"),u.burst(D.at.x,D.at.y+1.5,D.at.z,30,6,.8,.25,2.2,1.1,.5),w.say(U>=co?"Two coils. Fit them to a generator and crank it.":"Copper coil recovered. A generator needs two.",3.5,2));for(const D of o.cells)D.taken||!fi(D.at,1.8)||(D.taken=!0,I=Math.min(1,I+.45),J(20,D.at,"Battery"),Q(D.at,16761946,60),v.play("cell"),u.burst(D.at.x,D.at.y+1,D.at.z,20,5,.6,.22,2,1.5,.6))},$t=D=>{const Y=o.generators[D];Y.running=!0,Y.charge=1,X+=1,I=1,k=Math.min(1,k+.35),J(400,Y.at,"District lit"),a.setPower(Y.district,!0),v.play("power"),q(.3),Q({x:Y.at.x,y:Y.at.y+4,z:Y.at.z},16763024,500),u.burst(Y.at.x,Y.at.y+3,Y.at.z,90,13,1.4,.3,2.2,1.6,.7,-4),d.awake=fe.shrikes[X-1];const re=fv[Y.district];X===3?(v.play("horn"),w.say(`${re} is lit, and the Magpies have had enough. Their airship is coming for the Beacon.`,6,3)):X===1?w.say(`${re} is lit, and its roof vents blow warm again: glide over one to climb. The Magpies have sent up a Shrike.`,6.5,3):w.say(`${re} is lit. One district is still dark, and more Shrikes are up.`,5,3)},In=()=>{const D=(Y,re)=>Math.hypot(Y.x-W.at.x,Y.z-W.at.z)<re&&Math.abs(Y.y-W.at.y)<1.6;for(let Y=0;Y<o.generators.length;Y+=1){const re=o.generators[Y];if(!(re.running||!D(re.at,5.2))){for(;re.fitted<co&&U>0;)re.fitted+=1,U-=1,J(50,re.at,"Fitted"),v.play("fit"),Q(re.at,16756848,80);return re.fitted<co?(j<=0&&(j=6,w.say(re.fitted===0?"This generator is missing both its coils. The Magpies have them.":"This generator needs one more coil.",3,1)),null):{kind:"generator",index:Y,at:re.at,lift:3.6,charge:re.charge}}}if(p.state==="moored"){const Y=p.winches.findIndex(re=>!re.cut&&D(re.at,3.6));if(Y>=0)return{kind:"winch",index:Y,at:p.winches[Y].at,lift:2.4,charge:p.winches[Y].charge}}return p.state==="broken"&&!o.beaconLit&&D(i.beacon,8)?{kind:"beacon",index:0,at:i.beacon,lift:3,charge:o.beaconCharge}:null},Nn=(D,Y)=>{D.charge=Math.max(0,Math.min(1,Y)),D.kind==="generator"?o.generators[D.index].charge=D.charge:D.kind==="winch"?p.winches[D.index].charge=D.charge:o.beaconCharge=D.charge},Dn=()=>{Pe=(ze+.35+Math.random()*.4)%1},ei=(D,Y)=>{const re=Z;Z=!1,ct=Math.max(0,ct-D);for(const He of o.generators)He.running||(He.charge=Math.max(0,He.charge-D*.03));const ve=In();if(!ve)return null;if(!Y.held("use")||W.mode!=="ground")return j<=0&&(j=5,w.say(`Hold ${w.key("use")} to crank`,3,1)),ve;Z=!0,re||(ze=0,Dn());const _e=ve.kind==="generator"?_R:ve.kind==="winch"?yR:MR;return ze=(ze+D*.62*(.85+Ue*.15))%1,ct<=0&&Nn(ve,ve.charge+D/_e),Y.pressed("dash")&&ct<=0&&(Math.abs((ze-Pe+1.5)%1-.5)<fe.band/2+.015?(Nn(ve,ve.charge+SR),J(40,ve.at,"Surge"),v.play("surge"),Q({x:ve.at.x,y:ve.at.y+2,z:ve.at.z},8385504,160),u.burst(ve.at.x,ve.at.y+2.4,ve.at.z,26,8,.6,.25,.8,2.2,2,-6),Dn()):(ct=.7,Nn(ve,ve.charge-wR),v.play("slip"),q(.25),Q({x:ve.at.x,y:ve.at.y+1.5,z:ve.at.z},16734774,110),pe(ve.at,l.alert(W.at,30)>0?"Slipped, and they heard":"Slipped"))),W.heading=Math.atan2(ve.at.x-W.at.x,ve.at.z-W.at.z),ve.charge>=1?(Z=!1,ve.kind==="generator"?$t(ve.index):ve.kind==="winch"?It(ve.index):pl(),null):ve},pl=()=>{st=Sf,o.beaconLit=!0,a.setPower(sl,!0),d.fell(i.beacon,400,null),d.awake=0,z=1,F+=1e3+Math.round(Math.max(0,600-b)*2+k*300),v.play("power"),v.crank(0),Q({x:i.beacon.x,y:i.beacon.y+5,z:i.beacon.z},16765066,260),u.burst(i.beacon.x,i.beacon.y+7,i.beacon.z,140,20,1.8,.35,2.4,1.8,.8,-3),w.say("The Beacon is turning. Every ship in the bay can see the harbour again.",Sf,9)},ns=(D,Y)=>{const re=W.mode==="glide"||W.mode==="zip";ge.set(W.at.x,W.at.y+(re?1.9:1.75),W.at.z),Y?oe.copy(ge):(oe.x=ge.x,oe.z=ge.z,oe.y+=(ge.y-oe.y)*(1-Math.exp(-D*16)));const ve=t.aspect<.8,_e=(re?8.6:6.6)*(ve?1.3:1),He=Math.cos(N)*_e,at=re?0:.7;ge.set(oe.x+Math.sin(T)*He+Math.cos(T)*at,oe.y+Math.sin(N)*_e+.4,oe.z+Math.cos(T)*He-Math.sin(T)*at);const et=r.sight(oe,ge,null,.3);t.position.lerpVectors(oe,ge,Math.max(.12,et*.97)),L>.001&&(t.position.x+=(Math.random()-.5)*L,t.position.y+=(Math.random()-.5)*L,L*=Math.max(0,1-D*7)),G.set(-Math.sin(T)*Math.cos(N-.08),-Math.sin(N-.08),-Math.cos(T)*Math.cos(N-.08)),ce.copy(t.position).add(G),t.lookAt(ce),ve&&t.rotateX(-.13),re&&!n.reducedMotion&&t.rotateZ(-W.bank*.16);const lt=n.reducedMotion?0:Math.min(15,Math.max(0,W.velocity.length()-14)*.75);de+=(62+lt-de)*(Y?1:Math.min(1,D*4)),Math.abs(t.fov-de)>.02&&(t.fov=de,t.updateProjectionMatrix()),t.updateMatrixWorld()},ji=D=>{H+=D,V=Math.max(0,V-D*2.2),te=Math.max(0,te-D*3.4),S.intensity*=Math.max(0,1-D*6);for(const tt of je)tt.life-=D;for(;je.length>0&&je[je.length-1].life<=0;)je.pop();const{at:Y,velocity:re}=W,ve=W.mode==="glide",_e=Z?"crank":W.mode,He=Math.hypot(re.x,re.z);h.group.position.copy(Y),h.group.rotation.y=W.heading,h.update(D,{stance:_e,time:H,pace:W.mode==="ground"?Math.min(1,He/Cu):0,pitch:ve?W.pitch:0,bank:ve?W.bank:0,rolling:W.rolling,hurt:ue||st>0?0:R-.45}),h.group.updateMatrixWorld(!0);const at=I>0?.35+.65*Math.min(1,I*3):.08+(Math.sin(H*21)>.6?.2:0);if(h.lamp(at),E.intensity=90*at*(Z?.3:1)+(n.reducedMotion?90:900)*te,_.intensity=7*(.4+at*.6),E.position.set(Y.x+G.x*1.9,Y.y+1.7+G.y*1.9,Y.z+G.z*1.9),E.target.position.set(Y.x+G.x*13,Y.y+1.5+G.y*13,Y.z+G.z*13),_.position.set(Y.x-G.x*2.2,Y.y+1.6,Y.z-G.z*2.2),P.visible=W.mode==="zip"&&W.line!==null,W.line&&P.visible&&(h.wrist.getWorldPosition(le),ce.set(W.line.x,W.line.y,W.line.z).sub(le),P.position.copy(le),P.scale.set(1,Math.max(.1,ce.length()),1),P.quaternion.setFromUnitVectors(Ce,ce.normalize())),A-=D,A<=0&&ve){A=.025;const tt=.12+Math.min(1,W.airspeed/30)*.4;for(const gt of h.tips)gt.getWorldPosition(ce),u.emit({x:ce.x,y:ce.y,z:ce.z,vx:0,vy:0,vz:0,life:.7,size:.14,r:tt,g:tt*1.25,b:tt*1.2})}if(Math.random()<D*14){const tt=Math.random()*Math.PI*2,gt=4+Math.random()*26;u.emit({x:Y.x+Math.cos(tt)*gt,y:Y.y-2+Math.random()*9,z:Y.z+Math.sin(tt)*gt,vx:4,vy:-.4,vz:1.6,life:2.6,size:.1,r:.16,g:.24,b:.25})}Se>=1&&Math.random()<D*26&&u.emit({x:Y.x+(Math.random()-.5)*2,y:Y.y+.4+Math.random()*1.8,z:Y.z+(Math.random()-.5)*2,vx:0,vy:1,vz:0,life:.22,size:.24,r:.6,g:2.2,b:2});const et=p.state==="coming"||p.state==="moored";for(K+=((se||st>0?0:et?1:p.state==="broken"?.35:.1+X*.22)-K)*Math.min(1,D*.5),y.update(H,t.position,K,re),he+=D*K*(n.quality==="low"?30:80);he>1;){he-=1;const tt=Math.random()*Math.PI*2,gt=1.5+Math.random()*13,Un=Y.x+Math.cos(tt)*gt,zn=Y.z+Math.sin(tt)*gt,bi=r.floor(Un,zn,Y.y+2);bi>Y.y-9&&bi>1&&u.emit({x:Un,y:bi+.07,z:zn,vx:0,vy:1.1,vz:0,life:.17,size:.13,r:.3,g:.42,b:.43,lift:-8})}if(x.update(D,t.position),s.update(D,Y,t.position,(a.power[0]+a.power[1]+a.power[2]+a.power[sl])/4),s.struck()){v.play("thunder");const tt=T+Math.PI+(Math.random()-.5)*1.7,gt={x:Y.x+Math.sin(tt)*420,y:4,z:Y.z+Math.cos(tt)*420},Un={x:gt.x+(Math.random()-.5)*130,y:290,z:gt.z+(Math.random()-.5)*130};x.strike(Un,gt,10475748,1.5,.5,20);const zn={x:(Un.x+gt.x)/2,y:150,z:(Un.z+gt.z)/2};x.strike(zn,{x:zn.x+(Math.random()-.5)*190,y:40,z:zn.z+(Math.random()-.5)*90},8372432,.8,.38,12)}M.update(D,H,a.power);const lt=g.update(D,H,Y,t.position);lt&&v.play("flock",lt),h.knot.updateWorldMatrix(!0,!1),m.update(D,h.knot,Math.min(1,re.length()/26)),m.mesh.visible=h.group.visible,f.begin();const Ft=r.floor(Y.x,Y.z,Y.y),Ge=Y.y-Ft;Ge<46&&Ft>1&&f.put(Y.x,Ft,Y.z,Ge<.6?1.5:Math.max(.9,2.5-Ge*.03)),l.stand(f),f.end(),a.update(D,H,t.position,u),o.update(D,H,Y,p.state==="broken",u),n.renderer.getDrawingBufferSize(Ee),u.update(D,Ee.y,t.fov);let Kt=0;for(const tt of o.generators)tt.running&&(Kt=Math.max(Kt,1-Math.hypot(tt.at.x-Y.x,tt.at.y-Y.y,tt.at.z-Y.z)/40));const yt=ue?0:Math.max(l.chasing>0||mt>0?1:l.notice*.6,d.threats().length>0?.9:0,k<.3?.7:0,I<=0?.8:0);v.update(D,{lit:X,rush:W.mode==="ground"?0:Math.min(1,re.length()/32),hum:c.hum,engine:Kt,danger:yt,siege:et,rain:K,ear:Y,yaw:T,ship:Math.max(0,1-Math.hypot(p.at.x-Y.x,p.at.y-Y.y,p.at.z-Y.z)/190)})},Ns=(D,Y)=>{const re=Math.hypot(W.at.x-D.x,W.at.z-D.z)||1;W.shove((W.at.x-D.x)/re*9,Y,(W.at.z-D.z)/re*9)},Ds={prod(D){return xe(ye*.8,"The Magpies caught you on their roof.")?(v.play("hurt"),Ns(D,6),!0):!1},noticed(){v.play("noticed")},swing(){v.play("swing")}},Us={lock(D){v.play("lock",D),w.teach("shrike")},dive(D){v.play("dive",D)},strike(D){if(Nt<.6){ml(D);return}xe(ye*.9,"A Shrike knocked you out of the air.")&&(v.play("hurt"),u.burst(W.at.x,W.at.y+1,W.at.z,26,8,.6,.3,2,.8,.4),Ns(D,-5))},miss(D){Nt<1.6&&ml(D)},call(D){l.alert(W.at,32)!==0&&(v.play("call",D),x.strike(D,{x:W.at.x,y:W.at.y+1,z:W.at.z},16734774,.05,.5),w.say("A Shrike has cried out over you. The Magpies here are looking.",3.5,2))},crash(D,Y){v.play("crash",D),Y&&Ct(D),_t+=1,J(150,D,Y?"Shrike fried":"Shrike wrecked"),Q(D,16752736,220),u.burst(D.x,D.y,D.z,50,11,1,.35,2.2,1,.5,-6)},balloon(D){return c.hit(D,3)}},ml=D=>{Nt=9,Se=Math.min(1,Se+.15),J(60,D,"Dodged"),Q(D,8385504,90)},Ha={marked(D){mt=1.2,v.play("marked"),Q(D,16734774,120)},struck(D){mt=0,v.play("bolt",D),q(.6),Q(D,12451071,260),u.burst(D.x,D.y+.5,D.z,80,14,.9,.35,1.2,2.2,2.4);const Y=l.fell(D,qc+1.5,9);Y.length>0&&(_t+=Y.length,J(120*Y.length,D,"Struck by their own bolt")),p.winches.forEach((re,ve)=>{re.cut||Math.hypot(re.at.x-D.x,re.at.z-D.z)>qc+1||Math.abs(re.at.y-D.y)>3||(re.charge=Math.min(1,re.charge+.5),re.charge>=1?It(ve):pe(re.at,"The bolt burned the winch"))}),Math.hypot(W.at.x-D.x,W.at.y-D.y,W.at.z-D.z)<qc&&xe(ye*1.1,"The airship called a bolt down on you.")&&(v.play("hurt"),Ns(D,8))},moored(){ue||(l.land(),v.play("horn"),q(.3),w.say("The Hoard has moored over the Beacon. Free the three red cables at their winches.",6,3))}},th=()=>{const D=W.mode==="glide";b>.6&&w.teach("jump",!0),W.mode==="air"&&W.velocity.y<6&&w.teach("wing",!0),D&&it>1&&w.teach("glide"),W.aim&&it>4&&W.mode!=="zip"&&w.teach("hook",!0),l.near(W.at,19)&&w.teach("magpie"),D&&xt>0&&c.nearest(W.at)<38&&w.teach("skim"),Z&&ee>.6&&w.teach("surge"),p.state==="moored"&&p.winches.some(Y=>!Y.cut&&Math.hypot(Y.at.x-W.at.x,Y.at.z-W.at.z)<40)&&w.teach("winch")},Ga=D=>{const Y=n.hud,re=me>=0?o.generators[me]:null,ve=[];if(X===3)if(p.state==="broken"){const _e=Math.hypot(W.at.x-i.beacon.x,W.at.z-i.beacon.z)<9&&W.at.y>i.beacon.y-1;Y.objective(_e?"Crank the Harbour Beacon":"Climb the Harbour Beacon"),_e||ve.push({at:{x:i.beacon.x,y:i.beacon.y+5,z:i.beacon.z},label:"Harbour Beacon",kind:"beacon"})}else if(p.state==="moored"){Y.objective(`Free the Beacon: ${p.left} cable${p.left===1?"":"s"} left`);for(const _e of p.winches)!_e.cut&&!((D==null?void 0:D.kind)==="winch"&&D.at===_e.at)&&ve.push({at:{x:_e.at.x,y:_e.at.y+3,z:_e.at.z},label:"Winch",kind:"winch"})}else Y.objective("Get back to the Beacon: the Hoard is coming");else if(re){const _e=co-re.fitted-U,He=fv[re.district];if(Y.objective(_e<=0?`Crank the ${He} generator`:`${He}: find ${_e} coil${_e===1?"":"s"}`),_e>0){const at=o.coils.filter(lt=>!lt.taken),et=at.filter(lt=>lt.district===re.district);for(const lt of et.length>=_e?et:at)ve.push({at:{x:lt.at.x,y:lt.at.y+3,z:lt.at.z},label:"Coil",kind:"coil"})}(D==null?void 0:D.kind)!=="generator"&&ve.push({at:{x:re.at.x,y:re.at.y+5.4,z:re.at.z},label:"Generator",kind:"generator"})}if(I<.35){let _e=null,He=150;for(const at of o.cells){const et=at.taken?1/0:Math.hypot(at.at.x-W.at.x,at.at.y-W.at.y,at.at.z-W.at.z);et<He&&(He=et,_e=at.at)}_e&&ve.push({at:{x:_e.x,y:_e.y+1.5,z:_e.z},label:"Battery cell",kind:"cell"})}if(Y.meter("health","Health",k),Y.meter("battery","Battery",I),Y.meter("static","Static",Se),X===3&&!qt){qt=!0;for(const _e of Cv)Y.counter(_e,"",null)}Y.counter("health","Health",String(Math.ceil(k*100))),X===3?Y.counter("cables","Cables",`${3-p.left} / 3`):Y.counter("coils","Coils",String(U)),Y.counter("lit","Districts",`${X} / 3`),Y.counter("dash","Boosts",String(W.charges)),Y.counter("score","Score",String(Math.floor(F))),iR(Y.canvas,Y.layout(),{camera:t,markers:ve,juno:W.at,health:k,hurt:V,cold:I<=0?1:0,hook:W.aim&&W.mode!=="zip"&&!Z?W.aim.point:null,dial:D&&(Z||D.charge>.01)?{at:{x:D.at.x,y:D.at.y+D.lift,z:D.at.z},progress:D.charge,needle:ze,band:Pe,width:fe.band,live:Z&&ct<=0}:null,notice:l.notice,watch:p.watch,marked:mt>0,threats:d.threats(),pops:je,reducedMotion:n.reducedMotion,time:H})};let C=null;const $=new Re;let ae="";const ne=D=>{if(n.quality==="low"){D.render(e,t);return}D.getDrawingBufferSize($),C||(C=new oA(D,new Vn($.x,$.y,{type:Gn,samples:n.quality==="high"?4:0})),C.addPass(new cA(e,t)),C.addPass(new X_(bR)),C.addPass(new Da(new Re($.x/2,$.y/2),.42,.6,.95)),C.addPass(new lA));const Y=`${$.x}x${$.y}`;Y!==ae&&(ae=Y,C.setSize($.x,$.y)),C.render()},ie=()=>{W.reset(i.start.x,i.start.y,i.start.z,Math.PI),T=.25,N=.16},De=()=>{Ae=!0,W.reset(i.start.x,i.start.y,i.start.z-16.6,Math.PI),a.reset(),o.reset(),p.reset(),d.reset(),l.reset(),c.reset(),X=0,R=0,I=1,k=1,Se=0,T=0},qe=D=>{Le+=D*(n.reducedMotion?.03:.11);const Y=t.aspect<.8;T=.34+Math.sin(Le)*.16;const re=Y?7.5:5.6;t.position.set(W.at.x+Math.sin(T)*re,W.at.y+2.1+Math.sin(Le*.7)*.25,W.at.z+Math.cos(T)*re),t.lookAt(W.at.x,W.at.y+1.9,W.at.z),Y?t.rotateX(-.3):t.rotateY(t.aspect>1.2?.36:0)};let Le=0;return ie(),ns(0,!0),{scene:e,camera:t,render:ne,start(D){fe=TR.get(D.difficulty)??Pv,ye=fe.harm,$e=fe.drain,Ue=fe.pace,Se=0,Me=0,Ie=0,Xe=0,Ke=0,ze=0,ct=0,mt=0,st=0,it=0,Nt=9,K=.1,je.length=0,S.intensity=0,Te=!0,Ae=!1,g.reset(),ie(),b=0,F=0,k=1,I=1,z=0,U=0,X=0,R=0,V=0,te=0,L=0,Z=!1,ee=0,ue=!1,se=!1,xt=0,Ne=0,_t=0,Be=i.start.y,Ze="",O=0,j=0,me=0,a.reset(),o.reset(),l.reset(),c.reset(),d.reset(),p.reset(),x.clear(),w.reset(),qt=!1;for(const Y of Cv)n.hud.counter(Y,"",null);if(u.clear(),v.crank(0),ns(0,!0),Number(n.store.get("wins"))>0)for(const Y of["jump","wing","glide","hook"])w.done(Y)},update(D,Y){if(st>0){st-=D,Z=!1,W.velocity.set(0,0,0);const tt=1-Math.max(0,st)/Sf,gt=(9+tt*tt*62)*(t.aspect<.8?1.45:1);T+=D*(n.reducedMotion?.05:.22),oe.set(i.beacon.x,i.beacon.y+3+tt*4,i.beacon.z),t.position.set(oe.x+Math.sin(T)*gt,oe.y+2+tt*24,oe.z+Math.cos(T)*gt),t.lookAt(oe),t.updateMatrixWorld(),l.lent=p.state==="moored",l.update(D,H,W.at,0,1,!1,u,Ds),d.update(D,H,W.at,W.velocity,!1,1,!1,u,Us),c.update(D,H,W.at,0,t,u,!1,!1),p.update(D,H,X,W.at,W.velocity,1,!1,u,x,Ha),w.update(D,Y.device),ji(D),je.length=0,n.hud.objective("The Harbour Beacon is lit"),n.hud.counter("score","Score",String(Math.floor(F))),Ev(n.hud.canvas),st<=0&&(n.store.set("wins",(Number(n.store.get("wins"))||0)+1),we(!0,"Halden Quay is lit","Three generators running, the airship cut loose, and the Harbour Beacon turning over the water."));return}const re=Ke>0?D*.3:D;Ke=Math.max(0,Ke-D),b+=D,Nt+=re,mt=Math.max(0,mt-re),Xe=W.mode==="ground"?Xe+re:0,Xe>.6&&(Me=0),W.mode==="glide"&&(it+=re),w.update(D,Y.device),th(),R=Math.max(0,R-re),j=Math.max(0,j-re),T-=Y.look.x,N=Math.max(-.75,Math.min(1.1,N-Y.look.y));let ve=0;for(const tt of i.drafts){if(!tt.gas&&a.power[tt.district]<.5)continue;const gt=Math.hypot(tt.x-W.at.x,tt.z-W.at.z),Un=W.at.y-tt.y;gt<6.5&&Un>-1&&Un<34&&(ve=Math.max(ve,(1-gt/9)*(1-Math.max(0,Un)/44)))}T+=W.step(re,Y,T,N,t.position,G,ve,Z),W.mode==="glide"&&Math.abs(Y.look.y)<5e-4&&(N+=(.2-N)*Math.min(1,re*.7)),Be=Math.max(Be,W.at.y),W.velocity.y<-2&&l.stomp(W.at)&&(_t+=1,J(80,W.at,"Dropped on"),Q(W.at,16765066,110),W.velocity.y=10,W.mode="air",v.play("stomp"),u.burst(W.at.x,W.at.y,W.at.z,20,6,.5,.25,1.8,1.4,.7)),Y.pressed("secondary")&&fn(),di();const _e=ei(re,Y);if(ee=Z?ee+re:0,st>0)return;v.crank(Z&&_e?Math.max(.01,_e.charge):0);const He=p.state==="coming"||p.state==="moored",at=a.power[ju(W.at.x,W.at.z)]<.5;I=Math.max(0,I-re/$e*(He?1.1:at?1+X*.08:.35)),O=Math.max(0,O-re),I<=0&&(k=Math.max(0,k-re/ER),Ze="Your battery ran out and the cold of the storm got in."),I<.25&&O<=0&&(O=I<=0?5:9,v.play("low"),w.say(I<=0?"Battery out. The cold is taking your health: find a cell or light a generator.":"Battery low. Find a glowing cell on a roof, or skim a balloon.",4,2)),ns(re,!1),l.lent=p.state==="moored",l.update(re,H,W.at,ee>.8?1:0,Ue*(1+X*.06),!0,u,Ds);const et=c.update(re,H,W.at,X/3,t,u,!0,W.mode==="glide"||W.mode==="air");c.skimmed&&!et&&Ln(c.skimmed);const lt=W.mode==="glide"||W.mode==="air"&&W.at.y-r.floor(W.at.x,W.at.z,W.at.y)>6;d.update(re,H,W.at,W.velocity,lt,Ue,!0,u,Us),p.update(re,H,X,W.at,W.velocity,Ue,!0,u,x,Ha),et&&(v.play("shock"),te=Math.max(te,.5),u.burst(et.x,et.y,et.z,60,11,.9,.35,.7,2.4,2.2),Q(et,8385504,300),xe(ye,"A spark balloon brought you down."),Ns(et,7)),ot(),ji(re);let Ft=0;for(const tt of o.generators)tt.running||(Ft=Math.max(Ft,tt.fitted/co*.6+tt.charge*.4));const Ge=Math.max(0,1-Math.hypot(W.at.x-i.beacon.x,W.at.y-i.beacon.y,W.at.z-i.beacon.z)/200);let Kt=0;for(const tt of p.winches)Kt+=tt.cut?1:tt.charge*.6;const yt=X<3?(X+Ft)*.25:p.state!=="broken"?.75+Kt*.06:.93+Ge*.03+o.beaconCharge*.03;z=Math.max(z,Math.min(.99,yt)),X<3&&j<=0&&Math.hypot(W.at.x-i.beacon.x,W.at.z-i.beacon.z)<9&&W.at.y>i.beacon.y-.5&&(j=6,w.say("The Beacon has no power yet. Light all three districts first.",3,1)),W.at.y<wf&&(k=0),Ga(_e),W.at.y<wf?we(!1,"You fell to the street",`A line-rigger lives on the roofs. You lit ${X} of 3 districts.`):k<=0&&we(!1,"The lights stay out",Ze||"You ran out of health.")},idle(D){if(Te=!1,Z=!1,!ue&&!Ae&&De(),W.velocity.multiplyScalar(Math.max(0,1-D*4)),T+=D*(n.reducedMotion?.03:.09),!ue)qe(D);else{const Y=(se?58:11)*(t.aspect<.8?1.4:1),re=se?i.beacon:W.at;ge.set(re.x+Math.sin(T)*Y,re.y+(se?22:ue?5:3.4),re.z+Math.cos(T)*Y),oe.set(re.x,re.y+(se?4:2.4),re.z),t.position.lerpVectors(oe,ge,se?1:Math.max(.2,r.sight(oe,ge,null,.3)*.97)),t.lookAt(oe),t.aspect>1.2&&t.rotateY(.3)}G.set(Math.sin(W.heading),-.1,Math.cos(W.heading)),t.fov!==55&&(de=55,t.fov=55,t.updateProjectionMatrix()),t.updateMatrixWorld(),l.lent=p.state==="moored",l.update(D,H,W.at,0,1,!1,u,Ds),c.update(D,H,W.at,0,t,u,!1,!1),d.update(D,H,W.at,W.velocity,!1,1,!1,u,Us),p.update(D,H,se?3:0,W.at,W.velocity,1,!1,u,x,Ha),ji(D),Ev(n.hud.canvas)},resize(){Te&&(st<=0&&ns(0,!1),b>0&&st<=0&&Ga(null))},snapshot(){return{score:Math.max(0,Math.floor(F)),progress:z,health:k,stats:{runSpeed:Cu,airspeed:Math.round(W.velocity.length()*10)/10,altitude:Math.round(W.at.y*10)/10,grappleRange:$_,boostCharges:W.charges,maxBoosts:No,battery:Math.round(I*100)/100,batterySeconds:$e,flashRange:yc,balloonDamage:ye,coils:U,districtsLit:X,static:Math.round(Se*100)/100,skims:Ie,balloonsPopped:Ne,arcRange:_c,shrikes:d.awake,cablesCut:3-p.left,surgeBand:fe.band,aloft:W.mode==="ground"?0:1}}}}}const RR={title:"Skyrigger Blackout",tagline:"Glide the dark rooftops. Bring the lights back.",briefing:"Halden Quay has gone dark, and the Magpies have its copper. Win back two coils for each rooftop generator and crank all three, then cut the Magpies' airship off the Harbour Beacon and light it. Stay off the street and clear of the spark balloons.",theme:{accent:"#ff9a5c",ink:"#f6ead2",surface:"#0b2329"},actions:{primary:"Grapple",secondary:"Flash",jump:"Jump",dash:"Boost",use:"Crank"},options:[{id:"difficulty",label:"Night",choices:[{id:"breeze",label:"Light air"},{id:"clear",label:"Steady wind"},{id:"storm",label:"Storm watch"}]}],setup:AR},CR=["primary","secondary","jump","dash","use"],Lv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Iv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Mc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},PR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Ef=56,LR=.16;class IR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,Ef);this.stickVector={x:s/o*(l/Ef),y:-a/o*(l/Ef)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var m,f;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const g of t)Mc[g]&&o.add(Mc[g]);for(const g of this.tapped)Mc[g]&&o.add(Mc[g]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const g of l){if(!g||!g.connected)continue;const M=w=>Math.abs(g.axes[w]??0)>LR?g.axes[w]:0,v=M(0),d=M(1),p=M(2),x=M(3);let y=v!==0||d!==0||p!==0||x!==0;i+=v,r-=d,s+=p*2.6*e,a-=x*1.8*e;for(const[w,E]of Object.entries(PR))(m=g.buttons[Number(w)])!=null&&m.pressed&&(o.add(E),y=!0);(f=g.buttons[9])!=null&&f.pressed&&(c=!0),y&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:a*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const NR=[],Tf={items:NR},Nv=Tf==null?void 0:Tf.items,k0=(Array.isArray(Nv)?Nv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),DR=new Set(k0.map(n=>n.id)),Dv=k0.some(n=>n.kind==="coin"),Sc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},UR={low:1,medium:1.5,high:2},zR={low:1e6,medium:16e5,high:16e5},pp=new Set,On=n=>(n&&pp.size<4e3&&pp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...pp],writable:!1,configurable:!1});function Fe(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function FR(n,e){var Ee;await _y();let t={...Sc},i={},r=0;try{const q=JSON.parse(Sn.loadSaved()||"{}");if(q&&typeof q=="object"){const Q=q.settings||{};t={volume:typeof Q.volume=="number"?Math.min(1,Math.max(0,Q.volume)):Sc.volume,sensitivity:typeof Q.sensitivity=="number"?Math.min(3,Math.max(.2,Q.sensitivity)):Sc.sensitivity,invertY:Q.invertY===!0,quality:["low","medium","high"].includes(Q.quality)?Q.quality:Sc.quality,reducedMotion:typeof Q.reducedMotion=="boolean"?Q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},q.store&&typeof q.store=="object"&&(i=q.store),typeof q.best=="number"&&Number.isFinite(q.best)&&(r=Math.max(0,Math.floor(q.best)))}}catch{}const s=()=>Sn.save(JSON.stringify({settings:t,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),c=Fe("canvas",{id:"toki-view",tabindex:0}),u=Fe("canvas",{id:"toki-hud-canvas"}),h=Fe("div",{class:"toki-objective"}),m=Fe("div",{class:"toki-meters"}),f=Fe("div",{class:"toki-counters"}),g=Fe("div",{class:"toki-say",role:"status"}),M=Fe("div",{class:"toki-crosshair",hidden:!0}),v=Fe("div",{class:"toki-say-room"},[g]),d=Fe("div",{id:"toki-hud"},[h,m,f,v,M]),p=Fe("div",{class:"toki-safe"}),x=Fe("div",{class:"toki-stick",hidden:!0},[Fe("div",{class:"toki-knob"})]),y=Fe("div",{class:"toki-touch-buttons",hidden:!0}),w=Fe("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>it()}),E=Fe("div",{id:"toki-screen",hidden:!0}),_=Fe("div",{id:"toki-shell"},[c,u,d,x,y,w,E,p]);_.style.setProperty("--accent",n.theme.accent),_.style.setProperty("--ink",n.theme.ink),_.style.setProperty("--surface",n.theme.surface),e.replaceChildren(_),document.title=n.title;const S=new nA({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=Jx,S.toneMapping=Ku,S.info.autoReset=!1;let P=1,T=0,N=!1;const L=()=>{const q=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),Q=Math.sqrt(zR[t.quality]/q),pe=Math.min(window.devicePixelRatio||1,UR[t.quality],Q)*P;Math.abs(pe-S.getPixelRatio())>.01&&S.setPixelRatio(pe)};L();const H=new AudioContext,b=H.createGain(),F=H.createAnalyser();F.fftSize=512,b.gain.value=t.volume,b.connect(F),F.connect(H.destination);const k=new Float32Array(F.fftSize);let I=0;const z=new Map,U=new Map;let X=0,R=null,V=!1;const te=[],Z=()=>{const q=_.getBoundingClientRect(),Q=e.clientWidth||1,pe=e.clientHeight||1,J=Dn=>{const ei=Dn.getBoundingClientRect();return ei.width<1||ei.height<1?null:Object.freeze({left:Math.floor(ei.left-q.left),top:Math.floor(ei.top-q.top),right:Math.ceil(ei.right-q.left),bottom:Math.ceil(ei.bottom-q.top)})},xe=window.getComputedStyle(p),W=Dn=>Math.max(0,Math.round(parseFloat(Dn)||0)),we=Object.freeze({top:W(xe.paddingTop),right:W(xe.paddingRight),bottom:W(xe.paddingBottom),left:W(xe.paddingLeft)}),ot=window.getComputedStyle(_).getPropertyValue("--toki-shape").trim(),Ct=J(h),It=J(m),Yt=J(f),fn=J(v),Ln=J(y),fi=J(w);let di=we.left,$t=we.top,In=Q-we.right,Nn=pe-we.bottom;for(const Dn of[Ct,fi,Yt,It,fn])Dn&&(Dn.top+Dn.bottom<pe?$t=Math.max($t,Dn.bottom):Nn=Math.min(Nn,Dn.top));return Ln&&Ln.top<Nn&&Ln.bottom>$t&&((Ln.left-di)*(Nn-$t)>=(In-di)*(Ln.top-$t)?In=Math.min(In,Ln.left):Nn=Ln.top),In=Math.max(di,In),Nn=Math.max($t,Nn),Object.freeze({width:Q,height:pe,shape:ot==="upright"||ot==="short"?ot:"wide",touch:!w.hidden,inset:we,objective:Ct,meters:It,counters:Yt,say:fn,actions:Ln,pause:fi,free:Object.freeze({left:di,top:$t,right:In,bottom:Nn})})},ee={layout(){return R??(R=Z())},onLayout(q){typeof q=="function"&&te.length<8&&te.push(q)},objective(q){h.textContent!==q&&(R=null),h.textContent=On(q),h.hidden=!q},meter(q,Q,pe){let J=z.get(q);if(pe===null){J==null||J.row.remove(),z.delete(q),R=null;return}if(!J){R=null;const xe=Fe("div",{class:"toki-meter-fill"}),W=Fe("div",{class:"toki-meter"},[Fe("span",{text:On(Q)}),Fe("div",{class:"toki-meter-track"},[xe])]);m.append(W),J={row:W,fill:xe},z.set(q,J)}J.fill.style.width=`${Math.round(Math.min(1,Math.max(0,pe))*100)}%`},counter(q,Q,pe){let J=U.get(q);if(pe===null){J==null||J.row.remove(),U.delete(q),R=null;return}if(!J){R=null;const xe=Fe("strong"),W=Fe("div",{class:"toki-counter"},[Fe("span",{text:On(Q)}),xe]);f.append(W),J={row:W,value:xe},U.set(q,J)}J.value.textContent!==pe&&((J.value.textContent||"").length!==pe.length&&(R=null),J.value.textContent=On(pe))},say(q,Q=4){g.textContent=On(q),g.hidden=!q,R=null,window.clearTimeout(X),q&&(X=window.setTimeout(()=>{g.hidden=!0,R=null},Q*1e3))},crosshair(q){M.hidden=!q},canvas:u},ue=()=>{var q;ee.objective("");for(const Q of[...z.keys()])ee.meter(Q,"",null);for(const Q of[...U.keys()])ee.counter(Q,"",null);ee.say(""),ee.crosshair(!1),(q=u.getContext("2d"))==null||q.clearRect(0,0,u.width,u.height)};let se=o?"preview":"title",fe=!1,ye={title:"",reason:"",results:[],newBest:!1};const $e=(q,Q)=>typeof q=="string"||typeof q=="number"?String(q).replace(/\s+/g," ").trim().slice(0,Q):"",Ue={renderer:S,audio:{ctx:H,out:b},hud:ee,owns:q=>DR.has(q)&&Sn.owns(q),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(q,Q){const pe=document.createElement("canvas");return pe.width=Math.max(1,Math.min(4096,Math.floor(q))),pe.height=Math.max(1,Math.min(4096,Math.floor(Q))),pe},end(q){if(se!=="playing")return;se="ended",fe=!!(q!=null&&q.won),Me.releaseAll(),Ke();const Q=Math.max(0,Math.floor(ze.snapshot().score||0)),pe=(Array.isArray(q==null?void 0:q.results)?q.results:[]).slice(0,6).map(xe=>({label:$e(xe==null?void 0:xe.label,24),value:$e(xe==null?void 0:xe.value,24)})).filter(xe=>xe.label&&xe.value),J=Q>r;J&&(r=Q,s()),ye={title:$e(q==null?void 0:q.title,40),reason:$e(q==null?void 0:q.reason,160),results:pe,newBest:J},Sn.gameOver(Q,fe),me("ended")},store:{get:q=>i[q],set(q,Q){q.length>32||Object.keys(i).length>=16&&!(q in i)||(i[q]=typeof Q=="string"?Q.slice(0,120):Q,s())}}};if(o){const q=(a.get("preview")||"").split(",").filter(Boolean);Sn.setOwnedForPreview(q),d.hidden=!0;const Q=new T0;Q.background=new We(1645345),Q.add(new L_(14673663,2105898,1.1));const pe=new cp(16777215,2.4);pe.position.set(3,5,4),pe.castShadow=!0,Q.add(pe);const J=new cp(10467327,1.2);J.position.set(-4,2,-3),Q.add(J);const xe=new ht(new hl(1.6,48),new ft({color:2369070,roughness:.9}));xe.rotation.x=-Math.PI/2,xe.receiveShadow=!0,Q.add(xe);const W=n.preview?n.preview(Ue,q):new Gt,we=new jr().setFromObject(W),ot=we.getSize(new B),Ct=we.getCenter(new B),It=1.5/Math.max(ot.x,ot.y,ot.z,.001),Yt=new Gt;W.position.sub(Ct),Yt.add(W),Yt.scale.setScalar(It),Yt.position.y=ot.y*It/2+.02,Q.add(Yt);const fn=new Yn(38,1,.1,50);fn.position.set(2.1,1.5,2.6),fn.lookAt(0,.7,0);const Ln=()=>{const $t=e.clientWidth||1,In=e.clientHeight||1;S.setSize($t,In,!1),fn.aspect=$t/In,fn.updateProjectionMatrix()};new ResizeObserver(Ln).observe(e),Ln();let fi=0;const di=$t=>{l||(Yt.rotation.y=$t*6e-4),S.info.reset(),S.render(Q,fn),fi+=1,Sn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:fi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:Tc,audioPeak:0,camera:[fn.position.x,fn.position.y,fn.position.z],yaw:0,pitch:0,device:"keyboard"}),fi===3&&Sn.ready(),window.requestAnimationFrame(di)};window.requestAnimationFrame(di);return}const Se=CR.filter(q=>typeof n.actions[q]=="string"),Me=new IR({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{se==="playing"?it():se==="paused"&&je==="pause"&&Nt()},onTouch:()=>{xt=!0,Ne()},onStick:q=>{x.hidden=!q,q&&(x.style.left=`${q.x}px`,x.style.top=`${q.y}px`,x.firstElementChild.style.transform=`translate(${q.dx}px, ${q.dy}px)`)}});for(const q of Se){const Q=Fe("button",{type:"button",class:`toki-touch toki-touch-${q}`,text:On(n.actions[q])}),pe=J=>xe=>{xe.preventDefault(),Me.setTouchAction(q,J)};Q.addEventListener("pointerdown",pe(!0));for(const J of["pointerup","pointercancel","pointerleave"])Q.addEventListener(J,pe(!1));y.append(Q)}let Ie=!1;const Xe=()=>{var q;if(Me.device==="keyboard")try{const Q=c.requestPointerLock();(q=Q==null?void 0:Q.catch)==null||q.call(Q,()=>{})}catch{}},Ke=()=>{document.pointerLockElement&&document.exitPointerLock(),Ie=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?Ie=!0:Ie&&se==="playing"&&(Ie=!1,it())}),document.addEventListener("visibilitychange",()=>{document.hidden&&se==="playing"&&it()}),c.addEventListener("pointerdown",q=>{window.focus(),se==="playing"&&q.pointerType==="mouse"&&Xe()});const ze=n.setup(Ue),Pe={};for(const q of n.options||[])Pe[q.id]=((Ee=q.choices[0])==null?void 0:Ee.id)??"";let ct=0,mt=0;const st=()=>{ue(),Me.releaseAll(),ze.start({...Pe}),ct=0,mt=0,I=0,se="playing",me(null),H.resume(),Sn.gameplayStart(),Xe(),N=!1,T=0},it=()=>{se==="playing"&&(se="paused",Me.releaseAll(),Ke(),H.suspend(),me("pause"))},Nt=()=>{se==="paused"&&(se="playing",me(null),H.resume(),Xe())},K=()=>{ue(),se="title",H.resume(),me("title")};Sn.onPause(()=>it()),Sn.onContinue(()=>{se!=="ended"||fe||!Dv||!ze.resume||(Me.releaseAll(),ze.resume(),se="playing",me(null),H.resume())}),window.addEventListener("keydown",q=>{q.code!=="Enter"||q.repeat||je!=="title"&&je!=="ended"&&je!=="pause"||(q.preventDefault(),je==="pause"?Nt():st())});const qt=q=>{var Q;q&&(window.parent===window||(Q=navigator.userActivation)!=null&&Q.hasBeenActive)&&q.focus({preventScroll:!0})};let je=null,xt=!1;function Ne(){const q=xt&&je===null;y.hidden===q&&(R=null,V=!0),y.hidden=!q,w.hidden=!q}let _t="title";const Be=(q,Q,pe,J=!1)=>Fe("button",{id:q,type:"button",class:J?"toki-button toki-primary":"toki-button",text:Q,onclick:pe}),Ze=(q,Q,pe,J)=>Fe("div",{class:"toki-field"},[Fe("span",{class:"toki-label",text:q}),Fe("div",{class:"toki-segmented",role:"group","aria-label":q},Q.map(xe=>Fe("button",{type:"button",class:"toki-segment","aria-pressed":String(pe()===xe.id),text:xe.label,onclick:()=>{J(xe.id),me(je)}})))]),O=(q,Q,pe,J,xe,W)=>{const we=Fe("input",{type:"range",min:Q,max:pe,step:J,value:xe,"aria-label":q,oninput:()=>{W(Number(we.value)),s()}});return Fe("label",{class:"toki-field"},[Fe("span",{class:"toki-label",text:q}),we])},A=(q,Q,pe)=>{const J=Fe("input",{type:"checkbox","aria-label":q,oninput:()=>{pe(J.checked),s()}});return J.checked=Q,Fe("label",{class:"toki-field toki-toggle"},[Fe("span",{class:"toki-label",text:q}),J])},j=()=>k0.length>0&&Sn.hasStore()?Be("toki-store","Store",()=>Sn.openStore()):null;function me(q){if(je=q,Ne(),E.hidden=q===null,E.dataset.screen=q??"",d.hidden=se!=="playing"&&se!=="paused",R=null,q===null){E.replaceChildren(),qt(c);return}let Q;if(q==="title")Q=Fe("div",{class:"toki-panel toki-title"},[Fe("h1",{text:On(n.title)}),Fe("p",{class:"toki-tagline",text:On(n.tagline)}),Fe("p",{class:"toki-briefing",text:On(n.briefing)}),...(n.options||[]).map(pe=>Ze(On(pe.label),pe.choices.map(J=>({id:J.id,label:On(J.label)})),()=>Pe[pe.id],J=>{Pe[pe.id]=J})),Fe("div",{class:"toki-row"},[Be("toki-play","Play",st,!0),j(),Be("toki-settings","Settings",()=>{_t="title",me("settings")}),Be("toki-controls","Controls",()=>{_t="title",me("controls")})])]);else if(q==="pause")Q=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Paused"}),Fe("div",{class:"toki-column"},[Be("toki-resume","Resume",Nt,!0),j(),Be("toki-settings","Settings",()=>{_t="pause",me("settings")}),Be("toki-controls","Controls",()=>{_t="pause",me("controls")}),Be("toki-restart","Restart",st),Be("toki-title","Quit to title",K)])]);else if(q==="ended"){const pe=Math.max(0,Math.floor(ze.snapshot().score||0)),J=xe=>xe.toLocaleString("en-US");Q=Fe("div",{class:`toki-panel toki-ended ${fe?"toki-won":"toki-lost"}`},[Fe("p",{class:"toki-tagline",text:fe?"Run complete":"Run over"}),Fe("h2",{text:On(ye.title)||(fe?"You made it":"Not this time")}),ye.reason?Fe("p",{class:"toki-briefing",text:On(ye.reason)}):null,Fe("div",{class:"toki-scoreline"},[Fe("div",{class:"toki-score"},[Fe("span",{class:"toki-label",text:"Score"}),Fe("strong",{text:J(pe)})]),Fe("div",{class:"toki-score toki-best"},[Fe("span",{class:"toki-label",text:ye.newBest?"New best":"Best"}),Fe("strong",{text:J(Math.max(r,pe))})])]),ye.results.length?Fe("dl",{class:"toki-results"},ye.results.flatMap(xe=>[Fe("dt",{text:On(xe.label)}),Fe("dd",{text:On(xe.value)})])):null,Fe("div",{class:"toki-row"},[Be("toki-again","Play again",st,!0),!fe&&Dv&&ze.resume&&Sn.hasContinue()?Be("toki-continue","Continue",()=>Sn.offerContinue()):null,j(),Be("toki-title","Title",K)])])}else if(q==="settings")Q=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Settings"}),O("Volume",0,1,.05,t.volume,pe=>{t.volume=pe,b.gain.value=pe}),O("Look sensitivity",.2,3,.1,t.sensitivity,pe=>{t.sensitivity=pe}),A("Invert look up and down",t.invertY,pe=>{t.invertY=pe}),Ze("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,pe=>{t.quality=pe,S.shadowMap.enabled=pe!=="low",P=1,N=!1,T=0,L(),s()}),A("Reduce motion",t.reducedMotion,pe=>{t.reducedMotion=pe}),Fe("div",{class:"toki-row"},[Be("toki-back","Back",()=>me(_t),!0)])]);else{const pe=[["Move",Lv[0][1],"Left stick"],["Look",Lv[1][1],"Right stick"],...Se.map(J=>[n.actions[J],Iv[J].keyboard,Iv[J].controller]),["Pause","Esc or P","Start"]];Q=Fe("div",{class:"toki-panel"},[Fe("h2",{text:"Controls"}),Fe("table",{class:"toki-table"},[Fe("thead",{},[Fe("tr",{},[Fe("th",{text:""}),Fe("th",{text:"Keyboard and mouse"}),Fe("th",{text:"Controller"})])]),Fe("tbody",{},pe.map(([J,xe,W])=>Fe("tr",{},[Fe("th",{text:J}),Fe("td",{text:xe}),Fe("td",{text:W})])))]),Fe("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Fe("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Fe("div",{class:"toki-row"},[Be("toki-back","Back",()=>me(_t),!0)])])}E.replaceChildren(Q),E.scrollTop=0,qt(Q.querySelector(".toki-primary"))}const de=()=>{var pe;const q=e.clientWidth||1,Q=e.clientHeight||1;L(),S.setSize(q,Q,!1),ze.camera.aspect=q/Q,ze.camera.updateProjectionMatrix(),u.width=q,u.height=Q,R=null,V=!0,(pe=ze.resize)==null||pe.call(ze,q,Q)};new ResizeObserver(de).observe(e),de();const Te=new B,Ae=new B;let he=Tc;const oe=()=>{const q=ze.scene,Q={...Tc,environment:q.environment!==null,fog:q.fog!==null,post:typeof ze.render=="function"};return q.traverseVisible(pe=>{if(pe instanceof fl){Q.lights+=1,pe.castShadow&&(Q.shadowLights+=1);return}if(!(pe instanceof ht))return;Q.meshes+=1,pe.castShadow&&(Q.casters+=1);const J=Array.isArray(pe.material)?pe.material[0]:pe.material;J&&(J instanceof ft?(Q.lit+=1,(J.map||J.bumpMap||J.normalMap||J.roughnessMap)&&(Q.textured+=1),(J.bumpMap||J.normalMap)&&(Q.relief+=1),(Q.environment||J.envMap)&&(Q.reflecting+=1)):J instanceof e2||J instanceof jw||J instanceof Fg?(Q.lit+=1,(J.map||J.bumpMap||J.normalMap)&&(Q.textured+=1),(J.bumpMap||J.normalMap)&&(Q.relief+=1),!(J instanceof Fg)&&J.envMap&&(Q.reflecting+=1)):J instanceof jn?Q.unlit+=1:Q.custom+=1)}),Q},ge=[];let G=performance.now(),ce=0,le=0;const Ce=q=>{var Ct;const Q=(q-G)/1e3;G=q;const pe=Math.min(Math.max(Q,0),1/20);if(le+=1,V){V=!1;const It=ee.layout();for(const Yt of te)Yt(It)}se==="playing"?(Me.beginFrame(pe),ze.update(pe,Me),ct+=1,mt+=pe):(se==="title"||se==="ended")&&((Ct=ze.idle)==null||Ct.call(ze,pe)),S.info.reset(),ze.render?ze.render(S):S.render(ze.scene,ze.camera);const J=Q>.25;se!=="paused"&&!J&&(ge.push(Q),ge.length>90&&ge.shift());const xe=ge.reduce((It,Yt)=>It+Yt,0)/Math.max(1,ge.length),W=xe>0?1/xe:0;if(le%6===0&&H.state==="running"){F.getFloatTimeDomainData(k);let It=0;for(let Yt=0;Yt<k.length;Yt+=1)It+=k[Yt]*k[Yt];I=Math.max(I,Math.sqrt(It/k.length))}if(J)ce=0;else if(se!=="paused"&&ge.length>=45&&!N){if(T>0)W<T*1.1&&(N=!0,P=1,L(),ge.length=0),T=0,ce=0;else if(ce=W<50?ce+Q:0,ce>1.5&&P>.5){const It=P===1;It&&(T=W),P=Math.max(.5,P*(It?.7:.85)),L(),ce=0,ge.length=0}}(le===2||le%60===0)&&(he=oe());const we=ze.snapshot();ze.camera.getWorldPosition(Ae),ze.camera.getWorldDirection(Te);const ot={phase:se,score:Math.max(0,Math.floor(we.score||0)),progress:Math.min(1,Math.max(0,we.progress||0)),health:Math.min(1,Math.max(0,we.health??1)),stats:we.stats||{},tick:ct,runSeconds:mt,fps:W,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:he,audioPeak:I,camera:[Ae.x,Ae.y,Ae.z],yaw:Math.atan2(Te.x,Te.z),pitch:Math.asin(Math.max(-1,Math.min(1,Te.y))),device:Me.device};Sn.report(ot),le===2&&Sn.ready(),window.requestAnimationFrame(Ce)};me("title"),window.requestAnimationFrame(Ce)}function OR(){const n=_o.useRef(null),e=_o.useRef(!1);return _o.useEffect(()=>{e.current||!n.current||(e.current=!0,FR(RR,n.current))},[]),qv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Zx(document.getElementById("root")).render(qv.jsx(OR,{}));
