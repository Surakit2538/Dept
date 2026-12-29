const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/add-DJo1IYiC.js","assets/payfrom-CHTDTnTg.js","assets/itemsplit-Dw64F4Mi.js","assets/income-DBur_DxD.js","assets/ListPage-DUHPLYKo.js","assets/MePage-DyZYzUHd.js","assets/plan-DX9E22Jc.js","assets/cards-oNP8fAR0.js","assets/editbill-dxJ4uJdU.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const Gm="modulepreload",Km=function(n){return"/app/"+n},su={},N=function(e,t,r){let s=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");s=Promise.allSettled(t.map(l=>{if(l=Km(l),l in su)return;su[l]=!0;const d=l.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${f}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":Gm,d||(g.as="script"),g.crossOrigin="",g.href=l,c&&g.setAttribute("nonce",c),document.head.appendChild(g),d)return new Promise((m,b)=>{g.addEventListener("load",m),g.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(o){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=o,window.dispatchEvent(c),!c.defaultPrevented)throw o}return s.then(o=>{for(const c of o||[])c.status==="rejected"&&i(c.reason);return e().catch(i)})};var Oo,be,dd,Pn,iu,fd,pd,va,Hi,Ds,md,bc,Fa,Ua,co={},lo=[],Qm=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Lo=Array.isArray;function sn(n,e){for(var t in e)n[t]=e[t];return n}function wc(n){n&&n.parentNode&&n.parentNode.removeChild(n)}function Ym(n,e,t){var r,s,i,o={};for(i in e)i=="key"?r=e[i]:i=="ref"?s=e[i]:o[i]=e[i];if(arguments.length>2&&(o.children=arguments.length>3?Oo.call(arguments,2):t),typeof n=="function"&&n.defaultProps!=null)for(i in n.defaultProps)o[i]===void 0&&(o[i]=n.defaultProps[i]);return Gi(n,o,r,s,null)}function Gi(n,e,t,r,s){var i={type:n,props:e,key:t,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:s??++dd,__i:-1,__u:0};return s==null&&be.vnode!=null&&be.vnode(i),i}function K(n){return n.children}function Ki(n,e){this.props=n,this.context=e}function fr(n,e){if(e==null)return n.__?fr(n.__,n.__i+1):null;for(var t;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null)return t.__e;return typeof n.type=="function"?fr(n):null}function Xm(n){if(n.__P&&n.__d){var e=n.__v,t=e.__e,r=[],s=[],i=sn({},e);i.__v=e.__v+1,be.vnode&&be.vnode(i),Tc(n.__P,i,e,n.__n,n.__P.namespaceURI,32&e.__u?[t]:null,r,t??fr(e),!!(32&e.__u),s),i.__v=e.__v,i.__.__k[i.__i]=i,Ed(r,i,s),e.__e=e.__=null,i.__e!=t&&gd(i)}}function gd(n){if((n=n.__)!=null&&n.__c!=null)return n.__e=n.__c.base=null,n.__k.some(function(e){if(e!=null&&e.__e!=null)return n.__e=n.__c.base=e.__e}),gd(n)}function ou(n){(!n.__d&&(n.__d=!0)&&Pn.push(n)&&!uo.__r++||iu!=be.debounceRendering)&&((iu=be.debounceRendering)||fd)(uo)}function uo(){try{for(var n,e=1;Pn.length;)Pn.length>e&&Pn.sort(pd),n=Pn.shift(),e=Pn.length,Xm(n)}finally{Pn.length=uo.__r=0}}function _d(n,e,t,r,s,i,o,c,l,d,f){var g,m,b,k,M,A,x=r&&r.__k||lo,O=e.length;for(l=Jm(t,e,x,l,O),g=0;g<O;g++)(b=t.__k[g])!=null&&(m=b.__i!=-1&&x[b.__i]||co,b.__i=g,A=Tc(n,b,m,s,i,o,c,l,d,f),k=b.__e,b.ref&&m.ref!=b.ref&&(m.ref&&Ic(m.ref,null,b),f.push(b.ref,b.__c||k,b)),M==null&&k!=null&&(M=k),4&b.__u?(l=yd(b,l,n),m.__e&&(m.__e=null)):typeof b.type=="function"&&A!==void 0?l=A:k&&(l=k.nextSibling),b.__u&=-7);return t.__e=M,l}function Jm(n,e,t,r,s){var i,o,c,l,d,f=t.length,g=f,m=0;for(n.__k=new Array(s),i=0;i<s;i++)(o=e[i])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o=="string"||typeof o=="number"||typeof o=="bigint"||o.constructor==String?o=n.__k[i]=Gi(null,o,null,null,null):Lo(o)?o=n.__k[i]=Gi(K,{children:o},null,null,null):o.constructor===void 0&&o.__b>0?o=n.__k[i]=Gi(o.type,o.props,o.key,o.ref?o.ref:null,o.__v):n.__k[i]=o,l=i+m,o.__=n,o.__b=n.__b+1,c=null,(d=o.__i=Zm(o,t,l,g))!=-1&&(g--,(c=t[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(s>f?m--:s<f&&m++),typeof o.type!="function"&&(o.__u|=4)):d!=l&&(d==l-1?m--:d==l+1?m++:(d>l?m--:m++,o.__u|=4))):n.__k[i]=null;if(g)for(i=0;i<f;i++)(c=t[i])!=null&&!(2&c.__u)&&(c.__e==r&&(r=fr(c)),wd(c,c));return r}function yd(n,e,t){var r,s;if(typeof n.type=="function"){for(r=n.__k,s=0;r&&s<r.length;s++)r[s]&&(r[s].__=n,e=yd(r[s],e,t));return e}n.__e!=e&&(e&&n.type&&!e.parentNode&&(e=fr(n)),e=t.insertBefore(n.__e,e||null));do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function Zm(n,e,t,r){var s,i,o,c=n.key,l=n.type,d=e[t],f=d!=null&&(2&d.__u)==0;if(d===null&&c==null||f&&c==d.key&&l==d.type)return t;if(r>(f?1:0)){for(s=t-1,i=t+1;s>=0||i<e.length;)if((d=e[o=s>=0?s--:i++])!=null&&!(2&d.__u)&&c==d.key&&l==d.type)return o}return-1}function au(n,e,t){e[0]=="-"?n.setProperty(e,t??""):n[e]=t==null?"":typeof t!="number"||Qm.test(e)?t:t+"px"}function Oi(n,e,t,r,s){var i,o;e:if(e=="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof r=="string"&&(n.style.cssText=r=""),r)for(e in r)t&&e in t||au(n.style,e,"");if(t)for(e in t)r&&t[e]==r[e]||au(n.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")i=e!=(e=e.replace(md,"$1")),o=e.toLowerCase(),e=o in n||e=="onFocusOut"||e=="onFocusIn"?o.slice(2):e.slice(2),n.l||(n.l={}),n.l[e+i]=t,t?r?t[Ds]=r[Ds]:(t[Ds]=bc,n.addEventListener(e,i?Ua:Fa,i)):n.removeEventListener(e,i?Ua:Fa,i);else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in n)try{n[e]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&e[4]!="-"?n.removeAttribute(e):n.setAttribute(e,e=="popover"&&t==1?"":t))}}function cu(n){return function(e){if(this.l){var t=this.l[e.type+n];if(e[Hi]==null)e[Hi]=bc++;else if(e[Hi]<t[Ds])return;return t(be.event?be.event(e):e)}}}function Tc(n,e,t,r,s,i,o,c,l,d){var f,g,m,b,k,M,A,x,O,B,W,X,G,S,v,w,I=e.type;if(e.constructor!==void 0)return null;128&t.__u&&(l=!!(32&t.__u),i=[c=e.__e=t.__e]),(f=be.__b)&&f(e);e:if(typeof I=="function"){g=o.length;try{if(O=e.props,B=I.prototype&&I.prototype.render,W=(f=I.contextType)&&r[f.__c],X=f?W?W.props.value:f.__:r,t.__c?x=(m=e.__c=t.__c).__=m.__E:(B?e.__c=m=new I(O,X):(e.__c=m=new Ki(O,X),m.constructor=I,m.render=tg),W&&W.sub(m),m.state||(m.state={}),m.__n=r,b=m.__d=!0,m.__h=[],m._sb=[]),B&&m.__s==null&&(m.__s=m.state),B&&I.getDerivedStateFromProps!=null&&(m.__s==m.state&&(m.__s=sn({},m.__s)),sn(m.__s,I.getDerivedStateFromProps(O,m.__s))),k=m.props,M=m.state,m.__v=e,b)B&&I.getDerivedStateFromProps==null&&m.componentWillMount!=null&&m.componentWillMount(),B&&m.componentDidMount!=null&&m.__h.push(m.componentDidMount);else{if(B&&I.getDerivedStateFromProps==null&&O!==k&&m.componentWillReceiveProps!=null&&m.componentWillReceiveProps(O,X),e.__v==t.__v||!m.__e&&m.shouldComponentUpdate!=null&&m.shouldComponentUpdate(O,m.__s,X)===!1){e.__v!=t.__v&&(m.props=O,m.state=m.__s,m.__d=!1),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(T){T&&(T.__=e)}),lo.push.apply(m.__h,m._sb),m._sb=[],m.__h.length&&o.push(m),c=fr(t);break e}m.componentWillUpdate!=null&&m.componentWillUpdate(O,m.__s,X),B&&m.componentDidUpdate!=null&&m.__h.push(function(){m.componentDidUpdate(k,M,A)})}if(m.context=X,m.props=O,m.__P=n,m.__e=!1,G=be.__r,S=0,B)m.state=m.__s,m.__d=!1,G&&G(e),f=m.render(m.props,m.state,m.context),lo.push.apply(m.__h,m._sb),m._sb=[];else do m.__d=!1,G&&G(e),f=m.render(m.props,m.state,m.context),m.state=m.__s;while(m.__d&&++S<25);m.state=m.__s,m.getChildContext!=null&&(r=sn(sn({},r),m.getChildContext())),B&&!b&&m.getSnapshotBeforeUpdate!=null&&(A=m.getSnapshotBeforeUpdate(k,M)),v=f!=null&&f.type===K&&f.key==null?bd(f.props.children):f,c=_d(n,Lo(v)?v:[v],e,t,r,s,i,o,c,l,d),m.base=e.__e,e.__u&=-161,m.__h.length&&o.push(m),x&&(m.__E=m.__=null)}catch(T){if(o.length=g,e.__v=null,l||i!=null){if(T.then){for(e.__u|=l?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),e.__e=c}else if(i!=null)for(w=i.length;w--;)wc(i[w])}else e.__e=t.__e;e.__k==null&&(e.__k=t.__k||[]),T.then||vd(e),be.__e(T,e,t)}}else i==null&&e.__v==t.__v?(e.__k=t.__k,e.__e=t.__e):c=e.__e=eg(t.__e,e,t,r,s,i,o,l,d);return(f=be.diffed)&&f(e),128&e.__u?void 0:c}function vd(n){n&&(n.__c&&(n.__c.__e=!0),n.__k&&n.__k.some(vd))}function Ed(n,e,t){for(var r=0;r<t.length;r++)Ic(t[r],t[++r],t[++r]);be.__c&&be.__c(e,n),n.some(function(s){try{n=s.__h,s.__h=[],n.some(function(i){i.call(s)})}catch(i){be.__e(i,s.__v)}})}function bd(n){return typeof n!="object"||n==null||n.__b>0?n:Lo(n)?n.map(bd):n.constructor!==void 0?null:sn({},n)}function eg(n,e,t,r,s,i,o,c,l){var d,f,g,m,b,k,M,A=t.props||co,x=e.props,O=e.type;if(O=="svg"?s="http://www.w3.org/2000/svg":O=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((b=i[d])&&"setAttribute"in b==!!O&&(O?b.localName==O:b.nodeType==3)){n=b,i[d]=null;break}}if(n==null){if(O==null)return document.createTextNode(x);n=document.createElementNS(s,O,x.is&&x),c&&(be.__m&&be.__m(e,i),c=!1),i=null}if(O==null)A===x||c&&n.data==x||(n.data=x);else{if(i=O=="textarea"&&x.defaultValue!=null?null:i&&Oo.call(n.childNodes),!c&&i!=null)for(A={},d=0;d<n.attributes.length;d++)A[(b=n.attributes[d]).name]=b.value;for(d in A)b=A[d],d=="dangerouslySetInnerHTML"?g=b:d=="children"||d in x||d=="value"&&"defaultValue"in x||d=="checked"&&"defaultChecked"in x||Oi(n,d,null,b,s);for(d in x)b=x[d],d=="children"?m=b:d=="dangerouslySetInnerHTML"?f=b:d=="value"?k=b:d=="checked"?M=b:c&&typeof b!="function"||A[d]===b||Oi(n,d,b,A[d],s);if(f)c||g&&(f.__html==g.__html||f.__html==n.innerHTML)||(n.innerHTML=f.__html),e.__k=[];else if(g&&(n.innerHTML=""),_d(e.type=="template"?n.content:n,Lo(m)?m:[m],e,t,r,O=="foreignObject"?"http://www.w3.org/1999/xhtml":s,i,o,i?i[0]:t.__k&&fr(t,0),c,l),i!=null)for(d=i.length;d--;)wc(i[d]);c&&O!="textarea"||(d="value",O=="progress"&&k==null?n.removeAttribute("value"):k!=null&&(k!==n[d]||O=="progress"&&!k||O=="option"&&k!=A[d])&&Oi(n,d,k,A[d],s),d="checked",M!=null&&M!=n[d]&&Oi(n,d,M,A[d],s))}return n}function Ic(n,e,t){try{if(typeof n=="function"){var r=typeof n.__u=="function";r&&n.__u(),r&&e==null||(n.__u=n(e))}else n.current=e}catch(s){be.__e(s,t)}}function wd(n,e,t){var r,s;if(be.unmount&&be.unmount(n),(r=n.ref)&&(r.current&&r.current!=n.__e||Ic(r,null,e)),(r=n.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(i){be.__e(i,e)}r.base=r.__P=r.__n=null}if(r=n.__k)for(s=0;s<r.length;s++)r[s]&&wd(r[s],e,t||typeof n.type!="function");t||wc(n.__e),n.__c=n.__=n.__e=void 0}function tg(n,e,t){return this.constructor(n,t)}function ng(n,e,t){var r,s,i,o;e==document&&(e=document.documentElement),be.__&&be.__(n,e),s=(r=!1)?null:e.__k,i=[],o=[],Tc(e,n=e.__k=Ym(K,null,[n]),s||co,co,e.namespaceURI,s?null:e.firstChild?Oo.call(e.childNodes):null,i,s?s.__e:e.firstChild,r,o),Ed(i,n,o),n.props.children=null}Oo=lo.slice,be={__e:function(n,e,t,r){for(var s,i,o;e=e.__;)if((s=e.__c)&&!s.__)try{if((i=s.constructor)&&i.getDerivedStateFromError!=null&&(s.setState(i.getDerivedStateFromError(n)),o=s.__d),s.componentDidCatch!=null&&(s.componentDidCatch(n,r||{}),o=s.__d),o)return s.__E=s}catch(c){n=c}throw n}},dd=0,Ki.prototype.setState=function(n,e){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=sn({},this.state),typeof n=="function"&&(n=n(sn({},t),this.props)),n&&sn(t,n),n!=null&&this.__v&&(e&&this._sb.push(e),ou(this))},Ki.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),ou(this))},Ki.prototype.render=K,Pn=[],fd=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,pd=function(n,e){return n.__v.__b-e.__v.__b},uo.__r=0,va=Math.random().toString(8),Hi="__d"+va,Ds="__a"+va,md=/(PointerCapture)$|Capture$/i,bc=0,Fa=cu(!1),Ua=cu(!0);var rg=0;function u(n,e,t,r,s,i){e||(e={});var o,c,l=e;if("ref"in l)for(c in l={},e)c=="ref"?o=e[c]:l[c]=e[c];var d={type:n,props:l,key:t,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--rg,__i:-1,__u:0,__source:s,__self:i};if(typeof n=="function"&&(o=n.defaultProps))for(c in o)l[c]===void 0&&(l[c]=o[c]);return be.vnode&&be.vnode(d),d}var Fs,Oe,Ea,lu,ho=0,Td=[],$e=be,uu=$e.__b,hu=$e.__r,du=$e.diffed,fu=$e.__c,pu=$e.unmount,mu=$e.__;function Ac(n,e){$e.__h&&$e.__h(Oe,n,ho||e),ho=0;var t=Oe.__H||(Oe.__H={__:[],__h:[]});return n>=t.__.length&&t.__.push({}),t.__[n]}function ie(n){return ho=1,sg(Ad,n)}function sg(n,e,t){var r=Ac(Fs++,2);if(r.t=n,!r.__c&&(r.__=[Ad(void 0,e),function(c){var l=r.__N?r.__N[0]:r.__[0],d=r.t(l,c);l!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=Oe,!Oe.__f)){var s=function(c,l,d){if(!r.__c.__H)return!0;var f=!1,g=r.__c.props!==c;if(r.__c.__H.__.some(function(b){if(b.__N){f=!0;var k=b.__[0];b.__=b.__N,b.__N=void 0,k!==b.__[0]&&(g=!0)}}),i){var m=i.call(this,c,l,d);return f?m||g:m}return!f||g};Oe.__f=!0;var i=Oe.shouldComponentUpdate,o=Oe.componentWillUpdate;Oe.componentWillUpdate=function(c,l,d){if(this.__e){var f=i;i=void 0,s(c,l,d),i=f}o&&o.call(this,c,l,d)},Oe.shouldComponentUpdate=s}return r.__N||r.__}function _e(n,e){var t=Ac(Fs++,3);!$e.__s&&Id(t.__H,e)&&(t.__=n,t.u=e,Oe.__H.__h.push(t))}function Ms(n){return ho=5,Ge(function(){return{current:n}},[])}function Ge(n,e){var t=Ac(Fs++,7);return Id(t.__H,e)&&(t.__=n(),t.__H=e,t.__h=n),t.__}function ig(){for(var n;n=Td.shift();){var e=n.__H;if(n.__P&&e)try{e.__h.some(Qi),e.__h.some(Ba),e.__h=[]}catch(t){e.__h=[],$e.__e(t,n.__v)}}}$e.__b=function(n){Oe=null,uu&&uu(n)},$e.__=function(n,e){n&&e.__k&&e.__k.__m&&(n.__m=e.__k.__m),mu&&mu(n,e)},$e.__r=function(n){hu&&hu(n),Fs=0;var e=(Oe=n.__c).__H;e&&(Ea===Oe?(e.__h=[],Oe.__h=[],e.__.some(function(t){t.__N&&(t.__=t.__N),t.u=t.__N=void 0})):(e.__h.some(Qi),e.__h.some(Ba),e.__h=[],Fs=0)),Ea=Oe},$e.diffed=function(n){du&&du(n);var e=n.__c;e&&e.__H&&(e.__H.__h.length&&(Td.push(e)!==1&&lu===$e.requestAnimationFrame||((lu=$e.requestAnimationFrame)||og)(ig)),e.__H.__.some(function(t){t.u&&(t.__H=t.u,t.u=void 0)})),Ea=Oe=null},$e.__c=function(n,e){e.some(function(t){try{t.__h.some(Qi),t.__h=t.__h.filter(function(r){return!r.__||Ba(r)})}catch(r){e.some(function(s){s.__h&&(s.__h=[])}),e=[],$e.__e(r,t.__v)}}),fu&&fu(n,e)},$e.unmount=function(n){pu&&pu(n);var e,t=n.__c;t&&t.__H&&(t.__H.__.some(function(r){try{Qi(r)}catch(s){e=s}}),t.__H=void 0,e&&$e.__e(e,t.__v))};var gu=typeof requestAnimationFrame=="function";function og(n){var e,t=function(){clearTimeout(r),gu&&cancelAnimationFrame(e),setTimeout(n)},r=setTimeout(t,35);gu&&(e=requestAnimationFrame(t))}function Qi(n){var e=Oe,t=n.__c;typeof t=="function"&&(n.__c=void 0,t()),Oe=e}function Ba(n){var e=Oe;n.__c=n.__(),Oe=e}function Id(n,e){return!n||n.length!==e.length||e.some(function(t,r){return t!==n[r]})}function Ad(n,e){return typeof e=="function"?e(n):e}const Sd={netflix:"E50914",spotify:"1DB954",youtube:"FF0000",grab:"00B14F",shopee:"EE4D2D",line:"00C300",starbucks:"006241",mcdonalds:"FBC817",kfc:"F40027",apple:"000000",applemusic:"FA243C",google:"4285F4",googlecloud:"4285F4",openai:"412991",anthropic:"191919",shell:"FFD500",foodpanda:"D70F64",airbnb:"FF5A5F",icloud:"3693F3",amazon:"FF9900",hbo:"000000",tiktok:"000000",instagram:"E4405F",facebook:"0866FF",whatsapp:"25D366",telegram:"26A5E4",discord:"5865F2",twitch:"9146FF",steam:"000000",playstation:"003791",nintendoswitch:"E60012",roblox:"000000",uber:"000000",airasia:"FF0000",expedia:"191E3B",tripadvisor:"34E0A1",ikea:"0058A3",uniqlo:"FF0000",handm:"E50010",zara:"000000",nike:"111111",adidas:"000000",samsung:"1428A0",adobe:"FF0000",dropbox:"0061FF",github:"181717",canva:"00C4CC",notion:"000000",figma:"F24E1E",zoom:"0B5CFF",slack:"4A154B",paypal:"003087",aliexpress:"FF4747",googledrive:"4285F4",googleplay:"414141",soundcloud:"FF5500",tidal:"000000",linkedin:"0A66C2",patreon:"000000",youtubemusic:"FF0000",toyota:"EB0A1E",honda:"E40521",mazda:"101010",nissan:"C3002F",mitsubishi:"E60012",bmw:"0066B1",mercedes:"242424",tesla:"CC0000",suzuki:"E30613",burgerking:"D62300",tripdotcom:"287DFA",epicgames:"313131",duolingo:"58CC02",udemy:"A435F0",coursera:"0056D2",visa:"1A1F71",mastercard:"EB001B",americanexpress:"2E77BC",wise:"9FE870",ubereats:"06C167",perplexity:"1FB8CD",googlegemini:"8E75B2",xiaomi:"FF6900",huawei:"FF0000",oppo:"2D683D",applepay:"000000",googlepay:"4285F4",x:"000000",pinterest:"BD081C",snapchat:"FFFC00",messenger:"00B2FF",nordvpn:"4687FF",expressvpn:"DA3940",primevideo:"1F2E3E",hotelsdotcom:"EF3346",boots:"05054B",jcb:"0B4EA2"},ag=n=>{const e=parseInt(n.slice(1),16);return .299*(e>>16&255)+.587*(e>>8&255)+.114*(e&255)>170},Sc=n=>ag(n)?"#111111":"#ffffff",F=(n,e,t,r={})=>{const s=r.bg||"#"+Sd[t];return{key:n,re:e,si:t,bg:s,fg:r.fg||Sc(s),...r}},ws=(n,e,t)=>F(n,e,t,{bg:"#ffffff",fg:"#"+Sd[t],ring:!0}),Pe=(n,e,t,r={})=>({key:n,re:e,bg:t,fg:r.fg||Sc(t),...r}),Je=(n,e,t,r,s={})=>({key:n,re:e,text:t,bg:r,fg:s.fg||Sc(r),...s}),cg=[Je("aia",/\baia\b|เอไอเอ/,"AIA","#d31145"),Je("axa",/\baxa\b|แอกซ่า/,"AXA","#00008f"),Je("fwd",/\bfwd\b|เอฟดับบลิวดี/,"FWD","#183028",{fg:"#ee7623"}),Je("allianz",/allianz|อลิอันซ์/,"Allianz","#003781"),Je("prudential",/prudential|พรูเด็นเชียล/,"PRU","#ed1b2e"),Je("muangthailife",/muang ?thai ?life|เมืองไทยประกันชีวิต/,"MTL","#388fca"),Je("thailife",/thai ?life|ไทยประกันชีวิต/,"TLI","#007ac1"),Je("bangkoklife",/bangkok ?life|กรุงเทพประกันชีวิต/,"BLA","#003394"),Je("generali",/generali|เจนเนอราลี่/,"Generali","#c1210d"),Je("manulife",/manulife|แมนูไลฟ์/,"Manulife","#00a758"),Je("dhipaya",/dhipaya|ทิพยประกัน/,"ทิพย","#ec2227"),Je("viriyah",/viriyah|วิริยะ/,"วิริยะ","#0134a2",{fg:"#fcaf17"}),Je("msig",/\bmsig\b/,"MSIG","#e11f27"),Je("bki",/bangkok ?insurance|กรุงเทพประกันภัย|\bbki\b/,"BKI","#05048c"),Je("roojai",/roojai|รู้ใจ/,"รู้ใจ","#003b71",{fg:"#ff5011"}),Je("chubb",/chubb|ชับบ์/,"CHUBB","#000000"),Je("sompo",/sompo|ซมโปะ/,"SOMPO","#e10032"),Pe("coway",/coway|โคเวย์/,"#00a8e1",{icon:"water"}),Pe("foodland",/foodland|ฟู้ดแลนด์/,"#fc0001",{icon:"bag"}),Pe("tops",/\btops\b|ท็อปส์/,"#ff3d1c",{icon:"bag"}),Pe("central",/central|เซ็นทรัล/,"#f50a3c",{icon:"bag"}),Pe("mk",/\bmk\b|เอ็มเค/,"#ec1c24",{icon:"food"}),Pe("swensens",/swensen|สเวนเซ่น/,"#e10e18",{icon:"cake"}),Pe("watsons",/watsons|วัตสัน/,"#009aa9",{icon:"beauty"}),Pe("powerbuy",/power ?buy|เพาเวอร์บาย/,"#5f3281",{icon:"laptop"}),Pe("bts",/\bbts\b|บีทีเอส/,"#c81518",{icon:"train"}),Pe("mrt",/\bmrt\b|เอ็มอาร์ที/,"#045091",{icon:"train"}),Pe("bangchak",/bangchak|บางจาก/,"#37b34a",{icon:"fuel"}),F("applepay",/apple ?pay/,"applepay"),F("googlepay",/google ?pay|g ?pay/,"googlepay",{bg:"#ffffff",fg:"#4285f4",ring:!0}),F("gemini",/gemini|เจมิไน/,"googlegemini"),F("primevideo",/prime ?video/,"primevideo"),F("ubereats",/uber ?eats/,"ubereats"),F("burgerking",/burger ?king|เบอร์เกอร์ ?คิง/,"burgerking"),F("tripdotcom",/trip\.com|ทริปดอทคอม/,"tripdotcom"),F("hotelsdotcom",/hotels\.com/,"hotelsdotcom"),F("epicgames",/epic ?games/,"epicgames"),F("duolingo",/duolingo/,"duolingo"),F("udemy",/udemy/,"udemy"),F("coursera",/coursera/,"coursera"),F("visa",/\bvisa\b|วีซ่า/,"visa"),F("mastercard",/master ?card|มาสเตอร์การ์ด/,"mastercard",{bg:"#ffffff",fg:"#eb001b",ring:!0}),F("amex",/american ?express|\bamex\b/,"americanexpress"),F("jcb",/\bjcb\b/,"jcb"),F("wise",/\bwise\b/,"wise"),F("perplexity",/perplexity/,"perplexity"),F("xiaomi",/xiaomi|เสียวหมี่/,"xiaomi"),F("huawei",/huawei|หัวเว่ย/,"huawei"),F("oppo",/\boppo\b/,"oppo"),F("x",/\bx\.com|twitter|ทวิตเตอร์/,"x"),F("pinterest",/pinterest/,"pinterest"),F("snapchat",/snapchat/,"snapchat"),F("messenger",/messenger/,"messenger"),F("nordvpn",/nordvpn/,"nordvpn"),F("expressvpn",/expressvpn/,"expressvpn"),F("boots",/\bboots\b|บู๊ทส์/,"boots"),F("netflix",/netflix|เน็ตฟลิกซ์/,"netflix",{bg:"#000000",fg:"#e50914"}),F("youtubemusic",/youtube ?music|ยูทูบ ?มิวสิค/,"youtubemusic"),ws("youtube",/youtube|ยูทูบ/,"youtube"),F("spotify",/spotify|สปอติฟาย/,"spotify",{bg:"#191414",fg:"#1ed760"}),Pe("disney",/disney|ดิสนีย์/,"#113ccf"),F("hbo",/\bhbo\b/,"hbo"),F("applemusic",/apple ?music/,"applemusic"),F("icloud",/icloud/,"icloud"),F("apple",/apple|itunes/,"apple"),ws("googlecloud",/google ?cloud/,"googlecloud"),ws("googledrive",/google ?(drive|one)/,"googledrive"),ws("googleplay",/google ?play/,"googleplay"),ws("google",/google|กูเกิล/,"google"),F("chatgpt",/chatgpt|openai/,"openai",{bg:"#10a37f",fg:"#ffffff"}),F("claude",/claude/,"claude",{bg:"#d97757",fg:"#ffffff"}),F("anthropic",/anthropic/,"anthropic",{bg:"#d97757",fg:"#ffffff"}),Pe("lineman",/line ?man|ไลน์แมน|lpth\*pf|\blm_/,"#06c755"),F("line",/\bline\b|ไลน์/,"line",{bg:"#06c755",fg:"#ffffff"}),F("grab",/\bgrab|แกร็บ/,"grab"),F("uber",/\buber\b/,"uber"),F("foodpanda",/foodpanda|ฟู้ดแพนด้า/,"foodpanda"),Pe("seven",/7-?11|7-eleven|seven ?eleven|เซเว่น/,"#00a650"),Pe("cafeamazon",/caf[eé] ?amazon|คาเฟ่ ?อเมซอน|อเมซอน/,"#00693c"),F("amazon",/\bamazon\b/,"amazon",{bg:"#232f3e",fg:"#ff9900"}),F("starbucks",/starbucks|สตาร์บัค/,"starbucks",{round:!0}),F("shopee",/shopee|ช้อปปี้/,"shopee"),Pe("lazada",/lazada|ลาซาด้า/,"#0f146d"),F("aliexpress",/aliexpress|อาลีเอ็กซ์/,"aliexpress"),F("mcdonald",/mcdonald|แมคโดนัลด์|แมค ?ดี/,"mcdonalds",{bg:"#da291c",fg:"#ffc72c"}),F("kfc",/\bkfc|เคเอฟซี/,"kfc"),Pe("ais",/\bais\b|เอไอเอส/,"#8dc63f"),Pe("true",/\btrue\b|ทรูมูฟ|ทรูออนไลน์/,"#ee2e24"),Pe("3bb",/3bb/,"#0055a5"),Pe("ptt",/\bptt\b|ปตท/,"#00439c"),F("shell",/\bshell\b|เชลล์/,"shell",{bg:"#ffd500",fg:"#dd1d21"}),Pe("lotus",/lotus|โลตัส/,"#00a651"),Pe("bigc",/big ?c\b|บิ๊กซี/,"#ed1c24"),Pe("makro",/makro|แม็คโคร|แมคโคร/,"#003d8f"),F("airasia",/airasia|แอร์เอเชีย/,"airasia"),F("airbnb",/airbnb/,"airbnb"),F("expedia",/expedia/,"expedia"),F("tripadvisor",/tripadvisor/,"tripadvisor"),F("tiktok",/tiktok|ติ๊กต็อก/,"tiktok"),F("instagram",/instagram/,"instagram"),F("facebook",/facebook|เฟซบุ๊ก/,"facebook"),F("whatsapp",/whatsapp/,"whatsapp"),F("telegram",/telegram/,"telegram"),F("discord",/discord/,"discord"),F("twitch",/twitch/,"twitch"),F("steam",/steam|สตีม/,"steam"),F("playstation",/playstation|เพลย์สเตชัน|\bpsn\b/,"playstation"),F("nintendo",/nintendo|นินเทนโด/,"nintendoswitch"),F("roblox",/roblox/,"roblox"),F("soundcloud",/soundcloud/,"soundcloud"),F("tidal",/\btidal\b/,"tidal"),F("linkedin",/linkedin/,"linkedin"),F("patreon",/patreon/,"patreon"),F("paypal",/paypal/,"paypal"),F("github",/github/,"github"),F("adobe",/adobe/,"adobe"),F("dropbox",/dropbox/,"dropbox"),F("canva",/canva/,"canva"),F("notion",/notion/,"notion"),F("figma",/figma/,"figma"),F("zoom",/\bzoom\b/,"zoom"),F("slack",/\bslack\b/,"slack"),F("samsung",/samsung|ซัมซุง/,"samsung"),F("ikea",/ikea|อิเกีย/,"ikea"),F("uniqlo",/uniqlo|ยูนิโคล่/,"uniqlo"),F("handm",/h&m/,"handm"),F("zara",/\bzara\b/,"zara"),F("nike",/\bnike\b|ไนกี้/,"nike"),F("adidas",/adidas|อาดิดาส/,"adidas"),F("toyota",/toyota|โตโยต้า|โตโยตา/,"toyota"),F("honda",/honda|ฮอนด้า|civic|ซีวิค/,"honda"),F("mazda",/mazda|มาสด้า/,"mazda"),F("nissan",/nissan|นิสสัน/,"nissan"),F("mitsubishi",/mitsubishi|มิตซู/,"mitsubishi"),F("bmw",/\bbmw\b/,"bmw"),F("mercedes",/mercedes|benz|เบนซ์/,"mercedes"),F("tesla",/tesla|เทสล่า/,"tesla"),F("suzuki",/suzuki|ซูซูกิ/,"suzuki")];function lg(n){const e=String(n||"").toLowerCase();return e.trim()&&cg.find(t=>t.re.test(e))||null}const xo=[{key:"food",label:"อาหาร",fa:"fa-utensils",icon:"food",group:"food"},{key:"drink",label:"กาแฟ/เครื่องดื่ม",fa:"fa-mug-hot",icon:"coffee",group:"food"},{key:"snack",label:"ขนม/เบเกอรี่",fa:"fa-cookie",icon:"cake",group:"food"},{key:"fresh",label:"ของสด/ตลาด",fa:"fa-carrot",icon:"leaf",group:"food"},{key:"delivery",label:"เดลิเวอรี่",fa:"fa-box",icon:"box",group:"food"},{key:"party",label:"เหล้า/ปาร์ตี้",fa:"fa-wine-glass",icon:"glass",group:"food"},{key:"bills",label:"ค่าไฟ/บิล",fa:"fa-bolt",icon:"bolt",group:"bills"},{key:"water",label:"ค่าน้ำ",fa:"fa-droplet",icon:"water",group:"bills"},{key:"net",label:"เน็ต/WiFi",fa:"fa-wifi",icon:"wifi",group:"bills"},{key:"phone",label:"มือถือ",fa:"fa-mobile-screen",icon:"mobile",group:"bills"},{key:"rent",label:"ที่พัก/ค่าห้อง",fa:"fa-house",icon:"key",group:"bills"},{key:"condo",label:"ค่าส่วนกลาง",fa:"fa-building",icon:"building",group:"bills"},{key:"insure",label:"ประกัน",fa:"fa-shield",icon:"shieldok",group:"bills"},{key:"tax",label:"ภาษี/ค่าธรรมเนียม",fa:"fa-file-invoice-dollar",icon:"taxdoc",group:"bills"},{key:"app",label:"แอป/สมาชิก",fa:"fa-table-cells",icon:"apps",group:"bills"},{key:"goods",label:"ของใช้/ซุปเปอร์",fa:"fa-cart-shopping",icon:"bag",group:"goods"},{key:"clothes",label:"เสื้อผ้า",fa:"fa-shirt",icon:"shirt",group:"goods"},{key:"beauty",label:"ความงาม",fa:"fa-spray-can",icon:"beauty",group:"goods"},{key:"gadget",label:"ไอที/อุปกรณ์",fa:"fa-laptop",icon:"laptop",group:"goods"},{key:"home",label:"ของแต่งบ้าน",fa:"fa-couch",icon:"sofa",group:"goods"},{key:"health",label:"ยา/สุขภาพ",fa:"fa-pills",icon:"pill",group:"goods"},{key:"doctor",label:"หมอ/โรงพยาบาล",fa:"fa-hospital",icon:"cross",group:"goods"},{key:"pet",label:"สัตว์เลี้ยง",fa:"fa-paw",icon:"paw",group:"goods"},{key:"gift",label:"ของขวัญ",fa:"fa-gift",icon:"gift",group:"goods"},{key:"kid",label:"ลูก/เด็ก",fa:"fa-baby",icon:"baby",group:"goods"},{key:"travel",label:"รถ/ผ่อนรถ",fa:"fa-car",icon:"car",group:"travel"},{key:"fuel",label:"น้ำมัน/ชาร์จรถ",fa:"fa-gas-pump",icon:"fuel",group:"travel"},{key:"transit",label:"รถไฟฟ้า/รถเมล์",fa:"fa-train-subway",icon:"train",group:"travel"},{key:"ride",label:"วิน/แท็กซี่",fa:"fa-motorcycle",icon:"moto",group:"travel"},{key:"parking",label:"ทางด่วน/ที่จอด",fa:"fa-square-parking",icon:"parking",group:"travel"},{key:"carcare",label:"ล้าง/ซ่อมรถ",fa:"fa-wrench",icon:"wrench",group:"travel"},{key:"trip",label:"เที่ยว",fa:"fa-plane",icon:"plane",group:"travel"},{key:"fun",label:"หนัง/สตรีม",fa:"fa-film",icon:"film",group:"fun"},{key:"game",label:"เกม",fa:"fa-gamepad",icon:"game",group:"fun"},{key:"sport",label:"กีฬา/ฟิตเนส",fa:"fa-dumbbell",icon:"dumbbell",group:"fun"},{key:"event",label:"คอนเสิร์ต/งาน",fa:"fa-ticket",icon:"ticket",group:"fun"},{key:"merit",label:"ทำบุญ/บริจาค",fa:"fa-hands-praying",icon:"lotus",group:"other"},{key:"edu",label:"การศึกษา",fa:"fa-graduation-cap",icon:"grad",group:"other"},{key:"transfer",label:"โอน/เติมเงิน",fa:"fa-money-bill-transfer",icon:"swap",group:"other"},{key:"other",label:"อื่นๆ",fa:"fa-money-bill",icon:"dots",group:"other"}];Object.fromEntries(xo.map(n=>[n.key,n.fa]));const ug=[["delivery",["grab food","grabfood","lineman","line man","foodpanda","robinhood","shopeefood","เดลิเวอรี่","ส่งอาหาร"]],["insure",["ประกัน","เบี้ย","aia","axa","fwd","allianz","prudential","generali","manulife","msig","chubb","sompo","roojai","รู้ใจ","ทิพย","วิริยะ"]],["tax",["ภาษี","สรรพากร","revenue","ค่าธรรมเนียม","ค่าปรับ"]],["condo",["ค่าส่วนกลาง","นิติบุคคล"]],["trip",["เที่ยว","โรงแรม","ที่พักรีสอร์ท","เครื่องบิน","ตั๋วเครื่องบิน","airbnb","agoda","ทริป","airasia","trip.com","booking"]],["rent",["ค่าเช่า","ค่าห้อง","ค่าหอ","คอนโด"]],["party",["เหล้า","เบียร์","ไวน์","ปาร์ตี้","ผับ"]],["drink",["กาแฟ","ชานม","ชาไข่มุก","คาเฟ่","เครื่องดื่ม","น้ำผลไม้","starbucks","amazon","coffee"]],["snack",["ขนม","เค้ก","เบเกอรี่","ขนมปัง","ไอติม","ไอศกรีม","โดนัท","ครัวซอง","swensen","after you"]],["fresh",["ผักสด","ผลไม้","ตลาดสด","ของสด","ผัก "]],["pet",["แมว","หมา","สุนัข","สัตว์"]],["water",["ค่าน้ำ","ประปา","coway"]],["net",["ค่าเน็ต","อินเทอร์เน็ต","internet","เน็ตบ้าน","wifi","3bb","fiber","ไฟเบอร์"]],["phone",["ค่าโทร","ค่ามือถือ","โทรศัพท์","dtac","ais","truemove","เติมเงินมือถือ"]],["app",["netflix","spotify","youtube","disney","subscription","claude","chatgpt","openai","icloud","adobe","canva","hbo","prime video","google one","apple music","notion","gemini","perplexity","ค่าบริการ"]],["bills",["ค่าไฟ","การไฟฟ้า","เน็ต","ค่าเช่ารายเดือน","google cloud"]],["delivery",["grab"]],["food",["ข้าว","กิน","อาหาร","ก๋วยเตี๋ยว","หมูกระทะ","ชาบู","สุกี้","บุฟเฟ","ส้มตำ","ไก่","หมู","เนื้อ","ปิ้งย่าง","ผัด","ต้ม","แกง","กะเพรา","กระเพรา","ไข่เจียว","ลูกชิ้น","บะหมี่","สเต๊ะ","สลัด","salad","บอนชอน","bonchon","kfc","mcdonald","burger","pizza","ร้านอาหาร"]],["fuel",["น้ำมัน","ปตท","ptt","shell","บางจาก","bangchak","esso","caltex","ชาร์จรถ"]],["transit",["bts","mrt","รถไฟฟ้า","รถเมล์","รถไฟ","airport link"]],["ride",["แท็กซี่","taxi","วินมอเตอร์ไซค์","มอเตอร์ไซค์รับจ้าง","bolt"]],["parking",["ทางด่วน","ที่จอดรถ","จอดรถ","easy pass","m-flow"]],["carcare",["ล้างรถ","ซ่อมรถ","เปลี่ยนยาง","เช็คระยะ","อะไหล่"]],["travel",["รถ","แท็กซี่","ค่าเดินทาง","ตั๋วรถ","civic","honda","toyota","mazda","nissan","isuzu","mitsubishi","benz","bmw","พ.ร.บ.","ค่างวดรถ","ผ่อนรถ","ค่ารถ"]],["game",["เกม","steam","playstation","nintendo","garena","rov"]],["sport",["ฟิตเนส","ยิม","fitness","ฟุตบอล","แบดมินตัน","ว่ายน้ำ"]],["event",["คอนเสิร์ต","บัตรคอน","งานแฟร์","อีเวนต์"]],["fun",["หนัง","โรงหนัง","ดูหนัง","karaoke","คาราโอเกะ","บอร์ดเกม"]],["doctor",["หมอ","โรงพยาบาล","คลินิก","ทำฟัน","หมอฟัน","ตรวจสุขภาพ"]],["health",["ค่ายา","ซื้อยา","วิตามิน","ร้านยา"]],["beauty",["สิว","เครื่องสำอาง","สกินแคร์","ลิป","เซรั่ม","ทำเล็บ","ทำผม","ตัดผม","ซาลอน","สปา","นวด","watsons","วัตสัน"]],["clothes",["เสื้อ","กางเกง","ยีน","กระโปรง","รองเท้า","uniqlo","h&m","zara","nike","adidas"]],["gadget",["ipad","iphone","macbook","โน้ตบุ๊ก","notebook","หูฟัง","สายชาร์จ","power buy","powerbuy"]],["home",["เฟอร์นิเจอร์","ikea","homepro","โฮมโปร","ผ้าม่าน","ที่นอน","หมอน"]],["kid",["นมผง","ผ้าอ้อม","แพมเพิส","ของเล่น","ค่าลูก"]],["merit",["ทำบุญ","บริจาค","พวงมาลัย","ใส่บาตร","ถวาย"]],["edu",["ค่าเรียน","ค่าเทอม","คอร์สเรียน","udemy","coursera","duolingo"]],["gift",["ของขวัญ","วันเกิด","ซองงาน","ดอกไม้"]],["goods",["ซื้อ","ของใช้","ช้อป","shopee","lazada","7-11","เซเว่น","ซุปเปอร์","โลตัส","lotus","บิ๊กซี","big c","tops","foodland","makro","แม็คโคร","cj","ที่ปิ้ง","ครีม","สบู่","ยาสระผม","ที่ปั่นหู","ทิชชู่"]]];function hg(n){const e=String(n||"").toLowerCase();if(!e.trim())return"other";for(const[t,r]of ug)if(r.some(s=>e.includes(s)))return t;return"other"}const dg={food:[],bills:["fa-mobile-screen-button"],goods:["fa-basket-shopping","fa-shopping-basket","fa-shopping-bag","fa-scissors"],travel:["fa-bus"],fun:["fa-tv"],other:[]},fg=[{key:"food",label:"อาหารและเครื่องดื่ม",short:"อาหาร"},{key:"bills",label:"บิลและค่าบริการ",short:"บิล/รายเดือน"},{key:"goods",label:"ของใช้",short:"ของใช้"},{key:"travel",label:"เดินทาง",short:"เดินทาง"},{key:"fun",label:"บันเทิง",short:"บันเทิง"},{key:"other",label:"อื่นๆ",short:"อื่นๆ"}],Rd=fg.map(n=>({...n,icons:n.key==="other"?[]:[...xo.filter(e=>e.group===n.key).map(e=>e.fa),...dg[n.key]]})),_u={home:u(K,{children:[u("path",{d:"M3.5 11 12 4l8.5 7"}),u("path",{d:"M5.5 9.8V20h13V9.8"}),u("path",{d:"M10 20v-5.5h4V20"})]}),bill:u(K,{children:[u("path",{d:"M6 3.5h12v17l-3-1.8-3 1.8-3-1.8-3 1.8z"}),u("path",{d:"M9 8.5h6M9 12h6"})]}),swap:u("path",{d:"M5 8h13l-3.2-3.2M19 16H6l3.2 3.2"}),wallet:u(K,{children:[u("path",{d:"M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"}),u("rect",{x:"4",y:"8",width:"16",height:"11.5",rx:"2.5"}),u("path",{d:"M15.5 13.8h2.2"})]}),user:u(K,{children:[u("circle",{cx:"12",cy:"8.5",r:"3.6"}),u("path",{d:"M5 20c.7-3.6 3.4-5.6 7-5.6s6.3 2 7 5.6"})]}),plus:u("path",{d:"M12 5v14M5 12h14"}),check:u("path",{d:"m5 12.5 4.5 4.5L19 7.5"}),qr:u(K,{children:[u("rect",{x:"4",y:"4",width:"6",height:"6",rx:"1"}),u("rect",{x:"14",y:"4",width:"6",height:"6",rx:"1"}),u("rect",{x:"4",y:"14",width:"6",height:"6",rx:"1"}),u("path",{d:"M14 14h2.5v2.5H14zM18.5 14.5v5M14.5 19.5h2"})]}),up:u("path",{d:"M12 19V6M6.5 11.5 12 6l5.5 5.5"}),down:u("path",{d:"M12 5v13M6.5 12.5 12 18l5.5-5.5"}),left:u("path",{d:"m14.5 6.5-5.5 5.5 5.5 5.5"}),right:u("path",{d:"m9.5 6.5 5.5 5.5-5.5 5.5"}),food:u("path",{d:"M7 3.5v7.2M4.5 3.5v5a2.5 2.5 0 0 0 5 0v-5M7 11v9.5M16.5 20.5V3.5c-2 1.2-3 3.8-3 6.5 0 1.7 1 2.6 3 2.8"}),car:u(K,{children:[u("path",{d:"M5 15.5V12l1.8-4.5h10.4L19 12v3.5M5 15.5h14M5 15.5V18M19 15.5V18"}),u("path",{d:"M7.5 12.5h.01M16.5 12.5h.01"})]}),bag:u(K,{children:[u("path",{d:"M5.5 8h13l-1 11.5h-11z"}),u("path",{d:"M9 8V6.5a3 3 0 0 1 6 0V8"})]}),bolt:u("path",{d:"M13 3.5 6 13.5h5l-1 7 7-10h-5z"}),dots:u(K,{children:[u("circle",{cx:"6",cy:"12",r:"1.1"}),u("circle",{cx:"12",cy:"12",r:"1.1"}),u("circle",{cx:"18",cy:"12",r:"1.1"})]}),people:u(K,{children:[u("circle",{cx:"9",cy:"8.5",r:"3.2"}),u("path",{d:"M3 19.5c.6-3.2 2.9-5 6-5s5.4 1.8 6 5"}),u("path",{d:"M16 5.6a3.2 3.2 0 0 1 0 5.8M18 14.8c1.7.6 2.7 2 3 4.2"})]}),lock:u(K,{children:[u("rect",{x:"5",y:"10.5",width:"14",height:"9.5",rx:"2.5"}),u("path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"})]}),bell:u(K,{children:[u("path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z"}),u("path",{d:"M10 20.5h4"})]}),trash:u(K,{children:[u("path",{d:"M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7"}),u("path",{d:"M10.5 11v5M13.5 11v5"})]}),history:u(K,{children:[u("path",{d:"M4.5 12a7.5 7.5 0 1 0 2.4-5.5L4.5 8.8"}),u("path",{d:"M4.5 4.5v4.3h4.3M12 8v4.3l2.8 1.7"})]}),alert:u(K,{children:[u("path",{d:"M12 4.5 3.5 19h17z"}),u("path",{d:"M12 10v4.5M12 17h.01"})]}),chart:u("path",{d:"M5 19.5V11M10 19.5V5M15 19.5v-6M20 19.5V8.5"}),sliders:u(K,{children:[u("path",{d:"M5 7h9M18 7h1M5 17h1M10 17h9"}),u("circle",{cx:"16",cy:"7",r:"2"}),u("circle",{cx:"8",cy:"17",r:"2"})]}),coffee:u(K,{children:[u("path",{d:"M5 9.5h11v5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 14.5z"}),u("path",{d:"M16 11h1.5a2 2 0 0 1 0 4H16M8.5 4.5v2M12 4.5v2"})]}),key:u(K,{children:[u("circle",{cx:"8.5",cy:"14.5",r:"3.5"}),u("path",{d:"M11 12 19 4.5M16 7.5l2.5 2.5M14 9.5l1.8 1.8"})]}),film:u(K,{children:[u("rect",{x:"4",y:"5",width:"16",height:"14",rx:"2"}),u("path",{d:"M8 5v14M16 5v14M4 9.5h4M4 14.5h4M16 9.5h4M16 14.5h4"})]}),pill:u(K,{children:[u("rect",{x:"3.5",y:"9",width:"17",height:"6.5",rx:"3.25",transform:"rotate(-40 12 12)"}),u("path",{d:"m9.4 9.4 5.2 5.2"})]}),plane:u("path",{d:"M3.5 13.5 20.5 5l-4 14-4.5-4.5-3 3v-4.5zM11.5 14.5 20.5 5"}),gift:u(K,{children:[u("rect",{x:"4",y:"9",width:"16",height:"4",rx:"1"}),u("path",{d:"M5.5 13v6.5h13V13M12 9v10.5M12 9c-1-3.5-5-3.5-5-1.2C7 9 9 9 12 9zM12 9c1-3.5 5-3.5 5-1.2 0 1.2-2 1.2-5 1.2z"})]}),paw:u(K,{children:[u("circle",{cx:"7",cy:"10",r:"1.6"}),u("circle",{cx:"11",cy:"6.8",r:"1.6"}),u("circle",{cx:"15.5",cy:"7.5",r:"1.6"}),u("circle",{cx:"18",cy:"11.5",r:"1.6"}),u("path",{d:"M8 17.5c0-2.5 2.2-4.5 4.5-4.5s4.5 2 4 4.2c-.4 1.8-2 2.3-4 2.3S8 19.5 8 17.5z"})]}),search:u(K,{children:[u("circle",{cx:"11",cy:"11",r:"6"}),u("path",{d:"m16 16 4 4"})]}),pencil:u("path",{d:"M5 19l1-4L16.5 4.5a2 2 0 0 1 3 3L9 18zM14.5 6.5l3 3"}),close:u("path",{d:"M6 6l12 12M18 6 6 18"}),copy:u(K,{children:[u("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2"}),u("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]}),play:u("polygon",{points:"8 5 19 12 8 19",style:"fill:currentColor"}),shield:u("path",{d:"M12 3s8 3 8 9c0 5-4.5 8.5-8 9.5-3.5-1-8-4.5-8-9.5 0-6 8-9 8-9z"}),mobile:u(K,{children:[u("rect",{x:"7",y:"3",width:"10",height:"18",rx:"2.5"}),u("path",{d:"M11 17.5h2"})]}),external:u(K,{children:u("path",{d:"M14 4h6v6M10 14 20 4M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"})}),layers:u(K,{children:[u("polygon",{points:"12 3 3 8 12 13 21 8"}),u("path",{d:"m3 12 9 5 9-5M3 16l9 5 9-5"})]}),sparkle:u("path",{d:"m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"}),sun:u(K,{children:[u("circle",{cx:"12",cy:"12",r:"4"}),u("path",{d:"M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"})]}),moon:u("path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"}),list:u("path",{d:"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"}),upload:u("path",{d:"M12 16V5M7.5 9.5 12 5l4.5 4.5M5 19h14"}),grid:u(K,{children:[u("rect",{x:"4",y:"4",width:"7",height:"7",rx:"1.5"}),u("rect",{x:"13",y:"4",width:"7",height:"7",rx:"1.5"}),u("rect",{x:"4",y:"13",width:"7",height:"7",rx:"1.5"}),u("rect",{x:"13",y:"13",width:"7",height:"7",rx:"1.5"})]}),heart:u("path",{d:"M12 20s-7.5-4.4-7.5-10a4.3 4.3 0 0 1 7.5-2.9A4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"}),star:u("path",{d:"m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"}),target:u(K,{children:[u("circle",{cx:"12",cy:"12",r:"8.5"}),u("circle",{cx:"12",cy:"12",r:"4.8"}),u("circle",{cx:"12",cy:"12",r:"1.2"})]}),card:u(K,{children:[u("rect",{x:"3",y:"5.5",width:"18",height:"13",rx:"2.5"}),u("path",{d:"M3 10h18M7 14.5h4"})]}),cake:u("path",{d:"M6 11h12l-1.5 8.5h-9zM6 11a6 6 0 0 1 12 0M9.5 11.5l.6 8M14.5 11.5l-.6 8"}),leaf:u("path",{d:"M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7.5-7.5"}),box:u("path",{d:"M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"}),glass:u("path",{d:"M8 3.5h8l-.5 5a3.5 3.5 0 0 1-7 0zM12 12v8M8.5 20h7"}),water:u("path",{d:"M12 3.5c3.5 4 6 7.2 6 10.2a6 6 0 0 1-12 0c0-3 2.5-6.2 6-10.2z"}),wifi:u("path",{d:"M4.5 9.5a11 11 0 0 1 15 0M7.5 12.8a7 7 0 0 1 9 0M10.5 16a3 3 0 0 1 3 0M12 19h.01"}),building:u("path",{d:"M5 20V5h9v15M14 9h5v11M3.5 20h17M8 8h3M8 11h3M8 14h3"}),shieldok:u(K,{children:[u("path",{d:"M12 3s8 3 8 9c0 5-4.5 8.5-8 9.5-3.5-1-8-4.5-8-9.5 0-6 8-9 8-9z"}),u("path",{d:"m8.8 12.2 2.2 2.2 4.2-4.4"})]}),taxdoc:u("path",{d:"M7 3.5h7l4 4v13H7zM14 3.5v4h4M9.5 16.5l5-5M10 12h.01M14 16h.01"}),apps:u(K,{children:[u("rect",{x:"4",y:"4",width:"7",height:"7",rx:"2"}),u("rect",{x:"13",y:"4",width:"7",height:"7",rx:"2"}),u("rect",{x:"4",y:"13",width:"7",height:"7",rx:"2"}),u("path",{d:"M16.5 13v7M13 16.5h7"})]}),shirt:u("path",{d:"M8 4 4.5 6.5 6 10l2-1v11h8V9l2 1 1.5-3.5L16 4c-.8 1.5-2.2 2.2-4 2.2S8.8 5.5 8 4z"}),beauty:u("path",{d:"M9 21h6v-8H9zM10 13V9.5l4-2V13M13.5 4.5l1.5-1.5M16 6l2-1"}),laptop:u(K,{children:[u("rect",{x:"5",y:"5.5",width:"14",height:"10",rx:"1.5"}),u("path",{d:"M3 18.5h18"})]}),sofa:u("path",{d:"M5 11V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V11M3.5 12a1.5 1.5 0 0 1 3 0v2h11v-2a1.5 1.5 0 0 1 3 0v5h-17zM6 17v2M18 17v2"}),cross:u("path",{d:"M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z"}),baby:u("path",{d:"M9 8h6v11a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM10 8V5.5h4V8M12 3v2.5M9 12h3M9 15h3"}),fuel:u("path",{d:"M5 20V5.5A1.5 1.5 0 0 1 6.5 4h6A1.5 1.5 0 0 1 14 5.5V20M3.5 20h12M6.5 9h6M14 10h2a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 0 3 0V9l-2.5-3"}),train:u("path",{d:"M7 4h10a2 2 0 0 1 2 2v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a2 2 0 0 1 2-2zM5 10h14M9 13.5h.01M15 13.5h.01M8 17l-2 3M16 17l2 3"}),moto:u(K,{children:[u("circle",{cx:"5.5",cy:"16.5",r:"2.5"}),u("circle",{cx:"18.5",cy:"16.5",r:"2.5"}),u("path",{d:"M8 16.5h6l-2.5-6H8M11.5 10.5h3.5l3.5 6M15 10.5l1-3h2.5"})]}),parking:u(K,{children:[u("rect",{x:"4.5",y:"4",width:"15",height:"16",rx:"3"}),u("path",{d:"M10 16V8h3a2.5 2.5 0 0 1 0 5h-3"})]}),wrench:u("path",{d:"M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"}),game:u("path",{d:"M7 9h10a4 4 0 0 1 4 4v1a3 3 0 0 1-5.4 1.8L14.5 14h-5l-1.1 1.8A3 3 0 0 1 3 14v-1a4 4 0 0 1 4-4zM8 11.5v3M6.5 13h3M15.5 12.5h.01M17.5 14h.01"}),dumbbell:u("path",{d:"M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"}),ticket:u("path",{d:"M4 7.5h16v3a1.5 1.5 0 0 0 0 3v3H4v-3a1.5 1.5 0 0 0 0-3zM14 7.5v9"}),lotus:u("path",{d:"M12 19c-4 0-7-2.5-7.5-6 2.6 0 4.8 1 6 2.6M12 19c4 0 7-2.5 7.5-6-2.6 0-4.8 1-6 2.6M12 19c-1.8-2-2.5-4.3-2-7 .5-2.4 1.2-4 2-5.5.8 1.5 1.5 3.1 2 5.5.5 2.7-.2 5-2 7z"}),grad:u("path",{d:"M2.5 9.5 12 5l9.5 4.5L12 14zM6.5 11.5V16c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2v-4.5M21.5 9.5V14"}),calendar:u(K,{children:[u("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),u("path",{d:"M16 2v4M8 2v4M3 10h18"})]})};function J({name:n,size:e,class:t=""}){return u("svg",{class:`ic ${t}`,viewBox:"0 0 24 24","aria-hidden":"true",style:e?{width:e,height:e}:void 0,children:_u[n]||_u.dots})}const pg={...Object.fromEntries(xo.map(n=>[n.fa,n.icon])),"fa-basket-shopping":"bag","fa-shopping-basket":"bag","fa-shopping-bag":"bag","fa-scissors":"beauty","fa-bus":"train","fa-mobile-screen-button":"mobile","fa-tv":"film","fa-receipt":"bill","fa-arrow-down":"down","fa-credit-card":"card"},mg=n=>pg[n]||"bill";let kd={};try{kd=Object.assign({"./brand-icons/adidas.js":()=>N(()=>import("./adidas-BFStthNF.js"),[]),"./brand-icons/adobe.js":()=>N(()=>import("./adobe-DVsy-5v7.js"),[]),"./brand-icons/airasia.js":()=>N(()=>import("./airasia-CrX-Wo8m.js"),[]),"./brand-icons/airbnb.js":()=>N(()=>import("./airbnb-Cbhk9IRm.js"),[]),"./brand-icons/aliexpress.js":()=>N(()=>import("./aliexpress-C7Fut5Pv.js"),[]),"./brand-icons/amazon.js":()=>N(()=>import("./amazon-CE_vqqMO.js"),[]),"./brand-icons/americanexpress.js":()=>N(()=>import("./americanexpress-CR4kUFKX.js"),[]),"./brand-icons/anthropic.js":()=>N(()=>import("./anthropic-CtOESTBn.js"),[]),"./brand-icons/apple.js":()=>N(()=>import("./apple-DQyrqi12.js"),[]),"./brand-icons/applemusic.js":()=>N(()=>import("./applemusic-BrRrMIij.js"),[]),"./brand-icons/applepay.js":()=>N(()=>import("./applepay-9Xr-TPlj.js"),[]),"./brand-icons/bmw.js":()=>N(()=>import("./bmw-DUfdtu5i.js"),[]),"./brand-icons/boots.js":()=>N(()=>import("./boots-DHKV8zUU.js"),[]),"./brand-icons/burgerking.js":()=>N(()=>import("./burgerking-sO9DRM_Y.js"),[]),"./brand-icons/canva.js":()=>N(()=>import("./canva-2sjRryIN.js"),[]),"./brand-icons/claude.js":()=>N(()=>import("./claude-DIOmB7mL.js"),[]),"./brand-icons/coursera.js":()=>N(()=>import("./coursera-osog-YAy.js"),[]),"./brand-icons/discord.js":()=>N(()=>import("./discord-BCvBrKcf.js"),[]),"./brand-icons/dropbox.js":()=>N(()=>import("./dropbox-DDDezJAq.js"),[]),"./brand-icons/duolingo.js":()=>N(()=>import("./duolingo-C51AbWwW.js"),[]),"./brand-icons/epicgames.js":()=>N(()=>import("./epicgames-CLU38Wl3.js"),[]),"./brand-icons/expedia.js":()=>N(()=>import("./expedia-CnFVrTVT.js"),[]),"./brand-icons/expressvpn.js":()=>N(()=>import("./expressvpn-lg98L813.js"),[]),"./brand-icons/facebook.js":()=>N(()=>import("./facebook-DVxFB6lG.js"),[]),"./brand-icons/figma.js":()=>N(()=>import("./figma-BvSNmEK5.js"),[]),"./brand-icons/foodpanda.js":()=>N(()=>import("./foodpanda-mCNdPjBQ.js"),[]),"./brand-icons/github.js":()=>N(()=>import("./github-CugS4z52.js"),[]),"./brand-icons/google.js":()=>N(()=>import("./google-BOeWiJEc.js"),[]),"./brand-icons/googlecloud.js":()=>N(()=>import("./googlecloud-Cu0q9mrt.js"),[]),"./brand-icons/googledrive.js":()=>N(()=>import("./googledrive-DJRS2uJI.js"),[]),"./brand-icons/googlegemini.js":()=>N(()=>import("./googlegemini-Ban1TaY7.js"),[]),"./brand-icons/googlepay.js":()=>N(()=>import("./googlepay-d4D0YCZv.js"),[]),"./brand-icons/googleplay.js":()=>N(()=>import("./googleplay-DSYmKzy-.js"),[]),"./brand-icons/grab.js":()=>N(()=>import("./grab-C5n4U66f.js"),[]),"./brand-icons/handm.js":()=>N(()=>import("./handm-BrkydCya.js"),[]),"./brand-icons/hbo.js":()=>N(()=>import("./hbo-Xi3Ga0Ag.js"),[]),"./brand-icons/honda.js":()=>N(()=>import("./honda-B3MvvqC_.js"),[]),"./brand-icons/hotelsdotcom.js":()=>N(()=>import("./hotelsdotcom-gf0EbR2R.js"),[]),"./brand-icons/huawei.js":()=>N(()=>import("./huawei-Ce-BjWiW.js"),[]),"./brand-icons/icloud.js":()=>N(()=>import("./icloud-k5g80BhN.js"),[]),"./brand-icons/ikea.js":()=>N(()=>import("./ikea-DlA-oA_M.js"),[]),"./brand-icons/instagram.js":()=>N(()=>import("./instagram-CsdKzdLT.js"),[]),"./brand-icons/jcb.js":()=>N(()=>import("./jcb-CgtLIRZ7.js"),[]),"./brand-icons/kfc.js":()=>N(()=>import("./kfc-B288Vwqr.js"),[]),"./brand-icons/line.js":()=>N(()=>import("./line-BoNSQUC3.js"),[]),"./brand-icons/linkedin.js":()=>N(()=>import("./linkedin-BhyiVVvo.js"),[]),"./brand-icons/mastercard.js":()=>N(()=>import("./mastercard-CVUa-KQc.js"),[]),"./brand-icons/mazda.js":()=>N(()=>import("./mazda-DCLcb_dq.js"),[]),"./brand-icons/mcdonalds.js":()=>N(()=>import("./mcdonalds-BPA871I9.js"),[]),"./brand-icons/mercedes.js":()=>N(()=>import("./mercedes-AbDC0bVz.js"),[]),"./brand-icons/messenger.js":()=>N(()=>import("./messenger-CaDRAr-b.js"),[]),"./brand-icons/mitsubishi.js":()=>N(()=>import("./mitsubishi-DnsdlJzq.js"),[]),"./brand-icons/netflix.js":()=>N(()=>import("./netflix-BQQvNjqW.js"),[]),"./brand-icons/nike.js":()=>N(()=>import("./nike-CQqk4eLe.js"),[]),"./brand-icons/nintendoswitch.js":()=>N(()=>import("./nintendoswitch-DabqU0av.js"),[]),"./brand-icons/nissan.js":()=>N(()=>import("./nissan-ByAdzwv7.js"),[]),"./brand-icons/nordvpn.js":()=>N(()=>import("./nordvpn-8Y1Pe2Cy.js"),[]),"./brand-icons/notion.js":()=>N(()=>import("./notion-D0FaaC_S.js"),[]),"./brand-icons/openai.js":()=>N(()=>import("./openai-CvQEFKhM.js"),[]),"./brand-icons/oppo.js":()=>N(()=>import("./oppo-CtZkq0iL.js"),[]),"./brand-icons/patreon.js":()=>N(()=>import("./patreon-Cgi1AMep.js"),[]),"./brand-icons/paypal.js":()=>N(()=>import("./paypal-klZJXRR5.js"),[]),"./brand-icons/perplexity.js":()=>N(()=>import("./perplexity-ZTjoHRA0.js"),[]),"./brand-icons/pinterest.js":()=>N(()=>import("./pinterest-CKr7QArU.js"),[]),"./brand-icons/playstation.js":()=>N(()=>import("./playstation-CTfIUaqK.js"),[]),"./brand-icons/primevideo.js":()=>N(()=>import("./primevideo-Byl7UFA-.js"),[]),"./brand-icons/roblox.js":()=>N(()=>import("./roblox-_F2R7ZKS.js"),[]),"./brand-icons/samsung.js":()=>N(()=>import("./samsung-B_t_liHH.js"),[]),"./brand-icons/shell.js":()=>N(()=>import("./shell-BIpGpjau.js"),[]),"./brand-icons/shopee.js":()=>N(()=>import("./shopee-Bs2iWnxz.js"),[]),"./brand-icons/slack.js":()=>N(()=>import("./slack-75zySf2G.js"),[]),"./brand-icons/snapchat.js":()=>N(()=>import("./snapchat-CPiEDscF.js"),[]),"./brand-icons/soundcloud.js":()=>N(()=>import("./soundcloud-BBH8gZHV.js"),[]),"./brand-icons/spotify.js":()=>N(()=>import("./spotify-B_qVdDhj.js"),[]),"./brand-icons/starbucks.js":()=>N(()=>import("./starbucks-DF2cwUqt.js"),[]),"./brand-icons/steam.js":()=>N(()=>import("./steam-CS1KFeMC.js"),[]),"./brand-icons/suzuki.js":()=>N(()=>import("./suzuki-TLXQdY_a.js"),[]),"./brand-icons/telegram.js":()=>N(()=>import("./telegram-Bj1cRE8S.js"),[]),"./brand-icons/tesla.js":()=>N(()=>import("./tesla-Bch3k-t6.js"),[]),"./brand-icons/tidal.js":()=>N(()=>import("./tidal-UWumJdzo.js"),[]),"./brand-icons/tiktok.js":()=>N(()=>import("./tiktok-wkIpYuJU.js"),[]),"./brand-icons/toyota.js":()=>N(()=>import("./toyota-Dy60P9dg.js"),[]),"./brand-icons/tripadvisor.js":()=>N(()=>import("./tripadvisor-DD1XuwRQ.js"),[]),"./brand-icons/tripdotcom.js":()=>N(()=>import("./tripdotcom-C2ph0l9V.js"),[]),"./brand-icons/twitch.js":()=>N(()=>import("./twitch-BkTzJ-pQ.js"),[]),"./brand-icons/uber.js":()=>N(()=>import("./uber-C_GI5I78.js"),[]),"./brand-icons/ubereats.js":()=>N(()=>import("./ubereats-BOutM2TN.js"),[]),"./brand-icons/udemy.js":()=>N(()=>import("./udemy-CCkTko6L.js"),[]),"./brand-icons/uniqlo.js":()=>N(()=>import("./uniqlo-BRPwj_dP.js"),[]),"./brand-icons/visa.js":()=>N(()=>import("./visa-DU-4OIJV.js"),[]),"./brand-icons/whatsapp.js":()=>N(()=>import("./whatsapp-qy7qRrjE.js"),[]),"./brand-icons/wise.js":()=>N(()=>import("./wise-DdBiRZhN.js"),[]),"./brand-icons/x.js":()=>N(()=>import("./x-CG_DUqJq.js"),[]),"./brand-icons/xiaomi.js":()=>N(()=>import("./xiaomi-D5HYuHGY.js"),[]),"./brand-icons/youtube.js":()=>N(()=>import("./youtube-1Fc4bTfZ.js"),[]),"./brand-icons/youtubemusic.js":()=>N(()=>import("./youtubemusic-DYGvrmqP.js"),[]),"./brand-icons/zara.js":()=>N(()=>import("./zara-BVgS0uKm.js"),[]),"./brand-icons/zoom.js":()=>N(()=>import("./zoom-CNAWINv7.js"),[])})}catch{}const fo={},yu={},$a=new Set;function gg(n){if(fo[n]||yu[n])return;const e=kd[`./brand-icons/${n}.js`];e&&(yu[n]=e().then(t=>{fo[n]=t.default,$a.forEach(r=>r())}).catch(()=>{}))}function _g(n){const[,e]=ie(0);return _e(()=>{if(!n||fo[n])return;const t=()=>e(r=>r+1);return $a.add(t),gg(n),()=>$a.delete(t)},[n]),n?fo[n]:null}function yg({b:n,size:e,name:t}){const r=_g(n.si);if(n.text){const s=/[ก-๙]/.test(n.text)?Math.ceil(n.text.replace(/[ิีึืุูั่้๊๋็์]/g,"").length*.75):n.text.length,i=Math.round(e*(s>5?.21:s>3?.26:.32));return u("b",{class:"brand-wm",style:{fontSize:i},children:n.text})}if(r){const s=Math.round(e*.58);return u("svg",{viewBox:"0 0 24 24",width:s,height:s,"aria-hidden":"true",children:u("path",{d:r,fill:n.fg})})}return u(J,{name:n.icon||t,size:Math.round(e*.5)})}function vg({desc:n,name:e,size:t=40,iconSize:r}){const s=lg(n);if(!s)return u("span",{class:"ico",style:t!==40?{width:t,height:t}:void 0,children:u(J,{name:e,size:r})});const i={width:t,height:t,background:s.bg,color:s.fg,borderRadius:s.round?"50%":Math.round(t*.3)};return s.ring&&(i.boxShadow="inset 0 0 0 1.5px #e3e8f5"),u("span",{class:"ico brand",style:i,"aria-hidden":"true",children:u(yg,{b:s,size:t,name:e})})}function vu({size:n=24}){return u("svg",{viewBox:"0 0 64 64",width:n,height:n,"aria-hidden":"true",style:{flex:"none"},children:[u("rect",{width:"64",height:"64",rx:"18",fill:"#2343c9"}),u("path",{d:"M19 13h26v38l-4.3-3-4.4 3-4.3-3-4.3 3-4.4-3-4.3 3z",fill:"#ffffff"}),u("path",{d:"M32 16v31",stroke:"#2343c9","stroke-width":"3","stroke-dasharray":"3.5 3.5"}),u("rect",{x:"22.5",y:"22",width:"7",height:"4",rx:"2",fill:"#ffc23d"}),u("rect",{x:"34.5",y:"22",width:"7",height:"4",rx:"2",fill:"#ffc23d"})]})}function Ts({size:n=88,label:e=""}){return u("div",{class:"ld-wrap",role:"status","aria-live":"polite",children:[u("svg",{class:"ld",viewBox:"0 0 64 64",width:n,height:n,"aria-hidden":"true",children:[u("rect",{width:"64",height:"64",rx:"18",fill:"#2343c9"}),u("g",{class:"ld-l",children:[u("path",{d:"M19 13h13v35l-4.3 3-4.4-3-4.3 3z",fill:"#ffffff"}),u("rect",{x:"22.5",y:"22",width:"7",height:"4",rx:"2",fill:"#ffc23d",class:"ld-pill"})]}),u("g",{class:"ld-r",children:[u("path",{d:"M32 13h13v38l-4.3-3-4.4 3-4.3-3z",fill:"#ffffff"}),u("rect",{x:"34.5",y:"22",width:"7",height:"4",rx:"2",fill:"#ffc23d",class:"ld-pill"})]}),u("path",{class:"ld-cut",d:"M32 16v31",stroke:"#2343c9","stroke-width":"3","stroke-dasharray":"3.5 3.5"})]}),e?u("p",{class:"ld-t",children:e}):null]})}var Eu={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pd=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},Eg=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],o=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Cd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],o=s+1<n.length,c=o?n[s+1]:0,l=s+2<n.length,d=l?n[s+2]:0,f=i>>2,g=(i&3)<<4|c>>4;let m=(c&15)<<2|d>>6,b=d&63;l||(b=64,o||(m=64)),r.push(t[f],t[g],t[m],t[b])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Pd(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Eg(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const d=s<n.length?t[n.charAt(s)]:64;++s;const g=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||d==null||g==null)throw new bg;const m=i<<2|c>>4;if(r.push(m),d!==64){const b=c<<4&240|d>>2;if(r.push(b),g!==64){const k=d<<6&192|g;r.push(k)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class bg extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const wg=function(n){const e=Pd(n);return Cd.encodeByteArray(e,!0)},Dd=function(n){return wg(n).replace(/\./g,"")},Md=function(n){try{return Cd.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tg(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ig=()=>Tg().__FIREBASE_DEFAULTS__,Ag=()=>{if(typeof process>"u"||typeof Eu>"u")return;const n=Eu.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Sg=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Md(n[1]);return e&&JSON.parse(e)},Fo=()=>{try{return Ig()||Ag()||Sg()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Rg=n=>{var e,t;return(t=(e=Fo())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Vd=()=>{var n;return(n=Fo())===null||n===void 0?void 0:n.config},Nd=n=>{var e;return(e=Fo())===null||e===void 0?void 0:e[`_${n}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kg{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ht(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Pg(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ht())}function Cg(){var n;const e=(n=Fo())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Dg(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Mg(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Vg(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Ng(){const n=ht();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Og(){return!Cg()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Lg(){try{return typeof indexedDB=="object"}catch{return!1}}function xg(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fg="FirebaseError";class yn extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Fg,Object.setPrototypeOf(this,yn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ei.prototype.create)}}class ei{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?Ug(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new yn(s,c,r)}}function Ug(n,e){return n.replace(Bg,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const Bg=/\{\$([^}]+)}/g;function $g(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Us(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],o=e[s];if(bu(i)&&bu(o)){if(!Us(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function bu(n){return n!==null&&typeof n=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ti(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function jg(n,e){const t=new zg(n,e);return t.subscribe.bind(t)}class zg{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");qg(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=ba),s.error===void 0&&(s.error=ba),s.complete===void 0&&(s.complete=ba);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function qg(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function ba(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qe(n){return n&&n._delegate?n._delegate:n}class pr{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ar="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wg{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new kg;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e?.identifier),s=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Gg(e))try{this.getOrInitializeService({instanceIdentifier:ar})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=ar){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=ar){return this.instances.has(e)}getOptions(e=ar){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,o]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&o.resolve(s)}return s}onInit(e,t){var r;const s=this.normalizeInstanceIdentifier(t),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);const o=this.instances.get(s);return o&&e(o,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Hg(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=ar){return this.component?this.component.multipleInstances?e:ar:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Hg(n){return n===ar?void 0:n}function Gg(n){return n.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kg{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Wg(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var he;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(he||(he={}));const Qg={debug:he.DEBUG,verbose:he.VERBOSE,info:he.INFO,warn:he.WARN,error:he.ERROR,silent:he.SILENT},Yg=he.INFO,Xg={[he.DEBUG]:"log",[he.VERBOSE]:"log",[he.INFO]:"info",[he.WARN]:"warn",[he.ERROR]:"error"},Jg=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=Xg[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Rc{constructor(e){this.name=e,this._logLevel=Yg,this._logHandler=Jg,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in he))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Qg[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,he.DEBUG,...e),this._logHandler(this,he.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,he.VERBOSE,...e),this._logHandler(this,he.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,he.INFO,...e),this._logHandler(this,he.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,he.WARN,...e),this._logHandler(this,he.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,he.ERROR,...e),this._logHandler(this,he.ERROR,...e)}}const Zg=(n,e)=>e.some(t=>n instanceof t);let wu,Tu;function e_(){return wu||(wu=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function t_(){return Tu||(Tu=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Od=new WeakMap,ja=new WeakMap,Ld=new WeakMap,wa=new WeakMap,kc=new WeakMap;function n_(n){const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(On(n.result)),s()},o=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Od.set(t,n)}).catch(()=>{}),kc.set(e,n),e}function r_(n){if(ja.has(n))return;const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});ja.set(n,e)}let za={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return ja.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Ld.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return On(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function s_(n){za=n(za)}function i_(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(Ta(this),e,...t);return Ld.set(r,e.sort?e.sort():[e]),On(r)}:t_().includes(n)?function(...e){return n.apply(Ta(this),e),On(Od.get(this))}:function(...e){return On(n.apply(Ta(this),e))}}function o_(n){return typeof n=="function"?i_(n):(n instanceof IDBTransaction&&r_(n),Zg(n,e_())?new Proxy(n,za):n)}function On(n){if(n instanceof IDBRequest)return n_(n);if(wa.has(n))return wa.get(n);const e=o_(n);return e!==n&&(wa.set(n,e),kc.set(e,n)),e}const Ta=n=>kc.get(n);function a_(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(n,e),c=On(o);return r&&o.addEventListener("upgradeneeded",l=>{r(On(o.result),l.oldVersion,l.newVersion,On(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}const c_=["get","getKey","getAll","getAllKeys","count"],l_=["put","add","delete","clear"],Ia=new Map;function Iu(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Ia.get(e))return Ia.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,s=l_.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||c_.includes(t)))return;const i=async function(o,...c){const l=this.transaction(o,s?"readwrite":"readonly");let d=l.store;return r&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),s&&l.done]))[0]};return Ia.set(e,i),i}s_(n=>({...n,get:(e,t,r)=>Iu(e,t)||n.get(e,t,r),has:(e,t)=>!!Iu(e,t)||n.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u_{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(h_(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function h_(n){const e=n.getComponent();return e?.type==="VERSION"}const qa="@firebase/app",Au="0.10.13";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dn=new Rc("@firebase/app"),d_="@firebase/app-compat",f_="@firebase/analytics-compat",p_="@firebase/analytics",m_="@firebase/app-check-compat",g_="@firebase/app-check",__="@firebase/auth",y_="@firebase/auth-compat",v_="@firebase/database",E_="@firebase/data-connect",b_="@firebase/database-compat",w_="@firebase/functions",T_="@firebase/functions-compat",I_="@firebase/installations",A_="@firebase/installations-compat",S_="@firebase/messaging",R_="@firebase/messaging-compat",k_="@firebase/performance",P_="@firebase/performance-compat",C_="@firebase/remote-config",D_="@firebase/remote-config-compat",M_="@firebase/storage",V_="@firebase/storage-compat",N_="@firebase/firestore",O_="@firebase/vertexai-preview",L_="@firebase/firestore-compat",x_="firebase",F_="10.14.1";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wa="[DEFAULT]",U_={[qa]:"fire-core",[d_]:"fire-core-compat",[p_]:"fire-analytics",[f_]:"fire-analytics-compat",[g_]:"fire-app-check",[m_]:"fire-app-check-compat",[__]:"fire-auth",[y_]:"fire-auth-compat",[v_]:"fire-rtdb",[E_]:"fire-data-connect",[b_]:"fire-rtdb-compat",[w_]:"fire-fn",[T_]:"fire-fn-compat",[I_]:"fire-iid",[A_]:"fire-iid-compat",[S_]:"fire-fcm",[R_]:"fire-fcm-compat",[k_]:"fire-perf",[P_]:"fire-perf-compat",[C_]:"fire-rc",[D_]:"fire-rc-compat",[M_]:"fire-gcs",[V_]:"fire-gcs-compat",[N_]:"fire-fst",[L_]:"fire-fst-compat",[O_]:"fire-vertex","fire-js":"fire-js",[x_]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const po=new Map,B_=new Map,Ha=new Map;function Su(n,e){try{n.container.addComponent(e)}catch(t){dn.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function qr(n){const e=n.name;if(Ha.has(e))return dn.debug(`There were multiple attempts to register component ${e}.`),!1;Ha.set(e,n);for(const t of po.values())Su(t,n);for(const t of B_.values())Su(t,n);return!0}function Pc(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function on(n){return n.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Ln=new ei("app","Firebase",$_);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j_{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new pr("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Ln.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jr=F_;function xd(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Wa,automaticDataCollectionEnabled:!1},e),s=r.name;if(typeof s!="string"||!s)throw Ln.create("bad-app-name",{appName:String(s)});if(t||(t=Vd()),!t)throw Ln.create("no-options");const i=po.get(s);if(i){if(Us(t,i.options)&&Us(r,i.config))return i;throw Ln.create("duplicate-app",{appName:s})}const o=new Kg(s);for(const l of Ha.values())o.addComponent(l);const c=new j_(t,r,o);return po.set(s,c),c}function z_(n=Wa){const e=po.get(n);if(!e&&n===Wa&&Vd())return xd();if(!e)throw Ln.create("no-app",{appName:n});return e}function xn(n,e,t){var r;let s=(r=U_[n])!==null&&r!==void 0?r:n;t&&(s+=`-${t}`);const i=s.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const c=[`Unable to register library "${s}" with version "${e}":`];i&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),dn.warn(c.join(" "));return}qr(new pr(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const q_="firebase-heartbeat-database",W_=1,Bs="firebase-heartbeat-store";let Aa=null;function Fd(){return Aa||(Aa=a_(q_,W_,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Bs)}catch(t){console.warn(t)}}}}).catch(n=>{throw Ln.create("idb-open",{originalErrorMessage:n.message})})),Aa}async function H_(n){try{const t=(await Fd()).transaction(Bs),r=await t.objectStore(Bs).get(Ud(n));return await t.done,r}catch(e){if(e instanceof yn)dn.warn(e.message);else{const t=Ln.create("idb-get",{originalErrorMessage:e?.message});dn.warn(t.message)}}}async function Ru(n,e){try{const r=(await Fd()).transaction(Bs,"readwrite");await r.objectStore(Bs).put(e,Ud(n)),await r.done}catch(t){if(t instanceof yn)dn.warn(t.message);else{const r=Ln.create("idb-set",{originalErrorMessage:t?.message});dn.warn(r.message)}}}function Ud(n){return`${n.name}!${n.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const G_=1024,K_=30*24*60*60*1e3;class Q_{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new X_(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=ku();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i)?void 0:(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{const c=new Date(o.date).valueOf();return Date.now()-c<=K_}),this._storage.overwrite(this._heartbeatsCache))}catch(r){dn.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=ku(),{heartbeatsToSend:r,unsentEntries:s}=Y_(this._heartbeatsCache.heartbeats),i=Dd(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return dn.warn(t),""}}}function ku(){return new Date().toISOString().substring(0,10)}function Y_(n,e=G_){const t=[];let r=n.slice();for(const s of n){const i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Pu(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Pu(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class X_{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Lg()?xg().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await H_(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Ru(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Ru(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Pu(n){return Dd(JSON.stringify({version:2,heartbeats:n})).length}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function J_(n){qr(new pr("platform-logger",e=>new u_(e),"PRIVATE")),qr(new pr("heartbeat",e=>new Q_(e),"PRIVATE")),xn(qa,Au,n),xn(qa,Au,"esm2017"),xn("fire-js","")}J_("");var Z_="firebase",ey="10.14.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */xn(Z_,ey,"app");var Cu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var ur,Bd;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(S,v){function w(){}w.prototype=v.prototype,S.D=v.prototype,S.prototype=new w,S.prototype.constructor=S,S.C=function(I,T,R){for(var _=Array(arguments.length-2),ce=2;ce<arguments.length;ce++)_[ce-2]=arguments[ce];return v.prototype[T].apply(I,_)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(S,v,w){w||(w=0);var I=Array(16);if(typeof v=="string")for(var T=0;16>T;++T)I[T]=v.charCodeAt(w++)|v.charCodeAt(w++)<<8|v.charCodeAt(w++)<<16|v.charCodeAt(w++)<<24;else for(T=0;16>T;++T)I[T]=v[w++]|v[w++]<<8|v[w++]<<16|v[w++]<<24;v=S.g[0],w=S.g[1],T=S.g[2];var R=S.g[3],_=v+(R^w&(T^R))+I[0]+3614090360&4294967295;v=w+(_<<7&4294967295|_>>>25),_=R+(T^v&(w^T))+I[1]+3905402710&4294967295,R=v+(_<<12&4294967295|_>>>20),_=T+(w^R&(v^w))+I[2]+606105819&4294967295,T=R+(_<<17&4294967295|_>>>15),_=w+(v^T&(R^v))+I[3]+3250441966&4294967295,w=T+(_<<22&4294967295|_>>>10),_=v+(R^w&(T^R))+I[4]+4118548399&4294967295,v=w+(_<<7&4294967295|_>>>25),_=R+(T^v&(w^T))+I[5]+1200080426&4294967295,R=v+(_<<12&4294967295|_>>>20),_=T+(w^R&(v^w))+I[6]+2821735955&4294967295,T=R+(_<<17&4294967295|_>>>15),_=w+(v^T&(R^v))+I[7]+4249261313&4294967295,w=T+(_<<22&4294967295|_>>>10),_=v+(R^w&(T^R))+I[8]+1770035416&4294967295,v=w+(_<<7&4294967295|_>>>25),_=R+(T^v&(w^T))+I[9]+2336552879&4294967295,R=v+(_<<12&4294967295|_>>>20),_=T+(w^R&(v^w))+I[10]+4294925233&4294967295,T=R+(_<<17&4294967295|_>>>15),_=w+(v^T&(R^v))+I[11]+2304563134&4294967295,w=T+(_<<22&4294967295|_>>>10),_=v+(R^w&(T^R))+I[12]+1804603682&4294967295,v=w+(_<<7&4294967295|_>>>25),_=R+(T^v&(w^T))+I[13]+4254626195&4294967295,R=v+(_<<12&4294967295|_>>>20),_=T+(w^R&(v^w))+I[14]+2792965006&4294967295,T=R+(_<<17&4294967295|_>>>15),_=w+(v^T&(R^v))+I[15]+1236535329&4294967295,w=T+(_<<22&4294967295|_>>>10),_=v+(T^R&(w^T))+I[1]+4129170786&4294967295,v=w+(_<<5&4294967295|_>>>27),_=R+(w^T&(v^w))+I[6]+3225465664&4294967295,R=v+(_<<9&4294967295|_>>>23),_=T+(v^w&(R^v))+I[11]+643717713&4294967295,T=R+(_<<14&4294967295|_>>>18),_=w+(R^v&(T^R))+I[0]+3921069994&4294967295,w=T+(_<<20&4294967295|_>>>12),_=v+(T^R&(w^T))+I[5]+3593408605&4294967295,v=w+(_<<5&4294967295|_>>>27),_=R+(w^T&(v^w))+I[10]+38016083&4294967295,R=v+(_<<9&4294967295|_>>>23),_=T+(v^w&(R^v))+I[15]+3634488961&4294967295,T=R+(_<<14&4294967295|_>>>18),_=w+(R^v&(T^R))+I[4]+3889429448&4294967295,w=T+(_<<20&4294967295|_>>>12),_=v+(T^R&(w^T))+I[9]+568446438&4294967295,v=w+(_<<5&4294967295|_>>>27),_=R+(w^T&(v^w))+I[14]+3275163606&4294967295,R=v+(_<<9&4294967295|_>>>23),_=T+(v^w&(R^v))+I[3]+4107603335&4294967295,T=R+(_<<14&4294967295|_>>>18),_=w+(R^v&(T^R))+I[8]+1163531501&4294967295,w=T+(_<<20&4294967295|_>>>12),_=v+(T^R&(w^T))+I[13]+2850285829&4294967295,v=w+(_<<5&4294967295|_>>>27),_=R+(w^T&(v^w))+I[2]+4243563512&4294967295,R=v+(_<<9&4294967295|_>>>23),_=T+(v^w&(R^v))+I[7]+1735328473&4294967295,T=R+(_<<14&4294967295|_>>>18),_=w+(R^v&(T^R))+I[12]+2368359562&4294967295,w=T+(_<<20&4294967295|_>>>12),_=v+(w^T^R)+I[5]+4294588738&4294967295,v=w+(_<<4&4294967295|_>>>28),_=R+(v^w^T)+I[8]+2272392833&4294967295,R=v+(_<<11&4294967295|_>>>21),_=T+(R^v^w)+I[11]+1839030562&4294967295,T=R+(_<<16&4294967295|_>>>16),_=w+(T^R^v)+I[14]+4259657740&4294967295,w=T+(_<<23&4294967295|_>>>9),_=v+(w^T^R)+I[1]+2763975236&4294967295,v=w+(_<<4&4294967295|_>>>28),_=R+(v^w^T)+I[4]+1272893353&4294967295,R=v+(_<<11&4294967295|_>>>21),_=T+(R^v^w)+I[7]+4139469664&4294967295,T=R+(_<<16&4294967295|_>>>16),_=w+(T^R^v)+I[10]+3200236656&4294967295,w=T+(_<<23&4294967295|_>>>9),_=v+(w^T^R)+I[13]+681279174&4294967295,v=w+(_<<4&4294967295|_>>>28),_=R+(v^w^T)+I[0]+3936430074&4294967295,R=v+(_<<11&4294967295|_>>>21),_=T+(R^v^w)+I[3]+3572445317&4294967295,T=R+(_<<16&4294967295|_>>>16),_=w+(T^R^v)+I[6]+76029189&4294967295,w=T+(_<<23&4294967295|_>>>9),_=v+(w^T^R)+I[9]+3654602809&4294967295,v=w+(_<<4&4294967295|_>>>28),_=R+(v^w^T)+I[12]+3873151461&4294967295,R=v+(_<<11&4294967295|_>>>21),_=T+(R^v^w)+I[15]+530742520&4294967295,T=R+(_<<16&4294967295|_>>>16),_=w+(T^R^v)+I[2]+3299628645&4294967295,w=T+(_<<23&4294967295|_>>>9),_=v+(T^(w|~R))+I[0]+4096336452&4294967295,v=w+(_<<6&4294967295|_>>>26),_=R+(w^(v|~T))+I[7]+1126891415&4294967295,R=v+(_<<10&4294967295|_>>>22),_=T+(v^(R|~w))+I[14]+2878612391&4294967295,T=R+(_<<15&4294967295|_>>>17),_=w+(R^(T|~v))+I[5]+4237533241&4294967295,w=T+(_<<21&4294967295|_>>>11),_=v+(T^(w|~R))+I[12]+1700485571&4294967295,v=w+(_<<6&4294967295|_>>>26),_=R+(w^(v|~T))+I[3]+2399980690&4294967295,R=v+(_<<10&4294967295|_>>>22),_=T+(v^(R|~w))+I[10]+4293915773&4294967295,T=R+(_<<15&4294967295|_>>>17),_=w+(R^(T|~v))+I[1]+2240044497&4294967295,w=T+(_<<21&4294967295|_>>>11),_=v+(T^(w|~R))+I[8]+1873313359&4294967295,v=w+(_<<6&4294967295|_>>>26),_=R+(w^(v|~T))+I[15]+4264355552&4294967295,R=v+(_<<10&4294967295|_>>>22),_=T+(v^(R|~w))+I[6]+2734768916&4294967295,T=R+(_<<15&4294967295|_>>>17),_=w+(R^(T|~v))+I[13]+1309151649&4294967295,w=T+(_<<21&4294967295|_>>>11),_=v+(T^(w|~R))+I[4]+4149444226&4294967295,v=w+(_<<6&4294967295|_>>>26),_=R+(w^(v|~T))+I[11]+3174756917&4294967295,R=v+(_<<10&4294967295|_>>>22),_=T+(v^(R|~w))+I[2]+718787259&4294967295,T=R+(_<<15&4294967295|_>>>17),_=w+(R^(T|~v))+I[9]+3951481745&4294967295,S.g[0]=S.g[0]+v&4294967295,S.g[1]=S.g[1]+(T+(_<<21&4294967295|_>>>11))&4294967295,S.g[2]=S.g[2]+T&4294967295,S.g[3]=S.g[3]+R&4294967295}r.prototype.u=function(S,v){v===void 0&&(v=S.length);for(var w=v-this.blockSize,I=this.B,T=this.h,R=0;R<v;){if(T==0)for(;R<=w;)s(this,S,R),R+=this.blockSize;if(typeof S=="string"){for(;R<v;)if(I[T++]=S.charCodeAt(R++),T==this.blockSize){s(this,I),T=0;break}}else for(;R<v;)if(I[T++]=S[R++],T==this.blockSize){s(this,I),T=0;break}}this.h=T,this.o+=v},r.prototype.v=function(){var S=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);S[0]=128;for(var v=1;v<S.length-8;++v)S[v]=0;var w=8*this.o;for(v=S.length-8;v<S.length;++v)S[v]=w&255,w/=256;for(this.u(S),S=Array(16),v=w=0;4>v;++v)for(var I=0;32>I;I+=8)S[w++]=this.g[v]>>>I&255;return S};function i(S,v){var w=c;return Object.prototype.hasOwnProperty.call(w,S)?w[S]:w[S]=v(S)}function o(S,v){this.h=v;for(var w=[],I=!0,T=S.length-1;0<=T;T--){var R=S[T]|0;I&&R==v||(w[T]=R,I=!1)}this.g=w}var c={};function l(S){return-128<=S&&128>S?i(S,function(v){return new o([v|0],0>v?-1:0)}):new o([S|0],0>S?-1:0)}function d(S){if(isNaN(S)||!isFinite(S))return g;if(0>S)return A(d(-S));for(var v=[],w=1,I=0;S>=w;I++)v[I]=S/w|0,w*=4294967296;return new o(v,0)}function f(S,v){if(S.length==0)throw Error("number format error: empty string");if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(S.charAt(0)=="-")return A(f(S.substring(1),v));if(0<=S.indexOf("-"))throw Error('number format error: interior "-" character');for(var w=d(Math.pow(v,8)),I=g,T=0;T<S.length;T+=8){var R=Math.min(8,S.length-T),_=parseInt(S.substring(T,T+R),v);8>R?(R=d(Math.pow(v,R)),I=I.j(R).add(d(_))):(I=I.j(w),I=I.add(d(_)))}return I}var g=l(0),m=l(1),b=l(16777216);n=o.prototype,n.m=function(){if(M(this))return-A(this).m();for(var S=0,v=1,w=0;w<this.g.length;w++){var I=this.i(w);S+=(0<=I?I:4294967296+I)*v,v*=4294967296}return S},n.toString=function(S){if(S=S||10,2>S||36<S)throw Error("radix out of range: "+S);if(k(this))return"0";if(M(this))return"-"+A(this).toString(S);for(var v=d(Math.pow(S,6)),w=this,I="";;){var T=W(w,v).g;w=x(w,T.j(v));var R=((0<w.g.length?w.g[0]:w.h)>>>0).toString(S);if(w=T,k(w))return R+I;for(;6>R.length;)R="0"+R;I=R+I}},n.i=function(S){return 0>S?0:S<this.g.length?this.g[S]:this.h};function k(S){if(S.h!=0)return!1;for(var v=0;v<S.g.length;v++)if(S.g[v]!=0)return!1;return!0}function M(S){return S.h==-1}n.l=function(S){return S=x(this,S),M(S)?-1:k(S)?0:1};function A(S){for(var v=S.g.length,w=[],I=0;I<v;I++)w[I]=~S.g[I];return new o(w,~S.h).add(m)}n.abs=function(){return M(this)?A(this):this},n.add=function(S){for(var v=Math.max(this.g.length,S.g.length),w=[],I=0,T=0;T<=v;T++){var R=I+(this.i(T)&65535)+(S.i(T)&65535),_=(R>>>16)+(this.i(T)>>>16)+(S.i(T)>>>16);I=_>>>16,R&=65535,_&=65535,w[T]=_<<16|R}return new o(w,w[w.length-1]&-2147483648?-1:0)};function x(S,v){return S.add(A(v))}n.j=function(S){if(k(this)||k(S))return g;if(M(this))return M(S)?A(this).j(A(S)):A(A(this).j(S));if(M(S))return A(this.j(A(S)));if(0>this.l(b)&&0>S.l(b))return d(this.m()*S.m());for(var v=this.g.length+S.g.length,w=[],I=0;I<2*v;I++)w[I]=0;for(I=0;I<this.g.length;I++)for(var T=0;T<S.g.length;T++){var R=this.i(I)>>>16,_=this.i(I)&65535,ce=S.i(T)>>>16,ue=S.i(T)&65535;w[2*I+2*T]+=_*ue,O(w,2*I+2*T),w[2*I+2*T+1]+=R*ue,O(w,2*I+2*T+1),w[2*I+2*T+1]+=_*ce,O(w,2*I+2*T+1),w[2*I+2*T+2]+=R*ce,O(w,2*I+2*T+2)}for(I=0;I<v;I++)w[I]=w[2*I+1]<<16|w[2*I];for(I=v;I<2*v;I++)w[I]=0;return new o(w,0)};function O(S,v){for(;(S[v]&65535)!=S[v];)S[v+1]+=S[v]>>>16,S[v]&=65535,v++}function B(S,v){this.g=S,this.h=v}function W(S,v){if(k(v))throw Error("division by zero");if(k(S))return new B(g,g);if(M(S))return v=W(A(S),v),new B(A(v.g),A(v.h));if(M(v))return v=W(S,A(v)),new B(A(v.g),v.h);if(30<S.g.length){if(M(S)||M(v))throw Error("slowDivide_ only works with positive integers.");for(var w=m,I=v;0>=I.l(S);)w=X(w),I=X(I);var T=G(w,1),R=G(I,1);for(I=G(I,2),w=G(w,2);!k(I);){var _=R.add(I);0>=_.l(S)&&(T=T.add(w),R=_),I=G(I,1),w=G(w,1)}return v=x(S,T.j(v)),new B(T,v)}for(T=g;0<=S.l(v);){for(w=Math.max(1,Math.floor(S.m()/v.m())),I=Math.ceil(Math.log(w)/Math.LN2),I=48>=I?1:Math.pow(2,I-48),R=d(w),_=R.j(v);M(_)||0<_.l(S);)w-=I,R=d(w),_=R.j(v);k(R)&&(R=m),T=T.add(R),S=x(S,_)}return new B(T,S)}n.A=function(S){return W(this,S).h},n.and=function(S){for(var v=Math.max(this.g.length,S.g.length),w=[],I=0;I<v;I++)w[I]=this.i(I)&S.i(I);return new o(w,this.h&S.h)},n.or=function(S){for(var v=Math.max(this.g.length,S.g.length),w=[],I=0;I<v;I++)w[I]=this.i(I)|S.i(I);return new o(w,this.h|S.h)},n.xor=function(S){for(var v=Math.max(this.g.length,S.g.length),w=[],I=0;I<v;I++)w[I]=this.i(I)^S.i(I);return new o(w,this.h^S.h)};function X(S){for(var v=S.g.length+1,w=[],I=0;I<v;I++)w[I]=S.i(I)<<1|S.i(I-1)>>>31;return new o(w,S.h)}function G(S,v){var w=v>>5;v%=32;for(var I=S.g.length-w,T=[],R=0;R<I;R++)T[R]=0<v?S.i(R+w)>>>v|S.i(R+w+1)<<32-v:S.i(R+w);return new o(T,S.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Bd=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=f,ur=o}).apply(typeof Cu<"u"?Cu:typeof self<"u"?self:typeof window<"u"?window:{});var Li=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var $d,Rs,jd,Yi,Ga,zd,qd,Wd;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,h,p){return a==Array.prototype||a==Object.prototype||(a[h]=p.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Li=="object"&&Li];for(var h=0;h<a.length;++h){var p=a[h];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var r=t(this);function s(a,h){if(h)e:{var p=r;a=a.split(".");for(var y=0;y<a.length-1;y++){var P=a[y];if(!(P in p))break e;p=p[P]}a=a[a.length-1],y=p[a],h=h(y),h!=y&&h!=null&&e(p,a,{configurable:!0,writable:!0,value:h})}}function i(a,h){a instanceof String&&(a+="");var p=0,y=!1,P={next:function(){if(!y&&p<a.length){var C=p++;return{value:h(C,a[C]),done:!1}}return y=!0,{done:!0,value:void 0}}};return P[Symbol.iterator]=function(){return P},P}s("Array.prototype.values",function(a){return a||function(){return i(this,function(h,p){return p})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},c=this||self;function l(a){var h=typeof a;return h=h!="object"?h:a?Array.isArray(a)?"array":h:"null",h=="array"||h=="object"&&typeof a.length=="number"}function d(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function f(a,h,p){return a.call.apply(a.bind,arguments)}function g(a,h,p){if(!a)throw Error();if(2<arguments.length){var y=Array.prototype.slice.call(arguments,2);return function(){var P=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(P,y),a.apply(h,P)}}return function(){return a.apply(h,arguments)}}function m(a,h,p){return m=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:g,m.apply(null,arguments)}function b(a,h){var p=Array.prototype.slice.call(arguments,1);return function(){var y=p.slice();return y.push.apply(y,arguments),a.apply(this,y)}}function k(a,h){function p(){}p.prototype=h.prototype,a.aa=h.prototype,a.prototype=new p,a.prototype.constructor=a,a.Qb=function(y,P,C){for(var U=Array(arguments.length-2),Ee=2;Ee<arguments.length;Ee++)U[Ee-2]=arguments[Ee];return h.prototype[P].apply(y,U)}}function M(a){const h=a.length;if(0<h){const p=Array(h);for(let y=0;y<h;y++)p[y]=a[y];return p}return[]}function A(a,h){for(let p=1;p<arguments.length;p++){const y=arguments[p];if(l(y)){const P=a.length||0,C=y.length||0;a.length=P+C;for(let U=0;U<C;U++)a[P+U]=y[U]}else a.push(y)}}class x{constructor(h,p){this.i=h,this.j=p,this.h=0,this.g=null}get(){let h;return 0<this.h?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function O(a){return/^[\s\xa0]*$/.test(a)}function B(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function W(a){return W[" "](a),a}W[" "]=function(){};var X=B().indexOf("Gecko")!=-1&&!(B().toLowerCase().indexOf("webkit")!=-1&&B().indexOf("Edge")==-1)&&!(B().indexOf("Trident")!=-1||B().indexOf("MSIE")!=-1)&&B().indexOf("Edge")==-1;function G(a,h,p){for(const y in a)h.call(p,a[y],y,a)}function S(a,h){for(const p in a)h.call(void 0,a[p],p,a)}function v(a){const h={};for(const p in a)h[p]=a[p];return h}const w="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function I(a,h){let p,y;for(let P=1;P<arguments.length;P++){y=arguments[P];for(p in y)a[p]=y[p];for(let C=0;C<w.length;C++)p=w[C],Object.prototype.hasOwnProperty.call(y,p)&&(a[p]=y[p])}}function T(a){var h=1;a=a.split(":");const p=[];for(;0<h&&a.length;)p.push(a.shift()),h--;return a.length&&p.push(a.join(":")),p}function R(a){c.setTimeout(()=>{throw a},0)}function _(){var a=Lt;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class ce{constructor(){this.h=this.g=null}add(h,p){const y=ue.get();y.set(h,p),this.h?this.h.next=y:this.g=y,this.h=y}}var ue=new x(()=>new Qe,a=>a.reset());class Qe{constructor(){this.next=this.g=this.h=null}set(h,p){this.h=h,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let xe,rt=!1,Lt=new ce,At=()=>{const a=c.Promise.resolve(void 0);xe=()=>{a.then($)}};var $=()=>{for(var a;a=_();){try{a.h.call(a.g)}catch(p){R(p)}var h=ue;h.j(a),100>h.h&&(h.h++,a.next=h.g,h.g=a)}rt=!1};function te(){this.s=this.s,this.C=this.C}te.prototype.s=!1,te.prototype.ma=function(){this.s||(this.s=!0,this.N())},te.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function oe(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}oe.prototype.h=function(){this.defaultPrevented=!0};var ae=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const p=()=>{};c.addEventListener("test",p,h),c.removeEventListener("test",p,h)}catch{}return a}();function _t(a,h){if(oe.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var p=this.type=a.type,y=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget){if(X){e:{try{W(h.nodeName);var P=!0;break e}catch{}P=!1}P||(h=null)}}else p=="mouseover"?h=a.fromElement:p=="mouseout"&&(h=a.toElement);this.relatedTarget=h,y?(this.clientX=y.clientX!==void 0?y.clientX:y.pageX,this.clientY=y.clientY!==void 0?y.clientY:y.pageY,this.screenX=y.screenX||0,this.screenY=y.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:We[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&_t.aa.h.call(this)}}k(_t,oe);var We={2:"touch",3:"pen",4:"mouse"};_t.prototype.h=function(){_t.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var ve="closure_listenable_"+(1e6*Math.random()|0),st=0;function it(a,h,p,y,P){this.listener=a,this.proxy=null,this.src=h,this.type=p,this.capture=!!y,this.ha=P,this.key=++st,this.da=this.fa=!1}function Dt(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Yt(a){this.src=a,this.g={},this.h=0}Yt.prototype.add=function(a,h,p,y,P){var C=a.toString();a=this.g[C],a||(a=this.g[C]=[],this.h++);var U=Kn(a,h,y,P);return-1<U?(h=a[U],p||(h.fa=!1)):(h=new it(h,this.src,C,!!y,P),h.fa=p,a.push(h)),h};function Gn(a,h){var p=h.type;if(p in a.g){var y=a.g[p],P=Array.prototype.indexOf.call(y,h,void 0),C;(C=0<=P)&&Array.prototype.splice.call(y,P,1),C&&(Dt(h),a.g[p].length==0&&(delete a.g[p],a.h--))}}function Kn(a,h,p,y){for(var P=0;P<a.length;++P){var C=a[P];if(!C.da&&C.listener==h&&C.capture==!!p&&C.ha==y)return P}return-1}var Ir="closure_lm_"+(1e6*Math.random()|0),Qn={};function gi(a,h,p,y,P){if(Array.isArray(h)){for(var C=0;C<h.length;C++)gi(a,h[C],p,y,P);return null}return p=yi(p),a&&a[ve]?a.K(h,p,d(y)?!!y.capture:!1,P):_i(a,h,p,!1,y,P)}function _i(a,h,p,y,P,C){if(!h)throw Error("Invalid event type");var U=d(P)?!!P.capture:!!P,Ee=Xn(a);if(Ee||(a[Ir]=Ee=new Yt(a)),p=Ee.add(h,p,y,U,C),p.proxy)return p;if(y=Re(),p.proxy=y,y.src=a,y.listener=p,a.addEventListener)ae||(P=U),P===void 0&&(P=!1),a.addEventListener(h.toString(),y,P);else if(a.attachEvent)a.attachEvent(He(h.toString()),y);else if(a.addListener&&a.removeListener)a.addListener(y);else throw Error("addEventListener and attachEvent are unavailable.");return p}function Re(){function a(p){return h.call(a.src,a.listener,p)}const h=Yn;return a}function vn(a,h,p,y,P){if(Array.isArray(h))for(var C=0;C<h.length;C++)vn(a,h[C],p,y,P);else y=d(y)?!!y.capture:!!y,p=yi(p),a&&a[ve]?(a=a.i,h=String(h).toString(),h in a.g&&(C=a.g[h],p=Kn(C,p,y,P),-1<p&&(Dt(C[p]),Array.prototype.splice.call(C,p,1),C.length==0&&(delete a.g[h],a.h--)))):a&&(a=Xn(a))&&(h=a.g[h.toString()],a=-1,h&&(a=Kn(h,p,y,P)),(p=-1<a?h[a]:null)&&we(p))}function we(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[ve])Gn(h.i,a);else{var p=a.type,y=a.proxy;h.removeEventListener?h.removeEventListener(p,y,a.capture):h.detachEvent?h.detachEvent(He(p),y):h.addListener&&h.removeListener&&h.removeListener(y),(p=Xn(h))?(Gn(p,a),p.h==0&&(p.src=null,h[Ir]=null)):Dt(a)}}}function He(a){return a in Qn?Qn[a]:Qn[a]="on"+a}function Yn(a,h){if(a.da)a=!0;else{h=new _t(h,this);var p=a.listener,y=a.ha||a.src;a.fa&&we(a),a=p.call(y,h)}return a}function Xn(a){return a=a[Ir],a instanceof Yt?a:null}var Ar="__closure_events_fn_"+(1e9*Math.random()>>>0);function yi(a){return typeof a=="function"?a:(a[Ar]||(a[Ar]=function(h){return a.handleEvent(h)}),a[Ar])}function Te(){te.call(this),this.i=new Yt(this),this.M=this,this.F=null}k(Te,te),Te.prototype[ve]=!0,Te.prototype.removeEventListener=function(a,h,p,y){vn(this,a,h,p,y)};function Me(a,h){var p,y=a.F;if(y)for(p=[];y;y=y.F)p.push(y);if(a=a.M,y=h.type||h,typeof h=="string")h=new oe(h,a);else if(h instanceof oe)h.target=h.target||a;else{var P=h;h=new oe(y,a),I(h,P)}if(P=!0,p)for(var C=p.length-1;0<=C;C--){var U=h.g=p[C];P=Fe(U,y,!0,h)&&P}if(U=h.g=a,P=Fe(U,y,!0,h)&&P,P=Fe(U,y,!1,h)&&P,p)for(C=0;C<p.length;C++)U=h.g=p[C],P=Fe(U,y,!1,h)&&P}Te.prototype.N=function(){if(Te.aa.N.call(this),this.i){var a=this.i,h;for(h in a.g){for(var p=a.g[h],y=0;y<p.length;y++)Dt(p[y]);delete a.g[h],a.h--}}this.F=null},Te.prototype.K=function(a,h,p,y){return this.i.add(String(a),h,!1,p,y)},Te.prototype.L=function(a,h,p,y){return this.i.add(String(a),h,!0,p,y)};function Fe(a,h,p,y){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();for(var P=!0,C=0;C<h.length;++C){var U=h[C];if(U&&!U.da&&U.capture==p){var Ee=U.listener,Xe=U.ha||U.src;U.fa&&Gn(a.i,U),P=Ee.call(Xe,y)!==!1&&P}}return P&&!y.defaultPrevented}function dt(a,h,p){if(typeof a=="function")p&&(a=m(a,p));else if(a&&typeof a.handleEvent=="function")a=m(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(h)?-1:c.setTimeout(a,h||0)}function Sr(a){a.g=dt(()=>{a.g=null,a.i&&(a.i=!1,Sr(a))},a.l);const h=a.h;a.h=null,a.m.apply(null,h)}class ss extends te{constructor(h,p){super(),this.m=h,this.l=p,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:Sr(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Se(a){te.call(this),this.h=a,this.g={}}k(Se,te);var Jn=[];function is(a){G(a.g,function(h,p){this.g.hasOwnProperty(p)&&we(h)},a),a.g={}}Se.prototype.N=function(){Se.aa.N.call(this),is(this)},Se.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var En=c.JSON.stringify,vi=c.JSON.parse,fa=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function xt(){}xt.prototype.h=null;function yt(a){return a.h||(a.h=a.i())}function bn(){}var Ft={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Zn(){oe.call(this,"d")}k(Zn,oe);function Rr(){oe.call(this,"c")}k(Rr,oe);var Xt={},er=null;function Ut(){return er=er||new Te}Xt.La="serverreachability";function os(a){oe.call(this,Xt.La,a)}k(os,oe);function Q(a){const h=Ut();Me(h,new os(h))}Xt.STAT_EVENT="statevent";function as(a,h){oe.call(this,Xt.STAT_EVENT,a),this.stat=h}k(as,oe);function ke(a){const h=Ut();Me(h,new as(h,a))}Xt.Ma="timingevent";function Ei(a,h){oe.call(this,Xt.Ma,a),this.size=h}k(Ei,oe);function wn(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},h)}function Mt(){this.g=!0}Mt.prototype.xa=function(){this.g=!1};function cs(a,h,p,y,P,C){a.info(function(){if(a.g)if(C)for(var U="",Ee=C.split("&"),Xe=0;Xe<Ee.length;Xe++){var pe=Ee[Xe].split("=");if(1<pe.length){var at=pe[0];pe=pe[1];var ct=at.split("_");U=2<=ct.length&&ct[1]=="type"?U+(at+"="+pe+"&"):U+(at+"=redacted&")}}else U=null;else U=C;return"XMLHTTP REQ ("+y+") [attempt "+P+"]: "+h+`
`+p+`
`+U})}function ls(a,h,p,y,P,C,U){a.info(function(){return"XMLHTTP RESP ("+y+") [ attempt "+P+"]: "+h+`
`+p+`
`+C+" "+U})}function Jt(a,h,p,y){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+bi(a,p)+(y?" "+y:"")})}function us(a,h){a.info(function(){return"TIMEOUT: "+h})}Mt.prototype.info=function(){};function bi(a,h){if(!a.g)return h;if(!h)return null;try{var p=JSON.parse(h);if(p){for(a=0;a<p.length;a++)if(Array.isArray(p[a])){var y=p[a];if(!(2>y.length)){var P=y[1];if(Array.isArray(P)&&!(1>P.length)){var C=P[0];if(C!="noop"&&C!="stop"&&C!="close")for(var U=1;U<P.length;U++)P[U]=""}}}}return En(p)}catch{return h}}var ot={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},wi={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Zt;function Tn(){}k(Tn,xt),Tn.prototype.g=function(){return new XMLHttpRequest},Tn.prototype.i=function(){return{}},Zt=new Tn;function vt(a,h,p,y){this.j=a,this.i=h,this.l=p,this.R=y||1,this.U=new Se(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new hs}function hs(){this.i=null,this.g="",this.h=!1}var kr={},Pr={};function Bt(a,h,p){a.L=1,a.v=Si(nn(h)),a.m=p,a.P=!0,ds(a,null)}function ds(a,h){a.F=Date.now(),$t(a),a.A=nn(a.v);var p=a.A,y=a.R;Array.isArray(y)||(y=[String(y)]),Ll(p.i,"t",y),a.C=0,p=a.j.J,a.h=new hs,a.g=eu(a.j,p?h:null,!a.m),0<a.O&&(a.M=new ss(m(a.Y,a,a.g),a.O)),h=a.U,p=a.g,y=a.ca;var P="readystatechange";Array.isArray(P)||(P&&(Jn[0]=P.toString()),P=Jn);for(var C=0;C<P.length;C++){var U=gi(p,P[C],y||h.handleEvent,!1,h.h||h);if(!U)break;h.g[U.key]=U}h=a.H?v(a.H):{},a.m?(a.u||(a.u="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,h)):(a.u="GET",a.g.ea(a.A,a.u,null,h)),Q(),cs(a.i,a.u,a.A,a.l,a.R,a.m)}vt.prototype.ca=function(a){a=a.target;const h=this.M;h&&rn(a)==3?h.j():this.Y(a)},vt.prototype.Y=function(a){try{if(a==this.g)e:{const ct=rn(this.g);var h=this.g.Ba();const Nr=this.g.Z();if(!(3>ct)&&(ct!=3||this.g&&(this.h.h||this.g.oa()||zl(this.g)))){this.J||ct!=4||h==7||(h==8||0>=Nr?Q(3):Q(2)),Dr(this);var p=this.g.Z();this.X=p;t:if(Vt(this)){var y=zl(this.g);a="";var P=y.length,C=rn(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){en(this),tr(this);var U="";break t}this.h.i=new c.TextDecoder}for(h=0;h<P;h++)this.h.h=!0,a+=this.h.i.decode(y[h],{stream:!(C&&h==P-1)});y.length=0,this.h.g+=a,this.C=0,U=this.h.g}else U=this.g.oa();if(this.o=p==200,ls(this.i,this.u,this.A,this.l,this.R,ct,p),this.o){if(this.T&&!this.K){t:{if(this.g){var Ee,Xe=this.g;if((Ee=Xe.g?Xe.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!O(Ee)){var pe=Ee;break t}}pe=null}if(p=pe)Jt(this.i,this.l,p,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,fs(this,p);else{this.o=!1,this.s=3,ke(12),en(this),tr(this);break e}}if(this.P){p=!0;let Nt;for(;!this.J&&this.C<U.length;)if(Nt=Ti(this,U),Nt==Pr){ct==4&&(this.s=4,ke(14),p=!1),Jt(this.i,this.l,null,"[Incomplete Response]");break}else if(Nt==kr){this.s=4,ke(15),Jt(this.i,this.l,U,"[Invalid Chunk]"),p=!1;break}else Jt(this.i,this.l,Nt,null),fs(this,Nt);if(Vt(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ct!=4||U.length!=0||this.h.h||(this.s=1,ke(16),p=!1),this.o=this.o&&p,!p)Jt(this.i,this.l,U,"[Invalid Chunked Response]"),en(this),tr(this);else if(0<U.length&&!this.W){this.W=!0;var at=this.j;at.g==this&&at.ba&&!at.M&&(at.j.info("Great, no buffering proxy detected. Bytes received: "+U.length),_a(at),at.M=!0,ke(11))}}else Jt(this.i,this.l,U,null),fs(this,U);ct==4&&en(this),this.o&&!this.J&&(ct==4?Yl(this.j,this):(this.o=!1,$t(this)))}else Wm(this.g),p==400&&0<U.indexOf("Unknown SID")?(this.s=3,ke(12)):(this.s=0,ke(13)),en(this),tr(this)}}}catch{}finally{}};function Vt(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Ti(a,h){var p=a.C,y=h.indexOf(`
`,p);return y==-1?Pr:(p=Number(h.substring(p,y)),isNaN(p)?kr:(y+=1,y+p>h.length?Pr:(h=h.slice(y,y+p),a.C=y+p,h)))}vt.prototype.cancel=function(){this.J=!0,en(this)};function $t(a){a.S=Date.now()+a.I,Cr(a,a.I)}function Cr(a,h){if(a.B!=null)throw Error("WatchDog timer not null");a.B=wn(m(a.ba,a),h)}function Dr(a){a.B&&(c.clearTimeout(a.B),a.B=null)}vt.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(us(this.i,this.A),this.L!=2&&(Q(),ke(17)),en(this),this.s=2,tr(this)):Cr(this,this.S-a)};function tr(a){a.j.G==0||a.J||Yl(a.j,a)}function en(a){Dr(a);var h=a.M;h&&typeof h.ma=="function"&&h.ma(),a.M=null,is(a.U),a.g&&(h=a.g,a.g=null,h.abort(),h.ma())}function fs(a,h){try{var p=a.j;if(p.G!=0&&(p.g==a||D(p.h,a))){if(!a.K&&D(p.h,a)&&p.G==3){try{var y=p.Da.g.parse(h)}catch{y=null}if(Array.isArray(y)&&y.length==3){var P=y;if(P[0]==0){e:if(!p.u){if(p.g)if(p.g.F+3e3<a.F)Mi(p),Ci(p);else break e;ga(p),ke(18)}}else p.za=P[1],0<p.za-p.T&&37500>P[2]&&p.F&&p.v==0&&!p.C&&(p.C=wn(m(p.Za,p),6e3));if(1>=E(p.h)&&p.ca){try{p.ca()}catch{}p.ca=void 0}}else rr(p,11)}else if((a.K||p.g==a)&&Mi(p),!O(h))for(P=p.Da.g.parse(h),h=0;h<P.length;h++){let pe=P[h];if(p.T=pe[0],pe=pe[1],p.G==2)if(pe[0]=="c"){p.K=pe[1],p.ia=pe[2];const at=pe[3];at!=null&&(p.la=at,p.j.info("VER="+p.la));const ct=pe[4];ct!=null&&(p.Aa=ct,p.j.info("SVER="+p.Aa));const Nr=pe[5];Nr!=null&&typeof Nr=="number"&&0<Nr&&(y=1.5*Nr,p.L=y,p.j.info("backChannelRequestTimeoutMs_="+y)),y=p;const Nt=a.g;if(Nt){const Ni=Nt.g?Nt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Ni){var C=y.h;C.g||Ni.indexOf("spdy")==-1&&Ni.indexOf("quic")==-1&&Ni.indexOf("h2")==-1||(C.j=C.l,C.g=new Set,C.h&&(j(C,C.h),C.h=null))}if(y.D){const ya=Nt.g?Nt.g.getResponseHeader("X-HTTP-Session-Id"):null;ya&&(y.ya=ya,Ie(y.I,y.D,ya))}}p.G=3,p.l&&p.l.ua(),p.ba&&(p.R=Date.now()-a.F,p.j.info("Handshake RTT: "+p.R+"ms")),y=p;var U=a;if(y.qa=Zl(y,y.J?y.ia:null,y.W),U.K){Ye(y.h,U);var Ee=U,Xe=y.L;Xe&&(Ee.I=Xe),Ee.B&&(Dr(Ee),$t(Ee)),y.g=U}else Kl(y);0<p.i.length&&Di(p)}else pe[0]!="stop"&&pe[0]!="close"||rr(p,7);else p.G==3&&(pe[0]=="stop"||pe[0]=="close"?pe[0]=="stop"?rr(p,7):ma(p):pe[0]!="noop"&&p.l&&p.l.ta(pe),p.v=0)}}Q(4)}catch{}}var In=class{constructor(a,h){this.g=a,this.map=h}};function ps(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function tn(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function E(a){return a.h?1:a.g?a.g.size:0}function D(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function j(a,h){a.g?a.g.add(h):a.h=h}function Ye(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}ps.prototype.cancel=function(){if(this.i=Pl(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function Pl(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let h=a.i;for(const p of a.g.values())h=h.concat(p.D);return h}return M(a.i)}function Cm(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(l(a)){for(var h=[],p=a.length,y=0;y<p;y++)h.push(a[y]);return h}h=[],p=0;for(y in a)h[p++]=a[y];return h}function Dm(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(l(a)||typeof a=="string"){var h=[];a=a.length;for(var p=0;p<a;p++)h.push(p);return h}h=[],p=0;for(const y in a)h[p++]=y;return h}}}function Cl(a,h){if(a.forEach&&typeof a.forEach=="function")a.forEach(h,void 0);else if(l(a)||typeof a=="string")Array.prototype.forEach.call(a,h,void 0);else for(var p=Dm(a),y=Cm(a),P=y.length,C=0;C<P;C++)h.call(void 0,y[C],p&&p[C],a)}var Dl=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Mm(a,h){if(a){a=a.split("&");for(var p=0;p<a.length;p++){var y=a[p].indexOf("="),P=null;if(0<=y){var C=a[p].substring(0,y);P=a[p].substring(y+1)}else C=a[p];h(C,P?decodeURIComponent(P.replace(/\+/g," ")):"")}}}function nr(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof nr){this.h=a.h,Ii(this,a.j),this.o=a.o,this.g=a.g,Ai(this,a.s),this.l=a.l;var h=a.i,p=new _s;p.i=h.i,h.g&&(p.g=new Map(h.g),p.h=h.h),Ml(this,p),this.m=a.m}else a&&(h=String(a).match(Dl))?(this.h=!1,Ii(this,h[1]||"",!0),this.o=ms(h[2]||""),this.g=ms(h[3]||"",!0),Ai(this,h[4]),this.l=ms(h[5]||"",!0),Ml(this,h[6]||"",!0),this.m=ms(h[7]||"")):(this.h=!1,this.i=new _s(null,this.h))}nr.prototype.toString=function(){var a=[],h=this.j;h&&a.push(gs(h,Vl,!0),":");var p=this.g;return(p||h=="file")&&(a.push("//"),(h=this.o)&&a.push(gs(h,Vl,!0),"@"),a.push(encodeURIComponent(String(p)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.s,p!=null&&a.push(":",String(p))),(p=this.l)&&(this.g&&p.charAt(0)!="/"&&a.push("/"),a.push(gs(p,p.charAt(0)=="/"?Om:Nm,!0))),(p=this.i.toString())&&a.push("?",p),(p=this.m)&&a.push("#",gs(p,xm)),a.join("")};function nn(a){return new nr(a)}function Ii(a,h,p){a.j=p?ms(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function Ai(a,h){if(h){if(h=Number(h),isNaN(h)||0>h)throw Error("Bad port number "+h);a.s=h}else a.s=null}function Ml(a,h,p){h instanceof _s?(a.i=h,Fm(a.i,a.h)):(p||(h=gs(h,Lm)),a.i=new _s(h,a.h))}function Ie(a,h,p){a.i.set(h,p)}function Si(a){return Ie(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function ms(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function gs(a,h,p){return typeof a=="string"?(a=encodeURI(a).replace(h,Vm),p&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Vm(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Vl=/[#\/\?@]/g,Nm=/[#\?:]/g,Om=/[#\?]/g,Lm=/[#\?@]/g,xm=/#/g;function _s(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function An(a){a.g||(a.g=new Map,a.h=0,a.i&&Mm(a.i,function(h,p){a.add(decodeURIComponent(h.replace(/\+/g," ")),p)}))}n=_s.prototype,n.add=function(a,h){An(this),this.i=null,a=Mr(this,a);var p=this.g.get(a);return p||this.g.set(a,p=[]),p.push(h),this.h+=1,this};function Nl(a,h){An(a),h=Mr(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function Ol(a,h){return An(a),h=Mr(a,h),a.g.has(h)}n.forEach=function(a,h){An(this),this.g.forEach(function(p,y){p.forEach(function(P){a.call(h,P,y,this)},this)},this)},n.na=function(){An(this);const a=Array.from(this.g.values()),h=Array.from(this.g.keys()),p=[];for(let y=0;y<h.length;y++){const P=a[y];for(let C=0;C<P.length;C++)p.push(h[y])}return p},n.V=function(a){An(this);let h=[];if(typeof a=="string")Ol(this,a)&&(h=h.concat(this.g.get(Mr(this,a))));else{a=Array.from(this.g.values());for(let p=0;p<a.length;p++)h=h.concat(a[p])}return h},n.set=function(a,h){return An(this),this.i=null,a=Mr(this,a),Ol(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},n.get=function(a,h){return a?(a=this.V(a),0<a.length?String(a[0]):h):h};function Ll(a,h,p){Nl(a,h),0<p.length&&(a.i=null,a.g.set(Mr(a,h),M(p)),a.h+=p.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],h=Array.from(this.g.keys());for(var p=0;p<h.length;p++){var y=h[p];const C=encodeURIComponent(String(y)),U=this.V(y);for(y=0;y<U.length;y++){var P=C;U[y]!==""&&(P+="="+encodeURIComponent(String(U[y]))),a.push(P)}}return this.i=a.join("&")};function Mr(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function Fm(a,h){h&&!a.j&&(An(a),a.i=null,a.g.forEach(function(p,y){var P=y.toLowerCase();y!=P&&(Nl(this,y),Ll(this,P,p))},a)),a.j=h}function Um(a,h){const p=new Mt;if(c.Image){const y=new Image;y.onload=b(Sn,p,"TestLoadImage: loaded",!0,h,y),y.onerror=b(Sn,p,"TestLoadImage: error",!1,h,y),y.onabort=b(Sn,p,"TestLoadImage: abort",!1,h,y),y.ontimeout=b(Sn,p,"TestLoadImage: timeout",!1,h,y),c.setTimeout(function(){y.ontimeout&&y.ontimeout()},1e4),y.src=a}else h(!1)}function Bm(a,h){const p=new Mt,y=new AbortController,P=setTimeout(()=>{y.abort(),Sn(p,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:y.signal}).then(C=>{clearTimeout(P),C.ok?Sn(p,"TestPingServer: ok",!0,h):Sn(p,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(P),Sn(p,"TestPingServer: error",!1,h)})}function Sn(a,h,p,y,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),y(p)}catch{}}function $m(){this.g=new fa}function jm(a,h,p){const y=p||"";try{Cl(a,function(P,C){let U=P;d(P)&&(U=En(P)),h.push(y+C+"="+encodeURIComponent(U))})}catch(P){throw h.push(y+"type="+encodeURIComponent("_badmap")),P}}function Ri(a){this.l=a.Ub||null,this.j=a.eb||!1}k(Ri,xt),Ri.prototype.g=function(){return new ki(this.l,this.j)},Ri.prototype.i=function(a){return function(){return a}}({});function ki(a,h){Te.call(this),this.D=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}k(ki,Te),n=ki.prototype,n.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=h,this.readyState=1,vs(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const h={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(h.body=a),(this.D||c).fetch(new Request(this.A,h)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,ys(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,vs(this)),this.g&&(this.readyState=3,vs(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;xl(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function xl(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.v.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?ys(this):vs(this),this.readyState==3&&xl(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,ys(this))},n.Qa=function(a){this.g&&(this.response=a,ys(this))},n.ga=function(){this.g&&ys(this)};function ys(a){a.readyState=4,a.l=null,a.j=null,a.v=null,vs(a)}n.setRequestHeader=function(a,h){this.u.append(a,h)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],h=this.h.entries();for(var p=h.next();!p.done;)p=p.value,a.push(p[0]+": "+p[1]),p=h.next();return a.join(`\r
`)};function vs(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(ki.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Fl(a){let h="";return G(a,function(p,y){h+=y,h+=":",h+=p,h+=`\r
`}),h}function pa(a,h,p){e:{for(y in p){var y=!1;break e}y=!0}y||(p=Fl(p),typeof a=="string"?p!=null&&encodeURIComponent(String(p)):Ie(a,h,p))}function Ve(a){Te.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}k(Ve,Te);var zm=/^https?$/i,qm=["POST","PUT"];n=Ve.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,h,p,y){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Zt.g(),this.v=this.o?yt(this.o):yt(Zt),this.g.onreadystatechange=m(this.Ea,this);try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(C){Ul(this,C);return}if(a=p||"",p=new Map(this.headers),y)if(Object.getPrototypeOf(y)===Object.prototype)for(var P in y)p.set(P,y[P]);else if(typeof y.keys=="function"&&typeof y.get=="function")for(const C of y.keys())p.set(C,y.get(C));else throw Error("Unknown input type for opt_headers: "+String(y));y=Array.from(p.keys()).find(C=>C.toLowerCase()=="content-type"),P=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(qm,h,void 0))||y||P||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[C,U]of p)this.g.setRequestHeader(C,U);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{jl(this),this.u=!0,this.g.send(a),this.u=!1}catch(C){Ul(this,C)}};function Ul(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.m=5,Bl(a),Pi(a)}function Bl(a){a.A||(a.A=!0,Me(a,"complete"),Me(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,Me(this,"complete"),Me(this,"abort"),Pi(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Pi(this,!0)),Ve.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?$l(this):this.bb())},n.bb=function(){$l(this)};function $l(a){if(a.h&&typeof o<"u"&&(!a.v[1]||rn(a)!=4||a.Z()!=2)){if(a.u&&rn(a)==4)dt(a.Ea,0,a);else if(Me(a,"readystatechange"),rn(a)==4){a.h=!1;try{const U=a.Z();e:switch(U){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var p;if(!(p=h)){var y;if(y=U===0){var P=String(a.D).match(Dl)[1]||null;!P&&c.self&&c.self.location&&(P=c.self.location.protocol.slice(0,-1)),y=!zm.test(P?P.toLowerCase():"")}p=y}if(p)Me(a,"complete"),Me(a,"success");else{a.m=6;try{var C=2<rn(a)?a.g.statusText:""}catch{C=""}a.l=C+" ["+a.Z()+"]",Bl(a)}}finally{Pi(a)}}}}function Pi(a,h){if(a.g){jl(a);const p=a.g,y=a.v[0]?()=>{}:null;a.g=null,a.v=null,h||Me(a,"ready");try{p.onreadystatechange=y}catch{}}}function jl(a){a.I&&(c.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function rn(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<rn(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),vi(h)}};function zl(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function Wm(a){const h={};a=(a.g&&2<=rn(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let y=0;y<a.length;y++){if(O(a[y]))continue;var p=T(a[y]);const P=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();const C=h[P]||[];h[P]=C,C.push(p)}S(h,function(y){return y.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Es(a,h,p){return p&&p.internalChannelParams&&p.internalChannelParams[a]||h}function ql(a){this.Aa=0,this.i=[],this.j=new Mt,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Es("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Es("baseRetryDelayMs",5e3,a),this.cb=Es("retryDelaySeedMs",1e4,a),this.Wa=Es("forwardChannelMaxRetries",2,a),this.wa=Es("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new ps(a&&a.concurrentRequestLimit),this.Da=new $m,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=ql.prototype,n.la=8,n.G=1,n.connect=function(a,h,p,y){ke(0),this.W=a,this.H=h||{},p&&y!==void 0&&(this.H.OSID=p,this.H.OAID=y),this.F=this.X,this.I=Zl(this,null,this.W),Di(this)};function ma(a){if(Wl(a),a.G==3){var h=a.U++,p=nn(a.I);if(Ie(p,"SID",a.K),Ie(p,"RID",h),Ie(p,"TYPE","terminate"),bs(a,p),h=new vt(a,a.j,h),h.L=2,h.v=Si(nn(p)),p=!1,c.navigator&&c.navigator.sendBeacon)try{p=c.navigator.sendBeacon(h.v.toString(),"")}catch{}!p&&c.Image&&(new Image().src=h.v,p=!0),p||(h.g=eu(h.j,null),h.g.ea(h.v)),h.F=Date.now(),$t(h)}Jl(a)}function Ci(a){a.g&&(_a(a),a.g.cancel(),a.g=null)}function Wl(a){Ci(a),a.u&&(c.clearTimeout(a.u),a.u=null),Mi(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function Di(a){if(!tn(a.h)&&!a.s){a.s=!0;var h=a.Ga;xe||At(),rt||(xe(),rt=!0),Lt.add(h,a),a.B=0}}function Hm(a,h){return E(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=h.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=wn(m(a.Ga,a,h),Xl(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const P=new vt(this,this.j,a);let C=this.o;if(this.S&&(C?(C=v(C),I(C,this.S)):C=this.S),this.m!==null||this.O||(P.H=C,C=null),this.P)e:{for(var h=0,p=0;p<this.i.length;p++){t:{var y=this.i[p];if("__data__"in y.map&&(y=y.map.__data__,typeof y=="string")){y=y.length;break t}y=void 0}if(y===void 0)break;if(h+=y,4096<h){h=p;break e}if(h===4096||p===this.i.length-1){h=p+1;break e}}h=1e3}else h=1e3;h=Gl(this,P,h),p=nn(this.I),Ie(p,"RID",a),Ie(p,"CVER",22),this.D&&Ie(p,"X-HTTP-Session-Id",this.D),bs(this,p),C&&(this.O?h="headers="+encodeURIComponent(String(Fl(C)))+"&"+h:this.m&&pa(p,this.m,C)),j(this.h,P),this.Ua&&Ie(p,"TYPE","init"),this.P?(Ie(p,"$req",h),Ie(p,"SID","null"),P.T=!0,Bt(P,p,null)):Bt(P,p,h),this.G=2}}else this.G==3&&(a?Hl(this,a):this.i.length==0||tn(this.h)||Hl(this))};function Hl(a,h){var p;h?p=h.l:p=a.U++;const y=nn(a.I);Ie(y,"SID",a.K),Ie(y,"RID",p),Ie(y,"AID",a.T),bs(a,y),a.m&&a.o&&pa(y,a.m,a.o),p=new vt(a,a.j,p,a.B+1),a.m===null&&(p.H=a.o),h&&(a.i=h.D.concat(a.i)),h=Gl(a,p,1e3),p.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),j(a.h,p),Bt(p,y,h)}function bs(a,h){a.H&&G(a.H,function(p,y){Ie(h,y,p)}),a.l&&Cl({},function(p,y){Ie(h,y,p)})}function Gl(a,h,p){p=Math.min(a.i.length,p);var y=a.l?m(a.l.Na,a.l,a):null;e:{var P=a.i;let C=-1;for(;;){const U=["count="+p];C==-1?0<p?(C=P[0].g,U.push("ofs="+C)):C=0:U.push("ofs="+C);let Ee=!0;for(let Xe=0;Xe<p;Xe++){let pe=P[Xe].g;const at=P[Xe].map;if(pe-=C,0>pe)C=Math.max(0,P[Xe].g-100),Ee=!1;else try{jm(at,U,"req"+pe+"_")}catch{y&&y(at)}}if(Ee){y=U.join("&");break e}}}return a=a.i.splice(0,p),h.D=a,y}function Kl(a){if(!a.g&&!a.u){a.Y=1;var h=a.Fa;xe||At(),rt||(xe(),rt=!0),Lt.add(h,a),a.v=0}}function ga(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=wn(m(a.Fa,a),Xl(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,Ql(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=wn(m(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,ke(10),Ci(this),Ql(this))};function _a(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function Ql(a){a.g=new vt(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var h=nn(a.qa);Ie(h,"RID","rpc"),Ie(h,"SID",a.K),Ie(h,"AID",a.T),Ie(h,"CI",a.F?"0":"1"),!a.F&&a.ja&&Ie(h,"TO",a.ja),Ie(h,"TYPE","xmlhttp"),bs(a,h),a.m&&a.o&&pa(h,a.m,a.o),a.L&&(a.g.I=a.L);var p=a.g;a=a.ia,p.L=1,p.v=Si(nn(h)),p.m=null,p.P=!0,ds(p,a)}n.Za=function(){this.C!=null&&(this.C=null,Ci(this),ga(this),ke(19))};function Mi(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Yl(a,h){var p=null;if(a.g==h){Mi(a),_a(a),a.g=null;var y=2}else if(D(a.h,h))p=h.D,Ye(a.h,h),y=1;else return;if(a.G!=0){if(h.o)if(y==1){p=h.m?h.m.length:0,h=Date.now()-h.F;var P=a.B;y=Ut(),Me(y,new Ei(y,p)),Di(a)}else Kl(a);else if(P=h.s,P==3||P==0&&0<h.X||!(y==1&&Hm(a,h)||y==2&&ga(a)))switch(p&&0<p.length&&(h=a.h,h.i=h.i.concat(p)),P){case 1:rr(a,5);break;case 4:rr(a,10);break;case 3:rr(a,6);break;default:rr(a,2)}}}function Xl(a,h){let p=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(p*=2),p*h}function rr(a,h){if(a.j.info("Error code "+h),h==2){var p=m(a.fb,a),y=a.Xa;const P=!y;y=new nr(y||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Ii(y,"https"),Si(y),P?Um(y.toString(),p):Bm(y.toString(),p)}else ke(2);a.G=0,a.l&&a.l.sa(h),Jl(a),Wl(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),ke(2)):(this.j.info("Failed to ping google.com"),ke(1))};function Jl(a){if(a.G=0,a.ka=[],a.l){const h=Pl(a.h);(h.length!=0||a.i.length!=0)&&(A(a.ka,h),A(a.ka,a.i),a.h.i.length=0,M(a.i),a.i.length=0),a.l.ra()}}function Zl(a,h,p){var y=p instanceof nr?nn(p):new nr(p);if(y.g!="")h&&(y.g=h+"."+y.g),Ai(y,y.s);else{var P=c.location;y=P.protocol,h=h?h+"."+P.hostname:P.hostname,P=+P.port;var C=new nr(null);y&&Ii(C,y),h&&(C.g=h),P&&Ai(C,P),p&&(C.l=p),y=C}return p=a.D,h=a.ya,p&&h&&Ie(y,p,h),Ie(y,"VER",a.la),bs(a,y),y}function eu(a,h,p){if(h&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Ca&&!a.pa?new Ve(new Ri({eb:p})):new Ve(a.pa),h.Ha(a.J),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function tu(){}n=tu.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Vi(){}Vi.prototype.g=function(a,h){return new St(a,h)};function St(a,h){Te.call(this),this.g=new ql(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.va&&(a?a["X-WebChannel-Client-Profile"]=h.va:a={"X-WebChannel-Client-Profile":h.va}),this.g.S=a,(a=h&&h.Sb)&&!O(a)&&(this.g.m=a),this.v=h&&h.supportsCrossDomainXhr||!1,this.u=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!O(h)&&(this.g.D=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new Vr(this)}k(St,Te),St.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},St.prototype.close=function(){ma(this.g)},St.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var p={};p.__data__=a,a=p}else this.u&&(p={},p.__data__=En(a),a=p);h.i.push(new In(h.Ya++,a)),h.G==3&&Di(h)},St.prototype.N=function(){this.g.l=null,delete this.j,ma(this.g),delete this.g,St.aa.N.call(this)};function nu(a){Zn.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(const p in h){a=p;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}k(nu,Zn);function ru(){Rr.call(this),this.status=1}k(ru,Rr);function Vr(a){this.g=a}k(Vr,tu),Vr.prototype.ua=function(){Me(this.g,"a")},Vr.prototype.ta=function(a){Me(this.g,new nu(a))},Vr.prototype.sa=function(a){Me(this.g,new ru)},Vr.prototype.ra=function(){Me(this.g,"b")},Vi.prototype.createWebChannel=Vi.prototype.g,St.prototype.send=St.prototype.o,St.prototype.open=St.prototype.m,St.prototype.close=St.prototype.close,Wd=function(){return new Vi},qd=function(){return Ut()},zd=Xt,Ga={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ot.NO_ERROR=0,ot.TIMEOUT=8,ot.HTTP_ERROR=6,Yi=ot,wi.COMPLETE="complete",jd=wi,bn.EventType=Ft,Ft.OPEN="a",Ft.CLOSE="b",Ft.ERROR="c",Ft.MESSAGE="d",Te.prototype.listen=Te.prototype.K,Rs=bn,Ve.prototype.listenOnce=Ve.prototype.L,Ve.prototype.getLastError=Ve.prototype.Ka,Ve.prototype.getLastErrorCode=Ve.prototype.Ba,Ve.prototype.getStatus=Ve.prototype.Z,Ve.prototype.getResponseJson=Ve.prototype.Oa,Ve.prototype.getResponseText=Ve.prototype.oa,Ve.prototype.send=Ve.prototype.ea,Ve.prototype.setWithCredentials=Ve.prototype.Ha,$d=Ve}).apply(typeof Li<"u"?Li:typeof self<"u"?self:typeof window<"u"?window:{});const Du="@firebase/firestore";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Et{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Et.UNAUTHENTICATED=new Et(null),Et.GOOGLE_CREDENTIALS=new Et("google-credentials-uid"),Et.FIRST_PARTY=new Et("first-party-uid"),Et.MOCK_USER=new Et("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Zr="10.14.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mr=new Rc("@firebase/firestore");function Is(){return mr.logLevel}function q(n,...e){if(mr.logLevel<=he.DEBUG){const t=e.map(Cc);mr.debug(`Firestore (${Zr}): ${n}`,...t)}}function fn(n,...e){if(mr.logLevel<=he.ERROR){const t=e.map(Cc);mr.error(`Firestore (${Zr}): ${n}`,...t)}}function $s(n,...e){if(mr.logLevel<=he.WARN){const t=e.map(Cc);mr.warn(`Firestore (${Zr}): ${n}`,...t)}}function Cc(n){if(typeof n=="string")return n;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return function(t){return JSON.stringify(t)}(n)}catch{return n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ee(n="Unexpected state"){const e=`FIRESTORE (${Zr}) INTERNAL ASSERTION FAILED: `+n;throw fn(e),new Error(e)}function ye(n,e){n||ee()}function se(n,e){return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const V={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class z extends yn{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class un{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ty{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class ny{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Et.UNAUTHENTICATED))}shutdown(){}}class ry{constructor(e){this.t=e,this.currentUser=Et.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ye(this.o===void 0);let r=this.i;const s=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve();let i=new un;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new un,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const l=i;e.enqueueRetryable(async()=>{await l.promise,await s(this.currentUser)})},c=l=>{q("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(l=>c(l)),setTimeout(()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(q("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new un)}},0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(q("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ye(typeof r.accessToken=="string"),new ty(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ye(e===null||typeof e=="string"),new Et(e)}}class sy{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=Et.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class iy{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new sy(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable(()=>t(Et.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class oy{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class ay{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){ye(this.o===void 0);const r=i=>{i.error!=null&&q("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.R;return this.R=i.token,q("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{q("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.A.getImmediate({optional:!0});i?s(i):q("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(ye(typeof t.token=="string"),this.R=t.token,new oy(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cy(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hd{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length;let r="";for(;r.length<20;){const s=cy(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%e.length))}return r}}function me(n,e){return n<e?-1:n>e?1:0}function Wr(n,e,t){return n.length===e.length&&n.every((r,s)=>t(r,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ze{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new z(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new z(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new z(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new z(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return ze.fromMillis(Date.now())}static fromDate(e){return ze.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new ze(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?me(this.nanoseconds,e.nanoseconds):me(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class re{constructor(e){this.timestamp=e}static fromTimestamp(e){return new re(e)}static min(){return new re(new ze(0,0))}static max(){return new re(new ze(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class js{constructor(e,t,r){t===void 0?t=0:t>e.length&&ee(),r===void 0?r=e.length-t:r>e.length-t&&ee(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return js.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof js?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let s=0;s<r;s++){const i=e.get(s),o=t.get(s);if(i<o)return-1;if(i>o)return 1}return e.length<t.length?-1:e.length>t.length?1:0}}class Ae extends js{construct(e,t,r){return new Ae(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new z(V.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(s=>s.length>0))}return new Ae(t)}static emptyPath(){return new Ae([])}}const ly=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class et extends js{construct(e,t,r){return new et(e,t,r)}static isValidIdentifier(e){return ly.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),et.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new et(["__name__"])}static fromServerFormat(e){const t=[];let r="",s=0;const i=()=>{if(r.length===0)throw new z(V.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let o=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new z(V.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new z(V.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(r+=c,s++):(i(),s++)}if(i(),o)throw new z(V.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new et(t)}static emptyPath(){return new et([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H{constructor(e){this.path=e}static fromPath(e){return new H(Ae.fromString(e))}static fromName(e){return new H(Ae.fromString(e).popFirst(5))}static empty(){return new H(Ae.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ae.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ae.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new H(new Ae(e.slice()))}}function uy(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=re.fromTimestamp(r===1e9?new ze(t+1,0):new ze(t,r));return new Bn(s,H.empty(),e)}function hy(n){return new Bn(n.readTime,n.key,-1)}class Bn{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new Bn(re.min(),H.empty(),-1)}static max(){return new Bn(re.max(),H.empty(),-1)}}function dy(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=H.comparator(n.documentKey,e.documentKey),t!==0?t:me(n.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fy="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class py{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ni(n){if(n.code!==V.FAILED_PRECONDITION||n.message!==fy)throw n;q("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&ee(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new L((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{const t=e();return t instanceof L?t:L.resolve(t)}catch(t){return L.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):L.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):L.reject(t)}static resolve(e){return new L((t,r)=>{t(e)})}static reject(e){return new L((t,r)=>{r(e)})}static waitFor(e){return new L((t,r)=>{let s=0,i=0,o=!1;e.forEach(c=>{++s,c.next(()=>{++i,o&&i===s&&t()},l=>r(l))}),o=!0,i===s&&t()})}static or(e){let t=L.resolve(!1);for(const r of e)t=t.next(s=>s?L.resolve(s):r());return t}static forEach(e,t){const r=[];return e.forEach((s,i)=>{r.push(t.call(this,s,i))}),this.waitFor(r)}static mapArray(e,t){return new L((r,s)=>{const i=e.length,o=new Array(i);let c=0;for(let l=0;l<i;l++){const d=l;t(e[d]).next(f=>{o[d]=f,++c,c===i&&r(o)},f=>s(f))}})}static doWhile(e,t){return new L((r,s)=>{const i=()=>{e()===!0?t().next(()=>{i()},s):r()};i()})}}function my(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ri(n){return n.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dc{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.se&&this.se(e),e}}Dc.oe=-1;function Uo(n){return n==null}function mo(n){return n===0&&1/n==-1/0}function gy(n){return typeof n=="number"&&Number.isInteger(n)&&!mo(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mu(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Er(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Gd(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class De{constructor(e,t){this.comparator=e,this.root=t||Ze.EMPTY}insert(e,t){return new De(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Ze.BLACK,null,null))}remove(e){return new De(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ze.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){const e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new xi(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new xi(this.root,e,this.comparator,!1)}getReverseIterator(){return new xi(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new xi(this.root,e,this.comparator,!0)}}class xi{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Ze{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??Ze.RED,this.left=s??Ze.EMPTY,this.right=i??Ze.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new Ze(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Ze.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return Ze.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Ze.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Ze.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw ee();const e=this.left.check();if(e!==this.right.check())throw ee();return e+(this.isRed()?0:1)}}Ze.EMPTY=null,Ze.RED=!0,Ze.BLACK=!1;Ze.EMPTY=new class{constructor(){this.size=0}get key(){throw ee()}get value(){throw ee()}get color(){throw ee()}get left(){throw ee()}get right(){throw ee()}copy(e,t,r,s,i){return this}insert(e,t,r){return new Ze(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tt{constructor(e){this.comparator=e,this.data=new De(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Vu(this.data.getIterator())}getIteratorFrom(e){return new Vu(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof tt)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(t=>{e.push(t)}),e}toString(){const e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){const t=new tt(this.comparator);return t.data=e,t}}class Vu{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rt{constructor(e){this.fields=e,e.sort(et.comparator)}static empty(){return new Rt([])}unionWith(e){let t=new tt(et.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new Rt(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Wr(this.fields,e.fields,(t,r)=>t.isEqual(r))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kd extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nt{constructor(e){this.binaryString=e}static fromBase64String(e){const t=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Kd("Invalid base64 string: "+i):i}}(e);return new nt(t)}static fromUint8Array(e){const t=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new nt(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return me(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}nt.EMPTY_BYTE_STRING=new nt("");const _y=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function $n(n){if(ye(!!n),typeof n=="string"){let e=0;const t=_y.exec(n);if(ye(!!t),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ne(n.seconds),nanos:Ne(n.nanos)}}function Ne(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function gr(n){return typeof n=="string"?nt.fromBase64String(n):nt.fromUint8Array(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mc(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Vc(n){const e=n.mapValue.fields.__previous_value__;return Mc(e)?Vc(e):e}function zs(n){const e=$n(n.mapValue.fields.__local_write_time__.timestampValue);return new ze(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yy{constructor(e,t,r,s,i,o,c,l,d){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=d}}class qs{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new qs("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof qs&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fi={mapValue:{}};function _r(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Mc(n)?4:Ey(n)?9007199254740991:vy(n)?10:11:ee()}function Gt(n,e){if(n===e)return!0;const t=_r(n);if(t!==_r(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return zs(n).isEqual(zs(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=$n(s.timestampValue),c=$n(i.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(s,i){return gr(s.bytesValue).isEqual(gr(i.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(s,i){return Ne(s.geoPointValue.latitude)===Ne(i.geoPointValue.latitude)&&Ne(s.geoPointValue.longitude)===Ne(i.geoPointValue.longitude)}(n,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return Ne(s.integerValue)===Ne(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=Ne(s.doubleValue),c=Ne(i.doubleValue);return o===c?mo(o)===mo(c):isNaN(o)&&isNaN(c)}return!1}(n,e);case 9:return Wr(n.arrayValue.values||[],e.arrayValue.values||[],Gt);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},c=i.mapValue.fields||{};if(Mu(o)!==Mu(c))return!1;for(const l in o)if(o.hasOwnProperty(l)&&(c[l]===void 0||!Gt(o[l],c[l])))return!1;return!0}(n,e);default:return ee()}}function Ws(n,e){return(n.values||[]).find(t=>Gt(t,e))!==void 0}function Hr(n,e){if(n===e)return 0;const t=_r(n),r=_r(e);if(t!==r)return me(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return me(n.booleanValue,e.booleanValue);case 2:return function(i,o){const c=Ne(i.integerValue||i.doubleValue),l=Ne(o.integerValue||o.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1}(n,e);case 3:return Nu(n.timestampValue,e.timestampValue);case 4:return Nu(zs(n),zs(e));case 5:return me(n.stringValue,e.stringValue);case 6:return function(i,o){const c=gr(i),l=gr(o);return c.compareTo(l)}(n.bytesValue,e.bytesValue);case 7:return function(i,o){const c=i.split("/"),l=o.split("/");for(let d=0;d<c.length&&d<l.length;d++){const f=me(c[d],l[d]);if(f!==0)return f}return me(c.length,l.length)}(n.referenceValue,e.referenceValue);case 8:return function(i,o){const c=me(Ne(i.latitude),Ne(o.latitude));return c!==0?c:me(Ne(i.longitude),Ne(o.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return Ou(n.arrayValue,e.arrayValue);case 10:return function(i,o){var c,l,d,f;const g=i.fields||{},m=o.fields||{},b=(c=g.value)===null||c===void 0?void 0:c.arrayValue,k=(l=m.value)===null||l===void 0?void 0:l.arrayValue,M=me(((d=b?.values)===null||d===void 0?void 0:d.length)||0,((f=k?.values)===null||f===void 0?void 0:f.length)||0);return M!==0?M:Ou(b,k)}(n.mapValue,e.mapValue);case 11:return function(i,o){if(i===Fi.mapValue&&o===Fi.mapValue)return 0;if(i===Fi.mapValue)return 1;if(o===Fi.mapValue)return-1;const c=i.fields||{},l=Object.keys(c),d=o.fields||{},f=Object.keys(d);l.sort(),f.sort();for(let g=0;g<l.length&&g<f.length;++g){const m=me(l[g],f[g]);if(m!==0)return m;const b=Hr(c[l[g]],d[f[g]]);if(b!==0)return b}return me(l.length,f.length)}(n.mapValue,e.mapValue);default:throw ee()}}function Nu(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return me(n,e);const t=$n(n),r=$n(e),s=me(t.seconds,r.seconds);return s!==0?s:me(t.nanos,r.nanos)}function Ou(n,e){const t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){const i=Hr(t[s],r[s]);if(i)return i}return me(t.length,r.length)}function Gr(n){return Ka(n)}function Ka(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){const r=$n(t);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return gr(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return H.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let r="[",s=!0;for(const i of t.values||[])s?s=!1:r+=",",r+=Ka(i);return r+"]"}(n.arrayValue):"mapValue"in n?function(t){const r=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${Ka(t.fields[o])}`;return s+"}"}(n.mapValue):ee()}function Lu(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Qa(n){return!!n&&"integerValue"in n}function Nc(n){return!!n&&"arrayValue"in n}function xu(n){return!!n&&"nullValue"in n}function Fu(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Xi(n){return!!n&&"mapValue"in n}function vy(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function Vs(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return Er(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=Vs(r)),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Vs(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Ey(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bt{constructor(e){this.value=e}static empty(){return new bt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Xi(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Vs(t)}setAll(e){let t=et.emptyPath(),r={},s=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,r,s),r={},s=[],t=c.popLast()}o?r[c.lastSegment()]=Vs(o):s.push(c.lastSegment())});const i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){const t=this.field(e.popLast());Xi(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Gt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];Xi(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){Er(t,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new bt(Vs(this.value))}}function Qd(n){const e=[];return Er(n.fields,(t,r)=>{const s=new et([t]);if(Xi(r)){const i=Qd(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new Rt(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ut{constructor(e,t,r,s,i,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new ut(e,0,re.min(),re.min(),re.min(),bt.empty(),0)}static newFoundDocument(e,t,r,s){return new ut(e,1,t,re.min(),r,s,0)}static newNoDocument(e,t){return new ut(e,2,t,re.min(),re.min(),bt.empty(),0)}static newUnknownDocument(e,t){return new ut(e,3,t,re.min(),re.min(),bt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(re.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=bt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=bt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=re.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof ut&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new ut(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class go{constructor(e,t){this.position=e,this.inclusive=t}}function Uu(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){const i=e[s],o=n.position[s];if(i.field.isKeyField()?r=H.comparator(H.fromName(o.referenceValue),t.key):r=Hr(o,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Bu(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Gt(n.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _o{constructor(e,t="asc"){this.field=e,this.dir=t}}function by(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yd{}class je extends Yd{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Ty(e,t,r):t==="array-contains"?new Sy(e,r):t==="in"?new Ry(e,r):t==="not-in"?new ky(e,r):t==="array-contains-any"?new Py(e,r):new je(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Iy(e,r):new Ay(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison(Hr(t,this.value)):t!==null&&_r(this.value)===_r(t)&&this.matchesComparison(Hr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ee()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Ot extends Yd{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new Ot(e,t)}matches(e){return Xd(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function Xd(n){return n.op==="and"}function Jd(n){return wy(n)&&Xd(n)}function wy(n){for(const e of n.filters)if(e instanceof Ot)return!1;return!0}function Ya(n){if(n instanceof je)return n.field.canonicalString()+n.op.toString()+Gr(n.value);if(Jd(n))return n.filters.map(e=>Ya(e)).join(",");{const e=n.filters.map(t=>Ya(t)).join(",");return`${n.op}(${e})`}}function Zd(n,e){return n instanceof je?function(r,s){return s instanceof je&&r.op===s.op&&r.field.isEqual(s.field)&&Gt(r.value,s.value)}(n,e):n instanceof Ot?function(r,s){return s instanceof Ot&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,c)=>i&&Zd(o,s.filters[c]),!0):!1}(n,e):void ee()}function ef(n){return n instanceof je?function(t){return`${t.field.canonicalString()} ${t.op} ${Gr(t.value)}`}(n):n instanceof Ot?function(t){return t.op.toString()+" {"+t.getFilters().map(ef).join(" ,")+"}"}(n):"Filter"}class Ty extends je{constructor(e,t,r){super(e,t,r),this.key=H.fromName(r.referenceValue)}matches(e){const t=H.comparator(e.key,this.key);return this.matchesComparison(t)}}class Iy extends je{constructor(e,t){super(e,"in",t),this.keys=tf("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class Ay extends je{constructor(e,t){super(e,"not-in",t),this.keys=tf("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function tf(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(r=>H.fromName(r.referenceValue))}class Sy extends je{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Nc(t)&&Ws(t.arrayValue,this.value)}}class Ry extends je{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Ws(this.value.arrayValue,t)}}class ky extends je{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ws(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&!Ws(this.value.arrayValue,t)}}class Py extends je{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Nc(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>Ws(this.value.arrayValue,r))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cy{constructor(e,t=null,r=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.ue=null}}function $u(n,e=null,t=[],r=[],s=null,i=null,o=null){return new Cy(n,e,t,r,s,i,o)}function Oc(n){const e=se(n);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>Ya(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),Uo(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>Gr(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>Gr(r)).join(",")),e.ue=t}return e.ue}function Lc(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!by(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Zd(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Bu(n.startAt,e.startAt)&&Bu(n.endAt,e.endAt)}function Xa(n){return H.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class si{constructor(e,t=null,r=[],s=[],i=null,o="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=l,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function Dy(n,e,t,r,s,i,o,c){return new si(n,e,t,r,s,i,o,c)}function Bo(n){return new si(n)}function ju(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function nf(n){return n.collectionGroup!==null}function Ns(n){const e=se(n);if(e.ce===null){e.ce=[];const t=new Set;for(const i of e.explicitOrderBy)e.ce.push(i),t.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new tt(et.comparator);return o.filters.forEach(l=>{l.getFlattenedFilters().forEach(d=>{d.isInequality()&&(c=c.add(d.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.ce.push(new _o(i,r))}),t.has(et.keyField().canonicalString())||e.ce.push(new _o(et.keyField(),r))}return e.ce}function jt(n){const e=se(n);return e.le||(e.le=My(e,Ns(n))),e.le}function My(n,e){if(n.limitType==="F")return $u(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new _o(s.field,i)});const t=n.endAt?new go(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new go(n.startAt.position,n.startAt.inclusive):null;return $u(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Ja(n,e){const t=n.filters.concat([e]);return new si(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function yo(n,e,t){return new si(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function $o(n,e){return Lc(jt(n),jt(e))&&n.limitType===e.limitType}function rf(n){return`${Oc(jt(n))}|lt:${n.limitType}`}function Or(n){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(s=>ef(s)).join(", ")}]`),Uo(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(s=>Gr(s)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(s=>Gr(s)).join(",")),`Target(${r})`}(jt(n))}; limitType=${n.limitType})`}function jo(n,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):H.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(n,e)&&function(r,s){for(const i of Ns(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(n,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(n,e)&&function(r,s){return!(r.startAt&&!function(o,c,l){const d=Uu(o,c,l);return o.inclusive?d<=0:d<0}(r.startAt,Ns(r),s)||r.endAt&&!function(o,c,l){const d=Uu(o,c,l);return o.inclusive?d>=0:d>0}(r.endAt,Ns(r),s))}(n,e)}function Vy(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function sf(n){return(e,t)=>{let r=!1;for(const s of Ns(n)){const i=Ny(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function Ny(n,e,t){const r=n.field.isKeyField()?H.comparator(e.key,t.key):function(i,o,c){const l=o.data.field(i),d=c.data.field(i);return l!==null&&d!==null?Hr(l,d):ee()}(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return ee()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class es{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Er(this.inner,(t,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return Gd(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Oy=new De(H.comparator);function pn(){return Oy}const of=new De(H.comparator);function ks(...n){let e=of;for(const t of n)e=e.insert(t.key,t);return e}function af(n){let e=of;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function cr(){return Os()}function cf(){return Os()}function Os(){return new es(n=>n.toString(),(n,e)=>n.isEqual(e))}const Ly=new De(H.comparator),xy=new tt(H.comparator);function le(...n){let e=xy;for(const t of n)e=e.add(t);return e}const Fy=new tt(me);function Uy(){return Fy}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xc(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:mo(e)?"-0":e}}function lf(n){return{integerValue:""+n}}function By(n,e){return gy(e)?lf(e):xc(n,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zo{constructor(){this._=void 0}}function $y(n,e,t){return n instanceof vo?function(s,i){const o={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Mc(i)&&(i=Vc(i)),i&&(o.fields.__previous_value__=i),{mapValue:o}}(t,e):n instanceof Hs?hf(n,e):n instanceof Gs?df(n,e):function(s,i){const o=uf(s,i),c=zu(o)+zu(s.Pe);return Qa(o)&&Qa(s.Pe)?lf(c):xc(s.serializer,c)}(n,e)}function jy(n,e,t){return n instanceof Hs?hf(n,e):n instanceof Gs?df(n,e):t}function uf(n,e){return n instanceof Eo?function(r){return Qa(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class vo extends zo{}class Hs extends zo{constructor(e){super(),this.elements=e}}function hf(n,e){const t=ff(e);for(const r of n.elements)t.some(s=>Gt(s,r))||t.push(r);return{arrayValue:{values:t}}}class Gs extends zo{constructor(e){super(),this.elements=e}}function df(n,e){let t=ff(e);for(const r of n.elements)t=t.filter(s=>!Gt(s,r));return{arrayValue:{values:t}}}class Eo extends zo{constructor(e,t){super(),this.serializer=e,this.Pe=t}}function zu(n){return Ne(n.integerValue||n.doubleValue)}function ff(n){return Nc(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function zy(n,e){return n.field.isEqual(e.field)&&function(r,s){return r instanceof Hs&&s instanceof Hs||r instanceof Gs&&s instanceof Gs?Wr(r.elements,s.elements,Gt):r instanceof Eo&&s instanceof Eo?Gt(r.Pe,s.Pe):r instanceof vo&&s instanceof vo}(n.transform,e.transform)}class qy{constructor(e,t){this.version=e,this.transformResults=t}}class wt{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new wt}static exists(e){return new wt(void 0,e)}static updateTime(e){return new wt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Ji(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class qo{}function pf(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Wo(n.key,wt.none()):new ii(n.key,n.data,wt.none());{const t=n.data,r=bt.empty();let s=new tt(et.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new zn(n.key,r,new Rt(s.toArray()),wt.none())}}function Wy(n,e,t){n instanceof ii?function(s,i,o){const c=s.value.clone(),l=Wu(s.fieldTransforms,i,o.transformResults);c.setAll(l),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(n,e,t):n instanceof zn?function(s,i,o){if(!Ji(s.precondition,i))return void i.convertToUnknownDocument(o.version);const c=Wu(s.fieldTransforms,i,o.transformResults),l=i.data;l.setAll(mf(s)),l.setAll(c),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(n,e,t):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,t)}function Ls(n,e,t,r){return n instanceof ii?function(i,o,c,l){if(!Ji(i.precondition,o))return c;const d=i.value.clone(),f=Hu(i.fieldTransforms,l,o);return d.setAll(f),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(n,e,t,r):n instanceof zn?function(i,o,c,l){if(!Ji(i.precondition,o))return c;const d=Hu(i.fieldTransforms,l,o),f=o.data;return f.setAll(mf(i)),f.setAll(d),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(g=>g.field))}(n,e,t,r):function(i,o,c){return Ji(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c}(n,e,t)}function Hy(n,e){let t=null;for(const r of n.fieldTransforms){const s=e.data.field(r.field),i=uf(r.transform,s||null);i!=null&&(t===null&&(t=bt.empty()),t.set(r.field,i))}return t||null}function qu(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Wr(r,s,(i,o)=>zy(i,o))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class ii extends qo{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class zn extends qo{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function mf(n){const e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}}),e}function Wu(n,e,t){const r=new Map;ye(n.length===t.length);for(let s=0;s<t.length;s++){const i=n[s],o=i.transform,c=e.data.field(i.field);r.set(i.field,jy(o,c,t[s]))}return r}function Hu(n,e,t){const r=new Map;for(const s of n){const i=s.transform,o=t.data.field(s.field);r.set(s.field,$y(i,o,e))}return r}class Wo extends qo{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Gy extends qo{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ky{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&Wy(i,e,r[s])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=Ls(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=Ls(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=cf();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;const l=pf(o,c);l!==null&&r.set(s.key,l),o.isValidDocument()||o.convertToNoDocument(re.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),le())}isEqual(e){return this.batchId===e.batchId&&Wr(this.mutations,e.mutations,(t,r)=>qu(t,r))&&Wr(this.baseMutations,e.baseMutations,(t,r)=>qu(t,r))}}class Fc{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){ye(e.mutations.length===r.length);let s=function(){return Ly}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Fc(e,t,r,s)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qy{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yy{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Be,de;function Xy(n){switch(n){default:return ee();case V.CANCELLED:case V.UNKNOWN:case V.DEADLINE_EXCEEDED:case V.RESOURCE_EXHAUSTED:case V.INTERNAL:case V.UNAVAILABLE:case V.UNAUTHENTICATED:return!1;case V.INVALID_ARGUMENT:case V.NOT_FOUND:case V.ALREADY_EXISTS:case V.PERMISSION_DENIED:case V.FAILED_PRECONDITION:case V.ABORTED:case V.OUT_OF_RANGE:case V.UNIMPLEMENTED:case V.DATA_LOSS:return!0}}function gf(n){if(n===void 0)return fn("GRPC error has no .code"),V.UNKNOWN;switch(n){case Be.OK:return V.OK;case Be.CANCELLED:return V.CANCELLED;case Be.UNKNOWN:return V.UNKNOWN;case Be.DEADLINE_EXCEEDED:return V.DEADLINE_EXCEEDED;case Be.RESOURCE_EXHAUSTED:return V.RESOURCE_EXHAUSTED;case Be.INTERNAL:return V.INTERNAL;case Be.UNAVAILABLE:return V.UNAVAILABLE;case Be.UNAUTHENTICATED:return V.UNAUTHENTICATED;case Be.INVALID_ARGUMENT:return V.INVALID_ARGUMENT;case Be.NOT_FOUND:return V.NOT_FOUND;case Be.ALREADY_EXISTS:return V.ALREADY_EXISTS;case Be.PERMISSION_DENIED:return V.PERMISSION_DENIED;case Be.FAILED_PRECONDITION:return V.FAILED_PRECONDITION;case Be.ABORTED:return V.ABORTED;case Be.OUT_OF_RANGE:return V.OUT_OF_RANGE;case Be.UNIMPLEMENTED:return V.UNIMPLEMENTED;case Be.DATA_LOSS:return V.DATA_LOSS;default:return ee()}}(de=Be||(Be={}))[de.OK=0]="OK",de[de.CANCELLED=1]="CANCELLED",de[de.UNKNOWN=2]="UNKNOWN",de[de.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",de[de.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",de[de.NOT_FOUND=5]="NOT_FOUND",de[de.ALREADY_EXISTS=6]="ALREADY_EXISTS",de[de.PERMISSION_DENIED=7]="PERMISSION_DENIED",de[de.UNAUTHENTICATED=16]="UNAUTHENTICATED",de[de.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",de[de.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",de[de.ABORTED=10]="ABORTED",de[de.OUT_OF_RANGE=11]="OUT_OF_RANGE",de[de.UNIMPLEMENTED=12]="UNIMPLEMENTED",de[de.INTERNAL=13]="INTERNAL",de[de.UNAVAILABLE=14]="UNAVAILABLE",de[de.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jy(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zy=new ur([4294967295,4294967295],0);function Gu(n){const e=Jy().encode(n),t=new Bd;return t.update(e),new Uint8Array(t.digest())}function Ku(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new ur([t,r],0),new ur([s,i],0)]}class Uc{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Ps(`Invalid padding: ${t}`);if(r<0)throw new Ps(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Ps(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Ps(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=ur.fromNumber(this.Ie)}Ee(e,t,r){let s=e.add(t.multiply(ur.fromNumber(r)));return s.compare(Zy)===1&&(s=new ur([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;const t=Gu(e),[r,s]=Ku(t);for(let i=0;i<this.hashCount;i++){const o=this.Ee(r,s,i);if(!this.de(o))return!1}return!0}static create(e,t,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Uc(i,s,t);return r.forEach(c=>o.insert(c)),o}insert(e){if(this.Ie===0)return;const t=Gu(e),[r,s]=Ku(t);for(let i=0;i<this.hashCount;i++){const o=this.Ee(r,s,i);this.Ae(o)}}Ae(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class Ps extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ho{constructor(e,t,r,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const s=new Map;return s.set(e,oi.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new Ho(re.min(),s,new De(me),pn(),le())}}class oi{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new oi(r,t,le(),le(),le())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zi{constructor(e,t,r,s){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=s}}class _f{constructor(e,t){this.targetId=e,this.me=t}}class yf{constructor(e,t,r=nt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}}class Qu{constructor(){this.fe=0,this.ge=Xu(),this.pe=nt.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=le(),t=le(),r=le();return this.ge.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:ee()}}),new oi(this.pe,this.ye,e,t,r)}Ce(){this.we=!1,this.ge=Xu()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,ye(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}}class ev{constructor(e){this.Le=e,this.Be=new Map,this.ke=pn(),this.qe=Yu(),this.Qe=new De(me)}Ke(e){for(const t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(const t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,t=>{const r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:ee()}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach((r,s)=>{this.ze(s)&&t(s)})}He(e){const t=e.targetId,r=e.me.count,s=this.Je(t);if(s){const i=s.target;if(Xa(i))if(r===0){const o=new H(i.path);this.Ue(t,o,ut.newNoDocument(o,re.min()))}else ye(r===1);else{const o=this.Ye(t);if(o!==r){const c=this.Ze(e),l=c?this.Xe(c,e,o):1;if(l!==0){this.je(t);const d=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,d)}}}}}Ze(e){const t=e.me.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t;let o,c;try{o=gr(r).toUint8Array()}catch(l){if(l instanceof Kd)return $s("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new Uc(o,s,i)}catch(l){return $s(l instanceof Ps?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.Ie===0?null:c}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){const r=this.Le.getRemoteKeysForTarget(t);let s=0;return r.forEach(i=>{const o=this.Le.tt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Ue(t,i,null),s++)}),s}rt(e){const t=new Map;this.Be.forEach((i,o)=>{const c=this.Je(o);if(c){if(i.current&&Xa(c.target)){const l=new H(c.target.path);this.ke.get(l)!==null||this.it(o,l)||this.Ue(o,l,ut.newNoDocument(l,e))}i.be&&(t.set(o,i.ve()),i.Ce())}});let r=le();this.qe.forEach((i,o)=>{let c=!0;o.forEachWhile(l=>{const d=this.Je(l);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(i))}),this.ke.forEach((i,o)=>o.setReadTime(e));const s=new Ho(e,t,this.Qe,this.ke,r);return this.ke=pn(),this.qe=Yu(),this.Qe=new De(me),s}$e(e,t){if(!this.ze(e))return;const r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;const s=this.Ge(e);this.it(e,t)?s.Fe(t,1):s.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){const t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new Qu,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new tt(me),this.qe=this.qe.insert(e,t)),t}ze(e){const t=this.Je(e)!==null;return t||q("WatchChangeAggregator","Detected inactive target",e),t}Je(e){const t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new Qu),this.Le.getRemoteKeysForTarget(e).forEach(t=>{this.Ue(e,t,null)})}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}}function Yu(){return new De(H.comparator)}function Xu(){return new De(H.comparator)}const tv={asc:"ASCENDING",desc:"DESCENDING"},nv={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},rv={and:"AND",or:"OR"};class sv{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Za(n,e){return n.useProto3Json||Uo(e)?e:{value:e}}function bo(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function vf(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function iv(n,e){return bo(n,e.toTimestamp())}function zt(n){return ye(!!n),re.fromTimestamp(function(t){const r=$n(t);return new ze(r.seconds,r.nanos)}(n))}function Bc(n,e){return ec(n,e).canonicalString()}function ec(n,e){const t=function(s){return new Ae(["projects",s.projectId,"databases",s.database])}(n).child("documents");return e===void 0?t:t.child(e)}function Ef(n){const e=Ae.fromString(n);return ye(Af(e)),e}function tc(n,e){return Bc(n.databaseId,e.path)}function Sa(n,e){const t=Ef(e);if(t.get(1)!==n.databaseId.projectId)throw new z(V.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new z(V.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new H(wf(t))}function bf(n,e){return Bc(n.databaseId,e)}function ov(n){const e=Ef(n);return e.length===4?Ae.emptyPath():wf(e)}function nc(n){return new Ae(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function wf(n){return ye(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function Ju(n,e,t){return{name:tc(n,e),fields:t.value.mapValue.fields}}function av(n,e){let t;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:ee()}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,f){return d.useProto3Json?(ye(f===void 0||typeof f=="string"),nt.fromBase64String(f||"")):(ye(f===void 0||f instanceof Buffer||f instanceof Uint8Array),nt.fromUint8Array(f||new Uint8Array))}(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&function(d){const f=d.code===void 0?V.UNKNOWN:gf(d.code);return new z(f,d.message||"")}(o);t=new yf(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=Sa(n,r.document.name),i=zt(r.document.updateTime),o=r.document.createTime?zt(r.document.createTime):re.min(),c=new bt({mapValue:{fields:r.document.fields}}),l=ut.newFoundDocument(s,i,o,c),d=r.targetIds||[],f=r.removedTargetIds||[];t=new Zi(d,f,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=Sa(n,r.document),i=r.readTime?zt(r.readTime):re.min(),o=ut.newNoDocument(s,i),c=r.removedTargetIds||[];t=new Zi([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=Sa(n,r.document),i=r.removedTargetIds||[];t=new Zi([],i,s,null)}else{if(!("filter"in e))return ee();{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new Yy(s,i),c=r.targetId;t=new _f(c,o)}}return t}function cv(n,e){let t;if(e instanceof ii)t={update:Ju(n,e.key,e.value)};else if(e instanceof Wo)t={delete:tc(n,e.key)};else if(e instanceof zn)t={update:Ju(n,e.key,e.data),updateMask:_v(e.fieldMask)};else{if(!(e instanceof Gy))return ee();t={verify:tc(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const c=o.transform;if(c instanceof vo)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Hs)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Gs)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Eo)return{fieldPath:o.field.canonicalString(),increment:c.Pe};throw ee()}(0,r))),e.precondition.isNone||(t.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:iv(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ee()}(n,e.precondition)),t}function lv(n,e){return n&&n.length>0?(ye(e!==void 0),n.map(t=>function(s,i){let o=s.updateTime?zt(s.updateTime):zt(i);return o.isEqual(re.min())&&(o=zt(i)),new qy(o,s.transformResults||[])}(t,e))):[]}function uv(n,e){return{documents:[bf(n,e.path)]}}function hv(n,e){const t={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=bf(n,s);const i=function(d){if(d.length!==0)return If(Ot.create(d,"and"))}(e.filters);i&&(t.structuredQuery.where=i);const o=function(d){if(d.length!==0)return d.map(f=>function(m){return{field:Lr(m.field),direction:pv(m.dir)}}(f))}(e.orderBy);o&&(t.structuredQuery.orderBy=o);const c=Za(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{_t:t,parent:s}}function dv(n){let e=ov(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let s=null;if(r>0){ye(r===1);const f=t.from[0];f.allDescendants?s=f.collectionId:e=e.child(f.collectionId)}let i=[];t.where&&(i=function(g){const m=Tf(g);return m instanceof Ot&&Jd(m)?m.getFilters():[m]}(t.where));let o=[];t.orderBy&&(o=function(g){return g.map(m=>function(k){return new _o(xr(k.field),function(A){switch(A){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(k.direction))}(m))}(t.orderBy));let c=null;t.limit&&(c=function(g){let m;return m=typeof g=="object"?g.value:g,Uo(m)?null:m}(t.limit));let l=null;t.startAt&&(l=function(g){const m=!!g.before,b=g.values||[];return new go(b,m)}(t.startAt));let d=null;return t.endAt&&(d=function(g){const m=!g.before,b=g.values||[];return new go(b,m)}(t.endAt)),Dy(e,s,o,i,c,"F",l,d)}function fv(n,e){const t=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ee()}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Tf(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=xr(t.unaryFilter.field);return je.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=xr(t.unaryFilter.field);return je.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=xr(t.unaryFilter.field);return je.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=xr(t.unaryFilter.field);return je.create(o,"!=",{nullValue:"NULL_VALUE"});default:return ee()}}(n):n.fieldFilter!==void 0?function(t){return je.create(xr(t.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return ee()}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return Ot.create(t.compositeFilter.filters.map(r=>Tf(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ee()}}(t.compositeFilter.op))}(n):ee()}function pv(n){return tv[n]}function mv(n){return nv[n]}function gv(n){return rv[n]}function Lr(n){return{fieldPath:n.canonicalString()}}function xr(n){return et.fromServerFormat(n.fieldPath)}function If(n){return n instanceof je?function(t){if(t.op==="=="){if(Fu(t.value))return{unaryFilter:{field:Lr(t.field),op:"IS_NAN"}};if(xu(t.value))return{unaryFilter:{field:Lr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Fu(t.value))return{unaryFilter:{field:Lr(t.field),op:"IS_NOT_NAN"}};if(xu(t.value))return{unaryFilter:{field:Lr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Lr(t.field),op:mv(t.op),value:t.value}}}(n):n instanceof Ot?function(t){const r=t.getFilters().map(s=>If(s));return r.length===1?r[0]:{compositeFilter:{op:gv(t.op),filters:r}}}(n):ee()}function _v(n){const e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function Af(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nn{constructor(e,t,r,s,i=re.min(),o=re.min(),c=nt.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new Nn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Nn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Nn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Nn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yv{constructor(e){this.ct=e}}function vv(n){const e=dv({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?yo(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ev{constructor(){this.un=new bv}addToCollectionParentIndex(e,t){return this.un.add(t),L.resolve()}getCollectionParents(e,t){return L.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return L.resolve()}deleteFieldIndex(e,t){return L.resolve()}deleteAllFieldIndexes(e){return L.resolve()}createTargetIndexes(e,t){return L.resolve()}getDocumentsMatchingTarget(e,t){return L.resolve(null)}getIndexType(e,t){return L.resolve(0)}getFieldIndexes(e,t){return L.resolve([])}getNextCollectionGroupToUpdate(e){return L.resolve(null)}getMinOffset(e,t){return L.resolve(Bn.min())}getMinOffsetFromCollectionGroup(e,t){return L.resolve(Bn.min())}updateCollectionGroup(e,t,r){return L.resolve()}updateIndexEntries(e,t){return L.resolve()}}class bv{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new tt(Ae.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new tt(Ae.comparator)).toArray()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kr{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new Kr(0)}static kn(){return new Kr(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wv{constructor(){this.changes=new es(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,ut.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?L.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tv{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iv{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(r!==null&&Ls(r.mutation,s,Rt.empty(),ze.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,le()).next(()=>r))}getLocalViewOfDocuments(e,t,r=le()){const s=cr();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,r).next(i=>{let o=ks();return i.forEach((c,l)=>{o=o.insert(c,l.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){const r=cr();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,le()))}populateOverlays(e,t,r){const s=[];return r.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,r,s){let i=pn();const o=Os(),c=function(){return Os()}();return t.forEach((l,d)=>{const f=r.get(d.key);s.has(d.key)&&(f===void 0||f.mutation instanceof zn)?i=i.insert(d.key,d):f!==void 0?(o.set(d.key,f.mutation.getFieldMask()),Ls(f.mutation,d,f.mutation.getFieldMask(),ze.now())):o.set(d.key,Rt.empty())}),this.recalculateAndSaveOverlays(e,i).next(l=>(l.forEach((d,f)=>o.set(d,f)),t.forEach((d,f)=>{var g;return c.set(d,new Tv(f,(g=o.get(d))!==null&&g!==void 0?g:null))}),c))}recalculateAndSaveOverlays(e,t){const r=Os();let s=new De((o,c)=>o-c),i=le();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(const c of o)c.keys().forEach(l=>{const d=t.get(l);if(d===null)return;let f=r.get(l)||Rt.empty();f=c.applyToLocalView(d,f),r.set(l,f);const g=(s.get(c.batchId)||le()).add(l);s=s.insert(c.batchId,g)})}).next(()=>{const o=[],c=s.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),d=l.key,f=l.value,g=cf();f.forEach(m=>{if(!i.has(m)){const b=pf(t.get(m),r.get(m));b!==null&&g.set(m,b),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,g))}return L.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,s){return function(o){return H.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):nf(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):L.resolve(cr());let c=-1,l=i;return o.next(d=>L.forEach(d,(f,g)=>(c<g.largestBatchId&&(c=g.largestBatchId),i.get(f)?L.resolve():this.remoteDocumentCache.getEntry(e,f).next(m=>{l=l.insert(f,m)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,l,d,le())).next(f=>({batchId:c,changes:af(f)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new H(t)).next(r=>{let s=ks();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){const i=t.collectionGroup;let o=ks();return this.indexManager.getCollectionParents(e,i).next(c=>L.forEach(c,l=>{const d=function(g,m){return new si(m,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)}(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(f=>{f.forEach((g,m)=>{o=o.insert(g,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s))).next(o=>{i.forEach((l,d)=>{const f=d.getKey();o.get(f)===null&&(o=o.insert(f,ut.newInvalidDocument(f)))});let c=ks();return o.forEach((l,d)=>{const f=i.get(l);f!==void 0&&Ls(f.mutation,d,Rt.empty(),ze.now()),jo(t,d)&&(c=c.insert(l,d))}),c})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Av{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return L.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,function(s){return{id:s.id,version:s.version,createTime:zt(s.createTime)}}(t)),L.resolve()}getNamedQuery(e,t){return L.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,function(s){return{name:s.name,query:vv(s.bundledQuery),readTime:zt(s.readTime)}}(t)),L.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sv{constructor(){this.overlays=new De(H.comparator),this.Ir=new Map}getOverlay(e,t){return L.resolve(this.overlays.get(t))}getOverlays(e,t){const r=cr();return L.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((s,i)=>{this.ht(e,t,i)}),L.resolve()}removeOverlaysForBatchId(e,t,r){const s=this.Ir.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.Ir.delete(r)),L.resolve()}getOverlaysForCollection(e,t,r){const s=cr(),i=t.length+1,o=new H(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){const l=c.getNext().value,d=l.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return L.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new De((d,f)=>d-f);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>r){let f=i.get(d.largestBatchId);f===null&&(f=cr(),i=i.insert(d.largestBatchId,f)),f.set(d.getKey(),d)}}const c=cr(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((d,f)=>c.set(d,f)),!(c.size()>=s)););return L.resolve(c)}ht(e,t,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.Ir.get(s.largestBatchId).delete(r.key);this.Ir.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Qy(t,r));let i=this.Ir.get(t);i===void 0&&(i=le(),this.Ir.set(t,i)),this.Ir.set(t,i.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rv{constructor(){this.sessionToken=nt.EMPTY_BYTE_STRING}getSessionToken(e){return L.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,L.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $c{constructor(){this.Tr=new tt(Ke.Er),this.dr=new tt(Ke.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){const r=new Ke(e,t);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Vr(new Ke(e,t))}mr(e,t){e.forEach(r=>this.removeReference(r,t))}gr(e){const t=new H(new Ae([])),r=new Ke(t,e),s=new Ke(t,e+1),i=[];return this.dr.forEachInRange([r,s],o=>{this.Vr(o),i.push(o.key)}),i}pr(){this.Tr.forEach(e=>this.Vr(e))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){const t=new H(new Ae([])),r=new Ke(t,e),s=new Ke(t,e+1);let i=le();return this.dr.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const t=new Ke(e,0),r=this.Tr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class Ke{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return H.comparator(e.key,t.key)||me(e.wr,t.wr)}static Ar(e,t){return me(e.wr,t.wr)||H.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kv{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new tt(Ke.Er)}checkEmpty(e){return L.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){const i=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Ky(i,t,r,s);this.mutationQueue.push(o);for(const c of s)this.br=this.br.add(new Ke(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return L.resolve(o)}lookupMutationBatch(e,t){return L.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=this.vr(r),i=s<0?0:s;return L.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return L.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return L.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new Ke(t,0),s=new Ke(t,Number.POSITIVE_INFINITY),i=[];return this.br.forEachInRange([r,s],o=>{const c=this.Dr(o.wr);i.push(c)}),L.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new tt(me);return t.forEach(s=>{const i=new Ke(s,0),o=new Ke(s,Number.POSITIVE_INFINITY);this.br.forEachInRange([i,o],c=>{r=r.add(c.wr)})}),L.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1;let i=r;H.isDocumentKey(i)||(i=i.child(""));const o=new Ke(new H(i),0);let c=new tt(me);return this.br.forEachWhile(l=>{const d=l.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(c=c.add(l.wr)),!0)},o),L.resolve(this.Cr(c))}Cr(e){const t=[];return e.forEach(r=>{const s=this.Dr(r);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){ye(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return L.forEach(t.mutations,s=>{const i=new Ke(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.br=r})}On(e){}containsKey(e,t){const r=new Ke(t,0),s=this.br.firstAfterOrEqual(r);return L.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,L.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){const t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pv{constructor(e){this.Mr=e,this.docs=function(){return new De(H.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,s=this.docs.get(r),i=s?s.size:0,o=this.Mr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return L.resolve(r?r.document.mutableCopy():ut.newInvalidDocument(t))}getEntries(e,t){let r=pn();return t.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():ut.newInvalidDocument(s))}),L.resolve(r)}getDocumentsMatchingQuery(e,t,r,s){let i=pn();const o=t.path,c=new H(o.child("")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:d,value:{document:f}}=l.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||dy(hy(f),r)<=0||(s.has(f.key)||jo(t,f))&&(i=i.insert(f.key,f.mutableCopy()))}return L.resolve(i)}getAllFromCollectionGroup(e,t,r,s){ee()}Or(e,t){return L.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new Cv(this)}getSize(e){return L.resolve(this.size)}}class Cv extends wv{constructor(e){super(),this.cr=e}applyChanges(e){const t=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?t.push(this.cr.addEntry(e,s)):this.cr.removeEntry(r)}),L.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dv{constructor(e){this.persistence=e,this.Nr=new es(t=>Oc(t),Lc),this.lastRemoteSnapshotVersion=re.min(),this.highestTargetId=0,this.Lr=0,this.Br=new $c,this.targetCount=0,this.kr=Kr.Bn()}forEachTarget(e,t){return this.Nr.forEach((r,s)=>t(s)),L.resolve()}getLastRemoteSnapshotVersion(e){return L.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return L.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),L.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Lr&&(this.Lr=t),L.resolve()}Kn(e){this.Nr.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.kr=new Kr(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,L.resolve()}updateTargetData(e,t){return this.Kn(t),L.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,L.resolve()}removeTargets(e,t,r){let s=0;const i=[];return this.Nr.forEach((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Nr.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),L.waitFor(i).next(()=>s)}getTargetCount(e){return L.resolve(this.targetCount)}getTargetData(e,t){const r=this.Nr.get(t)||null;return L.resolve(r)}addMatchingKeys(e,t,r){return this.Br.Rr(t,r),L.resolve()}removeMatchingKeys(e,t,r){this.Br.mr(t,r);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),L.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),L.resolve()}getMatchingKeysForTargetId(e,t){const r=this.Br.yr(t);return L.resolve(r)}containsKey(e,t){return L.resolve(this.Br.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mv{constructor(e,t){this.qr={},this.overlays={},this.Qr=new Dc(0),this.Kr=!1,this.Kr=!0,this.$r=new Rv,this.referenceDelegate=e(this),this.Ur=new Dv(this),this.indexManager=new Ev,this.remoteDocumentCache=function(s){return new Pv(s)}(r=>this.referenceDelegate.Wr(r)),this.serializer=new yv(t),this.Gr=new Av(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Sv,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.qr[e.toKey()];return r||(r=new kv(t,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,r){q("MemoryPersistence","Starting transaction:",e);const s=new Vv(this.Qr.next());return this.referenceDelegate.zr(),r(s).next(i=>this.referenceDelegate.jr(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Hr(e,t){return L.or(Object.values(this.qr).map(r=>()=>r.containsKey(e,t)))}}class Vv extends py{constructor(e){super(),this.currentSequenceNumber=e}}class jc{constructor(e){this.persistence=e,this.Jr=new $c,this.Yr=null}static Zr(e){return new jc(e)}get Xr(){if(this.Yr)return this.Yr;throw ee()}addReference(e,t,r){return this.Jr.addReference(r,t),this.Xr.delete(r.toString()),L.resolve()}removeReference(e,t,r){return this.Jr.removeReference(r,t),this.Xr.add(r.toString()),L.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),L.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach(s=>this.Xr.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Xr.add(i.toString()))}).next(()=>r.removeTargetData(e,t))}zr(){this.Yr=new Set}jr(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return L.forEach(this.Xr,r=>{const s=H.fromPath(r);return this.ei(e,s).next(i=>{i||t.removeEntry(s,re.min())})}).next(()=>(this.Yr=null,t.apply(e)))}updateLimboDocument(e,t){return this.ei(e,t).next(r=>{r?this.Xr.delete(t.toString()):this.Xr.add(t.toString())})}Wr(e){return 0}ei(e,t){return L.or([()=>L.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zc{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.$i=r,this.Ui=s}static Wi(e,t){let r=le(),s=le();for(const i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new zc(e,t.fromCache,r,s)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nv{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ov{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return Og()?8:my(ht())>0?6:4}()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,r,s){const i={result:null};return this.Yi(e,t).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.Zi(e,t,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new Nv;return this.Xi(e,t,o).next(c=>{if(i.result=c,this.zi)return this.es(e,t,o,c.size)})}).next(()=>i.result)}es(e,t,r,s){return r.documentReadCount<this.ji?(Is()<=he.DEBUG&&q("QueryEngine","SDK will not create cache indexes for query:",Or(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),L.resolve()):(Is()<=he.DEBUG&&q("QueryEngine","Query:",Or(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Hi*s?(Is()<=he.DEBUG&&q("QueryEngine","The SDK decides to create cache indexes for query:",Or(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,jt(t))):L.resolve())}Yi(e,t){if(ju(t))return L.resolve(null);let r=jt(t);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(t.limit!==null&&s===1&&(t=yo(t,null,"F"),r=jt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=le(...i);return this.Ji.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,r).next(l=>{const d=this.ts(t,c);return this.ns(t,d,o,l.readTime)?this.Yi(e,yo(t,null,"F")):this.rs(e,d,t,l)}))})))}Zi(e,t,r,s){return ju(t)||s.isEqual(re.min())?L.resolve(null):this.Ji.getDocuments(e,r).next(i=>{const o=this.ts(t,i);return this.ns(t,o,r,s)?L.resolve(null):(Is()<=he.DEBUG&&q("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Or(t)),this.rs(e,o,t,uy(s,-1)).next(c=>c))})}ts(e,t){let r=new tt(sf(e));return t.forEach((s,i)=>{jo(e,i)&&(r=r.add(i))}),r}ns(e,t,r,s){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Xi(e,t,r){return Is()<=he.DEBUG&&q("QueryEngine","Using full collection scan to execute query:",Or(t)),this.Ji.getDocumentsMatchingQuery(e,t,Bn.min(),r)}rs(e,t,r,s){return this.Ji.getDocumentsMatchingQuery(e,r,s).next(i=>(t.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lv{constructor(e,t,r,s){this.persistence=e,this.ss=t,this.serializer=s,this.os=new De(me),this._s=new es(i=>Oc(i),Lc),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Iv(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.os))}}function xv(n,e,t,r){return new Lv(n,e,t,r)}async function Sf(n,e){const t=se(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,t.ls(e),t.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],c=[];let l=le();for(const d of s){o.push(d.batchId);for(const f of d.mutations)l=l.add(f.key)}for(const d of i){c.push(d.batchId);for(const f of d.mutations)l=l.add(f.key)}return t.localDocuments.getDocuments(r,l).next(d=>({hs:d,removedBatchIds:o,addedBatchIds:c}))})})}function Fv(n,e){const t=se(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=t.cs.newChangeBuffer({trackRemovals:!0});return function(c,l,d,f){const g=d.batch,m=g.keys();let b=L.resolve();return m.forEach(k=>{b=b.next(()=>f.getEntry(l,k)).next(M=>{const A=d.docVersions.get(k);ye(A!==null),M.version.compareTo(A)<0&&(g.applyToRemoteDocument(M,d),M.isValidDocument()&&(M.setReadTime(d.commitVersion),f.addEntry(M)))})}),b.next(()=>c.mutationQueue.removeMutationBatch(l,g))}(t,r,e,i).next(()=>i.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let l=le();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(l=l.add(c.batch.mutations[d].key));return l}(e))).next(()=>t.localDocuments.getDocuments(r,s))})}function Rf(n){const e=se(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Ur.getLastRemoteSnapshotVersion(t))}function Uv(n,e){const t=se(n),r=e.snapshotVersion;let s=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=t.cs.newChangeBuffer({trackRemovals:!0});s=t.os;const c=[];e.targetChanges.forEach((f,g)=>{const m=s.get(g);if(!m)return;c.push(t.Ur.removeMatchingKeys(i,f.removedDocuments,g).next(()=>t.Ur.addMatchingKeys(i,f.addedDocuments,g)));let b=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(g)!==null?b=b.withResumeToken(nt.EMPTY_BYTE_STRING,re.min()).withLastLimboFreeSnapshotVersion(re.min()):f.resumeToken.approximateByteSize()>0&&(b=b.withResumeToken(f.resumeToken,r)),s=s.insert(g,b),function(M,A,x){return M.resumeToken.approximateByteSize()===0||A.snapshotVersion.toMicroseconds()-M.snapshotVersion.toMicroseconds()>=3e8?!0:x.addedDocuments.size+x.modifiedDocuments.size+x.removedDocuments.size>0}(m,b,f)&&c.push(t.Ur.updateTargetData(i,b))});let l=pn(),d=le();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,f))}),c.push(Bv(i,o,e.documentUpdates).next(f=>{l=f.Ps,d=f.Is})),!r.isEqual(re.min())){const f=t.Ur.getLastRemoteSnapshotVersion(i).next(g=>t.Ur.setTargetsMetadata(i,i.currentSequenceNumber,r));c.push(f)}return L.waitFor(c).next(()=>o.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,l,d)).next(()=>l)}).then(i=>(t.os=s,i))}function Bv(n,e,t){let r=le(),s=le();return t.forEach(i=>r=r.add(i)),e.getEntries(n,r).next(i=>{let o=pn();return t.forEach((c,l)=>{const d=i.get(c);l.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(c)),l.isNoDocument()&&l.version.isEqual(re.min())?(e.removeEntry(c,l.readTime),o=o.insert(c,l)):!d.isValidDocument()||l.version.compareTo(d.version)>0||l.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(l),o=o.insert(c,l)):q("LocalStore","Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",l.version)}),{Ps:o,Is:s}})}function $v(n,e){const t=se(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function jv(n,e){const t=se(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return t.Ur.getTargetData(r,e).next(i=>i?(s=i,L.resolve(s)):t.Ur.allocateTargetId(r).next(o=>(s=new Nn(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Ur.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=t.os.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.os=t.os.insert(r.targetId,r),t._s.set(e,r.targetId)),r})}async function rc(n,e,t){const r=se(n),s=r.os.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!ri(o))throw o;q("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}r.os=r.os.remove(e),r._s.delete(s.target)}function Zu(n,e,t){const r=se(n);let s=re.min(),i=le();return r.persistence.runTransaction("Execute query","readwrite",o=>function(l,d,f){const g=se(l),m=g._s.get(f);return m!==void 0?L.resolve(g.os.get(m)):g.Ur.getTargetData(d,f)}(r,o,jt(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(o,c.targetId).next(l=>{i=l})}).next(()=>r.ss.getDocumentsMatchingQuery(o,e,t?s:re.min(),t?i:le())).next(c=>(zv(r,Vy(e),c),{documents:c,Ts:i})))}function zv(n,e,t){let r=n.us.get(e)||re.min();t.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),n.us.set(e,r)}class eh{constructor(){this.activeTargetIds=Uy()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class qv{constructor(){this.so=new eh,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,r){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new eh,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wv{_o(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class th{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){q("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.ho)e(0)}lo(){q("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.ho)e(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ui=null;function Ra(){return Ui===null?Ui=function(){return 268435456+Math.round(2147483648*Math.random())}():Ui++,"0x"+Ui.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hv={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gv{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lt="WebChannelConnection";class Kv extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;const r=t.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+t.host,this.vo=`projects/${s}/databases/${i}`,this.Co=this.databaseId.database==="(default)"?`project_id=${s}`:`project_id=${s}&database_id=${i}`}get Fo(){return!1}Mo(t,r,s,i,o){const c=Ra(),l=this.xo(t,r.toUriEncodedString());q("RestConnection",`Sending RPC '${t}' ${c}:`,l,s);const d={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(d,i,o),this.No(t,l,d,s).then(f=>(q("RestConnection",`Received RPC '${t}' ${c}: `,f),f),f=>{throw $s("RestConnection",`RPC '${t}' ${c} failed with error: `,f,"url: ",l,"request:",s),f})}Lo(t,r,s,i,o,c){return this.Mo(t,r,s,i,o)}Oo(t,r,s){t["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Zr}(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((i,o)=>t[o]=i),s&&s.headers.forEach((i,o)=>t[o]=i)}xo(t,r){const s=Hv[t];return`${this.Do}/v1/${r}:${s}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,r,s){const i=Ra();return new Promise((o,c)=>{const l=new $d;l.setWithCredentials(!0),l.listenOnce(jd.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Yi.NO_ERROR:const f=l.getResponseJson();q(lt,`XHR for RPC '${e}' ${i} received:`,JSON.stringify(f)),o(f);break;case Yi.TIMEOUT:q(lt,`RPC '${e}' ${i} timed out`),c(new z(V.DEADLINE_EXCEEDED,"Request time out"));break;case Yi.HTTP_ERROR:const g=l.getStatus();if(q(lt,`RPC '${e}' ${i} failed with status:`,g,"response text:",l.getResponseText()),g>0){let m=l.getResponseJson();Array.isArray(m)&&(m=m[0]);const b=m?.error;if(b&&b.status&&b.message){const k=function(A){const x=A.toLowerCase().replace(/_/g,"-");return Object.values(V).indexOf(x)>=0?x:V.UNKNOWN}(b.status);c(new z(k,b.message))}else c(new z(V.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new z(V.UNAVAILABLE,"Connection failed."));break;default:ee()}}finally{q(lt,`RPC '${e}' ${i} completed.`)}});const d=JSON.stringify(s);q(lt,`RPC '${e}' ${i} sending request:`,s),l.send(t,"POST",d,r,15)})}Bo(e,t,r){const s=Ra(),i=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Wd(),c=qd(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(l.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(l.useFetchStreams=!0),this.Oo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;const f=i.join("");q(lt,`Creating RPC '${e}' stream ${s}: ${f}`,l);const g=o.createWebChannel(f,l);let m=!1,b=!1;const k=new Gv({Io:A=>{b?q(lt,`Not sending because RPC '${e}' stream ${s} is closed:`,A):(m||(q(lt,`Opening RPC '${e}' stream ${s} transport.`),g.open(),m=!0),q(lt,`RPC '${e}' stream ${s} sending:`,A),g.send(A))},To:()=>g.close()}),M=(A,x,O)=>{A.listen(x,B=>{try{O(B)}catch(W){setTimeout(()=>{throw W},0)}})};return M(g,Rs.EventType.OPEN,()=>{b||(q(lt,`RPC '${e}' stream ${s} transport opened.`),k.yo())}),M(g,Rs.EventType.CLOSE,()=>{b||(b=!0,q(lt,`RPC '${e}' stream ${s} transport closed`),k.So())}),M(g,Rs.EventType.ERROR,A=>{b||(b=!0,$s(lt,`RPC '${e}' stream ${s} transport errored:`,A),k.So(new z(V.UNAVAILABLE,"The operation could not be completed")))}),M(g,Rs.EventType.MESSAGE,A=>{var x;if(!b){const O=A.data[0];ye(!!O);const B=O,W=B.error||((x=B[0])===null||x===void 0?void 0:x.error);if(W){q(lt,`RPC '${e}' stream ${s} received error:`,W);const X=W.status;let G=function(w){const I=Be[w];if(I!==void 0)return gf(I)}(X),S=W.message;G===void 0&&(G=V.INTERNAL,S="Unknown error status: "+X+" with message "+W.message),b=!0,k.So(new z(G,S)),g.close()}else q(lt,`RPC '${e}' stream ${s} received:`,O),k.bo(O)}}),M(c,zd.STAT_EVENT,A=>{A.stat===Ga.PROXY?q(lt,`RPC '${e}' stream ${s} detected buffering proxy`):A.stat===Ga.NOPROXY&&q(lt,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{k.wo()},0),k}}function ka(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Go(n){return new sv(n,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kf{constructor(e,t,r=1e3,s=1.5,i=6e4){this.ui=e,this.timerId=t,this.ko=r,this.qo=s,this.Qo=i,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();const t=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),s=Math.max(0,t-r);s>0&&q("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,s,()=>(this.Uo=Date.now(),e())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pf{constructor(e,t,r,s,i,o,c,l){this.ui=e,this.Ho=r,this.Jo=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new kf(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===V.RESOURCE_EXHAUSTED?(fn(t.toString()),fn("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===V.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;const e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.Yo===t&&this.P_(r,s)},r=>{e(()=>{const s=new z(V.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(s)})})}P_(e,t){const r=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo(()=>{r(()=>this.listener.Eo())}),this.stream.Ro(()=>{r(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(s=>{r(()=>this.I_(s))}),this.stream.onMessage(s=>{r(()=>++this.e_==1?this.E_(s):this.onNext(s))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(e){return q("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget(()=>this.Yo===e?t():(q("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class Qv extends Pf{constructor(e,t,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();const t=av(this.serializer,e),r=function(i){if(!("targetChange"in i))return re.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?re.min():o.readTime?zt(o.readTime):re.min()}(e);return this.listener.d_(t,r)}A_(e){const t={};t.database=nc(this.serializer),t.addTarget=function(i,o){let c;const l=o.target;if(c=Xa(l)?{documents:uv(i,l)}:{query:hv(i,l)._t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=vf(i,o.resumeToken);const d=Za(i,o.expectedCount);d!==null&&(c.expectedCount=d)}else if(o.snapshotVersion.compareTo(re.min())>0){c.readTime=bo(i,o.snapshotVersion.toTimestamp());const d=Za(i,o.expectedCount);d!==null&&(c.expectedCount=d)}return c}(this.serializer,e);const r=fv(this.serializer,e);r&&(t.labels=r),this.a_(t)}R_(e){const t={};t.database=nc(this.serializer),t.removeTarget=e,this.a_(t)}}class Yv extends Pf{constructor(e,t,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return ye(!!e.streamToken),this.lastStreamToken=e.streamToken,ye(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){ye(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();const t=lv(e.writeResults,e.commitTime),r=zt(e.commitTime);return this.listener.g_(r,t)}p_(){const e={};e.database=nc(this.serializer),this.a_(e)}m_(e){const t={streamToken:this.lastStreamToken,writes:e.map(r=>cv(this.serializer,r))};this.a_(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xv extends class{}{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.y_=!1}w_(){if(this.y_)throw new z(V.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,r,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Mo(e,ec(t,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new z(V.UNKNOWN,i.toString())})}Lo(e,t,r,s,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Lo(e,ec(t,r),s,o,c,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new z(V.UNKNOWN,o.toString())})}terminate(){this.y_=!0,this.connection.terminate()}}class Jv{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(fn(t),this.D_=!1):q("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zv{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=i,this.k_._o(o=>{r.enqueueAndForget(async()=>{br(this)&&(q("RemoteStore","Restarting streams for network reachability change."),await async function(l){const d=se(l);d.L_.add(4),await ai(d),d.q_.set("Unknown"),d.L_.delete(4),await Ko(d)}(this))})}),this.q_=new Jv(r,s)}}async function Ko(n){if(br(n))for(const e of n.B_)await e(!0)}async function ai(n){for(const e of n.B_)await e(!1)}function Cf(n,e){const t=se(n);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),Gc(t)?Hc(t):ts(t).r_()&&Wc(t,e))}function qc(n,e){const t=se(n),r=ts(t);t.N_.delete(e),r.r_()&&Df(t,e),t.N_.size===0&&(r.r_()?r.o_():br(t)&&t.q_.set("Unknown"))}function Wc(n,e){if(n.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(re.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ts(n).A_(e)}function Df(n,e){n.Q_.xe(e),ts(n).R_(e)}function Hc(n){n.Q_=new ev({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>n.N_.get(e)||null,tt:()=>n.datastore.serializer.databaseId}),ts(n).start(),n.q_.v_()}function Gc(n){return br(n)&&!ts(n).n_()&&n.N_.size>0}function br(n){return se(n).L_.size===0}function Mf(n){n.Q_=void 0}async function e0(n){n.q_.set("Online")}async function t0(n){n.N_.forEach((e,t)=>{Wc(n,e)})}async function n0(n,e){Mf(n),Gc(n)?(n.q_.M_(e),Hc(n)):n.q_.set("Unknown")}async function r0(n,e,t){if(n.q_.set("Online"),e instanceof yf&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const c of i.targetIds)s.N_.has(c)&&(await s.remoteSyncer.rejectListen(c,o),s.N_.delete(c),s.Q_.removeTarget(c))}(n,e)}catch(r){q("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await wo(n,r)}else if(e instanceof Zi?n.Q_.Ke(e):e instanceof _f?n.Q_.He(e):n.Q_.We(e),!t.isEqual(re.min()))try{const r=await Rf(n.localStore);t.compareTo(r)>=0&&await function(i,o){const c=i.Q_.rt(o);return c.targetChanges.forEach((l,d)=>{if(l.resumeToken.approximateByteSize()>0){const f=i.N_.get(d);f&&i.N_.set(d,f.withResumeToken(l.resumeToken,o))}}),c.targetMismatches.forEach((l,d)=>{const f=i.N_.get(l);if(!f)return;i.N_.set(l,f.withResumeToken(nt.EMPTY_BYTE_STRING,f.snapshotVersion)),Df(i,l);const g=new Nn(f.target,l,d,f.sequenceNumber);Wc(i,g)}),i.remoteSyncer.applyRemoteEvent(c)}(n,t)}catch(r){q("RemoteStore","Failed to raise snapshot:",r),await wo(n,r)}}async function wo(n,e,t){if(!ri(e))throw e;n.L_.add(1),await ai(n),n.q_.set("Offline"),t||(t=()=>Rf(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{q("RemoteStore","Retrying IndexedDB access"),await t(),n.L_.delete(1),await Ko(n)})}function Vf(n,e){return e().catch(t=>wo(n,t,e))}async function Qo(n){const e=se(n),t=jn(e);let r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;s0(e);)try{const s=await $v(e.localStore,r);if(s===null){e.O_.length===0&&t.o_();break}r=s.batchId,i0(e,s)}catch(s){await wo(e,s)}Nf(e)&&Of(e)}function s0(n){return br(n)&&n.O_.length<10}function i0(n,e){n.O_.push(e);const t=jn(n);t.r_()&&t.V_&&t.m_(e.mutations)}function Nf(n){return br(n)&&!jn(n).n_()&&n.O_.length>0}function Of(n){jn(n).start()}async function o0(n){jn(n).p_()}async function a0(n){const e=jn(n);for(const t of n.O_)e.m_(t.mutations)}async function c0(n,e,t){const r=n.O_.shift(),s=Fc.from(r,e,t);await Vf(n,()=>n.remoteSyncer.applySuccessfulWrite(s)),await Qo(n)}async function l0(n,e){e&&jn(n).V_&&await async function(r,s){if(function(o){return Xy(o)&&o!==V.ABORTED}(s.code)){const i=r.O_.shift();jn(r).s_(),await Vf(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await Qo(r)}}(n,e),Nf(n)&&Of(n)}async function nh(n,e){const t=se(n);t.asyncQueue.verifyOperationInProgress(),q("RemoteStore","RemoteStore received new credentials");const r=br(t);t.L_.add(3),await ai(t),r&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await Ko(t)}async function u0(n,e){const t=se(n);e?(t.L_.delete(2),await Ko(t)):e||(t.L_.add(2),await ai(t),t.q_.set("Unknown"))}function ts(n){return n.K_||(n.K_=function(t,r,s){const i=se(t);return i.w_(),new Qv(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(n.datastore,n.asyncQueue,{Eo:e0.bind(null,n),Ro:t0.bind(null,n),mo:n0.bind(null,n),d_:r0.bind(null,n)}),n.B_.push(async e=>{e?(n.K_.s_(),Gc(n)?Hc(n):n.q_.set("Unknown")):(await n.K_.stop(),Mf(n))})),n.K_}function jn(n){return n.U_||(n.U_=function(t,r,s){const i=se(t);return i.w_(),new Yv(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:o0.bind(null,n),mo:l0.bind(null,n),f_:a0.bind(null,n),g_:c0.bind(null,n)}),n.B_.push(async e=>{e?(n.U_.s_(),await Qo(n)):(await n.U_.stop(),n.O_.length>0&&(q("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))})),n.U_}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kc{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new un,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){const o=Date.now()+r,c=new Kc(e,t,o,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new z(V.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Qc(n,e){if(fn("AsyncQueue",`${e}: ${n}`),ri(n))return new z(V.UNAVAILABLE,`${e}: ${n}`);throw n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ur{constructor(e){this.comparator=e?(t,r)=>e(t,r)||H.comparator(t.key,r.key):(t,r)=>H.comparator(t.key,r.key),this.keyedMap=ks(),this.sortedSet=new De(this.comparator)}static emptySet(e){return new Ur(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Ur)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new Ur;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rh{constructor(){this.W_=new De(H.comparator)}track(e){const t=e.doc.key,r=this.W_.get(t);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(t,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(t):e.type===1&&r.type===2?this.W_=this.W_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):ee():this.W_=this.W_.insert(t,e)}G_(){const e=[];return this.W_.inorderTraversal((t,r)=>{e.push(r)}),e}}class Qr{constructor(e,t,r,s,i,o,c,l,d){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=d}static fromInitialDocuments(e,t,r,s,i){const o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new Qr(e,t,Ur.emptySet(t),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&$o(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h0{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some(e=>e.J_())}}class d0{constructor(){this.queries=sh(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,r){const s=se(t),i=s.queries;s.queries=sh(),i.forEach((o,c)=>{for(const l of c.j_)l.onError(r)})})(this,new z(V.ABORTED,"Firestore shutting down"))}}function sh(){return new es(n=>rf(n),$o)}async function Yc(n,e){const t=se(n);let r=3;const s=e.query;let i=t.queries.get(s);i?!i.H_()&&e.J_()&&(r=2):(i=new h0,r=e.J_()?0:1);try{switch(r){case 0:i.z_=await t.onListen(s,!0);break;case 1:i.z_=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){const c=Qc(o,`Initialization of query '${Or(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.j_.push(e),e.Z_(t.onlineState),i.z_&&e.X_(i.z_)&&Jc(t)}async function Xc(n,e){const t=se(n),r=e.query;let s=3;const i=t.queries.get(r);if(i){const o=i.j_.indexOf(e);o>=0&&(i.j_.splice(o,1),i.j_.length===0?s=e.J_()?0:1:!i.H_()&&e.J_()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function f0(n,e){const t=se(n);let r=!1;for(const s of e){const i=s.query,o=t.queries.get(i);if(o){for(const c of o.j_)c.X_(s)&&(r=!0);o.z_=s}}r&&Jc(t)}function p0(n,e,t){const r=se(n),s=r.queries.get(e);if(s)for(const i of s.j_)i.onError(t);r.queries.delete(e)}function Jc(n){n.Y_.forEach(e=>{e.next()})}var sc,ih;(ih=sc||(sc={})).ea="default",ih.Cache="cache";class Zc{constructor(e,t,r){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new Qr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;const r=t!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;const t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=Qr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==sc.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lf{constructor(e){this.key=e}}class xf{constructor(e){this.key=e}}class m0{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=le(),this.mutatedKeys=le(),this.Aa=sf(e),this.Ra=new Ur(this.Aa)}get Va(){return this.Ta}ma(e,t){const r=t?t.fa:new rh,s=t?t.Ra:this.Ra;let i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((f,g)=>{const m=s.get(f),b=jo(this.query,g)?g:null,k=!!m&&this.mutatedKeys.has(m.key),M=!!b&&(b.hasLocalMutations||this.mutatedKeys.has(b.key)&&b.hasCommittedMutations);let A=!1;m&&b?m.data.isEqual(b.data)?k!==M&&(r.track({type:3,doc:b}),A=!0):this.ga(m,b)||(r.track({type:2,doc:b}),A=!0,(l&&this.Aa(b,l)>0||d&&this.Aa(b,d)<0)&&(c=!0)):!m&&b?(r.track({type:0,doc:b}),A=!0):m&&!b&&(r.track({type:1,doc:m}),A=!0,(l||d)&&(c=!0)),A&&(b?(o=o.add(b),i=M?i.add(f):i.delete(f)):(o=o.delete(f),i=i.delete(f)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),i=i.delete(f.key),r.track({type:1,doc:f})}return{Ra:o,fa:r,ns:c,mutatedKeys:i}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){const i=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;const o=e.fa.G_();o.sort((f,g)=>function(b,k){const M=A=>{switch(A){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ee()}};return M(b)-M(k)}(f.type,g.type)||this.Aa(f.doc,g.doc)),this.pa(r),s=s!=null&&s;const c=t&&!s?this.ya():[],l=this.da.size===0&&this.current&&!s?1:0,d=l!==this.Ea;return this.Ea=l,o.length!==0||d?{snapshot:new Qr(this.query,e.Ra,i,o,e.mutatedKeys,l===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:c}:{wa:c}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new rh,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach(t=>this.Ta=this.Ta.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ta=this.Ta.delete(t)),this.current=e.current)}ya(){if(!this.current)return[];const e=this.da;this.da=le(),this.Ra.forEach(r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))});const t=[];return e.forEach(r=>{this.da.has(r)||t.push(new xf(r))}),this.da.forEach(r=>{e.has(r)||t.push(new Lf(r))}),t}ba(e){this.Ta=e.Ts,this.da=le();const t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return Qr.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}}class g0{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class _0{constructor(e){this.key=e,this.va=!1}}class y0{constructor(e,t,r,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Ca={},this.Fa=new es(c=>rf(c),$o),this.Ma=new Map,this.xa=new Set,this.Oa=new De(H.comparator),this.Na=new Map,this.La=new $c,this.Ba={},this.ka=new Map,this.qa=Kr.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function v0(n,e,t=!0){const r=zf(n);let s;const i=r.Fa.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Da()):s=await Ff(r,e,t,!0),s}async function E0(n,e){const t=zf(n);await Ff(t,e,!0,!1)}async function Ff(n,e,t,r){const s=await jv(n.localStore,jt(e)),i=s.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t);let c;return r&&(c=await b0(n,e,i,o==="current",s.resumeToken)),n.isPrimaryClient&&t&&Cf(n.remoteStore,s),c}async function b0(n,e,t,r,s){n.Ka=(g,m,b)=>async function(M,A,x,O){let B=A.view.ma(x);B.ns&&(B=await Zu(M.localStore,A.query,!1).then(({documents:S})=>A.view.ma(S,B)));const W=O&&O.targetChanges.get(A.targetId),X=O&&O.targetMismatches.get(A.targetId)!=null,G=A.view.applyChanges(B,M.isPrimaryClient,W,X);return ah(M,A.targetId,G.wa),G.snapshot}(n,g,m,b);const i=await Zu(n.localStore,e,!0),o=new m0(e,i.Ts),c=o.ma(i.documents),l=oi.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),d=o.applyChanges(c,n.isPrimaryClient,l);ah(n,t,d.wa);const f=new g0(e,t,o);return n.Fa.set(e,f),n.Ma.has(t)?n.Ma.get(t).push(e):n.Ma.set(t,[e]),d.snapshot}async function w0(n,e,t){const r=se(n),s=r.Fa.get(e),i=r.Ma.get(s.targetId);if(i.length>1)return r.Ma.set(s.targetId,i.filter(o=>!$o(o,e))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await rc(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),t&&qc(r.remoteStore,s.targetId),ic(r,s.targetId)}).catch(ni)):(ic(r,s.targetId),await rc(r.localStore,s.targetId,!0))}async function T0(n,e){const t=se(n),r=t.Fa.get(e),s=t.Ma.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),qc(t.remoteStore,r.targetId))}async function I0(n,e,t){const r=D0(n);try{const s=await function(o,c){const l=se(o),d=ze.now(),f=c.reduce((b,k)=>b.add(k.key),le());let g,m;return l.persistence.runTransaction("Locally write mutations","readwrite",b=>{let k=pn(),M=le();return l.cs.getEntries(b,f).next(A=>{k=A,k.forEach((x,O)=>{O.isValidDocument()||(M=M.add(x))})}).next(()=>l.localDocuments.getOverlayedDocuments(b,k)).next(A=>{g=A;const x=[];for(const O of c){const B=Hy(O,g.get(O.key).overlayedDocument);B!=null&&x.push(new zn(O.key,B,Qd(B.value.mapValue),wt.exists(!0)))}return l.mutationQueue.addMutationBatch(b,d,x,c)}).next(A=>{m=A;const x=A.applyToLocalDocumentSet(g,M);return l.documentOverlayCache.saveOverlays(b,A.batchId,x)})}).then(()=>({batchId:m.batchId,changes:af(g)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,c,l){let d=o.Ba[o.currentUser.toKey()];d||(d=new De(me)),d=d.insert(c,l),o.Ba[o.currentUser.toKey()]=d}(r,s.batchId,t),await ci(r,s.changes),await Qo(r.remoteStore)}catch(s){const i=Qc(s,"Failed to persist write");t.reject(i)}}async function Uf(n,e){const t=se(n);try{const r=await Uv(t.localStore,e);e.targetChanges.forEach((s,i)=>{const o=t.Na.get(i);o&&(ye(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1),s.addedDocuments.size>0?o.va=!0:s.modifiedDocuments.size>0?ye(o.va):s.removedDocuments.size>0&&(ye(o.va),o.va=!1))}),await ci(t,r,e)}catch(r){await ni(r)}}function oh(n,e,t){const r=se(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const s=[];r.Fa.forEach((i,o)=>{const c=o.view.Z_(e);c.snapshot&&s.push(c.snapshot)}),function(o,c){const l=se(o);l.onlineState=c;let d=!1;l.queries.forEach((f,g)=>{for(const m of g.j_)m.Z_(c)&&(d=!0)}),d&&Jc(l)}(r.eventManager,e),s.length&&r.Ca.d_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function A0(n,e,t){const r=se(n);r.sharedClientState.updateQueryState(e,"rejected",t);const s=r.Na.get(e),i=s&&s.key;if(i){let o=new De(H.comparator);o=o.insert(i,ut.newNoDocument(i,re.min()));const c=le().add(i),l=new Ho(re.min(),new Map,new De(me),o,c);await Uf(r,l),r.Oa=r.Oa.remove(i),r.Na.delete(e),el(r)}else await rc(r.localStore,e,!1).then(()=>ic(r,e,t)).catch(ni)}async function S0(n,e){const t=se(n),r=e.batch.batchId;try{const s=await Fv(t.localStore,e);$f(t,r,null),Bf(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await ci(t,s)}catch(s){await ni(s)}}async function R0(n,e,t){const r=se(n);try{const s=await function(o,c){const l=se(o);return l.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let f;return l.mutationQueue.lookupMutationBatch(d,c).next(g=>(ye(g!==null),f=g.keys(),l.mutationQueue.removeMutationBatch(d,g))).next(()=>l.mutationQueue.performConsistencyCheck(d)).next(()=>l.documentOverlayCache.removeOverlaysForBatchId(d,f,c)).next(()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,f)).next(()=>l.localDocuments.getDocuments(d,f))})}(r.localStore,e);$f(r,e,t),Bf(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await ci(r,s)}catch(s){await ni(s)}}function Bf(n,e){(n.ka.get(e)||[]).forEach(t=>{t.resolve()}),n.ka.delete(e)}function $f(n,e,t){const r=se(n);let s=r.Ba[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ba[r.currentUser.toKey()]=s}}function ic(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Ma.get(e))n.Fa.delete(r),t&&n.Ca.$a(r,t);n.Ma.delete(e),n.isPrimaryClient&&n.La.gr(e).forEach(r=>{n.La.containsKey(r)||jf(n,r)})}function jf(n,e){n.xa.delete(e.path.canonicalString());const t=n.Oa.get(e);t!==null&&(qc(n.remoteStore,t),n.Oa=n.Oa.remove(e),n.Na.delete(t),el(n))}function ah(n,e,t){for(const r of t)r instanceof Lf?(n.La.addReference(r.key,e),k0(n,r)):r instanceof xf?(q("SyncEngine","Document no longer in limbo: "+r.key),n.La.removeReference(r.key,e),n.La.containsKey(r.key)||jf(n,r.key)):ee()}function k0(n,e){const t=e.key,r=t.path.canonicalString();n.Oa.get(t)||n.xa.has(r)||(q("SyncEngine","New document in limbo: "+t),n.xa.add(r),el(n))}function el(n){for(;n.xa.size>0&&n.Oa.size<n.maxConcurrentLimboResolutions;){const e=n.xa.values().next().value;n.xa.delete(e);const t=new H(Ae.fromString(e)),r=n.qa.next();n.Na.set(r,new _0(t)),n.Oa=n.Oa.insert(t,r),Cf(n.remoteStore,new Nn(jt(Bo(t.path)),r,"TargetPurposeLimboResolution",Dc.oe))}}async function ci(n,e,t){const r=se(n),s=[],i=[],o=[];r.Fa.isEmpty()||(r.Fa.forEach((c,l)=>{o.push(r.Ka(l,e,t).then(d=>{var f;if((d||t)&&r.isPrimaryClient){const g=d?!d.fromCache:(f=t?.targetChanges.get(l.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(l.targetId,g?"current":"not-current")}if(d){s.push(d);const g=zc.Wi(l.targetId,d);i.push(g)}}))}),await Promise.all(o),r.Ca.d_(s),await async function(l,d){const f=se(l);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",g=>L.forEach(d,m=>L.forEach(m.$i,b=>f.persistence.referenceDelegate.addReference(g,m.targetId,b)).next(()=>L.forEach(m.Ui,b=>f.persistence.referenceDelegate.removeReference(g,m.targetId,b)))))}catch(g){if(!ri(g))throw g;q("LocalStore","Failed to update sequence numbers: "+g)}for(const g of d){const m=g.targetId;if(!g.fromCache){const b=f.os.get(m),k=b.snapshotVersion,M=b.withLastLimboFreeSnapshotVersion(k);f.os=f.os.insert(m,M)}}}(r.localStore,i))}async function P0(n,e){const t=se(n);if(!t.currentUser.isEqual(e)){q("SyncEngine","User change. New user:",e.toKey());const r=await Sf(t.localStore,e);t.currentUser=e,function(i,o){i.ka.forEach(c=>{c.forEach(l=>{l.reject(new z(V.CANCELLED,o))})}),i.ka.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await ci(t,r.hs)}}function C0(n,e){const t=se(n),r=t.Na.get(e);if(r&&r.va)return le().add(r.key);{let s=le();const i=t.Ma.get(e);if(!i)return s;for(const o of i){const c=t.Fa.get(o);s=s.unionWith(c.view.Va)}return s}}function zf(n){const e=se(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Uf.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=C0.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=A0.bind(null,e),e.Ca.d_=f0.bind(null,e.eventManager),e.Ca.$a=p0.bind(null,e.eventManager),e}function D0(n){const e=se(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=S0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=R0.bind(null,e),e}class To{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Go(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return xv(this.persistence,new Ov,e.initialUser,this.serializer)}Ga(e){return new Mv(jc.Zr,this.serializer)}Wa(e){return new qv}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}To.provider={build:()=>new To};class oc{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>oh(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=P0.bind(null,this.syncEngine),await u0(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new d0}()}createDatastore(e){const t=Go(e.databaseInfo.databaseId),r=function(i){return new Kv(i)}(e.databaseInfo);return function(i,o,c,l){return new Xv(i,o,c,l)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(r,s,i,o,c){return new Zv(r,s,i,o,c)}(this.localStore,this.datastore,e.asyncQueue,t=>oh(this.syncEngine,t,0),function(){return th.D()?new th:new Wv}())}createSyncEngine(e,t){return function(s,i,o,c,l,d,f){const g=new y0(s,i,o,c,l,d);return f&&(g.Qa=!0),g}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(s){const i=se(s);q("RemoteStore","RemoteStore shutting down."),i.L_.add(5),await ai(i),i.k_.shutdown(),i.q_.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}oc.provider={build:()=>new oc};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tl{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):fn("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout(()=>{this.muted||e(t)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M0{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=s,this.user=Et.UNAUTHENTICATED,this.clientId=Hd.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{q("FirestoreClient","Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(q("FirestoreClient","Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new un;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=Qc(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function Pa(n,e){n.asyncQueue.verifyOperationInProgress(),q("FirestoreClient","Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async s=>{r.isEqual(s)||(await Sf(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function ch(n,e){n.asyncQueue.verifyOperationInProgress();const t=await V0(n);q("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>nh(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,s)=>nh(e.remoteStore,s)),n._onlineComponents=e}async function V0(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){q("FirestoreClient","Using user provided OfflineComponentProvider");try{await Pa(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!function(s){return s.name==="FirebaseError"?s.code===V.FAILED_PRECONDITION||s.code===V.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(t))throw t;$s("Error using user provided cache. Falling back to memory cache: "+t),await Pa(n,new To)}}else q("FirestoreClient","Using default OfflineComponentProvider"),await Pa(n,new To);return n._offlineComponents}async function qf(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(q("FirestoreClient","Using user provided OnlineComponentProvider"),await ch(n,n._uninitializedComponentsProvider._online)):(q("FirestoreClient","Using default OnlineComponentProvider"),await ch(n,new oc))),n._onlineComponents}function N0(n){return qf(n).then(e=>e.syncEngine)}async function Io(n){const e=await qf(n),t=e.eventManager;return t.onListen=v0.bind(null,e.syncEngine),t.onUnlisten=w0.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=E0.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=T0.bind(null,e.syncEngine),t}function O0(n,e,t={}){const r=new un;return n.asyncQueue.enqueueAndForget(async()=>function(i,o,c,l,d){const f=new tl({next:m=>{f.Za(),o.enqueueAndForget(()=>Xc(i,g));const b=m.docs.has(c);!b&&m.fromCache?d.reject(new z(V.UNAVAILABLE,"Failed to get document because the client is offline.")):b&&m.fromCache&&l&&l.source==="server"?d.reject(new z(V.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),g=new Zc(Bo(c.path),f,{includeMetadataChanges:!0,_a:!0});return Yc(i,g)}(await Io(n),n.asyncQueue,e,t,r)),r.promise}function L0(n,e,t={}){const r=new un;return n.asyncQueue.enqueueAndForget(async()=>function(i,o,c,l,d){const f=new tl({next:m=>{f.Za(),o.enqueueAndForget(()=>Xc(i,g)),m.fromCache&&l.source==="server"?d.reject(new z(V.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(m)},error:m=>d.reject(m)}),g=new Zc(c,f,{includeMetadataChanges:!0,_a:!0});return Yc(i,g)}(await Io(n),n.asyncQueue,e,t,r)),r.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wf(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lh=new Map;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hf(n,e,t){if(!t)throw new z(V.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function x0(n,e,t,r){if(e===!0&&r===!0)throw new z(V.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function uh(n){if(!H.isDocumentKey(n))throw new z(V.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function hh(n){if(H.isDocumentKey(n))throw new z(V.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Yo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":ee()}function Ct(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new z(V.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Yo(n);throw new z(V.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dh{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new z(V.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new z(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}x0("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Wf((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new z(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new z(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new z(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class nl{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new dh({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new z(V.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new z(V.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new dh(e),e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new ny;switch(r.type){case"firstParty":return new iy(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new z(V.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){const r=lh.get(t);r&&(q("ComponentProvider","Removing Datastore"),lh.delete(t),r.terminate())}(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qn{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new qn(this.firestore,e,this._query)}}class mt{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Fn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new mt(this.firestore,e,this._key)}}class Fn extends qn{constructor(e,t,r){super(e,t,Bo(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new mt(this.firestore,null,new H(e))}withConverter(e){return new Fn(this.firestore,e,this._path)}}function Le(n,e,...t){if(n=qe(n),Hf("collection","path",e),n instanceof nl){const r=Ae.fromString(e,...t);return hh(r),new Fn(n,null,r)}{if(!(n instanceof mt||n instanceof Fn))throw new z(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(Ae.fromString(e,...t));return hh(r),new Fn(n.firestore,null,r)}}function Tt(n,e,...t){if(n=qe(n),arguments.length===1&&(e=Hd.newId()),Hf("doc","path",e),n instanceof nl){const r=Ae.fromString(e,...t);return uh(r),new mt(n,null,new H(r))}{if(!(n instanceof mt||n instanceof Fn))throw new z(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(Ae.fromString(e,...t));return uh(r),new mt(n.firestore,n instanceof Fn?n.converter:null,new H(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fh{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new kf(this,"async_queue_retry"),this.Vu=()=>{const r=ka();r&&q("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;const t=ka();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;const t=ka();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise(()=>{});const t=new un;return this.gu(()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Pu.push(e),this.pu()))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!ri(e))throw e;q("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go(()=>this.pu())}}gu(e){const t=this.mu.then(()=>(this.du=!0,e().catch(r=>{this.Eu=r,this.du=!1;const s=function(o){let c=o.message||"";return o.stack&&(c=o.stack.includes(o.message)?o.stack:o.message+`
`+o.stack),c}(r);throw fn("INTERNAL UNHANDLED ERROR: ",s),r}).then(r=>(this.du=!1,r))));return this.mu=t,t}enqueueAfterDelay(e,t,r){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);const s=Kc.createAndSchedule(this,e,t,r,i=>this.yu(i));return this.Tu.push(s),s}fu(){this.Eu&&ee()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(const t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then(()=>{this.Tu.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(const t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()})}Du(e){this.Ru.push(e)}yu(e){const t=this.Tu.indexOf(e);this.Tu.splice(t,1)}}function ph(n){return function(t,r){if(typeof t!="object"||t===null)return!1;const s=t;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(n,["next","error","complete"])}class mn extends nl{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new fh,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new fh(e),this._firestoreClient=void 0,await e}}}function F0(n,e,t){t||(t="(default)");const r=Pc(n,"firestore");if(r.isInitialized(t)){const s=r.getImmediate({identifier:t}),i=r.getOptions(t);if(Us(i,e))return s;throw new z(V.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new z(V.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new z(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return r.initialize({options:e,instanceIdentifier:t})}function li(n){if(n._terminated)throw new z(V.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||U0(n),n._firestoreClient}function U0(n){var e,t,r;const s=n._freezeSettings(),i=function(c,l,d,f){return new yy(c,l,d,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Wf(f.experimentalLongPollingOptions),f.useFetchStreams)}(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,s);n._componentsProvider||!((t=s.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),n._firestoreClient=new M0(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&function(c){const l=c?._online.build();return{_offline:c?._offline.build(l),_online:l}}(n._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yr{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Yr(nt.fromBase64String(e))}catch(t){throw new z(V.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Yr(nt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ns{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new z(V.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new et(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rl{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sl{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new z(V.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new z(V.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return me(this._lat,e._lat)||me(this._long,e._long)}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class il{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B0=/^__.*__$/;class $0{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new zn(e,this.data,this.fieldMask,t,this.fieldTransforms):new ii(e,this.data,t,this.fieldTransforms)}}class Gf{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new zn(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Kf(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ee()}}class ol{constructor(e,t,r,s,i,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.vu(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new ol(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.Ou(e),s}Nu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.vu(),s}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return Ao(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(Kf(this.Cu)&&B0.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}}class j0{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Go(e)}Qu(e,t,r,s=!1){return new ol({Cu:e,methodName:t,qu:r,path:et.emptyPath(),xu:!1,ku:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Xo(n){const e=n._freezeSettings(),t=Go(n._databaseId);return new j0(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Qf(n,e,t,r,s,i={}){const o=n.Qu(i.merge||i.mergeFields?2:0,e,t,s);al("Data must be an object, but it was:",o,r);const c=Jf(r,o);let l,d;if(i.merge)l=new Rt(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const f=[];for(const g of i.mergeFields){const m=ac(e,g,t);if(!o.contains(m))throw new z(V.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);ep(f,m)||f.push(m)}l=new Rt(f),d=o.fieldTransforms.filter(g=>l.covers(g.field))}else l=null,d=o.fieldTransforms;return new $0(new bt(c),l,d)}class Jo extends rl{_toFieldTransform(e){if(e.Cu!==2)throw e.Cu===1?e.Bu(`${this._methodName}() can only appear at the top level of your update data`):e.Bu(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Jo}}function Yf(n,e,t,r){const s=n.Qu(1,e,t);al("Data must be an object, but it was:",s,r);const i=[],o=bt.empty();Er(r,(l,d)=>{const f=cl(e,l,t);d=qe(d);const g=s.Nu(f);if(d instanceof Jo)i.push(f);else{const m=ui(d,g);m!=null&&(i.push(f),o.set(f,m))}});const c=new Rt(i);return new Gf(o,c,s.fieldTransforms)}function Xf(n,e,t,r,s,i){const o=n.Qu(1,e,t),c=[ac(e,r,t)],l=[s];if(i.length%2!=0)throw new z(V.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)c.push(ac(e,i[m])),l.push(i[m+1]);const d=[],f=bt.empty();for(let m=c.length-1;m>=0;--m)if(!ep(d,c[m])){const b=c[m];let k=l[m];k=qe(k);const M=o.Nu(b);if(k instanceof Jo)d.push(b);else{const A=ui(k,M);A!=null&&(d.push(b),f.set(b,A))}}const g=new Rt(d);return new Gf(f,g,o.fieldTransforms)}function z0(n,e,t,r=!1){return ui(t,n.Qu(r?4:3,e))}function ui(n,e){if(Zf(n=qe(n)))return al("Unsupported field value:",e,n),Jf(n,e);if(n instanceof rl)return function(r,s){if(!Kf(s.Cu))throw s.Bu(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Bu(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const c of r){let l=ui(c,s.Lu(o));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),o++}return{arrayValue:{values:i}}}(n,e)}return function(r,s){if((r=qe(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return By(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=ze.fromDate(r);return{timestampValue:bo(s.serializer,i)}}if(r instanceof ze){const i=new ze(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:bo(s.serializer,i)}}if(r instanceof sl)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Yr)return{bytesValue:vf(s.serializer,r._byteString)};if(r instanceof mt){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Bu(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Bc(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof il)return function(o,c){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:o.toArray().map(l=>{if(typeof l!="number")throw c.Bu("VectorValues must only contain numeric values.");return xc(c.serializer,l)})}}}}}}(r,s);throw s.Bu(`Unsupported field value: ${Yo(r)}`)}(n,e)}function Jf(n,e){const t={};return Gd(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Er(n,(r,s)=>{const i=ui(s,e.Mu(r));i!=null&&(t[r]=i)}),{mapValue:{fields:t}}}function Zf(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ze||n instanceof sl||n instanceof Yr||n instanceof mt||n instanceof rl||n instanceof il)}function al(n,e,t){if(!Zf(t)||!function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)}(t)){const r=Yo(t);throw r==="an object"?e.Bu(n+" a custom object"):e.Bu(n+" "+r)}}function ac(n,e,t){if((e=qe(e))instanceof ns)return e._internalPath;if(typeof e=="string")return cl(n,e);throw Ao("Field path arguments must be of type string or ",n,!1,void 0,t)}const q0=new RegExp("[~\\*/\\[\\]]");function cl(n,e,t){if(e.search(q0)>=0)throw Ao(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new ns(...e.split("."))._internalPath}catch{throw Ao(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Ao(n,e,t,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||o)&&(l+=" (found",i&&(l+=` in field ${r}`),o&&(l+=` in document ${s}`),l+=")"),new z(V.INVALID_ARGUMENT,c+n+l)}function ep(n,e){return n.some(t=>t.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tp{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new mt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new W0(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(ll("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class W0 extends tp{data(){return super.data()}}function ll(n,e){return typeof e=="string"?cl(n,e):e instanceof ns?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function np(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new z(V.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class ul{}class rp extends ul{}function ft(n,e,...t){let r=[];e instanceof ul&&r.push(e),r=r.concat(t),function(i){const o=i.filter(l=>l instanceof hl).length,c=i.filter(l=>l instanceof Zo).length;if(o>1||o>0&&c>0)throw new z(V.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(const s of r)n=s._apply(n);return n}class Zo extends rp{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new Zo(e,t,r)}_apply(e){const t=this._parse(e);return sp(e._query,t),new qn(e.firestore,e.converter,Ja(e._query,t))}_parse(e){const t=Xo(e.firestore);return function(i,o,c,l,d,f,g){let m;if(d.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new z(V.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){gh(g,f);const b=[];for(const k of g)b.push(mh(l,i,k));m={arrayValue:{values:b}}}else m=mh(l,i,g)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||gh(g,f),m=z0(c,o,g,f==="in"||f==="not-in");return je.create(d,f,m)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Ce(n,e,t){const r=e,s=ll("where",n);return Zo._create(s,r,t)}class hl extends ul{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new hl(e,t)}_parse(e){const t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:Ot.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:(function(s,i){let o=s;const c=i.getFlattenedFilters();for(const l of c)sp(o,l),o=Ja(o,l)}(e._query,t),new qn(e.firestore,e.converter,Ja(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class dl extends rp{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new dl(e,t,r)}_apply(e){return new qn(e.firestore,e.converter,yo(e._query,this._limit,this._limitType))}}function lr(n){return dl._create("limit",n,"F")}function mh(n,e,t){if(typeof(t=qe(t))=="string"){if(t==="")throw new z(V.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!nf(e)&&t.indexOf("/")!==-1)throw new z(V.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(Ae.fromString(t));if(!H.isDocumentKey(r))throw new z(V.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Lu(n,new H(r))}if(t instanceof mt)return Lu(n,t._key);throw new z(V.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Yo(t)}.`)}function gh(n,e){if(!Array.isArray(n)||n.length===0)throw new z(V.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function sp(n,e){const t=function(s,i){for(const o of s)for(const c of o.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null}(n.filters,function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new z(V.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new z(V.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class H0{convertValue(e,t="none"){switch(_r(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ne(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(gr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw ee()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return Er(e,(s,i)=>{r[s]=this.convertValue(i,t)}),r}convertVectorValue(e){var t,r,s;const i=(s=(r=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.map(o=>Ne(o.doubleValue));return new il(i)}convertGeoPoint(e){return new sl(Ne(e.latitude),Ne(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Vc(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(zs(e));default:return null}}convertTimestamp(e){const t=$n(e);return new ze(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=Ae.fromString(e);ye(Af(r));const s=new qs(r.get(1),r.get(3)),i=new H(r.popFirst(5));return s.isEqual(t)||fn(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ip(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cs{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class op extends tp{constructor(e,t,r,s,i,o){super(e,t,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new eo(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(ll("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}}class eo extends op{data(e={}){return super.data(e)}}class ap{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Cs(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new eo(this._firestore,this._userDataWriter,r.key,r,new Cs(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new z(V.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(c=>{const l=new eo(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Cs(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{const l=new eo(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Cs(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,f=-1;return c.type!==0&&(d=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),f=o.indexOf(c.doc.key)),{type:G0(c.type),doc:l,oldIndex:d,newIndex:f}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}}function G0(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ee()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function K0(n){n=Ct(n,mt);const e=Ct(n.firestore,mn);return O0(li(e),n._key).then(t=>cp(e,n,t))}class fl extends H0{constructor(e){super(),this.firestore=e}convertBytes(e){return new Yr(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new mt(this.firestore,null,t)}}function Q0(n){n=Ct(n,qn);const e=Ct(n.firestore,mn),t=li(e),r=new fl(e);return np(n._query),L0(t,n._query).then(s=>new ap(e,r,n,s))}function Y0(n,e,t,...r){n=Ct(n,mt);const s=Ct(n.firestore,mn),i=Xo(s);let o;return o=typeof(e=qe(e))=="string"||e instanceof ns?Xf(i,"updateDoc",n._key,e,t,r):Yf(i,"updateDoc",n._key,e),ea(s,[o.toMutation(n._key,wt.exists(!0))])}function X0(n){return ea(Ct(n.firestore,mn),[new Wo(n._key,wt.none())])}function J0(n,e){const t=Ct(n.firestore,mn),r=Tt(n),s=ip(n.converter,e);return ea(t,[Qf(Xo(n.firestore),"addDoc",r._key,s,n.converter!==null,{}).toMutation(r._key,wt.exists(!1))]).then(()=>r)}function Z0(n,...e){var t,r,s;n=qe(n);let i={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||ph(e[o])||(i=e[o],o++);const c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(ph(e[o])){const g=e[o];e[o]=(t=g.next)===null||t===void 0?void 0:t.bind(g),e[o+1]=(r=g.error)===null||r===void 0?void 0:r.bind(g),e[o+2]=(s=g.complete)===null||s===void 0?void 0:s.bind(g)}let l,d,f;if(n instanceof mt)d=Ct(n.firestore,mn),f=Bo(n._key.path),l={next:g=>{e[o]&&e[o](cp(d,n,g))},error:e[o+1],complete:e[o+2]};else{const g=Ct(n,qn);d=Ct(g.firestore,mn),f=g._query;const m=new fl(d);l={next:b=>{e[o]&&e[o](new ap(d,m,g,b))},error:e[o+1],complete:e[o+2]},np(n._query)}return function(m,b,k,M){const A=new tl(M),x=new Zc(b,A,k);return m.asyncQueue.enqueueAndForget(async()=>Yc(await Io(m),x)),()=>{A.Za(),m.asyncQueue.enqueueAndForget(async()=>Xc(await Io(m),x))}}(li(d),f,c,l)}function ea(n,e){return function(r,s){const i=new un;return r.asyncQueue.enqueueAndForget(async()=>I0(await N0(r),s,i)),i.promise}(li(n),e)}function cp(n,e,t){const r=t.docs.get(e._key),s=new fl(n);return new op(n,s,e._key,r,new Cs(t.hasPendingWrites,t.fromCache),e.converter)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eE{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Xo(e)}set(e,t,r){this._verifyNotCommitted();const s=Ca(e,this._firestore),i=ip(s.converter,t,r),o=Qf(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,wt.none())),this}update(e,t,r,...s){this._verifyNotCommitted();const i=Ca(e,this._firestore);let o;return o=typeof(t=qe(t))=="string"||t instanceof ns?Xf(this._dataReader,"WriteBatch.update",i._key,t,r,s):Yf(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(o.toMutation(i._key,wt.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=Ca(e,this._firestore);return this._mutations=this._mutations.concat(new Wo(t._key,wt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new z(V.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Ca(n,e){if((n=qe(n)).firestore!==e)throw new z(V.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tE(n){return li(n=Ct(n,mn)),new eE(n,e=>ea(n,e))}(function(e,t=!0){(function(s){Zr=s})(Jr),qr(new pr("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),c=new mn(new ry(r.getProvider("auth-internal")),new ay(r.getProvider("app-check-internal")),function(d,f){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new z(V.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new qs(d.options.projectId,f)}(o,s),o);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),xn(Du,"4.7.3",e),xn(Du,"4.7.3","esm2017")})();function pl(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(n);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(n,r[s])&&(t[r[s]]=n[r[s]]);return t}function lp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const nE=lp,up=new ei("auth","Firebase",lp());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const So=new Rc("@firebase/auth");function rE(n,...e){So.logLevel<=he.WARN&&So.warn(`Auth (${Jr}): ${n}`,...e)}function to(n,...e){So.logLevel<=he.ERROR&&So.error(`Auth (${Jr}): ${n}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gn(n,...e){throw ml(n,...e)}function qt(n,...e){return ml(n,...e)}function hp(n,e,t){const r=Object.assign(Object.assign({},nE()),{[e]:t});return new ei("auth","Firebase",r).create(e,{appName:n.name})}function Un(n){return hp(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ml(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return up.create(n,...e)}function Z(n,e,...t){if(!n)throw ml(e,...t)}function an(n){const e="INTERNAL ASSERTION FAILED: "+n;throw to(e),new Error(e)}function _n(n,e){n||an(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cc(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function sE(){return _h()==="http:"||_h()==="https:"}function _h(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iE(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(sE()||Mg()||"connection"in navigator)?navigator.onLine:!0}function oE(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hi{constructor(e,t){this.shortDelay=e,this.longDelay=t,_n(t>e,"Short delay should be less than long delay!"),this.isMobile=Pg()||Vg()}get(){return iE()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gl(n,e){_n(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dp{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;an("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;an("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;an("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aE={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cE=new hi(3e4,6e4);function ta(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function rs(n,e,t,r,s={}){return fp(n,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const c=ti(Object.assign({key:n.config.apiKey},o)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const d=Object.assign({method:e,headers:l},i);return Dg()||(d.referrerPolicy="no-referrer"),dp.fetch()(mp(n,n.config.apiHost,t,c),d)})}async function fp(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},aE),e);try{const s=new lE(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Bi(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const c=i.ok?o.errorMessage:o.error.message,[l,d]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Bi(n,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw Bi(n,"email-already-in-use",o);if(l==="USER_DISABLED")throw Bi(n,"user-disabled",o);const f=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw hp(n,f,d);gn(n,f)}}catch(s){if(s instanceof yn)throw s;gn(n,"network-request-failed",{message:String(s)})}}async function pp(n,e,t,r,s={}){const i=await rs(n,e,t,r,s);return"mfaPendingCredential"in i&&gn(n,"multi-factor-auth-required",{_serverResponse:i}),i}function mp(n,e,t,r){const s=`${e}${t}?${r}`;return n.config.emulator?gl(n.config,s):`${n.config.apiScheme}://${s}`}class lE{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(qt(this.auth,"network-request-failed")),cE.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function Bi(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const s=qt(n,e,r);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function uE(n,e){return rs(n,"POST","/v1/accounts:delete",e)}async function gp(n,e){return rs(n,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xs(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function hE(n,e=!1){const t=qe(n),r=await t.getIdToken(e),s=_l(r);Z(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i?.sign_in_provider;return{claims:s,token:r,authTime:xs(Da(s.auth_time)),issuedAtTime:xs(Da(s.iat)),expirationTime:xs(Da(s.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Da(n){return Number(n)*1e3}function _l(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return to("JWT malformed, contained fewer than 3 sections"),null;try{const s=Md(t);return s?JSON.parse(s):(to("Failed to decode base64 JWT payload"),null)}catch(s){return to("Caught error parsing JWT payload as JSON",s?.toString()),null}}function yh(n){const e=_l(n);return Z(e,"internal-error"),Z(typeof e.exp<"u","internal-error"),Z(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ks(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof yn&&dE(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function dE({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fE{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lc{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=xs(this.lastLoginAt),this.creationTime=xs(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ro(n){var e;const t=n.auth,r=await n.getIdToken(),s=await Ks(n,gp(t,{idToken:r}));Z(s?.users.length,t,"internal-error");const i=s.users[0];n._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?_p(i.providerUserInfo):[],c=mE(n.providerData,o),l=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!c?.length,f=l?d:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new lc(i.createdAt,i.lastLoginAt),isAnonymous:f};Object.assign(n,g)}async function pE(n){const e=qe(n);await Ro(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function mE(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function _p(n){return n.map(e=>{var{providerId:t}=e,r=pl(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gE(n,e){const t=await fp(n,{},async()=>{const r=ti({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,o=mp(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();return c["Content-Type"]="application/x-www-form-urlencoded",dp.fetch()(o,{method:"POST",headers:c,body:r})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function _E(n,e){return rs(n,"POST","/v2/accounts:revokeToken",ta(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Br{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){Z(e.idToken,"internal-error"),Z(typeof e.idToken<"u","internal-error"),Z(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):yh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){Z(e.length!==0,"internal-error");const t=yh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(Z(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:s,expiresIn:i}=await gE(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:s,expirationTime:i}=t,o=new Br;return r&&(Z(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(Z(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(Z(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Br,this.toJSON())}_performRefresh(){return an("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rn(n,e){Z(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class cn{constructor(e){var{uid:t,auth:r,stsTokenManager:s}=e,i=pl(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new fE(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new lc(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await Ks(this,this.stsTokenManager.getToken(this.auth,e));return Z(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return hE(this,e)}reload(){return pE(this)}_assign(e){this!==e&&(Z(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new cn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){Z(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Ro(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(on(this.auth.app))return Promise.reject(Un(this.auth));const e=await this.getIdToken();return await Ks(this,uE(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,s,i,o,c,l,d,f;const g=(r=t.displayName)!==null&&r!==void 0?r:void 0,m=(s=t.email)!==null&&s!==void 0?s:void 0,b=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,k=(o=t.photoURL)!==null&&o!==void 0?o:void 0,M=(c=t.tenantId)!==null&&c!==void 0?c:void 0,A=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,x=(d=t.createdAt)!==null&&d!==void 0?d:void 0,O=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:B,emailVerified:W,isAnonymous:X,providerData:G,stsTokenManager:S}=t;Z(B&&S,e,"internal-error");const v=Br.fromJSON(this.name,S);Z(typeof B=="string",e,"internal-error"),Rn(g,e.name),Rn(m,e.name),Z(typeof W=="boolean",e,"internal-error"),Z(typeof X=="boolean",e,"internal-error"),Rn(b,e.name),Rn(k,e.name),Rn(M,e.name),Rn(A,e.name),Rn(x,e.name),Rn(O,e.name);const w=new cn({uid:B,auth:e,email:m,emailVerified:W,displayName:g,isAnonymous:X,photoURL:k,phoneNumber:b,tenantId:M,stsTokenManager:v,createdAt:x,lastLoginAt:O});return G&&Array.isArray(G)&&(w.providerData=G.map(I=>Object.assign({},I))),A&&(w._redirectEventId=A),w}static async _fromIdTokenResponse(e,t,r=!1){const s=new Br;s.updateFromServerResponse(t);const i=new cn({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Ro(i),i}static async _fromGetAccountInfoResponse(e,t,r){const s=t.users[0];Z(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?_p(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!i?.length,c=new Br;c.updateFromIdToken(r);const l=new cn({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new lc(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(l,d),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vh=new Map;function ln(n){_n(n instanceof Function,"Expected a class definition");let e=vh.get(n);return e?(_n(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,vh.set(n,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yp{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}yp.type="NONE";const Eh=yp;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function no(n,e,t){return`firebase:${n}:${e}:${t}`}class $r{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=no(this.userKey,s.apiKey,i),this.fullPersistenceKey=no("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?cn._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new $r(ln(Eh),e,r);const s=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||ln(Eh);const o=no(r,e.config.apiKey,e.name);let c=null;for(const d of t)try{const f=await d._get(o);if(f){const g=cn._fromJSON(e,f);d!==i&&(c=g),i=d;break}}catch{}const l=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new $r(i,e,r):(i=l[0],c&&await i._set(o,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new $r(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bh(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(wp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(vp(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Ip(e))return"Blackberry";if(Ap(e))return"Webos";if(Ep(e))return"Safari";if((e.includes("chrome/")||bp(e))&&!e.includes("edge/"))return"Chrome";if(Tp(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function vp(n=ht()){return/firefox\//i.test(n)}function Ep(n=ht()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function bp(n=ht()){return/crios\//i.test(n)}function wp(n=ht()){return/iemobile/i.test(n)}function Tp(n=ht()){return/android/i.test(n)}function Ip(n=ht()){return/blackberry/i.test(n)}function Ap(n=ht()){return/webos/i.test(n)}function yl(n=ht()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function yE(n=ht()){var e;return yl(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function vE(){return Ng()&&document.documentMode===10}function Sp(n=ht()){return yl(n)||Tp(n)||Ap(n)||Ip(n)||/windows phone/i.test(n)||wp(n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rp(n,e=[]){let t;switch(n){case"Browser":t=bh(ht());break;case"Worker":t=`${bh(ht())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Jr}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EE{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=i=>new Promise((o,c)=>{try{const l=e(i);o(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bE(n,e={}){return rs(n,"GET","/v2/passwordPolicy",ta(n,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wE=6;class TE{constructor(e){var t,r,s,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:wE,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,s,i,o,c;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(s=l.containsLowercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(o=l.containsNumericCharacter)!==null&&o!==void 0?o:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class IE{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new wh(this),this.idTokenSubscription=new wh(this),this.beforeStateQueue=new EE(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=up,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ln(t)),this._initializationPromise=this.queue(async()=>{var r,s;if(!this._deleted&&(this.persistenceManager=await $r.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await gp(this,{idToken:e}),r=await cn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(on(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=s?._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===c)&&l?.user&&(s=l.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return Z(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Ro(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=oE()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(on(this.app))return Promise.reject(Un(this));const t=e?qe(e):null;return t&&Z(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&Z(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return on(this.app)?Promise.reject(Un(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return on(this.app)?Promise.reject(Un(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ln(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await bE(this),t=new TE(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new ei("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await _E(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&ln(e)||this._popupRedirectResolver;Z(t,this,"argument-error"),this.redirectPersistenceManager=await $r.create(this,[ln(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(Z(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,r,s);return()=>{o=!0,l()}}else{const l=e.addObserver(t);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return Z(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Rp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&rE(`Error while retrieving App Check token: ${t.error}`),t?.token}}function na(n){return qe(n)}class wh{constructor(e){this.auth=e,this.observer=null,this.addObserver=jg(t=>this.observer=t)}get next(){return Z(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let vl={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function AE(n){vl=n}function SE(n){return vl.loadJS(n)}function RE(){return vl.gapiScript}function kE(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function PE(n,e){const t=Pc(n,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(Us(i,e??{}))return s;gn(s,"already-initialized")}return t.initialize({options:e})}function CE(n,e){const t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(ln);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}function DE(n,e,t){const r=na(n);Z(r._canInitEmulator,r,"emulator-config-failed"),Z(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=kp(e),{host:o,port:c}=ME(e),l=c===null?"":`:${c}`;r.config.emulator={url:`${i}//${o}${l}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})}),VE()}function kp(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function ME(n){const e=kp(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:Th(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:Th(o)}}}function Th(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function VE(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pp{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return an("not implemented")}_getIdTokenResponse(e){return an("not implemented")}_linkToIdToken(e,t){return an("not implemented")}_getReauthenticationResolver(e){return an("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function jr(n,e){return pp(n,"POST","/v1/accounts:signInWithIdp",ta(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const NE="http://localhost";class yr extends Pp{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new yr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):gn("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=t,i=pl(t,["providerId","signInMethod"]);if(!r||!s)return null;const o=new yr(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return jr(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,jr(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,jr(e,t)}buildRequest(){const e={requestUri:NE,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ti(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cp{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class di extends Cp{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cn extends di{constructor(){super("facebook.com")}static credential(e){return yr._fromParams({providerId:Cn.PROVIDER_ID,signInMethod:Cn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Cn.credentialFromTaggedObject(e)}static credentialFromError(e){return Cn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Cn.credential(e.oauthAccessToken)}catch{return null}}}Cn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Cn.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dn extends di{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return yr._fromParams({providerId:Dn.PROVIDER_ID,signInMethod:Dn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Dn.credentialFromTaggedObject(e)}static credentialFromError(e){return Dn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return Dn.credential(t,r)}catch{return null}}}Dn.GOOGLE_SIGN_IN_METHOD="google.com";Dn.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mn extends di{constructor(){super("github.com")}static credential(e){return yr._fromParams({providerId:Mn.PROVIDER_ID,signInMethod:Mn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Mn.credentialFromTaggedObject(e)}static credentialFromError(e){return Mn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Mn.credential(e.oauthAccessToken)}catch{return null}}}Mn.GITHUB_SIGN_IN_METHOD="github.com";Mn.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vn extends di{constructor(){super("twitter.com")}static credential(e,t){return yr._fromParams({providerId:Vn.PROVIDER_ID,signInMethod:Vn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Vn.credentialFromTaggedObject(e)}static credentialFromError(e){return Vn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return Vn.credential(t,r)}catch{return null}}}Vn.TWITTER_SIGN_IN_METHOD="twitter.com";Vn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){const i=await cn._fromIdTokenResponse(e,r,s),o=Ih(r);return new vr({user:i,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const s=Ih(r);return new vr({user:e,providerId:s,_tokenResponse:r,operationType:t})}}function Ih(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ko extends yn{constructor(e,t,r,s){var i;super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,ko.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new ko(e,t,r,s)}}function Dp(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?ko._fromErrorAndOperation(n,i,e,r):i})}async function OE(n,e,t=!1){const r=await Ks(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return vr._forOperation(n,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function LE(n,e,t=!1){const{auth:r}=n;if(on(r.app))return Promise.reject(Un(r));const s="reauthenticate";try{const i=await Ks(n,Dp(r,s,e,n),t);Z(i.idToken,r,"internal-error");const o=_l(i.idToken);Z(o,r,"internal-error");const{sub:c}=o;return Z(n.uid===c,r,"user-mismatch"),vr._forOperation(n,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&gn(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xE(n,e,t=!1){if(on(n.app))return Promise.reject(Un(n));const r="signIn",s=await Dp(n,r,e),i=await vr._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function FE(n,e){return pp(n,"POST","/v1/accounts:signInWithCustomToken",ta(n,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function UE(n,e){if(on(n.app))return Promise.reject(Un(n));const t=na(n),r=await FE(t,{token:e,returnSecureToken:!0}),s=await vr._fromIdTokenResponse(t,"signIn",r);return await t._updateCurrentUser(s.user),s}function BE(n,e,t,r){return qe(n).onIdTokenChanged(e,t,r)}function $E(n,e,t){return qe(n).beforeAuthStateChanged(e,t)}function jE(n){return qe(n).signOut()}const Po="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mp{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Po,"1"),this.storage.removeItem(Po),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zE=1e3,qE=10;class Vp extends Mp{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Sp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,l)=>{this.notifyListeners(o,l)});return}const r=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);vE()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,qE):s()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},zE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Vp.type="LOCAL";const WE=Vp;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Np extends Mp{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Np.type="SESSION";const Op=Np;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HE(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ra{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const r=new ra(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(o).map(async d=>d(t.origin,i)),l=await HE(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}ra.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function El(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GE{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,l)=>{const d=El("",20);s.port1.start();const f=setTimeout(()=>{l(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(g){const m=g;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(m.data.response);break;default:clearTimeout(f),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Wt(){return window}function KE(n){Wt().location.href=n}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lp(){return typeof Wt().WorkerGlobalScope<"u"&&typeof Wt().importScripts=="function"}async function QE(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function YE(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function XE(){return Lp()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xp="firebaseLocalStorageDb",JE=1,Co="firebaseLocalStorage",Fp="fbase_key";class fi{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function sa(n,e){return n.transaction([Co],e?"readwrite":"readonly").objectStore(Co)}function ZE(){const n=indexedDB.deleteDatabase(xp);return new fi(n).toPromise()}function uc(){const n=indexedDB.open(xp,JE);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(Co,{keyPath:Fp})}catch(s){t(s)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(Co)?e(r):(r.close(),await ZE(),e(await uc()))})})}async function Ah(n,e,t){const r=sa(n,!0).put({[Fp]:e,value:t});return new fi(r).toPromise()}async function eb(n,e){const t=sa(n,!1).get(e),r=await new fi(t).toPromise();return r===void 0?null:r.value}function Sh(n,e){const t=sa(n,!0).delete(e);return new fi(t).toPromise()}const tb=800,nb=3;class Up{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await uc(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>nb)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Lp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ra._getInstance(XE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await QE(),!this.activeServiceWorker)return;this.sender=new GE(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||YE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await uc();return await Ah(e,Po,"1"),await Sh(e,Po),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Ah(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>eb(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Sh(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=sa(s,!1).getAll();return new fi(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),tb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Up.type="LOCAL";const rb=Up;new hi(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sb(n,e){return e?ln(e):(Z(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bl extends Pp{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return jr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return jr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return jr(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function ib(n){return xE(n.auth,new bl(n),n.bypassAuthState)}function ob(n){const{auth:e,user:t}=n;return Z(t,e,"internal-error"),LE(t,new bl(n),n.bypassAuthState)}async function ab(n){const{auth:e,user:t}=n;return Z(t,e,"internal-error"),OE(t,new bl(n),n.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bp{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return ib;case"linkViaPopup":case"linkViaRedirect":return ab;case"reauthViaPopup":case"reauthViaRedirect":return ob;default:gn(this.auth,"internal-error")}}resolve(e){_n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){_n(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cb=new hi(2e3,1e4);class Fr extends Bp{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,Fr.currentPopupAction&&Fr.currentPopupAction.cancel(),Fr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return Z(e,this.auth,"internal-error"),e}async onExecution(){_n(this.filter.length===1,"Popup operations only handle one event");const e=El();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(qt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(qt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Fr.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(qt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,cb.get())};e()}}Fr.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lb="pendingRedirect",ro=new Map;class ub extends Bp{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=ro.get(this.auth._key());if(!e){try{const r=await hb(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}ro.set(this.auth._key(),e)}return this.bypassAuthState||ro.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function hb(n,e){const t=pb(e),r=fb(n);if(!await r._isAvailable())return!1;const s=await r._get(t)==="true";return await r._remove(t),s}function db(n,e){ro.set(n._key(),e)}function fb(n){return ln(n._redirectPersistence)}function pb(n){return no(lb,n.config.apiKey,n.name)}async function mb(n,e,t=!1){if(on(n.app))return Promise.reject(Un(n));const r=na(n),s=sb(r,e),o=await new ub(r,s,t).execute();return o&&!t&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gb=10*60*1e3;class _b{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!yb(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!$p(e)){const s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(qt(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=gb&&this.cachedEventUids.clear(),this.cachedEventUids.has(Rh(e))}saveEventToCache(e){this.cachedEventUids.add(Rh(e)),this.lastProcessedEventTime=Date.now()}}function Rh(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function $p({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function yb(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return $p(n);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function vb(n,e={}){return rs(n,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Eb=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,bb=/^https?/;async function wb(n){if(n.config.emulator)return;const{authorizedDomains:e}=await vb(n);for(const t of e)try{if(Tb(t))return}catch{}gn(n,"unauthorized-domain")}function Tb(n){const e=cc(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const o=new URL(n);return o.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===r}if(!bb.test(t))return!1;if(Eb.test(n))return r===n;const s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ib=new hi(3e4,6e4);function kh(){const n=Wt().___jsl;if(n?.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Ab(n){return new Promise((e,t)=>{var r,s,i;function o(){kh(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{kh(),t(qt(n,"network-request-failed"))},timeout:Ib.get()})}if(!((s=(r=Wt().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=Wt().gapi)===null||i===void 0)&&i.load)o();else{const c=kE("iframefcb");return Wt()[c]=()=>{gapi.load?o():t(qt(n,"network-request-failed"))},SE(`${RE()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw so=null,e})}let so=null;function Sb(n){return so=so||Ab(n),so}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rb=new hi(5e3,15e3),kb="__/auth/iframe",Pb="emulator/auth/iframe",Cb={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Db=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Mb(n){const e=n.config;Z(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?gl(e,Pb):`https://${n.config.authDomain}/${kb}`,r={apiKey:e.apiKey,appName:n.name,v:Jr},s=Db.get(n.config.apiHost);s&&(r.eid=s);const i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${ti(r).slice(1)}`}async function Vb(n){const e=await Sb(n),t=Wt().gapi;return Z(t,n,"internal-error"),e.open({where:document.body,url:Mb(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Cb,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=qt(n,"network-request-failed"),c=Wt().setTimeout(()=>{i(o)},Rb.get());function l(){Wt().clearTimeout(c),s(r)}r.ping(l).then(l,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nb={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Ob=500,Lb=600,xb="_blank",Fb="http://localhost";class Ph{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function Ub(n,e,t,r=Ob,s=Lb){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const l=Object.assign(Object.assign({},Nb),{width:r.toString(),height:s.toString(),top:i,left:o}),d=ht().toLowerCase();t&&(c=bp(d)?xb:t),vp(d)&&(e=e||Fb,l.scrollbars="yes");const f=Object.entries(l).reduce((m,[b,k])=>`${m}${b}=${k},`,"");if(yE(d)&&c!=="_self")return Bb(e||"",c),new Ph(null);const g=window.open(e||"",c,f);Z(g,n,"popup-blocked");try{g.focus()}catch{}return new Ph(g)}function Bb(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $b="__/auth/handler",jb="emulator/auth/handler",zb=encodeURIComponent("fac");async function Ch(n,e,t,r,s,i){Z(n.config.authDomain,n,"auth-domain-config-required"),Z(n.config.apiKey,n,"invalid-api-key");const o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:Jr,eventId:s};if(e instanceof Cp){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",$g(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,g]of Object.entries({}))o[f]=g}if(e instanceof di){const f=e.getScopes().filter(g=>g!=="");f.length>0&&(o.scopes=f.join(","))}n.tenantId&&(o.tid=n.tenantId);const c=o;for(const f of Object.keys(c))c[f]===void 0&&delete c[f];const l=await n._getAppCheckToken(),d=l?`#${zb}=${encodeURIComponent(l)}`:"";return`${qb(n)}?${ti(c).slice(1)}${d}`}function qb({config:n}){return n.emulator?gl(n,jb):`https://${n.authDomain}/${$b}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ma="webStorageSupport";class Wb{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Op,this._completeRedirectFn=mb,this._overrideRedirectResult=db}async _openPopup(e,t,r,s){var i;_n((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await Ch(e,t,r,cc(),s);return Ub(e,o,El())}async _openRedirect(e,t,r,s){await this._originValidation(e);const i=await Ch(e,t,r,cc(),s);return KE(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(_n(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await Vb(e),r=new _b(e);return t.register("authEvent",s=>(Z(s?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Ma,{type:Ma},s=>{var i;const o=(i=s?.[0])===null||i===void 0?void 0:i[Ma];o!==void 0&&t(!!o),gn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=wb(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Sp()||Ep()||yl()}}const Hb=Wb;var Dh="@firebase/auth",Mh="1.7.9";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gb{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){Z(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kb(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Qb(n){qr(new pr("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;Z(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Rp(n)},d=new IE(r,s,i,l);return CE(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),qr(new pr("auth-internal",e=>{const t=na(e.getProvider("auth").getImmediate());return(r=>new Gb(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),xn(Dh,Mh,Kb(n)),xn(Dh,Mh,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yb=5*60,Xb=Nd("authIdTokenMaxAge")||Yb;let Vh=null;const Jb=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>Xb)return;const s=t?.token;Vh!==s&&(Vh=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function Zb(n=z_()){const e=Pc(n,"auth");if(e.isInitialized())return e.getImmediate();const t=PE(n,{popupRedirectResolver:Hb,persistence:[rb,WE,Op]}),r=Nd("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=Jb(i.toString());$E(t,o,()=>o(t.currentUser)),BE(t,c=>o(c))}}const s=Rg("auth");return s&&DE(t,`http://${s}`),t}function ew(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}AE({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=s=>{const i=qt("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",ew().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Qb("Browser");function Y(n){return String(n??"").replace(/\s+/g," ").trim().toUpperCase()}function Ht(n){const e=Number(n);return Number.isFinite(e)?Math.round(e*100):0}function tw({memberNames:n=[],transactions:e=[],settlements:t=[],month:r}){const s=new Set(n.map(Y).filter(Boolean)),i={};s.forEach(l=>{i[l]=0});const o=[],c=(l,d,f)=>{const g=Y(l);g&&(s.has(g)?i[g]+=d:o.push({type:"unknown_name",name:g,...f}))};for(const l of e){if(!l||typeof l.date!="string"||!l.date.startsWith(r))continue;const d=l.splits&&typeof l.splits=="object"?Object.entries(l.splits):[];if(d.length===0){o.push({type:"no_splits",id:l.id});continue}const f=Ht(l.amount);c(l.payer,f,{id:l.id});let g=0;for(const[m,b]of d){const k=Ht(b);g+=k,c(m,-k,{id:l.id})}Math.abs(g-f)>d.length&&o.push({type:"split_mismatch",id:l.id,diffSatang:g-f})}for(const l of t){if(!l||l.status!=="verified"||l.month!==r)continue;const d=Ht(l.amount);c(l.from,d,{id:l.id}),c(l.to,-d,{id:l.id})}return{balances:i,warnings:o}}function nw(n,{minSatang:e=100}={}){const t=[],r=[];for(const[l,d]of Object.entries(n))d<=-e?t.push({name:l,amt:-d}):d>=e&&r.push({name:l,amt:d});const s=(l,d)=>d.amt-l.amt||(l.name<d.name?-1:l.name>d.name?1:0);t.sort(s),r.sort(s);const i=[];let o=0,c=0;for(;o<t.length&&c<r.length;){const l=t[o],d=r[c],f=Math.min(l.amt,d.amt);f>=e&&i.push({from:l.name,to:d.name,amountSatang:f,amount:f/100}),l.amt-=f,d.amt-=f,l.amt<e&&o++,d.amt<e&&c++}return i}function jp(n){const e=Number(n)||0;return Math.abs(e)<100?0:Math.round(e/100)}function Qs(n,e){if(!n)return 0;const t=Y(e),r=n.splits&&typeof n.splits=="object"?Object.entries(n.splits):[];if(r.length===0)return Y(n.payer)===t?Ht(n.amount):0;let s=0;for(const[i,o]of r)Y(i)===t&&(s+=Ht(o));return s}function zp(n,e){return n&&Y(n.payer)===Y(e)?Ht(n.amount):0}const qp=(n,e)=>typeof n=="string"&&n.startsWith(e);function Wp({name:n,transactions:e=[],settlements:t=[],month:r}){const s=Y(n);let i=0,o=0;for(const f of e)!f||!qp(f.date,r)||(i+=zp(f,s),o+=Qs(f,s));let c=0,l=0;for(const f of t){if(!f||f.status!=="verified"||f.month!==r)continue;const g=Ht(f.amount);Y(f.from)===s&&(c+=g),Y(f.to)===s&&(l+=g)}const d=i-o+c-l;return{name:s,month:r,paid:i,share:o,sent:c,received:l,balance:d}}function Hp({memberNames:n=[],transactions:e=[],settlements:t=[],month:r}){const{balances:s,warnings:i}=tw({memberNames:n,transactions:e,settlements:t,month:r}),o=nw(s),c=Object.keys(s).sort().map(l=>{const d=Wp({name:l,transactions:e,settlements:t,month:r}),f=jp(s[l]);return{...d,balance:s[l],displayBalance:f,cleared:f===0}});return{month:r,balances:s,plan:o,warnings:i,members:c}}function wl({name:n,month:e,walletEntries:t=[],transactions:r=[],settlements:s=[]}){const i=Y(n),o=new Set;let c=0,l=0;for(const m of t){if(!m||Y(m.ownerName)!==i||!qp(m.date||m.month,e))continue;const b=m.dedupKey||m.transRef;if(b){if(o.has(b))continue;o.add(b)}const k=Ht(m.amount);k<=0||(m.type==="income"?c+=k:m.type==="expense"&&(l+=k))}const d=Wp({name:i,transactions:r,settlements:s,month:e}),f=d.share,g=l+f;return{name:i,month:e,income:c,personalExpense:l,groupShare:f,expenseTotal:g,net:c-g,receivedBack:d.received,paidBack:d.sent}}function Gp(n){return(n||[]).map(e=>({from:e.from,to:e.to,amount:Math.round(e.amountSatang/100)})).filter(e=>e.amount>=1)}const Kp=n=>[...new Set(n.map(Y).filter(Boolean))].sort();function hc(n){if(!n||typeof n!="object")return[];const e=n.splits&&typeof n.splits=="object"?Object.keys(n.splits):[];return Kp([n.payer,...e])}function Qp(n){return!n||typeof n!="object"?[]:Kp([n.from,n.to])}function rw(n,e){return n==="settlements"?Qp(e):hc(e)}function Nh(n,e){return{...e,people:rw(n,e)}}const sw=n=>/^https?:\/\//i.test(String(n||""))?String(n):"";function iw(n){const e=new Map;for(const t of n||[]){const r=t&&t.data||{},s=Y(r.name);if(!s)continue;const i={id:t.id,name:s,promptpay:r.promptpay||"",realName:r.realName||"",englishName:r.englishName||"",hasLine:!!r.lineUserId,pictureUrl:sw(r.pictureUrl),role:r.role==="admin"?"admin":"member",cardAlerts:r.cardAlerts===!0,receiptScan:r.receiptScan===!0,pendingAlerts:r.pendingAlerts!==!1,ids:[t.id]},o=e.get(s);o&&(i.ids=[...o.ids,t.id],i.cardAlerts=i.cardAlerts||o.cardAlerts,i.receiptScan=i.receiptScan||o.receiptScan,i.pendingAlerts=i.pendingAlerts&&o.pendingAlerts),!o||!o.hasLine&&i.hasLine||!o.promptpay&&i.promptpay||!o.pictureUrl&&i.pictureUrl?e.set(s,i):(o.ids=i.ids,o.cardAlerts=i.cardAlerts,o.receiptScan=i.receiptScan,o.pendingAlerts=i.pendingAlerts)}return[...e.values()]}function ow(n){return[...new Set((n||[]).map(e=>Y(e&&e.data&&e.data.name)).filter(Boolean))]}const Oh=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];function aw(n){return new Date(Number(n)+7*60*60*1e3).toISOString().slice(0,7)}function cw(n,e){const t=String(n||"").slice(0,7);return/^\d{4}-(0[1-9]|1[0-2])$/.test(t)&&t<aw(e)}function lw(n){const[e,t]=String(n).split("-").map(Number);return Oh[t-1]?`${Oh[t-1]} ${e+543}`:String(n)}function uw(n){return`เดือน ${lw(String(n).slice(0,7))} ปิดยอดแล้ว เพิ่มหรือลบบิลของเดือนนี้ไม่ได้ (ยอดเคลียร์เงินจะได้ไม่เปลี่ยน) ถ้าจำเป็นให้ผู้ดูแลหลักทำให้`}const hw={apiKey:"AIzaSyDD_3oEFAFgZyUdW2n6S36P_Ln47DIeNpc",authDomain:"deptmoney-6682a.firebaseapp.com",projectId:"deptmoney-6682a",storageBucket:"deptmoney-6682a.firebasestorage.app",messagingSenderId:"6714403201",appId:"1:6714403201:web:a98a2cefcebef5c63b6080"},Lh="2008948704-db2goT00",Yp=xd(hw),io="dm:lp",Xp=(()=>{try{return localStorage.getItem(io)==="1"}catch{return!1}})(),fe=F0(Yp,Xp?{experimentalForceLongPolling:!0}:{experimentalAutoDetectLongPolling:!0});function ia(){if(!Xp)try{if(localStorage.setItem(io,"1"),sessionStorage.getItem(io)==="1")return;sessionStorage.setItem(io,"1"),setTimeout(()=>location.reload(),300)}catch{}}const Tl=n=>!!(n&&n.metadata&&n.metadata.fromCache),hr=Zb(Yp);let Jp=()=>{};const dw=new Promise(n=>{Jp=n});let xh=!1;const fw=setTimeout(()=>Il(),1e4);function Il(){xh||(xh=!0,clearTimeout(fw),Jp())}const wr=()=>dw,pw=n=>"m_"+n;async function Al(n,e){try{n&&(!hr.currentUser||hr.currentUser.uid!==pw(e))&&await UE(hr,n)}catch(t){console.warn("firebase sign-in:",t&&t.message)}Il()}const kt=async(...n)=>(await wr(),Q0(...n)),mw=async(...n)=>(await wr(),K0(...n)),Wn=async(...n)=>(await wr(),Y0(...n)),Zp=async(...n)=>(await wr(),X0(...n)),em=async(...n)=>(await wr(),J0(...n));function Fh(n,e,t){let r=null,s=!1;return wr().then(()=>{s||(r=Z0(n,e,t))}),()=>{s=!0,r&&r()}}function tm(n){const e=tE(n),t=e.commit.bind(e);return e.commit=async()=>{await wr();let r;const s=new Promise((i,o)=>{r=setTimeout(()=>{ia(),o(new Error("การเชื่อมต่อช้ามาก ข้อมูลอาจบันทึกไปแล้ว ดูในแท็บ รายการ ก่อนกดซ้ำ"))},25e3)});try{return await Promise.race([t(),s])}finally{clearTimeout(r)}},e}function nm(n=new Date){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).format(n)}function gw(){return typeof liff<"u"?Promise.resolve():new Promise((n,e)=>{let t=0;const r=setInterval(()=>{typeof liff<"u"?(clearInterval(r),n()):++t>100&&(clearInterval(r),e(new Error("โหลดระบบ LINE ไม่สำเร็จ ลองรีเฟรชหน้านี้")))},100)})}let rm=()=>{},oa=!1,sm=()=>{};const _w="เซสชัน LINE หมดอายุ กดเข้าสู่ระบบใหม่ที่แถบด้านบน";function yw(n){sm=n,oa&&n()}function vw(){try{const n=location.origin+location.pathname;try{sessionStorage.setItem("dept_auth_hash",location.hash||"#home")}catch{}liff.login({redirectUri:n})}catch{}}function Do(){oa=!0,sm();const n=new Error(_w);return n.expired=!0,n}const Ew=new Promise(n=>{rm=n});let Ys="pending";const dc="dm:v2:webtoken",bw=20*24*60*60*1e3;function aa(){try{const n=JSON.parse(localStorage.getItem(dc)||"null");return n&&typeof n.token=="string"&&n.token?n:null}catch{return null}}function im(n){try{n?localStorage.setItem(dc,JSON.stringify({token:n,t:Date.now()})):localStorage.removeItem(dc)}catch{}}async function ww(){const n=aa();if(!(n&&Date.now()-n.t<bw))try{const e=liff.getIDToken();if(!e)return;const t=await fetch("/api/device-token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:e,kind:"web"})}),r=await t.json().catch(()=>({}));t.ok&&r.success&&r.token&&im(r.token)}catch{}}const Tw="U0d739eea39c312e11c487e22861920d1",Iw=n=>String(n||"").replace(/\s+/g," ").trim().toUpperCase();function fc(n,e,t){return{name:Iw(e.name),memberId:n,pictureUrl:/^https:\/\//i.test(e.pictureUrl||"")?e.pictureUrl:"",isAdmin:e.role==="admin"||t===Tw,realName:e.realName||"",promptpay:e.promptpay||""}}const Aw=["code","state","liffClientId","liffRedirectUri","error","error_description"],Sw=()=>{const n=new URLSearchParams(location.search);return n.has("code")||n.has("liffClientId")};function Uh(){try{const n=new URL(location.href);let e=!1;for(const r of Aw)n.searchParams.has(r)&&(n.searchParams.delete(r),e=!0);let t=n.hash;t==="#_=_"&&(t="",e=!0),e&&history.replaceState(null,"",n.pathname+(n.search||"")+t)}catch{}}let oo="";function Bh(){return oo}async function Rw(){await gw();const n=Sw();try{await liff.init({liffId:Lh})}catch(t){if(oo=`เริ่มระบบ LINE ไม่สำเร็จ: ${t&&t.message||t}`,n)Uh(),await liff.init({liffId:Lh});else throw t}if(Uh(),!liff.isLoggedIn()){Ys="out",oo=oo||(n?"ล็อกอินกลับมาแล้วแต่ LINE ไม่ยืนยันบัตร (ลองกดเข้าสู่ระบบใหม่อีกครั้ง)":"บัตรล็อกอิน LINE ในเบราว์เซอร์นี้หมดอายุหรือยังไม่มี");const t=cm();if(t&&aa()&&!n){try{const s=await mw(Tt(fe,"members",String(t.memberId)));if(s.exists())return fc(s.id,s.data(),s.data().lineUserId||"")}catch{}return t}if(t&&!n)return oa=!0,{needLogin:!0};const r=location.origin+location.pathname;try{sessionStorage.setItem("dept_auth_hash",location.hash||"#home")}catch{}return liff.login({redirectUri:r}),null}Ys="in",rm(),ww();try{const t=sessionStorage.getItem("dept_auth_hash");t&&(sessionStorage.removeItem("dept_auth_hash"),(!location.hash||location.hash==="#"||location.hash==="#_=_")&&(location.hash=t))}catch{}const e=await om({action:"login"});if(e.member)return await Al(e.firebaseToken,e.member.id),fc(e.member.id,e.member,e.member.lineUserId);if(e.needLink)return{needLink:!0,profile:e.profile||{},candidates:e.candidates||[],suggest:e.suggest||""};throw new Error(e.message||"เข้าสู่ระบบไม่สำเร็จ ลองใหม่อีกครั้ง")}async function om(n){const e=liff.getIDToken();if(!e)throw new Error("ยังเข้าสู่ระบบ LINE ไม่เสร็จ ลองรีเฟรชหน้านี้");const t=await fetch("/api/device-token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...n,idToken:e})}),r=await t.json().catch(()=>({}));return!t.ok&&!r.message&&(r.message=`เข้าสู่ระบบไม่สำเร็จ (${t.status})`),r}async function EI(n,e){const t=await om({action:"link",memberId:e});if(!t.member)throw new Error(t.message||"ผูกบัญชีไม่สำเร็จ ลองใหม่อีกครั้ง");return Hn(),await Al(t.firebaseToken,t.member.id),fc(t.member.id,t.member,t.member.lineUserId)}const am=n=>String(n||"").replace(/\s+/g," ").trim().toUpperCase(),ca=24*60*60*1e3,la=10*60*1e3,Kt="dm:v2:";function It(n,e){try{const t=localStorage.getItem(Kt+n);if(!t)return null;const{t:r,v:s}=JSON.parse(t);return Date.now()-r<e?s:null}catch{return null}}function gt(n,e){try{localStorage.setItem(Kt+n,JSON.stringify({t:Date.now(),v:e}))}catch{}}const kw=30*24*60*60*1e3,Pw=7*24*60*60*1e3;function cm(){const n=It("user",kw);return n&&n.name&&n.memberId?n:null}function Cw(n){n&&n.name&&n.memberId&&gt("user",n)}let Mo=null;const ua=()=>Mo||"*";function Xs(){return It("privacy",1/0)}function lm(){return It("seeall",1/0)===!0}function Dw(n){gt("seeall",!!n)}function um(n,e=Xs(),t=lm()){return!e||!e.hide||e.super&&t?null:am(n)||null}function hm(n){Mo=n||null}const Js=()=>Mo?[Ce("people","array-contains",Mo)]:[];function Mw(n,e,t=ua()){const r=It(`snap:${n}:${t}:${e}`,Pw);return r&&Array.isArray(r.transactions)&&Array.isArray(r.settlements)&&Array.isArray(r.wallet)?r:null}function Vw(n,e,t){gt(`snap:${n}:${ua()}:${e}`,{transactions:t.transactions,settlements:t.settlements,wallet:t.wallet})}function Nw(){return It("members",1/0)}function pc(){try{Object.keys(localStorage).filter(n=>n.startsWith(Kt)).forEach(n=>localStorage.removeItem(n))}catch{}}async function Ow(){const n=It("members",la);if(n)return n;let e=[];try{const t=await kt(Le(fe,"members"));Tl(t)?ia():e=ow(t.docs.map(r=>({id:r.id,data:r.data()})))}catch(t){console.warn("members:",t&&t.message)}return e.length||(e=[...new Set((await mm()).map(t=>t.name))]),e.length&&gt("members",e),e}async function Lw(n){const e=`m:${ua()}:${n}`,t=It(e,ca);if(t)return t;const[r,s]=await Promise.all([kt(ft(Le(fe,"transactions"),...Js(),Ce("date",">=",`${n}-01`),Ce("date","<=",`${n}-31`))),kt(ft(Le(fe,"settlements"),...Js(),Ce("month","==",n)))]),i={transactions:r.docs.map(o=>({id:o.id,...o.data()})),settlements:s.docs.map(o=>({id:o.id,...o.data()}))};return gt(e,i),i}function xw(n,e){const t={transactions:null,settlements:null},r=()=>{t.transactions&&t.settlements&&e({...t})},s=o=>e({error:o}),i=[Fh(ft(Le(fe,"transactions"),...Js(),Ce("date",">=",`${n}-01`),Ce("date","<=",`${n}-31`)),o=>{Tl(o)&&o.empty&&ia(),t.transactions=o.docs.map(c=>({id:c.id,...c.data()})),r()},s),Fh(ft(Le(fe,"settlements"),...Js(),Ce("month","==",n)),o=>{t.settlements=o.docs.map(c=>({id:c.id,...c.data()})),r()},s)];return()=>i.forEach(o=>o())}async function ge(n,e,{line:t=!1}={}){const r=t?null:aa();if(r){const c=await fetch(n,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+r.token},body:JSON.stringify(e)});let l={};try{l=await c.json()}catch{}if(c.status!==401){if(!c.ok)throw new Error(l.message||`เกิดข้อผิดพลาด (${c.status})`);return l}im("")}if(oa||Ys==="out")throw Do();await Promise.race([Ew,new Promise((c,l)=>setTimeout(()=>l(new Error("ยังเข้าสู่ระบบ LINE ไม่เสร็จ ลองใหม่อีกครั้ง")),2e4))]);const s=liff.getIDToken(),i=await fetch(n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,idToken:s})});let o={};try{o=await i.json()}catch{}if(i.status===401)throw Do();if(!i.ok)throw new Error(o.message||`เกิดข้อผิดพลาด (${i.status})`);return o}async function Fw(n,{current:e=!1}={}){if(!e){const s=It("w:"+n,ca);if(s)return s}const t=await ge("/api/shortcut-transaction",{action:"wallet-list",month:n}),r=Array.isArray(t.items)?t.items:[];return e||gt("w:"+n,r),r}async function $h(n,e){const t={},r=[];for(const c of n){if(c===e)continue;const l=It("w:"+c,ca);l?t[c]=l:r.push(c)}if(r.length===0)return t[e]=await Fw(e,{current:!0}),t;const s=r.slice().sort()[0],i=await ge("/api/shortcut-transaction",{action:"wallet-list",since:s}),o=Array.isArray(i.items)?i.items:[];t[e]=o.filter(c=>String(c.date||"").startsWith(e));for(const c of r){const l=o.filter(d=>String(d.date||"").startsWith(c));t[c]=l,gt("w:"+c,l)}return t}async function bI(){const n=await ge("/api/device-token",{},{line:!0});if(!n.success||!n.token)throw new Error(n.message||"สร้างรหัสไม่สำเร็จ");return n}async function wI(){if(Ys!=="in")throw Do();const n=await fetch("/api/device-token",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:liff.getIDToken()})});let e={};try{e=await n.json()}catch{}if(!n.ok||!e.success)throw new Error(e.message||"ยกเลิกรหัสไม่สำเร็จ");return e}async function TI(n,e){await ge("/api/shortcut-transaction",{action:"wallet-update",id:n,...e})}async function II(n){let e=0;for(let t=0;t<n.length;t+=100){const r=await ge("/api/shortcut-transaction",{action:"wallet-update",items:n.slice(t,t+100)});e+=Number(r.updated)||0}return e}async function Uw(){const n=await ge("/api/shortcut-transaction",{action:"wallet-template-list"});return Array.isArray(n.items)?n.items:[]}async function AI(n,e){await ge("/api/shortcut-transaction",{action:"wallet-template-update",id:n,...e}),Tr()}async function Bw(n,e){const t=await ge("/api/shortcut-transaction",{action:"income-raise",id:n,...e});return Tr(),t}async function SI(n){await ge("/api/shortcut-transaction",{action:"wallet-template-stop",id:n}),Tr()}let zr=[];const dm=n=>{const e=n&&n.plan&&typeof n.plan=="object"?n.plan:{budget:{total:0,cats:{}},months:{},goals:[]};return n&&Array.isArray(n.shared)&&(zr=n.shared),{...e,shared:zr}};async function $w(){const n=It("plan",la);if(n)return zr=Array.isArray(n.shared)?n.shared:[],n;const e=dm(await ge("/api/shortcut-transaction",{action:"plan-get"}));return gt("plan",e),e}const ha=async n=>{const e=dm(await ge("/api/shortcut-transaction",n));return gt("plan",e),e},jh=({scope:n,month:e,total:t,cats:r,clear:s=!1})=>ha({action:"plan-budget-set",scope:n,month:e,total:t,cats:r,clear:s}),jw=n=>ha({action:"goal-save",...n}),zw=(n,e,t)=>ha({action:"goal-move",id:n,amount:e,dir:t}),qw=n=>ha({action:"goal-delete",id:n}),da=async n=>{const e=await ge("/api/shortcut-transaction",n);zr=Array.isArray(e.shared)?e.shared:zr;const r={...It("plan",1/0)||{budget:{total:0,cats:{}},months:{},goals:[]},shared:zr};return gt("plan",r),r},Ww=n=>da({action:"shared-goal-save",...n}),Hw=(n,e,t)=>da({action:"shared-goal-move",id:n,amount:e,dir:t}),Gw=n=>da({action:"shared-goal-delete",id:n}),Kw=n=>da({action:"shared-goal-leave",id:n}),Qw=5*60*1e3;async function $i({force:n=!1}={}){const e=n?null:It("cards",Qw);if(e)return e;const t=await ge("/api/shortcut-transaction",{action:"card-list"}),r={enabled:t.enabled===!0,cards:Array.isArray(t.cards)?t.cards:[],slips:Array.isArray(t.slips)?t.slips:[]};return gt("cards",r),r}function fm(){try{localStorage.removeItem(Kt+"cards")}catch{}}const pi=async n=>{const e=await ge("/api/shortcut-transaction",n);return fm(),e},Yw=n=>pi({action:"card-save",...n}),Xw=n=>pi({action:"card-delete",id:n}),Jw=(n,e,t)=>pi({action:"card-paid",id:n,paid:e,key:t}),Zw=(n,e="")=>pi({action:"card-slip",slipId:n,id:e}),eT=async n=>{const e=await pm({type:"expense",amount:n.last.diffSat/100,date:n.last.end,desc:`ส่วนต่างบัตร ${n.bank}${n.last4?` ${n.last4}`:""}`,icon:"fa-file-invoice-dollar",cardId:n.id});return fm(),e},tT=n=>pi({action:"card-slip",id:n.id,key:n.last.key});async function RI(n,e){for(const t of n.ids&&n.ids.length?n.ids:[n.id])await Wn(Tt(fe,"members",String(t)),{cardAlerts:!!e});Hn()}async function kI(n,e){for(const t of n.ids&&n.ids.length?n.ids:[n.id])await Wn(Tt(fe,"members",String(t)),{receiptScan:!!e});Hn()}async function PI(n){await ge("/api/shortcut-transaction",{action:"pending-alerts",on:n}),Hn()}async function nT(n,e=1600){const t=URL.createObjectURL(n);try{const r=await new Promise((o,c)=>{const l=new Image;l.onload=()=>o(l),l.onerror=()=>c(new Error("เปิดรูปไม่ได้ ลองถ่ายใหม่")),l.src=t}),s=Math.min(1,e/Math.max(r.naturalWidth,r.naturalHeight)),i=document.createElement("canvas");return i.width=Math.round(r.naturalWidth*s),i.height=Math.round(r.naturalHeight*s),i.getContext("2d").drawImage(r,0,0,i.width,i.height),i.toDataURL("image/jpeg",.82).split(",")[1]}finally{URL.revokeObjectURL(t)}}async function rT(n){const e=await nT(n),t=await ge("/api/shortcut-transaction",{action:"receipt-read",imageBase64:e,mimeType:"image/jpeg"});if(!t.receipt)throw new Error(t.message||"อ่านรายการจากรูปนี้ไม่ได้ ลองถ่ายให้เห็นทั้งใบ หรือพิมพ์รายการเอง");return t.receipt}async function CI(){const n=await ge("/api/shortcut-transaction",{action:"line-quota"});return n&&n.quota?n.quota:null}async function pm(n){return n&&n.recurring&&Tr(),ge("/api/shortcut-transaction",{action:"wallet-add",...n,source:"web"})}async function zh(){const n=It("profiles",la);if(n)return n;let e=[];try{const t=await kt(Le(fe,"members"));Tl(t)?ia():e=iw(t.docs.map(r=>({id:r.id,data:r.data()})))}catch(t){console.warn("profiles:",t&&t.message)}return e.length||(e=await mm()),e.length&&gt("profiles",e),e}async function mm(){try{const n=await ge("/api/shortcut-transaction",{action:"member-list"});return Array.isArray(n.profiles)?n.profiles:[]}catch(n){return console.warn("member-list:",n&&n.message),[]}}function Sl(n){try{Object.keys(localStorage).filter(e=>e.startsWith(Kt+"m:")&&e.endsWith(":"+n)).forEach(e=>localStorage.removeItem(e)),localStorage.removeItem(Kt+"w:"+n)}catch{}delete kn[n]}function sT(n){try{n.forEach(e=>localStorage.removeItem(Kt+"w:"+e))}catch{}}function Hn(){try{localStorage.removeItem(Kt+"profiles"),localStorage.removeItem(Kt+"members")}catch{}}async function qh(n){return ge("/api/shortcut-transaction",{action:"wallet-delete",id:n})}async function DI(n){let e=0;for(let t=0;t<n.length;t+=50){const r=await ge("/api/shortcut-transaction",{action:"wallet-confirm",ids:n.slice(t,t+50)});e+=Number(r.confirmed)||0}return e}async function iT(n){return(await ge("/api/shortcut-transaction",{action:"wallet-get",id:n})).item||null}async function MI(n){let e=0,t=0;for(let r=0;r<n.length;r+=50){const s=await ge("/api/shortcut-transaction",{action:"wallet-delete-many",ids:n.slice(r,r+50)});e+=Number(s.deleted)||0,t+=Array.isArray(s.failed)?s.failed.length:0}return{deleted:e,failed:t}}async function oT(){return(await kt(ft(Le(fe,"subscription_templates"),...Js(),Ce("active","==",!0)))).docs.map(e=>({id:e.id,...e.data()}))}async function aT(){const n="billsched:"+ua(),e=It(n,la);if(e)return e;const[t,r]=await Promise.all([oT(),Uw().catch(()=>[])]),s={group:t.map(i=>({id:i.id,desc:i.desc,amount:i.amount,billingDay:i.billingDay,payer:i.payer,splits:i.splits,icon:i.icon,active:i.active,every:i.every,startMonth:i.startMonth})),personal:r.filter(i=>i.type!=="income"),income:r.filter(i=>i.type==="income")};return gt(n,s),s}function Tr(){try{Object.keys(localStorage).filter(n=>n.startsWith(Kt+"billsched")).forEach(n=>localStorage.removeItem(n))}catch{}}const kn={},ji={};async function Va(n,{nowMonth:e="",force:t=!1,all:r=!1}={}){const s=f=>kn[f]&&kn[f].all===r&&Date.now()-kn[f].t<(f===e?3e5:ca),i=t?n:n.filter(f=>!s(f)),o=JSON.stringify([i,r]);ji[o]||(ji[o]=ge("/api/shortcut-transaction",{action:"clear-plan",months:i,all:r}).finally(()=>{delete ji[o]}));const c=await ji[o],l={hide:c.hide===!0,super:c.super===!0};gt("privacy",l),Object.entries(c.plans||{}).forEach(([f,g])=>{kn[f]={t:Date.now(),all:r,lines:g}});const d={};return n.forEach(f=>{kn[f]&&kn[f].all===r&&(d[f]=kn[f].lines)}),{...l,plans:d}}async function VI(n){const e=await ge("/api/shortcut-transaction",{action:"privacy-set",hide:!!n}),t=Xs()||{};return gt("privacy",{...t,hide:e.hide===!0}),e.message}async function NI(){let n=0,e=0;for(let t=0;t<5;t++){const r=await ge("/api/shortcut-transaction",{action:"privacy-backfill"});if(n+=Number(r.updated)||0,e=Math.max(e,Number(r.checked)||0),r.done)return{done:!0,updated:n,checked:e}}return{done:!1,updated:n,checked:e}}async function OI(n){const e=am(n),t=[["tx","บิล",ft(Le(fe,"transactions"),Ce("people","array-contains",e),Ce("date",">=","2000-01-01"),Ce("date","<=","2999-12-31"),lr(1))],["st","ประวัติเคลียร์เงิน",ft(Le(fe,"settlements"),Ce("people","array-contains",e),Ce("month","==","2000-01"),lr(1))],["tpl","บิลรายเดือน",ft(Le(fe,"subscription_templates"),Ce("people","array-contains",e),Ce("active","==",!0),lr(1))]];return Promise.all(t.map(async([r,s,i])=>{try{return await kt(i),{key:r,label:s,ok:!0,link:""}}catch(o){const c=String(o&&o.message||""),l=c.match(/https:\/\/console\.firebase\.google\.com\S+/);return{key:r,label:s,ok:!1,link:l?l[0]:"",error:o&&o.code==="failed-precondition"?"":c.slice(0,120)}}}))}async function LI(n,e){const t={};typeof e.desc=="string"&&(t.desc=e.desc.trim().slice(0,100)||"บิลรายเดือน"),typeof e.icon=="string"&&(t.icon=e.icon),e.billingDay!==void 0&&(t.billingDay=Math.min(31,Math.max(1,Math.round(Number(e.billingDay))||1))),e.every!==void 0&&(t.every=[1,3,6,12].includes(Number(e.every))?Number(e.every):1,t.startMonth=Math.min(12,Math.max(1,Math.round(Number(e.startMonth))||1))),await Wn(Tt(fe,"subscription_templates",String(n)),t),Tr()}async function xI(n){await Wn(Tt(fe,"subscription_templates",String(n)),{active:!1,stoppedAt:new Date}),Tr()}async function cT(n,e){const t={};typeof e.desc=="string"&&(t.desc=e.desc),typeof e.icon=="string"&&(t.icon=e.icon),await Wn(Tt(fe,"transactions",String(n)),t)}function FI(n){return ge("/api/shortcut-transaction",{action:"bill-lock",id:String(n)})}async function UI(n,e){const t=await ge("/api/shortcut-transaction",{action:"bill-edit",id:String(n),...e});return(t.months||[]).forEach(r=>Sl(r)),t}async function BI(n){await em(Le(fe,"members"),{name:n,createdAt:new Date().toISOString(),quickAdded:!0,role:"member"}),Hn()}async function $I(n,e){const t={realName:String(e.realName||""),promptpay:String(e.promptpay||""),role:e.role==="admin"?"admin":"member",realNameUpdatedAt:new Date,promptpayUpdatedAt:new Date};await Wn(Tt(fe,"members",String(n)),t),Hn()}async function jI(n){const e=n.name;if((await Promise.all([kt(ft(Le(fe,"transactions"),Ce("payer","==",e),lr(1))),kt(ft(Le(fe,"transactions"),Ce(new ns("splits",e),">=",0),lr(1))),kt(ft(Le(fe,"settlements"),Ce("from","==",e),lr(1))),kt(ft(Le(fe,"settlements"),Ce("to","==",e),lr(1)))])).some(r=>!r.empty))throw new Error(`ลบ ${e} ไม่ได้ เพราะยังมีชื่อนี้ในรายการบิลหรือประวัติเคลียร์เงิน (ถ้าลบ ยอดหนี้ของคนอื่นจะคำนวณผิด)`);await Zp(Tt(fe,"members",String(n.id))),Hn()}async function zI({from:n,to:e,amount:t,month:r,adminName:s}){await em(Le(fe,"settlements"),{status:"verified",month:r,from:n,to:e,people:Qp({from:n,to:e}),amount:Number(t),transactionIds:[],createdAt:new Date().toISOString(),verifiedByAdmin:!0,adminId:s||"unknown"})}async function qI(n,e){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(e))throw new Error("เดือนไม่ถูกต้อง");await Wn(Tt(fe,"settlements",String(n)),{month:e})}async function WI(n){await Zp(Tt(fe,"settlements",String(n)))}async function HI(){return(await ge("/api/shortcut-transaction",{action:"admin-status"})).jobs||{debt:null,subs:null,cards:null}}async function GI(){return(await ge("/api/shortcut-transaction",{action:"group-summary"})).message||"ส่งแล้ว"}async function KI(n=""){return(await ge("/api/shortcut-transaction",{action:"remind-all",month:n})).message||"สั่งเตือนแล้ว"}async function QI(n){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(n))throw new Error("เดือนไม่ถูกต้อง");const e=await kt(ft(Le(fe,"transactions"),Ce("date",">=",`${n}-01`),Ce("date","<=",`${n}-31`))),t=new Map;e.docs.forEach(o=>t.set(o.id,o.ref));const r=[...new Set(e.docs.map(o=>o.data().groupId).filter(Boolean))];for(const o of r)(await kt(ft(Le(fe,"transactions"),Ce("groupId","==",o)))).docs.forEach(l=>t.set(l.id,l.ref));const s=await kt(ft(Le(fe,"settlements"),Ce("month","==",n))),i=[...t.values(),...s.docs.map(o=>o.ref)];for(let o=0;o<i.length;o+=400){const c=tm(fe);i.slice(o,o+400).forEach(l=>c.delete(l)),await c.commit()}return Sl(n),{bills:t.size,settlements:s.docs.length}}async function YI(n,e=!1){const t={deleted:0,locked:0,denied:0};for(let r=0;r<n.length;r+=100){const s=await ge("/api/shortcut-transaction",{action:"bill-delete",ids:n.slice(r,r+100),confirm:e});for(const i of Object.keys(t))t[i]+=Number(s[i])||0;t.needConfirm=s.needConfirm,t.message=s.message}return t}async function XI(n,e){for(let t=0;t<n.length;t+=10)await Promise.all(n.slice(t,t+10).map(r=>cT(r,{icon:e})));return n.length}async function JI(n,e){await Wn(Tt(fe,"members",String(n)),{...e,realNameUpdatedAt:new Date,promptpayUpdatedAt:new Date}),Hn()}async function ZI(n,{to:e,amount:t,month:r}){const s=await new Promise((l,d)=>{const f=new FileReader;f.onload=()=>l(String(f.result).split(",")[1]),f.onerror=()=>d(new Error("อ่านไฟล์รูปไม่สำเร็จ")),f.readAsDataURL(n)});if(Ys!=="in")throw Do();const i=liff.getIDToken(),o=await fetch("/api/verify-settlement-slip",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:i,to:e,amount:t,month:r,base64Image:s})});let c={};try{c=await o.json()}catch{}return{ok:o.ok&&c.success===!0,json:c,status:o.status}}function eA(){try{liff.logout()}catch{}try{jE(hr)}catch{}pc(),location.href="/"}async function Wh({docs:n,template:e}){const t=n.find(s=>cw(s.date,Date.now()));if(t&&!(Xs()||{}).super)throw new Error(uw(t.date));const r=tm(fe);n.forEach(s=>r.set(Tt(Le(fe,"transactions")),Nh("transactions",s))),e&&r.set(Tt(Le(fe,"subscription_templates")),Nh("subscription_templates",e)),await r.commit(),e&&Tr()}(async()=>{try{if(typeof hr.authStateReady=="function"&&await hr.authStateReady(),hr.currentUser)return Il();const n=aa();if(!n)return;const e=await fetch("/api/device-token?firebase=1",{headers:{Authorization:"Bearer "+n.token}}),t=await e.json().catch(()=>({}));e.ok&&t.success&&t.member&&await Al(t.firebaseToken,t.member.id)}catch(n){console.warn("firebase pass:",n&&n.message)}})();const Hh=n=>{const e=Number(n);return Number.isFinite(e)?Math.round(e*100):0},Gh=60;function lT(n,e){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(n||""));if(!t)throw new Error("รูปแบบวันที่ไม่ถูกต้อง");const r=Number(t[1]),s=Number(t[2])-1,i=Number(t[3]),o=r*12+s+Number(e),c=Math.floor(o/12),l=o-c*12,d=new Date(Date.UTC(c,l+1,0)).getUTCDate(),f=Math.min(i,d);return`${String(c).padStart(4,"0")}-${String(l+1).padStart(2,"0")}-${String(f).padStart(2,"0")}`}function uT({amount:n,installments:e,splits:t,date:r}){const s=Number(e);if(!Number.isInteger(s)||s<1||s>Gh)throw new Error(`จำนวนงวดต้องเป็นเลข 1–${Gh}`);const i=Object.keys(t||{});if(i.length===0)throw new Error("ไม่มีผู้ร่วมจ่าย");const o=Hh(n);if(o<=0)throw new Error("ยอดเงินไม่ถูกต้อง");const c=i.map(f=>[f,Hh(t[f])]),l=o-c.reduce((f,[,g])=>f+g,0);if(l!==0){let f=0;c.forEach(([,g],m)=>{g>c[f][1]&&(f=m)}),c[f][1]+=l}const d=[];for(let f=0;f<s;f++){const g={};let m=0;for(const[b,k]of c){const M=Math.floor(k/s),A=f<k-M*s?1:0;g[b]=(M+A)/100,m+=M+A}d.push({index:f+1,date:lT(r,f),amount:m/100,splits:g})}return d}const Kh=Rd.map(n=>n.key),tA=["plane","shield","home","phone","car","gift","heart","star"],nA=["accent","sun","receive","accent2","navy"],hT=80,dT=/^\d{4}-(0[1-9]|1[0-2])$/,dr=n=>Math.round((Number(n)||0)*100),Qh=n=>typeof n=="string"&&dT.test(n),Yh=n=>!!(n&&(Number(n.total)>0||Object.values(n.cats||{}).some(e=>Number(e)>0)));function fT(n,e){const t=n||{},r=t.months&&t.months[e];return Yh(r)?{total:Number(r.total)||0,cats:{...r.cats||{}},source:"month"}:Yh(t.budget)?{total:Number(t.budget.total)||0,cats:{...t.budget.cats||{}},source:"default"}:{total:0,cats:{},source:"none"}}function Xh(n,e){return e>0?n>e?"over":n/e*100>=hT?"near":"ok":"none"}const mc=(n,e)=>e>0?Math.round(n/e*100):0;function pT(n,e){const t=n||{total:0,cats:{},source:"none"},r=Object.fromEntries(Kh.map(d=>[d,dr((t.cats||{})[d])])),s=Object.values(r).reduce((d,f)=>d+f,0),i=dr(t.total)>0?dr(t.total):s,o=Math.max(0,Math.round(Number(e&&e.totalSat)||0)),c=e&&e.cats||{},l=Kh.filter(d=>r[d]>0).map(d=>{const f=Math.max(0,Math.round(Number(c[d])||0));return{key:d,budgetSat:r[d],spentSat:f,leftSat:r[d]-f,percent:mc(f,r[d]),level:Xh(f,r[d])}});return{set:i>0,source:t.source||"none",budgetSat:i,spentSat:o,leftSat:i-o,percent:mc(o,i),level:Xh(o,i),cats:l,unassignedSat:Math.max(0,i-s)}}function mT(n,e){if(!Qh(n)||!Qh(e))return 0;const[t,r]=n.split("-").map(Number),[s,i]=e.split("-").map(Number);return Math.max(0,(s-t)*12+(i-r)+1)}function gT(n,e){return(n&&Array.isArray(n.log)?n.log:[]).filter(t=>String(t.date).startsWith(e)).reduce((t,r)=>t+dr(r.amount),0)}function gc(n,e){const t=n||{},r=dr(t.target),s=dr(t.saved),i=Math.max(0,r-s),o=r>0&&s>=r,c=t.deadline?mT(e,t.deadline):0,l=!!t.deadline&&c===0&&!o;let d=0;return o||(d=t.deadline?c>0?Math.ceil(i/c/100)*100:i:dr(t.monthly)),{targetSat:r,savedSat:s,remainingSat:i,percent:Math.min(100,mc(s,r)),done:o,monthsLeft:c,late:l,perMonthSat:d,thisMonthSat:gT(t,e)}}function gm(n,e){let t=0,r=0;for(const s of n||[]){const i=gc(s,e);i.done||(t+=i.perMonthSat),r+=i.thisMonthSat}return{planSat:t,doneSat:Math.max(0,r)}}function _T(n,e,t){const r=Math.max(0,Math.round(Number(n)||0)-gm(e,t).planSat);return Math.floor(r/1e4)*1e4}const yT=[1,3,6,12],vT=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];function Xr(n){const e=Number(n&&n.every);return yT.includes(e)?e:1}function Vo(n){const e=Number(n&&n.startMonth);return Number.isInteger(e)&&e>=1&&e<=12?e:1}function _c(n,e){const t=Xr(n);return t===1?!0:((Number(String(e).slice(5,7))-Vo(n))%t+t)%t===0}function rA(n){return Array.from({length:12},(e,t)=>t+1).filter(e=>_c(n,`2000-${String(e).padStart(2,"0")}`))}const sA=n=>12/Xr(n);function iA(n){const e=Xr(n),t=Math.min(31,Math.max(1,Number(n&&n.billingDay)||1));return e===1?`ทุกวันที่ ${t}`:e===12?`ทุกปี ${t} ${vT[Vo(n)-1]}`:`ทุก ${e} เดือน วันที่ ${t}`}function ET(n){const e=Xr(n);return e===1?"":e===12?"ทุกปี":`ทุก ${e} เดือน`}const _m=[{key:"salary",label:"เงินเดือน"},{key:"bonus",label:"โบนัส"},{key:"side",label:"รายได้เสริม"},{key:"other",label:"อื่นๆ"}],bT=new Set(_m.map(n=>n.key)),Jh=Object.fromEntries(_m.map(n=>[n.key,n.label])),wT=n=>bT.has(n),TT=n=>Jh[n]||Jh.other;function IT(n){const e=String(n||"").toLowerCase();return/โบนัส|bonus/.test(e)?"bonus":/เงินเดือน|ค่าจ้าง|salary|payroll/.test(e)?"salary":/ขาย|ฟรีแลนซ์|freelance|ค่าคอม|รับจ้าง|งานพิเศษ|พาร์ทไทม์|part.?time/.test(e)?"side":"other"}function ym(n){const e=n&&n.category;return wT(e)?e:IT(n&&n.desc)}const vm=n=>n!=="bonus";function Em(n,e){const t=Math.round(Number(n)*100),r=e.length,s=Math.floor(t/r),i=t-s*r;return Object.fromEntries(e.map((o,c)=>[o,(s+(c<i?1:0))/100]))}const Zh=n=>{const e={};for(const[t,r]of Object.entries(n||{}))e[Y(t)]=(e[Y(t)]||0)+Ht(r);return e};function oA(n,e,t=!1){const r=Y(e);return!!t||!!r&&(Y(n.payer)===r||Y(n.createdBy)===r)}function aA(n,e){const t=Zh(n.splits),r=Zh(e.splits),s=(i,o,c)=>(Y(i.payer)===c?Ht(i.amount):0)-(o[c]||0);return[...new Set([...hc(n),...hc(e)])].map(i=>({name:i,from:s(n,t,i),to:s(e,r,i),shareFrom:t[i]||0,shareTo:r[i]||0})).filter(i=>i.from!==i.to||i.shareFrom!==i.shareTo)}const Zs=Rd.map(n=>({key:n.key,label:n.label,icons:n.icons}));function bm(n){const e=Zs.find(t=>t.icons.includes(n));return e?e.key:"other"}const No=n=>String(n||"").slice(0,7);function ed({name:n,month:e,today:t="",members:r,transactions:s,settlements:i,walletItems:o=[],planLines:c=null}){const l=Y(n),d=Hp({memberNames:r,transactions:s,settlements:i,month:e}),f=wl({name:l,month:e,walletEntries:o.map(_=>({ownerName:l,type:_.type,amount:_.amount,date:_.date})),transactions:s,settlements:i}),g=Object.fromEntries(Zs.map(_=>[_.key,0])),m={},b={},k=(_,ce,ue,Qe,xe)=>{if(!Qe||!String(_).startsWith(e))return;g[bm(ue)]+=Qe;const rt=Number(String(_).slice(8,10));m[rt]=(m[rt]||0)+Qe,b[rt]||(b[rt]=[]),b[rt].push({desc:ce||"ไม่ระบุ",icon:ue,satang:Qe,kind:xe})};for(const _ of s)!_||No(_.date)!==e||k(_.date,_.desc,_.icon,Qs(_,l),"group");for(const _ of o)_.type==="expense"&&k(_.date,_.desc,_.icon,Math.round(Number(_.amount)*100),"personal");const M=Object.values(g).reduce((_,ce)=>_+ce,0),A=Zs.map(_=>({key:_.key,label:_.label,satang:g[_.key],percent:M>0?Math.round(g[_.key]/M*100):0})).filter(_=>_.satang>0).sort((_,ce)=>ce.satang-_.satang),x=t.startsWith(e)?Number(t.slice(8,10)):hn(e),O=[];for(let _=1;_<=x;_++)O.push({day:_,satang:m[_]||0,today:t===`${e}-${String(_).padStart(2,"0")}`,items:b[_]||[]});const B=hn(e),W=[];for(let _=1;_<=B;_++)W.push({day:_,date:`${e}-${String(_).padStart(2,"0")}`,satang:m[_]||0,today:t===`${e}-${String(_).padStart(2,"0")}`,isFuture:t.startsWith(e)&&_>Number(t.slice(8,10)),items:b[_]||[]});const X=f.expenseTotal,G=x>0?Math.round(X/x/100):0,S=c||Gp(d.plan),v=S.filter(_=>_.to===l).map(_=>({name:_.from,amount:_.amount})).sort((_,ce)=>ce.amount-_.amount),w=S.filter(_=>_.from===l).map(_=>({name:_.to,amount:_.amount})).sort((_,ce)=>ce.amount-_.amount),I=v[0]?v[0].amount:0;v.forEach(_=>{_.share=I?Math.round(_.amount/I*100):0});const T=w[0]?w[0].amount:0;w.forEach(_=>{_.share=T?Math.round(_.amount/T*100):0});const R=[];for(const _ of s){if(!_||No(_.date)!==e)continue;const ce=Qs(_,l);(ce>0||zp(_,l)>0)&&R.push({id:_.id,kind:"group",desc:_.desc||"",icon:_.icon,satang:ce,date:_.date,ts:Number(_.timestamp)||0})}for(const _ of o)String(_.date).startsWith(e)&&R.push({id:_.id,kind:_.type==="income"?"income":"personal",desc:_.desc||"",icon:_.icon,satang:Math.round(Number(_.amount)*100),date:_.date,ts:Number(_.timestamp)||0});return R.sort((_,ce)=>ce.date.localeCompare(_.date)||ce.ts-_.ts),{month:e,incomeSat:f.income,budgetIncomeSat:Math.max(0,f.income-CT(o,e)),spentSat:X,personalSat:f.personalExpense,groupShareSat:f.groupShare,netSat:f.net,net:jp(f.net),spentPercent:f.income>0?Math.min(999,Math.round(X/f.income*100)):null,receivedBackSat:f.receivedBack,categories:A,daily:O,calendarDays:W,average:G,owedToMe:v,owedTotal:v.reduce((_,ce)=>_+ce.amount,0),iOwe:w,iOweTotal:w.reduce((_,ce)=>_+ce.amount,0),recent:R.slice(0,5),warnings:d.warnings}}function td(n,e,t=""){const r=e.month,s={};for(const M of e.categories||[])s[M.key]=M.satang;const i=pT(fT(n||{},r),{totalSat:e.spentSat,cats:s}),o=(n&&n.goals||[]).map(M=>({...M,s:gc(M,r)})),c=(n&&n.shared||[]).map(M=>({...M,s:gc(M,r)})),l=[...o,...c],d=gm(o,r);let f=0,g=0;for(const M of c)M.s.done||(f+=Number(M.perPersonSat)||0),g+=Number(M.mineMonthSat)||0;const m={planSat:d.planSat+f,doneSat:Math.max(0,d.doneSat+g)},b=t.startsWith(r),k=b?hn(r)-Number(t.slice(8,10))+1:0;return{month:r,status:i,goals:l,saving:m,suggestSat:Math.max(0,_T(e.budgetIncomeSat??e.incomeSat,o,r)-Math.ceil(f/1e4)*1e4),daysLeft:k,perDaySat:b&&i.leftSat>0&&k>0?Math.floor(i.leftSat/k/100)*100:0}}function AT({me:n,month:e,today:t,group:r=[],personal:s=[],cards:i=[]}){const o=Y(n),c=A=>Math.round((Number(A)||0)*100),l=[];for(const A of r){if(!A||A.active===!1)continue;const x=A.splits&&typeof A.splits=="object"?A.splits:{},O=Object.keys(x).find(W=>Y(W)===o),B=Y(A.payer);!O&&B!==o||l.push({id:"g:"+A.id,kind:"group",desc:String(A.desc||"บิลรายเดือน"),icon:A.icon||"",billingDay:Number(A.billingDay)||1,mySat:O?c(x[O]):0,totalSat:c(A.amount),payer:B,people:Object.keys(x).length,names:Object.keys(x).map(Y),coverFor:!O,every:Xr(A),startMonth:Vo(A)})}for(const A of s)!A||A.active===!1||A.type==="income"||l.push({id:"p:"+A.id,kind:"personal",desc:String(A.desc||"รายจ่ายรายเดือน"),icon:A.icon||"",billingDay:Number(A.billingDay)||1,mySat:c(A.amount),totalSat:c(A.amount),payer:o,people:1,coverFor:!1,every:Xr(A),startMonth:Vo(A)});const d=(A,x)=>Math.min(Math.max(1,Math.round(x)||1),hn(A)),f=(A,x)=>{const O=`${x}-${String(d(x,A.billingDay)).padStart(2,"0")}`,B=Math.round((Date.parse(O+"T00:00:00Z")-Date.parse(t+"T00:00:00Z"))/864e5);return{...A,date:O,day:Number(O.slice(8,10)),daysLeft:B,status:B<0?"done":B===0?"today":"soon"}},g=RT(i,t),m=[...l.filter(A=>_c(A,e)).map(A=>f(A,e)),...g.filter(A=>A.date.startsWith(e))].sort((A,x)=>A.day-x.day||A.desc.localeCompare(x.desc)),b=t.slice(0,7),k=[...[b,pt(b,1),pt(b,2)].flatMap(A=>l.filter(x=>_c(x,A)).map(x=>f(x,A))),...g].filter(A=>A.daysLeft>=0).sort((A,x)=>A.daysLeft-x.daysLeft||x.mySat-A.mySat),M=m.filter(A=>A.kind!=="card");return{month:e,items:m,totalSat:M.reduce((A,x)=>A+x.mySat,0),dueSat:M.filter(A=>A.daysLeft>=0).reduce((A,x)=>A+x.mySat,0),upcoming:k}}function ST(n){const e=n&&n.bank&&n.bank!=="อื่นๆ"?n.bank:"บัตร";return n&&n.last4?`${e} •• ${n.last4}`:e}function Na(n){return`${Number(n.slice(8,10))} ${Qt(n.slice(0,7))}`}function RT(n,e){const t=[];for(const r of n||[]){const s=o=>Math.max((Number(o.amountSat)||0)-(o.paidSat||0),0),i=(o,c)=>{const l=Math.round((Date.parse(o.dueDate+"T00:00:00Z")-Date.parse(e+"T00:00:00Z"))/864e5);t.push({id:`c:${r.id}:${o.key}`,kind:"card",cardId:r.id,color:r.color,desc:ST(r),icon:"fa-credit-card",date:o.dueDate,day:Number(o.dueDate.slice(8,10)),billingDay:r.dueDay,daysLeft:l,status:l<0?"done":l===0?"today":"soon",mySat:s(o),totalSat:s(o),start:o.start,end:o.end,pending:c,people:1,coverFor:!1})};r.due&&!r.due.paid&&i(r.due,!1),r.open&&i(r.open,!0)}return t}function kT(n,e){if(n.kind==="card")return n.pending?`ยังไม่ตัดรอบ (ตัดรอบ ${Na(n.end)})`:`ยอดรอบ ${Na(n.start)} - ${Na(n.end)}`;if(n.kind==="personal")return"ส่วนตัว";const t=n.payer===Y(e);return n.coverFor?"คุณจ่ายแทน":t?`คุณจ่าย หาร ${n.people}`:`${n.payer} จ่าย หาร ${n.people}`}function hn(n){const[e,t]=n.split("-").map(Number);return new Date(Date.UTC(e,t,0)).getUTCDate()}function pt(n,e){const[t,r]=n.split("-").map(Number),s=t*12+(r-1)+e,i=Math.floor(s/12);return`${i}-${String(s-i*12+1).padStart(2,"0")}`}const mi=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."],PT=["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];function yc(n){const[e,t]=n.split("-").map(Number);return`${mi[t-1]} ${e+543}`}function Rl(n){const[e,t]=n.split("-").map(Number);return`${PT[t-1]} ${e+543}`}function ne(n,{decimals:e=0,sign:t=!1}={}){const r=Number(n)||0,s=Math.abs(r).toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e});return`${r<0?"-":t&&r>0?"+":""}฿${s}`}const wm=n=>Math.round((Number(n)||0)*100);function CT(n,e){return n.filter(t=>t.type==="income"&&String(t.date).startsWith(e)&&!vm(ym(t))).reduce((t,r)=>t+wm(r.amount),0)}function DT({walletItems:n=[],month:e,today:t=""}){const r=n.filter(o=>o.type==="income"&&String(o.date).startsWith(e)).map(o=>{const c=ym(o),l=String(o.id||""),d=o.templateId||(l.match(/^wsub_(.+)_\d{4}-\d{2}$/)||[])[1]||"";return{...o,kind:c,kindLabel:TT(c),sat:wm(o.amount),inBudget:vm(c),pending:!!t&&String(o.date)>t,tplId:d}}).sort((o,c)=>o.date.localeCompare(c.date)||c.sat-o.sat),s=r.reduce((o,c)=>o+c.sat,0),i=r.filter(o=>o.inBudget).reduce((o,c)=>o+c.sat,0);return{month:e,items:r,totalSat:s,budgetSat:i,bonusSat:s-i}}function MT({name:n,months:e,transactions:t,settlements:r,walletItems:s=[]}){const i=Y(n),o=s.map(c=>({ownerName:i,type:c.type,amount:c.amount,date:c.date}));return e.map(c=>{const l=wl({name:i,month:c,walletEntries:o,transactions:t,settlements:r});return{month:c,spentSat:l.expenseTotal,incomeSat:l.income}})}function nd(n,e){return Array.from({length:e},(t,r)=>pt(n,r-(e-1)))}function Qt(n){return mi[Number(n.slice(5,7))-1]}function cA(n){const e=String(n||"").replace(/[^0-9]/g,"");return e.length===10?e.slice(0,6)+"XXXX":e.length===13?"X-XXXX-XXXXX-"+e.slice(11,13)+"-X":e}function Tm(n){const e=String(n||"").replace(/[^0-9]/g,"");return e.length===10||e.length===13?e:""}function lA(n,e){const t=Tm(n);return!t||!(Number(e)>0)?"":`https://promptpay.io/${t}/${Number(e).toFixed(2)}`}function VT({name:n,month:e,members:t,transactions:r,settlements:s,planLines:i=null}){const o=Y(n),l=(i||Gp(Hp({memberNames:t,transactions:r,settlements:s,month:e}).plan)).map(g=>({from:g.from,to:g.to,amount:g.amount,role:g.from===o?"pay":g.to===o?"receive":"other"})),d={pay:0,receive:1,other:2};l.sort((g,m)=>d[g.role]-d[m.role]||m.amount-g.amount);const f=(s||[]).filter(g=>g&&g.status==="verified"&&g.month===e).map(g=>({id:g.id,from:g.from,to:g.to,amount:Number(g.amount)||0,manual:!!g.verifiedByAdmin,createdAt:g.createdAt||""})).sort((g,m)=>String(m.createdAt).localeCompare(String(g.createdAt)));return{lines:l,history:f,mineToPay:l.filter(g=>g.role==="pay"),mineToReceive:l.filter(g=>g.role==="receive"),cleared:l.length===0}}function NT({name:n,month:e,walletItems:t,transactions:r,settlements:s}){const i=Y(n),o=wl({name:i,month:e,walletEntries:t.map(l=>({ownerName:i,type:l.type,amount:l.amount,date:l.date})),transactions:r,settlements:s}),c=t.filter(l=>String(l.date).startsWith(e)).sort((l,d)=>d.date.localeCompare(l.date)||(Number(d.timestamp)||0)-(Number(l.timestamp)||0)).map(l=>({id:l.id,type:l.type==="income"?"income":"expense",desc:l.desc||"",category:l.category||"",amount:Number(l.amount)||0,date:l.date,icon:l.icon||"",card:l.card||"",cardId:l.cardId||"",account:l.account||"",unconfirmed:l.unconfirmed===!0,recurring:l.recurring===!0||String(l.id||"").startsWith("wsub_"),ts:Number(l.timestamp)||0}));return{incomeSat:o.income,personalSat:o.personalExpense,groupShareSat:o.groupShare,spentSat:o.expenseTotal,netSat:o.net,receivedBackSat:o.receivedBack,paidBackSat:o.paidBack,items:c}}function OT({name:n,month:e,transactions:t,search:r=""}){const s=Y(n),i=String(r||"").trim().toUpperCase(),o=t.filter(l=>l&&String(l.date||"").startsWith(e)).map(l=>({id:l.id,desc:l.desc||"",date:l.date,icon:l.icon||"",payer:l.payer||"",amountSat:LT(l.amount),myShareSat:Qs(l,s),iPaid:Y(l.payer)===s,people:Object.keys(l.splits||{}),splits:l.splits||{},groupId:l.groupId||"",receipt:l.receipt&&Array.isArray(l.receipt.items)?l.receipt:null,type:l.paymentType||"normal",ts:Number(l.timestamp)||0,cardId:l.cardId||"",account:l.account||"",createdBy:l.createdBy||"",edits:Array.isArray(l.edits)?l.edits:[]})).filter(l=>!i||l.desc.toUpperCase().includes(i)||Y(l.payer).includes(i)).sort((l,d)=>d.date.localeCompare(l.date)||d.ts-l.ts),c=o.filter(l=>l.myShareSat>0||l.iPaid);return{all:o,mine:c,totalSat:o.reduce((l,d)=>l+d.amountSat,0),myShareSat:c.reduce((l,d)=>l+d.myShareSat,0)}}const LT=n=>{const e=Number(n);return Number.isFinite(e)?Math.round(e*100):0},uA=xo.map(n=>({key:n.key,label:n.label,fa:n.fa,icon:n.icon,group:n.group})),hA=hg;function xT({me:n,members:e,transactions:t,limit:r=6}){const s=Y(n),i=new Set((e||[]).map(Y)),o=new Map;for(const c of t||[]){const l=new Set(Object.keys(c&&c.splits||{}).map(Y));l.add(Y(c&&c.payer)),l.has(s)&&l.forEach(d=>{d&&d!==s&&i.has(d)&&o.set(d,(o.get(d)||0)+1)})}return[...o.entries()].sort((c,l)=>l[1]-c[1]||(c[0]<l[0]?-1:1)).slice(0,r).map(([c])=>c)}function Im({amount:n,payer:e,people:t,mode:r,custom:s}){if(r==="custom"){const o={};let c=0;for(const d of t){const f=Math.round(Number((s||{})[d])*100);if(!Number.isFinite(f)||f<=0)return{ok:!1,error:`ใส่ยอดของ ${d} ให้มากกว่า 0 (หรือเอาออกจากคนหาร)`};o[d]=f/100,c+=f}const l=Math.round(n*100)-c;return l!==0?{ok:!1,error:`ยอดที่แบ่งรวมกัน ${ne(c/100,{decimals:2})} ไม่เท่ายอดบิล ${ne(n,{decimals:2})} (${l>0?"ขาด":"เกิน"} ${ne(Math.abs(l)/100,{decimals:2})})`}:{ok:!0,splits:o}}const i=t.includes(e)?[...t.filter(o=>o!==e),e]:t;return{ok:!0,splits:Em(n,i)}}function dA({amount:n,payer:e,participants:t,mode:r,custom:s}){const i=Math.round(Number(n)*100)/100;if(!Number.isFinite(i)||i<=0)return{ok:!1,error:"ยอดบิลไม่ถูกต้อง"};const o=Y(e),c=[...new Set((t||[]).map(Y).filter(Boolean))];if(c.length===0)return{ok:!1,error:"เลือกคนหารอย่างน้อย 1 คน"};if(c.length===1&&c[0]===o)return{ok:!1,error:"บิลที่มีแต่คนจ่ายคนเดียวไม่ต้องหาร ถ้าไม่มีเพื่อนหารแล้วให้ลบบิลนี้"};const l={};for(const[d,f]of Object.entries(s||{}))l[Y(d)]=f;return Im({amount:i,payer:o,people:c,mode:r,custom:l})}function fA(n,e,t){const r=Object.keys(n||{}).map(Y);if(r.length===0)return!0;const s=Y(t),i=r.includes(s)?[...r.filter(l=>l!==s),s]:r,o=Em(e,i),c=Object.fromEntries(Object.entries(n).map(([l,d])=>[Y(l),Math.round(Number(d)*100)]));return i.every(l=>Math.round(o[l]*100)===c[l])}function pA(n){const e=Math.round(Number(n.amount)*100)/100;if(!Number.isFinite(e)||e<=0)return{ok:!1,error:"ใส่จำนวนเงินเป็นตัวเลขมากกว่า 0"};if(!/^\d{4}-\d{2}-\d{2}$/.test(n.date||""))return{ok:!1,error:"เลือกวันที่ให้ถูกต้อง"};if(n.today&&n.date>n.today)return{ok:!1,error:"เลือกวันที่ไม่เกินวันนี้"};const t=Y(n.payer);if(!t)return{ok:!1,error:"เลือกคนจ่าย"};const r=[...new Set((n.participants||[]).map(Y).filter(Boolean))];if(r.length===0)return{ok:!1,error:"เลือกคนหารอย่างน้อย 1 คน"};if(r.length===1&&r[0]===t)return{ok:!1,error:"บิลที่มีแต่ตัวเองคนเดียวไม่ต้องหาร ให้ใช้รายจ่ายส่วนตัวแทน"};const s=Im({amount:e,payer:t,people:r,mode:n.mode,custom:n.custom});if(!s.ok)return s;const i=s.splits,o=String(n.desc||"").trim().slice(0,100)||"ไม่ระบุ",c=n.icon||"fa-money-bill",l=n.now||Date.now(),d=n.pay&&(n.pay.cardId||n.pay.account)&&(!n.me||Y(n.me)===t)?n.pay.cardId?{cardId:String(n.pay.cardId)}:{account:String(n.pay.account)}:{},f={payer:t,icon:c,...d,...n.me?{createdBy:Y(n.me)}:{}};if(n.type==="installment"){const g=Number(n.installments);let m;try{m=uT({amount:e,installments:g,splits:i,date:n.date})}catch(k){return{ok:!1,error:k.message}}const b=`grp_${l}`;return{ok:!0,docs:m.map((k,M)=>({...f,date:k.date,desc:`${o} (${k.index}/${g})`,amount:k.amount,splits:k.splits,paymentType:"installment",groupId:b,timestamp:l+M})),template:null,summary:`ผ่อน ${g} งวด งวดละประมาณ ${ne(e/g,{decimals:2})}`}}if(n.type==="subscription"){const g=`sub_${l}`,m=n.recurring!==!1,b=[1,3,6,12].includes(Number(n.every))?Number(n.every):1,k={...f,date:n.date,desc:o,amount:e,splits:i,paymentType:"subscription",subscriptionRecurring:m,subscriptionStartDate:n.date,groupId:g,timestamp:l},M=m?{desc:o,amount:e,payer:t,splits:i,icon:c,...d,billingDay:Number(n.date.slice(8,10))||1,groupId:g,active:!0,createdAt:new Date(l),createdBy:t,lastGeneratedMonth:n.date.slice(0,7),every:b,startMonth:Number(n.date.slice(5,7))||1}:null,A=b===1?"ทุกเดือน":b===12?"ทุกปี":`ทุก ${b} เดือน`;return{ok:!0,docs:[k],template:M,summary:m?`สร้างซ้ำ${A}อัตโนมัติ`:"ครั้งเดียว"}}return{ok:!0,docs:[{...f,date:n.date,desc:o,amount:e,splits:i,paymentType:"normal",timestamp:l,...n.receipt?{receipt:n.receipt}:{}}],template:null,summary:r.includes(t)?`หารกับเพื่อน ${r.length} คน (รวมผู้จ่าย)`:`จ่ายแทน ${r.length} คน (ไม่มีส่วนของผู้จ่าย)`}}const FT=["วันอาทิตย์","วันจันทร์","วันอังคาร","วันพุธ","วันพฤหัสบดี","วันศุกร์","วันเสาร์"];function Oa(n,e,t,r){const s=[];for(const i of t||[]){if(!i||No(i.date)!==e)continue;const o=Qs(i,n);o>0&&s.push({date:i.date,day:Number(String(i.date).slice(8,10)),desc:i.desc||"",icon:i.icon,sat:o})}for(const i of r||[]){if(!i||i.type!=="expense"||No(i.date)!==e)continue;const o=Math.round(Number(i.amount)*100);o>0&&s.push({date:i.date,day:Number(String(i.date).slice(8,10)),desc:i.desc||"",icon:i.icon,sat:o})}return s}const La=n=>n.reduce((e,t)=>e+t.sat,0);function UT({name:n,month:e,today:t="",transactions:r=[],walletItems:s=[],prevReady:i=!0,bm:o=null}){const c=Y(n),l=hn(e),d=t.startsWith(e),f=d?Number(t.slice(8,10)):l,g=Oa(c,e,r,s),m=La(g),b={};for(const $ of g)b[$.day]=(b[$.day]||0)+$.sat;const k=[];for(let $=1;$<=l;$++)k.push({day:$,sat:b[$]||0,future:$>f,today:d&&$===f});const M=Math.max(0,...k.map($=>$.sat)),A=f>0?Math.round(m/f):0,x=k.filter($=>!$.future&&$.sat===0).length,O=pt(e,-1),B=Math.min(f,hn(O)),W=i?Oa(c,O,r,s).filter($=>!d||$.day<=B):[],X=La(W),G=i&&X>0?{prevMonth:O,label:d?`ช่วงเดียวกันของ ${Qt(O)}`:Qt(O),prevSat:X,diffSat:m-X,pct:Math.round((m-X)/X*100)}:null,S=$=>{const te={};for(const oe of $){const ae=bm(oe.icon);te[ae]=(te[ae]||0)+oe.sat}return te},v=S(g),w=S(W),I=Object.fromEntries(Zs.map($=>[$.key,$.label])),T=Object.entries(v).map(([$,te])=>({key:$,label:I[$]||$,sat:te,percent:m>0?Math.round(te/m*100):0})).sort(($,te)=>te.sat-$.sat),R=G?[...new Set([...Object.keys(v),...Object.keys(w)])].map($=>({key:$,label:I[$]||$,sat:v[$]||0,diffSat:(v[$]||0)-(w[$]||0)})).filter($=>Math.abs($.diffSat)>=100).sort(($,te)=>Math.abs(te.diffSat)-Math.abs($.diffSat)).slice(0,3):[],_=new Map;for(const $ of g){const te=String($.desc||"").trim();if(!te||te==="ไม่ระบุ")continue;const oe=te.toLowerCase(),ae=_.get(oe)||{name:te,icon:$.icon,count:0,sat:0};ae.count+=1,ae.sat+=$.sat,_.set(oe,ae)}const ce=[..._.values()].filter($=>$.count>=2).sort(($,te)=>te.count-$.count||te.sat-$.sat).slice(0,3),ue=[];let Qe=0;for(const $ of k){if($.future)break;Qe+=$.sat,ue.push(Qe)}let xe=null;if(i){const $={};for(const ae of Oa(c,O,r,s))$[ae.day]=($[ae.day]||0)+ae.sat;const te=hn(O);let oe=0;xe=[];for(let ae=1;ae<=te;ae++)oe+=$[ae]||0,xe.push(oe);oe===0&&(xe=null)}let rt=null;if(d&&f>=3&&m>0){const $=g.map(it=>it.sat).sort((it,Dt)=>it-Dt),te=$[Math.floor($.length/2)]||0,oe=g.filter(it=>it.sat>5e4&&it.sat>te*5),ae=La(oe),_t=[...oe].sort((it,Dt)=>Dt.sat-it.sat).slice(0,2).map(it=>({desc:String(it.desc||"").trim()||"ไม่ระบุ",sat:it.sat})),We=Math.round((m-ae)/f),ve=Math.round(m+(m-ae)/f*(l-f)),st=o&&o.status&&o.status.set?o.status:null;rt={sat:ve,budgetSat:st?st.budgetSat:0,over:st?ve>st.budgetSat:!1,perDaySat:st&&o.perDaySat>0?o.perDaySat:0,daysLeft:l-f,rateSat:We,oneOffSat:ae,oneOffs:_t}}const Lt=[];if(f>=14&&m>0){const $=[0,0,0,0,0,0,0],te=[0,0,0,0,0,0,0];for(const ve of k){if(ve.future)continue;const st=new Date(`${e}-${String(ve.day).padStart(2,"0")}T12:00:00Z`).getUTCDay();$[st]+=ve.sat,te[st]+=1}let oe=0;for(let ve=1;ve<7;ve++)te[ve]&&$[ve]/te[ve]>$[oe]/(te[oe]||1)&&(oe=ve);const ae=$[oe]/(te[oe]||1),_t=te.reduce((ve,st)=>ve+st,0)-te[oe],We=_t>0?($.reduce((ve,st)=>ve+st,0)-$[oe])/_t:0;if(We>0&&ae>=We*1.5){const ve=ae/We;Lt.push(`${FT[oe]}ใช้มากกว่าวันอื่นเฉลี่ย ${ve>=2.95?Math.round(ve):ve.toFixed(1)} เท่า`)}}const At=g.slice().sort(($,te)=>te.sat-$.sat)[0];return At&&m>0&&At.sat/m>=.2&&g.length>=3&&Lt.push(`รายการใหญ่สุด ${At.desc||"ไม่ระบุ"} ${ne(At.sat/100)} คิดเป็น ${Math.round(At.sat/m*100)}% ของยอดทั้งเดือน`),{month:e,isNow:d,dim:l,elapsed:f,totalSat:m,count:g.length,avgSat:A,zeroDays:x,daily:k,maxDaySat:M,cum:ue,prevCum:xe,compare:G,cats:T,catDeltas:R,shops:ce,forecast:rt,notes:Lt}}const zi=[{key:"home",label:"หน้าแรก",icon:"home"},{key:"list",label:"รายการ",icon:"list"},{key:"clear",label:"เคลียร์เงิน",icon:"swap"},{key:"me",label:"ฉัน",icon:"user"}],BT=["วันอาทิตย์","วันจันทร์","วันอังคาร","วันพุธ","วันพฤหัสบดี","วันศุกร์","วันเสาร์"];function Am({month:n,today:e}){if(!n)return null;const t=e&&e.startsWith(n),r=t?Number(e.slice(8,10)):hn(n),[s,i]=n.split("-").map(Number),o=t?BT[new Date(Date.UTC(s,i-1,r)).getUTCDay()]:"ทั้งเดือน";return u("span",{class:"dtile","aria-hidden":"true",children:[u("span",{class:"m",children:Qt(n)}),u("span",{class:"d num",children:r}),u("span",{class:"w",children:o})]})}const rd=["home","list","clear","me"];function $T({page:n,children:e}){const t=Ms(n),r=t.current;_e(()=>{t.current=n},[n]);const s=r===n?"":rd.indexOf(n)>rd.indexOf(r)?"dir-r":"dir-l";return u("div",{class:`page-swap ${s}`.trim(),children:e},n)}function jT({month:n,onChange:e,min:t,max:r}){return u("div",{class:"month-wrap",children:[n!==r&&u("button",{type:"button",class:"btn sm ghost",onClick:()=>e(r),children:"เดือนนี้"}),u("div",{class:"month",role:"group","aria-label":"เลือกเดือน",children:[u("button",{type:"button","aria-label":"เดือนก่อนหน้า",disabled:n<=t,onClick:()=>e(pt(n,-1)),children:u(J,{name:"left",size:16})}),u("span",{class:"num","aria-live":"polite",children:yc(n)}),u("button",{type:"button","aria-label":"เดือนถัดไป",disabled:n>=r,onClick:()=>e(pt(n,1)),children:u(J,{name:"right",size:16})})]})]})}function Sm({icon:n,title:e,note:t}){return u("div",{class:"sec-t",children:[u("span",{class:"ico",children:u(J,{name:n})}),u("div",{children:[u("h2",{children:e}),t&&u("p",{children:t})]})]})}function zT(n){let e=0;for(const t of String(n||""))e=(e*31+t.codePointAt(0))%997;return e%5}const qT=({name:n,pictures:e={}})=>u("span",{class:"payer-av",title:`${n} จ่าย`,children:u(kl,{name:n,pictureUrl:e[n],size:"xs"})}),WT=({payer:n,people:e=[],pictures:t={}})=>u("span",{class:"flow","aria-label":`${n} จ่าย หารกับ ${e.join(", ")}`,children:[u(qT,{name:n,pictures:t}),u(J,{name:"right",size:12,class:"flow-arr"}),u(vc,{names:e,pictures:t,max:3,size:"xs"})]});function vc({names:n=[],pictures:e={},max:t=3,size:r="sm"}){const s=n.slice(0,t);return u("span",{class:"avstack","aria-hidden":"true",children:[s.map(i=>u(kl,{name:i,pictureUrl:e[i],size:r},i)),n.length>t&&u("span",{class:"avstack-more num",children:["+",n.length-t]})]})}function kl({name:n,pictureUrl:e,size:t=""}){const[r,s]=ie(!1),i=[...String(n||"?")][0],o=`av tint${zT(n)} ${t}`.trim();return e&&!r?u("img",{src:e,alt:n?`รูปของ ${n}`:"",class:o,onError:()=>s(!0),loading:"lazy"}):u("div",{class:o,"aria-hidden":"true",children:i})}function HT(){const[n,e]=ie(()=>{if(typeof document>"u")return"light";const s=localStorage.getItem("dm:theme");return s==="dark"||s==="light"?s:window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}),t=()=>{const s=n==="dark"?"light":"dark";e(s),document.documentElement.setAttribute("data-theme",s);try{localStorage.setItem("dm:theme",s)}catch{}},r=n==="dark";return u("button",{type:"button",class:"theme-toggle","aria-label":r?"เปลี่ยนเป็นโหมดสว่าง":"เปลี่ยนเป็นโหมดมืด",title:r?"เปลี่ยนเป็นโหมดสว่าง":"เปลี่ยนเป็นโหมดมืด",onClick:t,children:u(J,{name:r?"sun":"moon",size:18})})}function mA({label:n,value:e,options:t,onChange:r,icon:s="calendar",title:i,id:o}){const[c,l]=ie(!1),d=(t||[]).find(f=>f.value===e)||t&&t[0]||{};return u("div",{class:"field",children:[n&&u("label",{for:o,children:n}),u("button",{type:"button",id:o,class:"c-select-trigger",onClick:()=>l(!0),"aria-haspopup":"dialog",children:[s&&u("span",{class:"ico sm",children:u(J,{name:s,size:16})}),u("span",{class:"c-select-val num",children:d.label||e}),u(J,{name:"down",size:16,class:"mute"})]}),c&&u(Rm,{title:i||n||"เลือกรายการ",onClose:()=>l(!1),children:u("div",{class:"c-select-list",children:(t||[]).map(f=>{const g=f.value===e;return u("button",{type:"button",class:`c-select-item ${g?"on":""}`,onClick:()=>{r(f.value),l(!1)},children:[u("span",{class:"c-select-item-text num",children:f.label}),g&&u(J,{name:"check",size:18,class:"rcv"})]},f.value)})})})]})}function GT({value:n,max:e,min:t="",today:r,onSelect:s,onClose:i}){const[o,c]=ie(()=>(n||r).slice(0,7)),[l,d]=ie(n||r),[f,g]=o.split("-").map(Number),m=hn(o),b=new Date(Date.UTC(f,g-1,1)).getUTCDay(),k=[];for(let A=0;A<b;A++)k.push(null);for(let A=1;A<=m;A++)k.push(`${o}-${String(A).padStart(2,"0")}`);const M=["อา","จ","อ","พ","พฤ","ศ","ส"];return u(Rm,{title:"ปฏิทิน",onClose:i,children:u("div",{class:"cal-box",children:[u("div",{class:"cal-hd",children:[u("button",{type:"button",class:"icon-btn","aria-label":"เดือนก่อนหน้า",disabled:!!t&&pt(o,-1).slice(0,7)<t.slice(0,7),onClick:()=>c(pt(o,-1)),children:u(J,{name:"left",size:16})}),u("span",{class:"cal-month-title num",children:Rl(o)}),u("button",{type:"button",class:"icon-btn","aria-label":"เดือนถัดไป",disabled:e&&pt(o,1).slice(0,7)>e.slice(0,7),onClick:()=>c(pt(o,1)),children:u(J,{name:"right",size:16})})]}),u("div",{class:"cal-grid",role:"grid",children:[u("div",{class:"cal-dow-row",role:"row",children:M.map(A=>u("span",{class:"cal-dow",role:"columnheader",children:A},A))}),u("div",{class:"cal-days-grid",children:k.map((A,x)=>{if(!A)return u("span",{class:"cal-day empty"},`empty-${x}`);const O=Number(A.slice(8,10)),B=A===r,W=A===l,X=e&&A>e||t&&A<t;return u("button",{type:"button",class:`cal-day-btn num ${W?"on":""} ${B?"today":""}`,disabled:X,onClick:()=>d(A),children:O},A)})})]}),u("div",{class:"cal-actions",children:[u("button",{type:"button",class:"btn ghost",onClick:()=>{d(r),c(r.slice(0,7))},children:"วันนี้"}),u("button",{type:"button",class:"btn",onClick:()=>s(l),children:["ยืนยัน (",Number(l.slice(8,10))," ",mi[Number(l.slice(5,7))-1],")"]})]})]})})}function gA({id:n,label:e="วันที่",value:t,onChange:r,max:s,min:i="",today:o}){const[c,l]=ie(!1),[d,f,g]=o.split("-").map(Number),m=new Date(Date.UTC(d,f-1,g-1)),b=`${m.getUTCFullYear()}-${String(m.getUTCMonth()+1).padStart(2,"0")}-${String(m.getUTCDate()).padStart(2,"0")}`,k=t===o,M=t===b,[A,x,O]=(t||o).split("-").map(Number),B=A+543,W=mi[x-1]||"",X=k?`วันนี้ · ${O} ${W} ${B}`:M?`เมื่อวาน · ${O} ${W} ${B}`:`${O} ${W} ${B}`;return u("div",{class:"field",children:[u("span",{class:"fl",id:`${n}-l`,children:e}),u("div",{class:"date-pick-wrap",children:[u("button",{type:"button",id:n,class:"date-trigger","aria-labelledby":`${n}-l`,onClick:()=>l(!0),children:[u("span",{class:"ico sm",children:u(J,{name:"calendar",size:16})}),u("span",{class:"date-trigger-text num",children:X}),u("span",{class:"date-trigger-tag",children:"ปฏิทิน"})]}),u("div",{class:"date-quick-chips",children:[u("button",{type:"button",class:`date-quick-btn ${k?"on":""}`,onClick:()=>r(o),children:"วันนี้"}),u("button",{type:"button",class:`date-quick-btn ${M?"on":""}`,disabled:!!i&&b<i,onClick:()=>r(b),children:"เมื่อวาน"}),u("button",{type:"button",class:`date-quick-btn ${!k&&!M?"on":""}`,onClick:()=>l(!0),children:"แก้ไขวันที่"})]})]}),c&&u(GT,{value:t||o,max:s||o,min:i,today:o,onSelect:G=>{r(G),l(!1)},onClose:()=>l(!1)})]})}const As=[];function Rm({title:n,onClose:e,children:t,as:r="div",onSubmit:s,action:i,class:o=""}){const c=Ms(null);return _e(()=>{const d=document.activeElement,f={};As.push(f);const g=k=>{k.key==="Escape"&&As[As.length-1]===f&&e()};document.addEventListener("keydown",g);const m=document.body.style.overflow;return document.body.style.overflow="hidden",(c.current&&c.current.querySelector("input, select, textarea")||c.current).focus({preventScroll:!0}),()=>{const k=As.indexOf(f);k>=0&&As.splice(k,1),document.removeEventListener("keydown",g),document.body.style.overflow=m,d&&d.focus&&d.focus({preventScroll:!0})}},[]),u("div",{class:"scrim",onClick:d=>d.target===d.currentTarget&&e(),children:u(r,{class:`sheet ${o}`.trim(),role:"dialog","aria-modal":"true","aria-label":n,tabIndex:-1,ref:c,onSubmit:s,children:[u("div",{class:"grab","aria-hidden":"true"}),u("div",{class:"sheet-hd",children:[u("h2",{children:n}),i,u("button",{type:"button",class:"icon-btn",onClick:e,"aria-label":"ปิด",children:u(J,{name:"close",size:18})})]}),t]})})}function _A({label:n,onConfirm:e,verb:t="ลบ",busyText:r="กำลังลบ",keepText:s="ยกเลิก",icon:i="trash",danger:o=!0}){const[c,l]=ie("idle");return _e(()=>{if(c!=="confirm")return;const d=setTimeout(()=>l("idle"),5e3);return()=>clearTimeout(d)},[c]),c==="idle"?u("button",{type:"button",class:"icon-btn","aria-label":`${t} ${n}`,onClick:()=>l("confirm"),children:u(J,{name:i,size:17})}):u("span",{class:"confirm",children:[u("button",{type:"button",class:`btn sm ${o?"danger":""}`,disabled:c==="busy",onClick:async()=>{l("busy");try{await e()}finally{l("idle")}},children:c==="busy"?r:t}),u("button",{type:"button",class:"btn sm ghost",disabled:c==="busy",onClick:()=>l("idle"),children:s})]})}function Ue({load:n,name:e,fallback:t=null,...r}){const[s,i]=ie(null);if(_e(()=>{let c=!0;return n().then(l=>{c&&l&&l[e]&&i({name:e,C:l[e]})}).catch(()=>{}),()=>{c=!1}},[e]),!s||s.name!==e)return t;const o=s.C;return u(o,{...r})}function yA({icon:n,title:e,summary:t,children:r,defaultOpen:s=!1}){const[i,o]=ie(s);return u("section",{class:"card collapsible",children:[u("button",{type:"button",class:"coll-head","aria-expanded":i,onClick:()=>o(!i),children:[u("span",{class:"ico accent",children:u(J,{name:n})}),u("span",{class:"grow",children:[u("b",{children:e}),u("small",{children:t})]}),u(J,{name:"down",size:16,class:`coll-chev ${i?"up":""}`})]}),i&&u("div",{class:"coll-body",children:r})]})}function sr({blocks:n=3}){return u("div",{class:"home-grid","aria-busy":"true","aria-label":"กำลังโหลดข้อมูล",children:[u("div",{class:"col",children:Array.from({length:Math.ceil(n/2)},(e,t)=>u("div",{class:"card sk",style:{height:t===0?"168px":"220px"}},t))}),u("div",{class:"col",children:Array.from({length:Math.floor(n/2)},(e,t)=>u("div",{class:"card sk",style:{height:"200px"}},t))})]})}function KT({onRetry:n}){return u("div",{class:"card state",role:"alert",children:[u("span",{class:"ico",children:u(J,{name:"alert"})}),u("div",{children:[u("b",{children:"โหลดข้อมูลไม่สำเร็จ"}),u("p",{children:"ตรวจอินเทอร์เน็ตแล้วลองใหม่ ถ้ายังไม่ได้ อาจเป็นเพราะโควต้าฐานข้อมูลของวันนี้เต็ม"})]}),u("button",{type:"button",class:"btn sm",onClick:n,children:"ลองใหม่"})]})}function QT({tab:n,onTab:e,userName:t,userPicture:r,tools:s,onAdd:i,children:o}){const c=(zi.find(l=>l.key===n)||zi[0]).label;return u("div",{class:"app",children:[u("a",{class:"skip",href:"#main",children:"ข้ามไปเนื้อหา"}),u("aside",{class:"side",children:[u("div",{class:"brand",children:[u(vu,{size:34}),"Dept Money"]}),u("nav",{"aria-label":"เมนูหลัก",children:zi.map(l=>u("button",{type:"button",class:`snav ${n===l.key?"on":""}`,"aria-current":n===l.key?"page":void 0,onClick:()=>e(l.key),children:[u(J,{name:l.icon}),l.label]},l.key))}),u("button",{type:"button",class:"btn side-add",onClick:i,children:[u(J,{name:"plus"}),"บันทึกรายการ"]}),u("div",{class:"side-me",children:[u(kl,{name:t,pictureUrl:r}),u("span",{children:t})]})]}),u("main",{class:"page",id:"main",children:[u("header",{class:"top",children:[u("div",{class:"brand mobile-only","aria-hidden":"true",children:[u(vu,{size:30}),"Dept Money"]}),u("h1",{class:"page-title",children:c}),u("div",{class:"top-actions",children:[s,u(HT,{})]})]}),o]}),u("button",{type:"button",class:"fab",onClick:i,children:[u(J,{name:"plus"}),"บันทึก"]}),u("nav",{class:"tabbar","aria-label":"เมนูหลัก",children:u("div",{class:"tabbar-in",children:zi.map(l=>u("button",{type:"button",class:`tab ${n===l.key?"on":""}`,"aria-current":n===l.key?"page":void 0,onClick:()=>e(l.key),children:[u(J,{name:l.icon}),l.label]},l.key))})})]})}const YT=Object.fromEntries(Zs.map(n=>[n.key,n.label])),km={food:"food",bills:"bolt",goods:"bag",travel:"car",fun:"film",other:"dots"},XT=["วันอาทิตย์","วันจันทร์","วันอังคาร","วันพุธ","วันพฤหัสบดี","วันศุกร์","วันเสาร์"],JT=["อา","จ","อ","พ","พฤ","ศ","ส"];function Pm({percent:n,of:e="รายรับ",sub:t="ใช้ไปแล้ว"}){const s=2*Math.PI*42,i=Math.max(0,Math.min(100,n));return u("div",{class:"ring",role:"img","aria-label":`ใช้ไปแล้ว ${n}% ของ${e}`,children:[u("svg",{viewBox:"0 0 100 100","aria-hidden":"true",children:[u("circle",{cx:"50",cy:"50",r:42,fill:"none",stroke:"var(--chip)","stroke-width":"10"}),u("circle",{cx:"50",cy:"50",r:42,fill:"none",stroke:"var(--pay)","stroke-width":"10","stroke-linecap":"round","stroke-dasharray":`${s*i/100} ${s}`,transform:"rotate(-90 50 50)"})]}),u("div",{class:"ring-t",children:[u("b",{class:"num",children:[n,"%"]}),u("span",{children:t})]})]})}function ZT({m:n,bm:e,today:t,onBudget:r,onIncome:s=null}){const i=e.status,o=i.leftSat<0;return u("section",{class:"card hero","aria-label":"สรุปเดือนเทียบงบ",children:[u("div",{class:"hero-l",children:[u("div",{class:"hero-top",children:[u(Am,{month:n.month,today:t}),u("div",{children:[u("p",{class:"lbl",children:o?"ใช้เกินงบแล้ว":"งบเหลือเดือนนี้"}),u("p",{class:"big num",children:ne(Math.round(Math.abs(i.leftSat)/100))})]})]}),u("div",{class:"chips",children:[u("button",{type:"button",class:"chip chip-btn",onClick:r,"aria-label":`งบ ${ne(i.budgetSat/100)} แตะเพื่อแก้งบ`,children:["งบ ",u("b",{class:"num",children:ne(i.budgetSat/100)})]}),u("span",{class:"chip",children:[u(J,{name:"up",size:14,class:"pay"}),"ใช้ไป ",u("b",{class:"num",children:ne(i.spentSat/100)})]}),s&&u("button",{type:"button",class:"chip chip-btn",onClick:s,"aria-label":`รายรับ ${ne(n.incomeSat/100)} แตะเพื่อดูรายรับ`,children:[u(J,{name:"down",size:14,class:"rcv"}),"รายรับ ",u("b",{class:"num",children:ne(n.incomeSat/100)}),u(J,{name:"right",size:12,class:"chev"})]})]}),u("p",{class:"lbl hero-split",children:e.perDaySat>0?u(K,{children:["เหลืออีก ",e.daysLeft," วัน ใช้ได้วันละ ",u("b",{class:"num",children:ne(e.perDaySat/100)})]}):u(K,{children:["ส่วนตัว ",u("span",{class:"num",children:ne(n.personalSat/100)})," · ส่วนของฉันในกลุ่ม ",u("span",{class:"num",children:ne(n.groupShareSat/100)})]})})]}),u(Pm,{percent:i.percent,of:"งบ",sub:"ของงบ"})]})}function eI({m:n,onAddIncome:e,onIncome:t=null,today:r="",bm:s=null,onBudget:i=null}){if(s&&s.status.set)return u(ZT,{m:n,bm:s,today:r,onBudget:i,onIncome:t});const o=n.incomeSat>0,c=o&&n.netSat<0,l=o?c?"ใช้เกินรายรับ":"เหลือใช้เดือนนี้":"ใช้ไปเดือนนี้",d=o?Math.abs(n.netSat)/100:n.spentSat/100,f=!o||c?"pay":"rcv";return u("section",{class:"card hero","aria-label":"สรุปเดือน",children:[u("div",{class:"hero-l",children:[u("div",{class:"hero-top",children:[u(Am,{month:n.month,today:r}),u("div",{children:[u("p",{class:"lbl",children:l}),u("p",{class:`big num ${f}`,children:ne(Math.round(d))})]})]}),u("div",{class:"chips",children:[t?u("button",{type:"button",class:"chip chip-btn",onClick:t,"aria-label":`รายรับ ${ne(n.incomeSat/100)} แตะเพื่อดูรายรับ`,children:[u(J,{name:"down",size:14,class:"rcv"}),"รายรับ ",u("b",{class:"num",children:ne(n.incomeSat/100)}),u(J,{name:"right",size:12,class:"chev"})]}):u("span",{class:"chip",children:[u(J,{name:"down",size:14,class:"rcv"}),"รายรับ ",u("b",{class:"num",children:ne(n.incomeSat/100)})]}),u("span",{class:"chip",children:[u(J,{name:"up",size:14,class:"pay"}),"ใช้ไป ",u("b",{class:"num",children:ne(n.spentSat/100)})]})]}),u("p",{class:"lbl hero-split",children:["ส่วนตัว ",u("span",{class:"num",children:ne(n.personalSat/100)})," · ส่วนของฉันในกลุ่ม ",u("span",{class:"num",children:ne(n.groupShareSat/100)})]}),i&&u("button",{type:"button",class:"set-budget",onClick:i,children:[u(J,{name:"plus",size:14}),"ตั้งงบเดือนนี้"]})]}),o?u(Pm,{percent:n.spentPercent}):u("button",{type:"button",class:"hint",onClick:e,children:[u(J,{name:"plus",size:20}),"เพิ่มรายรับ",u("small",{children:"เพื่อดูว่าเหลือใช้เท่าไร"})]})]})}function tI({m:n,profiles:e=[],month:t="",nowMonth:r=""}){const s=Object.fromEntries((e||[]).map(l=>[l.name,l.pictureUrl])),i=n.owedToMe.map(l=>l.name),o=n.iOwe.map(l=>l.name),c=t&&r&&t!==r?` (${Qt(t)})`:"";return u("div",{class:"owe-grid",children:[u("a",{class:"card owe-card",href:"#clear","aria-label":`เพื่อนค้างฉัน ${ne(n.owedTotal)}${i.length?" ได้แก่ "+i.join(", "):""}`,children:[u("span",{class:"owe-k",children:["เพื่อนค้างฉัน",c,u(J,{name:"right",size:14})]}),u("b",{class:`owe-v num ${n.owedTotal>0?"rcv":""}`,children:ne(n.owedTotal)}),i.length>0?u(vc,{names:i,pictures:s}):u("span",{class:"owe-ok",children:[u(J,{name:"check",size:14}),"ไม่มีใครค้าง"]})]}),u("a",{class:"card owe-card",href:"#clear","aria-label":`ฉันค้างเพื่อน ${ne(n.iOweTotal)}${o.length?" ได้แก่ "+o.join(", "):""}`,children:[u("span",{class:"owe-k",children:["ฉันค้างเพื่อน",c,u(J,{name:"right",size:14})]}),u("b",{class:`owe-v num ${n.iOweTotal>0?"pay":""}`,children:ne(n.iOweTotal)}),o.length>0?u(vc,{names:o,pictures:s}):u("span",{class:"owe-ok",children:[u(J,{name:"check",size:14}),"ไม่ค้างใคร"]})]})]})}function nI({ins:n,onOpen:e}){if(!n||n.count===0)return null;const t=n.compare,r=n.forecast,s=[];t&&t.pct!==0&&s.push(`${t.pct>0?"มากกว่า":"น้อยกว่า"} ${Qt(t.prevMonth)} ${Math.abs(t.pct)}%`),r&&r.budgetSat>0&&s.push(r.over?"คาดว่าเกินงบ":"คาดว่าอยู่ในงบ");const i=s.length?s.join(" · "):"กราฟยอดสะสม เทียบเดือนก่อน ร้านที่จ่ายบ่อย";return u("button",{type:"button",class:"ins-row-go",onClick:e,"aria-label":`ดูสรุปเชิงลึก ${i}`,children:[u("span",{class:"ico",children:u(J,{name:"chart",size:18})}),u("span",{class:"grow",children:[u("b",{children:"ดูสรุปเชิงลึก"}),u("small",{class:r&&r.budgetSat>0&&r.over?"warn":"",children:i})]}),u(J,{name:"right",size:16})]})}function rI({sched:n,me:e,onOpen:t,onCard:r,pictures:s={}}){const i=n&&n.upcoming||[];if(!i.length)return null;const[o,...c]=i,l=k=>ne(k/100,{decimals:k%100?2:0}),d=k=>k.coverFor?l(k.totalSat):l(k.mySat),f=k=>`${Number(k.date.slice(8,10))} ${Qt(k.date.slice(0,7))}`,g=k=>k.daysLeft===0?"วันนี้":`อีก ${k.daysLeft} วัน`,m=k=>k.kind==="card"&&r?()=>r(k.cardId):t,b=k=>k.kind==="card"?k.pending?"จ่ายบัตร (ยังไม่ตัดรอบ)":"ครบกำหนดจ่ายบัตร":"บิลถัดไป";return u("section",{class:"nb","aria-label":"บิลรายเดือนที่จะถึง",children:[u("button",{type:"button",class:"nb-main",onClick:m(o),"aria-label":`${b(o)} ${o.desc} ${d(o)} ${g(o)} แตะเพื่อเปิดปฏิทินบิล`,children:[o.daysLeft===0?u("span",{class:"nb-cal num","aria-hidden":"true",children:[u("span",{class:"band",children:"วันนี้"}),u("b",{children:Number(o.date.slice(8,10))}),u("small",{children:Qt(o.date.slice(0,7))})]}):u("span",{class:"nb-count","aria-hidden":"true",children:[u("small",{children:"อีก"}),u("b",{class:"num",children:o.daysLeft}),u("small",{children:"วัน"})]}),u("span",{class:"nb-t",children:[u("small",{children:[b(o)," · ",o.daysLeft===0?o.kind==="card"?"วันนี้":"ตัดวันนี้":f(o),o.every>1&&u("span",{class:"nb-pill",children:ET(o)})]}),u("b",{children:o.desc}),u("span",{class:"nb-amt num",children:[d(o),o.kind==="group"&&!o.coverFor&&u("em",{children:[" จาก ",l(o.totalSat)]})]}),o.kind==="group"?u("span",{class:"nb-flow",children:[u(WT,{payer:o.payer,people:o.names||[],pictures:s}),o.coverFor&&u("small",{children:"จ่ายแทน"})]}):u("small",{children:kT(o,e)})]}),u(J,{name:o.kind==="card"?"card":"calendar",size:18,class:"nb-ic"})]}),c.length>0&&u("div",{class:"nb-up",children:c.slice(0,2).map(k=>u("button",{type:"button",class:"nb-mini",onClick:m(k),children:[u("span",{class:"lbl",children:[f(k)," · ",g(k)]}),u("b",{children:k.desc}),u("span",{class:"num",children:[d(k),k.kind==="group"&&!k.coverFor&&u("em",{children:[" จาก ",l(k.totalSat)]})]})]},k.id+k.date))})]})}const sd={near:"ใกล้เต็ม",over:"เกินงบ"};function sI({c:n,label:e}){const t=Math.max(n.spentSat>0?3:0,Math.min(100,n.percent));return u("li",{class:"cat",children:[u("span",{class:"ico big-ico",children:u(J,{name:km[n.key]||"dots"})}),u("div",{class:"cat-b",children:[u("div",{class:"cat-r",children:[u("span",{children:[e,sd[n.level]&&u("span",{class:`lv-tag ${n.level}`,children:sd[n.level]})]}),u("span",{class:"num",children:[u("b",{children:ne(n.spentSat/100)}),u("em",{children:["/ ",ne(n.budgetSat/100)]})]})]}),u("div",{class:`bar lv ${n.level}`,role:"img","aria-label":`ใช้ไป ${n.percent}% ของงบ${e}`,children:u("i",{style:{width:`${t}%`}})}),u("div",{class:"cat-s num",children:[u("span",{children:n.leftSat>=0?`เหลือ ${ne(n.leftSat/100)}`:`เกินงบ ${ne(-n.leftSat/100)}`}),u("span",{children:[n.percent,"%"]})]})]})]},n.key)}function iI({cats:n,bm:e=null,onBudget:t=null,insight:r=null,onInsight:s=null}){const i=e&&e.status.set?e.status.cats:[],o=new Set(i.map(m=>m.key)),c=n.filter(m=>!o.has(m.key));if(n.length===0&&i.length===0)return null;const l=n[0],d=m=>YT[m]||m,f=i.length?`ตั้งงบไว้ ${i.length} หมวด`:l?`ส่วนใหญ่ไปกับ${l.label} ${l.percent}%`:"",g=c[0];return u("section",{class:"card",children:[u("div",{class:"sec-row",children:[u(Sm,{icon:"bag",title:"ใช้ไปกับอะไร",note:f}),e&&e.status.set&&t&&u("button",{type:"button",class:"link-btn",onClick:t,children:"แก้งบ"})]}),u("ul",{class:"cats",children:[i.map(m=>u(sI,{c:m,label:d(m.key)},m.key)),c.map(m=>u("li",{class:"cat",children:[u("span",{class:"ico big-ico",children:u(J,{name:km[m.key]||"dots"})}),u("div",{class:"cat-b",children:[u("div",{class:"cat-r",children:[u("span",{children:m.label}),u("span",{class:"num",children:[u("b",{children:[m.percent,"%"]}),u("em",{children:ne(m.satang/100)})]})]}),u("div",{class:"bar",children:u("i",{style:{width:`${Math.max(3,Math.round(m.percent/g.percent*100))}%`}})})]})]},m.key))]}),s&&u(nI,{ins:r,onOpen:s})]})}const Ec=n=>n>=1e4?`${Math.round(n/1e3)}k`:n>=1e3?`${(n/1e3).toFixed(1)}k`:String(Math.round(n)),oI=n=>ne(n/100,{decimals:2});function aI(n,e){if(!n||!e)return 0;const t=n/e;return t>.6?3:t>.25?2:1}function cI({month:n,days:e,onPick:t}){const[r,s]=n.split("-").map(Number),i=new Date(Date.UTC(r,s-1,1)).getUTCDay(),o=e.reduce((c,l)=>Math.max(c,l.satang),0);return u("div",{class:"sc-grid",role:"group","aria-label":`ปฏิทินรายจ่าย ${Rl(n)}`,children:[JT.map(c=>u("span",{class:"sc-dow","aria-hidden":"true",children:c},c)),Array.from({length:i},(c,l)=>u("span",{},`e${l}`)),e.map(c=>u("button",{type:"button",class:`sc-day h${aI(c.satang,o)} ${c.today?"today":""} ${c.satang>0&&c.satang===o?"peak":""}`,disabled:c.isFuture,onClick:()=>t(c.day),"aria-label":`วันที่ ${c.day} ใช้ไป ${c.satang>0?ne(c.satang/100):"0 บาท"}`,children:[u("span",{class:"num",children:c.day}),c.satang>0?u("small",{class:"num",children:Ec(c.satang/100)}):null]},c.day))]})}function lI({month:n,days:e,day:t,onDay:r}){const s=e.find(d=>d.day===t)||e[0];if(!s)return null;const[i,o]=n.split("-").map(Number),c=XT[new Date(Date.UTC(i,o-1,s.day)).getUTCDay()],l=e.filter(d=>!d.isFuture).length;return u("div",{class:"sc-day-view",children:[u("div",{class:"sc-day-hd",children:[u("span",{class:"dtile sm","aria-hidden":"true",children:[u("span",{class:"m",children:Qt(n)}),u("span",{class:"d num",children:s.day})]}),u("div",{class:"grow",children:[u("b",{children:[c," ",s.day," ",Qt(n)]}),u("span",{class:"lbl",children:[s.items.length," รายการ"]})]}),u("b",{class:"num pay",children:ne(s.satang/100)})]}),u("div",{class:"sc-day-nav",children:[u("button",{type:"button",class:"icon-btn","aria-label":"วันก่อนหน้า",disabled:s.day<=1,onClick:()=>r(s.day-1),children:u(J,{name:"left",size:16})}),u("span",{class:"lbl",children:"เลื่อนดูวันอื่น"}),u("button",{type:"button",class:"icon-btn","aria-label":"วันถัดไป",disabled:s.day>=l,onClick:()=>r(s.day+1),children:u(J,{name:"right",size:16})})]}),s.items.length===0?u("p",{class:"empty",children:[u(J,{name:"check",size:16,class:"rcv"}),"ไม่มีรายจ่ายในวันนี้"]}):u("ul",{class:"plain",children:s.items.map((d,f)=>u("li",{class:"row",children:[u(vg,{desc:d.desc,name:mg(d.icon),size:36,iconSize:18}),u("div",{class:"grow",children:[u("div",{class:"t",children:d.desc||"ไม่ระบุ"}),u("div",{class:"s",children:d.kind==="group"?"ส่วนของฉันในกลุ่ม":"ส่วนตัว"})]}),u("span",{class:"num pay",children:oI(d.satang)})]},f))})]})}function uI({year:n,series:e,since:t,nowMonth:r,onPick:s}){const i=Object.fromEntries((e||[]).map(l=>[l.month,l])),o=Array.from({length:12},(l,d)=>{const f=`${n}-${String(d+1).padStart(2,"0")}`,g=f>=t&&f<=r,m=g&&i[f]||{};return{key:f,label:mi[d],inRange:g,sat:m.spentSat||0,inc:m.incomeSat||0}}),c=o.reduce((l,d)=>Math.max(l,d.sat),0);return u("div",{class:"sc-year",children:o.map(l=>{const d=l.key===r?"cur":"";if(l.inRange&&l.inc>0){const f=l.inc-l.sat,g=Math.round(l.sat/l.inc*100),m=`${f<0?"เกิน":"เหลือ"} ${Ec(Math.abs(f)/100)}`;return u("button",{type:"button",class:`sc-mon ${d} ${f<0?"over":""}`,onClick:()=>s(l.key),"aria-label":`${yc(l.key)} รายรับ ${ne(l.inc/100)} ใช้ไป ${ne(l.sat/100)} ${m}`,children:[u("small",{children:l.label}),u("b",{class:"num",children:m}),u("span",{class:"sc-bar","aria-hidden":"true",children:u("span",{style:{width:`${Math.min(100,g)}%`}})}),u("small",{class:"num pct",children:["ใช้ ",g,"%"]})]},l.key)}return u("button",{type:"button",class:`sc-mon ${d}`,disabled:!l.inRange,onClick:()=>s(l.key),"aria-label":`${yc(l.key)} ใช้ไป ${l.inRange?ne(l.sat/100):"ไม่มีข้อมูล"}`,children:[u("small",{children:l.label}),u("b",{class:"num",children:l.inRange?Ec(l.sat/100):"-"}),u("i",{style:{width:`${l.inRange&&c>0?Math.max(4,Math.round(l.sat/c*100)):0}%`}})]},l.key)})})}function hI({model:n,month:e,onMonth:t,since:r,nowMonth:s,series:i,onNeedYear:o=()=>{}}){const[c,l]=ie("month"),[d,f]=ie(1);_e(()=>{c==="year"&&o()},[c]);const g=n.calendarDays||[],m=Number(e.slice(0,4)),b=g.reduce((T,R)=>R.satang>(T?T.satang:0)?R:T,null),k=T=>{const R=pt(e,T);R>=r&&R<=s&&t(R)},M=T=>{const R=e.slice(5,7);let _=`${m+T}-${R}`;_<r?_=r:_>s&&(_=s),t(_)},A=r<`${m}-01`,x=`${m+1}-01`<=s,O=(i||[]).filter(T=>T.month.startsWith(String(m))).reduce((T,R)=>T+R.spentSat,0),B=(i||[]).filter(T=>T.month.startsWith(String(m))&&T.incomeSat>0),W=B.reduce((T,R)=>T+R.incomeSat,0),X=W-B.reduce((T,R)=>T+R.spentSat,0),G=(i||[]).some(T=>T.month.startsWith(String(m))&&T.spentSat>0&&!(T.incomeSat>0)),S=(i||[]).filter(T=>T.month.startsWith(String(m))&&T.month>=r&&T.month<=s).length;function v(T){f(T),l("day")}function w(T){t(T),l("month")}function I(T){if(T==="day"&&c!=="day"){const R=g.find(_=>_.today);f(R?R.day:b?b.day:1)}l(T)}return u("section",{class:"card sc","aria-label":"ปฏิทินรายจ่าย",children:[u(Sm,{icon:"calendar",title:"ใช้ไปเท่าไร",note:"รวมรายจ่ายส่วนตัวและส่วนของฉันในกลุ่ม"}),u("div",{class:"seg sc-seg",role:"group","aria-label":"ดูเป็น",children:[["day","วัน"],["month","เดือน"],["year","ปี"]].map(([T,R])=>u("button",{type:"button",class:c===T?"on":"","aria-pressed":c===T,onClick:()=>I(T),children:R},T))}),c==="year"?u(K,{children:[u("div",{class:"sc-nav",children:[u("button",{type:"button",class:"icon-btn","aria-label":"ปีก่อนหน้า",disabled:!A,onClick:()=>M(-1),children:u(J,{name:"left",size:16})}),u("b",{class:"num",children:["ปี ",m+543]}),u("button",{type:"button",class:"icon-btn","aria-label":"ปีถัดไป",disabled:!x,onClick:()=>M(1),children:u(J,{name:"right",size:16})})]}),i?u(K,{children:[W>0?u(K,{children:[u("div",{class:"sc-sum three",children:[u("div",{children:[u("span",{class:"lbl",children:"รายรับทั้งปี"}),u("b",{class:"num",children:ne(W/100)})]}),u("div",{children:[u("span",{class:"lbl",children:"ใช้ไปทั้งปี"}),u("b",{class:"num",children:ne(O/100)})]}),u("div",{class:"keep",children:[u("span",{class:"lbl",children:X>=0?"เหลือเก็บ":"ใช้เกิน"}),u("b",{class:"num",children:ne(Math.abs(X)/100)})]})]}),u("p",{class:"lbl sc-hint",children:["แถบ = ใช้ไปกี่ % ของรายรับเดือนนั้น เต็มแถบ = ใช้หมด",G&&u(K,{children:[" · ",X>=0?"เหลือเก็บ":"ใช้เกิน","นับเฉพาะ ",B.length," เดือนที่กรอกรายรับ"]})]})]}):u("div",{class:"sc-sum",children:[u("div",{children:[u("span",{class:"lbl",children:"ใช้ไปทั้งปี"}),u("b",{class:"num pay",children:ne(O/100)})]}),u("div",{children:[u("span",{class:"lbl",children:"เฉลี่ยต่อเดือน"}),u("b",{class:"num",children:ne(S>0?O/100/S:0)})]})]}),u(uI,{year:m,series:i,since:r,nowMonth:s,onPick:w})]}):u("p",{class:"empty","aria-busy":"true",children:"กำลังโหลดข้อมูลทั้งปี"})]}):u(K,{children:[u("div",{class:"sc-nav",children:[u("button",{type:"button",class:"icon-btn","aria-label":"เดือนก่อนหน้า",disabled:e<=r,onClick:()=>k(-1),children:u(J,{name:"left",size:16})}),u("b",{class:"num",children:Rl(e)}),u("button",{type:"button",class:"icon-btn","aria-label":"เดือนถัดไป",disabled:e>=s,onClick:()=>k(1),children:u(J,{name:"right",size:16})})]}),c==="month"?u(K,{children:[u("div",{class:"sc-sum",children:[u("div",{children:[u("span",{class:"lbl",children:"ใช้ไปทั้งเดือน"}),u("b",{class:"num pay",children:ne(n.spentSat/100)})]}),u("div",{children:[u("span",{class:"lbl",children:"เฉลี่ยต่อวัน"}),u("b",{class:"num",children:ne(n.average)})]})]}),u(cI,{month:e,days:g,onPick:v}),b?u("p",{class:"lbl sc-foot",children:["ใช้มากสุดวันที่ ",b.day," (",ne(b.satang/100),") แตะวันเพื่อดูรายการ"]}):u("p",{class:"lbl sc-foot",children:"ยังไม่มีรายจ่ายในเดือนนี้"})]}):u(lI,{month:e,days:g,day:d,onDay:f})]})]})}function dI({model:n,series:e,month:t,onMonth:r,onAddIncome:s,onIncome:i=null,profiles:o=[],today:c="",nowMonth:l="",since:d="",onNeedYear:f,bm:g=null,onBudget:m=null,bills:b=null,me:k="",onBills:M=()=>{},onCard:A=null,insight:x=null,onInsight:O=()=>{},ask:B=null}){const W=l||t;return u("div",{class:"home-grid",children:[u("div",{class:"col",children:[u(eI,{m:n,onAddIncome:s,onIncome:i,today:c,bm:g,onBudget:m}),t===W&&B,u(tI,{m:n,profiles:o,month:t,nowMonth:W}),t===W&&u(rI,{sched:b,me:k,onOpen:M,onCard:A,pictures:Object.fromEntries((o||[]).map(X=>[X.name,X.pictureUrl]))}),u(iI,{cats:n.categories,bm:g,onBudget:m,insight:x,onInsight:O})]}),u("div",{class:"col",children:u(hI,{model:n,month:t,onMonth:r,since:d||pt(W,-11),nowMonth:W,series:e,onNeedYear:f})})]})}const id=()=>N(()=>import("./add-DJo1IYiC.js"),__vite__mapDeps([0,1,2,3])),od=()=>N(()=>import("./ClearPage-DjHxDoK7.js"),[]),ad=()=>N(()=>import("./ListPage-DUHPLYKo.js"),__vite__mapDeps([4,1])),cd=()=>N(()=>import("./MePage-DyZYzUHd.js"),__vite__mapDeps([5,6,7])),ld=()=>N(()=>import("./onboard-ClzAdo4I.js"),[]),qi=()=>N(()=>import("./plan-DX9E22Jc.js"),[]),fI=()=>N(()=>import("./billcal-BrgT7K6l.js"),[]),xa=()=>N(()=>import("./cards-oNP8fAR0.js"),[]),pI=()=>N(()=>import("./insight-BiNZsAvN.js"),[]),Pt=cm();hm(Pt?um(Pt.name):null);function ir(){const n=new URLSearchParams(location.search).get("liff.state")||"";return(location.hash||(n.includes("#")?n.slice(n.indexOf("#")):"")).slice(1)}function Ss(n){const e=/^(edit|split|choose)=([A-Za-z0-9_-]{1,100})$/.exec(String(n||""));return e?{kind:e[1],id:e[2]}:null}function or(n){const e=/^(card|cardslip)=([A-Za-z0-9_-]{1,60})$/.exec(String(n||""));return e?{kind:e[1]==="card"?"detail":"slip",id:e[2]}:null}function ao(n){const e=/^list=(\d{4}-(0[1-9]|1[0-2]))$/.exec(String(n||""));return e?e[1]:""}const ud=nm().slice(0,7),hd=12,mI=["home","list","clear","me"],Wi=n=>n==="bills"||n==="wallet"||ao(n)?"list":mI.includes(n)?n:"home";function gI(){const[n,e]=ie(Pt?{state:"ok",user:Pt}:{state:"loading"}),[t,r]=ie(()=>{const E=ir();return Ss(E)?"list":or(E)?"me":Wi(E)}),[s,i]=ie(()=>Ss(ir())),[o,c]=ie(null),[l,d]=ie(null),f=Ge(()=>nm(),[]),g=f.slice(0,7),m=Ge(()=>pt(g,-11),[g]),[b,k]=ie(()=>{const E=ao(ir());return E&&E<=g&&E>=m?E:g}),M=E=>{const D=ao(E);D&&D<=g&&D>=m&&k(D)},[A,x]=ie(()=>Pt?Nw():null),[O,B]=ie(()=>{const E=Pt?Mw(Pt.name,ud):null;return E?{[ud]:E}:{}}),[W,X]=ie(!1),[G,S]=ie(null),[v,w]=ie(""),[I,T]=ie(null),[R,_]=ie(()=>Pt&&ir()==="add"?"menu":null),[ce,ue]=ie(""),[Qe,xe]=ie(0),[rt,Lt]=ie(!1),[At,$]=ie(!1),[te,oe]=ie(!!Pt),[ae,_t]=ie(null),[We,ve]=ie(null),[st,it]=ie(!1),[Dt,Yt]=ie(!1),[Gn,Kn]=ie(null),[Ir,Qn]=ie(null),[gi,_i]=ie(!1),[Re,vn]=ie(null),[we,He]=ie(()=>or(ir())),[Yn,Xn]=ie(()=>Xs()),[Ar,yi]=ie(()=>lm()),[Te,Me]=ie({}),[Fe,dt]=ie(null),Sr=E=>{if(E.needLogin){Lt(!0);return}Pt&&!E.needLink&&E.memberId!==Pt.memberId&&(pc(),B({}),x(null),S(null)),E.needLink?e({state:"link",profile:E.profile,candidates:E.candidates,suggest:E.suggest||""}):!E.isAdmin&&(!E.realName||!Tm(E.promptpay))?e({state:"onboard",user:E}):e(D=>D.state==="ok"&&JSON.stringify(D.user)===JSON.stringify(E)?D:{state:"ok",user:E}),E.needLink||Cw(E)},ss=(E,D)=>B(j=>({...j,[E]:{...j[E]||{},...D}})),Se=n.state==="ok"?um(n.user.name,Yn,Ar):null;hm(Se);const Jn=Yn!==null,is=Ms(Se);_e(()=>{is.current!==Se&&(is.current=Se,B(E=>Object.fromEntries(Object.entries(E).filter(([,D])=>D.wallet).map(([D,j])=>[D,{wallet:j.wallet}]))),Me({}))},[Se]),_e(()=>{n.state==="ok"&&Va([g],{nowMonth:g}).then(E=>{Xn({hide:E.hide,super:E.super}),Me(D=>({...D,...E.plans}))}).catch(E=>{E.expired||console.warn("clear-plan:",E.message),Xs()||Xn({hide:!1,super:!1})})},[n.state,Qe]),_e(()=>{Rw().then(E=>{if(!E)return;Sr(E);const D=ir();if(D==="add"){_("menu"),r("home");try{history.replaceState(null,"",location.pathname+"#home")}catch{}}else Ss(D)?(i(Ss(D)),r("list")):or(D)?(He(or(D)),r("me")):D&&(["home","list","bills","wallet","clear","me"].includes(D)||ao(D))&&(M(D),r(Wi(D)))}).catch(E=>{Pt?console.warn("signIn:",E.message):e({state:"error",message:E.message})})},[]),_e(()=>{yw(()=>Lt(!0))},[]),_e(()=>{const E=()=>{const D=location.hash.slice(1),j=Ss(D);j?(i(j),r("list")):or(D)?(He(or(D)),r("me"),$i({force:!0}).then(vn).catch(()=>{})):(M(D),r(Wi(D)))};return addEventListener("hashchange",E),()=>removeEventListener("hashchange",E)},[]),_e(()=>{n.state==="ok"&&Ow().then(x).catch(()=>X(!0))},[n.state,Qe]),_e(()=>{n.state!=="ok"||!["home","list","clear","me"].includes(t)||G||zh().then(S).catch(()=>X(!0))},[n.state,t,G]),_e(()=>{n.state==="ok"&&$w().then(_t).catch(E=>{E.expired||console.warn("loadPlan:",E.message),_t(D=>D||{budget:{total:0,cats:{}},months:{},goals:[]})})},[n.state,Qe]),_e(()=>{n.state!=="ok"||t!=="home"||aT().then(ve).catch(E=>console.warn("loadBillSchedule:",E&&E.message))},[n.state,t,Qe]);const En=G&&n.state==="ok"?G.find(E=>E.id===n.user.memberId||(E.ids||[]).includes(n.user.memberId))||G.find(E=>E.name===n.user.name):null,vi=!!(En&&En.cardAlerts),fa=!!(En&&En.receiptScan);_e(()=>{if(!(n.state!=="ok"||!G||!["home","me","list"].includes(t))){if(!vi){vn({enabled:!1,cards:[]});return}$i({force:!!or(ir())}).then(vn).catch(E=>{E.expired||console.warn("loadCards:",E&&E.message)})}},[n.state,t,Qe,vi,!!G]),_e(()=>{if(!(n.state!=="ok"||!Jn))return xw(g,E=>{E.error?X(!0):ss(g,E)})},[n.state,g,Jn,Se]);const xt=Ge(()=>[...new Set([...At?nd(g,hd):[],b,pt(b,-1)])].filter(E=>E!==g),[g,b,At]);_e(()=>{if(n.state!=="ok")return;const E=[g,...xt.filter(D=>!(O[D]&&O[D].wallet))];$h(E,g).then(D=>Object.entries(D).forEach(([j,Ye])=>ss(j,{wallet:Ye}))).catch(D=>{D.expired||ue(D.message)})},[n.state,g,Qe,xt.filter(E=>!(O[E]&&O[E].wallet)).join("|")]),_e(()=>{n.state!=="ok"||!Jn||xt.forEach(E=>{O[E]&&O[E].transactions||Lw(E).then(D=>ss(E,{transactions:D.transactions,settlements:D.settlements})).catch(()=>X(!0))})},[n.state,Jn,Se,xt,xt.filter(E=>!(O[E]&&O[E].transactions)).join("|")]);const yt=O[g];_e(()=>{if(n.state!=="ok"||!Se)return;const E=[...new Set([g,b])].filter(D=>!Te[D]);E.length&&Va(E,{nowMonth:g}).then(D=>Me(j=>({...j,...D.plans}))).catch(D=>{D.expired||ue(D.message)})},[n.state,Se,b,g,!!Te[b],!!Te[g]]);const bn=yt&&yt.transactions&&yt.settlements?yt.transactions.map(E=>E.id+":"+E.amount).sort().join(",")+"|"+yt.settlements.map(E=>E.id+":"+E.status).sort().join(","):"",Ft=Ms("");_e(()=>{if(!Se||!bn)return;if(!Ft.current){Ft.current=bn;return}if(Ft.current===bn)return;Ft.current=bn;const E=setTimeout(()=>{Va([g],{nowMonth:g,force:!0}).then(D=>Me(j=>({...j,...D.plans}))).catch(()=>{})},1200);return()=>clearTimeout(E)},[Se,bn]);const Zn=E=>Se?Te[E]||[]:null,Rr=!!(Yn&&Yn.super),Xt=Rr?"":g+"-01";_e(()=>{n.state==="ok"&&yt&&yt.transactions&&yt.settlements&&yt.wallet&&Vw(n.user.name,g,yt)},[yt]),_e(()=>{if(n.state!=="ok")return;const D=(window.requestIdleCallback||(j=>setTimeout(j,1500)))(()=>{[ad,od,cd,id].forEach(j=>j().catch(()=>{}))});return()=>{window.cancelIdleCallback?window.cancelIdleCallback(D):clearTimeout(D)}},[n.state]),_e(()=>{if(ce){const E=setTimeout(()=>ue(""),3200);return()=>clearTimeout(E)}},[ce]);const er=E=>O[E]&&O[E].transactions&&O[E].settlements&&O[E].wallet,Ut=n.state==="ok"&&A&&er(g)&&er(b);_e(()=>{Ut&&oe(!0)},[Ut]),_e(()=>{if(te)return;const E=setTimeout(()=>oe(!0),12e3);return()=>clearTimeout(E)},[te]);const os=Ut&&xt.every(er),Q=Ge(()=>{if(!Ut)return null;const E=Object.values(O);return{transactions:E.flatMap(D=>D.transactions||[]),settlements:E.flatMap(D=>D.settlements||[]),wallet:E.flatMap(D=>D.wallet||[])}},[Ut,O]),as=Ge(()=>Q&&A?xT({me:n.user.name,members:A,transactions:Q.transactions}):[],[Q,n,A]),ke=Ge(()=>Q?ed({name:n.user.name,month:b,today:f,members:A,transactions:Q.transactions,settlements:Q.settlements,walletItems:Q.wallet,planLines:Zn(b)}):null,[Q,n,A,b,f,Se,Te]),Ei=Ge(()=>Q&&At&&os?MT({name:n.user.name,months:nd(g,hd),transactions:Q.transactions,settlements:Q.settlements,walletItems:Q.wallet}):null,[Q,At,os,n,g]),wn=Ge(()=>Q&&(!Se||Te[b])?VT({name:n.user.name,month:b,members:A,transactions:Q.transactions,settlements:Q.settlements,planLines:Zn(b)}):null,[Q,n,A,b,Se,Te]),Mt=Ge(()=>Q?NT({name:n.user.name,month:b,walletItems:Q.wallet,transactions:Q.transactions,settlements:Q.settlements}):null,[Q,n,b]),cs=Ge(()=>Q?b===g?ke:ed({name:n.user.name,month:g,today:f,members:A,transactions:Q.transactions,settlements:Q.settlements,walletItems:Q.wallet,planLines:Zn(g)}):null,[Q,ke,b,g,Se,Te]),ls=Ge(()=>ae&&ke?td(ae,ke,f):null,[ae,ke,f]),Jt=!!er(pt(b,-1)),us=Ge(()=>Q?UT({name:n.user.name,month:b,today:f,transactions:Q.transactions,walletItems:Q.wallet,prevReady:Jt,bm:ls}):null,[Q,n,b,f,Jt,ls]),bi=Ge(()=>Q&&Dt?DT({walletItems:Q.wallet,month:b,today:f}):null,[Q,Dt,b,f]),ot=Ge(()=>ae&&cs?td(ae,cs,f):null,[ae,cs,f]),wi=Ge(()=>We&&n.state==="ok"?AT({me:n.user.name,month:g,today:f,group:We.group,personal:We.personal,cards:Re&&Re.enabled?Re.cards:[]}):null,[We,n,g,f,Re]),Zt=(E,D)=>E.then(()=>$i({force:!0})).then(j=>(vn(j),D&&ue(D),j)),Tn=we&&we.kind==="detail"&&Re?Re.cards.find(E=>E.id===we.id):null,vt=we&&we.kind==="slip"&&Re?(Re.slips||[]).find(E=>E.id===we.id):null,hs=Ms("");_e(()=>{if(!(!we||we.kind!=="slip"||!Re||vt)){if(hs.current===we.id){He(null),ue("ไม่พบสลิปนี้ (อาจเลือกบัตรไปแล้ว)");return}hs.current=we.id,$i({force:!0}).then(vn).catch(E=>{He(null),ue(E.message)})}},[we,Re]),_e(()=>{if(we&&we.kind==="detail"&&Re&&!Tn&&(He(null),ue(Re.enabled?"ไม่พบบัตรนี้ (อาจถูกลบไปแล้ว)":"ผู้ดูแลยังไม่ได้เปิดเตือนบัตรเครดิตให้คุณ")),we&&(we.kind==="detail"||we.kind==="slip")&&Re)try{history.replaceState(null,"",location.pathname+"#me")}catch{}},[we,Re]);const kr=Re&&Re.enabled?Re.cards:[],Pr=Ge(()=>Object.fromEntries((G||[]).map(E=>[E.name,E.pictureUrl])),[G]),Bt=(E,D)=>E.then(j=>(_t(j),D&&ue(D),j)),ds=Ge(()=>Q?OT({name:n.user.name,month:b,transactions:Q.transactions,search:v}):null,[Q,n,b,v]),Vt=(E=b)=>{Sl(E),Me(D=>{if(!D[E])return D;const j={...D};return delete j[E],j}),E===g?xe(D=>D+1):B(D=>{const j={...D};return delete j[E],j})},Ti=E=>{sT(E),B(D=>{const j={...D};return E.forEach(Ye=>{Ye!==g&&j[Ye]&&(j[Ye]={...j[Ye],wallet:void 0})}),j}),xe(D=>D+1)},$t=We&&(We.income||[]).find(E=>E.askRaise),Cr=E=>{T({amount:E.amount,desc:E.desc,date:E.date,icon:E.icon,convertId:E.id,month:String(E.date).slice(0,7)}),_("bill")};_e(()=>{if(!s||!Q)return;let E=!0;const D=Q.wallet.find(j=>j.id===s.id);return(D?Promise.resolve(D):iT(s.id)).then(j=>{if(E){if(!j){ue("ไม่พบรายการนี้ (อาจถูกลบหรือเปลี่ยนเป็นบิลหารแล้ว)");return}s.kind==="split"&&j.type!=="income"?Cr(j):s.kind==="choose"&&j.type!=="income"?d(j):(r("list"),c({...j}))}}).catch(j=>{E&&!j.expired&&ue(j.message)}).finally(()=>{if(E){i(null);try{history.replaceState(null,"",location.pathname+"#list")}catch{}}}),()=>{E=!1}},[s,!!Q]);const Dr=()=>{pc(),B({}),Me({}),x(null),X(!1),xe(E=>E+1)},tr=E=>{Dw(E),yi(E)},en=E=>Xn(D=>({...D||{},hide:E}));if(n.state==="loading")return u("div",{class:"center",children:u(Ts,{label:"กำลังเข้าสู่ระบบ"})});if(n.state==="error")return u("div",{class:"center",children:[u(Ts,{}),u("p",{role:"alert",children:n.message}),u("button",{type:"button",class:"btn",onClick:()=>location.reload(),children:"ลองใหม่"})]});if(n.state==="link")return u(Ue,{load:ld,name:"LinkPage",profile:n.profile,candidates:n.candidates,suggest:n.suggest,onDone:Sr,fallback:u("div",{class:"center",children:u(Ts,{})})});if(n.state==="onboard")return u(Ue,{load:ld,name:"OnboardPage",user:n.user,onDone:Sr,fallback:u("div",{class:"center",children:u(Ts,{})})});if(!te&&!W)return u("div",{class:"center",children:u(Ts,{label:"กำลังโหลดข้อมูล"})});const fs=E=>{location.hash=E,r(E),window.scrollTo(0,0)},In=Wi(t),ps=In!=="me";let tn;return ps&&W?tn=u(KT,{onRetry:Dr}):In==="home"?tn=ke?u(dI,{model:ke,series:Ei,month:b,onMonth:k,onAddIncome:()=>_("income"),onIncome:()=>Yt(!0),profiles:G||[],today:f,nowMonth:g,since:m,onNeedYear:()=>$(!0),bm:ls,onBudget:ae?()=>dt({kind:"budget"}):null,bills:wi,me:n.user.name,onBills:()=>it(!0),onCard:E=>He({kind:"detail",id:E}),insight:us,onInsight:()=>_i(!0),ask:$t?u(Ue,{load:()=>N(()=>import("./income-DBur_DxD.js"),[]),name:"RaiseAskCard",tpl:$t,onRaise:()=>Qn($t),onAnswer:E=>Bw($t.id,{answer:E}).then(D=>{ue(D.message),xe(j=>j+1)}).catch(D=>ue(D.message))},$t.id):null}):u(sr,{blocks:5}):In==="list"?tn=ds&&Mt?u(Ue,{load:ad,name:"ListPage",fallback:u(sr,{blocks:3}),pictures:Object.fromEntries((G||[]).map(E=>[E.name,E.pictureUrl])),bills:ds,wallet:Mt,month:b,today:f,search:v,onSearch:w,me:n.user.name,isAdmin:n.user.isAdmin,isSuper:Rr,openFrom:g+"-01",privateMode:!!Se,cards:kr,version:Qe,openEdit:o,onSplit:Cr,members:A||[],onChanged:E=>(Array.isArray(E)&&E.length?E:[b]).forEach(D=>Vt(D)),onError:ue,onInfo:ue}):u(sr,{blocks:3}):In==="clear"?tn=wn&&G?u(Ue,{load:od,name:"ClearPage",fallback:u(sr,{blocks:2}),model:wn,profiles:G,month:b,back:Mt?{receivedSat:Mt.receivedBackSat,paidSat:Mt.paidBackSat}:null,onChanged:()=>Vt(),isAdmin:n.user.isAdmin,privateMode:!!Se,adminName:n.user.name,onError:ue,onInfo:ue}):u(sr,{blocks:2}):tn=G?u(Ue,{load:cd,name:"MePage",fallback:u(sr,{blocks:2}),auth:n,profiles:G,onSaved:()=>S(null),onRefresh:Dr,onMembers:()=>{zh().then(S).catch(()=>S(null)),xe(E=>E+1)},onToast:ue,transactions:Q?Q.transactions:[],onDataChanged:E=>Vt(E),bm:ot,onBudget:()=>dt({kind:"budget"}),onGoalAdd:()=>dt({kind:"goal"}),onGoalMove:(E,D)=>dt({kind:"move",goal:E,dir:D}),onGoalEdit:E=>dt({kind:"goal",goal:E}),onGoalShared:E=>dt({kind:"shared",goal:E}),cards:Re,privacy:Yn,seeAll:Ar,onSeeAll:tr,onPrivacy:en,onCardSlip:E=>He({kind:"slip",id:E.id}),onCardAdd:()=>He({kind:"add"}),onCardOpen:E=>He({kind:"detail",id:E.id})}):u(sr,{blocks:2}),u(K,{children:[rt&&u("div",{class:"login-banner",role:"alert",children:[u("span",{children:["เซสชัน LINE หมดอายุ ยังดูข้อมูลที่จำไว้ได้ แต่ข้อมูลกระเป๋าและการบันทึกต้องเข้าสู่ระบบใหม่",Bh()&&u("small",{class:"diag",children:Bh()})]}),u("button",{type:"button",class:"btn sm",onClick:vw,children:"เข้าสู่ระบบใหม่"})]}),u(QT,{tab:In,onTab:fs,userName:n.user.name,userPicture:n.user.pictureUrl,onAdd:()=>_("menu"),tools:ps&&u(jT,{month:b,onChange:k,min:m,max:g}),children:u($T,{page:In,children:tn})}),R&&u(Ue,{load:id,name:"AddSheet",initial:R==="income"?"income":R==="bill"?"bill":null,prefill:I,convertWallet:qh,today:f,members:A||[],me:n.user.name,suggested:as,save:pm,saveBill:Wh,openFrom:Xt,cards:kr,canScan:fa,readReceipt:rT,loadMonths:E=>$h(E,g),onClose:()=>{_(null),T(null)},onSaved:(E,D=[],j=[])=>{ue(E),D.forEach(Ye=>Vt(Ye)),j.length?Ti(j):xe(Ye=>Ye+1)}}),l&&u(Ue,{load:()=>N(()=>import("./editbill-dxJ4uJdU.js"),__vite__mapDeps([8,3,1])),name:"ChooseSheet",item:l,members:A||[],me:n.user.name,suggested:as,today:f,saveBill:Wh,removeWallet:qh,onClose:()=>d(null),onConfirmed:()=>Vt(String(l.date).slice(0,7)),onDone:(E,D=[])=>{ue(E),D.forEach(j=>Vt(j)),xe(j=>j+1)},onMoreSplit:E=>{d(null),Cr(E)}}),we&&(we.kind==="add"||we.kind==="edit")&&u(Ue,{load:xa,name:"CardEditSheet",card:we.card||null,slip:we.slip||null,onClose:()=>He(null),onSave:E=>Zt(Yw(E),E.id?"แก้บัตรแล้ว":"เพิ่มบัตรแล้ว"),onDelete:E=>Zt(Xw(E),"ลบบัตรแล้ว")}),vt&&u(Ue,{load:xa,name:"CardSlipSheet",slip:vt,cards:kr,onClose:()=>He(null),onNew:()=>He({kind:"add",slip:vt}),onPick:E=>Zt(Zw(vt.id,E).then(()=>He(E?{kind:"detail",id:E}:null)),E?"ลงยอดบัตรแล้ว":"ไม่นับเป็นการจ่ายบัตร")}),Tn&&u(Ue,{load:xa,name:"CardDetailSheet",card:Tn,onDiff:(E,D)=>Zt(D?eT(E):tT(E),D?"จดส่วนต่างแล้ว":"ไม่จดส่วนต่างรอบนี้").then(()=>{D&&Vt(E.last.end.slice(0,7))}).catch(j=>ue(j.message)),onClose:()=>He(null),onEdit:E=>He({kind:"edit",card:E}),onPaid:(E,D,j)=>Zt(Jw(E,D,j),D?"จ่ายแล้ว ไม่เตือนรอบนี้อีก":"ยกเลิก จ่ายแล้ว").catch(Ye=>ue(Ye.message))}),bi&&u(Ue,{load:()=>N(()=>import("./income-DBur_DxD.js"),[]),name:"IncomeSheet",inc:bi,suggestSat:b===g&&ot&&ae?ot.suggestSat:null,savingSat:ot?ot.saving.planSat:0,budgetSat:ot?ot.status.budgetSat:0,onUseBudget:E=>{const D=ae.budget&&Number(ae.budget.total)>0,j=ae.months&&ae.months[g]||ae.budget||{};Bt(jh(D?{scope:"month",month:g,total:E,cats:j.cats||{}}:{scope:"default",total:E,cats:j.cats||{}}),D?"ตั้งงบเดือนนี้แล้ว":"ตั้งงบแล้ว ใช้ทุกเดือน แก้ได้ที่ชิป งบ").catch(Ye=>ue(Ye.message))},onSaveGoal:ae?()=>{const E=ot&&ot.goals.find(D=>!D.shared&&!D.s.done);Yt(!1),dt(E?{kind:"move",goal:E,dir:"in"}:{kind:"goal"})}:null,onEdit:E=>Kn(E),onAdd:()=>{Yt(!1),_("income")},onClose:()=>Yt(!1)}),Gn&&u(Ue,{load:()=>N(()=>import("./editbill-dxJ4uJdU.js"),__vite__mapDeps([8,3,1])),name:"EditWalletSheet",item:Gn,onClose:()=>Kn(null),onSaved:()=>Vt(String(Gn.date).slice(0,7)),onRaise:E=>{Kn(null),Qn(We&&(We.income||[]).find(D=>D.id===E.tplId)||{id:E.tplId,amount:E.amount})}}),Ir&&u(Ue,{load:()=>N(()=>import("./income-DBur_DxD.js"),[]),name:"RaiseSheet",tpl:Ir,nowMonth:g,onClose:()=>Qn(null),onSaved:(E,D)=>{ue(E),Ti(D)}}),gi&&us&&u(Ue,{load:pI,name:"InsightSheet",ins:us,month:b,onMonth:k,since:m,nowMonth:g,onClose:()=>_i(!1)}),st&&We&&u(Ue,{load:fI,name:"BillCalendarSheet",data:{...We,cards:Re&&Re.enabled?Re.cards:[]},pictures:Object.fromEntries((G||[]).map(E=>[E.name,E.pictureUrl])),me:n.user.name,today:f,onClose:()=>it(!1)}),Fe&&Fe.kind==="budget"&&u(Ue,{load:qi,name:"BudgetSheet",plan:ae,nowMonth:g,suggestSat:ot?ot.suggestSat:0,onClose:()=>dt(null),onSave:E=>Bt(jh(E),E.clear?"กลับไปใช้งบปกติแล้ว":"บันทึกงบแล้ว")}),Fe&&Fe.kind==="move"&&u(Ue,{load:qi,name:"GoalMoveSheet",goal:Fe.goal,dir:Fe.dir,month:g,onClose:()=>dt(null),onMove:(E,D,j)=>Bt((Fe.goal.shared?Hw:zw)(E,D,j),j==="out"?"ถอนออกจากเป้าแล้ว":"เก็บเข้าเป้าแล้ว")}),Fe&&Fe.kind==="goal"&&u(Ue,{load:qi,name:"GoalEditSheet",goal:Fe.goal||null,nowMonth:g,members:A||[],me:n.user.name,pictures:Pr,onClose:()=>dt(null),onSave:E=>Bt(E.shared?Ww(E):jw(E),E.id?"แก้เป้าแล้ว":E.shared?"สร้างเป้าแล้ว เพื่อนจะเห็นในแท็บ ฉัน":"เพิ่มเป้าแล้ว"),onDelete:E=>Bt(Fe.goal&&Fe.goal.shared?Gw(E):qw(E),"ลบเป้าแล้ว")}),Fe&&Fe.kind==="shared"&&u(Ue,{load:qi,name:"SharedGoalSheet",goal:Fe.goal,month:g,me:n.user.name,pictures:Pr,onClose:()=>dt(null),onEdit:E=>dt({kind:"goal",goal:E}),onLeave:E=>Bt(Kw(E),"ออกจากเป้าแล้ว")}),ce&&u("div",{class:"toast",role:"status",children:ce})]})}ng(u(gI,{}),document.getElementById("app"));export{eA as $,kl as A,uA as B,oA as C,gA as D,DI as E,II as F,Qt as G,mg as H,J as I,YI as J,qT as K,Ue as L,qh as M,MI as N,XI as O,WT as P,oT as Q,Uw as R,Rm as S,Ge as T,xI as U,SI as V,yA as W,iA as X,PI as Y,GI as Z,N as _,vg as a,HI as a0,JI as a1,NI as a2,OI as a3,VI as a4,vu as a5,EI as a6,pt as a7,Rd as a8,tA as a9,Ms as aA,mA as aB,QI as aC,BI as aD,CI as aE,jI as aF,$I as aG,kI as aH,RI as aI,bI as aJ,wI as aK,nA as aa,gc as ab,mT as ac,vc as ad,AT as ae,Rl as af,kT as ag,Na as ah,ST as ai,jT as aj,FI as ak,dA as al,aA as am,UI as an,TI as ao,LI as ap,AI as aq,fA as ar,Zs as as,rA as at,sA as au,vT as av,_c as aw,_m as ax,Bw as ay,Y as az,lg as b,ne as c,ie as d,Em as e,K as f,pA as g,_e as h,ym as i,hA as j,IT as k,Am as l,nm as m,Sm as n,yc as o,_A as p,WI as q,nd as r,qI as s,KI as t,u,Tm as v,zI as w,lA as x,cA as y,ZI as z};
