const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/add-HKkBtYjR.js","assets/payfrom-Bv6VRRL0.js","assets/itemsplit-CjZ_oXEj.js","assets/income-D-BxDrK7.js","assets/ListPage-B-09Qwx1.js","assets/MePage-By9vfouv.js","assets/plan-CpT6pajD.js","assets/cards-DCpYiMVP.js","assets/editbill-D1U3C6zq.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const qm="modulepreload",Wm=function(n){return"/app/"+n},ou={},V=function(e,t,r){let s=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");s=Promise.allSettled(t.map(l=>{if(l=Wm(l),l in ou)return;ou[l]=!0;const d=l.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${f}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":qm,d||(g.as="script"),g.crossOrigin="",g.href=l,c&&g.setAttribute("nonce",c),document.head.appendChild(g),d)return new Promise((m,v)=>{g.addEventListener("load",m),g.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(o){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=o,window.dispatchEvent(c),!c.defaultPrevented)throw o}return s.then(o=>{for(const c of o||[])c.status==="rejected"&&i(c.reason);return e().catch(i)})};var Ro,we,fd,Sn,au,pd,md,fa,xi,Ps,gd,mc,Da,Ma,Zi={},eo=[],Hm=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,ko=Array.isArray;function Zt(n,e){for(var t in e)n[t]=e[t];return n}function gc(n){n&&n.parentNode&&n.parentNode.removeChild(n)}function Gm(n,e,t){var r,s,i,o={};for(i in e)i=="key"?r=e[i]:i=="ref"?s=e[i]:o[i]=e[i];if(arguments.length>2&&(o.children=arguments.length>3?Ro.call(arguments,2):t),typeof n=="function"&&n.defaultProps!=null)for(i in n.defaultProps)o[i]===void 0&&(o[i]=n.defaultProps[i]);return Fi(n,o,r,s,null)}function Fi(n,e,t,r,s){var i={type:n,props:e,key:t,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:s??++fd,__i:-1,__u:0};return s==null&&we.vnode!=null&&we.vnode(i),i}function K(n){return n.children}function Ui(n,e){this.props=n,this.context=e}function ir(n,e){if(e==null)return n.__?ir(n.__,n.__i+1):null;for(var t;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null)return t.__e;return typeof n.type=="function"?ir(n):null}function Km(n){if(n.__P&&n.__d){var e=n.__v,t=e.__e,r=[],s=[],i=Zt({},e);i.__v=e.__v+1,we.vnode&&we.vnode(i),_c(n.__P,i,e,n.__n,n.__P.namespaceURI,32&e.__u?[t]:null,r,t??ir(e),!!(32&e.__u),s),i.__v=e.__v,i.__.__k[i.__i]=i,bd(r,i,s),e.__e=e.__=null,i.__e!=t&&_d(i)}}function _d(n){if((n=n.__)!=null&&n.__c!=null)return n.__e=n.__c.base=null,n.__k.some(function(e){if(e!=null&&e.__e!=null)return n.__e=n.__c.base=e.__e}),_d(n)}function cu(n){(!n.__d&&(n.__d=!0)&&Sn.push(n)&&!to.__r++||au!=we.debounceRendering)&&((au=we.debounceRendering)||pd)(to)}function to(){try{for(var n,e=1;Sn.length;)Sn.length>e&&Sn.sort(md),n=Sn.shift(),e=Sn.length,Km(n)}finally{Sn.length=to.__r=0}}function yd(n,e,t,r,s,i,o,c,l,d,f){var g,m,v,R,D,A,x=r&&r.__k||eo,N=e.length;for(l=Qm(t,e,x,l,N),g=0;g<N;g++)(v=t.__k[g])!=null&&(m=v.__i!=-1&&x[v.__i]||Zi,v.__i=g,A=_c(n,v,m,s,i,o,c,l,d,f),R=v.__e,v.ref&&m.ref!=v.ref&&(m.ref&&yc(m.ref,null,v),f.push(v.ref,v.__c||R,v)),D==null&&R!=null&&(D=R),4&v.__u?(l=vd(v,l,n),m.__e&&(m.__e=null)):typeof v.type=="function"&&A!==void 0?l=A:R&&(l=R.nextSibling),v.__u&=-7);return t.__e=D,l}function Qm(n,e,t,r,s){var i,o,c,l,d,f=t.length,g=f,m=0;for(n.__k=new Array(s),i=0;i<s;i++)(o=e[i])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o=="string"||typeof o=="number"||typeof o=="bigint"||o.constructor==String?o=n.__k[i]=Fi(null,o,null,null,null):ko(o)?o=n.__k[i]=Fi(K,{children:o},null,null,null):o.constructor===void 0&&o.__b>0?o=n.__k[i]=Fi(o.type,o.props,o.key,o.ref?o.ref:null,o.__v):n.__k[i]=o,l=i+m,o.__=n,o.__b=n.__b+1,c=null,(d=o.__i=Ym(o,t,l,g))!=-1&&(g--,(c=t[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(s>f?m--:s<f&&m++),typeof o.type!="function"&&(o.__u|=4)):d!=l&&(d==l-1?m--:d==l+1?m++:(d>l?m--:m++,o.__u|=4))):n.__k[i]=null;if(g)for(i=0;i<f;i++)(c=t[i])!=null&&!(2&c.__u)&&(c.__e==r&&(r=ir(c)),Td(c,c));return r}function vd(n,e,t){var r,s;if(typeof n.type=="function"){for(r=n.__k,s=0;r&&s<r.length;s++)r[s]&&(r[s].__=n,e=vd(r[s],e,t));return e}n.__e!=e&&(e&&n.type&&!e.parentNode&&(e=ir(n)),e=t.insertBefore(n.__e,e||null));do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function Ym(n,e,t,r){var s,i,o,c=n.key,l=n.type,d=e[t],f=d!=null&&(2&d.__u)==0;if(d===null&&c==null||f&&c==d.key&&l==d.type)return t;if(r>(f?1:0)){for(s=t-1,i=t+1;s>=0||i<e.length;)if((d=e[o=s>=0?s--:i++])!=null&&!(2&d.__u)&&c==d.key&&l==d.type)return o}return-1}function lu(n,e,t){e[0]=="-"?n.setProperty(e,t??""):n[e]=t==null?"":typeof t!="number"||Hm.test(e)?t:t+"px"}function Ri(n,e,t,r,s){var i,o;e:if(e=="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof r=="string"&&(n.style.cssText=r=""),r)for(e in r)t&&e in t||lu(n.style,e,"");if(t)for(e in t)r&&t[e]==r[e]||lu(n.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")i=e!=(e=e.replace(gd,"$1")),o=e.toLowerCase(),e=o in n||e=="onFocusOut"||e=="onFocusIn"?o.slice(2):e.slice(2),n.l||(n.l={}),n.l[e+i]=t,t?r?t[Ps]=r[Ps]:(t[Ps]=mc,n.addEventListener(e,i?Ma:Da,i)):n.removeEventListener(e,i?Ma:Da,i);else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in n)try{n[e]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&e[4]!="-"?n.removeAttribute(e):n.setAttribute(e,e=="popover"&&t==1?"":t))}}function uu(n){return function(e){if(this.l){var t=this.l[e.type+n];if(e[xi]==null)e[xi]=mc++;else if(e[xi]<t[Ps])return;return t(we.event?we.event(e):e)}}}function _c(n,e,t,r,s,i,o,c,l,d){var f,g,m,v,R,D,A,x,N,B,G,te,H,S,E,b,I=e.type;if(e.constructor!==void 0)return null;128&t.__u&&(l=!!(32&t.__u),i=[c=e.__e=t.__e]),(f=we.__b)&&f(e);e:if(typeof I=="function"){g=o.length;try{if(N=e.props,B=I.prototype&&I.prototype.render,G=(f=I.contextType)&&r[f.__c],te=f?G?G.props.value:f.__:r,t.__c?x=(m=e.__c=t.__c).__=m.__E:(B?e.__c=m=new I(N,te):(e.__c=m=new Ui(N,te),m.constructor=I,m.render=Jm),G&&G.sub(m),m.state||(m.state={}),m.__n=r,v=m.__d=!0,m.__h=[],m._sb=[]),B&&m.__s==null&&(m.__s=m.state),B&&I.getDerivedStateFromProps!=null&&(m.__s==m.state&&(m.__s=Zt({},m.__s)),Zt(m.__s,I.getDerivedStateFromProps(N,m.__s))),R=m.props,D=m.state,m.__v=e,v)B&&I.getDerivedStateFromProps==null&&m.componentWillMount!=null&&m.componentWillMount(),B&&m.componentDidMount!=null&&m.__h.push(m.componentDidMount);else{if(B&&I.getDerivedStateFromProps==null&&N!==R&&m.componentWillReceiveProps!=null&&m.componentWillReceiveProps(N,te),e.__v==t.__v||!m.__e&&m.shouldComponentUpdate!=null&&m.shouldComponentUpdate(N,m.__s,te)===!1){e.__v!=t.__v&&(m.props=N,m.state=m.__s,m.__d=!1),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(w){w&&(w.__=e)}),eo.push.apply(m.__h,m._sb),m._sb=[],m.__h.length&&o.push(m),c=ir(t);break e}m.componentWillUpdate!=null&&m.componentWillUpdate(N,m.__s,te),B&&m.componentDidUpdate!=null&&m.__h.push(function(){m.componentDidUpdate(R,D,A)})}if(m.context=te,m.props=N,m.__P=n,m.__e=!1,H=we.__r,S=0,B)m.state=m.__s,m.__d=!1,H&&H(e),f=m.render(m.props,m.state,m.context),eo.push.apply(m.__h,m._sb),m._sb=[];else do m.__d=!1,H&&H(e),f=m.render(m.props,m.state,m.context),m.state=m.__s;while(m.__d&&++S<25);m.state=m.__s,m.getChildContext!=null&&(r=Zt(Zt({},r),m.getChildContext())),B&&!v&&m.getSnapshotBeforeUpdate!=null&&(A=m.getSnapshotBeforeUpdate(R,D)),E=f!=null&&f.type===K&&f.key==null?wd(f.props.children):f,c=yd(n,ko(E)?E:[E],e,t,r,s,i,o,c,l,d),m.base=e.__e,e.__u&=-161,m.__h.length&&o.push(m),x&&(m.__E=m.__=null)}catch(w){if(o.length=g,e.__v=null,l||i!=null){if(w.then){for(e.__u|=l?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),e.__e=c}else if(i!=null)for(b=i.length;b--;)gc(i[b])}else e.__e=t.__e;e.__k==null&&(e.__k=t.__k||[]),w.then||Ed(e),we.__e(w,e,t)}}else i==null&&e.__v==t.__v?(e.__k=t.__k,e.__e=t.__e):c=e.__e=Xm(t.__e,e,t,r,s,i,o,l,d);return(f=we.diffed)&&f(e),128&e.__u?void 0:c}function Ed(n){n&&(n.__c&&(n.__c.__e=!0),n.__k&&n.__k.some(Ed))}function bd(n,e,t){for(var r=0;r<t.length;r++)yc(t[r],t[++r],t[++r]);we.__c&&we.__c(e,n),n.some(function(s){try{n=s.__h,s.__h=[],n.some(function(i){i.call(s)})}catch(i){we.__e(i,s.__v)}})}function wd(n){return typeof n!="object"||n==null||n.__b>0?n:ko(n)?n.map(wd):n.constructor!==void 0?null:Zt({},n)}function Xm(n,e,t,r,s,i,o,c,l){var d,f,g,m,v,R,D,A=t.props||Zi,x=e.props,N=e.type;if(N=="svg"?s="http://www.w3.org/2000/svg":N=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((v=i[d])&&"setAttribute"in v==!!N&&(N?v.localName==N:v.nodeType==3)){n=v,i[d]=null;break}}if(n==null){if(N==null)return document.createTextNode(x);n=document.createElementNS(s,N,x.is&&x),c&&(we.__m&&we.__m(e,i),c=!1),i=null}if(N==null)A===x||c&&n.data==x||(n.data=x);else{if(i=N=="textarea"&&x.defaultValue!=null?null:i&&Ro.call(n.childNodes),!c&&i!=null)for(A={},d=0;d<n.attributes.length;d++)A[(v=n.attributes[d]).name]=v.value;for(d in A)v=A[d],d=="dangerouslySetInnerHTML"?g=v:d=="children"||d in x||d=="value"&&"defaultValue"in x||d=="checked"&&"defaultChecked"in x||Ri(n,d,null,v,s);for(d in x)v=x[d],d=="children"?m=v:d=="dangerouslySetInnerHTML"?f=v:d=="value"?R=v:d=="checked"?D=v:c&&typeof v!="function"||A[d]===v||Ri(n,d,v,A[d],s);if(f)c||g&&(f.__html==g.__html||f.__html==n.innerHTML)||(n.innerHTML=f.__html),e.__k=[];else if(g&&(n.innerHTML=""),yd(e.type=="template"?n.content:n,ko(m)?m:[m],e,t,r,N=="foreignObject"?"http://www.w3.org/1999/xhtml":s,i,o,i?i[0]:t.__k&&ir(t,0),c,l),i!=null)for(d=i.length;d--;)gc(i[d]);c&&N!="textarea"||(d="value",N=="progress"&&R==null?n.removeAttribute("value"):R!=null&&(R!==n[d]||N=="progress"&&!R||N=="option"&&R!=A[d])&&Ri(n,d,R,A[d],s),d="checked",D!=null&&D!=n[d]&&Ri(n,d,D,A[d],s))}return n}function yc(n,e,t){try{if(typeof n=="function"){var r=typeof n.__u=="function";r&&n.__u(),r&&e==null||(n.__u=n(e))}else n.current=e}catch(s){we.__e(s,t)}}function Td(n,e,t){var r,s;if(we.unmount&&we.unmount(n),(r=n.ref)&&(r.current&&r.current!=n.__e||yc(r,null,e)),(r=n.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(i){we.__e(i,e)}r.base=r.__P=r.__n=null}if(r=n.__k)for(s=0;s<r.length;s++)r[s]&&Td(r[s],e,t||typeof n.type!="function");t||gc(n.__e),n.__c=n.__=n.__e=void 0}function Jm(n,e,t){return this.constructor(n,t)}function Zm(n,e,t){var r,s,i,o;e==document&&(e=document.documentElement),we.__&&we.__(n,e),s=(r=!1)?null:e.__k,i=[],o=[],_c(e,n=e.__k=Gm(K,null,[n]),s||Zi,Zi,e.namespaceURI,s?null:e.firstChild?Ro.call(e.childNodes):null,i,s?s.__e:e.firstChild,r,o),bd(i,n,o),n.props.children=null}Ro=eo.slice,we={__e:function(n,e,t,r){for(var s,i,o;e=e.__;)if((s=e.__c)&&!s.__)try{if((i=s.constructor)&&i.getDerivedStateFromError!=null&&(s.setState(i.getDerivedStateFromError(n)),o=s.__d),s.componentDidCatch!=null&&(s.componentDidCatch(n,r||{}),o=s.__d),o)return s.__E=s}catch(c){n=c}throw n}},fd=0,Ui.prototype.setState=function(n,e){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=Zt({},this.state),typeof n=="function"&&(n=n(Zt({},t),this.props)),n&&Zt(t,n),n!=null&&this.__v&&(e&&this._sb.push(e),cu(this))},Ui.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),cu(this))},Ui.prototype.render=K,Sn=[],pd=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,md=function(n,e){return n.__v.__b-e.__v.__b},to.__r=0,fa=Math.random().toString(8),xi="__d"+fa,Ps="__a"+fa,gd=/(PointerCapture)$|Capture$/i,mc=0,Da=uu(!1),Ma=uu(!0);var eg=0;function u(n,e,t,r,s,i){e||(e={});var o,c,l=e;if("ref"in l)for(c in l={},e)c=="ref"?o=e[c]:l[c]=e[c];var d={type:n,props:l,key:t,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--eg,__i:-1,__u:0,__source:s,__self:i};if(typeof n=="function"&&(o=n.defaultProps))for(c in o)l[c]===void 0&&(l[c]=o[c]);return we.vnode&&we.vnode(d),d}var Os,Ve,pa,hu,no=0,Id=[],Le=we,du=Le.__b,fu=Le.__r,pu=Le.diffed,mu=Le.__c,gu=Le.unmount,_u=Le.__;function vc(n,e){Le.__h&&Le.__h(Ve,n,no||e),no=0;var t=Ve.__H||(Ve.__H={__:[],__h:[]});return n>=t.__.length&&t.__.push({}),t.__[n]}function se(n){return no=1,tg(Sd,n)}function tg(n,e,t){var r=vc(Os++,2);if(r.t=n,!r.__c&&(r.__=[Sd(void 0,e),function(c){var l=r.__N?r.__N[0]:r.__[0],d=r.t(l,c);l!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=Ve,!Ve.__f)){var s=function(c,l,d){if(!r.__c.__H)return!0;var f=!1,g=r.__c.props!==c;if(r.__c.__H.__.some(function(v){if(v.__N){f=!0;var R=v.__[0];v.__=v.__N,v.__N=void 0,R!==v.__[0]&&(g=!0)}}),i){var m=i.call(this,c,l,d);return f?m||g:m}return!f||g};Ve.__f=!0;var i=Ve.shouldComponentUpdate,o=Ve.componentWillUpdate;Ve.componentWillUpdate=function(c,l,d){if(this.__e){var f=i;i=void 0,s(c,l,d),i=f}o&&o.call(this,c,l,d)},Ve.shouldComponentUpdate=s}return r.__N||r.__}function Ee(n,e){var t=vc(Os++,3);!Le.__s&&Ad(t.__H,e)&&(t.__=n,t.u=e,Ve.__H.__h.push(t))}function ro(n){return no=5,je(function(){return{current:n}},[])}function je(n,e){var t=vc(Os++,7);return Ad(t.__H,e)&&(t.__=n(),t.__H=e,t.__h=n),t.__}function ng(){for(var n;n=Id.shift();){var e=n.__H;if(n.__P&&e)try{e.__h.some(Bi),e.__h.some(Va),e.__h=[]}catch(t){e.__h=[],Le.__e(t,n.__v)}}}Le.__b=function(n){Ve=null,du&&du(n)},Le.__=function(n,e){n&&e.__k&&e.__k.__m&&(n.__m=e.__k.__m),_u&&_u(n,e)},Le.__r=function(n){fu&&fu(n),Os=0;var e=(Ve=n.__c).__H;e&&(pa===Ve?(e.__h=[],Ve.__h=[],e.__.some(function(t){t.__N&&(t.__=t.__N),t.u=t.__N=void 0})):(e.__h.some(Bi),e.__h.some(Va),e.__h=[],Os=0)),pa=Ve},Le.diffed=function(n){pu&&pu(n);var e=n.__c;e&&e.__H&&(e.__H.__h.length&&(Id.push(e)!==1&&hu===Le.requestAnimationFrame||((hu=Le.requestAnimationFrame)||rg)(ng)),e.__H.__.some(function(t){t.u&&(t.__H=t.u,t.u=void 0)})),pa=Ve=null},Le.__c=function(n,e){e.some(function(t){try{t.__h.some(Bi),t.__h=t.__h.filter(function(r){return!r.__||Va(r)})}catch(r){e.some(function(s){s.__h&&(s.__h=[])}),e=[],Le.__e(r,t.__v)}}),mu&&mu(n,e)},Le.unmount=function(n){gu&&gu(n);var e,t=n.__c;t&&t.__H&&(t.__H.__.some(function(r){try{Bi(r)}catch(s){e=s}}),t.__H=void 0,e&&Le.__e(e,t.__v))};var yu=typeof requestAnimationFrame=="function";function rg(n){var e,t=function(){clearTimeout(r),yu&&cancelAnimationFrame(e),setTimeout(n)},r=setTimeout(t,35);yu&&(e=requestAnimationFrame(t))}function Bi(n){var e=Ve,t=n.__c;typeof t=="function"&&(n.__c=void 0,t()),Ve=e}function Va(n){var e=Ve;n.__c=n.__(),Ve=e}function Ad(n,e){return!n||n.length!==e.length||e.some(function(t,r){return t!==n[r]})}function Sd(n,e){return typeof e=="function"?e(n):e}const Rd={netflix:"E50914",spotify:"1DB954",youtube:"FF0000",grab:"00B14F",shopee:"EE4D2D",line:"00C300",starbucks:"006241",mcdonalds:"FBC817",kfc:"F40027",apple:"000000",applemusic:"FA243C",google:"4285F4",googlecloud:"4285F4",openai:"412991",anthropic:"191919",shell:"FFD500",foodpanda:"D70F64",airbnb:"FF5A5F",icloud:"3693F3",amazon:"FF9900",hbo:"000000",tiktok:"000000",instagram:"E4405F",facebook:"0866FF",whatsapp:"25D366",telegram:"26A5E4",discord:"5865F2",twitch:"9146FF",steam:"000000",playstation:"003791",nintendoswitch:"E60012",roblox:"000000",uber:"000000",airasia:"FF0000",expedia:"191E3B",tripadvisor:"34E0A1",ikea:"0058A3",uniqlo:"FF0000",handm:"E50010",zara:"000000",nike:"111111",adidas:"000000",samsung:"1428A0",adobe:"FF0000",dropbox:"0061FF",github:"181717",canva:"00C4CC",notion:"000000",figma:"F24E1E",zoom:"0B5CFF",slack:"4A154B",paypal:"003087",aliexpress:"FF4747",googledrive:"4285F4",googleplay:"414141",soundcloud:"FF5500",tidal:"000000",linkedin:"0A66C2",patreon:"000000",youtubemusic:"FF0000",toyota:"EB0A1E",honda:"E40521",mazda:"101010",nissan:"C3002F",mitsubishi:"E60012",bmw:"0066B1",mercedes:"242424",tesla:"CC0000",suzuki:"E30613",burgerking:"D62300",tripdotcom:"287DFA",epicgames:"313131",duolingo:"58CC02",udemy:"A435F0",coursera:"0056D2",visa:"1A1F71",mastercard:"EB001B",americanexpress:"2E77BC",wise:"9FE870",ubereats:"06C167",perplexity:"1FB8CD",googlegemini:"8E75B2",xiaomi:"FF6900",huawei:"FF0000",oppo:"2D683D",applepay:"000000",googlepay:"4285F4",x:"000000",pinterest:"BD081C",snapchat:"FFFC00",messenger:"00B2FF",nordvpn:"4687FF",expressvpn:"DA3940",primevideo:"1F2E3E",hotelsdotcom:"EF3346",boots:"05054B",jcb:"0B4EA2"},sg=n=>{const e=parseInt(n.slice(1),16);return .299*(e>>16&255)+.587*(e>>8&255)+.114*(e&255)>170},Ec=n=>sg(n)?"#111111":"#ffffff",F=(n,e,t,r={})=>{const s=r.bg||"#"+Rd[t];return{key:n,re:e,si:t,bg:s,fg:r.fg||Ec(s),...r}},Es=(n,e,t)=>F(n,e,t,{bg:"#ffffff",fg:"#"+Rd[t],ring:!0}),Re=(n,e,t,r={})=>({key:n,re:e,bg:t,fg:r.fg||Ec(t),...r}),He=(n,e,t,r,s={})=>({key:n,re:e,text:t,bg:r,fg:s.fg||Ec(r),...s}),ig=[He("aia",/\baia\b|เอไอเอ/,"AIA","#d31145"),He("axa",/\baxa\b|แอกซ่า/,"AXA","#00008f"),He("fwd",/\bfwd\b|เอฟดับบลิวดี/,"FWD","#183028",{fg:"#ee7623"}),He("allianz",/allianz|อลิอันซ์/,"Allianz","#003781"),He("prudential",/prudential|พรูเด็นเชียล/,"PRU","#ed1b2e"),He("muangthailife",/muang ?thai ?life|เมืองไทยประกันชีวิต/,"MTL","#388fca"),He("thailife",/thai ?life|ไทยประกันชีวิต/,"TLI","#007ac1"),He("bangkoklife",/bangkok ?life|กรุงเทพประกันชีวิต/,"BLA","#003394"),He("generali",/generali|เจนเนอราลี่/,"Generali","#c1210d"),He("manulife",/manulife|แมนูไลฟ์/,"Manulife","#00a758"),He("dhipaya",/dhipaya|ทิพยประกัน/,"ทิพย","#ec2227"),He("viriyah",/viriyah|วิริยะ/,"วิริยะ","#0134a2",{fg:"#fcaf17"}),He("msig",/\bmsig\b/,"MSIG","#e11f27"),He("bki",/bangkok ?insurance|กรุงเทพประกันภัย|\bbki\b/,"BKI","#05048c"),He("roojai",/roojai|รู้ใจ/,"รู้ใจ","#003b71",{fg:"#ff5011"}),He("chubb",/chubb|ชับบ์/,"CHUBB","#000000"),He("sompo",/sompo|ซมโปะ/,"SOMPO","#e10032"),Re("coway",/coway|โคเวย์/,"#00a8e1",{icon:"water"}),Re("foodland",/foodland|ฟู้ดแลนด์/,"#fc0001",{icon:"bag"}),Re("tops",/\btops\b|ท็อปส์/,"#ff3d1c",{icon:"bag"}),Re("central",/central|เซ็นทรัล/,"#f50a3c",{icon:"bag"}),Re("mk",/\bmk\b|เอ็มเค/,"#ec1c24",{icon:"food"}),Re("swensens",/swensen|สเวนเซ่น/,"#e10e18",{icon:"cake"}),Re("watsons",/watsons|วัตสัน/,"#009aa9",{icon:"beauty"}),Re("powerbuy",/power ?buy|เพาเวอร์บาย/,"#5f3281",{icon:"laptop"}),Re("bts",/\bbts\b|บีทีเอส/,"#c81518",{icon:"train"}),Re("mrt",/\bmrt\b|เอ็มอาร์ที/,"#045091",{icon:"train"}),Re("bangchak",/bangchak|บางจาก/,"#37b34a",{icon:"fuel"}),F("applepay",/apple ?pay/,"applepay"),F("googlepay",/google ?pay|g ?pay/,"googlepay",{bg:"#ffffff",fg:"#4285f4",ring:!0}),F("gemini",/gemini|เจมิไน/,"googlegemini"),F("primevideo",/prime ?video/,"primevideo"),F("ubereats",/uber ?eats/,"ubereats"),F("burgerking",/burger ?king|เบอร์เกอร์ ?คิง/,"burgerking"),F("tripdotcom",/trip\.com|ทริปดอทคอม/,"tripdotcom"),F("hotelsdotcom",/hotels\.com/,"hotelsdotcom"),F("epicgames",/epic ?games/,"epicgames"),F("duolingo",/duolingo/,"duolingo"),F("udemy",/udemy/,"udemy"),F("coursera",/coursera/,"coursera"),F("visa",/\bvisa\b|วีซ่า/,"visa"),F("mastercard",/master ?card|มาสเตอร์การ์ด/,"mastercard",{bg:"#ffffff",fg:"#eb001b",ring:!0}),F("amex",/american ?express|\bamex\b/,"americanexpress"),F("jcb",/\bjcb\b/,"jcb"),F("wise",/\bwise\b/,"wise"),F("perplexity",/perplexity/,"perplexity"),F("xiaomi",/xiaomi|เสียวหมี่/,"xiaomi"),F("huawei",/huawei|หัวเว่ย/,"huawei"),F("oppo",/\boppo\b/,"oppo"),F("x",/\bx\.com|twitter|ทวิตเตอร์/,"x"),F("pinterest",/pinterest/,"pinterest"),F("snapchat",/snapchat/,"snapchat"),F("messenger",/messenger/,"messenger"),F("nordvpn",/nordvpn/,"nordvpn"),F("expressvpn",/expressvpn/,"expressvpn"),F("boots",/\bboots\b|บู๊ทส์/,"boots"),F("netflix",/netflix|เน็ตฟลิกซ์/,"netflix",{bg:"#000000",fg:"#e50914"}),F("youtubemusic",/youtube ?music|ยูทูบ ?มิวสิค/,"youtubemusic"),Es("youtube",/youtube|ยูทูบ/,"youtube"),F("spotify",/spotify|สปอติฟาย/,"spotify",{bg:"#191414",fg:"#1ed760"}),Re("disney",/disney|ดิสนีย์/,"#113ccf"),F("hbo",/\bhbo\b/,"hbo"),F("applemusic",/apple ?music/,"applemusic"),F("icloud",/icloud/,"icloud"),F("apple",/apple|itunes/,"apple"),Es("googlecloud",/google ?cloud/,"googlecloud"),Es("googledrive",/google ?(drive|one)/,"googledrive"),Es("googleplay",/google ?play/,"googleplay"),Es("google",/google|กูเกิล/,"google"),F("chatgpt",/chatgpt|openai/,"openai",{bg:"#10a37f",fg:"#ffffff"}),F("claude",/claude/,"claude",{bg:"#d97757",fg:"#ffffff"}),F("anthropic",/anthropic/,"anthropic",{bg:"#d97757",fg:"#ffffff"}),Re("lineman",/line ?man|ไลน์แมน|lpth\*pf|\blm_/,"#06c755"),F("line",/\bline\b|ไลน์/,"line",{bg:"#06c755",fg:"#ffffff"}),F("grab",/\bgrab|แกร็บ/,"grab"),F("uber",/\buber\b/,"uber"),F("foodpanda",/foodpanda|ฟู้ดแพนด้า/,"foodpanda"),Re("seven",/7-?11|7-eleven|seven ?eleven|เซเว่น/,"#00a650"),Re("cafeamazon",/caf[eé] ?amazon|คาเฟ่ ?อเมซอน|อเมซอน/,"#00693c"),F("amazon",/\bamazon\b/,"amazon",{bg:"#232f3e",fg:"#ff9900"}),F("starbucks",/starbucks|สตาร์บัค/,"starbucks",{round:!0}),F("shopee",/shopee|ช้อปปี้/,"shopee"),Re("lazada",/lazada|ลาซาด้า/,"#0f146d"),F("aliexpress",/aliexpress|อาลีเอ็กซ์/,"aliexpress"),F("mcdonald",/mcdonald|แมคโดนัลด์|แมค ?ดี/,"mcdonalds",{bg:"#da291c",fg:"#ffc72c"}),F("kfc",/\bkfc|เคเอฟซี/,"kfc"),Re("ais",/\bais\b|เอไอเอส/,"#8dc63f"),Re("true",/\btrue\b|ทรูมูฟ|ทรูออนไลน์/,"#ee2e24"),Re("3bb",/3bb/,"#0055a5"),Re("ptt",/\bptt\b|ปตท/,"#00439c"),F("shell",/\bshell\b|เชลล์/,"shell",{bg:"#ffd500",fg:"#dd1d21"}),Re("lotus",/lotus|โลตัส/,"#00a651"),Re("bigc",/big ?c\b|บิ๊กซี/,"#ed1c24"),Re("makro",/makro|แม็คโคร|แมคโคร/,"#003d8f"),F("airasia",/airasia|แอร์เอเชีย/,"airasia"),F("airbnb",/airbnb/,"airbnb"),F("expedia",/expedia/,"expedia"),F("tripadvisor",/tripadvisor/,"tripadvisor"),F("tiktok",/tiktok|ติ๊กต็อก/,"tiktok"),F("instagram",/instagram/,"instagram"),F("facebook",/facebook|เฟซบุ๊ก/,"facebook"),F("whatsapp",/whatsapp/,"whatsapp"),F("telegram",/telegram/,"telegram"),F("discord",/discord/,"discord"),F("twitch",/twitch/,"twitch"),F("steam",/steam|สตีม/,"steam"),F("playstation",/playstation|เพลย์สเตชัน|\bpsn\b/,"playstation"),F("nintendo",/nintendo|นินเทนโด/,"nintendoswitch"),F("roblox",/roblox/,"roblox"),F("soundcloud",/soundcloud/,"soundcloud"),F("tidal",/\btidal\b/,"tidal"),F("linkedin",/linkedin/,"linkedin"),F("patreon",/patreon/,"patreon"),F("paypal",/paypal/,"paypal"),F("github",/github/,"github"),F("adobe",/adobe/,"adobe"),F("dropbox",/dropbox/,"dropbox"),F("canva",/canva/,"canva"),F("notion",/notion/,"notion"),F("figma",/figma/,"figma"),F("zoom",/\bzoom\b/,"zoom"),F("slack",/\bslack\b/,"slack"),F("samsung",/samsung|ซัมซุง/,"samsung"),F("ikea",/ikea|อิเกีย/,"ikea"),F("uniqlo",/uniqlo|ยูนิโคล่/,"uniqlo"),F("handm",/h&m/,"handm"),F("zara",/\bzara\b/,"zara"),F("nike",/\bnike\b|ไนกี้/,"nike"),F("adidas",/adidas|อาดิดาส/,"adidas"),F("toyota",/toyota|โตโยต้า|โตโยตา/,"toyota"),F("honda",/honda|ฮอนด้า|civic|ซีวิค/,"honda"),F("mazda",/mazda|มาสด้า/,"mazda"),F("nissan",/nissan|นิสสัน/,"nissan"),F("mitsubishi",/mitsubishi|มิตซู/,"mitsubishi"),F("bmw",/\bbmw\b/,"bmw"),F("mercedes",/mercedes|benz|เบนซ์/,"mercedes"),F("tesla",/tesla|เทสล่า/,"tesla"),F("suzuki",/suzuki|ซูซูกิ/,"suzuki")];function og(n){const e=String(n||"").toLowerCase();return e.trim()&&ig.find(t=>t.re.test(e))||null}const Po=[{key:"food",label:"อาหาร",fa:"fa-utensils",icon:"food",group:"food"},{key:"drink",label:"กาแฟ/เครื่องดื่ม",fa:"fa-mug-hot",icon:"coffee",group:"food"},{key:"snack",label:"ขนม/เบเกอรี่",fa:"fa-cookie",icon:"cake",group:"food"},{key:"fresh",label:"ของสด/ตลาด",fa:"fa-carrot",icon:"leaf",group:"food"},{key:"delivery",label:"เดลิเวอรี่",fa:"fa-box",icon:"box",group:"food"},{key:"party",label:"เหล้า/ปาร์ตี้",fa:"fa-wine-glass",icon:"glass",group:"food"},{key:"bills",label:"ค่าไฟ/บิล",fa:"fa-bolt",icon:"bolt",group:"bills"},{key:"water",label:"ค่าน้ำ",fa:"fa-droplet",icon:"water",group:"bills"},{key:"net",label:"เน็ต/WiFi",fa:"fa-wifi",icon:"wifi",group:"bills"},{key:"phone",label:"มือถือ",fa:"fa-mobile-screen",icon:"mobile",group:"bills"},{key:"rent",label:"ที่พัก/ค่าห้อง",fa:"fa-house",icon:"key",group:"bills"},{key:"condo",label:"ค่าส่วนกลาง",fa:"fa-building",icon:"building",group:"bills"},{key:"insure",label:"ประกัน",fa:"fa-shield",icon:"shieldok",group:"bills"},{key:"tax",label:"ภาษี/ค่าธรรมเนียม",fa:"fa-file-invoice-dollar",icon:"taxdoc",group:"bills"},{key:"app",label:"แอป/สมาชิก",fa:"fa-table-cells",icon:"apps",group:"bills"},{key:"goods",label:"ของใช้/ซุปเปอร์",fa:"fa-cart-shopping",icon:"bag",group:"goods"},{key:"clothes",label:"เสื้อผ้า",fa:"fa-shirt",icon:"shirt",group:"goods"},{key:"beauty",label:"ความงาม",fa:"fa-spray-can",icon:"beauty",group:"goods"},{key:"gadget",label:"ไอที/อุปกรณ์",fa:"fa-laptop",icon:"laptop",group:"goods"},{key:"home",label:"ของแต่งบ้าน",fa:"fa-couch",icon:"sofa",group:"goods"},{key:"health",label:"ยา/สุขภาพ",fa:"fa-pills",icon:"pill",group:"goods"},{key:"doctor",label:"หมอ/โรงพยาบาล",fa:"fa-hospital",icon:"cross",group:"goods"},{key:"pet",label:"สัตว์เลี้ยง",fa:"fa-paw",icon:"paw",group:"goods"},{key:"gift",label:"ของขวัญ",fa:"fa-gift",icon:"gift",group:"goods"},{key:"kid",label:"ลูก/เด็ก",fa:"fa-baby",icon:"baby",group:"goods"},{key:"travel",label:"รถ/ผ่อนรถ",fa:"fa-car",icon:"car",group:"travel"},{key:"fuel",label:"น้ำมัน/ชาร์จรถ",fa:"fa-gas-pump",icon:"fuel",group:"travel"},{key:"transit",label:"รถไฟฟ้า/รถเมล์",fa:"fa-train-subway",icon:"train",group:"travel"},{key:"ride",label:"วิน/แท็กซี่",fa:"fa-motorcycle",icon:"moto",group:"travel"},{key:"parking",label:"ทางด่วน/ที่จอด",fa:"fa-square-parking",icon:"parking",group:"travel"},{key:"carcare",label:"ล้าง/ซ่อมรถ",fa:"fa-wrench",icon:"wrench",group:"travel"},{key:"trip",label:"เที่ยว",fa:"fa-plane",icon:"plane",group:"travel"},{key:"fun",label:"หนัง/สตรีม",fa:"fa-film",icon:"film",group:"fun"},{key:"game",label:"เกม",fa:"fa-gamepad",icon:"game",group:"fun"},{key:"sport",label:"กีฬา/ฟิตเนส",fa:"fa-dumbbell",icon:"dumbbell",group:"fun"},{key:"event",label:"คอนเสิร์ต/งาน",fa:"fa-ticket",icon:"ticket",group:"fun"},{key:"merit",label:"ทำบุญ/บริจาค",fa:"fa-hands-praying",icon:"lotus",group:"other"},{key:"edu",label:"การศึกษา",fa:"fa-graduation-cap",icon:"grad",group:"other"},{key:"transfer",label:"โอน/เติมเงิน",fa:"fa-money-bill-transfer",icon:"swap",group:"other"},{key:"other",label:"อื่นๆ",fa:"fa-money-bill",icon:"dots",group:"other"}];Object.fromEntries(Po.map(n=>[n.key,n.fa]));const ag=[["delivery",["grab food","grabfood","lineman","line man","foodpanda","robinhood","shopeefood","เดลิเวอรี่","ส่งอาหาร"]],["insure",["ประกัน","เบี้ย","aia","axa","fwd","allianz","prudential","generali","manulife","msig","chubb","sompo","roojai","รู้ใจ","ทิพย","วิริยะ"]],["tax",["ภาษี","สรรพากร","revenue","ค่าธรรมเนียม","ค่าปรับ"]],["condo",["ค่าส่วนกลาง","นิติบุคคล"]],["trip",["เที่ยว","โรงแรม","ที่พักรีสอร์ท","เครื่องบิน","ตั๋วเครื่องบิน","airbnb","agoda","ทริป","airasia","trip.com","booking"]],["rent",["ค่าเช่า","ค่าห้อง","ค่าหอ","คอนโด"]],["party",["เหล้า","เบียร์","ไวน์","ปาร์ตี้","ผับ"]],["drink",["กาแฟ","ชานม","ชาไข่มุก","คาเฟ่","เครื่องดื่ม","น้ำผลไม้","starbucks","amazon","coffee"]],["snack",["ขนม","เค้ก","เบเกอรี่","ขนมปัง","ไอติม","ไอศกรีม","โดนัท","ครัวซอง","swensen","after you"]],["fresh",["ผักสด","ผลไม้","ตลาดสด","ของสด","ผัก "]],["pet",["แมว","หมา","สุนัข","สัตว์"]],["water",["ค่าน้ำ","ประปา","coway"]],["net",["ค่าเน็ต","อินเทอร์เน็ต","internet","เน็ตบ้าน","wifi","3bb","fiber","ไฟเบอร์"]],["phone",["ค่าโทร","ค่ามือถือ","โทรศัพท์","dtac","ais","truemove","เติมเงินมือถือ"]],["app",["netflix","spotify","youtube","disney","subscription","claude","chatgpt","openai","icloud","adobe","canva","hbo","prime video","google one","apple music","notion","gemini","perplexity","ค่าบริการ"]],["bills",["ค่าไฟ","การไฟฟ้า","เน็ต","ค่าเช่ารายเดือน","google cloud"]],["delivery",["grab"]],["food",["ข้าว","กิน","อาหาร","ก๋วยเตี๋ยว","หมูกระทะ","ชาบู","สุกี้","บุฟเฟ","ส้มตำ","ไก่","หมู","เนื้อ","ปิ้งย่าง","ผัด","ต้ม","แกง","กะเพรา","กระเพรา","ไข่เจียว","ลูกชิ้น","บะหมี่","สเต๊ะ","สลัด","salad","บอนชอน","bonchon","kfc","mcdonald","burger","pizza","ร้านอาหาร"]],["fuel",["น้ำมัน","ปตท","ptt","shell","บางจาก","bangchak","esso","caltex","ชาร์จรถ"]],["transit",["bts","mrt","รถไฟฟ้า","รถเมล์","รถไฟ","airport link"]],["ride",["แท็กซี่","taxi","วินมอเตอร์ไซค์","มอเตอร์ไซค์รับจ้าง","bolt"]],["parking",["ทางด่วน","ที่จอดรถ","จอดรถ","easy pass","m-flow"]],["carcare",["ล้างรถ","ซ่อมรถ","เปลี่ยนยาง","เช็คระยะ","อะไหล่"]],["travel",["รถ","แท็กซี่","ค่าเดินทาง","ตั๋วรถ","civic","honda","toyota","mazda","nissan","isuzu","mitsubishi","benz","bmw","พ.ร.บ.","ค่างวดรถ","ผ่อนรถ","ค่ารถ"]],["game",["เกม","steam","playstation","nintendo","garena","rov"]],["sport",["ฟิตเนส","ยิม","fitness","ฟุตบอล","แบดมินตัน","ว่ายน้ำ"]],["event",["คอนเสิร์ต","บัตรคอน","งานแฟร์","อีเวนต์"]],["fun",["หนัง","โรงหนัง","ดูหนัง","karaoke","คาราโอเกะ","บอร์ดเกม"]],["doctor",["หมอ","โรงพยาบาล","คลินิก","ทำฟัน","หมอฟัน","ตรวจสุขภาพ"]],["health",["ค่ายา","ซื้อยา","วิตามิน","ร้านยา"]],["beauty",["สิว","เครื่องสำอาง","สกินแคร์","ลิป","เซรั่ม","ทำเล็บ","ทำผม","ตัดผม","ซาลอน","สปา","นวด","watsons","วัตสัน"]],["clothes",["เสื้อ","กางเกง","ยีน","กระโปรง","รองเท้า","uniqlo","h&m","zara","nike","adidas"]],["gadget",["ipad","iphone","macbook","โน้ตบุ๊ก","notebook","หูฟัง","สายชาร์จ","power buy","powerbuy"]],["home",["เฟอร์นิเจอร์","ikea","homepro","โฮมโปร","ผ้าม่าน","ที่นอน","หมอน"]],["kid",["นมผง","ผ้าอ้อม","แพมเพิส","ของเล่น","ค่าลูก"]],["merit",["ทำบุญ","บริจาค","พวงมาลัย","ใส่บาตร","ถวาย"]],["edu",["ค่าเรียน","ค่าเทอม","คอร์สเรียน","udemy","coursera","duolingo"]],["gift",["ของขวัญ","วันเกิด","ซองงาน","ดอกไม้"]],["goods",["ซื้อ","ของใช้","ช้อป","shopee","lazada","7-11","เซเว่น","ซุปเปอร์","โลตัส","lotus","บิ๊กซี","big c","tops","foodland","makro","แม็คโคร","cj","ที่ปิ้ง","ครีม","สบู่","ยาสระผม","ที่ปั่นหู","ทิชชู่"]]];function cg(n){const e=String(n||"").toLowerCase();if(!e.trim())return"other";for(const[t,r]of ag)if(r.some(s=>e.includes(s)))return t;return"other"}const lg={food:[],bills:["fa-mobile-screen-button"],goods:["fa-basket-shopping","fa-shopping-basket","fa-shopping-bag","fa-scissors"],travel:["fa-bus"],fun:["fa-tv"],other:[]},ug=[{key:"food",label:"อาหารและเครื่องดื่ม",short:"อาหาร"},{key:"bills",label:"บิลและค่าบริการ",short:"บิล/รายเดือน"},{key:"goods",label:"ของใช้",short:"ของใช้"},{key:"travel",label:"เดินทาง",short:"เดินทาง"},{key:"fun",label:"บันเทิง",short:"บันเทิง"},{key:"other",label:"อื่นๆ",short:"อื่นๆ"}],kd=ug.map(n=>({...n,icons:n.key==="other"?[]:[...Po.filter(e=>e.group===n.key).map(e=>e.fa),...lg[n.key]]})),vu={home:u(K,{children:[u("path",{d:"M3.5 11 12 4l8.5 7"}),u("path",{d:"M5.5 9.8V20h13V9.8"}),u("path",{d:"M10 20v-5.5h4V20"})]}),bill:u(K,{children:[u("path",{d:"M6 3.5h12v17l-3-1.8-3 1.8-3-1.8-3 1.8z"}),u("path",{d:"M9 8.5h6M9 12h6"})]}),swap:u("path",{d:"M5 8h13l-3.2-3.2M19 16H6l3.2 3.2"}),wallet:u(K,{children:[u("path",{d:"M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"}),u("rect",{x:"4",y:"8",width:"16",height:"11.5",rx:"2.5"}),u("path",{d:"M15.5 13.8h2.2"})]}),user:u(K,{children:[u("circle",{cx:"12",cy:"8.5",r:"3.6"}),u("path",{d:"M5 20c.7-3.6 3.4-5.6 7-5.6s6.3 2 7 5.6"})]}),plus:u("path",{d:"M12 5v14M5 12h14"}),check:u("path",{d:"m5 12.5 4.5 4.5L19 7.5"}),qr:u(K,{children:[u("rect",{x:"4",y:"4",width:"6",height:"6",rx:"1"}),u("rect",{x:"14",y:"4",width:"6",height:"6",rx:"1"}),u("rect",{x:"4",y:"14",width:"6",height:"6",rx:"1"}),u("path",{d:"M14 14h2.5v2.5H14zM18.5 14.5v5M14.5 19.5h2"})]}),up:u("path",{d:"M12 19V6M6.5 11.5 12 6l5.5 5.5"}),down:u("path",{d:"M12 5v13M6.5 12.5 12 18l5.5-5.5"}),left:u("path",{d:"m14.5 6.5-5.5 5.5 5.5 5.5"}),right:u("path",{d:"m9.5 6.5 5.5 5.5-5.5 5.5"}),food:u("path",{d:"M7 3.5v7.2M4.5 3.5v5a2.5 2.5 0 0 0 5 0v-5M7 11v9.5M16.5 20.5V3.5c-2 1.2-3 3.8-3 6.5 0 1.7 1 2.6 3 2.8"}),car:u(K,{children:[u("path",{d:"M5 15.5V12l1.8-4.5h10.4L19 12v3.5M5 15.5h14M5 15.5V18M19 15.5V18"}),u("path",{d:"M7.5 12.5h.01M16.5 12.5h.01"})]}),bag:u(K,{children:[u("path",{d:"M5.5 8h13l-1 11.5h-11z"}),u("path",{d:"M9 8V6.5a3 3 0 0 1 6 0V8"})]}),bolt:u("path",{d:"M13 3.5 6 13.5h5l-1 7 7-10h-5z"}),dots:u(K,{children:[u("circle",{cx:"6",cy:"12",r:"1.1"}),u("circle",{cx:"12",cy:"12",r:"1.1"}),u("circle",{cx:"18",cy:"12",r:"1.1"})]}),people:u(K,{children:[u("circle",{cx:"9",cy:"8.5",r:"3.2"}),u("path",{d:"M3 19.5c.6-3.2 2.9-5 6-5s5.4 1.8 6 5"}),u("path",{d:"M16 5.6a3.2 3.2 0 0 1 0 5.8M18 14.8c1.7.6 2.7 2 3 4.2"})]}),lock:u(K,{children:[u("rect",{x:"5",y:"10.5",width:"14",height:"9.5",rx:"2.5"}),u("path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"})]}),bell:u(K,{children:[u("path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z"}),u("path",{d:"M10 20.5h4"})]}),trash:u(K,{children:[u("path",{d:"M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7"}),u("path",{d:"M10.5 11v5M13.5 11v5"})]}),alert:u(K,{children:[u("path",{d:"M12 4.5 3.5 19h17z"}),u("path",{d:"M12 10v4.5M12 17h.01"})]}),chart:u("path",{d:"M5 19.5V11M10 19.5V5M15 19.5v-6M20 19.5V8.5"}),sliders:u(K,{children:[u("path",{d:"M5 7h9M18 7h1M5 17h1M10 17h9"}),u("circle",{cx:"16",cy:"7",r:"2"}),u("circle",{cx:"8",cy:"17",r:"2"})]}),coffee:u(K,{children:[u("path",{d:"M5 9.5h11v5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 14.5z"}),u("path",{d:"M16 11h1.5a2 2 0 0 1 0 4H16M8.5 4.5v2M12 4.5v2"})]}),key:u(K,{children:[u("circle",{cx:"8.5",cy:"14.5",r:"3.5"}),u("path",{d:"M11 12 19 4.5M16 7.5l2.5 2.5M14 9.5l1.8 1.8"})]}),film:u(K,{children:[u("rect",{x:"4",y:"5",width:"16",height:"14",rx:"2"}),u("path",{d:"M8 5v14M16 5v14M4 9.5h4M4 14.5h4M16 9.5h4M16 14.5h4"})]}),pill:u(K,{children:[u("rect",{x:"3.5",y:"9",width:"17",height:"6.5",rx:"3.25",transform:"rotate(-40 12 12)"}),u("path",{d:"m9.4 9.4 5.2 5.2"})]}),plane:u("path",{d:"M3.5 13.5 20.5 5l-4 14-4.5-4.5-3 3v-4.5zM11.5 14.5 20.5 5"}),gift:u(K,{children:[u("rect",{x:"4",y:"9",width:"16",height:"4",rx:"1"}),u("path",{d:"M5.5 13v6.5h13V13M12 9v10.5M12 9c-1-3.5-5-3.5-5-1.2C7 9 9 9 12 9zM12 9c1-3.5 5-3.5 5-1.2 0 1.2-2 1.2-5 1.2z"})]}),paw:u(K,{children:[u("circle",{cx:"7",cy:"10",r:"1.6"}),u("circle",{cx:"11",cy:"6.8",r:"1.6"}),u("circle",{cx:"15.5",cy:"7.5",r:"1.6"}),u("circle",{cx:"18",cy:"11.5",r:"1.6"}),u("path",{d:"M8 17.5c0-2.5 2.2-4.5 4.5-4.5s4.5 2 4 4.2c-.4 1.8-2 2.3-4 2.3S8 19.5 8 17.5z"})]}),search:u(K,{children:[u("circle",{cx:"11",cy:"11",r:"6"}),u("path",{d:"m16 16 4 4"})]}),pencil:u("path",{d:"M5 19l1-4L16.5 4.5a2 2 0 0 1 3 3L9 18zM14.5 6.5l3 3"}),close:u("path",{d:"M6 6l12 12M18 6 6 18"}),copy:u(K,{children:[u("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2"}),u("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]}),play:u("polygon",{points:"8 5 19 12 8 19",style:"fill:currentColor"}),shield:u("path",{d:"M12 3s8 3 8 9c0 5-4.5 8.5-8 9.5-3.5-1-8-4.5-8-9.5 0-6 8-9 8-9z"}),mobile:u(K,{children:[u("rect",{x:"7",y:"3",width:"10",height:"18",rx:"2.5"}),u("path",{d:"M11 17.5h2"})]}),external:u(K,{children:u("path",{d:"M14 4h6v6M10 14 20 4M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"})}),layers:u(K,{children:[u("polygon",{points:"12 3 3 8 12 13 21 8"}),u("path",{d:"m3 12 9 5 9-5M3 16l9 5 9-5"})]}),sparkle:u("path",{d:"m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"}),sun:u(K,{children:[u("circle",{cx:"12",cy:"12",r:"4"}),u("path",{d:"M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"})]}),moon:u("path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"}),list:u("path",{d:"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"}),upload:u("path",{d:"M12 16V5M7.5 9.5 12 5l4.5 4.5M5 19h14"}),grid:u(K,{children:[u("rect",{x:"4",y:"4",width:"7",height:"7",rx:"1.5"}),u("rect",{x:"13",y:"4",width:"7",height:"7",rx:"1.5"}),u("rect",{x:"4",y:"13",width:"7",height:"7",rx:"1.5"}),u("rect",{x:"13",y:"13",width:"7",height:"7",rx:"1.5"})]}),heart:u("path",{d:"M12 20s-7.5-4.4-7.5-10a4.3 4.3 0 0 1 7.5-2.9A4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"}),star:u("path",{d:"m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"}),target:u(K,{children:[u("circle",{cx:"12",cy:"12",r:"8.5"}),u("circle",{cx:"12",cy:"12",r:"4.8"}),u("circle",{cx:"12",cy:"12",r:"1.2"})]}),card:u(K,{children:[u("rect",{x:"3",y:"5.5",width:"18",height:"13",rx:"2.5"}),u("path",{d:"M3 10h18M7 14.5h4"})]}),cake:u("path",{d:"M6 11h12l-1.5 8.5h-9zM6 11a6 6 0 0 1 12 0M9.5 11.5l.6 8M14.5 11.5l-.6 8"}),leaf:u("path",{d:"M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7.5-7.5"}),box:u("path",{d:"M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"}),glass:u("path",{d:"M8 3.5h8l-.5 5a3.5 3.5 0 0 1-7 0zM12 12v8M8.5 20h7"}),water:u("path",{d:"M12 3.5c3.5 4 6 7.2 6 10.2a6 6 0 0 1-12 0c0-3 2.5-6.2 6-10.2z"}),wifi:u("path",{d:"M4.5 9.5a11 11 0 0 1 15 0M7.5 12.8a7 7 0 0 1 9 0M10.5 16a3 3 0 0 1 3 0M12 19h.01"}),building:u("path",{d:"M5 20V5h9v15M14 9h5v11M3.5 20h17M8 8h3M8 11h3M8 14h3"}),shieldok:u(K,{children:[u("path",{d:"M12 3s8 3 8 9c0 5-4.5 8.5-8 9.5-3.5-1-8-4.5-8-9.5 0-6 8-9 8-9z"}),u("path",{d:"m8.8 12.2 2.2 2.2 4.2-4.4"})]}),taxdoc:u("path",{d:"M7 3.5h7l4 4v13H7zM14 3.5v4h4M9.5 16.5l5-5M10 12h.01M14 16h.01"}),apps:u(K,{children:[u("rect",{x:"4",y:"4",width:"7",height:"7",rx:"2"}),u("rect",{x:"13",y:"4",width:"7",height:"7",rx:"2"}),u("rect",{x:"4",y:"13",width:"7",height:"7",rx:"2"}),u("path",{d:"M16.5 13v7M13 16.5h7"})]}),shirt:u("path",{d:"M8 4 4.5 6.5 6 10l2-1v11h8V9l2 1 1.5-3.5L16 4c-.8 1.5-2.2 2.2-4 2.2S8.8 5.5 8 4z"}),beauty:u("path",{d:"M9 21h6v-8H9zM10 13V9.5l4-2V13M13.5 4.5l1.5-1.5M16 6l2-1"}),laptop:u(K,{children:[u("rect",{x:"5",y:"5.5",width:"14",height:"10",rx:"1.5"}),u("path",{d:"M3 18.5h18"})]}),sofa:u("path",{d:"M5 11V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V11M3.5 12a1.5 1.5 0 0 1 3 0v2h11v-2a1.5 1.5 0 0 1 3 0v5h-17zM6 17v2M18 17v2"}),cross:u("path",{d:"M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z"}),baby:u("path",{d:"M9 8h6v11a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM10 8V5.5h4V8M12 3v2.5M9 12h3M9 15h3"}),fuel:u("path",{d:"M5 20V5.5A1.5 1.5 0 0 1 6.5 4h6A1.5 1.5 0 0 1 14 5.5V20M3.5 20h12M6.5 9h6M14 10h2a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 0 3 0V9l-2.5-3"}),train:u("path",{d:"M7 4h10a2 2 0 0 1 2 2v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a2 2 0 0 1 2-2zM5 10h14M9 13.5h.01M15 13.5h.01M8 17l-2 3M16 17l2 3"}),moto:u(K,{children:[u("circle",{cx:"5.5",cy:"16.5",r:"2.5"}),u("circle",{cx:"18.5",cy:"16.5",r:"2.5"}),u("path",{d:"M8 16.5h6l-2.5-6H8M11.5 10.5h3.5l3.5 6M15 10.5l1-3h2.5"})]}),parking:u(K,{children:[u("rect",{x:"4.5",y:"4",width:"15",height:"16",rx:"3"}),u("path",{d:"M10 16V8h3a2.5 2.5 0 0 1 0 5h-3"})]}),wrench:u("path",{d:"M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"}),game:u("path",{d:"M7 9h10a4 4 0 0 1 4 4v1a3 3 0 0 1-5.4 1.8L14.5 14h-5l-1.1 1.8A3 3 0 0 1 3 14v-1a4 4 0 0 1 4-4zM8 11.5v3M6.5 13h3M15.5 12.5h.01M17.5 14h.01"}),dumbbell:u("path",{d:"M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"}),ticket:u("path",{d:"M4 7.5h16v3a1.5 1.5 0 0 0 0 3v3H4v-3a1.5 1.5 0 0 0 0-3zM14 7.5v9"}),lotus:u("path",{d:"M12 19c-4 0-7-2.5-7.5-6 2.6 0 4.8 1 6 2.6M12 19c4 0 7-2.5 7.5-6-2.6 0-4.8 1-6 2.6M12 19c-1.8-2-2.5-4.3-2-7 .5-2.4 1.2-4 2-5.5.8 1.5 1.5 3.1 2 5.5.5 2.7-.2 5-2 7z"}),grad:u("path",{d:"M2.5 9.5 12 5l9.5 4.5L12 14zM6.5 11.5V16c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2v-4.5M21.5 9.5V14"}),calendar:u(K,{children:[u("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),u("path",{d:"M16 2v4M8 2v4M3 10h18"})]})};function Y({name:n,size:e,class:t=""}){return u("svg",{class:`ic ${t}`,viewBox:"0 0 24 24","aria-hidden":"true",style:e?{width:e,height:e}:void 0,children:vu[n]||vu.dots})}const hg={...Object.fromEntries(Po.map(n=>[n.fa,n.icon])),"fa-basket-shopping":"bag","fa-shopping-basket":"bag","fa-shopping-bag":"bag","fa-scissors":"beauty","fa-bus":"train","fa-mobile-screen-button":"mobile","fa-tv":"film","fa-receipt":"bill","fa-arrow-down":"down","fa-credit-card":"card"},dg=n=>hg[n]||"bill";let Pd={};try{Pd=Object.assign({"./brand-icons/adidas.js":()=>V(()=>import("./adidas-BFStthNF.js"),[]),"./brand-icons/adobe.js":()=>V(()=>import("./adobe-DVsy-5v7.js"),[]),"./brand-icons/airasia.js":()=>V(()=>import("./airasia-CrX-Wo8m.js"),[]),"./brand-icons/airbnb.js":()=>V(()=>import("./airbnb-Cbhk9IRm.js"),[]),"./brand-icons/aliexpress.js":()=>V(()=>import("./aliexpress-C7Fut5Pv.js"),[]),"./brand-icons/amazon.js":()=>V(()=>import("./amazon-CE_vqqMO.js"),[]),"./brand-icons/americanexpress.js":()=>V(()=>import("./americanexpress-CR4kUFKX.js"),[]),"./brand-icons/anthropic.js":()=>V(()=>import("./anthropic-CtOESTBn.js"),[]),"./brand-icons/apple.js":()=>V(()=>import("./apple-DQyrqi12.js"),[]),"./brand-icons/applemusic.js":()=>V(()=>import("./applemusic-BrRrMIij.js"),[]),"./brand-icons/applepay.js":()=>V(()=>import("./applepay-9Xr-TPlj.js"),[]),"./brand-icons/bmw.js":()=>V(()=>import("./bmw-DUfdtu5i.js"),[]),"./brand-icons/boots.js":()=>V(()=>import("./boots-DHKV8zUU.js"),[]),"./brand-icons/burgerking.js":()=>V(()=>import("./burgerking-sO9DRM_Y.js"),[]),"./brand-icons/canva.js":()=>V(()=>import("./canva-2sjRryIN.js"),[]),"./brand-icons/claude.js":()=>V(()=>import("./claude-DIOmB7mL.js"),[]),"./brand-icons/coursera.js":()=>V(()=>import("./coursera-osog-YAy.js"),[]),"./brand-icons/discord.js":()=>V(()=>import("./discord-BCvBrKcf.js"),[]),"./brand-icons/dropbox.js":()=>V(()=>import("./dropbox-DDDezJAq.js"),[]),"./brand-icons/duolingo.js":()=>V(()=>import("./duolingo-C51AbWwW.js"),[]),"./brand-icons/epicgames.js":()=>V(()=>import("./epicgames-CLU38Wl3.js"),[]),"./brand-icons/expedia.js":()=>V(()=>import("./expedia-CnFVrTVT.js"),[]),"./brand-icons/expressvpn.js":()=>V(()=>import("./expressvpn-lg98L813.js"),[]),"./brand-icons/facebook.js":()=>V(()=>import("./facebook-DVxFB6lG.js"),[]),"./brand-icons/figma.js":()=>V(()=>import("./figma-BvSNmEK5.js"),[]),"./brand-icons/foodpanda.js":()=>V(()=>import("./foodpanda-mCNdPjBQ.js"),[]),"./brand-icons/github.js":()=>V(()=>import("./github-CugS4z52.js"),[]),"./brand-icons/google.js":()=>V(()=>import("./google-BOeWiJEc.js"),[]),"./brand-icons/googlecloud.js":()=>V(()=>import("./googlecloud-Cu0q9mrt.js"),[]),"./brand-icons/googledrive.js":()=>V(()=>import("./googledrive-DJRS2uJI.js"),[]),"./brand-icons/googlegemini.js":()=>V(()=>import("./googlegemini-Ban1TaY7.js"),[]),"./brand-icons/googlepay.js":()=>V(()=>import("./googlepay-d4D0YCZv.js"),[]),"./brand-icons/googleplay.js":()=>V(()=>import("./googleplay-DSYmKzy-.js"),[]),"./brand-icons/grab.js":()=>V(()=>import("./grab-C5n4U66f.js"),[]),"./brand-icons/handm.js":()=>V(()=>import("./handm-BrkydCya.js"),[]),"./brand-icons/hbo.js":()=>V(()=>import("./hbo-Xi3Ga0Ag.js"),[]),"./brand-icons/honda.js":()=>V(()=>import("./honda-B3MvvqC_.js"),[]),"./brand-icons/hotelsdotcom.js":()=>V(()=>import("./hotelsdotcom-gf0EbR2R.js"),[]),"./brand-icons/huawei.js":()=>V(()=>import("./huawei-Ce-BjWiW.js"),[]),"./brand-icons/icloud.js":()=>V(()=>import("./icloud-k5g80BhN.js"),[]),"./brand-icons/ikea.js":()=>V(()=>import("./ikea-DlA-oA_M.js"),[]),"./brand-icons/instagram.js":()=>V(()=>import("./instagram-CsdKzdLT.js"),[]),"./brand-icons/jcb.js":()=>V(()=>import("./jcb-CgtLIRZ7.js"),[]),"./brand-icons/kfc.js":()=>V(()=>import("./kfc-B288Vwqr.js"),[]),"./brand-icons/line.js":()=>V(()=>import("./line-BoNSQUC3.js"),[]),"./brand-icons/linkedin.js":()=>V(()=>import("./linkedin-BhyiVVvo.js"),[]),"./brand-icons/mastercard.js":()=>V(()=>import("./mastercard-CVUa-KQc.js"),[]),"./brand-icons/mazda.js":()=>V(()=>import("./mazda-DCLcb_dq.js"),[]),"./brand-icons/mcdonalds.js":()=>V(()=>import("./mcdonalds-BPA871I9.js"),[]),"./brand-icons/mercedes.js":()=>V(()=>import("./mercedes-AbDC0bVz.js"),[]),"./brand-icons/messenger.js":()=>V(()=>import("./messenger-CaDRAr-b.js"),[]),"./brand-icons/mitsubishi.js":()=>V(()=>import("./mitsubishi-DnsdlJzq.js"),[]),"./brand-icons/netflix.js":()=>V(()=>import("./netflix-BQQvNjqW.js"),[]),"./brand-icons/nike.js":()=>V(()=>import("./nike-CQqk4eLe.js"),[]),"./brand-icons/nintendoswitch.js":()=>V(()=>import("./nintendoswitch-DabqU0av.js"),[]),"./brand-icons/nissan.js":()=>V(()=>import("./nissan-ByAdzwv7.js"),[]),"./brand-icons/nordvpn.js":()=>V(()=>import("./nordvpn-8Y1Pe2Cy.js"),[]),"./brand-icons/notion.js":()=>V(()=>import("./notion-D0FaaC_S.js"),[]),"./brand-icons/openai.js":()=>V(()=>import("./openai-CvQEFKhM.js"),[]),"./brand-icons/oppo.js":()=>V(()=>import("./oppo-CtZkq0iL.js"),[]),"./brand-icons/patreon.js":()=>V(()=>import("./patreon-Cgi1AMep.js"),[]),"./brand-icons/paypal.js":()=>V(()=>import("./paypal-klZJXRR5.js"),[]),"./brand-icons/perplexity.js":()=>V(()=>import("./perplexity-ZTjoHRA0.js"),[]),"./brand-icons/pinterest.js":()=>V(()=>import("./pinterest-CKr7QArU.js"),[]),"./brand-icons/playstation.js":()=>V(()=>import("./playstation-CTfIUaqK.js"),[]),"./brand-icons/primevideo.js":()=>V(()=>import("./primevideo-Byl7UFA-.js"),[]),"./brand-icons/roblox.js":()=>V(()=>import("./roblox-_F2R7ZKS.js"),[]),"./brand-icons/samsung.js":()=>V(()=>import("./samsung-B_t_liHH.js"),[]),"./brand-icons/shell.js":()=>V(()=>import("./shell-BIpGpjau.js"),[]),"./brand-icons/shopee.js":()=>V(()=>import("./shopee-Bs2iWnxz.js"),[]),"./brand-icons/slack.js":()=>V(()=>import("./slack-75zySf2G.js"),[]),"./brand-icons/snapchat.js":()=>V(()=>import("./snapchat-CPiEDscF.js"),[]),"./brand-icons/soundcloud.js":()=>V(()=>import("./soundcloud-BBH8gZHV.js"),[]),"./brand-icons/spotify.js":()=>V(()=>import("./spotify-B_qVdDhj.js"),[]),"./brand-icons/starbucks.js":()=>V(()=>import("./starbucks-DF2cwUqt.js"),[]),"./brand-icons/steam.js":()=>V(()=>import("./steam-CS1KFeMC.js"),[]),"./brand-icons/suzuki.js":()=>V(()=>import("./suzuki-TLXQdY_a.js"),[]),"./brand-icons/telegram.js":()=>V(()=>import("./telegram-Bj1cRE8S.js"),[]),"./brand-icons/tesla.js":()=>V(()=>import("./tesla-Bch3k-t6.js"),[]),"./brand-icons/tidal.js":()=>V(()=>import("./tidal-UWumJdzo.js"),[]),"./brand-icons/tiktok.js":()=>V(()=>import("./tiktok-wkIpYuJU.js"),[]),"./brand-icons/toyota.js":()=>V(()=>import("./toyota-Dy60P9dg.js"),[]),"./brand-icons/tripadvisor.js":()=>V(()=>import("./tripadvisor-DD1XuwRQ.js"),[]),"./brand-icons/tripdotcom.js":()=>V(()=>import("./tripdotcom-C2ph0l9V.js"),[]),"./brand-icons/twitch.js":()=>V(()=>import("./twitch-BkTzJ-pQ.js"),[]),"./brand-icons/uber.js":()=>V(()=>import("./uber-C_GI5I78.js"),[]),"./brand-icons/ubereats.js":()=>V(()=>import("./ubereats-BOutM2TN.js"),[]),"./brand-icons/udemy.js":()=>V(()=>import("./udemy-CCkTko6L.js"),[]),"./brand-icons/uniqlo.js":()=>V(()=>import("./uniqlo-BRPwj_dP.js"),[]),"./brand-icons/visa.js":()=>V(()=>import("./visa-DU-4OIJV.js"),[]),"./brand-icons/whatsapp.js":()=>V(()=>import("./whatsapp-qy7qRrjE.js"),[]),"./brand-icons/wise.js":()=>V(()=>import("./wise-DdBiRZhN.js"),[]),"./brand-icons/x.js":()=>V(()=>import("./x-CG_DUqJq.js"),[]),"./brand-icons/xiaomi.js":()=>V(()=>import("./xiaomi-D5HYuHGY.js"),[]),"./brand-icons/youtube.js":()=>V(()=>import("./youtube-1Fc4bTfZ.js"),[]),"./brand-icons/youtubemusic.js":()=>V(()=>import("./youtubemusic-DYGvrmqP.js"),[]),"./brand-icons/zara.js":()=>V(()=>import("./zara-BVgS0uKm.js"),[]),"./brand-icons/zoom.js":()=>V(()=>import("./zoom-CNAWINv7.js"),[])})}catch{}const so={},Eu={},Na=new Set;function fg(n){if(so[n]||Eu[n])return;const e=Pd[`./brand-icons/${n}.js`];e&&(Eu[n]=e().then(t=>{so[n]=t.default,Na.forEach(r=>r())}).catch(()=>{}))}function pg(n){const[,e]=se(0);return Ee(()=>{if(!n||so[n])return;const t=()=>e(r=>r+1);return Na.add(t),fg(n),()=>Na.delete(t)},[n]),n?so[n]:null}function mg({b:n,size:e,name:t}){const r=pg(n.si);if(n.text){const s=/[ก-๙]/.test(n.text)?Math.ceil(n.text.replace(/[ิีึืุูั่้๊๋็์]/g,"").length*.75):n.text.length,i=Math.round(e*(s>5?.21:s>3?.26:.32));return u("b",{class:"brand-wm",style:{fontSize:i},children:n.text})}if(r){const s=Math.round(e*.58);return u("svg",{viewBox:"0 0 24 24",width:s,height:s,"aria-hidden":"true",children:u("path",{d:r,fill:n.fg})})}return u(Y,{name:n.icon||t,size:Math.round(e*.5)})}function gg({desc:n,name:e,size:t=40,iconSize:r}){const s=og(n);if(!s)return u("span",{class:"ico",style:t!==40?{width:t,height:t}:void 0,children:u(Y,{name:e,size:r})});const i={width:t,height:t,background:s.bg,color:s.fg,borderRadius:s.round?"50%":Math.round(t*.3)};return s.ring&&(i.boxShadow="inset 0 0 0 1.5px #e3e8f5"),u("span",{class:"ico brand",style:i,"aria-hidden":"true",children:u(mg,{b:s,size:t,name:e})})}function bu({size:n=24}){return u("svg",{viewBox:"0 0 64 64",width:n,height:n,"aria-hidden":"true",style:{flex:"none"},children:[u("rect",{width:"64",height:"64",rx:"18",fill:"#2343c9"}),u("path",{d:"M19 13h26v38l-4.3-3-4.4 3-4.3-3-4.3 3-4.4-3-4.3 3z",fill:"#ffffff"}),u("path",{d:"M32 16v31",stroke:"#2343c9","stroke-width":"3","stroke-dasharray":"3.5 3.5"}),u("rect",{x:"22.5",y:"22",width:"7",height:"4",rx:"2",fill:"#ffc23d"}),u("rect",{x:"34.5",y:"22",width:"7",height:"4",rx:"2",fill:"#ffc23d"})]})}function bs({size:n=88,label:e=""}){return u("div",{class:"ld-wrap",role:"status","aria-live":"polite",children:[u("svg",{class:"ld",viewBox:"0 0 64 64",width:n,height:n,"aria-hidden":"true",children:[u("rect",{width:"64",height:"64",rx:"18",fill:"#2343c9"}),u("g",{class:"ld-l",children:[u("path",{d:"M19 13h13v35l-4.3 3-4.4-3-4.3 3z",fill:"#ffffff"}),u("rect",{x:"22.5",y:"22",width:"7",height:"4",rx:"2",fill:"#ffc23d",class:"ld-pill"})]}),u("g",{class:"ld-r",children:[u("path",{d:"M32 13h13v38l-4.3-3-4.4 3-4.3-3z",fill:"#ffffff"}),u("rect",{x:"34.5",y:"22",width:"7",height:"4",rx:"2",fill:"#ffc23d",class:"ld-pill"})]}),u("path",{class:"ld-cut",d:"M32 16v31",stroke:"#2343c9","stroke-width":"3","stroke-dasharray":"3.5 3.5"})]}),e?u("p",{class:"ld-t",children:e}):null]})}var wu={};/**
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
 */const Cd=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},_g=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],o=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],o=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Dd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],o=s+1<n.length,c=o?n[s+1]:0,l=s+2<n.length,d=l?n[s+2]:0,f=i>>2,g=(i&3)<<4|c>>4;let m=(c&15)<<2|d>>6,v=d&63;l||(v=64,o||(m=64)),r.push(t[f],t[g],t[m],t[v])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Cd(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):_g(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const d=s<n.length?t[n.charAt(s)]:64;++s;const g=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||d==null||g==null)throw new yg;const m=i<<2|c>>4;if(r.push(m),d!==64){const v=c<<4&240|d>>2;if(r.push(v),g!==64){const R=d<<6&192|g;r.push(R)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class yg extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const vg=function(n){const e=Cd(n);return Dd.encodeByteArray(e,!0)},Md=function(n){return vg(n).replace(/\./g,"")},Vd=function(n){try{return Dd.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Eg(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const bg=()=>Eg().__FIREBASE_DEFAULTS__,wg=()=>{if(typeof process>"u"||typeof wu>"u")return;const n=wu.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Tg=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Vd(n[1]);return e&&JSON.parse(e)},Co=()=>{try{return bg()||wg()||Tg()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Ig=n=>{var e,t;return(t=(e=Co())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Nd=()=>{var n;return(n=Co())===null||n===void 0?void 0:n.config},Od=n=>{var e;return(e=Co())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class Ag{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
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
 */function ot(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Sg(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ot())}function Rg(){var n;const e=(n=Co())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function kg(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Pg(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Cg(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Dg(){const n=ot();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Mg(){return!Rg()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Vg(){try{return typeof indexedDB=="object"}catch{return!1}}function Ng(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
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
 */const Og="FirebaseError";class pn extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Og,Object.setPrototypeOf(this,pn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Qs.prototype.create)}}class Qs{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?Lg(i,r):"Error",c=`${this.serviceName}: ${o} (${s}).`;return new pn(s,c,r)}}function Lg(n,e){return n.replace(xg,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const xg=/\{\$([^}]+)}/g;function Fg(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Ls(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],o=e[s];if(Tu(i)&&Tu(o)){if(!Ls(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function Tu(n){return n!==null&&typeof n=="object"}/**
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
 */function Ys(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Ug(n,e){const t=new Bg(n,e);return t.subscribe.bind(t)}class Bg{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");$g(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=ma),s.error===void 0&&(s.error=ma),s.complete===void 0&&(s.complete=ma);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function $g(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function ma(){}/**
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
 */function Ue(n){return n&&n._delegate?n._delegate:n}class or{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Zn="[DEFAULT]";/**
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
 */class jg{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new Ag;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e?.identifier),s=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(qg(e))try{this.getOrInitializeService({instanceIdentifier:Zn})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Zn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Zn){return this.instances.has(e)}getOptions(e=Zn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,o]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&o.resolve(s)}return s}onInit(e,t){var r;const s=this.normalizeInstanceIdentifier(t),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);const o=this.instances.get(s);return o&&e(o,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:zg(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Zn){return this.component?this.component.multipleInstances?e:Zn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function zg(n){return n===Zn?void 0:n}function qg(n){return n.instantiationMode==="EAGER"}/**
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
 */class Wg{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new jg(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var he;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(he||(he={}));const Hg={debug:he.DEBUG,verbose:he.VERBOSE,info:he.INFO,warn:he.WARN,error:he.ERROR,silent:he.SILENT},Gg=he.INFO,Kg={[he.DEBUG]:"log",[he.VERBOSE]:"log",[he.INFO]:"info",[he.WARN]:"warn",[he.ERROR]:"error"},Qg=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=Kg[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class bc{constructor(e){this.name=e,this._logLevel=Gg,this._logHandler=Qg,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in he))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Hg[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,he.DEBUG,...e),this._logHandler(this,he.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,he.VERBOSE,...e),this._logHandler(this,he.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,he.INFO,...e),this._logHandler(this,he.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,he.WARN,...e),this._logHandler(this,he.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,he.ERROR,...e),this._logHandler(this,he.ERROR,...e)}}const Yg=(n,e)=>e.some(t=>n instanceof t);let Iu,Au;function Xg(){return Iu||(Iu=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Jg(){return Au||(Au=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const Ld=new WeakMap,Oa=new WeakMap,xd=new WeakMap,ga=new WeakMap,wc=new WeakMap;function Zg(n){const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(Mn(n.result)),s()},o=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Ld.set(t,n)}).catch(()=>{}),wc.set(e,n),e}function e_(n){if(Oa.has(n))return;const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});Oa.set(n,e)}let La={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Oa.get(n);if(e==="objectStoreNames")return n.objectStoreNames||xd.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Mn(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function t_(n){La=n(La)}function n_(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(_a(this),e,...t);return xd.set(r,e.sort?e.sort():[e]),Mn(r)}:Jg().includes(n)?function(...e){return n.apply(_a(this),e),Mn(Ld.get(this))}:function(...e){return Mn(n.apply(_a(this),e))}}function r_(n){return typeof n=="function"?n_(n):(n instanceof IDBTransaction&&e_(n),Yg(n,Xg())?new Proxy(n,La):n)}function Mn(n){if(n instanceof IDBRequest)return Zg(n);if(ga.has(n))return ga.get(n);const e=r_(n);return e!==n&&(ga.set(n,e),wc.set(e,n)),e}const _a=n=>wc.get(n);function s_(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(n,e),c=Mn(o);return r&&o.addEventListener("upgradeneeded",l=>{r(Mn(o.result),l.oldVersion,l.newVersion,Mn(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}const i_=["get","getKey","getAll","getAllKeys","count"],o_=["put","add","delete","clear"],ya=new Map;function Su(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(ya.get(e))return ya.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,s=o_.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||i_.includes(t)))return;const i=async function(o,...c){const l=this.transaction(o,s?"readwrite":"readonly");let d=l.store;return r&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),s&&l.done]))[0]};return ya.set(e,i),i}t_(n=>({...n,get:(e,t,r)=>Su(e,t)||n.get(e,t,r),has:(e,t)=>!!Su(e,t)||n.has(e,t)}));/**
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
 */class a_{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(c_(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function c_(n){const e=n.getComponent();return e?.type==="VERSION"}const xa="@firebase/app",Ru="0.10.13";/**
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
 */const an=new bc("@firebase/app"),l_="@firebase/app-compat",u_="@firebase/analytics-compat",h_="@firebase/analytics",d_="@firebase/app-check-compat",f_="@firebase/app-check",p_="@firebase/auth",m_="@firebase/auth-compat",g_="@firebase/database",__="@firebase/data-connect",y_="@firebase/database-compat",v_="@firebase/functions",E_="@firebase/functions-compat",b_="@firebase/installations",w_="@firebase/installations-compat",T_="@firebase/messaging",I_="@firebase/messaging-compat",A_="@firebase/performance",S_="@firebase/performance-compat",R_="@firebase/remote-config",k_="@firebase/remote-config-compat",P_="@firebase/storage",C_="@firebase/storage-compat",D_="@firebase/firestore",M_="@firebase/vertexai-preview",V_="@firebase/firestore-compat",N_="firebase",O_="10.14.1";/**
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
 */const Fa="[DEFAULT]",L_={[xa]:"fire-core",[l_]:"fire-core-compat",[h_]:"fire-analytics",[u_]:"fire-analytics-compat",[f_]:"fire-app-check",[d_]:"fire-app-check-compat",[p_]:"fire-auth",[m_]:"fire-auth-compat",[g_]:"fire-rtdb",[__]:"fire-data-connect",[y_]:"fire-rtdb-compat",[v_]:"fire-fn",[E_]:"fire-fn-compat",[b_]:"fire-iid",[w_]:"fire-iid-compat",[T_]:"fire-fcm",[I_]:"fire-fcm-compat",[A_]:"fire-perf",[S_]:"fire-perf-compat",[R_]:"fire-rc",[k_]:"fire-rc-compat",[P_]:"fire-gcs",[C_]:"fire-gcs-compat",[D_]:"fire-fst",[V_]:"fire-fst-compat",[M_]:"fire-vertex","fire-js":"fire-js",[N_]:"fire-js-all"};/**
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
 */const io=new Map,x_=new Map,Ua=new Map;function ku(n,e){try{n.container.addComponent(e)}catch(t){an.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Ur(n){const e=n.name;if(Ua.has(e))return an.debug(`There were multiple attempts to register component ${e}.`),!1;Ua.set(e,n);for(const t of io.values())ku(t,n);for(const t of x_.values())ku(t,n);return!0}function Tc(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function en(n){return n.settings!==void 0}/**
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
 */const F_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Vn=new Qs("app","Firebase",F_);/**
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
 */class U_{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new or("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Vn.create("app-deleted",{appName:this._name})}}/**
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
 */const Qr=O_;function Fd(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Fa,automaticDataCollectionEnabled:!1},e),s=r.name;if(typeof s!="string"||!s)throw Vn.create("bad-app-name",{appName:String(s)});if(t||(t=Nd()),!t)throw Vn.create("no-options");const i=io.get(s);if(i){if(Ls(t,i.options)&&Ls(r,i.config))return i;throw Vn.create("duplicate-app",{appName:s})}const o=new Wg(s);for(const l of Ua.values())o.addComponent(l);const c=new U_(t,r,o);return io.set(s,c),c}function B_(n=Fa){const e=io.get(n);if(!e&&n===Fa&&Nd())return Fd();if(!e)throw Vn.create("no-app",{appName:n});return e}function Nn(n,e,t){var r;let s=(r=L_[n])!==null&&r!==void 0?r:n;t&&(s+=`-${t}`);const i=s.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const c=[`Unable to register library "${s}" with version "${e}":`];i&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),an.warn(c.join(" "));return}Ur(new or(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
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
 */const $_="firebase-heartbeat-database",j_=1,xs="firebase-heartbeat-store";let va=null;function Ud(){return va||(va=s_($_,j_,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(xs)}catch(t){console.warn(t)}}}}).catch(n=>{throw Vn.create("idb-open",{originalErrorMessage:n.message})})),va}async function z_(n){try{const t=(await Ud()).transaction(xs),r=await t.objectStore(xs).get(Bd(n));return await t.done,r}catch(e){if(e instanceof pn)an.warn(e.message);else{const t=Vn.create("idb-get",{originalErrorMessage:e?.message});an.warn(t.message)}}}async function Pu(n,e){try{const r=(await Ud()).transaction(xs,"readwrite");await r.objectStore(xs).put(e,Bd(n)),await r.done}catch(t){if(t instanceof pn)an.warn(t.message);else{const r=Vn.create("idb-set",{originalErrorMessage:t?.message});an.warn(r.message)}}}function Bd(n){return`${n.name}!${n.options.appId}`}/**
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
 */const q_=1024,W_=30*24*60*60*1e3;class H_{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new K_(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Cu();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i)?void 0:(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{const c=new Date(o.date).valueOf();return Date.now()-c<=W_}),this._storage.overwrite(this._heartbeatsCache))}catch(r){an.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Cu(),{heartbeatsToSend:r,unsentEntries:s}=G_(this._heartbeatsCache.heartbeats),i=Md(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return an.warn(t),""}}}function Cu(){return new Date().toISOString().substring(0,10)}function G_(n,e=q_){const t=[];let r=n.slice();for(const s of n){const i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Du(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Du(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class K_{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Vg()?Ng().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await z_(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Pu(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return Pu(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Du(n){return Md(JSON.stringify({version:2,heartbeats:n})).length}/**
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
 */function Q_(n){Ur(new or("platform-logger",e=>new a_(e),"PRIVATE")),Ur(new or("heartbeat",e=>new H_(e),"PRIVATE")),Nn(xa,Ru,n),Nn(xa,Ru,"esm2017"),Nn("fire-js","")}Q_("");var Y_="firebase",X_="10.14.1";/**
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
 */Nn(Y_,X_,"app");var Mu=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var nr,$d;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(S,E){function b(){}b.prototype=E.prototype,S.D=E.prototype,S.prototype=new b,S.prototype.constructor=S,S.C=function(I,w,k){for(var _=Array(arguments.length-2),le=2;le<arguments.length;le++)_[le-2]=arguments[le];return E.prototype[w].apply(I,_)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(S,E,b){b||(b=0);var I=Array(16);if(typeof E=="string")for(var w=0;16>w;++w)I[w]=E.charCodeAt(b++)|E.charCodeAt(b++)<<8|E.charCodeAt(b++)<<16|E.charCodeAt(b++)<<24;else for(w=0;16>w;++w)I[w]=E[b++]|E[b++]<<8|E[b++]<<16|E[b++]<<24;E=S.g[0],b=S.g[1],w=S.g[2];var k=S.g[3],_=E+(k^b&(w^k))+I[0]+3614090360&4294967295;E=b+(_<<7&4294967295|_>>>25),_=k+(w^E&(b^w))+I[1]+3905402710&4294967295,k=E+(_<<12&4294967295|_>>>20),_=w+(b^k&(E^b))+I[2]+606105819&4294967295,w=k+(_<<17&4294967295|_>>>15),_=b+(E^w&(k^E))+I[3]+3250441966&4294967295,b=w+(_<<22&4294967295|_>>>10),_=E+(k^b&(w^k))+I[4]+4118548399&4294967295,E=b+(_<<7&4294967295|_>>>25),_=k+(w^E&(b^w))+I[5]+1200080426&4294967295,k=E+(_<<12&4294967295|_>>>20),_=w+(b^k&(E^b))+I[6]+2821735955&4294967295,w=k+(_<<17&4294967295|_>>>15),_=b+(E^w&(k^E))+I[7]+4249261313&4294967295,b=w+(_<<22&4294967295|_>>>10),_=E+(k^b&(w^k))+I[8]+1770035416&4294967295,E=b+(_<<7&4294967295|_>>>25),_=k+(w^E&(b^w))+I[9]+2336552879&4294967295,k=E+(_<<12&4294967295|_>>>20),_=w+(b^k&(E^b))+I[10]+4294925233&4294967295,w=k+(_<<17&4294967295|_>>>15),_=b+(E^w&(k^E))+I[11]+2304563134&4294967295,b=w+(_<<22&4294967295|_>>>10),_=E+(k^b&(w^k))+I[12]+1804603682&4294967295,E=b+(_<<7&4294967295|_>>>25),_=k+(w^E&(b^w))+I[13]+4254626195&4294967295,k=E+(_<<12&4294967295|_>>>20),_=w+(b^k&(E^b))+I[14]+2792965006&4294967295,w=k+(_<<17&4294967295|_>>>15),_=b+(E^w&(k^E))+I[15]+1236535329&4294967295,b=w+(_<<22&4294967295|_>>>10),_=E+(w^k&(b^w))+I[1]+4129170786&4294967295,E=b+(_<<5&4294967295|_>>>27),_=k+(b^w&(E^b))+I[6]+3225465664&4294967295,k=E+(_<<9&4294967295|_>>>23),_=w+(E^b&(k^E))+I[11]+643717713&4294967295,w=k+(_<<14&4294967295|_>>>18),_=b+(k^E&(w^k))+I[0]+3921069994&4294967295,b=w+(_<<20&4294967295|_>>>12),_=E+(w^k&(b^w))+I[5]+3593408605&4294967295,E=b+(_<<5&4294967295|_>>>27),_=k+(b^w&(E^b))+I[10]+38016083&4294967295,k=E+(_<<9&4294967295|_>>>23),_=w+(E^b&(k^E))+I[15]+3634488961&4294967295,w=k+(_<<14&4294967295|_>>>18),_=b+(k^E&(w^k))+I[4]+3889429448&4294967295,b=w+(_<<20&4294967295|_>>>12),_=E+(w^k&(b^w))+I[9]+568446438&4294967295,E=b+(_<<5&4294967295|_>>>27),_=k+(b^w&(E^b))+I[14]+3275163606&4294967295,k=E+(_<<9&4294967295|_>>>23),_=w+(E^b&(k^E))+I[3]+4107603335&4294967295,w=k+(_<<14&4294967295|_>>>18),_=b+(k^E&(w^k))+I[8]+1163531501&4294967295,b=w+(_<<20&4294967295|_>>>12),_=E+(w^k&(b^w))+I[13]+2850285829&4294967295,E=b+(_<<5&4294967295|_>>>27),_=k+(b^w&(E^b))+I[2]+4243563512&4294967295,k=E+(_<<9&4294967295|_>>>23),_=w+(E^b&(k^E))+I[7]+1735328473&4294967295,w=k+(_<<14&4294967295|_>>>18),_=b+(k^E&(w^k))+I[12]+2368359562&4294967295,b=w+(_<<20&4294967295|_>>>12),_=E+(b^w^k)+I[5]+4294588738&4294967295,E=b+(_<<4&4294967295|_>>>28),_=k+(E^b^w)+I[8]+2272392833&4294967295,k=E+(_<<11&4294967295|_>>>21),_=w+(k^E^b)+I[11]+1839030562&4294967295,w=k+(_<<16&4294967295|_>>>16),_=b+(w^k^E)+I[14]+4259657740&4294967295,b=w+(_<<23&4294967295|_>>>9),_=E+(b^w^k)+I[1]+2763975236&4294967295,E=b+(_<<4&4294967295|_>>>28),_=k+(E^b^w)+I[4]+1272893353&4294967295,k=E+(_<<11&4294967295|_>>>21),_=w+(k^E^b)+I[7]+4139469664&4294967295,w=k+(_<<16&4294967295|_>>>16),_=b+(w^k^E)+I[10]+3200236656&4294967295,b=w+(_<<23&4294967295|_>>>9),_=E+(b^w^k)+I[13]+681279174&4294967295,E=b+(_<<4&4294967295|_>>>28),_=k+(E^b^w)+I[0]+3936430074&4294967295,k=E+(_<<11&4294967295|_>>>21),_=w+(k^E^b)+I[3]+3572445317&4294967295,w=k+(_<<16&4294967295|_>>>16),_=b+(w^k^E)+I[6]+76029189&4294967295,b=w+(_<<23&4294967295|_>>>9),_=E+(b^w^k)+I[9]+3654602809&4294967295,E=b+(_<<4&4294967295|_>>>28),_=k+(E^b^w)+I[12]+3873151461&4294967295,k=E+(_<<11&4294967295|_>>>21),_=w+(k^E^b)+I[15]+530742520&4294967295,w=k+(_<<16&4294967295|_>>>16),_=b+(w^k^E)+I[2]+3299628645&4294967295,b=w+(_<<23&4294967295|_>>>9),_=E+(w^(b|~k))+I[0]+4096336452&4294967295,E=b+(_<<6&4294967295|_>>>26),_=k+(b^(E|~w))+I[7]+1126891415&4294967295,k=E+(_<<10&4294967295|_>>>22),_=w+(E^(k|~b))+I[14]+2878612391&4294967295,w=k+(_<<15&4294967295|_>>>17),_=b+(k^(w|~E))+I[5]+4237533241&4294967295,b=w+(_<<21&4294967295|_>>>11),_=E+(w^(b|~k))+I[12]+1700485571&4294967295,E=b+(_<<6&4294967295|_>>>26),_=k+(b^(E|~w))+I[3]+2399980690&4294967295,k=E+(_<<10&4294967295|_>>>22),_=w+(E^(k|~b))+I[10]+4293915773&4294967295,w=k+(_<<15&4294967295|_>>>17),_=b+(k^(w|~E))+I[1]+2240044497&4294967295,b=w+(_<<21&4294967295|_>>>11),_=E+(w^(b|~k))+I[8]+1873313359&4294967295,E=b+(_<<6&4294967295|_>>>26),_=k+(b^(E|~w))+I[15]+4264355552&4294967295,k=E+(_<<10&4294967295|_>>>22),_=w+(E^(k|~b))+I[6]+2734768916&4294967295,w=k+(_<<15&4294967295|_>>>17),_=b+(k^(w|~E))+I[13]+1309151649&4294967295,b=w+(_<<21&4294967295|_>>>11),_=E+(w^(b|~k))+I[4]+4149444226&4294967295,E=b+(_<<6&4294967295|_>>>26),_=k+(b^(E|~w))+I[11]+3174756917&4294967295,k=E+(_<<10&4294967295|_>>>22),_=w+(E^(k|~b))+I[2]+718787259&4294967295,w=k+(_<<15&4294967295|_>>>17),_=b+(k^(w|~E))+I[9]+3951481745&4294967295,S.g[0]=S.g[0]+E&4294967295,S.g[1]=S.g[1]+(w+(_<<21&4294967295|_>>>11))&4294967295,S.g[2]=S.g[2]+w&4294967295,S.g[3]=S.g[3]+k&4294967295}r.prototype.u=function(S,E){E===void 0&&(E=S.length);for(var b=E-this.blockSize,I=this.B,w=this.h,k=0;k<E;){if(w==0)for(;k<=b;)s(this,S,k),k+=this.blockSize;if(typeof S=="string"){for(;k<E;)if(I[w++]=S.charCodeAt(k++),w==this.blockSize){s(this,I),w=0;break}}else for(;k<E;)if(I[w++]=S[k++],w==this.blockSize){s(this,I),w=0;break}}this.h=w,this.o+=E},r.prototype.v=function(){var S=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);S[0]=128;for(var E=1;E<S.length-8;++E)S[E]=0;var b=8*this.o;for(E=S.length-8;E<S.length;++E)S[E]=b&255,b/=256;for(this.u(S),S=Array(16),E=b=0;4>E;++E)for(var I=0;32>I;I+=8)S[b++]=this.g[E]>>>I&255;return S};function i(S,E){var b=c;return Object.prototype.hasOwnProperty.call(b,S)?b[S]:b[S]=E(S)}function o(S,E){this.h=E;for(var b=[],I=!0,w=S.length-1;0<=w;w--){var k=S[w]|0;I&&k==E||(b[w]=k,I=!1)}this.g=b}var c={};function l(S){return-128<=S&&128>S?i(S,function(E){return new o([E|0],0>E?-1:0)}):new o([S|0],0>S?-1:0)}function d(S){if(isNaN(S)||!isFinite(S))return g;if(0>S)return A(d(-S));for(var E=[],b=1,I=0;S>=b;I++)E[I]=S/b|0,b*=4294967296;return new o(E,0)}function f(S,E){if(S.length==0)throw Error("number format error: empty string");if(E=E||10,2>E||36<E)throw Error("radix out of range: "+E);if(S.charAt(0)=="-")return A(f(S.substring(1),E));if(0<=S.indexOf("-"))throw Error('number format error: interior "-" character');for(var b=d(Math.pow(E,8)),I=g,w=0;w<S.length;w+=8){var k=Math.min(8,S.length-w),_=parseInt(S.substring(w,w+k),E);8>k?(k=d(Math.pow(E,k)),I=I.j(k).add(d(_))):(I=I.j(b),I=I.add(d(_)))}return I}var g=l(0),m=l(1),v=l(16777216);n=o.prototype,n.m=function(){if(D(this))return-A(this).m();for(var S=0,E=1,b=0;b<this.g.length;b++){var I=this.i(b);S+=(0<=I?I:4294967296+I)*E,E*=4294967296}return S},n.toString=function(S){if(S=S||10,2>S||36<S)throw Error("radix out of range: "+S);if(R(this))return"0";if(D(this))return"-"+A(this).toString(S);for(var E=d(Math.pow(S,6)),b=this,I="";;){var w=G(b,E).g;b=x(b,w.j(E));var k=((0<b.g.length?b.g[0]:b.h)>>>0).toString(S);if(b=w,R(b))return k+I;for(;6>k.length;)k="0"+k;I=k+I}},n.i=function(S){return 0>S?0:S<this.g.length?this.g[S]:this.h};function R(S){if(S.h!=0)return!1;for(var E=0;E<S.g.length;E++)if(S.g[E]!=0)return!1;return!0}function D(S){return S.h==-1}n.l=function(S){return S=x(this,S),D(S)?-1:R(S)?0:1};function A(S){for(var E=S.g.length,b=[],I=0;I<E;I++)b[I]=~S.g[I];return new o(b,~S.h).add(m)}n.abs=function(){return D(this)?A(this):this},n.add=function(S){for(var E=Math.max(this.g.length,S.g.length),b=[],I=0,w=0;w<=E;w++){var k=I+(this.i(w)&65535)+(S.i(w)&65535),_=(k>>>16)+(this.i(w)>>>16)+(S.i(w)>>>16);I=_>>>16,k&=65535,_&=65535,b[w]=_<<16|k}return new o(b,b[b.length-1]&-2147483648?-1:0)};function x(S,E){return S.add(A(E))}n.j=function(S){if(R(this)||R(S))return g;if(D(this))return D(S)?A(this).j(A(S)):A(A(this).j(S));if(D(S))return A(this.j(A(S)));if(0>this.l(v)&&0>S.l(v))return d(this.m()*S.m());for(var E=this.g.length+S.g.length,b=[],I=0;I<2*E;I++)b[I]=0;for(I=0;I<this.g.length;I++)for(var w=0;w<S.g.length;w++){var k=this.i(I)>>>16,_=this.i(I)&65535,le=S.i(w)>>>16,ge=S.i(w)&65535;b[2*I+2*w]+=_*ge,N(b,2*I+2*w),b[2*I+2*w+1]+=k*ge,N(b,2*I+2*w+1),b[2*I+2*w+1]+=_*le,N(b,2*I+2*w+1),b[2*I+2*w+2]+=k*le,N(b,2*I+2*w+2)}for(I=0;I<E;I++)b[I]=b[2*I+1]<<16|b[2*I];for(I=E;I<2*E;I++)b[I]=0;return new o(b,0)};function N(S,E){for(;(S[E]&65535)!=S[E];)S[E+1]+=S[E]>>>16,S[E]&=65535,E++}function B(S,E){this.g=S,this.h=E}function G(S,E){if(R(E))throw Error("division by zero");if(R(S))return new B(g,g);if(D(S))return E=G(A(S),E),new B(A(E.g),A(E.h));if(D(E))return E=G(S,A(E)),new B(A(E.g),E.h);if(30<S.g.length){if(D(S)||D(E))throw Error("slowDivide_ only works with positive integers.");for(var b=m,I=E;0>=I.l(S);)b=te(b),I=te(I);var w=H(b,1),k=H(I,1);for(I=H(I,2),b=H(b,2);!R(I);){var _=k.add(I);0>=_.l(S)&&(w=w.add(b),k=_),I=H(I,1),b=H(b,1)}return E=x(S,w.j(E)),new B(w,E)}for(w=g;0<=S.l(E);){for(b=Math.max(1,Math.floor(S.m()/E.m())),I=Math.ceil(Math.log(b)/Math.LN2),I=48>=I?1:Math.pow(2,I-48),k=d(b),_=k.j(E);D(_)||0<_.l(S);)b-=I,k=d(b),_=k.j(E);R(k)&&(k=m),w=w.add(k),S=x(S,_)}return new B(w,S)}n.A=function(S){return G(this,S).h},n.and=function(S){for(var E=Math.max(this.g.length,S.g.length),b=[],I=0;I<E;I++)b[I]=this.i(I)&S.i(I);return new o(b,this.h&S.h)},n.or=function(S){for(var E=Math.max(this.g.length,S.g.length),b=[],I=0;I<E;I++)b[I]=this.i(I)|S.i(I);return new o(b,this.h|S.h)},n.xor=function(S){for(var E=Math.max(this.g.length,S.g.length),b=[],I=0;I<E;I++)b[I]=this.i(I)^S.i(I);return new o(b,this.h^S.h)};function te(S){for(var E=S.g.length+1,b=[],I=0;I<E;I++)b[I]=S.i(I)<<1|S.i(I-1)>>>31;return new o(b,S.h)}function H(S,E){var b=E>>5;E%=32;for(var I=S.g.length-b,w=[],k=0;k<I;k++)w[k]=0<E?S.i(k+b)>>>E|S.i(k+b+1)<<32-E:S.i(k+b);return new o(w,S.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,$d=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=f,nr=o}).apply(typeof Mu<"u"?Mu:typeof self<"u"?self:typeof window<"u"?window:{});var ki=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var jd,As,zd,$i,Ba,qd,Wd,Hd;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,h,p){return a==Array.prototype||a==Object.prototype||(a[h]=p.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof ki=="object"&&ki];for(var h=0;h<a.length;++h){var p=a[h];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var r=t(this);function s(a,h){if(h)e:{var p=r;a=a.split(".");for(var y=0;y<a.length-1;y++){var P=a[y];if(!(P in p))break e;p=p[P]}a=a[a.length-1],y=p[a],h=h(y),h!=y&&h!=null&&e(p,a,{configurable:!0,writable:!0,value:h})}}function i(a,h){a instanceof String&&(a+="");var p=0,y=!1,P={next:function(){if(!y&&p<a.length){var C=p++;return{value:h(C,a[C]),done:!1}}return y=!0,{done:!0,value:void 0}}};return P[Symbol.iterator]=function(){return P},P}s("Array.prototype.values",function(a){return a||function(){return i(this,function(h,p){return p})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},c=this||self;function l(a){var h=typeof a;return h=h!="object"?h:a?Array.isArray(a)?"array":h:"null",h=="array"||h=="object"&&typeof a.length=="number"}function d(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function f(a,h,p){return a.call.apply(a.bind,arguments)}function g(a,h,p){if(!a)throw Error();if(2<arguments.length){var y=Array.prototype.slice.call(arguments,2);return function(){var P=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(P,y),a.apply(h,P)}}return function(){return a.apply(h,arguments)}}function m(a,h,p){return m=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:g,m.apply(null,arguments)}function v(a,h){var p=Array.prototype.slice.call(arguments,1);return function(){var y=p.slice();return y.push.apply(y,arguments),a.apply(this,y)}}function R(a,h){function p(){}p.prototype=h.prototype,a.aa=h.prototype,a.prototype=new p,a.prototype.constructor=a,a.Qb=function(y,P,C){for(var U=Array(arguments.length-2),be=2;be<arguments.length;be++)U[be-2]=arguments[be];return h.prototype[P].apply(y,U)}}function D(a){const h=a.length;if(0<h){const p=Array(h);for(let y=0;y<h;y++)p[y]=a[y];return p}return[]}function A(a,h){for(let p=1;p<arguments.length;p++){const y=arguments[p];if(l(y)){const P=a.length||0,C=y.length||0;a.length=P+C;for(let U=0;U<C;U++)a[P+U]=y[U]}else a.push(y)}}class x{constructor(h,p){this.i=h,this.j=p,this.h=0,this.g=null}get(){let h;return 0<this.h?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function N(a){return/^[\s\xa0]*$/.test(a)}function B(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function G(a){return G[" "](a),a}G[" "]=function(){};var te=B().indexOf("Gecko")!=-1&&!(B().toLowerCase().indexOf("webkit")!=-1&&B().indexOf("Edge")==-1)&&!(B().indexOf("Trident")!=-1||B().indexOf("MSIE")!=-1)&&B().indexOf("Edge")==-1;function H(a,h,p){for(const y in a)h.call(p,a[y],y,a)}function S(a,h){for(const p in a)h.call(void 0,a[p],p,a)}function E(a){const h={};for(const p in a)h[p]=a[p];return h}const b="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function I(a,h){let p,y;for(let P=1;P<arguments.length;P++){y=arguments[P];for(p in y)a[p]=y[p];for(let C=0;C<b.length;C++)p=b[C],Object.prototype.hasOwnProperty.call(y,p)&&(a[p]=y[p])}}function w(a){var h=1;a=a.split(":");const p=[];for(;0<h&&a.length;)p.push(a.shift()),h--;return a.length&&p.push(a.join(":")),p}function k(a){c.setTimeout(()=>{throw a},0)}function _(){var a=Ot;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class le{constructor(){this.h=this.g=null}add(h,p){const y=ge.get();y.set(h,p),this.h?this.h.next=y:this.g=y,this.h=y}}var ge=new x(()=>new qe,a=>a.reset());class qe{constructor(){this.next=this.g=this.h=null}set(h,p){this.h=h,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let Be,Je=!1,Ot=new le,Et=()=>{const a=c.Promise.resolve(void 0);Be=()=>{a.then($)}};var $=()=>{for(var a;a=_();){try{a.h.call(a.g)}catch(p){k(p)}var h=ge;h.j(a),100>h.h&&(h.h++,a.next=h.g,h.g=a)}Je=!1};function Z(){this.s=this.s,this.C=this.C}Z.prototype.s=!1,Z.prototype.ma=function(){this.s||(this.s=!0,this.N())},Z.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function oe(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}oe.prototype.h=function(){this.defaultPrevented=!0};var ae=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const p=()=>{};c.addEventListener("test",p,h),c.removeEventListener("test",p,h)}catch{}return a}();function dt(a,h){if(oe.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var p=this.type=a.type,y=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget){if(te){e:{try{G(h.nodeName);var P=!0;break e}catch{}P=!1}P||(h=null)}}else p=="mouseover"?h=a.fromElement:p=="mouseout"&&(h=a.toElement);this.relatedTarget=h,y?(this.clientX=y.clientX!==void 0?y.clientX:y.pageX,this.clientY=y.clientY!==void 0?y.clientY:y.pageY,this.screenX=y.screenX||0,this.screenY=y.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:ft[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&dt.aa.h.call(this)}}R(dt,oe);var ft={2:"touch",3:"pen",4:"mouse"};dt.prototype.h=function(){dt.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var ye="closure_listenable_"+(1e6*Math.random()|0),Ze=0;function et(a,h,p,y,P){this.listener=a,this.proxy=null,this.src=h,this.type=p,this.capture=!!y,this.ha=P,this.key=++Ze,this.da=this.fa=!1}function Dt(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function qt(a){this.src=a,this.g={},this.h=0}qt.prototype.add=function(a,h,p,y,P){var C=a.toString();a=this.g[C],a||(a=this.g[C]=[],this.h++);var U=gr(a,h,y,P);return-1<U?(h=a[U],p||(h.fa=!1)):(h=new et(h,this.src,C,!!y,P),h.fa=p,a.push(h)),h};function qn(a,h){var p=h.type;if(p in a.g){var y=a.g[p],P=Array.prototype.indexOf.call(y,h,void 0),C;(C=0<=P)&&Array.prototype.splice.call(y,P,1),C&&(Dt(h),a.g[p].length==0&&(delete a.g[p],a.h--))}}function gr(a,h,p,y){for(var P=0;P<a.length;++P){var C=a[P];if(!C.da&&C.listener==h&&C.capture==!!p&&C.ha==y)return P}return-1}var ns="closure_lm_"+(1e6*Math.random()|0),_r={};function Ne(a,h,p,y,P){if(Array.isArray(h)){for(var C=0;C<h.length;C++)Ne(a,h[C],p,y,P);return null}return p=Ht(p),a&&a[ye]?a.K(h,p,d(y)?!!y.capture:!1,P):rs(a,h,p,!1,y,P)}function rs(a,h,p,y,P,C){if(!h)throw Error("Invalid event type");var U=d(P)?!!P.capture:!!P,be=ss(a);if(be||(a[ns]=be=new qt(a)),p=be.add(h,p,y,U,C),p.proxy)return p;if(y=pt(),p.proxy=y,y.src=a,y.listener=p,a.addEventListener)ae||(P=U),P===void 0&&(P=!1),a.addEventListener(h.toString(),y,P);else if(a.attachEvent)a.attachEvent(yr(h.toString()),y);else if(a.addListener&&a.removeListener)a.addListener(y);else throw Error("addEventListener and attachEvent are unavailable.");return p}function pt(){function a(p){return h.call(a.src,a.listener,p)}const h=hi;return a}function Rt(a,h,p,y,P){if(Array.isArray(h))for(var C=0;C<h.length;C++)Rt(a,h[C],p,y,P);else y=d(y)?!!y.capture:!!y,p=Ht(p),a&&a[ye]?(a=a.i,h=String(h).toString(),h in a.g&&(C=a.g[h],p=gr(C,p,y,P),-1<p&&(Dt(C[p]),Array.prototype.splice.call(C,p,1),C.length==0&&(delete a.g[h],a.h--)))):a&&(a=ss(a))&&(h=a.g[h.toString()],a=-1,h&&(a=gr(h,p,y,P)),(p=-1<a?h[a]:null)&&Wt(p))}function Wt(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[ye])qn(h.i,a);else{var p=a.type,y=a.proxy;h.removeEventListener?h.removeEventListener(p,y,a.capture):h.detachEvent?h.detachEvent(yr(p),y):h.addListener&&h.removeListener&&h.removeListener(y),(p=ss(h))?(qn(p,a),p.h==0&&(p.src=null,h[ns]=null)):Dt(a)}}}function yr(a){return a in _r?_r[a]:_r[a]="on"+a}function hi(a,h){if(a.da)a=!0;else{h=new dt(h,this);var p=a.listener,y=a.ha||a.src;a.fa&&Wt(a),a=p.call(y,h)}return a}function ss(a){return a=a[ns],a instanceof qt?a:null}var kt="__closure_events_fn_"+(1e9*Math.random()>>>0);function Ht(a){return typeof a=="function"?a:(a[kt]||(a[kt]=function(h){return a.handleEvent(h)}),a[kt])}function fe(){Z.call(this),this.i=new qt(this),this.M=this,this.F=null}R(fe,Z),fe.prototype[ye]=!0,fe.prototype.removeEventListener=function(a,h,p,y){Rt(this,a,h,p,y)};function ve(a,h){var p,y=a.F;if(y)for(p=[];y;y=y.F)p.push(y);if(a=a.M,y=h.type||h,typeof h=="string")h=new oe(h,a);else if(h instanceof oe)h.target=h.target||a;else{var P=h;h=new oe(y,a),I(h,P)}if(P=!0,p)for(var C=p.length-1;0<=C;C--){var U=h.g=p[C];P=mn(U,y,!0,h)&&P}if(U=h.g=a,P=mn(U,y,!0,h)&&P,P=mn(U,y,!1,h)&&P,p)for(C=0;C<p.length;C++)U=h.g=p[C],P=mn(U,y,!1,h)&&P}fe.prototype.N=function(){if(fe.aa.N.call(this),this.i){var a=this.i,h;for(h in a.g){for(var p=a.g[h],y=0;y<p.length;y++)Dt(p[y]);delete a.g[h],a.h--}}this.F=null},fe.prototype.K=function(a,h,p,y){return this.i.add(String(a),h,!1,p,y)},fe.prototype.L=function(a,h,p,y){return this.i.add(String(a),h,!0,p,y)};function mn(a,h,p,y){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();for(var P=!0,C=0;C<h.length;++C){var U=h[C];if(U&&!U.da&&U.capture==p){var be=U.listener,We=U.ha||U.src;U.fa&&qn(a.i,U),P=be.call(We,y)!==!1&&P}}return P&&!y.defaultPrevented}function vr(a,h,p){if(typeof a=="function")p&&(a=m(a,p));else if(a&&typeof a.handleEvent=="function")a=m(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(h)?-1:c.setTimeout(a,h||0)}function De(a){a.g=vr(()=>{a.g=null,a.i&&(a.i=!1,De(a))},a.l);const h=a.h;a.h=null,a.m.apply(null,h)}class Er extends Z{constructor(h,p){super(),this.m=h,this.l=p,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:De(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function gn(a){Z.call(this),this.h=a,this.g={}}R(gn,Z);var Wn=[];function is(a){H(a.g,function(h,p){this.g.hasOwnProperty(p)&&Wt(h)},a),a.g={}}gn.prototype.N=function(){gn.aa.N.call(this),is(this)},gn.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var os=c.JSON.stringify,_n=c.JSON.parse,bt=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function Gt(){}Gt.prototype.h=null;function Hn(a){return a.h||(a.h=a.i())}function br(){}var yn={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function as(){oe.call(this,"d")}R(as,oe);function vn(){oe.call(this,"c")}R(vn,oe);var wt={},cs=null;function Q(){return cs=cs||new fe}wt.La="serverreachability";function ls(a){oe.call(this,wt.La,a)}R(ls,oe);function Tt(a){const h=Q();ve(h,new ls(h))}wt.STAT_EVENT="statevent";function di(a,h){oe.call(this,wt.STAT_EVENT,a),this.stat=h}R(di,oe);function $e(a){const h=Q();ve(h,new di(h,a))}wt.Ma="timingevent";function En(a,h){oe.call(this,wt.Ma,a),this.size=h}R(En,oe);function Kt(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},h)}function Qt(){this.g=!0}Qt.prototype.xa=function(){this.g=!1};function fi(a,h,p,y,P,C){a.info(function(){if(a.g)if(C)for(var U="",be=C.split("&"),We=0;We<be.length;We++){var pe=be[We].split("=");if(1<pe.length){var tt=pe[0];pe=pe[1];var nt=tt.split("_");U=2<=nt.length&&nt[1]=="type"?U+(tt+"="+pe+"&"):U+(tt+"=redacted&")}}else U=null;else U=C;return"XMLHTTP REQ ("+y+") [attempt "+P+"]: "+h+`
`+p+`
`+U})}function us(a,h,p,y,P,C,U){a.info(function(){return"XMLHTTP RESP ("+y+") [ attempt "+P+"]: "+h+`
`+p+`
`+C+" "+U})}function Yt(a,h,p,y){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+sa(a,p)+(y?" "+y:"")})}function It(a,h){a.info(function(){return"TIMEOUT: "+h})}Qt.prototype.info=function(){};function sa(a,h){if(!a.g)return h;if(!h)return null;try{var p=JSON.parse(h);if(p){for(a=0;a<p.length;a++)if(Array.isArray(p[a])){var y=p[a];if(!(2>y.length)){var P=y[1];if(Array.isArray(P)&&!(1>P.length)){var C=P[0];if(C!="noop"&&C!="stop"&&C!="close")for(var U=1;U<P.length;U++)P[U]=""}}}}return os(p)}catch{return h}}var bn={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},wr={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Tr;function Gn(){}R(Gn,Gt),Gn.prototype.g=function(){return new XMLHttpRequest},Gn.prototype.i=function(){return{}},Tr=new Gn;function ct(a,h,p,y){this.j=a,this.i=h,this.l=p,this.R=y||1,this.U=new gn(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new hs}function hs(){this.i=null,this.g="",this.h=!1}var Lt={},Kn={};function Ir(a,h,p){a.L=1,a.v=yi(Xt(h)),a.m=p,a.P=!0,pi(a,null)}function pi(a,h){a.F=Date.now(),Mt(a),a.A=Xt(a.v);var p=a.A,y=a.R;Array.isArray(y)||(y=[String(y)]),Fl(p.i,"t",y),a.C=0,p=a.j.J,a.h=new hs,a.g=nu(a.j,p?h:null,!a.m),0<a.O&&(a.M=new Er(m(a.Y,a,a.g),a.O)),h=a.U,p=a.g,y=a.ca;var P="readystatechange";Array.isArray(P)||(P&&(Wn[0]=P.toString()),P=Wn);for(var C=0;C<P.length;C++){var U=Ne(p,P[C],y||h.handleEvent,!1,h.h||h);if(!U)break;h.g[U.key]=U}h=a.H?E(a.H):{},a.m?(a.u||(a.u="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,h)):(a.u="GET",a.g.ea(a.A,a.u,null,h)),Tt(),fi(a.i,a.u,a.A,a.l,a.R,a.m)}ct.prototype.ca=function(a){a=a.target;const h=this.M;h&&Jt(a)==3?h.j():this.Y(a)},ct.prototype.Y=function(a){try{if(a==this.g)e:{const nt=Jt(this.g);var h=this.g.Ba();const Rr=this.g.Z();if(!(3>nt)&&(nt!=3||this.g&&(this.h.h||this.g.oa()||Wl(this.g)))){this.J||nt!=4||h==7||(h==8||0>=Rr?Tt(3):Tt(2)),xt(this);var p=this.g.Z();this.X=p;t:if(mi(this)){var y=Wl(this.g);a="";var P=y.length,C=Jt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){O(this),T(this);var U="";break t}this.h.i=new c.TextDecoder}for(h=0;h<P;h++)this.h.h=!0,a+=this.h.i.decode(y[h],{stream:!(C&&h==P-1)});y.length=0,this.h.g+=a,this.C=0,U=this.h.g}else U=this.g.oa();if(this.o=p==200,us(this.i,this.u,this.A,this.l,this.R,nt,p),this.o){if(this.T&&!this.K){t:{if(this.g){var be,We=this.g;if((be=We.g?We.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!N(be)){var pe=be;break t}}pe=null}if(p=pe)Yt(this.i,this.l,p,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,z(this,p);else{this.o=!1,this.s=3,$e(12),O(this),T(this);break e}}if(this.P){p=!0;let Vt;for(;!this.J&&this.C<U.length;)if(Vt=ia(this,U),Vt==Kn){nt==4&&(this.s=4,$e(14),p=!1),Yt(this.i,this.l,null,"[Incomplete Response]");break}else if(Vt==Lt){this.s=4,$e(15),Yt(this.i,this.l,U,"[Invalid Chunk]"),p=!1;break}else Yt(this.i,this.l,Vt,null),z(this,Vt);if(mi(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),nt!=4||U.length!=0||this.h.h||(this.s=1,$e(16),p=!1),this.o=this.o&&p,!p)Yt(this.i,this.l,U,"[Invalid Chunked Response]"),O(this),T(this);else if(0<U.length&&!this.W){this.W=!0;var tt=this.j;tt.g==this&&tt.ba&&!tt.M&&(tt.j.info("Great, no buffering proxy detected. Bytes received: "+U.length),ha(tt),tt.M=!0,$e(11))}}else Yt(this.i,this.l,U,null),z(this,U);nt==4&&O(this),this.o&&!this.J&&(nt==4?Jl(this.j,this):(this.o=!1,Mt(this)))}else jm(this.g),p==400&&0<U.indexOf("Unknown SID")?(this.s=3,$e(12)):(this.s=0,$e(13)),O(this),T(this)}}}catch{}finally{}};function mi(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function ia(a,h){var p=a.C,y=h.indexOf(`
`,p);return y==-1?Kn:(p=Number(h.substring(p,y)),isNaN(p)?Lt:(y+=1,y+p>h.length?Kn:(h=h.slice(y,y+p),a.C=y+p,h)))}ct.prototype.cancel=function(){this.J=!0,O(this)};function Mt(a){a.S=Date.now()+a.I,ds(a,a.I)}function ds(a,h){if(a.B!=null)throw Error("WatchDog timer not null");a.B=Kt(m(a.ba,a),h)}function xt(a){a.B&&(c.clearTimeout(a.B),a.B=null)}ct.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(It(this.i,this.A),this.L!=2&&(Tt(),$e(17)),O(this),this.s=2,T(this)):ds(this,this.S-a)};function T(a){a.j.G==0||a.J||Jl(a.j,a)}function O(a){xt(a);var h=a.M;h&&typeof h.ma=="function"&&h.ma(),a.M=null,is(a.U),a.g&&(h=a.g,a.g=null,h.abort(),h.ma())}function z(a,h){try{var p=a.j;if(p.G!=0&&(p.g==a||oa(p.h,a))){if(!a.K&&oa(p.h,a)&&p.G==3){try{var y=p.Da.g.parse(h)}catch{y=null}if(Array.isArray(y)&&y.length==3){var P=y;if(P[0]==0){e:if(!p.u){if(p.g)if(p.g.F+3e3<a.F)Ii(p),wi(p);else break e;ua(p),$e(18)}}else p.za=P[1],0<p.za-p.T&&37500>P[2]&&p.F&&p.v==0&&!p.C&&(p.C=Kt(m(p.Za,p),6e3));if(1>=Pl(p.h)&&p.ca){try{p.ca()}catch{}p.ca=void 0}}else Xn(p,11)}else if((a.K||p.g==a)&&Ii(p),!N(h))for(P=p.Da.g.parse(h),h=0;h<P.length;h++){let pe=P[h];if(p.T=pe[0],pe=pe[1],p.G==2)if(pe[0]=="c"){p.K=pe[1],p.ia=pe[2];const tt=pe[3];tt!=null&&(p.la=tt,p.j.info("VER="+p.la));const nt=pe[4];nt!=null&&(p.Aa=nt,p.j.info("SVER="+p.Aa));const Rr=pe[5];Rr!=null&&typeof Rr=="number"&&0<Rr&&(y=1.5*Rr,p.L=y,p.j.info("backChannelRequestTimeoutMs_="+y)),y=p;const Vt=a.g;if(Vt){const Si=Vt.g?Vt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Si){var C=y.h;C.g||Si.indexOf("spdy")==-1&&Si.indexOf("quic")==-1&&Si.indexOf("h2")==-1||(C.j=C.l,C.g=new Set,C.h&&(aa(C,C.h),C.h=null))}if(y.D){const da=Vt.g?Vt.g.getResponseHeader("X-HTTP-Session-Id"):null;da&&(y.ya=da,Ie(y.I,y.D,da))}}p.G=3,p.l&&p.l.ua(),p.ba&&(p.R=Date.now()-a.F,p.j.info("Handshake RTT: "+p.R+"ms")),y=p;var U=a;if(y.qa=tu(y,y.J?y.ia:null,y.W),U.K){Cl(y.h,U);var be=U,We=y.L;We&&(be.I=We),be.B&&(xt(be),Mt(be)),y.g=U}else Yl(y);0<p.i.length&&Ti(p)}else pe[0]!="stop"&&pe[0]!="close"||Xn(p,7);else p.G==3&&(pe[0]=="stop"||pe[0]=="close"?pe[0]=="stop"?Xn(p,7):la(p):pe[0]!="noop"&&p.l&&p.l.ta(pe),p.v=0)}}Tt(4)}catch{}}var Qn=class{constructor(a,h){this.g=a,this.map=h}};function Rl(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function kl(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Pl(a){return a.h?1:a.g?a.g.size:0}function oa(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function aa(a,h){a.g?a.g.add(h):a.h=h}function Cl(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}Rl.prototype.cancel=function(){if(this.i=Dl(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function Dl(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let h=a.i;for(const p of a.g.values())h=h.concat(p.D);return h}return D(a.i)}function Rm(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(l(a)){for(var h=[],p=a.length,y=0;y<p;y++)h.push(a[y]);return h}h=[],p=0;for(y in a)h[p++]=a[y];return h}function km(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(l(a)||typeof a=="string"){var h=[];a=a.length;for(var p=0;p<a;p++)h.push(p);return h}h=[],p=0;for(const y in a)h[p++]=y;return h}}}function Ml(a,h){if(a.forEach&&typeof a.forEach=="function")a.forEach(h,void 0);else if(l(a)||typeof a=="string")Array.prototype.forEach.call(a,h,void 0);else for(var p=km(a),y=Rm(a),P=y.length,C=0;C<P;C++)h.call(void 0,y[C],p&&p[C],a)}var Vl=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Pm(a,h){if(a){a=a.split("&");for(var p=0;p<a.length;p++){var y=a[p].indexOf("="),P=null;if(0<=y){var C=a[p].substring(0,y);P=a[p].substring(y+1)}else C=a[p];h(C,P?decodeURIComponent(P.replace(/\+/g," ")):"")}}}function Yn(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof Yn){this.h=a.h,gi(this,a.j),this.o=a.o,this.g=a.g,_i(this,a.s),this.l=a.l;var h=a.i,p=new ms;p.i=h.i,h.g&&(p.g=new Map(h.g),p.h=h.h),Nl(this,p),this.m=a.m}else a&&(h=String(a).match(Vl))?(this.h=!1,gi(this,h[1]||"",!0),this.o=fs(h[2]||""),this.g=fs(h[3]||"",!0),_i(this,h[4]),this.l=fs(h[5]||"",!0),Nl(this,h[6]||"",!0),this.m=fs(h[7]||"")):(this.h=!1,this.i=new ms(null,this.h))}Yn.prototype.toString=function(){var a=[],h=this.j;h&&a.push(ps(h,Ol,!0),":");var p=this.g;return(p||h=="file")&&(a.push("//"),(h=this.o)&&a.push(ps(h,Ol,!0),"@"),a.push(encodeURIComponent(String(p)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.s,p!=null&&a.push(":",String(p))),(p=this.l)&&(this.g&&p.charAt(0)!="/"&&a.push("/"),a.push(ps(p,p.charAt(0)=="/"?Mm:Dm,!0))),(p=this.i.toString())&&a.push("?",p),(p=this.m)&&a.push("#",ps(p,Nm)),a.join("")};function Xt(a){return new Yn(a)}function gi(a,h,p){a.j=p?fs(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function _i(a,h){if(h){if(h=Number(h),isNaN(h)||0>h)throw Error("Bad port number "+h);a.s=h}else a.s=null}function Nl(a,h,p){h instanceof ms?(a.i=h,Om(a.i,a.h)):(p||(h=ps(h,Vm)),a.i=new ms(h,a.h))}function Ie(a,h,p){a.i.set(h,p)}function yi(a){return Ie(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function fs(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function ps(a,h,p){return typeof a=="string"?(a=encodeURI(a).replace(h,Cm),p&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Cm(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Ol=/[#\/\?@]/g,Dm=/[#\?:]/g,Mm=/[#\?]/g,Vm=/[#\?@]/g,Nm=/#/g;function ms(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function wn(a){a.g||(a.g=new Map,a.h=0,a.i&&Pm(a.i,function(h,p){a.add(decodeURIComponent(h.replace(/\+/g," ")),p)}))}n=ms.prototype,n.add=function(a,h){wn(this),this.i=null,a=Ar(this,a);var p=this.g.get(a);return p||this.g.set(a,p=[]),p.push(h),this.h+=1,this};function Ll(a,h){wn(a),h=Ar(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function xl(a,h){return wn(a),h=Ar(a,h),a.g.has(h)}n.forEach=function(a,h){wn(this),this.g.forEach(function(p,y){p.forEach(function(P){a.call(h,P,y,this)},this)},this)},n.na=function(){wn(this);const a=Array.from(this.g.values()),h=Array.from(this.g.keys()),p=[];for(let y=0;y<h.length;y++){const P=a[y];for(let C=0;C<P.length;C++)p.push(h[y])}return p},n.V=function(a){wn(this);let h=[];if(typeof a=="string")xl(this,a)&&(h=h.concat(this.g.get(Ar(this,a))));else{a=Array.from(this.g.values());for(let p=0;p<a.length;p++)h=h.concat(a[p])}return h},n.set=function(a,h){return wn(this),this.i=null,a=Ar(this,a),xl(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},n.get=function(a,h){return a?(a=this.V(a),0<a.length?String(a[0]):h):h};function Fl(a,h,p){Ll(a,h),0<p.length&&(a.i=null,a.g.set(Ar(a,h),D(p)),a.h+=p.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],h=Array.from(this.g.keys());for(var p=0;p<h.length;p++){var y=h[p];const C=encodeURIComponent(String(y)),U=this.V(y);for(y=0;y<U.length;y++){var P=C;U[y]!==""&&(P+="="+encodeURIComponent(String(U[y]))),a.push(P)}}return this.i=a.join("&")};function Ar(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function Om(a,h){h&&!a.j&&(wn(a),a.i=null,a.g.forEach(function(p,y){var P=y.toLowerCase();y!=P&&(Ll(this,y),Fl(this,P,p))},a)),a.j=h}function Lm(a,h){const p=new Qt;if(c.Image){const y=new Image;y.onload=v(Tn,p,"TestLoadImage: loaded",!0,h,y),y.onerror=v(Tn,p,"TestLoadImage: error",!1,h,y),y.onabort=v(Tn,p,"TestLoadImage: abort",!1,h,y),y.ontimeout=v(Tn,p,"TestLoadImage: timeout",!1,h,y),c.setTimeout(function(){y.ontimeout&&y.ontimeout()},1e4),y.src=a}else h(!1)}function xm(a,h){const p=new Qt,y=new AbortController,P=setTimeout(()=>{y.abort(),Tn(p,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:y.signal}).then(C=>{clearTimeout(P),C.ok?Tn(p,"TestPingServer: ok",!0,h):Tn(p,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(P),Tn(p,"TestPingServer: error",!1,h)})}function Tn(a,h,p,y,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),y(p)}catch{}}function Fm(){this.g=new bt}function Um(a,h,p){const y=p||"";try{Ml(a,function(P,C){let U=P;d(P)&&(U=os(P)),h.push(y+C+"="+encodeURIComponent(U))})}catch(P){throw h.push(y+"type="+encodeURIComponent("_badmap")),P}}function vi(a){this.l=a.Ub||null,this.j=a.eb||!1}R(vi,Gt),vi.prototype.g=function(){return new Ei(this.l,this.j)},vi.prototype.i=function(a){return function(){return a}}({});function Ei(a,h){fe.call(this),this.D=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}R(Ei,fe),n=Ei.prototype,n.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=h,this.readyState=1,_s(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const h={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(h.body=a),(this.D||c).fetch(new Request(this.A,h)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,gs(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,_s(this)),this.g&&(this.readyState=3,_s(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Ul(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function Ul(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.v.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?gs(this):_s(this),this.readyState==3&&Ul(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,gs(this))},n.Qa=function(a){this.g&&(this.response=a,gs(this))},n.ga=function(){this.g&&gs(this)};function gs(a){a.readyState=4,a.l=null,a.j=null,a.v=null,_s(a)}n.setRequestHeader=function(a,h){this.u.append(a,h)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],h=this.h.entries();for(var p=h.next();!p.done;)p=p.value,a.push(p[0]+": "+p[1]),p=h.next();return a.join(`\r
`)};function _s(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Ei.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function Bl(a){let h="";return H(a,function(p,y){h+=y,h+=":",h+=p,h+=`\r
`}),h}function ca(a,h,p){e:{for(y in p){var y=!1;break e}y=!0}y||(p=Bl(p),typeof a=="string"?p!=null&&encodeURIComponent(String(p)):Ie(a,h,p))}function Pe(a){fe.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}R(Pe,fe);var Bm=/^https?$/i,$m=["POST","PUT"];n=Pe.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,h,p,y){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Tr.g(),this.v=this.o?Hn(this.o):Hn(Tr),this.g.onreadystatechange=m(this.Ea,this);try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(C){$l(this,C);return}if(a=p||"",p=new Map(this.headers),y)if(Object.getPrototypeOf(y)===Object.prototype)for(var P in y)p.set(P,y[P]);else if(typeof y.keys=="function"&&typeof y.get=="function")for(const C of y.keys())p.set(C,y.get(C));else throw Error("Unknown input type for opt_headers: "+String(y));y=Array.from(p.keys()).find(C=>C.toLowerCase()=="content-type"),P=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call($m,h,void 0))||y||P||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[C,U]of p)this.g.setRequestHeader(C,U);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{ql(this),this.u=!0,this.g.send(a),this.u=!1}catch(C){$l(this,C)}};function $l(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.m=5,jl(a),bi(a)}function jl(a){a.A||(a.A=!0,ve(a,"complete"),ve(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,ve(this,"complete"),ve(this,"abort"),bi(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),bi(this,!0)),Pe.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?zl(this):this.bb())},n.bb=function(){zl(this)};function zl(a){if(a.h&&typeof o<"u"&&(!a.v[1]||Jt(a)!=4||a.Z()!=2)){if(a.u&&Jt(a)==4)vr(a.Ea,0,a);else if(ve(a,"readystatechange"),Jt(a)==4){a.h=!1;try{const U=a.Z();e:switch(U){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var p;if(!(p=h)){var y;if(y=U===0){var P=String(a.D).match(Vl)[1]||null;!P&&c.self&&c.self.location&&(P=c.self.location.protocol.slice(0,-1)),y=!Bm.test(P?P.toLowerCase():"")}p=y}if(p)ve(a,"complete"),ve(a,"success");else{a.m=6;try{var C=2<Jt(a)?a.g.statusText:""}catch{C=""}a.l=C+" ["+a.Z()+"]",jl(a)}}finally{bi(a)}}}}function bi(a,h){if(a.g){ql(a);const p=a.g,y=a.v[0]?()=>{}:null;a.g=null,a.v=null,h||ve(a,"ready");try{p.onreadystatechange=y}catch{}}}function ql(a){a.I&&(c.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function Jt(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<Jt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),_n(h)}};function Wl(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function jm(a){const h={};a=(a.g&&2<=Jt(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let y=0;y<a.length;y++){if(N(a[y]))continue;var p=w(a[y]);const P=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();const C=h[P]||[];h[P]=C,C.push(p)}S(h,function(y){return y.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function ys(a,h,p){return p&&p.internalChannelParams&&p.internalChannelParams[a]||h}function Hl(a){this.Aa=0,this.i=[],this.j=new Qt,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=ys("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=ys("baseRetryDelayMs",5e3,a),this.cb=ys("retryDelaySeedMs",1e4,a),this.Wa=ys("forwardChannelMaxRetries",2,a),this.wa=ys("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new Rl(a&&a.concurrentRequestLimit),this.Da=new Fm,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Hl.prototype,n.la=8,n.G=1,n.connect=function(a,h,p,y){$e(0),this.W=a,this.H=h||{},p&&y!==void 0&&(this.H.OSID=p,this.H.OAID=y),this.F=this.X,this.I=tu(this,null,this.W),Ti(this)};function la(a){if(Gl(a),a.G==3){var h=a.U++,p=Xt(a.I);if(Ie(p,"SID",a.K),Ie(p,"RID",h),Ie(p,"TYPE","terminate"),vs(a,p),h=new ct(a,a.j,h),h.L=2,h.v=yi(Xt(p)),p=!1,c.navigator&&c.navigator.sendBeacon)try{p=c.navigator.sendBeacon(h.v.toString(),"")}catch{}!p&&c.Image&&(new Image().src=h.v,p=!0),p||(h.g=nu(h.j,null),h.g.ea(h.v)),h.F=Date.now(),Mt(h)}eu(a)}function wi(a){a.g&&(ha(a),a.g.cancel(),a.g=null)}function Gl(a){wi(a),a.u&&(c.clearTimeout(a.u),a.u=null),Ii(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function Ti(a){if(!kl(a.h)&&!a.s){a.s=!0;var h=a.Ga;Be||Et(),Je||(Be(),Je=!0),Ot.add(h,a),a.B=0}}function zm(a,h){return Pl(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=h.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=Kt(m(a.Ga,a,h),Zl(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const P=new ct(this,this.j,a);let C=this.o;if(this.S&&(C?(C=E(C),I(C,this.S)):C=this.S),this.m!==null||this.O||(P.H=C,C=null),this.P)e:{for(var h=0,p=0;p<this.i.length;p++){t:{var y=this.i[p];if("__data__"in y.map&&(y=y.map.__data__,typeof y=="string")){y=y.length;break t}y=void 0}if(y===void 0)break;if(h+=y,4096<h){h=p;break e}if(h===4096||p===this.i.length-1){h=p+1;break e}}h=1e3}else h=1e3;h=Ql(this,P,h),p=Xt(this.I),Ie(p,"RID",a),Ie(p,"CVER",22),this.D&&Ie(p,"X-HTTP-Session-Id",this.D),vs(this,p),C&&(this.O?h="headers="+encodeURIComponent(String(Bl(C)))+"&"+h:this.m&&ca(p,this.m,C)),aa(this.h,P),this.Ua&&Ie(p,"TYPE","init"),this.P?(Ie(p,"$req",h),Ie(p,"SID","null"),P.T=!0,Ir(P,p,null)):Ir(P,p,h),this.G=2}}else this.G==3&&(a?Kl(this,a):this.i.length==0||kl(this.h)||Kl(this))};function Kl(a,h){var p;h?p=h.l:p=a.U++;const y=Xt(a.I);Ie(y,"SID",a.K),Ie(y,"RID",p),Ie(y,"AID",a.T),vs(a,y),a.m&&a.o&&ca(y,a.m,a.o),p=new ct(a,a.j,p,a.B+1),a.m===null&&(p.H=a.o),h&&(a.i=h.D.concat(a.i)),h=Ql(a,p,1e3),p.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),aa(a.h,p),Ir(p,y,h)}function vs(a,h){a.H&&H(a.H,function(p,y){Ie(h,y,p)}),a.l&&Ml({},function(p,y){Ie(h,y,p)})}function Ql(a,h,p){p=Math.min(a.i.length,p);var y=a.l?m(a.l.Na,a.l,a):null;e:{var P=a.i;let C=-1;for(;;){const U=["count="+p];C==-1?0<p?(C=P[0].g,U.push("ofs="+C)):C=0:U.push("ofs="+C);let be=!0;for(let We=0;We<p;We++){let pe=P[We].g;const tt=P[We].map;if(pe-=C,0>pe)C=Math.max(0,P[We].g-100),be=!1;else try{Um(tt,U,"req"+pe+"_")}catch{y&&y(tt)}}if(be){y=U.join("&");break e}}}return a=a.i.splice(0,p),h.D=a,y}function Yl(a){if(!a.g&&!a.u){a.Y=1;var h=a.Fa;Be||Et(),Je||(Be(),Je=!0),Ot.add(h,a),a.v=0}}function ua(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=Kt(m(a.Fa,a),Zl(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,Xl(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=Kt(m(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,$e(10),wi(this),Xl(this))};function ha(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function Xl(a){a.g=new ct(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var h=Xt(a.qa);Ie(h,"RID","rpc"),Ie(h,"SID",a.K),Ie(h,"AID",a.T),Ie(h,"CI",a.F?"0":"1"),!a.F&&a.ja&&Ie(h,"TO",a.ja),Ie(h,"TYPE","xmlhttp"),vs(a,h),a.m&&a.o&&ca(h,a.m,a.o),a.L&&(a.g.I=a.L);var p=a.g;a=a.ia,p.L=1,p.v=yi(Xt(h)),p.m=null,p.P=!0,pi(p,a)}n.Za=function(){this.C!=null&&(this.C=null,wi(this),ua(this),$e(19))};function Ii(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function Jl(a,h){var p=null;if(a.g==h){Ii(a),ha(a),a.g=null;var y=2}else if(oa(a.h,h))p=h.D,Cl(a.h,h),y=1;else return;if(a.G!=0){if(h.o)if(y==1){p=h.m?h.m.length:0,h=Date.now()-h.F;var P=a.B;y=Q(),ve(y,new En(y,p)),Ti(a)}else Yl(a);else if(P=h.s,P==3||P==0&&0<h.X||!(y==1&&zm(a,h)||y==2&&ua(a)))switch(p&&0<p.length&&(h=a.h,h.i=h.i.concat(p)),P){case 1:Xn(a,5);break;case 4:Xn(a,10);break;case 3:Xn(a,6);break;default:Xn(a,2)}}}function Zl(a,h){let p=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(p*=2),p*h}function Xn(a,h){if(a.j.info("Error code "+h),h==2){var p=m(a.fb,a),y=a.Xa;const P=!y;y=new Yn(y||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||gi(y,"https"),yi(y),P?Lm(y.toString(),p):xm(y.toString(),p)}else $e(2);a.G=0,a.l&&a.l.sa(h),eu(a),Gl(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),$e(2)):(this.j.info("Failed to ping google.com"),$e(1))};function eu(a){if(a.G=0,a.ka=[],a.l){const h=Dl(a.h);(h.length!=0||a.i.length!=0)&&(A(a.ka,h),A(a.ka,a.i),a.h.i.length=0,D(a.i),a.i.length=0),a.l.ra()}}function tu(a,h,p){var y=p instanceof Yn?Xt(p):new Yn(p);if(y.g!="")h&&(y.g=h+"."+y.g),_i(y,y.s);else{var P=c.location;y=P.protocol,h=h?h+"."+P.hostname:P.hostname,P=+P.port;var C=new Yn(null);y&&gi(C,y),h&&(C.g=h),P&&_i(C,P),p&&(C.l=p),y=C}return p=a.D,h=a.ya,p&&h&&Ie(y,p,h),Ie(y,"VER",a.la),vs(a,y),y}function nu(a,h,p){if(h&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Ca&&!a.pa?new Pe(new vi({eb:p})):new Pe(a.pa),h.Ha(a.J),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function ru(){}n=ru.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Ai(){}Ai.prototype.g=function(a,h){return new At(a,h)};function At(a,h){fe.call(this),this.g=new Hl(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.va&&(a?a["X-WebChannel-Client-Profile"]=h.va:a={"X-WebChannel-Client-Profile":h.va}),this.g.S=a,(a=h&&h.Sb)&&!N(a)&&(this.g.m=a),this.v=h&&h.supportsCrossDomainXhr||!1,this.u=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!N(h)&&(this.g.D=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new Sr(this)}R(At,fe),At.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},At.prototype.close=function(){la(this.g)},At.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var p={};p.__data__=a,a=p}else this.u&&(p={},p.__data__=os(a),a=p);h.i.push(new Qn(h.Ya++,a)),h.G==3&&Ti(h)},At.prototype.N=function(){this.g.l=null,delete this.j,la(this.g),delete this.g,At.aa.N.call(this)};function su(a){as.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(const p in h){a=p;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}R(su,as);function iu(){vn.call(this),this.status=1}R(iu,vn);function Sr(a){this.g=a}R(Sr,ru),Sr.prototype.ua=function(){ve(this.g,"a")},Sr.prototype.ta=function(a){ve(this.g,new su(a))},Sr.prototype.sa=function(a){ve(this.g,new iu)},Sr.prototype.ra=function(){ve(this.g,"b")},Ai.prototype.createWebChannel=Ai.prototype.g,At.prototype.send=At.prototype.o,At.prototype.open=At.prototype.m,At.prototype.close=At.prototype.close,Hd=function(){return new Ai},Wd=function(){return Q()},qd=wt,Ba={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},bn.NO_ERROR=0,bn.TIMEOUT=8,bn.HTTP_ERROR=6,$i=bn,wr.COMPLETE="complete",zd=wr,br.EventType=yn,yn.OPEN="a",yn.CLOSE="b",yn.ERROR="c",yn.MESSAGE="d",fe.prototype.listen=fe.prototype.K,As=br,Pe.prototype.listenOnce=Pe.prototype.L,Pe.prototype.getLastError=Pe.prototype.Ka,Pe.prototype.getLastErrorCode=Pe.prototype.Ba,Pe.prototype.getStatus=Pe.prototype.Z,Pe.prototype.getResponseJson=Pe.prototype.Oa,Pe.prototype.getResponseText=Pe.prototype.oa,Pe.prototype.send=Pe.prototype.ea,Pe.prototype.setWithCredentials=Pe.prototype.Ha,jd=Pe}).apply(typeof ki<"u"?ki:typeof self<"u"?self:typeof window<"u"?window:{});const Vu="@firebase/firestore";/**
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
 */class mt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}mt.UNAUTHENTICATED=new mt(null),mt.GOOGLE_CREDENTIALS=new mt("google-credentials-uid"),mt.FIRST_PARTY=new mt("first-party-uid"),mt.MOCK_USER=new mt("mock-user");/**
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
 */let Yr="10.14.0";/**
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
 */const ar=new bc("@firebase/firestore");function ws(){return ar.logLevel}function q(n,...e){if(ar.logLevel<=he.DEBUG){const t=e.map(Ic);ar.debug(`Firestore (${Yr}): ${n}`,...t)}}function cn(n,...e){if(ar.logLevel<=he.ERROR){const t=e.map(Ic);ar.error(`Firestore (${Yr}): ${n}`,...t)}}function Fs(n,...e){if(ar.logLevel<=he.WARN){const t=e.map(Ic);ar.warn(`Firestore (${Yr}): ${n}`,...t)}}function Ic(n){if(typeof n=="string")return n;try{/**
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
 */function J(n="Unexpected state"){const e=`FIRESTORE (${Yr}) INTERNAL ASSERTION FAILED: `+n;throw cn(e),new Error(e)}function _e(n,e){n||J()}function re(n,e){return n}/**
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
 */const M={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class j extends pn{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class sn{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}/**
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
 */class J_{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class Z_{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(mt.UNAUTHENTICATED))}shutdown(){}}class ey{constructor(e){this.t=e,this.currentUser=mt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){_e(this.o===void 0);let r=this.i;const s=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve();let i=new sn;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new sn,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const l=i;e.enqueueRetryable(async()=>{await l.promise,await s(this.currentUser)})},c=l=>{q("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(l=>c(l)),setTimeout(()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(q("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new sn)}},0),o()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(q("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(_e(typeof r.accessToken=="string"),new J_(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return _e(e===null||typeof e=="string"),new mt(e)}}class ty{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=mt.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class ny{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new ty(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable(()=>t(mt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class ry{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class sy{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){_e(this.o===void 0);const r=i=>{i.error!=null&&q("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.R;return this.R=i.token,q("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{q("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.A.getImmediate({optional:!0});i?s(i):q("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(_e(typeof t.token=="string"),this.R=t.token,new ry(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function iy(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */class Gd{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length;let r="";for(;r.length<20;){const s=iy(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%e.length))}return r}}function me(n,e){return n<e?-1:n>e?1:0}function Br(n,e,t){return n.length===e.length&&n.every((r,s)=>t(r,e[s]))}/**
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
 */class Fe{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new j(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new j(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new j(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new j(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return Fe.fromMillis(Date.now())}static fromDate(e){return Fe.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new Fe(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?me(this.nanoseconds,e.nanoseconds):me(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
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
 */class ne{constructor(e){this.timestamp=e}static fromTimestamp(e){return new ne(e)}static min(){return new ne(new Fe(0,0))}static max(){return new ne(new Fe(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */class Us{constructor(e,t,r){t===void 0?t=0:t>e.length&&J(),r===void 0?r=e.length-t:r>e.length-t&&J(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return Us.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Us?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let s=0;s<r;s++){const i=e.get(s),o=t.get(s);if(i<o)return-1;if(i>o)return 1}return e.length<t.length?-1:e.length>t.length?1:0}}class Ae extends Us{construct(e,t,r){return new Ae(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new j(M.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(s=>s.length>0))}return new Ae(t)}static emptyPath(){return new Ae([])}}const oy=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class Qe extends Us{construct(e,t,r){return new Qe(e,t,r)}static isValidIdentifier(e){return oy.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Qe.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new Qe(["__name__"])}static fromServerFormat(e){const t=[];let r="",s=0;const i=()=>{if(r.length===0)throw new j(M.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let o=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new j(M.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new j(M.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else c==="`"?(o=!o,s++):c!=="."||o?(r+=c,s++):(i(),s++)}if(i(),o)throw new j(M.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Qe(t)}static emptyPath(){return new Qe([])}}/**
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
 */class W{constructor(e){this.path=e}static fromPath(e){return new W(Ae.fromString(e))}static fromName(e){return new W(Ae.fromString(e).popFirst(5))}static empty(){return new W(Ae.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ae.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Ae.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new W(new Ae(e.slice()))}}function ay(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=ne.fromTimestamp(r===1e9?new Fe(t+1,0):new Fe(t,r));return new Fn(s,W.empty(),e)}function cy(n){return new Fn(n.readTime,n.key,-1)}class Fn{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new Fn(ne.min(),W.empty(),-1)}static max(){return new Fn(ne.max(),W.empty(),-1)}}function ly(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=W.comparator(n.documentKey,e.documentKey),t!==0?t:me(n.largestBatchId,e.largestBatchId))}/**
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
 */const uy="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class hy{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function Xs(n){if(n.code!==M.FAILED_PRECONDITION||n.message!==uy)throw n;q("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class L{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&J(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new L((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{const t=e();return t instanceof L?t:L.resolve(t)}catch(t){return L.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):L.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):L.reject(t)}static resolve(e){return new L((t,r)=>{t(e)})}static reject(e){return new L((t,r)=>{r(e)})}static waitFor(e){return new L((t,r)=>{let s=0,i=0,o=!1;e.forEach(c=>{++s,c.next(()=>{++i,o&&i===s&&t()},l=>r(l))}),o=!0,i===s&&t()})}static or(e){let t=L.resolve(!1);for(const r of e)t=t.next(s=>s?L.resolve(s):r());return t}static forEach(e,t){const r=[];return e.forEach((s,i)=>{r.push(t.call(this,s,i))}),this.waitFor(r)}static mapArray(e,t){return new L((r,s)=>{const i=e.length,o=new Array(i);let c=0;for(let l=0;l<i;l++){const d=l;t(e[d]).next(f=>{o[d]=f,++c,c===i&&r(o)},f=>s(f))}})}static doWhile(e,t){return new L((r,s)=>{const i=()=>{e()===!0?t().next(()=>{i()},s):r()};i()})}}function dy(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function Js(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class Ac{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.se&&this.se(e),e}}Ac.oe=-1;function Do(n){return n==null}function oo(n){return n===0&&1/n==-1/0}function fy(n){return typeof n=="number"&&Number.isInteger(n)&&!oo(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */function Nu(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function dr(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Kd(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class ke{constructor(e,t){this.comparator=e,this.root=t||Ke.EMPTY}insert(e,t){return new ke(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Ke.BLACK,null,null))}remove(e){return new ke(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ke.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){const e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Pi(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Pi(this.root,e,this.comparator,!1)}getReverseIterator(){return new Pi(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Pi(this.root,e,this.comparator,!0)}}class Pi{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Ke{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??Ke.RED,this.left=s??Ke.EMPTY,this.right=i??Ke.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new Ke(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Ke.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return Ke.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Ke.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Ke.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw J();const e=this.left.check();if(e!==this.right.check())throw J();return e+(this.isRed()?0:1)}}Ke.EMPTY=null,Ke.RED=!0,Ke.BLACK=!1;Ke.EMPTY=new class{constructor(){this.size=0}get key(){throw J()}get value(){throw J()}get color(){throw J()}get left(){throw J()}get right(){throw J()}copy(e,t,r,s,i){return this}insert(e,t,r){return new Ke(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Ye{constructor(e){this.comparator=e,this.data=new ke(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Ou(this.data.getIterator())}getIteratorFrom(e){return new Ou(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof Ye)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(t=>{e.push(t)}),e}toString(){const e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){const t=new Ye(this.comparator);return t.data=e,t}}class Ou{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class St{constructor(e){this.fields=e,e.sort(Qe.comparator)}static empty(){return new St([])}unionWith(e){let t=new Ye(Qe.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new St(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Br(this.fields,e.fields,(t,r)=>t.isEqual(r))}}/**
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
 */class Qd extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class Xe{constructor(e){this.binaryString=e}static fromBase64String(e){const t=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Qd("Invalid base64 string: "+i):i}}(e);return new Xe(t)}static fromUint8Array(e){const t=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new Xe(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return me(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Xe.EMPTY_BYTE_STRING=new Xe("");const py=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Un(n){if(_e(!!n),typeof n=="string"){let e=0;const t=py.exec(n);if(_e(!!t),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Me(n.seconds),nanos:Me(n.nanos)}}function Me(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function cr(n){return typeof n=="string"?Xe.fromBase64String(n):Xe.fromUint8Array(n)}/**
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
 */function Sc(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Rc(n){const e=n.mapValue.fields.__previous_value__;return Sc(e)?Rc(e):e}function Bs(n){const e=Un(n.mapValue.fields.__local_write_time__.timestampValue);return new Fe(e.seconds,e.nanos)}/**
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
 */class my{constructor(e,t,r,s,i,o,c,l,d){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=d}}class $s{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new $s("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof $s&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const Ci={mapValue:{}};function lr(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Sc(n)?4:_y(n)?9007199254740991:gy(n)?10:11:J()}function jt(n,e){if(n===e)return!0;const t=lr(n);if(t!==lr(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Bs(n).isEqual(Bs(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=Un(s.timestampValue),c=Un(i.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(s,i){return cr(s.bytesValue).isEqual(cr(i.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(s,i){return Me(s.geoPointValue.latitude)===Me(i.geoPointValue.latitude)&&Me(s.geoPointValue.longitude)===Me(i.geoPointValue.longitude)}(n,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return Me(s.integerValue)===Me(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=Me(s.doubleValue),c=Me(i.doubleValue);return o===c?oo(o)===oo(c):isNaN(o)&&isNaN(c)}return!1}(n,e);case 9:return Br(n.arrayValue.values||[],e.arrayValue.values||[],jt);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},c=i.mapValue.fields||{};if(Nu(o)!==Nu(c))return!1;for(const l in o)if(o.hasOwnProperty(l)&&(c[l]===void 0||!jt(o[l],c[l])))return!1;return!0}(n,e);default:return J()}}function js(n,e){return(n.values||[]).find(t=>jt(t,e))!==void 0}function $r(n,e){if(n===e)return 0;const t=lr(n),r=lr(e);if(t!==r)return me(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return me(n.booleanValue,e.booleanValue);case 2:return function(i,o){const c=Me(i.integerValue||i.doubleValue),l=Me(o.integerValue||o.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1}(n,e);case 3:return Lu(n.timestampValue,e.timestampValue);case 4:return Lu(Bs(n),Bs(e));case 5:return me(n.stringValue,e.stringValue);case 6:return function(i,o){const c=cr(i),l=cr(o);return c.compareTo(l)}(n.bytesValue,e.bytesValue);case 7:return function(i,o){const c=i.split("/"),l=o.split("/");for(let d=0;d<c.length&&d<l.length;d++){const f=me(c[d],l[d]);if(f!==0)return f}return me(c.length,l.length)}(n.referenceValue,e.referenceValue);case 8:return function(i,o){const c=me(Me(i.latitude),Me(o.latitude));return c!==0?c:me(Me(i.longitude),Me(o.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return xu(n.arrayValue,e.arrayValue);case 10:return function(i,o){var c,l,d,f;const g=i.fields||{},m=o.fields||{},v=(c=g.value)===null||c===void 0?void 0:c.arrayValue,R=(l=m.value)===null||l===void 0?void 0:l.arrayValue,D=me(((d=v?.values)===null||d===void 0?void 0:d.length)||0,((f=R?.values)===null||f===void 0?void 0:f.length)||0);return D!==0?D:xu(v,R)}(n.mapValue,e.mapValue);case 11:return function(i,o){if(i===Ci.mapValue&&o===Ci.mapValue)return 0;if(i===Ci.mapValue)return 1;if(o===Ci.mapValue)return-1;const c=i.fields||{},l=Object.keys(c),d=o.fields||{},f=Object.keys(d);l.sort(),f.sort();for(let g=0;g<l.length&&g<f.length;++g){const m=me(l[g],f[g]);if(m!==0)return m;const v=$r(c[l[g]],d[f[g]]);if(v!==0)return v}return me(l.length,f.length)}(n.mapValue,e.mapValue);default:throw J()}}function Lu(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return me(n,e);const t=Un(n),r=Un(e),s=me(t.seconds,r.seconds);return s!==0?s:me(t.nanos,r.nanos)}function xu(n,e){const t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){const i=$r(t[s],r[s]);if(i)return i}return me(t.length,r.length)}function jr(n){return $a(n)}function $a(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){const r=Un(t);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return cr(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return W.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let r="[",s=!0;for(const i of t.values||[])s?s=!1:r+=",",r+=$a(i);return r+"]"}(n.arrayValue):"mapValue"in n?function(t){const r=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${$a(t.fields[o])}`;return s+"}"}(n.mapValue):J()}function Fu(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function ja(n){return!!n&&"integerValue"in n}function kc(n){return!!n&&"arrayValue"in n}function Uu(n){return!!n&&"nullValue"in n}function Bu(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function ji(n){return!!n&&"mapValue"in n}function gy(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function Cs(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return dr(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=Cs(r)),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=Cs(n.arrayValue.values[t]);return e}return Object.assign({},n)}function _y(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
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
 */class gt{constructor(e){this.value=e}static empty(){return new gt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!ji(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=Cs(t)}setAll(e){let t=Qe.emptyPath(),r={},s=[];e.forEach((o,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,r,s),r={},s=[],t=c.popLast()}o?r[c.lastSegment()]=Cs(o):s.push(c.lastSegment())});const i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){const t=this.field(e.popLast());ji(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return jt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];ji(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){dr(t,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new gt(Cs(this.value))}}function Yd(n){const e=[];return dr(n.fields,(t,r)=>{const s=new Qe([t]);if(ji(r)){const i=Yd(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new St(e)}/**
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
 */class st{constructor(e,t,r,s,i,o,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new st(e,0,ne.min(),ne.min(),ne.min(),gt.empty(),0)}static newFoundDocument(e,t,r,s){return new st(e,1,t,ne.min(),r,s,0)}static newNoDocument(e,t){return new st(e,2,t,ne.min(),ne.min(),gt.empty(),0)}static newUnknownDocument(e,t){return new st(e,3,t,ne.min(),ne.min(),gt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(ne.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=gt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=gt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ne.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof st&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new st(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class ao{constructor(e,t){this.position=e,this.inclusive=t}}function $u(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){const i=e[s],o=n.position[s];if(i.field.isKeyField()?r=W.comparator(W.fromName(o.referenceValue),t.key):r=$r(o,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function ju(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!jt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class co{constructor(e,t="asc"){this.field=e,this.dir=t}}function yy(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class Xd{}class xe extends Xd{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Ey(e,t,r):t==="array-contains"?new Ty(e,r):t==="in"?new Iy(e,r):t==="not-in"?new Ay(e,r):t==="array-contains-any"?new Sy(e,r):new xe(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new by(e,r):new wy(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison($r(t,this.value)):t!==null&&lr(this.value)===lr(t)&&this.matchesComparison($r(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return J()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Nt extends Xd{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new Nt(e,t)}matches(e){return Jd(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function Jd(n){return n.op==="and"}function Zd(n){return vy(n)&&Jd(n)}function vy(n){for(const e of n.filters)if(e instanceof Nt)return!1;return!0}function za(n){if(n instanceof xe)return n.field.canonicalString()+n.op.toString()+jr(n.value);if(Zd(n))return n.filters.map(e=>za(e)).join(",");{const e=n.filters.map(t=>za(t)).join(",");return`${n.op}(${e})`}}function ef(n,e){return n instanceof xe?function(r,s){return s instanceof xe&&r.op===s.op&&r.field.isEqual(s.field)&&jt(r.value,s.value)}(n,e):n instanceof Nt?function(r,s){return s instanceof Nt&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,c)=>i&&ef(o,s.filters[c]),!0):!1}(n,e):void J()}function tf(n){return n instanceof xe?function(t){return`${t.field.canonicalString()} ${t.op} ${jr(t.value)}`}(n):n instanceof Nt?function(t){return t.op.toString()+" {"+t.getFilters().map(tf).join(" ,")+"}"}(n):"Filter"}class Ey extends xe{constructor(e,t,r){super(e,t,r),this.key=W.fromName(r.referenceValue)}matches(e){const t=W.comparator(e.key,this.key);return this.matchesComparison(t)}}class by extends xe{constructor(e,t){super(e,"in",t),this.keys=nf("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class wy extends xe{constructor(e,t){super(e,"not-in",t),this.keys=nf("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function nf(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(r=>W.fromName(r.referenceValue))}class Ty extends xe{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return kc(t)&&js(t.arrayValue,this.value)}}class Iy extends xe{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&js(this.value.arrayValue,t)}}class Ay extends xe{constructor(e,t){super(e,"not-in",t)}matches(e){if(js(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&!js(this.value.arrayValue,t)}}class Sy extends xe{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!kc(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>js(this.value.arrayValue,r))}}/**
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
 */class Ry{constructor(e,t=null,r=[],s=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=c,this.ue=null}}function zu(n,e=null,t=[],r=[],s=null,i=null,o=null){return new Ry(n,e,t,r,s,i,o)}function Pc(n){const e=re(n);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>za(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),Do(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>jr(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>jr(r)).join(",")),e.ue=t}return e.ue}function Cc(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!yy(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!ef(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!ju(n.startAt,e.startAt)&&ju(n.endAt,e.endAt)}function qa(n){return W.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class Zs{constructor(e,t=null,r=[],s=[],i=null,o="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=l,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function ky(n,e,t,r,s,i,o,c){return new Zs(n,e,t,r,s,i,o,c)}function Mo(n){return new Zs(n)}function qu(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function rf(n){return n.collectionGroup!==null}function Ds(n){const e=re(n);if(e.ce===null){e.ce=[];const t=new Set;for(const i of e.explicitOrderBy)e.ce.push(i),t.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new Ye(Qe.comparator);return o.filters.forEach(l=>{l.getFlattenedFilters().forEach(d=>{d.isInequality()&&(c=c.add(d.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.ce.push(new co(i,r))}),t.has(Qe.keyField().canonicalString())||e.ce.push(new co(Qe.keyField(),r))}return e.ce}function Ft(n){const e=re(n);return e.le||(e.le=Py(e,Ds(n))),e.le}function Py(n,e){if(n.limitType==="F")return zu(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new co(s.field,i)});const t=n.endAt?new ao(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new ao(n.startAt.position,n.startAt.inclusive):null;return zu(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Wa(n,e){const t=n.filters.concat([e]);return new Zs(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function lo(n,e,t){return new Zs(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Vo(n,e){return Cc(Ft(n),Ft(e))&&n.limitType===e.limitType}function sf(n){return`${Pc(Ft(n))}|lt:${n.limitType}`}function Cr(n){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(s=>tf(s)).join(", ")}]`),Do(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(s=>jr(s)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(s=>jr(s)).join(",")),`Target(${r})`}(Ft(n))}; limitType=${n.limitType})`}function No(n,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):W.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(n,e)&&function(r,s){for(const i of Ds(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(n,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(n,e)&&function(r,s){return!(r.startAt&&!function(o,c,l){const d=$u(o,c,l);return o.inclusive?d<=0:d<0}(r.startAt,Ds(r),s)||r.endAt&&!function(o,c,l){const d=$u(o,c,l);return o.inclusive?d>=0:d>0}(r.endAt,Ds(r),s))}(n,e)}function Cy(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function of(n){return(e,t)=>{let r=!1;for(const s of Ds(n)){const i=Dy(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function Dy(n,e,t){const r=n.field.isKeyField()?W.comparator(e.key,t.key):function(i,o,c){const l=o.data.field(i),d=c.data.field(i);return l!==null&&d!==null?$r(l,d):J()}(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return J()}}/**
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
 */class Xr{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){dr(this.inner,(t,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return Kd(this.inner)}size(){return this.innerSize}}/**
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
 */const My=new ke(W.comparator);function ln(){return My}const af=new ke(W.comparator);function Ss(...n){let e=af;for(const t of n)e=e.insert(t.key,t);return e}function cf(n){let e=af;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function er(){return Ms()}function lf(){return Ms()}function Ms(){return new Xr(n=>n.toString(),(n,e)=>n.isEqual(e))}const Vy=new ke(W.comparator),Ny=new Ye(W.comparator);function ue(...n){let e=Ny;for(const t of n)e=e.add(t);return e}const Oy=new Ye(me);function Ly(){return Oy}/**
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
 */function Dc(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:oo(e)?"-0":e}}function uf(n){return{integerValue:""+n}}function xy(n,e){return fy(e)?uf(e):Dc(n,e)}/**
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
 */class Oo{constructor(){this._=void 0}}function Fy(n,e,t){return n instanceof uo?function(s,i){const o={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Sc(i)&&(i=Rc(i)),i&&(o.fields.__previous_value__=i),{mapValue:o}}(t,e):n instanceof zs?df(n,e):n instanceof qs?ff(n,e):function(s,i){const o=hf(s,i),c=Wu(o)+Wu(s.Pe);return ja(o)&&ja(s.Pe)?uf(c):Dc(s.serializer,c)}(n,e)}function Uy(n,e,t){return n instanceof zs?df(n,e):n instanceof qs?ff(n,e):t}function hf(n,e){return n instanceof ho?function(r){return ja(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class uo extends Oo{}class zs extends Oo{constructor(e){super(),this.elements=e}}function df(n,e){const t=pf(e);for(const r of n.elements)t.some(s=>jt(s,r))||t.push(r);return{arrayValue:{values:t}}}class qs extends Oo{constructor(e){super(),this.elements=e}}function ff(n,e){let t=pf(e);for(const r of n.elements)t=t.filter(s=>!jt(s,r));return{arrayValue:{values:t}}}class ho extends Oo{constructor(e,t){super(),this.serializer=e,this.Pe=t}}function Wu(n){return Me(n.integerValue||n.doubleValue)}function pf(n){return kc(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function By(n,e){return n.field.isEqual(e.field)&&function(r,s){return r instanceof zs&&s instanceof zs||r instanceof qs&&s instanceof qs?Br(r.elements,s.elements,jt):r instanceof ho&&s instanceof ho?jt(r.Pe,s.Pe):r instanceof uo&&s instanceof uo}(n.transform,e.transform)}class $y{constructor(e,t){this.version=e,this.transformResults=t}}class yt{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new yt}static exists(e){return new yt(void 0,e)}static updateTime(e){return new yt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function zi(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Lo{}function mf(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new xo(n.key,yt.none()):new ei(n.key,n.data,yt.none());{const t=n.data,r=gt.empty();let s=new Ye(Qe.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new $n(n.key,r,new St(s.toArray()),yt.none())}}function jy(n,e,t){n instanceof ei?function(s,i,o){const c=s.value.clone(),l=Gu(s.fieldTransforms,i,o.transformResults);c.setAll(l),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(n,e,t):n instanceof $n?function(s,i,o){if(!zi(s.precondition,i))return void i.convertToUnknownDocument(o.version);const c=Gu(s.fieldTransforms,i,o.transformResults),l=i.data;l.setAll(gf(s)),l.setAll(c),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(n,e,t):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,t)}function Vs(n,e,t,r){return n instanceof ei?function(i,o,c,l){if(!zi(i.precondition,o))return c;const d=i.value.clone(),f=Ku(i.fieldTransforms,l,o);return d.setAll(f),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(n,e,t,r):n instanceof $n?function(i,o,c,l){if(!zi(i.precondition,o))return c;const d=Ku(i.fieldTransforms,l,o),f=o.data;return f.setAll(gf(i)),f.setAll(d),o.convertToFoundDocument(o.version,f).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(g=>g.field))}(n,e,t,r):function(i,o,c){return zi(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c}(n,e,t)}function zy(n,e){let t=null;for(const r of n.fieldTransforms){const s=e.data.field(r.field),i=hf(r.transform,s||null);i!=null&&(t===null&&(t=gt.empty()),t.set(r.field,i))}return t||null}function Hu(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Br(r,s,(i,o)=>By(i,o))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class ei extends Lo{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class $n extends Lo{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function gf(n){const e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}}),e}function Gu(n,e,t){const r=new Map;_e(n.length===t.length);for(let s=0;s<t.length;s++){const i=n[s],o=i.transform,c=e.data.field(i.field);r.set(i.field,Uy(o,c,t[s]))}return r}function Ku(n,e,t){const r=new Map;for(const s of n){const i=s.transform,o=t.data.field(s.field);r.set(s.field,Fy(i,o,e))}return r}class xo extends Lo{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class qy extends Lo{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Wy{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&jy(i,e,r[s])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=Vs(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=Vs(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=lf();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let c=this.applyToLocalView(o,i.mutatedFields);c=t.has(s.key)?null:c;const l=mf(o,c);l!==null&&r.set(s.key,l),o.isValidDocument()||o.convertToNoDocument(ne.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),ue())}isEqual(e){return this.batchId===e.batchId&&Br(this.mutations,e.mutations,(t,r)=>Hu(t,r))&&Br(this.baseMutations,e.baseMutations,(t,r)=>Hu(t,r))}}class Mc{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){_e(e.mutations.length===r.length);let s=function(){return Vy}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Mc(e,t,r,s)}}/**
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
 */class Hy{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class Gy{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var Oe,de;function Ky(n){switch(n){default:return J();case M.CANCELLED:case M.UNKNOWN:case M.DEADLINE_EXCEEDED:case M.RESOURCE_EXHAUSTED:case M.INTERNAL:case M.UNAVAILABLE:case M.UNAUTHENTICATED:return!1;case M.INVALID_ARGUMENT:case M.NOT_FOUND:case M.ALREADY_EXISTS:case M.PERMISSION_DENIED:case M.FAILED_PRECONDITION:case M.ABORTED:case M.OUT_OF_RANGE:case M.UNIMPLEMENTED:case M.DATA_LOSS:return!0}}function _f(n){if(n===void 0)return cn("GRPC error has no .code"),M.UNKNOWN;switch(n){case Oe.OK:return M.OK;case Oe.CANCELLED:return M.CANCELLED;case Oe.UNKNOWN:return M.UNKNOWN;case Oe.DEADLINE_EXCEEDED:return M.DEADLINE_EXCEEDED;case Oe.RESOURCE_EXHAUSTED:return M.RESOURCE_EXHAUSTED;case Oe.INTERNAL:return M.INTERNAL;case Oe.UNAVAILABLE:return M.UNAVAILABLE;case Oe.UNAUTHENTICATED:return M.UNAUTHENTICATED;case Oe.INVALID_ARGUMENT:return M.INVALID_ARGUMENT;case Oe.NOT_FOUND:return M.NOT_FOUND;case Oe.ALREADY_EXISTS:return M.ALREADY_EXISTS;case Oe.PERMISSION_DENIED:return M.PERMISSION_DENIED;case Oe.FAILED_PRECONDITION:return M.FAILED_PRECONDITION;case Oe.ABORTED:return M.ABORTED;case Oe.OUT_OF_RANGE:return M.OUT_OF_RANGE;case Oe.UNIMPLEMENTED:return M.UNIMPLEMENTED;case Oe.DATA_LOSS:return M.DATA_LOSS;default:return J()}}(de=Oe||(Oe={}))[de.OK=0]="OK",de[de.CANCELLED=1]="CANCELLED",de[de.UNKNOWN=2]="UNKNOWN",de[de.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",de[de.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",de[de.NOT_FOUND=5]="NOT_FOUND",de[de.ALREADY_EXISTS=6]="ALREADY_EXISTS",de[de.PERMISSION_DENIED=7]="PERMISSION_DENIED",de[de.UNAUTHENTICATED=16]="UNAUTHENTICATED",de[de.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",de[de.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",de[de.ABORTED=10]="ABORTED",de[de.OUT_OF_RANGE=11]="OUT_OF_RANGE",de[de.UNIMPLEMENTED=12]="UNIMPLEMENTED",de[de.INTERNAL=13]="INTERNAL",de[de.UNAVAILABLE=14]="UNAVAILABLE",de[de.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function Qy(){return new TextEncoder}/**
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
 */const Yy=new nr([4294967295,4294967295],0);function Qu(n){const e=Qy().encode(n),t=new $d;return t.update(e),new Uint8Array(t.digest())}function Yu(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new nr([t,r],0),new nr([s,i],0)]}class Vc{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Rs(`Invalid padding: ${t}`);if(r<0)throw new Rs(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Rs(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Rs(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=nr.fromNumber(this.Ie)}Ee(e,t,r){let s=e.add(t.multiply(nr.fromNumber(r)));return s.compare(Yy)===1&&(s=new nr([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;const t=Qu(e),[r,s]=Yu(t);for(let i=0;i<this.hashCount;i++){const o=this.Ee(r,s,i);if(!this.de(o))return!1}return!0}static create(e,t,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Vc(i,s,t);return r.forEach(c=>o.insert(c)),o}insert(e){if(this.Ie===0)return;const t=Qu(e),[r,s]=Yu(t);for(let i=0;i<this.hashCount;i++){const o=this.Ee(r,s,i);this.Ae(o)}}Ae(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class Rs extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Fo{constructor(e,t,r,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const s=new Map;return s.set(e,ti.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new Fo(ne.min(),s,new ke(me),ln(),ue())}}class ti{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new ti(r,t,ue(),ue(),ue())}}/**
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
 */class qi{constructor(e,t,r,s){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=s}}class yf{constructor(e,t){this.targetId=e,this.me=t}}class vf{constructor(e,t,r=Xe.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}}class Xu{constructor(){this.fe=0,this.ge=Zu(),this.pe=Xe.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=ue(),t=ue(),r=ue();return this.ge.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:J()}}),new ti(this.pe,this.ye,e,t,r)}Ce(){this.we=!1,this.ge=Zu()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,_e(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}}class Xy{constructor(e){this.Le=e,this.Be=new Map,this.ke=ln(),this.qe=Ju(),this.Qe=new ke(me)}Ke(e){for(const t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(const t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,t=>{const r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:J()}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach((r,s)=>{this.ze(s)&&t(s)})}He(e){const t=e.targetId,r=e.me.count,s=this.Je(t);if(s){const i=s.target;if(qa(i))if(r===0){const o=new W(i.path);this.Ue(t,o,st.newNoDocument(o,ne.min()))}else _e(r===1);else{const o=this.Ye(t);if(o!==r){const c=this.Ze(e),l=c?this.Xe(c,e,o):1;if(l!==0){this.je(t);const d=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,d)}}}}}Ze(e){const t=e.me.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t;let o,c;try{o=cr(r).toUint8Array()}catch(l){if(l instanceof Qd)return Fs("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new Vc(o,s,i)}catch(l){return Fs(l instanceof Rs?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.Ie===0?null:c}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){const r=this.Le.getRemoteKeysForTarget(t);let s=0;return r.forEach(i=>{const o=this.Le.tt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Ue(t,i,null),s++)}),s}rt(e){const t=new Map;this.Be.forEach((i,o)=>{const c=this.Je(o);if(c){if(i.current&&qa(c.target)){const l=new W(c.target.path);this.ke.get(l)!==null||this.it(o,l)||this.Ue(o,l,st.newNoDocument(l,e))}i.be&&(t.set(o,i.ve()),i.Ce())}});let r=ue();this.qe.forEach((i,o)=>{let c=!0;o.forEachWhile(l=>{const d=this.Je(l);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(i))}),this.ke.forEach((i,o)=>o.setReadTime(e));const s=new Fo(e,t,this.Qe,this.ke,r);return this.ke=ln(),this.qe=Ju(),this.Qe=new ke(me),s}$e(e,t){if(!this.ze(e))return;const r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;const s=this.Ge(e);this.it(e,t)?s.Fe(t,1):s.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){const t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new Xu,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new Ye(me),this.qe=this.qe.insert(e,t)),t}ze(e){const t=this.Je(e)!==null;return t||q("WatchChangeAggregator","Detected inactive target",e),t}Je(e){const t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new Xu),this.Le.getRemoteKeysForTarget(e).forEach(t=>{this.Ue(e,t,null)})}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}}function Ju(){return new ke(W.comparator)}function Zu(){return new ke(W.comparator)}const Jy={asc:"ASCENDING",desc:"DESCENDING"},Zy={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},ev={and:"AND",or:"OR"};class tv{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function Ha(n,e){return n.useProto3Json||Do(e)?e:{value:e}}function fo(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Ef(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function nv(n,e){return fo(n,e.toTimestamp())}function Ut(n){return _e(!!n),ne.fromTimestamp(function(t){const r=Un(t);return new Fe(r.seconds,r.nanos)}(n))}function Nc(n,e){return Ga(n,e).canonicalString()}function Ga(n,e){const t=function(s){return new Ae(["projects",s.projectId,"databases",s.database])}(n).child("documents");return e===void 0?t:t.child(e)}function bf(n){const e=Ae.fromString(n);return _e(Sf(e)),e}function Ka(n,e){return Nc(n.databaseId,e.path)}function Ea(n,e){const t=bf(e);if(t.get(1)!==n.databaseId.projectId)throw new j(M.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new j(M.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new W(Tf(t))}function wf(n,e){return Nc(n.databaseId,e)}function rv(n){const e=bf(n);return e.length===4?Ae.emptyPath():Tf(e)}function Qa(n){return new Ae(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Tf(n){return _e(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function eh(n,e,t){return{name:Ka(n,e),fields:t.value.mapValue.fields}}function sv(n,e){let t;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:J()}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,f){return d.useProto3Json?(_e(f===void 0||typeof f=="string"),Xe.fromBase64String(f||"")):(_e(f===void 0||f instanceof Buffer||f instanceof Uint8Array),Xe.fromUint8Array(f||new Uint8Array))}(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&function(d){const f=d.code===void 0?M.UNKNOWN:_f(d.code);return new j(f,d.message||"")}(o);t=new vf(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=Ea(n,r.document.name),i=Ut(r.document.updateTime),o=r.document.createTime?Ut(r.document.createTime):ne.min(),c=new gt({mapValue:{fields:r.document.fields}}),l=st.newFoundDocument(s,i,o,c),d=r.targetIds||[],f=r.removedTargetIds||[];t=new qi(d,f,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=Ea(n,r.document),i=r.readTime?Ut(r.readTime):ne.min(),o=st.newNoDocument(s,i),c=r.removedTargetIds||[];t=new qi([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=Ea(n,r.document),i=r.removedTargetIds||[];t=new qi([],i,s,null)}else{if(!("filter"in e))return J();{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new Gy(s,i),c=r.targetId;t=new yf(c,o)}}return t}function iv(n,e){let t;if(e instanceof ei)t={update:eh(n,e.key,e.value)};else if(e instanceof xo)t={delete:Ka(n,e.key)};else if(e instanceof $n)t={update:eh(n,e.key,e.data),updateMask:pv(e.fieldMask)};else{if(!(e instanceof qy))return J();t={verify:Ka(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const c=o.transform;if(c instanceof uo)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof zs)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof qs)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof ho)return{fieldPath:o.field.canonicalString(),increment:c.Pe};throw J()}(0,r))),e.precondition.isNone||(t.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:nv(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:J()}(n,e.precondition)),t}function ov(n,e){return n&&n.length>0?(_e(e!==void 0),n.map(t=>function(s,i){let o=s.updateTime?Ut(s.updateTime):Ut(i);return o.isEqual(ne.min())&&(o=Ut(i)),new $y(o,s.transformResults||[])}(t,e))):[]}function av(n,e){return{documents:[wf(n,e.path)]}}function cv(n,e){const t={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=wf(n,s);const i=function(d){if(d.length!==0)return Af(Nt.create(d,"and"))}(e.filters);i&&(t.structuredQuery.where=i);const o=function(d){if(d.length!==0)return d.map(f=>function(m){return{field:Dr(m.field),direction:hv(m.dir)}}(f))}(e.orderBy);o&&(t.structuredQuery.orderBy=o);const c=Ha(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{_t:t,parent:s}}function lv(n){let e=rv(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let s=null;if(r>0){_e(r===1);const f=t.from[0];f.allDescendants?s=f.collectionId:e=e.child(f.collectionId)}let i=[];t.where&&(i=function(g){const m=If(g);return m instanceof Nt&&Zd(m)?m.getFilters():[m]}(t.where));let o=[];t.orderBy&&(o=function(g){return g.map(m=>function(R){return new co(Mr(R.field),function(A){switch(A){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(R.direction))}(m))}(t.orderBy));let c=null;t.limit&&(c=function(g){let m;return m=typeof g=="object"?g.value:g,Do(m)?null:m}(t.limit));let l=null;t.startAt&&(l=function(g){const m=!!g.before,v=g.values||[];return new ao(v,m)}(t.startAt));let d=null;return t.endAt&&(d=function(g){const m=!g.before,v=g.values||[];return new ao(v,m)}(t.endAt)),ky(e,s,o,i,c,"F",l,d)}function uv(n,e){const t=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return J()}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function If(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=Mr(t.unaryFilter.field);return xe.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=Mr(t.unaryFilter.field);return xe.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Mr(t.unaryFilter.field);return xe.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Mr(t.unaryFilter.field);return xe.create(o,"!=",{nullValue:"NULL_VALUE"});default:return J()}}(n):n.fieldFilter!==void 0?function(t){return xe.create(Mr(t.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return J()}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return Nt.create(t.compositeFilter.filters.map(r=>If(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return J()}}(t.compositeFilter.op))}(n):J()}function hv(n){return Jy[n]}function dv(n){return Zy[n]}function fv(n){return ev[n]}function Dr(n){return{fieldPath:n.canonicalString()}}function Mr(n){return Qe.fromServerFormat(n.fieldPath)}function Af(n){return n instanceof xe?function(t){if(t.op==="=="){if(Bu(t.value))return{unaryFilter:{field:Dr(t.field),op:"IS_NAN"}};if(Uu(t.value))return{unaryFilter:{field:Dr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Bu(t.value))return{unaryFilter:{field:Dr(t.field),op:"IS_NOT_NAN"}};if(Uu(t.value))return{unaryFilter:{field:Dr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Dr(t.field),op:dv(t.op),value:t.value}}}(n):n instanceof Nt?function(t){const r=t.getFilters().map(s=>Af(s));return r.length===1?r[0]:{compositeFilter:{op:fv(t.op),filters:r}}}(n):J()}function pv(n){const e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function Sf(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class Dn{constructor(e,t,r,s,i=ne.min(),o=ne.min(),c=Xe.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new Dn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Dn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Dn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Dn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class mv{constructor(e){this.ct=e}}function gv(n){const e=lv({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?lo(e,e.limit,"L"):e}/**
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
 */class _v{constructor(){this.un=new yv}addToCollectionParentIndex(e,t){return this.un.add(t),L.resolve()}getCollectionParents(e,t){return L.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return L.resolve()}deleteFieldIndex(e,t){return L.resolve()}deleteAllFieldIndexes(e){return L.resolve()}createTargetIndexes(e,t){return L.resolve()}getDocumentsMatchingTarget(e,t){return L.resolve(null)}getIndexType(e,t){return L.resolve(0)}getFieldIndexes(e,t){return L.resolve([])}getNextCollectionGroupToUpdate(e){return L.resolve(null)}getMinOffset(e,t){return L.resolve(Fn.min())}getMinOffsetFromCollectionGroup(e,t){return L.resolve(Fn.min())}updateCollectionGroup(e,t,r){return L.resolve()}updateIndexEntries(e,t){return L.resolve()}}class yv{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new Ye(Ae.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Ye(Ae.comparator)).toArray()}}/**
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
 */class zr{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new zr(0)}static kn(){return new zr(-1)}}/**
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
 */class vv{constructor(){this.changes=new Xr(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,st.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?L.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class Ev{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class bv{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(r!==null&&Vs(r.mutation,s,St.empty(),Fe.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,ue()).next(()=>r))}getLocalViewOfDocuments(e,t,r=ue()){const s=er();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,r).next(i=>{let o=Ss();return i.forEach((c,l)=>{o=o.insert(c,l.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){const r=er();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,ue()))}populateOverlays(e,t,r){const s=[];return r.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,c)=>{t.set(o,c)})})}computeViews(e,t,r,s){let i=ln();const o=Ms(),c=function(){return Ms()}();return t.forEach((l,d)=>{const f=r.get(d.key);s.has(d.key)&&(f===void 0||f.mutation instanceof $n)?i=i.insert(d.key,d):f!==void 0?(o.set(d.key,f.mutation.getFieldMask()),Vs(f.mutation,d,f.mutation.getFieldMask(),Fe.now())):o.set(d.key,St.empty())}),this.recalculateAndSaveOverlays(e,i).next(l=>(l.forEach((d,f)=>o.set(d,f)),t.forEach((d,f)=>{var g;return c.set(d,new Ev(f,(g=o.get(d))!==null&&g!==void 0?g:null))}),c))}recalculateAndSaveOverlays(e,t){const r=Ms();let s=new ke((o,c)=>o-c),i=ue();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(const c of o)c.keys().forEach(l=>{const d=t.get(l);if(d===null)return;let f=r.get(l)||St.empty();f=c.applyToLocalView(d,f),r.set(l,f);const g=(s.get(c.batchId)||ue()).add(l);s=s.insert(c.batchId,g)})}).next(()=>{const o=[],c=s.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),d=l.key,f=l.value,g=lf();f.forEach(m=>{if(!i.has(m)){const v=mf(t.get(m),r.get(m));v!==null&&g.set(m,v),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,g))}return L.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,s){return function(o){return W.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):rf(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):L.resolve(er());let c=-1,l=i;return o.next(d=>L.forEach(d,(f,g)=>(c<g.largestBatchId&&(c=g.largestBatchId),i.get(f)?L.resolve():this.remoteDocumentCache.getEntry(e,f).next(m=>{l=l.insert(f,m)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,l,d,ue())).next(f=>({batchId:c,changes:cf(f)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new W(t)).next(r=>{let s=Ss();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){const i=t.collectionGroup;let o=Ss();return this.indexManager.getCollectionParents(e,i).next(c=>L.forEach(c,l=>{const d=function(g,m){return new Zs(m,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)}(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(f=>{f.forEach((g,m)=>{o=o.insert(g,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s))).next(o=>{i.forEach((l,d)=>{const f=d.getKey();o.get(f)===null&&(o=o.insert(f,st.newInvalidDocument(f)))});let c=Ss();return o.forEach((l,d)=>{const f=i.get(l);f!==void 0&&Vs(f.mutation,d,St.empty(),Fe.now()),No(t,d)&&(c=c.insert(l,d))}),c})}}/**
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
 */class wv{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return L.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,function(s){return{id:s.id,version:s.version,createTime:Ut(s.createTime)}}(t)),L.resolve()}getNamedQuery(e,t){return L.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,function(s){return{name:s.name,query:gv(s.bundledQuery),readTime:Ut(s.readTime)}}(t)),L.resolve()}}/**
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
 */class Tv{constructor(){this.overlays=new ke(W.comparator),this.Ir=new Map}getOverlay(e,t){return L.resolve(this.overlays.get(t))}getOverlays(e,t){const r=er();return L.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((s,i)=>{this.ht(e,t,i)}),L.resolve()}removeOverlaysForBatchId(e,t,r){const s=this.Ir.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.Ir.delete(r)),L.resolve()}getOverlaysForCollection(e,t,r){const s=er(),i=t.length+1,o=new W(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){const l=c.getNext().value,d=l.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return L.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new ke((d,f)=>d-f);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>r){let f=i.get(d.largestBatchId);f===null&&(f=er(),i=i.insert(d.largestBatchId,f)),f.set(d.getKey(),d)}}const c=er(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((d,f)=>c.set(d,f)),!(c.size()>=s)););return L.resolve(c)}ht(e,t,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.Ir.get(s.largestBatchId).delete(r.key);this.Ir.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Hy(t,r));let i=this.Ir.get(t);i===void 0&&(i=ue(),this.Ir.set(t,i)),this.Ir.set(t,i.add(r.key))}}/**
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
 */class Iv{constructor(){this.sessionToken=Xe.EMPTY_BYTE_STRING}getSessionToken(e){return L.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,L.resolve()}}/**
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
 */class Oc{constructor(){this.Tr=new Ye(ze.Er),this.dr=new Ye(ze.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){const r=new ze(e,t);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Vr(new ze(e,t))}mr(e,t){e.forEach(r=>this.removeReference(r,t))}gr(e){const t=new W(new Ae([])),r=new ze(t,e),s=new ze(t,e+1),i=[];return this.dr.forEachInRange([r,s],o=>{this.Vr(o),i.push(o.key)}),i}pr(){this.Tr.forEach(e=>this.Vr(e))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){const t=new W(new Ae([])),r=new ze(t,e),s=new ze(t,e+1);let i=ue();return this.dr.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const t=new ze(e,0),r=this.Tr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class ze{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return W.comparator(e.key,t.key)||me(e.wr,t.wr)}static Ar(e,t){return me(e.wr,t.wr)||W.comparator(e.key,t.key)}}/**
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
 */class Av{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new Ye(ze.Er)}checkEmpty(e){return L.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){const i=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Wy(i,t,r,s);this.mutationQueue.push(o);for(const c of s)this.br=this.br.add(new ze(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return L.resolve(o)}lookupMutationBatch(e,t){return L.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=this.vr(r),i=s<0?0:s;return L.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return L.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return L.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new ze(t,0),s=new ze(t,Number.POSITIVE_INFINITY),i=[];return this.br.forEachInRange([r,s],o=>{const c=this.Dr(o.wr);i.push(c)}),L.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Ye(me);return t.forEach(s=>{const i=new ze(s,0),o=new ze(s,Number.POSITIVE_INFINITY);this.br.forEachInRange([i,o],c=>{r=r.add(c.wr)})}),L.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1;let i=r;W.isDocumentKey(i)||(i=i.child(""));const o=new ze(new W(i),0);let c=new Ye(me);return this.br.forEachWhile(l=>{const d=l.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(c=c.add(l.wr)),!0)},o),L.resolve(this.Cr(c))}Cr(e){const t=[];return e.forEach(r=>{const s=this.Dr(r);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){_e(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return L.forEach(t.mutations,s=>{const i=new ze(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.br=r})}On(e){}containsKey(e,t){const r=new ze(t,0),s=this.br.firstAfterOrEqual(r);return L.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,L.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){const t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class Sv{constructor(e){this.Mr=e,this.docs=function(){return new ke(W.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,s=this.docs.get(r),i=s?s.size:0,o=this.Mr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return L.resolve(r?r.document.mutableCopy():st.newInvalidDocument(t))}getEntries(e,t){let r=ln();return t.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():st.newInvalidDocument(s))}),L.resolve(r)}getDocumentsMatchingQuery(e,t,r,s){let i=ln();const o=t.path,c=new W(o.child("")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:d,value:{document:f}}=l.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||ly(cy(f),r)<=0||(s.has(f.key)||No(t,f))&&(i=i.insert(f.key,f.mutableCopy()))}return L.resolve(i)}getAllFromCollectionGroup(e,t,r,s){J()}Or(e,t){return L.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new Rv(this)}getSize(e){return L.resolve(this.size)}}class Rv extends vv{constructor(e){super(),this.cr=e}applyChanges(e){const t=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?t.push(this.cr.addEntry(e,s)):this.cr.removeEntry(r)}),L.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}}/**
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
 */class kv{constructor(e){this.persistence=e,this.Nr=new Xr(t=>Pc(t),Cc),this.lastRemoteSnapshotVersion=ne.min(),this.highestTargetId=0,this.Lr=0,this.Br=new Oc,this.targetCount=0,this.kr=zr.Bn()}forEachTarget(e,t){return this.Nr.forEach((r,s)=>t(s)),L.resolve()}getLastRemoteSnapshotVersion(e){return L.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return L.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),L.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Lr&&(this.Lr=t),L.resolve()}Kn(e){this.Nr.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.kr=new zr(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,L.resolve()}updateTargetData(e,t){return this.Kn(t),L.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,L.resolve()}removeTargets(e,t,r){let s=0;const i=[];return this.Nr.forEach((o,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Nr.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),L.waitFor(i).next(()=>s)}getTargetCount(e){return L.resolve(this.targetCount)}getTargetData(e,t){const r=this.Nr.get(t)||null;return L.resolve(r)}addMatchingKeys(e,t,r){return this.Br.Rr(t,r),L.resolve()}removeMatchingKeys(e,t,r){this.Br.mr(t,r);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),L.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),L.resolve()}getMatchingKeysForTargetId(e,t){const r=this.Br.yr(t);return L.resolve(r)}containsKey(e,t){return L.resolve(this.Br.containsKey(t))}}/**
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
 */class Pv{constructor(e,t){this.qr={},this.overlays={},this.Qr=new Ac(0),this.Kr=!1,this.Kr=!0,this.$r=new Iv,this.referenceDelegate=e(this),this.Ur=new kv(this),this.indexManager=new _v,this.remoteDocumentCache=function(s){return new Sv(s)}(r=>this.referenceDelegate.Wr(r)),this.serializer=new mv(t),this.Gr=new wv(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Tv,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.qr[e.toKey()];return r||(r=new Av(t,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,r){q("MemoryPersistence","Starting transaction:",e);const s=new Cv(this.Qr.next());return this.referenceDelegate.zr(),r(s).next(i=>this.referenceDelegate.jr(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Hr(e,t){return L.or(Object.values(this.qr).map(r=>()=>r.containsKey(e,t)))}}class Cv extends hy{constructor(e){super(),this.currentSequenceNumber=e}}class Lc{constructor(e){this.persistence=e,this.Jr=new Oc,this.Yr=null}static Zr(e){return new Lc(e)}get Xr(){if(this.Yr)return this.Yr;throw J()}addReference(e,t,r){return this.Jr.addReference(r,t),this.Xr.delete(r.toString()),L.resolve()}removeReference(e,t,r){return this.Jr.removeReference(r,t),this.Xr.add(r.toString()),L.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),L.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach(s=>this.Xr.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Xr.add(i.toString()))}).next(()=>r.removeTargetData(e,t))}zr(){this.Yr=new Set}jr(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return L.forEach(this.Xr,r=>{const s=W.fromPath(r);return this.ei(e,s).next(i=>{i||t.removeEntry(s,ne.min())})}).next(()=>(this.Yr=null,t.apply(e)))}updateLimboDocument(e,t){return this.ei(e,t).next(r=>{r?this.Xr.delete(t.toString()):this.Xr.add(t.toString())})}Wr(e){return 0}ei(e,t){return L.or([()=>L.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}}/**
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
 */class xc{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.$i=r,this.Ui=s}static Wi(e,t){let r=ue(),s=ue();for(const i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new xc(e,t.fromCache,r,s)}}/**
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
 */class Dv{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class Mv{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return Mg()?8:dy(ot())>0?6:4}()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,r,s){const i={result:null};return this.Yi(e,t).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.Zi(e,t,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new Dv;return this.Xi(e,t,o).next(c=>{if(i.result=c,this.zi)return this.es(e,t,o,c.size)})}).next(()=>i.result)}es(e,t,r,s){return r.documentReadCount<this.ji?(ws()<=he.DEBUG&&q("QueryEngine","SDK will not create cache indexes for query:",Cr(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),L.resolve()):(ws()<=he.DEBUG&&q("QueryEngine","Query:",Cr(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Hi*s?(ws()<=he.DEBUG&&q("QueryEngine","The SDK decides to create cache indexes for query:",Cr(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Ft(t))):L.resolve())}Yi(e,t){if(qu(t))return L.resolve(null);let r=Ft(t);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(t.limit!==null&&s===1&&(t=lo(t,null,"F"),r=Ft(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=ue(...i);return this.Ji.getDocuments(e,o).next(c=>this.indexManager.getMinOffset(e,r).next(l=>{const d=this.ts(t,c);return this.ns(t,d,o,l.readTime)?this.Yi(e,lo(t,null,"F")):this.rs(e,d,t,l)}))})))}Zi(e,t,r,s){return qu(t)||s.isEqual(ne.min())?L.resolve(null):this.Ji.getDocuments(e,r).next(i=>{const o=this.ts(t,i);return this.ns(t,o,r,s)?L.resolve(null):(ws()<=he.DEBUG&&q("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Cr(t)),this.rs(e,o,t,ay(s,-1)).next(c=>c))})}ts(e,t){let r=new Ye(of(e));return t.forEach((s,i)=>{No(e,i)&&(r=r.add(i))}),r}ns(e,t,r,s){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Xi(e,t,r){return ws()<=he.DEBUG&&q("QueryEngine","Using full collection scan to execute query:",Cr(t)),this.Ji.getDocumentsMatchingQuery(e,t,Fn.min(),r)}rs(e,t,r,s){return this.Ji.getDocumentsMatchingQuery(e,r,s).next(i=>(t.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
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
 */class Vv{constructor(e,t,r,s){this.persistence=e,this.ss=t,this.serializer=s,this.os=new ke(me),this._s=new Xr(i=>Pc(i),Cc),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new bv(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.os))}}function Nv(n,e,t,r){return new Vv(n,e,t,r)}async function Rf(n,e){const t=re(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,t.ls(e),t.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],c=[];let l=ue();for(const d of s){o.push(d.batchId);for(const f of d.mutations)l=l.add(f.key)}for(const d of i){c.push(d.batchId);for(const f of d.mutations)l=l.add(f.key)}return t.localDocuments.getDocuments(r,l).next(d=>({hs:d,removedBatchIds:o,addedBatchIds:c}))})})}function Ov(n,e){const t=re(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=t.cs.newChangeBuffer({trackRemovals:!0});return function(c,l,d,f){const g=d.batch,m=g.keys();let v=L.resolve();return m.forEach(R=>{v=v.next(()=>f.getEntry(l,R)).next(D=>{const A=d.docVersions.get(R);_e(A!==null),D.version.compareTo(A)<0&&(g.applyToRemoteDocument(D,d),D.isValidDocument()&&(D.setReadTime(d.commitVersion),f.addEntry(D)))})}),v.next(()=>c.mutationQueue.removeMutationBatch(l,g))}(t,r,e,i).next(()=>i.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let l=ue();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(l=l.add(c.batch.mutations[d].key));return l}(e))).next(()=>t.localDocuments.getDocuments(r,s))})}function kf(n){const e=re(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Ur.getLastRemoteSnapshotVersion(t))}function Lv(n,e){const t=re(n),r=e.snapshotVersion;let s=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=t.cs.newChangeBuffer({trackRemovals:!0});s=t.os;const c=[];e.targetChanges.forEach((f,g)=>{const m=s.get(g);if(!m)return;c.push(t.Ur.removeMatchingKeys(i,f.removedDocuments,g).next(()=>t.Ur.addMatchingKeys(i,f.addedDocuments,g)));let v=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(g)!==null?v=v.withResumeToken(Xe.EMPTY_BYTE_STRING,ne.min()).withLastLimboFreeSnapshotVersion(ne.min()):f.resumeToken.approximateByteSize()>0&&(v=v.withResumeToken(f.resumeToken,r)),s=s.insert(g,v),function(D,A,x){return D.resumeToken.approximateByteSize()===0||A.snapshotVersion.toMicroseconds()-D.snapshotVersion.toMicroseconds()>=3e8?!0:x.addedDocuments.size+x.modifiedDocuments.size+x.removedDocuments.size>0}(m,v,f)&&c.push(t.Ur.updateTargetData(i,v))});let l=ln(),d=ue();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,f))}),c.push(xv(i,o,e.documentUpdates).next(f=>{l=f.Ps,d=f.Is})),!r.isEqual(ne.min())){const f=t.Ur.getLastRemoteSnapshotVersion(i).next(g=>t.Ur.setTargetsMetadata(i,i.currentSequenceNumber,r));c.push(f)}return L.waitFor(c).next(()=>o.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,l,d)).next(()=>l)}).then(i=>(t.os=s,i))}function xv(n,e,t){let r=ue(),s=ue();return t.forEach(i=>r=r.add(i)),e.getEntries(n,r).next(i=>{let o=ln();return t.forEach((c,l)=>{const d=i.get(c);l.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(c)),l.isNoDocument()&&l.version.isEqual(ne.min())?(e.removeEntry(c,l.readTime),o=o.insert(c,l)):!d.isValidDocument()||l.version.compareTo(d.version)>0||l.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(l),o=o.insert(c,l)):q("LocalStore","Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",l.version)}),{Ps:o,Is:s}})}function Fv(n,e){const t=re(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function Uv(n,e){const t=re(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return t.Ur.getTargetData(r,e).next(i=>i?(s=i,L.resolve(s)):t.Ur.allocateTargetId(r).next(o=>(s=new Dn(e,o,"TargetPurposeListen",r.currentSequenceNumber),t.Ur.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=t.os.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.os=t.os.insert(r.targetId,r),t._s.set(e,r.targetId)),r})}async function Ya(n,e,t){const r=re(n),s=r.os.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!Js(o))throw o;q("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}r.os=r.os.remove(e),r._s.delete(s.target)}function th(n,e,t){const r=re(n);let s=ne.min(),i=ue();return r.persistence.runTransaction("Execute query","readwrite",o=>function(l,d,f){const g=re(l),m=g._s.get(f);return m!==void 0?L.resolve(g.os.get(m)):g.Ur.getTargetData(d,f)}(r,o,Ft(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(o,c.targetId).next(l=>{i=l})}).next(()=>r.ss.getDocumentsMatchingQuery(o,e,t?s:ne.min(),t?i:ue())).next(c=>(Bv(r,Cy(e),c),{documents:c,Ts:i})))}function Bv(n,e,t){let r=n.us.get(e)||ne.min();t.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),n.us.set(e,r)}class nh{constructor(){this.activeTargetIds=Ly()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class $v{constructor(){this.so=new nh,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,r){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new nh,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class jv{_o(e){}shutdown(){}}/**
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
 */class rh{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){q("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.ho)e(0)}lo(){q("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.ho)e(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let Di=null;function ba(){return Di===null?Di=function(){return 268435456+Math.round(2147483648*Math.random())}():Di++,"0x"+Di.toString(16)}/**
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
 */const zv={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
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
 */class qv{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}}/**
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
 */const rt="WebChannelConnection";class Wv extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;const r=t.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+t.host,this.vo=`projects/${s}/databases/${i}`,this.Co=this.databaseId.database==="(default)"?`project_id=${s}`:`project_id=${s}&database_id=${i}`}get Fo(){return!1}Mo(t,r,s,i,o){const c=ba(),l=this.xo(t,r.toUriEncodedString());q("RestConnection",`Sending RPC '${t}' ${c}:`,l,s);const d={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(d,i,o),this.No(t,l,d,s).then(f=>(q("RestConnection",`Received RPC '${t}' ${c}: `,f),f),f=>{throw Fs("RestConnection",`RPC '${t}' ${c} failed with error: `,f,"url: ",l,"request:",s),f})}Lo(t,r,s,i,o,c){return this.Mo(t,r,s,i,o)}Oo(t,r,s){t["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Yr}(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((i,o)=>t[o]=i),s&&s.headers.forEach((i,o)=>t[o]=i)}xo(t,r){const s=zv[t];return`${this.Do}/v1/${r}:${s}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,r,s){const i=ba();return new Promise((o,c)=>{const l=new jd;l.setWithCredentials(!0),l.listenOnce(zd.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case $i.NO_ERROR:const f=l.getResponseJson();q(rt,`XHR for RPC '${e}' ${i} received:`,JSON.stringify(f)),o(f);break;case $i.TIMEOUT:q(rt,`RPC '${e}' ${i} timed out`),c(new j(M.DEADLINE_EXCEEDED,"Request time out"));break;case $i.HTTP_ERROR:const g=l.getStatus();if(q(rt,`RPC '${e}' ${i} failed with status:`,g,"response text:",l.getResponseText()),g>0){let m=l.getResponseJson();Array.isArray(m)&&(m=m[0]);const v=m?.error;if(v&&v.status&&v.message){const R=function(A){const x=A.toLowerCase().replace(/_/g,"-");return Object.values(M).indexOf(x)>=0?x:M.UNKNOWN}(v.status);c(new j(R,v.message))}else c(new j(M.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new j(M.UNAVAILABLE,"Connection failed."));break;default:J()}}finally{q(rt,`RPC '${e}' ${i} completed.`)}});const d=JSON.stringify(s);q(rt,`RPC '${e}' ${i} sending request:`,s),l.send(t,"POST",d,r,15)})}Bo(e,t,r){const s=ba(),i=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Hd(),c=Wd(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(l.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(l.useFetchStreams=!0),this.Oo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;const f=i.join("");q(rt,`Creating RPC '${e}' stream ${s}: ${f}`,l);const g=o.createWebChannel(f,l);let m=!1,v=!1;const R=new qv({Io:A=>{v?q(rt,`Not sending because RPC '${e}' stream ${s} is closed:`,A):(m||(q(rt,`Opening RPC '${e}' stream ${s} transport.`),g.open(),m=!0),q(rt,`RPC '${e}' stream ${s} sending:`,A),g.send(A))},To:()=>g.close()}),D=(A,x,N)=>{A.listen(x,B=>{try{N(B)}catch(G){setTimeout(()=>{throw G},0)}})};return D(g,As.EventType.OPEN,()=>{v||(q(rt,`RPC '${e}' stream ${s} transport opened.`),R.yo())}),D(g,As.EventType.CLOSE,()=>{v||(v=!0,q(rt,`RPC '${e}' stream ${s} transport closed`),R.So())}),D(g,As.EventType.ERROR,A=>{v||(v=!0,Fs(rt,`RPC '${e}' stream ${s} transport errored:`,A),R.So(new j(M.UNAVAILABLE,"The operation could not be completed")))}),D(g,As.EventType.MESSAGE,A=>{var x;if(!v){const N=A.data[0];_e(!!N);const B=N,G=B.error||((x=B[0])===null||x===void 0?void 0:x.error);if(G){q(rt,`RPC '${e}' stream ${s} received error:`,G);const te=G.status;let H=function(b){const I=Oe[b];if(I!==void 0)return _f(I)}(te),S=G.message;H===void 0&&(H=M.INTERNAL,S="Unknown error status: "+te+" with message "+G.message),v=!0,R.So(new j(H,S)),g.close()}else q(rt,`RPC '${e}' stream ${s} received:`,N),R.bo(N)}}),D(c,qd.STAT_EVENT,A=>{A.stat===Ba.PROXY?q(rt,`RPC '${e}' stream ${s} detected buffering proxy`):A.stat===Ba.NOPROXY&&q(rt,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{R.wo()},0),R}}function wa(){return typeof document<"u"?document:null}/**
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
 */function Uo(n){return new tv(n,!0)}/**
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
 */class Pf{constructor(e,t,r=1e3,s=1.5,i=6e4){this.ui=e,this.timerId=t,this.ko=r,this.qo=s,this.Qo=i,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();const t=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),s=Math.max(0,t-r);s>0&&q("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,s,()=>(this.Uo=Date.now(),e())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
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
 */class Cf{constructor(e,t,r,s,i,o,c,l){this.ui=e,this.Ho=r,this.Jo=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new Pf(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===M.RESOURCE_EXHAUSTED?(cn(t.toString()),cn("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===M.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;const e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.Yo===t&&this.P_(r,s)},r=>{e(()=>{const s=new j(M.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(s)})})}P_(e,t){const r=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo(()=>{r(()=>this.listener.Eo())}),this.stream.Ro(()=>{r(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(s=>{r(()=>this.I_(s))}),this.stream.onMessage(s=>{r(()=>++this.e_==1?this.E_(s):this.onNext(s))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(e){return q("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget(()=>this.Yo===e?t():(q("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class Hv extends Cf{constructor(e,t,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();const t=sv(this.serializer,e),r=function(i){if(!("targetChange"in i))return ne.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?ne.min():o.readTime?Ut(o.readTime):ne.min()}(e);return this.listener.d_(t,r)}A_(e){const t={};t.database=Qa(this.serializer),t.addTarget=function(i,o){let c;const l=o.target;if(c=qa(l)?{documents:av(i,l)}:{query:cv(i,l)._t},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=Ef(i,o.resumeToken);const d=Ha(i,o.expectedCount);d!==null&&(c.expectedCount=d)}else if(o.snapshotVersion.compareTo(ne.min())>0){c.readTime=fo(i,o.snapshotVersion.toTimestamp());const d=Ha(i,o.expectedCount);d!==null&&(c.expectedCount=d)}return c}(this.serializer,e);const r=uv(this.serializer,e);r&&(t.labels=r),this.a_(t)}R_(e){const t={};t.database=Qa(this.serializer),t.removeTarget=e,this.a_(t)}}class Gv extends Cf{constructor(e,t,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,o),this.serializer=i}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return _e(!!e.streamToken),this.lastStreamToken=e.streamToken,_e(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){_e(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();const t=ov(e.writeResults,e.commitTime),r=Ut(e.commitTime);return this.listener.g_(r,t)}p_(){const e={};e.database=Qa(this.serializer),this.a_(e)}m_(e){const t={streamToken:this.lastStreamToken,writes:e.map(r=>iv(this.serializer,r))};this.a_(t)}}/**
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
 */class Kv extends class{}{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.y_=!1}w_(){if(this.y_)throw new j(M.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,r,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Mo(e,Ga(t,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new j(M.UNKNOWN,i.toString())})}Lo(e,t,r,s,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,c])=>this.connection.Lo(e,Ga(t,r),s,o,c,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new j(M.UNKNOWN,o.toString())})}terminate(){this.y_=!0,this.connection.terminate()}}class Qv{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(cn(t),this.D_=!1):q("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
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
 */class Yv{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=i,this.k_._o(o=>{r.enqueueAndForget(async()=>{fr(this)&&(q("RemoteStore","Restarting streams for network reachability change."),await async function(l){const d=re(l);d.L_.add(4),await ni(d),d.q_.set("Unknown"),d.L_.delete(4),await Bo(d)}(this))})}),this.q_=new Qv(r,s)}}async function Bo(n){if(fr(n))for(const e of n.B_)await e(!0)}async function ni(n){for(const e of n.B_)await e(!1)}function Df(n,e){const t=re(n);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),$c(t)?Bc(t):Jr(t).r_()&&Uc(t,e))}function Fc(n,e){const t=re(n),r=Jr(t);t.N_.delete(e),r.r_()&&Mf(t,e),t.N_.size===0&&(r.r_()?r.o_():fr(t)&&t.q_.set("Unknown"))}function Uc(n,e){if(n.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ne.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}Jr(n).A_(e)}function Mf(n,e){n.Q_.xe(e),Jr(n).R_(e)}function Bc(n){n.Q_=new Xy({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>n.N_.get(e)||null,tt:()=>n.datastore.serializer.databaseId}),Jr(n).start(),n.q_.v_()}function $c(n){return fr(n)&&!Jr(n).n_()&&n.N_.size>0}function fr(n){return re(n).L_.size===0}function Vf(n){n.Q_=void 0}async function Xv(n){n.q_.set("Online")}async function Jv(n){n.N_.forEach((e,t)=>{Uc(n,e)})}async function Zv(n,e){Vf(n),$c(n)?(n.q_.M_(e),Bc(n)):n.q_.set("Unknown")}async function e0(n,e,t){if(n.q_.set("Online"),e instanceof vf&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const c of i.targetIds)s.N_.has(c)&&(await s.remoteSyncer.rejectListen(c,o),s.N_.delete(c),s.Q_.removeTarget(c))}(n,e)}catch(r){q("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await po(n,r)}else if(e instanceof qi?n.Q_.Ke(e):e instanceof yf?n.Q_.He(e):n.Q_.We(e),!t.isEqual(ne.min()))try{const r=await kf(n.localStore);t.compareTo(r)>=0&&await function(i,o){const c=i.Q_.rt(o);return c.targetChanges.forEach((l,d)=>{if(l.resumeToken.approximateByteSize()>0){const f=i.N_.get(d);f&&i.N_.set(d,f.withResumeToken(l.resumeToken,o))}}),c.targetMismatches.forEach((l,d)=>{const f=i.N_.get(l);if(!f)return;i.N_.set(l,f.withResumeToken(Xe.EMPTY_BYTE_STRING,f.snapshotVersion)),Mf(i,l);const g=new Dn(f.target,l,d,f.sequenceNumber);Uc(i,g)}),i.remoteSyncer.applyRemoteEvent(c)}(n,t)}catch(r){q("RemoteStore","Failed to raise snapshot:",r),await po(n,r)}}async function po(n,e,t){if(!Js(e))throw e;n.L_.add(1),await ni(n),n.q_.set("Offline"),t||(t=()=>kf(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{q("RemoteStore","Retrying IndexedDB access"),await t(),n.L_.delete(1),await Bo(n)})}function Nf(n,e){return e().catch(t=>po(n,t,e))}async function $o(n){const e=re(n),t=Bn(e);let r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;t0(e);)try{const s=await Fv(e.localStore,r);if(s===null){e.O_.length===0&&t.o_();break}r=s.batchId,n0(e,s)}catch(s){await po(e,s)}Of(e)&&Lf(e)}function t0(n){return fr(n)&&n.O_.length<10}function n0(n,e){n.O_.push(e);const t=Bn(n);t.r_()&&t.V_&&t.m_(e.mutations)}function Of(n){return fr(n)&&!Bn(n).n_()&&n.O_.length>0}function Lf(n){Bn(n).start()}async function r0(n){Bn(n).p_()}async function s0(n){const e=Bn(n);for(const t of n.O_)e.m_(t.mutations)}async function i0(n,e,t){const r=n.O_.shift(),s=Mc.from(r,e,t);await Nf(n,()=>n.remoteSyncer.applySuccessfulWrite(s)),await $o(n)}async function o0(n,e){e&&Bn(n).V_&&await async function(r,s){if(function(o){return Ky(o)&&o!==M.ABORTED}(s.code)){const i=r.O_.shift();Bn(r).s_(),await Nf(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await $o(r)}}(n,e),Of(n)&&Lf(n)}async function sh(n,e){const t=re(n);t.asyncQueue.verifyOperationInProgress(),q("RemoteStore","RemoteStore received new credentials");const r=fr(t);t.L_.add(3),await ni(t),r&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await Bo(t)}async function a0(n,e){const t=re(n);e?(t.L_.delete(2),await Bo(t)):e||(t.L_.add(2),await ni(t),t.q_.set("Unknown"))}function Jr(n){return n.K_||(n.K_=function(t,r,s){const i=re(t);return i.w_(),new Hv(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(n.datastore,n.asyncQueue,{Eo:Xv.bind(null,n),Ro:Jv.bind(null,n),mo:Zv.bind(null,n),d_:e0.bind(null,n)}),n.B_.push(async e=>{e?(n.K_.s_(),$c(n)?Bc(n):n.q_.set("Unknown")):(await n.K_.stop(),Vf(n))})),n.K_}function Bn(n){return n.U_||(n.U_=function(t,r,s){const i=re(t);return i.w_(),new Gv(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:r0.bind(null,n),mo:o0.bind(null,n),f_:s0.bind(null,n),g_:i0.bind(null,n)}),n.B_.push(async e=>{e?(n.U_.s_(),await $o(n)):(await n.U_.stop(),n.O_.length>0&&(q("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))})),n.U_}/**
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
 */class jc{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new sn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){const o=Date.now()+r,c=new jc(e,t,o,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new j(M.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function zc(n,e){if(cn("AsyncQueue",`${e}: ${n}`),Js(n))return new j(M.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class Nr{constructor(e){this.comparator=e?(t,r)=>e(t,r)||W.comparator(t.key,r.key):(t,r)=>W.comparator(t.key,r.key),this.keyedMap=Ss(),this.sortedSet=new ke(this.comparator)}static emptySet(e){return new Nr(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Nr)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new Nr;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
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
 */class ih{constructor(){this.W_=new ke(W.comparator)}track(e){const t=e.doc.key,r=this.W_.get(t);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(t,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(t):e.type===1&&r.type===2?this.W_=this.W_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):J():this.W_=this.W_.insert(t,e)}G_(){const e=[];return this.W_.inorderTraversal((t,r)=>{e.push(r)}),e}}class qr{constructor(e,t,r,s,i,o,c,l,d){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=d}static fromInitialDocuments(e,t,r,s,i){const o=[];return t.forEach(c=>{o.push({type:0,doc:c})}),new qr(e,t,Nr.emptySet(t),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Vo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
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
 */class c0{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some(e=>e.J_())}}class l0{constructor(){this.queries=oh(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,r){const s=re(t),i=s.queries;s.queries=oh(),i.forEach((o,c)=>{for(const l of c.j_)l.onError(r)})})(this,new j(M.ABORTED,"Firestore shutting down"))}}function oh(){return new Xr(n=>sf(n),Vo)}async function qc(n,e){const t=re(n);let r=3;const s=e.query;let i=t.queries.get(s);i?!i.H_()&&e.J_()&&(r=2):(i=new c0,r=e.J_()?0:1);try{switch(r){case 0:i.z_=await t.onListen(s,!0);break;case 1:i.z_=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){const c=zc(o,`Initialization of query '${Cr(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.j_.push(e),e.Z_(t.onlineState),i.z_&&e.X_(i.z_)&&Hc(t)}async function Wc(n,e){const t=re(n),r=e.query;let s=3;const i=t.queries.get(r);if(i){const o=i.j_.indexOf(e);o>=0&&(i.j_.splice(o,1),i.j_.length===0?s=e.J_()?0:1:!i.H_()&&e.J_()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function u0(n,e){const t=re(n);let r=!1;for(const s of e){const i=s.query,o=t.queries.get(i);if(o){for(const c of o.j_)c.X_(s)&&(r=!0);o.z_=s}}r&&Hc(t)}function h0(n,e,t){const r=re(n),s=r.queries.get(e);if(s)for(const i of s.j_)i.onError(t);r.queries.delete(e)}function Hc(n){n.Y_.forEach(e=>{e.next()})}var Xa,ah;(ah=Xa||(Xa={})).ea="default",ah.Cache="cache";class Gc{constructor(e,t,r){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new qr(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;const r=t!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;const t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=qr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==Xa.Cache}}/**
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
 */class xf{constructor(e){this.key=e}}class Ff{constructor(e){this.key=e}}class d0{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=ue(),this.mutatedKeys=ue(),this.Aa=of(e),this.Ra=new Nr(this.Aa)}get Va(){return this.Ta}ma(e,t){const r=t?t.fa:new ih,s=t?t.Ra:this.Ra;let i=t?t.mutatedKeys:this.mutatedKeys,o=s,c=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((f,g)=>{const m=s.get(f),v=No(this.query,g)?g:null,R=!!m&&this.mutatedKeys.has(m.key),D=!!v&&(v.hasLocalMutations||this.mutatedKeys.has(v.key)&&v.hasCommittedMutations);let A=!1;m&&v?m.data.isEqual(v.data)?R!==D&&(r.track({type:3,doc:v}),A=!0):this.ga(m,v)||(r.track({type:2,doc:v}),A=!0,(l&&this.Aa(v,l)>0||d&&this.Aa(v,d)<0)&&(c=!0)):!m&&v?(r.track({type:0,doc:v}),A=!0):m&&!v&&(r.track({type:1,doc:m}),A=!0,(l||d)&&(c=!0)),A&&(v?(o=o.add(v),i=D?i.add(f):i.delete(f)):(o=o.delete(f),i=i.delete(f)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const f=this.query.limitType==="F"?o.last():o.first();o=o.delete(f.key),i=i.delete(f.key),r.track({type:1,doc:f})}return{Ra:o,fa:r,ns:c,mutatedKeys:i}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){const i=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;const o=e.fa.G_();o.sort((f,g)=>function(v,R){const D=A=>{switch(A){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return J()}};return D(v)-D(R)}(f.type,g.type)||this.Aa(f.doc,g.doc)),this.pa(r),s=s!=null&&s;const c=t&&!s?this.ya():[],l=this.da.size===0&&this.current&&!s?1:0,d=l!==this.Ea;return this.Ea=l,o.length!==0||d?{snapshot:new qr(this.query,e.Ra,i,o,e.mutatedKeys,l===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:c}:{wa:c}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new ih,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach(t=>this.Ta=this.Ta.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ta=this.Ta.delete(t)),this.current=e.current)}ya(){if(!this.current)return[];const e=this.da;this.da=ue(),this.Ra.forEach(r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))});const t=[];return e.forEach(r=>{this.da.has(r)||t.push(new Ff(r))}),this.da.forEach(r=>{e.has(r)||t.push(new xf(r))}),t}ba(e){this.Ta=e.Ts,this.da=ue();const t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return qr.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}}class f0{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class p0{constructor(e){this.key=e,this.va=!1}}class m0{constructor(e,t,r,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Ca={},this.Fa=new Xr(c=>sf(c),Vo),this.Ma=new Map,this.xa=new Set,this.Oa=new ke(W.comparator),this.Na=new Map,this.La=new Oc,this.Ba={},this.ka=new Map,this.qa=zr.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function g0(n,e,t=!0){const r=qf(n);let s;const i=r.Fa.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Da()):s=await Uf(r,e,t,!0),s}async function _0(n,e){const t=qf(n);await Uf(t,e,!0,!1)}async function Uf(n,e,t,r){const s=await Uv(n.localStore,Ft(e)),i=s.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t);let c;return r&&(c=await y0(n,e,i,o==="current",s.resumeToken)),n.isPrimaryClient&&t&&Df(n.remoteStore,s),c}async function y0(n,e,t,r,s){n.Ka=(g,m,v)=>async function(D,A,x,N){let B=A.view.ma(x);B.ns&&(B=await th(D.localStore,A.query,!1).then(({documents:S})=>A.view.ma(S,B)));const G=N&&N.targetChanges.get(A.targetId),te=N&&N.targetMismatches.get(A.targetId)!=null,H=A.view.applyChanges(B,D.isPrimaryClient,G,te);return lh(D,A.targetId,H.wa),H.snapshot}(n,g,m,v);const i=await th(n.localStore,e,!0),o=new d0(e,i.Ts),c=o.ma(i.documents),l=ti.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),d=o.applyChanges(c,n.isPrimaryClient,l);lh(n,t,d.wa);const f=new f0(e,t,o);return n.Fa.set(e,f),n.Ma.has(t)?n.Ma.get(t).push(e):n.Ma.set(t,[e]),d.snapshot}async function v0(n,e,t){const r=re(n),s=r.Fa.get(e),i=r.Ma.get(s.targetId);if(i.length>1)return r.Ma.set(s.targetId,i.filter(o=>!Vo(o,e))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Ya(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),t&&Fc(r.remoteStore,s.targetId),Ja(r,s.targetId)}).catch(Xs)):(Ja(r,s.targetId),await Ya(r.localStore,s.targetId,!0))}async function E0(n,e){const t=re(n),r=t.Fa.get(e),s=t.Ma.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Fc(t.remoteStore,r.targetId))}async function b0(n,e,t){const r=k0(n);try{const s=await function(o,c){const l=re(o),d=Fe.now(),f=c.reduce((v,R)=>v.add(R.key),ue());let g,m;return l.persistence.runTransaction("Locally write mutations","readwrite",v=>{let R=ln(),D=ue();return l.cs.getEntries(v,f).next(A=>{R=A,R.forEach((x,N)=>{N.isValidDocument()||(D=D.add(x))})}).next(()=>l.localDocuments.getOverlayedDocuments(v,R)).next(A=>{g=A;const x=[];for(const N of c){const B=zy(N,g.get(N.key).overlayedDocument);B!=null&&x.push(new $n(N.key,B,Yd(B.value.mapValue),yt.exists(!0)))}return l.mutationQueue.addMutationBatch(v,d,x,c)}).next(A=>{m=A;const x=A.applyToLocalDocumentSet(g,D);return l.documentOverlayCache.saveOverlays(v,A.batchId,x)})}).then(()=>({batchId:m.batchId,changes:cf(g)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,c,l){let d=o.Ba[o.currentUser.toKey()];d||(d=new ke(me)),d=d.insert(c,l),o.Ba[o.currentUser.toKey()]=d}(r,s.batchId,t),await ri(r,s.changes),await $o(r.remoteStore)}catch(s){const i=zc(s,"Failed to persist write");t.reject(i)}}async function Bf(n,e){const t=re(n);try{const r=await Lv(t.localStore,e);e.targetChanges.forEach((s,i)=>{const o=t.Na.get(i);o&&(_e(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1),s.addedDocuments.size>0?o.va=!0:s.modifiedDocuments.size>0?_e(o.va):s.removedDocuments.size>0&&(_e(o.va),o.va=!1))}),await ri(t,r,e)}catch(r){await Xs(r)}}function ch(n,e,t){const r=re(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const s=[];r.Fa.forEach((i,o)=>{const c=o.view.Z_(e);c.snapshot&&s.push(c.snapshot)}),function(o,c){const l=re(o);l.onlineState=c;let d=!1;l.queries.forEach((f,g)=>{for(const m of g.j_)m.Z_(c)&&(d=!0)}),d&&Hc(l)}(r.eventManager,e),s.length&&r.Ca.d_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function w0(n,e,t){const r=re(n);r.sharedClientState.updateQueryState(e,"rejected",t);const s=r.Na.get(e),i=s&&s.key;if(i){let o=new ke(W.comparator);o=o.insert(i,st.newNoDocument(i,ne.min()));const c=ue().add(i),l=new Fo(ne.min(),new Map,new ke(me),o,c);await Bf(r,l),r.Oa=r.Oa.remove(i),r.Na.delete(e),Kc(r)}else await Ya(r.localStore,e,!1).then(()=>Ja(r,e,t)).catch(Xs)}async function T0(n,e){const t=re(n),r=e.batch.batchId;try{const s=await Ov(t.localStore,e);jf(t,r,null),$f(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await ri(t,s)}catch(s){await Xs(s)}}async function I0(n,e,t){const r=re(n);try{const s=await function(o,c){const l=re(o);return l.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let f;return l.mutationQueue.lookupMutationBatch(d,c).next(g=>(_e(g!==null),f=g.keys(),l.mutationQueue.removeMutationBatch(d,g))).next(()=>l.mutationQueue.performConsistencyCheck(d)).next(()=>l.documentOverlayCache.removeOverlaysForBatchId(d,f,c)).next(()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,f)).next(()=>l.localDocuments.getDocuments(d,f))})}(r.localStore,e);jf(r,e,t),$f(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await ri(r,s)}catch(s){await Xs(s)}}function $f(n,e){(n.ka.get(e)||[]).forEach(t=>{t.resolve()}),n.ka.delete(e)}function jf(n,e,t){const r=re(n);let s=r.Ba[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ba[r.currentUser.toKey()]=s}}function Ja(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Ma.get(e))n.Fa.delete(r),t&&n.Ca.$a(r,t);n.Ma.delete(e),n.isPrimaryClient&&n.La.gr(e).forEach(r=>{n.La.containsKey(r)||zf(n,r)})}function zf(n,e){n.xa.delete(e.path.canonicalString());const t=n.Oa.get(e);t!==null&&(Fc(n.remoteStore,t),n.Oa=n.Oa.remove(e),n.Na.delete(t),Kc(n))}function lh(n,e,t){for(const r of t)r instanceof xf?(n.La.addReference(r.key,e),A0(n,r)):r instanceof Ff?(q("SyncEngine","Document no longer in limbo: "+r.key),n.La.removeReference(r.key,e),n.La.containsKey(r.key)||zf(n,r.key)):J()}function A0(n,e){const t=e.key,r=t.path.canonicalString();n.Oa.get(t)||n.xa.has(r)||(q("SyncEngine","New document in limbo: "+t),n.xa.add(r),Kc(n))}function Kc(n){for(;n.xa.size>0&&n.Oa.size<n.maxConcurrentLimboResolutions;){const e=n.xa.values().next().value;n.xa.delete(e);const t=new W(Ae.fromString(e)),r=n.qa.next();n.Na.set(r,new p0(t)),n.Oa=n.Oa.insert(t,r),Df(n.remoteStore,new Dn(Ft(Mo(t.path)),r,"TargetPurposeLimboResolution",Ac.oe))}}async function ri(n,e,t){const r=re(n),s=[],i=[],o=[];r.Fa.isEmpty()||(r.Fa.forEach((c,l)=>{o.push(r.Ka(l,e,t).then(d=>{var f;if((d||t)&&r.isPrimaryClient){const g=d?!d.fromCache:(f=t?.targetChanges.get(l.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(l.targetId,g?"current":"not-current")}if(d){s.push(d);const g=xc.Wi(l.targetId,d);i.push(g)}}))}),await Promise.all(o),r.Ca.d_(s),await async function(l,d){const f=re(l);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",g=>L.forEach(d,m=>L.forEach(m.$i,v=>f.persistence.referenceDelegate.addReference(g,m.targetId,v)).next(()=>L.forEach(m.Ui,v=>f.persistence.referenceDelegate.removeReference(g,m.targetId,v)))))}catch(g){if(!Js(g))throw g;q("LocalStore","Failed to update sequence numbers: "+g)}for(const g of d){const m=g.targetId;if(!g.fromCache){const v=f.os.get(m),R=v.snapshotVersion,D=v.withLastLimboFreeSnapshotVersion(R);f.os=f.os.insert(m,D)}}}(r.localStore,i))}async function S0(n,e){const t=re(n);if(!t.currentUser.isEqual(e)){q("SyncEngine","User change. New user:",e.toKey());const r=await Rf(t.localStore,e);t.currentUser=e,function(i,o){i.ka.forEach(c=>{c.forEach(l=>{l.reject(new j(M.CANCELLED,o))})}),i.ka.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await ri(t,r.hs)}}function R0(n,e){const t=re(n),r=t.Na.get(e);if(r&&r.va)return ue().add(r.key);{let s=ue();const i=t.Ma.get(e);if(!i)return s;for(const o of i){const c=t.Fa.get(o);s=s.unionWith(c.view.Va)}return s}}function qf(n){const e=re(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Bf.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=R0.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=w0.bind(null,e),e.Ca.d_=u0.bind(null,e.eventManager),e.Ca.$a=h0.bind(null,e.eventManager),e}function k0(n){const e=re(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=T0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=I0.bind(null,e),e}class mo{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Uo(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return Nv(this.persistence,new Mv,e.initialUser,this.serializer)}Ga(e){return new Pv(Lc.Zr,this.serializer)}Wa(e){return new $v}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}mo.provider={build:()=>new mo};class Za{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>ch(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=S0.bind(null,this.syncEngine),await a0(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new l0}()}createDatastore(e){const t=Uo(e.databaseInfo.databaseId),r=function(i){return new Wv(i)}(e.databaseInfo);return function(i,o,c,l){return new Kv(i,o,c,l)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(r,s,i,o,c){return new Yv(r,s,i,o,c)}(this.localStore,this.datastore,e.asyncQueue,t=>ch(this.syncEngine,t,0),function(){return rh.D()?new rh:new jv}())}createSyncEngine(e,t){return function(s,i,o,c,l,d,f){const g=new m0(s,i,o,c,l,d);return f&&(g.Qa=!0),g}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(s){const i=re(s);q("RemoteStore","RemoteStore shutting down."),i.L_.add(5),await ni(i),i.k_.shutdown(),i.q_.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}Za.provider={build:()=>new Za};/**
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
 */class Qc{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):cn("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout(()=>{this.muted||e(t)},0)}}/**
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
 */class P0{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=s,this.user=mt.UNAUTHENTICATED,this.clientId=Gd.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{q("FirestoreClient","Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(q("FirestoreClient","Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new sn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=zc(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function Ta(n,e){n.asyncQueue.verifyOperationInProgress(),q("FirestoreClient","Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async s=>{r.isEqual(s)||(await Rf(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function uh(n,e){n.asyncQueue.verifyOperationInProgress();const t=await C0(n);q("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>sh(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,s)=>sh(e.remoteStore,s)),n._onlineComponents=e}async function C0(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){q("FirestoreClient","Using user provided OfflineComponentProvider");try{await Ta(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!function(s){return s.name==="FirebaseError"?s.code===M.FAILED_PRECONDITION||s.code===M.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(t))throw t;Fs("Error using user provided cache. Falling back to memory cache: "+t),await Ta(n,new mo)}}else q("FirestoreClient","Using default OfflineComponentProvider"),await Ta(n,new mo);return n._offlineComponents}async function Wf(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(q("FirestoreClient","Using user provided OnlineComponentProvider"),await uh(n,n._uninitializedComponentsProvider._online)):(q("FirestoreClient","Using default OnlineComponentProvider"),await uh(n,new Za))),n._onlineComponents}function D0(n){return Wf(n).then(e=>e.syncEngine)}async function go(n){const e=await Wf(n),t=e.eventManager;return t.onListen=g0.bind(null,e.syncEngine),t.onUnlisten=v0.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=_0.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=E0.bind(null,e.syncEngine),t}function M0(n,e,t={}){const r=new sn;return n.asyncQueue.enqueueAndForget(async()=>function(i,o,c,l,d){const f=new Qc({next:m=>{f.Za(),o.enqueueAndForget(()=>Wc(i,g));const v=m.docs.has(c);!v&&m.fromCache?d.reject(new j(M.UNAVAILABLE,"Failed to get document because the client is offline.")):v&&m.fromCache&&l&&l.source==="server"?d.reject(new j(M.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),g=new Gc(Mo(c.path),f,{includeMetadataChanges:!0,_a:!0});return qc(i,g)}(await go(n),n.asyncQueue,e,t,r)),r.promise}function V0(n,e,t={}){const r=new sn;return n.asyncQueue.enqueueAndForget(async()=>function(i,o,c,l,d){const f=new Qc({next:m=>{f.Za(),o.enqueueAndForget(()=>Wc(i,g)),m.fromCache&&l.source==="server"?d.reject(new j(M.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(m)},error:m=>d.reject(m)}),g=new Gc(c,f,{includeMetadataChanges:!0,_a:!0});return qc(i,g)}(await go(n),n.asyncQueue,e,t,r)),r.promise}/**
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
 */function Hf(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const hh=new Map;/**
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
 */function Gf(n,e,t){if(!t)throw new j(M.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function N0(n,e,t,r){if(e===!0&&r===!0)throw new j(M.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function dh(n){if(!W.isDocumentKey(n))throw new j(M.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function fh(n){if(W.isDocumentKey(n))throw new j(M.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function jo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":J()}function Ct(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new j(M.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=jo(n);throw new j(M.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */class ph{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new j(M.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new j(M.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}N0("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Hf((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new j(M.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new j(M.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new j(M.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Yc{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new ph({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new j(M.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new j(M.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new ph(e),e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new Z_;switch(r.type){case"firstParty":return new ny(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new j(M.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){const r=hh.get(t);r&&(q("ComponentProvider","Removing Datastore"),hh.delete(t),r.terminate())}(this),Promise.resolve()}}/**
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
 */class jn{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new jn(this.firestore,e,this._query)}}class ut{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new On(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new ut(this.firestore,e,this._key)}}class On extends jn{constructor(e,t,r){super(e,t,Mo(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new ut(this.firestore,null,new W(e))}withConverter(e){return new On(this.firestore,e,this._path)}}function Ce(n,e,...t){if(n=Ue(n),Gf("collection","path",e),n instanceof Yc){const r=Ae.fromString(e,...t);return fh(r),new On(n,null,r)}{if(!(n instanceof ut||n instanceof On))throw new j(M.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(Ae.fromString(e,...t));return fh(r),new On(n.firestore,null,r)}}function at(n,e,...t){if(n=Ue(n),arguments.length===1&&(e=Gd.newId()),Gf("doc","path",e),n instanceof Yc){const r=Ae.fromString(e,...t);return dh(r),new ut(n,null,new W(r))}{if(!(n instanceof ut||n instanceof On))throw new j(M.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(Ae.fromString(e,...t));return dh(r),new ut(n.firestore,n instanceof On?n.converter:null,new W(r))}}/**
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
 */class mh{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new Pf(this,"async_queue_retry"),this.Vu=()=>{const r=wa();r&&q("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;const t=wa();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;const t=wa();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise(()=>{});const t=new sn;return this.gu(()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Pu.push(e),this.pu()))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!Js(e))throw e;q("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go(()=>this.pu())}}gu(e){const t=this.mu.then(()=>(this.du=!0,e().catch(r=>{this.Eu=r,this.du=!1;const s=function(o){let c=o.message||"";return o.stack&&(c=o.stack.includes(o.message)?o.stack:o.message+`
`+o.stack),c}(r);throw cn("INTERNAL UNHANDLED ERROR: ",s),r}).then(r=>(this.du=!1,r))));return this.mu=t,t}enqueueAfterDelay(e,t,r){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);const s=jc.createAndSchedule(this,e,t,r,i=>this.yu(i));return this.Tu.push(s),s}fu(){this.Eu&&J()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(const t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then(()=>{this.Tu.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(const t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()})}Du(e){this.Ru.push(e)}yu(e){const t=this.Tu.indexOf(e);this.Tu.splice(t,1)}}function gh(n){return function(t,r){if(typeof t!="object"||t===null)return!1;const s=t;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(n,["next","error","complete"])}class un extends Yc{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new mh,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new mh(e),this._firestoreClient=void 0,await e}}}function O0(n,e,t){t||(t="(default)");const r=Tc(n,"firestore");if(r.isInitialized(t)){const s=r.getImmediate({identifier:t}),i=r.getOptions(t);if(Ls(i,e))return s;throw new j(M.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new j(M.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new j(M.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return r.initialize({options:e,instanceIdentifier:t})}function si(n){if(n._terminated)throw new j(M.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||L0(n),n._firestoreClient}function L0(n){var e,t,r;const s=n._freezeSettings(),i=function(c,l,d,f){return new my(c,l,d,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Hf(f.experimentalLongPollingOptions),f.useFetchStreams)}(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,s);n._componentsProvider||!((t=s.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),n._firestoreClient=new P0(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&function(c){const l=c?._online.build();return{_offline:c?._offline.build(l),_online:l}}(n._componentsProvider))}/**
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
 */class Wr{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Wr(Xe.fromBase64String(e))}catch(t){throw new j(M.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new Wr(Xe.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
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
 */class Zr{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new j(M.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Qe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class Xc{constructor(e){this._methodName=e}}/**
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
 */class Jc{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new j(M.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new j(M.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return me(this._lat,e._lat)||me(this._long,e._long)}}/**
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
 */class Zc{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}}/**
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
 */const x0=/^__.*__$/;class F0{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new $n(e,this.data,this.fieldMask,t,this.fieldTransforms):new ei(e,this.data,t,this.fieldTransforms)}}class Kf{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new $n(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Qf(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw J()}}class el{constructor(e,t,r,s,i,o){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.vu(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new el(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.Ou(e),s}Nu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.vu(),s}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return _o(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(Qf(this.Cu)&&x0.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}}class U0{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Uo(e)}Qu(e,t,r,s=!1){return new el({Cu:e,methodName:t,qu:r,path:Qe.emptyPath(),xu:!1,ku:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function zo(n){const e=n._freezeSettings(),t=Uo(n._databaseId);return new U0(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Yf(n,e,t,r,s,i={}){const o=n.Qu(i.merge||i.mergeFields?2:0,e,t,s);tl("Data must be an object, but it was:",o,r);const c=Zf(r,o);let l,d;if(i.merge)l=new St(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const f=[];for(const g of i.mergeFields){const m=ec(e,g,t);if(!o.contains(m))throw new j(M.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);tp(f,m)||f.push(m)}l=new St(f),d=o.fieldTransforms.filter(g=>l.covers(g.field))}else l=null,d=o.fieldTransforms;return new F0(new gt(c),l,d)}class ii extends Xc{_toFieldTransform(e){if(e.Cu!==2)throw e.Cu===1?e.Bu(`${this._methodName}() can only appear at the top level of your update data`):e.Bu(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof ii}}function Xf(n,e,t,r){const s=n.Qu(1,e,t);tl("Data must be an object, but it was:",s,r);const i=[],o=gt.empty();dr(r,(l,d)=>{const f=nl(e,l,t);d=Ue(d);const g=s.Nu(f);if(d instanceof ii)i.push(f);else{const m=oi(d,g);m!=null&&(i.push(f),o.set(f,m))}});const c=new St(i);return new Kf(o,c,s.fieldTransforms)}function Jf(n,e,t,r,s,i){const o=n.Qu(1,e,t),c=[ec(e,r,t)],l=[s];if(i.length%2!=0)throw new j(M.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)c.push(ec(e,i[m])),l.push(i[m+1]);const d=[],f=gt.empty();for(let m=c.length-1;m>=0;--m)if(!tp(d,c[m])){const v=c[m];let R=l[m];R=Ue(R);const D=o.Nu(v);if(R instanceof ii)d.push(v);else{const A=oi(R,D);A!=null&&(d.push(v),f.set(v,A))}}const g=new St(d);return new Kf(f,g,o.fieldTransforms)}function B0(n,e,t,r=!1){return oi(t,n.Qu(r?4:3,e))}function oi(n,e){if(ep(n=Ue(n)))return tl("Unsupported field value:",e,n),Zf(n,e);if(n instanceof Xc)return function(r,s){if(!Qf(s.Cu))throw s.Bu(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Bu(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const c of r){let l=oi(c,s.Lu(o));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),o++}return{arrayValue:{values:i}}}(n,e)}return function(r,s){if((r=Ue(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return xy(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Fe.fromDate(r);return{timestampValue:fo(s.serializer,i)}}if(r instanceof Fe){const i=new Fe(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:fo(s.serializer,i)}}if(r instanceof Jc)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Wr)return{bytesValue:Ef(s.serializer,r._byteString)};if(r instanceof ut){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Bu(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Nc(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Zc)return function(o,c){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:o.toArray().map(l=>{if(typeof l!="number")throw c.Bu("VectorValues must only contain numeric values.");return Dc(c.serializer,l)})}}}}}}(r,s);throw s.Bu(`Unsupported field value: ${jo(r)}`)}(n,e)}function Zf(n,e){const t={};return Kd(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):dr(n,(r,s)=>{const i=oi(s,e.Mu(r));i!=null&&(t[r]=i)}),{mapValue:{fields:t}}}function ep(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof Fe||n instanceof Jc||n instanceof Wr||n instanceof ut||n instanceof Xc||n instanceof Zc)}function tl(n,e,t){if(!ep(t)||!function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)}(t)){const r=jo(t);throw r==="an object"?e.Bu(n+" a custom object"):e.Bu(n+" "+r)}}function ec(n,e,t){if((e=Ue(e))instanceof Zr)return e._internalPath;if(typeof e=="string")return nl(n,e);throw _o("Field path arguments must be of type string or ",n,!1,void 0,t)}const $0=new RegExp("[~\\*/\\[\\]]");function nl(n,e,t){if(e.search($0)>=0)throw _o(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new Zr(...e.split("."))._internalPath}catch{throw _o(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function _o(n,e,t,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||o)&&(l+=" (found",i&&(l+=` in field ${r}`),o&&(l+=` in document ${s}`),l+=")"),new j(M.INVALID_ARGUMENT,c+n+l)}function tp(n,e){return n.some(t=>t.isEqual(e))}/**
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
 */class np{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ut(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new j0(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(rl("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class j0 extends np{data(){return super.data()}}function rl(n,e){return typeof e=="string"?nl(n,e):e instanceof Zr?e._internalPath:e._delegate._internalPath}/**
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
 */function rp(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new j(M.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class sl{}class sp extends sl{}function it(n,e,...t){let r=[];e instanceof sl&&r.push(e),r=r.concat(t),function(i){const o=i.filter(l=>l instanceof il).length,c=i.filter(l=>l instanceof qo).length;if(o>1||o>0&&c>0)throw new j(M.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(const s of r)n=s._apply(n);return n}class qo extends sp{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new qo(e,t,r)}_apply(e){const t=this._parse(e);return ip(e._query,t),new jn(e.firestore,e.converter,Wa(e._query,t))}_parse(e){const t=zo(e.firestore);return function(i,o,c,l,d,f,g){let m;if(d.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new j(M.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){yh(g,f);const v=[];for(const R of g)v.push(_h(l,i,R));m={arrayValue:{values:v}}}else m=_h(l,i,g)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||yh(g,f),m=B0(c,o,g,f==="in"||f==="not-in");return xe.create(d,f,m)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Se(n,e,t){const r=e,s=rl("where",n);return qo._create(s,r,t)}class il extends sl{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new il(e,t)}_parse(e){const t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:Nt.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:(function(s,i){let o=s;const c=i.getFlattenedFilters();for(const l of c)ip(o,l),o=Wa(o,l)}(e._query,t),new jn(e.firestore,e.converter,Wa(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class ol extends sp{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new ol(e,t,r)}_apply(e){return new jn(e.firestore,e.converter,lo(e._query,this._limit,this._limitType))}}function tr(n){return ol._create("limit",n,"F")}function _h(n,e,t){if(typeof(t=Ue(t))=="string"){if(t==="")throw new j(M.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!rf(e)&&t.indexOf("/")!==-1)throw new j(M.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(Ae.fromString(t));if(!W.isDocumentKey(r))throw new j(M.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Fu(n,new W(r))}if(t instanceof ut)return Fu(n,t._key);throw new j(M.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${jo(t)}.`)}function yh(n,e){if(!Array.isArray(n)||n.length===0)throw new j(M.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function ip(n,e){const t=function(s,i){for(const o of s)for(const c of o.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null}(n.filters,function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new j(M.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new j(M.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class z0{convertValue(e,t="none"){switch(lr(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Me(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(cr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw J()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return dr(e,(s,i)=>{r[s]=this.convertValue(i,t)}),r}convertVectorValue(e){var t,r,s;const i=(s=(r=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.map(o=>Me(o.doubleValue));return new Zc(i)}convertGeoPoint(e){return new Jc(Me(e.latitude),Me(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Rc(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Bs(e));default:return null}}convertTimestamp(e){const t=Un(e);return new Fe(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=Ae.fromString(e);_e(Sf(r));const s=new $s(r.get(1),r.get(3)),i=new W(r.popFirst(5));return s.isEqual(t)||cn(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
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
 */function op(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}/**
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
 */class ks{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class ap extends np{constructor(e,t,r,s,i,o){super(e,t,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new Wi(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(rl("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}}class Wi extends ap{data(e={}){return super.data(e)}}class cp{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new ks(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new Wi(this._firestore,this._userDataWriter,r.key,r,new ks(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new j(M.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(c=>{const l=new Wi(s._firestore,s._userDataWriter,c.doc.key,c.doc,new ks(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{const l=new Wi(s._firestore,s._userDataWriter,c.doc.key,c.doc,new ks(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,f=-1;return c.type!==0&&(d=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),f=o.indexOf(c.doc.key)),{type:q0(c.type),doc:l,oldIndex:d,newIndex:f}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}}function q0(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return J()}}/**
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
 */function W0(n){n=Ct(n,ut);const e=Ct(n.firestore,un);return M0(si(e),n._key).then(t=>lp(e,n,t))}class al extends z0{constructor(e){super(),this.firestore=e}convertBytes(e){return new Wr(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new ut(this.firestore,null,t)}}function H0(n){n=Ct(n,jn);const e=Ct(n.firestore,un),t=si(e),r=new al(e);return rp(n._query),V0(t,n._query).then(s=>new cp(e,r,n,s))}function G0(n,e,t,...r){n=Ct(n,ut);const s=Ct(n.firestore,un),i=zo(s);let o;return o=typeof(e=Ue(e))=="string"||e instanceof Zr?Jf(i,"updateDoc",n._key,e,t,r):Xf(i,"updateDoc",n._key,e),Wo(s,[o.toMutation(n._key,yt.exists(!0))])}function K0(n){return Wo(Ct(n.firestore,un),[new xo(n._key,yt.none())])}function Q0(n,e){const t=Ct(n.firestore,un),r=at(n),s=op(n.converter,e);return Wo(t,[Yf(zo(n.firestore),"addDoc",r._key,s,n.converter!==null,{}).toMutation(r._key,yt.exists(!1))]).then(()=>r)}function Y0(n,...e){var t,r,s;n=Ue(n);let i={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||gh(e[o])||(i=e[o],o++);const c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(gh(e[o])){const g=e[o];e[o]=(t=g.next)===null||t===void 0?void 0:t.bind(g),e[o+1]=(r=g.error)===null||r===void 0?void 0:r.bind(g),e[o+2]=(s=g.complete)===null||s===void 0?void 0:s.bind(g)}let l,d,f;if(n instanceof ut)d=Ct(n.firestore,un),f=Mo(n._key.path),l={next:g=>{e[o]&&e[o](lp(d,n,g))},error:e[o+1],complete:e[o+2]};else{const g=Ct(n,jn);d=Ct(g.firestore,un),f=g._query;const m=new al(d);l={next:v=>{e[o]&&e[o](new cp(d,m,g,v))},error:e[o+1],complete:e[o+2]},rp(n._query)}return function(m,v,R,D){const A=new Qc(D),x=new Gc(v,A,R);return m.asyncQueue.enqueueAndForget(async()=>qc(await go(m),x)),()=>{A.Za(),m.asyncQueue.enqueueAndForget(async()=>Wc(await go(m),x))}}(si(d),f,c,l)}function Wo(n,e){return function(r,s){const i=new sn;return r.asyncQueue.enqueueAndForget(async()=>b0(await D0(r),s,i)),i.promise}(si(n),e)}function lp(n,e,t){const r=t.docs.get(e._key),s=new al(n);return new ap(n,s,e._key,r,new ks(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */class X0{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=zo(e)}set(e,t,r){this._verifyNotCommitted();const s=Ia(e,this._firestore),i=op(s.converter,t,r),o=Yf(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,yt.none())),this}update(e,t,r,...s){this._verifyNotCommitted();const i=Ia(e,this._firestore);let o;return o=typeof(t=Ue(t))=="string"||t instanceof Zr?Jf(this._dataReader,"WriteBatch.update",i._key,t,r,s):Xf(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(o.toMutation(i._key,yt.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=Ia(e,this._firestore);return this._mutations=this._mutations.concat(new xo(t._key,yt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new j(M.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Ia(n,e){if((n=Ue(n)).firestore!==e)throw new j(M.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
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
 */function J0(){return new ii("deleteField")}/**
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
 */function Z0(n){return si(n=Ct(n,un)),new X0(n,e=>Wo(n,e))}(function(e,t=!0){(function(s){Yr=s})(Qr),Ur(new or("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),c=new un(new ey(r.getProvider("auth-internal")),new sy(r.getProvider("app-check-internal")),function(d,f){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new j(M.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new $s(d.options.projectId,f)}(o,s),o);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),Nn(Vu,"4.7.3",e),Nn(Vu,"4.7.3","esm2017")})();function cl(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(n);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(n,r[s])&&(t[r[s]]=n[r[s]]);return t}function up(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const eE=up,hp=new Qs("auth","Firebase",up());/**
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
 */const yo=new bc("@firebase/auth");function tE(n,...e){yo.logLevel<=he.WARN&&yo.warn(`Auth (${Qr}): ${n}`,...e)}function Hi(n,...e){yo.logLevel<=he.ERROR&&yo.error(`Auth (${Qr}): ${n}`,...e)}/**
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
 */function hn(n,...e){throw ll(n,...e)}function Bt(n,...e){return ll(n,...e)}function dp(n,e,t){const r=Object.assign(Object.assign({},eE()),{[e]:t});return new Qs("auth","Firebase",r).create(e,{appName:n.name})}function Ln(n){return dp(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ll(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return hp.create(n,...e)}function X(n,e,...t){if(!n)throw ll(e,...t)}function tn(n){const e="INTERNAL ASSERTION FAILED: "+n;throw Hi(e),new Error(e)}function dn(n,e){n||tn(e)}/**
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
 */function tc(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function nE(){return vh()==="http:"||vh()==="https:"}function vh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function rE(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(nE()||Pg()||"connection"in navigator)?navigator.onLine:!0}function sE(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class ai{constructor(e,t){this.shortDelay=e,this.longDelay=t,dn(t>e,"Short delay should be less than long delay!"),this.isMobile=Sg()||Cg()}get(){return rE()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function ul(n,e){dn(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class fp{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;tn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;tn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;tn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const iE={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const oE=new ai(3e4,6e4);function Ho(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function es(n,e,t,r,s={}){return pp(n,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const c=Ys(Object.assign({key:n.config.apiKey},o)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const d=Object.assign({method:e,headers:l},i);return kg()||(d.referrerPolicy="no-referrer"),fp.fetch()(gp(n,n.config.apiHost,t,c),d)})}async function pp(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},iE),e);try{const s=new aE(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Mi(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const c=i.ok?o.errorMessage:o.error.message,[l,d]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Mi(n,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw Mi(n,"email-already-in-use",o);if(l==="USER_DISABLED")throw Mi(n,"user-disabled",o);const f=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw dp(n,f,d);hn(n,f)}}catch(s){if(s instanceof pn)throw s;hn(n,"network-request-failed",{message:String(s)})}}async function mp(n,e,t,r,s={}){const i=await es(n,e,t,r,s);return"mfaPendingCredential"in i&&hn(n,"multi-factor-auth-required",{_serverResponse:i}),i}function gp(n,e,t,r){const s=`${e}${t}?${r}`;return n.config.emulator?ul(n.config,s):`${n.config.apiScheme}://${s}`}class aE{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(Bt(this.auth,"network-request-failed")),oE.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function Mi(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const s=Bt(n,e,r);return s.customData._tokenResponse=t,s}/**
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
 */async function cE(n,e){return es(n,"POST","/v1/accounts:delete",e)}async function _p(n,e){return es(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function Ns(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function lE(n,e=!1){const t=Ue(n),r=await t.getIdToken(e),s=hl(r);X(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i?.sign_in_provider;return{claims:s,token:r,authTime:Ns(Aa(s.auth_time)),issuedAtTime:Ns(Aa(s.iat)),expirationTime:Ns(Aa(s.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Aa(n){return Number(n)*1e3}function hl(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return Hi("JWT malformed, contained fewer than 3 sections"),null;try{const s=Vd(t);return s?JSON.parse(s):(Hi("Failed to decode base64 JWT payload"),null)}catch(s){return Hi("Caught error parsing JWT payload as JSON",s?.toString()),null}}function Eh(n){const e=hl(n);return X(e,"internal-error"),X(typeof e.exp<"u","internal-error"),X(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Ws(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof pn&&uE(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function uE({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class hE{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class nc{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ns(this.lastLoginAt),this.creationTime=Ns(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function vo(n){var e;const t=n.auth,r=await n.getIdToken(),s=await Ws(n,_p(t,{idToken:r}));X(s?.users.length,t,"internal-error");const i=s.users[0];n._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?yp(i.providerUserInfo):[],c=fE(n.providerData,o),l=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!c?.length,f=l?d:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new nc(i.createdAt,i.lastLoginAt),isAnonymous:f};Object.assign(n,g)}async function dE(n){const e=Ue(n);await vo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function fE(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function yp(n){return n.map(e=>{var{providerId:t}=e,r=cl(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function pE(n,e){const t=await pp(n,{},async()=>{const r=Ys({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,o=gp(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();return c["Content-Type"]="application/x-www-form-urlencoded",fp.fetch()(o,{method:"POST",headers:c,body:r})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function mE(n,e){return es(n,"POST","/v2/accounts:revokeToken",Ho(n,e))}/**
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
 */class Or{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){X(e.idToken,"internal-error"),X(typeof e.idToken<"u","internal-error"),X(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Eh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){X(e.length!==0,"internal-error");const t=Eh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(X(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:s,expiresIn:i}=await pE(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:s,expirationTime:i}=t,o=new Or;return r&&(X(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(X(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(X(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Or,this.toJSON())}_performRefresh(){return tn("not implemented")}}/**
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
 */function In(n,e){X(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class nn{constructor(e){var{uid:t,auth:r,stsTokenManager:s}=e,i=cl(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new hE(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new nc(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await Ws(this,this.stsTokenManager.getToken(this.auth,e));return X(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return lE(this,e)}reload(){return dE(this)}_assign(e){this!==e&&(X(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new nn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){X(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await vo(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(en(this.auth.app))return Promise.reject(Ln(this.auth));const e=await this.getIdToken();return await Ws(this,cE(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,s,i,o,c,l,d,f;const g=(r=t.displayName)!==null&&r!==void 0?r:void 0,m=(s=t.email)!==null&&s!==void 0?s:void 0,v=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,R=(o=t.photoURL)!==null&&o!==void 0?o:void 0,D=(c=t.tenantId)!==null&&c!==void 0?c:void 0,A=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,x=(d=t.createdAt)!==null&&d!==void 0?d:void 0,N=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:B,emailVerified:G,isAnonymous:te,providerData:H,stsTokenManager:S}=t;X(B&&S,e,"internal-error");const E=Or.fromJSON(this.name,S);X(typeof B=="string",e,"internal-error"),In(g,e.name),In(m,e.name),X(typeof G=="boolean",e,"internal-error"),X(typeof te=="boolean",e,"internal-error"),In(v,e.name),In(R,e.name),In(D,e.name),In(A,e.name),In(x,e.name),In(N,e.name);const b=new nn({uid:B,auth:e,email:m,emailVerified:G,displayName:g,isAnonymous:te,photoURL:R,phoneNumber:v,tenantId:D,stsTokenManager:E,createdAt:x,lastLoginAt:N});return H&&Array.isArray(H)&&(b.providerData=H.map(I=>Object.assign({},I))),A&&(b._redirectEventId=A),b}static async _fromIdTokenResponse(e,t,r=!1){const s=new Or;s.updateFromServerResponse(t);const i=new nn({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await vo(i),i}static async _fromGetAccountInfoResponse(e,t,r){const s=t.users[0];X(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?yp(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!i?.length,c=new Or;c.updateFromIdToken(r);const l=new nn({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new nc(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(l,d),l}}/**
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
 */const bh=new Map;function rn(n){dn(n instanceof Function,"Expected a class definition");let e=bh.get(n);return e?(dn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,bh.set(n,e),e)}/**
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
 */class vp{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}vp.type="NONE";const wh=vp;/**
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
 */function Gi(n,e,t){return`firebase:${n}:${e}:${t}`}class Lr{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Gi(this.userKey,s.apiKey,i),this.fullPersistenceKey=Gi("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?nn._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new Lr(rn(wh),e,r);const s=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||rn(wh);const o=Gi(r,e.config.apiKey,e.name);let c=null;for(const d of t)try{const f=await d._get(o);if(f){const g=nn._fromJSON(e,f);d!==i&&(c=g),i=d;break}}catch{}const l=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new Lr(i,e,r):(i=l[0],c&&await i._set(o,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new Lr(i,e,r))}}/**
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
 */function Th(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Tp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Ep(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Ap(e))return"Blackberry";if(Sp(e))return"Webos";if(bp(e))return"Safari";if((e.includes("chrome/")||wp(e))&&!e.includes("edge/"))return"Chrome";if(Ip(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function Ep(n=ot()){return/firefox\//i.test(n)}function bp(n=ot()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function wp(n=ot()){return/crios\//i.test(n)}function Tp(n=ot()){return/iemobile/i.test(n)}function Ip(n=ot()){return/android/i.test(n)}function Ap(n=ot()){return/blackberry/i.test(n)}function Sp(n=ot()){return/webos/i.test(n)}function dl(n=ot()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function gE(n=ot()){var e;return dl(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function _E(){return Dg()&&document.documentMode===10}function Rp(n=ot()){return dl(n)||Ip(n)||Sp(n)||Ap(n)||/windows phone/i.test(n)||Tp(n)}/**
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
 */function kp(n,e=[]){let t;switch(n){case"Browser":t=Th(ot());break;case"Worker":t=`${Th(ot())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Qr}/${r}`}/**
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
 */class yE{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=i=>new Promise((o,c)=>{try{const l=e(i);o(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}}/**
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
 */async function vE(n,e={}){return es(n,"GET","/v2/passwordPolicy",Ho(n,e))}/**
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
 */const EE=6;class bE{constructor(e){var t,r,s,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:EE,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,s,i,o,c;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(s=l.containsLowercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(o=l.containsNumericCharacter)!==null&&o!==void 0?o:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class wE{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Ih(this),this.idTokenSubscription=new Ih(this),this.beforeStateQueue=new yE(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=hp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=rn(t)),this._initializationPromise=this.queue(async()=>{var r,s;if(!this._deleted&&(this.persistenceManager=await Lr.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await _p(this,{idToken:e}),r=await nn._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(en(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=s?._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===c)&&l?.user&&(s=l.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return X(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await vo(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=sE()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(en(this.app))return Promise.reject(Ln(this));const t=e?Ue(e):null;return t&&X(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&X(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return en(this.app)?Promise.reject(Ln(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return en(this.app)?Promise.reject(Ln(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(rn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await vE(this),t=new bE(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Qs("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await mE(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&rn(e)||this._popupRedirectResolver;X(t,this,"argument-error"),this.redirectPersistenceManager=await Lr.create(this,[rn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(X(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,r,s);return()=>{o=!0,l()}}else{const l=e.addObserver(t);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return X(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=kp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&tE(`Error while retrieving App Check token: ${t.error}`),t?.token}}function Go(n){return Ue(n)}class Ih{constructor(e){this.auth=e,this.observer=null,this.addObserver=Ug(t=>this.observer=t)}get next(){return X(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let fl={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function TE(n){fl=n}function IE(n){return fl.loadJS(n)}function AE(){return fl.gapiScript}function SE(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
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
 */function RE(n,e){const t=Tc(n,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(Ls(i,e??{}))return s;hn(s,"already-initialized")}return t.initialize({options:e})}function kE(n,e){const t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(rn);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}function PE(n,e,t){const r=Go(n);X(r._canInitEmulator,r,"emulator-config-failed"),X(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=Pp(e),{host:o,port:c}=CE(e),l=c===null?"":`:${c}`;r.config.emulator={url:`${i}//${o}${l}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})}),DE()}function Pp(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function CE(n){const e=Pp(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:Ah(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:Ah(o)}}}function Ah(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function DE(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class Cp{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return tn("not implemented")}_getIdTokenResponse(e){return tn("not implemented")}_linkToIdToken(e,t){return tn("not implemented")}_getReauthenticationResolver(e){return tn("not implemented")}}/**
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
 */async function xr(n,e){return mp(n,"POST","/v1/accounts:signInWithIdp",Ho(n,e))}/**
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
 */const ME="http://localhost";class ur extends Cp{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new ur(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):hn("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=t,i=cl(t,["providerId","signInMethod"]);if(!r||!s)return null;const o=new ur(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return xr(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,xr(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,xr(e,t)}buildRequest(){const e={requestUri:ME,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Ys(t)}return e}}/**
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
 */class Dp{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class ci extends Dp{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Rn extends ci{constructor(){super("facebook.com")}static credential(e){return ur._fromParams({providerId:Rn.PROVIDER_ID,signInMethod:Rn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Rn.credentialFromTaggedObject(e)}static credentialFromError(e){return Rn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Rn.credential(e.oauthAccessToken)}catch{return null}}}Rn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Rn.PROVIDER_ID="facebook.com";/**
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
 */class kn extends ci{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return ur._fromParams({providerId:kn.PROVIDER_ID,signInMethod:kn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return kn.credentialFromTaggedObject(e)}static credentialFromError(e){return kn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return kn.credential(t,r)}catch{return null}}}kn.GOOGLE_SIGN_IN_METHOD="google.com";kn.PROVIDER_ID="google.com";/**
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
 */class Pn extends ci{constructor(){super("github.com")}static credential(e){return ur._fromParams({providerId:Pn.PROVIDER_ID,signInMethod:Pn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Pn.credentialFromTaggedObject(e)}static credentialFromError(e){return Pn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Pn.credential(e.oauthAccessToken)}catch{return null}}}Pn.GITHUB_SIGN_IN_METHOD="github.com";Pn.PROVIDER_ID="github.com";/**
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
 */class Cn extends ci{constructor(){super("twitter.com")}static credential(e,t){return ur._fromParams({providerId:Cn.PROVIDER_ID,signInMethod:Cn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return Cn.credentialFromTaggedObject(e)}static credentialFromError(e){return Cn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return Cn.credential(t,r)}catch{return null}}}Cn.TWITTER_SIGN_IN_METHOD="twitter.com";Cn.PROVIDER_ID="twitter.com";/**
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
 */class hr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){const i=await nn._fromIdTokenResponse(e,r,s),o=Sh(r);return new hr({user:i,providerId:o,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const s=Sh(r);return new hr({user:e,providerId:s,_tokenResponse:r,operationType:t})}}function Sh(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class Eo extends pn{constructor(e,t,r,s){var i;super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Eo.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new Eo(e,t,r,s)}}function Mp(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Eo._fromErrorAndOperation(n,i,e,r):i})}async function VE(n,e,t=!1){const r=await Ws(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return hr._forOperation(n,"link",r)}/**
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
 */async function NE(n,e,t=!1){const{auth:r}=n;if(en(r.app))return Promise.reject(Ln(r));const s="reauthenticate";try{const i=await Ws(n,Mp(r,s,e,n),t);X(i.idToken,r,"internal-error");const o=hl(i.idToken);X(o,r,"internal-error");const{sub:c}=o;return X(n.uid===c,r,"user-mismatch"),hr._forOperation(n,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&hn(r,"user-mismatch"),i}}/**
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
 */async function OE(n,e,t=!1){if(en(n.app))return Promise.reject(Ln(n));const r="signIn",s=await Mp(n,r,e),i=await hr._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}/**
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
 */async function LE(n,e){return mp(n,"POST","/v1/accounts:signInWithCustomToken",Ho(n,e))}/**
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
 */async function xE(n,e){if(en(n.app))return Promise.reject(Ln(n));const t=Go(n),r=await LE(t,{token:e,returnSecureToken:!0}),s=await hr._fromIdTokenResponse(t,"signIn",r);return await t._updateCurrentUser(s.user),s}function FE(n,e,t,r){return Ue(n).onIdTokenChanged(e,t,r)}function UE(n,e,t){return Ue(n).beforeAuthStateChanged(e,t)}function BE(n){return Ue(n).signOut()}const bo="__sak";/**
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
 */class Vp{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(bo,"1"),this.storage.removeItem(bo),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const $E=1e3,jE=10;class Np extends Vp{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Rp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,l)=>{this.notifyListeners(o,l)});return}const r=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!t&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);_E()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,jE):s()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},$E)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Np.type="LOCAL";const zE=Np;/**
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
 */class Op extends Vp{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Op.type="SESSION";const Lp=Op;/**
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
 */function qE(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class Ko{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const r=new Ko(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(o).map(async d=>d(t.origin,i)),l=await qE(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Ko.receivers=[];/**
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
 */function pl(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class WE{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((c,l)=>{const d=pl("",20);s.port1.start();const f=setTimeout(()=>{l(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(g){const m=g;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(m.data.response);break;default:clearTimeout(f),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function $t(){return window}function HE(n){$t().location.href=n}/**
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
 */function xp(){return typeof $t().WorkerGlobalScope<"u"&&typeof $t().importScripts=="function"}async function GE(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function KE(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function QE(){return xp()?self:null}/**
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
 */const Fp="firebaseLocalStorageDb",YE=1,wo="firebaseLocalStorage",Up="fbase_key";class li{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function Qo(n,e){return n.transaction([wo],e?"readwrite":"readonly").objectStore(wo)}function XE(){const n=indexedDB.deleteDatabase(Fp);return new li(n).toPromise()}function rc(){const n=indexedDB.open(Fp,YE);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(wo,{keyPath:Up})}catch(s){t(s)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(wo)?e(r):(r.close(),await XE(),e(await rc()))})})}async function Rh(n,e,t){const r=Qo(n,!0).put({[Up]:e,value:t});return new li(r).toPromise()}async function JE(n,e){const t=Qo(n,!1).get(e),r=await new li(t).toPromise();return r===void 0?null:r.value}function kh(n,e){const t=Qo(n,!0).delete(e);return new li(t).toPromise()}const ZE=800,eb=3;class Bp{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await rc(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>eb)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return xp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ko._getInstance(QE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await GE(),!this.activeServiceWorker)return;this.sender=new WE(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||KE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await rc();return await Rh(e,bo,"1"),await kh(e,bo),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Rh(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>JE(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>kh(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=Qo(s,!1).getAll();return new li(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),ZE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Bp.type="LOCAL";const tb=Bp;new ai(3e4,6e4);/**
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
 */function nb(n,e){return e?rn(e):(X(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class ml extends Cp{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return xr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return xr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return xr(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function rb(n){return OE(n.auth,new ml(n),n.bypassAuthState)}function sb(n){const{auth:e,user:t}=n;return X(t,e,"internal-error"),NE(t,new ml(n),n.bypassAuthState)}async function ib(n){const{auth:e,user:t}=n;return X(t,e,"internal-error"),VE(t,new ml(n),n.bypassAuthState)}/**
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
 */class $p{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return rb;case"linkViaPopup":case"linkViaRedirect":return ib;case"reauthViaPopup":case"reauthViaRedirect":return sb;default:hn(this.auth,"internal-error")}}resolve(e){dn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){dn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const ob=new ai(2e3,1e4);class Vr extends $p{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,Vr.currentPopupAction&&Vr.currentPopupAction.cancel(),Vr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return X(e,this.auth,"internal-error"),e}async onExecution(){dn(this.filter.length===1,"Popup operations only handle one event");const e=pl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Bt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Bt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Vr.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Bt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,ob.get())};e()}}Vr.currentPopupAction=null;/**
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
 */const ab="pendingRedirect",Ki=new Map;class cb extends $p{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=Ki.get(this.auth._key());if(!e){try{const r=await lb(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}Ki.set(this.auth._key(),e)}return this.bypassAuthState||Ki.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function lb(n,e){const t=db(e),r=hb(n);if(!await r._isAvailable())return!1;const s=await r._get(t)==="true";return await r._remove(t),s}function ub(n,e){Ki.set(n._key(),e)}function hb(n){return rn(n._redirectPersistence)}function db(n){return Gi(ab,n.config.apiKey,n.name)}async function fb(n,e,t=!1){if(en(n.app))return Promise.reject(Ln(n));const r=Go(n),s=nb(r,e),o=await new cb(r,s,t).execute();return o&&!t&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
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
 */const pb=10*60*1e3;class mb{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!gb(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!jp(e)){const s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(Bt(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=pb&&this.cachedEventUids.clear(),this.cachedEventUids.has(Ph(e))}saveEventToCache(e){this.cachedEventUids.add(Ph(e)),this.lastProcessedEventTime=Date.now()}}function Ph(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function jp({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function gb(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return jp(n);default:return!1}}/**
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
 */async function _b(n,e={}){return es(n,"GET","/v1/projects",e)}/**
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
 */const yb=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,vb=/^https?/;async function Eb(n){if(n.config.emulator)return;const{authorizedDomains:e}=await _b(n);for(const t of e)try{if(bb(t))return}catch{}hn(n,"unauthorized-domain")}function bb(n){const e=tc(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const o=new URL(n);return o.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===r}if(!vb.test(t))return!1;if(yb.test(n))return r===n;const s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const wb=new ai(3e4,6e4);function Ch(){const n=$t().___jsl;if(n?.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Tb(n){return new Promise((e,t)=>{var r,s,i;function o(){Ch(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Ch(),t(Bt(n,"network-request-failed"))},timeout:wb.get()})}if(!((s=(r=$t().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=$t().gapi)===null||i===void 0)&&i.load)o();else{const c=SE("iframefcb");return $t()[c]=()=>{gapi.load?o():t(Bt(n,"network-request-failed"))},IE(`${AE()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw Qi=null,e})}let Qi=null;function Ib(n){return Qi=Qi||Tb(n),Qi}/**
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
 */const Ab=new ai(5e3,15e3),Sb="__/auth/iframe",Rb="emulator/auth/iframe",kb={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Pb=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Cb(n){const e=n.config;X(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?ul(e,Rb):`https://${n.config.authDomain}/${Sb}`,r={apiKey:e.apiKey,appName:n.name,v:Qr},s=Pb.get(n.config.apiHost);s&&(r.eid=s);const i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${Ys(r).slice(1)}`}async function Db(n){const e=await Ib(n),t=$t().gapi;return X(t,n,"internal-error"),e.open({where:document.body,url:Cb(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:kb,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=Bt(n,"network-request-failed"),c=$t().setTimeout(()=>{i(o)},Ab.get());function l(){$t().clearTimeout(c),s(r)}r.ping(l).then(l,()=>{i(o)})}))}/**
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
 */const Mb={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Vb=500,Nb=600,Ob="_blank",Lb="http://localhost";class Dh{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function xb(n,e,t,r=Vb,s=Nb){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const l=Object.assign(Object.assign({},Mb),{width:r.toString(),height:s.toString(),top:i,left:o}),d=ot().toLowerCase();t&&(c=wp(d)?Ob:t),Ep(d)&&(e=e||Lb,l.scrollbars="yes");const f=Object.entries(l).reduce((m,[v,R])=>`${m}${v}=${R},`,"");if(gE(d)&&c!=="_self")return Fb(e||"",c),new Dh(null);const g=window.open(e||"",c,f);X(g,n,"popup-blocked");try{g.focus()}catch{}return new Dh(g)}function Fb(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */const Ub="__/auth/handler",Bb="emulator/auth/handler",$b=encodeURIComponent("fac");async function Mh(n,e,t,r,s,i){X(n.config.authDomain,n,"auth-domain-config-required"),X(n.config.apiKey,n,"invalid-api-key");const o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:Qr,eventId:s};if(e instanceof Dp){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",Fg(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,g]of Object.entries({}))o[f]=g}if(e instanceof ci){const f=e.getScopes().filter(g=>g!=="");f.length>0&&(o.scopes=f.join(","))}n.tenantId&&(o.tid=n.tenantId);const c=o;for(const f of Object.keys(c))c[f]===void 0&&delete c[f];const l=await n._getAppCheckToken(),d=l?`#${$b}=${encodeURIComponent(l)}`:"";return`${jb(n)}?${Ys(c).slice(1)}${d}`}function jb({config:n}){return n.emulator?ul(n,Bb):`https://${n.authDomain}/${Ub}`}/**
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
 */const Sa="webStorageSupport";class zb{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Lp,this._completeRedirectFn=fb,this._overrideRedirectResult=ub}async _openPopup(e,t,r,s){var i;dn((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await Mh(e,t,r,tc(),s);return xb(e,o,pl())}async _openRedirect(e,t,r,s){await this._originValidation(e);const i=await Mh(e,t,r,tc(),s);return HE(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(dn(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await Db(e),r=new mb(e);return t.register("authEvent",s=>(X(s?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Sa,{type:Sa},s=>{var i;const o=(i=s?.[0])===null||i===void 0?void 0:i[Sa];o!==void 0&&t(!!o),hn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Eb(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Rp()||bp()||dl()}}const qb=zb;var Vh="@firebase/auth",Nh="1.7.9";/**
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
 */class Wb{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){X(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function Hb(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Gb(n){Ur(new or("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=r.options;X(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:kp(n)},d=new wE(r,s,i,l);return kE(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Ur(new or("auth-internal",e=>{const t=Go(e.getProvider("auth").getImmediate());return(r=>new Wb(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Nn(Vh,Nh,Hb(n)),Nn(Vh,Nh,"esm2017")}/**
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
 */const Kb=5*60,Qb=Od("authIdTokenMaxAge")||Kb;let Oh=null;const Yb=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>Qb)return;const s=t?.token;Oh!==s&&(Oh=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function Xb(n=B_()){const e=Tc(n,"auth");if(e.isInitialized())return e.getImmediate();const t=RE(n,{popupRedirectResolver:qb,persistence:[tb,zE,Lp]}),r=Od("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=Yb(i.toString());UE(t,o,()=>o(t.currentUser)),FE(t,c=>o(c))}}const s=Ig("auth");return s&&PE(t,`http://${s}`),t}function Jb(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}TE({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=s=>{const i=Bt("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",Jb().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Gb("Browser");function ie(n){return String(n??"").replace(/\s+/g," ").trim().toUpperCase()}function xn(n){const e=Number(n);return Number.isFinite(e)?Math.round(e*100):0}function Zb({memberNames:n=[],transactions:e=[],settlements:t=[],month:r}){const s=new Set(n.map(ie).filter(Boolean)),i={};s.forEach(l=>{i[l]=0});const o=[],c=(l,d,f)=>{const g=ie(l);g&&(s.has(g)?i[g]+=d:o.push({type:"unknown_name",name:g,...f}))};for(const l of e){if(!l||typeof l.date!="string"||!l.date.startsWith(r))continue;const d=l.splits&&typeof l.splits=="object"?Object.entries(l.splits):[];if(d.length===0){o.push({type:"no_splits",id:l.id});continue}const f=xn(l.amount);c(l.payer,f,{id:l.id});let g=0;for(const[m,v]of d){const R=xn(v);g+=R,c(m,-R,{id:l.id})}Math.abs(g-f)>d.length&&o.push({type:"split_mismatch",id:l.id,diffSatang:g-f})}for(const l of t){if(!l||l.status!=="verified"||l.month!==r)continue;const d=xn(l.amount);c(l.from,d,{id:l.id}),c(l.to,-d,{id:l.id})}return{balances:i,warnings:o}}function ew(n,{minSatang:e=100}={}){const t=[],r=[];for(const[l,d]of Object.entries(n))d<=-e?t.push({name:l,amt:-d}):d>=e&&r.push({name:l,amt:d});const s=(l,d)=>d.amt-l.amt||(l.name<d.name?-1:l.name>d.name?1:0);t.sort(s),r.sort(s);const i=[];let o=0,c=0;for(;o<t.length&&c<r.length;){const l=t[o],d=r[c],f=Math.min(l.amt,d.amt);f>=e&&i.push({from:l.name,to:d.name,amountSatang:f,amount:f/100}),l.amt-=f,d.amt-=f,l.amt<e&&o++,d.amt<e&&c++}return i}function zp(n){const e=Number(n)||0;return Math.abs(e)<100?0:Math.round(e/100)}function Hs(n,e){if(!n)return 0;const t=ie(e),r=n.splits&&typeof n.splits=="object"?Object.entries(n.splits):[];if(r.length===0)return ie(n.payer)===t?xn(n.amount):0;let s=0;for(const[i,o]of r)ie(i)===t&&(s+=xn(o));return s}function qp(n,e){return n&&ie(n.payer)===ie(e)?xn(n.amount):0}const Wp=(n,e)=>typeof n=="string"&&n.startsWith(e);function Hp({name:n,transactions:e=[],settlements:t=[],month:r}){const s=ie(n);let i=0,o=0;for(const f of e)!f||!Wp(f.date,r)||(i+=qp(f,s),o+=Hs(f,s));let c=0,l=0;for(const f of t){if(!f||f.status!=="verified"||f.month!==r)continue;const g=xn(f.amount);ie(f.from)===s&&(c+=g),ie(f.to)===s&&(l+=g)}const d=i-o+c-l;return{name:s,month:r,paid:i,share:o,sent:c,received:l,balance:d}}function Gp({memberNames:n=[],transactions:e=[],settlements:t=[],month:r}){const{balances:s,warnings:i}=Zb({memberNames:n,transactions:e,settlements:t,month:r}),o=ew(s),c=Object.keys(s).sort().map(l=>{const d=Hp({name:l,transactions:e,settlements:t,month:r}),f=zp(s[l]);return{...d,balance:s[l],displayBalance:f,cleared:f===0}});return{month:r,balances:s,plan:o,warnings:i,members:c}}function gl({name:n,month:e,walletEntries:t=[],transactions:r=[],settlements:s=[]}){const i=ie(n),o=new Set;let c=0,l=0;for(const m of t){if(!m||ie(m.ownerName)!==i||!Wp(m.date||m.month,e))continue;const v=m.dedupKey||m.transRef;if(v){if(o.has(v))continue;o.add(v)}const R=xn(m.amount);R<=0||(m.type==="income"?c+=R:m.type==="expense"&&(l+=R))}const d=Hp({name:i,transactions:r,settlements:s,month:e}),f=d.share,g=l+f;return{name:i,month:e,income:c,personalExpense:l,groupShare:f,expenseTotal:g,net:c-g,receivedBack:d.received,paidBack:d.sent}}function Kp(n){return(n||[]).map(e=>({from:e.from,to:e.to,amount:Math.round(e.amountSatang/100)})).filter(e=>e.amount>=1)}const Qp=n=>[...new Set(n.map(ie).filter(Boolean))].sort();function tw(n){if(!n||typeof n!="object")return[];const e=n.splits&&typeof n.splits=="object"?Object.keys(n.splits):[];return Qp([n.payer,...e])}function Yp(n){return!n||typeof n!="object"?[]:Qp([n.from,n.to])}function nw(n,e){return n==="settlements"?Yp(e):tw(e)}function sc(n,e){return{...e,people:nw(n,e)}}const rw=n=>/^https?:\/\//i.test(String(n||""))?String(n):"";function sw(n){const e=new Map;for(const t of n||[]){const r=t&&t.data||{},s=ie(r.name);if(!s)continue;const i={id:t.id,name:s,promptpay:r.promptpay||"",realName:r.realName||"",englishName:r.englishName||"",hasLine:!!r.lineUserId,pictureUrl:rw(r.pictureUrl),role:r.role==="admin"?"admin":"member",cardAlerts:r.cardAlerts===!0,receiptScan:r.receiptScan===!0,ids:[t.id]},o=e.get(s);o&&(i.ids=[...o.ids,t.id],i.cardAlerts=i.cardAlerts||o.cardAlerts,i.receiptScan=i.receiptScan||o.receiptScan),!o||!o.hasLine&&i.hasLine||!o.promptpay&&i.promptpay||!o.pictureUrl&&i.pictureUrl?e.set(s,i):(o.ids=i.ids,o.cardAlerts=i.cardAlerts,o.receiptScan=i.receiptScan)}return[...e.values()]}function iw(n){return[...new Set((n||[]).map(e=>ie(e&&e.data&&e.data.name)).filter(Boolean))]}const Lh=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];function ow(n){return new Date(Number(n)+7*60*60*1e3).toISOString().slice(0,7)}function ic(n,e){const t=String(n||"").slice(0,7);return/^\d{4}-(0[1-9]|1[0-2])$/.test(t)&&t<ow(e)}function aw(n){const[e,t]=String(n).split("-").map(Number);return Lh[t-1]?`${Lh[t-1]} ${e+543}`:String(n)}function Xp(n){return`เดือน ${aw(String(n).slice(0,7))} ปิดยอดแล้ว เพิ่มหรือลบบิลของเดือนนี้ไม่ได้ (ยอดเคลียร์เงินจะได้ไม่เปลี่ยน) ถ้าจำเป็นให้ผู้ดูแลหลักทำให้`}const cw={apiKey:"AIzaSyDD_3oEFAFgZyUdW2n6S36P_Ln47DIeNpc",authDomain:"deptmoney-6682a.firebaseapp.com",projectId:"deptmoney-6682a",storageBucket:"deptmoney-6682a.firebasestorage.app",messagingSenderId:"6714403201",appId:"1:6714403201:web:a98a2cefcebef5c63b6080"},xh="2008948704-db2goT00",Jp=Fd(cw),Yi="dm:lp",Zp=(()=>{try{return localStorage.getItem(Yi)==="1"}catch{return!1}})(),ce=O0(Jp,Zp?{experimentalForceLongPolling:!0}:{experimentalAutoDetectLongPolling:!0});function Yo(){if(!Zp)try{if(localStorage.setItem(Yi,"1"),sessionStorage.getItem(Yi)==="1")return;sessionStorage.setItem(Yi,"1"),setTimeout(()=>location.reload(),300)}catch{}}const _l=n=>!!(n&&n.metadata&&n.metadata.fromCache),rr=Xb(Jp);let em=()=>{};const lw=new Promise(n=>{em=n});let Fh=!1;const uw=setTimeout(()=>yl(),1e4);function yl(){Fh||(Fh=!0,clearTimeout(uw),em())}const pr=()=>lw,hw=n=>"m_"+n;async function vl(n,e){try{n&&(!rr.currentUser||rr.currentUser.uid!==hw(e))&&await xE(rr,n)}catch(t){console.warn("firebase sign-in:",t&&t.message)}yl()}const _t=async(...n)=>(await pr(),H0(...n)),dw=async(...n)=>(await pr(),W0(...n)),zn=async(...n)=>(await pr(),G0(...n)),El=async(...n)=>(await pr(),K0(...n)),tm=async(...n)=>(await pr(),Q0(...n));function Uh(n,e,t){let r=null,s=!1;return pr().then(()=>{s||(r=Y0(n,e,t))}),()=>{s=!0,r&&r()}}function bl(n){const e=Z0(n),t=e.commit.bind(e);return e.commit=async()=>{await pr();let r;const s=new Promise((i,o)=>{r=setTimeout(()=>{Yo(),o(new Error("การเชื่อมต่อช้ามาก ข้อมูลอาจบันทึกไปแล้ว ดูในแท็บ รายการ ก่อนกดซ้ำ"))},25e3)});try{return await Promise.race([t(),s])}finally{clearTimeout(r)}},e}function nm(n=new Date){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).format(n)}function fw(){return typeof liff<"u"?Promise.resolve():new Promise((n,e)=>{let t=0;const r=setInterval(()=>{typeof liff<"u"?(clearInterval(r),n()):++t>100&&(clearInterval(r),e(new Error("โหลดระบบ LINE ไม่สำเร็จ ลองรีเฟรชหน้านี้")))},100)})}let rm=()=>{},Xo=!1,sm=()=>{};const pw="เซสชัน LINE หมดอายุ กดเข้าสู่ระบบใหม่ที่แถบด้านบน";function mw(n){sm=n,Xo&&n()}function gw(){try{const n=location.origin+location.pathname;try{sessionStorage.setItem("dept_auth_hash",location.hash||"#home")}catch{}liff.login({redirectUri:n})}catch{}}function To(){Xo=!0,sm();const n=new Error(pw);return n.expired=!0,n}const _w=new Promise(n=>{rm=n});let Gs="pending";const oc="dm:v2:webtoken",yw=20*24*60*60*1e3;function Jo(){try{const n=JSON.parse(localStorage.getItem(oc)||"null");return n&&typeof n.token=="string"&&n.token?n:null}catch{return null}}function im(n){try{n?localStorage.setItem(oc,JSON.stringify({token:n,t:Date.now()})):localStorage.removeItem(oc)}catch{}}async function vw(){const n=Jo();if(!(n&&Date.now()-n.t<yw))try{const e=liff.getIDToken();if(!e)return;const t=await fetch("/api/device-token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:e,kind:"web"})}),r=await t.json().catch(()=>({}));t.ok&&r.success&&r.token&&im(r.token)}catch{}}const Ew="U0d739eea39c312e11c487e22861920d1",bw=n=>String(n||"").replace(/\s+/g," ").trim().toUpperCase();function ac(n,e,t){return{name:bw(e.name),memberId:n,pictureUrl:/^https:\/\//i.test(e.pictureUrl||"")?e.pictureUrl:"",isAdmin:e.role==="admin"||t===Ew,realName:e.realName||"",promptpay:e.promptpay||""}}const ww=["code","state","liffClientId","liffRedirectUri","error","error_description"],Tw=()=>{const n=new URLSearchParams(location.search);return n.has("code")||n.has("liffClientId")};function Bh(){try{const n=new URL(location.href);let e=!1;for(const r of ww)n.searchParams.has(r)&&(n.searchParams.delete(r),e=!0);let t=n.hash;t==="#_=_"&&(t="",e=!0),e&&history.replaceState(null,"",n.pathname+(n.search||"")+t)}catch{}}let Xi="";function $h(){return Xi}async function Iw(){await fw();const n=Tw();try{await liff.init({liffId:xh})}catch(t){if(Xi=`เริ่มระบบ LINE ไม่สำเร็จ: ${t&&t.message||t}`,n)Bh(),await liff.init({liffId:xh});else throw t}if(Bh(),!liff.isLoggedIn()){Gs="out",Xi=Xi||(n?"ล็อกอินกลับมาแล้วแต่ LINE ไม่ยืนยันบัตร (ลองกดเข้าสู่ระบบใหม่อีกครั้ง)":"บัตรล็อกอิน LINE ในเบราว์เซอร์นี้หมดอายุหรือยังไม่มี");const t=cm();if(t&&Jo()&&!n){try{const s=await dw(at(ce,"members",String(t.memberId)));if(s.exists())return ac(s.id,s.data(),s.data().lineUserId||"")}catch{}return t}if(t&&!n)return Xo=!0,{needLogin:!0};const r=location.origin+location.pathname;try{sessionStorage.setItem("dept_auth_hash",location.hash||"#home")}catch{}return liff.login({redirectUri:r}),null}Gs="in",rm(),vw();try{const t=sessionStorage.getItem("dept_auth_hash");t&&(sessionStorage.removeItem("dept_auth_hash"),(!location.hash||location.hash==="#"||location.hash==="#_=_")&&(location.hash=t))}catch{}const e=await om({action:"login"});if(e.member)return await vl(e.firebaseToken,e.member.id),ac(e.member.id,e.member,e.member.lineUserId);if(e.needLink)return{needLink:!0,profile:e.profile||{},candidates:e.candidates||[],suggest:e.suggest||""};throw new Error(e.message||"เข้าสู่ระบบไม่สำเร็จ ลองใหม่อีกครั้ง")}async function om(n){const e=liff.getIDToken();if(!e)throw new Error("ยังเข้าสู่ระบบ LINE ไม่เสร็จ ลองรีเฟรชหน้านี้");const t=await fetch("/api/device-token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...n,idToken:e})}),r=await t.json().catch(()=>({}));return!t.ok&&!r.message&&(r.message=`เข้าสู่ระบบไม่สำเร็จ (${t.status})`),r}async function gI(n,e){const t=await om({action:"link",memberId:e});if(!t.member)throw new Error(t.message||"ผูกบัญชีไม่สำเร็จ ลองใหม่อีกครั้ง");return mr(),await vl(t.firebaseToken,t.member.id),ac(t.member.id,t.member,t.member.lineUserId)}const am=n=>String(n||"").replace(/\s+/g," ").trim().toUpperCase(),Zo=24*60*60*1e3,ea=10*60*1e3,fn="dm:v2:";function vt(n,e){try{const t=localStorage.getItem(fn+n);if(!t)return null;const{t:r,v:s}=JSON.parse(t);return Date.now()-r<e?s:null}catch{return null}}function ht(n,e){try{localStorage.setItem(fn+n,JSON.stringify({t:Date.now(),v:e}))}catch{}}const Aw=30*24*60*60*1e3,Sw=7*24*60*60*1e3;function cm(){const n=vt("user",Aw);return n&&n.name&&n.memberId?n:null}function Rw(n){n&&n.name&&n.memberId&&ht("user",n)}let Io=null;const ta=()=>Io||"*";function Hr(){return vt("privacy",1/0)}function lm(){return vt("seeall",1/0)===!0}function kw(n){ht("seeall",!!n)}function um(n,e=Hr(),t=lm()){return!e||!e.hide||e.super&&t?null:am(n)||null}function hm(n){Io=n||null}const Gr=()=>Io?[Se("people","array-contains",Io)]:[];function Pw(n,e,t=ta()){const r=vt(`snap:${n}:${t}:${e}`,Sw);return r&&Array.isArray(r.transactions)&&Array.isArray(r.settlements)&&Array.isArray(r.wallet)?r:null}function Cw(n,e,t){ht(`snap:${n}:${ta()}:${e}`,{transactions:t.transactions,settlements:t.settlements,wallet:t.wallet})}function Dw(){return vt("members",1/0)}function cc(){try{Object.keys(localStorage).filter(n=>n.startsWith(fn)).forEach(n=>localStorage.removeItem(n))}catch{}}async function Mw(){const n=vt("members",ea);if(n)return n;let e=[];try{const t=await _t(Ce(ce,"members"));_l(t)?Yo():e=iw(t.docs.map(r=>({id:r.id,data:r.data()})))}catch(t){console.warn("members:",t&&t.message)}return e.length||(e=[...new Set((await fm()).map(t=>t.name))]),e.length&&ht("members",e),e}async function Vw(n){const e=`m:${ta()}:${n}`,t=vt(e,Zo);if(t)return t;const[r,s]=await Promise.all([_t(it(Ce(ce,"transactions"),...Gr(),Se("date",">=",`${n}-01`),Se("date","<=",`${n}-31`))),_t(it(Ce(ce,"settlements"),...Gr(),Se("month","==",n)))]),i={transactions:r.docs.map(o=>({id:o.id,...o.data()})),settlements:s.docs.map(o=>({id:o.id,...o.data()}))};return ht(e,i),i}function Nw(n,e){const t={transactions:null,settlements:null},r=()=>{t.transactions&&t.settlements&&e({...t})},s=o=>e({error:o}),i=[Uh(it(Ce(ce,"transactions"),...Gr(),Se("date",">=",`${n}-01`),Se("date","<=",`${n}-31`)),o=>{_l(o)&&o.empty&&Yo(),t.transactions=o.docs.map(c=>({id:c.id,...c.data()})),r()},s),Uh(it(Ce(ce,"settlements"),...Gr(),Se("month","==",n)),o=>{t.settlements=o.docs.map(c=>({id:c.id,...c.data()})),r()},s)];return()=>i.forEach(o=>o())}async function Te(n,e,{line:t=!1}={}){const r=t?null:Jo();if(r){const c=await fetch(n,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+r.token},body:JSON.stringify(e)});let l={};try{l=await c.json()}catch{}if(c.status!==401){if(!c.ok)throw new Error(l.message||`เกิดข้อผิดพลาด (${c.status})`);return l}im("")}if(Xo||Gs==="out")throw To();await Promise.race([_w,new Promise((c,l)=>setTimeout(()=>l(new Error("ยังเข้าสู่ระบบ LINE ไม่เสร็จ ลองใหม่อีกครั้ง")),2e4))]);const s=liff.getIDToken(),i=await fetch(n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,idToken:s})});let o={};try{o=await i.json()}catch{}if(i.status===401)throw To();if(!i.ok)throw new Error(o.message||`เกิดข้อผิดพลาด (${i.status})`);return o}async function Ow(n,{current:e=!1}={}){if(!e){const s=vt("w:"+n,Zo);if(s)return s}const t=await Te("/api/shortcut-transaction",{action:"wallet-list",month:n}),r=Array.isArray(t.items)?t.items:[];return e||ht("w:"+n,r),r}async function Lw(n,e){const t={},r=[];for(const c of n){if(c===e)continue;const l=vt("w:"+c,Zo);l?t[c]=l:r.push(c)}if(r.length===0)return t[e]=await Ow(e,{current:!0}),t;const s=r.slice().sort()[0],i=await Te("/api/shortcut-transaction",{action:"wallet-list",since:s}),o=Array.isArray(i.items)?i.items:[];t[e]=o.filter(c=>String(c.date||"").startsWith(e));for(const c of r){const l=o.filter(d=>String(d.date||"").startsWith(c));t[c]=l,ht("w:"+c,l)}return t}async function _I(){const n=await Te("/api/device-token",{},{line:!0});if(!n.success||!n.token)throw new Error(n.message||"สร้างรหัสไม่สำเร็จ");return n}async function yI(){if(Gs!=="in")throw To();const n=await fetch("/api/device-token",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:liff.getIDToken()})});let e={};try{e=await n.json()}catch{}if(!n.ok||!e.success)throw new Error(e.message||"ยกเลิกรหัสไม่สำเร็จ");return e}async function vI(n,e){await Te("/api/shortcut-transaction",{action:"wallet-update",id:n,...e})}async function EI(n){let e=0;for(let t=0;t<n.length;t+=100){const r=await Te("/api/shortcut-transaction",{action:"wallet-update",items:n.slice(t,t+100)});e+=Number(r.updated)||0}return e}async function xw(){const n=await Te("/api/shortcut-transaction",{action:"wallet-template-list"});return Array.isArray(n.items)?n.items:[]}async function bI(n,e){await Te("/api/shortcut-transaction",{action:"wallet-template-update",id:n,...e}),ts()}async function wI(n){await Te("/api/shortcut-transaction",{action:"wallet-template-stop",id:n}),ts()}let Fr=[];const dm=n=>{const e=n&&n.plan&&typeof n.plan=="object"?n.plan:{budget:{total:0,cats:{}},months:{},goals:[]};return n&&Array.isArray(n.shared)&&(Fr=n.shared),{...e,shared:Fr}};async function Fw(){const n=vt("plan",ea);if(n)return Fr=Array.isArray(n.shared)?n.shared:[],n;const e=dm(await Te("/api/shortcut-transaction",{action:"plan-get"}));return ht("plan",e),e}const na=async n=>{const e=dm(await Te("/api/shortcut-transaction",n));return ht("plan",e),e},jh=({scope:n,month:e,total:t,cats:r,clear:s=!1})=>na({action:"plan-budget-set",scope:n,month:e,total:t,cats:r,clear:s}),Uw=n=>na({action:"goal-save",...n}),Bw=(n,e,t)=>na({action:"goal-move",id:n,amount:e,dir:t}),$w=n=>na({action:"goal-delete",id:n}),ra=async n=>{const e=await Te("/api/shortcut-transaction",n);Fr=Array.isArray(e.shared)?e.shared:Fr;const r={...vt("plan",1/0)||{budget:{total:0,cats:{}},months:{},goals:[]},shared:Fr};return ht("plan",r),r},jw=n=>ra({action:"shared-goal-save",...n}),zw=(n,e,t)=>ra({action:"shared-goal-move",id:n,amount:e,dir:t}),qw=n=>ra({action:"shared-goal-delete",id:n}),Ww=n=>ra({action:"shared-goal-leave",id:n}),Hw=5*60*1e3;async function zh({force:n=!1}={}){const e=n?null:vt("cards",Hw);if(e)return e;const t=await Te("/api/shortcut-transaction",{action:"card-list"}),r={enabled:t.enabled===!0,cards:Array.isArray(t.cards)?t.cards:[]};return ht("cards",r),r}function Gw(){try{localStorage.removeItem(fn+"cards")}catch{}}const wl=async n=>{const e=await Te("/api/shortcut-transaction",n);return Gw(),e},Kw=n=>wl({action:"card-save",...n}),Qw=n=>wl({action:"card-delete",id:n}),Yw=(n,e,t)=>wl({action:"card-paid",id:n,paid:e,key:t});async function TI(n,e){for(const t of n.ids&&n.ids.length?n.ids:[n.id])await zn(at(ce,"members",String(t)),{cardAlerts:!!e});mr()}async function II(n,e){for(const t of n.ids&&n.ids.length?n.ids:[n.id])await zn(at(ce,"members",String(t)),{receiptScan:!!e});mr()}async function Xw(n,e=1600){const t=URL.createObjectURL(n);try{const r=await new Promise((o,c)=>{const l=new Image;l.onload=()=>o(l),l.onerror=()=>c(new Error("เปิดรูปไม่ได้ ลองถ่ายใหม่")),l.src=t}),s=Math.min(1,e/Math.max(r.naturalWidth,r.naturalHeight)),i=document.createElement("canvas");return i.width=Math.round(r.naturalWidth*s),i.height=Math.round(r.naturalHeight*s),i.getContext("2d").drawImage(r,0,0,i.width,i.height),i.toDataURL("image/jpeg",.82).split(",")[1]}finally{URL.revokeObjectURL(t)}}async function Jw(n){const e=await Xw(n),t=await Te("/api/shortcut-transaction",{action:"receipt-read",imageBase64:e,mimeType:"image/jpeg"});if(!t.receipt)throw new Error(t.message||"อ่านรายการจากรูปนี้ไม่ได้ ลองถ่ายให้เห็นทั้งใบ หรือพิมพ์รายการเอง");return t.receipt}async function AI(){const n=await Te("/api/shortcut-transaction",{action:"line-quota"});return n&&n.quota?n.quota:null}async function Zw(n){return n&&n.recurring&&ts(),Te("/api/shortcut-transaction",{action:"wallet-add",...n,source:"web"})}async function qh(){const n=vt("profiles",ea);if(n)return n;let e=[];try{const t=await _t(Ce(ce,"members"));_l(t)?Yo():e=sw(t.docs.map(r=>({id:r.id,data:r.data()})))}catch(t){console.warn("profiles:",t&&t.message)}return e.length||(e=await fm()),e.length&&ht("profiles",e),e}async function fm(){try{const n=await Te("/api/shortcut-transaction",{action:"member-list"});return Array.isArray(n.profiles)?n.profiles:[]}catch(n){return console.warn("member-list:",n&&n.message),[]}}function Tl(n){try{Object.keys(localStorage).filter(e=>e.startsWith(fn+"m:")&&e.endsWith(":"+n)).forEach(e=>localStorage.removeItem(e)),localStorage.removeItem(fn+"w:"+n)}catch{}delete An[n]}function mr(){try{localStorage.removeItem(fn+"profiles"),localStorage.removeItem(fn+"members")}catch{}}async function Wh(n){return Te("/api/shortcut-transaction",{action:"wallet-delete",id:n})}async function SI(n){let e=0;for(let t=0;t<n.length;t+=50){const r=await Te("/api/shortcut-transaction",{action:"wallet-confirm",ids:n.slice(t,t+50)});e+=Number(r.confirmed)||0}return e}async function eT(n){return(await Te("/api/shortcut-transaction",{action:"wallet-get",id:n})).item||null}async function RI(n){let e=0,t=0;for(let r=0;r<n.length;r+=50){const s=await Te("/api/shortcut-transaction",{action:"wallet-delete-many",ids:n.slice(r,r+50)});e+=Number(s.deleted)||0,t+=Array.isArray(s.failed)?s.failed.length:0}return{deleted:e,failed:t}}async function tT(){return(await _t(it(Ce(ce,"subscription_templates"),...Gr(),Se("active","==",!0)))).docs.map(e=>({id:e.id,...e.data()}))}async function nT(){const n="billsched:"+ta(),e=vt(n,ea);if(e)return e;const[t,r]=await Promise.all([tT(),xw().catch(()=>[])]),s={group:t.map(i=>({id:i.id,desc:i.desc,amount:i.amount,billingDay:i.billingDay,payer:i.payer,splits:i.splits,icon:i.icon,active:i.active,every:i.every,startMonth:i.startMonth})),personal:r.filter(i=>i.type!=="income")};return ht(n,s),s}function ts(){try{Object.keys(localStorage).filter(n=>n.startsWith(fn+"billsched")).forEach(n=>localStorage.removeItem(n))}catch{}}const An={},Vi={};async function Ra(n,{nowMonth:e="",force:t=!1,all:r=!1}={}){const s=f=>An[f]&&An[f].all===r&&Date.now()-An[f].t<(f===e?3e5:Zo),i=t?n:n.filter(f=>!s(f)),o=JSON.stringify([i,r]);Vi[o]||(Vi[o]=Te("/api/shortcut-transaction",{action:"clear-plan",months:i,all:r}).finally(()=>{delete Vi[o]}));const c=await Vi[o],l={hide:c.hide===!0,super:c.super===!0};ht("privacy",l),Object.entries(c.plans||{}).forEach(([f,g])=>{An[f]={t:Date.now(),all:r,lines:g}});const d={};return n.forEach(f=>{An[f]&&An[f].all===r&&(d[f]=An[f].lines)}),{...l,plans:d}}async function kI(n){const e=await Te("/api/shortcut-transaction",{action:"privacy-set",hide:!!n}),t=Hr()||{};return ht("privacy",{...t,hide:e.hide===!0}),e.message}async function PI(){let n=0,e=0;for(let t=0;t<5;t++){const r=await Te("/api/shortcut-transaction",{action:"privacy-backfill"});if(n+=Number(r.updated)||0,e=Math.max(e,Number(r.checked)||0),r.done)return{done:!0,updated:n,checked:e}}return{done:!1,updated:n,checked:e}}async function CI(n){const e=am(n),t=[["tx","บิล",it(Ce(ce,"transactions"),Se("people","array-contains",e),Se("date",">=","2000-01-01"),Se("date","<=","2999-12-31"),tr(1))],["st","ประวัติเคลียร์เงิน",it(Ce(ce,"settlements"),Se("people","array-contains",e),Se("month","==","2000-01"),tr(1))],["tpl","บิลรายเดือน",it(Ce(ce,"subscription_templates"),Se("people","array-contains",e),Se("active","==",!0),tr(1))]];return Promise.all(t.map(async([r,s,i])=>{try{return await _t(i),{key:r,label:s,ok:!0,link:""}}catch(o){const c=String(o&&o.message||""),l=c.match(/https:\/\/console\.firebase\.google\.com\S+/);return{key:r,label:s,ok:!1,link:l?l[0]:"",error:o&&o.code==="failed-precondition"?"":c.slice(0,120)}}}))}async function DI(n,e){const t={};typeof e.desc=="string"&&(t.desc=e.desc.trim().slice(0,100)||"บิลรายเดือน"),typeof e.icon=="string"&&(t.icon=e.icon),e.billingDay!==void 0&&(t.billingDay=Math.min(31,Math.max(1,Math.round(Number(e.billingDay))||1))),e.every!==void 0&&(t.every=[1,3,6,12].includes(Number(e.every))?Number(e.every):1,t.startMonth=Math.min(12,Math.max(1,Math.round(Number(e.startMonth))||1))),await zn(at(ce,"subscription_templates",String(n)),t),ts()}async function MI(n){await zn(at(ce,"subscription_templates",String(n)),{active:!1,stoppedAt:new Date}),ts()}async function rT(n,e){const t={};typeof e.desc=="string"&&(t.desc=e.desc),typeof e.icon=="string"&&(t.icon=e.icon),await zn(at(ce,"transactions",String(n)),t)}async function VI(n,e){const t=!!(Hr()||{}).super;if(!t&&ic(n.date,Date.now()))throw new Error(Xp(n.date));let r=[{id:String(n.id),date:n.date,amount:Number(n.amount),payer:n.payer}];if(n.type==="installment"&&n.groupId){const c=(await _t(it(Ce(ce,"transactions"),...Gr(),Se("groupId","==",String(n.groupId))))).docs.map(l=>({id:l.id,...l.data()})).filter(l=>l.id!==String(n.id)&&(t||!ic(l.date,Date.now()))).map(l=>({id:l.id,date:l.date,amount:Number(l.amount),payer:l.payer}));r=r.concat(c)}const s=bl(ce);for(const o of r){const c=e(o.amount);s.update(at(ce,"transactions",o.id),{splits:c,people:sc("transactions",{payer:o.payer,splits:c}).people,receipt:J0()})}await s.commit();const i=[...new Set(r.map(o=>String(o.date).slice(0,7)))];return i.forEach(o=>Tl(o)),i}async function NI(n){await tm(Ce(ce,"members"),{name:n,createdAt:new Date().toISOString(),quickAdded:!0,role:"member"}),mr()}async function OI(n,e){const t={realName:String(e.realName||""),promptpay:String(e.promptpay||""),role:e.role==="admin"?"admin":"member",realNameUpdatedAt:new Date,promptpayUpdatedAt:new Date};await zn(at(ce,"members",String(n)),t),mr()}async function LI(n){const e=n.name;if((await Promise.all([_t(it(Ce(ce,"transactions"),Se("payer","==",e),tr(1))),_t(it(Ce(ce,"transactions"),Se(new Zr("splits",e),">=",0),tr(1))),_t(it(Ce(ce,"settlements"),Se("from","==",e),tr(1))),_t(it(Ce(ce,"settlements"),Se("to","==",e),tr(1)))])).some(r=>!r.empty))throw new Error(`ลบ ${e} ไม่ได้ เพราะยังมีชื่อนี้ในรายการบิลหรือประวัติเคลียร์เงิน (ถ้าลบ ยอดหนี้ของคนอื่นจะคำนวณผิด)`);await El(at(ce,"members",String(n.id))),mr()}async function xI({from:n,to:e,amount:t,month:r,adminName:s}){await tm(Ce(ce,"settlements"),{status:"verified",month:r,from:n,to:e,people:Yp({from:n,to:e}),amount:Number(t),transactionIds:[],createdAt:new Date().toISOString(),verifiedByAdmin:!0,adminId:s||"unknown"})}async function FI(n,e){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(e))throw new Error("เดือนไม่ถูกต้อง");await zn(at(ce,"settlements",String(n)),{month:e})}async function UI(n){await El(at(ce,"settlements",String(n)))}async function BI(){return(await Te("/api/shortcut-transaction",{action:"admin-status"})).jobs||{debt:null,subs:null,cards:null}}async function $I(){return(await Te("/api/shortcut-transaction",{action:"group-summary"})).message||"ส่งแล้ว"}async function jI(n=""){return(await Te("/api/shortcut-transaction",{action:"remind-all",month:n})).message||"สั่งเตือนแล้ว"}async function zI(n){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(n))throw new Error("เดือนไม่ถูกต้อง");const e=await _t(it(Ce(ce,"transactions"),Se("date",">=",`${n}-01`),Se("date","<=",`${n}-31`))),t=new Map;e.docs.forEach(o=>t.set(o.id,o.ref));const r=[...new Set(e.docs.map(o=>o.data().groupId).filter(Boolean))];for(const o of r)(await _t(it(Ce(ce,"transactions"),Se("groupId","==",o)))).docs.forEach(l=>t.set(l.id,l.ref));const s=await _t(it(Ce(ce,"settlements"),Se("month","==",n))),i=[...t.values(),...s.docs.map(o=>o.ref)];for(let o=0;o<i.length;o+=400){const c=bl(ce);i.slice(o,o+400).forEach(l=>c.delete(l)),await c.commit()}return Tl(n),{bills:t.size,settlements:s.docs.length}}async function sT(n){await El(at(ce,"transactions",String(n)))}async function qI(n,e){for(let t=0;t<n.length;t+=10)await Promise.all(n.slice(t,t+10).map(r=>rT(r,{icon:e})));return n.length}async function WI(n){for(let e=0;e<n.length;e+=10)await Promise.all(n.slice(e,e+10).map(t=>sT(t)));return n.length}async function HI(n,e){await zn(at(ce,"members",String(n)),{...e,realNameUpdatedAt:new Date,promptpayUpdatedAt:new Date}),mr()}async function GI(n,{to:e,amount:t,month:r}){const s=await new Promise((l,d)=>{const f=new FileReader;f.onload=()=>l(String(f.result).split(",")[1]),f.onerror=()=>d(new Error("อ่านไฟล์รูปไม่สำเร็จ")),f.readAsDataURL(n)});if(Gs!=="in")throw To();const i=liff.getIDToken(),o=await fetch("/api/verify-settlement-slip",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:i,to:e,amount:t,month:r,base64Image:s})});let c={};try{c=await o.json()}catch{}return{ok:o.ok&&c.success===!0,json:c,status:o.status}}function KI(){try{liff.logout()}catch{}try{BE(rr)}catch{}cc(),location.href="/"}async function Hh({docs:n,template:e}){const t=n.find(s=>ic(s.date,Date.now()));if(t&&!(Hr()||{}).super)throw new Error(Xp(t.date));const r=bl(ce);n.forEach(s=>r.set(at(Ce(ce,"transactions")),sc("transactions",s))),e&&r.set(at(Ce(ce,"subscription_templates")),sc("subscription_templates",e)),await r.commit(),e&&ts()}(async()=>{try{if(typeof rr.authStateReady=="function"&&await rr.authStateReady(),rr.currentUser)return yl();const n=Jo();if(!n)return;const e=await fetch("/api/device-token?firebase=1",{headers:{Authorization:"Bearer "+n.token}}),t=await e.json().catch(()=>({}));e.ok&&t.success&&t.member&&await vl(t.firebaseToken,t.member.id)}catch(n){console.warn("firebase pass:",n&&n.message)}})();const Gh=n=>{const e=Number(n);return Number.isFinite(e)?Math.round(e*100):0},Kh=60;function iT(n,e){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(n||""));if(!t)throw new Error("รูปแบบวันที่ไม่ถูกต้อง");const r=Number(t[1]),s=Number(t[2])-1,i=Number(t[3]),o=r*12+s+Number(e),c=Math.floor(o/12),l=o-c*12,d=new Date(Date.UTC(c,l+1,0)).getUTCDate(),f=Math.min(i,d);return`${String(c).padStart(4,"0")}-${String(l+1).padStart(2,"0")}-${String(f).padStart(2,"0")}`}function oT({amount:n,installments:e,splits:t,date:r}){const s=Number(e);if(!Number.isInteger(s)||s<1||s>Kh)throw new Error(`จำนวนงวดต้องเป็นเลข 1–${Kh}`);const i=Object.keys(t||{});if(i.length===0)throw new Error("ไม่มีผู้ร่วมจ่าย");const o=Gh(n);if(o<=0)throw new Error("ยอดเงินไม่ถูกต้อง");const c=i.map(f=>[f,Gh(t[f])]),l=o-c.reduce((f,[,g])=>f+g,0);if(l!==0){let f=0;c.forEach(([,g],m)=>{g>c[f][1]&&(f=m)}),c[f][1]+=l}const d=[];for(let f=0;f<s;f++){const g={};let m=0;for(const[v,R]of c){const D=Math.floor(R/s),A=f<R-D*s?1:0;g[v]=(D+A)/100,m+=D+A}d.push({index:f+1,date:iT(r,f),amount:m/100,splits:g})}return d}const Qh=kd.map(n=>n.key),QI=["plane","shield","home","phone","car","gift","heart","star"],YI=["accent","sun","receive","accent2","navy"],aT=80,cT=/^\d{4}-(0[1-9]|1[0-2])$/,sr=n=>Math.round((Number(n)||0)*100),Yh=n=>typeof n=="string"&&cT.test(n),Xh=n=>!!(n&&(Number(n.total)>0||Object.values(n.cats||{}).some(e=>Number(e)>0)));function lT(n,e){const t=n||{},r=t.months&&t.months[e];return Xh(r)?{total:Number(r.total)||0,cats:{...r.cats||{}},source:"month"}:Xh(t.budget)?{total:Number(t.budget.total)||0,cats:{...t.budget.cats||{}},source:"default"}:{total:0,cats:{},source:"none"}}function Jh(n,e){return e>0?n>e?"over":n/e*100>=aT?"near":"ok":"none"}const lc=(n,e)=>e>0?Math.round(n/e*100):0;function uT(n,e){const t=n||{total:0,cats:{},source:"none"},r=Object.fromEntries(Qh.map(d=>[d,sr((t.cats||{})[d])])),s=Object.values(r).reduce((d,f)=>d+f,0),i=sr(t.total)>0?sr(t.total):s,o=Math.max(0,Math.round(Number(e&&e.totalSat)||0)),c=e&&e.cats||{},l=Qh.filter(d=>r[d]>0).map(d=>{const f=Math.max(0,Math.round(Number(c[d])||0));return{key:d,budgetSat:r[d],spentSat:f,leftSat:r[d]-f,percent:lc(f,r[d]),level:Jh(f,r[d])}});return{set:i>0,source:t.source||"none",budgetSat:i,spentSat:o,leftSat:i-o,percent:lc(o,i),level:Jh(o,i),cats:l,unassignedSat:Math.max(0,i-s)}}function hT(n,e){if(!Yh(n)||!Yh(e))return 0;const[t,r]=n.split("-").map(Number),[s,i]=e.split("-").map(Number);return Math.max(0,(s-t)*12+(i-r)+1)}function dT(n,e){return(n&&Array.isArray(n.log)?n.log:[]).filter(t=>String(t.date).startsWith(e)).reduce((t,r)=>t+sr(r.amount),0)}function uc(n,e){const t=n||{},r=sr(t.target),s=sr(t.saved),i=Math.max(0,r-s),o=r>0&&s>=r,c=t.deadline?hT(e,t.deadline):0,l=!!t.deadline&&c===0&&!o;let d=0;return o||(d=t.deadline?c>0?Math.ceil(i/c/100)*100:i:sr(t.monthly)),{targetSat:r,savedSat:s,remainingSat:i,percent:Math.min(100,lc(s,r)),done:o,monthsLeft:c,late:l,perMonthSat:d,thisMonthSat:dT(t,e)}}function pm(n,e){let t=0,r=0;for(const s of n||[]){const i=uc(s,e);i.done||(t+=i.perMonthSat),r+=i.thisMonthSat}return{planSat:t,doneSat:Math.max(0,r)}}function fT(n,e,t){const r=Math.max(0,Math.round(Number(n)||0)-pm(e,t).planSat);return Math.floor(r/1e4)*1e4}const pT=[1,3,6,12],mT=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];function Kr(n){const e=Number(n&&n.every);return pT.includes(e)?e:1}function Ao(n){const e=Number(n&&n.startMonth);return Number.isInteger(e)&&e>=1&&e<=12?e:1}function hc(n,e){const t=Kr(n);return t===1?!0:((Number(String(e).slice(5,7))-Ao(n))%t+t)%t===0}function XI(n){return Array.from({length:12},(e,t)=>t+1).filter(e=>hc(n,`2000-${String(e).padStart(2,"0")}`))}const JI=n=>12/Kr(n);function ZI(n){const e=Kr(n),t=Math.min(31,Math.max(1,Number(n&&n.billingDay)||1));return e===1?`ทุกวันที่ ${t}`:e===12?`ทุกปี ${t} ${mT[Ao(n)-1]}`:`ทุก ${e} เดือน วันที่ ${t}`}function gT(n){const e=Kr(n);return e===1?"":e===12?"ทุกปี":`ทุก ${e} เดือน`}const mm=[{key:"salary",label:"เงินเดือน"},{key:"bonus",label:"โบนัส"},{key:"side",label:"รายได้เสริม"},{key:"other",label:"อื่นๆ"}],_T=new Set(mm.map(n=>n.key)),Zh=Object.fromEntries(mm.map(n=>[n.key,n.label])),yT=n=>_T.has(n),vT=n=>Zh[n]||Zh.other;function ET(n){const e=String(n||"").toLowerCase();return/โบนัส|bonus/.test(e)?"bonus":/เงินเดือน|ค่าจ้าง|salary|payroll/.test(e)?"salary":/ขาย|ฟรีแลนซ์|freelance|ค่าคอม|รับจ้าง|งานพิเศษ|พาร์ทไทม์|part.?time/.test(e)?"side":"other"}function gm(n){const e=n&&n.category;return yT(e)?e:ET(n&&n.desc)}const _m=n=>n!=="bonus",Ks=kd.map(n=>({key:n.key,label:n.label,icons:n.icons}));function ym(n){const e=Ks.find(t=>t.icons.includes(n));return e?e.key:"other"}const So=n=>String(n||"").slice(0,7);function ed({name:n,month:e,today:t="",members:r,transactions:s,settlements:i,walletItems:o=[],planLines:c=null}){const l=ie(n),d=Gp({memberNames:r,transactions:s,settlements:i,month:e}),f=gl({name:l,month:e,walletEntries:o.map(_=>({ownerName:l,type:_.type,amount:_.amount,date:_.date})),transactions:s,settlements:i}),g=Object.fromEntries(Ks.map(_=>[_.key,0])),m={},v={},R=(_,le,ge,qe,Be)=>{if(!qe||!String(_).startsWith(e))return;g[ym(ge)]+=qe;const Je=Number(String(_).slice(8,10));m[Je]=(m[Je]||0)+qe,v[Je]||(v[Je]=[]),v[Je].push({desc:le||"ไม่ระบุ",icon:ge,satang:qe,kind:Be})};for(const _ of s)!_||So(_.date)!==e||R(_.date,_.desc,_.icon,Hs(_,l),"group");for(const _ of o)_.type==="expense"&&R(_.date,_.desc,_.icon,Math.round(Number(_.amount)*100),"personal");const D=Object.values(g).reduce((_,le)=>_+le,0),A=Ks.map(_=>({key:_.key,label:_.label,satang:g[_.key],percent:D>0?Math.round(g[_.key]/D*100):0})).filter(_=>_.satang>0).sort((_,le)=>le.satang-_.satang),x=t.startsWith(e)?Number(t.slice(8,10)):on(e),N=[];for(let _=1;_<=x;_++)N.push({day:_,satang:m[_]||0,today:t===`${e}-${String(_).padStart(2,"0")}`,items:v[_]||[]});const B=on(e),G=[];for(let _=1;_<=B;_++)G.push({day:_,date:`${e}-${String(_).padStart(2,"0")}`,satang:m[_]||0,today:t===`${e}-${String(_).padStart(2,"0")}`,isFuture:t.startsWith(e)&&_>Number(t.slice(8,10)),items:v[_]||[]});const te=f.expenseTotal,H=x>0?Math.round(te/x/100):0,S=c||Kp(d.plan),E=S.filter(_=>_.to===l).map(_=>({name:_.from,amount:_.amount})).sort((_,le)=>le.amount-_.amount),b=S.filter(_=>_.from===l).map(_=>({name:_.to,amount:_.amount})).sort((_,le)=>le.amount-_.amount),I=E[0]?E[0].amount:0;E.forEach(_=>{_.share=I?Math.round(_.amount/I*100):0});const w=b[0]?b[0].amount:0;b.forEach(_=>{_.share=w?Math.round(_.amount/w*100):0});const k=[];for(const _ of s){if(!_||So(_.date)!==e)continue;const le=Hs(_,l);(le>0||qp(_,l)>0)&&k.push({id:_.id,kind:"group",desc:_.desc||"",icon:_.icon,satang:le,date:_.date,ts:Number(_.timestamp)||0})}for(const _ of o)String(_.date).startsWith(e)&&k.push({id:_.id,kind:_.type==="income"?"income":"personal",desc:_.desc||"",icon:_.icon,satang:Math.round(Number(_.amount)*100),date:_.date,ts:Number(_.timestamp)||0});return k.sort((_,le)=>le.date.localeCompare(_.date)||le.ts-_.ts),{month:e,incomeSat:f.income,budgetIncomeSat:Math.max(0,f.income-ST(o,e)),spentSat:te,personalSat:f.personalExpense,groupShareSat:f.groupShare,netSat:f.net,net:zp(f.net),spentPercent:f.income>0?Math.min(999,Math.round(te/f.income*100)):null,receivedBackSat:f.receivedBack,categories:A,daily:N,calendarDays:G,average:H,owedToMe:E,owedTotal:E.reduce((_,le)=>_+le.amount,0),iOwe:b,iOweTotal:b.reduce((_,le)=>_+le.amount,0),recent:k.slice(0,5),warnings:d.warnings}}function td(n,e,t=""){const r=e.month,s={};for(const D of e.categories||[])s[D.key]=D.satang;const i=uT(lT(n||{},r),{totalSat:e.spentSat,cats:s}),o=(n&&n.goals||[]).map(D=>({...D,s:uc(D,r)})),c=(n&&n.shared||[]).map(D=>({...D,s:uc(D,r)})),l=[...o,...c],d=pm(o,r);let f=0,g=0;for(const D of c)D.s.done||(f+=Number(D.perPersonSat)||0),g+=Number(D.mineMonthSat)||0;const m={planSat:d.planSat+f,doneSat:Math.max(0,d.doneSat+g)},v=t.startsWith(r),R=v?on(r)-Number(t.slice(8,10))+1:0;return{month:r,status:i,goals:l,saving:m,suggestSat:Math.max(0,fT(e.budgetIncomeSat??e.incomeSat,o,r)-Math.ceil(f/1e4)*1e4),daysLeft:R,perDaySat:v&&i.leftSat>0&&R>0?Math.floor(i.leftSat/R/100)*100:0}}function bT({me:n,month:e,today:t,group:r=[],personal:s=[],cards:i=[]}){const o=ie(n),c=A=>Math.round((Number(A)||0)*100),l=[];for(const A of r){if(!A||A.active===!1)continue;const x=A.splits&&typeof A.splits=="object"?A.splits:{},N=Object.keys(x).find(G=>ie(G)===o),B=ie(A.payer);!N&&B!==o||l.push({id:"g:"+A.id,kind:"group",desc:String(A.desc||"บิลรายเดือน"),icon:A.icon||"",billingDay:Number(A.billingDay)||1,mySat:N?c(x[N]):0,totalSat:c(A.amount),payer:B,people:Object.keys(x).length,names:Object.keys(x).map(ie),coverFor:!N,every:Kr(A),startMonth:Ao(A)})}for(const A of s)!A||A.active===!1||A.type==="income"||l.push({id:"p:"+A.id,kind:"personal",desc:String(A.desc||"รายจ่ายรายเดือน"),icon:A.icon||"",billingDay:Number(A.billingDay)||1,mySat:c(A.amount),totalSat:c(A.amount),payer:o,people:1,coverFor:!1,every:Kr(A),startMonth:Ao(A)});const d=(A,x)=>Math.min(Math.max(1,Math.round(x)||1),on(A)),f=(A,x)=>{const N=`${x}-${String(d(x,A.billingDay)).padStart(2,"0")}`,B=Math.round((Date.parse(N+"T00:00:00Z")-Date.parse(t+"T00:00:00Z"))/864e5);return{...A,date:N,day:Number(N.slice(8,10)),daysLeft:B,status:B<0?"done":B===0?"today":"soon"}},g=TT(i,t),m=[...l.filter(A=>hc(A,e)).map(A=>f(A,e)),...g.filter(A=>A.date.startsWith(e))].sort((A,x)=>A.day-x.day||A.desc.localeCompare(x.desc)),v=t.slice(0,7),R=[...[v,lt(v,1),lt(v,2)].flatMap(A=>l.filter(x=>hc(x,A)).map(x=>f(x,A))),...g].filter(A=>A.daysLeft>=0).sort((A,x)=>A.daysLeft-x.daysLeft||x.mySat-A.mySat),D=m.filter(A=>A.kind!=="card");return{month:e,items:m,totalSat:D.reduce((A,x)=>A+x.mySat,0),dueSat:D.filter(A=>A.daysLeft>=0).reduce((A,x)=>A+x.mySat,0),upcoming:R}}function wT(n){const e=n&&n.bank&&n.bank!=="อื่นๆ"?n.bank:"บัตร";return n&&n.last4?`${e} •• ${n.last4}`:e}function ka(n){return`${Number(n.slice(8,10))} ${zt(n.slice(0,7))}`}function TT(n,e){const t=[];for(const r of n||[]){const s=(i,o)=>{const c=Math.round((Date.parse(i.dueDate+"T00:00:00Z")-Date.parse(e+"T00:00:00Z"))/864e5);t.push({id:`c:${r.id}:${i.key}`,kind:"card",cardId:r.id,color:r.color,desc:wT(r),icon:"fa-credit-card",date:i.dueDate,day:Number(i.dueDate.slice(8,10)),billingDay:r.dueDay,daysLeft:c,status:c<0?"done":c===0?"today":"soon",mySat:Number(i.amountSat)||0,totalSat:Number(i.amountSat)||0,start:i.start,end:i.end,pending:o,people:1,coverFor:!1})};r.due&&!r.due.paid&&s(r.due,!1),r.open&&s(r.open,!0)}return t}function IT(n,e){if(n.kind==="card")return n.pending?`ยังไม่ตัดรอบ (ตัดรอบ ${ka(n.end)})`:`ยอดรอบ ${ka(n.start)} - ${ka(n.end)}`;if(n.kind==="personal")return"ส่วนตัว";const t=n.payer===ie(e);return n.coverFor?"คุณจ่ายแทน":t?`คุณจ่าย หาร ${n.people}`:`${n.payer} จ่าย หาร ${n.people}`}function on(n){const[e,t]=n.split("-").map(Number);return new Date(Date.UTC(e,t,0)).getUTCDate()}function lt(n,e){const[t,r]=n.split("-").map(Number),s=t*12+(r-1)+e,i=Math.floor(s/12);return`${i}-${String(s-i*12+1).padStart(2,"0")}`}const ui=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."],AT=["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];function dc(n){const[e,t]=n.split("-").map(Number);return`${ui[t-1]} ${e+543}`}function Il(n){const[e,t]=n.split("-").map(Number);return`${AT[t-1]} ${e+543}`}function ee(n,{decimals:e=0,sign:t=!1}={}){const r=Number(n)||0,s=Math.abs(r).toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e});return`${r<0?"-":t&&r>0?"+":""}฿${s}`}const vm=n=>Math.round((Number(n)||0)*100);function ST(n,e){return n.filter(t=>t.type==="income"&&String(t.date).startsWith(e)&&!_m(gm(t))).reduce((t,r)=>t+vm(r.amount),0)}function RT({walletItems:n=[],month:e,today:t=""}){const r=n.filter(o=>o.type==="income"&&String(o.date).startsWith(e)).map(o=>{const c=gm(o),l=String(o.id||""),d=o.templateId||(l.match(/^wsub_(.+)_\d{4}-\d{2}$/)||[])[1]||"";return{...o,kind:c,kindLabel:vT(c),sat:vm(o.amount),inBudget:_m(c),pending:!!t&&String(o.date)>t,tplId:d}}).sort((o,c)=>o.date.localeCompare(c.date)||c.sat-o.sat),s=r.reduce((o,c)=>o+c.sat,0),i=r.filter(o=>o.inBudget).reduce((o,c)=>o+c.sat,0);return{month:e,items:r,totalSat:s,budgetSat:i,bonusSat:s-i}}function kT({name:n,months:e,transactions:t,settlements:r,walletItems:s=[]}){const i=ie(n),o=s.map(c=>({ownerName:i,type:c.type,amount:c.amount,date:c.date}));return e.map(c=>{const l=gl({name:i,month:c,walletEntries:o,transactions:t,settlements:r});return{month:c,spentSat:l.expenseTotal,incomeSat:l.income}})}function nd(n,e){return Array.from({length:e},(t,r)=>lt(n,r-(e-1)))}function zt(n){return ui[Number(n.slice(5,7))-1]}function eA(n){const e=String(n||"").replace(/[^0-9]/g,"");return e.length===10?e.slice(0,6)+"XXXX":e.length===13?"X-XXXX-XXXXX-"+e.slice(11,13)+"-X":e}function Em(n){const e=String(n||"").replace(/[^0-9]/g,"");return e.length===10||e.length===13?e:""}function tA(n,e){const t=Em(n);return!t||!(Number(e)>0)?"":`https://promptpay.io/${t}/${Number(e).toFixed(2)}`}function PT({name:n,month:e,members:t,transactions:r,settlements:s,planLines:i=null}){const o=ie(n),l=(i||Kp(Gp({memberNames:t,transactions:r,settlements:s,month:e}).plan)).map(g=>({from:g.from,to:g.to,amount:g.amount,role:g.from===o?"pay":g.to===o?"receive":"other"})),d={pay:0,receive:1,other:2};l.sort((g,m)=>d[g.role]-d[m.role]||m.amount-g.amount);const f=(s||[]).filter(g=>g&&g.status==="verified"&&g.month===e).map(g=>({id:g.id,from:g.from,to:g.to,amount:Number(g.amount)||0,manual:!!g.verifiedByAdmin,createdAt:g.createdAt||""})).sort((g,m)=>String(m.createdAt).localeCompare(String(g.createdAt)));return{lines:l,history:f,mineToPay:l.filter(g=>g.role==="pay"),mineToReceive:l.filter(g=>g.role==="receive"),cleared:l.length===0}}function CT({name:n,month:e,walletItems:t,transactions:r,settlements:s}){const i=ie(n),o=gl({name:i,month:e,walletEntries:t.map(l=>({ownerName:i,type:l.type,amount:l.amount,date:l.date})),transactions:r,settlements:s}),c=t.filter(l=>String(l.date).startsWith(e)).sort((l,d)=>d.date.localeCompare(l.date)||(Number(d.timestamp)||0)-(Number(l.timestamp)||0)).map(l=>({id:l.id,type:l.type==="income"?"income":"expense",desc:l.desc||"",category:l.category||"",amount:Number(l.amount)||0,date:l.date,icon:l.icon||"",card:l.card||"",cardId:l.cardId||"",account:l.account||"",unconfirmed:l.unconfirmed===!0,recurring:l.recurring===!0||String(l.id||"").startsWith("wsub_"),ts:Number(l.timestamp)||0}));return{incomeSat:o.income,personalSat:o.personalExpense,groupShareSat:o.groupShare,spentSat:o.expenseTotal,netSat:o.net,receivedBackSat:o.receivedBack,paidBackSat:o.paidBack,items:c}}function DT({name:n,month:e,transactions:t,search:r=""}){const s=ie(n),i=String(r||"").trim().toUpperCase(),o=t.filter(l=>l&&String(l.date||"").startsWith(e)).map(l=>({id:l.id,desc:l.desc||"",date:l.date,icon:l.icon||"",payer:l.payer||"",amountSat:MT(l.amount),myShareSat:Hs(l,s),iPaid:ie(l.payer)===s,people:Object.keys(l.splits||{}),splits:l.splits||{},groupId:l.groupId||"",receipt:l.receipt&&Array.isArray(l.receipt.items)?l.receipt:null,type:l.paymentType||"normal",ts:Number(l.timestamp)||0,cardId:l.cardId||"",account:l.account||""})).filter(l=>!i||l.desc.toUpperCase().includes(i)||ie(l.payer).includes(i)).sort((l,d)=>d.date.localeCompare(l.date)||d.ts-l.ts),c=o.filter(l=>l.myShareSat>0||l.iPaid);return{all:o,mine:c,totalSat:o.reduce((l,d)=>l+d.amountSat,0),myShareSat:c.reduce((l,d)=>l+d.myShareSat,0)}}const MT=n=>{const e=Number(n);return Number.isFinite(e)?Math.round(e*100):0},nA=Po.map(n=>({key:n.key,label:n.label,fa:n.fa,icon:n.icon,group:n.group})),rA=cg;function VT({me:n,members:e,transactions:t,limit:r=6}){const s=ie(n),i=new Set((e||[]).map(ie)),o=new Map;for(const c of t||[]){const l=new Set(Object.keys(c&&c.splits||{}).map(ie));l.add(ie(c&&c.payer)),l.has(s)&&l.forEach(d=>{d&&d!==s&&i.has(d)&&o.set(d,(o.get(d)||0)+1)})}return[...o.entries()].sort((c,l)=>l[1]-c[1]||(c[0]<l[0]?-1:1)).slice(0,r).map(([c])=>c)}function Al(n,e){const t=Math.round(Number(n)*100),r=e.length,s=Math.floor(t/r),i=t-s*r;return Object.fromEntries(e.map((o,c)=>[o,(s+(c<i?1:0))/100]))}function bm({amount:n,payer:e,people:t,mode:r,custom:s}){if(r==="custom"){const o={};let c=0;for(const d of t){const f=Math.round(Number((s||{})[d])*100);if(!Number.isFinite(f)||f<=0)return{ok:!1,error:`ใส่ยอดของ ${d} ให้มากกว่า 0 (หรือเอาออกจากคนหาร)`};o[d]=f/100,c+=f}const l=Math.round(n*100)-c;return l!==0?{ok:!1,error:`ยอดที่แบ่งรวมกัน ${ee(c/100,{decimals:2})} ไม่เท่ายอดบิล ${ee(n,{decimals:2})} (${l>0?"ขาด":"เกิน"} ${ee(Math.abs(l)/100,{decimals:2})})`}:{ok:!0,splits:o}}const i=t.includes(e)?[...t.filter(o=>o!==e),e]:t;return{ok:!0,splits:Al(n,i)}}function sA({amount:n,payer:e,participants:t,mode:r,custom:s}){const i=Math.round(Number(n)*100)/100;if(!Number.isFinite(i)||i<=0)return{ok:!1,error:"ยอดบิลไม่ถูกต้อง"};const o=ie(e),c=[...new Set((t||[]).map(ie).filter(Boolean))];if(c.length===0)return{ok:!1,error:"เลือกคนหารอย่างน้อย 1 คน"};if(c.length===1&&c[0]===o)return{ok:!1,error:"บิลที่มีแต่คนจ่ายคนเดียวไม่ต้องหาร ถ้าไม่มีเพื่อนหารแล้วให้ลบบิลนี้"};const l={};for(const[d,f]of Object.entries(s||{}))l[ie(d)]=f;return bm({amount:i,payer:o,people:c,mode:r,custom:l})}function iA(n,e,t){const r=Object.keys(n||{}).map(ie);if(r.length===0)return!0;const s=ie(t),i=r.includes(s)?[...r.filter(l=>l!==s),s]:r,o=Al(e,i),c=Object.fromEntries(Object.entries(n).map(([l,d])=>[ie(l),Math.round(Number(d)*100)]));return i.every(l=>Math.round(o[l]*100)===c[l])}function oA({splits:n,amount:e,payer:t,mode:r}){const s=Object.keys(n||{});if(r!=="custom"){const m=ie(t),v=s.includes(m)?[...s.filter(R=>R!==m),m]:s;return Al(e,v)}const i=Math.round(Number(e)*100),o=s.map(m=>Math.round(Number(n[m])*100)),c=o.reduce((m,v)=>m+v,0)||1,l=o.map(m=>i*m/c),d=l.map(Math.floor);let f=i-d.reduce((m,v)=>m+v,0);const g=l.map((m,v)=>[m-Math.floor(m),v]).sort((m,v)=>v[0]-m[0]||m[1]-v[1]);for(let m=0;f>0;m=(m+1)%g.length,f--)d[g[m][1]]+=1;return Object.fromEntries(s.map((m,v)=>[m,d[v]/100]))}function aA(n){const e=Math.round(Number(n.amount)*100)/100;if(!Number.isFinite(e)||e<=0)return{ok:!1,error:"ใส่จำนวนเงินเป็นตัวเลขมากกว่า 0"};if(!/^\d{4}-\d{2}-\d{2}$/.test(n.date||""))return{ok:!1,error:"เลือกวันที่ให้ถูกต้อง"};if(n.today&&n.date>n.today)return{ok:!1,error:"เลือกวันที่ไม่เกินวันนี้"};const t=ie(n.payer);if(!t)return{ok:!1,error:"เลือกคนจ่าย"};const r=[...new Set((n.participants||[]).map(ie).filter(Boolean))];if(r.length===0)return{ok:!1,error:"เลือกคนหารอย่างน้อย 1 คน"};if(r.length===1&&r[0]===t)return{ok:!1,error:"บิลที่มีแต่ตัวเองคนเดียวไม่ต้องหาร ให้ใช้รายจ่ายส่วนตัวแทน"};const s=bm({amount:e,payer:t,people:r,mode:n.mode,custom:n.custom});if(!s.ok)return s;const i=s.splits,o=String(n.desc||"").trim().slice(0,100)||"ไม่ระบุ",c=n.icon||"fa-money-bill",l=n.now||Date.now(),d=n.pay&&(n.pay.cardId||n.pay.account)&&(!n.me||ie(n.me)===t)?n.pay.cardId?{cardId:String(n.pay.cardId)}:{account:String(n.pay.account)}:{},f={payer:t,icon:c,...d};if(n.type==="installment"){const g=Number(n.installments);let m;try{m=oT({amount:e,installments:g,splits:i,date:n.date})}catch(R){return{ok:!1,error:R.message}}const v=`grp_${l}`;return{ok:!0,docs:m.map((R,D)=>({...f,date:R.date,desc:`${o} (${R.index}/${g})`,amount:R.amount,splits:R.splits,paymentType:"installment",groupId:v,timestamp:l+D})),template:null,summary:`ผ่อน ${g} งวด งวดละประมาณ ${ee(e/g,{decimals:2})}`}}if(n.type==="subscription"){const g=`sub_${l}`,m=n.recurring!==!1,v=[1,3,6,12].includes(Number(n.every))?Number(n.every):1,R={...f,date:n.date,desc:o,amount:e,splits:i,paymentType:"subscription",subscriptionRecurring:m,subscriptionStartDate:n.date,groupId:g,timestamp:l},D=m?{desc:o,amount:e,payer:t,splits:i,icon:c,...d,billingDay:Number(n.date.slice(8,10))||1,groupId:g,active:!0,createdAt:new Date(l),createdBy:t,lastGeneratedMonth:n.date.slice(0,7),every:v,startMonth:Number(n.date.slice(5,7))||1}:null,A=v===1?"ทุกเดือน":v===12?"ทุกปี":`ทุก ${v} เดือน`;return{ok:!0,docs:[R],template:D,summary:m?`สร้างซ้ำ${A}อัตโนมัติ`:"ครั้งเดียว"}}return{ok:!0,docs:[{...f,date:n.date,desc:o,amount:e,splits:i,paymentType:"normal",timestamp:l,...n.receipt?{receipt:n.receipt}:{}}],template:null,summary:r.includes(t)?`หารกับเพื่อน ${r.length} คน (รวมผู้จ่าย)`:`จ่ายแทน ${r.length} คน (ไม่มีส่วนของผู้จ่าย)`}}const NT=["วันอาทิตย์","วันจันทร์","วันอังคาร","วันพุธ","วันพฤหัสบดี","วันศุกร์","วันเสาร์"];function Pa(n,e,t,r){const s=[];for(const i of t||[]){if(!i||So(i.date)!==e)continue;const o=Hs(i,n);o>0&&s.push({date:i.date,day:Number(String(i.date).slice(8,10)),desc:i.desc||"",icon:i.icon,sat:o})}for(const i of r||[]){if(!i||i.type!=="expense"||So(i.date)!==e)continue;const o=Math.round(Number(i.amount)*100);o>0&&s.push({date:i.date,day:Number(String(i.date).slice(8,10)),desc:i.desc||"",icon:i.icon,sat:o})}return s}const Ca=n=>n.reduce((e,t)=>e+t.sat,0);function OT({name:n,month:e,today:t="",transactions:r=[],walletItems:s=[],prevReady:i=!0,bm:o=null}){const c=ie(n),l=on(e),d=t.startsWith(e),f=d?Number(t.slice(8,10)):l,g=Pa(c,e,r,s),m=Ca(g),v={};for(const $ of g)v[$.day]=(v[$.day]||0)+$.sat;const R=[];for(let $=1;$<=l;$++)R.push({day:$,sat:v[$]||0,future:$>f,today:d&&$===f});const D=Math.max(0,...R.map($=>$.sat)),A=f>0?Math.round(m/f):0,x=R.filter($=>!$.future&&$.sat===0).length,N=lt(e,-1),B=Math.min(f,on(N)),G=i?Pa(c,N,r,s).filter($=>!d||$.day<=B):[],te=Ca(G),H=i&&te>0?{prevMonth:N,label:d?`ช่วงเดียวกันของ ${zt(N)}`:zt(N),prevSat:te,diffSat:m-te,pct:Math.round((m-te)/te*100)}:null,S=$=>{const Z={};for(const oe of $){const ae=ym(oe.icon);Z[ae]=(Z[ae]||0)+oe.sat}return Z},E=S(g),b=S(G),I=Object.fromEntries(Ks.map($=>[$.key,$.label])),w=Object.entries(E).map(([$,Z])=>({key:$,label:I[$]||$,sat:Z,percent:m>0?Math.round(Z/m*100):0})).sort(($,Z)=>Z.sat-$.sat),k=H?[...new Set([...Object.keys(E),...Object.keys(b)])].map($=>({key:$,label:I[$]||$,sat:E[$]||0,diffSat:(E[$]||0)-(b[$]||0)})).filter($=>Math.abs($.diffSat)>=100).sort(($,Z)=>Math.abs(Z.diffSat)-Math.abs($.diffSat)).slice(0,3):[],_=new Map;for(const $ of g){const Z=String($.desc||"").trim();if(!Z||Z==="ไม่ระบุ")continue;const oe=Z.toLowerCase(),ae=_.get(oe)||{name:Z,icon:$.icon,count:0,sat:0};ae.count+=1,ae.sat+=$.sat,_.set(oe,ae)}const le=[..._.values()].filter($=>$.count>=2).sort(($,Z)=>Z.count-$.count||Z.sat-$.sat).slice(0,3),ge=[];let qe=0;for(const $ of R){if($.future)break;qe+=$.sat,ge.push(qe)}let Be=null;if(i){const $={};for(const ae of Pa(c,N,r,s))$[ae.day]=($[ae.day]||0)+ae.sat;const Z=on(N);let oe=0;Be=[];for(let ae=1;ae<=Z;ae++)oe+=$[ae]||0,Be.push(oe);oe===0&&(Be=null)}let Je=null;if(d&&f>=3&&m>0){const $=g.map(et=>et.sat).sort((et,Dt)=>et-Dt),Z=$[Math.floor($.length/2)]||0,oe=g.filter(et=>et.sat>5e4&&et.sat>Z*5),ae=Ca(oe),dt=[...oe].sort((et,Dt)=>Dt.sat-et.sat).slice(0,2).map(et=>({desc:String(et.desc||"").trim()||"ไม่ระบุ",sat:et.sat})),ft=Math.round((m-ae)/f),ye=Math.round(m+(m-ae)/f*(l-f)),Ze=o&&o.status&&o.status.set?o.status:null;Je={sat:ye,budgetSat:Ze?Ze.budgetSat:0,over:Ze?ye>Ze.budgetSat:!1,perDaySat:Ze&&o.perDaySat>0?o.perDaySat:0,daysLeft:l-f,rateSat:ft,oneOffSat:ae,oneOffs:dt}}const Ot=[];if(f>=14&&m>0){const $=[0,0,0,0,0,0,0],Z=[0,0,0,0,0,0,0];for(const ye of R){if(ye.future)continue;const Ze=new Date(`${e}-${String(ye.day).padStart(2,"0")}T12:00:00Z`).getUTCDay();$[Ze]+=ye.sat,Z[Ze]+=1}let oe=0;for(let ye=1;ye<7;ye++)Z[ye]&&$[ye]/Z[ye]>$[oe]/(Z[oe]||1)&&(oe=ye);const ae=$[oe]/(Z[oe]||1),dt=Z.reduce((ye,Ze)=>ye+Ze,0)-Z[oe],ft=dt>0?($.reduce((ye,Ze)=>ye+Ze,0)-$[oe])/dt:0;if(ft>0&&ae>=ft*1.5){const ye=ae/ft;Ot.push(`${NT[oe]}ใช้มากกว่าวันอื่นเฉลี่ย ${ye>=2.95?Math.round(ye):ye.toFixed(1)} เท่า`)}}const Et=g.slice().sort(($,Z)=>Z.sat-$.sat)[0];return Et&&m>0&&Et.sat/m>=.2&&g.length>=3&&Ot.push(`รายการใหญ่สุด ${Et.desc||"ไม่ระบุ"} ${ee(Et.sat/100)} คิดเป็น ${Math.round(Et.sat/m*100)}% ของยอดทั้งเดือน`),{month:e,isNow:d,dim:l,elapsed:f,totalSat:m,count:g.length,avgSat:A,zeroDays:x,daily:R,maxDaySat:D,cum:ge,prevCum:Be,compare:H,cats:w,catDeltas:k,shops:le,forecast:Je,notes:Ot}}const Ni=[{key:"home",label:"หน้าแรก",icon:"home"},{key:"list",label:"รายการ",icon:"list"},{key:"clear",label:"เคลียร์เงิน",icon:"swap"},{key:"me",label:"ฉัน",icon:"user"}],LT=["วันอาทิตย์","วันจันทร์","วันอังคาร","วันพุธ","วันพฤหัสบดี","วันศุกร์","วันเสาร์"];function wm({month:n,today:e}){if(!n)return null;const t=e&&e.startsWith(n),r=t?Number(e.slice(8,10)):on(n),[s,i]=n.split("-").map(Number),o=t?LT[new Date(Date.UTC(s,i-1,r)).getUTCDay()]:"ทั้งเดือน";return u("span",{class:"dtile","aria-hidden":"true",children:[u("span",{class:"m",children:zt(n)}),u("span",{class:"d num",children:r}),u("span",{class:"w",children:o})]})}const rd=["home","list","clear","me"];function xT({page:n,children:e}){const t=ro(n),r=t.current;Ee(()=>{t.current=n},[n]);const s=r===n?"":rd.indexOf(n)>rd.indexOf(r)?"dir-r":"dir-l";return u("div",{class:`page-swap ${s}`.trim(),children:e},n)}function FT({month:n,onChange:e,min:t,max:r}){return u("div",{class:"month-wrap",children:[n!==r&&u("button",{type:"button",class:"btn sm ghost",onClick:()=>e(r),children:"เดือนนี้"}),u("div",{class:"month",role:"group","aria-label":"เลือกเดือน",children:[u("button",{type:"button","aria-label":"เดือนก่อนหน้า",disabled:n<=t,onClick:()=>e(lt(n,-1)),children:u(Y,{name:"left",size:16})}),u("span",{class:"num","aria-live":"polite",children:dc(n)}),u("button",{type:"button","aria-label":"เดือนถัดไป",disabled:n>=r,onClick:()=>e(lt(n,1)),children:u(Y,{name:"right",size:16})})]})]})}function Tm({icon:n,title:e,note:t}){return u("div",{class:"sec-t",children:[u("span",{class:"ico",children:u(Y,{name:n})}),u("div",{children:[u("h2",{children:e}),t&&u("p",{children:t})]})]})}function UT(n){let e=0;for(const t of String(n||""))e=(e*31+t.codePointAt(0))%997;return e%5}const BT=({name:n,pictures:e={}})=>u("span",{class:"payer-av",title:`${n} จ่าย`,children:u(Sl,{name:n,pictureUrl:e[n],size:"xs"})}),$T=({payer:n,people:e=[],pictures:t={}})=>u("span",{class:"flow","aria-label":`${n} จ่าย หารกับ ${e.join(", ")}`,children:[u(BT,{name:n,pictures:t}),u(Y,{name:"right",size:12,class:"flow-arr"}),u(fc,{names:e,pictures:t,max:3,size:"xs"})]});function fc({names:n=[],pictures:e={},max:t=3,size:r="sm"}){const s=n.slice(0,t);return u("span",{class:"avstack","aria-hidden":"true",children:[s.map(i=>u(Sl,{name:i,pictureUrl:e[i],size:r},i)),n.length>t&&u("span",{class:"avstack-more num",children:["+",n.length-t]})]})}function Sl({name:n,pictureUrl:e,size:t=""}){const[r,s]=se(!1),i=[...String(n||"?")][0],o=`av tint${UT(n)} ${t}`.trim();return e&&!r?u("img",{src:e,alt:n?`รูปของ ${n}`:"",class:o,onError:()=>s(!0),loading:"lazy"}):u("div",{class:o,"aria-hidden":"true",children:i})}function jT(){const[n,e]=se(()=>{if(typeof document>"u")return"light";const s=localStorage.getItem("dm:theme");return s==="dark"||s==="light"?s:window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}),t=()=>{const s=n==="dark"?"light":"dark";e(s),document.documentElement.setAttribute("data-theme",s);try{localStorage.setItem("dm:theme",s)}catch{}},r=n==="dark";return u("button",{type:"button",class:"theme-toggle","aria-label":r?"เปลี่ยนเป็นโหมดสว่าง":"เปลี่ยนเป็นโหมดมืด",title:r?"เปลี่ยนเป็นโหมดสว่าง":"เปลี่ยนเป็นโหมดมืด",onClick:t,children:u(Y,{name:r?"sun":"moon",size:18})})}function cA({label:n,value:e,options:t,onChange:r,icon:s="calendar",title:i,id:o}){const[c,l]=se(!1),d=(t||[]).find(f=>f.value===e)||t&&t[0]||{};return u("div",{class:"field",children:[n&&u("label",{for:o,children:n}),u("button",{type:"button",id:o,class:"c-select-trigger",onClick:()=>l(!0),"aria-haspopup":"dialog",children:[s&&u("span",{class:"ico sm",children:u(Y,{name:s,size:16})}),u("span",{class:"c-select-val num",children:d.label||e}),u(Y,{name:"down",size:16,class:"mute"})]}),c&&u(Im,{title:i||n||"เลือกรายการ",onClose:()=>l(!1),children:u("div",{class:"c-select-list",children:(t||[]).map(f=>{const g=f.value===e;return u("button",{type:"button",class:`c-select-item ${g?"on":""}`,onClick:()=>{r(f.value),l(!1)},children:[u("span",{class:"c-select-item-text num",children:f.label}),g&&u(Y,{name:"check",size:18,class:"rcv"})]},f.value)})})})]})}function zT({value:n,max:e,min:t="",today:r,onSelect:s,onClose:i}){const[o,c]=se(()=>(n||r).slice(0,7)),[l,d]=se(n||r),[f,g]=o.split("-").map(Number),m=on(o),v=new Date(Date.UTC(f,g-1,1)).getUTCDay(),R=[];for(let A=0;A<v;A++)R.push(null);for(let A=1;A<=m;A++)R.push(`${o}-${String(A).padStart(2,"0")}`);const D=["อา","จ","อ","พ","พฤ","ศ","ส"];return u(Im,{title:"ปฏิทิน",onClose:i,children:u("div",{class:"cal-box",children:[u("div",{class:"cal-hd",children:[u("button",{type:"button",class:"icon-btn","aria-label":"เดือนก่อนหน้า",disabled:!!t&&lt(o,-1).slice(0,7)<t.slice(0,7),onClick:()=>c(lt(o,-1)),children:u(Y,{name:"left",size:16})}),u("span",{class:"cal-month-title num",children:Il(o)}),u("button",{type:"button",class:"icon-btn","aria-label":"เดือนถัดไป",disabled:e&&lt(o,1).slice(0,7)>e.slice(0,7),onClick:()=>c(lt(o,1)),children:u(Y,{name:"right",size:16})})]}),u("div",{class:"cal-grid",role:"grid",children:[u("div",{class:"cal-dow-row",role:"row",children:D.map(A=>u("span",{class:"cal-dow",role:"columnheader",children:A},A))}),u("div",{class:"cal-days-grid",children:R.map((A,x)=>{if(!A)return u("span",{class:"cal-day empty"},`empty-${x}`);const N=Number(A.slice(8,10)),B=A===r,G=A===l,te=e&&A>e||t&&A<t;return u("button",{type:"button",class:`cal-day-btn num ${G?"on":""} ${B?"today":""}`,disabled:te,onClick:()=>d(A),children:N},A)})})]}),u("div",{class:"cal-actions",children:[u("button",{type:"button",class:"btn ghost",onClick:()=>{d(r),c(r.slice(0,7))},children:"วันนี้"}),u("button",{type:"button",class:"btn",onClick:()=>s(l),children:["ยืนยัน (",Number(l.slice(8,10))," ",ui[Number(l.slice(5,7))-1],")"]})]})]})})}function lA({id:n,label:e="วันที่",value:t,onChange:r,max:s,min:i="",today:o}){const[c,l]=se(!1),[d,f,g]=o.split("-").map(Number),m=new Date(Date.UTC(d,f-1,g-1)),v=`${m.getUTCFullYear()}-${String(m.getUTCMonth()+1).padStart(2,"0")}-${String(m.getUTCDate()).padStart(2,"0")}`,R=t===o,D=t===v,[A,x,N]=(t||o).split("-").map(Number),B=A+543,G=ui[x-1]||"",te=R?`วันนี้ · ${N} ${G} ${B}`:D?`เมื่อวาน · ${N} ${G} ${B}`:`${N} ${G} ${B}`;return u("div",{class:"field",children:[u("span",{class:"fl",id:`${n}-l`,children:e}),u("div",{class:"date-pick-wrap",children:[u("button",{type:"button",id:n,class:"date-trigger","aria-labelledby":`${n}-l`,onClick:()=>l(!0),children:[u("span",{class:"ico sm",children:u(Y,{name:"calendar",size:16})}),u("span",{class:"date-trigger-text num",children:te}),u("span",{class:"date-trigger-tag",children:"ปฏิทิน"})]}),u("div",{class:"date-quick-chips",children:[u("button",{type:"button",class:`date-quick-btn ${R?"on":""}`,onClick:()=>r(o),children:"วันนี้"}),u("button",{type:"button",class:`date-quick-btn ${D?"on":""}`,disabled:!!i&&v<i,onClick:()=>r(v),children:"เมื่อวาน"}),u("button",{type:"button",class:`date-quick-btn ${!R&&!D?"on":""}`,onClick:()=>l(!0),children:"แก้ไขวันที่"})]})]}),c&&u(zT,{value:t||o,max:s||o,min:i,today:o,onSelect:H=>{r(H),l(!1)},onClose:()=>l(!1)})]})}const Ts=[];function Im({title:n,onClose:e,children:t,as:r="div",onSubmit:s,action:i,class:o=""}){const c=ro(null);return Ee(()=>{const d=document.activeElement,f={};Ts.push(f);const g=R=>{R.key==="Escape"&&Ts[Ts.length-1]===f&&e()};document.addEventListener("keydown",g);const m=document.body.style.overflow;return document.body.style.overflow="hidden",(c.current&&c.current.querySelector("input, select, textarea")||c.current).focus({preventScroll:!0}),()=>{const R=Ts.indexOf(f);R>=0&&Ts.splice(R,1),document.removeEventListener("keydown",g),document.body.style.overflow=m,d&&d.focus&&d.focus({preventScroll:!0})}},[]),u("div",{class:"scrim",onClick:d=>d.target===d.currentTarget&&e(),children:u(r,{class:`sheet ${o}`.trim(),role:"dialog","aria-modal":"true","aria-label":n,tabIndex:-1,ref:c,onSubmit:s,children:[u("div",{class:"grab","aria-hidden":"true"}),u("div",{class:"sheet-hd",children:[u("h2",{children:n}),i,u("button",{type:"button",class:"icon-btn",onClick:e,"aria-label":"ปิด",children:u(Y,{name:"close",size:18})})]}),t]})})}function uA({label:n,onConfirm:e,verb:t="ลบ",busyText:r="กำลังลบ",keepText:s="ยกเลิก",icon:i="trash",danger:o=!0}){const[c,l]=se("idle");return Ee(()=>{if(c!=="confirm")return;const d=setTimeout(()=>l("idle"),5e3);return()=>clearTimeout(d)},[c]),c==="idle"?u("button",{type:"button",class:"icon-btn","aria-label":`${t} ${n}`,onClick:()=>l("confirm"),children:u(Y,{name:i,size:17})}):u("span",{class:"confirm",children:[u("button",{type:"button",class:`btn sm ${o?"danger":""}`,disabled:c==="busy",onClick:async()=>{l("busy");try{await e()}finally{l("idle")}},children:c==="busy"?r:t}),u("button",{type:"button",class:"btn sm ghost",disabled:c==="busy",onClick:()=>l("idle"),children:s})]})}function Ge({load:n,name:e,fallback:t=null,...r}){const[s,i]=se(null);if(Ee(()=>{let c=!0;return n().then(l=>{c&&l&&l[e]&&i({name:e,C:l[e]})}).catch(()=>{}),()=>{c=!1}},[e]),!s||s.name!==e)return t;const o=s.C;return u(o,{...r})}function hA({icon:n,title:e,summary:t,children:r,defaultOpen:s=!1}){const[i,o]=se(s);return u("section",{class:"card collapsible",children:[u("button",{type:"button",class:"coll-head","aria-expanded":i,onClick:()=>o(!i),children:[u("span",{class:"ico accent",children:u(Y,{name:n})}),u("span",{class:"grow",children:[u("b",{children:e}),u("small",{children:t})]}),u(Y,{name:"down",size:16,class:`coll-chev ${i?"up":""}`})]}),i&&u("div",{class:"coll-body",children:r})]})}function Jn({blocks:n=3}){return u("div",{class:"home-grid","aria-busy":"true","aria-label":"กำลังโหลดข้อมูล",children:[u("div",{class:"col",children:Array.from({length:Math.ceil(n/2)},(e,t)=>u("div",{class:"card sk",style:{height:t===0?"168px":"220px"}},t))}),u("div",{class:"col",children:Array.from({length:Math.floor(n/2)},(e,t)=>u("div",{class:"card sk",style:{height:"200px"}},t))})]})}function qT({onRetry:n}){return u("div",{class:"card state",role:"alert",children:[u("span",{class:"ico",children:u(Y,{name:"alert"})}),u("div",{children:[u("b",{children:"โหลดข้อมูลไม่สำเร็จ"}),u("p",{children:"ตรวจอินเทอร์เน็ตแล้วลองใหม่ ถ้ายังไม่ได้ อาจเป็นเพราะโควต้าฐานข้อมูลของวันนี้เต็ม"})]}),u("button",{type:"button",class:"btn sm",onClick:n,children:"ลองใหม่"})]})}function WT({tab:n,onTab:e,userName:t,userPicture:r,tools:s,onAdd:i,children:o}){const c=(Ni.find(l=>l.key===n)||Ni[0]).label;return u("div",{class:"app",children:[u("a",{class:"skip",href:"#main",children:"ข้ามไปเนื้อหา"}),u("aside",{class:"side",children:[u("div",{class:"brand",children:[u(bu,{size:34}),"Dept Money"]}),u("nav",{"aria-label":"เมนูหลัก",children:Ni.map(l=>u("button",{type:"button",class:`snav ${n===l.key?"on":""}`,"aria-current":n===l.key?"page":void 0,onClick:()=>e(l.key),children:[u(Y,{name:l.icon}),l.label]},l.key))}),u("button",{type:"button",class:"btn side-add",onClick:i,children:[u(Y,{name:"plus"}),"บันทึกรายการ"]}),u("div",{class:"side-me",children:[u(Sl,{name:t,pictureUrl:r}),u("span",{children:t})]})]}),u("main",{class:"page",id:"main",children:[u("header",{class:"top",children:[u("div",{class:"brand mobile-only","aria-hidden":"true",children:[u(bu,{size:30}),"Dept Money"]}),u("h1",{class:"page-title",children:c}),u("div",{class:"top-actions",children:[s,u(jT,{})]})]}),o]}),u("button",{type:"button",class:"fab",onClick:i,children:[u(Y,{name:"plus"}),"บันทึก"]}),u("nav",{class:"tabbar","aria-label":"เมนูหลัก",children:u("div",{class:"tabbar-in",children:Ni.map(l=>u("button",{type:"button",class:`tab ${n===l.key?"on":""}`,"aria-current":n===l.key?"page":void 0,onClick:()=>e(l.key),children:[u(Y,{name:l.icon}),l.label]},l.key))})})]})}const HT=Object.fromEntries(Ks.map(n=>[n.key,n.label])),Am={food:"food",bills:"bolt",goods:"bag",travel:"car",fun:"film",other:"dots"},GT=["วันอาทิตย์","วันจันทร์","วันอังคาร","วันพุธ","วันพฤหัสบดี","วันศุกร์","วันเสาร์"],KT=["อา","จ","อ","พ","พฤ","ศ","ส"];function Sm({percent:n,of:e="รายรับ",sub:t="ใช้ไปแล้ว"}){const s=2*Math.PI*42,i=Math.max(0,Math.min(100,n));return u("div",{class:"ring",role:"img","aria-label":`ใช้ไปแล้ว ${n}% ของ${e}`,children:[u("svg",{viewBox:"0 0 100 100","aria-hidden":"true",children:[u("circle",{cx:"50",cy:"50",r:42,fill:"none",stroke:"var(--chip)","stroke-width":"10"}),u("circle",{cx:"50",cy:"50",r:42,fill:"none",stroke:"var(--pay)","stroke-width":"10","stroke-linecap":"round","stroke-dasharray":`${s*i/100} ${s}`,transform:"rotate(-90 50 50)"})]}),u("div",{class:"ring-t",children:[u("b",{class:"num",children:[n,"%"]}),u("span",{children:t})]})]})}function QT({m:n,bm:e,today:t,onBudget:r,onIncome:s=null}){const i=e.status,o=i.leftSat<0;return u("section",{class:"card hero","aria-label":"สรุปเดือนเทียบงบ",children:[u("div",{class:"hero-l",children:[u("div",{class:"hero-top",children:[u(wm,{month:n.month,today:t}),u("div",{children:[u("p",{class:"lbl",children:o?"ใช้เกินงบแล้ว":"งบเหลือเดือนนี้"}),u("p",{class:"big num",children:ee(Math.round(Math.abs(i.leftSat)/100))})]})]}),u("div",{class:"chips",children:[u("button",{type:"button",class:"chip chip-btn",onClick:r,"aria-label":`งบ ${ee(i.budgetSat/100)} แตะเพื่อแก้งบ`,children:["งบ ",u("b",{class:"num",children:ee(i.budgetSat/100)})]}),u("span",{class:"chip",children:[u(Y,{name:"up",size:14,class:"pay"}),"ใช้ไป ",u("b",{class:"num",children:ee(i.spentSat/100)})]}),s&&u("button",{type:"button",class:"chip chip-btn",onClick:s,"aria-label":`รายรับ ${ee(n.incomeSat/100)} แตะเพื่อดูรายรับ`,children:[u(Y,{name:"down",size:14,class:"rcv"}),"รายรับ ",u("b",{class:"num",children:ee(n.incomeSat/100)}),u(Y,{name:"right",size:12,class:"chev"})]})]}),u("p",{class:"lbl hero-split",children:e.perDaySat>0?u(K,{children:["เหลืออีก ",e.daysLeft," วัน ใช้ได้วันละ ",u("b",{class:"num",children:ee(e.perDaySat/100)})]}):u(K,{children:["ส่วนตัว ",u("span",{class:"num",children:ee(n.personalSat/100)})," · ส่วนของฉันในกลุ่ม ",u("span",{class:"num",children:ee(n.groupShareSat/100)})]})})]}),u(Sm,{percent:i.percent,of:"งบ",sub:"ของงบ"})]})}function YT({m:n,onAddIncome:e,onIncome:t=null,today:r="",bm:s=null,onBudget:i=null}){if(s&&s.status.set)return u(QT,{m:n,bm:s,today:r,onBudget:i,onIncome:t});const o=n.incomeSat>0,c=o&&n.netSat<0,l=o?c?"ใช้เกินรายรับ":"เหลือใช้เดือนนี้":"ใช้ไปเดือนนี้",d=o?Math.abs(n.netSat)/100:n.spentSat/100,f=!o||c?"pay":"rcv";return u("section",{class:"card hero","aria-label":"สรุปเดือน",children:[u("div",{class:"hero-l",children:[u("div",{class:"hero-top",children:[u(wm,{month:n.month,today:r}),u("div",{children:[u("p",{class:"lbl",children:l}),u("p",{class:`big num ${f}`,children:ee(Math.round(d))})]})]}),u("div",{class:"chips",children:[t?u("button",{type:"button",class:"chip chip-btn",onClick:t,"aria-label":`รายรับ ${ee(n.incomeSat/100)} แตะเพื่อดูรายรับ`,children:[u(Y,{name:"down",size:14,class:"rcv"}),"รายรับ ",u("b",{class:"num",children:ee(n.incomeSat/100)}),u(Y,{name:"right",size:12,class:"chev"})]}):u("span",{class:"chip",children:[u(Y,{name:"down",size:14,class:"rcv"}),"รายรับ ",u("b",{class:"num",children:ee(n.incomeSat/100)})]}),u("span",{class:"chip",children:[u(Y,{name:"up",size:14,class:"pay"}),"ใช้ไป ",u("b",{class:"num",children:ee(n.spentSat/100)})]})]}),u("p",{class:"lbl hero-split",children:["ส่วนตัว ",u("span",{class:"num",children:ee(n.personalSat/100)})," · ส่วนของฉันในกลุ่ม ",u("span",{class:"num",children:ee(n.groupShareSat/100)})]}),i&&u("button",{type:"button",class:"set-budget",onClick:i,children:[u(Y,{name:"plus",size:14}),"ตั้งงบเดือนนี้"]})]}),o?u(Sm,{percent:n.spentPercent}):u("button",{type:"button",class:"hint",onClick:e,children:[u(Y,{name:"plus",size:20}),"เพิ่มรายรับ",u("small",{children:"เพื่อดูว่าเหลือใช้เท่าไร"})]})]})}function XT({m:n,profiles:e=[],month:t="",nowMonth:r=""}){const s=Object.fromEntries((e||[]).map(l=>[l.name,l.pictureUrl])),i=n.owedToMe.map(l=>l.name),o=n.iOwe.map(l=>l.name),c=t&&r&&t!==r?` (${zt(t)})`:"";return u("div",{class:"owe-grid",children:[u("a",{class:"card owe-card",href:"#clear","aria-label":`เพื่อนค้างฉัน ${ee(n.owedTotal)}${i.length?" ได้แก่ "+i.join(", "):""}`,children:[u("span",{class:"owe-k",children:["เพื่อนค้างฉัน",c,u(Y,{name:"right",size:14})]}),u("b",{class:`owe-v num ${n.owedTotal>0?"rcv":""}`,children:ee(n.owedTotal)}),i.length>0?u(fc,{names:i,pictures:s}):u("span",{class:"owe-ok",children:[u(Y,{name:"check",size:14}),"ไม่มีใครค้าง"]})]}),u("a",{class:"card owe-card",href:"#clear","aria-label":`ฉันค้างเพื่อน ${ee(n.iOweTotal)}${o.length?" ได้แก่ "+o.join(", "):""}`,children:[u("span",{class:"owe-k",children:["ฉันค้างเพื่อน",c,u(Y,{name:"right",size:14})]}),u("b",{class:`owe-v num ${n.iOweTotal>0?"pay":""}`,children:ee(n.iOweTotal)}),o.length>0?u(fc,{names:o,pictures:s}):u("span",{class:"owe-ok",children:[u(Y,{name:"check",size:14}),"ไม่ค้างใคร"]})]})]})}function JT({ins:n,onOpen:e}){if(!n||n.count===0)return null;const t=n.compare,r=n.forecast,s=[];t&&t.pct!==0&&s.push(`${t.pct>0?"มากกว่า":"น้อยกว่า"} ${zt(t.prevMonth)} ${Math.abs(t.pct)}%`),r&&r.budgetSat>0&&s.push(r.over?"คาดว่าเกินงบ":"คาดว่าอยู่ในงบ");const i=s.length?s.join(" · "):"กราฟยอดสะสม เทียบเดือนก่อน ร้านที่จ่ายบ่อย";return u("button",{type:"button",class:"ins-row-go",onClick:e,"aria-label":`ดูสรุปเชิงลึก ${i}`,children:[u("span",{class:"ico",children:u(Y,{name:"chart",size:18})}),u("span",{class:"grow",children:[u("b",{children:"ดูสรุปเชิงลึก"}),u("small",{class:r&&r.budgetSat>0&&r.over?"warn":"",children:i})]}),u(Y,{name:"right",size:16})]})}function ZT({sched:n,me:e,onOpen:t,onCard:r,pictures:s={}}){const i=n&&n.upcoming||[];if(!i.length)return null;const[o,...c]=i,l=R=>ee(R/100,{decimals:R%100?2:0}),d=R=>R.coverFor?l(R.totalSat):l(R.mySat),f=R=>`${Number(R.date.slice(8,10))} ${zt(R.date.slice(0,7))}`,g=R=>R.daysLeft===0?"วันนี้":`อีก ${R.daysLeft} วัน`,m=R=>R.kind==="card"&&r?()=>r(R.cardId):t,v=R=>R.kind==="card"?R.pending?"จ่ายบัตร (ยังไม่ตัดรอบ)":"ครบกำหนดจ่ายบัตร":"บิลถัดไป";return u("section",{class:"nb","aria-label":"บิลรายเดือนที่จะถึง",children:[u("button",{type:"button",class:"nb-main",onClick:m(o),"aria-label":`${v(o)} ${o.desc} ${d(o)} ${g(o)} แตะเพื่อเปิดปฏิทินบิล`,children:[o.daysLeft===0?u("span",{class:"nb-cal num","aria-hidden":"true",children:[u("span",{class:"band",children:"วันนี้"}),u("b",{children:Number(o.date.slice(8,10))}),u("small",{children:zt(o.date.slice(0,7))})]}):u("span",{class:"nb-count","aria-hidden":"true",children:[u("small",{children:"อีก"}),u("b",{class:"num",children:o.daysLeft}),u("small",{children:"วัน"})]}),u("span",{class:"nb-t",children:[u("small",{children:[v(o)," · ",o.daysLeft===0?o.kind==="card"?"วันนี้":"ตัดวันนี้":f(o),o.every>1&&u("span",{class:"nb-pill",children:gT(o)})]}),u("b",{children:o.desc}),u("span",{class:"nb-amt num",children:[d(o),o.kind==="group"&&!o.coverFor&&u("em",{children:[" จาก ",l(o.totalSat)]})]}),o.kind==="group"?u("span",{class:"nb-flow",children:[u($T,{payer:o.payer,people:o.names||[],pictures:s}),o.coverFor&&u("small",{children:"จ่ายแทน"})]}):u("small",{children:IT(o,e)})]}),u(Y,{name:o.kind==="card"?"card":"calendar",size:18,class:"nb-ic"})]}),c.length>0&&u("div",{class:"nb-up",children:c.slice(0,2).map(R=>u("button",{type:"button",class:"nb-mini",onClick:m(R),children:[u("span",{class:"lbl",children:[f(R)," · ",g(R)]}),u("b",{children:R.desc}),u("span",{class:"num",children:[d(R),R.kind==="group"&&!R.coverFor&&u("em",{children:[" จาก ",l(R.totalSat)]})]})]},R.id+R.date))})]})}const sd={near:"ใกล้เต็ม",over:"เกินงบ"};function eI({c:n,label:e}){const t=Math.max(n.spentSat>0?3:0,Math.min(100,n.percent));return u("li",{class:"cat",children:[u("span",{class:"ico big-ico",children:u(Y,{name:Am[n.key]||"dots"})}),u("div",{class:"cat-b",children:[u("div",{class:"cat-r",children:[u("span",{children:[e,sd[n.level]&&u("span",{class:`lv-tag ${n.level}`,children:sd[n.level]})]}),u("span",{class:"num",children:[u("b",{children:ee(n.spentSat/100)}),u("em",{children:["/ ",ee(n.budgetSat/100)]})]})]}),u("div",{class:`bar lv ${n.level}`,role:"img","aria-label":`ใช้ไป ${n.percent}% ของงบ${e}`,children:u("i",{style:{width:`${t}%`}})}),u("div",{class:"cat-s num",children:[u("span",{children:n.leftSat>=0?`เหลือ ${ee(n.leftSat/100)}`:`เกินงบ ${ee(-n.leftSat/100)}`}),u("span",{children:[n.percent,"%"]})]})]})]},n.key)}function tI({cats:n,bm:e=null,onBudget:t=null,insight:r=null,onInsight:s=null}){const i=e&&e.status.set?e.status.cats:[],o=new Set(i.map(m=>m.key)),c=n.filter(m=>!o.has(m.key));if(n.length===0&&i.length===0)return null;const l=n[0],d=m=>HT[m]||m,f=i.length?`ตั้งงบไว้ ${i.length} หมวด`:l?`ส่วนใหญ่ไปกับ${l.label} ${l.percent}%`:"",g=c[0];return u("section",{class:"card",children:[u("div",{class:"sec-row",children:[u(Tm,{icon:"bag",title:"ใช้ไปกับอะไร",note:f}),e&&e.status.set&&t&&u("button",{type:"button",class:"link-btn",onClick:t,children:"แก้งบ"})]}),u("ul",{class:"cats",children:[i.map(m=>u(eI,{c:m,label:d(m.key)},m.key)),c.map(m=>u("li",{class:"cat",children:[u("span",{class:"ico big-ico",children:u(Y,{name:Am[m.key]||"dots"})}),u("div",{class:"cat-b",children:[u("div",{class:"cat-r",children:[u("span",{children:m.label}),u("span",{class:"num",children:[u("b",{children:[m.percent,"%"]}),u("em",{children:ee(m.satang/100)})]})]}),u("div",{class:"bar",children:u("i",{style:{width:`${Math.max(3,Math.round(m.percent/g.percent*100))}%`}})})]})]},m.key))]}),s&&u(JT,{ins:r,onOpen:s})]})}const pc=n=>n>=1e4?`${Math.round(n/1e3)}k`:n>=1e3?`${(n/1e3).toFixed(1)}k`:String(Math.round(n)),nI=n=>ee(n/100,{decimals:2});function rI(n,e){if(!n||!e)return 0;const t=n/e;return t>.6?3:t>.25?2:1}function sI({month:n,days:e,onPick:t}){const[r,s]=n.split("-").map(Number),i=new Date(Date.UTC(r,s-1,1)).getUTCDay(),o=e.reduce((c,l)=>Math.max(c,l.satang),0);return u("div",{class:"sc-grid",role:"group","aria-label":`ปฏิทินรายจ่าย ${Il(n)}`,children:[KT.map(c=>u("span",{class:"sc-dow","aria-hidden":"true",children:c},c)),Array.from({length:i},(c,l)=>u("span",{},`e${l}`)),e.map(c=>u("button",{type:"button",class:`sc-day h${rI(c.satang,o)} ${c.today?"today":""} ${c.satang>0&&c.satang===o?"peak":""}`,disabled:c.isFuture,onClick:()=>t(c.day),"aria-label":`วันที่ ${c.day} ใช้ไป ${c.satang>0?ee(c.satang/100):"0 บาท"}`,children:[u("span",{class:"num",children:c.day}),c.satang>0?u("small",{class:"num",children:pc(c.satang/100)}):null]},c.day))]})}function iI({month:n,days:e,day:t,onDay:r}){const s=e.find(d=>d.day===t)||e[0];if(!s)return null;const[i,o]=n.split("-").map(Number),c=GT[new Date(Date.UTC(i,o-1,s.day)).getUTCDay()],l=e.filter(d=>!d.isFuture).length;return u("div",{class:"sc-day-view",children:[u("div",{class:"sc-day-hd",children:[u("span",{class:"dtile sm","aria-hidden":"true",children:[u("span",{class:"m",children:zt(n)}),u("span",{class:"d num",children:s.day})]}),u("div",{class:"grow",children:[u("b",{children:[c," ",s.day," ",zt(n)]}),u("span",{class:"lbl",children:[s.items.length," รายการ"]})]}),u("b",{class:"num pay",children:ee(s.satang/100)})]}),u("div",{class:"sc-day-nav",children:[u("button",{type:"button",class:"icon-btn","aria-label":"วันก่อนหน้า",disabled:s.day<=1,onClick:()=>r(s.day-1),children:u(Y,{name:"left",size:16})}),u("span",{class:"lbl",children:"เลื่อนดูวันอื่น"}),u("button",{type:"button",class:"icon-btn","aria-label":"วันถัดไป",disabled:s.day>=l,onClick:()=>r(s.day+1),children:u(Y,{name:"right",size:16})})]}),s.items.length===0?u("p",{class:"empty",children:[u(Y,{name:"check",size:16,class:"rcv"}),"ไม่มีรายจ่ายในวันนี้"]}):u("ul",{class:"plain",children:s.items.map((d,f)=>u("li",{class:"row",children:[u(gg,{desc:d.desc,name:dg(d.icon),size:36,iconSize:18}),u("div",{class:"grow",children:[u("div",{class:"t",children:d.desc||"ไม่ระบุ"}),u("div",{class:"s",children:d.kind==="group"?"ส่วนของฉันในกลุ่ม":"ส่วนตัว"})]}),u("span",{class:"num pay",children:nI(d.satang)})]},f))})]})}function oI({year:n,series:e,since:t,nowMonth:r,onPick:s}){const i=Object.fromEntries((e||[]).map(l=>[l.month,l])),o=Array.from({length:12},(l,d)=>{const f=`${n}-${String(d+1).padStart(2,"0")}`,g=f>=t&&f<=r,m=g&&i[f]||{};return{key:f,label:ui[d],inRange:g,sat:m.spentSat||0,inc:m.incomeSat||0}}),c=o.reduce((l,d)=>Math.max(l,d.sat),0);return u("div",{class:"sc-year",children:o.map(l=>{const d=l.key===r?"cur":"";if(l.inRange&&l.inc>0){const f=l.inc-l.sat,g=Math.round(l.sat/l.inc*100),m=`${f<0?"เกิน":"เหลือ"} ${pc(Math.abs(f)/100)}`;return u("button",{type:"button",class:`sc-mon ${d} ${f<0?"over":""}`,onClick:()=>s(l.key),"aria-label":`${dc(l.key)} รายรับ ${ee(l.inc/100)} ใช้ไป ${ee(l.sat/100)} ${m}`,children:[u("small",{children:l.label}),u("b",{class:"num",children:m}),u("span",{class:"sc-bar","aria-hidden":"true",children:u("span",{style:{width:`${Math.min(100,g)}%`}})}),u("small",{class:"num pct",children:["ใช้ ",g,"%"]})]},l.key)}return u("button",{type:"button",class:`sc-mon ${d}`,disabled:!l.inRange,onClick:()=>s(l.key),"aria-label":`${dc(l.key)} ใช้ไป ${l.inRange?ee(l.sat/100):"ไม่มีข้อมูล"}`,children:[u("small",{children:l.label}),u("b",{class:"num",children:l.inRange?pc(l.sat/100):"-"}),u("i",{style:{width:`${l.inRange&&c>0?Math.max(4,Math.round(l.sat/c*100)):0}%`}})]},l.key)})})}function aI({model:n,month:e,onMonth:t,since:r,nowMonth:s,series:i,onNeedYear:o=()=>{}}){const[c,l]=se("month"),[d,f]=se(1);Ee(()=>{c==="year"&&o()},[c]);const g=n.calendarDays||[],m=Number(e.slice(0,4)),v=g.reduce((w,k)=>k.satang>(w?w.satang:0)?k:w,null),R=w=>{const k=lt(e,w);k>=r&&k<=s&&t(k)},D=w=>{const k=e.slice(5,7);let _=`${m+w}-${k}`;_<r?_=r:_>s&&(_=s),t(_)},A=r<`${m}-01`,x=`${m+1}-01`<=s,N=(i||[]).filter(w=>w.month.startsWith(String(m))).reduce((w,k)=>w+k.spentSat,0),B=(i||[]).filter(w=>w.month.startsWith(String(m))&&w.incomeSat>0),G=B.reduce((w,k)=>w+k.incomeSat,0),te=G-B.reduce((w,k)=>w+k.spentSat,0),H=(i||[]).some(w=>w.month.startsWith(String(m))&&w.spentSat>0&&!(w.incomeSat>0)),S=(i||[]).filter(w=>w.month.startsWith(String(m))&&w.month>=r&&w.month<=s).length;function E(w){f(w),l("day")}function b(w){t(w),l("month")}function I(w){if(w==="day"&&c!=="day"){const k=g.find(_=>_.today);f(k?k.day:v?v.day:1)}l(w)}return u("section",{class:"card sc","aria-label":"ปฏิทินรายจ่าย",children:[u(Tm,{icon:"calendar",title:"ใช้ไปเท่าไร",note:"รวมรายจ่ายส่วนตัวและส่วนของฉันในกลุ่ม"}),u("div",{class:"seg sc-seg",role:"group","aria-label":"ดูเป็น",children:[["day","วัน"],["month","เดือน"],["year","ปี"]].map(([w,k])=>u("button",{type:"button",class:c===w?"on":"","aria-pressed":c===w,onClick:()=>I(w),children:k},w))}),c==="year"?u(K,{children:[u("div",{class:"sc-nav",children:[u("button",{type:"button",class:"icon-btn","aria-label":"ปีก่อนหน้า",disabled:!A,onClick:()=>D(-1),children:u(Y,{name:"left",size:16})}),u("b",{class:"num",children:["ปี ",m+543]}),u("button",{type:"button",class:"icon-btn","aria-label":"ปีถัดไป",disabled:!x,onClick:()=>D(1),children:u(Y,{name:"right",size:16})})]}),i?u(K,{children:[G>0?u(K,{children:[u("div",{class:"sc-sum three",children:[u("div",{children:[u("span",{class:"lbl",children:"รายรับทั้งปี"}),u("b",{class:"num",children:ee(G/100)})]}),u("div",{children:[u("span",{class:"lbl",children:"ใช้ไปทั้งปี"}),u("b",{class:"num",children:ee(N/100)})]}),u("div",{class:"keep",children:[u("span",{class:"lbl",children:te>=0?"เหลือเก็บ":"ใช้เกิน"}),u("b",{class:"num",children:ee(Math.abs(te)/100)})]})]}),u("p",{class:"lbl sc-hint",children:["แถบ = ใช้ไปกี่ % ของรายรับเดือนนั้น เต็มแถบ = ใช้หมด",H&&u(K,{children:[" · ",te>=0?"เหลือเก็บ":"ใช้เกิน","นับเฉพาะ ",B.length," เดือนที่กรอกรายรับ"]})]})]}):u("div",{class:"sc-sum",children:[u("div",{children:[u("span",{class:"lbl",children:"ใช้ไปทั้งปี"}),u("b",{class:"num pay",children:ee(N/100)})]}),u("div",{children:[u("span",{class:"lbl",children:"เฉลี่ยต่อเดือน"}),u("b",{class:"num",children:ee(S>0?N/100/S:0)})]})]}),u(oI,{year:m,series:i,since:r,nowMonth:s,onPick:b})]}):u("p",{class:"empty","aria-busy":"true",children:"กำลังโหลดข้อมูลทั้งปี"})]}):u(K,{children:[u("div",{class:"sc-nav",children:[u("button",{type:"button",class:"icon-btn","aria-label":"เดือนก่อนหน้า",disabled:e<=r,onClick:()=>R(-1),children:u(Y,{name:"left",size:16})}),u("b",{class:"num",children:Il(e)}),u("button",{type:"button",class:"icon-btn","aria-label":"เดือนถัดไป",disabled:e>=s,onClick:()=>R(1),children:u(Y,{name:"right",size:16})})]}),c==="month"?u(K,{children:[u("div",{class:"sc-sum",children:[u("div",{children:[u("span",{class:"lbl",children:"ใช้ไปทั้งเดือน"}),u("b",{class:"num pay",children:ee(n.spentSat/100)})]}),u("div",{children:[u("span",{class:"lbl",children:"เฉลี่ยต่อวัน"}),u("b",{class:"num",children:ee(n.average)})]})]}),u(sI,{month:e,days:g,onPick:E}),v?u("p",{class:"lbl sc-foot",children:["ใช้มากสุดวันที่ ",v.day," (",ee(v.satang/100),") แตะวันเพื่อดูรายการ"]}):u("p",{class:"lbl sc-foot",children:"ยังไม่มีรายจ่ายในเดือนนี้"})]}):u(iI,{month:e,days:g,day:d,onDay:f})]})]})}function cI({model:n,series:e,month:t,onMonth:r,onAddIncome:s,onIncome:i=null,profiles:o=[],today:c="",nowMonth:l="",since:d="",onNeedYear:f,bm:g=null,onBudget:m=null,bills:v=null,me:R="",onBills:D=()=>{},onCard:A=null,insight:x=null,onInsight:N=()=>{}}){const B=l||t;return u("div",{class:"home-grid",children:[u("div",{class:"col",children:[u(YT,{m:n,onAddIncome:s,onIncome:i,today:c,bm:g,onBudget:m}),u(XT,{m:n,profiles:o,month:t,nowMonth:B}),t===B&&u(ZT,{sched:v,me:R,onOpen:D,onCard:A,pictures:Object.fromEntries((o||[]).map(G=>[G.name,G.pictureUrl]))}),u(tI,{cats:n.categories,bm:g,onBudget:m,insight:x,onInsight:N})]}),u("div",{class:"col",children:u(aI,{model:n,month:t,onMonth:r,since:d||lt(B,-11),nowMonth:B,series:e,onNeedYear:f})})]})}const id=()=>V(()=>import("./add-HKkBtYjR.js"),__vite__mapDeps([0,1,2,3])),od=()=>V(()=>import("./ClearPage-5JnX1kgV.js"),[]),ad=()=>V(()=>import("./ListPage-B-09Qwx1.js"),__vite__mapDeps([4,1])),cd=()=>V(()=>import("./MePage-By9vfouv.js"),__vite__mapDeps([5,6,7])),ld=()=>V(()=>import("./onboard-Cq3iVD1g.js"),[]),Oi=()=>V(()=>import("./plan-CpT6pajD.js"),[]),lI=()=>V(()=>import("./billcal-fIoF1D8B.js"),[]),ud=()=>V(()=>import("./cards-DCpYiMVP.js"),[]),uI=()=>V(()=>import("./insight-D7HaHCDl.js"),[]),Pt=cm();hm(Pt?um(Pt.name):null);function kr(){const n=new URLSearchParams(location.search).get("liff.state")||"";return(location.hash||(n.includes("#")?n.slice(n.indexOf("#")):"")).slice(1)}function Is(n){const e=/^(edit|split|choose)=([A-Za-z0-9_-]{1,100})$/.exec(String(n||""));return e?{kind:e[1],id:e[2]}:null}function Pr(n){const e=/^card=([A-Za-z0-9_-]{1,60})$/.exec(String(n||""));return e?e[1]:""}function Ji(n){const e=/^list=(d{4}-(0[1-9]|1[0-2]))$/.exec(String(n||""));return e?e[1]:""}const hd=nm().slice(0,7),dd=12,hI=["home","list","clear","me"],Li=n=>n==="bills"||n==="wallet"||Ji(n)?"list":hI.includes(n)?n:"home";function dI(){const[n,e]=se(Pt?{state:"ok",user:Pt}:{state:"loading"}),[t,r]=se(()=>{const T=kr();return Is(T)?"list":Pr(T)?"me":Li(T)}),[s,i]=se(()=>Is(kr())),[o,c]=se(null),[l,d]=se(null),f=je(()=>nm(),[]),g=f.slice(0,7),m=je(()=>lt(g,-11),[g]),[v,R]=se(()=>{const T=Ji(kr());return T&&T<=g&&T>=m?T:g}),D=T=>{const O=Ji(T);O&&O<=g&&O>=m&&R(O)},[A,x]=se(()=>Pt?Dw():null),[N,B]=se(()=>{const T=Pt?Pw(Pt.name,hd):null;return T?{[hd]:T}:{}}),[G,te]=se(!1),[H,S]=se(null),[E,b]=se(""),[I,w]=se(null),[k,_]=se(()=>Pt&&kr()==="add"?"menu":null),[le,ge]=se(""),[qe,Be]=se(0),[Je,Ot]=se(!1),[Et,$]=se(!1),[Z,oe]=se(!!Pt),[ae,dt]=se(null),[ft,ye]=se(null),[Ze,et]=se(!1),[Dt,qt]=se(!1),[qn,gr]=se(null),[ns,_r]=se(!1),[Ne,rs]=se(null),[pt,Rt]=se(()=>{const T=Pr(kr());return T?{kind:"detail",id:T}:null}),[Wt,yr]=se(()=>Hr()),[hi,ss]=se(()=>lm()),[kt,Ht]=se({}),[fe,ve]=se(null),mn=T=>{if(T.needLogin){Ot(!0);return}Pt&&!T.needLink&&T.memberId!==Pt.memberId&&(cc(),B({}),x(null),S(null)),T.needLink?e({state:"link",profile:T.profile,candidates:T.candidates,suggest:T.suggest||""}):!T.isAdmin&&(!T.realName||!Em(T.promptpay))?e({state:"onboard",user:T}):e(O=>O.state==="ok"&&JSON.stringify(O.user)===JSON.stringify(T)?O:{state:"ok",user:T}),T.needLink||Rw(T)},vr=(T,O)=>B(z=>({...z,[T]:{...z[T]||{},...O}})),De=n.state==="ok"?um(n.user.name,Wt,hi):null;hm(De);const Er=Wt!==null,gn=ro(De);Ee(()=>{gn.current!==De&&(gn.current=De,B(T=>Object.fromEntries(Object.entries(T).filter(([,O])=>O.wallet).map(([O,z])=>[O,{wallet:z.wallet}]))),Ht({}))},[De]),Ee(()=>{n.state==="ok"&&Ra([g],{nowMonth:g}).then(T=>{yr({hide:T.hide,super:T.super}),Ht(O=>({...O,...T.plans}))}).catch(T=>{T.expired||console.warn("clear-plan:",T.message),Hr()||yr({hide:!1,super:!1})})},[n.state,qe]),Ee(()=>{Iw().then(T=>{if(!T)return;mn(T);const O=kr();if(O==="add"){_("menu"),r("home");try{history.replaceState(null,"",location.pathname+"#home")}catch{}}else Is(O)?(i(Is(O)),r("list")):Pr(O)?(Rt({kind:"detail",id:Pr(O)}),r("me")):O&&(["home","list","bills","wallet","clear","me"].includes(O)||Ji(O))&&(D(O),r(Li(O)))}).catch(T=>{Pt?console.warn("signIn:",T.message):e({state:"error",message:T.message})})},[]),Ee(()=>{mw(()=>Ot(!0))},[]),Ee(()=>{const T=()=>{const O=location.hash.slice(1),z=Is(O);z?(i(z),r("list")):Pr(O)?(Rt({kind:"detail",id:Pr(O)}),r("me")):(D(O),r(Li(O)))};return addEventListener("hashchange",T),()=>removeEventListener("hashchange",T)},[]),Ee(()=>{n.state==="ok"&&Mw().then(x).catch(()=>te(!0))},[n.state,qe]),Ee(()=>{n.state!=="ok"||!["home","list","clear","me"].includes(t)||H||qh().then(S).catch(()=>te(!0))},[n.state,t,H]),Ee(()=>{n.state==="ok"&&Fw().then(dt).catch(T=>{T.expired||console.warn("loadPlan:",T.message),dt(O=>O||{budget:{total:0,cats:{}},months:{},goals:[]})})},[n.state,qe]),Ee(()=>{n.state!=="ok"||t!=="home"||nT().then(ye).catch(T=>console.warn("loadBillSchedule:",T&&T.message))},[n.state,t,qe]);const Wn=H&&n.state==="ok"?H.find(T=>T.id===n.user.memberId||(T.ids||[]).includes(n.user.memberId))||H.find(T=>T.name===n.user.name):null,is=!!(Wn&&Wn.cardAlerts),os=!!(Wn&&Wn.receiptScan);Ee(()=>{if(!(n.state!=="ok"||!H||!["home","me","list"].includes(t))){if(!is){rs({enabled:!1,cards:[]});return}zh().then(rs).catch(T=>{T.expired||console.warn("loadCards:",T&&T.message)})}},[n.state,t,qe,is,!!H]),Ee(()=>{if(!(n.state!=="ok"||!Er))return Nw(g,T=>{T.error?te(!0):vr(g,T)})},[n.state,g,Er,De]);const _n=je(()=>[...new Set([...Et?nd(g,dd):[],v,lt(v,-1)])].filter(T=>T!==g),[g,v,Et]);Ee(()=>{if(n.state!=="ok")return;const T=[g,..._n.filter(O=>!(N[O]&&N[O].wallet))];Lw(T,g).then(O=>Object.entries(O).forEach(([z,Qn])=>vr(z,{wallet:Qn}))).catch(O=>{O.expired||ge(O.message)})},[n.state,g,qe,_n.filter(T=>!(N[T]&&N[T].wallet)).join("|")]),Ee(()=>{n.state!=="ok"||!Er||_n.forEach(T=>{N[T]&&N[T].transactions||Vw(T).then(O=>vr(T,{transactions:O.transactions,settlements:O.settlements})).catch(()=>te(!0))})},[n.state,Er,De,_n,_n.filter(T=>!(N[T]&&N[T].transactions)).join("|")]);const bt=N[g];Ee(()=>{if(n.state!=="ok"||!De)return;const T=[...new Set([g,v])].filter(O=>!kt[O]);T.length&&Ra(T,{nowMonth:g}).then(O=>Ht(z=>({...z,...O.plans}))).catch(O=>{O.expired||ge(O.message)})},[n.state,De,v,g,!!kt[v],!!kt[g]]);const Gt=bt&&bt.transactions&&bt.settlements?bt.transactions.map(T=>T.id+":"+T.amount).sort().join(",")+"|"+bt.settlements.map(T=>T.id+":"+T.status).sort().join(","):"",Hn=ro("");Ee(()=>{if(!De||!Gt)return;if(!Hn.current){Hn.current=Gt;return}if(Hn.current===Gt)return;Hn.current=Gt;const T=setTimeout(()=>{Ra([g],{nowMonth:g,force:!0}).then(O=>Ht(z=>({...z,...O.plans}))).catch(()=>{})},1200);return()=>clearTimeout(T)},[De,Gt]);const br=T=>De?kt[T]||[]:null,yn=!!(Wt&&Wt.super),as=yn?"":g+"-01";Ee(()=>{n.state==="ok"&&bt&&bt.transactions&&bt.settlements&&bt.wallet&&Cw(n.user.name,g,bt)},[bt]),Ee(()=>{if(n.state!=="ok")return;const O=(window.requestIdleCallback||(z=>setTimeout(z,1500)))(()=>{[ad,od,cd,id].forEach(z=>z().catch(()=>{}))});return()=>{window.cancelIdleCallback?window.cancelIdleCallback(O):clearTimeout(O)}},[n.state]),Ee(()=>{if(le){const T=setTimeout(()=>ge(""),3200);return()=>clearTimeout(T)}},[le]);const vn=T=>N[T]&&N[T].transactions&&N[T].settlements&&N[T].wallet,wt=n.state==="ok"&&A&&vn(g)&&vn(v);Ee(()=>{wt&&oe(!0)},[wt]),Ee(()=>{if(Z)return;const T=setTimeout(()=>oe(!0),12e3);return()=>clearTimeout(T)},[Z]);const cs=wt&&_n.every(vn),Q=je(()=>{if(!wt)return null;const T=Object.values(N);return{transactions:T.flatMap(O=>O.transactions||[]),settlements:T.flatMap(O=>O.settlements||[]),wallet:T.flatMap(O=>O.wallet||[])}},[wt,N]),ls=je(()=>Q&&A?VT({me:n.user.name,members:A,transactions:Q.transactions}):[],[Q,n,A]),Tt=je(()=>Q?ed({name:n.user.name,month:v,today:f,members:A,transactions:Q.transactions,settlements:Q.settlements,walletItems:Q.wallet,planLines:br(v)}):null,[Q,n,A,v,f,De,kt]),di=je(()=>Q&&Et&&cs?kT({name:n.user.name,months:nd(g,dd),transactions:Q.transactions,settlements:Q.settlements,walletItems:Q.wallet}):null,[Q,Et,cs,n,g]),$e=je(()=>Q&&(!De||kt[v])?PT({name:n.user.name,month:v,members:A,transactions:Q.transactions,settlements:Q.settlements,planLines:br(v)}):null,[Q,n,A,v,De,kt]),En=je(()=>Q?CT({name:n.user.name,month:v,walletItems:Q.wallet,transactions:Q.transactions,settlements:Q.settlements}):null,[Q,n,v]),Kt=je(()=>Q?v===g?Tt:ed({name:n.user.name,month:g,today:f,members:A,transactions:Q.transactions,settlements:Q.settlements,walletItems:Q.wallet,planLines:br(g)}):null,[Q,Tt,v,g,De,kt]),Qt=je(()=>ae&&Tt?td(ae,Tt,f):null,[ae,Tt,f]),fi=!!vn(lt(v,-1)),us=je(()=>Q?OT({name:n.user.name,month:v,today:f,transactions:Q.transactions,walletItems:Q.wallet,prevReady:fi,bm:Qt}):null,[Q,n,v,f,fi,Qt]),Yt=je(()=>Q&&Dt?RT({walletItems:Q.wallet,month:v,today:f}):null,[Q,Dt,v,f]),It=je(()=>ae&&Kt?td(ae,Kt,f):null,[ae,Kt,f]),sa=je(()=>ft&&n.state==="ok"?bT({me:n.user.name,month:g,today:f,group:ft.group,personal:ft.personal,cards:Ne&&Ne.enabled?Ne.cards:[]}):null,[ft,n,g,f,Ne]),bn=(T,O)=>T.then(()=>zh({force:!0})).then(z=>(rs(z),O&&ge(O),z)),wr=pt&&pt.kind==="detail"&&Ne?Ne.cards.find(T=>T.id===pt.id):null;Ee(()=>{if(pt&&pt.kind==="detail"&&Ne&&!wr&&(Rt(null),ge(Ne.enabled?"ไม่พบบัตรนี้ (อาจถูกลบไปแล้ว)":"ผู้ดูแลยังไม่ได้เปิดเตือนบัตรเครดิตให้คุณ")),pt&&pt.kind==="detail"&&Ne)try{history.replaceState(null,"",location.pathname+"#me")}catch{}},[pt,Ne]);const Tr=Ne&&Ne.enabled?Ne.cards:[],Gn=je(()=>Object.fromEntries((H||[]).map(T=>[T.name,T.pictureUrl])),[H]),ct=(T,O)=>T.then(z=>(dt(z),O&&ge(O),z)),hs=je(()=>Q?DT({name:n.user.name,month:v,transactions:Q.transactions,search:E}):null,[Q,n,v,E]),Lt=(T=v)=>{Tl(T),Ht(O=>{if(!O[T])return O;const z={...O};return delete z[T],z}),T===g?Be(O=>O+1):B(O=>{const z={...O};return delete z[T],z})},Kn=T=>{w({amount:T.amount,desc:T.desc,date:T.date,icon:T.icon,convertId:T.id,month:String(T.date).slice(0,7)}),_("bill")};Ee(()=>{if(!s||!Q)return;let T=!0;const O=Q.wallet.find(z=>z.id===s.id);return(O?Promise.resolve(O):eT(s.id)).then(z=>{if(T){if(!z){ge("ไม่พบรายการนี้ (อาจถูกลบหรือเปลี่ยนเป็นบิลหารแล้ว)");return}s.kind==="split"&&z.type!=="income"?Kn(z):s.kind==="choose"&&z.type!=="income"?d(z):(r("list"),c({...z}))}}).catch(z=>{T&&!z.expired&&ge(z.message)}).finally(()=>{if(T){i(null);try{history.replaceState(null,"",location.pathname+"#list")}catch{}}}),()=>{T=!1}},[s,!!Q]);const Ir=()=>{cc(),B({}),Ht({}),x(null),te(!1),Be(T=>T+1)},pi=T=>{kw(T),ss(T)},mi=T=>yr(O=>({...O||{},hide:T}));if(n.state==="loading")return u("div",{class:"center",children:u(bs,{label:"กำลังเข้าสู่ระบบ"})});if(n.state==="error")return u("div",{class:"center",children:[u(bs,{}),u("p",{role:"alert",children:n.message}),u("button",{type:"button",class:"btn",onClick:()=>location.reload(),children:"ลองใหม่"})]});if(n.state==="link")return u(Ge,{load:ld,name:"LinkPage",profile:n.profile,candidates:n.candidates,suggest:n.suggest,onDone:mn,fallback:u("div",{class:"center",children:u(bs,{})})});if(n.state==="onboard")return u(Ge,{load:ld,name:"OnboardPage",user:n.user,onDone:mn,fallback:u("div",{class:"center",children:u(bs,{})})});if(!Z&&!G)return u("div",{class:"center",children:u(bs,{label:"กำลังโหลดข้อมูล"})});const ia=T=>{location.hash=T,r(T),window.scrollTo(0,0)},Mt=Li(t),ds=Mt!=="me";let xt;return ds&&G?xt=u(qT,{onRetry:Ir}):Mt==="home"?xt=Tt?u(cI,{model:Tt,series:di,month:v,onMonth:R,onAddIncome:()=>_("income"),onIncome:()=>qt(!0),profiles:H||[],today:f,nowMonth:g,since:m,onNeedYear:()=>$(!0),bm:Qt,onBudget:ae?()=>ve({kind:"budget"}):null,bills:sa,me:n.user.name,onBills:()=>et(!0),onCard:T=>Rt({kind:"detail",id:T}),insight:us,onInsight:()=>_r(!0)}):u(Jn,{blocks:5}):Mt==="list"?xt=hs&&En?u(Ge,{load:ad,name:"ListPage",fallback:u(Jn,{blocks:3}),pictures:Object.fromEntries((H||[]).map(T=>[T.name,T.pictureUrl])),bills:hs,wallet:En,month:v,today:f,search:E,onSearch:b,me:n.user.name,isAdmin:n.user.isAdmin,isSuper:yn,openFrom:g+"-01",privateMode:!!De,cards:Tr,version:qe,openEdit:o,onSplit:Kn,members:A||[],onChanged:()=>Lt(),onError:ge,onInfo:ge}):u(Jn,{blocks:3}):Mt==="clear"?xt=$e&&H?u(Ge,{load:od,name:"ClearPage",fallback:u(Jn,{blocks:2}),model:$e,profiles:H,month:v,back:En?{receivedSat:En.receivedBackSat,paidSat:En.paidBackSat}:null,onChanged:()=>Lt(),isAdmin:n.user.isAdmin,privateMode:!!De,adminName:n.user.name,onError:ge,onInfo:ge}):u(Jn,{blocks:2}):xt=H?u(Ge,{load:cd,name:"MePage",fallback:u(Jn,{blocks:2}),auth:n,profiles:H,onSaved:()=>S(null),onRefresh:Ir,onMembers:()=>{qh().then(S).catch(()=>S(null)),Be(T=>T+1)},onToast:ge,transactions:Q?Q.transactions:[],onDataChanged:T=>Lt(T),bm:It,onBudget:()=>ve({kind:"budget"}),onGoalAdd:()=>ve({kind:"goal"}),onGoalMove:(T,O)=>ve({kind:"move",goal:T,dir:O}),onGoalEdit:T=>ve({kind:"goal",goal:T}),onGoalShared:T=>ve({kind:"shared",goal:T}),cards:Ne,privacy:Wt,seeAll:hi,onSeeAll:pi,onPrivacy:mi,onCardAdd:()=>Rt({kind:"add"}),onCardOpen:T=>Rt({kind:"detail",id:T.id})}):u(Jn,{blocks:2}),u(K,{children:[Je&&u("div",{class:"login-banner",role:"alert",children:[u("span",{children:["เซสชัน LINE หมดอายุ ยังดูข้อมูลที่จำไว้ได้ แต่ข้อมูลกระเป๋าและการบันทึกต้องเข้าสู่ระบบใหม่",$h()&&u("small",{class:"diag",children:$h()})]}),u("button",{type:"button",class:"btn sm",onClick:gw,children:"เข้าสู่ระบบใหม่"})]}),u(WT,{tab:Mt,onTab:ia,userName:n.user.name,userPicture:n.user.pictureUrl,onAdd:()=>_("menu"),tools:ds&&u(FT,{month:v,onChange:R,min:m,max:g}),children:u(xT,{page:Mt,children:xt})}),k&&u(Ge,{load:id,name:"AddSheet",initial:k==="income"?"income":k==="bill"?"bill":null,prefill:I,convertWallet:Wh,today:f,members:A||[],me:n.user.name,suggested:ls,save:Zw,saveBill:Hh,openFrom:as,cards:Tr,canScan:os,readReceipt:Jw,onClose:()=>{_(null),w(null)},onSaved:(T,O=[])=>{ge(T),O.forEach(z=>Lt(z)),Be(z=>z+1)}}),l&&u(Ge,{load:()=>V(()=>import("./editbill-D1U3C6zq.js"),__vite__mapDeps([8,3,1])),name:"ChooseSheet",item:l,members:A||[],me:n.user.name,suggested:ls,today:f,saveBill:Hh,removeWallet:Wh,onClose:()=>d(null),onConfirmed:()=>Lt(String(l.date).slice(0,7)),onDone:(T,O=[])=>{ge(T),O.forEach(z=>Lt(z)),Be(z=>z+1)},onMoreSplit:T=>{d(null),Kn(T)}}),pt&&(pt.kind==="add"||pt.kind==="edit")&&u(Ge,{load:ud,name:"CardEditSheet",card:pt.card||null,onClose:()=>Rt(null),onSave:T=>bn(Kw(T),T.id?"แก้บัตรแล้ว":"เพิ่มบัตรแล้ว"),onDelete:T=>bn(Qw(T),"ลบบัตรแล้ว")}),wr&&u(Ge,{load:ud,name:"CardDetailSheet",card:wr,onClose:()=>Rt(null),onEdit:T=>Rt({kind:"edit",card:T}),onPaid:(T,O,z)=>bn(Yw(T,O,z),O?"จ่ายแล้ว ไม่เตือนรอบนี้อีก":"ยกเลิก จ่ายแล้ว").catch(Qn=>ge(Qn.message))}),Yt&&u(Ge,{load:()=>V(()=>import("./income-D-BxDrK7.js"),[]),name:"IncomeSheet",inc:Yt,suggestSat:v===g&&It&&ae?It.suggestSat:null,savingSat:It?It.saving.planSat:0,budgetSat:It?It.status.budgetSat:0,onUseBudget:T=>{const O=ae.budget&&Number(ae.budget.total)>0,z=ae.months&&ae.months[g]||ae.budget||{};ct(jh(O?{scope:"month",month:g,total:T,cats:z.cats||{}}:{scope:"default",total:T,cats:z.cats||{}}),O?"ตั้งงบเดือนนี้แล้ว":"ตั้งงบแล้ว ใช้ทุกเดือน แก้ได้ที่ชิป งบ").catch(Qn=>ge(Qn.message))},onSaveGoal:ae?()=>{const T=It&&It.goals.find(O=>!O.shared&&!O.s.done);qt(!1),ve(T?{kind:"move",goal:T,dir:"in"}:{kind:"goal"})}:null,onEdit:T=>gr(T),onAdd:()=>{qt(!1),_("income")},onClose:()=>qt(!1)}),qn&&u(Ge,{load:()=>V(()=>import("./editbill-D1U3C6zq.js"),__vite__mapDeps([8,3,1])),name:"EditWalletSheet",item:qn,onClose:()=>gr(null),onSaved:()=>Lt(String(qn.date).slice(0,7))}),ns&&us&&u(Ge,{load:uI,name:"InsightSheet",ins:us,month:v,onMonth:R,since:m,nowMonth:g,onClose:()=>_r(!1)}),Ze&&ft&&u(Ge,{load:lI,name:"BillCalendarSheet",data:{...ft,cards:Ne&&Ne.enabled?Ne.cards:[]},pictures:Object.fromEntries((H||[]).map(T=>[T.name,T.pictureUrl])),me:n.user.name,today:f,onClose:()=>et(!1)}),fe&&fe.kind==="budget"&&u(Ge,{load:Oi,name:"BudgetSheet",plan:ae,nowMonth:g,suggestSat:It?It.suggestSat:0,onClose:()=>ve(null),onSave:T=>ct(jh(T),T.clear?"กลับไปใช้งบปกติแล้ว":"บันทึกงบแล้ว")}),fe&&fe.kind==="move"&&u(Ge,{load:Oi,name:"GoalMoveSheet",goal:fe.goal,dir:fe.dir,month:g,onClose:()=>ve(null),onMove:(T,O,z)=>ct((fe.goal.shared?zw:Bw)(T,O,z),z==="out"?"ถอนออกจากเป้าแล้ว":"เก็บเข้าเป้าแล้ว")}),fe&&fe.kind==="goal"&&u(Ge,{load:Oi,name:"GoalEditSheet",goal:fe.goal||null,nowMonth:g,members:A||[],me:n.user.name,pictures:Gn,onClose:()=>ve(null),onSave:T=>ct(T.shared?jw(T):Uw(T),T.id?"แก้เป้าแล้ว":T.shared?"สร้างเป้าแล้ว เพื่อนจะเห็นในแท็บ ฉัน":"เพิ่มเป้าแล้ว"),onDelete:T=>ct(fe.goal&&fe.goal.shared?qw(T):$w(T),"ลบเป้าแล้ว")}),fe&&fe.kind==="shared"&&u(Ge,{load:Oi,name:"SharedGoalSheet",goal:fe.goal,month:g,me:n.user.name,pictures:Gn,onClose:()=>ve(null),onEdit:T=>ve({kind:"goal",goal:T}),onLeave:T=>ct(Ww(T),"ออกจากเป้าแล้ว")}),le&&u("div",{class:"toast",role:"status",children:le})]})}Zm(u(dI,{}),document.getElementById("app"));export{HI as $,Sl as A,nA as B,EI as C,lA as D,zt as E,dg as F,sT as G,BT as H,Y as I,Wh as J,WI as K,Ge as L,RI as M,qI as N,tT as O,$T as P,xw as Q,MI as R,Im as S,je as T,wI as U,hA as V,ZI as W,$I as X,KI as Y,BI as Z,V as _,gg as a,PI as a0,CI as a1,kI as a2,bu as a3,gI as a4,lt as a5,kd as a6,QI as a7,YI as a8,uc as a9,zI as aA,NI as aB,AI as aC,LI as aD,OI as aE,II as aF,TI as aG,_I as aH,yI as aI,hT as aa,fc as ab,bT as ac,Il as ad,IT as ae,ka as af,wT as ag,FT as ah,sA as ai,gm as aj,vI as ak,rT as al,VI as am,oA as an,DI as ao,bI as ap,iA as aq,Ks as ar,XI as as,JI as at,mT as au,hc as av,mm as aw,ie as ax,ro as ay,cA as az,og as b,ee as c,se as d,Al as e,K as f,aA as g,rA as h,ET as i,wm as j,nm as k,Tm as l,dc as m,uA as n,UI as o,nd as p,FI as q,jI as r,xI as s,tA as t,u,Em as v,eA as w,GI as x,Ee as y,SI as z};
