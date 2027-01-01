(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();var Uv={exports:{}},Nu={},zv={exports:{}},gt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sl=Symbol.for("react.element"),Zy=Symbol.for("react.portal"),Jy=Symbol.for("react.fragment"),Qy=Symbol.for("react.strict_mode"),jy=Symbol.for("react.profiler"),e_=Symbol.for("react.provider"),t_=Symbol.for("react.context"),n_=Symbol.for("react.forward_ref"),i_=Symbol.for("react.suspense"),r_=Symbol.for("react.memo"),s_=Symbol.for("react.lazy"),X0=Symbol.iterator;function a_(n){return n===null||typeof n!="object"?null:(n=X0&&n[X0]||n["@@iterator"],typeof n=="function"?n:null)}var Fv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ov=Object.assign,kv={};function Na(n,e,t){this.props=n,this.context=e,this.refs=kv,this.updater=t||Fv}Na.prototype.isReactComponent={};Na.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Na.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Bv(){}Bv.prototype=Na.prototype;function mp(n,e,t){this.props=n,this.context=e,this.refs=kv,this.updater=t||Fv}var gp=mp.prototype=new Bv;gp.constructor=mp;Ov(gp,Na.prototype);gp.isPureReactComponent=!0;var q0=Array.isArray,Hv=Object.prototype.hasOwnProperty,vp={current:null},Gv={key:!0,ref:!0,__self:!0,__source:!0};function Vv(n,e,t){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Hv.call(e,i)&&!Gv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=t;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(n&&n.defaultProps)for(i in o=n.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:sl,type:n,key:s,ref:a,props:r,_owner:vp.current}}function o_(n,e){return{$$typeof:sl,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function xp(n){return typeof n=="object"&&n!==null&&n.$$typeof===sl}function l_(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var Y0=/\/+/g;function nh(n,e){return typeof n=="object"&&n!==null&&n.key!=null?l_(""+n.key):e.toString(36)}function Ec(n,e,t,i,r){var s=typeof n;(s==="undefined"||s==="boolean")&&(n=null);var a=!1;if(n===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(n.$$typeof){case sl:case Zy:a=!0}}if(a)return a=n,r=r(a),n=i===""?"."+nh(a,0):i,q0(r)?(t="",n!=null&&(t=n.replace(Y0,"$&/")+"/"),Ec(r,e,t,"",function(c){return c})):r!=null&&(xp(r)&&(r=o_(r,t+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Y0,"$&/")+"/")+n)),e.push(r)),1;if(a=0,i=i===""?".":i+":",q0(n))for(var o=0;o<n.length;o++){s=n[o];var l=i+nh(s,o);a+=Ec(s,e,t,l,r)}else if(l=a_(n),typeof l=="function")for(n=l.call(n),o=0;!(s=n.next()).done;)s=s.value,l=i+nh(s,o++),a+=Ec(s,e,t,l,r);else if(s==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function vl(n,e,t){if(n==null)return n;var i=[],r=0;return Ec(n,i,"","",function(s){return e.call(t,s,r++)}),i}function c_(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Vn={current:null},Tc={transition:null},u_={ReactCurrentDispatcher:Vn,ReactCurrentBatchConfig:Tc,ReactCurrentOwner:vp};function Wv(){throw Error("act(...) is not supported in production builds of React.")}gt.Children={map:vl,forEach:function(n,e,t){vl(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return vl(n,function(){e++}),e},toArray:function(n){return vl(n,function(e){return e})||[]},only:function(n){if(!xp(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};gt.Component=Na;gt.Fragment=Jy;gt.Profiler=jy;gt.PureComponent=mp;gt.StrictMode=Qy;gt.Suspense=i_;gt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=u_;gt.act=Wv;gt.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Ov({},n.props),r=n.key,s=n.ref,a=n._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=vp.current),e.key!==void 0&&(r=""+e.key),n.type&&n.type.defaultProps)var o=n.type.defaultProps;for(l in e)Hv.call(e,l)&&!Gv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:sl,type:n.type,key:r,ref:s,props:i,_owner:a}};gt.createContext=function(n){return n={$$typeof:t_,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:e_,_context:n},n.Consumer=n};gt.createElement=Vv;gt.createFactory=function(n){var e=Vv.bind(null,n);return e.type=n,e};gt.createRef=function(){return{current:null}};gt.forwardRef=function(n){return{$$typeof:n_,render:n}};gt.isValidElement=xp;gt.lazy=function(n){return{$$typeof:s_,_payload:{_status:-1,_result:n},_init:c_}};gt.memo=function(n,e){return{$$typeof:r_,type:n,compare:e===void 0?null:e}};gt.startTransition=function(n){var e=Tc.transition;Tc.transition={};try{n()}finally{Tc.transition=e}};gt.unstable_act=Wv;gt.useCallback=function(n,e){return Vn.current.useCallback(n,e)};gt.useContext=function(n){return Vn.current.useContext(n)};gt.useDebugValue=function(){};gt.useDeferredValue=function(n){return Vn.current.useDeferredValue(n)};gt.useEffect=function(n,e){return Vn.current.useEffect(n,e)};gt.useId=function(){return Vn.current.useId()};gt.useImperativeHandle=function(n,e,t){return Vn.current.useImperativeHandle(n,e,t)};gt.useInsertionEffect=function(n,e){return Vn.current.useInsertionEffect(n,e)};gt.useLayoutEffect=function(n,e){return Vn.current.useLayoutEffect(n,e)};gt.useMemo=function(n,e){return Vn.current.useMemo(n,e)};gt.useReducer=function(n,e,t){return Vn.current.useReducer(n,e,t)};gt.useRef=function(n){return Vn.current.useRef(n)};gt.useState=function(n){return Vn.current.useState(n)};gt.useSyncExternalStore=function(n,e,t){return Vn.current.useSyncExternalStore(n,e,t)};gt.useTransition=function(){return Vn.current.useTransition()};gt.version="18.3.1";zv.exports=gt;var xo=zv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h_=xo,f_=Symbol.for("react.element"),d_=Symbol.for("react.fragment"),p_=Object.prototype.hasOwnProperty,m_=h_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,g_={key:!0,ref:!0,__self:!0,__source:!0};function Xv(n,e,t){var i,r={},s=null,a=null;t!==void 0&&(s=""+t),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)p_.call(e,i)&&!g_.hasOwnProperty(i)&&(r[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:f_,type:n,key:s,ref:a,props:r,_owner:m_.current}}Nu.Fragment=d_;Nu.jsx=Xv;Nu.jsxs=Xv;Uv.exports=Nu;var qv=Uv.exports;const bc={meshes:0,lit:0,unlit:0,custom:0,textured:0,relief:0,reflecting:0,lights:0,shadowLights:0,casters:0,environment:!1,fog:!1,post:!1},v_="arcade-sdk",x_="arcade-host",Yv=2,bf=/^[a-z][a-z0-9-]{1,23}$/,$v=4096;let Ac={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,look:bc,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},$0=!1,Af=new Set,Rf="",Cf=null,yo=!1,Pf=null,co=!1,Rc="",uo=null;function cs(n){window.parent!==window&&window.parent.postMessage({ns:v_,v:Yv,...n},"*")}window.addEventListener("message",n=>{if(window.parent===window||n.source!==window.parent)return;const e=n.data;!e||typeof e!="object"||e.ns!==x_||e.v!==Yv||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Af=new Set(e.owned.filter(t=>typeof t=="string"&&bf.test(t))),typeof e.saved=="string"&&e.saved.length<=$v&&(Rf=e.saved),co=e.store===!0,Rc=typeof e.coin=="string"&&bf.test(e.coin)?e.coin:"",uo==null||uo(),uo=null):e.type==="continue"&&yo&&Cf?(yo=!1,Cf()):e.type==="pause"&&Pf&&Pf())});function y_(n=600){return window.parent===window?Promise.resolve():new Promise(e=>{const t=window.setTimeout(e,n);uo=()=>{window.clearTimeout(t),e()},cs({type:"hello"})})}const Tn={ready(){$0||($0=!0,cs({type:"ready"}))},gameplayStart(){yo=!1,cs({type:"gameplayStart"})},gameOver(n,e){yo=!e,cs({type:"gameOver",score:Number.isFinite(n)?Math.max(0,Math.floor(n)):0,won:!!e})},report(n){Ac=n},owns(n){return Af.has(n)},setOwnedForPreview(n){Af=new Set(n.filter(e=>bf.test(e)))},onContinue(n){Cf=n},onPause(n){Pf=n},hasStore(){return co},hasContinue(){return co&&Rc!==""},openStore(){co&&cs({type:"store"})},offerContinue(){co&&Rc&&yo&&cs({type:"store",item:Rc})},loadSaved(){return Rf},save(n){n.length>$v||(Rf=n,cs({type:"save",data:n}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Ac,stats:{...Ac.stats},camera:[...Ac.camera]}),writable:!1,configurable:!1});var Kv={exports:{}},fi={},Zv={exports:{}},Jv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(U,D){var X=U.length;U.push(D);e:for(;0<X;){var R=X-1>>>1,V=U[R];if(0<r(V,D))U[R]=D,U[X]=V,X=R;else break e}}function t(U){return U.length===0?null:U[0]}function i(U){if(U.length===0)return null;var D=U[0],X=U.pop();if(X!==D){U[0]=X;e:for(var R=0,V=U.length,ee=V>>>1;R<ee;){var K=2*(R+1)-1,j=U[K],ce=K+1,le=U[ce];if(0>r(j,X))ce<V&&0>r(le,j)?(U[R]=le,U[ce]=X,R=ce):(U[R]=j,U[K]=X,R=K);else if(ce<V&&0>r(le,X))U[R]=le,U[ce]=X,R=ce;else break e}}return D}function r(U,D){var X=U.sortIndex-D.sortIndex;return X!==0?X:U.id-D.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;n.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();n.unstable_now=function(){return a.now()-o}}var l=[],c=[],u=1,h=null,m=3,f=!1,g=!1,M=!1,v=typeof setTimeout=="function"?setTimeout:null,d=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(U){for(var D=t(c);D!==null;){if(D.callback===null)i(c);else if(D.startTime<=U)i(c),D.sortIndex=D.expirationTime,e(l,D);else break;D=t(c)}}function _(U){if(M=!1,x(U),!g)if(t(l)!==null)g=!0,O(w);else{var D=t(c);D!==null&&I(_,D.startTime-U)}}function w(U,D){g=!1,M&&(M=!1,d(S),S=-1),f=!0;var X=m;try{for(x(D),h=t(l);h!==null&&(!(h.expirationTime>D)||U&&!N());){var R=h.callback;if(typeof R=="function"){h.callback=null,m=h.priorityLevel;var V=R(h.expirationTime<=D);D=n.unstable_now(),typeof V=="function"?h.callback=V:h===t(l)&&i(l),x(D)}else i(l);h=t(l)}if(h!==null)var ee=!0;else{var K=t(c);K!==null&&I(_,K.startTime-D),ee=!1}return ee}finally{h=null,m=X,f=!1}}var E=!1,y=null,S=-1,P=5,T=-1;function N(){return!(n.unstable_now()-T<P)}function L(){if(y!==null){var U=n.unstable_now();T=U;var D=!0;try{D=y(!0,U)}finally{D?H():(E=!1,y=null)}}else E=!1}var H;if(typeof p=="function")H=function(){p(L)};else if(typeof MessageChannel<"u"){var b=new MessageChannel,z=b.port2;b.port1.onmessage=L,H=function(){z.postMessage(null)}}else H=function(){v(L,0)};function O(U){y=U,E||(E=!0,H())}function I(U,D){S=v(function(){U(n.unstable_now())},D)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(U){U.callback=null},n.unstable_continueExecution=function(){g||f||(g=!0,O(w))},n.unstable_forceFrameRate=function(U){0>U||125<U?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<U?Math.floor(1e3/U):5},n.unstable_getCurrentPriorityLevel=function(){return m},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(U){switch(m){case 1:case 2:case 3:var D=3;break;default:D=m}var X=m;m=D;try{return U()}finally{m=X}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(U,D){switch(U){case 1:case 2:case 3:case 4:case 5:break;default:U=3}var X=m;m=U;try{return D()}finally{m=X}},n.unstable_scheduleCallback=function(U,D,X){var R=n.unstable_now();switch(typeof X=="object"&&X!==null?(X=X.delay,X=typeof X=="number"&&0<X?R+X:R):X=R,U){case 1:var V=-1;break;case 2:V=250;break;case 5:V=1073741823;break;case 4:V=1e4;break;default:V=5e3}return V=X+V,U={id:u++,callback:D,priorityLevel:U,startTime:X,expirationTime:V,sortIndex:-1},X>R?(U.sortIndex=X,e(c,U),t(l)===null&&U===t(c)&&(M?(d(S),S=-1):M=!0,I(_,X-R))):(U.sortIndex=V,e(l,U),g||f||(g=!0,O(w))),U},n.unstable_shouldYield=N,n.unstable_wrapCallback=function(U){var D=m;return function(){var X=m;m=D;try{return U.apply(this,arguments)}finally{m=X}}}})(Jv);Zv.exports=Jv;var __=Zv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M_=xo,hi=__;function we(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Qv=new Set,No={};function bs(n,e){_a(n,e),_a(n+"Capture",e)}function _a(n,e){for(No[n]=e,n=0;n<e.length;n++)Qv.add(e[n])}var mr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Lf=Object.prototype.hasOwnProperty,S_=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,K0={},Z0={};function w_(n){return Lf.call(Z0,n)?!0:Lf.call(K0,n)?!1:S_.test(n)?Z0[n]=!0:(K0[n]=!0,!1)}function E_(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function T_(n,e,t,i){if(e===null||typeof e>"u"||E_(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Wn(n,e,t,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var wn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){wn[n]=new Wn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];wn[e]=new Wn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){wn[n]=new Wn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){wn[n]=new Wn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){wn[n]=new Wn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){wn[n]=new Wn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){wn[n]=new Wn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){wn[n]=new Wn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){wn[n]=new Wn(n,5,!1,n.toLowerCase(),null,!1,!1)});var yp=/[\-:]([a-z])/g;function _p(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(yp,_p);wn[e]=new Wn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(yp,_p);wn[e]=new Wn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(yp,_p);wn[e]=new Wn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){wn[n]=new Wn(n,1,!1,n.toLowerCase(),null,!1,!1)});wn.xlinkHref=new Wn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){wn[n]=new Wn(n,1,!1,n.toLowerCase(),null,!0,!0)});function Mp(n,e,t,i){var r=wn.hasOwnProperty(e)?wn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(T_(e,t,r,i)&&(t=null),i||r===null?w_(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):r.mustUseProperty?n[r.propertyName]=t===null?r.type===3?!1:"":t:(e=r.attributeName,i=r.attributeNamespace,t===null?n.removeAttribute(e):(r=r.type,t=r===3||r===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var yr=M_.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,xl=Symbol.for("react.element"),ea=Symbol.for("react.portal"),ta=Symbol.for("react.fragment"),Sp=Symbol.for("react.strict_mode"),If=Symbol.for("react.profiler"),jv=Symbol.for("react.provider"),e1=Symbol.for("react.context"),wp=Symbol.for("react.forward_ref"),Nf=Symbol.for("react.suspense"),Df=Symbol.for("react.suspense_list"),Ep=Symbol.for("react.memo"),Rr=Symbol.for("react.lazy"),t1=Symbol.for("react.offscreen"),J0=Symbol.iterator;function Ga(n){return n===null||typeof n!="object"?null:(n=J0&&n[J0]||n["@@iterator"],typeof n=="function"?n:null)}var $t=Object.assign,ih;function ho(n){if(ih===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);ih=e&&e[1]||""}return`
`+ih+n}var rh=!1;function sh(n,e){if(!n||rh)return"";rh=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(n,[],e)}else{try{e.call()}catch(c){i=c}n.call(e.prototype)}else{try{throw Error()}catch(c){i=c}n()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=a&&0<=o);break}}}finally{rh=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?ho(n):""}function b_(n){switch(n.tag){case 5:return ho(n.type);case 16:return ho("Lazy");case 13:return ho("Suspense");case 19:return ho("SuspenseList");case 0:case 2:case 15:return n=sh(n.type,!1),n;case 11:return n=sh(n.type.render,!1),n;case 1:return n=sh(n.type,!0),n;default:return""}}function Uf(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case ta:return"Fragment";case ea:return"Portal";case If:return"Profiler";case Sp:return"StrictMode";case Nf:return"Suspense";case Df:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case e1:return(n.displayName||"Context")+".Consumer";case jv:return(n._context.displayName||"Context")+".Provider";case wp:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Ep:return e=n.displayName||null,e!==null?e:Uf(n.type)||"Memo";case Rr:e=n._payload,n=n._init;try{return Uf(n(e))}catch{}}return null}function A_(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Uf(e);case 8:return e===Sp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Yr(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function n1(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function R_(n){var e=n1(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var r=t.get,s=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function yl(n){n._valueTracker||(n._valueTracker=R_(n))}function i1(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=n1(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function $c(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function zf(n,e){var t=e.checked;return $t({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Q0(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Yr(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function r1(n,e){e=e.checked,e!=null&&Mp(n,"checked",e,!1)}function Ff(n,e){r1(n,e);var t=Yr(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?Of(n,e.type,t):e.hasOwnProperty("defaultValue")&&Of(n,e.type,Yr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function j0(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function Of(n,e,t){(e!=="number"||$c(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var fo=Array.isArray;function da(n,e,t,i){if(n=n.options,e){e={};for(var r=0;r<t.length;r++)e["$"+t[r]]=!0;for(t=0;t<n.length;t++)r=e.hasOwnProperty("$"+n[t].value),n[t].selected!==r&&(n[t].selected=r),r&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Yr(t),e=null,r=0;r<n.length;r++){if(n[r].value===t){n[r].selected=!0,i&&(n[r].defaultSelected=!0);return}e!==null||n[r].disabled||(e=n[r])}e!==null&&(e.selected=!0)}}function kf(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(we(91));return $t({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function em(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(we(92));if(fo(t)){if(1<t.length)throw Error(we(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Yr(t)}}function s1(n,e){var t=Yr(e.value),i=Yr(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function tm(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function a1(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Bf(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?a1(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var _l,o1=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,r){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,r)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(_l=_l||document.createElement("div"),_l.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=_l.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function Do(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var _o={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},C_=["Webkit","ms","Moz","O"];Object.keys(_o).forEach(function(n){C_.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),_o[e]=_o[n]})});function l1(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||_o.hasOwnProperty(n)&&_o[n]?(""+e).trim():e+"px"}function c1(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,r=l1(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,r):n[t]=r}}var P_=$t({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Hf(n,e){if(e){if(P_[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(we(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(we(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(we(61))}if(e.style!=null&&typeof e.style!="object")throw Error(we(62))}}function Gf(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vf=null;function Tp(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Wf=null,pa=null,ma=null;function nm(n){if(n=ll(n)){if(typeof Wf!="function")throw Error(we(280));var e=n.stateNode;e&&(e=Ou(e),Wf(n.stateNode,n.type,e))}}function u1(n){pa?ma?ma.push(n):ma=[n]:pa=n}function h1(){if(pa){var n=pa,e=ma;if(ma=pa=null,nm(n),e)for(n=0;n<e.length;n++)nm(e[n])}}function f1(n,e){return n(e)}function d1(){}var ah=!1;function p1(n,e,t){if(ah)return n(e,t);ah=!0;try{return f1(n,e,t)}finally{ah=!1,(pa!==null||ma!==null)&&(d1(),h1())}}function Uo(n,e){var t=n.stateNode;if(t===null)return null;var i=Ou(t);if(i===null)return null;t=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break e;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(we(231,e,typeof t));return t}var Xf=!1;if(mr)try{var Va={};Object.defineProperty(Va,"passive",{get:function(){Xf=!0}}),window.addEventListener("test",Va,Va),window.removeEventListener("test",Va,Va)}catch{Xf=!1}function L_(n,e,t,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(t,c)}catch(u){this.onError(u)}}var Mo=!1,Kc=null,Zc=!1,qf=null,I_={onError:function(n){Mo=!0,Kc=n}};function N_(n,e,t,i,r,s,a,o,l){Mo=!1,Kc=null,L_.apply(I_,arguments)}function D_(n,e,t,i,r,s,a,o,l){if(N_.apply(this,arguments),Mo){if(Mo){var c=Kc;Mo=!1,Kc=null}else throw Error(we(198));Zc||(Zc=!0,qf=c)}}function As(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function m1(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function im(n){if(As(n)!==n)throw Error(we(188))}function U_(n){var e=n.alternate;if(!e){if(e=As(n),e===null)throw Error(we(188));return e!==n?null:n}for(var t=n,i=e;;){var r=t.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){t=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===t)return im(r),n;if(s===i)return im(r),e;s=s.sibling}throw Error(we(188))}if(t.return!==i.return)t=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===t){a=!0,t=r,i=s;break}if(o===i){a=!0,i=r,t=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===t){a=!0,t=s,i=r;break}if(o===i){a=!0,i=s,t=r;break}o=o.sibling}if(!a)throw Error(we(189))}}if(t.alternate!==i)throw Error(we(190))}if(t.tag!==3)throw Error(we(188));return t.stateNode.current===t?n:e}function g1(n){return n=U_(n),n!==null?v1(n):null}function v1(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=v1(n);if(e!==null)return e;n=n.sibling}return null}var x1=hi.unstable_scheduleCallback,rm=hi.unstable_cancelCallback,z_=hi.unstable_shouldYield,F_=hi.unstable_requestPaint,jt=hi.unstable_now,O_=hi.unstable_getCurrentPriorityLevel,bp=hi.unstable_ImmediatePriority,y1=hi.unstable_UserBlockingPriority,Jc=hi.unstable_NormalPriority,k_=hi.unstable_LowPriority,_1=hi.unstable_IdlePriority,Du=null,Ji=null;function B_(n){if(Ji&&typeof Ji.onCommitFiberRoot=="function")try{Ji.onCommitFiberRoot(Du,n,void 0,(n.current.flags&128)===128)}catch{}}var Fi=Math.clz32?Math.clz32:V_,H_=Math.log,G_=Math.LN2;function V_(n){return n>>>=0,n===0?32:31-(H_(n)/G_|0)|0}var Ml=64,Sl=4194304;function po(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Qc(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,r=n.suspendedLanes,s=n.pingedLanes,a=t&268435455;if(a!==0){var o=a&~r;o!==0?i=po(o):(s&=a,s!==0&&(i=po(s)))}else a=t&~r,a!==0?i=po(a):s!==0&&(i=po(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Fi(e),r=1<<t,i|=n[t],e&=~r;return i}function W_(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function X_(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,r=n.expirationTimes,s=n.pendingLanes;0<s;){var a=31-Fi(s),o=1<<a,l=r[a];l===-1?(!(o&t)||o&i)&&(r[a]=W_(o,e)):l<=e&&(n.expiredLanes|=o),s&=~o}}function Yf(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function M1(){var n=Ml;return Ml<<=1,!(Ml&4194240)&&(Ml=64),n}function oh(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function al(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Fi(e),n[e]=t}function q_(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var r=31-Fi(t),s=1<<r;e[r]=0,i[r]=-1,n[r]=-1,t&=~s}}function Ap(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Fi(t),r=1<<i;r&e|n[i]&e&&(n[i]|=e),t&=~r}}var Pt=0;function S1(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var w1,Rp,E1,T1,b1,$f=!1,wl=[],Or=null,kr=null,Br=null,zo=new Map,Fo=new Map,Lr=[],Y_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function sm(n,e){switch(n){case"focusin":case"focusout":Or=null;break;case"dragenter":case"dragleave":kr=null;break;case"mouseover":case"mouseout":Br=null;break;case"pointerover":case"pointerout":zo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fo.delete(e.pointerId)}}function Wa(n,e,t,i,r,s){return n===null||n.nativeEvent!==s?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=ll(e),e!==null&&Rp(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),n)}function $_(n,e,t,i,r){switch(e){case"focusin":return Or=Wa(Or,n,e,t,i,r),!0;case"dragenter":return kr=Wa(kr,n,e,t,i,r),!0;case"mouseover":return Br=Wa(Br,n,e,t,i,r),!0;case"pointerover":var s=r.pointerId;return zo.set(s,Wa(zo.get(s)||null,n,e,t,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Fo.set(s,Wa(Fo.get(s)||null,n,e,t,i,r)),!0}return!1}function A1(n){var e=ds(n.target);if(e!==null){var t=As(e);if(t!==null){if(e=t.tag,e===13){if(e=m1(t),e!==null){n.blockedOn=e,b1(n.priority,function(){E1(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Cc(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=Kf(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);Vf=i,t.target.dispatchEvent(i),Vf=null}else return e=ll(t),e!==null&&Rp(e),n.blockedOn=t,!1;e.shift()}return!0}function am(n,e,t){Cc(n)&&t.delete(e)}function K_(){$f=!1,Or!==null&&Cc(Or)&&(Or=null),kr!==null&&Cc(kr)&&(kr=null),Br!==null&&Cc(Br)&&(Br=null),zo.forEach(am),Fo.forEach(am)}function Xa(n,e){n.blockedOn===e&&(n.blockedOn=null,$f||($f=!0,hi.unstable_scheduleCallback(hi.unstable_NormalPriority,K_)))}function Oo(n){function e(r){return Xa(r,n)}if(0<wl.length){Xa(wl[0],n);for(var t=1;t<wl.length;t++){var i=wl[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Or!==null&&Xa(Or,n),kr!==null&&Xa(kr,n),Br!==null&&Xa(Br,n),zo.forEach(e),Fo.forEach(e),t=0;t<Lr.length;t++)i=Lr[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Lr.length&&(t=Lr[0],t.blockedOn===null);)A1(t),t.blockedOn===null&&Lr.shift()}var ga=yr.ReactCurrentBatchConfig,jc=!0;function Z_(n,e,t,i){var r=Pt,s=ga.transition;ga.transition=null;try{Pt=1,Cp(n,e,t,i)}finally{Pt=r,ga.transition=s}}function J_(n,e,t,i){var r=Pt,s=ga.transition;ga.transition=null;try{Pt=4,Cp(n,e,t,i)}finally{Pt=r,ga.transition=s}}function Cp(n,e,t,i){if(jc){var r=Kf(n,e,t,i);if(r===null)vh(n,e,i,eu,t),sm(n,i);else if($_(r,n,e,t,i))i.stopPropagation();else if(sm(n,i),e&4&&-1<Y_.indexOf(n)){for(;r!==null;){var s=ll(r);if(s!==null&&w1(s),s=Kf(n,e,t,i),s===null&&vh(n,e,i,eu,t),s===r)break;r=s}r!==null&&i.stopPropagation()}else vh(n,e,i,null,t)}}var eu=null;function Kf(n,e,t,i){if(eu=null,n=Tp(i),n=ds(n),n!==null)if(e=As(n),e===null)n=null;else if(t=e.tag,t===13){if(n=m1(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return eu=n,null}function R1(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(O_()){case bp:return 1;case y1:return 4;case Jc:case k_:return 16;case _1:return 536870912;default:return 16}default:return 16}}var Dr=null,Pp=null,Pc=null;function C1(){if(Pc)return Pc;var n,e=Pp,t=e.length,i,r="value"in Dr?Dr.value:Dr.textContent,s=r.length;for(n=0;n<t&&e[n]===r[n];n++);var a=t-n;for(i=1;i<=a&&e[t-i]===r[s-i];i++);return Pc=r.slice(n,1<i?1-i:void 0)}function Lc(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function El(){return!0}function om(){return!1}function di(n){function e(t,i,r,s,a){this._reactName=t,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in n)n.hasOwnProperty(o)&&(t=n[o],this[o]=t?t(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?El:om,this.isPropagationStopped=om,this}return $t(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=El)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=El)},persist:function(){},isPersistent:El}),e}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lp=di(Da),ol=$t({},Da,{view:0,detail:0}),Q_=di(ol),lh,ch,qa,Uu=$t({},ol,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ip,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==qa&&(qa&&n.type==="mousemove"?(lh=n.screenX-qa.screenX,ch=n.screenY-qa.screenY):ch=lh=0,qa=n),lh)},movementY:function(n){return"movementY"in n?n.movementY:ch}}),lm=di(Uu),j_=$t({},Uu,{dataTransfer:0}),eM=di(j_),tM=$t({},ol,{relatedTarget:0}),uh=di(tM),nM=$t({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),iM=di(nM),rM=$t({},Da,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),sM=di(rM),aM=$t({},Da,{data:0}),cm=di(aM),oM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},lM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},cM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function uM(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=cM[n])?!!e[n]:!1}function Ip(){return uM}var hM=$t({},ol,{key:function(n){if(n.key){var e=oM[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=Lc(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?lM[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ip,charCode:function(n){return n.type==="keypress"?Lc(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Lc(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),fM=di(hM),dM=$t({},Uu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),um=di(dM),pM=$t({},ol,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ip}),mM=di(pM),gM=$t({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),vM=di(gM),xM=$t({},Uu,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),yM=di(xM),_M=[9,13,27,32],Np=mr&&"CompositionEvent"in window,So=null;mr&&"documentMode"in document&&(So=document.documentMode);var MM=mr&&"TextEvent"in window&&!So,P1=mr&&(!Np||So&&8<So&&11>=So),hm=" ",fm=!1;function L1(n,e){switch(n){case"keyup":return _M.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function I1(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var na=!1;function SM(n,e){switch(n){case"compositionend":return I1(e);case"keypress":return e.which!==32?null:(fm=!0,hm);case"textInput":return n=e.data,n===hm&&fm?null:n;default:return null}}function wM(n,e){if(na)return n==="compositionend"||!Np&&L1(n,e)?(n=C1(),Pc=Pp=Dr=null,na=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return P1&&e.locale!=="ko"?null:e.data;default:return null}}var EM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function dm(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!EM[n.type]:e==="textarea"}function N1(n,e,t,i){u1(i),e=tu(e,"onChange"),0<e.length&&(t=new Lp("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var wo=null,ko=null;function TM(n){W1(n,0)}function zu(n){var e=sa(n);if(i1(e))return n}function bM(n,e){if(n==="change")return e}var D1=!1;if(mr){var hh;if(mr){var fh="oninput"in document;if(!fh){var pm=document.createElement("div");pm.setAttribute("oninput","return;"),fh=typeof pm.oninput=="function"}hh=fh}else hh=!1;D1=hh&&(!document.documentMode||9<document.documentMode)}function mm(){wo&&(wo.detachEvent("onpropertychange",U1),ko=wo=null)}function U1(n){if(n.propertyName==="value"&&zu(ko)){var e=[];N1(e,ko,n,Tp(n)),p1(TM,e)}}function AM(n,e,t){n==="focusin"?(mm(),wo=e,ko=t,wo.attachEvent("onpropertychange",U1)):n==="focusout"&&mm()}function RM(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return zu(ko)}function CM(n,e){if(n==="click")return zu(e)}function PM(n,e){if(n==="input"||n==="change")return zu(e)}function LM(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var ki=typeof Object.is=="function"?Object.is:LM;function Bo(n,e){if(ki(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var r=t[i];if(!Lf.call(e,r)||!ki(n[r],e[r]))return!1}return!0}function gm(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function vm(n,e){var t=gm(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=gm(t)}}function z1(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?z1(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function F1(){for(var n=window,e=$c();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=$c(n.document)}return e}function Dp(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function IM(n){var e=F1(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&z1(t.ownerDocument.documentElement,t)){if(i!==null&&Dp(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var r=t.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!n.extend&&s>i&&(r=i,i=s,s=r),r=vm(t,s);var a=vm(t,i);r&&a&&(n.rangeCount!==1||n.anchorNode!==r.node||n.anchorOffset!==r.offset||n.focusNode!==a.node||n.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),n.removeAllRanges(),s>i?(n.addRange(e),n.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var NM=mr&&"documentMode"in document&&11>=document.documentMode,ia=null,Zf=null,Eo=null,Jf=!1;function xm(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Jf||ia==null||ia!==$c(i)||(i=ia,"selectionStart"in i&&Dp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Eo&&Bo(Eo,i)||(Eo=i,i=tu(Zf,"onSelect"),0<i.length&&(e=new Lp("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=ia)))}function Tl(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var ra={animationend:Tl("Animation","AnimationEnd"),animationiteration:Tl("Animation","AnimationIteration"),animationstart:Tl("Animation","AnimationStart"),transitionend:Tl("Transition","TransitionEnd")},dh={},O1={};mr&&(O1=document.createElement("div").style,"AnimationEvent"in window||(delete ra.animationend.animation,delete ra.animationiteration.animation,delete ra.animationstart.animation),"TransitionEvent"in window||delete ra.transitionend.transition);function Fu(n){if(dh[n])return dh[n];if(!ra[n])return n;var e=ra[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in O1)return dh[n]=e[t];return n}var k1=Fu("animationend"),B1=Fu("animationiteration"),H1=Fu("animationstart"),G1=Fu("transitionend"),V1=new Map,ym="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zr(n,e){V1.set(n,e),bs(e,[n])}for(var ph=0;ph<ym.length;ph++){var mh=ym[ph],DM=mh.toLowerCase(),UM=mh[0].toUpperCase()+mh.slice(1);Zr(DM,"on"+UM)}Zr(k1,"onAnimationEnd");Zr(B1,"onAnimationIteration");Zr(H1,"onAnimationStart");Zr("dblclick","onDoubleClick");Zr("focusin","onFocus");Zr("focusout","onBlur");Zr(G1,"onTransitionEnd");_a("onMouseEnter",["mouseout","mouseover"]);_a("onMouseLeave",["mouseout","mouseover"]);_a("onPointerEnter",["pointerout","pointerover"]);_a("onPointerLeave",["pointerout","pointerover"]);bs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bs("onBeforeInput",["compositionend","keypress","textInput","paste"]);bs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zM=new Set("cancel close invalid load scroll toggle".split(" ").concat(mo));function _m(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,D_(i,e,void 0,n),n.currentTarget=null}function W1(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;_m(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;_m(r,o,c),s=l}}}if(Zc)throw n=qf,Zc=!1,qf=null,n}function Ft(n,e){var t=e[nd];t===void 0&&(t=e[nd]=new Set);var i=n+"__bubble";t.has(i)||(X1(e,n,2,!1),t.add(i))}function gh(n,e,t){var i=0;e&&(i|=4),X1(t,n,i,e)}var bl="_reactListening"+Math.random().toString(36).slice(2);function Ho(n){if(!n[bl]){n[bl]=!0,Qv.forEach(function(t){t!=="selectionchange"&&(zM.has(t)||gh(t,!1,n),gh(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[bl]||(e[bl]=!0,gh("selectionchange",!1,e))}}function X1(n,e,t,i){switch(R1(e)){case 1:var r=Z_;break;case 4:r=J_;break;default:r=Cp}t=r.bind(null,e,t,n),r=void 0,!Xf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?n.addEventListener(e,t,{capture:!0,passive:r}):n.addEventListener(e,t,!0):r!==void 0?n.addEventListener(e,t,{passive:r}):n.addEventListener(e,t,!1)}function vh(n,e,t,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=ds(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}p1(function(){var c=s,u=Tp(t),h=[];e:{var m=V1.get(n);if(m!==void 0){var f=Lp,g=n;switch(n){case"keypress":if(Lc(t)===0)break e;case"keydown":case"keyup":f=fM;break;case"focusin":g="focus",f=uh;break;case"focusout":g="blur",f=uh;break;case"beforeblur":case"afterblur":f=uh;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=lm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=eM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=mM;break;case k1:case B1:case H1:f=iM;break;case G1:f=vM;break;case"scroll":f=Q_;break;case"wheel":f=yM;break;case"copy":case"cut":case"paste":f=sM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=um}var M=(e&4)!==0,v=!M&&n==="scroll",d=M?m!==null?m+"Capture":null:m;M=[];for(var p=c,x;p!==null;){x=p;var _=x.stateNode;if(x.tag===5&&_!==null&&(x=_,d!==null&&(_=Uo(p,d),_!=null&&M.push(Go(p,_,x)))),v)break;p=p.return}0<M.length&&(m=new f(m,g,null,t,u),h.push({event:m,listeners:M}))}}if(!(e&7)){e:{if(m=n==="mouseover"||n==="pointerover",f=n==="mouseout"||n==="pointerout",m&&t!==Vf&&(g=t.relatedTarget||t.fromElement)&&(ds(g)||g[gr]))break e;if((f||m)&&(m=u.window===u?u:(m=u.ownerDocument)?m.defaultView||m.parentWindow:window,f?(g=t.relatedTarget||t.toElement,f=c,g=g?ds(g):null,g!==null&&(v=As(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(f=null,g=c),f!==g)){if(M=lm,_="onMouseLeave",d="onMouseEnter",p="mouse",(n==="pointerout"||n==="pointerover")&&(M=um,_="onPointerLeave",d="onPointerEnter",p="pointer"),v=f==null?m:sa(f),x=g==null?m:sa(g),m=new M(_,p+"leave",f,t,u),m.target=v,m.relatedTarget=x,_=null,ds(u)===c&&(M=new M(d,p+"enter",g,t,u),M.target=x,M.relatedTarget=v,_=M),v=_,f&&g)t:{for(M=f,d=g,p=0,x=M;x;x=Ds(x))p++;for(x=0,_=d;_;_=Ds(_))x++;for(;0<p-x;)M=Ds(M),p--;for(;0<x-p;)d=Ds(d),x--;for(;p--;){if(M===d||d!==null&&M===d.alternate)break t;M=Ds(M),d=Ds(d)}M=null}else M=null;f!==null&&Mm(h,m,f,M,!1),g!==null&&v!==null&&Mm(h,v,g,M,!0)}}e:{if(m=c?sa(c):window,f=m.nodeName&&m.nodeName.toLowerCase(),f==="select"||f==="input"&&m.type==="file")var w=bM;else if(dm(m))if(D1)w=PM;else{w=RM;var E=AM}else(f=m.nodeName)&&f.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(w=CM);if(w&&(w=w(n,c))){N1(h,w,t,u);break e}E&&E(n,m,c),n==="focusout"&&(E=m._wrapperState)&&E.controlled&&m.type==="number"&&Of(m,"number",m.value)}switch(E=c?sa(c):window,n){case"focusin":(dm(E)||E.contentEditable==="true")&&(ia=E,Zf=c,Eo=null);break;case"focusout":Eo=Zf=ia=null;break;case"mousedown":Jf=!0;break;case"contextmenu":case"mouseup":case"dragend":Jf=!1,xm(h,t,u);break;case"selectionchange":if(NM)break;case"keydown":case"keyup":xm(h,t,u)}var y;if(Np)e:{switch(n){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else na?L1(n,t)&&(S="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(S="onCompositionStart");S&&(P1&&t.locale!=="ko"&&(na||S!=="onCompositionStart"?S==="onCompositionEnd"&&na&&(y=C1()):(Dr=u,Pp="value"in Dr?Dr.value:Dr.textContent,na=!0)),E=tu(c,S),0<E.length&&(S=new cm(S,n,null,t,u),h.push({event:S,listeners:E}),y?S.data=y:(y=I1(t),y!==null&&(S.data=y)))),(y=MM?SM(n,t):wM(n,t))&&(c=tu(c,"onBeforeInput"),0<c.length&&(u=new cm("onBeforeInput","beforeinput",null,t,u),h.push({event:u,listeners:c}),u.data=y))}W1(h,e)})}function Go(n,e,t){return{instance:n,listener:e,currentTarget:t}}function tu(n,e){for(var t=e+"Capture",i=[];n!==null;){var r=n,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=Uo(n,t),s!=null&&i.unshift(Go(n,s,r)),s=Uo(n,e),s!=null&&i.push(Go(n,s,r))),n=n.return}return i}function Ds(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Mm(n,e,t,i,r){for(var s=e._reactName,a=[];t!==null&&t!==i;){var o=t,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=Uo(t,s),l!=null&&a.unshift(Go(t,l,o))):r||(l=Uo(t,s),l!=null&&a.push(Go(t,l,o)))),t=t.return}a.length!==0&&n.push({event:e,listeners:a})}var FM=/\r\n?/g,OM=/\u0000|\uFFFD/g;function Sm(n){return(typeof n=="string"?n:""+n).replace(FM,`
`).replace(OM,"")}function Al(n,e,t){if(e=Sm(e),Sm(n)!==e&&t)throw Error(we(425))}function nu(){}var Qf=null,jf=null;function ed(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var td=typeof setTimeout=="function"?setTimeout:void 0,kM=typeof clearTimeout=="function"?clearTimeout:void 0,wm=typeof Promise=="function"?Promise:void 0,BM=typeof queueMicrotask=="function"?queueMicrotask:typeof wm<"u"?function(n){return wm.resolve(null).then(n).catch(HM)}:td;function HM(n){setTimeout(function(){throw n})}function xh(n,e){var t=e,i=0;do{var r=t.nextSibling;if(n.removeChild(t),r&&r.nodeType===8)if(t=r.data,t==="/$"){if(i===0){n.removeChild(r),Oo(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=r}while(t);Oo(e)}function Hr(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Em(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Ua=Math.random().toString(36).slice(2),Ki="__reactFiber$"+Ua,Vo="__reactProps$"+Ua,gr="__reactContainer$"+Ua,nd="__reactEvents$"+Ua,GM="__reactListeners$"+Ua,VM="__reactHandles$"+Ua;function ds(n){var e=n[Ki];if(e)return e;for(var t=n.parentNode;t;){if(e=t[gr]||t[Ki]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Em(n);n!==null;){if(t=n[Ki])return t;n=Em(n)}return e}n=t,t=n.parentNode}return null}function ll(n){return n=n[Ki]||n[gr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function sa(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(we(33))}function Ou(n){return n[Vo]||null}var id=[],aa=-1;function Jr(n){return{current:n}}function Ot(n){0>aa||(n.current=id[aa],id[aa]=null,aa--)}function Dt(n,e){aa++,id[aa]=n.current,n.current=e}var $r={},Nn=Jr($r),Jn=Jr(!1),ys=$r;function Ma(n,e){var t=n.type.contextTypes;if(!t)return $r;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in t)r[s]=e[s];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=r),r}function Qn(n){return n=n.childContextTypes,n!=null}function iu(){Ot(Jn),Ot(Nn)}function Tm(n,e,t){if(Nn.current!==$r)throw Error(we(168));Dt(Nn,e),Dt(Jn,t)}function q1(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(we(108,A_(n)||"Unknown",r));return $t({},t,i)}function ru(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||$r,ys=Nn.current,Dt(Nn,n),Dt(Jn,Jn.current),!0}function bm(n,e,t){var i=n.stateNode;if(!i)throw Error(we(169));t?(n=q1(n,e,ys),i.__reactInternalMemoizedMergedChildContext=n,Ot(Jn),Ot(Nn),Dt(Nn,n)):Ot(Jn),Dt(Jn,t)}var or=null,ku=!1,yh=!1;function Y1(n){or===null?or=[n]:or.push(n)}function WM(n){ku=!0,Y1(n)}function Qr(){if(!yh&&or!==null){yh=!0;var n=0,e=Pt;try{var t=or;for(Pt=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}or=null,ku=!1}catch(r){throw or!==null&&(or=or.slice(n+1)),x1(bp,Qr),r}finally{Pt=e,yh=!1}}return null}var oa=[],la=0,su=null,au=0,gi=[],vi=0,_s=null,lr=1,cr="";function us(n,e){oa[la++]=au,oa[la++]=su,su=n,au=e}function $1(n,e,t){gi[vi++]=lr,gi[vi++]=cr,gi[vi++]=_s,_s=n;var i=lr;n=cr;var r=32-Fi(i)-1;i&=~(1<<r),t+=1;var s=32-Fi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,lr=1<<32-Fi(e)+r|t<<r|i,cr=s+n}else lr=1<<s|t<<r|i,cr=n}function Up(n){n.return!==null&&(us(n,1),$1(n,1,0))}function zp(n){for(;n===su;)su=oa[--la],oa[la]=null,au=oa[--la],oa[la]=null;for(;n===_s;)_s=gi[--vi],gi[vi]=null,cr=gi[--vi],gi[vi]=null,lr=gi[--vi],gi[vi]=null}var ui=null,ci=null,Bt=!1,Di=null;function K1(n,e){var t=_i(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Am(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,ui=n,ci=Hr(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,ui=n,ci=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=_s!==null?{id:lr,overflow:cr}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=_i(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,ui=n,ci=null,!0):!1;default:return!1}}function rd(n){return(n.mode&1)!==0&&(n.flags&128)===0}function sd(n){if(Bt){var e=ci;if(e){var t=e;if(!Am(n,e)){if(rd(n))throw Error(we(418));e=Hr(t.nextSibling);var i=ui;e&&Am(n,e)?K1(i,t):(n.flags=n.flags&-4097|2,Bt=!1,ui=n)}}else{if(rd(n))throw Error(we(418));n.flags=n.flags&-4097|2,Bt=!1,ui=n}}}function Rm(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ui=n}function Rl(n){if(n!==ui)return!1;if(!Bt)return Rm(n),Bt=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!ed(n.type,n.memoizedProps)),e&&(e=ci)){if(rd(n))throw Z1(),Error(we(418));for(;e;)K1(n,e),e=Hr(e.nextSibling)}if(Rm(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(we(317));e:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){ci=Hr(n.nextSibling);break e}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}ci=null}}else ci=ui?Hr(n.stateNode.nextSibling):null;return!0}function Z1(){for(var n=ci;n;)n=Hr(n.nextSibling)}function Sa(){ci=ui=null,Bt=!1}function Fp(n){Di===null?Di=[n]:Di.push(n)}var XM=yr.ReactCurrentBatchConfig;function Ya(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(we(309));var i=t.stateNode}if(!i)throw Error(we(147,n));var r=i,s=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof n!="string")throw Error(we(284));if(!t._owner)throw Error(we(290,n))}return n}function Cl(n,e){throw n=Object.prototype.toString.call(e),Error(we(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Cm(n){var e=n._init;return e(n._payload)}function J1(n){function e(d,p){if(n){var x=d.deletions;x===null?(d.deletions=[p],d.flags|=16):x.push(p)}}function t(d,p){if(!n)return null;for(;p!==null;)e(d,p),p=p.sibling;return null}function i(d,p){for(d=new Map;p!==null;)p.key!==null?d.set(p.key,p):d.set(p.index,p),p=p.sibling;return d}function r(d,p){return d=Xr(d,p),d.index=0,d.sibling=null,d}function s(d,p,x){return d.index=x,n?(x=d.alternate,x!==null?(x=x.index,x<p?(d.flags|=2,p):x):(d.flags|=2,p)):(d.flags|=1048576,p)}function a(d){return n&&d.alternate===null&&(d.flags|=2),d}function o(d,p,x,_){return p===null||p.tag!==6?(p=bh(x,d.mode,_),p.return=d,p):(p=r(p,x),p.return=d,p)}function l(d,p,x,_){var w=x.type;return w===ta?u(d,p,x.props.children,_,x.key):p!==null&&(p.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Rr&&Cm(w)===p.type)?(_=r(p,x.props),_.ref=Ya(d,p,x),_.return=d,_):(_=Oc(x.type,x.key,x.props,null,d.mode,_),_.ref=Ya(d,p,x),_.return=d,_)}function c(d,p,x,_){return p===null||p.tag!==4||p.stateNode.containerInfo!==x.containerInfo||p.stateNode.implementation!==x.implementation?(p=Ah(x,d.mode,_),p.return=d,p):(p=r(p,x.children||[]),p.return=d,p)}function u(d,p,x,_,w){return p===null||p.tag!==7?(p=vs(x,d.mode,_,w),p.return=d,p):(p=r(p,x),p.return=d,p)}function h(d,p,x){if(typeof p=="string"&&p!==""||typeof p=="number")return p=bh(""+p,d.mode,x),p.return=d,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case xl:return x=Oc(p.type,p.key,p.props,null,d.mode,x),x.ref=Ya(d,null,p),x.return=d,x;case ea:return p=Ah(p,d.mode,x),p.return=d,p;case Rr:var _=p._init;return h(d,_(p._payload),x)}if(fo(p)||Ga(p))return p=vs(p,d.mode,x,null),p.return=d,p;Cl(d,p)}return null}function m(d,p,x,_){var w=p!==null?p.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return w!==null?null:o(d,p,""+x,_);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case xl:return x.key===w?l(d,p,x,_):null;case ea:return x.key===w?c(d,p,x,_):null;case Rr:return w=x._init,m(d,p,w(x._payload),_)}if(fo(x)||Ga(x))return w!==null?null:u(d,p,x,_,null);Cl(d,x)}return null}function f(d,p,x,_,w){if(typeof _=="string"&&_!==""||typeof _=="number")return d=d.get(x)||null,o(p,d,""+_,w);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case xl:return d=d.get(_.key===null?x:_.key)||null,l(p,d,_,w);case ea:return d=d.get(_.key===null?x:_.key)||null,c(p,d,_,w);case Rr:var E=_._init;return f(d,p,x,E(_._payload),w)}if(fo(_)||Ga(_))return d=d.get(x)||null,u(p,d,_,w,null);Cl(p,_)}return null}function g(d,p,x,_){for(var w=null,E=null,y=p,S=p=0,P=null;y!==null&&S<x.length;S++){y.index>S?(P=y,y=null):P=y.sibling;var T=m(d,y,x[S],_);if(T===null){y===null&&(y=P);break}n&&y&&T.alternate===null&&e(d,y),p=s(T,p,S),E===null?w=T:E.sibling=T,E=T,y=P}if(S===x.length)return t(d,y),Bt&&us(d,S),w;if(y===null){for(;S<x.length;S++)y=h(d,x[S],_),y!==null&&(p=s(y,p,S),E===null?w=y:E.sibling=y,E=y);return Bt&&us(d,S),w}for(y=i(d,y);S<x.length;S++)P=f(y,d,S,x[S],_),P!==null&&(n&&P.alternate!==null&&y.delete(P.key===null?S:P.key),p=s(P,p,S),E===null?w=P:E.sibling=P,E=P);return n&&y.forEach(function(N){return e(d,N)}),Bt&&us(d,S),w}function M(d,p,x,_){var w=Ga(x);if(typeof w!="function")throw Error(we(150));if(x=w.call(x),x==null)throw Error(we(151));for(var E=w=null,y=p,S=p=0,P=null,T=x.next();y!==null&&!T.done;S++,T=x.next()){y.index>S?(P=y,y=null):P=y.sibling;var N=m(d,y,T.value,_);if(N===null){y===null&&(y=P);break}n&&y&&N.alternate===null&&e(d,y),p=s(N,p,S),E===null?w=N:E.sibling=N,E=N,y=P}if(T.done)return t(d,y),Bt&&us(d,S),w;if(y===null){for(;!T.done;S++,T=x.next())T=h(d,T.value,_),T!==null&&(p=s(T,p,S),E===null?w=T:E.sibling=T,E=T);return Bt&&us(d,S),w}for(y=i(d,y);!T.done;S++,T=x.next())T=f(y,d,S,T.value,_),T!==null&&(n&&T.alternate!==null&&y.delete(T.key===null?S:T.key),p=s(T,p,S),E===null?w=T:E.sibling=T,E=T);return n&&y.forEach(function(L){return e(d,L)}),Bt&&us(d,S),w}function v(d,p,x,_){if(typeof x=="object"&&x!==null&&x.type===ta&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case xl:e:{for(var w=x.key,E=p;E!==null;){if(E.key===w){if(w=x.type,w===ta){if(E.tag===7){t(d,E.sibling),p=r(E,x.props.children),p.return=d,d=p;break e}}else if(E.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Rr&&Cm(w)===E.type){t(d,E.sibling),p=r(E,x.props),p.ref=Ya(d,E,x),p.return=d,d=p;break e}t(d,E);break}else e(d,E);E=E.sibling}x.type===ta?(p=vs(x.props.children,d.mode,_,x.key),p.return=d,d=p):(_=Oc(x.type,x.key,x.props,null,d.mode,_),_.ref=Ya(d,p,x),_.return=d,d=_)}return a(d);case ea:e:{for(E=x.key;p!==null;){if(p.key===E)if(p.tag===4&&p.stateNode.containerInfo===x.containerInfo&&p.stateNode.implementation===x.implementation){t(d,p.sibling),p=r(p,x.children||[]),p.return=d,d=p;break e}else{t(d,p);break}else e(d,p);p=p.sibling}p=Ah(x,d.mode,_),p.return=d,d=p}return a(d);case Rr:return E=x._init,v(d,p,E(x._payload),_)}if(fo(x))return g(d,p,x,_);if(Ga(x))return M(d,p,x,_);Cl(d,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,p!==null&&p.tag===6?(t(d,p.sibling),p=r(p,x),p.return=d,d=p):(t(d,p),p=bh(x,d.mode,_),p.return=d,d=p),a(d)):t(d,p)}return v}var wa=J1(!0),Q1=J1(!1),ou=Jr(null),lu=null,ca=null,Op=null;function kp(){Op=ca=lu=null}function Bp(n){var e=ou.current;Ot(ou),n._currentValue=e}function ad(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function va(n,e){lu=n,Op=ca=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Kn=!0),n.firstContext=null)}function wi(n){var e=n._currentValue;if(Op!==n)if(n={context:n,memoizedValue:e,next:null},ca===null){if(lu===null)throw Error(we(308));ca=n,lu.dependencies={lanes:0,firstContext:n}}else ca=ca.next=n;return e}var ps=null;function Hp(n){ps===null?ps=[n]:ps.push(n)}function j1(n,e,t,i){var r=e.interleaved;return r===null?(t.next=t,Hp(e)):(t.next=r.next,r.next=t),e.interleaved=t,vr(n,i)}function vr(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Cr=!1;function Gp(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ex(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function hr(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Gr(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,St&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,vr(n,t)}return r=i.interleaved,r===null?(e.next=e,Hp(i)):(e.next=r.next,r.next=e),i.interleaved=e,vr(n,t)}function Ic(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Ap(n,t)}}function Pm(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var r=null,s=null;if(t=t.firstBaseUpdate,t!==null){do{var a={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};s===null?r=s=a:s=s.next=a,t=t.next}while(t!==null);s===null?r=s=e:s=s.next=e}else r=s=e;t={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function cu(n,e,t,i){var r=n.updateQueue;Cr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var u=n.alternate;u!==null&&(u=u.updateQueue,o=u.lastBaseUpdate,o!==a&&(o===null?u.firstBaseUpdate=c:o.next=c,u.lastBaseUpdate=l))}if(s!==null){var h=r.baseState;a=0,u=c=l=null,o=s;do{var m=o.lane,f=o.eventTime;if((i&m)===m){u!==null&&(u=u.next={eventTime:f,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=n,M=o;switch(m=e,f=t,M.tag){case 1:if(g=M.payload,typeof g=="function"){h=g.call(f,h,m);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=M.payload,m=typeof g=="function"?g.call(f,h,m):g,m==null)break e;h=$t({},h,m);break e;case 2:Cr=!0}}o.callback!==null&&o.lane!==0&&(n.flags|=64,m=r.effects,m===null?r.effects=[o]:m.push(o))}else f={eventTime:f,lane:m,tag:o.tag,payload:o.payload,callback:o.callback,next:null},u===null?(c=u=f,l=h):u=u.next=f,a|=m;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;m=o,o=m.next,m.next=null,r.lastBaseUpdate=m,r.shared.pending=null}}while(!0);if(u===null&&(l=h),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=u,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ss|=a,n.lanes=a,n.memoizedState=h}}function Lm(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],r=i.callback;if(r!==null){if(i.callback=null,i=t,typeof r!="function")throw Error(we(191,r));r.call(i)}}}var cl={},Qi=Jr(cl),Wo=Jr(cl),Xo=Jr(cl);function ms(n){if(n===cl)throw Error(we(174));return n}function Vp(n,e){switch(Dt(Xo,e),Dt(Wo,n),Dt(Qi,cl),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Bf(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=Bf(e,n)}Ot(Qi),Dt(Qi,e)}function Ea(){Ot(Qi),Ot(Wo),Ot(Xo)}function tx(n){ms(Xo.current);var e=ms(Qi.current),t=Bf(e,n.type);e!==t&&(Dt(Wo,n),Dt(Qi,t))}function Wp(n){Wo.current===n&&(Ot(Qi),Ot(Wo))}var Wt=Jr(0);function uu(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var _h=[];function Xp(){for(var n=0;n<_h.length;n++)_h[n]._workInProgressVersionPrimary=null;_h.length=0}var Nc=yr.ReactCurrentDispatcher,Mh=yr.ReactCurrentBatchConfig,Ms=0,qt=null,rn=null,fn=null,hu=!1,To=!1,qo=0,qM=0;function bn(){throw Error(we(321))}function qp(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!ki(n[t],e[t]))return!1;return!0}function Yp(n,e,t,i,r,s){if(Ms=s,qt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Nc.current=n===null||n.memoizedState===null?ZM:JM,n=t(i,r),To){s=0;do{if(To=!1,qo=0,25<=s)throw Error(we(301));s+=1,fn=rn=null,e.updateQueue=null,Nc.current=QM,n=t(i,r)}while(To)}if(Nc.current=fu,e=rn!==null&&rn.next!==null,Ms=0,fn=rn=qt=null,hu=!1,e)throw Error(we(300));return n}function $p(){var n=qo!==0;return qo=0,n}function Yi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?qt.memoizedState=fn=n:fn=fn.next=n,fn}function Ei(){if(rn===null){var n=qt.alternate;n=n!==null?n.memoizedState:null}else n=rn.next;var e=fn===null?qt.memoizedState:fn.next;if(e!==null)fn=e,rn=n;else{if(n===null)throw Error(we(310));rn=n,n={memoizedState:rn.memoizedState,baseState:rn.baseState,baseQueue:rn.baseQueue,queue:rn.queue,next:null},fn===null?qt.memoizedState=fn=n:fn=fn.next=n}return fn}function Yo(n,e){return typeof e=="function"?e(n):e}function Sh(n){var e=Ei(),t=e.queue;if(t===null)throw Error(we(311));t.lastRenderedReducer=n;var i=rn,r=i.baseQueue,s=t.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,t.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var u=c.lane;if((Ms&u)===u)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:n(i,c.action);else{var h={lane:u,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=h,a=i):l=l.next=h,qt.lanes|=u,Ss|=u}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,ki(i,e.memoizedState)||(Kn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){r=n;do s=r.lane,qt.lanes|=s,Ss|=s,r=r.next;while(r!==n)}else r===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function wh(n){var e=Ei(),t=e.queue;if(t===null)throw Error(we(311));t.lastRenderedReducer=n;var i=t.dispatch,r=t.pending,s=e.memoizedState;if(r!==null){t.pending=null;var a=r=r.next;do s=n(s,a.action),a=a.next;while(a!==r);ki(s,e.memoizedState)||(Kn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),t.lastRenderedState=s}return[s,i]}function nx(){}function ix(n,e){var t=qt,i=Ei(),r=e(),s=!ki(i.memoizedState,r);if(s&&(i.memoizedState=r,Kn=!0),i=i.queue,Kp(ax.bind(null,t,i,n),[n]),i.getSnapshot!==e||s||fn!==null&&fn.memoizedState.tag&1){if(t.flags|=2048,$o(9,sx.bind(null,t,i,r,e),void 0,null),pn===null)throw Error(we(349));Ms&30||rx(t,e,r)}return r}function rx(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=qt.updateQueue,e===null?(e={lastEffect:null,stores:null},qt.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function sx(n,e,t,i){e.value=t,e.getSnapshot=i,ox(e)&&lx(n)}function ax(n,e,t){return t(function(){ox(e)&&lx(n)})}function ox(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!ki(n,t)}catch{return!0}}function lx(n){var e=vr(n,1);e!==null&&Oi(e,n,1,-1)}function Im(n){var e=Yi();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Yo,lastRenderedState:n},e.queue=n,n=n.dispatch=KM.bind(null,qt,n),[e.memoizedState,n]}function $o(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=qt.updateQueue,e===null?(e={lastEffect:null,stores:null},qt.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function cx(){return Ei().memoizedState}function Dc(n,e,t,i){var r=Yi();qt.flags|=n,r.memoizedState=$o(1|e,t,void 0,i===void 0?null:i)}function Bu(n,e,t,i){var r=Ei();i=i===void 0?null:i;var s=void 0;if(rn!==null){var a=rn.memoizedState;if(s=a.destroy,i!==null&&qp(i,a.deps)){r.memoizedState=$o(e,t,s,i);return}}qt.flags|=n,r.memoizedState=$o(1|e,t,s,i)}function Nm(n,e){return Dc(8390656,8,n,e)}function Kp(n,e){return Bu(2048,8,n,e)}function ux(n,e){return Bu(4,2,n,e)}function hx(n,e){return Bu(4,4,n,e)}function fx(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function dx(n,e,t){return t=t!=null?t.concat([n]):null,Bu(4,4,fx.bind(null,e,n),t)}function Zp(){}function px(n,e){var t=Ei();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&qp(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function mx(n,e){var t=Ei();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&qp(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function gx(n,e,t){return Ms&21?(ki(t,e)||(t=M1(),qt.lanes|=t,Ss|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Kn=!0),n.memoizedState=t)}function YM(n,e){var t=Pt;Pt=t!==0&&4>t?t:4,n(!0);var i=Mh.transition;Mh.transition={};try{n(!1),e()}finally{Pt=t,Mh.transition=i}}function vx(){return Ei().memoizedState}function $M(n,e,t){var i=Wr(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},xx(n))yx(e,t);else if(t=j1(n,e,t,i),t!==null){var r=Bn();Oi(t,n,i,r),_x(t,e,i)}}function KM(n,e,t){var i=Wr(n),r={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(xx(n))yx(e,r);else{var s=n.alternate;if(n.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,t);if(r.hasEagerState=!0,r.eagerState=o,ki(o,a)){var l=e.interleaved;l===null?(r.next=r,Hp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}t=j1(n,e,r,i),t!==null&&(r=Bn(),Oi(t,n,i,r),_x(t,e,i))}}function xx(n){var e=n.alternate;return n===qt||e!==null&&e===qt}function yx(n,e){To=hu=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function _x(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,Ap(n,t)}}var fu={readContext:wi,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useInsertionEffect:bn,useLayoutEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useMutableSource:bn,useSyncExternalStore:bn,useId:bn,unstable_isNewReconciler:!1},ZM={readContext:wi,useCallback:function(n,e){return Yi().memoizedState=[n,e===void 0?null:e],n},useContext:wi,useEffect:Nm,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,Dc(4194308,4,fx.bind(null,e,n),t)},useLayoutEffect:function(n,e){return Dc(4194308,4,n,e)},useInsertionEffect:function(n,e){return Dc(4,2,n,e)},useMemo:function(n,e){var t=Yi();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=Yi();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=$M.bind(null,qt,n),[i.memoizedState,n]},useRef:function(n){var e=Yi();return n={current:n},e.memoizedState=n},useState:Im,useDebugValue:Zp,useDeferredValue:function(n){return Yi().memoizedState=n},useTransition:function(){var n=Im(!1),e=n[0];return n=YM.bind(null,n[1]),Yi().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=qt,r=Yi();if(Bt){if(t===void 0)throw Error(we(407));t=t()}else{if(t=e(),pn===null)throw Error(we(349));Ms&30||rx(i,e,t)}r.memoizedState=t;var s={value:t,getSnapshot:e};return r.queue=s,Nm(ax.bind(null,i,s,n),[n]),i.flags|=2048,$o(9,sx.bind(null,i,s,t,e),void 0,null),t},useId:function(){var n=Yi(),e=pn.identifierPrefix;if(Bt){var t=cr,i=lr;t=(i&~(1<<32-Fi(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=qo++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=qM++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},JM={readContext:wi,useCallback:px,useContext:wi,useEffect:Kp,useImperativeHandle:dx,useInsertionEffect:ux,useLayoutEffect:hx,useMemo:mx,useReducer:Sh,useRef:cx,useState:function(){return Sh(Yo)},useDebugValue:Zp,useDeferredValue:function(n){var e=Ei();return gx(e,rn.memoizedState,n)},useTransition:function(){var n=Sh(Yo)[0],e=Ei().memoizedState;return[n,e]},useMutableSource:nx,useSyncExternalStore:ix,useId:vx,unstable_isNewReconciler:!1},QM={readContext:wi,useCallback:px,useContext:wi,useEffect:Kp,useImperativeHandle:dx,useInsertionEffect:ux,useLayoutEffect:hx,useMemo:mx,useReducer:wh,useRef:cx,useState:function(){return wh(Yo)},useDebugValue:Zp,useDeferredValue:function(n){var e=Ei();return rn===null?e.memoizedState=n:gx(e,rn.memoizedState,n)},useTransition:function(){var n=wh(Yo)[0],e=Ei().memoizedState;return[n,e]},useMutableSource:nx,useSyncExternalStore:ix,useId:vx,unstable_isNewReconciler:!1};function Ii(n,e){if(n&&n.defaultProps){e=$t({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function od(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:$t({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var Hu={isMounted:function(n){return(n=n._reactInternals)?As(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Bn(),r=Wr(n),s=hr(i,r);s.payload=e,t!=null&&(s.callback=t),e=Gr(n,s,r),e!==null&&(Oi(e,n,r,i),Ic(e,n,r))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Bn(),r=Wr(n),s=hr(i,r);s.tag=1,s.payload=e,t!=null&&(s.callback=t),e=Gr(n,s,r),e!==null&&(Oi(e,n,r,i),Ic(e,n,r))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Bn(),i=Wr(n),r=hr(t,i);r.tag=2,e!=null&&(r.callback=e),e=Gr(n,r,i),e!==null&&(Oi(e,n,i,t),Ic(e,n,i))}};function Dm(n,e,t,i,r,s,a){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Bo(t,i)||!Bo(r,s):!0}function Mx(n,e,t){var i=!1,r=$r,s=e.contextType;return typeof s=="object"&&s!==null?s=wi(s):(r=Qn(e)?ys:Nn.current,i=e.contextTypes,s=(i=i!=null)?Ma(n,r):$r),e=new e(t,s),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Hu,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=s),e}function Um(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&Hu.enqueueReplaceState(e,e.state,null)}function ld(n,e,t,i){var r=n.stateNode;r.props=t,r.state=n.memoizedState,r.refs={},Gp(n);var s=e.contextType;typeof s=="object"&&s!==null?r.context=wi(s):(s=Qn(e)?ys:Nn.current,r.context=Ma(n,s)),r.state=n.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(od(n,e,s,t),r.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Hu.enqueueReplaceState(r,r.state,null),cu(n,t,r,i),r.state=n.memoizedState),typeof r.componentDidMount=="function"&&(n.flags|=4194308)}function Ta(n,e){try{var t="",i=e;do t+=b_(i),i=i.return;while(i);var r=t}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:n,source:e,stack:r,digest:null}}function Eh(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function cd(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var jM=typeof WeakMap=="function"?WeakMap:Map;function Sx(n,e,t){t=hr(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){pu||(pu=!0,yd=i),cd(n,e)},t}function wx(n,e,t){t=hr(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;t.payload=function(){return i(r)},t.callback=function(){cd(n,e)}}var s=n.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){cd(n,e),typeof i!="function"&&(Vr===null?Vr=new Set([this]):Vr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),t}function zm(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new jM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(t)||(r.add(t),n=dS.bind(null,n,e,t),e.then(n,n))}function Fm(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function Om(n,e,t,i,r){return n.mode&1?(n.flags|=65536,n.lanes=r,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=hr(-1,1),e.tag=2,Gr(t,e,1))),t.lanes|=1),n)}var eS=yr.ReactCurrentOwner,Kn=!1;function kn(n,e,t,i){e.child=n===null?Q1(e,null,t,i):wa(e,n.child,t,i)}function km(n,e,t,i,r){t=t.render;var s=e.ref;return va(e,r),i=Yp(n,e,t,i,s,r),t=$p(),n!==null&&!Kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,xr(n,e,r)):(Bt&&t&&Up(e),e.flags|=1,kn(n,e,i,r),e.child)}function Bm(n,e,t,i,r){if(n===null){var s=t.type;return typeof s=="function"&&!r0(s)&&s.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=s,Ex(n,e,s,i,r)):(n=Oc(t.type,null,i,e,e.mode,r),n.ref=e.ref,n.return=e,e.child=n)}if(s=n.child,!(n.lanes&r)){var a=s.memoizedProps;if(t=t.compare,t=t!==null?t:Bo,t(a,i)&&n.ref===e.ref)return xr(n,e,r)}return e.flags|=1,n=Xr(s,i),n.ref=e.ref,n.return=e,e.child=n}function Ex(n,e,t,i,r){if(n!==null){var s=n.memoizedProps;if(Bo(s,i)&&n.ref===e.ref)if(Kn=!1,e.pendingProps=i=s,(n.lanes&r)!==0)n.flags&131072&&(Kn=!0);else return e.lanes=n.lanes,xr(n,e,r)}return ud(n,e,t,i,r)}function Tx(n,e,t){var i=e.pendingProps,r=i.children,s=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Dt(ha,si),si|=t;else{if(!(t&1073741824))return n=s!==null?s.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,Dt(ha,si),si|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:t,Dt(ha,si),si|=i}else s!==null?(i=s.baseLanes|t,e.memoizedState=null):i=t,Dt(ha,si),si|=i;return kn(n,e,r,t),e.child}function bx(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function ud(n,e,t,i,r){var s=Qn(t)?ys:Nn.current;return s=Ma(e,s),va(e,r),t=Yp(n,e,t,i,s,r),i=$p(),n!==null&&!Kn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~r,xr(n,e,r)):(Bt&&i&&Up(e),e.flags|=1,kn(n,e,t,r),e.child)}function Hm(n,e,t,i,r){if(Qn(t)){var s=!0;ru(e)}else s=!1;if(va(e,r),e.stateNode===null)Uc(n,e),Mx(e,t,i),ld(e,t,i,r),i=!0;else if(n===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=t.contextType;typeof c=="object"&&c!==null?c=wi(c):(c=Qn(t)?ys:Nn.current,c=Ma(e,c));var u=t.getDerivedStateFromProps,h=typeof u=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Um(e,a,i,c),Cr=!1;var m=e.memoizedState;a.state=m,cu(e,i,a,r),l=e.memoizedState,o!==i||m!==l||Jn.current||Cr?(typeof u=="function"&&(od(e,t,u,i),l=e.memoizedState),(o=Cr||Dm(e,t,o,i,m,l,c))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,ex(n,e),o=e.memoizedProps,c=e.type===e.elementType?o:Ii(e.type,o),a.props=c,h=e.pendingProps,m=a.context,l=t.contextType,typeof l=="object"&&l!==null?l=wi(l):(l=Qn(t)?ys:Nn.current,l=Ma(e,l));var f=t.getDerivedStateFromProps;(u=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||m!==l)&&Um(e,a,i,l),Cr=!1,m=e.memoizedState,a.state=m,cu(e,i,a,r);var g=e.memoizedState;o!==h||m!==g||Jn.current||Cr?(typeof f=="function"&&(od(e,t,f,i),g=e.memoizedState),(c=Cr||Dm(e,t,c,i,m,g,l)||!1)?(u||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&m===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&m===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===n.memoizedProps&&m===n.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===n.memoizedProps&&m===n.memoizedState||(e.flags|=1024),i=!1)}return hd(n,e,t,i,s,r)}function hd(n,e,t,i,r,s){bx(n,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&bm(e,t,!1),xr(n,e,s);i=e.stateNode,eS.current=e;var o=a&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&a?(e.child=wa(e,n.child,null,s),e.child=wa(e,null,o,s)):kn(n,e,o,s),e.memoizedState=i.state,r&&bm(e,t,!0),e.child}function Ax(n){var e=n.stateNode;e.pendingContext?Tm(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Tm(n,e.context,!1),Vp(n,e.containerInfo)}function Gm(n,e,t,i,r){return Sa(),Fp(r),e.flags|=256,kn(n,e,t,i),e.child}var fd={dehydrated:null,treeContext:null,retryLane:0};function dd(n){return{baseLanes:n,cachePool:null,transitions:null}}function Rx(n,e,t){var i=e.pendingProps,r=Wt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=n!==null&&n.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(r|=1),Dt(Wt,r&1),n===null)return sd(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,n=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Wu(a,i,0,null),n=vs(n,i,t,null),s.return=e,n.return=e,s.sibling=n,e.child=s,e.child.memoizedState=dd(t),e.memoizedState=fd,n):Jp(e,a));if(r=n.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return tS(n,e,a,i,o,r,t);if(s){s=i.fallback,a=e.mode,r=n.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Xr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Xr(o,s):(s=vs(s,a,t,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=n.child.memoizedState,a=a===null?dd(t):{baseLanes:a.baseLanes|t,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=n.childLanes&~t,e.memoizedState=fd,i}return s=n.child,n=s.sibling,i=Xr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Jp(n,e){return e=Wu({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Pl(n,e,t,i){return i!==null&&Fp(i),wa(e,n.child,null,t),n=Jp(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function tS(n,e,t,i,r,s,a){if(t)return e.flags&256?(e.flags&=-257,i=Eh(Error(we(422))),Pl(n,e,a,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Wu({mode:"visible",children:i.children},r,0,null),s=vs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&wa(e,n.child,null,a),e.child.memoizedState=dd(a),e.memoizedState=fd,s);if(!(e.mode&1))return Pl(n,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(we(419)),i=Eh(s,i,void 0),Pl(n,e,a,i)}if(o=(a&n.childLanes)!==0,Kn||o){if(i=pn,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,vr(n,r),Oi(i,n,r,-1))}return i0(),i=Eh(Error(we(421))),Pl(n,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=n.child,e=pS.bind(null,n),r._reactRetry=e,null):(n=s.treeContext,ci=Hr(r.nextSibling),ui=e,Bt=!0,Di=null,n!==null&&(gi[vi++]=lr,gi[vi++]=cr,gi[vi++]=_s,lr=n.id,cr=n.overflow,_s=e),e=Jp(e,i.children),e.flags|=4096,e)}function Vm(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),ad(n.return,e,t)}function Th(n,e,t,i,r){var s=n.memoizedState;s===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=t,s.tailMode=r)}function Cx(n,e,t){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(kn(n,e,i.children,t),i=Wt.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)e:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Vm(n,t,e);else if(n.tag===19)Vm(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break e;for(;n.sibling===null;){if(n.return===null||n.return===e)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(Dt(Wt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(t=e.child,r=null;t!==null;)n=t.alternate,n!==null&&uu(n)===null&&(r=t),t=t.sibling;t=r,t===null?(r=e.child,e.child=null):(r=t.sibling,t.sibling=null),Th(e,!1,r,t,s);break;case"backwards":for(t=null,r=e.child,e.child=null;r!==null;){if(n=r.alternate,n!==null&&uu(n)===null){e.child=r;break}n=r.sibling,r.sibling=t,t=r,r=n}Th(e,!0,t,null,s);break;case"together":Th(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Uc(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function xr(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),Ss|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(we(153));if(e.child!==null){for(n=e.child,t=Xr(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Xr(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function nS(n,e,t){switch(e.tag){case 3:Ax(e),Sa();break;case 5:tx(e);break;case 1:Qn(e.type)&&ru(e);break;case 4:Vp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Dt(ou,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Dt(Wt,Wt.current&1),e.flags|=128,null):t&e.child.childLanes?Rx(n,e,t):(Dt(Wt,Wt.current&1),n=xr(n,e,t),n!==null?n.sibling:null);Dt(Wt,Wt.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Cx(n,e,t);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Dt(Wt,Wt.current),i)break;return null;case 22:case 23:return e.lanes=0,Tx(n,e,t)}return xr(n,e,t)}var Px,pd,Lx,Ix;Px=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};pd=function(){};Lx=function(n,e,t,i){var r=n.memoizedProps;if(r!==i){n=e.stateNode,ms(Qi.current);var s=null;switch(t){case"input":r=zf(n,r),i=zf(n,i),s=[];break;case"select":r=$t({},r,{value:void 0}),i=$t({},i,{value:void 0}),s=[];break;case"textarea":r=kf(n,r),i=kf(n,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=nu)}Hf(t,i);var a;t=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(t||(t={}),t[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(No.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(t||(t={}),t[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(t||(t={}),t[a]=l[a])}else t||(s||(s=[]),s.push(c,t)),t=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(No.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Ft("scroll",n),s||o===l||(s=[])):(s=s||[]).push(c,l))}t&&(s=s||[]).push("style",t);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};Ix=function(n,e,t,i){t!==i&&(e.flags|=4)};function $a(n,e){if(!Bt)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function An(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=n,r=r.sibling;else for(r=n.child;r!==null;)t|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=n,r=r.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function iS(n,e,t){var i=e.pendingProps;switch(zp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return An(e),null;case 1:return Qn(e.type)&&iu(),An(e),null;case 3:return i=e.stateNode,Ea(),Ot(Jn),Ot(Nn),Xp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Rl(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Di!==null&&(Sd(Di),Di=null))),pd(n,e),An(e),null;case 5:Wp(e);var r=ms(Xo.current);if(t=e.type,n!==null&&e.stateNode!=null)Lx(n,e,t,i,r),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(we(166));return An(e),null}if(n=ms(Qi.current),Rl(e)){i=e.stateNode,t=e.type;var s=e.memoizedProps;switch(i[Ki]=e,i[Vo]=s,n=(e.mode&1)!==0,t){case"dialog":Ft("cancel",i),Ft("close",i);break;case"iframe":case"object":case"embed":Ft("load",i);break;case"video":case"audio":for(r=0;r<mo.length;r++)Ft(mo[r],i);break;case"source":Ft("error",i);break;case"img":case"image":case"link":Ft("error",i),Ft("load",i);break;case"details":Ft("toggle",i);break;case"input":Q0(i,s),Ft("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Ft("invalid",i);break;case"textarea":em(i,s),Ft("invalid",i)}Hf(t,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&Al(i.textContent,o,n),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&Al(i.textContent,o,n),r=["children",""+o]):No.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&Ft("scroll",i)}switch(t){case"input":yl(i),j0(i,s,!0);break;case"textarea":yl(i),tm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=nu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=a1(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=a.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=a.createElement(t,{is:i.is}):(n=a.createElement(t),t==="select"&&(a=n,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):n=a.createElementNS(n,t),n[Ki]=e,n[Vo]=i,Px(n,e,!1,!1),e.stateNode=n;e:{switch(a=Gf(t,i),t){case"dialog":Ft("cancel",n),Ft("close",n),r=i;break;case"iframe":case"object":case"embed":Ft("load",n),r=i;break;case"video":case"audio":for(r=0;r<mo.length;r++)Ft(mo[r],n);r=i;break;case"source":Ft("error",n),r=i;break;case"img":case"image":case"link":Ft("error",n),Ft("load",n),r=i;break;case"details":Ft("toggle",n),r=i;break;case"input":Q0(n,i),r=zf(n,i),Ft("invalid",n);break;case"option":r=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},r=$t({},i,{value:void 0}),Ft("invalid",n);break;case"textarea":em(n,i),r=kf(n,i),Ft("invalid",n);break;default:r=i}Hf(t,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?c1(n,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&o1(n,l)):s==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&Do(n,l):typeof l=="number"&&Do(n,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(No.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Ft("scroll",n):l!=null&&Mp(n,s,l,a))}switch(t){case"input":yl(n),j0(n,i,!1);break;case"textarea":yl(n),tm(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Yr(i.value));break;case"select":n.multiple=!!i.multiple,s=i.value,s!=null?da(n,!!i.multiple,s,!1):i.defaultValue!=null&&da(n,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(n.onclick=nu)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return An(e),null;case 6:if(n&&e.stateNode!=null)Ix(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(we(166));if(t=ms(Xo.current),ms(Qi.current),Rl(e)){if(i=e.stateNode,t=e.memoizedProps,i[Ki]=e,(s=i.nodeValue!==t)&&(n=ui,n!==null))switch(n.tag){case 3:Al(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Al(i.nodeValue,t,(n.mode&1)!==0)}s&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[Ki]=e,e.stateNode=i}return An(e),null;case 13:if(Ot(Wt),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Bt&&ci!==null&&e.mode&1&&!(e.flags&128))Z1(),Sa(),e.flags|=98560,s=!1;else if(s=Rl(e),i!==null&&i.dehydrated!==null){if(n===null){if(!s)throw Error(we(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(we(317));s[Ki]=e}else Sa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;An(e),s=!1}else Di!==null&&(Sd(Di),Di=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Wt.current&1?an===0&&(an=3):i0())),e.updateQueue!==null&&(e.flags|=4),An(e),null);case 4:return Ea(),pd(n,e),n===null&&Ho(e.stateNode.containerInfo),An(e),null;case 10:return Bp(e.type._context),An(e),null;case 17:return Qn(e.type)&&iu(),An(e),null;case 19:if(Ot(Wt),s=e.memoizedState,s===null)return An(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)$a(s,!1);else{if(an!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(a=uu(n),a!==null){for(e.flags|=128,$a(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)s=t,n=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=n,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,n=a.dependencies,s.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return Dt(Wt,Wt.current&1|2),e.child}n=n.sibling}s.tail!==null&&jt()>ba&&(e.flags|=128,i=!0,$a(s,!1),e.lanes=4194304)}else{if(!i)if(n=uu(a),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),$a(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!Bt)return An(e),null}else 2*jt()-s.renderingStartTime>ba&&t!==1073741824&&(e.flags|=128,i=!0,$a(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(t=s.last,t!==null?t.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=jt(),e.sibling=null,t=Wt.current,Dt(Wt,i?t&1|2:t&1),e):(An(e),null);case 22:case 23:return n0(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?si&1073741824&&(An(e),e.subtreeFlags&6&&(e.flags|=8192)):An(e),null;case 24:return null;case 25:return null}throw Error(we(156,e.tag))}function rS(n,e){switch(zp(e),e.tag){case 1:return Qn(e.type)&&iu(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Ea(),Ot(Jn),Ot(Nn),Xp(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Wp(e),null;case 13:if(Ot(Wt),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(we(340));Sa()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Ot(Wt),null;case 4:return Ea(),null;case 10:return Bp(e.type._context),null;case 22:case 23:return n0(),null;case 24:return null;default:return null}}var Ll=!1,Pn=!1,sS=typeof WeakSet=="function"?WeakSet:Set,Ye=null;function ua(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){Jt(n,e,i)}else t.current=null}function md(n,e,t){try{t()}catch(i){Jt(n,e,i)}}var Wm=!1;function aS(n,e){if(Qf=jc,n=F1(),Dp(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else e:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{t.nodeType,s.nodeType}catch{t=null;break e}var a=0,o=-1,l=-1,c=0,u=0,h=n,m=null;t:for(;;){for(var f;h!==t||r!==0&&h.nodeType!==3||(o=a+r),h!==s||i!==0&&h.nodeType!==3||(l=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(f=h.firstChild)!==null;)m=h,h=f;for(;;){if(h===n)break t;if(m===t&&++c===r&&(o=a),m===s&&++u===i&&(l=a),(f=h.nextSibling)!==null)break;h=m,m=h.parentNode}h=f}t=o===-1||l===-1?null:{start:o,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(jf={focusedElem:n,selectionRange:t},jc=!1,Ye=e;Ye!==null;)if(e=Ye,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,Ye=n;else for(;Ye!==null;){e=Ye;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var M=g.memoizedProps,v=g.memoizedState,d=e.stateNode,p=d.getSnapshotBeforeUpdate(e.elementType===e.type?M:Ii(e.type,M),v);d.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(we(163))}}catch(_){Jt(e,e.return,_)}if(n=e.sibling,n!==null){n.return=e.return,Ye=n;break}Ye=e.return}return g=Wm,Wm=!1,g}function bo(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&n)===n){var s=r.destroy;r.destroy=void 0,s!==void 0&&md(e,t,s)}r=r.next}while(r!==i)}}function Gu(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function gd(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Nx(n){var e=n.alternate;e!==null&&(n.alternate=null,Nx(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[Ki],delete e[Vo],delete e[nd],delete e[GM],delete e[VM])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Dx(n){return n.tag===5||n.tag===3||n.tag===4}function Xm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Dx(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function vd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=nu));else if(i!==4&&(n=n.child,n!==null))for(vd(n,e,t),n=n.sibling;n!==null;)vd(n,e,t),n=n.sibling}function xd(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(xd(n,e,t),n=n.sibling;n!==null;)xd(n,e,t),n=n.sibling}var gn=null,Ni=!1;function Mr(n,e,t){for(t=t.child;t!==null;)Ux(n,e,t),t=t.sibling}function Ux(n,e,t){if(Ji&&typeof Ji.onCommitFiberUnmount=="function")try{Ji.onCommitFiberUnmount(Du,t)}catch{}switch(t.tag){case 5:Pn||ua(t,e);case 6:var i=gn,r=Ni;gn=null,Mr(n,e,t),gn=i,Ni=r,gn!==null&&(Ni?(n=gn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):gn.removeChild(t.stateNode));break;case 18:gn!==null&&(Ni?(n=gn,t=t.stateNode,n.nodeType===8?xh(n.parentNode,t):n.nodeType===1&&xh(n,t),Oo(n)):xh(gn,t.stateNode));break;case 4:i=gn,r=Ni,gn=t.stateNode.containerInfo,Ni=!0,Mr(n,e,t),gn=i,Ni=r;break;case 0:case 11:case 14:case 15:if(!Pn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&md(t,e,a),r=r.next}while(r!==i)}Mr(n,e,t);break;case 1:if(!Pn&&(ua(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(o){Jt(t,e,o)}Mr(n,e,t);break;case 21:Mr(n,e,t);break;case 22:t.mode&1?(Pn=(i=Pn)||t.memoizedState!==null,Mr(n,e,t),Pn=i):Mr(n,e,t);break;default:Mr(n,e,t)}}function qm(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new sS),e.forEach(function(i){var r=mS.bind(null,n,i);t.has(i)||(t.add(i),i.then(r,r))})}}function Ri(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var r=t[i];try{var s=n,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:gn=o.stateNode,Ni=!1;break e;case 3:gn=o.stateNode.containerInfo,Ni=!0;break e;case 4:gn=o.stateNode.containerInfo,Ni=!0;break e}o=o.return}if(gn===null)throw Error(we(160));Ux(s,a,r),gn=null,Ni=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Jt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)zx(e,n),e=e.sibling}function zx(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ri(e,n),Wi(n),i&4){try{bo(3,n,n.return),Gu(3,n)}catch(M){Jt(n,n.return,M)}try{bo(5,n,n.return)}catch(M){Jt(n,n.return,M)}}break;case 1:Ri(e,n),Wi(n),i&512&&t!==null&&ua(t,t.return);break;case 5:if(Ri(e,n),Wi(n),i&512&&t!==null&&ua(t,t.return),n.flags&32){var r=n.stateNode;try{Do(r,"")}catch(M){Jt(n,n.return,M)}}if(i&4&&(r=n.stateNode,r!=null)){var s=n.memoizedProps,a=t!==null?t.memoizedProps:s,o=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&r1(r,s),Gf(o,a);var c=Gf(o,s);for(a=0;a<l.length;a+=2){var u=l[a],h=l[a+1];u==="style"?c1(r,h):u==="dangerouslySetInnerHTML"?o1(r,h):u==="children"?Do(r,h):Mp(r,u,h,c)}switch(o){case"input":Ff(r,s);break;case"textarea":s1(r,s);break;case"select":var m=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var f=s.value;f!=null?da(r,!!s.multiple,f,!1):m!==!!s.multiple&&(s.defaultValue!=null?da(r,!!s.multiple,s.defaultValue,!0):da(r,!!s.multiple,s.multiple?[]:"",!1))}r[Vo]=s}catch(M){Jt(n,n.return,M)}}break;case 6:if(Ri(e,n),Wi(n),i&4){if(n.stateNode===null)throw Error(we(162));r=n.stateNode,s=n.memoizedProps;try{r.nodeValue=s}catch(M){Jt(n,n.return,M)}}break;case 3:if(Ri(e,n),Wi(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{Oo(e.containerInfo)}catch(M){Jt(n,n.return,M)}break;case 4:Ri(e,n),Wi(n);break;case 13:Ri(e,n),Wi(n),r=n.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(e0=jt())),i&4&&qm(n);break;case 22:if(u=t!==null&&t.memoizedState!==null,n.mode&1?(Pn=(c=Pn)||u,Ri(e,n),Pn=c):Ri(e,n),Wi(n),i&8192){if(c=n.memoizedState!==null,(n.stateNode.isHidden=c)&&!u&&n.mode&1)for(Ye=n,u=n.child;u!==null;){for(h=Ye=u;Ye!==null;){switch(m=Ye,f=m.child,m.tag){case 0:case 11:case 14:case 15:bo(4,m,m.return);break;case 1:ua(m,m.return);var g=m.stateNode;if(typeof g.componentWillUnmount=="function"){i=m,t=m.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(M){Jt(i,t,M)}}break;case 5:ua(m,m.return);break;case 22:if(m.memoizedState!==null){$m(h);continue}}f!==null?(f.return=m,Ye=f):$m(h)}u=u.sibling}e:for(u=null,h=n;;){if(h.tag===5){if(u===null){u=h;try{r=h.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=h.stateNode,l=h.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=l1("display",a))}catch(M){Jt(n,n.return,M)}}}else if(h.tag===6){if(u===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(M){Jt(n,n.return,M)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===n)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===n)break e;for(;h.sibling===null;){if(h.return===null||h.return===n)break e;u===h&&(u=null),h=h.return}u===h&&(u=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ri(e,n),Wi(n),i&4&&qm(n);break;case 21:break;default:Ri(e,n),Wi(n)}}function Wi(n){var e=n.flags;if(e&2){try{e:{for(var t=n.return;t!==null;){if(Dx(t)){var i=t;break e}t=t.return}throw Error(we(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Do(r,""),i.flags&=-33);var s=Xm(n);xd(n,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Xm(n);vd(n,o,a);break;default:throw Error(we(161))}}catch(l){Jt(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function oS(n,e,t){Ye=n,Fx(n)}function Fx(n,e,t){for(var i=(n.mode&1)!==0;Ye!==null;){var r=Ye,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||Ll;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||Pn;o=Ll;var c=Pn;if(Ll=a,(Pn=l)&&!c)for(Ye=r;Ye!==null;)a=Ye,l=a.child,a.tag===22&&a.memoizedState!==null?Km(r):l!==null?(l.return=a,Ye=l):Km(r);for(;s!==null;)Ye=s,Fx(s),s=s.sibling;Ye=r,Ll=o,Pn=c}Ym(n)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ye=s):Ym(n)}}function Ym(n){for(;Ye!==null;){var e=Ye;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Pn||Gu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!Pn)if(t===null)i.componentDidMount();else{var r=e.elementType===e.type?t.memoizedProps:Ii(e.type,t.memoizedProps);i.componentDidUpdate(r,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Lm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Lm(e,a,t)}break;case 5:var o=e.stateNode;if(t===null&&e.flags&4){t=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var u=c.memoizedState;if(u!==null){var h=u.dehydrated;h!==null&&Oo(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(we(163))}Pn||e.flags&512&&gd(e)}catch(m){Jt(e,e.return,m)}}if(e===n){Ye=null;break}if(t=e.sibling,t!==null){t.return=e.return,Ye=t;break}Ye=e.return}}function $m(n){for(;Ye!==null;){var e=Ye;if(e===n){Ye=null;break}var t=e.sibling;if(t!==null){t.return=e.return,Ye=t;break}Ye=e.return}}function Km(n){for(;Ye!==null;){var e=Ye;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{Gu(4,e)}catch(l){Jt(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Jt(e,r,l)}}var s=e.return;try{gd(e)}catch(l){Jt(e,s,l)}break;case 5:var a=e.return;try{gd(e)}catch(l){Jt(e,a,l)}}}catch(l){Jt(e,e.return,l)}if(e===n){Ye=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Ye=o;break}Ye=e.return}}var lS=Math.ceil,du=yr.ReactCurrentDispatcher,Qp=yr.ReactCurrentOwner,Si=yr.ReactCurrentBatchConfig,St=0,pn=null,nn=null,Sn=0,si=0,ha=Jr(0),an=0,Ko=null,Ss=0,Vu=0,jp=0,Ao=null,Yn=null,e0=0,ba=1/0,ar=null,pu=!1,yd=null,Vr=null,Il=!1,Ur=null,mu=0,Ro=0,_d=null,zc=-1,Fc=0;function Bn(){return St&6?jt():zc!==-1?zc:zc=jt()}function Wr(n){return n.mode&1?St&2&&Sn!==0?Sn&-Sn:XM.transition!==null?(Fc===0&&(Fc=M1()),Fc):(n=Pt,n!==0||(n=window.event,n=n===void 0?16:R1(n.type)),n):1}function Oi(n,e,t,i){if(50<Ro)throw Ro=0,_d=null,Error(we(185));al(n,t,i),(!(St&2)||n!==pn)&&(n===pn&&(!(St&2)&&(Vu|=t),an===4&&Ir(n,Sn)),jn(n,i),t===1&&St===0&&!(e.mode&1)&&(ba=jt()+500,ku&&Qr()))}function jn(n,e){var t=n.callbackNode;X_(n,e);var i=Qc(n,n===pn?Sn:0);if(i===0)t!==null&&rm(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&rm(t),e===1)n.tag===0?WM(Zm.bind(null,n)):Y1(Zm.bind(null,n)),BM(function(){!(St&6)&&Qr()}),t=null;else{switch(S1(i)){case 1:t=bp;break;case 4:t=y1;break;case 16:t=Jc;break;case 536870912:t=_1;break;default:t=Jc}t=Xx(t,Ox.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Ox(n,e){if(zc=-1,Fc=0,St&6)throw Error(we(327));var t=n.callbackNode;if(xa()&&n.callbackNode!==t)return null;var i=Qc(n,n===pn?Sn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=gu(n,i);else{e=i;var r=St;St|=2;var s=Bx();(pn!==n||Sn!==e)&&(ar=null,ba=jt()+500,gs(n,e));do try{hS();break}catch(o){kx(n,o)}while(!0);kp(),du.current=s,St=r,nn!==null?e=0:(pn=null,Sn=0,e=an)}if(e!==0){if(e===2&&(r=Yf(n),r!==0&&(i=r,e=Md(n,r))),e===1)throw t=Ko,gs(n,0),Ir(n,i),jn(n,jt()),t;if(e===6)Ir(n,i);else{if(r=n.current.alternate,!(i&30)&&!cS(r)&&(e=gu(n,i),e===2&&(s=Yf(n),s!==0&&(i=s,e=Md(n,s))),e===1))throw t=Ko,gs(n,0),Ir(n,i),jn(n,jt()),t;switch(n.finishedWork=r,n.finishedLanes=i,e){case 0:case 1:throw Error(we(345));case 2:hs(n,Yn,ar);break;case 3:if(Ir(n,i),(i&130023424)===i&&(e=e0+500-jt(),10<e)){if(Qc(n,0)!==0)break;if(r=n.suspendedLanes,(r&i)!==i){Bn(),n.pingedLanes|=n.suspendedLanes&r;break}n.timeoutHandle=td(hs.bind(null,n,Yn,ar),e);break}hs(n,Yn,ar);break;case 4:if(Ir(n,i),(i&4194240)===i)break;for(e=n.eventTimes,r=-1;0<i;){var a=31-Fi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*lS(i/1960))-i,10<i){n.timeoutHandle=td(hs.bind(null,n,Yn,ar),i);break}hs(n,Yn,ar);break;case 5:hs(n,Yn,ar);break;default:throw Error(we(329))}}}return jn(n,jt()),n.callbackNode===t?Ox.bind(null,n):null}function Md(n,e){var t=Ao;return n.current.memoizedState.isDehydrated&&(gs(n,e).flags|=256),n=gu(n,e),n!==2&&(e=Yn,Yn=t,e!==null&&Sd(e)),n}function Sd(n){Yn===null?Yn=n:Yn.push.apply(Yn,n)}function cS(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var r=t[i],s=r.getSnapshot;r=r.value;try{if(!ki(s(),r))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ir(n,e){for(e&=~jp,e&=~Vu,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Fi(e),i=1<<t;n[t]=-1,e&=~i}}function Zm(n){if(St&6)throw Error(we(327));xa();var e=Qc(n,0);if(!(e&1))return jn(n,jt()),null;var t=gu(n,e);if(n.tag!==0&&t===2){var i=Yf(n);i!==0&&(e=i,t=Md(n,i))}if(t===1)throw t=Ko,gs(n,0),Ir(n,e),jn(n,jt()),t;if(t===6)throw Error(we(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,hs(n,Yn,ar),jn(n,jt()),null}function t0(n,e){var t=St;St|=1;try{return n(e)}finally{St=t,St===0&&(ba=jt()+500,ku&&Qr())}}function ws(n){Ur!==null&&Ur.tag===0&&!(St&6)&&xa();var e=St;St|=1;var t=Si.transition,i=Pt;try{if(Si.transition=null,Pt=1,n)return n()}finally{Pt=i,Si.transition=t,St=e,!(St&6)&&Qr()}}function n0(){si=ha.current,Ot(ha)}function gs(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,kM(t)),nn!==null)for(t=nn.return;t!==null;){var i=t;switch(zp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&iu();break;case 3:Ea(),Ot(Jn),Ot(Nn),Xp();break;case 5:Wp(i);break;case 4:Ea();break;case 13:Ot(Wt);break;case 19:Ot(Wt);break;case 10:Bp(i.type._context);break;case 22:case 23:n0()}t=t.return}if(pn=n,nn=n=Xr(n.current,null),Sn=si=e,an=0,Ko=null,jp=Vu=Ss=0,Yn=Ao=null,ps!==null){for(e=0;e<ps.length;e++)if(t=ps[e],i=t.interleaved,i!==null){t.interleaved=null;var r=i.next,s=t.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}t.pending=i}ps=null}return n}function kx(n,e){do{var t=nn;try{if(kp(),Nc.current=fu,hu){for(var i=qt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}hu=!1}if(Ms=0,fn=rn=qt=null,To=!1,qo=0,Qp.current=null,t===null||t.return===null){an=1,Ko=e,nn=null;break}e:{var s=n,a=t.return,o=t,l=e;if(e=Sn,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,u=o,h=u.tag;if(!(u.mode&1)&&(h===0||h===11||h===15)){var m=u.alternate;m?(u.updateQueue=m.updateQueue,u.memoizedState=m.memoizedState,u.lanes=m.lanes):(u.updateQueue=null,u.memoizedState=null)}var f=Fm(a);if(f!==null){f.flags&=-257,Om(f,a,o,s,e),f.mode&1&&zm(s,c,e),e=f,l=c;var g=e.updateQueue;if(g===null){var M=new Set;M.add(l),e.updateQueue=M}else g.add(l);break e}else{if(!(e&1)){zm(s,c,e),i0();break e}l=Error(we(426))}}else if(Bt&&o.mode&1){var v=Fm(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Om(v,a,o,s,e),Fp(Ta(l,o));break e}}s=l=Ta(l,o),an!==4&&(an=2),Ao===null?Ao=[s]:Ao.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var d=Sx(s,l,e);Pm(s,d);break e;case 1:o=l;var p=s.type,x=s.stateNode;if(!(s.flags&128)&&(typeof p.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Vr===null||!Vr.has(x)))){s.flags|=65536,e&=-e,s.lanes|=e;var _=wx(s,o,e);Pm(s,_);break e}}s=s.return}while(s!==null)}Gx(t)}catch(w){e=w,nn===t&&t!==null&&(nn=t=t.return);continue}break}while(!0)}function Bx(){var n=du.current;return du.current=fu,n===null?fu:n}function i0(){(an===0||an===3||an===2)&&(an=4),pn===null||!(Ss&268435455)&&!(Vu&268435455)||Ir(pn,Sn)}function gu(n,e){var t=St;St|=2;var i=Bx();(pn!==n||Sn!==e)&&(ar=null,gs(n,e));do try{uS();break}catch(r){kx(n,r)}while(!0);if(kp(),St=t,du.current=i,nn!==null)throw Error(we(261));return pn=null,Sn=0,an}function uS(){for(;nn!==null;)Hx(nn)}function hS(){for(;nn!==null&&!z_();)Hx(nn)}function Hx(n){var e=Wx(n.alternate,n,si);n.memoizedProps=n.pendingProps,e===null?Gx(n):nn=e,Qp.current=null}function Gx(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=rS(t,e),t!==null){t.flags&=32767,nn=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{an=6,nn=null;return}}else if(t=iS(t,e,si),t!==null){nn=t;return}if(e=e.sibling,e!==null){nn=e;return}nn=e=n}while(e!==null);an===0&&(an=5)}function hs(n,e,t){var i=Pt,r=Si.transition;try{Si.transition=null,Pt=1,fS(n,e,t,i)}finally{Si.transition=r,Pt=i}return null}function fS(n,e,t,i){do xa();while(Ur!==null);if(St&6)throw Error(we(327));t=n.finishedWork;var r=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(we(177));n.callbackNode=null,n.callbackPriority=0;var s=t.lanes|t.childLanes;if(q_(n,s),n===pn&&(nn=pn=null,Sn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Il||(Il=!0,Xx(Jc,function(){return xa(),null})),s=(t.flags&15990)!==0,t.subtreeFlags&15990||s){s=Si.transition,Si.transition=null;var a=Pt;Pt=1;var o=St;St|=4,Qp.current=null,aS(n,t),zx(t,n),IM(jf),jc=!!Qf,jf=Qf=null,n.current=t,oS(t),F_(),St=o,Pt=a,Si.transition=s}else n.current=t;if(Il&&(Il=!1,Ur=n,mu=r),s=n.pendingLanes,s===0&&(Vr=null),B_(t.stateNode),jn(n,jt()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)r=e[t],i(r.value,{componentStack:r.stack,digest:r.digest});if(pu)throw pu=!1,n=yd,yd=null,n;return mu&1&&n.tag!==0&&xa(),s=n.pendingLanes,s&1?n===_d?Ro++:(Ro=0,_d=n):Ro=0,Qr(),null}function xa(){if(Ur!==null){var n=S1(mu),e=Si.transition,t=Pt;try{if(Si.transition=null,Pt=16>n?16:n,Ur===null)var i=!1;else{if(n=Ur,Ur=null,mu=0,St&6)throw Error(we(331));var r=St;for(St|=4,Ye=n.current;Ye!==null;){var s=Ye,a=s.child;if(Ye.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Ye=c;Ye!==null;){var u=Ye;switch(u.tag){case 0:case 11:case 15:bo(8,u,s)}var h=u.child;if(h!==null)h.return=u,Ye=h;else for(;Ye!==null;){u=Ye;var m=u.sibling,f=u.return;if(Nx(u),u===c){Ye=null;break}if(m!==null){m.return=f,Ye=m;break}Ye=f}}}var g=s.alternate;if(g!==null){var M=g.child;if(M!==null){g.child=null;do{var v=M.sibling;M.sibling=null,M=v}while(M!==null)}}Ye=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Ye=a;else e:for(;Ye!==null;){if(s=Ye,s.flags&2048)switch(s.tag){case 0:case 11:case 15:bo(9,s,s.return)}var d=s.sibling;if(d!==null){d.return=s.return,Ye=d;break e}Ye=s.return}}var p=n.current;for(Ye=p;Ye!==null;){a=Ye;var x=a.child;if(a.subtreeFlags&2064&&x!==null)x.return=a,Ye=x;else e:for(a=p;Ye!==null;){if(o=Ye,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Gu(9,o)}}catch(w){Jt(o,o.return,w)}if(o===a){Ye=null;break e}var _=o.sibling;if(_!==null){_.return=o.return,Ye=_;break e}Ye=o.return}}if(St=r,Qr(),Ji&&typeof Ji.onPostCommitFiberRoot=="function")try{Ji.onPostCommitFiberRoot(Du,n)}catch{}i=!0}return i}finally{Pt=t,Si.transition=e}}return!1}function Jm(n,e,t){e=Ta(t,e),e=Sx(n,e,1),n=Gr(n,e,1),e=Bn(),n!==null&&(al(n,1,e),jn(n,e))}function Jt(n,e,t){if(n.tag===3)Jm(n,n,t);else for(;e!==null;){if(e.tag===3){Jm(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Vr===null||!Vr.has(i))){n=Ta(t,n),n=wx(e,n,1),e=Gr(e,n,1),n=Bn(),e!==null&&(al(e,1,n),jn(e,n));break}}e=e.return}}function dS(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Bn(),n.pingedLanes|=n.suspendedLanes&t,pn===n&&(Sn&t)===t&&(an===4||an===3&&(Sn&130023424)===Sn&&500>jt()-e0?gs(n,0):jp|=t),jn(n,e)}function Vx(n,e){e===0&&(n.mode&1?(e=Sl,Sl<<=1,!(Sl&130023424)&&(Sl=4194304)):e=1);var t=Bn();n=vr(n,e),n!==null&&(al(n,e,t),jn(n,t))}function pS(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Vx(n,t)}function mS(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,r=n.memoizedState;r!==null&&(t=r.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(we(314))}i!==null&&i.delete(e),Vx(n,t)}var Wx;Wx=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Jn.current)Kn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Kn=!1,nS(n,e,t);Kn=!!(n.flags&131072)}else Kn=!1,Bt&&e.flags&1048576&&$1(e,au,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Uc(n,e),n=e.pendingProps;var r=Ma(e,Nn.current);va(e,t),r=Yp(null,e,i,n,r,t);var s=$p();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Qn(i)?(s=!0,ru(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Gp(e),r.updater=Hu,e.stateNode=r,r._reactInternals=e,ld(e,i,n,t),e=hd(null,e,i,!0,s,t)):(e.tag=0,Bt&&s&&Up(e),kn(null,e,r,t),e=e.child),e;case 16:i=e.elementType;e:{switch(Uc(n,e),n=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=vS(i),n=Ii(i,n),r){case 0:e=ud(null,e,i,n,t);break e;case 1:e=Hm(null,e,i,n,t);break e;case 11:e=km(null,e,i,n,t);break e;case 14:e=Bm(null,e,i,Ii(i.type,n),t);break e}throw Error(we(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ii(i,r),ud(n,e,i,r,t);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ii(i,r),Hm(n,e,i,r,t);case 3:e:{if(Ax(e),n===null)throw Error(we(387));i=e.pendingProps,s=e.memoizedState,r=s.element,ex(n,e),cu(e,i,null,t);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ta(Error(we(423)),e),e=Gm(n,e,i,t,r);break e}else if(i!==r){r=Ta(Error(we(424)),e),e=Gm(n,e,i,t,r);break e}else for(ci=Hr(e.stateNode.containerInfo.firstChild),ui=e,Bt=!0,Di=null,t=Q1(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Sa(),i===r){e=xr(n,e,t);break e}kn(n,e,i,t)}e=e.child}return e;case 5:return tx(e),n===null&&sd(e),i=e.type,r=e.pendingProps,s=n!==null?n.memoizedProps:null,a=r.children,ed(i,r)?a=null:s!==null&&ed(i,s)&&(e.flags|=32),bx(n,e),kn(n,e,a,t),e.child;case 6:return n===null&&sd(e),null;case 13:return Rx(n,e,t);case 4:return Vp(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=wa(e,null,i,t):kn(n,e,i,t),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ii(i,r),km(n,e,i,r,t);case 7:return kn(n,e,e.pendingProps,t),e.child;case 8:return kn(n,e,e.pendingProps.children,t),e.child;case 12:return kn(n,e,e.pendingProps.children,t),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,Dt(ou,i._currentValue),i._currentValue=a,s!==null)if(ki(s.value,a)){if(s.children===r.children&&!Jn.current){e=xr(n,e,t);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=hr(-1,t&-t),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var u=c.pending;u===null?l.next=l:(l.next=u.next,u.next=l),c.pending=l}}s.lanes|=t,l=s.alternate,l!==null&&(l.lanes|=t),ad(s.return,t,e),o.lanes|=t;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(we(341));a.lanes|=t,o=a.alternate,o!==null&&(o.lanes|=t),ad(a,t,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}kn(n,e,r.children,t),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,va(e,t),r=wi(r),i=i(r),e.flags|=1,kn(n,e,i,t),e.child;case 14:return i=e.type,r=Ii(i,e.pendingProps),r=Ii(i.type,r),Bm(n,e,i,r,t);case 15:return Ex(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ii(i,r),Uc(n,e),e.tag=1,Qn(i)?(n=!0,ru(e)):n=!1,va(e,t),Mx(e,i,r),ld(e,i,r,t),hd(null,e,i,!0,n,t);case 19:return Cx(n,e,t);case 22:return Tx(n,e,t)}throw Error(we(156,e.tag))};function Xx(n,e){return x1(n,e)}function gS(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _i(n,e,t,i){return new gS(n,e,t,i)}function r0(n){return n=n.prototype,!(!n||!n.isReactComponent)}function vS(n){if(typeof n=="function")return r0(n)?1:0;if(n!=null){if(n=n.$$typeof,n===wp)return 11;if(n===Ep)return 14}return 2}function Xr(n,e){var t=n.alternate;return t===null?(t=_i(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function Oc(n,e,t,i,r,s){var a=2;if(i=n,typeof n=="function")r0(n)&&(a=1);else if(typeof n=="string")a=5;else e:switch(n){case ta:return vs(t.children,r,s,e);case Sp:a=8,r|=8;break;case If:return n=_i(12,t,e,r|2),n.elementType=If,n.lanes=s,n;case Nf:return n=_i(13,t,e,r),n.elementType=Nf,n.lanes=s,n;case Df:return n=_i(19,t,e,r),n.elementType=Df,n.lanes=s,n;case t1:return Wu(t,r,s,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case jv:a=10;break e;case e1:a=9;break e;case wp:a=11;break e;case Ep:a=14;break e;case Rr:a=16,i=null;break e}throw Error(we(130,n==null?n:typeof n,""))}return e=_i(a,t,e,r),e.elementType=n,e.type=i,e.lanes=s,e}function vs(n,e,t,i){return n=_i(7,n,i,e),n.lanes=t,n}function Wu(n,e,t,i){return n=_i(22,n,i,e),n.elementType=t1,n.lanes=t,n.stateNode={isHidden:!1},n}function bh(n,e,t){return n=_i(6,n,null,e),n.lanes=t,n}function Ah(n,e,t){return e=_i(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function xS(n,e,t,i,r){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=oh(0),this.expirationTimes=oh(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=oh(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function s0(n,e,t,i,r,s,a,o,l){return n=new xS(n,e,t,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=_i(3,null,null,e),n.current=s,s.stateNode=n,s.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Gp(s),n}function yS(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ea,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function qx(n){if(!n)return $r;n=n._reactInternals;e:{if(As(n)!==n||n.tag!==1)throw Error(we(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Qn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(we(171))}if(n.tag===1){var t=n.type;if(Qn(t))return q1(n,t,e)}return e}function Yx(n,e,t,i,r,s,a,o,l){return n=s0(t,i,!0,n,r,s,a,o,l),n.context=qx(null),t=n.current,i=Bn(),r=Wr(t),s=hr(i,r),s.callback=e??null,Gr(t,s,r),n.current.lanes=r,al(n,r,i),jn(n,i),n}function Xu(n,e,t,i){var r=e.current,s=Bn(),a=Wr(r);return t=qx(t),e.context===null?e.context=t:e.pendingContext=t,e=hr(s,a),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Gr(r,e,a),n!==null&&(Oi(n,r,a,s),Ic(n,r,a)),a}function vu(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Qm(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function a0(n,e){Qm(n,e),(n=n.alternate)&&Qm(n,e)}function _S(){return null}var $x=typeof reportError=="function"?reportError:function(n){console.error(n)};function o0(n){this._internalRoot=n}qu.prototype.render=o0.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(we(409));Xu(n,e,null,null)};qu.prototype.unmount=o0.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ws(function(){Xu(null,n,null,null)}),e[gr]=null}};function qu(n){this._internalRoot=n}qu.prototype.unstable_scheduleHydration=function(n){if(n){var e=T1();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Lr.length&&e!==0&&e<Lr[t].priority;t++);Lr.splice(t,0,n),t===0&&A1(n)}};function l0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Yu(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function jm(){}function MS(n,e,t,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=vu(a);s.call(c)}}var a=Yx(e,i,n,0,null,!1,!1,"",jm);return n._reactRootContainer=a,n[gr]=a.current,Ho(n.nodeType===8?n.parentNode:n),ws(),a}for(;r=n.lastChild;)n.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=vu(l);o.call(c)}}var l=s0(n,0,!1,null,null,!1,!1,"",jm);return n._reactRootContainer=l,n[gr]=l.current,Ho(n.nodeType===8?n.parentNode:n),ws(function(){Xu(e,l,t,i)}),l}function $u(n,e,t,i,r){var s=t._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=vu(a);o.call(l)}}Xu(e,a,n,r)}else a=MS(t,e,n,r,i);return vu(a)}w1=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=po(e.pendingLanes);t!==0&&(Ap(e,t|1),jn(e,jt()),!(St&6)&&(ba=jt()+500,Qr()))}break;case 13:ws(function(){var i=vr(n,1);if(i!==null){var r=Bn();Oi(i,n,1,r)}}),a0(n,1)}};Rp=function(n){if(n.tag===13){var e=vr(n,134217728);if(e!==null){var t=Bn();Oi(e,n,134217728,t)}a0(n,134217728)}};E1=function(n){if(n.tag===13){var e=Wr(n),t=vr(n,e);if(t!==null){var i=Bn();Oi(t,n,e,i)}a0(n,e)}};T1=function(){return Pt};b1=function(n,e){var t=Pt;try{return Pt=n,e()}finally{Pt=t}};Wf=function(n,e,t){switch(e){case"input":if(Ff(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var r=Ou(i);if(!r)throw Error(we(90));i1(i),Ff(i,r)}}}break;case"textarea":s1(n,t);break;case"select":e=t.value,e!=null&&da(n,!!t.multiple,e,!1)}};f1=t0;d1=ws;var SS={usingClientEntryPoint:!1,Events:[ll,sa,Ou,u1,h1,t0]},Ka={findFiberByHostInstance:ds,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},wS={bundleType:Ka.bundleType,version:Ka.version,rendererPackageName:Ka.rendererPackageName,rendererConfig:Ka.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:yr.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=g1(n),n===null?null:n.stateNode},findFiberByHostInstance:Ka.findFiberByHostInstance||_S,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nl.isDisabled&&Nl.supportsFiber)try{Du=Nl.inject(wS),Ji=Nl}catch{}}fi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=SS;fi.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!l0(e))throw Error(we(200));return yS(n,e,null,t)};fi.createRoot=function(n,e){if(!l0(n))throw Error(we(299));var t=!1,i="",r=$x;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=s0(n,1,!1,null,null,t,!1,i,r),n[gr]=e.current,Ho(n.nodeType===8?n.parentNode:n),new o0(e)};fi.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(we(188)):(n=Object.keys(n).join(","),Error(we(268,n)));return n=g1(e),n=n===null?null:n.stateNode,n};fi.flushSync=function(n){return ws(n)};fi.hydrate=function(n,e,t){if(!Yu(e))throw Error(we(200));return $u(null,n,e,!0,t)};fi.hydrateRoot=function(n,e,t){if(!l0(n))throw Error(we(405));var i=t!=null&&t.hydratedSources||null,r=!1,s="",a=$x;if(t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(s=t.identifierPrefix),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),e=Yx(e,null,n,1,t??null,r,!1,s,a),n[gr]=e.current,Ho(n),i)for(n=0;n<i.length;n++)t=i[n],r=t._getVersion,r=r(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,r]:e.mutableSourceEagerHydrationData.push(t,r);return new qu(e)};fi.render=function(n,e,t){if(!Yu(e))throw Error(we(200));return $u(null,n,e,!1,t)};fi.unmountComponentAtNode=function(n){if(!Yu(n))throw Error(we(40));return n._reactRootContainer?(ws(function(){$u(null,null,n,!1,function(){n._reactRootContainer=null,n[gr]=null})}),!0):!1};fi.unstable_batchedUpdates=t0;fi.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!Yu(t))throw Error(we(200));if(n==null||n._reactInternals===void 0)throw Error(we(38));return $u(n,e,t,!1,i)};fi.version="18.3.1-next-f1338f8080-20240426";function Kx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Kx)}catch(n){console.error(n)}}Kx(),Kv.exports=fi;var ES=Kv.exports,Zx,eg=ES;Zx=eg.createRoot,eg.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const c0="187",TS=0,tg=1,bS=2,kc=1,Jx=2,go=3,Es=0,Ln=1,sn=2,xs=0,Co=1,Ti=2,ng=3,ig=4,AS=5,js=100,RS=101,CS=102,PS=103,LS=104,IS=200,NS=201,DS=202,US=203,Qx=204,jx=205,zS=206,FS=207,OS=208,kS=209,BS=210,HS=211,GS=212,VS=213,WS=214,wd=0,Ed=1,Td=2,Zo=3,bd=4,Ad=5,Rd=6,Cd=7,Ku=0,XS=1,qS=2,fr=0,u0=1,h0=2,f0=3,Zu=4,d0=5,p0=6,m0=7,ey=300,Aa=301,Jo=302,Rh=303,Ch=304,Qo=1e3,ur=1001,Pd=1002,xn=1003,YS=1004,Dl=1005,Zn=1006,Ph=1007,zr=1008,oi=1009,ty=1010,ny=1011,jo=1012,g0=1013,ji=1014,Ui=1015,Hn=1016,v0=1017,x0=1018,Ra=1020,iy=35902,ry=35899,sy=1021,ay=1022,Zi=1023,Kr=1026,Fr=1027,y0=1028,_0=1029,Ts=1030,M0=1031,S0=1033,Bc=33776,Hc=33777,Gc=33778,Vc=33779,Ld=35840,Id=35841,Nd=35842,Dd=35843,Ud=36196,zd=37492,Fd=37496,Od=37488,kd=37489,xu=37490,Bd=37491,Hd=37808,Gd=37809,Vd=37810,Wd=37811,Xd=37812,qd=37813,Yd=37814,$d=37815,Kd=37816,Zd=37817,Jd=37818,Qd=37819,jd=37820,ep=37821,tp=36492,np=36494,ip=36495,rp=36283,sp=36284,yu=36285,ap=36286,$S=3200,Ca=0,KS=1,Nr="",ai="srgb",_u="srgb-linear",Mu="linear",Ct="srgb",Lh=7680,ZS=519,JS=512,QS=513,jS=514,oy=515,ew=516,tw=517,ly=518,cy=519,uy=35044,qr=35048,rg="300 es",zi=2e3,el=2001;function nw(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Su(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function iw(){const n=Su("canvas");return n.style.display="block",n}const sg={};function wu(...n){const e="THREE."+n.shift();console.log(e,...n)}function hy(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function nt(...n){n=hy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function wt(...n){n=hy(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Wc(...n){const e=n.join(" ");e in sg||(sg[e]=!0,nt(...n))}function rw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const sw={[wd]:wd,[Td]:Rd,[bd]:bd,[Zo]:Ad,[Ed]:Ed,[Rd]:Td,[Cd]:Cd,[Ad]:Zo};class Rs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ih=Math.PI/180,Eu=180/Math.PI;function Cs(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]+"-"+Rn[e&255]+Rn[e>>8&255]+"-"+Rn[e>>16&15|64]+Rn[e>>24&255]+"-"+Rn[t&63|128]+Rn[t>>8&255]+"-"+Rn[t>>16&255]+Rn[t>>24&255]+Rn[i&255]+Rn[i>>8&255]+Rn[i>>16&255]+Rn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function aw(n,e){return(n%e+e)%e}function Nh(n,e,t){return(1-t)*n+t*e}function ow(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Ju(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fy(n,e){if(e.constructor===Float32Array)return n;const t=Ju(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function dy(n,e){if(e.constructor===Float32Array)return n;const t=Ju(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const B0=class B0{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};B0.prototype.isVector2=!0;let Ae=B0;class Ps{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],m=s[a+0],f=s[a+1],g=s[a+2],M=s[a+3];if(h!==M||l!==m||c!==f||u!==g){let v=l*m+c*f+u*g+h*M;v<0&&(m=-m,f=-f,g=-g,M=-M,v=-v);let d=1-o;if(v<.9995){const p=Math.acos(v),x=Math.sin(p);d=Math.sin(d*p)/x,o=Math.sin(o*p)/x,l=l*d+m*o,c=c*d+f*o,u=u*d+g*o,h=h*d+M*o}else{l=l*d+m*o,c=c*d+f*o,u=u*d+g*o,h=h*d+M*o;const p=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=p,c*=p,u*=p,h*=p}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],m=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+u*h+l*f-c*m,e[t+1]=l*g+u*m+c*h-o*f,e[t+2]=c*g+u*f+o*m-l*h,e[t+3]=u*g-o*h-l*m-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),m=l(i/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=m*u*h+c*f*g,this._y=c*f*h-m*u*g,this._z=c*u*g+m*f*h,this._w=c*u*h-m*f*g;break;case"YXZ":this._x=m*u*h+c*f*g,this._y=c*f*h-m*u*g,this._z=c*u*g-m*f*h,this._w=c*u*h+m*f*g;break;case"ZXY":this._x=m*u*h-c*f*g,this._y=c*f*h+m*u*g,this._z=c*u*g+m*f*h,this._w=c*u*h-m*f*g;break;case"ZYX":this._x=m*u*h-c*f*g,this._y=c*f*h+m*u*g,this._z=c*u*g-m*f*h,this._w=c*u*h+m*f*g;break;case"YZX":this._x=m*u*h+c*f*g,this._y=c*f*h+m*u*g,this._z=c*u*g-m*f*h,this._w=c*u*h-m*f*g;break;case"XZY":this._x=m*u*h-c*f*g,this._y=c*f*h-m*u*g,this._z=c*u*g+m*f*h,this._w=c*u*h+m*f*g;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],m=i+o+h;if(m>0){const f=.5/Math.sqrt(m+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const H0=class H0{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ag.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ag.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dh.copy(this).projectOnVector(e),this.sub(Dh)}reflect(e){return this.sub(Dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};H0.prototype.isVector3=!0;let B=H0;const Dh=new B,ag=new Ps,G0=class G0{constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],m=i[2],f=i[5],g=i[8],M=r[0],v=r[3],d=r[6],p=r[1],x=r[4],_=r[7],w=r[2],E=r[5],y=r[8];return s[0]=a*M+o*p+l*w,s[3]=a*v+o*x+l*E,s[6]=a*d+o*_+l*y,s[1]=c*M+u*p+h*w,s[4]=c*v+u*x+h*E,s[7]=c*d+u*_+h*y,s[2]=m*M+f*p+g*w,s[5]=m*v+f*x+g*E,s[8]=m*d+f*_+g*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,m=o*l-u*s,f=c*s-a*l,g=t*h+i*m+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=h*M,e[1]=(r*c-u*i)*M,e[2]=(o*i-r*a)*M,e[3]=m*M,e[4]=(u*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=f*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Wc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Uh.makeScale(e,t)),this}rotate(e){return Wc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Uh.makeRotation(-e)),this}translate(e,t){return Wc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};G0.prototype.isMatrix3=!0;let it=G0;const Uh=new it,og=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lg=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lw(){const n={enabled:!0,workingColorSpace:_u,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ct&&(r.r=dr(r.r),r.g=dr(r.g),r.b=dr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ct&&(r.r=ya(r.r),r.g=ya(r.g),r.b=ya(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Nr?Mu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_u]:{primaries:e,whitePoint:i,transfer:Mu,toXYZ:og,fromXYZ:lg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ai},outputColorSpaceConfig:{drawingBufferColorSpace:ai}},[ai]:{primaries:e,whitePoint:i,transfer:Ct,toXYZ:og,fromXYZ:lg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ai}}}),n}const xt=lw();function dr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ya(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Us;class cw{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Us===void 0&&(Us=Su("canvas")),Us.width=e.width,Us.height=e.height;const r=Us.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Us}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Su("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=dr(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(dr(t[i]/255)*255):t[i]=dr(t[i]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let uw=0;class w0{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:uw++}),this.uuid=Cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(zh(r[a].image)):s.push(zh(r[a]))}else s=zh(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cw.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}let hw=0;const Fh=new B;class In extends Rs{constructor(e=In.DEFAULT_IMAGE,t=In.DEFAULT_MAPPING,i=ur,r=ur,s=Zn,a=zr,o=Zi,l=oi,c=In.DEFAULT_ANISOTROPY,u=Nr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hw++}),this.uuid=Cs(),this.name="",this.source=new w0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ey)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qo:e.x=e.x-Math.floor(e.x);break;case ur:e.x=e.x<0?0:1;break;case Pd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qo:e.y=e.y-Math.floor(e.y);break;case ur:e.y=e.y<0?0:1;break;case Pd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=ey;In.DEFAULT_ANISOTROPY=1;const V0=class V0{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],m=l[1],f=l[5],g=l[9],M=l[2],v=l[6],d=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-M)<.01&&Math.abs(g-v)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+M)<.1&&Math.abs(g+v)<.1&&Math.abs(c+f+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,_=(f+1)/2,w=(d+1)/2,E=(u+m)/4,y=(h+M)/4,S=(g+v)/4;return x>_&&x>w?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=E/i,s=y/i):_>w?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=E/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=y/s,r=S/s),this.set(i,r,s,t),this}let p=Math.sqrt((v-g)*(v-g)+(h-M)*(h-M)+(m-u)*(m-u));return Math.abs(p)<.001&&(p=1),this.x=(v-g)/p,this.y=(h-M)/p,this.z=(m-u)/p,this.w=Math.acos((c+f+d-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};V0.prototype.isVector4=!0;let Ht=V0;class fw extends Rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new In({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new w0(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Gn extends fw{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class py extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dw extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=xn,this.minFilter=xn,this.wrapR=ur,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Iu=class Iu{constructor(e,t,i,r,s,a,o,l,c,u,h,m,f,g,M,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,m,f,g,M,v)}set(e,t,i,r,s,a,o,l,c,u,h,m,f,g,M,v){const d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=m,d[3]=f,d[7]=g,d[11]=M,d[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Iu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/zs.setFromMatrixColumn(e,0).length(),s=1/zs.setFromMatrixColumn(e,1).length(),a=1/zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const m=a*u,f=a*h,g=o*u,M=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=m-M*c,t[9]=-o*l,t[2]=M-m*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const m=l*u,f=l*h,g=c*u,M=c*h;t[0]=m+M*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=M+m*o,t[10]=a*l}else if(e.order==="ZXY"){const m=l*u,f=l*h,g=c*u,M=c*h;t[0]=m-M*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=M-m*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const m=a*u,f=a*h,g=o*u,M=o*h;t[0]=l*u,t[4]=g*c-f,t[8]=m*c+M,t[1]=l*h,t[5]=M*c+m,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const m=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*u,t[4]=M-m*h,t[8]=g*h+f,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*h+g,t[10]=m-M*h}else if(e.order==="XZY"){const m=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=m*h+M,t[5]=a*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*u,t[10]=M*h+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pw,e,mw)}lookAt(e,t,i){const r=this.elements;return ii.subVectors(e,t),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),Sr.crossVectors(i,ii),Sr.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),Sr.crossVectors(i,ii)),Sr.normalize(),Ul.crossVectors(ii,Sr),r[0]=Sr.x,r[4]=Ul.x,r[8]=ii.x,r[1]=Sr.y,r[5]=Ul.y,r[9]=ii.y,r[2]=Sr.z,r[6]=Ul.z,r[10]=ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],m=i[9],f=i[13],g=i[2],M=i[6],v=i[10],d=i[14],p=i[3],x=i[7],_=i[11],w=i[15],E=r[0],y=r[4],S=r[8],P=r[12],T=r[1],N=r[5],L=r[9],H=r[13],b=r[2],z=r[6],O=r[10],I=r[14],U=r[3],D=r[7],X=r[11],R=r[15];return s[0]=a*E+o*T+l*b+c*U,s[4]=a*y+o*N+l*z+c*D,s[8]=a*S+o*L+l*O+c*X,s[12]=a*P+o*H+l*I+c*R,s[1]=u*E+h*T+m*b+f*U,s[5]=u*y+h*N+m*z+f*D,s[9]=u*S+h*L+m*O+f*X,s[13]=u*P+h*H+m*I+f*R,s[2]=g*E+M*T+v*b+d*U,s[6]=g*y+M*N+v*z+d*D,s[10]=g*S+M*L+v*O+d*X,s[14]=g*P+M*H+v*I+d*R,s[3]=p*E+x*T+_*b+w*U,s[7]=p*y+x*N+_*z+w*D,s[11]=p*S+x*L+_*O+w*X,s[15]=p*P+x*H+_*I+w*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],m=e[10],f=e[14],g=e[3],M=e[7],v=e[11],d=e[15],p=l*f-c*m,x=o*f-c*h,_=o*m-l*h,w=a*f-c*u,E=a*m-l*u,y=a*h-o*u;return t*(M*p-v*x+d*_)-i*(g*p-v*w+d*E)+r*(g*x-M*w+d*y)-s*(g*_-M*E+v*y)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(s*u-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],m=e[10],f=e[11],g=e[12],M=e[13],v=e[14],d=e[15],p=t*o-i*a,x=t*l-r*a,_=t*c-s*a,w=i*l-r*o,E=i*c-s*o,y=r*c-s*l,S=u*M-h*g,P=u*v-m*g,T=u*d-f*g,N=h*v-m*M,L=h*d-f*M,H=m*d-f*v,b=p*H-x*L+_*N+w*T-E*P+y*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/b;return e[0]=(o*H-l*L+c*N)*z,e[1]=(r*L-i*H-s*N)*z,e[2]=(M*y-v*E+d*w)*z,e[3]=(m*E-h*y-f*w)*z,e[4]=(l*T-a*H-c*P)*z,e[5]=(t*H-r*T+s*P)*z,e[6]=(v*_-g*y-d*x)*z,e[7]=(u*y-m*_+f*x)*z,e[8]=(a*L-o*T+c*S)*z,e[9]=(i*T-t*L-s*S)*z,e[10]=(g*E-M*_+d*p)*z,e[11]=(h*_-u*E-f*p)*z,e[12]=(o*P-a*N-l*S)*z,e[13]=(t*N-i*P+r*S)*z,e[14]=(M*x-g*w-v*p)*z,e[15]=(u*w-h*x+m*p)*z,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,m=s*c,f=s*u,g=s*h,M=a*u,v=a*h,d=o*h,p=l*c,x=l*u,_=l*h,w=i.x,E=i.y,y=i.z;return r[0]=(1-(M+d))*w,r[1]=(f+_)*w,r[2]=(g-x)*w,r[3]=0,r[4]=(f-_)*E,r[5]=(1-(m+d))*E,r[6]=(v+p)*E,r[7]=0,r[8]=(g+x)*y,r[9]=(v-p)*y,r[10]=(1-(m+M))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=zs.set(r[0],r[1],r[2]).length();const o=zs.set(r[4],r[5],r[6]).length(),l=zs.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Ci.copy(this);const c=1/a,u=1/o,h=1/l;return Ci.elements[0]*=c,Ci.elements[1]*=c,Ci.elements[2]*=c,Ci.elements[4]*=u,Ci.elements[5]*=u,Ci.elements[6]*=u,Ci.elements[8]*=h,Ci.elements[9]*=h,Ci.elements[10]*=h,t.setFromRotationMatrix(Ci),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=zi,l=!1){const c=this.elements,u=2*s/(t-e),h=2*s/(i-r),m=(t+e)/(t-e),f=(i+r)/(i-r);let g,M;if(l)g=s/(a-s),M=a*s/(a-s);else if(o===zi)g=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===el)g=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=zi,l=!1){const c=this.elements,u=2/(t-e),h=2/(i-r),m=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,M;if(l)g=1/(a-s),M=a/(a-s);else if(o===zi)g=-2/(a-s),M=-(a+s)/(a-s);else if(o===el)g=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Iu.prototype.isMatrix4=!0;let Tt=Iu;const zs=new B,Ci=new Tt,pw=new B(0,0,0),mw=new B(1,1,1),Sr=new B,Ul=new B,ii=new B,cg=new Tt,ug=new Ps;class Bi{constructor(e=0,t=0,i=0,r=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],m=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(pt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cg,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ug.setFromEuler(this),this.setFromQuaternion(ug,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class my{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let gw=0;const hg=new B,Fs=new Ps,tr=new Tt,zl=new B,Za=new B,vw=new B,xw=new Ps,fg=new B(1,0,0),dg=new B(0,1,0),pg=new B(0,0,1),mg={type:"added"},yw={type:"removed"},Os={type:"childadded",child:null},Oh={type:"childremoved",child:null};class bt extends Rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gw++}),this.uuid=Cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bt.DEFAULT_UP.clone();const e=new B,t=new Bi,i=new Ps,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Tt},normalMatrix:{value:new it}}),this.matrix=new Tt,this.matrixWorld=new Tt,this.matrixAutoUpdate=bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new my,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(fg,e)}rotateY(e){return this.rotateOnAxis(dg,e)}rotateZ(e){return this.rotateOnAxis(pg,e)}translateOnAxis(e,t){return hg.copy(e).applyQuaternion(this.quaternion),this.position.add(hg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(fg,e)}translateY(e){return this.translateOnAxis(dg,e)}translateZ(e){return this.translateOnAxis(pg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(tr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?zl.copy(e):zl.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tr.lookAt(Za,zl,this.up):tr.lookAt(zl,Za,this.up),this.quaternion.setFromRotationMatrix(tr),r&&(tr.extractRotation(r.matrixWorld),Fs.setFromRotationMatrix(tr),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mg),Os.child=e,this.dispatchEvent(Os),Os.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yw),Oh.child=e,this.dispatchEvent(Oh),Oh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mg),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,e,vw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,xw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),m=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),m.length>0&&(i.skeletons=m),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}bt.DEFAULT_UP=new B(0,1,0);bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Xt extends bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _w={type:"move"};class kh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const v=t.getJointPose(M,i),d=this._getHandJoint(c,M);v!==null&&(d.matrix.fromArray(v.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=v.radius),d.visible=v!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&m>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&m<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_w)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Xt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const gy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Fl={h:0,s:0,l:0};function Bh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ve{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ai){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=aw(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Bh(a,s,e+1/3),this.g=Bh(a,s,e),this.b=Bh(a,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=ai){function i(s){s!==void 0&&parseFloat(s)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ai){const i=gy[e.toLowerCase()];return i!==void 0?this.setHex(i,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=ya(e.r),this.g=ya(e.g),this.b=ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ai){return xt.workingToColorSpace(Cn.copy(this),e),Math.round(pt(Cn.r*255,0,255))*65536+Math.round(pt(Cn.g*255,0,255))*256+Math.round(pt(Cn.b*255,0,255))}getHexString(e=ai){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Cn.copy(this),t);const i=Cn.r,r=Cn.g,s=Cn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=ai){xt.workingToColorSpace(Cn.copy(this),e);const t=Cn.r,i=Cn.g,r=Cn.b;return e!==ai?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+t,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wr),e.getHSL(Fl);const i=Nh(wr.h,Fl.h,t),r=Nh(wr.s,Fl.s,t),s=Nh(wr.l,Fl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Cn=new Ve;Ve.NAMES=gy;class E0{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new E0(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class T0 extends bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Pi=new B,nr=new B,Hh=new B,ir=new B,ks=new B,Bs=new B,gg=new B,Gh=new B,Vh=new B,Wh=new B,Xh=new Ht,qh=new Ht,Yh=new Ht;class yi{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Pi.subVectors(e,t),r.cross(Pi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Pi.subVectors(r,t),nr.subVectors(i,t),Hh.subVectors(e,t);const a=Pi.dot(Pi),o=Pi.dot(nr),l=Pi.dot(Hh),c=nr.dot(nr),u=nr.dot(Hh),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const m=1/h,f=(c*l-o*u)*m,g=(a*u-o*l)*m;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ir)===null?!1:ir.x>=0&&ir.y>=0&&ir.x+ir.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ir.x),l.addScaledVector(a,ir.y),l.addScaledVector(o,ir.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Xh.setScalar(0),qh.setScalar(0),Yh.setScalar(0),Xh.fromBufferAttribute(e,t),qh.fromBufferAttribute(e,i),Yh.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Xh,s.x),a.addScaledVector(qh,s.y),a.addScaledVector(Yh,s.z),a}static isFrontFacing(e,t,i,r){return Pi.subVectors(i,t),nr.subVectors(e,t),Pi.cross(nr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pi.subVectors(this.c,this.b),nr.subVectors(this.a,this.b),Pi.cross(nr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return yi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return yi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return yi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return yi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return yi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;ks.subVectors(r,i),Bs.subVectors(s,i),Gh.subVectors(e,i);const l=ks.dot(Gh),c=Bs.dot(Gh);if(l<=0&&c<=0)return t.copy(i);Vh.subVectors(e,r);const u=ks.dot(Vh),h=Bs.dot(Vh);if(u>=0&&h<=u)return t.copy(r);const m=l*h-u*c;if(m<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(ks,a);Wh.subVectors(e,s);const f=ks.dot(Wh),g=Bs.dot(Wh);if(g>=0&&f<=g)return t.copy(s);const M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Bs,o);const v=u*g-f*h;if(v<=0&&h-u>=0&&f-g>=0)return gg.subVectors(s,r),o=(h-u)/(h-u+(f-g)),t.copy(r).addScaledVector(gg,o);const d=1/(v+M+m);return a=M*d,o=m*d,t.copy(i).addScaledVector(ks,a).addScaledVector(Bs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class jr{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Li.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Li.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Li.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Li):Li.fromBufferAttribute(s,a),Li.applyMatrix4(e.matrixWorld),this.expandByPoint(Li);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ol.copy(i.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Li),Li.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ja),kl.subVectors(this.max,Ja),Hs.subVectors(e.a,Ja),Gs.subVectors(e.b,Ja),Vs.subVectors(e.c,Ja),Er.subVectors(Gs,Hs),Tr.subVectors(Vs,Gs),is.subVectors(Hs,Vs);let t=[0,-Er.z,Er.y,0,-Tr.z,Tr.y,0,-is.z,is.y,Er.z,0,-Er.x,Tr.z,0,-Tr.x,is.z,0,-is.x,-Er.y,Er.x,0,-Tr.y,Tr.x,0,-is.y,is.x,0];return!$h(t,Hs,Gs,Vs,kl)||(t=[1,0,0,0,1,0,0,0,1],!$h(t,Hs,Gs,Vs,kl))?!1:(Bl.crossVectors(Er,Tr),t=[Bl.x,Bl.y,Bl.z],$h(t,Hs,Gs,Vs,kl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Li).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Li).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const rr=[new B,new B,new B,new B,new B,new B,new B,new B],Li=new B,Ol=new jr,Hs=new B,Gs=new B,Vs=new B,Er=new B,Tr=new B,is=new B,Ja=new B,kl=new B,Bl=new B,rs=new B;function $h(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){rs.fromArray(n,s);const o=r.x*Math.abs(rs.x)+r.y*Math.abs(rs.y)+r.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),u=i.dot(rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const tn=new B,Hl=new Ae;let Mw=0;class Yt extends Rs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mw++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=uy,this.updateRanges=[],this.gpuType=Ui,this.version=0,this._normalizationScale=e!==void 0?Ju(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):dy(e,this.array)}}class vy extends Yt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class xy extends Yt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class tt extends Yt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Sw=new jr,Qa=new B,Kh=new B;class Ls{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Sw.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);const t=Qa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Qa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(Kh)),this.expandByPoint(Qa.copy(e.center).sub(Kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ww=0;const pi=new Tt,Zh=new bt,Ws=new B,ri=new jr,ja=new jr,hn=new B;class At extends Rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ww++}),this.uuid=Cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nw(e)?xy:vy)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return pi.makeRotationFromQuaternion(e),this.applyMatrix4(pi),this}rotateX(e){return pi.makeRotationX(e),this.applyMatrix4(pi),this}rotateY(e){return pi.makeRotationY(e),this.applyMatrix4(pi),this}rotateZ(e){return pi.makeRotationZ(e),this.applyMatrix4(pi),this}translate(e,t,i){return pi.makeTranslation(e,t,i),this.applyMatrix4(pi),this}scale(e,t,i){return pi.makeScale(e,t,i),this.applyMatrix4(pi),this}lookAt(e){return Zh.lookAt(e),Zh.updateMatrix(),this.applyMatrix4(Zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];ri.setFromBufferAttribute(s),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(ri.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];ja.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(ri.min,ja.min),ri.expandByPoint(hn),hn.addVectors(ri.max,ja.max),ri.expandByPoint(hn)):(ri.expandByPoint(ja.min),ri.expandByPoint(ja.max))}ri.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)hn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(hn));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)hn.fromBufferAttribute(o,c),l&&(Ws.fromBufferAttribute(e,c),hn.add(Ws)),r=Math.max(r,i.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Yt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new B,l[P]=new B;const u=new B,h=new B,m=new B,f=new Ae,g=new Ae,M=new Ae,v=new B,d=new B;function p(P,T,N){c[P]=c[T]=c[N]=1,u.fromBufferAttribute(i,P),h.fromBufferAttribute(i,T),m.fromBufferAttribute(i,N),f.fromBufferAttribute(s,P),g.fromBufferAttribute(s,T),M.fromBufferAttribute(s,N),h.sub(u),m.sub(u),g.sub(f),M.sub(f);const L=1/(g.x*M.y-M.x*g.y);isFinite(L)&&(v.copy(h).multiplyScalar(M.y).addScaledVector(m,-g.y).multiplyScalar(L),d.copy(m).multiplyScalar(g.x).addScaledVector(h,-M.x).multiplyScalar(L),o[P].add(v),o[T].add(v),o[N].add(v),l[P].add(d),l[T].add(d),l[N].add(d))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let P=0,T=x.length;P<T;++P){const N=x[P],L=N.start,H=N.count;for(let b=L,z=L+H;b<z;b+=3)p(e.getX(b+0),e.getX(b+1),e.getX(b+2))}const _=new B,w=new B,E=new B,y=new B;function S(P){E.fromBufferAttribute(r,P),y.copy(E);const T=o[P];_.copy(T),_.sub(E.multiplyScalar(E.dot(T))).normalize(),w.crossVectors(y,T);const L=w.dot(l[P])<0?-1:1;a.setXYZW(P,_.x,_.y,_.z,L)}for(let P=0,T=i.count;P<T;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Yt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let m=0,f=i.count;m<f;m++)i.setXYZ(m,0,0,0);const r=new B,s=new B,a=new B,o=new B,l=new B,c=new B,u=new B,h=new B;if(e)for(let m=0,f=e.count;m<f;m+=3){const g=e.getX(m+0),M=e.getX(m+1),v=e.getX(m+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,v),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,v),o.add(u),l.add(u),c.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let m=0,f=t.count;m<f;m+=3)r.fromBufferAttribute(t,m+0),s.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(m+0,u.x,u.y,u.z),i.setXYZ(m+1,u.x,u.y,u.z),i.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,m=new c.constructor(l.length*u);let f=0,g=0;for(let M=0,v=l.length;M<v;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*u;for(let d=0;d<u;d++)m[g++]=c[f++]}return new Yt(m,u,h)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new At,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const m=c[u],f=e(m,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let m=0,f=h.length;m<f;m++)u.push(h[m].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ew{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=uy,this.updateRanges=[],this.version=0,this.uuid=Cs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=vg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=vg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function vg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Cs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const zn=new B;class Tu{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Ju(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){wu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Tu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fy(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):dy(e,this.data.array)}}const Jh=new B,Tw=new B,bw=new it;class Pr{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Jh.subVectors(i,t).cross(Tw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Jh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||bw.getNormalMatrix(e),r=this.coplanarPoint(Jh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Aw=0;class Gi extends Rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Aw++}),this.uuid=Cs(),this.name="",this.type="Material",this.blending=Co,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qx,this.blendDst=jx,this.blendEquation=js,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ZS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lh,this.stencilZFail=Lh,this.stencilZPass=Lh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Pr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class yy extends Gi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Xs;const eo=new B,qs=new B,Ys=new B,$s=new Ae,to=new Ae,_y=new Tt,Gl=new B,no=new B,Vl=new B,xg=new Ae,Qh=new Ae,yg=new Ae;class Rw extends bt{constructor(e=new yy){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new At;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ew(t,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new Tu(i,3,0,!1)),Xs.setAttribute("uv",new Tu(i,2,3,!1))}this.geometry=Xs,this.material=e,this.center=new Ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),_y.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Wl(Gl.set(-.5,-.5,0),Ys,a,qs,r,s),Wl(no.set(.5,-.5,0),Ys,a,qs,r,s),Wl(Vl.set(.5,.5,0),Ys,a,qs,r,s),xg.set(0,0),Qh.set(1,0),yg.set(1,1);let o=e.ray.intersectTriangle(Gl,no,Vl,!1,eo);if(o===null&&(Wl(no.set(-.5,.5,0),Ys,a,qs,r,s),Qh.set(0,1),o=e.ray.intersectTriangle(Gl,Vl,no,!1,eo),o===null))return;const l=e.ray.origin.distanceTo(eo);l<e.near||l>e.far||t.push({distance:l,point:eo.clone(),uv:yi.getInterpolation(eo,Gl,no,Vl,xg,Qh,yg,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Wl(n,e,t,i,r,s){$s.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(to.x=s*$s.x-r*$s.y,to.y=r*$s.x+s*$s.y):to.copy($s),n.copy(e),n.x+=to.x,n.y+=to.y,n.applyMatrix4(_y)}const sr=new B,jh=new B,Xl=new B,ql=new B;class b0{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){jh.copy(e).add(t).multiplyScalar(.5),Xl.copy(t).sub(e).normalize(),ql.copy(this.origin).sub(jh);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Xl),o=ql.dot(this.direction),l=-ql.dot(Xl),c=ql.lengthSq(),u=Math.abs(1-a*a);let h,m,f,g;if(u>0)if(h=a*l-o,m=a*o-l,g=s*u,h>=0)if(m>=-g)if(m<=g){const M=1/u;h*=M,m*=M,f=h*(h+a*m+2*o)+m*(a*h+m+2*l)+c}else m=s,h=Math.max(0,-(a*m+o)),f=-h*h+m*(m+2*l)+c;else m=-s,h=Math.max(0,-(a*m+o)),f=-h*h+m*(m+2*l)+c;else m<=-g?(h=Math.max(0,-(-a*s+o)),m=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+m*(m+2*l)+c):m<=g?(h=0,m=Math.min(Math.max(-s,-l),s),f=m*(m+2*l)+c):(h=Math.max(0,-(a*s+o)),m=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+m*(m+2*l)+c);else m=a>0?-s:s,h=Math.max(0,-(a*m+o)),f=-h*h+m*(m+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(jh).addScaledVector(Xl,m),f}intersectSphere(e,t){if(e.radius<0)return null;sr.subVectors(e.center,this.origin);const i=sr.dot(this.direction),r=sr.dot(sr)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(i=(e.min.x-m.x)*c,r=(e.max.x-m.x)*c):(i=(e.max.x-m.x)*c,r=(e.min.x-m.x)*c),u>=0?(s=(e.min.y-m.y)*u,a=(e.max.y-m.y)*u):(s=(e.max.y-m.y)*u,a=(e.min.y-m.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-m.z)*h,l=(e.max.z-m.z)*h):(o=(e.max.z-m.z)*h,l=(e.min.z-m.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=e.x-a.x,m=e.y-a.y,f=e.z-a.z,g=t.x-a.x,M=t.y-a.y,v=t.z-a.z,d=i.x-a.x,p=i.y-a.y,x=i.z-a.z,_=Math.abs(l),w=Math.abs(c),E=Math.abs(u);let y,S,P,T,N,L,H,b,z,O,I,U;if(_>=w&&_>=E?(P=l,L=h,z=g,U=d,l>=0?(y=c,S=u,T=m,N=f,H=M,b=v,O=p,I=x):(y=u,S=c,T=f,N=m,H=v,b=M,O=x,I=p)):w>=E?(P=c,L=m,z=M,U=p,c>=0?(y=u,S=l,T=f,N=h,H=v,b=g,O=x,I=d):(y=l,S=u,T=h,N=f,H=g,b=v,O=d,I=x)):(P=u,L=f,z=v,U=x,u>=0?(y=l,S=c,T=h,N=m,H=g,b=M,O=d,I=p):(y=c,S=l,T=m,N=h,H=M,b=g,O=p,I=d)),P===0)return null;const D=y/P,X=S/P,R=1/P,V=T-D*L,ee=N-X*L,K=H-D*z,j=b-X*z,ce=O-D*U,le=I-X*U,de=ce*j-le*K,ye=V*le-ee*ce,We=K*ee-j*V;if(r){if(de<0||ye<0||We<0)return null}else if((de<0||ye<0||We<0)&&(de>0||ye>0||We>0))return null;const Ne=de+ye+We;if(Ne===0)return null;const Ce=R*(de*L+ye*z+We*U);return(Ne>0?Ce<0:Ce>0)?null:this.at(Ce/Ne,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ei extends Gi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _g=new Tt,ss=new b0,Yl=new Ls,Mg=new B,$l=new B,Kl=new B,Zl=new B,ef=new B,Jl=new B,Sg=new B,Ql=new B;class ft extends bt{constructor(e=new At,t=new ei){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Jl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(ef.fromBufferAttribute(h,e),a?Jl.addScaledVector(ef,u):Jl.addScaledVector(ef.sub(t),u))}t.add(Jl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yl.copy(i.boundingSphere),Yl.applyMatrix4(s),ss.copy(e.ray).recast(e.near),!(Yl.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Yl,Mg)===null||ss.origin.distanceToSquared(Mg)>(e.far-e.near)**2))&&(_g.copy(s).invert(),ss.copy(e.ray).applyMatrix4(_g),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,m=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=m.length;g<M;g++){const v=m[g],d=a[v.materialIndex],p=Math.max(v.start,f.start),x=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let _=p,w=x;_<w;_+=3){const E=o.getX(_),y=o.getX(_+1),S=o.getX(_+2);r=jl(this,d,e,i,c,u,h,E,y,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let v=g,d=M;v<d;v+=3){const p=o.getX(v),x=o.getX(v+1),_=o.getX(v+2);r=jl(this,a,e,i,c,u,h,p,x,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=m.length;g<M;g++){const v=m[g],d=a[v.materialIndex],p=Math.max(v.start,f.start),x=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let _=p,w=x;_<w;_+=3){const E=_,y=_+1,S=_+2;r=jl(this,d,e,i,c,u,h,E,y,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=v.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let v=g,d=M;v<d;v+=3){const p=v,x=v+1,_=v+2;r=jl(this,a,e,i,c,u,h,p,x,_),r&&(r.faceIndex=Math.floor(v/3),t.push(r))}}}}function Cw(n,e,t,i,r,s,a,o){let l;if(e.side===Ln?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Es,o),l===null)return null;Ql.copy(o),Ql.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ql);return c<t.near||c>t.far?null:{distance:c,point:Ql.clone(),object:n}}function jl(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,$l),n.getVertexPosition(l,Kl),n.getVertexPosition(c,Zl);const u=Cw(n,e,t,i,$l,Kl,Zl,Sg);if(u){const h=new B;yi.getBarycoord(Sg,$l,Kl,Zl,h),r&&(u.uv=yi.getInterpolatedAttribute(r,o,l,c,h,new Ae)),s&&(u.uv1=yi.getInterpolatedAttribute(s,o,l,c,h,new Ae)),a&&(u.normal=yi.getInterpolatedAttribute(a,o,l,c,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const m={a:o,b:l,c,normal:new B,materialIndex:0};yi.getNormal($l,Kl,Zl,m.normal),u.face=m,u.barycoord=h}return u}class My extends In{constructor(e=null,t=1,i=1,r,s,a,o,l,c=xn,u=xn,h,m){super(null,a,o,l,c,u,r,s,h,m),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class wg extends Yt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ks=new Tt,Eg=new Tt,ec=[],Tg=new jr,Pw=new Tt,io=new ft,ro=new Ls;class Mi extends ft{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new wg(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Pw)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ks),Tg.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Tg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ls),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ks),ro.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ro.copy(this.boundingSphere),ro.applyMatrix4(i),e.ray.intersectsSphere(ro)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ks),Eg.multiplyMatrices(i,Ks),io.matrixWorld=Eg,io.raycast(e,ec);for(let a=0,o=ec.length;a<o;a++){const l=ec[a];l.instanceId=s,l.object=this,t.push(l)}ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new wg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new My(new Float32Array(r*this.count),r,this.count,y0,Ui));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const as=new Ls,Lw=new Ae(.5,.5),tc=new B;class tl{constructor(e=new Pr,t=new Pr,i=new Pr,r=new Pr,s=new Pr,a=new Pr){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=zi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],u=s[4],h=s[5],m=s[6],f=s[7],g=s[8],M=s[9],v=s[10],d=s[11],p=s[12],x=s[13],_=s[14],w=s[15];if(r[0].setComponents(c-a,f-u,d-g,w-p).normalize(),r[1].setComponents(c+a,f+u,d+g,w+p).normalize(),r[2].setComponents(c+o,f+h,d+M,w+x).normalize(),r[3].setComponents(c-o,f-h,d-M,w-x).normalize(),i)r[4].setComponents(l,m,v,_).normalize(),r[5].setComponents(c-l,f-m,d-v,w-_).normalize();else if(r[4].setComponents(c-l,f-m,d-v,w-_).normalize(),t===zi)r[5].setComponents(c+l,f+m,d+v,w+_).normalize();else if(t===el)r[5].setComponents(l,m,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);const t=Lw.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(tc.x=r.normal.x>0?e.max.x:e.min.x,tc.y=r.normal.y>0?e.max.y:e.min.y,tc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const bg=new Tt;class A0{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];bg.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new tl),i[r].setFromProjectionMatrix(bg,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new tl),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new A0().copy(this)}}class Sy extends Gi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const bu=new B,Au=new B,Ag=new Tt,so=new b0,nc=new Ls,tf=new B,Rg=new B;class Iw extends bt{constructor(e=new At,t=new Sy){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)bu.fromBufferAttribute(t,r-1),Au.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=bu.distanceTo(Au);e.setAttribute("lineDistance",new tt(i,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(r),nc.radius+=s,e.ray.intersectsSphere(nc)===!1)return;Ag.copy(r).invert(),so.copy(e.ray).applyMatrix4(Ag);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,m=i.attributes.position;if(u!==null){const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let M=f,v=g-1;M<v;M+=c){const d=u.getX(M),p=u.getX(M+1),x=ic(this,e,so,l,d,p,M);x&&t.push(x)}if(this.isLineLoop){const M=u.getX(g-1),v=u.getX(f),d=ic(this,e,so,l,M,v,g-1);d&&t.push(d)}}else{const f=Math.max(0,a.start),g=Math.min(m.count,a.start+a.count);for(let M=f,v=g-1;M<v;M+=c){const d=ic(this,e,so,l,M,M+1,M);d&&t.push(d)}if(this.isLineLoop){const M=ic(this,e,so,l,g-1,f,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ic(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(bu.fromBufferAttribute(o,r),Au.fromBufferAttribute(o,s),t.distanceSqToSegment(bu,Au,tf,Rg)>i)return;tf.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(tf);if(!(c<e.near||c>e.far))return{distance:c,point:Rg.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Cg=new B,Pg=new B;class wy extends Iw{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Cg.fromBufferAttribute(t,r),Pg.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Cg.distanceTo(Pg);e.setAttribute("lineDistance",new tt(i,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Nw extends Gi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lg=new Tt,op=new b0,rc=new Ls,sc=new B;class Dw extends bt{constructor(e=new At,t=new Nw){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),rc.radius+=s,e.ray.intersectsSphere(rc)===!1)return;Lg.copy(r).invert(),op.copy(e.ray).applyMatrix4(Lg);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const m=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=m,M=f;g<M;g++){const v=c.getX(g);sc.fromBufferAttribute(h,v),Ig(sc,v,l,r,e,t,this)}}else{const m=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=m,M=f;g<M;g++)sc.fromBufferAttribute(h,g),Ig(sc,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ig(n,e,t,i,r,s,a){const o=op.distanceSqToPoint(n);if(o<t){const l=new B;op.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ey extends In{constructor(e=[],t=Aa,i,r,s,a,o,l,c,u){super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ty extends In{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pa extends In{constructor(e,t,i=ji,r,s,a,o=xn,l=xn,c,u=Kr,h=1){if(u!==Kr&&u!==Fr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const m={width:e,height:t,depth:h};super(m,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new w0(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class by extends Pa{constructor(e,t=ji,i=Aa,r,s,a=xn,o=xn,l,c=Kr){const u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ay extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Be extends At{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let m=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2));function g(M,v,d,p,x,_,w,E,y,S,P){const T=_/y,N=w/S,L=_/2,H=w/2,b=E/2,z=y+1,O=S+1;let I=0,U=0;const D=new B;for(let X=0;X<O;X++){const R=X*N-H;for(let V=0;V<z;V++){const ee=V*T-L;D[M]=ee*p,D[v]=R*x,D[d]=b,c.push(D.x,D.y,D.z),D[M]=0,D[v]=0,D[d]=E>0?1:-1,u.push(D.x,D.y,D.z),h.push(V/y),h.push(1-X/S),I+=1}}for(let X=0;X<S;X++)for(let R=0;R<y;R++){const V=m+R+z*X,ee=m+R+z*(X+1),K=m+(R+1)+z*(X+1),j=m+(R+1)+z*X;l.push(V,ee,j),l.push(ee,K,j),U+=6}o.addGroup(f,U,P),f+=U,m+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Be(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class pr extends At{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],u=t/2,h=Math.PI/2*e,m=t,f=2*h+m,g=i*2+s,M=r+1,v=new B,d=new B;for(let p=0;p<=g;p++){let x=0,_=0,w=0,E=0;if(p<=i){const P=p/i,T=P*Math.PI/2;_=-u-e*Math.cos(T),w=e*Math.sin(T),E=-e*Math.cos(T),x=P*h}else if(p<=i+s){const P=(p-i)/s;_=-u+P*t,w=e,E=0,x=h+P*m}else{const P=(p-i-s)/i,T=P*Math.PI/2;_=u+e*Math.sin(T),w=e*Math.cos(T),E=e*Math.sin(T),x=h+m+P*h}const y=Math.max(0,Math.min(1,x/f));let S=0;p===0?S=.5/r:p===g&&(S=-.5/r);for(let P=0;P<=r;P++){const T=P/r,N=T*Math.PI*2,L=Math.sin(N),H=Math.cos(N);d.x=-w*H,d.y=_,d.z=w*L,o.push(d.x,d.y,d.z),v.set(-w*H,E,w*L),v.normalize(),l.push(v.x,v.y,v.z),c.push(T+S,y)}if(p>0){const P=(p-1)*M;for(let T=0;T<r;T++){const N=P+T,L=P+T+1,H=p*M+T,b=p*M+T+1;a.push(N,L,H),a.push(L,b,H)}}}this.setIndex(a),this.setAttribute("position",new tt(o,3)),this.setAttribute("normal",new tt(l,3)),this.setAttribute("uv",new tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ul extends At{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new B,u=new Ae;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=t;h++,m+=3){const f=i+h/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[m]/e+1)/2,u.y=(a[m+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new tt(a,3)),this.setAttribute("normal",new tt(o,3)),this.setAttribute("uv",new tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ge extends At{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],m=[],f=[];let g=0;const M=[],v=i/2;let d=0;p(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(f,2));function p(){const _=new B,w=new B;let E=0;const y=(t-e)/i;for(let S=0;S<=s;S++){const P=[],T=S/s,N=T*(t-e)+e;for(let L=0;L<=r;L++){const H=L/r,b=H*l+o,z=Math.sin(b),O=Math.cos(b);w.x=N*z,w.y=-T*i+v,w.z=N*O,h.push(w.x,w.y,w.z),_.set(z,y,O).normalize(),m.push(_.x,_.y,_.z),f.push(H,1-T),P.push(g++)}M.push(P)}for(let S=0;S<r;S++)for(let P=0;P<s;P++){const T=M[P][S],N=M[P+1][S],L=M[P+1][S+1],H=M[P][S+1];(e>0||P!==0)&&(u.push(T,N,H),E+=3),(t>0||P!==s-1)&&(u.push(N,L,H),E+=3)}c.addGroup(d,E,0),d+=E}function x(_){const w=g,E=new Ae,y=new B;let S=0;const P=_===!0?e:t,T=_===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,v*T,0),m.push(0,T,0),f.push(.5,.5),g++;const N=g;for(let L=0;L<=r;L++){const b=L/r*l+o,z=Math.cos(b),O=Math.sin(b);y.x=P*O,y.y=v*T,y.z=P*z,h.push(y.x,y.y,y.z),m.push(0,T,0),E.x=z*.5+.5,E.y=O*.5*T+.5,f.push(E.x,E.y),g++}for(let L=0;L<r;L++){const H=w+L,b=N+L;_===!0?u.push(b,b+1,H):u.push(b+1,b,H),S+=3}c.addGroup(d,S,_===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ge(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Hi extends Ge{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Hi(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class R0 extends At{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new tt(s,3)),this.setAttribute("normal",new tt(s.slice(),3)),this.setAttribute("uv",new tt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(p){const x=new B,_=new B,w=new B;for(let E=0;E<t.length;E+=3)f(t[E+0],x),f(t[E+1],_),f(t[E+2],w),l(x,_,w,p)}function l(p,x,_,w){const E=w+1,y=[];for(let S=0;S<=E;S++){y[S]=[];const P=p.clone().lerp(_,S/E),T=x.clone().lerp(_,S/E),N=E-S;for(let L=0;L<=N;L++)L===0&&S===E?y[S][L]=P:y[S][L]=P.clone().lerp(T,L/N)}for(let S=0;S<E;S++)for(let P=0;P<2*(E-S)-1;P++){const T=Math.floor(P/2);P%2===0?(m(y[S][T+1]),m(y[S+1][T]),m(y[S][T])):(m(y[S][T+1]),m(y[S+1][T+1]),m(y[S+1][T]))}}function c(p){const x=new B;for(let _=0;_<s.length;_+=3)x.x=s[_+0],x.y=s[_+1],x.z=s[_+2],x.normalize().multiplyScalar(p),s[_+0]=x.x,s[_+1]=x.y,s[_+2]=x.z}function u(){const p=new B;for(let x=0;x<s.length;x+=3){p.x=s[x+0],p.y=s[x+1],p.z=s[x+2];const _=v(p)/2/Math.PI+.5,w=d(p)/Math.PI+.5;a.push(_,1-w)}g(),h()}function h(){for(let p=0;p<a.length;p+=6){const x=a[p+0],_=a[p+2],w=a[p+4],E=Math.max(x,_,w),y=Math.min(x,_,w);E>.9&&y<.1&&(x<.2&&(a[p+0]+=1),_<.2&&(a[p+2]+=1),w<.2&&(a[p+4]+=1))}}function m(p){s.push(p.x,p.y,p.z)}function f(p,x){const _=p*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){const p=new B,x=new B,_=new B,w=new B,E=new Ae,y=new Ae,S=new Ae;for(let P=0,T=0;P<s.length;P+=9,T+=6){p.set(s[P+0],s[P+1],s[P+2]),x.set(s[P+3],s[P+4],s[P+5]),_.set(s[P+6],s[P+7],s[P+8]),E.set(a[T+0],a[T+1]),y.set(a[T+2],a[T+3]),S.set(a[T+4],a[T+5]),w.copy(p).add(x).add(_).divideScalar(3);const N=v(w);M(E,T+0,p,N),M(y,T+2,x,N),M(S,T+4,_,N)}}function M(p,x,_,w){w<0&&p.x===1&&(a[x]=p.x-1),_.x===0&&_.z===0&&(a[x]=w/2/Math.PI+.5)}function v(p){return Math.atan2(p.z,-p.x)}function d(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new R0(e.vertices,e.indices,e.radius,e.detail)}}class _r{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],m=i[r+1]-u,f=(a-u)/m;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new Ae:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new B,r=[],s=[],a=[],o=new B,l=new Tt;for(let f=0;f<=e;f++){const g=f/e;r[f]=this.getTangentAt(g,new B)}s[0]=new B,a[0]=new B;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),m=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),m<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(r[f-1],r[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(pt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(pt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],f*g)),a[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class Ry extends _r{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ae){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,f=c-this.aY;l=m*u-f*h+this.aX,c=m*h+f*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Uw extends Ry{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function C0(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let m=(a-s)/c-(o-s)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+h)+(l-o)/h;m*=u,f*=u,r(a,o,m,f)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const Ng=new B,Dg=new B,nf=new C0,rf=new C0,sf=new C0;class zw extends _r{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new B){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(Dg.subVectors(r[0],r[1]).add(r[0]),c=Dg);const h=r[o%s],m=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(Ng.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ng),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),f),M=Math.pow(h.distanceToSquared(m),f),v=Math.pow(m.distanceToSquared(u),f);M<1e-4&&(M=1),g<1e-4&&(g=M),v<1e-4&&(v=M),nf.initNonuniformCatmullRom(c.x,h.x,m.x,u.x,g,M,v),rf.initNonuniformCatmullRom(c.y,h.y,m.y,u.y,g,M,v),sf.initNonuniformCatmullRom(c.z,h.z,m.z,u.z,g,M,v)}else this.curveType==="catmullrom"&&(nf.initCatmullRom(c.x,h.x,m.x,u.x,this.tension),rf.initCatmullRom(c.y,h.y,m.y,u.y,this.tension),sf.initCatmullRom(c.z,h.z,m.z,u.z,this.tension));return i.set(nf.calc(l),rf.calc(l),sf.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new B().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ug(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function Fw(n,e){const t=1-n;return t*t*e}function Ow(n,e){return 2*(1-n)*n*e}function kw(n,e){return n*n*e}function Po(n,e,t,i){return Fw(n,e)+Ow(n,t)+kw(n,i)}function Bw(n,e){const t=1-n;return t*t*t*e}function Hw(n,e){const t=1-n;return 3*t*t*n*e}function Gw(n,e){return 3*(1-n)*n*n*e}function Vw(n,e){return n*n*n*e}function Lo(n,e,t,i,r){return Bw(n,e)+Hw(n,t)+Gw(n,i)+Vw(n,r)}class Ww extends _r{constructor(e=new Ae,t=new Ae,i=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ae){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Lo(e,r.x,s.x,a.x,o.x),Lo(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Xw extends _r{constructor(e=new B,t=new B,i=new B,r=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new B){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Lo(e,r.x,s.x,a.x,o.x),Lo(e,r.y,s.y,a.y,o.y),Lo(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qw extends _r{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yw extends _r{constructor(e=new B,t=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new B){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new B){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $w extends _r{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Po(e,r.x,s.x,a.x),Po(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class P0 extends _r{constructor(e=new B,t=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new B){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Po(e,r.x,s.x,a.x),Po(e,r.y,s.y,a.y),Po(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class L0 extends _r{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(Ug(o,l.x,c.x,u.x,h.x),Ug(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}}var Kw=Object.freeze({__proto__:null,ArcCurve:Uw,CatmullRomCurve3:zw,CubicBezierCurve:Ww,CubicBezierCurve3:Xw,EllipseCurve:Ry,LineCurve:qw,LineCurve3:Yw,QuadraticBezierCurve:$w,QuadraticBezierCurve3:P0,SplineCurve:L0});class I0 extends R0{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new I0(e.radius,e.detail)}}class za extends At{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=pt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,h=new B,m=new Ae,f=new B,g=new B,M=new B;let v=0,d=0;for(let p=0;p<=e.length-1;p++)switch(p){case 0:v=e[p+1].x-e[p].x,d=e[p+1].y-e[p].y,f.x=d*1,f.y=-v,f.z=d*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:v=e[p+1].x-e[p].x,d=e[p+1].y-e[p].y,f.x=d*1,f.y=-v,f.z=d*0,g.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(g)}for(let p=0;p<=t;p++){const x=i+p*u*r,_=Math.sin(x),w=Math.cos(x);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*_,h.y=e[E].y,h.z=e[E].x*w,a.push(h.x,h.y,h.z),m.x=p/t,m.y=E/(e.length-1),o.push(m.x,m.y);const y=l[3*E+0]*_,S=l[3*E+1],P=l[3*E+0]*w;c.push(y,S,P)}}for(let p=0;p<t;p++)for(let x=0;x<e.length-1;x++){const _=x+p*e.length,w=_,E=_+e.length,y=_+e.length+1,S=_+1;s.push(w,E,S),s.push(y,S,E)}this.setIndex(s),this.setAttribute("position",new tt(a,3)),this.setAttribute("uv",new tt(o,2)),this.setAttribute("normal",new tt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new za(e.points,e.segments,e.phiStart,e.phiLength)}}class xi extends At{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,m=t/l,f=[],g=[],M=[],v=[];for(let d=0;d<u;d++){const p=d*m-a;for(let x=0;x<c;x++){const _=x*h-s;g.push(_,-p,0),M.push(0,0,1),v.push(x/o),v.push(1-d/l)}}for(let d=0;d<l;d++)for(let p=0;p<o;p++){const x=p+c*d,_=p+c*(d+1),w=p+1+c*(d+1),E=p+1+c*d;f.push(x,_,E),f.push(_,w,E)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xi(e.width,e.height,e.widthSegments,e.heightSegments)}}class N0 extends At{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],u=[];let h=e;const m=(t-e)/r,f=new B,g=new Ae;for(let M=0;M<=r;M++){for(let v=0;v<=i;v++){const d=s+v/i*a;f.x=h*Math.cos(d),f.y=h*Math.sin(d),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}h+=m}for(let M=0;M<r;M++){const v=M*(i+1);for(let d=0;d<i;d++){const p=d+v,x=p,_=p+i+1,w=p+i+2,E=p+1;o.push(x,_,E),o.push(_,w,E)}}this.setIndex(o),this.setAttribute("position",new tt(l,3)),this.setAttribute("normal",new tt(c,3)),this.setAttribute("uv",new tt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new N0(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Mt extends At{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],h=new B,m=new B,f=[],g=[],M=[],v=[];for(let d=0;d<=i;d++){const p=[],x=d/i,_=a+x*o,w=e*Math.cos(_),E=Math.sqrt(e*e-w*w);let y=0;d===0&&a===0?y=.5/t:d===i&&l===Math.PI&&(y=-.5/t);for(let S=0;S<=t;S++){const P=S/t,T=r+P*s;h.x=-E*Math.cos(T),h.y=w,h.z=E*Math.sin(T),g.push(h.x,h.y,h.z),m.copy(h).normalize(),M.push(m.x,m.y,m.z),v.push(P+y,1-x),p.push(c++)}u.push(p)}for(let d=0;d<i;d++)for(let p=0;p<t;p++){const x=u[d][p+1],_=u[d][p],w=u[d+1][p],E=u[d+1][p+1];(d!==0||a>0)&&f.push(x,_,E),(d!==i-1||l<Math.PI)&&f.push(_,w,E)}this.setIndex(f),this.setAttribute("position",new tt(g,3)),this.setAttribute("normal",new tt(M,3)),this.setAttribute("uv",new tt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class dn extends At{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],u=[],h=[],m=new B,f=new B,g=new B;for(let M=0;M<=i;M++){const v=a+M/i*o;for(let d=0;d<=r;d++){const p=d/r*s;f.x=(e+t*Math.cos(v))*Math.cos(p),f.y=(e+t*Math.cos(v))*Math.sin(p),f.z=t*Math.sin(v),c.push(f.x,f.y,f.z),m.x=e*Math.cos(p),m.y=e*Math.sin(p),g.subVectors(f,m).normalize(),u.push(g.x,g.y,g.z),h.push(d/r),h.push(M/i)}}for(let M=1;M<=i;M++)for(let v=1;v<=r;v++){const d=(r+1)*M+v-1,p=(r+1)*(M-1)+v-1,x=(r+1)*(M-1)+v,_=(r+1)*M+v;l.push(d,p,_),l.push(p,x,_)}this.setIndex(l),this.setAttribute("position",new tt(c,3)),this.setAttribute("normal",new tt(u,3)),this.setAttribute("uv",new tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}class D0 extends At{constructor(e=new P0(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new B,l=new B,c=new Ae;let u=new B;const h=[],m=[],f=[],g=[];M(),this.setIndex(g),this.setAttribute("position",new tt(h,3)),this.setAttribute("normal",new tt(m,3)),this.setAttribute("uv",new tt(f,2));function M(){for(let x=0;x<t;x++)v(x);v(s===!1?t:0),p(),d()}function v(x){u=e.getPointAt(x/t,u);const _=a.normals[x],w=a.binormals[x];for(let E=0;E<=r;E++){const y=E/r*Math.PI*2,S=Math.sin(y),P=-Math.cos(y);l.x=P*_.x+S*w.x,l.y=P*_.y+S*w.y,l.z=P*_.z+S*w.z,l.normalize(),m.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function d(){for(let x=1;x<=t;x++)for(let _=1;_<=r;_++){const w=(r+1)*(x-1)+(_-1),E=(r+1)*x+(_-1),y=(r+1)*x+_,S=(r+1)*(x-1)+_;g.push(w,E,S),g.push(E,y,S)}}function p(){for(let x=0;x<=t;x++)for(let _=0;_<=r;_++)c.x=x/t,c.y=_/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new D0(new Kw[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}function La(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(zg(r))r.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(zg(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function On(n){const e={};for(let t=0;t<n.length;t++){const i=La(n[t]);for(const r in i)e[r]=i[r]}return e}function zg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zw(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Cy(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const nl={clone:La,merge:On};var Jw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yn extends Gi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jw,this.fragmentShader=Qw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=La(e.uniforms),this.uniformsGroups=Zw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ve().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ae().fromArray(r.value);break;case"v3":this.uniforms[i].value=new B().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Ht().fromArray(r.value);break;case"m3":this.uniforms[i].value=new it().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Tt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Py extends yn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class dt extends Gi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jw extends Gi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ve(16777215),this.specular=new Ve(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Ku,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fg extends Gi{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ve(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class e2 extends Gi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ca,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Ku,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class t2 extends Gi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$S,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class n2 extends Gi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class hl extends bt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class Ly extends hl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const af=new Tt,Og=new B,kg=new B;class U0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tl,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Og.setFromMatrixPosition(e.matrixWorld),t.position.copy(Og),kg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(kg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){af.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(af,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===el||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(af)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ac=new B,oc=new Ps,Xi=new B;class Iy extends bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Tt,this.projectionMatrix=new Tt,this.projectionMatrixInverse=new Tt,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ac,oc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,oc,Xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ac,oc,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,oc,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const br=new B,Bg=new Ae,Hg=new Ae;class $n extends Iy{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Eu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ih*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eu*2*Math.atan(Math.tan(Ih*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(br.x,br.y).multiplyScalar(-e/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(br.x,br.y).multiplyScalar(-e/br.z)}getViewSize(e,t){return this.getViewBounds(e,Bg,Hg),t.subVectors(Hg,Bg)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ih*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class i2 extends U0{constructor(){super(new $n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,i=Eu*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class Ny extends hl{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new i2}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class r2 extends U0{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0}}class lp extends hl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new r2}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class z0 extends Iy{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class s2 extends U0{constructor(){super(new z0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cp extends hl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bt.DEFAULT_UP),this.updateMatrix(),this.target=new bt,this.shadow=new s2}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Zs=-90,Js=1;class up extends bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new $n(Zs,Js,e,t);r.layers=this.layers,this.add(r);const s=new $n(Zs,Js,e,t);s.layers=this.layers,this.add(s);const a=new $n(Zs,Js,e,t);a.layers=this.layers,this.add(a);const o=new $n(Zs,Js,e,t);o.layers=this.layers,this.add(o);const l=new $n(Zs,Js,e,t);l.layers=this.layers,this.add(l);const c=new $n(Zs,Js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===el)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),m=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,m,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class a2 extends $n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class o2{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=l2.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function l2(){this._document.hidden===!1&&this.reset()}function Gg(n,e,t,i){const r=c2(i);switch(t){case sy:return n*e;case y0:return n*e/r.components*r.byteLength;case _0:return n*e/r.components*r.byteLength;case Ts:return n*e*2/r.components*r.byteLength;case M0:return n*e*2/r.components*r.byteLength;case ay:return n*e*3/r.components*r.byteLength;case Zi:return n*e*4/r.components*r.byteLength;case S0:return n*e*4/r.components*r.byteLength;case Bc:case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gc:case Vc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Id:case Dd:return Math.max(n,16)*Math.max(e,8)/4;case Ld:case Nd:return Math.max(n,8)*Math.max(e,8)/2;case Ud:case zd:case Od:case kd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fd:case xu:case Bd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qd:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $d:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Qd:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case jd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ep:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case tp:case np:case ip:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rp:case sp:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yu:case ap:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c2(n){switch(n){case oi:case ty:return{byteLength:1,components:1};case jo:case ny:case Hn:return{byteLength:2,components:1};case v0:case x0:return{byteLength:2,components:4};case ji:case g0:case Ui:return{byteLength:4,components:1};case iy:case ry:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:c0}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=c0);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Dy(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function u2(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,m=n.createBuffer();n.bindBuffer(l,m),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((f,g)=>f.start-g.start);let m=0;for(let f=1;f<h.length;f++){const g=h[m],M=h[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++m,h[m]=M)}h.length=m+1;for(let f=0,g=h.length;f<g;f++){const M=h[f];n.bufferSubData(c,M.start*u.BYTES_PER_ELEMENT,u,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var h2=`#ifdef USE_ALPHAHASH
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
#endif`,y2=`#ifdef USE_BATCHING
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
#endif`,_2=`#ifdef USE_BATCHING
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
#endif`,yE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_E=`#if defined( USE_POINTS_UV )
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
}`,yT=`#define DISTANCE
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
}`,_T=`varying vec3 vWorldDirection;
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
}`,st={alphahash_fragment:h2,alphahash_pars_fragment:f2,alphamap_fragment:d2,alphamap_pars_fragment:p2,alphatest_fragment:m2,alphatest_pars_fragment:g2,aomap_fragment:v2,aomap_pars_fragment:x2,batching_pars_vertex:y2,batching_vertex:_2,begin_vertex:M2,beginnormal_vertex:S2,bsdfs:w2,iridescence_fragment:E2,bumpmap_pars_fragment:T2,clipping_planes_fragment:b2,clipping_planes_pars_fragment:A2,clipping_planes_pars_vertex:R2,clipping_planes_vertex:C2,color_fragment:P2,color_pars_fragment:L2,color_pars_vertex:I2,color_vertex:N2,common:D2,defaultnormal_vertex:U2,displacementmap_pars_vertex:z2,displacementmap_vertex:F2,emissivemap_fragment:O2,emissivemap_pars_fragment:k2,colorspace_fragment:B2,colorspace_pars_fragment:H2,envmap_fragment:G2,envmap_common_pars_fragment:V2,envmap_pars_fragment:W2,envmap_pars_vertex:X2,envmap_physical_pars_fragment:nE,envmap_vertex:q2,fog_vertex:Y2,fog_pars_vertex:$2,fog_fragment:K2,fog_pars_fragment:Z2,gradientmap_pars_fragment:J2,lightmap_pars_fragment:Q2,lights_lambert_fragment:j2,lights_lambert_pars_fragment:eE,lights_pars_begin:tE,lights_toon_fragment:iE,lights_toon_pars_fragment:rE,lights_phong_fragment:sE,lights_phong_pars_fragment:aE,lights_physical_fragment:oE,lights_physical_pars_fragment:lE,lights_fragment_begin:cE,lights_fragment_maps:uE,lights_fragment_end:hE,lightprobes_pars_fragment:fE,logdepthbuf_fragment:dE,logdepthbuf_pars_fragment:pE,logdepthbuf_pars_vertex:mE,logdepthbuf_vertex:gE,map_fragment:vE,map_pars_fragment:xE,map_particle_fragment:yE,map_particle_pars_fragment:_E,metalnessmap_fragment:ME,metalnessmap_pars_fragment:SE,morphinstance_vertex:wE,morphcolor_vertex:EE,morphnormal_vertex:TE,morphtarget_pars_vertex:bE,morphtarget_vertex:AE,normal_fragment_begin:RE,normal_fragment_maps:CE,normal_pars_fragment:PE,normal_pars_vertex:LE,normal_vertex:IE,normalmap_pars_fragment:NE,clearcoat_normal_fragment_begin:DE,clearcoat_normal_fragment_maps:UE,clearcoat_pars_fragment:zE,iridescence_pars_fragment:FE,opaque_fragment:OE,packing:kE,premultiplied_alpha_fragment:BE,project_vertex:HE,dithering_fragment:GE,dithering_pars_fragment:VE,roughnessmap_fragment:WE,roughnessmap_pars_fragment:XE,shadowmap_pars_fragment:qE,shadowmap_pars_vertex:YE,shadowmap_vertex:$E,shadowmask_pars_fragment:KE,skinbase_vertex:ZE,skinning_pars_vertex:JE,skinning_vertex:QE,skinnormal_vertex:jE,specularmap_fragment:eT,specularmap_pars_fragment:tT,tonemapping_fragment:nT,tonemapping_pars_fragment:iT,transmission_fragment:rT,transmission_pars_fragment:sT,uv_pars_fragment:aT,uv_pars_vertex:oT,uv_vertex:lT,worldpos_vertex:cT,background_vert:uT,background_frag:hT,backgroundCube_vert:fT,backgroundCube_frag:dT,cube_vert:pT,cube_frag:mT,depth_vert:gT,depth_frag:vT,distance_vert:xT,distance_frag:yT,equirect_vert:_T,equirect_frag:MT,linedashed_vert:ST,linedashed_frag:wT,meshbasic_vert:ET,meshbasic_frag:TT,meshlambert_vert:bT,meshlambert_frag:AT,meshmatcap_vert:RT,meshmatcap_frag:CT,meshnormal_vert:PT,meshnormal_frag:LT,meshphong_vert:IT,meshphong_frag:NT,meshphysical_vert:DT,meshphysical_frag:UT,meshtoon_vert:zT,meshtoon_frag:FT,points_vert:OT,points_frag:kT,shadow_vert:BT,shadow_frag:HT,sprite_vert:GT,sprite_frag:VT},ke={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},$i={basic:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ve(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:On([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:On([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:On([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Ve(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:On([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:On([ke.points,ke.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:On([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:On([ke.common,ke.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:On([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:On([ke.sprite,ke.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:On([ke.common,ke.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:On([ke.lights,ke.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};$i.physical={uniforms:On([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};const lc={r:0,b:0,g:0},WT=new Tt,Uy=new it;Uy.set(-1,0,0,0,1,0,0,0,1);function XT(n,e,t,i,r,s){const a=new Ve(0);let o=r===!0?0:1,l,c,u=null,h=0,m=null;function f(p){let x=p.isScene===!0?p.background:null;if(x&&x.isTexture){const _=p.backgroundBlurriness>0;x=e.get(x,_)}return x}function g(p){let x=!1;const _=f(p);_===null?v(a,o):_&&_.isColor&&(v(_,1),x=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||x)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(p,x){const _=f(x);_&&_.isCubeTexture?(c===void 0&&(c=new ft(new Be(1,1,1),new yn({name:"BackgroundCubeMaterial",uniforms:La($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(WT.makeRotationFromEuler(x.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uy),c.material.toneMapped=xt.getTransfer(_.colorSpace)!==Ct,(u!==_||h!==_.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,h=_.version,m=n.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ft(new xi(2,2),new yn({name:"BackgroundMaterial",uniforms:La($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=xt.getTransfer(_.colorSpace)!==Ct,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||h!==_.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,h=_.version,m=n.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function v(p,x){p.getRGB(lc,Cy(n)),t.buffers.color.setClear(lc.r,lc.g,lc.b,x,s)}function d(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(p,x=1){a.set(p),o=x,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(p){o=p,v(a,o)},render:g,addToRenderList:M,dispose:d}}function qT(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=m(null);let s=r,a=!1;function o(N,L,H,b,z){let O=!1;const I=h(N,b,H,L);s!==I&&(s=I,c(s.object)),O=f(N,b,H,z),O&&g(N,b,H,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,_(N,L,H,b),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,L,H,b){const z=b.wireframe===!0;let O=i[L.id];O===void 0&&(O={},i[L.id]=O);const I=N.isInstancedMesh===!0?N.id:0;let U=O[I];U===void 0&&(U={},O[I]=U);let D=U[H.id];D===void 0&&(D={},U[H.id]=D);let X=D[z];return X===void 0&&(X=m(l()),D[z]=X),X}function m(N){const L=[],H=[],b=[];for(let z=0;z<t;z++)L[z]=0,H[z]=0,b[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:H,attributeDivisors:b,object:N,attributes:{},index:null}}function f(N,L,H,b){const z=s.attributes,O=L.attributes;let I=0;const U=H.getAttributes();for(const D in U)if(U[D].location>=0){const R=z[D];let V=O[D];if(V===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&(V=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&(V=N.instanceColor)),R===void 0||R.attribute!==V||V&&R.data!==V.data)return!0;I++}return s.attributesNum!==I||s.index!==b}function g(N,L,H,b){const z={},O=L.attributes;let I=0;const U=H.getAttributes();for(const D in U)if(U[D].location>=0){let R=O[D];R===void 0&&(D==="instanceMatrix"&&N.instanceMatrix&&(R=N.instanceMatrix),D==="instanceColor"&&N.instanceColor&&(R=N.instanceColor));const V={};V.attribute=R,R&&R.data&&(V.data=R.data),z[D]=V,I++}s.attributes=z,s.attributesNum=I,s.index=b}function M(){const N=s.newAttributes;for(let L=0,H=N.length;L<H;L++)N[L]=0}function v(N){d(N,0)}function d(N,L){const H=s.newAttributes,b=s.enabledAttributes,z=s.attributeDivisors;H[N]=1,b[N]===0&&(n.enableVertexAttribArray(N),b[N]=1),z[N]!==L&&(n.vertexAttribDivisor(N,L),z[N]=L)}function p(){const N=s.newAttributes,L=s.enabledAttributes;for(let H=0,b=L.length;H<b;H++)L[H]!==N[H]&&(n.disableVertexAttribArray(H),L[H]=0)}function x(N,L,H,b,z,O,I){I===!0?n.vertexAttribIPointer(N,L,H,z,O):n.vertexAttribPointer(N,L,H,b,z,O)}function _(N,L,H,b){M();const z=b.attributes,O=H.getAttributes(),I=L.defaultAttributeValues;for(const U in O){const D=O[U];if(D.location>=0){let X=z[U];if(X===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),X!==void 0){const R=X.normalized,V=X.itemSize,ee=e.get(X);if(ee===void 0)continue;const K=ee.buffer,j=ee.type,ce=ee.bytesPerElement,le=j===n.INT||j===n.UNSIGNED_INT||X.gpuType===g0;if(X.isInterleavedBufferAttribute){const de=X.data,ye=de.isInterleavedBuffer===!0?de.stride:de.itemSize,We=X.offset;if(de.isInstancedInterleavedBuffer||de.isInstancedBufferAttribute){for(let Ne=0;Ne<D.locationSize;Ne++)d(D.location+Ne,de.meshPerAttribute);N.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ne=0;Ne<D.locationSize;Ne++)v(D.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Ne=0;Ne<D.locationSize;Ne++)x(D.location+Ne,V/D.locationSize,j,R,ye*ce,(We+V/D.locationSize*Ne)*ce,le)}else{if(X.isInstancedBufferAttribute){for(let de=0;de<D.locationSize;de++)d(D.location+de,X.meshPerAttribute);N.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let de=0;de<D.locationSize;de++)v(D.location+de);n.bindBuffer(n.ARRAY_BUFFER,K);for(let de=0;de<D.locationSize;de++)x(D.location+de,V/D.locationSize,j,R,V*ce,V/D.locationSize*de*ce,le)}}else if(I!==void 0){const R=I[U];if(R!==void 0)switch(R.length){case 2:n.vertexAttrib2fv(D.location,R);break;case 3:n.vertexAttrib3fv(D.location,R);break;case 4:n.vertexAttrib4fv(D.location,R);break;default:n.vertexAttrib1fv(D.location,R)}}}}p()}function w(){P();for(const N in i){const L=i[N];for(const H in L){const b=L[H];for(const z in b){const O=b[z];for(const I in O)u(O[I].object),delete O[I];delete b[z]}}delete i[N]}}function E(N){if(i[N.id]===void 0)return;const L=i[N.id];for(const H in L){const b=L[H];for(const z in b){const O=b[z];for(const I in O)u(O[I].object),delete O[I];delete b[z]}}delete i[N.id]}function y(N){for(const L in i){const H=i[L];for(const b in H){const z=H[b];if(z[N.id]===void 0)continue;const O=z[N.id];for(const I in O)u(O[I].object),delete O[I];delete z[N.id]}}}function S(N){for(const L in i){const H=i[L],b=N.isInstancedMesh===!0?N.id:0,z=H[b];if(z!==void 0){for(const O in z){const I=z[O];for(const U in I)u(I[U].object),delete I[U];delete z[O]}delete H[b],Object.keys(H).length===0&&delete i[L]}}}function P(){T(),a=!0,s!==r&&(s=r,c(s.object))}function T(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:T,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:M,enableAttribute:v,disableUnusedAttributes:p}}function YT(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let m=0;for(let f=0;f<u;f++)m+=c[f];t.update(m,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function $T(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(y){return!(y!==Zi&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){const S=y===Hn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==oi&&y!==Ui&&!S&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(nt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),p=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:m,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:v,maxAttributes:d,maxVertexUniforms:p,maxVaryings:x,maxFragmentUniforms:_,maxSamples:w,samples:E}}function KT(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Pr,o=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){const f=h.length!==0||m||i!==0||r;return r=m,i=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,m){t=u(h,m,0)},this.setState=function(h,m,f){const g=h.clippingPlanes,M=h.clipIntersection,v=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!v)s?u(null):c();else{const p=s?0:i,x=p*4;let _=d.clippingState||null;l.value=_,_=u(g,m,x,f);for(let w=0;w!==x;++w)_[w]=t[w];d.clippingState=_,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=p}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,m,f,g){const M=h!==null?h.length:0;let v=null;if(M!==0){if(v=l.value,g!==!0||v===null){const d=f+M*4,p=m.matrixWorldInverse;o.getNormalMatrix(p),(v===null||v.length<d)&&(v=new Float32Array(d));for(let x=0,_=f;x!==M;++x,_+=4)a.copy(h[x]).applyMatrix4(p,o),a.normal.toArray(v,_),v[_+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,v}}class F0 extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ey(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Be(5,5,5),s=new yn({name:"CubemapFromEquirect",uniforms:La(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ln,blending:xs});s.uniforms.tEquirect.value=t;const a=new ft(r,s),o=t.minFilter;return t.minFilter===zr&&(t.minFilter=Zn),new up(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Vg=256,ZT=3,JT=20,zy=256,Fy=16,QT=3,jT=new B,e3=new Ve;class il{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new up(1,10,null),this._boxMesh=new ft(new Be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=jT}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,m=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(e3));const v=new up(i,r,u);return v.position.copy(o),v.update(l,e),l.autoClear=h,l.autoClearColor=m,l.autoClearDepth=f,l.autoClearStencil=g,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vg,ow(e))}_fromTexture(e,t){e.mapping===Aa||e.mapping===Jo?this._setSize(e.image.length===0?Vg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Wg(e,!1,!1),i=Math.log2(e)-ZT;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Wg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Aa||e.mapping===Jo?(this._cubemapMaterial===null&&(this._cubemapMaterial=qg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=t3(),this._integrationMaterial=n3());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Fy);for(let a=0;a<=i;a++){const o=il.lodToRoughness(a,i);if(a>i-QT)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(zy*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=i3());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Wg(n,e,t){return new F0(n,{minFilter:zr,generateMipmaps:e,type:Hn,colorSpace:_u,depthBuffer:t})}function fl(n,e,t){return new yn({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Ln,blending:xs,depthTest:!1,depthWrite:!1})}function t3(){return fl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zy}u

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
	`)}function n3(){return fl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fy}},`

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
	`)}function i3(){return fl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Xg(){return fl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qg(){return fl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function r3(n){let e=new WeakMap,t=new WeakMap,i=null;function r(m,f=!1){return m==null?null:f?a(m):s(m)}function s(m){if(m&&m.isTexture){const f=m.mapping;if(f===Rh||f===Ch)if(e.has(m)){const g=e.get(m).texture;return o(g,m.mapping)}else{const g=m.image;if(g&&g.height>0){const M=new F0(g.height);return M.fromEquirectangularTexture(n,m),e.set(m,M),m.addEventListener("dispose",c),o(M.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){const f=m.mapping,g=f===Rh||f===Ch,M=f===Aa||f===Jo;if(g||M){let v=t.get(m);const d=v!==void 0?v.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==d)return i===null&&(i=new il(n)),v=g?i.fromEquirectangular(m,v):i.fromCubemap(m,v),v.texture.pmremVersion=m.pmremVersion,t.set(m,v),v.texture;if(v!==void 0)return v.texture;{const p=m.image;return g&&p&&p.height>0||M&&p&&l(p)?(i===null&&(i=new il(n)),v=g?i.fromEquirectangular(m):i.fromCubemap(m),v.texture.pmremVersion=m.pmremVersion,t.set(m,v),m.addEventListener("dispose",u),v.texture):null}}}return m}function o(m,f){return f===Rh?m.mapping=Aa:f===Ch&&(m.mapping=Jo),m}function l(m){let f=0;const g=6;for(let M=0;M<g;M++)m[M]!==void 0&&f++;return f===g}function c(m){const f=m.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(m){const f=m.target;f.removeEventListener("dispose",u);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function s3(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Wc("WebGLRenderer: "+i+" extension not supported."),r}}}function a3(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const M=s.get(g);M&&(e.remove(M),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(g){const M=g.attributes;for(const v in M)e.update(M[v],n.ARRAY_BUFFER)}function h(g){const M=g.index,v=g.attributes.position;let d=0;if(v===void 0)return;const p=M!==null?M.array.length:v.array.length/3-1,x=v.count>=65535?xy:vy,_=new x(Math.ceil(p/3)*6,1),w=_.array;if(M!==null){const y=M.array;d=M.version;for(let S=0,P=0;S<p;S+=3){const T=y[S+0],N=y[S+1],L=y[S+2];w[P++]=T,w[P++]=N,w[P++]=N,w[P++]=L,w[P++]=L,w[P++]=T}}else{d=v.version;for(let y=0,S=0;y<p;y+=3){const P=y+0,T=y+1,N=y+2;w[S++]=P,w[S++]=T,w[S++]=T,w[S++]=N,w[S++]=N,w[S++]=P}}_.version=d;const E=s.get(g);E&&e.remove(E),s.set(g,_)}function m(g){const M=s.get(g);if(M){const v=g.index;v!==null&&M.version<v.version&&h(g)}else h(g);return s.get(g)}function f(){for(const g in r){const M=r[g].deref();M!==void 0&&l(M)}}return{get:c,update:u,getWireframeAttribute:m,dispose:f}}function o3(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,m){n.drawElements(i,m,s,h*a),t.update(m,i,1)}function c(h,m,f){f!==0&&(n.drawElementsInstanced(i,m,s,h*a,f),t.update(m,i,f))}function u(h,m,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,h,0,f);let M=0;for(let v=0;v<f;v++)M+=m[v];t.update(M,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function l3(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:wt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function c3(n,e,t){const i=new WeakMap,r=new Ht;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let m=i.get(o);if(m===void 0||m.count!==h){let T=function(){S.dispose(),i.delete(o),o.removeEventListener("dispose",T)};var f=T;m!==void 0&&m.texture.dispose();const g=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),M===!0&&(_=2),v===!0&&(_=3);let w=o.attributes.position.count*_,E=1;w>e.maxTextureSize&&(E=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const y=new Float32Array(w*E*4*h),S=new py(y,w,E,h);S.type=Ui,S.needsUpdate=!0;const P=_*4;for(let N=0;N<h;N++){const L=d[N],H=p[N],b=x[N],z=w*E*4*N;for(let O=0;O<L.count;O++){const I=O*P;g===!0&&(r.fromBufferAttribute(L,O),y[z+I+0]=r.x,y[z+I+1]=r.y,y[z+I+2]=r.z,y[z+I+3]=0),M===!0&&(r.fromBufferAttribute(H,O),y[z+I+4]=r.x,y[z+I+5]=r.y,y[z+I+6]=r.z,y[z+I+7]=0),v===!0&&(r.fromBufferAttribute(b,O),y[z+I+8]=r.x,y[z+I+9]=r.y,y[z+I+10]=r.z,y[z+I+11]=b.itemSize===4?r.w:1)}}m={count:h,texture:S,size:new Ae(w,E)},i.set(o,m),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const M=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}return{update:s}}function u3(n,e,t,i,r){let s=new WeakMap;function a(c){const u=r.render.frame,h=c.geometry,m=e.get(c,h);if(s.get(m)!==u&&(e.update(m),s.set(m,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return m}function o(){s=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const h3={[u0]:"LINEAR_TONE_MAPPING",[h0]:"REINHARD_TONE_MAPPING",[f0]:"CINEON_TONE_MAPPING",[Zu]:"ACES_FILMIC_TONE_MAPPING",[p0]:"AGX_TONE_MAPPING",[m0]:"NEUTRAL_TONE_MAPPING",[d0]:"CUSTOM_TONE_MAPPING"};function f3(n,e,t,i,r,s){const a=new Gn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const u=new At;u.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new tt([0,2,0,0,2,0],2));const h=new Py({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new ft(u,h),f=new z0(-1,1,1,-1,0,1);let g=null,M=null,v=!1,d,p=null,x=[],_=!1;this.setSize=function(w,E){a.setSize(w,E),o!==null&&o.setSize(w,E),l!==null&&l.setSize(w,E);for(let y=0;y<x.length;y++){const S=x[y];S.setSize&&S.setSize(w,E)}},this.setEffects=function(w){x=w,_=x.length>0&&x[0].isRenderPass===!0;const E=a.width,y=a.height;x.length>0&&o===null&&(o=new Gn(E,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(E,y,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&x.some(P=>P.needsDepthTexture===!0);S!==(a.depthTexture!==null)&&(S===!0&&c===null&&(c=new Pa(E,y),s===!0&&(c.format=Fr,c.type=Ra)),a.dispose(),a.depthTexture=S?c:null,a.resolveDepthBuffer=S,a.storeMultisampledDepthBuffer=S);for(let P=0;P<x.length;P++){const T=x[P];T.setSize&&T.setSize(E,y),S&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(w,E){if(v||w.toneMapping===fr&&x.length===0)return!1;if(p=E,E!==null){const y=E.width,S=E.height;(a.width!==y||a.height!==S)&&this.setSize(y,S)}return _===!1&&w.setRenderTarget(a),d=w.toneMapping,w.toneMapping=fr,!0},this.hasRenderPass=function(){return _},this.end=function(w,E){w.toneMapping=d,v=!0;let y=a,S=o;for(let P=0;P<x.length;P++){const T=x[P];T.enabled!==!1&&(T.render(w,S,y,E),T.needsSwap!==!1&&(y=S,S=S===o?l:o))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,h.defines={},xt.getTransfer(g)===Ct&&(h.defines.SRGB_TRANSFER="");const P=h3[M];P&&(h.defines[P]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(p),w.render(m,f),p=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}const Oy=new In,ky=new Pa(1,1),By=new by(1),Hy=new py,Gy=new dw,Vy=new Ey,Yg=[],$g=[],Kg=new Float32Array(16),Zg=new Float32Array(9),Jg=new Float32Array(4);function Fa(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Yg[r];if(s===void 0&&(s=new Float32Array(r),Yg[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Qu(n,e){let t=$g[e];t===void 0&&(t=new Int32Array(e),$g[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function d3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function p3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function m3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function g3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function v3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;Jg.set(i),n.uniformMatrix2fv(this.addr,!1,Jg),ln(t,i)}}function x3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;Zg.set(i),n.uniformMatrix3fv(this.addr,!1,Zg),ln(t,i)}}function y3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;Kg.set(i),n.uniformMatrix4fv(this.addr,!1,Kg),ln(t,i)}}function _3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function M3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function S3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function w3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function E3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function T3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function b3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function A3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function ju(n){return n.version===0&&(n.compareFunction=cy,n.needsUpdate=!0),n}function R3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=ju(ky):s=Oy,t.setTexture2D(e||s,r)}function C3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Gy,r)}function P3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=ju(By):s=Vy,t.setTextureCube(e||s,r)}function L3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Hy,r)}function I3(n){switch(n){case 5126:return d3;case 35664:return p3;case 35665:return m3;case 35666:return g3;case 35674:return v3;case 35675:return x3;case 35676:return y3;case 5124:case 35670:return _3;case 35667:case 35671:return M3;case 35668:case 35672:return S3;case 35669:case 35673:return w3;case 5125:return E3;case 36294:return T3;case 36295:return b3;case 36296:return A3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return P3;case 36289:case 36303:case 36311:case 36292:return L3}}function N3(n,e){n.uniform1fv(this.addr,e)}function D3(n,e){const t=Fa(e,this.size,2);n.uniform2fv(this.addr,t)}function U3(n,e){const t=Fa(e,this.size,3);n.uniform3fv(this.addr,t)}function z3(n,e){const t=Fa(e,this.size,4);n.uniform4fv(this.addr,t)}function F3(n,e){const t=Fa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O3(n,e){const t=Fa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function k3(n,e){const t=Fa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function B3(n,e){n.uniform1iv(this.addr,e)}function H3(n,e){n.uniform2iv(this.addr,e)}function G3(n,e){n.uniform3iv(this.addr,e)}function V3(n,e){n.uniform4iv(this.addr,e)}function W3(n,e){n.uniform1uiv(this.addr,e)}function X3(n,e){n.uniform2uiv(this.addr,e)}function q3(n,e){n.uniform3uiv(this.addr,e)}function Y3(n,e){n.uniform4uiv(this.addr,e)}function $3(n,e,t){const i=this.cache,r=e.length,s=Qu(t,r);on(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=ju(ky):a=Oy;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function K3(n,e,t){const i=this.cache,r=e.length,s=Qu(t,r);on(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Gy,s[a])}function Z3(n,e,t){const i=this.cache,r=e.length,s=Qu(t,r);on(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ju(By):a=Vy;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function J3(n,e,t){const i=this.cache,r=e.length,s=Qu(t,r);on(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Hy,s[a])}function Q3(n){switch(n){case 5126:return N3;case 35664:return D3;case 35665:return U3;case 35666:return z3;case 35674:return F3;case 35675:return O3;case 35676:return k3;case 5124:case 35670:return B3;case 35667:case 35671:return H3;case 35668:case 35672:return G3;case 35669:case 35673:return V3;case 5125:return W3;case 36294:return X3;case 36295:return q3;case 36296:return Y3;case 35678:case 36198:case 36298:case 36306:case 35682:return $3;case 35679:case 36299:case 36307:return K3;case 35680:case 36300:case 36308:case 36293:return Z3;case 36289:case 36303:case 36311:case 36292:return J3}}class j3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I3(t.type)}}class eb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q3(t.type)}}class tb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const of=/(\w+)(\])?(\[|\.)?/g;function Qg(n,e){n.seq.push(e),n.map[e.id]=e}function nb(n,e,t){const i=n.name,r=i.length;for(of.lastIndex=0;;){const s=of.exec(i),a=of.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Qg(t,c===void 0?new j3(o,n,e):new eb(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new tb(o),Qg(t,h)),t=h}}}class Xc{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);nb(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function jg(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ib=37297;let rb=0;function sb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const ev=new it;function ab(n){xt._getMatrix(ev,xt.workingColorSpace,n);const e=`mat3( ${ev.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Mu:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tv(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+sb(n.getShaderSource(e),o)}else return s}function ob(n,e){const t=ab(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const lb={[u0]:"Linear",[h0]:"Reinhard",[f0]:"Cineon",[Zu]:"ACESFilmic",[p0]:"AgX",[m0]:"Neutral",[d0]:"Custom"};function cb(n,e){const t=lb[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cc=new B;function ub(){xt.getLuminanceCoefficients(cc);const n=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vo).join(`
`)}function fb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function db(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function vo(n){return n!==""}function nv(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function iv(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pb=/^[ \t]*#include +<([\w\d./]+)>/gm;function hp(n){return n.replace(pb,mb)}function mb(n,e){const t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hp(t)}const gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rv(n){return n.replace(gb,vb)}function vb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function sv(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const xb={[kc]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function yb(n){return xb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const _b={[Jo]:"ENVMAP_MODE_REFRACTION"};function Mb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":_b[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Sb={[Ku]:"ENVMAP_BLENDING_MULTIPLY",[XS]:"ENVMAP_BLENDING_MIX",[qS]:"ENVMAP_BLENDING_ADD"};function wb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sb[n.combine]||"ENVMAP_BLENDING_NONE"}function Eb(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=yb(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Mb(t),h=wb(t),m=hb(t),f=fb(s),g=r.createProgram();let M,v,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(vo).join(`
`),M.length>0&&(M+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(vo).join(`
`),v.length>0&&(v+=`
`)):(M=[sv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vo).join(`
`),v=[sv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?st.tonemapping_pars_fragment:"",t.toneMapping!==fr?cb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,ob("linearToOutputTexel",t.outputColorSpace),ub(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vo).join(`
`)),a=hp(a),a=nv(a,t),a=iv(a,t),o=hp(o),o=nv(o,t),o=iv(o,t),a=rv(a),o=rv(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,M=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,v=["#define varying in",t.glslVersion===rg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const p=d+M+a,x=d+v+o,_=jg(r,r.VERTEX_SHADER,p),w=jg(r,r.FRAGMENT_SHADER,x);r.attachShader(g,_),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(T){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(g)||"",L=r.getShaderInfoLog(_)||"",H=r.getShaderInfoLog(w)||"",b=N.trim(),z=L.trim(),O=H.trim();let I=!0,U=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,_,w);else{const D=tv(r,_,"vertex"),X=tv(r,w,"fragment");wt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+b+`
`+D+`
`+X)}else b!==""?nt("WebGLProgram: Program Info Log:",b):(z===""||O==="")&&(U=!1);U&&(T.diagnostics={runnable:I,programLog:b,vertexShader:{log:z,prefix:M},fragmentShader:{log:O,prefix:v}})}r.deleteShader(_),r.deleteShader(w),y=new Xc(r,g),S=db(r,g)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(g,ib)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=rb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=_,this.fragmentShader=w,this}let Tb=0;class bb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ab(e),t.set(e,i)),i}}class Ab{constructor(e){this.id=Tb++,this.code=e,this.usedTimes=0}}function Rb(n){return n===Ts||n===xu||n===yu}function Cb(n,e,t,i,r,s){const a=new my,o=new bb,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,S,P,T,N,L){const H=T.fog,b=N.geometry,z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?T.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,I=e.get(y.envMap||z,O),U=m[y.type];let D=i.precision;y.precision!==null&&(D=i.getMaxPrecision(y.precision),D!==y.precision&&nt("WebGLProgram.getParameters:",y.precision,"not supported, using",D,"instead."));const X=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,R=X!==void 0?X.length:0;let V=0;b.morphAttributes.position!==void 0&&(V=1),b.morphAttributes.normal!==void 0&&(V=2),b.morphAttributes.color!==void 0&&(V=3);let ee,K,j,ce;if(U){const G=$i[U];ee=G.vertexShader,K=G.fragmentShader}else{ee=y.vertexShader,K=y.fragmentShader;const G=o.getVertexShaderStage(y),rt=o.getFragmentShaderStage(y);o.update(y,G,rt),j=G.id,ce=rt.id}const le=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),ye=N.isInstancedMesh===!0,We=N.isBatchedMesh===!0,Ne=!!y.map,Ce=!!y.matcap,xe=!!I,Re=xe&&I.isPMREMTexture===!0,Xe=!!y.aoMap,Je=!!y.lightMap,De=!!y.bumpMap&&y.wireframe===!1,Ee=!!y.normalMap,yt=!!y.displacementMap,vt=!!y.emissiveMap,ut=!!y.metalnessMap,je=!!y.roughnessMap,Ut=y.anisotropy>0,Y=y.clearcoat>0,zt=y.diffuseRoughness>0,lt=y.dispersion>0,at=y.retroreflectivity>0,Pe=y.iridescence>0,Rt=y.sheen>0,Fe=y.transmission>0,Qe=Ut&&!!y.anisotropyMap,F=Y&&!!y.clearcoatMap,A=Y&&!!y.clearcoatNormalMap,te=Y&&!!y.clearcoatRoughnessMap,me=zt&&!!y.diffuseRoughnessMap,pe=Pe&&!!y.iridescenceMap,Me=Pe&&!!y.iridescenceThicknessMap,Te=Rt&&!!y.sheenColorMap,ue=Rt&&!!y.sheenRoughnessMap,fe=!!y.specularMap,ve=!!y.specularColorMap,W=!!y.specularIntensityMap,ae=Fe&&!!y.transmissionMap,oe=Fe&&!!y.thicknessMap,be=!!y.gradientMap,Se=!!y.alphaMap,q=y.alphaTest>0,ne=!!y.alphaHash,he=!!y.extensions;let Q=fr;y.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(Q=n.toneMapping);const ge=Re?I.isCompressedCubeTexture?I.image[0].mipmaps:I.mipmaps:null,He={shaderID:U,shaderType:y.type,shaderName:y.name,vertexShader:ee,fragmentShader:K,defines:y.defines,customVertexShaderID:j,customFragmentShaderID:ce,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:D,batching:We,batchingColor:We&&N._colorsTexture!==null,instancing:ye,instancingColor:ye&&N.instanceColor!==null,instancingMorph:ye&&N.morphTexture!==null,outputColorSpace:le===null?n.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ne,matcap:Ce,envMap:xe,envMapMode:xe&&I.mapping,envMapPMREM:Re,envMapMaxLod:Re?ge.length-1:null,envMapSize:Re?ge[0].width:null,aoMap:Xe,lightMap:Je,bumpMap:De,normalMap:Ee,displacementMap:yt,emissiveMap:vt,normalMapObjectSpace:Ee&&y.normalMapType===KS,normalMapTangentSpace:Ee&&y.normalMapType===Ca,packedNormalMap:Ee&&y.normalMapType===Ca&&Rb(y.normalMap.format),metalnessMap:ut,roughnessMap:je,anisotropy:Ut,anisotropyMap:Qe,clearcoat:Y,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:te,diffuseRoughness:zt,diffuseRoughnessMap:me,dispersion:lt,retroreflection:at,iridescence:Pe,iridescenceMap:pe,iridescenceThicknessMap:Me,sheen:Rt,sheenColorMap:Te,sheenRoughnessMap:ue,specularMap:fe,specularColorMap:ve,specularIntensityMap:W,transmission:Fe,transmissionMap:ae,thicknessMap:oe,gradientMap:be,opaque:y.transparent===!1&&y.blending===Co&&y.alphaToCoverage===!1,alphaMap:Se,alphaTest:q,alphaHash:ne,combine:y.combine,mapUv:Ne&&f(y.map.channel),aoMapUv:Xe&&f(y.aoMap.channel),lightMapUv:Je&&f(y.lightMap.channel),bumpMapUv:De&&f(y.bumpMap.channel),normalMapUv:Ee&&f(y.normalMap.channel),displacementMapUv:yt&&f(y.displacementMap.channel),emissiveMapUv:vt&&f(y.emissiveMap.channel),metalnessMapUv:ut&&f(y.metalnessMap.channel),roughnessMapUv:je&&f(y.roughnessMap.channel),anisotropyMapUv:Qe&&f(y.anisotropyMap.channel),clearcoatMapUv:F&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:pe&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:ue&&f(y.sheenRoughnessMap.channel),specularMapUv:fe&&f(y.specularMap.channel),specularColorMapUv:ve&&f(y.specularColorMap.channel),specularIntensityMapUv:W&&f(y.specularIntensityMap.channel),transmissionMapUv:ae&&f(y.transmissionMap.channel),thicknessMapUv:oe&&f(y.thicknessMap.channel),alphaMapUv:Se&&f(y.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Ee||Ut),vertexNormals:!!b.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!b.attributes.uv&&(Ne||Se),fog:!!H,useFog:y.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||b.attributes.normal===void 0&&Ee===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:de,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:V,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(G=>G.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Q,decodeVideoTexture:Ne&&y.map.isVideoTexture===!0&&xt.getTransfer(y.map.colorSpace)===Ct,decodeVideoTextureEmissive:vt&&y.emissiveMap.isVideoTexture===!0&&xt.getTransfer(y.emissiveMap.colorSpace)===Ct,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===sn,flipSided:y.side===Ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:he&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&y.extensions.multiDraw===!0||We)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function M(y){const S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)S.push(P),S.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(v(S,y),d(S,y),S.push(n.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function v(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function d(y,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function p(y){const S=m[y.type];let P;if(S){const T=$i[S];P=nl.clone(T.uniforms)}else P=y.uniforms;return P}function x(y,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new Eb(n,S,y,r),c.push(P),u.set(S,P)),P}function _(y){if(--y.usedTimes===0){const S=c.indexOf(y);c[S]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:p,acquireProgram:x,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:E}}function Pb(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Lb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function av(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ov(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(m){let f=0;return m.isInstancedMesh&&(f+=2),m.isSkinnedMesh&&(f+=1),f}function o(m,f,g,M,v,d){let p=n[e];return p===void 0?(p={id:m.id,object:m,geometry:f,material:g,materialVariant:a(m),groupOrder:M,renderOrder:m.renderOrder,z:v,group:d},n[e]=p):(p.id=m.id,p.object=m,p.geometry=f,p.material=g,p.materialVariant=a(m),p.groupOrder=M,p.renderOrder=m.renderOrder,p.z=v,p.group=d),e++,p}function l(m,f,g,M,v,d,p){p.reversedDepth===!0&&(v=-v);const x=o(m,f,g,M,v,d);g.transmission>0?i.push(x):g.transparent===!0?r.push(x):t.push(x)}function c(m,f,g,M,v,d){const p=o(m,f,g,M,v,d);g.transmission>0?i.unshift(p):g.transparent===!0?r.unshift(p):t.unshift(p)}function u(m,f){t.length>1&&t.sort(m||Lb),i.length>1&&i.sort(f||av),r.length>1&&r.sort(f||av)}function h(){for(let m=e,f=n.length;m<f;m++){const g=n[m];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function Ib(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new ov,n.set(i,[a])):r>=s.length?(a=new ov,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Nb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ve};break;case"SpotLight":t={position:new B,direction:new B,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function Db(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Ub=0;function zb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Fb(n){const e=new Nb,t=Db(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const r=new B,s=new Tt,a=new Tt;function o(c){let u=0,h=0,m=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,g=0,M=0,v=0,d=0,p=0,x=0,_=0,w=0,E=0,y=0,S=0,P=0,T=0;c.sort(zb);for(let L=0,H=c.length;L<H;L++){const b=c[L],z=b.color,O=b.intensity,I=b.distance;let U=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===Ts?U=b.shadow.map.texture:U=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)u+=z.r*O,h+=z.g*O,m+=z.b*O;else if(b.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(b.sh.coefficients[D],O);T++}else if(b.isSunLight){const D=e.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const X=b.shadow,R=t.get(b);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[g]=R,i.sunShadowMap[g]=U;const V=X.getViewportCount();for(let ee=0;ee<V;ee++)i.sunShadowMatrix[M+ee]=X.getMatrix(ee),i.sunShadowCascade[M+ee]=X._cascadeData[ee];M+=V,g++}i.sun[f]=D,f++}else if(b.isDirectionalLight){const D=e.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const X=b.shadow,R=t.get(b);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,i.directionalShadow[v]=R,i.directionalShadowMap[v]=U,i.directionalShadowMatrix[v]=b.shadow.matrix,w++}i.directional[v]=D,v++}else if(b.isSpotLight){const D=e.get(b);D.position.setFromMatrixPosition(b.matrixWorld),D.color.copy(z).multiplyScalar(O),D.distance=I,D.coneCos=Math.cos(b.angle),D.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),D.decay=b.decay,i.spot[p]=D;const X=b.shadow;if(b.map&&(i.spotLightMap[S]=b.map,S++,X.updateMatrices(b),b.castShadow&&P++),i.spotLightMatrix[p]=X.matrix,b.castShadow){const R=t.get(b);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,i.spotShadow[p]=R,i.spotShadowMap[p]=U,y++}p++}else if(b.isRectAreaLight){const D=e.get(b);D.color.copy(z).multiplyScalar(O),D.halfWidth.set(b.width*.5,0,0),D.halfHeight.set(0,b.height*.5,0),i.rectArea[x]=D,x++}else if(b.isPointLight){const D=e.get(b);if(D.color.copy(b.color).multiplyScalar(b.intensity),D.distance=b.distance,D.decay=b.decay,b.castShadow){const X=b.shadow,R=t.get(b);R.shadowIntensity=X.intensity,R.shadowBias=X.bias,R.shadowNormalBias=X.normalBias,R.shadowRadius=X.radius,R.shadowMapSize=X.mapSize,R.shadowCameraNear=X.camera.near,R.shadowCameraFar=X.camera.far,i.pointShadow[d]=R,i.pointShadowMap[d]=U,i.pointShadowMatrix[d]=b.shadow.matrix,E++}i.point[d]=D,d++}else if(b.isHemisphereLight){const D=e.get(b);D.skyColor.copy(b.color).multiplyScalar(O),D.groundColor.copy(b.groundColor).multiplyScalar(O),i.hemi[_]=D,_++}}x>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ke.LTC_FLOAT_1,i.rectAreaLTC2=ke.LTC_FLOAT_2):(i.rectAreaLTC1=ke.LTC_HALF_1,i.rectAreaLTC2=ke.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=m;const N=i.hash;(N.sunLength!==f||N.directionalLength!==v||N.pointLength!==d||N.spotLength!==p||N.rectAreaLength!==x||N.hemiLength!==_||N.numSunShadows!==g||N.numDirectionalShadows!==w||N.numPointShadows!==E||N.numSpotShadows!==y||N.numSpotMaps!==S||N.numLightProbes!==T)&&(i.sun.length=f,i.directional.length=v,i.spot.length=p,i.rectArea.length=x,i.point.length=d,i.hemi.length=_,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=T,N.sunLength=f,N.directionalLength=v,N.pointLength=d,N.spotLength=p,N.rectAreaLength=x,N.hemiLength=_,N.numSunShadows=g,N.numDirectionalShadows=w,N.numPointShadows=E,N.numSpotShadows=y,N.numSpotMaps=S,N.numLightProbes=T,i.version=Ub++)}function l(c,u){let h=0,m=0,f=0,g=0,M=0,v=0;const d=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const _=c[p];if(_.isSunLight){const w=i.sun[h];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(d),h++}else if(_.isDirectionalLight){const w=i.directional[m];w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),m++}else if(_.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(d),w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(d),g++}else if(_.isRectAreaLight){const w=i.rectArea[M];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(d),a.identity(),s.copy(_.matrixWorld),s.premultiply(d),a.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),M++}else if(_.isPointLight){const w=i.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(d),f++}else if(_.isHemisphereLight){const w=i.hemi[v];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(d),v++}}}return{setup:o,setupView:l,state:i}}function lv(n){const e=new Fb(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):t.push(h)}function o(h){i.push(h)}function l(){e.setup(t),r.sort((h,m)=>h.priority-m.priority||h.id-m.id)}function c(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ob(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new lv(n),e.set(r,[o])):s>=a.length?(o=new lv(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const kb=`void main() {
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
}`,Hb=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],Gb=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],cv=new Tt,ao=new B,lf=new B;function Vb(n,e,t){let i=new tl;const r=new Ae,s=new Ae,a=new Ht,o=new t2,l=new n2,c={},u=t.maxTextureSize,h={[Es]:Ln,[Ln]:Es,[sn]:sn},m=new yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:kb,fragmentShader:Bb}),f=m.clone();f.defines.HORIZONTAL_PASS=1;const g=new At;g.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new ft(g,m),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kc;let d=this.type;this.render=function(E,y,S){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||E.length===0)return;this.type===Jx&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kc);const P=n.getRenderTarget(),T=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),L=n.state;L.setBlending(xs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const H=d!==this.type;H&&y.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(z=>z.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,z=E.length;b<z;b++){const O=E[b],I=O.shadow;if(I===void 0){nt("WebGLShadowMap:",O,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const U=I.getFrameExtents();r.multiply(U),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/U.x),r.x=s.x*U.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/U.y),r.y=s.y*U.y,I.mapSize.y=s.y));const D=n.state.buffers.depth.getReversed();if(I.camera._reversedDepth=D,I.map===null||H===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===go){if(O.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new Gn(r.x,r.y,{format:Ts,type:Hn,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),I.map.texture.name=O.name+".shadowMap",I.map.depthTexture=new Pa(r.x,r.y,Ui),I.map.depthTexture.name=O.name+".shadowMapDepth",I.map.depthTexture.format=Kr,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=xn,I.map.depthTexture.magFilter=xn}else O.isPointLight?(I.map=new F0(r.x),I.map.depthTexture=new by(r.x,ji)):(I.map=new Gn(r.x,r.y),I.map.depthTexture=new Pa(r.x,r.y,ji)),I.map.depthTexture.name=O.name+".shadowMap",I.map.depthTexture.format=Kr,this.type===kc?(I.map.depthTexture.compareFunction=D?ly:oy,I.map.depthTexture.minFilter=Zn,I.map.depthTexture.magFilter=Zn):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=xn,I.map.depthTexture.magFilter=xn);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==r.x||I.map.height!==r.y)&&I.map.setSize(r.x,r.y);const X=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();O.isPointLight!==!0&&I.updateMatrices(O,S);const R=I.camera.layers.mask&4294967294?I.camera.layers:S.layers;for(let V=0;V<X;V++){const ee=I.getCamera(V);if(O.isPointLight){const K=I.camera,j=I.matrix,ce=O.distance||K.far;ce!==K.far&&(K.far=ce,K.updateProjectionMatrix()),ao.setFromMatrixPosition(O.matrixWorld),K.position.copy(ao),lf.copy(K.position),lf.add(Hb[V]),K.up.copy(Gb[V]),K.lookAt(lf),K.updateMatrixWorld(),j.makeTranslation(-ao.x,-ao.y,-ao.z),cv.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),I._frustum.setFromProjectionMatrix(cv,K.coordinateSystem,K.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)n.setRenderTarget(I.map,V),n.clear();else{V===0&&(n.setRenderTarget(I.map),n.clear());const K=I.getViewport(V);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),L.viewport(a)}i=I.getFrustum(V),_(y,S,ee,O,R,this.type)}I.isPointLightShadow!==!0&&this.type===go&&p(I,S),I.needsUpdate=!1}d=this.type,v.needsUpdate=!1,n.setRenderTarget(P,T,N)};function p(E,y){const S=e.update(M);m.defines.VSM_SAMPLES!==E.blurSamples&&(m.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,m.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Gn(r.x,r.y,{format:Ts,type:Hn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),m.uniforms.shadow_pass.value=E.map.depthTexture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,S,m,M,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,S,f,M,null)}function x(E,y,S,P){let T=null;const N=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(N!==void 0)T=N;else if(T=S.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const L=T.uuid,H=y.uuid;let b=c[L];b===void 0&&(b={},c[L]=b);let z=b[H];z===void 0&&(z=T.clone(),b[H]=z,y.addEventListener("dispose",w)),T=z}if(T.visible=y.visible,T.wireframe=y.wireframe,P===go?T.side=y.shadowSide!==null?y.shadowSide:y.side:T.side=y.shadowSide!==null?y.shadowSide:h[y.side],T.alphaMap=y.alphaMap,T.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,T.map=y.map,T.clipShadows=y.clipShadows,T.clippingPlanes=y.clippingPlanes,T.clipIntersection=y.clipIntersection,T.displacementMap=y.displacementMap,T.displacementScale=y.displacementScale,T.displacementBias=y.displacementBias,T.wireframeLinewidth=y.wireframeLinewidth,T.linewidth=y.linewidth,S.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=n.properties.get(T);L.light=S}return T}function _(E,y,S,P,T,N){if(E.visible===!1)return;if(E.layers.test(T)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&N===go)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const b=e.update(E),z=E.material;if(Array.isArray(z)){const O=b.groups;for(let I=0,U=O.length;I<U;I++){const D=O[I],X=z[D.materialIndex];if(X&&X.visible){const R=x(E,X,P,N);E.onBeforeShadow(n,E,y,S,b,R,D),n.renderBufferDirect(S,null,b,R,E,D),E.onAfterShadow(n,E,y,S,b,R,D)}}}else if(z.visible){const O=x(E,z,P,N);E.onBeforeShadow(n,E,y,S,b,O,null),n.renderBufferDirect(S,null,b,O,E,null),E.onAfterShadow(n,E,y,S,b,O,null)}}const H=E.children;for(let b=0,z=H.length;b<z;b++)_(H[b],y,S,P,T,N)}function w(E){E.target.removeEventListener("dispose",w);for(const S in c){const P=c[S],T=E.target.uuid;T in P&&(P[T].dispose(),delete P[T])}}}function Wb(n,e){function t(){let W=!1;const ae=new Ht;let oe=null;const be=new Ht(0,0,0,0);return{setMask:function(Se){oe!==Se&&!W&&(n.colorMask(Se,Se,Se,Se),oe=Se)},setLocked:function(Se){W=Se},setClear:function(Se,q,ne,he,Q){Q===!0&&(Se*=he,q*=he,ne*=he),ae.set(Se,q,ne,he),be.equals(ae)===!1&&(n.clearColor(Se,q,ne,he),be.copy(ae))},reset:function(){W=!1,oe=null,be.set(-1,0,0,0)}}}function i(){let W=!1,ae=!1,oe=null,be=null,Se=null;return{setReversed:function(q){if(ae!==q){const ne=e.get("EXT_clip_control");q?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),ae=q;const he=Se;Se=null,this.setClear(he)}},getReversed:function(){return ae},setTest:function(q){q?de(n.DEPTH_TEST):ye(n.DEPTH_TEST)},setMask:function(q){oe!==q&&!W&&(n.depthMask(q),oe=q)},setFunc:function(q){if(ae&&(q=sw[q]),be!==q){switch(q){case wd:n.depthFunc(n.NEVER);break;case Ed:n.depthFunc(n.ALWAYS);break;case Td:n.depthFunc(n.LESS);break;case Zo:n.depthFunc(n.LEQUAL);break;case bd:n.depthFunc(n.EQUAL);break;case Ad:n.depthFunc(n.GEQUAL);break;case Rd:n.depthFunc(n.GREATER);break;case Cd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=q}},setLocked:function(q){W=q},setClear:function(q){Se!==q&&(Se=q,ae&&(q=1-q),n.clearDepth(q))},reset:function(){W=!1,oe=null,be=null,Se=null,ae=!1}}}function r(){let W=!1,ae=null,oe=null,be=null,Se=null,q=null,ne=null,he=null,Q=null;return{setTest:function(ge){W||(ge?de(n.STENCIL_TEST):ye(n.STENCIL_TEST))},setMask:function(ge){ae!==ge&&!W&&(n.stencilMask(ge),ae=ge)},setFunc:function(ge,He,G){(oe!==ge||be!==He||Se!==G)&&(n.stencilFunc(ge,He,G),oe=ge,be=He,Se=G)},setOp:function(ge,He,G){(q!==ge||ne!==He||he!==G)&&(n.stencilOp(ge,He,G),q=ge,ne=He,he=G)},setLocked:function(ge){W=ge},setClear:function(ge){Q!==ge&&(n.clearStencil(ge),Q=ge)},reset:function(){W=!1,ae=null,oe=null,be=null,Se=null,q=null,ne=null,he=null,Q=null}}}const s=new t,a=new i,o=new r;let l={};const c=new WeakMap;let u={},h={},m={},f=new WeakMap,g=[],M=null,v=!1,d=null,p=null,x=null,_=null,w=null,E=null,y=null,S=new Ve(0,0,0),P=0,T=!1,N=null,L=null,H=null,b=null,z=null;const O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,U=0;const D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(D)[1]),I=U>=1):D.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),I=U>=2);let X=null,R={};const V=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),K=new Ht().fromArray(V),j=new Ht().fromArray(ee);function ce(W,ae,oe,be){const Se=new Uint8Array(4),q=n.createTexture();n.bindTexture(W,q),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ne=0;ne<oe;ne++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(ae+ne,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return q}const le={};le[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),le[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),le[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(Zo),De(!1),Ee(tg),de(n.CULL_FACE),Xe(xs);function de(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function ye(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function We(W,ae){return m[W]!==ae?(n.bindFramebuffer(W,ae),m[W]=ae,W===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=ae),W===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function Ne(W,ae){let oe=g,be=!1;if(W){oe=f.get(ae),oe===void 0&&(oe=[],f.set(ae,oe));const Se=W.textures;if(oe.length!==Se.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let q=0,ne=Se.length;q<ne;q++)oe[q]=n.COLOR_ATTACHMENT0+q;oe.length=Se.length,be=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,be=!0);be&&n.drawBuffers(oe)}function Ce(W){return M!==W?(n.useProgram(W),M=W,!0):!1}const xe={[js]:n.FUNC_ADD,[RS]:n.FUNC_SUBTRACT,[CS]:n.FUNC_REVERSE_SUBTRACT};xe[PS]=n.MIN,xe[LS]=n.MAX;const Re={[IS]:n.ZERO,[NS]:n.ONE,[DS]:n.SRC_COLOR,[Qx]:n.SRC_ALPHA,[BS]:n.SRC_ALPHA_SATURATE,[OS]:n.DST_COLOR,[zS]:n.DST_ALPHA,[US]:n.ONE_MINUS_SRC_COLOR,[jx]:n.ONE_MINUS_SRC_ALPHA,[kS]:n.ONE_MINUS_DST_COLOR,[FS]:n.ONE_MINUS_DST_ALPHA,[HS]:n.CONSTANT_COLOR,[GS]:n.ONE_MINUS_CONSTANT_COLOR,[VS]:n.CONSTANT_ALPHA,[WS]:n.ONE_MINUS_CONSTANT_ALPHA};function Xe(W,ae,oe,be,Se,q,ne,he,Q,ge){if(W===xs){v===!0&&(ye(n.BLEND),v=!1);return}if(v===!1&&(de(n.BLEND),v=!0),W!==AS){if(W!==d||ge!==T){if((p!==js||w!==js)&&(n.blendEquation(n.FUNC_ADD),p=js,w=js),ge)switch(W){case Co:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFunc(n.ONE,n.ONE);break;case ng:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ig:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:wt("WebGLState: Invalid blending: ",W);break}else switch(W){case Co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ti:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ng:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ig:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",W);break}x=null,_=null,E=null,y=null,S.set(0,0,0),P=0,d=W,T=ge}return}Se=Se||ae,q=q||oe,ne=ne||be,(ae!==p||Se!==w)&&(n.blendEquationSeparate(xe[ae],xe[Se]),p=ae,w=Se),(oe!==x||be!==_||q!==E||ne!==y)&&(n.blendFuncSeparate(Re[oe],Re[be],Re[q],Re[ne]),x=oe,_=be,E=q,y=ne),(he.equals(S)===!1||Q!==P)&&(n.blendColor(he.r,he.g,he.b,Q),S.copy(he),P=Q),d=W,T=!1}function Je(W,ae){W.side===sn?ye(n.CULL_FACE):de(n.CULL_FACE);let oe=W.side===Ln;ae&&(oe=!oe),De(oe),W.blending===Co&&W.transparent===!1?Xe(xs):Xe(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);const be=W.stencilWrite;o.setTest(be),be&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),vt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function De(W){N!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),N=W)}function Ee(W){W!==TS?(de(n.CULL_FACE),W!==L&&(W===tg?n.cullFace(n.BACK):W===bS?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ye(n.CULL_FACE),L=W}function yt(W){W!==H&&(I&&n.lineWidth(W),H=W)}function vt(W,ae,oe){W?(de(n.POLYGON_OFFSET_FILL),(b!==ae||z!==oe)&&(b=ae,z=oe,a.getReversed()&&(ae=-ae,oe=-oe),n.polygonOffset(ae,oe))):ye(n.POLYGON_OFFSET_FILL)}function ut(W){W?de(n.SCISSOR_TEST):ye(n.SCISSOR_TEST)}function je(W){W===void 0&&(W=n.TEXTURE0+O-1),X!==W&&(n.activeTexture(W),X=W)}function Ut(W,ae,oe){oe===void 0&&(X===null?oe=n.TEXTURE0+O-1:oe=X);let be=R[oe];be===void 0&&(be={type:void 0,texture:void 0},R[oe]=be),(be.type!==W||be.texture!==ae)&&(X!==oe&&(n.activeTexture(oe),X=oe),n.bindTexture(W,ae||le[W]),be.type=W,be.texture=ae)}function Y(){const W=R[X];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function zt(){try{n.compressedTexImage2D(...arguments)}catch(W){wt("WebGLState:",W)}}function lt(){try{n.compressedTexImage3D(...arguments)}catch(W){wt("WebGLState:",W)}}function at(){try{n.texSubImage2D(...arguments)}catch(W){wt("WebGLState:",W)}}function Pe(){try{n.texSubImage3D(...arguments)}catch(W){wt("WebGLState:",W)}}function Rt(){try{n.compressedTexSubImage2D(...arguments)}catch(W){wt("WebGLState:",W)}}function Fe(){try{n.compressedTexSubImage3D(...arguments)}catch(W){wt("WebGLState:",W)}}function Qe(){try{n.texStorage2D(...arguments)}catch(W){wt("WebGLState:",W)}}function F(){try{n.texStorage3D(...arguments)}catch(W){wt("WebGLState:",W)}}function A(){try{n.texImage2D(...arguments)}catch(W){wt("WebGLState:",W)}}function te(){try{n.texImage3D(...arguments)}catch(W){wt("WebGLState:",W)}}function me(W){return h[W]!==void 0?h[W]:n.getParameter(W)}function pe(W,ae){h[W]!==ae&&(n.pixelStorei(W,ae),h[W]=ae)}function Me(W){K.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),K.copy(W))}function Te(W){j.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),j.copy(W))}function ue(W,ae){let oe=c.get(ae);oe===void 0&&(oe=new WeakMap,c.set(ae,oe));let be=oe.get(W);be===void 0&&(be=n.getUniformBlockIndex(ae,W.name),n.uniformBlockBinding(ae,be,be),oe.set(W,be))}function fe(W,ae,oe){const Se=c.get(ae).get(W);l[Se]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,oe),l[Se]=oe)}function ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},X=null,R={},m={},l={},f=new WeakMap,g=[],M=null,v=!1,d=null,p=null,x=null,_=null,w=null,E=null,y=null,S=new Ve(0,0,0),P=0,T=!1,N=null,L=null,H=null,b=null,z=null,K.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:de,disable:ye,bindFramebuffer:We,drawBuffers:Ne,useProgram:Ce,setBlending:Xe,setMaterial:Je,setFlipSided:De,setCullFace:Ee,setLineWidth:yt,setPolygonOffset:vt,setScissorTest:ut,activeTexture:je,bindTexture:Ut,unbindTexture:Y,compressedTexImage2D:zt,compressedTexImage3D:lt,texImage2D:A,texImage3D:te,pixelStorei:pe,getParameter:me,updateUBOMapping:ue,uniformBlockBinding:fe,texStorage2D:Qe,texStorage3D:F,texSubImage2D:at,texSubImage3D:Pe,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Fe,scissor:Me,viewport:Te,reset:ve}}function Xb(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ae,u=new WeakMap,h=new Set;let m;const f=new WeakMap,g=new Set,M=new FinalizationRegistry(F=>g.delete(F));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(F,A){return v?new OffscreenCanvas(F,A):Su("canvas")}function p(F,A,te){let me=1;const pe=Qe(F);if((pe.width>te||pe.height>te)&&(me=te/Math.max(pe.width,pe.height)),me<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Me=Math.floor(me*pe.width),Te=Math.floor(me*pe.height);m===void 0&&(m=d(Me,Te));const ue=A?d(Me,Te):m;return ue.width=Me,ue.height=Te,ue.getContext("2d").drawImage(F,0,0,Me,Te),nt("WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+Me+"x"+Te+")."),ue}else return"data"in F&&nt("WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),F;return F}function x(F){return F.generateMipmaps}function _(F){n.generateMipmap(F)}function w(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(F,A,te,me,pe,Me=!1){if(F!==null){if(n[F]!==void 0)return n[F];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Te;me&&(Te=e.get("EXT_texture_norm16"),Te||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ue=A;if(A===n.RED&&(te===n.FLOAT&&(ue=n.R32F),te===n.HALF_FLOAT&&(ue=n.R16F),te===n.UNSIGNED_BYTE&&(ue=n.R8),te===n.UNSIGNED_SHORT&&Te&&(ue=Te.R16_EXT),te===n.SHORT&&Te&&(ue=Te.R16_SNORM_EXT)),A===n.RED_INTEGER&&(te===n.UNSIGNED_BYTE&&(ue=n.R8UI),te===n.UNSIGNED_SHORT&&(ue=n.R16UI),te===n.UNSIGNED_INT&&(ue=n.R32UI),te===n.BYTE&&(ue=n.R8I),te===n.SHORT&&(ue=n.R16I),te===n.INT&&(ue=n.R32I)),A===n.RG&&(te===n.FLOAT&&(ue=n.RG32F),te===n.HALF_FLOAT&&(ue=n.RG16F),te===n.UNSIGNED_BYTE&&(ue=n.RG8),te===n.UNSIGNED_SHORT&&Te&&(ue=Te.RG16_EXT),te===n.SHORT&&Te&&(ue=Te.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(te===n.UNSIGNED_BYTE&&(ue=n.RG8UI),te===n.UNSIGNED_SHORT&&(ue=n.RG16UI),te===n.UNSIGNED_INT&&(ue=n.RG32UI),te===n.BYTE&&(ue=n.RG8I),te===n.SHORT&&(ue=n.RG16I),te===n.INT&&(ue=n.RG32I)),A===n.RGB_INTEGER&&(te===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),te===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),te===n.UNSIGNED_INT&&(ue=n.RGB32UI),te===n.BYTE&&(ue=n.RGB8I),te===n.SHORT&&(ue=n.RGB16I),te===n.INT&&(ue=n.RGB32I)),A===n.RGBA_INTEGER&&(te===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),te===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),te===n.UNSIGNED_INT&&(ue=n.RGBA32UI),te===n.BYTE&&(ue=n.RGBA8I),te===n.SHORT&&(ue=n.RGBA16I),te===n.INT&&(ue=n.RGBA32I)),A===n.RGB&&(te===n.UNSIGNED_SHORT&&Te&&(ue=Te.RGB16_EXT),te===n.SHORT&&Te&&(ue=Te.RGB16_SNORM_EXT),te===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),te===n.UNSIGNED_INT_10F_11F_11F_REV&&(ue=n.R11F_G11F_B10F)),A===n.RGBA){const fe=Me?Mu:xt.getTransfer(pe);te===n.FLOAT&&(ue=n.RGBA32F),te===n.HALF_FLOAT&&(ue=n.RGBA16F),te===n.UNSIGNED_BYTE&&(ue=fe===Ct?n.SRGB8_ALPHA8:n.RGBA8),te===n.UNSIGNED_SHORT&&Te&&(ue=Te.RGBA16_EXT),te===n.SHORT&&Te&&(ue=Te.RGBA16_SNORM_EXT),te===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),te===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function y(F,A){let te;return F?A===null||A===ji||A===Ra?te=n.DEPTH24_STENCIL8:A===Ui?te=n.DEPTH32F_STENCIL8:A===jo&&(te=n.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ji||A===Ra?te=n.DEPTH_COMPONENT24:A===Ui?te=n.DEPTH_COMPONENT32F:A===jo&&(te=n.DEPTH_COMPONENT16),te}function S(F,A){return x(F)===!0||F.isFramebufferTexture&&F.minFilter!==xn&&F.minFilter!==Zn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function P(F){const A=new WeakRef(F);i.get(F).__ref=A,g.add(A),M.register(F,A,A)}function T(F){const A=i.get(F).__ref;A!==void 0&&(g.delete(A),M.unregister(A))}function N(F){H(F.target)}function L(F){b(F.target)}function H(F){F.removeEventListener("dispose",N),T(F),O(F),F.isVideoTexture&&u.delete(F),F.isHTMLTexture&&h.delete(F)}function b(F){F.removeEventListener("dispose",L),T(F),U(F)}function z(){for(const F of g){const A=F.deref();A!==void 0&&(A.isRenderTarget===!0?b(A):H(A))}g.clear(),h.clear()}function O(F){const A=i.get(F);if(A.__webglInit===void 0)return;const te=F.source,me=f.get(te);if(me){const pe=me[A.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&I(F),Object.keys(me).length===0&&f.delete(te)}i.remove(F)}function I(F){const A=i.get(F);n.deleteTexture(A.__webglTexture);const te=F.source,me=f.get(te);delete me[A.__cacheKey],a.memory.textures--}function U(F){const A=i.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();const te=F.depthTexture;if(te&&te.renderTarget===F&&H(te),F.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(A.__webglFramebuffer[pe]))for(let Me=0;Me<A.__webglFramebuffer[pe].length;Me++)n.deleteFramebuffer(A.__webglFramebuffer[pe][Me]);else n.deleteFramebuffer(A.__webglFramebuffer[pe]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[pe])}else{if(Array.isArray(A.__webglFramebuffer))for(let pe=0;pe<A.__webglFramebuffer.length;pe++)n.deleteFramebuffer(A.__webglFramebuffer[pe]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let pe=0;pe<A.__webglColorRenderbuffer.length;pe++)A.__webglColorRenderbuffer[pe]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[pe]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const me=F.textures;for(let pe=0,Me=me.length;pe<Me;pe++){const Te=i.get(me[pe]);Te.__webglTexture&&(n.deleteTexture(Te.__webglTexture),a.memory.textures--),i.remove(me[pe])}i.remove(F)}let D=0;function X(){D=0}function R(){return D}function V(F){D=F}function ee(){const F=D;return F>=r.maxTextures&&nt("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+r.maxTextures),D+=1,F}function K(F){const A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function j(F,A){const te=i.get(F);if(F.isVideoTexture&&Rt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&te.__version!==F.version){const me=F.image;if(me===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{Je(te,F,A);return}}else F.isExternalTexture&&(te.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,te.__webglTexture,n.TEXTURE0+A)}function ce(F,A){const te=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&te.__version!==F.version){Je(te,F,A);return}else F.isExternalTexture&&(te.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,te.__webglTexture,n.TEXTURE0+A)}function le(F,A){const te=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&te.__version!==F.version){Je(te,F,A);return}t.bindTexture(n.TEXTURE_3D,te.__webglTexture,n.TEXTURE0+A)}function de(F,A){const te=i.get(F);if(F.version>0&&te.__version!==F.version){De(te,F,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture,n.TEXTURE0+A)}const ye={[Qo]:n.REPEAT,[ur]:n.CLAMP_TO_EDGE,[Pd]:n.MIRRORED_REPEAT},We={[xn]:n.NEAREST,[YS]:n.NEAREST_MIPMAP_NEAREST,[Dl]:n.NEAREST_MIPMAP_LINEAR,[Zn]:n.LINEAR,[Ph]:n.LINEAR_MIPMAP_NEAREST,[zr]:n.LINEAR_MIPMAP_LINEAR},Ne={[JS]:n.NEVER,[cy]:n.ALWAYS,[QS]:n.LESS,[oy]:n.LEQUAL,[jS]:n.EQUAL,[ly]:n.GEQUAL,[ew]:n.GREATER,[tw]:n.NOTEQUAL};function Ce(F,A){if(A.type===Ui&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Zn||A.magFilter===Ph||A.magFilter===Dl||A.magFilter===zr||A.minFilter===Zn||A.minFilter===Ph||A.minFilter===Dl||A.minFilter===zr)&&nt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,ye[A.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,ye[A.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,ye[A.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,We[A.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,We[A.minFilter]),A.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Ne[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===xn||A.minFilter!==Dl&&A.minFilter!==zr||A.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function xe(F,A){let te=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",N),P(A));const me=A.source;let pe=f.get(me);pe===void 0&&(pe={},f.set(me,pe));const Me=K(A);if(Me!==F.__cacheKey){pe[Me]===void 0&&(pe[Me]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,te=!0),pe[Me].usedTimes++;const Te=pe[F.__cacheKey];Te!==void 0&&(pe[F.__cacheKey].usedTimes--,Te.usedTimes===0&&I(A)),F.__cacheKey=Me,F.__webglTexture=pe[Me].texture}return te}function Re(F,A,te){return Math.floor(Math.floor(F/te)/A)}function Xe(F,A,te,me){const Me=F.updateRanges;if(Me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,te,me,A.data);else{Me.sort((W,ae)=>W.start-ae.start);let Te=0;for(let W=1;W<Me.length;W++){const ae=Me[Te],oe=Me[W],be=ae.start+ae.count,Se=Re(oe.start,A.width,4),q=Re(ae.start,A.width,4);oe.start<=be+1&&Se===q&&Re(oe.start+oe.count-1,A.width,4)===Se?ae.count=Math.max(ae.count,oe.start+oe.count-ae.start):(++Te,Me[Te]=oe)}Me.length=Te+1;const ue=t.getParameter(n.UNPACK_ROW_LENGTH),fe=t.getParameter(n.UNPACK_SKIP_PIXELS),ve=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let W=0,ae=Me.length;W<ae;W++){const oe=Me[W],be=Math.floor(oe.start/4),Se=Math.ceil(oe.count/4),q=be%A.width,ne=Math.floor(be/A.width),he=Se,Q=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,q),t.pixelStorei(n.UNPACK_SKIP_ROWS,ne),t.texSubImage2D(n.TEXTURE_2D,0,q,ne,he,Q,te,me,A.data)}F.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ue),t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ve)}}function Je(F,A,te){let me=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=n.TEXTURE_3D);const pe=xe(F,A),Me=A.source;t.bindTexture(me,F.__webglTexture,n.TEXTURE0+te);const Te=i.get(Me);if(Me.version!==Te.__version||pe===!0){if(t.activeTexture(n.TEXTURE0+te),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const Q=xt.getPrimaries(xt.workingColorSpace),ge=A.colorSpace===Nr?null:xt.getPrimaries(A.colorSpace),He=A.colorSpace===Nr||Q===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let fe=p(A.image,!1,r.maxTextureSize);fe=Fe(A,fe);const ve=s.convert(A.format,A.colorSpace),W=s.convert(A.type);let ae=E(A.internalFormat,ve,W,A.normalized,A.colorSpace,A.isVideoTexture);Ce(me,A);let oe;const be=A.mipmaps,Se=A.isVideoTexture!==!0,q=Te.__version===void 0||pe===!0,ne=Me.dataReady,he=S(A,fe);if(A.isDepthTexture)ae=y(A.format===Fr,A.type),q&&(Se?t.texStorage2D(n.TEXTURE_2D,1,ae,fe.width,fe.height):t.texImage2D(n.TEXTURE_2D,0,ae,fe.width,fe.height,0,ve,W,null));else if(A.isDataTexture)if(be.length>0){Se&&q&&t.texStorage2D(n.TEXTURE_2D,he,ae,be[0].width,be[0].height);for(let Q=0,ge=be.length;Q<ge;Q++)oe=be[Q],Se?ne&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,oe.width,oe.height,ve,W,oe.data):t.texImage2D(n.TEXTURE_2D,Q,ae,oe.width,oe.height,0,ve,W,oe.data);A.generateMipmaps=!1}else Se?(q&&t.texStorage2D(n.TEXTURE_2D,he,ae,fe.width,fe.height),ne&&Xe(A,fe,ve,W)):t.texImage2D(n.TEXTURE_2D,0,ae,fe.width,fe.height,0,ve,W,fe.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Se&&q&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,ae,be[0].width,be[0].height,fe.depth);for(let Q=0,ge=be.length;Q<ge;Q++)if(oe=be[Q],A.format!==Zi)if(ve!==null)if(Se){if(ne)if(A.layerUpdates.size>0){const He=Gg(oe.width,oe.height,A.format,A.type);for(const G of A.layerUpdates){const rt=oe.data.subarray(G*He/oe.data.BYTES_PER_ELEMENT,(G+1)*He/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,G,oe.width,oe.height,1,ve,rt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,oe.width,oe.height,fe.depth,ve,oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Q,ae,oe.width,oe.height,fe.depth,0,oe.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Se?ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Q,0,0,0,oe.width,oe.height,fe.depth,ve,W,oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Q,ae,oe.width,oe.height,fe.depth,0,ve,W,oe.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Se&&q&&t.texStorage2D(n.TEXTURE_2D,he,ae,be[0].width,be[0].height);for(let Q=0,ge=be.length;Q<ge;Q++)oe=be[Q],A.format!==Zi?ve!==null?Se?ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,Q,0,0,oe.width,oe.height,ve,oe.data):t.compressedTexImage2D(n.TEXTURE_2D,Q,ae,oe.width,oe.height,0,oe.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Se?ne&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,oe.width,oe.height,ve,W,oe.data):t.texImage2D(n.TEXTURE_2D,Q,ae,oe.width,oe.height,0,ve,W,oe.data)}else if(A.isDataArrayTexture)if(Se){if(q&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,ae,fe.width,fe.height,fe.depth),ne)if(A.layerUpdates.size>0){const Q=Gg(fe.width,fe.height,A.format,A.type);for(const ge of A.layerUpdates){const He=fe.data.subarray(ge*Q/fe.data.BYTES_PER_ELEMENT,(ge+1)*Q/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,fe.width,fe.height,1,ve,W,He)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,ve,W,fe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ae,fe.width,fe.height,fe.depth,0,ve,W,fe.data);else if(A.isData3DTexture)Se?(q&&t.texStorage3D(n.TEXTURE_3D,he,ae,fe.width,fe.height,fe.depth),ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,ve,W,fe.data)):t.texImage3D(n.TEXTURE_3D,0,ae,fe.width,fe.height,fe.depth,0,ve,W,fe.data);else if(A.isFramebufferTexture){if(q)if(Se)t.texStorage2D(n.TEXTURE_2D,he,ae,fe.width,fe.height);else{let Q=fe.width,ge=fe.height;for(let He=0;He<he;He++)t.texImage2D(n.TEXTURE_2D,He,ae,Q,ge,0,ve,W,null),Q>>=1,ge>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in n){const Q=n.canvas;if(Q.hasAttribute("layoutsubtree")||Q.setAttribute("layoutsubtree","true"),fe.parentNode!==Q){Q.appendChild(fe),h.add(A),Q.onpaint=ge=>{const He=ge.changedElements;for(const G of h)He.includes(G.image)&&(G.needsUpdate=!0)},Q.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,fe);else{const He=n.RGBA,G=n.RGBA,rt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,G,rt,fe)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(Se&&q){const Q=Qe(be[0]);t.texStorage2D(n.TEXTURE_2D,he,ae,Q.width,Q.height)}for(let Q=0,ge=be.length;Q<ge;Q++)oe=be[Q],Se?ne&&t.texSubImage2D(n.TEXTURE_2D,Q,0,0,ve,W,oe):t.texImage2D(n.TEXTURE_2D,Q,ae,ve,W,oe);A.generateMipmaps=!1}else if(Se){if(q){const Q=Qe(fe);t.texStorage2D(n.TEXTURE_2D,he,ae,Q.width,Q.height)}ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ve,W,fe)}else t.texImage2D(n.TEXTURE_2D,0,ae,ve,W,fe);x(A)&&A.mipmapsAutoUpdate===!0&&_(me),Te.__version=Me.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function De(F,A,te){if(A.image.length!==6)return;const me=xe(F,A),pe=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+te);const Me=i.get(pe);if(pe.version!==Me.__version||me===!0){t.activeTexture(n.TEXTURE0+te);const Te=xt.getPrimaries(xt.workingColorSpace),ue=A.colorSpace===Nr?null:xt.getPrimaries(A.colorSpace),fe=A.colorSpace===Nr||Te===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const ve=A.isCompressedTexture||A.image[0].isCompressedTexture,W=A.image[0]&&A.image[0].isDataTexture,ae=[];for(let G=0;G<6;G++)!ve&&!W?ae[G]=p(A.image[G],!0,r.maxCubemapSize):ae[G]=W?A.image[G].image:A.image[G],ae[G]=Fe(A,ae[G]);const oe=ae[0],be=s.convert(A.format,A.colorSpace),Se=s.convert(A.type);let q=E(A.internalFormat,be,Se,A.normalized,A.colorSpace);const ne=A.isVideoTexture!==!0,he=Me.__version===void 0||me===!0,Q=pe.dataReady;let ge=S(A,oe);Ce(n.TEXTURE_CUBE_MAP,A);let He;if(A.isDepthTexture){if(q=y(A.format===Fr,A.type),he)if(ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,q,oe.width,oe.height);else for(let G=0;G<6;G++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,q,oe.width,oe.height,0,be,Se,null)}else if(ve){ne&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,q,oe.width,oe.height);for(let G=0;G<6;G++){He=ae[G].mipmaps;for(let rt=0;rt<He.length;rt++){const Lt=He[rt];A.format!==Zi?be!==null?ne?Q&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,rt,0,0,Lt.width,Lt.height,be,Lt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,rt,q,Lt.width,Lt.height,0,Lt.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,rt,0,0,Lt.width,Lt.height,be,Se,Lt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,rt,q,Lt.width,Lt.height,0,be,Se,Lt.data)}}}else{if(He=A.mipmaps,ne&&he){He.length>0&&ge++;const G=Qe(ae[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,q,G.width,G.height)}for(let G=0;G<6;G++)if(W){ne?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,ae[G].width,ae[G].height,be,Se,ae[G].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,q,ae[G].width,ae[G].height,0,be,Se,ae[G].data);for(let rt=0;rt<He.length;rt++){const It=He[rt].image[G].image;ne?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,rt+1,0,0,It.width,It.height,be,Se,It.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,rt+1,q,It.width,It.height,0,be,Se,It.data)}}else{ne?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,be,Se,ae[G]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,q,be,Se,ae[G]);for(let rt=0;rt<He.length;rt++){const Lt=He[rt];ne?Q&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,rt+1,0,0,be,Se,Lt.image[G]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+G,rt+1,q,be,Se,Lt.image[G])}}}x(A)&&A.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),Me.__version=pe.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function Ee(F,A,te,me,pe,Me){const Te=s.convert(te.format,te.colorSpace),ue=s.convert(te.type),fe=E(te.internalFormat,Te,ue,te.normalized,te.colorSpace),ve=i.get(A),W=i.get(te);if(W.__renderTarget=A,!ve.__hasExternalTextures){const ae=Math.max(1,A.width>>Me),oe=Math.max(1,A.height>>Me);pe===n.TEXTURE_3D||pe===n.TEXTURE_2D_ARRAY?t.texImage3D(pe,Me,fe,ae,oe,A.depth,0,Te,ue,null):t.texImage2D(pe,Me,fe,ae,oe,0,Te,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),Pe(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,me,pe,W.__webglTexture,0,at(A)):(pe===n.TEXTURE_2D||pe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,me,pe,W.__webglTexture,Me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(F,A,te){if(n.bindRenderbuffer(n.RENDERBUFFER,F),A.depthBuffer){const me=A.depthTexture,pe=me&&me.isDepthTexture?me.type:null,Me=y(A.stencilBuffer,pe),Te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Pe(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(A),Me,A.width,A.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(A),Me,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Me,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Te,n.RENDERBUFFER,F)}else{const me=A.textures;for(let pe=0;pe<me.length;pe++){const Me=me[pe],Te=s.convert(Me.format,Me.colorSpace),ue=s.convert(Me.type),fe=E(Me.internalFormat,Te,ue,Me.normalized,Me.colorSpace);Pe(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(A),fe,A.width,A.height):te?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(A),fe,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,fe,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function vt(F,A,te){const me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const pe=i.get(A.depthTexture);pe.__renderTarget=A;const Me=me?A.depthTexture.image[0]:A.depthTexture.image;(!pe.__webglTexture||Me.width!==A.width||Me.height!==A.height)&&(Me.width=A.width,Me.height=A.height,A.depthTexture.needsUpdate=!0),me?de(A.depthTexture,0):j(A.depthTexture,0);const Te=pe.__webglTexture,ue=at(A),fe=me?n.TEXTURE_CUBE_MAP_POSITIVE_X+te:n.TEXTURE_2D,ve=A.depthTexture.format===Fr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Kr)Pe(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,fe,Te,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,ve,fe,Te,0);else if(A.depthTexture.format===Fr)Pe(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,fe,Te,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,ve,fe,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ut(F){const A=i.get(F),te=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){const me=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){const pe=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",pe)};me.addEventListener("dispose",pe),A.__depthDisposeCallback=pe}A.__boundDepthTexture=me}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(te)for(let me=0;me<6;me++)vt(A.__webglFramebuffer[me],F,me);else F.texture.mipmaps.length>0?vt(A.__webglFramebuffer[0],F,0):vt(A.__webglFramebuffer,F,0);else if(te){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=n.createRenderbuffer(),yt(A.__webglDepthbuffer[me],F,!1);else{const pe=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer[me];n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Me)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),yt(A.__webglDepthbuffer,F,!1);else{const pe=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Me),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,Me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function je(F,A,te){const me=i.get(F);A!==void 0&&Ee(me.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),te!==void 0&&ut(F)}function Ut(F){const A=F.texture,te=i.get(F),me=i.get(A);F.addEventListener("dispose",L),P(F);const pe=F.textures,Me=F.isWebGLCubeRenderTarget===!0,Te=pe.length>1;if(Te||(me.__webglTexture===void 0&&(me.__webglTexture=n.createTexture()),me.__version=A.version,a.memory.textures++),Me){te.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(A.mipmaps.length>0){te.__webglFramebuffer[ue]=[];for(let fe=0;fe<A.mipmaps.length;fe++)te.__webglFramebuffer[ue][fe]=n.createFramebuffer()}else te.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(A.mipmaps.length>0){te.__webglFramebuffer=[];for(let ue=0;ue<A.mipmaps.length;ue++)te.__webglFramebuffer[ue]=n.createFramebuffer()}else te.__webglFramebuffer=n.createFramebuffer();if(Te)for(let ue=0,fe=pe.length;ue<fe;ue++){const ve=i.get(pe[ue]);ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&Pe(F)===!1){te.__webglMultisampledFramebuffer=n.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let ue=0;ue<pe.length;ue++){const fe=pe[ue];te.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,te.__webglColorRenderbuffer[ue]);const ve=s.convert(fe.format,fe.colorSpace),W=s.convert(fe.type),ae=E(fe.internalFormat,ve,W,fe.normalized,fe.colorSpace,F.isXRRenderTarget===!0),oe=at(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,ae,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,te.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(te.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(te.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Me){t.bindTexture(n.TEXTURE_CUBE_MAP,me.__webglTexture),Ce(n.TEXTURE_CUBE_MAP,A);for(let ue=0;ue<6;ue++)if(A.mipmaps.length>0)for(let fe=0;fe<A.mipmaps.length;fe++)Ee(te.__webglFramebuffer[ue][fe],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,fe);else Ee(te.__webglFramebuffer[ue],F,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);x(A)?_(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let ue=0,fe=pe.length;ue<fe;ue++){const ve=pe[ue],W=i.get(ve);let ae=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ae=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,W.__webglTexture),Ce(ae,ve),Ee(te.__webglFramebuffer,F,ve,n.COLOR_ATTACHMENT0+ue,ae,0),x(ve)&&_(ae)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ue=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,me.__webglTexture),Ce(ue,A),A.mipmaps.length>0)for(let fe=0;fe<A.mipmaps.length;fe++)Ee(te.__webglFramebuffer[fe],F,A,n.COLOR_ATTACHMENT0,ue,fe);else Ee(te.__webglFramebuffer,F,A,n.COLOR_ATTACHMENT0,ue,0);x(A)?_(ue):A.mipmaps.length>0&&n.texParameteri(ue,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&ut(F)}function Y(F){const A=F.textures;for(let te=0,me=A.length;te<me;te++){const pe=A[te];if(x(pe)&&pe.mipmapsAutoUpdate===!0){const Me=w(F),Te=i.get(pe).__webglTexture;t.bindTexture(Me,Te),_(Me),t.unbindTexture()}}}const zt=[];function lt(F){if(F.samples>0){if(Pe(F)===!1){const A=F.textures,te=F.width,me=F.height;let pe=n.COLOR_BUFFER_BIT;const Me=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=i.get(F),ue=A.length>1;if(ue)for(let ve=0;ve<A.length;ve++)t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ve=0;ve<A.length;ve++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(pe|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(pe|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const W=i.get(A[ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,W,0)}n.blitFramebuffer(0,0,te,me,0,0,te,me,pe,n.NEAREST),l===!0&&(zt.length=0,zt.push(n.COLOR_ATTACHMENT0+ve),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&zt.push(Me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let ve=0;ve<A.length;ve++){t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const W=i.get(A[ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Te.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ve,n.TEXTURE_2D,W,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){const A=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function at(F){return Math.min(r.maxSamples,F.samples)}function Pe(F){const A=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Rt(F){const A=a.render.frame;u.get(F)!==A&&(u.set(F,A),F.update())}function Fe(F,A){const te=F.colorSpace,me=F.format,pe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||te!==_u&&te!==Nr&&(xt.getTransfer(te)===Ct?(me!==Zi||pe!==oi)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",te)),A}function Qe(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=ee,this.resetTextureUnits=X,this.getTextureUnits=R,this.setTextureUnits=V,this.setTexture2D=j,this.setTexture2DArray=ce,this.setTexture3D=le,this.setTextureCube=de,this.rebindTextures=je,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Pe,this.dispose=z}function qb(n,e){function t(i,r=Nr){let s;const a=xt.getTransfer(r);if(i===oi)return n.UNSIGNED_BYTE;if(i===v0)return n.UNSIGNED_SHORT_4_4_4_4;if(i===x0)return n.UNSIGNED_SHORT_5_5_5_1;if(i===iy)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ry)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ty)return n.BYTE;if(i===ny)return n.SHORT;if(i===jo)return n.UNSIGNED_SHORT;if(i===g0)return n.INT;if(i===ji)return n.UNSIGNED_INT;if(i===Ui)return n.FLOAT;if(i===Hn)return n.HALF_FLOAT;if(i===sy)return n.ALPHA;if(i===ay)return n.RGB;if(i===Zi)return n.RGBA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===Fr)return n.DEPTH_STENCIL;if(i===y0)return n.RED;if(i===_0)return n.RED_INTEGER;if(i===Ts)return n.RG;if(i===M0)return n.RG_INTEGER;if(i===S0)return n.RGBA_INTEGER;if(i===Bc||i===Hc||i===Gc||i===Vc)if(a===Ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Bc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Hc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Bc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Hc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ld||i===Id||i===Nd||i===Dd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ld)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Id)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Nd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Dd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ud||i===zd||i===Fd||i===Od||i===kd||i===xu||i===Bd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ud||i===zd)return a===Ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Fd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Od)return s.COMPRESSED_R11_EAC;if(i===kd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===xu)return s.COMPRESSED_RG11_EAC;if(i===Bd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hd||i===Gd||i===Vd||i===Wd||i===Xd||i===qd||i===Yd||i===$d||i===Kd||i===Zd||i===Jd||i===Qd||i===jd||i===ep)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Gd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$d)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===jd)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ep)return a===Ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tp||i===np||i===ip)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===tp)return a===Ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===np)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ip)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rp||i===sp||i===yu||i===ap)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===rp)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ap)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ra?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Yb=`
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

}`;class Kb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ay(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new yn({vertexShader:Yb,fragmentShader:$b,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Zb extends Rs{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,m=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",v=new Kb,d={},p=t.getContextAttributes();let x=null,_=null;const w=[],E=[],y=new Ae;let S=null,P=null;const T=new $n;T.viewport=new Ht;const N=new $n;N.viewport=new Ht;const L=[T,N],H=new a2;let b=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=w[K];return j===void 0&&(j=new kh,w[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=w[K];return j===void 0&&(j=new kh,w[K]=j),j.getGripSpace()},this.getHand=function(K){let j=w[K];return j===void 0&&(j=new kh,w[K]=j),j.getHandSpace()};function O(K){const j=E.indexOf(K.inputSource);if(j===-1)return;const ce=w[j];ce!==void 0&&(ce.update(K.inputSource,K.frame,c||a),ce.dispatchEvent({type:K.type,data:K.inputSource}))}function I(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",U);for(let K=0;K<w.length;K++){const j=E[K];j!==null&&(E[K]=null,w[K].disconnect(j))}b=null,z=null,v.reset();for(const K in d)delete d[K];if(e.setRenderTarget(x),f=null,m=null,h=null,r=null,_=null,ee.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(y.width,y.height,!1),P!==null){const K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return m!==null?m:f},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",I),r.addEventListener("inputsourceschange",U),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(y),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,le=null,de=null;p.depth&&(de=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=p.stencil?Fr:Kr,le=p.stencil?Ra:ji);const ye={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:s};h=this.getBinding(),m=h.createProjectionLayer(ye),r.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),_=new Gn(m.textureWidth,m.textureHeight,{format:Zi,type:oi,depthTexture:new Pa(m.textureWidth,m.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{const ce={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Gn(f.framebufferWidth,f.framebufferHeight,{format:Zi,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ee.setContext(r),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(K){for(let j=0;j<K.removed.length;j++){const ce=K.removed[j],le=E.indexOf(ce);le>=0&&(E[le]=null,w[le].disconnect(ce))}for(let j=0;j<K.added.length;j++){const ce=K.added[j];let le=E.indexOf(ce);if(le===-1){for(let ye=0;ye<w.length;ye++)if(ye>=E.length){E.push(ce),le=ye;break}else if(E[ye]===null){E[ye]=ce,le=ye;break}if(le===-1)break}const de=w[le];de&&de.connect(ce)}}function D(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let j=K.near,ce=K.far;v.texture!==null&&(v.depthNear>0&&(j=v.depthNear),v.depthFar>0&&(ce=v.depthFar)),H.near=N.near=T.near=j,H.far=N.far=T.far=ce,(b!==H.near||z!==H.far)&&(r.updateRenderState({depthNear:H.near,depthFar:H.far}),b=H.near,z=H.far),H.layers.mask=K.layers.mask|6,T.layers.mask=H.layers.mask&-5,N.layers.mask=H.layers.mask&-3;const le=K.parent,de=H.cameras;D(H,le);for(let ye=0;ye<de.length;ye++)D(de[ye],le);H.projectionMatrix.copy(T.projectionMatrix),H.projectionMatrixInverse.copy(T.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),X(K,H,le)};function X(K,j,ce){ce===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(ce.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Eu*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(m===null&&f===null))return l},this.setFoveation=function(K){l=K,m!==null&&(m.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(H)},this.getCameraTexture=function(K){return d[K]};let R=null;function V(K,j){if(u=j.getViewerPose(c||a),g=j,u!==null){const ce=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let le=!1;ce.length!==H.cameras.length&&(H.cameras.length=0,le=!0);for(let Ne=0;Ne<ce.length;Ne++){const Ce=ce[Ne];let xe=null;if(f!==null)xe=f.getViewport(Ce);else{const Xe=h.getViewSubImage(m,Ce);xe=Xe.viewport,Ne===0&&(e.setRenderTargetTextures(_,Xe.colorTexture,Xe.depthStencilTexture),e.setRenderTarget(_))}let Re=L[Ne];Re===void 0&&(Re=new $n,Re.layers.enable(Ne),Re.viewport=new Ht,L[Ne]=Re),Re.matrix.fromArray(Ce.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ce.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(xe.x,xe.y,xe.width,xe.height),Ne===0&&(H.matrix.copy(Re.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),le===!0&&H.cameras.push(Re)}const de=r.enabledFeatures;if(de&&de.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){h=i.getBinding();const Ne=h.getDepthInformation(ce[0]);Ne&&Ne.isValid&&Ne.texture&&v.init(Ne,r.renderState)}if(de&&de.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let Ne=0;Ne<ce.length;Ne++){const Ce=ce[Ne].camera;if(Ce){let xe=d[Ce];xe||(xe=new Ay,d[Ce]=xe);const Re=h.getCameraImage(Ce);xe.sourceTexture=Re}}}}for(let ce=0;ce<w.length;ce++){const le=E[ce],de=w[ce];le!==null&&de!==void 0&&de.update(le,j,c||a)}R&&R(K,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const ee=new Dy;ee.setAnimationLoop(V),this.setAnimationLoop=function(K){R=K},this.dispose=function(){}}}const Jb=new Tt,Wy=new it;Wy.set(-1,0,0,0,1,0,0,0,1);function Qb(n,e){function t(v,d){v.matrixAutoUpdate===!0&&v.updateMatrix(),d.value.copy(v.matrix)}function i(v,d){d.color.getRGB(v.fogColor.value,Cy(n)),d.isFog?(v.fogNear.value=d.near,v.fogFar.value=d.far):d.isFogExp2&&(v.fogDensity.value=d.density)}function r(v,d,p,x,_){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?s(v,d):d.isMeshLambertMaterial?(s(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(s(v,d),h(v,d)):d.isMeshPhongMaterial?(s(v,d),u(v,d),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(s(v,d),m(v,d),d.isMeshPhysicalMaterial&&f(v,d,_)):d.isMeshMatcapMaterial?(s(v,d),g(v,d)):d.isMeshDepthMaterial?s(v,d):d.isMeshDistanceMaterial?(s(v,d),M(v,d)):d.isMeshNormalMaterial?s(v,d):d.isLineBasicMaterial?(a(v,d),d.isLineDashedMaterial&&o(v,d)):d.isPointsMaterial?l(v,d,p,x):d.isSpriteMaterial?c(v,d):d.isShadowMaterial?(v.color.value.copy(d.color),v.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(v,d){v.opacity.value=d.opacity,d.color&&v.diffuse.value.copy(d.color),d.emissive&&v.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.bumpMap&&(v.bumpMap.value=d.bumpMap,t(d.bumpMap,v.bumpMapTransform),v.bumpScale.value=d.bumpScale,d.side===Ln&&(v.bumpScale.value*=-1)),d.normalMap&&(v.normalMap.value=d.normalMap,t(d.normalMap,v.normalMapTransform),v.normalScale.value.copy(d.normalScale),d.side===Ln&&v.normalScale.value.negate()),d.displacementMap&&(v.displacementMap.value=d.displacementMap,t(d.displacementMap,v.displacementMapTransform),v.displacementScale.value=d.displacementScale,v.displacementBias.value=d.displacementBias),d.emissiveMap&&(v.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,v.emissiveMapTransform)),d.specularMap&&(v.specularMap.value=d.specularMap,t(d.specularMap,v.specularMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest);const p=e.get(d),x=p.envMap,_=p.envMapRotation;x&&(v.envMap.value=x,v.envMapRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(_)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Wy),v.reflectivity.value=d.reflectivity,v.ior.value=d.ior,v.refractionRatio.value=d.refractionRatio),d.lightMap&&(v.lightMap.value=d.lightMap,v.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,v.lightMapTransform)),d.aoMap&&(v.aoMap.value=d.aoMap,v.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,v.aoMapTransform))}function a(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform))}function o(v,d){v.dashSize.value=d.dashSize,v.totalSize.value=d.dashSize+d.gapSize,v.scale.value=d.scale}function l(v,d,p,x){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.size.value=d.size*p,v.scale.value=x*.5,d.map&&(v.map.value=d.map,t(d.map,v.uvTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function c(v,d){v.diffuse.value.copy(d.color),v.opacity.value=d.opacity,v.rotation.value=d.rotation,d.map&&(v.map.value=d.map,t(d.map,v.mapTransform)),d.alphaMap&&(v.alphaMap.value=d.alphaMap,t(d.alphaMap,v.alphaMapTransform)),d.alphaTest>0&&(v.alphaTest.value=d.alphaTest)}function u(v,d){v.specular.value.copy(d.specular),v.shininess.value=Math.max(d.shininess,1e-4)}function h(v,d){d.gradientMap&&(v.gradientMap.value=d.gradientMap)}function m(v,d){v.metalness.value=d.metalness,d.metalnessMap&&(v.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,v.metalnessMapTransform)),v.roughness.value=d.roughness,d.roughnessMap&&(v.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,v.roughnessMapTransform)),d.envMap&&(v.envMapIntensity.value=d.envMapIntensity)}function f(v,d,p){v.ior.value=d.ior,d.diffuseRoughness>0&&(v.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),d.sheen>0&&(v.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),v.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(v.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,v.sheenColorMapTransform)),d.sheenRoughnessMap&&(v.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,v.sheenRoughnessMapTransform))),d.clearcoat>0&&(v.clearcoat.value=d.clearcoat,v.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(v.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,v.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(v.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ln&&v.clearcoatNormalScale.value.negate())),d.dispersion>0&&(v.dispersion.value=d.dispersion),d.retroreflectivity>0&&(v.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(v.iridescence.value=d.iridescence,v.iridescenceIOR.value=d.iridescenceIOR,v.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(v.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,v.iridescenceMapTransform)),d.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),d.transmission>0&&(v.transmission.value=d.transmission,v.transmissionSamplerMap.value=p.texture,v.transmissionSamplerSize.value.set(p.width,p.height),d.transmissionMap&&(v.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,v.transmissionMapTransform)),v.thickness.value=d.thickness,d.thicknessMap&&(v.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=d.attenuationDistance,v.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(v.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(v.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=d.specularIntensity,v.specularColor.value.copy(d.specularColor),d.specularColorMap&&(v.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,v.specularColorMapTransform)),d.specularIntensityMap&&(v.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,d){d.matcap&&(v.matcap.value=d.matcap)}function M(v,d){const p=e.get(d).light;v.referencePosition.value.setFromMatrixPosition(p.matrixWorld),v.nearDistance.value=p.shadow.camera.near,v.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function jb(n,e,t,i){let r={},s={};function a(p,x){const _=x.program;i.uniformBlockBinding(p,_,r[p.id])}function o(p,x){let _=r[p.id];_===void 0&&(g(p),_=l(p),r[p.id]=_,p.addEventListener("dispose",v));const w=x.program;i.updateUBOMapping(p,w);const E=e.render.frame;s[p.id]!==E&&(c(p),s[p.id]=E)}function l(p){const x=n.createBuffer(),_=p.__size,w=p.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),x}function c(p){const x=r[p.id],_=p.uniforms,w=p.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let E=0,y=_.length;E<y;E++){const S=_[E];if(Array.isArray(S))for(let P=0,T=S.length;P<T;P++)u(S[P],E,P,w);else u(S,E,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(p,x,_,w){if(m(p,x,_,w)===!0){const E=p.__offset,y=p.value;if(Array.isArray(y)){let S=0;for(let P=0;P<y.length;P++){const T=y[P],N=M(T,!0);h(T,p.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,p.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,p.__data)}}function h(p,x,_){typeof p=="number"||typeof p=="boolean"?x[_]=p:p.isMatrix3?(x[_]=p.elements[0],x[_+1]=p.elements[1],x[_+2]=p.elements[2],x[_+3]=0,x[_+4]=p.elements[3],x[_+5]=p.elements[4],x[_+6]=p.elements[5],x[_+7]=0,x[_+8]=p.elements[6],x[_+9]=p.elements[7],x[_+10]=p.elements[8],x[_+11]=0):ArrayBuffer.isView(p)?x.set(p.subarray(0,x.length-_),_):p.toArray(x,_)}function m(p,x,_,w){const E=p.value,y=x+"_"+_;if(Array.isArray(E)){w[y]===void 0&&(w[y]=[]);const S=w[y];let P=!1;for(let T=0;T<E.length;T++)f(E[T],S,T)===!0&&(P=!0);return P}return f(E,w,y)}function f(p,x,_){if(x[_]===void 0)return typeof p=="number"||typeof p=="boolean"?x[_]=p:ArrayBuffer.isView(p)?x[_]=p.slice():x[_]=p.clone(),!0;{const w=x[_];if(typeof p=="number"||typeof p=="boolean"){if(w!==p)return x[_]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(w.equals(p)===!1)return w.copy(p),!0}}return!1}function g(p){const x=p.uniforms;let _=0;const w=16;for(let y=0,S=x.length;y<S;y++){const P=Array.isArray(x[y])?x[y]:[x[y]];for(let T=0,N=P.length;T<N;T++){const L=P[T],H=Array.isArray(L.value)?L.value:[L.value],b=Array.isArray(x[y])||Array.isArray(L.value);let z=_;for(let I=0,U=H.length;I<U;I++){const D=H[I],X=M(D,b),R=_%w,V=R%X.boundary,ee=R+V;_+=V,ee!==0&&w-ee<X.storage&&(_+=w-ee),I===0&&(z=_),_+=X.storage}const O=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new O((_-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}const E=_%w;return E>0&&(_+=w-E),p.__size=_,p.__cache={},this}function M(p,x){const _={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(_.boundary=4,_.storage=4):p.isVector2?(_.boundary=8,_.storage=8):p.isVector3||p.isColor?(_.boundary=16,_.storage=12):p.isVector4?(_.boundary=16,_.storage=16):p.isMatrix3?(_.boundary=16,_.storage=48):p.isMatrix4?(_.boundary=16,_.storage=64):p.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(_.boundary=16,_.storage=p.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",p),x===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function v(p){const x=p.target;x.removeEventListener("dispose",v),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function d(){for(const p in r)n.deleteBuffer(r[p]);r={},s={}}return{bind:a,update:o,dispose:d}}const eA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let qi=null;function tA(){return qi===null&&(qi=new My(eA,16,16,Ts,Hn),qi.name="DFG_LUT",qi.minFilter=Zn,qi.magFilter=Zn,qi.wrapS=ur,qi.wrapT=ur,qi.generateMipmaps=!1,qi.needsUpdate=!0),qi}class nA{constructor(e={}){const{canvas:t=iw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:m=!1,outputBufferType:f=oi}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const M=f,v=new Set([S0,M0,_0]),d=new Set([oi,ji,jo,Ra,v0,x0]),p=new Uint32Array(4),x=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[]};let w=null,E=null;const y=[],S=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let N=!1,L=null,H=null,b=null,z=null;this._outputColorSpace=ai;let O=0,I=0,U=null,D=-1,X=null;const R=new Ht,V=new Ht;let ee=null;const K=new Ve(0);let j=0,ce=t.width,le=t.height,de=1,ye=null,We=null;const Ne=new Ht(0,0,ce,le),Ce=new Ht(0,0,ce,le);let xe=!1;const Re=new tl,Xe=new A0;let Je=!1,De=!1;const Ee=new Tt,yt=new B,vt=new Ht,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function Ut(){return U===null?de:1}let Y=i;function zt(C,$){return t.getContext(C,$)}let lt,at,Pe,Rt,Fe,Qe,F,A,te,me,pe,Me,Te,ue,fe,ve,W,ae,oe,be,Se,q,ne;try{const C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${c0}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",G,!1),Y===null){const $="webgl2";if(Y=zt($,C),Y===null)throw zt($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}he()}catch(C){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",G,!1),wt("WebGLRenderer: "+C.message),C}function he(){lt=new s3(Y),lt.init(),Se=new qb(Y,lt),at=new $T(Y,lt,e,Se),Pe=new Wb(Y,lt),at.reversedDepthBuffer&&m&&Pe.buffers.depth.setReversed(!0),H=Y.createFramebuffer(),b=Y.createFramebuffer(),z=Y.createFramebuffer(),Rt=new l3(Y),Fe=new Pb,Qe=new Xb(Y,lt,Pe,Fe,at,Se,Rt),F=new r3(T),A=new u2(Y),q=new qT(Y,A),te=new a3(Y,A,Rt,q),me=new u3(Y,te,A,q,Rt),ae=new c3(Y,at,Qe),fe=new KT(Fe),pe=new Cb(T,F,lt,at,q,fe),Me=new Qb(T,Fe),Te=new Ib,ue=new Ob(lt),W=new XT(T,F,Pe,me,g,l),ve=new Vb(T,me,at),ne=new jb(Y,Rt,at,Pe),oe=new YT(Y,lt,Rt),be=new o3(Y,lt,Rt),Rt.programs=pe.programs,T.capabilities=at,T.extensions=lt,T.properties=Fe,T.renderLists=Te,T.shadowMap=ve,T.state=Pe,T.info=Rt}M!==oi&&(P=new f3(M,t.width,t.height,o,r,s));const Q=new Zb(T,Y);this.xr=Q,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){const C=lt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=lt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return de},this.setPixelRatio=function(C){C!==void 0&&(de=C,this.setSize(ce,le,!1))},this.getSize=function(C){return C.set(ce,le)},this.setSize=function(C,$,se=!0){if(Q.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}ce=C,le=$,t.width=Math.floor(C*de),t.height=Math.floor($*de),se===!0&&(t.style.width=C+"px",t.style.height=$+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,C,$)},this.getDrawingBufferSize=function(C){return C.set(ce*de,le*de).floor()},this.setDrawingBufferSize=function(C,$,se){ce=C,le=$,de=se,t.width=Math.floor(C*se),t.height=Math.floor($*se),this.setViewport(0,0,C,$)},this.setEffects=function(C){if(M===oi){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let $=0;$<C.length;$++)if(C[$].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(Ne)},this.setViewport=function(C,$,se,ie){C.isVector4?Ne.set(C.x,C.y,C.z,C.w):Ne.set(C,$,se,ie),Pe.viewport(R.copy(Ne).multiplyScalar(Ut()).round())},this.getScissor=function(C){return C.copy(Ce)},this.setScissor=function(C,$,se,ie){C.isVector4?Ce.set(C.x,C.y,C.z,C.w):Ce.set(C,$,se,ie),Pe.scissor(V.copy(Ce).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(C){Pe.setScissorTest(xe=C)},this.setOpaqueSort=function(C){ye=C},this.setTransparentSort=function(C){We=C},this.getClearColor=function(C){return C.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(C=!0,$=!0,se=!0){let ie=0;if(C){let re=!1;if(U!==null){const Ie=U.texture.format;re=v.has(Ie)}if(re){const Ie=U.texture.type,qe=d.has(Ie),Le=W.getClearColor(),Oe=W.getClearAlpha(),$e=Le.r,k=Le.g,Z=Le.b;qe?(p[0]=$e,p[1]=k,p[2]=Z,p[3]=Oe,Y.clearBufferuiv(Y.COLOR,0,p)):(x[0]=$e,x[1]=k,x[2]=Z,x[3]=Oe,Y.clearBufferiv(Y.COLOR,0,x))}else ie|=Y.COLOR_BUFFER_BIT}$&&(ie|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ie|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&Y.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",G,!1),W.dispose(),Te.dispose(),ue.dispose(),Qe.dispose(),Fe.dispose(),F.dispose(),me.dispose(),te.dispose(),q.dispose(),ne.dispose(),pe.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",bi),Q.removeEventListener("sessionend",ti),Kt.stop()};function ge(C){C.preventDefault(),wu("WebGLRenderer: Context Lost."),N=!0}function He(){wu("WebGLRenderer: Context Restored."),N=!1;const C=Rt.autoReset,$=ve.enabled,se=ve.autoUpdate,ie=ve.needsUpdate,re=ve.type;he(),Rt.autoReset=C,ve.enabled=$,ve.autoUpdate=se,ve.needsUpdate=ie,ve.type=re}function G(C){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function rt(C){const $=C.target;$.removeEventListener("dispose",rt),Lt($)}function Lt(C){It(C),Fe.remove(C)}function It(C){const $=Fe.get(C).programs;$!==void 0&&($.forEach(function(se){pe.releaseProgram(se)}),C.isShaderMaterial&&pe.releaseShaderCache(C))}this.renderBufferDirect=function(C,$,se,ie,re,Ie){$===null&&($=ut);const qe=re.isMesh&&re.matrixWorld.determinantAffine()<0,Le=Ba(C,$,se,ie,re);Pe.setMaterial(ie,qe);let Oe=se.index,$e=1;if(ie.wireframe===!0){if(Oe=te.getWireframeAttribute(se),Oe===void 0)return;$e=2}const k=se.drawRange,Z=se.attributes.position;let J=k.start*$e,_e=(k.start+k.count)*$e;Ie!==null&&(J=Math.max(J,Ie.start*$e),_e=Math.min(_e,(Ie.start+Ie.count)*$e)),Oe!==null?(J=Math.max(J,0),_e=Math.min(_e,Oe.count)):Z!=null&&(J=Math.max(J,0),_e=Math.min(_e,Z.count));const Ke=_e-J;if(Ke<0||Ke===1/0)return;q.setup(re,ie,Le,se,Oe);let Ze,et=oe;if(Oe!==null&&(Ze=A.get(Oe),et=be,et.setIndex(Ze)),re.isMesh)ie.wireframe===!0?(Pe.setLineWidth(ie.wireframeLinewidth*Ut()),et.setMode(Y.LINES)):et.setMode(Y.TRIANGLES);else if(re.isLine){let _t=ie.linewidth;_t===void 0&&(_t=1),Pe.setLineWidth(_t*Ut()),re.isLineSegments?et.setMode(Y.LINES):re.isLineLoop?et.setMode(Y.LINE_LOOP):et.setMode(Y.LINE_STRIP)}else re.isPoints?et.setMode(Y.POINTS):re.isSprite&&et.setMode(Y.TRIANGLES);if(re.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))et.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const _t=re._multiDrawStarts,Ue=re._multiDrawCounts,Gt=re._multiDrawCount,mt=Oe?A.get(Oe).bytesPerElement:1,qn=Fe.get(ie).currentProgram.getUniforms();for(let en=0;en<Gt;en++)qn.setValue(Y,"_gl_DrawID",en),et.render(_t[en]/mt,Ue[en])}else if(re.isInstancedMesh)et.renderInstances(J,Ke,re.count);else if(se.isInstancedBufferGeometry){const _t=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ue=Math.min(se.instanceCount,_t);et.renderInstances(J,Ke,Ue)}else et.render(J,Ke)};function kt(C,$,se,ie){L!==null&&C.isNodeMaterial&&L.setObject(ie,C),Je===!0&&fe.setState(C,se,!1),C.transparent===!0&&C.side===sn&&C.forceSinglePass===!1?(C.side=Ln,C.needsUpdate=!0,Vi(C,$,ie),C.side=Es,C.needsUpdate=!0,Vi(C,$,ie),C.side=sn):Vi(C,$,ie)}this.compile=function(C,$,se=null){se===null&&(se=C),L!==null&&L.renderStart(C,$,se),E=ue.get(se),E.init($),S.push(E),se.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(E.pushLight(re),re.castShadow&&E.pushShadow(re))}),C!==se&&C.traverseVisible(function(re){re.isLight&&re.layers.test($.layers)&&(E.pushLight(re),re.castShadow&&E.pushShadow(re))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),De=this.localClippingEnabled,Je=fe.init(this.clippingPlanes,De),Je===!0&&fe.setGlobalState(this.clippingPlanes,$),L!==null&&ve.render(E.state.shadowsArray,se,$);const ie=new Set;return C.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const Ie=re.material;if(Ie)if(Array.isArray(Ie))for(let qe=0;qe<Ie.length;qe++){const Le=Ie[qe];kt(Le,se,$,re),ie.add(Le)}else kt(Ie,se,$,re),ie.add(Ie)}),E=S.pop(),L!==null&&L.renderEnd(),ie},this.compileAsync=function(C,$,se=null){const ie=this.compile(C,$,se);return new Promise(re=>{function Ie(){if(ie.forEach(function(qe){const Oe=Fe.get(qe).currentProgram;(Oe===void 0||Oe.isReady())&&ie.delete(qe)}),ie.size===0){re(C);return}setTimeout(Ie,10)}lt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let mn=null;function Dn(C){mn&&mn(C)}function bi(){Kt.stop()}function ti(){Kt.start()}const Kt=new Dy;Kt.setAnimationLoop(Dn),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(C){mn=C,Q.setAnimationLoop(C),C===null?Kt.stop():Kt.start()},Q.addEventListener("sessionstart",bi),Q.addEventListener("sessionend",ti),this.render=function(C,$){if($!==void 0&&$.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;L!==null&&L.renderStart(C,$);const se=Q.enabled===!0&&Q.isPresenting===!0,ie=P!==null&&(U===null||se)&&P.begin(T,U);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Q.cameraAutoUpdate===!0&&Q.updateCamera($),$=Q.getCamera()),C.isScene===!0&&C.onBeforeRender(T,C,$,U),E=ue.get(C,S.length),E.init($),E.state.textureUnits=Qe.getTextureUnits(),S.push(E),Ee.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?Xe.setFromArrayCamera($):Re.setFromProjectionMatrix(Ee,zi,$.reversedDepth),De=this.localClippingEnabled,Je=fe.init(this.clippingPlanes,De),w=Te.get(C,y.length),w.init(),y.push(w),this.info.render.frame++,Q.enabled===!0&&Q.isPresenting===!0){const qe=T.xr.getDepthSensingMesh();qe!==null&&Un(qe,$,-1/0,T.sortObjects)}Un(C,$,0,T.sortObjects),w.finish(),L!==null&&L.updateLights(E.state.lightsArray),T.sortObjects===!0&&w.sort(ye,We),je=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,je&&W.addToRenderList(w,C),this.info.autoReset===!0&&this.info.reset(),Je===!0&&fe.beginShadows();const re=E.state.shadowsArray;if(ve.render(re,C,$),Je===!0&&fe.endShadows(),(ie&&P.hasRenderPass())===!1){const qe=w.opaque,Le=w.transmissive;if(E.setupLights(),$.isArrayCamera){const Oe=$.cameras;if(Le.length>0)for(let $e=0,k=Oe.length;$e<k;$e++){const Z=Oe[$e];En(qe,Le,C,Z)}je&&W.render(C);for(let $e=0,k=Oe.length;$e<k;$e++){const Z=Oe[$e];ni(w,C,Z,Z.viewport)}}else Le.length>0&&En(qe,Le,C,$),je&&W.render(C),ni(w,C,$)}U!==null&&I===0&&(Qe.updateMultisampleRenderTarget(U),Qe.updateRenderTargetMipmap(U)),ie&&P.end(T),C.isScene===!0&&C.onAfterRender(T,C,$),q.resetDefaultState(),D=-1,X=null,S.pop(),S.length>0?(E=S[S.length-1],Qe.setTextureUnits(E.state.textureUnits),Je===!0&&fe.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,L!==null&&L.renderEnd()};function Un(C,$,se,ie){if(C.visible===!1)return;if(C.layers.test($.layers)){if(C.isGroup)se=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update($);else if(C.isLight)E.pushLight(C),C.castShadow&&E.pushShadow(C);else if(C.isSprite){const qe=$.isArrayCamera?Xe:Re;if(!C.frustumCulled||C.intersectsFrustum(qe)){ie&&vt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ee);const Le=me.update(C),Oe=C.material;Oe.visible&&w.push(C,Le,Oe,se,vt.z,null,$)}}else if(C.isMesh||C.isLine||C.isPoints){const qe=$.isArrayCamera?Xe:Re;if(!C.frustumCulled||C.intersectsFrustum(qe)){const Le=me.update(C),Oe=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),vt.copy(C.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),vt.copy(Le.boundingSphere.center)),vt.applyMatrix4(C.matrixWorld).applyMatrix4(Ee)),Array.isArray(Oe)){const $e=Le.groups;for(let k=0,Z=$e.length;k<Z;k++){const J=$e[k],_e=Oe[J.materialIndex];_e&&_e.visible&&w.push(C,Le,_e,se,vt.z,J,$)}}else Oe.visible&&w.push(C,Le,Oe,se,vt.z,null,$)}}}const Ie=C.children;for(let qe=0,Le=Ie.length;qe<Le;qe++)Un(Ie[qe],$,se,ie)}function ni(C,$,se,ie){const{opaque:re,transmissive:Ie,transparent:qe}=C;E.setupLightsView(se),Je===!0&&fe.setGlobalState(T.clippingPlanes,se),ie&&Pe.viewport(R.copy(ie)),re.length>0&&Xn(re,$,se),Ie.length>0&&Xn(Ie,$,se),qe.length>0&&Xn(qe,$,se),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function En(C,$,se,ie){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[ie.id]===void 0){const J=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[ie.id]=new Gn(1,1,{generateMipmaps:!0,type:J?Hn:oi,minFilter:zr,samples:Math.max(4,at.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}const Ie=E.state.transmissionRenderTarget[ie.id],qe=ie.viewport||R;Ie.setSize(qe.z*T.transmissionResolutionScale,qe.w*T.transmissionResolutionScale);const Le=T.getRenderTarget(),Oe=T.getActiveCubeFace(),$e=T.getActiveMipmapLevel();T.setRenderTarget(Ie),T.getClearColor(K),j=T.getClearAlpha(),j<1&&T.setClearColor(16777215,.5),T.clear(),je&&W.render(se);const k=T.toneMapping;T.toneMapping=fr;const Z=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),E.setupLightsView(ie),Je===!0&&fe.setGlobalState(T.clippingPlanes,ie),Xn(C,se,ie),Qe.updateMultisampleRenderTarget(Ie),Qe.updateRenderTargetMipmap(Ie),lt.has("WEBGL_multisampled_render_to_texture")===!1){let J=!1;for(let _e=0,Ke=$.length;_e<Ke;_e++){const Ze=$[_e],{object:et,geometry:_t,material:Ue,group:Gt}=Ze;if(Ue.side===sn&&et.layers.test(ie.layers)){const mt=Ue.side;Ue.side=Ln,Ue.needsUpdate=!0,dl(et,se,ie,_t,Ue,Gt),Ue.side=mt,Ue.needsUpdate=!0,J=!0}}J===!0&&(Qe.updateMultisampleRenderTarget(Ie),Qe.updateRenderTargetMipmap(Ie))}T.setRenderTarget(Le,Oe,$e),T.setClearColor(K,j),Z!==void 0&&(ie.viewport=Z),T.toneMapping=k}function Xn(C,$,se){const ie=$.isScene===!0?$.overrideMaterial:null;for(let re=0,Ie=C.length;re<Ie;re++){const qe=C[re],{object:Le,geometry:Oe,group:$e}=qe;let k=qe.material;k.allowOverride===!0&&ie!==null&&(k=ie),Le.layers.test(se.layers)&&dl(Le,$,se,Oe,k,$e)}}function dl(C,$,se,ie,re,Ie){L!==null&&re.isNodeMaterial&&L.setObject(C,re),C.onBeforeRender(T,$,se,ie,re,Ie),C.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),re.onBeforeRender(T,$,se,ie,C,Ie),re.transparent===!0&&re.side===sn&&re.forceSinglePass===!1?(re.side=Ln,re.needsUpdate=!0,T.renderBufferDirect(se,$,ie,re,C,Ie),re.side=Es,re.needsUpdate=!0,T.renderBufferDirect(se,$,ie,re,C,Ie),re.side=sn):T.renderBufferDirect(se,$,ie,re,C,Ie),C.onAfterRender(T,$,se,ie,re,Ie)}function pl(C){let $=0;for(const se of C)se.texture!==null&&$++;return $}function Vi(C,$,se){$.isScene!==!0&&($=ut);const ie=Fe.get(C),re=E.state.lights,Ie=E.state.shadowsArray,qe=re.state.version,Le=pe.getParameters(C,re.state,Ie,$,se,E.state.lightProbeGridArray),Oe=pe.getProgramCacheKey(Le);let $e=ie.programs;ie.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?$.environment:null,ie.fog=$.fog;const k=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ie.envMap=F.get(C.envMap||ie.environment,k),ie.envMapRotation=ie.environment!==null&&C.envMap===null?$.environmentRotation:C.envMapRotation,$e===void 0&&(C.addEventListener("dispose",rt),$e=new Map,ie.programs=$e,ie.programVariants=new Map);let Z=$e.get(Oe);if(Z!==void 0){if(ie.currentProgram===Z&&ie.lightsStateVersion===qe)return Ns(C,Le),Z}else Le.uniforms=pe.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,se,Le),C.onBeforeCompile(Le,T),Z=pe.acquireProgram(Le,Oe),$e.set(Oe,Z),ie.uniforms=Le.uniforms;const J=ie.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(J.clippingPlanes=fe.uniform),Ns(C,Le),ie.needsLights=Ha(C),ie.lightsStateVersion=qe,ie.needsLights&&(J.ambientLightColor.value=re.state.ambient,J.lightProbe.value=re.state.probe,J.sunLights.value=re.state.sun,J.sunLightShadows.value=re.state.sunShadow,J.directionalLights.value=re.state.directional,J.directionalLightShadows.value=re.state.directionalShadow,J.spotLights.value=re.state.spot,J.spotLightShadows.value=re.state.spotShadow,J.rectAreaLights.value=re.state.rectArea,J.ltc_1.value=re.state.rectAreaLTC1,J.ltc_2.value=re.state.rectAreaLTC2,J.pointLights.value=re.state.point,J.pointLightShadows.value=re.state.pointShadow,J.hemisphereLights.value=re.state.hemi,J.sunShadowMatrix.value=re.state.sunShadowMatrix,J.sunShadowCascade.value=re.state.sunShadowCascade,J.directionalShadowMatrix.value=re.state.directionalShadowMatrix,J.spotLightMatrix.value=re.state.spotLightMatrix,J.spotLightMap.value=re.state.spotLightMap,J.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=pl(E.state.lightProbeGridArray),ie.currentProgram=Z,ie.uniformsList=null,Z}function ka(C,$,se,ie,re){const Ie=Fe.get(C),qe=Ie.currentProgram.id+","+ie+","+re;let Le=Ie.programVariants.get(qe);return Le===void 0?(Le=Vi(C,$,se),Ie.programVariants.set(qe,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=ie,Ie.toneMapping=re),Le}function ns(C){if(C.uniformsList===null){const $=C.currentProgram.getUniforms();C.uniformsList=Xc.seqWithValue($.seq,C.uniforms)}return C.uniformsList}function Ns(C,$){const se=Fe.get(C);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.batchingColor=$.batchingColor,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.instancingMorph=$.instancingMorph,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}function Ba(C,$,se,ie,re){$.isScene!==!0&&($=ut),Qe.resetTextureUnits();const Ie=$.fog,qe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?$.environment:null,Le=U===null?T.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:xt.workingColorSpace,Oe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,$e=F.get(ie.envMap||qe,Oe),k=ie.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Z=!!se.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),J=!!se.morphAttributes.position,_e=!!se.morphAttributes.normal,Ke=!!se.morphAttributes.color;let Ze=fr;ie.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ze=T.toneMapping);const et=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,_t=et!==void 0?et.length:0,Ue=Fe.get(ie),Gt=E.state.lights;if(Je===!0&&(De===!0||C!==X)){const Vt=C===X&&ie.id===D;fe.setState(ie,C,Vt)}let mt=!1,qn=!1;ie.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==Gt.state.version||re.isBatchedMesh&&Ue.batching===!1||!re.isBatchedMesh&&Ue.batching===!0||re.isBatchedMesh&&Ue.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ue.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ue.instancing===!1||!re.isInstancedMesh&&Ue.instancing===!0||re.isSkinnedMesh&&Ue.skinning===!1||!re.isSkinnedMesh&&Ue.skinning===!0||re.isInstancedMesh&&Ue.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ue.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ue.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ue.instancingMorph===!1&&re.morphTexture!==null||Ue.envMap!==$e||ie.fog===!0&&Ue.fog!==Ie||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==fe.numPlanes||Ue.numIntersection!==fe.numIntersection)||Ue.vertexAlphas!==k||Ue.vertexTangents!==Z||Ue.morphTargets!==J||Ue.morphNormals!==_e||Ue.morphColors!==Ke||Ue.morphTargetsCount!==_t||Ue.numLightProbeGrids!==pl(E.state.lightProbeGridArray)?mt=!0:(Ue.outputColorSpace!==Le||Ue.toneMapping!==Ze)&&(qn=!0):(mt=!0,Ue.__version=ie.version);let en=Ue.currentProgram;(mt===!0||qn===!0)&&(en=qn===!0?ka(ie,$,re,Le,Ze):Vi(ie,$,re),L&&ie.isNodeMaterial&&L.onUpdateProgram(ie,en,Ue));let ot=!1,Nt=!1,cn=!1;const ct=en.getUniforms(),Qt=Ue.uniforms;if(Pe.useProgram(en.program)&&(ot=!0,Nt=!0,cn=!0),ie.id!==D&&(D=ie.id,Nt=!0),ot||X!==C){Pe.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ct.setValue(Y,"projectionMatrix",C.projectionMatrix),ct.setValue(Y,"viewMatrix",C.matrixWorldInverse);const un=ct.map.cameraPosition;un!==void 0&&un.setValue(Y,yt.setFromMatrixPosition(C.matrixWorld)),at.logarithmicDepthBuffer&&ct.setValue(Y,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&ct.setValue(Y,"isOrthographic",C.isOrthographicCamera===!0),X!==C&&(X=C,Nt=!0,cn=!0)}if(Ue.needsLights&&(Gt.state.sunShadowMap.length>0&&ct.setValue(Y,"sunShadowMap",Gt.state.sunShadowMap,Qe),Gt.state.directionalShadowMap.length>0&&ct.setValue(Y,"directionalShadowMap",Gt.state.directionalShadowMap,Qe),Gt.state.spotShadowMap.length>0&&ct.setValue(Y,"spotShadowMap",Gt.state.spotShadowMap,Qe),Gt.state.pointShadowMap.length>0&&ct.setValue(Y,"pointShadowMap",Gt.state.pointShadowMap,Qe)),re.isSkinnedMesh){ct.setOptional(Y,re,"bindMatrix"),ct.setOptional(Y,re,"bindMatrixInverse");const Vt=re.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),ct.setValue(Y,"boneTexture",Vt.boneTexture,Qe))}re.isBatchedMesh&&(ct.setOptional(Y,re,"batchingTexture"),ct.setValue(Y,"batchingTexture",re._matricesTexture,Qe),ct.setOptional(Y,re,"batchingIdTexture"),ct.setValue(Y,"batchingIdTexture",re._indirectTexture,Qe),ct.setOptional(Y,re,"batchingColorTexture"),re._colorsTexture!==null&&ct.setValue(Y,"batchingColorTexture",re._colorsTexture,Qe));const Ai=se.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&ae.update(re,se,en),(Nt||Ue.receiveShadow!==re.receiveShadow)&&(Ue.receiveShadow=re.receiveShadow,ct.setValue(Y,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&$.environment!==null&&(Qt.envMapIntensity.value=$.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=tA()),Nt){if(ct.setValue(Y,"toneMappingExposure",T.toneMappingExposure),Ue.needsLights&&ml(Qt,cn),Ie&&ie.fog===!0&&Me.refreshFogUniforms(Qt,Ie),Me.refreshMaterialUniforms(Qt,ie,de,le,E.state.transmissionRenderTarget[C.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const Vt=_;let un=0;for(const er of E.state.lightProbeGridArray)er.texture!==null&&(Vt.textures[un]=er.texture,Vt.min[un]=er.boundingBox.min,Vt.max[un]=er.boundingBox.max,Vt.resolution[un]=er.resolution,un++);for(const er in Vt)Vt[er].length=un;Qt.probesSH.value=Vt.textures,Qt.probesMin.value=Vt.min,Qt.probesMax.value=Vt.max,Qt.probesResolution.value=Vt.resolution}Xc.upload(Y,ns(Ue),Qt,Qe)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(Xc.upload(Y,ns(Ue),Qt,Qe),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&ct.setValue(Y,"center",re.center),ct.setValue(Y,"modelViewMatrix",re.modelViewMatrix),ct.setValue(Y,"normalMatrix",re.normalMatrix),ct.setValue(Y,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){const Vt=ie.uniformsGroups;for(let un=0,er=Vt.length;un<er;un++){const W0=Vt[un];ne.update(W0,en),ne.bind(W0,en)}}return en}function ml(C,$){C.ambientLightColor.needsUpdate=$,C.lightProbe.needsUpdate=$,C.sunLights.needsUpdate=$,C.sunLightShadows.needsUpdate=$,C.directionalLights.needsUpdate=$,C.directionalLightShadows.needsUpdate=$,C.pointLights.needsUpdate=$,C.pointLightShadows.needsUpdate=$,C.spotLights.needsUpdate=$,C.spotLightShadows.needsUpdate=$,C.rectAreaLights.needsUpdate=$,C.hemisphereLights.needsUpdate=$}function Ha(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,$,se){const ie=Fe.get(C);ie.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),Fe.get(C.texture).__webglTexture=$,Fe.get(C.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:se,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,$){const se=Fe.get(C);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(C,$=0,se=0){U=C,O=$,I=se;let ie=null,re=!1,Ie=!1;if(C){const Le=Fe.get(C);if(Le.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(Y.FRAMEBUFFER,Le.__webglFramebuffer),R.copy(C.viewport),V.copy(C.scissor),ee=C.scissorTest,Pe.viewport(R),Pe.scissor(V),Pe.setScissorTest(ee),D=-1;return}else if(Le.__webglFramebuffer===void 0)Qe.setupRenderTarget(C);else if(Le.__hasExternalTextures)Qe.rebindTextures(C,Fe.get(C.texture).__webglTexture,Fe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const k=C.depthTexture;if(Le.__boundDepthTexture!==k){if(k!==null&&Fe.has(k)&&(C.width!==k.image.width||C.height!==k.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(C)}}const Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ie=!0);const $e=Fe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray($e[$])?ie=$e[$][se]:ie=$e[$],re=!0):C.samples>0&&Qe.useMultisampledRTT(C)===!1?ie=Fe.get(C).__webglMultisampledFramebuffer:Array.isArray($e)?ie=$e[se]:ie=$e,R.copy(C.viewport),V.copy(C.scissor),ee=C.scissorTest}else R.copy(Ne).multiplyScalar(de).floor(),V.copy(Ce).multiplyScalar(de).floor(),ee=xe;if(se!==0&&(ie=H),Pe.bindFramebuffer(Y.FRAMEBUFFER,ie)&&Pe.drawBuffers(C,ie),Pe.viewport(R),Pe.scissor(V),Pe.setScissorTest(ee),re){const Le=Fe.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+$,Le.__webglTexture,se)}else if(Ie){const Le=$;for(let Oe=0;Oe<C.textures.length;Oe++){const $e=Fe.get(C.textures[Oe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+Oe,$e.__webglTexture,se,Le)}}else if(C!==null&&se!==0){const Le=Fe.get(C.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Le.__webglTexture,se)}D=-1};function gl(C){const $=Fe.get(C);return($.__readFormat!==C.format||$.__readType!==C.type)&&($.__readFormat=C.format,$.__readType=C.type,$.__formatReadable=at.textureFormatReadable(C.format),$.__typeReadable=at.textureTypeReadable(C.type)),$}this.readRenderTargetPixels=function(C,$,se,ie,re,Ie,qe,Le=0){if(!(C&&C.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(Oe=Oe[qe],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Pe.bindFramebuffer(Y.FRAMEBUFFER,Oe);try{const $e=C.textures[Le],k=$e.format,Z=$e.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Le);const J=gl($e);if(J.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(J.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=C.width-ie&&se>=0&&se<=C.height-re&&Y.readPixels($,se,ie,re,Se.convert(k),Se.convert(Z),Ie)}finally{const $e=U!==null?Fe.get(U).__webglFramebuffer:null;Pe.bindFramebuffer(Y.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(C,$,se,ie,re,Ie,qe,Le=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Fe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&qe!==void 0&&(Oe=Oe[qe],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if($>=0&&$<=C.width-ie&&se>=0&&se<=C.height-re){Pe.bindFramebuffer(Y.FRAMEBUFFER,Oe);const $e=C.textures[Le],k=$e.format,Z=$e.type;C.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+Le);const J=gl($e);if(J.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(J.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _e=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,_e),Y.bufferData(Y.PIXEL_PACK_BUFFER,Ie.byteLength,Y.STREAM_READ),Y.readPixels($,se,ie,re,Se.convert(k),Se.convert(Z),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null);const Ke=U!==null?Fe.get(U).__webglFramebuffer:null;Pe.bindFramebuffer(Y.FRAMEBUFFER,Ke);const Ze=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await rw(Y,Ze,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,_e),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Ie),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(_e),Y.deleteSync(Ze),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,$=null,se=0){const ie=Math.pow(2,-se),re=Math.floor(C.image.width*ie),Ie=Math.floor(C.image.height*ie),qe=$!==null?$.x:0,Le=$!==null?$.y:0;Qe.setTexture2D(C,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,se,0,0,qe,Le,re,Ie),Pe.unbindTexture()},this.copyTextureToTexture=function(C,$,se=null,ie=null,re=0,Ie=0){let qe,Le,Oe,$e,k,Z,J,_e,Ke;const Ze=C.isCompressedTexture?C.mipmaps[Ie]:C.image;if(se!==null)qe=se.max.x-se.min.x,Le=se.max.y-se.min.y,Oe=se.isBox3?se.max.z-se.min.z:1,$e=se.min.x,k=se.min.y,Z=se.isBox3?se.min.z:0;else{const ct=Math.pow(2,-re);qe=Math.floor(Ze.width*ct),Le=Math.floor(Ze.height*ct),C.isDataArrayTexture?Oe=Ze.depth:C.isData3DTexture?Oe=Math.floor(Ze.depth*ct):Oe=1,$e=0,k=0,Z=0}ie!==null?(J=ie.x,_e=ie.y,Ke=ie.z):(J=0,_e=0,Ke=0);const et=Se.convert($.format),_t=Se.convert($.type);let Ue;$.isData3DTexture?(Qe.setTexture3D($,0),Ue=Y.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(Qe.setTexture2DArray($,0),Ue=Y.TEXTURE_2D_ARRAY):(Qe.setTexture2D($,0),Ue=Y.TEXTURE_2D),Pe.activeTexture(Y.TEXTURE0),Pe.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,$.flipY),Pe.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Pe.pixelStorei(Y.UNPACK_ALIGNMENT,$.unpackAlignment);const Gt=Pe.getParameter(Y.UNPACK_ROW_LENGTH),mt=Pe.getParameter(Y.UNPACK_IMAGE_HEIGHT),qn=Pe.getParameter(Y.UNPACK_SKIP_PIXELS),en=Pe.getParameter(Y.UNPACK_SKIP_ROWS),ot=Pe.getParameter(Y.UNPACK_SKIP_IMAGES);Pe.pixelStorei(Y.UNPACK_ROW_LENGTH,Ze.width),Pe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Ze.height),Pe.pixelStorei(Y.UNPACK_SKIP_PIXELS,$e),Pe.pixelStorei(Y.UNPACK_SKIP_ROWS,k),Pe.pixelStorei(Y.UNPACK_SKIP_IMAGES,Z);const Nt=C.isDataArrayTexture||C.isData3DTexture,cn=$.isDataArrayTexture||$.isData3DTexture;if(C.isDepthTexture){const ct=Fe.get(C),Qt=Fe.get($),Ai=Fe.get(ct.__renderTarget),Vt=Fe.get(Qt.__renderTarget);Pe.bindFramebuffer(Y.READ_FRAMEBUFFER,Ai.__webglFramebuffer),Pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let un=0;un<Oe;un++)Nt&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Fe.get(C).__webglTexture,re,Z+un),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Fe.get($).__webglTexture,Ie,Ke+un)),Y.blitFramebuffer($e,k,$e+qe,k+Le,J,_e,J+qe,_e+Le,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Pe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(re!==0||C.isRenderTargetTexture||Fe.has(C)){const ct=Fe.get(C),Qt=Fe.get($);Pe.bindFramebuffer(Y.READ_FRAMEBUFFER,b),Pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,z);for(let Ai=0;Ai<Oe;Ai++)Nt?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,ct.__webglTexture,re,Z+Ai):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ct.__webglTexture,re),cn?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Qt.__webglTexture,Ie,Ke+Ai):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,Qt.__webglTexture,Ie),re!==0?Y.blitFramebuffer($e,k,$e+qe,k+Le,J,_e,J+qe,_e+Le,Y.COLOR_BUFFER_BIT,Y.NEAREST):cn?Y.copyTexSubImage3D(Ue,Ie,J,_e,Ke+Ai,$e,k,qe,Le):Y.copyTexSubImage2D(Ue,Ie,J,_e,$e,k,qe,Le);Pe.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else cn?C.isDataTexture||C.isData3DTexture?Y.texSubImage3D(Ue,Ie,J,_e,Ke,qe,Le,Oe,et,_t,Ze.data):$.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ue,Ie,J,_e,Ke,qe,Le,Oe,et,Ze.data):Y.texSubImage3D(Ue,Ie,J,_e,Ke,qe,Le,Oe,et,_t,Ze):C.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,Ie,J,_e,qe,Le,et,_t,Ze.data):C.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,Ie,J,_e,Ze.width,Ze.height,et,Ze.data):Y.texSubImage2D(Y.TEXTURE_2D,Ie,J,_e,qe,Le,et,_t,Ze);Pe.pixelStorei(Y.UNPACK_ROW_LENGTH,Gt),Pe.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,mt),Pe.pixelStorei(Y.UNPACK_SKIP_PIXELS,qn),Pe.pixelStorei(Y.UNPACK_SKIP_ROWS,en),Pe.pixelStorei(Y.UNPACK_SKIP_IMAGES,ot),Ie===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&Y.generateMipmap(Ue),Pe.unbindTexture()},this.initRenderTarget=function(C){Fe.get(C).__webglFramebuffer===void 0&&Qe.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Qe.setTextureCube(C,0):C.isData3DTexture?Qe.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Qe.setTexture2DArray(C,0):Qe.setTexture2D(C,0),Pe.unbindTexture()},this.resetState=function(){O=0,I=0,U=null,Pe.reset(),q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}const qc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Oa{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const iA=new z0(-1,1,1,-1,0,1);class rA extends At{constructor(){super(),this.setAttribute("position",new tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new tt([0,2,0,0,2,0],2))}}const sA=new rA;class O0{constructor(e){this._mesh=new ft(sA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Xy extends Oa{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof yn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=nl.clone(e.uniforms),this.material=new yn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new O0(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class uv extends Oa{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class aA extends Oa{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class oA{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ae);this._width=i.width,this._height=i.height,t=new Gn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Hn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xy(qc),this.copyPass.material.blending=xs,this.timer=new o2}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}uv!==void 0&&(a instanceof uv?i=!0:a instanceof aA&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const uc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class lA extends Oa{constructor(){super(),this.isOutputPass=!0,this.uniforms=nl.clone(uc.uniforms),this.material=new Py({name:uc.name,uniforms:this.uniforms,vertexShader:uc.vertexShader,fragmentShader:uc.fragmentShader}),this._fsQuad=new O0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},xt.getTransfer(this._outputColorSpace)===Ct&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===u0?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===h0?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===f0?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Zu?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===p0?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===m0?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===d0&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class cA extends Oa{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ve}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const uA={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ia extends Oa{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new Ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Gn(s,a,{type:Hn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const h=new Gn(s,a,{type:Hn,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+u,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const m=new Gn(s,a,{type:Hn,depthBuffer:!1});m.texture.name="UnrealBloomPass.v"+u,m.texture.generateMipmaps=!1,this.renderTargetsVertical.push(m),s=Math.round(s/2),a=Math.round(a/2)}const o=uA;this.highPassUniforms=nl.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Ae(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nl.clone(qc.uniforms),this.blendMaterial=new yn({uniforms:this.copyUniforms,vertexShader:qc.vertexShader,fragmentShader:qc.fragmentShader,premultipliedAlpha:!0,blending:Ti,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ve,this._oldClearAlpha=1,this._basic=new ei,this._fsQuad=new O0(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Ae(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ia.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ia.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new yn({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new yn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ia.BlurDirectionX=new Ae(1,0);Ia.BlurDirectionY=new Ae(0,1);function hA(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new At;l.morphTargetsRelative=o;let c=0;for(let u=0;u<n.length;++u){const h=n[u];let m=0,f=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in h.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(h.attributes[g]),m++}if(m!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in h.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(h.morphAttributes[g]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=h.index.count;else if(h.attributes.position!==void 0)g=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,u),c+=g}}if(t){let u=0;const h=[];for(let m=0;m<n.length;++m){const f=n[m].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+u);u+=n[m].attributes.position.count}l.setIndex(h)}for(const u in s){const h=hv(s[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,h)}for(const u in a){const h=a[u][0].length;if(h!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<h;++m){const f=[];for(let M=0;M<a[u].length;++M)f.push(a[u][M][m]);const g=hv(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}}return l}function hv(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}const a=new e(s),o=new Yt(a,t,i);let l=0;for(let c=0;c<n.length;++c){const u=n[c];if(u.isInterleavedBufferAttribute){const h=l/t;for(let m=0,f=u.count;m<f;m++)for(let g=0;g<t;g++){const M=u.getComponent(m,g);o.setComponent(m+h,g,M)}}else a.set(u.array,l);l+=u.count*t}return r!==void 0&&(o.gpuType=r),o}function es(n){let e=n>>>0;return()=>{e=e+1831565813>>>0;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const vn=44,li=5,hc=vn*(li+.62),fv=["Tannery Row","Glasshouse Hill","Crane Yards"],rl=3,fp=[[-3,2,60],[3,1,62],[-1,-4,60]],cf=[[-1,3,56,0],[-4,0,66,0],[3,4,54,1],[4,-1,68,1],[2,-3,58,2],[-3,-3,64,2]],uf=[0,5,66],fA=[[0,2],[2,-1],[-2,-1]];function eh(n,e){if(Math.hypot(n,e)<vn*1.05)return rl;let t=0,i=1/0;return fp.forEach(([r,s],a)=>{const o=Math.hypot(n-r*vn,e-s*vn);o<i&&(i=o,t=a)}),t}function dA(){const n=es(90417),e=[],t=[],i=[],r=[],s=[],a=[],o=[],l=[],c=[],u=[];let h={x:0,y:0,z:0,district:0},m={x:0,y:0,z:0,district:rl};const f=(v,d,p,x,_,w,E)=>{const y={x0:v-p/2,x1:v+p/2,z0:d-x/2,z1:d+x/2,base:_,top:w,hook:E};return t.push(y),y},g=(v,d,p)=>{const x=n(),_=v.top,w=n(),E=(y,S=0)=>i.push({kind:y,x:d,y:_,z:p,turn:S,district:v.district,tint:w});x<.24?(E("shed"),f(d,p,4.2,3.2,_,_+3,!1)):x<.44?(E("tank"),f(d,p,3.2,3.2,_,_+6.4,!1)):x<.7?(E("cooler"),f(d,p,3,2.2,_,_+1.7,!1)):x<.84?(E("stack"),f(d,p,1.4,1.4,_,_+4.2,!1)):(E("skylight"),f(d,p,4,2.8,_,_+1.1,!1))};for(let v=-li;v<=li;v+=1)for(let d=-li;d<=li;d+=1){const p=fp.findIndex(([U,D])=>U===d&&D===v),x=cf.findIndex(([U,D])=>U===d&&D===v),_=d===uf[0]&&v===uf[1],w=d===0&&v===0,E=p>=0||x>=0||_||w,y=d*vn+(E?0:(n()-.5)*5),S=v*vn+(E?0:(n()-.5)*5),P=w?34:E?30:22+n()*9,T=w?34:E?30:22+n()*9,N=Math.hypot(d,v);let L=38+n()*32+Math.max(0,3-N)*3,H="plain";p>=0&&(L=fp[p][2],H="generator"),x>=0&&(L=cf[x][2],H="coil"),_&&(L=uf[2],H="start"),w&&(L=64,H="beacon");const b=w?rl:eh(y,S),z=f(y,S,P,T,0,L,!0),O=w?0:b===1?n()<.7?1:2:b===2?n()<.65?2:0:n()<.7?0:2,I={col:d,row:v,x:y,z:S,w:P,d:T,top:L,district:b,use:H,solid:z,style:O,tint:n()};if(e.push(I),H==="generator")s.push({x:y,y:L,z:S,district:b}),f(y,S,5.4,3.4,L,L+3,!1),c.push({roof:I,count:2,late:!1}),i.push({kind:"mast",x:y+10,y:L,z:S-10,turn:0,district:b,tint:0});else if(H==="coil"){a.push({x:y,y:L,z:S,district:cf[x][3]}),o.push({x:y+11,y:L,z:S+11,district:b}),c.push({roof:I,count:x===0?1:2,late:!1});for(const[U,D]of[[-1,1],[1,-1]])g(I,y+U*5.2,S+D*5)}else if(H==="start")h={x:y,y:L,z:S+3,district:b},g(I,y-9,S+8),i.push({kind:"mast",x:y+11,y:L,z:S+11,turn:0,district:b,tint:.5});else if(H==="beacon"){const U=f(y,S,21,21,L,L+18,!0),D=f(y,S,12,12,U.top,U.top+16,!0);e.push({col:d,row:v,x:y,z:S,w:21,d:21,top:U.top,district:b,use:H,solid:U,style:0,tint:I.tint}),e.push({col:d,row:v,x:y,z:S,w:12,d:12,top:D.top,district:b,use:H,solid:D,style:0,tint:I.tint}),m={x:y,y:D.top,z:S,district:b},c.push({roof:I,count:3,late:!1})}else{const U=P/2-5,D=T/2-5,X=[[-1,-1],[1,1],[-1,1],[1,-1]],R=1+Math.floor(n()*3);for(let ee=0;ee<R;ee+=1)g(I,y+X[ee][0]*U*(.65+n()*.35),S+X[ee][1]*D*(.65+n()*.35));const V=n();V<.24?r.push({x:y,y:L,z:S,district:b,gas:n()<.4}):V<.4?o.push({x:y,y:L,z:S,district:b}):V<.55?i.push({kind:"sign",x:y,y:L,z:S+T/2-1.6,turn:n()<.5?0:Math.PI,district:b,tint:n()}):V<.68&&i.push({kind:"mast",x:y,y:L,z:S,turn:0,district:b,tint:n()})}}for(const[v,d]of fA){const p=e.find(w=>w.col===v&&w.row===d);if(!p)continue;let x={x:p.x,z:p.z},_=-1;for(let w=0;w<49;w+=1){const E=p.x+(w%7/3-1)*(p.w/2-4),y=p.z+(Math.floor(w/7)/3-1)*(p.d/2-4);let S=9;for(const P of i)P.y===p.top&&(S=Math.min(S,Math.hypot(P.x-E,P.z-y)-(P.kind==="sign"?5:0)));for(const P of[...r,...o])P.y===p.top&&(S=Math.min(S,Math.hypot(P.x-E,P.z-y)));S>_+.2&&(_=S,x={x:E,z:y})}u.push({x:x.x,y:p.top,z:x.z,district:p.district}),f(x.x,x.z,1.7,1.7,p.top,p.top+1.5,!1),c.push({roof:p,count:1,late:!0})}const M=e.filter(v=>v.use!=="beacon");for(const v of M){if(Math.hypot(v.x-h.x,v.z-h.z)<vn*.9)continue;const d=M.find(x=>n()<.5?x.col===v.col+1&&x.row===v.row:x.col===v.col&&x.row===v.row+1);if(!d||n()<.56)continue;const p=(v.top+d.top)/2+3+n()*9;l.push({x:(v.x+d.x)/2+(n()-.5)*6,y:p,z:(v.z+d.z)/2+(n()-.5)*6,district:v.district})}return{roofs:e,solids:t,props:i,drafts:r,generators:s,coils:a,cells:o,start:h,beacon:m,guarded:c,winches:u,moorings:l}}class pA{constructor(e){this.solids=e}floor(e,t,i,r=.25){let s=0;for(const a of this.solids)a.top<=i+.45&&a.top>s&&e>a.x0-r&&e<a.x1+r&&t>a.z0-r&&t<a.z1+r&&(s=a.top);return s}push(e,t,i,r=1.7){let s=null;for(const a of this.solids){if(i>=a.top-.45||i+r<=a.base)continue;const o=e.x-(a.x0-t),l=a.x1+t-e.x,c=e.z-(a.z0-t),u=a.z1+t-e.z;if(o<=0||l<=0||c<=0||u<=0)continue;const h=Math.min(o,l,c,u);h===o?(e.x-=o,s={solid:a,nx:-1,nz:0}):h===l?(e.x+=l,s={solid:a,nx:1,nz:0}):h===c?(e.z-=c,s={solid:a,nx:0,nz:-1}):(e.z+=u,s={solid:a,nx:0,nz:1})}return s}sight(e,t,i=null,r=0){const s=t.x-e.x,a=t.y-e.y,o=t.z-e.z;let l=1;for(const c of this.solids){if(c===i)continue;let u=0,h=l;const m=(f,g,M,v)=>{if(Math.abs(g)<1e-6){(f<M||f>v)&&(h=-1);return}const d=(M-f)/g,p=(v-f)/g;u=Math.max(u,Math.min(d,p)),h=Math.min(h,Math.max(d,p))};m(e.x,s,c.x0-r,c.x1+r),h>=u&&m(e.z,o,c.z0-r,c.z1+r),h>=u&&m(e.y,a,c.base,c.top+r),h>=u&&u<l&&(l=u)}return l}ledge(e,t,i,r){let s=null,a=.62;for(const o of this.solids)if(!(!o.hook||o.top<e.y-7||o.top>e.y+r)&&!(e.x>o.x0-.2&&e.x<o.x1+.2&&e.z>o.z0-.2&&e.z<o.z1+.2)&&!(e.x<o.x0-r||e.x>o.x1+r||e.z<o.z0-r||e.z>o.z1+r))for(let l=10;l<=r+6;l+=6){const c=t.x+i.x*l,u=t.z+i.z*l;let h=Math.min(o.x1,Math.max(o.x0,c)),m=Math.min(o.z1,Math.max(o.z0,u));const f=e.x<o.x0?o.x0:e.x>o.x1?o.x1:null,g=e.z<o.z0?o.z0:e.z>o.z1?o.z1:null;f!==null&&(g===null||Math.abs(e.x-f)>Math.abs(e.z-g))?h=f:g!==null&&(m=g);const M=h-e.x,v=o.top-e.y,d=m-e.z,p=Math.hypot(M,v,d);if(p>r||p<5)continue;const x=h-t.x,_=o.top-t.y,w=m-t.z,E=Math.hypot(x,w)||1,y=Math.hypot(i.x,i.z)||.001,S=Math.acos(Math.max(-1,Math.min(1,(x*i.x+w*i.z)/(E*y)))),P=Math.abs(Math.atan2(_,E)-Math.atan2(i.y,y)),T=S+P*.45+p*.002;if(T>=a)continue;const N={x:e.x,y:e.y+1.2,z:e.z},L={x:h,y:o.top+.3,z:m};this.sight(N,L,o)<.995||(a=T,s={point:{x:h,y:o.top,z:m},solid:o})}return s}}function _n(n,e){const t=new Ty(n);return t.wrapS=Qo,t.wrapT=Qo,e&&(t.colorSpace=ai),t.anisotropy=8,t}function Mn(n){return n.getContext("2d")}const Zt=n=>{const e=Math.max(0,Math.min(255,Math.round(n)));return`rgb(${e}, ${e}, ${e})`};function Is(n,e,t,i,r=0){const s=es(t);for(let a=0;a<90;a+=1){const o=s()*e,l=s()*e,c=e*(.03+s()*.13),u=s()<r?"255, 240, 220":"6, 10, 14";for(const h of[-e,0,e])for(const m of[-e,0,e]){if(o+h+c<0||o+h-c>e||l+m+c<0||l+m-c>e)continue;const f=n.createRadialGradient(o+h,l+m,0,o+h,l+m,c);f.addColorStop(0,`rgba(${u}, ${(i*(.3+s()*.7)).toFixed(3)})`),f.addColorStop(1,`rgba(${u}, 0)`),n.fillStyle=f,n.fillRect(o+h-c,l+m-c,c*2,c*2)}}for(let a=0;a<e*14;a+=1)n.fillStyle=s()<.5?`rgba(0, 0, 0, ${i*.55})`:`rgba(255, 255, 255, ${i*.3})`,n.fillRect(s()*e,s()*e,1+s()*1.6,1+s()*1.6)}function hf(n,e,t){const r=es(t),s=n.canvas2d(1024,1024),a=n.canvas2d(1024,1024),o=n.canvas2d(1024,1024),l=n.canvas2d(1024,1024),c=Mn(s),u=Mn(a),h=Mn(o),m=Mn(l);if(c.fillStyle=e===0?"#8a5e4c":e===1?"#4d7a78":"#8b8c84",c.fillRect(0,0,1024,1024),u.fillStyle=Zt(150),u.fillRect(0,0,1024,1024),h.fillStyle="#000000",h.fillRect(0,0,1024,1024),m.fillStyle=Zt(e===1?120:225),m.fillRect(0,0,1024,1024),e===0)for(let g=0;g<1024;g+=8){for(let M=g/8%2===0?0:-10;M<1024;M+=20){const v=r();c.fillStyle=`rgba(${v<.5?"40, 14, 10":"210, 150, 120"}, ${(r()*.22).toFixed(3)})`,c.fillRect(M,g,19,7),u.fillStyle=Zt(150+v*30),u.fillRect(M,g,19,7)}u.fillStyle=Zt(100),u.fillRect(0,g+7,1024,1)}Is(c,1024,t+3,.16,.25);const f=1024/8;for(let g=0;g<8;g+=1){const M=e===1?"rgba(180, 108, 62, 0.9)":e===0?"rgba(206, 188, 160, 0.55)":"rgba(46, 52, 54, 0.55)";c.fillStyle=M,c.fillRect(0,g*f,1024,e===0?7:10),u.fillStyle=Zt(e===2?70:230),u.fillRect(0,g*f,1024,e===0?7:10);for(let v=0;v<8;v+=1){const d=e===1?8:e===0?34:22,p=v*f+d,x=g*f+(e===1?14:28),_=f-d*2,w=f-(e===1?20:50);c.fillStyle=e===0?"#cdbb9c":e===1?"#a8693f":"#55595a",c.fillRect(p-5,x-5,_+10,w+12),u.fillStyle=Zt(225),u.fillRect(p-5,x-5,_+10,w+12);const E=c.createLinearGradient(p,x,p+_,x+w);if(E.addColorStop(0,"#16292f"),E.addColorStop(.5,"#0b161b"),E.addColorStop(1,"#1d3a40"),c.fillStyle=E,c.fillRect(p,x,_,w),u.fillStyle=Zt(40),u.fillRect(p,x,_,w),m.fillStyle=Zt(45),m.fillRect(p,x,_,w),r()<.62){const P=["255, 190, 104","255, 214, 150","255, 168, 92","190, 236, 224"][Math.floor(r()*4)],T=.45+r()*.55,N=h.createLinearGradient(p,x,p,x+w);N.addColorStop(0,`rgba(${P}, ${T.toFixed(2)})`),N.addColorStop(1,`rgba(${P}, ${(T*.45).toFixed(2)})`),h.fillStyle=N,h.fillRect(p,x,_,w),h.fillStyle="rgba(0, 0, 0, 0.7)";const L=r();L<.35?h.fillRect(p,x,_,w*(.2+r()*.4)):L<.6&&(h.fillRect(p,x,_*.22,w),h.fillRect(p+_*.78,x,_*.22,w))}c.fillStyle=e===0?"#cdbb9c":e===1?"#7c4c30":"#3c4244",h.fillStyle="#000000",u.fillStyle=Zt(170);const y=e===1?[[p+_/3-1,x,3,w],[p+_*2/3-1,x,3,w]]:[[p+_/2-2,x,4,w],[p,x+w*.45,_,4]];for(const[P,T,N,L]of y)c.fillRect(P,T,N,L),h.fillRect(P,T,N,L),u.fillRect(P,T,N,L);const S=c.createLinearGradient(0,x+w,0,x+w+26);S.addColorStop(0,"rgba(8, 12, 14, 0.4)"),S.addColorStop(1,"rgba(8, 12, 14, 0)"),c.fillStyle=S,c.fillRect(p,x+w+7,_,20)}}return{map:_n(s,!0),bump:_n(a,!1),glow:_n(o,!0),rough:_n(l,!1)}}function mA(n,e){const i=es(77+e*31),r=n.canvas2d(1024,1024),s=n.canvas2d(1024,1024),a=n.canvas2d(1024,1024),o=Mn(r),l=Mn(s),c=Mn(a);o.fillStyle=e===0?"#565f60":e===1?"#77786f":"#6f736c",o.fillRect(0,0,1024,1024),l.fillStyle=Zt(128),l.fillRect(0,0,1024,1024),c.fillStyle=Zt(e===0?205:232),c.fillRect(0,0,1024,1024);const u=(m,f,g)=>{for(let M=0;M<m;M+=1){const v=i()*1024,d=i()*1024,p=i(),x=f*(.6+i()*.8);o.fillStyle=p<.5?`rgba(20, 28, 32, ${g})`:`rgba(206, 206, 190, ${g*.7})`,o.fillRect(v,d,x,x),l.fillStyle=Zt(85+p*110),l.fillRect(v,d,x,x)}};if(e===0){u(11e3,2,.16);const m=1024/12;for(let f=0;f<12;f+=1){const g=f*m,M=i();o.fillStyle=`rgba(${M<.5?"18, 26, 30":"176, 184, 176"}, ${(.05+i()*.1).toFixed(3)})`,o.fillRect(g,0,m,1024),o.fillStyle="rgba(14, 20, 23, 0.75)",o.fillRect(g,0,5,1024),l.fillStyle=Zt(205),l.fillRect(g,0,6,1024),c.fillStyle=Zt(95),c.fillRect(g,0,6,1024);const v=i()*1024;o.fillRect(g,v,m,5),l.fillRect(g,v,m,6)}for(let f=0;f<9;f+=1){const g=40+i()*90,M=40+i()*90,v=i()*(1024-g),d=i()*(1024-M),p=i()<.35;o.fillStyle=p?"rgba(188, 198, 196, 0.6)":"rgba(30, 38, 42, 0.7)",o.fillRect(v,d,g,M),l.fillStyle=Zt(165),l.fillRect(v,d,g,M),c.fillStyle=Zt(p?110:170),c.fillRect(v,d,g,M),o.strokeStyle="rgba(12, 17, 20, 0.7)",o.lineWidth=4,o.strokeRect(v,d,g,M)}}else if(e===1){for(let f=0;f<20;f+=1)for(let g=0;g<20;g+=1){const M=i();o.fillStyle=M<.1?"rgba(150, 92, 66, 0.42)":M<.5?`rgba(24, 32, 36, ${(i()*.3).toFixed(3)})`:`rgba(226, 220, 200, ${(i()*.16).toFixed(3)})`,o.fillRect(g*51.2+2,f*51.2+2,51.2-4,51.2-4),l.fillStyle=Zt(140+M*50),l.fillRect(g*51.2+3,f*51.2+3,51.2-6,51.2-6),c.fillStyle=Zt(180+i()*60),c.fillRect(g*51.2+2,f*51.2+2,51.2-4,51.2-4)}for(let f=0;f<=20;f+=1)o.fillStyle="rgba(18, 24, 26, 0.6)",o.fillRect(f*51.2-2,0,4,1024),o.fillRect(0,f*51.2-2,1024,4);u(6e3,2,.14)}else{u(26e3,3.4,.3);for(let m=0;m<1024;m+=16)o.fillStyle=i()<.5?"#6d5a42":"#7d6a4e",o.fillRect(1024*.2,m,96,11),l.fillStyle=Zt(225),l.fillRect(1024*.2,m,96,11),c.fillStyle=Zt(150),c.fillRect(1024*.2,m,96,11)}Is(o,1024,78+e,.17,.2);const h=e===2?4:6;for(let m=0;m<h;m+=1){const f=i()*1024,g=i()*1024;for(let M=0;M<9;M+=1){const v=f+(i()-.5)*190,d=g+(i()-.5)*110,p=18+i()*62;for(const x of[-1024,0,1024])for(const _ of[-1024,0,1024]){if(v+x+p<0||v+x-p>1024||d+_+p<0||d+_-p>1024)continue;const w=(E,y,S)=>{const P=E.createRadialGradient(v+x,d+_,0,v+x,d+_,p);P.addColorStop(0,`rgba(${y}, ${S})`),P.addColorStop(.35,`rgba(${y}, ${S*.8})`),P.addColorStop(.7,`rgba(${y}, ${S*.3})`),P.addColorStop(1,`rgba(${y}, 0)`),E.fillStyle=P,E.fillRect(v+x-p,d+_-p,p*2,p*2)};w(o,"17, 27, 31",.42),w(l,"150, 150, 150",.5),w(c,"74, 74, 74",.6)}}}return{map:_n(r,!0),bump:_n(s,!1),rough:_n(a,!1)}}let fc=null;function ts(n){if(fc)return fc;const e=256,t=es(12),i=n.canvas2d(e,e),r=n.canvas2d(e,e),s=Mn(i),a=Mn(r);s.fillStyle="#d6d3cb",s.fillRect(0,0,e,e);for(let o=0;o<e;o+=1){const l=.5+.5*Math.sin(o/e*Math.PI*16);a.fillStyle=Zt(90+l*120),a.fillRect(o,0,1,e),s.fillStyle=`rgba(20, 26, 30, ${(.22*(1-l)).toFixed(3)})`,s.fillRect(o,0,1,e)}for(let o=0;o<70;o+=1){s.strokeStyle=`rgba(${t()<.5?"255, 250, 240":"40, 30, 26"}, ${(t()*.3).toFixed(3)})`,s.lineWidth=.6+t(),s.beginPath();const l=t()*e,c=t()*e;s.moveTo(l,c),s.lineTo(l+(t()-.5)*60,c+(t()-.5)*24),s.stroke()}return Is(s,e,13,.14,.2),fc={map:_n(i,!0),bump:_n(r,!1)},fc}let dc=null;function th(n){if(dc)return dc;const e=128,t=n.canvas2d(e,e),i=n.canvas2d(e,e),r=Mn(t),s=Mn(i);r.fillStyle="#ece8e0",r.fillRect(0,0,e,e),s.fillStyle=Zt(128),s.fillRect(0,0,e,e);for(let a=0;a<e;a+=4)r.fillStyle="rgba(40, 40, 46, 0.13)",r.fillRect(a,0,1.5,e),r.fillRect(0,a,e,1.5),s.fillStyle="rgba(20, 20, 20, 0.5)",s.fillRect(a,0,1.5,e),s.fillRect(0,a,e,1.5);return Is(r,e,41,.08,.3),dc={map:_n(t,!0),bump:_n(i,!1)},dc}function gA(n){const t=n.canvas2d(256,256),i=Mn(t);for(let r=0;r<8;r+=1){i.fillStyle=r%2===0?"#ef6a45":"#f6ead2",i.fillRect(r*256/8,0,256/8,256),i.fillStyle="rgba(60, 30, 24, 0.55)";for(let s=0;s<256;s+=8)i.fillRect(r*256/8,s,1.5,5)}return Is(i,256,5,.06,.4),_n(t,!0)}function vA(n){const t=n.canvas2d(512,512),i=n.canvas2d(512,512),r=Mn(t),s=Mn(i);r.fillStyle="#2f3b40",r.fillRect(0,0,512,512),r.fillStyle="#5a6260",r.fillRect(64,64,384,384),r.fillStyle="#c9b98a";for(let a=0;a<512;a+=32)r.fillRect(a,0,16,3),r.fillRect(0,a,3,16),r.fillRect(a,509,16,3),r.fillRect(509,a,3,16);Is(r,512,9,.2,.1),s.fillStyle="#000000",s.fillRect(0,0,512,512);for(let a=0;a<4;a+=1)for(const[o,l]of[[64+a*128,52],[64+a*128,460],[52,64+a*128],[460,64+a*128]]){const c=s.createRadialGradient(o,l,0,o,l,62);c.addColorStop(0,"rgba(255, 214, 150, 1)"),c.addColorStop(.12,"rgba(255, 176, 96, 0.7)"),c.addColorStop(1,"rgba(255, 150, 70, 0)"),s.fillStyle=c,s.fillRect(o-62,l-62,124,124)}return{map:_n(t,!0),glow:_n(i,!0)}}function xA(n){const t=n.canvas2d(256,256),i=Mn(t),r=i.createImageData(256,256);for(let s=0;s<256;s+=1)for(let a=0;a<256;a+=1){const o=a/256*Math.PI*2,l=s/256*Math.PI*2,c=Math.sin(o*3+Math.sin(l*2)*1.4)+Math.sin(l*5+Math.sin(o*2)*1.8)*.8+Math.sin(o*7-l*6)*.4,u=Math.max(0,Math.min(255,128+c*44)),h=(s*256+a)*4;r.data[h]=u,r.data[h+1]=u,r.data[h+2]=u,r.data[h+3]=255}return i.putImageData(r,0,0),_n(t,!1)}function yA(n){const e=n.canvas2d(512,512),t=Mn(e);return[["PELL & DAUGHTERS","#12393d","#ffd08a"],["QUAY LAUNDRY","#6e2f22","#ffe9c8"],["TALLOW TEA","#d8c69c","#7a2f20"],["NIGHT FERRY","#0f2630","#8ff0dc"]].forEach(([r,s,a],o)=>{t.fillStyle=s,t.fillRect(0,o*128,512,128),t.strokeStyle=a,t.lineWidth=5,t.strokeRect(10,o*128+10,492,108),t.fillStyle=a,t.font="800 50px Georgia, serif",t.textAlign="center",t.textBaseline="middle",t.fillText(r,256,o*128+66,460)}),Is(t,512,61,.07,.1),_n(e,!0)}function qy(n){const e=n.canvas2d(128,128),t=Mn(e),i=t.createRadialGradient(64,64,0,64,64,64);return i.addColorStop(0,"rgba(255, 255, 255, 1)"),i.addColorStop(.25,"rgba(255, 255, 255, 0.4)"),i.addColorStop(1,"rgba(255, 255, 255, 0)"),t.fillStyle=i,t.fillRect(0,0,128,128),_n(e,!0)}const Yy=-40,_A=420;function dv(n,e,t){return{value:new Ht(n,e,Yy,t)}}function pc(n,e,t){const i={value:t};n.onBeforeCompile=r=>{r.uniforms.uWave=e,r.uniforms.uDim=i,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSpot;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSpot = position;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSpot;
uniform vec4 uWave;
uniform float uDim;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
  vec3 waveCell = floor(vSpot / vec3(3.0, 3.5, 3.0));
  float waveLate = fract(sin(dot(waveCell, vec3(12.9, 78.2, 37.7))) * 4375.5) * 26.0;
  float waveGap = uWave.z - distance(vSpot.xz, uWave.xy) - waveLate;
  float waveOn = smoothstep(0.0, 5.0, waveGap);
  totalEmissiveRadiance *= mix(uDim, 1.0, waveOn) + waveOn * uWave.w * exp(-waveGap * 0.09);`)}}class Et{constructor(){this.pieces=[]}add(e,t,i,r,s,a=0,o=0,l=0){const c=e.index?e.toNonIndexed():e.clone();c.applyMatrix4(new Tt().compose(new B(t,i,r),new Ps().setFromEuler(new Bi(a,o,l)),new B(1,1,1)));const u=new Ve(s),h=c.attributes.position.count,m=new Float32Array(h*3);for(let f=0;f<h;f+=1)m[f*3]=u.r,m[f*3+1]=u.g,m[f*3+2]=u.b;c.setAttribute("color",new Yt(m,3)),this.pieces.push(c)}build(e,t=!0){const i=new ft(this.pieces.length>0?hA(this.pieces):new At,e);return i.castShadow=t,i.receiveShadow=!0,this.pieces=[],i}}class pv{constructor(){this.batches=new Map}add(e,t,i,r,s,a=0,o=0,l=0){const c=vn*2.75,u=Math.floor((t+c*2)/c)*10+Math.floor((r+c*2)/c);let h=this.batches.get(u);h||(h=new Et,this.batches.set(u,h)),h.add(e,t,i,r,s,a,o,l)}build(e,t){for(const i of this.batches.values())e.add(i.build(t))}}function MA(n,e,t,i,r,s,a){const o=[],l=[],c=[],u=(g,M,v,d,p,x,_)=>{const w=_/i,E=e/r,y=[[g,0,M,0,0],[v,0,d,w,0],[v,e,d,w,E],[g,0,M,0,0],[v,e,d,w,E],[g,e,M,0,E]];for(const[S,P,T,N,L]of y)o.push(S,P,T),l.push(p,0,x),c.push(N+s,L+a)},h=n/2,m=t/2;u(-h,m,h,m,0,1,n),u(h,-m,-h,-m,0,-1,n),u(h,m,h,-m,1,0,t),u(-h,-m,-h,m,-1,0,t);const f=new At;return f.setAttribute("position",new tt(o,3)),f.setAttribute("normal",new tt(l,3)),f.setAttribute("uv",new tt(c,2)),f}function SA(n,e,t,i,r,s){const o=i+s*(r+.75);for(let l=0;l<5;l+=1){const c=t-2.9-l*3.5;if(c<8)return;n.add(new Be(5,.1,1.4),e,c,o,3814192),n.add(new Be(5,.07,.07),e,c+1,o+s*.68,3814192),n.add(new Be(5,.05,.05),e,c+.5,o+s*.68,3814192);for(let u=0;u<6;u+=1)n.add(new Be(.06,1,.06),e-2.5+u,c+.5,o+s*.68,3814192);l<4&&n.add(new Be(.7,.08,4.6),e+(l%2===0?.4:-.4),c-1.75,o,4865848,(l%2===0?1:-1)*.86,Math.PI/2)}}function wA(n,e,t,i,r,s,a,o,l,c){if(i==="beacon")return;const u=r+(t()<.5?1:-1)*(o/2-1.1),h=a+(t()<.5?1:-1)*(l/2-1.1),m=c===1?11561536:8360072;n.add(new Ge(.11,.11,l-4,8),u,s+.22,a,m,Math.PI/2),n.add(new Ge(.07,.07,o-4,8),r,s+.18,h,6056552,0,0,Math.PI/2);for(let g=-2;g<=2;g+=1)n.add(new Be(.34,.16,.16),u,s+.08,a+g*(l-5)/4,3884098);const f=3+Math.floor(t()*4);for(let g=0;g<f;g+=1){const M=t()<.5,v=t()<.5?1:-1,d=M?r+v*(o/2-1.9-t()):r+(t()-.5)*(o-6),p=M?a+(t()-.5)*(l-6):a+v*(l/2-1.9-t()),x=t();if(x<.24)n.add(new Ge(.17,.19,.5,10),d,s+.25,p,9214613),n.add(new Hi(.34,.22,10),d,s+.64,p,5859434);else if(x<.44){n.add(new Ge(.03,.04,3,5),d,s+1.5,p,12042426);for(let _=0;_<4;_+=1)n.add(new Be(1.3-_*.24,.035,.035),d,s+2.9-_*.24,p,12042426,0,t()*.2+g)}else if(x<.6){n.add(new Be(1.7,.36,.6),d,s+.18,p,9068350,0,g);for(let _=0;_<4;_+=1)e.add(new I0(.2+t()*.1,0),d+Math.cos(g)*(_-1.5)*.38,s+.46,p-Math.sin(g)*(_-1.5)*.38,_%2===0?5212764:7053418)}else if(x<.76)n.add(new Be(.7,.45,.5),d,s+.22,p,10123856,0,g*1.3),n.add(new Ge(.17,.13,.3,10),d+.7,s+.15,p+.2,11121840);else if(x<.9)e.add(new Be(.62,.05,1),d,s+.36,p,g%2===0?14707272:4165514,.3,g),n.add(new Be(.7,.05,.05),d,s+.18,p,9072460,0,g);else{for(const _ of[-1,1])n.add(new Ge(.42,.42,.06,14),d,s+.42,p+_*.2,10123856,Math.PI/2);n.add(new Ge(.24,.24,.36,12),d,s+.42,p,2831158,Math.PI/2)}}}const mv=[16777215,14203040,12560284,15125940,11056304],EA=new Ve(16758123);function TA(n,e,t){const i=es(5150),r=[0,0,0,0],s=[0,0,0,0],a=[0,1,2].map(b=>{const z=t.generators.find(O=>O.district===b)??t.generators[0];return dv(z.x,z.z,n.reducedMotion?0:1.1)});a.push(dv(t.beacon.x,t.beacon.z,n.reducedMotion?0:1.1));const o=[],l=[hf(n,0,301),hf(n,1,302),hf(n,2,303)],c=[0,1,2].map(b=>mA(n,b)),u=c[2],h=ts(n),m=[0,1,2,3].map(()=>l.map(()=>new Et)),f=[new Et,new Et,new Et],g=new pv,M=[0,1,2,3].map(()=>new Et),v=new Et,d=new pv;for(const b of t.roofs){const{w:z,d:O,x:I,z:U}=b,D=b.solid.base,X=b.top-D,R=Math.floor(i()*8)/8,V=new Ve(mv[Math.floor(b.tint*mv.length)]);m[b.district][b.style].add(MA(z,X,O,24,28,R,-(X/28)),I,D,U,V);const ee=new xi(z,O).rotateX(-Math.PI/2),K=ee.attributes.uv,j=i(),ce=i();for(let ye=0;ye<K.count;ye+=1)K.setXY(ye,K.getX(ye)*z/14+j,K.getY(ye)*O/14+ce);f[b.use==="start"?1:b.use==="plain"?Math.floor(i()*3):b.use==="coil"?0:1].add(ee,I,b.top+.01,U,new Ve(16777215).lerp(V,.35));const le=b.use==="beacon"?14267530:b.style===1?12089936:12171176;if(d.add(new Be(z+.9,.7,.8),I,b.top-.05,U+O/2,le),d.add(new Be(z+.9,.7,.8),I,b.top-.05,U-O/2,le),d.add(new Be(.8,.7,O-.7),I+z/2,b.top-.05,U,le),d.add(new Be(.8,.7,O-.7),I-z/2,b.top-.05,U,le),b.style!==1)for(const[ye,We]of[[-1,-1],[1,-1],[-1,1],[1,1]])d.add(new Be(1.3,X-.6,1.3),I+ye*z/2,D+X/2-.4,U+We*O/2,new Ve(le).multiplyScalar(.62));const de=new Ve(le).multiplyScalar(.78);for(const ye of[-1,1])d.add(new Be(z+1.5,.35,.9),I,b.top-.62,U+ye*O/2,de),d.add(new Be(.9,.35,O+1.5),I+ye*z/2,b.top-.62,U,de);if(b.style===0&&b.use!=="beacon"&&i()<.5&&SA(g,I+(Math.floor(i()*3)-1)*6,b.top,U,O/2,i()<.5?1:-1),b.style!==1)for(let ye=0;ye<2;ye+=1){if(i()<.35)continue;const We=i()<.5?1:-1,Ne=Math.floor(i()*Math.floor(z/3-1)),Ce=1+Math.floor(i()*6);v.add(new xi(1.25,1.9),I-We*z/2+We*(Ne*3+1.5),b.top-Ce*3.5-1.85,U+We*(O/2+.03),[16757854,16752708,16764810][Math.floor(i()*3)],0,We>0?0:Math.PI)}wA(g,d,i,b.use,I,b.top,U,z,O,b.style)}m.forEach((b,z)=>b.forEach((O,I)=>{const U=l[I],D=new dt({map:U.map,bumpMap:U.bump,bumpScale:2.2,roughnessMap:U.rough,roughness:1,metalness:I===1?.35:.06,emissiveMap:U.glow,emissive:16777215,emissiveIntensity:1.35,vertexColors:!0});pc(D,a[z],.011),e.add(O.build(D))})),f.forEach((b,z)=>{const O=c[z];e.add(b.build(new dt({map:O.map,bumpMap:O.bump,bumpScale:z===1?1.5:1.1,roughnessMap:O.rough,roughness:1,metalness:.06,envMapIntensity:.9,vertexColors:!0}),!1))});const p=new dt({color:3811868,map:h.map,emissive:16757854,emissiveMap:h.map,emissiveIntensity:.9,roughness:.5,vertexColors:!0});e.add(v.build(p,!1));const x=new dt({map:h.map,bumpMap:h.bump,bumpScale:.5,roughness:.62,metalness:.3,vertexColors:!0}),_=[0,1,2,3].map(()=>new Et);for(const b of t.props){const{x:z,y:O,z:I}=b;if(b.kind!=="sign"&&o.push({x:z,y:O,z:I,wide:b.kind==="shed"?7:b.kind==="skylight"?6.4:b.kind==="cooler"?4.8:b.kind==="tank"?5.6:3,deep:b.kind==="shed"?5.6:b.kind==="skylight"?5:b.kind==="cooler"?3.6:b.kind==="tank"?5.6:3}),b.kind==="shed")g.add(new Be(4,2.8,3),z,O+1.4,I,b.tint<.5?10250832:9081740),g.add(new Be(4.6,.25,3.6),z,O+2.9,I,3951437),g.add(new Be(1.1,2.1,.12),z+.6,O+1.05,I+1.52,3040356),M[b.district].add(new Be(.5,.22,.16),z+.6,O+2.4,I+1.56,16777215);else if(b.kind==="tank"){for(const[U,D]of[[-1,-1],[1,-1],[-1,1],[1,1]])g.add(new Ge(.1,.12,2.4,6),z+U,O+1.2,I+D,3424319);g.add(new Ge(1.6,1.7,3.2,18),z,O+3.9,I,b.tint<.5?10842444:6259840),g.add(new Hi(1.85,1.1,18),z,O+6,I,4938328);for(const U of[2.8,3.9,5])g.add(new dn(1.68,.06,5,20),z,O+U,I,3095098,Math.PI/2)}else if(b.kind==="cooler")g.add(new Be(2.8,1.4,2),z,O+.85,I,10465450),g.add(new Ge(.62,.62,.2,14),z-.65,O+1.62,I,2568239),g.add(new Ge(.62,.62,.2,14),z+.65,O+1.62,I,2568239),g.add(new Ge(.16,.16,3,8),z+2.4,O+.3,I,11561536,0,0,Math.PI/2);else if(b.kind==="stack")g.add(new Be(1.3,3.4,1.3),z,O+1.7,I,9592906),g.add(new Be(1.6,.3,1.6),z,O+3.5,I,12365460),g.add(new Ge(.28,.36,.7,10),z-.3,O+3.95,I,11561536),g.add(new Ge(.28,.36,.6,10),z+.32,O+3.9,I,11561536);else if(b.kind==="skylight")g.add(new Be(4,.6,2.8),z,O+.3,I,12167562),M[b.district].add(new Ge(.2,1.7,.7,4,1),z,O+.85,I,16777215,0,Math.PI/4);else if(b.kind==="mast"){const U=11+b.tint*5;for(let D=0;D<3;D+=1){const X=D/3*Math.PI*2;g.add(new Ge(.05,.08,U,5),z+Math.cos(X)*.5,O+U/2,I+Math.sin(X)*.5,12866863)}for(let D=1;D<U;D+=1.4)g.add(new dn(.5,.035,4,3),z,O+D,I,D%2.8<1.4?15327176:12866863,Math.PI/2);M[b.district].add(new Mt(.28,10,8),z,O+U+.2,I,16777215)}else{const U=new xi(13,3.3),D=U.attributes.uv,X=Math.floor(b.tint*4);for(let R=0;R<D.count;R+=1)D.setY(R,(D.getY(R)+X)/4);_[b.district].add(U,z,O+4.2,I+.12,16777215),_[b.district].add(U,z,O+4.2,I-.12,16777215,0,Math.PI),g.add(new Be(13.4,3.7,.18),z,O+4.2,I,3621962);for(const R of[-5,0,5])g.add(new Ge(.09,.09,3,6),z+R,O+1.4,I,3095098),g.add(new Ge(.06,.06,4.2,6),z+R,O+1.8,I-1.4,3095098,-.75)}}for(const b of t.drafts){g.add(new Ge(2.1,2.4,.8,24,1,!0),b.x,b.y+.4,b.z,b.gas?13072964:8361873),g.add(new dn(2.1,.16,8,28),b.x,b.y+.8,b.z,b.gas?14721128:12044480,Math.PI/2);for(let z=0;z<6;z+=1)g.add(new Be(4,.08,.12),b.x,b.y+.72,b.z,2765876,0,z/6*Math.PI)}for(let b=0;b<t.roofs.length;b+=1){const z=t.roofs[b],O=t.roofs[b+1];if(!O||z.row!==O.row||O.col!==z.col+1||i()<.55||z.use==="beacon"||O.use==="beacon")continue;const I=new B(z.x+z.w/2,z.top-.4,z.z),U=new B(O.x-O.w/2,O.top-.4,O.z),D=new B().addVectors(I,U).multiplyScalar(.5);D.y-=4;const X=new P0(I,D,U);d.add(new D0(X,14,.05,4).translate(-D.x,0,-D.z),D.x,0,D.z,1844777);const R=Math.floor(I.distanceTo(U)/1.5);for(let V=1;V<R;V+=1){const ee=X.getPoint(V/R);M[z.district].add(new Mt(.15,7,5),ee.x,ee.y-.16,ee.z,[16777215,16767400,16751992,11071712][V%4])}}g.build(e,x),d.build(e,new dt({map:u.map,bumpMap:u.bump,bumpScale:.7,roughness:.85,vertexColors:!0}));const w=yA(n);for(let b=0;b<4;b+=1){const z=new dt({map:h.map,color:14206112,emissive:EA,emissiveMap:h.map,emissiveIntensity:2.6,roughness:.35,metalness:.1,vertexColors:!0});pc(z,a[b],.012),e.add(M[b].build(z,!1));const O=new dt({map:w,emissiveMap:w,emissive:16777215,emissiveIntensity:.95,roughness:.6,vertexColors:!0});pc(O,a[b],.02),e.add(_[b].build(O,!1))}const E=vA(n),y=[0,1,2,3].map(()=>new Et);for(let b=-li;b<=li;b+=1)for(let z=-li;z<=li;z+=1)y[eh(z*vn,b*vn)].add(new xi(vn,vn).rotateX(-Math.PI/2),z*vn,0,b*vn,16777215);y.forEach((b,z)=>{const O=new dt({map:E.map,emissiveMap:E.glow,emissive:16777215,emissiveIntensity:2.3,roughness:.4,metalness:.1,vertexColors:!0});pc(O,a[z],0),e.add(b.build(O,!1))});const S=vn*(li+.5),P=xA(n);P.repeat.set(70,70);const T=new ft(new xi(1700,1700).rotateX(-Math.PI/2),new dt({color:930360,bumpMap:P,bumpScale:5,roughness:.24,metalness:.45}));T.position.y=-3,e.add(T);const N=new ft(new Be(S*2+12,6,S*2+12),new dt({map:u.map,bumpMap:u.bump,color:8358534,roughness:.9}));N.position.y=-3.1,e.add(N);const L=new Et,H=new Et;for(let b=0;b<90;b+=1){const z=b/90*Math.PI*2+i()*.05,O=400+i()*90,I=24+i()*80*(.6+.4*Math.sin(z*3)),U=18+i()*26,D=18+i()*20,X=Math.cos(z)*O,R=Math.sin(z)*O;if(L.add(new Be(U,I,D),X,I/2-3,R,5139052,0,-z),I>50){const V=I*(.14+i()*.14);L.add(new Be(U*.6,V,D*.6),X,I-3+V/2,R,5139052,0,-z),i()<.6&&L.add(new Hi(U*.14,V*1.5,6),X,I-3+V*1.75,R,5139052)}else i()<.5&&L.add(new Ge(2.4,2.4,6,8),X,I+2,R,5918792);for(let V=0;V<3;V+=1)i()<.55&&H.add(new xi(1.5,2.2),Math.cos(z)*(O-D*.52-12)+(i()-.5)*U*Math.sin(z),4+i()*(I-8),Math.sin(z)*(O-D*.52-12)+(i()-.5)*U*Math.cos(z),i()<.8?9067050:3959398,0,-z-Math.PI/2)}for(let b=0;b<5;b+=1){const z=-130+b*62,O=-S-26;for(const I of[-6,6])for(const U of[-6,6])L.add(new Be(1.3,58,1.3),z+I,26,O+U,12607546);L.add(new Be(5,5,62),z,57,O-8,12607546),L.add(new Be(7,5,8),z,52,O+2,3491658),L.add(new Be(.4,26,.4),z,42,O-30,2107691)}return e.add(L.build(new dt({map:u.map,bumpMap:u.bump,roughness:.9,vertexColors:!0}),!1)),e.add(H.build(new ei({vertexColors:!0,fog:!1,side:sn}),!1)),{power:r,patches:o,setPower(b,z){s[b]=z?1:0,z&&(a[b].value.z=0)},reset(){s.fill(0),r.fill(0);for(const b of a)b.value.z=Yy},update(b,z,O,I){for(let U=0;U<4;U+=1){r[U]+=(s[U]-r[U])*Math.min(1,b*1.6);const D=a[U].value;s[U]>0&&(D.z=Math.min(_A,D.z+b*(34+D.z*.5)))}p.emissiveIntensity=.95+Math.sin(z*7.3)*.1+Math.sin(z*12.7)*.08,P.offset.set(z*.012,z*.007);for(const U of t.drafts){if(!U.gas&&r[U.district]<.5||Math.hypot(U.x-O.x,U.z-O.z)>110||Math.random()>b*16)continue;const D=Math.random()*Math.PI*2,X=Math.random()*1.9;I.emit({x:U.x+Math.cos(D)*X,y:U.y+1,z:U.z+Math.sin(D)*X,vx:Math.cos(D)*.5,vy:7+Math.random()*7,vz:Math.sin(D)*.5,life:1.6+Math.random()*1.4,size:2.4+Math.random()*1.6,r:.04,g:.052,b:.05,drag:.15})}}}}const bA=`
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
}`;function Ru(n,e,t=1.6){const i=new Ve(n),r={value:e};return{material:new yn({uniforms:{uColour:{value:i},uStrength:r,uSoft:{value:t}},vertexShader:bA,fragmentShader:AA,transparent:!0,blending:Ti,depthWrite:!1,side:sn}),colour:i,strength:r}}function Cu(n,e){const t=n.attributes.position,i=new Float32Array(t.count);for(let r=0;r<t.count;r+=1)i[r]=Math.max(0,e(t.getX(r),t.getY(r),t.getZ(r)));return n.setAttribute("aFade",new Yt(i,1)),n}const Yc=4.6,oo=6.4,RA=142,gv=[330,250,175];class CA{constructor(e,t,i,r,s){this.plan=i,this.ground=r,this.light=s,this.at=new B,this.state="far",this.watch=0,this.group=new Xt,this.fans=[],this.drums=[],this.cables=[],this.shafts=[],this.pool=new B,this.strikeAt=new B,this.strikeIn=0,this.holding=!1,this.cool=0,this.near=0,this.from=new B,this.to=new B,this.down=new B(0,-1,0);const a=ts(e),o=new dt({map:a.map,bumpMap:a.bump,bumpScale:.7,roughness:.5,metalness:.45,vertexColors:!0,emissive:2376266,emissiveIntensity:.35});this.lamps=new dt({map:a.map,color:8003608,emissive:16730668,emissiveIntensity:4,fog:!1});const l=new Et,c=62,u=w=>10.2*Math.pow(Math.max(0,1-Math.pow(Math.abs(w*2-.9)/1.12,2.3)),.62),h=[9325108,3955302,12089674,3098192,14272416,4481130,10705466,3559514,12159578,3098192];h.forEach((w,E)=>{const y=[];for(let S=0;S<=3;S+=1){const P=(E+S/3)/h.length;y.push(new Ae(u(P)+(S===0||S===3?.1:0),(P-.5)*c))}l.add(new za(y,26),0,0,0,w,Math.PI/2),E>0&&l.add(new dn(u(E/h.length)+.12,.2,5,30),0,0,(E/h.length-.5)*c,14195292)}),l.add(new Hi(1.9,6.5,14),0,-.8,c/2+.2,12946005,Math.PI/2+.18);for(let w=0;w<4;w+=1){const E=w/4*Math.PI*2+Math.PI/4;l.add(new Be(.35,9.5,8),Math.sin(E)*7,Math.cos(E)*7,-c/2+4.5,w%2===0?14272416:9325108,0,0,-E)}l.add(new Be(4.6,3,19),0,-11.6,3,6048314),l.add(new Be(5.2,.4,20),0,-10,3,14195292),l.add(new Ge(2.3,2.3,4.6,16,1,!1,0,Math.PI),0,-13,12.5,6048314,0,0,Math.PI/2);for(const[w,E]of[[-1.8,-4],[1.8,-4],[-1.8,10],[1.8,10]])l.add(new Ge(.1,.1,4,6),w,-8.6,E,2831682);for(let w=0;w<9;w+=1)l.add(new dn(.8+w%3*.25,.22,6,14),w*7%5-2,-13.8-w%2*.6,-4+w*1.5,14715466,w,w*2);const m=l.build(o);this.group.add(m);const f=new Et;for(const w of[-1,1]){f.add(new Mt(1.1,16,12),w*4.4,2.2,c/2-5.5,16777215);for(let E=0;E<6;E+=1)f.add(new Be(.12,.8,1.2),w*2.36,-11.4,-4+E*2.8,16777215);f.add(new Mt(.5,10,8),w*9.6,0,-4,16777215)}f.add(new Mt(.8,12,10),0,9,-c/2+8,16777215),this.lamps.vertexColors=!0,this.group.add(f.build(this.lamps,!1));const g=new Et;for(let w=0;w<3;w+=1)g.add(new Be(6,.5,.12),0,0,0,14721128,.3,0,w/3*Math.PI);g.add(new Mt(.6,10,8),0,0,0,2831682);const M=g.build(o).geometry;for(const[w,E]of[[-9.5,-13],[9.5,-13],[-10.5,9],[10.5,9]]){const y=new ft(M,o);y.position.set(w,-4,E),this.group.add(y),this.fans.push(y)}this.group.traverse(w=>{w.frustumCulled=!1}),this.group.name="airship",t.add(this.group);const v=Cu(new Ge(.06,1,1,56,8,!0).translate(0,-.5,0),(w,E)=>.3+Math.pow(Math.max(0,1+E),1.5));this.coneLook=Ru(16767392,.24,1.8),this.cone=new ft(v,this.coneLook.material),this.cone.frustumCulled=!1,this.cone.renderOrder=4,this.ringLook=new ei({color:16734774,transparent:!0,opacity:.9,blending:Ti,depthWrite:!1,side:sn,fog:!1}),this.ring=new ft(new N0(.93,1,44).rotateX(-Math.PI/2),this.ringLook),this.ring.name="strike-ring",this.ring.renderOrder=4,t.add(this.cone,this.ring),this.winches=i.winches.map(w=>({at:{x:w.x,y:w.y,z:w.z},cut:!1,charge:0}));const d=new Et;d.add(new Be(2,.3,2),0,.15,0,3098192);for(const w of[-1,1])d.add(new Be(.2,1.3,1.2),w*.85,.8,0,12867375);const p=new Et;p.add(new Ge(.42,.42,1.5,18),0,0,0,14195292,0,0,Math.PI/2);for(const w of[-1,1])p.add(new dn(.56,.08,6,22),w*.7,0,0,15327172,0,Math.PI/2);p.add(new Be(.1,1.5,.14),1.1,0,0,15327172);const x=d.build(o).geometry,_=p.build(o).geometry;this.cableLook=new dt({map:a.map,color:10119752,emissive:16734768,emissiveIntensity:1.4,roughness:.5,metalness:.4}),this.shaftLook=new ei({color:16738888,transparent:!0,opacity:.3,blending:Ti,depthWrite:!1,side:sn,fog:!1});for(const w of this.winches){const E=new ft(x,o);E.position.set(w.at.x,w.at.y,w.at.z),E.castShadow=!0,E.receiveShadow=!0;const y=new ft(_,o);y.position.set(w.at.x,w.at.y+1.05,w.at.z),y.castShadow=!0;const S=new ft(new Ge(.16,.16,1,7).translate(0,.5,0),this.cableLook);S.frustumCulled=!1;const P=new ft(new Ge(.55,.55,1,10,1,!0).translate(0,.5,0),this.shaftLook);P.frustumCulled=!1,P.renderOrder=3,t.add(E,y,S,P),this.drums.push(y),this.cables.push(S),this.shafts.push(P)}this.reset()}reset(){this.state="far",this.watch=0,this.strikeIn=0,this.cool=3,this.near=gv[0];for(const e of this.winches)e.cut=!1,e.charge=0;this.pool.set(0,64,40),this.group.rotation.set(0,0,0),this.hang(0,0)}get left(){return this.winches.filter(e=>!e.cut).length}cut(e,t){const i=this.winches[e];if(!i.cut){i.cut=!0,i.charge=1,this.anchor(e,this.to),this.from.set(i.at.x,i.at.y+1.4,i.at.z);for(let r=0;r<3;r+=1)t.strike(this.from,this.to,13138492,.2,.5);this.left===0&&(this.state="broken",this.watch=0,this.strikeIn=0)}}hang(e,t){const{beacon:i}=this.plan;if(this.state==="far"){const r=-2+Math.sin(e*.05)*.25;this.at.set(i.x+Math.cos(r)*this.near,128+Math.sin(e*.3)*2,i.z+Math.sin(r)*this.near),this.group.rotation.set(0,Math.sin(e*.05)*.4+.9,0)}else this.at.y+=Math.sin(e*.7)*t*.5;this.group.position.copy(this.at)}anchor(e,t){const i=this.winches[e].at,r=Math.hypot(i.x-this.at.x,i.z-this.at.z)||1;return t.set(this.at.x+(i.x-this.at.x)/r*5,this.at.y-9,this.at.z+(i.z-this.at.z)/r*5)}update(e,t,i,r,s,a,o,l,c,u){const{beacon:h}=this.plan,m=this.state==="coming";if(this.state==="far")this.near+=(gv[Math.min(2,i)]-this.near)*Math.min(1,e*.25),i>=3&&(this.state="coming");else if(m){const g=Math.hypot(h.x-this.at.x,h.z-this.at.z),M=Math.min(g,Math.max(4,g*.5)*e);g>.01&&(this.at.x+=(h.x-this.at.x)/g*M,this.at.z+=(h.z-this.at.z)/g*M),this.at.y+=(RA-this.at.y)*Math.min(1,e*.6),g<2&&(this.state="moored",u.moored())}else this.state==="broken"&&(this.at.x+=e*9,this.at.y+=e*5,this.at.z-=e*13,this.group.rotation.z+=(.42-this.group.rotation.z)*e*.4,this.group.rotation.x+=(.14-this.group.rotation.x)*e*.4,this.at.y<330&&Math.random()<e*24&&l.emit({x:this.at.x+(Math.random()-.5)*20,y:this.at.y-13,z:this.at.z+(Math.random()-.5)*20,vx:0,vy:-4,vz:0,life:2.2,size:.7,r:2.2,g:1.1,b:.4,lift:-7}));if(this.hang(t,e),this.state==="moored"){const g=3-this.left;this.group.rotation.z+=(Math.sin(t*.6)*.03+g*.07-this.group.rotation.z)*Math.min(1,e),this.group.rotation.y+=(.6+g*.35-this.group.rotation.y)*Math.min(1,e*.3)}this.group.visible=this.at.y<420;for(const g of this.fans)g.rotation.z+=e*(m?16:6);this.lamps.emissiveIntensity=this.state==="broken"?.6+Math.random():3.4+Math.sin(t*2.4)*1.2;const f=this.state==="moored";this.cableLook.emissiveIntensity=1.2+Math.sin(t*6)*.7,this.shaftLook.opacity=.14+Math.sin(t*6)*.05,this.winches.forEach((g,M)=>{const v=f&&!g.cut;if(this.cables[M].visible=v,this.shafts[M].visible=v,this.drums[M].rotation.x+=e*(g.cut?Math.max(0,14-g.charge*14):g.charge*16),!v)return;this.anchor(M,this.to),this.from.set(g.at.x,g.at.y+1.3,g.at.z),this.to.sub(this.from);const d=this.to.length();for(const p of[this.cables[M],this.shafts[M]])p.position.copy(this.from),p.scale.set(1,d,1),p.quaternion.setFromUnitVectors(bt.DEFAULT_UP,this.to.clone().normalize());Math.random()<e*9&&l.emit({x:g.at.x,y:g.at.y+1.6,z:g.at.z,vx:(Math.random()-.5)*4,vy:2+Math.random()*3,vz:(Math.random()-.5)*4,life:.6,size:.16,r:2.4,g:1,b:.4,lift:-9})}),this.hunt(e,t,r,s,a,o&&f,c,u)}hunt(e,t,i,r,s,a,o,l){if(this.cone.visible=a,a?(this.light.intensity=760,this.light.distance=150,this.light.decay=1):this.holding&&(this.light.intensity=0),this.holding=a,this.ring.visible=a&&this.strikeIn>0,this.watch=a?this.watch:0,!a){this.strikeIn=0;return}this.from.set(this.at.x,this.at.y-13,this.at.z),this.cool=Math.max(0,this.cool-e);const u=Math.hypot(i.x-this.at.x,i.z-this.at.z)<135&&this.strikeIn<=0;this.to.set(this.at.x+Math.cos(t*.27)*80,58,this.at.z+Math.sin(t*.54)*74),u&&this.to.set(i.x+Math.sin(t*1.1)*4,i.y,i.z+Math.cos(t*.9)*4),this.to.sub(this.pool);const h=this.to.length()||1;this.pool.addScaledVector(this.to,Math.min(1,(u?(h>13?19:8.4)*s:20)*e/h)),this.pool.y+=((u?i.y:58)-this.pool.y)*Math.min(1,e*3);const m=Math.hypot(i.x-this.pool.x,i.z-this.pool.z),f=m<oo&&Math.abs(i.y-this.pool.y)<9&&this.ground.sight(this.from,{x:i.x,y:i.y+1,z:i.z})>.97;if(this.watch=Math.max(0,Math.min(1,this.watch+(f&&this.cool<=0?e/(1.5/s):-e*.8))),this.watch>=1&&this.strikeIn<=0&&(this.watch=0,this.strikeIn=1.15/s,this.strikeAt.set(i.x+r.x*.35,i.y,i.z+r.z*.35),l.marked(this.strikeAt)),this.strikeIn>0){this.strikeIn-=e;const v=Math.max(0,this.strikeIn/(1.15/s));if(this.ring.position.set(this.strikeAt.x,this.strikeAt.y+.15,this.strikeAt.z),this.ring.scale.setScalar(Yc*(1+v*1.6)),this.ringLook.opacity=.5+(1-v)*.5,this.strikeIn<=0){this.cool=2.6/s;for(let d=0;d<3;d+=1)o.strike(this.from,this.strikeAt,11072762,.3,.45);l.struck({x:this.strikeAt.x,y:this.strikeAt.y,z:this.strikeAt.z})}}this.to.subVectors(this.pool,this.from);const g=this.to.length();this.cone.position.copy(this.from),this.cone.scale.set(oo,g,oo),this.cone.quaternion.setFromUnitVectors(this.down,this.to.normalize());const M=this.strikeIn>0?1:this.watch;this.coneLook.colour.setRGB(1,.85-M*.45,.62-M*.42),this.coneLook.strength.value=(.24+M*.22)*Math.min(1,.3+Math.max(0,m-oo)/14),this.light.color.copy(this.coneLook.colour),this.light.position.copy(this.from),this.light.angle=Math.atan2(oo,g),this.light.target.position.copy(this.pool),this.light.target.updateMatrixWorld()}}const PA=110,ht=n=>PA*Math.pow(2,n/12),vv=[[0,7,10,15],[5,9,12,19],[-2,5,10,14],[3,7,10,17]],mc=[0,5,-2,3],LA=[0,2,1,3,2,1,3,2],IA=[[0,12,6],[6,15,2],[8,19,7],[16,17,5],[22,15,2],[24,14,7],[32,10,6],[38,14,2],[40,17,7],[48,15,4],[52,14,4],[56,10,7],[64,12,4],[68,15,4],[72,22,7],[80,21,5],[86,19,2],[88,17,7],[96,17,4],[100,14,4],[104,10,6],[112,15,5],[118,14,2],[120,12,8]],gc=60/104/2;function NA(n){const{ctx:e,out:t}=n.audio,i=e.createDynamicsCompressor();i.threshold.value=-15,i.knee.value=12,i.ratio.value=7,i.attack.value=.004,i.release.value=.22;const r=e.createGain();r.gain.value=.92,i.connect(r).connect(t);const s=e.createGain();s.connect(i);const o=e.createBuffer(2,Math.floor(e.sampleRate*2.2),e.sampleRate);for(let R=0;R<2;R+=1){const V=o.getChannelData(R);for(let ee=0;ee<V.length;ee+=1)V[ee]=(Math.random()*2-1)*Math.pow(1-ee/V.length,2.8)}const l=e.createConvolver();l.buffer=o;const c=e.createGain();c.gain.value=.26,l.connect(c).connect(i);let u=s;const h={x:0,y:0,z:0,yaw:0},m=e.createBuffer(1,e.sampleRate*2,e.sampleRate),f=m.getChannelData(0);for(let R=0;R<f.length;R+=1)f[R]=Math.random()*2-1;const g=(R,V,ee)=>{const K=e.createBufferSource();K.buffer=m,K.loop=!0;const j=e.createBiquadFilter();j.type=R,j.frequency.value=V,j.Q.value=ee;const ce=e.createGain();return ce.gain.value=0,K.connect(j).connect(ce).connect(s),K.start(0,Math.random()),{filter:j,gain:ce}},M=(R,V,ee)=>{const K=e.createOscillator();K.type=R,K.frequency.value=V;const j=e.createBiquadFilter();j.type="lowpass",j.frequency.value=ee;const ce=e.createGain();return ce.gain.value=0,K.connect(j).connect(ce).connect(s),K.start(),{osc:K,filter:j,gain:ce}},v=g("bandpass",380,.8),d=g("bandpass",900,.5),p=g("lowpass",95,.5),x=g("highpass",3200,.4),_=g("bandpass",1250,.5),w=M("sawtooth",100,700),E=M("sawtooth",55,260),y=M("sawtooth",41,170),S=M("sawtooth",43.4,150),P=M("triangle",220,2600),T=vv[0].map(R=>[-6,7].map(V=>{const ee=M("sawtooth",ht(R),420);return ee.osc.detune.value=V,ee.gain.connect(l),ee})),N=(R,V,ee,K,j,ce)=>{if(R.gain.setValueAtTime(1e-4,V),R.gain.exponentialRampToValueAtTime(K,V+j),R.gain.exponentialRampToValueAtTime(1e-4,V+ee),R.connect(u),ce>0){const le=e.createGain();le.gain.value=ce,R.connect(le).connect(l)}},L=(R,V,ee,K,j,ce,le=.3,de=.008)=>{const ye=e.createOscillator(),We=e.createGain();ye.type=R,ye.frequency.setValueAtTime(V,K),ee!==V&&ye.frequency.exponentialRampToValueAtTime(Math.max(20,ee),K+j),ye.connect(We),N(We,K,j,ce,de,le),ye.start(K),ye.stop(K+j+.05)},H=(R,V,ee,K,j,ce,le=.2,de=.01,ye=.8)=>{const We=e.createBufferSource();We.buffer=m,We.loop=!0;const Ne=e.createBiquadFilter();Ne.type=R,Ne.Q.value=ye,Ne.frequency.setValueAtTime(V,K),ee!==V&&Ne.frequency.exponentialRampToValueAtTime(ee,K+j);const Ce=e.createGain();We.connect(Ne).connect(Ce),N(Ce,K,j,ce,de,le),We.start(K,Math.random()),We.stop(K+j+.05)},b=(R,V,ee)=>{for(const[K,j,ce]of[[1,1,4.2],[2.01,.6,2.8],[2.76,.4,1.9],[5.4,.2,.8]])L("sine",R*K,R*K,V,ce,ee*j,1,.004)},z=new Map([["jump",R=>{H("bandpass",500,1300,R,.16,.12),L("sine",190,320,R,.12,.07,.1)}],["open",R=>{H("lowpass",1800,300,R,.3,.5,.3,.004),H("bandpass",700,1500,R+.04,.35,.18)}],["close",R=>{H("bandpass",1500,500,R,.2,.2)}],["land",R=>{L("sine",110,55,R,.16,.24,.1),H("lowpass",700,200,R,.14,.24)}],["thud",R=>{L("sine",90,32,R,.4,.55,.2),H("lowpass",500,90,R,.4,.55)}],["bump",R=>{L("triangle",150,60,R,.22,.3,.2),H("lowpass",900,200,R,.2,.35)}],["throw",R=>{H("highpass",1800,4200,R,.2,.16,.2,.004),L("sawtooth",320,1250,R,.16,.05,.2),L("square",1500,1500,R+.15,.05,.06,.6)}],["catch",R=>{L("triangle",620,420,R,.1,.14,.3),H("lowpass",1200,300,R,.12,.26)}],["dash",R=>{H("bandpass",450,2600,R,.3,.36,.2,.02,1.2)}],["ready",R=>{L("sine",ht(24),ht(24),R,.2,.06,.5)}],["step",R=>{H("lowpass",900+Math.random()*500,300,R,.06,.1,.05,.003)}],["nohook",R=>{L("square",170,130,R,.09,.04,0)}],["dud",R=>{L("square",150,90,R,.16,.06,0)}],["flash",R=>{H("highpass",3e3,7e3,R,.35,.22,.5,.003),L("sine",1600,500,R,.3,.13,.6),L("sine",90,45,R,.25,.28,.1)}],["shock",R=>{for(let V=0;V<5;V+=1)L("sawtooth",1900-V*260,220,R+V*.035,.07,.13,.4,.002);H("highpass",2500,900,R,.4,.4,.5,.002),L("sine",120,38,R,.5,.5,.3)}],["pop",R=>{H("bandpass",2400,700,R,.22,.34,.5,.002),L("triangle",1300,300,R,.2,.12,.5)}],["hurt",R=>{L("square",140,52,R,.24,.2,.2),H("lowpass",700,140,R,.26,.45)}],["noticed",R=>{L("square",520,520,R,.09,.15,.4),L("square",780,780,R+.1,.18,.16,.5)}],["swing",R=>{H("bandpass",600,1900,R+.2,.24,.28,.1,.12,1.4)}],["stomp",R=>{L("sine",230,60,R,.26,.42,.2),L("triangle",900,1500,R+.03,.2,.09,.5)}],["daze",R=>{[12,15,19].forEach((V,ee)=>L("sine",ht(V+12),ht(V+11),R+ee*.07,.4,.06,.6))}],["coil",R=>{[12,19,24].forEach((V,ee)=>L("triangle",ht(V),ht(V),R+ee*.08,.6,.15,.7))}],["fit",R=>{L("square",190,120,R,.09,.16,.4),L("triangle",ht(19),ht(19),R+.09,.5,.13,.6)}],["cell",R=>{[27,34].forEach((V,ee)=>L("sine",ht(V),ht(V),R+ee*.07,.4,.2,.5))}],["power",R=>{L("sine",42,84,R,1.6,.6,.2,.2),H("lowpass",200,2600,R,1.5,.45,.5,.5),[0,7,12,16,19,24,28].forEach((V,ee)=>L("triangle",ht(V),ht(V),R+.2+ee*.09,2.2,.12,.9))}],["thunder",R=>{H("lowpass",260,60,R+.6,3.4,.5,.6,.3),H("lowpass",500,90,R+.9,1.3,.24,.5,.05)}],["low",R=>{L("square",880,880,R,.08,.11,.3),L("square",660,660,R+.13,.12,.11,.3)}],["skim",R=>{L("sawtooth",300,2400,R,.2,.05,.6,.02),[24,31].forEach((V,ee)=>L("sine",ht(V),ht(V+1),R+ee*.06,.3,.09,.7))}],["full",R=>{[12,19,24,31].forEach((V,ee)=>L("sawtooth",ht(V),ht(V),R+ee*.05,.4,.09,.7))}],["arc",R=>{for(let V=0;V<7;V+=1)L("sawtooth",2600-V*240,140,R+V*.03,.13,.13,.6,.002);H("highpass",1800,500,R,.7,.5,.7,.002),L("sine",150,28,R,.9,.6,.4)}],["flock",R=>{for(let V=0;V<13;V+=1)H("bandpass",900+Math.random()*900,500,R+V*.055+Math.random()*.03,.07,.42*(1-V/16),.25,.006,1.2);[0,.13,.3].forEach(V=>L("sine",620,430,R+V,.13,.05,.4,.02))}],["bell",R=>{b(311,R,.05),b(311,R+1.5,.035),b(311,R+2.4,.02)}],["ferry",R=>{for(const V of[0,2.3])L("sawtooth",98,96,R+V,1.9,.028,1,.3),L("sine",147,144,R+V,1.9,.03,1,.3)}],["splash",R=>{H("bandpass",1900,800,R,.1,.09,.1,.004)}],["lock",R=>{[0,.16,.32].forEach(V=>L("square",1040,1240,R+V,.1,.13,.5))}],["dive",R=>{L("sawtooth",1500,420,R,.85,.12,.5,.05),H("bandpass",2200,600,R,.85,.28,.3,.15,1.6)}],["call",R=>{[0,.2,.4].forEach(V=>L("sawtooth",1350,820,R+V,.17,.09,.9,.02))}],["crash",R=>{H("lowpass",1600,120,R,.7,.6,.5,.003),L("triangle",420,60,R,.5,.3,.5),L("square",240,90,R+.06,.2,.08,.5)}],["surge",R=>{L("sawtooth",220,880,R,.2,.09,.5),[19,26].forEach((V,ee)=>L("triangle",ht(V),ht(V),R+.05+ee*.05,.35,.14,.6))}],["slip",R=>{L("square",210,70,R,.28,.16,.4),H("bandpass",1500,400,R,.3,.4,.6,.003,2.5)}],["marked",R=>{[0,.22,.44,.62,.78,.9].forEach(V=>L("square",700,700,R+V,.07,.15,.3))}],["bolt",R=>{H("highpass",3200,300,R,.6,.7,.7,.001),L("sine",130,24,R,1.3,.75,.5),H("lowpass",700,70,R+.05,1.8,.5,.7)}],["cable",R=>{L("sawtooth",90,900,R,.5,.14,.8),H("highpass",900,5200,R,.6,.4,.6,.004),L("sine",70,30,R+.1,1,.55,.4),[7,12,19].forEach((V,ee)=>L("triangle",ht(V),ht(V),R+.25+ee*.09,1.2,.13,.9))}],["horn",R=>{[-14,-7,-2].forEach(V=>L("sawtooth",ht(V),ht(V-.3),R,2.6,.13,.9,.35)),L("sine",41,39,R,2.8,.5,.4,.3)}],["win",R=>{[0,7,12,16,19,24,28,31].forEach((V,ee)=>L("triangle",ht(V),ht(V),R+ee*.13,2.8,.14,1)),L("sine",55,55,R,3.4,.4,.3,.3)}],["lose",R=>{[10,7,3,0].forEach((V,ee)=>L("triangle",ht(V),ht(V-.4),R+ee*.3,1.7,.16,.9,.03)),L("sine",70,30,R,1.4,.4,.3)}]]);let O=0,I=0,U=0,D=6;const X=(R,V)=>{const ee=Math.floor(I/16)%4,K=I%16,j=vv[ee],ce=R.danger>.5;K===0&&T.forEach((de,ye)=>de.forEach(We=>We.osc.frequency.setTargetAtTime(ht(j[ye]),V,.25))),(K%8===0||K===6||R.lit>0&&K===11)&&L("triangle",ht(mc[ee]-12),ht(mc[ee]-12),V,.42,.17,.05,.01);const le=R.lit>1||ce||R.siege?1:2;if(K%le===0){const de=ht(j[LA[Math.floor(I/le)%8]]+12);L("triangle",de,de,V,.34,.032+R.lit*.008,.6,.005)}if((R.lit>0||ce)&&H("highpass",6500,6500,V,.035,K%4===2?.05:.02,.05,.002),(ce||R.siege)&&K%4===0&&L("sine",120,45,V,.18,.32,.05,.004),R.lit>1&&K===8&&L("sine",ht(j[3]+24),ht(j[3]+24),V,1.2,.035,.9,.02),!R.siege)for(const[de,ye,We]of IA){if(de!==I%128)continue;const Ne=.03+R.lit*.011;L("triangle",ht(ye+12),ht(ye+12),V,We*gc*1.35,Ne,.9,.05),L("sine",ht(ye+24),ht(ye+24),V+.02,We*gc,Ne*.4,1,.09)}R.lit>0&&K%8===4&&H("bandpass",2100,1500,V,.11,.05+R.lit*.012,.25,.003),R.lit>1&&K%8===0&&L("sine",105,44,V,.2,.2,.04,.004),R.siege&&(K===4||K===12||K===15)&&H("bandpass",1700,900,V,.12,.13,.3,.002),R.siege&&K===0&&L("sawtooth",ht(mc[ee]-24),ht(mc[ee]-24),V,1.4,.09,.5,.03),I+=1};return{update(R,V){var K;O+=R;const ee=e.currentTime;for(h.x=V.ear.x,h.y=V.ear.y,h.z=V.ear.z,h.yaw=V.yaw,D-=R,D<=0&&(D=13+Math.random()*14,V.siege||(K=z.get(Math.random()<.6?"bell":"ferry"))==null||K(ee+.01)),x.gain.gain.setTargetAtTime(.008+V.rain*.045,ee,.6),_.gain.gain.setTargetAtTime(.012+V.rain*.05+Math.sin(O*3.1)*.004,ee,.4),v.filter.frequency.setTargetAtTime(360+Math.sin(O*.21)*150+Math.sin(O*.57)*80,ee,.4),v.gain.gain.setTargetAtTime(.09+Math.sin(O*.29)*.03,ee,.4),p.gain.gain.setTargetAtTime(.2,ee,.5),d.filter.frequency.setTargetAtTime(500+V.rush*1700,ee,.12),d.gain.gain.setTargetAtTime(V.rush*V.rush*.3,ee,.12),w.gain.gain.setTargetAtTime(Math.max(0,V.hum)*.05*(.7+.3*Math.sin(O*37)),ee,.05),E.gain.gain.setTargetAtTime(V.engine*.16,ee,.2),y.gain.gain.setTargetAtTime(V.ship*.12,ee,.3),S.gain.gain.setTargetAtTime(V.ship*.12,ee,.3),T.forEach(j=>j.forEach(ce=>{ce.gain.gain.setTargetAtTime(.011+V.lit*.002,ee,1),ce.filter.frequency.setTargetAtTime(380+V.lit*330+V.danger*300,ee,.6)})),U<ee-.5&&(U=ee+.05);U<ee+.18;)X(V,U),U+=V.siege?gc*.9:gc},crank(R){const V=e.currentTime;P.gain.gain.setTargetAtTime(R>0?.045:0,V,.05),P.osc.frequency.setTargetAtTime(160+R*560,V,.06)},play(R,V){const ee=z.get(R);if(!ee)return;const K=e.currentTime+.004;if(!V){ee(K);return}const j=V.x-h.x,ce=V.z-h.z,le=Math.hypot(j,V.y-h.y,ce),de=(j*Math.cos(h.yaw)-ce*Math.sin(h.yaw))/Math.max(6,le),ye=e.createStereoPanner();ye.pan.value=Math.max(-.85,Math.min(.85,de));const We=e.createGain();We.gain.value=1/(1+Math.max(0,le-6)/26),We.connect(ye).connect(s),u=We,ee(K),u=s}}}const DA=12,UA=28,zA=34,xv=6.2;class FA{constructor(e,t,i){this.dummy=new bt,this.hum=0,this.skimmed=null,this.all=i.moorings.map((u,h)=>({home:new B(u.x,u.y,u.z),at:new B(u.x,u.y,u.z),live:!0,closest:99,rest:0,phase:h*1.7,size:.92+h*37%10/28,crackle:0,grown:1,back:0}));const r=ts(e),s=this.all.length,a=[[.02,-1.5],[.2,-1.42],[.24,-1.2],[.62,-.8],[1.08,-.1],[1.2,.45],[1,1],[.55,1.36],[.02,1.5]].map(([u,h])=>new Ae(u,h)),o=new za(new L0(a).getPoints(18),30),l=o.attributes.position;for(let u=0;u<l.count;u+=1){const h=Math.atan2(l.getZ(u),l.getX(u)),m=.93+.07*Math.abs(Math.cos(h*5));l.setXYZ(u,l.getX(u)*m,l.getY(u),l.getZ(u)*m)}o.computeVertexNormals(),this.bags=new Mi(o,new dt({color:15043151,map:r.map,bumpMap:r.bump,bumpScale:.4,metalness:.75,roughness:.3,emissive:3135172,emissiveIntensity:.16}),s),this.caps=new Mi(new dn(.32,.075,8,18).rotateX(Math.PI/2).translate(0,-1.3,0),new dt({color:10485744,map:r.map,emissive:5239004,emissiveIntensity:2.4}),s),this.halo=new Mi(new xi(6.4,6.4),new ei({map:qy(e),color:3787194,transparent:!0,opacity:.32,blending:Ti,depthWrite:!1,fog:!1}),s),this.bags.name="balloons",this.bags.castShadow=!0,this.linePoints=new Float32Array(s*6);const c=new At;c.setAttribute("position",new Yt(this.linePoints,3).setUsage(qr)),this.lines=new wy(c,new Sy({color:12110272,transparent:!0,opacity:.55}));for(const u of[this.bags,this.caps,this.halo,this.lines])u.frustumCulled=!1,t.add(u);this.halo.renderOrder=4}reset(){for(const e of this.all)e.live=!0,e.closest=99,e.rest=0,e.grown=1,e.back=0,e.at.copy(e.home)}lose(e){e.live=!1,e.back=UA}flash(e,t,i){const r=[];for(const s of this.all){if(!s.live)continue;const a=s.at.x-e.x,o=s.at.y-e.y-1,l=s.at.z-e.z,c=Math.hypot(a,o,l)||1;c>i||(a*t.x+o*t.y+l*t.z)/c<.8||(this.lose(s),r.push({x:s.at.x,y:s.at.y,z:s.at.z}))}return r}hit(e,t){const i=this.all.find(r=>r.live&&Math.hypot(r.at.x-e.x,r.at.y-e.y,r.at.z-e.z)<t);return i?(this.lose(i),{x:i.at.x,y:i.at.y,z:i.at.z}):null}arc(e,t){const i=[];for(;;){const r=this.hit(e,t);if(!r)return i;i.push(r)}}nearest(e){let t=1/0;for(const i of this.all)i.live&&(t=Math.min(t,Math.hypot(i.at.x-e.x,i.at.y-e.y,i.at.z-e.z)));return t}update(e,t,i,r,s,a,o,l){let c=null;return this.skimmed=null,this.hum=0,this.all.forEach((u,h)=>{const m=h*6;if(!u.live&&o&&(u.back-=e,u.back<=0&&Math.hypot(u.home.x-i.x,u.home.y-i.y,u.home.z-i.z)>zA&&(u.live=!0,u.grown=0,u.closest=99,u.rest=0,u.at.copy(u.home))),!u.live){this.dummy.scale.setScalar(0),this.dummy.position.set(0,-50,0),this.dummy.updateMatrix(),this.linePoints.fill(0,m,m+6),this.bags.setMatrixAt(h,this.dummy.matrix),this.caps.setMatrixAt(h,this.dummy.matrix),this.halo.setMatrixAt(h,this.dummy.matrix);return}u.grown=Math.min(1,u.grown+e/2.5);const f=u.size*u.grown;let g=u.home.x+Math.sin(t*.5+u.phase)*2.2,M=u.home.y+Math.sin(t*.8+u.phase*2)*1.1,v=u.home.z+Math.cos(t*.43+u.phase)*2.2;const d=i.x-u.at.x,p=i.y+1-u.at.y,x=i.z-u.at.z,_=Math.hypot(d,p,x)||1;if(o&&r>0&&_<20){const E=Math.min(DA,4+r*7);g+=d/_*E,M+=p/_*E,v+=x/_*E}const w=Math.min(1,e*(.7+r*.5));if(u.at.x+=(g-u.at.x)*w,u.at.y+=(M-u.at.y)*w,u.at.z+=(v-u.at.z)*w,this.hum=Math.max(this.hum,1-_/24),o&&_<1.2*u.size+.75&&(this.lose(u),c={x:u.at.x,y:u.at.y,z:u.at.z}),u.rest=Math.max(0,u.rest-e),!u.live||!o||!l||_>xv+1.5?u.closest=99:_<u.closest?u.closest=_:u.closest<xv&&_>u.closest+.35&&u.rest<=0&&(u.rest=7,u.closest=99,this.skimmed={x:u.at.x,y:u.at.y,z:u.at.z}),u.crackle-=e,u.crackle<=0&&_<80){u.crackle=.12+Math.random()*.5;const E=Math.random()*Math.PI*2;for(let y=0;y<5;y+=1)a.emit({x:u.at.x+Math.cos(E+y*.16)*1.25,y:u.at.y+.6-y*.3,z:u.at.z+Math.sin(E+y*.16)*1.25,vx:0,vy:0,vz:0,life:.16,size:.26,r:.7,g:2.4,b:2.1})}this.dummy.position.copy(u.at),this.dummy.scale.setScalar(f),this.dummy.rotation.set((u.at.z-u.home.z)*.05,u.phase+t*.15,(u.home.x-u.at.x)*.05),this.dummy.updateMatrix(),this.bags.setMatrixAt(h,this.dummy.matrix),this.caps.setMatrixAt(h,this.dummy.matrix),this.dummy.quaternion.copy(s.quaternion),this.dummy.scale.setScalar(f*(1+Math.sin(t*7+u.phase)*.06)),this.dummy.updateMatrix(),this.halo.setMatrixAt(h,this.dummy.matrix),this.linePoints[m]=u.at.x,this.linePoints[m+1]=u.at.y-1.4*f,this.linePoints[m+2]=u.at.z,this.linePoints[m+3]=u.home.x,this.linePoints[m+4]=u.home.y-30,this.linePoints[m+5]=u.home.z}),this.bags.instanceMatrix.needsUpdate=!0,this.caps.instanceMatrix.needsUpdate=!0,this.halo.instanceMatrix.needsUpdate=!0,this.lines.geometry.attributes.position.needsUpdate=!0,c}}const yv=7,ff=10;class OA{constructor(e,t,i){this.plan=i,this.flocks=[],this.gulls=[],this.wings=[],this.dummy=new bt,this.folded=new bt;const r=es(808),s=th(e),a=new dt({map:s.map,bumpMap:s.bump,bumpScale:.3,roughness:.8,vertexColors:!0,side:sn}),o=new Et;o.add(new Mt(.14,10,8).scale(.85,.85,1.6),0,.15,0,10134696),o.add(new Mt(.075,8,6),0,.3,.17,5599354),o.add(new Hi(.022,.08,5),0,.29,.26,14260814,Math.PI/2),o.add(new Be(.11,.02,.2),0,.15,-.28,3819342);for(const h of[-1,1])o.add(new Ge(.01,.01,.09,4),h*.04,.03,.02,12867375);const l=h=>{const m=new At;m.setAttribute("position",new tt([0,0,.12,h*.3,0,.1,0,0,-.14,h*.3,0,.1,h*.26,0,-.14,0,0,-.14,h*.3,0,.1,h*.62,0,-.08,h*.26,0,-.14],3)),m.setAttribute("uv",new tt([0,0,.5,0,0,1,.5,0,.5,1,0,1,.5,0,1,1,.5,1],2)),m.computeVertexNormals();const f=new Et;return f.add(m,0,0,0,12831691),f.build(a).geometry},c=i.roofs.filter(h=>h.use==="coil"||h.use==="start"||h.use==="plain"&&r()<.06).slice(0,11);for(const h of c){const m=r()<.5?1:-1,f=(r()-.5)*(h.w-12),g=[];for(let M=0;M<yv;M+=1){const v=r()<.6,d=new B(h.x+f+(M-3)*.8+r()*.4,h.top+(v?.31:.01),h.z+m*(h.d/2-(v?0:1+r()*1.6)));g.push({home:d,at:d.clone(),way:new B,turn:r()*6.3,phase:r()*6.3,size:1.25+r()*.35,flap:0})}this.flocks.push({birds:g,centre:g[3].home,up:0})}for(let h=0;h<ff;h+=1)this.gulls.push({home:new B,at:new B,way:new B,turn:0,phase:h/ff*6.3+r(),size:2+r()*.6,flap:1});const u=this.flocks.length*yv+ff;this.bodies=new Mi(o.build(a).geometry,a,u),this.bodies.castShadow=!0,this.wings=[new Mi(l(-1),a,u),new Mi(l(1),a,u)];for(const h of[this.bodies,...this.wings])h.frustumCulled=!1,h.name="birds",t.add(h)}reset(){for(const e of this.flocks){e.up=0;for(const t of e.birds)t.at.copy(t.home),t.flap=0}}update(e,t,i,r){let s=null,a=0;const o=(l,c,u,h)=>{this.dummy.position.copy(l.at),this.dummy.rotation.set(h,l.turn,u,"YXZ"),this.dummy.scale.setScalar(Math.hypot(l.at.x-r.x,l.at.y-r.y,l.at.z-r.z)<(l.size>1.9?13:1.2)?0:l.size),this.dummy.updateMatrix(),this.bodies.setMatrixAt(a,this.dummy.matrix),this.wings.forEach((m,f)=>{const g=f===0?-1:1;this.folded.position.set(g*.09,.2,.02),this.folded.rotation.set(0,g*(1-l.flap)*1.25,g*(l.flap*c-(1-l.flap)*.5)),this.folded.scale.setScalar(.45+l.flap*.55),this.folded.updateMatrix(),m.setMatrixAt(a,this.folded.matrix.premultiply(this.dummy.matrix))}),a+=1};for(const l of this.flocks){const c=Math.hypot(l.centre.x-i.x,l.centre.y-i.y,l.centre.z-i.z);if(l.up<=0&&c<8.5){l.up=9,s=l.centre;for(const u of l.birds){const h=u.at.x-i.x,m=u.at.z-i.z,f=Math.hypot(h,m)||1;u.way.set(h/f*5+(Math.random()-.5)*5,5+Math.random()*3.5,m/f*5+(Math.random()-.5)*5)}}else if(l.up>0&&(l.up-=e,l.up<=0))if(c<55)l.up=1;else for(const u of l.birds)u.at.copy(u.home);for(const u of l.birds){const h=l.up>0;if(u.flap+=((h?1:0)-u.flap)*Math.min(1,e*12),h)u.way.y+=(1.4-u.way.y)*Math.min(1,e*.8),u.way.x*=1+e*.18,u.way.z*=1+e*.18,u.at.addScaledVector(u.way,e),u.turn=Math.atan2(u.way.x,u.way.z),o(u,Math.sin(t*27+u.phase)*.95,0,-.35);else{const m=Math.sin(t*1.1+u.phase*3)>.72?Math.abs(Math.sin(t*9+u.phase))*.6:0;Math.sin(t*.7+u.phase*5)>.97&&(u.turn+=e*4),o(u,0,0,m)}}}this.gulls.forEach((l,c)=>{const{beacon:u}=this.plan,h=t*(.2+c%3*.03)+l.phase,m=20+c%4*8+Math.sin(t*.3+l.phase)*4;l.at.set(u.x+Math.cos(h)*m,u.y+3+c%5*3+Math.sin(t*.5+l.phase)*2.5,u.z+Math.sin(h)*m),l.turn=-h;const f=.12+Math.sin(t*8+l.phase)*.5*Math.max(0,Math.sin(t*.6+l.phase));o(l,f,-.35,0)});for(const l of[this.bodies,...this.wings])l.instanceMatrix.needsUpdate=!0;return s}}const df=18,Ar=11;class kA{constructor(e){this.strength=e,this.pool=[],this.spots=new Float32Array(df*Ar*6*3),this.tints=new Float32Array(df*Ar*6*3),this.shape=new At,this.a=new B,this.b=new B,this.along=new B,this.side=new B,this.lift=new B,this.eye=new B;for(let t=0;t<df;t+=1)this.pool.push({from:new B,to:new B,life:0,full:1,wide:.1,colour:new Ve,jag:1,next:0,offsets:new Float32Array((Ar+1)*2)});this.shape.setAttribute("position",new Yt(this.spots,3).setUsage(qr)),this.shape.setAttribute("color",new Yt(this.tints,3).setUsage(qr)),this.mesh=new ft(this.shape,new ei({vertexColors:!0,transparent:!0,blending:Ti,depthWrite:!1,side:sn,fog:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=7,this.mesh.visible=!1}strike(e,t,i,r=.12,s=.32,a=3.2){const o=this.pool.reduce((l,c)=>c.life<l.life?c:l);o.from.set(e.x,e.y,e.z),o.to.set(t.x,t.y,t.z),o.life=s,o.full=s,o.wide=r,o.jag=Math.min(a,o.from.distanceTo(o.to)*.07+.12),o.next=0,o.colour.set(i)}clear(){for(const e of this.pool)e.life=0;this.mesh.visible=!1}update(e,t){let i=!1;this.spots.fill(0),this.pool.forEach((r,s)=>{if(r.life<=0)return;if(r.life-=e,r.next-=e,i=!0,r.next<=0){r.next=.07;for(let o=0;o<=Ar;o+=1){const l=o===0||o===Ar?0:1;r.offsets[o*2]=(Math.random()-.5)*2*r.jag*l,r.offsets[o*2+1]=(Math.random()-.5)*2*r.jag*l}}const a=Math.max(0,r.life/r.full)*this.strength;this.along.subVectors(r.to,r.from).normalize(),this.eye.subVectors(t,r.from).normalize(),this.side.crossVectors(this.along,this.eye).normalize(),this.lift.crossVectors(this.side,this.along);for(let o=0;o<Ar;o+=1){this.joint(r,o,this.a),this.joint(r,o+1,this.b);const l=(s*Ar+o)*18,{side:c,a:u,b:h}=this,m=r.wide;[[u,-m],[h,-m],[h,m],[u,-m],[h,m],[u,m]].forEach(([g,M],v)=>{this.spots[l+v*3]=g.x+c.x*M,this.spots[l+v*3+1]=g.y+c.y*M,this.spots[l+v*3+2]=g.z+c.z*M,this.tints[l+v*3]=r.colour.r*a,this.tints[l+v*3+1]=r.colour.g*a,this.tints[l+v*3+2]=r.colour.b*a})}}),this.mesh.visible=i,i&&(this.shape.attributes.position.needsUpdate=!0,this.shape.attributes.color.needsUpdate=!0)}joint(e,t,i){i.lerpVectors(e.from,e.to,t/Ar).addScaledVector(this.side,e.offsets[t*2]).addScaledVector(this.lift,e.offsets[t*2+1])}}const BA={primary:"left click",secondary:"right click",jump:"Space",dash:"Shift",use:"E"},HA={primary:"right trigger",secondary:"left trigger",jump:"A",dash:"B",use:"X"},GA={primary:"Grapple",secondary:"Flash",jump:"Jump",dash:"Boost",use:"Crank"};class VA{constructor(e){this.kit=e,this.taught=new Set,this.device="keyboard",this.busy=0,this.weight=0,this.again=0,this.open=null}reset(){this.taught.clear(),this.busy=0,this.weight=0,this.open=null}key(e){return this.device==="touch"?GA[e]:this.device==="gamepad"?HA[e]:BA[e]}say(e,t,i=1){this.busy>0&&i<this.weight||(this.kit.hud.say(e,t),this.busy=t,this.weight=i)}teach(e,t=!1){return this.taught.has(e)||this.busy>.4&&this.weight>0||this.busy>.4&&!t&&this.open!==null?!1:(this.taught.add(e),this.open=t?e:null,this.show(e),!0)}done(e){this.taught.add(e),this.open===e&&(this.open=null,this.busy=0,this.kit.hud.say("",.1))}update(e,t){this.device=t,this.busy=Math.max(0,this.busy-e),this.again-=e,this.open&&this.busy<=0&&this.again<=0&&this.show(this.open)}show(e){this.again=9,this.say(this.words(e),7,0)}words(e){const t=i=>this.key(i);switch(e){case"jump":return`Run to the edge of the roof and press ${t("jump")} to leap off.`;case"wing":return`Now press ${t("jump")} again, in the air, to open your wing.`;case"hook":return`See the turning ring on a ledge? Press ${t("primary")} to throw a line to it.`;case"glide":return"Look down to dive and gain speed, then look up to climb.";case"magpie":return`A Magpie with a torch. Blind him with ${t("secondary")}, or drop on him from above.`;case"skim":return"Glide close past a spark balloon without touching it. A skim fills Static and your battery.";case"arc":return`Static is full. Press ${t("secondary")} for an arc that drops everyone near you.`;case"surge":return`Press ${t("dash")} as the needle crosses the bright band to surge. Miss, and they hear it.`;case"shrike":return`A Shrike. When its lamp flickers it is about to dive: ${t("dash")} dodges, ${t("secondary")} blinds.`;default:return`Hold ${t("use")} at each winch to free a cable. When the red ring closes, get out of it.`}}}function WA(n){const e=n.canvas2d(64,64),t=e.getContext("2d"),i=t.createRadialGradient(32,32,3,32,32,32);return i.addColorStop(0,"rgba(0, 0, 0, 0.85)"),i.addColorStop(.45,"rgba(0, 0, 0, 0.55)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=i,t.fillRect(0,0,64,64),new Ty(e)}class XA{constructor(e,t,i,r=32){this.most=r,this.dummy=new bt,this.used=0;const s=WA(e),a=new ei({map:s,transparent:!0,opacity:.72,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),o=new xi(1,1).rotateX(-Math.PI/2),l=new Mi(o,a,Math.max(1,i.length));i.forEach((c,u)=>{this.dummy.position.set(c.x,c.y+.035,c.z),this.dummy.scale.set(c.wide,1,c.deep),this.dummy.updateMatrix(),l.setMatrixAt(u,this.dummy.matrix)}),l.count=i.length,l.frustumCulled=!1,this.moving=new Mi(o,a,r),this.moving.instanceMatrix.setUsage(qr),this.moving.frustumCulled=!1;for(const c of[l,this.moving])c.renderOrder=1,t.add(c)}begin(){this.used=0}put(e,t,i,r){this.used>=this.most||(this.dummy.position.set(e,t+.045,i),this.dummy.scale.set(r,1,r),this.dummy.updateMatrix(),this.moving.setMatrixAt(this.used,this.dummy.matrix),this.used+=1)}end(){this.moving.count=this.used,this.moving.instanceMatrix.needsUpdate=!0}}const os=Math.PI/2;function qA(n){const e=th(n),t=ts(n),i=(xe,Re=.82)=>new dt({color:xe,map:e.map,bumpMap:e.bump,bumpScale:.6,roughness:Re}),r=i(15229756),s=i(2068363),a=i(2401180);a.side=sn;const o=i(12088658,.7),l=i(3813164,.6),c=i(15984328,.85);c.side=sn;const u=i(8015411,.55),h=i(2825498,.5),m=new dt({color:1788748,map:t.map,roughness:.06,metalness:.7}),f=new dt({color:15984328,map:t.map,roughness:.3,metalness:.12}),g=new dt({color:14260814,map:t.map,bumpMap:t.bump,bumpScale:.3,roughness:.34,metalness:.8}),M=new dt({color:16773836,map:t.map,emissive:16769700,emissiveIntensity:2,roughness:.2}),v=new dt({map:gA(n),bumpMap:e.bump,bumpScale:.4,roughness:.7,side:sn,emissive:15229756,emissiveIntensity:.03}),d=new Xt;d.name="juno";const p=new Xt;p.position.y=.9,d.add(p);const x=(xe,Re,Xe,Je=0,De=0,Ee=0)=>{const yt=new ft(xe,Re);return yt.position.set(Je,De,Ee),yt.castShadow=!0,yt.receiveShadow=!0,Xe.add(yt),yt},_=[[.02,-.06],[.17,-.05],[.2,.02],[.185,.12],[.18,.2],[.205,.32],[.225,.42],[.2,.5],[.12,.555],[.06,.58]].map(([xe,Re])=>new Ae(xe,Re));x(new za(new L0(_).getPoints(22),22),r,p).scale.set(1.08,1,.74),x(new Ge(.212,.226,.1,22,1,!0),c,p,0,.43,0).scale.set(1.1,1,.77),x(new Ge(.212,.208,.085,20),l,p,0,.03,0).scale.z=.78,x(new Be(.085,.07,.03),g,p,0,.03,.165);for(const xe of[-1,1])x(new Be(.045,.5,.02),l,p,xe*.105,.29,.155).rotation.x=-.06,x(new Be(.045,.5,.02),l,p,xe*.105,.29,-.15).rotation.x=.06,x(new Be(.1,.13,.075),u,p,xe*.205,-.01,.05),x(new Be(.105,.04,.082),l,p,xe*.205,.045,.05),x(new Mt(.024,8,6),g,p,xe*.105,.4,.172);const E=new Xt;E.position.y=.66,p.add(E),x(new Ge(.055,.065,.12,12),o,E,0,-.06,0),x(new Mt(.13,20,16),o,E,0,.06,.012).scale.set(.94,1.08,1),x(new Mt(.02,8,6),o,E,0,.035,.142),x(new Mt(.137,18,12),h,E,0,.06,-.022);const y=new Xt;y.position.set(0,0,-.13),E.add(y);for(let xe=0;xe<5;xe+=1)x(new Mt(.042-xe*.004,10,8),xe===4?r:h,y,0,-xe*.06,-xe*.012).scale.set(1.1,1,.9);x(new Mt(.172,26,14,0,Math.PI*2,0,os*1.04),f,E,0,.09,-.008).scale.set(.98,.98,1.08),x(new dn(.168,.016,8,22,Math.PI),r,E,0,.095,-.008).rotation.y=os,x(new Ge(.2,.212,.022,26),f,E,0,.09,.018).scale.set(.94,1,1.12);for(const xe of[-1,1])x(new Be(.014,.16,.022),l,E,xe*.124,.02,.02).rotation.x=-.25,x(new dn(.046,.015,8,18),g,E,xe*.054,.066,.13).rotation.y=xe*.22,x(new Mt(.041,12,8),m,E,xe*.054,.066,.122).scale.z=.45;x(new Be(.264,.032,.012),l,E,0,.068,.105),x(new Ge(.046,.056,.075,16),g,E,0,.19,.15).rotation.x=os,x(new Mt(.042,14,10),M,E,0,.19,.188).scale.z=.5,x(new dn(.112,.05,10,20),s,p,0,.565,0).rotation.x=os+.12;const S=new bt;S.position.set(0,.57,-.13),p.add(S);const P=(xe,Re,Xe,Je,De,Ee,yt,vt)=>{const ut=new Xt;ut.position.set(xe,Re,0),p.add(ut),x(new Mt(De*1.18,14,10),Ee,ut),x(new Ge(De*1.12,De*.9,Xe,14),Ee,ut,0,-Xe/2,0);const je=new Xt;return je.position.y=-Xe,ut.add(je),x(new Mt(De*.93,12,10),Ee,je),x(new Ge(De*.92,De*.72,Je*.8,14),Ee,je,0,-Je*.4,0),vt?(x(new Mt(.072,12,8),g,je,0,-.005,.045).scale.set(.9,1.15,.55),x(new Ge(.084,.07,.2,14),yt,je,0,-Je+.13,0),x(new dn(.08,.018,8,16),u,je,0,-Je+.225,0).rotation.x=os,x(new pr(.06,.12,5,12),yt,je,0,-Je+.01,.055).rotation.x=os,x(new Be(.125,.03,.27),u,je,0,-Je-.045,.045)):(x(new Ge(.062,.046,.11,12),u,je,0,-Je*.74,0),x(new Mt(.052,12,10),u,je,0,-Je,.005).scale.set(.85,1.15,1),x(new pr(.016,.035,4,8),u,je,xe>0?-.045:.045,-Je+.01,.025)),{root:ut,joint:je}},T=P(-.245,.455,.27,.27,.058,r,l,!1),N=P(.245,.455,.27,.27,.058,r,l,!1),L=P(-.11,0,.42,.42,.085,r,l,!0),H=P(.11,0,.42,.42,.085,r,l,!0);x(new Ge(.075,.075,.09,14),g,N.joint,.05,-.17,0).rotation.z=os;const b=new bt;b.position.set(0,-.3,.05),N.joint.add(b);const z=new Xt;z.position.set(0,.32,-.24),p.add(z),x(new pr(.085,.72,5,12),v,z).rotation.z=.5,x(new Be(.24,.3,.1),g,z,0,-.02,.05);const O=new Xt;O.position.y=2.15,d.add(O);const I=[0,.05,1.45],U=[],D=[],X=(xe,Re,Xe)=>{const Je=Re*xe*3.3,De=I[2]-xe*2.2,Ee=-.75-xe*.35+Math.sin(xe*Math.PI*4)*.08;return[Je,.05+xe*.42+Math.sin(Xe*Math.PI)*.2*(1-xe*.6),De+(Ee-De)*Xe]};for(const xe of[-1,1])for(let Re=0;Re<8;Re+=1)for(let Xe=0;Xe<4;Xe+=1){const Je=[[Re,Xe],[Re+1,Xe],[Re+1,Xe+1],[Re,Xe],[Re+1,Xe+1],[Re,Xe+1]];for(const[De,Ee]of Je)U.push(...X(De/8,xe,Ee/4)),D.push(De/8*1,Ee/4)}const R=new At;R.setAttribute("position",new tt(U,3)),R.setAttribute("uv",new tt(D,2)),R.computeVertexNormals();const V=R.attributes.position,ee=Float32Array.from(U);x(R,v,O);const K=(xe,Re,Xe)=>{const Je=x(new Ge(Xe,Xe,xe.distanceTo(Re),7),g,O);Je.position.copy(xe).add(Re).multiplyScalar(.5),Je.quaternion.setFromUnitVectors(new B(0,1,0),Re.clone().sub(xe).normalize())},j=[-1,1].map(xe=>{const Re=new B(...X(1,xe,0));K(new B(...I),Re,.03),K(new B(0,0,.35),new B(xe*.42,-.95,.42),.022);const Xe=new bt;return Xe.position.copy(Re),O.add(Xe),Xe});K(new B(...I),new B(0,.05,-.85),.03),K(new B(-.42,-.95,.42),new B(.42,-.95,.42),.024);let ce=0,le=0,de=0,ye=0,We=0,Ne=0;const Ce=(xe,Re,Xe,Je)=>{xe.rotation.x+=(Re-xe.rotation.x)*Je,xe.rotation.z+=(Xe-xe.rotation.z)*Je};return{group:d,wrist:b,tips:j,knot:S,cloth:a,lamp(xe){M.emissiveIntensity=.15+xe*1.3},update(xe,Re){const{stance:Xe,time:Je,pace:De}=Re,Ee=Math.min(1,xe*14),yt=Xe==="glide";ce+=((yt?1:0)-ce)*Math.min(1,xe*(yt?11:16)),O.visible=ce>.03;const vt=ce+Math.sin(ce*Math.PI)*.14;O.scale.set(.06+vt*.94,.4+vt*.6,.3+vt*.7),O.rotation.set(-Re.pitch*.9,0,0),O.position.y=1.2+ce*.75+(yt?Math.sin(Je*9)*.012:0),z.visible=ce<.4,le+=((yt?1.18-Re.pitch*.8:Xe==="zip"?.35:Xe==="air"?.12:De*.22)-le)*Ee,ye=Re.rolling>0?ye+xe*21:0,p.rotation.x=le+ye,p.position.y=.9-(Re.rolling>0?.35:0)+(Xe==="ground"?Math.abs(Math.sin(de))*.05*De:0),d.rotation.z=Re.bank,E.rotation.x=yt?-.85:-le*.6,de+=xe*(4+De*9);const ut=Math.sin(de);if(Xe==="crank"){const Y=Je*9;Ce(T.root,-1.25+Math.sin(Y)*.45,.25,Ee),Ce(N.root,-1.25+Math.sin(Y)*.45,-.25,Ee),Ce(T.joint,-.5+Math.cos(Y)*.35,0,Ee),Ce(N.joint,-.5+Math.cos(Y)*.35,0,Ee),Ce(L.root,-.3,0,Ee),Ce(H.root,.25,0,Ee),Ce(L.joint,.3,0,Ee),Ce(H.joint,.1,0,Ee),p.rotation.x=.28+Math.sin(Y)*.1}else if(yt){Ce(T.root,-2.3,.18,Ee),Ce(N.root,-2.3,-.18,Ee),Ce(T.joint,-.35,0,Ee),Ce(N.joint,-.35,0,Ee);const Y=Math.sin(Je*3)*.05;Ce(L.root,.12+Y,.04,Ee),Ce(H.root,.12-Y,-.04,Ee),Ce(L.joint,.22,0,Ee),Ce(H.joint,.3,0,Ee)}else if(Xe==="zip")Ce(N.root,-2.75,-.1,Ee),Ce(N.joint,0,0,Ee),Ce(T.root,.5,.5,Ee),Ce(T.joint,-.8,0,Ee),Ce(L.root,-.7,0,Ee),Ce(L.joint,1.3,0,Ee),Ce(H.root,.3,0,Ee),Ce(H.joint,.5,0,Ee);else if(Xe==="air"||Re.rolling>0)Ce(T.root,-.5,.9,Ee),Ce(N.root,-.5,-.9,Ee),Ce(T.joint,-.7,0,Ee),Ce(N.joint,-.7,0,Ee),Ce(L.root,-.9,0,Ee),Ce(L.joint,1.2,0,Ee),Ce(H.root,-.1,0,Ee),Ce(H.joint,.8,0,Ee);else{const Y=Math.sin(Je*1.8)*.03;Ce(T.root,ut*.95*De+Y,.13,Ee),Ce(N.root,-ut*.95*De+Y,-.13,Ee),Ce(T.joint,-.2-De*.9,0,Ee),Ce(N.joint,-.2-De*.9,0,Ee),Ce(L.root,-ut*.95*De,0,Ee),Ce(H.root,ut*.95*De,0,Ee),Ce(L.joint,Math.max(0,Math.cos(de))*1.35*De,0,Ee),Ce(H.joint,Math.max(0,-Math.cos(de))*1.35*De,0,Ee)}Xe==="ground"&&We>.25&&Re.rolling<=0&&(Ne=Math.min(1,.35+We*.35)),We=Xe==="ground"||Xe==="crank"?0:We+xe,Ne=Math.max(0,Ne-xe*3.6);const je=Math.sin(Math.min(1,Ne)*Math.PI*.5);p.position.y-=je*.26,p.rotation.x+=je*.45,L.root.rotation.x-=je*.8,H.root.rotation.x-=je*.6,L.joint.rotation.x+=je*1.3,H.joint.rotation.x+=je*1.1,p.rotation.y=Xe==="ground"?ut*.16*De:0,E.rotation.y=Xe==="ground"?-ut*.13*De+(De<.05?Math.sin(Je*.5)*.35*Math.max(0,Math.sin(Je*.23)):0):0,y.rotation.x=.1+De*.5+(yt||Xe==="zip"?1.1:0)+Math.sin(Je*7+de)*.1,y.rotation.z=Math.sin(de*.5)*.25*De;const Ut=V;for(let Y=0;Y<Ut.count;Y+=1){const zt=ee[Y*3],lt=ee[Y*3+2],at=Math.min(1,Math.max(0,(.9-lt)*.55))*Math.min(1,1.25-Math.abs(zt)*.24);Ut.setY(Y,ee[Y*3+1]+Math.sin(Je*17+lt*4.5+Math.abs(zt)*2.2)*.022*at+at*.05*Math.max(0,Re.pitch+.3))}Ut.needsUpdate=O.visible,d.visible=Re.hurt<=0||n.reducedMotion||Math.floor(Je*14)%2===0}}}const _v=(n,e)=>Math.min(1,Math.max(0,(Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z)-14)/40));function YA(n,e,t){const i=ts(n),r=new dt({map:i.map,bumpMap:i.bump,bumpScale:.4,roughness:.45,metalness:.5,vertexColors:!0}),s=new dt({color:15766362,map:i.map,bumpMap:i.bump,bumpScale:.8,roughness:.28,metalness:.9}),a=(I,U,D,X)=>{const R=Ru(I,X,1.3),V=Cu(new Ge(U*1.15,U*.8,D,20,8,!0).translate(0,D/2,0),(K,j)=>Math.pow(Math.max(0,1-j/D),2)),ee=new ft(V,R.material);return ee.renderOrder=3,{mesh:ee,strength:R.strength}},o=[],l=t.generators.map((I,U)=>{const D=new Xt;D.name=`generator-${U}`,D.position.set(I.x,I.y,I.z);const X=new Et;X.add(new Be(5.4,.5,3.4),0,.25,0,4019543),X.add(new Ge(1.15,1.15,2.6,28),-.5,1.6,0,3116936,0,0,Math.PI/2);for(const le of[-1.6,-.9,-.2,.5])X.add(new dn(1.17,.07,6,30),le,1.6,0,15327172,0,Math.PI/2);X.add(new Be(1.1,1.7,1.8),2,1.3,0,12867375),X.add(new Be(.9,.4,.6),-.5,2.8,0,12867375),X.add(new Ge(.14,.18,2.6,10),2.2,3.2,-.5,4872794),X.add(new Ge(.22,.14,.4,10),2.2,4.6,-.5,13208149);for(const le of[-1.2,1.2])X.add(new Be(2.2,.5,.3),-.5,.65,le,2636091);D.add(X.build(r));const R=new Et;R.add(new dn(1.25,.15,10,34),0,0,0,15327172);for(let le=0;le<3;le+=1)R.add(new Be(2.4,.16,.12),0,0,0,13208149,0,0,le/3*Math.PI);R.add(new Ge(.09,.09,.6,10),.95,0,.32,12867375,Math.PI/2);const V=R.build(r),ee=new Xt;ee.position.set(-2.15,1.6,0),ee.rotation.y=-Math.PI/2,ee.add(V),D.add(ee);const K=[.52,-.52].map(le=>{const de=new ft(new dn(.3,.13,8,20),s);return de.position.set(2,2.25,le),de.rotation.x=Math.PI/2,de.castShadow=!0,D.add(de),de}),j=new dt({color:4464664,map:i.map,emissive:16734768,emissiveIntensity:2,roughness:.3});for(const[le,de,ye,We]of[[2,1.6,.93,.32],[2,1.6,-.93,.32],[-.5,3.12,0,.2]]){const Ne=new ft(new Mt(We,16,10),j);Ne.position.set(le,de,ye),ye!==0&&(Ne.scale.z=.3),D.add(Ne)}const ce=a(16742984,.7,60,.3);return ce.mesh.position.y=3,D.add(ce.mesh),e.add(D),o.push({at:{x:I.x,y:I.y,z:I.z},district:I.district,running:!1,fitted:0,charge:0}),{wheel:V,fitted:K,dial:j,column:ce,spin:0}}),c=new lp(16738874,30,34,1.5);e.add(c);const u=t.coils.map(I=>({at:{x:I.x,y:I.y,z:I.z},taken:!1,district:I.district})),h=new Et;for(let I=0;I<4;I+=1)h.add(new dn(.4,.12,8,24),0,(I-1.5)*.17,0,16777215,Math.PI/2);const m=h.build(s).geometry,f=new Et;f.add(new Be(1.3,.7,1.3),0,.35,0,8350282),f.add(new Be(1.4,.12,1.4),0,.72,0,4934206);const g=f.build(r).geometry,M=u.map((I,U)=>{const D=new ft(g,r);D.position.set(I.at.x,I.at.y,I.at.z),D.castShadow=!0,D.receiveShadow=!0;const X=new ft(m,s);X.name=`coil-${U}`,X.castShadow=!0;const R=a(16756848,.45,34,.34);return R.mesh.position.set(I.at.x,I.at.y+.8,I.at.z),e.add(D,X,R.mesh),{mesh:X,column:R}}),v=t.cells.map(I=>({at:{x:I.x,y:I.y,z:I.z},taken:!1})),d=new dt({map:i.map,color:15984328,emissive:16761946,emissiveIntensity:.9,roughness:.4,metalness:.3,vertexColors:!0}),p=new Et;p.add(new Ge(.22,.22,.55,14),0,0,0,16765562),p.add(new Ge(.24,.24,.1,14),0,.3,0,4864556),p.add(new Ge(.24,.24,.1,14),0,-.3,0,4864556),p.add(new Ge(.08,.08,.12,10),0,.4,0,14721120);const x=p.build(d).geometry,_=new yy({map:qy(n),color:16758872,transparent:!0,opacity:.5,blending:Ti,depthWrite:!1}),w=v.map(()=>{const I=new ft(x,d);I.name="cell",I.castShadow=!0;const U=new Rw(_);return U.scale.setScalar(2),I.add(U),e.add(I),I}),E=new Xt;E.name="beacon",E.position.set(t.beacon.x,t.beacon.y,t.beacon.z);const y=new Et;y.add(new Ge(3.6,4,.8,8),0,3.6,0,13208149);for(let I=0;I<8;I+=1){const U=I/8*Math.PI*2+Math.PI/8;y.add(new Ge(.13,.13,6.4,8),Math.cos(U)*3.3,7,Math.sin(U)*3.3,3495770)}for(const[I,U]of[[-2.4,-2.4],[2.4,-2.4],[-2.4,2.4],[2.4,2.4]])y.add(new Ge(.2,.26,3.6,8),I,1.7,U,3495770);y.add(new Hi(4.3,3.4,8),0,11.8,0,3116936),y.add(new Mt(.5,14,10),0,13.8,0,14721120),y.add(new Ge(.07,.07,5,6),0,16,0,12867375),E.add(y.build(r));const S=new dt({color:16773071,map:i.map,emissive:16762992,emissiveIntensity:.05,roughness:.12,metalness:.2}),P=Array.from({length:15},(I,U)=>{const D=U/14*2-1;return new Ae(1.5*Math.sqrt(1-D*D*.75)+U%2*.16,D*2.1)}),T=new ft(new za(P,28),S);T.position.y=7,T.castShadow=!0,E.add(T);const N=new Xt;N.position.y=7;const L=Ru(16765066,0,2),H=Cu(new Ge(17,1.3,300,36,14,!0).translate(0,150,0),(I,U)=>Math.pow(Math.max(0,1-U/300),2.2));for(const I of[-1,1]){const U=new ft(H,L.material);U.rotation.z=I*(Math.PI/2+.04),U.renderOrder=6,U.frustumCulled=!1,N.add(U)}E.add(N);const b=a(16765066,2.2,90,0);b.mesh.position.y=13,E.add(b.mesh),e.add(E);let z=0;const O={generators:o,coils:u,cells:v,beaconLit:!1,beaconCharge:0,reset(){for(const I of o)I.running=!1,I.fitted=0,I.charge=0;for(const I of u)I.taken=!1;for(const I of v)I.taken=!1;O.beaconLit=!1,O.beaconCharge=0,z=0},update(I,U,D,X,R){let V=1/0;o.forEach((j,ce)=>{const le=l[ce];le.spin+=((j.running?9:j.charge*7)-le.spin)*Math.min(1,I*2.5),le.wheel.rotation.z+=le.spin*I,le.fitted.forEach((Ne,Ce)=>{Ne.visible=j.fitted>Ce});const de=.55+.45*Math.sin(U*3+ce);j.running?(le.dial.emissive.setRGB(.25,1,.82),le.dial.emissiveIntensity=2.4):(le.dial.emissive.setRGB(1,.35+j.charge*.4,.18),le.dial.emissiveIntensity=.6+de*1.8+j.charge*2),le.column.mesh.visible=!j.running,le.column.strength.value=(.34+de*.2)*_v(j.at,D);const ye=Math.hypot(j.at.x-D.x,j.at.y-D.y,j.at.z-D.z);ye<V&&(V=ye,c.position.set(j.at.x,j.at.y+5,j.at.z),j.running?(c.color.setRGB(1,.76,.46),c.intensity=190):(c.color.setRGB(1,.42+j.charge*.3,.2),c.intensity=26+de*26+j.charge*90));const We=j.running?5:j.charge*22;Math.random()<I*We&&Math.hypot(j.at.x-D.x,j.at.z-D.z)<90&&R.emit({x:j.at.x-.5+(Math.random()-.5)*2.4,y:j.at.y+2.7,z:j.at.z+(Math.random()-.5),vx:(Math.random()-.5)*4,vy:2+Math.random()*4,vz:(Math.random()-.5)*4,life:.7,size:.14,r:2.4,g:1.4,b:.5,lift:-9})}),u.forEach((j,ce)=>{const le=M[ce];le.mesh.visible=!j.taken,le.column.mesh.visible=!j.taken,le.column.strength.value=.55*_v(j.at,D),le.mesh.position.set(j.at.x,j.at.y+1.5+Math.sin(U*2+ce)*.12,j.at.z),le.mesh.rotation.set(.35,U*1.3+ce,0)}),v.forEach((j,ce)=>{const le=w[ce];le.visible=!j.taken&&Math.hypot(j.at.x-D.x,j.at.z-D.z)<190,le.position.set(j.at.x,j.at.y+.95+Math.sin(U*2.4+ce)*.12,j.at.z),le.rotation.y=U+ce}),z+=((O.beaconLit?1:0)-z)*Math.min(1,I*1.4);const ee=X&&!O.beaconLit?.5+.5*Math.sin(U*3):0;S.emissiveIntensity=.05+ee*1.6+O.beaconCharge*3+z*2.2,L.strength.value=z*.5,N.visible=z>.01,N.rotation.y=U*(n.reducedMotion?.15:.45),b.mesh.visible=X&&!O.beaconLit,b.strength.value=.3+ee*.3;const K=X&&Math.hypot(t.beacon.x-D.x,t.beacon.z-D.z)<70;c.distance=O.beaconLit||K?120:34,(O.beaconLit||K)&&(c.position.set(t.beacon.x,t.beacon.y+7,t.beacon.z),c.color.setHex(16761978),c.intensity=(ee*60+O.beaconCharge*150+z*260)*.5),T.rotation.y+=I*(.3+O.beaconCharge*5+z*1.5)}};return O}const Mv=17,pf=.46,$A=4.2,vc=new Ve(16768922),KA=new Ve(16734774);class ZA{constructor(e,t,i,r){this.ground=r,this.flock=[],this.spots=[],this.lent=!1,this.notice=0,this.chasing=0,this.siege=!1;const s=th(e),a=ts(e),o=new dt({map:s.map,bumpMap:s.bump,bumpScale:.5,roughness:.78,vertexColors:!0}),l=new dt({map:s.map,color:2898502,roughness:.8}),c=new dt({map:a.map,bumpMap:a.bump,color:12159578,roughness:.4,metalness:.7}),u=new Et;u.add(new Ge(.2,.36,.95,14),0,1.02,0,2503487),u.add(new Ge(.22,.2,.3,14),0,1.6,0,2503487),u.add(new Be(.26,.5,.06),0,1.42,.185,15854556,-.06),u.add(new Mt(.16,14,10),0,1.86,0,9264969),u.add(new Hi(.1,.36,10),0,1.83,.26,12946005,Math.PI/2+.25),u.add(new Ge(.2,.21,.1,16),0,1.99,-.01,4612202),u.add(new Be(.28,.03,.2),0,1.96,.18,4612202),u.add(new Be(.12,.52,.12),-.3,1.42,.02,2503487,.1,0,-.16);for(const p of[-1,1])u.add(new Be(.17,.62,.05),p*.12,.72,-.31,1779248,.3,0,p*.08);u.add(new Mt(.24,12,8),-.12,1.4,-.3,11041358),u.add(new dn(.15,.04,6,14),-.12,1.66,-.32,14715466,1.2);const h=u.build(o).geometry,m=new pr(.085,.46,4,8),f=new pr(.07,.42,4,8),g=new Ge(.075,.045,.32,12).rotateX(Math.PI/2),M=new ul(.068,14),v=2.1,d=Cu(new Hi(v,11,32,12,!0).rotateX(-Math.PI/2).translate(0,0,5.5),(p,x,_)=>Math.pow(Math.max(0,1-_/11),1.5));for(const{roof:p,count:x,late:_}of i.guarded)for(let w=0;w<x;w+=1){const E=new Xt;E.name="magpie";const y=(I,U,D,X=0,R=0,V=0)=>{const ee=new ft(I,U);return ee.position.set(X,R,V),ee.castShadow=!0,D.add(ee),ee};y(h,o,E);const S=[-1,1].map(I=>{const U=new Xt;return U.position.set(I*.12,.68,0),E.add(U),y(m,l,U,0,-.34,0),U}),P=new Xt;P.position.set(.3,1.62,0),E.add(P),y(f,l,P,0,-.06,.26).rotation.x=Math.PI/2,y(g,c,P,0,-.06,.62);const T=new dt({color:16777215,map:a.map,emissive:vc.clone(),emissiveIntensity:3});y(M,T,P,0,-.06,.785).castShadow=!1;const N=Ru(vc,.3,1.8),L=y(d,N.material,P,0,-.06,.78);L.castShadow=!1,L.rotation.x=.02,L.renderOrder=3,t.add(E);const H=p.w/2-3.4,b=p.d/2-3.4,z=[[-H,-b],[H,-b],[H,b],[-H,b]],O=(w%2===0?z:z.slice().reverse()).map(([I,U])=>[p.x+I,p.z+U]);this.flock.push({group:E,legs:S,arm:P,beam:N,bulb:T,roof:p,route:O,leg:0,at:new B,facing:0,state:"patrol",timer:0,seen:0,stride:0,moving:0,sway:w*2.1,late:_,drop:0})}for(let p=0;p<2;p+=1){const x=new Ny(vc.getHex(),0,26,pf,.5,1.4);t.add(x,x.target),this.spots.push(x)}this.reset()}reset(){const e=new Map;for(const t of this.flock){const i=e.get(t.roof)??0;e.set(t.roof,i+1);const r=i*2%4,[s,a]=t.route[r];t.leg=(r+1)%4,t.at.set(s,t.roof.top,a);const[o,l]=t.route[t.leg];t.facing=Math.atan2(o-s,l-a),t.state="patrol",t.timer=0,t.seen=0,t.moving=0,t.drop=0}this.siege=!1,this.notice=0,this.chasing=0}land(){this.siege=!0;for(const e of this.flock)e.late&&(e.drop=40)}alert(e,t){let i=0;for(const r of this.flock)r.late&&!this.siege||r.state!=="patrol"&&r.state!=="home"||Math.abs(r.at.y-e.y)>5||Math.hypot(r.at.x-e.x,r.at.z-e.z)>t||(r.state="notice",r.timer=.6,r.seen=1,i+=1);return i}fell(e,t,i){const r=[];for(const s of this.flock)s.late&&!this.siege||s.state==="dazed"||Math.hypot(s.at.x-e.x,s.at.y-e.y,s.at.z-e.z)>t||(s.state="dazed",s.timer=i,s.seen=0,r.push({x:s.at.x,y:s.at.y+1,z:s.at.z}));return r}dazzle(e,t,i,r){let s=0;for(const a of this.flock){const o=a.at.x-e.x,l=a.at.z-e.z,c=Math.hypot(o,l);c>r||Math.abs(a.at.y-e.y)>6||a.state==="dazed"||a.late&&!this.siege||c>3.2&&(o*t+l*i)/c<.45||(a.state="dazed",a.timer=5,a.seen=0,s+=1)}return s}stomp(e){for(const t of this.flock){if(t.state==="dazed"&&t.timer>5||t.late&&!this.siege)continue;const i=e.y-t.at.y;if(i>.2&&i<2.4&&Math.hypot(e.x-t.at.x,e.z-t.at.z)<1.25)return t.state="dazed",t.timer=11,t.seen=0,!0}return!1}stand(e){for(const t of this.flock)t.group.visible&&t.drop<4&&e.put(t.at.x,t.at.y,t.at.z,1.7-t.drop*.3)}near(e,t){return this.flock.some(i=>!(i.late&&!this.siege)&&i.state!=="dazed"&&Math.abs(i.at.y-e.y)<6&&Math.hypot(i.at.x-e.x,i.at.z-e.z)<t)}update(e,t,i,r,s,a,o,l){this.notice=0,this.chasing=0;let c=null,u=null,h=1/0,m=1/0;for(const f of this.flock){const g=i.x-f.at.x,M=i.z-f.at.z,v=Math.hypot(g,M)||.001,d=i.y-f.at.y,p=Math.hypot(v,d);if(f.group.visible=p<170&&(!f.late||this.siege),!f.group.visible)continue;p<h?(u=c,m=h,c=f,h=p):p<m&&(u=f,m=p);const x=Math.abs(d)<3.5&&i.x>f.roof.solid.x0-1&&i.x<f.roof.solid.x1+1&&i.z>f.roof.solid.z0-1&&i.z<f.roof.solid.z1+1,_=Math.atan2(g,M);let w=_-f.facing;w=Math.atan2(Math.sin(w),Math.cos(w));let E=!1;f.drop>0&&(f.drop=Math.max(0,f.drop-e*16)),a&&f.drop<=0&&p<Mv&&Math.abs(d)<7&&(E=Math.abs(w)<pf&&p<Mv||v<2.6||r>.4&&x,E&&this.ground.sight({x:f.at.x,y:f.at.y+1.7,z:f.at.z},{x:i.x,y:i.y+1.2,z:i.z})<.98&&(E=!1));let y=0,S=0,P=0,T=f.facing;if(f.timer-=e,f.state==="patrol"||f.state==="home"){f.seen=E?Math.min(1,f.seen+e*(p<6?3.4:1.7)*s):Math.max(0,f.seen-e*.6);const[O,I]=f.route[f.leg],U=Math.hypot(O-f.at.x,I-f.at.z);U<.4&&(f.leg=(f.leg+1)%4,f.timer=1.1,f.state="patrol"),T=Math.atan2(O-f.at.x,I-f.at.z),(f.timer<=0||f.state==="home")&&(P=2.1,y=(O-f.at.x)/Math.max(U,.01),S=(I-f.at.z)/Math.max(U,.01)),f.seen>.35&&(T=_,P*=.3),f.seen>=1&&(f.state="notice",f.timer=.45,l.noticed())}else if(f.state==="notice")T=_,f.timer<=0&&(f.state="chase",f.timer=6);else if(f.state==="chase")T=_,this.chasing+=1,E&&x&&(f.timer=4),f.timer<=0||!a?(f.state="home",f.seen=0):x&&v<2.1&&Math.abs(d)<1.8?(f.state="windup",f.timer=.42/s,l.swing()):v>1.4&&(P=6.3*s,y=g/v,S=M/v);else if(f.state==="windup")this.chasing+=1,T=_,f.timer<=0&&(a&&v<2.7&&Math.abs(d)<1.5&&l.prod(f.at),f.state="rest",f.timer=.9);else if(f.state==="rest")this.chasing+=1,f.timer<=0&&(f.state="chase",f.timer=4);else{if(Math.random()<e*9){const O=t*5+f.sway;o.emit({x:f.at.x+Math.cos(O)*.45,y:f.at.y+1.7,z:f.at.z+Math.sin(O)*.45,vx:0,vy:.4,vz:0,life:.6,size:.16,r:1.8,g:1.5,b:.7})}f.timer<=0&&(f.state="home",f.seen=0)}this.notice=Math.max(this.notice,f.state==="patrol"||f.state==="home"?f.seen:f.state==="dazed"?0:1);let N=T-f.facing;N=Math.atan2(Math.sin(N),Math.cos(N)),f.state!=="dazed"&&(f.facing+=N*Math.min(1,e*(f.state==="patrol"?2.6:8))),f.moving+=(P-f.moving)*Math.min(1,e*8),f.at.x+=y*f.moving*e,f.at.z+=S*f.moving*e,this.ground.push(f.at,.45,f.at.y);const L=f.roof.solid;f.at.x=Math.max(L.x0+.9,Math.min(L.x1-.9,f.at.x)),f.at.z=Math.max(L.z0+.9,Math.min(L.z1-.9,f.at.z)),f.stride+=e*f.moving*$A*.5;const H=f.state==="dazed"&&f.timer<11?Math.min(1,f.timer*2):0;f.group.position.set(f.at.x,f.at.y+f.drop+Math.abs(Math.sin(f.stride))*.05*Math.min(1,f.moving),f.at.z),f.group.rotation.set(H*-.35,f.facing,H*Math.sin(t*3+f.sway)*.14,"YXZ"),f.legs[0].rotation.x=Math.sin(f.stride)*.6*Math.min(1,f.moving/2),f.legs[1].rotation.x=-f.legs[0].rotation.x;const b=f.state==="windup"?-1.3:f.state==="rest"&&f.timer>.6?.5:0;f.arm.rotation.x+=((f.state==="dazed"?1.1:b)-f.arm.rotation.x)*Math.min(1,e*14),f.arm.rotation.y=f.state==="patrol"?Math.sin(t*.9+f.sway)*.28:0;const z=f.state==="patrol"||f.state==="home"?f.seen:1;f.beam.colour.copy(vc).lerp(KA,z),f.bulb.emissive.copy(f.beam.colour),f.beam.strength.value=f.state==="dazed"?0:.34+z*.2,f.bulb.emissiveIntensity=f.state==="dazed"?.1:3}[c,u].forEach((f,g)=>{if(g===1&&this.lent)return;const M=this.spots[g];M.angle=pf,M.distance=26,M.decay=1.4;const v=g===0?h:m;if(!f||f.state==="dazed"||v>80){M.intensity=0;return}const d=f.facing+f.arm.rotation.y;M.color.copy(f.beam.colour),M.intensity=130,M.position.set(f.at.x+Math.sin(d)*.9+Math.cos(d)*.3,f.at.y+1.55,f.at.z+Math.cos(d)*.9-Math.sin(d)*.3),M.target.position.set(M.position.x+Math.sin(d)*9,f.at.y+.2,M.position.z+Math.cos(d)*9)})}}const Pu=8.6,$y=52,Io=2,JA=.45,QA=27,jA=11.2,eR=3.4,mf=33;class tR{constructor(e,t){this.ground=e,this.tell=t,this.at=new B,this.velocity=new B,this.mode="ground",this.heading=0,this.pitch=-.12,this.bank=0,this.airspeed=0,this.rolling=0,this.charges=Io,this.recharge=0,this.impact=0,this.aim=null,this.line=null,this.lift=0,this.hooked=null,this.zipFor=0,this.cool=0,this.coyote=0,this.wish=0,this.stepIn=0,this.aimIn=0,this.openFor=0}reset(e,t,i,r){this.at.set(e,t,i),this.velocity.set(0,0,0),this.mode="ground",this.heading=r,this.pitch=-.12,this.bank=0,this.airspeed=0,this.rolling=0,this.charges=Io,this.recharge=0,this.impact=0,this.aim=null,this.line=null,this.hooked=null,this.lift=0,this.zipFor=0,this.cool=0,this.coyote=0,this.wish=0,this.aimIn=0}shove(e,t,i){if(this.mode==="zip"&&(this.line=null,this.hooked=null),this.mode==="glide"){this.airspeed=Math.max(9,this.airspeed*.6),this.velocity.set(e,t,i);return}this.velocity.set(e,t,i),this.mode="air",this.coyote=0}step(e,t,i,r,s,a,o,l){let c=0;const u=-Math.sin(i),h=-Math.cos(i);let m=u*t.move.y+Math.cos(i)*t.move.x,f=h*t.move.y-Math.sin(i)*t.move.x;l&&(m=0,f=0);const g=Math.hypot(m,f);this.cool=Math.max(0,this.cool-e),this.rolling=Math.max(0,this.rolling-e),this.wish=Math.max(0,this.wish-e),this.lift+=(o-this.lift)*Math.min(1,e*4),this.charges<Io&&(this.recharge+=e,this.recharge>=eR&&(this.recharge=0,this.charges+=1,this.tell("ready"))),this.aimIn-=e,this.aimIn<=0&&(this.aimIn=.07,this.aim=this.mode==="zip"?null:this.ground.ledge(this.at,s,a,$y)),t.pressed("primary")&&this.mode!=="zip"&&(this.aim&&this.cool<=0?(this.line=this.aim.point,this.hooked=this.aim.solid,this.mode="zip",this.zipFor=0,this.rolling=0,this.tell("throw")):this.tell("nohook"));const M=this.at.y;if(this.mode==="zip"&&this.line&&this.hooked){this.zipFor+=e;const x=this.line.x-this.at.x,_=this.line.y+.5-this.at.y,w=this.line.z-this.at.z,E=Math.hypot(x,_,w)||1,y=Math.hypot(x,w),S=Math.min(36,12+this.zipFor*70);if(this.velocity.set(x/E*S,_/E*S,w/E*S),y>.4&&(this.heading=Math.atan2(x,w)),t.pressed("jump"))this.line=null,this.hooked=null,this.cool=.35,this.openWing();else if(E<1.5||y<1.1&&_<.6||this.zipFor>2.6){const P=this.hooked,T=E<4;if(this.line=null,this.hooked=null,this.cool=.35,T){const N=Math.min(P.x1-.7,Math.max(P.x0+.7,this.at.x)),L=Math.min(P.z1-.7,Math.max(P.z0+.7,this.at.z)),H=N-this.at.x,b=L-this.at.z;this.at.set(N,P.top+.1,L);const z=Math.hypot(H,b)||1;this.velocity.set(H/z*6,5.5,b/z*6),this.mode="air",this.coyote=.2,this.tell("catch")}else this.velocity.multiplyScalar(.5),this.mode="air"}}else if(this.mode==="glide"){c=-t.move.x*1.75*e;const x=Math.max(-.95,Math.min(.34,-.13-(r-.2)*.95-Math.max(0,t.move.y)*.05+Math.max(0,-t.move.y)*.34));this.pitch+=(x-this.pitch)*Math.min(1,e*5),this.airspeed+=(-Math.sin(this.pitch)*24-this.airspeed*this.airspeed*.0092)*e,this.airspeed<9.5&&(this.pitch=Math.min(this.pitch,-.2)),this.airspeed=Math.max(7,Math.min(mf,this.airspeed)),t.pressed("dash")&&this.charges>0&&(this.charges-=1,this.airspeed=Math.min(mf,this.airspeed+12),this.rolling=0,this.pitch=Math.max(this.pitch,.12),this.tell("dash"));let _=Math.atan2(u,h)-this.heading;_=Math.atan2(Math.sin(_),Math.cos(_)),this.heading+=_*Math.min(1,e*7),this.bank+=(Math.max(-.75,Math.min(.75,_*1.4+t.move.x*.5))-this.bank)*Math.min(1,e*7);const w=Math.cos(this.pitch)*this.airspeed,E=Math.min(1,e*7);this.velocity.x+=(Math.sin(this.heading)*w-this.velocity.x)*E,this.velocity.z+=(Math.cos(this.heading)*w-this.velocity.z)*E,this.velocity.y+=(Math.sin(this.pitch)*this.airspeed+this.lift*13-this.velocity.y)*E,this.openFor+=e,t.pressed("jump")&&this.openFor>.4&&(this.mode="air",this.tell("close"))}else{if(t.pressed("jump")&&(this.wish=.13),this.mode==="ground"?this.coyote=.12:this.coyote=Math.max(0,this.coyote-e),t.pressed("dash")&&this.charges>0&&!l){this.charges-=1,this.rolling=.32;const _=g>.2?m/g:Math.sin(this.heading),w=g>.2?f/g:Math.cos(this.heading);this.velocity.x=_*19,this.velocity.z=w*19,this.tell("dash")}if(this.rolling<=0){const _=Math.min(1,e*(this.mode==="ground"?13:3.2));this.velocity.x+=(m*Pu-this.velocity.x)*_,this.velocity.z+=(f*Pu-this.velocity.z)*_}this.wish>0&&this.coyote>0&&!l?(this.velocity.y=jA,this.mode="air",this.wish=0,this.coyote=0,this.tell("jump")):this.mode==="air"&&t.pressed("jump")&&(this.openWing(),this.wish=0),this.velocity.y=Math.max(-44,this.velocity.y-QA*e);const x=Math.hypot(this.velocity.x,this.velocity.z);if(x>.6&&g>.1){let _=Math.atan2(this.velocity.x,this.velocity.z)-this.heading;_=Math.atan2(Math.sin(_),Math.cos(_)),this.heading+=_*Math.min(1,e*13)}this.bank+=(0-this.bank)*Math.min(1,e*9),this.mode==="ground"&&x>2&&(this.stepIn-=e*x,this.stepIn<=0&&(this.stepIn=2.6,this.tell("step")))}Math.abs(this.at.x)>hc&&(this.velocity.x-=Math.sign(this.at.x)*(Math.abs(this.at.x)-hc)*6*e+Math.sign(this.at.x)*20*e),Math.abs(this.at.z)>hc&&(this.velocity.z-=Math.sign(this.at.z)*(Math.abs(this.at.z)-hc)*6*e+Math.sign(this.at.z)*20*e),this.at.x+=this.velocity.x*e,this.at.z+=this.velocity.z*e;const v=this.ground.push(this.at,JA,M);if(v&&this.mode!=="zip"){const x=-(this.velocity.x*v.nx+this.velocity.z*v.nz),_=v.solid.top-M;x>.5&&this.mode!=="ground"&&_<2.8?(this.at.x-=v.nx*.9,this.at.z-=v.nz*.9,this.at.y=v.solid.top,this.velocity.set(-v.nx*5,2,-v.nz*5),this.mode="air",this.coyote=.2,this.tell("catch")):(x>0&&(this.velocity.x+=v.nx*x,this.velocity.z+=v.nz*x),this.mode==="glide"&&x>5&&(this.mode="air",this.velocity.x+=v.nx*6,this.velocity.z+=v.nz*6,this.velocity.y=Math.min(this.velocity.y,1),this.tell("bump")))}const d=this.at.y;this.at.y+=this.velocity.y*e;const p=this.ground.floor(this.at.x,this.at.z,d);return this.at.y<=p?(this.at.y=p,this.mode!=="ground"&&this.velocity.y<=0&&(this.impact=-this.velocity.y,this.mode==="glide"&&(this.airspeed=0),this.mode==="zip"&&(this.line=null,this.hooked=null),this.mode="ground",this.tell(this.impact>27?"thud":"land")),this.velocity.y=0):this.mode==="ground"&&this.at.y>p+.35&&(this.mode="air"),c}openWing(){const e=Math.hypot(this.velocity.x,this.velocity.z);this.airspeed=Math.max(13,Math.min(mf,e+Math.max(0,-this.velocity.y)*.5)),this.pitch=Math.max(-.5,Math.min(.2,Math.atan2(this.velocity.y,Math.max(6,e)))),this.mode="glide",this.openFor=0,this.rolling=0,this.tell("open")}}function gf(n,e,t){return n?{l:n.left,t:n.top,r:n.right,b:n.bottom}:{l:e,t,r:e,b:t}}let Sv=null,xc=null;function Ky(n){if(xc&&n===Sv)return xc;const{width:e,height:t,inset:i,free:r}=n,s=e-i.right,a=gf(n.objective,i.left,i.top),o=gf(n.pause,s,i.top),l=gf(n.actions,s,t-i.bottom);let c=s;for(const h of[n.pause,n.counters])h&&h.top+h.bottom<t&&h.left>a.r&&(c=Math.min(c,h.left));const u=n.shape==="upright";return Sv=n,xc={shape:u?"upright":n.shape==="short"?"side":"wide",touch:n.touch,objective:a,pause:o,buttons:l,clear:{l:r.left+(u?12:20),t:r.top+8,r:r.right-(r.right<s?8:12),b:r.bottom-8},slot:{l:a.r+8,t:i.top+8,r:c-8,b:Math.max(i.top+8,r.top)},tight:!u&&n.shape==="short"&&r.bottom-r.top<150},xc}function nR(n,e){const t=e.free,i=Ky(e);n.beginPath(),n.rect(t.left,t.top,t.right-t.left,t.bottom-t.top),i.slot.r>i.slot.l&&n.rect(i.slot.l,e.inset.top,i.slot.r-i.slot.l,t.top-e.inset.top),n.clip()}const wv="#f6ead2",fs="rgba(6, 22, 27, 0.72)",vf="#7ff3e0",xf="#ff6a40",Lu={coil:"#ffb070",generator:"#ff7d50",winch:"#ff9f7a",cell:"#ffd27a",beacon:"#ffe09a"},iR="600 13px ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif",ls=new B;function Ev(n){var e;(e=n.getContext("2d"))==null||e.clearRect(0,0,n.width,n.height)}function rR(n,e,t,i,r){if(n.fillStyle=fs,n.beginPath(),n.arc(t,i,r+5,0,Math.PI*2),n.fill(),n.strokeStyle=Lu[e],n.fillStyle=Lu[e],n.lineWidth=2,n.beginPath(),e==="coil")n.arc(t,i,r*.8,0,Math.PI*2),n.moveTo(t+r*.35,i),n.arc(t,i,r*.35,0,Math.PI*2),n.stroke();else if(e==="generator"){const s=[[.25,-1],[-.6,.2],[-.02,.2],[-.25,1],[.6,-.25],[.02,-.25]];for(const[a,o]of s)n.lineTo(t+a*r,i+o*r);n.closePath(),n.fill()}else if(e==="cell")n.strokeRect(t-r*.5,i-r*.6,r,r*1.4),n.fillRect(t-r*.22,i-r,r*.44,r*.3),n.fillRect(t-r*.28,i,r*.56,r*.6);else if(e==="winch")n.moveTo(t,i-r),n.lineTo(t,i),n.arc(t-r*.35,i+r*.2,r*.45,-.4,Math.PI*1.05),n.stroke();else{n.arc(t,i,r*.35,0,Math.PI*2),n.fill(),n.beginPath();for(let s=0;s<6;s+=1){const a=s/6*Math.PI*2;n.moveTo(t+Math.cos(a)*r*.55,i+Math.sin(a)*r*.55),n.lineTo(t+Math.cos(a)*r,i+Math.sin(a)*r)}n.stroke()}}function sR(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s);const a=(S,P,T)=>{const N=i.createRadialGradient(r/2,s/2,Math.min(r,s)*T,r/2,s/2,Math.hypot(r,s)*.55);N.addColorStop(0,`rgba(${S}, 0)`),N.addColorStop(1,`rgba(${S}, ${P.toFixed(3)})`),i.fillStyle=N,i.fillRect(0,0,r,s)};a("3, 14, 18",.42,.4),t.cold>0&&a("120, 214, 220",.3*t.cold,.34);const o=Math.max(0,.5-t.health)*.64+(t.reducedMotion?0:t.hurt*.45);o>.01&&a("214, 58, 30",Math.min(.7,o),.32);const l=Ky(e),{clear:c}=l,u=Math.tan(t.camera.fov*Math.PI/360),h=S=>{ls.set(S.x,S.y,S.z).applyMatrix4(t.camera.matrixWorldInverse);const P=Math.max(.1,Math.abs(ls.z));return{x:r/2+ls.x/(P*u*t.camera.aspect)*(r/2),y:s/2-ls.y/(P*u)*(s/2),ahead:ls.z<-.1}};i.save(),nR(i,e),i.font=iR,i.textAlign="center",i.textBaseline="middle",i.lineJoin="round";const m=l.shape!=="wide",f=m?8:9,g=(S,P,T)=>{i.lineWidth=3,i.strokeStyle=fs,i.strokeText(S,P,T),i.fillStyle=wv,i.fillText(S,P,T)},M=(S,P,T,N,L,H,b)=>{i.lineWidth=N,i.strokeStyle=L,i.beginPath(),i.arc(S,P,T,H,b),i.stroke()};if(t.hook){const S=h(t.hook);if(S.ahead){const P=t.reducedMotion?0:t.time*1.4;M(S.x,S.y,14,5,fs,0,Math.PI*2);for(let T=0;T<3;T+=1)M(S.x,S.y,14,2.5,vf,P+T/3*Math.PI*2,P+T/3*Math.PI*2+1.4);i.fillStyle=vf,i.beginPath(),i.arc(S.x,S.y,2.5,0,Math.PI*2),i.fill()}}const v=26,d=c.l+v,p=Math.max(d+1,c.r-v),x=c.t+v+14,_=Math.max(x+1,c.b-v-12),w=[];for(const S of t.markers){const P=Math.hypot(S.at.x-t.juno.x,S.at.y-t.juno.y,S.at.z-t.juno.z),T=h(S.at);let{x:N,y:L}=T;const H=T.ahead&&N>d&&N<p&&L>x&&L<_;let b=0;if(H&&P<9)continue;if(!H){const D=(d+p)/2,X=(x+_)/2,R=T.ahead?N-D:(ls.x>=0?1:-1)*r,V=T.ahead?L-X:s*.25;b=Math.atan2(V,R);const ee=1/Math.max(Math.abs(Math.cos(b))/((p-d)/2),Math.abs(Math.sin(b))/((_-x)/2));N=D+Math.cos(b)*ee,L=X+Math.sin(b)*ee}const z=D=>w.some(([X,R])=>Math.abs(X-N)<66&&Math.abs(R-D)<42);let O=L;for(let D=1;D<9&&(z(O)||O<x||O>_);D+=1)O=L+(D%2===0?-1:1)*Math.ceil(D/2)*42;if(z(O)||O<x||O>_)continue;L=O,w.push([N,L]),rR(i,S.kind,N,L,f),H||(i.fillStyle=Lu[S.kind],i.save(),i.translate(N,L),i.rotate(b),i.beginPath(),i.moveTo(f+13,0),i.lineTo(f+6,-5),i.lineTo(f+6,5),i.closePath(),i.fill(),i.restore());const I=m||!H?`${Math.round(P)} m`:`${S.label}, ${Math.round(P)} m`,U=i.measureText(I).width/2+2;g(I,Math.max(c.l+U,Math.min(c.r-U,N)),L+f+16)}let E=null;if(t.dial){const S=h(t.dial.at);if(S.ahead){const P=Math.max(c.l+46,Math.min(c.r-46,S.x)),T=Math.max(c.t+72,Math.min(c.b-46,S.y));E={x:P,y:T},M(P,T,26,9,fs,0,Math.PI*2),M(P,T,26,5,Lu.beacon,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(1,t.dial.progress));const N=-Math.PI/2,L=N+t.dial.band*Math.PI*2,H=t.dial.width*Math.PI;M(P,T,37,9,fs,0,Math.PI*2),t.dial.live&&M(P,T,37,6,vf,L-H,L+H);const b=N+t.dial.needle*Math.PI*2;i.strokeStyle=t.dial.live?wv:xf,i.lineWidth=3,i.beginPath(),i.moveTo(P+Math.cos(b)*31,T+Math.sin(b)*31),i.lineTo(P+Math.cos(b)*43,T+Math.sin(b)*43),i.stroke(),g(`${Math.round(t.dial.progress*100)}%`,P,T)}}for(const S of t.threats){const P=h(S.at);let{x:T,y:N}=P;const L=P.ahead&&T>d&&T<p&&N>x&&N<_,H=(d+p)/2,b=(x+_)/2,z=P.ahead?T-H:(ls.x>=0?1:-1)*r,O=P.ahead?N-b:-s*.1,I=L?Math.PI/2:Math.atan2(O,z);if(L)N-=34;else{const X=1/Math.max(Math.abs(Math.cos(I))/((p-d)/2),Math.abs(Math.sin(I))/((_-x)/2));T=H+Math.cos(I)*X*.86,N=b+Math.sin(I)*X*.86}const U=S.heat>=1||t.reducedMotion?1:.75+.25*Math.sin(t.time*24),D=(13+S.heat*6)*U;i.save(),i.translate(T,N),i.rotate(I),i.beginPath(),i.moveTo(D,0),i.lineTo(-D*.7,-D*.85),i.lineTo(-D*.25,0),i.lineTo(-D*.7,D*.85),i.closePath(),i.lineWidth=5,i.strokeStyle=fs,i.stroke(),i.fillStyle=S.heat>=1?xf:"#ffb070",i.fill(),i.restore(),g(S.heat>=1?"Dodge":"Shrike",Math.max(c.l+26,Math.min(c.r-26,T)),L?N-D-10:N+D+14)}t.pops.forEach((S,P)=>{const T=h(S.at);if(!T.ahead||S.life<=0)return;const N=i.measureText(S.text).width/2+4;i.globalAlpha=Math.min(1,S.life*2);const L=Math.max(c.l+N,Math.min(c.r-N,T.x));let H=T.y-(1.4-S.life)*(t.reducedMotion?0:34)-P*17;E&&Math.abs(L-E.x)<46+N&&Math.abs(H-E.y)<56&&(H=E.y+60+P*17),g(S.text,L,Math.max(c.t+44,Math.min(c.b-10,H))),i.globalAlpha=1});const y=(S,P,T)=>{const N=Math.min(150,(c.r-c.l)*.5),L=(c.l+c.r)/2,H=c.t+10;i.fillStyle=fs,i.fillRect(L-N/2-3,H+10,N+6,10),i.fillStyle=T?xf:"#ffdf9a",i.fillRect(L-N/2,H+13,N*Math.min(1,P),4),g(S,L,H)};t.marked?y("Bolt coming, get clear",1,!0):t.watch>.05?y("In the searchlight",t.watch,t.watch>.7):t.notice>.05&&y(t.notice>=1?"Magpies on to you":"In the torchlight",t.notice,t.notice>=1),i.restore()}const aR=`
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
}`,oR=`
varying vec4 vColor;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p) * 2.0;
  float a = smoothstep(1.0, 0.0, d);
  gl_FragColor = vec4(vColor.rgb * a * a * vColor.a, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,fa=class fa{constructor(e){this.count=0,this.geometry=new At,this.scale={value:600},this.capacity=e,this.data=new Float32Array(e*fa.STRIDE),this.positions=new Float32Array(e*3),this.colors=new Float32Array(e*4),this.sizes=new Float32Array(e),this.geometry.setAttribute("position",new Yt(this.positions,3).setUsage(qr)),this.geometry.setAttribute("aColor",new Yt(this.colors,4).setUsage(qr)),this.geometry.setAttribute("aSize",new Yt(this.sizes,1).setUsage(qr)),this.material=new yn({vertexShader:aR,fragmentShader:oR,uniforms:{uScale:this.scale},blending:Ti,depthWrite:!1,transparent:!0}),this.points=new Dw(this.geometry,this.material),this.points.frustumCulled=!1,this.points.renderOrder=5,this.geometry.setDrawRange(0,0)}emit(e){if(this.count>=this.capacity)return;const t=this.count*fa.STRIDE,i=this.data;i[t]=e.x,i[t+1]=e.y,i[t+2]=e.z,i[t+3]=e.vx,i[t+4]=e.vy,i[t+5]=e.vz,i[t+6]=e.life,i[t+7]=e.life,i[t+8]=e.size,i[t+9]=e.r,i[t+10]=e.g,i[t+11]=e.b,i[t+12]=e.lift??0,i[t+13]=e.drag??0,this.count+=1}burst(e,t,i,r,s,a,o,l,c,u,h=0){for(let m=0;m<r;m+=1){const f=Math.random()*Math.PI*2,g=Math.random()*2-1,M=Math.sqrt(1-g*g),v=s*(.35+Math.random()*.65);this.emit({x:e,y:t,z:i,vx:Math.cos(f)*M*v,vy:g*v*.6+s*.2,vz:Math.sin(f)*M*v,life:a*(.5+Math.random()*.5),size:o*(.6+Math.random()*.8),r:l,g:c,b:u,lift:h,drag:1.6})}}clear(){this.count=0,this.geometry.setDrawRange(0,0)}update(e,t,i){const r=this.data,s=fa.STRIDE;let a=0;for(;a<this.count;){const o=a*s;if(r[o+6]-=e,r[o+6]<=0){this.count-=1;const h=this.count*s;if(h!==o)for(let m=0;m<s;m+=1)r[o+m]=r[h+m];continue}const l=Math.max(0,1-r[o+13]*e);r[o+3]*=l,r[o+4]=r[o+4]*l+r[o+12]*e,r[o+5]*=l,r[o]+=r[o+3]*e,r[o+1]+=r[o+4]*e,r[o+2]+=r[o+5]*e;const c=r[o+6]/r[o+7],u=Math.min(1,c*2.5)*Math.min(1,(1-c)*8);this.positions[a*3]=r[o],this.positions[a*3+1]=r[o+1],this.positions[a*3+2]=r[o+2],this.colors[a*4]=r[o+9],this.colors[a*4+1]=r[o+10],this.colors[a*4+2]=r[o+11],this.colors[a*4+3]=u,this.sizes[a]=r[o+8]*(.6+.4*c),a+=1}this.geometry.setDrawRange(0,this.count),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aColor.needsUpdate=!0,this.geometry.attributes.aSize.needsUpdate=!0,this.scale.value=t/(2*Math.tan(i*Math.PI/360))}};fa.STRIDE=14;let dp=fa;const lR=`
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
}`,cR=`
varying float vShow;
void main() { gl_FragColor = vec4(vec3(0.5, 0.72, 0.74) * vShow * 0.34, 1.0); }`;function uR(n,e){const t=n.quality==="low"?500:n.quality==="medium"?1300:2200,i=new Float32Array(t*6),r=new Float32Array(t*2),s=new Float32Array(t*2);for(let c=0;c<t;c+=1){const u=[Math.random(),Math.random(),Math.random()];i.set(u,c*6),i.set(u,c*6+3),r[c*2+1]=1,s.fill(c/t,c*2,c*2+2)}const a=new At;a.setAttribute("position",new Yt(i,3)),a.setAttribute("aEnd",new Yt(r,1)),a.setAttribute("aPick",new Yt(s,1));const o={uTime:{value:0},uAmount:{value:0},uEye:{value:new B},uDrift:{value:new B}},l=new wy(a,new yn({uniforms:o,vertexShader:lR,fragmentShader:cR,transparent:!0,blending:Ti,depthWrite:!1}));return l.frustumCulled=!1,l.renderOrder=5,e.add(l),{update(c,u,h,m){l.visible=h>.01,o.uTime.value=c,o.uAmount.value=n.reducedMotion?h*.4:h,o.uEye.value.copy(u),o.uDrift.value.copy(m)}}}const mi=9,Tv=.105;class hR{constructor(e){this.tails=[],this.spots=new Float32Array(2*(mi+1)*2*3),this.shape=new At,this.root=new B,this.step=new B,this.side=new B,this.clock=0;const t=[],i=[];for(let r=0;r<2;r+=1){this.tails.push({now:Array.from({length:mi+1},()=>new B),was:Array.from({length:mi+1},()=>new B),long:r===0?1:.78,offset:r===0?-.05:.06});const s=r*(mi+1)*2;for(let a=0;a<=mi;a+=1)i.push(0,a/4,.5,a/4);for(let a=0;a<mi;a+=1){const o=s+a*2;t.push(o,o+1,o+2,o+1,o+3,o+2)}}this.shape.setAttribute("position",new Yt(this.spots,3).setUsage(qr)),this.shape.setAttribute("uv",new tt(i,2)),this.shape.setIndex(t),this.mesh=new ft(this.shape,e),this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.mesh.name="scarf"}update(e,t,i){this.clock+=e;const r=t.matrixWorld.elements;this.side.set(r[0],r[1],r[2]).normalize();const s=Math.min(e,1/30);this.tails.forEach((a,o)=>{if(this.root.setFromMatrixPosition(t.matrixWorld).addScaledVector(this.side,a.offset),a.now[0].distanceToSquared(this.root)>9)for(let c=0;c<=mi;c+=1)a.now[c].copy(this.root),a.now[c].y-=c*Tv,a.was[c].copy(a.now[c]);a.now[0].copy(this.root);const l=Math.sin(this.clock*(9+i*10)+o*2);for(let c=1;c<=mi;c+=1){const u=a.now[c];this.step.subVectors(u,a.was[c]).multiplyScalar(.93),a.was[c].copy(u),u.add(this.step),u.y-=10*s*s,u.x+=(2.4+Math.sin(this.clock*1.7+c*.5)*1.6)*s*s,u.z+=1.2*s*s,u.addScaledVector(this.side,l*(.8+i*16)*s*s*Math.sin(c*1.1-this.clock*12)),u.y+=Math.cos(this.clock*14-c*1.3)*i*9*s*s}for(let c=0;c<3;c+=1)for(let u=1;u<=mi;u+=1){this.step.subVectors(a.now[u],a.now[u-1]);const h=this.step.length()||.001;a.now[u].copy(a.now[u-1]).addScaledVector(this.step,Tv*a.long/h)}for(let c=0;c<=mi;c+=1){const u=.05+c/mi*.035,h=(o*(mi+1)+c)*6,m=a.now[c];this.spots[h]=m.x-this.side.x*u,this.spots[h+1]=m.y-this.side.y*u,this.spots[h+2]=m.z-this.side.z*u,this.spots[h+3]=m.x+this.side.x*u,this.spots[h+4]=m.y+this.side.y*u,this.spots[h+5]=m.z+this.side.z*u}}),this.shape.attributes.position.needsUpdate=!0,this.shape.computeVertexNormals()}}const yf=37,fR=62;class dR{constructor(e,t,i,r=5){this.ground=i,this.all=[],this.awake=0,this.want=new B,this.look=new B;const s=th(e),a=ts(e),o=new dt({map:s.map,bumpMap:s.bump,bumpScale:.5,roughness:.75,vertexColors:!0,side:sn,emissive:3820134,emissiveIntensity:.5}),l=new dt({map:a.map,bumpMap:a.bump,roughness:.45,metalness:.55,vertexColors:!0}),c=d=>{const p=new At,x=[],_=[];for(let w=1;w<d.length-1;w+=1)for(const E of[d[0],d[w],d[w+1]])x.push(...E),_.push(E[0]*.5,E[2]*.5);return p.setAttribute("position",new tt(x,3)),p.setAttribute("uv",new tt(_,2)),p.computeVertexNormals(),p},u=new Et;for(const d of[-1,1])u.add(c([[0,0,1.2],[d*1.5,.35,.7],[d*1.5,.3,-.9],[0,0,-.7]]),0,0,0,3952499),u.add(c([[d*1.5,.35,.7],[d*2.1,.42,.35],[d*2.1,.36,-1.1],[d*1.5,.3,-.9]]),0,0,0,15853260),u.add(c([[d*2.1,.42,.35],[d*3.7,.2,-1.3],[d*3.1,.24,-1.2],[d*2.8,.3,-1.7],[d*2.1,.36,-1.1]]),0,0,0,3952499),u.add(c([[0,0,-2.2],[d*.35,.05,-2.2],[d*1.2,.35,-3.7],[d*.3,.1,-3]]),0,0,0,12996666);const h=u.build(o).geometry,m=new Et;m.add(new Ge(.06,.06,4.4,8),0,-.05,-.8,2831682,Math.PI/2),m.add(new pr(.2,.75,4,10),0,-.45,-.1,5849194,Math.PI/2-.2),m.add(new Mt(.17,12,10),0,-.3,.62,9264969),m.add(new Mt(.19,12,6,0,Math.PI*2,0,1.7),0,-.27,.6,15853260),m.add(new Hi(.08,.34,8),0,-.34,.86,12946005,Math.PI/2+.2);for(const d of[-1,1])m.add(new Ge(.035,.035,.9,6),d*.35,-.2,.35,12946005,0,0,d*.9),m.add(new pr(.08,.6,3,8),d*.13,-.62,-.95,2831682,Math.PI/2-.1);const f=m.build(l).geometry,g=new Et;for(const d of[0,1])g.add(new Be(1.7,.13,.04),0,0,0,14721128,0,0,d*Math.PI/2);const M=g.build(l).geometry,v=new Mt(.15,12,10);for(let d=0;d<r;d+=1){const p=new Xt;p.name=`shrike-${d}`;const x=new dt({color:8003608,map:a.map,emissive:16729648,emissiveIntensity:3}),_=(E,y,S=0)=>{const P=new ft(E,y);return P.position.z=S,P.castShadow=!0,p.add(P),P};_(h,o),_(f,l);const w=_(M,l,-1.75);_(v,x,1.45),p.scale.setScalar(1.25),p.visible=!1,t.add(p),this.all.push({group:p,prop:w,lamp:x,at:new B,velocity:new B,aim:new B,state:"gone",timer:0,rest:0,over:0,phase:d*2.4,roll:0,nearest:99})}}reset(){this.awake=0;for(const e of this.all)e.state="gone",e.timer=0,e.group.visible=!1}threats(){return this.all.filter(e=>e.state==="lock"||e.state==="dive").map(e=>({at:e.at,heat:e.state==="dive"?1:1-Math.max(0,e.timer)}))}fell(e,t,i){const r=[];for(const s of this.all){if(s.state==="gone"||s.state==="fall")continue;const a=s.at.x-e.x,o=s.at.y-e.y-1,l=s.at.z-e.z,c=Math.hypot(a,o,l)||1;c>t||i&&c>5&&(a*i.x+o*i.y+l*i.z)/c<.6||(this.drop(s),r.push({x:s.at.x,y:s.at.y,z:s.at.z}))}return r}drop(e){e.state="fall",e.timer=3.4,e.velocity.multiplyScalar(.35)}update(e,t,i,r,s,a,o,l,c){let u=this.all.some(h=>h.state==="lock"||h.state==="dive");this.all.forEach((h,m)=>{if(h.timer-=e,h.rest=Math.max(0,h.rest-e),h.state==="gone"){if(!o||m>=this.awake||h.timer>0)return;const w=t*1.3+m*2.1;h.at.set(i.x+Math.cos(w)*95,Math.max(92,i.y+34),i.z+Math.sin(w)*95),h.velocity.set(-Math.cos(w)*14,0,-Math.sin(w)*14),h.state="circle",h.rest=3+m*2.5,h.over=0,h.group.visible=!0}const f=i.x-h.at.x,g=i.y+1-h.at.y,M=i.z-h.at.z,v=Math.hypot(f,g,M)||1;let d=1.6,p=17*a;if(h.state==="circle"||h.state==="climb"){const w=t*.42*(m%2===0?1:-1)+h.phase,E=s?30:17;this.want.set(i.x+Math.cos(w)*E,i.y+(s?13:12)+m*2.5,i.z+Math.sin(w)*E),this.want.y=Math.max(this.want.y,this.ground.floor(h.at.x,h.at.z,1e3)+7),h.state==="climb"&&h.timer<=0&&(h.state="circle"),v>70&&(p=26),o&&h.state==="circle"&&(s?(h.over=0,!u&&h.rest<=0&&v<fR&&this.ground.sight(h.at,i)>.98&&(h.state="lock",h.timer=1/a,u=!0,c.lock(h.at))):v<44&&(h.over+=e,h.over>3.4/a&&(h.over=-9,c.call(h.at))))}else if(h.state==="lock"){if(this.want.set(i.x,i.y+9,i.z),p=11,d=4,!s||!o)h.state="circle",h.rest=1.5;else if(h.timer<=0){const w=Math.min(1.1,v/yf)*.85;h.aim.set(i.x+r.x*w,i.y+1+r.y*w*.7,i.z+r.z*w),h.velocity.subVectors(h.aim,h.at).normalize().multiplyScalar(yf*(.94+a*.06)),h.state="dive",h.timer=v/yf+.75,h.nearest=v,c.dive(h.at)}}else if(h.state==="dive"){h.nearest=Math.min(h.nearest,v),this.want.set(i.x,i.y+1,i.z).sub(h.at).normalize().multiplyScalar(h.velocity.length()),v>9&&h.velocity.lerp(this.want,Math.min(1,e*.9));const w=c.balloon(h.at);w?(this.drop(h),c.crash(w,!0)):h.at.y<this.ground.floor(h.at.x,h.at.z,1e3)?(this.drop(h),c.crash(h.at,!1),h.velocity.multiplyScalar(-.5)):o&&v<2.5?(c.strike(h.at),h.state="climb",h.timer=3.5,h.rest=6/a):h.timer<=0&&(h.nearest<9&&c.miss(h.at),h.state="climb",h.timer=2.4,h.rest=4.5/a)}else if(h.velocity.y-=16*e,h.roll+=e*7,Math.random()<e*40&&l.emit({x:h.at.x,y:h.at.y,z:h.at.z,vx:0,vy:1,vz:0,life:.9,size:.5,r:1.2,g:.45,b:.2}),h.timer<=0||h.at.y<2){h.state="gone",h.timer=15/a,h.roll=0,h.group.visible=!1;return}if(h.state==="circle"||h.state==="climb"||h.state==="lock"){this.want.sub(h.at);const w=this.want.length()||1;this.want.multiplyScalar(Math.min(p,w*1.4)/w),h.velocity.lerp(this.want,Math.min(1,e*d))}h.at.addScaledVector(h.velocity,e),h.group.position.copy(h.at),h.state==="lock"?this.look.set(i.x,i.y+1,i.z):this.look.copy(h.at).add(h.velocity),this.look.distanceToSquared(h.at)>.01&&h.group.lookAt(this.look);const x=Math.sin(t*1.4+h.phase)*.22;h.group.rotateZ(h.state==="fall"?h.roll:x),h.prop.rotation.z+=e*(h.state==="fall"?4:26);const _=h.state==="lock"?Math.sin(t*34)>0?9:1.5:h.state==="dive"?9:h.state==="fall"?.2:2.6;h.lamp.emissiveIntensity=_,(h.state==="dive"||h.state==="lock")&&Math.random()<e*60&&l.emit({x:h.at.x,y:h.at.y,z:h.at.z,vx:0,vy:0,vz:0,life:.45,size:.4,r:2.2,g:.5,b:.25})})}}const _f="17.0",pR="0.021";function mR(){st.fog_pars_vertex=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying float vFogHigh;
#endif`,st.fog_vertex=`
#ifdef USE_FOG
  vFogDepth = length( mvPosition.xyz );
  vFogHigh = dot( viewMatrix[ 1 ].xyz, mvPosition.xyz ) + cameraPosition.y;
#endif`,st.fog_pars_fragment=`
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
#endif`,st.fog_fragment=`
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
  #else
    float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
  #endif
  float mistEye = exp( - clamp( cameraPosition.y, 0.0, 400.0 ) / ${_f} );
  float mistEnd = exp( - clamp( vFogHigh, 0.0, 400.0 ) / ${_f} );
  float mistRise = vFogHigh - cameraPosition.y;
  float mistMean = abs( mistRise ) < 0.5 ? mistEye : ( mistEye - mistEnd ) * ${_f} / mistRise;
  float mist = 1.0 - exp( - ${pR} * max( 0.0, mistMean ) * vFogDepth );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor * 1.5 + vec3( 0.004, 0.01, 0.012 ), mist * 0.82 );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`}const Mf=new Ve(1192763),yc=new B(-.55,.62,-.56).normalize(),gR=`
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,vR=`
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
}`;function xR(n){const e=new T0,t=new Mt(20,24,12),i=new Float32Array(t.attributes.position.count*3);for(let o=0;o<t.attributes.position.count;o+=1){const l=Math.min(1,Math.max(0,t.attributes.position.getY(o)/40+.5));i[o*3]=.03+l*.07,i[o*3+1]=.07+l*.17,i[o*3+2]=.09+l*.21}t.setAttribute("color",new Yt(i,3)),e.add(new ft(t,new ei({side:Ln,vertexColors:!0})));const r=(o,l,c,u,h,m,f)=>{const g=new ei;g.color.setRGB(h,m,f);const M=new ft(new Mt(u,12,8),g);M.position.set(o,l,c),e.add(M)};r(-10,12,-10,3,5,6.4,6),r(12,-2,6,2.4,7,3.4,1.4),r(-4,-3,14,2,5,2.6,1.2),r(6,3,-16,1.6,3.4,2.2,1.1),r(15,9,-4,1.4,1.6,3.6,3.4);const s=new il(n.renderer),a=s.fromScene(e,.05).texture;return s.dispose(),a}function yR(n,e){mR();const t={uTime:{value:0},uFlash:{value:0},uWarm:{value:0},uHaze:{value:Mf.clone()},uMoon:{value:yc.clone()}},i=new ft(new Mt(800,40,24),new yn({uniforms:t,vertexShader:gR,fragmentShader:vR,side:Ln,depthWrite:!1,fog:!1}));i.renderOrder=-10,i.frustumCulled=!1,e.add(i);const r=new E0(Mf.getHex(),n.quality==="low"?.0052:.0042);e.fog=r,e.environment=xR(n),e.environmentIntensity=.75;const s=new Ly(9422540,3812390,.95);e.add(s);const a=new cp(13233382,2.5),o=n.quality==="high"?2048:1024;a.shadow.mapSize.set(o,o);const l=n.quality==="high"?62:48;a.shadow.camera.left=-l,a.shadow.camera.right=l,a.shadow.camera.top=l,a.shadow.camera.bottom=-l,a.shadow.camera.near=1,a.shadow.camera.far=260,a.shadow.bias=-6e-4,a.shadow.normalBias=.06,e.add(a,a.target);let c=0,u=7,h=!1;const m=new Ve(2896432);return{update(f,g,M,v){h=!1,a.castShadow=n.quality!=="low",t.uTime.value+=f,u-=f,u<=0&&(u=13+Math.random()*16,c=1,h=!0),c=Math.max(0,c-f*1.9);const d=n.reducedMotion?0:c*(.6+.4*Math.sin(c*40));t.uFlash.value=d,t.uWarm.value=v,t.uHaze.value.copy(Mf).lerp(m,v*.55),r.color.copy(t.uHaze.value),s.intensity=.95+d*1.1+v*.25,i.position.copy(M);const p=Math.round(g.x/4)*4,x=Math.round(g.y/4)*4,_=Math.round(g.z/4)*4;a.target.position.set(p,x,_),a.position.set(p+yc.x*130,x+yc.y*130,_+yc.z*130)},struck:()=>h}}const bv=[10111542,4157299,14207396,2898498,12158286,6122342],Qs=vn*(li+.5);class _R{constructor(e,t){this.cars=[],this.boats=[],this.dummy=new bt;const i=es(4242),r=ts(e),s=new dt({map:r.map,bumpMap:r.bump,bumpScale:.2,roughness:.32,metalness:.5,vertexColors:!0}),a=new Et;a.add(new Be(2,.75,4.6),0,.72,0,16777215),a.add(new Ge(1.1,1.35,.75,4,1).rotateY(Math.PI/4).scale(.95,1,1.5),0,1.45,-.2,3753290);for(const[f,g]of[[-.95,1.5],[.95,1.5],[-.95,-1.5],[.95,-1.5]])a.add(new Ge(.42,.42,.3,10),f,.42,g,1382683,0,0,Math.PI/2);const o=e.quality==="low"?60:130;this.bodies=new Mi(a.build(s).geometry,s,o);const l=new Et;for(const f of[-1,1])l.add(new Be(.42,.26,.1),f*.68,.8,2.32,new Ve(5,4,2.6)),l.add(new Be(.4,.2,.1),f*.7,.82,-2.32,new Ve(4.5,.45,.25));l.add(new ul(1.9,14).rotateX(-Math.PI/2).scale(1,1,2.1),0,.06,7,new Ve(.75,.56,.32));const c=new ei({vertexColors:!0,blending:Ti,transparent:!0,depthWrite:!1});this.lamps=new Mi(l.build(c).geometry,c,o);for(let f=0;f<o;f+=1){const g=Math.floor(i()*(li*2+2))-li-.5,M=i()<.5?1:-1;this.cars.push({along:i()<.5,lane:g*vn+M*2.5,s:(i()*2-1)*Qs,way:M,pace:8+i()*7,speed:0,stalled:i()<.28}),this.bodies.setColorAt(f,new Ve(bv[Math.floor(i()*bv.length)]))}const u=new Et;u.add(new Ge(3.4,2.4,2.6,12).scale(1,1,3.4),0,1,0,8010540),u.add(new Ge(3.5,3.5,.3,12).scale(1,1,3.4),0,2.3,0,14866104),u.add(new Be(3.4,3,5),0,3.9,-4,14866104),u.add(new Ge(.8,.9,3.4,12),0,6.6,-4.6,12867375),u.add(new Ge(.12,.16,9,6),0,7,4,3095098),this.hulls=new Mi(u.build(s).geometry,s,9);const h=new Et;h.add(new Mt(.5,8,6),0,11.6,4,new Ve(4,3,1.7));for(const f of[-1,1])h.add(new Be(.1,.8,3.4),f*1.75,4.2,-4,new Ve(2.2,1.5,.75));const m=new ei({vertexColors:!0,fog:!1});this.lanterns=new Mi(h.build(m).geometry,m,9);for(let f=0;f<9;f+=1){const g=f/9*Math.PI*2+i()*.5,M=Qs*1.42+20+i()*50;this.boats.push({x:Math.cos(g)*M,z:Math.sin(g)*M,turn:i()*6,phase:i()*6})}for(const f of[this.bodies,this.lamps,this.hulls,this.lanterns])f.frustumCulled=!1,t.add(f);this.lamps.renderOrder=2}update(e,t,i){const{dummy:r}=this;r.rotation.set(0,0,0),this.cars.forEach((s,a)=>{const o=s.along?s.s:s.lane,l=s.along?s.lane:s.s,c=i[eh(o,l)];s.speed+=((c>.6&&!s.stalled?s.pace:0)-s.speed)*Math.min(1,e*.7),s.s+=s.way*s.speed*e,s.s>Qs?s.s=-Qs:s.s<-Qs&&(s.s=Qs),r.position.set(o,0,l),r.rotation.set(0,(s.along?Math.PI/2:0)+(s.way>0?0:Math.PI),0),r.scale.setScalar(1),r.updateMatrix(),this.bodies.setMatrixAt(a,r.matrix);const u=c>.3?s.stalled?0:1:s.stalled&&Math.sin(t*4+a)>.2?1:0;r.scale.setScalar(u),r.updateMatrix(),this.lamps.setMatrixAt(a,r.matrix)}),r.scale.setScalar(1),this.boats.forEach((s,a)=>{r.position.set(s.x,-3+Math.sin(t*.8+s.phase)*.35,s.z),r.rotation.set(Math.sin(t*.6+s.phase)*.03,s.turn+Math.sin(t*.1+s.phase)*.2,Math.sin(t*.9+s.phase)*.06),r.updateMatrix(),this.hulls.setMatrixAt(a,r.matrix),this.lanterns.setMatrixAt(a,r.matrix)});for(const s of[this.bodies,this.lamps,this.hulls,this.lanterns])s.instanceMatrix.needsUpdate=!0}}const MR=8,SR=5.5,wR=7,ER=.16,TR=.08,Av=.34,_c=32,Sf=4,lo=2,bR=20,Rv=.1,Mc=17,wf=.7,Cv=["health","coils","cables","lit","dash","score"],AR=new Map([["breeze",{harm:.16,drain:92,pace:.85,shrikes:[1,2,2],band:.2}],["clear",{harm:.26,drain:78,pace:1,shrikes:[1,2,3],band:.16}],["storm",{harm:.3,drain:64,pace:1.15,shrikes:[2,3,5],band:.12}]]),Pv={harm:.16,drain:92,pace:.85,shrikes:[1,2,2],band:.2},RR={uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main() { gl_FragColor = vec4(clamp(texture2D(tDiffuse, vUv).rgb, vec3(0.0), vec3(6.0)), 1.0); }"};function CR(n){const e=new T0,t=new $n(62,16/9,.15,1e3);n.renderer.toneMappingExposure=1.15;const i=dA(),r=new pA(i.solids),s=yR(n,e),a=TA(n,e,i),o=YA(n,e,i),l=new ZA(n,e,i,r),c=new FA(n,e,i),u=new dp(n.quality==="low"?700:1800);e.add(u.points);const h=qA(n);e.add(h.group);const m=new hR(h.cloth);e.add(m.mesh);const f=new XA(n,e,[...a.patches,...i.generators.map(k=>({x:k.x,y:k.y,z:k.z,wide:8.4,deep:6.4})),...i.coils.map(k=>({x:k.x,y:k.y,z:k.z,wide:2.6,deep:2.6})),...i.winches.map(k=>({x:k.x,y:k.y,z:k.z,wide:3.6,deep:3.6}))]),g=new OA(n,e,i),M=new _R(n,e),v=NA(n),d=new dR(n,e,r),p=new CA(n,e,i,r,l.spots[1]),x=new kA(n.reducedMotion?.7:1.6);e.add(x.mesh);const _=uR(n,e),w=new VA(n),E=new Ny(16769968,90,46,.5,.6,1.2),y=new lp(16763024,7,13,1.5),S=new lp(16777215,0,60,1.4);e.add(E,E.target,y,S);const P=new ft(new Ge(.028,.028,1,6).translate(0,.5,0),new ei({color:10485744}));P.visible=!1,P.frustumCulled=!1,e.add(P);let T=0,N=.2,L=0,H=0,b=0,z=0,O=1,I=1,U=0,D=0,X=0,R=0,V=0,ee=0,K=!1,j=0,ce=!1,le=null,de=!1,ye=Pv,We=ye.harm,Ne=ye.drain,Ce=ye.pace,xe=0,Re=0,Xe=0,Je=0,De=0,Ee=0,yt=.5,vt=0,ut=0,je=0,Ut=0,Y=9,zt=.1,lt=!1;const at=[];let Pe=0,Rt=0,Fe=0,Qe=0,F="",A=0,te=0,me=0,pe=0,Me=62,Te=!1,ue=!1,fe=0;const ve=new B,W=new B,ae=new B(0,0,-1),oe=new B,be=new B,Se=new B(0,1,0),q=new Ae,ne=k=>{n.reducedMotion||(L=Math.max(L,k))},he=(k,Z,J)=>{const _e=Math.hypot(k.x-G.at.x,k.y-G.at.y,k.z-G.at.z)<3;S.position.set(k.x,k.y+(_e?4.2:.8),k.z),S.color.set(Z),S.intensity=J*(n.reducedMotion?.3:1)*(_e?.35:1)},Q=(k,Z)=>{at.unshift({at:{x:k.x,y:k.y+1.4,z:k.z},text:Z,life:1.4}),at.length>4&&at.pop()},ge=(k,Z,J)=>{z+=k,Q(Z,`${J} +${k}`)},He=(k,Z)=>ce||R>0?!1:(O=Math.max(0,O-k),F=Z,V=1,R=1.8,ne(.45),De=n.reducedMotion?0:.12,Re=0,xe=Math.max(0,xe-Av),he(G.at,16734774,120),Q(G.at,`Health -${Math.round(k*100)}`),!0),G=new tR(r,k=>{v.play(k);const{x:Z,y:J,z:_e}=G.at;k==="throw"?(Pe+=1,w.done("hook"),G.line&&he(G.line,8385504,40)):k==="land"?u.burst(Z,J+.1,_e,8,3,.5,.35,.3,.34,.32):k==="thud"?(u.burst(Z,J+.1,_e,22,6,.5,.35,.3,.34,.32),J>wf&&(ne(.4),He(We*.6,"A hard landing finished you."))):k==="bump"?ne(.25):k==="jump"?u.burst(Z,J+.1,_e,6,2.5,.35,.3,.3,.34,.32):k==="open"?(w.done("jump"),w.done("wing"),u.burst(Z,J+2,_e,14,5,.4,.25,.9,.7,.5)):k==="dash"&&(R=Math.max(R,.45),Y=0,n.reducedMotion||(Me+=7),he(G.at,8385504,50),u.burst(Z,J+1,_e,14,8,.4,.22,.2,.5,.46))}),rt=(k,Z,J)=>{ce||(ce=!0,de=k,le=null,n.hud.say(""),v.play(k?"win":"lose"),v.crank(0),n.store.set("best",Math.max(Math.floor(z),Number(n.store.get("best"))||0)),n.end({won:k,title:Z,reason:J,results:[{label:"Time",value:`${Math.floor(b/60)}:${String(Math.floor(b%60)).padStart(2,"0")}`},{label:"Districts lit",value:`${X} of 3`},{label:"Balloons skimmed",value:String(Xe)},{label:"Thieves put down",value:String(Fe)},{label:"Lines thrown",value:String(Pe)},{label:"Highest point",value:`${Math.round(Qe)} m`}]}))},Lt=()=>{let k=-1,Z=1/0;o.generators.forEach((J,_e)=>{if(J.running)return;const Ke=Math.hypot(J.at.x-G.at.x,J.at.z-G.at.z)-(_e===pe?26:0);Ke<Z&&(Z=Ke,k=_e)}),pe=k},It=k=>{Rt+=1,v.play("pop",k),u.burst(k.x,k.y,k.z,40,9,.8,.35,.6,2.2,2)},kt=k=>{if(p.state!=="moored"||p.winches[k].cut)return;p.cut(k,x);const Z=p.winches[k].at;v.play("cable",Z),ge(300,Z,"Cable cut"),he(Z,16756848,130),ne(.4),I=Math.min(1,I+.5),O=Math.min(1,O+.15),u.burst(Z.x,Z.y+1.5,Z.z,70,12,1.2,.3,2.4,1.3,.5,-5),p.left>0?w.say(p.left===1?"One cable left. The Hoard is listing.":"A cable is away. Two more hold the Hoard to the Beacon.",4.5,3):(v.play("horn"),w.say("The Hoard is adrift. Climb the Harbour Beacon and crank it.",7,3))},mn=()=>{xe=0,ee=.15,De=n.reducedMotion?0:.16,v.play("arc"),ne(.5),he(G.at,8382704,110);const k={x:G.at.x,y:G.at.y+1.2,z:G.at.z},Z=l.fell(G.at,_c-6,9),J=d.fell(G.at,_c+8,null),_e=c.arc(G.at,_c-8);for(const Ze of[...Z,...J])x.strike(k,Ze,5236462,.09,.45),u.burst(Ze.x,Ze.y,Ze.z,20,7,.6,.3,.6,2.2,2.2);for(const Ze of _e)x.strike(k,Ze,5236462,.08,.4),It(Ze);for(let Ze=0;Ze<5;Ze+=1){const et=Math.random()*Math.PI*2;x.strike(k,{x:k.x+Math.cos(et)*9,y:k.y+Math.random()*5-1,z:k.z+Math.sin(et)*9},5236462,.05,.3)}const Ke=Z.length+J.length;Fe+=Ke,ge(50+Ke*90+_e.length*30,G.at,"Arc"),p.winches.forEach((Ze,et)=>{Math.hypot(Ze.at.x-G.at.x,Ze.at.y-G.at.y,Ze.at.z-G.at.z)<13&&(x.strike(k,Ze.at,6281446,.1,.4),kt(et))})},Dn=()=>{if(xe>=1){mn();return}if(I<Rv){v.play("dud"),w.say("The battery is too low to flash. Find a cell or skim a balloon.",2.5,2);return}I-=Rv,ee=1,v.play("flash");const k=Math.hypot(ae.x,ae.z)||1,Z=l.dazzle(G.at,ae.x/k,ae.z/k,Mc);Z>0&&(Fe+=Z,ge(Z*50,G.at,"Dazzled"),v.play("daze"));for(const J of d.fell(G.at,Mc+15,ae))Fe+=1,ge(90,J,"Shrike blinded"),v.play("daze",J),u.burst(J.x,J.y,J.z,24,7,.6,.3,2,1.6,.8);for(const J of c.flash(G.at,ae,Mc+7))It(J),ge(30,J,"Popped");u.burst(G.at.x+ae.x*1.5,G.at.y+1.6+ae.y,G.at.z+ae.z*1.5,18,8,.3,.3,2,1.8,1.3)},bi=k=>{Re+=1,Xe+=1;const Z=xe;xe=Math.min(1,xe+Av),I=Math.min(1,I+.1),G.charges=Math.min(Io,G.charges+1),ge(60*Math.min(5,Re),k,Re>1?`Skim x${Math.min(5,Re)}`:"Skim");const J={x:G.at.x,y:G.at.y+1.6,z:G.at.z};for(let _e=0;_e<2;_e+=1)x.strike(k,J,8385504,.1,.4);he(J,8385504,110),u.burst(J.x,J.y,J.z,22,6,.6,.25,.6,2.2,2),v.play("skim"),Z<1&&xe>=1&&(v.play("full"),w.teach("arc")||w.say(`Static full. ${w.key("secondary")} lets off an arc.`,3,1))},ti=(k,Z)=>Math.hypot(k.x-G.at.x,k.z-G.at.z)<Z&&Math.abs(k.y-G.at.y)<3,Kt=()=>{for(const k of o.coils)k.taken||!ti(k.at,2.3)||(k.taken=!0,D+=1,I=Math.min(1,I+.35),ge(100,k.at,"Coil"),he(k.at,16756848,90),v.play("coil"),u.burst(k.at.x,k.at.y+1.5,k.at.z,30,6,.8,.25,2.2,1.1,.5),w.say(D>=lo?"Two coils. Fit them to a generator and crank it.":"Copper coil recovered. A generator needs two.",3.5,2));for(const k of o.cells)k.taken||!ti(k.at,1.8)||(k.taken=!0,I=Math.min(1,I+.45),ge(20,k.at,"Battery"),he(k.at,16761946,60),v.play("cell"),u.burst(k.at.x,k.at.y+1,k.at.z,20,5,.6,.22,2,1.5,.6))},Un=k=>{const Z=o.generators[k];Z.running=!0,Z.charge=1,X+=1,I=1,O=Math.min(1,O+.35),ge(400,Z.at,"District lit"),a.setPower(Z.district,!0),v.play("power"),ne(.3),he({x:Z.at.x,y:Z.at.y+4,z:Z.at.z},16763024,500),u.burst(Z.at.x,Z.at.y+3,Z.at.z,90,13,1.4,.3,2.2,1.6,.7,-4),d.awake=ye.shrikes[X-1];const J=fv[Z.district];X===3?(v.play("horn"),w.say(`${J} is lit, and the Magpies have had enough. Their airship is coming for the Beacon.`,6,3)):X===1?w.say(`${J} is lit, and its roof vents blow warm again: glide over one to climb. The Magpies have sent up a Shrike.`,6.5,3):w.say(`${J} is lit. One district is still dark, and more Shrikes are up.`,5,3)},ni=()=>{const k=(Z,J)=>Math.hypot(Z.x-G.at.x,Z.z-G.at.z)<J&&Math.abs(Z.y-G.at.y)<1.6;for(let Z=0;Z<o.generators.length;Z+=1){const J=o.generators[Z];if(!(J.running||!k(J.at,5.2))){for(;J.fitted<lo&&D>0;)J.fitted+=1,D-=1,ge(50,J.at,"Fitted"),v.play("fit"),he(J.at,16756848,80);return J.fitted<lo?(me<=0&&(me=6,w.say(J.fitted===0?"This generator is missing both its coils. The Magpies have them.":"This generator needs one more coil.",3,1)),null):{kind:"generator",index:Z,at:J.at,lift:3.6,charge:J.charge}}}if(p.state==="moored"){const Z=p.winches.findIndex(J=>!J.cut&&k(J.at,3.6));if(Z>=0)return{kind:"winch",index:Z,at:p.winches[Z].at,lift:2.4,charge:p.winches[Z].charge}}return p.state==="broken"&&!o.beaconLit&&k(i.beacon,8)?{kind:"beacon",index:0,at:i.beacon,lift:3,charge:o.beaconCharge}:null},En=(k,Z)=>{k.charge=Math.max(0,Math.min(1,Z)),k.kind==="generator"?o.generators[k.index].charge=k.charge:k.kind==="winch"?p.winches[k.index].charge=k.charge:o.beaconCharge=k.charge},Xn=()=>{yt=(Ee+.35+Math.random()*.4)%1},dl=(k,Z)=>{const J=K;K=!1,vt=Math.max(0,vt-k);for(const Ze of o.generators)Ze.running||(Ze.charge=Math.max(0,Ze.charge-k*.03));const _e=ni();if(!_e)return null;if(!Z.held("use")||G.mode!=="ground")return me<=0&&(me=5,w.say(`Hold ${w.key("use")} to crank`,3,1)),_e;K=!0,J||(Ee=0,Xn());const Ke=_e.kind==="generator"?MR:_e.kind==="winch"?SR:wR;return Ee=(Ee+k*.62*(.85+Ce*.15))%1,vt<=0&&En(_e,_e.charge+k/Ke),Z.pressed("dash")&&vt<=0&&(Math.abs((Ee-yt+1.5)%1-.5)<ye.band/2+.015?(En(_e,_e.charge+ER),ge(40,_e.at,"Surge"),v.play("surge"),he({x:_e.at.x,y:_e.at.y+2,z:_e.at.z},8385504,160),u.burst(_e.at.x,_e.at.y+2.4,_e.at.z,26,8,.6,.25,.8,2.2,2,-6),Xn()):(vt=.7,En(_e,_e.charge-TR),v.play("slip"),ne(.25),he({x:_e.at.x,y:_e.at.y+1.5,z:_e.at.z},16734774,110),Q(_e.at,l.alert(G.at,30)>0?"Slipped, and they heard":"Slipped"))),G.heading=Math.atan2(_e.at.x-G.at.x,_e.at.z-G.at.z),_e.charge>=1?(K=!1,_e.kind==="generator"?Un(_e.index):_e.kind==="winch"?kt(_e.index):pl(),null):_e},pl=()=>{je=Sf,o.beaconLit=!0,a.setPower(rl,!0),d.fell(i.beacon,400,null),d.awake=0,U=1,z+=1e3+Math.round(Math.max(0,600-b)*2+O*300),v.play("power"),v.crank(0),he({x:i.beacon.x,y:i.beacon.y+5,z:i.beacon.z},16765066,260),u.burst(i.beacon.x,i.beacon.y+7,i.beacon.z,140,20,1.8,.35,2.4,1.8,.8,-3),w.say("The Beacon is turning. Every ship in the bay can see the harbour again.",Sf,9)},Vi=(k,Z)=>{const J=G.mode==="glide"||G.mode==="zip";W.set(G.at.x,G.at.y+(J?1.9:1.75),G.at.z),Z?ve.copy(W):(ve.x=W.x,ve.z=W.z,ve.y+=(W.y-ve.y)*(1-Math.exp(-k*16)));const _e=t.aspect<.8,Ke=(J?8.6:6.6)*(_e?1.3:1),Ze=Math.cos(N)*Ke,et=J?0:.7;W.set(ve.x+Math.sin(T)*Ze+Math.cos(T)*et,ve.y+Math.sin(N)*Ke+.4,ve.z+Math.cos(T)*Ze-Math.sin(T)*et);const _t=r.sight(ve,W,null,.3);t.position.lerpVectors(ve,W,Math.max(.12,_t*.97)),L>.001&&(t.position.x+=(Math.random()-.5)*L,t.position.y+=(Math.random()-.5)*L,L*=Math.max(0,1-k*7)),ae.set(-Math.sin(T)*Math.cos(N-.08),-Math.sin(N-.08),-Math.cos(T)*Math.cos(N-.08)),oe.copy(t.position).add(ae),t.lookAt(oe),_e&&t.rotateX(-.13),J&&!n.reducedMotion&&t.rotateZ(-G.bank*.16);const Ue=n.reducedMotion?0:Math.min(15,Math.max(0,G.velocity.length()-14)*.75);Me+=(62+Ue-Me)*(Z?1:Math.min(1,k*4)),Math.abs(t.fov-Me)>.02&&(t.fov=Me,t.updateProjectionMatrix()),t.updateMatrixWorld()},ka=k=>{H+=k,V=Math.max(0,V-k*2.2),ee=Math.max(0,ee-k*3.4),S.intensity*=Math.max(0,1-k*6);for(const ot of at)ot.life-=k;for(;at.length>0&&at[at.length-1].life<=0;)at.pop();const{at:Z,velocity:J}=G,_e=G.mode==="glide",Ke=K?"crank":G.mode,Ze=Math.hypot(J.x,J.z);h.group.position.copy(Z),h.group.rotation.y=G.heading,h.update(k,{stance:Ke,time:H,pace:G.mode==="ground"?Math.min(1,Ze/Pu):0,pitch:_e?G.pitch:0,bank:_e?G.bank:0,rolling:G.rolling,hurt:ce||je>0?0:R-.45}),h.group.updateMatrixWorld(!0);const et=I>0?.35+.65*Math.min(1,I*3):.08+(Math.sin(H*21)>.6?.2:0);if(h.lamp(et),E.intensity=90*et*(K?.3:1)+(n.reducedMotion?90:900)*ee,y.intensity=7*(.4+et*.6),E.position.set(Z.x+ae.x*1.9,Z.y+1.7+ae.y*1.9,Z.z+ae.z*1.9),E.target.position.set(Z.x+ae.x*13,Z.y+1.5+ae.y*13,Z.z+ae.z*13),y.position.set(Z.x-ae.x*2.2,Z.y+1.6,Z.z-ae.z*2.2),P.visible=G.mode==="zip"&&G.line!==null,G.line&&P.visible&&(h.wrist.getWorldPosition(be),oe.set(G.line.x,G.line.y,G.line.z).sub(be),P.position.copy(be),P.scale.set(1,Math.max(.1,oe.length()),1),P.quaternion.setFromUnitVectors(Se,oe.normalize())),te-=k,te<=0&&_e){te=.025;const ot=.12+Math.min(1,G.airspeed/30)*.4;for(const Nt of h.tips)Nt.getWorldPosition(oe),u.emit({x:oe.x,y:oe.y,z:oe.z,vx:0,vy:0,vz:0,life:.7,size:.14,r:ot,g:ot*1.25,b:ot*1.2})}if(Math.random()<k*14){const ot=Math.random()*Math.PI*2,Nt=4+Math.random()*26;u.emit({x:Z.x+Math.cos(ot)*Nt,y:Z.y-2+Math.random()*9,z:Z.z+Math.sin(ot)*Nt,vx:4,vy:-.4,vz:1.6,life:2.6,size:.1,r:.16,g:.24,b:.25})}xe>=1&&Math.random()<k*26&&u.emit({x:Z.x+(Math.random()-.5)*2,y:Z.y+.4+Math.random()*1.8,z:Z.z+(Math.random()-.5)*2,vx:0,vy:1,vz:0,life:.22,size:.24,r:.6,g:2.2,b:2});const _t=p.state==="coming"||p.state==="moored";for(zt+=((de||je>0?0:_t?1:p.state==="broken"?.35:.1+X*.22)-zt)*Math.min(1,k*.5),_.update(H,t.position,zt,J),fe+=k*zt*(n.quality==="low"?30:80);fe>1;){fe-=1;const ot=Math.random()*Math.PI*2,Nt=1.5+Math.random()*13,cn=Z.x+Math.cos(ot)*Nt,ct=Z.z+Math.sin(ot)*Nt,Qt=r.floor(cn,ct,Z.y+2);Qt>Z.y-9&&Qt>1&&u.emit({x:cn,y:Qt+.07,z:ct,vx:0,vy:1.1,vz:0,life:.17,size:.13,r:.3,g:.42,b:.43,lift:-8})}if(x.update(k,t.position),s.update(k,Z,t.position,(a.power[0]+a.power[1]+a.power[2]+a.power[rl])/4),s.struck()){v.play("thunder");const ot=T+Math.PI+(Math.random()-.5)*1.7,Nt={x:Z.x+Math.sin(ot)*420,y:4,z:Z.z+Math.cos(ot)*420},cn={x:Nt.x+(Math.random()-.5)*130,y:290,z:Nt.z+(Math.random()-.5)*130};x.strike(cn,Nt,10475748,1.5,.5,20);const ct={x:(cn.x+Nt.x)/2,y:150,z:(cn.z+Nt.z)/2};x.strike(ct,{x:ct.x+(Math.random()-.5)*190,y:40,z:ct.z+(Math.random()-.5)*90},8372432,.8,.38,12)}M.update(k,H,a.power);const Ue=g.update(k,H,Z,t.position);Ue&&v.play("flock",Ue),h.knot.updateWorldMatrix(!0,!1),m.update(k,h.knot,Math.min(1,J.length()/26)),m.mesh.visible=h.group.visible,f.begin();const Gt=r.floor(Z.x,Z.z,Z.y),mt=Z.y-Gt;mt<46&&Gt>1&&f.put(Z.x,Gt,Z.z,mt<.6?1.5:Math.max(.9,2.5-mt*.03)),l.stand(f),f.end(),a.update(k,H,t.position,u),o.update(k,H,Z,p.state==="broken",u),n.renderer.getDrawingBufferSize(q),u.update(k,q.y,t.fov);let qn=0;for(const ot of o.generators)ot.running&&(qn=Math.max(qn,1-Math.hypot(ot.at.x-Z.x,ot.at.y-Z.y,ot.at.z-Z.z)/40));const en=ce?0:Math.max(l.chasing>0||ut>0?1:l.notice*.6,d.threats().length>0?.9:0,O<.3?.7:0,I<=0?.8:0);v.update(k,{lit:X,rush:G.mode==="ground"?0:Math.min(1,J.length()/32),hum:c.hum,engine:qn,danger:en,siege:_t,rain:zt,ear:Z,yaw:T,ship:Math.max(0,1-Math.hypot(p.at.x-Z.x,p.at.y-Z.y,p.at.z-Z.z)/190)})},ns=(k,Z)=>{const J=Math.hypot(G.at.x-k.x,G.at.z-k.z)||1;G.shove((G.at.x-k.x)/J*9,Z,(G.at.z-k.z)/J*9)},Ns={prod(k){return He(We*.8,"The Magpies caught you on their roof.")?(v.play("hurt"),ns(k,6),!0):!1},noticed(){v.play("noticed")},swing(){v.play("swing")}},Ba={lock(k){v.play("lock",k),w.teach("shrike")},dive(k){v.play("dive",k)},strike(k){if(Y<.6){ml(k);return}He(We*.9,"A Shrike knocked you out of the air.")&&(v.play("hurt"),u.burst(G.at.x,G.at.y+1,G.at.z,26,8,.6,.3,2,.8,.4),ns(k,-5))},miss(k){Y<1.6&&ml(k)},call(k){l.alert(G.at,32)!==0&&(v.play("call",k),x.strike(k,{x:G.at.x,y:G.at.y+1,z:G.at.z},16734774,.05,.5),w.say("A Shrike has cried out over you. The Magpies here are looking.",3.5,2))},crash(k,Z){v.play("crash",k),Z&&It(k),Fe+=1,ge(150,k,Z?"Shrike fried":"Shrike wrecked"),he(k,16752736,220),u.burst(k.x,k.y,k.z,50,11,1,.35,2.2,1,.5,-6)},balloon(k){return c.hit(k,3)}},ml=k=>{Y=9,xe=Math.min(1,xe+.15),ge(60,k,"Dodged"),he(k,8385504,90)},Ha={marked(k){ut=1.2,v.play("marked"),he(k,16734774,120)},struck(k){ut=0,v.play("bolt",k),ne(.6),he(k,12451071,260),u.burst(k.x,k.y+.5,k.z,80,14,.9,.35,1.2,2.2,2.4);const Z=l.fell(k,Yc+1.5,9);Z.length>0&&(Fe+=Z.length,ge(120*Z.length,k,"Struck by their own bolt")),p.winches.forEach((J,_e)=>{J.cut||Math.hypot(J.at.x-k.x,J.at.z-k.z)>Yc+1||Math.abs(J.at.y-k.y)>3||(J.charge=Math.min(1,J.charge+.5),J.charge>=1?kt(_e):Q(J.at,"The bolt burned the winch"))}),Math.hypot(G.at.x-k.x,G.at.y-k.y,G.at.z-k.z)<Yc&&He(We*1.1,"The airship called a bolt down on you.")&&(v.play("hurt"),ns(k,8))},moored(){ce||(l.land(),v.play("horn"),ne(.3),w.say("The Hoard has moored over the Beacon. Free the three red cables at their winches.",6,3))}},gl=()=>{const k=G.mode==="glide";b>.6&&w.teach("jump",!0),G.mode==="air"&&G.velocity.y<6&&w.teach("wing",!0),k&&Ut>1&&w.teach("glide"),G.aim&&Ut>4&&G.mode!=="zip"&&w.teach("hook",!0),l.near(G.at,19)&&w.teach("magpie"),k&&Pe>0&&c.nearest(G.at)<38&&w.teach("skim"),K&&j>.6&&w.teach("surge"),p.state==="moored"&&p.winches.some(Z=>!Z.cut&&Math.hypot(Z.at.x-G.at.x,Z.at.z-G.at.z)<40)&&w.teach("winch")},C=k=>{const Z=n.hud,J=pe>=0?o.generators[pe]:null,_e=[];if(X===3)if(p.state==="broken"){const Ke=Math.hypot(G.at.x-i.beacon.x,G.at.z-i.beacon.z)<9&&G.at.y>i.beacon.y-1;Z.objective(Ke?"Crank the Harbour Beacon":"Climb the Harbour Beacon"),Ke||_e.push({at:{x:i.beacon.x,y:i.beacon.y+5,z:i.beacon.z},label:"Harbour Beacon",kind:"beacon"})}else if(p.state==="moored"){Z.objective(`Free the Beacon: ${p.left} cable${p.left===1?"":"s"} left`);for(const Ke of p.winches)!Ke.cut&&!((k==null?void 0:k.kind)==="winch"&&k.at===Ke.at)&&_e.push({at:{x:Ke.at.x,y:Ke.at.y+3,z:Ke.at.z},label:"Winch",kind:"winch"})}else Z.objective("Get back to the Beacon: the Hoard is coming");else if(J){const Ke=lo-J.fitted-D,Ze=fv[J.district];if(Z.objective(Ke<=0?`Crank the ${Ze} generator`:`${Ze}: find ${Ke} coil${Ke===1?"":"s"}`),Ke>0){const et=o.coils.filter(Ue=>!Ue.taken),_t=et.filter(Ue=>Ue.district===J.district);for(const Ue of _t.length>=Ke?_t:et)_e.push({at:{x:Ue.at.x,y:Ue.at.y+3,z:Ue.at.z},label:"Coil",kind:"coil"})}(k==null?void 0:k.kind)!=="generator"&&_e.push({at:{x:J.at.x,y:J.at.y+5.4,z:J.at.z},label:"Generator",kind:"generator"})}if(I<.35){let Ke=null,Ze=150;for(const et of o.cells){const _t=et.taken?1/0:Math.hypot(et.at.x-G.at.x,et.at.y-G.at.y,et.at.z-G.at.z);_t<Ze&&(Ze=_t,Ke=et.at)}Ke&&_e.push({at:{x:Ke.x,y:Ke.y+1.5,z:Ke.z},label:"Battery cell",kind:"cell"})}if(Z.meter("health","Health",O),Z.meter("battery","Battery",I),Z.meter("static","Static",xe),X===3&&!lt){lt=!0;for(const Ke of Cv)Z.counter(Ke,"",null)}Z.counter("health","Health",String(Math.ceil(O*100))),X===3?Z.counter("cables","Cables",`${3-p.left} / 3`):Z.counter("coils","Coils",String(D)),Z.counter("lit","Districts",`${X} / 3`),Z.counter("dash","Boosts",String(G.charges)),Z.counter("score","Score",String(Math.floor(z))),sR(Z.canvas,Z.layout(),{camera:t,markers:_e,juno:G.at,health:O,hurt:V,cold:I<=0?1:0,hook:G.aim&&G.mode!=="zip"&&!K?G.aim.point:null,dial:k&&(K||k.charge>.01)?{at:{x:k.at.x,y:k.at.y+k.lift,z:k.at.z},progress:k.charge,needle:Ee,band:yt,width:ye.band,live:K&&vt<=0}:null,notice:l.notice,watch:p.watch,marked:ut>0,threats:d.threats(),pops:at,reducedMotion:n.reducedMotion,time:H})};let $=null;const se=new Ae;let ie=1,re="";const Ie=k=>{if(n.quality==="low"){k.render(e,t);return}k.getDrawingBufferSize(se),$||(ie=k.getPixelRatio(),$=new oA(k,new Gn(se.x,se.y,{type:Hn,samples:n.quality==="high"?4:0})),$.addPass(new cA(e,t)),$.addPass(new Xy(RR)),$.addPass(new Ia(new Ae(se.x/2,se.y/2),.42,.6,.95)),$.addPass(new lA));const Z=`${se.x}x${se.y}`;Z!==re&&(re=Z,$.setSize(se.x/ie,se.y/ie)),$.render()},qe=()=>{G.reset(i.start.x,i.start.y,i.start.z,Math.PI),T=.25,N=.16},Le=()=>{ue=!0,G.reset(i.start.x,i.start.y,i.start.z-16.6,Math.PI),a.reset(),o.reset(),p.reset(),d.reset(),l.reset(),c.reset(),X=0,R=0,I=1,O=1,xe=0,T=0},Oe=k=>{$e+=k*(n.reducedMotion?.03:.11);const Z=t.aspect<.8;T=.34+Math.sin($e)*.16;const J=Z?7.5:5.6;t.position.set(G.at.x+Math.sin(T)*J,G.at.y+2.1+Math.sin($e*.7)*.25,G.at.z+Math.cos(T)*J),t.lookAt(G.at.x,G.at.y+1.9,G.at.z),Z?t.rotateX(-.3):t.rotateY(t.aspect>1.2?.36:0)};let $e=0;return qe(),Vi(0,!0),{scene:e,camera:t,render:Ie,start(k){ye=AR.get(k.difficulty)??Pv,We=ye.harm,Ne=ye.drain,Ce=ye.pace,xe=0,Re=0,Xe=0,Je=0,De=0,Ee=0,vt=0,ut=0,je=0,Ut=0,Y=9,zt=.1,at.length=0,S.intensity=0,Te=!0,ue=!1,g.reset(),qe(),b=0,z=0,O=1,I=1,U=0,D=0,X=0,R=0,V=0,ee=0,L=0,K=!1,j=0,ce=!1,de=!1,Pe=0,Rt=0,Fe=0,Qe=i.start.y,F="",A=0,me=0,pe=0,a.reset(),o.reset(),l.reset(),c.reset(),d.reset(),p.reset(),x.clear(),w.reset(),lt=!1;for(const Z of Cv)n.hud.counter(Z,"",null);if(u.clear(),v.crank(0),Vi(0,!0),Number(n.store.get("wins"))>0)for(const Z of["jump","wing","glide","hook"])w.done(Z)},update(k,Z){if(je>0){je-=k,K=!1,G.velocity.set(0,0,0);const ot=1-Math.max(0,je)/Sf,Nt=(9+ot*ot*62)*(t.aspect<.8?1.45:1);T+=k*(n.reducedMotion?.05:.22),ve.set(i.beacon.x,i.beacon.y+3+ot*4,i.beacon.z),t.position.set(ve.x+Math.sin(T)*Nt,ve.y+2+ot*24,ve.z+Math.cos(T)*Nt),t.lookAt(ve),t.updateMatrixWorld(),l.lent=p.state==="moored",l.update(k,H,G.at,0,1,!1,u,Ns),d.update(k,H,G.at,G.velocity,!1,1,!1,u,Ba),c.update(k,H,G.at,0,t,u,!1,!1),p.update(k,H,X,G.at,G.velocity,1,!1,u,x,Ha),w.update(k,Z.device),ka(k),at.length=0,n.hud.objective("The Harbour Beacon is lit"),n.hud.counter("score","Score",String(Math.floor(z))),Ev(n.hud.canvas),je<=0&&(n.store.set("wins",(Number(n.store.get("wins"))||0)+1),rt(!0,"Gotham is lit","Three generators running, the airship cut loose, and the Harbour Beacon turning over the water."));return}const J=De>0?k*.3:k;De=Math.max(0,De-k),b+=k,Y+=J,ut=Math.max(0,ut-J),Je=G.mode==="ground"?Je+J:0,Je>.6&&(Re=0),G.mode==="glide"&&(Ut+=J),w.update(k,Z.device),gl(),R=Math.max(0,R-J),me=Math.max(0,me-J),T-=Z.look.x,N=Math.max(-.75,Math.min(1.1,N-Z.look.y));let _e=0;for(const ot of i.drafts){if(!ot.gas&&a.power[ot.district]<.5)continue;const Nt=Math.hypot(ot.x-G.at.x,ot.z-G.at.z),cn=G.at.y-ot.y;Nt<6.5&&cn>-1&&cn<34&&(_e=Math.max(_e,(1-Nt/9)*(1-Math.max(0,cn)/44)))}T+=G.step(J,Z,T,N,t.position,ae,_e,K),G.mode==="glide"&&Math.abs(Z.look.y)<5e-4&&(N+=(.2-N)*Math.min(1,J*.7)),Qe=Math.max(Qe,G.at.y),G.velocity.y<-2&&l.stomp(G.at)&&(Fe+=1,ge(80,G.at,"Dropped on"),he(G.at,16765066,110),G.velocity.y=10,G.mode="air",v.play("stomp"),u.burst(G.at.x,G.at.y,G.at.z,20,6,.5,.25,1.8,1.4,.7)),Z.pressed("secondary")&&Dn(),Kt();const Ke=dl(J,Z);if(j=K?j+J:0,je>0)return;v.crank(K&&Ke?Math.max(.01,Ke.charge):0);const Ze=p.state==="coming"||p.state==="moored",et=a.power[eh(G.at.x,G.at.z)]<.5;I=Math.max(0,I-J/Ne*(Ze?1.1:et?1+X*.08:.35)),A=Math.max(0,A-J),I<=0&&(O=Math.max(0,O-J/bR),F="Your battery ran out and the cold of the storm got in."),I<.25&&A<=0&&(A=I<=0?5:9,v.play("low"),w.say(I<=0?"Battery out. The cold is taking your health: find a cell or light a generator.":"Battery low. Find a glowing cell on a roof, or skim a balloon.",4,2)),Vi(J,!1),l.lent=p.state==="moored",l.update(J,H,G.at,j>.8?1:0,Ce*(1+X*.06),!0,u,Ns);const _t=c.update(J,H,G.at,X/3,t,u,!0,G.mode==="glide"||G.mode==="air");c.skimmed&&!_t&&bi(c.skimmed);const Ue=G.mode==="glide"||G.mode==="air"&&G.at.y-r.floor(G.at.x,G.at.z,G.at.y)>6;d.update(J,H,G.at,G.velocity,Ue,Ce,!0,u,Ba),p.update(J,H,X,G.at,G.velocity,Ce,!0,u,x,Ha),_t&&(v.play("shock"),ee=Math.max(ee,.5),u.burst(_t.x,_t.y,_t.z,60,11,.9,.35,.7,2.4,2.2),he(_t,8385504,300),He(We,"A spark balloon brought you down."),ns(_t,7)),Lt(),ka(J);let Gt=0;for(const ot of o.generators)ot.running||(Gt=Math.max(Gt,ot.fitted/lo*.6+ot.charge*.4));const mt=Math.max(0,1-Math.hypot(G.at.x-i.beacon.x,G.at.y-i.beacon.y,G.at.z-i.beacon.z)/200);let qn=0;for(const ot of p.winches)qn+=ot.cut?1:ot.charge*.6;const en=X<3?(X+Gt)*.25:p.state!=="broken"?.75+qn*.06:.93+mt*.03+o.beaconCharge*.03;U=Math.max(U,Math.min(.99,en)),X<3&&me<=0&&Math.hypot(G.at.x-i.beacon.x,G.at.z-i.beacon.z)<9&&G.at.y>i.beacon.y-.5&&(me=6,w.say("The Beacon has no power yet. Light all three districts first.",3,1)),G.at.y<wf&&(O=0),C(Ke),G.at.y<wf?rt(!1,"You fell to the street",`A line-rigger lives on the roofs. You lit ${X} of 3 districts.`):O<=0&&rt(!1,"The lights stay out",F||"You ran out of health.")},idle(k){if(Te=!1,K=!1,ce){const Z=n.hud.layout();le&&Z!==le?(ce=!1,de=!1):le=Z}if(!ce&&!ue&&Le(),G.velocity.multiplyScalar(Math.max(0,1-k*4)),T+=k*(n.reducedMotion?.03:.09),!ce)Oe(k);else{const Z=(de?58:11)*(t.aspect<.8?1.4:1),J=de?i.beacon:G.at;W.set(J.x+Math.sin(T)*Z,J.y+(de?22:ce?5:3.4),J.z+Math.cos(T)*Z),ve.set(J.x,J.y+(de?4:2.4),J.z),t.position.lerpVectors(ve,W,de?1:Math.max(.2,r.sight(ve,W,null,.3)*.97)),t.lookAt(ve),t.aspect>1.2&&t.rotateY(.3)}ae.set(Math.sin(G.heading),-.1,Math.cos(G.heading)),t.fov!==55&&(Me=55,t.fov=55,t.updateProjectionMatrix()),t.updateMatrixWorld(),l.lent=p.state==="moored",l.update(k,H,G.at,0,1,!1,u,Ns),c.update(k,H,G.at,0,t,u,!1,!1),d.update(k,H,G.at,G.velocity,!1,1,!1,u,Ba),p.update(k,H,de?3:0,G.at,G.velocity,1,!1,u,x,Ha),ka(k),Ev(n.hud.canvas)},resize(){le&&(le=n.hud.layout()),Te&&(je<=0&&Vi(0,!1),b>0&&je<=0&&C(null))},snapshot(){return{score:Math.max(0,Math.floor(z)),progress:U,health:O,stats:{runSpeed:Pu,airspeed:Math.round(G.velocity.length()*10)/10,altitude:Math.round(G.at.y*10)/10,grappleRange:$y,boostCharges:G.charges,maxBoosts:Io,battery:Math.round(I*100)/100,batterySeconds:Ne,flashRange:Mc,balloonDamage:We,coils:D,districtsLit:X,static:Math.round(xe*100)/100,skims:Xe,balloonsPopped:Rt,arcRange:_c,shrikes:d.awake,cablesCut:3-p.left,surgeBand:ye.band,aloft:G.mode==="ground"?0:1}}}}}const PR={title:"Gotham Blackout",tagline:"Glide the dark rooftops. Bring the lights back.",briefing:"Gotham has gone dark, and the Magpies have its copper. You are Juno Vale, line-rigger. Win back two coils for each rooftop generator and crank all three, then cut the Magpies' airship off the Harbour Beacon and light it. Stay off the street and clear of the spark balloons.",theme:{accent:"#ff9a5c",ink:"#f6ead2",surface:"#0b2329"},actions:{primary:"Grapple",secondary:"Flash",jump:"Jump",dash:"Boost",use:"Crank"},options:[{id:"difficulty",label:"Night",choices:[{id:"breeze",label:"Light air"},{id:"clear",label:"Steady wind"},{id:"storm",label:"Storm watch"}]}],setup:CR},LR=["primary","secondary","jump","dash","use"],Lv=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],Iv={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},Sc={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},IR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Ef=56,NR=.16;class DR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:t}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),t.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=t.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{t.setPointerCapture(r.pointerId)}catch{}}),t.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,a=r.clientY-this.stickOrigin.y,o=Math.hypot(s,a)||1,l=Math.min(o,Ef);this.stickVector={x:s/o*(l/Ef),y:-a/o*(l/Ef)};const c=t.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-c.left,y:this.stickOrigin.y-c.top,dx:s/o*l,dy:a/o*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===t||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}setTouchAction(e,t){this.device="touch",t?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var m,f;const t=this.keys;let i=(t.has("KeyD")||t.has("ArrowRight")?1:0)-(t.has("KeyA")||t.has("ArrowLeft")?1:0),r=(t.has("KeyW")||t.has("ArrowUp")?1:0)-(t.has("KeyS")||t.has("ArrowDown")?1:0),s=this.lookPending.x+((t.has("KeyL")?1:0)-(t.has("KeyJ")?1:0))*2.2*e,a=this.lookPending.y+((t.has("KeyI")?1:0)-(t.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const o=new Set(this.touchHeld);for(const g of t)Sc[g]&&o.add(Sc[g]);for(const g of this.tapped)Sc[g]&&o.add(Sc[g]);this.tapped.clear(),this.mouseButtons.has(0)&&o.add("primary"),this.mouseButtons.has(2)&&o.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let c=!1;for(const g of l){if(!g||!g.connected)continue;const M=w=>Math.abs(g.axes[w]??0)>NR?g.axes[w]:0,v=M(0),d=M(1),p=M(2),x=M(3);let _=v!==0||d!==0||p!==0||x!==0;i+=v,r-=d,s+=p*2.6*e,a-=x*1.8*e;for(const[w,E]of Object.entries(IR))(m=g.buttons[Number(w)])!=null&&m.pressed&&(o.add(E),_=!0);(f=g.buttons[9])!=null&&f.pressed&&(c=!0),_&&(this.device="gamepad")}c&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=c;const u=Math.hypot(i,r);u>1&&(i/=u,r/=u);const h=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*h,y:a*h*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=o}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const UR=[],Tf={items:UR},Nv=Tf==null?void 0:Tf.items,k0=(Array.isArray(Nv)?Nv:[]).filter(n=>!!n&&typeof n.id=="string"&&typeof n.kind=="string"),zR=new Set(k0.map(n=>n.id)),Dv=k0.some(n=>n.kind==="coin"),wc={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},FR={low:1,medium:1.5,high:2},OR={low:1e6,medium:16e5,high:16e5},pp=new Set,Fn=n=>(n&&pp.size<4e3&&pp.add(n.slice(0,300)),n);Object.defineProperty(window,"__shownText",{value:()=>[...pp],writable:!1,configurable:!1});function ze(n,e={},t=[]){const i=document.createElement(n);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of t)r&&i.append(r);return i}async function kR(n,e){var Se;await y_();let t={...wc},i={},r=0;try{const q=JSON.parse(Tn.loadSaved()||"{}");if(q&&typeof q=="object"){const ne=q.settings||{};t={volume:typeof ne.volume=="number"?Math.min(1,Math.max(0,ne.volume)):wc.volume,sensitivity:typeof ne.sensitivity=="number"?Math.min(3,Math.max(.2,ne.sensitivity)):wc.sensitivity,invertY:ne.invertY===!0,quality:["low","medium","high"].includes(ne.quality)?ne.quality:wc.quality,reducedMotion:typeof ne.reducedMotion=="boolean"?ne.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},q.store&&typeof q.store=="object"&&(i=q.store),typeof q.best=="number"&&Number.isFinite(q.best)&&(r=Math.max(0,Math.floor(q.best)))}}catch{}const s=()=>Tn.save(JSON.stringify({settings:t,store:i,best:r})),a=new URLSearchParams(window.location.search),o=a.has("preview"),l=a.has("still"),c=ze("canvas",{id:"toki-view",tabindex:0}),u=ze("canvas",{id:"toki-hud-canvas"}),h=ze("div",{class:"toki-objective"}),m=ze("div",{class:"toki-meters"}),f=ze("div",{class:"toki-counters"}),g=ze("div",{class:"toki-say",role:"status"}),M=ze("div",{class:"toki-crosshair",hidden:!0}),v=ze("div",{class:"toki-say-room"},[g]),d=ze("div",{id:"toki-hud"},[h,m,f,v,M]),p=ze("div",{class:"toki-safe"}),x=ze("div",{class:"toki-stick",hidden:!0},[ze("div",{class:"toki-knob"})]),_=ze("div",{class:"toki-touch-buttons",hidden:!0}),w=ze("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>je()}),E=ze("div",{id:"toki-screen",hidden:!0}),y=ze("div",{id:"toki-shell"},[c,u,d,x,_,w,E,p]);y.style.setProperty("--accent",n.theme.accent),y.style.setProperty("--ink",n.theme.ink),y.style.setProperty("--surface",n.theme.surface),e.replaceChildren(y),document.title=n.title;const S=new nA({canvas:c,antialias:t.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=t.quality!=="low",S.shadowMap.type=Jx,S.toneMapping=Zu,S.info.autoReset=!1;let P=1,T=0,N=!1;const L=()=>{const q=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),ne=Math.sqrt(OR[t.quality]/q),he=Math.min(window.devicePixelRatio||1,FR[t.quality],ne)*P;Math.abs(he-S.getPixelRatio())>.01&&S.setPixelRatio(he)};L();const H=new AudioContext,b=H.createGain(),z=H.createAnalyser();z.fftSize=512,b.gain.value=t.volume,b.connect(z),z.connect(H.destination);const O=new Float32Array(z.fftSize);let I=0;const U=new Map,D=new Map;let X=0,R=null,V=!1;const ee=[],K=()=>{const q=y.getBoundingClientRect(),ne=e.clientWidth||1,he=e.clientHeight||1,Q=En=>{const Xn=En.getBoundingClientRect();return Xn.width<1||Xn.height<1?null:Object.freeze({left:Math.floor(Xn.left-q.left),top:Math.floor(Xn.top-q.top),right:Math.ceil(Xn.right-q.left),bottom:Math.ceil(Xn.bottom-q.top)})},ge=window.getComputedStyle(p),He=En=>Math.max(0,Math.round(parseFloat(En)||0)),G=Object.freeze({top:He(ge.paddingTop),right:He(ge.paddingRight),bottom:He(ge.paddingBottom),left:He(ge.paddingLeft)}),rt=window.getComputedStyle(y).getPropertyValue("--toki-shape").trim(),Lt=Q(h),It=Q(m),kt=Q(f),mn=Q(v),Dn=Q(_),bi=Q(w);let ti=G.left,Kt=G.top,Un=ne-G.right,ni=he-G.bottom;for(const En of[Lt,bi,kt,It,mn])En&&(En.top+En.bottom<he?Kt=Math.max(Kt,En.bottom):ni=Math.min(ni,En.top));return Dn&&Dn.top<ni&&Dn.bottom>Kt&&((Dn.left-ti)*(ni-Kt)>=(Un-ti)*(Dn.top-Kt)?Un=Math.min(Un,Dn.left):ni=Dn.top),Un=Math.max(ti,Un),ni=Math.max(Kt,ni),Object.freeze({width:ne,height:he,shape:rt==="upright"||rt==="short"?rt:"wide",touch:!w.hidden,inset:G,objective:Lt,meters:It,counters:kt,say:mn,actions:Dn,pause:bi,free:Object.freeze({left:ti,top:Kt,right:Un,bottom:ni})})},j={layout(){return R??(R=K())},onLayout(q){typeof q=="function"&&ee.length<8&&ee.push(q)},objective(q){h.textContent!==q&&(R=null),h.textContent=Fn(q),h.hidden=!q},meter(q,ne,he){let Q=U.get(q);if(he===null){Q==null||Q.row.remove(),U.delete(q),R=null;return}if(!Q){R=null;const ge=ze("div",{class:"toki-meter-fill"}),He=ze("div",{class:"toki-meter"},[ze("span",{text:Fn(ne)}),ze("div",{class:"toki-meter-track"},[ge])]);m.append(He),Q={row:He,fill:ge},U.set(q,Q)}Q.fill.style.width=`${Math.round(Math.min(1,Math.max(0,he))*100)}%`},counter(q,ne,he){let Q=D.get(q);if(he===null){Q==null||Q.row.remove(),D.delete(q),R=null;return}if(!Q){R=null;const ge=ze("strong"),He=ze("div",{class:"toki-counter"},[ze("span",{text:Fn(ne)}),ge]);f.append(He),Q={row:He,value:ge},D.set(q,Q)}Q.value.textContent!==he&&((Q.value.textContent||"").length!==he.length&&(R=null),Q.value.textContent=Fn(he))},say(q,ne=4){g.textContent=Fn(q),g.hidden=!q,R=null,window.clearTimeout(X),q&&(X=window.setTimeout(()=>{g.hidden=!0,R=null},ne*1e3))},crosshair(q){M.hidden=!q},canvas:u},ce=()=>{var q;j.objective("");for(const ne of[...U.keys()])j.meter(ne,"",null);for(const ne of[...D.keys()])j.counter(ne,"",null);j.say(""),j.crosshair(!1),(q=u.getContext("2d"))==null||q.clearRect(0,0,u.width,u.height)};let le=o?"preview":"title",de=!1,ye={title:"",reason:"",results:[],newBest:!1};const We=(q,ne)=>typeof q=="string"||typeof q=="number"?String(q).replace(/\s+/g," ").trim().slice(0,ne):"",Ne={renderer:S,audio:{ctx:H,out:b},hud:j,owns:q=>zR.has(q)&&Tn.owns(q),get quality(){return t.quality},get reducedMotion(){return t.reducedMotion},canvas2d(q,ne){const he=document.createElement("canvas");return he.width=Math.max(1,Math.min(4096,Math.floor(q))),he.height=Math.max(1,Math.min(4096,Math.floor(ne))),he},end(q){if(le!=="playing")return;le="ended",de=!!(q!=null&&q.won),xe.releaseAll(),Je();const ne=Math.max(0,Math.floor(De.snapshot().score||0)),he=(Array.isArray(q==null?void 0:q.results)?q.results:[]).slice(0,6).map(ge=>({label:We(ge==null?void 0:ge.label,24),value:We(ge==null?void 0:ge.value,24)})).filter(ge=>ge.label&&ge.value),Q=ne>r;Q&&(r=ne,s()),ye={title:We(q==null?void 0:q.title,40),reason:We(q==null?void 0:q.reason,160),results:he,newBest:Q},Tn.gameOver(ne,de),me("ended")},store:{get:q=>i[q],set(q,ne){q.length>32||Object.keys(i).length>=16&&!(q in i)||(i[q]=typeof ne=="string"?ne.slice(0,120):ne,s())}}};if(o){const q=(a.get("preview")||"").split(",").filter(Boolean);Tn.setOwnedForPreview(q),d.hidden=!0;const ne=new T0;ne.background=new Ve(1645345),ne.add(new Ly(14673663,2105898,1.1));const he=new cp(16777215,2.4);he.position.set(3,5,4),he.castShadow=!0,ne.add(he);const Q=new cp(10467327,1.2);Q.position.set(-4,2,-3),ne.add(Q);const ge=new ft(new ul(1.6,48),new dt({color:2369070,roughness:.9}));ge.rotation.x=-Math.PI/2,ge.receiveShadow=!0,ne.add(ge);const He=n.preview?n.preview(Ne,q):new Xt,G=new jr().setFromObject(He),rt=G.getSize(new B),Lt=G.getCenter(new B),It=1.5/Math.max(rt.x,rt.y,rt.z,.001),kt=new Xt;He.position.sub(Lt),kt.add(He),kt.scale.setScalar(It),kt.position.y=rt.y*It/2+.02,ne.add(kt);const mn=new $n(38,1,.1,50);mn.position.set(2.1,1.5,2.6),mn.lookAt(0,.7,0);const Dn=()=>{const Kt=e.clientWidth||1,Un=e.clientHeight||1;S.setSize(Kt,Un,!1),mn.aspect=Kt/Un,mn.updateProjectionMatrix()};new ResizeObserver(Dn).observe(e),Dn();let bi=0;const ti=Kt=>{l||(kt.rotation.y=Kt*6e-4),S.info.reset(),S.render(ne,mn),bi+=1,Tn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:bi,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,look:bc,audioPeak:0,camera:[mn.position.x,mn.position.y,mn.position.z],yaw:0,pitch:0,device:"keyboard"}),bi===3&&Tn.ready(),window.requestAnimationFrame(ti)};window.requestAnimationFrame(ti);return}const Ce=LR.filter(q=>typeof n.actions[q]=="string"),xe=new DR({surface:c,sensitivity:()=>t.sensitivity,invertY:()=>t.invertY,onPause:()=>{le==="playing"?je():le==="paused"&&lt==="pause"&&Ut()},onTouch:()=>{at=!0,Pe()},onStick:q=>{x.hidden=!q,q&&(x.style.left=`${q.x}px`,x.style.top=`${q.y}px`,x.firstElementChild.style.transform=`translate(${q.dx}px, ${q.dy}px)`)}});for(const q of Ce){const ne=ze("button",{type:"button",class:`toki-touch toki-touch-${q}`,text:Fn(n.actions[q])}),he=Q=>ge=>{ge.preventDefault(),xe.setTouchAction(q,Q)};ne.addEventListener("pointerdown",he(!0));for(const Q of["pointerup","pointercancel","pointerleave"])ne.addEventListener(Q,he(!1));_.append(ne)}let Re=!1;const Xe=()=>{var q;if(xe.device==="keyboard")try{const ne=c.requestPointerLock();(q=ne==null?void 0:ne.catch)==null||q.call(ne,()=>{})}catch{}},Je=()=>{document.pointerLockElement&&document.exitPointerLock(),Re=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===c?Re=!0:Re&&le==="playing"&&(Re=!1,je())}),document.addEventListener("visibilitychange",()=>{document.hidden&&le==="playing"&&je()}),c.addEventListener("pointerdown",q=>{window.focus(),le==="playing"&&q.pointerType==="mouse"&&Xe()});const De=n.setup(Ne),Ee={};for(const q of n.options||[])Ee[q.id]=((Se=q.choices[0])==null?void 0:Se.id)??"";let yt=0,vt=0;const ut=()=>{ce(),xe.releaseAll(),De.start({...Ee}),yt=0,vt=0,I=0,le="playing",me(null),H.resume(),Tn.gameplayStart(),Xe(),N=!1,T=0},je=()=>{le==="playing"&&(le="paused",xe.releaseAll(),Je(),H.suspend(),me("pause"))},Ut=()=>{le==="paused"&&(le="playing",me(null),H.resume(),Xe())},Y=()=>{ce(),le="title",H.resume(),me("title")};Tn.onPause(()=>je()),Tn.onContinue(()=>{le!=="ended"||de||!Dv||!De.resume||(xe.releaseAll(),De.resume(),le="playing",me(null),H.resume())}),window.addEventListener("keydown",q=>{q.code!=="Enter"||q.repeat||lt!=="title"&&lt!=="ended"&&lt!=="pause"||(q.preventDefault(),lt==="pause"?Ut():ut())});const zt=q=>{var ne;q&&(window.parent===window||(ne=navigator.userActivation)!=null&&ne.hasBeenActive)&&q.focus({preventScroll:!0})};let lt=null,at=!1;function Pe(){const q=at&&lt===null;_.hidden===q&&(R=null,V=!0),_.hidden=!q,w.hidden=!q}let Rt="title";const Fe=(q,ne,he,Q=!1)=>ze("button",{id:q,type:"button",class:Q?"toki-button toki-primary":"toki-button",text:ne,onclick:he}),Qe=(q,ne,he,Q)=>ze("div",{class:"toki-field"},[ze("span",{class:"toki-label",text:q}),ze("div",{class:"toki-segmented",role:"group","aria-label":q},ne.map(ge=>ze("button",{type:"button",class:"toki-segment","aria-pressed":String(he()===ge.id),text:ge.label,onclick:()=>{Q(ge.id),me(lt)}})))]),F=(q,ne,he,Q,ge,He)=>{const G=ze("input",{type:"range",min:ne,max:he,step:Q,value:ge,"aria-label":q,oninput:()=>{He(Number(G.value)),s()}});return ze("label",{class:"toki-field"},[ze("span",{class:"toki-label",text:q}),G])},A=(q,ne,he)=>{const Q=ze("input",{type:"checkbox","aria-label":q,oninput:()=>{he(Q.checked),s()}});return Q.checked=ne,ze("label",{class:"toki-field toki-toggle"},[ze("span",{class:"toki-label",text:q}),Q])},te=()=>k0.length>0&&Tn.hasStore()?Fe("toki-store","Store",()=>Tn.openStore()):null;function me(q){if(lt=q,Pe(),E.hidden=q===null,E.dataset.screen=q??"",d.hidden=le!=="playing"&&le!=="paused",R=null,q===null){E.replaceChildren(),zt(c);return}let ne;if(q==="title")ne=ze("div",{class:"toki-panel toki-title"},[ze("h1",{text:Fn(n.title)}),ze("p",{class:"toki-tagline",text:Fn(n.tagline)}),ze("p",{class:"toki-briefing",text:Fn(n.briefing)}),...(n.options||[]).map(he=>Qe(Fn(he.label),he.choices.map(Q=>({id:Q.id,label:Fn(Q.label)})),()=>Ee[he.id],Q=>{Ee[he.id]=Q})),ze("div",{class:"toki-row"},[Fe("toki-play","Play",ut,!0),te(),Fe("toki-settings","Settings",()=>{Rt="title",me("settings")}),Fe("toki-controls","Controls",()=>{Rt="title",me("controls")})])]);else if(q==="pause")ne=ze("div",{class:"toki-panel"},[ze("h2",{text:"Paused"}),ze("div",{class:"toki-column"},[Fe("toki-resume","Resume",Ut,!0),te(),Fe("toki-settings","Settings",()=>{Rt="pause",me("settings")}),Fe("toki-controls","Controls",()=>{Rt="pause",me("controls")}),Fe("toki-restart","Restart",ut),Fe("toki-title","Quit to title",Y)])]);else if(q==="ended"){const he=Math.max(0,Math.floor(De.snapshot().score||0)),Q=ge=>ge.toLocaleString("en-US");ne=ze("div",{class:`toki-panel toki-ended ${de?"toki-won":"toki-lost"}`},[ze("p",{class:"toki-tagline",text:de?"Run complete":"Run over"}),ze("h2",{text:Fn(ye.title)||(de?"You made it":"Not this time")}),ye.reason?ze("p",{class:"toki-briefing",text:Fn(ye.reason)}):null,ze("div",{class:"toki-scoreline"},[ze("div",{class:"toki-score"},[ze("span",{class:"toki-label",text:"Score"}),ze("strong",{text:Q(he)})]),ze("div",{class:"toki-score toki-best"},[ze("span",{class:"toki-label",text:ye.newBest?"New best":"Best"}),ze("strong",{text:Q(Math.max(r,he))})])]),ye.results.length?ze("dl",{class:"toki-results"},ye.results.flatMap(ge=>[ze("dt",{text:Fn(ge.label)}),ze("dd",{text:Fn(ge.value)})])):null,ze("div",{class:"toki-row"},[Fe("toki-again","Play again",ut,!0),!de&&Dv&&De.resume&&Tn.hasContinue()?Fe("toki-continue","Continue",()=>Tn.offerContinue()):null,te(),Fe("toki-title","Title",Y)])])}else if(q==="settings")ne=ze("div",{class:"toki-panel"},[ze("h2",{text:"Settings"}),F("Volume",0,1,.05,t.volume,he=>{t.volume=he,b.gain.value=he}),F("Look sensitivity",.2,3,.1,t.sensitivity,he=>{t.sensitivity=he}),A("Invert look up and down",t.invertY,he=>{t.invertY=he}),Qe("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>t.quality,he=>{t.quality=he,S.shadowMap.enabled=he!=="low",P=1,N=!1,T=0,L(),s()}),A("Reduce motion",t.reducedMotion,he=>{t.reducedMotion=he}),ze("div",{class:"toki-row"},[Fe("toki-back","Back",()=>me(Rt),!0)])]);else{const he=[["Move",Lv[0][1],"Left stick"],["Look",Lv[1][1],"Right stick"],...Ce.map(Q=>[n.actions[Q],Iv[Q].keyboard,Iv[Q].controller]),["Pause","Esc or P","Start"]];ne=ze("div",{class:"toki-panel"},[ze("h2",{text:"Controls"}),ze("table",{class:"toki-table"},[ze("thead",{},[ze("tr",{},[ze("th",{text:""}),ze("th",{text:"Keyboard and mouse"}),ze("th",{text:"Controller"})])]),ze("tbody",{},he.map(([Q,ge,He])=>ze("tr",{},[ze("th",{text:Q}),ze("td",{text:ge}),ze("td",{text:He})])))]),ze("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),ze("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),ze("div",{class:"toki-row"},[Fe("toki-back","Back",()=>me(Rt),!0)])])}E.replaceChildren(ne),E.scrollTop=0,zt(ne.querySelector(".toki-primary"))}const pe=()=>{var he;const q=e.clientWidth||1,ne=e.clientHeight||1;L(),S.setSize(q,ne,!1),De.camera.aspect=q/ne,De.camera.updateProjectionMatrix(),u.width=q,u.height=ne,R=null,V=!0,(he=De.resize)==null||he.call(De,q,ne)};new ResizeObserver(pe).observe(e),pe();const Me=new B,Te=new B;let ue=bc;const fe=()=>{const q=De.scene,ne={...bc,environment:q.environment!==null,fog:q.fog!==null,post:typeof De.render=="function"};return q.traverseVisible(he=>{if(he instanceof hl){ne.lights+=1,he.castShadow&&(ne.shadowLights+=1);return}if(!(he instanceof ft))return;ne.meshes+=1,he.castShadow&&(ne.casters+=1);const Q=Array.isArray(he.material)?he.material[0]:he.material;Q&&(Q instanceof dt?(ne.lit+=1,(Q.map||Q.bumpMap||Q.normalMap||Q.roughnessMap)&&(ne.textured+=1),(Q.bumpMap||Q.normalMap)&&(ne.relief+=1),(ne.environment||Q.envMap)&&(ne.reflecting+=1)):Q instanceof e2||Q instanceof jw||Q instanceof Fg?(ne.lit+=1,(Q.map||Q.bumpMap||Q.normalMap)&&(ne.textured+=1),(Q.bumpMap||Q.normalMap)&&(ne.relief+=1),!(Q instanceof Fg)&&Q.envMap&&(ne.reflecting+=1)):Q instanceof ei?ne.unlit+=1:ne.custom+=1)}),ne},ve=[];let W=performance.now(),ae=0,oe=0;const be=q=>{var Lt;const ne=(q-W)/1e3;W=q;const he=Math.min(Math.max(ne,0),1/20);if(oe+=1,V){V=!1;const It=j.layout();for(const kt of ee)kt(It)}le==="playing"?(xe.beginFrame(he),De.update(he,xe),yt+=1,vt+=he):(le==="title"||le==="ended")&&((Lt=De.idle)==null||Lt.call(De,he)),S.info.reset(),De.render?De.render(S):S.render(De.scene,De.camera);const Q=ne>.25;le!=="paused"&&!Q&&(ve.push(ne),ve.length>90&&ve.shift());const ge=ve.reduce((It,kt)=>It+kt,0)/Math.max(1,ve.length),He=ge>0?1/ge:0;if(oe%6===0&&H.state==="running"){z.getFloatTimeDomainData(O);let It=0;for(let kt=0;kt<O.length;kt+=1)It+=O[kt]*O[kt];I=Math.max(I,Math.sqrt(It/O.length))}if(Q)ae=0;else if(le!=="paused"&&ve.length>=45&&!N){if(T>0)He<T*1.1&&(N=!0,P=1,L(),ve.length=0),T=0,ae=0;else if(ae=He<50?ae+ne:0,ae>1.5&&P>.5){const It=P===1;It&&(T=He),P=Math.max(.5,P*(It?.7:.85)),L(),ae=0,ve.length=0}}(oe===2||oe%60===0)&&(ue=fe());const G=De.snapshot();De.camera.getWorldPosition(Te),De.camera.getWorldDirection(Me);const rt={phase:le,score:Math.max(0,Math.floor(G.score||0)),progress:Math.min(1,Math.max(0,G.progress||0)),health:Math.min(1,Math.max(0,G.health??1)),stats:G.stats||{},tick:yt,runSeconds:vt,fps:He,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,look:ue,audioPeak:I,camera:[Te.x,Te.y,Te.z],yaw:Math.atan2(Me.x,Me.z),pitch:Math.asin(Math.max(-1,Math.min(1,Me.y))),device:xe.device};Tn.report(rt),oe===2&&Tn.ready(),window.requestAnimationFrame(be)};me("title"),window.requestAnimationFrame(be)}function BR(){const n=xo.useRef(null),e=xo.useRef(!1);return xo.useEffect(()=>{e.current||!n.current||(e.current=!0,kR(PR,n.current))},[]),qv.jsx("div",{id:"game-root",ref:n,style:{width:"100%",height:"100%"}})}Zx(document.getElementById("root")).render(qv.jsx(BR,{}));
