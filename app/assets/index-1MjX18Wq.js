const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/add-Dp_fLWCv.js","assets/payfrom-DDuk2shB.js","assets/itemsplit-BcGkAruW.js","assets/income-DAk8d_9l.js","assets/ListPage-DdONtv6W.js","assets/MePage-DSNeGKKm.js","assets/plan-FEar4XN4.js","assets/cards-BAh2i29b.js","assets/editbill-CTgGE0d5.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=t(s);fetch(s.href,i)}})();const Km="modulepreload",Qm=function(n){return"/app/"+n},iu={},N=function(e,t,r){let s=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),c=a?.nonce||a?.getAttribute("nonce");s=Promise.allSettled(t.map(l=>{if(l=Qm(l),l in iu)return;iu[l]=!0;const d=l.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${f}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":Km,d||(g.as="script"),g.crossOrigin="",g.href=l,c&&g.setAttribute("nonce",c),document.head.appendChild(g),d)return new Promise((m,b)=>{g.addEventListener("load",m),g.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(a){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=a,window.dispatchEvent(c),!c.defaultPrevented)throw a}return s.then(a=>{for(const c of a||[])c.status==="rejected"&&i(c.reason);return e().catch(i)})};var xo,we,pd,Vn,ou,md,gd,wa,Ki,Ls,_d,Tc,Ba,$a,uo={},ho=[],Ym=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,Fo=Array.isArray;function on(n,e){for(var t in e)n[t]=e[t];return n}function Ic(n){n&&n.parentNode&&n.parentNode.removeChild(n)}function Xm(n,e,t){var r,s,i,a={};for(i in e)i=="key"?r=e[i]:i=="ref"?s=e[i]:a[i]=e[i];if(arguments.length>2&&(a.children=arguments.length>3?xo.call(arguments,2):t),typeof n=="function"&&n.defaultProps!=null)for(i in n.defaultProps)a[i]===void 0&&(a[i]=n.defaultProps[i]);return Qi(n,a,r,s,null)}function Qi(n,e,t,r,s){var i={type:n,props:e,key:t,ref:r,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:s??++pd,__i:-1,__u:0};return s==null&&we.vnode!=null&&we.vnode(i),i}function K(n){return n.children}function Yi(n,e){this.props=n,this.context=e}function Er(n,e){if(e==null)return n.__?Er(n.__,n.__i+1):null;for(var t;e<n.__k.length;e++)if((t=n.__k[e])!=null&&t.__e!=null)return t.__e;return typeof n.type=="function"?Er(n):null}function Jm(n){if(n.__P&&n.__d){var e=n.__v,t=e.__e,r=[],s=[],i=on({},e);i.__v=e.__v+1,we.vnode&&we.vnode(i),Ac(n.__P,i,e,n.__n,n.__P.namespaceURI,32&e.__u?[t]:null,r,t??Er(e),!!(32&e.__u),s),i.__v=e.__v,i.__.__k[i.__i]=i,wd(r,i,s),e.__e=e.__=null,i.__e!=t&&yd(i)}}function yd(n){if((n=n.__)!=null&&n.__c!=null)return n.__e=n.__c.base=null,n.__k.some(function(e){if(e!=null&&e.__e!=null)return n.__e=n.__c.base=e.__e}),yd(n)}function au(n){(!n.__d&&(n.__d=!0)&&Vn.push(n)&&!fo.__r++||ou!=we.debounceRendering)&&((ou=we.debounceRendering)||md)(fo)}function fo(){try{for(var n,e=1;Vn.length;)Vn.length>e&&Vn.sort(gd),n=Vn.shift(),e=Vn.length,Jm(n)}finally{Vn.length=fo.__r=0}}function vd(n,e,t,r,s,i,a,c,l,d,f){var g,m,b,k,M,A,x=r&&r.__k||ho,O=e.length;for(l=Zm(t,e,x,l,O),g=0;g<O;g++)(b=t.__k[g])!=null&&(m=b.__i!=-1&&x[b.__i]||uo,b.__i=g,A=Ac(n,b,m,s,i,a,c,l,d,f),k=b.__e,b.ref&&m.ref!=b.ref&&(m.ref&&Sc(m.ref,null,b),f.push(b.ref,b.__c||k,b)),M==null&&k!=null&&(M=k),4&b.__u?(l=Ed(b,l,n),m.__e&&(m.__e=null)):typeof b.type=="function"&&A!==void 0?l=A:k&&(l=k.nextSibling),b.__u&=-7);return t.__e=M,l}function Zm(n,e,t,r,s){var i,a,c,l,d,f=t.length,g=f,m=0;for(n.__k=new Array(s),i=0;i<s;i++)(a=e[i])!=null&&typeof a!="boolean"&&typeof a!="function"?(typeof a=="string"||typeof a=="number"||typeof a=="bigint"||a.constructor==String?a=n.__k[i]=Qi(null,a,null,null,null):Fo(a)?a=n.__k[i]=Qi(K,{children:a},null,null,null):a.constructor===void 0&&a.__b>0?a=n.__k[i]=Qi(a.type,a.props,a.key,a.ref?a.ref:null,a.__v):n.__k[i]=a,l=i+m,a.__=n,a.__b=n.__b+1,c=null,(d=a.__i=eg(a,t,l,g))!=-1&&(g--,(c=t[d])&&(c.__u|=2)),c==null||c.__v==null?(d==-1&&(s>f?m--:s<f&&m++),typeof a.type!="function"&&(a.__u|=4)):d!=l&&(d==l-1?m--:d==l+1?m++:(d>l?m--:m++,a.__u|=4))):n.__k[i]=null;if(g)for(i=0;i<f;i++)(c=t[i])!=null&&!(2&c.__u)&&(c.__e==r&&(r=Er(c)),Id(c,c));return r}function Ed(n,e,t){var r,s;if(typeof n.type=="function"){for(r=n.__k,s=0;r&&s<r.length;s++)r[s]&&(r[s].__=n,e=Ed(r[s],e,t));return e}n.__e!=e&&(e&&n.type&&!e.parentNode&&(e=Er(n)),e=t.insertBefore(n.__e,e||null));do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function eg(n,e,t,r){var s,i,a,c=n.key,l=n.type,d=e[t],f=d!=null&&(2&d.__u)==0;if(d===null&&c==null||f&&c==d.key&&l==d.type)return t;if(r>(f?1:0)){for(s=t-1,i=t+1;s>=0||i<e.length;)if((d=e[a=s>=0?s--:i++])!=null&&!(2&d.__u)&&c==d.key&&l==d.type)return a}return-1}function cu(n,e,t){e[0]=="-"?n.setProperty(e,t??""):n[e]=t==null?"":typeof t!="number"||Ym.test(e)?t:t+"px"}function xi(n,e,t,r,s){var i,a;e:if(e=="style")if(typeof t=="string")n.style.cssText=t;else{if(typeof r=="string"&&(n.style.cssText=r=""),r)for(e in r)t&&e in t||cu(n.style,e,"");if(t)for(e in t)r&&t[e]==r[e]||cu(n.style,e,t[e])}else if(e[0]=="o"&&e[1]=="n")i=e!=(e=e.replace(_d,"$1")),a=e.toLowerCase(),e=a in n||e=="onFocusOut"||e=="onFocusIn"?a.slice(2):e.slice(2),n.l||(n.l={}),n.l[e+i]=t,t?r?t[Ls]=r[Ls]:(t[Ls]=Tc,n.addEventListener(e,i?$a:Ba,i)):n.removeEventListener(e,i?$a:Ba,i);else{if(s=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in n)try{n[e]=t??"";break e}catch{}typeof t=="function"||(t==null||t===!1&&e[4]!="-"?n.removeAttribute(e):n.setAttribute(e,e=="popover"&&t==1?"":t))}}function lu(n){return function(e){if(this.l){var t=this.l[e.type+n];if(e[Ki]==null)e[Ki]=Tc++;else if(e[Ki]<t[Ls])return;return t(we.event?we.event(e):e)}}}function Ac(n,e,t,r,s,i,a,c,l,d){var f,g,m,b,k,M,A,x,O,$,W,Y,G,S,E,w,I=e.type;if(e.constructor!==void 0)return null;128&t.__u&&(l=!!(32&t.__u),i=[c=e.__e=t.__e]),(f=we.__b)&&f(e);e:if(typeof I=="function"){g=a.length;try{if(O=e.props,$=I.prototype&&I.prototype.render,W=(f=I.contextType)&&r[f.__c],Y=f?W?W.props.value:f.__:r,t.__c?x=(m=e.__c=t.__c).__=m.__E:($?e.__c=m=new I(O,Y):(e.__c=m=new Yi(O,Y),m.constructor=I,m.render=ng),W&&W.sub(m),m.state||(m.state={}),m.__n=r,b=m.__d=!0,m.__h=[],m._sb=[]),$&&m.__s==null&&(m.__s=m.state),$&&I.getDerivedStateFromProps!=null&&(m.__s==m.state&&(m.__s=on({},m.__s)),on(m.__s,I.getDerivedStateFromProps(O,m.__s))),k=m.props,M=m.state,m.__v=e,b)$&&I.getDerivedStateFromProps==null&&m.componentWillMount!=null&&m.componentWillMount(),$&&m.componentDidMount!=null&&m.__h.push(m.componentDidMount);else{if($&&I.getDerivedStateFromProps==null&&O!==k&&m.componentWillReceiveProps!=null&&m.componentWillReceiveProps(O,Y),e.__v==t.__v||!m.__e&&m.shouldComponentUpdate!=null&&m.shouldComponentUpdate(O,m.__s,Y)===!1){e.__v!=t.__v&&(m.props=O,m.state=m.__s,m.__d=!1),e.__e=t.__e,e.__k=t.__k,e.__k.some(function(T){T&&(T.__=e)}),ho.push.apply(m.__h,m._sb),m._sb=[],m.__h.length&&a.push(m),c=Er(t);break e}m.componentWillUpdate!=null&&m.componentWillUpdate(O,m.__s,Y),$&&m.componentDidUpdate!=null&&m.__h.push(function(){m.componentDidUpdate(k,M,A)})}if(m.context=Y,m.props=O,m.__P=n,m.__e=!1,G=we.__r,S=0,$)m.state=m.__s,m.__d=!1,G&&G(e),f=m.render(m.props,m.state,m.context),ho.push.apply(m.__h,m._sb),m._sb=[];else do m.__d=!1,G&&G(e),f=m.render(m.props,m.state,m.context),m.state=m.__s;while(m.__d&&++S<25);m.state=m.__s,m.getChildContext!=null&&(r=on(on({},r),m.getChildContext())),$&&!b&&m.getSnapshotBeforeUpdate!=null&&(A=m.getSnapshotBeforeUpdate(k,M)),E=f!=null&&f.type===K&&f.key==null?Td(f.props.children):f,c=vd(n,Fo(E)?E:[E],e,t,r,s,i,a,c,l,d),m.base=e.__e,e.__u&=-161,m.__h.length&&a.push(m),x&&(m.__E=m.__=null)}catch(T){if(a.length=g,e.__v=null,l||i!=null){if(T.then){for(e.__u|=l?160:128;c&&c.nodeType==8&&c.nextSibling;)c=c.nextSibling;i!=null&&(i[i.indexOf(c)]=null),e.__e=c}else if(i!=null)for(w=i.length;w--;)Ic(i[w])}else e.__e=t.__e;e.__k==null&&(e.__k=t.__k||[]),T.then||bd(e),we.__e(T,e,t)}}else i==null&&e.__v==t.__v?(e.__k=t.__k,e.__e=t.__e):c=e.__e=tg(t.__e,e,t,r,s,i,a,l,d);return(f=we.diffed)&&f(e),128&e.__u?void 0:c}function bd(n){n&&(n.__c&&(n.__c.__e=!0),n.__k&&n.__k.some(bd))}function wd(n,e,t){for(var r=0;r<t.length;r++)Sc(t[r],t[++r],t[++r]);we.__c&&we.__c(e,n),n.some(function(s){try{n=s.__h,s.__h=[],n.some(function(i){i.call(s)})}catch(i){we.__e(i,s.__v)}})}function Td(n){return typeof n!="object"||n==null||n.__b>0?n:Fo(n)?n.map(Td):n.constructor!==void 0?null:on({},n)}function tg(n,e,t,r,s,i,a,c,l){var d,f,g,m,b,k,M,A=t.props||uo,x=e.props,O=e.type;if(O=="svg"?s="http://www.w3.org/2000/svg":O=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),i!=null){for(d=0;d<i.length;d++)if((b=i[d])&&"setAttribute"in b==!!O&&(O?b.localName==O:b.nodeType==3)){n=b,i[d]=null;break}}if(n==null){if(O==null)return document.createTextNode(x);n=document.createElementNS(s,O,x.is&&x),c&&(we.__m&&we.__m(e,i),c=!1),i=null}if(O==null)A===x||c&&n.data==x||(n.data=x);else{if(i=O=="textarea"&&x.defaultValue!=null?null:i&&xo.call(n.childNodes),!c&&i!=null)for(A={},d=0;d<n.attributes.length;d++)A[(b=n.attributes[d]).name]=b.value;for(d in A)b=A[d],d=="dangerouslySetInnerHTML"?g=b:d=="children"||d in x||d=="value"&&"defaultValue"in x||d=="checked"&&"defaultChecked"in x||xi(n,d,null,b,s);for(d in x)b=x[d],d=="children"?m=b:d=="dangerouslySetInnerHTML"?f=b:d=="value"?k=b:d=="checked"?M=b:c&&typeof b!="function"||A[d]===b||xi(n,d,b,A[d],s);if(f)c||g&&(f.__html==g.__html||f.__html==n.innerHTML)||(n.innerHTML=f.__html),e.__k=[];else if(g&&(n.innerHTML=""),vd(e.type=="template"?n.content:n,Fo(m)?m:[m],e,t,r,O=="foreignObject"?"http://www.w3.org/1999/xhtml":s,i,a,i?i[0]:t.__k&&Er(t,0),c,l),i!=null)for(d=i.length;d--;)Ic(i[d]);c&&O!="textarea"||(d="value",O=="progress"&&k==null?n.removeAttribute("value"):k!=null&&(k!==n[d]||O=="progress"&&!k||O=="option"&&k!=A[d])&&xi(n,d,k,A[d],s),d="checked",M!=null&&M!=n[d]&&xi(n,d,M,A[d],s))}return n}function Sc(n,e,t){try{if(typeof n=="function"){var r=typeof n.__u=="function";r&&n.__u(),r&&e==null||(n.__u=n(e))}else n.current=e}catch(s){we.__e(s,t)}}function Id(n,e,t){var r,s;if(we.unmount&&we.unmount(n),(r=n.ref)&&(r.current&&r.current!=n.__e||Sc(r,null,e)),(r=n.__c)!=null){if(r.componentWillUnmount)try{r.componentWillUnmount()}catch(i){we.__e(i,e)}r.base=r.__P=r.__n=null}if(r=n.__k)for(s=0;s<r.length;s++)r[s]&&Id(r[s],e,t||typeof n.type!="function");t||Ic(n.__e),n.__c=n.__=n.__e=void 0}function ng(n,e,t){return this.constructor(n,t)}function rg(n,e,t){var r,s,i,a;e==document&&(e=document.documentElement),we.__&&we.__(n,e),s=(r=!1)?null:e.__k,i=[],a=[],Ac(e,n=e.__k=Xm(K,null,[n]),s||uo,uo,e.namespaceURI,s?null:e.firstChild?xo.call(e.childNodes):null,i,s?s.__e:e.firstChild,r,a),wd(i,n,a),n.props.children=null}xo=ho.slice,we={__e:function(n,e,t,r){for(var s,i,a;e=e.__;)if((s=e.__c)&&!s.__)try{if((i=s.constructor)&&i.getDerivedStateFromError!=null&&(s.setState(i.getDerivedStateFromError(n)),a=s.__d),s.componentDidCatch!=null&&(s.componentDidCatch(n,r||{}),a=s.__d),a)return s.__E=s}catch(c){n=c}throw n}},pd=0,Yi.prototype.setState=function(n,e){var t;t=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=on({},this.state),typeof n=="function"&&(n=n(on({},t),this.props)),n&&on(t,n),n!=null&&this.__v&&(e&&this._sb.push(e),au(this))},Yi.prototype.forceUpdate=function(n){this.__v&&(this.__e=!0,n&&this.__h.push(n),au(this))},Yi.prototype.render=K,Vn=[],md=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,gd=function(n,e){return n.__v.__b-e.__v.__b},fo.__r=0,wa=Math.random().toString(8),Ki="__d"+wa,Ls="__a"+wa,_d=/(PointerCapture)$|Capture$/i,Tc=0,Ba=lu(!1),$a=lu(!0);var sg=0;function u(n,e,t,r,s,i){e||(e={});var a,c,l=e;if("ref"in l)for(c in l={},e)c=="ref"?a=e[c]:l[c]=e[c];var d={type:n,props:l,key:t,ref:a,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:--sg,__i:-1,__u:0,__source:s,__self:i};if(typeof n=="function"&&(a=n.defaultProps))for(c in a)l[c]===void 0&&(l[c]=a[c]);return we.vnode&&we.vnode(d),d}var js,Ne,Ta,uu,po=0,Ad=[],Ue=we,hu=Ue.__b,du=Ue.__r,fu=Ue.diffed,pu=Ue.__c,mu=Ue.unmount,gu=Ue.__;function Rc(n,e){Ue.__h&&Ue.__h(Ne,n,po||e),po=0;var t=Ne.__H||(Ne.__H={__:[],__h:[]});return n>=t.__.length&&t.__.push({}),t.__[n]}function ie(n){return po=1,ig(Rd,n)}function ig(n,e,t){var r=Rc(js++,2);if(r.t=n,!r.__c&&(r.__=[Rd(void 0,e),function(c){var l=r.__N?r.__N[0]:r.__[0],d=r.t(l,c);l!==d&&(r.__N=[d,r.__[1]],r.__c.setState({}))}],r.__c=Ne,!Ne.__f)){var s=function(c,l,d){if(!r.__c.__H)return!0;var f=!1,g=r.__c.props!==c;if(r.__c.__H.__.some(function(b){if(b.__N){f=!0;var k=b.__[0];b.__=b.__N,b.__N=void 0,k!==b.__[0]&&(g=!0)}}),i){var m=i.call(this,c,l,d);return f?m||g:m}return!f||g};Ne.__f=!0;var i=Ne.shouldComponentUpdate,a=Ne.componentWillUpdate;Ne.componentWillUpdate=function(c,l,d){if(this.__e){var f=i;i=void 0,s(c,l,d),i=f}a&&a.call(this,c,l,d)},Ne.shouldComponentUpdate=s}return r.__N||r.__}function _e(n,e){var t=Rc(js++,3);!Ue.__s&&Sd(t.__H,e)&&(t.__=n,t.u=e,Ne.__H.__h.push(t))}function jr(n){return po=5,Ke(function(){return{current:n}},[])}function Ke(n,e){var t=Rc(js++,7);return Sd(t.__H,e)&&(t.__=n(),t.__H=e,t.__h=n),t.__}function og(){for(var n;n=Ad.shift();){var e=n.__H;if(n.__P&&e)try{e.__h.some(Xi),e.__h.some(ja),e.__h=[]}catch(t){e.__h=[],Ue.__e(t,n.__v)}}}Ue.__b=function(n){Ne=null,hu&&hu(n)},Ue.__=function(n,e){n&&e.__k&&e.__k.__m&&(n.__m=e.__k.__m),gu&&gu(n,e)},Ue.__r=function(n){du&&du(n),js=0;var e=(Ne=n.__c).__H;e&&(Ta===Ne?(e.__h=[],Ne.__h=[],e.__.some(function(t){t.__N&&(t.__=t.__N),t.u=t.__N=void 0})):(e.__h.some(Xi),e.__h.some(ja),e.__h=[],js=0)),Ta=Ne},Ue.diffed=function(n){fu&&fu(n);var e=n.__c;e&&e.__H&&(e.__H.__h.length&&(Ad.push(e)!==1&&uu===Ue.requestAnimationFrame||((uu=Ue.requestAnimationFrame)||ag)(og)),e.__H.__.some(function(t){t.u&&(t.__H=t.u,t.u=void 0)})),Ta=Ne=null},Ue.__c=function(n,e){e.some(function(t){try{t.__h.some(Xi),t.__h=t.__h.filter(function(r){return!r.__||ja(r)})}catch(r){e.some(function(s){s.__h&&(s.__h=[])}),e=[],Ue.__e(r,t.__v)}}),pu&&pu(n,e)},Ue.unmount=function(n){mu&&mu(n);var e,t=n.__c;t&&t.__H&&(t.__H.__.some(function(r){try{Xi(r)}catch(s){e=s}}),t.__H=void 0,e&&Ue.__e(e,t.__v))};var _u=typeof requestAnimationFrame=="function";function ag(n){var e,t=function(){clearTimeout(r),_u&&cancelAnimationFrame(e),setTimeout(n)},r=setTimeout(t,35);_u&&(e=requestAnimationFrame(t))}function Xi(n){var e=Ne,t=n.__c;typeof t=="function"&&(n.__c=void 0,t()),Ne=e}function ja(n){var e=Ne;n.__c=n.__(),Ne=e}function Sd(n,e){return!n||n.length!==e.length||e.some(function(t,r){return t!==n[r]})}function Rd(n,e){return typeof e=="function"?e(n):e}const kd={netflix:"E50914",spotify:"1DB954",youtube:"FF0000",grab:"00B14F",shopee:"EE4D2D",line:"00C300",starbucks:"006241",mcdonalds:"FBC817",kfc:"F40027",apple:"000000",applemusic:"FA243C",google:"4285F4",googlecloud:"4285F4",openai:"412991",anthropic:"191919",shell:"FFD500",foodpanda:"D70F64",airbnb:"FF5A5F",icloud:"3693F3",amazon:"FF9900",hbo:"000000",tiktok:"000000",instagram:"E4405F",facebook:"0866FF",whatsapp:"25D366",telegram:"26A5E4",discord:"5865F2",twitch:"9146FF",steam:"000000",playstation:"003791",nintendoswitch:"E60012",roblox:"000000",uber:"000000",airasia:"FF0000",expedia:"191E3B",tripadvisor:"34E0A1",ikea:"0058A3",uniqlo:"FF0000",handm:"E50010",zara:"000000",nike:"111111",adidas:"000000",samsung:"1428A0",adobe:"FF0000",dropbox:"0061FF",github:"181717",canva:"00C4CC",notion:"000000",figma:"F24E1E",zoom:"0B5CFF",slack:"4A154B",paypal:"003087",aliexpress:"FF4747",googledrive:"4285F4",googleplay:"414141",soundcloud:"FF5500",tidal:"000000",linkedin:"0A66C2",patreon:"000000",youtubemusic:"FF0000",toyota:"EB0A1E",honda:"E40521",mazda:"101010",nissan:"C3002F",mitsubishi:"E60012",bmw:"0066B1",mercedes:"242424",tesla:"CC0000",suzuki:"E30613",burgerking:"D62300",tripdotcom:"287DFA",epicgames:"313131",duolingo:"58CC02",udemy:"A435F0",coursera:"0056D2",visa:"1A1F71",mastercard:"EB001B",americanexpress:"2E77BC",wise:"9FE870",ubereats:"06C167",perplexity:"1FB8CD",googlegemini:"8E75B2",xiaomi:"FF6900",huawei:"FF0000",oppo:"2D683D",applepay:"000000",googlepay:"4285F4",x:"000000",pinterest:"BD081C",snapchat:"FFFC00",messenger:"00B2FF",nordvpn:"4687FF",expressvpn:"DA3940",primevideo:"1F2E3E",hotelsdotcom:"EF3346",boots:"05054B",jcb:"0B4EA2"},cg=n=>{const e=parseInt(n.slice(1),16);return .299*(e>>16&255)+.587*(e>>8&255)+.114*(e&255)>170},kc=n=>cg(n)?"#111111":"#ffffff",F=(n,e,t,r={})=>{const s=r.bg||"#"+kd[t];return{key:n,re:e,si:t,bg:s,fg:r.fg||kc(s),...r}},Ss=(n,e,t)=>F(n,e,t,{bg:"#ffffff",fg:"#"+kd[t],ring:!0}),Pe=(n,e,t,r={})=>({key:n,re:e,bg:t,fg:r.fg||kc(t),...r}),Je=(n,e,t,r,s={})=>({key:n,re:e,text:t,bg:r,fg:s.fg||kc(r),...s}),lg=[Je("aia",/\baia\b|เอไอเอ/,"AIA","#d31145"),Je("axa",/\baxa\b|แอกซ่า/,"AXA","#00008f"),Je("fwd",/\bfwd\b|เอฟดับบลิวดี/,"FWD","#183028",{fg:"#ee7623"}),Je("allianz",/allianz|อลิอันซ์/,"Allianz","#003781"),Je("prudential",/prudential|พรูเด็นเชียล/,"PRU","#ed1b2e"),Je("muangthailife",/muang ?thai ?life|เมืองไทยประกันชีวิต/,"MTL","#388fca"),Je("thailife",/thai ?life|ไทยประกันชีวิต/,"TLI","#007ac1"),Je("bangkoklife",/bangkok ?life|กรุงเทพประกันชีวิต/,"BLA","#003394"),Je("generali",/generali|เจนเนอราลี่/,"Generali","#c1210d"),Je("manulife",/manulife|แมนูไลฟ์/,"Manulife","#00a758"),Je("dhipaya",/dhipaya|ทิพยประกัน/,"ทิพย","#ec2227"),Je("viriyah",/viriyah|วิริยะ/,"วิริยะ","#0134a2",{fg:"#fcaf17"}),Je("msig",/\bmsig\b/,"MSIG","#e11f27"),Je("bki",/bangkok ?insurance|กรุงเทพประกันภัย|\bbki\b/,"BKI","#05048c"),Je("roojai",/roojai|รู้ใจ/,"รู้ใจ","#003b71",{fg:"#ff5011"}),Je("chubb",/chubb|ชับบ์/,"CHUBB","#000000"),Je("sompo",/sompo|ซมโปะ/,"SOMPO","#e10032"),Pe("coway",/coway|โคเวย์/,"#00a8e1",{icon:"water"}),Pe("foodland",/foodland|ฟู้ดแลนด์/,"#fc0001",{icon:"bag"}),Pe("tops",/\btops\b|ท็อปส์/,"#ff3d1c",{icon:"bag"}),Pe("central",/central|เซ็นทรัล/,"#f50a3c",{icon:"bag"}),Pe("mk",/\bmk\b|เอ็มเค/,"#ec1c24",{icon:"food"}),Pe("swensens",/swensen|สเวนเซ่น/,"#e10e18",{icon:"cake"}),Pe("watsons",/watsons|วัตสัน/,"#009aa9",{icon:"beauty"}),Pe("powerbuy",/power ?buy|เพาเวอร์บาย/,"#5f3281",{icon:"laptop"}),Pe("bts",/\bbts\b|บีทีเอส/,"#c81518",{icon:"train"}),Pe("mrt",/\bmrt\b|เอ็มอาร์ที/,"#045091",{icon:"train"}),Pe("bangchak",/bangchak|บางจาก/,"#37b34a",{icon:"fuel"}),F("applepay",/apple ?pay/,"applepay"),F("googlepay",/google ?pay|g ?pay/,"googlepay",{bg:"#ffffff",fg:"#4285f4",ring:!0}),F("gemini",/gemini|เจมิไน/,"googlegemini"),F("primevideo",/prime ?video/,"primevideo"),F("ubereats",/uber ?eats/,"ubereats"),F("burgerking",/burger ?king|เบอร์เกอร์ ?คิง/,"burgerking"),F("tripdotcom",/trip\.com|ทริปดอทคอม/,"tripdotcom"),F("hotelsdotcom",/hotels\.com/,"hotelsdotcom"),F("epicgames",/epic ?games/,"epicgames"),F("duolingo",/duolingo/,"duolingo"),F("udemy",/udemy/,"udemy"),F("coursera",/coursera/,"coursera"),F("visa",/\bvisa\b|วีซ่า/,"visa"),F("mastercard",/master ?card|มาสเตอร์การ์ด/,"mastercard",{bg:"#ffffff",fg:"#eb001b",ring:!0}),F("amex",/american ?express|\bamex\b/,"americanexpress"),F("jcb",/\bjcb\b/,"jcb"),F("wise",/\bwise\b/,"wise"),F("perplexity",/perplexity/,"perplexity"),F("xiaomi",/xiaomi|เสียวหมี่/,"xiaomi"),F("huawei",/huawei|หัวเว่ย/,"huawei"),F("oppo",/\boppo\b/,"oppo"),F("x",/\bx\.com|twitter|ทวิตเตอร์/,"x"),F("pinterest",/pinterest/,"pinterest"),F("snapchat",/snapchat/,"snapchat"),F("messenger",/messenger/,"messenger"),F("nordvpn",/nordvpn/,"nordvpn"),F("expressvpn",/expressvpn/,"expressvpn"),F("boots",/\bboots\b|บู๊ทส์/,"boots"),F("netflix",/netflix|เน็ตฟลิกซ์/,"netflix",{bg:"#000000",fg:"#e50914"}),F("youtubemusic",/youtube ?music|ยูทูบ ?มิวสิค/,"youtubemusic"),Ss("youtube",/youtube|ยูทูบ/,"youtube"),F("spotify",/spotify|สปอติฟาย/,"spotify",{bg:"#191414",fg:"#1ed760"}),Pe("disney",/disney|ดิสนีย์/,"#113ccf"),F("hbo",/\bhbo\b/,"hbo"),F("applemusic",/apple ?music/,"applemusic"),F("icloud",/icloud/,"icloud"),F("apple",/apple|itunes/,"apple"),Ss("googlecloud",/google ?cloud/,"googlecloud"),Ss("googledrive",/google ?(drive|one)/,"googledrive"),Ss("googleplay",/google ?play/,"googleplay"),Ss("google",/google|กูเกิล/,"google"),F("chatgpt",/chatgpt|openai/,"openai",{bg:"#10a37f",fg:"#ffffff"}),F("claude",/claude/,"claude",{bg:"#d97757",fg:"#ffffff"}),F("anthropic",/anthropic/,"anthropic",{bg:"#d97757",fg:"#ffffff"}),Pe("lineman",/line ?man|ไลน์แมน|lpth\*pf|\blm_/,"#06c755"),F("line",/\bline\b|ไลน์/,"line",{bg:"#06c755",fg:"#ffffff"}),F("grab",/\bgrab|แกร็บ/,"grab"),F("uber",/\buber\b/,"uber"),F("foodpanda",/foodpanda|ฟู้ดแพนด้า/,"foodpanda"),Pe("seven",/7-?11|7-eleven|seven ?eleven|เซเว่น/,"#00a650"),Pe("cafeamazon",/caf[eé] ?amazon|คาเฟ่ ?อเมซอน|อเมซอน/,"#00693c"),F("amazon",/\bamazon\b/,"amazon",{bg:"#232f3e",fg:"#ff9900"}),F("starbucks",/starbucks|สตาร์บัค/,"starbucks",{round:!0}),F("shopee",/shopee|ช้อปปี้/,"shopee"),Pe("lazada",/lazada|ลาซาด้า/,"#0f146d"),F("aliexpress",/aliexpress|อาลีเอ็กซ์/,"aliexpress"),F("mcdonald",/mcdonald|แมคโดนัลด์|แมค ?ดี/,"mcdonalds",{bg:"#da291c",fg:"#ffc72c"}),F("kfc",/\bkfc|เคเอฟซี/,"kfc"),Pe("ais",/\bais\b|เอไอเอส/,"#8dc63f"),Pe("true",/\btrue\b|ทรูมูฟ|ทรูออนไลน์/,"#ee2e24"),Pe("3bb",/3bb/,"#0055a5"),Pe("ptt",/\bptt\b|ปตท/,"#00439c"),F("shell",/\bshell\b|เชลล์/,"shell",{bg:"#ffd500",fg:"#dd1d21"}),Pe("lotus",/lotus|โลตัส/,"#00a651"),Pe("bigc",/big ?c\b|บิ๊กซี/,"#ed1c24"),Pe("makro",/makro|แม็คโคร|แมคโคร/,"#003d8f"),F("airasia",/airasia|แอร์เอเชีย/,"airasia"),F("airbnb",/airbnb/,"airbnb"),F("expedia",/expedia/,"expedia"),F("tripadvisor",/tripadvisor/,"tripadvisor"),F("tiktok",/tiktok|ติ๊กต็อก/,"tiktok"),F("instagram",/instagram/,"instagram"),F("facebook",/facebook|เฟซบุ๊ก/,"facebook"),F("whatsapp",/whatsapp/,"whatsapp"),F("telegram",/telegram/,"telegram"),F("discord",/discord/,"discord"),F("twitch",/twitch/,"twitch"),F("steam",/steam|สตีม/,"steam"),F("playstation",/playstation|เพลย์สเตชัน|\bpsn\b/,"playstation"),F("nintendo",/nintendo|นินเทนโด/,"nintendoswitch"),F("roblox",/roblox/,"roblox"),F("soundcloud",/soundcloud/,"soundcloud"),F("tidal",/\btidal\b/,"tidal"),F("linkedin",/linkedin/,"linkedin"),F("patreon",/patreon/,"patreon"),F("paypal",/paypal/,"paypal"),F("github",/github/,"github"),F("adobe",/adobe/,"adobe"),F("dropbox",/dropbox/,"dropbox"),F("canva",/canva/,"canva"),F("notion",/notion/,"notion"),F("figma",/figma/,"figma"),F("zoom",/\bzoom\b/,"zoom"),F("slack",/\bslack\b/,"slack"),F("samsung",/samsung|ซัมซุง/,"samsung"),F("ikea",/ikea|อิเกีย/,"ikea"),F("uniqlo",/uniqlo|ยูนิโคล่/,"uniqlo"),F("handm",/h&m/,"handm"),F("zara",/\bzara\b/,"zara"),F("nike",/\bnike\b|ไนกี้/,"nike"),F("adidas",/adidas|อาดิดาส/,"adidas"),F("toyota",/toyota|โตโยต้า|โตโยตา/,"toyota"),F("honda",/honda|ฮอนด้า|civic|ซีวิค/,"honda"),F("mazda",/mazda|มาสด้า/,"mazda"),F("nissan",/nissan|นิสสัน/,"nissan"),F("mitsubishi",/mitsubishi|มิตซู/,"mitsubishi"),F("bmw",/\bbmw\b/,"bmw"),F("mercedes",/mercedes|benz|เบนซ์/,"mercedes"),F("tesla",/tesla|เทสล่า/,"tesla"),F("suzuki",/suzuki|ซูซูกิ/,"suzuki")];function ug(n){const e=String(n||"").toLowerCase();return e.trim()&&lg.find(t=>t.re.test(e))||null}const Uo=[{key:"food",label:"อาหาร",fa:"fa-utensils",icon:"food",group:"food"},{key:"drink",label:"กาแฟ/เครื่องดื่ม",fa:"fa-mug-hot",icon:"coffee",group:"food"},{key:"snack",label:"ขนม/เบเกอรี่",fa:"fa-cookie",icon:"cake",group:"food"},{key:"fresh",label:"ของสด/ตลาด",fa:"fa-carrot",icon:"leaf",group:"food"},{key:"delivery",label:"เดลิเวอรี่",fa:"fa-box",icon:"box",group:"food"},{key:"party",label:"เหล้า/ปาร์ตี้",fa:"fa-wine-glass",icon:"glass",group:"food"},{key:"bills",label:"ค่าไฟ/บิล",fa:"fa-bolt",icon:"bolt",group:"bills"},{key:"water",label:"ค่าน้ำ",fa:"fa-droplet",icon:"water",group:"bills"},{key:"net",label:"เน็ต/WiFi",fa:"fa-wifi",icon:"wifi",group:"bills"},{key:"phone",label:"มือถือ",fa:"fa-mobile-screen",icon:"mobile",group:"bills"},{key:"rent",label:"ที่พัก/ค่าห้อง",fa:"fa-house",icon:"key",group:"bills"},{key:"condo",label:"ค่าส่วนกลาง",fa:"fa-building",icon:"building",group:"bills"},{key:"insure",label:"ประกัน",fa:"fa-shield",icon:"shieldok",group:"bills"},{key:"tax",label:"ภาษี/ค่าธรรมเนียม",fa:"fa-file-invoice-dollar",icon:"taxdoc",group:"bills"},{key:"app",label:"แอป/สมาชิก",fa:"fa-table-cells",icon:"apps",group:"bills"},{key:"goods",label:"ของใช้/ซุปเปอร์",fa:"fa-cart-shopping",icon:"bag",group:"goods"},{key:"clothes",label:"เสื้อผ้า",fa:"fa-shirt",icon:"shirt",group:"goods"},{key:"beauty",label:"ความงาม",fa:"fa-spray-can",icon:"beauty",group:"goods"},{key:"gadget",label:"ไอที/อุปกรณ์",fa:"fa-laptop",icon:"laptop",group:"goods"},{key:"home",label:"ของแต่งบ้าน",fa:"fa-couch",icon:"sofa",group:"goods"},{key:"health",label:"ยา/สุขภาพ",fa:"fa-pills",icon:"pill",group:"goods"},{key:"doctor",label:"หมอ/โรงพยาบาล",fa:"fa-hospital",icon:"cross",group:"goods"},{key:"pet",label:"สัตว์เลี้ยง",fa:"fa-paw",icon:"paw",group:"goods"},{key:"gift",label:"ของขวัญ",fa:"fa-gift",icon:"gift",group:"goods"},{key:"kid",label:"ลูก/เด็ก",fa:"fa-baby",icon:"baby",group:"goods"},{key:"travel",label:"รถ/ผ่อนรถ",fa:"fa-car",icon:"car",group:"travel"},{key:"fuel",label:"น้ำมัน/ชาร์จรถ",fa:"fa-gas-pump",icon:"fuel",group:"travel"},{key:"transit",label:"รถไฟฟ้า/รถเมล์",fa:"fa-train-subway",icon:"train",group:"travel"},{key:"ride",label:"วิน/แท็กซี่",fa:"fa-motorcycle",icon:"moto",group:"travel"},{key:"parking",label:"ทางด่วน/ที่จอด",fa:"fa-square-parking",icon:"parking",group:"travel"},{key:"carcare",label:"ล้าง/ซ่อมรถ",fa:"fa-wrench",icon:"wrench",group:"travel"},{key:"trip",label:"เที่ยว",fa:"fa-plane",icon:"plane",group:"travel"},{key:"fun",label:"หนัง/สตรีม",fa:"fa-film",icon:"film",group:"fun"},{key:"game",label:"เกม",fa:"fa-gamepad",icon:"game",group:"fun"},{key:"sport",label:"กีฬา/ฟิตเนส",fa:"fa-dumbbell",icon:"dumbbell",group:"fun"},{key:"event",label:"คอนเสิร์ต/งาน",fa:"fa-ticket",icon:"ticket",group:"fun"},{key:"merit",label:"ทำบุญ/บริจาค",fa:"fa-hands-praying",icon:"lotus",group:"other"},{key:"edu",label:"การศึกษา",fa:"fa-graduation-cap",icon:"grad",group:"other"},{key:"transfer",label:"โอน/เติมเงิน",fa:"fa-money-bill-transfer",icon:"swap",group:"other"},{key:"other",label:"อื่นๆ",fa:"fa-money-bill",icon:"dots",group:"other"}];Object.fromEntries(Uo.map(n=>[n.key,n.fa]));const hg=[["delivery",["grab food","grabfood","lineman","line man","foodpanda","robinhood","shopeefood","เดลิเวอรี่","ส่งอาหาร"]],["insure",["ประกัน","เบี้ย","aia","axa","fwd","allianz","prudential","generali","manulife","msig","chubb","sompo","roojai","รู้ใจ","ทิพย","วิริยะ"]],["tax",["ภาษี","สรรพากร","revenue","ค่าธรรมเนียม","ค่าปรับ"]],["condo",["ค่าส่วนกลาง","นิติบุคคล"]],["trip",["เที่ยว","โรงแรม","ที่พักรีสอร์ท","เครื่องบิน","ตั๋วเครื่องบิน","airbnb","agoda","ทริป","airasia","trip.com","booking"]],["rent",["ค่าเช่า","ค่าห้อง","ค่าหอ","คอนโด"]],["party",["เหล้า","เบียร์","ไวน์","ปาร์ตี้","ผับ"]],["drink",["กาแฟ","ชานม","ชาไข่มุก","คาเฟ่","เครื่องดื่ม","น้ำผลไม้","starbucks","amazon","coffee"]],["snack",["ขนม","เค้ก","เบเกอรี่","ขนมปัง","ไอติม","ไอศกรีม","โดนัท","ครัวซอง","swensen","after you"]],["fresh",["ผักสด","ผลไม้","ตลาดสด","ของสด","ผัก "]],["pet",["แมว","หมา","สุนัข","สัตว์"]],["water",["ค่าน้ำ","ประปา","coway"]],["net",["ค่าเน็ต","อินเทอร์เน็ต","internet","เน็ตบ้าน","wifi","3bb","fiber","ไฟเบอร์"]],["phone",["ค่าโทร","ค่ามือถือ","โทรศัพท์","dtac","ais","truemove","เติมเงินมือถือ"]],["app",["netflix","spotify","youtube","disney","subscription","claude","chatgpt","openai","icloud","adobe","canva","hbo","prime video","google one","apple music","notion","gemini","perplexity","ค่าบริการ"]],["bills",["ค่าไฟ","การไฟฟ้า","เน็ต","ค่าเช่ารายเดือน","google cloud"]],["delivery",["grab"]],["food",["ข้าว","กิน","อาหาร","ก๋วยเตี๋ยว","หมูกระทะ","ชาบู","สุกี้","บุฟเฟ","ส้มตำ","ไก่","หมู","เนื้อ","ปิ้งย่าง","ผัด","ต้ม","แกง","กะเพรา","กระเพรา","ไข่เจียว","ลูกชิ้น","บะหมี่","สเต๊ะ","สลัด","salad","บอนชอน","bonchon","kfc","mcdonald","burger","pizza","ร้านอาหาร"]],["fuel",["น้ำมัน","ปตท","ptt","shell","บางจาก","bangchak","esso","caltex","ชาร์จรถ"]],["transit",["bts","mrt","รถไฟฟ้า","รถเมล์","รถไฟ","airport link"]],["ride",["แท็กซี่","taxi","วินมอเตอร์ไซค์","มอเตอร์ไซค์รับจ้าง","bolt"]],["parking",["ทางด่วน","ที่จอดรถ","จอดรถ","easy pass","m-flow"]],["carcare",["ล้างรถ","ซ่อมรถ","เปลี่ยนยาง","เช็คระยะ","อะไหล่"]],["travel",["รถ","แท็กซี่","ค่าเดินทาง","ตั๋วรถ","civic","honda","toyota","mazda","nissan","isuzu","mitsubishi","benz","bmw","พ.ร.บ.","ค่างวดรถ","ผ่อนรถ","ค่ารถ"]],["game",["เกม","steam","playstation","nintendo","garena","rov"]],["sport",["ฟิตเนส","ยิม","fitness","ฟุตบอล","แบดมินตัน","ว่ายน้ำ"]],["event",["คอนเสิร์ต","บัตรคอน","งานแฟร์","อีเวนต์"]],["fun",["หนัง","โรงหนัง","ดูหนัง","karaoke","คาราโอเกะ","บอร์ดเกม"]],["doctor",["หมอ","โรงพยาบาล","คลินิก","ทำฟัน","หมอฟัน","ตรวจสุขภาพ"]],["health",["ค่ายา","ซื้อยา","วิตามิน","ร้านยา"]],["beauty",["สิว","เครื่องสำอาง","สกินแคร์","ลิป","เซรั่ม","ทำเล็บ","ทำผม","ตัดผม","ซาลอน","สปา","นวด","watsons","วัตสัน"]],["clothes",["เสื้อ","กางเกง","ยีน","กระโปรง","รองเท้า","uniqlo","h&m","zara","nike","adidas"]],["gadget",["ipad","iphone","macbook","โน้ตบุ๊ก","notebook","หูฟัง","สายชาร์จ","power buy","powerbuy"]],["home",["เฟอร์นิเจอร์","ikea","homepro","โฮมโปร","ผ้าม่าน","ที่นอน","หมอน"]],["kid",["นมผง","ผ้าอ้อม","แพมเพิส","ของเล่น","ค่าลูก"]],["merit",["ทำบุญ","บริจาค","พวงมาลัย","ใส่บาตร","ถวาย"]],["edu",["ค่าเรียน","ค่าเทอม","คอร์สเรียน","udemy","coursera","duolingo"]],["gift",["ของขวัญ","วันเกิด","ซองงาน","ดอกไม้"]],["goods",["ซื้อ","ของใช้","ช้อป","shopee","lazada","7-11","เซเว่น","ซุปเปอร์","โลตัส","lotus","บิ๊กซี","big c","tops","foodland","makro","แม็คโคร","cj","ที่ปิ้ง","ครีม","สบู่","ยาสระผม","ที่ปั่นหู","ทิชชู่"]]];function dg(n){const e=String(n||"").toLowerCase();if(!e.trim())return"other";for(const[t,r]of hg)if(r.some(s=>e.includes(s)))return t;return"other"}const fg={food:[],bills:["fa-mobile-screen-button"],goods:["fa-basket-shopping","fa-shopping-basket","fa-shopping-bag","fa-scissors"],travel:["fa-bus"],fun:["fa-tv"],other:[]},pg=[{key:"food",label:"อาหารและเครื่องดื่ม",short:"อาหาร"},{key:"bills",label:"บิลและค่าบริการ",short:"บิล/รายเดือน"},{key:"goods",label:"ของใช้",short:"ของใช้"},{key:"travel",label:"เดินทาง",short:"เดินทาง"},{key:"fun",label:"บันเทิง",short:"บันเทิง"},{key:"other",label:"อื่นๆ",short:"อื่นๆ"}],Pd=pg.map(n=>({...n,icons:n.key==="other"?[]:[...Uo.filter(e=>e.group===n.key).map(e=>e.fa),...fg[n.key]]})),yu={home:u(K,{children:[u("path",{d:"M3.5 11 12 4l8.5 7"}),u("path",{d:"M5.5 9.8V20h13V9.8"}),u("path",{d:"M10 20v-5.5h4V20"})]}),bill:u(K,{children:[u("path",{d:"M6 3.5h12v17l-3-1.8-3 1.8-3-1.8-3 1.8z"}),u("path",{d:"M9 8.5h6M9 12h6"})]}),swap:u("path",{d:"M5 8h13l-3.2-3.2M19 16H6l3.2 3.2"}),wallet:u(K,{children:[u("path",{d:"M4 7.5A2.5 2.5 0 0 1 6.5 5H18v3"}),u("rect",{x:"4",y:"8",width:"16",height:"11.5",rx:"2.5"}),u("path",{d:"M15.5 13.8h2.2"})]}),user:u(K,{children:[u("circle",{cx:"12",cy:"8.5",r:"3.6"}),u("path",{d:"M5 20c.7-3.6 3.4-5.6 7-5.6s6.3 2 7 5.6"})]}),plus:u("path",{d:"M12 5v14M5 12h14"}),check:u("path",{d:"m5 12.5 4.5 4.5L19 7.5"}),qr:u(K,{children:[u("rect",{x:"4",y:"4",width:"6",height:"6",rx:"1"}),u("rect",{x:"14",y:"4",width:"6",height:"6",rx:"1"}),u("rect",{x:"4",y:"14",width:"6",height:"6",rx:"1"}),u("path",{d:"M14 14h2.5v2.5H14zM18.5 14.5v5M14.5 19.5h2"})]}),up:u("path",{d:"M12 19V6M6.5 11.5 12 6l5.5 5.5"}),down:u("path",{d:"M12 5v13M6.5 12.5 12 18l5.5-5.5"}),left:u("path",{d:"m14.5 6.5-5.5 5.5 5.5 5.5"}),right:u("path",{d:"m9.5 6.5 5.5 5.5-5.5 5.5"}),food:u("path",{d:"M7 3.5v7.2M4.5 3.5v5a2.5 2.5 0 0 0 5 0v-5M7 11v9.5M16.5 20.5V3.5c-2 1.2-3 3.8-3 6.5 0 1.7 1 2.6 3 2.8"}),car:u(K,{children:[u("path",{d:"M5 15.5V12l1.8-4.5h10.4L19 12v3.5M5 15.5h14M5 15.5V18M19 15.5V18"}),u("path",{d:"M7.5 12.5h.01M16.5 12.5h.01"})]}),bag:u(K,{children:[u("path",{d:"M5.5 8h13l-1 11.5h-11z"}),u("path",{d:"M9 8V6.5a3 3 0 0 1 6 0V8"})]}),bolt:u("path",{d:"M13 3.5 6 13.5h5l-1 7 7-10h-5z"}),dots:u(K,{children:[u("circle",{cx:"6",cy:"12",r:"1.1"}),u("circle",{cx:"12",cy:"12",r:"1.1"}),u("circle",{cx:"18",cy:"12",r:"1.1"})]}),people:u(K,{children:[u("circle",{cx:"9",cy:"8.5",r:"3.2"}),u("path",{d:"M3 19.5c.6-3.2 2.9-5 6-5s5.4 1.8 6 5"}),u("path",{d:"M16 5.6a3.2 3.2 0 0 1 0 5.8M18 14.8c1.7.6 2.7 2 3 4.2"})]}),lock:u(K,{children:[u("rect",{x:"5",y:"10.5",width:"14",height:"9.5",rx:"2.5"}),u("path",{d:"M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"})]}),bell:u(K,{children:[u("path",{d:"M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5H5z"}),u("path",{d:"M10 20.5h4"})]}),trash:u(K,{children:[u("path",{d:"M5 7h14M10 7V5h4v2M7 7l1 12.5h8L17 7"}),u("path",{d:"M10.5 11v5M13.5 11v5"})]}),history:u(K,{children:[u("path",{d:"M4.5 12a7.5 7.5 0 1 0 2.4-5.5L4.5 8.8"}),u("path",{d:"M4.5 4.5v4.3h4.3M12 8v4.3l2.8 1.7"})]}),alert:u(K,{children:[u("path",{d:"M12 4.5 3.5 19h17z"}),u("path",{d:"M12 10v4.5M12 17h.01"})]}),chart:u("path",{d:"M5 19.5V11M10 19.5V5M15 19.5v-6M20 19.5V8.5"}),sliders:u(K,{children:[u("path",{d:"M5 7h9M18 7h1M5 17h1M10 17h9"}),u("circle",{cx:"16",cy:"7",r:"2"}),u("circle",{cx:"8",cy:"17",r:"2"})]}),coffee:u(K,{children:[u("path",{d:"M5 9.5h11v5a4.5 4.5 0 0 1-4.5 4.5h-2A4.5 4.5 0 0 1 5 14.5z"}),u("path",{d:"M16 11h1.5a2 2 0 0 1 0 4H16M8.5 4.5v2M12 4.5v2"})]}),key:u(K,{children:[u("circle",{cx:"8.5",cy:"14.5",r:"3.5"}),u("path",{d:"M11 12 19 4.5M16 7.5l2.5 2.5M14 9.5l1.8 1.8"})]}),film:u(K,{children:[u("rect",{x:"4",y:"5",width:"16",height:"14",rx:"2"}),u("path",{d:"M8 5v14M16 5v14M4 9.5h4M4 14.5h4M16 9.5h4M16 14.5h4"})]}),pill:u(K,{children:[u("rect",{x:"3.5",y:"9",width:"17",height:"6.5",rx:"3.25",transform:"rotate(-40 12 12)"}),u("path",{d:"m9.4 9.4 5.2 5.2"})]}),plane:u("path",{d:"M3.5 13.5 20.5 5l-4 14-4.5-4.5-3 3v-4.5zM11.5 14.5 20.5 5"}),gift:u(K,{children:[u("rect",{x:"4",y:"9",width:"16",height:"4",rx:"1"}),u("path",{d:"M5.5 13v6.5h13V13M12 9v10.5M12 9c-1-3.5-5-3.5-5-1.2C7 9 9 9 12 9zM12 9c1-3.5 5-3.5 5-1.2 0 1.2-2 1.2-5 1.2z"})]}),paw:u(K,{children:[u("circle",{cx:"7",cy:"10",r:"1.6"}),u("circle",{cx:"11",cy:"6.8",r:"1.6"}),u("circle",{cx:"15.5",cy:"7.5",r:"1.6"}),u("circle",{cx:"18",cy:"11.5",r:"1.6"}),u("path",{d:"M8 17.5c0-2.5 2.2-4.5 4.5-4.5s4.5 2 4 4.2c-.4 1.8-2 2.3-4 2.3S8 19.5 8 17.5z"})]}),search:u(K,{children:[u("circle",{cx:"11",cy:"11",r:"6"}),u("path",{d:"m16 16 4 4"})]}),pencil:u("path",{d:"M5 19l1-4L16.5 4.5a2 2 0 0 1 3 3L9 18zM14.5 6.5l3 3"}),close:u("path",{d:"M6 6l12 12M18 6 6 18"}),copy:u(K,{children:[u("rect",{x:"9",y:"9",width:"11",height:"11",rx:"2"}),u("path",{d:"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"})]}),play:u("polygon",{points:"8 5 19 12 8 19",style:"fill:currentColor"}),shield:u("path",{d:"M12 3s8 3 8 9c0 5-4.5 8.5-8 9.5-3.5-1-8-4.5-8-9.5 0-6 8-9 8-9z"}),mobile:u(K,{children:[u("rect",{x:"7",y:"3",width:"10",height:"18",rx:"2.5"}),u("path",{d:"M11 17.5h2"})]}),external:u(K,{children:u("path",{d:"M14 4h6v6M10 14 20 4M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"})}),layers:u(K,{children:[u("polygon",{points:"12 3 3 8 12 13 21 8"}),u("path",{d:"m3 12 9 5 9-5M3 16l9 5 9-5"})]}),sparkle:u("path",{d:"m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z"}),sun:u(K,{children:[u("circle",{cx:"12",cy:"12",r:"4"}),u("path",{d:"M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"})]}),moon:u("path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"}),list:u("path",{d:"M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"}),upload:u("path",{d:"M12 16V5M7.5 9.5 12 5l4.5 4.5M5 19h14"}),grid:u(K,{children:[u("rect",{x:"4",y:"4",width:"7",height:"7",rx:"1.5"}),u("rect",{x:"13",y:"4",width:"7",height:"7",rx:"1.5"}),u("rect",{x:"4",y:"13",width:"7",height:"7",rx:"1.5"}),u("rect",{x:"13",y:"13",width:"7",height:"7",rx:"1.5"})]}),heart:u("path",{d:"M12 20s-7.5-4.4-7.5-10a4.3 4.3 0 0 1 7.5-2.9A4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"}),star:u("path",{d:"m12 3.8 2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"}),target:u(K,{children:[u("circle",{cx:"12",cy:"12",r:"8.5"}),u("circle",{cx:"12",cy:"12",r:"4.8"}),u("circle",{cx:"12",cy:"12",r:"1.2"})]}),card:u(K,{children:[u("rect",{x:"3",y:"5.5",width:"18",height:"13",rx:"2.5"}),u("path",{d:"M3 10h18M7 14.5h4"})]}),cake:u("path",{d:"M6 11h12l-1.5 8.5h-9zM6 11a6 6 0 0 1 12 0M9.5 11.5l.6 8M14.5 11.5l-.6 8"}),leaf:u("path",{d:"M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7.5-7.5"}),box:u("path",{d:"M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"}),glass:u("path",{d:"M8 3.5h8l-.5 5a3.5 3.5 0 0 1-7 0zM12 12v8M8.5 20h7"}),water:u("path",{d:"M12 3.5c3.5 4 6 7.2 6 10.2a6 6 0 0 1-12 0c0-3 2.5-6.2 6-10.2z"}),wifi:u("path",{d:"M4.5 9.5a11 11 0 0 1 15 0M7.5 12.8a7 7 0 0 1 9 0M10.5 16a3 3 0 0 1 3 0M12 19h.01"}),building:u("path",{d:"M5 20V5h9v15M14 9h5v11M3.5 20h17M8 8h3M8 11h3M8 14h3"}),shieldok:u(K,{children:[u("path",{d:"M12 3s8 3 8 9c0 5-4.5 8.5-8 9.5-3.5-1-8-4.5-8-9.5 0-6 8-9 8-9z"}),u("path",{d:"m8.8 12.2 2.2 2.2 4.2-4.4"})]}),taxdoc:u("path",{d:"M7 3.5h7l4 4v13H7zM14 3.5v4h4M9.5 16.5l5-5M10 12h.01M14 16h.01"}),apps:u(K,{children:[u("rect",{x:"4",y:"4",width:"7",height:"7",rx:"2"}),u("rect",{x:"13",y:"4",width:"7",height:"7",rx:"2"}),u("rect",{x:"4",y:"13",width:"7",height:"7",rx:"2"}),u("path",{d:"M16.5 13v7M13 16.5h7"})]}),shirt:u("path",{d:"M8 4 4.5 6.5 6 10l2-1v11h8V9l2 1 1.5-3.5L16 4c-.8 1.5-2.2 2.2-4 2.2S8.8 5.5 8 4z"}),beauty:u("path",{d:"M9 21h6v-8H9zM10 13V9.5l4-2V13M13.5 4.5l1.5-1.5M16 6l2-1"}),laptop:u(K,{children:[u("rect",{x:"5",y:"5.5",width:"14",height:"10",rx:"1.5"}),u("path",{d:"M3 18.5h18"})]}),sofa:u("path",{d:"M5 11V8.5A2.5 2.5 0 0 1 7.5 6h9A2.5 2.5 0 0 1 19 8.5V11M3.5 12a1.5 1.5 0 0 1 3 0v2h11v-2a1.5 1.5 0 0 1 3 0v5h-17zM6 17v2M18 17v2"}),cross:u("path",{d:"M9.5 4h5v5.5H20v5h-5.5V20h-5v-5.5H4v-5h5.5z"}),baby:u("path",{d:"M9 8h6v11a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2zM10 8V5.5h4V8M12 3v2.5M9 12h3M9 15h3"}),fuel:u("path",{d:"M5 20V5.5A1.5 1.5 0 0 1 6.5 4h6A1.5 1.5 0 0 1 14 5.5V20M3.5 20h12M6.5 9h6M14 10h2a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 0 3 0V9l-2.5-3"}),train:u("path",{d:"M7 4h10a2 2 0 0 1 2 2v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V6a2 2 0 0 1 2-2zM5 10h14M9 13.5h.01M15 13.5h.01M8 17l-2 3M16 17l2 3"}),moto:u(K,{children:[u("circle",{cx:"5.5",cy:"16.5",r:"2.5"}),u("circle",{cx:"18.5",cy:"16.5",r:"2.5"}),u("path",{d:"M8 16.5h6l-2.5-6H8M11.5 10.5h3.5l3.5 6M15 10.5l1-3h2.5"})]}),parking:u(K,{children:[u("rect",{x:"4.5",y:"4",width:"15",height:"16",rx:"3"}),u("path",{d:"M10 16V8h3a2.5 2.5 0 0 1 0 5h-3"})]}),wrench:u("path",{d:"M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"}),game:u("path",{d:"M7 9h10a4 4 0 0 1 4 4v1a3 3 0 0 1-5.4 1.8L14.5 14h-5l-1.1 1.8A3 3 0 0 1 3 14v-1a4 4 0 0 1 4-4zM8 11.5v3M6.5 13h3M15.5 12.5h.01M17.5 14h.01"}),dumbbell:u("path",{d:"M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10"}),ticket:u("path",{d:"M4 7.5h16v3a1.5 1.5 0 0 0 0 3v3H4v-3a1.5 1.5 0 0 0 0-3zM14 7.5v9"}),lotus:u("path",{d:"M12 19c-4 0-7-2.5-7.5-6 2.6 0 4.8 1 6 2.6M12 19c4 0 7-2.5 7.5-6-2.6 0-4.8 1-6 2.6M12 19c-1.8-2-2.5-4.3-2-7 .5-2.4 1.2-4 2-5.5.8 1.5 1.5 3.1 2 5.5.5 2.7-.2 5-2 7z"}),grad:u("path",{d:"M2.5 9.5 12 5l9.5 4.5L12 14zM6.5 11.5V16c1.5 1.5 3.5 2.2 5.5 2.2s4-.7 5.5-2.2v-4.5M21.5 9.5V14"}),calendar:u(K,{children:[u("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2"}),u("path",{d:"M16 2v4M8 2v4M3 10h18"})]})};function X({name:n,size:e,class:t=""}){return u("svg",{class:`ic ${t}`,viewBox:"0 0 24 24","aria-hidden":"true",style:e?{width:e,height:e}:void 0,children:yu[n]||yu.dots})}const mg={...Object.fromEntries(Uo.map(n=>[n.fa,n.icon])),"fa-basket-shopping":"bag","fa-shopping-basket":"bag","fa-shopping-bag":"bag","fa-scissors":"beauty","fa-bus":"train","fa-mobile-screen-button":"mobile","fa-tv":"film","fa-receipt":"bill","fa-arrow-down":"down","fa-credit-card":"card"},gg=n=>mg[n]||"bill";let Cd={};try{Cd=Object.assign({"./brand-icons/adidas.js":()=>N(()=>import("./adidas-BFStthNF.js"),[]),"./brand-icons/adobe.js":()=>N(()=>import("./adobe-DVsy-5v7.js"),[]),"./brand-icons/airasia.js":()=>N(()=>import("./airasia-CrX-Wo8m.js"),[]),"./brand-icons/airbnb.js":()=>N(()=>import("./airbnb-Cbhk9IRm.js"),[]),"./brand-icons/aliexpress.js":()=>N(()=>import("./aliexpress-C7Fut5Pv.js"),[]),"./brand-icons/amazon.js":()=>N(()=>import("./amazon-CE_vqqMO.js"),[]),"./brand-icons/americanexpress.js":()=>N(()=>import("./americanexpress-CR4kUFKX.js"),[]),"./brand-icons/anthropic.js":()=>N(()=>import("./anthropic-CtOESTBn.js"),[]),"./brand-icons/apple.js":()=>N(()=>import("./apple-DQyrqi12.js"),[]),"./brand-icons/applemusic.js":()=>N(()=>import("./applemusic-BrRrMIij.js"),[]),"./brand-icons/applepay.js":()=>N(()=>import("./applepay-9Xr-TPlj.js"),[]),"./brand-icons/bmw.js":()=>N(()=>import("./bmw-DUfdtu5i.js"),[]),"./brand-icons/boots.js":()=>N(()=>import("./boots-DHKV8zUU.js"),[]),"./brand-icons/burgerking.js":()=>N(()=>import("./burgerking-sO9DRM_Y.js"),[]),"./brand-icons/canva.js":()=>N(()=>import("./canva-2sjRryIN.js"),[]),"./brand-icons/claude.js":()=>N(()=>import("./claude-DIOmB7mL.js"),[]),"./brand-icons/coursera.js":()=>N(()=>import("./coursera-osog-YAy.js"),[]),"./brand-icons/discord.js":()=>N(()=>import("./discord-BCvBrKcf.js"),[]),"./brand-icons/dropbox.js":()=>N(()=>import("./dropbox-DDDezJAq.js"),[]),"./brand-icons/duolingo.js":()=>N(()=>import("./duolingo-C51AbWwW.js"),[]),"./brand-icons/epicgames.js":()=>N(()=>import("./epicgames-CLU38Wl3.js"),[]),"./brand-icons/expedia.js":()=>N(()=>import("./expedia-CnFVrTVT.js"),[]),"./brand-icons/expressvpn.js":()=>N(()=>import("./expressvpn-lg98L813.js"),[]),"./brand-icons/facebook.js":()=>N(()=>import("./facebook-DVxFB6lG.js"),[]),"./brand-icons/figma.js":()=>N(()=>import("./figma-BvSNmEK5.js"),[]),"./brand-icons/foodpanda.js":()=>N(()=>import("./foodpanda-mCNdPjBQ.js"),[]),"./brand-icons/github.js":()=>N(()=>import("./github-CugS4z52.js"),[]),"./brand-icons/google.js":()=>N(()=>import("./google-BOeWiJEc.js"),[]),"./brand-icons/googlecloud.js":()=>N(()=>import("./googlecloud-Cu0q9mrt.js"),[]),"./brand-icons/googledrive.js":()=>N(()=>import("./googledrive-DJRS2uJI.js"),[]),"./brand-icons/googlegemini.js":()=>N(()=>import("./googlegemini-Ban1TaY7.js"),[]),"./brand-icons/googlepay.js":()=>N(()=>import("./googlepay-d4D0YCZv.js"),[]),"./brand-icons/googleplay.js":()=>N(()=>import("./googleplay-DSYmKzy-.js"),[]),"./brand-icons/grab.js":()=>N(()=>import("./grab-C5n4U66f.js"),[]),"./brand-icons/handm.js":()=>N(()=>import("./handm-BrkydCya.js"),[]),"./brand-icons/hbo.js":()=>N(()=>import("./hbo-Xi3Ga0Ag.js"),[]),"./brand-icons/honda.js":()=>N(()=>import("./honda-B3MvvqC_.js"),[]),"./brand-icons/hotelsdotcom.js":()=>N(()=>import("./hotelsdotcom-gf0EbR2R.js"),[]),"./brand-icons/huawei.js":()=>N(()=>import("./huawei-Ce-BjWiW.js"),[]),"./brand-icons/icloud.js":()=>N(()=>import("./icloud-k5g80BhN.js"),[]),"./brand-icons/ikea.js":()=>N(()=>import("./ikea-DlA-oA_M.js"),[]),"./brand-icons/instagram.js":()=>N(()=>import("./instagram-CsdKzdLT.js"),[]),"./brand-icons/jcb.js":()=>N(()=>import("./jcb-CgtLIRZ7.js"),[]),"./brand-icons/kfc.js":()=>N(()=>import("./kfc-B288Vwqr.js"),[]),"./brand-icons/line.js":()=>N(()=>import("./line-BoNSQUC3.js"),[]),"./brand-icons/linkedin.js":()=>N(()=>import("./linkedin-BhyiVVvo.js"),[]),"./brand-icons/mastercard.js":()=>N(()=>import("./mastercard-CVUa-KQc.js"),[]),"./brand-icons/mazda.js":()=>N(()=>import("./mazda-DCLcb_dq.js"),[]),"./brand-icons/mcdonalds.js":()=>N(()=>import("./mcdonalds-BPA871I9.js"),[]),"./brand-icons/mercedes.js":()=>N(()=>import("./mercedes-AbDC0bVz.js"),[]),"./brand-icons/messenger.js":()=>N(()=>import("./messenger-CaDRAr-b.js"),[]),"./brand-icons/mitsubishi.js":()=>N(()=>import("./mitsubishi-DnsdlJzq.js"),[]),"./brand-icons/netflix.js":()=>N(()=>import("./netflix-BQQvNjqW.js"),[]),"./brand-icons/nike.js":()=>N(()=>import("./nike-CQqk4eLe.js"),[]),"./brand-icons/nintendoswitch.js":()=>N(()=>import("./nintendoswitch-DabqU0av.js"),[]),"./brand-icons/nissan.js":()=>N(()=>import("./nissan-ByAdzwv7.js"),[]),"./brand-icons/nordvpn.js":()=>N(()=>import("./nordvpn-8Y1Pe2Cy.js"),[]),"./brand-icons/notion.js":()=>N(()=>import("./notion-D0FaaC_S.js"),[]),"./brand-icons/openai.js":()=>N(()=>import("./openai-CvQEFKhM.js"),[]),"./brand-icons/oppo.js":()=>N(()=>import("./oppo-CtZkq0iL.js"),[]),"./brand-icons/patreon.js":()=>N(()=>import("./patreon-Cgi1AMep.js"),[]),"./brand-icons/paypal.js":()=>N(()=>import("./paypal-klZJXRR5.js"),[]),"./brand-icons/perplexity.js":()=>N(()=>import("./perplexity-ZTjoHRA0.js"),[]),"./brand-icons/pinterest.js":()=>N(()=>import("./pinterest-CKr7QArU.js"),[]),"./brand-icons/playstation.js":()=>N(()=>import("./playstation-CTfIUaqK.js"),[]),"./brand-icons/primevideo.js":()=>N(()=>import("./primevideo-Byl7UFA-.js"),[]),"./brand-icons/roblox.js":()=>N(()=>import("./roblox-_F2R7ZKS.js"),[]),"./brand-icons/samsung.js":()=>N(()=>import("./samsung-B_t_liHH.js"),[]),"./brand-icons/shell.js":()=>N(()=>import("./shell-BIpGpjau.js"),[]),"./brand-icons/shopee.js":()=>N(()=>import("./shopee-Bs2iWnxz.js"),[]),"./brand-icons/slack.js":()=>N(()=>import("./slack-75zySf2G.js"),[]),"./brand-icons/snapchat.js":()=>N(()=>import("./snapchat-CPiEDscF.js"),[]),"./brand-icons/soundcloud.js":()=>N(()=>import("./soundcloud-BBH8gZHV.js"),[]),"./brand-icons/spotify.js":()=>N(()=>import("./spotify-B_qVdDhj.js"),[]),"./brand-icons/starbucks.js":()=>N(()=>import("./starbucks-DF2cwUqt.js"),[]),"./brand-icons/steam.js":()=>N(()=>import("./steam-CS1KFeMC.js"),[]),"./brand-icons/suzuki.js":()=>N(()=>import("./suzuki-TLXQdY_a.js"),[]),"./brand-icons/telegram.js":()=>N(()=>import("./telegram-Bj1cRE8S.js"),[]),"./brand-icons/tesla.js":()=>N(()=>import("./tesla-Bch3k-t6.js"),[]),"./brand-icons/tidal.js":()=>N(()=>import("./tidal-UWumJdzo.js"),[]),"./brand-icons/tiktok.js":()=>N(()=>import("./tiktok-wkIpYuJU.js"),[]),"./brand-icons/toyota.js":()=>N(()=>import("./toyota-Dy60P9dg.js"),[]),"./brand-icons/tripadvisor.js":()=>N(()=>import("./tripadvisor-DD1XuwRQ.js"),[]),"./brand-icons/tripdotcom.js":()=>N(()=>import("./tripdotcom-C2ph0l9V.js"),[]),"./brand-icons/twitch.js":()=>N(()=>import("./twitch-BkTzJ-pQ.js"),[]),"./brand-icons/uber.js":()=>N(()=>import("./uber-C_GI5I78.js"),[]),"./brand-icons/ubereats.js":()=>N(()=>import("./ubereats-BOutM2TN.js"),[]),"./brand-icons/udemy.js":()=>N(()=>import("./udemy-CCkTko6L.js"),[]),"./brand-icons/uniqlo.js":()=>N(()=>import("./uniqlo-BRPwj_dP.js"),[]),"./brand-icons/visa.js":()=>N(()=>import("./visa-DU-4OIJV.js"),[]),"./brand-icons/whatsapp.js":()=>N(()=>import("./whatsapp-qy7qRrjE.js"),[]),"./brand-icons/wise.js":()=>N(()=>import("./wise-DdBiRZhN.js"),[]),"./brand-icons/x.js":()=>N(()=>import("./x-CG_DUqJq.js"),[]),"./brand-icons/xiaomi.js":()=>N(()=>import("./xiaomi-D5HYuHGY.js"),[]),"./brand-icons/youtube.js":()=>N(()=>import("./youtube-1Fc4bTfZ.js"),[]),"./brand-icons/youtubemusic.js":()=>N(()=>import("./youtubemusic-DYGvrmqP.js"),[]),"./brand-icons/zara.js":()=>N(()=>import("./zara-BVgS0uKm.js"),[]),"./brand-icons/zoom.js":()=>N(()=>import("./zoom-CNAWINv7.js"),[])})}catch{}const mo={},vu={},za=new Set;function _g(n){if(mo[n]||vu[n])return;const e=Cd[`./brand-icons/${n}.js`];e&&(vu[n]=e().then(t=>{mo[n]=t.default,za.forEach(r=>r())}).catch(()=>{}))}function yg(n){const[,e]=ie(0);return _e(()=>{if(!n||mo[n])return;const t=()=>e(r=>r+1);return za.add(t),_g(n),()=>za.delete(t)},[n]),n?mo[n]:null}function vg({b:n,size:e,name:t}){const r=yg(n.si);if(n.text){const s=/[ก-๙]/.test(n.text)?Math.ceil(n.text.replace(/[ิีึืุูั่้๊๋็์]/g,"").length*.75):n.text.length,i=Math.round(e*(s>5?.21:s>3?.26:.32));return u("b",{class:"brand-wm",style:{fontSize:i},children:n.text})}if(r){const s=Math.round(e*.58);return u("svg",{viewBox:"0 0 24 24",width:s,height:s,"aria-hidden":"true",children:u("path",{d:r,fill:n.fg})})}return u(X,{name:n.icon||t,size:Math.round(e*.5)})}function Eg({desc:n,name:e,size:t=40,iconSize:r}){const s=ug(n);if(!s)return u("span",{class:"ico",style:t!==40?{width:t,height:t}:void 0,children:u(X,{name:e,size:r})});const i={width:t,height:t,background:s.bg,color:s.fg,borderRadius:s.round?"50%":Math.round(t*.3)};return s.ring&&(i.boxShadow="inset 0 0 0 1.5px #e3e8f5"),u("span",{class:"ico brand",style:i,"aria-hidden":"true",children:u(vg,{b:s,size:t,name:e})})}function Eu({size:n=24}){return u("svg",{viewBox:"0 0 64 64",width:n,height:n,"aria-hidden":"true",style:{flex:"none"},children:[u("rect",{width:"64",height:"64",rx:"18",fill:"#2343c9"}),u("path",{d:"M19 13h26v38l-4.3-3-4.4 3-4.3-3-4.3 3-4.4-3-4.3 3z",fill:"#ffffff"}),u("path",{d:"M32 16v31",stroke:"#2343c9","stroke-width":"3","stroke-dasharray":"3.5 3.5"}),u("rect",{x:"22.5",y:"22",width:"7",height:"4",rx:"2",fill:"#ffc23d"}),u("rect",{x:"34.5",y:"22",width:"7",height:"4",rx:"2",fill:"#ffc23d"})]})}function Rs({size:n=88,label:e=""}){return u("div",{class:"ld-wrap",role:"status","aria-live":"polite",children:[u("svg",{class:"ld",viewBox:"0 0 64 64",width:n,height:n,"aria-hidden":"true",children:[u("rect",{width:"64",height:"64",rx:"18",fill:"#2343c9"}),u("g",{class:"ld-l",children:[u("path",{d:"M19 13h13v35l-4.3 3-4.4-3-4.3 3z",fill:"#ffffff"}),u("rect",{x:"22.5",y:"22",width:"7",height:"4",rx:"2",fill:"#ffc23d",class:"ld-pill"})]}),u("g",{class:"ld-r",children:[u("path",{d:"M32 13h13v38l-4.3-3-4.4 3-4.3-3z",fill:"#ffffff"}),u("rect",{x:"34.5",y:"22",width:"7",height:"4",rx:"2",fill:"#ffc23d",class:"ld-pill"})]}),u("path",{class:"ld-cut",d:"M32 16v31",stroke:"#2343c9","stroke-width":"3","stroke-dasharray":"3.5 3.5"})]}),e?u("p",{class:"ld-t",children:e}):null]})}var bu={};/**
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
 */const Dd=function(n){const e=[];let t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},bg=function(n){const e=[];let t=0,r=0;for(;t<n.length;){const s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=n[t++],a=n[t++],c=n[t++],l=((s&7)<<18|(i&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=n[t++],a=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},Md={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){const i=n[s],a=s+1<n.length,c=a?n[s+1]:0,l=s+2<n.length,d=l?n[s+2]:0,f=i>>2,g=(i&3)<<4|c>>4;let m=(c&15)<<2|d>>6,b=d&63;l||(b=64,a||(m=64)),r.push(t[f],t[g],t[m],t[b])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Dd(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):bg(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){const i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;const d=s<n.length?t[n.charAt(s)]:64;++s;const g=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||d==null||g==null)throw new wg;const m=i<<2|c>>4;if(r.push(m),d!==64){const b=c<<4&240|d>>2;if(r.push(b),g!==64){const k=d<<6&192|g;r.push(k)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}};class wg extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Tg=function(n){const e=Dd(n);return Md.encodeByteArray(e,!0)},Vd=function(n){return Tg(n).replace(/\./g,"")},Nd=function(n){try{return Md.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function Ig(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Ag=()=>Ig().__FIREBASE_DEFAULTS__,Sg=()=>{if(typeof process>"u"||typeof bu>"u")return;const n=bu.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Rg=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=n&&Nd(n[1]);return e&&JSON.parse(e)},Bo=()=>{try{return Ag()||Sg()||Rg()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},kg=n=>{var e,t;return(t=(e=Bo())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Od=()=>{var n;return(n=Bo())===null||n===void 0?void 0:n.config},Ld=n=>{var e;return(e=Bo())===null||e===void 0?void 0:e[`_${n}`]};/**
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
 */class Pg{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}}/**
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
 */function ut(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Cg(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ut())}function Dg(){var n;const e=(n=Bo())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Mg(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Vg(){const n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Ng(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Og(){const n=ut();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Lg(){return!Dg()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function xg(){try{return typeof indexedDB=="object"}catch{return!1}}function Fg(){return new Promise((n,e)=>{try{let t=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}/**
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
 */const Ug="FirebaseError";class vn extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=Ug,Object.setPrototypeOf(this,vn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,si.prototype.create)}}class si{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){const r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?Bg(i,r):"Error",c=`${this.serviceName}: ${a} (${s}).`;return new vn(s,c,r)}}function Bg(n,e){return n.replace($g,(t,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const $g=/\{\$([^}]+)}/g;function jg(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function zs(n,e){if(n===e)return!0;const t=Object.keys(n),r=Object.keys(e);for(const s of t){if(!r.includes(s))return!1;const i=n[s],a=e[s];if(wu(i)&&wu(a)){if(!zs(i,a))return!1}else if(i!==a)return!1}for(const s of r)if(!t.includes(s))return!1;return!0}function wu(n){return n!==null&&typeof n=="object"}/**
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
 */function ii(n){const e=[];for(const[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function zg(n,e){const t=new qg(n,e);return t.subscribe.bind(t)}class qg{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");Wg(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=Ia),s.error===void 0&&(s.error=Ia),s.complete===void 0&&(s.complete=Ia);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Wg(n,e){if(typeof n!="object"||n===null)return!1;for(const t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Ia(){}/**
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
 */function qe(n){return n&&n._delegate?n._delegate:n}class br{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const pr="[DEFAULT]";/**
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
 */class Hg{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const r=new Pg;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;const r=this.normalizeInstanceIdentifier(e?.identifier),s=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Kg(e))try{this.getOrInitializeService({instanceIdentifier:pr})}catch{}for(const[t,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=pr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=pr){return this.instances.has(e)}getOptions(e=pr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(const[i,a]of this.instancesDeferred.entries()){const c=this.normalizeInstanceIdentifier(i);r===c&&a.resolve(s)}return s}onInit(e,t){var r;const s=this.normalizeInstanceIdentifier(t),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);const a=this.instances.get(s);return a&&e(a,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){const r=this.onInitCallbacks.get(t);if(r)for(const s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:Gg(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=pr){return this.component?this.component.multipleInstances?e:pr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Gg(n){return n===pr?void 0:n}function Kg(n){return n.instantiationMode==="EAGER"}/**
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
 */class Qg{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Hg(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var he;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(he||(he={}));const Yg={debug:he.DEBUG,verbose:he.VERBOSE,info:he.INFO,warn:he.WARN,error:he.ERROR,silent:he.SILENT},Xg=he.INFO,Jg={[he.DEBUG]:"log",[he.VERBOSE]:"log",[he.INFO]:"info",[he.WARN]:"warn",[he.ERROR]:"error"},Zg=(n,e,...t)=>{if(e<n.logLevel)return;const r=new Date().toISOString(),s=Jg[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Pc{constructor(e){this.name=e,this._logLevel=Xg,this._logHandler=Zg,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in he))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Yg[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,he.DEBUG,...e),this._logHandler(this,he.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,he.VERBOSE,...e),this._logHandler(this,he.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,he.INFO,...e),this._logHandler(this,he.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,he.WARN,...e),this._logHandler(this,he.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,he.ERROR,...e),this._logHandler(this,he.ERROR,...e)}}const e_=(n,e)=>e.some(t=>n instanceof t);let Tu,Iu;function t_(){return Tu||(Tu=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function n_(){return Iu||(Iu=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const xd=new WeakMap,qa=new WeakMap,Fd=new WeakMap,Aa=new WeakMap,Cc=new WeakMap;function r_(n){const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",a)},i=()=>{t(Un(n.result)),s()},a=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&xd.set(t,n)}).catch(()=>{}),Cc.set(e,n),e}function s_(n){if(qa.has(n))return;const e=new Promise((t,r)=>{const s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",a),n.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",a),n.addEventListener("abort",a)});qa.set(n,e)}let Wa={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return qa.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Fd.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Un(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function i_(n){Wa=n(Wa)}function o_(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const r=n.call(Sa(this),e,...t);return Fd.set(r,e.sort?e.sort():[e]),Un(r)}:n_().includes(n)?function(...e){return n.apply(Sa(this),e),Un(xd.get(this))}:function(...e){return Un(n.apply(Sa(this),e))}}function a_(n){return typeof n=="function"?o_(n):(n instanceof IDBTransaction&&s_(n),e_(n,t_())?new Proxy(n,Wa):n)}function Un(n){if(n instanceof IDBRequest)return r_(n);if(Aa.has(n))return Aa.get(n);const e=a_(n);return e!==n&&(Aa.set(n,e),Cc.set(e,n)),e}const Sa=n=>Cc.get(n);function c_(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){const a=indexedDB.open(n,e),c=Un(a);return r&&a.addEventListener("upgradeneeded",l=>{r(Un(a.result),l.oldVersion,l.newVersion,Un(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}const l_=["get","getKey","getAll","getAllKeys","count"],u_=["put","add","delete","clear"],Ra=new Map;function Au(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Ra.get(e))return Ra.get(e);const t=e.replace(/FromIndex$/,""),r=e!==t,s=u_.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||l_.includes(t)))return;const i=async function(a,...c){const l=this.transaction(a,s?"readwrite":"readonly");let d=l.store;return r&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),s&&l.done]))[0]};return Ra.set(e,i),i}i_(n=>({...n,get:(e,t,r)=>Au(e,t)||n.get(e,t,r),has:(e,t)=>!!Au(e,t)||n.has(e,t)}));/**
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
 */class h_{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(d_(t)){const r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}}function d_(n){const e=n.getComponent();return e?.type==="VERSION"}const Ha="@firebase/app",Su="0.10.13";/**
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
 */const fn=new Pc("@firebase/app"),f_="@firebase/app-compat",p_="@firebase/analytics-compat",m_="@firebase/analytics",g_="@firebase/app-check-compat",__="@firebase/app-check",y_="@firebase/auth",v_="@firebase/auth-compat",E_="@firebase/database",b_="@firebase/data-connect",w_="@firebase/database-compat",T_="@firebase/functions",I_="@firebase/functions-compat",A_="@firebase/installations",S_="@firebase/installations-compat",R_="@firebase/messaging",k_="@firebase/messaging-compat",P_="@firebase/performance",C_="@firebase/performance-compat",D_="@firebase/remote-config",M_="@firebase/remote-config-compat",V_="@firebase/storage",N_="@firebase/storage-compat",O_="@firebase/firestore",L_="@firebase/vertexai-preview",x_="@firebase/firestore-compat",F_="firebase",U_="10.14.1";/**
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
 */const Ga="[DEFAULT]",B_={[Ha]:"fire-core",[f_]:"fire-core-compat",[m_]:"fire-analytics",[p_]:"fire-analytics-compat",[__]:"fire-app-check",[g_]:"fire-app-check-compat",[y_]:"fire-auth",[v_]:"fire-auth-compat",[E_]:"fire-rtdb",[b_]:"fire-data-connect",[w_]:"fire-rtdb-compat",[T_]:"fire-fn",[I_]:"fire-fn-compat",[A_]:"fire-iid",[S_]:"fire-iid-compat",[R_]:"fire-fcm",[k_]:"fire-fcm-compat",[P_]:"fire-perf",[C_]:"fire-perf-compat",[D_]:"fire-rc",[M_]:"fire-rc-compat",[V_]:"fire-gcs",[N_]:"fire-gcs-compat",[O_]:"fire-fst",[x_]:"fire-fst-compat",[L_]:"fire-vertex","fire-js":"fire-js",[F_]:"fire-js-all"};/**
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
 */const go=new Map,$_=new Map,Ka=new Map;function Ru(n,e){try{n.container.addComponent(e)}catch(t){fn.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Yr(n){const e=n.name;if(Ka.has(e))return fn.debug(`There were multiple attempts to register component ${e}.`),!1;Ka.set(e,n);for(const t of go.values())Ru(t,n);for(const t of $_.values())Ru(t,n);return!0}function Dc(n,e){const t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function an(n){return n.settings!==void 0}/**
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
 */const j_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Bn=new si("app","Firebase",j_);/**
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
 */class z_{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new br("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Bn.create("app-deleted",{appName:this._name})}}/**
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
 */const ss=U_;function Ud(n,e={}){let t=n;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Ga,automaticDataCollectionEnabled:!1},e),s=r.name;if(typeof s!="string"||!s)throw Bn.create("bad-app-name",{appName:String(s)});if(t||(t=Od()),!t)throw Bn.create("no-options");const i=go.get(s);if(i){if(zs(t,i.options)&&zs(r,i.config))return i;throw Bn.create("duplicate-app",{appName:s})}const a=new Qg(s);for(const l of Ka.values())a.addComponent(l);const c=new z_(t,r,a);return go.set(s,c),c}function q_(n=Ga){const e=go.get(n);if(!e&&n===Ga&&Od())return Ud();if(!e)throw Bn.create("no-app",{appName:n});return e}function $n(n,e,t){var r;let s=(r=B_[n])!==null&&r!==void 0?r:n;t&&(s+=`-${t}`);const i=s.match(/\s|\//),a=e.match(/\s|\//);if(i||a){const c=[`Unable to register library "${s}" with version "${e}":`];i&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),fn.warn(c.join(" "));return}Yr(new br(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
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
 */const W_="firebase-heartbeat-database",H_=1,qs="firebase-heartbeat-store";let ka=null;function Bd(){return ka||(ka=c_(W_,H_,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(qs)}catch(t){console.warn(t)}}}}).catch(n=>{throw Bn.create("idb-open",{originalErrorMessage:n.message})})),ka}async function G_(n){try{const t=(await Bd()).transaction(qs),r=await t.objectStore(qs).get($d(n));return await t.done,r}catch(e){if(e instanceof vn)fn.warn(e.message);else{const t=Bn.create("idb-get",{originalErrorMessage:e?.message});fn.warn(t.message)}}}async function ku(n,e){try{const r=(await Bd()).transaction(qs,"readwrite");await r.objectStore(qs).put(e,$d(n)),await r.done}catch(t){if(t instanceof vn)fn.warn(t.message);else{const r=Bn.create("idb-set",{originalErrorMessage:t?.message});fn.warn(r.message)}}}function $d(n){return`${n.name}!${n.options.appId}`}/**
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
 */const K_=1024,Q_=30*24*60*60*1e3;class Y_{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new J_(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Pu();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(a=>a.date===i)?void 0:(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(a=>{const c=new Date(a.date).valueOf();return Date.now()-c<=Q_}),this._storage.overwrite(this._heartbeatsCache))}catch(r){fn.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const t=Pu(),{heartbeatsToSend:r,unsentEntries:s}=X_(this._heartbeatsCache.heartbeats),i=Vd(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return fn.warn(t),""}}}function Pu(){return new Date().toISOString().substring(0,10)}function X_(n,e=K_){const t=[];let r=n.slice();for(const s of n){const i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),Cu(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Cu(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}class J_{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return xg()?Fg().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await G_(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return ku(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){const s=await this.read();return ku(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function Cu(n){return Vd(JSON.stringify({version:2,heartbeats:n})).length}/**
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
 */function Z_(n){Yr(new br("platform-logger",e=>new h_(e),"PRIVATE")),Yr(new br("heartbeat",e=>new Y_(e),"PRIVATE")),$n(Ha,Su,n),$n(Ha,Su,"esm2017"),$n("fire-js","")}Z_("");var ey="firebase",ty="10.14.1";/**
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
 */$n(ey,ty,"app");var Du=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var _r,jd;(function(){var n;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(S,E){function w(){}w.prototype=E.prototype,S.D=E.prototype,S.prototype=new w,S.prototype.constructor=S,S.C=function(I,T,R){for(var _=Array(arguments.length-2),ce=2;ce<arguments.length;ce++)_[ce-2]=arguments[ce];return E.prototype[T].apply(I,_)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(S,E,w){w||(w=0);var I=Array(16);if(typeof E=="string")for(var T=0;16>T;++T)I[T]=E.charCodeAt(w++)|E.charCodeAt(w++)<<8|E.charCodeAt(w++)<<16|E.charCodeAt(w++)<<24;else for(T=0;16>T;++T)I[T]=E[w++]|E[w++]<<8|E[w++]<<16|E[w++]<<24;E=S.g[0],w=S.g[1],T=S.g[2];var R=S.g[3],_=E+(R^w&(T^R))+I[0]+3614090360&4294967295;E=w+(_<<7&4294967295|_>>>25),_=R+(T^E&(w^T))+I[1]+3905402710&4294967295,R=E+(_<<12&4294967295|_>>>20),_=T+(w^R&(E^w))+I[2]+606105819&4294967295,T=R+(_<<17&4294967295|_>>>15),_=w+(E^T&(R^E))+I[3]+3250441966&4294967295,w=T+(_<<22&4294967295|_>>>10),_=E+(R^w&(T^R))+I[4]+4118548399&4294967295,E=w+(_<<7&4294967295|_>>>25),_=R+(T^E&(w^T))+I[5]+1200080426&4294967295,R=E+(_<<12&4294967295|_>>>20),_=T+(w^R&(E^w))+I[6]+2821735955&4294967295,T=R+(_<<17&4294967295|_>>>15),_=w+(E^T&(R^E))+I[7]+4249261313&4294967295,w=T+(_<<22&4294967295|_>>>10),_=E+(R^w&(T^R))+I[8]+1770035416&4294967295,E=w+(_<<7&4294967295|_>>>25),_=R+(T^E&(w^T))+I[9]+2336552879&4294967295,R=E+(_<<12&4294967295|_>>>20),_=T+(w^R&(E^w))+I[10]+4294925233&4294967295,T=R+(_<<17&4294967295|_>>>15),_=w+(E^T&(R^E))+I[11]+2304563134&4294967295,w=T+(_<<22&4294967295|_>>>10),_=E+(R^w&(T^R))+I[12]+1804603682&4294967295,E=w+(_<<7&4294967295|_>>>25),_=R+(T^E&(w^T))+I[13]+4254626195&4294967295,R=E+(_<<12&4294967295|_>>>20),_=T+(w^R&(E^w))+I[14]+2792965006&4294967295,T=R+(_<<17&4294967295|_>>>15),_=w+(E^T&(R^E))+I[15]+1236535329&4294967295,w=T+(_<<22&4294967295|_>>>10),_=E+(T^R&(w^T))+I[1]+4129170786&4294967295,E=w+(_<<5&4294967295|_>>>27),_=R+(w^T&(E^w))+I[6]+3225465664&4294967295,R=E+(_<<9&4294967295|_>>>23),_=T+(E^w&(R^E))+I[11]+643717713&4294967295,T=R+(_<<14&4294967295|_>>>18),_=w+(R^E&(T^R))+I[0]+3921069994&4294967295,w=T+(_<<20&4294967295|_>>>12),_=E+(T^R&(w^T))+I[5]+3593408605&4294967295,E=w+(_<<5&4294967295|_>>>27),_=R+(w^T&(E^w))+I[10]+38016083&4294967295,R=E+(_<<9&4294967295|_>>>23),_=T+(E^w&(R^E))+I[15]+3634488961&4294967295,T=R+(_<<14&4294967295|_>>>18),_=w+(R^E&(T^R))+I[4]+3889429448&4294967295,w=T+(_<<20&4294967295|_>>>12),_=E+(T^R&(w^T))+I[9]+568446438&4294967295,E=w+(_<<5&4294967295|_>>>27),_=R+(w^T&(E^w))+I[14]+3275163606&4294967295,R=E+(_<<9&4294967295|_>>>23),_=T+(E^w&(R^E))+I[3]+4107603335&4294967295,T=R+(_<<14&4294967295|_>>>18),_=w+(R^E&(T^R))+I[8]+1163531501&4294967295,w=T+(_<<20&4294967295|_>>>12),_=E+(T^R&(w^T))+I[13]+2850285829&4294967295,E=w+(_<<5&4294967295|_>>>27),_=R+(w^T&(E^w))+I[2]+4243563512&4294967295,R=E+(_<<9&4294967295|_>>>23),_=T+(E^w&(R^E))+I[7]+1735328473&4294967295,T=R+(_<<14&4294967295|_>>>18),_=w+(R^E&(T^R))+I[12]+2368359562&4294967295,w=T+(_<<20&4294967295|_>>>12),_=E+(w^T^R)+I[5]+4294588738&4294967295,E=w+(_<<4&4294967295|_>>>28),_=R+(E^w^T)+I[8]+2272392833&4294967295,R=E+(_<<11&4294967295|_>>>21),_=T+(R^E^w)+I[11]+1839030562&4294967295,T=R+(_<<16&4294967295|_>>>16),_=w+(T^R^E)+I[14]+4259657740&4294967295,w=T+(_<<23&4294967295|_>>>9),_=E+(w^T^R)+I[1]+2763975236&4294967295,E=w+(_<<4&4294967295|_>>>28),_=R+(E^w^T)+I[4]+1272893353&4294967295,R=E+(_<<11&4294967295|_>>>21),_=T+(R^E^w)+I[7]+4139469664&4294967295,T=R+(_<<16&4294967295|_>>>16),_=w+(T^R^E)+I[10]+3200236656&4294967295,w=T+(_<<23&4294967295|_>>>9),_=E+(w^T^R)+I[13]+681279174&4294967295,E=w+(_<<4&4294967295|_>>>28),_=R+(E^w^T)+I[0]+3936430074&4294967295,R=E+(_<<11&4294967295|_>>>21),_=T+(R^E^w)+I[3]+3572445317&4294967295,T=R+(_<<16&4294967295|_>>>16),_=w+(T^R^E)+I[6]+76029189&4294967295,w=T+(_<<23&4294967295|_>>>9),_=E+(w^T^R)+I[9]+3654602809&4294967295,E=w+(_<<4&4294967295|_>>>28),_=R+(E^w^T)+I[12]+3873151461&4294967295,R=E+(_<<11&4294967295|_>>>21),_=T+(R^E^w)+I[15]+530742520&4294967295,T=R+(_<<16&4294967295|_>>>16),_=w+(T^R^E)+I[2]+3299628645&4294967295,w=T+(_<<23&4294967295|_>>>9),_=E+(T^(w|~R))+I[0]+4096336452&4294967295,E=w+(_<<6&4294967295|_>>>26),_=R+(w^(E|~T))+I[7]+1126891415&4294967295,R=E+(_<<10&4294967295|_>>>22),_=T+(E^(R|~w))+I[14]+2878612391&4294967295,T=R+(_<<15&4294967295|_>>>17),_=w+(R^(T|~E))+I[5]+4237533241&4294967295,w=T+(_<<21&4294967295|_>>>11),_=E+(T^(w|~R))+I[12]+1700485571&4294967295,E=w+(_<<6&4294967295|_>>>26),_=R+(w^(E|~T))+I[3]+2399980690&4294967295,R=E+(_<<10&4294967295|_>>>22),_=T+(E^(R|~w))+I[10]+4293915773&4294967295,T=R+(_<<15&4294967295|_>>>17),_=w+(R^(T|~E))+I[1]+2240044497&4294967295,w=T+(_<<21&4294967295|_>>>11),_=E+(T^(w|~R))+I[8]+1873313359&4294967295,E=w+(_<<6&4294967295|_>>>26),_=R+(w^(E|~T))+I[15]+4264355552&4294967295,R=E+(_<<10&4294967295|_>>>22),_=T+(E^(R|~w))+I[6]+2734768916&4294967295,T=R+(_<<15&4294967295|_>>>17),_=w+(R^(T|~E))+I[13]+1309151649&4294967295,w=T+(_<<21&4294967295|_>>>11),_=E+(T^(w|~R))+I[4]+4149444226&4294967295,E=w+(_<<6&4294967295|_>>>26),_=R+(w^(E|~T))+I[11]+3174756917&4294967295,R=E+(_<<10&4294967295|_>>>22),_=T+(E^(R|~w))+I[2]+718787259&4294967295,T=R+(_<<15&4294967295|_>>>17),_=w+(R^(T|~E))+I[9]+3951481745&4294967295,S.g[0]=S.g[0]+E&4294967295,S.g[1]=S.g[1]+(T+(_<<21&4294967295|_>>>11))&4294967295,S.g[2]=S.g[2]+T&4294967295,S.g[3]=S.g[3]+R&4294967295}r.prototype.u=function(S,E){E===void 0&&(E=S.length);for(var w=E-this.blockSize,I=this.B,T=this.h,R=0;R<E;){if(T==0)for(;R<=w;)s(this,S,R),R+=this.blockSize;if(typeof S=="string"){for(;R<E;)if(I[T++]=S.charCodeAt(R++),T==this.blockSize){s(this,I),T=0;break}}else for(;R<E;)if(I[T++]=S[R++],T==this.blockSize){s(this,I),T=0;break}}this.h=T,this.o+=E},r.prototype.v=function(){var S=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);S[0]=128;for(var E=1;E<S.length-8;++E)S[E]=0;var w=8*this.o;for(E=S.length-8;E<S.length;++E)S[E]=w&255,w/=256;for(this.u(S),S=Array(16),E=w=0;4>E;++E)for(var I=0;32>I;I+=8)S[w++]=this.g[E]>>>I&255;return S};function i(S,E){var w=c;return Object.prototype.hasOwnProperty.call(w,S)?w[S]:w[S]=E(S)}function a(S,E){this.h=E;for(var w=[],I=!0,T=S.length-1;0<=T;T--){var R=S[T]|0;I&&R==E||(w[T]=R,I=!1)}this.g=w}var c={};function l(S){return-128<=S&&128>S?i(S,function(E){return new a([E|0],0>E?-1:0)}):new a([S|0],0>S?-1:0)}function d(S){if(isNaN(S)||!isFinite(S))return g;if(0>S)return A(d(-S));for(var E=[],w=1,I=0;S>=w;I++)E[I]=S/w|0,w*=4294967296;return new a(E,0)}function f(S,E){if(S.length==0)throw Error("number format error: empty string");if(E=E||10,2>E||36<E)throw Error("radix out of range: "+E);if(S.charAt(0)=="-")return A(f(S.substring(1),E));if(0<=S.indexOf("-"))throw Error('number format error: interior "-" character');for(var w=d(Math.pow(E,8)),I=g,T=0;T<S.length;T+=8){var R=Math.min(8,S.length-T),_=parseInt(S.substring(T,T+R),E);8>R?(R=d(Math.pow(E,R)),I=I.j(R).add(d(_))):(I=I.j(w),I=I.add(d(_)))}return I}var g=l(0),m=l(1),b=l(16777216);n=a.prototype,n.m=function(){if(M(this))return-A(this).m();for(var S=0,E=1,w=0;w<this.g.length;w++){var I=this.i(w);S+=(0<=I?I:4294967296+I)*E,E*=4294967296}return S},n.toString=function(S){if(S=S||10,2>S||36<S)throw Error("radix out of range: "+S);if(k(this))return"0";if(M(this))return"-"+A(this).toString(S);for(var E=d(Math.pow(S,6)),w=this,I="";;){var T=W(w,E).g;w=x(w,T.j(E));var R=((0<w.g.length?w.g[0]:w.h)>>>0).toString(S);if(w=T,k(w))return R+I;for(;6>R.length;)R="0"+R;I=R+I}},n.i=function(S){return 0>S?0:S<this.g.length?this.g[S]:this.h};function k(S){if(S.h!=0)return!1;for(var E=0;E<S.g.length;E++)if(S.g[E]!=0)return!1;return!0}function M(S){return S.h==-1}n.l=function(S){return S=x(this,S),M(S)?-1:k(S)?0:1};function A(S){for(var E=S.g.length,w=[],I=0;I<E;I++)w[I]=~S.g[I];return new a(w,~S.h).add(m)}n.abs=function(){return M(this)?A(this):this},n.add=function(S){for(var E=Math.max(this.g.length,S.g.length),w=[],I=0,T=0;T<=E;T++){var R=I+(this.i(T)&65535)+(S.i(T)&65535),_=(R>>>16)+(this.i(T)>>>16)+(S.i(T)>>>16);I=_>>>16,R&=65535,_&=65535,w[T]=_<<16|R}return new a(w,w[w.length-1]&-2147483648?-1:0)};function x(S,E){return S.add(A(E))}n.j=function(S){if(k(this)||k(S))return g;if(M(this))return M(S)?A(this).j(A(S)):A(A(this).j(S));if(M(S))return A(this.j(A(S)));if(0>this.l(b)&&0>S.l(b))return d(this.m()*S.m());for(var E=this.g.length+S.g.length,w=[],I=0;I<2*E;I++)w[I]=0;for(I=0;I<this.g.length;I++)for(var T=0;T<S.g.length;T++){var R=this.i(I)>>>16,_=this.i(I)&65535,ce=S.i(T)>>>16,ue=S.i(T)&65535;w[2*I+2*T]+=_*ue,O(w,2*I+2*T),w[2*I+2*T+1]+=R*ue,O(w,2*I+2*T+1),w[2*I+2*T+1]+=_*ce,O(w,2*I+2*T+1),w[2*I+2*T+2]+=R*ce,O(w,2*I+2*T+2)}for(I=0;I<E;I++)w[I]=w[2*I+1]<<16|w[2*I];for(I=E;I<2*E;I++)w[I]=0;return new a(w,0)};function O(S,E){for(;(S[E]&65535)!=S[E];)S[E+1]+=S[E]>>>16,S[E]&=65535,E++}function $(S,E){this.g=S,this.h=E}function W(S,E){if(k(E))throw Error("division by zero");if(k(S))return new $(g,g);if(M(S))return E=W(A(S),E),new $(A(E.g),A(E.h));if(M(E))return E=W(S,A(E)),new $(A(E.g),E.h);if(30<S.g.length){if(M(S)||M(E))throw Error("slowDivide_ only works with positive integers.");for(var w=m,I=E;0>=I.l(S);)w=Y(w),I=Y(I);var T=G(w,1),R=G(I,1);for(I=G(I,2),w=G(w,2);!k(I);){var _=R.add(I);0>=_.l(S)&&(T=T.add(w),R=_),I=G(I,1),w=G(w,1)}return E=x(S,T.j(E)),new $(T,E)}for(T=g;0<=S.l(E);){for(w=Math.max(1,Math.floor(S.m()/E.m())),I=Math.ceil(Math.log(w)/Math.LN2),I=48>=I?1:Math.pow(2,I-48),R=d(w),_=R.j(E);M(_)||0<_.l(S);)w-=I,R=d(w),_=R.j(E);k(R)&&(R=m),T=T.add(R),S=x(S,_)}return new $(T,S)}n.A=function(S){return W(this,S).h},n.and=function(S){for(var E=Math.max(this.g.length,S.g.length),w=[],I=0;I<E;I++)w[I]=this.i(I)&S.i(I);return new a(w,this.h&S.h)},n.or=function(S){for(var E=Math.max(this.g.length,S.g.length),w=[],I=0;I<E;I++)w[I]=this.i(I)|S.i(I);return new a(w,this.h|S.h)},n.xor=function(S){for(var E=Math.max(this.g.length,S.g.length),w=[],I=0;I<E;I++)w[I]=this.i(I)^S.i(I);return new a(w,this.h^S.h)};function Y(S){for(var E=S.g.length+1,w=[],I=0;I<E;I++)w[I]=S.i(I)<<1|S.i(I-1)>>>31;return new a(w,S.h)}function G(S,E){var w=E>>5;E%=32;for(var I=S.g.length-w,T=[],R=0;R<I;R++)T[R]=0<E?S.i(R+w)>>>E|S.i(R+w+1)<<32-E:S.i(R+w);return new a(T,S.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,jd=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=d,a.fromString=f,_r=a}).apply(typeof Du<"u"?Du:typeof self<"u"?self:typeof window<"u"?window:{});var Fi=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var zd,Ms,qd,Ji,Qa,Wd,Hd,Gd;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,h,p){return o==Array.prototype||o==Object.prototype||(o[h]=p.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Fi=="object"&&Fi];for(var h=0;h<o.length;++h){var p=o[h];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var r=t(this);function s(o,h){if(h)e:{var p=r;o=o.split(".");for(var y=0;y<o.length-1;y++){var P=o[y];if(!(P in p))break e;p=p[P]}o=o[o.length-1],y=p[o],h=h(y),h!=y&&h!=null&&e(p,o,{configurable:!0,writable:!0,value:h})}}function i(o,h){o instanceof String&&(o+="");var p=0,y=!1,P={next:function(){if(!y&&p<o.length){var C=p++;return{value:h(C,o[C]),done:!1}}return y=!0,{done:!0,value:void 0}}};return P[Symbol.iterator]=function(){return P},P}s("Array.prototype.values",function(o){return o||function(){return i(this,function(h,p){return p})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var a=a||{},c=this||self;function l(o){var h=typeof o;return h=h!="object"?h:o?Array.isArray(o)?"array":h:"null",h=="array"||h=="object"&&typeof o.length=="number"}function d(o){var h=typeof o;return h=="object"&&o!=null||h=="function"}function f(o,h,p){return o.call.apply(o.bind,arguments)}function g(o,h,p){if(!o)throw Error();if(2<arguments.length){var y=Array.prototype.slice.call(arguments,2);return function(){var P=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(P,y),o.apply(h,P)}}return function(){return o.apply(h,arguments)}}function m(o,h,p){return m=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:g,m.apply(null,arguments)}function b(o,h){var p=Array.prototype.slice.call(arguments,1);return function(){var y=p.slice();return y.push.apply(y,arguments),o.apply(this,y)}}function k(o,h){function p(){}p.prototype=h.prototype,o.aa=h.prototype,o.prototype=new p,o.prototype.constructor=o,o.Qb=function(y,P,C){for(var B=Array(arguments.length-2),be=2;be<arguments.length;be++)B[be-2]=arguments[be];return h.prototype[P].apply(y,B)}}function M(o){const h=o.length;if(0<h){const p=Array(h);for(let y=0;y<h;y++)p[y]=o[y];return p}return[]}function A(o,h){for(let p=1;p<arguments.length;p++){const y=arguments[p];if(l(y)){const P=o.length||0,C=y.length||0;o.length=P+C;for(let B=0;B<C;B++)o[P+B]=y[B]}else o.push(y)}}class x{constructor(h,p){this.i=h,this.j=p,this.h=0,this.g=null}get(){let h;return 0<this.h?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function O(o){return/^[\s\xa0]*$/.test(o)}function $(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function W(o){return W[" "](o),o}W[" "]=function(){};var Y=$().indexOf("Gecko")!=-1&&!($().toLowerCase().indexOf("webkit")!=-1&&$().indexOf("Edge")==-1)&&!($().indexOf("Trident")!=-1||$().indexOf("MSIE")!=-1)&&$().indexOf("Edge")==-1;function G(o,h,p){for(const y in o)h.call(p,o[y],y,o)}function S(o,h){for(const p in o)h.call(void 0,o[p],p,o)}function E(o){const h={};for(const p in o)h[p]=o[p];return h}const w="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function I(o,h){let p,y;for(let P=1;P<arguments.length;P++){y=arguments[P];for(p in y)o[p]=y[p];for(let C=0;C<w.length;C++)p=w[C],Object.prototype.hasOwnProperty.call(y,p)&&(o[p]=y[p])}}function T(o){var h=1;o=o.split(":");const p=[];for(;0<h&&o.length;)p.push(o.shift()),h--;return o.length&&p.push(o.join(":")),p}function R(o){c.setTimeout(()=>{throw o},0)}function _(){var o=Ot;let h=null;return o.g&&(h=o.g,o.g=o.g.next,o.g||(o.h=null),h.next=null),h}class ce{constructor(){this.h=this.g=null}add(h,p){const y=ue.get();y.set(h,p),this.h?this.h.next=y:this.g=y,this.h=y}}var ue=new x(()=>new Ye,o=>o.reset());class Ye{constructor(){this.next=this.g=this.h=null}set(h,p){this.h=h,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let Oe,rt=!1,Ot=new ce,It=()=>{const o=c.Promise.resolve(void 0);Oe=()=>{o.then(j)}};var j=()=>{for(var o;o=_();){try{o.h.call(o.g)}catch(p){R(p)}var h=ue;h.j(o),100>h.h&&(h.h++,o.next=h.g,h.g=o)}rt=!1};function ee(){this.s=this.s,this.C=this.C}ee.prototype.s=!1,ee.prototype.ma=function(){this.s||(this.s=!0,this.N())},ee.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function oe(o,h){this.type=o,this.g=this.target=h,this.defaultPrevented=!1}oe.prototype.h=function(){this.defaultPrevented=!0};var ae=function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,h=Object.defineProperty({},"passive",{get:function(){o=!0}});try{const p=()=>{};c.addEventListener("test",p,h),c.removeEventListener("test",p,h)}catch{}return o}();function gt(o,h){if(oe.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var p=this.type=o.type,y=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=h,h=o.relatedTarget){if(Y){e:{try{W(h.nodeName);var P=!0;break e}catch{}P=!1}P||(h=null)}}else p=="mouseover"?h=o.fromElement:p=="mouseout"&&(h=o.toElement);this.relatedTarget=h,y?(this.clientX=y.clientX!==void 0?y.clientX:y.pageX,this.clientY=y.clientY!==void 0?y.clientY:y.pageY,this.screenX=y.screenX||0,this.screenY=y.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:We[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&gt.aa.h.call(this)}}k(gt,oe);var We={2:"touch",3:"pen",4:"mouse"};gt.prototype.h=function(){gt.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var ve="closure_listenable_"+(1e6*Math.random()|0),st=0;function it(o,h,p,y,P){this.listener=o,this.proxy=null,this.src=h,this.type=p,this.capture=!!y,this.ha=P,this.key=++st,this.da=this.fa=!1}function Dt(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function Yt(o){this.src=o,this.g={},this.h=0}Yt.prototype.add=function(o,h,p,y,P){var C=o.toString();o=this.g[C],o||(o=this.g[C]=[],this.h++);var B=Jn(o,h,y,P);return-1<B?(h=o[B],p||(h.fa=!1)):(h=new it(h,this.src,C,!!y,P),h.fa=p,o.push(h)),h};function Xn(o,h){var p=h.type;if(p in o.g){var y=o.g[p],P=Array.prototype.indexOf.call(y,h,void 0),C;(C=0<=P)&&Array.prototype.splice.call(y,P,1),C&&(Dt(h),o.g[p].length==0&&(delete o.g[p],o.h--))}}function Jn(o,h,p,y){for(var P=0;P<o.length;++P){var C=o[P];if(!C.da&&C.listener==h&&C.capture==!!p&&C.ha==y)return P}return-1}var Dr="closure_lm_"+(1e6*Math.random()|0),Zn={};function Ei(o,h,p,y,P){if(Array.isArray(h)){for(var C=0;C<h.length;C++)Ei(o,h[C],p,y,P);return null}return p=wi(p),o&&o[ve]?o.K(h,p,d(y)?!!y.capture:!1,P):bi(o,h,p,!1,y,P)}function bi(o,h,p,y,P,C){if(!h)throw Error("Invalid event type");var B=d(P)?!!P.capture:!!P,be=tr(o);if(be||(o[Dr]=be=new Yt(o)),p=be.add(h,p,y,B,C),p.proxy)return p;if(y=Re(),p.proxy=y,y.src=o,y.listener=p,o.addEventListener)ae||(P=B),P===void 0&&(P=!1),o.addEventListener(h.toString(),y,P);else if(o.attachEvent)o.attachEvent(He(h.toString()),y);else if(o.addListener&&o.removeListener)o.addListener(y);else throw Error("addEventListener and attachEvent are unavailable.");return p}function Re(){function o(p){return h.call(o.src,o.listener,p)}const h=er;return o}function En(o,h,p,y,P){if(Array.isArray(h))for(var C=0;C<h.length;C++)En(o,h[C],p,y,P);else y=d(y)?!!y.capture:!!y,p=wi(p),o&&o[ve]?(o=o.i,h=String(h).toString(),h in o.g&&(C=o.g[h],p=Jn(C,p,y,P),-1<p&&(Dt(C[p]),Array.prototype.splice.call(C,p,1),C.length==0&&(delete o.g[h],o.h--)))):o&&(o=tr(o))&&(h=o.g[h.toString()],o=-1,h&&(o=Jn(h,p,y,P)),(p=-1<o?h[o]:null)&&Te(p))}function Te(o){if(typeof o!="number"&&o&&!o.da){var h=o.src;if(h&&h[ve])Xn(h.i,o);else{var p=o.type,y=o.proxy;h.removeEventListener?h.removeEventListener(p,y,o.capture):h.detachEvent?h.detachEvent(He(p),y):h.addListener&&h.removeListener&&h.removeListener(y),(p=tr(h))?(Xn(p,o),p.h==0&&(p.src=null,h[Dr]=null)):Dt(o)}}}function He(o){return o in Zn?Zn[o]:Zn[o]="on"+o}function er(o,h){if(o.da)o=!0;else{h=new gt(h,this);var p=o.listener,y=o.ha||o.src;o.fa&&Te(o),o=p.call(y,h)}return o}function tr(o){return o=o[Dr],o instanceof Yt?o:null}var Mr="__closure_events_fn_"+(1e9*Math.random()>>>0);function wi(o){return typeof o=="function"?o:(o[Mr]||(o[Mr]=function(h){return o.handleEvent(h)}),o[Mr])}function Ie(){ee.call(this),this.i=new Yt(this),this.M=this,this.F=null}k(Ie,ee),Ie.prototype[ve]=!0,Ie.prototype.removeEventListener=function(o,h,p,y){En(this,o,h,p,y)};function ke(o,h){var p,y=o.F;if(y)for(p=[];y;y=y.F)p.push(y);if(o=o.M,y=h.type||h,typeof h=="string")h=new oe(h,o);else if(h instanceof oe)h.target=h.target||o;else{var P=h;h=new oe(y,o),I(h,P)}if(P=!0,p)for(var C=p.length-1;0<=C;C--){var B=h.g=p[C];P=Le(B,y,!0,h)&&P}if(B=h.g=o,P=Le(B,y,!0,h)&&P,P=Le(B,y,!1,h)&&P,p)for(C=0;C<p.length;C++)B=h.g=p[C],P=Le(B,y,!1,h)&&P}Ie.prototype.N=function(){if(Ie.aa.N.call(this),this.i){var o=this.i,h;for(h in o.g){for(var p=o.g[h],y=0;y<p.length;y++)Dt(p[y]);delete o.g[h],o.h--}}this.F=null},Ie.prototype.K=function(o,h,p,y){return this.i.add(String(o),h,!1,p,y)},Ie.prototype.L=function(o,h,p,y){return this.i.add(String(o),h,!0,p,y)};function Le(o,h,p,y){if(h=o.i.g[String(h)],!h)return!0;h=h.concat();for(var P=!0,C=0;C<h.length;++C){var B=h[C];if(B&&!B.da&&B.capture==p){var be=B.listener,Xe=B.ha||B.src;B.fa&&Xn(o.i,B),P=be.call(Xe,y)!==!1&&P}}return P&&!y.defaultPrevented}function ht(o,h,p){if(typeof o=="function")p&&(o=m(o,p));else if(o&&typeof o.handleEvent=="function")o=m(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(h)?-1:c.setTimeout(o,h||0)}function Vr(o){o.g=ht(()=>{o.g=null,o.i&&(o.i=!1,Vr(o))},o.l);const h=o.h;o.h=null,o.m.apply(null,h)}class Nr extends ee{constructor(h,p){super(),this.m=h,this.l=p,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:Vr(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ee(o){ee.call(this),this.h=o,this.g={}}k(Ee,ee);var Xt=[];function us(o){G(o.g,function(h,p){this.g.hasOwnProperty(p)&&Te(h)},o),o.g={}}Ee.prototype.N=function(){Ee.aa.N.call(this),us(this)},Ee.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var bn=c.JSON.stringify,Ti=c.JSON.parse,ma=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function Lt(){}Lt.prototype.h=null;function hs(o){return o.h||(o.h=o.i())}function _t(){}var Mt={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function wn(){oe.call(this,"d")}k(wn,oe);function nr(){oe.call(this,"c")}k(nr,oe);var xt={},Ii=null;function Jt(){return Ii=Ii||new Ie}xt.La="serverreachability";function Tn(o){oe.call(this,xt.La,o)}k(Tn,oe);function In(o){const h=Jt();ke(h,new Tn(h))}xt.STAT_EVENT="statevent";function te(o,h){oe.call(this,xt.STAT_EVENT,o),this.stat=h}k(te,oe);function Ge(o){const h=Jt();ke(h,new te(h,o))}xt.Ma="timingevent";function Ft(o,h){oe.call(this,xt.Ma,o),this.size=h}k(Ft,oe);function rr(o,h){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},h)}function An(){this.g=!0}An.prototype.xa=function(){this.g=!1};function sr(o,h,p,y,P,C){o.info(function(){if(o.g)if(C)for(var B="",be=C.split("&"),Xe=0;Xe<be.length;Xe++){var me=be[Xe].split("=");if(1<me.length){var ot=me[0];me=me[1];var at=ot.split("_");B=2<=at.length&&at[1]=="type"?B+(ot+"="+me+"&"):B+(ot+"=redacted&")}}else B=null;else B=C;return"XMLHTTP REQ ("+y+") [attempt "+P+"]: "+h+`
`+p+`
`+B})}function ds(o,h,p,y,P,C,B){o.info(function(){return"XMLHTTP RESP ("+y+") [ attempt "+P+"]: "+h+`
`+p+`
`+C+" "+B})}function Ut(o,h,p,y){o.info(function(){return"XMLHTTP TEXT ("+h+"): "+fs(o,p)+(y?" "+y:"")})}function Ai(o,h){o.info(function(){return"TIMEOUT: "+h})}An.prototype.info=function(){};function fs(o,h){if(!o.g)return h;if(!h)return null;try{var p=JSON.parse(h);if(p){for(o=0;o<p.length;o++)if(Array.isArray(p[o])){var y=p[o];if(!(2>y.length)){var P=y[1];if(Array.isArray(P)&&!(1>P.length)){var C=P[0];if(C!="noop"&&C!="stop"&&C!="close")for(var B=1;B<P.length;B++)P[B]=""}}}}return bn(p)}catch{return h}}var ir={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},yt={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},ps;function Bt(){}k(Bt,Lt),Bt.prototype.g=function(){return new XMLHttpRequest},Bt.prototype.i=function(){return{}},ps=new Bt;function kt(o,h,p,y){this.j=o,this.i=h,this.l=p,this.R=y||1,this.U=new Ee(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Sn}function Sn(){this.i=null,this.g="",this.h=!1}var ms={},or={};function Or(o,h,p){o.L=1,o.v=ki(rn(h)),o.m=p,o.P=!0,Zt(o,null)}function Zt(o,h){o.F=Date.now(),ar(o),o.A=rn(o.v);var p=o.A,y=o.R;Array.isArray(y)||(y=[String(y)]),xl(p.i,"t",y),o.C=0,p=o.j.J,o.h=new Sn,o.g=tu(o.j,p?h:null,!o.m),0<o.O&&(o.M=new Nr(m(o.Y,o,o.g),o.O)),h=o.U,p=o.g,y=o.ca;var P="readystatechange";Array.isArray(P)||(P&&(Xt[0]=P.toString()),P=Xt);for(var C=0;C<P.length;C++){var B=Ei(p,P[C],y||h.handleEvent,!1,h.h||h);if(!B)break;h.g[B.key]=B}h=o.H?E(o.H):{},o.m?(o.u||(o.u="POST"),h["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,h)):(o.u="GET",o.g.ea(o.A,o.u,null,h)),In(),sr(o.i,o.u,o.A,o.l,o.R,o.m)}kt.prototype.ca=function(o){o=o.target;const h=this.M;h&&sn(o)==3?h.j():this.Y(o)},kt.prototype.Y=function(o){try{if(o==this.g)e:{const at=sn(this.g);var h=this.g.Ba();const Fr=this.g.Z();if(!(3>at)&&(at!=3||this.g&&(this.h.h||this.g.oa()||ql(this.g)))){this.J||at!=4||h==7||(h==8||0>=Fr?In(3):In(2)),cr(this);var p=this.g.Z();this.X=p;t:if(gs(this)){var y=ql(this.g);o="";var P=y.length,C=sn(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){en(this),kn(this);var B="";break t}this.h.i=new c.TextDecoder}for(h=0;h<P;h++)this.h.h=!0,o+=this.h.i.decode(y[h],{stream:!(C&&h==P-1)});y.length=0,this.h.g+=o,this.C=0,B=this.h.g}else B=this.g.oa();if(this.o=p==200,ds(this.i,this.u,this.A,this.l,this.R,at,p),this.o){if(this.T&&!this.K){t:{if(this.g){var be,Xe=this.g;if((be=Xe.g?Xe.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!O(be)){var me=be;break t}}me=null}if(p=me)Ut(this.i,this.l,p,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,_s(this,p);else{this.o=!1,this.s=3,Ge(12),en(this),kn(this);break e}}if(this.P){p=!0;let Vt;for(;!this.J&&this.C<B.length;)if(Vt=$t(this,B),Vt==or){at==4&&(this.s=4,Ge(14),p=!1),Ut(this.i,this.l,null,"[Incomplete Response]");break}else if(Vt==ms){this.s=4,Ge(15),Ut(this.i,this.l,B,"[Invalid Chunk]"),p=!1;break}else Ut(this.i,this.l,Vt,null),_s(this,Vt);if(gs(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),at!=4||B.length!=0||this.h.h||(this.s=1,Ge(16),p=!1),this.o=this.o&&p,!p)Ut(this.i,this.l,B,"[Invalid Chunked Response]"),en(this),kn(this);else if(0<B.length&&!this.W){this.W=!0;var ot=this.j;ot.g==this&&ot.ba&&!ot.M&&(ot.j.info("Great, no buffering proxy detected. Bytes received: "+B.length),Ea(ot),ot.M=!0,Ge(11))}}else Ut(this.i,this.l,B,null),_s(this,B);at==4&&en(this),this.o&&!this.J&&(at==4?Xl(this.j,this):(this.o=!1,ar(this)))}else Hm(this.g),p==400&&0<B.indexOf("Unknown SID")?(this.s=3,Ge(12)):(this.s=0,Ge(13)),en(this),kn(this)}}}catch{}finally{}};function gs(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function $t(o,h){var p=o.C,y=h.indexOf(`
`,p);return y==-1?or:(p=Number(h.substring(p,y)),isNaN(p)?ms:(y+=1,y+p>h.length?or:(h=h.slice(y,y+p),o.C=y+p,h)))}kt.prototype.cancel=function(){this.J=!0,en(this)};function ar(o){o.S=Date.now()+o.I,Rn(o,o.I)}function Rn(o,h){if(o.B!=null)throw Error("WatchDog timer not null");o.B=rr(m(o.ba,o),h)}function cr(o){o.B&&(c.clearTimeout(o.B),o.B=null)}kt.prototype.ba=function(){this.B=null;const o=Date.now();0<=o-this.S?(Ai(this.i,this.A),this.L!=2&&(In(),Ge(17)),en(this),this.s=2,kn(this)):Rn(this,this.S-o)};function kn(o){o.j.G==0||o.J||Xl(o.j,o)}function en(o){cr(o);var h=o.M;h&&typeof h.ma=="function"&&h.ma(),o.M=null,us(o.U),o.g&&(h=o.g,o.g=null,h.abort(),h.ma())}function _s(o,h){try{var p=o.j;if(p.G!=0&&(p.g==o||v(p.h,o))){if(!o.K&&v(p.h,o)&&p.G==3){try{var y=p.Da.g.parse(h)}catch{y=null}if(Array.isArray(y)&&y.length==3){var P=y;if(P[0]==0){e:if(!p.u){if(p.g)if(p.g.F+3e3<o.F)Ni(p),Mi(p);else break e;va(p),Ge(18)}}else p.za=P[1],0<p.za-p.T&&37500>P[2]&&p.F&&p.v==0&&!p.C&&(p.C=rr(m(p.Za,p),6e3));if(1>=nn(p.h)&&p.ca){try{p.ca()}catch{}p.ca=void 0}}else ur(p,11)}else if((o.K||p.g==o)&&Ni(p),!O(h))for(P=p.Da.g.parse(h),h=0;h<P.length;h++){let me=P[h];if(p.T=me[0],me=me[1],p.G==2)if(me[0]=="c"){p.K=me[1],p.ia=me[2];const ot=me[3];ot!=null&&(p.la=ot,p.j.info("VER="+p.la));const at=me[4];at!=null&&(p.Aa=at,p.j.info("SVER="+p.Aa));const Fr=me[5];Fr!=null&&typeof Fr=="number"&&0<Fr&&(y=1.5*Fr,p.L=y,p.j.info("backChannelRequestTimeoutMs_="+y)),y=p;const Vt=o.g;if(Vt){const Li=Vt.g?Vt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Li){var C=y.h;C.g||Li.indexOf("spdy")==-1&&Li.indexOf("quic")==-1&&Li.indexOf("h2")==-1||(C.j=C.l,C.g=new Set,C.h&&(D(C,C.h),C.h=null))}if(y.D){const ba=Vt.g?Vt.g.getResponseHeader("X-HTTP-Session-Id"):null;ba&&(y.ya=ba,Ae(y.I,y.D,ba))}}p.G=3,p.l&&p.l.ua(),p.ba&&(p.R=Date.now()-o.F,p.j.info("Handshake RTT: "+p.R+"ms")),y=p;var B=o;if(y.qa=eu(y,y.J?y.ia:null,y.W),B.K){U(y.h,B);var be=B,Xe=y.L;Xe&&(be.I=Xe),be.B&&(cr(be),ar(be)),y.g=B}else Ql(y);0<p.i.length&&Vi(p)}else me[0]!="stop"&&me[0]!="close"||ur(p,7);else p.G==3&&(me[0]=="stop"||me[0]=="close"?me[0]=="stop"?ur(p,7):ya(p):me[0]!="noop"&&p.l&&p.l.ta(me),p.v=0)}}In(4)}catch{}}var ga=class{constructor(o,h){this.g=o,this.map=h}};function tn(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function ys(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function nn(o){return o.h?1:o.g?o.g.size:0}function v(o,h){return o.h?o.h==h:o.g?o.g.has(h):!1}function D(o,h){o.g?o.g.add(h):o.h=h}function U(o,h){o.h&&o.h==h?o.h=null:o.g&&o.g.has(h)&&o.g.delete(h)}tn.prototype.cancel=function(){if(this.i=je(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const o of this.g.values())o.cancel();this.g.clear()}};function je(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let h=o.i;for(const p of o.g.values())h=h.concat(p.D);return h}return M(o.i)}function Dm(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(l(o)){for(var h=[],p=o.length,y=0;y<p;y++)h.push(o[y]);return h}h=[],p=0;for(y in o)h[p++]=o[y];return h}function Mm(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(l(o)||typeof o=="string"){var h=[];o=o.length;for(var p=0;p<o;p++)h.push(p);return h}h=[],p=0;for(const y in o)h[p++]=y;return h}}}function Dl(o,h){if(o.forEach&&typeof o.forEach=="function")o.forEach(h,void 0);else if(l(o)||typeof o=="string")Array.prototype.forEach.call(o,h,void 0);else for(var p=Mm(o),y=Dm(o),P=y.length,C=0;C<P;C++)h.call(void 0,y[C],p&&p[C],o)}var Ml=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Vm(o,h){if(o){o=o.split("&");for(var p=0;p<o.length;p++){var y=o[p].indexOf("="),P=null;if(0<=y){var C=o[p].substring(0,y);P=o[p].substring(y+1)}else C=o[p];h(C,P?decodeURIComponent(P.replace(/\+/g," ")):"")}}}function lr(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof lr){this.h=o.h,Si(this,o.j),this.o=o.o,this.g=o.g,Ri(this,o.s),this.l=o.l;var h=o.i,p=new bs;p.i=h.i,h.g&&(p.g=new Map(h.g),p.h=h.h),Vl(this,p),this.m=o.m}else o&&(h=String(o).match(Ml))?(this.h=!1,Si(this,h[1]||"",!0),this.o=vs(h[2]||""),this.g=vs(h[3]||"",!0),Ri(this,h[4]),this.l=vs(h[5]||"",!0),Vl(this,h[6]||"",!0),this.m=vs(h[7]||"")):(this.h=!1,this.i=new bs(null,this.h))}lr.prototype.toString=function(){var o=[],h=this.j;h&&o.push(Es(h,Nl,!0),":");var p=this.g;return(p||h=="file")&&(o.push("//"),(h=this.o)&&o.push(Es(h,Nl,!0),"@"),o.push(encodeURIComponent(String(p)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.s,p!=null&&o.push(":",String(p))),(p=this.l)&&(this.g&&p.charAt(0)!="/"&&o.push("/"),o.push(Es(p,p.charAt(0)=="/"?Lm:Om,!0))),(p=this.i.toString())&&o.push("?",p),(p=this.m)&&o.push("#",Es(p,Fm)),o.join("")};function rn(o){return new lr(o)}function Si(o,h,p){o.j=p?vs(h,!0):h,o.j&&(o.j=o.j.replace(/:$/,""))}function Ri(o,h){if(h){if(h=Number(h),isNaN(h)||0>h)throw Error("Bad port number "+h);o.s=h}else o.s=null}function Vl(o,h,p){h instanceof bs?(o.i=h,Um(o.i,o.h)):(p||(h=Es(h,xm)),o.i=new bs(h,o.h))}function Ae(o,h,p){o.i.set(h,p)}function ki(o){return Ae(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function vs(o,h){return o?h?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Es(o,h,p){return typeof o=="string"?(o=encodeURI(o).replace(h,Nm),p&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function Nm(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Nl=/[#\/\?@]/g,Om=/[#\?:]/g,Lm=/[#\?]/g,xm=/[#\?@]/g,Fm=/#/g;function bs(o,h){this.h=this.g=null,this.i=o||null,this.j=!!h}function Pn(o){o.g||(o.g=new Map,o.h=0,o.i&&Vm(o.i,function(h,p){o.add(decodeURIComponent(h.replace(/\+/g," ")),p)}))}n=bs.prototype,n.add=function(o,h){Pn(this),this.i=null,o=Lr(this,o);var p=this.g.get(o);return p||this.g.set(o,p=[]),p.push(h),this.h+=1,this};function Ol(o,h){Pn(o),h=Lr(o,h),o.g.has(h)&&(o.i=null,o.h-=o.g.get(h).length,o.g.delete(h))}function Ll(o,h){return Pn(o),h=Lr(o,h),o.g.has(h)}n.forEach=function(o,h){Pn(this),this.g.forEach(function(p,y){p.forEach(function(P){o.call(h,P,y,this)},this)},this)},n.na=function(){Pn(this);const o=Array.from(this.g.values()),h=Array.from(this.g.keys()),p=[];for(let y=0;y<h.length;y++){const P=o[y];for(let C=0;C<P.length;C++)p.push(h[y])}return p},n.V=function(o){Pn(this);let h=[];if(typeof o=="string")Ll(this,o)&&(h=h.concat(this.g.get(Lr(this,o))));else{o=Array.from(this.g.values());for(let p=0;p<o.length;p++)h=h.concat(o[p])}return h},n.set=function(o,h){return Pn(this),this.i=null,o=Lr(this,o),Ll(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[h]),this.h+=1,this},n.get=function(o,h){return o?(o=this.V(o),0<o.length?String(o[0]):h):h};function xl(o,h,p){Ol(o,h),0<p.length&&(o.i=null,o.g.set(Lr(o,h),M(p)),o.h+=p.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";const o=[],h=Array.from(this.g.keys());for(var p=0;p<h.length;p++){var y=h[p];const C=encodeURIComponent(String(y)),B=this.V(y);for(y=0;y<B.length;y++){var P=C;B[y]!==""&&(P+="="+encodeURIComponent(String(B[y]))),o.push(P)}}return this.i=o.join("&")};function Lr(o,h){return h=String(h),o.j&&(h=h.toLowerCase()),h}function Um(o,h){h&&!o.j&&(Pn(o),o.i=null,o.g.forEach(function(p,y){var P=y.toLowerCase();y!=P&&(Ol(this,y),xl(this,P,p))},o)),o.j=h}function Bm(o,h){const p=new An;if(c.Image){const y=new Image;y.onload=b(Cn,p,"TestLoadImage: loaded",!0,h,y),y.onerror=b(Cn,p,"TestLoadImage: error",!1,h,y),y.onabort=b(Cn,p,"TestLoadImage: abort",!1,h,y),y.ontimeout=b(Cn,p,"TestLoadImage: timeout",!1,h,y),c.setTimeout(function(){y.ontimeout&&y.ontimeout()},1e4),y.src=o}else h(!1)}function $m(o,h){const p=new An,y=new AbortController,P=setTimeout(()=>{y.abort(),Cn(p,"TestPingServer: timeout",!1,h)},1e4);fetch(o,{signal:y.signal}).then(C=>{clearTimeout(P),C.ok?Cn(p,"TestPingServer: ok",!0,h):Cn(p,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(P),Cn(p,"TestPingServer: error",!1,h)})}function Cn(o,h,p,y,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),y(p)}catch{}}function jm(){this.g=new ma}function zm(o,h,p){const y=p||"";try{Dl(o,function(P,C){let B=P;d(P)&&(B=bn(P)),h.push(y+C+"="+encodeURIComponent(B))})}catch(P){throw h.push(y+"type="+encodeURIComponent("_badmap")),P}}function Pi(o){this.l=o.Ub||null,this.j=o.eb||!1}k(Pi,Lt),Pi.prototype.g=function(){return new Ci(this.l,this.j)},Pi.prototype.i=function(o){return function(){return o}}({});function Ci(o,h){Ie.call(this),this.D=o,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}k(Ci,Ie),n=Ci.prototype,n.open=function(o,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=h,this.readyState=1,Ts(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const h={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(h.body=o),(this.D||c).fetch(new Request(this.A,h)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,ws(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Ts(this)),this.g&&(this.readyState=3,Ts(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Fl(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Fl(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var h=o.value?o.value:new Uint8Array(0);(h=this.v.decode(h,{stream:!o.done}))&&(this.response=this.responseText+=h)}o.done?ws(this):Ts(this),this.readyState==3&&Fl(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,ws(this))},n.Qa=function(o){this.g&&(this.response=o,ws(this))},n.ga=function(){this.g&&ws(this)};function ws(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Ts(o)}n.setRequestHeader=function(o,h){this.u.append(o,h)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";const o=[],h=this.h.entries();for(var p=h.next();!p.done;)p=p.value,o.push(p[0]+": "+p[1]),p=h.next();return o.join(`\r
`)};function Ts(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Ci.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Ul(o){let h="";return G(o,function(p,y){h+=y,h+=":",h+=p,h+=`\r
`}),h}function _a(o,h,p){e:{for(y in p){var y=!1;break e}y=!0}y||(p=Ul(p),typeof o=="string"?p!=null&&encodeURIComponent(String(p)):Ae(o,h,p))}function Me(o){Ie.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}k(Me,Ie);var qm=/^https?$/i,Wm=["POST","PUT"];n=Me.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,h,p,y){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);h=h?h.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():ps.g(),this.v=this.o?hs(this.o):hs(ps),this.g.onreadystatechange=m(this.Ea,this);try{this.B=!0,this.g.open(h,String(o),!0),this.B=!1}catch(C){Bl(this,C);return}if(o=p||"",p=new Map(this.headers),y)if(Object.getPrototypeOf(y)===Object.prototype)for(var P in y)p.set(P,y[P]);else if(typeof y.keys=="function"&&typeof y.get=="function")for(const C of y.keys())p.set(C,y.get(C));else throw Error("Unknown input type for opt_headers: "+String(y));y=Array.from(p.keys()).find(C=>C.toLowerCase()=="content-type"),P=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(Wm,h,void 0))||y||P||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[C,B]of p)this.g.setRequestHeader(C,B);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{zl(this),this.u=!0,this.g.send(o),this.u=!1}catch(C){Bl(this,C)}};function Bl(o,h){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=h,o.m=5,$l(o),Di(o)}function $l(o){o.A||(o.A=!0,ke(o,"complete"),ke(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,ke(this,"complete"),ke(this,"abort"),Di(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Di(this,!0)),Me.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?jl(this):this.bb())},n.bb=function(){jl(this)};function jl(o){if(o.h&&typeof a<"u"&&(!o.v[1]||sn(o)!=4||o.Z()!=2)){if(o.u&&sn(o)==4)ht(o.Ea,0,o);else if(ke(o,"readystatechange"),sn(o)==4){o.h=!1;try{const B=o.Z();e:switch(B){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var p;if(!(p=h)){var y;if(y=B===0){var P=String(o.D).match(Ml)[1]||null;!P&&c.self&&c.self.location&&(P=c.self.location.protocol.slice(0,-1)),y=!qm.test(P?P.toLowerCase():"")}p=y}if(p)ke(o,"complete"),ke(o,"success");else{o.m=6;try{var C=2<sn(o)?o.g.statusText:""}catch{C=""}o.l=C+" ["+o.Z()+"]",$l(o)}}finally{Di(o)}}}}function Di(o,h){if(o.g){zl(o);const p=o.g,y=o.v[0]?()=>{}:null;o.g=null,o.v=null,h||ke(o,"ready");try{p.onreadystatechange=y}catch{}}}function zl(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function sn(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<sn(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var h=this.g.responseText;return o&&h.indexOf(o)==0&&(h=h.substring(o.length)),Ti(h)}};function ql(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Hm(o){const h={};o=(o.g&&2<=sn(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let y=0;y<o.length;y++){if(O(o[y]))continue;var p=T(o[y]);const P=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();const C=h[P]||[];h[P]=C,C.push(p)}S(h,function(y){return y.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Is(o,h,p){return p&&p.internalChannelParams&&p.internalChannelParams[o]||h}function Wl(o){this.Aa=0,this.i=[],this.j=new An,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Is("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Is("baseRetryDelayMs",5e3,o),this.cb=Is("retryDelaySeedMs",1e4,o),this.Wa=Is("forwardChannelMaxRetries",2,o),this.wa=Is("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new tn(o&&o.concurrentRequestLimit),this.Da=new jm,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Wl.prototype,n.la=8,n.G=1,n.connect=function(o,h,p,y){Ge(0),this.W=o,this.H=h||{},p&&y!==void 0&&(this.H.OSID=p,this.H.OAID=y),this.F=this.X,this.I=eu(this,null,this.W),Vi(this)};function ya(o){if(Hl(o),o.G==3){var h=o.U++,p=rn(o.I);if(Ae(p,"SID",o.K),Ae(p,"RID",h),Ae(p,"TYPE","terminate"),As(o,p),h=new kt(o,o.j,h),h.L=2,h.v=ki(rn(p)),p=!1,c.navigator&&c.navigator.sendBeacon)try{p=c.navigator.sendBeacon(h.v.toString(),"")}catch{}!p&&c.Image&&(new Image().src=h.v,p=!0),p||(h.g=tu(h.j,null),h.g.ea(h.v)),h.F=Date.now(),ar(h)}Zl(o)}function Mi(o){o.g&&(Ea(o),o.g.cancel(),o.g=null)}function Hl(o){Mi(o),o.u&&(c.clearTimeout(o.u),o.u=null),Ni(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function Vi(o){if(!ys(o.h)&&!o.s){o.s=!0;var h=o.Ga;Oe||It(),rt||(Oe(),rt=!0),Ot.add(h,o),o.B=0}}function Gm(o,h){return nn(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=h.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=rr(m(o.Ga,o,h),Jl(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;const P=new kt(this,this.j,o);let C=this.o;if(this.S&&(C?(C=E(C),I(C,this.S)):C=this.S),this.m!==null||this.O||(P.H=C,C=null),this.P)e:{for(var h=0,p=0;p<this.i.length;p++){t:{var y=this.i[p];if("__data__"in y.map&&(y=y.map.__data__,typeof y=="string")){y=y.length;break t}y=void 0}if(y===void 0)break;if(h+=y,4096<h){h=p;break e}if(h===4096||p===this.i.length-1){h=p+1;break e}}h=1e3}else h=1e3;h=Kl(this,P,h),p=rn(this.I),Ae(p,"RID",o),Ae(p,"CVER",22),this.D&&Ae(p,"X-HTTP-Session-Id",this.D),As(this,p),C&&(this.O?h="headers="+encodeURIComponent(String(Ul(C)))+"&"+h:this.m&&_a(p,this.m,C)),D(this.h,P),this.Ua&&Ae(p,"TYPE","init"),this.P?(Ae(p,"$req",h),Ae(p,"SID","null"),P.T=!0,Or(P,p,null)):Or(P,p,h),this.G=2}}else this.G==3&&(o?Gl(this,o):this.i.length==0||ys(this.h)||Gl(this))};function Gl(o,h){var p;h?p=h.l:p=o.U++;const y=rn(o.I);Ae(y,"SID",o.K),Ae(y,"RID",p),Ae(y,"AID",o.T),As(o,y),o.m&&o.o&&_a(y,o.m,o.o),p=new kt(o,o.j,p,o.B+1),o.m===null&&(p.H=o.o),h&&(o.i=h.D.concat(o.i)),h=Kl(o,p,1e3),p.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),D(o.h,p),Or(p,y,h)}function As(o,h){o.H&&G(o.H,function(p,y){Ae(h,y,p)}),o.l&&Dl({},function(p,y){Ae(h,y,p)})}function Kl(o,h,p){p=Math.min(o.i.length,p);var y=o.l?m(o.l.Na,o.l,o):null;e:{var P=o.i;let C=-1;for(;;){const B=["count="+p];C==-1?0<p?(C=P[0].g,B.push("ofs="+C)):C=0:B.push("ofs="+C);let be=!0;for(let Xe=0;Xe<p;Xe++){let me=P[Xe].g;const ot=P[Xe].map;if(me-=C,0>me)C=Math.max(0,P[Xe].g-100),be=!1;else try{zm(ot,B,"req"+me+"_")}catch{y&&y(ot)}}if(be){y=B.join("&");break e}}}return o=o.i.splice(0,p),h.D=o,y}function Ql(o){if(!o.g&&!o.u){o.Y=1;var h=o.Fa;Oe||It(),rt||(Oe(),rt=!0),Ot.add(h,o),o.v=0}}function va(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=rr(m(o.Fa,o),Jl(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,Yl(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=rr(m(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Ge(10),Mi(this),Yl(this))};function Ea(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function Yl(o){o.g=new kt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var h=rn(o.qa);Ae(h,"RID","rpc"),Ae(h,"SID",o.K),Ae(h,"AID",o.T),Ae(h,"CI",o.F?"0":"1"),!o.F&&o.ja&&Ae(h,"TO",o.ja),Ae(h,"TYPE","xmlhttp"),As(o,h),o.m&&o.o&&_a(h,o.m,o.o),o.L&&(o.g.I=o.L);var p=o.g;o=o.ia,p.L=1,p.v=ki(rn(h)),p.m=null,p.P=!0,Zt(p,o)}n.Za=function(){this.C!=null&&(this.C=null,Mi(this),va(this),Ge(19))};function Ni(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function Xl(o,h){var p=null;if(o.g==h){Ni(o),Ea(o),o.g=null;var y=2}else if(v(o.h,h))p=h.D,U(o.h,h),y=1;else return;if(o.G!=0){if(h.o)if(y==1){p=h.m?h.m.length:0,h=Date.now()-h.F;var P=o.B;y=Jt(),ke(y,new Ft(y,p)),Vi(o)}else Ql(o);else if(P=h.s,P==3||P==0&&0<h.X||!(y==1&&Gm(o,h)||y==2&&va(o)))switch(p&&0<p.length&&(h=o.h,h.i=h.i.concat(p)),P){case 1:ur(o,5);break;case 4:ur(o,10);break;case 3:ur(o,6);break;default:ur(o,2)}}}function Jl(o,h){let p=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(p*=2),p*h}function ur(o,h){if(o.j.info("Error code "+h),h==2){var p=m(o.fb,o),y=o.Xa;const P=!y;y=new lr(y||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Si(y,"https"),ki(y),P?Bm(y.toString(),p):$m(y.toString(),p)}else Ge(2);o.G=0,o.l&&o.l.sa(h),Zl(o),Hl(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),Ge(2)):(this.j.info("Failed to ping google.com"),Ge(1))};function Zl(o){if(o.G=0,o.ka=[],o.l){const h=je(o.h);(h.length!=0||o.i.length!=0)&&(A(o.ka,h),A(o.ka,o.i),o.h.i.length=0,M(o.i),o.i.length=0),o.l.ra()}}function eu(o,h,p){var y=p instanceof lr?rn(p):new lr(p);if(y.g!="")h&&(y.g=h+"."+y.g),Ri(y,y.s);else{var P=c.location;y=P.protocol,h=h?h+"."+P.hostname:P.hostname,P=+P.port;var C=new lr(null);y&&Si(C,y),h&&(C.g=h),P&&Ri(C,P),p&&(C.l=p),y=C}return p=o.D,h=o.ya,p&&h&&Ae(y,p,h),Ae(y,"VER",o.la),As(o,y),y}function tu(o,h,p){if(h&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return h=o.Ca&&!o.pa?new Me(new Pi({eb:p})):new Me(o.pa),h.Ha(o.J),h}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function nu(){}n=nu.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Oi(){}Oi.prototype.g=function(o,h){return new At(o,h)};function At(o,h){Ie.call(this),this.g=new Wl(h),this.l=o,this.h=h&&h.messageUrlParams||null,o=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(o?o["X-WebChannel-Content-Type"]=h.messageContentType:o={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.va&&(o?o["X-WebChannel-Client-Profile"]=h.va:o={"X-WebChannel-Client-Profile":h.va}),this.g.S=o,(o=h&&h.Sb)&&!O(o)&&(this.g.m=o),this.v=h&&h.supportsCrossDomainXhr||!1,this.u=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!O(h)&&(this.g.D=h,o=this.h,o!==null&&h in o&&(o=this.h,h in o&&delete o[h])),this.j=new xr(this)}k(At,Ie),At.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},At.prototype.close=function(){ya(this.g)},At.prototype.o=function(o){var h=this.g;if(typeof o=="string"){var p={};p.__data__=o,o=p}else this.u&&(p={},p.__data__=bn(o),o=p);h.i.push(new ga(h.Ya++,o)),h.G==3&&Vi(h)},At.prototype.N=function(){this.g.l=null,delete this.j,ya(this.g),delete this.g,At.aa.N.call(this)};function ru(o){wn.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var h=o.__sm__;if(h){e:{for(const p in h){o=p;break e}o=void 0}(this.i=o)&&(o=this.i,h=h!==null&&o in h?h[o]:void 0),this.data=h}else this.data=o}k(ru,wn);function su(){nr.call(this),this.status=1}k(su,nr);function xr(o){this.g=o}k(xr,nu),xr.prototype.ua=function(){ke(this.g,"a")},xr.prototype.ta=function(o){ke(this.g,new ru(o))},xr.prototype.sa=function(o){ke(this.g,new su)},xr.prototype.ra=function(){ke(this.g,"b")},Oi.prototype.createWebChannel=Oi.prototype.g,At.prototype.send=At.prototype.o,At.prototype.open=At.prototype.m,At.prototype.close=At.prototype.close,Gd=function(){return new Oi},Hd=function(){return Jt()},Wd=xt,Qa={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},ir.NO_ERROR=0,ir.TIMEOUT=8,ir.HTTP_ERROR=6,Ji=ir,yt.COMPLETE="complete",qd=yt,_t.EventType=Mt,Mt.OPEN="a",Mt.CLOSE="b",Mt.ERROR="c",Mt.MESSAGE="d",Ie.prototype.listen=Ie.prototype.K,Ms=_t,Me.prototype.listenOnce=Me.prototype.L,Me.prototype.getLastError=Me.prototype.Ka,Me.prototype.getLastErrorCode=Me.prototype.Ba,Me.prototype.getStatus=Me.prototype.Z,Me.prototype.getResponseJson=Me.prototype.Oa,Me.prototype.getResponseText=Me.prototype.oa,Me.prototype.send=Me.prototype.ea,Me.prototype.setWithCredentials=Me.prototype.Ha,zd=Me}).apply(typeof Fi<"u"?Fi:typeof self<"u"?self:typeof window<"u"?window:{});const Mu="@firebase/firestore";/**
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
 */class vt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}vt.UNAUTHENTICATED=new vt(null),vt.GOOGLE_CREDENTIALS=new vt("google-credentials-uid"),vt.FIRST_PARTY=new vt("first-party-uid"),vt.MOCK_USER=new vt("mock-user");/**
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
 */let is="10.14.0";/**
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
 */const wr=new Pc("@firebase/firestore");function ks(){return wr.logLevel}function q(n,...e){if(wr.logLevel<=he.DEBUG){const t=e.map(Mc);wr.debug(`Firestore (${is}): ${n}`,...t)}}function pn(n,...e){if(wr.logLevel<=he.ERROR){const t=e.map(Mc);wr.error(`Firestore (${is}): ${n}`,...t)}}function Ws(n,...e){if(wr.logLevel<=he.WARN){const t=e.map(Mc);wr.warn(`Firestore (${is}): ${n}`,...t)}}function Mc(n){if(typeof n=="string")return n;try{/**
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
 */function Z(n="Unexpected state"){const e=`FIRESTORE (${is}) INTERNAL ASSERTION FAILED: `+n;throw pn(e),new Error(e)}function ye(n,e){n||Z()}function se(n,e){return n}/**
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
 */const V={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class z extends vn{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class hn{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}/**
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
 */class ny{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class ry{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(vt.UNAUTHENTICATED))}shutdown(){}}class sy{constructor(e){this.t=e,this.currentUser=vt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ye(this.o===void 0);let r=this.i;const s=l=>this.i!==r?(r=this.i,t(l)):Promise.resolve();let i=new hn;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new hn,e.enqueueRetryable(()=>s(this.currentUser))};const a=()=>{const l=i;e.enqueueRetryable(async()=>{await l.promise,await s(this.currentUser)})},c=l=>{q("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit(l=>c(l)),setTimeout(()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?c(l):(q("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new hn)}},0),a()}getToken(){const e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(r=>this.i!==e?(q("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ye(typeof r.accessToken=="string"),new ny(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ye(e===null||typeof e=="string"),new vt(e)}}class iy{constructor(e,t,r){this.l=e,this.h=t,this.P=r,this.type="FirstParty",this.user=vt.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class oy{constructor(e,t,r){this.l=e,this.h=t,this.P=r}getToken(){return Promise.resolve(new iy(this.l,this.h,this.P))}start(e,t){e.enqueueRetryable(()=>t(vt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class ay{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class cy{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,t){ye(this.o===void 0);const r=i=>{i.error!=null&&q("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const a=i.token!==this.R;return this.R=i.token,q("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{q("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.A.getImmediate({optional:!0});i?s(i):q("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(ye(typeof t.token=="string"),this.R=t.token,new ay(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function ly(n){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}/**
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
 */class Kd{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=Math.floor(256/e.length)*e.length;let r="";for(;r.length<20;){const s=ly(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%e.length))}return r}}function ge(n,e){return n<e?-1:n>e?1:0}function Xr(n,e,t){return n.length===e.length&&n.every((r,s)=>t(r,e[s]))}/**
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
 */class ze{constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new z(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new z(V.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<-62135596800)throw new z(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new z(V.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return ze.fromMillis(Date.now())}static fromDate(e){return ze.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*t));return new ze(t,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?ge(this.nanoseconds,e.nanoseconds):ge(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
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
 */class Hs{constructor(e,t,r){t===void 0?t=0:t>e.length&&Z(),r===void 0?r=e.length-t:r>e.length-t&&Z(),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return Hs.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Hs?e.forEach(r=>{t.push(r)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const r=Math.min(e.length,t.length);for(let s=0;s<r;s++){const i=e.get(s),a=t.get(s);if(i<a)return-1;if(i>a)return 1}return e.length<t.length?-1:e.length>t.length?1:0}}class Se extends Hs{construct(e,t,r){return new Se(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const r of e){if(r.indexOf("//")>=0)throw new z(V.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter(s=>s.length>0))}return new Se(t)}static emptyPath(){return new Se([])}}const uy=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class et extends Hs{construct(e,t,r){return new et(e,t,r)}static isValidIdentifier(e){return uy.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),et.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new et(["__name__"])}static fromServerFormat(e){const t=[];let r="",s=0;const i=()=>{if(r.length===0)throw new z(V.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""};let a=!1;for(;s<e.length;){const c=e[s];if(c==="\\"){if(s+1===e.length)throw new z(V.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new z(V.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else c==="`"?(a=!a,s++):c!=="."||a?(r+=c,s++):(i(),s++)}if(i(),a)throw new z(V.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new et(t)}static emptyPath(){return new et([])}}/**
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
 */class H{constructor(e){this.path=e}static fromPath(e){return new H(Se.fromString(e))}static fromName(e){return new H(Se.fromString(e).popFirst(5))}static empty(){return new H(Se.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Se.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return Se.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new H(new Se(e.slice()))}}function hy(n,e){const t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=re.fromTimestamp(r===1e9?new ze(t+1,0):new ze(t,r));return new qn(s,H.empty(),e)}function dy(n){return new qn(n.readTime,n.key,-1)}class qn{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new qn(re.min(),H.empty(),-1)}static max(){return new qn(re.max(),H.empty(),-1)}}function fy(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=H.comparator(n.documentKey,e.documentKey),t!==0?t:ge(n.largestBatchId,e.largestBatchId))}/**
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
 */const py="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class my{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function oi(n){if(n.code!==V.FAILED_PRECONDITION||n.message!==py)throw n;q("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class L{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Z(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new L((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{const t=e();return t instanceof L?t:L.resolve(t)}catch(t){return L.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):L.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):L.reject(t)}static resolve(e){return new L((t,r)=>{t(e)})}static reject(e){return new L((t,r)=>{r(e)})}static waitFor(e){return new L((t,r)=>{let s=0,i=0,a=!1;e.forEach(c=>{++s,c.next(()=>{++i,a&&i===s&&t()},l=>r(l))}),a=!0,i===s&&t()})}static or(e){let t=L.resolve(!1);for(const r of e)t=t.next(s=>s?L.resolve(s):r());return t}static forEach(e,t){const r=[];return e.forEach((s,i)=>{r.push(t.call(this,s,i))}),this.waitFor(r)}static mapArray(e,t){return new L((r,s)=>{const i=e.length,a=new Array(i);let c=0;for(let l=0;l<i;l++){const d=l;t(e[d]).next(f=>{a[d]=f,++c,c===i&&r(a)},f=>s(f))}})}static doWhile(e,t){return new L((r,s)=>{const i=()=>{e()===!0?t().next(()=>{i()},s):r()};i()})}}function gy(n){const e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ai(n){return n.name==="IndexedDbTransactionError"}/**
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
 */class Vc{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this.ie(r),this.se=r=>t.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.se&&this.se(e),e}}Vc.oe=-1;function $o(n){return n==null}function _o(n){return n===0&&1/n==-1/0}function _y(n){return typeof n=="number"&&Number.isInteger(n)&&!_o(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}/**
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
 */function Vu(n){let e=0;for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Rr(n,e){for(const t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Qd(n){for(const e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}/**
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
 */class De{constructor(e,t){this.comparator=e,this.root=t||Ze.EMPTY}insert(e,t){return new De(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,Ze.BLACK,null,null))}remove(e){return new De(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ze.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,r)=>(e(t,r),!1))}toString(){const e=[];return this.inorderTraversal((t,r)=>(e.push(`${t}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ui(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ui(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ui(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ui(this.root,e,this.comparator,!0)}}class Ui{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Ze{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??Ze.RED,this.left=s??Ze.EMPTY,this.right=i??Ze.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new Ze(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Ze.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return Ze.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Ze.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Ze.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw Z();const e=this.left.check();if(e!==this.right.check())throw Z();return e+(this.isRed()?0:1)}}Ze.EMPTY=null,Ze.RED=!0,Ze.BLACK=!1;Ze.EMPTY=new class{constructor(){this.size=0}get key(){throw Z()}get value(){throw Z()}get color(){throw Z()}get left(){throw Z()}get right(){throw Z()}copy(e,t,r,s,i){return this}insert(e,t,r){return new Ze(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class tt{constructor(e){this.comparator=e,this.data=new De(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,r)=>(e(t),!1))}forEachInRange(e,t){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Nu(this.data.getIterator())}getIteratorFrom(e){return new Nu(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(r=>{t=t.add(r)}),t}isEqual(e){if(!(e instanceof tt)||this.size!==e.size)return!1;const t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(t=>{e.push(t)}),e}toString(){const e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){const t=new tt(this.comparator);return t.data=e,t}}class Nu{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class St{constructor(e){this.fields=e,e.sort(et.comparator)}static empty(){return new St([])}unionWith(e){let t=new tt(et.comparator);for(const r of this.fields)t=t.add(r);for(const r of e)t=t.add(r);return new St(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Xr(this.fields,e.fields,(t,r)=>t.isEqual(r))}}/**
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
 */class Yd extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class nt{constructor(e){this.binaryString=e}static fromBase64String(e){const t=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Yd("Invalid base64 string: "+i):i}}(e);return new nt(t)}static fromUint8Array(e){const t=function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i}(e);return new nt(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(t){return btoa(t)}(this.binaryString)}toUint8Array(){return function(t){const r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ge(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}nt.EMPTY_BYTE_STRING=new nt("");const yy=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Wn(n){if(ye(!!n),typeof n=="string"){let e=0;const t=yy.exec(n);if(ye(!!t),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Ve(n.seconds),nanos:Ve(n.nanos)}}function Ve(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Tr(n){return typeof n=="string"?nt.fromBase64String(n):nt.fromUint8Array(n)}/**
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
 */function Nc(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="server_timestamp"}function Oc(n){const e=n.mapValue.fields.__previous_value__;return Nc(e)?Oc(e):e}function Gs(n){const e=Wn(n.mapValue.fields.__local_write_time__.timestampValue);return new ze(e.seconds,e.nanos)}/**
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
 */class vy{constructor(e,t,r,s,i,a,c,l,d){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=d}}class Ks{constructor(e,t){this.projectId=e,this.database=t||"(default)"}static empty(){return new Ks("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof Ks&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const Bi={mapValue:{}};function Ir(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Nc(n)?4:by(n)?9007199254740991:Ey(n)?10:11:Z()}function Gt(n,e){if(n===e)return!0;const t=Ir(n);if(t!==Ir(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Gs(n).isEqual(Gs(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const a=Wn(s.timestampValue),c=Wn(i.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos}(n,e);case 5:return n.stringValue===e.stringValue;case 6:return function(s,i){return Tr(s.bytesValue).isEqual(Tr(i.bytesValue))}(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return function(s,i){return Ve(s.geoPointValue.latitude)===Ve(i.geoPointValue.latitude)&&Ve(s.geoPointValue.longitude)===Ve(i.geoPointValue.longitude)}(n,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return Ve(s.integerValue)===Ve(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const a=Ve(s.doubleValue),c=Ve(i.doubleValue);return a===c?_o(a)===_o(c):isNaN(a)&&isNaN(c)}return!1}(n,e);case 9:return Xr(n.arrayValue.values||[],e.arrayValue.values||[],Gt);case 10:case 11:return function(s,i){const a=s.mapValue.fields||{},c=i.mapValue.fields||{};if(Vu(a)!==Vu(c))return!1;for(const l in a)if(a.hasOwnProperty(l)&&(c[l]===void 0||!Gt(a[l],c[l])))return!1;return!0}(n,e);default:return Z()}}function Qs(n,e){return(n.values||[]).find(t=>Gt(t,e))!==void 0}function Jr(n,e){if(n===e)return 0;const t=Ir(n),r=Ir(e);if(t!==r)return ge(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return ge(n.booleanValue,e.booleanValue);case 2:return function(i,a){const c=Ve(i.integerValue||i.doubleValue),l=Ve(a.integerValue||a.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1}(n,e);case 3:return Ou(n.timestampValue,e.timestampValue);case 4:return Ou(Gs(n),Gs(e));case 5:return ge(n.stringValue,e.stringValue);case 6:return function(i,a){const c=Tr(i),l=Tr(a);return c.compareTo(l)}(n.bytesValue,e.bytesValue);case 7:return function(i,a){const c=i.split("/"),l=a.split("/");for(let d=0;d<c.length&&d<l.length;d++){const f=ge(c[d],l[d]);if(f!==0)return f}return ge(c.length,l.length)}(n.referenceValue,e.referenceValue);case 8:return function(i,a){const c=ge(Ve(i.latitude),Ve(a.latitude));return c!==0?c:ge(Ve(i.longitude),Ve(a.longitude))}(n.geoPointValue,e.geoPointValue);case 9:return Lu(n.arrayValue,e.arrayValue);case 10:return function(i,a){var c,l,d,f;const g=i.fields||{},m=a.fields||{},b=(c=g.value)===null||c===void 0?void 0:c.arrayValue,k=(l=m.value)===null||l===void 0?void 0:l.arrayValue,M=ge(((d=b?.values)===null||d===void 0?void 0:d.length)||0,((f=k?.values)===null||f===void 0?void 0:f.length)||0);return M!==0?M:Lu(b,k)}(n.mapValue,e.mapValue);case 11:return function(i,a){if(i===Bi.mapValue&&a===Bi.mapValue)return 0;if(i===Bi.mapValue)return 1;if(a===Bi.mapValue)return-1;const c=i.fields||{},l=Object.keys(c),d=a.fields||{},f=Object.keys(d);l.sort(),f.sort();for(let g=0;g<l.length&&g<f.length;++g){const m=ge(l[g],f[g]);if(m!==0)return m;const b=Jr(c[l[g]],d[f[g]]);if(b!==0)return b}return ge(l.length,f.length)}(n.mapValue,e.mapValue);default:throw Z()}}function Ou(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return ge(n,e);const t=Wn(n),r=Wn(e),s=ge(t.seconds,r.seconds);return s!==0?s:ge(t.nanos,r.nanos)}function Lu(n,e){const t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){const i=Jr(t[s],r[s]);if(i)return i}return ge(t.length,r.length)}function Zr(n){return Ya(n)}function Ya(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?function(t){const r=Wn(t);return`time(${r.seconds},${r.nanos})`}(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?function(t){return Tr(t).toBase64()}(n.bytesValue):"referenceValue"in n?function(t){return H.fromName(t).toString()}(n.referenceValue):"geoPointValue"in n?function(t){return`geo(${t.latitude},${t.longitude})`}(n.geoPointValue):"arrayValue"in n?function(t){let r="[",s=!0;for(const i of t.values||[])s?s=!1:r+=",",r+=Ya(i);return r+"]"}(n.arrayValue):"mapValue"in n?function(t){const r=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const a of r)i?i=!1:s+=",",s+=`${a}:${Ya(t.fields[a])}`;return s+"}"}(n.mapValue):Z()}function xu(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Xa(n){return!!n&&"integerValue"in n}function Lc(n){return!!n&&"arrayValue"in n}function Fu(n){return!!n&&"nullValue"in n}function Uu(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Zi(n){return!!n&&"mapValue"in n}function Ey(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||t===void 0?void 0:t.stringValue)==="__vector__"}function xs(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){const e={mapValue:{fields:{}}};return Rr(n.mapValue.fields,(t,r)=>e.mapValue.fields[t]=xs(r)),e}if(n.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=xs(n.arrayValue.values[t]);return e}return Object.assign({},n)}function by(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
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
 */class Et{constructor(e){this.value=e}static empty(){return new Et({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Zi(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=xs(t)}setAll(e){let t=et.emptyPath(),r={},s=[];e.forEach((a,c)=>{if(!t.isImmediateParentOf(c)){const l=this.getFieldsMap(t);this.applyChanges(l,r,s),r={},s=[],t=c.popLast()}a?r[c.lastSegment()]=xs(a):s.push(c.lastSegment())});const i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){const t=this.field(e.popLast());Zi(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Gt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];Zi(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){Rr(t,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new Et(xs(this.value))}}function Xd(n){const e=[];return Rr(n.fields,(t,r)=>{const s=new et([t]);if(Zi(r)){const i=Xd(r.mapValue).fields;if(i.length===0)e.push(s);else for(const a of i)e.push(s.child(a))}else e.push(s)}),new St(e)}/**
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
 */class lt{constructor(e,t,r,s,i,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=a,this.documentState=c}static newInvalidDocument(e){return new lt(e,0,re.min(),re.min(),re.min(),Et.empty(),0)}static newFoundDocument(e,t,r,s){return new lt(e,1,t,re.min(),r,s,0)}static newNoDocument(e,t){return new lt(e,2,t,re.min(),re.min(),Et.empty(),0)}static newUnknownDocument(e,t){return new lt(e,3,t,re.min(),re.min(),Et.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(re.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Et.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Et.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=re.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof lt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new lt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class yo{constructor(e,t){this.position=e,this.inclusive=t}}function Bu(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){const i=e[s],a=n.position[s];if(i.field.isKeyField()?r=H.comparator(H.fromName(a.referenceValue),t.key):r=Jr(a,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function $u(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!Gt(n.position[t],e.position[t]))return!1;return!0}/**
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
 */class vo{constructor(e,t="asc"){this.field=e,this.dir=t}}function wy(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}/**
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
 */class Jd{}class Be extends Jd{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Iy(e,t,r):t==="array-contains"?new Ry(e,r):t==="in"?new ky(e,r):t==="not-in"?new Py(e,r):t==="array-contains-any"?new Cy(e,r):new Be(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new Ay(e,r):new Sy(e,r)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&this.matchesComparison(Jr(t,this.value)):t!==null&&Ir(this.value)===Ir(t)&&this.matchesComparison(Jr(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Z()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Nt extends Jd{constructor(e,t){super(),this.filters=e,this.op=t,this.ae=null}static create(e,t){return new Nt(e,t)}matches(e){return Zd(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function Zd(n){return n.op==="and"}function ef(n){return Ty(n)&&Zd(n)}function Ty(n){for(const e of n.filters)if(e instanceof Nt)return!1;return!0}function Ja(n){if(n instanceof Be)return n.field.canonicalString()+n.op.toString()+Zr(n.value);if(ef(n))return n.filters.map(e=>Ja(e)).join(",");{const e=n.filters.map(t=>Ja(t)).join(",");return`${n.op}(${e})`}}function tf(n,e){return n instanceof Be?function(r,s){return s instanceof Be&&r.op===s.op&&r.field.isEqual(s.field)&&Gt(r.value,s.value)}(n,e):n instanceof Nt?function(r,s){return s instanceof Nt&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,a,c)=>i&&tf(a,s.filters[c]),!0):!1}(n,e):void Z()}function nf(n){return n instanceof Be?function(t){return`${t.field.canonicalString()} ${t.op} ${Zr(t.value)}`}(n):n instanceof Nt?function(t){return t.op.toString()+" {"+t.getFilters().map(nf).join(" ,")+"}"}(n):"Filter"}class Iy extends Be{constructor(e,t,r){super(e,t,r),this.key=H.fromName(r.referenceValue)}matches(e){const t=H.comparator(e.key,this.key);return this.matchesComparison(t)}}class Ay extends Be{constructor(e,t){super(e,"in",t),this.keys=rf("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class Sy extends Be{constructor(e,t){super(e,"not-in",t),this.keys=rf("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function rf(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map(r=>H.fromName(r.referenceValue))}class Ry extends Be{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Lc(t)&&Qs(t.arrayValue,this.value)}}class ky extends Be{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&Qs(this.value.arrayValue,t)}}class Py extends Be{constructor(e,t){super(e,"not-in",t)}matches(e){if(Qs(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&!Qs(this.value.arrayValue,t)}}class Cy extends Be{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Lc(t)||!t.arrayValue.values)&&t.arrayValue.values.some(r=>Qs(this.value.arrayValue,r))}}/**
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
 */class Dy{constructor(e,t=null,r=[],s=[],i=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=a,this.endAt=c,this.ue=null}}function ju(n,e=null,t=[],r=[],s=null,i=null,a=null){return new Dy(n,e,t,r,s,i,a)}function xc(n){const e=se(n);if(e.ue===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(r=>Ja(r)).join(","),t+="|ob:",t+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),$o(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(r=>Zr(r)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(r=>Zr(r)).join(",")),e.ue=t}return e.ue}function Fc(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!wy(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!tf(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!$u(n.startAt,e.startAt)&&$u(n.endAt,e.endAt)}function Za(n){return H.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}/**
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
 */class ci{constructor(e,t=null,r=[],s=[],i=null,a="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=a,this.startAt=c,this.endAt=l,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function My(n,e,t,r,s,i,a,c){return new ci(n,e,t,r,s,i,a,c)}function jo(n){return new ci(n)}function zu(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function sf(n){return n.collectionGroup!==null}function Fs(n){const e=se(n);if(e.ce===null){e.ce=[];const t=new Set;for(const i of e.explicitOrderBy)e.ce.push(i),t.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new tt(et.comparator);return a.filters.forEach(l=>{l.getFlattenedFilters().forEach(d=>{d.isInequality()&&(c=c.add(d.field))})}),c})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.ce.push(new vo(i,r))}),t.has(et.keyField().canonicalString())||e.ce.push(new vo(et.keyField(),r))}return e.ce}function jt(n){const e=se(n);return e.le||(e.le=Vy(e,Fs(n))),e.le}function Vy(n,e){if(n.limitType==="F")return ju(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new vo(s.field,i)});const t=n.endAt?new yo(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new yo(n.startAt.position,n.startAt.inclusive):null;return ju(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function ec(n,e){const t=n.filters.concat([e]);return new ci(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Eo(n,e,t){return new ci(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function zo(n,e){return Fc(jt(n),jt(e))&&n.limitType===e.limitType}function of(n){return`${xc(jt(n))}|lt:${n.limitType}`}function Ur(n){return`Query(target=${function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map(s=>nf(s)).join(", ")}]`),$o(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map(s=>function(a){return`${a.field.canonicalString()} (${a.dir})`}(s)).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map(s=>Zr(s)).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map(s=>Zr(s)).join(",")),`Target(${r})`}(jt(n))}; limitType=${n.limitType})`}function qo(n,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):H.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(n,e)&&function(r,s){for(const i of Fs(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(n,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(n,e)&&function(r,s){return!(r.startAt&&!function(a,c,l){const d=Bu(a,c,l);return a.inclusive?d<=0:d<0}(r.startAt,Fs(r),s)||r.endAt&&!function(a,c,l){const d=Bu(a,c,l);return a.inclusive?d>=0:d>0}(r.endAt,Fs(r),s))}(n,e)}function Ny(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function af(n){return(e,t)=>{let r=!1;for(const s of Fs(n)){const i=Oy(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function Oy(n,e,t){const r=n.field.isKeyField()?H.comparator(e.key,t.key):function(i,a,c){const l=a.data.field(i),d=c.data.field(i);return l!==null&&d!==null?Jr(l,d):Z()}(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return Z()}}/**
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
 */class os{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Rr(this.inner,(t,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return Qd(this.inner)}size(){return this.innerSize}}/**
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
 */const Ly=new De(H.comparator);function mn(){return Ly}const cf=new De(H.comparator);function Vs(...n){let e=cf;for(const t of n)e=e.insert(t.key,t);return e}function lf(n){let e=cf;return n.forEach((t,r)=>e=e.insert(t,r.overlayedDocument)),e}function mr(){return Us()}function uf(){return Us()}function Us(){return new os(n=>n.toString(),(n,e)=>n.isEqual(e))}const xy=new De(H.comparator),Fy=new tt(H.comparator);function le(...n){let e=Fy;for(const t of n)e=e.add(t);return e}const Uy=new tt(ge);function By(){return Uy}/**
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
 */function Uc(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:_o(e)?"-0":e}}function hf(n){return{integerValue:""+n}}function $y(n,e){return _y(e)?hf(e):Uc(n,e)}/**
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
 */class Wo{constructor(){this._=void 0}}function jy(n,e,t){return n instanceof bo?function(s,i){const a={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Nc(i)&&(i=Oc(i)),i&&(a.fields.__previous_value__=i),{mapValue:a}}(t,e):n instanceof Ys?ff(n,e):n instanceof Xs?pf(n,e):function(s,i){const a=df(s,i),c=qu(a)+qu(s.Pe);return Xa(a)&&Xa(s.Pe)?hf(c):Uc(s.serializer,c)}(n,e)}function zy(n,e,t){return n instanceof Ys?ff(n,e):n instanceof Xs?pf(n,e):t}function df(n,e){return n instanceof wo?function(r){return Xa(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class bo extends Wo{}class Ys extends Wo{constructor(e){super(),this.elements=e}}function ff(n,e){const t=mf(e);for(const r of n.elements)t.some(s=>Gt(s,r))||t.push(r);return{arrayValue:{values:t}}}class Xs extends Wo{constructor(e){super(),this.elements=e}}function pf(n,e){let t=mf(e);for(const r of n.elements)t=t.filter(s=>!Gt(s,r));return{arrayValue:{values:t}}}class wo extends Wo{constructor(e,t){super(),this.serializer=e,this.Pe=t}}function qu(n){return Ve(n.integerValue||n.doubleValue)}function mf(n){return Lc(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function qy(n,e){return n.field.isEqual(e.field)&&function(r,s){return r instanceof Ys&&s instanceof Ys||r instanceof Xs&&s instanceof Xs?Xr(r.elements,s.elements,Gt):r instanceof wo&&s instanceof wo?Gt(r.Pe,s.Pe):r instanceof bo&&s instanceof bo}(n.transform,e.transform)}class Wy{constructor(e,t){this.version=e,this.transformResults=t}}class bt{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new bt}static exists(e){return new bt(void 0,e)}static updateTime(e){return new bt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function eo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}class Ho{}function gf(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Go(n.key,bt.none()):new li(n.key,n.data,bt.none());{const t=n.data,r=Et.empty();let s=new tt(et.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?r.delete(i):r.set(i,a),s=s.add(i)}return new Gn(n.key,r,new St(s.toArray()),bt.none())}}function Hy(n,e,t){n instanceof li?function(s,i,a){const c=s.value.clone(),l=Hu(s.fieldTransforms,i,a.transformResults);c.setAll(l),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()}(n,e,t):n instanceof Gn?function(s,i,a){if(!eo(s.precondition,i))return void i.convertToUnknownDocument(a.version);const c=Hu(s.fieldTransforms,i,a.transformResults),l=i.data;l.setAll(_f(s)),l.setAll(c),i.convertToFoundDocument(a.version,l).setHasCommittedMutations()}(n,e,t):function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()}(0,e,t)}function Bs(n,e,t,r){return n instanceof li?function(i,a,c,l){if(!eo(i.precondition,a))return c;const d=i.value.clone(),f=Gu(i.fieldTransforms,l,a);return d.setAll(f),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),null}(n,e,t,r):n instanceof Gn?function(i,a,c,l){if(!eo(i.precondition,a))return c;const d=Gu(i.fieldTransforms,l,a),f=a.data;return f.setAll(_f(i)),f.setAll(d),a.convertToFoundDocument(a.version,f).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(g=>g.field))}(n,e,t,r):function(i,a,c){return eo(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c}(n,e,t)}function Gy(n,e){let t=null;for(const r of n.fieldTransforms){const s=e.data.field(r.field),i=df(r.transform,s||null);i!=null&&(t===null&&(t=Et.empty()),t.set(r.field,i))}return t||null}function Wu(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Xr(r,s,(i,a)=>qy(i,a))}(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}class li extends Ho{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class Gn extends Ho{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function _f(n){const e=new Map;return n.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){const r=n.data.field(t);e.set(t,r)}}),e}function Hu(n,e,t){const r=new Map;ye(n.length===t.length);for(let s=0;s<t.length;s++){const i=n[s],a=i.transform,c=e.data.field(i.field);r.set(i.field,zy(a,c,t[s]))}return r}function Gu(n,e,t){const r=new Map;for(const s of n){const i=s.transform,a=t.data.field(s.field);r.set(s.field,jy(i,a,e))}return r}class Go extends Ho{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Ky extends Ho{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Qy{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){const r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&Hy(i,e,r[s])}}applyToLocalView(e,t){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(t=Bs(r,e,t,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(t=Bs(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const r=uf();return this.mutations.forEach(s=>{const i=e.get(s.key),a=i.overlayedDocument;let c=this.applyToLocalView(a,i.mutatedFields);c=t.has(s.key)?null:c;const l=gf(a,c);l!==null&&r.set(s.key,l),a.isValidDocument()||a.convertToNoDocument(re.min())}),r}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),le())}isEqual(e){return this.batchId===e.batchId&&Xr(this.mutations,e.mutations,(t,r)=>Wu(t,r))&&Xr(this.baseMutations,e.baseMutations,(t,r)=>Wu(t,r))}}class Bc{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){ye(e.mutations.length===r.length);let s=function(){return xy}();const i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,r[a].version);return new Bc(e,t,r,s)}}/**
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
 */class Yy{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class Xy{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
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
 */var Fe,de;function Jy(n){switch(n){default:return Z();case V.CANCELLED:case V.UNKNOWN:case V.DEADLINE_EXCEEDED:case V.RESOURCE_EXHAUSTED:case V.INTERNAL:case V.UNAVAILABLE:case V.UNAUTHENTICATED:return!1;case V.INVALID_ARGUMENT:case V.NOT_FOUND:case V.ALREADY_EXISTS:case V.PERMISSION_DENIED:case V.FAILED_PRECONDITION:case V.ABORTED:case V.OUT_OF_RANGE:case V.UNIMPLEMENTED:case V.DATA_LOSS:return!0}}function yf(n){if(n===void 0)return pn("GRPC error has no .code"),V.UNKNOWN;switch(n){case Fe.OK:return V.OK;case Fe.CANCELLED:return V.CANCELLED;case Fe.UNKNOWN:return V.UNKNOWN;case Fe.DEADLINE_EXCEEDED:return V.DEADLINE_EXCEEDED;case Fe.RESOURCE_EXHAUSTED:return V.RESOURCE_EXHAUSTED;case Fe.INTERNAL:return V.INTERNAL;case Fe.UNAVAILABLE:return V.UNAVAILABLE;case Fe.UNAUTHENTICATED:return V.UNAUTHENTICATED;case Fe.INVALID_ARGUMENT:return V.INVALID_ARGUMENT;case Fe.NOT_FOUND:return V.NOT_FOUND;case Fe.ALREADY_EXISTS:return V.ALREADY_EXISTS;case Fe.PERMISSION_DENIED:return V.PERMISSION_DENIED;case Fe.FAILED_PRECONDITION:return V.FAILED_PRECONDITION;case Fe.ABORTED:return V.ABORTED;case Fe.OUT_OF_RANGE:return V.OUT_OF_RANGE;case Fe.UNIMPLEMENTED:return V.UNIMPLEMENTED;case Fe.DATA_LOSS:return V.DATA_LOSS;default:return Z()}}(de=Fe||(Fe={}))[de.OK=0]="OK",de[de.CANCELLED=1]="CANCELLED",de[de.UNKNOWN=2]="UNKNOWN",de[de.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",de[de.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",de[de.NOT_FOUND=5]="NOT_FOUND",de[de.ALREADY_EXISTS=6]="ALREADY_EXISTS",de[de.PERMISSION_DENIED=7]="PERMISSION_DENIED",de[de.UNAUTHENTICATED=16]="UNAUTHENTICATED",de[de.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",de[de.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",de[de.ABORTED=10]="ABORTED",de[de.OUT_OF_RANGE=11]="OUT_OF_RANGE",de[de.UNIMPLEMENTED=12]="UNIMPLEMENTED",de[de.INTERNAL=13]="INTERNAL",de[de.UNAVAILABLE=14]="UNAVAILABLE",de[de.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function Zy(){return new TextEncoder}/**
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
 */const ev=new _r([4294967295,4294967295],0);function Ku(n){const e=Zy().encode(n),t=new jd;return t.update(e),new Uint8Array(t.digest())}function Qu(n){const e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new _r([t,r],0),new _r([s,i],0)]}class $c{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new Ns(`Invalid padding: ${t}`);if(r<0)throw new Ns(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Ns(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new Ns(`Invalid padding when bitmap length is 0: ${t}`);this.Ie=8*e.length-t,this.Te=_r.fromNumber(this.Ie)}Ee(e,t,r){let s=e.add(t.multiply(_r.fromNumber(r)));return s.compare(ev)===1&&(s=new _r([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;const t=Ku(e),[r,s]=Qu(t);for(let i=0;i<this.hashCount;i++){const a=this.Ee(r,s,i);if(!this.de(a))return!1}return!0}static create(e,t,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new $c(i,s,t);return r.forEach(c=>a.insert(c)),a}insert(e){if(this.Ie===0)return;const t=Ku(e),[r,s]=Qu(t);for(let i=0;i<this.hashCount;i++){const a=this.Ee(r,s,i);this.Ae(a)}}Ae(e){const t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}}class Ns extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Ko{constructor(e,t,r,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){const s=new Map;return s.set(e,ui.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new Ko(re.min(),s,new De(ge),mn(),le())}}class ui{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new ui(r,t,le(),le(),le())}}/**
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
 */class to{constructor(e,t,r,s){this.Re=e,this.removedTargetIds=t,this.key=r,this.Ve=s}}class vf{constructor(e,t){this.targetId=e,this.me=t}}class Ef{constructor(e,t,r=nt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}}class Yu{constructor(){this.fe=0,this.ge=Ju(),this.pe=nt.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=le(),t=le(),r=le();return this.ge.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:Z()}}),new ui(this.pe,this.ye,e,t,r)}Ce(){this.we=!1,this.ge=Ju()}Fe(e,t){this.we=!0,this.ge=this.ge.insert(e,t)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,ye(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}}class tv{constructor(e){this.Le=e,this.Be=new Map,this.ke=mn(),this.qe=Xu(),this.Qe=new De(ge)}Ke(e){for(const t of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(t,e.Ve):this.Ue(t,e.key,e.Ve);for(const t of e.removedTargetIds)this.Ue(t,e.key,e.Ve)}We(e){this.forEachTarget(e,t=>{const r=this.Ge(t);switch(e.state){case 0:this.ze(t)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(t);break;case 3:this.ze(t)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(t)&&(this.je(t),r.De(e.resumeToken));break;default:Z()}})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Be.forEach((r,s)=>{this.ze(s)&&t(s)})}He(e){const t=e.targetId,r=e.me.count,s=this.Je(t);if(s){const i=s.target;if(Za(i))if(r===0){const a=new H(i.path);this.Ue(t,a,lt.newNoDocument(a,re.min()))}else ye(r===1);else{const a=this.Ye(t);if(a!==r){const c=this.Ze(e),l=c?this.Xe(c,e,a):1;if(l!==0){this.je(t);const d=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(t,d)}}}}}Ze(e){const t=e.me.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t;let a,c;try{a=Tr(r).toUint8Array()}catch(l){if(l instanceof Yd)return Ws("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new $c(a,s,i)}catch(l){return Ws(l instanceof Ns?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.Ie===0?null:c}Xe(e,t,r){return t.me.count===r-this.nt(e,t.targetId)?0:2}nt(e,t){const r=this.Le.getRemoteKeysForTarget(t);let s=0;return r.forEach(i=>{const a=this.Le.tt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Ue(t,i,null),s++)}),s}rt(e){const t=new Map;this.Be.forEach((i,a)=>{const c=this.Je(a);if(c){if(i.current&&Za(c.target)){const l=new H(c.target.path);this.ke.get(l)!==null||this.it(a,l)||this.Ue(a,l,lt.newNoDocument(l,e))}i.be&&(t.set(a,i.ve()),i.Ce())}});let r=le();this.qe.forEach((i,a)=>{let c=!0;a.forEachWhile(l=>{const d=this.Je(l);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)}),c&&(r=r.add(i))}),this.ke.forEach((i,a)=>a.setReadTime(e));const s=new Ko(e,t,this.Qe,this.ke,r);return this.ke=mn(),this.qe=Xu(),this.Qe=new De(ge),s}$e(e,t){if(!this.ze(e))return;const r=this.it(e,t.key)?2:0;this.Ge(e).Fe(t.key,r),this.ke=this.ke.insert(t.key,t),this.qe=this.qe.insert(t.key,this.st(t.key).add(e))}Ue(e,t,r){if(!this.ze(e))return;const s=this.Ge(e);this.it(e,t)?s.Fe(t,1):s.Me(t),this.qe=this.qe.insert(t,this.st(t).delete(e)),r&&(this.ke=this.ke.insert(t,r))}removeTarget(e){this.Be.delete(e)}Ye(e){const t=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let t=this.Be.get(e);return t||(t=new Yu,this.Be.set(e,t)),t}st(e){let t=this.qe.get(e);return t||(t=new tt(ge),this.qe=this.qe.insert(e,t)),t}ze(e){const t=this.Je(e)!==null;return t||q("WatchChangeAggregator","Detected inactive target",e),t}Je(e){const t=this.Be.get(e);return t&&t.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new Yu),this.Le.getRemoteKeysForTarget(e).forEach(t=>{this.Ue(e,t,null)})}it(e,t){return this.Le.getRemoteKeysForTarget(e).has(t)}}function Xu(){return new De(H.comparator)}function Ju(){return new De(H.comparator)}const nv={asc:"ASCENDING",desc:"DESCENDING"},rv={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},sv={and:"AND",or:"OR"};class iv{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function tc(n,e){return n.useProto3Json||$o(e)?e:{value:e}}function To(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function bf(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function ov(n,e){return To(n,e.toTimestamp())}function zt(n){return ye(!!n),re.fromTimestamp(function(t){const r=Wn(t);return new ze(r.seconds,r.nanos)}(n))}function jc(n,e){return nc(n,e).canonicalString()}function nc(n,e){const t=function(s){return new Se(["projects",s.projectId,"databases",s.database])}(n).child("documents");return e===void 0?t:t.child(e)}function wf(n){const e=Se.fromString(n);return ye(Rf(e)),e}function rc(n,e){return jc(n.databaseId,e.path)}function Pa(n,e){const t=wf(e);if(t.get(1)!==n.databaseId.projectId)throw new z(V.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new z(V.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new H(If(t))}function Tf(n,e){return jc(n.databaseId,e)}function av(n){const e=wf(n);return e.length===4?Se.emptyPath():If(e)}function sc(n){return new Se(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function If(n){return ye(n.length>4&&n.get(4)==="documents"),n.popFirst(5)}function Zu(n,e,t){return{name:rc(n,e),fields:t.value.mapValue.fields}}function cv(n,e){let t;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:Z()}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,f){return d.useProto3Json?(ye(f===void 0||typeof f=="string"),nt.fromBase64String(f||"")):(ye(f===void 0||f instanceof Buffer||f instanceof Uint8Array),nt.fromUint8Array(f||new Uint8Array))}(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&function(d){const f=d.code===void 0?V.UNKNOWN:yf(d.code);return new z(f,d.message||"")}(a);t=new Ef(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=Pa(n,r.document.name),i=zt(r.document.updateTime),a=r.document.createTime?zt(r.document.createTime):re.min(),c=new Et({mapValue:{fields:r.document.fields}}),l=lt.newFoundDocument(s,i,a,c),d=r.targetIds||[],f=r.removedTargetIds||[];t=new to(d,f,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=Pa(n,r.document),i=r.readTime?zt(r.readTime):re.min(),a=lt.newNoDocument(s,i),c=r.removedTargetIds||[];t=new to([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=Pa(n,r.document),i=r.removedTargetIds||[];t=new to([],i,s,null)}else{if(!("filter"in e))return Z();{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,a=new Xy(s,i),c=r.targetId;t=new vf(c,a)}}return t}function lv(n,e){let t;if(e instanceof li)t={update:Zu(n,e.key,e.value)};else if(e instanceof Go)t={delete:rc(n,e.key)};else if(e instanceof Gn)t={update:Zu(n,e.key,e.data),updateMask:yv(e.fieldMask)};else{if(!(e instanceof Ky))return Z();t={verify:rc(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(r=>function(i,a){const c=a.transform;if(c instanceof bo)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof Ys)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Xs)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof wo)return{fieldPath:a.field.canonicalString(),increment:c.Pe};throw Z()}(0,r))),e.precondition.isNone||(t.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:ov(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:Z()}(n,e.precondition)),t}function uv(n,e){return n&&n.length>0?(ye(e!==void 0),n.map(t=>function(s,i){let a=s.updateTime?zt(s.updateTime):zt(i);return a.isEqual(re.min())&&(a=zt(i)),new Wy(a,s.transformResults||[])}(t,e))):[]}function hv(n,e){return{documents:[Tf(n,e.path)]}}function dv(n,e){const t={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=Tf(n,s);const i=function(d){if(d.length!==0)return Sf(Nt.create(d,"and"))}(e.filters);i&&(t.structuredQuery.where=i);const a=function(d){if(d.length!==0)return d.map(f=>function(m){return{field:Br(m.field),direction:mv(m.dir)}}(f))}(e.orderBy);a&&(t.structuredQuery.orderBy=a);const c=tc(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(t.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{_t:t,parent:s}}function fv(n){let e=av(n.parent);const t=n.structuredQuery,r=t.from?t.from.length:0;let s=null;if(r>0){ye(r===1);const f=t.from[0];f.allDescendants?s=f.collectionId:e=e.child(f.collectionId)}let i=[];t.where&&(i=function(g){const m=Af(g);return m instanceof Nt&&ef(m)?m.getFilters():[m]}(t.where));let a=[];t.orderBy&&(a=function(g){return g.map(m=>function(k){return new vo($r(k.field),function(A){switch(A){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(k.direction))}(m))}(t.orderBy));let c=null;t.limit&&(c=function(g){let m;return m=typeof g=="object"?g.value:g,$o(m)?null:m}(t.limit));let l=null;t.startAt&&(l=function(g){const m=!!g.before,b=g.values||[];return new yo(b,m)}(t.startAt));let d=null;return t.endAt&&(d=function(g){const m=!g.before,b=g.values||[];return new yo(b,m)}(t.endAt)),My(e,s,a,i,c,"F",l,d)}function pv(n,e){const t=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Z()}}(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Af(n){return n.unaryFilter!==void 0?function(t){switch(t.unaryFilter.op){case"IS_NAN":const r=$r(t.unaryFilter.field);return Be.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=$r(t.unaryFilter.field);return Be.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=$r(t.unaryFilter.field);return Be.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const a=$r(t.unaryFilter.field);return Be.create(a,"!=",{nullValue:"NULL_VALUE"});default:return Z()}}(n):n.fieldFilter!==void 0?function(t){return Be.create($r(t.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return Z()}}(t.fieldFilter.op),t.fieldFilter.value)}(n):n.compositeFilter!==void 0?function(t){return Nt.create(t.compositeFilter.filters.map(r=>Af(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return Z()}}(t.compositeFilter.op))}(n):Z()}function mv(n){return nv[n]}function gv(n){return rv[n]}function _v(n){return sv[n]}function Br(n){return{fieldPath:n.canonicalString()}}function $r(n){return et.fromServerFormat(n.fieldPath)}function Sf(n){return n instanceof Be?function(t){if(t.op==="=="){if(Uu(t.value))return{unaryFilter:{field:Br(t.field),op:"IS_NAN"}};if(Fu(t.value))return{unaryFilter:{field:Br(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Uu(t.value))return{unaryFilter:{field:Br(t.field),op:"IS_NOT_NAN"}};if(Fu(t.value))return{unaryFilter:{field:Br(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Br(t.field),op:gv(t.op),value:t.value}}}(n):n instanceof Nt?function(t){const r=t.getFilters().map(s=>Sf(s));return r.length===1?r[0]:{compositeFilter:{op:_v(t.op),filters:r}}}(n):Z()}function yv(n){const e=[];return n.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function Rf(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}/**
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
 */class Fn{constructor(e,t,r,s,i=re.min(),a=re.min(),c=nt.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new Fn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new Fn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Fn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Fn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class vv{constructor(e){this.ct=e}}function Ev(n){const e=fv({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Eo(e,e.limit,"L"):e}/**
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
 */class bv{constructor(){this.un=new wv}addToCollectionParentIndex(e,t){return this.un.add(t),L.resolve()}getCollectionParents(e,t){return L.resolve(this.un.getEntries(t))}addFieldIndex(e,t){return L.resolve()}deleteFieldIndex(e,t){return L.resolve()}deleteAllFieldIndexes(e){return L.resolve()}createTargetIndexes(e,t){return L.resolve()}getDocumentsMatchingTarget(e,t){return L.resolve(null)}getIndexType(e,t){return L.resolve(0)}getFieldIndexes(e,t){return L.resolve([])}getNextCollectionGroupToUpdate(e){return L.resolve(null)}getMinOffset(e,t){return L.resolve(qn.min())}getMinOffsetFromCollectionGroup(e,t){return L.resolve(qn.min())}updateCollectionGroup(e,t,r){return L.resolve()}updateIndexEntries(e,t){return L.resolve()}}class wv{constructor(){this.index={}}add(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new tt(Se.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){const t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new tt(Se.comparator)).toArray()}}/**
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
 */class es{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new es(0)}static kn(){return new es(-1)}}/**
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
 */class Tv{constructor(){this.changes=new os(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,lt.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const r=this.changes.get(t);return r!==void 0?L.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class Iv{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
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
 */class Av{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(r!==null&&Bs(r.mutation,s,St.empty(),ze.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.getLocalViewOfDocuments(e,r,le()).next(()=>r))}getLocalViewOfDocuments(e,t,r=le()){const s=mr();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,r).next(i=>{let a=Vs();return i.forEach((c,l)=>{a=a.insert(c,l.overlayedDocument)}),a}))}getOverlayedDocuments(e,t){const r=mr();return this.populateOverlays(e,r,t).next(()=>this.computeViews(e,t,r,le()))}populateOverlays(e,t,r){const s=[];return r.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((a,c)=>{t.set(a,c)})})}computeViews(e,t,r,s){let i=mn();const a=Us(),c=function(){return Us()}();return t.forEach((l,d)=>{const f=r.get(d.key);s.has(d.key)&&(f===void 0||f.mutation instanceof Gn)?i=i.insert(d.key,d):f!==void 0?(a.set(d.key,f.mutation.getFieldMask()),Bs(f.mutation,d,f.mutation.getFieldMask(),ze.now())):a.set(d.key,St.empty())}),this.recalculateAndSaveOverlays(e,i).next(l=>(l.forEach((d,f)=>a.set(d,f)),t.forEach((d,f)=>{var g;return c.set(d,new Iv(f,(g=a.get(d))!==null&&g!==void 0?g:null))}),c))}recalculateAndSaveOverlays(e,t){const r=Us();let s=new De((a,c)=>a-c),i=le();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(a=>{for(const c of a)c.keys().forEach(l=>{const d=t.get(l);if(d===null)return;let f=r.get(l)||St.empty();f=c.applyToLocalView(d,f),r.set(l,f);const g=(s.get(c.batchId)||le()).add(l);s=s.insert(c.batchId,g)})}).next(()=>{const a=[],c=s.getReverseIterator();for(;c.hasNext();){const l=c.getNext(),d=l.key,f=l.value,g=uf();f.forEach(m=>{if(!i.has(m)){const b=gf(t.get(m),r.get(m));b!==null&&g.set(m,b),i=i.add(m)}}),a.push(this.documentOverlayCache.saveOverlays(e,d,g))}return L.waitFor(a)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,t,r,s){return function(a){return H.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0}(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):sf(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next(i=>{const a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):L.resolve(mr());let c=-1,l=i;return a.next(d=>L.forEach(d,(f,g)=>(c<g.largestBatchId&&(c=g.largestBatchId),i.get(f)?L.resolve():this.remoteDocumentCache.getEntry(e,f).next(m=>{l=l.insert(f,m)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,l,d,le())).next(f=>({batchId:c,changes:lf(f)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new H(t)).next(r=>{let s=Vs();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){const i=t.collectionGroup;let a=Vs();return this.indexManager.getCollectionParents(e,i).next(c=>L.forEach(c,l=>{const d=function(g,m){return new ci(m,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)}(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(f=>{f.forEach((g,m)=>{a=a.insert(g,m)})})}).next(()=>a))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next(a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s))).next(a=>{i.forEach((l,d)=>{const f=d.getKey();a.get(f)===null&&(a=a.insert(f,lt.newInvalidDocument(f)))});let c=Vs();return a.forEach((l,d)=>{const f=i.get(l);f!==void 0&&Bs(f.mutation,d,St.empty(),ze.now()),qo(t,d)&&(c=c.insert(l,d))}),c})}}/**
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
 */class Sv{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,t){return L.resolve(this.hr.get(t))}saveBundleMetadata(e,t){return this.hr.set(t.id,function(s){return{id:s.id,version:s.version,createTime:zt(s.createTime)}}(t)),L.resolve()}getNamedQuery(e,t){return L.resolve(this.Pr.get(t))}saveNamedQuery(e,t){return this.Pr.set(t.name,function(s){return{name:s.name,query:Ev(s.bundledQuery),readTime:zt(s.readTime)}}(t)),L.resolve()}}/**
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
 */class Rv{constructor(){this.overlays=new De(H.comparator),this.Ir=new Map}getOverlay(e,t){return L.resolve(this.overlays.get(t))}getOverlays(e,t){const r=mr();return L.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,t,r){return r.forEach((s,i)=>{this.ht(e,t,i)}),L.resolve()}removeOverlaysForBatchId(e,t,r){const s=this.Ir.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.Ir.delete(r)),L.resolve()}getOverlaysForCollection(e,t,r){const s=mr(),i=t.length+1,a=new H(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){const l=c.getNext().value,d=l.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return L.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new De((d,f)=>d-f);const a=this.overlays.getIterator();for(;a.hasNext();){const d=a.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>r){let f=i.get(d.largestBatchId);f===null&&(f=mr(),i=i.insert(d.largestBatchId,f)),f.set(d.getKey(),d)}}const c=mr(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((d,f)=>c.set(d,f)),!(c.size()>=s)););return L.resolve(c)}ht(e,t,r){const s=this.overlays.get(r.key);if(s!==null){const a=this.Ir.get(s.largestBatchId).delete(r.key);this.Ir.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new Yy(t,r));let i=this.Ir.get(t);i===void 0&&(i=le(),this.Ir.set(t,i)),this.Ir.set(t,i.add(r.key))}}/**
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
 */class kv{constructor(){this.sessionToken=nt.EMPTY_BYTE_STRING}getSessionToken(e){return L.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,L.resolve()}}/**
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
 */class zc{constructor(){this.Tr=new tt(Qe.Er),this.dr=new tt(Qe.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,t){const r=new Qe(e,t);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,t){e.forEach(r=>this.addReference(r,t))}removeReference(e,t){this.Vr(new Qe(e,t))}mr(e,t){e.forEach(r=>this.removeReference(r,t))}gr(e){const t=new H(new Se([])),r=new Qe(t,e),s=new Qe(t,e+1),i=[];return this.dr.forEachInRange([r,s],a=>{this.Vr(a),i.push(a.key)}),i}pr(){this.Tr.forEach(e=>this.Vr(e))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){const t=new H(new Se([])),r=new Qe(t,e),s=new Qe(t,e+1);let i=le();return this.dr.forEachInRange([r,s],a=>{i=i.add(a.key)}),i}containsKey(e){const t=new Qe(e,0),r=this.Tr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}}class Qe{constructor(e,t){this.key=e,this.wr=t}static Er(e,t){return H.comparator(e.key,t.key)||ge(e.wr,t.wr)}static Ar(e,t){return ge(e.wr,t.wr)||H.comparator(e.key,t.key)}}/**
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
 */class Pv{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.Sr=1,this.br=new tt(Qe.Er)}checkEmpty(e){return L.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){const i=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const a=new Qy(i,t,r,s);this.mutationQueue.push(a);for(const c of s)this.br=this.br.add(new Qe(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return L.resolve(a)}lookupMutationBatch(e,t){return L.resolve(this.Dr(t))}getNextMutationBatchAfterBatchId(e,t){const r=t+1,s=this.vr(r),i=s<0?0:s;return L.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return L.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return L.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const r=new Qe(t,0),s=new Qe(t,Number.POSITIVE_INFINITY),i=[];return this.br.forEachInRange([r,s],a=>{const c=this.Dr(a.wr);i.push(c)}),L.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new tt(ge);return t.forEach(s=>{const i=new Qe(s,0),a=new Qe(s,Number.POSITIVE_INFINITY);this.br.forEachInRange([i,a],c=>{r=r.add(c.wr)})}),L.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,t){const r=t.path,s=r.length+1;let i=r;H.isDocumentKey(i)||(i=i.child(""));const a=new Qe(new H(i),0);let c=new tt(ge);return this.br.forEachWhile(l=>{const d=l.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(c=c.add(l.wr)),!0)},a),L.resolve(this.Cr(c))}Cr(e){const t=[];return e.forEach(r=>{const s=this.Dr(r);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){ye(this.Fr(t.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return L.forEach(t.mutations,s=>{const i=new Qe(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.br=r})}On(e){}containsKey(e,t){const r=new Qe(t,0),s=this.br.firstAfterOrEqual(r);return L.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,L.resolve()}Fr(e,t){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){const t=this.vr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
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
 */class Cv{constructor(e){this.Mr=e,this.docs=function(){return new De(H.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const r=t.key,s=this.docs.get(r),i=s?s.size:0,a=this.Mr(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const r=this.docs.get(t);return L.resolve(r?r.document.mutableCopy():lt.newInvalidDocument(t))}getEntries(e,t){let r=mn();return t.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():lt.newInvalidDocument(s))}),L.resolve(r)}getDocumentsMatchingQuery(e,t,r,s){let i=mn();const a=t.path,c=new H(a.child("")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){const{key:d,value:{document:f}}=l.getNext();if(!a.isPrefixOf(d.path))break;d.path.length>a.length+1||fy(dy(f),r)<=0||(s.has(f.key)||qo(t,f))&&(i=i.insert(f.key,f.mutableCopy()))}return L.resolve(i)}getAllFromCollectionGroup(e,t,r,s){Z()}Or(e,t){return L.forEach(this.docs,r=>t(r))}newChangeBuffer(e){return new Dv(this)}getSize(e){return L.resolve(this.size)}}class Dv extends Tv{constructor(e){super(),this.cr=e}applyChanges(e){const t=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?t.push(this.cr.addEntry(e,s)):this.cr.removeEntry(r)}),L.waitFor(t)}getFromCache(e,t){return this.cr.getEntry(e,t)}getAllFromCache(e,t){return this.cr.getEntries(e,t)}}/**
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
 */class Mv{constructor(e){this.persistence=e,this.Nr=new os(t=>xc(t),Fc),this.lastRemoteSnapshotVersion=re.min(),this.highestTargetId=0,this.Lr=0,this.Br=new zc,this.targetCount=0,this.kr=es.Bn()}forEachTarget(e,t){return this.Nr.forEach((r,s)=>t(s)),L.resolve()}getLastRemoteSnapshotVersion(e){return L.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return L.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),L.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.Lr&&(this.Lr=t),L.resolve()}Kn(e){this.Nr.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.kr=new es(t),this.highestTargetId=t),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,t){return this.Kn(t),this.targetCount+=1,L.resolve()}updateTargetData(e,t){return this.Kn(t),L.resolve()}removeTargetData(e,t){return this.Nr.delete(t.target),this.Br.gr(t.targetId),this.targetCount-=1,L.resolve()}removeTargets(e,t,r){let s=0;const i=[];return this.Nr.forEach((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.Nr.delete(a),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)}),L.waitFor(i).next(()=>s)}getTargetCount(e){return L.resolve(this.targetCount)}getTargetData(e,t){const r=this.Nr.get(t)||null;return L.resolve(r)}addMatchingKeys(e,t,r){return this.Br.Rr(t,r),L.resolve()}removeMatchingKeys(e,t,r){this.Br.mr(t,r);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(a=>{i.push(s.markPotentiallyOrphaned(e,a))}),L.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.Br.gr(t),L.resolve()}getMatchingKeysForTargetId(e,t){const r=this.Br.yr(t);return L.resolve(r)}containsKey(e,t){return L.resolve(this.Br.containsKey(t))}}/**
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
 */class Vv{constructor(e,t){this.qr={},this.overlays={},this.Qr=new Vc(0),this.Kr=!1,this.Kr=!0,this.$r=new kv,this.referenceDelegate=e(this),this.Ur=new Mv(this),this.indexManager=new bv,this.remoteDocumentCache=function(s){return new Cv(s)}(r=>this.referenceDelegate.Wr(r)),this.serializer=new vv(t),this.Gr=new Sv(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Rv,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.qr[e.toKey()];return r||(r=new Pv(t,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,t,r){q("MemoryPersistence","Starting transaction:",e);const s=new Nv(this.Qr.next());return this.referenceDelegate.zr(),r(s).next(i=>this.referenceDelegate.jr(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Hr(e,t){return L.or(Object.values(this.qr).map(r=>()=>r.containsKey(e,t)))}}class Nv extends my{constructor(e){super(),this.currentSequenceNumber=e}}class qc{constructor(e){this.persistence=e,this.Jr=new zc,this.Yr=null}static Zr(e){return new qc(e)}get Xr(){if(this.Yr)return this.Yr;throw Z()}addReference(e,t,r){return this.Jr.addReference(r,t),this.Xr.delete(r.toString()),L.resolve()}removeReference(e,t,r){return this.Jr.removeReference(r,t),this.Xr.add(r.toString()),L.resolve()}markPotentiallyOrphaned(e,t){return this.Xr.add(t.toString()),L.resolve()}removeTarget(e,t){this.Jr.gr(t.targetId).forEach(s=>this.Xr.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Xr.add(i.toString()))}).next(()=>r.removeTargetData(e,t))}zr(){this.Yr=new Set}jr(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return L.forEach(this.Xr,r=>{const s=H.fromPath(r);return this.ei(e,s).next(i=>{i||t.removeEntry(s,re.min())})}).next(()=>(this.Yr=null,t.apply(e)))}updateLimboDocument(e,t){return this.ei(e,t).next(r=>{r?this.Xr.delete(t.toString()):this.Xr.add(t.toString())})}Wr(e){return 0}ei(e,t){return L.or([()=>L.resolve(this.Jr.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Hr(e,t)])}}/**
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
 */class Wc{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.$i=r,this.Ui=s}static Wi(e,t){let r=le(),s=le();for(const i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new Wc(e,t.fromCache,r,s)}}/**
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
 */class Ov{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class Lv{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return Lg()?8:gy(ut())>0?6:4}()}initialize(e,t){this.Ji=e,this.indexManager=t,this.Gi=!0}getDocumentsMatchingQuery(e,t,r,s){const i={result:null};return this.Yi(e,t).next(a=>{i.result=a}).next(()=>{if(!i.result)return this.Zi(e,t,s,r).next(a=>{i.result=a})}).next(()=>{if(i.result)return;const a=new Ov;return this.Xi(e,t,a).next(c=>{if(i.result=c,this.zi)return this.es(e,t,a,c.size)})}).next(()=>i.result)}es(e,t,r,s){return r.documentReadCount<this.ji?(ks()<=he.DEBUG&&q("QueryEngine","SDK will not create cache indexes for query:",Ur(t),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),L.resolve()):(ks()<=he.DEBUG&&q("QueryEngine","Query:",Ur(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.Hi*s?(ks()<=he.DEBUG&&q("QueryEngine","The SDK decides to create cache indexes for query:",Ur(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,jt(t))):L.resolve())}Yi(e,t){if(zu(t))return L.resolve(null);let r=jt(t);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(t.limit!==null&&s===1&&(t=Eo(t,null,"F"),r=jt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const a=le(...i);return this.Ji.getDocuments(e,a).next(c=>this.indexManager.getMinOffset(e,r).next(l=>{const d=this.ts(t,c);return this.ns(t,d,a,l.readTime)?this.Yi(e,Eo(t,null,"F")):this.rs(e,d,t,l)}))})))}Zi(e,t,r,s){return zu(t)||s.isEqual(re.min())?L.resolve(null):this.Ji.getDocuments(e,r).next(i=>{const a=this.ts(t,i);return this.ns(t,a,r,s)?L.resolve(null):(ks()<=he.DEBUG&&q("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Ur(t)),this.rs(e,a,t,hy(s,-1)).next(c=>c))})}ts(e,t){let r=new tt(af(e));return t.forEach((s,i)=>{qo(e,i)&&(r=r.add(i))}),r}ns(e,t,r,s){if(e.limit===null)return!1;if(r.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Xi(e,t,r){return ks()<=he.DEBUG&&q("QueryEngine","Using full collection scan to execute query:",Ur(t)),this.Ji.getDocumentsMatchingQuery(e,t,qn.min(),r)}rs(e,t,r,s){return this.Ji.getDocumentsMatchingQuery(e,r,s).next(i=>(t.forEach(a=>{i=i.insert(a.key,a)}),i))}}/**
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
 */class xv{constructor(e,t,r,s){this.persistence=e,this.ss=t,this.serializer=s,this.os=new De(ge),this._s=new os(i=>xc(i),Fc),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Av(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.os))}}function Fv(n,e,t,r){return new xv(n,e,t,r)}async function kf(n,e){const t=se(n);return await t.persistence.runTransaction("Handle user change","readonly",r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,t.ls(e),t.mutationQueue.getAllMutationBatches(r))).next(i=>{const a=[],c=[];let l=le();for(const d of s){a.push(d.batchId);for(const f of d.mutations)l=l.add(f.key)}for(const d of i){c.push(d.batchId);for(const f of d.mutations)l=l.add(f.key)}return t.localDocuments.getDocuments(r,l).next(d=>({hs:d,removedBatchIds:a,addedBatchIds:c}))})})}function Uv(n,e){const t=se(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=t.cs.newChangeBuffer({trackRemovals:!0});return function(c,l,d,f){const g=d.batch,m=g.keys();let b=L.resolve();return m.forEach(k=>{b=b.next(()=>f.getEntry(l,k)).next(M=>{const A=d.docVersions.get(k);ye(A!==null),M.version.compareTo(A)<0&&(g.applyToRemoteDocument(M,d),M.isValidDocument()&&(M.setReadTime(d.commitVersion),f.addEntry(M)))})}),b.next(()=>c.mutationQueue.removeMutationBatch(l,g))}(t,r,e,i).next(()=>i.apply(r)).next(()=>t.mutationQueue.performConsistencyCheck(r)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(c){let l=le();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(l=l.add(c.batch.mutations[d].key));return l}(e))).next(()=>t.localDocuments.getDocuments(r,s))})}function Pf(n){const e=se(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Ur.getLastRemoteSnapshotVersion(t))}function Bv(n,e){const t=se(n),r=e.snapshotVersion;let s=t.os;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const a=t.cs.newChangeBuffer({trackRemovals:!0});s=t.os;const c=[];e.targetChanges.forEach((f,g)=>{const m=s.get(g);if(!m)return;c.push(t.Ur.removeMatchingKeys(i,f.removedDocuments,g).next(()=>t.Ur.addMatchingKeys(i,f.addedDocuments,g)));let b=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(g)!==null?b=b.withResumeToken(nt.EMPTY_BYTE_STRING,re.min()).withLastLimboFreeSnapshotVersion(re.min()):f.resumeToken.approximateByteSize()>0&&(b=b.withResumeToken(f.resumeToken,r)),s=s.insert(g,b),function(M,A,x){return M.resumeToken.approximateByteSize()===0||A.snapshotVersion.toMicroseconds()-M.snapshotVersion.toMicroseconds()>=3e8?!0:x.addedDocuments.size+x.modifiedDocuments.size+x.removedDocuments.size>0}(m,b,f)&&c.push(t.Ur.updateTargetData(i,b))});let l=mn(),d=le();if(e.documentUpdates.forEach(f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,f))}),c.push($v(i,a,e.documentUpdates).next(f=>{l=f.Ps,d=f.Is})),!r.isEqual(re.min())){const f=t.Ur.getLastRemoteSnapshotVersion(i).next(g=>t.Ur.setTargetsMetadata(i,i.currentSequenceNumber,r));c.push(f)}return L.waitFor(c).next(()=>a.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,l,d)).next(()=>l)}).then(i=>(t.os=s,i))}function $v(n,e,t){let r=le(),s=le();return t.forEach(i=>r=r.add(i)),e.getEntries(n,r).next(i=>{let a=mn();return t.forEach((c,l)=>{const d=i.get(c);l.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(c)),l.isNoDocument()&&l.version.isEqual(re.min())?(e.removeEntry(c,l.readTime),a=a.insert(c,l)):!d.isValidDocument()||l.version.compareTo(d.version)>0||l.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(l),a=a.insert(c,l)):q("LocalStore","Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",l.version)}),{Ps:a,Is:s}})}function jv(n,e){const t=se(n);return t.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=-1),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function zv(n,e){const t=se(n);return t.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return t.Ur.getTargetData(r,e).next(i=>i?(s=i,L.resolve(s)):t.Ur.allocateTargetId(r).next(a=>(s=new Fn(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.Ur.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=t.os.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.os=t.os.insert(r.targetId,r),t._s.set(e,r.targetId)),r})}async function ic(n,e,t){const r=se(n),s=r.os.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,a=>r.persistence.referenceDelegate.removeTarget(a,s))}catch(a){if(!ai(a))throw a;q("LocalStore",`Failed to update sequence numbers for target ${e}: ${a}`)}r.os=r.os.remove(e),r._s.delete(s.target)}function eh(n,e,t){const r=se(n);let s=re.min(),i=le();return r.persistence.runTransaction("Execute query","readwrite",a=>function(l,d,f){const g=se(l),m=g._s.get(f);return m!==void 0?L.resolve(g.os.get(m)):g.Ur.getTargetData(d,f)}(r,a,jt(e)).next(c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(a,c.targetId).next(l=>{i=l})}).next(()=>r.ss.getDocumentsMatchingQuery(a,e,t?s:re.min(),t?i:le())).next(c=>(qv(r,Ny(e),c),{documents:c,Ts:i})))}function qv(n,e,t){let r=n.us.get(e)||re.min();t.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),n.us.set(e,r)}class th{constructor(){this.activeTargetIds=By()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Wv{constructor(){this.so=new th,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,t,r){this.oo[e]=t}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new th,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class Hv{_o(e){}shutdown(){}}/**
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
 */class nh{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){q("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.ho)e(0)}lo(){q("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.ho)e(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let $i=null;function Ca(){return $i===null?$i=function(){return 268435456+Math.round(2147483648*Math.random())}():$i++,"0x"+$i.toString(16)}/**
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
 */const Gv={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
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
 */class Kv{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}}/**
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
 */const ct="WebChannelConnection";class Qv extends class{constructor(t){this.databaseInfo=t,this.databaseId=t.databaseId;const r=t.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+t.host,this.vo=`projects/${s}/databases/${i}`,this.Co=this.databaseId.database==="(default)"?`project_id=${s}`:`project_id=${s}&database_id=${i}`}get Fo(){return!1}Mo(t,r,s,i,a){const c=Ca(),l=this.xo(t,r.toUriEncodedString());q("RestConnection",`Sending RPC '${t}' ${c}:`,l,s);const d={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(d,i,a),this.No(t,l,d,s).then(f=>(q("RestConnection",`Received RPC '${t}' ${c}: `,f),f),f=>{throw Ws("RestConnection",`RPC '${t}' ${c} failed with error: `,f,"url: ",l,"request:",s),f})}Lo(t,r,s,i,a,c){return this.Mo(t,r,s,i,a)}Oo(t,r,s){t["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+is}(),t["Content-Type"]="text/plain",this.databaseInfo.appId&&(t["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((i,a)=>t[a]=i),s&&s.headers.forEach((i,a)=>t[a]=i)}xo(t,r){const s=Gv[t];return`${this.Do}/v1/${r}:${s}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,t,r,s){const i=Ca();return new Promise((a,c)=>{const l=new zd;l.setWithCredentials(!0),l.listenOnce(qd.COMPLETE,()=>{try{switch(l.getLastErrorCode()){case Ji.NO_ERROR:const f=l.getResponseJson();q(ct,`XHR for RPC '${e}' ${i} received:`,JSON.stringify(f)),a(f);break;case Ji.TIMEOUT:q(ct,`RPC '${e}' ${i} timed out`),c(new z(V.DEADLINE_EXCEEDED,"Request time out"));break;case Ji.HTTP_ERROR:const g=l.getStatus();if(q(ct,`RPC '${e}' ${i} failed with status:`,g,"response text:",l.getResponseText()),g>0){let m=l.getResponseJson();Array.isArray(m)&&(m=m[0]);const b=m?.error;if(b&&b.status&&b.message){const k=function(A){const x=A.toLowerCase().replace(/_/g,"-");return Object.values(V).indexOf(x)>=0?x:V.UNKNOWN}(b.status);c(new z(k,b.message))}else c(new z(V.UNKNOWN,"Server responded with status "+l.getStatus()))}else c(new z(V.UNAVAILABLE,"Connection failed."));break;default:Z()}}finally{q(ct,`RPC '${e}' ${i} completed.`)}});const d=JSON.stringify(s);q(ct,`RPC '${e}' ${i} sending request:`,s),l.send(t,"POST",d,r,15)})}Bo(e,t,r){const s=Ca(),i=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Gd(),c=Hd(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(l.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(l.useFetchStreams=!0),this.Oo(l.initMessageHeaders,t,r),l.encodeInitMessageHeaders=!0;const f=i.join("");q(ct,`Creating RPC '${e}' stream ${s}: ${f}`,l);const g=a.createWebChannel(f,l);let m=!1,b=!1;const k=new Kv({Io:A=>{b?q(ct,`Not sending because RPC '${e}' stream ${s} is closed:`,A):(m||(q(ct,`Opening RPC '${e}' stream ${s} transport.`),g.open(),m=!0),q(ct,`RPC '${e}' stream ${s} sending:`,A),g.send(A))},To:()=>g.close()}),M=(A,x,O)=>{A.listen(x,$=>{try{O($)}catch(W){setTimeout(()=>{throw W},0)}})};return M(g,Ms.EventType.OPEN,()=>{b||(q(ct,`RPC '${e}' stream ${s} transport opened.`),k.yo())}),M(g,Ms.EventType.CLOSE,()=>{b||(b=!0,q(ct,`RPC '${e}' stream ${s} transport closed`),k.So())}),M(g,Ms.EventType.ERROR,A=>{b||(b=!0,Ws(ct,`RPC '${e}' stream ${s} transport errored:`,A),k.So(new z(V.UNAVAILABLE,"The operation could not be completed")))}),M(g,Ms.EventType.MESSAGE,A=>{var x;if(!b){const O=A.data[0];ye(!!O);const $=O,W=$.error||((x=$[0])===null||x===void 0?void 0:x.error);if(W){q(ct,`RPC '${e}' stream ${s} received error:`,W);const Y=W.status;let G=function(w){const I=Fe[w];if(I!==void 0)return yf(I)}(Y),S=W.message;G===void 0&&(G=V.INTERNAL,S="Unknown error status: "+Y+" with message "+W.message),b=!0,k.So(new z(G,S)),g.close()}else q(ct,`RPC '${e}' stream ${s} received:`,O),k.bo(O)}}),M(c,Wd.STAT_EVENT,A=>{A.stat===Qa.PROXY?q(ct,`RPC '${e}' stream ${s} detected buffering proxy`):A.stat===Qa.NOPROXY&&q(ct,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{k.wo()},0),k}}function Da(){return typeof document<"u"?document:null}/**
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
 */function Qo(n){return new iv(n,!0)}/**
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
 */class Cf{constructor(e,t,r=1e3,s=1.5,i=6e4){this.ui=e,this.timerId=t,this.ko=r,this.qo=s,this.Qo=i,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();const t=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),s=Math.max(0,t-r);s>0&&q("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.Ko} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,s,()=>(this.Uo=Date.now(),e())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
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
 */class Df{constructor(e,t,r,s,i,a,c,l){this.ui=e,this.Ho=r,this.Jo=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new Cf(e,t)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,t){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():t&&t.code===V.RESOURCE_EXHAUSTED?(pn(t.toString()),pn("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):t&&t.code===V.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(t)}l_(){}auth(){this.state=1;const e=this.h_(this.Yo),t=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.Yo===t&&this.P_(r,s)},r=>{e(()=>{const s=new z(V.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(s)})})}P_(e,t){const r=this.h_(this.Yo);this.stream=this.T_(e,t),this.stream.Eo(()=>{r(()=>this.listener.Eo())}),this.stream.Ro(()=>{r(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(s=>{r(()=>this.I_(s))}),this.stream.onMessage(s=>{r(()=>++this.e_==1?this.E_(s):this.onNext(s))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(e){return q("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return t=>{this.ui.enqueueAndForget(()=>this.Yo===e?t():(q("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class Yv extends Df{constructor(e,t,r,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,a),this.serializer=i}T_(e,t){return this.connection.Bo("Listen",e,t)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();const t=cv(this.serializer,e),r=function(i){if(!("targetChange"in i))return re.min();const a=i.targetChange;return a.targetIds&&a.targetIds.length?re.min():a.readTime?zt(a.readTime):re.min()}(e);return this.listener.d_(t,r)}A_(e){const t={};t.database=sc(this.serializer),t.addTarget=function(i,a){let c;const l=a.target;if(c=Za(l)?{documents:hv(i,l)}:{query:dv(i,l)._t},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=bf(i,a.resumeToken);const d=tc(i,a.expectedCount);d!==null&&(c.expectedCount=d)}else if(a.snapshotVersion.compareTo(re.min())>0){c.readTime=To(i,a.snapshotVersion.toTimestamp());const d=tc(i,a.expectedCount);d!==null&&(c.expectedCount=d)}return c}(this.serializer,e);const r=pv(this.serializer,e);r&&(t.labels=r),this.a_(t)}R_(e){const t={};t.database=sc(this.serializer),t.removeTarget=e,this.a_(t)}}class Xv extends Df{constructor(e,t,r,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,a),this.serializer=i}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,t){return this.connection.Bo("Write",e,t)}E_(e){return ye(!!e.streamToken),this.lastStreamToken=e.streamToken,ye(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){ye(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();const t=uv(e.writeResults,e.commitTime),r=zt(e.commitTime);return this.listener.g_(r,t)}p_(){const e={};e.database=sc(this.serializer),this.a_(e)}m_(e){const t={streamToken:this.lastStreamToken,writes:e.map(r=>lv(this.serializer,r))};this.a_(t)}}/**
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
 */class Jv extends class{}{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.y_=!1}w_(){if(this.y_)throw new z(V.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,t,r,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,a])=>this.connection.Mo(e,nc(t,r),s,i,a)).catch(i=>{throw i.name==="FirebaseError"?(i.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new z(V.UNKNOWN,i.toString())})}Lo(e,t,r,s,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([a,c])=>this.connection.Lo(e,nc(t,r),s,a,c,i)).catch(a=>{throw a.name==="FirebaseError"?(a.code===V.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new z(V.UNKNOWN,a.toString())})}terminate(){this.y_=!0,this.connection.terminate()}}class Zv{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(pn(t),this.D_=!1):q("OnlineStateTracker",t)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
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
 */class e0{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=i,this.k_._o(a=>{r.enqueueAndForget(async()=>{kr(this)&&(q("RemoteStore","Restarting streams for network reachability change."),await async function(l){const d=se(l);d.L_.add(4),await hi(d),d.q_.set("Unknown"),d.L_.delete(4),await Yo(d)}(this))})}),this.q_=new Zv(r,s)}}async function Yo(n){if(kr(n))for(const e of n.B_)await e(!0)}async function hi(n){for(const e of n.B_)await e(!1)}function Mf(n,e){const t=se(n);t.N_.has(e.targetId)||(t.N_.set(e.targetId,e),Qc(t)?Kc(t):as(t).r_()&&Gc(t,e))}function Hc(n,e){const t=se(n),r=as(t);t.N_.delete(e),r.r_()&&Vf(t,e),t.N_.size===0&&(r.r_()?r.o_():kr(t)&&t.q_.set("Unknown"))}function Gc(n,e){if(n.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(re.min())>0){const t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}as(n).A_(e)}function Vf(n,e){n.Q_.xe(e),as(n).R_(e)}function Kc(n){n.Q_=new tv({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>n.N_.get(e)||null,tt:()=>n.datastore.serializer.databaseId}),as(n).start(),n.q_.v_()}function Qc(n){return kr(n)&&!as(n).n_()&&n.N_.size>0}function kr(n){return se(n).L_.size===0}function Nf(n){n.Q_=void 0}async function t0(n){n.q_.set("Online")}async function n0(n){n.N_.forEach((e,t)=>{Gc(n,e)})}async function r0(n,e){Nf(n),Qc(n)?(n.q_.M_(e),Kc(n)):n.q_.set("Unknown")}async function s0(n,e,t){if(n.q_.set("Online"),e instanceof Ef&&e.state===2&&e.cause)try{await async function(s,i){const a=i.cause;for(const c of i.targetIds)s.N_.has(c)&&(await s.remoteSyncer.rejectListen(c,a),s.N_.delete(c),s.Q_.removeTarget(c))}(n,e)}catch(r){q("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Io(n,r)}else if(e instanceof to?n.Q_.Ke(e):e instanceof vf?n.Q_.He(e):n.Q_.We(e),!t.isEqual(re.min()))try{const r=await Pf(n.localStore);t.compareTo(r)>=0&&await function(i,a){const c=i.Q_.rt(a);return c.targetChanges.forEach((l,d)=>{if(l.resumeToken.approximateByteSize()>0){const f=i.N_.get(d);f&&i.N_.set(d,f.withResumeToken(l.resumeToken,a))}}),c.targetMismatches.forEach((l,d)=>{const f=i.N_.get(l);if(!f)return;i.N_.set(l,f.withResumeToken(nt.EMPTY_BYTE_STRING,f.snapshotVersion)),Vf(i,l);const g=new Fn(f.target,l,d,f.sequenceNumber);Gc(i,g)}),i.remoteSyncer.applyRemoteEvent(c)}(n,t)}catch(r){q("RemoteStore","Failed to raise snapshot:",r),await Io(n,r)}}async function Io(n,e,t){if(!ai(e))throw e;n.L_.add(1),await hi(n),n.q_.set("Offline"),t||(t=()=>Pf(n.localStore)),n.asyncQueue.enqueueRetryable(async()=>{q("RemoteStore","Retrying IndexedDB access"),await t(),n.L_.delete(1),await Yo(n)})}function Of(n,e){return e().catch(t=>Io(n,t,e))}async function Xo(n){const e=se(n),t=Hn(e);let r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;i0(e);)try{const s=await jv(e.localStore,r);if(s===null){e.O_.length===0&&t.o_();break}r=s.batchId,o0(e,s)}catch(s){await Io(e,s)}Lf(e)&&xf(e)}function i0(n){return kr(n)&&n.O_.length<10}function o0(n,e){n.O_.push(e);const t=Hn(n);t.r_()&&t.V_&&t.m_(e.mutations)}function Lf(n){return kr(n)&&!Hn(n).n_()&&n.O_.length>0}function xf(n){Hn(n).start()}async function a0(n){Hn(n).p_()}async function c0(n){const e=Hn(n);for(const t of n.O_)e.m_(t.mutations)}async function l0(n,e,t){const r=n.O_.shift(),s=Bc.from(r,e,t);await Of(n,()=>n.remoteSyncer.applySuccessfulWrite(s)),await Xo(n)}async function u0(n,e){e&&Hn(n).V_&&await async function(r,s){if(function(a){return Jy(a)&&a!==V.ABORTED}(s.code)){const i=r.O_.shift();Hn(r).s_(),await Of(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await Xo(r)}}(n,e),Lf(n)&&xf(n)}async function rh(n,e){const t=se(n);t.asyncQueue.verifyOperationInProgress(),q("RemoteStore","RemoteStore received new credentials");const r=kr(t);t.L_.add(3),await hi(t),r&&t.q_.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.L_.delete(3),await Yo(t)}async function h0(n,e){const t=se(n);e?(t.L_.delete(2),await Yo(t)):e||(t.L_.add(2),await hi(t),t.q_.set("Unknown"))}function as(n){return n.K_||(n.K_=function(t,r,s){const i=se(t);return i.w_(),new Yv(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(n.datastore,n.asyncQueue,{Eo:t0.bind(null,n),Ro:n0.bind(null,n),mo:r0.bind(null,n),d_:s0.bind(null,n)}),n.B_.push(async e=>{e?(n.K_.s_(),Qc(n)?Kc(n):n.q_.set("Unknown")):(await n.K_.stop(),Nf(n))})),n.K_}function Hn(n){return n.U_||(n.U_=function(t,r,s){const i=se(t);return i.w_(),new Xv(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(n.datastore,n.asyncQueue,{Eo:()=>Promise.resolve(),Ro:a0.bind(null,n),mo:u0.bind(null,n),f_:c0.bind(null,n),g_:l0.bind(null,n)}),n.B_.push(async e=>{e?(n.U_.s_(),await Xo(n)):(await n.U_.stop(),n.O_.length>0&&(q("RemoteStore",`Stopping write stream with ${n.O_.length} pending writes`),n.O_=[]))})),n.U_}/**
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
 */class Yc{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new hn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(a=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){const a=Date.now()+r,c=new Yc(e,t,a,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new z(V.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Xc(n,e){if(pn("AsyncQueue",`${e}: ${n}`),ai(n))return new z(V.UNAVAILABLE,`${e}: ${n}`);throw n}/**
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
 */class Wr{constructor(e){this.comparator=e?(t,r)=>e(t,r)||H.comparator(t.key,r.key):(t,r)=>H.comparator(t.key,r.key),this.keyedMap=Vs(),this.sortedSet=new De(this.comparator)}static emptySet(e){return new Wr(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,r)=>(e(t),!1))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Wr)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const r=new Wr;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}}/**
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
 */class sh{constructor(){this.W_=new De(H.comparator)}track(e){const t=e.doc.key,r=this.W_.get(t);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(t,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(t):e.type===1&&r.type===2?this.W_=this.W_.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(t,{type:2,doc:e.doc}):Z():this.W_=this.W_.insert(t,e)}G_(){const e=[];return this.W_.inorderTraversal((t,r)=>{e.push(r)}),e}}class ts{constructor(e,t,r,s,i,a,c,l,d){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=d}static fromInitialDocuments(e,t,r,s,i){const a=[];return t.forEach(c=>{a.push({type:0,doc:c})}),new ts(e,t,Wr.emptySet(t),a,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&zo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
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
 */class d0{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some(e=>e.J_())}}class f0{constructor(){this.queries=ih(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(t,r){const s=se(t),i=s.queries;s.queries=ih(),i.forEach((a,c)=>{for(const l of c.j_)l.onError(r)})})(this,new z(V.ABORTED,"Firestore shutting down"))}}function ih(){return new os(n=>of(n),zo)}async function Jc(n,e){const t=se(n);let r=3;const s=e.query;let i=t.queries.get(s);i?!i.H_()&&e.J_()&&(r=2):(i=new d0,r=e.J_()?0:1);try{switch(r){case 0:i.z_=await t.onListen(s,!0);break;case 1:i.z_=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){const c=Xc(a,`Initialization of query '${Ur(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.j_.push(e),e.Z_(t.onlineState),i.z_&&e.X_(i.z_)&&el(t)}async function Zc(n,e){const t=se(n),r=e.query;let s=3;const i=t.queries.get(r);if(i){const a=i.j_.indexOf(e);a>=0&&(i.j_.splice(a,1),i.j_.length===0?s=e.J_()?0:1:!i.H_()&&e.J_()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function p0(n,e){const t=se(n);let r=!1;for(const s of e){const i=s.query,a=t.queries.get(i);if(a){for(const c of a.j_)c.X_(s)&&(r=!0);a.z_=s}}r&&el(t)}function m0(n,e,t){const r=se(n),s=r.queries.get(e);if(s)for(const i of s.j_)i.onError(t);r.queries.delete(e)}function el(n){n.Y_.forEach(e=>{e.next()})}var oc,oh;(oh=oc||(oc={})).ea="default",oh.Cache="cache";class tl{constructor(e,t,r){this.query=e,this.ta=t,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new ts(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.na?this.ia(e)&&(this.ta.next(e),t=!0):this.sa(e,this.onlineState)&&(this.oa(e),t=!0),this.ra=e,t}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let t=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),t=!0),t}sa(e,t){if(!e.fromCache||!this.J_())return!0;const r=t!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}ia(e){if(e.docChanges.length>0)return!0;const t=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}oa(e){e=ts.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==oc.Cache}}/**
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
 */class Ff{constructor(e){this.key=e}}class Uf{constructor(e){this.key=e}}class g0{constructor(e,t){this.query=e,this.Ta=t,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=le(),this.mutatedKeys=le(),this.Aa=af(e),this.Ra=new Wr(this.Aa)}get Va(){return this.Ta}ma(e,t){const r=t?t.fa:new sh,s=t?t.Ra:this.Ra;let i=t?t.mutatedKeys:this.mutatedKeys,a=s,c=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((f,g)=>{const m=s.get(f),b=qo(this.query,g)?g:null,k=!!m&&this.mutatedKeys.has(m.key),M=!!b&&(b.hasLocalMutations||this.mutatedKeys.has(b.key)&&b.hasCommittedMutations);let A=!1;m&&b?m.data.isEqual(b.data)?k!==M&&(r.track({type:3,doc:b}),A=!0):this.ga(m,b)||(r.track({type:2,doc:b}),A=!0,(l&&this.Aa(b,l)>0||d&&this.Aa(b,d)<0)&&(c=!0)):!m&&b?(r.track({type:0,doc:b}),A=!0):m&&!b&&(r.track({type:1,doc:m}),A=!0,(l||d)&&(c=!0)),A&&(b?(a=a.add(b),i=M?i.add(f):i.delete(f)):(a=a.delete(f),i=i.delete(f)))}),this.query.limit!==null)for(;a.size>this.query.limit;){const f=this.query.limitType==="F"?a.last():a.first();a=a.delete(f.key),i=i.delete(f.key),r.track({type:1,doc:f})}return{Ra:a,fa:r,ns:c,mutatedKeys:i}}ga(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){const i=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;const a=e.fa.G_();a.sort((f,g)=>function(b,k){const M=A=>{switch(A){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Z()}};return M(b)-M(k)}(f.type,g.type)||this.Aa(f.doc,g.doc)),this.pa(r),s=s!=null&&s;const c=t&&!s?this.ya():[],l=this.da.size===0&&this.current&&!s?1:0,d=l!==this.Ea;return this.Ea=l,a.length!==0||d?{snapshot:new ts(this.query,e.Ra,i,a,e.mutatedKeys,l===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:c}:{wa:c}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new sh,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach(t=>this.Ta=this.Ta.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Ta=this.Ta.delete(t)),this.current=e.current)}ya(){if(!this.current)return[];const e=this.da;this.da=le(),this.Ra.forEach(r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))});const t=[];return e.forEach(r=>{this.da.has(r)||t.push(new Uf(r))}),this.da.forEach(r=>{e.has(r)||t.push(new Ff(r))}),t}ba(e){this.Ta=e.Ts,this.da=le();const t=this.ma(e.documents);return this.applyChanges(t,!0)}Da(){return ts.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}}class _0{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}}class y0{constructor(e){this.key=e,this.va=!1}}class v0{constructor(e,t,r,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.Ca={},this.Fa=new os(c=>of(c),zo),this.Ma=new Map,this.xa=new Set,this.Oa=new De(H.comparator),this.Na=new Map,this.La=new zc,this.Ba={},this.ka=new Map,this.qa=es.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function E0(n,e,t=!0){const r=Wf(n);let s;const i=r.Fa.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Da()):s=await Bf(r,e,t,!0),s}async function b0(n,e){const t=Wf(n);await Bf(t,e,!0,!1)}async function Bf(n,e,t,r){const s=await zv(n.localStore,jt(e)),i=s.targetId,a=n.sharedClientState.addLocalQueryTarget(i,t);let c;return r&&(c=await w0(n,e,i,a==="current",s.resumeToken)),n.isPrimaryClient&&t&&Mf(n.remoteStore,s),c}async function w0(n,e,t,r,s){n.Ka=(g,m,b)=>async function(M,A,x,O){let $=A.view.ma(x);$.ns&&($=await eh(M.localStore,A.query,!1).then(({documents:S})=>A.view.ma(S,$)));const W=O&&O.targetChanges.get(A.targetId),Y=O&&O.targetMismatches.get(A.targetId)!=null,G=A.view.applyChanges($,M.isPrimaryClient,W,Y);return ch(M,A.targetId,G.wa),G.snapshot}(n,g,m,b);const i=await eh(n.localStore,e,!0),a=new g0(e,i.Ts),c=a.ma(i.documents),l=ui.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),d=a.applyChanges(c,n.isPrimaryClient,l);ch(n,t,d.wa);const f=new _0(e,t,a);return n.Fa.set(e,f),n.Ma.has(t)?n.Ma.get(t).push(e):n.Ma.set(t,[e]),d.snapshot}async function T0(n,e,t){const r=se(n),s=r.Fa.get(e),i=r.Ma.get(s.targetId);if(i.length>1)return r.Ma.set(s.targetId,i.filter(a=>!zo(a,e))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await ic(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),t&&Hc(r.remoteStore,s.targetId),ac(r,s.targetId)}).catch(oi)):(ac(r,s.targetId),await ic(r.localStore,s.targetId,!0))}async function I0(n,e){const t=se(n),r=t.Fa.get(e),s=t.Ma.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),Hc(t.remoteStore,r.targetId))}async function A0(n,e,t){const r=M0(n);try{const s=await function(a,c){const l=se(a),d=ze.now(),f=c.reduce((b,k)=>b.add(k.key),le());let g,m;return l.persistence.runTransaction("Locally write mutations","readwrite",b=>{let k=mn(),M=le();return l.cs.getEntries(b,f).next(A=>{k=A,k.forEach((x,O)=>{O.isValidDocument()||(M=M.add(x))})}).next(()=>l.localDocuments.getOverlayedDocuments(b,k)).next(A=>{g=A;const x=[];for(const O of c){const $=Gy(O,g.get(O.key).overlayedDocument);$!=null&&x.push(new Gn(O.key,$,Xd($.value.mapValue),bt.exists(!0)))}return l.mutationQueue.addMutationBatch(b,d,x,c)}).next(A=>{m=A;const x=A.applyToLocalDocumentSet(g,M);return l.documentOverlayCache.saveOverlays(b,A.batchId,x)})}).then(()=>({batchId:m.batchId,changes:lf(g)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(a,c,l){let d=a.Ba[a.currentUser.toKey()];d||(d=new De(ge)),d=d.insert(c,l),a.Ba[a.currentUser.toKey()]=d}(r,s.batchId,t),await di(r,s.changes),await Xo(r.remoteStore)}catch(s){const i=Xc(s,"Failed to persist write");t.reject(i)}}async function $f(n,e){const t=se(n);try{const r=await Bv(t.localStore,e);e.targetChanges.forEach((s,i)=>{const a=t.Na.get(i);a&&(ye(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1),s.addedDocuments.size>0?a.va=!0:s.modifiedDocuments.size>0?ye(a.va):s.removedDocuments.size>0&&(ye(a.va),a.va=!1))}),await di(t,r,e)}catch(r){await oi(r)}}function ah(n,e,t){const r=se(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){const s=[];r.Fa.forEach((i,a)=>{const c=a.view.Z_(e);c.snapshot&&s.push(c.snapshot)}),function(a,c){const l=se(a);l.onlineState=c;let d=!1;l.queries.forEach((f,g)=>{for(const m of g.j_)m.Z_(c)&&(d=!0)}),d&&el(l)}(r.eventManager,e),s.length&&r.Ca.d_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function S0(n,e,t){const r=se(n);r.sharedClientState.updateQueryState(e,"rejected",t);const s=r.Na.get(e),i=s&&s.key;if(i){let a=new De(H.comparator);a=a.insert(i,lt.newNoDocument(i,re.min()));const c=le().add(i),l=new Ko(re.min(),new Map,new De(ge),a,c);await $f(r,l),r.Oa=r.Oa.remove(i),r.Na.delete(e),nl(r)}else await ic(r.localStore,e,!1).then(()=>ac(r,e,t)).catch(oi)}async function R0(n,e){const t=se(n),r=e.batch.batchId;try{const s=await Uv(t.localStore,e);zf(t,r,null),jf(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await di(t,s)}catch(s){await oi(s)}}async function k0(n,e,t){const r=se(n);try{const s=await function(a,c){const l=se(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let f;return l.mutationQueue.lookupMutationBatch(d,c).next(g=>(ye(g!==null),f=g.keys(),l.mutationQueue.removeMutationBatch(d,g))).next(()=>l.mutationQueue.performConsistencyCheck(d)).next(()=>l.documentOverlayCache.removeOverlaysForBatchId(d,f,c)).next(()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,f)).next(()=>l.localDocuments.getDocuments(d,f))})}(r.localStore,e);zf(r,e,t),jf(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await di(r,s)}catch(s){await oi(s)}}function jf(n,e){(n.ka.get(e)||[]).forEach(t=>{t.resolve()}),n.ka.delete(e)}function zf(n,e,t){const r=se(n);let s=r.Ba[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ba[r.currentUser.toKey()]=s}}function ac(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(const r of n.Ma.get(e))n.Fa.delete(r),t&&n.Ca.$a(r,t);n.Ma.delete(e),n.isPrimaryClient&&n.La.gr(e).forEach(r=>{n.La.containsKey(r)||qf(n,r)})}function qf(n,e){n.xa.delete(e.path.canonicalString());const t=n.Oa.get(e);t!==null&&(Hc(n.remoteStore,t),n.Oa=n.Oa.remove(e),n.Na.delete(t),nl(n))}function ch(n,e,t){for(const r of t)r instanceof Ff?(n.La.addReference(r.key,e),P0(n,r)):r instanceof Uf?(q("SyncEngine","Document no longer in limbo: "+r.key),n.La.removeReference(r.key,e),n.La.containsKey(r.key)||qf(n,r.key)):Z()}function P0(n,e){const t=e.key,r=t.path.canonicalString();n.Oa.get(t)||n.xa.has(r)||(q("SyncEngine","New document in limbo: "+t),n.xa.add(r),nl(n))}function nl(n){for(;n.xa.size>0&&n.Oa.size<n.maxConcurrentLimboResolutions;){const e=n.xa.values().next().value;n.xa.delete(e);const t=new H(Se.fromString(e)),r=n.qa.next();n.Na.set(r,new y0(t)),n.Oa=n.Oa.insert(t,r),Mf(n.remoteStore,new Fn(jt(jo(t.path)),r,"TargetPurposeLimboResolution",Vc.oe))}}async function di(n,e,t){const r=se(n),s=[],i=[],a=[];r.Fa.isEmpty()||(r.Fa.forEach((c,l)=>{a.push(r.Ka(l,e,t).then(d=>{var f;if((d||t)&&r.isPrimaryClient){const g=d?!d.fromCache:(f=t?.targetChanges.get(l.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(l.targetId,g?"current":"not-current")}if(d){s.push(d);const g=Wc.Wi(l.targetId,d);i.push(g)}}))}),await Promise.all(a),r.Ca.d_(s),await async function(l,d){const f=se(l);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",g=>L.forEach(d,m=>L.forEach(m.$i,b=>f.persistence.referenceDelegate.addReference(g,m.targetId,b)).next(()=>L.forEach(m.Ui,b=>f.persistence.referenceDelegate.removeReference(g,m.targetId,b)))))}catch(g){if(!ai(g))throw g;q("LocalStore","Failed to update sequence numbers: "+g)}for(const g of d){const m=g.targetId;if(!g.fromCache){const b=f.os.get(m),k=b.snapshotVersion,M=b.withLastLimboFreeSnapshotVersion(k);f.os=f.os.insert(m,M)}}}(r.localStore,i))}async function C0(n,e){const t=se(n);if(!t.currentUser.isEqual(e)){q("SyncEngine","User change. New user:",e.toKey());const r=await kf(t.localStore,e);t.currentUser=e,function(i,a){i.ka.forEach(c=>{c.forEach(l=>{l.reject(new z(V.CANCELLED,a))})}),i.ka.clear()}(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await di(t,r.hs)}}function D0(n,e){const t=se(n),r=t.Na.get(e);if(r&&r.va)return le().add(r.key);{let s=le();const i=t.Ma.get(e);if(!i)return s;for(const a of i){const c=t.Fa.get(a);s=s.unionWith(c.view.Va)}return s}}function Wf(n){const e=se(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=$f.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=D0.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=S0.bind(null,e),e.Ca.d_=p0.bind(null,e.eventManager),e.Ca.$a=m0.bind(null,e.eventManager),e}function M0(n){const e=se(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=R0.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=k0.bind(null,e),e}class Ao{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Qo(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,t){return null}Ha(e,t){return null}za(e){return Fv(this.persistence,new Lv,e.initialUser,this.serializer)}Ga(e){return new Vv(qc.Zr,this.serializer)}Wa(e){return new Wv}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Ao.provider={build:()=>new Ao};class cc{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>ah(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=C0.bind(null,this.syncEngine),await h0(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new f0}()}createDatastore(e){const t=Qo(e.databaseInfo.databaseId),r=function(i){return new Qv(i)}(e.databaseInfo);return function(i,a,c,l){return new Jv(i,a,c,l)}(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return function(r,s,i,a,c){return new e0(r,s,i,a,c)}(this.localStore,this.datastore,e.asyncQueue,t=>ah(this.syncEngine,t,0),function(){return nh.D()?new nh:new Hv}())}createSyncEngine(e,t){return function(s,i,a,c,l,d,f){const g=new v0(s,i,a,c,l,d);return f&&(g.Qa=!0),g}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await async function(s){const i=se(s);q("RemoteStore","RemoteStore shutting down."),i.L_.add(5),await hi(i),i.k_.shutdown(),i.q_.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}}cc.provider={build:()=>new cc};/**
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
 */class rl{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):pn("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,t){setTimeout(()=>{this.muted||e(t)},0)}}/**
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
 */class V0{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=s,this.user=vt.UNAUTHENTICATED,this.clientId=Kd.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async a=>{q("FirestoreClient","Received user=",a.uid),await this.authCredentialListener(a),this.user=a}),this.appCheckCredentials.start(r,a=>(q("FirestoreClient","Received new app check token=",a),this.appCheckCredentialListener(a,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new hn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const r=Xc(t,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function Ma(n,e){n.asyncQueue.verifyOperationInProgress(),q("FirestoreClient","Initializing OfflineComponentProvider");const t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener(async s=>{r.isEqual(s)||(await kf(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>n.terminate()),n._offlineComponents=e}async function lh(n,e){n.asyncQueue.verifyOperationInProgress();const t=await N0(n);q("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener(r=>rh(e.remoteStore,r)),n.setAppCheckTokenChangeListener((r,s)=>rh(e.remoteStore,s)),n._onlineComponents=e}async function N0(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){q("FirestoreClient","Using user provided OfflineComponentProvider");try{await Ma(n,n._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!function(s){return s.name==="FirebaseError"?s.code===V.FAILED_PRECONDITION||s.code===V.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(t))throw t;Ws("Error using user provided cache. Falling back to memory cache: "+t),await Ma(n,new Ao)}}else q("FirestoreClient","Using default OfflineComponentProvider"),await Ma(n,new Ao);return n._offlineComponents}async function Hf(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(q("FirestoreClient","Using user provided OnlineComponentProvider"),await lh(n,n._uninitializedComponentsProvider._online)):(q("FirestoreClient","Using default OnlineComponentProvider"),await lh(n,new cc))),n._onlineComponents}function O0(n){return Hf(n).then(e=>e.syncEngine)}async function So(n){const e=await Hf(n),t=e.eventManager;return t.onListen=E0.bind(null,e.syncEngine),t.onUnlisten=T0.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=b0.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=I0.bind(null,e.syncEngine),t}function L0(n,e,t={}){const r=new hn;return n.asyncQueue.enqueueAndForget(async()=>function(i,a,c,l,d){const f=new rl({next:m=>{f.Za(),a.enqueueAndForget(()=>Zc(i,g));const b=m.docs.has(c);!b&&m.fromCache?d.reject(new z(V.UNAVAILABLE,"Failed to get document because the client is offline.")):b&&m.fromCache&&l&&l.source==="server"?d.reject(new z(V.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),g=new tl(jo(c.path),f,{includeMetadataChanges:!0,_a:!0});return Jc(i,g)}(await So(n),n.asyncQueue,e,t,r)),r.promise}function x0(n,e,t={}){const r=new hn;return n.asyncQueue.enqueueAndForget(async()=>function(i,a,c,l,d){const f=new rl({next:m=>{f.Za(),a.enqueueAndForget(()=>Zc(i,g)),m.fromCache&&l.source==="server"?d.reject(new z(V.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(m)},error:m=>d.reject(m)}),g=new tl(c,f,{includeMetadataChanges:!0,_a:!0});return Jc(i,g)}(await So(n),n.asyncQueue,e,t,r)),r.promise}/**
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
 */function Gf(n){const e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}/**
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
 */const uh=new Map;/**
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
 */function Kf(n,e,t){if(!t)throw new z(V.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function F0(n,e,t,r){if(e===!0&&r===!0)throw new z(V.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function hh(n){if(!H.isDocumentKey(n))throw new z(V.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function dh(n){if(H.isDocumentKey(n))throw new z(V.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Jo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":Z()}function Ct(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new z(V.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=Jo(n);throw new z(V.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}/**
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
 */class fh{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new z(V.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(t=e.ssl)===null||t===void 0||t;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new z(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}F0("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Gf((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new z(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new z(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new z(V.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class sl{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new fh({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new z(V.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new z(V.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new fh(e),e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new ry;switch(r.type){case"firstParty":return new oy(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new z(V.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(t){const r=uh.get(t);r&&(q("ComponentProvider","Removing Datastore"),uh.delete(t),r.terminate())}(this),Promise.resolve()}}/**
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
 */class Kn{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Kn(this.firestore,e,this._query)}}class pt{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new jn(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new pt(this.firestore,e,this._key)}}class jn extends Kn{constructor(e,t,r){super(e,t,jo(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new pt(this.firestore,null,new H(e))}withConverter(e){return new jn(this.firestore,e,this._path)}}function $e(n,e,...t){if(n=qe(n),Kf("collection","path",e),n instanceof sl){const r=Se.fromString(e,...t);return dh(r),new jn(n,null,r)}{if(!(n instanceof pt||n instanceof jn))throw new z(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(Se.fromString(e,...t));return dh(r),new jn(n.firestore,null,r)}}function wt(n,e,...t){if(n=qe(n),arguments.length===1&&(e=Kd.newId()),Kf("doc","path",e),n instanceof sl){const r=Se.fromString(e,...t);return hh(r),new pt(n,null,new H(r))}{if(!(n instanceof pt||n instanceof jn))throw new z(V.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=n._path.child(Se.fromString(e,...t));return hh(r),new pt(n.firestore,n instanceof jn?n.converter:null,new H(r))}}/**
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
 */class ph{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new Cf(this,"async_queue_retry"),this.Vu=()=>{const r=Da();r&&q("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;const t=Da();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;const t=Da();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise(()=>{});const t=new hn;return this.gu(()=>this.Iu&&this.Au?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Pu.push(e),this.pu()))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!ai(e))throw e;q("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go(()=>this.pu())}}gu(e){const t=this.mu.then(()=>(this.du=!0,e().catch(r=>{this.Eu=r,this.du=!1;const s=function(a){let c=a.message||"";return a.stack&&(c=a.stack.includes(a.message)?a.stack:a.message+`
`+a.stack),c}(r);throw pn("INTERNAL UNHANDLED ERROR: ",s),r}).then(r=>(this.du=!1,r))));return this.mu=t,t}enqueueAfterDelay(e,t,r){this.fu(),this.Ru.indexOf(e)>-1&&(t=0);const s=Yc.createAndSchedule(this,e,t,r,i=>this.yu(i));return this.Tu.push(s),s}fu(){this.Eu&&Z()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(const t of this.Tu)if(t.timerId===e)return!0;return!1}bu(e){return this.wu().then(()=>{this.Tu.sort((t,r)=>t.targetTimeMs-r.targetTimeMs);for(const t of this.Tu)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.wu()})}Du(e){this.Ru.push(e)}yu(e){const t=this.Tu.indexOf(e);this.Tu.splice(t,1)}}function mh(n){return function(t,r){if(typeof t!="object"||t===null)return!1;const s=t;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(n,["next","error","complete"])}class gn extends sl{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new ph,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new ph(e),this._firestoreClient=void 0,await e}}}function U0(n,e,t){t||(t="(default)");const r=Dc(n,"firestore");if(r.isInitialized(t)){const s=r.getImmediate({identifier:t}),i=r.getOptions(t);if(zs(i,e))return s;throw new z(V.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new z(V.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new z(V.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return r.initialize({options:e,instanceIdentifier:t})}function fi(n){if(n._terminated)throw new z(V.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||B0(n),n._firestoreClient}function B0(n){var e,t,r;const s=n._freezeSettings(),i=function(c,l,d,f){return new vy(c,l,d,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Gf(f.experimentalLongPollingOptions),f.useFetchStreams)}(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,s);n._componentsProvider||!((t=s.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),n._firestoreClient=new V0(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&function(c){const l=c?._online.build();return{_offline:c?._offline.build(l),_online:l}}(n._componentsProvider))}/**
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
 */class ns{constructor(e){this._byteString=e}static fromBase64String(e){try{return new ns(nt.fromBase64String(e))}catch(t){throw new z(V.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new ns(nt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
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
 */class cs{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new z(V.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new et(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class il{constructor(e){this._methodName=e}}/**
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
 */class ol{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new z(V.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new z(V.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return ge(this._lat,e._lat)||ge(this._long,e._long)}}/**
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
 */class al{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}}/**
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
 */const $0=/^__.*__$/;class j0{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new Gn(e,this.data,this.fieldMask,t,this.fieldTransforms):new li(e,this.data,t,this.fieldTransforms)}}class Qf{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new Gn(e,this.data,this.fieldMask,t,this.fieldTransforms)}}function Yf(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Z()}}class cl{constructor(e,t,r,s,i,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.vu(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new cl(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.Ou(e),s}Nu(e){var t;const r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Fu({path:r,xu:!1});return s.vu(),s}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return Ro(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(Yf(this.Cu)&&$0.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}}class z0{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||Qo(e)}Qu(e,t,r,s=!1){return new cl({Cu:e,methodName:t,qu:r,path:et.emptyPath(),xu:!1,ku:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Zo(n){const e=n._freezeSettings(),t=Qo(n._databaseId);return new z0(n._databaseId,!!e.ignoreUndefinedProperties,t)}function Xf(n,e,t,r,s,i={}){const a=n.Qu(i.merge||i.mergeFields?2:0,e,t,s);ll("Data must be an object, but it was:",a,r);const c=ep(r,a);let l,d;if(i.merge)l=new St(a.fieldMask),d=a.fieldTransforms;else if(i.mergeFields){const f=[];for(const g of i.mergeFields){const m=lc(e,g,t);if(!a.contains(m))throw new z(V.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);np(f,m)||f.push(m)}l=new St(f),d=a.fieldTransforms.filter(g=>l.covers(g.field))}else l=null,d=a.fieldTransforms;return new j0(new Et(c),l,d)}class ea extends il{_toFieldTransform(e){if(e.Cu!==2)throw e.Cu===1?e.Bu(`${this._methodName}() can only appear at the top level of your update data`):e.Bu(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof ea}}function Jf(n,e,t,r){const s=n.Qu(1,e,t);ll("Data must be an object, but it was:",s,r);const i=[],a=Et.empty();Rr(r,(l,d)=>{const f=ul(e,l,t);d=qe(d);const g=s.Nu(f);if(d instanceof ea)i.push(f);else{const m=pi(d,g);m!=null&&(i.push(f),a.set(f,m))}});const c=new St(i);return new Qf(a,c,s.fieldTransforms)}function Zf(n,e,t,r,s,i){const a=n.Qu(1,e,t),c=[lc(e,r,t)],l=[s];if(i.length%2!=0)throw new z(V.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)c.push(lc(e,i[m])),l.push(i[m+1]);const d=[],f=Et.empty();for(let m=c.length-1;m>=0;--m)if(!np(d,c[m])){const b=c[m];let k=l[m];k=qe(k);const M=a.Nu(b);if(k instanceof ea)d.push(b);else{const A=pi(k,M);A!=null&&(d.push(b),f.set(b,A))}}const g=new St(d);return new Qf(f,g,a.fieldTransforms)}function q0(n,e,t,r=!1){return pi(t,n.Qu(r?4:3,e))}function pi(n,e){if(tp(n=qe(n)))return ll("Unsupported field value:",e,n),ep(n,e);if(n instanceof il)return function(r,s){if(!Yf(s.Cu))throw s.Bu(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Bu(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return function(r,s){const i=[];let a=0;for(const c of r){let l=pi(c,s.Lu(a));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),a++}return{arrayValue:{values:i}}}(n,e)}return function(r,s){if((r=qe(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return $y(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=ze.fromDate(r);return{timestampValue:To(s.serializer,i)}}if(r instanceof ze){const i=new ze(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:To(s.serializer,i)}}if(r instanceof ol)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof ns)return{bytesValue:bf(s.serializer,r._byteString)};if(r instanceof pt){const i=s.databaseId,a=r.firestore._databaseId;if(!a.isEqual(i))throw s.Bu(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:jc(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof al)return function(a,c){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:a.toArray().map(l=>{if(typeof l!="number")throw c.Bu("VectorValues must only contain numeric values.");return Uc(c.serializer,l)})}}}}}}(r,s);throw s.Bu(`Unsupported field value: ${Jo(r)}`)}(n,e)}function ep(n,e){const t={};return Qd(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Rr(n,(r,s)=>{const i=pi(s,e.Mu(r));i!=null&&(t[r]=i)}),{mapValue:{fields:t}}}function tp(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ze||n instanceof ol||n instanceof ns||n instanceof pt||n instanceof il||n instanceof al)}function ll(n,e,t){if(!tp(t)||!function(s){return typeof s=="object"&&s!==null&&(Object.getPrototypeOf(s)===Object.prototype||Object.getPrototypeOf(s)===null)}(t)){const r=Jo(t);throw r==="an object"?e.Bu(n+" a custom object"):e.Bu(n+" "+r)}}function lc(n,e,t){if((e=qe(e))instanceof cs)return e._internalPath;if(typeof e=="string")return ul(n,e);throw Ro("Field path arguments must be of type string or ",n,!1,void 0,t)}const W0=new RegExp("[~\\*/\\[\\]]");function ul(n,e,t){if(e.search(W0)>=0)throw Ro(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new cs(...e.split("."))._internalPath}catch{throw Ro(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Ro(n,e,t,r,s){const i=r&&!r.isEmpty(),a=s!==void 0;let c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||a)&&(l+=" (found",i&&(l+=` in field ${r}`),a&&(l+=` in document ${s}`),l+=")"),new z(V.INVALID_ARGUMENT,c+n+l)}function np(n,e){return n.some(t=>t.isEqual(e))}/**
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
 */class rp{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new pt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new H0(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const t=this._document.data.field(hl("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}}class H0 extends rp{data(){return super.data()}}function hl(n,e){return typeof e=="string"?ul(n,e):e instanceof cs?e._internalPath:e._delegate._internalPath}/**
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
 */function sp(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new z(V.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class dl{}class ip extends dl{}function dt(n,e,...t){let r=[];e instanceof dl&&r.push(e),r=r.concat(t),function(i){const a=i.filter(l=>l instanceof fl).length,c=i.filter(l=>l instanceof ta).length;if(a>1||a>0&&c>0)throw new z(V.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(const s of r)n=s._apply(n);return n}class ta extends ip{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new ta(e,t,r)}_apply(e){const t=this._parse(e);return op(e._query,t),new Kn(e.firestore,e.converter,ec(e._query,t))}_parse(e){const t=Zo(e.firestore);return function(i,a,c,l,d,f,g){let m;if(d.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new z(V.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){_h(g,f);const b=[];for(const k of g)b.push(gh(l,i,k));m={arrayValue:{values:b}}}else m=gh(l,i,g)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||_h(g,f),m=q0(c,a,g,f==="in"||f==="not-in");return Be.create(d,f,m)}(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}}function Ce(n,e,t){const r=e,s=hl("where",n);return ta._create(s,r,t)}class fl extends dl{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new fl(e,t)}_parse(e){const t=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return t.length===1?t[0]:Nt.create(t,this._getOperator())}_apply(e){const t=this._parse(e);return t.getFilters().length===0?e:(function(s,i){let a=s;const c=i.getFlattenedFilters();for(const l of c)op(a,l),a=ec(a,l)}(e._query,t),new Kn(e.firestore,e.converter,ec(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class pl extends ip{constructor(e,t,r){super(),this.type=e,this._limit=t,this._limitType=r}static _create(e,t,r){return new pl(e,t,r)}_apply(e){return new Kn(e.firestore,e.converter,Eo(e._query,this._limit,this._limitType))}}function gr(n){return pl._create("limit",n,"F")}function gh(n,e,t){if(typeof(t=qe(t))=="string"){if(t==="")throw new z(V.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!sf(e)&&t.indexOf("/")!==-1)throw new z(V.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);const r=e.path.child(Se.fromString(t));if(!H.isDocumentKey(r))throw new z(V.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return xu(n,new H(r))}if(t instanceof pt)return xu(n,t._key);throw new z(V.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Jo(t)}.`)}function _h(n,e){if(!Array.isArray(n)||n.length===0)throw new z(V.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function op(n,e){const t=function(s,i){for(const a of s)for(const c of a.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null}(n.filters,function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(t!==null)throw t===e.op?new z(V.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new z(V.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}class G0{convertValue(e,t="none"){switch(Ir(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Ve(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Tr(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw Z()}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const r={};return Rr(e,(s,i)=>{r[s]=this.convertValue(i,t)}),r}convertVectorValue(e){var t,r,s;const i=(s=(r=(t=e.fields)===null||t===void 0?void 0:t.value.arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.map(a=>Ve(a.doubleValue));return new al(i)}convertGeoPoint(e){return new ol(Ve(e.latitude),Ve(e.longitude))}convertArray(e,t){return(e.values||[]).map(r=>this.convertValue(r,t))}convertServerTimestamp(e,t){switch(t){case"previous":const r=Oc(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(Gs(e));default:return null}}convertTimestamp(e){const t=Wn(e);return new ze(t.seconds,t.nanos)}convertDocumentKey(e,t){const r=Se.fromString(e);ye(Rf(r));const s=new Ks(r.get(1),r.get(3)),i=new H(r.popFirst(5));return s.isEqual(t)||pn(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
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
 */function ap(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}/**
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
 */class Os{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class cp extends rp{constructor(e,t,r,s,i,a){super(e,t,r,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new no(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const r=this._document.data.field(hl("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}}class no extends cp{data(e={}){return super.data(e)}}class lp{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Os(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(r=>{e.call(t,new no(this._firestore,this._userDataWriter,r.key,r,new Os(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new z(V.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map(c=>{const l=new no(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Os(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}})}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(c=>i||c.type!==3).map(c=>{const l=new no(s._firestore,s._userDataWriter,c.doc.key,c.doc,new Os(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,f=-1;return c.type!==0&&(d=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),f=a.indexOf(c.doc.key)),{type:K0(c.type),doc:l,oldIndex:d,newIndex:f}})}}(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}}function K0(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Z()}}/**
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
 */function Q0(n){n=Ct(n,pt);const e=Ct(n.firestore,gn);return L0(fi(e),n._key).then(t=>up(e,n,t))}class ml extends G0{constructor(e){super(),this.firestore=e}convertBytes(e){return new ns(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new pt(this.firestore,null,t)}}function Y0(n){n=Ct(n,Kn);const e=Ct(n.firestore,gn),t=fi(e),r=new ml(e);return sp(n._query),x0(t,n._query).then(s=>new lp(e,r,n,s))}function X0(n,e,t,...r){n=Ct(n,pt);const s=Ct(n.firestore,gn),i=Zo(s);let a;return a=typeof(e=qe(e))=="string"||e instanceof cs?Zf(i,"updateDoc",n._key,e,t,r):Jf(i,"updateDoc",n._key,e),na(s,[a.toMutation(n._key,bt.exists(!0))])}function J0(n){return na(Ct(n.firestore,gn),[new Go(n._key,bt.none())])}function Z0(n,e){const t=Ct(n.firestore,gn),r=wt(n),s=ap(n.converter,e);return na(t,[Xf(Zo(n.firestore),"addDoc",r._key,s,n.converter!==null,{}).toMutation(r._key,bt.exists(!1))]).then(()=>r)}function eE(n,...e){var t,r,s;n=qe(n);let i={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||mh(e[a])||(i=e[a],a++);const c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(mh(e[a])){const g=e[a];e[a]=(t=g.next)===null||t===void 0?void 0:t.bind(g),e[a+1]=(r=g.error)===null||r===void 0?void 0:r.bind(g),e[a+2]=(s=g.complete)===null||s===void 0?void 0:s.bind(g)}let l,d,f;if(n instanceof pt)d=Ct(n.firestore,gn),f=jo(n._key.path),l={next:g=>{e[a]&&e[a](up(d,n,g))},error:e[a+1],complete:e[a+2]};else{const g=Ct(n,Kn);d=Ct(g.firestore,gn),f=g._query;const m=new ml(d);l={next:b=>{e[a]&&e[a](new lp(d,m,g,b))},error:e[a+1],complete:e[a+2]},sp(n._query)}return function(m,b,k,M){const A=new rl(M),x=new tl(b,A,k);return m.asyncQueue.enqueueAndForget(async()=>Jc(await So(m),x)),()=>{A.Za(),m.asyncQueue.enqueueAndForget(async()=>Zc(await So(m),x))}}(fi(d),f,c,l)}function na(n,e){return function(r,s){const i=new hn;return r.asyncQueue.enqueueAndForget(async()=>A0(await O0(r),s,i)),i.promise}(fi(n),e)}function up(n,e,t){const r=t.docs.get(e._key),s=new ml(n);return new cp(n,s,e._key,r,new Os(t.hasPendingWrites,t.fromCache),e.converter)}/**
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
 */class tE{constructor(e,t){this._firestore=e,this._commitHandler=t,this._mutations=[],this._committed=!1,this._dataReader=Zo(e)}set(e,t,r){this._verifyNotCommitted();const s=Va(e,this._firestore),i=ap(s.converter,t,r),a=Xf(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(a.toMutation(s._key,bt.none())),this}update(e,t,r,...s){this._verifyNotCommitted();const i=Va(e,this._firestore);let a;return a=typeof(t=qe(t))=="string"||t instanceof cs?Zf(this._dataReader,"WriteBatch.update",i._key,t,r,s):Jf(this._dataReader,"WriteBatch.update",i._key,t),this._mutations.push(a.toMutation(i._key,bt.exists(!0))),this}delete(e){this._verifyNotCommitted();const t=Va(e,this._firestore);return this._mutations=this._mutations.concat(new Go(t._key,bt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new z(V.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Va(n,e){if((n=qe(n)).firestore!==e)throw new z(V.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return n}/**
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
 */function nE(n){return fi(n=Ct(n,gn)),new tE(n,e=>na(n,e))}(function(e,t=!0){(function(s){is=s})(ss),Yr(new br("firestore",(r,{instanceIdentifier:s,options:i})=>{const a=r.getProvider("app").getImmediate(),c=new gn(new sy(r.getProvider("auth-internal")),new cy(r.getProvider("app-check-internal")),function(d,f){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new z(V.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ks(d.options.projectId,f)}(a,s),a);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c},"PUBLIC").setMultipleInstances(!0)),$n(Mu,"4.7.3",e),$n(Mu,"4.7.3","esm2017")})();function gl(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(n);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(n,r[s])&&(t[r[s]]=n[r[s]]);return t}function hp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const rE=hp,dp=new si("auth","Firebase",hp());/**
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
 */const ko=new Pc("@firebase/auth");function sE(n,...e){ko.logLevel<=he.WARN&&ko.warn(`Auth (${ss}): ${n}`,...e)}function ro(n,...e){ko.logLevel<=he.ERROR&&ko.error(`Auth (${ss}): ${n}`,...e)}/**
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
 */function _n(n,...e){throw _l(n,...e)}function qt(n,...e){return _l(n,...e)}function fp(n,e,t){const r=Object.assign(Object.assign({},rE()),{[e]:t});return new si("auth","Firebase",r).create(e,{appName:n.name})}function zn(n){return fp(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function _l(n,...e){if(typeof n!="string"){const t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return dp.create(n,...e)}function J(n,e,...t){if(!n)throw _l(e,...t)}function cn(n){const e="INTERNAL ASSERTION FAILED: "+n;throw ro(e),new Error(e)}function yn(n,e){n||cn(e)}/**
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
 */function uc(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function iE(){return yh()==="http:"||yh()==="https:"}function yh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}/**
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
 */function oE(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(iE()||Vg()||"connection"in navigator)?navigator.onLine:!0}function aE(){if(typeof navigator>"u")return null;const n=navigator;return n.languages&&n.languages[0]||n.language||null}/**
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
 */class mi{constructor(e,t){this.shortDelay=e,this.longDelay=t,yn(t>e,"Short delay should be less than long delay!"),this.isMobile=Cg()||Ng()}get(){return oE()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function yl(n,e){yn(n.emulator,"Emulator should always be set here");const{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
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
 */class pp{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;cn("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;cn("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;cn("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const cE={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const lE=new mi(3e4,6e4);function ra(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function ls(n,e,t,r,s={}){return mp(n,s,async()=>{let i={},a={};r&&(e==="GET"?a=r:i={body:JSON.stringify(r)});const c=ii(Object.assign({key:n.config.apiKey},a)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);const d=Object.assign({method:e,headers:l},i);return Mg()||(d.referrerPolicy="no-referrer"),pp.fetch()(_p(n,n.config.apiHost,t,c),d)})}async function mp(n,e,t){n._canInitEmulator=!1;const r=Object.assign(Object.assign({},cE),e);try{const s=new uE(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const a=await i.json();if("needConfirmation"in a)throw ji(n,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{const c=i.ok?a.errorMessage:a.error.message,[l,d]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw ji(n,"credential-already-in-use",a);if(l==="EMAIL_EXISTS")throw ji(n,"email-already-in-use",a);if(l==="USER_DISABLED")throw ji(n,"user-disabled",a);const f=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw fp(n,f,d);_n(n,f)}}catch(s){if(s instanceof vn)throw s;_n(n,"network-request-failed",{message:String(s)})}}async function gp(n,e,t,r,s={}){const i=await ls(n,e,t,r,s);return"mfaPendingCredential"in i&&_n(n,"multi-factor-auth-required",{_serverResponse:i}),i}function _p(n,e,t,r){const s=`${e}${t}?${r}`;return n.config.emulator?yl(n.config,s):`${n.config.apiScheme}://${s}`}class uE{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(qt(this.auth,"network-request-failed")),lE.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function ji(n,e,t){const r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);const s=qt(n,e,r);return s.customData._tokenResponse=t,s}/**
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
 */async function hE(n,e){return ls(n,"POST","/v1/accounts:delete",e)}async function yp(n,e){return ls(n,"POST","/v1/accounts:lookup",e)}/**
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
 */function $s(n){if(n)try{const e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function dE(n,e=!1){const t=qe(n),r=await t.getIdToken(e),s=vl(r);J(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:r,authTime:$s(Na(s.auth_time)),issuedAtTime:$s(Na(s.iat)),expirationTime:$s(Na(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Na(n){return Number(n)*1e3}function vl(n){const[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return ro("JWT malformed, contained fewer than 3 sections"),null;try{const s=Nd(t);return s?JSON.parse(s):(ro("Failed to decode base64 JWT payload"),null)}catch(s){return ro("Caught error parsing JWT payload as JSON",s?.toString()),null}}function vh(n){const e=vl(n);return J(e,"internal-error"),J(typeof e.exp<"u","internal-error"),J(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function Js(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof vn&&fE(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function fE({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}/**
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
 */class pE{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class hc{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=$s(this.lastLoginAt),this.creationTime=$s(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Po(n){var e;const t=n.auth,r=await n.getIdToken(),s=await Js(n,yp(t,{idToken:r}));J(s?.users.length,t,"internal-error");const i=s.users[0];n._notifyReloadListener(i);const a=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?vp(i.providerUserInfo):[],c=gE(n.providerData,a),l=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!c?.length,f=l?d:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new hc(i.createdAt,i.lastLoginAt),isAnonymous:f};Object.assign(n,g)}async function mE(n){const e=qe(n);await Po(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function gE(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function vp(n){return n.map(e=>{var{providerId:t}=e,r=gl(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function _E(n,e){const t=await mp(n,{},async()=>{const r=ii({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,a=_p(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();return c["Content-Type"]="application/x-www-form-urlencoded",pp.fetch()(a,{method:"POST",headers:c,body:r})});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function yE(n,e){return ls(n,"POST","/v2/accounts:revokeToken",ra(n,e))}/**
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
 */class Hr{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){J(e.idToken,"internal-error"),J(typeof e.idToken<"u","internal-error"),J(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):vh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){J(e.length!==0,"internal-error");const t=vh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(J(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:r,refreshToken:s,expiresIn:i}=await _E(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){const{refreshToken:r,accessToken:s,expirationTime:i}=t,a=new Hr;return r&&(J(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),s&&(J(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(J(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Hr,this.toJSON())}_performRefresh(){return cn("not implemented")}}/**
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
 */function Dn(n,e){J(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}class ln{constructor(e){var{uid:t,auth:r,stsTokenManager:s}=e,i=gl(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new pE(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new hc(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const t=await Js(this,this.stsTokenManager.getToken(this.auth,e));return J(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return dE(this,e)}reload(){return mE(this)}_assign(e){this!==e&&(J(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const t=new ln(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){J(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await Po(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(an(this.auth.app))return Promise.reject(zn(this.auth));const e=await this.getIdToken();return await Js(this,hE(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,s,i,a,c,l,d,f;const g=(r=t.displayName)!==null&&r!==void 0?r:void 0,m=(s=t.email)!==null&&s!==void 0?s:void 0,b=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,k=(a=t.photoURL)!==null&&a!==void 0?a:void 0,M=(c=t.tenantId)!==null&&c!==void 0?c:void 0,A=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,x=(d=t.createdAt)!==null&&d!==void 0?d:void 0,O=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:$,emailVerified:W,isAnonymous:Y,providerData:G,stsTokenManager:S}=t;J($&&S,e,"internal-error");const E=Hr.fromJSON(this.name,S);J(typeof $=="string",e,"internal-error"),Dn(g,e.name),Dn(m,e.name),J(typeof W=="boolean",e,"internal-error"),J(typeof Y=="boolean",e,"internal-error"),Dn(b,e.name),Dn(k,e.name),Dn(M,e.name),Dn(A,e.name),Dn(x,e.name),Dn(O,e.name);const w=new ln({uid:$,auth:e,email:m,emailVerified:W,displayName:g,isAnonymous:Y,photoURL:k,phoneNumber:b,tenantId:M,stsTokenManager:E,createdAt:x,lastLoginAt:O});return G&&Array.isArray(G)&&(w.providerData=G.map(I=>Object.assign({},I))),A&&(w._redirectEventId=A),w}static async _fromIdTokenResponse(e,t,r=!1){const s=new Hr;s.updateFromServerResponse(t);const i=new ln({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Po(i),i}static async _fromGetAccountInfoResponse(e,t,r){const s=t.users[0];J(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?vp(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,c=new Hr;c.updateFromIdToken(r);const l=new ln({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:a}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new hc(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(l,d),l}}/**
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
 */const Eh=new Map;function un(n){yn(n instanceof Function,"Expected a class definition");let e=Eh.get(n);return e?(yn(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Eh.set(n,e),e)}/**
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
 */class Ep{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Ep.type="NONE";const bh=Ep;/**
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
 */function so(n,e,t){return`firebase:${n}:${e}:${t}`}class Gr{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=so(this.userKey,s.apiKey,i),this.fullPersistenceKey=so("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?ln._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new Gr(un(bh),e,r);const s=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||un(bh);const a=so(r,e.config.apiKey,e.name);let c=null;for(const d of t)try{const f=await d._get(a);if(f){const g=ln._fromJSON(e,f);d!==i&&(c=g),i=d;break}}catch{}const l=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new Gr(i,e,r):(i=l[0],c&&await i._set(a,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(a)}catch{}})),new Gr(i,e,r))}}/**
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
 */function wh(n){const e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Ip(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(bp(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Sp(e))return"Blackberry";if(Rp(e))return"Webos";if(wp(e))return"Safari";if((e.includes("chrome/")||Tp(e))&&!e.includes("edge/"))return"Chrome";if(Ap(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function bp(n=ut()){return/firefox\//i.test(n)}function wp(n=ut()){const e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Tp(n=ut()){return/crios\//i.test(n)}function Ip(n=ut()){return/iemobile/i.test(n)}function Ap(n=ut()){return/android/i.test(n)}function Sp(n=ut()){return/blackberry/i.test(n)}function Rp(n=ut()){return/webos/i.test(n)}function El(n=ut()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function vE(n=ut()){var e;return El(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function EE(){return Og()&&document.documentMode===10}function kp(n=ut()){return El(n)||Ap(n)||Rp(n)||Sp(n)||/windows phone/i.test(n)||Ip(n)}/**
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
 */function Pp(n,e=[]){let t;switch(n){case"Browser":t=wh(ut());break;case"Worker":t=`${wh(ut())}-${n}`;break;default:t=n}const r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${ss}/${r}`}/**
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
 */class bE{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const r=i=>new Promise((a,c)=>{try{const l=e(i);a(l)}catch(l){c(l)}});r.onAbort=t,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}}/**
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
 */async function wE(n,e={}){return ls(n,"GET","/v2/passwordPolicy",ra(n,e))}/**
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
 */const TE=6;class IE{constructor(e){var t,r,s,i;const a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:TE,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,s,i,a,c;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(s=l.containsLowercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(a=l.containsNumericCharacter)!==null&&a!==void 0?a:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class AE{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Th(this),this.idTokenSubscription=new Th(this),this.beforeStateQueue=new bE(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=dp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=un(t)),this._initializationPromise=this.queue(async()=>{var r,s;if(!this._deleted&&(this.persistenceManager=await Gr.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const t=await yp(this,{idToken:e}),r=await ln._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(an(this.app)){const a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=s?._redirectEventId,l=await this.tryRedirectSignIn(e);(!a||a===c)&&l?.user&&(s=l.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return J(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Po(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=aE()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(an(this.app))return Promise.reject(zn(this));const t=e?qe(e):null;return t&&J(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&J(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return an(this.app)?Promise.reject(zn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return an(this.app)?Promise.reject(zn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(un(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await wE(this),t=new IE(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new si("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await yE(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){const r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&un(e)||this._popupRedirectResolver;J(t,this,"argument-error"),this.redirectPersistenceManager=await Gr.create(this,[un(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let a=!1;const c=this._isInitialized?Promise.resolve():this._initializationPromise;if(J(c,this,"internal-error"),c.then(()=>{a||i(this.currentUser)}),typeof t=="function"){const l=e.addObserver(t,r,s);return()=>{a=!0,l()}}else{const l=e.addObserver(t);return()=>{a=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return J(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Pp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;const t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&sE(`Error while retrieving App Check token: ${t.error}`),t?.token}}function sa(n){return qe(n)}class Th{constructor(e){this.auth=e,this.observer=null,this.addObserver=zg(t=>this.observer=t)}get next(){return J(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let bl={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function SE(n){bl=n}function RE(n){return bl.loadJS(n)}function kE(){return bl.gapiScript}function PE(n){return`__${n}${Math.floor(Math.random()*1e6)}`}/**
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
 */function CE(n,e){const t=Dc(n,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(zs(i,e??{}))return s;_n(s,"already-initialized")}return t.initialize({options:e})}function DE(n,e){const t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(un);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}function ME(n,e,t){const r=sa(n);J(r._canInitEmulator,r,"emulator-config-failed"),J(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=Cp(e),{host:a,port:c}=VE(e),l=c===null?"":`:${c}`;r.config.emulator={url:`${i}//${a}${l}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:a,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})}),NE()}function Cp(n){const e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function VE(n){const e=Cp(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};const r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:Ih(r.substr(i.length+1))}}else{const[i,a]=r.split(":");return{host:i,port:Ih(a)}}}function Ih(n){if(!n)return null;const e=Number(n);return isNaN(e)?null:e}function NE(){function n(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}/**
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
 */class Dp{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return cn("not implemented")}_getIdTokenResponse(e){return cn("not implemented")}_linkToIdToken(e,t){return cn("not implemented")}_getReauthenticationResolver(e){return cn("not implemented")}}/**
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
 */async function Kr(n,e){return gp(n,"POST","/v1/accounts:signInWithIdp",ra(n,e))}/**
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
 */const OE="http://localhost";class Ar extends Dp{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Ar(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):_n("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=t,i=gl(t,["providerId","signInMethod"]);if(!r||!s)return null;const a=new Ar(r,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){const t=this.buildRequest();return Kr(e,t)}_linkToIdToken(e,t){const r=this.buildRequest();return r.idToken=t,Kr(e,r)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Kr(e,t)}buildRequest(){const e={requestUri:OE,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=ii(t)}return e}}/**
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
 */class Mp{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class gi extends Mp{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Nn extends gi{constructor(){super("facebook.com")}static credential(e){return Ar._fromParams({providerId:Nn.PROVIDER_ID,signInMethod:Nn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Nn.credentialFromTaggedObject(e)}static credentialFromError(e){return Nn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Nn.credential(e.oauthAccessToken)}catch{return null}}}Nn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Nn.PROVIDER_ID="facebook.com";/**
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
 */class On extends gi{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Ar._fromParams({providerId:On.PROVIDER_ID,signInMethod:On.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return On.credentialFromTaggedObject(e)}static credentialFromError(e){return On.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return On.credential(t,r)}catch{return null}}}On.GOOGLE_SIGN_IN_METHOD="google.com";On.PROVIDER_ID="google.com";/**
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
 */class Ln extends gi{constructor(){super("github.com")}static credential(e){return Ar._fromParams({providerId:Ln.PROVIDER_ID,signInMethod:Ln.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ln.credentialFromTaggedObject(e)}static credentialFromError(e){return Ln.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ln.credential(e.oauthAccessToken)}catch{return null}}}Ln.GITHUB_SIGN_IN_METHOD="github.com";Ln.PROVIDER_ID="github.com";/**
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
 */class xn extends gi{constructor(){super("twitter.com")}static credential(e,t){return Ar._fromParams({providerId:xn.PROVIDER_ID,signInMethod:xn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return xn.credentialFromTaggedObject(e)}static credentialFromError(e){return xn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return xn.credential(t,r)}catch{return null}}}xn.TWITTER_SIGN_IN_METHOD="twitter.com";xn.PROVIDER_ID="twitter.com";/**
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
 */class Sr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){const i=await ln._fromIdTokenResponse(e,r,s),a=Ah(r);return new Sr({user:i,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);const s=Ah(r);return new Sr({user:e,providerId:s,_tokenResponse:r,operationType:t})}}function Ah(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}/**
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
 */class Co extends vn{constructor(e,t,r,s){var i;super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Co.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new Co(e,t,r,s)}}function Vp(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Co._fromErrorAndOperation(n,i,e,r):i})}async function LE(n,e,t=!1){const r=await Js(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Sr._forOperation(n,"link",r)}/**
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
 */async function xE(n,e,t=!1){const{auth:r}=n;if(an(r.app))return Promise.reject(zn(r));const s="reauthenticate";try{const i=await Js(n,Vp(r,s,e,n),t);J(i.idToken,r,"internal-error");const a=vl(i.idToken);J(a,r,"internal-error");const{sub:c}=a;return J(n.uid===c,r,"user-mismatch"),Sr._forOperation(n,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&_n(r,"user-mismatch"),i}}/**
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
 */async function FE(n,e,t=!1){if(an(n.app))return Promise.reject(zn(n));const r="signIn",s=await Vp(n,r,e),i=await Sr._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}/**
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
 */async function UE(n,e){return gp(n,"POST","/v1/accounts:signInWithCustomToken",ra(n,e))}/**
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
 */async function BE(n,e){if(an(n.app))return Promise.reject(zn(n));const t=sa(n),r=await UE(t,{token:e,returnSecureToken:!0}),s=await Sr._fromIdTokenResponse(t,"signIn",r);return await t._updateCurrentUser(s.user),s}function $E(n,e,t,r){return qe(n).onIdTokenChanged(e,t,r)}function jE(n,e,t){return qe(n).beforeAuthStateChanged(e,t)}function zE(n){return qe(n).signOut()}const Do="__sak";/**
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
 */class Np{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Do,"1"),this.storage.removeItem(Do),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const qE=1e3,WE=10;class Op extends Np{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=kp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,l)=>{this.notifyListeners(a,l)});return}const r=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},i=this.storage.getItem(r);EE()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,WE):s()}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},qE)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}Op.type="LOCAL";const HE=Op;/**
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
 */class Lp extends Np{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}Lp.type="SESSION";const xp=Lp;/**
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
 */function GE(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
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
 */class ia{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const r=new ia(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:r,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const c=Array.from(a).map(async d=>d(t.origin,i)),l=await GE(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}ia.receivers=[];/**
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
 */function wl(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}/**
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
 */class KE{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((c,l)=>{const d=wl("",20);s.port1.start();const f=setTimeout(()=>{l(new Error("unsupported_event"))},r);a={messageChannel:s,onMessage(g){const m=g;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(m.data.response);break;default:clearTimeout(f),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}}/**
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
 */function Wt(){return window}function QE(n){Wt().location.href=n}/**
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
 */function Fp(){return typeof Wt().WorkerGlobalScope<"u"&&typeof Wt().importScripts=="function"}async function YE(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function XE(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function JE(){return Fp()?self:null}/**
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
 */const Up="firebaseLocalStorageDb",ZE=1,Mo="firebaseLocalStorage",Bp="fbase_key";class _i{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}}function oa(n,e){return n.transaction([Mo],e?"readwrite":"readonly").objectStore(Mo)}function eb(){const n=indexedDB.deleteDatabase(Up);return new _i(n).toPromise()}function dc(){const n=indexedDB.open(Up,ZE);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{const r=n.result;try{r.createObjectStore(Mo,{keyPath:Bp})}catch(s){t(s)}}),n.addEventListener("success",async()=>{const r=n.result;r.objectStoreNames.contains(Mo)?e(r):(r.close(),await eb(),e(await dc()))})})}async function Sh(n,e,t){const r=oa(n,!0).put({[Bp]:e,value:t});return new _i(r).toPromise()}async function tb(n,e){const t=oa(n,!1).get(e),r=await new _i(t).toPromise();return r===void 0?null:r.value}function Rh(n,e){const t=oa(n,!0).delete(e);return new _i(t).toPromise()}const nb=800,rb=3;class $p{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await dc(),this.db)}async _withRetries(e){let t=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(t++>rb)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Fp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=ia._getInstance(JE()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await YE(),!this.activeServiceWorker)return;this.sender=new KE(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||XE()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await dc();return await Sh(e,Do,"1"),await Rh(e,Do),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Sh(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){const t=await this._withRetries(r=>tb(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Rh(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=oa(s,!1).getAll();return new _i(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const t=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),nb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}$p.type="LOCAL";const sb=$p;new mi(3e4,6e4);/**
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
 */function ib(n,e){return e?un(e):(J(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}/**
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
 */class Tl extends Dp{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Kr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Kr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Kr(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function ob(n){return FE(n.auth,new Tl(n),n.bypassAuthState)}function ab(n){const{auth:e,user:t}=n;return J(t,e,"internal-error"),xE(t,new Tl(n),n.bypassAuthState)}async function cb(n){const{auth:e,user:t}=n;return J(t,e,"internal-error"),LE(t,new Tl(n),n.bypassAuthState)}/**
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
 */class jp{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:a,type:c}=e;if(a){this.reject(a);return}const l={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return ob;case"linkViaPopup":case"linkViaRedirect":return cb;case"reauthViaPopup":case"reauthViaRedirect":return ab;default:_n(this.auth,"internal-error")}}resolve(e){yn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){yn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const lb=new mi(2e3,1e4);class zr extends jp{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,zr.currentPopupAction&&zr.currentPopupAction.cancel(),zr.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return J(e,this.auth,"internal-error"),e}async onExecution(){yn(this.filter.length===1,"Popup operations only handle one event");const e=wl();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(qt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(qt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,zr.currentPopupAction=null}pollUserCancellation(){const e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(qt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,lb.get())};e()}}zr.currentPopupAction=null;/**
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
 */const ub="pendingRedirect",io=new Map;class hb extends jp{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=io.get(this.auth._key());if(!e){try{const r=await db(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}io.set(this.auth._key(),e)}return this.bypassAuthState||io.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function db(n,e){const t=mb(e),r=pb(n);if(!await r._isAvailable())return!1;const s=await r._get(t)==="true";return await r._remove(t),s}function fb(n,e){io.set(n._key(),e)}function pb(n){return un(n._redirectPersistence)}function mb(n){return so(ub,n.config.apiKey,n.name)}async function gb(n,e,t=!1){if(an(n.app))return Promise.reject(zn(n));const r=sa(n),s=ib(r,e),a=await new hb(r,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}/**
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
 */const _b=10*60*1e3;class yb{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!vb(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!zp(e)){const s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(qt(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=_b&&this.cachedEventUids.clear(),this.cachedEventUids.has(kh(e))}saveEventToCache(e){this.cachedEventUids.add(kh(e)),this.lastProcessedEventTime=Date.now()}}function kh(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function zp({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function vb(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return zp(n);default:return!1}}/**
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
 */async function Eb(n,e={}){return ls(n,"GET","/v1/projects",e)}/**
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
 */const bb=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,wb=/^https?/;async function Tb(n){if(n.config.emulator)return;const{authorizedDomains:e}=await Eb(n);for(const t of e)try{if(Ib(t))return}catch{}_n(n,"unauthorized-domain")}function Ib(n){const e=uc(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){const a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!wb.test(t))return!1;if(bb.test(n))return r===n;const s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const Ab=new mi(3e4,6e4);function Ph(){const n=Wt().___jsl;if(n?.H){for(const e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Sb(n){return new Promise((e,t)=>{var r,s,i;function a(){Ph(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Ph(),t(qt(n,"network-request-failed"))},timeout:Ab.get()})}if(!((s=(r=Wt().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=Wt().gapi)===null||i===void 0)&&i.load)a();else{const c=PE("iframefcb");return Wt()[c]=()=>{gapi.load?a():t(qt(n,"network-request-failed"))},RE(`${kE()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw oo=null,e})}let oo=null;function Rb(n){return oo=oo||Sb(n),oo}/**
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
 */const kb=new mi(5e3,15e3),Pb="__/auth/iframe",Cb="emulator/auth/iframe",Db={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Mb=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Vb(n){const e=n.config;J(e.authDomain,n,"auth-domain-config-required");const t=e.emulator?yl(e,Cb):`https://${n.config.authDomain}/${Pb}`,r={apiKey:e.apiKey,appName:n.name,v:ss},s=Mb.get(n.config.apiHost);s&&(r.eid=s);const i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${ii(r).slice(1)}`}async function Nb(n){const e=await Rb(n),t=Wt().gapi;return J(t,n,"internal-error"),e.open({where:document.body,url:Vb(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Db,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const a=qt(n,"network-request-failed"),c=Wt().setTimeout(()=>{i(a)},kb.get());function l(){Wt().clearTimeout(c),s(r)}r.ping(l).then(l,()=>{i(a)})}))}/**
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
 */const Ob={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Lb=500,xb=600,Fb="_blank",Ub="http://localhost";class Ch{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function Bb(n,e,t,r=Lb,s=xb){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString();let c="";const l=Object.assign(Object.assign({},Ob),{width:r.toString(),height:s.toString(),top:i,left:a}),d=ut().toLowerCase();t&&(c=Tp(d)?Fb:t),bp(d)&&(e=e||Ub,l.scrollbars="yes");const f=Object.entries(l).reduce((m,[b,k])=>`${m}${b}=${k},`,"");if(vE(d)&&c!=="_self")return $b(e||"",c),new Ch(null);const g=window.open(e||"",c,f);J(g,n,"popup-blocked");try{g.focus()}catch{}return new Ch(g)}function $b(n,e){const t=document.createElement("a");t.href=n,t.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}/**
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
 */const jb="__/auth/handler",zb="emulator/auth/handler",qb=encodeURIComponent("fac");async function Dh(n,e,t,r,s,i){J(n.config.authDomain,n,"auth-domain-config-required"),J(n.config.apiKey,n,"invalid-api-key");const a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:ss,eventId:s};if(e instanceof Mp){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",jg(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(const[f,g]of Object.entries({}))a[f]=g}if(e instanceof gi){const f=e.getScopes().filter(g=>g!=="");f.length>0&&(a.scopes=f.join(","))}n.tenantId&&(a.tid=n.tenantId);const c=a;for(const f of Object.keys(c))c[f]===void 0&&delete c[f];const l=await n._getAppCheckToken(),d=l?`#${qb}=${encodeURIComponent(l)}`:"";return`${Wb(n)}?${ii(c).slice(1)}${d}`}function Wb({config:n}){return n.emulator?yl(n,zb):`https://${n.authDomain}/${jb}`}/**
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
 */const Oa="webStorageSupport";class Hb{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=xp,this._completeRedirectFn=gb,this._overrideRedirectResult=fb}async _openPopup(e,t,r,s){var i;yn((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const a=await Dh(e,t,r,uc(),s);return Bb(e,a,wl())}async _openRedirect(e,t,r,s){await this._originValidation(e);const i=await Dh(e,t,r,uc(),s);return QE(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(yn(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){const t=await Nb(e),r=new yb(e);return t.register("authEvent",s=>(J(s?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Oa,{type:Oa},s=>{var i;const a=(i=s?.[0])===null||i===void 0?void 0:i[Oa];a!==void 0&&t(!!a),_n(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Tb(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return kp()||wp()||El()}}const Gb=Hb;var Mh="@firebase/auth",Vh="1.7.9";/**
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
 */class Kb{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){J(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function Qb(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Yb(n){Yr(new br("auth",(e,{options:t})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;J(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Pp(n)},d=new AE(r,s,i,l);return DE(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),Yr(new br("auth-internal",e=>{const t=sa(e.getProvider("auth").getImmediate());return(r=>new Kb(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),$n(Mh,Vh,Qb(n)),$n(Mh,Vh,"esm2017")}/**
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
 */const Xb=5*60,Jb=Ld("authIdTokenMaxAge")||Xb;let Nh=null;const Zb=n=>async e=>{const t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>Jb)return;const s=t?.token;Nh!==s&&(Nh=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function ew(n=q_()){const e=Dc(n,"auth");if(e.isInitialized())return e.getImmediate();const t=CE(n,{popupRedirectResolver:Gb,persistence:[sb,HE,xp]}),r=Ld("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const a=Zb(i.toString());jE(t,a,()=>a(t.currentUser)),$E(t,c=>a(c))}}const s=kg("auth");return s&&ME(t,`http://${s}`),t}function tw(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}SE({loadJS(n){return new Promise((e,t)=>{const r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=s=>{const i=qt("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",tw().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Yb("Browser");function Q(n){return String(n??"").replace(/\s+/g," ").trim().toUpperCase()}function Ht(n){const e=Number(n);return Number.isFinite(e)?Math.round(e*100):0}function nw({memberNames:n=[],transactions:e=[],settlements:t=[],month:r}){const s=new Set(n.map(Q).filter(Boolean)),i={};s.forEach(l=>{i[l]=0});const a=[],c=(l,d,f)=>{const g=Q(l);g&&(s.has(g)?i[g]+=d:a.push({type:"unknown_name",name:g,...f}))};for(const l of e){if(!l||typeof l.date!="string"||!l.date.startsWith(r))continue;const d=l.splits&&typeof l.splits=="object"?Object.entries(l.splits):[];if(d.length===0){a.push({type:"no_splits",id:l.id});continue}const f=Ht(l.amount);c(l.payer,f,{id:l.id});let g=0;for(const[m,b]of d){const k=Ht(b);g+=k,c(m,-k,{id:l.id})}Math.abs(g-f)>d.length&&a.push({type:"split_mismatch",id:l.id,diffSatang:g-f})}for(const l of t){if(!l||l.status!=="verified"||l.month!==r)continue;const d=Ht(l.amount);c(l.from,d,{id:l.id}),c(l.to,-d,{id:l.id})}return{balances:i,warnings:a}}function rw(n,{minSatang:e=100}={}){const t=[],r=[];for(const[l,d]of Object.entries(n))d<=-e?t.push({name:l,amt:-d}):d>=e&&r.push({name:l,amt:d});const s=(l,d)=>d.amt-l.amt||(l.name<d.name?-1:l.name>d.name?1:0);t.sort(s),r.sort(s);const i=[];let a=0,c=0;for(;a<t.length&&c<r.length;){const l=t[a],d=r[c],f=Math.min(l.amt,d.amt);f>=e&&i.push({from:l.name,to:d.name,amountSatang:f,amount:f/100}),l.amt-=f,d.amt-=f,l.amt<e&&a++,d.amt<e&&c++}return i}function qp(n){const e=Number(n)||0;return Math.abs(e)<100?0:Math.round(e/100)}function Zs(n,e){if(!n)return 0;const t=Q(e),r=n.splits&&typeof n.splits=="object"?Object.entries(n.splits):[];if(r.length===0)return Q(n.payer)===t?Ht(n.amount):0;let s=0;for(const[i,a]of r)Q(i)===t&&(s+=Ht(a));return s}function Wp(n,e){return n&&Q(n.payer)===Q(e)?Ht(n.amount):0}const Hp=(n,e)=>typeof n=="string"&&n.startsWith(e);function Gp({name:n,transactions:e=[],settlements:t=[],month:r}){const s=Q(n);let i=0,a=0;for(const f of e)!f||!Hp(f.date,r)||(i+=Wp(f,s),a+=Zs(f,s));let c=0,l=0;for(const f of t){if(!f||f.status!=="verified"||f.month!==r)continue;const g=Ht(f.amount);Q(f.from)===s&&(c+=g),Q(f.to)===s&&(l+=g)}const d=i-a+c-l;return{name:s,month:r,paid:i,share:a,sent:c,received:l,balance:d}}function Kp({memberNames:n=[],transactions:e=[],settlements:t=[],month:r}){const{balances:s,warnings:i}=nw({memberNames:n,transactions:e,settlements:t,month:r}),a=rw(s),c=Object.keys(s).sort().map(l=>{const d=Gp({name:l,transactions:e,settlements:t,month:r}),f=qp(s[l]);return{...d,balance:s[l],displayBalance:f,cleared:f===0}});return{month:r,balances:s,plan:a,warnings:i,members:c}}function Il({name:n,month:e,walletEntries:t=[],transactions:r=[],settlements:s=[]}){const i=Q(n),a=new Set;let c=0,l=0;for(const m of t){if(!m||Q(m.ownerName)!==i||!Hp(m.date||m.month,e))continue;const b=m.dedupKey||m.transRef;if(b){if(a.has(b))continue;a.add(b)}const k=Ht(m.amount);k<=0||(m.type==="income"?c+=k:m.type==="expense"&&(l+=k))}const d=Gp({name:i,transactions:r,settlements:s,month:e}),f=d.share,g=l+f;return{name:i,month:e,income:c,personalExpense:l,groupShare:f,expenseTotal:g,net:c-g,receivedBack:d.received,paidBack:d.sent}}function Qp(n){return(n||[]).map(e=>({from:e.from,to:e.to,amount:Math.round(e.amountSatang/100)})).filter(e=>e.amount>=1)}const Yp=n=>[...new Set(n.map(Q).filter(Boolean))].sort();function fc(n){if(!n||typeof n!="object")return[];const e=n.splits&&typeof n.splits=="object"?Object.keys(n.splits):[];return Yp([n.payer,...e])}function sw(n){return!n||typeof n!="object"?[]:Yp([n.from,n.to])}function iw(n,e){return n==="settlements"?sw(e):fc(e)}function Oh(n,e){return{...e,people:iw(n,e)}}const ow=n=>/^https?:\/\//i.test(String(n||""))?String(n):"";function aw(n){const e=new Map;for(const t of n||[]){const r=t&&t.data||{},s=Q(r.name);if(!s)continue;const i={id:t.id,name:s,promptpay:r.promptpay||"",realName:r.realName||"",englishName:r.englishName||"",hasLine:!!r.lineUserId,pictureUrl:ow(r.pictureUrl),role:r.role==="admin"?"admin":"member",cardAlerts:r.cardAlerts===!0,receiptScan:r.receiptScan===!0,pendingAlerts:r.pendingAlerts!==!1,ids:[t.id]},a=e.get(s);a&&(i.ids=[...a.ids,t.id],i.cardAlerts=i.cardAlerts||a.cardAlerts,i.receiptScan=i.receiptScan||a.receiptScan,i.pendingAlerts=i.pendingAlerts&&a.pendingAlerts),!a||!a.hasLine&&i.hasLine||!a.promptpay&&i.promptpay||!a.pictureUrl&&i.pictureUrl?e.set(s,i):(a.ids=i.ids,a.cardAlerts=i.cardAlerts,a.receiptScan=i.receiptScan,a.pendingAlerts=i.pendingAlerts)}return[...e.values()]}function cw(n){return[...new Set((n||[]).map(e=>Q(e&&e.data&&e.data.name)).filter(Boolean))]}const Lh=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];function lw(n){return new Date(Number(n)+7*60*60*1e3).toISOString().slice(0,7)}function uw(n,e){const t=String(n||"").slice(0,7);return/^\d{4}-(0[1-9]|1[0-2])$/.test(t)&&t<lw(e)}function hw(n){const[e,t]=String(n).split("-").map(Number);return Lh[t-1]?`${Lh[t-1]} ${e+543}`:String(n)}function dw(n){return`เดือน ${hw(String(n).slice(0,7))} ปิดยอดแล้ว เพิ่มหรือลบบิลของเดือนนี้ไม่ได้ (ยอดเคลียร์เงินจะได้ไม่เปลี่ยน) ถ้าจำเป็นให้ผู้ดูแลหลักทำให้`}const fw={apiKey:"AIzaSyDD_3oEFAFgZyUdW2n6S36P_Ln47DIeNpc",authDomain:"deptmoney-6682a.firebaseapp.com",projectId:"deptmoney-6682a",storageBucket:"deptmoney-6682a.firebasestorage.app",messagingSenderId:"6714403201",appId:"1:6714403201:web:a98a2cefcebef5c63b6080"},xh="2008948704-db2goT00",Xp=Ud(fw),ao="dm:lp",Jp=(()=>{try{return localStorage.getItem(ao)==="1"}catch{return!1}})(),fe=U0(Xp,Jp?{experimentalForceLongPolling:!0}:{experimentalAutoDetectLongPolling:!0});function aa(){if(!Jp)try{if(localStorage.setItem(ao,"1"),sessionStorage.getItem(ao)==="1")return;sessionStorage.setItem(ao,"1"),setTimeout(()=>location.reload(),300)}catch{}}const Al=n=>!!(n&&n.metadata&&n.metadata.fromCache),yr=ew(Xp);let Zp=()=>{};const pw=new Promise(n=>{Zp=n});let Fh=!1;const mw=setTimeout(()=>Sl(),1e4);function Sl(){Fh||(Fh=!0,clearTimeout(mw),Zp())}const Pr=()=>pw,gw=n=>"m_"+n;async function Rl(n,e){try{n&&(!yr.currentUser||yr.currentUser.uid!==gw(e))&&await BE(yr,n)}catch(t){console.warn("firebase sign-in:",t&&t.message)}Sl()}const Rt=async(...n)=>(await Pr(),Y0(...n)),_w=async(...n)=>(await Pr(),Q0(...n)),Qn=async(...n)=>(await Pr(),X0(...n)),em=async(...n)=>(await Pr(),J0(...n)),yw=async(...n)=>(await Pr(),Z0(...n));function Uh(n,e,t){let r=null,s=!1;return Pr().then(()=>{s||(r=eE(n,e,t))}),()=>{s=!0,r&&r()}}function tm(n){const e=nE(n),t=e.commit.bind(e);return e.commit=async()=>{await Pr();let r;const s=new Promise((i,a)=>{r=setTimeout(()=>{aa(),a(new Error("การเชื่อมต่อช้ามาก ข้อมูลอาจบันทึกไปแล้ว ดูในแท็บ รายการ ก่อนกดซ้ำ"))},25e3)});try{return await Promise.race([t(),s])}finally{clearTimeout(r)}},e}function nm(n=new Date){return new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).format(n)}function vw(){return typeof liff<"u"?Promise.resolve():new Promise((n,e)=>{let t=0;const r=setInterval(()=>{typeof liff<"u"?(clearInterval(r),n()):++t>100&&(clearInterval(r),e(new Error("โหลดระบบ LINE ไม่สำเร็จ ลองรีเฟรชหน้านี้")))},100)})}let rm=()=>{},ca=!1,sm=()=>{};const Ew="เซสชัน LINE หมดอายุ กดเข้าสู่ระบบใหม่ที่แถบด้านบน";function bw(n){sm=n,ca&&n()}function ww(){try{const n=location.origin+location.pathname;try{sessionStorage.setItem("dept_auth_hash",location.hash||"#home")}catch{}liff.login({redirectUri:n})}catch{}}function Vo(){ca=!0,sm();const n=new Error(Ew);return n.expired=!0,n}const Tw=new Promise(n=>{rm=n});let ei="pending";const pc="dm:v2:webtoken",Iw=20*24*60*60*1e3;function la(){try{const n=JSON.parse(localStorage.getItem(pc)||"null");return n&&typeof n.token=="string"&&n.token?n:null}catch{return null}}function im(n){try{n?localStorage.setItem(pc,JSON.stringify({token:n,t:Date.now()})):localStorage.removeItem(pc)}catch{}}async function Aw(){const n=la();if(!(n&&Date.now()-n.t<Iw))try{const e=liff.getIDToken();if(!e)return;const t=await fetch("/api/device-token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:e,kind:"web"})}),r=await t.json().catch(()=>({}));t.ok&&r.success&&r.token&&im(r.token)}catch{}}const Sw="U0d739eea39c312e11c487e22861920d1",Rw=n=>String(n||"").replace(/\s+/g," ").trim().toUpperCase();function mc(n,e,t){return{name:Rw(e.name),memberId:n,pictureUrl:/^https:\/\//i.test(e.pictureUrl||"")?e.pictureUrl:"",isAdmin:e.role==="admin"||t===Sw,realName:e.realName||"",promptpay:e.promptpay||""}}const kw=["code","state","liffClientId","liffRedirectUri","error","error_description"],Pw=()=>{const n=new URLSearchParams(location.search);return n.has("code")||n.has("liffClientId")};function Bh(){try{const n=new URL(location.href);let e=!1;for(const r of kw)n.searchParams.has(r)&&(n.searchParams.delete(r),e=!0);let t=n.hash;t==="#_=_"&&(t="",e=!0),e&&history.replaceState(null,"",n.pathname+(n.search||"")+t)}catch{}}let co="";function $h(){return co}async function Cw(){await vw();const n=Pw();try{await liff.init({liffId:xh})}catch(t){if(co=`เริ่มระบบ LINE ไม่สำเร็จ: ${t&&t.message||t}`,n)Bh(),await liff.init({liffId:xh});else throw t}if(Bh(),!liff.isLoggedIn()){ei="out",co=co||(n?"ล็อกอินกลับมาแล้วแต่ LINE ไม่ยืนยันบัตร (ลองกดเข้าสู่ระบบใหม่อีกครั้ง)":"บัตรล็อกอิน LINE ในเบราว์เซอร์นี้หมดอายุหรือยังไม่มี");const t=cm();if(t&&la()&&!n){try{const s=await _w(wt(fe,"members",String(t.memberId)));if(s.exists())return mc(s.id,s.data(),s.data().lineUserId||"")}catch{}return t}if(t&&!n)return ca=!0,{needLogin:!0};const r=location.origin+location.pathname;try{sessionStorage.setItem("dept_auth_hash",location.hash||"#home")}catch{}return liff.login({redirectUri:r}),null}ei="in",rm(),Aw();try{const t=sessionStorage.getItem("dept_auth_hash");t&&(sessionStorage.removeItem("dept_auth_hash"),(!location.hash||location.hash==="#"||location.hash==="#_=_")&&(location.hash=t))}catch{}const e=await om({action:"login"});if(e.member)return await Rl(e.firebaseToken,e.member.id),mc(e.member.id,e.member,e.member.lineUserId);if(e.needLink)return{needLink:!0,profile:e.profile||{},candidates:e.candidates||[],suggest:e.suggest||""};throw new Error(e.message||"เข้าสู่ระบบไม่สำเร็จ ลองใหม่อีกครั้ง")}async function om(n){const e=liff.getIDToken();if(!e)throw new Error("ยังเข้าสู่ระบบ LINE ไม่เสร็จ ลองรีเฟรชหน้านี้");const t=await fetch("/api/device-token",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...n,idToken:e})}),r=await t.json().catch(()=>({}));return!t.ok&&!r.message&&(r.message=`เข้าสู่ระบบไม่สำเร็จ (${t.status})`),r}async function TI(n,e){const t=await om({action:"link",memberId:e});if(!t.member)throw new Error(t.message||"ผูกบัญชีไม่สำเร็จ ลองใหม่อีกครั้ง");return Yn(),await Rl(t.firebaseToken,t.member.id),mc(t.member.id,t.member,t.member.lineUserId)}const am=n=>String(n||"").replace(/\s+/g," ").trim().toUpperCase(),ua=24*60*60*1e3,ha=10*60*1e3,Kt="dm:v2:";function Tt(n,e){try{const t=localStorage.getItem(Kt+n);if(!t)return null;const{t:r,v:s}=JSON.parse(t);return Date.now()-r<e?s:null}catch{return null}}function mt(n,e){try{localStorage.setItem(Kt+n,JSON.stringify({t:Date.now(),v:e}))}catch{}}const Dw=30*24*60*60*1e3,Mw=7*24*60*60*1e3;function cm(){const n=Tt("user",Dw);return n&&n.name&&n.memberId?n:null}function Vw(n){n&&n.name&&n.memberId&&mt("user",n)}let No=null;const da=()=>No||"*";function ti(){return Tt("privacy",1/0)}function lm(){return Tt("seeall",1/0)===!0}function Nw(n){mt("seeall",!!n)}function um(n,e=ti(),t=lm()){return!e||!e.hide||e.super&&t?null:am(n)||null}function hm(n){No=n||null}const ni=()=>No?[Ce("people","array-contains",No)]:[];function Ow(n,e,t=da()){const r=Tt(`snap:${n}:${t}:${e}`,Mw);return r&&Array.isArray(r.transactions)&&Array.isArray(r.settlements)&&Array.isArray(r.wallet)?r:null}function Lw(n,e,t){mt(`snap:${n}:${da()}:${e}`,{transactions:t.transactions,settlements:t.settlements,wallet:t.wallet})}function xw(){return Tt("members",1/0)}function gc(){try{Object.keys(localStorage).filter(n=>n.startsWith(Kt)).forEach(n=>localStorage.removeItem(n))}catch{}}async function Fw(){const n=Tt("members",ha);if(n)return n;let e=[];try{const t=await Rt($e(fe,"members"));Al(t)?aa():e=cw(t.docs.map(r=>({id:r.id,data:r.data()})))}catch(t){console.warn("members:",t&&t.message)}return e.length||(e=[...new Set((await mm()).map(t=>t.name))]),e.length&&mt("members",e),e}const qr={};async function jh(n,{force:e=!1}={}){const t=`m:${da()}:${n}`,r=e?null:Tt(t,ua);return r||(qr[t]||(qr[t]=Uw(n,t).finally(()=>{delete qr[t]})),qr[t])}async function Uw(n,e){const[t,r]=await Promise.all([Rt(dt($e(fe,"transactions"),...ni(),Ce("date",">=",`${n}-01`),Ce("date","<=",`${n}-31`))),Rt(dt($e(fe,"settlements"),...ni(),Ce("month","==",n)))]),s={transactions:t.docs.map(i=>({id:i.id,...i.data()})),settlements:r.docs.map(i=>({id:i.id,...i.data()}))};return mt(e,s),s}function Bw(n,e){const t={transactions:null,settlements:null},r=()=>{t.transactions&&t.settlements&&e({...t})},s=a=>e({error:a}),i=[Uh(dt($e(fe,"transactions"),...ni(),Ce("date",">=",`${n}-01`),Ce("date","<=",`${n}-31`)),a=>{Al(a)&&a.empty&&aa(),t.transactions=a.docs.map(c=>({id:c.id,...c.data()})),r()},s),Uh(dt($e(fe,"settlements"),...ni(),Ce("month","==",n)),a=>{t.settlements=a.docs.map(c=>({id:c.id,...c.data()})),r()},s)];return()=>i.forEach(a=>a())}async function pe(n,e,{line:t=!1}={}){const r=t?null:la();if(r){const c=await fetch(n,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+r.token},body:JSON.stringify(e)});let l={};try{l=await c.json()}catch{}if(c.status!==401){if(!c.ok)throw new Error(l.message||`เกิดข้อผิดพลาด (${c.status})`);return l}im("")}if(ca||ei==="out")throw Vo();await Promise.race([Tw,new Promise((c,l)=>setTimeout(()=>l(new Error("ยังเข้าสู่ระบบ LINE ไม่เสร็จ ลองใหม่อีกครั้ง")),2e4))]);const s=liff.getIDToken(),i=await fetch(n,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...e,idToken:s})});let a={};try{a=await i.json()}catch{}if(i.status===401)throw Vo();if(!i.ok)throw new Error(a.message||`เกิดข้อผิดพลาด (${i.status})`);return a}async function $w(n,{current:e=!1}={}){if(!e){const s=Tt("w:"+n,ua);if(s)return s}const t=await pe("/api/shortcut-transaction",{action:"wallet-list",month:n}),r=Array.isArray(t.items)?t.items:[];return e||mt("w:"+n,r),r}async function zh(n,e){const t={},r=[];for(const c of n){if(c===e)continue;const l=Tt("w:"+c,ua);l?t[c]=l:r.push(c)}if(r.length===0)return t[e]=await $w(e,{current:!0}),t;const s=r.slice().sort()[0],i=await pe("/api/shortcut-transaction",{action:"wallet-list",since:s}),a=Array.isArray(i.items)?i.items:[];t[e]=a.filter(c=>String(c.date||"").startsWith(e));for(const c of r){const l=a.filter(d=>String(d.date||"").startsWith(c));t[c]=l,mt("w:"+c,l)}return t}async function II(){const n=await pe("/api/device-token",{},{line:!0});if(!n.success||!n.token)throw new Error(n.message||"สร้างรหัสไม่สำเร็จ");return n}async function AI(){if(ei!=="in")throw Vo();const n=await fetch("/api/device-token",{method:"DELETE",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:liff.getIDToken()})});let e={};try{e=await n.json()}catch{}if(!n.ok||!e.success)throw new Error(e.message||"ยกเลิกรหัสไม่สำเร็จ");return e}async function SI(n,e){await pe("/api/shortcut-transaction",{action:"wallet-update",id:n,...e})}async function RI(n){let e=0;for(let t=0;t<n.length;t+=100){const r=await pe("/api/shortcut-transaction",{action:"wallet-update",items:n.slice(t,t+100)});e+=Number(r.updated)||0}return e}async function jw(){const n=await pe("/api/shortcut-transaction",{action:"wallet-template-list"});return Array.isArray(n.items)?n.items:[]}async function kI(n,e){await pe("/api/shortcut-transaction",{action:"wallet-template-update",id:n,...e}),Cr()}async function zw(n,e){const t=await pe("/api/shortcut-transaction",{action:"income-raise",id:n,...e});return Cr(),t}async function PI(n){await pe("/api/shortcut-transaction",{action:"wallet-template-stop",id:n}),Cr()}let Qr=[];const dm=n=>{const e=n&&n.plan&&typeof n.plan=="object"?n.plan:{budget:{total:0,cats:{}},months:{},goals:[]};return n&&Array.isArray(n.shared)&&(Qr=n.shared),{...e,shared:Qr}};async function qw(){const n=Tt("plan",ha);if(n)return Qr=Array.isArray(n.shared)?n.shared:[],n;const e=dm(await pe("/api/shortcut-transaction",{action:"plan-get"}));return mt("plan",e),e}const fa=async n=>{const e=dm(await pe("/api/shortcut-transaction",n));return mt("plan",e),e},qh=({scope:n,month:e,total:t,cats:r,clear:s=!1})=>fa({action:"plan-budget-set",scope:n,month:e,total:t,cats:r,clear:s}),Ww=n=>fa({action:"goal-save",...n}),Hw=(n,e,t)=>fa({action:"goal-move",id:n,amount:e,dir:t}),Gw=n=>fa({action:"goal-delete",id:n}),pa=async n=>{const e=await pe("/api/shortcut-transaction",n);Qr=Array.isArray(e.shared)?e.shared:Qr;const r={...Tt("plan",1/0)||{budget:{total:0,cats:{}},months:{},goals:[]},shared:Qr};return mt("plan",r),r},Kw=n=>pa({action:"shared-goal-save",...n}),Qw=(n,e,t)=>pa({action:"shared-goal-move",id:n,amount:e,dir:t}),Yw=n=>pa({action:"shared-goal-delete",id:n}),Xw=n=>pa({action:"shared-goal-leave",id:n}),Jw=5*60*1e3;async function zi({force:n=!1}={}){const e=n?null:Tt("cards",Jw);if(e)return e;const t=await pe("/api/shortcut-transaction",{action:"card-list"}),r={enabled:t.enabled===!0,cards:Array.isArray(t.cards)?t.cards:[],slips:Array.isArray(t.slips)?t.slips:[]};return mt("cards",r),r}function fm(){try{localStorage.removeItem(Kt+"cards")}catch{}}const yi=async n=>{const e=await pe("/api/shortcut-transaction",n);return fm(),e},Zw=n=>yi({action:"card-save",...n}),eT=n=>yi({action:"card-delete",id:n}),tT=(n,e,t)=>yi({action:"card-paid",id:n,paid:e,key:t}),nT=(n,e="")=>yi({action:"card-slip",slipId:n,id:e}),rT=async n=>{const e=await pm({type:"expense",amount:n.last.diffSat/100,date:n.last.end,desc:`ส่วนต่างบัตร ${n.bank}${n.last4?` ${n.last4}`:""}`,icon:"fa-file-invoice-dollar",cardId:n.id});return fm(),e},sT=n=>yi({action:"card-slip",id:n.id,key:n.last.key});async function CI(n,e){for(const t of n.ids&&n.ids.length?n.ids:[n.id])await Qn(wt(fe,"members",String(t)),{cardAlerts:!!e});Yn()}async function DI(n,e){for(const t of n.ids&&n.ids.length?n.ids:[n.id])await Qn(wt(fe,"members",String(t)),{receiptScan:!!e});Yn()}async function MI(n){await pe("/api/shortcut-transaction",{action:"pending-alerts",on:n}),Yn()}async function iT(n,e=1600){const t=URL.createObjectURL(n);try{const r=await new Promise((a,c)=>{const l=new Image;l.onload=()=>a(l),l.onerror=()=>c(new Error("เปิดรูปไม่ได้ ลองถ่ายใหม่")),l.src=t}),s=Math.min(1,e/Math.max(r.naturalWidth,r.naturalHeight)),i=document.createElement("canvas");return i.width=Math.round(r.naturalWidth*s),i.height=Math.round(r.naturalHeight*s),i.getContext("2d").drawImage(r,0,0,i.width,i.height),i.toDataURL("image/jpeg",.82).split(",")[1]}finally{URL.revokeObjectURL(t)}}async function oT(n){const e=await iT(n),t=await pe("/api/shortcut-transaction",{action:"receipt-read",imageBase64:e,mimeType:"image/jpeg"});if(!t.receipt)throw new Error(t.message||"อ่านรายการจากรูปนี้ไม่ได้ ลองถ่ายให้เห็นทั้งใบ หรือพิมพ์รายการเอง");return t.receipt}async function VI(){const n=await pe("/api/shortcut-transaction",{action:"line-quota"});return n&&n.quota?n.quota:null}async function pm(n){return n&&n.recurring&&Cr(),pe("/api/shortcut-transaction",{action:"wallet-add",...n,source:"web"})}async function Wh(){const n=Tt("profiles",ha);if(n)return n;let e=[];try{const t=await Rt($e(fe,"members"));Al(t)?aa():e=aw(t.docs.map(r=>({id:r.id,data:r.data()})))}catch(t){console.warn("profiles:",t&&t.message)}return e.length||(e=await mm()),e.length&&mt("profiles",e),e}async function mm(){try{const n=await pe("/api/shortcut-transaction",{action:"member-list"});return Array.isArray(n.profiles)?n.profiles:[]}catch(n){return console.warn("member-list:",n&&n.message),[]}}function kl(n){try{Object.keys(localStorage).filter(e=>e.startsWith(Kt+"m:")&&e.endsWith(":"+n)).forEach(e=>localStorage.removeItem(e)),localStorage.removeItem(Kt+"w:"+n)}catch{}delete Mn[n],Object.keys(qr).filter(e=>e.endsWith(":"+n)).forEach(e=>{delete qr[e]})}function aT(n){try{n.forEach(e=>localStorage.removeItem(Kt+"w:"+e))}catch{}}function Yn(){try{localStorage.removeItem(Kt+"profiles"),localStorage.removeItem(Kt+"members")}catch{}}async function Hh(n){return pe("/api/shortcut-transaction",{action:"wallet-delete",id:n})}async function NI(n){let e=0;for(let t=0;t<n.length;t+=50){const r=await pe("/api/shortcut-transaction",{action:"wallet-confirm",ids:n.slice(t,t+50)});e+=Number(r.confirmed)||0}return e}async function cT(n){return(await pe("/api/shortcut-transaction",{action:"wallet-get",id:n})).item||null}async function OI(n){let e=0,t=0;for(let r=0;r<n.length;r+=50){const s=await pe("/api/shortcut-transaction",{action:"wallet-delete-many",ids:n.slice(r,r+50)});e+=Number(s.deleted)||0,t+=Array.isArray(s.failed)?s.failed.length:0}return{deleted:e,failed:t}}async function lT(){return(await Rt(dt($e(fe,"subscription_templates"),...ni(),Ce("active","==",!0)))).docs.map(e=>({id:e.id,...e.data()}))}async function uT(){const n="billsched:"+da(),e=Tt(n,ha);if(e)return e;const[t,r]=await Promise.all([lT(),jw().catch(()=>[])]),s={group:t.map(i=>({id:i.id,desc:i.desc,amount:i.amount,billingDay:i.billingDay,payer:i.payer,splits:i.splits,icon:i.icon,active:i.active,every:i.every,startMonth:i.startMonth})),personal:r.filter(i=>i.type!=="income"),income:r.filter(i=>i.type==="income")};return mt(n,s),s}function Cr(){try{Object.keys(localStorage).filter(n=>n.startsWith(Kt+"billsched")).forEach(n=>localStorage.removeItem(n))}catch{}}const Mn={},qi={};async function Wi(n,{nowMonth:e="",force:t=!1,all:r=!1}={}){const s=f=>Mn[f]&&Mn[f].all===r&&Date.now()-Mn[f].t<(f===e?3e5:ua),i=t?n:n.filter(f=>!s(f)),a=JSON.stringify([i,r]);qi[a]||(qi[a]=pe("/api/shortcut-transaction",{action:"clear-plan",months:i,all:r}).finally(()=>{delete qi[a]}));const c=await qi[a],l={hide:c.hide===!0,super:c.super===!0};mt("privacy",l),Object.entries(c.plans||{}).forEach(([f,g])=>{Mn[f]={t:Date.now(),all:r,lines:g}});const d={};return n.forEach(f=>{Mn[f]&&Mn[f].all===r&&(d[f]=Mn[f].lines)}),{...l,plans:d}}async function LI(n){const e=await pe("/api/shortcut-transaction",{action:"privacy-set",hide:!!n}),t=ti()||{};return mt("privacy",{...t,hide:e.hide===!0}),e.message}async function xI(){let n=0,e=0;for(let t=0;t<5;t++){const r=await pe("/api/shortcut-transaction",{action:"privacy-backfill"});if(n+=Number(r.updated)||0,e=Math.max(e,Number(r.checked)||0),r.done)return{done:!0,updated:n,checked:e}}return{done:!1,updated:n,checked:e}}async function FI(n){const e=am(n),t=[["tx","บิล",dt($e(fe,"transactions"),Ce("people","array-contains",e),Ce("date",">=","2000-01-01"),Ce("date","<=","2999-12-31"),gr(1))],["st","ประวัติเคลียร์เงิน",dt($e(fe,"settlements"),Ce("people","array-contains",e),Ce("month","==","2000-01"),gr(1))],["tpl","บิลรายเดือน",dt($e(fe,"subscription_templates"),Ce("people","array-contains",e),Ce("active","==",!0),gr(1))]];return Promise.all(t.map(async([r,s,i])=>{try{return await Rt(i),{key:r,label:s,ok:!0,link:""}}catch(a){const c=String(a&&a.message||""),l=c.match(/https:\/\/console\.firebase\.google\.com\S+/);return{key:r,label:s,ok:!1,link:l?l[0]:"",error:a&&a.code==="failed-precondition"?"":c.slice(0,120)}}}))}async function UI(n,e){const t={};typeof e.desc=="string"&&(t.desc=e.desc.trim().slice(0,100)||"บิลรายเดือน"),typeof e.icon=="string"&&(t.icon=e.icon),e.billingDay!==void 0&&(t.billingDay=Math.min(31,Math.max(1,Math.round(Number(e.billingDay))||1))),e.every!==void 0&&(t.every=[1,3,6,12].includes(Number(e.every))?Number(e.every):1,t.startMonth=Math.min(12,Math.max(1,Math.round(Number(e.startMonth))||1))),await Qn(wt(fe,"subscription_templates",String(n)),t),Cr()}async function BI(n){await Qn(wt(fe,"subscription_templates",String(n)),{active:!1,stoppedAt:new Date}),Cr()}async function hT(n,e){const t={};typeof e.desc=="string"&&(t.desc=e.desc),typeof e.icon=="string"&&(t.icon=e.icon),await Qn(wt(fe,"transactions",String(n)),t)}function $I(n){return pe("/api/shortcut-transaction",{action:"bill-lock",id:String(n)})}async function jI(n,e){const t=await pe("/api/shortcut-transaction",{action:"bill-edit",id:String(n),...e});return(t.months||[]).forEach(r=>kl(r)),t}async function zI(n){await yw($e(fe,"members"),{name:n,createdAt:new Date().toISOString(),quickAdded:!0,role:"member"}),Yn()}async function qI(n,e){const t={realName:String(e.realName||""),promptpay:String(e.promptpay||""),role:e.role==="admin"?"admin":"member",realNameUpdatedAt:new Date,promptpayUpdatedAt:new Date};await Qn(wt(fe,"members",String(n)),t),Yn()}async function WI(n){const e=n.name;if((await Promise.all([Rt(dt($e(fe,"transactions"),Ce("payer","==",e),gr(1))),Rt(dt($e(fe,"transactions"),Ce(new cs("splits",e),">=",0),gr(1))),Rt(dt($e(fe,"settlements"),Ce("from","==",e),gr(1))),Rt(dt($e(fe,"settlements"),Ce("to","==",e),gr(1)))])).some(r=>!r.empty))throw new Error(`ลบ ${e} ไม่ได้ เพราะยังมีชื่อนี้ในรายการบิลหรือประวัติเคลียร์เงิน (ถ้าลบ ยอดหนี้ของคนอื่นจะคำนวณผิด)`);await em(wt(fe,"members",String(n.id))),Yn()}async function HI({from:n,to:e,amount:t,month:r}){return(await pe("/api/shortcut-transaction",{action:"settle-manual",from:n,to:e,amount:Number(t),month:r})).message||"บันทึกแล้ว"}async function GI(n,e){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(e))throw new Error("เดือนไม่ถูกต้อง");await Qn(wt(fe,"settlements",String(n)),{month:e})}async function KI(n){await em(wt(fe,"settlements",String(n)))}async function QI(){return(await pe("/api/shortcut-transaction",{action:"admin-status"})).jobs||{debt:null,subs:null,cards:null}}async function YI(){return(await pe("/api/shortcut-transaction",{action:"group-summary"})).message||"ส่งแล้ว"}async function XI(n=""){return(await pe("/api/shortcut-transaction",{action:"remind-all",month:n})).message||"สั่งเตือนแล้ว"}async function JI(n){if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(n))throw new Error("เดือนไม่ถูกต้อง");const e=await Rt(dt($e(fe,"transactions"),Ce("date",">=",`${n}-01`),Ce("date","<=",`${n}-31`))),t=new Map;e.docs.forEach(a=>t.set(a.id,a.ref));const r=[...new Set(e.docs.map(a=>a.data().groupId).filter(Boolean))];for(const a of r)(await Rt(dt($e(fe,"transactions"),Ce("groupId","==",a)))).docs.forEach(l=>t.set(l.id,l.ref));const s=await Rt(dt($e(fe,"settlements"),Ce("month","==",n))),i=[...t.values(),...s.docs.map(a=>a.ref)];for(let a=0;a<i.length;a+=400){const c=tm(fe);i.slice(a,a+400).forEach(l=>c.delete(l)),await c.commit()}return kl(n),{bills:t.size,settlements:s.docs.length}}async function ZI(n,e=!1){const t={deleted:0,locked:0,denied:0};for(let r=0;r<n.length;r+=100){const s=await pe("/api/shortcut-transaction",{action:"bill-delete",ids:n.slice(r,r+100),confirm:e});for(const i of Object.keys(t))t[i]+=Number(s[i])||0;t.needConfirm=s.needConfirm,t.message=s.message}return t}async function eA(n,e){for(let t=0;t<n.length;t+=10)await Promise.all(n.slice(t,t+10).map(r=>hT(r,{icon:e})));return n.length}async function tA(n,e){await Qn(wt(fe,"members",String(n)),{...e,realNameUpdatedAt:new Date,promptpayUpdatedAt:new Date}),Yn()}async function nA(n,{to:e,amount:t,month:r}){const s=await new Promise((l,d)=>{const f=new FileReader;f.onload=()=>l(String(f.result).split(",")[1]),f.onerror=()=>d(new Error("อ่านไฟล์รูปไม่สำเร็จ")),f.readAsDataURL(n)});if(ei!=="in")throw Vo();const i=liff.getIDToken(),a=await fetch("/api/verify-settlement-slip",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({idToken:i,to:e,amount:t,month:r,base64Image:s})});let c={};try{c=await a.json()}catch{}return{ok:a.ok&&c.success===!0,json:c,status:a.status}}function rA(){try{liff.logout()}catch{}try{zE(yr)}catch{}gc(),location.href="/"}async function Gh({docs:n,template:e}){const t=n.find(s=>uw(s.date,Date.now()));if(t&&!(ti()||{}).super)throw new Error(dw(t.date));const r=tm(fe);n.forEach(s=>r.set(wt($e(fe,"transactions")),Oh("transactions",s))),e&&r.set(wt($e(fe,"subscription_templates")),Oh("subscription_templates",e)),await r.commit(),e&&Cr()}(async()=>{try{if(typeof yr.authStateReady=="function"&&await yr.authStateReady(),yr.currentUser)return Sl();const n=la();if(!n)return;const e=await fetch("/api/device-token?firebase=1",{headers:{Authorization:"Bearer "+n.token}}),t=await e.json().catch(()=>({}));e.ok&&t.success&&t.member&&await Rl(t.firebaseToken,t.member.id)}catch(n){console.warn("firebase pass:",n&&n.message)}})();const Kh=n=>{const e=Number(n);return Number.isFinite(e)?Math.round(e*100):0},Qh=60;function dT(n,e){const t=/^(\d{4})-(\d{2})-(\d{2})$/.exec(String(n||""));if(!t)throw new Error("รูปแบบวันที่ไม่ถูกต้อง");const r=Number(t[1]),s=Number(t[2])-1,i=Number(t[3]),a=r*12+s+Number(e),c=Math.floor(a/12),l=a-c*12,d=new Date(Date.UTC(c,l+1,0)).getUTCDate(),f=Math.min(i,d);return`${String(c).padStart(4,"0")}-${String(l+1).padStart(2,"0")}-${String(f).padStart(2,"0")}`}function fT({amount:n,installments:e,splits:t,date:r}){const s=Number(e);if(!Number.isInteger(s)||s<1||s>Qh)throw new Error(`จำนวนงวดต้องเป็นเลข 1–${Qh}`);const i=Object.keys(t||{});if(i.length===0)throw new Error("ไม่มีผู้ร่วมจ่าย");const a=Kh(n);if(a<=0)throw new Error("ยอดเงินไม่ถูกต้อง");const c=i.map(f=>[f,Kh(t[f])]),l=a-c.reduce((f,[,g])=>f+g,0);if(l!==0){let f=0;c.forEach(([,g],m)=>{g>c[f][1]&&(f=m)}),c[f][1]+=l}const d=[];for(let f=0;f<s;f++){const g={};let m=0;for(const[b,k]of c){const M=Math.floor(k/s),A=f<k-M*s?1:0;g[b]=(M+A)/100,m+=M+A}d.push({index:f+1,date:dT(r,f),amount:m/100,splits:g})}return d}const Yh=Pd.map(n=>n.key),sA=["plane","shield","home","phone","car","gift","heart","star"],iA=["accent","sun","receive","accent2","navy"],pT=80,mT=/^\d{4}-(0[1-9]|1[0-2])$/,vr=n=>Math.round((Number(n)||0)*100),Xh=n=>typeof n=="string"&&mT.test(n),Jh=n=>!!(n&&(Number(n.total)>0||Object.values(n.cats||{}).some(e=>Number(e)>0)));function gT(n,e){const t=n||{},r=t.months&&t.months[e];return Jh(r)?{total:Number(r.total)||0,cats:{...r.cats||{}},source:"month"}:Jh(t.budget)?{total:Number(t.budget.total)||0,cats:{...t.budget.cats||{}},source:"default"}:{total:0,cats:{},source:"none"}}function Zh(n,e){return e>0?n>e?"over":n/e*100>=pT?"near":"ok":"none"}const _c=(n,e)=>e>0?Math.round(n/e*100):0;function _T(n,e){const t=n||{total:0,cats:{},source:"none"},r=Object.fromEntries(Yh.map(d=>[d,vr((t.cats||{})[d])])),s=Object.values(r).reduce((d,f)=>d+f,0),i=vr(t.total)>0?vr(t.total):s,a=Math.max(0,Math.round(Number(e&&e.totalSat)||0)),c=e&&e.cats||{},l=Yh.filter(d=>r[d]>0).map(d=>{const f=Math.max(0,Math.round(Number(c[d])||0));return{key:d,budgetSat:r[d],spentSat:f,leftSat:r[d]-f,percent:_c(f,r[d]),level:Zh(f,r[d])}});return{set:i>0,source:t.source||"none",budgetSat:i,spentSat:a,leftSat:i-a,percent:_c(a,i),level:Zh(a,i),cats:l,unassignedSat:Math.max(0,i-s)}}function yT(n,e){if(!Xh(n)||!Xh(e))return 0;const[t,r]=n.split("-").map(Number),[s,i]=e.split("-").map(Number);return Math.max(0,(s-t)*12+(i-r)+1)}function vT(n,e){return(n&&Array.isArray(n.log)?n.log:[]).filter(t=>String(t.date).startsWith(e)).reduce((t,r)=>t+vr(r.amount),0)}function yc(n,e){const t=n||{},r=vr(t.target),s=vr(t.saved),i=Math.max(0,r-s),a=r>0&&s>=r,c=t.deadline?yT(e,t.deadline):0,l=!!t.deadline&&c===0&&!a;let d=0;return a||(d=t.deadline?c>0?Math.ceil(i/c/100)*100:i:vr(t.monthly)),{targetSat:r,savedSat:s,remainingSat:i,percent:Math.min(100,_c(s,r)),done:a,monthsLeft:c,late:l,perMonthSat:d,thisMonthSat:vT(t,e)}}function gm(n,e){let t=0,r=0;for(const s of n||[]){const i=yc(s,e);i.done||(t+=i.perMonthSat),r+=i.thisMonthSat}return{planSat:t,doneSat:Math.max(0,r)}}function ET(n,e,t){const r=Math.max(0,Math.round(Number(n)||0)-gm(e,t).planSat);return Math.floor(r/1e4)*1e4}const bT=[1,3,6,12],wT=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];function rs(n){const e=Number(n&&n.every);return bT.includes(e)?e:1}function Oo(n){const e=Number(n&&n.startMonth);return Number.isInteger(e)&&e>=1&&e<=12?e:1}function vc(n,e){const t=rs(n);return t===1?!0:((Number(String(e).slice(5,7))-Oo(n))%t+t)%t===0}function oA(n){return Array.from({length:12},(e,t)=>t+1).filter(e=>vc(n,`2000-${String(e).padStart(2,"0")}`))}const aA=n=>12/rs(n);function cA(n){const e=rs(n),t=Math.min(31,Math.max(1,Number(n&&n.billingDay)||1));return e===1?`ทุกวันที่ ${t}`:e===12?`ทุกปี ${t} ${wT[Oo(n)-1]}`:`ทุก ${e} เดือน วันที่ ${t}`}function TT(n){const e=rs(n);return e===1?"":e===12?"ทุกปี":`ทุก ${e} เดือน`}const _m=[{key:"salary",label:"เงินเดือน"},{key:"bonus",label:"โบนัส"},{key:"side",label:"รายได้เสริม"},{key:"other",label:"อื่นๆ"}],IT=new Set(_m.map(n=>n.key)),ed=Object.fromEntries(_m.map(n=>[n.key,n.label])),AT=n=>IT.has(n),ST=n=>ed[n]||ed.other;function RT(n){const e=String(n||"").toLowerCase();return/โบนัส|bonus/.test(e)?"bonus":/เงินเดือน|ค่าจ้าง|salary|payroll/.test(e)?"salary":/ขาย|ฟรีแลนซ์|freelance|ค่าคอม|รับจ้าง|งานพิเศษ|พาร์ทไทม์|part.?time/.test(e)?"side":"other"}function ym(n){const e=n&&n.category;return AT(e)?e:RT(n&&n.desc)}const vm=n=>n!=="bonus";function Em(n,e){const t=Math.round(Number(n)*100),r=e.length,s=Math.floor(t/r),i=t-s*r;return Object.fromEntries(e.map((a,c)=>[a,(s+(c<i?1:0))/100]))}const td=n=>{const e={};for(const[t,r]of Object.entries(n||{}))e[Q(t)]=(e[Q(t)]||0)+Ht(r);return e};function lA(n,e,t=!1){const r=Q(e);return!!t||!!r&&(Q(n.payer)===r||Q(n.createdBy)===r)}function uA(n,e){const t=td(n.splits),r=td(e.splits),s=(i,a,c)=>(Q(i.payer)===c?Ht(i.amount):0)-(a[c]||0);return[...new Set([...fc(n),...fc(e)])].map(i=>({name:i,from:s(n,t,i),to:s(e,r,i),shareFrom:t[i]||0,shareTo:r[i]||0})).filter(i=>i.from!==i.to||i.shareFrom!==i.shareTo)}const ri=Pd.map(n=>({key:n.key,label:n.label,icons:n.icons}));function bm(n){const e=ri.find(t=>t.icons.includes(n));return e?e.key:"other"}const Lo=n=>String(n||"").slice(0,7);function nd({name:n,month:e,today:t="",members:r,transactions:s,settlements:i,walletItems:a=[],planLines:c=null}){const l=Q(n),d=Kp({memberNames:r,transactions:s,settlements:i,month:e}),f=Il({name:l,month:e,walletEntries:a.map(_=>({ownerName:l,type:_.type,amount:_.amount,date:_.date})),transactions:s,settlements:i}),g=Object.fromEntries(ri.map(_=>[_.key,0])),m={},b={},k=(_,ce,ue,Ye,Oe)=>{if(!Ye||!String(_).startsWith(e))return;g[bm(ue)]+=Ye;const rt=Number(String(_).slice(8,10));m[rt]=(m[rt]||0)+Ye,b[rt]||(b[rt]=[]),b[rt].push({desc:ce||"ไม่ระบุ",icon:ue,satang:Ye,kind:Oe})};for(const _ of s)!_||Lo(_.date)!==e||k(_.date,_.desc,_.icon,Zs(_,l),"group");for(const _ of a)_.type==="expense"&&k(_.date,_.desc,_.icon,Math.round(Number(_.amount)*100),"personal");const M=Object.values(g).reduce((_,ce)=>_+ce,0),A=ri.map(_=>({key:_.key,label:_.label,satang:g[_.key],percent:M>0?Math.round(g[_.key]/M*100):0})).filter(_=>_.satang>0).sort((_,ce)=>ce.satang-_.satang),x=t.startsWith(e)?Number(t.slice(8,10)):dn(e),O=[];for(let _=1;_<=x;_++)O.push({day:_,satang:m[_]||0,today:t===`${e}-${String(_).padStart(2,"0")}`,items:b[_]||[]});const $=dn(e),W=[];for(let _=1;_<=$;_++)W.push({day:_,date:`${e}-${String(_).padStart(2,"0")}`,satang:m[_]||0,today:t===`${e}-${String(_).padStart(2,"0")}`,isFuture:t.startsWith(e)&&_>Number(t.slice(8,10)),items:b[_]||[]});const Y=f.expenseTotal,G=x>0?Math.round(Y/x/100):0,S=c||Qp(d.plan),E=S.filter(_=>_.to===l).map(_=>({name:_.from,amount:_.amount})).sort((_,ce)=>ce.amount-_.amount),w=S.filter(_=>_.from===l).map(_=>({name:_.to,amount:_.amount})).sort((_,ce)=>ce.amount-_.amount),I=E[0]?E[0].amount:0;E.forEach(_=>{_.share=I?Math.round(_.amount/I*100):0});const T=w[0]?w[0].amount:0;w.forEach(_=>{_.share=T?Math.round(_.amount/T*100):0});const R=[];for(const _ of s){if(!_||Lo(_.date)!==e)continue;const ce=Zs(_,l);(ce>0||Wp(_,l)>0)&&R.push({id:_.id,kind:"group",desc:_.desc||"",icon:_.icon,satang:ce,date:_.date,ts:Number(_.timestamp)||0})}for(const _ of a)String(_.date).startsWith(e)&&R.push({id:_.id,kind:_.type==="income"?"income":"personal",desc:_.desc||"",icon:_.icon,satang:Math.round(Number(_.amount)*100),date:_.date,ts:Number(_.timestamp)||0});return R.sort((_,ce)=>ce.date.localeCompare(_.date)||ce.ts-_.ts),{month:e,incomeSat:f.income,budgetIncomeSat:Math.max(0,f.income-VT(a,e)),spentSat:Y,personalSat:f.personalExpense,groupShareSat:f.groupShare,netSat:f.net,net:qp(f.net),spentPercent:f.income>0?Math.min(999,Math.round(Y/f.income*100)):null,receivedBackSat:f.receivedBack,categories:A,daily:O,calendarDays:W,average:G,owedToMe:E,owedTotal:E.reduce((_,ce)=>_+ce.amount,0),iOwe:w,iOweTotal:w.reduce((_,ce)=>_+ce.amount,0),recent:R.slice(0,5),warnings:d.warnings}}function rd(n,e,t=""){const r=e.month,s={};for(const M of e.categories||[])s[M.key]=M.satang;const i=_T(gT(n||{},r),{totalSat:e.spentSat,cats:s}),a=(n&&n.goals||[]).map(M=>({...M,s:yc(M,r)})),c=(n&&n.shared||[]).map(M=>({...M,s:yc(M,r)})),l=[...a,...c],d=gm(a,r);let f=0,g=0;for(const M of c)M.s.done||(f+=Number(M.perPersonSat)||0),g+=Number(M.mineMonthSat)||0;const m={planSat:d.planSat+f,doneSat:Math.max(0,d.doneSat+g)},b=t.startsWith(r),k=b?dn(r)-Number(t.slice(8,10))+1:0;return{month:r,status:i,goals:l,saving:m,suggestSat:Math.max(0,ET(e.budgetIncomeSat??e.incomeSat,a,r)-Math.ceil(f/1e4)*1e4),daysLeft:k,perDaySat:b&&i.leftSat>0&&k>0?Math.floor(i.leftSat/k/100)*100:0}}function kT({me:n,month:e,today:t,group:r=[],personal:s=[],cards:i=[]}){const a=Q(n),c=A=>Math.round((Number(A)||0)*100),l=[];for(const A of r){if(!A||A.active===!1)continue;const x=A.splits&&typeof A.splits=="object"?A.splits:{},O=Object.keys(x).find(W=>Q(W)===a),$=Q(A.payer);!O&&$!==a||l.push({id:"g:"+A.id,kind:"group",desc:String(A.desc||"บิลรายเดือน"),icon:A.icon||"",billingDay:Number(A.billingDay)||1,mySat:O?c(x[O]):0,totalSat:c(A.amount),payer:$,people:Object.keys(x).length,names:Object.keys(x).map(Q),coverFor:!O,every:rs(A),startMonth:Oo(A)})}for(const A of s)!A||A.active===!1||A.type==="income"||l.push({id:"p:"+A.id,kind:"personal",desc:String(A.desc||"รายจ่ายรายเดือน"),icon:A.icon||"",billingDay:Number(A.billingDay)||1,mySat:c(A.amount),totalSat:c(A.amount),payer:a,people:1,coverFor:!1,every:rs(A),startMonth:Oo(A)});const d=(A,x)=>Math.min(Math.max(1,Math.round(x)||1),dn(A)),f=(A,x)=>{const O=`${x}-${String(d(x,A.billingDay)).padStart(2,"0")}`,$=Math.round((Date.parse(O+"T00:00:00Z")-Date.parse(t+"T00:00:00Z"))/864e5);return{...A,date:O,day:Number(O.slice(8,10)),daysLeft:$,status:$<0?"done":$===0?"today":"soon"}},g=CT(i,t),m=[...l.filter(A=>vc(A,e)).map(A=>f(A,e)),...g.filter(A=>A.date.startsWith(e))].sort((A,x)=>A.day-x.day||A.desc.localeCompare(x.desc)),b=t.slice(0,7),k=[...[b,ft(b,1),ft(b,2)].flatMap(A=>l.filter(x=>vc(x,A)).map(x=>f(x,A))),...g].filter(A=>A.daysLeft>=0).sort((A,x)=>A.daysLeft-x.daysLeft||x.mySat-A.mySat),M=m.filter(A=>A.kind!=="card");return{month:e,items:m,totalSat:M.reduce((A,x)=>A+x.mySat,0),dueSat:M.filter(A=>A.daysLeft>=0).reduce((A,x)=>A+x.mySat,0),upcoming:k}}function PT(n){const e=n&&n.bank&&n.bank!=="อื่นๆ"?n.bank:"บัตร";return n&&n.last4?`${e} •• ${n.last4}`:e}function La(n){return`${Number(n.slice(8,10))} ${Qt(n.slice(0,7))}`}function CT(n,e){const t=[];for(const r of n||[]){const s=a=>Math.max((Number(a.amountSat)||0)-(a.paidSat||0),0),i=(a,c)=>{const l=Math.round((Date.parse(a.dueDate+"T00:00:00Z")-Date.parse(e+"T00:00:00Z"))/864e5);t.push({id:`c:${r.id}:${a.key}`,kind:"card",cardId:r.id,color:r.color,desc:PT(r),icon:"fa-credit-card",date:a.dueDate,day:Number(a.dueDate.slice(8,10)),billingDay:r.dueDay,daysLeft:l,status:l<0?"done":l===0?"today":"soon",mySat:s(a),totalSat:s(a),start:a.start,end:a.end,pending:c,people:1,coverFor:!1})};r.due&&!r.due.paid&&i(r.due,!1),r.open&&i(r.open,!0)}return t}function DT(n,e){if(n.kind==="card")return n.pending?`ยังไม่ตัดรอบ (ตัดรอบ ${La(n.end)})`:`ยอดรอบ ${La(n.start)} - ${La(n.end)}`;if(n.kind==="personal")return"ส่วนตัว";const t=n.payer===Q(e);return n.coverFor?"คุณจ่ายแทน":t?`คุณจ่าย หาร ${n.people}`:`${n.payer} จ่าย หาร ${n.people}`}function dn(n){const[e,t]=n.split("-").map(Number);return new Date(Date.UTC(e,t,0)).getUTCDate()}function ft(n,e){const[t,r]=n.split("-").map(Number),s=t*12+(r-1)+e,i=Math.floor(s/12);return`${i}-${String(s-i*12+1).padStart(2,"0")}`}const vi=["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."],MT=["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];function Ec(n){const[e,t]=n.split("-").map(Number);return`${vi[t-1]} ${e+543}`}function Pl(n){const[e,t]=n.split("-").map(Number);return`${MT[t-1]} ${e+543}`}function ne(n,{decimals:e=0,sign:t=!1}={}){const r=Number(n)||0,s=Math.abs(r).toLocaleString("en-US",{minimumFractionDigits:e,maximumFractionDigits:e});return`${r<0?"-":t&&r>0?"+":""}฿${s}`}const wm=n=>Math.round((Number(n)||0)*100);function VT(n,e){return n.filter(t=>t.type==="income"&&String(t.date).startsWith(e)&&!vm(ym(t))).reduce((t,r)=>t+wm(r.amount),0)}function NT({walletItems:n=[],month:e,today:t=""}){const r=n.filter(a=>a.type==="income"&&String(a.date).startsWith(e)).map(a=>{const c=ym(a),l=String(a.id||""),d=a.templateId||(l.match(/^wsub_(.+)_\d{4}-\d{2}$/)||[])[1]||"";return{...a,kind:c,kindLabel:ST(c),sat:wm(a.amount),inBudget:vm(c),pending:!!t&&String(a.date)>t,tplId:d}}).sort((a,c)=>a.date.localeCompare(c.date)||c.sat-a.sat),s=r.reduce((a,c)=>a+c.sat,0),i=r.filter(a=>a.inBudget).reduce((a,c)=>a+c.sat,0);return{month:e,items:r,totalSat:s,budgetSat:i,bonusSat:s-i}}function OT({name:n,months:e,transactions:t,settlements:r,walletItems:s=[]}){const i=Q(n),a=s.map(c=>({ownerName:i,type:c.type,amount:c.amount,date:c.date}));return e.map(c=>{const l=Il({name:i,month:c,walletEntries:a,transactions:t,settlements:r});return{month:c,spentSat:l.expenseTotal,incomeSat:l.income}})}function sd(n,e){return Array.from({length:e},(t,r)=>ft(n,r-(e-1)))}function Qt(n){return vi[Number(n.slice(5,7))-1]}function hA(n){const e=String(n||"").replace(/[^0-9]/g,"");return e.length===10?e.slice(0,6)+"XXXX":e.length===13?"X-XXXX-XXXXX-"+e.slice(11,13)+"-X":e}function Tm(n){const e=String(n||"").replace(/[^0-9]/g,"");return e.length===10||e.length===13?e:""}function dA(n,e){const t=Tm(n);return!t||!(Number(e)>0)?"":`https://promptpay.io/${t}/${Number(e).toFixed(2)}`}function LT({name:n,month:e,members:t,transactions:r,settlements:s,planLines:i=null}){const a=Q(n),l=(i||Qp(Kp({memberNames:t,transactions:r,settlements:s,month:e}).plan)).map(g=>({from:g.from,to:g.to,amount:g.amount,role:g.from===a?"pay":g.to===a?"receive":"other"})),d={pay:0,receive:1,other:2};l.sort((g,m)=>d[g.role]-d[m.role]||m.amount-g.amount);const f=(s||[]).filter(g=>g&&g.status==="verified"&&g.month===e).map(g=>({id:g.id,from:g.from,to:g.to,amount:Number(g.amount)||0,manual:!!g.verifiedByAdmin,createdAt:g.createdAt||""})).sort((g,m)=>String(m.createdAt).localeCompare(String(g.createdAt)));return{lines:l,history:f,mineToPay:l.filter(g=>g.role==="pay"),mineToReceive:l.filter(g=>g.role==="receive"),cleared:l.length===0}}function xT({name:n,month:e,walletItems:t,transactions:r,settlements:s}){const i=Q(n),a=Il({name:i,month:e,walletEntries:t.map(l=>({ownerName:i,type:l.type,amount:l.amount,date:l.date})),transactions:r,settlements:s}),c=t.filter(l=>String(l.date).startsWith(e)).sort((l,d)=>d.date.localeCompare(l.date)||(Number(d.timestamp)||0)-(Number(l.timestamp)||0)).map(l=>({id:l.id,type:l.type==="income"?"income":"expense",desc:l.desc||"",category:l.category||"",amount:Number(l.amount)||0,date:l.date,icon:l.icon||"",card:l.card||"",cardId:l.cardId||"",account:l.account||"",unconfirmed:l.unconfirmed===!0,recurring:l.recurring===!0||String(l.id||"").startsWith("wsub_"),ts:Number(l.timestamp)||0}));return{incomeSat:a.income,personalSat:a.personalExpense,groupShareSat:a.groupShare,spentSat:a.expenseTotal,netSat:a.net,receivedBackSat:a.receivedBack,paidBackSat:a.paidBack,items:c}}function FT({name:n,month:e,transactions:t,search:r=""}){const s=Q(n),i=String(r||"").trim().toUpperCase(),a=t.filter(l=>l&&String(l.date||"").startsWith(e)).map(l=>({id:l.id,desc:l.desc||"",date:l.date,icon:l.icon||"",payer:l.payer||"",amountSat:UT(l.amount),myShareSat:Zs(l,s),iPaid:Q(l.payer)===s,people:Object.keys(l.splits||{}),splits:l.splits||{},groupId:l.groupId||"",receipt:l.receipt&&Array.isArray(l.receipt.items)?l.receipt:null,type:l.paymentType||"normal",ts:Number(l.timestamp)||0,cardId:l.cardId||"",account:l.account||"",createdBy:l.createdBy||"",edits:Array.isArray(l.edits)?l.edits:[]})).filter(l=>!i||l.desc.toUpperCase().includes(i)||Q(l.payer).includes(i)).sort((l,d)=>d.date.localeCompare(l.date)||d.ts-l.ts),c=a.filter(l=>l.myShareSat>0||l.iPaid);return{all:a,mine:c,totalSat:a.reduce((l,d)=>l+d.amountSat,0),myShareSat:c.reduce((l,d)=>l+d.myShareSat,0)}}const UT=n=>{const e=Number(n);return Number.isFinite(e)?Math.round(e*100):0},fA=Uo.map(n=>({key:n.key,label:n.label,fa:n.fa,icon:n.icon,group:n.group})),pA=dg;function BT({me:n,members:e,transactions:t,limit:r=6}){const s=Q(n),i=new Set((e||[]).map(Q)),a=new Map;for(const c of t||[]){const l=new Set(Object.keys(c&&c.splits||{}).map(Q));l.add(Q(c&&c.payer)),l.has(s)&&l.forEach(d=>{d&&d!==s&&i.has(d)&&a.set(d,(a.get(d)||0)+1)})}return[...a.entries()].sort((c,l)=>l[1]-c[1]||(c[0]<l[0]?-1:1)).slice(0,r).map(([c])=>c)}function Im({amount:n,payer:e,people:t,mode:r,custom:s}){if(r==="custom"){const a={};let c=0;for(const d of t){const f=Math.round(Number((s||{})[d])*100);if(!Number.isFinite(f)||f<=0)return{ok:!1,error:`ใส่ยอดของ ${d} ให้มากกว่า 0 (หรือเอาออกจากคนหาร)`};a[d]=f/100,c+=f}const l=Math.round(n*100)-c;return l!==0?{ok:!1,error:`ยอดที่แบ่งรวมกัน ${ne(c/100,{decimals:2})} ไม่เท่ายอดบิล ${ne(n,{decimals:2})} (${l>0?"ขาด":"เกิน"} ${ne(Math.abs(l)/100,{decimals:2})})`}:{ok:!0,splits:a}}const i=t.includes(e)?[...t.filter(a=>a!==e),e]:t;return{ok:!0,splits:Em(n,i)}}function mA({amount:n,payer:e,participants:t,mode:r,custom:s}){const i=Math.round(Number(n)*100)/100;if(!Number.isFinite(i)||i<=0)return{ok:!1,error:"ยอดบิลไม่ถูกต้อง"};const a=Q(e),c=[...new Set((t||[]).map(Q).filter(Boolean))];if(c.length===0)return{ok:!1,error:"เลือกคนหารอย่างน้อย 1 คน"};if(c.length===1&&c[0]===a)return{ok:!1,error:"บิลที่มีแต่คนจ่ายคนเดียวไม่ต้องหาร ถ้าไม่มีเพื่อนหารแล้วให้ลบบิลนี้"};const l={};for(const[d,f]of Object.entries(s||{}))l[Q(d)]=f;return Im({amount:i,payer:a,people:c,mode:r,custom:l})}function gA(n,e,t){const r=Object.keys(n||{}).map(Q);if(r.length===0)return!0;const s=Q(t),i=r.includes(s)?[...r.filter(l=>l!==s),s]:r,a=Em(e,i),c=Object.fromEntries(Object.entries(n).map(([l,d])=>[Q(l),Math.round(Number(d)*100)]));return i.every(l=>Math.round(a[l]*100)===c[l])}function _A(n){const e=Math.round(Number(n.amount)*100)/100;if(!Number.isFinite(e)||e<=0)return{ok:!1,error:"ใส่จำนวนเงินเป็นตัวเลขมากกว่า 0"};if(!/^\d{4}-\d{2}-\d{2}$/.test(n.date||""))return{ok:!1,error:"เลือกวันที่ให้ถูกต้อง"};if(n.today&&n.date>n.today)return{ok:!1,error:"เลือกวันที่ไม่เกินวันนี้"};const t=Q(n.payer);if(!t)return{ok:!1,error:"เลือกคนจ่าย"};const r=[...new Set((n.participants||[]).map(Q).filter(Boolean))];if(r.length===0)return{ok:!1,error:"เลือกคนหารอย่างน้อย 1 คน"};if(r.length===1&&r[0]===t)return{ok:!1,error:"บิลที่มีแต่ตัวเองคนเดียวไม่ต้องหาร ให้ใช้รายจ่ายส่วนตัวแทน"};const s=Im({amount:e,payer:t,people:r,mode:n.mode,custom:n.custom});if(!s.ok)return s;const i=s.splits,a=String(n.desc||"").trim().slice(0,100)||"ไม่ระบุ",c=n.icon||"fa-money-bill",l=n.now||Date.now(),d=n.pay&&(n.pay.cardId||n.pay.account)&&(!n.me||Q(n.me)===t)?n.pay.cardId?{cardId:String(n.pay.cardId)}:{account:String(n.pay.account)}:{},f={payer:t,icon:c,...d,...n.me?{createdBy:Q(n.me)}:{}};if(n.type==="installment"){const g=Number(n.installments);let m;try{m=fT({amount:e,installments:g,splits:i,date:n.date})}catch(k){return{ok:!1,error:k.message}}const b=`grp_${l}`;return{ok:!0,docs:m.map((k,M)=>({...f,date:k.date,desc:`${a} (${k.index}/${g})`,amount:k.amount,splits:k.splits,paymentType:"installment",groupId:b,timestamp:l+M})),template:null,summary:`ผ่อน ${g} งวด งวดละประมาณ ${ne(e/g,{decimals:2})}`}}if(n.type==="subscription"){const g=`sub_${l}`,m=n.recurring!==!1,b=[1,3,6,12].includes(Number(n.every))?Number(n.every):1,k={...f,date:n.date,desc:a,amount:e,splits:i,paymentType:"subscription",subscriptionRecurring:m,subscriptionStartDate:n.date,groupId:g,timestamp:l},M=m?{desc:a,amount:e,payer:t,splits:i,icon:c,...d,billingDay:Number(n.date.slice(8,10))||1,groupId:g,active:!0,createdAt:new Date(l),createdBy:t,lastGeneratedMonth:n.date.slice(0,7),every:b,startMonth:Number(n.date.slice(5,7))||1}:null,A=b===1?"ทุกเดือน":b===12?"ทุกปี":`ทุก ${b} เดือน`;return{ok:!0,docs:[k],template:M,summary:m?`สร้างซ้ำ${A}อัตโนมัติ`:"ครั้งเดียว"}}return{ok:!0,docs:[{...f,date:n.date,desc:a,amount:e,splits:i,paymentType:"normal",timestamp:l,...n.receipt?{receipt:n.receipt}:{}}],template:null,summary:r.includes(t)?`หารกับเพื่อน ${r.length} คน (รวมผู้จ่าย)`:`จ่ายแทน ${r.length} คน (ไม่มีส่วนของผู้จ่าย)`}}const $T=["วันอาทิตย์","วันจันทร์","วันอังคาร","วันพุธ","วันพฤหัสบดี","วันศุกร์","วันเสาร์"];function xa(n,e,t,r){const s=[];for(const i of t||[]){if(!i||Lo(i.date)!==e)continue;const a=Zs(i,n);a>0&&s.push({date:i.date,day:Number(String(i.date).slice(8,10)),desc:i.desc||"",icon:i.icon,sat:a})}for(const i of r||[]){if(!i||i.type!=="expense"||Lo(i.date)!==e)continue;const a=Math.round(Number(i.amount)*100);a>0&&s.push({date:i.date,day:Number(String(i.date).slice(8,10)),desc:i.desc||"",icon:i.icon,sat:a})}return s}const Fa=n=>n.reduce((e,t)=>e+t.sat,0);function jT({name:n,month:e,today:t="",transactions:r=[],walletItems:s=[],prevReady:i=!0,bm:a=null}){const c=Q(n),l=dn(e),d=t.startsWith(e),f=d?Number(t.slice(8,10)):l,g=xa(c,e,r,s),m=Fa(g),b={};for(const j of g)b[j.day]=(b[j.day]||0)+j.sat;const k=[];for(let j=1;j<=l;j++)k.push({day:j,sat:b[j]||0,future:j>f,today:d&&j===f});const M=Math.max(0,...k.map(j=>j.sat)),A=f>0?Math.round(m/f):0,x=k.filter(j=>!j.future&&j.sat===0).length,O=ft(e,-1),$=Math.min(f,dn(O)),W=i?xa(c,O,r,s).filter(j=>!d||j.day<=$):[],Y=Fa(W),G=i&&Y>0?{prevMonth:O,label:d?`ช่วงเดียวกันของ ${Qt(O)}`:Qt(O),prevSat:Y,diffSat:m-Y,pct:Math.round((m-Y)/Y*100)}:null,S=j=>{const ee={};for(const oe of j){const ae=bm(oe.icon);ee[ae]=(ee[ae]||0)+oe.sat}return ee},E=S(g),w=S(W),I=Object.fromEntries(ri.map(j=>[j.key,j.label])),T=Object.entries(E).map(([j,ee])=>({key:j,label:I[j]||j,sat:ee,percent:m>0?Math.round(ee/m*100):0})).sort((j,ee)=>ee.sat-j.sat),R=G?[...new Set([...Object.keys(E),...Object.keys(w)])].map(j=>({key:j,label:I[j]||j,sat:E[j]||0,diffSat:(E[j]||0)-(w[j]||0)})).filter(j=>Math.abs(j.diffSat)>=100).sort((j,ee)=>Math.abs(ee.diffSat)-Math.abs(j.diffSat)).slice(0,3):[],_=new Map;for(const j of g){const ee=String(j.desc||"").trim();if(!ee||ee==="ไม่ระบุ")continue;const oe=ee.toLowerCase(),ae=_.get(oe)||{name:ee,icon:j.icon,count:0,sat:0};ae.count+=1,ae.sat+=j.sat,_.set(oe,ae)}const ce=[..._.values()].filter(j=>j.count>=2).sort((j,ee)=>ee.count-j.count||ee.sat-j.sat).slice(0,3),ue=[];let Ye=0;for(const j of k){if(j.future)break;Ye+=j.sat,ue.push(Ye)}let Oe=null;if(i){const j={};for(const ae of xa(c,O,r,s))j[ae.day]=(j[ae.day]||0)+ae.sat;const ee=dn(O);let oe=0;Oe=[];for(let ae=1;ae<=ee;ae++)oe+=j[ae]||0,Oe.push(oe);oe===0&&(Oe=null)}let rt=null;if(d&&f>=3&&m>0){const j=g.map(it=>it.sat).sort((it,Dt)=>it-Dt),ee=j[Math.floor(j.length/2)]||0,oe=g.filter(it=>it.sat>5e4&&it.sat>ee*5),ae=Fa(oe),gt=[...oe].sort((it,Dt)=>Dt.sat-it.sat).slice(0,2).map(it=>({desc:String(it.desc||"").trim()||"ไม่ระบุ",sat:it.sat})),We=Math.round((m-ae)/f),ve=Math.round(m+(m-ae)/f*(l-f)),st=a&&a.status&&a.status.set?a.status:null;rt={sat:ve,budgetSat:st?st.budgetSat:0,over:st?ve>st.budgetSat:!1,perDaySat:st&&a.perDaySat>0?a.perDaySat:0,daysLeft:l-f,rateSat:We,oneOffSat:ae,oneOffs:gt}}const Ot=[];if(f>=14&&m>0){const j=[0,0,0,0,0,0,0],ee=[0,0,0,0,0,0,0];for(const ve of k){if(ve.future)continue;const st=new Date(`${e}-${String(ve.day).padStart(2,"0")}T12:00:00Z`).getUTCDay();j[st]+=ve.sat,ee[st]+=1}let oe=0;for(let ve=1;ve<7;ve++)ee[ve]&&j[ve]/ee[ve]>j[oe]/(ee[oe]||1)&&(oe=ve);const ae=j[oe]/(ee[oe]||1),gt=ee.reduce((ve,st)=>ve+st,0)-ee[oe],We=gt>0?(j.reduce((ve,st)=>ve+st,0)-j[oe])/gt:0;if(We>0&&ae>=We*1.5){const ve=ae/We;Ot.push(`${$T[oe]}ใช้มากกว่าวันอื่นเฉลี่ย ${ve>=2.95?Math.round(ve):ve.toFixed(1)} เท่า`)}}const It=g.slice().sort((j,ee)=>ee.sat-j.sat)[0];return It&&m>0&&It.sat/m>=.2&&g.length>=3&&Ot.push(`รายการใหญ่สุด ${It.desc||"ไม่ระบุ"} ${ne(It.sat/100)} คิดเป็น ${Math.round(It.sat/m*100)}% ของยอดทั้งเดือน`),{month:e,isNow:d,dim:l,elapsed:f,totalSat:m,count:g.length,avgSat:A,zeroDays:x,daily:k,maxDaySat:M,cum:ue,prevCum:Oe,compare:G,cats:T,catDeltas:R,shops:ce,forecast:rt,notes:Ot}}const Hi=[{key:"home",label:"หน้าแรก",icon:"home"},{key:"list",label:"รายการ",icon:"list"},{key:"clear",label:"เคลียร์เงิน",icon:"swap"},{key:"me",label:"ฉัน",icon:"user"}],zT=["วันอาทิตย์","วันจันทร์","วันอังคาร","วันพุธ","วันพฤหัสบดี","วันศุกร์","วันเสาร์"];function Am({month:n,today:e}){if(!n)return null;const t=e&&e.startsWith(n),r=t?Number(e.slice(8,10)):dn(n),[s,i]=n.split("-").map(Number),a=t?zT[new Date(Date.UTC(s,i-1,r)).getUTCDay()]:"ทั้งเดือน";return u("span",{class:"dtile","aria-hidden":"true",children:[u("span",{class:"m",children:Qt(n)}),u("span",{class:"d num",children:r}),u("span",{class:"w",children:a})]})}const id=["home","list","clear","me"];function qT({page:n,children:e}){const t=jr(n),r=t.current;_e(()=>{t.current=n},[n]);const s=r===n?"":id.indexOf(n)>id.indexOf(r)?"dir-r":"dir-l";return u("div",{class:`page-swap ${s}`.trim(),children:e},n)}function WT({month:n,onChange:e,min:t,max:r}){return u("div",{class:"month-wrap",children:[n!==r&&u("button",{type:"button",class:"btn sm ghost",onClick:()=>e(r),children:"เดือนนี้"}),u("div",{class:"month",role:"group","aria-label":"เลือกเดือน",children:[u("button",{type:"button","aria-label":"เดือนก่อนหน้า",disabled:n<=t,onClick:()=>e(ft(n,-1)),children:u(X,{name:"left",size:16})}),u("span",{class:"num","aria-live":"polite",children:Ec(n)}),u("button",{type:"button","aria-label":"เดือนถัดไป",disabled:n>=r,onClick:()=>e(ft(n,1)),children:u(X,{name:"right",size:16})})]})]})}function Sm({icon:n,title:e,note:t}){return u("div",{class:"sec-t",children:[u("span",{class:"ico",children:u(X,{name:n})}),u("div",{children:[u("h2",{children:e}),t&&u("p",{children:t})]})]})}function HT(n){let e=0;for(const t of String(n||""))e=(e*31+t.codePointAt(0))%997;return e%5}const GT=({name:n,pictures:e={}})=>u("span",{class:"payer-av",title:`${n} จ่าย`,children:u(Cl,{name:n,pictureUrl:e[n],size:"xs"})}),KT=({payer:n,people:e=[],pictures:t={}})=>u("span",{class:"flow","aria-label":`${n} จ่าย หารกับ ${e.join(", ")}`,children:[u(GT,{name:n,pictures:t}),u(X,{name:"right",size:12,class:"flow-arr"}),u(bc,{names:e,pictures:t,max:3,size:"xs"})]});function bc({names:n=[],pictures:e={},max:t=3,size:r="sm"}){const s=n.slice(0,t);return u("span",{class:"avstack","aria-hidden":"true",children:[s.map(i=>u(Cl,{name:i,pictureUrl:e[i],size:r},i)),n.length>t&&u("span",{class:"avstack-more num",children:["+",n.length-t]})]})}function Cl({name:n,pictureUrl:e,size:t=""}){const[r,s]=ie(!1),i=[...String(n||"?")][0],a=`av tint${HT(n)} ${t}`.trim();return e&&!r?u("img",{src:e,alt:n?`รูปของ ${n}`:"",class:a,onError:()=>s(!0),loading:"lazy"}):u("div",{class:a,"aria-hidden":"true",children:i})}function QT(){const[n,e]=ie(()=>{if(typeof document>"u")return"light";const s=localStorage.getItem("dm:theme");return s==="dark"||s==="light"?s:window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}),t=()=>{const s=n==="dark"?"light":"dark";e(s),document.documentElement.setAttribute("data-theme",s);try{localStorage.setItem("dm:theme",s)}catch{}},r=n==="dark";return u("button",{type:"button",class:"theme-toggle","aria-label":r?"เปลี่ยนเป็นโหมดสว่าง":"เปลี่ยนเป็นโหมดมืด",title:r?"เปลี่ยนเป็นโหมดสว่าง":"เปลี่ยนเป็นโหมดมืด",onClick:t,children:u(X,{name:r?"sun":"moon",size:18})})}function yA({label:n,value:e,options:t,onChange:r,icon:s="calendar",title:i,id:a}){const[c,l]=ie(!1),d=(t||[]).find(f=>f.value===e)||t&&t[0]||{};return u("div",{class:"field",children:[n&&u("label",{for:a,children:n}),u("button",{type:"button",id:a,class:"c-select-trigger",onClick:()=>l(!0),"aria-haspopup":"dialog",children:[s&&u("span",{class:"ico sm",children:u(X,{name:s,size:16})}),u("span",{class:"c-select-val num",children:d.label||e}),u(X,{name:"down",size:16,class:"mute"})]}),c&&u(Rm,{title:i||n||"เลือกรายการ",onClose:()=>l(!1),children:u("div",{class:"c-select-list",children:(t||[]).map(f=>{const g=f.value===e;return u("button",{type:"button",class:`c-select-item ${g?"on":""}`,onClick:()=>{r(f.value),l(!1)},children:[u("span",{class:"c-select-item-text num",children:f.label}),g&&u(X,{name:"check",size:18,class:"rcv"})]},f.value)})})})]})}function YT({value:n,max:e,min:t="",today:r,onSelect:s,onClose:i}){const[a,c]=ie(()=>(n||r).slice(0,7)),[l,d]=ie(n||r),[f,g]=a.split("-").map(Number),m=dn(a),b=new Date(Date.UTC(f,g-1,1)).getUTCDay(),k=[];for(let A=0;A<b;A++)k.push(null);for(let A=1;A<=m;A++)k.push(`${a}-${String(A).padStart(2,"0")}`);const M=["อา","จ","อ","พ","พฤ","ศ","ส"];return u(Rm,{title:"ปฏิทิน",onClose:i,children:u("div",{class:"cal-box",children:[u("div",{class:"cal-hd",children:[u("button",{type:"button",class:"icon-btn","aria-label":"เดือนก่อนหน้า",disabled:!!t&&ft(a,-1).slice(0,7)<t.slice(0,7),onClick:()=>c(ft(a,-1)),children:u(X,{name:"left",size:16})}),u("span",{class:"cal-month-title num",children:Pl(a)}),u("button",{type:"button",class:"icon-btn","aria-label":"เดือนถัดไป",disabled:e&&ft(a,1).slice(0,7)>e.slice(0,7),onClick:()=>c(ft(a,1)),children:u(X,{name:"right",size:16})})]}),u("div",{class:"cal-grid",role:"grid",children:[u("div",{class:"cal-dow-row",role:"row",children:M.map(A=>u("span",{class:"cal-dow",role:"columnheader",children:A},A))}),u("div",{class:"cal-days-grid",children:k.map((A,x)=>{if(!A)return u("span",{class:"cal-day empty"},`empty-${x}`);const O=Number(A.slice(8,10)),$=A===r,W=A===l,Y=e&&A>e||t&&A<t;return u("button",{type:"button",class:`cal-day-btn num ${W?"on":""} ${$?"today":""}`,disabled:Y,onClick:()=>d(A),children:O},A)})})]}),u("div",{class:"cal-actions",children:[u("button",{type:"button",class:"btn ghost",onClick:()=>{d(r),c(r.slice(0,7))},children:"วันนี้"}),u("button",{type:"button",class:"btn",onClick:()=>s(l),children:["ยืนยัน (",Number(l.slice(8,10))," ",vi[Number(l.slice(5,7))-1],")"]})]})]})})}function vA({id:n,label:e="วันที่",value:t,onChange:r,max:s,min:i="",today:a}){const[c,l]=ie(!1),[d,f,g]=a.split("-").map(Number),m=new Date(Date.UTC(d,f-1,g-1)),b=`${m.getUTCFullYear()}-${String(m.getUTCMonth()+1).padStart(2,"0")}-${String(m.getUTCDate()).padStart(2,"0")}`,k=t===a,M=t===b,[A,x,O]=(t||a).split("-").map(Number),$=A+543,W=vi[x-1]||"",Y=k?`วันนี้ · ${O} ${W} ${$}`:M?`เมื่อวาน · ${O} ${W} ${$}`:`${O} ${W} ${$}`;return u("div",{class:"field",children:[u("span",{class:"fl",id:`${n}-l`,children:e}),u("div",{class:"date-pick-wrap",children:[u("button",{type:"button",id:n,class:"date-trigger","aria-labelledby":`${n}-l`,onClick:()=>l(!0),children:[u("span",{class:"ico sm",children:u(X,{name:"calendar",size:16})}),u("span",{class:"date-trigger-text num",children:Y}),u("span",{class:"date-trigger-tag",children:"ปฏิทิน"})]}),u("div",{class:"date-quick-chips",children:[u("button",{type:"button",class:`date-quick-btn ${k?"on":""}`,onClick:()=>r(a),children:"วันนี้"}),u("button",{type:"button",class:`date-quick-btn ${M?"on":""}`,disabled:!!i&&b<i,onClick:()=>r(b),children:"เมื่อวาน"}),u("button",{type:"button",class:`date-quick-btn ${!k&&!M?"on":""}`,onClick:()=>l(!0),children:"แก้ไขวันที่"})]})]}),c&&u(YT,{value:t||a,max:s||a,min:i,today:a,onSelect:G=>{r(G),l(!1)},onClose:()=>l(!1)})]})}const Ps=[];function Rm({title:n,onClose:e,children:t,as:r="div",onSubmit:s,action:i,class:a=""}){const c=jr(null);return _e(()=>{const d=document.activeElement,f={};Ps.push(f);const g=k=>{k.key==="Escape"&&Ps[Ps.length-1]===f&&e()};document.addEventListener("keydown",g);const m=document.body.style.overflow;return document.body.style.overflow="hidden",(c.current&&c.current.querySelector("input, select, textarea")||c.current).focus({preventScroll:!0}),()=>{const k=Ps.indexOf(f);k>=0&&Ps.splice(k,1),document.removeEventListener("keydown",g),document.body.style.overflow=m,d&&d.focus&&d.focus({preventScroll:!0})}},[]),u("div",{class:"scrim",onClick:d=>d.target===d.currentTarget&&e(),children:u(r,{class:`sheet ${a}`.trim(),role:"dialog","aria-modal":"true","aria-label":n,tabIndex:-1,ref:c,onSubmit:s,children:[u("div",{class:"grab","aria-hidden":"true"}),u("div",{class:"sheet-hd",children:[u("h2",{children:n}),i,u("button",{type:"button",class:"icon-btn",onClick:e,"aria-label":"ปิด",children:u(X,{name:"close",size:18})})]}),t]})})}function EA({label:n,onConfirm:e,verb:t="ลบ",busyText:r="กำลังลบ",keepText:s="ยกเลิก",icon:i="trash",danger:a=!0}){const[c,l]=ie("idle");return _e(()=>{if(c!=="confirm")return;const d=setTimeout(()=>l("idle"),5e3);return()=>clearTimeout(d)},[c]),c==="idle"?u("button",{type:"button",class:"icon-btn","aria-label":`${t} ${n}`,onClick:()=>l("confirm"),children:u(X,{name:i,size:17})}):u("span",{class:"confirm",children:[u("button",{type:"button",class:`btn sm ${a?"danger":""}`,disabled:c==="busy",onClick:async()=>{l("busy");try{await e()}finally{l("idle")}},children:c==="busy"?r:t}),u("button",{type:"button",class:"btn sm ghost",disabled:c==="busy",onClick:()=>l("idle"),children:s})]})}function xe({load:n,name:e,fallback:t=null,...r}){const[s,i]=ie(null);if(_e(()=>{let c=!0;return n().then(l=>{c&&l&&l[e]&&i({name:e,C:l[e]})}).catch(()=>{}),()=>{c=!1}},[e]),!s||s.name!==e)return t;const a=s.C;return u(a,{...r})}function bA({icon:n,title:e,summary:t,children:r,defaultOpen:s=!1}){const[i,a]=ie(s);return u("section",{class:"card collapsible",children:[u("button",{type:"button",class:"coll-head","aria-expanded":i,onClick:()=>a(!i),children:[u("span",{class:"ico accent",children:u(X,{name:n})}),u("span",{class:"grow",children:[u("b",{children:e}),u("small",{children:t})]}),u(X,{name:"down",size:16,class:`coll-chev ${i?"up":""}`})]}),i&&u("div",{class:"coll-body",children:r})]})}function hr({blocks:n=3}){return u("div",{class:"home-grid","aria-busy":"true","aria-label":"กำลังโหลดข้อมูล",children:[u("div",{class:"col",children:Array.from({length:Math.ceil(n/2)},(e,t)=>u("div",{class:"card sk",style:{height:t===0?"168px":"220px"}},t))}),u("div",{class:"col",children:Array.from({length:Math.floor(n/2)},(e,t)=>u("div",{class:"card sk",style:{height:"200px"}},t))})]})}function XT({onRetry:n}){return u("div",{class:"card state",role:"alert",children:[u("span",{class:"ico",children:u(X,{name:"alert"})}),u("div",{children:[u("b",{children:"โหลดข้อมูลไม่สำเร็จ"}),u("p",{children:"ตรวจอินเทอร์เน็ตแล้วลองใหม่ ถ้ายังไม่ได้ อาจเป็นเพราะโควต้าฐานข้อมูลของวันนี้เต็ม"})]}),u("button",{type:"button",class:"btn sm",onClick:n,children:"ลองใหม่"})]})}function JT({tab:n,onTab:e,userName:t,userPicture:r,tools:s,onAdd:i,children:a}){const c=(Hi.find(l=>l.key===n)||Hi[0]).label;return u("div",{class:"app",children:[u("a",{class:"skip",href:"#main",children:"ข้ามไปเนื้อหา"}),u("aside",{class:"side",children:[u("div",{class:"brand",children:[u(Eu,{size:34}),"Dept Money"]}),u("nav",{"aria-label":"เมนูหลัก",children:Hi.map(l=>u("button",{type:"button",class:`snav ${n===l.key?"on":""}`,"aria-current":n===l.key?"page":void 0,onClick:()=>e(l.key),children:[u(X,{name:l.icon}),l.label]},l.key))}),u("button",{type:"button",class:"btn side-add",onClick:i,children:[u(X,{name:"plus"}),"บันทึกรายการ"]}),u("div",{class:"side-me",children:[u(Cl,{name:t,pictureUrl:r}),u("span",{children:t})]})]}),u("main",{class:"page",id:"main",children:[u("header",{class:"top",children:[u("div",{class:"brand mobile-only","aria-hidden":"true",children:[u(Eu,{size:30}),"Dept Money"]}),u("h1",{class:"page-title",children:c}),u("div",{class:"top-actions",children:[s,u(QT,{})]})]}),a]}),u("button",{type:"button",class:"fab",onClick:i,children:[u(X,{name:"plus"}),"บันทึก"]}),u("nav",{class:"tabbar","aria-label":"เมนูหลัก",children:u("div",{class:"tabbar-in",children:Hi.map(l=>u("button",{type:"button",class:`tab ${n===l.key?"on":""}`,"aria-current":n===l.key?"page":void 0,onClick:()=>e(l.key),children:[u(X,{name:l.icon}),l.label]},l.key))})})]})}const ZT=Object.fromEntries(ri.map(n=>[n.key,n.label])),km={food:"food",bills:"bolt",goods:"bag",travel:"car",fun:"film",other:"dots"},eI=["วันอาทิตย์","วันจันทร์","วันอังคาร","วันพุธ","วันพฤหัสบดี","วันศุกร์","วันเสาร์"],tI=["อา","จ","อ","พ","พฤ","ศ","ส"];function Pm({percent:n,of:e="รายรับ",sub:t="ใช้ไปแล้ว"}){const s=2*Math.PI*42,i=Math.max(0,Math.min(100,n));return u("div",{class:"ring",role:"img","aria-label":`ใช้ไปแล้ว ${n}% ของ${e}`,children:[u("svg",{viewBox:"0 0 100 100","aria-hidden":"true",children:[u("circle",{cx:"50",cy:"50",r:42,fill:"none",stroke:"var(--chip)","stroke-width":"10"}),u("circle",{cx:"50",cy:"50",r:42,fill:"none",stroke:"var(--pay)","stroke-width":"10","stroke-linecap":"round","stroke-dasharray":`${s*i/100} ${s}`,transform:"rotate(-90 50 50)"})]}),u("div",{class:"ring-t",children:[u("b",{class:"num",children:[n,"%"]}),u("span",{children:t})]})]})}function nI({m:n,bm:e,today:t,onBudget:r,onIncome:s=null}){const i=e.status,a=i.leftSat<0;return u("section",{class:"card hero","aria-label":"สรุปเดือนเทียบงบ",children:[u("div",{class:"hero-l",children:[u("div",{class:"hero-top",children:[u(Am,{month:n.month,today:t}),u("div",{children:[u("p",{class:"lbl",children:a?"ใช้เกินงบแล้ว":"งบเหลือเดือนนี้"}),u("p",{class:"big num",children:ne(Math.round(Math.abs(i.leftSat)/100))})]})]}),u("div",{class:"chips",children:[u("button",{type:"button",class:"chip chip-btn",onClick:r,"aria-label":`งบ ${ne(i.budgetSat/100)} แตะเพื่อแก้งบ`,children:["งบ ",u("b",{class:"num",children:ne(i.budgetSat/100)})]}),u("span",{class:"chip",children:[u(X,{name:"up",size:14,class:"pay"}),"ใช้ไป ",u("b",{class:"num",children:ne(i.spentSat/100)})]}),s&&u("button",{type:"button",class:"chip chip-btn",onClick:s,"aria-label":`รายรับ ${ne(n.incomeSat/100)} แตะเพื่อดูรายรับ`,children:[u(X,{name:"down",size:14,class:"rcv"}),"รายรับ ",u("b",{class:"num",children:ne(n.incomeSat/100)}),u(X,{name:"right",size:12,class:"chev"})]})]}),u("p",{class:"lbl hero-split",children:e.perDaySat>0?u(K,{children:["เหลืออีก ",e.daysLeft," วัน ใช้ได้วันละ ",u("b",{class:"num",children:ne(e.perDaySat/100)})]}):u(K,{children:["ส่วนตัว ",u("span",{class:"num",children:ne(n.personalSat/100)})," · ส่วนของฉันในกลุ่ม ",u("span",{class:"num",children:ne(n.groupShareSat/100)})]})})]}),u(Pm,{percent:i.percent,of:"งบ",sub:"ของงบ"})]})}function rI({m:n,onAddIncome:e,onIncome:t=null,today:r="",bm:s=null,onBudget:i=null}){if(s&&s.status.set)return u(nI,{m:n,bm:s,today:r,onBudget:i,onIncome:t});const a=n.incomeSat>0,c=a&&n.netSat<0,l=a?c?"ใช้เกินรายรับ":"เหลือใช้เดือนนี้":"ใช้ไปเดือนนี้",d=a?Math.abs(n.netSat)/100:n.spentSat/100,f=!a||c?"pay":"rcv";return u("section",{class:"card hero","aria-label":"สรุปเดือน",children:[u("div",{class:"hero-l",children:[u("div",{class:"hero-top",children:[u(Am,{month:n.month,today:r}),u("div",{children:[u("p",{class:"lbl",children:l}),u("p",{class:`big num ${f}`,children:ne(Math.round(d))})]})]}),u("div",{class:"chips",children:[t?u("button",{type:"button",class:"chip chip-btn",onClick:t,"aria-label":`รายรับ ${ne(n.incomeSat/100)} แตะเพื่อดูรายรับ`,children:[u(X,{name:"down",size:14,class:"rcv"}),"รายรับ ",u("b",{class:"num",children:ne(n.incomeSat/100)}),u(X,{name:"right",size:12,class:"chev"})]}):u("span",{class:"chip",children:[u(X,{name:"down",size:14,class:"rcv"}),"รายรับ ",u("b",{class:"num",children:ne(n.incomeSat/100)})]}),u("span",{class:"chip",children:[u(X,{name:"up",size:14,class:"pay"}),"ใช้ไป ",u("b",{class:"num",children:ne(n.spentSat/100)})]})]}),u("p",{class:"lbl hero-split",children:["ส่วนตัว ",u("span",{class:"num",children:ne(n.personalSat/100)})," · ส่วนของฉันในกลุ่ม ",u("span",{class:"num",children:ne(n.groupShareSat/100)})]}),i&&u("button",{type:"button",class:"set-budget",onClick:i,children:[u(X,{name:"plus",size:14}),"ตั้งงบเดือนนี้"]})]}),a?u(Pm,{percent:n.spentPercent}):u("button",{type:"button",class:"hint",onClick:e,children:[u(X,{name:"plus",size:20}),"เพิ่มรายรับ",u("small",{children:"เพื่อดูว่าเหลือใช้เท่าไร"})]})]})}function sI({m:n,profiles:e=[],month:t="",nowMonth:r=""}){const s=Object.fromEntries((e||[]).map(l=>[l.name,l.pictureUrl])),i=n.owedToMe.map(l=>l.name),a=n.iOwe.map(l=>l.name),c=t&&r&&t!==r?` (${Qt(t)})`:"";return u("div",{class:"owe-grid",children:[u("a",{class:"card owe-card",href:"#clear","aria-label":`เพื่อนค้างฉัน ${ne(n.owedTotal)}${i.length?" ได้แก่ "+i.join(", "):""}`,children:[u("span",{class:"owe-k",children:["เพื่อนค้างฉัน",c,u(X,{name:"right",size:14})]}),u("b",{class:`owe-v num ${n.owedTotal>0?"rcv":""}`,children:ne(n.owedTotal)}),i.length>0?u(bc,{names:i,pictures:s}):u("span",{class:"owe-ok",children:[u(X,{name:"check",size:14}),"ไม่มีใครค้าง"]})]}),u("a",{class:"card owe-card",href:"#clear","aria-label":`ฉันค้างเพื่อน ${ne(n.iOweTotal)}${a.length?" ได้แก่ "+a.join(", "):""}`,children:[u("span",{class:"owe-k",children:["ฉันค้างเพื่อน",c,u(X,{name:"right",size:14})]}),u("b",{class:`owe-v num ${n.iOweTotal>0?"pay":""}`,children:ne(n.iOweTotal)}),a.length>0?u(bc,{names:a,pictures:s}):u("span",{class:"owe-ok",children:[u(X,{name:"check",size:14}),"ไม่ค้างใคร"]})]})]})}function iI({ins:n,onOpen:e}){if(!n||n.count===0)return null;const t=n.compare,r=n.forecast,s=[];t&&t.pct!==0&&s.push(`${t.pct>0?"มากกว่า":"น้อยกว่า"} ${Qt(t.prevMonth)} ${Math.abs(t.pct)}%`),r&&r.budgetSat>0&&s.push(r.over?"คาดว่าเกินงบ":"คาดว่าอยู่ในงบ");const i=s.length?s.join(" · "):"กราฟยอดสะสม เทียบเดือนก่อน ร้านที่จ่ายบ่อย";return u("button",{type:"button",class:"ins-row-go",onClick:e,"aria-label":`ดูสรุปเชิงลึก ${i}`,children:[u("span",{class:"ico",children:u(X,{name:"chart",size:18})}),u("span",{class:"grow",children:[u("b",{children:"ดูสรุปเชิงลึก"}),u("small",{class:r&&r.budgetSat>0&&r.over?"warn":"",children:i})]}),u(X,{name:"right",size:16})]})}function oI({sched:n,me:e,onOpen:t,onCard:r,pictures:s={}}){const i=n&&n.upcoming||[];if(!i.length)return null;const[a,...c]=i,l=k=>ne(k/100,{decimals:k%100?2:0}),d=k=>k.coverFor?l(k.totalSat):l(k.mySat),f=k=>`${Number(k.date.slice(8,10))} ${Qt(k.date.slice(0,7))}`,g=k=>k.daysLeft===0?"วันนี้":`อีก ${k.daysLeft} วัน`,m=k=>k.kind==="card"&&r?()=>r(k.cardId):t,b=k=>k.kind==="card"?k.pending?"จ่ายบัตร (ยังไม่ตัดรอบ)":"ครบกำหนดจ่ายบัตร":"บิลถัดไป";return u("section",{class:"nb","aria-label":"บิลรายเดือนที่จะถึง",children:[u("button",{type:"button",class:"nb-main",onClick:m(a),"aria-label":`${b(a)} ${a.desc} ${d(a)} ${g(a)} แตะเพื่อเปิดปฏิทินบิล`,children:[a.daysLeft===0?u("span",{class:"nb-cal num","aria-hidden":"true",children:[u("span",{class:"band",children:"วันนี้"}),u("b",{children:Number(a.date.slice(8,10))}),u("small",{children:Qt(a.date.slice(0,7))})]}):u("span",{class:"nb-count","aria-hidden":"true",children:[u("small",{children:"อีก"}),u("b",{class:"num",children:a.daysLeft}),u("small",{children:"วัน"})]}),u("span",{class:"nb-t",children:[u("small",{children:[b(a)," · ",a.daysLeft===0?a.kind==="card"?"วันนี้":"ตัดวันนี้":f(a),a.every>1&&u("span",{class:"nb-pill",children:TT(a)})]}),u("b",{children:a.desc}),u("span",{class:"nb-amt num",children:[d(a),a.kind==="group"&&!a.coverFor&&u("em",{children:[" จาก ",l(a.totalSat)]})]}),a.kind==="group"?u("span",{class:"nb-flow",children:[u(KT,{payer:a.payer,people:a.names||[],pictures:s}),a.coverFor&&u("small",{children:"จ่ายแทน"})]}):u("small",{children:DT(a,e)})]}),u(X,{name:a.kind==="card"?"card":"calendar",size:18,class:"nb-ic"})]}),c.length>0&&u("div",{class:"nb-up",children:c.slice(0,2).map(k=>u("button",{type:"button",class:"nb-mini",onClick:m(k),children:[u("span",{class:"lbl",children:[f(k)," · ",g(k)]}),u("b",{children:k.desc}),u("span",{class:"num",children:[d(k),k.kind==="group"&&!k.coverFor&&u("em",{children:[" จาก ",l(k.totalSat)]})]})]},k.id+k.date))})]})}const od={near:"ใกล้เต็ม",over:"เกินงบ"};function aI({c:n,label:e}){const t=Math.max(n.spentSat>0?3:0,Math.min(100,n.percent));return u("li",{class:"cat",children:[u("span",{class:"ico big-ico",children:u(X,{name:km[n.key]||"dots"})}),u("div",{class:"cat-b",children:[u("div",{class:"cat-r",children:[u("span",{children:[e,od[n.level]&&u("span",{class:`lv-tag ${n.level}`,children:od[n.level]})]}),u("span",{class:"num",children:[u("b",{children:ne(n.spentSat/100)}),u("em",{children:["/ ",ne(n.budgetSat/100)]})]})]}),u("div",{class:`bar lv ${n.level}`,role:"img","aria-label":`ใช้ไป ${n.percent}% ของงบ${e}`,children:u("i",{style:{width:`${t}%`}})}),u("div",{class:"cat-s num",children:[u("span",{children:n.leftSat>=0?`เหลือ ${ne(n.leftSat/100)}`:`เกินงบ ${ne(-n.leftSat/100)}`}),u("span",{children:[n.percent,"%"]})]})]})]},n.key)}function cI({cats:n,bm:e=null,onBudget:t=null,insight:r=null,onInsight:s=null}){const i=e&&e.status.set?e.status.cats:[],a=new Set(i.map(m=>m.key)),c=n.filter(m=>!a.has(m.key));if(n.length===0&&i.length===0)return null;const l=n[0],d=m=>ZT[m]||m,f=i.length?`ตั้งงบไว้ ${i.length} หมวด`:l?`ส่วนใหญ่ไปกับ${l.label} ${l.percent}%`:"",g=c[0];return u("section",{class:"card",children:[u("div",{class:"sec-row",children:[u(Sm,{icon:"bag",title:"ใช้ไปกับอะไร",note:f}),e&&e.status.set&&t&&u("button",{type:"button",class:"link-btn",onClick:t,children:"แก้งบ"})]}),u("ul",{class:"cats",children:[i.map(m=>u(aI,{c:m,label:d(m.key)},m.key)),c.map(m=>u("li",{class:"cat",children:[u("span",{class:"ico big-ico",children:u(X,{name:km[m.key]||"dots"})}),u("div",{class:"cat-b",children:[u("div",{class:"cat-r",children:[u("span",{children:m.label}),u("span",{class:"num",children:[u("b",{children:[m.percent,"%"]}),u("em",{children:ne(m.satang/100)})]})]}),u("div",{class:"bar",children:u("i",{style:{width:`${Math.max(3,Math.round(m.percent/g.percent*100))}%`}})})]})]},m.key))]}),s&&u(iI,{ins:r,onOpen:s})]})}const wc=n=>n>=1e4?`${Math.round(n/1e3)}k`:n>=1e3?`${(n/1e3).toFixed(1)}k`:String(Math.round(n)),lI=n=>ne(n/100,{decimals:2});function uI(n,e){if(!n||!e)return 0;const t=n/e;return t>.6?3:t>.25?2:1}function hI({month:n,days:e,onPick:t}){const[r,s]=n.split("-").map(Number),i=new Date(Date.UTC(r,s-1,1)).getUTCDay(),a=e.reduce((c,l)=>Math.max(c,l.satang),0);return u("div",{class:"sc-grid",role:"group","aria-label":`ปฏิทินรายจ่าย ${Pl(n)}`,children:[tI.map(c=>u("span",{class:"sc-dow","aria-hidden":"true",children:c},c)),Array.from({length:i},(c,l)=>u("span",{},`e${l}`)),e.map(c=>u("button",{type:"button",class:`sc-day h${uI(c.satang,a)} ${c.today?"today":""} ${c.satang>0&&c.satang===a?"peak":""}`,disabled:c.isFuture,onClick:()=>t(c.day),"aria-label":`วันที่ ${c.day} ใช้ไป ${c.satang>0?ne(c.satang/100):"0 บาท"}`,children:[u("span",{class:"num",children:c.day}),c.satang>0?u("small",{class:"num",children:wc(c.satang/100)}):null]},c.day))]})}function dI({month:n,days:e,day:t,onDay:r}){const s=e.find(d=>d.day===t)||e[0];if(!s)return null;const[i,a]=n.split("-").map(Number),c=eI[new Date(Date.UTC(i,a-1,s.day)).getUTCDay()],l=e.filter(d=>!d.isFuture).length;return u("div",{class:"sc-day-view",children:[u("div",{class:"sc-day-hd",children:[u("span",{class:"dtile sm","aria-hidden":"true",children:[u("span",{class:"m",children:Qt(n)}),u("span",{class:"d num",children:s.day})]}),u("div",{class:"grow",children:[u("b",{children:[c," ",s.day," ",Qt(n)]}),u("span",{class:"lbl",children:[s.items.length," รายการ"]})]}),u("b",{class:"num pay",children:ne(s.satang/100)})]}),u("div",{class:"sc-day-nav",children:[u("button",{type:"button",class:"icon-btn","aria-label":"วันก่อนหน้า",disabled:s.day<=1,onClick:()=>r(s.day-1),children:u(X,{name:"left",size:16})}),u("span",{class:"lbl",children:"เลื่อนดูวันอื่น"}),u("button",{type:"button",class:"icon-btn","aria-label":"วันถัดไป",disabled:s.day>=l,onClick:()=>r(s.day+1),children:u(X,{name:"right",size:16})})]}),s.items.length===0?u("p",{class:"empty",children:[u(X,{name:"check",size:16,class:"rcv"}),"ไม่มีรายจ่ายในวันนี้"]}):u("ul",{class:"plain",children:s.items.map((d,f)=>u("li",{class:"row",children:[u(Eg,{desc:d.desc,name:gg(d.icon),size:36,iconSize:18}),u("div",{class:"grow",children:[u("div",{class:"t",children:d.desc||"ไม่ระบุ"}),u("div",{class:"s",children:d.kind==="group"?"ส่วนของฉันในกลุ่ม":"ส่วนตัว"})]}),u("span",{class:"num pay",children:lI(d.satang)})]},f))})]})}function fI({year:n,series:e,since:t,nowMonth:r,onPick:s}){const i=Object.fromEntries((e||[]).map(l=>[l.month,l])),a=Array.from({length:12},(l,d)=>{const f=`${n}-${String(d+1).padStart(2,"0")}`,g=f>=t&&f<=r,m=g&&i[f]||{};return{key:f,label:vi[d],inRange:g,sat:m.spentSat||0,inc:m.incomeSat||0}}),c=a.reduce((l,d)=>Math.max(l,d.sat),0);return u("div",{class:"sc-year",children:a.map(l=>{const d=l.key===r?"cur":"";if(l.inRange&&l.inc>0){const f=l.inc-l.sat,g=Math.round(l.sat/l.inc*100),m=`${f<0?"เกิน":"เหลือ"} ${wc(Math.abs(f)/100)}`;return u("button",{type:"button",class:`sc-mon ${d} ${f<0?"over":""}`,onClick:()=>s(l.key),"aria-label":`${Ec(l.key)} รายรับ ${ne(l.inc/100)} ใช้ไป ${ne(l.sat/100)} ${m}`,children:[u("small",{children:l.label}),u("b",{class:"num",children:m}),u("span",{class:"sc-bar","aria-hidden":"true",children:u("span",{style:{width:`${Math.min(100,g)}%`}})}),u("small",{class:"num pct",children:["ใช้ ",g,"%"]})]},l.key)}return u("button",{type:"button",class:`sc-mon ${d}`,disabled:!l.inRange,onClick:()=>s(l.key),"aria-label":`${Ec(l.key)} ใช้ไป ${l.inRange?ne(l.sat/100):"ไม่มีข้อมูล"}`,children:[u("small",{children:l.label}),u("b",{class:"num",children:l.inRange?wc(l.sat/100):"-"}),u("i",{style:{width:`${l.inRange&&c>0?Math.max(4,Math.round(l.sat/c*100)):0}%`}})]},l.key)})})}function pI({model:n,month:e,onMonth:t,since:r,nowMonth:s,series:i,onNeedYear:a=()=>{}}){const[c,l]=ie("month"),[d,f]=ie(1);_e(()=>{c==="year"&&a()},[c]);const g=n.calendarDays||[],m=Number(e.slice(0,4)),b=g.reduce((T,R)=>R.satang>(T?T.satang:0)?R:T,null),k=T=>{const R=ft(e,T);R>=r&&R<=s&&t(R)},M=T=>{const R=e.slice(5,7);let _=`${m+T}-${R}`;_<r?_=r:_>s&&(_=s),t(_)},A=r<`${m}-01`,x=`${m+1}-01`<=s,O=(i||[]).filter(T=>T.month.startsWith(String(m))).reduce((T,R)=>T+R.spentSat,0),$=(i||[]).filter(T=>T.month.startsWith(String(m))&&T.incomeSat>0),W=$.reduce((T,R)=>T+R.incomeSat,0),Y=W-$.reduce((T,R)=>T+R.spentSat,0),G=(i||[]).some(T=>T.month.startsWith(String(m))&&T.spentSat>0&&!(T.incomeSat>0)),S=(i||[]).filter(T=>T.month.startsWith(String(m))&&T.month>=r&&T.month<=s).length;function E(T){f(T),l("day")}function w(T){t(T),l("month")}function I(T){if(T==="day"&&c!=="day"){const R=g.find(_=>_.today);f(R?R.day:b?b.day:1)}l(T)}return u("section",{class:"card sc","aria-label":"ปฏิทินรายจ่าย",children:[u(Sm,{icon:"calendar",title:"ใช้ไปเท่าไร",note:"รวมรายจ่ายส่วนตัวและส่วนของฉันในกลุ่ม"}),u("div",{class:"seg sc-seg",role:"group","aria-label":"ดูเป็น",children:[["day","วัน"],["month","เดือน"],["year","ปี"]].map(([T,R])=>u("button",{type:"button",class:c===T?"on":"","aria-pressed":c===T,onClick:()=>I(T),children:R},T))}),c==="year"?u(K,{children:[u("div",{class:"sc-nav",children:[u("button",{type:"button",class:"icon-btn","aria-label":"ปีก่อนหน้า",disabled:!A,onClick:()=>M(-1),children:u(X,{name:"left",size:16})}),u("b",{class:"num",children:["ปี ",m+543]}),u("button",{type:"button",class:"icon-btn","aria-label":"ปีถัดไป",disabled:!x,onClick:()=>M(1),children:u(X,{name:"right",size:16})})]}),i?u(K,{children:[W>0?u(K,{children:[u("div",{class:"sc-sum three",children:[u("div",{children:[u("span",{class:"lbl",children:"รายรับทั้งปี"}),u("b",{class:"num",children:ne(W/100)})]}),u("div",{children:[u("span",{class:"lbl",children:"ใช้ไปทั้งปี"}),u("b",{class:"num",children:ne(O/100)})]}),u("div",{class:"keep",children:[u("span",{class:"lbl",children:Y>=0?"เหลือเก็บ":"ใช้เกิน"}),u("b",{class:"num",children:ne(Math.abs(Y)/100)})]})]}),u("p",{class:"lbl sc-hint",children:["แถบ = ใช้ไปกี่ % ของรายรับเดือนนั้น เต็มแถบ = ใช้หมด",G&&u(K,{children:[" · ",Y>=0?"เหลือเก็บ":"ใช้เกิน","นับเฉพาะ ",$.length," เดือนที่กรอกรายรับ"]})]})]}):u("div",{class:"sc-sum",children:[u("div",{children:[u("span",{class:"lbl",children:"ใช้ไปทั้งปี"}),u("b",{class:"num pay",children:ne(O/100)})]}),u("div",{children:[u("span",{class:"lbl",children:"เฉลี่ยต่อเดือน"}),u("b",{class:"num",children:ne(S>0?O/100/S:0)})]})]}),u(fI,{year:m,series:i,since:r,nowMonth:s,onPick:w})]}):u("p",{class:"empty","aria-busy":"true",children:"กำลังโหลดข้อมูลทั้งปี"})]}):u(K,{children:[u("div",{class:"sc-nav",children:[u("button",{type:"button",class:"icon-btn","aria-label":"เดือนก่อนหน้า",disabled:e<=r,onClick:()=>k(-1),children:u(X,{name:"left",size:16})}),u("b",{class:"num",children:Pl(e)}),u("button",{type:"button",class:"icon-btn","aria-label":"เดือนถัดไป",disabled:e>=s,onClick:()=>k(1),children:u(X,{name:"right",size:16})})]}),c==="month"?u(K,{children:[u("div",{class:"sc-sum",children:[u("div",{children:[u("span",{class:"lbl",children:"ใช้ไปทั้งเดือน"}),u("b",{class:"num pay",children:ne(n.spentSat/100)})]}),u("div",{children:[u("span",{class:"lbl",children:"เฉลี่ยต่อวัน"}),u("b",{class:"num",children:ne(n.average)})]})]}),u(hI,{month:e,days:g,onPick:E}),b?u("p",{class:"lbl sc-foot",children:["ใช้มากสุดวันที่ ",b.day," (",ne(b.satang/100),") แตะวันเพื่อดูรายการ"]}):u("p",{class:"lbl sc-foot",children:"ยังไม่มีรายจ่ายในเดือนนี้"})]}):u(dI,{month:e,days:g,day:d,onDay:f})]})]})}function mI({model:n,series:e,month:t,onMonth:r,onAddIncome:s,onIncome:i=null,profiles:a=[],today:c="",nowMonth:l="",since:d="",onNeedYear:f,bm:g=null,onBudget:m=null,bills:b=null,me:k="",onBills:M=()=>{},onCard:A=null,insight:x=null,onInsight:O=()=>{},ask:$=null}){const W=l||t;return u("div",{class:"home-grid",children:[u("div",{class:"col",children:[u(rI,{m:n,onAddIncome:s,onIncome:i,today:c,bm:g,onBudget:m}),t===W&&$,u(sI,{m:n,profiles:a,month:t,nowMonth:W}),t===W&&u(oI,{sched:b,me:k,onOpen:M,onCard:A,pictures:Object.fromEntries((a||[]).map(Y=>[Y.name,Y.pictureUrl]))}),u(cI,{cats:n.categories,bm:g,onBudget:m,insight:x,onInsight:O})]}),u("div",{class:"col",children:u(pI,{model:n,month:t,onMonth:r,since:d||ft(W,-11),nowMonth:W,series:e,onNeedYear:f})})]})}const ad=()=>N(()=>import("./add-Dp_fLWCv.js"),__vite__mapDeps([0,1,2,3])),cd=()=>N(()=>import("./ClearPage-DEhIo-cP.js"),[]),ld=()=>N(()=>import("./ListPage-DdONtv6W.js"),__vite__mapDeps([4,1])),ud=()=>N(()=>import("./MePage-DSNeGKKm.js"),__vite__mapDeps([5,6,7])),hd=()=>N(()=>import("./onboard-DptxCL1Z.js"),[]),Gi=()=>N(()=>import("./plan-FEar4XN4.js"),[]),gI=()=>N(()=>import("./billcal-kDC1aD3s.js"),[]),Ua=()=>N(()=>import("./cards-BAh2i29b.js"),[]),_I=()=>N(()=>import("./insight-CuwGIvh8.js"),[]),Pt=cm();hm(Pt?um(Pt.name):null);function dr(){const n=new URLSearchParams(location.search).get("liff.state")||"";return(location.hash||(n.includes("#")?n.slice(n.indexOf("#")):"")).slice(1)}function Cs(n){const e=/^(edit|split|choose)=([A-Za-z0-9_-]{1,100})$/.exec(String(n||""));return e?{kind:e[1],id:e[2]}:null}function fr(n){const e=/^(card|cardslip)=([A-Za-z0-9_-]{1,60})$/.exec(String(n||""));return e?{kind:e[1]==="card"?"detail":"slip",id:e[2]}:null}const Cm=/^(list|clear)=(\d{4}-(0[1-9]|1[0-2]))$/;function lo(n){const e=Cm.exec(String(n||""));return e?e[2]:""}const dd=nm().slice(0,7),fd=12,yI=["home","list","clear","me"],Ds=n=>n==="bills"||n==="wallet"?"list":lo(n)?Cm.exec(n)[1]:yI.includes(n)?n:"home";function vI(){const[n,e]=ie(Pt?{state:"ok",user:Pt}:{state:"loading"}),[t,r]=ie(()=>{const v=dr();return Cs(v)?"list":fr(v)?"me":Ds(v)}),[s,i]=ie(()=>Cs(dr())),[a,c]=ie(null),[l,d]=ie(null),f=Ke(()=>nm(),[]),g=f.slice(0,7),m=Ke(()=>ft(g,-11),[g]),[b,k]=ie(()=>{const v=lo(dr());return v&&v<=g&&v>=m?v:g}),M=v=>{const D=lo(v);D&&D<=g&&D>=m&&k(D)},[A,x]=ie(()=>Pt?xw():null),[O,$]=ie(()=>{const v=Pt?Ow(Pt.name,dd):null;return v?{[dd]:v}:{}}),[W,Y]=ie(!1),[G,S]=ie(null),[E,w]=ie(""),[I,T]=ie(null),[R,_]=ie(()=>Pt&&dr()==="add"?"menu":null),[ce,ue]=ie(""),[Ye,Oe]=ie(0),[rt,Ot]=ie(!1),[It,j]=ie(!1),[ee,oe]=ie(!!Pt),[ae,gt]=ie(null),[We,ve]=ie(null),[st,it]=ie(!1),[Dt,Yt]=ie(!1),[Xn,Jn]=ie(null),[Dr,Zn]=ie(null),[Ei,bi]=ie(!1),[Re,En]=ie(null),[Te,He]=ie(()=>fr(dr())),[er,tr]=ie(()=>ti()),[Mr,wi]=ie(()=>lm()),[Ie,ke]=ie({}),[Le,ht]=ie(null),Vr=v=>{if(v.needLogin){Ot(!0);return}Pt&&!v.needLink&&v.memberId!==Pt.memberId&&(gc(),$({}),x(null),S(null)),v.needLink?e({state:"link",profile:v.profile,candidates:v.candidates,suggest:v.suggest||""}):!v.isAdmin&&(!v.realName||!Tm(v.promptpay))?e({state:"onboard",user:v}):e(D=>D.state==="ok"&&JSON.stringify(D.user)===JSON.stringify(v)?D:{state:"ok",user:v}),v.needLink||Vw(v)},Nr=(v,D)=>$(U=>({...U,[v]:{...U[v]||{},...D}})),Ee=n.state==="ok"?um(n.user.name,er,Mr):null;hm(Ee);const Xt=er!==null,us=jr(Ee);_e(()=>{us.current!==Ee&&(us.current=Ee,$(v=>Object.fromEntries(Object.entries(v).filter(([,D])=>D.wallet).map(([D,U])=>[D,{wallet:U.wallet}]))),ke({}))},[Ee]),_e(()=>{n.state==="ok"&&Wi([g],{nowMonth:g}).then(v=>{tr({hide:v.hide,super:v.super}),ke(D=>({...D,...v.plans}))}).catch(v=>{v.expired||console.warn("clear-plan:",v.message),ti()||tr({hide:!1,super:!1})})},[n.state,Ye]),_e(()=>{Cw().then(v=>{if(!v)return;Vr(v);const D=dr();if(D==="add"){_("menu"),r("home");try{history.replaceState(null,"",location.pathname+"#home")}catch{}}else Cs(D)?(i(Cs(D)),r("list")):fr(D)?(He(fr(D)),r("me")):D&&(["home","list","bills","wallet","clear","me"].includes(D)||lo(D))&&(M(D),r(Ds(D)))}).catch(v=>{Pt?console.warn("signIn:",v.message):e({state:"error",message:v.message})})},[]),_e(()=>{bw(()=>Ot(!0))},[]),_e(()=>{const v=()=>{const D=location.hash.slice(1),U=Cs(D);U?(i(U),r("list")):fr(D)?(He(fr(D)),r("me"),zi({force:!0}).then(En).catch(()=>{})):(M(D),r(Ds(D)))};return addEventListener("hashchange",v),()=>removeEventListener("hashchange",v)},[]),_e(()=>{n.state==="ok"&&Fw().then(x).catch(()=>Y(!0))},[n.state,Ye]),_e(()=>{n.state!=="ok"||!["home","list","clear","me"].includes(t)||G||Wh().then(S).catch(()=>Y(!0))},[n.state,t,G]),_e(()=>{n.state==="ok"&&qw().then(gt).catch(v=>{v.expired||console.warn("loadPlan:",v.message),gt(D=>D||{budget:{total:0,cats:{}},months:{},goals:[]})})},[n.state,Ye]),_e(()=>{n.state!=="ok"||t!=="home"||uT().then(ve).catch(v=>console.warn("loadBillSchedule:",v&&v.message))},[n.state,t,Ye]);const bn=G&&n.state==="ok"?G.find(v=>v.id===n.user.memberId||(v.ids||[]).includes(n.user.memberId))||G.find(v=>v.name===n.user.name):null,Ti=!!(bn&&bn.cardAlerts),ma=!!(bn&&bn.receiptScan);_e(()=>{if(!(n.state!=="ok"||!G||!["home","me","list"].includes(t))){if(!Ti){En({enabled:!1,cards:[]});return}zi({force:!!fr(dr())}).then(En).catch(v=>{v.expired||console.warn("loadCards:",v&&v.message)})}},[n.state,t,Ye,Ti,!!G]),_e(()=>{if(!(n.state!=="ok"||!Xt))return Bw(g,v=>{v.error?Y(!0):Nr(g,v)})},[n.state,g,Xt,Ee]);const Lt=Ke(()=>[...new Set([...It?sd(g,fd):[],b,ft(b,-1)])].filter(v=>v!==g),[g,b,It]);_e(()=>{if(n.state!=="ok")return;const v=[g,...Lt.filter(D=>!(O[D]&&O[D].wallet))];zh(v,g).then(D=>Object.entries(D).forEach(([U,je])=>Nr(U,{wallet:je}))).catch(D=>{D.expired||ue(D.message)})},[n.state,g,Ye,Lt.filter(v=>!(O[v]&&O[v].wallet)).join("|")]),_e(()=>{n.state!=="ok"||!Xt||Lt.forEach(v=>{O[v]&&O[v].transactions||jh(v).then(D=>Nr(v,{transactions:D.transactions,settlements:D.settlements})).catch(()=>Y(!0))})},[n.state,Xt,Ee,Lt,Lt.filter(v=>!(O[v]&&O[v].transactions)).join("|")]);const hs=jr({});_e(()=>{if(n.state!=="ok"||!Xt||Ds(t)!=="clear")return;const v=()=>{const D=Ee+"|"+b;document.visibilityState==="hidden"||Date.now()-(hs.current[D]||0)<3e3||(hs.current[D]=Date.now(),b!==g&&jh(b,{force:!0}).then(U=>Nr(b,{transactions:U.transactions,settlements:U.settlements})).catch(U=>console.warn("refresh clear:",U&&U.message)),Ee&&Wi([b],{nowMonth:g,force:!0}).then(U=>ke(je=>({...je,...U.plans}))).catch(U=>console.warn("refresh clear-plan:",U&&U.message)))};return v(),document.addEventListener("visibilitychange",v),addEventListener("pageshow",v),()=>{document.removeEventListener("visibilitychange",v),removeEventListener("pageshow",v)}},[n.state,Xt,Ee,t,b,g]);const _t=O[g];_e(()=>{if(n.state!=="ok"||!Ee)return;const v=[...new Set([g,b])].filter(D=>!Ie[D]);v.length&&Wi(v,{nowMonth:g}).then(D=>ke(U=>({...U,...D.plans}))).catch(D=>{D.expired||ue(D.message)})},[n.state,Ee,b,g,!!Ie[b],!!Ie[g]]);const Mt=_t&&_t.transactions&&_t.settlements?_t.transactions.map(v=>v.id+":"+v.amount).sort().join(",")+"|"+_t.settlements.map(v=>v.id+":"+v.status).sort().join(","):"",wn=jr("");_e(()=>{if(!Ee||!Mt)return;if(!wn.current){wn.current=Mt;return}if(wn.current===Mt)return;wn.current=Mt;const v=setTimeout(()=>{Wi([g],{nowMonth:g,force:!0}).then(D=>ke(U=>({...U,...D.plans}))).catch(()=>{})},1200);return()=>clearTimeout(v)},[Ee,Mt]);const nr=v=>Ee?Ie[v]||[]:null,xt=!!(er&&er.super),Ii=xt?"":g+"-01";_e(()=>{n.state==="ok"&&_t&&_t.transactions&&_t.settlements&&_t.wallet&&Lw(n.user.name,g,_t)},[_t]),_e(()=>{if(n.state!=="ok")return;const D=(window.requestIdleCallback||(U=>setTimeout(U,1500)))(()=>{[ld,cd,ud,ad].forEach(U=>U().catch(()=>{}))});return()=>{window.cancelIdleCallback?window.cancelIdleCallback(D):clearTimeout(D)}},[n.state]),_e(()=>{if(ce){const v=setTimeout(()=>ue(""),3200);return()=>clearTimeout(v)}},[ce]);const Jt=v=>O[v]&&O[v].transactions&&O[v].settlements&&O[v].wallet,Tn=n.state==="ok"&&A&&Jt(g)&&Jt(b);_e(()=>{Tn&&oe(!0)},[Tn]),_e(()=>{if(ee)return;const v=setTimeout(()=>oe(!0),12e3);return()=>clearTimeout(v)},[ee]);const In=Tn&&Lt.every(Jt),te=Ke(()=>{if(!Tn)return null;const v=Object.values(O);return{transactions:v.flatMap(D=>D.transactions||[]),settlements:v.flatMap(D=>D.settlements||[]),wallet:v.flatMap(D=>D.wallet||[])}},[Tn,O]),Ge=Ke(()=>te&&A?BT({me:n.user.name,members:A,transactions:te.transactions}):[],[te,n,A]),Ft=Ke(()=>te?nd({name:n.user.name,month:b,today:f,members:A,transactions:te.transactions,settlements:te.settlements,walletItems:te.wallet,planLines:nr(b)}):null,[te,n,A,b,f,Ee,Ie]),rr=Ke(()=>te&&It&&In?OT({name:n.user.name,months:sd(g,fd),transactions:te.transactions,settlements:te.settlements,walletItems:te.wallet}):null,[te,It,In,n,g]),An=Ke(()=>te&&(!Ee||Ie[b])?LT({name:n.user.name,month:b,members:A,transactions:te.transactions,settlements:te.settlements,planLines:nr(b)}):null,[te,n,A,b,Ee,Ie]),sr=Ke(()=>te?xT({name:n.user.name,month:b,walletItems:te.wallet,transactions:te.transactions,settlements:te.settlements}):null,[te,n,b]),ds=Ke(()=>te?b===g?Ft:nd({name:n.user.name,month:g,today:f,members:A,transactions:te.transactions,settlements:te.settlements,walletItems:te.wallet,planLines:nr(g)}):null,[te,Ft,b,g,Ee,Ie]),Ut=Ke(()=>ae&&Ft?rd(ae,Ft,f):null,[ae,Ft,f]),Ai=!!Jt(ft(b,-1)),fs=Ke(()=>te?jT({name:n.user.name,month:b,today:f,transactions:te.transactions,walletItems:te.wallet,prevReady:Ai,bm:Ut}):null,[te,n,b,f,Ai,Ut]),ir=Ke(()=>te&&Dt?NT({walletItems:te.wallet,month:b,today:f}):null,[te,Dt,b,f]),yt=Ke(()=>ae&&ds?rd(ae,ds,f):null,[ae,ds,f]),ps=Ke(()=>We&&n.state==="ok"?kT({me:n.user.name,month:g,today:f,group:We.group,personal:We.personal,cards:Re&&Re.enabled?Re.cards:[]}):null,[We,n,g,f,Re]),Bt=(v,D)=>v.then(()=>zi({force:!0})).then(U=>(En(U),D&&ue(D),U)),kt=Te&&Te.kind==="detail"&&Re?Re.cards.find(v=>v.id===Te.id):null,Sn=Te&&Te.kind==="slip"&&Re?(Re.slips||[]).find(v=>v.id===Te.id):null,ms=jr("");_e(()=>{if(!(!Te||Te.kind!=="slip"||!Re||Sn)){if(ms.current===Te.id){He(null),ue("ไม่พบสลิปนี้ (อาจเลือกบัตรไปแล้ว)");return}ms.current=Te.id,zi({force:!0}).then(En).catch(v=>{He(null),ue(v.message)})}},[Te,Re]),_e(()=>{if(Te&&Te.kind==="detail"&&Re&&!kt&&(He(null),ue(Re.enabled?"ไม่พบบัตรนี้ (อาจถูกลบไปแล้ว)":"ผู้ดูแลยังไม่ได้เปิดเตือนบัตรเครดิตให้คุณ")),Te&&(Te.kind==="detail"||Te.kind==="slip")&&Re)try{history.replaceState(null,"",location.pathname+"#me")}catch{}},[Te,Re]);const or=Re&&Re.enabled?Re.cards:[],Or=Ke(()=>Object.fromEntries((G||[]).map(v=>[v.name,v.pictureUrl])),[G]),Zt=(v,D)=>v.then(U=>(gt(U),D&&ue(D),U)),gs=Ke(()=>te?FT({name:n.user.name,month:b,transactions:te.transactions,search:E}):null,[te,n,b,E]),$t=(v=b)=>{kl(v),ke(D=>{if(!D[v])return D;const U={...D};return delete U[v],U}),v===g?Oe(D=>D+1):$(D=>{const U={...D};return delete U[v],U})},ar=v=>{aT(v),$(D=>{const U={...D};return v.forEach(je=>{je!==g&&U[je]&&(U[je]={...U[je],wallet:void 0})}),U}),Oe(D=>D+1)},Rn=We&&(We.income||[]).find(v=>v.askRaise),cr=v=>{T({amount:v.amount,desc:v.desc,date:v.date,icon:v.icon,convertId:v.id,month:String(v.date).slice(0,7)}),_("bill")};_e(()=>{if(!s||!te)return;let v=!0;const D=te.wallet.find(U=>U.id===s.id);return(D?Promise.resolve(D):cT(s.id)).then(U=>{if(v){if(!U){ue("ไม่พบรายการนี้ (อาจถูกลบหรือเปลี่ยนเป็นบิลหารแล้ว)");return}s.kind==="split"&&U.type!=="income"?cr(U):s.kind==="choose"&&U.type!=="income"?d(U):(r("list"),c({...U}))}}).catch(U=>{v&&!U.expired&&ue(U.message)}).finally(()=>{if(v){i(null);try{history.replaceState(null,"",location.pathname+"#list")}catch{}}}),()=>{v=!1}},[s,!!te]);const kn=()=>{gc(),$({}),ke({}),x(null),Y(!1),Oe(v=>v+1)},en=v=>{Nw(v),wi(v)},_s=v=>tr(D=>({...D||{},hide:v}));if(n.state==="loading")return u("div",{class:"center",children:u(Rs,{label:"กำลังเข้าสู่ระบบ"})});if(n.state==="error")return u("div",{class:"center",children:[u(Rs,{}),u("p",{role:"alert",children:n.message}),u("button",{type:"button",class:"btn",onClick:()=>location.reload(),children:"ลองใหม่"})]});if(n.state==="link")return u(xe,{load:hd,name:"LinkPage",profile:n.profile,candidates:n.candidates,suggest:n.suggest,onDone:Vr,fallback:u("div",{class:"center",children:u(Rs,{})})});if(n.state==="onboard")return u(xe,{load:hd,name:"OnboardPage",user:n.user,onDone:Vr,fallback:u("div",{class:"center",children:u(Rs,{})})});if(!ee&&!W)return u("div",{class:"center",children:u(Rs,{label:"กำลังโหลดข้อมูล"})});const ga=v=>{location.hash=v,r(v),window.scrollTo(0,0)},tn=Ds(t),ys=tn!=="me";let nn;return ys&&W?nn=u(XT,{onRetry:kn}):tn==="home"?nn=Ft?u(mI,{model:Ft,series:rr,month:b,onMonth:k,onAddIncome:()=>_("income"),onIncome:()=>Yt(!0),profiles:G||[],today:f,nowMonth:g,since:m,onNeedYear:()=>j(!0),bm:Ut,onBudget:ae?()=>ht({kind:"budget"}):null,bills:ps,me:n.user.name,onBills:()=>it(!0),onCard:v=>He({kind:"detail",id:v}),insight:fs,onInsight:()=>bi(!0),ask:Rn?u(xe,{load:()=>N(()=>import("./income-DAk8d_9l.js"),[]),name:"RaiseAskCard",tpl:Rn,onRaise:()=>Zn(Rn),onAnswer:v=>zw(Rn.id,{answer:v}).then(D=>{ue(D.message),Oe(U=>U+1)}).catch(D=>ue(D.message))},Rn.id):null}):u(hr,{blocks:5}):tn==="list"?nn=gs&&sr?u(xe,{load:ld,name:"ListPage",fallback:u(hr,{blocks:3}),pictures:Object.fromEntries((G||[]).map(v=>[v.name,v.pictureUrl])),bills:gs,wallet:sr,month:b,today:f,search:E,onSearch:w,me:n.user.name,isAdmin:n.user.isAdmin,isSuper:xt,openFrom:g+"-01",privateMode:!!Ee,cards:or,version:Ye,openEdit:a,onSplit:cr,members:A||[],onChanged:v=>(Array.isArray(v)&&v.length?v:[b]).forEach(D=>$t(D)),onError:ue,onInfo:ue}):u(hr,{blocks:3}):tn==="clear"?nn=An&&G?u(xe,{load:cd,name:"ClearPage",fallback:u(hr,{blocks:2}),model:An,profiles:G,month:b,back:sr?{receivedSat:sr.receivedBackSat,paidSat:sr.paidBackSat}:null,onChanged:()=>$t(),isAdmin:n.user.isAdmin,privateMode:!!Ee,onError:ue,onInfo:ue}):u(hr,{blocks:2}):nn=G?u(xe,{load:ud,name:"MePage",fallback:u(hr,{blocks:2}),auth:n,profiles:G,onSaved:()=>S(null),onRefresh:kn,onMembers:()=>{Wh().then(S).catch(()=>S(null)),Oe(v=>v+1)},onToast:ue,transactions:te?te.transactions:[],onDataChanged:v=>$t(v),bm:yt,onBudget:()=>ht({kind:"budget"}),onGoalAdd:()=>ht({kind:"goal"}),onGoalMove:(v,D)=>ht({kind:"move",goal:v,dir:D}),onGoalEdit:v=>ht({kind:"goal",goal:v}),onGoalShared:v=>ht({kind:"shared",goal:v}),cards:Re,privacy:er,seeAll:Mr,onSeeAll:en,onPrivacy:_s,onCardSlip:v=>He({kind:"slip",id:v.id}),onCardAdd:()=>He({kind:"add"}),onCardOpen:v=>He({kind:"detail",id:v.id})}):u(hr,{blocks:2}),u(K,{children:[rt&&u("div",{class:"login-banner",role:"alert",children:[u("span",{children:["เซสชัน LINE หมดอายุ ยังดูข้อมูลที่จำไว้ได้ แต่ข้อมูลกระเป๋าและการบันทึกต้องเข้าสู่ระบบใหม่",$h()&&u("small",{class:"diag",children:$h()})]}),u("button",{type:"button",class:"btn sm",onClick:ww,children:"เข้าสู่ระบบใหม่"})]}),u(JT,{tab:tn,onTab:ga,userName:n.user.name,userPicture:n.user.pictureUrl,onAdd:()=>_("menu"),tools:ys&&u(WT,{month:b,onChange:k,min:m,max:g}),children:u(qT,{page:tn,children:nn})}),R&&u(xe,{load:ad,name:"AddSheet",initial:R==="income"?"income":R==="bill"?"bill":null,prefill:I,convertWallet:Hh,today:f,members:A||[],me:n.user.name,suggested:Ge,save:pm,saveBill:Gh,openFrom:Ii,cards:or,canScan:ma,readReceipt:oT,loadMonths:v=>zh(v,g),onClose:()=>{_(null),T(null)},onSaved:(v,D=[],U=[])=>{ue(v),D.forEach(je=>$t(je)),U.length?ar(U):Oe(je=>je+1)}}),l&&u(xe,{load:()=>N(()=>import("./editbill-CTgGE0d5.js"),__vite__mapDeps([8,3,1])),name:"ChooseSheet",item:l,members:A||[],me:n.user.name,suggested:Ge,today:f,saveBill:Gh,removeWallet:Hh,onClose:()=>d(null),onConfirmed:()=>$t(String(l.date).slice(0,7)),onDone:(v,D=[])=>{ue(v),D.forEach(U=>$t(U)),Oe(U=>U+1)},onMoreSplit:v=>{d(null),cr(v)}}),Te&&(Te.kind==="add"||Te.kind==="edit")&&u(xe,{load:Ua,name:"CardEditSheet",card:Te.card||null,slip:Te.slip||null,onClose:()=>He(null),onSave:v=>Bt(Zw(v),v.id?"แก้บัตรแล้ว":"เพิ่มบัตรแล้ว"),onDelete:v=>Bt(eT(v),"ลบบัตรแล้ว")}),Sn&&u(xe,{load:Ua,name:"CardSlipSheet",slip:Sn,cards:or,onClose:()=>He(null),onNew:()=>He({kind:"add",slip:Sn}),onPick:v=>Bt(nT(Sn.id,v).then(()=>He(v?{kind:"detail",id:v}:null)),v?"ลงยอดบัตรแล้ว":"ไม่นับเป็นการจ่ายบัตร")}),kt&&u(xe,{load:Ua,name:"CardDetailSheet",card:kt,onDiff:(v,D)=>Bt(D?rT(v):sT(v),D?"จดส่วนต่างแล้ว":"ไม่จดส่วนต่างรอบนี้").then(()=>{D&&$t(v.last.end.slice(0,7))}).catch(U=>ue(U.message)),onClose:()=>He(null),onEdit:v=>He({kind:"edit",card:v}),onPaid:(v,D,U)=>Bt(tT(v,D,U),D?"จ่ายแล้ว ไม่เตือนรอบนี้อีก":"ยกเลิก จ่ายแล้ว").catch(je=>ue(je.message))}),ir&&u(xe,{load:()=>N(()=>import("./income-DAk8d_9l.js"),[]),name:"IncomeSheet",inc:ir,suggestSat:b===g&&yt&&ae?yt.suggestSat:null,savingSat:yt?yt.saving.planSat:0,budgetSat:yt?yt.status.budgetSat:0,onUseBudget:v=>{const D=ae.budget&&Number(ae.budget.total)>0,U=ae.months&&ae.months[g]||ae.budget||{};Zt(qh(D?{scope:"month",month:g,total:v,cats:U.cats||{}}:{scope:"default",total:v,cats:U.cats||{}}),D?"ตั้งงบเดือนนี้แล้ว":"ตั้งงบแล้ว ใช้ทุกเดือน แก้ได้ที่ชิป งบ").catch(je=>ue(je.message))},onSaveGoal:ae?()=>{const v=yt&&yt.goals.find(D=>!D.shared&&!D.s.done);Yt(!1),ht(v?{kind:"move",goal:v,dir:"in"}:{kind:"goal"})}:null,onEdit:v=>Jn(v),onAdd:()=>{Yt(!1),_("income")},onClose:()=>Yt(!1)}),Xn&&u(xe,{load:()=>N(()=>import("./editbill-CTgGE0d5.js"),__vite__mapDeps([8,3,1])),name:"EditWalletSheet",item:Xn,onClose:()=>Jn(null),onSaved:()=>$t(String(Xn.date).slice(0,7)),onRaise:v=>{Jn(null),Zn(We&&(We.income||[]).find(D=>D.id===v.tplId)||{id:v.tplId,amount:v.amount})}}),Dr&&u(xe,{load:()=>N(()=>import("./income-DAk8d_9l.js"),[]),name:"RaiseSheet",tpl:Dr,nowMonth:g,onClose:()=>Zn(null),onSaved:(v,D)=>{ue(v),ar(D)}}),Ei&&fs&&u(xe,{load:_I,name:"InsightSheet",ins:fs,month:b,onMonth:k,since:m,nowMonth:g,onClose:()=>bi(!1)}),st&&We&&u(xe,{load:gI,name:"BillCalendarSheet",data:{...We,cards:Re&&Re.enabled?Re.cards:[]},pictures:Object.fromEntries((G||[]).map(v=>[v.name,v.pictureUrl])),me:n.user.name,today:f,onClose:()=>it(!1)}),Le&&Le.kind==="budget"&&u(xe,{load:Gi,name:"BudgetSheet",plan:ae,nowMonth:g,suggestSat:yt?yt.suggestSat:0,onClose:()=>ht(null),onSave:v=>Zt(qh(v),v.clear?"กลับไปใช้งบปกติแล้ว":"บันทึกงบแล้ว")}),Le&&Le.kind==="move"&&u(xe,{load:Gi,name:"GoalMoveSheet",goal:Le.goal,dir:Le.dir,month:g,onClose:()=>ht(null),onMove:(v,D,U)=>Zt((Le.goal.shared?Qw:Hw)(v,D,U),U==="out"?"ถอนออกจากเป้าแล้ว":"เก็บเข้าเป้าแล้ว")}),Le&&Le.kind==="goal"&&u(xe,{load:Gi,name:"GoalEditSheet",goal:Le.goal||null,nowMonth:g,members:A||[],me:n.user.name,pictures:Or,onClose:()=>ht(null),onSave:v=>Zt(v.shared?Kw(v):Ww(v),v.id?"แก้เป้าแล้ว":v.shared?"สร้างเป้าแล้ว เพื่อนจะเห็นในแท็บ ฉัน":"เพิ่มเป้าแล้ว"),onDelete:v=>Zt(Le.goal&&Le.goal.shared?Yw(v):Gw(v),"ลบเป้าแล้ว")}),Le&&Le.kind==="shared"&&u(xe,{load:Gi,name:"SharedGoalSheet",goal:Le.goal,month:g,me:n.user.name,pictures:Or,onClose:()=>ht(null),onEdit:v=>ht({kind:"goal",goal:v}),onLeave:v=>Zt(Xw(v),"ออกจากเป้าแล้ว")}),ce&&u("div",{class:"toast",role:"status",children:ce})]})}rg(u(vI,{}),document.getElementById("app"));export{rA as $,Cl as A,fA as B,lA as C,vA as D,NI as E,RI as F,Qt as G,gg as H,X as I,ZI as J,GT as K,xe as L,Hh as M,OI as N,eA as O,KT as P,lT as Q,jw as R,Rm as S,Ke as T,BI as U,PI as V,bA as W,cA as X,MI as Y,YI as Z,N as _,Eg as a,QI as a0,tA as a1,xI as a2,FI as a3,LI as a4,Eu as a5,TI as a6,ft as a7,Pd as a8,sA as a9,jr as aA,yA as aB,JI as aC,zI as aD,VI as aE,WI as aF,qI as aG,DI as aH,CI as aI,II as aJ,AI as aK,iA as aa,yc as ab,yT as ac,bc as ad,kT as ae,Pl as af,DT as ag,La as ah,PT as ai,WT as aj,$I as ak,mA as al,uA as am,jI as an,SI as ao,UI as ap,kI as aq,gA as ar,ri as as,oA as at,aA as au,wT as av,vc as aw,_m as ax,zw as ay,Q as az,ug as b,ne as c,ie as d,Em as e,K as f,_A as g,_e as h,ym as i,pA as j,RT as k,Am as l,nm as m,Sm as n,Ec as o,EA as p,KI as q,sd as r,GI as s,XI as t,u,Tm as v,HI as w,dA as x,hA as y,nA as z};
