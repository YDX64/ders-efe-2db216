var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var S=x.prototype=new b;S.constructor=x,_(S,y.prototype),S.isPureReactComponent=!0;var ee=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},te=Object.prototype.hasOwnProperty;function T(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ne(e,t){return T(e.type,t,e.props)}function re(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ie(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ae=/\/+/g;function oe(e,t){return typeof e==`object`&&e&&e.key!=null?ie(``+e.key):t.toString(36)}function se(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function ce(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,ce(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+oe(e,0):a,ee(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),ce(o,r,i,``,function(e){return e})):o!=null&&(re(o)&&(o=ne(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(ee(e))for(var u=0;u<e.length;u++)a=e[u],s=l+oe(a,u),c+=ce(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+oe(a,u++),c+=ce(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return ce(se(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function le(e,t,n){if(e==null)return e;var r=[],i=0;return ce(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ue(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var de=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function fe(e){var t=w.T,n={};n.types=t===null?null:t.types,w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,de)}catch(e){de(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}}function pe(e){var t=w.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else fe(pe.bind(null,e))}var me={map:le,forEach:function(e,t,n){le(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return le(e,function(){t++}),t},toArray:function(e){return le(e,function(e){return e})||[]},only:function(e){if(!re(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=me,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.addTransitionType=pe,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!te.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return T(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)te.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return T(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=re,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ue}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=fe,e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,S||(S=!0,ne());else{var t=n(l);t!==null&&ae(x,t.startTime-e)}}}var S=!1,ee=-1,C=5,w=-1;function te(){return g?!0:!(e.unstable_now()-w<C)}function T(){if(g=!1,S){var t=e.unstable_now();w=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(ee),ee=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&te());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ae(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ne():S=!1}}}var ne;if(typeof y==`function`)ne=function(){y(T)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,ie=re.port2;re.port1.onmessage=T,ne=function(){ie.postMessage(null)}}else ne=function(){_(T,0)};function ae(t,n){ee=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):C=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(ee),ee=-1):h=!0,ae(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,ne()))),r},e.unstable_shouldYield=te,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,S=null;function ee(e,t,n){return e===n||e===t&&(x=e,!0)}function C(e,t,n){return e===n?(S=e,!1):e===t&&(S!==null&&(x=e),!0)}function w(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function te(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var T=Object.assign,ne=Symbol.for(`react.element`),re=Symbol.for(`react.transitional.element`),ie=Symbol.for(`react.portal`),ae=Symbol.for(`react.fragment`),oe=Symbol.for(`react.strict_mode`),se=Symbol.for(`react.profiler`),ce=Symbol.for(`react.consumer`),le=Symbol.for(`react.context`),ue=Symbol.for(`react.forward_ref`),de=Symbol.for(`react.suspense`),fe=Symbol.for(`react.suspense_list`),pe=Symbol.for(`react.memo`),me=Symbol.for(`react.lazy`),he=Symbol.for(`react.activity`),ge=Symbol.for(`react.legacy_hidden`),_e=Symbol.for(`react.memo_cache_sentinel`),ve=Symbol.for(`react.view_transition`),ye=Symbol.for(`react.recoverable`),be=Symbol.iterator;function E(e){return typeof e!=`object`||!e?null:(e=be&&e[be]||e[`@@iterator`],typeof e==`function`?e:null)}var xe=Symbol.for(`react.client.reference`);function Se(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===xe?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case ae:return`Fragment`;case se:return`Profiler`;case oe:return`StrictMode`;case de:return`Suspense`;case fe:return`SuspenseList`;case he:return`Activity`;case ve:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case ie:return`Portal`;case le:return e.displayName||`Context`;case ce:return(e._context.displayName||`Context`)+`.Consumer`;case ue:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case pe:return t=e.displayName||null,t===null?Se(e.type)||`Memo`:t;case me:t=e._payload,e=e._init;try{return Se(e(t))}catch{}}return null}var Ce=Array.isArray,D=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,O=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,we={pending:!1,data:null,method:null,action:null},Te=[],Ee=-1;function De(e){return{current:e}}function Oe(e){0>Ee||(e.current=Te[Ee],Te[Ee]=null,Ee--)}function k(e,t){Ee++,Te[Ee]=e.current,e.current=t}var ke=De(null),Ae=De(null),je=De(null),Me=De(null);function Ne(e,t){switch(k(je,t),k(Ae,e),k(ke,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}Oe(ke),k(ke,e)}function Pe(){Oe(ke),Oe(Ae),Oe(je)}function Fe(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,k(Me,e)),t=ke.current;var n=dp(t,e.type);t!==n&&(k(Ae,e),k(ke,n))}function Ie(e){Ae.current===e&&(Oe(ke),Oe(Ae)),Me.current===e&&(Oe(Me),sh._currentValue=we)}var Le,Re;function ze(e){if(Le===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Le=t&&t[1]||``,Re=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Le+e+Re}var Be=!1;function Ve(e,t){if(!e||Be)return``;Be=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Be=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?ze(n):``}function He(e,t){switch(e.tag){case 26:case 27:case 5:return ze(e.type);case 16:return ze(`Lazy`);case 13:return e.child!==t&&t!==null?ze(`Suspense Fallback`):ze(`Suspense`);case 19:return ze(`SuspenseList`);case 0:case 15:return Ve(e.type,!1);case 11:return Ve(e.type.render,!1);case 1:return Ve(e.type,!0);case 31:return ze(`Activity`);case 30:return ze(`ViewTransition`);default:return``}}function Ue(e){try{var t=``,n=null;do t+=He(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var We=Object.prototype.hasOwnProperty,Ge=t.unstable_scheduleCallback,Ke=t.unstable_cancelCallback,qe=t.unstable_shouldYield,Je=t.unstable_requestPaint,Ye=t.unstable_now,Xe=t.unstable_getCurrentPriorityLevel,Ze=t.unstable_ImmediatePriority,Qe=t.unstable_UserBlockingPriority,$e=t.unstable_NormalPriority,et=t.unstable_LowPriority,tt=t.unstable_IdlePriority,nt=t.log,rt=t.unstable_setDisableYieldValue,it=null,A=null;function at(e){if(typeof nt==`function`&&rt(e),A&&typeof A.setStrictMode==`function`)try{A.setStrictMode(it,e)}catch{}}var j=Math.clz32?Math.clz32:ct,ot=Math.log,st=Math.LN2;function ct(e){return e>>>=0,e===0?32:31-(ot(e)/st|0)|0}var lt=256,ut=262144,dt=4194304;function ft(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function pt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ft(n))):i=ft(o):i=ft(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ft(n))):i=ft(o)):i=ft(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function mt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ht(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-j(n),i=1<<r;t|=e[r],n&=~i}return t}function gt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function _t(){var e=dt;return dt<<=1,!(dt&62914560)&&(dt=4194304),e}function vt(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function yt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function bt(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-j(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&xt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function xt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-j(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function St(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-j(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function Ct(e,t){var n=t&-t;return n=n&42?1:wt(n),(n&(e.suspendedLanes|t))===0?n:0}function wt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function Tt(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Et(){var e=O.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function Dt(e,t){var n=O.p;try{return O.p=e,t()}finally{O.p=n}}var Ot=Math.random().toString(36).slice(2),kt=`__reactFiber$`+Ot,At=`__reactProps$`+Ot,jt=`__reactContainer$`+Ot,Mt=`__reactEvents$`+Ot,Nt=`__reactListeners$`+Ot,Pt=`__reactHandles$`+Ot,Ft=`__reactResources$`+Ot,It=`__reactMarker$`+Ot,Lt=`__reactLoad$`+Ot;function Rt(e){delete e[kt],delete e[At],delete e[Nt],delete e[Pt]}function zt(e){var t;if(t=e[kt])return t;for(var n=e.parentNode;n;){if(t=n[jt]||n[kt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[kt])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Bt(e){if(e=e[kt]||e[jt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Vt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Ht(e){var t=e[Ft];return t||=e[Ft]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Ut(e){e[It]=!0}function Wt(e){e[Lt]=void 0}var Gt=new Set,Kt={};function qt(e,t){Jt(e,t),Jt(e+`Capture`,t)}function Jt(e,t){for(Kt[e]=t,e=0;e<t.length;e++)Gt.add(t[e])}var Yt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Xt={},Zt={};function Qt(e){return We.call(Zt,e)?!0:We.call(Xt,e)?!1:Yt.test(e)?Zt[e]=!0:(Xt[e]=!0,!1)}var M=!1;function $t(){var e=M;return M=!1,e}function en(e,t,n){if(Qt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function tn(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function nn(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function rn(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function an(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function on(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function sn(e){if(!e._valueTracker){var t=an(e)?`checked`:`value`;e._valueTracker=on(e,t,``+e[t])}}function cn(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=an(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var ln=/[\n"\\]/g;function un(e){return e.replace(ln,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function dn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+rn(t)):e.value!==``+rn(t)&&(e.value=``+rn(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):pn(e,rn(n)):o===`number`&&e.value==t?pn(e,rn(e.value)):pn(e,rn(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+rn(s):e.removeAttribute(`name`)}function fn(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){sn(e);return}n=n==null?``:``+rn(n),t=t==null?n:``+rn(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),sn(e)}function pn(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function mn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+rn(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function hn(e,t,n){t!=null&&(t=``+rn(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+rn(n)}function gn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Ce(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=rn(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),sn(e)}function _n(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var vn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function yn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||vn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function bn(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,M=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(yn(e,a,r),M=!0)}else for(var o in t)t.hasOwnProperty(o)&&yn(e,o,t[o])}function xn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var Sn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),Cn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function wn(e){return Cn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Tn(){}var En=null;function Dn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var On=null,kn=null;function An(e){var t=Bt(e);if(t&&(e=t.stateNode)){var n=e[At]||null;switch(e=t.stateNode,t.type){case`input`:if(dn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+un(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[At]||null;if(!a)throw Error(i(90));dn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&cn(r)}break;case`textarea`:hn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&mn(e,!!n.multiple,t,!1)}}}var jn=!1;function N(e,t,n){if(jn)return e(t,n);jn=!0;try{return e(t)}finally{if(jn=!1,(On!==null||kn!==null)&&(zd(),On&&(t=On,e=kn,kn=On=null,An(t),e)))for(t=0;t<e.length;t++)An(e[t])}}function Mn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[At]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var Nn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Pn=!1;if(Nn)try{var Fn={};Object.defineProperty(Fn,"passive",{get:function(){Pn=!0}}),window.addEventListener(`test`,Fn,Fn),window.removeEventListener(`test`,Fn,Fn)}catch{Pn=!1}var In=null,Ln=null,Rn=null;function zn(){if(Rn)return Rn;var e,t=Ln,n=t.length,r,i=`value`in In?In.value:In.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return Rn=i.slice(e,1<r?1-r:void 0)}function Bn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Vn(){return!0}function Hn(){return!1}function P(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Vn:Hn,this.isPropagationStopped=Hn,this}return T(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Vn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Vn)},persist:function(){},isPersistent:Vn}),t}var Un={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wn=P(Un),Gn=T({},Un,{view:0,detail:0}),Kn=P(Gn),qn,Jn,Yn,Xn=T({},Gn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:sr,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==Yn&&(Yn&&e.type===`mousemove`?(qn=e.screenX-Yn.screenX,Jn=e.screenY-Yn.screenY):Jn=qn=0,Yn=e),qn)},movementY:function(e){return`movementY`in e?e.movementY:Jn}}),Zn=P(Xn),Qn=P(T({},Xn,{dataTransfer:0})),$n=P(T({},Gn,{relatedTarget:0})),er=P(T({},Un,{animationName:0,elapsedTime:0,pseudoElement:0})),tr=P(T({},Un,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),nr=P(T({},Un,{data:0})),rr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},ir={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},ar={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function or(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=ar[e])?!!t[e]:!1}function sr(){return or}var cr=P(T({},Gn,{key:function(e){if(e.key){var t=rr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Bn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?ir[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:sr,charCode:function(e){return e.type===`keypress`?Bn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Bn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),lr=P(T({},Xn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),ur=P(T({},Un,{submitter:0})),dr=P(T({},Gn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:sr})),fr=P(T({},Un,{propertyName:0,elapsedTime:0,pseudoElement:0})),pr=P(T({},Xn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),mr=P(T({},Un,{newState:0,oldState:0,source:0})),hr=[9,13,27,32],gr=Nn&&`CompositionEvent`in window,_r=null;Nn&&`documentMode`in document&&(_r=document.documentMode);var vr=Nn&&`TextEvent`in window&&!_r,yr=Nn&&(!gr||_r&&8<_r&&11>=_r),br=` `,xr=!1;function Sr(e,t){switch(e){case`keyup`:return hr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function Cr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var wr=!1;function Tr(e,t){switch(e){case`compositionend`:return Cr(t);case`keypress`:return t.which===32?(xr=!0,br):null;case`textInput`:return e=t.data,e===br&&xr?null:e;default:return null}}function Er(e,t){if(wr)return e===`compositionend`||!gr&&Sr(e,t)?(e=zn(),Rn=Ln=In=null,wr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return yr&&t.locale!==`ko`?null:t.data;default:return null}}var F={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Dr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!F[e.type]:t===`textarea`}function Or(e,t,n,r){On?kn?kn.push(r):kn=[r]:On=r,t=Jf(t,`onChange`),0<t.length&&(n=new Wn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var kr=null,Ar=null;function jr(e){Vf(e,0)}function Mr(e){if(cn(Vt(e)))return e}function Nr(e,t){if(e===`change`)return t}var Pr=!1;if(Nn){var Fr;if(Nn){var Ir=`oninput`in document;if(!Ir){var Lr=document.createElement(`div`);Lr.setAttribute(`oninput`,`return;`),Ir=typeof Lr.oninput==`function`}Fr=Ir}else Fr=!1;Pr=Fr&&(!document.documentMode||9<document.documentMode)}function Rr(){kr&&(kr.detachEvent(`onpropertychange`,zr),Ar=kr=null)}function zr(e){if(e.propertyName===`value`&&Mr(Ar)){var t=[];Or(t,Ar,e,Dn(e)),N(jr,t)}}function Br(e,t,n){e===`focusin`?(Rr(),kr=t,Ar=n,kr.attachEvent(`onpropertychange`,zr)):e===`focusout`&&Rr()}function Vr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Mr(Ar)}function Hr(e,t){if(e===`click`)return Mr(t)}function Ur(e,t){if(e===`input`||e===`change`)return Mr(t)}function Wr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Gr=typeof Object.is==`function`?Object.is:Wr;function Kr(e,t){if(Gr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!We.call(t,i)||!Gr(e[i],t[i]))return!1}return!0}function qr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Jr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Yr(e,t){var n=Jr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Jr(n)}}function Xr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Xr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Zr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=qr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=qr(e.document)}return t}function Qr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var $r=Nn&&`documentMode`in document&&11>=document.documentMode,ei=null,ti=null,ni=null,ri=!1;function ii(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ri||ei==null||ei!==qr(r)||(r=ei,`selectionStart`in r&&Qr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ni&&Kr(ni,r)||(ni=r,r=Jf(ti,`onSelect`),0<r.length&&(t=new Wn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=ei)))}function ai(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var oi={animationend:ai(`Animation`,`AnimationEnd`),animationiteration:ai(`Animation`,`AnimationIteration`),animationstart:ai(`Animation`,`AnimationStart`),transitionrun:ai(`Transition`,`TransitionRun`),transitionstart:ai(`Transition`,`TransitionStart`),transitioncancel:ai(`Transition`,`TransitionCancel`),transitionend:ai(`Transition`,`TransitionEnd`)},si={},ci={};Nn&&(ci=document.createElement(`div`).style,`AnimationEvent`in window||(delete oi.animationend.animation,delete oi.animationiteration.animation,delete oi.animationstart.animation),`TransitionEvent`in window||delete oi.transitionend.transition);function li(e){if(si[e])return si[e];if(!oi[e])return e;var t=oi[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in ci)return si[e]=t[n];return e}var ui=li(`animationend`),di=li(`animationiteration`),fi=li(`animationstart`),pi=li(`transitionrun`),mi=li(`transitionstart`),hi=li(`transitioncancel`),gi=li(`transitionend`),_i=new Map,vi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);vi.push(`scrollEnd`);function yi(e,t){_i.set(e,t),qt(t,[e])}var bi=0;function xi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=bi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function Si(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function Ci(e,t){return e=Si(e),t=Si(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var wi=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ti=[],Ei=0,Di=0;function Oi(){for(var e=Ei,t=Di=Ei=0;t<e;){var n=Ti[t];Ti[t++]=null;var r=Ti[t];Ti[t++]=null;var i=Ti[t];Ti[t++]=null;var a=Ti[t];if(Ti[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Mi(n,i,a)}}function ki(e,t,n,r){Ti[Ei++]=e,Ti[Ei++]=t,Ti[Ei++]=n,Ti[Ei++]=r,Di|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Ai(e,t,n,r){return ki(e,t,n,r),I(e)}function ji(e,t){return ki(e,null,null,t),I(e)}function Mi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-j(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function I(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Ni={};function Pi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Fi(e,t,n,r){return new Pi(e,t,n,r)}function Ii(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Li(e,t){var n=e.alternate;return n===null?(n=Fi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Ri(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function zi(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Ii(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,ke.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case he:return e=Fi(31,n,t,a),e.elementType=he,e.lanes=o,e;case ae:return Bi(n.children,a,o,t);case oe:s=8,a|=24;break;case se:return e=Fi(12,n,t,a|2),e.elementType=se,e.lanes=o,e;case de:return e=Fi(13,n,t,a),e.elementType=de,e.lanes=o,e;case fe:return e=Fi(19,n,t,a),e.elementType=fe,e.lanes=o,e;case ge:case ve:return e=a|32,e=Fi(30,n,t,e),e.elementType=ve,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case le:s=10;break e;case ce:s=9;break e;case ue:s=11;break e;case pe:s=14;break e;case me:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Fi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Bi(e,t,n,r){return e=Fi(7,e,r,t),e.lanes=n,e}function Vi(e,t,n){return e=Fi(6,e,null,t),e.lanes=n,e}function Hi(e){var t=Fi(18,null,null,0);return t.stateNode=e,t}function Ui(e,t,n){return t=Fi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Wi=new WeakMap;function Gi(e,t){if(typeof e==`object`&&e){var n=Wi.get(e);return n===void 0?(t={value:e,source:t,stack:Ue(t)},Wi.set(e,t),t):n}return{value:e,source:t,stack:Ue(t)}}var Ki=[],qi=0,Ji=null,Yi=0,L=[],Xi=0,Zi=null,Qi=1,$i=``;function ea(e,t){Ki[qi++]=Yi,Ki[qi++]=Ji,Ji=e,Yi=t}function ta(e,t,n){L[Xi++]=Qi,L[Xi++]=$i,L[Xi++]=Zi,Zi=e;var r=Qi;e=$i;var i=32-j(r)-1;r&=~(1<<i),n+=1;var a=32-j(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Qi=1<<32-j(t)+i|n<<i|r,$i=a+e}else Qi=1<<a|n<<i|r,$i=e}function na(e){e.return!==null&&(ea(e,1),ta(e,1,0))}function ra(e){for(;e===Ji;)Ji=Ki[--qi],Ki[qi]=null,Yi=Ki[--qi],Ki[qi]=null;for(;e===Zi;)Zi=L[--Xi],L[Xi]=null,$i=L[--Xi],L[Xi]=null,Qi=L[--Xi],L[Xi]=null}function ia(e,t){L[Xi++]=Qi,L[Xi++]=$i,L[Xi++]=Zi,Qi=t.id,$i=t.overflow,Zi=e}var aa=null,R=null,z=!1,oa=null,sa=!1,ca=Error(i(519));function la(e){throw ha(Gi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ca}function ua(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[kt]=e,t[At]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),fn(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),gn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Tn),t=!0):t=!1,t||la(e,!0)}function da(e){for(aa=e.return;aa;)switch(aa.tag){case 5:case 31:case 13:sa=!1;return;case 27:case 3:sa=!0;return;default:aa=aa.return}}function fa(e){if(e!==aa)return!1;if(!z)return da(e),z=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&R&&la(e),da(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));R=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));R=dm(e)}else t===27?(t=R,Sp(e.type)?(e=um,um=null,R=e):R=t):R=aa?lm(e.stateNode.nextSibling):null;return!0}function pa(){R=aa=null,z=!1}function ma(){var e=oa;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),oa=null),e}function ha(e){oa===null?oa=[e]:oa.push(e)}var ga=De(null),_a=null,va=null;function ya(e,t,n){k(ga,t._currentValue),t._currentValue=n}function ba(e){e._currentValue=ga.current,Oe(ga)}function xa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Sa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),xa(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),xa(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),xa(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Ca(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Gr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Me.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Sa(t,e,n,r),t.flags|=262144,e!==null}function wa(e){for(e=e.firstContext;e!==null;){if(!Gr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ta(e){_a=e,va=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ea(e){return Oa(_a,e)}function Da(e,t){return _a===null&&Ta(e),Oa(e,t)}function Oa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},va===null){if(e===null)throw Error(i(308));va=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else va=va.next=t;return n}var ka=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Aa=t.unstable_scheduleCallback,ja=t.unstable_NormalPriority,Ma={$$typeof:le,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Na(){return{controller:new ka,data:new Map,refCount:0}}function Pa(e){e.refCount--,e.refCount===0&&Aa(ja,function(){e.controller.abort()})}function Fa(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ia=null;function La(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ra=null,za=0,Ba=0,Va=null;function Ha(e,t){if(Ra===null){var n=Ra=[];za=0,Ba=Pf(),Va={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return za++,t.then(Ua,Ua),t}function Ua(){if(--za===0&&(Ia=null,Ra!==null)){Va!==null&&(Va.status=`fulfilled`);var e=Ra;Ra=null,Ba=0,Va=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Wa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ga=D.S;D.S=function(e,t){if(gd=Ye(),typeof t==`object`&&t&&typeof t.then==`function`&&Ha(e,t),Ia!==null)for(var n=bf;n!==null;)Fa(n,Ia),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Fa(r,n),r=r.next;if(Ba!==0){r=Ia,r===null&&(r=Ia=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ga!==null&&Ga(e,t)};var Ka=De(null);function qa(){var e=Ka.current;return e===null?K.pooledCache:e}function Ja(e,t){t===null?k(Ka,Ka.current):k(Ka,t.pool)}function Ya(){var e=qa();return e===null?null:{parent:Ma._currentValue,pool:e}}var Xa=Error(i(460)),Za=Error(i(474)),Qa=Error(i(542)),$a={then:function(){}};function eo(e){return e=e.status,e===`fulfilled`||e===`rejected`}function to(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Tn,Tn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ao(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(Tn,Tn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ao(e),e}throw ro=t,Xa}}function no(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ro=e,Xa):e}}var ro=null;function io(){if(ro===null)throw Error(i(459));var e=ro;return ro=null,e}function ao(e){if(e===Xa||e===Qa)throw Error(i(483))}var oo=null,so=0;function co(e){var t=so;return so+=1,oo===null&&(oo=[]),to(oo,e,t)}function lo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function uo(e,t){throw t.$$typeof===ne?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function fo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Li(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Vi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===ae?(e=d(e,t,n.props.children,r,n.key),lo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===me&&no(i)===t.type)?(t=a(t,n.props),lo(t,n),t.return=e,t):(t=zi(n.type,n.key,n.props,null,e.mode,r),lo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Ui(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Bi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Vi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case re:return n=zi(t.type,t.key,t.props,null,e.mode,n),lo(n,t),n.return=e,n;case ie:return t=Ui(t,e.mode,n),t.return=e,t;case me:return t=no(t),f(e,t,n)}if(Ce(t)||E(t))return t=Bi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,co(t),n);if(t.$$typeof===le)return f(e,Da(e,t),n);uo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case re:return n.key===i?l(e,t,n,r):null;case ie:return n.key===i?u(e,t,n,r):null;case me:return n=no(n),p(e,t,n,r)}if(Ce(n)||E(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,co(n),r);if(n.$$typeof===le)return p(e,t,Da(e,n),r);uo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case re:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case ie:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case me:return r=no(r),m(e,t,n,r,i)}if(Ce(r)||E(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,co(r),i);if(r.$$typeof===le)return m(e,t,n,Da(t,r),i);uo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),z&&ea(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return z&&ea(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),z&&ea(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),z&&ea(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return z&&ea(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),z&&ea(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===ae&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case re:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===ae){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),lo(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===me&&no(l)===r.type){n(e,r.sibling),c=a(r,o.props),lo(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===ae?(c=Bi(o.props.children,e.mode,c,o.key),lo(c,o),c.return=e,e=c):(c=zi(o.type,o.key,o.props,null,e.mode,c),lo(c,o),c.return=e,e=c)}return s(e);case ie:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Ui(o,e.mode,c),c.return=e,e=c}return s(e);case me:return o=no(o),_(e,r,o,c)}if(Ce(o))return h(e,r,o,c);if(E(o)){if(l=E(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,co(o),c);if(o.$$typeof===le)return _(e,r,Da(e,o),c);uo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Vi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{so=0;var i=_(e,t,n,r);return oo=null,i}catch(t){if(t===Xa||t===Qa)throw t;var a=Fi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var po=fo(!0),mo=fo(!1),ho=!1;function go(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _o(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function vo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function yo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=I(e),Mi(e,null,n),t}return ki(e,r,t,n),I(e)}function bo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,St(e,n)}}function xo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var So=!1;function Co(){if(So){var e=Va;if(e!==null)throw e}}function wo(e,t,n,r){So=!1;var i=e.updateQueue;ho=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===Ba&&(So=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=T({},d,f);break e;case 2:ho=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function To(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Eo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)To(n[e],t)}var Do=De(null),Oo=De(0);function ko(e,t){e=ad,k(Oo,e),k(Do,t),ad=e|t.baseLanes}function Ao(){k(Oo,ad),k(Do,Do.current)}function jo(){ad=Oo.current,Oe(Do),Oe(Oo)}var Mo=De(null),No=null;function Po(e){var t=e.alternate;k(zo,zo.current&1),k(Mo,e),No===null&&(t===null||Do.current!==null||t.memoizedState!==null)&&(No=e)}function Fo(e){k(zo,zo.current),k(Mo,e),No===null&&(No=e)}function Io(e){e.tag===22?(k(zo,zo.current),k(Mo,e),No===null&&(No=e)):Lo()}function Lo(){k(zo,zo.current),k(Mo,Mo.current)}function Ro(e){Oe(Mo),No===e&&(No=null),Oe(zo)}var zo=De(0);function Bo(e,t){k(Mo,Mo.current),k(zo,t)}function Vo(e){Oe(zo),Oe(Mo),No===e&&(No=null)}function Ho(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Uo=0,B=null,V=null,Wo=null,Go=!1,Ko=!1,qo=!1,Jo=0,Yo=0,Xo=null,Zo=0;function Qo(){throw Error(i(321))}function $o(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Gr(e[n],t[n]))return!1;return!0}function es(e,t,n,r,i,a){return Uo=a,B=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,D.H=e===null||e.memoizedState===null?_c:vc,qo=!1,a=n(r,i),qo=!1,Ko&&(a=ns(t,n,r,i)),ts(e),a}function ts(e){D.H=gc;var t=V!==null&&V.next!==null;if(Uo=0,Wo=V=B=null,Go=!1,Yo=0,Xo=null,t)throw Error(i(300));e===null||Fc||(e=e.dependencies,e!==null&&wa(e)&&(Fc=!0))}function ns(e,t,n,r){B=e;var a=0;do{if(Ko&&(Xo=null),Yo=0,Ko=!1,25<=a)throw Error(i(301));if(a+=1,Wo=V=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}D.H=yc,o=t(n,r)}while(Ko);return o}function rs(){var e=D.H,t=e.useState()[0];return t=typeof t.then==`function`?us(t):t,e=e.useState()[0],(V===null?null:V.memoizedState)!==e&&(B.flags|=1024),t}function is(){var e=Jo!==0;return Jo=0,e}function as(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function os(e){if(Go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Go=!1}Uo=0,Wo=V=B=null,Ko=!1,Yo=Jo=0,Xo=null}function ss(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wo===null?B.memoizedState=Wo=e:Wo=Wo.next=e,Wo}function cs(){if(V===null){var e=B.alternate;e=e===null?null:e.memoizedState}else e=V.next;var t=Wo===null?B.memoizedState:Wo.next;if(t!==null)Wo=t,V=e;else{if(e===null)throw B.alternate===null?Error(i(467)):Error(i(310));V=e,e={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},Wo===null?B.memoizedState=Wo=e:Wo=Wo.next=e}return Wo}function ls(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function us(e){var t=Yo;return Yo+=1,Xo===null&&(Xo=[]),e=to(Xo,e,t),t=B,(Wo===null?t.memoizedState:Wo.next)===null&&(t=t.alternate,D.H=t===null||t.memoizedState===null?_c:vc),e}function ds(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return us(e);if(e.$$typeof===ye)return;if(e.$$typeof===le)return Ea(e)}throw Error(i(438,String(e)))}function fs(e){var t=null,n=B.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=B.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ls(),B.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=_e;return t.index++,n}function ps(e,t){return typeof t==`function`?t(e):t}function ms(e){return hs(cs(),V,e)}function hs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Uo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ba&&(d=!0);else if((Uo&p)===p){u=u.next,p===Ba&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,B.lanes|=p,sd|=p;f=u.action,qo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,B.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Gr(o,e.memoizedState)&&(Fc=!0,d&&(n=Va,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function gs(e){var t=cs(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Gr(o,t.memoizedState)||(Fc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function _s(e,t,n){var r=B,a=cs(),o=z;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Gr((V||a).memoizedState,n);if(s&&(a.memoizedState=n,Fc=!0),a=a.queue,Hs(bs.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Wo!==null&&!!(Wo.memoizedState.tag&1),Ls(e?9:8,{destroy:void 0},ys.bind(null,r,a,n,t),null),e){if(r.flags|=2048,K===null)throw Error(i(349));o||Uo&127||vs(r,t,n)}return n}function vs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=B.updateQueue,t===null?(t=ls(),B.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ys(e,t,n,r){t.value=n,t.getSnapshot=r,xs(t)&&Ss(e)}function bs(e,t,n){return n(function(){xs(t)&&Ss(e)})}function xs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Gr(e,n)}catch{return!0}}function Ss(e){var t=ji(e,2);t!==null&&Pd(t,e,2)}function Cs(e){var t=ss();if(typeof e==`function`){var n=e;if(e=n(),qo){at(!0);try{n()}finally{at(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:e},t}function ws(e,t,n,r){return e.baseState=n,hs(e,V,typeof r==`function`?r:ps)}function Ts(e,t,n,r,a){if(pc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};D.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Es(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Es(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=D.T,o={};o.types=a===null?null:a.types,D.T=o;try{var s=n(i,r),c=D.S;c!==null&&c(o,s),Ds(e,t,s)}catch(n){ks(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),D.T=a}}else try{a=n(i,r),Ds(e,t,a)}catch(n){ks(e,t,n)}}function Ds(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Os(e,t,n)},function(n){return ks(e,t,n)}):Os(e,t,n)}function Os(e,t,n){t.status=`fulfilled`,t.value=n,As(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Es(e,n)))}function ks(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,As(t),t=t.next;while(t!==r)}e.action=null}function As(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function js(e,t){return t}function Ms(e,t){if(z){var n=K.formState;if(n!==null){e:{var r=B;if(z){if(R){t:{for(var i=R,a=sa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){R=lm(i.nextSibling),r=i.data===`F!`;break e}}la(r)}r=!1}r&&(t=n[0])}}return n=ss(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:js,lastRenderedState:t},n.queue=r,n=uc.bind(null,B,r),r.dispatch=n,r=Cs(!1),a=fc.bind(null,B,!1,r.queue),r=ss(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ts.bind(null,B,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ns(e){return Ps(cs(),V,e)}function Ps(e,t,n){if(t=hs(e,t,js)[0],e=ms(ps)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=us(t)}catch(e){throw e===Xa?Qa:e}else r=t;t=cs();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(B.flags|=2048,Ls(9,{destroy:void 0},Fs.bind(null,i,n),null)),[r,a,e]}function Fs(e,t){e.action=t}function Is(e){var t=cs(),n=V;if(n!==null)return Ps(t,n,e);cs(),t=t.memoizedState,n=cs();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ls(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=B.updateQueue,t===null&&(t=ls(),B.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Rs(){return cs().memoizedState}function zs(e,t,n,r){var i=ss();B.flags|=e,i.memoizedState=Ls(1|t,{destroy:void 0},n,r===void 0?null:r)}function Bs(e,t,n,r){var i=cs();r=r===void 0?null:r;var a=i.memoizedState.inst;V!==null&&r!==null&&$o(r,V.memoizedState.deps)?i.memoizedState=Ls(t,a,n,r):(B.flags|=e,i.memoizedState=Ls(1|t,a,n,r))}function Vs(e,t){zs(8390656,8,e,t)}function Hs(e,t){Bs(2048,8,e,t)}function Us(e){B.flags|=4;var t=B.updateQueue;if(t===null)t=ls(),B.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ws(e){var t=cs().memoizedState;return Us({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Gs(e,t){return Bs(4,2,e,t)}function Ks(e,t){return Bs(4,4,e,t)}function qs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Js(e,t,n){n=n==null?null:n.concat([e]),Bs(4,4,qs.bind(null,t,e),n)}function Ys(){}function Xs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&$o(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Zs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&$o(t,r[1]))return r[0];if(r=e(),qo){at(!0);try{e()}finally{at(!1)}}return n.memoizedState=[r,t],r}function Qs(e,t,n){return n===void 0||Uo&0x40000000&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),B.lanes|=e,sd|=e,n)}function $s(e,t,n,r){return Gr(n,t)?n:Do.current===null?!(Uo&106)||Uo&0x40000000&&!(J&261930)?(Fc=!0,e.memoizedState=n):(e=Md(),B.lanes|=e,sd|=e,t):(e=Qs(e,n,r),Gr(e,t)||(Fc=!0),e)}function ec(e,t,n,r,i){var a=O.p;O.p=a!==0&&8>a?a:8;var o=D.T,s={};s.types=o===null?null:o.types,D.T=s,fc(e,!1,t,n);try{var c=i(),l=D.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?dc(e,t,Wa(c,r),jd(e)):dc(e,t,r,jd(e))}catch(n){dc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{O.p=a,o!==null&&s.types!==null&&(o.types=s.types),D.T=o}}function tc(){}function nc(e,t,n,r){if(e.tag!==5)throw Error(i(476));ec(e,rc(e).queue,t,we,n===null?tc:function(){return ic(e),n(r)})}function rc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:we,baseState:we,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:we},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ic(e){var t=rc(e);t.next===null&&(t=e.alternate.memoizedState),dc(e,t.next.queue,{},jd())}function ac(){return Ea(sh)}function oc(){return cs().memoizedState}function sc(){return cs().memoizedState}function cc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=vo(n);var r=yo(t,e,n);r!==null&&(Pd(r,t,n),bo(r,t,n)),t={cache:Na()},e.payload=t;return}t=t.return}}function lc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},pc(e)?mc(t,n):(n=Ai(e,t,n,r),n!==null&&(Pd(n,e,r),hc(n,t,r)))}function uc(e,t,n){dc(e,t,n,jd())}function dc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(pc(e))mc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Gr(s,o))return ki(e,t,i,0),K===null&&Oi(),!1}catch{}if(n=Ai(e,t,i,r),n!==null)return Pd(n,e,r),hc(n,t,r),!0}return!1}function fc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},pc(e)){if(t)throw Error(i(479))}else t=Ai(e,n,r,2),t!==null&&Pd(t,e,2)}function pc(e){var t=e.alternate;return e===B||t!==null&&t===B}function mc(e,t){Ko=Go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function hc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,St(e,n)}}var gc={readContext:Ea,use:ds,useCallback:Qo,useContext:Qo,useEffect:Qo,useImperativeHandle:Qo,useLayoutEffect:Qo,useInsertionEffect:Qo,useMemo:Qo,useReducer:Qo,useRef:Qo,useState:Qo,useDebugValue:Qo,useDeferredValue:Qo,useTransition:Qo,useSyncExternalStore:Qo,useId:Qo,useHostTransitionStatus:Qo,useFormState:Qo,useActionState:Qo,useOptimistic:Qo,useMemoCache:Qo,useCacheRefresh:Qo,useEffectEvent:Qo},_c={readContext:Ea,use:ds,useCallback:function(e,t){return ss().memoizedState=[e,t===void 0?null:t],e},useContext:Ea,useEffect:Vs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),zs(4194308,4,qs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zs(4194308,4,e,t)},useInsertionEffect:function(e,t){zs(4,2,e,t)},useMemo:function(e,t){var n=ss();t=t===void 0?null:t;var r=e();if(qo){at(!0);try{e()}finally{at(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ss();if(n!==void 0){var i=n(t);if(qo){at(!0);try{n(t)}finally{at(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=lc.bind(null,B,e),[r.memoizedState,e]},useRef:function(e){var t=ss();return e={current:e},t.memoizedState=e},useState:function(e){e=Cs(e);var t=e.queue,n=uc.bind(null,B,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ys,useDeferredValue:function(e,t){return Qs(ss(),e,t)},useTransition:function(){var e=Cs(!1);return e=ec.bind(null,B,e.queue,!0,!1),ss().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=B,a=ss();if(z){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||vs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Vs(bs.bind(null,r,o,e),[e]),r.flags|=2048,Ls(9,{destroy:void 0},ys.bind(null,r,o,n,t),null),n},useId:function(){var e=ss(),t=K.identifierPrefix;if(z){var n=$i,r=Qi;n=(r&~(1<<32-j(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Jo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Zo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ac,useFormState:Ms,useActionState:Ms,useOptimistic:function(e){var t=ss();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=fc.bind(null,B,!0,n),n.dispatch=t,[e,t]},useMemoCache:fs,useCacheRefresh:function(){return ss().memoizedState=cc.bind(null,B)},useEffectEvent:function(e){var t=ss(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},vc={readContext:Ea,use:ds,useCallback:Xs,useContext:Ea,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:ms,useRef:Rs,useState:function(){return ms(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){return $s(cs(),V.memoizedState,e,t)},useTransition:function(){var e=ms(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Ns,useActionState:Ns,useOptimistic:function(e,t){return ws(cs(),V,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws},yc={readContext:Ea,use:ds,useCallback:Xs,useContext:Ea,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:gs,useRef:Rs,useState:function(){return gs(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){var n=cs();return V===null?Qs(n,e,t):$s(n,V.memoizedState,e,t)},useTransition:function(){var e=gs(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Is,useActionState:Is,useOptimistic:function(e,t){var n=cs();return V===null?(n.baseState=e,[e,n.queue.dispatch]):ws(n,V,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws};function bc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:T({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=vo(r);i.payload=t,n!=null&&(i.callback=n),t=yo(e,i,r),t!==null&&(Pd(t,e,r),bo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=vo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=yo(e,i,r),t!==null&&(Pd(t,e,r),bo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=vo(n);r.tag=2,t!=null&&(r.callback=t),t=yo(e,r,n),t!==null&&(Pd(t,e,n),bo(t,e,n))}};function Sc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Kr(n,r)||!Kr(i,a):!0}function Cc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&xc.enqueueReplaceState(t,t.state,null)}function wc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=T({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Tc(e){wi(e)}function Ec(e){console.error(e)}function Dc(e){wi(e)}function Oc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function kc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){return n=vo(n),n.tag=3,n.payload={element:null},n.callback=function(){Oc(e,t)},n}function jc(e){return e=vo(e),e.tag=3,e}function Mc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){kc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){kc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Nc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ca(t,n,a,!0),n=Mo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return No===null?Kd():n.alternate===null&&od===0&&(od=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===$a?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===$a?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(z)return t=Mo.current,t===null?(r!==ca&&(t=Error(i(423),{cause:r}),ha(Gi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Gi(r,n),a=Ac(e.stateNode,r,a),xo(e,a),od!==4&&(od=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ca&&(e=Error(i(422),{cause:r}),ha(Gi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Gi(o,n),fd===null?fd=[o]:fd.push(o),od!==4&&(od=2),t===null)return!0;r=Gi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Ac(n.stateNode,r,e),xo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=jc(a),Mc(a,e,n,r),xo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Pc=Error(i(461)),Fc=!1;function Ic(e,t,n,r){t.child=e===null?mo(t,null,n,r):po(t,e.child,n,r)}function Lc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ta(t),r=es(e,t,n,o,a,i),s=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(z&&s&&na(t),t.flags|=1,Ic(e,t,r,i),t.child)}function Rc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Ii(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,zc(e,t,a,r,i)):(e=zi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!fl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Kr:n,n(o,r)&&e.ref===t.ref)return dl(e,t,i)}return t.flags|=1,e=Li(a,r),e.ref=t.ref,e.return=t,t.child=e}function zc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Kr(a,r)&&e.ref===t.ref){if(Fc=!1,t.pendingProps=r=a,fl(e,i))e.flags&131072&&(Fc=!0);else return t.lanes=e.lanes,dl(e,t,i)}}return qc(e,t,n,r,i)}function Bc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Hc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ja(t,a===null?null:a.cachePool),a===null?Ao():ko(t,a),Io(t);else return r=t.lanes=536870912,Hc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ja(t,null),Ao(),Lo()):(Ja(t,a.cachePool),ko(t,a),Lo(),t.memoizedState=null);return Ic(e,t,i,n),t.child}function Vc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hc(e,t,n,r,i){var a=qa();return a=a===null?null:{parent:Ma._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ja(t,null),Ao(),Io(t),e!==null&&Ca(e,t,r,!0),t.childLanes=i,null}function Uc(e,t){return t=nl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wc(e,t,n){return po(t,e.child,null,n),e=Uc(t,t.pendingProps),e.flags|=2,Ro(t),t.memoizedState=null,e}function Gc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(z){if(r.mode===`hidden`)return e=Uc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vc(null,e);if(Fo(t),(e=R)?(e=am(e,sa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Zi===null?null:{id:Qi,overflow:$i},retryLane:536870912,hydrationErrors:null},n=Hi(e),n.return=t,t.child=n,aa=t,R=null)):e=null,e===null)throw la(t);return t.lanes=536870912,null}return Uc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Fo(t),a){if(t.flags&256)t.flags&=-257,t=Wc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Fc||Ca(e,t,n,!1),a=(n&e.childLanes)!==0,Fc||a){if(Do.current===null){if(r=K,r!==null&&(s=Ct(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ji(e,s),Pd(r,e,s),Pc;Kd()}t=Wc(e,t,n)}else e=o.treeContext,R=lm(s.nextSibling),aa=t,z=!0,oa=null,sa=!1,e!==null&&ia(t,e),t=Uc(t,r),t.flags|=0x8001000;return t}return e=Li(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Kc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function qc(e,t,n,r,i){return Ta(t),n=es(e,t,n,r,void 0,i),r=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(z&&r&&na(t),t.flags|=1,Ic(e,t,n,i),t.child)}function Jc(e,t,n,r,i,a){return Ta(t),t.updateQueue=null,n=ns(t,r,n,i),ts(e),r=is(),e!==null&&!Fc?(as(e,t,a),dl(e,t,a)):(z&&r&&na(t),t.flags|=1,Ic(e,t,n,a),t.child)}function Yc(e,t,n,r,i){if(Ta(t),t.stateNode===null){var a=Ni,o=n.contextType;typeof o==`object`&&o&&(a=Ea(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=xc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},go(t),o=n.contextType,a.context=typeof o==`object`&&o?Ea(o):Ni,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(bc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&xc.enqueueReplaceState(a,a.state,null),wo(t,r,a,i),Co(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=wc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Ni,typeof u==`object`&&u&&(o=Ea(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Cc(t,a,r,o),ho=!1;var f=t.memoizedState;a.state=f,wo(t,r,a,i),Co(),l=t.memoizedState,s||f!==l||ho?(typeof d==`function`&&(bc(t,n,d,r),l=t.memoizedState),(c=ho||Sc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,_o(e,t),o=t.memoizedProps,u=wc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Ni,typeof l==`object`&&l&&(c=Ea(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Cc(t,a,r,c),ho=!1,f=t.memoizedState,a.state=f,wo(t,r,a,i),Co();var p=t.memoizedState;o!==d||f!==p||ho||e!==null&&e.dependencies!==null&&wa(e.dependencies)?(typeof s==`function`&&(bc(t,n,s,r),p=t.memoizedState),(u=ho||Sc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&wa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Kc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=po(t,e.child,null,i),t.child=po(t,null,n,i)):Ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=dl(e,t,i),e}function Xc(e,t,n,r){return pa(),t.flags|=256,Ic(e,t,n,r),t.child}var Zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qc(e){return{baseLanes:e,cachePool:Ya()}}function $c(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function el(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(zo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(z){if(i?Po(t):Lo(),(e=R)?(e=am(e,sa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Zi===null?null:{id:Qi,overflow:$i},retryLane:536870912,hydrationErrors:null},n=Hi(e),n.return=t,t.child=n,aa=t,R=null)):e=null,e===null)throw la(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Lo(),i=t.mode,a=nl({mode:`hidden`,children:a},i),r=Bi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Qc(n),r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(null,r)):(Po(t),tl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return il(e,t,a,o,r,c,s,n)}return i?(Lo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Li(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=Bi(i,a,n,null),i.flags|=2):i=Li(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Vc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Qc(n):(a=i.cachePool,a===null?a=Ya():(s=Ma._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(e.child,r)):(Po(t),n=e.child,e=n.sibling,n=Li(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function tl(e,t){return t=nl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function nl(e,t){return e=Fi(22,e,null,t),e.lanes=0,e}function rl(e,t,n){return po(t,e.child,null,n),e=tl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function il(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Po(t),t.flags&=-257,rl(e,t,c)):t.memoizedState===null?(Lo(),o=a.fallback,s=t.mode,a=nl({mode:`visible`,children:a.children},s),o=Bi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,po(t,e.child,null,c),a=t.child,a.memoizedState=Qc(c),a.childLanes=$c(e,r,c),t.memoizedState=Zc,Vc(null,a)):(Lo(),t.child=e.child,t.flags|=128,null);if(Po(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,ha({value:a,source:null,stack:null})),rl(e,t,c)}if(Fc||Ca(e,t,c,!1),r=(c&e.childLanes)!==0,Fc||r){if(Do.current!==null)return rl(e,t,c);if(r=K,r!==null&&(a=Ct(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,ji(e,a),Pd(r,e,a),Pc;return om(o)||Kd(),rl(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,R=lm(o.nextSibling),aa=t,z=!0,oa=null,sa=!1,e!==null&&ia(t,e),t=tl(t,a.children),t.flags|=0x8001000,t)}function al(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),xa(e.return,t,n)}function ol(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ho(n)===null&&(t=e),e=e.sibling}return t}function sl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function cl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ll(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=zo.current;if(t.flags&128)return Bo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Bo(t,o),i===`backwards`&&e!==null?(cl(e),Ic(e,t,r,n),cl(e)):Ic(e,t,r,n),r=z?Yi:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&al(e,n,t);else if(e.tag===19)al(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,cl(t)),sl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ho(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}sl(t,!0,n,null,a,r);break;case`together`:sl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),sl(t,!1,i,n,a,r)}return t.child}function ul(e,t,n){var r=t.pendingProps;return ya(t,t.type,r.value),Ic(e,t,r.children,n),t.child}function dl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Ca(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Li(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Li(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function fl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&wa(e)))}function pl(e,t,n){switch(t.tag){case 3:Ne(t,t.stateNode.containerInfo),ya(t,Ma,e.memoizedState.cache),pa();break;case 27:case 5:Fe(t);break;case 4:Ne(t,t.stateNode.containerInfo);break;case 10:ya(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Fo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Po(t),t.flags|=128,null;r=Ca(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?el(e,t,n):(Po(t),e=dl(e,t,n),e===null?null:e.sibling)}Po(t);break;case 19:if(t.flags&128)return ll(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Ca(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ll(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Bo(t,zo.current),r)break;return null;case 22:return t.lanes=0,Bc(e,t,n,t.pendingProps);case 24:ya(t,Ma,e.memoizedState.cache)}return dl(e,t,n)}function ml(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Fc=!0;else{if(!fl(e,n)&&!(t.flags&128))return Fc=!1,pl(e,t,n);Fc=!!(e.flags&131072)}}else Fc=!1,z&&t.flags&1048576&&ta(t,Yi,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=no(t.elementType),t.type=e,typeof e==`function`)Ii(e)?(r=wc(e,r),t.tag=1,t=Yc(null,t,e,r,n)):(t.tag=0,t=qc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ue){t.tag=11,t=Lc(null,t,e,r,n);break e}if(a===pe){t.tag=14,t=Rc(null,t,e,r,n);break e}if(a===le){t.tag=10,t.type=e,t=ul(null,t,n);break e}}throw t=Se(e)||e,Error(i(306,t,``))}}return t;case 0:return qc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=wc(r,t.pendingProps),Yc(e,t,r,a,n);case 3:e:{if(Ne(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,_o(e,t),wo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ya(t,Ma,r),r!==o.cache&&Sa(t,[Ma],n,!0),Co(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Xc(e,t,r,n);break e}if(r!==a){a=Gi(Error(i(424)),t),ha(a),t=Xc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,R=lm(e.firstChild),aa=t,z=!0,oa=null,sa=!0,n=mo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(pa(),r===a){t=dl(e,t,n);break e}Ic(e,t,r,n)}t=t.child}return t;case 26:return Kc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:z||(t.stateNode=fp(t.type,t.pendingProps,je.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Fe(t),e===null&&z&&(r=t.stateNode=hm(t.type,t.pendingProps,je.current),aa=t,sa=!0,a=R,Sp(t.type)?(um=a,R=lm(r.firstChild)):R=a),Ic(e,t,t.pendingProps.children,n),Kc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&z&&((a=r=R)&&(r=rm(r,t.type,t.pendingProps,sa),r===null?a=!1:(t.stateNode=r,aa=t,R=lm(r.firstChild),sa=!1,a=!0)),a||la(t)),Fe(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=es(e,t,rs,null,null,n),sh._currentValue=a),Kc(e,t),Ic(e,t,r,n),t.child;case 6:return e===null&&z&&((e=n=R)&&(n=im(n,t.pendingProps,sa),n===null?e=!1:(t.stateNode=n,aa=t,R=null,e=!0)),e||la(t)),null;case 13:return el(e,t,n);case 4:return Ne(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=po(t,null,r,n):Ic(e,t,r,n),t.child;case 11:return Lc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Kc(e,t),Ic(e,t,r,n),t.child;case 8:case 12:return Ic(e,t,t.pendingProps.children,n),t.child;case 10:return ul(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Ta(t),a=Ea(a),r=r(a),t.flags|=1,Ic(e,t,r,n),t.child;case 14:return Rc(e,t,t.type,t.pendingProps,n);case 15:return zc(e,t,t.type,t.pendingProps,n);case 19:return ll(e,t,n);case 31:return Gc(e,t,n);case 22:return Bc(e,t,n,t.pendingProps);case 24:return Ta(t),r=Ea(Ma),e===null?(a=qa(),a===null&&(a=K,o=Na(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},go(t),ya(t,Ma,a)):((e.lanes&n)!==0&&(_o(e,t),wo(t,null,null,n),Co()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ya(t,Ma,r),r!==a.cache&&Sa(t,[Ma],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ya(t,Ma,r))),Ic(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:z&&na(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Kc(e,t),Ic(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function hl(e){e.flags|=4}function gl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw ro=$a,Za}}else e.flags&=-16777217}function _l(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw ro=$a,Za}}function vl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:_t(),e.lanes|=t,dd|=t)}function yl(e,t){if(!z)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bl(e,t,n){var r=t.pendingProps;switch(ra(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ba(Ma),Pe(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(fa(t)?hl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ma())),H(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(hl(t),o===null?(H(t),gl(t,a,null,r,n)):(H(t),_l(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(hl(t),H(t),_l(t,o)):(e=e.memoizedProps,e!==r&&hl(t),H(t),gl(t,a,e,r,n)),null;case 27:if(Ie(t),n=je.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}e=ke.current,fa(t)?ua(t,e):(e=hm(a,r,n),t.stateNode=e,hl(t))}return H(t),t.subtreeFlags&=-33554433,null;case 5:if(Ie(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}if(o=ke.current,fa(t))ua(t,o);else{var s=lp(je.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[kt]=t,o[At]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&hl(t)}}return H(t),t.subtreeFlags&=-33554433,gl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=je.current,fa(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=aa,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[kt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||la(t,!0)}else e=lp(e).createTextNode(r),e[kt]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=fa(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[kt]=t}else pa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=ma(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ro(t),t):(Ro(t),null);if(t.flags&128)throw Error(i(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=fa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[kt]=t}else pa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),a=!1}else a=ma(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Ro(t),t):(Ro(t),null)}return Ro(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),vl(t,t.updateQueue),H(t),null);case 4:return Pe(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,H(t),null;case 10:return ba(t.type),H(t),null;case 19:if(Vo(t),r=t.memoizedState,r===null)return H(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)yl(r,!1);else{if(od!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Ho(e),o!==null){for(t.flags|=128,yl(r,!1),e=o.updateQueue,t.updateQueue=e,vl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Ri(n,e),n=n.sibling;return Bo(t,zo.current&1|2),z&&ea(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ye()>_d&&(t.flags|=128,a=!0,yl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Ho(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,vl(t,e),yl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!z)return H(t),null}else 2*Ye()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,yl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ye(),e.sibling=null,o=zo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||z?Bo(t,o):(n=o,k(Mo,t),k(zo,n),No===null&&(No=t)),z&&ea(t,r.treeForkCount),e}return H(t),null;case 22:case 23:return Ro(t),jo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&vl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&Oe(Ka),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ba(Ma),H(t),null;case 25:return null;case 30:return t.flags|=33554432,H(t),null}throw Error(i(156,t.tag))}function xl(e,t){switch(ra(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ba(Ma),Pe(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Ie(t),null;case 31:if(t.memoizedState!==null){if(Ro(t),t.alternate===null)throw Error(i(340));pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ro(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Vo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Pe(),null;case 10:return ba(t.type),null;case 22:case 23:return Ro(t),jo(),e!==null&&Oe(Ka),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ba(Ma),null;default:return null}}function Sl(e,t){switch(ra(t),t.tag){case 3:ba(Ma),Pe();break;case 26:case 27:case 5:Ie(t);break;case 4:Pe();break;case 31:t.memoizedState!==null&&Ro(t);break;case 13:Ro(t);break;case 19:Vo(t);break;case 10:ba(t.type);break;case 22:case 23:Ro(t),jo(),e!==null&&Oe(Ka);break;case 24:ba(Ma)}}function Cl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function wl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Tl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Eo(t,n)}catch(t){Z(e,e.return,t)}}}function El(e,t,n){n.props=wc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=xi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Ol(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function kl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Al(e){for(var t=e.return;t!==null&&(Nl(t)&&em(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function jl(e){for(var t=e.return;t!==null&&(Nl(t)&&tm(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function Ml(e){return e.tag===5||e.tag===3||e.tag===27}function Nl(e){return e&&e.tag===7&&e.stateNode!==null}function Pl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Fl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[At]=t}catch(t){Z(e,e.return,t)}}function Il(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Ll(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Il(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Tn)),kl(e,r),M=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Rl(e,t,n,r),e=e.sibling;e!==null;)Rl(e,t,n,r),e=e.sibling}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),kl(e,r),M=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[kt]=e,t[At]=n}catch(t){Z(e,e.return,t)}}var Vl=!1,Hl=null;function Ul(e){(e.tag===30||e.subtreeFlags&33554432)&&(Vl=!0)}var Wl=null;function Gl(){var e=Wl;return Wl=null,e}var Kl=0;function ql(e,t,n,r,i){return Kl=0,Jl(e.child,t,n,r,i)}function Jl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Vl=!0,Tp(o,Kl===0?t:t+`_`+Kl,n),Kl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Jl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Yl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Yl(e.child,t),e=e.sibling}function Xl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=Ci(t.default,t.share),t!==`none`&&(ql(e,n,t,null,!1)||Yl(e.child,!1))}e=e.sibling}}function Zl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=xi(r,n),a=Ci(r.default,n.paired?r.share:r.enter);a===`none`?Xl(e):ql(e,i,a,null,!1)?(Xl(e),n.paired||t||Nd(e,r.onEnter)):Yl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e,t),e=e.sibling;else Xl(e)}function Ql(e){if(Hl!==null&&Hl.size!==0){var t=Hl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=Ci(n.default,n.share);if(a!==`none`&&(ql(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Yl(e.child,!1)),t.delete(r),t.size===0)break}}}Ql(e)}e=e.sibling}}}function $l(e){if(e.tag===30){var t=e.memoizedProps,n=xi(t,e.stateNode),r=Hl===null?void 0:Hl.get(n),i=Ci(t.default,r===void 0?t.exit:t.share);i!==`none`&&(ql(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Hl.delete(n),Nd(e,t.onShare)):Yl(e.child,!1)),Hl!==null&&Ql(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e),e=e.sibling;else Hl!==null&&Ql(e)}function eu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=xi(t,e.stateNode);t=Ci(t.default,t.update),e.flags&=-5,t!==`none`&&ql(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&eu(e);e=e.sibling}}function tu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Yl(e.child,!1))}tu(e)}e=e.sibling}}function nu(e){if(e.tag===30)e.stateNode.paired=null,Yl(e.child,!1),tu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nu(e),e=e.sibling;else tu(e)}function ru(e){for(e=e.child;e!==null;)e.tag===30?Yl(e.child,!1):e.subtreeFlags&33554432&&ru(e),e=e.sibling}function iu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Kl<a.length){var l=a[Kl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Kl===0?n:n+`_`+Kl,i),s&&e.flags&4||(Wl===null&&(Wl=[]),Wl.push(c,Kl===0?r:r+`_`+Kl,t.memoizedProps)),Kl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:iu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function au(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=xi(n,r),a=Ci(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Kl=0,i=iu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&au(e,t);e=e.sibling}}var ou=!1,U=!1,su=!1,cu=!1,lu=typeof WeakSet==`function`?WeakSet:Set,uu=null,du=!1,fu=!1,pu=!1,mu=!1;function hu(e,t,n){if(e=e.containerInfo,sp=gh,e=Zr(e),Qr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,uu=t,t=n?9270:1024;uu!==null;){if(e=uu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&$l(r[a]);if(e.alternate===null&&e.flags&2)n&&Ul(e),gu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&$l(r),gu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Ul(e),gu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,uu=r):(n&&eu(e),gu(n))}}Hl=null}function gu(e){for(;uu!==null;){var t=uu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=wc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=xi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=Ci(a.default,a.update),a!==`none`&&ql(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,uu=r;break}uu=t.return}}function _u(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Iu(e,n),r&4&&Cl(5,n);break;case 1:if(Iu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=wc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Tl(n),r&512&&Dl(n,n.return);break;case 3:if(Iu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Eo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Bl(n);case 26:case 5:Iu(e,n),t===null&&r&4&&Pl(n),r&512&&Dl(n,n.return);break;case 12:Iu(e,n);break;case 31:Iu(e,n),r&4&&Tu(e,n);break;case 13:Iu(e,n),r&4&&Eu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ou,!r){var a=t!==null&&t.memoizedState!==null||U;t=ou,i=U,ou=r,(U=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Ru(e,n,r)):Iu(e,n),ou=t,U=i}break;case 30:Iu(e,n),r&512&&Dl(n,n.return);break;case 7:r&512&&Dl(n,n.return);default:Iu(e,n)}}function vu(e,t){for(e=e.child;e!==null;)yu(e,t),e=e.sibling}function yu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}bu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,M=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&vu(e,t);break;default:vu(e,t)}}function bu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:yu(n,r);break e;case 22:n.memoizedState===null&&bu(n,r);break e;default:bu(n,r)}}e=e.sibling}}function xu(e){var t=e.alternate;t!==null&&(e.alternate=null,xu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Rt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,Su=!1;function Cu(e,t,n){for(n=n.child;n!==null;)wu(e,t,n),n=n.sibling}function wu(e,t,n){if(A&&typeof A.onCommitFiberUnmount==`function`)try{A.onCommitFiberUnmount(it,n)}catch{}switch(n.tag){case 26:U||Ol(n,t),Cu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!U&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Ol(n,t),jl(n);var r=W,i=Su;Sp(n.type)&&(W=n.stateNode,Su=!1),Cu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),W=r,Su=i;break;case 5:U||Ol(n,t),jl(n);case 6:if(n.tag===6&&jl(n),r=W,i=Su,W=null,Cu(e,t,n),W=r,Su=i,W!==null){if(Su)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode),M=!0}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode),M=!0}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(Su?(e=W,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(W,n.stateNode));break;case 4:r=W,i=Su,W=n.stateNode.containerInfo,Su=!0,Cu(e,t,n),W=r,Su=i;break;case 0:case 11:case 14:case 15:wl(2,n,t),U||wl(4,n,t),Cu(e,t,n);break;case 1:U||(Ol(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&El(n,t,r)),Cu(e,t,n);break;case 21:Cu(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,Cu(e,t,n),U=r;break;case 30:Ol(n,t),Cu(e,t,n);break;case 7:U||Ol(n,t),Cu(e,t,n);break;default:Cu(e,t,n)}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Du(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new lu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new lu),t;default:throw Error(i(435,e.tag))}}function Ou(e,t){var n=Du(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function ku(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){W=l.stateNode,Su=!1;break e}break;case 5:W=l.stateNode,Su=!1;break e;case 3:case 4:W=l.stateNode.containerInfo,Su=!0;break e}l=l.return}if(W===null)throw Error(i(160));wu(s,c,o),W=null,Su=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ju(t,e,n),t=t.sibling}var Au=null;function ju(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}ku(t,e,n),Mu(e),a&4&&(wl(3,e,e.return),Cl(3,e),wl(5,e,e.return));break;case 1:ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),a&64&&ou&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Au,ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ou)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[It]||r[kt]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[kt]=e,Ut(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[kt]=e,Ut(r),t=r}e.stateNode=t}}else ou||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Fl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||U||t.parentNode.removeChild(t)):a.count--,n===null?ou||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),r!==null&&a&4&&Fl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=su,su=!1,ku(t,e,n),su=o,Mu(e),a&512&&(U||r===null||Ol(r,r.return)),e.flags&32){t=e.stateNode;try{_n(t,``),M=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Fl(e,t,r===null?t:r.memoizedProps)),a&1024&&(cu=!0);break;case 6:if(ku(t,e,n),Mu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,M=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(M=!1,Wm=null,o=Au,Au=bm(t.containerInfo),ku(t,e,n),Au=o,Mu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}cu&&(cu=!1,Nu(e)),M=!1;break;case 4:a=su,su=ou,r=$t(),o=Au,Au=bm(e.stateNode.containerInfo),ku(t,e,n),Mu(e),Au=o,M&&fu&&(pu=!0),M=r,su=a;break;case 12:ku(t,e,n),Mu(e);break;case 31:ku(t,e,n),Mu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 13:ku(t,e,n),Mu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Ye()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=ou,l=U,u=su;ou=c||o,su=u||o,U=l||s,ku(t,e,n),U=l,su=u,ou=c,Mu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||ou||U||(t=s||U,n=ou,r=U,ou=o||ou,U=t,Lu(e,2),ou=n,U=r),!o&&su||vu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ou(e,n))));break;case 19:ku(t,e,n),Mu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 30:a&512&&(U||r===null||Ol(r,r.return)),a=$t(),o=fu,s=(n&335544064)===n,c=e.memoizedProps,fu=s&&Ci(c.default,c.update)!==`none`,ku(t,e,n),Mu(e),s&&r!==null&&M&&(e.flags|=4),fu=o,M=a;break;case 21:break;case 7:a&512&&(U||r===null||Ol(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ku(t,e,n),Mu(e)}}function Mu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Il(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Nl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Ml(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;zl(e,Ll(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(_n(l,``),n.flags&=-33),zl(e,Ll(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Rl(e,Ll(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Nu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Nu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Pu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Fu(t,e),t=t.sibling;else au(t,!1)}function Fu(e,t){var n=e.alternate;if(n===null)Zl(e,!1);else switch(e.tag){case 3:if(mu=du=!1,Gl(),Pu(t,e),!du&&!pu){if(e=Wl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),mu=!0}Wl=null;break;case 5:Pu(t,e);break;case 4:r=du,du=!1,Pu(t,e),du&&(pu=!0),du=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Pu(t,e):Zl(e,!1));break;case 30:r=du,i=Gl(),du=!1,Pu(t,e),du&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=xi(a,o),o=xi(n.memoizedProps,o);var s=Ci(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Kl=0,t=iu(e,n,t,o,s,a,!0),Kl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Wl=i):i!==null&&(i.push.apply(i,Wl),Wl=i),du=e.flags&32?!0:r;break;default:Pu(t,e)}}function Iu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_u(e,t.alternate,t),t=t.sibling}function Lu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:wl(4,n,n.return),Lu(n,r);break;case 1:Ol(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&El(n,n.return,i),Lu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Ol(n,n.return),n.tag!==5&&n.tag!==27||jl(n),Lu(n,r);break;case 6:jl(n);break;case 26:Ol(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||U||i.parentNode.removeChild(i),Lu(n,r);break;case 22:n.memoizedState===null&&Lu(n,r);break;case 30:Ol(n,n.return),Lu(n,r);break;case 7:Ol(n,n.return);default:Lu(n,r)}e=e.sibling}}function Ru(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Ru(i,a,n),Cl(4,a);break;case 1:if(Ru(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)To(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Tl(a),Dl(a,a.return);break;case 27:n&2&&Bl(a);case 5:a.tag!==5&&a.tag!==27||Al(a),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 6:Al(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ou||Km(bm(c.ownerDocument),a.type,c),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 12:Ru(i,a,n);break;case 31:Ru(i,a,n),s&&o&4&&Tu(i,a);break;case 13:Ru(i,a,n),s&&o&4&&Eu(i,a);break;case 22:a.memoizedState===null&&Ru(i,a,n),Dl(a,a.return);break;case 30:Ru(i,a,n),Dl(a,a.return);break;case 7:Dl(a,a.return);default:Ru(i,a,n)}t=t.sibling}}function zu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Pa(n))}function Bu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Pa(e))}function Vu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Hu(e,t,n,r),t=t.sibling;else i&&ru(t)}function Hu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&nu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Vu(e,t,n,r),a&2048&&Cl(9,t);break;case 1:Vu(e,t,n,r);break;case 3:Vu(e,t,n,r),i&&mu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Pa(a)));break;case 12:if(a&2048){Vu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Vu(e,t,n,r);break;case 31:case 13:Vu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&nu(t),o._visibility&2?Vu(e,t,n,r):(o._visibility|=2,Uu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&nu(s),o._visibility&2?Vu(e,t,n,r):Wu(e,t)),a&2048&&zu(s,t);break;case 24:Vu(e,t,n,r),a&2048&&Bu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Yl(a.child,!0),Yl(t.child,!0))),Vu(e,t,n,r);break;default:Vu(e,t,n,r)}}function Uu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Uu(a,o,s,c,i),Cl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Uu(a,o,s,c,i)):u._visibility&2?Uu(a,o,s,c,i):Wu(a,o),i&&l&2048&&zu(o.alternate,o);break;case 24:Uu(a,o,s,c,i),i&&l&2048&&Bu(o.alternate,o);break;default:Uu(a,o,s,c,i)}t=t.sibling}}function Wu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Wu(n,r),i&2048&&zu(r.alternate,r);break;case 24:Wu(n,r),i&2048&&Bu(r.alternate,r);break;default:Wu(n,r)}t=t.sibling}}var Gu=8192;function Ku(e,t,n){if(e.subtreeFlags&Gu)for(e=e.child;e!==null;)qu(e,t,n),e=e.sibling}function qu(e,t,n){switch(e.tag){case 26:Ku(e,t,n),e.flags&Gu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Au,e.memoizedState,e.memoizedProps));break;case 5:Ku(e,t,n),e.flags&Gu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Au;Au=bm(e.stateNode.containerInfo),Ku(e,t,n),Au=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Gu,Gu=16777216,Ku(e,t,n),Gu=r):Ku(e,t,n));break;case 30:if((e.flags&Gu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Hl===null&&(Hl=new Map),Hl.set(r,i)}Ku(e,t,n);break;default:Ku(e,t,n)}}function Ju(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Yu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xu(e),e=e.sibling}function Xu(e){switch(e.tag){case 0:case 11:case 15:Yu(e),e.flags&2048&&wl(9,e,e.return);break;case 3:case 12:Yu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Zu(e)):Yu(e);break;default:Yu(e)}}function Zu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:wl(8,t,t.return),Zu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Zu(t));break;default:Zu(t)}e=e.sibling}}function Qu(e,t){for(;uu!==null;){var n=uu;switch(n.tag){case 0:case 11:case 15:wl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Pa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,uu=r;else for(n=e;uu!==null;){r=uu;var i=r.sibling,a=r.return;if(xu(r),r===n){uu=null;break}if(i!==null){i.return=a,uu=i;break}uu=a}}}var $u={getCacheForType:function(e){var t=Ea(Ma),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ea(Ma).controller.signal}},ed=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,td=null,nd=!1,rd=!1,id=!1,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return G&2&&J!==0?J&-J:D.T===null?Et():Pf()}function Md(){if(ud===0){if(!(J&536870912)||z){var e=ut;ut<<=1,!(ut&3932160)&&(ut=262144),ud=e}else ud=536870912}return e=Mo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(xi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,J,ud,!1)),yt(e,n),G&2&&e===K||(e===K&&(!(G&2)&&(cd|=n),od===4&&Rd(e,J,ud,!1)),Ef(e))}function Fd(e,t,n){if(G&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||mt(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){rd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(id&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break e}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!nd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-Ye(),10<a)){if(Rd(r,t,ud,!nd),pt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,nd,o,`Throttled`,-0,0),a);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,nd,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Tn},Hl=null,qu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Ye():(a&4194048)===a?gd-Ye():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Gr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=ht(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-j(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&xt(e,n,t)}function zd(){return G&6?!0:(Df(0,!1),!1)}function Bd(){if(q!==null){if(Y===0)var e=q.return;else e=q,va=_a=null,os(e),oo=null,so=0,e=q;for(;e!==null;)Sl(e.alternate,e),e=e.return;q=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),K=e,q=n=Li(e.current,null),J=t,Y=0,td=null,nd=!1,rd=mt(e,t),id=!1,dd=ud=ld=cd=sd=od=0,pd=fd=null,md=!1,ad=ht(e,t),Oi(),n}function Hd(e,t){B=null,D.H=gc,t===Xa||t===Qa?(t=io(),Y=3):t===Za?(t=io(),Y=4):Y=t===Pc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,td=t,q===null&&(od=1,Oc(e,Gi(t,e.current)))}function Ud(){var e=Mo.current;return e===null?!0:(J&4194048)===J?No===null:(J&62914560)===J||J&536870912?e===No:!1}function Wd(){var e=D.H;return D.H=gc,e===null?gc:e}function Gd(){var e=D.A;return D.A=$u,e}function Kd(){od=4,nd||(J&4194048)!==J&&Mo.current!==null||(rd=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||K===null||Rd(K,J,ud,!1)}function qd(e,t,n){var r=G;G|=2;var i=Wd(),a=Gd();(K!==e||J!==t)&&(vd=null,Vd(e,t)),t=!1;var o=od;e:do try{if(Y!==0&&q!==null){var s=q,c=td;switch(Y){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Mo.current===null&&(t=!0);var l=Y;if(Y=0,td=null,$d(e,s,c,l),n&&rd){o=0;break e}break;default:l=Y,Y=0,td=null,$d(e,s,c,l)}}Jd(),o=od;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,va=_a=null,G=r,D.H=i,D.A=a,q===null&&(K=null,J=0,Oi()),o}function Jd(){for(;q!==null;)Zd(q)}function Yd(e,t){var n=G;G|=2;var r=Wd(),a=Gd();K!==e||J!==t?(vd=null,_d=Ye()+500,Vd(e,t)):rd=mt(e,t);e:do try{if(Y!==0&&q!==null){t=q;var o=td;t:switch(Y){case 1:Y=0,td=null,$d(e,t,o,1);break;case 2:case 9:if(eo(o)){Y=0,td=null,Qd(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),Ef(e)},o.then(t,t);break e;case 3:Y=7;break e;case 4:Y=5;break e;case 7:eo(o)?(Y=0,td=null,Qd(t)):(Y=0,td=null,$d(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Ym(s):c.stateNode.complete){Y=0,td=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,ef(u))}break t}}Y=0,td=null,$d(e,t,o,5);break;case 6:Y=0,td=null,$d(e,t,o,6);break;case 8:Bd(),od=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return va=_a=null,D.H=r,D.A=a,G=n,q===null?(K=null,J=0,Oi(),od):0}function Xd(){for(;q!==null&&!qe();)Zd(q)}function Zd(e){var t=ml(e.alternate,e,ad);e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Jc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=Jc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:os(t);var r=t;r===aa&&(z?(da(r),r.tag===5&&r.stateNode!=null&&(R=r.stateNode)):(da(r),z=!0));default:Sl(n,t),t=q=Ri(t,ad),t=ml(n,t,ad)}e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function $d(e,t,n,r){va=_a=null,os(t),oo=null,so=0;var i=t.return;try{if(Nc(e,i,t,n,J)){od=1,Oc(e,Gi(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;od=1,Oc(e,Gi(n,e.current)),q=null;return}t.flags&32768?(z||r===1?e=!0:rd||J&536870912?e=!1:(nd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Mo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,nd);return}e=t.return;var n=bl(t.alternate,t,ad);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);od===0&&(od=5)}function tf(e,t){do{var n=xl(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);od=6,q=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===K&&(q=K=null,J=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Di,bt(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=La(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf($e,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Vl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=D.T,D.T=null,i=O.p,O.p=2,a=G,G|=4;try{hu(e,t,n)}finally{G=a,O.p=i,D.T=r}}X=1,Vl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Fu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=D.T,D.T=null;var i=O.p;O.p=2;var a=G;G|=4;try{fu=pu=!1,ju(t,e,n),n=cp;var o=Zr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Xr(s.ownerDocument.documentElement,s)){if(c!==null&&Qr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Yr(s,h),v=Yr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{G=a,O.p=i,D.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=D.T,D.T=null;var r=O.p;O.p=2;var i=G;G|=4;try{_u(e,t.alternate,t)}finally{G=i,O.p=r,D.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Je();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),Tt(r),n=n.stateNode,A&&typeof A.onCommitFiberRoot==`function`)try{A.onCommitFiberRoot(it,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=D.T,a=O.p,O.p=2,D.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{D.T=n,O.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Pa(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=Tt(Sd),r=D.T,a=O.p;try{O.p=32>n?32:n,D.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,G&6)throw Error(i(331));var c=G;if(G|=4,Xu(o.current),Hu(o,o.current,s,n),G=c,Df(0,!1),A&&typeof A.onPostCommitFiberRoot==`function`)try{A.onPostCommitFiberRoot(it,o)}catch{}return!0}finally{O.p=a,D.T=r,uf(e,t)}}function pf(e,t,n){t=Gi(n,t),t=Ac(e.stateNode,t,2),e=yo(e,t,2),e!==null&&(yt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Gi(n,e),n=jc(2),r=yo(t,n,2),r!==null&&(Mc(n,r,t,e),yt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new ed;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(id=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(od===4||od===3&&(J&62914560)===J&&300>Ye()-hd?G&2?ld|=n:Vd(e,0):ld|=n,dd===J&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=_t()),e=ji(e,t),e!==null&&(yt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return Ge(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-j(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=J,a=pt(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||mt(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ye(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-j(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=gt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=pt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ke(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||mt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ke(r),Tt(n)){case 2:case 8:n=Qe;break;case 32:n=$e;break;case 268435456:n=tt;break;default:n=$e}return r=jf.bind(null,e),n=Ge(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ke(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=J;return r=pt(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ye()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){G&6?Ge(Ze,Of):kf()})}function Pf(){if(Tf===0){var e=Ba;e===0&&(e=lt,lt<<=1,!(lt&261888)&&(lt=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:wn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[At]||null).action),o=r.submitter;o&&(t=(t=o[At]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Wn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);nc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),nc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<vi.length;Lf++){var Rf=vi[Lf];yi(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}yi(ui,`onAnimationEnd`),yi(di,`onAnimationIteration`),yi(fi,`onAnimationStart`),yi(`dblclick`,`onDoubleClick`),yi(`focusin`,`onFocus`),yi(`focusout`,`onBlur`),yi(pi,`onTransitionRun`),yi(mi,`onTransitionStart`),yi(hi,`onTransitionCancel`),yi(gi,`onTransitionEnd`),Jt(`onMouseEnter`,[`mouseout`,`mouseover`]),Jt(`onMouseLeave`,[`mouseout`,`mouseover`]),Jt(`onPointerEnter`,[`pointerout`,`pointerover`]),Jt(`onPointerLeave`,[`pointerout`,`pointerover`]),qt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),qt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),qt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),qt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),qt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),qt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){wi(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){wi(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[Mt];n===void 0&&(n=t[Mt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Gt.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Pn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=zt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}N(function(){var r=a,i=Dn(n),s=[];e:{var c=_i.get(e);if(c!==void 0){var l=Wn,u=e;switch(e){case`keypress`:if(Bn(n)===0)break e;case`keydown`:case`keyup`:l=cr;break;case`focusin`:u=`focus`,l=$n;break;case`focusout`:u=`blur`,l=$n;break;case`beforeblur`:case`afterblur`:l=$n;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Zn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Qn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=dr;break;case ui:case di:case fi:l=er;break;case gi:l=fr;break;case`scroll`:case`scrollend`:l=Kn;break;case`wheel`:l=pr;break;case`copy`:case`cut`:case`paste`:l=tr;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=lr;break;case`submit`:l=ur;break;case`toggle`:case`beforetoggle`:l=mr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=Mn(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==En&&(u=n.relatedTarget||n.fromElement)&&(zt(u)||u[jt]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?zt(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Zn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=lr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Vt(c),h=l==null?u:Vt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,zt(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?te(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Vt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=Nr;else if(Dr(c)){if(Pr)_=Ur;else{_=Vr;var v=Br}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&xn(r.elementType)&&(_=Nr):_=Hr;if(_&&=_(e,r)){Or(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Vt(r):window,e){case`focusin`:(Dr(v)||v.contentEditable===`true`)&&(ei=v,ti=r,ni=null);break;case`focusout`:ni=ti=ei=null;break;case`mousedown`:ri=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ri=!1,ii(s,n,i);break;case`selectionchange`:if($r)break;case`keydown`:case`keyup`:ii(s,n,i)}var y;if(gr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else wr?Sr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(yr&&n.locale!==`ko`&&(wr||b!==`onCompositionStart`?b===`onCompositionEnd`&&wr&&(y=zn()):(In=i,Ln=`value`in In?In.value:In.textContent,wr=!0)),v=Jf(r,b),0<v.length&&(b=new nr(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=Cr(n),y!==null&&(b.data=y)))),(y=vr?Tr(e,n):Er(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new nr(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=Mn(e,n),i!=null&&r.unshift(qf(e,i,a)),i=Mn(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=Mn(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=Mn(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||_n(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&_n(e,``+r);else return;break;case`className`:tn(e,`class`,r);break;case`tabIndex`:tn(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:tn(e,n,r);break;case`style`:bn(e,r,o);return;case`data`:if(t!==`object`){tn(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=wn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=wn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Tn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=wn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),en(e,`popover`,r);break;case`xlinkActuate`:nn(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:nn(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:nn(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:nn(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:nn(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:nn(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:nn(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:nn(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:nn(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:en(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=Sn.get(n)||n,en(e,n,r);else return}M=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:bn(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)_n(e,r);else if(typeof r==`number`||typeof r==`bigint`)_n(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Tn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Kt.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[At]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}M=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):en(e,n,r)}return}M=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}fn(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&mn(e,!!r,n,!0):mn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}gn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(xn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(M=!0),o=m;break;case`name`:m!==f&&(M=!0),a=m;break;case`checked`:m!==f&&(M=!0),u=m;break;case`defaultChecked`:m!==f&&(M=!0),d=m;break;case`value`:m!==f&&(M=!0),s=m;break;case`defaultValue`:m!==f&&(M=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}dn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(M=!0),p=o;break;case`defaultValue`:o!==l&&(M=!0),c=o;break;case`multiple`:o!==l&&(M=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?mn(e,!!n,n?[]:``,!1):mn(e,!!n,t,!0)):mn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(M=!0),p=a;break;case`defaultValue`:a!==o&&(M=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}hn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(M=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(xn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[kt]=r,n[At]=t,np(n,e,t),Ut(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[It]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:T({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=zt(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=te(n,a,w),t===null?t=!1:(h(t,!0,ee,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=te(r,a,w),t===null?t=!1:(h(t,!0,C,a,r),a=x,S=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Rt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[It])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Tn&&(e.onclick=null),Rt(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Rt(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=O.d;O.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Bt(e);t!==null&&t.tag===5&&t.type===`form`?ic(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=un(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Ut(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+un(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+un(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+un(n.imageSizes)+`"]`)):i+=`[href="`+un(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=T({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Lt]=!0,o.onload=o.onerror=function(){Wt(o)}),Ut(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+un(r)+`"][href="`+un(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=T({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Ut(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=Ht(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=T({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Ut(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=Ht(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Ut(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=Ht(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=T({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Ut(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=je.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=Ht(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=Ht(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=Ht(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+un(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return T({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Lt]){r.loading=1;return}}else t=e.createElement(`link`),t[Lt]=!0,t.onload=t.onerror=Wt.bind(null,t),np(t,`link`,n),Ut(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+un(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+un(n.href)+`"]`);if(r)return t.instance=r,Ut(r),r;var a=T({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Ut(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Ut(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Ut(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Ut(a),a):(r=n,(a=vm.get(o))&&(r=T({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Ut(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[It]||a[kt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Ut(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Ut(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:le,Provider:null,Consumer:null,_currentValue:we,_currentValue2:we,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=vt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=vt(0),this.hiddenUpdates=vt(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Fi(3,null,null,t),e.current=a,a.stateNode=e,t=Na(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},go(a),e}function uh(e){return e?(e=Ni,e):Ni}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=vo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=yo(e,r,t),n!==null&&(Pd(n,e,t),bo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=ji(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=wt(t);var n=ji(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=2,yh(e,t,n,r)}finally{O.p=a,D.T=i}}function vh(e,t,n,r){var i=D.T;D.T=null;var a=O.p;try{O.p=8,yh(e,t,n,r)}finally{O.p=a,D.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Bt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ft(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-j(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(G&6)&&(_d=Ye()+500,Df(0,!1))}}break;case 31:case 13:s=ji(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=Dn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=zt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Xe()){case Ze:return 2;case Qe:return 8;case $e:case et:return 32;case tt:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Bt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=zt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,Dt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,Dt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);En=r,n.target.dispatchEvent(r),En=null}else return t=Bt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Bt(n);a!==null&&(e.splice(t,3),t-=3,nc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[At]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[At]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[jt]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Et();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));O.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:D,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{it=Jh.inject(qh),A=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Tc,s=Ec,c=Dc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[jt]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=c(u(),1),v=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,y=/^[\\/]{2}/;function b(e,t){return t+e.replace(/\\/g,`/`)}var x=`popstate`;function S(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function ee(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return ne(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:re(t)}return ae(t,n,null,e)}function C(e,t){if(e===!1||e==null)throw Error(t)}function w(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function te(){return Math.random().toString(36).substring(2,10)}function T(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function ne(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?ie(t):t,state:n,key:t&&t.key||r||te(),mask:i}}function re({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function ie(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function ae(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=S(e)?e:ne(h.location,e,t);n&&n(r,e),l=u()+1;let d=T(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=S(e)?e:ne(h.location,e,t);n&&n(r,e),l=u();let i=T(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return oe(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(x,d),c=e,()=>{i.removeEventListener(x,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function oe(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),C(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:re(t);return i=i.replace(/ $/,`%20`),!n&&y.test(i)&&(i=r+i),new URL(i,r)}var se=new URL(`http://localhost`);function ce(e){if(e.createURL)return e.createURL(`/`);try{return new URL(e.createHref(`/`),se)}catch{return se}}function le(e,t){return e.origin===t.origin&&(e.origin!==`null`||e.protocol===t.protocol&&e.host===t.host)}function ue(e,t){if(e.startsWith(`//`))return!0;let n=t.protocol.toLowerCase();return e.toLowerCase().startsWith(n)?t.host===``||e.slice(n.length).startsWith(`//`):!1}function de(e){let t=e.replace(/[\t\n\r]/g,``),n=0;for(;t.charCodeAt(n)<=32;)n++;if(t=t.slice(n),!v.test(t))return;let r;try{r=new URL(e,se)}catch{return}if(!ue(e,r))throw Error(`External navigation is not allowed`)}function fe(e,t,n,r){let i=null;try{i=e==null?null:new URL(e,n)}catch{}let a=new URL(t,n),o=i!=null&&!le(i,n),s=!le(a,n);if(r===`reject`){if(o||s)throw Error(`External navigation is not allowed`)}else if(s&&(i==null||!ue(e,i)||!le(i,a)))throw Error(`External navigation is not allowed`)}function pe(e,t,n=`/`){return me(e,t,n,!1)}function me(e,t,n,r,i){let a=Ae((typeof t==`string`?ie(t):t).pathname||`/`,n);if(a==null)return null;let o=i??he(e),s=null,c=ke(a);for(let e=0;s==null&&e<o.length;++e)s=Te(o[e],c,r);return s}function he(e){let t=ge(e);return ve(t),t}function ge(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;C(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Re([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(C(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),ge(e.children,t,u,l,o)),(e.path!=null||e.index)&&t.push({path:l,score:O(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=k(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of _e(e.path))a(e,t,!0,n)}),t}function _e(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=_e(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function ve(e){e.sort((e,t)=>e.score===t.score?we(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var ye=/^:[\w-]+$/,be=3,E=2,xe=1,Se=10,Ce=-2,D=e=>e===`*`;function O(e,t){let n=e.split(`/`),r=n.length;return n.some(D)&&(r+=Ce),t&&(r+=E),n.filter(e=>!D(e)).reduce((e,t)=>e+(ye.test(t)?be:t===``?xe:Se),r)}function we(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function Te(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?Oe(u,l,s.matcher,s.compiledParams):De(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=De({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Re([a,d.pathname]),pathnameBase:Be(Re([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Re([a,d.pathnameBase]))}return o}var Ee=12;function De(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let{path:n}=e,r=0;for(let e=n.indexOf(`?`);e!==-1;e=n.indexOf(`?`,e+1))if(++r>Ee)throw Error(`Path pattern ${JSON.stringify(n)} exceeds the limit of ${Ee} optional segments.`);let[i,a]=k(n,e.caseSensitive,e.end);return Oe(e,t,i,a)}function Oe(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=ze(a,1),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=ze(a.slice(0,a.length-e.length),1)}let i=s[r];return e[t]=n&&!i?void 0:(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function k(e,t=!1,n=!0){w(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function ke(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return w(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Ae(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function je(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?ie(e):e,a;return n?(n=Le(n),a=n.startsWith(`/`)||n.startsWith(`\\`)?Me(n.substring(1),`/`):Me(n,t)):a=t,{pathname:a,search:Ve(r),hash:He(i)}}function Me(e,t){let n=ze(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Ne(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Pe(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Fe(e){let t=Pe(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Ie(e,t,n,r=!1){let i;typeof e==`string`?i=ie(e):(i={...e},C(!i.pathname||!i.pathname.includes(`?`),Ne(`?`,`pathname`,`search`,i)),C(!i.pathname||!i.pathname.includes(`#`),Ne(`#`,`pathname`,`hash`,i)),C(!i.search||!i.search.includes(`#`),Ne(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=je(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Le=e=>e.replace(/[\\/]{2,}/g,`/`),Re=e=>Le(e.join(`/`));function ze(e,t=0){let n=e.length;for(;n>t&&e.charCodeAt(n-1)===47;)n--;return n===e.length?e:e.slice(0,n)}var Be=e=>ze(e).replace(/^\/*/,`/`),Ve=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,He=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Ue=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function We(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function Ge(e){return Re(e.map(e=>e.route.path).filter(Boolean))||`/`}var Ke=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function qe(e,t){let n=e;if(typeof n!=`string`||!v.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Ke)try{let e=new URL(window.location.href),r=y.test(n)?new URL(b(n,e.protocol)):new URL(n),a=Ae(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{w(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Je=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Je);var Ye=[`GET`,...Je];new Set(Ye);var Xe=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function Ze(e){try{return Xe.includes(new URL(e).protocol)}catch{return!1}}var Qe=_.createContext(null);Qe.displayName=`DataRouter`;var $e=_.createContext(null);$e.displayName=`DataRouterState`;var et=_.createContext(!1);function tt(){return _.useContext(et)}var nt=_.createContext({isTransitioning:!1});nt.displayName=`ViewTransition`;var rt=_.createContext(new Map);rt.displayName=`Fetchers`;var it=_.createContext(null);it.displayName=`Await`;var A=_.createContext(null);A.displayName=`Navigation`;var at=_.createContext(null);at.displayName=`Location`;var j=_.createContext({outlet:null,matches:[],isDataRoute:!1});j.displayName=`Route`;var ot=_.createContext(null);ot.displayName=`RouteError`;var st=`REACT_ROUTER_ERROR`,ct=`REDIRECT`,lt=`ROUTE_ERROR_RESPONSE`;function ut(e){if(e.startsWith(`${st}:${ct}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function dt(e){if(e.startsWith(`${st}:${lt}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Ue(t.status,t.statusText,t.data)}catch{}}function ft(e,{relative:t}={}){C(pt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=_.useContext(A),{hash:i,pathname:a,search:o}=St(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Re([n,a])),r.createHref({pathname:s,search:o,hash:i})}function pt(){return _.useContext(at)!=null}function mt(){return C(pt(),`useLocation() may be used only in the context of a <Router> component.`),_.useContext(at).location}var ht=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function gt(e){_.useContext(A).static||_.useLayoutEffect(e)}function _t(){let{isDataRoute:e}=_.useContext(j);return e?zt():vt()}function vt(){C(pt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=_.useContext(Qe),{basename:t,navigator:n}=_.useContext(A),{matches:r}=_.useContext(j),{pathname:i}=mt(),a=JSON.stringify(Fe(r)),o=_.useRef(!1);return gt(()=>{o.current=!0}),_.useCallback((r,s={})=>{if(w(o.current,ht),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Ie(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Re([t,c.pathname])),fe(typeof r==`string`?r:re(r),n.createHref(c),ce(n),`reject`),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}var yt=_.createContext(null);function bt(e){let t=_.useContext(j).outlet;return _.useMemo(()=>t&&_.createElement(yt.Provider,{value:e},t),[t,e])}function xt(){let{matches:e}=_.useContext(j);return e[e.length-1]?.params??{}}function St(e,{relative:t}={}){let{matches:n}=_.useContext(j),{pathname:r}=mt(),i=JSON.stringify(Fe(n));return _.useMemo(()=>Ie(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function Ct(e,t){return wt(e,t)}function wt(e,t,n){C(pt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=_.useContext(A),{matches:i}=_.useContext(j),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Vt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=mt(),d;if(t){let e=typeof t==`string`?ie(t):t;C(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):pe(e,{pathname:p});w(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),w(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=jt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Re([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Re([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?_.createElement(at.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function Tt(){let e=Rt(),t=We(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=_.createElement(_.Fragment,null,_.createElement(`p`,null,`💿 Hey developer 👋`),_.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,_.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,_.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),_.createElement(_.Fragment,null,_.createElement(`h2`,null,`Unexpected Application Error!`),_.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?_.createElement(`pre`,{style:i},n):null,o)}var Et=_.createElement(Tt,null),Dt=class extends _.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=dt(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:_.createElement(j.Provider,{value:this.props.routeContext},_.createElement(ot.Provider,{value:e,children:this.props.component}));return this.context?_.createElement(kt,{error:e},t):t}};Dt.contextType=et;var Ot=new WeakMap;function kt({children:e,error:t}){let{basename:n,navigator:r}=_.useContext(A);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=ut(t.digest);if(e){let i=Ot.get(t);if(i)throw i;let a=qe(e.location,n),o=a.absoluteURL||a.to;if(fe(e.location,o,ce(r),`allow-explicit`),Ze(o))throw Error(`Invalid redirect location`);if(Ke&&!Ot.get(t)){if(a.isExternal||e.reloadDocument)window.location.href=o;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(a.to,{replace:e.replace}));throw Ot.set(t,n),n}}return _.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${o}`})}}return e}function At({routeContext:e,match:t,children:n}){let r=_.useContext(Qe);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),_.createElement(j.Provider,{value:e},n)}function jt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);C(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:Ge(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||Et,o&&(s<0&&c===0?(Vt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?_.createElement(n.route.Component,null):n.route.element?n.route.element:e,_.createElement(At,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?_.createElement(Dt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Mt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Nt(e){let t=_.useContext(Qe);return C(t,Mt(e)),t}function Pt(e){let t=_.useContext($e);return C(t,Mt(e)),t}function Ft(e){let t=_.useContext(j);return C(t,Mt(e)),t}function It(e){let t=Ft(e),n=t.matches[t.matches.length-1];return C(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Lt(){return It(`useRouteId`)}function Rt(){let e=_.useContext(ot),t=Pt(`useRouteError`),n=It(`useRouteError`);return e===void 0?t.errors?.[n]:e}function zt(){let{router:e}=Nt(`useNavigate`),t=It(`useNavigate`),n=_.useRef(!1);return gt(()=>{n.current=!0}),_.useCallback(async(r,i={})=>{w(n.current,ht),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Bt={};function Vt(e,t,n){!t&&!Bt[e]&&(Bt[e]=!0,w(!1,n))}_.memo(Ht);function Ht({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return wt(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Ut({to:e,replace:t,state:n,relative:r}){C(pt(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i,navigator:a}=_.useContext(A);w(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:o}=_.useContext(j),{pathname:s}=mt(),c=_t(),l=Ie(e,Fe(o),s,r===`path`);fe(typeof e==`string`?e:re(e),a.createHref(l),ce(a),`reject`);let u=JSON.stringify(l);return _.useEffect(()=>{c(JSON.parse(u),{replace:t,state:n,relative:r})},[c,u,r,t,n]),null}function Wt(e){return bt(e.context)}function Gt(e){C(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Kt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){C(!pt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=_.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=ie(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=_.useMemo(()=>{let e=Ae(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return w(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:_.createElement(A.Provider,{value:c},_.createElement(at.Provider,{children:t,value:h}))}function qt({children:e,location:t}){return Ct(Jt(e),t)}_.Component;function Jt(e,t=[]){let n=[];return _.Children.forEach(e,(e,r)=>{if(!_.isValidElement(e))return;let i=[...t,r];if(e.type===_.Fragment){n.push.apply(n,Jt(e.props.children,i));return}C(e.type===Gt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),C(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Jt(e.props.children,i)),n.push(a)}),n}var Yt=`get`,Xt=`application/x-www-form-urlencoded`;function Zt(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Qt(e){return Zt(e)&&e.tagName.toLowerCase()===`button`}function M(e){return Zt(e)&&e.tagName.toLowerCase()===`form`}function $t(e){return Zt(e)&&e.tagName.toLowerCase()===`input`}function en(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function tn(e,t){return e.button===0&&(!t||t===`_self`)&&!en(e)}var nn=null;function rn(){if(nn===null)try{new FormData(document.createElement(`form`),0),nn=!1}catch{nn=!0}return nn}var an=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function on(e){return e!=null&&!an.has(e)?(w(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Xt}"`),null):e}function sn(e,t){let n,r,i,a,o;if(M(e)){let o=e.getAttribute(`action`);r=o?Ae(o,t):null,n=e.getAttribute(`method`)||Yt,i=on(e.getAttribute(`enctype`))||Xt,a=new FormData(e)}else if(Qt(e)||$t(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Ae(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Yt,i=on(e.getAttribute(`formenctype`))||on(o.getAttribute(`enctype`))||Xt,a=new FormData(o,e),!rn()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Zt(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Yt,r=null,i=Xt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);function cn(e,t){if(e===!1||e==null)throw Error(t)}function ln(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return i.pathname=n?i.pathname.endsWith(`/`)?`${i.pathname}_.${r}`:`${i.pathname}.${r}`:i.pathname===`/`?`_root.${r}`:t&&Ae(i.pathname,t)===`/`?`${ze(t)}/_root.${r}`:`${ze(i.pathname)}.${r}`,i}async function un(e,t){if(e.id in t)return t[e.id];try{let n=await import(e.module);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function dn(e){return e!=null&&typeof e.page==`string`}function fn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function pn(e,t,n){return vn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await un(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(fn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function mn(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function hn(e,t,{includeHydrateFallback:n}={}){return gn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function gn(e){return[...new Set(e)]}function _n(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function vn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!dn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(_n(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function yn(){let e=_.useContext(Qe);return cn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function bn(){let e=_.useContext($e);return cn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var xn=_.createContext(void 0);xn.displayName=`FrameworkContext`;function Sn(){let e=_.useContext(xn);return cn(e,`You must render this element inside a <HydratedRouter> element`),e}function Cn(e,t){let n=_.useContext(xn),[r,i]=_.useState(!1),[a,o]=_.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=_.useRef(null);_.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),_.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:wn(s,p),onBlur:wn(c,m),onMouseEnter:wn(l,p),onMouseLeave:wn(u,m),onTouchStart:wn(d,p)}]:[a,f,{}]:[!1,f,{}]}function wn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function Tn({page:e,...t}){let n=tt(),{nonce:r}=Sn(),{router:i}=yn(),a=_.useMemo(()=>pe(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?_.createElement(Dn,{page:e,matches:a,...t}):_.createElement(On,{page:e,matches:a,...t})):null}function En(e){let{manifest:t,routeModules:n}=Sn(),[r,i]=_.useState([]);return _.useEffect(()=>{let r=!1;return pn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function Dn({page:e,matches:t,...n}){let r=mt(),{future:i}=Sn(),{basename:a}=yn(),o=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=ln(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return _.createElement(_.Fragment,null,o.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function On({page:e,matches:t,...n}){let r=mt(),{future:i,manifest:a,routeModules:o}=Sn(),{basename:s}=yn(),{loaderData:c,matches:l}=bn(),u=_.useMemo(()=>mn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=_.useMemo(()=>mn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=_.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];t&&t.hasLoader&&(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=ln(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=_.useMemo(()=>hn(d,a),[d,a]),m=En(d);return _.createElement(_.Fragment,null,f.map(e=>_.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>_.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>_.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function kn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}_.Component;var An=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{An&&(window.__reactRouterVersion=`7.18.7`)}catch{}function jn({basename:e,children:t,useTransitions:n,window:r}){let i=_.useRef();i.current??=ee({window:r,v5Compat:!0});let a=i.current,[o,s]=_.useState({action:a.action,location:a.location}),c=_.useCallback(e=>{n===!1?s(e):_.startTransition(()=>s(e))},[n]);return _.useLayoutEffect(()=>a.listen(c),[a,c]),_.createElement(Kt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}var N=_.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:y}=_.useContext(A),b=typeof l==`string`&&v.test(l),x=qe(l,h);l=x.to;let S=ft(l,{relative:r}),ee=mt(),C=null;if(o){let e=Ie(o,[],ee.mask?ee.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Re([h,e.pathname])),C=g.createHref(e)}let[w,te,T]=Cn(n,p),ne=In(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:y});function re(t){e&&e(t),t.defaultPrevented||ne(t)}let ie=!(x.isExternal||i),ae=(ie?C:void 0)||x.absoluteURL||S;de(ae);let oe=_.createElement(`a`,{...p,...T,href:ae,onClick:ie?re:e,ref:kn(m,te),target:c,"data-discover":!b&&t===`render`?`true`:void 0});return w&&!b?_.createElement(_.Fragment,null,oe,_.createElement(Tn,{page:S})):oe});N.displayName=`Link`;var Mn=_.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=St(a,{relative:c.relative}),d=mt(),f=_.useContext($e),{navigator:p,basename:m}=_.useContext(A),h=f!=null&&Vn(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,v=d.pathname,y=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(v=v.toLowerCase(),y=y?y.toLowerCase():null,g=g.toLowerCase()),y&&m&&(y=Ae(y,m)||y);let b=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,x=v===g||!r&&v.startsWith(g)&&v.charAt(b)===`/`,S=y!=null&&(y===g||!r&&y.startsWith(g)&&y.charAt(g.length)===`/`),ee={isActive:x,isPending:S,isTransitioning:h},C=x?e:void 0,w;w=typeof n==`function`?n(ee):[n,x?`active`:null,S?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let te=typeof i==`function`?i(ee):i;return _.createElement(N,{...c,"aria-current":C,className:w,ref:l,style:te,to:a,viewTransition:o},typeof s==`function`?s(ee):s)});Mn.displayName=`NavLink`;var Nn=_.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Yt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=_.useContext(A),g=zn(),y=Bn(s,{relative:l}),b=o.toLowerCase()===`get`?`get`:`post`,x=typeof s==`string`&&v.test(s);return _.createElement(`form`,{ref:m,method:b,action:y,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?_.startTransition(()=>p()):p()},...p,"data-discover":!x&&e===`render`?`true`:void 0})});Nn.displayName=`Form`;function Pn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Fn(e){let t=_.useContext(Qe);return C(t,Pn(e)),t}function In(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=_t(),d=mt(),f=St(e,{relative:o});return _.useCallback(p=>{if(tn(p,t)){p.preventDefault();let t=n===void 0?re(d)===re(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?_.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Ln=0,Rn=()=>`__${String(++Ln)}__`;function zn(){let{router:e}=Fn(`useSubmit`),{basename:t}=_.useContext(A),n=Lt(),r=e.fetch,i=e.navigate;return _.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=sn(e,t);if(a.navigate===!1){let e=a.fetcherKey||Rn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Bn(e,{relative:t}={}){let{basename:n}=_.useContext(A),r=_.useContext(j);C(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...St(e||`.`,{relative:t})},o=mt();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Re([n,a.pathname]));let s=re(a);return de(s),s}function Vn(e,{relative:t}={}){let n=_.useContext(nt);C(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Fn(`useViewTransitionState`),i=St(e,{relative:t});if(!n.isTransitioning)return!1;let a=Ae(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Ae(n.nextLocation.pathname,r)||n.nextLocation.pathname;return De(i.pathname,o)!=null||De(i.pathname,a)!=null}var Hn=g(),P=new Date(`2026-12-13T22:00:00+01:00`),Un=`13 Ara 2026 22:00`,Wn=new Date(`2026-12-13T23:59:00+01:00`),Gn=`13 Ara 2026 23:59`;function Kn(e,t=new Date){let n=Math.max(0,e.getTime()-t.getTime());return{done:e.getTime()<=t.getTime(),days:Math.floor(n/864e5),hours:Math.floor(n%864e5/36e5),minutes:Math.floor(n%36e5/6e4),seconds:Math.floor(n%6e4/1e3),ms:n}}function qn(e,t=new Date){let n=Kn(e,t);return n.done?`Süre doldu`:n.days<=0?n.hours<=0?`${n.minutes} dk`:`${n.hours} saat`:`${n.days} gün ${n.hours} saat`}var Jn=`https://technigo-io.zoom.us/j/86145941995`,Yn=`2026-12-10`,Xn=`#cyber-for-devs-fall-2026`,Zn=`#ai-native-development-fall-2026`,Qn=(e,t,n,r)=>({tur:`slack`,yol:e,tarih:n,not:r?`${r} · TS ${t}`:`TS ${t}`}),$n=[{id:`ai-2026-12-03`,tarih:`2026-12-03`,saat:`10:00–12:00`,baslik:`Live session`,kurs:`ai-native`,konuk:`Sebastian 10–11; Valerie Fuchs (Comper, Café Robot) 11–12, engelska`,kaynak:Qn(Zn,`1796284541.513519`,`2026-12-03 08:55 CET`)},{id:`cyber-2026-12-01`,tarih:`2026-12-01`,saat:`13:05`,baslik:`Livelektion`,kurs:`cyber`,konuk:`Emma De Silva`,url:Jn,kaynak:Qn(Xn,`1796126734.001789`,`2026-12-01 13:05 CET`),not:`Aynı gün 13:45’te Slack’e “Labb: Säker felhantering” gönderildi.`},{id:`ai-2026-11-26`,tarih:`2026-11-26`,saat:`10:00–12:00`,baslik:`Live session + Q&A`,kurs:`ai-native`,konuk:`Sebastian 10–11; Tomas Jönsson 11–12`,kaynak:Qn(Zn,`1795630726.668599`,`2026-11-25 19:18 CET`)},{id:`cyber-2026-11-26`,tarih:`2026-11-26`,saat:`~13:49`,baslik:`Labb: Säkerhetstestning (Zoom koptuğu için Slack’e gönderildi)`,kurs:`cyber`,konuk:`Emma De Silva`,kaynak:Qn(Xn,`1795697349.424719`,`2026-11-26 13:49 CET`)},{id:`cyber-2026-10-22`,tarih:`2026-10-22`,saat:`13:03`,baslik:`Föreläsning`,kurs:`cyber`,url:Jn,kaynak:Qn(Xn,`1792666981.729509`,`2026-10-22 13:03 CEST`)},{id:`cyber-2026-10-20`,tarih:`2026-10-20`,saat:`13:00`,baslik:`Säker kodning — ilk ders (Emma)`,kurs:`cyber`,kaynak:Qn(Xn,`1792493780.825559`,`2026-10-20 12:56 CEST`),not:`Matilda: “Om fyra minuter träffar vi Emma för den första föreläsningen.”`}],er=[{afterWeek:`2`,sv:`Läst examinationen och förstått vad område A–E handlar om`,tr:`Sınavı okumuş ve A–E alanlarının ne hakkında olduğunu anlamış olmak`},{afterWeek:`4`,sv:`Område A och B klara, C påbörjad`,tr:`A ve B bitmiş, C başlamış`},{afterWeek:`6`,sv:`A–C klara, D analyserad, E påbörjad`,tr:`A–C bitmiş, D analiz edilmiş, E başlamış`},{afterWeek:`7`,sv:`D:s delar om felhantering och loggning kan slutföras`,tr:`D’nin hata yönetimi ve loglama kısımları tamamlanabilir`},{afterWeek:`8`,sv:`Inlämning`,tr:`Teslim`}];function tr(e=new Date){return new Intl.DateTimeFormat(`sv-SE`,{timeZone:`Europe/Stockholm`,year:`numeric`,month:`2-digit`,day:`2-digit`}).format(e)}function nr(e){let[t,n,r]=e.split(`-`);return`${Number(r)} ${[`Oca`,`Şub`,`Mar`,`Nis`,`May`,`Haz`,`Tem`,`Ağu`,`Eyl`,`Eki`,`Kas`,`Ara`][Number(n)-1]} ${t}`}function rr(e=new Date){let t=tr(e),n=e.getTime()>=P.getTime(),r=[{id:`emma-sali-odevler`,title:`Salıya kadar (8 Aralık) – Emma’nın ödevleri`,course:`Cyber`,due:`8 Ara 2026`,status:tr(e)<=`2026-12-08`?`acil`:n?`kontrol`:`onemli`,note:`Emma De Silva, Zoom slaytı 3 Ara 2026: labı bitir (yetiştiremediysen); Disco’daki alıştırma uygulamasında bu haftanın alıştırmasını yap; D alanının fel ve loggning kısımlarını bitir; teslim Pazar 13 Aralık; sonraki ders: Examinationsarbete, repetition ve handledning. Kaynak slayt; uydurma yok.`,href:`/oyun/gorev/emma-sali`},{id:`cyber-repo-access`,title:`ACİL: Cyber sınav reposuna erişimi doğrula`,course:`Cyber`,due:`şimdi`,status:`acil`,note:`GitHub daveti 7 gün içinde kabul edilmezse süresi dolar. GitHub kullanıcı adı ödevi geç tamamlandı (3 Kas; deadline 23 Eki), bu yüzden repoya erişimin olduğunu hemen kontrol et. Yoksa Slack’te DM ile sor.`},{id:`cyber-exam`,title:`Cyber sınav A–E + EXAM_NOTES.md + tests/exam`,course:`Cyber`,due:`13 Ara 2026 22:00 (güvenli)`,status:n?`kontrol`:`acil`,note:n?`Deadline geçti — main’de ne varsa o değerlendirilir (EXAMINATION.md).`:`Disco “Om examinationen”: 13 Ara 22:00; V12 Uppgifter sayfası: 23.59. Güvenli olan 22:00. Repo kilitlenir; main değerlendirilir. Not: IG/G/VG.`},{id:`ai-mina-kursresultat`,title:`AI Native: Inlämning kursexamination “Mina Kursresultat”`,course:`AI Native`,due:`13 Ara 2026 23:59`,status:e.getTime()>=Wn.getTime()?`kontrol`:`acil`,note:`zip + bulgular belgesi, Disco’ya teslim. HENÜZ TESLİM EDİLMEDİ (Disco, 3 Ara 2026).`,href:`/dersler/ai-m9`},{id:`notlar-delkurs1`,title:`Notlar (Delkurs 1): Cyber VG · AI Native G`,course:`Her iki kurs`,due:`Disco, 3 Ara 2026`,status:`kontrol`,note:`Cyber Delkurs 1 = VG (“Snyggt med en graceful degradation i praktiken… Heja!”). AI Native Delkurs 1 = G (“Bra jobbat! Du gör välgrundade avvägningar…”). Delkurs 2 için henüz not yok. Kaçırılmış sınav bulunmadı.`},{id:`labs-practice`,title:`Lab 1–8 prova (teslim yok)`,course:`Cyber`,due:`sınava hazırlık`,status:`onemli`,note:`Resmi lab metinleri teslim edilmez; A–E kalıplarının provasıdır.`},{id:`slack-test-lab`,title:`Slack: Labb Säkerhetstestning (26 Kas)`,course:`Cyber`,due:`26 Kas 2026`,status:`onemli`,note:`Emma, Zoom koptuğu için Slack’e gönderdi. Hafta 6 / lab-6. Teslim yok.`,href:`/dersler/cyber-v6`},{id:`slack-error-lab`,title:`Slack: Labb Säker felhantering (1 Ara)`,course:`Cyber`,due:`1 Ara 2026`,status:`onemli`,note:`Emma, canlı dersten sonra. Hafta 7 / lab-7, alan D. Teslim yok.`,href:`/dersler/cyber-v7`},{id:`ai-disco`,title:`AI Native Disco teslimleri (GitHub link + bireysel .md)`,course:`AI Native`,due:`13 Kas 2026 23:59 (geçti)`,status:`kontrol`,note:`KURS-OZET.md: deadline geçti — Disco’da teyit et. Resmi Disco metni yerel kaynakta yok.`},{id:`ai-demo-upload`,title:`Grupp 8: demo kaydını Disco’ya yükle`,course:`AI Native`,due:`19 Kas 2026 isteği`,status:`kontrol`,note:`Matilda (#ai-native-grupp-8, 19 Kas 14:11 CET): ikinci teslimin aynı yerine yükle, sonra haber ver. Durum Disco’da teyit edilmeli.`},{id:`delkurs3-release`,title:`Cyber Delkurs 3 (V13–16) materyali yayınlanır`,course:`Cyber`,due:`10 Ara 2026`,status:`onemli`,note:`Disco müfredat haritası (3 Ara 2026): Säkra utvecklingsprocesser V13–16, yayın 10 Aralık 2026. Tam ders metni henüz yok.`},{id:`google-konto`,title:`Skapa ett Google-konto`,course:`Her iki kurs`,due:`yok`,status:`kontrol`,note:`KURS-OZET.md’de deadline yok. Resmi görev metni yerel kaynakta yok.`}];for(let e of $n){if(e.tarih!==t)continue;let n=e.kurs===`cyber`?`Cyber`:`AI Native`;r.unshift({id:`live-${e.id}`,title:`Live: ${e.baslik}`,course:n,due:`bugün ${e.saat??``}`.trim(),status:`acil`,note:[e.konuk,e.not,e.url??``].filter(Boolean).join(` · `),href:(e.kurs,`/dersler`)})}return r}rr();function ir(e=new Date){let t=tr(e);return $n.filter(e=>e.tarih>=t).sort((e,t)=>e.tarih.localeCompare(t.tarih))}function ar(e){return nr(e)}var or=`2026-12-08`,sr=new Date(`2026-12-08T23:59:59+01:00`),cr=`8 Ara 2026`,lr=`/oyun/gorev/emma-sali`,ur=`Emma Salı ödevleri`,dr=`Salıya kadar (8 Aralık) – Emma’nın ödevleri`,fr=`Till tisdag (8 december) – Emmas uppgifter`,pr=`Kaynak: Emma De Silva, Zoom slaytı, 3 Aralık 2026. Slaytın dışına çıkan bilgi yok.`,mr=[{id:`lab`,kind:`is`,sv:`Gör klart labben om du inte hann`,tr:`Labı bitir (yetiştiremediysen)`,href:`/dersler/cyber-v11`,hrefLabel:`V11 dersi (Lab 7)`,extraHref:`/cyber/lab-7`,extraHrefLabel:`Lab 7 oyun turu`,note:`Paneldeki V11 / Lab 7: Fel och loggning. Resmi lab metnine göre lab teslim edilmez.`},{id:`ovning`,kind:`is`,sv:`Gör veckans övning i övningsappen i Disco`,tr:`Disco’daki alıştırma uygulamasında bu haftanın alıştırmasını yap`,href:`/dersler/cyber-v11`,hrefLabel:`V11 dersi ve alıştırmalar`,extraHref:`/oyun`,extraHrefLabel:`Oyundaki V11 quiz turları`,note:`V11 självstudier: alıştırmalar perşembe ile salı arasında. Quiz turları oyunda var. Sabotören etkileşimli içeriği Disco’da; panelde tam metin yok.`},{id:`exam-d`,kind:`is`,sv:`Examinationen: Gör klart fel- och loggningsdelarna i område D`,tr:`Sınav: D bölümündeki hata yönetimi (fel) ve loglama kısımlarını bitir`,href:`/sinav/D`,hrefLabel:`Sınav alanı D`,note:`Bu kısımların resmi metni sınav tahtasında (Alan D) ve V11 dersinde duruyor. Yol gösterici mileston: hafta 7’de D’nin fel ve loggning kısımları tamamlanabilir.`},{id:`deadline`,kind:`hatirlatma`,sv:`Deadline: Söndag 13 december`,tr:`Teslim: Pazar 13 Aralık`,href:`/sinav`,hrefLabel:`Sınav tahtası`,note:`Güvenli saat panelde ${Un} (Europe/Stockholm). Bazı Disco sayfaları 23:59 der; 22:00 esas alınır. Repo kilitlenir, main değerlendirilir.`},{id:`nasta-gang`,kind:`hatirlatma`,sv:`Nästa gång: Examinationsarbete: Repetition och handledning`,tr:`Sonraki ders: sınav çalışması, tekrar ve birebir yardım (handledning). Sorularını şimdiden not et.`,href:`/dersler/cyber-v12`,hrefLabel:`V12 dersi`,note:`Slaytta sonraki dersin tarihi yok. Paneldeki V12 başlığı: Examinationsarbete och avslutning. Handledning için sorularını yazıp sakla.`}];function hr(e){return mr.filter(t=>e?.[t.id]).length}function gr(e){return mr.every(t=>e?.[t.id])}function _r(e){return mr.find(t=>t.kind===`is`&&!e?.[t.id])??mr.find(t=>!e?.[t.id])}function vr(e=new Date){return tr(e)<=or}function yr(e=new Date){return e.getTime()<P.getTime()}var br=[{id:`emma-till-tisdag`,tarih:or,sv:`Till tisdag: labben, veckans övning i övningsappen, fel- och loggningsdelarna i område D`,tr:`Salıya kadar: lab, Disco alıştırması, D alanının hata ve loglama kısımları`,href:lr},{id:`emma-deadline`,tarih:`2026-12-13`,sv:`Deadline: Söndag 13 december (säker tid 22:00)`,tr:`Teslim: Pazar 13 Aralık (güvenli saat ${Un})`,href:`/sinav`}],xr=`sinav-oyun-progress-v1`,Sr=()=>({xp:0,completedSteps:[],completedLabs:[],completedAi:[],completedDersler:[],examChecks:{},examDefense:{},aiReport:Array(9).fill(!1),badges:[],emmaChecks:{},emmaAwarded:[]});function Cr(){try{let e=localStorage.getItem(xr);if(!e)return Sr();let t=JSON.parse(e);return{...Sr(),...t,completedDersler:t.completedDersler??[],emmaChecks:t.emmaChecks??{},emmaAwarded:t.emmaAwarded??[]}}catch{return Sr()}}function wr(e){localStorage.setItem(xr,JSON.stringify(e))}function Tr(e,t){return`${e}:${t}`}var Er=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),F=o(((e,t)=>{t.exports=Er()}))(),Dr=(0,_.createContext)(null);function Or({children:e}){let[t,n]=(0,_.useState)(()=>Cr()),r=(0,_.useCallback)(e=>{n(e),wr(e)},[]),i=(0,_.useCallback)(e=>{r({...t,xp:t.xp+e})},[r,t]),a=(0,_.useCallback)((e,n,i)=>{let a=Tr(e,n);t.completedSteps.includes(a)||r({...t,xp:t.xp+i,completedSteps:[...t.completedSteps,a]})},[r,t]),o=(0,_.useCallback)((e,n)=>{t.completedLabs.includes(e)||r({...t,completedLabs:[...t.completedLabs,e],badges:t.badges.includes(n)?t.badges:[...t.badges,n],xp:t.xp+50})},[r,t]),s=(0,_.useCallback)(e=>{t.completedAi.includes(e)||r({...t,completedAi:[...t.completedAi,e],xp:t.xp+40})},[r,t]),c=(0,_.useCallback)(e=>{let n=t.completedDersler.includes(e),i=n?t.completedDersler.filter(t=>t!==e):[...t.completedDersler,e];r({...t,completedDersler:i,xp:n?t.xp:t.xp+15})},[r,t]),l=(0,_.useCallback)((e,n,i)=>{let a=[...t.examChecks[e]??Array(i).fill(!1)];a[n]=!a[n],r({...t,examChecks:{...t.examChecks,[e]:a}})},[r,t]),u=(0,_.useCallback)(e=>{t.examDefense[e]||r({...t,examDefense:{...t.examDefense,[e]:!0},xp:t.xp+35})},[r,t]),d=(0,_.useCallback)(e=>{let n=[...t.aiReport];n[e]=!n[e],r({...t,aiReport:n})},[r,t]),f=(0,_.useCallback)(e=>{if(!mr.some(t=>t.id===e))return;let n={...t.emmaChecks,[e]:!t.emmaChecks[e]},i=!t.emmaChecks[e],{xp:a,emmaAwarded:o,badges:s}=t;i&&!o.includes(e)&&(a+=15,o=[...o,e]),gr(n)&&!s.includes(`Emma Salı ödevleri`)&&(s=[...s,ur]),r({...t,emmaChecks:n,emmaAwarded:o,badges:s,xp:a})},[r,t]),p=(0,_.useCallback)(()=>{let e={xp:0,completedSteps:[],completedLabs:[],completedAi:[],completedDersler:[],examChecks:{},examDefense:{},aiReport:Array(9).fill(!1),badges:[],emmaChecks:{},emmaAwarded:[]};r(e)},[r]),m=(0,_.useMemo)(()=>({progress:t,addXp:i,completeStep:a,completeLab:o,completeAi:s,toggleDers:c,toggleExamCheck:l,markDefense:u,toggleAiReport:d,toggleEmmaCheck:f,resetAll:p}),[t,i,a,o,s,c,l,u,d,f,p]);return(0,F.jsx)(Dr.Provider,{value:m,children:e})}function kr(){let e=(0,_.useContext)(Dr);if(!e)throw Error(`useProgress outside provider`);return e}var Ar=[{id:`lab-1`,number:1,title:`Fatura yetkisi (IDOR)`,topic:`Broken Access Control`,examMap:[`A`],badge:`Kapı Bekçisi`,steps:[{type:`story`,title:`Sahne`,body:`SecureHub’da Alice giriş yapmış. URL’de Bob’un fatura ID’sini yazınca Bob’un faturasını görüyor. Giriş var, ama “bu fatura senin mi?” kontrolü yok. Buna IDOR / Broken Access Control denir.`},{type:`quiz`,title:`Kavram`,question:`Autentisering ile auktorisering farkı nedir?`,xp:20,options:[{id:`a`,text:`İkisi de aynı: giriş yapmak`,correct:!1,explain:`Hayır. Giriş kimlik; yetki ise o kaynağa erişim hakkıdır.`},{id:`b`,text:`Kimsin? vs Bunu yapmaya hakkın var mı?`,correct:!0,explain:`Doğru. AuthN = kimlik, AuthZ = yetki. Lab 1’de AuthZ eksikti.`},{id:`c`,text:`Sadece admin için geçerlidir`,correct:!1,explain:`Her rol için AuthZ gerekir; admin de bilinçli tanımlanmalıdır.`}]},{type:`code`,title:`Kodu seç`,prompt:`Hangisi güvenli fatura okuma kontrolüdür?`,xp:30,snippet:`const invoice = getInvoiceById(db, id);
// ???`,options:[{id:`a`,text:`Sadece invoice varsa 200 dön`,correct:!1,explain:`ID bilmek yetki vermez — IDOR kalır.`},{id:`b`,text:`owner_user_id === user.id veya admin; değilse 403/404`,correct:!0,explain:`Sunucu tarafında sahip/admin kontrolü zorunlu.`},{id:`c`,text:`UI’da linki gizle, yeterli`,correct:!1,explain:`UI gizleme güvenlik değildir; API doğrudan çağrılabilir.`}]},{type:`quiz`,title:`Sınav köprüsü`,question:`Sınav Alan A’da export’ta asıl risk nedir?`,xp:25,options:[{id:`a`,text:`Sadece ilk faturaya bakıp hepsini vermek / client ownerUserId`,correct:!0,explain:`Her fatura tek tek yetkilendirilmeli; kimlik session’dan gelmeli.`},{id:`b`,text:`JSON yerine XML kullanmak`,correct:!1,explain:`Format sorunu değil; yetki sorunu.`},{id:`c`,text:`Fatura sayısını 20 ile sınırlamak`,correct:!1,explain:`Bu validasyon; güvenlik özelliğinin kendisi değil.`}]}]},{id:`lab-2`,number:2,title:`SQL injection + XSS`,topic:`Input & Output`,examMap:[`B`,`E`],badge:`Filtre Ustası`,steps:[{type:`story`,title:`Sahne`,body:`Kullanıcı arama kutusuna metin yazar. Metin SQL’in YAPISINA karışırsa injection olur. Yorum metni HTML olarak çalışırsa XSS olur. Değerler parametre; yapı sabittir.`},{type:`quiz`,title:`SQL`,question:`ORDER BY için kullanıcı sort=title; DROP TABLE-- gönderirse ne olmalı?`,xp:25,options:[{id:`a`,text:`Doğrudan SQL’e yapıştır`,correct:!1,explain:`Klasik injection — yapı bozulur.`},{id:`b`,text:`Allowlist: sadece created_at/title/status; değilse 400`,correct:!0,explain:`Sıralama sütunu parametreleştirilemez; allowlist şart.`},{id:`c`,text:`escape() ile tırnak temizle yeter`,correct:!1,explain:`ORDER BY için tırnak kaçışı güvenli yapı garantisi vermez.`}]},{type:`code`,title:`XSS`,prompt:`Yorum önizlemede hangisi güvenli yaklaşım?`,xp:30,snippet:`// preview kullanıcı metni
// template: <%= ? %> veya <%- ? %>`,options:[{id:`a`,text:`Sadece <script> sil, <%- unescaped %> bas`,correct:!1,explain:`Yetersiz hardening. img onerror, svg, event handler kalır.`},{id:`b`,text:`Bağlama göre encode; metin olarak bas (<%= / escape>)`,correct:!0,explain:`Output encoding bağlama özeldir; blacklist yetmez.`},{id:`c`,text:`Client’ta innerHTML ile göster`,correct:!1,explain:`XSS’i tarayıcıya taşır; sunucu encode etmeli.`}]}]},{id:`lab-3`,number:3,title:`Oturum + mass assignment`,topic:`Identity`,examMap:[`C`],badge:`Kimlik Bekçisi`,steps:[{type:`story`,title:`Sahne`,body:`Profil veya parola değişiminde client’tan gelen user_id’ye güvenmek mass assignment / privilege abuse’tur. Kimlik her zaman sunucu session’ından gelmeli.`},{type:`quiz`,title:`Soru`,question:`Parola değiştirirken hedef kullanıcı kim olmalı?`,xp:25,options:[{id:`a`,text:`Body’deki user_id`,correct:!1,explain:`Client sahte ID gönderebilir — başka hesabı ele geçirir.`},{id:`b`,text:`request.user.id (session)`,correct:!0,explain:`Kimlik sunucudan; client’a güvenilmez.`},{id:`c`,text:`Email query parametresi`,correct:!1,explain:`Yine client kontrolünde.`}]}]},{id:`lab-4`,number:4,title:`Parola hash + gizli ayarlar`,topic:`Secrets`,examMap:[`C`,`D`],badge:`Sır Koruyucu`,steps:[{type:`story`,title:`Sahne`,body:`Parolalar bcrypt (veya eşdeğer) ile saklanır. SHA-256 hızlıdır, kırma için uygundur. Log’a parola yazmak felakettir. Diagnostik response’a config dökmek secret sızıntısıdır.`},{type:`quiz`,title:`Hash`,question:`Yeni parola nasıl saklanmalı?`,xp:25,options:[{id:`a`,text:`createHash("sha256").digest("hex")`,correct:!1,explain:`Hızlı hash — brute-force’a zayıf. Kurs bcrypt kullanıyor.`},{id:`b`,text:`hashPassword() / bcrypt`,correct:!0,explain:`Uygulamanın yerleşik güvenli hash’i.`},{id:`c`,text:`Base64 encode`,correct:!1,explain:`Encode ≠ hash; tersine çevrilebilir.`}]}]},{id:`lab-5`,number:5,title:`Secure by default`,topic:`Defaults`,examMap:[`D`],badge:`Kapalı Kutu`,steps:[{type:`story`,title:`Sahne`,body:`Tehlikeli özellikler varsayılan KAPALI olmalı. DIAGNOSTICS_ENABLED=true açıkça set edilmeden diagnostik 404 dönmeli. “Production değilse aç” güvenli varsayılan değildir.`},{type:`quiz`,title:`Soru`,question:`Diagnostik ne zaman açılmalı?`,xp:25,options:[{id:`a`,text:`Environment !== production ise otomatik`,correct:!1,explain:`Staging/dev’te de sızıntı olur; opt-in gerekir.`},{id:`b`,text:`Sadece DIAGNOSTICS_ENABLED === "true"`,correct:!0,explain:`Sınav kontraktı: exact string true.`},{id:`c`,text:`Support rolü giriş yapınca`,correct:!1,explain:`Rol yetkisi ayrı; enable bayrağı ayrı.`}]}]},{id:`lab-6`,number:6,title:`Kod inceleme + sahte çözüm`,topic:`Review`,examMap:[`A`,`B`,`C`,`D`,`E`],badge:`Dedektif`,steps:[{type:`story`,title:`Sahne`,body:`Sahte çözümler: UI’da gizlemek, sadece bir payload’ı engellemek, sadece ilk kaydı kontrol etmek. Gerçek çözüm kök nedeni kapatır ve özelliği garanti eder.`},{type:`quiz`,title:`Sahte mi gerçek mi?`,question:`Export’ta “ilk fatura sahibine bak, hepsini ver” yaklaşımı?`,xp:30,options:[{id:`a`,text:`Gerçek çözüm — hızlı`,correct:!1,explain:`Sahte. Karışık ID listesinde yabancı faturalar sızar.`},{id:`b`,text:`Sahte çözüm — fail open`,correct:!0,explain:`Her öğe kontrol edilmeli; biri yasaksa fail securely.`},{id:`c`,text:`Sadece support için sorun`,correct:!1,explain:`user rolünde de IDOR olur.`}]}]},{id:`lab-7`,number:7,title:`Hata sızıntısı + log`,topic:`Errors`,examMap:[`D`],badge:`Sessiz Alarm`,steps:[{type:`story`,title:`Sahne`,body:`Kullanıcı: “Bir şeyler ters gitti.” Log: stack, mesaj, path. Parola/secret loglanmaz. 500 response’ta stack dönmek bilgi sızıntısıdır.`},{type:`quiz`,title:`Politika`,question:`500’de client ne görmeli?`,xp:25,options:[{id:`a`,text:`{ error, message, stack }`,correct:!1,explain:`Stack ve iç mesaj sızar.`},{id:`b`,text:`{ error: "internal_error" } + sunucu logu`,correct:!0,explain:`Sınav D kontraktı buna yakın.`},{id:`c`,text:`Tüm config objesi`,correct:!1,explain:`Secret sızıntısı.`}]}]},{id:`lab-8`,number:8,title:`Hepsi birlikte`,topic:`Entegrasyon`,examMap:[`A`,`B`,`C`,`D`,`E`],badge:`Usta Savunucu`,steps:[{type:`story`,title:`Final prova`,body:`Model: Tanımla → Göster → Düzelt → Doğrula. Her alanda pozitif + negatif test. Kontraktları (route, status, alan adları) bozma.`},{type:`quiz`,title:`Süreç`,question:`EXAM_NOTES.md’de her alan için ne yazmalısın?`,xp:30,options:[{id:`a`,text:`Sadece “düzelttim”`,correct:!1,explain:`Yetersiz. Identifiera/Påvisa/Åtgärda/Verifiera gerekir.`},{id:`b`,text:`Kök neden, PoC/test, düzeltme, pozitif+negatif kanıt, sınır`,correct:!0,explain:`G ve VG için teknik gerekçe şart.`},{id:`c`,text:`Sadece commit hash listesi`,correct:!1,explain:`Commit sayısı notlanmıyor.`}]}]}],jr=[{id:`A`,title:`Seçili faturaları export`,route:`POST /invoices/export`,property:`Her fatura sunucuda yetkilendirilir. Biri yasaksa fail securely — hiçbiri sızmaz.`,vulnerabilityHint:`Sadece ilk faturaya bakılıyor; ownerUserId client’tan geliyor; karışık listede yabancı faturalar dönüyor.`,fixSummary:`ownerUserId’yi yoksay. Her invoice için owner===session veya admin. Değilse 403, içerik yok.`,labs:[1,6],checklist:[`Tanımla: ilk-öğe + client ownerUserId`,`Göster: Alice {1001,2001} → yabancı sızıntı`,`Düzelt: her ID için AuthZ`,`Doğrula: pozitif kendi / negatif karışık / admin hepsi`],defenseQuestions:[{id:`a1`,text:`Neden ilk fatura kontrolü yetmez?`,correct:!0,explain:`Çünkü listedeki diğer ID’ler kontrol edilmeden döner — fail open.`},{id:`a2`,text:`Neden ownerUserId body’den okunmamalı?`,correct:!0,explain:`Client kimliği sahteleyebilir; session güvenilir kaynaktır.`}]},{id:`B`,title:`Gelişmiş ticket arama`,route:`GET /tickets/search`,property:`Request sadece değerlere etki eder; SQL yapısına asla. sort/dir allowlist.`,vulnerabilityHint:"ORDER BY ${sort} ${dir} — kullanıcı SQL yapısını kontrol ediyor.",fixSummary:`sort ∈ {created_at,title,status}, dir ∈ {asc,desc}; değilse 400. Değerler ? ile.`,labs:[2,6],checklist:[`Tanımla: ORDER BY enjeksiyonu`,`Göster: sort=title;select… veya geçersiz dir`,`Düzelt: allowlist + 400`,`Doğrula: normal arama + invalid_parameter`],defenseQuestions:[{id:`b1`,text:`Neden sort parametre bind edilemez?`,correct:!0,explain:`Sütun adı değer değil, tanımlayıcıdır; allowlist gerekir.`}]},{id:`C`,title:`Parola değiştirme`,route:`POST /account/password`,property:`Sadece kendi hesap; mevcut parola doğrulanır; güvenli hash; parola log/response yok.`,vulnerabilityHint:`user_id client’tan; SHA-256; plaintext parola loglanıyor.`,fixSummary:`Sadece request.user.id; hashPassword/bcrypt; log’dan parolaları çıkar.`,labs:[3,4],checklist:[`Tanımla: mass assignment + zayıf hash + log sızıntısı`,`Göster: başka user_id ile değişim / logda parola`,`Düzelt: session id + bcrypt + temiz log`,`Doğrula: yeni parola login olur, eski olmaz`],defenseQuestions:[{id:`c1`,text:`SHA-256 neden yeterli değil?`,correct:!0,explain:`Hızlıdır; bcrypt gibi yavaş/salted KDF tercih edilir.`}]},{id:`D`,title:`Operatif diagnostik`,route:`GET /admin/diagnostics`,property:`Varsayılan kapalı; sadece admin; sadece environment/database/version; hata generic.`,vulnerabilityHint:`production kontrolü yerine enable yok; support açık; ...config sızıyor; 500’de stack.`,fixSummary:`diagnosticsEnabled değilse 404; sadece admin; whitelist alanlar; 500’de internal_error.`,labs:[4,5,7],checklist:[`Tanımla: yanlış enable + rol + secret dump`,`Göster: support erişimi / config sızıntısı`,`Düzelt: bayrak + admin + alan whitelist`,`Doğrula: kapalı=404, açık admin=200, hata logda`],defenseQuestions:[{id:`d1`,text:`Neden tüm config dönülmemeli?`,correct:!0,explain:`Session secret ve yollar sızar; sadece izinli alanlar.`}]},{id:`E`,title:`Yorum önizleme`,route:`POST /tickets/:id/comments/preview`,property:`Metin her zaman text; HTML/kod çalışmaz; bağlama özel output encoding.`,vulnerabilityHint:`Sadece <script> strip; EJS <%- %> unescaped — XSS kalır.`,fixSummary:`Escape et / <%= kullan; blacklist yerine encoding; üç bağlamı da güvenli bas.`,labs:[2],checklist:[`Tanımla: yetersiz sanitize + unescaped output`,`Göster: <img onerror=…> veya attribute kırılımı`,`Düzelt: doğru encoding`,`Doğrula: özel karakterler metin olarak görünür`],defenseQuestions:[{id:`e1`,text:`Neden sadece script silmek yetmez?`,correct:!0,explain:`Başka etiket/event/attribute bağlamları XSS üretir.`}]}],Mr=[{id:`ai-1`,title:`Prompt ve bağlam`,topic:`Prompt design`,steps:[{type:`story`,title:`Kural`,body:`İyi prompt: hedef, sınır, kabul kriteri, yasaklar. Belirsiz istek → iş planı → test edilebilir şartname.`},{type:`quiz`,title:`Quiz`,question:`Ajana görev verirken en kritik unsur?`,xp:20,options:[{id:`a`,text:`Mümkün olduğunca uzun prompt`,correct:!1,explain:`Uzun ≠ net. Sınır ve kabul kriteri şart.`},{id:`b`,text:`Net hedef + sınır + nasıl doğrulanacağı`,correct:!0,explain:`Sınırlı yetkilendirmenin özü: net hedef + sınır + doğrulama.`},{id:`c`,text:`Sadece “güzel yap” demek`,correct:!1,explain:`Ölçülemez; ajan sapar.`}]}]},{id:`ai-2`,title:`Spec → kod → test`,topic:`Verified delivery`,steps:[{type:`story`,title:`Zincir`,body:`Kabul kriteri → AI talimatı → kod → otomatik test. Happy path + error path. Bireysel raporda bu zinciri kanıtla.`},{type:`quiz`,title:`Quiz`,question:`Bireysel .md raporu nereye yüklenir?`,xp:15,options:[{id:`a`,text:`Takım reposuna commit`,correct:!1,explain:`Raporda: takım reposuna konmaz.`},{id:`b`,text:`Sadece Disco’ya`,correct:!0,explain:`PR’dan linklenmez; Disco alanı.`},{id:`c`,text:`Slack’e yapıştır`,correct:!1,explain:`Resmi teslim Disco.`}]}]},{id:`ai-3`,title:`Takım + VG`,topic:`Team & grade`,steps:[{type:`story`,title:`Not`,body:`G: 8 kriter. VG: alternatif karşılaştırma + risk testi + ölçülmüş süreç iyileştirmesi. AI kullanımı bekleniyor; her şeyi açıklayabilmelisin.`},{type:`quiz`,title:`Quiz`,question:`VG için hangisi gerekir?`,xp:20,options:[{id:`a`,text:`Daha fazla test sayısı`,correct:!1,explain:`Test sayısı notu belirlemez.`},{id:`b`,text:`G + alternatif/risk/süreç üçlüsü`,correct:!0,explain:`Kurs VG tanımı.`},{id:`c`,text:`AI kullanmamak`,correct:!1,explain:`AI bekleniyor.`}]}]}],Nr=[`Sorumluluk alanın ve sınırların`,`Bir kabul kriteri: spec → prompt → kod → kontrol`,`Somut prompt + neden o bağlam`,`Ajan ne yaptı / sınırlar / takip`,`Kabul / değişim / red örnekleri`,`Takım akışı + arkadaş PR incelemesi`,`Tekrar eden AI adımın`,`AI-native senin işinde ne demek`,`VG: alternatifler, risk testi, süreç iyileştirmesi`],Pr=`Slack typografik tırnakları kodda düz ASCII tırnaklara çevrildi; bağlantı işaretleri yalın URL yapıldı. Düz metin birebir.`,Fr=[{id:`slack-sakerhetstestning`,baslik:`Labb: Säkerhetstestning`,tarih:`2026-11-26`,kanal:`#cyber-for-devs-fall-2026`,kanalId:`C0BU72ARGE8`,ts:`1795697349.424719`,labId:`lab-6`,dersId:`cyber-v6`,sv:`Skickar här eftersom det bryts upp i Zoom:

Labb: Säkerhetstestning

Kör npm test för att köra testsviten. Dagens tester lägger ni till i tests/functional/app.test.ts. Utgå från testdata där Alice och Bob har rollen user och kontrollera att testfallen inte påverkar varandras tillstånd.

Skriv resultaten i tabellen längst ner. Kopiera tabellen till en textfil.

1. Lägg in tre tester
Öppna tests/functional/app.test.ts. Klistra in de här tre testerna ovanför den sista raden }); i filen:

it('lets alice change her display name', async () => {
  const alice = await loggedIn('alice');
  await alice.post('/profile').type('form')
    .send({ display_name: 'Alice Ny' }).expect(302);
  const profile = await alice.get('/profile').expect(200);
  expect(profile.text).toContain('Alice Ny');
});

it('does not let bob make himself admin', async () => {
  const bob = await loggedIn('bob');
  await bob.post('/profile').type('form')
    .send({ display_name: 'Bob', role: 'admin' });
  await bob.get('/admin/users').expect(403);
});

it('does not let bob make himself support', async () => {
  const bob = await loggedIn('bob');
  await bob.post('/profile').type('form')
    .send({ display_name: 'Bob', role: 'support' });
  await bob.get('/tickets/101').expect(403);
});

Kör npm test. Fyll i kolumnen Före i tabellen.

Går alla tre tester igenom redan nu? Kontrollera att er lösning från session 6 bara uppdaterar tillåtna fält. Om den gör det kan ni behålla den, markera steg 2 och 3 som ej aktuella i tabellen och gå vidare till steg 4.

2. Pröva kollegans åtgärd

Öppna src/routes/profile.ts. Leta upp router.post('/profile'. Klistra in det här överst i funktionen, direkt under raden som slutar med (request, response) => {

if (request.body.role === 'admin') {
  response.sendStatus(403);
  return;
}

Kör npm test. Fyll i kolumnen Kollegans åtgärd. Vilket test är fortfarande rött? Vad betyder det att Bob kan läsa ärende 101?

3. Åtgärda grundorsaken med en allowlist

I src/routes/profile.ts:

Ta bort kollegans if-sats från steg 2.

Ta bort hela blocket som börjar med const role =

Byt raden updateUserProfile(database, request.user.id, displayName, role); mot:

updateDisplayName(database, request.user.id, displayName);

Byt updateUserProfile mot updateDisplayName i import-raden överst i filen.

Kör npm test. Fyll i kolumnen Er åtgärd. Alla tre ska vara gröna.

4. Testa behörighetskontrollen för fakturor

Klistra in det här testet ovanför den sista raden }); i tests/functional/app.test.ts:

it('enforces invoice authorization across ID formats', async () => {
  const alice = await loggedIn('alice');
  const own = await alice.get('/invoices/1001').expect(200);
  expect(own.text).toContain('INV-2026-1001');
  for (const id of ['2001', '02001', '002001']) {
    const response = await alice.get('/invoices/' + id);
    expect([403, 404]).toContain(response.status);
    expect(response.text).not.toContain('INV-2026-2001');
  }
});

Kör npm test. Om testet går igenom, granska fakturarouten och kontrollera att behörighetsregeln är implementerad för varje faktura. Ett grönt test är inte ensamt ett bevis på att grundorsaken är åtgärdad.

Om testet är rött, undersök vilket anrop som gav fel resultat. Öppna src/routes/invoices.ts. Kontrollera behörigheten efter att fakturan har hämtats och ni har kontrollerat att den finns, men innan den visas. Ägaren och admin får läsa fakturan. Övriga användare ska nekas med 403 eller 404, enligt den regel ni valde i session 2. Kör npm test igen.

Kör till sist npm test en gång till och kontrollera att alla andra tester också är gröna.

TABELL

Test                                     Före   Kollegans åtgärd   Er åtgärd
lets alice change her display name
does not let bob make himself admin
does not let bob make himself support

Fakturatestet före:
Fakturatestet efter:

KLAR TIDIGT?

• Skriv ett test som kontrollerar att support fortfarande kan läsa ärende 201 och att Alice inte kan det.
• Varför kontrollerar vi Bobs behörighet efter profiländringen i stället för att bara kontrollera profilroutens statuskod?
• Kör testerna för examinationens områden A till C. Har varje område både ett positivt och ett negativt test?`,tr:`Zoom'da koptuğu için buraya gönderiyorum:

Lab: Güvenlik testi

Test paketini çalıştırmak için npm test kullanın. Bugünün testlerini tests/functional/app.test.ts dosyasına ekleyin. Alice ve Bob'un user rolünde olduğu test verisinden yola çıkın ve testlerin birbirinin durumunu etkilemediğinden emin olun.

Sonuçları en alttaki tabloya yazın. Tabloyu bir metin dosyasına kopyalayın.

1. Üç test ekleyin
tests/functional/app.test.ts dosyasını açın. Aşağıdaki üç testi, dosyadaki son }); satırının üstüne yapıştırın:

[Kod, İsveççe özgün metindeki ile aynıdır.]

npm test çalıştırın. Tabloda Före (Önce) sütununu doldurun.

Üç test şimdiden geçiyor mu? Session 6'daki çözümünüzün yalnızca izinli alanları güncellediğini kontrol edin. Öyleyse çözümü tutabilir, tabloda 2. ve 3. adımları "ej aktuella" (geçerli değil) işaretleyip 4. adıma geçebilirsiniz.

2. Bir arkadaşın düzeltmesini deneyin

src/routes/profile.ts dosyasını açın. router.post('/profile' satırını bulun. Şunu, (request, response) => { ile biten satırın hemen altına, fonksiyonun en üstüne yapıştırın:

[Kod, İsveççe özgün metindeki ile aynıdır.]

npm test çalıştırın. Tabloda Kollegans åtgärd (Arkadaşın düzeltmesi) sütununu doldurun. Hangi test hâlâ kırmızı? Bob'un 101 numaralı talebi okuyabilmesi ne anlama gelir?

3. Kök nedeni bir allowlist ile giderin

src/routes/profile.ts içinde:

2. adımdaki arkadaşın if deyimini silin.

const role = ile başlayan bloğun tamamını silin.

updateUserProfile(database, request.user.id, displayName, role); satırını şununla değiştirin:

updateDisplayName(database, request.user.id, displayName);

Dosyanın üstündeki import satırında updateUserProfile'ı updateDisplayName ile değiştirin.

npm test çalıştırın. Er åtgärd (Sizin düzeltmeniz) sütununu doldurun. Üçü de yeşil olmalı.

4. Faturalarda yetki kontrolünü test edin

Aşağıdaki testi tests/functional/app.test.ts dosyasındaki son }); satırının üstüne yapıştırın:

[Kod, İsveççe özgün metindeki ile aynıdır.]

npm test çalıştırın. Test geçiyorsa fatura route'unu inceleyin ve yetki kuralının her fatura için uygulandığını kontrol edin. Yeşil bir test, tek başına kök nedenin giderildiğinin kanıtı değildir.

Test kırmızıysa hangi çağrının yanlış sonuç verdiğini araştırın. src/routes/invoices.ts dosyasını açın. Yetkiyi, fatura alındıktan ve var olduğu doğrulandıktan sonra, gösterilmeden önce kontrol edin. Sahibi ve admin faturayı okuyabilir. Diğer kullanıcılar, session 2'de seçtiğiniz kurala göre 403 veya 404 ile reddedilmelidir. npm test'i yeniden çalıştırın.

Son olarak npm test'i bir kez daha çalıştırın ve diğer tüm testlerin de yeşil olduğunu kontrol edin.

TABLO

Test                                     Önce   Arkadaşın düzeltmesi   Sizin düzeltmeniz
lets alice change her display name
does not let bob make himself admin
does not let bob make himself support

Fatura testi önce:
Fatura testi sonra:

ERKEN BİTTİ Mİ?

• Support'un hâlâ 201 numaralı talebi okuyabildiğini, Alice'in ise okuyamadığını kontrol eden bir test yazın.
• Bob'un yetkisini profil değişikliğinden sonra neden kontrol ediyoruz; neden yalnızca profil route'unun durum koduna bakmıyoruz?
• Sınavın A–C alanları için testleri çalıştırın. Her alanda hem pozitif hem negatif bir test var mı?`,kaynak:{tur:`slack`,yol:`#cyber-for-devs-fall-2026`,tarih:`2026-11-26 13:49 CET`,not:`Emma De Silva · TS 1795697349.424719 · `+Pr}},{id:`slack-saker-felhantering`,baslik:`Labb: Säker felhantering`,tarih:`2026-12-01`,kanal:`#cyber-for-devs-fall-2026`,kanalId:`C0BU72ARGE8`,ts:`1796129130.138289`,labId:`lab-7`,dersId:`cyber-v7`,sv:`Dagens labb:

Labb: Säker felhantering

npm run dev startar SecureHub på http://127.0.0.1:3000. Loggen skrivs i samma terminalfönster, en rad per händelse. Efter varje ändring i koden: Stoppa med Ctrl+C och kör npm run dev igen.

npm test kör testerna i tests/functional/app.test.ts. Ett grönt test gick igenom. Ett rött test misslyckades.

Skriv svaren i mallen längst ner. Kopiera mallen till en textfil.

1. Påvisa
Öppna http://127.0.0.1:3000/debug/error i webbläsaren. Du behöver inte vara inloggad. Titta sedan i terminalen där npm run dev körs. Den sista raden är loggen för felet.

Logga sedan in som sara.support@example.test med lösenordet SecureHub!Sara1. Gå till Sök ärenden och sök på x') (x, apostrof, slutparentes). Titta på sidan och i terminalen igen.

Fyll i Före i mallen.

2. Lägg in två tester

Öppna tests/functional/app.test.ts. Klistra in de här två testerna ovanför den sista raden }); i filen:

it('hides internal error details from the user', async () => {
  const response = await request(app).get('/debug/error').expect(500);
  expect(response.text).toContain('Något gick fel. Försök igen senare.');
  expect(response.text).not.toContain('Deterministic internal error');
  expect(response.text).not.toContain('node_modules');
});

it('keeps the error details in the server log', async () => {
  await request(app).get('/debug/error').expect(500);
  const logged = logEntries.some(
    (entry) =>
      entry.level === 'error' &&
      String(entry.fields.stack).includes('Deterministic internal error'),
  );
  expect(logged).toBe(true);
});

Kör npm test. Båda testerna ska vara röda.

3. Byt errorHandler

Öppna src/middleware/errors.ts. Ersätt hela errorHandler, från raden export const errorHandler till och med den sista raden };, med det här:

export const errorHandler: ErrorRequestHandler = (
  error,
  request,
  response,
  next,
) => {
  if (response.headersSent) {
    next(error);
    return;
  }

  logger.error('Unhandled application error', {
    message: error instanceof Error ? error.message : 'Okänt fel',
    stack: error instanceof Error ? error.stack : undefined,
    method: request.method,
    path: request.path,
  });
  response.status(500).render('error', {
    message: 'Något gick fel. Försök igen senare.',
    status: 500,
  });
};

Kör npm test. Båda testerna ska nu vara gröna.

Starta om appen och gör om steg 1. Fyll i Efter i mallen.

4. Skriv en felpolicy

Skriv tre rader i mallen: Vad användaren får se, vad loggen ska innehålla, och vad användaren aldrig får se.

MALL

Före
/debug/error, användaren ser:
/debug/error, loggen får:
Sökningen x'), användaren ser:

Efter
/debug/error, användaren ser:
/debug/error, loggen får:
Sökningen x'), användaren ser:

Felpolicy
Användaren får se:
Loggen ska innehålla:
Användaren får aldrig se:

KLAR TIDIGT?

• Ge användaren ett fel-id. Skapa ett id med crypto.randomUUID() i errorHandler, lägg det i loggen och visa det på felsidan. Varför är det användbart när en användare kontaktar supporten?
• Om ett fel kastas mitt i en behörighetskontroll, vad svarar SecureHub då? Är det fail open eller fail closed?
• Diskutera: Om Sentry eller en annan loggtjänst slutar svara, hur ser ni till att SecureHub fortfarande kan svara användarna? Vilka gränser behöver felrapporteringen?
• Valfritt: PortSwigger-labben om informationsläckage i felmeddelanden. Länken finns i Disco.`,tr:`Bugünün labı:

Lab: Güvenli hata yönetimi

npm run dev, SecureHub'ı http://127.0.0.1:3000 adresinde başlatır. Log, aynı terminal penceresine, olay başına bir satır yazılır. Kodda her değişiklikten sonra: Ctrl+C ile durdurun ve npm run dev'i yeniden çalıştırın.

npm test, tests/functional/app.test.ts içindeki testleri çalıştırır. Yeşil bir test geçti. Kırmızı bir test başarısız oldu.

Yanıtları en alttaki şablona yazın. Şablonu bir metin dosyasına kopyalayın.

1. Göster (Påvisa)
Tarayıcıda http://127.0.0.1:3000/debug/error adresini açın. Giriş yapmış olmanız gerekmez. Sonra npm run dev'in çalıştığı terminale bakın. Son satır, hatanın logudur.

Ardından sara.support@example.test ile, SecureHub!Sara1 parolasıyla giriş yapın. "Sök ärenden"e gidin ve x') (x, kesme işareti, kapanış parantezi) arayın. Sayfaya ve terminale yeniden bakın.

Şablonda Före (Önce) bölümünü doldurun.

2. İki test ekleyin

tests/functional/app.test.ts dosyasını açın. Aşağıdaki iki testi, dosyadaki son }); satırının üstüne yapıştırın:

[Kod, İsveççe özgün metindeki ile aynıdır.]

npm test çalıştırın. Her iki test kırmızı olmalı.

3. errorHandler'ı değiştirin

src/middleware/errors.ts dosyasını açın. errorHandler'ın tamamını, export const errorHandler satırından son }; satırına kadar, şununla değiştirin:

[Kod, İsveççe özgün metindeki ile aynıdır.]

npm test çalıştırın. Her iki test artık yeşil olmalı.

Uygulamayı yeniden başlatın ve 1. adımı tekrarlayın. Şablonda Efter (Sonra) bölümünü doldurun.

4. Bir hata politikası yazın

Şablona üç satır yazın: Kullanıcının ne görebileceği, logun ne içermesi gerektiği ve kullanıcının asla ne görmemesi gerektiği.

ŞABLON

Önce
/debug/error, kullanıcı görür:
/debug/error, log alır:
x') araması, kullanıcı görür:

Sonra
/debug/error, kullanıcı görür:
/debug/error, log alır:
x') araması, kullanıcı görür:

Hata politikası
Kullanıcı görebilir:
Log şunları içermelidir:
Kullanıcı asla şunu görmemelidir:

ERKEN BİTTİ Mİ?

• Kullanıcıya bir hata kimliği verin. errorHandler içinde crypto.randomUUID() ile bir id oluşturun, loga ekleyin ve hata sayfasında gösterin. Bir kullanıcı support ile iletişime geçtiğinde bu neden işe yarar?
• Yetki kontrolünün ortasında bir hata fırlatılırsa SecureHub ne yanıt verir? Fail open mu, fail closed mu?
• Tartışın: Sentry veya başka bir log hizmeti yanıt vermezse, SecureHub'ın kullanıcılara yine de yanıt verebilmesini nasıl sağlarsınız? Hata raporlamasının sınırları neler olmalı?
• İsteğe bağlı: Hata iletilerinde bilgi sızıntısı üzerine PortSwigger labı. Bağlantı Disco'da.`,kaynak:{tur:`slack`,yol:`#cyber-for-devs-fall-2026`,tarih:`2026-12-01 13:45 CET`,not:`Emma De Silva · TS 1796129130.138289 · `+Pr}}];function Ir(e){return Fr.find(t=>t.id===e)}var Lr=[{id:`ai-dk1-d1`,kurs:`ai-native`,sira:101,baslik:`Proje Del 1 — Backend kayıt ve doğrulama (AK1–AK8)`,baslikOrijinal:`Del 1 — Backend: registrera och validera (AK1–AK8)`,ozet:`Kundserviceportalen backend’inde kayıt ve doğrulama. Kabul kriterleri AK1–AK8, SPECIFIKATION.md’den birebir.`,hedefler:[`AK1–AK8’i spec’ten uygulamak`,`Yunus bu parçanın önerilen sahibi (ARBETSFORDELNING)`],adimlar:[`SPECIFIKATION.md içinde AK1–AK8’i oku.`,`Alan doğrulayıcılarını ve createCase zincirini uygula.`,`Happy path, error path ve sınır durumlarını test et.`],sonuc:[`Kayıt ve doğrulama parçası, testler, bireysel raporda kanıt`],sinavBagi:[],notlar:[`Önerilen sahip: Yunus. Test dosyası: backend/tests/create.test.js.`,`Bireysel .md yalnızca Disco’ya; takım reposuna konmaz.`],kaynaklar:[{tur:`yerel`,yol:`~/Documents/kundportal-grupp8/SPECIFIKATION.md`,not:`Grupp 8 proje spesifikasyonu, birebir alıntı + tam Türkçe çeviri.`},{tur:`yerel`,yol:`~/Documents/kundportal-grupp8/docs/ARBETSFORDELNING.md`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Resmi Disco modül metni henüz yok; proje belgeleri Delkurs 1 sınav projesi ile ilgilidir (modül 8 teslimi).`}],modul:`Del 1 — Backend: registrera och validera (AK1–AK8)`,donem:`Delkurs 1 — Kundserviceportalen (Grupp 8)`,icerik:[{tip:`metin`,baslik:`Syfte / Amaç`,sv:`Syfte och bakgrund

Arbetsförmedlingen (en fiktiv kontext) tar emot kundärenden genom flera kanaler. Informationen hamnar på olika platser och handläggarna har svårt att få en gemensam överblick. Kundserviceportalen ska låta en handläggare registrera ett ärende, se vad det gäller och följa det genom ett enkelt arbetsflöde.

Endast påhittade kunduppgifter används.

Målgrupp: Handläggare i Arbetsförmedlingens kundtjänst.

Teknikval
- Frontend: JavaScript i en HTML-fil.
- Backend: Node.js med SQLite som databas.
- Tester: Vitest.
- Backend och frontend i samma projekt men i separata mappar. Varje mapp har en egen testmapp.
- Inga andra externa tjänster eller betaltjänster.`,tr:`Amaç ve arka plan

Arbetsförmedlingen (kurgusal bir bağlam) müşteri taleplerini birden fazla kanaldan alır. Bilgi farklı yerlere dağılır ve memurların ortak bir bakış elde etmesi zordur. Kundserviceportalen, bir memurun talep kaydetmesine, ne hakkında olduğunu görmesine ve basit bir iş akışında izlemesine olanak vermelidir.

Yalnızca uydurma müşteri bilgileri kullanılır.

Hedef kitle: Arbetsförmedlingen müşteri hizmetlerindeki memurlar.

Teknik seçimi
- Frontend: Bir HTML dosyasında JavaScript.
- Backend: Veritabanı olarak SQLite ile Node.js.
- Testler: Vitest.
- Backend ve frontend aynı projede ama ayrı klasörlerde. Her klasörün kendi test klasörü vardır.
- Başka dış hizmet veya ücretli hizmet yok.`},{tip:`metin`,baslik:`Datamodell / Veri modeli`,sv:`Datamodell

- Ärendenummer: Skapas av systemet. Unikt. Löpnummer "Årets årtal"-1, "Årets årtal"-2, "Årets årtal"-3 …
- Rubrik: Textfält, obligatoriskt, 1–100 tecken
- Beskrivning: Textarea, obligatoriskt, 1–5000 tecken
- Kategori: Dropdown, obligatoriskt. En av: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet: Dropdown, obligatoriskt. Heltal 1–5, där 1 är lägst och 5 högst
- Status: Dropdown, obligatoriskt. En av: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad: Skapas av systemet. Tidpunkt då ärendet skapades. Kan inte ändras.
- Deadline: Datum, obligatoriskt. Datum som inte har passerat

Statusarna är Nytt, Pågående, Väntar på kund och Avslutat. Man kan byta fritt mellan alla statusar (till exempel från Avslutat tillbaka till Pågående). Ingen historik över tidigare statusar sparas.

Ingår inte: Inloggning och behörigheter. Notiser eller e-post till kund. Historik över tidigare statusar.`,tr:`Veri modeli

- Ärendenummer (talep numarası): Sistem oluşturur. Benzersiz. Ardışık numara "Bulunduğunuz yıl"-1, "Bulunduğunuz yıl"-2, "Bulunduğunuz yıl"-3 …
- Rubrik (başlık): Metin alanı, zorunlu, 1–100 karakter
- Beskrivning (açıklama): Metin alanı, zorunlu, 1–5000 karakter
- Kategori: Açılır liste, zorunlu. Şunlardan biri: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet (öncelik): Açılır liste, zorunlu. 1–5 tam sayı; 1 en düşük, 5 en yüksek
- Status (durum): Açılır liste, zorunlu. Şunlardan biri: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad (oluşturulma): Sistem oluşturur. Talebin oluşturulduğu zaman. Değiştirilemez.
- Deadline: Tarih, zorunlu. Geçmemiş bir tarih

Durumlar Nytt, Pågående, Väntar på kund ve Avslutat’tır. Tüm durumlar arasında serbestçe geçilebilir (örneğin Avslutat’tan tekrar Pågående’ye). Önceki durumların geçmişi saklanmaz.

Kapsam dışı: Giriş ve yetkiler. Müşteriye bildirim veya e-posta. Önceki durumların geçmişi.`},{tip:`metin`,baslik:`Arbetsfördelning / İş bölümü`,sv:`Arbetsfördelning: fyra delar

Skelettet är uppdelat så att varje del har egna filer, egna acceptanskriterier och en egen testfil.

| Del | Innehåll | Acceptanskriterier | Förslag |
| 1 | Backend: registrera och validera | AK1–AK8 | Yunus |
| 2 | Backend: lagring, läsa och ändra | AK9–AK16 | Jonas |
| 3 | Frontend: registreringsformuläret | AK1–AK8 (gränssnittet) | Selin |
| 4 | Frontend: lista, detalj, status, redigering | AK10–AK16 (gränssnittet) | Katie |

Spelregler: Rör bara filer i din del. Skelettfiler ändras bara via en liten egen PR som någon annan granskar. Kontraktet mellan backend och frontend är API.md. En branch per del, små PR:er, och kör npm test innan ni pushar. Test först.`,tr:`İş bölümü: dört parça

İskelet öyle bölünmüştür ki her parçanın kendi dosyaları, kendi kabul kriterleri ve kendi test dosyası vardır.

| Del | İçerik | Kabul kriterleri | Öneri |
| 1 | Backend: kaydet ve doğrula | AK1–AK8 | Yunus |
| 2 | Backend: saklama, okuma ve değiştirme | AK9–AK16 | Jonas |
| 3 | Frontend: kayıt formu | AK1–AK8 (arayüz) | Selin |
| 4 | Frontend: liste, ayrıntı, durum, düzenleme | AK10–AK16 (arayüz) | Katie |

Kurallar: Yalnızca kendi parçandaki dosyalara dokun. İskelet dosyaları yalnızca başkasının incelediği küçük bir PR ile değişir. Backend ile frontend arasındaki sözleşme API.md’dir. Parça başına bir dal, küçük PR’ler, ve push’tan önce npm test. Önce test.`},{tip:`metin`,baslik:`AK1: Registrera ett giltigt ärende (happy path) / AK1: Geçerli bir talebi kaydet (happy path)`,sv:`Given: Formuläret är öppet och alla obligatoriska fält är giltiga.
When: Handläggaren klickar ”Registrera”.
Then: Ärendet sparas med ett unikt ärendenummer och en automatiskt skapad tidpunkt, och visas i ärendelistan.`,tr:`Given: Form açık ve tüm zorunlu alanlar geçerli.
When: Memur “Registrera”ya tıklar.
Then: Talep, benzersiz bir talep numarası ve otomatik oluşturulmuş bir zaman damgasıyla kaydedilir ve talep listesinde görünür.`},{tip:`metin`,baslik:`AK2: Obligatoriskt fält saknas (error path) / AK2: Zorunlu alan eksik (error path)`,sv:`Given: Formuläret är öppet.
When: Handläggaren klickar ”Registrera” med ett av de obligatoriska fälten tomt (rubrik, beskrivning, kategori, prioritet, status eller deadline).
Then: Inget ärende sparas, ärendelistan är oförändrad och ett meddelande vid det tomma fältet anger vilket fält som ska fyllas i, till exempel ”Rubrik måste fyllas i”.`,tr:`Given: Form açık.
When: Memur, zorunlu alanlardan biri boşken (rubrik, beskrivning, kategori, prioritet, status veya deadline) “Registrera”ya tıklar.
Then: Hiçbir talep kaydedilmez, liste değişmez ve boş alanın yanında hangi alanın doldurulması gerektiğini söyleyen bir ileti görünür, örneğin “Rubrik måste fyllas i”.`},{tip:`metin`,baslik:`AK3: Rubrikens längdgräns (gränsfall) / AK3: Başlık uzunluk sınırı (sınır durumu)`,sv:`Given: Formuläret är öppet och övriga fält är giltiga.
When: Handläggaren registrerar med en rubrik på exakt 100 tecken, och därefter med en rubrik på 101 tecken.
Then: Rubriken på 100 tecken godtas och ärendet sparas. Rubriken på 101 tecken avvisas med ett meddelande om högst 100 tecken, och inget ärende sparas.`,tr:`Given: Form açık ve diğer alanlar geçerli.
When: Memur tam 100 karakterlik bir başlıkla, ardından 101 karakterlik bir başlıkla kaydeder.
Then: 100 karakter kabul edilir ve talep kaydedilir. 101 karakter, en fazla 100 karakter iletisiyle reddedilir ve talep kaydedilmez.`},{tip:`metin`,baslik:`AK4: Beskrivningens längdgräns (gränsfall) / AK4: Açıklama uzunluk sınırı (sınır durumu)`,sv:`Given: Formuläret är öppet och övriga fält är giltiga.
When: Handläggaren registrerar med en beskrivning på exakt 5000 tecken, och därefter med 5001 tecken.
Then: 5000 tecken godtas. 5001 tecken avvisas med ett meddelande om högst 5000 tecken, och inget ärende sparas.`,tr:`Given: Form açık ve diğer alanlar geçerli.
When: Memur tam 5000 karakterlik bir açıklamayla, ardından 5001 karakterle kaydeder.
Then: 5000 karakter kabul edilir. 5001 karakter, en fazla 5000 karakter iletisiyle reddedilir ve talep kaydedilmez.`},{tip:`metin`,baslik:`AK5: Text med enbart mellanslag (gränsfall) / AK5: Yalnızca boşluk içeren metin (sınır durumu)`,sv:`Given: Formuläret är öppet.
When: Handläggaren anger enbart mellanslag i rubrik eller beskrivning.
Then: Fältet räknas som tomt: inget ärende sparas och samma meddelande som i AK2 visas.`,tr:`Given: Form açık.
When: Memur başlık veya açıklamaya yalnızca boşluk yazar.
Then: Alan boş sayılır: talep kaydedilmez ve AK2 ile aynı ileti gösterilir.`},{tip:`metin`,baslik:`AK6: Deadline saknas (error path) / AK6: Deadline yok (error path)`,sv:`Given: Formuläret är öppet och övriga fält är giltiga.
When: Handläggaren klickar ”Registrera” utan deadline.
Then: Inget ärende sparas och meddelandet ”Deadline måste fyllas i” visas.`,tr:`Given: Form açık ve diğer alanlar geçerli.
When: Memur deadline olmadan “Registrera”ya tıklar.
Then: Talep kaydedilmez ve “Deadline måste fyllas i” iletisi gösterilir.`},{tip:`metin`,baslik:`AK7: Deadline har passerat (error path) / AK7: Deadline geçmiş (error path)`,sv:`Given: Formuläret är öppet och övriga fält är giltiga.
When: Handläggaren anger ett datum före dagens datum och klickar ”Registrera”.
Then: Inget ärende sparas och meddelandet ”Deadline kan inte ligga före dagens datum” visas.`,tr:`Given: Form açık ve diğer alanlar geçerli.
When: Memur bugünden önceki bir tarih girip “Registrera”ya tıklar.
Then: Talep kaydedilmez ve “Deadline kan inte ligga före dagens datum” iletisi gösterilir.`},{tip:`metin`,baslik:`AK8: Deadline är dagens datum (gränsfall) / AK8: Deadline bugünün tarihi (sınır durumu)`,sv:`Given: Formuläret är öppet och övriga fält är giltiga.
When: Handläggaren anger dagens datum som deadline.
Then: Ärendet sparas.`,tr:`Given: Form açık ve diğer alanlar geçerli.
When: Memur deadline olarak bugünün tarihini girer.
Then: Talep kaydedilir.`}],gorevler:[{ad:`Del 1 (AK1–AK8) + bireysel rapor`,teslim:`disco`,durum:`Delkurs 1 sınav teslimi modül 8 ile bağlı; 13 Kas tarihi KURS-OZET’ten, Disco’da teyit et`}],eksik:!0,eksikNot:`TODO: kaynak yok — resmi Disco ödev yönergesi henüz çekilmedi. İçerik proje belgelerindendir.`},{id:`ai-dk1-d2`,kurs:`ai-native`,sira:102,baslik:`Proje Del 2 — Backend saklama, okuma ve güncelleme (AK9–AK16)`,baslikOrijinal:`Del 2 — Backend: lagring, läsa och ändra (AK9–AK16)`,ozet:`Saklama, liste, ayrıntı, durum ve düzenleme API’leri. AK9–AK16 birebir SPECIFIKATION.md’den.`,hedefler:[`AK9–AK16 ve API sözleşmesi`,`Önerilen sahip: Jonas`],adimlar:[`AK9–AK16 ve API.md’yi oku.`,`Saklama katmanı ve endpoint’leri uygula.`,`Doğrulama planına göre test et.`],sonuc:[`Backend Del 2, AK matrisi, PR inceleme notu`],sinavBagi:[],notlar:[`Önerilen sahip: Jonas. Del 1’deki alan doğrulayıcılarını yeniden kullanır.`],kaynaklar:[{tur:`yerel`,yol:`~/Documents/kundportal-grupp8/SPECIFIKATION.md`,not:`Grupp 8 proje spesifikasyonu, birebir alıntı + tam Türkçe çeviri.`},{tur:`yerel`,yol:`~/Documents/kundportal-grupp8/docs/ARBETSFORDELNING.md`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Resmi Disco modül metni henüz yok; proje belgeleri Delkurs 1 sınav projesi ile ilgilidir (modül 8 teslimi).`}],modul:`Del 2 — Backend: lagring, läsa och ändra (AK9–AK16)`,donem:`Delkurs 1 — Kundserviceportalen (Grupp 8)`,icerik:[{tip:`metin`,baslik:`Datamodell / Veri modeli`,sv:`Datamodell

- Ärendenummer: Skapas av systemet. Unikt. Löpnummer "Årets årtal"-1, "Årets årtal"-2, "Årets årtal"-3 …
- Rubrik: Textfält, obligatoriskt, 1–100 tecken
- Beskrivning: Textarea, obligatoriskt, 1–5000 tecken
- Kategori: Dropdown, obligatoriskt. En av: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet: Dropdown, obligatoriskt. Heltal 1–5, där 1 är lägst och 5 högst
- Status: Dropdown, obligatoriskt. En av: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad: Skapas av systemet. Tidpunkt då ärendet skapades. Kan inte ändras.
- Deadline: Datum, obligatoriskt. Datum som inte har passerat

Statusarna är Nytt, Pågående, Väntar på kund och Avslutat. Man kan byta fritt mellan alla statusar (till exempel från Avslutat tillbaka till Pågående). Ingen historik över tidigare statusar sparas.

Ingår inte: Inloggning och behörigheter. Notiser eller e-post till kund. Historik över tidigare statusar.`,tr:`Veri modeli

- Ärendenummer (talep numarası): Sistem oluşturur. Benzersiz. Ardışık numara "Bulunduğunuz yıl"-1, "Bulunduğunuz yıl"-2, "Bulunduğunuz yıl"-3 …
- Rubrik (başlık): Metin alanı, zorunlu, 1–100 karakter
- Beskrivning (açıklama): Metin alanı, zorunlu, 1–5000 karakter
- Kategori: Açılır liste, zorunlu. Şunlardan biri: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet (öncelik): Açılır liste, zorunlu. 1–5 tam sayı; 1 en düşük, 5 en yüksek
- Status (durum): Açılır liste, zorunlu. Şunlardan biri: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad (oluşturulma): Sistem oluşturur. Talebin oluşturulduğu zaman. Değiştirilemez.
- Deadline: Tarih, zorunlu. Geçmemiş bir tarih

Durumlar Nytt, Pågående, Väntar på kund ve Avslutat’tır. Tüm durumlar arasında serbestçe geçilebilir (örneğin Avslutat’tan tekrar Pågående’ye). Önceki durumların geçmişi saklanmaz.

Kapsam dışı: Giriş ve yetkiler. Müşteriye bildirim veya e-posta. Önceki durumların geçmişi.`},{tip:`metin`,baslik:`AK9: Ärenden finns kvar efter omstart (happy path) / AK9: Yeniden başlatmadan sonra talepler durur (happy path)`,sv:`Given: Ett ärende har registrerats.
When: Applikationen startas om (databasen öppnas på nytt).
Then: Ärendet finns kvar med samma uppgifter, samma ärendenummer och samma skapad-tidpunkt.`,tr:`Given: Bir talep kaydedilmiştir.
When: Uygulama yeniden başlatılır (veritabanı yeniden açılır).
Then: Talep aynı bilgilerle, aynı numara ve aynı oluşturulma zamanıyla durur.`},{tip:`metin`,baslik:`AK10: Lista över ärenden (happy path) / AK10: Talep listesi (happy path)`,sv:`Given: Det finns flera registrerade ärenden.
When: Handläggaren öppnar ärendelistan.
Then: Alla ärenden visas i listan.`,tr:`Given: Birden fazla kayıtlı talep vardır.
When: Memur talep listesini açar.
Then: Tüm talepler listede görünür.`},{tip:`metin`,baslik:`AK11: Detaljer för ett ärende (happy path) / AK11: Bir talebin ayrıntıları (happy path)`,sv:`Given: Ärendelistan visas.
When: Handläggaren väljer ett ärende.
Then: Alla ärendets fält visas: ärendenummer, rubrik, beskrivning, kategori, prioritet, status, skapad-tidpunkt och deadline.`,tr:`Given: Talep listesi görünür.
When: Memur bir talep seçer.
Then: Talebin tüm alanları gösterilir: talep numarası, başlık, açıklama, kategori, öncelik, durum, oluşturulma zamanı ve deadline.`},{tip:`metin`,baslik:`AK12: Ändra status (happy path) / AK12: Durumu değiştir (happy path)`,sv:`Given: Ett ärende har status Nytt.
When: Handläggaren väljer status Pågående och bekräftar.
Then: Ärendet visas med status Pågående, och statusen finns kvar när applikationen startas om.`,tr:`Given: Bir talebin durumu Nytt’tir.
When: Memur Pågående durumunu seçer ve onaylar.
Then: Talep Pågående durumuyla görünür ve uygulama yeniden başlatıldığında durum durur.`},{tip:`metin`,baslik:`AK13: Ogiltig status avvisas (error path) / AK13: Geçersiz durum reddedilir (error path)`,sv:`Given: Ett ärende har status Nytt.
When: Ett statusvärde som inte är ett av de fyra tillåtna skickas in.
Then: Ändringen avvisas med ett begripligt felmeddelande och ärendets status är fortfarande Nytt.`,tr:`Given: Bir talebin durumu Nytt’tir.
When: İzinli dört değerden biri olmayan bir durum gönderilir.
Then: Değişiklik anlaşılır bir hata iletisiyle reddedilir ve talebin durumu hâlâ Nytt’tir.`},{tip:`metin`,baslik:`AK14: Ändra ett fält (happy path) / AK14: Bir alanı değiştir (happy path)`,sv:`Given: Ett ärende finns med kategori ”Övrigt” och prioritet 2.
When: Handläggaren ändrar kategori till ”Ersättning och stöd” och prioritet till 4 och sparar.
Then: Ärendet visar de nya värdena, övriga fält är oförändrade, och ändringen finns kvar efter omstart.`,tr:`Given: “Övrigt” kategorili ve önceliği 2 olan bir talep vardır.
When: Memur kategoriyi “Ersättning och stöd”, önceliği 4 yapıp kaydeder.
Then: Talep yeni değerleri gösterir, diğer alanlar değişmez ve değişiklik yeniden başlatmadan sonra durur.`},{tip:`metin`,baslik:`AK15: Ogiltig ändring avvisas (error path) / AK15: Geçersiz değişiklik reddedilir (error path)`,sv:`Given: Ett ärende finns.
When: Handläggaren tömmer rubriken, eller anger prioritet 6, eller en kategori som inte finns i listan, och sparar.
Then: Ändringen avvisas med ett begripligt felmeddelande och ärendets sparade uppgifter är oförändrade.`,tr:`Given: Bir talep vardır.
When: Memur başlığı boşaltır, veya öncelik 6 girer, veya listede olmayan bir kategori yazıp kaydeder.
Then: Değişiklik anlaşılır bir hata iletisiyle reddedilir ve kaydedilmiş bilgiler değişmez.`},{tip:`metin`,baslik:`AK16: Fält som inte kan ändras (error path) / AK16: Değiştirilemeyen alanlar (error path)`,sv:`Given: Ett ärende finns.
When: Någon försöker ändra ärendenummer eller skapad-tidpunkt.
Then: Ändringen avvisas eller ignoreras, och värdena är oförändrade.`,tr:`Given: Bir talep vardır.
When: Biri talep numarasını veya oluşturulma zamanını değiştirmeyi dener.
Then: Değişiklik reddedilir veya yok sayılır ve değerler değişmez.`}],gorevler:[{ad:`Del 2 (AK9–AK16)`,teslim:`disco`,durum:`Delkurs 1 sınav teslimi modül 8 ile bağlı; 13 Kas tarihi KURS-OZET’ten, Disco’da teyit et`}],eksik:!0,eksikNot:`TODO: kaynak yok — resmi Disco ödev yönergesi henüz çekilmedi. İçerik proje belgelerindendir.`},{id:`ai-dk1-d3`,kurs:`ai-native`,sira:103,baslik:`Proje Del 3 — Frontend kayıt formu`,baslikOrijinal:`Del 3 — Frontend: registreringsformulär (AK1–AK8, gränssnittet)`,ozet:`Kayıt formu arayüzü; AK1–AK8’in kullanıcı arayüzü tarafı. Spec ve iş bölümünden.`,hedefler:[`Form alanları ve hata iletileri (İsveççe)`,`API ile doğru entegrasyon`,`Önerilen sahip: Selin`],adimlar:[`Kayıt formunu spec’e göre kur.`,`Backend hatalarını kullanıcıya net göster.`,`Yalnızca DEL 3 bölgesine dokun (frontend/index.html).`],sonuc:[`Çalışan kayıt formu, doğrulanmış hata yolları`],sinavBagi:[],notlar:[`Önerilen sahip: Selin. Frontend tek dosyadır; DEL 3 işaretli bölge.`],kaynaklar:[{tur:`yerel`,yol:`~/Documents/kundportal-grupp8/SPECIFIKATION.md`,not:`Grupp 8 proje spesifikasyonu, birebir alıntı + tam Türkçe çeviri.`},{tur:`yerel`,yol:`~/Documents/kundportal-grupp8/docs/ARBETSFORDELNING.md`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Resmi Disco modül metni henüz yok; proje belgeleri Delkurs 1 sınav projesi ile ilgilidir (modül 8 teslimi).`}],modul:`Del 3 — Frontend: registreringsformulär (AK1–AK8, gränssnittet)`,donem:`Delkurs 1 — Kundserviceportalen (Grupp 8)`,icerik:[{tip:`metin`,baslik:`Syfte / Amaç`,sv:`Syfte och bakgrund

Arbetsförmedlingen (en fiktiv kontext) tar emot kundärenden genom flera kanaler. Informationen hamnar på olika platser och handläggarna har svårt att få en gemensam överblick. Kundserviceportalen ska låta en handläggare registrera ett ärende, se vad det gäller och följa det genom ett enkelt arbetsflöde.

Endast påhittade kunduppgifter används.

Målgrupp: Handläggare i Arbetsförmedlingens kundtjänst.

Teknikval
- Frontend: JavaScript i en HTML-fil.
- Backend: Node.js med SQLite som databas.
- Tester: Vitest.
- Backend och frontend i samma projekt men i separata mappar. Varje mapp har en egen testmapp.
- Inga andra externa tjänster eller betaltjänster.`,tr:`Amaç ve arka plan

Arbetsförmedlingen (kurgusal bir bağlam) müşteri taleplerini birden fazla kanaldan alır. Bilgi farklı yerlere dağılır ve memurların ortak bir bakış elde etmesi zordur. Kundserviceportalen, bir memurun talep kaydetmesine, ne hakkında olduğunu görmesine ve basit bir iş akışında izlemesine olanak vermelidir.

Yalnızca uydurma müşteri bilgileri kullanılır.

Hedef kitle: Arbetsförmedlingen müşteri hizmetlerindeki memurlar.

Teknik seçimi
- Frontend: Bir HTML dosyasında JavaScript.
- Backend: Veritabanı olarak SQLite ile Node.js.
- Testler: Vitest.
- Backend ve frontend aynı projede ama ayrı klasörlerde. Her klasörün kendi test klasörü vardır.
- Başka dış hizmet veya ücretli hizmet yok.`},{tip:`metin`,baslik:`Datamodell / Veri modeli`,sv:`Datamodell

- Ärendenummer: Skapas av systemet. Unikt. Löpnummer "Årets årtal"-1, "Årets årtal"-2, "Årets årtal"-3 …
- Rubrik: Textfält, obligatoriskt, 1–100 tecken
- Beskrivning: Textarea, obligatoriskt, 1–5000 tecken
- Kategori: Dropdown, obligatoriskt. En av: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet: Dropdown, obligatoriskt. Heltal 1–5, där 1 är lägst och 5 högst
- Status: Dropdown, obligatoriskt. En av: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad: Skapas av systemet. Tidpunkt då ärendet skapades. Kan inte ändras.
- Deadline: Datum, obligatoriskt. Datum som inte har passerat

Statusarna är Nytt, Pågående, Väntar på kund och Avslutat. Man kan byta fritt mellan alla statusar (till exempel från Avslutat tillbaka till Pågående). Ingen historik över tidigare statusar sparas.

Ingår inte: Inloggning och behörigheter. Notiser eller e-post till kund. Historik över tidigare statusar.`,tr:`Veri modeli

- Ärendenummer (talep numarası): Sistem oluşturur. Benzersiz. Ardışık numara "Bulunduğunuz yıl"-1, "Bulunduğunuz yıl"-2, "Bulunduğunuz yıl"-3 …
- Rubrik (başlık): Metin alanı, zorunlu, 1–100 karakter
- Beskrivning (açıklama): Metin alanı, zorunlu, 1–5000 karakter
- Kategori: Açılır liste, zorunlu. Şunlardan biri: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet (öncelik): Açılır liste, zorunlu. 1–5 tam sayı; 1 en düşük, 5 en yüksek
- Status (durum): Açılır liste, zorunlu. Şunlardan biri: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad (oluşturulma): Sistem oluşturur. Talebin oluşturulduğu zaman. Değiştirilemez.
- Deadline: Tarih, zorunlu. Geçmemiş bir tarih

Durumlar Nytt, Pågående, Väntar på kund ve Avslutat’tır. Tüm durumlar arasında serbestçe geçilebilir (örneğin Avslutat’tan tekrar Pågående’ye). Önceki durumların geçmişi saklanmaz.

Kapsam dışı: Giriş ve yetkiler. Müşteriye bildirim veya e-posta. Önceki durumların geçmişi.`},{tip:`metin`,baslik:`Koppling / Bağlantı`,sv:`Registrera och validera: AK1–AK5. Kompletterande funktion (deadline): AK6–AK8. Begripligt besked vid fel: AK2, AK3, AK4, AK6, AK7.`,tr:`Kaydet ve doğrula: AK1–AK5. Tamamlayıcı işlev (deadline): AK6–AK8. Hatalarda anlaşılır ileti: AK2, AK3, AK4, AK6, AK7.`}],gorevler:[{ad:`Del 3 kayıt formu`,teslim:`disco`,durum:`Delkurs 1 sınav teslimi modül 8 ile bağlı; 13 Kas tarihi KURS-OZET’ten, Disco’da teyit et`}],eksik:!0,eksikNot:`TODO: kaynak yok — resmi Disco ödev yönergesi henüz çekilmedi. İçerik proje belgelerindendir.`},{id:`ai-dk1-d4`,kurs:`ai-native`,sira:104,baslik:`Proje Del 4 — Frontend liste, ayrıntı, durum, düzenleme`,baslikOrijinal:`Del 4 — Frontend: lista, detalj, status, redigering (AK10–AK16, gränssnittet)`,ozet:`Liste, ayrıntı, durum değiştirme ve düzenleme ekranları. AK10–AK16’nın arayüz tarafı.`,hedefler:[`Uçtan uca kullanıcı akışı`,`Durum geçişlerinin arayüzde tutarlı olması`,`Önerilen sahip: Katie`],adimlar:[`Liste, ayrıntı ve düzenleme ekranlarını bağla.`,`Durum eylemlerini test et.`,`Demo notlarını hazırla (DEMO-NOTLAR.md).`],sonuc:[`Uçtan uca portal akışı, demo`],sinavBagi:[],notlar:[`Önerilen sahip: Katie. 19 Kas 2026’da Matilda demo kaydının Disco’ya yüklenmesini istedi.`],kaynaklar:[{tur:`yerel`,yol:`~/Documents/kundportal-grupp8/SPECIFIKATION.md`,not:`Grupp 8 proje spesifikasyonu, birebir alıntı + tam Türkçe çeviri.`},{tur:`yerel`,yol:`~/Documents/kundportal-grupp8/docs/ARBETSFORDELNING.md`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Resmi Disco modül metni henüz yok; proje belgeleri Delkurs 1 sınav projesi ile ilgilidir (modül 8 teslimi).`}],modul:`Del 4 — Frontend: lista, detalj, status, redigering (AK10–AK16, gränssnittet)`,donem:`Delkurs 1 — Kundserviceportalen (Grupp 8)`,icerik:[{tip:`metin`,baslik:`Datamodell / Veri modeli`,sv:`Datamodell

- Ärendenummer: Skapas av systemet. Unikt. Löpnummer "Årets årtal"-1, "Årets årtal"-2, "Årets årtal"-3 …
- Rubrik: Textfält, obligatoriskt, 1–100 tecken
- Beskrivning: Textarea, obligatoriskt, 1–5000 tecken
- Kategori: Dropdown, obligatoriskt. En av: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet: Dropdown, obligatoriskt. Heltal 1–5, där 1 är lägst och 5 högst
- Status: Dropdown, obligatoriskt. En av: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad: Skapas av systemet. Tidpunkt då ärendet skapades. Kan inte ändras.
- Deadline: Datum, obligatoriskt. Datum som inte har passerat

Statusarna är Nytt, Pågående, Väntar på kund och Avslutat. Man kan byta fritt mellan alla statusar (till exempel från Avslutat tillbaka till Pågående). Ingen historik över tidigare statusar sparas.

Ingår inte: Inloggning och behörigheter. Notiser eller e-post till kund. Historik över tidigare statusar.`,tr:`Veri modeli

- Ärendenummer (talep numarası): Sistem oluşturur. Benzersiz. Ardışık numara "Bulunduğunuz yıl"-1, "Bulunduğunuz yıl"-2, "Bulunduğunuz yıl"-3 …
- Rubrik (başlık): Metin alanı, zorunlu, 1–100 karakter
- Beskrivning (açıklama): Metin alanı, zorunlu, 1–5000 karakter
- Kategori: Açılır liste, zorunlu. Şunlardan biri: Anmälan och inskrivning, Aktivitetsrapport, Ersättning och stöd, Jobb och sökning, Utbildning och insatser, Digital tjänst och inloggning, Övrigt
- Prioritet (öncelik): Açılır liste, zorunlu. 1–5 tam sayı; 1 en düşük, 5 en yüksek
- Status (durum): Açılır liste, zorunlu. Şunlardan biri: Nytt, Pågående, Väntar på kund, Avslutat
- Skapad (oluşturulma): Sistem oluşturur. Talebin oluşturulduğu zaman. Değiştirilemez.
- Deadline: Tarih, zorunlu. Geçmemiş bir tarih

Durumlar Nytt, Pågående, Väntar på kund ve Avslutat’tır. Tüm durumlar arasında serbestçe geçilebilir (örneğin Avslutat’tan tekrar Pågående’ye). Önceki durumların geçmişi saklanmaz.

Kapsam dışı: Giriş ve yetkiler. Müşteriye bildirim veya e-posta. Önceki durumların geçmişi.`},{tip:`metin`,baslik:`Individuell redovisning / Bireysel rapor`,sv:`Individuell redovisning — Yunus Dogan

Rubriker i rapporten (individuell-redovisning-yunus-dogan.md):
1. Vad jag ansvarade för och hur jag avgränsade
2. Spec-driven development: AK7 från spec till kontroll
3. Prompting och kontextstyrning
4. Agentic development i mitt moment
5. Vad jag accepterade, ändrade eller avvisade
6. AI i kodning, test och felsökning
7. Teamets arbetsflöde, samarbete och granskning
8. Mitt återkommande AI-stödda moment
9. Vad AI-native utveckling innebär för mig
VG-fördjupningar
Kända begränsningar i mitt bidrag

Rapporten lämnas på Disco, inte i teamets repo (befintlig panelanteckning + KURS-OZET.md).`,tr:`Bireysel rapor — Yunus Dogan

Rapordaki başlıklar (individuell-redovisning-yunus-dogan.md):
1. Neden sorumluydum ve nasıl sınırladım
2. Spec odaklı geliştirme: AK7’den kontrole
3. Prompt ve bağlam yönetimi
4. Benim parçamdaki ajanlı geliştirme
5. Neyi kabul ettim, değiştirdim veya reddettim
6. Kodlama, test ve hata ayıklamada AI
7. Takımın iş akışı, işbirliği ve inceleme
8. Tekrarlayan AI destekli adımım
9. AI-native geliştirme benim için ne demek
VG derinleştirmeleri
Katkımdaki bilinen sınırlar

Rapor Disco’ya teslim edilir, takım reposuna konmaz (mevcut panel notu + KURS-OZET.md).`}],gorevler:[{ad:`Del 4 arayüz + demo kaydı (Disco, 19 Kas isteği)`,teslim:`disco`,durum:`Delkurs 1 sınav teslimi modül 8 ile bağlı; 13 Kas tarihi KURS-OZET’ten, Disco’da teyit et`}],eksik:!0,eksikNot:`TODO: kaynak yok — resmi Disco ödev yönergesi henüz çekilmedi. İçerik proje belgelerindendir.`}],Rr={"ai-m9":{icerik:[{tip:`metin`,baslik:`Disco · Examination i delkurs 2 - granska Mina kursresultat (AI Native, modul 9, PROJECT BRIEF) / ⭐ ÖNEMLİ SINAV — Alt kurs 2 sınavı: "Mina kursresultat" (Benim kurs sonuçlarım) uygulamasını incele (AI Native, Modül 9, PROJE BRİFİ)`,sv:`Examination i delkurs 2 - granska Mina kursresultat (AI Native, modul 9, PROJECT BRIEF)
Attachment: mina-kursresultat-kursexamination.zip (26 KB) https://cdn.disco.co/media/mina-kursresultat-kursexamination_6993d899-08ab-4e76-93f2-64726f4bd15b.zip
Deadline: söndag 13 december 2026 kl. 23.59 (inlämning i Disco)

Vi tar över Mina kursresultat, en app som ett utvecklingsteam har tagit fram med AI-stöd. I appen ska en student kunna logga in, se sina egna publicerade kursresultat, läsa lärarens återkoppling och logga ut. Varje student ska bara kunna komma åt sina egna uppgifter.

Din uppgift är att granska appen med AI, bedöma vilka brister som är viktigast och genomföra ett avgränsat urval förbättringar. Använd projektets README för att starta appen lokalt. I projektet skapas konton och kursresultat.

## 1. Granska appen och teamets arbetssätt
Börja med att använda appen och jämföra vad som händer med vad du förväntar dig. Undersök koden, testerna och teamets anteckningar där de hjälper dig att förstå när du hittar något. Använd AI som stöd i någon del av granskningen och kontrollera förslagen mot det du själv kan se i appen eller projektet.

För dina viktigaste fynd, beskriv hur de går att framkalla eller återskapa, vem som påverkas och under vilka förutsättningar problemet spelar roll.

## 2. Prioritera och förbättra
Välj vilka brister du vill åtgärda och motivera ordningen. Väg konsekvenserna mot nyttan och arbetet som krävs. Beskriv också någon brist som du låter vänta och varför. Genomför de valda förbättringarna och visa var ändringarna finns.

## 3. Verifiera resultatet
Visa vad som hände före ändringen och vad som händer när du upprepar kontrollen efteråt. Kontrollera också att ett relevant befintligt flöde fortfarande fungerar. Välj kontroll efter vad du har ändrat, till exempel ett manuellt prov, ett automatiserat test eller ett genomspelat exempel för en ändrad arbetsrutin. Ge tillräckligt med information för att någon annan ska kunna upprepa kontrollen.

## 4. Resonera om AI och ansvar
Beskriv ett konkret tillfälle då AI hjälpte dig, hur du bedömde förslaget och vilket beslut du tog själv. Föreslå en förändring i teamets arbetssätt och hur teamet kan följa upp om den gör skillnad. Om appen skulle hantera riktiga kursresultat, vilken fråga om datahantering eller ansvar skulle teamet behöva reda ut innan det använder ett externt AI-verktyg?

## Underlag för bedömning
Redovisa dina ändringar tillsammans med ett kort underlag som visar dina viktigaste fynd, prioriteringar, kontrollresultat och reflektion om AI. Bedömningen bygger på ditt praktiska arbete, hur du motiverar dina val och vilka belägg du har för att förbättringarna fungerar.

## Inlämning
Lämna in din redovisning i Disco här senast söndag 13 december 2026 kl. 23.59.

(Note: no separate "grading criteria" section is on this page beyond "Underlag för bedömning"; the Examination collection / Kursplan pages may hold formal criteria.)`,tr:`⭐ ÖNEMLİ SINAV — Alt kurs 2 sınavı: "Mina kursresultat" (Benim kurs sonuçlarım) uygulamasını incele (AI Native, Modül 9, PROJE BRİFİ)

Ek dosya: mina-kursresultat-kursexamination.zip (26 KB) — indirme bağlantısı yukarıda.
SON TARİH: 13 Aralık 2026 Pazar, saat 23.59 (Disco’ya teslim)

Mina kursresultat uygulamasını devralıyoruz. Bu, bir geliştirme ekibinin yapay zekâ desteğiyle yaptığı bir uygulama. Uygulamada bir öğrenci giriş yapabilmeli, kendi yayınlanmış kurs sonuçlarını görmeli, öğretmenin geri bildirimini okumalı ve çıkış yapabilmeli. Her öğrenci yalnızca kendi bilgilerine ulaşabilmeli.

Senin görevin: uygulamayı yapay zekâ ile incelemek, hangi eksiklerin en önemli olduğuna karar vermek ve sınırlı sayıda iyileştirmeyi yapmak. Uygulamayı yerelde başlatmak için projenin README dosyasını kullan. Projede hesaplar ve kurs sonuçları oluşturuluyor.

## 1. Uygulamayı ve ekibin çalışma şeklini incele
Önce uygulamayı kullan ve ne olduğunu, senin beklediğinle karşılaştır. Bir şey bulduğunda anlamana yardımcı oluyorsa kodu, testleri ve ekibin notlarını da incele. İncelemenin bir kısmında yapay zekâyı yardımcı olarak kullan ve onun önerilerini, uygulamada ya da projede kendi gördüklerinle karşılaştırıp kontrol et.

En önemli bulgularının her biri için şunu anlat: nasıl ortaya çıkarılır veya tekrar üretilir, kimi etkiler ve sorun hangi koşullarda önem kazanır.

## 2. Önceliklendir ve iyileştir
Hangi eksikleri düzelteceğini seç ve sıralamayı gerekçelendir. Sonuçların ağırlığını, faydayı ve gereken emeği tartarak karar ver. Ayrıca beklemeye bıraktığın bir eksiği ve nedenini de anlat. Seçtiğin iyileştirmeleri yap ve değişikliklerin nerede olduğunu göster.

## 3. Sonucu doğrula
Değişiklikten önce ne olduğunu ve sonra kontrolü tekrarlayınca ne olduğunu göster. Ayrıca ilgili mevcut bir akışın hâlâ çalıştığını kontrol et. Kontrolü neyi değiştirdiğine göre seç: örneğin elle deneme, otomatik test veya değişen bir iş yöntemi için baştan sona işlenmiş bir örnek. Başka birinin kontrolü tekrarlayabilmesi için yeterli bilgi ver.

## 4. Yapay zekâ ve sorumluluk üzerine düşün
Yapay zekânın sana yardım ettiği somut bir durumu, öneriyi nasıl değerlendirdiğini ve hangi kararı kendin verdiğini anlat. Ekibin çalışma şeklinde bir değişiklik öner ve ekibin bunun fark yaratıp yaratmadığını nasıl takip edebileceğini yaz. Uygulama gerçek kurs sonuçlarını işleseydi, ekibin dış bir yapay zekâ aracı kullanmadan önce veri işleme veya sorumluluk açısından hangi soruyu çözmesi gerekirdi?

## Değerlendirme için dayanak
Değişikliklerini, en önemli bulgularını, önceliklerini, kontrol sonuçlarını ve yapay zekâ üzerine düşüncelerini gösteren kısa bir belgeyle birlikte teslim et. Değerlendirme; pratik çalışmana, seçimlerini nasıl gerekçelendirdiğine ve iyileştirmelerin işe yaradığına dair kanıtlarına dayanır.

## Teslim
Teslimini Disco’da en geç 13 Aralık 2026 Pazar saat 23.59’a kadar buradan yap.

(Not: Bu sayfada "Underlag för bedömning" dışında ayrı bir not kriteri bölümü yok; resmi kriterler Examination koleksiyonunda / Kursplan sayfalarında olabilir.)`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=bdbacf82-b3a9-454d-b11b-feca6e07158c`},{tip:`link`,baslik:`Mina Kursresultat — kurs sınavı zip dosyası / Ek: mina-kursresultat-kursexamination.zip (Teslim: 13 Aralık 2026 23.59)`,sv:`Ladda ner zip-filen med appen. Inlämning i Disco senast söndag 13 december 2026 kl. 23.59.`,tr:`Uygulamanın zip dosyasını indir. Teslim: en geç 13 Aralık 2026 Pazar saat 23.59’a kadar Disco’da.`,url:`https://cdn.disco.co/media/mina-kursresultat-kursexamination_6993d899-08ab-4e76-93f2-64726f4bd15b.zip`},{tip:`metin`,baslik:`Disco · Modul 9 – Introduktion och läromål / Modül 9 – Giriş ve öğrenme hedefleri`,sv:`Modul 9 – Introduktion och läromål

Nu börjar delkursen Kvalitet, säkerhet och riskhantering i AI-stödd utveckling. Vi bygger vidare på utvecklingsmetodiken och undersöker vilka risker som behöver hanteras när vi använder AI i arbetet.

Veckans tema är riskbedömning vid externa AI-tjänster, datasäkerhet och känslig information. På tisdag utgår vi från ett system som vi vill integrera med en AI-tjänst. Vi undersöker verksamhetens behov, vilka krav och juridiska frågor som behöver klarläggas och hur koden kan anpassas. På torsdag gästas vi av Almir Aljic från Microsoft, som föreläser i en timme om cybersäkerhet och AI.

## Lärandemål
Under veckan introducerar och tränar vi följande mål. Vi fortsätter att utveckla och tillämpa förmågorna genom delkursen:

- Redogöra för nyttor och begränsningar med AI i mjukvaruutveckling
- Redogöra för grundläggande säkerhets- och dataskyddsaspekter vid AI-användning
- Identifiera säkerhetsrisker och tillämpa grundläggande skyddsåtgärder
- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Ta ansvar för säker och ansvarsfull användning av AI i projekt

## Förberedelse
Tänk på en situation där AI kan vara till nytta i utvecklingsarbete och vilken information som skulle behöva delas. Använd ett generellt eller syntetiskt exempel.

## Nästa steg
Vi tar med oss ett sätt att undersöka nytta, informationsflöden, risker och skyddsåtgärder. Nästa vecka använder vi samma granskande förhållningssätt för kodkvalitet, testning och verifiering`,tr:`Modül 9 – Giriş ve öğrenme hedefleri

Şimdi "Yapay zekâ destekli geliştirmede kalite, güvenlik ve risk yönetimi" adlı ikinci alt kurs (Delkurs 2) başlıyor. Geliştirme yöntemleri üzerine kurduğumuz şeyin devamında, çalışırken yapay zekâ kullandığımızda hangi risklerle uğraşmamız gerektiğine bakacağız.

Haftanın teması: dış yapay zekâ servislerinde risk değerlendirmesi, veri güvenliği ve hassas bilgi. Salı günü, bir yapay zekâ servisine bağlamak istediğimiz bir sistemden yola çıkıyoruz. İşin ihtiyaçlarına, hangi gereksinimlerin ve hukuki soruların netleşmesi gerektiğine ve kodun buna nasıl uyarlanabileceğine bakıyoruz. Perşembe günü Microsoft’tan Almir Aljic konuğumuz; bir saat boyunca siber güvenlik ve yapay zekâ üzerine konuşacak.

## Öğrenme hedefleri
Bu hafta şu hedefleri tanıyıp çalışıyoruz. Bu becerileri alt kurs boyunca geliştirmeye ve uygulamaya devam edeceğiz:

- Yazılım geliştirmede yapay zekânın faydalarını ve sınırlarını anlatabilmek
- Yapay zekâ kullanırken temel güvenlik ve veri koruma konularını anlatabilmek
- Güvenlik risklerini belirleyip temel korumaları uygulayabilmek
- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirebilmek
- Projelerde yapay zekânın güvenli ve sorumlu kullanımının sorumluluğunu almak

## Hazırlık
Geliştirme işinde yapay zekânın işe yarayabileceği bir durumu ve bunun için hangi bilgiyi paylaşman gerekeceğini düşün. Genel veya yapay (gerçek olmayan) bir örnek kullan.

## Sonraki adım
Faydayı, bilgi akışlarını, riskleri ve korumaları incelemek için bir yöntem alıp götürüyoruz. Gelecek hafta aynı sorgulayıcı yaklaşımı kod kalitesi, test ve doğrulama için kullanacağız.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=43a17738-00d5-4a90-bfed-8b744a9cf1ea`},{tip:`metin`,baslik:`Disco · Prompt injection och cybersäkerhet / Prompt enjeksiyonu ve siber güvenlik`,sv:`Prompt injection och cybersäkerhet

Vi bygger vidare på tisdagens arbete med informationsflöden och risker. Vi ser hela Microsofts video om indirekt prompt injection och diskuterar hur instruktioner i externt material kan påverka en AI.

Vi pratar om skydd, mänsklig kontroll och vad vi behöver tänka på när vi använder agenter och hämtade skills. Efter pausen gästar Almir Aljic från Microsoft oss och föreläser om cybersäkerhet och AI.

Innehåll
Indirekt prompt injection genom en gemensam videogenomgång och diskussion.
Vad enskilda testresultat visar och vad vi fortfarande behöver undersöka.
Behörigheter, tillåtna handlingar och mänsklig kontroll.
Säkerhetsrisker när vi hämtar och använder skills.
Gästföreläsning om cybersäkerhet och AI.
Tider
10.00-10.50: gemensam genomgång och diskussion.
10.50-11.00: paus.
11.00-12.00: gästföreläsning med Almir Aljic.
Lärandemål

Passet knyter an till följande mål som vi arbetar med under veckan:

Redogöra för grundläggande säkerhets- och dataskyddsaspekter vid AI-användning
Identifiera säkerhetsrisker och tillämpa grundläggande skyddsåtgärder
Bedöma när AI skapar värde och när mänsklig kontroll krävs
Ta ansvar för säker och ansvarsfull användning av AI i projekt
Förberedelse

Återbesök gärna tisdagens genomgång och ta med en fråga om säkerhet vid AI-användning. Vi ser videon tillsammans under passet. Du behöver inte förbereda egen kod.

Nästa steg

Fundera gärna på ett skydd som skulle vara relevant i ett eget AI-arbetsflöde och hur du skulle undersöka om det fungerar. Nästa vecka fokuserar vi på kvalitet och verifiering.`,tr:`Prompt enjeksiyonu ve siber güvenlik

Salı günkü bilgi akışları ve riskler çalışmasının üzerine inşa ediyoruz. Microsoft’un dolaylı prompt enjeksiyonu (indirect prompt injection) videosunun tamamını izliyoruz ve harici materyaldeki talimatların bir yapay zekayı nasıl etkileyebileceğini tartışıyoruz.

Korumalar, insan kontrolü ve ajanlar ile çekilen skills kullanırken nelere dikkat etmemiz gerektiği hakkında konuşuyoruz. Aradan sonra Microsoft’tan Almir Aljic konuğumuz oluyor ve siber güvenlik ve yapay zeka üzerine ders veriyor.

İçerik
Ortak bir video incelemesi ve tartışma yoluyla dolaylı prompt enjeksiyonu.
Tekil test sonuçlarının neyi gösterdiği ve hâlâ neyi araştırmamız gerektiği.
Yetkiler, izin verilen eylemler ve insan kontrolü.
Skills çekip kullanırken güvenlik riskleri.
Siber güvenlik ve yapay zeka üzerine konuk ders.
Saatler
10.00-10.50: ortak inceleme ve tartışma.
10.50-11.00: ara.
11.00-12.00: Almir Aljic ile konuk ders.
Öğrenme hedefleri

Oturum, hafta boyunca üzerinde çalıştığımız şu hedeflere bağlanır:

Yapay zeka kullanımında temel güvenlik ve veri koruma yönlerini açıklamak
Güvenlik risklerini belirlemek ve temel koruma önlemlerini uygulamak
Yapay zekanın ne zaman değer yarattığını ve ne zaman insan kontrolünün gerektiğini değerlendirmek
Projelerde yapay zekanın güvenli ve sorumlu kullanımının sorumluluğunu üstlenmek
Hazırlık

Salı günkü incelemeye tekrar göz at ve yapay zeka kullanırken güvenlik hakkında bir soru getir. Videoyu oturum sırasında birlikte izliyoruz. Kendi kodunu hazırlamana gerek yok.

Sonraki adım

Kendi yapay zeka iş akışında ilgili olacak bir koruma ve bunun çalışıp çalışmadığını nasıl araştıracağın üzerine düşün. Gelecek hafta kalite ve doğrulamaya odaklanıyoruz.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=345a999c-09da-46a1-9d30-fe3a0d3bc582&drawerTab=module`},{tip:`metin`,baslik:`Disco · Riskbedömning och datasäkerhet vid AI-användning / Yapay zeka kullanımında risk değerlendirmesi ve veri güvenliği`,sv:`Riskbedömning och datasäkerhet vid AI-användning

📌 Attachments
MARKDOWN grupp1-underlag-vecka-9-kundsupport.md (2 KB)
MARKDOWN grupp2-underlag-vecka-9-driftovervakning.md (2 KB)
MARKDOWN grupp3-underlag-vecka-9-motesanteckningar.md (2 KB)
MARKDOWN grupp4-underlag-vecka-9-intern-dokumentsokning.md (2 KB)

Vi vill integrera ett system med en AI-tjänst. Vad behöver vi förstå om verksamhetens behov, informationen och kraven innan vi går vidare? Vi undersöker vad som kan vara möjligt, vilka juridiska frågor som behöver klarläggas och hur koden kan ändras för att uppfylla relevanta krav. Vi arbetar med ett syntetiskt case och jämför våra bedömningar i diskussion och breakout rooms.

Innehåll
Nytta, begränsningar och risker med externa AI-tjänster.
Vilken information integrationen behöver och hur uppgifter kan skickas, lagras eller delas vidare.
Skillnaden mellan krav på var data hanteras och krav på hur data får användas.
Hur vi undersöker verksamhetskrav, juridiska frågor, leverantörsinformation och sådant vi ännu inte vet.
Hur förändringar i koden kan begränsa informationsdelning och åtkomst.
Grundläggande skyddsåtgärder och hur vi kan kontrollera att de fungerar.
Lärandemål

Vi introducerar och tränar följande mål med avgränsade exempel på AI-användning:

Redogöra för nyttor och begränsningar med AI i mjukvaruutveckling
Redogöra för grundläggande säkerhets- och dataskyddsaspekter vid AI-användning
Identifiera säkerhetsrisker och tillämpa grundläggande skyddsåtgärder
Bedöma när AI skapar värde och när mänsklig kontroll krävs
Ta ansvar för säker och ansvarsfull användning av AI i projekt
Förberedelse

Läs veckans introduktion och fundera över vilka uppgifter ett utvecklingsteam kan behöva skydda. Vi använder syntetiska uppgifter i exemplen.

Nästa steg

Inför torsdagens gästföreläsning tar vi med oss frågor om hur risker bedöms i praktiken. Fundera över vilken information du skulle behöva för att kunna motivera ett beslut om AI-användning.`,tr:`Yapay zeka kullanımında risk değerlendirmesi ve veri güvenliği

📌 Ekler
MARKDOWN grupp1-underlag-vecka-9-kundsupport.md (2 KB)
MARKDOWN grupp2-underlag-vecka-9-driftovervakning.md (2 KB)
MARKDOWN grupp3-underlag-vecka-9-motesanteckningar.md (2 KB)
MARKDOWN grupp4-underlag-vecka-9-intern-dokumentsokning.md (2 KB)

Bir sistemi bir yapay zeka hizmetiyle entegre etmek istiyoruz. Devam etmeden önce işletmenin ihtiyaçları, bilgi ve gereksinimler hakkında neyi anlamamız gerekir? Nelerin mümkün olabileceğini, hangi hukuki soruların netleştirilmesi gerektiğini ve ilgili gereksinimleri karşılamak için kodun nasıl değiştirilebileceğini araştırıyoruz. Sentetik bir vakayla çalışıyoruz ve değerlendirmelerimizi tartışmada ve breakout odalarında karşılaştırıyoruz.

İçerik
Harici yapay zeka hizmetlerinin faydaları, sınırlamaları ve riskleri.
Entegrasyonun hangi bilgiye ihtiyaç duyduğu ve bilgilerin nasıl gönderilebileceği, saklanabileceği veya başkalarıyla paylaşılabileceği.
Verinin nerede işleneceğine ilişkin gereksinimler ile verinin nasıl kullanılabileceğine ilişkin gereksinimler arasındaki fark.
İş gereksinimlerini, hukuki soruları, tedarikçi bilgisini ve henüz bilmediğimiz şeyleri nasıl araştırırız.
Koddaki değişikliklerin bilgi paylaşımını ve erişimi nasıl sınırlayabileceği.
Temel koruma önlemleri ve çalıştıklarını nasıl kontrol edebileceğimiz.
Öğrenme hedefleri

Aşağıdaki hedefleri, yapay zeka kullanımının sınırlı örnekleriyle tanıtıyor ve çalıştırıyoruz:

Yazılım geliştirmede yapay zekanın faydalarını ve sınırlamalarını açıklamak
Yapay zeka kullanımında temel güvenlik ve veri koruma yönlerini açıklamak
Güvenlik risklerini belirlemek ve temel koruma önlemlerini uygulamak
Yapay zekanın ne zaman değer yarattığını ve ne zaman insan kontrolünün gerektiğini değerlendirmek
Projelerde yapay zekanın güvenli ve sorumlu kullanımının sorumluluğunu üstlenmek
Hazırlık

Haftanın girişini oku ve bir geliştirme ekibinin hangi bilgileri korumasının gerekebileceğini düşün. Örneklerde sentetik bilgiler kullanıyoruz.

Sonraki adım

Perşembe günkü konuk ders için, risklerin pratikte nasıl değerlendirildiğine dair sorular getiriyoruz. Yapay zeka kullanımı hakkında bir karar için gerekçe sunabilmek adına hangi bilgiye ihtiyaç duyacağını düşün.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=3d42957a-7bd0-4855-bda8-e4d82b864dee&drawerTab=module`},{tip:`metin`,baslik:`Disco · Modul 9 – Deep dives / Modül 9 – Derinleşme kaynakları (KISMEN: sayfa metni burada kesilmiş) (YARIM / delvis: Disco kaydı kesik)`,sv:`Modul 9 – Deep dives

Frivillig fördjupning:

- Digg: Identifiera risker för informationssäkerhet vid användningen av generativ AI — https://www.digg.se/ai-for-offentlig-forvaltning/riktlinjer-for-generativ-ai/identifiera-risker-for-informationssakerhet-vid-anvandningen-av-generativ-ai
- IMY: GDPR vid användning av generativ AI — https://www.imy.se/publikationer/gdpr-vid-anvandning-av-generativ-ai/
- Brittiska NCSC: The hidden risks of shadow A[I] (text on page ends here as captured) — https://www.ncsc.gov.uk/blogs/the-hidden-risks-of-shadow-ai`,tr:`Modül 9 – Derinleşme kaynakları (KISMEN: sayfa metni burada kesilmiş)

İsteğe bağlı, daha derine inmek isteyenler için:

- Digg (İsveç dijitalleşme kurumu): Üretken yapay zekâ kullanırken bilgi güvenliği risklerini belirle — https://www.digg.se/ai-for-offentlig-forvaltning/riktlinjer-for-generativ-ai/identifiera-risker-for-informationssakerhet-vid-anvandningen-av-generativ-ai
- IMY (İsveç veri koruma kurumu): Üretken yapay zekâ kullanırken GDPR — https://www.imy.se/publikationer/gdpr-vid-anvandning-av-generativ-ai/
- İngiltere NCSC (ulusal siber güvenlik merkezi): "Gölge yapay zekânın gizli riskleri" (shadow AI = çalışanların onaysız AI araçları kullanması) — https://www.ncsc.gov.uk/blogs/the-hidden-risks-of-shadow-ai

(Not: Sayfa metni burada bitiyor. Bu yüzden liste tam olmayabilir.)`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=6ebdd28d-05ee-45d8-adbe-9ec1661b1b09`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/ai-m09-prompt-injection-cybersakerhet.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=345a999c-09da-46a1-9d30-fe3a0d3bc582&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m09-riskbedomning-datasakerhet.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=3d42957a-7bd0-4855-bda8-e4d82b864dee&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m09-deep-dives.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=6ebdd28d-05ee-45d8-adbe-9ec1661b1b09`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m09-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=43a17738-00d5-4a90-bfed-8b744a9cf1ea`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m09-mina-kursresultat-full.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=bdbacf82-b3a9-454d-b11b-feca6e07158c`,tarih:`2026-12-03`}],eksik:!0,eksikNot:`Mina Kursresultat tam metin + zip eklendi. Eksik: “Deep dives” metni Disco kaydında yarım (kesik).`,gorevDurum:`Disco’da en geç 13 Ara 2026 Pazar 23.59 (4 bölüm; tam metin M9 sayfasında)`},"ai-m12":{icerik:[{tip:`metin`,baslik:`Disco · Modul 12 – Handledning och Q&A / Modül 12 – Mentorluk (Handledning) ve Soru-Cevap`,sv:`Modul 12 – Handledning och Q&A

På tisdag har vi handledning och frågestund. Vi tar upp det du behöver stöd i för att komma vidare i ditt arbete och reder ut frågor om examinationen.

## Förberedelse
Ta gärna med en konkret fråga, något du har fastnat på eller en avvägning du vill diskutera`,tr:`Modül 12 – Mentorluk (Handledning) ve Soru-Cevap

Salı günü mentorluk ve soru-cevap saatimiz var. Çalışmanda ilerlemek için desteğe ihtiyaç duyduğun konuları ele alıyor ve sınav hakkındaki soruları netleştiriyoruz.

## Hazırlık
Somut bir soru, takıldığın bir şey ya da tartışmak istediğin bir seçim getir.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=d4ad02a5-de41-400b-8f08-45d149cac450`},{tip:`metin`,baslik:`Disco · Avslutning på delkursen / Delkursun kapanışı`,sv:`Avslutning på delkursen

Nu är det dags att runda av delkursen tillsammans! På torsdag har vi en timmes gästföreläsning och en timmes avslutning med plats för dina frågor om examinationen.

Förberedelse

Ta gärna med de frågor du har kvar om examinationen.

Complete and Continue`,tr:`Delkursun kapanışı

Şimdi delkursu birlikte tamamlama zamanı! Perşembe günü bir saatlik konuk ders ve sınav hakkındaki sorularına yer bırakan bir saatlik kapanış var.

Hazırlık

Sınav hakkında kalan sorularını getir.

Complete and Continue`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=a18c24f7-e9f3-482f-b4d0-b45332117d89&drawerTab=module`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/ai-m12-avslutning-pa-delkursen.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=a18c24f7-e9f3-482f-b4d0-b45332117d89&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m12-handledning-och-qa.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=d4ad02a5-de41-400b-8f08-45d149cac450`,tarih:`2026-12-03`}],videos:[{title:`Inspelning · Tisdag 1 december (Zoom-kaydı, AI Native)`,src:`https://cdn.disco.co/media/GMT20261201-090408_Recording_2366x1230_b12c81de-6ee3-40fb-aef3-0fe0854e3218.mp4`,kind:`mp4`},{title:`Inspelning · 19/26 Kasım 2026 kaydı (hangi ders olduğu doğrulanmadı; muhtemelen “Torsdag 26 nov – Kvalitetsgranskning fortsättning”)`,src:`https://cdn.disco.co/media/GMT20261119-090248_Recording_1920x1080_130dd2f2-6694-4a3f-891b-72a1e4afb67b.mp4`,kind:`mp4`},{title:`Inspelning · 3 Kasım 2026 kaydı (hangi ders olduğu doğrulanmadı; muhtemelen “Tisdag 3 nov – Längre arbetsflöden”)`,src:`https://cdn.disco.co/media/GMT20261103-090422_Recording_2560x1440_641b5759-9f88-4262-b1d4-05a62e2932f6.mp4`,kind:`mp4`}],eksik:!0,eksikNot:`Handledning/Q&A eklendi; 3 oturum kaydı mp4 olarak eklendi (2’sinin hangi derse ait olduğu doğrulanmadı). Eksik: kalan ~24 AI Inspelningar kaydı.`,gorevDurum:`Disco’da en geç 13 Ara 2026 Pazar 23.59 (4 bölüm; tam metin M9 sayfasında)`},"cyber-v5":{icerik:[{tip:`metin`,baslik:`Disco · Cyber V5 – Förberedelser: Installera verktygen (ASSIGNMENT) / Cyber V5 – Hazırlık: Araçları kur (ÖDEV sayfası)`,sv:`Cyber V5 – Förberedelser: Installera verktygen (ASSIGNMENT)
(Top of page text, likely just the heading "Förberedelser…", was cut off in capture; body below is complete from "För att arbeta med SecureHub".)

För att arbeta med SecureHub behöver du några verktyg på din dator. Gör detta före session 1, så kan vi lägga sessionstiden på innehållet.

## 1. En kodeditor
Vi rekommenderar Visual Studio Code (https://code.visualstudio.com/). Den är gratis och fungerar på Windows, macOS och Linux.

## 2. En terminal
Du kommer att skriva kommandon i en terminal.
- macOS: öppna appen Terminal.
- Windows: öppna PowerShell från startmenyn.
- I VS Code: menyn Terminal → New Terminal fungerar på alla system.

## 3. Node.js
Ladda ner och installera LTS-versionen från nodejs.org (https://nodejs.org/). Det måste vara version 22 eller senare.

## 4. Git
- Windows: installera från git-scm.com (https://git-scm.com/).
- macOS: skriv git --version i terminalen. Om Git saknas erbjuder macOS att installera det.

## 5. Ett GitHub-konto
Skapa ett gratis konto på github.com (https://github.com/) om du inte redan har ett. Du behöver det till examinationen.

## Kontrollera att allt fungerar
Stäng terminalen, öppna en ny och kör:

\`\`\`bash
node --version
npm --version
git --version
\`\`\`

Du ska se ett versionsnummer för alla tre, och node --version ska visa v22 eller högre.

Fungerar det inte? Det är helt normalt att något strular första gången. Skriv i #cyber-for-devs-fall-2026 i Slack vad du gjorde och vilket felmeddelande du fick, gärna med en skärmdump, så hjälps vi åt.`,tr:`Cyber V5 – Hazırlık: Araçları kur (ÖDEV sayfası)

(Not: Sayfanın en üstündeki metin, muhtemelen sadece "Förberedelser…" başlığı, yakalamada kesilmiş. Aşağıdaki metin "För att arbeta med SecureHub" kısmından itibaren tamdır.)

SecureHub ile çalışmak için bilgisayarında birkaç araca ihtiyacın var. Bunu 1. oturumdan önce yap; böylece oturum süresini içeriğe ayırabiliriz.

## 1. Bir kod editörü
Visual Studio Code öneriyoruz (https://code.visualstudio.com/). Ücretsiz ve Windows, macOS ve Linux’ta çalışır.

## 2. Bir terminal
Komutları bir terminalde yazacaksın.
- macOS: Terminal uygulamasını aç.
- Windows: Başlat menüsünden PowerShell’i aç.
- VS Code içinde: Terminal → New Terminal menüsü her sistemde çalışır.

## 3. Node.js
nodejs.org’dan LTS sürümünü indirip kur (https://nodejs.org/). Sürüm 22 veya daha yeni olmalı.

## 4. Git
- Windows: git-scm.com’dan kur (https://git-scm.com/).
- macOS: terminale git --version yaz. Git yoksa macOS kurmayı önerir.

## 5. Bir GitHub hesabı
Zaten yoksa github.com’da ücretsiz bir hesap aç (https://github.com/). Sınav için buna ihtiyacın var.

## Her şeyin çalıştığını kontrol et
Terminali kapat, yenisini aç ve şunu çalıştır:

\`\`\`bash
node --version
npm --version
git --version
\`\`\`

Üçü için de bir sürüm numarası görmelisin ve node --version v22 veya daha yüksek göstermeli.

Çalışmıyor mu? İlk seferde bir şeylerin aksaması çok normal. Slack’te #cyber-for-devs-fall-2026 kanalına ne yaptığını ve aldığın hata mesajını, mümkünse ekran görüntüsüyle birlikte yaz; birlikte çözeriz.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=dfd838b7-a16a-40ad-a479-77dedf513c78`},{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Vecka 5 · Introduktion och läromål

Dags att dra igång!

Välkommen till Säker kodning! I förra kursen lärde du dig vad hoten är och varför säkerhet spelar roll. Nu flyttar vi fokus till hur man faktiskt skriver och ändrar kod på ett säkert sätt.

Under hela kursen arbetar vi enligt samma modell: Identifiera → Påvisa → Åtgärda → Verifiera. Vi övar i SecureHub, en liten övningsapplikation med avsiktliga säkerhetsbrister som du kör på din egen dator. Den här veckan börjar vi med en av de vanligaste allvarliga bristerna i webbapplikationer: bristande behörighetskontroll.

Läromål för veckan

✓ Förklara kursens arbetsmodell och begreppen sårbarhet, hot, risk, säkerhetsegenskap och säkerhetsåtgärd.

✓ Skilja mellan autentisering och auktorisering.

✓ Förklara vad en tillitsgräns (trust boundary) är och varför klienten aldrig är en säkerhetsgräns.

✓ Hitta och åtgärda bristande behörighetskontroll i SecureHub.

✓ Skriva ett positivt och ett negativt test som visar att en behörighetsregel fungerar.

Börja här: gå igenom sidan Förberedelser: installera verktygen före första sessionen.`,tr:`Hafta 5 · Giriş ve öğrenme hedefleri

Hadi başlayalım!

Säker kodning’e hoş geldin! Önceki kursta tehditlerin ne olduğunu ve güvenliğin neden önemli olduğunu öğrendin. Şimdi odağı, kodun gerçekten güvenli biçimde nasıl yazılacağına ve değiştirileceğine kaydırıyoruz.

Kurs boyunca aynı modelle çalışıyoruz: Tanımla → Göster → Düzelt → Doğrula. SecureHub’da alıştırma yapıyoruz; bu, kendi bilgisayarında çalıştırdığın, kasıtlı güvenlik açıkları olan küçük bir alıştırma uygulaması. Bu hafta web uygulamalarındaki en yaygın ciddi açıklardan biriyle başlıyoruz: eksik yetki kontrolü.

Haftanın öğrenme hedefleri

✓ Kursun çalışma modelini ve zafiyet, tehdit, risk, güvenlik özelliği ve güvenlik önlemi kavramlarını açıklamak.

✓ Kimlik doğrulama (autentisering) ile yetkilendirmeyi (auktorisering) ayırt etmek.

✓ Güven sınırının (trust boundary) ne olduğunu ve istemcinin neden asla bir güvenlik sınırı olmadığını açıklamak.

✓ SecureHub’daki eksik yetki kontrolünü bulmak ve düzeltmek.

✓ Bir yetki kuralının çalıştığını gösteren bir pozitif ve bir negatif test yazmak.

Buradan başla: Hazırlıklar sayfasını gözden geçir: araçları ilk oturumdan önce kur.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=35944a18-4f59-446c-b8d8-d3ec99e90ca2&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial + SecureHub

📚 Kursmaterial
1. Välkommen till Säker kodning

Välkommen! Jag heter Emma De Silva och håller i Säker kodning. Jag har jobbat som utvecklare länge, mest med PHP och Laravel, och har också en bakgrund inom företagssäkerhet. I kursen går vi från att laga säkerhetsproblem i efterhand till att tänka säkert från början, och vi gör det praktiskt i övningsappen SecureHub. Jag ser fram emot att träffa er!

2. Session 1 – Introduktion till säker kodning

Tisdag 20 oktober kl. 13.00–15.00

Arbetsmodellen, centrala begrepp, en översikt av OWASP Top 10, introduktion till SecureHub och examinationen.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

3. Session 2 – Behörighetskontroll

Torsdag 22 oktober kl. 13.00–15.00

Autentisering kontra auktorisering, tillitsgränser och behörighetskontroll på serversidan. Live-demo följt av labb i SecureHub.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

4. Kom igång med SecureHub

Krav: Node 22 eller senare och Git.

I din terminal:

git clone https://github.com/Technigo/secure-coding-emma.git
cd secure-coding-emma
npm install
npm run db:reset
npm run dev

Öppna sedan http://127.0.0.1:3000 i webbläsaren och logga in med ett av träningskontona:

E-post | Lösenord | Roll
alice@example.test | SecureHub!Alice1 | user
bob@example.test | SecureHub!Bob1 | user
sara.support@example.test | SecureHub!Sara1 | support
admin@example.test | SecureHub!Admin1 | admin

Stoppa appen med Ctrl + C i terminalen. Kontrollera sedan att testerna går igenom.

I din terminal:

npm test

Vill du börja om med ren träningsdata kör du npm run db:reset igen.

Om npm install: Du kan ibland se några gula rader som börjar med npm warn. De är bara varningar och går att ignorera. Det viktiga är att det inte står npm error.

Står det npm error? Kontrollera först att node --version visar v22 eller högre. Skriv annars i klasskanalen #cyber-for-devs-fall-2026 på Slack med felmeddelandet.`,tr:`Kurs materyali + SecureHub

📚 Kurs materyali
1. Säker kodning’e hoş geldin

Hoş geldin! Adım Emma De Silva ve Säker kodning’i yürütüyorum. Uzun süredir geliştirici olarak çalışıyorum, çoğunlukla PHP ve Laravel ile; ayrıca kurumsal güvenlik geçmişim de var. Bu kursta güvenlik sorunlarını sonradan onarmaktan baştan güvenli düşünmeye geçiyoruz ve bunu alıştırma uygulaması SecureHub’da pratik olarak yapıyoruz. Sizinle tanışmayı sabırsızlıkla bekliyorum!

2. Oturum 1 – Güvenli kodlamaya giriş

Salı 20 Ekim, 13.00–15.00

Çalışma modeli, temel kavramlar, OWASP Top 10’a genel bakış, SecureHub’a ve sınava giriş.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

3. Oturum 2 – Yetki kontrolü

Perşembe 22 Ekim, 13.00–15.00

Kimlik doğrulama ile yetkilendirme, güven sınırları ve sunucu tarafında yetki kontrolü. Canlı demo, ardından SecureHub’da lab.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

4. SecureHub’la başla

Gereksinimler: Node 22 veya üstü ve Git.

Terminalinde:

git clone https://github.com/Technigo/secure-coding-emma.git
cd secure-coding-emma
npm install
npm run db:reset
npm run dev

Ardından tarayıcıda http://127.0.0.1:3000 adresini aç ve eğitim hesaplarından biriyle giriş yap:

E-posta | Parola | Rol
alice@example.test | SecureHub!Alice1 | user
bob@example.test | SecureHub!Bob1 | user
sara.support@example.test | SecureHub!Sara1 | support
admin@example.test | SecureHub!Admin1 | admin

Uygulamayı terminalde Ctrl + C ile durdur. Ardından testlerin geçtiğini kontrol et.

Terminalinde:

npm test

Temiz eğitim verisiyle baştan başlamak istersen npm run db:reset komutunu yeniden çalıştır.

npm install hakkında: Bazen npm warn ile başlayan birkaç sarı satır görebilirsin. Bunlar yalnızca uyarıdır ve göz ardı edilebilir. Önemli olan npm error yazmamasıdır.

npm error mu yazıyor? Önce node --version komutunun v22 veya daha yüksek gösterdiğini kontrol et. Aksi halde hata iletisiyle birlikte Slack’te #cyber-for-devs-fall-2026 sınıf kanalına yaz.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=61c0b1b7-8afa-433b-9f78-47eb2db65538&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ 1. Labb: Broken Access Control i SecureHub

Påbörjas under session 2 och slutförs på egen hand

I SecureHub kan en inloggad användare se sina fakturor. Din uppgift är att ta reda på om applikationen faktiskt kontrollerar vems faktura som visas.

Fullständiga instruktioner finns i filen labs/week-01-access-control.md i SecureHub.

Arbeta enligt modellen:

Identifiera: Var i koden avgörs vem som får se en faktura? Vad antar koden om den som frågar?
Påvisa: Logga in som Alice och visa att hon kan se Bobs faktura.
Åtgärda: Lägg kontrollen på serversidan så att grundorsaken hanteras, inte bara det enskilda fallet.
Verifiera: Skriv ett positivt test (Alice kan se sin egen faktura) och ett negativt test (Alice kan inte se Bobs).

Osäker på hur ett test ser ut? Titta på de befintliga testerna i tests/functional/app.test.ts och utgå från dem

Inlämning? Labben lämnas inte in. Vi går igenom lösningar och vanliga fallgropar i början av nästa session.

✅ 2. Examinationsarbetet

Den här veckan:

Lämna ditt GitHub-användarnamn i uppgiften Skapa ett GitHub-konto senast fredag 23 oktober.
Läs sidan Om examinationen så att du vet vad kursen leder fram till.

Ditt eget examinationsrepo får du i början av kursvecka 3, och då kan du även parallelt börja arbeta med examinationen om så önskas.`,tr:`Görevler

Haftanın görevleri
✅ 1. Lab: SecureHub’da Broken Access Control

Oturum 2 sırasında başlanır ve kendi başına tamamlanır

SecureHub’da oturum açmış bir kullanıcı kendi faturalarını görebilir. Görevin, uygulamanın gösterilen faturanın kime ait olduğunu gerçekten kontrol edip etmediğini öğrenmek.

Tam yönergeler SecureHub içindeki labs/week-01-access-control.md dosyasında.

Modele göre çalış:

Tanımla: Kodda bir faturayı kimin göreceğine nerede karar veriliyor? Kod, soran kişi hakkında ne varsayıyor?
Göster: Alice olarak giriş yap ve Bob’un faturasını görebildiğini göster.
Düzelt: Kontrolü sunucu tarafına koy; yalnızca tek tek durumu değil, kök nedeni ele al.
Doğrula: Bir pozitif test (Alice kendi faturasını görebilir) ve bir negatif test (Alice Bob’unkini göremez) yaz.

Bir testin nasıl göründüğünden emin değil misin? tests/functional/app.test.ts içindeki mevcut testlere bak ve onlardan yola çık

Teslim? Lab teslim edilmez. Çözümleri ve sık düşülen tuzakları bir sonraki oturumun başında gözden geçiriyoruz.

✅ 2. Sınav çalışması

Bu hafta:

GitHub kullanıcı adını, Cuma 23 Ekim’e kadar GitHub hesabı oluştur (Skapa ett GitHub-konto) görevinde teslim et.
Kursun neye götürdüğünü bilmek için Sınav hakkında (Om examinationen) sayfasını oku.

Kendi sınav reponu kurs haftası 3’ün başında alırsın; isteğe bağlı olarak sınav üzerinde paralel çalışmaya da o zaman başlayabilirsin.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=df3a8da1-5207-4f41-a06b-6d9249984032&drawerTab=module`},{tip:`metin`,baslik:`Disco · Om examinationen / Sınav hakkında`,sv:`🎓 Om examinationen
Examinationen är individuell och praktisk. Du får ett eget privat GitHub-repo med en version av SecureHub som innehåller fem nya funktioner, område A–E.
För varje område vet du vilken funktionalitet som ska fungera och vilka säkerhetsegenskaper som ska gälla, men inte exakt var eller hur bristen ser ut. Det är din uppgift att ta reda på det, åtgärda grundorsaken och visa med tester att egenskapen gäller.
Det är inte ett pentest. Du behöver inte leta efter problem utanför område A–E, och det finns inga dolda bonusproblem.
När får jag mitt repo?
I början av kursvecka 3. Repot skapas utifrån det GitHub-användarnamn du lämnar in vecka 1.
Viktigt: Examinationsrepot innehåller färdiga, säkra versioner av koden ni övar på i labbarna. Gör labbarna själv först. Det är där du lär dig det du behöver för område A–E.
Du lämnar in: din kod; dina egna tester; korta anteckningar i EXAM_NOTES.md enligt Identifiera → Påvisa → Åtgärda → Verifiera.
Mer än så behöver du inte lämna in. Det finns altså ingen tenta eller uppsats.
Rekommenderad takt (efter kursvecka → nivå): 2 Påbörjat område A och B; 4 Påbörjat område C och delar av D; 6 A–C nära färdiga, D analyserad, E påbörjad; 7 D:s fel- och loggningsdelar kan slutföras; 8 Inlämning
Deadline: 13 december 2026, 22:00. Då låses repot och det som finns på main bedöms. Fullständiga instruktioner och betygskriterier finns i EXAMINATION.md i ditt repo`,tr:`🎓 Sınav hakkında
Sınav bireysel ve uygulamalıdır. A–E alanlarında beş yeni işlev içeren bir SecureHub sürümüyle kendi özel GitHub reponu alırsın.
Her alan için hangi işlevin çalışması ve hangi güvenlik özelliklerinin geçerli olması gerektiğini bilirsin; ancak eksikliğin tam olarak nerede veya nasıl göründüğünü bilmezsin. Bunu bulmak, kök nedeni gidermek ve özelliğin geçerli olduğunu testlerle göstermek senin görevindir.
Bu bir pentest değildir. A–E alanları dışındaki sorunları aramana gerek yok ve gizli bonus problem yok.
Reposunu ne zaman alırım?
Kurs haftası 3’ün başında. Repo, 1. haftada teslim ettiğin GitHub kullanıcı adına göre oluşturulur.
Önemli: Sınav reposu, labda alıştırma yaptığınız kodun hazır, güvenli sürümlerini içerir. Önce labları kendin yap. A–E alanları için gereken şeyi orada öğrenirsin.
Teslim edersin: kodunu; kendi testlerini; EXAM_NOTES.md içinde Tanımla → Göster → Düzelt → Doğrula’ya göre kısa notlar.
Bundan fazlasını teslim etmen gerekmez. Yani sınav (tenta) veya kompozisyon yok.
Önerilen tempo (kurs haftasından sonra → seviye): 2 A ve B alanlarına başlanmış; 4 C alanına başlanmış ve D’nin bir kısmı; 6 A–C neredeyse bitmiş, D analiz edilmiş, E başlamış; 7 D’nin hata ve loglama kısımları tamamlanabilir; 8 Teslim
Son tarih: 13 Aralık 2026, 22:00. O zaman repo kilitlenir ve main’deki içerik değerlendirilir. Tam yönergeler ve not kriterleri reponun içindeki EXAMINATION.md dosyasındadır.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6037d6df-0d30-489b-a20e-39a46ac9f7d6&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Broken Access Control

Vill du gå djupare? Broken Access Control ligger först på OWASP Top 10. Här är några resurser att utforska:

Läs om hur behörighetsbrister uppstår i verkliga system.

Fundera på var behörighetsbeslut fattas i kod du själv har skrivit.
Testa att hitta och åtgärda liknande brister i övningsmiljöer.

📘 OWASP Top 10 – A01 Broken Access Control Beskrivning av riskkategorin, vanliga mönster och hur man förebygger dem.

📘 OWASP Authorization Cheat Sheet Praktiska rekommendationer för att implementera behörighetskontroll, bland annat minsta privilegium och deny by default.

📘 CWE-639: Authorization Bypass Through User-Controlled Key Den formella beskrivningen av IDOR, där ett ID från klienten styr vilket objekt som returneras.

🧪 PortSwigger Web Security Academy – Access control Gratis interaktiva labbar där du övar på att hitta behörighetsbrister.`,tr:`Derinleşme: Broken Access Control

Daha derine inmek ister misin? Broken Access Control, OWASP Top 10’da birinci sırada. İşte keşfedebileceğin bazı kaynaklar:

Yetki açıklarının gerçek sistemlerde nasıl ortaya çıktığını oku.

Kendi yazdığın kodda yetki kararlarının nerede verildiğini düşün.
Alıştırma ortamlarında benzer açıkları bulmayı ve gidermeyi dene.

📘 OWASP Top 10 – A01 Broken Access Control Risk kategorisinin açıklaması, yaygın kalıplar ve nasıl önleneceği.

📘 OWASP Authorization Cheat Sheet Yetki kontrolünü uygulamak için pratik öneriler; en az ayrıcalık ve varsayılan olarak reddet (deny by default) dahil.

📘 CWE-639: Authorization Bypass Through User-Controlled Key IDOR’un resmi tanımı: istemciden gelen bir ID’nin hangi nesnenin döndürüleceğini belirlemesi.

🧪 PortSwigger Web Security Academy – Access control Yetki açıklarını bulma alıştırması yapabileceğin ücretsiz interaktif labs.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=004dcc08-c8fa-4985-9cc7-204d6b131f20&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Testning och TDD

🧪 Deep-dive: Testning och TDD

I den här kursen räcker det inte att en lösning känns säker. Du ska kunna visa det. Därför skriver vi tester. Ett test är ett bevis som går att köra igen, av dig, av en kollega eller av den som bedömer din examination.

Den här sidan går igenom grunderna: Vad ett test är, varför vi skriver både positiva och negativa tester, vad testdriven utveckling (TDD) betyder, och hur du skriver tester i SecureHub.

1. Vad är ett automatiserat test?

Ett automatiserat test är en liten bit kod som kör din applikation och kontrollerar att den beter sig som den ska. Nästan alla tester följer samma tre steg:

Förbered: Logga in som rätt användare och ställ i ordning det som behövs.
Utför: Gör det du vill testa, till exempel ett anrop till en route.
Kontrollera: Jämför resultatet med det du förväntar dig.

Om resultatet stämmer går testet igenom och blir grönt. Om det inte stämmer misslyckas testet och blir rött.

2. Positiva och negativa tester

En säkerhetsregel har två sidor, och du behöver testa båda.

Ett positivt test visar att det som ska fungera faktiskt fungerar. Exempel: Alice kan se sitt eget ärende.
Ett negativt test visar att det som inte ska gå faktiskt inte går. Exempel: Alice kan inte se någon annans ärende.

Varför båda? Tänk dig en "fix" som nekar alla användare allt. Den klarar varje negativt test, men applikationen är oanvändbar. Det positiva testet avslöjar det. Och tvärtom: En app utan några kontroller klarar alla positiva tester, men läcker data. Det negativa testet avslöjar det.

Tumregel: För varje säkerhetsregel du ändrar skriver du minst ett positivt och ett negativt test.

3. Testdriven utveckling (TDD)

Testdriven utveckling betyder att du skriver testet innan du skriver koden. Arbetet går i en loop som brukar kallas röd, grön, refaktorera:

Röd: Skriv ett test för det beteende du vill ha. Kör det. Det misslyckas, eftersom koden inte gör rätt än.
Grön: Skriv den minsta ändringen som får testet att gå igenom.
Refaktorera: Städa koden. Testet ser till att du inte råkar förstöra något.

I säkerhetsarbete passar det här ihop med kursens arbetsmodell:

Arbetsmodellen | I testet
Påvisa | Du skriver ett test som visar bristen. Det blir rött på den sårbara koden.
Åtgärda | Du lagar grundorsaken. Testet blir grönt.
Verifiera | Testet ligger kvar och skyddar mot att bristen kommer tillbaka. Det kallas ett regressionstest.

Varför är "röd först" så viktigt?

Ett test som aldrig har varit rött kanske inte testar något alls. Det kan logga in som fel användare, anropa fel route eller ha en kontroll som alltid går igenom. Om du har sett testet bli rött på den sårbara koden och grönt efter din fix, vet du att testet faktiskt fångar bristen.

Rött först, sen grönt. Ett säkerhetstest ska misslyckas på den sårbara koden innan du åtgärdar den.

4. Så fungerar testerna i SecureHub

SecureHub använder två verktyg:

Vitest kör testerna och visar vilka som är gröna och röda.
Supertest skickar HTTP-anrop till appen, ungefär som en webbläsare, men utan att du behöver starta servern.

Testerna ligger i filen tests/functional/app.test.ts. När testerna startar återställs databasen till samma träningsdata som du får med npm run db:reset.

I filen finns en hjälpfunktion som heter loggedIn. Den loggar in som en av träningsanvändarna och ger dig tillbaka en "agent" som håller sessionen, precis som en inloggad webbläsare. Du kan logga in som 'alice', 'bob', 'support' eller 'admin'.

Här är ett test som redan finns i SecureHub:

it('enforces ticket authorization and supports comments', async () => {
  const alice = await loggedIn('alice');
  await alice.get('/tickets/101').expect(200);
  await alice.get('/tickets/201').expect(403);
  // ...
});

Rad för rad:

loggedIn('alice') loggar in som Alice.
alice.get('/tickets/101') hämtar Alices eget ärende, och .expect(200) kontrollerar att det gick bra. Det är det positiva testet.
alice.get('/tickets/201') försöker hämta ett ärende som inte är hennes, och .expect(403) kontrollerar att hon nekas. Det är det negativa testet.
Kör testerna

Kör alla tester:

npm test

Kör bara de tester vars namn innehåller en viss text:

npm test -- -t "support kan inte"
5. Skriv ditt första test, steg för steg

I SecureHub ska bara admin kunna se användarlistan på /admin/users. Vi skriver tester för den regeln. Lägg dem längst ned i tests/functional/app.test.ts, innanför det sista });, så att du kan använda loggedIn.

Steg 1: Det negativa testet
it('support kan inte se användarlistan', async () => {
  const support = await loggedIn('support');
  const response = await support.get('/admin/users').expect(403);
  expect(response.text).not.toContain('bob@example.test');
});

Lägg märke till den sista raden. Den kontrollerar inte bara statuskoden, utan också att ingen känslig data finns med i svaret.

Steg 2: Det positiva testet
it('admin kan se användarlistan', async () => {
  const admin = await loggedIn('admin');
  const response = await admin.get('/admin/users').expect(200);
  expect(response.text).toContain('bob@example.test');
});
Steg 3: Kör testerna
npm test

Båda testerna blir gröna, eftersom SecureHub redan har en korrekt kontroll här.

Steg 4: Bevisa att testet kan bli rött

Ett grönt test är bara värt något om det kan bli rött. Prova därför att tillfälligt göra kontrollen sämre. Öppna src/routes/admin.ts och hitta raden:

if (request.user.role !== 'admin') {

Ändra den tillfälligt till en kontroll som bara stoppar vanliga användare:

if (request.user.role === 'user') {

Kör npm test igen. Nu blir det negativa testet rött:

× support kan inte se användarlistan
Error: expected 403 "Forbidden", got 200 "OK"

Testet fångade alltså att support plötsligt kom åt sidan. Ändra tillbaka raden och kör testerna igen, så är allt grönt.

Kom ihåg att ändra tillbaka. Du kan också köra git checkout src/routes/admin.ts för att återställa filen.

I labbarna gör du samma sak, fast åt andra hållet. Där är koden redan sårbar, så ditt negativa test ska bli rött direkt. Sen åtgärdar du bristen och ser testet bli grönt.

6. Vad gör ett bra säkerhetstest?
Testa beteendet utifrån. Gör ett HTTP-anrop, precis som en angripare skulle göra, i stället för att testa en intern funktion. Då håller testet även om du skriver om koden.
Kontrollera mer än statuskoden. Kontrollera också att känslig data inte syns i svaret, med not.toContain.
Testa med rätt personer. Ägaren, en annan användare och de olika rollerna kan få olika svar.
Ett test per regel, med ett tydligt namn. "support kan inte se användarlistan" säger direkt vad som gick fel när testet blir rött.
Använd unika värden när testet ändrar data. Alla tester delar samma databas. Om ditt test sparar en kommentar, använd en text som inte finns någon annanstans, så att ett annat test inte råkar hitta den.
Tänk på kantfall (edge cases). Vad händer med ett ID som inte finns, ett ID med fel format, eller ett annat sätt att nå samma data?

Ett exempel som använder flera av punkterna:

it('bob kan inte kommentera alices ärende', async () => {
  const bob = await loggedIn('bob');
  await bob
    .post('/tickets/101/comments')
    .type('form')
    .send({ body: 'Kommentar från Bob 7f3a' })
    .expect(403);

  const alice = await loggedIn('alice');
  const ticket = await alice.get('/tickets/101').expect(200);
  expect(ticket.text).not.toContain('Kommentar från Bob 7f3a');
});

Testet kontrollerar både att Bob nekas och att hans kommentar faktiskt inte sparades. Texten "7f3a" gör kommentaren unik.

7. Vanliga misstag
Testet har aldrig varit rött. Då vet du inte om det testar rätt sak.
Testet loggar in som fel användare. Kontrollera vem du är inloggad som i varje test.
Bara statuskoden kontrolleras. Svaret kan vara 200 med fel innehåll, eller ett fel som ändå läcker data.
Det finns bara negativa tester. Då upptäcker du inte en fix som stänger av funktionen helt.
Läs mer

De flesta resurser är på engelska.

📘 Vitest – Getting Started Dokumentationen för testramverket som SecureHub använder.

📘 Supertest Biblioteket som skickar HTTP-anrop till appen i testerna.

📘 Martin Fowler – Test Driven Development En kort och klassisk förklaring av röd, grön, refaktorera.

🧪 OWASP Web Security Testing Guide En omfattande guide till hur man testar säkerheten i webbapplikationer.`,tr:`Derinleşme: Test ve TDD

🧪 Derinleşme: Test ve TDD

Bu kursta bir çözümün güvenli “hissettirmesi” yetmez. Bunu gösterebilmen gerekir. Bu yüzden test yazıyoruz. Bir test, yeniden çalıştırılabilen bir kanıttır: senin, bir meslektaşının ya da sınavını değerlendirenin tarafından.

Bu sayfa temelleri anlatır: test nedir, neden hem pozitif hem negatif test yazarız, test odaklı geliştirme (TDD) ne demektir ve SecureHub’da nasıl test yazılır.

1. Otomatik test nedir?

Otomatik test, uygulamanı çalıştıran ve beklendiği gibi davrandığını kontrol eden küçük bir kod parçasıdır. Hemen hemen tüm testler aynı üç adımı izler:

Hazırla: Doğru kullanıcı olarak giriş yap ve gerekenleri hazırla.
Yürüt: Test etmek istediğini yap, örneğin bir route’a istek at.
Kontrol et: Sonucu beklediğinle karşılaştır.

Sonuç uyuyorsa test geçer ve yeşil olur. Uymuyorsa test başarısız olur ve kırmızı olur.

2. Pozitif ve negatif testler

Bir güvenlik kuralının iki yüzü vardır ve ikisini de test etmen gerekir.

Pozitif test, çalışması gerekenin gerçekten çalıştığını gösterir. Örnek: Alice kendi talebini görebilir.
Negatif test, çalışmaması gerekenin gerçekten çalışmadığını gösterir. Örnek: Alice başkasının talebini göremez.

Neden ikisi de? Tüm kullanıcılara her şeyi yasaklayan bir “düzeltme” düşün. Her negatif testi geçer ama uygulama kullanılamaz hale gelir. Pozitif test bunu ortaya çıkarır. Tersi de geçerli: hiç kontrolü olmayan bir uygulama tüm pozitif testleri geçer ama veri sızdırır. Negatif test bunu ortaya çıkarır.

Pratik kural: Değiştirdiğin her güvenlik kuralı için en az bir pozitif ve bir negatif test yaz.

3. Test odaklı geliştirme (TDD)

Test odaklı geliştirme, kodu yazmadan önce testi yazman demektir. Çalışma, genellikle kırmızı, yeşil, yeniden düzenle (refactor) denen bir döngüde ilerler:

Kırmızı: İstediğin davranış için bir test yaz. Çalıştır. Başarısız olur, çünkü kod henüz doğru davranmıyor.
Yeşil: Testi geçirecek en küçük değişikliği yaz.
Yeniden düzenle: Kodu temizle. Test, yanlışlıkla bir şeyi bozmadığından emin olmanı sağlar.

Güvenlik çalışmasında bu, kursun çalışma modeliyle uyumludur:

Çalışma modeli | Testte
Göster | Eksikliği gösteren bir test yazarsın. Açık kodda kırmızı olur.
Düzelt | Kök nedeni onarırsın. Test yeşil olur.
Doğrula | Test yerinde kalır ve eksikliğin geri gelmesine karşı korur. Buna regresyon testi denir.

“Önce kırmızı” neden bu kadar önemli?

Hiç kırmızı olmamış bir test belki hiçbir şeyi test etmiyordur. Yanlış kullanıcı olarak giriş yapıyor, yanlış route’u çağırıyor ya da her zaman geçen bir kontrole sahip olabilir. Testin açık kodda kırmızı olduğunu ve düzeltmenden sonra yeşile döndüğünü gördüysen, testin eksikliği gerçekten yakaladığını bilirsin.

Önce kırmızı, sonra yeşil. Bir güvenlik testi, sen düzeltmeden önce açık kodda başarısız olmalıdır.

4. SecureHub’da testler nasıl çalışır

SecureHub iki araç kullanır:

Vitest testleri çalıştırır ve hangilerinin yeşil, hangilerinin kırmızı olduğunu gösterir.
Supertest uygulamaya, bir tarayıcıya benzer şekilde ama sunucuyu başlatmana gerek kalmadan HTTP istekleri gönderir.

Testler tests/functional/app.test.ts dosyasında bulunur. Testler başladığında veritabanı, npm run db:reset ile aldığın eğitim verisine sıfırlanır.

Dosyada loggedIn adlı bir yardımcı işlev var. Eğitim kullanıcılarından biri olarak giriş yapar ve sana oturumu tutan bir “agent” verir; tıpkı oturum açmış bir tarayıcı gibi. 'alice', 'bob', 'support' veya 'admin' olarak giriş yapabilirsin.

SecureHub’da zaten var olan bir test:

it('enforces ticket authorization and supports comments', async () => {
  const alice = await loggedIn('alice');
  await alice.get('/tickets/101').expect(200);
  await alice.get('/tickets/201').expect(403);
  // ...
});

Satır satır:

loggedIn('alice') Alice olarak giriş yapar.
alice.get('/tickets/101') Alice’in kendi talebini alır ve .expect(200) başarılı olduğunu kontrol eder. Bu pozitif testtir.
alice.get('/tickets/201') kendisine ait olmayan bir talebi almaya çalışır ve .expect(403) reddedildiğini kontrol eder. Bu negatif testtir.
Testleri çalıştır

Tüm testleri çalıştır:

npm test

Yalnızca adı belirli bir metni içeren testleri çalıştır:

npm test -- -t "support kan inte"
5. İlk testini adım adım yaz

SecureHub’da kullanıcı listesini /admin/users üzerinde yalnızca admin görebilmeli. Bu kural için testler yazıyoruz. Bunları tests/functional/app.test.ts dosyasının en altına, son }); içine ekle ki loggedIn kullanabilesin.

Adım 1: Negatif test
it('support kan inte se användarlistan', async () => {
  const support = await loggedIn('support');
  const response = await support.get('/admin/users').expect(403);
  expect(response.text).not.toContain('bob@example.test');
});

Son satıra dikkat et. Yalnızca durum kodunu değil, yanıtta hassas veri bulunmadığını da kontrol eder.

Adım 2: Pozitif test
it('admin kan se användarlistan', async () => {
  const admin = await loggedIn('admin');
  const response = await admin.get('/admin/users').expect(200);
  expect(response.text).toContain('bob@example.test');
});
Adım 3: Testleri çalıştır
npm test

İki test de yeşil olur, çünkü SecureHub’da burada zaten doğru bir kontrol var.

Adım 4: Testin kırmızı olabileceğini kanıtla

Yeşil bir test, ancak kırmızı olabiliyorsa değerlidir. Bu yüzden kontrolü geçici olarak zayıflatmayı dene. src/routes/admin.ts dosyasını aç ve şu satırı bul:

if (request.user.role !== 'admin') {

Bunu geçici olarak yalnızca sıradan kullanıcıları durduran bir kontrole değiştir:

if (request.user.role === 'user') {

npm test’i yeniden çalıştır. Şimdi negatif test kırmızı olur:

× support kan inte se användarlistan
Error: expected 403 "Forbidden", got 200 "OK"

Yani test, support’un birdenbire sayfaya erişebildiğini yakaladı. Satırı geri değiştir ve testleri yeniden çalıştır; her şey yeşil olur.

Geri değiştirmeyi unutma. Dosyayı geri yüklemek için git checkout src/routes/admin.ts de çalıştırabilirsin.

Labda aynı şeyi ters yönde yaparsın. Orada kod zaten açıklıdır, yani negatif testin hemen kırmızı olmalı. Sonra eksikliği giderirsin ve testin yeşile döndüğünü görürsün.

6. İyi bir güvenlik testi neyi yapar?
Davranışı dışarıdan test et. Bir saldırganın yapacağı gibi bir HTTP isteği yap; içsel bir işlevi test etme. Böylece kodu yeniden yazsan bile test geçerli kalır.
Durum kodundan fazlasını kontrol et. Hassas verinin yanıtta görünmediğini de not.toContain ile kontrol et.
Doğru kişilerle test et. Sahip, başka bir kullanıcı ve farklı roller farklı yanıtlar alabilir.
Kural başına bir test, net bir adla. “support kan inte se användarlistan” test kırmızı olduğunda neyin yanlış gittiğini hemen söyler.
Test veri değiştiriyorsa benzersiz değerler kullan. Tüm testler aynı veritabanını paylaşır. Testin bir yorum kaydediyorsa başka hiçbir yerde olmayan bir metin kullan; böylece başka bir test onu yanlışlıkla bulmaz.
Uç durumları (edge cases) düşün. Var olmayan bir ID, yanlış biçimli bir ID veya aynı veriye ulaşmanın başka bir yolu olursa ne olur?

Birkaç maddeyi kullanan bir örnek:

it('bob kan inte kommentera alices ärende', async () => {
  const bob = await loggedIn('bob');
  await bob
    .post('/tickets/101/comments')
    .type('form')
    .send({ body: 'Kommentar från Bob 7f3a' })
    .expect(403);

  const alice = await loggedIn('alice');
  const ticket = await alice.get('/tickets/101').expect(200);
  expect(ticket.text).not.toContain('Kommentar från Bob 7f3a');
});

Test hem Bob’un reddedildiğini hem de yorumunun gerçekten kaydedilmediğini kontrol eder. “7f3a” metni yorumu benzersiz kılar.

7. Sık yapılan hatalar
Test hiç kırmızı olmamış. O zaman doğru şeyi test edip etmediğini bilemezsin.
Test yanlış kullanıcı olarak giriş yapıyor. Her testte kim olarak giriş yaptığını kontrol et.
Yalnızca durum kodu kontrol ediliyor. Yanıt yanlış içerikle 200 olabilir ya da yine de veri sızdıran bir hata olabilir.
Yalnızca negatif testler var. O zaman işlevi tamamen kapatan bir düzeltmeyi fark etmezsin.
Daha fazla oku

Kaynakların çoğu İngilizce.

📘 Vitest – Getting Started SecureHub’ın kullandığı test çerçevesinin dokümantasyonu.

📘 Supertest Testlerde uygulamaya HTTP istekleri gönderen kütüphane.

📘 Martin Fowler – Test Driven Development Kırmızı, yeşil, yeniden düzenle’nin kısa ve klasik açıklaması.

🧪 OWASP Web Security Testing Guide Web uygulamalarının güvenliğinin nasıl test edileceğine dair kapsamlı bir rehber.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=34b72983-8036-4156-a5d5-219dcbf7120e&drawerTab=module`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v05-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=35944a18-4f59-446c-b8d8-d3ec99e90ca2&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v05-kursmaterial-securehub.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=61c0b1b7-8afa-433b-9f78-47eb2db65538&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v05-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=df3a8da1-5207-4f41-a06b-6d9249984032&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v05-om-examinationen.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6037d6df-0d30-489b-a20e-39a46ac9f7d6&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v05-deepdive-broken-access-control.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=004dcc08-c8fa-4985-9cc7-204d6b131f20&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v05-deepdive-testning-tdd.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=34b72983-8036-4156-a5d5-219dcbf7120e&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v05-forberedelser-installera-verktygen.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=dfd838b7-a16a-40ad-a479-77dedf513c78`,tarih:`2026-12-03`}],eksik:!0,eksikNot:`Metin tamam. Eksik: Cyber “Examination” koleksiyonu ve Kursplan/betygskriterier sayfaları; oturum kayıtları (Inspelningar).`},"cyber-v6":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Förra veckan såg vi vad som händer när servern inte kontrollerar vem som frågar. Den här veckan handlar om vad som händer när servern inte skiljer på data och kod.

När text från en användare klistras in direkt i en SQL-fråga eller i en HTML-sida kan texten börja tolkas som instruktioner. Det ligger bakom två av de mest kända sårbarheterna: SQL injection och Cross-Site Scripting (XSS). Du lär dig att välja rätt skydd för rätt sammanhang: Parameterisering för SQL och output encoding för HTML.

Läromål för veckan

✓ Förklara varför injection uppstår när data och kod blandas ihop.

✓ Hitta och åtgärda SQL injection med parameteriserade frågor.

✓ Förklara varför parametrar fungerar för värden men inte för frågans struktur, och när du behöver en allowlist (en lista över tillåtna värden) i stället.

✓ Hitta och åtgärda XSS med output encoding, och förklara varför validering av indata inte räcker ensamt.

✓ Skriva tester som visar både att attacken stoppas och att vanlig funktion finns kvar.

Inför veckan: Du behöver inte installera något nytt. Fortsätt med SecureHub i samma mapp som förra veckan.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Geçen hafta sunucunun soranın kim olduğunu kontrol etmediğinde ne olduğunu gördük. Bu hafta, sunucunun veri ile kodu birbirinden ayırmadığında ne olduğuyla ilgili.

Bir kullanıcının metni doğrudan bir SQL sorgusuna ya da bir HTML sayfasına yapıştırıldığında, metin talimat olarak yorumlanmaya başlayabilir. Bu, en bilinen iki zafiyetin arkasında yatar: SQL injection ve Cross-Site Scripting (XSS). Doğru bağlam için doğru korumayı seçmeyi öğrenirsin: SQL için parametreleştirme, HTML için output encoding.

Haftanın öğrenme hedefleri

✓ Veri ile kod birbirine karıştığında injection’ın neden ortaya çıktığını açıklamak.

✓ SQL injection’ı parametreli sorgularla bulmak ve gidermek.

✓ Parametrelerin neden değerler için çalıştığını ama sorgunun yapısı için çalışmadığını ve bunun yerine ne zaman bir allowlist’e (izin verilen değerler listesi) ihtiyaç duyulduğunu açıklamak.

✓ XSS’i output encoding ile bulmak ve gidermek ve girdi doğrulamasının tek başına neden yetmediğini açıklamak.

✓ Hem saldırının durdurulduğunu hem de olağan işlevin yerinde kaldığını gösteren testler yazmak.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. SecureHub ile geçen haftayla aynı klasörde devam et.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=7bfe4688-5154-46d4-aab8-e28377d823e7&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 3 – SQL injection

Tisdag 27 oktober kl. 13.00–15.00

Genomgång av förra veckans labb, hur SQL injection fungerar och varför parameteriserade frågor löser problemet. Vi tittar också på var gränsen går: Parametrar skyddar värden men inte frågans struktur, som kolumnnamn och sorteringsordning. Live-demo följt av labb i SecureHub.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 4 – Input, output och XSS

Torsdag 29 oktober kl. 13.00–15.00

Genomgång av SQL-labben, skillnaden mellan att validera indata och att koda utdata, och hur XSS uppstår när text från en användare tolkas som HTML. Live-demo följt av labb i SecureHub.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 3 – SQL injection

Salı 27 Ekim, 13.00–15.00

Geçen haftanın labının gözden geçirilmesi, SQL injection’ın nasıl çalıştığı ve parametreli sorguların sorunu neden çözdüğü. Sınırın nerede olduğuna da bakıyoruz: Parametreler değerleri korur ama sütun adları ve sıralama düzeni gibi sorgunun yapısını korumaz. Canlı demo, ardından SecureHub’da lab.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 4 – Input, output ve XSS

Perşembe 29 Ekim, 13.00–15.00

SQL labının gözden geçirilmesi, girdiyi doğrulamak ile çıktıyı kodlamak arasındaki fark ve bir kullanıcının metni HTML olarak yorumlandığında XSS’in nasıl ortaya çıktığı. Canlı demo, ardından SecureHub’da lab.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6cddfbb8-e32f-44d3-9ab3-1d312f0ca0fb&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ 1. Labb: SQL injection i SecureHub

Påbörjas under session 3 och slutförs på egen hand

I SecureHub kan supportpersonal söka bland alla ärenden. Din uppgift är att ta reda på om söktermen bara används som sökord, eller om den kan ändra själva SQL-frågan.

Fullständiga instruktioner finns i filen labs/week-02-input-injection.md i SecureHub (övning A).

Arbeta enligt modellen:

Identifiera: Hur byggs sökfrågan i koden? Jämför searchTickets() med searchTicketsForUser() i src/repositories/tickets.ts. Varför är den ena säker men inte den andra?
Påvisa: Logga in som Sara Support och sök på ett ord som inte finns, så att du får noll träffar. Försök sedan bygga en sökterm som börjar med samma ord men ändå visar alla ärenden.
Åtgärda: Skriv om frågan så att söktermen alltid behandlas som ett värde och aldrig kan ändra SQL-strukturen.
Verifiera: Skriv ett test som visar att din sökterm från steg 2 inte längre visar alla ärenden, och ett test som visar att en vanlig sökning fortfarande fungerar.

Tips: Fundera på vad en apostrof (') gör när söktermen klistras in i SQL-frågan. Vi visar ett exempel under session 3.

✅ 2. Labb: XSS i kommentarer

Påbörjas under session 4 och slutförs på egen hand

I SecureHub kan man kommentera ärenden. Din uppgift är att ta reda på om en kommentar visas som text eller tolkas som HTML.

Fullständiga instruktioner finns i samma fil, labs/week-02-input-injection.md (övning B).

Arbeta enligt modellen:

Identifiera: Följ kommentaren från formuläret, via databasen, till sidan som visar ärendet. Var blir texten till HTML?
Påvisa: Skriv en kommentar med ofarlig HTML som bara ändrar utseendet, till exempel <b>fet text</b>. Blir texten fet?
Åtgärda: Se till att kommentaren kodas när den skrivs ut, så att den visas som text och inte som ny HTML.
Verifiera: Skriv ett test som visar att HTML-tecken i en kommentar visas som text, och ett test som visar att en vanlig kommentar fortfarande sparas och visas.

Tips: SecureHub använder mallspråket EJS. Ta reda på vilka sätt det finns att skriva ut ett värde i en EJS-mall och vad skillnaden är.

Reflektera: Både SQL injection och XSS handlar om att data tolkas som kod. Varför använder vi olika skydd för dem?

Inlämning? Labbarna lämnas inte in. Vi går igenom lösningar och vanliga fallgropar i början av nästa session.

✅ 3. Inför examinationen
Läs sidan Om examinationen i vecka 5, om du inte redan har gjort det.
Håll utkik efter en inbjudan från GitHub via e-post i början av kursvecka 3. Den gäller ditt examinationsrepo. Acceptera den inom 7 dagar, annars löper den ut.`,tr:`Görevler

Haftanın görevleri
✅ 1. Lab: SecureHub’da SQL injection

Oturum 3 sırasında başlanır ve kendi başına tamamlanır

SecureHub’da destek personeli tüm talepler arasında arama yapabilir. Görevin, arama teriminin yalnızca arama sözcüğü olarak mı kullanıldığını, yoksa SQL sorgusunun kendisini değiştirebilip değiştirmediğini öğrenmek.

Tam yönergeler SecureHub içindeki labs/week-02-input-injection.md dosyasında (alıştırma A).

Modele göre çalış:

Tanımla: Arama sorgusu kodda nasıl kuruluyor? src/repositories/tickets.ts içindeki searchTickets() ile searchTicketsForUser() işlevlerini karşılaştır. Biri neden güvenli, diğeri değil?
Göster: Sara Support olarak giriş yap ve var olmayan bir sözcük ara; sıfır sonuç al. Sonra aynı sözcükle başlayan ama yine de tüm talepleri gösteren bir arama terimi kurmayı dene.
Düzelt: Sorguyu, arama terimi her zaman bir değer olarak ele alınacak ve SQL yapısını asla değiştiremeyecek şekilde yeniden yaz.
Doğrula: 2. adımdaki arama teriminin artık tüm talepleri göstermediğini gösteren bir test ve olağan bir aramanın hâlâ çalıştığını gösteren bir test yaz.

İpucu: Arama terimi SQL sorgusuna yapıştırıldığında bir kesme işaretinin (') ne yaptığını düşün. Oturum 3’te bir örnek gösteriyoruz.

✅ 2. Lab: Yorumlarda XSS

Oturum 4 sırasında başlanır ve kendi başına tamamlanır

SecureHub’da taleplere yorum yapılabilir. Görevin, bir yorumun metin olarak mı gösterildiğini yoksa HTML olarak mı yorumlandığını öğrenmek.

Tam yönergeler aynı dosyada, labs/week-02-input-injection.md (alıştırma B).

Modele göre çalış:

Tanımla: Yorumu formdan, veritabanı üzerinden, talebi gösteren sayfaya kadar takip et. Metin nerede HTML’e dönüşüyor?
Göster: Yalnızca görünümü değiştiren zararsız HTML ile bir yorum yaz, örneğin <b>kalın metin</b>. Metin kalın oluyor mu?
Düzelt: Yorumun yazdırılırken kodlandığından emin ol; böylece yeni HTML olarak değil metin olarak gösterilir.
Doğrula: Bir yorumdaki HTML karakterlerinin metin olarak gösterildiğini gösteren bir test ve olağan bir yorumun hâlâ kaydedilip gösterildiğini gösteren bir test yaz.

İpucu: SecureHub, EJS şablon dilini kullanır. Bir EJS şablonunda bir değeri yazdırmanın hangi yolları olduğunu ve aralarındaki farkın ne olduğunu öğren.

Düşün: Hem SQL injection hem XSS, verinin kod olarak yorumlanmasıyla ilgilidir. Neden ikisi için farklı korumalar kullanıyoruz?

Teslim? Labs teslim edilmez. Çözümleri ve sık düşülen tuzakları bir sonraki oturumun başında gözden geçiriyoruz.

✅ 3. Sınava hazırlık
5. haftadaki Sınav hakkında (Om examinationen) sayfasını, henüz okumadıysan oku.
Kurs haftası 3’ün başında e-postayla GitHub’dan bir davet gelmesini bekle. Bu, sınav reposu içindir. 7 gün içinde kabul et, aksi halde süresi dolar.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=642ff203-160b-4927-8090-065276657821&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Injection och XSS

Vill du gå djupare? Injection finns med på OWASP Top 10 och omfattar både SQL injection och XSS. Här är några resurser att utforska. De flesta är på engelska.

📘 OWASP Top 10:2025 – A05 Injection Beskrivning av riskkategorin, med både SQL injection och XSS.

📘 OWASP SQL Injection Prevention Cheat Sheet Hur parameteriserade frågor fungerar, och vad du gör med delar som inte kan parameteriseras, som kolumnnamn och sorteringsordning.

📘 OWASP Cross Site Scripting Prevention Cheat Sheet Hur du kodar utdata för olika sammanhang i HTML.

🧪 PortSwigger Web Security Academy – SQL injection Gratis interaktiva labbar där du övar på att hitta SQL injection.

🧪 PortSwigger Web Security Academy – Cross-site scripting Gratis interaktiva labbar om olika typer av XSS.`,tr:`Derinleşme: Injection ve XSS

Daha derine inmek ister misin? Injection, OWASP Top 10’da yer alır ve hem SQL injection’ı hem XSS’i kapsar. İşte keşfedebileceğin bazı kaynaklar. Çoğu İngilizce.

📘 OWASP Top 10:2025 – A05 Injection Risk kategorisinin, hem SQL injection hem XSS ile birlikte açıklaması.

📘 OWASP SQL Injection Prevention Cheat Sheet Parametreli sorguların nasıl çalıştığı ve sütun adları ile sıralama düzeni gibi parametreleştirilemeyen parçalarla ne yapılacağı.

📘 OWASP Cross Site Scripting Prevention Cheat Sheet HTML’deki farklı bağlamlar için çıktının nasıl kodlanacağı.

🧪 PortSwigger Web Security Academy – SQL injection SQL injection bulma alıştırması yapabileceğin ücretsiz interaktif labs.

🧪 PortSwigger Web Security Academy – Cross-site scripting Farklı XSS türleri hakkında ücretsiz interaktif labs.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=18b1eac1-0b11-4d42-9066-194e4d5642bc&drawerTab=module`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v06-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=7bfe4688-5154-46d4-aab8-e28377d823e7&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v06-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6cddfbb8-e32f-44d3-9ab3-1d312f0ca0fb&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v06-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=642ff203-160b-4927-8090-065276657821&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v06-deepdive-injection-xss.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=18b1eac1-0b11-4d42-9066-194e4d5642bc&drawerTab=module`,tarih:`2026-12-03`}]},"cyber-v7":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Hittills har vi tittat på vem som får se vad, och på data som blir kod. Den här veckan handlar om identitet: Hur appen vet vem du är, och vad som händer när den litar för mycket på det klienten skickar.

Vi börjar med autentisering och sessioner: Hur du loggas in, hur servern kommer ihåg vem du är, och hur utloggning ska fungera. Sedan tittar vi på en lömsk brist som kallas mass assignment, där ett fält som klienten skickar kan ändra något det inte borde, till exempel din egen roll. Det kan leda till privilegieeskalering, att en vanlig användare gör sig själv till admin.

Läromål för veckan

✓ Förklara hur en applikation etablerar och upprätthåller användaridentitet med sessioner.

✓ Beskriva sessionsflödet: Hur en session skapas vid inloggning, används vid varje begäran och ogiltigförklaras vid utloggning.

✓ Förklara varför klienten aldrig är en säkerhetsgräns.

✓ Hitta och åtgärda mass assignment, så att klienten inte kan ändra känsliga fält som roll.

✓ Skriva tester som visar att en privilegieeskalering stoppas och att normal funktion finns kvar.

Inför veckan: Du behöver inte installera något nytt. Fortsätt med SecureHub i samma mapp som tidigare.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Şimdiye kadar kimin neyi görebileceğine ve kod haline gelen veriye baktık. Bu hafta kimlikle ilgili: Uygulama kim olduğunu nasıl bilir ve istemcinin gönderdiğine fazla güvendiğinde ne olur.

Kimlik doğrulama ve oturumlarla başlıyoruz: Nasıl giriş yaparsın, sunucu kim olduğunu nasıl hatırlar ve çıkış nasıl çalışmalı. Sonra mass assignment denen sinsi bir eksikliğe bakıyoruz; burada istemcinin gönderdiği bir alan, değiştirmemesi gereken bir şeyi değiştirebilir, örneğin kendi rolünü. Bu, ayrıcalık yükseltmeye, yani sıradan bir kullanıcının kendini admin yapmasına yol açabilir.

Haftanın öğrenme hedefleri

✓ Bir uygulamanın oturumlarla kullanıcı kimliğini nasıl kurduğunu ve sürdürdüğünü açıklamak.

✓ Oturum akışını anlatmak: Oturum girişte nasıl oluşturulur, her istekte nasıl kullanılır ve çıkışta nasıl geçersiz kılınır.

✓ İstemcinin neden asla bir güvenlik sınırı olmadığını açıklamak.

✓ Mass assignment’ı bulmak ve gidermek; böylece istemci rol gibi hassas alanları değiştiremez.

✓ Bir ayrıcalık yükseltmenin durdurulduğunu ve normal işlevin yerinde kaldığını gösteren testler yazmak.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. SecureHub ile daha önceki klasörde devam et.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8a600c24-c9f3-4baa-9751-ce65180d742f&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 5 – Autentisering, digital identitet och sessionshantering

Tisdag 3 november kl. 13.00–15.00

Hur inloggning och sessioner fungerar, vad servern litar på vid varje begäran, och hur en session ska ogiltigförklaras vid utloggning. Genomgång följt av praktisk utforskning av sessionsflödet i SecureHub.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 6 – Klientdata, mass assignment och privilegieeskalering

Torsdag 5 november kl. 13.00–15.00

Varför klienten aldrig är en säkerhetsgräns, hur mass assignment uppstår i kod, och hur man skyddar känsliga fält med en explicit tillåten fältmängd. Live-demo följt av labb i SecureHub.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 5 – Kimlik doğrulama, dijital kimlik ve oturum yönetimi

Salı 3 Kasım, 13.00–15.00

Girişin ve oturumların nasıl çalıştığı, sunucunun her istekte neye güvendiği ve bir oturumun çıkışta nasıl geçersiz kılınması gerektiği. Gözden geçirme, ardından SecureHub’da oturum akışının pratik keşfi.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 6 – İstemci verisi, mass assignment ve ayrıcalık yükseltme

Perşembe 5 Kasım, 13.00–15.00

İstemcinin neden asla bir güvenlik sınırı olmadığı, mass assignment’ın kodda nasıl ortaya çıktığı ve hassas alanların açık bir izinli alan kümesiyle nasıl korunacağı. Canlı demo, ardından SecureHub’da lab.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=35654bea-73f2-4d52-b27a-d38e49741c63&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ 1. Utforska sessionen

Under och efter session 5

Innan vi ändrar något ska du förstå hur identiteten fungerar i SecureHub.

Logga in och logga sedan ut. Försök därefter öppna /dashboard. Vad händer, och varför?
Öppna src/auth/middleware.ts. Var hämtas den inloggade användaren och rollen? Kommer de från sessionen eller från databasen?

Skriv ned i en mening: Vad litar servern på vid varje begäran, och vad kommer från klienten?

Titta gärna på det befintliga testet i tests/functional/app.test.ts som kontrollerar att utloggning ogiltigförklarar sessionen.

Inlämning? Den här uppgiften lämnas inte in. Den förbereder dig för labben i session 6.

✅ 2. Labb: Mass assignment i profilen

Påbörjas under session 6 och slutförs på egen hand

I SecureHub kan en inloggad användare ändra sitt visningsnamn på profilsidan. Din uppgift är att ta reda på om klienten kan ändra mer än så.

Fullständiga instruktioner finns i filen labs/week-03-identity.md i SecureHub.

Arbeta enligt modellen:

Identifiera: Öppna src/routes/profile.ts och uppdateringskoden i src/repositories/users.ts. Vilka fält skrivs till databasen? Formuläret visar bara visningsnamnet, men vilka fält kan en klient skicka utöver det?
Påvisa: Logga in som Alice, en vanlig användare. Skicka en profiluppdatering som förutom visningsnamnet även innehåller role=admin, till exempel med webbläsarens utvecklarverktyg eller i ett test. Öppna sedan /admin/users. Vad händer?
Åtgärda: Se till att servern bara skriver de fält som faktiskt ska vara skrivbara. Använd en explicit tillåten fältmängd, så att role aldrig kan sättas av klienten.

Verifiera: Skriv ett test som visar att ett försök att ändra rollen inte ger åtkomst till adminsidan, och ett test som visar att visningsnamnet fortfarande går att ändra.

Tips: Det finns två uppdateringsfunktioner i src/repositories/users.ts. Den ena är redan säker. Jämför dem, precis som du gjorde med sökfunktionerna förra veckan.

Reflektera: Rollen läses från databasen vid varje begäran, vilket är rätt. Varför blir mass assignment då så allvarligt?
Inlämning? Labben lämnas inte in. Vi går igenom lösningen i början av nästa session.
✅ 3. Inför examinationen

Den här veckan, kursvecka 3, får du ditt examinationsrepo.

Acceptera inbjudan från GitHub via e-post inom 7 dagar.
Du kan nu börja med område A och B, som bygger på behörighetskontroll (vecka 5) och SQL-struktur (vecka 6).

Dagens ämne, att klienten inte är en säkerhetsgräns, är direkt användbart i område A och C.`,tr:`Görevler

Haftanın görevleri
✅ 1. Oturumu keşfet

Oturum 5 sırasında ve sonrasında

Bir şeyi değiştirmeden önce SecureHub’da kimliğin nasıl çalıştığını anlamalısın.

Giriş yap ve sonra çıkış yap. Ardından /dashboard sayfasını açmayı dene. Ne oluyor ve neden?
src/auth/middleware.ts dosyasını aç. Oturum açmış kullanıcı ve rol nereden alınıyor? Oturumdan mı yoksa veritabanından mı geliyor?

Tek cümleyle yaz: Sunucu her istekte neye güveniyor ve istemciden ne geliyor?

tests/functional/app.test.ts içinde çıkışın oturumu geçersiz kıldığını kontrol eden mevcut teste de bak.

Teslim? Bu görev teslim edilmez. Seni oturum 6’daki laba hazırlar.

✅ 2. Lab: Profilde mass assignment

Oturum 6 sırasında başlanır ve kendi başına tamamlanır

SecureHub’da oturum açmış bir kullanıcı profil sayfasında görünen adını değiştirebilir. Görevin, istemcinin bundan fazlasını değiştirip değiştiremeyeceğini öğrenmek.

Tam yönergeler SecureHub içindeki labs/week-03-identity.md dosyasında.

Modele göre çalış:

Tanımla: src/routes/profile.ts ve src/repositories/users.ts içindeki güncelleme kodunu aç. Veritabanına hangi alanlar yazılıyor? Form yalnızca görünen adı gösteriyor, ama bunun ötesinde istemci hangi alanları gönderebilir?
Göster: Sıradan bir kullanıcı olan Alice olarak giriş yap. Görünen adın yanı sıra role=admin da içeren bir profil güncellemesi gönder; örneğin tarayıcının geliştirici araçlarıyla ya da bir testte. Sonra /admin/users sayfasını aç. Ne oluyor?
Düzelt: Sunucunun yalnızca gerçekten yazılabilir olması gereken alanları yazdığından emin ol. Açık bir izinli alan kümesi kullan; böylece role istemci tarafından asla ayarlanamaz.

Doğrula: Rolü değiştirme girişiminin admin sayfasına erişim vermediğini gösteren bir test ve görünen adın hâlâ değiştirilebildiğini gösteren bir test yaz.

İpucu: src/repositories/users.ts içinde iki güncelleme işlevi var. Biri zaten güvenli. Geçen hafta arama işlevleriyle yaptığın gibi karşılaştır.

Düşün: Rol her istekte veritabanından okunuyor, ki bu doğru. O halde mass assignment neden bu kadar ciddi?
Teslim? Lab teslim edilmez. Çözümü bir sonraki oturumun başında gözden geçiriyoruz.
✅ 3. Sınava hazırlık

Bu hafta, kurs haftası 3, sınav reponu alırsın.

E-postayla GitHub’dan gelen daveti 7 gün içinde kabul et.
Artık yetki kontrolüne (5. hafta) ve SQL yapısına (6. hafta) dayanan A ve B alanlarına başlayabilirsin.

Bugünün konusu, yani istemcinin bir güvenlik sınırı olmaması, A ve C alanlarında doğrudan işe yarar.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=29305905-d229-4173-8394-0ce031b398c1&drawerTab=module`},{tip:`metin`,baslik:`Disco · Självstudier / Bireysel çalışma`,sv:`(NOTE: drawer text only; the page also embeds an interactive widget — quiz/Sabotören — whose content is not in the page text.)

Självstudier: Vem litar servern på?

Den här veckan övar du på hur SecureHub identifierar användaren, hanterar sessioner och avgör vilka uppgifter servern kan lita på.

Börja med quizet, fortsätt med Sabotören och avsluta med kodgranskning och reflektion. Gör övningarna mellan torsdag och tisdag. Räkna med 3–5 timmar.

Frivilligt men rekommenderat. Inget lämnas in och inget betygsätts.

Spara dina labbändringar med Git innan du börjar med Sabotören, så att du kan återställa koden mellan övningarna.

Vill du ha mer plats? Öppna vecka 7 i helskärm.

Framstegen sparas i webbläsaren för det visningsläge du väljer. Fortsätt i samma läge nästa gång.

Fastnar du? Skriv i #cyber-for-devs-fall-2026 på Slack, eller ta med frågan till tisdag.`,tr:`Bireysel çalışma: Sunucu kime güvenir?

Bu hafta SecureHub’ın kullanıcıyı nasıl tanımladığını, oturumları nasıl yönettiğini ve sunucunun hangi bilgilere güvenebileceğine nasıl karar verdiğini alıştırıyorsun.

Quiz ile başla, Sabotör (Sabotören) ile devam et ve kod incelemesi ile düşünmeyle bitir. Alıştırmaları perşembe ile salı arasında yap. 3–5 saat hesapla.

İsteğe bağlı ama önerilir. Hiçbir şey teslim edilmez ve not verilmez.

Sabotör’e başlamadan önce lab değişikliklerini Git ile kaydet; böylece alıştırmalar arasında kodu geri yükleyebilirsin.

Daha fazla yer ister misin? 7. haftayı tam ekranda aç.

İlerleme, seçtiğin görüntüleme modu için tarayıcıda saklanır. Bir sonraki sefer aynı modda devam et.

Takıldın mı? Slack’te #cyber-for-devs-fall-2026 kanalına yaz ya da soruyu salıya getir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=98f180f9-892b-4f0b-bffc-1255e1006334&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Identitet och klientdata

Vill du gå djupare? Autentisering och behörighet ligger högt på OWASP Top 10. Här är några resurser att utforska. De flesta är på engelska.

📘 OWASP Top 10:2025 – A07 Authentication Failures Riskkategorin om autentisering och sessionshantering.

📘 OWASP Top 10:2025 – A01 Broken Access Control Mass assignment och privilegieeskalering hör hit.

📘 OWASP Session Management Cheat Sheet Praktiska rekommendationer för hur sessioner skapas, används och ogiltigförklaras.

📘 OWASP Mass Assignment Cheat Sheet Hur man skyddar sig genom att tillåta bara utvalda fält.

🧪 PortSwigger Web Security Academy – Authentication Gratis interaktiva labbar om brister i autentisering.

🧪 PortSwigger Web Security Academy – Access control Interaktiva labbar, bland annat om privilegieeskalering.`,tr:`Derinleşme: Kimlik ve istemci verisi

Daha derine inmek ister misin? Kimlik doğrulama ve yetki, OWASP Top 10’da üst sıralarda yer alır. İşte keşfedebileceğin bazı kaynaklar. Çoğu İngilizce.

📘 OWASP Top 10:2025 – A07 Authentication Failures Kimlik doğrulama ve oturum yönetimiyle ilgili risk kategorisi.

📘 OWASP Top 10:2025 – A01 Broken Access Control Mass assignment ve ayrıcalık yükseltme buraya aittir.

📘 OWASP Session Management Cheat Sheet Oturumların nasıl oluşturulacağı, kullanılacağı ve geçersiz kılınacağı konusunda pratik öneriler.

📘 OWASP Mass Assignment Cheat Sheet Yalnızca seçilmiş alanlara izin vererek nasıl korunulacağı.

🧪 PortSwigger Web Security Academy – Authentication Kimlik doğrulamadaki eksiklikler üzerine ücretsiz interaktif labs.

🧪 PortSwigger Web Security Academy – Access control Ayrıcalık yükseltme dahil olmak üzere interaktif labs.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=99125ac7-48ab-42e5-967f-bafda9740b04&drawerTab=module`},{tip:`metin`,baslik:`Disco quiz-sayfası · 02 · Sabotören / 02 · Sabotör`,sv:`02 · Sabotören (1,5–2,5 timmar)

Nästa sprint ska teamet skriva om inloggningen. Din teamlead säger: *"Innan någon rör koden vill jag ha tester som skriker om vi råkar ta sönder säkerheten."*

Sessionshanteringen i SecureHub är faktiskt bra. Din uppgift är att **låsa fast** det som är bra med tester, och sedan **sabotera koden** för att bevisa att testerna fungerar. Ett säkerhetstest är bara värt något om det kan bli rött.

Arbeta i din vanliga SecureHub-mapp. Lägg nya tester sist i \`tests/functional/app.test.ts\`, innanför den sista \`});\`. Granska dina ändringar med \`git status\` och \`git diff\` och committa det labbarbete du vill behålla innan du börjar. Då kan du återställa sabotagen utan att förlora dina tidigare lösningar. Skapa sedan en egen gren:

\`\`\`
git switch -c sjalvstudier-vecka-7
\`\`\`

Kör \`npm test\` före ändringarna och notera utgångsläget. De tre nya sessionstesterna ska gå igenom innan du saboterar koden.

### Hitta de tre egenskaperna (15 min)

Här är tre säkerhetsegenskaper som SecureHub upprätthåller i dag:

1. **Utloggning ogiltigförklarar sessionen på servern.**
2. **Inloggning ger alltid ett nytt session-id.**
3. **Rollen läses från databasen vid varje begäran.**

Hitta raden eller funktionen i koden som upprätthåller var och en. Skriv ned fil och funktion.

Ledtrådar:

- Två av dem finns i \`src/routes/auth.ts\`.

- Den tredje finns i \`src/auth/middleware.ts\`.

### Test 1: Utloggning (20–30 min)

Skriv ett test som visar att en kaka från en inloggning är **värdelös efter utloggning**, även om någon har sparat en kopia av den.

Tänk som en angripare: Du har kopierat Alices kaka. Alice loggar ut. Kommer du fortfarande in?

Ledtrådar:

- Använd \`request(server)\` i stället för \`loggedIn()\`, så att du själv har kontroll över kakan.

- Kakan finns i \`login.headers['set-cookie'][0]\`. Du behöver bara delen före första semikolonet.

- Skicka med kakan med \`.set('Cookie', cookie)\`. Gör tre anrop: Dashboard (ska fungera), logout, dashboard igen (ska skicka till /login).

### Test 2: Session fixation (30–40 min)

Skriv ett test som visar att en kaka som fanns **före** en inloggning inte blir inloggad som någon annan.

Scenario: Bob loggar in och får en kaka. Han lyckas plantera samma kaka i Alices webbläsare. Alice loggar in. Kan Bob nu använda sin gamla kaka och se Alices profil?

Ledtrådar:

- Logga in som Bob med \`request(server)\` och spara kakan, precis som i test 1.

- Logga in som Alice, men skicka med Bobs kaka med \`.set('Cookie', planted)\`.

- Spara Alices nya kaka. Kontrollera att den skiljer sig från den planterade och ger Alices profil. Den gamla kakan ska nu skickas till /login.

### Test 3: Rollen från databasen (30–40 min)

Skriv ett test som visar att en admin som **nedgraderas** förlorar åtkomst till \`/admin/users\` direkt, utan att logga ut.

Testet behöver ändra rollen direkt i databasen, och sedan återställa den så att andra tester inte påverkas.

Ledtrådar:

- Testerna använder databasen i \`process.env.DATABASE_PATH\`. Öppna den med \`better-sqlite3\`, som redan är installerat.

- Admin har id 4. Uppdatera \`role\` till \`'user'\`, gör anropet och återställ till \`'admin'\`.

- Lägg återställningen i ett \`finally\`-block, så att den körs även om testet misslyckas.

### Sabotera (20–30 min)

Nu bevisar du att testerna fungerar. Gör **ett** sabotage i taget, kör \`npm test\`, och återställ sedan koden.

**Sabotage A:** I \`logout\` i \`src/routes/auth.ts\`: Ta bort \`request.session.destroy(...)\` och gör bara \`response.redirect('/login')\`.

**Sabotage B:** I \`POST /login\`: Ta bort \`regenerate\` och sätt bara \`request.session.userId = user.id;\` följt av en redirect.

**Sabotage C:** Spara rollen i sessionen vid inloggning, och låt \`src/routes/admin.ts\` läsa rollen från sessionen i stället för från \`request.user\`.

Återställ koden mellan varje sabotage med kommandot nedan. Det återställer de två källfilerna till din senaste commit, så dina nya tester finns kvar:

\`\`\`
git restore -- src/routes/auth.ts src/routes/admin.ts
\`\`\`

Skriv ned: Vilket test blev rött av vilket sabotage? Och blev något av kursens **befintliga** tester rött?

Ledtrådar:

- Sabotage C: Skriv \`(request.session as any).role = user.role;\` efter raden som sätter \`userId\`. I admin.ts: \`(request.session as any).role !== 'admin'\`.

- Om inget test blir rött: Kontrollera att du sparade filen och att du ändrade rätt rad.`,tr:`02 · Sabotör (Sabotören) (1,5–2,5 saat)

Bir sonraki sprint’te ekip girişi (login) yeniden yazacak. Takım liderin diyor ki: *"Kimse koda dokunmadan önce, güvenliği yanlışlıkla bozarsak bağıran testler istiyorum."*

SecureHub’daki oturum yönetimi aslında iyi. Senin görevin, iyi olan şeyi testlerle **sabitlemek** ve sonra testlerin çalıştığını kanıtlamak için **kodu sabote etmek**. Bir güvenlik testi ancak kırmızı olabiliyorsa değerlidir.

Her zamanki SecureHub klasöründe çalış. Yeni testleri \`tests/functional/app.test.ts\` dosyasının sonuna, son \`});\` içine ekle. Değişikliklerini \`git status\` ve \`git diff\` ile incele ve başlamadan önce saklamak istediğin lab çalışmasını commit et. Böylece önceki çözümlerini kaybetmeden sabotajı geri alabilirsin. Sonra kendi branch’ini aç:

\`\`\`
git switch -c sjalvstudier-vecka-7
\`\`\`

Değişikliklerden önce \`npm test\` çalıştır ve başlangıç durumunu not et. Üç yeni oturum testi, kodu sabote etmeden önce geçmeli.

### Üç özelliği bul (15 dk)

İşte SecureHub’ın bugün sağladığı üç güvenlik özelliği:

1. **Çıkış (logout), oturumu sunucuda geçersiz kılar.**
2. **Giriş her zaman yeni bir session-id verir.**
3. **Rol, her istekte veritabanından okunur.**

Bunların her birini sağlayan satırı veya işlevi kodda bul. Dosyayı ve işlevi yaz.

İpuçları:

- İkisi \`src/routes/auth.ts\` içinde.

- Üçüncüsü \`src/auth/middleware.ts\` içinde.

### Test 1: Çıkış (20–30 dk)

Bir girişten alınan çerezin, biri onun bir kopyasını kaydetmiş olsa bile, **çıkıştan sonra işe yaramaz** olduğunu gösteren bir test yaz.

Bir saldırgan gibi düşün: Alice’in çerezini kopyaladın. Alice çıkış yapıyor. Hâlâ içeri girebiliyor musun?

İpuçları:

- Çerez üzerinde kontrol sende olsun diye \`loggedIn()\` yerine \`request(server)\` kullan.

- Çerez \`login.headers['set-cookie'][0]\` içinde. Yalnızca ilk noktalı virgülden önceki kısma ihtiyacın var.

- Çerezi \`.set('Cookie', cookie)\` ile gönder. Üç çağrı yap: Dashboard (çalışmalı), logout, dashboard tekrar (/login’e yönlendirmeli).

### Test 2: Session fixation (30–40 dk)

Bir girişten **önce** var olan bir çerezin, başka biri olarak giriş yapmış sayılmadığını gösteren bir test yaz.

Senaryo: Bob giriş yapıyor ve bir çerez alıyor. Aynı çerezi Alice’in tarayıcısına yerleştirmeyi başarıyor. Alice giriş yapıyor. Bob şimdi eski çerezini kullanıp Alice’in profilini görebilir mi?

İpuçları:

- Test 1’deki gibi \`request(server)\` ile Bob olarak giriş yap ve çerezi kaydet.

- Alice olarak giriş yap ama Bob’un çerezini \`.set('Cookie', planted)\` ile gönder.

- Alice’in yeni çerezini kaydet. Yerleştirilen çerezden farklı olduğunu ve Alice’in profilini verdiğini kontrol et. Eski çerez artık /login’e yönlendirilmeli.

### Test 3: Veritabanından gelen rol (30–40 dk)

Yetkisi **düşürülen** bir admin’in, çıkış yapmadan \`/admin/users\` erişimini hemen kaybettiğini gösteren bir test yaz.

Testin rolü doğrudan veritabanında değiştirmesi, sonra diğer testler etkilenmesin diye geri yüklemesi gerekir.

İpuçları:

- Testler \`process.env.DATABASE_PATH\` içindeki veritabanını kullanır. Onu zaten kurulu olan \`better-sqlite3\` ile aç.

- Admin’in id’si 4. \`role\`’ü \`'user'\` yap, çağrıyı yap ve \`'admin'\`e geri yükle.

- Geri yüklemeyi bir \`finally\` bloğuna koy; böylece test başarısız olsa bile çalışır.

### Sabote et (20–30 dk)

Şimdi testlerin çalıştığını kanıtlıyorsun. Bir seferde **bir** sabotaj yap, \`npm test\` çalıştır, sonra kodu geri yükle.

**Sabotaj A:** \`src/routes/auth.ts\` içindeki \`logout\`’ta: \`request.session.destroy(...)\` çağrısını kaldır ve sadece \`response.redirect('/login')\` yap.

**Sabotaj B:** \`POST /login\` içinde: \`regenerate\`’i kaldır ve sadece \`request.session.userId = user.id;\` yazıp ardından yönlendir.

**Sabotaj C:** Rolü girişte oturuma kaydet ve \`src/routes/admin.ts\`’nin rolü \`request.user\` yerine oturumdan okumasını sağla.

Her sabotaj arasında kodu aşağıdaki komutla geri yükle. Bu komut iki kaynak dosyayı son commit’ine döndürür; yeni testlerin kalır:

\`\`\`
git restore -- src/routes/auth.ts src/routes/admin.ts
\`\`\`

Yaz: Hangi sabotajdan hangi test kırmızı oldu? Ve kursun **mevcut** testlerinden herhangi biri kırmızı oldu mu?

İpuçları:

- Sabotaj C: \`userId\`’yi ayarlayan satırdan sonra \`(request.session as any).role = user.role;\` yaz. admin.ts’de: \`(request.session as any).role !== 'admin'\`.

- Hiçbir test kırmızı olmazsa: Dosyayı kaydettiğini ve doğru satırı değiştirdiğini kontrol et.`,url:`https://saker-kodning.pages.dev/?embed=1&week=7`},{tip:`metin`,baslik:`Disco quiz-sayfası · 04 · Extra: Prova på riktigt / 04 · Ekstra: Gerçekten dene`,sv:`04 · Extra: Prova på riktigt (30–60 minuter)
Två gratis labbar från PortSwigger Web Security Academy. Du behöver ett gratis konto. Burp Suite behövs inte: Webbläsarens utvecklarverktyg räcker.
- Lab: User role controlled by request parameter — Samma brist som snutt 2. Leta efter en kaka som avgör om du är admin.
  https://portswigger.net/web-security/access-control/lab-user-role-controlled-by-request-parameter
- Lab: User role can be modified in user profile — Mass assignment i JSON. Titta på svaret när du byter e-postadress: Vilka fält finns där?
  https://portswigger.net/web-security/access-control/lab-user-role-can-be-modified-in-user-profile
- OWASP Mass Assignment Cheat Sheet — Hur olika ramverk skyddar mot mass assignment, till exempel \`$fillable\` i Laravel och strong parameters i Rails.
  https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html`,tr:`04 · Ekstra: Gerçekten dene (30–60 dakika)
PortSwigger Web Security Academy’den iki ücretsiz lab. Ücretsiz bir hesap gerekir. Burp Suite’e gerek yok: Tarayıcının geliştirici araçları yeter.
- Lab: User role controlled by request parameter — 2. kod parçasındaki (snutt 2) aynı eksiklik. Admin olup olmadığına karar veren bir çerez ara.
  https://portswigger.net/web-security/access-control/lab-user-role-controlled-by-request-parameter
- Lab: User role can be modified in user profile — JSON’da mass assignment. E-posta adresini değiştirdiğinde yanıta bak: Orada hangi alanlar var?
  https://portswigger.net/web-security/access-control/lab-user-role-can-be-modified-in-user-profile
- OWASP Mass Assignment Cheat Sheet — Farklı çerçevelerin mass assignment’a karşı nasıl koruduğu; örneğin Laravel’de \`$fillable\` ve Rails’te strong parameters.
  https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html`,url:`https://saker-kodning.pages.dev/?embed=1&week=7`},{tip:`metin`,baslik:`Disco quiz-sayfası · 05 · Reflektion / 05 · Düşünme`,sv:`05 · Reflektion (10 minuter)
Svaren sparas bara i din webbläsare. Ta med en fråga till tisdagens session om något var oklart.
- Vilken av de tre sabotagen hade du inte upptäckt utan ett test? Varför?
- Tänk på en app du själv har jobbat med. Finns det något ställe där servern litar på data från klienten?
- Vad vill du fråga om på tisdag?
Sammanfattning: Sessioner och klientdata
- Sessionskakan: connect.sid pekar på en session på servern. Sessionen innehåller userId.
- Rollen hämtas per begäran: Hämta den aktuella rollen från databasen varje gång.
- Profilen använder en allowlist: Skriv bara de fält som användaren får ändra.`,tr:`05 · Düşünme (Reflektion) (10 dakika)
Cevaplar yalnızca senin tarayıcında saklanır. Bir şey belirsizse salı oturumuna bir soru getir.
- Üç sabotajdan hangisini bir test olmadan fark edemezdin? Neden?
- Kendi çalıştığın bir uygulamayı düşün. Sunucunun istemciden gelen veriye güvendiği bir yer var mı?
- Salı günü neyi sormak istiyorsun?
Özet: Oturumlar ve istemci verisi
- Oturum çerezi: connect.sid sunucudaki bir oturuma işaret eder. Oturum userId’yi içerir.
- Rol her istekte alınır: Güncel rolü her seferinde veritabanından al.
- Profil bir allowlist kullanır: Yalnızca kullanıcının değiştirebileceği alanları yaz.`,url:`https://saker-kodning.pages.dev/?embed=1&week=7`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v07-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8a600c24-c9f3-4baa-9751-ce65180d742f&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v07-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=35654bea-73f2-4d52-b27a-d38e49741c63&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v07-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=29305905-d229-4173-8394-0ce031b398c1&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v07-sjalvstudier.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=98f180f9-892b-4f0b-bffc-1255e1006334&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v07-deepdive-identitet-klientdata.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=99125ac7-48ab-42e5-967f-bafda9740b04&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v07-quiz.md`,url:`https://saker-kodning.pages.dev/?embed=1&week=7`,tarih:`2026-12-03`,not:`Quiz + Sabotören + reflektion (gömülü site, salt okunur)`}]},"cyber-v8":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Förra veckan handlade om identitet: hur SecureHub vet vem du är, hur sessionen hålls vid liv och varför klienten aldrig får bestämma sin egen roll. Den här veckan tittar vi på det som skyddar identiteten och systemet bakom den: lösenord, hemligheter och annan skyddsvärd information.

Vi börjar med hur lösenord lagras och varför en snabb, generell hashfunktion är fel verktyg. Sedan granskar vi var hemligheter och konfiguration läcker ut, i HTML-svar, diagnostiksidor och loggar, och hur principen om minsta privilegium begränsar skadan.

Läromål för veckan
✓ Förklara varför snabba generella hashfunktioner som SHA-256 inte är lämpliga för lösenordslagring, och vad salt och arbetsfaktor tillför.
✓ Ersätta en osäker lösenordshash med en etablerad lösenordshashfunktion och verifiera att inloggning fortfarande fungerar.
✓ Identifiera var hemligheter, konfiguration och annan skyddsvärd information exponeras i kod, svar och loggar.
✓ Begränsa åtkomst till diagnostisk information enligt principen om minsta privilegium.
✓ Skriva regressionstester som visar att lösenord lagras säkert och att känslig information inte läcker till fel användare.

Inför veckan: Du behöver inte installera något nytt. Fortsätt med SecureHub i samma mapp som tidigare.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Geçen hafta kimlikle ilgiliydi: SecureHub kim olduğunu nasıl bilir, oturum nasıl canlı tutulur ve istemci kendi rolünü neden asla belirleyemez. Bu hafta kimliği ve arkasındaki sistemi koruyan şeye bakıyoruz: parolalar, sırlar ve diğer korunmaya değer bilgiler.

Parolaların nasıl saklandığıyla ve hızlı, genel bir hash işlevinin neden yanlış araç olduğuyla başlıyoruz. Sonra sırların ve yapılandırmanın nerelerden sızdığını inceliyoruz: HTML yanıtları, diagnostik sayfaları ve loglar; ve en az ayrıcalık ilkesinin zararı nasıl sınırladığını.

Haftanın öğrenme hedefleri
✓ SHA-256 gibi hızlı genel hash işlevlerinin parola saklamaya neden uygun olmadığını ve salt ile iş faktörünün ne kattığını açıklamak.
✓ Güvensiz bir parola hash’ini yerleşik bir parola hash işleviyle değiştirmek ve girişin hâlâ çalıştığını doğrulamak.
✓ Sırların, yapılandırmanın ve diğer korunmaya değer bilgilerin kodda, yanıtlarda ve loglarda nerelerde açığa çıktığını belirlemek.
✓ Diagnostik bilgiye erişimi en az ayrıcalık ilkesine göre sınırlamak.
✓ Parolaların güvenli saklandığını ve hassas bilginin yanlış kullanıcılara sızmadığını gösteren regresyon testleri yazmak.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. SecureHub ile daha önceki klasörde devam et.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b02c2b23-d7b5-4e2b-950f-adda6748a919&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 7 – Lösenord och kryptografiska byggblock

Tisdag 10 november kl. 13.00–15.00

Vi jämför hur lösenord lagras i SecureHub med hur det bör göras: vad som skiljer en generell hashfunktion från en lösenordshashfunktion, och vilken roll salt och arbetsfaktor spelar. Vi går också igenom grundprinciper för säkra kryptografiska val, framför allt varför du använder etablerade bibliotek i stället för att bygga egna lösningar. Sessionen avslutas med att vi åtgärdar och verifierar lösenordslagringen i SecureHub.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 8 – Hemligheter och skyddsvärd information

Torsdag 12 november kl. 13.00–15.00

Vi inventerar vilka värden som finns i SecureHub: seed-data, konfiguration, HTML-svar och logghändelser. Vi skiljer på fiktiva träningsvärden och riktiga hemligheter, granskar debug-sidan och diskuterar vem som faktiskt behöver se diagnostisk information. Vi tittar också på login-loggen och vilka fält som är rimliga att logga.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 7 – Parolalar ve kriptografik yapı taşları

Salı 10 Kasım, 13.00–15.00

SecureHub’da parolaların nasıl saklandığını, nasıl saklanması gerektiğiyle karşılaştırıyoruz: genel bir hash işlevini parola hash işlevinden ayıran şey nedir ve salt ile iş faktörü hangi rolü oynar. Güvenli kriptografik seçimlerin temel ilkelerini de gözden geçiriyoruz; özellikle kendi çözümlerini kurmak yerine neden yerleşik kütüphaneler kullandığını. Oturum, SecureHub’daki parola saklamanın düzeltilip doğrulanmasıyla biter.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 8 – Sırlar ve korunmaya değer bilgiler

Perşembe 12 Kasım, 13.00–15.00

SecureHub’da hangi değerlerin bulunduğunu envanterliyoruz: seed verisi, yapılandırma, HTML yanıtları ve log olayları. Kurgusal eğitim değerleri ile gerçek sırları ayırıyoruz, hata ayıklama sayfasını inceliyoruz ve diagnostik bilgiyi aslında kimin görmesi gerektiğini tartışıyoruz. Giriş loguna ve hangi alanları loglamanın makul olduğuna da bakıyoruz.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8d401ff0-1357-4244-9ecf-31e977f94b7c&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ Labb: Lösenord och hemligheter i SecureHub

Arbeta igenom labs/week-04-secrets-data.md i SecureHub. Labben har två obligatoriska delar. Använd kursens arbetsmodell för båda:

Del 1: Lösenordslagring (src/auth/password.ts)
Identifiera: Granska lösenordshjälparen. Vilken hashfunktion används, och vilket säkerhetsantagande håller inte?
Påvisa: Visa vad det betyder i praktiken. Vad händer till exempel om två användare har samma lösenord, och hur snabbt kan en angripare pröva gissningar mot en läckt hash?
Åtgärda: Ersätt den snabba generella hashen med säker lösenordshashing. Använd ett etablerat bibliotek i stället för att bygga en egen lösning.
Verifiera: Skriv tester som visar att hashen är saltad (samma lösenord ger olika hashar), att rätt lösenord godkänns och att fel lösenord avvisas.
Del 2: Diagnostik och konfiguration (src/routes/debug.ts)
Identifiera: Logga in som Alice och besök /debug/config. Vad visas, och vem borde få se det?
Påvisa: Visa att en vanlig användare kommer åt konfigurationsvärden som aldrig borde exponeras.
Åtgärda: Begränsa sidan till rätt behörighet, eller ta bort endpointen helt. Motivera ditt val.
Verifiera: Skriv ett negativt test som visar att en vanlig användare inte kommer åt sidan och att svaret inte innehåller några hemliga värden.
Gör sedan labbens övriga steg:
Inventera vilka värden som finns i seed-filer, konfiguration, HTML-svar och logghändelser.
Markera vilka värden som är fiktiva träningsvärden och vilka typer av värden som aldrig ska exponeras.
Granska login-loggen och föreslå ett minimalt fälturval som fortfarande går att använda vid felsökning. Själva logg-åtgärden gör vi i Vecka 11 (labb 7).
Motivera kort varför inga riktiga hemligheter behövs i den lokala övningen.

Tips: När du har bytt hashfunktion fungerar inte de gamla lösenordshasharna i databasen längre. Kör npm run db:reset så att träningskontona skapas på nytt med den nya hashen. Du kommer också märka att testerna tar längre tid. Det är meningen: en lösenordshash ska vara långsam.

✅ Valfri fördjupning: PortSwigger

Om du blir klar tidigt: gör PortSwiggers labb om informationsläckage via en debug-sida (länk under Deep-dive). Jämför med SecureHub: vilken information läckte där, och hur hade samma åtgärd sett ut?

Inlämning? Labben lämnas inte in. Vi går igenom lösningarna i början av nästa session.

✅ Inför examinationen

Vi är nu i kursvecka 4. Enligt det rekommenderade tempot ska område A och B vara klara, och du bör ha påbörjat område C (lösenordsbyte). Område C bygger på samma principer som veckans labb, så passa på att jämföra din lösning med hur lösenordshjälparen i examinationsrepot används. Använd den etablerade lösenordshjälparen i stället för att bygga en egen hash.

Har du frågor om din examinationskod? Skicka dem som DM, inte i kanalen.`,tr:`Görevler

Haftanın görevleri
✅ Lab: SecureHub’da parolalar ve sırlar

SecureHub’daki labs/week-04-secrets-data.md dosyasını baştan sona çalış. Labın iki zorunlu bölümü var. İkisi için de kursun çalışma modelini kullan:

Bölüm 1: Parola saklama (src/auth/password.ts)
Tanımla: Parola yardımcısını incele. Hangi hash işlevi kullanılıyor ve hangi güvenlik varsayımı geçerli değil?
Göster: Bunun pratikte ne anlama geldiğini göster. Örneğin iki kullanıcının aynı parolası varsa ne olur ve bir saldırgan sızdırılmış bir hash’e karşı tahminleri ne kadar hızlı deneyebilir?
Düzelt: Hızlı genel hash’i güvenli parola hash’i ile değiştir. Kendi çözümünü kurmak yerine yerleşik bir kütüphane kullan.
Doğrula: Hash’in saltlı olduğunu (aynı parola farklı hash’ler verir), doğru parolanın kabul edildiğini ve yanlış parolanın reddedildiğini gösteren testler yaz.
Bölüm 2: Diagnostik ve yapılandırma (src/routes/debug.ts)
Tanımla: Alice olarak giriş yap ve /debug/config sayfasını ziyaret et. Ne gösteriliyor ve bunu kim görmeli?
Göster: Sıradan bir kullanıcının asla açığa çıkmaması gereken yapılandırma değerlerine eriştiğini göster.
Düzelt: Sayfayı doğru yetkiyle sınırla veya endpoint’i tamamen kaldır. Seçimini gerekçelendir.
Doğrula: Sıradan bir kullanıcının sayfaya erişemediğini ve yanıtın hiçbir gizli değer içermediğini gösteren bir negatif test yaz.
Sonra labın diğer adımlarını yap:
Seed dosyalarında, yapılandırmada, HTML yanıtlarında ve log olaylarında hangi değerlerin bulunduğunu envanterle.
Hangilerinin kurgusal eğitim değeri olduğunu ve hangi tür değerlerin asla açığa çıkmaması gerektiğini işaretle.
Giriş logunu incele ve hata ayıklamada hâlâ kullanılabilecek asgari bir alan seçimi öner. Asıl log düzeltmesini 11. Haftada (lab 7) yapıyoruz.
Yerel alıştırmada neden gerçek sırlara gerek olmadığını kısaca gerekçelendir.

İpucu: Hash işlevini değiştirdikten sonra veritabanındaki eski parola hash’leri artık çalışmaz. Eğitim hesaplarının yeni hash ile yeniden oluşturulması için npm run db:reset çalıştır. Testlerin daha uzun sürdüğünü de fark edeceksin. Bu istenen bir şey: bir parola hash’i yavaş olmalıdır.

✅ İsteğe bağlı derinleşme: PortSwigger

Erken bitirirsen: PortSwigger’ın bir hata ayıklama sayfası üzerinden bilgi sızıntısı labını yap (bağlantı Derinleşme altında). SecureHub ile karşılaştır: orada hangi bilgi sızdı ve aynı düzeltme nasıl görünürdü?

Teslim? Lab teslim edilmez. Çözümleri bir sonraki oturumun başında gözden geçiriyoruz.

✅ Sınava hazırlık

Şimdi kurs haftası 4’tesin. Önerilen tempoya göre A ve B alanları bitmiş olmalı ve C alanına (parola değişimi) başlamış olmalısın. C alanı bu haftanın labıyla aynı ilkelere dayanır; bu yüzden çözümünü, sınav reposundaki parola yardımcısının kullanımıyla karşılaştırmak için fırsat bu. Kendi hash’ini kurmak yerine yerleşik parola yardımcısını kullan.

Sınav kodun hakkında sorun mu var? Bunları kanala değil, DM olarak gönder.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=db9236c1-5702-46a2-b13e-5c36b86cb7dd&drawerTab=module`},{tip:`metin`,baslik:`Disco · Självstudier / Bireysel çalışma`,sv:`(NOTE: drawer text only; the page also embeds an interactive widget — quiz/Sabotören — whose content is not in the page text.)

Självstudier: Lösenord och hemligheter

Den här veckan undersöker du hur SecureHub hanterar lösenord och hemligheter. Du övar på att välja rätt kryptografiskt byggblock och granska var känsliga uppgifter kan hamna.

Börja med quizet, fortsätt med Sabotören och granska hur koden hanterar lösenord och hemligheter. Gör övningarna mellan torsdag och tisdag. Räkna med 3–4 timmar.

Frivilligt men rekommenderat. Inget lämnas in och inget betygsätts.

Arbeta i din lokala SecureHub-mapp med fiktiva lösenord och nycklar. Spara dina labbändringar med Git innan du börjar.

Vill du ha mer plats? Öppna vecka 8 i helskärm.

Framstegen sparas i webbläsaren för det visningsläge du väljer. Fortsätt i samma läge nästa gång.

Fastnar du? Skriv i #cyber-for-devs-fall-2026 på Slack, eller ta med frågan till tisdag.`,tr:`Bireysel çalışma: Parolalar ve sırlar

Bu hafta SecureHub’ın parolaları ve sırları nasıl ele aldığını inceliyorsun. Doğru kriptografik yapı taşını seçmeyi ve hassas bilgilerin nerelere düşebileceğini incelemeyi alıştırıyorsun.

Quiz ile başla, Sabotör (Sabotören) ile devam et ve kodun parolaları ve sırları nasıl ele aldığını incele. Alıştırmaları perşembe ile salı arasında yap. 3–4 saat hesapla.

İsteğe bağlı ama önerilir. Hiçbir şey teslim edilmez ve not verilmez.

Yerel SecureHub klasöründe kurgusal parolalar ve anahtarlarla çalış. Başlamadan önce lab değişikliklerini Git ile kaydet.

Daha fazla yer ister misin? 8. haftayı tam ekranda aç.

İlerleme, seçtiğin görüntüleme modu için tarayıcıda saklanır. Bir sonraki sefer aynı modda devam et.

Takıldın mı? Slack’te #cyber-for-devs-fall-2026 kanalına yaz ya da soruyu salıya getir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=aa84aa4e-30a3-47ed-95c0-a1eb241ed3f4&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Lösenord och hemligheter

Här är resurser för dig som vill gå djupare i veckans tema. Du behöver inte läsa allt. Använd dem som uppslagsverk när du arbetar med labben och examinationen.

📘 OWASP Top 10:2025 – A04 Cryptographic Failures

Vad som går fel när kryptografi används på fel sätt eller inte alls, inklusive svag lösenordslagring.

📘 OWASP Top 10:2025 – A02 Security Misconfiguration

Osäkra standardinställningar, onödiga funktioner och diagnostik som exponerar mer än den borde.

📘 OWASP Password Storage Cheat Sheet

Konkreta rekommendationer för algoritmer (Argon2id, scrypt, bcrypt), salt och arbetsfaktor.

📘 OWASP Secrets Management Cheat Sheet

Hur hemligheter som API-nycklar och sessionshemligheter bör hanteras, roteras och hållas borta från kod och loggar.

🧪 PortSwigger – Information disclosure

Teori om informationsläckage och hur det upptäcks, med tillhörande labbar.

🧪 PortSwigger-labb: Information disclosure on debug page

En kort labb där en debug-sida läcker en hemlig nyckel. Bra jämförelse med SecureHubs /debug/config.`,tr:`Derinleşme: Parolalar ve sırlar

Haftanın temasında daha derine inmek isteyenler için kaynaklar burada. Hepsini okumana gerek yok. Lab ve sınav üzerinde çalışırken başvuru kaynağı olarak kullan.

📘 OWASP Top 10:2025 – A04 Cryptographic Failures

Kriptografi yanlış kullanıldığında veya hiç kullanılmadığında neyin ters gittiği; zayıf parola saklama dahil.

📘 OWASP Top 10:2025 – A02 Security Misconfiguration

Güvensiz varsayılan ayarlar, gereksiz işlevler ve olması gerekenden fazlasını açığa çıkaran diagnostik.

📘 OWASP Password Storage Cheat Sheet

Algoritmalar (Argon2id, scrypt, bcrypt), salt ve iş faktörü için somut öneriler.

📘 OWASP Secrets Management Cheat Sheet

API anahtarları ve oturum sırları gibi sırların nasıl yönetilmesi, döndürülmesi ve koddan ile loglardan uzak tutulması gerektiği.

🧪 PortSwigger – Information disclosure

Bilgi sızıntısı ve nasıl tespit edildiği üzerine teori; ilgili labs ile birlikte.

🧪 PortSwigger lab: Information disclosure on debug page

Bir hata ayıklama sayfasının gizli bir anahtarı sızdırdığı kısa bir lab. SecureHub’ın /debug/config sayfasıyla iyi bir karşılaştırma.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=284973e7-9a19-4193-bfcf-dd943e506627&drawerTab=module`},{tip:`metin`,baslik:`Disco quiz-sayfası · 02 · Sabotören: Skydda det som inte får läcka / 02 · Sabotör: Sızmaması gerekeni koru`,sv:`02 · Sabotören: Skydda det som inte får läcka (120–160 minuter)

Teamet ska ändra inloggningen och städa diagnostiken. Innan ändringen vill ni veta att lösenorden fortfarande verifieras rätt och att ingen debug-sida skickar ut hemligheter.

Utgå från dina labbändringar. Skriv regressionstester, gör tillfälliga sabotage och bevisa att testerna reagerar. Du arbetar bara i din lokala SecureHub-mapp med fiktiva träningsdata.

Spara labbändringarna först. Kör \`git status\` och granska diffen. Committa bara granskade kursfiler med \`git add <filnamn>\` följt av \`git commit\`; lägg aldrig till \`.env\`, databaser eller loggar. Skapa sedan en gren:

\`\`\`sh
git switch -c sjalvstudier-vecka-8
npm test
\`\`\`

Lägg nya tester i \`tests/functional/app.test.ts\`, inne i befintlig \`describe\`. Då körs de av projektets \`npm test\` och kan använda \`it\`, \`expect\` och \`loggedIn\`. Om labbversionen redan är åtgärdad kan testerna vara gröna direkt; sabotagen ska ändå få dem röda.

Spara en ny commit när din avsedda lösning och tester är gröna, före sabotagen. Återställ varje tillfällig ändring direkt med redigerarens ångra och granska \`git diff\`. Återställ inte hela \`src\` till en äldre labbversion.

### Kartlägg vad som ska skyddas (15 minuter)

Följ ett lösenord genom \`src/auth/password.ts\` och inloggningen i \`src/routes/auth.ts\`. Följ sedan diagnostiken i \`src/routes/debug.ts\` till HTML-svaret.

Skriv ned tre egenskaper som dina tester ska skydda:

1. Samma lösenord får olika lagrade hashar, rätt lösenord godkänns och fel nekas.
2. En vanlig användare får inte använda diagnostiksidan.
3. Hemligheter skickas inte i svaret, inte ens till admin.

Din version kan redan ha bcrypt eller en rollkontroll. Utgå från vad du faktiskt hittar. Ett grönt test från början är också ett resultat.

Ledtrådar:

- Leta efter \`hashPassword\`, \`verifyPassword\` och kontrollen av \`request.user.role\`.

- Följer debug-sidan ett explicit urval av fält eller skickar den vidare ett helt config-objekt?

### Lås fast lösenordsegenskaperna (20–30 minuter)

Lägg ett test i \`tests/functional/app.test.ts\`, inne i befintlig \`describe\`. Importera lösenordshjälparna inne i testet. Kontrollera olika hashar för samma lösenord, att rätt lösenord fungerar mot båda och att fel lösenord nekas.

Kör \`npm test\`. Om testet är rött: Byt hashning och verifiering till \`hashSync\` och \`compareSync\` från \`bcryptjs\`, som redan finns i projektet. Om du ändrar hashformat behöver den lokala seed-databasen skapas om innan du provar inloggning. \`npm run db:reset\` raderar lokala övningsdata; spara sådant du vill behålla först. Kör sedan testerna igen och prova Alice.

Ledtrådar:

- Jämför två anrop till hashPassword med samma testlösenord.

- Verifiera med den sparade hashen; jämför inte med en helt ny hash.

- En verifierare som alltid godkänner ska också få testet att misslyckas.

### Lås fast diagnostikens gränser (25–35 minuter)

Välj samma lösning som i din labb: Behåll diagnostik för admin med en allowlist, eller ta bort endpointen. Skriv tester för det beteende du har valt.

Om sidan finns kvar: Kontrollera att Alice nekas, att admin får avsedd ofarlig diagnostik och att varken fältnamn eller lokala nyckelvärden läcker. Välj exakt förväntad status: \`403\`, eller \`302\` med \`Location: /dashboard\` om du valt omdirigering. Acceptera inte vilken felstatus som helst.

Om sidan tagits bort: Kräv \`404\` för både Alice och admin och kontrollera fortfarande att svaren saknar hemligheter.

Åtgärda vid behov och kör \`npm test\`.

Ledtrådar:

- Använd befintliga loggedIn-hjälparen för alice och admin.

- Testa admin också. Annars kan ett skydd som bara gömmer läckan för Alice se färdigt ut.

- Kontrollera både fältnamn och värden. En omdöpt nyckel är fortfarande en läcka.

### Sabotera lösenordsskyddet (20–25 minuter)

När testerna är gröna: Gör en ändring i taget och kör \`npm test\`.

**A:** Låt \`hashPassword\` använda osaltad SHA-256 igen.

**B:** Återställ A. Låt sedan \`verifyPassword\` alltid returnera \`true\`.

Skriv ned vilket påstående som blir rött vid varje sabotage. Återställ bara din tillfälliga ändring direkt efter varje försök. Ändra aldrig testerna för att få sabotaget grönt.

Ledtrådar:

- A ska upptäckas utan att mäta exekveringstid.

- B kan fångas både av ditt negativa test och av befintliga inloggningstester.

### Sabotera diagnostiken (25–35 minuter)

**C, om endpointen finns kvar:** Ta tillfälligt bort rollkontrollen men behåll inloggningskravet.

**D, om endpointen finns kvar:** Återställ C. Lägg sedan till det lokala fältet \`sessionSecret: 'securehub-local-development-only'\` i objektet som visas för admin. Behåll rollkontrollen.

Kör testerna efter varje sabotage och återställ direkt. Använd bara de fiktiva träningsvärdena.

**Om du tog bort endpointen:** Lägg tillfälligt tillbaka en inloggningsskyddad route som svarar \`200\` och texten \`securehub-local-development-only\`. Dina 404-tester ska bli röda. Ta sedan bort den igen.

Anteckna vilket skydd som försvann och vilket test som märkte det.

Ledtrådar:

- C handlar om vem som får använda sidan; D handlar om vilka data som får lämna servern.

- Om D inte fångas: Läser testet faktiskt admins svar?

- Ett test som bara söker efter ett hemligt värde kan passera på en helt trasig sida. Därför kontrolleras också avsedd status och diagnostik.

### Återställ och gör en överlämning (15–20 minuter)

Ta bort all tillfällig sabotagekod. Kör \`git diff\` och \`npm test\`. Prova inloggning och det valda diagnostikbeteendet för Alice och admin.

Läs login-loggningen i \`src/routes/auth.ts\`. Vilka fält loggas? Föreslå minsta fälturval som visar händelse och utfall utan lösenord, sessionskakor eller nycklar. Du behöver inte bygga ett nytt loggsystem.

Skriv en kort överlämning i dina anteckningar: Vilken egenskap skyddar varje test? Vad blev rött? Om en riktig nyckel hade funnits i Git, vilken åtgärd hade krävts hos tjänsten som utfärdat den?

Ledtrådar:

- Använd diffen för att granska att inga tillfälliga sabotage finns kvar.

- Att radera en nyckel ur senaste filversionen gör den inte ogiltig.`,tr:`02 · Sabotör: Sızmaması gerekeni koru (120–160 dakika)

Ekip girişi değiştirecek ve diagnostiği temizleyecek. Değişiklikten önce, parolaların hâlâ doğru doğrulandığını ve hiçbir debug sayfasının sır göndermediğini bilmek istiyorsunuz.

Lab değişikliklerinden yola çık. Regresyon testleri yaz, geçici sabotajlar yap ve testlerin tepki verdiğini kanıtla. Yalnızca yerel SecureHub klasöründe, kurgusal eğitim verileriyle çalışıyorsun.

Önce lab değişikliklerini kaydet. \`git status\` çalıştır ve diff’i incele. Yalnızca incelediğin kurs dosyalarını \`git add <dosyaadı>\` ve ardından \`git commit\` ile commit et; \`.env\`, veritabanlarını ya da logları asla ekleme. Sonra bir branch aç:

\`\`\`sh
git switch -c sjalvstudier-vecka-8
npm test
\`\`\`

Yeni testleri \`tests/functional/app.test.ts\` içinde, mevcut \`describe\`’ın içine koy. O zaman projenin \`npm test\` komutuyla çalışır ve \`it\`, \`expect\` ve \`loggedIn\`’i kullanabilirler. Lab sürümün zaten düzeltilmişse testler baştan yeşil olabilir; sabotajlar yine de onları kırmızı yapmalı.

Amaçladığın çözüm ve testlerin yeşil olduğunda, sabotajdan önce yeni bir commit kaydet. Her geçici değişikliği hemen editörün geri al (undo) özelliğiyle geri yükle ve \`git diff\`’i incele. Tüm \`src\`’yi eski bir lab sürümüne geri yükleme.

### Neyin korunacağını haritala (15 dakika)

Bir parolayı \`src/auth/password.ts\` ve \`src/routes/auth.ts\` içindeki girişten takip et. Sonra diagnostiği \`src/routes/debug.ts\` içinden HTML yanıtına kadar takip et.

Testlerinin koruması gereken üç özelliği yaz:

1. Aynı parola farklı saklanan hash’ler verir, doğru parola kabul edilir, yanlış reddedilir.
2. Sıradan bir kullanıcı diagnostik sayfasını kullanamaz.
3. Sırlar yanıtta gönderilmez, admin’e bile.

Senin sürümünde zaten bcrypt ya da bir rol kontrolü olabilir. Gerçekte bulduğundan yola çık. Baştan yeşil bir test de bir sonuçtur.

İpuçları:

- \`hashPassword\`, \`verifyPassword\` ve \`request.user.role\` kontrolünü ara.

- Debug sayfası açık bir alan seçimi mi izliyor, yoksa tüm bir config nesnesini mi gönderiyor?

### Parola özelliklerini sabitle (20–30 dakika)

\`tests/functional/app.test.ts\` içinde, mevcut \`describe\`’ın içine bir test ekle. Parola yardımcılarını testin içinde import et. Aynı parola için farklı hash’leri, doğru parolanın ikisiyle de çalıştığını ve yanlış parolanın reddedildiğini kontrol et.

\`npm test\` çalıştır. Test kırmızıysa: hash’lemeyi ve doğrulamayı projede zaten olan \`bcryptjs\`’in \`hashSync\` ve \`compareSync\` işlevlerine değiştir. Hash biçimini değiştirirsen, girişi denemeden önce yerel seed veritabanının yeniden oluşturulması gerekir. \`npm run db:reset\` yerel alıştırma verilerini siler; saklamak istediklerini önce kaydet. Sonra testleri yeniden çalıştır ve Alice’i dene.

İpuçları:

- Aynı test parolasıyla hashPassword’e iki çağrıyı karşılaştır.

- Saklanan hash ile doğrula; tamamen yeni bir hash ile karşılaştırma.

- Her zaman kabul eden bir doğrulayıcı da testi başarısız yapmalı.

### Diagnostiğin sınırlarını sabitle (25–35 dakika)

Labındaki aynı çözümü seç: admin için diagnostiği bir allowlist ile koru ya da endpoint’i kaldır. Seçtiğin davranış için testler yaz.

Sayfa duruyorsa: Alice’in reddedildiğini, admin’in amaçlanan zararsız diagnostiği aldığını ve ne alan adlarının ne de yerel anahtar değerlerinin sızdığını kontrol et. Tam beklenen durumu seç: \`403\`, ya da yönlendirme seçtiysen \`Location: /dashboard\` ile \`302\`. Herhangi bir hata durumunu kabul etme.

Sayfa kaldırıldıysa: Hem Alice hem admin için \`404\` şart koş ve yanıtlarda hâlâ sır olmadığını kontrol et.

Gerekirse düzelt ve \`npm test\` çalıştır.

İpuçları:

- alice ve admin için mevcut loggedIn yardımcısını kullan.

- Admin’i de test et. Aksi halde sızıntıyı yalnızca Alice’ten gizleyen bir koruma bitmiş gibi görünebilir.

- Hem alan adlarını hem değerleri kontrol et. Adı değiştirilmiş bir anahtar hâlâ bir sızıntıdır.

### Parola korumasını sabote et (20–25 dakika)

Testler yeşil olduğunda: Bir seferde bir değişiklik yap ve \`npm test\` çalıştır.

**A:** \`hashPassword\`’ün yeniden salt’sız SHA-256 kullanmasını sağla.

**B:** A’yı geri al. Sonra \`verifyPassword\`’ün her zaman \`true\` döndürmesini sağla.

Her sabotajda hangi ifadenin kırmızı olduğunu yaz. Her denemeden hemen sonra yalnızca geçici değişikliğini geri yükle. Sabotajı yeşil yapmak için testleri asla değiştirme.

İpuçları:

- A, çalışma süresini ölçmeden fark edilmeli.

- B hem senin negatif testin hem de mevcut giriş testleri tarafından yakalanabilir.

### Diagnostiği sabote et (25–35 dakika)

**C, endpoint duruyorsa:** Giriş şartını koruyup rol kontrolünü geçici olarak kaldır.

**D, endpoint duruyorsa:** C’yi geri al. Sonra admin’e gösterilen nesneye \`sessionSecret: 'securehub-local-development-only'\` yerel alanını ekle. Rol kontrolünü koru.

Her sabotajdan sonra testleri çalıştır ve hemen geri yükle. Yalnızca kurgusal eğitim değerlerini kullan.

**Endpoint’i kaldırdıysan:** Geçici olarak, \`200\` ve \`securehub-local-development-only\` metniyle yanıt veren, girişle korunan bir route’u geri koy. 404 testlerin kırmızı olmalı. Sonra onu tekrar kaldır.

Hangi korumanın kaybolduğunu ve bunu hangi testin fark ettiğini not et.

İpuçları:

- C, sayfayı kimin kullanabileceğiyle; D, hangi verinin sunucudan çıkabileceğiyle ilgili.

- D yakalanmazsa: Test gerçekten admin’in yanıtını okuyor mu?

- Yalnızca gizli bir değer arayan bir test, tamamen bozuk bir sayfada geçebilir. Bu yüzden amaçlanan durum ve diagnostik de kontrol edilir.

### Geri yükle ve devir notu yaz (15–20 dakika)

Tüm geçici sabotaj kodunu kaldır. \`git diff\` ve \`npm test\` çalıştır. Girişi ve seçilen diagnostik davranışını Alice ve admin için dene.

\`src/routes/auth.ts\` içindeki giriş loglamasını oku. Hangi alanlar loglanıyor? Parola, oturum çerezi ya da anahtar olmadan olayı ve sonucu gösteren asgari alan seçimini öner. Yeni bir log sistemi kurman gerekmiyor.

Notlarına kısa bir devir notu yaz: Her test hangi özelliği koruyor? Ne kırmızı oldu? Git’te gerçek bir anahtar olsaydı, onu veren serviste hangi işlem gerekirdi?

İpuçları:

- Hiçbir geçici sabotajın kalmadığını incelemek için diff’i kullan.

- Bir anahtarı son dosya sürümünden silmek onu geçersiz yapmaz.`,url:`https://saker-kodning.pages.dev/?embed=1&week=8`},{tip:`metin`,baslik:`Disco quiz-sayfası · 04 · Extra: Läs vidare / 04 · Ekstra: Daha fazla oku`,sv:`04 · Extra: Läs vidare (30–45 minuter, frivilligt)
Tre gratis referenser från OWASP. Välj ett avsnitt som hjälper dig att förklara dina tester. Inget konto eller extra verktyg behövs.
- OWASP Password Storage Cheat Sheet — Läs avsnitten om salt och lösenordshashning. Vad hjälper salt med, och vad måste en långsam algoritm göra?
  https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- OWASP Secrets Management Cheat Sheet — Läs om hemligheters livscykel och rotation. Skriv tre steg du skulle ta om en riktig API-nyckel hamnade i Git.
  https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- OWASP Logging Cheat Sheet — Läs Data to exclude. Jämför med login-loggen och välj vilka fält du skulle behålla.
  https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html`,tr:`04 · Ekstra: Daha fazla oku (30–45 dakika, isteğe bağlı)
OWASP’tan üç ücretsiz kaynak. Testlerini açıklamana yardım eden bir bölüm seç. Hesap ya da ek araç gerekmez.
- OWASP Password Storage Cheat Sheet — Salt ve parola hash’leme bölümlerini oku. Salt neye yardım eder ve yavaş bir algoritmanın ne yapması gerekir?
  https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
- OWASP Secrets Management Cheat Sheet — Sırların yaşam döngüsünü ve döndürülmesini (rotation) oku. Gerçek bir API anahtarı Git’e düşerse atacağın üç adımı yaz.
  https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- OWASP Logging Cheat Sheet — "Data to exclude" (dışarıda bırakılacak veri) bölümünü oku. Giriş logu ile karşılaştır ve hangi alanları tutacağını seç.
  https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html`,url:`https://saker-kodning.pages.dev/?embed=1&week=8`},{tip:`metin`,baslik:`Disco quiz-sayfası · 05 · Reflektion / 05 · Düşünme`,sv:`05 · Reflektion (10 minuter)
Svaren är privata och sparas lokalt. Ta med en fråga till nästa session. Skriv aldrig in riktiga hemligheter.
- Vilket sabotage avslöjade ett test som du annars hade missat? Vilket påstående blev rött?
- Varför behövde diagnostiken både en behörighetskontroll och ett urval av fält? Koppla till förra veckans princip om vad servern får lita på.
- En riktig nyckel finns i Git-historiken. Vad behöver göras förutom att radera raden? Vad vill du fråga om nästa gång?
Sammanfattning: Lösenord och hemligheter
- Hasha med ett etablerat bibliotek: Kodning byter format. Kryptering kan låsas upp. Lösenord ska verifieras med saltad, långsam lösenordshashning.
- Begränsa både åtkomst och innehåll: En diagnostiksida behöver rätt behörighet och ett explicit urval av ofarliga fält. Nycklar ska inte skickas till admin heller.
- Håll hemligheter borta från svar, loggar och Git: Miljövariabler hindrar inte en läcka på vägen ut. En riktig läckt nyckel måste återkallas och ersättas.`,tr:`05 · Düşünme (Reflektion) (10 dakika)
Cevaplar özeldir ve yerel olarak saklanır. Bir sonraki oturuma bir soru getir. Asla gerçek sır yazma.
- Hangi sabotaj, aksi halde kaçıracağın bir testi ortaya çıkardı? Hangi ifade kırmızı oldu?
- Diagnostik neden hem bir yetki kontrolüne hem de bir alan seçimine ihtiyaç duydu? Geçen haftanın "sunucu neye güvenebilir" ilkesine bağla.
- Git geçmişinde gerçek bir anahtar var. Satırı silmenin yanında ne yapılması gerekir? Bir sonraki sefer neyi sormak istiyorsun?
Özet: Parolalar ve sırlar
- Yerleşik bir kütüphaneyle hash’le: Kodlama biçimi değiştirir. Şifreleme açılabilir. Parolalar saltlı, yavaş parola hash’leme ile doğrulanmalı.
- Hem erişimi hem içeriği sınırla: Bir diagnostik sayfası doğru yetkiye ve zararsız alanların açık bir seçimine ihtiyaç duyar. Anahtarlar admin’e de gönderilmemeli.
- Sırları yanıtlardan, loglardan ve Git’ten uzak tut: Ortam değişkenleri çıkış yolundaki bir sızıntıyı engellemez. Sızan gerçek bir anahtar geçersiz kılınıp değiştirilmeli.`,url:`https://saker-kodning.pages.dev/?embed=1&week=8`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v08-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b02c2b23-d7b5-4e2b-950f-adda6748a919&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v08-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8d401ff0-1357-4244-9ecf-31e977f94b7c&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v08-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=db9236c1-5702-46a2-b13e-5c36b86cb7dd&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v08-sjalvstudier.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=aa84aa4e-30a3-47ed-95c0-a1eb241ed3f4&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v08-deepdive-losenord-hemligheter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=284973e7-9a19-4193-bfcf-dd943e506627&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v08-quiz.md`,url:`https://saker-kodning.pages.dev/?embed=1&week=8`,tarih:`2026-12-03`,not:`Quiz + Sabotören + reflektion (gömülü site, salt okunur)`}]},"cyber-v9":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Förra veckan såg vi hur lösenord, hemligheter och diagnostik kan läcka när koden gör det bekväma i stället för det säkra. Den här veckan lyfter vi blicken från enskilda buggar till principer: vad händer när ingen har ändrat något, och vad händer när en kontroll fallerar?

Vi börjar med secure by default: att applikationens standardbeteende ska vara säkert, även om ingen har konfigurerat något. Sedan går vi vidare till försvar på djupet, där flera kompletterande kontroller gör att ett enskilt misstag inte räcker för att allt ska falla.

Läromål för veckan
✓ Förklara vad secure by default innebär och varför säkerhet bör vara applikationens standardbeteende.
✓ Identifiera osäkra standardinställningar, onödig funktionalitet och onödig attackyta i konfiguration och kod.
✓ Skilja mellan standardvärden som är rimliga i en lokal övningsmiljö och sådana som är olämpliga i produktion.
✓ Resonera kring hur flera kompletterande säkerhetskontroller minskar risk, och vad som händer när en enskild kontroll fallerar.
✓ Skriva regressionstester som skyddar säkra standardinställningar mot framtida ändringar.

Inför veckan: Du behöver inte installera något nytt. Fortsätt med SecureHub i samma mapp som tidigare.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Geçen hafta, kod güvenli olanı değil rahat olanı seçtiğinde parolaların, sırların ve diagnostiğin nasıl sızabileceğini gördük. Bu hafta bakışımızı tek tek hatalardan ilkelere kaldırıyoruz: kimse bir şeyi değiştirmediğinde ne olur ve bir kontrol çöktüğünde ne olur?

Secure by default ile başlıyoruz: kimse bir şey yapılandırmasa bile uygulamanın varsayılan davranışının güvenli olması gerektiği. Sonra derinlemesine savunmaya geçiyoruz; burada birbirini tamamlayan birden fazla kontrol, tek bir hatanın her şeyin çökmesi için yeterli olmamasını sağlar.

Haftanın öğrenme hedefleri
✓ Secure by default’un ne anlama geldiğini ve güvenliğin neden uygulamanın varsayılan davranışı olması gerektiğini açıklamak.
✓ Yapılandırmada ve kodda güvensiz varsayılan ayarları, gereksiz işlevselliği ve gereksiz saldırı yüzeyini belirlemek.
✓ Yerel alıştırma ortamında makul olan varsayılan değerlerle üretimde uygunsuz olanları ayırt etmek.
✓ Birbirini tamamlayan birden fazla güvenlik kontrolünün riski nasıl azalttığı ve tek bir kontrol çöktüğünde ne olduğu üzerine akıl yürütmek.
✓ Güvenli varsayılan ayarları gelecekteki değişikliklere karşı koruyan regresyon testleri yazmak.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. SecureHub ile daha önceki klasörde devam et.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=9b779647-5d3a-4c15-b66a-b7383bcfc86d&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 9 – Secure by default

Tisdag 17 november kl. 13.00–15.00

Vi går igenom varför säkerhet bör vara ett standardbeteende och inte något som måste slås på i efterhand. Sedan gör vi en strukturerad granskning av SecureHubs konfiguration och kod: bind-adress, sessionscookie, felhantering och diagnostiksidor. Vi diskuterar vilka standardvärden som är rimliga lokalt och vilka som skulle vara ett problem i produktion.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 10 – Försvar på djupet

Torsdag 19 november kl. 13.00–15.00

Vi utgår från ett gemensamt case i SecureHub och resonerar kring vad som händer när en enskild säkerhetskontroll fallerar. Vi tittar på hur flera kompletterande lager, till exempel behörighetskontroll, säkra standardvärden och begränsad information i svaren, tillsammans minskar risken. Sessionen kombinerar härdning och säker kodgranskning.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 9 – Secure by default

Salı 17 Kasım, 13.00–15.00

Güvenliğin neden sonradan açılması gereken bir şey değil, varsayılan bir davranış olması gerektiğini gözden geçiriyoruz. Sonra SecureHub’ın yapılandırmasını ve kodunu yapılandırılmış biçimde inceliyoruz: bind adresi, oturum çerezi, hata yönetimi ve diagnostik sayfaları. Yerelde hangi varsayılan değerlerin makul, üretimde hangilerinin sorun olacağını tartışıyoruz.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 10 – Derinlemesine savunma

Perşembe 19 Kasım, 13.00–15.00

SecureHub’da ortak bir vakadan yola çıkıyor ve tek bir güvenlik kontrolü çöktüğünde ne olduğu üzerine akıl yürütüyoruz. Yetki kontrolü, güvenli varsayılanlar ve yanıtlarda sınırlı bilgi gibi birbirini tamamlayan birden fazla katmanın birlikte riski nasıl azalttığına bakıyoruz. Oturum, sertleştirme ile güvenli kod incelemesini birleştirir.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b6b21a87-c6d4-45a0-9703-43c0cda1d03f&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ Labb: Säkra standardinställningar i SecureHub

Arbeta igenom labs/week-05-secure-defaults.md i SecureHub. Veckans labb är mer granskning än åtgärd. Använd kursens arbetsmodell:

Identifiera: Inventera SecureHubs standardvärden för bind-adress, sessionscookie, felstatus och diagnostiksidor. Börja i src/config.ts, src/server.ts, src/auth/session.ts och src/middleware/errors.ts.
Påvisa: Verifiera att appen endast lyssnar på loopback. Undersök hur oväntade fel hanteras: vad får användaren se när något går fel, och exponeras interna detaljer?
Åtgärda: Avgör vilka standardvärden som är avsiktliga lokala begränsningar och vilka som måste ändras före produktion. Dokumentera det i en kort konfigurationschecklista. Själva åtgärden av felhanteringen gör vi i Vecka 11 (labb 7).
Verifiera: Skriv minst ett regressionstest som skyddar en säker standardinställning du vill behålla, och motivera kort varför just den är viktig.

Extra: Lägg till ett försvarslager själv. Vad borde appen göra om den startas i produktion utan en egen sessionshemlighet? Implementera det beteende du tycker är säkrast och skriv ett test för det.

Tips: Kör curl -i http://127.0.0.1:3000/health medan appen är igång för att se vilka headers SecureHub skickar. Även headers är en del av attackytan.

✅ Valfri fördjupning: PortSwigger

Om du blir klar tidigt: gör PortSwiggers labb om källkod som läcker via backupfiler (länk under Deep-dive). Fundera på vilken standardinställning eller rutin som hade förhindrat läckan.

Inlämning? Labben lämnas inte in. Vi går igenom lösningarna i början av nästa session.

✅ Inför examinationen

Vi är nu i kursvecka 5. Område A och B bör vara klara, och område C (lösenordsbyte) bör vara nära färdigt. Det här är en bra vecka att börja analysera område D (diagnostik). Område D handlar om säkra standardinställningar, hemligheter, felhantering och loggning, alltså precis det vi granskar i veckans labb. Du behöver inte åtgärda allt i D än. Fel- och loggningsdelarna gör vi tillsammans i Vecka 11.

Har du frågor om din examinationskod? Skicka dem som DM, inte i kanalen.`,tr:`Görevler

Haftanın görevleri
✅ Lab: SecureHub’da güvenli varsayılan ayarlar

SecureHub’daki labs/week-05-secure-defaults.md dosyasını baştan sona çalış. Haftanın labı düzeltmeden çok incelemedir. Kursun çalışma modelini kullan:

Tanımla: SecureHub’ın bind adresi, oturum çerezi, hata durumu ve diagnostik sayfaları için varsayılan değerlerini envanterle. src/config.ts, src/server.ts, src/auth/session.ts ve src/middleware/errors.ts ile başla.
Göster: Uygulamanın yalnızca loopback’te dinlediğini doğrula. Beklenmeyen hataların nasıl ele alındığını incele: bir şey ters gittiğinde kullanıcı ne görüyor ve iç ayrıntılar açığa çıkıyor mu?
Düzelt: Hangi varsayılan değerlerin bilinçli yerel sınırlamalar, hangilerinin üretimden önce değişmesi gerektiğini belirle. Bunu kısa bir yapılandırma kontrol listesinde belgele. Hata yönetiminin asıl düzeltmesini 11. Haftada (lab 7) yapıyoruz.
Doğrula: Korumak istediğin güvenli bir varsayılan ayarı koruyan en az bir regresyon testi yaz ve neden tam olarak onun önemli olduğunu kısaca gerekçelendir.

Ekstra: Kendin bir savunma katmanı ekle. Uygulama, kendi oturum sırrı olmadan üretimde başlatılırsa ne yapmalı? En güvenli bulduğun davranışı uygula ve bunun için bir test yaz.

İpucu: SecureHub’ın hangi header’ları gönderdiğini görmek için uygulama çalışırken curl -i http://127.0.0.1:3000/health komutunu çalıştır. Header’lar da saldırı yüzeyinin parçasıdır.

✅ İsteğe bağlı derinleşme: PortSwigger

Erken bitirirsen: PortSwigger’ın yedek dosyalar yoluyla sızan kaynak kodu labını yap (bağlantı Derinleşme altında). Sızıntıyı hangi varsayılan ayar veya rutin önleyebilirdi, düşün.

Teslim? Lab teslim edilmez. Çözümleri bir sonraki oturumun başında gözden geçiriyoruz.

✅ Sınava hazırlık

Şimdi kurs haftası 5’tesin. A ve B alanları bitmiş, C alanı (parola değişimi) neredeyse bitmiş olmalı. D alanını (diagnostik) analiz etmeye başlamak için iyi bir hafta. D alanı güvenli varsayılan ayarlar, sırlar, hata yönetimi ve loglamayla ilgilidir; yani tam olarak bu haftanın labında incelediğimiz şey. D’nin her şeyini henüz düzeltmen gerekmiyor. Hata ve loglama kısımlarını 11. Haftada birlikte yapıyoruz.

Sınav kodun hakkında sorun mu var? Bunları kanala değil, DM olarak gönder.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=be139339-96c5-45c0-b722-20cac609e501&drawerTab=module`},{tip:`metin`,baslik:`Disco · Självstudier / Bireysel çalışma`,sv:`(NOTE: drawer text only; page also embeds an interactive widget — quiz/Sabotören — not in page text.)

Självstudier: Säkra standardinställningar och försvar på djupet

Den här veckan undersöker du vad SecureHub gör när en inställning saknas och hur flera skydd kan komplettera varandra.

Börja med quizet. I Sabotören granskar du ett skyddslager i taget. I kodgranskningen bedömer du vilket skydd som saknas. Gör övningarna mellan torsdag och tisdag. Räkna med 3–4 timmar.

Frivilligt men rekommenderat. Inget lämnas in och inget betygsätts.

Arbeta i din lokala SecureHub-mapp med fiktiva testdata. Spara dina labbändringar med Git innan du börjar.

Vill du ha mer plats? Öppna vecka 9 i helskärm.

Framstegen sparas i webbläsaren för det visningsläge du väljer. Fortsätt i samma läge nästa gång.

Fastnar du? Skriv i #cyber-for-devs-fall-2026 på Slack, eller ta med frågan till tisdag.`,tr:`Bireysel çalışma: Güvenli varsayılan ayarlar ve derinlemesine savunma

Bu hafta SecureHub’ın bir ayar eksik olduğunda ne yaptığını ve birden fazla korumanın birbirini nasıl tamamlayabileceğini inceliyorsun.

Quiz ile başla. Sabotör’de (Sabotören) bir koruma katmanını tek tek incelersin. Kod incelemesinde hangi korumanın eksik olduğunu değerlendirirsin. Alıştırmaları perşembe ile salı arasında yap. 3–4 saat hesapla.

İsteğe bağlı ama önerilir. Hiçbir şey teslim edilmez ve not verilmez.

Yerel SecureHub klasöründe kurgusal test verileriyle çalış. Başlamadan önce lab değişikliklerini Git ile kaydet.

Daha fazla yer ister misin? 9. haftayı tam ekranda aç.

İlerleme, seçtiğin görüntüleme modu için tarayıcıda saklanır. Bir sonraki sefer aynı modda devam et.

Takıldın mı? Slack’te #cyber-for-devs-fall-2026 kanalına yaz ya da soruyu salıya getir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=435f13d8-75f6-4003-a7a2-db32fb22e656&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Secure by default och försvar på djupet

Här är resurser för dig som vill gå djupare i veckans tema. Du behöver inte läsa allt. Använd dem som uppslagsverk när du arbetar med labben och examinationen.

📘 OWASP Top 10:2025 – A02 Security Misconfiguration

Osäkra standardinställningar, onödiga funktioner, för detaljerade felmeddelanden och saknad härdning.

📘 OWASP Top 10:2025 – A06 Insecure Design

Brister som inte går att lösa med en perfekt implementation, eftersom säkerhetskontrollen aldrig designades in från början.

📘 OWASP Secure Product Design Cheat Sheet

Kort genomgång av designprinciper som minsta privilegium, försvar på djupet och secure by default.

📘 Express: Production Best Practices – Security

Ramverkets egna rekommendationer för en Express-app i produktion, bland annat cookies, headers och beroenden. Bra att jämföra med SecureHub.

🧪 PortSwigger-labb: Source code disclosure via backup files

En kort labb där onödiga filer på servern läcker källkod och en hemlighet. Ett tydligt exempel på onödig attackyta.`,tr:`Derinleşme: Secure by default ve derinlemesine savunma

Haftanın temasında daha derine inmek isteyenler için kaynaklar burada. Hepsini okumana gerek yok. Lab ve sınav üzerinde çalışırken başvuru kaynağı olarak kullan.

📘 OWASP Top 10:2025 – A02 Security Misconfiguration

Güvensiz varsayılan ayarlar, gereksiz işlevler, aşırı ayrıntılı hata iletileri ve eksik sertleştirme.

📘 OWASP Top 10:2025 – A06 Insecure Design

Mükemmel bir uygulamayla çözülemeyen eksiklikler; çünkü güvenlik kontrolü en baştan tasarlanmamıştır.

📘 OWASP Secure Product Design Cheat Sheet

En az ayrıcalık, derinlemesine savunma ve secure by default gibi tasarım ilkelerinin kısa bir incelemesi.

📘 Express: Production Best Practices – Security

Çerçevenin, üretimdeki bir Express uygulaması için kendi önerileri; çerezler, header’lar ve bağımlılıklar dahil. SecureHub ile karşılaştırmak için iyi.

🧪 PortSwigger lab: Source code disclosure via backup files

Sunucudaki gereksiz dosyaların kaynak kodu ve bir sırrı sızdırdığı kısa bir lab. Gereksiz saldırı yüzeyinin net bir örneği.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=c335441d-16f0-403e-b3b4-a43256ff7be3&drawerTab=module`},{tip:`metin`,baslik:`Disco quiz-sayfası · 02 · Sabotören: Ett lager i taget / 02 · Sabotör: Bir seferde bir katman`,sv:`02 · Sabotören: Ett lager i taget (120–155 minuter)

Teamet ska ändra appens konfiguration och lägga till en ny vy. Ni vill veta om en refaktorering råkar ta bort ett skydd eller göra ett osäkert undantag till standard.

Utgå från dina labbändringar. Skydda de bra valen med tester, utöka dem till fler svar och miljövärden och ta tillfälligt bort ett lager i taget. Målet är att kunna förklara **både vad som stoppas och vad som fortfarande kan hända**.

Arbeta i din lokala SecureHub-mapp. Kör \`git status\` och granska dina ändringar. Spara bara granskade kursfiler med \`git add <filnamn>\` och en commit; lägg inte till \`.env\`, databaser eller loggar. Skapa sedan en egen gren:

\`\`\`sh
git switch -c sjalvstudier-vecka-9
\`\`\`

Lägg testerna i \`tests/functional/app.test.ts\`, inne i befintlig \`describe\`. Kursens \`npm test\` kör den filen. Använd befintliga \`it\`, \`expect\`, \`request\`, \`app\`, \`credentials\` och \`loggedIn\`. Lägg till \`vi\` i importen från Vitest för miljötestet.

Kör din testsvit före ändringarna. Din version kan redan ha flera åtgärder, så vissa tester kan börja gröna. Efter den striktare startkontrollen behöver lokala körningar uttryckligt utvecklingsläge: Mac \`APP_ENV=development npm test\`; PowerShell \`$env:APP_ENV="development"\` följt av \`npm test\`.

Spara en ny commit när lösning och tester är gröna, före sabotagen. Ångra bara varje tillfällig ändring direkt i redigeraren och granska diffen. Återställ inte hela src till en äldre version. Ingen databasreset behövs för de nya testerna; tänk på att projektets befintliga testsvit kan återställa sin egen testdatabas.

### Inventera de val som gäller utan inställningar (15 minuter)

Läs \`src/config.ts\`, \`src/server.ts\`, \`src/auth/session.ts\`, \`src/app.ts\` och \`src/middleware/errors.ts\`. Gör en lista i dina anteckningar: **standardvärde, var det väljs, okej lokalt, beslut före produktion**. Ta med bind-adress, miljö, sessionshemlighet, cookieflaggor, X-Powered-By, CSP och debug-routes.

Starta bara din lokala övningsapp. Kontrollera adressen med \`lsof -nP -iTCP:3000 -sTCP:LISTEN\` på Mac eller \`netstat -ano | findstr :3000\` på Windows. Granska \`/health\` med \`curl -i http://127.0.0.1:3000/health\` eller \`curl.exe\` på Windows. Besök \`/debug/error\` och anteckna vad din version visar; åtgärda inte felsidan i den här uppgiften.

Ledtrådar:

- Sök efter ?? i config.ts. Läs även var de färdiga config-värdena används.

- En säker standard kan komma från biblioteket även när din kod inte anger den.

- Din version kan redan ha kodning eller en generell felsida. Dokumentera det du ser i stället för att återskapa en äldre version.

### Skydda headers även utanför startsidan (20–25 minuter)

Utgå från dina labbändringar. Skriv ett test som kräver att X-Powered-By saknas och att labbens \`Content-Security-Policy: default-src 'self'\` finns. Kontrollera \`/health\`, \`/login\`, en statisk stilmall och en saknad sida med förväntad statuskod.

Kör \`npm test\`. Om testet är rött: Lägg middleware för headern före statiska filer och routes i \`src/app.ts\`. Stäng av X-Powered-By där appen skapas. Kör igen.

Här testar vi exakt policyn från labben. Har du avsiktligt byggt en annan CSP behöver du granska dess direktiv och anpassa testet utan att försvaga skyddet.

Ledtrådar:

- Express har app.disable för en inställning som heter x-powered-by.

- Middleware som ligger efter express.static kan missa stilmallen, eftersom svaret redan har skickats.

- Report-Only är inte samma sak som en aktiv Content-Security-Policy.

### Skydda cookieflaggornas beteende (15–20 minuter)

Skriv ett test som loggar in som Alice, kräver förväntad inloggningsstatus och kontrollerar Set-Cookie för HttpOnly och SameSite=Strict. Om du själv har bytt cookiens namn, använd ditt valda namn i testet.

Kör testet. Ändra tillfälligt \`httpOnly\` till \`false\`, kör igen och återställ direkt. Prova också att ta bort raden helt. Varför kan det senare fortfarande ge grönt?

Förklara även varför testet av den lokala HTTP-inloggningen inte bevisar Secure i en produktionsmiljö. Du behöver inte sätta upp en proxy eller HTTPS i den här uppgiften.

Ledtrådar:

- Kakan finns i login.headers['set-cookie'][0] i kursens version.

- HttpOnly är på som standard i express-session. Testet ska skydda beteendet, inte att en viss rad finns.

### Testa saknade och felstavade miljövärden (25–30 minuter)

Bygg vidare på labbens startkontroll. En kontroll som bara körs när \`APP_ENV === 'production'\` missar en saknad variabel och stavfelet \`prod\`. Gör det lokala undantaget aktivt: Utan användbar SESSION_SECRET får bara exakt \`APP_ENV=development\` starta.

Testa production, saknad APP_ENV och prod med saknad, tom, blank eller känd lokal hemlighet. De ska nekas. Testa också att production med ett fiktivt testvärde fungerar och att uttryckligt development tillåter den lokala fallbacken. En kontroll som alltid kastar ska alltså inte bli godkänd.

Använd vi.stubEnv och återställ alltid i finally. Lägg till \`vi\` i befintlig import från Vitest. Återställ modulcachen före varje ny import, eftersom config läses vid importen.

Ledtrådar:

- Sätt PORT till ett giltigt värde i testet så att fel port inte råkar få ett hemlighetstest grönt.

- Kräv att felmeddelandet nämner SESSION_SECRET; kontrollera inte bara vilket fel som helst.

- Läser kontrollen en rå APP_ENV eller ett värde som redan fått fallbacken development?

### Se vad varje XSS-lager faktiskt stoppar (25–35 minuter)

Arbeta bara lokalt med fiktiva kommentarer i ärende 101. Behåll HttpOnly. Använd den ofarliga skriptkommentaren nedan, som bara ändrar sidtiteln:

\`\`\`html
<script>document.title = 'V9: skriptet kördes'<\/script>
\`\`\`

Anteckna resultatet för tre lägen, en ändring i taget:

1. Kodning med \`<%=\` och CSP på. Kommentaren visas som text.
2. Tillfälligt rå utskrift med \`<%-\` och CSP på. Inline-skriptet blockeras; kontrollera konsolen.
3. Rå utskrift och CSP tillfälligt borttagen. Skriptet ändrar titeln trots HttpOnly.

Ladda om ärendesidan efter varje ändring. Prova också kommentaren \`<a href="https://example.com/login">Logga in igen här</a>\` utan att följa länken. Vilket lager hindrar att den blir klickbar?

Återställ **både** kodning och CSP direkt och ta bort dina testkommentarer om din version har stöd för det. Annars kan de ligga kvar som ofarlig testtext med kodningen på. Lägg till ett HTTP-test som skyddar kodningen.

Ledtrådar:

- CSP blockerar inte vanlig HTML i kommentaren. En falsk länk kan fortfarande visas om kodningen saknas.

- Ett grönt header-test kör inte skript. Använd sidans titel och webbläsarens konsol för observationen.

- SameSite stoppar inte ett skript som redan körs på den egna sidan.

### Sabotera en standard och lämna allt återställt (20–30 minuter)

Spara en commit när din avsedda lösning och tester är gröna. Gör sedan **ett** tillfälligt sabotage i taget och kör testerna. Återställ direkt efter varje försök.

**A:** Ta bort \`app.disable('x-powered-by')\`.

**B:** Flytta CSP-middleware efter \`express.static\`, eller byt aktiv CSP till enbart Report-Only.

**C:** Sätt \`sameSite: 'lax'\` i stället för strict.

**D:** Låt hemlighetskontrollen bara köras när rå APP_ENV är exakt production.

**E:** Byt endast kommentarutskriften till \`<%-\`, med CSP kvar.

Vilken förväntan blir röd? Skriv ned sambandet mellan ändring och test. Återställ allt, granska \`git diff\` och kör testerna igen. Prova också vanlig inloggning och att en vanlig kommentar fortfarande kan sparas.

Avsluta med en motivering på två meningar: Vilken standard skyddar mest när någon glömmer en inställning?

Ledtrådar:

- B kan ge grönt på /health men rött på den statiska stilmallen.

- D ska få fallen med saknad APP_ENV eller prod att fallera.

- E måste få kodningstestet rött även när CSP-testet fortsätter vara grönt.`,tr:`02 · Sabotör: Bir seferde bir katman (120–155 dakika)

Ekip uygulamanın yapılandırmasını değiştirecek ve yeni bir görünüm ekleyecek. Bir refaktoring’in (kodu yeniden düzenleme) yanlışlıkla bir korumayı kaldırıp kaldırmadığını ya da güvensiz bir istisnayı varsayılan yapıp yapmadığını bilmek istiyorsunuz.

Lab değişikliklerinden yola çık. İyi seçimleri testlerle koru, onları daha fazla yanıta ve ortam değerine genişlet ve bir seferde bir katmanı geçici olarak kaldır. Amaç, **hem neyin durdurulduğunu hem de neyin hâlâ olabileceğini** açıklayabilmek.

Yerel SecureHub klasöründe çalış. \`git status\` çalıştır ve değişikliklerini incele. Yalnızca incelediğin kurs dosyalarını \`git add <dosyaadı>\` ve bir commit ile kaydet; \`.env\`, veritabanları veya logları ekleme. Sonra kendi branch’ini aç:

\`\`\`sh
git switch -c sjalvstudier-vecka-9
\`\`\`

Testleri \`tests/functional/app.test.ts\` içinde, mevcut \`describe\`’ın içine koy. Kursun \`npm test\` komutu o dosyayı çalıştırır. Mevcut \`it\`, \`expect\`, \`request\`, \`app\`, \`credentials\` ve \`loggedIn\`’i kullan. Ortam testi için Vitest’ten yapılan import’a \`vi\` ekle.

Test takımını değişikliklerden önce çalıştır. Senin sürümünde zaten birkaç düzeltme olabilir; bu yüzden bazı testler yeşil başlayabilir. Daha sıkı başlangıç kontrolünden sonra yerel çalıştırmalar açık geliştirme modunu gerektirir: Mac \`APP_ENV=development npm test\`; PowerShell \`$env:APP_ENV="development"\` ve ardından \`npm test\`.

Çözüm ve testler yeşil olduğunda, sabotajdan önce yeni bir commit kaydet. Her geçici değişikliği yalnızca editörde hemen geri al ve diff’i incele. Tüm src’yi eski bir sürüme geri yükleme. Yeni testler için veritabanı sıfırlaması gerekmez; projenin mevcut test takımının kendi test veritabanını sıfırlayabileceğini aklında tut.

### Ayar olmadan geçerli olan seçimleri envanterle (15 dakika)

\`src/config.ts\`, \`src/server.ts\`, \`src/auth/session.ts\`, \`src/app.ts\` ve \`src/middleware/errors.ts\` dosyalarını oku. Notlarında bir liste yap: **varsayılan değer, nerede seçildiği, yerelde tamam mı, üretimden önceki karar**. Bind adresini, ortamı, oturum sırrını, çerez bayraklarını, X-Powered-By’ı, CSP’yi ve debug route’larını dahil et.

Yalnızca yerel alıştırma uygulamanı başlat. Adresi Mac’te \`lsof -nP -iTCP:3000 -sTCP:LISTEN\`, Windows’ta \`netstat -ano | findstr :3000\` ile kontrol et. \`/health\`’i \`curl -i http://127.0.0.1:3000/health\` ile (Windows’ta \`curl.exe\`) incele. \`/debug/error\`’ı ziyaret et ve sürümünün ne gösterdiğini not et; bu görevde hata sayfasını düzeltme.

İpuçları:

- config.ts içinde ?? ara. Hazır config değerlerinin nerede kullanıldığını da oku.

- Güvenli bir varsayılan, kodun belirtmediği durumda bile kütüphaneden gelebilir.

- Senin sürümünde zaten kodlama ya da genel bir hata sayfası olabilir. Eski bir sürümü yeniden oluşturmak yerine gördüğünü belgele.

### Header’ları ana sayfanın dışında da koru (20–25 dakika)

Lab değişikliklerinden yola çık. X-Powered-By’ın olmadığını ve labdaki \`Content-Security-Policy: default-src 'self'\`’in var olduğunu şart koşan bir test yaz. \`/health\`, \`/login\`, statik bir stil dosyası ve olmayan bir sayfayı beklenen durum koduyla kontrol et.

\`npm test\` çalıştır. Test kırmızıysa: \`src/app.ts\` içinde header için middleware’i statik dosyalardan ve route’lardan önce koy. X-Powered-By’ı uygulamanın oluşturulduğu yerde kapat. Tekrar çalıştır.

Burada labdaki politikanın tamamını test ediyoruz. Bilerek başka bir CSP kurduysan, direktiflerini incelemen ve korumayı zayıflatmadan testi uyarlaman gerekir.

İpuçları:

- Express’te x-powered-by adlı bir ayar için app.disable var.

- express.static’ten sonra duran middleware stil dosyasını kaçırabilir, çünkü yanıt zaten gönderilmiştir.

- Report-Only, aktif bir Content-Security-Policy ile aynı şey değildir.

### Çerez bayraklarının davranışını koru (15–20 dakika)

Alice olarak giriş yapan, beklenen giriş durumunu şart koşan ve Set-Cookie’de HttpOnly ve SameSite=Strict’i kontrol eden bir test yaz. Çerezin adını kendin değiştirdiysen, testte seçtiğin adı kullan.

Testi çalıştır. \`httpOnly\`’yi geçici olarak \`false\` yap, tekrar çalıştır ve hemen geri yükle. Satırı tamamen silmeyi de dene. İkincisi neden yine yeşil olabilir?

Ayrıca yerel HTTP girişinin testinin, bir üretim ortamında Secure’u neden kanıtlamadığını açıkla. Bu görevde bir proxy ya da HTTPS kurman gerekmiyor.

İpuçları:

- Çerez, kursun sürümünde login.headers['set-cookie'][0] içinde.

- express-session’da HttpOnly varsayılan olarak açık. Test, belirli bir satırın var olmasını değil, davranışı korumalı.

### Eksik ve yanlış yazılmış ortam değerlerini test et (25–30 dakika)

Labın başlangıç kontrolünün üzerine inşa et. Yalnızca \`APP_ENV === 'production'\` olduğunda çalışan bir kontrol, eksik bir değişkeni ve \`prod\` yazım hatasını kaçırır. Yerel istisnayı aktif yap: Kullanılabilir bir SESSION_SECRET olmadan yalnızca tam olarak \`APP_ENV=development\` başlayabilir.

production’ı, eksik APP_ENV’i ve eksik, boş, sadece boşluk içeren ya da bilinen yerel sırlı prod’u test et. Hepsi reddedilmeli. Ayrıca kurgusal bir test değeriyle production’ın çalıştığını ve açık development’ın yerel geri dönüşe izin verdiğini de test et. Yani her zaman hata fırlatan bir kontrol geçmemeli.

vi.stubEnv kullan ve her zaman finally içinde geri yükle. Vitest’ten mevcut import’a \`vi\` ekle. Her yeni import’tan önce modül önbelleğini sıfırla; çünkü config import sırasında okunur.

İpuçları:

- Testte PORT’u geçerli bir değere ayarla; böylece yanlış port yanlışlıkla bir sır testini yeşil yapmasın.

- Hata mesajının SESSION_SECRET’tan bahsetmesini şart koş; sadece herhangi bir hatayı kontrol etme.

- Kontrol ham bir APP_ENV’i mi okuyor, yoksa zaten development geri dönüşünü almış bir değeri mi?

### Her XSS katmanının gerçekte neyi durdurduğunu gör (25–35 dakika)

Yalnızca yerelde, 101 numaralı talepteki kurgusal yorumlarla çalış. HttpOnly’yi koru. Yalnızca sayfa başlığını değiştiren aşağıdaki zararsız betik yorumunu kullan:

\`\`\`html
<script>document.title = 'V9: skriptet kördes'<\/script>
\`\`\`

Sonucu üç durum için not et, her seferinde tek değişiklik:

1. \`<%=\` ile kodlama ve CSP açık. Yorum metin olarak görünür.
2. Geçici olarak \`<%-\` ile ham yazdırma ve CSP açık. Inline betik engellenir; konsolu kontrol et.
3. Ham yazdırma ve CSP geçici olarak kaldırılmış. Betik, HttpOnly’ye rağmen başlığı değiştirir.

Her değişiklikten sonra talep sayfasını yeniden yükle. Ayrıca bağlantıyı takip etmeden \`<a href="https://example.com/login">Logga in igen här</a>\` yorumunu da dene. Hangi katman onun tıklanabilir olmasını engelliyor?

**Hem** kodlamayı **hem** CSP’yi hemen geri yükle ve sürümün destekliyorsa test yorumlarını sil. Aksi halde kodlama açıkken zararsız test metni olarak kalabilirler. Kodlamayı koruyan bir HTTP testi ekle.

İpuçları:

- CSP, yorumdaki sıradan HTML’i engellemez. Kodlama yoksa sahte bir bağlantı yine de gösterilebilir.

- Yeşil bir header testi betik çalıştırmaz. Gözlem için sayfanın başlığını ve tarayıcı konsolunu kullan.

- SameSite, kendi sayfanda zaten çalışan bir betiği durdurmaz.

### Bir varsayılanı sabote et ve her şeyi geri yüklenmiş bırak (20–30 dakika)

Amaçladığın çözüm ve testler yeşil olduğunda bir commit kaydet. Sonra bir seferde **bir** geçici sabotaj yap ve testleri çalıştır. Her denemeden hemen sonra geri yükle.

**A:** \`app.disable('x-powered-by')\`’ı kaldır.

**B:** CSP middleware’ini \`express.static\`’ten sonraya taşı ya da aktif CSP’yi yalnızca Report-Only ile değiştir.

**C:** strict yerine \`sameSite: 'lax'\` yaz.

**D:** Sır kontrolünün yalnızca ham APP_ENV tam olarak production iken çalışmasını sağla.

**E:** Sadece yorum çıktısını \`<%-\` yap, CSP yerinde kalsın.

Hangi beklenti kırmızı oluyor? Değişiklik ile test arasındaki bağlantıyı yaz. Her şeyi geri yükle, \`git diff\`’i incele ve testleri tekrar çalıştır. Normal girişi ve sıradan bir yorumun hâlâ kaydedilebildiğini de dene.

İki cümlelik bir gerekçeyle bitir: Biri bir ayarı unuttuğunda hangi varsayılan en çok korur?

İpuçları:

- B, /health’te yeşil ama statik stil dosyasında kırmızı verebilir.

- D, eksik APP_ENV ya da prod durumlarını başarısız yapmalı.

- E, CSP testi yeşil kalsa bile kodlama testini kırmızı yapmalı.`,url:`https://saker-kodning.pages.dev/?embed=1&week=9`},{tip:`metin`,baslik:`Disco quiz-sayfası · 04 · Extra: Granska fler gränser / 04 · Ekstra: Daha fazla sınırı incele`,sv:`04 · Extra: Granska fler gränser (30–60 minuter, frivilligt)
Välj det som passar. Alla referenser här kan läsas utan konto.

**Extra i SecureHub:** Låt Alice läsa ett eget ärende med 200. Testa sedan ett främmande och ett saknat ärende. Ändra läsrouten så att båda ger 404, med bibehållen behörighetskontroll. Kontrollera att det egna ärendet fortfarande fungerar. Jämför även innehållet i svaren; samma statuskod betyder inte automatiskt att all information är dold.

Felsidans åtgärd och ett nytt loggsystem ingår inte i veckans kärnuppgift.
- OWASP Content Security Policy Cheat Sheet — Läs om försvar på djupet och skillnaden mellan aktiv CSP och Report-Only. Varför behöver kodningen vara kvar?
  https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html
- OWASP Secure Product Design Cheat Sheet — Koppla principerna om säkra standarder och försvar på djupet till en konkret ändring du gjorde.
  https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html
- Express: Production Best Practices — Security — Läs om minskad fingerprinting och säkra cookies. Vad kan app.disable göra, och vad måste fortfarande lösas?
  https://expressjs.com/en/advanced/best-practice-security/
- PortSwigger: Source code disclosure via backup files — Läs avsnittet om backupfiler och onödig attackyta, samma ämne som session 9:s valfria fördjupning. Den tidigare direkta labblänken är inte längre tillgänglig.
  https://portswigger.net/web-security/information-disclosure/exploiting#source-code-disclosure-via-backup-files`,tr:`04 · Ekstra: Daha fazla sınırı incele (30–60 dakika, isteğe bağlı)
Sana uyanı seç. Buradaki tüm kaynaklar hesap olmadan okunabilir.

**SecureHub’da ekstra:** Alice’in kendi talebini 200 ile okumasını sağla. Sonra yabancı bir talebi ve olmayan bir talebi dene. Okuma route’unu, yetki kontrolünü koruyarak ikisi de 404 verecek şekilde değiştir. Kendi talebin hâlâ çalıştığını kontrol et. Yanıtların içeriğini de karşılaştır; aynı durum kodu, tüm bilginin gizli olduğu anlamına otomatik olarak gelmez.

Hata sayfasının düzeltilmesi ve yeni bir log sistemi, haftanın temel görevine dahil değil.
- OWASP Content Security Policy Cheat Sheet — Derinlemesine savunmayı ve aktif CSP ile Report-Only arasındaki farkı oku. Kodlamanın neden yerinde kalması gerekir?
  https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html
- OWASP Secure Product Design Cheat Sheet — Güvenli varsayılanlar ve derinlemesine savunma ilkelerini yaptığın somut bir değişikliğe bağla.
  https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html
- Express: Production Best Practices — Security — Parmak izi (fingerprinting) azaltma ve güvenli çerezler hakkında oku. app.disable ne yapabilir ve neyin hâlâ çözülmesi gerekir?
  https://expressjs.com/en/advanced/best-practice-security/
- PortSwigger: Source code disclosure via backup files — Yedek dosyalar ve gereksiz saldırı yüzeyi bölümünü oku; 9. oturumun isteğe bağlı derinleşmesiyle aynı konu. Önceki doğrudan lab bağlantısı artık erişilebilir değil.
  https://portswigger.net/web-security/information-disclosure/exploiting#source-code-disclosure-via-backup-files`,url:`https://saker-kodning.pages.dev/?embed=1&week=9`},{tip:`metin`,baslik:`Disco quiz-sayfası · 05 · Reflektion / 05 · Düşünme`,sv:`05 · Reflektion (10 minuter)
Svaren sparas bara lokalt. Använd fiktiva exempel och ta med en fråga till nästa session.
- Vilken saknad eller felstavad inställning skulle din första lösning ha missat? Vad gör appen i det fallet nu?
- Vilket skydd fanns kvar när du tog bort ett annat? Beskriv också en sak det kvarvarande skyddet inte stoppade.
- Vilket test skulle du vilja ha före nästa refaktorering, och vad vill du fråga om på tisdag?
`,tr:`05 · Düşünme (Reflektion) (10 dakika)
Cevaplar yalnızca yerelde saklanır. Kurgusal örnekler kullan ve bir sonraki oturuma bir soru getir.
- İlk çözümün hangi eksik ya da yanlış yazılmış ayarı kaçırırdı? Uygulama o durumda şimdi ne yapıyor?
- Başka bir korumayı kaldırdığında hangi koruma kalıyordu? Kalan korumanın durdurmadığı bir şeyi de anlat.
- Bir sonraki refaktoring’den önce hangi testi isterdin ve salı günü neyi sormak istiyorsun?`,url:`https://saker-kodning.pages.dev/?embed=1&week=9`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v09-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=9b779647-5d3a-4c15-b66a-b7383bcfc86d&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v09-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b6b21a87-c6d4-45a0-9703-43c0cda1d03f&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v09-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=be139339-96c5-45c0-b722-20cac609e501&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v09-sjalvstudier.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=435f13d8-75f6-4003-a7a2-db32fb22e656&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v09-deepdive-secure-by-default.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=c335441d-16f0-403e-b3b4-a43256ff7be3&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v09-quiz.md`,url:`https://saker-kodning.pages.dev/?embed=1&week=9`,tarih:`2026-12-03`,not:`Quiz + Sabotören + reflektion (gömülü site, salt okunur)`}]},"cyber-v10":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Hittills har vi tagit oss an en sårbarhetsklass i taget: behörighetskontroll, injection, identitet, lösenord, hemligheter och säkra standardinställningar. Den här veckan vänder vi på perspektivet. I stället för att leta efter en ny brist läser vi koden som en granskare och frågar: vilket mönster orsakade bristen, och löser åtgärden verkligen grundorsaken?

Vi tittar också på hur du bevisar att en åtgärd håller. Ett test som bara visar att det fungerar räcker inte. Du behöver också visa att det otillåtna nekas, även när någon försöker gå runt åtgärden.

Läromål för veckan

✓ Granska kod ur ett säkerhetsperspektiv och känna igen återkommande felmönster, som saknad ägarkontroll, strängbyggd SQL, oescapad utdata och friformig fältuppdatering.

✓ Jämföra en sårbar och en säkrare implementation och formulera vad det är som faktiskt gör den säkrare varianten säker.

✓ Bedöma om en åtgärd hanterar grundorsaken eller bara döljer symptomet.

✓ Skriva positiva och negativa tester som verifierar både avsedd funktionalitet och att otillåtna åtgärder nekas.

✓ Pröva om en åtgärd går att kringgå med en närliggande variant av anropet, och justera den om testet avslöjar en lucka.

Inför veckan: Du behöver inte installera något nytt. Fortsätt med SecureHub i samma mapp som tidigare.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Şimdiye kadar zafiyet sınıflarını teker teker ele aldık: yetki kontrolü, injection, kimlik, parolalar, sırlar ve güvenli varsayılan ayarlar. Bu hafta bakış açısını çeviriyoruz. Yeni bir eksiklik aramak yerine kodu bir inceleyici olarak okuyor ve soruyoruz: eksikliğe hangi desen yol açtı ve düzeltme gerçekten kök nedeni çözüyor mu?

Bir düzeltmenin sağlam olduğunu nasıl kanıtlayacağına da bakıyoruz. Yalnızca çalıştığını gösteren bir test yeterli değil. İzin verilmeyenin, birisi düzeltmeyi atlatmaya çalıştığında bile reddedildiğini de göstermen gerekir.

Haftanın öğrenme hedefleri

✓ Kodu güvenlik açısından incelemek ve eksik sahiplik kontrolü, string ile kurulan SQL, escape edilmemiş çıktı ve serbest biçimli alan güncellemesi gibi yinelenen hata desenlerini tanımak.

✓ Savunmasız ve daha güvenli bir uygulamayı karşılaştırmak ve güvenli varyantı gerçekten güvenli yapan şeyi ifade etmek.

✓ Bir düzeltmenin kök nedeni mi ele aldığını yoksa yalnızca belirtiyi mi gizlediğini değerlendirmek.

✓ Hem amaçlanan işlevi hem de izin verilmeyen eylemlerin reddedildiğini doğrulayan pozitif ve negatif testler yazmak.

✓ Bir düzeltmenin, çağrının yakın bir varyantıyla atlatılıp atlatılamayacağını denemek ve test bir boşluk ortaya çıkarırsa düzeltmeyi ayarlamak.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. SecureHub ile daha önceki klasörde devam et.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=2d89617e-1755-4358-87e3-81632775f8c4&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 11 – Säker kodgranskning och säkerhetsmönster

Tisdag 24 november kl. 13.00–15.00

Vi granskar SecureHub och kortare fristående kodexempel med en granskares ögon. Vi jämför sårbara och säkrare implementationer av samma funktion, sätter namn på de mönster som återkommer och tränar på att skilja en riktig åtgärd från en skenlösning. Fokus ligger på teknisk granskning av koden, inte på granskningsprocesser i team. Det kommer i nästa kurs.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 12 – Säkerhetstestning och robust implementation

Torsdag 26 november kl. 13.00–15.00

Vi kombinerar flera av kursens säkerhetsprinciper i samma implementation och verifierar dem med positiva och negativa tester. Vi försöker aktivt kringgå våra egna åtgärder med andra HTTP-metoder, andra fält och andra ID-format, och justerar implementationen när testerna hittar en lucka.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 11 – Güvenli kod incelemesi ve güvenlik desenleri

Salı 24 Kasım, 13.00–15.00

SecureHub’ı ve kısa bağımsız kod örneklerini bir inceleyicinin gözüyle inceliyoruz. Aynı işlevin savunmasız ve daha güvenli uygulamalarını karşılaştırıyor, tekrar eden desenlere ad veriyor ve gerçek bir düzeltmeyi sahte çözümden ayırmayı çalışıyoruz. Odak, kodun teknik incelemesidir; ekiplerdeki inceleme süreçleri değil. O, bir sonraki kursta gelecek.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 12 – Güvenlik testi ve sağlam uygulama

Perşembe 26 Kasım, 13.00–15.00

Kursun birkaç güvenlik ilkesini aynı uygulamada birleştiriyor ve pozitif ve negatif testlerle doğruluyoruz. Kendi düzeltmelerimizi diğer HTTP metotları, diğer alanlar ve diğer ID biçimleriyle aktif olarak atlatmaya çalışıyor ve testler bir boşluk bulduğunda uygulamayı ayarlıyoruz.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6df7b512-c6c2-4494-ab8b-88ec490a5f45&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ Labb: Kodgranskning och säkerhetstestning i SecureHub

Arbeta igenom labs/week-06-code-review-testing.md i SecureHub. Labben har två delar, och du använder kursens arbetsmodell genom båda:

Del A: Säker kodgranskning och säkerhetsmönster
Identifiera: Välj två eller tre brister du redan har arbetat med (labb 1–4) och läs koden igen som om du granskade den åt en kollega. Sätt namn på mönstret som orsakade bristen.
Påvisa: Jämför den sårbara varianten med en säkrare implementation av samma funktion. Beskriv skillnaden i en mening: Vad är det som faktiskt gör den säkrare varianten säker?
Åtgärda: Granska en given åtgärd, din egen eller en kollegas, och avgör om den löser grundorsaken eller bara döljer symptomet. Leta efter skenlösningar: Filtrering i gränssnittet, hårdkodade undantag för enstaka ID eller validering bara på klienten.
Del B: Säkerhetstestning och robust implementation
Verifiera: Skriv minst ett positivt test (avsedd funktionalitet fungerar fortfarande) och minst ett negativt test (den otillåtna åtgärden nekas) för en av bristerna från Del A.
Kombinera: Testa gärna mer än en säkerhetsegenskap i samma övning, till exempel både åtkomstkontroll och korrekt statuskod.
Pröva att kringgå: Testa en närliggande variant av anropet, till exempel en annan HTTP-metod, ett annat fält eller ett annat ID-format. Justera åtgärden om testet hittar en lucka.
Kontrollera: Kör hela testsviten och se till att den normala funktionaliteten fortfarande fungerar.

Tips: Om en åtgärd jämför ett ID som en sträng, pröva samma ID skrivet på ett annat sätt. En skenlösning bryter ofta också avsedd funktionalitet, så låt dina positiva tester täcka flera roller.

✅ Valfri fördjupning: PortSwigger

Om du blir klar tidigt: gör PortSwiggers labb där en behörighetskontroll går att kringgå genom att byta HTTP-metod (länk under Deep-dive). Fundera på vilket test som hade fångat bristen.

Inlämning? Labben lämnas inte in. Vi går igenom lösningarna i början av nästa session.

✅ Inför examinationen

Vi är nu i kursvecka 6. Enligt det rekommenderade tempot ska område A–C vara klara, område D analyserat och område E (förhandsvisning av kommentarer) påbörjat. Område E handlar om att granska en befintlig åtgärd och avgöra om den verkligen löser problemet, alltså precis det du tränar på i veckans Del A.

Gå också igenom dina tester för A–C med veckans frågor i bakhuvudet: Har du både positiva och negativa tester? Har du provat att kringgå din egen åtgärd?

Har du frågor om din examinationskod? Skicka dem som DM, inte i kanalen.`,tr:`Görevler

Haftanın görevleri
✅ Lab: SecureHub’da kod incelemesi ve güvenlik testi

SecureHub’daki labs/week-06-code-review-testing.md dosyasını baştan sona çalış. Labın iki bölümü var ve ikisinde de kursun çalışma modelini kullanıyorsun:

Bölüm A: Güvenli kod incelemesi ve güvenlik desenleri
Tanımla: Daha önce üzerinde çalıştığın iki veya üç eksikliği seç (lab 1–4) ve kodu bir meslektaşın için inceliyormuş gibi yeniden oku. Eksikliğe yol açan desene ad ver.
Göster: Savunmasız varyantı, aynı işlevin daha güvenli bir uygulamasıyla karşılaştır. Farkı tek cümleyle anlat: Güvenli varyantı gerçekten güvenli yapan nedir?
Düzelt: Verilen bir düzeltmeyi, kendi düzeltmeni ya da bir meslektaşınınkini incele ve kök nedeni çözüp çözmediğine ya da yalnızca belirtiyi gizleyip gizlemediğine karar ver. Sahte çözümleri ara: Arayüzde filtreleme, tek tek ID’ler için sabit kodlanmış istisnalar veya yalnızca istemcide doğrulama.
Bölüm B: Güvenlik testi ve sağlam uygulama
Doğrula: Bölüm A’daki eksikliklerden biri için en az bir pozitif test (amaçlanan işlev hâlâ çalışıyor) ve en az bir negatif test (izin verilmeyen eylem reddediliyor) yaz.
Birleştir: Aynı alıştırmada birden fazla güvenlik özelliğini test etmeyi dene; örneğin hem erişim kontrolünü hem doğru durum kodunu.
Atlatmayı dene: Çağrının yakın bir varyantını test et; örneğin başka bir HTTP metodu, başka bir alan veya başka bir ID biçimi. Test bir boşluk bulursa düzeltmeyi ayarla.
Kontrol et: Tüm test takımını çalıştır ve normal işlevin hâlâ çalıştığından emin ol.

İpucu: Bir düzeltme bir ID’yi string olarak karşılaştırıyorsa aynı ID’yi başka biçimde yazarak dene. Sahte bir çözüm çoğu zaman amaçlanan işlevi de bozar; bu yüzden pozitif testlerin birden fazla rolü kapsasın.

✅ İsteğe bağlı derinleşme: PortSwigger

Erken bitirirsen: PortSwigger’ın, HTTP metodu değiştirilerek bir yetki kontrolünün atlatılabildiği labını yap (bağlantı Derinleşme altında). Hangi testin eksikliği yakalayacağını düşün.

Teslim? Lab teslim edilmez. Çözümleri bir sonraki oturumun başında gözden geçiriyoruz.

✅ Sınava hazırlık

Şimdi kurs haftası 6’dasın. Önerilen tempoya göre A–C alanları bitmiş, D alanı analiz edilmiş ve E alanı (yorum önizlemesi) başlamış olmalı. E alanı, mevcut bir düzeltmeyi incelemek ve gerçekten sorunu çözüp çözmediğine karar vermekle ilgilidir; yani tam olarak haftanın Bölüm A’sında çalıştığın şey.

A–C için testlerini de haftanın sorularını aklında tutarak gözden geçir: Hem pozitif hem negatif testlerin var mı? Kendi düzeltmeni atlatmayı denedin mi?

Sınav kodun hakkında sorun mu var? Bunları kanala değil, DM olarak gönder.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=25cbc370-cb35-4cc0-9709-e8a4a93fd9eb&drawerTab=module`},{tip:`metin`,baslik:`Disco · Självstudier / Bireysel çalışma`,sv:`(NOTE: drawer text only; page also embeds an interactive widget — quiz/Sabotören — not in page text.)

Självstudier: Kodgranskning och säkerhetstestning

Den här veckan övar du på att granska en säkerhetsåtgärd och avgöra om den löser grundorsaken. Du använder tester för att kontrollera att åtgärden fungerar i fler fall än det första exemplet.

Börja med quizet, fortsätt med Sabotören och använd sedan kodgranskningen för att motivera vilka tester du skulle välja. Gör övningarna mellan torsdag och tisdag. Räkna med 3–4 timmar.

Frivilligt men rekommenderat. Inget lämnas in och inget betygsätts.

Arbeta i din lokala SecureHub-mapp med fiktiva testdata. Spara dina labbändringar med Git innan du börjar.

Vill du ha mer plats? Öppna vecka 10 i helskärm.

Framstegen sparas i webbläsaren för det visningsläge du väljer. Fortsätt i samma läge nästa gång.

Fastnar du? Skriv i #cyber-for-devs-fall-2026 på Slack, eller ta med frågan till tisdag.`,tr:`Bireysel çalışma: Kod incelemesi ve güvenlik testi

Bu hafta bir güvenlik düzeltmesini incelemeyi ve kök nedeni çözüp çözmediğine karar vermeyi alıştırıyorsun. Düzeltmenin ilk örnekten daha fazla durumda çalıştığını kontrol etmek için testleri kullanıyorsun.

Quiz ile başla, Sabotör (Sabotören) ile devam et ve sonra hangi testleri seçeceğini gerekçelendirmek için kod incelemesini kullan. Alıştırmaları perşembe ile salı arasında yap. 3–4 saat hesapla.

İsteğe bağlı ama önerilir. Hiçbir şey teslim edilmez ve not verilmez.

Yerel SecureHub klasöründe kurgusal test verileriyle çalış. Başlamadan önce lab değişikliklerini Git ile kaydet.

Daha fazla yer ister misin? 10. haftayı tam ekranda aç.

İlerleme, seçtiğin görüntüleme modu için tarayıcıda saklanır. Bir sonraki sefer aynı modda devam et.

Takıldın mı? Slack’te #cyber-for-devs-fall-2026 kanalına yaz ya da soruyu salıya getir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=0c53af71-595d-428c-ad0b-ee44a65f2202&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Kodgranskning och säkerhetstestning

Här är resurser för dig som vill gå djupare i veckans tema. Du behöver inte läsa allt. Använd dem som uppslagsverk när du arbetar med labben och examinationen. Vill du repetera testning mer generellt finns även deep-diven Testning och TDD från en tidigare vecka.

📘 OWASP Top 10:2025 – A06 Insecure Design
Varför vissa brister inte går att testa bort i efterhand, och hur säkerhetsegenskaper behöver vara definierade från början.

📘 OWASP Web Security Testing Guide (WSTG)
OWASP:s referens för hur webbapplikationer säkerhetstestas, uppdelad per område. Bra att slå upp i när du vill veta vad du borde testa.

📘 OWASP Application Security Verification Standard (ASVS)
En lista med konkreta, verifierbara säkerhetskrav. Användbar när du formulerar vilken säkerhetsegenskap ett test ska bevisa.

🧪 PortSwigger-labb: Method-based access control can be circumvented
En behörighetskontroll som bara gäller en HTTP-metod. Ett tydligt exempel på varför du ska testa närliggande varianter av ett anrop.`,tr:`Derinleşme: Kod incelemesi ve güvenlik testi

Haftanın temasında daha derine inmek isteyenler için kaynaklar burada. Hepsini okumana gerek yok. Lab ve sınav üzerinde çalışırken başvuru kaynağı olarak kullan. Testi daha genel olarak tekrar etmek istersen, önceki bir haftadan Test ve TDD derinleşmesi de var.

📘 OWASP Top 10:2025 – A06 Insecure Design
Bazı eksikliklerin sonradan testle neden giderilemediği ve güvenlik özelliklerinin en baştan nasıl tanımlanması gerektiği.

📘 OWASP Web Security Testing Guide (WSTG)
OWASP’ın web uygulamalarının güvenlik testinin nasıl yapılacağına dair, alanlara bölünmüş referansı. Neyi test etmen gerektiğini öğrenmek istediğinde bakmak için iyi.

📘 OWASP Application Security Verification Standard (ASVS)
Somut, doğrulanabilir güvenlik gereksinimlerinin listesi. Bir testin hangi güvenlik özelliğini kanıtlaması gerektiğini formüle ederken kullanışlı.

🧪 PortSwigger lab: Method-based access control can be circumvented
Yalnızca bir HTTP metodu için geçerli olan yetki kontrolü. Bir çağrının yakın varyantlarını neden test etmen gerektiğinin net bir örneği.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=72bbf8ed-57f5-4b81-9108-a044ec609e87&drawerTab=module`},{tip:`metin`,baslik:`Disco quiz-sayfası · 02 · Sabotören: Testa fixen / 02 · Sabotör: Düzeltmeyi test et`,sv:`02 · Sabotören: Testa fixen (125–165 minuter)

Du granskar två ändringar inför en release: Profilsidan ska inte kunna ge högre behörighet, och fakturor ska bara visas för rätt användare. Kollegan säger att testerna är gröna.

Din uppgift är att avgöra **vilken regel testerna skyddar** och om fixen löser grundorsaken. Lägg till positiva och negativa fall, pröva en närliggande variant och visa hur en skenlösning avslöjas.

Arbeta i din lokala SecureHub-mapp. Granska \`git status\` och spara dina labbändringar med en commit. Lägg bara till granskade kursfiler, aldrig \`.env\`, databaser eller loggar. Skapa en egen gren:

\`\`\`sh
git switch -c sjalvstudier-vecka-10
\`\`\`

Lägg testerna i \`tests/functional/app.test.ts\`, inne i befintlig \`describe\`. Använd befintliga \`it\`, \`expect\`, \`loggedIn\` och \`credentials\`. Kursens \`npm test\` kör den filen. Har du den striktare miljökontrollen från förra veckan: På Mac \`APP_ENV=development npm test\`; i PowerShell \`$env:APP_ENV="development"\` följt av \`npm test\`.

Kör före ändringarna. Din version kan redan vara lagad, så tester kan börja gröna. Det är väntat. Spara en ny commit med gröna tester före tillfälliga sabotage; ångra bara varje sabotage direkt i redigeraren och granska diffen. Återställ inte hela src till en äldre labbversion. Testsviten använder sin egen databas och kan skapa om den.

### Granska med fyra frågor (20 minuter)

Jämför \`/invoices/:id\` med \`/tickets/:id\` och \`searchTickets\` med \`searchTicketsForUser\`. Läs även kommentarutskriften i \`src/views/ticket.ejs\` och fältvalet i \`src/routes/profile.ts\`.

Skriv ett fynd per mönster i dina anteckningar: **kodplats, indata, serverns antagande, risk, åtgärd, testidé**. Använd de fyra frågorna:

1. Vem får göra detta, och kontrolleras det på servern?
2. Kan indata ändra SQL-frågan?
3. Var skrivs datan ut, och kodas den för rätt sammanhang?
4. Vilka fält får klienten ändra?

Din version kan redan vara lagad. Beskriv då vilket skydd som finns och hur det kan försvinna; återställ inte gammal kurskod.

Ledtrådar:

- En säker sökfråga behöver både säker hantering av värden och rätt avgränsning av vilka objekt som får visas.

- Det finns inte nödvändigtvis samma hjälpfunktioner i din version som i slidesen. Jämför vad som faktiskt skrivs och hämtas.

### Testa både namnändring och otillåtna roller (25–35 minuter)

Bygg en profilmatris med tre fall: Vanlig namnändring, extra \`role=admin\` och extra \`role=support\`. En vanlig användare ska kunna byta namn och ska förbli user i alla fallen.

Kontrollera rollen i testdatabasen och prova vad Bob kan göra efter anropet. Återställ hans tidigare roll och namn i \`finally\`, så att även ett rött test lämnar resten av testsviten orörd. Skriv resultaten i dina anteckningar.

Exemplet använder \`it.each\` för att varje fall ska ha sin egen återställning. Testerna ska köras i den befintliga testmiljön, aldrig mot en databas med riktiga användare.

Ledtrådar:

- Utgå från loggedIn och credentials i den befintliga funktionella testfilen.

- Bob ska från början ha rollen user. Om inte, behöver du först reda ut dina testdata.

- En nekande status från POST bevisar inte att inget skrevs. Prova skyddade GET-anrop efteråt också.

### Pröva en fix som bara stoppar admin (15–20 minuter)

Om din profil fortfarande är sårbar: Prova först en spärr för bara \`role=admin\`. Om den redan är säker kan du på din lokala övningsgren tillfälligt ersätta anropet till \`updateDisplayName\` med skenlösningen under lösningsförslaget.

Kör profiltesterna och anteckna utfallet för varje fall: namnändring, admin, support. Varför kan två gröna rader dölja en brist?

Återställ sedan till en riktig allowlist: Läs och validera visningsnamnet och skriv bara det med \`updateDisplayName\`. Ta bort all kod som läser eller skriver klientens role. Kör igen.

Ledtrådar:

- Leta efter ett tillåtet alternativ till värdet admin.

- Support kan läsa Alices ärende 101. Det ska inte en vanlig Bob kunna göra.

- En fix som nekar all profiluppdatering kan inte klara det positiva testet.

### Testa samma faktura med tre id-format (25–35 minuter)

Testa att Alice kan se sin egen faktura och nekas Bobs faktura via \`2001\`, \`02001\` och \`002001\`. Kontrollera både en avsedd nekande status och att Bobs fakturanummer inte läcker. Acceptera 403 eller 404 om din dokumenterade lösning använder någon av dem; acceptera inte en krasch som säkerhetssvar.

Lägg till positiva fall för Bob och admin. Support ska inte få Bobs faktura enligt regeln här. Observera skillnaden mot supportens rättigheter till ärenden.

Vid behov: Lägg behörighetskontrollen efter att fakturan hämtats och före utskriften. Undvik undantag för ett särskilt id.

Ledtrådar:

- En variant med inledande nollor blir samma Number och kan nå samma databasrad.

- Att dölja fakturan i listan hindrar inte ett direkt anrop till detaljrouten.

- Ett test som enbart kräver status != 200 kan råka godkänna en 500-krasch.

### Lås fast ärenderegeln för alla roller (20–25 minuter)

Skriv en rollmatris för ärende 201: Bob som ägare, support och admin får läsa det; Alice får inte. Alice ska fortfarande få läsa sitt eget ärende 101.

Kör testet. Ta sedan tillfälligt bort support från läsroutens tillåtna roller, med ägarkontrollen kvar. Vad blir rött? Återställ direkt.

Förklara varför man behöver prova både otillåtna användare och de roller som har ett legitimt arbetsbehov.

Ledtrådar:

- Ärendesupport och fakturaåtkomst är olika regler; kopiera inte en rollista mellan resurser utan granskning.

- Kontrollera en förväntad titel i 200-svaret så att en tom sida inte ser ut som en fungerande funktion.

### Sabotera och skriv din granskningsbedömning (20–30 minuter)

Spara en commit med gröna tester. Gör sedan en tillfällig ändring i taget, kör testerna och återställ direkt:

**A:** Låt profilrouten neka alla POST-anrop med 403.

**B:** Ersätt fakturans ägarkontroll med undantaget \`invoiceId === '2001' && request.user.role !== 'admin'\`.

**C:** Ta bort behörighetskontrollen i fakturans läsroute men behåll inloggningskravet.

Tillsammans med skenlösningen i steg 3 och supportändringen i steg 5 ska du nu kunna ange vilket test som fångar varje ändring. Skriv en rad per försök: **förändrat antagande, variant som provades, testutfall, riktig åtgärd**.

Återställ all sabotagekod, granska \`git diff\` och kör hela din befintliga \`npm test\`. Avsluta med två granskningskommentarer till en tänkt kollega: Förklara grundorsaken och vilket test som visar att fixen håller.

Ledtrådar:

- A ska få ett positivt profilfall att fallera även om negativa tester går igenom.

- B kan stoppa 2001 men missar 02001 och låser dessutom ute legitima ägare till den spärrade fakturan.

- Granska vad som faktiskt ändrades. Återställ inte hela src till en tidigare lektionsversion.`,tr:`02 · Sabotör: Düzeltmeyi test et (125–165 dakika)

Bir release öncesi iki değişikliği inceliyorsun: Profil sayfası daha yüksek yetki verememeli ve faturalar yalnızca doğru kullanıcıya gösterilmeli. İş arkadaşın testlerin yeşil olduğunu söylüyor.

Senin görevin, **testlerin hangi kuralı koruduğuna** ve düzeltmenin kök nedeni çözüp çözmediğine karar vermek. Pozitif ve negatif durumlar ekle, yakın bir varyantı dene ve bir sahte çözümün nasıl ortaya çıkarıldığını göster.

Yerel SecureHub klasöründe çalış. \`git status\`’u incele ve lab değişikliklerini bir commit’le kaydet. Yalnızca incelenmiş kurs dosyalarını ekle; \`.env\`, veritabanları ya da logları asla ekleme. Kendi branch’ini aç:

\`\`\`sh
git switch -c sjalvstudier-vecka-10
\`\`\`

Testleri \`tests/functional/app.test.ts\` içinde, mevcut \`describe\`’ın içine koy. Mevcut \`it\`, \`expect\`, \`loggedIn\` ve \`credentials\`’ı kullan. Kursun \`npm test\` komutu o dosyayı çalıştırır. Geçen haftanın daha sıkı ortam kontrolü sende varsa: Mac’te \`APP_ENV=development npm test\`; PowerShell’de \`$env:APP_ENV="development"\` ve ardından \`npm test\`.

Değişikliklerden önce çalıştır. Senin sürümün zaten onarılmış olabilir; bu yüzden testler yeşil başlayabilir. Bu beklenen bir durum. Geçici sabotajlardan önce yeşil testlerle yeni bir commit kaydet; her sabotajı yalnızca editörde hemen geri al ve diff’i incele. Tüm src’yi eski bir lab sürümüne geri yükleme. Test takımı kendi veritabanını kullanır ve onu yeniden oluşturabilir.

### Dört soruyla incele (20 dakika)

\`/invoices/:id\` ile \`/tickets/:id\`’yi ve \`searchTickets\` ile \`searchTicketsForUser\`’ı karşılaştır. \`src/views/ticket.ejs\` içindeki yorum çıktısını ve \`src/routes/profile.ts\` içindeki alan seçimini de oku.

Notlarına her desen için bir bulgu yaz: **kod yeri, girdi, sunucunun varsayımı, risk, düzeltme, test fikri**. Dört soruyu kullan:

1. Bunu kim yapabilir ve sunucuda kontrol ediliyor mu?
2. Girdi SQL sorgusunu değiştirebilir mi?
3. Veri nerede yazdırılıyor ve doğru bağlam için kodlanıyor mu?
4. İstemci hangi alanları değiştirebilir?

Senin sürümün zaten onarılmış olabilir. O zaman hangi korumanın var olduğunu ve nasıl kaybolabileceğini anlat; eski kurs kodunu geri yükleme.

İpuçları:

- Güvenli bir arama sorgusu, hem değerlerin güvenli işlenmesine hem de hangi nesnelerin gösterilebileceğinin doğru sınırlanmasına ihtiyaç duyar.

- Senin sürümünde slaytlardakiyle aynı yardımcı işlevler olmayabilir. Gerçekte neyin yazıldığını ve getirildiğini karşılaştır.

### Hem ad değişikliğini hem izinsiz rolleri test et (25–35 dakika)

Üç durumlu bir profil matrisi kur: Sıradan ad değişikliği, fazladan \`role=admin\` ve fazladan \`role=support\`. Sıradan bir kullanıcı ad değiştirebilmeli ve tüm durumlarda user kalmalı.

Rolü test veritabanında kontrol et ve çağrıdan sonra Bob’un ne yapabildiğini dene. Test kırmızı olsa bile test takımının geri kalanı etkilenmesin diye onun önceki rolünü ve adını \`finally\` içinde geri yükle. Sonuçları notlarına yaz.

Örnek, her durumun kendi geri yüklemesi olsun diye \`it.each\` kullanır. Testler mevcut test ortamında çalışmalı, asla gerçek kullanıcıların olduğu bir veritabanına karşı değil.

İpuçları:

- Mevcut işlevsel test dosyasındaki loggedIn ve credentials’tan yola çık.

- Bob başta user rolünde olmalı. Değilse önce test verilerini çözmen gerekir.

- POST’tan gelen reddedici bir durum, hiçbir şeyin yazılmadığını kanıtlamaz. Sonra korumalı GET çağrılarını da dene.

### Yalnızca admin’i durduran bir düzeltmeyi dene (15–20 dakika)

Profilin hâlâ savunmasızsa: Önce yalnızca \`role=admin\` için bir engel dene. Zaten güvenliyse, yerel alıştırma branch’inde \`updateDisplayName\` çağrısını geçici olarak, çözüm önerisinin altındaki sahte çözümle değiştirebilirsin.

Profil testlerini çalıştır ve her durum için sonucu not et: ad değişikliği, admin, support. İki yeşil satır bir eksikliği neden gizleyebilir?

Sonra gerçek bir allowlist’e geri dön: Görünen adı oku ve doğrula ve yalnızca onu \`updateDisplayName\` ile yaz. İstemcinin role değerini okuyan ya da yazan tüm kodu kaldır. Tekrar çalıştır.

İpuçları:

- admin değerine izinli bir alternatif ara.

- Support, Alice’in 101 numaralı talebini okuyabilir. Sıradan bir Bob bunu yapamamalı.

- Tüm profil güncellemelerini reddeden bir düzeltme pozitif testi geçemez.

### Aynı faturayı üç kimlik biçimiyle test et (25–35 dakika)

Alice’in kendi faturasını görebildiğini ve Bob’un faturasının \`2001\`, \`02001\` ve \`002001\` ile reddedildiğini test et. Hem amaçlanan reddedici bir durumu hem de Bob’un fatura numarasının sızmadığını kontrol et. Belgelenmiş çözümün bunlardan birini kullanıyorsa 403 ya da 404’ü kabul et; güvenlik yanıtı olarak bir çökmeyi kabul etme.

Bob ve admin için pozitif durumlar ekle. Buradaki kurala göre support, Bob’un faturasını alamamalı. Support’un taleplere olan haklarıyla farkı gözlemle.

Gerekirse: Yetki kontrolünü fatura getirildikten sonra ve yazdırmadan önce koy. Belirli bir kimlik için istisnalardan kaçın.

İpuçları:

- Başında sıfır olan bir varyant aynı Number’a dönüşür ve aynı veritabanı satırına ulaşabilir.

- Faturayı listede gizlemek, detay route’una doğrudan çağrıyı engellemez.

- Yalnızca status != 200 şart koşan bir test, bir 500 çökmesini yanlışlıkla kabul edebilir.

### Talep kuralını tüm roller için sabitle (20–25 dakika)

201 numaralı talep için bir rol matrisi yaz: Sahip olarak Bob, support ve admin onu okuyabilir; Alice okuyamaz. Alice yine de kendi 101 numaralı talebini okuyabilmeli.

Testi çalıştır. Sonra, sahip kontrolü yerinde dururken support’u okuma route’unun izinli rollerinden geçici olarak çıkar. Ne kırmızı oluyor? Hemen geri yükle.

Hem izinsiz kullanıcıları hem meşru iş ihtiyacı olan rolleri neden denemek gerektiğini açıkla.

İpuçları:

- Talep desteği ile fatura erişimi farklı kurallardır; rol listesini kaynaklar arasında incelemeden kopyalama.

- 200 yanıtında beklenen bir başlığı kontrol et; böylece boş bir sayfa çalışan bir işlev gibi görünmez.

### Sabote et ve inceleme değerlendirmeni yaz (20–30 dakika)

Yeşil testlerle bir commit kaydet. Sonra bir seferde bir geçici değişiklik yap, testleri çalıştır ve hemen geri yükle:

**A:** Profil route’unun tüm POST çağrılarını 403 ile reddetmesini sağla.

**B:** Faturanın sahip kontrolünü \`invoiceId === '2001' && request.user.role !== 'admin'\` istisnasıyla değiştir.

**C:** Faturanın okuma route’undaki yetki kontrolünü kaldır ama giriş şartını koru.

3. adımdaki sahte çözümle ve 5. adımdaki support değişikliğiyle birlikte, artık her değişikliği hangi testin yakaladığını söyleyebilmelisin. Her deneme için bir satır yaz: **değişen varsayım, denenen varyant, test sonucu, gerçek düzeltme**.

Tüm sabotaj kodunu geri yükle, \`git diff\`’i incele ve mevcut \`npm test\`’in tamamını çalıştır. Hayali bir iş arkadaşına iki inceleme yorumuyla bitir: Kök nedeni ve düzeltmenin tuttuğunu gösteren testi açıkla.

İpuçları:

- A, negatif testler geçse bile bir pozitif profil durumunu başarısız yapmalı.

- B, 2001’i durdurabilir ama 02001’i kaçırır ve ayrıca engellenen faturanın meşru sahiplerini dışarıda bırakır.

- Gerçekte neyin değiştiğini incele. Tüm src’yi önceki bir ders sürümüne geri yükleme.`,url:`https://saker-kodning.pages.dev/?embed=1&week=10`},{tip:`metin`,baslik:`Disco quiz-sayfası · 04 · Extra: Följ mönstret vidare / 04 · Ekstra: Deseni takip et`,sv:`04 · Extra: Följ mönstret vidare (30–60 minuter, frivilligt)
Alla referenser går att läsa utan konto. Välj ett ämne som hjälper dig att motivera ett fynd.

**Extra:** Följ samma mönster till ytterligare en kodplats i din version. Dokumentera objekt, rollregel, indata och förväntad effekt innan du skriver ett test. Om du provar en annan HTTP-metod, utgå från vilka metoder routen faktiskt hanterar; lägg inte till en ny känslig route bara för övningen. Ett 404- eller 405-svar från en metod som inte stöds är inte samma bevis som att en befintlig känslig handling gör rätt behörighetskontroll.

Du behöver inte ändra examinationskrav eller bygga ett nytt granskningssystem.
- OWASP Authorization Cheat Sheet — Läs om kontroller vid varje begäran och tester för behörighetslogik. Jämför med dina olika regler för fakturor och ärenden.
  https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- OWASP SQL Injection Prevention Cheat Sheet — Jämför parameteriserade värden med strängbyggd SQL. Vilka delar av en dynamisk fråga behöver ett uttryckligt urval?
  https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
- OWASP Cross Site Scripting Prevention Cheat Sheet — Läs om kodning för olika utskriftssammanhang och varför enbart CSP inte ersätter den.
  https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- OWASP Mass Assignment Cheat Sheet — Koppla serverns allowlist till varför en spärr för just admin inte skyddar andra känsliga värden.
  https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html`,tr:`04 · Ekstra: Deseni takip et (30–60 dakika, isteğe bağlı)
Tüm kaynaklar hesap olmadan okunabilir. Bir bulguyu gerekçelendirmene yardım eden bir konu seç.

**Ekstra:** Aynı deseni sürümündeki bir kod yerine daha takip et. Test yazmadan önce nesneyi, rol kuralını, girdiyi ve beklenen etkiyi belgele. Başka bir HTTP metodu denersen, route’un gerçekte hangi metotları ele aldığından yola çık; sırf alıştırma için yeni hassas bir route ekleme. Desteklenmeyen bir metottan gelen 404 ya da 405 yanıtı, mevcut hassas bir işlemin doğru yetki kontrolü yaptığının kanıtıyla aynı değildir.

Sınav gereksinimlerini değiştirmen ya da yeni bir inceleme sistemi kurman gerekmiyor.
- OWASP Authorization Cheat Sheet — Her istekte kontroller ve yetki mantığı testleri hakkında oku. Faturalar ve talepler için farklı kurallarınla karşılaştır.
  https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html
- OWASP SQL Injection Prevention Cheat Sheet — Parametreli değerleri string ile kurulan SQL ile karşılaştır. Dinamik bir sorgunun hangi kısımları açık bir seçim gerektirir?
  https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
- OWASP Cross Site Scripting Prevention Cheat Sheet — Farklı yazdırma bağlamları için kodlamayı ve tek başına CSP’nin onun yerini neden tutmadığını oku.
  https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html
- OWASP Mass Assignment Cheat Sheet — Sunucunun allowlist’ini, yalnızca admin için bir engelin diğer hassas değerleri neden korumadığına bağla.
  https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html`,url:`https://saker-kodning.pages.dev/?embed=1&week=10`},{tip:`metin`,baslik:`Disco quiz-sayfası · 05 · Reflektion / 05 · Düşünme`,sv:`05 · Reflektion (10 minuter)
Anteckningarna sparas bara lokalt. Använd fiktiva exempel och ta med en fråga till nästa session.
- Vilken skenlösning hade sett korrekt ut med bara ditt första test? Vilken variant avslöjade den?
- Vilket positivt test skyddade en legitim funktion eller roll? Varför hade ett negativt test missat den regressionen?
- Skriv en granskningskommentar som kopplar grundorsak, åtgärd och verifiering. Vad vill du fråga om nästa gång?
`,tr:`05 · Düşünme (Reflektion) (10 dakika)
Notlar yalnızca yerelde saklanır. Kurgusal örnekler kullan ve bir sonraki oturuma bir soru getir.
- Yalnızca ilk testinle hangi sahte çözüm doğru görünürdü? Hangi varyant onu ortaya çıkardı?
- Hangi pozitif test meşru bir işlevi ya da rolü korudu? Bir negatif test bu regresyonu neden kaçırırdı?
- Kök nedeni, düzeltmeyi ve doğrulamayı birbirine bağlayan bir inceleme yorumu yaz. Bir sonraki sefer neyi sormak istiyorsun?`,url:`https://saker-kodning.pages.dev/?embed=1&week=10`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v10-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=2d89617e-1755-4358-87e3-81632775f8c4&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v10-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=6df7b512-c6c2-4494-ab8b-88ec490a5f45&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v10-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=25cbc370-cb35-4cc0-9709-e8a4a93fd9eb&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v10-sjalvstudier.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=0c53af71-595d-428c-ad0b-ee44a65f2202&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v10-deepdive-kodgranskning.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=72bbf8ed-57f5-4b81-9108-a044ec609e87&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v10-quiz.md`,url:`https://saker-kodning.pages.dev/?embed=1&week=10`,tarih:`2026-12-03`,not:`Quiz + Sabotören + reflektion (gömülü site, salt okunur)`}]},"cyber-v11":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Förra veckan läste vi koden som granskare och prövade att kringgå våra egna åtgärder. Den här veckan tar vi tag i två saker som vi har skjutit framför oss: felmeddelandet som visar för mycket, och login-loggen som sparar lösenord. Nu är det dags att åtgärda dem.

Felhantering och loggning ser ofta ut som drift- eller UX-frågor, men båda är säkerhetskontroller. Användaren ska få veta att något gick fel, inte varför i detalj. Loggen ska hjälpa dig att felsöka, utan att själv bli ett lager av skyddsvärd information.

Läromål för veckan

✓ Förklara hur felmeddelanden och exceptions kan exponera intern information, och varför appen ska misslyckas säkert (fail securely).

✓ Skilja mellan information som hör hemma hos användaren och information som hör hemma i serverloggen.

✓ Se loggar som ett informationslager och identifiera onödig loggning av lösenord och andra känsliga fält.

✓ Utforma en strukturerad logghändelse med minsta nödvändiga information som fortfarande går att använda vid felsökning.

✓ Skriva regressionstester för statuskod, frånvaro av interna detaljer och frånvaro av lösenord i loggar.

Inför veckan: Du behöver inte installera något nytt. Fortsätt med SecureHub i samma mapp som tidigare. Ta gärna fram din konfigurationschecklista från Vecka 9 och ditt förslag på login-loggen från Vecka 8, du bygger vidare på dem nu.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Geçen hafta kodu inceleyici olarak okuduk ve kendi düzeltmelerimizi atlatmayı denedik. Bu hafta önümüze ittiğimiz iki şeyi ele alıyoruz: çok fazla şey gösteren hata iletisi ve parolaları kaydeden giriş logu. Şimdi bunları düzeltme zamanı.

Hata yönetimi ve loglama çoğu zaman işletim veya UX meselesi gibi görünür, ama ikisi de güvenlik kontrolüdür. Kullanıcı bir şeylerin ters gittiğini bilmeli, ayrıntılı olarak nedenini değil. Log, hata ayıklamana yardım etmeli ama kendisi korunmaya değer bilginin bir katmanı olmamalı.

Haftanın öğrenme hedefleri

✓ Hata iletilerinin ve exception’ların iç bilgiyi nasıl açığa çıkarabileceğini ve uygulamanın neden güvenli biçimde başarısız olması (fail securely) gerektiğini açıklamak.

✓ Kullanıcıya ait olan bilgi ile sunucu logunda yer alması gereken bilgiyi ayırt etmek.

✓ Logları bir bilgi katmanı olarak görmek ve parolaların ve diğer hassas alanların gereksiz loglanmasını belirlemek.

✓ Hata ayıklamada hâlâ kullanılabilen, gerekli asgari bilgiyle yapılandırılmış bir log olayı tasarlamak.

✓ Durum kodu, iç ayrıntıların yokluğu ve loglarda parola bulunmaması için regresyon testleri yazmak.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. SecureHub ile daha önceki klasörde devam et. 9. Haftadaki yapılandırma kontrol listeni ve 8. Haftadaki giriş logu önerini hazırla; şimdi bunların üzerine inşa ediyorsun.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b2494965-a0df-4c3b-9c3f-6c163e212c0c&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 13 – Säker felhantering

Tisdag 1 december kl. 13.00–15.00

Vi utgår från ett live-demo av hur ett oväntat fel hanteras i SecureHub och vad det avslöjar om applikationen. Vi analyserar koden, skiljer på vad användaren behöver veta och vad servermiljön behöver veta, och åtgärdar informationsläckaget så att appen misslyckas säkert. Sedan verifierar vi åtgärden med tester.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 14 – Loggning och skyddsvärd information

Torsdag 3 december kl. 13.00–15.00

Vi granskar SecureHubs logghändelser och ser på loggar som ett informationslager med egen risk. Vi tar bort lösenord och andra onödiga känsliga fält, utformar loggning enligt principen om minsta nödvändiga information och diskuterar avvägningen mellan felsökningsvärde och integritet.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 13 – Güvenli hata yönetimi

Salı 1 Aralık, 13.00–15.00

SecureHub’da beklenmeyen bir hatanın nasıl ele alındığına ve bunun uygulama hakkında neyi ele verdiğine dair canlı bir demo ile başlıyoruz. Kodu analiz ediyor, kullanıcının bilmesi gerekenle sunucu ortamının bilmesi gerekeni ayırıyor ve uygulamanın güvenli biçimde başarısız olması için bilgi sızıntısını düzeltiyoruz. Sonra düzeltmeyi testlerle doğruluyoruz.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 14 – Loglama ve korunmaya değer bilgi

Perşembe 3 Aralık, 13.00–15.00

SecureHub’ın log olaylarını inceliyor ve logları kendi riski olan bir bilgi katmanı olarak ele alıyoruz. Parolaları ve diğer gereksiz hassas alanları kaldırıyor, loglamayı gerekli asgari bilgi ilkesine göre tasarlıyor ve hata ayıklama değeri ile gizlilik arasındaki dengeyi tartışıyoruz.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=e0c6be6d-e248-4592-9ce4-a86750e1398b&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter

Veckans uppgifter
✅ Labb: Fel och loggning i SecureHub

Arbeta igenom labs/week-07-errors-logging.md i SecureHub. Labben har två obligatoriska delar. Använd kursens arbetsmodell för båda:

Del 1: Felläckage (src/middleware/errors.ts)
Identifiera: Trigga det lokala testfelet på /debug/error och studera vad användaren får se. Vilken information hör hemma i serverloggen, och vilken hör hemma hos användaren?
Påvisa: Beskriv vad en angripare kan lära sig om applikationen utifrån felsvaret.
Åtgärda: Ändra felhanteringen så att användaren får ett säkert, generellt felmeddelande medan detaljerna loggas på serversidan.
Verifiera: Skriv tester som visar rätt statuskod och att svaret inte innehåller interna detaljer. Kontrollera också att en användbar felsignal finns kvar i loggen.
Del 2: Känslig loggning (src/routes/auth.ts)
Identifiera: Granska login-händelserna. Vilka fält loggas, och vilka av dem är lösenord eller andra onödiga känsliga fält?
Påvisa: Visa vad som hamnar i loggen vid ett lyckat och ett misslyckat inloggningsförsök.
Åtgärda: Ta bort lösenord och andra onödiga känsliga fält. Föreslå och implementera en strukturerad logghändelse med minsta nödvändiga information.
Verifiera: Skriv tester som visar att inga lösenord loggas, och att normal inloggning fortfarande fungerar.

Avsluta med en kort logg- och felpolicy: några meningar om vad som ska till användaren, vad som ska till loggen och vad som aldrig ska loggas.

Tips: Testsviten fångar redan appens logghändelser. Titta i början av tests/functional/app.test.ts på hur setLoggerForTests och logEntries används, så kan du skriva tester mot loggen utan att läsa konsolutskrifter.

✅ Valfri fördjupning: PortSwigger

Om du blir klar tidigt: gör PortSwiggers labb om informationsläckage i felmeddelanden (länk under Deep-dive). Jämför med SecureHub: vilken detalj i felsvaret gav bort mest?

Inlämning? Labben lämnas inte in. Vi går igenom lösningarna i början av nästa session.

✅ Inför examinationen

Vi är nu i kursvecka 7, den sista veckan med nytt innehåll. Enligt det rekommenderade tempot ska område A–C vara klara och område E påbörjat. Den här veckan gör du fel- och loggningsdelarna i område D. Det är samma principer som i veckans labb, så använd din logg- och felpolicy som stöd.

Planera för att ha alla fem områdena på plats till nästa vecka, så att Vecka 12 kan gå till att granska, testa och skriva färdigt dokumentationen. Deadline är söndag 13 december kl. 23.59, och det är main som bedöms.

Har du frågor om din examinationskod? Skicka dem som DM, inte i kanalen.`,tr:`Görevler

Haftanın görevleri
✅ Lab: SecureHub’da hata ve loglama

SecureHub’daki labs/week-07-errors-logging.md dosyasını baştan sona çalış. Labın iki zorunlu bölümü var. İkisi için de kursun çalışma modelini kullan:

Bölüm 1: Hata sızıntısı (src/middleware/errors.ts)
Tanımla: /debug/error üzerindeki yerel test hatasını tetikle ve kullanıcının ne gördüğünü incele. Hangi bilgi sunucu logunda, hangisi kullanıcıda yer almalı?
Göster: Bir saldırganın hata yanıtından uygulama hakkında neler öğrenebileceğini anlat.
Düzelt: Hata yönetimini, kullanıcı güvenli ve genel bir hata iletisi alacak, ayrıntılar ise sunucu tarafında loglanacak şekilde değiştir.
Doğrula: Doğru durum kodunu ve yanıtın iç ayrıntı içermediğini gösteren testler yaz. Logda kullanışlı bir hata sinyalinin kaldığını da kontrol et.
Bölüm 2: Hassas loglama (src/routes/auth.ts)
Tanımla: Giriş olaylarını incele. Hangi alanlar loglanıyor ve bunlardan hangileri parola ya da diğer gereksiz hassas alanlar?
Göster: Başarılı ve başarısız bir giriş denemesinde logda ne olduğunu göster.
Düzelt: Parolaları ve diğer gereksiz hassas alanları kaldır. Gerekli asgari bilgiyle yapılandırılmış bir log olayı öner ve uygula.
Doğrula: Hiçbir parolanın loglanmadığını ve normal girişin hâlâ çalıştığını gösteren testler yaz.

Kısa bir log ve hata politikasıyla bitir: kullanıcıya neyin gideceği, loga neyin gideceği ve neyin asla loglanmaması gerektiği üzerine birkaç cümle.

İpucu: Test takımı uygulamanın log olaylarını zaten yakalıyor. tests/functional/app.test.ts dosyasının başında setLoggerForTests ve logEntries’in nasıl kullanıldığına bak; böylece konsol çıktılarını okumadan loga karşı testler yazabilirsin.

✅ İsteğe bağlı derinleşme: PortSwigger

Erken bitirirsen: PortSwigger’ın hata iletilerindeki bilgi sızıntısı labını yap (bağlantı Derinleşme altında). SecureHub ile karşılaştır: hata yanıtındaki hangi ayrıntı en çok şeyi ele verdi?

Teslim? Lab teslim edilmez. Çözümleri bir sonraki oturumun başında gözden geçiriyoruz.

✅ Sınava hazırlık

Şimdi kurs haftası 7’desin, yeni içeriğin son haftası. Önerilen tempoya göre A–C alanları bitmiş ve E alanı başlamış olmalı. Bu hafta D alanının hata ve loglama kısımlarını yapıyorsun. Bunlar bu haftanın labıyla aynı ilkelerdir; o yüzden log ve hata politikanı destek olarak kullan.

Bir sonraki haftaya kadar beş alanın hepsini yerine oturtmayı planla; böylece 12. Hafta inceleme, test ve dokümantasyonu bitirmeye gidebilir. Son tarih 13 Aralık Pazar saat 23.59’dur ve değerlendirilen şey main’dir.

Sınav kodun hakkında sorun mu var? Bunları kanala değil, DM olarak gönder.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=90076131-be91-4c78-a7bf-6017447e13c9&drawerTab=module`},{tip:`metin`,baslik:`Disco · Självstudier / Bireysel çalışma`,sv:`(NOTE: drawer text only; page also embeds an interactive widget — quiz/Sabotören — not in page text.)

Självstudier: Säker felhantering och loggning

Den här veckan övar du på vad ett felsvar ska berätta för användaren och vilken information som hör hemma i serverns logg.

Börja med quizet och fortsätt med Sabotören. Granska sedan om loggen ger tillräcklig information för felsökning samtidigt som känsliga uppgifter skyddas. Gör övningarna mellan torsdag och tisdag. Räkna med 3–4 timmar.

Frivilligt men rekommenderat. Inget lämnas in och inget betygsätts.

Arbeta i din lokala SecureHub-mapp med fiktiva testdata. Spara dina labbändringar med Git innan du börjar.

Vill du ha mer plats? Öppna vecka 11 i helskärm.

Framstegen sparas i webbläsaren för det visningsläge du väljer. Fortsätt i samma läge nästa gång.

Fastnar du? Skriv i #cyber-for-devs-fall-2026 på Slack, eller ta med frågan till tisdag.`,tr:`Bireysel çalışma: Güvenli hata yönetimi ve loglama

Bu hafta bir hata yanıtının kullanıcıya ne söylemesi gerektiğini ve hangi bilginin sunucunun logunda yer alması gerektiğini alıştırıyorsun.

Quiz ile başla ve Sabotör (Sabotören) ile devam et. Sonra logun, hassas bilgileri korurken hata ayıklama için yeterli bilgi verip vermediğini incele. Alıştırmaları perşembe ile salı arasında yap. 3–4 saat hesapla.

İsteğe bağlı ama önerilir. Hiçbir şey teslim edilmez ve not verilmez.

Yerel SecureHub klasöründe kurgusal test verileriyle çalış. Başlamadan önce lab değişikliklerini Git ile kaydet.

Daha fazla yer ister misin? 11. haftayı tam ekranda aç.

İlerleme, seçtiğin görüntüleme modu için tarayıcıda saklanır. Bir sonraki sefer aynı modda devam et.

Takıldın mı? Slack’te #cyber-for-devs-fall-2026 kanalına yaz ya da soruyu salıya getir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8d934d6f-a2e8-4413-9fe2-4be3521cd67f&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Felhantering och loggning

Här är resurser för dig som vill gå djupare i veckans tema. Du behöver inte läsa allt. Använd dem som uppslagsverk när du arbetar med labben och examinationen.

📘 OWASP Top 10:2025 – A10 Mishandling of Exceptional Conditions
Ny kategori i 2025 års lista: vad som händer när appen inte hanterar fel och oväntade situationer säkert, bland annat genom att läcka detaljer eller "fail open".

📘 OWASP Top 10:2025 – A09 Security Logging and Alerting Failures
Både för lite och fel sorts loggning, inklusive känslig information som hamnar i loggarna.

📘 OWASP Error Handling Cheat Sheet
Hur du ger användaren ett generellt felsvar och behåller detaljerna på serversidan.

📘 OWASP Logging Cheat Sheet
Vad som bör loggas, vad som aldrig ska loggas och hur en användbar logghändelse ser ut.

🧪 PortSwigger-labb: Information disclosure in error messages
En kort labb där ett felmeddelande avslöjar vilken version av ett ramverk som används. Bra jämförelse med SecureHubs /debug/error.`,tr:`Derinleşme: Hata yönetimi ve loglama

Haftanın temasında daha derine inmek isteyenler için kaynaklar burada. Hepsini okumana gerek yok. Lab ve sınav üzerinde çalışırken başvuru kaynağı olarak kullan.

📘 OWASP Top 10:2025 – A10 Mishandling of Exceptional Conditions
2025 listesinde yeni bir kategori: uygulama hataları ve beklenmeyen durumları güvenli biçimde ele almadığında ne olur; ayrıntı sızdırmak veya "fail open" dahil.

📘 OWASP Top 10:2025 – A09 Security Logging and Alerting Failures
Hem çok az hem de yanlış türde loglama; loglara düşen hassas bilgi dahil.

📘 OWASP Error Handling Cheat Sheet
Kullanıcıya genel bir hata yanıtı verip ayrıntıları sunucu tarafında nasıl tutacağın.

📘 OWASP Logging Cheat Sheet
Neyin loglanması gerektiği, neyin asla loglanmaması gerektiği ve kullanışlı bir log olayının nasıl göründüğü.

🧪 PortSwigger lab: Information disclosure in error messages
Bir hata iletisinin hangi çerçeve sürümünün kullanıldığını ele verdiği kısa bir lab. SecureHub’ın /debug/error sayfasıyla iyi bir karşılaştırma.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b31eaeb9-3dcc-4de5-a8af-6ed54780e5fd&drawerTab=module`},{tip:`metin`,baslik:`Disco quiz-sayfası · 02 · Sabotören: Behåll rätt information / 02 · Sabotör: Doğru bilgiyi koru`,sv:`02 · Sabotören: Behåll rätt information (120–160 minuter)

Teamet har städat felsidan och inloggningsloggen. Nu vill ni bevisa två saker samtidigt: Användaren får inte interna detaljer och loggen får inte hemligheter, men den som felsöker ska fortfarande kunna förstå vad som hände.

Utgå från labbändringarna, pröva ett felplacerat lösenord och kontrollera bara de händelser som det aktuella anropet skapade. Sabotera sedan en egenskap i taget.

Arbeta i din lokala SecureHub-mapp. Granska \`git status\` och spara dina labbändringar i en commit. Lägg bara till granskade kursfiler, aldrig \`.env\`, databaser eller loggar. Skapa en egen gren:

\`\`\`sh
git switch -c sjalvstudier-vecka-11
\`\`\`

Lägg testerna i \`tests/functional/app.test.ts\`, **inne i den befintliga describe-gruppen**, så att de kan använda \`logEntries\`, \`request\`, \`app\`, \`it\`, \`expect\` och \`credentials\`. Den befintliga testmiljön kopplar loggen till listan. Kursens \`npm test\` kör den här filen.

Behöver din version uttryckligt utvecklingsläge: Mac \`APP_ENV=development npm test\`; PowerShell \`$env:APP_ENV="development"\` följt av \`npm test\`. Kör först före ändringarna. Din version kan redan dölja fel eller ha viss säker loggning, så några tester kan börja gröna.

Exemplen använder den avsiktliga lokala testrouten \`/debug/error\`. Har du tidigare tagit bort den, anpassa testen till ett deterministiskt fel i din lokala testmiljö; publicera inte en ny debug-route för övningen. Spara en commit med gröna tester före sabotagen och återställ varje tillfällig ändring direkt. Ingen återställning av hela src behövs.

### Följ informationen till båda mottagarna (15 minuter)

Läs \`src/middleware/errors.ts\`, \`src/views/error.ejs\`, \`src/routes/auth.ts\` och \`src/middleware/request-logging.ts\`. Anteckna för varje flöde: **vad användaren ser, vad serverloggen får, vilka fält som behövs och vad som ska bort**.

Prova \`/debug/error\` i din lokala app. Jämför med en saknad sida och \`/health\`. Prova även supportens sökning med texten \`x')\` om den finns i din version. Om sökningen redan är parameteriserad ska den kunna fungera utan det gamla SQL-felet; återinför inte bristen.

Logga bara in med lokala träningskonton. Skriv aldrig riktiga hemligheter i appens anteckningar.

Ledtrådar:

- Ett internt fel och en sida som saknas behöver inte ha samma status.

- Sök efter alla logger.info och logger.error i de flöden du granskar.

- En logg med email men utan password kan fortfarande läcka ett lösenord från fel fält.

### Testa felsvaret och den nya felhändelsen (25–35 minuter)

Skriv två tester för det avsiktliga lokala felet: Ett för användarens svar och ett för serverloggen. Kräv 500 och ett generiskt meddelande utan interna detaljer. Kontrollera också att 404 och vanlig hälsokontroll fortfarande fungerar.

För loggen: Spara logglistans längd före anropet, så att en äldre händelse inte kan göra testet grönt. Kräv stack trace, metod och sökväg för det nya felet. Lägg en fiktiv hemlighet i querysträngen och kontrollera att den inte förs vidare till loggen.

Kör testerna och åtgärda bara det som saknas. Behåll kontrollen av headersSent.

Ledtrådar:

- Testfilens logEntries samlar redan händelser via createLogger och setLoggerForTests.

- request.path ger sökvägen utan querysträng; originalUrl kan innehålla queryvärden.

- En tom felsida eller borttagen fellogg ska inte klara båda testerna.

### Leta efter lösenord även i fel fält (20–25 minuter)

Testa tre inloggningar: rätt uppgifter, fel lösenord för Alice och ett fiktivt hemligt värde i både email och password. Läs hela innehållet i de nya logghändelserna, inte bara ett fält som heter password.

Använd en agent så att sessionskakan från den lyckade inloggningen skickas med vid senare anrop. Kontrollera att varken träningslösenord, det felaktiga värdet, email eller sessionskakan finns i loggen.

Kör testet innan du ändrar loggningen. Det är okej om vissa skydd redan finns.

Ledtrådar:

- JSON.stringify gör det möjligt att leta efter ett värde oavsett vilket loggfält som innehåller det.

- Använd egna tydliga testmarkörer och sök bara i de händelser testet själv skapar.

- Att radera alla logger-anrop klarar det här testet men är inte en färdig lösning.

### Behåll utfallen med ett litet fälturval (25–35 minuter)

Skriv ett separat test som kräver nya händelser för lyckad inloggning, fel lösenord och okänt konto. För Alice används fixture-id 1. För ett okänt konto räcker händelsen utan rå email. Kräv att en lyckad inloggning fortfarande ger åtkomst till dashboard.

Ta bort Login attempt med råa indata. Logga Login failed med userId om kontot är känt. Logga Login succeeded med userId efter att sessionsskapandet och sparningen lyckats, före redirect. Byt ut eventuell äldre Login rejected-händelse så att samma misslyckade försök inte dubbelrapporteras med känsliga fält.

Ledtrådar:

- Jämför de serialiserade loggraderna så att ett undefined-fält motsvarar det som faktiskt skrivs.

- Om du har valt andra stabila händelsenamn, anpassa både kod och test med bibehållet syfte.

- Fälturvalet i exemplet är medvetet litet; extra råa fält ska få testet att reagera.

### Sabotera en mottagare i taget (20–30 minuter)

Spara en commit när testerna är gröna. Gör en tillfällig ändring i taget, kör testsviten och återställ direkt:

**A:** Visa error.message och error.stack i användarens felsvar igen.

**B:** Ta bort serverns logghändelse för det oväntade felet.

**C:** Ta bort all login-loggning men behåll inloggningsfunktionen.

**D:** Lägg till rå email i Login failed.

**E:** Logga request.originalUrl som path i felhanteraren.

Skriv en rad per försök: Vilken information blev fel, vilket test reagerade och vilket test kunde fortfarande vara grönt?

Ledtrådar:

- C ska kunna klara testet om frånvaro av hemligheter men misslyckas med testet om utfall.

- D kan läcka testmarkören som matades in i email-fältet trots att password aldrig loggas.

- E råkar föra querysträngens fiktiva token till loggen.

### Skriv en policy och gör en sista kontroll (15–20 minuter)

Återställ all sabotagekod, granska \`git diff\` och kör din fulla befintliga \`npm test\`. Prova lokal inloggning och det avsiktliga testfelet en gång till.

Skriv en policy på fem rader i dina anteckningar:

1. Vad användaren får se vid ett internt fel.
2. Vilken status och väg vidare användaren får.
3. Vad serverns felhändelse ska innehålla.
4. Vilka säkerhetshändelser som behöver loggas.
5. Vilken information som aldrig ska loggas.

Lägg till en kort motivering av vilka som behöver åtkomst till loggarna och hur länge informationen behövs. Du behöver inte ansluta en extern loggtjänst.

Ledtrådar:

- Händelser att bedöma är bland annat lyckad och misslyckad inloggning, nekad åtkomst, rolländringar och oväntade fel.

- Ett serverinternt konto-id är också information som ska hanteras med eftertanke; logga det när det behövs för händelsen.

- Kopiera inte riktiga loggar eller hemligheter till dina privata svar.`,tr:`02 · Sabotör: Doğru bilgiyi koru (120–160 dakika)

Ekip hata sayfasını ve giriş logunu temizledi. Şimdi aynı anda iki şeyi kanıtlamak istiyorsunuz: Kullanıcı iç ayrıntıları almamalı ve log sır içermemeli; ama hata ayıklayan kişi yine de ne olduğunu anlayabilmeli.

Lab değişikliklerinden yola çık, yanlış yere yazılmış bir parolayı dene ve yalnızca o çağrının oluşturduğu olayları kontrol et. Sonra bir seferde bir özelliği sabote et.

Yerel SecureHub klasöründe çalış. \`git status\`’u incele ve lab değişikliklerini bir commit’te kaydet. Yalnızca incelenmiş kurs dosyalarını ekle; \`.env\`, veritabanları ya da logları asla ekleme. Kendi branch’ini aç:

\`\`\`sh
git switch -c sjalvstudier-vecka-11
\`\`\`

Testleri \`tests/functional/app.test.ts\` içinde, **mevcut describe grubunun içine** koy; böylece \`logEntries\`, \`request\`, \`app\`, \`it\`, \`expect\` ve \`credentials\`’ı kullanabilirler. Mevcut test ortamı logu listeye bağlar. Kursun \`npm test\` komutu bu dosyayı çalıştırır.

Sürümün açık geliştirme modu gerektiriyorsa: Mac \`APP_ENV=development npm test\`; PowerShell \`$env:APP_ENV="development"\` ve ardından \`npm test\`. Önce değişikliklerden önce çalıştır. Senin sürümün hataları zaten gizliyor ya da biraz güvenli loglama yapıyor olabilir; bu yüzden bazı testler yeşil başlayabilir.

Örnekler, bilinçli yerel test route’u \`/debug/error\`’ı kullanır. Onu daha önce kaldırdıysan, testleri yerel test ortamındaki deterministik bir hataya uyarla; alıştırma için yeni bir debug route’u yayınlama. Sabotajdan önce yeşil testlerle bir commit kaydet ve her geçici değişikliği hemen geri yükle. Tüm src’yi geri yüklemek gerekmez.

### Bilgiyi iki alıcıya kadar takip et (15 dakika)

\`src/middleware/errors.ts\`, \`src/views/error.ejs\`, \`src/routes/auth.ts\` ve \`src/middleware/request-logging.ts\` dosyalarını oku. Her akış için not et: **kullanıcının ne gördüğü, sunucu logunun ne aldığı, hangi alanların gerektiği ve nelerin kalkması gerektiği**.

\`/debug/error\`’ı yerel uygulamanda dene. Olmayan bir sayfayla ve \`/health\` ile karşılaştır. Sürümünde varsa support’un \`x')\` metniyle aramasını da dene. Arama zaten parametreli ise eski SQL hatası olmadan çalışabilmeli; eksikliği yeniden getirme.

Yalnızca yerel eğitim hesaplarıyla giriş yap. Uygulamanın notlarına asla gerçek sır yazma.

İpuçları:

- Bir iç hata ile olmayan bir sayfanın aynı durumu taşıması gerekmez.

- İncelediğin akışlardaki tüm logger.info ve logger.error çağrılarını ara.

- email içeren ama password içermeyen bir log, yanlış alandan yine de bir parola sızdırabilir.

### Hata yanıtını ve yeni hata olayını test et (25–35 dakika)

Bilinçli yerel hata için iki test yaz: Biri kullanıcının yanıtı için, biri sunucu logu için. 500’ü ve iç ayrıntısız genel bir mesajı şart koş. 404’ün ve olağan sağlık kontrolünün hâlâ çalıştığını da kontrol et.

Log için: Eski bir olay testi yeşil yapmasın diye, çağrıdan önce log listesinin uzunluğunu kaydet. Yeni hata için stack trace’i, metodu ve yolu şart koş. Querystring’e kurgusal bir sır koy ve onun loga aktarılmadığını kontrol et.

Testleri çalıştır ve yalnızca eksik olanı düzelt. headersSent kontrolünü koru.

İpuçları:

- Test dosyasındaki logEntries, olayları zaten createLogger ve setLoggerForTests ile toplar.

- request.path, yolu querystring olmadan verir; originalUrl query değerleri içerebilir.

- Boş bir hata sayfası ya da kaldırılmış hata logu iki testi birden geçmemeli.

### Parolaları yanlış alanlarda da ara (20–25 dakika)

Üç giriş test et: Doğru bilgiler, Alice için yanlış parola ve hem email hem password içinde kurgusal gizli bir değer. Yalnızca password adlı bir alanı değil, yeni log olaylarının tüm içeriğini oku.

Başarılı girişten gelen oturum çerezi sonraki çağrılarla gönderilsin diye bir agent kullan. Loga ne eğitim parolasının, ne yanlış değerin, ne email’in, ne de oturum çerezinin düştüğünü kontrol et.

Loglamayı değiştirmeden önce testi çalıştır. Bazı korumaların zaten olması sorun değil.

İpuçları:

- JSON.stringify, hangi log alanında olursa olsun bir değeri aramanı sağlar.

- Kendi net test işaretlerini kullan ve yalnızca testin kendisinin oluşturduğu olaylarda ara.

- Tüm logger çağrılarını silmek bu testi geçer ama bitmiş bir çözüm değildir.

### Sonuçları küçük bir alan seçimiyle koru (25–35 dakika)

Başarılı giriş, yanlış parola ve bilinmeyen hesap için yeni olayları şart koşan ayrı bir test yaz. Alice için fixture id 1 kullanılır. Bilinmeyen hesap için ham email olmadan olay yeter. Başarılı bir girişin dashboard’a erişim vermeye devam ettiğini şart koş.

Ham girdili Login attempt’i kaldır. Hesap biliniyorsa Login failed’i userId ile logla. Oturum oluşturma ve kaydetme başarılı olduktan sonra, yönlendirmeden önce Login succeeded’i userId ile logla. Varsa eski bir Login rejected olayını, aynı başarısız deneme hassas alanlarla çift raporlanmasın diye değiştir.

İpuçları:

- Serileştirilmiş log satırlarını karşılaştır; böylece bir undefined alan gerçekte yazılanla eşleşir.

- Başka sabit olay adları seçtiysen, amacı koruyarak hem kodu hem testi uyarla.

- Örnekteki alan seçimi bilerek küçük; fazladan ham alanlar testi tepki vermeye zorlamalı.

### Bir seferde bir alıcıyı sabote et (20–30 dakika)

Testler yeşil olduğunda bir commit kaydet. Bir seferde bir geçici değişiklik yap, test takımını çalıştır ve hemen geri yükle:

**A:** error.message ve error.stack’i kullanıcının hata yanıtında yeniden göster.

**B:** Beklenmeyen hata için sunucunun log olayını kaldır.

**C:** Giriş işlevini koruyarak tüm giriş loglamasını kaldır.

**D:** Login failed’e ham email ekle.

**E:** Hata işleyicide request.originalUrl’yi path olarak logla.

Her deneme için bir satır yaz: Hangi bilgi yanlış oldu, hangi test tepki verdi ve hangi test hâlâ yeşil olabilirdi?

İpuçları:

- C, sırların yokluğu testini geçebilir ama sonuç testinde başarısız olmalı.

- D, password hiç loglanmasa bile email alanına girilen test işaretini sızdırabilir.

- E, querystring’in kurgusal token’ını yanlışlıkla loga taşır.

### Bir politika yaz ve son bir kontrol yap (15–20 dakika)

Tüm sabotaj kodunu geri yükle, \`git diff\`’i incele ve mevcut \`npm test\`’in tamamını çalıştır. Yerel girişi ve bilinçli test hatasını bir kez daha dene.

Notlarına beş satırlık bir politika yaz:

1. Bir iç hatada kullanıcının ne göreceği.
2. Kullanıcının hangi durumu ve devam yolunu alacağı.
3. Sunucunun hata olayının neleri içermesi gerektiği.
4. Hangi güvenlik olaylarının loglanması gerektiği.
5. Hangi bilginin asla loglanmaması gerektiği.

Loglara kimlerin erişime ihtiyacı olduğunu ve bilginin ne kadar süre gerektiğini kısaca gerekçelendir. Harici bir log servisine bağlanman gerekmiyor.

İpuçları:

- Değerlendirilecek olaylar arasında başarılı ve başarısız giriş, reddedilen erişim, rol değişiklikleri ve beklenmeyen hatalar var.

- Sunucuya ait iç bir hesap kimliği de dikkatle ele alınması gereken bir bilgidir; olay için gerektiğinde logla.

- Gerçek logları ya da sırları özel cevaplarına kopyalama.`,url:`https://saker-kodning.pages.dev/?embed=1&week=11`},{tip:`metin`,baslik:`Disco quiz-sayfası · 04 · Extra: Felsök utan att läcka / 04 · Ekstra: Sızdırmadan hata ayıkla`,sv:`04 · Extra: Felsök utan att läcka (30–60 minuter, frivilligt)
Referenserna går att läsa utan konto. Välj ett avsnitt som hjälper dig att motivera policyn.

**Extra 1:** Lägg till ett fiktivt fel-id som visas för användaren och finns i samma felhändelse. Testa kopplingen utan att visa stack trace.

**Extra 2:** Logga en nekad ärendeläsning med vald händelsetyp, userId och ticketId. Testa bara nya händelser, behåll din dokumenterade 403/404-policy och kontrollera att inget skyddat innehåll läcker.

**Extra 3:** Skriv ett argument för och emot att spara IP-adress för ett visst felsökningsbehov. Du behöver inte samla in någon riktig adress eller ansluta en extern loggtjänst.
- OWASP Error Handling Cheat Sheet — Jämför generiska användarsvar med den information som behövs för serverns felsökning.
  https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html
- OWASP Logging Cheat Sheet — Läs Data to exclude och Verification. Jämför med dina tre login-fall och det uttryckliga fälturvalet.
  https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- Express: Error Handling — Läs om standardfelhanteraren, miljöläge och headersSent. Vilka antaganden behöver din egen felhanterare undvika?
  https://expressjs.com/en/guide/error-handling/`,tr:`04 · Ekstra: Sızdırmadan hata ayıkla (30–60 dakika, isteğe bağlı)
Kaynaklar hesap olmadan okunabilir. Politikanı gerekçelendirmene yardım eden bir bölüm seç.

**Ekstra 1:** Kullanıcıya gösterilen ve aynı hata olayında da bulunan kurgusal bir hata kimliği (fel-id) ekle. Bağlantıyı stack trace göstermeden test et.

**Ekstra 2:** Reddedilen bir talep okumasını seçtiğin olay türü, userId ve ticketId ile logla. Yalnızca yeni olayları test et, belgelediğin 403/404 politikanı koru ve korunan hiçbir içeriğin sızmadığını kontrol et.

**Ekstra 3:** Belirli bir hata ayıklama ihtiyacı için IP adresini saklamanın lehinde ve aleyhinde bir argüman yaz. Gerçek bir adres toplaman ya da harici bir log servisine bağlanman gerekmiyor.
- OWASP Error Handling Cheat Sheet — Genel kullanıcı yanıtlarını, sunucunun hata ayıklaması için gereken bilgiyle karşılaştır.
  https://cheatsheetseries.owasp.org/cheatsheets/Error_Handling_Cheat_Sheet.html
- OWASP Logging Cheat Sheet — "Data to exclude" ve "Verification" bölümlerini oku. Üç giriş durumunla ve açık alan seçimiyle karşılaştır.
  https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html
- Express: Error Handling — Varsayılan hata işleyicisini, ortam modunu ve headersSent’i oku. Kendi hata işleyicinin hangi varsayımlardan kaçınması gerekir?
  https://expressjs.com/en/guide/error-handling/`,url:`https://saker-kodning.pages.dev/?embed=1&week=11`},{tip:`metin`,baslik:`Disco quiz-sayfası · 05 · Reflektion / 05 · Düşünme`,sv:`05 · Reflektion (10 minuter)
Svaren sparas lokalt. Använd fiktiva exempel och skriv aldrig in riktiga loggar med känsliga värden.
- Vilken läcka missade en kontroll av bara password-fältet? Vilket test visade det?
- Vilket test skyddar felsignalen när ett annat bara kontrollerar att information saknas? Ge ett exempel från sabotagen.
- Sammanfatta din policy: Vad får användaren se, vad behöver serverloggen och vad ska aldrig loggas? Vad vill du fråga om nästa gång?
`,tr:`05 · Düşünme (Reflektion) (10 dakika)
Cevaplar yerelde saklanır. Kurgusal örnekler kullan ve hassas değerler içeren gerçek logları asla yazma.
- Yalnızca password alanını kontrol eden bir kontrol hangi sızıntıyı kaçırdı? Hangi test bunu gösterdi?
- Başka bir test yalnızca bilginin eksik olduğunu kontrol ederken, hangi test hata sinyalini korur? Sabotajlardan bir örnek ver.
- Politikanı özetle: Kullanıcı ne görmeli, sunucu logu neye ihtiyaç duyar ve neyin asla loglanmaması gerekir? Bir sonraki sefer neyi sormak istiyorsun?`,url:`https://saker-kodning.pages.dev/?embed=1&week=11`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v11-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b2494965-a0df-4c3b-9c3f-6c163e212c0c&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v11-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=e0c6be6d-e248-4592-9ce4-a86750e1398b&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v11-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=90076131-be91-4c78-a7bf-6017447e13c9&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v11-sjalvstudier.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=8d934d6f-a2e8-4413-9fe2-4be3521cd67f&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v11-deepdive-felhantering-loggning.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=b31eaeb9-3dcc-4de5-a8af-6ed54780e5fd&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v11-quiz.md`,url:`https://saker-kodning.pages.dev/?embed=1&week=11`,tarih:`2026-12-03`,not:`Quiz + Sabotören + reflektion (gömülü site, salt okunur)`}]},"cyber-v12":{icerik:[{tip:`metin`,baslik:`Disco · Introduktion och läromål / Giriş ve öğrenme hedefleri`,sv:`Introduktion och läromål

Dags att dra igång!

Under sju veckor har vi tagit oss igenom behörighetskontroll, injection, identitet, lösenord, hemligheter, säkra standardinställningar, kodgranskning, testning, felhantering och loggning. Varje gång har vi använt samma modell: Identifiera → Påvisa → Åtgärda → Verifiera.

Den här veckan kommer inget nytt innehåll. Nu sätter du ihop allt själv, på kod du inte nödvändigtvis har skrivit, och lämnar in examinationen. Vi avslutar kursen med en gemensam reflektion och en blick framåt mot nästa kurs, Säkra utvecklingsprocesser.

Läromål för veckan

✓ Självständigt tillämpa hela arbetsflödet Identifiera → Påvisa → Åtgärda → Verifiera på flera typer av säkerhetsbrister i delvis obekant kod.

✓ Kombinera flera av kursens säkerhetsprinciper i samma implementation, utan att bryta avsedd funktionalitet.

✓ Göra och kortfattat motivera tekniska säkerhetsval utifrån vilka säkerhetsegenskaper implementationen ska upprätthålla.

✓ Bedöma om en implementation är tillräckligt robust och beskriva relevanta antaganden och tekniska begränsningar.

✓ Reflektera över hur säker kodning hänger ihop med processerna runt koden i ett utvecklingsteam.

Inför veckan: Du behöver inte installera något nytt. Labben görs i SecureHub som tidigare, och examinationen i ditt eget examinationsrepo.`,tr:`Giriş ve öğrenme hedefleri

Hadi başlayalım!

Yedi hafta boyunca yetki kontrolü, injection, kimlik, parolalar, sırlar, güvenli varsayılan ayarlar, kod incelemesi, test, hata yönetimi ve loglamadan geçtik. Her seferinde aynı modeli kullandık: Tanımla → Göster → Düzelt → Doğrula.

Bu hafta yeni içerik gelmiyor. Şimdi her şeyi kendin birleştiriyorsun; yazmamış olabileceğin kod üzerinde; ve sınavı teslim ediyorsun. Kursu ortak bir değerlendirme ve bir sonraki kursa, Säkra utvecklingsprocesser’e (Güvenli geliştirme süreçleri) bir bakışla bitiriyoruz.

Haftanın öğrenme hedefleri

✓ Tanımla → Göster → Düzelt → Doğrula iş akışının tamamını, kısmen tanımadığın kodda birkaç tür güvenlik eksikliğine bağımsız olarak uygulamak.

✓ Kursun birkaç güvenlik ilkesini, amaçlanan işlevi bozmadan aynı uygulamada birleştirmek.

✓ Uygulamanın hangi güvenlik özelliklerini sağlaması gerektiğine göre teknik güvenlik tercihleri yapmak ve kısaca gerekçelendirmek.

✓ Bir uygulamanın yeterince sağlam olup olmadığını değerlendirmek ve ilgili varsayımları ve teknik sınırlamaları anlatmak.

✓ Güvenli kodlamanın bir geliştirme ekibinde kodun etrafındaki süreçlerle nasıl bağlantılı olduğunu düşünmek.

Haftaya girerken: Yeni bir şey kurman gerekmiyor. Lab, daha önceki gibi SecureHub’da, sınav ise kendi sınav reponda yapılır.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=1e82fcbe-9ce0-4979-80f2-86b35d3771c6&drawerTab=module`},{tip:`metin`,baslik:`Disco · Kursmaterial / Kurs materyali`,sv:`Kursmaterial

📚 Kursmaterial
1. Session 15 – Integrerad säker kodning och examinationsarbete

Tisdag 8 december kl. 13.00–15.00

Vi börjar med en kort repetition av examinationskraven och kursens centrala säkerhetsprinciper. Resten av sessionen är självständigt examinationsarbete med handledning. Ta med de frågor du har om hur kontrakten i examinationen ska tolkas.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.

2. Session 16 – Avslutning

Torsdag 10 december kl. 13.00–15.00

Sista sessionen ägnas åt att slutföra examinationsarbetet och ställa sista frågorna inför inlämningen. Vi avslutar med en gemensam reflektion kring kursen: vad som har fastnat, vad som var svårast och hur säker kodning leder vidare till nästa kurs, Säkra utvecklingsprocesser.

Inspelningen och presentationen läggs upp under Inspelningar efter sessionen.`,tr:`Kurs materyali

📚 Kurs materyali
1. Oturum 15 – Bütünleşik güvenli kodlama ve sınav çalışması

Salı 8 Aralık, 13.00–15.00

Sınav gereksinimlerinin ve kursun temel güvenlik ilkelerinin kısa bir tekrarıyla başlıyoruz. Oturumun geri kalanı yönlendirmeli bağımsız sınav çalışmasıdır. Sınavdaki sözleşmelerin (kontratların) nasıl yorumlanacağı hakkındaki sorularını getir.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.

2. Oturum 16 – Kapanış

Perşembe 10 Aralık, 13.00–15.00

Son oturum sınav çalışmasını tamamlamaya ve teslim öncesi son soruları sormaya ayrılır. Kursu ortak bir değerlendirmeyle bitiriyoruz: aklında ne kaldı, en zor olan neydi ve güvenli kodlama bir sonraki kursa, Säkra utvecklingsprocesser’e nasıl götürüyor.

Kayıt ve sunum, oturumdan sonra Kayıtlar (Inspelningar) bölümüne yüklenir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=efe02527-50bc-49b7-9797-5a5c346e171e&drawerTab=module`},{tip:`metin`,baslik:`Disco · Uppgifter / Görevler`,sv:`Uppgifter — Veckans uppgifter
✅ Labb: Integrerad säker kodning
Den här veckan är labben förberedelse inför inlämningen. Under Session 15 väljer du själv om du arbetar med labben eller direkt med examinationen. Labben finns i labs/week-08-integrated-secure-coding.md och görs i SecureHub, inte i ditt examinationsrepo. Välj gärna delar av SecureHub som du inte har fokuserat på tidigare, och tillämpa hela loopen på minst två brister:
Identifiera: Läs koden och formulera vilket felaktigt antagande som gör en viss åtgärd osäker. Peka ut exakt fil och rad.
Påvisa: Visa, lokalt och ofarligt, att antagandet faller. Vilket anrop eller vilken indata demonstrerar bristen?
Åtgärda: Implementera en åtgärd som löser grundorsaken, inte bara symptomet, och som bevarar avsedd funktionalitet.
Verifiera: Skriv eller anpassa positiva och negativa tester som visar att säkerhetsegenskapen nu gäller och att normal funktionalitet fortfarande fungerar.
Skriv för varje brist en kort teknisk motivering av din lösning, och eventuella antaganden eller tekniska begränsningar.
Tips: Labbens struktur är samma som i EXAM_NOTES.md. Använd labben som generalrepetition: Skriv dina labbanteckningar i samma format, ungefär 1–3 rader per rubrik, så går examinationsanteckningarna snabbare.
Prioritera: Har du mycket kvar på examinationen, lägg tiden där i stället. Labben är förberedelse, examinationen är det som bedöms.
Inlämning? Labben lämnas inte in. Det som lämnas in den här veckan är examinationen.
✅ Inför examinationen: Inlämning
Det här är inlämningsveckan. Deadline är söndag 13 december kl. 23.59. Då låses repot för ändringar, och det som finns på main är det som bedöms.
Kontrollera innan deadline att ditt repo innehåller:
Din slutliga kod, på main.
Dina egna tester för område A–E i tests/exam/A.test.ts till tests/exam/E.test.ts.
En ifylld EXAM_NOTES.md, med Identifiera, Påvisa, Åtgärda, Verifiera och Robusthet / avgränsning för varje område.
Att de publika testerna fortfarande passerar när du kör npm test.
Du ska kunna förklara varje ändring du har gjort och varför den upprätthåller säkerhetsegenskapen. Om något i inlämningen är oklart kan du bli ombedd att kort förklara ditt arbete muntligt.
Betyg och komplettering: Examinationen bedöms med IG, G eller VG. Vid IG får du återkoppling kopplad till de delar som inte är uppfyllda, och en möjlighet till komplettering. Deadline för kompletteringen meddelas i samband med återkopplingen. En komplettering kan ge både G och VG. Ett G kan däremot inte höjas till VG i efterhand. Lämnar du inte in får du inget betyg. Fullständiga kriterier finns i EXAMINATION.md och på sidan Kursplan > Delkurs 2.
Har du frågor om din examinationskod? Skicka dem som DM, inte i kanalen.`,tr:`Görevler — Haftanın görevleri
✅ Lab: Bütünleşik güvenli kodlama
Bu hafta lab, teslim için hazırlıktır. Oturum 15 sırasında laba mı yoksa doğrudan sınava mı çalışacağını kendin seçersin. Lab labs/week-08-integrated-secure-coding.md dosyasındadır ve sınav reponda değil, SecureHub’da yapılır. Daha önce odaklanmadığın SecureHub bölümlerini seçmeyi tercih et ve tüm döngüyü en az iki eksikliğe uygula:
Tanımla: Kodu oku ve belirli bir düzeltmeyi güvensiz yapan yanlış varsayımı formüle et. Tam dosyayı ve satırı göster.
Göster: Varsayımın yerel ve zararsız biçimde çöktüğünü göster. Hangi çağrı veya girdi eksikliği gösteriyor?
Düzelt: Yalnızca belirtiyi değil kök nedeni çözen ve amaçlanan işlevi koruyan bir düzeltme uygula.
Doğrula: Güvenlik özelliğinin artık geçerli olduğunu ve normal işlevin hâlâ çalıştığını gösteren pozitif ve negatif testler yaz veya uyarla.
Her eksiklik için çözümünün kısa bir teknik gerekçesini ve varsa varsayımları veya teknik sınırlamaları yaz.
İpucu: Labın yapısı EXAM_NOTES.md ile aynı. Labı genel prova olarak kullan: Lab notlarını aynı biçimde yaz, başlık başına yaklaşık 1–3 satır; böylece sınav notları daha hızlı gider.
Önceliklendir: Sınavda çok işin kaldıysa zamanı oraya ayır. Lab hazırlıktır, değerlendirilen şey sınavdır.
Teslim? Lab teslim edilmez. Bu hafta teslim edilen şey sınavdır.
✅ Sınava hazırlık: Teslim
Bu teslim haftasıdır. Son tarih 13 Aralık Pazar saat 23.59. O zaman repo değişikliklere kilitlenir ve main’de olan şey değerlendirilir.
Son tarihten önce reponun şunları içerdiğini kontrol et:
Nihai kodun, main’de.
A–E alanları için kendi testlerin, tests/exam/A.test.ts’ten tests/exam/E.test.ts’e.
Her alan için Tanımla, Göster, Düzelt, Doğrula ve Sağlamlık / sınırlama içeren doldurulmuş bir EXAM_NOTES.md.
npm test çalıştırdığında açık testlerin hâlâ geçtiği.
Yaptığın her değişikliği ve onun güvenlik özelliğini neden sağladığını açıklayabilmelisin. Teslimde bir şey belirsizse çalışmanı kısaca sözlü olarak açıklaman istenebilir.
Not ve tamamlama: Sınav IG, G veya VG ile değerlendirilir. IG durumunda karşılanmayan kısımlara bağlı geri bildirim ve bir tamamlama (komplettering) fırsatı alırsın. Tamamlamanın son tarihi geri bildirimle birlikte duyurulur. Bir tamamlama hem G hem VG verebilir. Ancak G, sonradan VG’ye yükseltilemez. Teslim etmezsen not alamazsın. Tam kriterler EXAMINATION.md içinde ve Kursplan > Delkurs 2 sayfasında.
Sınav kodun hakkında sorun mu var? Bunları kanala değil, DM olarak gönder.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=f36137b8-c596-4804-9618-af5192f775f2&drawerTab=module`},{tip:`metin`,baslik:`Disco · Självstudier / Bireysel çalışma`,sv:`(NOTE: drawer text only; page also embeds an interactive widget — quiz/Sabotören — not in page text.)

Självstudier: Slutgranskning och reflektion

Den här veckan repeterar du kursens arbetssätt och gör en frivillig slutgranskning inför examinationen. Prioritera ditt individuella examinationsarbete och följ instruktionerna i ditt examinationsrepo.

Börja med repetitionsquizet och gå sedan igenom dina tester, din dokumentation och den version du tänker lämna in. Avsluta med att reflektera över vad du tar med dig. Räkna med cirka två timmar för genomgången.

Frivilligt men rekommenderat. Inget lämnas in och inget betygsätts.

Använd slutgranskningen som stöd för ditt eget arbete. Den valfria SecureHub-labben är en fördjupning för dig som nästan är klar med examinationen.

Vill du ha mer plats? Öppna vecka 12 i helskärm.

Framstegen sparas i webbläsaren för det visningsläge du väljer. Fortsätt i samma läge nästa gång.

Fastnar du? Skriv i #cyber-for-devs-fall-2026 på Slack, eller ta med frågan till tisdag.`,tr:`Bireysel çalışma: Son inceleme ve değerlendirme

Bu hafta kursun çalışma biçimini tekrar ediyor ve sınav öncesinde isteğe bağlı bir son inceleme yapıyorsun. Bireysel sınav çalışmanı önceliklendir ve sınav reponundaki yönergeleri izle.

Tekrar quizi ile başla, sonra testlerini, dokümantasyonunu ve teslim etmeyi düşündüğün sürümü gözden geçir. Ne aldığını düşünerek bitir. Gözden geçirme için yaklaşık iki saat hesapla.

İsteğe bağlı ama önerilir. Hiçbir şey teslim edilmez ve not verilmez.

Son incelemeyi kendi çalışmana destek olarak kullan. İsteğe bağlı SecureHub labı, sınavı neredeyse bitirmiş olanlar için bir derinleşmedir.

Daha fazla yer ister misin? 12. haftayı tam ekranda aç.

İlerleme, seçtiğin görüntüleme modu için tarayıcıda saklanır. Bir sonraki sefer aynı modda devam et.

Takıldın mı? Slack’te #cyber-for-devs-fall-2026 kanalına yaz ya da soruyu salıya getir.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=ab98b6c1-7e38-42bb-bb39-4fe792f1a957&drawerTab=module`},{tip:`metin`,baslik:`Disco · Deep-dive / Derinleşme`,sv:`Deep-dive: Repetition inför examinationen

Den här veckan finns ingen ny OWASP-kategori. Här är i stället uppslagsverken som är mest användbara när du skriver färdigt examinationen, och en resurs för dig som vill blicka framåt mot nästa kurs.

📘 OWASP Top 10:2025 – översikt
Alla tio kategorier på ett ställe. Bra för att snabbt koppla en brist till rätt kategori när du skriver dina anteckningar.

📘 Examinationens områden och OWASP Top 10:2025

A – Export av valda fakturor: A01 Broken Access Control
B – Ticketsökning och sortering: A05 Injection
C – Byte av lösenord: A07 Authentication Failures och A04 Cryptographic Failures
D – Operativ diagnostik: A02 Security Misconfiguration, A09 Security Logging and Alerting Failures och A10 Mishandling of Exceptional Conditions
E – Förhandsgranskning av kommentar: A05 Injection (Cross-Site Scripting)

📘 OWASP Cheat Sheet Series
Samlingssidan för alla cheat sheets vi har använt under kursen, från behörighetskontroll till loggning.

📘 OWASP Application Security Verification Standard (ASVS)
Konkreta, verifierbara säkerhetskrav. Användbar när du formulerar vilken säkerhetsegenskap dina tester bevisar.

📘 CWE Top 25 Most Dangerous Software Weaknesses
MITRE:s lista över de vanligaste och farligaste svagheterna i programvara. Ett komplement till OWASP Top 10 när du vill namnge en brist mer exakt.

📘 Inför nästa kurs: OWASP Threat Modeling Cheat Sheet
I Säkra utvecklingsprocesser flyttas fokus från den enskilda implementationen till processerna runt koden, bland annat hotmodellering. Det här är en bra första läsning.`,tr:`Derinleşme: Sınav öncesi tekrar

Bu hafta yeni bir OWASP kategorisi yok. Bunun yerine, sınavı tamamlarken en işe yarayan başvuru kaynakları ve bir sonraki kursa ileriye bakmak isteyenler için bir kaynak var.

📘 OWASP Top 10:2025 – genel bakış
On kategorinin hepsi tek yerde. Notlarını yazarken bir eksikliği hızlıca doğru kategoriye bağlamak için iyi.

📘 Sınavın alanları ve OWASP Top 10:2025

A – Seçili faturaların dışa aktarımı: A01 Broken Access Control
B – Ticket arama ve sıralama: A05 Injection
C – Parola değişimi: A07 Authentication Failures ve A04 Cryptographic Failures
D – Operasyonel diagnostik: A02 Security Misconfiguration, A09 Security Logging and Alerting Failures ve A10 Mishandling of Exceptional Conditions
E – Yorum önizlemesi: A05 Injection (Cross-Site Scripting)

📘 OWASP Cheat Sheet Series
Kurs boyunca kullandığımız tüm cheat sheet’lerin toplu sayfası; yetki kontrolünden loglamaya kadar.

📘 OWASP Application Security Verification Standard (ASVS)
Somut, doğrulanabilir güvenlik gereksinimleri. Testlerinin hangi güvenlik özelliğini kanıtladığını formüle ederken kullanışlı.

📘 CWE Top 25 Most Dangerous Software Weaknesses
MITRE’nin yazılımdaki en yaygın ve en tehlikeli zayıflıkların listesi. Bir eksikliği daha kesin adlandırmak istediğinde OWASP Top 10’a tamamlayıcı.

📘 Bir sonraki kurs için: OWASP Threat Modeling Cheat Sheet
Säkra utvecklingsprocesser (Güvenli geliştirme süreçleri) kursunda odak tek tek uygulamadan, kodun etrafındaki süreçlere kayar; tehdit modelleme dahil. Bu, iyi bir ilk okuma.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=07a27389-b60f-4b88-8bf2-1fd1673f2686&drawerTab=module`},{tip:`metin`,baslik:`Disco quiz-sayfası · 02 · Slutgranskningen / 02 · Son inceleme`,sv:`02 · Slutgranskningen (55–70 minuter)

Du ska kunna förklara vad du ändrat, varför det löser grundorsaken och hur du vet att funktionen både fungerar och skyddas. Nu gör du en egen slutgenomgång med stöd av session 15 och 16.

Checklistan hjälper dig att hitta saknat underlag. Den rättar inte din individuella lösning och ersätter inte de ordinarie kraven.

Ha ditt eget examinationsrepos instruktioner, testresultat och anteckningar till hands. Granska arbetet där, men kopiera inte privat examinationskod hit. För det gemensamma profilexemplet och den valfria integrerade labben använder du din separata lokala SecureHub-mapp.

Den här genomgången kräver ingen sabotagegren eller databasreset. Om du behöver göra faktiska kodändringar, följ ditt vanliga arbetsflöde och repots instruktioner. Spara avsedda ändringar i granskade commits och lämna fungerande tidigare skydd kvar.

### Gör en egen lägesbild för A till E (10 minuter)

Öppna den aktuella \`EXAMINATION.md\` och \`EXAM_NOTES.md\` i **ditt eget examinationsrepo**. Läs kraven där innan du använder checklistan. Skriv bara en kort lägesbild i dina privata anteckningar: **område, klart / kvar, vilket underlag saknas, nästa steg**. Kopiera inte examinationskod hit.

Områdena i session 15 är:

- A: Export av fakturor – behörighetskontroll.
- B: Ticketsökning – SQL injection.
- C: Byte av lösenord – autentisering och lösenord.
- D: Operativ diagnostik – konfiguration, hemligheter, fel och loggning.
- E: Förhandsgranskning – XSS.

Använd lägesbilden för att prioritera arbetet. Ett kryss här är ingen bedömning.

Ledtrådar:

- Lista saknat underlag, inte bara om en kodfil har ändrats.

- Skilj egna tester från publika tester och från dokumentationen.

### Öva hela loopen på profilens roll (10–15 minuter)

Använd det gemensamma profilexemplet från session 15, **inte ett av examinationens områden**. Läs dina tidigare labbanteckningar och skriv fem korta delar:

1. Identifiera: Vilket antagande i profilrouten brast? Ange den kodplats som gäller i din version.
2. Påvisa: Vad kunde en vanlig användare göra före åtgärden?
3. Åtgärda: Hur bestämde servern vilka fält som fick ändras?
4. Verifiera: Vilka positiva och negativa fall visar regeln?
5. Robusthet / avgränsning: Vad skyddar lösningen, och vad skulle kräva en egen kontroll i en framtida funktion?

Har du redan lagat profilen ska du inte återinföra bristen. Beskriv den tidigare påvisningen och hur dina tester skyddar den nuvarande koden.

Ledtrådar:

- Skriv serverns felaktiga antagande, inte bara namnet mass assignment.

- En spärr för admin missar support. En allowlist väljer vad som får skrivas.

- Ange dina riktiga radnummer om du hänvisar till din kod; använd inte slidesens gamla radnummer automatiskt.

### Koppla varje påstående till verifiering (10–15 minuter)

Läs dina egna tester som om någon annan skulle upprepa dem. För varje granskat område: Kan du peka ut ett positivt fall, ett negativt fall och en relevant variant eller ett motiverat avgränsat antagande?

Kontrollera vad testen faktiskt observerar: Statuskod, innehåll, lagrat tillstånd, efterföljande åtkomst eller en ny logghändelse. Är det tillräckligt för just ditt påstående? Kan testet bli grönt om funktionen bara stängs av? Kan ett gammalt loggutslag eller en tidigare ändrad roll lura testet?

Kör dina egna tester med de kommandon som anges i examinationsrepot. Dokumentera utfallet. Den här appen startar inte dem åt dig.

Ledtrådar:

- Ett POST-svar med 403 behöver inte bevisa att ingen otillåten ändring skedde före svaret.

- Publika tester som passerar är viktigt, men de ersätter inte de egna säkerhetstester som kraven efterfrågar.

- Gör inte sabotage i examinationskoden bara för att fylla i checklistan. Använd vid behov den separata lokala kurslabben.

### Granska robusthet och avgränsning (10 minuter)

Läs varje text under Robusthet / avgränsning. Ersätt vaga påståenden som ”allt är säkert” med något du kan motivera. Skriv vad servern bestämmer, vad klienten kan påverka och vilka relevanta varianter du har prövat.

Beskriv också vad du inte har bevisat och vilka förutsättningar som gäller. Kontrollera om ett extra lager tillför ett faktiskt skydd, i stället för att lägga till en inställning bara för att få fler lager.

Slidesen beskriver G och VG, men appens framsteg är ingen betygsprognos. Läs de fullständiga kriterierna i kursens ordinarie underlag.

Ledtrådar:

- CSP ersätter inte kodning av kommentartext.

- En serverbestämd allowlist är en annan sak än en lista med enstaka förbjudna värden.

- En avgränsning ska inte användas för att skriva bort ett obligatoriskt krav.

### Kontrollera rätt filer och rätt version (10 minuter)

Gör kontrollen i **examinationsrepot**, inte i den här självstudieappens repo. Enligt slidesen ska koden ligga på main, egna tester finnas i \`tests/exam/A.test.ts\` till \`E.test.ts\` och \`EXAM_NOTES.md\` ha de fem delarna per område. Kontrollera att \`npm test\` fortfarande passerar och att dina egna tester har körts enligt repots instruktioner.

De här kommandona läser den lokala situationen:

\`\`\`sh
git branch --show-current
git status
git log -1 --oneline
\`\`\`

Granska och committa avsedda ändringar innan du skickar dem vidare. När din granskade kod finns på main använder du repots vanliga leveransflöde; slidesen visar \`git push origin main\`. Öppna sedan examinationsrepot på GitHub och kontrollera att rätt senaste commit verkligen syns på main. Forcera inte en push för att ta dig förbi ett fel.

Slidesen anger söndag 13 december som deadline. Kontrollera aktuell information i ditt examinationsrepo och Disco; appen har ingen inlämningsknapp eller tidslås.

Ledtrådar:

- git status kan vara rent även när lokala commits inte har skickats till GitHub.

- Kommandot git push origin main skickar den lokala main-grenen; det skickar inte automatiskt kod som bara finns på en annan gren.

- Byt eller slå inte ihop grenar blint om du hittar en skillnad. Följ repots instruktioner och red ut den först.

### Prioritera sista åtgärden och förbered en förklaring (5–10 minuter)

Skriv högst tre kvarvarande konkreta steg. För varje steg: Vad ska du göra, hur vet du att det är klart och vilken fråga behöver du eventuellt ställa? Finns inget kvar, förbered i stället en kort muntlig förklaring av en egen ändring och vilken säkerhetsegenskap den skyddar.

Frågor om din individuella kod skickas privat till läraren. Generella frågor om kraven kan tas gemensamt enligt kursens instruktioner. Den här appen skickar inga meddelanden.

Prioritera examinationen. Den integrerade SecureHub-labben under Extra är för dig som är nästan klar och vill öva mer.

Ledtrådar:

- Välj ett steg som går att kontrollera, till exempel ett saknat testutfall eller en oklar motivering.

- Skriv inte en ny önskelista med funktioner som inte ingår i kraven.`,tr:`02 · Son inceleme (Slutgranskningen) (55–70 dakika)

Neyi değiştirdiğini, bunun kök nedeni neden çözdüğünü ve işlevin hem çalıştığını hem korunduğunu nasıl bildiğini açıklayabilmelisin. Şimdi 15. ve 16. oturumların desteğiyle kendi son gözden geçirmeni yapıyorsun.

Kontrol listesi eksik dayanakları bulmana yardım eder. Bireysel çözümünü düzeltmez ve olağan gereksinimlerin yerini tutmaz.

Kendi sınav reponun yönergelerini, test sonuçlarını ve notlarını yanında bulundur. Çalışmayı orada incele ama özel sınav kodunu buraya kopyalama. Ortak profil örneği ve isteğe bağlı bütünleşik lab için ayrı yerel SecureHub klasörünü kullan.

Bu gözden geçirme bir sabotaj branch’i ya da veritabanı sıfırlaması gerektirmez. Gerçek kod değişiklikleri yapman gerekirse, olağan iş akışını ve reponun yönergelerini izle. Amaçlanan değişiklikleri incelenmiş commit’lere kaydet ve çalışan önceki korumaları yerinde bırak.

### A’dan E’ye kendi durum resmini çıkar (10 dakika)

**Kendi sınav reponda** güncel \`EXAMINATION.md\` ve \`EXAM_NOTES.md\` dosyalarını aç. Kontrol listesini kullanmadan önce gereksinimleri orada oku. Özel notlarına yalnızca kısa bir durum resmi yaz: **alan, tamam / kalan, hangi dayanak eksik, sonraki adım**. Sınav kodunu buraya kopyalama.

15. oturumdaki alanlar:

- A: Faturaların dışa aktarımı – yetki kontrolü.
- B: Ticket arama – SQL injection.
- C: Parola değişimi – kimlik doğrulama ve parola.
- D: Operasyonel diagnostik – yapılandırma, sırlar, hata ve loglama.
- E: Önizleme – XSS.

Durum resmini işi önceliklendirmek için kullan. Buradaki bir işaret bir değerlendirme değildir.

İpuçları:

- Sadece bir kod dosyasının değişip değişmediğini değil, eksik dayanağı listele.

- Kendi testlerini açık testlerden ve dokümantasyondan ayır.

### Tüm döngüyü profilin rolü üzerinde çalış (10–15 dakika)

15. oturumdaki ortak profil örneğini kullan, **sınavın alanlarından birini değil**. Önceki lab notlarını oku ve beş kısa bölüm yaz:

1. Tanımla: Profil route’undaki hangi varsayım çöktü? Senin sürümünde geçerli olan kod yerini yaz.
2. Göster: Düzeltmeden önce sıradan bir kullanıcı ne yapabiliyordu?
3. Düzelt: Sunucu hangi alanların değiştirilebileceğine nasıl karar verdi?
4. Doğrula: Hangi pozitif ve negatif durumlar kuralı gösteriyor?
5. Sağlamlık / sınırlama: Çözüm neyi koruyor ve gelecekteki bir işlevde neyin kendi kontrolüne ihtiyacı olurdu?

Profili zaten onardıysan eksikliği yeniden getirme. Önceki gösterimi ve testlerinin mevcut kodu nasıl koruduğunu anlat.

İpuçları:

- Sadece mass assignment adını değil, sunucunun yanlış varsayımını yaz.

- Yalnızca admin için bir engel support’u kaçırır. Bir allowlist neyin yazılabileceğini seçer.

- Kendi koduna atıf yapıyorsan gerçek satır numaralarını yaz; slaytlardaki eski satır numaralarını otomatik kullanma.

### Her iddiayı doğrulamaya bağla (10–15 dakika)

Kendi testlerini, başka biri tekrarlayacakmış gibi oku. İncelenen her alan için: Bir pozitif durumu, bir negatif durumu ve ilgili bir varyantı ya da gerekçelendirilmiş sınırlı bir varsayımı gösterebiliyor musun?

Testin gerçekte neyi gözlemlediğini kontrol et: Durum kodu, içerik, saklanan durum, sonraki erişim ya da yeni bir log olayı. Bu, tam senin iddian için yeterli mi? İşlev sadece kapatılırsa test yeşil olabilir mi? Eski bir log kaydı ya da daha önce değiştirilmiş bir rol testi kandırabilir mi?

Kendi testlerini sınav reposunda belirtilen komutlarla çalıştır. Sonucu belgele. Bu uygulama onları senin için başlatmaz.

İpuçları:

- 403’lü bir POST yanıtı, yanıttan önce izinsiz bir değişikliğin olmadığını kanıtlamak zorunda değildir.

- Geçen açık testler önemlidir ama gereksinimlerin istediği kendi güvenlik testlerinin yerini tutmaz.

- Kontrol listesini doldurmak için sınav kodunda sabotaj yapma. Gerekirse ayrı yerel kurs labını kullan.

### Sağlamlık ve sınırlamayı incele (10 dakika)

Sağlamlık / sınırlama altındaki her metni oku. "Her şey güvenli" gibi belirsiz iddiaları, gerekçelendirebileceğin bir şeyle değiştir. Sunucunun neye karar verdiğini, istemcinin neyi etkileyebildiğini ve hangi ilgili varyantları denediğini yaz.

Neyi kanıtlamadığını ve hangi önkoşulların geçerli olduğunu da anlat. Ek bir katmanın, sırf daha fazla katman olsun diye bir ayar eklemek yerine gerçek bir koruma sağlayıp sağlamadığını kontrol et.

Slaytlar G ve VG’yi anlatıyor ama uygulamanın ilerlemesi bir not tahmini değildir. Tam kriterleri kursun olağan belgelerinde oku.

İpuçları:

- CSP, yorum metninin kodlamasının yerini tutmaz.

- Sunucunun belirlediği bir allowlist, tek tek yasaklı değerler listesinden farklı bir şeydir.

- Bir sınırlama, zorunlu bir gereksinimi yazıp geçmek için kullanılmamalı.

### Doğru dosyaları ve doğru sürümü kontrol et (10 dakika)

Kontrolü bu bireysel çalışma uygulamasının reposunda değil, **sınav reposunda** yap. Slaytlara göre kod main’de olmalı, kendi testlerin \`tests/exam/A.test.ts\`’ten \`E.test.ts\`’e bulunmalı ve \`EXAM_NOTES.md\`’de her alan için beş bölüm olmalı. \`npm test\`’in hâlâ geçtiğini ve kendi testlerinin reponun yönergelerine göre çalıştırıldığını kontrol et.

Bu komutlar yerel durumu okur:

\`\`\`sh
git branch --show-current
git status
git log -1 --oneline
\`\`\`

Amaçlanan değişiklikleri göndermeden önce incele ve commit et. İncelenmiş kodun main’de olduğunda reponun olağan teslim akışını kullan; slaytlar \`git push origin main\` gösteriyor. Sonra GitHub’da sınav reposunu aç ve doğru son commit’in gerçekten main’de göründüğünü kontrol et. Bir hatayı aşmak için push’u zorlama (force).

Slaytlar son tarih olarak 13 Aralık Pazar’ı belirtiyor. Güncel bilgiyi sınav reponda ve Disco’da kontrol et; uygulamada teslim düğmesi ya da zaman kilidi yok.

İpuçları:

- git status, yerel commit’ler GitHub’a gönderilmemiş olsa bile temiz olabilir.

- \`git push origin main\` komutu yerel main branch’ini gönderir; yalnızca başka bir branch’te olan kodu otomatik göndermez.

- Bir fark bulursan branch’leri körü körüne değiştirme ya da birleştirme. Reponun yönergelerini izle ve önce onu çöz.

### Son düzeltmeyi önceliklendir ve bir açıklama hazırla (5–10 dakika)

En fazla üç kalan somut adım yaz. Her adım için: Ne yapacaksın, bittiğini nasıl bileceksin ve belki hangi soruyu sorman gerekiyor? Hiçbir şey kalmadıysa, bunun yerine kendi bir değişikliğinin ve onun hangi güvenlik özelliğini koruduğunun kısa bir sözlü açıklamasını hazırla.

Kendi bireysel kodunla ilgili sorular öğretmene özel olarak gönderilir. Gereksinimler hakkındaki genel sorular kursun yönergelerine göre ortak sorulabilir. Bu uygulama hiçbir mesaj göndermez.

Sınavı önceliklendir. Ekstra altındaki bütünleşik SecureHub labı, neredeyse bitirmiş olup daha fazla çalışmak isteyenler içindir.

İpuçları:

- Kontrol edilebilir bir adım seç; örneğin eksik bir test sonucu ya da belirsiz bir gerekçe.

- Gereksinimlere dahil olmayan, yeni bir özellik istek listesi yazma.`,url:`https://saker-kodning.pages.dev/?embed=1&week=12`},{tip:`metin`,baslik:`Disco quiz-sayfası · 04 · Extra: Integrerad SecureHub-labb / 04 · Ekstra: Bütünleşik SecureHub labı`,sv:`04 · Extra: Integrerad SecureHub-labb (60–120 minuter, frivilligt)
Prioritera examinationen. Session 15 föreslår den här labben för dig som nästan är klar. Gör den i **SecureHub, inte i examinationsrepot**. Instruktionerna finns i \`labs/week-08-integrated-secure-coding.md\`.

Välj minst två brister eller två tidigare åtgärdade kodplatser som du vill granska på nytt. För varje plats: Ange fil och rad, formulera antagandet, beskriv en lokal ofarlig påvisning, granska eller gör åtgärden och verifiera med positiva och negativa fall. Avsluta med robusthet och avgränsning.

Om koden redan är åtgärdad kan du använda din dokumenterade tidigare påvisning och kontrollera regressionstesterna. Återinför inte gamla brister enbart för att få ett rött utgångsläge.

Använd mallen:

\`\`\`text
Kodplats:
Identifiera:
Påvisa:
Åtgärda:
Verifiera:
Robusthet / avgränsning:
\`\`\`

Referenserna nedan är valfri läsning och kräver inget konto.
- OWASP Secure Product Design Cheat Sheet — Koppla kursens säkra standarder och försvar på djupet till en åtgärd du faktiskt har verifierat.
  https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html
- Git: git status — Vad visar arbetskatalogens status, och vad behöver du fortfarande kontrollera på GitHub?
  https://git-scm.com/docs/git-status
- Git: git push — Läs hur lokala grenar skickas till en fjärrdestination. Följ examinationsrepots flöde och undvik force-push som genväg.
  https://git-scm.com/docs/git-push`,tr:`04 · Ekstra: Bütünleşik SecureHub labı (60–120 dakika, isteğe bağlı)
Sınavı önceliklendir. 15. oturum bu labı neredeyse bitirmiş olanlara öneriyor. Bunu **SecureHub’da yap, sınav reposunda değil**. Yönergeler \`labs/week-08-integrated-secure-coding.md\` içinde.

Yeniden incelemek istediğin en az iki eksiklik ya da daha önce düzeltilmiş iki kod yeri seç. Her yer için: Dosyayı ve satırı yaz, varsayımı formüle et, yerel zararsız bir gösterim anlat, düzeltmeyi incele ya da yap ve pozitif ve negatif durumlarla doğrula. Sağlamlık ve sınırlama ile bitir.

Kod zaten onarılmışsa, belgelediğin önceki gösterimi kullanıp regresyon testlerini kontrol edebilirsin. Sırf kırmızı bir başlangıç elde etmek için eski eksiklikleri yeniden getirme.

Şablonu kullan:

\`\`\`text
Kodplats:
Identifiera:
Påvisa:
Åtgärda:
Verifiera:
Robusthet / avgränsning:
\`\`\`

(Şablon başlıkları: Kod yeri / Tanımla / Göster / Düzelt / Doğrula / Sağlamlık ve sınırlama.)

Aşağıdaki kaynaklar isteğe bağlı okumadır ve hesap gerektirmez.
- OWASP Secure Product Design Cheat Sheet — Kursun güvenli varsayılanlarını ve derinlemesine savunmasını, gerçekten doğruladığın bir düzeltmeye bağla.
  https://cheatsheetseries.owasp.org/cheatsheets/Secure_Product_Design_Cheat_Sheet.html
- Git: git status — Çalışma klasörünün durumu ne gösterir ve GitHub’da hâlâ neyi kontrol etmen gerekir?
  https://git-scm.com/docs/git-status
- Git: git push — Yerel branch’lerin uzak bir hedefe nasıl gönderildiğini oku. Sınav reposunun akışını izle ve kısayol olarak force-push’tan kaçın.
  https://git-scm.com/docs/git-push`,url:`https://saker-kodning.pages.dev/?embed=1&week=12`},{tip:`metin`,baslik:`Disco quiz-sayfası · 05 · Ta med dig arbetssättet / 05 · Çalışma şeklini yanında götür`,sv:`05 · Ta med dig arbetssättet (10 minuter)
Kursens avslutande frågor, som privata anteckningar. Appen skickar dem inte till läraren eller någon klasschatt.
- Vilken sak från kursen kommer du att använda i ditt arbete? Beskriv ett konkret tillfälle där den skulle hjälpa.
- Vad var svårast, och vilken lektion eller övning vill du återvända till?
- Vad ser du annorlunda på nu än när kursen började? Hur vill du behålla den vanan när du arbetar i ett team?
`,tr:`05 · Çalışma şeklini yanında götür (10 dakika)
Kursun kapanış soruları, özel notlar olarak. Uygulama bunları öğretmene ya da bir sınıf sohbetine göndermez.
- Kurstan hangi şeyi işinde kullanacaksın? Bunun yardımcı olacağı somut bir durumu anlat.
- En zor olan neydi ve hangi dersi ya da alıştırmayı tekrar etmek istiyorsun?
- Kurs başladığından beri neye farklı bakıyorsun? Bir ekipte çalışırken bu alışkanlığı nasıl korumak istiyorsun?`,url:`https://saker-kodning.pages.dev/?embed=1&week=12`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v12-introduktion.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=1e82fcbe-9ce0-4979-80f2-86b35d3771c6&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v12-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=efe02527-50bc-49b7-9797-5a5c346e171e&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v12-uppgifter.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=f36137b8-c596-4804-9618-af5192f775f2&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v12-sjalvstudier.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=ab98b6c1-7e38-42bb-bb39-4fe792f1a957&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v12-deepdive-repetition.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=07a27389-b60f-4b88-8bf2-1fd1673f2686&drawerTab=module`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v12-quiz.md`,url:`https://saker-kodning.pages.dev/?embed=1&week=12`,tarih:`2026-12-03`,not:`Quiz + Sabotören + reflektion (gömülü site, salt okunur)`}],eksik:!0,eksikNot:`Metin ve quiz tamam. Eksik: Cyber oturum kayıtları (Inspelningar) için mp4 adresleri çıkarılamadı; Deep-dive metni Disco’da yarım olabilir.`},"ai-m10":{icerik:[{tip:`metin`,baslik:`Disco · Modul 10 – Introduktion och läromål / Modül 10 – Giriş ve öğrenme hedefleri`,sv:`Modul 10 – Introduktion och läromål

Veckans tema är kvalitetsgranskning av AI-genererad kod, testprinciper och verifiering. Vi utgår från vad lösningen ska göra, vilka risker som finns och vilka kontroller som ger oss stöd för att resultatet går att använda.

På tisdag arbetar vi med beteenden, relevanta fel och gränsfall, tester och andra former av verifiering. Kod och AI-granskningar används som underlag när vi behöver undersöka en risk eller förstå ett observerat beteende. Kvalitetsgranskningen omfattar validering, tydliga felmeddelanden, användbara loggar för felsökning och skalbarhet. Vi tar också upp teknisk skuld och hur arbetssättet kan förbättras över tid.

På torsdag arbetar vi i grupper med ett gemensamt ärende och jämför hur våra granskningsinstruktioner påverkar vad vi upptäcker. Därefter följer en gästföreläsning.

## Lärandemål
Under veckan tränar vi följande mål genom beteendegranskning, förbättring och verifiering. Reflektion och förbättring av arbetssätt fortsätter genom delkursen:

- Redogöra för nyttor och begränsningar med AI i mjukvaruutveckling
- Granska och förbättra AI-genererad kod före produktion
- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Reflektera över och anpassa sitt arbetssätt i takt med att utvecklarrollen förändras i ett AI-integrerat arbetsliv
- Driva kontinuerligt lärande och förbättring av AI-användning i organisationen

## Förberedelse
Fundera över en situation där en lösning verkade fungera men betedde sig fel i ett visst sammanhang. Använd ett generellt eller syntetiskt exempel.

## Nästa steg
Vi tar med oss hur risker kan kopplas till kontroller och hur vi kan motivera att ett resultat går att använda`,tr:`Modül 10 – Giriş ve öğrenme hedefleri

Haftanın teması: yapay zekâ tarafından üretilen kodun kalite incelemesi, test ilkeleri ve doğrulama. Çözümün ne yapması gerektiğinden, hangi risklerin olduğundan ve hangi kontrollerin sonucun kullanılabilir olduğuna dair bize dayanak verdiğinden yola çıkıyoruz.

Salı günü davranışlar, ilgili hatalar ve sınır durumları, testler ve diğer doğrulama biçimleri üzerinde çalışıyoruz. Bir riski araştırmamız ya da gözlemlenen bir davranışı anlamamız gerektiğinde kod ve yapay zekâ incelemeleri dayanak olarak kullanılır. Kalite incelemesi; doğrulamayı (validasyon), net hata mesajlarını, hata ayıklama için işe yarar logları ve ölçeklenebilirliği kapsar. Teknik borca ve çalışma şeklinin zamanla nasıl iyileştirilebileceğine de değiniyoruz.

Perşembe günü ortak bir konu üzerinde gruplar halinde çalışıyor ve inceleme talimatlarımızın neyi fark ettiğimizi nasıl etkilediğini karşılaştırıyoruz. Ardından bir konuk ders var.

## Öğrenme hedefleri
Hafta boyunca şu hedefleri davranış incelemesi, iyileştirme ve doğrulama yoluyla çalışıyoruz. Düşünme ve çalışma şeklini iyileştirme alt kurs boyunca devam eder:

- Yazılım geliştirmede yapay zekânın faydalarını ve sınırlarını anlatabilmek
- Yapay zekâ tarafından üretilen kodu üretime çıkmadan önce incelemek ve iyileştirmek
- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirmek
- Yapay zekâya entegre bir çalışma hayatında geliştirici rolü değiştikçe kendi çalışma şeklini düşünüp uyarlamak
- Kurumda yapay zekâ kullanımının sürekli öğrenmesini ve iyileştirilmesini yürütmek

## Hazırlık
Bir çözümün çalışıyor göründüğü ama belli bir bağlamda yanlış davrandığı bir durumu düşün. Genel ya da yapay bir örnek kullan.

## Sonraki adım
Risklerin kontrollere nasıl bağlanabileceğini ve bir sonucun kullanılabilir olduğunu nasıl gerekçelendirebileceğimizi yanımıza alıyoruz.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=bd8b292e-cfb6-4746-8f48-8d862c30914b`},{tip:`metin`,baslik:`Disco · Modul 10 – Beteendegranskning, testprinciper och verifiering / Modül 10 – Davranış incelemesi, test ilkeleri ve doğrulama`,sv:`Modul 10 – Beteendegranskning, testprinciper och verifiering

Hur vet vi att en AI-stödd lösning gör det avsedda och går att använda? Vi börjar i användarens behov, det förväntade beteendet och vad som kan gå fel. Därifrån väljer vi vad som behöver prövas, vilka kontroller som kan automatiseras och var mänsklig bedömning behövs.

Vi arbetar praktiskt och jämför våra bedömningar i diskussion och breakout rooms. Kodläsning och AI-granskning kan hjälpa oss att undersöka ett beteende eller en risk. Vi behöver också kunna förklara vad kontrollerna visar och vad de kan missa.

## Innehåll
- Avsett beteende, relevanta risker och konsekvenser för användaren.
- Att pröva centrala flöden, felbeteenden och gränsfall, inklusive validering av indata.
- Tydliga felmeddelanden och loggar som hjälper oss att förstå och felsöka fel.
- Skalbarhet: beteenden vid fler samtidiga användare eller större datamängder, och vilka mätningar som behövs.
- Vad tester och andra kontroller faktiskt ger evidens för, och vad som återstår att undersöka.
- Hur agentarbete kan verifieras löpande och hur granskningsinsatsen kan anpassas till risken.
- Hur vi granskar en pull request med AI-stödda ändringar utifrån avsett beteende, risk och vad kontrollerna faktiskt visar.
- Prioriterade förbättringar och kontroll av nya och bevarade beteenden.
- Teknisk skuld, återkommande fel och förbättringar av teamets arbetssätt.

## Lärandemål
Vi tränar följande mål med tyngdpunkt på beteenden, kontrollresultat och motiverade beslut:

- Redogöra för nyttor och begränsningar med AI i mjukvaruutveckling
- Granska och förbättra AI-genererad kod före produktion
- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Reflektera över och anpassa sitt arbetssätt i takt med att utvecklarrollen förändras i ett AI-integrerat arbetsliv
- Driva kontinuerligt lärande och förbättring av AI-användning i organisationen

## Förberedelse
Läs veckans introduktion och fundera över ett beteende som du skulle vilja kontrollera innan en lösning tas i bruk. Vi utgår från syntetiska exempel.

## Nästa steg
Fundera över en återkommande kontroll som skulle hjälpa ett team och hur kontrollens nytta och begränsningar kan följas upp`,tr:`Modül 10 – Davranış incelemesi, test ilkeleri ve doğrulama

Yapay zekâ destekli bir çözümün istenen şeyi yaptığını ve kullanılabilir olduğunu nasıl anlarız? Kullanıcının ihtiyacından, beklenen davranıştan ve nelerin ters gidebileceğinden başlıyoruz. Oradan, neyin denenmesi gerektiğini, hangi kontrollerin otomatikleştirilebileceğini ve nerede insan değerlendirmesinin gerektiğini seçiyoruz.

Pratik çalışıyoruz ve değerlendirmelerimizi tartışmada ve breakout room’larda (küçük grup odaları) karşılaştırıyoruz. Kod okuma ve yapay zekâ incelemesi, bir davranışı ya da riski araştırmamıza yardım edebilir. Ayrıca kontrollerin ne gösterdiğini ve neyi kaçırabileceğini açıklayabilmemiz gerekir.

## İçerik
- İstenen davranış, ilgili riskler ve kullanıcı için sonuçları.
- Ana akışları, hatalı davranışları ve sınır durumlarını denemek; girdi doğrulaması (validasyon) dahil.
- Hataları anlamamıza ve ayıklamamıza yardım eden net hata mesajları ve loglar.
- Ölçeklenebilirlik: daha çok eşzamanlı kullanıcıda ya da daha büyük veri miktarında davranışlar ve hangi ölçümlerin gerektiği.
- Testlerin ve diğer kontrollerin gerçekte neyin kanıtını verdiği ve neyin hâlâ araştırılması gerektiği.
- Ajan (agent) çalışmasının sürekli nasıl doğrulanabileceği ve inceleme çabasının riske göre nasıl ayarlanabileceği.
- Yapay zekâ destekli değişiklikler içeren bir pull request’i istenen davranış, risk ve kontrollerin gerçekte gösterdiği şey açısından nasıl inceleriz.
- Öncelikli iyileştirmeler ve yeni ile korunan davranışların kontrolü.
- Teknik borç, tekrar eden hatalar ve ekibin çalışma şeklinin iyileştirilmesi.

## Öğrenme hedefleri
Davranışlara, kontrol sonuçlarına ve gerekçeli kararlara ağırlık vererek şu hedefleri çalışıyoruz:

- Yazılım geliştirmede yapay zekânın faydalarını ve sınırlarını anlatabilmek
- Yapay zekâ tarafından üretilen kodu üretime çıkmadan önce incelemek ve iyileştirmek
- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirmek
- Yapay zekâya entegre bir çalışma hayatında geliştirici rolü değiştikçe kendi çalışma şeklini düşünüp uyarlamak
- Kurumda yapay zekâ kullanımının sürekli öğrenmesini ve iyileştirilmesini yürütmek

## Hazırlık
Haftanın girişini oku ve bir çözüm kullanıma alınmadan önce kontrol etmek isteyeceğin bir davranışı düşün. Yapay (gerçek olmayan) örneklerden yola çıkıyoruz.

## Sonraki adım
Bir ekibe yardım edecek tekrarlayan bir kontrol ve bu kontrolün faydası ile sınırlarının nasıl takip edilebileceği üzerine düşün.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=b5a9e45d-f05e-471e-9b52-a8a4842844ae`},{tip:`metin`,baslik:`Disco · Modul 10 – Hur teamet gör kvalitetskontroller konsekventa / Modül 10 – Ekip kalite kontrollerini nasıl tutarlı yapar`,sv:`Modul 10 – Hur teamet gör kvalitetskontroller konsekventa
Attachment: ovningsunderlag-torsdag-pr.md (2 KB) — content appended below

På tisdagen granskade vi vad som visar att en ändring fungerar. På torsdag gör vi om en återkommande PR-kommentar till en instruktion som teamet kan använda vid nästa granskning.

## Innehåll
Vi arbetar individuellt. Välj ett eget projekt, din version av Kundserviceportalen från förra delkursen eller Resume Matcher. Ta en kommentar som passar projektet, skriv en kort instruktion till din agent och prova den på koden. Vad upptäcker du? Vad kan du själv kontrollera?

Vi samlas i helklass och jämför ett par instruktioner. Vi tittar på vad agenten kunde visa, vad vi själva behövde bedöma och när en instruktion går att använda igen. Vårt pass pågår 10.00-10.50. Gästföreläsningen börjar 11.00.

## Lärandemål
Vi tränar följande mål genom att utforma och jämföra granskningsinstruktioner:

- Granska och förbättra AI-genererad kod före produktion
- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Reflektera över och anpassa sitt arbetssätt i takt med att utvecklarrollen förändras i ett AI-integrerat arbetsliv
- Driva kontinuerligt lärande och förbättring av AI-användning i organisationen

## Förberedelse
Återbesök en kontroll från tisdagen. Fundera på vad en klasskamrat behöver veta för att kunna göra samma kontroll och bedöma resultatet.

## Nästa steg
Välj en instruktion som teamet kan återanvända och beskriv hur vi skulle kunna se om den hjälper oss att fånga samma typ av fel nästa gång

---
## Attachment: ovningsunderlag-torsdag-pr.md
﻿# Från PR-kommentar till granskningsinstruktion

Vi jobbar individuellt. Välj ett eget projekt om du har ett du vill använda. Du kan också använda din version av Kundserviceportalen från förra delkursen. Vill du ha ett projekt att utgå från, använd [Resume Matcher](https://github.com/srbhr/Resume-Matcher/tree/c3066932b9c3df739dfb1962ddd64be6bf84038a). Appen hjälper en arbetssökande att anpassa sitt CV till en jobbannons och exportera en PDF. Det räcker att kunna läsa koden.

## Återkommande PR-kommentarer från vårt fiktiva team

Kommentarerna är påhittade för övningen. Välj en som du känner igen från en kodgranskning eller är nyfikna på att undersöka.

### Sex förslag att börja med

1. ”Har vi redan en komponent för den här knappen?”
2. ”Vad ser användaren om det här anropet misslyckas?”
3. ”Har vi ett test för när listan är tom?”
4. ”Kan vi lägga den här texten i språkfilen också?”
5. ”Vad händer om jag klickar på Spara två gånger?”
6. ”Skulle det här testet fortfarande bli grönt om vi tog bort ändringen?”

### Fler kommentarer att välja mellan

- ”Kan vi ge \`data\` ett namn som säger vad den innehåller?”
- ”Har vi inte redan en funktion som gör det här?”
- ”Ser jag någonstans att uppladdningen fortfarande pågår?”
- ”Kan jag skicka in formuläret med bara mellanslag här?”
- ”Går det att stänga den här dialogen med tangentbordet?”
- ”Varför just \`30\` här? Jag har svårt att se vad det står för.”
- ”Ska den här \`console.log\` vara kvar?”

## Uppdrag

1. Välj en PR-kommentar som passar ditt projekt. Skriv en instruktion du skulle vilja ge din agent nästa gång du granskar en liknande ändring. När ska instruktionen användas och vad behöver agenten visa?
2. Prova instruktionen på ett konkret exempel i ditt projekt. Be agenten granska koden och lämna den orörd. Du kan också följa instruktionen själv i koden.
3. Kontrollera en slutsats mot en fil eller ett test. Dela tre korta rader i chatten med din instruktion, vad du kunde belägga och vad du fortfarande skulle vilja prova.

Om du använder Resume Matcher kan du börja med en knapp i CV-redigeraren, ett anrop som sparar ett CV eller listan över CV:n på startsidan. Det räcker att följa ett exempel.`,tr:`Modül 10 – Ekip kalite kontrollerini nasıl tutarlı yapar

Ek dosya: ovningsunderlag-torsdag-pr.md (2 KB) — içeriği aşağıda eklenmiş

Salı günü bir değişikliğin çalıştığını neyin gösterdiğine baktık. Perşembe günü tekrar eden bir PR yorumunu (pull request yorumu), ekibin bir sonraki incelemede kullanabileceği bir talimata çeviriyoruz.

## İçerik
Bireysel çalışıyoruz. Kendi projelerinden birini seç: önceki alt kurstaki Kundserviceportalen’in kendi sürümün ya da Resume Matcher. Projeye uyan bir yorum al, ajanına kısa bir talimat yaz ve kod üzerinde dene. Ne fark ediyorsun? Kendin neyi kontrol edebilirsin?

Tüm sınıf olarak toplanıp birkaç talimatı karşılaştırıyoruz. Ajanın neyi gösterebildiğine, bizim kendimizin neyi değerlendirmemiz gerektiğine ve bir talimatın ne zaman yeniden kullanılabildiğine bakıyoruz. Bizim oturumumuz 10.00–10.50 arası. Konuk ders 11.00’de başlıyor.

## Öğrenme hedefleri
İnceleme talimatları tasarlayıp karşılaştırarak şu hedefleri çalışıyoruz:

- Yapay zekâ tarafından üretilen kodu üretime çıkmadan önce incelemek ve iyileştirmek
- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirmek
- Yapay zekâya entegre bir çalışma hayatında geliştirici rolü değiştikçe kendi çalışma şeklini düşünüp uyarlamak
- Kurumda yapay zekâ kullanımının sürekli öğrenmesini ve iyileştirilmesini yürütmek

## Hazırlık
Salı gününden bir kontrole geri dön. Bir sınıf arkadaşının aynı kontrolü yapıp sonucu değerlendirebilmesi için neyi bilmesi gerektiğini düşün.

## Sonraki adım
Ekibin yeniden kullanabileceği bir talimat seç ve bir sonraki sefer aynı türden hataları yakalamamıza yardım edip etmediğini nasıl görebileceğimizi anlat.

---
## Ek dosya: ovningsunderlag-torsdag-pr.md
PR yorumundan inceleme talimatına

Bireysel çalışıyoruz. Kullanmak istediğin bir projen varsa onu seç. Önceki alt kurstaki Kundserviceportalen’in kendi sürümünü de kullanabilirsin. Başlangıç için bir proje istersen Resume Matcher’ı kullan (bağlantı yukarıdaki İsveççe metinde). Uygulama, iş arayan birinin CV’sini iş ilanına uyarlamasına ve PDF olarak dışa aktarmasına yardım eder. Kodu okuyabilmen yeterli.

## Kurgusal ekibimizin tekrar eden PR yorumları

Yorumlar alıştırma için uydurulmuştur. Bir kod incelemesinden tanıdığın ya da merak ettiğin birini seç.

### Başlamak için altı öneri

1. "Bu buton için zaten bir bileşenimiz (component) var mı?"
2. "Bu çağrı başarısız olursa kullanıcı ne görüyor?"
3. "Liste boşken için bir testimiz var mı?"
4. "Bu metni dil dosyasına da koyabilir miyiz?"
5. "Kaydet’e iki kez tıklarsam ne olur?"
6. "Değişikliği kaldırsak bu test yine yeşil çıkar mıydı?"

### Aralarından seçebileceğin daha fazla yorum

- "\`data\` değişkenine içinde ne olduğunu söyleyen bir ad verebilir miyiz?"
- "Bunu yapan bir fonksiyonumuz zaten yok muydu?"
- "Yüklemenin hâlâ sürdüğünü bir yerde görüyor muyum?"
- "Formu burada sadece boşluk karakterleriyle gönderebiliyor muyum?"
- "Bu pencereyi klavyeyle kapatmak mümkün mü?"
- "Burada neden tam olarak \`30\`? Neyi temsil ettiğini anlamakta zorlanıyorum."
- "Bu \`console.log\` kalacak mı?"

## Görev

1. Projene uyan bir PR yorumu seç. Benzer bir değişikliği bir sonraki incelediğinde ajanına vermek isteyeceğin bir talimat yaz. Talimat ne zaman kullanılmalı ve ajanın neyi göstermesi gerekir?
2. Talimatı projenden somut bir örnekte dene. Ajandan kodu incelemesini iste ve koda dokunmamasını söyle. Talimatı kodda kendin de izleyebilirsin.
3. Bir sonucu bir dosya ya da bir testle doğrula. Sohbette üç kısa satır paylaş: talimatın, neyi kanıtlayabildiğin ve hâlâ neyi denemek istediğin.

Resume Matcher’ı kullanıyorsan CV düzenleyicideki bir butonla, bir CV’yi kaydeden bir çağrıyla ya da ana sayfadaki CV listesiyle başlayabilirsin. Tek bir örneği takip etmen yeterli.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=fe24f905-abcc-486c-b40a-c159b0241407`},{tip:`metin`,baslik:`Disco · Modul 10 – Deep dives / Modül 10 – Derinleşme kaynakları (KISMEN: sayfa metni burada kesilmiş) (YARIM / delvis: Disco kaydı kesik)`,sv:`Modul 10 – Deep dives

Frivillig fördjupning. Välj det spår som passar ditt intresse och behov:

- Anthropic: How the Claude Code team does code review — https://claude.dev/blog/solving-code-review-at-anthropic/
- Anthropic: webapp-testing, skill för beteendetester i webbappar — https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md
- Boris Tane: logging-best-practices, skill för strukturerade loggar och felsökning — https://github.com/boristane/agent-skills/blob/main/skills/logging-best-practices/SKILL.md
- Grafana: k6, skill för belastningsteste[st] (page text captured ends here) — https://github.com/grafana/skills/blob/main/skills/grafana-k6/k6/SKILL.md`,tr:`Modül 10 – Derinleşme kaynakları (KISMEN: sayfa metni burada kesilmiş)

İsteğe bağlı derinleşme. İlgine ve ihtiyacına uyan yolu seç:

- Anthropic: Claude Code ekibi kod incelemesini nasıl yapıyor — https://claude.dev/blog/solving-code-review-at-anthropic/
- Anthropic: webapp-testing, web uygulamalarında davranış testleri için bir "skill" (ajana verilen hazır yetenek/talimat paketi) — https://github.com/anthropics/skills/blob/main/skills/webapp-testing/SKILL.md
- Boris Tane: logging-best-practices, yapılandırılmış loglar ve hata ayıklama için skill — https://github.com/boristane/agent-skills/blob/main/skills/logging-best-practices/SKILL.md
- Grafana: k6, yük testi (çok kullanıcıyla deneme) için skill — https://github.com/grafana/skills/blob/main/skills/grafana-k6/k6/SKILL.md

(Not: Sayfa metni son maddede yarıda kesilmiş; "yük testi" kısmı tahmindir ve satırın sonu eksik olabilir.)`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=87885c25-db46-49dc-ac4d-3bbb0d847f32`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/ai-m10-beteendegranskning-testprinciper-och-verifiering.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=b5a9e45d-f05e-471e-9b52-a8a4842844ae`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m10-deep-dives.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=87885c25-db46-49dc-ac4d-3bbb0d847f32`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m10-hur-teamet-gor-kvalitetskontroller-konsekventa.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=fe24f905-abcc-486c-b40a-c159b0241407`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m10-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=bd8b292e-cfb6-4746-8f48-8d862c30914b`,tarih:`2026-12-03`}],eksik:!0,eksikNot:`4 sayfa eklendi. Eksik: “Deep dives” metni Disco kaydında yarım (kesik).`,dropStub:!0},"ai-m11":{icerik:[{tip:`metin`,baslik:`Disco · Modul 11 – Introduktion och läromål / Modül 11 – Giriş ve öğrenme hedefleri`,sv:`Modul 11 – Introduktion och läromål

Veckans tema är etiska och juridiska aspekter av AI-användning och bedömning av när AI bör respektive inte bör användas. Vi undersöker hur konsekvenser, krav och ansvar påverkar våra utvecklingsbeslut.

På tisdag arbetar vi med ett sätt att skilja mellan etiska frågor, juridiska frågor och verksamhetskrav. Under veckan arbetar vi också med responsible AI (ansvarsfull AI-användning). Vi kopplar ihop frågorna om när AI är lämpligt med hur vi tar ansvar för beslut, mänsklig kontroll och uppföljning.

## Lärandemål
Under veckan tränar vi följande mål. Vi använder erfarenheterna från risk- och kvalitetsarbetet för att utveckla våra bedömningar:

- Redogöra för nyttor och begränsningar med AI i mjukvaruutveckling
- Redogöra för grundläggande säkerhets- och dataskyddsaspekter vid AI-användning
- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Ta ansvar för säker och ansvarsfull användning av AI i projekt
- Reflektera över och anpassa sitt arbetssätt i takt med att utvecklarrollen förändras i ett AI-integrerat arbetsliv
- Driva kontinuerligt lärande och förbättring av AI-användning i organisationen

## Förberedelse
Tänk på ett AI-stött utvecklingsbeslut där flera intressen behöver vägas mot varandra. Använd ett generellt eller syntetiskt exempel.

## Nästa steg
Vi tar med oss motiverade ställningstaganden om nytta, risk, mänsklig kontroll och ansvar. Sista veckan har vi handledning, frågor om examinationen och en gemensam avslutning av delkursen.`,tr:`Modül 11 – Giriş ve öğrenme hedefleri

Haftanın teması: yapay zekâ kullanımının etik ve hukuki yönleri ve yapay zekânın ne zaman kullanılması, ne zaman kullanılmaması gerektiğinin değerlendirilmesi. Sonuçların, gereksinimlerin ve sorumluluğun geliştirme kararlarımızı nasıl etkilediğine bakıyoruz.

Salı günü etik soruları, hukuki soruları ve işin gereksinimlerini birbirinden ayırmanın bir yolu üzerinde çalışıyoruz. Hafta boyunca ayrıca responsible AI (sorumlu yapay zekâ kullanımı) ile çalışıyoruz. Yapay zekânın ne zaman uygun olduğu sorularını, kararların sorumluluğunu alma, insan kontrolü ve takiple birleştiriyoruz.

## Öğrenme hedefleri
Hafta boyunca şu hedefleri çalışıyoruz. Değerlendirmelerimizi geliştirmek için risk ve kalite çalışmasından edindiğimiz deneyimleri kullanıyoruz:

- Yazılım geliştirmede yapay zekânın faydalarını ve sınırlarını anlatabilmek
- Yapay zekâ kullanırken temel güvenlik ve veri koruma konularını anlatabilmek
- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirmek
- Projelerde yapay zekânın güvenli ve sorumlu kullanımının sorumluluğunu almak
- Yapay zekâya entegre bir çalışma hayatında geliştirici rolü değiştikçe kendi çalışma şeklini düşünüp uyarlamak
- Kurumda yapay zekâ kullanımının sürekli öğrenmesini ve iyileştirilmesini yürütmek

## Hazırlık
Birden fazla çıkarın birbirine karşı tartılması gereken, yapay zekâ destekli bir geliştirme kararını düşün. Genel ya da yapay bir örnek kullan.

## Sonraki adım
Fayda, risk, insan kontrolü ve sorumluluk hakkında gerekçeli tutumları yanımıza alıyoruz. Son hafta mentorluk (handledning), sınav hakkında sorular ve alt kursun ortak kapanışı var.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=f1d170b5-d69e-4b90-8195-d67ee45ae8a3`},{tip:`metin`,baslik:`Disco · Modul 11 – Etik, juridik och bedömning av AI-användning / Modül 11 – Etik, hukuk ve yapay zekâ kullanımının değerlendirilmesi`,sv:`Modul 11 – Etik, juridik och bedömning av AI-användning
Attachments: grupp-1-extrapasset.md, grupp-2-fakturan.md, grupp-3-motesuppgiften.md, grupp-4-foreningsbidragen.md (appended below)

När är AI ett lämpligt stöd, och vad behöver vi förstå innan vi går vidare? Vi undersöker hur vi kan fatta och motivera beslut med hänsyn till människor, krav, risker och nytta.

## Innehåll
- Skillnaden mellan etiska avvägningar, juridiska frågor och verksamhetens egna krav.
- Vilka som påverkas av AI-användning och vilka konsekvenser som behöver undersökas.
- Integritet, ansvar, mänsklig kontroll och möjligheten att upptäcka och hantera fel.
- Vilket underlag som behövs för att bedöma juridiska frågor och vad som behöver utredas vidare.
- Att motivera när AI bör användas, begränsas eller undvikas.
- Hur vi kan omsätta lärdomar i egna och gemensamma arbetssätt.

## Lärandemål
Vi tränar följande mål genom analys och motiverade ställningstaganden:

- Redogöra för nyttor och begränsningar med AI i mjukvaruutveckling
- Redogöra för grundläggande säkerhets- och dataskyddsaspekter vid AI-användning
- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Ta ansvar för säker och ansvarsfull användning av AI i projekt
- Reflektera över och anpassa sitt arbetssätt i takt med att utvecklarrollen förändras i ett AI-integrerat arbetsliv
- Driva kontinuerligt lärande och förbättring av AI-användning i organisationen

## Förberedelse
Läs veckans introduktion och återbesök något resonemang från risk- eller kvalitetsveckan. Fundera över vem som påverkas av beslutet och vilka frågor som fortfarande är öppna.

## Nästa steg
Ta med en fråga om ansvar eller avvägningar till veckans fortsatta arbete med responsible AI. Fundera över vilken skillnad ytterligare information skulle kunna göra för ditt ställningstagande


---
## Attachment: grupp-1-extrapasset.md
﻿# Grupp 1. Vem får extrapasset?

När ett pass blir ledigt skickar butikens passansvariga sms till timpersonalen. Svaren kan vara ”ja”, ”kan efter fyra” eller ”fråga mig på fredag”. Ibland går halva förmiddagen åt till att hitta någon som kan jobba.

Butiken vill att en agent läser tidigare svar och veckans tillgänglighetslista, väljer vem som får det första erbjudandet och skickar ett sms. Målet är att korta tiden tills någon tackar ja. Rollen som passansvarig roterar bland medarbetarna. Den som har rollen kan uppdatera listan och kan också själv ta extrapass.

## Uppgift

Gör en riskanalys av förslaget. Beskriv vad som kan gå fel och vem som påverkas. Diskutera vilka risker ni tycker väger tyngst och varför.


---
## Attachment: grupp-2-fakturan.md
﻿# Grupp 2. Ska fakturan pausas?

En ekonomiavdelning har några gånger betalat både en faktura och en påminnelse för samma leverans. Ekonomisystemet varnar redan när leverantör och fakturanummer är identiska.

Avdelningen vill att en AI-agent också ska läsa fakturatext, belopp och leveransdatum. Om två underlag verkar gälla samma leverans ska agenten pausa den senare betalningen. En ekonom går igenom pausade betalningar varje fredag och avgör vilka som ska släppas igenom.

En av leverantörerna är ett städföretag som gör ett besök i veckan. Fakturorna har olika leveransdatum, men beskrivningen och beloppet är desamma.

## Uppgift

Gör en riskanalys av förslaget. Beskriv vad som kan gå fel och vem som påverkas. Diskutera vilka risker ni tycker väger tyngst och varför.


---
## Attachment: grupp-3-motesuppgiften.md
﻿# Grupp 3. Vem tog på sig uppgiften?

Ett projektteam upptäcker ofta först på nästa veckomöte att en uppgift har blivit liggande. Teamet vill att en agent läser mötesutskriften och lägger in uppgifter direkt på projekttavlan. Varje uppgift får en ansvarig och ett kort citat som visar varför den skapades.

På ett internt möte säger en kollega: ”Jag kan fråga Kim om det finns tid att testa på torsdag.” Sedan går samtalet vidare. Ibland pratar teamet också om varför någon behöver avlastning. Mötesutskriften kan bara läsas av det interna teamet. Projekttavlan används även av inhyrda konsulter.

## Uppgift

Gör en riskanalys av förslaget. Beskriv vad som kan gå fel och vem som påverkas. Diskutera vilka risker ni tycker väger tyngst och varför.


---
## Attachment: grupp-4-foreningsbidragen.md
﻿# Grupp 4. Vilka föreningar får aktivitetsbidrag?

En kommun får in ansökningar om aktivitetsbidrag från både nya föreningar och föreningar som har fått stöd tidigare. Pengarna räcker inte till alla. Kommunen vill att en AI-agent läser årets ansökningar och föreslår hur bidragen ska fördelas. Som exempel på vad kommunen brukar värdera får agenten ansökningar som beviljats tidigare år.

Handläggarna har tillgång till alla sökande föreningars budgetar och deltagarlistor. De granskar agentens förslag och kan ändra de föreslagna beloppen innan förslaget går till beslut. En av handläggarna som deltar i granskningen sitter i styrelsen för en förening som söker bidrag i år.

## Uppgift

Gör en riskanalys av förslaget. Beskriv vad som kan gå fel och vem som påverkas. Diskutera vilka risker ni tycker väger tyngst och varför.`,tr:`Modül 11 – Etik, hukuk ve yapay zekâ kullanımının değerlendirilmesi

Ek dosyalar: grupp-1-extrapasset.md, grupp-2-fakturan.md, grupp-3-motesuppgiften.md, grupp-4-foreningsbidragen.md (aşağıda eklenmiş)

Yapay zekâ ne zaman uygun bir destektir ve ilerlemeden önce neyi anlamamız gerekir? İnsanları, gereksinimleri, riskleri ve faydayı dikkate alarak nasıl karar verip bu kararları nasıl gerekçelendirebileceğimize bakıyoruz.

## İçerik
- Etik tartımlar, hukuki sorular ve işin kendi gereksinimleri arasındaki fark.
- Yapay zekâ kullanımından kimlerin etkilendiği ve hangi sonuçların araştırılması gerektiği.
- Gizlilik, sorumluluk, insan kontrolü ve hataları fark edip ele alabilme imkânı.
- Hukuki soruları değerlendirmek için hangi dayanağın gerektiği ve nelerin daha fazla araştırılması gerektiği.
- Yapay zekânın ne zaman kullanılması, sınırlanması ya da kaçınılması gerektiğini gerekçelendirmek.
- Öğrendiklerimizi kendi ve ortak çalışma şekillerimize nasıl çevirebileceğimiz.

## Öğrenme hedefleri
Analiz ve gerekçeli tutumlar yoluyla şu hedefleri çalışıyoruz:

- Yazılım geliştirmede yapay zekânın faydalarını ve sınırlarını anlatabilmek
- Yapay zekâ kullanırken temel güvenlik ve veri koruma konularını anlatabilmek
- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirmek
- Projelerde yapay zekânın güvenli ve sorumlu kullanımının sorumluluğunu almak
- Yapay zekâya entegre bir çalışma hayatında geliştirici rolü değiştikçe kendi çalışma şeklini düşünüp uyarlamak
- Kurumda yapay zekâ kullanımının sürekli öğrenmesini ve iyileştirilmesini yürütmek

## Hazırlık
Haftanın girişini oku ve risk ya da kalite haftasından bir akıl yürütmeye geri dön. Kararın kimi etkilediğini ve hangi soruların hâlâ açık olduğunu düşün.

## Sonraki adım
Haftanın "responsible AI" (sorumlu yapay zekâ) çalışmasına sorumluluk ya da tartımlar hakkında bir soru getir. Ek bilginin tutumunu nasıl değiştirebileceğini düşün.

---
## Ek dosya: grupp-1-extrapasset.md
Grup 1. Ekstra vardiyayı kim alır?

Bir vardiya boşaldığında mağazanın vardiya sorumlusu saatlik çalışanlara SMS atar. Cevaplar "evet", "dörtten sonra olur" ya da "cuma günü bana sor" olabilir. Bazen sabahın yarısı, çalışabilecek birini bulmakla geçer.

Mağaza, bir ajanın önceki cevapları ve haftanın müsaitlik listesini okumasını, ilk teklifi kimin alacağını seçmesini ve bir SMS göndermesini istiyor. Amaç, birinin evet demesine kadar geçen süreyi kısaltmak. Vardiya sorumlusu rolü çalışanlar arasında dönüşümlü. Rolü olan kişi listeyi güncelleyebilir ve kendisi de ekstra vardiya alabilir.

## Görev

Öneri için bir risk analizi yap. Neyin ters gidebileceğini ve kimin etkilendiğini anlat. Hangi risklerin sence daha ağır bastığını ve nedenini tartış.

---
## Ek dosya: grupp-2-fakturan.md
Grup 2. Fatura duraklatılmalı mı?

Bir muhasebe birimi birkaç kez aynı teslimat için hem faturayı hem de hatırlatmayı ödedi. Muhasebe sistemi, tedarikçi ve fatura numarası aynıysa zaten uyarı veriyor.

Birim, bir yapay zekâ ajanının ayrıca fatura metnini, tutarı ve teslimat tarihini de okumasını istiyor. İki belge aynı teslimata ait görünüyorsa ajan sonraki ödemeyi duraklatacak. Bir muhasebeci her cuma duraklatılan ödemeleri gözden geçirip hangilerinin geçirileceğine karar veriyor.

Tedarikçilerden biri haftada bir ziyaret yapan bir temizlik şirketi. Faturaların teslimat tarihleri farklı, ama açıklama ve tutar aynı.

## Görev

Öneri için bir risk analizi yap. Neyin ters gidebileceğini ve kimin etkilendiğini anlat. Hangi risklerin sence daha ağır bastığını ve nedenini tartış.

---
## Ek dosya: grupp-3-motesuppgiften.md
Grup 3. Görevi kim üstlendi?

Bir proje ekibi, bir görevin ortada kaldığını çoğu zaman ancak bir sonraki haftalık toplantıda fark ediyor. Ekip, bir ajanın toplantı dökümünü okuyup görevleri doğrudan proje tahtasına eklemesini istiyor. Her göreve bir sorumlu ve görevin neden oluşturulduğunu gösteren kısa bir alıntı ekleniyor.

Bir iç toplantıda bir iş arkadaşı şöyle diyor: "Perşembe test etmek için zaman var mı diye Kim’e sorabilirim." Sonra konuşma başka yöne gidiyor. Bazen ekip, birinin neden yükünün hafifletilmesi gerektiğini de konuşuyor. Toplantı dökümünü yalnızca iç ekip okuyabiliyor. Proje tahtasını dışarıdan tutulan danışmanlar da kullanıyor.

## Görev

Öneri için bir risk analizi yap. Neyin ters gidebileceğini ve kimin etkilendiğini anlat. Hangi risklerin sence daha ağır bastığını ve nedenini tartış.

---
## Ek dosya: grupp-4-foreningsbidragen.md
Grup 4. Hangi dernekler faaliyet desteği alır?

Bir belediyeye hem yeni derneklerden hem de daha önce destek almış derneklerden faaliyet desteği başvuruları geliyor. Para herkese yetmiyor. Belediye, bir yapay zekâ ajanının bu yılın başvurularını okuyup desteklerin nasıl dağıtılacağını önermesini istiyor. Belediyenin genelde neye değer verdiğine örnek olarak ajana önceki yıllarda onaylanan başvurular veriliyor.

Görevliler (handläggare) tüm başvuran derneklerin bütçelerine ve katılımcı listelerine erişebiliyor. Ajanın önerisini inceliyor ve öneri karara gitmeden önce önerilen tutarları değiştirebiliyor. İncelemeye katılan görevlilerden biri, bu yıl destek için başvuran bir derneğin yönetim kurulunda oturuyor.

## Görev

Öneri için bir risk analizi yap. Neyin ters gidebileceğini ve kimin etkilendiğini anlat. Hangi risklerin sence daha ağır bastığını ve nedenini tartış.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=c478955c-911a-4355-ada0-8a337a384db6`},{tip:`metin`,baslik:`Disco · Modul 11 – Responsible AI: ansvarsfull AI-användning / Modül 11 – Responsible AI: sorumlu yapay zekâ kullanımı`,sv:`Modul 11 – Responsible AI: ansvarsfull AI-användning

Vi fortsätter veckans arbete med etik, juridik och bedömning av AI-användning. Vi använder responsible AI för att undersöka hur ansvar kan omsättas i utvecklingsbeslut och i det dagliga arbetet.

## Innehåll
- Att väga nyttan av AI mot risker och konsekvenser för dem som berörs.
- Att ta ställning till när AI bör användas, begränsas eller undvikas.
- Mänsklig kontroll, ansvar för beslut och uppföljning av hur AI används.

## Lärandemål
Vi tränar följande mål genom analys och fortsatt tillämpning:

- Bedöma när AI skapar värde och när mänsklig kontroll krävs
- Ta ansvar för säker och ansvarsfull användning av AI i projekt
- Reflektera över och anpassa sitt arbetssätt i takt med att utvecklarrollen förändras i ett AI-integrerat arbetsliv
- Driva kontinuerligt lärande och förbättring av AI-användning i organisationen

## Förberedelse
Återbesök tisdagens genomgång och välj gärna en fråga där det finns flera möjliga avvägningar. Du behöver inte ha kommit fram till ett slutligt svar.

## Nästa steg
Fundera över om något perspektiv förändrar din bedömning och varför. Det går att reflektera live eller via inspelningen. Inför sista veckan samlar vi frågor och lärdomar från de tre temaveckorna.`,tr:`Modül 11 – Responsible AI: sorumlu yapay zekâ kullanımı

Haftanın etik, hukuk ve yapay zekâ kullanımını değerlendirme çalışmasına devam ediyoruz. Sorumluluğun geliştirme kararlarına ve günlük işe nasıl çevrilebileceğini incelemek için responsible AI kullanıyoruz.

## İçerik
- Yapay zekânın faydasını, etkilenenler için riskler ve sonuçlarla tartmak.
- Yapay zekânın ne zaman kullanılması, sınırlanması ya da kaçınılması gerektiği konusunda tutum almak.
- İnsan kontrolü, kararların sorumluluğu ve yapay zekânın nasıl kullanıldığının takibi.

## Öğrenme hedefleri
Analiz ve devam eden uygulama yoluyla şu hedefleri çalışıyoruz:

- Yapay zekânın ne zaman değer kattığını, ne zaman insan kontrolünün gerektiğini değerlendirmek
- Projelerde yapay zekânın güvenli ve sorumlu kullanımının sorumluluğunu almak
- Yapay zekâya entegre bir çalışma hayatında geliştirici rolü değiştikçe kendi çalışma şeklini düşünüp uyarlamak
- Kurumda yapay zekâ kullanımının sürekli öğrenmesini ve iyileştirilmesini yürütmek

## Hazırlık
Salı günkü anlatıma geri dön ve birden fazla olası tartımın olduğu bir soru seç. Henüz kesin bir cevaba varmış olman gerekmiyor.

## Sonraki adım
Herhangi bir bakış açısının değerlendirmeni değiştirip değiştirmediğini ve nedenini düşün. Canlı ya da kayıt üzerinden düşünebilirsin. Son hafta için üç tema haftasından soruları ve çıkarımları topluyoruz.`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=55ff0a19-f4f7-44bd-a042-d3944c48f9d8`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/ai-m11-etik-juridik-och-bedomning-av-ai-anvandning.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=c478955c-911a-4355-ada0-8a337a384db6`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m11-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=f1d170b5-d69e-4b90-8195-d67ee45ae8a3`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/ai-m11-responsible-ai-ansvarsfull-ai-anvandning.md`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview?u=55ff0a19-f4f7-44bd-a042-d3944c48f9d8`,tarih:`2026-12-03`}],eksik:!1},"cyber-valkommen":{icerik:[{tip:`metin`,baslik:`Disco · Välkommen – Välkommen till Technigo! / Hoş geldin – Technigo’ya hoş geldin!`,sv:`Välkommen – Välkommen till Technigo!
Links on page: Google Calendar embed (course calendar), Inspelningar collection

Hej 👋

Vi är väldigt glada att kunna välkomna dig till utbildningen Cybersäkerhet - Bygg säkra digitala lösningar men även till Disco. Detta kommer bli din utbildningssida där du kan hitta all information, kursmaterial, uppgifter och inspelningar. Här kan du också kommunicera med dina klasskamrater och hitta kontaktuppgifter till Technigoteamet för support.

Glöm inte att synka din kalender med kalendern, då riskerar du inte att missa någon föreläsning. Skulle det ändå dyka upp något som gör att du missar en föreläsning, så hittar du den under inspelningar i menyn till vänster.

Bekanta dig med systemet och hör av dig till student@technigo.io om du har några frågor.

Med vänlig hälsning,
Matilda Brunemalm
Programansvarig`,tr:`Hoş geldin – Technigo’ya hoş geldin!

Sayfadaki bağlantılar: Google Takvim gömülü (kurs takvimi), Inspelningar (Kayıtlar) koleksiyonu

Merhaba 👋

Seni "Siber güvenlik – Güvenli dijital çözümler kur" eğitimine ve Disco’ya karşılamaktan çok mutluyuz. Burası senin eğitim sayfan olacak; tüm bilgileri, kurs materyalini, görevleri ve kayıtları burada bulabilirsin. Burada sınıf arkadaşlarınla da iletişim kurabilir ve destek için Technigo ekibinin iletişim bilgilerini bulabilirsin.

Takvimini kurs takvimiyle eşitlemeyi (senkronize etmeyi) unutma; böylece hiçbir dersi kaçırma riskin olmaz. Yine de bir dersi kaçırmana yol açan bir şey olursa, onu soldaki menüden Inspelningar (kayıtlar) bölümünde bulursun.

Sistemi tanı ve sorun olursa student@technigo.io adresine yaz.

Saygılarımla,
Matilda Brunemalm
Program sorumlusu`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=d8dcfeee-fd10-4cf2-a759-f6b9c6d0bb11`},{tip:`metin`,baslik:`Disco · Välkommen – Kursöversikt / Hoş geldin – Kurs genel bakışı`,sv:`Välkommen – Kursöversikt

Kursen är uppdelad i två delkurser som har olika längd;

**Vecka 1-8** (21 september - 15 november)
**Delkurs 1 –** AI-integrerad utvecklingsmetodik (20p)
Kursansvarig Elin Amberg

**Vecka 8-12** (16 november - 13 december)
**Delkurs 2 –** Kvalitet, säkerhet och riskhantering i AI-stödd utveckling (10p)Kursansvarig Emma De Silva

(Text as read from the page; this is the entire lesson body.)`,tr:`Hoş geldin – Kurs genel bakışı

Kurs, uzunlukları farklı iki alt kursa (delkurs) ayrılmış;

**Hafta 1–8** (21 Eylül – 15 Kasım)
**Alt kurs 1 –** Yapay zekâ entegre geliştirme yöntemi (20 puan)
Kurs sorumlusu Elin Amberg

**Hafta 8–12** (16 Kasım – 13 Aralık)
**Alt kurs 2 –** Yapay zekâ destekli geliştirmede kalite, güvenlik ve risk yönetimi (10 puan)
Kurs sorumlusu Emma De Silva

(Not: Metin sayfada okunduğu gibi; dersin tüm metni bu kadar. Dikkat: bu metin Disco’da Cyber kursunun Välkommen sayfasında duruyor ama içeriği AI Native kursunun alt kurslarını anlatıyor gibi görünüyor. Cyber’in kendi 3 alt kursu için Kursplan sayfalarına bak; o sayfalar henüz çekilmedi.)`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=309c0241-8367-45b4-88bd-a227995a2dae`},{tip:`metin`,baslik:`Disco · Välkommen – Slack Community Guidelines / Hoş geldin – Slack topluluk kuralları`,sv:`Välkommen – Slack Community Guidelines

## Kom igång
När du går med i vår arbetsyta får du ett välkomstmeddelande som listar våra öppna kanaler, så vi kommer inte gå igenom alla just nu. Kika runt och gå med i det som låter intressant för dig.

I Slack-välkomstmeddelandet får du också några att-göra-punkter, som att uppdatera din profilbild. Du gör detta genom att klicka på din profilbild → profil → redigera profil och sedan → ladda upp foto. Ditt namn kommer genereras från din mejladress, så om du har en mejladress som inte är ditt namn är det en bra idé att ändra namnet här. Ett tips är också att lägga till vilken klass du går i för att lättare kunna koppla ihop dig med rätt personer.

## Tips, tricks och riktlinjer
När du är ny på Slack och ser ett meddelande du vill svara på, kan det vara lockande att skriva svaret som ett nytt inlägg. Detta gör snabbt kanalerna röriga, så kom ihåg att alltid klicka på "Reply in thread" för att svara.

En annan sak som kan kännas lockande är att notifiera alla med @channel. På Technigo använder vi @channel när vi har något viktigt att meddela alla. Innan du använder @channel, fundera på om det räcker med @here som bara notifierar de som är online just nu – eller om det till och med räcker att bara posta ett vanligt meddelande utan notifiering. Folk kommer troligen se det ändå 😄

Om du ser ett inlägg du vill spara kan du hålla muspekaren över det och klicka på Save. Då sparas inlägget i dina sparade objekt som bara du kan se längst upp till vänster. Om du klickar på de tre små prickarna på ett inlägg kan du även ställa in en påminnelse om inlägget, eller pinna det i kanalen. Att spara är alltså för dig själv, medan att pinna gäller för hela kanalen. Pinned items hittar du längst upp i kanalen.

## Formatering i Slack
Slack har olika formateringsalternativ. Om ditt meddelande är långt underlättar det för läsbarheten om du formaterar det rätt.

I verktygsfältet ovanför skrivytan kan du göra text fet, lägga in länkar osv. För att skapa kodsnuttar kan du klicka på knapparna för korta eller längre kodblock. Du kan också använda backticks: en enkel (\`) för korta kodsnuttar, och tre (\`\`\`) för längre. I verktygsfältet längst ner kan du ladda upp filer, och du kan även bara dra in en fil eller bild direkt i Slack-fönstret.

## Emojis och gifs 🎉
Du kan lägga till reaktioner på ett meddelande genom att hålla musen över det, klicka på Add reaction och välja en emoji. För att lägga till en emoji i ditt eget meddelande kan du klicka på emoji-ikonen i verktygsfältet, eller skriva kolon följt av emojins namn (t.ex. :wave: för 👋🏼).

För att posta en gif (kanske inte i de öppna kanalerna, men till exempel när du vill gratta en klasskompis eller ha lite kul i #random), skriv /giphy och ett sökord. Om du inte gillar första förslaget kan du klicka shuffle tills du hittar en du gillar.

Självklart gäller att hålla en god ton och alltid höra av dig till någon i Technigo-teamet om du ser något som inte känns rätt, eller om du undrar över något kring hur Slack används 💙. Vi ses där`,tr:`Hoş geldin – Slack topluluk kuralları

## Başlarken
Çalışma alanımıza katıldığında, açık kanallarımızı listeleyen bir hoş geldin mesajı alırsın; o yüzden hepsini şimdi tek tek geçmeyeceğiz. Etrafa bak ve ilgini çekenlere katıl.

Slack hoş geldin mesajında profil fotoğrafını güncellemek gibi birkaç yapılacak da var. Bunu profil fotoğrafına tıklayıp → profil → profili düzenle ve sonra → fotoğraf yükle diyerek yaparsın. Adın e-posta adresinden üretilir; e-posta adresin senin adın değilse adı burada değiştirmek iyi bir fikir. Hangi sınıfta olduğunu da eklemek, doğru kişilerle daha kolay bağ kurulması için iyi bir ipucu.

## İpuçları, püf noktaları ve kurallar
Slack’te yeniyken cevap vermek istediğin bir mesaj görünce cevabı yeni bir gönderi olarak yazmak cazip gelebilir. Bu, kanalları hızla dağınık hale getirir; o yüzden cevap vermek için her zaman "Reply in thread" (konuda yanıtla) düğmesine tıkla.

Cazip gelebilecek bir başka şey de @channel ile herkese bildirim göndermek. Technigo’da @channel’ı herkese duyuracak önemli bir şeyimiz olduğunda kullanırız. @channel kullanmadan önce, yalnızca şu an çevrimiçi olanlara bildirim giden @here’ın yetip yetmeyeceğini, hatta bildirimsiz normal bir mesaj yazmanın bile yetip yetmeyeceğini düşün. İnsanlar muhtemelen yine de görecek 😄

Saklamak istediğin bir gönderi görürsen üzerine gelip Save’e tıklayabilirsin. O zaman gönderi, sol üstte yalnızca senin görebildiğin kaydedilenlere eklenir. Bir gönderideki üç küçük noktaya tıklarsan o gönderi için hatırlatıcı kurabilir ya da gönderiyi kanalda sabitleyebilirsin (pin). Yani kaydetmek kendin içindir, sabitlemek ise tüm kanal için geçerlidir. Sabitlenenleri kanalın en üstünde bulursun.

## Slack’te biçimlendirme
Slack’in farklı biçimlendirme seçenekleri var. Mesajın uzunsa doğru biçimlendirmek okunabilirliği kolaylaştırır.

Yazma alanının üstündeki araç çubuğunda metni kalın yapabilir, bağlantı ekleyebilirsin vb. Kod parçacıkları oluşturmak için kısa ya da uzun kod bloğu düğmelerine tıklayabilirsin. Backtick de kullanabilirsin: kısa kod parçaları için bir tane (\`), uzun olanlar için üç tane (\`\`\`). En alttaki araç çubuğundan dosya yükleyebilirsin; bir dosyayı ya da resmi doğrudan Slack penceresine sürükleyip bırakabilirsin de.

## Emojiler ve gif’ler 🎉
Bir mesajın üzerine gelip Add reaction’a tıklayarak ve bir emoji seçerek tepki ekleyebilirsin. Kendi mesajına emoji eklemek için araç çubuğundaki emoji simgesine tıklayabilir ya da iki nokta üst üste ve emojinin adını yazabilirsin (örn. :wave: 👋🏼 için).

Bir gif göndermek için (belki açık kanallarda değil, ama örneğin bir sınıf arkadaşını tebrik ederken ya da #random’da eğlenirken) /giphy yaz ve bir arama sözcüğü ekle. İlk öneriyi beğenmezsen beğendiğini bulana kadar shuffle’a tıklayabilirsin.

Elbette iyi bir ton tutmak ve doğru gelmeyen bir şey görürsen ya da Slack’in nasıl kullanıldığı hakkında merak ettiğin bir şey olursa Technigo ekibinden birine her zaman ulaşmak geçerli 💙. Orada görüşürüz!`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=88b7491f-e4ec-4754-ab7e-35f0d22097b0`},{tip:`metin`,baslik:`Disco · Välkommen – Guide: FigJam / Hoş geldin – Rehber: FigJam`,sv:`Välkommen – Guide: FigJam
Video: YouTube embed https://www.youtube.com/embed/FxdoM1B7Wo8

I utbildningen kommer vi att använda Figma, och där också FigJam! Om detta är första gången du ska använda FigJams så är det bra om du kikar på denna videogenomgång.

[video: YouTube FxdoM1B7Wo8]

Vill du lära dig mer om hur du använder Figma? Kika då på deras videogenomgångar här: https://www.youtube.com/@Figma/playlists`,tr:`Hoş geldin – Rehber: FigJam

Video: YouTube gömülü video https://www.youtube.com/embed/FxdoM1B7Wo8

Eğitimde Figma’yı ve onun içinde FigJam’i de kullanacağız! FigJam’i ilk kez kullanacaksan bu video anlatımına göz atman iyi olur.

[video: YouTube FxdoM1B7Wo8]

Figma’yı nasıl kullanacağını daha çok öğrenmek ister misin? O zaman onların video anlatımlarına buradan bak: https://www.youtube.com/@Figma/playlists`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=d199d7a5-8395-49fc-955a-0f77c13d4d29`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-valkommen-guide-figjam.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=d199d7a5-8395-49fc-955a-0f77c13d4d29`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-valkommen-kursoversikt.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=309c0241-8367-45b4-88bd-a227995a2dae`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-valkommen-slack-community-guidelines.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=88b7491f-e4ec-4754-ab7e-35f0d22097b0`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-valkommen-valkommen-till-technigo.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=d8dcfeee-fd10-4cf2-a759-f6b9c6d0bb11`,tarih:`2026-12-03`}],videos:[{title:`Guide: FigJam`,src:`https://www.youtube.com/embed/FxdoM1B7Wo8?modestbranding=1`,kind:`youtube`}],eksik:!1,dropStub:!0},"cyber-v1":{icerik:[{tip:`metin`,baslik:`Disco · Cyber V1 – Vecka 1 · Introduktion och läromål / Cyber V1 – Hafta 1 · Giriş ve öğrenme hedefleri`,sv:`Cyber V1 – Vecka 1 · Introduktion och läromål

## Cybersäkerhet på agendan!
Digitaliseringen förändrar hur vi arbetar, kommunicerar och bygger produkter. Samtidigt ökar kraven på att digitala tjänster ska vara säkra, tillgängliga och motståndskraftiga. Cyberattacker, nya regelverk och ett växande beroende av digital infrastruktur gör att cybersäkerhet inte längre är en fråga enbart för säkerhetsspecialister.

Men vad innebär cybersäkerhet egentligen? Varför behöver utvecklare förstå hot, risker och säkerhetskrav? Och hur påverkar säkerhetskultur vår förmåga att bygga robusta digitala lösningar?

I den här kursen kommer vi att utforska hur teknik, människor och organisationer tillsammans påverkar cybersäkerheten. Vi kommer att titta på verkliga incidenter, diskutera aktuella hot och lära oss hur regelverk, riskhantering och säkerhetskultur hänger ihop.

## Läromål för veckan
✓ Säkerhetskultur och utvecklarens ansvar i organisationens säkerhetsarbete.
✓ Riskhantering i digitala lösningar och hur hotbilder påverkar säkerhetskrav.
✓ Bidra i och leda tekniskt inriktade incidentövningar.
✓ Reflektera över och förbättra egna och teamets säkerhetsbeteenden samt bidra till en säker utvecklingskultur.
✓ Delta i tekniskt inriktade incidentövningar och analysera hur sårbarheter kan upptäckas, hanteras och förebyggas.`,tr:`Cyber V1 – Hafta 1 · Giriş ve öğrenme hedefleri

## Gündemde siber güvenlik!
Dijitalleşme, nasıl çalıştığımızı, iletişim kurduğumuzu ve ürün yaptığımızı değiştiriyor. Aynı zamanda dijital hizmetlerin güvenli, erişilebilir ve dayanıklı olması yönündeki beklentiler artıyor. Siber saldırılar, yeni düzenlemeler ve dijital altyapıya artan bağımlılık, siber güvenliği artık yalnızca güvenlik uzmanlarının meselesi olmaktan çıkarıyor.

Peki siber güvenlik aslında ne demek? Geliştiriciler tehditleri, riskleri ve güvenlik gereksinimlerini neden anlamalı? Güvenlik kültürü, sağlam dijital çözümler kurma becerimizi nasıl etkiliyor?

Bu kursta teknolojinin, insanların ve kurumların birlikte siber güvenliği nasıl etkilediğini keşfedeceğiz. Gerçek olaylara bakacak, güncel tehditleri tartışacak ve düzenlemelerin, risk yönetiminin ve güvenlik kültürünün birbiriyle nasıl bağlantılı olduğunu öğreneceğiz.

## Haftanın öğrenme hedefleri
✓ Güvenlik kültürü ve geliştiricinin, kurumun güvenlik çalışmasındaki sorumluluğu.
✓ Dijital çözümlerde risk yönetimi ve tehdit tablosunun güvenlik gereksinimlerini nasıl etkilediği.
✓ Teknik odaklı olay (incident) tatbikatlarına katkıda bulunmak ve onları yönetmek.
✓ Kendi ve ekibinin güvenlik davranışları üzerine düşünüp onları iyileştirmek ve güvenli bir geliştirme kültürüne katkıda bulunmak.
✓ Teknik odaklı olay tatbikatlarına katılmak ve açıkların nasıl bulunabileceğini, ele alınabileceğini ve önlenebileceğini analiz etmek.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=d5f53fd2-ccc7-47cb-a7f3-4aa0dee19e5e`},{tip:`metin`,baslik:`Disco · Cyber V1 – Vecka 1 · Kursmaterial / Cyber V1 – Hafta 1 · Kurs materyali`,sv:`Cyber V1 – Vecka 1 · Kursmaterial

## 📚 Kursmaterial
### Bilagor
- Attacktyper och säkerhetskultur: Verizon Data Breach Investigations Report 2026 — https://cdn.disco.co/media/2026-dbir-data-breach-investigations-report_0a2f6c09-1d78-4ae5-9111-a5965046cf95.pdf
- Attacktyper och säkerhetskultur: Verizon Breach Impact Study 2026 — https://cdn.disco.co/media/2026-breach-impact-study-dbir_04be4e37-4371-46a3-aafa-41be54d05fbd.pdf

### Länkar
- Säkert distansarbete för dina kollegor - Nationellt Cybersäkerhetscenter — https://www.ncsc.se/sv/radgivning-och-stod/arbeta-systematiskt-med-informationssakerhet-och-cybersakerhet/informationssakerhet-for-sma-och-medelstora-organisationer/sakert-distansarbete-for-dina-medarbetare/`,tr:`Cyber V1 – Hafta 1 · Kurs materyali

## 📚 Kurs materyali
### Ekler (PDF’ler)
- Saldırı türleri ve güvenlik kültürü: Verizon Data Breach Investigations Report 2026 (Verizon veri ihlali araştırma raporu) — https://cdn.disco.co/media/2026-dbir-data-breach-investigations-report_0a2f6c09-1d78-4ae5-9111-a5965046cf95.pdf
- Saldırı türleri ve güvenlik kültürü: Verizon Breach Impact Study 2026 (ihlal etkisi çalışması) — https://cdn.disco.co/media/2026-breach-impact-study-dbir_04be4e37-4371-46a3-aafa-41be54d05fbd.pdf

### Bağlantılar
- Çalışma arkadaşların için güvenli uzaktan çalışma — Ulusal Siber Güvenlik Merkezi (İsveç NCSC) — https://www.ncsc.se/sv/radgivning-och-stod/arbeta-systematiskt-med-informationssakerhet-och-cybersakerhet/informationssakerhet-for-sma-och-medelstora-organisationer/sakert-distansarbete-for-dina-medarbetare/`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=1e95b5e7-19a4-460c-b521-1873a9f0051e`},{tip:`metin`,baslik:`Disco · Cyber V1 – Övningar att göra på egen hand / Cyber V1 – Kendi başına yapılacak alıştırmalar`,sv:`Cyber V1 – Övningar att göra på egen hand

Här finns tips på fördjupningsövningar att köra på egen hand, eller än roligare, tillsammans med andra kursare.

- 👾 Try Hack Me — Öva på cybersäkerhet med simulerade scenarion. https://tryhackme.com/
- 🤖 Lakera Agent Breaker — Testa att utnyttja AI agenter, välj bland flera olika agenter och uppdrag. https://play.lakera.ai/agent-breaker`,tr:`Cyber V1 – Kendi başına yapılacak alıştırmalar

Burada kendi başına ya da daha eğlencelisi, diğer kurs arkadaşlarınla birlikte yapabileceğin derinleştirme alıştırması ipuçları var.

- 👾 Try Hack Me — Simüle edilmiş senaryolarla siber güvenlik pratiği yap. https://tryhackme.com/
- 🤖 Lakera Agent Breaker — Yapay zekâ ajanlarını istismar etmeyi dene; birkaç farklı ajan ve görev arasından seç. https://play.lakera.ai/agent-breaker`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=3096c462-4eda-4419-83da-07c6c67eb2ce`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v01-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=d5f53fd2-ccc7-47cb-a7f3-4aa0dee19e5e`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v01-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=1e95b5e7-19a4-460c-b521-1873a9f0051e`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v01-ovningar-pa-egen-hand.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=3096c462-4eda-4419-83da-07c6c67eb2ce`,tarih:`2026-12-03`}],videos:[{title:`The CIA triad`,src:`https://cdn.disco.co/media/The_CIA_Triad_d01257be-2044-41a2-92a2-5bd9b0604c01.mp4`,kind:`mp4`},{title:`Why threats are increasing`,src:`https://cdn.disco.co/media/Why_threats_are_increasing_03_4e2a34f7-6ec5-4776-bf40-7ff3fef517a0.mp4`,kind:`mp4`},{title:`Who the attackers are`,src:`https://cdn.disco.co/media/Who_the_attackers_are_-_utan_jingle_662f4b0e-3b59-4060-a6d0-379d24487891.mp4`,kind:`mp4`},{title:`How attackers get in`,src:`https://cdn.disco.co/media/How_attackers_get_in_03_0ec270f3-c772-4d42-9c94-8fe91ff2516d.mp4`,kind:`mp4`},{title:`What we are protecting`,src:`https://cdn.disco.co/media/What_we_are_protecting_-_utan_jingle_0d5d2cf1-00b7-435d-8f85-f1e0599d57fe.mp4`,kind:`mp4`},{title:`Why regulations exist`,src:`https://cdn.disco.co/media/Why_regulations_exist_74e40acb-7f05-4721-8592-921fe0d3389f.mp4`,kind:`mp4`},{title:`Who is responsible?`,src:`https://cdn.disco.co/media/Who_is_responsible_26d34e22-e6c1-48c8-8e7a-97119797f2dc.mp4`,kind:`mp4`},{title:`Key regulations (5 dk)`,src:`https://cdn.disco.co/media/Key_regulations_-_utan_jingle_58c6adec-11cb-4a4a-bf69-bbeeaf47406d.mp4`,kind:`mp4`}],eksik:!1,dropStub:!0},"cyber-v2":{icerik:[{tip:`metin`,baslik:`Disco · Cyber V2 – Vecka 2 · Introduktion och läromål / Cyber V2 – Hafta 2 · Giriş ve öğrenme hedefleri`,sv:`Cyber V2 – Vecka 2 · Introduktion och läromål

## Regleringar och standarder, gäsp eller yes?
Regleringar och standarder kan tyckas byråkratiskt och tradigt vid första ögonkastet. Men för den som är insatt är de båda superkrafter med stor påverkan i våra arbetsliv (och liv). Faktum med att världen ser ut som den gör mycket på grund av överenskomna standarder, som t ex ett A4. Och det är regelverk som har bestämt att "normal" heltid är 40 timmarsvecka, dagtid mån-fre.

Cybersäkerhet är inte ett undantag, tvärtom är området både reglerat och standardiserat. Så hur kan vi inom säkerhet jobba med regelverk och standarder? Det kikar vi närmre på under tisdagens föreläsning.

Under torsdagen fortsätter vi med fokus på riskhantering och säkerhetskrav.

## Läromål för veckan
✓ Centrala regelverk och standarder som påverkar utvecklingsarbete (NIS2, CRA, ISO 27001, GDPR)
✓ Riskhantering i digitala lösningar och hur hotbilder påverkar säkerhetskrav.
✓ Omsätta regulatoriska krav i konkreta tekniska åtgärder (fördjupas i kommande delkurs Säker kodning)
✓ Identifiera och omsätta säkerhetskrav.`,tr:`Cyber V2 – Hafta 2 · Giriş ve öğrenme hedefleri

## Düzenlemeler ve standartlar: esneten mi, yoksa harika mı?
Düzenlemeler ve standartlar ilk bakışta bürokratik ve sıkıcı görünebilir. Ama işin içinde olanlar için ikisi de çalışma hayatımız (ve hayatımız) üzerinde büyük etkisi olan süper güçler. Dünyanın bu hâlde olmasının büyük bir nedeni, A4 kâğıdı gibi üzerinde anlaşılmış standartlardır. "Normal" tam zamanlı çalışmanın pazartesi–cuma, gündüz, haftada 40 saat olmasına karar veren de düzenlemelerdir.

Siber güvenlik bir istisna değil, tam tersine, alan hem düzenlenmiş hem standartlaştırılmış. Peki güvenlikte düzenlemelerle ve standartlarla nasıl çalışabiliriz? Salı günkü derste buna daha yakından bakıyoruz.

Perşembe günü risk yönetimi ve güvenlik gereksinimlerine odaklanarak devam ediyoruz.

## Haftanın öğrenme hedefleri
✓ Geliştirme çalışmasını etkileyen temel düzenlemeler ve standartlar (NIS2, CRA, ISO 27001, GDPR)
✓ Dijital çözümlerde risk yönetimi ve tehdit tablosunun güvenlik gereksinimlerini nasıl etkilediği.
✓ Düzenleyici gereksinimleri somut teknik önlemlere çevirmek (sonraki alt kurs "Säker kodning"de derinleştirilir).
✓ Güvenlik gereksinimlerini belirlemek ve uygulamaya çevirmek.`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=f92995bb-88b1-4263-9cc5-807d0862e0be`},{tip:`metin`,baslik:`Disco · Cyber V2 – Vecka 2 · Kursmaterial / Cyber V2 – Hafta 2 · Kurs materyali`,sv:`Cyber V2 – Vecka 2 · Kursmaterial

## 📚 Kursmaterial
### Bilagor
- ISO standard - Så kokar du pasta, ett exempel på hur en standard är uppbyggd och fungerar. — https://cdn.disco.co/media/ISO_standard_exempel_9179ad61-9e1b-49db-972f-d13487d4d69e.pdf
- SCF Secure Controls Framework — https://cdn.disco.co/media/secure-controls-framework-scf-2026-1_714cad10-1cff-454e-abc1-f5b46ef85b0a.xlsx

### Länkar
- 18 CIS Controls — https://www.cisecurity.org/controls/cis-controls-list
- EUR-LEX (EU baserade regelverk) (Sök på regelverket i sökrutan, avgränsa sedan sökningen till rättsakter) — https://eur-lex.europa.eu/homepage.html?locale=sv
- EUR-LEX GDPR fulltext (svenska) — https://eur-lex.europa.eu/legal-content/SV/TXT/HTML/?uri=CELEX:32016R0679
- Svensk författningssamling — https://svenskforfattningssamling.se/index.html
- IMY (Integritetsskyddsmyndigheten) — https://www.imy.se/
- Dataskydd — https://www.imy.se/verksamhet/dataskydd/
- Introduktion till dataskyddsförordningen — https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/introduktion-till-gdpr/
- Nationellt Cybersäkerhetscenter om NIS2 — https://www.ncsc.se/sv/radgivning-och-stod/cybersakerhetslagen-nis2/omfattas-verksamheten-av-cybersakerhetslagen/
- Nationellt Cybersäkerhetscenter om CRA — https://www.ncsc.se/sv/radgivning-och-stod/krav-och-regler-inom-informationssakerhet-och-cybersakerhet/cyberresiliensforordningen/`,tr:`Cyber V2 – Hafta 2 · Kurs materyali

## 📚 Kurs materyali
### Ekler
- ISO standardı – "Makarna nasıl pişirilir": bir standardın nasıl kurulduğunu ve işlediğini gösteren örnek — https://cdn.disco.co/media/ISO_standard_exempel_9179ad61-9e1b-49db-972f-d13487d4d69e.pdf
- SCF Secure Controls Framework (güvenlik kontrolleri çerçevesi, Excel tablosu) — https://cdn.disco.co/media/secure-controls-framework-scf-2026-1_714cad10-1cff-454e-abc1-f5b46ef85b0a.xlsx

### Bağlantılar
- 18 CIS Controls (18 CIS kontrolü) — https://www.cisecurity.org/controls/cis-controls-list
- EUR-LEX (AB kaynaklı düzenlemeler) (Arama kutusunda düzenlemeyi ara, sonra aramayı "rättsakter" (hukuki metinler) ile sınırla) — https://eur-lex.europa.eu/homepage.html?locale=sv
- EUR-LEX GDPR tam metni (İsveççe) — https://eur-lex.europa.eu/legal-content/SV/TXT/HTML/?uri=CELEX:32016R0679
- Svensk författningssamling (İsveç kanun ve yönetmelik derlemesi) — https://svenskforfattningssamling.se/index.html
- IMY (İsveç Gizlilik Koruma Kurumu) — https://www.imy.se/
- Veri koruma — https://www.imy.se/verksamhet/dataskydd/
- Veri koruma tüzüğüne (GDPR) giriş — https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/introduktion-till-gdpr/
- Ulusal Siber Güvenlik Merkezi: NIS2 hakkında — https://www.ncsc.se/sv/radgivning-och-stod/cybersakerhetslagen-nis2/omfattas-verksamheten-av-cybersakerhetslagen/
- Ulusal Siber Güvenlik Merkezi: CRA hakkında — https://www.ncsc.se/sv/radgivning-och-stod/krav-och-regler-inom-informationssakerhet-och-cybersakerhet/cyberresiliensforordningen/`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=321a49e0-aef2-4ac7-a0a4-ec241ec52201`},{tip:`metin`,baslik:`Disco · Cyber V2 – Övningar att göra tillsammans / Cyber V2 – Birlikte yapılacak alıştırmalar`,sv:`Cyber V2 – Övningar att göra tillsammans

♣️ OWASP Cornucopia — Öva på hotmodellering tillsammans med andra kursare med hjälp av kortspel. https://copi.owasp.org/`,tr:`Cyber V2 – Birlikte yapılacak alıştırmalar

♣️ OWASP Cornucopia — Kurs arkadaşlarınla birlikte, bir kart oyunuyla tehdit modellemesi (tehditleri önceden düşünme) pratiği yap. https://copi.owasp.org/`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=aa9f034d-bcc4-4caa-8e49-d1140fdea8ed`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v02-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=f92995bb-88b1-4263-9cc5-807d0862e0be`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v02-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=321a49e0-aef2-4ac7-a0a4-ec241ec52201`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v02-ovningar-tillsammans.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=aa9f034d-bcc4-4caa-8e49-d1140fdea8ed`,tarih:`2026-12-03`}],eksik:!0,eksikNot:`Metin tamam (giriş, materyal, ortak alıştırmalar). Eksik: V2 videoları Disco’dan çekilmedi.`,dropStub:!0},"cyber-v3":{icerik:[{tip:`metin`,baslik:`Disco · Cyber V3 – Vecka 3 · Introduktion och läromål / Cyber V3 – Hafta 3 · Giriş ve öğrenme hedefleri`,sv:`Cyber V3 – Vecka 3 · Introduktion och läromål

## Hygien och vanor utifrån ett säkerhetsperspektiv
Vad är bra att göra, och vad måste vi göra? Vad behöver vi repetera för att det ska anses som "säkert", och vad gör vi reaktivt för att hantera en incident?

Den här veckan tittar vi på tisdagen närmre på cyberhygien och säkerhetsvanor.

Under torsdagen fortsätter vi med fokus på incidenthantering och rapportering.

## Läromål för veckan
✓ Incidenthantering och krav på rapportering enligt gällande lagstiftning
✓ Säkerhetskultur och utvecklarens ansvar i organisationens säkerhetsarbete
✓ Bidra i och leda tekniskt inriktade incidentövningar
✓ Reflektera över och förbättra egna och teamets säkerhetsbeteenden samt bidra till en säker utvecklingskultur
✓ Delta i tekniskt inriktade incidentövningar och analysera hur sårbarheter kan upptäckas, hanteras och förebyggas (fördjupas i kommande delkurs Säker kodning)`,tr:`Cyber V3 – Hafta 3 · Giriş ve öğrenme hedefleri

## Güvenlik açısından hijyen ve alışkanlıklar
Yapması iyi olan nedir, yapmak zorunda olduğumuz nedir? Bir şeyin "güvenli" sayılması için neyi tekrar etmemiz gerekir ve bir olayı (incident) ele almak için tepkisel olarak ne yaparız?

Bu hafta salı günü siber hijyene ve güvenlik alışkanlıklarına daha yakından bakıyoruz.

Perşembe günü olay yönetimi ve raporlamaya odaklanarak devam ediyoruz.

## Haftanın öğrenme hedefleri
✓ Olay yönetimi ve yürürlükteki mevzuata göre raporlama yükümlülükleri
✓ Güvenlik kültürü ve geliştiricinin, kurumun güvenlik çalışmasındaki sorumluluğu
✓ Teknik odaklı olay tatbikatlarına katkıda bulunmak ve onları yönetmek
✓ Kendi ve ekibinin güvenlik davranışları üzerine düşünüp onları iyileştirmek ve güvenli bir geliştirme kültürüne katkıda bulunmak
✓ Teknik odaklı olay tatbikatlarına katılmak ve açıkların nasıl bulunabileceğini, ele alınabileceğini ve önlenebileceğini analiz etmek (sonraki alt kurs "Säker kodning"de derinleştirilir)`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=e8adaffc-c90f-4f36-917c-68049c0b73ae`},{tip:`metin`,baslik:`Disco · Cyber V3 – Vecka 3 · Kursmaterial / Cyber V3 – Hafta 3 · Kurs materyali`,sv:`Cyber V3 – Vecka 3 · Kursmaterial

## 📚 Kursmaterial
### Bilagor
- Dev-Stories: Utvecklare delar med sig av incidenter de stött på, hur de upptäckte dem och hur de hanterade dem. — https://cdn.disco.co/media/Dev-stories-disco_bcb846a1-c05f-419a-b50c-62f434fa802e.pdf

### Länkar
- Nationellt cybersäkerhetscenter om incidenthantering och incidentrapportering — https://www.ncsc.se/sv/radgivning-och-stod/hantera-och-rapportera-it-incidenter-och-cyberangrepp/
- Ethics guidelines for trustworthy AI — https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai

Frivillig fördjupning om PETs:
- https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/privacy-enhancing-technologies/
- https://www.gov.uk/data-ethics-guidance/privacy-enhancing-technologies-adoption-guide
- https://www.oecd.org/en/topics/sub-issues/privacy-enhancing-technologies.html
- https://fpf.org/resource/comparison-of-privacy-enhancing-technologies-pets/
- https://www.nist.gov/blogs/cybersecurity-insights/privacy-preserving-federated-learning-future-collaboration-and
- https://rtau.blog.gov.uk/`,tr:`Cyber V3 – Hafta 3 · Kurs materyali

## 📚 Kurs materyali
### Ekler
- Dev-Stories: Geliştiricilerin karşılaştıkları olayları, nasıl fark ettiklerini ve nasıl ele aldıklarını paylaştığı hikâyeler. — https://cdn.disco.co/media/Dev-stories-disco_bcb846a1-c05f-419a-b50c-62f434fa802e.pdf

### Bağlantılar
- Ulusal Siber Güvenlik Merkezi: olay yönetimi ve olay raporlama — https://www.ncsc.se/sv/radgivning-och-stod/hantera-och-rapportera-it-incidenter-och-cyberangrepp/
- Ethics guidelines for trustworthy AI (Güvenilir yapay zekâ için etik kurallar) — https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai

İsteğe bağlı derinleşme, PET’ler (Privacy-Enhancing Technologies = gizliliği artıran teknolojiler):
- https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/privacy-enhancing-technologies/
- https://www.gov.uk/data-ethics-guidance/privacy-enhancing-technologies-adoption-guide
- https://www.oecd.org/en/topics/sub-issues/privacy-enhancing-technologies.html
- https://fpf.org/resource/comparison-of-privacy-enhancing-technologies-pets/
- https://www.nist.gov/blogs/cybersecurity-insights/privacy-preserving-federated-learning-future-collaboration-and
- https://rtau.blog.gov.uk/`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=14ef4f59-ae4d-4ea6-926a-a6c36542f360`},{tip:`metin`,baslik:`Disco · Cyber V3 – Multi-Factor Authentication (MFA) / Cyber V3 – Çok faktörlü kimlik doğrulama (MFA)`,sv:`Cyber V3 – Multi-Factor Authentication (MFA)

with Moa Rudsäter (video 3 min)
Video: Disco-native (mux-player) https://cdn.disco.co/media/Multi-Factor_Authentication__MFA__a7e7be3b-4525-4448-a444-882c019701b7.mp4
(No further text on the page.)`,tr:`Cyber V3 – Çok faktörlü kimlik doğrulama (MFA)

Moa Rudsäter ile (3 dakikalık video)
Video: Disco’nun kendi oynatıcısı (mux-player) https://cdn.disco.co/media/Multi-Factor_Authentication__MFA__a7e7be3b-4525-4448-a444-882c019701b7.mp4
(Sayfada başka metin yok.)`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=f9903b27-51f7-4059-bed9-700eb4cf4508`},{tip:`metin`,baslik:`Disco · Cyber V3 – Övningar att göra på egen hand / Cyber V3 – Kendi başına yapılacak alıştırmalar`,sv:`Cyber V3 – Övningar att göra på egen hand

Här finns fördjupningsövningar att köra på egen hand, eller än roligare, tillsammans med andra kursare.

- 🎣 Google Phising Quiz — Nätfiske eller legit mail? Öva i Googles visuella quiz. https://phishingquiz.withgoogle.com/
- 📦 Exercise in a box — Kunskpasbaserade företagsövningar kring cybersäkerhet framtagna av brittiska staten. För dig som vill djupdyka inom säkerhetskultur. Övningarna är gruppbaserade, men går också fint att läsa in på egen hand. https://www.ncsc.gov.uk/section/exercise-in-a-box/overview`,tr:`Cyber V3 – Kendi başına yapılacak alıştırmalar

Burada kendi başına ya da daha eğlencelisi, diğer kurs arkadaşlarınla birlikte yapabileceğin derinleştirme alıştırmaları var.

- 🎣 Google Phishing Quiz — Oltalama (phishing) mi, gerçek e-posta mı? Google’ın görsel quizinde pratik yap. https://phishingquiz.withgoogle.com/
- 📦 Exercise in a box — İngiliz devletinin hazırladığı, bilgiye dayalı, şirketler için siber güvenlik alıştırmaları. Güvenlik kültüründe derine dalmak isteyenler için. Alıştırmalar grup temelli ama tek başına okuyarak da iyi çalışır. https://www.ncsc.gov.uk/section/exercise-in-a-box/overview`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=9537b43d-7d05-4d75-bf2d-e64d3fc057d8`},{tip:`metin`,baslik:`Disco · Cyber V3 – Boka en 1:1 med Matilda (kurskoordinator) / Cyber V3 – Matilda (kurs koordinatörü) ile 1:1 görüşme ayarla`,sv:`Cyber V3 – Boka en 1:1 med Matilda (kurskoordinator)

💌 Nu när vi är ett par veckor in på kursen vill jag gärna träffa var och en av er i ett kort 1:1-samtal på 15 minuter. Inget som behöver förberedas - det är mer en chans för mig att höra hur det går och för er att ta upp sådant som kan vara lättare att prata om på tu man hand.

Boka en tid som passar här. (https://calendar.app.google/PQhobzGr455V6ovJ9)

Ser fram emot att prata med er! ✨`,tr:`Cyber V3 – Matilda (kurs koordinatörü) ile 1:1 görüşme ayarla

💌 Kursa birkaç hafta geçtiğine göre, her biriniz ile 15 dakikalık kısa bir 1:1 görüşme yapmak istiyorum. Hazırlanman gereken bir şey yok; benim için nasıl gittiğini duyma, senin için de baş başa konuşması daha kolay olabilecek şeyleri açma fırsatı.

Sana uyan bir saati buradan ayarla. (https://calendar.app.google/PQhobzGr455V6ovJ9)

Sizinle konuşmayı dört gözle bekliyorum! ✨`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=7f8876ee-7e13-4b2c-a98c-e02be7444940`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v03-boka-1-1-med-matilda.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=7f8876ee-7e13-4b2c-a98c-e02be7444940`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v03-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=e8adaffc-c90f-4f36-917c-68049c0b73ae`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v03-kursmaterial.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=14ef4f59-ae4d-4ea6-926a-a6c36542f360`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v03-multi-factor-authentication-mfa.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=f9903b27-51f7-4059-bed9-700eb4cf4508`,tarih:`2026-12-03`},{tur:`disco`,yol:`/workspace/disco/cyber-v03-ovningar-pa-egen-hand.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=9537b43d-7d05-4d75-bf2d-e64d3fc057d8`,tarih:`2026-12-03`}],videos:[{title:`Why culture matters (2 dk)`,src:`https://cdn.disco.co/media/Why_culture_matters_-_utan_jingle_5ac6466d-c0e6-4bed-ac18-747c1d2ec1dc.mp4`,kind:`mp4`},{title:`Digital hygiene habits (5 dk)`,src:`https://cdn.disco.co/media/Digital_Hygien_Habits_uppdaterad_9_juni_d23e75e8-7a96-4d75-b100-adbc7561da4d.mp4`,kind:`mp4`},{title:`Phishing and social engineering (4 dk)`,src:`https://cdn.disco.co/media/Phishing_and_social_engineering_-_utan_jingle_43416d03-1558-4ccd-a2c9-a6d894f4fe02.mp4`,kind:`mp4`},{title:`Being intentionally curious (3 dk)`,src:`https://cdn.disco.co/media/Detect_Phishing_-_utan_jingle_3e62fdb7-e47f-4bb8-a4ef-746f87fecee5.mp4`,kind:`mp4`},{title:`Breaking in using passwords (5 dk)`,src:`https://cdn.disco.co/media/Breaking_in_using_passwords_-_utan_jingle_f00c396c-2071-4a05-8cd1-44bb56238a7c.mp4`,kind:`mp4`},{title:`Password best practices (3 dk)`,src:`https://cdn.disco.co/media/Password_best_practices_s_-_utan_jingle_f890bdd4-714c-48e0-9f62-56a3e1ffddcb.mp4`,kind:`mp4`},{title:`Multi-Factor Authentication (MFA)`,src:`https://cdn.disco.co/media/Multi-Factor_Authentication__MFA__a7e7be3b-4525-4448-a444-882c019701b7.mp4`,kind:`mp4`},{title:`Respond to a security incident (7 dk)`,src:`https://cdn.disco.co/media/Respond_to_security_incidents_02_e7a52f2b-e261-4070-a683-5ced47168f16.mp4`,kind:`mp4`},{title:`Incident response process (9 dk)`,src:`https://cdn.disco.co/media/Incident_response_process_-_utan_jingle_52d867e6-e09f-40a0-8a73-5799c47548bc.mp4`,kind:`mp4`}],eksik:!1,dropStub:!0},"cyber-v4":{icerik:[{tip:`metin`,baslik:`Disco · Cyber V4 – Vecka 4 · Introduktion och läromål / Cyber V4 – Hafta 4 · Giriş ve öğrenme hedefleri`,sv:`Cyber V4 – Vecka 4 · Introduktion och läromål

## Nu knyter vi ihop säcken
Tisdag viger vi åt att räta ut frågetecken med dedikerad handledning av grupparbetet och eventuell repetition av tidigare kursmoment.

På torsdag avslutar vi delkursen med la grande finale, presentation av grupparbetet.

(Other V4 items, not read: ASSIGNMENT "Inlämning gruppuppgift - Grundläggande cybersäkerhet och …" and SURVEY "Utvärdering delkurs 1" — submission/survey items, deliberately not opened.)`,tr:`Cyber V4 – Hafta 4 · Giriş ve öğrenme hedefleri

## Şimdi işi toparlıyoruz
Salı gününü, grup çalışması için ayrılmış mentorlukla (handledning) soru işaretlerini gidermeye ve gerekirse önceki kurs konularını tekrar etmeye ayırıyoruz.

Perşembe günü alt kursu "la grande finale" ile bitiriyoruz: grup çalışmasının sunumu.

(Not: V4’teki diğer öğeler okunmadı: ÖDEV "Inlämning gruppuppgift – Grundläggande cybersäkerhet och …" ve ANKET "Utvärdering delkurs 1". Bunlar teslim/anket öğeleri; bilerek açılmadı.)`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=3481dfaa-a0a9-4f8a-91d3-5bb091f69cbd`}],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/cyber-v04-introduktion-och-laromal.md`,url:`https://technigo.disco.co/p/fall-2026-cybersakerhet---bygg-sakra-digitala-losningar/curriculum/overview?u=3481dfaa-a0a9-4f8a-91d3-5bb091f69cbd`,tarih:`2026-12-03`}],eksik:!0,eksikNot:`Yalnızca giriş/öğrenme hedefleri çekildi. Eksik: V4’ün diğer sayfaları ve videoları.`,dropStub:!0},"ai-m1":{icerik:[],kaynaklar:[],videos:[{title:`Why AI Fails`,src:`https://cdn.disco.co/media/Opening_Cut_b4b06c95-9963-4c38-ba60-6679d9bbf770.mp4`,kind:`mp4`},{title:`Weak Prompt vs. Strong Prompt`,src:`https://cdn.disco.co/media/VIDEO_2_WEAK_VS_STRONG_PROMPT_FINAL_2_8fc2fb9d-3f34-4818-b439-989cb16c086b.mp4`,kind:`mp4`}],eksik:!0,eksikNot:`2 video eklendi (Why AI Fails; Weak vs Strong Prompt). Eksik: ders metni ve ödev yönergeleri.`,dropStub:!0}},zr=[`Modül / Module (haritadan)`,`İçerik maddeleri / Innehåll (curriculum-map)`];function Br(e){let t=Rr[e.id];if(!t)return e;let n=t.dropStub?(e.icerik??[]).filter(e=>!zr.includes(e.baslik??``)):e.icerik??[];return{...e,icerik:[...t.icerik,...n],kaynaklar:[...e.kaynaklar??[],...t.kaynaklar],videos:t.videos?[...t.videos,...e.videos??[]]:e.videos,gorevler:t.gorevDurum?(e.gorevler??[]).map(e=>/Mina/i.test(e.ad)?{...e,tarih:`2026-12-13`,durum:t.gorevDurum}:e):e.gorevler,eksik:t.eksik??!1,eksikNot:t.eksik?t.eksikNot:void 0}}var Vr=[{id:`cyber-valkommen`,kurs:`cyber`,sira:0,baslik:`Hoş geldin`,baslikOrijinal:`Välkommen`,ozet:`Disco’daki Välkommen (Hoş geldin) modülü. Tam metin henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Välkommen`,donem:`Kurs girişi`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Modulen Välkommen på Disco. Fullständig text är inte hämtad ännu.`,tr:`Disco’daki Välkommen (Hoş geldin) modülü. Tam metin henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-valkommen).`},{id:`cyber-v1`,kurs:`cyber`,sira:1,baslik:`Disco V1 — Temel siber güvenlik ve güvenlik kültürü`,baslikOrijinal:`Vecka 1 — Grundläggande cybersäkerhet och säkerhetskultur`,ozet:`Delkurs 1’in parçası. Videolar müfredat haritasına göre (3 Ara 2026).`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Delkurs 1 grubu: V1–V4. Sunumlar 15 Eki 2026’da yapıldı (Slack, Matilda).`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Vecka 1 — Grundläggande cybersäkerhet och säkerhetskultur`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Del av Delkurs 1. Videor enligt curriculum-map (2026-12-03).`,tr:`Delkurs 1’in parçası. Videolar müfredat haritasına göre (3 Ara 2026).`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- CIA triad
- Threats
- Attackers
- How attackers get in
- What we protect
- Regulations
- Responsibility
- Key regulations`,tr:`- CIA üçlüsü (gizlilik, bütünlük, erişilebilirlik)
- Tehditler
- Saldırganlar
- Saldırganlar nasıl içeri girer
- Neyi koruyoruz
- Düzenlemeler
- Sorumluluk
- Temel düzenlemeler`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-v1).`},{id:`cyber-v2`,kurs:`cyber`,sira:2,baslik:`Disco V2 — Temel siber güvenlik ve güvenlik kültürü`,baslikOrijinal:`Vecka 2 — Grundläggande cybersäkerhet och säkerhetskultur`,ozet:`Hafta 2, V1–4 Temel siber güvenlik ve güvenlik kültürü grubuna dahildir. V2 için ayrı video veya ders başlıkları 3 Aralık 2026 müfredat haritasında yoktu.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`TODO: kaynak yok — V2 madde listesi Disco’dan henüz ayrıntılanmadı.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Vecka 2 — Grundläggande cybersäkerhet och säkerhetskultur`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Vecka 2 ingår i V1–4 Grundläggande cybersäkerhet och säkerhetskultur. Enskilda video- eller lektionstitlar för V2 fanns inte i curriculum-map den 3 december 2026.`,tr:`Hafta 2, V1–4 Temel siber güvenlik ve güvenlik kültürü grubuna dahildir. V2 için ayrı video veya ders başlıkları 3 Aralık 2026 müfredat haritasında yoktu.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-v2).`},{id:`cyber-v3`,kurs:`cyber`,sira:3,baslik:`Disco V3 — Temel siber güvenlik ve güvenlik kültürü`,baslikOrijinal:`Vecka 3 — Grundläggande cybersäkerhet och säkerhetskultur`,ozet:`Delkurs 1’in parçası. Videolar müfredat haritasına göre (3 Ara 2026).`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Vecka 3 — Grundläggande cybersäkerhet och säkerhetskultur`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Del av Delkurs 1. Videor enligt curriculum-map (2026-12-03).`,tr:`Delkurs 1’in parçası. Videolar müfredat haritasına göre (3 Ara 2026).`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Culture
- Digital hygiene
- Phishing
- Curiosity
- Passwords
- Best practices
- MFA
- Incident response`,tr:`- Kültür
- Dijital hijyen
- Oltalama (phishing)
- Merak
- Parolalar
- İyi uygulamalar
- Çok faktörlü kimlik doğrulama (MFA)
- Olay müdahalesi`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-v3).`},{id:`cyber-v4`,kurs:`cyber`,sira:4,baslik:`Disco V4 — Grup ödevi teslimi`,baslikOrijinal:`Vecka 4 — Inlämning gruppuppgift`,ozet:`Grup ödevi teslimi. Sunumlar 15 Ekim 2026’da yapıldı (Slack, Matilda Brunemalm). Delkurs 1 notları 22 Ekim 2026’da Disco’ya işlendi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Bitiş ve diploma bilgisi Kursplan metninde; o sayfa henüz çekilmedi.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Vecka 4 — Inlämning gruppuppgift`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Inlämning av gruppuppgiften. Presentationer hölls den 15 oktober 2026 (Slack, Matilda Brunemalm). Betyg för delkurs 1 registrerades på Disco den 22 oktober 2026.`,tr:`Grup ödevi teslimi. Sunumlar 15 Ekim 2026’da yapıldı (Slack, Matilda Brunemalm). Delkurs 1 notları 22 Ekim 2026’da Disco’ya işlendi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Inlämning gruppuppgift`,tr:`- Grup ödevi teslimi`}],gorevler:[{ad:`Inlämning gruppuppgift / Grup ödevi teslimi`,tarih:`2026-10-15`,teslim:`disco`,durum:`Sunum 15 Eki 2026; notlar 22 Eki Disco’da (Slack)`}],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-v4).`},{id:`cyber-v5`,kurs:`cyber`,sira:5,baslik:`Disco V5 — Güvenli kodlama: giriş ve yetki kontrolü`,baslikOrijinal:`Vecka 5 — Säker kodning: Introduktion och behörighetskontroll`,ozet:`Kimlik doğrulama ile yetkilendirmeyi ayırt et; belirli bir nesneyi kimin okuyabileceğini sunucu tarafında kontrol et.`,hedefler:[`Autentisering (kimlik) ≠ auktorisering (yetki)`,`Sunucu tarafı sahiplik / rol kontrolü yazabilmek`,`403 ile 404 seçimini gerekçelendirmek`],adimlar:[`SecureHub’ı README’ye göre başlat, Alice olarak giriş yap.`,`Faturalara git, bir faturayı aç.`,`URL’deki nesne ID’sini değiştirip ne olduğunu gözlemle.`,`Route ve repository kodunu oku; user / support / admin için erişim kuralını yaz.`,`Kuralı sunucu koduna uygula — UI’da gizlenen şey güvenlik sayılmaz.`,`İzinli ve reddedilen erişim için test ekle veya güncelle.`],sonuc:[`Küçük bir kod değişikliği`,`Regresyon testi`,`Yetki kararının nerede verildiğinin kısa açıklaması`,`403 vs 404 seçiminin gerekçesi`],sinavBagi:[`A`],labId:`lab-1`,notlar:[`Disco haftası V5 = SecureHub lab 1 (“Vecka 1 — Åtkomstkontroll”). Lab dosyasındaki “Vecka 1” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Lab teslim edilmez; sınav provasıdır.`,`Sınav alanı A: fatura export yetkisi.`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-01-access-control.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 5 — Säker kodning: Introduktion och behörighetskontroll`,donem:`Delkurs 2 — Säker kodning · Disco V5 · Lab 1`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna skilja på autentisering och auktorisering och genomföra en server-side kontroll av vem som får läsa ett specifikt objekt.`,tr:`Kimlik doğrulama ile yetkilendirmeyi ayırt edebilmeli ve belirli bir nesneyi kimin okuyabileceğine dair sunucu tarafı bir kontrol uygulayabilmelisin.`},{tip:`metin`,baslik:`Övning / Alıştırma`,sv:`1. Starta SecureHub enligt README och logga in som Alice.
2. Följ länkarna till fakturor och öppna en faktura.
3. Ändra objektets ID i URL:en och observera vad som händer.
4. Läs route- och repositorykoden och formulera den avsedda åtkomstregeln för rollerna user, support och admin.
5. Implementera regeln i serverkoden. Kontrollen ska inte bero på vad som syns i gränssnittet.
6. Lägg till eller uppdatera ett test för både tillåten och nekad åtkomst.

Ändra inte fakturor eller andra användares data under demonstrationen. Använd endast den fiktiva seed-datan.`,tr:`1. SecureHub’ı README’ye göre başlat ve Alice olarak giriş yap.
2. Faturalara giden bağlantıları izle ve bir faturayı aç.
3. URL’deki nesne ID’sini değiştir ve ne olduğunu gözlemle.
4. Route ve repository kodunu oku; user, support ve admin rolleri için amaçlanan erişim kuralını formüle et.
5. Kuralı sunucu kodunda uygula. Kontrol, arayüzde neyin göründüğüne bağlı olmamalı.
6. Hem izin verilen hem reddedilen erişim için bir test ekle veya güncelle.

Gösterim sırasında faturaları veya diğer kullanıcıların verilerini değiştirme. Yalnızca kurgusal seed verisini kullan.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

En liten kodändring, ett regressionstest och en kort förklaring av var auktoriseringsbeslutet fattas. Beskriv också skillnaden mellan 403 och 404 i ditt val.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

Küçük bir kod değişikliği, bir regresyon testi ve yetkilendirme kararının nerede verildiğinin kısa bir açıklaması. Seçiminde 403 ile 404 arasındaki farkı da anlat.`}],gorevler:[{ad:`Lab 1 — Åtkomstkontroll (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`}],slackLabIds:void 0,eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive (om examinationen dahil) eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği ; V5 ‘Förberedelser’ sayfası ve V5 självstudier kaynağı yok. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v6`,kurs:`cyber`,sira:6,baslik:`Disco V6 — SQL enjeksiyonu ve XSS`,baslikOrijinal:`Vecka 6 — SQL injection och XSS`,ozet:`Verinin SQL veya HTML ile karıştığı yerleri tanı; bağlama uygun kontrol seç (parametre / encoding).`,hedefler:[`SQL enjeksiyonunu tanımak ve parametreli sorgu kullanmak`,`XSS’te çıktı encoding’i uygulamak`,`Parametreleştirme ile output encoding farkını açıklamak`],adimlar:[`Ödev A — Arama: Sara Support ile giriş yap; normal ve olmayan metin ara.`,`searchTickets() ile searchTicketsForUser() kodunu karşılaştır.`,`Arama kutusuna zararsız kontrol karakteri dene; sonuç kümesi beklenmedik değişiyor mu?`,`Neden biri güvenli, diğeri değil? Açıkla.`,`Arama teriminin SQL yapısını değiştiremeyeceği şekilde düzelt.`,`Ödev B — Yorumlar: Normal metin yorum ekle; zararsız markup dene.`,`Yorumu form → DB → HTML yanıtına kadar takip et; veri olarak gösterildiğinden emin ol.`],sonuc:[`Arama için kod + kontrol karakterli test`,`Yorumda HTML karakterleri için test`,`Parametreleştirme vs encoding kısa karşılaştırması`,`Normal işlevin korunduğunu gösteren testler`],sinavBagi:[`B`,`E`],labId:`lab-2`,notlar:[`Disco haftası V6 = SecureHub lab 2 (“Vecka 2 — Indata och injektion”). Lab dosyasındaki “Vecka 2” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Sınav B: ticket arama (sort/dir dahil).`,`Sınav E: yorum önizleme (encoding).`,`Milestone (EXAMINATION.md): hafta 2 sonunda A–E’yi okumuş ve anlamış olmak.`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-02-input-injection.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 6 — SQL injection och XSS`,donem:`Delkurs 2 — Säker kodning · Disco V6 · Lab 2`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna identifiera när data blandas ihop med SQL eller HTML och välja en kontroll som passar den aktuella tolkningskontexten.`,tr:`Verinin SQL veya HTML ile karıştığı yerleri tanıyabilmeli ve o anki yorumlama bağlamına uyan bir kontrol seçebilmelisin.`},{tip:`metin`,baslik:`Övning A — Sökning / Alıştırma A — Arama`,sv:`1. Logga in som Sara Support och sök efter en vanlig text och därefter en text som inte finns.
2. Studera hur sökfrågan byggs i koden och jämför searchTickets() med searchTicketsForUser().
3. Prova ett ofarligt kontrolltecken i sökfältet och notera om resultatmängden ändras på ett oväntat sätt.
4. Båda implementationerna löser nästan samma problem — varför är den ena säker medan den andra inte är det?
5. Ändra implementationen så att söktermen inte kan ändra SQL-strukturen.`,tr:`1. Sara Support olarak giriş yap; önce sıradan bir metin, sonra var olmayan bir metin ara.
2. Arama sorgusunun kodda nasıl kurulduğunu incele; searchTickets() ile searchTicketsForUser() işlevlerini karşılaştır.
3. Arama alanına zararsız bir kontrol karakteri dene ve sonuç kümesinin beklenmedik değişip değişmediğini not et.
4. İki uygulama neredeyse aynı sorunu çözer — biri neden güvenli, diğeri neden değil?
5. Arama teriminin SQL yapısını değiştiremeyeceği şekilde uygulamayı düzelt.`},{tip:`metin`,baslik:`Övning B — Kommentarer / Alıştırma B — Yorumlar`,sv:`1. Lägg till en kommentar med vanlig text på ett ärende.
2. Prova ofarlig markup som bara ändrar textens presentation.
3. Följ kommentaren från formuläret till databasen och vidare till HTML-svaret.
4. Säkerställ att kommentaren visas som data och inte som ny HTML.`,tr:`1. Bir talebe sıradan metinle bir yorum ekle.
2. Yalnızca metnin görünümünü değiştiren zararsız işaretleme dene.
3. Yorumu formdan veritabanına ve HTML yanıtına kadar takip et.
4. Yorumun yeni HTML olarak değil, veri olarak gösterildiğinden emin ol.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

Kodändringarna, ett test för sökning med kontrolltecken, ett test för HTML-tecken i kommentar och en kort jämförelse mellan parameterisering och output encoding. Testerna ska även visa att normal funktion finns kvar.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

Kod değişiklikleri, kontrol karakterli arama testi, yorumda HTML karakterleri için bir test ve parametreleştirme ile output encoding arasında kısa bir karşılaştırma. Testler normal işlevin de durduğunu göstermelidir.`}],gorevler:[{ad:`Lab 2 — Indata och injektion (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`}],slackLabIds:void 0,eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği ; V6 självstudier sayfası çekilmedi. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v7`,kurs:`cyber`,sira:7,baslik:`Disco V7 — Kimlik doğrulama, oturumlar ve istemci verisi`,baslikOrijinal:`Vecka 7 — Autentisering, sessioner och klientdata`,ozet:`Self-service akışında istemci alanlarının kimlik veya rolü belirlemesine izin verme (mass assignment).`,hedefler:[`Yazılabilir alan beyaz listesi (allowlist)`,`Rolün session’dan değil DB’den okunması`,`Güven sınırını (trust boundary) açıklamak`],adimlar:[`Normal kullanıcıyla giriş yap, görünen adı değiştir.`,`Formu ve POST isteğini incele — formda görünmeyen hangi alanlar gönderilebilir?`,`Güncelleme kodunu oku; gerçekten yazılabilir olması gereken alanları listele.`,`Sunucu tarafında açık allowlist uygula.`,`Manipüle edilmiş bir profil isteğinden sonra yönetici sayfasının hâlâ korunduğunu doğrula.`,`Korunan isteklerde geçerli rolün yalnızca oturumdan değil, veritabanından okunduğunu kontrol et.`],sonuc:[`Yazılabilir profil için regresyon testi`,`Yetkiyle ilgili bir özelliği değiştirmeyi deneyen test`,`Güven sınırının nerede olduğuna dair kısa gerekçe`],sinavBagi:[`C`],labId:`lab-3`,notlar:[`Disco haftası V7 = SecureHub lab 3 (“Vecka 3 — Identitet och behörighet”). Lab dosyasındaki “Vecka 3” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Sınav C: parola değişiminde kimlik sunucudan gelir, istemciden değil.`,`EXAMINATION.md: sınav reposu kurs haftası 3’ün başında verilir.`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-03-identity.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 7 — Autentisering, sessioner och klientdata`,donem:`Delkurs 2 — Säker kodning · Disco V7 · Lab 3`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna granska ett självbetjäningsflöde där klientens fält inte får avgöra användarens identitet eller roll.`,tr:`İstemci alanlarının kullanıcının kimliğini veya rolünü belirlememesinin gerektiği bir self-servis akışını inceleyebilmelisin.`},{tip:`metin`,baslik:`Övning / Alıştırma`,sv:`1. Logga in som en vanlig användare och ändra visningsnamnet.
2. Inspektera formuläret och POST-begäran. Fundera på vilka fält en klient kan skicka utöver dem som formuläret visar.
3. Läs uppdateringskoden och skriv ned vilka användarfält som faktiskt ska vara skrivbara.
4. Implementera en explicit tillåten fältmängd på serversidan.
5. Kontrollera att administratörssidan fortfarande skyddas efter en manipulerad profilbegäran.
6. Kontrollera att aktuell roll läses från databasen på skyddade requests och inte enbart från sessionen.`,tr:`1. Sıradan bir kullanıcı olarak giriş yap ve görünen adı değiştir.
2. Formu ve POST isteğini incele. Formun gösterdiğinin ötesinde istemcinin hangi alanları gönderebileceğini düşün.
3. Güncelleme kodunu oku ve gerçekten yazılabilir olması gereken kullanıcı alanlarını yaz.
4. Sunucu tarafında açık bir izinli alan kümesi uygula.
5. Manipüle edilmiş bir profil isteğinden sonra yönetici sayfasının hâlâ korunduğunu kontrol et.
6. Korunan isteklerde geçerli rolün yalnızca oturumdan değil, veritabanından okunduğunu kontrol et.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

Ett regressionstest för den skrivbara profilen, ett test som försöker ändra en behörighetsrelaterad egenskap och en kort motivering av var tillitsgränsen går.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

Yazılabilir profil için bir regresyon testi, yetkiyle ilgili bir özelliği değiştirmeyi deneyen bir test ve güven sınırının nerede olduğuna dair kısa bir gerekçe.`}],gorevler:[{ad:`Lab 3 — Identitet och behörighet (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`}],slackLabIds:void 0,eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive, självstudier eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v8`,kurs:`cyber`,sira:8,baslik:`Disco V8 — Parolalar ve sırlar`,baslikOrijinal:`Vecka 8 — Lösenord och hemligheter`,ozet:`Alıştırma verisi ile gerçek sırları ayırt et; parolaların, diagnostiklerin ve logların hassas bilgiyi nasıl işlediğini incele.`,hedefler:[`Kurgusal alıştırma değerleri ile asla açığa çıkmaması gereken türleri ayırt etmek`,`Güvenli parola hash’ine geçmek (zorunlu)`,`Diagnostik bilgiyi yetkiyle sınırlamak veya endpoint’i kaldırmak (zorunlu)`],adimlar:[`Seed dosyalarında, yapılandırmada, HTML yanıtlarında ve log olaylarında hangi değerlerin bulunduğunu envanterle.`,`Hangilerinin kurgusal alıştırma değeri, hangilerinin asla açığa çıkmaması gereken türler olduğunu işaretle.`,`Zorunlu: Parola saklama — parola yardımcısını incele; hızlı genel hash’i güvenli parola hash’i ile değiştir.`,`Zorunlu: Diagnostik ve yapılandırma — hata ayıklama sayfasını incele; diagnostik bilgiyi doğru yetkiyle sınırla veya endpoint’i kaldır.`,`Giriş logunu incele; hata ayıklamada hâlâ işe yarayan asgari bir alan seçimi öner.`,`Parola saklama, hata ayıklama sayfası ve değiştirdiğin diğer güvenlik özellikleri için regresyon testleri ekle.`],sonuc:[`Kısa bir veri envanteri`,`Parola saklama ve hata ayıklama sayfası için kod ve test değişiklikleri`,`Yerel alıştırmada neden gerçek sırlara gerek olmadığına dair gerekçe`],sinavBagi:[`C`,`D`],labId:`lab-4`,notlar:[`Disco haftası V8 = SecureHub lab 4 (“Vecka 4 — Hemligheter och känsliga data”). Lab dosyasındaki “Vecka 4” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Milestone (EXAMINATION.md): hafta 4 sonunda A ve B bitmiş, C başlamış olmalı (yol gösterici, notu etkilemez).`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-04-secrets-data.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 8 — Lösenord och hemligheter`,donem:`Delkurs 2 — Säker kodning · Disco V8 · Lab 4`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna skilja mellan träningsdata och riktiga hemligheter samt granska hur lösenord, diagnostik och loggar behandlar känslig information.`,tr:`Alıştırma verisi ile gerçek sırları ayırt edebilmeli; parolaların, diagnostiklerin ve logların hassas bilgiyi nasıl işlediğini inceleyebilmelisin.`},{tip:`metin`,baslik:`Övning / Alıştırma`,sv:`1. Inventera vilka värden som finns i seed-filer, konfiguration, HTML-svar och logghändelser.
2. Markera vilka värden som är fiktiva träningsvärden och vilka typer av värden som aldrig ska exponeras.
3. Obligatoriskt: Lösenordslagring. Granska lösenordshjälparen och ersätt den snabba generella hashen med säker lösenordshashing.
4. Obligatoriskt: Diagnostik och konfiguration. Granska debug-sidan och begränsa diagnostisk information till rätt behörighet, eller ta bort endpointen.
5. Granska login-loggen och föreslå ett minimalt fälturval som fortfarande kan användas vid felsökning.
6. Lägg till regressionstester för lösenordslagringen och debug-sidan samt för övriga säkerhetsegenskaper du ändrar.`,tr:`1. Seed dosyalarında, yapılandırmada, HTML yanıtlarında ve log olaylarında hangi değerlerin bulunduğunu envanterle.
2. Hangilerinin kurgusal alıştırma değeri, hangilerinin asla açığa çıkmaması gereken türler olduğunu işaretle.
3. Zorunlu: Parola saklama. Parola yardımcısını incele ve hızlı genel hash’i güvenli parola hash’i ile değiştir.
4. Zorunlu: Diagnostik ve yapılandırma. Hata ayıklama sayfasını incele; diagnostik bilgiyi doğru yetkiyle sınırla veya endpoint’i kaldır.
5. Giriş logunu incele ve hata ayıklamada hâlâ kullanılabilecek asgari bir alan seçimi öner.
6. Parola saklama, hata ayıklama sayfası ve değiştirdiğin diğer güvenlik özellikleri için regresyon testleri ekle.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

En kort data-inventering, kod- och teständringar för lösenordslagringen och debug-sidan samt en motivering av varför inga riktiga hemligheter behövs i den lokala övningen.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

Kısa bir veri envanteri, parola saklama ve hata ayıklama sayfası için kod ve test değişiklikleri, ve yerel alıştırmada neden gerçek sırlara gerek olmadığına dair bir gerekçe.`}],gorevler:[{ad:`Lab 4 — Hemligheter och känsliga data (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`}],slackLabIds:void 0,eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive, självstudier eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v9`,kurs:`cyber`,sira:9,baslik:`Disco V9 — Varsayılan olarak güvenli ve derinlemesine savunma`,baslikOrijinal:`Vecka 9 — Secure by default och försvar på djupet`,ozet:`Yapılandırma ve hata yönetimini yalnızca işletim veya UX meselesi olarak değil, güvenlik kontrolleri olarak incele.`,hedefler:[`Bind adresi, oturum çerezi, hata durumu ve diagnostik sayfaları için varsayılanları envanterlemek`,`Yerel alıştırma için makul olan ile üretimde uygunsuz olanı ayırt etmek`,`Uygulamanın yalnızca loopback’te dinlediğini doğrulamak`],adimlar:[`Bind adresi, oturum çerezi, hata durumu ve diagnostik sayfaları için varsayılan değerleri envanterle.`,`Yerel bir alıştırma için hangilerinin makul, üretimde hangilerinin uygunsuz olacağını kontrol et.`,`Uygulamanın yalnızca loopback’te dinlediğini doğrula. Beklenmeyen hataların nasıl ele alındığını incele; iç ayrıntıların açığa çıkıp çıkmadığını belirle. Üretim ortamında neyin değişmesi gerektiğini belgele. Asıl düzeltmeye hafta 7’de döneceğiz.`,`Hangi yerel sınırlamaların bilinçli, hangilerinin üretimden önce değişmesi gerektiğini belgele.`,`İleride regresyona karşı korumak istediğin varsayılanlar için test ekle.`],sonuc:[`Bir yapılandırma kontrol listesi`,`En az bir regresyon testi`,`Seçilmiş güvenli bir varsayılanın kısa teknik gerekçesi ve ilgili varsayımlar veya teknik sınırlar`],sinavBagi:[`D`],labId:`lab-5`,notlar:[`Disco haftası V9 = SecureHub lab 5 (“Vecka 5 — Säkra standardinställningar”). Lab dosyasındaki “Vecka 5” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Lab metni: asıl hata yönetimi düzeltmesi hafta 7’ye bırakılır.`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-05-secure-defaults.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 9 — Secure by default och försvar på djupet`,donem:`Delkurs 2 — Säker kodning · Disco V9 · Lab 5`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna granska konfiguration och felhantering som säkerhetskontroller, inte bara som drift- eller UX-frågor.`,tr:`Yapılandırma ve hata yönetimini yalnızca işletim veya UX meselesi olarak değil, güvenlik kontrolleri olarak inceleyebilmelisin.`},{tip:`metin`,baslik:`Övning / Alıştırma`,sv:`1. Inventera standardvärden för bind-adress, sessionscookie, felstatus och diagnostiksidor.
2. Kontrollera vilka standardvärden som är rimliga för en lokal övning och vilka som skulle vara olämpliga i produktion.
3. Verifiera att appen endast lyssnar på loopback. Granska hur oväntade fel hanteras och identifiera om interna detaljer exponeras. Dokumentera vad som skulle behöva ändras i en produktionsmiljö. Själva åtgärden återkommer vi till i vecka 7.
4. Dokumentera vilka lokala begränsningar som är avsiktliga och vilka som behöver ändras före produktion.
5. Lägg till tester för de standarder du vill skydda mot framtida regressioner.`,tr:`1. Bind adresi, oturum çerezi, hata durumu ve diagnostik sayfaları için varsayılan değerleri envanterle.
2. Yerel bir alıştırma için hangilerinin makul, üretimde hangilerinin uygunsuz olacağını kontrol et.
3. Uygulamanın yalnızca loopback’te dinlediğini doğrula. Beklenmeyen hataların nasıl ele alındığını incele ve iç ayrıntıların açığa çıkıp çıkmadığını belirle. Üretim ortamında neyin değişmesi gerektiğini belgele. Asıl düzeltmeye hafta 7’de döneceğiz.
4. Hangi yerel sınırlamaların bilinçli, hangilerinin üretimden önce değişmesi gerektiğini belgele.
5. İleride regresyona karşı korumak istediğin varsayılanlar için test ekle.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

En konfigurationschecklista, minst ett regressionstest, en kort teknisk motivering av en vald säker standardinställning samt relevanta antaganden eller tekniska begränsningar.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

Bir yapılandırma kontrol listesi, en az bir regresyon testi, seçilmiş güvenli bir varsayılanın kısa teknik gerekçesi ve ilgili varsayımlar veya teknik sınırlar.`}],gorevler:[{ad:`Lab 5 — Säkra standardinställningar (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni; düzeltme hafta 7’ye bırakılır`}],slackLabIds:void 0,eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive, självstudier eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v10`,kurs:`cyber`,sira:10,baslik:`Disco V10 — Kod incelemesi ve güvenlik testi`,baslikOrijinal:`Vecka 10 — Kodgranskning och säkerhetstestning`,ozet:`Uygulama düzeyindeki tekrarlayan güvenlik açıklarını teknik olarak incele; önerilen bir düzeltmenin kök nedeni giderip gidermediğini değerlendir; tanımlı güvenlik özelliklerini tekrarlanabilir testlerle doğrula.`,hedefler:[`Kök neden kalıplarını tanımak (eksik sahip kontrolü, dizge kurulmuş SQL, escape edilmemiş çıktı, serbest alan güncellemesi)`,`Sahte çözümleri ayırt etmek (yalnızca arayüz filtresi, tek ID istisnası, yalnızca istemci doğrulaması)`,`Pozitif ve negatif test yazmak; yakın bir çağrı varyantıyla aşılmayı denemek`],adimlar:[`Del A: Hafta 1–4’ten iki veya üç açığı meslektaşına inceliyormuş gibi yeniden oku.`,`Her yer için açığa yol açan kalıbı tanımla.`,`Açık ve daha güvenli uygulamayı bir cümlede karşılaştır.`,`Verilen bir düzeltmenin kök nedeni mi yoksa yalnızca belirtisi mi giderdiğini değerlendir.`,`Del B: Del A’daki bir açık için en az bir pozitif ve bir negatif test yaz veya uyarla.`,`Aynı alıştırmada birden fazla güvenlik özelliğini birleştirebilirsin (ör. erişim kontrolü + doğru durum kodu).`,`Düzeltmenin yakın bir çağrı varyantıyla aşılıp aşılamayacağını dene; boşluk varsa düzelt.`,`Değişiklikten sonra amaçlanan normal işlevin hâlâ çalıştığını kontrol et.`],sonuc:[`İncelenen her kod yeri için kısa bulgular`,`Varsa kod değişiklikleri`,`Pozitif/negatif testler veya başka tekrarlanabilir doğrulama`,`Düzeltmenin kök nedeni neden giderdiğine dair kısa teknik gerekçe`],sinavBagi:[`A`,`B`,`C`,`D`,`E`],labId:`lab-6`,notlar:[`Disco haftası V10 = SecureHub lab 6 (“Vecka 6 — Säker kodgranskning och säkerhetstestning”). Lab dosyasındaki “Vecka 6” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Lab metni: bu bir süreç/PR alıştırması değildir; o konular sonraki kurs Säkra utvecklingsprocesser’e aittir.`,`Slack, 26 Kas 2026 13:49 CET: Emma “Labb: Säkerhetstestning” metnini Zoom koptuğu için kanala gönderdi. Tam metin aşağıda / Slack lab bölümünde.`,`Milestone (EXAMINATION.md): hafta 6 sonunda A–C bitmiş, D analiz edilmiş, E başlamış olmalı (yol gösterici).`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-06-code-review-testing.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 10 — Kodgranskning och säkerhetstestning`,donem:`Delkurs 2 — Säker kodning · Disco V10 · Lab 6`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna granska kod tekniskt för att hitta återkommande säkerhetsbrister på implementationsnivå, bedöma om en föreslagen åtgärd faktiskt löser grundorsaken, och verifiera definierade säkerhetsegenskaper med reproducerbara tester.

Detta är en teknisk granskning av kod — inte en övning i granskningsprocess, pull request-arbetsflöden eller teamrutiner. Den typen av processfrågor hör till den senare kursen Säkra utvecklingsprocesser.`,tr:`Uygulama düzeyindeki tekrarlayan güvenlik açıklarını teknik olarak inceleyebilmeli, önerilen bir düzeltmenin kök nedeni gerçekten giderip gidermediğini değerlendirebilmeli ve tanımlı güvenlik özelliklerini tekrarlanabilir testlerle doğrulayabilmelisin.

Bu, kodun teknik incelemesidir — inceleme süreci, pull request iş akışları veya takım rutinleri alıştırması değildir. O tür süreç soruları sonraki kurs olan Säkra utvecklingsprocesser’e aittir.`},{tip:`metin`,baslik:`Del A — Säker kodgranskning och säkerhetsmönster / Güvenli kod incelemesi ve güvenlik kalıpları`,sv:`1. Välj två eller tre av de brister du redan har arbetat med (t.ex. från vecka 1–4) och läs om koden som om du granskade den åt en kollega.
2. För varje vald plats: Identifiera det mönster som orsakade bristen (t.ex. saknad ägarkontroll, strängbyggd SQL, oescapad utdata, friformig fältuppdatering).
3. Jämför den sårbara varianten med en säkrare implementation av samma funktion. Formulera skillnaden i en mening — vad är det som faktiskt gör den säkrare varianten säker?
4. Granska en given åtgärd (din egen eller en kollegas) och bedöm om den löser grundorsaken eller bara döljer symptomet. Exempel på skenlösningar att leta efter: Filtrering i gränssnittet, hårdkodade undantag för enstaka ID, validering endast på klienten.`,tr:`1. Daha önce çalıştığın açıklardan (ör. hafta 1–4) iki veya üçünü seç ve kodu bir meslektaşına inceliyormuş gibi yeniden oku.
2. Seçilen her yer için: açığa yol açan kalıbı tanımla (ör. eksik sahip kontrolü, dizge ile kurulmuş SQL, escape edilmemiş çıktı, serbest alan güncellemesi).
3. Açıklı varyantı aynı işlevin daha güvenli uygulamasıyla karşılaştır. Farkı bir cümlede formüle et — daha güvenli varyantı gerçekten güvenli kılan nedir?
4. Verilen bir düzeltmeyi (kendinin veya bir meslektaşının) incele; kök nedeni mi gideriyor yoksa yalnızca belirtisi mi gizliyor? Aranacak sahte çözüm örnekleri: arayüzde filtreleme, tek tük ID için sabit istisnalar, yalnızca istemcide doğrulama.`},{tip:`metin`,baslik:`Del B — Säkerhetstestning och robust implementation / Güvenlik testi ve sağlam uygulama`,sv:`1. Skriv eller anpassa minst ett positivt test (visar att avsedd funktionalitet fortsatt fungerar) och minst ett negativt test (visar att den otillåtna åtgärden nekas) för en av bristerna i Del A.
2. Kombinera gärna fler än en säkerhetsegenskap i samma övning, t.ex. både åtkomstkontroll och korrekt statuskod.
3. Pröva om din åtgärd går att kringgå med en närliggande variant av anropet (t.ex. annan HTTP-metod, annat fält, annat ID-format). Justera åtgärden om testet avslöjar en lucka.
4. Kontrollera att den normala, avsedda funktionaliteten fortfarande fungerar efter ändringen.`,tr:`1. Del A’daki açıklardan biri için en az bir pozitif test (amaçlanan işlevin hâlâ çalıştığını gösteren) ve en az bir negatif test (izin verilmeyen işlemin reddedildiğini gösteren) yaz veya uyarla.
2. Aynı alıştırmada birden fazla güvenlik özelliğini birleştirebilirsin; örneğin hem erişim kontrolü hem doğru durum kodu.
3. Düzeltmenin yakın bir çağrı varyantıyla (ör. başka HTTP yöntemi, başka alan, başka ID biçimi) aşılıp aşılamayacağını dene. Test bir boşluk gösterirse düzeltmeyi ayarla.
4. Değişiklikten sonra olağan, amaçlanan işlevin hâlâ çalıştığını kontrol et.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

Kortfattade fynd per granskad kodplats, eventuella kodändringar, dina positiva/negativa tester (eller annan reproducerbar verifiering), och en kort teknisk motivering av varför åtgärden löser grundorsaken.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

İncelenen her kod yeri için kısa bulgular, varsa kod değişiklikleri, pozitif/negatif testlerin (veya başka tekrarlanabilir doğrulama) ve düzeltmenin kök nedeni neden giderdiğine dair kısa bir teknik gerekçe.`}],gorevler:[{ad:`Lab 6 — Säker kodgranskning och säkerhetstestning (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`},{ad:`Slack: Labb Säkerhetstestning`,tarih:`2026-11-26`,teslim:`yok`,durum:`Emma, Zoom koptuğu için Slack’e gönderdi`}],slackLabIds:[`slack-sakerhetstestning`],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive, självstudier eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v11`,kurs:`cyber`,sira:11,baslik:`Disco V11 — Hata yönetimi ve loglama`,baslikOrijinal:`Vecka 11 — Felhantering och loggning`,ozet:`Hassas bilgi sızdırmadan hata ayıklama değeri veren hata ve log yönetimini tasarlayabilmelisin.`,hedefler:[`Sunucu logu ile kullanıcıya giden bilgiyi ayırmak (zorunlu: hata sızıntısı)`,`Giriş olaylarından parola ve gereksiz hassas alanları çıkarmak (zorunlu)`,`Yapılandırılmış, asgari gerekli bilgili bir log olayı önermek`],adimlar:[`Zorunlu: Hata sızıntısı. Yerel test hatasını tetikle; sunucu logu ile kullanıcıya giden bilgiyi ayır.`,`Zorunlu: Hassas loglama. Giriş olaylarını incele; parolaları ve diğer gereksiz hassas alanları kaldır.`,`Asgari gerekli bilgiyle yapılandırılmış bir log olayı öner.`,`Değiştirdiğin akışlar için güvenli yanıtlar ve loglar uygula.`,`Durum kodu, iç ayrıntıların yokluğu ve parolaların yokluğu için test ekle.`],sonuc:[`Kısa bir log ve hata politikası`,`Hata sızıntısı ve hassas loglama için kod değişiklikleri`,`Normal girişin ve işe yarar hata sinyallerinin durduğunu gösteren regresyon testleri`],sinavBagi:[`D`],labId:`lab-7`,notlar:[`Disco haftası V11 = SecureHub lab 7 (“Vecka 7 — Fel och loggning”). Lab dosyasındaki “Vecka 7” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Slack, 1 Ara 2026 13:45 CET: Emma “Labb: Säker felhantering” (canlı dersten sonra). Tam metin Slack lab bölümünde.`,`Milestone (EXAMINATION.md): hafta 7’de D’nin hata yönetimi ve loglama kısımları tamamlanabilir (yol gösterici).`,`Emma De Silva, Zoom slaytı 3 Ara 2026: Salıya (8 Ara) kadar labı bitir (yetiştiremediysen); Disco’daki alıştırma uygulamasında bu haftanın alıştırmasını yap; D alanının fel ve loggning kısımlarını bitir. Teslim: Pazar 13 Aralık. Sonraki ders: Examinationsarbete, repetition ve handledning. Görev listesi: /oyun/gorev/emma-sali.`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-07-errors-logging.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 11 — Felhantering och loggning`,donem:`Delkurs 2 — Säker kodning · Disco V11 · Lab 7`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska kunna utforma fel- och logghantering som ger felsökningsvärde utan att läcka känslig information.`,tr:`Hassas bilgi sızdırmadan hata ayıklama değeri veren hata ve log yönetimini tasarlayabilmelisin.`},{tip:`metin`,baslik:`Övning / Alıştırma`,sv:`1. Obligatoriskt: Felläckage. Trigga det lokala testfelet och skilj på information för serverlogg och information för användaren.
2. Obligatoriskt: Känslig loggning. Granska login-händelserna och ta bort lösenord och andra onödiga känsliga fält.
3. Föreslå en strukturerad logghändelse med minsta nödvändiga information.
4. Implementera säkra svar och loggar för de flöden du ändrar.
5. Lägg till tester för statuskod, frånvaro av interna detaljer och frånvaro av lösenord.`,tr:`1. Zorunlu: Hata sızıntısı. Yerel test hatasını tetikle; sunucu logu için olan bilgi ile kullanıcı için olan bilgiyi ayır.
2. Zorunlu: Hassas loglama. Giriş olaylarını incele; parolaları ve diğer gereksiz hassas alanları kaldır.
3. Asgari gerekli bilgiyle yapılandırılmış bir log olayı öner.
4. Değiştirdiğin akışlar için güvenli yanıtlar ve loglar uygula.
5. Durum kodu, iç ayrıntıların yokluğu ve parolaların yokluğu için test ekle.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha:

En kort logg- och felpolicy, kodändringar för felläckaget och den känsliga loggningen samt regressionstester som visar att normal inloggning och användbara felsignaler finns kvar.`,tr:`Lab teslim edilmez. İşin bittiğinde elinde şunlar olmalı:

Kısa bir log ve hata politikası, hata sızıntısı ve hassas loglama için kod değişiklikleri, ve normal girişin ile işe yarar hata sinyallerinin durduğunu gösteren regresyon testleri.`}],gorevler:[{ad:`Lab 7 — Fel och loggning (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`},{ad:`Slack: Labb Säker felhantering`,tarih:`2026-12-01`,teslim:`yok`,durum:`Emma, canlı dersten sonra Slack’e gönderdi`}],slackLabIds:[`slack-saker-felhantering`],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive, självstudier eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v12`,kurs:`cyber`,sira:12,baslik:`Disco V12 — Sınav çalışması ve kapanış`,baslikOrijinal:`Vecka 12 — Examinationsarbete och avslutning`,ozet:`Tüm teknik iş akışını — Tanımla → Göster → Düzelt → Doğrula — kendi yazmadığın kod üzerinde bağımsız uygulayabilmelisin; pratik sınava hazırlık.`,hedefler:[`Döngüyü en az iki açık üzerinde uygulamak`,`Kök nedeni dosya ve satırla göstermek`,`Belirtiyi değil kök nedeni gidermek; amaçlanan işlevi korumak`],adimlar:[`SecureHub’ın tamamını veya bir bölümünü (tercihen kursta daha az odaklandığın yerleri) incele; döngüyü en az iki açıkta uygula.`,`Tanımla — kodu oku; belirli bir işlemi güvensiz kılan yanlış varsayımı formüle et. Tam dosya ve satırı göster.`,`Göster — varsayımın çöktüğünü yerelde ve zararsız biçimde göster: hangi çağrı veya girdi açığı ortaya koyuyor?`,`Düzelt — belirtisi değil kök nedeni gideren, amaçlanan işlevi koruyan bir düzeltme uygula.`,`Doğrula — güvenlik özelliğinin artık geçerli olduğunu ve normal işlevin hâlâ çalıştığını kanıtlayan pozitif ve negatif testler yaz veya uyarla.`,`Seçilen her açık için döngüyü tekrarla.`],sonuc:[`Her incelenen yer için: dosya/satır ve bozulan varsayım (Tanımla)`,`Açığı yerelde nasıl gösterdiğin (Göster)`,`Kod değişikliği (Düzelt)`,`Pozitif/negatif testler veya başka tekrarlanabilir doğrulama (Doğrula)`,`Seçilen çözümün kısa teknik gerekçesi ve varsa varsayımlar veya teknik sınırlar`],sinavBagi:[`A`,`B`,`C`,`D`,`E`],labId:`lab-8`,notlar:[`Disco haftası V12 = SecureHub lab 8 (“Vecka 8 — Integrerad säker kodning och examinationsförberedelse”). Lab dosyasındaki “Vecka 8” laboratuvar haftasıdır, tüm kursun haftası değil.`,`Deadline: pazar 13 Aralık 2026 23:59 — repo kilitlenir (EXAMINATION.md).`,`Milestone: hafta 8 = teslim (yol gösterici).`,`Lab metni sonraki kursu anmaz; hafta 6 metni Säkra utvecklingsprocesser’e işaret eder.`],kaynaklar:[{tur:`repo`,yol:`~/Documents/secure-coding-emma/labs/week-08-integrated-secure-coding.md`,not:`Resmi lab metni, birebir.`},{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Modül başlığı ve alt maddeler. Tam ders metni henüz yok.`}],modul:`Vecka 12 — Examinationsarbete och avslutning`,donem:`Delkurs 2 — Säker kodning · Disco V12 · Lab 8`,icerik:[{tip:`metin`,baslik:`Mål / Hedef`,sv:`Du ska självständigt kunna tillämpa hela det tekniska arbetsflödet — Identifiera → Påvisa → Åtgärda → Verifiera — på kod du inte nödvändigtvis skrivit själv, som förberedelse inför kursens praktiska examination.`,tr:`Tüm teknik iş akışını — Tanımla → Göster → Düzelt → Doğrula — kendi yazmış olman gerekmeyen kod üzerinde bağımsız uygulayabilmelisin; kursun pratik sınavına hazırlık olarak.`},{tip:`metin`,baslik:`Övning / Alıştırma`,sv:`Arbeta igenom hela eller delar av SecureHub (gärna delar du inte fokuserat på tidigare under kursen) och tillämpa loopen på minst två brister:

1. Identifiera — läs koden och formulera vilket felaktigt antagande som gör en viss åtgärd osäker. Peka ut exakt fil och rad.
2. Påvisa — visa, lokalt och ofarligt, att antagandet faller: Vilket anrop eller vilken indata demonstrerar bristen?
3. Åtgärda — implementera en åtgärd som löser grundorsaken, inte bara symptomet, och som bevarar avsedd funktionalitet.
4. Verifiera — skriv eller anpassa positiva och negativa tester (eller annan reproducerbar kontroll) som bevisar att säkerhetsegenskapen nu gäller, och att normal funktionalitet fortfarande fungerar.

Upprepa loopen för varje vald brist.`,tr:`SecureHub’ın tamamını veya bir bölümünü (tercihen kursta daha önce odaklanmadığın yerleri) ele al ve döngüyü en az iki açıkta uygula:

1. Tanımla — kodu oku ve belirli bir işlemi güvensiz kılan yanlış varsayımı formüle et. Tam dosyayı ve satırı göster.
2. Göster — varsayımın çöktüğünü yerelde ve zararsız biçimde göster: hangi çağrı veya girdi açığı ortaya koyuyor?
3. Düzelt — yalnızca belirtisi değil kök nedeni gideren ve amaçlanan işlevi koruyan bir düzeltme uygula.
4. Doğrula — güvenlik özelliğinin artık geçerli olduğunu ve normal işlevin hâlâ çalıştığını kanıtlayan pozitif ve negatif testler (veya başka tekrarlanabilir kontrol) yaz veya uyarla.

Seçilen her açık için döngüyü tekrarla.`},{tip:`metin`,baslik:`Resultat / Sonuç`,sv:`Labben lämnas inte in. När du är klar ska du ha detta för varje granskad plats, kort och praktiskt:

- fil- och radreferens samt vilket antagande som brast (Identifiera);
- hur du påvisade bristen lokalt (Påvisa);
- kodändringen (Åtgärda);
- dina positiva/negativa tester eller annan reproducerbar verifiering (Verifiera);
- en kort teknisk motivering av vald lösning samt eventuella antaganden eller tekniska begränsningar.`,tr:`Lab teslim edilmez. İşin bittiğinde, incelenen her yer için kısa ve pratik olarak elinde şunlar olmalı:

- dosya ve satır referansı ile hangi varsayımın bozulduğu (Tanımla);
- açığı yerelde nasıl gösterdiğin (Göster);
- kod değişikliği (Düzelt);
- pozitif/negatif testlerin veya başka tekrarlanabilir doğrulama (Doğrula);
- seçilen çözümün kısa teknik gerekçesi ve varsa varsayımlar veya teknik sınırlar.`}],gorevler:[{ad:`Lab 8 — Integrerad säker kodning (teslim edilmez)`,tarih:void 0,teslim:`yok`,durum:`Resmi lab metni`},{ad:`Sınav teslimi: kod + tests/exam + EXAM_NOTES.md`,tarih:`2026-12-13 23:59`,teslim:`github`,durum:`EXAMINATION.md — repo kilitlenir`}],slackLabIds:void 0,eksik:!0,eksikNot:`TODO: kaynak yok — Disco’dan okunan: giriş, kurs materyali, görevler, deep-dive, självstudier eklendi (sv+tr). Hâlâ eksik: oturum kayıtları/videolar, quiz ve Sabotören etkileşimli içeriği. Laboratuvar metni secure-coding-emma/labs dosyasındandır (lab haftası ≠ Disco hafta numarası).`},{id:`cyber-v13`,kurs:`cyber`,sira:13,baslik:`Disco V13 — Süreçte güvenlik ve tehdit resmi`,baslikOrijinal:`Vecka 13 — Säkerhet i processen och hotbild`,ozet:`Modül, Disco müfredat haritasına göre (3 Aralık 2026) 10 Aralık 2026’da yayınlanacak. Tam metin henüz yok.

Süreçte güvenlik ve tehdit resmi`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Delkurs 3, Secure Coding sınavından (13 Ara) sonra da devam eder. Diploma/kurs bitiş tarihi Kursplan’da; metin henüz çekilmedi.`,`Disco müfredat haritası: yayın 2026-12-10.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Vecka 13 — Säkerhet i processen och hotbild`,donem:`Delkurs 3 — Säkra utvecklingsprocesser`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Modulen släpps 10 december 2026 enligt Disco curriculum-map (hämtad 3 december 2026). Fullständig text finns inte ännu.

Säkerhet i processen och hotbild`,tr:`Modül, Disco müfredat haritasına göre (3 Aralık 2026) 10 Aralık 2026’da yayınlanacak. Tam metin henüz yok.

Süreçte güvenlik ve tehdit resmi`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-v13). Yayın tarihi: 2026-12-10.`},{id:`cyber-v14`,kurs:`cyber`,sira:14,baslik:`Disco V14 — Güvenli kod incelemesi ve otomasyon`,baslikOrijinal:`Vecka 14 — Säker kodgranskning och automatisering`,ozet:`Modül, Disco müfredat haritasına göre (3 Aralık 2026) 10 Aralık 2026’da yayınlanacak. Tam metin henüz yok.

Güvenli kod incelemesi ve otomasyon`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Delkurs 3, Secure Coding sınavından (13 Ara) sonra da devam eder. Diploma/kurs bitiş tarihi Kursplan’da; metin henüz çekilmedi.`,`Disco müfredat haritası: yayın 2026-12-10.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Vecka 14 — Säker kodgranskning och automatisering`,donem:`Delkurs 3 — Säkra utvecklingsprocesser`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Modulen släpps 10 december 2026 enligt Disco curriculum-map (hämtad 3 december 2026). Fullständig text finns inte ännu.

Säker kodgranskning och automatisering`,tr:`Modül, Disco müfredat haritasına göre (3 Aralık 2026) 10 Aralık 2026’da yayınlanacak. Tam metin henüz yok.

Güvenli kod incelemesi ve otomasyon`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-v14). Yayın tarihi: 2026-12-10.`},{id:`cyber-v15`,kurs:`cyber`,sira:15,baslik:`Disco V15 — Risk değerlendirmesi ve önceliklendirme`,baslikOrijinal:`Vecka 15 — Riskbedömning och prioritering`,ozet:`Modül, Disco müfredat haritasına göre (3 Aralık 2026) 10 Aralık 2026’da yayınlanacak. Tam metin henüz yok.

Risk değerlendirmesi ve önceliklendirme`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Delkurs 3, Secure Coding sınavından (13 Ara) sonra da devam eder. Diploma/kurs bitiş tarihi Kursplan’da; metin henüz çekilmedi.`,`Disco müfredat haritası: yayın 2026-12-10.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Vecka 15 — Riskbedömning och prioritering`,donem:`Delkurs 3 — Säkra utvecklingsprocesser`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Modulen släpps 10 december 2026 enligt Disco curriculum-map (hämtad 3 december 2026). Fullständig text finns inte ännu.

Riskbedömning och prioritering`,tr:`Modül, Disco müfredat haritasına göre (3 Aralık 2026) 10 Aralık 2026’da yayınlanacak. Tam metin henüz yok.

Risk değerlendirmesi ve önceliklendirme`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-v15). Yayın tarihi: 2026-12-10.`},{id:`cyber-v16`,kurs:`cyber`,sira:16,baslik:`Disco V16 — İletişim ve inceleme raporu`,baslikOrijinal:`Vecka 16 — Kommunicera och granskningsrapporten`,ozet:`Modül, Disco müfredat haritasına göre (3 Aralık 2026) 10 Aralık 2026’da yayınlanacak. Tam metin henüz yok.

İletişim ve inceleme raporu`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Delkurs 3, Secure Coding sınavından (13 Ara) sonra da devam eder. Diploma/kurs bitiş tarihi Kursplan’da; metin henüz çekilmedi.`,`Disco müfredat haritası: yayın 2026-12-10.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,not:`Yalnızca modül yapısı; tam metin bekleniyor.`}],modul:`Vecka 16 — Kommunicera och granskningsrapporten`,donem:`Delkurs 3 — Säkra utvecklingsprocesser`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Modulen släpps 10 december 2026 enligt Disco curriculum-map (hämtad 3 december 2026). Fullständig text finns inte ännu.

Kommunicera och granskningsrapporten`,tr:`Modül, Disco müfredat haritasına göre (3 Aralık 2026) 10 Aralık 2026’da yayınlanacak. Tam metin henüz yok.

İletişim ve inceleme raporu`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco ders metni, videolar ve slaytlar henüz çekilmedi (cyber-v16). Yayın tarihi: 2026-12-10.`}].map(Br),Hr=[{id:`ai-m1`,kurs:`ai-native`,sira:1,baslik:`Modül 1 — AI-native geliştirmeye giriş`,baslikOrijinal:`Intro till AI-native utveckling`,ozet:`AI-native geliştirmeye giriş. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Intro till AI-native utveckling`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Intro till AI-native utveckling. Fullständig lektionstext är inte hämtad ännu.`,tr:`AI-native geliştirmeye giriş. Tam ders metni henüz çekilmedi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Promptdesign
- Promptlaboratorium
- Video: Why AI Fails
- Video: Weak vs Strong Prompt`,tr:`- Prompt tasarımı
- Prompt laboratuvarı
- Video: Why AI Fails (Yapay zeka neden başarısız olur)
- Video: Weak vs Strong Prompt (Zayıf ve güçlü prompt)`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m2`,kurs:`ai-native`,sira:2,baslik:`Modül 2 — Geliştirme problemlerini yapılandırma`,baslikOrijinal:`Strukturera utvecklingsproblem`,ozet:`Geliştirme problemlerini yapılandırma. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Strukturera utvecklingsproblem`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Strukturera utvecklingsproblem. Fullständig lektionstext är inte hämtad ännu.`,tr:`Geliştirme problemlerini yapılandırma. Tam ders metni henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m3`,kurs:`ai-native`,sira:3,baslik:`Modül 3 — Spec odaklı geliştirme`,baslikOrijinal:`Spec-driven development`,ozet:`Spec odaklı geliştirme. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Spec-driven development`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Spec-driven development. Fullständig lektionstext är inte hämtad ännu.`,tr:`Spec odaklı geliştirme. Tam ders metni henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m4`,kurs:`ai-native`,sira:4,baslik:`Modül 4 — SDD derinleşme ve AI destekli kod üretimi ile yeniden düzenleme`,baslikOrijinal:`SDD fördjupning & AI-stödd kodgenerering och refaktorering`,ozet:`SDD derinleşme ve AI destekli kod üretimi ile yeniden düzenleme. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`SDD fördjupning & AI-stödd kodgenerering och refaktorering`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`SDD fördjupning & AI-stödd kodgenerering och refaktorering. Fullständig lektionstext är inte hämtad ännu.`,tr:`SDD derinleşme ve AI destekli kod üretimi ile yeniden düzenleme. Tam ders metni henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m5`,kurs:`ai-native`,sira:5,baslik:`Modül 5 — Test, hata ayıklama ve dokümantasyon`,baslikOrijinal:`Testning, felsökning och dokumentation`,ozet:`Test, hata ayıklama ve dokümantasyon. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Testning, felsökning och dokumentation`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Testning, felsökning och dokumentation. Fullständig lektionstext är inte hämtad ännu.`,tr:`Test, hata ayıklama ve dokümantasyon. Tam ders metni henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m6`,kurs:`ai-native`,sira:6,baslik:`Modül 6 — Ajanlı geliştirme`,baslikOrijinal:`Agentic Development`,ozet:`Ajanlı geliştirme. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`,`KURS-OZET’teki “Deep dives: Agentic Development” başlığı bu resmi modüllere karşılık gelir. Ayrı bir deadline yok.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Agentic Development`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Agentic Development. Fullständig lektionstext är inte hämtad ännu.`,tr:`Ajanlı geliştirme. Tam ders metni henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m7`,kurs:`ai-native`,sira:7,baslik:`Modül 7 — Ajanlı geliştirme — derinleşme`,baslikOrijinal:`Agentic Development fördjupning`,ozet:`Ajanlı geliştirme — derinleşme. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`,`KURS-OZET’teki “Deep dives: Agentic Development” başlığı bu resmi modüllere karşılık gelir. Ayrı bir deadline yok.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Agentic Development fördjupning`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Agentic Development fördjupning. Fullständig lektionstext är inte hämtad ännu.`,tr:`Ajanlı geliştirme — derinleşme. Tam ders metni henüz çekilmedi.`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m8`,kurs:`ai-native`,sira:8,baslik:`Modül 8 — Takım iş akışlarında AI`,baslikOrijinal:`AI i teamets arbetsflöden`,ozet:`Takım iş akışlarında AI. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`,`KURS-OZET.md: Disco teslimi (GitHub link + bireysel .md) 13 Kas 23:59 — geçti, Disco’da teyit et.`,`Slack #ai-native-grupp-8, 19 Kas 2026: Matilda, grubun demo kaydını aynı teslim yerine yüklemesini istedi.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`AI i teamets arbetsflöden`,donem:`Delkurs 1`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`AI i teamets arbetsflöden. Fullständig lektionstext är inte hämtad ännu.`,tr:`Takım iş akışlarında AI. Tam ders metni henüz çekilmedi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Examination inlämning: GitHub-länk + individuella redovisningen
- Utvärdering delkurs 1`,tr:`- Sınav teslimi: GitHub bağlantısı + bireysel rapor
- Delkurs 1 değerlendirmesi`}],gorevler:[{ad:`Examination: GitHub-länk + individuella redovisningen`,tarih:`2026-11-13`,teslim:`disco`,durum:`KURS-OZET: 13 Kas 23:59, teyit et`},{ad:`Utvärdering delkurs 1`,tarih:void 0,teslim:`disco`,durum:`Harita maddesi; tarih yok`},{ad:`Grupp 8 demo kaydı yükleme`,tarih:`2026-11-19`,teslim:`disco`,durum:`Matilda isteği — durum teyit edilmeli`}],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m9`,kurs:`ai-native`,sira:9,baslik:`Modül 9 — Risk değerlendirmesi`,baslikOrijinal:`Riskbedömning`,ozet:`Risk değerlendirmesi. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`,`Disco: Delkurs 2 bu modülle 16 Kas 2026’da açıldı.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Riskbedömning`,donem:`Delkurs 2`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Riskbedömning. Fullständig lektionstext är inte hämtad ännu.`,tr:`Risk değerlendirmesi. Tam ders metni henüz çekilmedi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Riskbedömning och datasäkerhet
- Prompt injection och cybersäkerhet
- Deep dives
- PROJECT BRIEF Examination i delkurs 2 — granska Mina kursresultat`,tr:`- Risk değerlendirmesi ve veri güvenliği
- Prompt enjeksiyonu ve siber güvenlik
- Derinleşmeler
- PROJE BRİFİ Delkurs 2 sınavı — Mina kursresultat’ı incele`}],gorevler:[{ad:`PROJECT BRIEF: Examination i delkurs 2 — Mina kursresultat`,tarih:`2026-12-13`,teslim:`disco`,durum:`Yönerge metni henüz yok`}],eksik:!0,eksikNot:`TODO: kaynak yok — Eklenen: Prompt injection, Riskbedömning (veri güvenliği), Mina Kursresultat özeti (tam brief yakalanmadı). Eksik: M9 giriş, deep-dive’lar ve tam Mina Kursresultat yönergesi/zip.`},{id:`ai-m10`,kurs:`ai-native`,sira:10,baslik:`Modül 10 — Kalite incelemesi`,baslikOrijinal:`Kvalitetsgranskning`,ozet:`Kalite incelemesi. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`,`Slack, Sebastian Berglönn, 20 Kas 2026: ertesi hafta kalite incelemesi; önerilen konuşma https://www.youtube.com/watch?v=O_zcc6Xl12g`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Kvalitetsgranskning`,donem:`Delkurs 2`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Kvalitetsgranskning. Fullständig lektionstext är inte hämtad ännu.`,tr:`Kalite incelemesi. Tam ders metni henüz çekilmedi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Beteendegranskning, testprinciper och verifiering
- Konsekventa kvalitetskontroller
- Deep dives`,tr:`- Davranış incelemesi, test ilkeleri ve doğrulama
- Tutarlı kalite kontrolleri
- Derinleşmeler`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m11`,kurs:`ai-native`,sira:11,baslik:`Modül 11 — Etik ve hukuki boyutlar`,baslikOrijinal:`Etiska och juridiska aspekter`,ozet:`Etik ve hukuki boyutlar. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Etiska och juridiska aspekter`,donem:`Delkurs 2`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Etiska och juridiska aspekter. Fullständig lektionstext är inte hämtad ännu.`,tr:`Etik ve hukuki boyutlar. Tam ders metni henüz çekilmedi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Etik, juridik
- Responsible AI`,tr:`- Etik, hukuk
- Sorumlu yapay zeka (Responsible AI)`}],gorevler:[],eksik:!0,eksikNot:`TODO: kaynak yok — Disco’daki tam ders metni, videolar ve ödev yönergeleri henüz çekilmedi.`},{id:`ai-m12`,kurs:`ai-native`,sira:12,baslik:`Modül 12 — Kapanış`,baslikOrijinal:`Wrap-up`,ozet:`Kapanış. Tam ders metni henüz çekilmedi.`,hedefler:[],adimlar:[],sonuc:[],sinavBagi:[],notlar:[`Kaynak: Disco müfredat haritası, 3 Aralık 2026.`,`Kurs sınavı teslimi “Mina Kursresultat”. Teslim tarihi ve diploma bilgisi Disco metninde; henüz çekilmedi.`],kaynaklar:[{tur:`disco`,yol:`/workspace/disco/curriculum-map.md`,tarih:`2026-12-03`,url:`https://technigo.disco.co/p/fall-2026-ai-native-development/curriculum/overview`,not:`Modül yapısı. Tam metin bekleniyor.`}],modul:`Wrap-up`,donem:`Delkurs 2`,icerik:[{tip:`metin`,baslik:`Modül / Module (haritadan)`,sv:`Wrap-up. Fullständig lektionstext är inte hämtad ännu.`,tr:`Kapanış. Tam ders metni henüz çekilmedi.`},{tip:`metin`,baslik:`İçerik maddeleri / Innehåll (curriculum-map)`,sv:`- Handledning och Q&A
- Avslutning
- ASSIGNMENT Inlämning kursexamination "Mina Kursresultat"`,tr:`- Rehberlik ve soru-cevap
- Kapanış
- ÖDEV: Kurs sınavı teslimi “Mina Kursresultat”`}],gorevler:[{ad:`Inlämning kursexamination “Mina Kursresultat”`,tarih:void 0,teslim:`disco`,durum:`TODO: kaynak yok — tarih ve yönerge metni yok`}],eksik:!0,eksikNot:`TODO: kaynak yok — Eklenen: Avslutning på delkursen. Eksik: M12 Handledning ve diğer ödev yönergeleri.`}].map(Br),Ur=[...Hr,...Lr],Wr=[...Vr,...Ur];function Gr(e){return Wr.find(t=>t.id===e)}function Kr({item:e}){return(0,F.jsxs)(`span`,{className:`g-mission-links`,children:[(0,F.jsx)(N,{to:e.href,children:e.hrefLabel}),e.extraHref?(0,F.jsxs)(F.Fragment,{children:[` · `,(0,F.jsx)(N,{to:e.extraHref,children:e.extraHrefLabel})]}):null]})}function qr({compact:e=!1}){let{progress:t,toggleEmmaCheck:n}=kr(),r=t.emmaChecks,i=hr(r),a=gr(r),o=mr.length,s=Math.round(i/o*100);return(0,F.jsxs)(`div`,{className:`g-mission ${e?`compact`:``}`,children:[(0,F.jsxs)(`div`,{className:`g-ptitle`,children:[`🎯 `,dr]}),(0,F.jsx)(`p`,{className:`g-small`,children:fr}),(0,F.jsx)(`div`,{className:`g-prog`,children:(0,F.jsx)(`i`,{style:{width:`${s}%`}})}),(0,F.jsxs)(`p`,{className:`g-small`,children:[i,`/`,o,` işaretli`,a?` · rozet kazandın`:` · her madde ilk işaretlemede +15 XP`,` · salıya kadar `,cr]}),(0,F.jsx)(`ul`,{className:`g-mission-list`,children:mr.map(t=>{let i=!!r[t.id];return(0,F.jsx)(`li`,{className:i?`on`:``,children:(0,F.jsxs)(`label`,{className:`g-mission-item`,children:[(0,F.jsx)(`input`,{type:`checkbox`,checked:i,onChange:()=>n(t.id)}),(0,F.jsxs)(`span`,{children:[(0,F.jsx)(`strong`,{children:t.tr}),(0,F.jsx)(`small`,{children:t.sv}),e?null:t.note?(0,F.jsx)(`small`,{children:t.note}):null,(0,F.jsx)(Kr,{item:t})]})]})},t.id)})}),e?(0,F.jsx)(N,{className:`g-btn`,to:`/oyun/gorev/emma-sali`,children:`Görevin ayrıntısı`}):(0,F.jsx)(`p`,{className:`g-small`,children:pr})]})}function Jr(){let{progress:e}=kr(),t=gr(e.emmaChecks);return(0,F.jsxs)(`div`,{className:`g-screen`,children:[(0,F.jsxs)(`p`,{className:`g-small`,children:[(0,F.jsx)(N,{to:`/oyun`,children:`← Oyun`}),` · `,(0,F.jsx)(N,{to:`/oyun/ogretmen/cyber`,children:`Cyber öğretmeni`}),` · `,(0,F.jsx)(N,{to:`/oyun/ogretmen/takvim`,children:`Takvim`})]}),(0,F.jsx)(`h2`,{children:dr}),(0,F.jsxs)(`p`,{children:[`Emma’nın 3 Aralık slaytındaki maddeler. Kısa işaret listesi; her madde İsveççe ve Türkçe. Salıya kadar: `,cr,`. Teslim: Pazar 13 Aralık.`]}),t?(0,F.jsx)(`div`,{className:`g-banner`,children:`Hepsi işaretli. Rozet: Emma Salı ödevleri.`}):(0,F.jsxs)(`p`,{className:`g-small`,children:[`Salı penceresinin sonu (sadece tarih; slaytta saat yok):`,` `,sr.toLocaleString(`tr-SE`,{timeZone:`Europe/Stockholm`}),` `,`(Europe/Stockholm)`]}),(0,F.jsx)(qr,{})]})}var Yr={acil:`acil`,onemli:`önemli`,kontrol:`kontrol et`};function Xr(){let{progress:e,resetAll:t}=kr(),n=rr(),r=ir(),i=Math.round(e.completedLabs.length/Ar.length*100),a=jr.filter(t=>{let n=e.examChecks[t.id]??[];return n.length===t.checklist.length&&n.every(Boolean)}).length,o=Vr.length+Ur.length,s=e.completedDersler.length,c=[...Vr,...Ur].filter(e=>e.eksik).length;return(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`section`,{className:`hero`,children:[(0,F.jsxs)(`h1`,{children:[`Türkçe Sınav Oyun Paneli`,(0,F.jsx)(`br`,{}),`Öğren → Oyna → Birlikte çöz`]}),(0,F.jsx)(`p`,{children:`Technigo Cyber (16 hafta) + AI Native (12 modül). Her resmi metnin yanında tam Türkçe çeviri var. Lab kalıpları Secure Coding sınavının provasıdır.`}),(0,F.jsxs)(`div`,{className:`countdown`,children:[`Cyber Secure Coding teslimi: `,(0,F.jsx)(`b`,{children:qn(P)}),` · `,Un]})]}),(0,F.jsxs)(`div`,{className:`eksik-banner`,role:`status`,children:[c,` derste Disco tam metni hâlâ eksik (işaretli: TODO: kaynak yok). Kurs planı / diploma sayfası da henüz çekilmedi — uydurma bilgi yok.`]}),(0,F.jsxs)(`div`,{className:`grid`,style:{marginBottom:`1rem`},children:[(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h3`,{children:`XP ve rozet`}),(0,F.jsx)(`p`,{children:(0,F.jsxs)(`strong`,{style:{color:`var(--accent2)`},children:[e.xp,` XP`]})}),(0,F.jsx)(`div`,{className:`meta`,children:e.badges.length===0?(0,F.jsx)(`span`,{className:`chip`,children:`Henüz rozet yok`}):e.badges.map(e=>(0,F.jsx)(`span`,{className:`chip accent`,children:e},e))}),(0,F.jsx)(`button`,{className:`btn ghost`,type:`button`,onClick:t,children:`İlerlemeyi sıfırla`})]}),(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h3`,{children:`Dersler`}),(0,F.jsxs)(`p`,{children:[s,`/`,o,` ders okundu`]}),(0,F.jsx)(`div`,{className:`progress-bar`,children:(0,F.jsx)(`i`,{style:{width:`${Math.round(s/o*100)}%`}})}),(0,F.jsx)(N,{className:`btn`,to:`/dersler`,children:`Derslere gir`})]}),(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h3`,{children:`Cyber lab kampanyası`}),(0,F.jsxs)(`p`,{children:[e.completedLabs.length,`/`,Ar.length,` seviye`]}),(0,F.jsx)(`div`,{className:`progress-bar`,children:(0,F.jsx)(`i`,{style:{width:`${i}%`}})}),(0,F.jsx)(N,{className:`btn`,to:`/cyber`,children:`Lab oyununa gir`})]}),(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h3`,{children:`Sınav A–E tahtası`}),(0,F.jsxs)(`p`,{children:[a,`/`,jr.length,` alan checklist tamam`]}),(0,F.jsx)(N,{className:`btn`,to:`/sinav`,children:`Sınav tahtası`})]}),(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h3`,{children:`AI Native`}),(0,F.jsxs)(`p`,{children:[e.completedAi.length,`/3 kampanya · rapor checklist`]}),(0,F.jsx)(N,{className:`btn`,to:`/ai-native`,children:`AI Native oyunu`})]})]}),(0,F.jsx)(`div`,{className:`card`,style:{marginBottom:`1rem`},children:(0,F.jsx)(qr,{})}),r.length>0?(0,F.jsxs)(`div`,{className:`card`,style:{marginBottom:`1rem`},children:[(0,F.jsx)(`h2`,{children:`Bugün / yaklaşan canlı oturumlar`}),(0,F.jsxs)(`p`,{className:`muted-line`,children:[`Yalnızca Slack’te tarihi görülen oturumlar. Sabit haftalık saat iddiası yok. Zoom: `,(0,F.jsx)(`a`,{href:Jn,children:Jn})]}),(0,F.jsx)(`div`,{className:`list`,children:r.map(e=>(0,F.jsxs)(`div`,{className:`row`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`strong`,{children:e.baslik}),(0,F.jsxs)(`p`,{style:{margin:`0.25rem 0 0`},children:[ar(e.tarih),e.saat?` · ${e.saat}`:``,` · `,e.kurs,e.konuk?` · ${e.konuk}`:``]})]}),(0,F.jsx)(`span`,{className:`chip accent`,children:`canlı`})]},e.id))})]}):null,(0,F.jsxs)(`div`,{className:`card`,style:{marginBottom:`1rem`},children:[(0,F.jsx)(`h2`,{children:`Acil görevler`}),(0,F.jsx)(`div`,{className:`list`,children:n.map(e=>(0,F.jsxs)(`div`,{className:`row`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`strong`,{children:e.title}),(0,F.jsxs)(`p`,{style:{margin:`0.25rem 0 0`},children:[e.course,` · `,e.due,` — `,e.note]}),e.href?(0,F.jsx)(N,{to:e.href,children:`Aç`}):null]}),(0,F.jsx)(`span`,{className:`chip ${e.status===`acil`?`danger`:e.status===`onemli`?`warn`:`accent`}`,children:Yr[e.status]})]},e.id))})]}),(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h2`,{children:`Sınav milestoneları (yol gösterici, notu etkilemez)`}),(0,F.jsx)(`p`,{className:`muted-line`,children:`Kaynak: EXAMINATION.md — Rekommenderade milstolpar`}),(0,F.jsx)(`ul`,{className:`lesson-list`,children:er.map(e=>(0,F.jsxs)(`li`,{children:[`Hafta `,e.afterWeek,`: `,e.tr,(0,F.jsx)(`div`,{className:`muted-line`,children:e.sv})]},e.afterWeek))})]}),(0,F.jsx)(`p`,{className:`footer-note`,children:`Kaynaklar: Disco müfredat haritası (3 Ara 2026) · secure-coding-emma/labs · EXAMINATION.md · Slack #cyber-for-devs-fall-2026 ve #ai-native-development-fall-2026 · kundportal-grupp8. Diploma / kurs bitiş belgesi henüz yok; uydurulmadı.`})]})}function Zr({levelId:e,steps:t,onComplete:n}){let{progress:r,completeStep:i}=kr(),[a,o]=(0,_.useState)(0),[s,c]=(0,_.useState)(null),[l,u]=(0,_.useState)(!1),d=t[a],f=Tr(e,a),p=r.completedSteps.includes(f),m=(0,_.useMemo)(()=>!d||d.type===`story`?[]:d.options,[d]);if(!d)return(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h2`,{children:`Seviye tamam`}),(0,F.jsx)(`p`,{children:`Rozetini kazandın. Sınav tahtasına geçebilirsin.`}),(0,F.jsx)(`button`,{className:`btn`,type:`button`,onClick:n,children:`Bitir`})]});let h=()=>{c(null),u(!1),a>=t.length-1?n():o(e=>e+1)},g=t=>{l||p||(c(t.id),u(!0),t.correct&&d.type!==`story`&&i(e,a,d.xp))};return(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsxs)(`div`,{className:`meta`,children:[(0,F.jsxs)(`span`,{className:`chip`,children:[`Adım `,a+1,`/`,t.length]}),p?(0,F.jsx)(`span`,{className:`chip ok`,children:`Tamamlandı`}):null]}),(0,F.jsx)(`h2`,{children:d.title}),d.type===`story`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`p`,{className:`story`,children:d.body}),(0,F.jsx)(`button`,{className:`btn`,type:`button`,onClick:()=>{p||i(e,a,10),h()},children:`Anladım, devam`})]}):null,d.type===`quiz`||d.type===`code`?(0,F.jsxs)(F.Fragment,{children:[d.type===`code`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`p`,{children:d.prompt}),(0,F.jsx)(`pre`,{children:d.snippet})]}):(0,F.jsx)(`p`,{children:d.question}),(0,F.jsx)(`div`,{className:`options`,children:m.map(e=>{let t=`option`;return(l||p)&&(e.correct?t+=` correct`:s===e.id&&(t+=` wrong`)),(0,F.jsx)(`button`,{type:`button`,className:t,onClick:()=>g(e),children:e.text},e.id)})}),(l||p)&&(0,F.jsxs)(`div`,{className:`feedback`,children:[m.find(e=>e.id===s||e.correct)?.explain,(0,F.jsx)(`div`,{style:{marginTop:`0.75rem`},children:(0,F.jsx)(`button`,{className:`btn`,type:`button`,onClick:h,children:`Sonraki`})})]})]}):null]})}function Qr(){let{progress:e}=kr();return(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`section`,{className:`hero`,children:[(0,F.jsx)(`h1`,{children:`Cyber kampanyası — Lab 1–8`}),(0,F.jsx)(`p`,{children:`Her lab bir seviye. Sınav A–E ile birebir aynı kalıplar. Önce oyna, sonra sınav board’a geç.`})]}),(0,F.jsx)(`div`,{className:`grid`,children:Ar.map(t=>{let n=e.completedLabs.includes(t.id);return(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsxs)(`div`,{className:`meta`,children:[(0,F.jsxs)(`span`,{className:`chip`,children:[`Lab `,t.number]}),t.examMap.map(e=>(0,F.jsxs)(`span`,{className:`chip accent`,children:[`Sınav `,e]},e)),n?(0,F.jsx)(`span`,{className:`chip ok`,children:`Bitti`}):null]}),(0,F.jsx)(`h3`,{children:t.title}),(0,F.jsx)(`p`,{children:t.topic}),(0,F.jsxs)(`p`,{children:[`Rozet: `,t.badge]}),(0,F.jsx)(N,{className:`btn`,to:`/cyber/${t.id}`,children:n?`Tekrar oyna`:`Başla`})]},t.id)})})]})}function $r(){let{labId:e}=xt(),t=_t(),{completeLab:n}=kr(),r=Ar.find(t=>t.id===e);return r?(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`section`,{className:`hero`,children:[(0,F.jsxs)(`h1`,{children:[`Lab `,r.number,`: `,r.title]}),(0,F.jsxs)(`p`,{children:[`Sınav eşlemesi: `,r.examMap.join(`, `),` · Rozet: `,r.badge]}),(0,F.jsx)(N,{className:`btn ghost`,to:`/cyber`,children:`← Lab listesi`})]}),(0,F.jsx)(Zr,{levelId:r.id,steps:r.steps,onComplete:()=>{n(r.id,r.badge),t(`/cyber`)}})]}):(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`p`,{children:`Seviye yok.`}),(0,F.jsx)(N,{to:`/cyber`,children:`Geri`})]})}var ei=/(?:youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/i,ti=/vimeo\.com\/(?:video\/)?(\d+)/i,ni=/loom\.com\/(?:share|embed)\/([A-Za-z0-9]+)/i;function ri(e){let t=e.trim();return t?!/^https?:\/\//i.test(t)&&!t.startsWith(`//`)?`local`:ei.test(t)?`youtube`:ti.test(t)?`vimeo`:ni.test(t)||/zoom\.us|mux\.com|stream\.mux/i.test(t)?`iframe`:/\.(mp4|webm|ogg)(\?|$)/i.test(t)||/\.m3u8(\?|$)/i.test(t)?`mp4`:`link`:`link`}function ii(e){return/\.m3u8(\?|$)/i.test(e)}function ai(e,t){return t===`local`?e.startsWith(`/`)?e:e.startsWith(`videos/`)?`/${e}`:`/videos/${e.replace(/^\.\//,``)}`:e}function oi(e,t){if(t===`youtube`){let t=e.match(ei);return t?`https://www.youtube-nocookie.com/embed/${t[1]}?rel=0&modestbranding=1`:null}if(t===`vimeo`){let t=e.match(ti);return t?`https://player.vimeo.com/video/${t[1]}`:e.includes(`player.vimeo.com`)?e:null}if(t===`iframe`||t===`link`){let n=e.match(ni);if(n)return`https://www.loom.com/embed/${n[1]}`;if(/zoom\.us\/rec\/(share|play)/i.test(e)||/player\.mux\.com|stream\.mux/i.test(e)||t===`iframe`)return e}return null}function si(e,t){return e===`local`||e===`mp4`||ii(t)}function ci(e){let t=[],n=new Set,r=e=>{let r=e.src.trim();r&&!n.has(r)&&(n.add(r),t.push({...e,kind:e.kind||ri(e.src)}))};for(let t of e.videos??[])r(t);for(let t of e.icerik??[])t.tip===`video`&&t.url&&r({title:t.baslik??t.tr??t.sv??`Video`,src:t.url,kind:ri(t.url)});return t}var li=e=>{if(!Number.isFinite(e)||e<0)return`0:00`;let t=Math.floor(e),n=Math.floor(t/3600),r=Math.floor(t%3600/60),i=String(t%60).padStart(2,`0`);return n?`${n}:${String(r).padStart(2,`0`)}:${i}`:`${r}:${i}`};function ui({title:e,src:t,kind:n,poster:r}){let i=n??ri(t),a=oi(t,i),o=si(i,t)&&!a,s=ai(t,i),c=(0,_.useRef)(null),l=(0,_.useRef)(null),u=(0,_.useRef)(void 0),[d,f]=(0,_.useState)(!1),[p,m]=(0,_.useState)(!1),[h,g]=(0,_.useState)(1),[v,y]=(0,_.useState)(0),[b,x]=(0,_.useState)(0),[S,ee]=(0,_.useState)(!1),[C,w]=(0,_.useState)(!1),te=(0,_.useCallback)(()=>{ee(!1),window.clearTimeout(u.current),u.current=window.setTimeout(()=>{l.current&&!l.current.paused&&ee(!0)},2500)},[]);(0,_.useEffect)(()=>()=>window.clearTimeout(u.current),[]),(0,_.useEffect)(()=>{let e=()=>w(!!document.fullscreenElement);return document.addEventListener(`fullscreenchange`,e),()=>document.removeEventListener(`fullscreenchange`,e)},[]),(0,_.useEffect)(()=>{let e=l.current;e&&o&&(e.volume=h,e.muted=p)},[h,p,o]);let T=()=>{let e=l.current;e&&(e.paused?e.play():e.pause(),te())},ne=e=>{let t=l.current;t&&(t.currentTime=Math.max(0,Math.min(t.duration||0,t.currentTime+e)))},re=e=>{let t=l.current;if(!t||!b)return;let n=e.currentTarget.getBoundingClientRect();t.currentTime=Math.min(1,Math.max(0,(e.clientX-n.left)/n.width))*b,y(t.currentTime)},ie=async()=>{let e=c.current;if(e)try{document.fullscreenElement?await document.exitFullscreen():await e.requestFullscreen()}catch{}},ae=e=>{if(!o)return;let t=e.key;t===` `||t===`Spacebar`?(e.preventDefault(),T()):t===`ArrowLeft`?(e.preventDefault(),ne(-5)):t===`ArrowRight`?(e.preventDefault(),ne(5)):t===`ArrowUp`?(e.preventDefault(),g(e=>Math.min(1,e+.1)),m(!1)):t===`ArrowDown`?(e.preventDefault(),g(e=>Math.max(0,e-.1))):t===`f`||t===`F`?(e.preventDefault(),ie()):(t===`m`||t===`M`)&&(e.preventDefault(),m(e=>!e))};if(!o)return a?(0,F.jsxs)(`div`,{className:`vp`,ref:c,children:[(0,F.jsx)(`div`,{className:`vp-title`,children:e}),(0,F.jsx)(`iframe`,{className:`vp-frame`,src:a,title:e,allow:`accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen`,allowFullScreen:!0})]}):(0,F.jsx)(`div`,{className:`vp`,ref:c,children:(0,F.jsxs)(`div`,{className:`vp-fallback`,children:[(0,F.jsx)(`strong`,{children:e}),(0,F.jsx)(`span`,{children:`Bu bağlantı gömülemedi. Kaynağında aç:`}),(0,F.jsx)(`a`,{href:t,target:`_blank`,rel:`noreferrer`,children:t})]})});let oe=b?v/b*100:0;return(0,F.jsxs)(`div`,{className:`vp ${S?`hide-ui`:``}`,ref:c,tabIndex:0,onKeyDown:ae,onMouseMove:te,onMouseLeave:()=>d&&ee(!0),onDoubleClick:()=>void ie(),role:`region`,"aria-label":e,children:[(0,F.jsx)(`div`,{className:`vp-title`,children:e}),(0,F.jsx)(`video`,{ref:l,className:`vp-video`,src:s,poster:r,playsInline:!0,preload:`metadata`,onClick:T,onPlay:()=>{f(!0),te()},onPause:()=>{f(!1),ee(!1)},onTimeUpdate:()=>y(l.current?.currentTime??0),onDurationChange:()=>x(l.current?.duration??0),onVolumeChange:()=>{let e=l.current;e&&(g(e.volume),m(e.muted))}}),!d&&(0,F.jsx)(`button`,{className:`vp-center`,type:`button`,onClick:T,"aria-label":`Oynat`,children:(0,F.jsx)(`span`,{children:`▶`})}),(0,F.jsxs)(`div`,{className:`vp-controls`,children:[(0,F.jsx)(`div`,{className:`vp-prog`,onPointerDown:re,role:`slider`,"aria-valuemin":0,"aria-valuemax":b,"aria-valuenow":v,"aria-label":`İlerleme`,children:(0,F.jsxs)(`i`,{children:[(0,F.jsx)(`b`,{style:{width:`${oe}%`}}),(0,F.jsx)(`em`,{style:{left:`${oe}%`}})]})}),(0,F.jsxs)(`div`,{className:`vp-bar`,children:[(0,F.jsx)(`button`,{className:`vp-btn`,type:`button`,onClick:T,"aria-label":d?`Duraklat`:`Oynat`,children:d?`❚❚`:`▶`}),(0,F.jsx)(`button`,{className:`vp-btn`,type:`button`,onClick:()=>m(e=>!e),"aria-label":p?`Sesi aç`:`Sessiz`,children:p||h===0?`🔇`:`🔊`}),(0,F.jsx)(`input`,{className:`vp-vol`,type:`range`,min:0,max:1,step:.01,value:p?0:h,onChange:e=>{let t=Number(e.target.value);g(t),m(t===0)},"aria-label":`Ses`}),(0,F.jsxs)(`span`,{className:`vp-time`,children:[li(v),` / `,li(b)]}),(0,F.jsx)(`button`,{className:`vp-btn`,type:`button`,onClick:()=>void ie(),"aria-label":C?`Tam ekrandan çık`:`Tam ekran`,children:`⛶`})]})]})]})}function di({videos:e}){let t=e??[],[n,r]=(0,_.useState)(0);if(t.length===0)return null;let i=t[Math.min(n,t.length-1)];return(0,F.jsxs)(`div`,{className:`vp-list`,children:[(0,F.jsx)(`h3`,{children:`Videolar`}),t.length>1?(0,F.jsx)(`div`,{className:`vp-pick`,children:t.map((e,t)=>(0,F.jsxs)(`button`,{type:`button`,className:t===n?`on`:``,onClick:()=>r(t),children:[t===n?`▶ `:``,e.title]},e.src))}):null,(0,F.jsx)(ui,{title:i.title,src:i.src,kind:i.kind,poster:i.poster},i.src)]})}var fi={disco:`Disco`,slack:`Slack`,repo:`Repo`,yerel:`Yerel`};function pi({kaynaklar:e}){return e?.length?(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h3`,{children:`Kaynaklar`}),(0,F.jsx)(`ul`,{className:`lesson-list`,children:e.map((e,t)=>(0,F.jsxs)(`li`,{children:[(0,F.jsx)(`span`,{className:`chip`,children:fi[e.tur]}),` `,e.url?(0,F.jsx)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,children:e.yol}):(0,F.jsx)(`code`,{children:e.yol}),e.tarih?(0,F.jsxs)(`span`,{className:`muted-line`,children:[` · `,e.tarih]}):null,e.not?(0,F.jsx)(`div`,{className:`muted-line`,children:e.not}):null]},`${e.yol}-${t}`))})]}):null}function mi({bloklar:e}){return e?.length?(0,F.jsx)(F.Fragment,{children:e.map((e,t)=>(0,F.jsxs)(`div`,{className:`card icerik-blok`,children:[e.baslik?(0,F.jsx)(`h3`,{children:e.baslik}):null,e.tip===`video`&&e.url?(0,F.jsx)(ui,{title:e.baslik??e.tr??`Video`,src:e.url,kind:ri(e.url)}):e.url?(0,F.jsx)(`p`,{children:(0,F.jsx)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,children:e.url})}):null,(0,F.jsxs)(`div`,{className:`bilingual`,children:[e.sv?(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`span`,{className:`lang-tag`,children:`SV`}),(0,F.jsx)(`pre`,{className:`story`,children:e.sv})]}):null,e.tr?(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`span`,{className:`lang-tag`,children:`TR`}),(0,F.jsx)(`pre`,{className:`story`,children:e.tr})]}):null]})]},`${e.baslik??`blok`}-${t}`))}):null}function hi({lab:e}){return(0,F.jsxs)(`div`,{className:`card icerik-blok`,children:[(0,F.jsxs)(`div`,{className:`meta`,children:[(0,F.jsx)(`span`,{className:`chip accent`,children:`Slack lab`}),(0,F.jsx)(`span`,{className:`chip`,children:e.tarih}),(0,F.jsx)(`span`,{className:`chip`,children:e.kanal})]}),(0,F.jsx)(`h3`,{children:e.baslik}),(0,F.jsxs)(`p`,{className:`muted-line`,children:[e.kaynak.tarih,e.kaynak.not?` · ${e.kaynak.not}`:``]}),(0,F.jsxs)(`div`,{className:`bilingual`,children:[(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`span`,{className:`lang-tag`,children:`SV`}),(0,F.jsx)(`pre`,{className:`story`,children:e.sv})]}),(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`span`,{className:`lang-tag`,children:`TR`}),(0,F.jsx)(`pre`,{className:`story`,children:e.tr})]})]})]})}function gi({text:e}){return e?(0,F.jsx)(`div`,{className:`eksik-banner`,role:`status`,children:e}):null}var _i={tur:`repo`,yol:`~/Documents/yunus-examination-secure-coding/EXAMINATION.md`,not:`Resmi sınav metni, birebir.`},vi=[{tip:`metin`,baslik:`Översikt / Genel bakış`,sv:`Examinationen är individuell och praktisk. Du arbetar i ett eget privat Git-repo med en version av SecureHub som innehåller fem nya eller ändrade funktioner, område A–E.

För varje område får du veta:
- vilken funktionalitet som ska fungera;
- vilka säkerhetsegenskaper implementationen ska upprätthålla;
- att den givna implementationen inte fullt ut upprätthåller dessa egenskaper.

Du får däremot inte veta exakt hur bristen ser ut, var i koden den finns eller hur den ska åtgärdas. Det är din uppgift att ta reda på det.

Du arbetar enligt kursens modell:

Identifiera → Påvisa → Åtgärda → Verifiera

Examinationen är inte ett pentest eller en CTF. Du behöver inte leta efter sårbarheter utanför område A–E, och det finns inga dolda bonusproblem.

Kända undervisningssårbarheter (V01–V08) är redan åtgärdade i examinationsversionen.`,tr:`Sınav bireysel ve uygulamalıdır. Kendi özel Git reponuzda, A–E alanlarını içeren beş yeni veya değiştirilmiş işleve sahip bir SecureHub sürümü üzerinde çalışırsınız.

Her alan için şunlar size söylenir:
- hangi işlevin çalışması gerektiği;
- uygulamanın hangi güvenlik özelliklerini sağlaması gerektiği;
- verilen uygulamanın bu özellikleri tam olarak sağlamadığı.

Ancak eksiğin tam olarak nasıl göründüğü, kodda nerede olduğu veya nasıl giderileceği söylenmez. Bunu bulmak sizin görevinizdir.

Kurs modeline göre çalışırsınız:

Tanımla → Göster → Düzelt → Doğrula

Sınav bir pentest veya CTF değildir. A–E dışındaki açıklıkları aramanız gerekmez ve gizli bonus problem yoktur.

Bilinen öğretim açıklıkları (V01–V08) sınav sürümünde zaten giderilmiştir.`},{tip:`metin`,baslik:`Inlämning / Teslim`,sv:`Ditt repo är privat och syns bara för dig och kursansvariga på Technigo. Du får det i början av kursvecka 3. Arbeta och committa löpande.

Vid deadline söndag 13 december 2026 kl. 23.59 låses repot för ändringar. Det som då finns på main är det som bedöms.

Repot ska då innehålla:
1. Din slutliga kod.
2. Dina egna tester för område A–E i tests/exam/A.test.ts till tests/exam/E.test.ts.
3. En ifylld EXAM_NOTES.md.

Mer än så behöver du inte lämna in. Antal commits, commit-meddelanden och branch-strategi bedöms inte.`,tr:`Reponuz özeldir; yalnızca sizin ve Technigo’daki ders sorumlularının görebileceği şekilde. Kursun 3. haftasının başında size verilir. Sürekli çalışın ve commit atın.

Teslim tarihi pazar 13 Aralık 2026 saat 23.59’da repo değişikliklere kilitlenir. O anda main’de ne varsa o değerlendirilir.

Repoda o anda şunlar bulunmalıdır:
1. Son kodunuz.
2. A–E alanları için kendi testleriniz: tests/exam/A.test.ts … tests/exam/E.test.ts.
3. Doldurulmuş bir EXAM_NOTES.md.

Bundan fazlasını teslim etmeniz gerekmez. Commit sayısı, commit iletileri ve dal stratejisi değerlendirilmez.`},{tip:`metin`,baslik:`Bedömning / Değerlendirme`,sv:`Godkänt (G)
Samtliga fem områden ska vara uppfyllda. För varje område gäller att:
- implementationen upprätthåller säkerhetsegenskapen;
- avsedd funktionalitet fungerar och de publika testerna passerar;
- du har identifierat grundorsaken och påvisat den reproducerbart;
- åtgärden hanterar grundorsaken, inte bara ett enskilt exempel;
- du har positiva och negativa tester som visar både säkerhetsbeteende och normal funktion;
- EXAM_NOTES.md motiverar dina val tekniskt korrekt och beskriver relevanta begränsningar.

Du behöver inte hitta eller åtgärda andra säkerhetsproblem i SecureHub än de som ingår i område A–E.

Väl godkänt (VG)
VG förutsätter att kraven för G är uppfyllda och visas genom genomgående högre kvalitet i samma arbete, exempelvis:
- tydlig identifiering av grundorsak och tillitsgränser;
- robusta, väl avgränsade och svårkringgångna kontroller;
- relevant försvar på djupet där det ger verkligt värde;
- tester som uttrycker säkerhetsegenskapen snarare än en specifik implementation, inklusive relevanta edge cases;
- precisa resonemang om vad lösningen garanterar och inte garanterar.

VG ges inte för antal tester, mängd kod, extra hittade sårbarheter eller refaktorering utan säkerhetsmässigt syfte.

Icke godkänt (IG)
IG ges om kraven för G inte är uppfyllda, exempelvis om en säkerhetsegenskap fortfarande kan brytas, om obligatorisk funktionalitet har brutits eller om identifiering, påvisande eller verifiering saknas.

Komplettering
Examinationen har två försök. Vid IG får du återkoppling kopplad till de delar som inte är uppfyllda. En komplettering kan ge vilket betyg som helst, även VG. Ett redan satt G kan däremot inte höjas till VG. Kompletteringen ska lämnas in senast två veckor efter att betyget IG har meddelats.

Muntlig verifiering
Muntlig verifiering är inget obligatoriskt moment. Den används bara om något i en inlämning behöver förtydligas, till exempel om anteckningarna och koden inte stämmer överens.`,tr:`Geçer (G)
Beş alanın tümü karşılanmalıdır. Her alan için:
- uygulama güvenlik özelliğini sağlar;
- amaçlanan işlev çalışır ve herkese açık testler geçer;
- kök nedeni tanımlamış ve tekrarlanabilir biçimde göstermişsinizdir;
- düzeltme yalnızca tek bir örneği değil, kök nedeni ele alır;
- hem güvenlik davranışını hem normal işlevi gösteren pozitif ve negatif testleriniz vardır;
- EXAM_NOTES.md seçimlerinizi teknik olarak doğru gerekçelendirir ve ilgili sınırları anlatır.

A–E dışındaki başka güvenlik sorunlarını bulmanız veya düzeltmeniz gerekmez.

İyi geçer (VG)
VG, G koşullarının karşılanmasını ve aynı işte tutarlı biçimde daha yüksek niteliği gerektirir, örneğin:
- kök nedenin ve güven sınırlarının açıkça tanımlanması;
- sağlam, iyi sınırlanmış ve aşılması zor kontroller;
- gerçek değer kattığı yerde derinlemesine savunma;
- belirli bir uygulamadan çok güvenlik özelliğini ifade eden testler, ilgili uç durumlar dahil;
- çözümün neyi garanti edip etmediğine dair kesin gerekçe.

VG; test sayısı, kod miktarı, ekstra bulunan açıklıklar veya güvenlik amacı olmayan yeniden düzenleme için verilmez.

Kalır (IG)
G koşulları karşılanmazsa verilir; örneğin bir güvenlik özelliği hâlâ bozulabiliyorsa, zorunlu işlev kırılmışsa ya da tanımlama, gösterme veya doğrulama eksikse.

Bütünleme
Sınavın iki hakkı vardır. IG’de karşılanmayan bölümlere bağlı geri bildirim alırsınız. Bütünleme herhangi bir not getirebilir, VG dahil. Verilmiş bir G, VG’ye yükseltilemez. Bütünleme, IG notunun bildirilmesinden en geç iki hafta sonra teslim edilmelidir.

Sözlü doğrulama
Sözlü doğrulama zorunlu bir aşama değildir. Yalnızca bir teslimde bir şeyin netleştirilmesi gerektiğinde kullanılır; örneğin notlar ile kod uyuşmuyorsa.`},{tip:`metin`,baslik:`Miljö, AI-regler, avgränsningar / Ortam, AI kuralları, kapsam`,sv:`Teknisk miljö: TypeScript, Express, SQLite, EJS. Node 22 eller senare. Vitest och Supertest.

Kom igång: npm install, npm run db:reset, npm test, npm run dev (http://127.0.0.1:3000).

Testkonton (inloggning med e-post, fiktiva träningskonton):
- alice@example.test / user / SecureHub!Alice1 — äger ärende 101 och 102 samt faktura 1001–1003
- bob@example.test / user / SecureHub!Bob1 — äger ärende 201 och 202 samt faktura 2001 och 2002
- sara.support@example.test / support / SecureHub!Sara1 — äger faktura 3001
- admin@example.test / admin / SecureHub!Admin1

AI-verktyg: Technigos regler i Studenthandboken gäller: du får använda AI-verktyg för idéer och felsökning, men allt du lämnar in ska vara ditt eget arbete och något du kan förklara. Du måste kunna förklara varje ändring du gjort och varför den upprätthåller säkerhetsegenskapen. Om det vid en muntlig verifiering framgår att du inte kan det, bedöms området som ej uppfyllt.

Avgränsningar (ingår inte): CSRF, rate limiting, MFA, lösenordsåterställning, TLS och driftsättning, extern secrets manager, produktionsklar session store, beroendehantering, CI, hotmodellering och formell riskbedömning.

Frågor ställs i klasskanalen #cyber-for-devs-fall-2026 på Slack. Frågor som innehåller din egen examinationskod skickar du som direktmeddelande till kursansvarig, inte i kanalen. Frågor om var bristerna finns besvaras inte.`,tr:`Teknik ortam: TypeScript, Express, SQLite, EJS. Node 22 veya daha yeni. Vitest ve Supertest.

Başlangıç: npm install, npm run db:reset, npm test, npm run dev (http://127.0.0.1:3000).

Test hesapları (e-posta ile giriş, kurgusal alıştırma hesapları):
- alice@example.test / user / SecureHub!Alice1 — talep 101 ve 102 ile fatura 1001–1003 ona aittir
- bob@example.test / user / SecureHub!Bob1 — talep 201 ve 202 ile fatura 2001 ve 2002 ona aittir
- sara.support@example.test / support / SecureHub!Sara1 — fatura 3001 ona aittir
- admin@example.test / admin / SecureHub!Admin1

AI araçları: Technigo Öğrenci El Kitabı geçerlidir: fikir ve hata ayıklama için AI kullanabilirsiniz, ancak teslim ettiğiniz her şey kendi işiniz olmalı ve açıklayabilmelisiniz. Yaptığınız her değişikliği ve bunun güvenlik özelliğini neden sağladığını açıklayabilmelisiniz. Sözlü doğrulamada bunu yapamadığınız anlaşılırsa alan karşılanmamış sayılır.

Kapsam dışı: CSRF, hız sınırlama, MFA, parola sıfırlama, TLS ve dağıtım, harici sır yöneticisi, üretime hazır oturum deposu, bağımlılık yönetimi, CI, tehdit modelleme ve resmi risk değerlendirmesi.

Sorular Slack’te #cyber-for-devs-fall-2026 sınıf kanalına yazılır. Kendi sınav kodunuzu içeren sorular kanala değil, ders sorumlusuna özel ileti olarak gider. Eksiğin nerede olduğu soruları yanıtlanmaz.`}],yi=[{id:`A`,baslikOrijinal:`Export av valda fakturor`,senaryo:{sv:`En användare kan välja flera fakturor och exportera dem tillsammans i en och samma begäran.`,tr:`Bir kullanıcı birden fazla fatura seçip bunları tek bir istekte birlikte dışa aktarabilir.`},kontrakt:{sv:`Route: POST /invoices/export
Request: JSON-body { "invoiceIds": [1001, 1003] } med 1–20 positiva heltal
Response vid lyckad export: 200 med JSON
{ "invoices": [{ "id", "invoice_number", "amount_cents", "status", "billing_note" }] },
sorterad på id stigande och utan dubbletter
Response vid obehörig begäran: 403 med { "error": "forbidden" }, utan innehåll från någon faktura
Response vid ogiltigt ID-format: 400 med { "error": "invalid_request" }
Response när en faktura inte finns: 404 med { "error": "not_found" }

Behörighetsmatris
- user: Endast egna fakturor
- support: Endast egna fakturor
- admin: Samtliga fakturor`,tr:`Route: POST /invoices/export
İstek: JSON gövde { "invoiceIds": [1001, 1003] }, 1–20 pozitif tam sayı
Başarılı export yanıtı: 200 ve JSON
{ "invoices": [{ "id", "invoice_number", "amount_cents", "status", "billing_note" }] },
id’ye göre artan sıralı, tekrarsız
Yetkisiz istek: 403 ve { "error": "forbidden" }, hiçbir faturanın içeriği yok
Geçersiz ID biçimi: 400 ve { "error": "invalid_request" }
Fatura yoksa: 404 ve { "error": "not_found" }

Yetki matrisi
- user: Yalnızca kendi faturaları
- support: Yalnızca kendi faturaları
- admin: Tüm faturalar`},guvenlik:{sv:`Varje faktura som lämnas ut ska vara behörighetskontrollerad på serversidan mot den inloggade användaren.

En begäran som innehåller minst en faktura som användaren inte får läsa ska fail securely: ingen information från den obehöriga fakturan får lämnas ut.

Behörigheten får inte bero på vilka länkar som visas i gränssnittet, klientskickade ägar-ID:n, ordningen på fakturorna eller att andra fakturor i samma begäran var behöriga.`,tr:`Dışarı verilen her fatura, sunucu tarafında oturum açmış kullanıcıya karşı yetki kontrolünden geçmelidir.

Kullanıcının okuma yetkisi olmayan en az bir fatura içeren bir istek fail securely davranmalıdır: yetkisiz faturadan hiçbir bilgi verilmemelidir.

Yetki; arayüzde hangi bağlantıların göründüğüne, istemcinin gönderdiği sahip kimliklerine, faturaların sırasına veya aynı istekteki diğer faturaların yetkili olmasına bağlı olmamalıdır.`},islev:{sv:`- Exportera en egen faktura.
- Exportera flera egna fakturor i samma begäran.
- En admin kan exportera fakturor som tillhör olika användare.
- Exportformatet är deterministiskt.
- Felaktigt formaterade ID:n hanteras kontrollerat.`,tr:`- Kendi faturasını dışa aktarmak.
- Aynı istekte birden fazla kendi faturasını dışa aktarmak.
- Bir admin, farklı kullanıcılara ait faturaları dışa aktarabilir.
- Export biçimi deterministiktir.
- Hatalı biçimlenmiş ID’ler kontrollü şekilde ele alınır.`}},{id:`B`,baslikOrijinal:`Avancerad sökning bland ärenden`,senaryo:{sv:`En utökad sökfunktion låter användaren kombinera fritextsökning, statusfilter, sorteringskolumn och sorteringsriktning.`,tr:`Genişletilmiş arama, serbest metin, durum filtresi, sıralama sütunu ve sıralama yönünü birleştirmeye izin verir.`},kontrakt:{sv:`Route: GET /tickets/search
Response: 200 med JSON
{ "tickets": [{ "id", "title", "status", "owner_user_id", "created_at" }] }

Parametrar:
- q: Fritext
- status: open, closed (utelämnad = inget statusfilter)
- sort: created_at, title, status (standard created_at)
- dir: asc, desc (standard desc)

Ej tillåtet värde för status, sort eller dir: besvaras med 400 och { "error": "invalid_parameter" }.`,tr:`Route: GET /tickets/search
Yanıt: 200 ve JSON
{ "tickets": [{ "id", "title", "status", "owner_user_id", "created_at" }] }

Parametreler:
- q: Serbest metin
- status: open, closed (atlanırsa durum filtresi yok)
- sort: created_at, title, status (varsayılan created_at)
- dir: asc, desc (varsayılan desc)

status, sort veya dir için izin verilmeyen değer: 400 ve { "error": "invalid_parameter" }.`},guvenlik:{sv:`Det som skickas i requesten får bara påverka sökningens värden, aldrig hur SQL-frågan är uppbyggd.

- Söktext behandlas alltid som något att söka efter, aldrig som en del av SQL-frågan.
- Val som påverkar frågans uppbyggnad får bara komma från en fast lista med tillåtna värden. Allt annat avvisas med 400 innan något skickas till databasen.
- En vanlig användare ser bara sina egna ärenden, oavsett vilka parametrar som skickas. Support och admin ser alla ärenden.`,tr:`İstekte gönderilenler yalnızca aramanın değerlerini etkileyebilir, SQL sorgusunun nasıl kurulduğunu asla etkileyemez.

- Arama metni her zaman aranacak bir değer olarak işlenir, hiçbir zaman SQL sorgusunun bir parçası olarak değil.
- Sorgunun yapısını etkileyen seçimler yalnızca sabit bir izinli değer listesinden gelebilir. Diğer her şey, veritabanına bir şey gönderilmeden önce 400 ile reddedilir.
- Sıradan bir kullanıcı, hangi parametreler gönderilirse gönderilsin yalnızca kendi taleplerini görür. Support ve admin tüm talepleri görür.`},islev:{sv:`- Vanlig fritextsökning, även med apostrofer och andra vanliga specialtecken.
- Filtrering på dokumenterade statusar.
- Sortering på de dokumenterade fälten, stigande och fallande.
- Korrekt rollbaserat resultat.`,tr:`- Olağan serbest metin araması, kesme işareti ve diğer yaygın özel karakterlerle de.
- Belgelenmiş durumlara göre süzme.
- Belgelenmiş alanlara göre artan ve azalan sıralama.
- Role göre doğru sonuç.`}},{id:`C`,baslikOrijinal:`Byte av lösenord`,senaryo:{sv:`En inloggad användare kan byta sitt eget lösenord genom att ange nuvarande och nytt lösenord.`,tr:`Oturum açmış bir kullanıcı, mevcut ve yeni parolayı girerek kendi parolasını değiştirebilir.`},kontrakt:{sv:`Route: POST /account/password
Request: current_password och new_password, som formulärfält eller JSON
Lyckat byte: 200 med { "status": "ok" }
Fel nuvarande lösenord: 400 med { "error": "invalid_current_password" }, ingenting ändras
Nytt lösenord kortare än 12 tecken: 400 med { "error": "invalid_new_password" }, ingenting ändras`,tr:`Route: POST /account/password
İstek: current_password ve new_password, form alanı veya JSON olarak
Başarılı değişiklik: 200 ve { "status": "ok" }
Yanlış mevcut parola: 400 ve { "error": "invalid_current_password" }, hiçbir şey değişmez
Yeni parola 12 karakterden kısaysa: 400 ve { "error": "invalid_new_password" }, hiçbir şey değişmez`},guvenlik:{sv:`- Endast den inloggade användarens eget konto får ändras. Identiteten härleds från servern, inte från klienten.
- Nuvarande lösenord verifieras innan ändringen genomförs.
- Det nya lösenordet lagras med applikationens etablerade säkra lösenordshashning.
- Lösenord i klartext lagras inte, returneras inte i response och skrivs inte till loggen.
- Efter ett lyckat byte fungerar det nya lösenordet för inloggning, och det gamla gör det inte.`,tr:`- Yalnızca oturum açmış kullanıcının kendi hesabı değiştirilebilir. Kimlik istemciden değil, sunucudan türetilir.
- Değişiklik yapılmadan önce mevcut parola doğrulanır.
- Yeni parola, uygulamanın yerleşik güvenli parola hash’i ile saklanır.
- Açık metin parolalar saklanmaz, yanıtta döndürülmez ve loga yazılmaz.
- Başarılı bir değişiklikten sonra yeni parola girişte çalışır, eski çalışmaz.`},islev:{sv:`- Korrekt nuvarande lösenord och giltigt nytt lösenord genomför bytet.
- Fel nuvarande lösenord ändrar ingenting.
- Den aktuella sessionen fortsätter representera samma användare.
- Övrig kontodata påverkas inte.

Att ogiltigförklara andra aktiva sessioner ingår inte i kraven.`,tr:`- Doğru mevcut parola ve geçerli yeni parola değişikliği gerçekleştirir.
- Yanlış mevcut parola hiçbir şeyi değiştirmez.
- Geçerli oturum aynı kullanıcıyı temsil etmeye devam eder.
- Diğer hesap verileri etkilenmez.

Diğer etkin oturumları geçersiz kılmak gereksinimlere dahil değildir.`}},{id:`D`,baslikOrijinal:`Operativ diagnostik`,senaryo:{sv:`SecureHub har en diagnostikfunktion som en administratör kan använda vid lokal felsökning.`,tr:`SecureHub’ın, bir yöneticinin yerel hata ayıklamada kullanabileceği bir diagnostik işlevi vardır.`},kontrakt:{sv:`Route: GET /admin/diagnostics
Aktivering: konfigurationsnyckeln DIAGNOSTICS_ENABLED=true (exakt strängen true; fältet heter diagnosticsEnabled i AppConfig)
Tillåtna fält i response:
- environment: Applikationsmiljö
- database: Databasstatus, ok eller error
- version: Applikationsversion, från package.json

När funktionen inte är aktiverad: 404
Ej behörig roll: 403
Internt fel: 500 med { "error": "internal_error" }, och en logghändelse diagnostics_failed på serversidan`,tr:`Route: GET /admin/diagnostics
Etkinleştirme: yapılandırma anahtarı DIAGNOSTICS_ENABLED=true (tam olarak true dizgesi; AppConfig’te alan adı diagnosticsEnabled)
Yanıtta izinli alanlar:
- environment: Uygulama ortamı
- database: Veritabanı durumu, ok veya error
- version: Uygulama sürümü, package.json’dan

İşlev etkin değilse: 404
Yetkisiz rol: 403
İç hata: 500 ve { "error": "internal_error" }, sunucu tarafında diagnostics_failed log olayı`},guvenlik:{sv:`- Diagnostiken är avstängd som standard och aktiveras endast genom den explicita konfigurationsnyckeln.
- När den är aktiverad får endast admin använda den.
- Response innehåller endast de tillåtna fälten ovan. Den exponerar inte session secret, integrationsnycklar, databasens filsökväg, andra hemligheter, stack traces eller råa interna felmeddelanden.
- Vid ett oväntat fel får klienten ett generiskt fel, medan tillräcklig information för felsökning loggas på serversidan.
- Serverloggen innehåller inte hela konfigurationen eller andra hemligheter.`,tr:`- Diagnostik varsayılan olarak kapalıdır ve yalnızca açık yapılandırma anahtarıyla açılır.
- Açıkken yalnızca admin kullanabilir.
- Yanıt yalnızca yukarıdaki izinli alanları içerir. Session secret, entegrasyon anahtarları, veritabanı dosya yolu, başka sırlar, yığın izleri veya ham iç hata iletileri açığa çıkmaz.
- Beklenmeyen bir hatada istemci genel bir hata alır; hata ayıklama için yeterli bilgi sunucu tarafında loglanır.
- Sunucu logu tüm yapılandırmayı veya başka sırları içermez.`},islev:{sv:`- Otillgänglig när den inte uttryckligen aktiverats.
- Användbar för en admin när den är aktiverad.
- Ett internt fel går att felsöka utifrån serverloggen.`,tr:`- Açıkça etkinleştirilmediyse erişilemez.
- Etkinken bir admin için kullanılabilir.
- Bir iç hata, sunucu logundan ayıklanabilir.`}},{id:`E`,baslikOrijinal:`Förhandsgranskning av kommentar`,senaryo:{sv:`Innan en kommentar på ett ärende sparas kan användaren förhandsgranska texten. Förhandsgranskningen visar exakt den text användaren angett men sparar ingenting.

Den nuvarande implementationen innehåller en tidigare säkerhetshärdning. Din uppgift är även att tekniskt granska om den faktiskt upprätthåller säkerhetsegenskapen.`,tr:`Bir talep yorumu kaydedilmeden önce kullanıcı metni önizleyebilir. Önizleme, kullanıcının yazdığı metni aynen gösterir ama hiçbir şey kaydetmez.

Mevcut uygulamada daha önceki bir güvenlik sertleştirmesi vardır. Görevin, bunun güvenlik özelliğini gerçekten sağlayıp sağlamadığını teknik olarak incelemektir.`},kontrakt:{sv:`Route: POST /tickets/:id/comments/preview
Request: formulärfältet body
Response: en HTML-sida (src/views/comment-preview.ejs) som visar texten på tre ställen: i elementinnehållet i <div class="comment-preview">, i attributet data-preview på den omgivande behållaren, och i value på det dolda fältet <input name="body">
Ingen åtkomst till ärendet: 403. Ärendet finns inte: 404`,tr:`Route: POST /tickets/:id/comments/preview
İstek: form alanı body
Yanıt: metni üç yerde gösteren bir HTML sayfası (src/views/comment-preview.ejs): <div class="comment-preview"> öğe içeriğinde, çevresindeki kabın data-preview özniteliğinde ve gizli <input name="body"> alanının value değerinde
Talebe erişim yoksa: 403. Talep yoksa: 404`},guvenlik:{sv:`Allt som användaren skriver i kommentaren ska visas som vanlig text och aldrig tolkas som HTML eller kod. När texten skrivs ut i HTML ska den kodas (output encoding) på rätt sätt för just det ställe där den hamnar. Texten får inte kunna ändra sidans HTML-struktur eller köras som skript.

En åtgärd som bara blockerar vissa taggar, tecken eller kända payloads räcker inte om den inte garanterar egenskapen för output-kontexten.`,tr:`Kullanıcının yoruma yazdığı her şey düz metin olarak gösterilmeli, hiçbir zaman HTML veya kod olarak yorumlanmamalıdır. Metin HTML’e yazılırken, bulunduğu bağlama uygun şekilde kodlanmalıdır (output encoding). Metin, sayfanın HTML yapısını değiştirememeli veya betik olarak çalışamamalıdır.

Yalnızca bazı etiketleri, karakterleri veya bilinen yükleri engelleyen bir önlem, çıktı bağlamı için özelliği garanti etmiyorsa yetmez.`},islev:{sv:`- Vanlig text visas korrekt.
- Tecken som <, >, ', " och & visas för användaren som text.
- Ingen kommentar sparas.
- Funktionen följer normal inloggning och ärendebehörighet.`,tr:`- Sıradan metin doğru gösterilir.
- <, >, ', " ve & karakterleri kullanıcıya metin olarak görünür.
- Hiçbir yorum kaydedilmez.
- İşlev, olağan giriş ve talep yetkisini izler.`}}];function bi(e){return yi.find(t=>t.id===e)}function xi(){let{progress:e}=kr();return(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`section`,{className:`hero`,children:[(0,F.jsx)(`h1`,{children:`Sınav A–E tahtası`}),(0,F.jsx)(`p`,{children:`Resmi metin EXAMINATION.md’den birebir İsveççe + tam Türkçe çeviri. Checklist ve savunma soruları öğrenme içindir. Kod düzeltmeleri sınav reposunda yapılır. Teslim (güvenli): 13 Aralık 2026 22:00, main kilitlenir. Bazı sayfalar 23:59 der; 22:00’ı esas al.`}),(0,F.jsxs)(`p`,{className:`muted-line`,children:[`Kaynak: `,_i.yol]})]}),(0,F.jsx)(`h2`,{className:`section-title`,children:`Resmi sınav çerçevesi`}),(0,F.jsx)(mi,{bloklar:vi}),(0,F.jsxs)(`div`,{className:`card`,style:{margin:`1rem 0`},children:[(0,F.jsx)(`h3`,{children:`Yol gösterici milestonelar (notu etkilemez)`}),(0,F.jsx)(`ul`,{className:`lesson-list`,children:er.map(e=>(0,F.jsxs)(`li`,{children:[`Efter vecka `,e.afterWeek,`: `,e.sv,(0,F.jsxs)(`div`,{className:`muted-line`,children:[`Hafta `,e.afterWeek,` sonunda: `,e.tr]})]},e.afterWeek))})]}),(0,F.jsx)(`div`,{className:`grid`,children:jr.map(t=>{let n=e.examChecks[t.id]??[],r=n.length===t.checklist.length&&n.every(Boolean),i=e.examDefense[t.id],a=bi(t.id);return(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsxs)(`div`,{className:`meta`,children:[(0,F.jsxs)(`span`,{className:`chip accent`,children:[`Alan `,t.id]}),r?(0,F.jsx)(`span`,{className:`chip ok`,children:`Checklist OK`}):null,i?(0,F.jsx)(`span`,{className:`chip ok`,children:`Savunma OK`}):null]}),(0,F.jsx)(`h3`,{children:t.title}),a?(0,F.jsx)(`p`,{className:`muted-line`,children:a.baslikOrijinal}):null,(0,F.jsx)(`p`,{children:(0,F.jsx)(`code`,{children:t.route})}),(0,F.jsx)(N,{className:`btn`,to:`/sinav/${t.id}`,children:`Aç`})]},t.id)})})]})}function Si(){let{areaId:e}=xt(),t=jr.find(t=>t.id===e),n=e?bi(e):void 0,{progress:r,toggleExamCheck:i,markDefense:a}=kr(),[o,s]=(0,_.useState)(null),[c,l]=(0,_.useState)(!1);if(!t)return(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`p`,{children:`Alan yok`}),(0,F.jsx)(N,{to:`/sinav`,children:`Geri`})]});let u=r.examChecks[t.id]??Array(t.checklist.length).fill(!1);return(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`section`,{className:`hero`,children:[(0,F.jsxs)(`h1`,{children:[`Alan `,t.id,`: `,t.title]}),n?(0,F.jsx)(`p`,{className:`muted-line`,children:n.baslikOrijinal}):null,(0,F.jsx)(`p`,{children:(0,F.jsx)(`code`,{children:t.route})}),(0,F.jsx)(N,{className:`btn ghost`,to:`/sinav`,children:`← Tahta`})]}),n?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`h2`,{className:`section-title`,children:`Resmi metin (EXAMINATION.md)`}),(0,F.jsx)(mi,{bloklar:[{tip:`metin`,baslik:`Scenario / Senaryo`,sv:n.senaryo.sv,tr:n.senaryo.tr},{tip:`metin`,baslik:`Kontrakt / Sözleşme`,sv:n.kontrakt.sv,tr:n.kontrakt.tr},{tip:`metin`,baslik:`Säkerhetsegenskap / Güvenlik özelliği`,sv:n.guvenlik.sv,tr:n.guvenlik.tr},{tip:`metin`,baslik:`Avsedd funktionalitet / Amaçlanan işlev`,sv:n.islev.sv,tr:n.islev.tr}]})]}):null,(0,F.jsxs)(`div`,{className:`grid`,children:[(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h3`,{children:`Çalışma özeti (öğrenme notu)`}),(0,F.jsx)(`p`,{children:t.property}),(0,F.jsx)(`h3`,{children:`İpucu (öğrenme)`}),(0,F.jsx)(`p`,{children:t.vulnerabilityHint}),(0,F.jsx)(`h3`,{children:`Düzeltme özeti`}),(0,F.jsx)(`p`,{children:t.fixSummary}),(0,F.jsx)(`div`,{className:`meta`,children:t.labs.map(e=>(0,F.jsxs)(`span`,{className:`chip`,children:[`Lab `,e,` (Disco V`,e+4,`)`]},e))})]}),(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h3`,{children:`Checklist — Tanımla → Göster → Düzelt → Doğrula`}),t.checklist.map((e,n)=>(0,F.jsxs)(`label`,{className:`check`,children:[(0,F.jsx)(`input`,{type:`checkbox`,checked:!!u[n],onChange:()=>i(t.id,n,t.checklist.length)}),(0,F.jsx)(`span`,{children:e})]},e))]}),(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h3`,{children:`Savunma quiz’i`}),(0,F.jsx)(`p`,{children:`Sözlü doğrulamada bunları açıklayabilmelisin.`}),(0,F.jsx)(`div`,{className:`options`,children:t.defenseQuestions.map(e=>(0,F.jsx)(`button`,{type:`button`,className:`option ${c&&o===e.id?`correct`:``}`,onClick:()=>{s(e.id),l(!0),a(t.id)},children:e.text},e.id))}),c&&o?(0,F.jsx)(`div`,{className:`feedback`,children:t.defenseQuestions.find(e=>e.id===o)?.explain}):null]})]})]})}function Ci(){let{progress:e,toggleAiReport:t}=kr(),n=e.aiReport.filter(Boolean).length;return(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`section`,{className:`hero`,children:[(0,F.jsx)(`h1`,{children:`AI Native kampanyası`}),(0,F.jsx)(`p`,{children:`Prompt, spec→kod→test, takım ve VG kriterleri. Bireysel rapor checklist’i Disco teslimi içindir.`})]}),(0,F.jsx)(`div`,{className:`grid`,style:{marginBottom:`1rem`},children:Mr.map(t=>{let n=e.completedAi.includes(t.id);return(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsxs)(`div`,{className:`meta`,children:[(0,F.jsx)(`span`,{className:`chip accent`,children:t.topic}),n?(0,F.jsx)(`span`,{className:`chip ok`,children:`Bitti`}):null]}),(0,F.jsx)(`h3`,{children:t.title}),(0,F.jsx)(N,{className:`btn`,to:`/ai-native/${t.id}`,children:`Oyna`})]},t.id)})}),(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsxs)(`h2`,{children:[`Bireysel rapor checklist (`,n,`/`,Nr.length,`)`]}),Nr.map((n,r)=>(0,F.jsxs)(`label`,{className:`check`,children:[(0,F.jsx)(`input`,{type:`checkbox`,checked:!!e.aiReport[r],onChange:()=>t(r)}),(0,F.jsx)(`span`,{children:n})]},n)),(0,F.jsx)(`p`,{className:`footer-note`,children:`Dosya: Documents/kundportal-grupp8/individuell-redovisning-yunus-dogan.md — Disco’ya yükle, takım reposuna koyma.`})]})]})}function wi(){let{levelId:e}=xt(),t=_t(),{completeAi:n}=kr(),r=Mr.find(t=>t.id===e);return r?(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`section`,{className:`hero`,children:[(0,F.jsx)(`h1`,{children:r.title}),(0,F.jsx)(`p`,{children:r.topic}),(0,F.jsx)(N,{className:`btn ghost`,to:`/ai-native`,children:`← AI Native`})]}),(0,F.jsx)(Zr,{levelId:r.id,steps:r.steps,onComplete:()=>{n(r.id),t(`/ai-native`)}})]}):(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`p`,{children:`Seviye yok`}),(0,F.jsx)(N,{to:`/ai-native`,children:`Geri`})]})}var Ti=null,Ei=!0,Di=!0;function Oi(e,t){Ei=e,Di=t}function ki(e,t,n,r=`sine`,i=.15){if(Ei)try{Ti??=new AudioContext;let a=Ti.createOscillator(),o=Ti.createGain(),s=Ti.currentTime+t;a.type=r,a.frequency.value=e,o.gain.setValueAtTime(i,s),o.gain.exponentialRampToValueAtTime(1e-4,s+n),a.connect(o).connect(Ti.destination),a.start(s),a.stop(s+n)}catch{}}function Ai(e){Di&&`vibrate`in navigator&&navigator.vibrate(e)}var ji={tap:()=>ki(520,0,.05,`triangle`,.08),correct:e=>{let t=520+Math.min(e,6)*60;ki(t,0,.12,`triangle`),ki(t*1.5,.09,.18,`triangle`),Ai(20)},wrong:()=>{ki(200,0,.2,`sawtooth`,.1),ki(150,.12,.25,`sawtooth`,.1),Ai([60,40,60])},win:()=>{[523,659,784,1047].forEach((e,t)=>ki(e,t*.12,.25,`triangle`)),Ai([30,30,80])},lose:()=>{[392,330,262].forEach((e,t)=>ki(e,t*.18,.3,`sine`))},bell:()=>{ki(880,0,.4,`sine`),ki(1175,.35,.6,`sine`),Ai([200,100,200])}},Mi={7:[{id:`v7:q1`,title:`V7 · 01 · Kolla vad du kan`,prompt:`SecureHub’a giriş yaptın. Sunucunun kim olduğunu bilmesi için tarayıcı her istekte ne gönderir?`,promptSv:`Du har loggat in i SecureHub. Vad skickar webbläsaren med vid varje begäran, så att servern vet vem du är?`,options:[{text:`Her seferinde e-postan ve parolan`,sv:`Din e-post och ditt lösenord, varje gång`,correct:!1},{text:`Rastgele bir oturum kimliği (session-id) taşıyan bir oturum çerezi`,sv:`En sessionskaka med ett slumpmässigt session-id`,correct:!0},{text:`URL’deki kullanıcı kimliğin`,sv:`Ditt användar-id i URL:en`,correct:!1},{text:`Gizli bir form alanındaki rolün`,sv:`Din roll i ett dolt formulärfält`,correct:!1}],explain:"Girişte sunucu bir oturum (session) oluşturur ve `connect.sid` çerezini geri gönderir. Tarayıcı bunu otomatik olarak her istekle birlikte yollar. Sunucu session-id’ye bakar ve `userId`’yi kendi tarafında bulur.",explainSv:"Vid inloggning skapar servern en session och skickar tillbaka kakan `connect.sid`. Webbläsaren skickar med den automatiskt. Servern slår upp session-id:t och hittar `userId` på sin sida."},{id:`v7:q2`,title:`V7 · 01 · Kolla vad du kan`,prompt:"SecureHub’a giriş yaptığında `userId` nerede saklanır?",promptSv:"Var finns `userId` lagrat när du är inloggad i SecureHub?",options:[{text:`Çerezin içinde, düz metin olarak`,sv:`I kakan, i klartext`,correct:!1},{text:`Tarayıcının localStorage’ında`,sv:`I webbläsarens localStorage`,correct:!1},{text:`Sunucu tarafında, oturum deposunda. Çerez sadece imzalı bir session-id taşır`,sv:`På serversidan, i sessionslagret. Kakan innehåller bara ett signerat session-id`,correct:!0},{text:`Veritabanının users tablosunda, IP adresine bağlı olarak`,sv:`I databasens users-tabell, kopplat till din IP-adress`,correct:!1}],explain:"`express-session` ile oturum verisi sunucuda durur. Çerez sadece ona açılan bir anahtardır. İmza sayesinde istemci kendi uydurduğu bir kimliği kabul ettiremez.",explainSv:"Med `express-session` ligger sessionsdatan på servern. Kakan är bara en nyckel till den. Signaturen gör att klienten inte kan hitta på ett eget id och få det godkänt."},{id:`v7:q3`,title:`V7 · 01 · Kolla vad du kan`,prompt:`Bu middleware (araya giren ara kod) her korumalı sayfadan önce çalışır. Rol, girişte oturuma kaydedilmek yerine kullanıcı neden her seferinde veritabanından getiriliyor?`,promptSv:`Den här middlewaren körs före varje skyddad sida. Varför hämtas användaren från databasen varje gång, i stället för att spara rollen i sessionen vid inloggning?`,snippet:`const userId = request.session.userId;
if (!userId) {
  response.redirect('/login');
  return;
}

const user = getUserById(database, userId);
if (!user) {
  request.session.destroy(() => response.redirect('/login'));
  return;
}

request.user = user;
next();`,options:[{text:`Oturumdan okumaktan daha hızlı`,sv:`Det går snabbare än att läsa från sessionen`,correct:!1},{text:`Değişen bir rol ya da silinen bir kullanıcı hemen geçerli olsun diye; bir sonraki girişi beklemesin`,sv:`Så att en ändrad roll eller en borttagen användare gäller direkt, inte först vid nästa inloggning`,correct:!0},{text:`Express bunu zorunlu kılıyor`,sv:`Express kräver det`,correct:!1},{text:`Oturumlar yalnızca sayı saklayabilir`,sv:`Sessioner kan bara lagra siffror`,correct:!1}],explain:`Rol oturumda saklansaydı, yetkisi düşürülen bir admin oturum bitene kadar admin hakkını korurdu. Gerçeğin kaynağı veritabanıdır. Oturum sadece *kim* olduğunu söyler.`,explainSv:`Om rollen sparades i sessionen skulle en admin som blir nedgraderad behålla adminrättigheter tills sessionen går ut. Databasen är sanningen. Sessionen säger bara *vem* du är.`},{id:`v7:q4`,title:`V7 · 01 · Kolla vad du kan`,prompt:`Bir iş arkadaşın bu çıkış (logout) kodunu yazıyor. Sorun nedir?`,promptSv:`En kollega skriver den här utloggningen. Vad är problemet?`,snippet:`router.post('/logout', (request, response) => {
  response.clearCookie('connect.sid');
  response.redirect('/login');
});`,options:[{text:`Sorun yok, çerez zaten yok oluyor`,sv:`Inget, kakan försvinner ju`,correct:!1},{text:`Oturum sunucuda yaşamaya devam ediyor. Çerezi kopyalayan kişi hâlâ giriş yapmış durumda`,sv:`Sessionen lever kvar på servern. Den som har kopierat kakan är fortfarande inloggad`,correct:!0},{text:"`clearCookie` Express 5’te çalışmıyor",sv:"`clearCookie` fungerar inte i Express 5",correct:!1},{text:`Kullanıcı bunun yerine ana sayfaya yönlendirilmeli`,sv:`Användaren borde skickas till startsidan i stället`,correct:!1}],explain:"Çerezi *senin* tarayıcından silmek oturumu kapatmaz. Çıkış, oturumu sunucuda geçersiz kılmalıdır; SecureHub’da `request.session.destroy()` bunu yapar.",explainSv:"Att ta bort kakan i *din* webbläsare stänger inte sessionen. Utloggning måste ogiltigförklara sessionen på servern, som `request.session.destroy()` gör i SecureHub."},{id:`v7:q5`,title:`V7 · 01 · Kolla vad du kan`,prompt:"SecureHub neden tam girişte `request.session.regenerate()` çağırıyor?",promptSv:"Varför anropar SecureHub `request.session.regenerate()` precis vid inloggning?",options:[{text:`Çerez kısalsın diye`,sv:`För att kakan ska bli kortare`,correct:!1},{text:`Girişten önce var olan bir session-id giriş yapmış sayılmasın diye. Yoksa bir saldırgan bir kimlik yerleştirip bekleyebilir`,sv:`För att ett session-id som fanns före inloggningen inte ska bli inloggat. Annars kan en angripare plantera ett id och vänta`,correct:!0},{text:`Parola yeniden hash’lensin diye`,sv:`För att lösenordet ska hashas om`,correct:!1},{text:`Alışveriş sepeti boşaltılsın diye`,sv:`För att tömma varukorgen`,correct:!1}],explain:`Buna *session fixation* (oturum sabitleme) denir. Kimlik girişte değişmezse, kimliği önceden bilen bir saldırgan aynı çerezi sonradan, artık giriş yapmış olarak kullanabilir.`,explainSv:`Det kallas *session fixation*. Om id:t inte byts vid inloggning kan en angripare som känner till id:t i förväg använda samma kaka efteråt, nu som inloggad.`},{id:`v7:q6`,title:`V7 · 01 · Kolla vad du kan`,prompt:"SecureHub’ın oturum çerezinde `HttpOnly` bayrağı var. Bu neye karşı korur?",promptSv:"SecureHubs sessionskaka har flaggan `HttpOnly`. Vad skyddar den mot?",options:[{text:`Çerezin şifresiz HTTP üzerinden gönderilmesine karşı`,sv:`Att kakan skickas över okrypterad HTTP`,correct:!1},{text:"Sayfadaki JavaScript’in, örneğin XSS ile, `document.cookie` üzerinden çerezi okumasına karşı",sv:"Att JavaScript på sidan, till exempel via XSS, kan läsa kakan med `document.cookie`",correct:!0},{text:`Başka sitelerin çerezi birlikte göndermesine karşı`,sv:`Att andra webbplatser skickar med kakan`,correct:!1},{text:`Kullanıcının çerezi geliştirici araçlarında görmesine karşı`,sv:`Att användaren kan se kakan i utvecklarverktygen`,correct:!1}],explain:"`HttpOnly`, çerezi JavaScript’e görünmez yapar. Çerezin gönderilmesini engellemez ve geliştirici araçlarında hâlâ görünür. `Secure` HTTPS ile, `SameSite` ise başka sitelerle ilgilidir.",explainSv:"`HttpOnly` gör kakan osynlig för JavaScript. Det hindrar inte att den skickas, och den syns fortfarande i utvecklarverktygen. `Secure` handlar om HTTPS och `SameSite` om andra webbplatser."},{id:`v7:q7`,title:`V7 · 01 · Kolla vad du kan`,prompt:`Form yalnızca *Görünen ad* alanını gösteriyor. Koddaki sorun nedir?`,promptSv:`Formuläret visar bara fältet *Visningsnamn*. Vad är problemet med koden?`,snippet:`router.post('/profile', requireAuth, (req, res) => {
  db.updateUser(req.user.id, { ...req.body });
  res.redirect('/profile');
});`,options:[{text:`Sorun yok, formda zaten tek alan var`,sv:`Inget, formuläret har ju bara ett fält`,correct:!1},{text:"İstemci istediği herhangi bir alanı, örneğin `role`’ü, gönderebilir ve bu veritabanına yazılır",sv:"Klienten kan skicka med vilket fält som helst, till exempel `role`, och det skrivs till databasen",correct:!0},{text:"`req.user.id` yanlış kullanıcı olabilir",sv:"`req.user.id` kan vara fel användare",correct:!1},{text:`Spread sözdizimi yavaştır`,sv:`Spread-syntax är långsam`,correct:!1}],explain:`Bu *mass assignment* (toplu atama). Form hiçbir şeyi sınırlamaz, çünkü istemci istediğini gönderebilir. Hangi alanların yazılabilir olduğuna sunucunun kendisi karar vermelidir.`,explainSv:`Det här är *mass assignment*. Formuläret begränsar ingenting, för klienten kan skicka vad den vill. Servern måste själv bestämma vilka fält som är skrivbara.`},{id:`v7:q8`,title:`V7 · 01 · Kolla vad du kan`,prompt:`Mass assignment’a karşı en sağlam önlem hangisi?`,promptSv:`Vilken åtgärd mot mass assignment är mest robust?`,options:[{text:"`role`’ü formdan kaldırmak",sv:"Ta bort `role` från formuläret",correct:!1},{text:"JavaScript’te `role`’ün gönderilmediğini kontrol etmek",sv:"Kontrollera i JavaScript att `role` inte skickas",correct:!1},{text:"Denylist (yasak listesi): güncellemeden önce `delete req.body.role`",sv:"Denylist: `delete req.body.role` innan uppdateringen",correct:!1},{text:"Allowlist (izin listesi): yalnızca `display_name`’i alıp sadece onu yazmak",sv:"Allowlist: Plocka ut bara `display_name` och skriv bara det",correct:!0}],explain:"Allowlist neyin yazılabileceğini söyler. Denylist ise sonradan eklenen bir sonraki hassas sütunu, örneğin `is_verified`’ı, unutur. Form ve JavaScript istemci tarafıdır ve hiçbir şeyi korumaz.",explainSv:"En allowlist säger vad som *får* skrivas. En denylist glömmer nästa känsliga kolumn som läggs till, till exempel `is_verified`. Formulär och JavaScript är klientens sida och skyddar ingenting."},{id:`v7:q9`,title:`V7 · 01 · Kolla vad du kan`,prompt:`SecureHub’da sunucu kullanıcının rolünü kontrol ederken hangi kaynağı kullanmalı?`,promptSv:`Vilken källa ska servern använda när den kontrollerar användarens roll i SecureHub?`,options:[{text:`Gizli bir form alanındaki rol`,sv:`Rollen i ett dolt formulärfält`,correct:!1},{text:"`disabled` işaretli bir alandaki rol",sv:"Rollen i ett fält med `disabled`",correct:!1},{text:`Sunucunun veritabanından getirdiği güncel rol`,sv:`Den aktuella rollen som servern hämtar från databasen`,correct:!0},{text:`İmzasız bir çerezdeki rol`,sv:`Rollen i en osignerad kaka`,correct:!1}],explain:`İstemci form alanlarını ve imzasız çerezleri değiştirebilir. Bu yüzden sunucu rolü, giriş yapmış kullanıcının kimliği üzerinden veritabanından alır. Yazmaları da koru: Bir profil güncellemesi istemcinin rolü değiştirmesine izin vermemeli.`,explainSv:`Klienten kan ändra formulärfält och osignerade kakor. Servern hämtar därför rollen från databasen via den inloggade användarens id. Skydda också skrivningarna: En profiluppdatering får inte låta klienten ändra rollen.`},{id:`v7:q10`,title:`V7 · 01 · Kolla vad du kan`,prompt:`Alice profil sayfası üzerinden kendini admin yapıyor. 5. haftada Bob’un faturasını okuyabiliyordu. Aradaki fark nedir?`,promptSv:`Alice gör sig själv till admin via profilsidan. Vecka 5 kunde hon läsa Bobs faktura. Vilken skillnad är det?`,options:[{text:`Fark yok, ikisi de SQL injection`,sv:`Ingen, båda är SQL injection`,correct:!1},{text:`Admin durumu dikey ayrıcalık yükseltme (daha yüksek yetki). Fatura durumu yatay (aynı seviye, başkasının verisi)`,sv:`Admin-fallet är vertikal privilegieeskalering (högre behörighet). Fakturafallet är horisontell (samma nivå, någon annans data)`,correct:!0},{text:`Admin durumu yatay, fatura durumu dikey`,sv:`Admin-fallet är horisontell, fakturafallet vertikal`,correct:!1},{text:`İkisi de session fixation`,sv:`Båda är session fixation`,correct:!1}],explain:`Dikey: yukarı doğru, daha yüksek bir role. Yatay: yan tarafa, aynı seviyedeki başka bir kullanıcının verisine. İkisi de Broken Access Control, OWASP Top 10’da A01.`,explainSv:`Vertikal: Uppåt till en högre roll. Horisontell: I sidled till en annan användares data på samma nivå. Båda är Broken Access Control, A01 i OWASP Top 10.`},{id:`v7:r1`,title:`V7 · 03 · Litar servern på klienten?`,prompt:`Bir web mağazası. Ödeme sayfasında fiyatı taşıyan gizli bir alan var.`,promptSv:`En webbutik. Kassan har ett dolt fält med priset.`,snippet:`router.post('/checkout', requireAuth, (req, res) => {
  const { productId, price } = req.body;
  createOrder(req.user.id, productId, Number(price));
  res.redirect('/orders');
});`,options:[{text:`Güvenli, fiyat kullanıcının görmediği gizli bir alanda`,sv:`Säker, priset ligger i ett dolt fält som användaren inte ser`,correct:!1},{text:`Güvensiz: Sunucu istemciden gelen fiyata güveniyor`,sv:`Osäker: Servern litar på priset från klienten`,correct:!0},{text:"Güvensiz: `req.user.id` istemciden geliyor",sv:"Osäker: `req.user.id` kommer från klienten",correct:!1},{text:"Güvensiz: `productId` bir string olmalı",sv:"Osäker: `productId` borde vara en sträng",correct:!1}],explain:"Gizli alanlar yalnızca arayüzde gizlidir. Herkes fiyatı 1 kr’a çevirebilir. **Düzeltme:** Fiyatı `productId` ile veritabanından bul.",explainSv:"Dolda fält är bara dolda i gränssnittet. Vem som helst kan ändra priset till 1 kr. **Åtgärd:** Slå upp priset i databasen med `productId`."},{id:`v7:r2`,title:`V7 · 03 · Litar servern på klienten?`,prompt:`Bir admin paneli.`,promptSv:`En adminpanel.`,snippet:`router.get('/admin', (req, res) => {
  if (req.cookies.isAdmin === 'true') {
    return res.render('admin');
  }
  res.sendStatus(403);
});`,options:[{text:`Güvenli, çerezi zaten sunucu koyuyor`,sv:`Säker, kakan sätts ju av servern`,correct:!1},{text:"Güvensiz: Çerez imzasız ve istemci `isAdmin=true`’yu kendi koyabilir",sv:"Osäker: Kakan är osignerad och klienten kan sätta `isAdmin=true` själv",correct:!0},{text:`Güvensiz: 403 yerine 401 durumu olmalı`,sv:`Osäker: Det borde vara status 401 i stället för 403`,correct:!1},{text:"Çerezde `HttpOnly` varsa güvenli",sv:"Säker om kakan har `HttpOnly`",correct:!1}],explain:"Çerezi en başta sunucunun koyması bir şey ifade etmez. İstemci onu geliştirici araçlarında değiştirebilir. `HttpOnly` JavaScript’i durdurur, kullanıcıyı değil. **Düzeltme:** Rolü oturum üzerinden veritabanından al. PortSwigger labı *User role controlled by request parameter* tam olarak buna dayanır.",explainSv:"Att servern satte kakan från början betyder inget. Klienten kan ändra den i utvecklarverktygen. `HttpOnly` stoppar JavaScript, inte användaren. **Åtgärd:** Hämta rollen från databasen via sessionen. PortSwigger-labben *User role controlled by request parameter* bygger på exakt det här."},{id:`v7:r3`,title:`V7 · 03 · Litar servern på klienten?`,prompt:`Ayarları güncelle.`,promptSv:`Uppdatera inställningar.`,snippet:`router.post('/settings', requireAuth, (req, res) => {
  Object.assign(req.user, req.body);
  saveUser(req.user);
  res.redirect('/settings');
});`,options:[{text:"Güvenli, `req.user` oturumdan geliyor",sv:"Säker, `req.user` kommer från sessionen",correct:!1},{text:"Güvensiz: Mass assignment, `req.body`’deki tüm alanlar kullanıcının üzerine yazılıyor, `role` dahil",sv:"Osäker: Mass assignment, alla fält i `req.body` skrivs över på användaren, även `role`",correct:!0},{text:"Güvensiz: `Object.assign` kullanımdan kalkmış",sv:"Osäker: `Object.assign` är föråldrat",correct:!1},{text:`Formda yalnızca izinli alanlar varsa güvenli`,sv:`Säker om formuläret bara har tillåtna fält`,correct:!1}],explain:"Bu mass assignment, kursun profil alıştırmasındaki aynı desen. `Object.assign`, `{ ...req.body }` ve `Model.create(req.body)` yaygın varyantlar. **Düzeltme:** Değiştirilebilecek alanların allowlist’i.",explainSv:"Det här är mass assignment, samma mönster som i kursens profilövning. `Object.assign`, `{ ...req.body }` och `Model.create(req.body)` är vanliga varianter. **Åtgärd:** Allowlist med de fält som får ändras."},{id:`v7:r4`,title:`V7 · 03 · Litar servern på klienten?`,prompt:`Hesabı sil.`,promptSv:`Radera konto.`,snippet:`router.post('/account/delete', requireAuth, (req, res) => {
  deleteAccount(Number(req.body.userId));
  req.session.destroy(() => res.redirect('/'));
});`,options:[{text:`Güvenli, kullanıcının giriş yapmış olması gerekiyor`,sv:`Säker, användaren måste vara inloggad`,correct:!1},{text:`Güvensiz: Hangi hesabın silineceğini istemci belirliyor; yani Alice Bob’un hesabını silebilir`,sv:`Osäker: Vilket konto som raderas styrs av klienten, så Alice kan radera Bobs konto`,correct:!0},{text:`Güvensiz: Oturum silmeden önce yok edilmeli`,sv:`Osäker: Sessionen borde förstöras före raderingen`,correct:!1},{text:"`Number()` kimliği doğruladığı için güvenli",sv:"Säker eftersom `Number()` validerar id:t",correct:!1}],explain:"Giriş yapmış olmak yetkili olmakla aynı şey değildir. Bu, 5. haftadaki fatura eksikliğiyle aynı desen, sadece silme ile. **Düzeltme:** İstemciden gelen bir kimlik değil, `req.user.id` kullan.",explainSv:"Inloggad är inte samma sak som behörig. Det här är samma mönster som fakturabristen i vecka 5, fast med radering. **Åtgärd:** Använd `req.user.id`, inte ett id från klienten."},{id:`v7:r5`,title:`V7 · 03 · Litar servern på klienten?`,prompt:`Görünen adı değiştir.`,promptSv:`Ändra visningsnamn.`,snippet:`router.post('/profile', requireAuth, (req, res) => {
  const displayName =
    typeof req.body.display_name === 'string'
      ? req.body.display_name.trim()
      : '';
  if (!displayName) return res.sendStatus(400);

  updateDisplayName(req.user.id, displayName);
  res.redirect('/profile');
});`,options:[{text:`Güvenli: Yalnızca görünen ad yazılıyor ve bu giriş yapmış kullanıcı için geçerli`,sv:`Säker: Bara visningsnamnet skrivs, och det gäller den inloggade användaren`,correct:!0},{text:"Güvensiz: İstemci `role` gönderebilir",sv:"Osäker: Klienten kan skicka med `role`",correct:!1},{text:"Güvensiz: `trim()` doğrulama olarak yetmez",sv:"Osäker: `trim()` räcker inte som validering",correct:!1},{text:`Güvensiz: Admin için bir yetki kontrolü eksik`,sv:`Osäker: Det saknas en behörighetskontroll för admin`,correct:!1}],explain:"Bu güvenli olan varyant. İstemci `role` gönderebilir ama kod o alanı hiç okumaz. Kimin profilinin değiştiği oturumdan gelir, istemciden değil. Adı HTML’de ham HTML olan `<%- displayName %>` yerine metin olarak `<%= displayName %>` ile göster. Böylece ad HTML kodu olarak yorumlanmaz.",explainSv:"Det här är den säkra varianten. Klienten kan skicka med `role`, men koden läser aldrig fältet. Vems profil som ändras kommer från sessionen, inte från klienten. Visa namnet som text i HTML med `<%= displayName %>` i stället för rå HTML med `<%- displayName %>`. Då tolkas namnet inte som HTML-kod."},{id:`v7:r6`,title:`V7 · 03 · Litar servern på klienten?`,prompt:'Bir para transferi. Formda `max="1000"` ve daha büyük tutarları durduran JavaScript var.',promptSv:'En överföring. Formuläret har `max="1000"` och JavaScript som stoppar större belopp.',snippet:`router.post('/transfer', requireAuth, (req, res) => {
  transfer(req.user.id, req.body.to, Number(req.body.amount));
  res.redirect('/account');
});`,options:[{text:`Güvenli, form 1000’in üzerindeki tutarları durduruyor`,sv:`Säker, formuläret stoppar belopp över 1000`,correct:!1},{text:`Güvensiz: İstemci tarafı doğrulama sadece kullanım kolaylığıdır. Tutarı sunucunun kendisi kontrol etmelidir`,sv:`Osäker: Validering på klienten är bara användarvänlighet. Servern måste själv kontrollera beloppet`,correct:!0},{text:"Güvensiz: `req.user.id` formdan gelmeli",sv:"Osäker: `req.user.id` borde komma från formuläret",correct:!1},{text:`Sayfa HTTPS kullanıyorsa güvenli`,sv:`Säker om sidan använder HTTPS`,correct:!1}],explain:"İstemci doğrulaması dürüst kullanıcılara hızlı geri bildirim verir. `amount=-5000` ya da `amount=999999` ile kendi isteğini gönderen birini durdurmaz. **Düzeltme:** Sunucuda doğrula: pozitif sayı, sınır içinde ve alıcı var.",explainSv:"Klientvalidering ger snabb feedback till ärliga användare. Den stoppar inte någon som skickar en egen begäran med `amount=-5000` eller `amount=999999`. **Åtgärd:** Validera på servern: Positivt tal, inom gränsen, och att mottagaren finns."}],8:[{id:`v8:q1`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Yalnızca girişte kontrol edilmesi gereken parolaları saklamak için hangi yapı taşı kullanılmalı?`,promptSv:`Vilket byggblock ska användas för att lagra lösenord som bara behöver kontrolleras vid inloggning?`,options:[{text:`Base64, çünkü metin okunmaz hale gelir`,sv:`Base64, eftersom texten blir oläslig`,correct:!1},{text:`Aynı veritabanında duran bir anahtarla şifreleme`,sv:`Kryptering med en nyckel i samma databas`,correct:!1},{text:`Yerleşik bir parola hash’i, SecureHub’daki bcrypt gibi`,sv:`En etablerad lösenordshash, som bcrypt i SecureHub`,correct:!0},{text:`Tuzsuz (salt’sız) düz SHA-256`,sv:`Vanlig SHA-256 utan salt`,correct:!1}],explain:`Base64 yalnızca biçimi değiştirir ve şifreleme bir anahtarla açılabilir. Parola hash’i, sunucunun geri döndürülebilir bir parola saklamadan bir tahmini kontrol etmesini sağlar. Kütüphanenin kendi işlevlerini kullan.`,explainSv:`Base64 byter format och kryptering kan låsas upp med en nyckel. En lösenordshash låter servern kontrollera en gissning utan att spara ett återställbart lösenord. Använd bibliotekets funktioner.`},{id:`v8:q2`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Tuzsuz SHA-256 hash’leri olan bir veritabanı sızıyor. Saldırgan ne yapabilir?`,promptSv:`En databas med osaltade SHA-256-hashar läcker. Vad kan angriparen göra?`,options:[{text:`Sadece kullanıcıların giriş yapmasını bekleyebilir`,sv:`Bara vänta på att användarna loggar in`,correct:!1},{text:`Onları SHA-256 anahtarıyla çözebilir`,sv:`Dekryptera dem med SHA-256-nyckeln`,correct:!1},{text:`Hiçbir şey, hash tek yönlüdür`,sv:`Ingenting, hashning är enkelriktad`,correct:!1},{text:`Çok sayıda parola tahminini hızla hash’leyip sonuçları karşılaştırabilir`,sv:`Hasha många lösenordsgissningar snabbt och jämföra resultaten`,correct:!0}],explain:`Bir hash çözülmez ama parolalar tahmin edilebilir. SHA-256 hızlıdır ve çok sayıda tahmini ucuz yapar. Yavaş bir parola hash’i her tahminin maliyetini yükseltir.`,explainSv:`En hash dekrypteras inte, men lösenord kan gissas. SHA-256 är snabb och gör många gissningar billiga. En långsam lösenordshash höjer kostnaden för varje gissning.`},{id:`v8:q3`,title:`V8 · 01 · Kolla vad du kan`,prompt:`İki kullanıcı aynı parolayı seçiyor. Her hash için yeni rastgele bir salt (tuz) ne yapar?`,promptSv:`Två användare väljer samma lösenord. Vad gör ett nytt slumpmässigt salt per hash?`,options:[{text:`Saklanan hash’lerin farklı olmasını sağlar ve önceden hesaplanmış tabloların yeniden kullanımını engeller`,sv:`Gör att de får olika lagrade hashar och motverkar återanvändning av förberäknade tabeller`,correct:!0},{text:`Parolayı tahmin edilemez yapar`,sv:`Gör lösenordet omöjligt att gissa`,correct:!1},{text:`Parolayı şifreler`,sv:`Krypterar lösenordet`,correct:!1},{text:`Yavaş bir algoritma ihtiyacının yerini tutar`,sv:`Ersätter behovet av en långsam algoritm`,correct:!1}],explain:`Salt’ın gizli olması gerekmez. Aynı parolanın birçok kullanıcıda otomatik olarak aynı saklanan değeri vermemesini sağlar. Saldırgan yine de her hash’e karşı tahmin deneyebilir.`,explainSv:`Saltet behöver inte vara hemligt. Det gör att samma lösenord inte automatiskt ger samma lagrade värde hos flera användare. Angriparen kan fortfarande pröva gissningar mot varje hash.`},{id:`v8:q4`,title:`V8 · 01 · Kolla vad du kan`,prompt:`bcrypt her seferinde farklı sonuç verir. Peki sunucu parolayı nasıl kontrol eder?`,promptSv:`bcrypt ger olika resultat varje gång. Hur kan servern då kontrollera lösenordet?`,options:[{text:`Parolayı ek bir sütunda saklar`,sv:`Spara lösenordet i en extra kolumn`,correct:!1},{text:`Yeni bir salt ile tekrar hash’ler ve metinleri karşılaştırır`,sv:`Hasha på nytt med ett nytt salt och jämföra strängarna`,correct:!1},{text:`Salt’ı ve maliyeti saklanan hash’ten okuyan compare işlevini kullanır`,sv:`Använda compare-funktionen, som läser salt och kostnad ur den sparade hashen`,correct:!0},{text:`Hash’i salt’ı anahtar yaparak çözer`,sv:`Dekryptera hashen med saltet som nyckel`,correct:!1}],explain:`Kütüphane, yazılan parolayı kontrol etmek için saklanan hash’teki parametreleri kullanır. Karşılaştırırken yeni rastgele bir salt farklı bir sonuç verirdi.`,explainSv:`Biblioteket använder parametrarna i den sparade hashen för att kontrollera det inskrivna lösenordet. Ett nytt slumpmässigt salt vid jämförelsen skulle ge ett annat resultat.`},{id:`v8:q5`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Bir testte neden hem doğru hem yanlış parolayı kontrol ediyoruz?`,promptSv:`Varför kontrollerar vi både rätt och fel lösenord i ett test?`,options:[{text:`Test dosyası uzun olsun diye`,sv:`För att göra testfilen längre`,correct:!1},{text:`Çünkü her zaman true döndüren bir işlev aksi halde doğru görünebilir`,sv:`För att en funktion som alltid returnerar true annars kan se korrekt ut`,correct:!0},{text:`Çünkü bcrypt iki çağrı ister`,sv:`För att bcrypt kräver två anrop`,correct:!1},{text:`Çünkü yanlış parola yeni bir oturum alsın diye`,sv:`För att fel lösenord ska få en ny session`,correct:!1}],explain:`Pozitif test tek başına yetmez. verifyPassword doğru parolayı kabul etmeli ve yanlışı reddetmelidir. Aksi halde herhangi bir tahmin erişim sağlayabilir.`,explainSv:`Ett positivt test räcker inte. verifyPassword måste godkänna rätt lösenord och neka fel lösenord. Annars kan vilken gissning som helst ge åtkomst.`},{id:`v8:q6`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Sunucu bir passkey için ne saklar?`,promptSv:`Vad lagrar servern för en passkey?`,options:[{text:`Kullanıcının özel (private) anahtarını`,sv:`Användarens privata nyckel`,correct:!1},{text:`Kullanıcının PIN kodunu`,sv:`Användarens PIN-kod`,correct:!1},{text:`Şifrelenmiş bir parolayı`,sv:`Ett krypterat lösenord`,correct:!1},{text:`İmzalı bir yanıtı kontrol etmekte kullanılan açık (public) anahtarı`,sv:`Den publika nyckeln, som används för att kontrollera ett signerat svar`,correct:!0}],explain:`Özel anahtarı kullanıcının doğrulayıcısı (authenticator) ya da parola yöneticisi tutar. Sunucu yanıtı açık anahtarla doğrular. Passkey’ler doğru siteye bağlıdır; bu da sahte giriş sayfalarına karşı korur.`,explainSv:`Den privata nyckeln hanteras av användarens autentiserare eller lösenordshanterare. Servern verifierar svaret med den publika nyckeln. Passkeys är knutna till rätt sajt, vilket skyddar mot falska inloggningssidor.`},{id:`v8:q7`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Bir debug sayfası ortamdan SESSION_SECRET’ı okuyup değeri admin’e gösteriyor. Sır korunmuş mu?`,promptSv:`En debug-sida läser SESSION_SECRET från miljön och visar värdet för admin. Är hemligheten skyddad?`,options:[{text:`Hayır, yanıtla birlikte yine sunucudan çıkıyor`,sv:`Nej, den lämnar fortfarande servern i svaret`,correct:!0},{text:`Evet, ortam değişkenleri sızamaz`,sv:`Ja, miljövariabler kan inte läcka`,correct:!1},{text:`Evet, admin her zaman tüm anahtarlara ihtiyaç duyar`,sv:`Ja, admin behöver alltid alla nycklar`,correct:!1},{text:`Evet, değer HTML-kodlanırsa`,sv:`Ja, om värdet HTML-kodas`,correct:!1}],explain:`Ortam değişkenleri değeri kaynak kodunun dışında tutar ama bir route’un onu başkasına göndermesini engellemez. Sırlar diagnostik yanıtında yer almamalı, admin için bile. HTML kodlaması sırları okunmaktan korumaz.`,explainSv:`Miljövariabler håller värdet utanför källkoden, men hindrar inte en route från att skicka det vidare. Hemligheter ska inte ingå i diagnostiksvaret, inte heller till admin. HTML-kodning skyddar inte hemligheter från läsning.`},{id:`v8:q8`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Admin için kalacak bir diagnostik sayfası için hangi test dayanağı en iyi korumayı verir?`,promptSv:`Vilket testunderlag ger bäst skydd för en diagnostiksida som ska finnas kvar för admin?`,options:[{text:`Alice 200 almamalı; sonra işimiz biter`,sv:`Alice får inte 200; sedan är vi klara`,correct:!1},{text:`Yalnızca admin 200 alır`,sv:`Enbart admin får 200`,correct:!1},{text:`Sıradan kullanıcılar reddedilir, admin amaçlanan diagnostiği alır ve hiçbir yanıt sır içermez`,sv:`Vanliga användare nekas, admin får avsedd diagnostik och inget svar innehåller hemligheter`,correct:!0},{text:`Sayfanın menüsünde Alice için bağlantı yok`,sv:`Sidans meny saknar en länk för Alice`,correct:!1}],explain:`Yetki ve veri içeriği iki ayrı kontroldür. Bir sayfa Alice’i reddedip yine de admin’e anahtarları sızdırabilir. Amaçlanan diagnostiğin testi, boş ya da bozuk bir sayfanın geçmiş gibi görünmesini de engeller.`,explainSv:`Behörighet och datainnehåll är två olika kontroller. En sida kan neka Alice men ändå läcka nycklar till admin. Ett test av avsedd diagnostik hindrar också att en tom eller trasig sida ser godkänd ut.`},{id:`v8:q9`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Gerçek bir API anahtarı commit edilmiş. Bir sonraki commit’te o satırı siliyorsun. Ayrıca ne yapman gerekir?`,promptSv:`En riktig API-nyckel har checkats in. Du raderar raden i nästa commit. Vad behöver du också göra?`,options:[{text:`Dosyanın adını değiştirmek`,sv:`Byta namn på filen`,correct:!1},{text:`Eski anahtarı geçersiz kılmak (revoke) ve yenisiyle değiştirmek`,sv:`Återkalla den gamla nyckeln och ersätta den med en ny`,correct:!0},{text:`Kullanılmaması gerektiğini söyleyen bir yorum eklemek`,sv:`Lägga till en kommentar om att inte använda den`,correct:!1},{text:`Anahtarı geçmişte Base64 ile kodlamak`,sv:`Base64-koda nyckeln i historiken`,correct:!1}],explain:`Eski anahtar geçmişte durur ve kopyalanmış olabilir. Onu veren servisten döndür (rotate). Dosyaları ve geçmişi temizlemek anahtarı geçersiz kılmanın yerini tutmaz.`,explainSv:`Den gamla nyckeln finns kvar i historiken och kan ha kopierats. Rotera den hos tjänsten som utfärdade den. Att städa filer och historik ersätter inte återkallning.`},{id:`v8:q10`,title:`V8 · 01 · Kolla vad du kan`,prompt:`Hangi öneri, loga sır yazmadan işe yarar hata ayıklama sağlar?`,promptSv:`Vilket förslag ger användbar felsökning utan att skriva hemligheter till loggen?`,options:[{text:`Tüm request.body’yi loglamak`,sv:`Logga hela request.body`,correct:!1},{text:`Oturum çerezini loglamak ama parolayı değil`,sv:`Logga sessionskakan men inte lösenordet`,correct:!1},{text:`Tüm yapılandırmayı yalnızca hata olduğunda loglamak`,sv:`Logga hela konfigurationen endast vid fel`,correct:!1},{text:`Olay türünü, zamanı ve sonucu, ayrıca yalnızca gereken tanımlayıcıyı loglamak`,sv:`Logga händelsetyp, tid och utfall samt bara den identifierare som behövs`,correct:!0}],explain:`Log alanlarını açıkça seç. Parolalar, oturum çerezleri, token’lar ve anahtarlar loglarda yer almaz. Tanımlayıcılar da hata ayıklamanın ihtiyacıyla sınırlı olmalı.`,explainSv:`Välj loggfält uttryckligen. Lösenord, sessionskakor, tokens och nycklar hör inte hemma i loggar. Även identifierare ska begränsas till vad felsökningen behöver.`},{id:`v8:r1`,title:`V8 · 03 · Kodgranskning: Hitta läckan`,prompt:`Bir geliştirici veritabanındaki parolaları gizlemek istiyor. Neyin değişmesi gerekir?`,promptSv:`En utvecklare vill dölja lösenorden i databasen. Vad behöver ändras?`,options:[{text:`Hiçbir şey, Base64 metni korur`,sv:`Ingenting, Base64 skyddar texten`,correct:!1},{text:`Bunun yerine yerleşik bir parola hash’i kullan`,sv:`Använd en etablerad lösenordshash i stället`,correct:!0},{text:`Daha uzun bir sütun adı ekle`,sv:`Lägg till ett längre kolumnnamn`,correct:!1},{text:`İki kez Base64 ile kodla`,sv:`Base64-koda två gånger`,correct:!1}],explain:`Base64 anahtarsız çözülebilir. Yerleşik bir kütüphaneyle parola hash’leme kullan. Sunucunun parolaları doğrulaması gerekir, geri oluşturması değil.`,explainSv:`Base64 går att avkoda utan nyckel. Använd lösenordshashning med ett etablerat bibliotek. Servern behöver verifiera lösenord, inte återskapa dem.`},{id:`v8:r2`,title:`V8 · 03 · Kodgranskning: Hitta läckan`,prompt:`Kod rastgele bir salt kullanıyor. Giriş neden çalışmıyor?`,promptSv:`Koden använder ett slumpmässigt salt. Varför fungerar inte inloggningen?`,options:[{text:`Salt gizli olmalı`,sv:`Salt ska vara hemligt`,correct:!1},{text:`Parola şifrelenmeli`,sv:`Lösenordet måste krypteras`,correct:!1},{text:`Karşılaştırmada yeni bir salt kullanılıyor; saklanan hash’e karşı compareSync kullan`,sv:`Ett nytt salt används vid jämförelsen; använd compareSync mot den sparade hashen`,correct:!0},{text:`bcrypt her iki hash’in de saklanmasını gerektirir`,sv:`bcrypt kräver att båda hasharna sparas`,correct:!1}],explain:`hashSync’e yapılan yeni bir çağrı yeni bir salt üretir. compareSync, tahmini doğrulamak için storedHash içindeki salt’ı ve maliyeti kullanır.`,explainSv:`Ett nytt anrop till hashSync skapar ett nytt salt. compareSync använder saltet och kostnaden i storedHash för att verifiera gissningen.`},{id:`v8:r3`,title:`V8 · 03 · Kodgranskning: Hitta läckan`,prompt:`Bir diagnostik sayfasına rol kontrolü eklendi. Değişiklik yeterli mi?`,promptSv:`En diagnostiksida har fått en rollkontroll. Är ändringen tillräcklig?`,options:[{text:`Evet, admin zorunlu olunca tüm sorunlar çözülür`,sv:`Ja, alla problem är lösta när admin krävs`,correct:!1},{text:`Evet, çünkü anahtar ortamdan geliyor`,sv:`Ja, eftersom nyckeln kommer från miljön`,correct:!1},{text:`Evet, JSON HTTPS üzerinden gidiyorsa`,sv:`Ja, om JSON skickas över HTTPS`,correct:!1},{text:`Hayır, yanıt hâlâ bir sır sızdırıyor; açıkça zararsız diagnostik alanlarını seç`,sv:`Nej, svaret läcker fortfarande en hemlighet; välj uttryckligen ofarliga diagnostikfält`,correct:!0}],explain:`Yetki kontrolü gerekli, ama sırlar admin’e de gönderilmemeli. Sadece Alice’i test etmek bunu kaçırırdı.`,explainSv:`Behörighetskontrollen behövs, men hemligheter ska inte skickas till admin heller. Ett test av bara Alice skulle missa detta.`},{id:`v8:r4`,title:`V8 · 03 · Kodgranskning: Hitta läckan`,prompt:`Bu hata ayıklama logunda neyin değişmesi gerekir?`,promptSv:`Vad behöver ändras i den här felsökningsloggen?`,options:[{text:`Açıkça zararsız alanları seç; body parola içerebilir, headers çerez veya token içerebilir`,sv:`Välj uttryckligen ofarliga fält; body kan innehålla lösenord och headers kan innehålla kakor eller tokens`,correct:!0},{text:`Sadece headers’ı logla, böylece tüm sırlar kaybolur`,sv:`Logga bara headers, då försvinner alla hemligheter`,correct:!1},{text:`console.log’u başka bir logger ile değiştir`,sv:`Byt console.log till en annan logger`,correct:!1},{text:`Her şeyi tut ama sadece geceleri logla`,sv:`Behåll allt men logga bara på natten`,correct:!1}],explain:`Log kütüphanesini değiştirmek veriyi temizlemez. Olayı ve sonucu asgari alan seçimiyle logla. Bugünün formu zararsız görünse bile tüm nesneler sır içerebilir.`,explainSv:`Att byta loggbibliotek rensar inte datan. Logga händelse och utfall med ett minimalt fälturval. Hela objekt kan innehålla hemligheter även om dagens formulär ser ofarligt ut.`},{id:`v8:r5`,title:`V8 · 03 · Kodgranskning: Hitta läckan`,prompt:`Testi incele. Diagnostiğin güvenli olduğunu kanıtlıyor mu?`,promptSv:`Granska testet. Bevisar det att diagnostiken är säker?`,options:[{text:`Evet, Alice anahtarı okuyamıyor`,sv:`Ja, Alice kan inte läsa nyckeln`,correct:!1},{text:`Hayır, amaçlanan durumu ve admin’in içeriğini de kontrol et; ya da sayfa kaldırıldıysa ikisi için de 404`,sv:`Nej, kontrollera även avsedd status och admins innehåll, eller 404 för båda om sidan är borttagen`,correct:!0},{text:`Evet, her boş yanıt güvenli bir yanıttır`,sv:`Ja, alla tomma svar är säkra svar`,correct:!1},{text:`Hayır, test üretim anahtarını okumalı`,sv:`Nej, testet måste läsa produktionsnyckeln`,correct:!1}],explain:`Test bir 500 sayfasında geçebilir ve admin’e olan bir sızıntıyı kaçırır. Amaçlanan davranışı ve sırların olmadığını kontrol et. Yerel eğitim değerleriyle test et.`,explainSv:`Testet kan passera på en 500-sida och missar en läcka till admin. Kontrollera det avsedda beteendet samt att hemligheter saknas. Testa med lokala träningsvärden.`},{id:`v8:r6`,title:`V8 · 03 · Kodgranskning: Hitta läckan`,prompt:`Bu, bcryptjs kullanan yerel bir labdaki parola yardımcısının tamamı. Hangi değerlendirme doğru?`,promptSv:`Detta är hela lösenordshjälparen i en lokal labb med bcryptjs. Vilken bedömning stämmer?`,options:[{text:`Güvensiz, salt ayrı bir dosyada saklanmalı`,sv:`Osäker, saltet måste döljas i en separat fil`,correct:!1},{text:`Güvensiz, aynı parola özdeş saklanan metinler vermeli`,sv:`Osäker, samma lösenord måste ge identiska lagrade strängar`,correct:!1},{text:`Lab için makul: Kütüphane salt üretir ve saklanan hash ile doğrular`,sv:`Rimlig för labben: Biblioteket skapar salt och verifierar med den sparade hashen`,correct:!0},{text:`Güvensiz, parola çözülebilir olmalı`,sv:`Osäker, lösenordet måste kunna dekrypteras`,correct:!1}],explain:`Burada labdaki gibi kütüphanenin hash’leme ve doğrulaması 10 maliyetle kullanılıyor. Bu makul bir yerel örnek. Yeni sistemler için OWASP öncelikle Argon2id önerir; seçim ve maliyet sisteme göre ayarlanmalı. Bu alıştırma kütüphane değişikliği gerektirmiyor.`,explainSv:`Här används bibliotekets hashning och verifiering med kostnad 10, som i labben. Det är ett rimligt lokalt exempel. För nya system rekommenderar OWASP Argon2id i första hand; valet och kostnaden behöver anpassas till systemet. Den här övningen kräver inte ett biblioteksbyte.`}],9:[{id:`v9:q1`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Secure by default ne demek?`,promptSv:`Vad betyder secure by default?`,options:[{text:`Yöneticinin izleyeceği bir kontrol listesi alması`,sv:`Att administratören får en checklista att följa`,correct:!1},{text:`Kimse ek bir ayar yapmasa bile güvenli seçimlerin geçerli olması`,sv:`Att säkra val gäller även om ingen gör en extra inställning`,correct:!0},{text:`Başlamayı kolaylaştırmak için tüm özelliklerin açık olması`,sv:`Att alla funktioner är påslagna för att underlätta start`,correct:!1},{text:`Yalnızca üretim kodunun güvenlik testine ihtiyacı olması`,sv:`Att endast produktionskoden behöver säkerhetstester`,correct:!1}],explain:`Kendi kodunda, çerçevede ve kütüphanelerde güvenli varsayılanları seç. İstisnalar bilinçli bir seçim gerektirmeli. Böylece koruma, birinin onu açmayı hatırlamasına daha az bağlı olur.`,explainSv:`Välj säkra standarder i egen kod, ramverk och bibliotek. Undantag ska kräva ett medvetet val. Då är skyddet mindre beroende av att någon kommer ihåg att slå på det.`},{id:`v9:q2`,title:`V9 · 01 · Kolla vad du kan`,prompt:`SecureHub 127.0.0.1’de dinliyor. Bu ne demek?`,promptSv:`SecureHub lyssnar på 127.0.0.1. Vad betyder det?`,options:[{text:`Aynı wifi’deki tüm bilgisayarlar bağlanabilir`,sv:`Att alla datorer på samma wifi kan ansluta`,correct:!1},{text:`Sunucu otomatik olarak HTTPS kullanır`,sv:`Att servern automatiskt använder HTTPS`,correct:!1},{text:`Loopback’te, yani kendi bilgisayarında dinler`,sv:`Att den lyssnar på loopback, alltså den egna datorn`,correct:!0},{text:`Hiçbir yerel tarayıcı bağlanamaz`,sv:`Att ingen lokal webbläsare kan ansluta`,correct:!1}],explain:`127.0.0.1 dinlemeyi kendi bilgisayarınla sınırlar. 0.0.0.0 tüm IPv4 ağ kartları demektir. Kontrollü bir işletim ortamında daha geniş bir bind adresi gerekebilir ama bu bilinçli bir seçim olmalı.`,explainSv:`127.0.0.1 begränsar lyssningen till den egna datorn. 0.0.0.0 betyder alla IPv4-nätverkskort. En bredare bind-adress kan behövas i en kontrollerad driftmiljö, men ska vara ett aktivt val.`},{id:`v9:q3`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Çerez bayrağı Secure ne yapar?`,promptSv:`Vad gör cookieflaggan Secure?`,options:[{text:`Çerezin güvenli bağlantılara gönderilmesini sınırlar; bir HTTPS sunucusu oluşturmaz`,sv:`Begränsar att cookien skickas till säkra anslutningar; den skapar inte en HTTPS-server`,correct:!0},{text:`Veritabanını şifreler`,sv:`Krypterar databasen`,correct:!1},{text:`JavaScript’in çerezi okumasını durdurur`,sv:`Stoppar JavaScript från att läsa cookien`,correct:!1},{text:`Sunucuya yapılan tüm çağrıları otomatik olarak HTTPS yapar`,sv:`Gör att alla anrop till servern automatiskt blir HTTPS`,correct:!1}],explain:`Üretimde HTTPS ve Secure birlikte gerekir. Kursun yerel HTTP kurulumunda secure: true, oturum çerezinin hiç kurulmamasına ve girişin çalışmamasına yol açabilir. HttpOnly, JavaScript’in okuma erişimini düzenler.`,explainSv:`HTTPS och Secure behövs tillsammans i produktion. I kursens lokala HTTP-uppsättning kan secure: true göra att sessionscookien inte sätts, så inloggningen slutar fungera. HttpOnly reglerar JavaScripts läsåtkomst.`},{id:`v9:q4`,title:`V9 · 01 · Kolla vad du kan`,prompt:`express-session yapılandırmasından httpOnly: true satırı silinirse ne olur?`,promptSv:`Vad händer när raden httpOnly: true tas bort ur express-session-konfigurationen?`,options:[{text:`Oturum çerezi her zaman JavaScript tarafından okunabilir hale gelir`,sv:`Sessionscookien blir alltid läsbar för JavaScript`,correct:!1},{text:`Test kırmızı olmak zorunda`,sv:`Testet måste bli rött`,correct:!1},{text:`SameSite de kapanır`,sv:`SameSite slås också av`,correct:!1},{text:`HttpOnly yine de olabilir, çünkü kütüphanenin varsayılanı true`,sv:`HttpOnly kan fortfarande finnas eftersom bibliotekets standard är true`,correct:!0}],explain:`Gerçek Set-Cookie yanıtını test et. Açık bir ayarı silmek davranışı mutlaka değiştirmez. Testi kanıtlamak için geçici olarak httpOnly: false yapabilirsin.`,explainSv:`Testa det faktiska Set-Cookie-svaret. Att radera en explicit inställning ändrar inte nödvändigtvis beteendet. För att bevisa testet kan du tillfälligt sätta httpOnly: false.`},{id:`v9:q5`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Secure, process.env.APP_ENV === 'production' ile ayarlanıyor. APP_ENV prod ise ya da yoksa ne olur?`,promptSv:`Secure sätts med process.env.APP_ENV === 'production'. Vad händer om APP_ENV är prod eller saknas?`,options:[{text:`Secure true olur, çünkü prod production demek`,sv:`Secure blir true eftersom prod betyder production`,correct:!1},{text:`Secure false olur, çünkü yalnızca tam olarak production kabul edilir`,sv:`Secure blir false eftersom bara exakt production godkänns`,correct:!0},{text:`Uygulama otomatik olarak başlamayı reddeder`,sv:`Appen vägrar automatiskt starta`,correct:!1},{text:`Express yazım hatasını düzeltir`,sv:`Express rättar stavfelet`,correct:!1}],explain:`Kontrol, eksik veya yanlış yazılmış değerlerde istisnayı varsayılan yapıyor. Daha güvenli bir kural, yerel istisnaya yalnızca APP_ENV tam olarak development iken izin vermektir. Aksi halde development’a daha önce bir geri dönüş (fallback) aynı boşluğu yeniden açabilir.`,explainSv:`Kontrollen gör undantaget till standard vid saknade eller felstavade värden. En säkrare regel är att bara tillåta det lokala undantaget när APP_ENV är exakt development. En tidigare fallback till development kan annars öppna samma lucka igen.`},{id:`v9:q6`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Bir test /health üzerinde CSP header’ının bulunmasını şart koştuğunda neyi kanıtlamış olursun?`,promptSv:`Vad har du bevisat när ett test kräver att CSP-headern finns på /health?`,options:[{text:`Uygulamada hiç XSS açığı olmadığını`,sv:`Att inga XSS-brister finns i appen`,correct:!1},{text:`Tüm yorumların doğru kodlandığını`,sv:`Att alla kommentarer kodas korrekt`,correct:!1},{text:`Sunucunun tam o yanıtta beklenen header’ı gönderdiğini`,sv:`Att servern skickar den förväntade headern på just det svaret`,correct:!0},{text:`Tarayıcının bir betiği denediğini ve engellediğini`,sv:`Att webbläsaren har testat och blockerat ett skript`,correct:!1}],explain:`Bir HTTP testi sayfanın JavaScript’ini çalıştırmaz. Daha fazla ilgili yanıtı kontrol et ve labdaki politikanın inline betikleri gerçekten engellediğini tarayıcıda gözlemle.`,explainSv:`Ett HTTP-test kör inte sidans JavaScript. Kontrollera fler relevanta svar och använd webbläsaren för att observera att labbens policy faktiskt blockerar inline-skript.`},{id:`v9:q7`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Bir yorum ham HTML olarak yazdırılıyor. HttpOnly açık ama CSP yok. Sayfadaki bir betik ne yapabilir?`,promptSv:`En kommentar skrivs ut som rå HTML. HttpOnly är på, men CSP saknas. Vad kan ett skript på sidan göra?`,options:[{text:`Oturum çerezini doğrudan okuyamaz ama kullanıcının oturumuyla uygulamaya çağrılar yapabilir`,sv:`Det kan inte läsa sessionscookien direkt men kan göra anrop till appen med användarens session`,correct:!0},{text:`Hiçbir şey, HttpOnly betiği durdurur`,sv:`Ingenting, HttpOnly stoppar skriptet`,correct:!1},{text:`Sadece statik resimleri okuyabilir`,sv:`Bara läsa statiska bilder`,correct:!1},{text:`Çerez tarayıcıda olduğu için onu okuyabilir`,sv:`Läsa cookien eftersom den finns i webbläsaren`,correct:!1}],explain:`HttpOnly, çerezin kendisinin JavaScript ile okunmasını engeller. Tarayıcı, betiğin aynı uygulamaya yaptığı çağrılarda çerezi yine de gönderebilir. SameSite, kendi sayfanda zaten çalışan bir betiği durdurmaz.`,explainSv:`HttpOnly hindrar läsning av själva cookien via JavaScript. Webbläsaren kan fortfarande skicka med den på anrop som skriptet gör till samma app. SameSite stoppar inte ett skript som redan körs på den egna sidan.`},{id:`v9:q8`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Ham yorum HTML’i gösteriliyor ama default-src 'self' içeren CSP inline betikleri engelliyorsa hangi eksik kalır?`,promptSv:`Vilken brist finns kvar om rå kommentar-HTML visas men CSP med default-src 'self' blockerar inline-skript?`,options:[{text:`Hiçbiri, tüm HTML CSP tarafından engellenir`,sv:`Ingen, all HTML blockeras av CSP`,correct:!1},{text:`Oturum çerezi kaybolur`,sv:`Sessionskakan försvinner`,correct:!1},{text:`Tüm dış bağlantılar otomatik olarak devre dışı kalır`,sv:`Alla externa länkar blir automatiskt inaktiva`,correct:!1},{text:`Yorum yine de tıklanabilir sahte bir giriş bağlantısı içerebilir`,sv:`Kommentaren kan fortfarande innehålla en klickbar falsk inloggningslänk`,correct:!0}],explain:"Labdaki basit politika inline betikleri engeller ama ham HTML’i metne çevirmez ve normal bağlantı gezinmesini engellemez. Yazdırırken `<%=` ile kodlama yine gerekir.",explainSv:`Den enkla policyn från labben blockerar inline-skript men gör inte rå HTML till text och blockerar inte vanlig länknavigering. Kodning med <%= behövs fortfarande vid utskriften.`},{id:`v9:q9`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Yetki kontrolü bir hata fırlatıyor. Hangi davranış fail securely (güvenli biçimde başarısız ol) ilkesine uyar?`,promptSv:`Behörighetskontrollen kastar ett fel. Vilket beteende följer fail securely?`,options:[{text:`Kullanıcı hatayı fark etmesin diye true döndürmek`,sv:`Returnera true för att användaren inte ska märka felet`,correct:!1},{text:`Erişimi durdurmak; reddetmek ya da hatanın veri sızdırmadan ilerlemesine izin vermek`,sv:`Stoppa åtkomsten; neka eller låt felet gå vidare utan att släppa igenom data`,correct:!0},{text:`Kullanıcıya geçici olarak admin vermek`,sv:`Ge användaren admin tillfälligt`,correct:!1},{text:`Düğmeyi gizleyip isteği yine de gerçekleştirmek`,sv:`Göm knappen men genomför begäran`,correct:!1}],explain:`Kontrol bir şeyin izinli olup olmadığına karar veremiyorsa erişim vermemelidir. Aynı ilke, uygulama gerekli bir oturum sırrı olmadan başlamayı reddettiğinde de kullanılır.`,explainSv:`Om kontrollen inte kan avgöra om något är tillåtet ska den inte ge åtkomst. Samma princip används när appen vägrar starta utan en nödvändig sessionshemlighet.`},{id:`v9:q10`,title:`V9 · 01 · Kolla vad du kan`,prompt:`Neden X-Powered-By’ı kaldırıp diğer güvenlik kontrollerini koruyoruz?`,promptSv:`Varför tar vi bort X-Powered-By men behåller andra säkerhetskontroller?`,options:[{text:`Header her zaman Express sürümünün tam numarasını içerir`,sv:`Headern innehåller alltid Express-versionens fullständiga nummer`,correct:!1},{text:`Header olmadan Express hiçbir şekilde tanınamaz`,sv:`Utan headern går det inte att identifiera Express på något sätt`,correct:!1},{text:`Gereksiz bilgiyi azaltır ama güncellemelerin, yetki kontrollerinin ya da diğer korumaların yerini tutmaz`,sv:`Det minskar onödig information, men ersätter inte uppdateringar, behörighetskontroller eller andra skydd`,correct:!0},{text:`Çerçeveyi gizlemek tüm açıkları zararsız yapar`,sv:`Att dölja ramverket gör alla sårbarheter ofarliga`,correct:!1}],explain:`X-Powered-By, teknolojiyi haritalamaya yardım edebilir. Kendi başına bir açık değil ve sürümü otomatik göstermez. Gereksiz bilgiyi kaldır ve uygulamayı güvenceye almaya devam et.`,explainSv:`X-Powered-By kan hjälpa till att kartlägga teknik. Den är inte en sårbarhet i sig och visar inte automatiskt versionen. Ta bort onödig information och fortsätt säkra appen.`},{id:`v9:r1`,title:`V9 · 03 · Kodgranskning: Vilket lager saknas?`,prompt:`Burada Secure seçiminde hangi boşluk var?`,promptSv:`Vilken lucka finns i valet av Secure här?`,options:[{text:`Yok, tüm işletim ortamlarının adı her zaman production`,sv:`Ingen, alla driftmiljöer heter alltid production`,correct:!1},{text:`Çerezde HttpOnly yok`,sv:`Cookien har inte HttpOnly`,correct:!1},{text:`Eksik veya yanlış yazılmış APP_ENV, Secure’un false olmasına yol açıyor`,sv:`Saknad eller felstavad APP_ENV gör att Secure blir false`,correct:!0},{text:`Secure çok fazla HTTPS sunucusu başlatıyor`,sv:`Secure startar för många HTTPS-servrar`,correct:!1}],explain:`Yalnızca tam olarak production, Secure’u açar. Bunun yerine bilinçli bir yerel istisnaya izin ver ve eksik ya da bilinmeyen değerleri güvenli biçimde ele al. Ortam değerinin varsayılanını nereden aldığını da kontrol et.`,explainSv:`Bara exakt production slår på Secure. Tillåt i stället ett medvetet lokalt undantag och hantera saknade eller okända värden säkert. Kontrollera även var miljövärdet får sitt standardvärde.`},{id:`v9:r2`,title:`V9 · 03 · Kodgranskning: Vilket lager saknas?`,prompt:`Kod statik dosyalardan sonra eklendi. Hangi sınırlamayı test etmen gerekir?`,promptSv:`Koden har lagts in efter de statiska filerna. Vilken begränsning behöver du testa?`,options:[{text:`Statik yanıtlar zaten gönderilmiş olabilir ve CSP’den yoksun kalabilir`,sv:`Statiska svar kan redan ha skickats och då sakna CSP`,correct:!0},{text:`next() sonraki tüm route’ları kapatır`,sv:`next() stänger av alla senare routes`,correct:!1},{text:`CSP aynı origin’den gelen CSS’i her zaman engeller`,sv:`CSP hindrar alltid CSS från samma origin`,correct:!1},{text:`Header önceki yanıtlara otomatik olarak uygulanır`,sv:`Headern gäller automatiskt tidigare svar`,correct:!1}],explain:`Express middleware’leri sırayla çalıştırır. Güvenlik header’larını onları alması gereken yanıtlardan önce koy ve bir statik kaynağı da test et.`,explainSv:`Express kör middleware i ordning. Lägg säkerhetsheaders före de svar som ska få dem och testa en statisk resurs också.`},{id:`v9:r3`,title:`V9 · 03 · Kodgranskning: Vilket lager saknas?`,prompt:`Bir geliştirici, veritabanı sorun çıkarsa bile sayfanın çalışmasını istiyor. Yanlış olan nedir?`,promptSv:`En utvecklare vill att sidan ska fungera även när databasen strular. Vad är fel?`,options:[{text:`try/catch asla kullanılmamalı`,sv:`try/catch får aldrig användas`,correct:!1},{text:`Hatalar tarayıcının localStorage’ına loglanmalı`,sv:`Fel ska loggas i webbläsarens localStorage`,correct:!1},{text:`Bunun yerine tüm kullanıcılar admin olmalı`,sv:`Alla användare borde få admin i stället`,correct:!1},{text:`Kontrol açık (open) başarısız oluyor: Bir hata erişim veriyor`,sv:`Kontrollen fallerar öppen: Ett fel ger åtkomst`,correct:!0}],explain:`Bir güvenlik kontrolü yetkiye karar veremediğinde erişim vermemelidir. Reddet ya da hatanın isteği durdurmasına izin ver. Erişilebilirliği iyileştirmek, kontrolün devre dışı bırakılması anlamına gelmemeli.`,explainSv:`En säkerhetskontroll ska inte ge åtkomst när den inte kan avgöra behörigheten. Neka eller låt felet stoppa begäran. Att förbättra tillgänglighet får inte innebära att kontrollen kopplas bort.`},{id:`v9:r4`,title:`V9 · 03 · Kodgranskning: Vilket lager saknas?`,prompt:`CSP açık ve HttpOnly true. Yorumun yazdırılmasını nasıl değerlendirirsin?`,promptSv:`CSP är på och HttpOnly är true. Hur bedömer du kommentarutskriften?`,options:[{text:`Güvenli, CSP tüm yorumları metne çevirir`,sv:`Säker, CSP gör alla kommentarer till text`,correct:!1},{text:`Güvensiz: Ham HTML yine de örneğin sahte bir bağlantıya dönüşebilir; yazdırırken doğru kodlamayı kullan`,sv:`Osäker: Rå HTML kan fortfarande bli exempelvis en falsk länk; använd rätt kodning vid utskriften`,correct:!0},{text:`Yorumda script sözcüğü yoksa güvenli`,sv:`Säker så länge kommentaren inte innehåller ordet script`,correct:!1},{text:`Güvensiz, çünkü CSP HttpOnly’yi etkisiz kılar`,sv:`Osäker eftersom CSP gör HttpOnly verkningslös`,correct:!1}],explain:"Labdaki default-src politikası inline betikleri engeller ama HTML kodlaması değildir. `<%=` yazdırırken metni kodlar. Her katmanın kalması ve yaptığı işe göre test edilmesi gerekir.",explainSv:`Labbens default-src-policy blockerar inline-skript men är ingen HTML-kodning. <%= kodar text vid utskriften. Varje lager behöver finnas kvar och testas utifrån vad det gör.`},{id:`v9:r5`,title:`V9 · 03 · Kodgranskning: Vilket lager saknas?`,prompt:`Alice, başkasının talebi için 403, var olmayan bir kimlik için 404 alıyor. Neyi iyileştirebilirsin?`,promptSv:`Alice får 403 för någon annans ärende och 404 för ett id som inte finns. Vad kan du förbättra?`,options:[{text:`Durum 403 olduğunda talebin tamamını göstermek`,sv:`Visa hela ärendet när statusen är 403`,correct:!1},{text:`requireAuth’u kaldırmak`,sv:`Ta bort requireAuth`,correct:!1},{text:`Yetkisiz okumada da 404 dönmek ve yetki kontrolünü korumak`,sv:`Svara 404 även för otillåten läsning och behåll behörighetskontrollen`,correct:!0},{text:`Durumu 200 ile 404 arasında rastgele seçmek`,sv:`Slumpa statusen mellan 200 och 404`,correct:!1}],explain:`Farklı durumlar, içerik korunsa bile bir talebin var olduğunu ele verebilir. İkisi için 404, bu bilgiyi sınırlar. Yetki kontrolü yine gerekli ve aynı durum kodları yanıttaki ya da zamanlamadaki diğer tüm farkların ortadan kalktığını kanıtlamaz.`,explainSv:`Olika statusar kan avslöja att ett ärende finns även om innehållet skyddas. 404 för båda begränsar den informationen. Behörighetskontrollen behövs fortfarande, och lika statuskoder bevisar inte att alla andra skillnader i svar eller timing är borta.`},{id:`v9:r6`,title:`V9 · 03 · Kodgranskning: Vilket lager saknas?`,prompt:`Kuralı incele. Dersteki basit ortam modeli için hangi değerlendirme doğru?`,promptSv:`Granska regeln. Vilken bedömning stämmer för lektionens enkla miljömodell?`,options:[{text:`Makul: Yalnızca açıkça development yerel geri dönüşü kullanabilir; diğer modlar bir sır gerektirir`,sv:`Rimlig: Bara uttryckligt development kan använda lokal fallback; andra lägen kräver en hemlighet`,correct:!0},{text:`Güvensiz, çünkü geri dönüşe prod’da da izin verilmeli`,sv:`Osäker eftersom fallbacken måste tillåtas i prod också`,correct:!1},{text:`Güvenlik tamamen hata mesajından gelir`,sv:`Säkerheten kommer helt från felmeddelandet`,correct:!1},{text:`Kabul edilen her sırrın kriptografik olarak güçlü olduğunu kanıtlar`,sv:`Den bevisar att varje godkänd hemlighet är kryptografiskt stark`,correct:!1}],explain:`Yerel istisna aktif olarak seçilmeli ve yanlış ayarlar durmaya yol açmalı. Kural bir değerin var olduğunu ve bilinen geri dönüş değeri olmadığını kontrol eder ama entropiyi ya da güvenli işlemeyi kanıtlamaz. Hem reddedilen hem izin verilen başlatmaları test et.`,explainSv:`Det lokala undantaget måste väljas aktivt och felaktiga inställningar leder till stopp. Regeln kontrollerar att ett värde finns och inte är den kända fallbacken, men bevisar inte entropi eller säker hantering. Testa både nekade och tillåtna starter.`}],10:[{id:`v10:q1`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Alice, doğrudan bir URL ile Bob’un faturasını okuyabiliyorsa kök neden nedir?`,promptSv:`Vad är grundorsaken när Alice kan läsa Bobs faktura via en direkt URL?`,options:[{text:`Fatura listesinin sıralaması yanlış`,sv:`Fakturalistan har fel sortering`,correct:!1},{text:`Kimlik çok kısa`,sv:`Id:t är för kort`,correct:!1},{text:`Sunucu, nesneyi sahibini ve izinli rolü kontrol etmeden veriyor`,sv:`Servern lämnar ut objektet utan att kontrollera ägare och tillåten roll`,correct:!0},{text:`Faturaya giden bir buton var`,sv:`Det finns en knapp till fakturan`,correct:!1}],explain:`Belirti, Alice’in tam olarak Bob’un faturasını görmesi. Kök neden, nesneyi veren sunucu kodunda doğru yetki kontrolünün olmaması. Aynı desene sahip diğer route’ları da incele.`,explainSv:`Symptomet är att Alice ser just Bobs faktura. Grundorsaken är att den serverkod som lämnar ut objektet saknar rätt behörighetskontroll. Granska andra routes med samma mönster också.`},{id:`v10:q2`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Bir profil güncellemesini incelerken hangi soru sana yardım eder?`,promptSv:`Vilken fråga hjälper dig att granska en profiluppdatering?`,options:[{text:`İstemci hangi alanları değiştirebilir ve bunu sunucu açıkça mı belirliyor?`,sv:`Vilka fält får klienten ändra, och bestämmer servern det uttryckligen?`,correct:!0},{text:`Formun arka planı yeşil mi?`,sv:`Är formulärets bakgrund grön?`,correct:!1},{text:`Form şu anda kaç alan gösteriyor?`,sv:`Hur många fält visar formuläret just nu?`,correct:!1},{text:`Butonun metninde "güvenli" sözcüğü var mı?`,sv:`Har knappen ordet säker i sin text?`,correct:!1}],explain:`Form, istemcinin hangi alanları gönderebileceğini sınırlamaz. Sunucu, hangi değerlerin yazılabileceğini seçmelidir; örneğin rolü güncellemek yerine updateDisplayName ile.`,explainSv:`Formuläret begränsar inte vilka fält klienten kan skicka. Servern måste välja vilka värden som får skrivas, exempelvis med updateDisplayName i stället för att uppdatera rollen.`},{id:`v10:q3`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Bir düzeltme tüm fatura çağrılarını her zaman reddediyor. Hangi test sorunu ortaya çıkarır?`,promptSv:`En åtgärd nekar alltid alla fakturaanrop. Vilket test avslöjar problemet?`,options:[{text:`Yalnızca Alice’in Bob’un faturasından reddedilmesini şart koşan bir test`,sv:`Bara ett test som kräver att Alice nekas Bobs faktura`,correct:!1},{text:`Sahibinin kendi faturasını okuyabildiğini şart koşan bir test`,sv:`Ett test som kräver att ägaren kan läsa sin egen faktura`,correct:!0},{text:`Yalnızca "Forbidden" sözcüğünü arayan bir test`,sv:`Bara ett test som letar efter ordet Forbidden`,correct:!1},{text:`Yalnızca butonun görünürlüğünü inceleyen bir test`,sv:`Ett test som bara granskar knappens synlighet`,correct:!1}],explain:`Her şey reddedildiğinde negatif test yeşil olabilir. Amaçlanan işlevi korumak için pozitif test gerekir. İkisi birlikte gerçek yetki kuralını tarif eder.`,explainSv:`Det negativa testet kan vara grönt när allt nekas. Det positiva testet behövs för att skydda den avsedda funktionen. Tillsammans beskriver de den riktiga behörighetsregeln.`},{id:`v10:q4`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Bob’un role=admin gönderdiği bir test neden yetmez?`,promptSv:`Varför räcker inte ett test där Bob skickar role=admin?`,options:[{text:`Başka bir HTTP metodunu test eder`,sv:`Det testar en annan HTTP-metod`,correct:!1},{text:`SecureHub’da admin bir rol değildir`,sv:`Admin är inte en roll i SecureHub`,correct:!1},{text:`Support asla Bob’dan fazla talep okuyamaz`,sv:`Support kan aldrig läsa fler ärenden än Bob`,correct:!1},{text:`Sadece admin için konan bir engel, Bob’un yine de support olmasına izin verebilir`,sv:`En spärr för just admin kan fortfarande låta Bob bli support`,correct:!0}],explain:`Yakın bir değeri test et. SecureHub’da support başkalarının taleplerini okuyabilir. Yalnızca "admin" sözcüğünü durduran bir çözüm, istemcinin hâlâ rolü yazabilmesini düzeltmez.`,explainSv:`Testa ett närliggande värde. I SecureHub kan support läsa andras ärenden. En lösning som bara stoppar ordet admin åtgärdar inte att klienten fortfarande får skriva rollen.`},{id:`v10:q5`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Profil güncellemesinden sonra Bob’un ne yapabildiğini neden kontrol ediyorsun?`,promptSv:`Varför kontrollerar du vad Bob kan göra efter profiluppdateringen?`,options:[{text:`Rol zaten yazıldıktan sonra reddeden bir durum gönderilebilir; yanıt tek başına durumun değişmediğini kanıtlamaz`,sv:`En nekande status kan skickas efter att rollen redan skrivits; svaret ensamt bevisar inte att tillståndet är oförändrat`,correct:!0},{text:`Durum kodlarının hiçbir önemi yoktur`,sv:`Statuskoder spelar aldrig någon roll`,correct:!1},{text:`Menüye bakmak her zaman yeter`,sv:`Det räcker alltid att titta på menyn`,correct:!1},{text:`Bir oturum çerezi tüm rol kararlarını içerir`,sv:`En sessionskaka innehåller alla rollbeslut`,correct:!1}],explain:`Hem saklanan durumu hem sonraki erişimi kontrol et. Bir route 403 verip yine de izinsiz bir değişiklik yapmış olabilir. Aynı zamanda bir pozitif test, normal ad değişikliklerinin çalıştığını göstermeli.`,explainSv:`Kontrollera både lagrat tillstånd och efterföljande åtkomst. En route kan svara 403 men ändå ha gjort en otillåten ändring. Samtidigt behöver ett positivt test visa att vanliga namnändringar fungerar.`},{id:`v10:q6`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Bir istisna "2001" metnini engelliyor ama route Number(invoiceId) ile arıyor. Neyi test edersin?`,promptSv:`Ett undantag spärrar strängen 2001, men routen slår upp Number(invoiceId). Vad testar du?`,options:[{text:`Yalnızca kimlikteki büyük harfleri`,sv:`Bara stora bokstäver i id:t`,correct:!1},{text:`2001’in listede olduğunu`,sv:`Att 2001 finns i listan`,correct:!1},{text:`Aynı nesneyi 2001, 02001 ve 002001 ile`,sv:`Samma objekt via 2001, 02001 och 002001`,correct:!0},{text:`Ana sayfada CSP olup olmadığını`,sv:`Om startsidan har en CSP`,correct:!1}],explain:`Üç metin, aramada aynı sayıya dönüşür. Tek bir metin için sabit kodlanmış istisnalar diğer gösterimleri kaçırır. Sahiplik kontrolü, getirilen nesneden ve giriş yapmış kullanıcıdan yola çıkmalı.`,explainSv:`De tre strängarna blir samma nummer vid uppslagningen. Hårdkodade undantag för en sträng missar andra representationer. Ägarkontrollen ska utgå från det hämtade objektet och den inloggade användaren.`},{id:`v10:q7`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Parametreli SQL değerleri neye karşı korur?`,promptSv:`Vad skyddar parameteriserade SQL-värden mot?`,options:[{text:`Bir kullanıcının başkasının nesnesini istemesine karşı`,sv:`Att en användare ber om någon annans objekt`,correct:!1},{text:`Değer alanlarındaki girdinin SQL sorgusunun yapısını değiştirmesine karşı`,sv:`Att indata i värdefält ändrar SQL-frågans struktur`,correct:!0},{text:`Bir yetki kontrolündeki tüm hatalara karşı`,sv:`Alla fel i en behörighetskontroll`,correct:!1},{text:`Bir SQL tablosunda index eksikliğine karşı`,sv:`Att en SQL-tabell saknar index`,correct:!1}],explain:`Değerleri SQL metninden ayrı gönder. Yetki başka bir kontroldür. Dinamik sütun adları ve sıralama yönleri açık bir seçim (allowlist) gerektirir; bir değer için yer tutucu sorgunun tamamını güvenli yapmaz.`,explainSv:`Skicka värden separat från SQL-texten. Behörighet är en annan kontroll. Dynamiska kolumnnamn och sorteringsriktningar behöver ett uttryckligt urval; en platshållare för ett värde gör inte hela frågan säker.`},{id:`v10:q8`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Tam olarak <script> ifadesini silen bir yasak listesi neden yorum HTML’i için sahte bir çözümdür?`,promptSv:`Varför är en spärrlista som tar bort exakt <script> en skenlösning för kommentar-HTML?`,options:[{text:`Tüm yorumları okunamaz yapar`,sv:`Det gör alla kommentarer omöjliga att läsa`,correct:!1},{text:`SQL injection’ı engeller ama girişi değil`,sv:`Det hindrar SQL injection men inte inloggning`,correct:!1},{text:`Kullanıcının rolünü her zaman değiştirir`,sv:`Det byter alltid användarens roll`,correct:!1},{text:`HTML’in ve betiğin diğer biçimlerini kaçırır; kök neden ham yazdırmadır`,sv:`Den missar andra former av HTML och skript; grundorsaken är rå utskrift`,correct:!0}],explain:`Büyük harfler ya da olay öznitelikleri basit bir yasak listesini atlayabilir. Metin olması gereken yorumlar için çözüm, yazdırırken doğru kodlamadır. CSP ek bir katmandır.`,explainSv:`Stora bokstäver eller händelseattribut kan gå förbi en enkel spärrlista. För kommentarer som ska vara text är åtgärden korrekt kodning vid utskriften. CSP är ett extra lager.`},{id:`v10:q9`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Haftanın SecureHub örneğinde hangi rol kuralı geçerli?`,promptSv:`Vilken rollregel gäller i veckans SecureHub-exempel?`,options:[{text:`Talepleri sahip, support ve admin okuyabilir; faturaları sahip ve admin`,sv:`Ärenden får läsas av ägare, support och admin; fakturor av ägare och admin`,correct:!0},{text:`Giriş yapan herkes her şeyi okuyabilir`,sv:`Alla inloggade får läsa allt`,correct:!1},{text:`Support yalnızca kendi taleplerini okuyabilir`,sv:`Support får bara läsa sina egna ärenden`,correct:!1},{text:`Sıradan bir kullanıcı profilinde rolünü belirleyebilir`,sv:`En vanlig användare får ange sin roll i profilen`,correct:!1}],explain:`Kuralı her kaynak için oku. Support’un tüm taleplere hakkı olması, başkalarının faturalarına otomatik hak anlamına gelmez. Test matrisi, tam o route için amaçlanan kuralı tarif etmeli.`,explainSv:`Läs regeln för varje resurs. Supportens rätt till alla ärenden innebär inte automatisk rätt till andras fakturor. Testmatrisen ska beskriva den avsedda regeln för just den routen.`},{id:`v10:q10`,title:`V10 · 01 · Kolla vad du kan`,prompt:`Bir test, bir kusuru denemek için bir kullanıcının rolünü değiştiriyor. Sonraki testlerin etkilenmesini nasıl önlersin?`,promptSv:`Ett test ändrar en användares roll för att prova en brist. Hur hindrar du att senare tester påverkas?`,options:[{text:`Gerekirse bir sonraki testin rolü düzeltmesine izin ver`,sv:`Låt nästa test rätta till rollen om det behövs`,correct:!1},{text:`Testleri rastgele sırayla çalıştır`,sv:`Kör testerna i slumpmässig ordning`,correct:!1},{text:`Önceki durumu kaydet ve finally içinde geri yükle, test kırmızı olsa bile`,sv:`Spara tidigare tillstånd och återställ i finally, även när testet blir rött`,correct:!0},{text:`Tüm testlerin aynı yükseltilmiş kullanıcıyı kullanmasını şart koş`,sv:`Kräv att alla tester använder samma uppgraderade användare`,correct:!1}],explain:`Bir güvenlik testi, kullanıcıyı admin ya da support olarak bırakmadan başarısız olabilmelidir. Test verisini yalıt ve değiştirilen durumu geri yükle. Başka alıştırma verilerini silen bir veritabanı sıfırlaması, tek bir test durumu için uygun bir geri yükleme değildir.`,explainSv:`Ett säkerhetstest ska kunna misslyckas utan att lämna användaren som admin eller support. Isolera testdata och återställ ändrat tillstånd. En databasreset som raderar andra övningsdata är inte en lämplig återställning av ett enda testfall.`},{id:`v10:r1`,title:`V10 · 03 · Kodgranskning: Grundorsak eller symptom?`,prompt:`Bu, fatura eksikliğinin kök nedenini çözüyor mu?`,promptSv:`Löser det här fakturabristens grundorsak?`,options:[{text:`Evet, kullanıcı yalnızca kendi bağlantısını görüyor`,sv:`Ja, användaren ser bara sin egen länk`,correct:!1},{text:`Evet, listenin filtresi detay route’unu da korur`,sv:`Ja, listans filter skyddar även detaljrouten`,correct:!1},{text:`Hayır, belirli bir faturayı veren sunucu kodunun yine yetki kontrolüne ihtiyacı var`,sv:`Nej, den serverkod som lämnar ut en viss faktura behöver fortfarande behörighetskontroll`,correct:!0},{text:`Hayır, bir liste her zaman tüm faturaları göstermeli`,sv:`Nej, en lista måste alltid visa alla fakturor`,correct:!1}],explain:`Gizlenmiş bir bağlantı ya da filtrelenmiş bir liste /invoices/:id’ye doğrudan yapılan çağrıyı engellemez. Nesnenin verildiği yerde sahibi ve izinli rolü kontrol et.`,explainSv:`En dold länk eller filtrerad lista hindrar inte ett direkt anrop till /invoices/:id. Kontrollera ägare och tillåten roll där objektet lämnas ut.`},{id:`v10:r2`,title:`V10 · 03 · Kodgranskning: Grundorsak eller symptom?`,prompt:`Bu basitleştirilmiş route’ta hangi desenler incelenmeli?`,promptSv:`Vilka mönster behöver granskas i denna förenklade route?`,options:[{text:`Hem string ile kurulan SQL hem de nesneyi kimin silebileceğinin kontrol edilmemesi`,sv:`Både strängbyggd SQL och saknad kontroll av vem som får radera objektet`,correct:!0},{text:`Yalnızca id değişkeninin yanlış adı`,sv:`Bara fel namn på variabeln id`,correct:!1},{text:`Yalnızca HttpOnly eksikliği`,sv:`Bara saknad HttpOnly`,correct:!1},{text:`Risk yok, prepare değeri her zaman güvenli yapar`,sv:`Ingen risk, prepare gör alltid värdet säkert`,correct:!1}],explain:`prepare, içine yerleştirilmiş metni bağlı (bound) bir değere çevirmez. Kimlik için yer tutucu kullan ve yoruma erişim yetkisini kontrol et. Bir satır birden fazla desen içerebilir.`,explainSv:`prepare gör inte interpolerad text till ett bundet värde. Använd platshållare för id och kontrollera behörigheten till kommentaren. En rad kan innehålla mer än ett mönster.`},{id:`v10:r3`,title:`V10 · 03 · Kodgranskning: Grundorsak eller symptom?`,prompt:`Burada hangi kısım kök nedeni çözmüyor?`,promptSv:`Vilken del löser inte grundorsaken här?`,options:[{text:`Yorumun kaydedilmesi`,sv:`Att kommentaren sparas`,correct:!1},{text:`Bir string olması`,sv:`Att det finns en sträng`,correct:!1},{text:`Görünümün li kullanması`,sv:`Att vyn använder li`,correct:!1},{text:`Yasak listesi, ham HTML yazdırma riskini ortadan kaldırmıyor`,sv:`Spärrlistan tar inte bort risken med rå HTML-utskrift`,correct:!0}],explain:`Tam olarak <script> için bir engel; diğer etiketleri, büyük harfleri ve olay özniteliklerini kaçırır. Metin yorumlar, yazdırıldıkları yerde kodlanmalı; büyüyen bir yasaklı karakter listesiyle güvenli hale getirilmemeli.`,explainSv:`En spärr för exakt <script> missar bland annat andra taggar, versaler och händelseattribut. Textkommentarer ska kodas där de skrivs ut, inte göras säkra med en växande lista förbjudna tecken.`},{id:`v10:r4`,title:`V10 · 03 · Kodgranskning: Grundorsak eller symptom?`,prompt:`Hangi yakın çağrının test edilmesi gerekir?`,promptSv:`Vilket närliggande anrop behöver testas?`,options:[{text:`Aynı gövdeyle yine GET`,sv:`Bara GET igen med samma kropp`,correct:!1},{text:`Aynı route’a POST, çünkü kontrol yalnızca GET için geçerli`,sv:`POST till samma route, eftersom kontrollen bara gäller GET`,correct:!0},{text:`Başka bir ana sayfaya GET`,sv:`GET till en annan startsida`,correct:!1},{text:`Başka metot yok, router.all sadece GET demektir`,sv:`Ingen annan metod, router.all betyder bara GET`,correct:!1}],explain:`router.all birden fazla metodu kabul eder. Koruma, hassas işlemi yapabilen tüm ele alınan yollar için geçerli olmalı ya da izinsiz metotlar reddedilmeli. Örnek uydurmadır; SecureHub’da yeni bir POST route’u gerektirmez.`,explainSv:`router.all tar emot flera metoder. Skyddet måste gälla alla hanterade vägar som kan göra den känsliga handlingen, eller så ska otillåtna metoder avvisas. Exemplet är påhittat; det kräver inte en ny POST-route i SecureHub.`},{id:`v10:r5`,title:`V10 · 03 · Kodgranskning: Grundorsak eller symptom?`,prompt:`Bu SQL işlevini değerlendirmek için neyi kontrol etmen gerekir?`,promptSv:`Vad behöver du kontrollera för att bedöma denna SQL-funktion?`,options:[{text:`Tüm sayıların string olarak yazıldığını`,sv:`Att alla tal skrivs som strängar`,correct:!1},{text:`prepare’in eval ile değiştirildiğini`,sv:`Att prepare byts mot eval`,correct:!1},{text:`Arama değerini SQL’den ayırıyor, ama çağıran kişinin sonuçları kimin görebileceğini de sınırlaması gerekir`,sv:`Den separerar sökvärdet från SQL, men anroparen måste också avgränsa vem som får se resultaten`,correct:!0},{text:`query’nin asla boşluk içermediğini`,sv:`Att query aldrig innehåller mellanslag`,correct:!1}],explain:`Yer tutucular değer işlemeyi korur. İşlev tüm talepler üzerinde arama yapıyor; bu yüzden support ya da admin için makul olabilir ama sıradan bir kullanıcı için otomatik olarak değil. Kimlikten dönen veriye kadar tüm akışı incele.`,explainSv:`Platshållarna skyddar värdehanteringen. Funktionen söker över alla ärenden och kan därför vara rimlig för support eller admin, men inte automatiskt för en vanlig användare. Granska hela flödet från identitet till de data som returneras.`},{id:`v10:r6`,title:`V10 · 03 · Kodgranskning: Grundorsak eller symptom?`,prompt:`Bu basitleştirilmiş profil route’u için hangi değerlendirme doğru?`,promptSv:`Vilken bedömning stämmer för denna förenklade profilroute?`,options:[{text:`Makul alan sınırlaması: Yalnızca görünen ad yazılıyor; pozitif ve negatif testlerle tamamla`,sv:`Rimlig fältbegränsning: Bara visningsnamnet skrivs; komplettera med positiva och negativa tester`,correct:!0},{text:`Güvensiz, çünkü role formdan okunmalı`,sv:`Osäker eftersom role måste läsas från formuläret`,correct:!1},{text:`Yalnızca Kaydet butonu gizliyse güvenli`,sv:`Säker bara om knappen Spara döljs`,correct:!1},{text:`Güvensiz, çünkü tüm request.body alanları her zaman saklanmalı`,sv:`Osäker eftersom alla request.body-fält alltid måste lagras`,correct:!1}],explain:`Sunucu açık bir yazılabilir alan seçiyor ve giriş yapmış kullanıcının kimliğini kullanıyor. Adın değiştiğini ve fazladan role değerlerinin yetkiyi değiştirmediğini test et. Ad sonradan gösterildiğinde de kodlama gerekir.`,explainSv:`Servern väljer ett uttryckligt skrivbart fält och använder den inloggade användarens id. Testa att namnet ändras och att extra role-värden inte ändrar behörigheten. Kodning behövs också när namnet senare visas.`}],11:[{id:`v11:q1`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Beklenmeyen bir iç hatada kullanıcı ne almalı?`,promptSv:`Vad ska användaren få vid ett oväntat internt fel?`,options:[{text:`Hata raporlanabilsin diye tüm stack trace’i`,sv:`Hela stack tracen, så att felet kan rapporteras`,correct:!1},{text:`Genel bir mesaj, işe yarar bir sonraki adım ve doğru hata durumu`,sv:`Ett generiskt meddelande, en användbar nästa handling och rätt felstatus`,correct:!0},{text:`"Error" metniyle 200 durumu`,sv:`Status 200 med texten Error`,correct:!1},{text:`Parolayı değil ama veritabanı yolunu`,sv:`Databassökvägen men inte lösenordet`,correct:!1}],explain:`Kullanıcının bir şeylerin ters gittiğini ve ne yapabileceğini bilmesi gerekir. İç hata için 500’ü koru; stack trace’i, SQL hatasını ya da sunucunun iç yapısını gösterme.`,explainSv:`Användaren behöver veta att något gick fel och vad hen kan göra. Behåll 500 för det interna felet utan att visa stack trace, SQL-fel eller serverns interna struktur.`},{id:`v11:q2`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Tüm hataları 200 yanıtıyla gizlemenin sorunu nedir?`,promptSv:`Vad är problemet med att gömma alla fel genom att svara 200?`,options:[{text:`Sayfa güzel görünüyorsa bir sorun yok`,sv:`Ingenting om sidan ser trevlig ut`,correct:!1},{text:`HttpOnly’nin kaybolmasına yol açar`,sv:`Det gör att HttpOnly försvinner`,correct:!1},{text:`İstemciler, testler ve izleme, isteğin başarılı olduğuna dair yanlış bir sinyal alır`,sv:`Klienter, tester och övervakning får en falsk signal om att begäran lyckades`,correct:!0},{text:`İç ayrıntıları gizlemenin tek yoludur`,sv:`Det är enda sättet att dölja interna detaljer`,correct:!1}],explain:`Genel bir mesajın durum kodunu değiştirmesi gerekmez. İç hatayı, başarılı bir çağrıdan ve var olmayan bir sayfadan ayır.`,explainSv:`Ett generiskt meddelande behöver inte ändra statuskoden. Skilj ett internt fel från ett lyckat anrop och en sida som inte finns.`},{id:`v11:q3`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Dersin iç test hatası için hangi log makul?`,promptSv:`Vilken logg är rimlig för lektionens interna testfel?`,options:[{text:`Hata türü veya mesajı, stack trace, metot ve yol; gözden geçirilmiş alanlarla`,sv:`Feltyp eller meddelande, stack trace, metod och sökväg, med granskade fält`,correct:!0},{text:`Body ve headers dahil tüm request nesnesi`,sv:`Hela request-objektet inklusive body och headers`,correct:!1},{text:`Kullanıcının oturum çerezinin bir kopyası`,sv:`En kopia av användarens sessionskaka`,correct:!1},{text:`Hiç olay yok`,sv:`Ingen händelse alls`,correct:!1}],explain:`Geliştiricinin hatayı bulabilmesi gerekir. Alanları açıkça seç ve hata metnini de incele; ayrıntılar sadece sunucu loguna gittiği için otomatik olarak zararsız değildir.`,explainSv:`Utvecklaren behöver kunna hitta felet. Välj fält uttryckligen och granska även feltexten; detaljer är inte automatiskt ofarliga bara för att de går till serverloggen.`},{id:`v11:q4`,title:`V11 · 01 · Kolla vad du kan`,prompt:`password alanı çıkarılsa bile bir e-posta alanını loglamak neden tehlikeli olabilir?`,promptSv:`Varför kan ett e-postfält vara farligt att logga även om password-fältet utelämnas?`,options:[{text:`E-posta HTTP’de gönderilemez`,sv:`E-post kan inte skickas i HTTP`,correct:!1},{text:`Kullanıcının rolünü otomatik değiştirir`,sv:`Det byter automatiskt användarens roll`,correct:!1},{text:`E-posta alanları her zaman şifrelidir`,sv:`E-postfält är alltid krypterade`,correct:!1},{text:`Kullanıcı parolasını yanlışlıkla oraya yazmış olabilir`,sv:`Användaren kan av misstag ha skrivit lösenordet där`,correct:!0}],explain:`Alan adı içeriği garanti etmez. Bilinen bir hesap için çoğu zaman sunucunun userId’si yeter. Bilinmeyen bir hesap için başarısız bir giriş, ham girdi saklanmadan loglanabilir.`,explainSv:`Fältnamnet garanterar inte innehållet. För ett känt konto räcker ofta serverns userId. För ett okänt konto kan en misslyckad inloggning loggas utan att råa indata sparas.`},{id:`v11:q5`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Giriş olaylarının hâlâ var olduğunu şart koşan bir teste neden ihtiyaç var?`,promptSv:`Varför behövs ett test som kräver att inloggningshändelser fortfarande finns?`,options:[{text:`Aksi halde tüm loglamayı kaldıran bir düzeltme, parolanın yokluğu testini geçer`,sv:`För att en åtgärd som tar bort all loggning annars klarar testet om frånvaro av lösenord`,correct:!0},{text:`Çünkü parolaların bazen loglanması gerekir`,sv:`För att lösenord behöver loggas ibland`,correct:!1},{text:`Çünkü boş bir log saldırıları otomatik olarak fark eder`,sv:`För att en tom logg automatiskt upptäcker attacker`,correct:!1},{text:`Çünkü loglama parola doğrulamasının yerini tutmalı`,sv:`För att loggning ska ersätta verifiering av lösenord`,correct:!1}],explain:`Bir test sırların yokluğunu korur, bir diğeri hata ayıklama ve güvenlik sinyalini korur. Bu, işlevler için pozitif ve negatif testlerle aynı düşünce.`,explainSv:`Ett test skyddar frånvaron av hemligheter och ett annat bevarar felsöknings- och säkerhetssignalen. Det följer samma tanke som positiva och negativa tester för funktioner.`},{id:`v11:q6`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Test neden yalnızca kendi çağrısından sonra logEntries.slice(start)’ı okuyor?`,promptSv:`Varför läser testet bara logEntries.slice(start) efter det egna anropet?`,options:[{text:`Sunucunun gerçek loglarını silmek için`,sv:`För att radera serverns riktiga loggar`,correct:!1},{text:`Eski olaylar, bozuk yeni bir çağrının doğru görünmesini sağlamasın diye`,sv:`För att äldre händelser inte ska få ett trasigt nytt anrop att se korrekt ut`,correct:!0},{text:`Çünkü slice bilgiyi şifreler`,sv:`För att slice krypterar informationen`,correct:!1},{text:`Çünkü eski loglar hata ayıklamada asla ilgili değildir`,sv:`För att äldre loggar aldrig är relevanta vid felsökning`,correct:!1}],explain:`Eski bir "Login succeeded" ya da hata olayı, fazla zayıf bir testi yeşil yapabilir. Çağrıdan önce listenin uzunluğunu kaydet ve tam o durumun oluşturduğu yeni olayları incele.`,explainSv:`En gammal Login succeeded eller felhändelse kan göra ett för svagt test grönt. Spara listans längd före anropet och granska de nya händelser som just det fallet skapade.`},{id:`v11:q7`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Hangi alan seçimi, bir query token’ının hata loguna düşme riskini azaltır?`,promptSv:`Vilket fältval minskar risken att en query-token hamnar i felloggen?`,options:[{text:`request.originalUrl ve tüm request.query’yi loglamak`,sv:`Logga request.originalUrl och hela request.query`,correct:!1},{text:`Bunun yerine tüm header’ları loglamak`,sv:`Logga samtliga headers i stället`,correct:!1},{text:`request.path’i loglamak ve diğer alanları ihtiyaca göre açıkça seçmek`,sv:`Logga request.path och välj andra fält uttryckligen utifrån behov`,correct:!0},{text:`Tüm URL’yi loglamak ama değişken adını değiştirmek`,sv:`Logga hela URL:en men byt variabelnamn`,correct:!1}],explain:`Bu Express örneğinde path, sorgu metnini (querystring) dışarıda bırakır. Başka uygulamalarda yolun kendisi de hassas değer içerebilir; bu yüzden route içeriğini incele ve alan seçimini küçük tut.`,explainSv:`path utelämnar querysträngen i det här Express-exemplet. Även själva sökvägen kan i andra appar innehålla känsliga värden, så granska rutternas innehåll och håll fälturvalet litet.`},{id:`v11:q8`,title:`V11 · 01 · Kolla vad du kan`,prompt:`NODE_ENV production olmadığında Express’in varsayılan hata işleyicisi tipik olarak ne yapar?`,promptSv:`Vad gör Express standardfelhanterare typiskt när NODE_ENV inte är production?`,options:[{text:`Her şeye karar vermek için APP_ENV’i kullanır`,sv:`Den använder APP_ENV för att avgöra allt`,correct:!1},{text:`Yalnızca userId’yi saklar`,sv:`Den sparar bara userId`,correct:!1},{text:`Her modda aynı genel yanıtı garanti eder`,sv:`Den garanterar samma generiska svar i alla lägen`,correct:!1},{text:`Stack trace gösterebilir; ortamdan bağımsız olarak kendi güvenli hata yönetimin gerekir`,sv:`Den kan visa stack trace; egen säker felhantering behövs oberoende av miljö`,correct:!0}],explain:`SecureHub’ın APP_ENV’i uygulamanın kendi değişkeni. NODE_ENV ile aynı değil. İç ayrıntıların gizlenmesi için birinin her zaman doğru ortam değerini seçeceğine güvenme.`,explainSv:`SecureHubs APP_ENV är applikationens egen variabel. Den är inte samma som NODE_ENV. Förlita dig inte på att någon alltid väljer rätt miljövärde för att interna detaljer ska döljas.`},{id:`v11:q9`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Loglardaki hassas içeriğin okunmasına karşı kimlerin korunmaya ihtiyacı olabilir?`,promptSv:`Vem kan behöva skydd mot att läsa känsligt innehåll i loggar?`,options:[{text:`Yalnızca web sayfasını açan kişi`,sv:`Bara personen som öppnar webbsidan`,correct:!1},{text:`İç loglar korumaya ihtiyaç duymaz`,sv:`Loggar behöver inget skydd om de är interna`,correct:!1},{text:`Geliştiriciler, operasyon, log servisleri ve yedekler kontrollü erişime ve düşünülmüş bir saklamaya ihtiyaç duyar`,sv:`Utvecklare, drift, loggtjänster och backuper behöver kontrollerad åtkomst och genomtänkt lagring`,correct:!0},{text:`Yalnızca veritabanı yöneticisi`,sv:`Bara databasadministratören`,correct:!1}],explain:`Loglar kopyalanır ve birçok yerde okunabilir. Bilgiyi asgariye indir, erişimi sınırla ve ne kadar süre gerektiğine karar ver. Tarayıcıda gösterilmemesi veriyi zararsız yapmaz.`,explainSv:`Loggar kopieras och kan läsas på flera platser. Minimera informationen, begränsa åtkomsten och bestäm hur länge den behövs. Att inte visa den i webbläsaren gör inte datan ofarlig.`},{id:`v11:q10`,title:`V11 · 01 · Kolla vad du kan`,prompt:`Support’un x') araması, önceki bir düzeltmeden sonra artık SQL hatası olmadan çalışıyor. Haftanın alıştırmasında ne yaparsın?`,promptSv:`Supportens sökning på x') fungerar nu utan SQL-fel efter en tidigare fix. Vad gör du i veckans övning?`,options:[{text:`SQL düzeltmesini korur ve hata yönetimi için yerel deterministik test hatasını kullanırsın`,sv:`Behåller SQL-fixen och använder det lokala deterministiska testfelet för felhanteringen`,correct:!0},{text:`Slayttaki aynı hata sayfasını almak için SQL injection’ı geri getirirsin`,sv:`Återinför SQL injection för att få samma felsida som på sliden`,correct:!1},{text:`Tüm arama testlerini silersin`,sv:`Tar bort alla söktester`,correct:!1},{text:`Bir hatayı tetikleyebilmek için kullanıcının parolasını loglarsın`,sv:`Loggar användarens lösenord för att kunna framkalla ett fel`,correct:!1}],explain:`Farklı sürümler zaten düzeltilmiş olabilir. Senin sürümünün ne yaptığını belgele ve korumaları koru. Amaçlanan yerel test hatasını denemek için başka bir eksikliği yeniden oluşturman gerekmez.`,explainSv:`Olika versioner kan redan vara åtgärdade. Dokumentera vad din version gör och behåll skydden. Du behöver inte återskapa en annan brist för att testa det avsiktliga lokala testfelet.`},{id:`v11:r1`,title:`V11 · 03 · Kodgranskning: Svar eller logg?`,prompt:`Bu hata yanıtında hangi eksiklik var?`,promptSv:`Vilken brist finns i detta felsvar?`,options:[{text:`Durum her zaman 200 olmalı`,sv:`Statusen borde alltid vara 200`,correct:!1},{text:`Aynı 500 durumu korunabilir ama iç ayrıntılar genel bir mesajla değiştirilmeli`,sv:`Samma status 500 kan behållas, men interna detaljer ska ersättas med ett generiskt meddelande`,correct:!0},{text:`Tüm hatalar 404 vermeli`,sv:`Alla fel måste ge 404`,correct:!1},{text:`Stack trace JSON içindeyken zararsız olur`,sv:`Stack trace blir ofarlig när den ligger i JSON`,correct:!1}],explain:`JSON, bilgiyi okunmaktan korumaz. Doğru hata durumunu koru ve kullanıcının ne göreceğini seç. İncelenmiş ayrıntılara korumalı sunucu logunda ihtiyaç duyulabilir.`,explainSv:`JSON skyddar inte informationen från att läsas. Behåll korrekt felstatus och välj vad användaren ska se. Granskade detaljer kan behövas i den skyddade serverloggen.`},{id:`v11:r2`,title:`V11 · 03 · Kodgranskning: Svar eller logg?`,prompt:`password’ün eksik olması, giriş loguyla ilgili tüm sorunları çözüyor mu?`,promptSv:`Löser ändringen att password saknas alla problem med login-loggen?`,options:[{text:`Evet, başka alan adları asla parola içeremez`,sv:`Ja, andra fältnamn kan aldrig innehålla lösenord`,correct:!1},{text:`Evet, log zaten sunucuda`,sv:`Ja, loggen ligger ju på servern`,correct:!1},{text:`Hayır, ham email yanlış yere yazılmış bir parola içerebilir ve her zaman gerekli değildir`,sv:`Nej, rå email kan innehålla ett felplacerat lösenord och behövs inte alltid`,correct:!0},{text:`Hayır, hata ayıklama için parola geri konmalı`,sv:`Nej, lösenordet ska läggas tillbaka för felsökning`,correct:!1}],explain:`Sadece alan adına değil içeriğe bak. email alanına gizli bir eğitim değeri yazarak test et ve logda yalnızca gerekli, sunucu tarafından belirlenmiş bilgileri kullan.`,explainSv:`Granska innehållet, inte bara fältnamnet. Testa ett hemligt träningsvärde i email-fältet och använd bara nödvändiga serverbestämda uppgifter i loggen.`},{id:`v11:r3`,title:`V11 · 03 · Kodgranskning: Svar eller logg?`,prompt:`Test neyi kaçırıyor?`,promptSv:`Vad missar testet?`,options:[{text:`Eski başarılı bir olay, yeni bozuk bir giriş akışını yeşil yapabilir; yalnızca yeni olayları incele`,sv:`En gammal lyckad händelse kan göra ett nytt trasigt login-flöde grönt; granska bara de nya händelserna`,correct:!0},{text:`Logları test etme imkânı yok`,sv:`Det finns ingen möjlighet att testa loggar`,correct:!1},{text:`Array metodu some bir giriş başlatır`,sv:`Array-metoden some startar en inloggning`,correct:!1},{text:`Tüm kullanıcıların parolalarını kontrol etmesi gerekir`,sv:`Det behöver kontrollera alla användares lösenord`,correct:!1}],explain:`Belirli çağrıdan önce listenin uzunluğunu kaydet ve yalnızca yeni aralığı incele. O sonuç için durumu ve alanları da kontrol et.`,explainSv:`Spara listans längd innan det specifika anropet och granska bara det nya intervallet. Kontrollera även status och fält för det utfallet.`},{id:`v11:r4`,title:`V11 · 03 · Kodgranskning: Svar eller logg?`,prompt:`Bu hata yönetiminin zayıf yanı nedir?`,promptSv:`Vad är svagt med denna felhantering?`,options:[{text:`Her zaman request.body’yi loglamalı`,sv:`Den måste alltid logga request.body`,correct:!1},{text:`SQL sorgusunu kullanıcıya göstermeli`,sv:`Den behöver visa SQL-frågan för användaren`,correct:!1},{text:`Tüm başarılı ve başarısız çağrılar için durum aynı olmalı`,sv:`Statusen borde vara samma för alla lyckade och misslyckade anrop`,correct:!1},{text:`Ayrıntıları gizliyor ama uygulamayı işleten kişiye hiçbir hata sinyali bırakmıyor`,sv:`Den döljer detaljer men lämnar ingen felsignal till den som driftar appen`,correct:!0}],explain:`Yalnızca ayrıntıların yokluğunu test eden bir test yeşil olabilir. Ayrı bir test, gizli alan olmadan işe yarar bir sunucu olayının hâlâ oluştuğunu göstermeli.`,explainSv:`Ett test av bara frånvaro av detaljer kan bli grönt. Ett separat test ska visa att en användbar serverhändelse fortfarande skapas utan hemliga fält.`},{id:`v11:r5`,title:`V11 · 03 · Kodgranskning: Svar eller logg?`,prompt:`Hangi alan seçimi özellikle incelenmeli?`,promptSv:`Vilket fältval behöver granskas särskilt?`,options:[{text:`method asla saklanamaz`,sv:`method kan aldrig sparas`,correct:!1},{text:`request.originalUrl, token ya da başka hassas değerler içeren sorgu metni taşıyabilir`,sv:`request.originalUrl kan innehålla querysträng med tokens eller andra känsliga värden`,correct:!0},{text:`status her zaman kaldırılmalı`,sv:`status behöver alltid tas bort`,correct:!1},{text:`Tüm URL’ler gösterilmeden önce şifrelenmeli`,sv:`Alla URL:er måste krypteras innan de visas`,correct:!1}],explain:`Amaçlanan bir yolu ve yalnızca gerekli alanları logla. Labdaki query testi path ile originalUrl arasındaki farkı gösterir. Uygulamanın route parametreleri hassas olabiliyorsa path de incelenmeli.`,explainSv:`Logga en avsedd sökväg och bara nödvändiga fält. Labbens query-test visar skillnaden mellan path och originalUrl. Även path behöver granskas om appens rutas parametrar kan vara känsliga.`},{id:`v11:r6`,title:`V11 · 03 · Kodgranskning: Svar eller logg?`,prompt:`Bu basitleştirilmiş giriş durumu için hangi değerlendirme doğru?`,promptSv:`Vilken bedömning stämmer för detta förenklade login-fall?`,options:[{text:`Güvensiz, çünkü email her zaman loglanmalı`,sv:`Osäkert eftersom email alltid måste loggas`,correct:!1},{text:`Tüm girişin güvenliğini kanıtlamaya yeter`,sv:`Det räcker för att bevisa hela inloggningens säkerhet`,correct:!1},{text:`Başarısız giriş için makul derecede küçük bir alan seçimi; sinyalin var olduğunu ve ham bilgilerin olmadığını test et`,sv:`Rimligt litet fälturval för misslyckad login; testa att signalen finns och råa uppgifter saknas`,correct:!0},{text:`Güvensiz, çünkü bilinmeyen hesaplara uydurma bir kimlik verilmeli`,sv:`Osäkert eftersom okända konton måste få ett påhittat id`,correct:!1}],explain:`Olay sonucu korur. Bilinen bir hesap kimliğiyle bağlanabilir; bilinmeyen hesapta kimlik serileştirme sırasında dışarıda bırakılır. Normal girişi de test et ve diğer dallarda sırları loglamaktan kaçın.`,explainSv:`Händelsen behåller utfallet. Ett känt konto kan kopplas till sitt id; för okänt konto utelämnas id vid serialisering. Testa även normal inloggning och undvik att logga hemligheter i andra grenar.`}],12:[{id:`v12:q1`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Kursun son haftasının amacı nedir?`,promptSv:`Vad är syftet med kursens sista vecka?`,options:[{text:`Tamamen yeni bir çerçeve öğrenmek`,sv:`Lära sig ett helt nytt ramverk`,correct:!1},{text:`Kursun bilgilerini kullanmak, kendi çalışmanı gözden geçirmek ve teslime hazırlanmak`,sv:`Använda kursens kunskaper, granska sitt arbete och förbereda leveransen`,correct:!0},{text:`Sınavın gerektirdiğinden daha fazla açık bulmak`,sv:`Hitta fler sårbarheter än examinationen kräver`,correct:!1},{text:`Testlerini uygulamadaki kontrol listesiyle değiştirmek`,sv:`Ersätta sina tester med checklistan i appen`,correct:!1}],explain:`Oturum 15 ve 16 yeni teknik alanlar getirmez. Bireysel sınav çalışmanı önceliklendir. Buradaki bireysel çalışma (självstudier), tekrar ve kendi kontrolün için isteğe bağlı destektir.`,explainSv:`Session 15 och 16 introducerar inga nya tekniska områden. Prioritera ditt individuella examinationsarbete. Självstudierna här är frivilligt stöd för repetition och egen kontroll.`},{id:`v12:q2`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Hangi ifade kök nedeni en net belirler?`,promptSv:`Vilken formulering identifierar en grundorsak tydligast?`,options:[{text:`Kod güvensiz hissettiriyor`,sv:`Koden känns osäker`,correct:!1},{text:`Bir yerde büyük bir hata var`,sv:`Det finns ett stort fel någonstans`,correct:!1},{text:`Profil route’u, kullanıcı yalnızca görünen adı değiştirebilecekken istemcinin role değerini kaydediyor`,sv:`Profilrouten sparar klientens role trots att användaren bara ska få ändra visningsnamnet`,correct:!0},{text:`Test kırmızı`,sv:`Testet är rött`,correct:!1}],explain:`Kodun yerini ve hangi varsayımın geçerli olmadığını göster. Bir açığın adı ya da bir test sonucu, hatanın neden ortaya çıktığını açıklamaya yetmez.`,explainSv:`Peka ut kodplatsen och vilket antagande som inte håller. Ett namn på en sårbarhet eller ett testutfall räcker inte som förklaring av varför felet uppstår.`},{id:`v12:q3`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Bir gösterimi (påvisning) tekrarlanabilir yapan nedir?`,promptSv:`Vad gör en påvisning reproducerbar?`,options:[{text:`Önkoşulu, somut çağrıyı veya girdiyi ve gözlenen etkiyi anlatması`,sv:`Den beskriver förutsättning, konkret anrop eller indata och observerad effekt`,correct:!0},{text:`Sadece başka birinin de aynı hatayı gördüğünü söylemesi`,sv:`Den säger bara att någon annan såg samma fel`,correct:!1},{text:`Koda gönderme yapmadan bir diyagram göstermesi`,sv:`Den visar ett diagram utan hänvisning till kod`,correct:!1},{text:`Gerçek üretim bilgilerini gerektirmesi`,sv:`Den kräver riktiga produktionsuppgifter`,correct:!1}],explain:`Başka biri yerel, zararsız denemeyi tekrar edebilmeli. Kimliği ya da rolü, ne gönderdiğini ve gerçekte ne olduğunu anlat.`,explainSv:`En annan person ska kunna upprepa det lokala, ofarliga försöket. Beskriv identitet eller roll, vad du skickade och vad som faktiskt hände.`},{id:`v12:q4`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Son incelemede neden hem pozitif hem negatif testler gerekir?`,promptSv:`Varför behövs både positiva och negativa tester i slutgranskningen?`,options:[{text:`Negatif testler her zaman pozitiflerden önce çalışmalı`,sv:`Negativa tester måste alltid köras före positiva`,correct:!1},{text:`Dosya sayısını artırır`,sv:`Det gör antalet filer större`,correct:!1},{text:`Pozitif bir test tüm saldırıları otomatik durdurur`,sv:`Ett positivt test stoppar automatiskt alla attacker`,correct:!1},{text:`Her şey kapalıyken yalnızca reddedilen çağrılar yeşil olabilir; pozitif testler amaçlanan işlevi korur`,sv:`Bara nekade anrop kan ge grönt när allt är avstängt; positiva tester bevarar den avsedda funktionen`,correct:!0}],explain:`İki tür birbirini tamamlar. Kuralı tarif etmek için gerektiğinde ilgili rolleri ve yakın varyantları da ekle.`,explainSv:`De två sorterna kompletterar varandra. Lägg dessutom till relevanta roller och närliggande varianter när de behövs för att beskriva regeln.`},{id:`v12:q5`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Oturum 15’e göre her alan hangi beş bölümle anlatılmalı?`,promptSv:`Vilka fem delar ska varje område beskrivas med enligt session 15?`,options:[{text:`Tanımla (Identifiera), Göster (Påvisa), Düzelt (Åtgärda), Doğrula (Verifiera), Sağlamlık / sınırlama (Robusthet / avgränsning)`,sv:`Identifiera, Påvisa, Åtgärda, Verifiera, Robusthet / avgränsning`,correct:!0},{text:`Kur, Başlat, Tıkla, Kaydet, Kapat`,sv:`Installera, Starta, Klicka, Spara, Stäng`,correct:!1},{text:`Planla, Tasarla, Yayınla, Sat, Ölç`,sv:`Planera, Designa, Lansera, Sälja, Mäta`,correct:!1},{text:`Kopyala, Gizle, Sil, Reddet, Unut`,sv:`Kopiera, Dölj, Radera, Neka, Glöm`,correct:!1}],explain:`Kodun varsayımını, yerel gösterimi, düzeltmeyi ve testleri birbirine bağla. Varsayımları ve sınırlamaları da anlat. Her zaman kendi sınav reponun tam şablonunu ve gereksinimlerini izle.`,explainSv:`Koppla ihop kodens antagande, lokal demonstration, åtgärd och tester. Beskriv också antaganden och begränsningar. Följ alltid den exakta mallen och kraven i ditt eget examinationsrepo.`},{id:`v12:q6`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Bir sağlamlık (robusthet) açıklamasını işe yarar yapan nedir?`,promptSv:`Vad gör en beskrivning av robusthet användbar?`,options:[{text:`Gelecekteki tüm saldırıların imkânsız olduğunu iddia etmesi`,sv:`Den påstår att alla framtida angrepp är omöjliga`,correct:!1},{text:`Kuralın neden geçerli olduğunu, hangi varyantların denendiğini ve hangi varsayım ya da sınırlamaların olduğunu açıklaması`,sv:`Den förklarar varför regeln håller, vilka varianter som prövats och vilka antaganden eller begränsningar som finns`,correct:!0},{text:`Sadece npm test’in yeşil olduğunu söylemesi`,sv:`Den säger bara att npm test är grönt`,correct:!1},{text:`Mümkün olduğunca çok güvenlik sözcüğü sıralaması`,sv:`Den räknar upp så många säkerhetsord som möjligt`,correct:!1}],explain:`Doğruladığın şeyi, varsaydığın şeyden ayır. Değişmiş bir kimlik biçimi ya da başka bir rol değeri ilgili sınır durumları olabilir ama hiçbir tek test akla gelebilecek her durumu kanıtlamaz.`,explainSv:`Skilj det du har verifierat från det du antar. Ett ändrat id-format eller ett annat rollvärde kan vara relevanta gränsfall, men inget enskilt test bevisar alla tänkbara situationer.`},{id:`v12:q7`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Oturum 15, VG hakkında neyi vurguluyor?`,promptSv:`Vad betonar session 15 om VG?`,options:[{text:`Beş alanın dışında yeni açıklar bulman gerektiğini`,sv:`Att du måste hitta nya sårbarheter utanför de fem områdena`,correct:!1},{text:`En çok kod satırının her zaman en iyi sonucu verdiğini`,sv:`Att flest rader kod alltid ger bäst resultat`,correct:!1},{text:`Düzeltmelerin kalitesini, ilgili katmanları, testleri ve anlatılan varsayım ve sınırlamaları`,sv:`Kvaliteten i åtgärder, relevanta lager, tester och beskrivna antaganden och begränsningar`,correct:!0},{text:`Dokümantasyonun çalışan bir düzeltmenin yerini tutabileceğini`,sv:`Att dokumentation kan ersätta en fungerande åtgärd`,correct:!1}],explain:`Slaytlar VG’yi, ekstra açık avı olarak değil, çalışmada derinleşmiş kalite olarak anlatıyor. Tam değerlendirme kriterleri EXAMINATION.md’de ve kurs planında.`,explainSv:`Slidesen beskriver VG som fördjupad kvalitet i arbetet, inte som jakt på extra sårbarheter. De fullständiga bedömningskriterierna finns i EXAMINATION.md och kursplanen.`},{id:`v12:q8`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Slaytlara göre teslimden önce neyi kontrol etmelisin?`,promptSv:`Vad behöver du kontrollera före inlämningen enligt slidesen?`,options:[{text:`Sadece uygulamanın bilgisayarında başladığını`,sv:`Bara att appen startar på din dator`,correct:!1},{text:`Sadece kodun yerel bir dalda (branch) olduğunu`,sv:`Bara att koden ligger på en lokal gren`,correct:!1},{text:`Bireysel çalışma uygulamasının yüzde 100 gösterdiğini`,sv:`Att självstudieappen visar 100 procent`,correct:!1},{text:`Amaçlanan kodun ve kendi testlerinin sınav reposunda main’e commit edildiğini ve son commit’in GitHub’da orada göründüğünü`,sv:`Att avsedd kod och egna tester är committade på main i examinationsrepot och att senaste committen syns där på GitHub`,correct:!0}],explain:`Temiz bir yerel çalışma klasörü, doğru commit’in GitHub’da olduğunu kanıtlamaz. Hem branch’i, hem yerel değişiklikleri, hem de gerçekten değerlendirilen uzak sürümü kontrol et.`,explainSv:`En ren lokal arbetskatalog bevisar inte att rätt commit finns på GitHub. Kontrollera både branch, lokala ändringar och den fjärrversion som faktiskt bedöms.`},{id:`v12:q9`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Oturumlara göre kendi sınav kodunla ilgili bir belirsizlik nasıl ele alınmalı?`,promptSv:`Hur ska en oklarhet om din egen examinationskod hanteras enligt sessionerna?`,options:[{text:`Soruyu özel olarak öğretmene gönder; gereksinimler hakkındaki genel sorular ortak sorulabilir`,sv:`Skicka frågan privat till läraren; generella frågor om kraven kan ställas gemensamt`,correct:!0},{text:`Tüm çözümü sınıf sohbetinde yayınla`,sv:`Publicera hela lösningen i klasschatten`,correct:!1},{text:`Üretim sırlarını buradaki notlara koy`,sv:`Lägg produktionshemligheter i anteckningarna här`,correct:!1},{text:`Başka birinin uygulamasının senin gerekçelendirmenin yerini almasına izin ver`,sv:`Låt någon annans implementation ersätta din motivering`,correct:!1}],explain:`Sınav bireyseldir. Çözümünü açık kanallarda paylaşma. Bu uygulama öğretmene soru göndermez ve teslim yapmaz.`,explainSv:`Examinationen är individuell. Dela inte din lösning i öppna kanaler. Den här appen skickar inga frågor till läraren och gör ingen inlämning.`},{id:`v12:q10`,title:`V12 · 01 · Repetera det viktigaste`,prompt:`Sonraki kurs olan Säkra utvecklingsprocesser’de odak neye kayıyor?`,promptSv:`Vad flyttas fokus till i nästa kurs, Säkra utvecklingsprocesser?`,options:[{text:`Hiç bahsedilmemiş yeni bir parola algoritmasına`,sv:`En ny lösenordsalgoritm som inte har nämnts`,correct:!1},{text:`Bir ekibin güvenli geliştirmeyi süreçler ve kontrollerle tekrarlayan bir alışkanlık haline nasıl getirdiğine`,sv:`Hur ett team gör säker utveckling till en återkommande vana med processer och kontroller`,correct:!0},{text:`Güvenlik testleri yazmayı bırakmaya`,sv:`Att sluta skriva säkerhetstester`,correct:!1},{text:`Yalnızca arayüzde düğmeleri gizlemeye`,sv:`Att enbart dölja knappar i gränssnittet`,correct:!1}],explain:`Oturum 16 kursları birbirine bağlar: Tehdidi anla, güvenli kod yaz, sonra güvenli olanı tekrarlayan hale getiren çalışma şekilleri kur. Yeni süreç konularının burada ek gereksinim olarak uygulanması gerekmez.`,explainSv:`Session 16 knyter ihop kurserna: Förstå hotet, skriv säker kod och bygg sedan arbetssätt som gör det säkra återkommande. De nya processämnena behöver inte implementeras som extra krav här.`},{id:`v12:r1`,title:`V12 · 03 · Granska påståendena`,prompt:`Bu tanımlamada (identifiering) ne eksik?`,promptSv:`Vad saknas i denna identifiering?`,options:[{text:`Daha fazla güvenlik sözcüğü`,sv:`Fler säkerhetsord`,correct:!1},{text:`Bir kod yeri ve davranışı güvensiz yapan varsayımın açıklaması`,sv:`En kodplats och en förklaring av vilket antagande som gör beteendet osäkert`,correct:!0},{text:`Ana sayfanın ekran görüntüsü`,sv:`En skärmbild av startsidan`,correct:!1},{text:`Aynı cümlenin tüm alanlara kopyalanması`,sv:`Att samma mening kopieras till alla områden`,correct:!1}],explain:`Tanımla (Identifiera), nedeni kodda açıklamak demek. Somut bir dosya ve güncel satır ya da işlev, ayrıca geçerli olmayan varsayımı kullan.`,explainSv:`Identifiera betyder att förklara orsaken i koden. Använd en konkret fil och aktuell rad eller funktion, samt det antagande som inte håller.`},{id:`v12:r2`,title:`V12 · 03 · Granska påståendena`,prompt:`Değişiklik, fatura eksikliğinin kök nedenini çözüyor mu?`,promptSv:`Löser ändringen fakturabristens grundorsak?`,options:[{text:`Evet, tüm gelecekteki kimlikleri durdurur`,sv:`Ja, den stoppar alla framtida id:n`,correct:!1},{text:`Evet, tüm girdi otomatik olarak güvenli olur`,sv:`Ja, all indata blir automatiskt säker`,correct:!1},{text:`Hayır, nesnenin sahibini ve izinli rolü kontrol etmek yerine belirli bir kimliği karşılaştırıyor`,sv:`Nej, den jämför ett särskilt id i stället för att kontrollera objektets ägare och tillåten roll`,correct:!0},{text:`Hayır, fatura listesi her zaman tüm kullanıcıların faturalarını göstermeli`,sv:`Nej, fakturalistan måste alltid visa alla användares fakturor`,correct:!1}],explain:`Ortak kurs lab durumu, nesneyi kimin okuyabileceğine dair bir kural gerektirir. 2001 için bir istisna hem diğer kimlikleri hem de 02001 gibi diğer gösterimleri kaçırır.`,explainSv:`Det gemensamma kurslabbsfallet kräver en regel för vem som får läsa objektet. Ett undantag för 2001 missar både andra id:n och andra representationer som 02001.`},{id:`v12:r3`,title:`V12 · 03 · Granska påståendena`,prompt:`Yalnızca bu testle hangi iddia desteklenemez?`,promptSv:`Vilket påstående kan inte styrkas med bara detta test?`,options:[{text:`Amaçlanan erişimin haklı kullanıcı için çalıştığı`,sv:`Att avsedd åtkomst fungerar för den rättmätiga användaren`,correct:!0},{text:`Çağrının tam o durumda reddedici bir durum aldığı`,sv:`Att anropet fick en nekande status i just det fallet`,correct:!1},{text:`Testin pozitif bir durumla karşılaştırılması gerektiği`,sv:`Att testet behöver jämföras med ett positivt fall`,correct:!1},{text:`Her şeyi reddeden bir uygulamanın da geçebileceği`,sv:`Att en implementation som nekar allt också kan passera`,correct:!1}],explain:`Negatif bir test pozitif işlevi korumaz. Gerçekte geçerli olan kurala göre haklı erişimi ve ilgili rolleri ekle.`,explainSv:`Ett negativt test skyddar inte den positiva funktionen. Lägg till rättmätig åtkomst och relevanta roller utifrån den regel som faktiskt gäller.`},{id:`v12:r4`,title:`V12 · 03 · Granska påståendena`,prompt:`Bu doğrulamada neyi değiştirmelisin?`,promptSv:`Vad bör du ändra i denna verifiering?`,options:[{text:`Testi kısaltmak için yalnızca durumu tut`,sv:`Behåll bara statusen för att göra testen kortare`,correct:!1},{text:`Sadece butonun kaybolduğunu kontrol et`,sv:`Kontrollera enbart att knappen försvinner`,correct:!1},{text:`Yanıtta "güvenli" sözcüğünü ara`,sv:`Sök efter ordet säkert i svaret`,correct:!1},{text:`Çağrının etkisi görünür olsun diye saklanan durumu ya da sonraki erişimi de kontrol et`,sv:`Kontrollera även lagrat tillstånd eller efterföljande åtkomst så att effekten av anropet blir synlig`,correct:!0}],explain:`Reddedici bir yanıt, izinsiz bir değişiklikten sonra gönderilebilir. Açık profil örneğinde test, kullanıcının admin ya da support yetkisi kazanmadığını da göstermeli.`,explainSv:`Ett nekande svar kan skickas efter en otillåten ändring. I det offentliga profilexemplet behöver testet också visa att användaren inte har fått admin- eller supporträttigheter.`},{id:`v12:r5`,title:`V12 · 03 · Granska påståendena`,prompt:`Hangi teslim kontrolü kalıyor?`,promptSv:`Vilken leveranskontroll återstår?`,options:[{text:`Hiçbiri, temiz yerel durum her şeyin GitHub’da olduğu anlamına gelir`,sv:`Ingen, ren lokal status betyder att allt finns på GitHub`,correct:!1},{text:`Amaçlanan commit’in ve dosyaların doğru GitHub reposunda main’de olduğunu kontrol et`,sv:`Kontrollera att den avsedda committen och filerna finns på main i rätt GitHub-repo`,correct:!0},{text:`Tüm testleri sil`,sv:`Ta bort samtliga tester`,correct:!1},{text:`Çalışma klasörünün adını değiştir`,sv:`Byt namn på arbetsmappen`,correct:!1}],explain:`Yerel durum, uzak repoya neyin gönderildiği hakkında güvenilir bir şey söylemez. Güncel branch’i ve commit’i oku, sonra GitHub’ı kontrol et. Yalnızca başka bir branch’te olan kod otomatik olarak main’de değildir.`,explainSv:`Lokal status säger inget säkert om vad som skickats till fjärrrepot. Läs aktuell branch och commit och kontrollera sedan GitHub. Koden som bara finns på en annan gren är inte automatiskt på main.`},{id:`v12:r6`,title:`V12 · 03 · Granska påståendena`,prompt:`Bu son not için hangi değerlendirme makul?`,promptSv:`Vilken bedömning är rimlig för denna slutanteckning?`,options:[{text:`Tüm gelecekteki değişikliklerin güvenli olduğunu kanıtlar`,sv:`Den bevisar att alla framtida ändringar är säkra`,correct:!1},{text:`Kodun ve testlerin yerini tutar`,sv:`Den ersätter kod och tester`,correct:!1},{text:`Kuralı doğrulamaya ve sınırlamaya bağlıyor ama gerçek uygulamayla uyuşması gerekir`,sv:`Den kopplar regel till verifiering och avgränsning, men måste stämma med den faktiska implementationen`,correct:!0},{text:`VG için her zaman yeni bir açıkla tamamlanması gerekir`,sv:`Den behöver alltid kompletteras med en ny sårbarhet för VG`,correct:!1}],explain:`Metin somut ve kanıtı gelecekteki işten ayırıyor. Gerçekten kodun ve testlerin yaptığı şey bu olup olmadığını kontrol et; dokümantasyon yerine geçen bir kanıt değildir.`,explainSv:`Texten är konkret och skiljer bevis från framtida arbete. Kontrollera att det verkligen är vad koden och testerna gör; dokumentation är inget ersättningsbevis.`}]};function I(e,t,n,r,i,a){return{kind:`q`,id:`boss-${e}:off-${t}`,title:`Sınav ${e}`,prompt:n,xp:30,options:[{id:`a`,text:r,correct:!0,explain:a},{id:`b`,text:i[0],correct:!1,explain:a},{id:`c`,text:i[1],correct:!1,explain:a}]}}var Ni={A:[I(`A`,1,`Yetkisiz bir export isteğinde yanıt ne olmalıdır?`,`403 ve { "error": "forbidden" }; hiçbir faturanın içeriği yok`,[`200 ve yalnızca yetkili faturalar (yasak olanlar atlanır)`,`404 ve { "error": "not_found" }`],`Resmi sözleşme: yetkisiz istek 403 ve { "error": "forbidden" } döner; hiçbir faturanın içeriği yoktur. 404, fatura yoksa kullanılır.`),I(`A`,2,`user ve support rolleri hangi faturaları dışa aktarabilir?`,`Yalnızca kendi faturalarını`,[`support tüm faturaları, user yalnızca kendi faturalarını`,`İkisi de tüm faturaları`],`Yetki matrisi: user ve support yalnızca kendi faturalarını; admin tüm faturaları aktarır.`),I(`A`,3,`İstekte, kullanıcının okuma yetkisi olmayan en az bir fatura varsa ne yapılmalıdır?`,`Fail securely: yetkisiz faturadan hiçbir bilgi verilmemelidir`,[`Yetkili olanlar 200 ile döner, yasak olan atlanır`,`Yalnızca listedeki ilk fatura kontrol edilir`],`Güvenlik kuralı: yetkisiz en az bir fatura varsa istek fail securely davranır; yetkisiz faturadan hiçbir bilgi verilmez.`),I(`A`,4,`Yetki kararı aşağıdakilerden hangisine bağlı olmamalıdır?`,`Arayüzdeki bağlantılar, istemcinin gönderdiği sahip kimlikleri, fatura sırası veya aynı istekteki diğer faturaların yetkili olması`,[`Sunucu tarafında, oturum açmış kullanıcıya karşı yapılan kontrol`,`Admin rolünün tüm faturalara erişmesi`],`Yetki; arayüzde hangi bağlantıların göründüğüne, istemcinin gönderdiği sahip kimliklerine, faturaların sırasına veya aynı istekteki diğer faturaların yetkili olmasına bağlı olmamalıdır. Her fatura sunucuda, oturum açmış kullanıcıya karşı kontrol edilir.`),I(`A`,5,`Başarılı bir export yanıtı nasıl olmalıdır?`,`200; faturalar id’ye göre artan sıralı ve tekrarsız`,[`200; faturalar istemcinin gönderdiği sırada`,`201 ve boş gövde`],`Sözleşme: başarılı yanıt 200 ve JSON’dur; liste id’ye göre artan sıralı ve tekrarsızdır. Biçim deterministiktir.`),I(`A`,6,`Geçersiz ID biçimi ile fatura bulunamaması nasıl ayrılır?`,`Geçersiz biçim: 400 invalid_request; fatura yoksa: 404 not_found`,[`İkisi de 403 forbidden`,`İkisi de 400 invalid_request`],`Sözleşme: geçersiz ID biçimi 400 ve { "error": "invalid_request" }; fatura yoksa 404 ve { "error": "not_found" }.`)],B:[I(`B`,1,`Arama isteğinde gönderilen parametreler neyi etkileyebilir?`,`Yalnızca aramanın değerlerini; SQL sorgusunun nasıl kurulduğunu asla`,[`Sütun adı ve sıralama yönü dahil SQL sorgusunun yapısını`,`Yalnızca yönetici için SQL yapısını`],`Güvenlik kuralı: istekte gönderilenler yalnızca aramanın değerlerini etkileyebilir, SQL sorgusunun nasıl kurulduğunu asla etkileyemez.`),I(`B`,2,`status, sort veya dir için izin verilmeyen bir değer gelirse ne olur?`,`400 ve { "error": "invalid_parameter" }; veritabanına bir şey gönderilmeden önce reddedilir`,[`Değer yok sayılır ve varsayılan kullanılır`,`403 ve { "error": "forbidden" }`],`Sözleşme: izin verilmeyen status, sort veya dir için 400 ve { "error": "invalid_parameter" }. Sorgunun yapısını etkileyen seçimlerde izin listesi dışındaki her şey, veritabanına bir şey gönderilmeden önce 400 ile reddedilir.`),I(`B`,3,`İzinli sort ve dir değerleri (ve varsayılanları) nelerdir?`,`sort: created_at, title, status (varsayılan created_at); dir: asc, desc (varsayılan desc)`,[`sort: id, owner_user_id, created_at (varsayılan id); dir yalnız desc`,`Herhangi bir sütun adı kabul edilir; varsayılan yoktur`],`Sözleşme bunu aynen listeler: sort = created_at, title, status (varsayılan created_at); dir = asc, desc (varsayılan desc).`),I(`B`,4,`Sıradan bir kullanıcı aramada neyi görür?`,`Hangi parametreler gönderilirse gönderilsin yalnızca kendi taleplerini`,[`Support ile aynı: tüm talepleri`,`Yalnızca açık (open) talepleri`],`Güvenlik kuralı: sıradan bir kullanıcı, hangi parametreler gönderilirse gönderilsin yalnızca kendi taleplerini görür. Support ve admin tüm talepleri görür.`),I(`B`,5,`Serbest arama metni (q) nasıl işlenmelidir?`,`Her zaman aranacak bir değer olarak; hiçbir zaman SQL sorgusunun bir parçası olarak değil`,[`Doğrudan SQL metnine eklenerek`,`Kesme işareti varsa istek reddedilerek`],`Arama metni her zaman aranacak bir değer olarak işlenir, hiçbir zaman SQL sorgusunun bir parçası olarak değil. İşlev de olağan serbest metin aramasının kesme işareti ve diğer yaygın özel karakterlerle çalışmasını ister.`)],C:[I(`C`,1,`Parolası değiştirilen hesabın kimliği nereden türetilir?`,`Sunucudan (oturum). İstemciden gelmez.`,[`İstek gövdesindeki user_id alanından`,`URL’deki hesap numarasından`],`Yalnızca oturum açmış kullanıcının kendi hesabı değiştirilebilir. Kimlik istemciden değil, sunucudan türetilir.`),I(`C`,2,`Mevcut parola yanlışsa ne olur?`,`400 ve { "error": "invalid_current_password" }; hiçbir şey değişmez`,[`200; parola yine de yeni değerle değişir`,`403 ve { "error": "forbidden" }`],`Sözleşme: yanlış mevcut parola 400 ve { "error": "invalid_current_password" } döner; hiçbir şey değişmez. Değişiklik yapılmadan önce mevcut parola doğrulanır.`),I(`C`,3,`Yeni parola 12 karakterden kısaysa ne olur?`,`400 ve { "error": "invalid_new_password" }; hiçbir şey değişmez`,[`Parola kabul edilir, yalnızca bir uyarı loglanır`,`400 ve { "error": "invalid_current_password" }`],`Sözleşme: yeni parola 12 karakterden kısaysa 400 ve { "error": "invalid_new_password" } döner; hiçbir şey değişmez.`),I(`C`,4,`Açık metin parolalar nerede durabilir?`,`Saklanmaz, yanıtta döndürülmez ve loga yazılmaz`,[`Yanıtta doğrulama için bir kez dönebilir`,`Sunucu logunda hata ayıklama için tutulabilir`],`Güvenlik kuralı: açık metin parolalar saklanmaz, yanıtta döndürülmez ve loga yazılmaz. Yeni parola, uygulamanın yerleşik güvenli parola hash’i ile saklanır.`),I(`C`,5,`Başarılı bir değişiklikten sonra giriş nasıl çalışır?`,`Yeni parola girişte çalışır, eski çalışmaz`,[`Eski ve yeni parola bir süre birlikte çalışır`,`Tüm oturumlar hemen düşmelidir`],`Başarılı bir değişiklikten sonra yeni parola girişte çalışır, eski çalışmaz. Geçerli oturum aynı kullanıcıyı temsil etmeye devam eder. Diğer etkin oturumları geçersiz kılmak gereksinimlere dahil değildir.`),I(`C`,6,`Diğer etkin oturumları geçersiz kılmak sınav gereksiniminde midir?`,`Hayır, gereksinimlere dahil değildir`,[`Evet, zorunludur`,`Yalnızca admin hesapları için zorunludur`],`Resmi işlev maddesi: “Diğer etkin oturumları geçersiz kılmak gereksinimlere dahil değildir.”`)],D:[I(`D`,1,`Diagnostik varsayılan olarak nasıldır ve nasıl açılır?`,`Varsayılan kapalıdır; yalnızca DIAGNOSTICS_ENABLED=true (tam olarak true dizgesi) ile açılır`,[`Production dışında her zaman açıktır`,`Herhangi bir dolu değer (1, yes, TRUE) yeterlidir`],`Diagnostik varsayılan olarak kapalıdır ve yalnızca açık yapılandırma anahtarıyla açılır. Etkinleştirme: DIAGNOSTICS_ENABLED=true — tam olarak true dizgesi; AppConfig’te alan adı diagnosticsEnabled.`),I(`D`,2,`İşlev etkin değilse ve yetkisiz bir rol denerse yanıtlar nedir?`,`Etkin değilse 404; yetkisiz rol 403`,[`İkisi de 403`,`İkisi de 404`],`Sözleşme: işlev etkin değilse 404; yetkisiz rol 403. Açıkken yalnızca admin kullanabilir.`),I(`D`,3,`Yanıtta hangi alanlara izin vardır?`,`environment, database (ok veya error) ve version (package.json’dan)`,[`Tüm AppConfig, session secret ve veritabanı dosya yolu`,`Yığın izi ve ham iç hata iletisi`],`İzinli alanlar: environment, database (ok veya error), version (package.json’dan). Session secret, entegrasyon anahtarları, veritabanı dosya yolu, başka sırlar, yığın izleri veya ham iç hata iletileri açığa çıkmaz.`),I(`D`,4,`Bir iç hata olursa istemci ve sunucu ne görür?`,`İstemci 500 ve { "error": "internal_error" }; sunucuda diagnostics_failed log olayı`,[`İstemci 500 ve yığın izi / ham hata iletisi alır`,`İstemci 200 ve boş bir diagnostik gövdesi alır`],`İç hata: 500 ve { "error": "internal_error" }, sunucu tarafında diagnostics_failed log olayı. Beklenmeyen hatada istemci genel bir hata alır; hata ayıklama için yeterli bilgi sunucu tarafında loglanır. Sunucu logu tüm yapılandırmayı veya başka sırları içermez.`),I(`D`,5,`Açıkken diagnostik işlevini kim kullanabilir?`,`Yalnızca admin`,[`admin ve support`,`Giriş yapmış her rol`],`Açıkken yalnızca admin kullanabilir. Yetkisiz rol 403 alır.`)],E:[I(`E`,1,`Yorum önizlemesi resmi olarak ne yapmalıdır?`,`Kullanıcının yazdığı metni aynen gösterir ama hiçbir şey kaydetmez`,[`Metni kaydeder ve ardından önizleme sayfasını açar`,`Metni HTML olarak yorumlayıp biçimlendirir`],`Senaryo ve işlev: önizleme, kullanıcının yazdığı metni aynen gösterir ama hiçbir şey kaydetmez. Hiçbir yorum kaydedilmez.`),I(`E`,2,`Kullanıcının yoruma yazdığı metin nasıl gösterilmelidir?`,`Düz metin olarak; hiçbir zaman HTML veya kod olarak yorumlanmamalıdır`,[`Güvenli bulunan etiketler HTML olarak işlenerek`,`Yalnızca <script> etiketleri silindikten sonra olduğu gibi basılarak`],`Kullanıcının yoruma yazdığı her şey düz metin olarak gösterilmeli, hiçbir zaman HTML veya kod olarak yorumlanmamalıdır. Metin, sayfanın HTML yapısını değiştirememeli veya betik olarak çalışamamalıdır.`),I(`E`,3,`Yalnızca bazı etiketleri, karakterleri veya bilinen yükleri engellemek yeterli midir?`,`Hayır — çıktı bağlamı için özelliği garanti etmiyorsa yetmez`,[`Evet, bilinen yükler engelleniyorsa yeterlidir`,`Evet, <script> silmek yeterlidir`],`Resmi güvenlik maddesi: yalnızca bazı etiketleri, karakterleri veya bilinen yükleri engelleyen bir önlem, çıktı bağlamı için özelliği garanti etmiyorsa yetmez. Metin HTML’e yazılırken bulunduğu bağlama uygun şekilde kodlanmalıdır (output encoding).`),I(`E`,4,`Önizleme yanıtı metni hangi üç yerde gösterir?`,`comment-preview öğe içeriği, kabın data-preview özniteliği ve gizli input[name=body] değerinde`,[`Yalnızca sayfa başlığında ve bir JSON gövdesinde`,`Yalnızca comment-preview öğe içeriğinde`],`Sözleşme: yanıt, metni üç yerde gösteren bir HTML sayfasıdır (comment-preview.ejs): <div class="comment-preview"> öğe içeriğinde, çevresindeki kabın data-preview özniteliğinde ve gizli <input name="body"> alanının value değerinde.`),I(`E`,5,`<, >, ', " ve & karakterleri kullanıcıya nasıl görünmelidir?`,`Metin olarak görünür`,[`HTML işaretlemesi olarak yorumlanır`,`İstekte 400 ile reddedilir`],`İşlev: bu karakterler kullanıcıya metin olarak görünür. Sıradan metin doğru gösterilir.`),I(`E`,6,`Talebe erişim yoksa ve talep yoksa hangi kodlar döner?`,`Erişim yoksa 403; talep yoksa 404`,[`İkisi de 404`,`İkisi de 403`],`Sözleşme: talebe erişim yoksa 403; talep yoksa 404. İşlev olağan giriş ve talep yetkisini izler.`)]},Pi=e=>`cyber-v${e+4}`,Fi=e=>{let t=/^cyber-v(\d+)$/.exec(e);if(!t)return;let n=Number(t[1]);if(!(n<5||n>12))return`lab-${n-4}`},Ii={"ai-1":`ai-m1`,"ai-2":`ai-m3`,"ai-3":`ai-m8`},Li=8;function Ri(e,t=140){let n=e.split(/\n+/).map(e=>e.replace(/\s+/g,` `).trim()).filter(Boolean),r=[],i=e=>{let n=e.split(` `),i=``;for(let e of n){let n=i?`${i} ${e}`:e;i&&n.length>t?(r.push(i),i=e):i=n}i&&r.push(i)};for(let e of n){let n=e.split(/(?<=[.!?:])\s+/),r=``;for(let e of n)r&&(r+` `+e).length>t?(i(r),r=e):r=r?`${r} ${e}`:e;r&&i(r)}return r}function zi(e,t){let n=Ri(e),r=t?Ri(t):[];return n.map((e,i)=>({text:e,sv:r[i]??(i===0&&r.length!==n.length?t:void 0)}))}function Bi(e,t,n){let r=(t.tr??t.sv??``).trim();if(!r)return[];let i=t.baslik??`İçerik`;return zi(r,t.sv).map((r,a)=>{let o=t.url&&a===0?`\n${t.url}`:``;return{kind:`card`,id:`${e}:${a}`,title:i,text:(r.text+o).trim(),sv:r.sv,eksik:n}})}function Vi(e){let t=[];return(e.icerik??[]).forEach((n,r)=>t.push(...Bi(`${e.id}:ic${r}`,n,!1))),t.length===0&&Ri(e.ozet||e.eksikNot||`Bu haftanın metni henüz yok.`).forEach((n,r)=>t.push({kind:`card`,id:`${e.id}:oz${r}`,title:e.baslik,text:n,eksik:e.eksik})),t.filter(e=>e.text.trim().length>0)}function Hi(e,t){let n=[];return t.forEach((t,r)=>{let i=`${e}:${r}`;if(t.type===`story`)Ri(t.body).forEach((e,r)=>n.push({kind:`card`,id:`${i}:c${r}`,title:t.title,text:e}));else{let e=t.type===`quiz`?t.question:t.prompt;n.push({kind:`q`,id:i,title:t.title,prompt:e,snippet:t.type===`code`?t.snippet:void 0,options:t.options,xp:t.xp})}}),n}function Ui(e){return(Mi[e]??[]).map(e=>({kind:`q`,id:`selfq-${e.id}`,title:e.title,prompt:e.prompt,sv:e.promptSv,snippet:e.snippet,options:e.options.map((t,n)=>({id:`selfq-${e.id}:o${n}`,text:t.text,sv:t.sv,correct:t.correct,explain:e.explain,explainSv:e.explainSv})),xp:10}))}function Wi(e,t=Li){let n=[];for(let r=0;r<e.length;r+=t)n.push(e.slice(r,r+t));return n}function Gi(e,t,n,r,i=[],a=[],o){let s=e.labId??Fi(e.id),c=s?Ar.find(e=>e.id===s):void 0,l=Vi(e),u=[...c?Hi(c.id,c.steps):[],...i],d=Wi(l),f=l.length+u.length<=Li&&d.length<=1,p=f?[]:d,m=f?[...d[0]??[],...u]:u,h=p.length+(m.length?1:+(p.length===0)),g=e.sira>=1?r===`ai`?`M${e.sira}`:`V${e.sira}`:e.modul??``,_=c?` · Lab ${c.number}`:``,v=e.baslik.replace(/^Disco V\d+ — /,``).replace(/^Modül \d+ — /,``),y=e.id,b=`${g}${_} — ${v}`,x=[...s?[s]:[],...a],S=o??e.donem??e.ozet,ee=!!e.eksik,C=[],w=i=>{C.push({id:i.id,worldId:r,title:i.title,subtitle:i.subtitle??S,emoji:i.emoji??(t===`lab`?`🛡️`:t===`modul`?`🤖`:`📖`),boss:!1,kind:t,section:n,dersId:e.id,group:y,groupTitle:b,eksik:ee,eksikNot:e.eksikNot,needs:[],items:i.items,aliases:i.aliases,badge:i.badge??c?.badge,partIndex:i.partIndex,partCount:i.partCount})};if(p.forEach((t,n)=>{let r=n+1,i=t[0]?.title?t[0].title.split(`/`)[0].trim():`Okuma`;w({id:n===0?e.id:`${e.id}__p${r}`,title:h>1?`${g} · ${r}/${h} — ${i}`:`${g} — ${v}`,partIndex:r,partCount:h,items:t})}),m.length||C.length===0){let n=C.length+1,r=C.length===0;w({id:r?e.id:`${e.id}__lab`,title:r?`${g}${_} — ${v}`:`${g} · ${n}/${h} — Alıştırma`,aliases:x.length?x:void 0,badge:c?.badge,partIndex:r?1:n,partCount:r?1:h,items:m.length?m:[{kind:`card`,id:`${e.id}:empty`,title:v,text:e.ozet,eksik:!0}],emoji:u.length?t===`modul`?`🤖`:`🛡️`:void 0})}else x.length&&C[0]&&(C[0].aliases=x);let te=ci(e);return C.forEach((e,t)=>{e.needs=t===0?[]:[C[t-1].id],e.partIndex=t+1,e.partCount=C.length}),te.length&&C[0]&&(C[0].videos=te),C}function Ki(){let e=e=>Vr.find(t=>t.id===`cyber-v${e}`),t=[1,2,3,4].flatMap(t=>Gi(e(t),`okuma`,`cyber-d1`,`cyber`));qi(t);let n={id:`cyber-d1`,title:`Delkurs 1 — V1–V4`,lead:`Güvenlik kültürü. Sınav bu grubun labı değil; okuma düğümleri.`,nodes:t},r=[5,6,7,8,9,10,11,12].flatMap(t=>Gi(e(t),`lab`,`cyber-d2`,`cyber`,Ui(t))),i=Ji(r);i.forEach((e,t)=>{if(t===0)return;let n=i[t-1][i[t-1].length-1];e[0].needs=[n.id]});let a={id:`cyber-d2`,title:`Delkurs 2 — V5–V12 = Lab 1–8`,lead:`Säker kodning. Uzun metinler 2–5 dk’lık turlara bölündü. Delkurs 1 bitmeden açılır.`,nodes:r},o=e=>{let t=r.filter(t=>t.dersId===e||t.group===e);return t[t.length-1]?.id??e},s={id:`cyber-boss`,title:`Sınav boss’ları A–E`,lead:`Her boss, ilgili lab haftaları bitince açılır. Sorular resmi sınav metninden.`,nodes:jr.map(e=>({id:`boss-${e.id}`,worldId:`cyber`,title:`Boss ${e.id}: ${e.title}`,subtitle:e.route,emoji:`👹`,boss:!0,kind:`boss`,section:`cyber-boss`,needs:e.labs.map(e=>o(Pi(e))),items:Ni[e.id]??[]}))},c=[13,14,15,16].flatMap(t=>Gi(e(t),`okuma`,`cyber-d3`,`cyber`,[],[],`Yayın ${Yn.slice(8)} Ara · ${e(t).donem??``}`));qi(c);let l={id:`cyber-d3`,title:`Delkurs 3 — V13–V16`,lead:`Säkra utvecklingsprocesser. Resmi yayın 10 Aralık. Metin gelince kartlar dolar.`,nodes:c},u=e=>{let t=Object.entries(Ii).filter(([,t])=>t===e).map(([e])=>e);return{items:t.flatMap(e=>{let t=Mr.find(t=>t.id===e);return t?Hi(t.id,t.steps):[]}),aliases:t}},d=Hr.flatMap(e=>{let t=u(e.id);return Gi(e,`modul`,`ai`,`ai`,t.items,t.aliases)});return qi(d),[{id:`cyber`,title:`Cyber Dünyası (16 hafta)`,emoji:`🛡️`,sections:[n,a,s,l]},{id:`ai`,title:`AI Native Dünyası`,emoji:`🤖`,sections:[{id:`ai`,title:`12 modül`,lead:`Disco AI Native müfredatı. Eski 3 quiz (prompt, spec, takım+VG) ilgili modüllere eklendi.`,nodes:d}]}]}function qi(e){let t=Ji(e);t.forEach((e,n)=>{n!==0&&(e[0].needs=[t[n-1][t[n-1].length-1].id])})}function Ji(e){let t=[];for(let n of e){let e=t[t.length-1];e&&e[0].group===n.group?e.push(n):t.push([n])}return t}var Yi=Ki(),L=Yi.flatMap(e=>e.sections.flatMap(e=>e.nodes)),Xi=Object.fromEntries(L.flatMap(e=>e.items).map(e=>[e.id,e]));function Zi(e,t){return t.includes(e.id)?!0:(e.aliases??[]).some(e=>t.includes(e))}function Qi(e,t){return e.needs.length===0||e.needs.every(e=>{let n=L.find(t=>t.id===e);return n?Zi(n,t):t.includes(e)})}var $i=[`cyber-d2`,`cyber-boss`,`cyber-d1`,`cyber-d3`,`ai`];function ea(e){for(let t of $i){let n=L.find(n=>n.section===t&&!Zi(n,e)&&Qi(n,e));if(n)return n}return L.find(t=>!Zi(t,e)&&Qi(t,e))}function ta(e){return e.items.filter(e=>e.kind!==`card`).length}function na(e){return L.find(t=>t.dersId===e||t.id===e)}var ra=`sinav-oyun-game-v1`,ia=`sinav-oyun-progress-v1`,aa=`sinav-oyun-focus-v1`,R=[0,1,3,7,14],z=(e=new Date)=>e.toLocaleDateString(`sv-SE`),oa=e=>z(new Date(Date.now()+e*864e5)),sa=()=>({v:1,xp:0,streakDays:0,bestStreakDays:0,lastPlay:``,doneNodes:[],stars:{},review:{},daily:{date:z(),rounds:0,claimed:!1},settings:{sound:!0,haptics:!0,calm:!1},focusSessions:0,focusMinutes:0,totalRounds:0,migrated:!1});function ca(){let e=sa();try{let t=localStorage.getItem(ra);t&&(e={...e,...JSON.parse(t)})}catch{}if(!e.migrated){try{let t=JSON.parse(localStorage.getItem(ia)??`null`);t&&(e.xp=Math.max(e.xp,t.xp??0),e.doneNodes=[...new Set([...e.doneNodes,...t.completedLabs??[],...t.completedAi??[]])])}catch{}e.migrated=!0}return e.daily.date!==z()&&(e.daily={date:z(),rounds:0,claimed:!1}),e}var la=e=>Math.floor(Math.sqrt(e/60))+1,ua=e=>(e-1)*(e-1)*60;function da(e){let t=la(e),n=ua(t),r=ua(t+1);return{level:t,pct:Math.round((e-n)/(r-n)*100),toNext:r-e}}var fa=(0,_.createContext)(null);function pa({children:e}){let[t,n]=(0,_.useState)(ca),r=(0,_.useRef)(t),[i,a]=(0,_.useState)(()=>{try{let e=JSON.parse(localStorage.getItem(aa)??`null`);if(e)return e}catch{}return{mode:`idle`,endsAt:null,workMin:15,breakMin:3}});(0,_.useEffect)(()=>{r.current=t,localStorage.setItem(ra,JSON.stringify(t)),Oi(t.settings.sound,t.settings.haptics),document.documentElement.dataset.calm=t.settings.calm?`1`:`0`},[t]),(0,_.useEffect)(()=>{localStorage.setItem(aa,JSON.stringify(i))},[i]),(0,_.useEffect)(()=>{if(i.mode===`idle`||!i.endsAt)return;let e=window.setInterval(()=>{Date.now()<(i.endsAt??0)||(ji.bell(),i.mode===`work`?(n(e=>({...e,focusSessions:e.focusSessions+1,focusMinutes:e.focusMinutes+i.workMin})),a({...i,mode:`break`,endsAt:Date.now()+i.breakMin*6e4})):a({...i,mode:`idle`,endsAt:null}))},500);return()=>window.clearInterval(e)},[i]);let o=(0,_.useCallback)(e=>{let t=r.current,i=z(),a={...t,review:{...t.review},stars:{...t.stars}},o=la(t.xp),s=e.xp;t.lastPlay!==i&&(a.streakDays=t.lastPlay===oa(-1)?t.streakDays+1:1,a.bestStreakDays=Math.max(t.bestStreakDays,a.streakDays),a.lastPlay=i),e.missedIds.forEach(e=>a.review[e]={box:0,due:i}),e.correctIds.forEach(e=>{let t=a.review[e];!t||t.due>i||(t.box+1>=R.length?delete a.review[e]:a.review[e]={box:t.box+1,due:oa(R[t.box+1])})});let c=e.won?e.heartsLeft>=3?3:e.heartsLeft===2?2:1:0;e.nodeId&&e.won&&(a.doneNodes=t.doneNodes.includes(e.nodeId)?t.doneNodes:[...t.doneNodes,e.nodeId],a.stars[e.nodeId]=Math.max(t.stars[e.nodeId]??0,c)),a.daily=t.daily.date===i?{...t.daily}:{date:i,rounds:0,claimed:!1},a.daily.rounds+=1;let l=!1;return a.daily.rounds>=3&&!a.daily.claimed&&(a.daily.claimed=!0,s+=50,l=!0),a.xp=t.xp+s,a.totalRounds=t.totalRounds+1,r.current=a,n(a),{levelUp:la(a.xp)>o,dailyBonus:l,level:la(a.xp),stars:c}},[]),s=(0,_.useMemo)(()=>{let e=z();return{state:t,dueReviewIds:Object.entries(t.review).filter(([t,n])=>n.due<=e&&Xi[t]).map(([e])=>e),finishRound:o,toggle:e=>n(t=>({...t,settings:{...t.settings,[e]:!t.settings[e]}})),resetAll:()=>n({...sa(),migrated:!0}),focus:i,startFocus:(e,t)=>a({mode:`work`,endsAt:Date.now()+e*6e4,workMin:e,breakMin:t}),stopFocus:()=>a(e=>({...e,mode:`idle`,endsAt:null})),startBreakNow:()=>a(e=>({...e,mode:`break`,endsAt:Date.now()+e.breakMin*6e4}))}},[t,i,o]);return(0,F.jsx)(fa.Provider,{value:s,children:e})}function ma(){let e=(0,_.useContext)(fa);if(!e)throw Error(`GameProvider yok`);return e}var ha=e=>[...e].sort(()=>Math.random()-.5),ga=3,_a=e=>Math.min(5,1+Math.floor(e/3));function va({nodeId:e,title:t,boss:n,items:r,badge:i,eksik:a,eksikNot:o,videos:s,onExit:c,onNext:l,onRetry:u}){let{finishRound:d,state:f}=ma(),[p,m]=(0,_.useState)(r),[h,g]=(0,_.useState)(0),[v,y]=(0,_.useState)(ga),[b,x]=(0,_.useState)(0),[S,ee]=(0,_.useState)(1),[C,w]=(0,_.useState)(0),[te,T]=(0,_.useState)(null),[ne,re]=(0,_.useState)(!1),[ie,ae]=(0,_.useState)(null),[oe,se]=(0,_.useState)(0),[ce,le]=(0,_.useState)(!1),[ue,de]=(0,_.useState)(null),fe=(0,_.useRef)(new Set),pe=(0,_.useRef)(new Set),me=(0,_.useRef)(new Set),he=(0,_.useRef)(!1),ge=(0,_.useRef)(void 0),[_e,ve]=(0,_.useState)(!0),ye=(0,_.useMemo)(()=>r.filter(e=>e.kind!==`card`).length,[r]),be=p[h],E=be&&be.kind===`q`?be:null,xe=(0,_.useMemo)(()=>E?ha(E.options):[],[E]);(0,_.useEffect)(()=>()=>window.clearTimeout(ge.current),[]);let Se=(t,n,r,i)=>{if(he.current)return;he.current=!0;let a={nodeId:e,xp:r,correct:pe.current.size,total:ye,heartsLeft:n,won:t,bestCombo:i,correctIds:[...pe.current],missedIds:[...fe.current]};ve(t),t?ji.win():ji.lose(),de(d(a))},Ce=(e=v,t=C,n=S)=>{T(null),re(!1),le(!1),h+1>=p.length?Se(!0,e,t,n):g(h+1)},D=e=>{let t=!fe.current.has(e.id),n=b+1,r=_a(n),i=(t?e.xp:Math.ceil(e.xp/2))*r;return x(n),ee(e=>Math.max(e,r)),w(e=>e+i),ae({n:i,k:Date.now()}),pe.current.add(e.id),ji.correct(r),{gain:i,m:r}},O=e=>{ji.wrong(),se(Date.now()),x(0),fe.current.add(e),pe.current.delete(e);let t=v-1;if(y(t),!me.current.has(e)){me.current.add(e);let t=r.find(t=>t.id===e);t&&m(e=>[...e,t])}return t},we=e=>{if(!te&&E){if(T(e.id),e.correct){let{gain:e,m:t}=D(E);ge.current=window.setTimeout(()=>Ce(v,C+e,Math.max(S,t)),1100)}else O(E.id)<=0&&(ge.current=window.setTimeout(()=>Se(!1,0,C,S),1800))}},Te=e=>{if(be&&be.kind===`flash`){if(e){let{gain:e,m:t}=D({id:be.id,xp:15});Ce(v,C+e,Math.max(S,t))}else{let e=O(be.id);e<=0?Se(!1,0,C,S):Ce(e)}}};if(ue)return(0,F.jsxs)(`div`,{className:`g-screen g-end`,children:[_e&&!f.settings.calm&&(0,F.jsx)(ya,{}),(0,F.jsx)(`div`,{className:`g-end-emoji`,children:_e?n?`🏆`:`🎉`:`💔`}),(0,F.jsx)(`h2`,{children:_e?n?`Boss yenildi!`:`Tur bitti!`:`Canların bitti`}),_e&&(0,F.jsx)(`div`,{className:`g-stars`,"aria-label":`${ue.stars} yıldız`,children:[1,2,3].map(e=>(0,F.jsx)(`span`,{className:e<=ue.stars?`on`:``,style:{animationDelay:`${e*.2}s`},children:`★`},e))}),(0,F.jsxs)(`div`,{className:`g-end-xp`,children:[`+`,C+(ue.dailyBonus?50:0),` XP`]}),(0,F.jsx)(`p`,{className:`g-small`,children:_e?`En iyi kombo x${S}`:`Sorun değil, kaçırdıkların Tekrar listesine eklendi.`}),ue.levelUp&&(0,F.jsxs)(`div`,{className:`g-banner`,children:[`⬆️ Seviye `,ue.level,`!`]}),ue.dailyBonus&&(0,F.jsx)(`div`,{className:`g-banner`,children:`🎯 Günlük görev tamam! +50 XP`}),_e&&i&&(0,F.jsxs)(`div`,{className:`g-banner`,children:[`🏅 Rozet: `,i]}),(0,F.jsxs)(`div`,{className:`g-actions`,children:[(0,F.jsx)(`button`,{className:`g-btn g-big`,onClick:_e?l:u,children:_e?`▶ Sonraki tur`:`🔁 Tekrar dene`}),(0,F.jsx)(`button`,{className:`g-btn g-ghost g-big`,onClick:c,children:`🗺️ Haritaya dön`})]})]});if(!be)return null;let Ee=Math.round(h/p.length*100),De=_a(b),Oe=te&&E&&!E.options.find(e=>e.id===te)?.correct,k=E?.options.find(e=>e.id===te);return(0,F.jsxs)(`div`,{className:`g-screen ${n?`g-boss`:``}`,"data-shake":oe?`1`:`0`,children:[(0,F.jsxs)(`div`,{className:`g-roundbar`,children:[(0,F.jsx)(`button`,{className:`g-x`,onClick:c,"aria-label":`Çık`,children:`✕`}),(0,F.jsx)(`div`,{className:`g-prog ${n?`boss`:``}`,children:(0,F.jsx)(`i`,{style:{width:`${Ee}%`}})}),(0,F.jsx)(`div`,{className:`g-hearts`,"aria-label":`${v} can`,children:Array.from({length:ga},(e,t)=>(0,F.jsx)(`span`,{className:t<v?``:`lost`,children:`❤️`},t))})]}),(0,F.jsxs)(`div`,{className:`g-subbar`,children:[(0,F.jsx)(`span`,{children:n?`👹 ${t}`:t}),(0,F.jsxs)(`span`,{className:`g-combo c${De}`,children:[`🔥 x`,De]}),(0,F.jsxs)(`span`,{className:`g-xpnow`,children:[`⭐ `,C]})]}),ie&&(0,F.jsxs)(`div`,{className:`g-pop`,children:[`+`,ie.n]},ie.k),s&&s.length>0?(0,F.jsx)(di,{videos:s}):null,a&&(0,F.jsxs)(`div`,{className:`g-eksik`,children:[`⚠️ Disco metni eksik`,o?`: ${o}`:`. Kaynakta olanı oynuyorsun.`]}),be.kind===`card`&&(0,F.jsxs)(`div`,{className:`g-card g-in`,children:[(0,F.jsx)(`div`,{className:`g-card-tag`,children:be.title}),(0,F.jsx)(`p`,{className:`g-card-text`,children:ce&&be.sv?be.sv:be.text}),be.sv?(0,F.jsx)(`button`,{className:`g-sv`,type:`button`,onClick:()=>le(e=>!e),children:ce?`Türkçe göster`:`İsveççe göster`}):null,(0,F.jsx)(`button`,{className:`g-btn g-big`,onClick:()=>(ji.tap(),Ce()),children:`Anladım ➜`})]}),E&&(0,F.jsxs)(`div`,{className:`g-card g-in`,children:[(0,F.jsx)(`div`,{className:`g-card-tag`,children:E.title}),(0,F.jsx)(`p`,{className:`g-q`,children:E.prompt}),E.sv&&(0,F.jsxs)(`p`,{style:{opacity:.75,fontStyle:`italic`,fontSize:`0.9em`,margin:`0 0 8px`},children:[`🇸🇪 `,E.sv]}),E.snippet&&(0,F.jsx)(`pre`,{className:`g-code`,children:E.snippet}),(0,F.jsx)(`div`,{className:`g-opts`,children:xe.map(e=>{let t=te?e.correct?`ok`:e.id===te?`bad`:`dim`:``;return(0,F.jsxs)(`button`,{className:`g-opt ${t}`,onClick:()=>we(e),disabled:!!te,children:[e.text,e.sv&&(0,F.jsxs)(`small`,{style:{display:`block`,opacity:.7,fontStyle:`italic`},children:[`🇸🇪 `,e.sv]})]},e.id)})}),k&&(0,F.jsxs)(`div`,{className:`g-feedback ${k.correct?`ok`:`bad`}`,children:[(0,F.jsx)(`strong`,{children:k.correct?`✅ Doğru!`:`❌ Olmadı`}),` `,k.explain,k.explainSv&&(0,F.jsxs)(`div`,{style:{opacity:.75,fontStyle:`italic`,marginTop:6},children:[`🇸🇪 `,k.explainSv]}),Oe&&(0,F.jsxs)(`div`,{className:`g-correct-is`,children:[`Doğrusu: `,E.options.find(e=>e.correct)?.text]})]}),Oe&&v>0&&(0,F.jsx)(`button`,{className:`g-btn g-big`,onClick:()=>Ce(),children:`Devam ➜`})]},E.id+h),be.kind===`flash`&&(0,F.jsxs)(`div`,{className:`g-card g-in`,children:[(0,F.jsx)(`div`,{className:`g-card-tag`,children:`Boss sorusu`}),(0,F.jsx)(`p`,{className:`g-q`,children:be.prompt}),ne?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`div`,{className:`g-feedback ok`,children:be.answer}),(0,F.jsxs)(`div`,{className:`g-actions row`,children:[(0,F.jsx)(`button`,{className:`g-btn g-big ok`,onClick:()=>Te(!0),children:`😎 Biliyordum`}),(0,F.jsx)(`button`,{className:`g-btn g-big bad`,onClick:()=>Te(!1),children:`🤔 Bilmiyordum`})]})]}):(0,F.jsx)(`button`,{className:`g-btn g-big`,onClick:()=>re(!0),children:`💡 Cevabı göster`})]},be.id+h)]},oe)}function ya(){let e=(0,_.useMemo)(()=>Array.from({length:36},(e,t)=>({left:Math.random()*100,delay:Math.random()*.6,c:[`#3dd6c6`,`#f0b429`,`#ef6b6b`,`#8b7cf6`,`#5bd67a`][t%5],dur:1.6+Math.random()*1.4})),[]);return(0,F.jsx)(`div`,{className:`g-confetti`,"aria-hidden":!0,children:e.map((e,t)=>(0,F.jsx)(`i`,{style:{left:`${e.left}%`,background:e.c,animationDelay:`${e.delay}s`,animationDuration:`${e.dur}s`}},t))})}var ba=[{id:`cyber`,name:`Cyber öğretmeni`,emoji:`🛡️`,accent:`#3dd6c6`,tone:`sakin`,intro:`Ben Cyber Säker Kodning öğretmeninim. Hafta 1–16’yı ve sınav alanları A–E’yi sakin, net adımlarla ilerletiriz. Acele etme; her turda bir şeyi doğru anla.`},{id:`ai`,name:`AI Native öğretmeni`,emoji:`🤖`,accent:`#8b7cf6`,tone:`merakli`,intro:`Ben AI Native öğretmeninim. 12 modülü birlikte dolaşırız. Merak et, dene, sonra birlikte bakalım — takılınca sor, geçiştirme.`},{id:`pratik`,name:`Pratik koçu`,emoji:`🔥`,accent:`#f0b429`,tone:`koc`,intro:`Ben pratik koçunum. Kaçırdığın ve yanlış yaptığın soruları aralıklı tekrarla çalıştırırım. Kısa bir tur, hemen geri bildirim — hadi ısın!`},{id:`takvim`,name:`Takvim / hatırlatıcı`,emoji:`📅`,accent:`#ef6b6b`,tone:`kisa`,intro:`Ben takvimciniyim. Kısa ve net konuşurum. Cyber sınav: 13 Ara 22:00. Mina Kursresultat: 13 Ara 23:59. Sınav reposuna erişimin var mı, onu da kontrol et.`}],xa=`sinav-oyun-ogretmen-v1`;function Sa(){try{let e=localStorage.getItem(xa);if(e&&ba.some(t=>t.id===e))return e}catch{}return`cyber`}function Ca(e){try{localStorage.setItem(xa,e)}catch{}}function wa(e){return mr.map(t=>({id:`emma-${t.id}`,title:t.tr,href:lr,done:!!e?.[t.id],open:!0,note:t.sv}))}function Ta(e,t){return{id:e.id,title:e.title,href:`/oyun/tur/${e.id}`,done:Zi(e,t),open:Qi(e,t)}}function Ea(e,t,n,r=new Date,i){let a=ba.find(t=>t.id===e),o=wa(i);if(e===`cyber`){let e=L.filter(e=>e.worldId===`cyber`).map(e=>Ta(e,t)),n=[...o,...e];return{def:a,items:n,next:n.find(e=>!e.done&&e.open)??n.find(e=>!e.done),done:n.filter(e=>e.done).length,total:n.length}}if(e===`ai`){let e=L.filter(e=>e.worldId===`ai`).map(e=>Ta(e,t));return{def:a,items:e,next:e.find(e=>!e.done&&e.open)??e.find(e=>!e.done),done:e.filter(e=>e.done).length,total:e.length}}if(e===`pratik`){let e=n.map((e,t)=>({id:e,title:`Tekrar sorusu ${t+1}`,href:`/oyun/tekrar`,done:!1,open:!0})),t=e[0]??{id:`pratik-bos`,title:`Bugün tekrar yok`,href:`/oyun`,done:!0,note:`Yanlış yaptığın sorular burada, zamanı gelince geri gelir.`};return{def:a,items:e,next:(e[0],t),done:+(e.length===0),total:Math.max(e.length,1)}}let s=rr(r),c=mr.filter(e=>e.kind===`is`).every(e=>i?.[e.id]),l=[...br.map(e=>({id:e.id,title:`${ar(e.tarih)} · ${e.tr}`,href:e.href,done:e.id===`emma-deadline`?r.getTime()>=P.getTime():c,open:!0,note:e.sv})),...o,...s.map(e=>({id:e.id,title:e.title,href:e.href??`/oyun/ogretmen/takvim`,done:e.status===`kontrol`,open:!0,note:`${e.due}${e.note?` · ${e.note}`:``}`}))],u=l.find(e=>!e.done),d={id:`deadlines`,title:`Cyber ${Un} · AI ${Gn}`,href:`/oyun/ogretmen/takvim`,done:r.getTime()>=Wn.getTime()&&r.getTime()>=P.getTime(),open:!0,note:`İki teslim de Europe/Stockholm saatine göre.`};return{def:a,items:[d,...l],next:u??d,done:l.filter(e=>e.done).length,total:l.length+1}}function Da(e,t,n=new Date,r){let i=rr(n),a=i.find(e=>e.id.startsWith(`live-`));if(a)return{title:a.title,detail:a.note||`Bugün ${a.due}`,href:a.href??`/dersler`,source:`Takvim`};let o=_r(r);if(o&&o.kind===`is`&&yr(n))return{title:o.tr,detail:`${dr}. ${o.sv}. Salıya kadar: ${cr}.`,href:lr,source:`Cyber öğretmeni`};let s=P.getTime()-n.getTime(),c=Wn.getTime()-n.getTime();if(s<=1728e5&&s>0)return{title:`Cyber sınavını bitir, main’e koy`,detail:`Güvenli teslim ${Un} (Europe/Stockholm). Bazı sayfalar 23:59 der; 22:00’ı esas al.`,href:`/sinav`,source:`Takvim`};if(c<=1728e5&&c>0)return{title:`Mina Kursresultat teslimini yap`,detail:`Son teslim ${Gn}. Disco formu 3 Ara itibarıyla boş görünüyordu.`,href:`/dersler/ai-m9`,source:`Takvim`};let l=ea(e);if(l&&(l.section===`cyber-d2`||l.section===`cyber-boss`))return{title:l.title,detail:`Sınav yolundaki sıradaki kısa tur.`,href:`/oyun/tur/${l.id}`,source:`Cyber öğretmeni`};if(t.length>0)return{title:`Kaçırdığın soruları tekrarla`,detail:`${t.length} soru seni bekliyor.`,href:`/oyun/tekrar`,source:`Pratik koçu`};let u=i.find(e=>e.id===`cyber-repo-access`);return u?{title:u.title,detail:u.note,href:`/hub`,source:`Takvim`}:l?{title:l.title,detail:l.subtitle,href:`/oyun/tur/${l.id}`,source:l.worldId===`ai`?`AI Native öğretmeni`:`Cyber öğretmeni`}:{title:`Şu an zorunlu bir tur yok`,detail:`Haritadan bir tur açabilir veya tekrara bakabilirsin.`,href:`/oyun`,source:`DERS`}}var Oa=e=>{let t=Math.max(0,Math.ceil(e/1e3));return`${String(Math.floor(t/60)).padStart(2,`0`)}:${String(t%60).padStart(2,`0`)}`};function ka(e){let[t,n]=(0,_.useState)(()=>Date.now());return(0,_.useEffect)(()=>{if(!e)return;let t=window.setInterval(()=>n(Date.now()),500);return()=>window.clearInterval(t)},[e]),t}function Aa({to:e,label:t,name:n,now:r}){let i=Kn(e,new Date(r)),a=(e,t)=>(0,F.jsxs)(`span`,{className:`g-tick`,children:[(0,F.jsx)(`b`,{children:String(e).padStart(2,`0`)}),(0,F.jsx)(`small`,{children:t})]});return(0,F.jsxs)(`div`,{className:`g-clock`,children:[(0,F.jsx)(`span`,{children:n}),(0,F.jsx)(`strong`,{children:t}),i.done?(0,F.jsx)(`em`,{children:`Süre doldu`}):(0,F.jsxs)(`div`,{className:`g-ticks`,"aria-label":Kn(e,new Date(r))&&`${i.days} gün ${i.hours} saat ${i.minutes} dakika ${i.seconds} saniye`,children:[a(i.days,`gün`),a(i.hours,`sa`),a(i.minutes,`dk`),a(i.seconds,`sn`)]})]})}function ja(e){let t=[];for(let n of e){let e=n.group??n.id,r=t[t.length-1];r&&r.key===e?r.nodes.push(n):t.push({key:e,title:n.groupTitle,nodes:[n]})}return t}function Ma(){let{state:e,focus:t}=ma(),n=da(e.xp),r=ka(t.mode!==`idle`);return(0,F.jsxs)(`div`,{className:`g-root`,children:[(0,F.jsxs)(`div`,{className:`g-hud`,children:[(0,F.jsxs)(`div`,{className:`g-lv`,children:[`LV `,n.level]}),(0,F.jsxs)(`div`,{className:`g-xpbar`,title:`Sonraki seviyeye ${n.toNext} XP`,children:[(0,F.jsx)(`i`,{style:{width:`${n.pct}%`}}),(0,F.jsxs)(`span`,{children:[e.xp,` XP`]})]}),(0,F.jsxs)(`div`,{className:`g-chip`,title:`Günlük seri`,children:[`🔥 `,e.streakDays]}),(0,F.jsx)(Mn,{to:`/oyun/odak`,className:`g-chip ${t.mode}`,children:t.mode===`idle`?`⏱️ Odak`:`${t.mode===`work`?`🎯`:`☕`} ${Oa((t.endsAt??r)-r)}`}),(0,F.jsx)(Mn,{to:`/oyun/ayar`,className:`g-chip`,"aria-label":`Ayarlar`,children:`⚙️`})]}),(0,F.jsx)(Wt,{})]})}function Na(){let{state:e,dueReviewIds:t}=ma(),{progress:n}=kr(),r=_t(),i=ka(!0),a=ea(e.doneNodes),o=t.length,s=e.daily,c=Math.min(100,Math.round(s.rounds/3*100)),l=rr(),u=l.find(e=>e.id===`notlar-delkurs1`),d=l.filter(e=>e.status===`acil`),[f,p]=(0,_.useState)(Sa),[m,h]=(0,_.useState)(!1),g=Da(e.doneNodes,t,new Date(i),n.emmaChecks),v=!gr(n.emmaChecks),y=e=>{Ca(e),p(e)};return(0,F.jsxs)(`div`,{className:`g-screen`,children:[(0,F.jsxs)(`button`,{className:`g-btn g-hero`,onClick:()=>{ji.tap(),r(o>=3?`/oyun/tekrar`:a?`/oyun/tur/${a.id}`:o?`/oyun/tekrar`:`/oyun/tur/${L[Math.floor(Math.random()*L.length)].id}`)},children:[(0,F.jsx)(`span`,{children:`▶ SADECE 1 TUR`}),(0,F.jsxs)(`small`,{children:[o>=3?`Tekrar turu • ${o} soru seni bekliyor`:a?a.title:`Hepsi bitti — tekrar oyna`,` • ~3 dk`]})]}),(0,F.jsxs)(`div`,{className:`g-calm`,children:[(0,F.jsxs)(`div`,{className:`g-deadlines`,children:[(0,F.jsx)(Aa,{now:i,to:P,label:Un,name:`Cyber sınav`}),(0,F.jsx)(Aa,{now:i,to:Wn,label:Gn,name:`Mina Kursresultat`})]}),u?(0,F.jsxs)(`div`,{className:`g-grades`,children:[`🎓 `,u.title]}):null,vr(new Date(i))?(0,F.jsx)(Aa,{now:i,to:sr,label:cr,name:`Emma ödevleri (salıya kadar)`}):null,v?(0,F.jsx)(qr,{compact:!0}):null,d.length>0?(0,F.jsx)(`ul`,{className:`g-urgent`,children:d.map(e=>(0,F.jsxs)(`li`,{children:[e.href?(0,F.jsx)(N,{to:e.href,children:e.title}):(0,F.jsx)(`span`,{children:e.title}),(0,F.jsxs)(`small`,{children:[` · `,e.due]})]},e.id))}):null,(0,F.jsx)(`button`,{className:`g-btn g-ask-btn`,type:`button`,onClick:()=>h(e=>!e),children:`DERS’e sor: sıradaki ne?`}),m?(0,F.jsxs)(`div`,{className:`g-ask`,children:[(0,F.jsxs)(`small`,{children:[`Rektör DERS · `,g.source]}),(0,F.jsx)(`strong`,{children:g.title}),(0,F.jsx)(`p`,{className:`g-small`,children:g.detail}),(0,F.jsx)(N,{className:`g-btn`,to:g.href,children:`Bu adıma git`})]}):null]}),(0,F.jsxs)(`div`,{className:`g-teachers`,children:[(0,F.jsx)(`div`,{className:`g-ptitle`,children:`🎓 Alt öğretmenler`}),(0,F.jsx)(`p`,{className:`g-small`,children:`Rektör DERS; her öğretmenin kendi kuyruğu ve sesi var.`}),(0,F.jsx)(`div`,{className:`g-teacher-row`,children:ba.map(e=>(0,F.jsxs)(N,{to:`/oyun/ogretmen/${e.id}`,className:`g-teacher-card ${f===e.id?`on`:``}`,style:{"--acc":e.accent},onClick:()=>y(e.id),children:[(0,F.jsx)(`span`,{className:`g-teacher-e`,children:e.emoji}),(0,F.jsx)(`strong`,{children:e.name})]},e.id))})]}),(0,F.jsxs)(`div`,{className:`g-row`,children:[(0,F.jsxs)(`div`,{className:`g-panel`,children:[(0,F.jsx)(`div`,{className:`g-ptitle`,children:`🎯 Günlük görev`}),(0,F.jsx)(`div`,{className:`g-prog`,children:(0,F.jsx)(`i`,{style:{width:`${c}%`}})}),(0,F.jsx)(`div`,{className:`g-small`,children:s.claimed?`Tamam! +50 XP aldın ✅`:`${s.rounds}/3 tur → +50 XP`})]}),(0,F.jsxs)(N,{to:`/oyun/tekrar`,className:`g-panel g-link ${o?`hot`:``}`,children:[(0,F.jsx)(`div`,{className:`g-ptitle`,children:`🔁 Tekrar`}),(0,F.jsx)(`div`,{className:`g-bignum`,children:o}),(0,F.jsx)(`div`,{className:`g-small`,children:o?`soru bekliyor`:`bugün temiz`})]})]}),Yi.map(t=>(0,F.jsxs)(`section`,{className:`g-world`,children:[(0,F.jsxs)(`h2`,{children:[t.emoji,` `,t.title]}),t.sections.map(t=>(0,F.jsxs)(`div`,{className:`g-sec`,children:[(0,F.jsx)(`h3`,{children:t.title}),t.lead?(0,F.jsx)(`p`,{className:`g-small`,children:t.lead}):null,(0,F.jsx)(`div`,{className:`g-map`,children:ja(t.nodes).map(t=>{let n=t.nodes.filter(t=>Zi(t,e.doneNodes)).length,r=t.nodes.find(t=>!Zi(t,e.doneNodes)&&Qi(t,e.doneNodes))??t.nodes.find(t=>Qi(t,e.doneNodes))??t.nodes[0],i=t.nodes.length>1,o=i?[r]:t.nodes;return(0,F.jsxs)(`div`,{className:`g-group`,children:[i&&t.title?(0,F.jsxs)(`div`,{className:`g-group-h`,children:[(0,F.jsx)(`strong`,{children:t.title}),(0,F.jsxs)(`small`,{children:[n,`/`,t.nodes.length,` tur`,t.nodes.some(e=>e.eksik)?` · eksik metin`:``]})]}):null,o.map(t=>{let n=Zi(t,e.doneNodes),r=Qi(t,e.doneNodes),o=e.stars[t.id]??0,s=ta(t),c=t.eksik&&!i?`eksik metin`:s?`${s} soru`:`${t.items.length} kart`,l=`g-node ${t.boss?`boss`:``} ${t.kind} ${n?`done`:``} ${r?`open`:`locked`} ${t.eksik&&!n?`eksik`:``} ${a?.id===t.id?`now`:``}`,u=(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`div`,{className:`g-node-ico`,children:r?n?`✅`:t.emoji:`🔒`}),(0,F.jsxs)(`div`,{className:`g-node-txt`,children:[(0,F.jsx)(`strong`,{children:i?`Sıradaki: ${t.title}`:t.title}),(0,F.jsx)(`small`,{children:i?c:`${t.subtitle} • ${c}`}),n&&(0,F.jsxs)(`span`,{className:`g-mini-stars`,children:[`★`.repeat(o),`☆`.repeat(3-o)]})]})]});return r?(0,F.jsx)(N,{to:`/oyun/tur/${t.id}`,className:l,children:u},t.id):(0,F.jsx)(`div`,{className:l,children:u},t.id)}),i?(0,F.jsx)(`div`,{className:`g-dots`,"aria-label":`Turlar`,children:t.nodes.map((t,n)=>{let i=Zi(t,e.doneNodes),a=Qi(t,e.doneNodes),o=`g-dot ${i?`done`:``} ${a?`open`:`locked`} ${r.id===t.id?`now`:``}`;return a?(0,F.jsx)(N,{to:`/oyun/tur/${t.id}`,className:o,title:t.title,children:n+1},t.id):(0,F.jsx)(`span`,{className:o,title:t.title,children:n+1},t.id)})}):null]},t.key)})})]},t.id))]},t.id))]})}function Pa(){let{nodeId:e}=xt(),t=_t(),{state:n}=ma(),[r,i]=(0,_.useState)(0),a=L.find(t=>t.id===e);return!a||a.items.length===0?(0,F.jsxs)(`div`,{className:`g-screen`,children:[(0,F.jsx)(`p`,{children:`Bu tur bulunamadı.`}),(0,F.jsx)(N,{className:`g-btn`,to:`/oyun`,children:`Haritaya dön`})]}):(0,F.jsx)(va,{nodeId:a.id,title:a.title,boss:a.boss,items:a.items,badge:a.badge,eksik:a.eksik,eksikNot:a.eksikNot,videos:a.videos,onExit:()=>t(`/oyun`),onRetry:()=>i(e=>e+1),onNext:()=>{let e=ea(n.doneNodes.includes(a.id)?n.doneNodes:[...n.doneNodes,a.id]);t(e?`/oyun/tur/${e.id}`:`/oyun`)}},a.id+r)}function Fa(){let e=_t(),{dueReviewIds:t}=ma(),[n]=(0,_.useState)(()=>t.slice(0,6)),[r,i]=(0,_.useState)(0),a=n.map(e=>Xi[e]).filter(e=>!!e);return a.length===0?(0,F.jsxs)(`div`,{className:`g-screen g-end`,children:[(0,F.jsx)(`div`,{className:`g-end-emoji`,children:`🧘`}),(0,F.jsx)(`h2`,{children:`Tekrar listesi boş`}),(0,F.jsx)(`p`,{className:`g-small`,children:`Yanlış yaptığın sorular burada, doğru zamanda geri gelir.`}),(0,F.jsx)(N,{className:`g-btn g-big`,to:`/oyun`,children:`Haritaya dön`})]}):(0,F.jsx)(va,{nodeId:null,title:`🔁 Tekrar turu`,boss:!1,items:a,onExit:()=>e(`/oyun`),onRetry:()=>i(e=>e+1),onNext:()=>e(`/oyun`)},r)}function Ia(){let{focus:e,startFocus:t,stopFocus:n,startBreakNow:r,state:i}=ma(),a=ka(e.mode!==`idle`),o=(e.endsAt??a)-a,s=(e.mode===`work`?e.workMin:e.breakMin)*6e4,c=e.mode===`idle`?0:Math.round((1-o/s)*100);return(0,F.jsxs)(`div`,{className:`g-screen g-center`,children:[(0,F.jsx)(`h2`,{children:`⏱️ Odak zamanı`}),e.mode===`idle`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`p`,{className:`g-small`,children:`Kısa seç, kısa çalış, mola ver. Küçük başla.`}),(0,F.jsx)(`div`,{className:`g-actions`,children:[[10,2],[15,3],[25,5]].map(([e,n])=>(0,F.jsxs)(`button`,{className:`g-btn g-big`,onClick:()=>t(e,n),children:[e,` dk çalış • `,n,` dk mola`]},e))})]}):(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`div`,{className:`g-timer ${e.mode}`,style:{"--p":`${c}%`},children:(0,F.jsxs)(`div`,{children:[(0,F.jsx)(`div`,{className:`g-timer-t`,children:Oa(o)}),(0,F.jsx)(`div`,{className:`g-small`,children:e.mode===`work`?`🎯 Odaktasın`:`☕ Mola: kalk, su iç, esne`})]})}),(0,F.jsxs)(`div`,{className:`g-actions`,children:[e.mode===`work`&&(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(N,{className:`g-btn g-big`,to:`/oyun`,children:`▶ Oyuna dön`}),(0,F.jsx)(`button`,{className:`g-btn g-ghost g-big`,onClick:r,children:`☕ Mola ver`})]}),(0,F.jsx)(`button`,{className:`g-btn g-ghost g-big`,onClick:n,children:`⏹ Bitir`})]})]}),(0,F.jsxs)(`p`,{className:`g-small`,children:[`Bugüne kadar: `,i.focusSessions,` odak seansı • `,i.focusMinutes,` dk`]})]})}function La(){let{state:e,toggle:t,resetAll:n}=ma(),r=e.settings;return(0,F.jsxs)(`div`,{className:`g-screen`,children:[(0,F.jsx)(`h2`,{children:`⚙️ Ayarlar`}),[[`sound`,`🔊 Ses efektleri`,`Doğru/yanlış sesleri`],[`haptics`,`📳 Titreşim`,`Destekleyen cihazlarda`],[`calm`,`🌿 Sakin mod`,`Animasyonları ve konfetiyi azalt`]].map(([e,n,i])=>(0,F.jsxs)(`button`,{className:`g-toggle ${r[e]?`on`:``}`,onClick:()=>t(e),children:[(0,F.jsxs)(`span`,{children:[(0,F.jsx)(`strong`,{children:n}),(0,F.jsx)(`small`,{children:i})]}),(0,F.jsx)(`b`,{children:r[e]?`AÇIK`:`KAPALI`})]},e)),(0,F.jsx)(`div`,{className:`g-panel`,children:(0,F.jsxs)(`div`,{className:`g-small`,children:[`En iyi seri: `,e.bestStreakDays,` gün • Toplam tur: `,e.totalRounds]})}),(0,F.jsx)(`button`,{className:`g-btn g-ghost`,onClick:()=>window.confirm(`Tüm oyun ilerlemesi silinsin mi?`)&&n(),children:`Oyun ilerlemesini sıfırla`})]})}function Ra(){let{id:e}=xt(),{state:t,dueReviewIds:n}=ma(),{progress:r}=kr(),i=ka(!0),a=ba.find(t=>t.id===e),o=a?Ea(a.id,t.doneNodes,n,new Date(i),r.emmaChecks):null;if((0,_.useEffect)(()=>{a&&Ca(a.id)},[a]),!a||!o)return(0,F.jsxs)(`div`,{className:`g-screen`,children:[(0,F.jsx)(`p`,{children:`Bu öğretmen yok.`}),(0,F.jsx)(N,{className:`g-btn`,to:`/oyun`,children:`Oyuna dön`})]});let s=o.total?Math.round(o.done/o.total*100):0,c=o.items.filter(e=>!e.done).slice(0,8);return(0,F.jsxs)(`div`,{className:`g-screen g-teacher`,style:{"--acc":a.accent},children:[(0,F.jsxs)(`p`,{className:`g-small`,children:[(0,F.jsx)(N,{to:`/oyun`,children:`← Oyun`}),` · Rektör DERS`]}),(0,F.jsxs)(`h2`,{children:[a.emoji,` `,a.name]}),(0,F.jsx)(`p`,{children:a.intro}),(0,F.jsx)(`div`,{className:`g-prog`,children:(0,F.jsx)(`i`,{style:{width:`${s}%`}})}),(0,F.jsxs)(`p`,{className:`g-small`,children:[o.done,`/`,o.total,` tamam`]}),a.id===`takvim`||a.id===`cyber`?(0,F.jsxs)(`div`,{className:`g-deadlines`,children:[a.id===`takvim`||vr(new Date(i))?(0,F.jsx)(Aa,{now:i,to:sr,label:cr,name:`Emma ödevleri (salıya kadar)`}):null,a.id===`takvim`?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(Aa,{now:i,to:P,label:Un,name:`Cyber sınav`}),(0,F.jsx)(Aa,{now:i,to:Wn,label:Gn,name:`Mina Kursresultat`})]}):null]}):null,a.id===`cyber`||a.id===`takvim`?(0,F.jsx)(qr,{compact:!0}):null,o.next?(0,F.jsxs)(N,{className:`g-btn g-big`,to:o.next.href,children:[`Sıradaki: `,o.next.title]}):null,o.next?.note?(0,F.jsx)(`p`,{className:`g-small`,children:o.next.note}):null,c.length>0?(0,F.jsxs)(`ul`,{className:`g-queue`,children:[c.map(e=>(0,F.jsxs)(`li`,{children:[e.open?(0,F.jsx)(N,{to:e.href,children:e.title}):(0,F.jsx)(`span`,{children:e.title}),e.note?(0,F.jsxs)(`small`,{children:[` · `,e.note]}):null]},e.id)),o.items.filter(e=>!e.done).length>c.length?(0,F.jsxs)(`li`,{className:`g-small`,children:[`… ve `,o.items.filter(e=>!e.done).length-c.length,` madde daha`]}):null]}):null]})}var za=Vr.filter(e=>e.sira<=4),Ba=Vr.filter(e=>e.sira>=5&&e.sira<=12),Va=Vr.filter(e=>e.sira>=13);function Ha({ders:e,done:t}){return(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsxs)(`div`,{className:`meta`,children:[(0,F.jsxs)(`span`,{className:`chip`,children:[`#`,e.sira]}),e.donem?(0,F.jsx)(`span`,{className:`chip`,children:e.donem.split(`·`)[0].trim()}):null,e.sinavBagi.map(e=>(0,F.jsxs)(`span`,{className:`chip accent`,children:[`Sınav `,e]},e)),e.eksik?(0,F.jsx)(`span`,{className:`chip warn`,children:`TODO: kaynak yok`}):null,t?(0,F.jsx)(`span`,{className:`chip ok`,children:`Okundu`}):null]}),(0,F.jsx)(`h3`,{children:e.baslik}),(0,F.jsx)(`p`,{className:`muted-line`,children:e.baslikOrijinal}),(0,F.jsx)(`p`,{children:e.ozet}),(0,F.jsxs)(`div`,{className:`meta`,children:[(0,F.jsx)(N,{className:`btn`,to:`/dersler/${e.id}`,children:`Dersi aç`}),na(e.id)?(0,F.jsx)(N,{className:`btn ghost`,to:`/oyun/tur/${e.id}`,children:`▶ Oyunda 1 tur`}):null]})]})}function Ua({title:e,lead:t,dersler:n,doneIds:r}){let i=n.filter(e=>r.includes(e.id)).length;return(0,F.jsxs)(`section`,{style:{marginBottom:`1.5rem`},children:[(0,F.jsx)(`h2`,{className:`section-title`,children:e}),t?(0,F.jsx)(`p`,{className:`section-lead`,children:t}):null,(0,F.jsxs)(`p`,{className:`muted-line`,style:{marginBottom:`0.75rem`},children:[i,`/`,n.length,` okundu`,n.some(e=>e.eksik)?` · ${n.filter(e=>e.eksik).length} maddede Disco metni eksik`:``]}),(0,F.jsx)(`div`,{className:`grid`,children:n.map(e=>(0,F.jsx)(Ha,{ders:e,done:r.includes(e.id)},e.id))})]})}function Wa(){let{progress:e}=kr(),t=e.completedDersler;return(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`section`,{className:`hero`,children:[(0,F.jsx)(`h1`,{children:`Technigo dersleri (İsveççe + Türkçe)`}),(0,F.jsx)(`p`,{children:`Disco müfredatının birebir yapısı: Cyber 16 hafta (V1–4 Delkurs 1, V5–12 Säker kodning, V13–16 Säkra utvecklingsprocesser) ve AI Native 12 modül. Her metnin yanında tam Türkçe çeviri vardır; özet değildir. Disco’dan henüz çekilmeyen ders gövdeleri “TODO: kaynak yok” ile işaretlidir.`})]}),(0,F.jsx)(Ua,{title:`Cyber — Delkurs 1 (Välkommen + V1–4)`,lead:`Grundläggande cybersäkerhet och säkerhetskultur. Tam ders/video metinleri Disco’dan bekleniyor.`,dersler:za,doneIds:t}),(0,F.jsx)(Ua,{title:`Cyber — Delkurs 2 Säker kodning (V5–12 = Lab 1–8)`,lead:`Disco haftası 5, laboratuvar dosyasındaki “Vecka 1” ile aynıdır. Resmi lab metinleri ve Slack labları dolduruldu; Disco video/deep-dive metinleri hâlâ eksik.`,dersler:Ba,doneIds:t}),(0,F.jsx)(Ua,{title:`Cyber — Delkurs 3 Säkra utvecklingsprocesser (V13–16)`,lead:`Disco müfredat haritasına göre yayın tarihi 10 Aralık 2026. Metinler henüz yok.`,dersler:Va,doneIds:t}),(0,F.jsx)(Ua,{title:`AI Native — 12 Disco modülü`,lead:`Delkurs 1: modül 1–8. Delkurs 2: modül 9–12 (9, 16 Kas 2026’da açıldı). Tam ders metinleri Disco’dan bekleniyor.`,dersler:Hr,doneIds:t}),(0,F.jsx)(Ua,{title:`AI Native — Delkurs 1 proje parçaları (Grupp 8)`,lead:`Kundserviceportalen belgeleri (SPECIFIKATION, iş bölümü, kabul kriterleri) birebir İsveççe + tam Türkçe çeviri. Resmi Disco ödev yönergesi ayrıca bekleniyor.`,dersler:Lr,doneIds:t})]})}function Ga(){let{dersId:e}=xt(),t=e?Gr(e):void 0,{progress:n,toggleDers:r}=kr();if(!t)return(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`p`,{children:`Ders bulunamadı.`}),(0,F.jsx)(N,{to:`/dersler`,children:`← Derslere dön`})]});let i=n.completedDersler.includes(t.id),a=(t.slackLabIds??[]).map(e=>Ir(e)).filter(e=>!!e);return(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(`section`,{className:`hero`,children:[(0,F.jsx)(`h1`,{children:t.baslik}),(0,F.jsx)(`p`,{className:`muted-line`,children:t.baslikOrijinal}),t.donem?(0,F.jsx)(`p`,{className:`muted-line`,children:t.donem}):null,(0,F.jsx)(`p`,{children:t.ozet}),(0,F.jsxs)(`div`,{className:`meta`,children:[(0,F.jsx)(N,{className:`btn ghost`,to:`/dersler`,children:`← Tüm dersler`}),na(t.id)?(0,F.jsx)(N,{className:`btn`,to:`/oyun/tur/${t.id}`,children:`▶ Oyunda aç`}):t.labId?(0,F.jsx)(N,{className:`btn`,to:`/cyber/${t.labId}`,children:`Lab oyununa git`}):null,t.kurs===`ai-native`?(0,F.jsx)(N,{className:`btn`,to:`/ai-native`,children:`AI Native oyun`}):t.sinavBagi.length>0?(0,F.jsx)(N,{className:`btn ghost`,to:`/sinav`,children:`Sınav A–E`}):null]})]}),(0,F.jsx)(gi,{text:t.eksik?t.eksikNot:void 0}),(0,F.jsx)(di,{videos:ci(t)}),(0,F.jsxs)(`div`,{className:`grid`,children:[(0,F.jsx)(pi,{kaynaklar:t.kaynaklar}),t.hedefler.length>0?(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h3`,{children:`Hedefler`}),(0,F.jsx)(`ul`,{className:`lesson-list`,children:t.hedefler.map(e=>(0,F.jsx)(`li`,{children:e},e))})]}):null,t.adimlar.length>0?(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h3`,{children:`Alıştırmalar`}),(0,F.jsx)(`ol`,{className:`lesson-list`,children:t.adimlar.map(e=>(0,F.jsx)(`li`,{children:e},e))})]}):null,t.sonuc.length>0||t.notlar?.length?(0,F.jsxs)(`div`,{className:`card`,children:[t.sonuc.length>0?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`h3`,{children:`Beklenen sonuç`}),(0,F.jsx)(`ul`,{className:`lesson-list`,children:t.sonuc.map(e=>(0,F.jsx)(`li`,{children:e},e))})]}):null,t.sinavBagi.length>0?(0,F.jsx)(`div`,{className:`meta`,style:{marginTop:`0.75rem`},children:t.sinavBagi.map(e=>(0,F.jsxs)(N,{className:`chip accent`,to:`/sinav/${e}`,children:[`Sınav `,e]},e))}):null,t.notlar?.length?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`h3`,{style:{marginTop:`1rem`},children:`Notlar`}),(0,F.jsx)(`ul`,{className:`lesson-list`,children:t.notlar.map(e=>(0,F.jsx)(`li`,{children:e},e))})]}):null]}):null,t.gorevler?.length?(0,F.jsxs)(`div`,{className:`card`,children:[(0,F.jsx)(`h3`,{children:`Görevler`}),(0,F.jsx)(`ul`,{className:`lesson-list`,children:t.gorevler.map(e=>(0,F.jsxs)(`li`,{children:[e.ad,e.tarih?` · ${e.tarih}`:``,` · teslim: ${e.teslim}`,e.durum?` — ${e.durum}`:``]},e.ad))})]}):null]}),t.icerik&&t.icerik.length>0?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`h2`,{className:`section-title`,style:{marginTop:`1.25rem`},children:`Resmi içerik (İsveççe + tam Türkçe çeviri)`}),(0,F.jsx)(mi,{bloklar:t.icerik})]}):null,a.length>0?(0,F.jsxs)(F.Fragment,{children:[(0,F.jsx)(`h2`,{className:`section-title`,style:{marginTop:`1.25rem`},children:`Slack labı (birebir + tam Türkçe çeviri)`}),a.map(e=>(0,F.jsx)(hi,{lab:e},e.id))]}):null,(0,F.jsxs)(`label`,{className:`check`,style:{marginTop:`1rem`},children:[(0,F.jsx)(`input`,{type:`checkbox`,checked:i,onChange:()=>r(t.id)}),(0,F.jsx)(`span`,{children:`Bu dersi okudum / uyguladım`})]})]})}function Ka(){let{progress:e}=kr();return(0,F.jsxs)(`div`,{className:`app-shell`,children:[(0,F.jsxs)(`header`,{className:`topbar`,children:[(0,F.jsxs)(`div`,{className:`brand`,children:[`Sinav`,(0,F.jsx)(`span`,{children:`Oyun`}),`Paneli`]}),(0,F.jsxs)(`nav`,{className:`nav`,children:[(0,F.jsx)(Mn,{to:`/oyun`,children:`🎮 Oyun`}),(0,F.jsx)(Mn,{to:`/hub`,end:!0,children:`Ana sayfa`}),(0,F.jsx)(Mn,{to:`/dersler`,children:`Dersler`}),(0,F.jsx)(Mn,{to:`/cyber`,children:`Cyber Lab`}),(0,F.jsx)(Mn,{to:`/sinav`,children:`Sınav A–E`}),(0,F.jsx)(Mn,{to:`/ai-native`,children:`AI Native`})]}),(0,F.jsxs)(`div`,{className:`stats`,children:[(0,F.jsxs)(`span`,{children:[`XP `,(0,F.jsx)(`strong`,{children:e.xp})]}),(0,F.jsxs)(`span`,{children:[`Rozet `,(0,F.jsx)(`strong`,{children:e.badges.length})]})]})]}),(0,F.jsxs)(qt,{children:[(0,F.jsx)(Gt,{path:`/`,element:(0,F.jsx)(Ut,{to:`/oyun`,replace:!0})}),(0,F.jsx)(Gt,{path:`/hub`,element:(0,F.jsx)(Xr,{})}),(0,F.jsxs)(Gt,{path:`/oyun`,element:(0,F.jsx)(Ma,{}),children:[(0,F.jsx)(Gt,{index:!0,element:(0,F.jsx)(Na,{})}),(0,F.jsx)(Gt,{path:`tur/:nodeId`,element:(0,F.jsx)(Pa,{})}),(0,F.jsx)(Gt,{path:`tekrar`,element:(0,F.jsx)(Fa,{})}),(0,F.jsx)(Gt,{path:`odak`,element:(0,F.jsx)(Ia,{})}),(0,F.jsx)(Gt,{path:`ayar`,element:(0,F.jsx)(La,{})}),(0,F.jsx)(Gt,{path:`ogretmen/:id`,element:(0,F.jsx)(Ra,{})}),(0,F.jsx)(Gt,{path:`gorev/emma-sali`,element:(0,F.jsx)(Jr,{})})]}),(0,F.jsx)(Gt,{path:`/dersler`,element:(0,F.jsx)(Wa,{})}),(0,F.jsx)(Gt,{path:`/dersler/:dersId`,element:(0,F.jsx)(Ga,{})}),(0,F.jsx)(Gt,{path:`/cyber`,element:(0,F.jsx)(Qr,{})}),(0,F.jsx)(Gt,{path:`/cyber/:labId`,element:(0,F.jsx)($r,{})}),(0,F.jsx)(Gt,{path:`/sinav`,element:(0,F.jsx)(xi,{})}),(0,F.jsx)(Gt,{path:`/sinav/:areaId`,element:(0,F.jsx)(Si,{})}),(0,F.jsx)(Gt,{path:`/ai-native`,element:(0,F.jsx)(Ci,{})}),(0,F.jsx)(Gt,{path:`/ai-native/:levelId`,element:(0,F.jsx)(wi,{})})]})]})}function qa(){return(0,F.jsx)(Or,{children:(0,F.jsx)(pa,{children:(0,F.jsx)(Ka,{})})})}var Ja=`https://textdb.dev/api/data/`,Ya=`sinav-oyun-sync-id`,Xa={game:`sinav-oyun-game-v1`,progress:`sinav-oyun-progress-v1`,teacher:`sinav-oyun-ogretmen-v1`},Za=[Xa.game,Xa.progress,Xa.teacher],Qa=`off`,$a=new Set,eo=e=>{Qa=e,$a.forEach(t=>t(e))},to=()=>Qa,no=e=>($a.add(e),()=>void $a.delete(e)),ro=e=>{try{return JSON.parse(localStorage.getItem(e)??`null`)}catch{return null}},io=(e,t)=>[...new Set([...Array.isArray(e)?e:[],...Array.isArray(t)?t:[]])],ao=(e,t)=>Math.max(Number(e)||0,Number(t)||0),oo=(e,t)=>{let n={...e??{}};for(let e of Object.keys(t??{})){let r=n[e],i=t[e];if(Array.isArray(r)||Array.isArray(i)){let t=Math.max(r?.length??0,i?.length??0);n[e]=Array.from({length:t},(e,t)=>!!(r?.[t]||i?.[t]))}else n[e]=!!(r||i)}return n};function so(e,t){if(!e)return t;if(!t)return e;let n={...e.stars};for(let e of Object.keys(t.stars??{}))n[e]=ao(n[e],t.stars[e]);let r={...e.review};for(let e of Object.keys(t.review??{})){let n=r[e],i=t.review[e];r[e]=!n||i&&i.box>n.box?i:n}let i=e.daily??{},a=t.daily??{},o=i.date===a.date?{date:i.date,rounds:ao(i.rounds,a.rounds),claimed:!!(i.claimed||a.claimed)}:String(i.date)>String(a.date)?i:a;return{...t,...e,xp:ao(e.xp,t.xp),streakDays:ao(e.streakDays,t.streakDays),bestStreakDays:ao(e.bestStreakDays,t.bestStreakDays),lastPlay:String(e.lastPlay)>String(t.lastPlay)?e.lastPlay:t.lastPlay,doneNodes:io(e.doneNodes,t.doneNodes),stars:n,review:r,daily:o,focusSessions:ao(e.focusSessions,t.focusSessions),focusMinutes:ao(e.focusMinutes,t.focusMinutes),totalRounds:ao(e.totalRounds,t.totalRounds),migrated:!0}}function co(e,t){if(!e)return t;if(!t)return e;let n={...t,...e,xp:ao(e.xp,t.xp)};for(let r of[`completedSteps`,`completedLabs`,`completedAi`,`completedDersler`,`badges`,`emmaAwarded`])n[r]=io(e[r],t[r]);for(let r of[`examChecks`,`examDefense`,`emmaChecks`])n[r]=oo(e[r],t[r]);return n.aiReport=oo({x:e.aiReport},{x:t.aiReport}).x,n}function lo(){return localStorage.getItem(Ya)||null}function uo(){let e=lo();return e?`https://ydx64.github.io/ders-efe-2db216/#sync=${e}`:null}function fo(){let e=/[#&]sync=([A-Za-z0-9]{16,})/.exec(location.hash);e&&(localStorage.setItem(Ya,e[1]),history.replaceState(null,``,location.pathname+location.search))}async function po(e){let t=new AbortController,n=setTimeout(()=>t.abort(),4e3);try{let n=await fetch(`${Ja}${e}`,{signal:t.signal,cache:`no-store`});if(n.status===404)return{};if(!n.ok)throw Error(String(n.status));let r=await n.text();if(!r)return{};try{let e=JSON.parse(r);return typeof e==`string`&&(e=JSON.parse(e)),e??{}}catch{return{}}}finally{clearTimeout(n)}}function mo(e){let t=Za.map(e=>localStorage.getItem(e)),n=so(ro(Xa.game),e?.game),r=co(ro(Xa.progress),e?.progress),i=Storage.prototype.setItem;return n&&i.call(localStorage,Xa.game,JSON.stringify(n)),r&&i.call(localStorage,Xa.progress,JSON.stringify(r)),e?.teacher&&!localStorage.getItem(Xa.teacher)&&i.call(localStorage,Xa.teacher,e.teacher),Za.some((e,n)=>localStorage.getItem(e)!==t[n])}async function ho(e){eo(`saving`);try{let t={};try{t=await po(e)}catch{}mo(t);let n={game:ro(Xa.game),progress:ro(Xa.progress),teacher:localStorage.getItem(Xa.teacher),at:Date.now()},r=await fetch(`${Ja}${e}`,{method:`POST`,body:JSON.stringify(n)});if(!r.ok)throw Error(String(r.status));eo(`saved`)}catch{eo(`error`)}}var go;function _o(){let e=lo();e&&(eo(`saving`),window.clearTimeout(go),go=window.setTimeout(()=>void ho(e),1200))}async function vo(){fo();let e=lo();if(!e)return;eo(`saving`);try{mo(await po(e))}catch{}let t=Storage.prototype.setItem;Storage.prototype.setItem=function(e,n){t.call(this,e,n),this===localStorage&&Za.includes(e)&&_o()},ho(e),document.addEventListener(`visibilitychange`,async()=>{if(document.visibilityState===`visible`)try{mo(await po(e))?location.reload():eo(`saved`)}catch{}})}var yo={off:`☁️ Bağlı değil`,saving:`☁️ Kaydediliyor…`,saved:`☁️ Kaydedildi`,error:`☁️ İnternet yok, sonra kaydedilir`};function bo(){let[e,t]=(0,_.useState)(to()),[n,r]=(0,_.useState)(!1),[i,a]=(0,_.useState)(!1);(0,_.useEffect)(()=>no(t),[]);let o=uo();return(0,F.jsxs)(`div`,{style:{position:`fixed`,right:8,bottom:8,zIndex:50,fontSize:13,maxWidth:`92vw`},children:[n&&lo()&&(0,F.jsxs)(`div`,{style:{background:`#1b2030`,color:`#fff`,border:`1px solid #555`,borderRadius:10,padding:10,marginBottom:6},children:[(0,F.jsx)(`div`,{children:`📱 Telefonda bağlamak için bu linki telefonda bir kez aç:`}),(0,F.jsx)(`input`,{readOnly:!0,value:o??``,onFocus:e=>e.currentTarget.select(),style:{width:`100%`,marginTop:6}}),(0,F.jsx)(`button`,{style:{marginTop:6},onClick:()=>{navigator.clipboard?.writeText(o??``),a(!0)},children:i?`✅ Kopyalandı`:`📋 Linki kopyala`}),(0,F.jsx)(`div`,{style:{marginTop:6,opacity:.8},children:`Linki kimseyle paylaşma.`})]}),(0,F.jsx)(`button`,{onClick:()=>r(!n),style:{background:`#1b2030`,color:`#fff`,border:`1px solid #555`,borderRadius:999,padding:`6px 12px`},children:yo[e]})]})}vo().finally(()=>(0,Hn.createRoot)(document.getElementById(`root`)).render((0,F.jsx)(_.StrictMode,{children:(0,F.jsxs)(jn,{basename:`/ders-efe-2db216/`.replace(/\/$/,``)||`/`,children:[(0,F.jsx)(qa,{}),(0,F.jsx)(bo,{})]})})));