function Ke(e,t){return`[Fia ${e}] ${t} See https://o-sofos.github.io/fia/#/errors#${e.toLowerCase()}`}var M=void 0;var tr=Symbol("fia.result");function qe(e){return{[tr]:!0,ok:!0,status:"ok",value:e}}function Re(e){return{[tr]:!0,ok:!1,status:"err",error:e}}function je(e){return typeof e==="object"&&e!==null&&tr in e}function rr(e,t){try{return qe(e())}catch(r){return Re(t!==void 0?t(r):r)}}var Ot=0,Rt=[],ur=[],fr=[],Fo=[],Ho=[],I=void 0,lr=0,Ve=0,Mt=[],or=!1,Le=void 0;function pr(e){let t=_;if(t!==void 0)if(t.owned===void 0)t.owned=[e];else t.owned.push(e)}function zo(){return{owned:void 0,parent:_,context:void 0}}var _=void 0;function be(e){pr(e)}function ft(){return _}function De(e){let t=zo();return tt(t,()=>_e(()=>e(()=>Se(t))))}function tt(e,t){let r=_;_=e;try{return t()}finally{_=r}}function Se(e){let t=e.owned;if(!t)return;e.owned=void 0;for(let r=t.length-1;r>=0;r--){let o=t[r];if(typeof o==="function")o();else o.dispose()}}var qo=Symbol("fia.catch");function Mn(e,t){for(;e!==void 0;e=e.parent){let r=e.context?.[qo];if(r!==void 0)return r(t),!0}return!1}function pt(e){cr++;try{return _e(e)}finally{cr--}}var cr=0;function _e(e){let t=I;I=void 0;try{return e()}finally{I=t}}function Pn(e){if(_!==void 0&&cr===0)M("W104",e)}function hr(e){let t={notify(){},deps:[],depVersions:[],depSlots:[],runStart:++Ot},r=I;I=t;try{e()}catch{}finally{I=r}let o=t.deps.length>0;return dt(t),o}function jo(e){let t=I;if(t!==void 0)Go(t,e)}function Go(e,t){if(t.trackedAt>e.runStart){if(t.tracker===e||e.deps.includes(t)){t.tracker=e;return}}let r=e.deps.length,o=t.subs.length;if(e.deps===fr)e.deps=[t],e.depVersions=[t.version],e.depSlots=[o];else e.deps.push(t),e.depVersions.push(t.version),e.depSlots.push(o);if(t.subs===Rt)t.subs=[e],t.subSlots=[r];else t.subs.push(e),t.subSlots.push(r);t.tracker=e,t.trackedAt=++Ot}function Pt(e){if(M!==void 0&&I!==void 0){if(!("owned"in I))M("W102",e);else if(I.deps.includes(e))M("W106",e)}e.version=++lr;let t=e.subs;for(let r=0;r<t.length;r++)t[r].notify();if(Ve===0)Lt()}function Lt(){if(or)return;or=!0;let e,t=!1;for(let r=0;r<Mt.length;r++)try{Mt[r].validate()}catch(o){if(!t)t=!0,e=o}if(Mt.length=0,or=!1,t)throw e}function Vo(e){let{deps:t,depVersions:r}=e;for(let o=0;o<t.length;o++){let i=t[o];if(i.refresh)i.refresh();if(i.version!==r[o])return!0}return!1}function dt(e){let t=e.deps;if(t.length===0)return;let r=e.depSlots;for(let o=0;o<t.length;o++){let i=t[o],n=r[o],{subs:a,subSlots:c}=i,f=a.pop(),b=c.pop();if(n<a.length)a[n]=f,c[n]=b,f.depSlots[b]=n;else if(n===0&&i.release!==void 0)i.release(i)}t.length=0,e.depVersions.length=0,r.length=0}function mr(e){Ve++;try{e()}finally{if(--Ve===0)Lt()}}function pe(e){let t=U(e);return()=>t.dispose()}var Xe=1,ir=2;class _o{deps=fr;depVersions=Fo;depSlots=Ho;runStart=0;owned=void 0;parent;context=void 0;#t=Xe;#o;constructor(e,t){this.#o=e,this.parent=t}notify(){if((this.#t&(Xe|ir))===Xe)this.#t|=ir,Mt.push(this)}validate(){if(this.#t&=~ir,(this.#t&Xe)!==0&&Vo(this))this.run()}run(){if(Le!==void 0)Le("run",this);Se(this),dt(this);let e=I,t=_;this.runStart=++Ot,I=this,_=this;try{this.#o()}catch(r){if(!Mn(this.parent,r))throw r}finally{I=e,_=t}}dispose(){if((this.#t&Xe)===0)return;this.#t&=~Xe,Se(this),dt(this)}}function U(e){if(M!==void 0&&_===void 0)M("W101",e);return An(e)}function An(e){let t=new _o(e,_);if(pr(t),Le!==void 0)Le("effect",t);return t.run(),t}var Uo=Symbol("signal"),br=Symbol("peek"),Yo=Object.create(Function.prototype,{value:{get(){return this()}},peek:{value(){return this(br)}},[Uo]:{value:!0}}),$n=Object.create(Yo,{value:{get(){return this()},set(e){this(e)}}});function Et(e,t=!1){let r={version:0,subs:Rt,subSlots:ur,tracker:void 0,trackedAt:0},o=e,i=function(n){if(arguments.length>0){if(n===br)return o;if(t)throw TypeError(Ln());if(!Object.is(o,n))o=n,Pt(r);return}if(jo(r),I===void 0&&M!==void 0&&!t)Pn(i);return o};return Object.setPrototypeOf(i,$n),i}var Ge=1,et=2,nr=4,Tt=8;class Jo{version=0;subs=Rt;subSlots=ur;tracker=void 0;trackedAt=0;deps=fr;depVersions=Fo;depSlots=Ho;runStart=0;#t;#o=void 0;#e=Ge;#r=void 0;constructor(e){this.#t=e}notify(){if((this.#e&Ge)!==0)return;this.#e|=Ge;let e=this.subs;for(let t=0;t<e.length;t++)e[t].notify()}refresh(){let e=this.#e;if((e&Ge)===0)return;if(this.#e=e&~Ge,(e&(et|nr))===et&&!Vo(this))return;if(this.#e&=~nr,Le!==void 0)Le("run",this);dt(this);let t=I,r=_;this.runStart=++Ot,I=this,_=void 0;let o;try{o=this.#t()}catch(i){this.#r=i,this.#e=(this.#e|et|Tt)&~Ge,this.version=++lr;return}finally{I=t,_=r}if((this.#e&(et|Tt))!==et||!Object.is(this.#o,o))this.#o=o,this.#e=(this.#e|et)&~Tt,this.#r=void 0,this.version=++lr}read(e){if(this.refresh(),!e)jo(this);if((this.#e&Tt)!==0)throw this.#r;return this.#o}dispose(){dt(this),this.#e|=Ge|nr}}function On(e){let t=new Jo(e);if(pr(t),Le!==void 0)Le("computed",t,t);t.refresh();let r=function(o){return t.read(o===br)};return Object.setPrototypeOf(r,Yo),r}var Zo=Symbol("mutable"),Rn=Symbol("shallow"),Ln=()=>Ke("E001","Cannot write a read-only signal. Create it with $(Mut(value)), or derive it with $(() => ...)."),Wo=(e,t,r)=>Ke(e,`Cannot ${t} the read-only store key "${String(r)}". Make it writable where the store is created: $(obj, "${String(r)}"), $(Mut(obj)) or Mut(value).`);function u(e){return{value:e,[Zo]:!0}}function Dn(e){return e!==null&&typeof e==="object"&&e[Rn]===!0}function V(e){return e!==null&&typeof e==="object"&&e[Zo]===!0}function In(e){return e!==null&&typeof e==="object"&&At in e}function Ie(e){return In(e)?e[At]:e}var dr=Symbol("reactive-proxy"),At=Symbol("raw"),ar=Symbol("iterate"),ct=Symbol("items");function Qo(e){if(I!==void 0&&$t(e))e[ct]}var Wn={push:!0,pop:!0,shift:!0,unshift:!0,splice:!0,sort:!0,reverse:!0,fill:!0,copyWithin:!0};function Nn(e){return function(...t){let r=I;I=void 0,Ve++;try{return e.apply(this,t)}finally{if(I=r,--Ve===0)Lt()}}}function No(e){if(e.length===1){Pt(e[0]);return}Ve++;try{for(let t=0;t<e.length;t++)Pt(e[t])}finally{if(--Ve===0)Lt()}}function $t(e){return e!==null&&typeof e==="object"&&dr in e}function sr(e,t){return typeof e==="boolean"?e:e.has(t)}var Bo=new WeakMap;class Ko{#t=void 0;#o=void 0;#e;#r;constructor(e,t){this.#e=e,this.#r=t}#i(e){let t=I;if(t===void 0)return;let r=this.#t??=new Map,o=r.get(e);if(o===void 0)o={version:0,subs:Rt,subSlots:ur,tracker:void 0,trackedAt:0},r.set(e,o);Go(t,o)}#n(e,t,r){let o=Bo.get(t);if(o!==void 0){let n=r?o.mutable:o.readonly;if(n!==void 0)return n}else o={},Bo.set(t,o);let i=ut(e,r);if(r)o.mutable=i;else o.readonly=i;return i}get(e,t,r){if(t===At||t==="$raw")return e;if(t===dr)return!0;if(t===ct){if(this.#e)this.#i(ct);return}let o=Reflect.get(e,t,r);if(this.#e&&typeof o==="function"&&Wn[t]===!0)return(this.#o??={})[t]??=Nn(o);if(this.#i(t),V(o)){let i=o.value;if(i!==null&&typeof i==="object")return this.#n(i,o,!0);return i}if(o!==null&&typeof o==="object"&&!$t(o)&&!je(o))return this.#n(o,o,sr(this.#r,t));return o}set(e,t,r,o){let i=sr(this.#r,t),n=Reflect.get(e,t,o);if(!i&&V(n)){if(n.value===null||typeof n.value!=="object")this.#a(t),i=!0}if(!i)throw TypeError(Wo("E002","write",t));let a=Ie(r),c=n!==void 0||Object.prototype.hasOwnProperty.call(e,t);if(c&&Object.is(n,a))return!0;let f=this.#e,b=f?e.length:0;Reflect.set(e,t,a,o);let v=this.#t;if(v===void 0)return!0;let k=v.get(t);if(c&&!f){if(k)Pt(k);return!0}let E=[];if(k)E.push(k);if(!c){let y=v.get(ar);if(y)E.push(y)}if(f){let y=v.get(ct);if(y)E.push(y);let C=e.length;if(t!=="length"&&C!==b){let O=v.get("length");if(O)E.push(O)}else if(t==="length"&&C<b)for(let O=C;O<b;O++){let R=v.get(String(O));if(R)E.push(R)}}if(E.length>0)No(E);return!0}#a(e){if(this.#r===!1)this.#r=new Set;if(this.#r instanceof Set)this.#r.add(e)}has(e,t){if(t===dr||t===At||t==="$raw")return!0;return this.#i(t),Reflect.has(e,t)}ownKeys(e){if(this.#i(ar),Array.isArray(e))this.#i("length");return Reflect.ownKeys(e)}deleteProperty(e,t){let r=sr(this.#r,t);if(!r){let a=Reflect.get(e,t);if(V(a)){if(a.value===null||typeof a.value!=="object")this.#a(t),r=!0}}if(!r)throw TypeError(Wo("E003","delete",t));let o=Reflect.has(e,t),i=Reflect.deleteProperty(e,t),n=this.#t;if(o&&i&&n!==void 0){let a=[],c=n.get(t);if(c)a.push(c);let f=n.get(ar);if(f)a.push(f);if(this.#e){let b=n.get(ct);if(b)a.push(b)}if(a.length>0)No(a)}return i}}function ut(e,t=!1){if(t===!1||t instanceof Set&&t.size===0){let i=!1;for(let n in e)if(V(e[n])){i=!0;break}if(Array.isArray(e)&&!i){for(let n=0;n<e.length;n++)if(V(e[n])){i=!0;break}}if(!i){if(Array.isArray(e))for(let n=0;n<e.length;n++){let a=e[n];if(a&&typeof a==="object"&&!V(a)&&!$t(a)&&!je(a))e[n]=ut(a,!1)}else for(let n in e){let a=e[n];if(a&&typeof a==="object"&&!V(a)&&!$t(a)&&!je(a))e[n]=ut(a,!1)}Object.freeze(e)}}return new Proxy(e,new Ko(Array.isArray(e),t))}function s(e,...t){if(typeof e==="function")return On(e);if(Dn(e))return Et(e.value,!1);if(e!==null&&typeof e==="object"&&!V(e)){if(je(e))return Et(e,!0);return ut(e,new Set(t))}if(V(e)){if(typeof e.value==="object"&&e.value!==null&&!je(e.value))return ut(e.value,!0);return Et(e.value,!1)}return Et(e,!0)}function W(e){return typeof e==="function"&&e[Uo]===!0}function ht(e,t=document){let r;try{r=t.querySelector(e)}catch(o){return Re({kind:"invalid-selector",selector:e,cause:o})}return r!==null?qe(r):Re({kind:"not-found",selector:e})}var he=0;var Y="http://www.w3.org/1999/xhtml",p;function gr(e){let t=p;return p=e,t}var mt=[];function ge(e){mt.push(e)}function xe(){mt.pop()}function A(){let e=mt[mt.length-1];if(e!==void 0)return e;if(M!==void 0)M("W103");return document.body}function bt(){return mt.length>0}function ei(e){let t=p!==void 0?p.region(e):null;if(t!==null)return t;let r=A(),o=document.createComment(e),i=document.createComment(`/${e}`);return r.appendChild(o),r.appendChild(i),{start:o,end:i,cursor:void 0}}function rt(e){let t=e.cursor;if(t===void 0)return;if(e.cursor=void 0,p!==void 0)p.leave(t,e.start);else Dt(e)}function Dt(e){if(e.cursor!==void 0){if(p!==void 0)return;e.cursor=void 0}let t=e.end.parentNode;if(!t)return;if(t.firstChild===e.start&&t.lastChild===e.end&&t.nodeType===1){if(e.start.nextSibling===e.end)return;t.textContent="",t.appendChild(e.start),t.appendChild(e.end);return}let r=e.start.nextSibling;while(r&&r!==e.end){let o=r.nextSibling;t.removeChild(r),r=o}}function Xo(e,t){let r=document.createDocumentFragment();if(t!==void 0&&t.cursor!==void 0)p?.enter(r,t.cursor);ge(r);try{return{frag:r,result:_e(e)}}finally{if(xe(),t!==void 0)rt(t)}}var xr=new Int32Array(0),yr=new Int32Array(0),vr=new Uint32Array(0),kr=!1;function Fn(e,t){let r=t+31>>>5,o=!kr,i,n,a;if(o){if(kr=!0,xr.length<t)xr=new Int32Array(t);if(yr.length<t)yr=new Int32Array(t);if(vr.length<r)vr=new Uint32Array(r);i=xr,n=yr,a=vr,a.fill(0,0,r)}else i=new Int32Array(t),n=new Int32Array(t),a=new Uint32Array(r);try{let c=0;for(let b=0;b<t;b++){let v=e[b];if(v<0)continue;let k=0,E=c;while(k<E){let y=k+E>>>1;if(e[i[y]]<v)k=y+1;else E=y}if(n[b]=k>0?i[k-1]:-1,i[k]=b,k===c)c++}let f=c>0?i[c-1]:-1;while(f>=0)a[f>>>5]|=1<<(f&31),f=n[f];return a}finally{if(o)kr=!1}}function Ce(e,t,r){let o=ei("Show");if(M!==void 0&&!hr(e))M("W107","Show");let i=r===void 0?void 0:t,n=r??t,a=typeof n==="function"?n:n.then,c=typeof n==="function"?void 0:n.else,f=(k)=>i?!!i(k):!!k,b,v=s(()=>{let k=e();return b=k,f(k)});U(()=>{let k=v.value;if(Dt(o),!k){if(c)o.end.parentNode?.insertBefore(Xo(c,o).frag,o.end);else rt(o);return}let E={last:b,retired:!1};be(()=>{E.retired=!0});let y=s(()=>{if(E.retired)return E.last;let C=e();if(f(C))E.last=C;return E.last});o.end.parentNode?.insertBefore(Xo(()=>a(y),o).frag,o.end)})}var wr=new WeakMap,Hn=0;function Sr(e,t,r){if(r)return r(e,t);if(typeof e==="object"&&e!==null){if(!wr.has(e))wr.set(e,Hn++);return`_o:${wr.get(e)}`}return`${typeof e}:${e}`}function Cr(e,t,r){let o=ei("Each"),i=[],n=new Map,a=0;be(()=>{for(let y of i)Se(y)});let c=(y)=>{console.warn(Ke("W001",`Each got the key "${String(y)}" twice, so the duplicate is rendered unkeyed. Return a unique id from the key function, or remove duplicates.`))},f=(y)=>{let C=y.first;if(C===null)return;let O=C.parentNode;if(O===null)return;let R=y.last;if(C===R){O.removeChild(C);return}let T=C;while(T!==null){let F=T===R?null:T.nextSibling;O.removeChild(T),T=F}},b=(y,C,O)=>{let R=y.first;if(R===null)return;let T=y.last;if(R===T){C.insertBefore(R,O);return}let F=R;while(F!==null){let L=F===T?null:F.nextSibling;C.insertBefore(F,O),F=L}},v=(y,C,O,R,T,F)=>{let L={owned:void 0,parent:F,context:void 0,key:R,item:y,raw:C,first:null,last:null,seenAt:a},oe=T.lastChild;tt(L,()=>_e(()=>t(y,O)));let se=oe===null?T.firstChild:oe.nextSibling;return L.first=se,L.last=se===null?null:T.lastChild,L},k=(y,C,O,R,T,F)=>{let L={owned:void 0,parent:T,context:void 0,key:R,item:y,raw:C,first:null,last:null,seenAt:a},oe=document.createDocumentFragment(),se=F?o.cursor:void 0;if(se!==void 0)p?.enter(oe,se);ge(oe);try{tt(L,()=>_e(()=>t(y,O)))}finally{xe()}let He=se!==void 0?se.first:null,we=oe.firstChild;if(L.first=He??we,we!==null)L.last=oe.lastChild;else if(He!==null)L.last=se!==void 0&&se.next!==null?se.next.previousSibling:o.end.previousSibling;let le=we!==null&&we===oe.lastChild?we:we!==null?oe:null;return{node:L,pending:le}};if(M!==void 0&&!hr(()=>(typeof e==="function"?e():e).length))M("W107","Each");U(()=>{let y=typeof e==="function"&&!Array.isArray(e)?e():e;Qo(y),_e(()=>E(y))});function E(y){let C=++a,O=ft(),R=Ie(y),T=R!==y,F=R.length,L=i.length,oe=(d,m,x)=>r?r(m,x):Sr(d,x,void 0),se=(d,m)=>T&&(r!==void 0||V(d))?y[m]:d,He=(d,m,x)=>{if(T&&V(m)){let w=y[x];return Sr(w,x,r)===d.key&&(!r||d.item===w)}if(r)return d.raw===m&&Sr(d.item,x,r)===d.key;if(typeof m==="object"&&m!==null)return d.raw===m;return`${typeof m}:${String(m)}`===d.key},we=(d,m,x)=>{let w=Array(m),D=document.createDocumentFragment();ge(D);try{for(let K=0;K<m;K++){let X=d+K,Oe=Ie(R[X]),er=T?y[X]:Oe,Qe=oe(T&&V(Oe)?er:Oe,er,X),Do=n.get(Qe);if(Do!==void 0&&Do.seenAt===C)c(Qe),Qe=Symbol();let Io=v(er,Oe,X,Qe,D,O);if(w[K]=Io,typeof Qe!=="symbol")n.set(Qe,Io)}}finally{xe()}let P=o.end.parentNode;if(P!==null)P.insertBefore(D,x);return w};if(F===0){if(rt(o),L>0){for(let d=0;d<L;d++)Se(i[d]);Dt(o),i=[],n.clear()}return}if(L===0){if(o.cursor!==void 0){let d=Array(F),m=Array(F);for(let w=0;w<F;w++){let D=Ie(R[w]),P=T?y[w]:D,K=oe(T&&V(D)?P:D,P,w),X=n.get(K);if(X!==void 0&&X.seenAt===C)c(K),K=Symbol();let Oe=k(P,D,w,K,O,!0);if(d[w]=Oe.node,m[w]=Oe.pending,typeof K!=="symbol")n.set(K,Oe.node)}rt(o);let x=o.end.parentNode;if(x!==null){let w=o.end;for(let D=0;D<F;D++){let P=m[D];if(P!==null)x.insertBefore(P,w)}}i=d}else rt(o),i=we(0,F,o.end);return}rt(o);let le=o.end.parentNode,H=0,ie=0,j=L-1,ce=F-1;while(H<=j&&ie<=ce){let d=i[H],m=Ie(R[ie]);if(He(d,m,ie)){d.seenAt=C,H++,ie++;continue}let x=i[j],w=Ie(R[ce]);if(He(x,w,ce)){x.seenAt=C,j--,ce--;continue}if(H<j&&ie<ce&&le!==null&&d.first!==null&&d.last!==null&&x.first!==null&&x.last!==null&&He(d,w,ce)&&He(x,m,ie)){if(d.last.nextSibling===x.first)b(x,le,d.first);else{let P=x.last.nextSibling;b(x,le,d.first),b(d,le,P)}i[H]=x,i[j]=d,d.seenAt=C,x.seenAt=C,H++,ie++,j--,ce--;continue}break}if(H>j&&ie>ce)return;if(ie>ce){for(let d=H;d<=j;d++){let m=i[d];if(Se(m),f(m),n.get(m.key)===m)n.delete(m.key)}i.splice(H,j-H+1);return}if(H>j){let d=H<L?i[H].first??o.end:o.end;i.splice(H,0,...we(ie,ce-ie+1,d));return}let Ro=j-H+1,fe=ce-ie+1,$e=Array(fe),ze=Array(fe),St=new Int32Array(fe),Xt=0,Lo=new Map;for(let d=0;d<Ro;d++)Lo.set(i[H+d],d);for(let d=0;d<fe;d++){let m=ie+d,x=Ie(R[m]),w=se(x,m),D=oe(T&&V(x)?w:x,w,m),P=n.get(D);if(P!==void 0&&P.seenAt===C){c(D);let X=k(T?y[m]:x,x,m,Symbol(),O,!1);$e[d]=X.node,ze[d]=X.pending,St[d]=-1;continue}let K=P!==void 0?Lo.get(P):void 0;if(P!==void 0&&K!==void 0&&(!r||P.raw===x))P.seenAt=C,$e[d]=P,ze[d]=null,St[d]=K,Xt++;else{let X=k(T?y[m]:x,x,m,D,O,!1);$e[d]=X.node,ze[d]=X.pending,St[d]=-1,n.set(D,X.node)}}if(Xt===0&&H===0&&j===L-1){for(let d=0;d<L;d++)Se(i[d]);if(Dt(o),n.clear(),le!==null){let d=document.createDocumentFragment();for(let m=0;m<fe;m++){let x=ze[m];if(x!==null)d.appendChild(x)}le.insertBefore(d,o.end)}for(let d=0;d<fe;d++){let m=$e[d];if(typeof m.key!=="symbol")n.set(m.key,m)}i=$e;return}for(let d=0;d<Ro;d++){let m=i[H+d];if(m.seenAt===C)continue;if(Se(m),f(m),n.get(m.key)===m)n.delete(m.key)}for(let d=0;d<fe;d++){let m=$e[d];if(ze[d]!==null&&typeof m.key!=="symbol")n.set(m.key,m)}if(le!==null){let d=j+1<L?i[j+1].first??o.end:o.end;if(Xt===0){let m=document.createDocumentFragment();for(let x=0;x<fe;x++){let w=ze[x];if(w!==null)m.appendChild(w)}le.insertBefore(m,d)}else{let m=Fn(St,fe),x=d;for(let w=fe-1;w>=0;w--){let D=$e[w],P=ze[w];if(P!==null)le.insertBefore(P,x);else if((m[w>>>5]&1<<(w&31))===0)b(D,le,x);if(D.first!==null)x=D.first}}}let Ct=Array(F);for(let d=0;d<H;d++)Ct[d]=i[d];for(let d=0;d<fe;d++)Ct[H+d]=$e[d];for(let d=j+1;d<L;d++)Ct[ce+1+(d-(j+1))]=i[d];i=Ct}}var zn=new Set(["click","dblclick","input","change","keydown","keyup","keypress","mousedown","mouseup","mouseover","mouseout","mousemove","touchstart","touchend","touchmove","focusin","focusout","submit"]),ri=Symbol("fia.click"),Er=Symbol("fia.handlers"),ti=new Set;function qn(e){let t=e.type,r=t==="click",o=e.composedPath(),i=!1;try{for(let n=0;n<o.length;n++){let a=o[n];if(!(a instanceof Element))continue;let c=a,f=r?c[ri]:c[Er]?.[t];if(!f)continue;if(Object.defineProperty(e,"currentTarget",{configurable:!0,value:a}),i=!0,f(e),e.cancelBubble)break}}finally{if(i)delete e.currentTarget}}function It(e,t,r){if(he)return;if(zn.has(t)){if(!ti.has(t))document.addEventListener(t,qn,{capture:!1,passive:!1}),ti.add(t);let o=e;if(t==="click")o[ri]=r;else{let i=o[Er];if(!i)i={},o[Er]=i;i[t]=r}}else e.addEventListener(t,r)}function jn(e,t){if(he)return;let r=ft(),o=!1;if(r)be(()=>o=!0);let i=()=>{if(o)return;o=!0;let n=()=>{for(let a of t){let c=a();if(typeof c==="function")be(c)}};if(r)tt(r,()=>pt(n));else pt(n)};queueMicrotask(()=>{if(o)return;if(e.isConnected)i();else requestAnimationFrame(i)})}var We=void 0,Gn=(e)=>{if(We===null)We=[e];else if(We!==void 0)We.push(e)};function ne(e,t,r=e){let o=We;We=null,ge(r);let i;try{t(e,Gn),i=We}finally{We=o,xe()}if(i!==null)jn(e,i)}function J(e){return(t,r)=>{let o=p!==void 0?p.claim(e,Y):null,i=o??document.createElement(e),n,a;if(t===void 0);else if(Z(t))a=t;else if(z(t)){if(n=t,r!==void 0)a=r}if(n)N(i,n);if(a)ne(i,a);if(o===null)A().appendChild(i);else p?.close(i);return i}}function B(e){return(t,r,o)=>{let i=p!==void 0?p.claim(e,Y):null,n=i??document.createElement(e),a,c,f;if(t===void 0);else if(Ee(t)){if(a=t,r===void 0);else if(Z(r))f=r;else if(z(r)){if(c=r,o!==void 0)f=o}}else if(Z(t))f=t;else if(z(t)){if(c=t,r!==void 0&&Z(r))f=r}if(a!==void 0)me(n,a);if(c)N(n,c);if(f)ne(n,f);if(i===null)A().appendChild(n);else p?.close(n);return n}}function Wt(e){return(t,r,o)=>{let i=p!==void 0?p.claim(e,Y):null,n=i??document.createElement(e),a,c,f,b;if(t===void 0);else if(Ee(t)){a=t;let v=o;if(typeof r==="function")v=r;else if(z(r))f=r;if(v!==void 0)if(oi(v)){if(M!==void 0)M("W105");b=v}else c=v}else if(Z(t))b=t;else if(z(t)){if(f=t,r!==void 0&&Z(r))b=r}if(a!==void 0)me(n,a);if(f)N(n,f);if(c)It(n,"click",c);if(b)ne(n,b);if(i===null)A().appendChild(n);else p?.close(n);return n}}function Nt(e){return(t)=>{let r=p!==void 0?p.claim(e,Y):null,o=r??document.createElement(e);if(t)N(o,t);if(r===null)A().appendChild(o);else p?.close(o);return o}}function ii(){let e=J("select");return(t,r)=>{if(t===void 0||!z(t))return e(t,r);let{value:o,...i}=t;if(o===null||o===void 0)return e(t,r);return e(i,(n,a)=>{let c=p!==void 0&&p.keep(n,"value");if(r!==void 0)r(n,a);Vn(n,o,c)})}}function Vn(e,t,r){let o="",i,n=()=>{if(i!==void 0&&e.contains(i))o=i.value;if(e.value=o,he)for(let f of Array.from(e.options))f.toggleAttribute("selected",f.selected)},a=(f)=>{o=r?e.value:String(f??""),r=!1,i=void 0,n()};if(W(t))U(()=>a(t.value));else a(t);if(e.multiple)return;e.addEventListener("change",()=>{o=e.value,i=e.options[e.selectedIndex]});let c=e.ownerDocument.defaultView?.MutationObserver;if(c!==void 0)new c(n).observe(e,{childList:!0,subtree:!0,characterData:!0,attributeFilter:["value"]})}function ni(){return(e,t,r)=>{let o=p!==void 0?p.claim("a",Y):null,i=o??document.createElement("a"),n,a,c,f;if(e===void 0);else if(typeof e==="string"){if(n=e,t===void 0);else if(Ee(t)){if(a=t,r!==void 0)c=r}else if(z(t))c=t}else if(Z(e))f=e;else if(z(e)){if(c=e,t!==void 0&&Z(t))f=t}if(n!==void 0){if(o!==null)p?.attr(i,"href");i.href=n}if(a!==void 0)me(i,a);if(c)N(i,c);if(f)ne(i,f);if(o===null)A().appendChild(i);else p?.close(i);return i}}var G=new WeakMap,ot=[],Ue=new WeakMap;function gt(e,t){return{next:e===null||t===null?null:e,last:t,first:null,dead:!1}}function Tr(){return bt()?G.get(A()):void 0}function xt(e,t){e.next=t===e.last?null:t.nextSibling}var ci=(e)=>e.nodeType===3&&e.data.trim()==="",Mr=(e,t)=>e.nodeType===8&&e.data===t;function ai(e){let t=e.next;while(t!==null)if(Mr(t,"Portal")){let r=0;for(;;){let o=t;if(Mr(o,"Portal"))r++;else if(Mr(o,"/Portal"))r--;if(xt(e,o),o.parentNode?.removeChild(o),t=e.next,r===0||t===null)break}}else if(ci(t))xt(e,t),t.parentNode?.removeChild(t),t=e.next;else break;return t}function di(e){let t=e.next,r=null,o=0;while(t!==null){let i=t===e.last?null:t.nextSibling;if(t.nodeType===8){let n=t.data;if(n==="Portal")o++;else if(n==="/Portal"&&o>0)o--;else if(o===0&&r===null)r=t}else if(t.nodeType===1&&t.localName==="script"){t=i;continue}else if(o===0&&r===null&&!ci(t))r=t;t.parentNode?.removeChild(t),t=i}return e.next=null,r}function Pr(e,t){if(M!==void 0)M("W108",t);di(e),e.dead=!0}function si(e,t){if(e.dead||e.next===null)return;if(di(e)!==null&&M!==void 0)M("W108",t)}var li={claim(e,t){let r=Tr();if(r===void 0||r.dead)return null;let o=ai(r);if(o!==null&&o.nodeType===1&&o.localName===e&&o.namespaceURI===t){if(xt(r,o),r.first===null)r.first=o;if(e==="template"){let n=o.content,a=gt(n.firstChild,n.lastChild);G.set(o,a),G.set(n,a)}else G.set(o,e==="textarea"?gt(null,null):gt(o.firstChild,o.lastChild));let i=o;if(t===Y&&i.attributes.length>0){let n=new Map;for(let a of Array.from(i.attributes))n.set(a.name,a.value);Ue.set(i,n)}return i}return Pr(r,o),null},close(e){let t=G.get(e);if(t===void 0)return;if(G.delete(e),e.localName==="template")G.delete(e.content);let r=Ue.get(e);if(r!==void 0){Ue.delete(e);for(let[o,i]of r)if(e.getAttribute(o)===(i??""))e.removeAttribute(o)}if(t.next!==null&&t.next.parentNode!==e)t.next=null;si(t,e)},attr(e,t){let r=Ue.get(e);if(r===void 0||typeof r.get(t)!=="string")return;if(t==="style")e.setAttribute(t,""),r.set(t,null);else r.delete(t)},text(e,t){let r=G.get(e);if(r===void 0||r.dead)return!1;if(e.localName==="textarea")return e.textContent===t;if(t==="")return!0;let o=r.next;if(o!==null&&o.nodeType===3&&o.data===t)return xt(r,o),!0;return Pr(r,e),!1},keep(e,t){if(!G.has(e))return!1;if(e.localName==="select"){let{options:o,selectedIndex:i}=e,n=o[i];if(n===void 0||n.hasAttribute("selected")||e.querySelector("option[selected]")===null)return!1;return ot.push([e,"input"],[e,"change"]),!0}let r=e;if(t==="value"?"defaultValue"in r&&r.value!==r.defaultValue:r.checked!==r.defaultChecked)return ot.push([e,t==="value"?"input":"change"]),!0;return!1},region(e){let t=Tr();if(t===void 0||t.dead)return null;let r=ai(t);if(r!==null&&r.nodeType===8&&r.data===e&&r!==t.last){let o=`/${e}`,i=0,n=r.nextSibling;while(n!==null){if(n.nodeType===8){let a=n.data;if(a===e)i++;else if(a===o&&i--===0)break}if(n===t.last){n=null;break}n=n.nextSibling}if(n!==null){let a=n;if(xt(t,a),t.first===null)t.first=r;let c=r.nextSibling===a?null:r.nextSibling;return{start:r,end:a,cursor:gt(c,c===null?null:a.previousSibling)}}}return Pr(t,r),null},enter(e,t){t.first=null,G.set(e,t)},share(e,t){let r=t===void 0?Tr():G.get(t);if(r!==void 0)G.set(e,r)},leave(e,t){si(e,t)}};function Ar(e,t){let r=G,o=ot,i=Ue;G=new WeakMap,ot=[],Ue=new WeakMap,G.set(e,gt(e.firstChild,e.lastChild));let n=gr(li),a=ot,c;try{c=t(),li.close(e)}finally{gr(n),G=r,ot=o,Ue=i}for(let[f,b]of a)f.dispatchEvent(new Event(b,{bubbles:!0}));return c}var _n="data-fia-head",ui="data-fia-hydrate",fi,pi,hi=[],$r;function mi(e){switch(e.localName){case"title":case"base":return e.localName;case"meta":{if(e.hasAttribute("charset"))return"meta charset";let t=e.getAttribute("media"),r=t!==null?` media=${t.toLowerCase()}`:"";for(let o of["name","property","http-equiv","itemprop"]){let i=e.getAttribute(o);if(i!==null)return`meta ${o}=${i.toLowerCase()}${r}`}return}case"link":{let t=e.getAttribute("rel");if(t===null)return;let r=t.toLowerCase();if(r==="canonical")return"link canonical";return`link ${r} ${e.getAttribute("href")??""} ${e.getAttribute("sizes")??""}`}default:return}}function Un(e,t){if(e===void 0)return{props:void 0,children:void 0};if(Z(e))return{props:void 0,children:e};if(z(e))return{props:e,children:t};return{props:void 0,children:void 0}}function Yn(e,t){fi?.();let r=document.documentElement;return fi=De((o)=>{if(e)N(r,e);if(t)ne(r,t);return o}),r}function Jn(e,t){$r?.();let r=document.body,o=()=>De((i)=>{if(e)N(r,e);if(t)ne(r,t);return i});if(r.hasAttribute(ui))r.removeAttribute(ui),$r=Ar(r,o);else r.replaceChildren(),$r=o();return r}function Zn(e,t){pi?.();for(let a of hi)a.parentNode?.removeChild(a);let r=document.head;for(let a of Array.from(r.querySelectorAll(`[${_n}]`)))a.remove();let o=new Set(Array.from(r.childNodes));pi=De((a)=>{if(e)N(r,e);if(t)ne(r,t);return a});let i=Array.from(r.childNodes).filter((a)=>!o.has(a)),n=new Set;for(let a of i){if(!(a instanceof Element))continue;let c=mi(a);if(c!==void 0)n.add(c)}if(n.size>0)for(let a of o){if(!(a instanceof Element))continue;let c=mi(a);if(c!==void 0&&n.has(c))a.remove()}return hi=i,r}function Qn(e){if(!bt())return!0;return e!=="html"&&A()===document.documentElement}function Or(e,t){let r=J(e);return(o,i)=>{if(!Qn(e))return r(o,i);let{props:n,children:a}=Un(o,i);return t(n,a)}}function bi(){return Or("html",Yn)}function gi(){return Or("body",Jn)}function xi(){return Or("head",Zn)}function yi(e){let t="";for(let r in e){let o=e[r];if(typeof o!=="object"||o===null)continue;let i="",n="";for(let a in o){let c=o[a];if(c===null||c===void 0)continue;if(typeof c==="object"&&!Rr(c))n+=yi({[a]:c});else i+=`${Lr(a)}:${Bt(a,c)};`}t+=`${r}{${i}${n}}`}return t}function Kn(e){return JSON.stringify(e).replace(/</g,"\\u003c")}function Xn(e){for(let t in e){let r=e[t];if(r!==null&&typeof r==="object"&&!Array.isArray(r)&&!W(r))return!0}return!1}function vi(e,t){let r=p!==void 0?p.claim(e,Y):null,o=r??document.createElement(e);if(t(o,r!==null),r===null)A().appendChild(o);else p?.close(o);return o}function ki(){return(e,t)=>vi("style",(r)=>{if(e===void 0)return;if(Ee(e)){if(me(r,e),t)N(r,t)}else if(typeof e==="object"&&e!==null&&!Array.isArray(e))if(Xn(e)){if(me(r,yi(e)),t)N(r,t)}else N(r,e)})}function wi(){return(e,t)=>vi("script",(r)=>{if(Ee(e)){if(me(r,e),t&&z(t))N(r,t)}else if(z(e)){if(N(r,e),t!==void 0)me(r,Kn(t))}})}function Ee(e){return typeof e==="string"||typeof e==="number"||W(e)}function oi(e){return typeof e==="function"&&!W(e)&&e.length>=2}var ea={className:"class",htmlFor:"for",httpEquiv:"http-equiv",acceptCharset:"accept-charset",accessKey:"accesskey",autoCapitalize:"autocapitalize",autoComplete:"autocomplete",autoFocus:"autofocus",autoPlay:"autoplay",colSpan:"colspan",contentEditable:"contenteditable",crossOrigin:"crossorigin",dateTime:"datetime",defaultChecked:"checked",defaultValue:"value",encType:"enctype",enterKeyHint:"enterkeyhint",fetchPriority:"fetchpriority",formAction:"formaction",formEnctype:"formenctype",formMethod:"formmethod",formNoValidate:"formnovalidate",formTarget:"formtarget",hrefLang:"hreflang",imageSizes:"imagesizes",imageSrcset:"imagesrcset",inputMode:"inputmode",isMap:"ismap",maxLength:"maxlength",minLength:"minlength",noModule:"nomodule",noValidate:"novalidate",playsInline:"playsinline",readOnly:"readonly",referrerPolicy:"referrerpolicy",rowSpan:"rowspan",srcDoc:"srcdoc",srcLang:"srclang",srcSet:"srcset",tabIndex:"tabindex",useMap:"usemap",itemScope:"itemscope",itemType:"itemtype",itemId:"itemid",itemProp:"itemprop",itemRef:"itemref",popoverTarget:"popovertarget",popoverTargetAction:"popovertargetaction",shadowRootMode:"shadowrootmode",shadowRootDelegatesFocus:"shadowrootdelegatesfocus",shadowRootClonable:"shadowrootclonable",shadowRootCustomElementRegistry:"shadowrootcustomelementregistry",shadowRootSerializable:"shadowrootserializable",controlsList:"controlslist",disablePictureInPicture:"disablepictureinpicture",disableRemotePlayback:"disableremoteplayback",allowFullscreen:"allowfullscreen",attributionSrc:"attributionsrc",elementTiming:"elementtiming"},ta={value:!0,checked:!0,selected:!0,muted:!0,currentTime:!0,volume:!0,indeterminate:!0,defaultValue:!0,defaultChecked:!0,textContent:!0,innerText:!0};function ra(e){return ta[e]===!0}function oa(e,t,r){switch(t){case"value":if("value"in e){let o=String(r??"");if(he&&"defaultValue"in e)e.defaultValue=o;if(p!==void 0&&p.keep(e,"value"))break;e.value=o}break;case"checked":if("checked"in e){if(he)e.defaultChecked=Boolean(r);if(p!==void 0&&p.keep(e,"checked"))break;e.checked=Boolean(r)}break;case"selected":if("selected"in e){if(he)e.toggleAttribute("selected",Boolean(r));e.selected=Boolean(r)}break;case"muted":if("muted"in e)e.muted=Boolean(r);break;case"currentTime":if("currentTime"in e)e.currentTime=Number(r??0);break;case"volume":if("volume"in e)e.volume=Number(r??1);break;case"indeterminate":if("indeterminate"in e)e.indeterminate=Boolean(r);break;case"defaultValue":if("defaultValue"in e)e.defaultValue=String(r??"");break;case"defaultChecked":if("defaultChecked"in e)e.defaultChecked=Boolean(r);break;case"textContent":Ft(e,String(r??""));break;case"innerText":{let o=String(r??"");if(p===void 0||!p.text(e,o))e.innerText=o;break}}}var ia=new Set(["draggable","spellcheck"]);function Si(e){let t=ea[e];if(t!==void 0)return t;if(e.length>4&&e.startsWith("aria")){let r=e.charCodeAt(4);if(r>=65&&r<=90)return"aria-"+e.slice(4).toLowerCase()}return e}function Dr(e,t,r){if(p!==void 0)p.attr(e,t==="className"||t==="classList"?"class":Si(t));if(t==="class"||t==="className"||t==="classList")Ei(e,r);else if(t==="style")sa(e,r);else if(ra(t))oa(e,t,r);else{let o=Si(t);if(r===null||r===void 0)e.removeAttribute(o);else if(typeof r==="boolean")if(ia.has(o)||o.startsWith("aria-"))e.setAttribute(o,String(r));else if(r)e.setAttribute(o,"");else e.removeAttribute(o);else e.setAttribute(o,String(r))}}function N(e,t){for(let r in t){let o=t[r];if(o===null||o===void 0)continue;if(typeof o!=="function")Dr(e,r,o);else if(r.length>2&&r.charCodeAt(0)===111&&r.charCodeAt(1)===110){let i=r.slice(2).toLowerCase();It(e,i,o)}else if(W(o))if(r==="textContent")U(()=>Ft(e,String(o.value??"")));else if(r==="class"||r==="className")na(e,o);else U(()=>Dr(e,r,o.value));else Dr(e,r,o)}}function na(e,t){let r="",o=!0;U(()=>{let i=t.value;if(o&&p!==void 0)o=!1,p.attr(e,"class"),r=e.className;if(i===null||i===void 0||i===!1){if(r!==""||e.hasAttribute("class"))r="",e.removeAttribute("class");return}if(typeof i==="object"){Ei(e,i),r=e.className;return}let n=i?String(i):"";if(n!==r)if(r=n,n==="")e.removeAttribute("class");else e.className=n})}function Ei(e,t){if(t===null||t===void 0||t===!1)e.removeAttribute("class");else if(typeof t==="string"){if(t!==""||e.hasAttribute("class"))e.className=t}else if(Array.isArray(t))e.className=t.filter(Boolean).join(" ");else if(typeof t==="object"&&t!==null){let r=!1;for(let i in t)if(W(t[i])){r=!0;break}let o=()=>{let i=[];for(let n in t){let a=t[n];if(W(a)?a.value:a)i.push(n)}e.className=i.join(" ")};if(r)U(o);else o()}}function Rr(e){return typeof e==="object"&&e!==null&&"type"in e&&typeof e.type==="string"}function Ir(e){switch(e.type){case"rgb":return e.a!==void 0?`rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})`:`rgb(${e.r}, ${e.g}, ${e.b})`;case"hsl":return e.a!==void 0?`hsla(${e.h}, ${e.s}%, ${e.l}%, ${e.a})`:`hsl(${e.h}, ${e.s}%, ${e.l}%)`;case"hwb":return e.a!==void 0?`hwb(${e.h} ${e.w}% ${e.b}% / ${e.a})`:`hwb(${e.h} ${e.w}% ${e.b}%)`;case"oklch":return e.a!==void 0?`oklch(${e.l}% ${e.c} ${e.h} / ${e.a})`:`oklch(${e.l}% ${e.c} ${e.h})`;case"lab":return e.alpha!==void 0?`lab(${e.l}% ${e.a} ${e.b} / ${e.alpha})`:`lab(${e.l}% ${e.a} ${e.b})`;case"lch":return e.alpha!==void 0?`lch(${e.l}% ${e.c} ${e.h} / ${e.alpha})`:`lch(${e.l}% ${e.c} ${e.h})`;case"oklab":return e.alpha!==void 0?`oklab(${e.l}% ${e.a} ${e.b} / ${e.alpha})`:`oklab(${e.l}% ${e.a} ${e.b})`;case"hex":return e.value;case"color":{let t=e.components.join(" ");return e.alpha!==void 0?`color(${e.space} ${t} / ${e.alpha})`:`color(${e.space} ${t})`}case"color-mix":{let t=typeof e.color1==="object"?Ir(e.color1):e.color1,r=typeof e.color2==="object"?Ir(e.color2):e.color2,o=e.percentage1!==void 0?`${e.percentage1}%`:"",i=e.percentage2!==void 0?`${e.percentage2}%`:"";return`color-mix(${e.method}, ${t} ${o}, ${r} ${i})`}}}var aa=new Set(["animationIterationCount","aspectRatio","borderImageOutset","borderImageSlice","borderImageWidth","columnCount","flex","flexGrow","flexShrink","fontSizeAdjust","fontWeight","gridArea","gridColumn","gridColumnEnd","gridColumnStart","gridRow","gridRowEnd","gridRowStart","lineClamp","lineHeight","opacity","order","orphans","scale","tabSize","webkitLineClamp","widows","zIndex","zoom","fillOpacity","floodOpacity","stopOpacity","strokeDasharray","strokeDashoffset","strokeMiterlimit","strokeOpacity"]);function Lr(e){if(e.startsWith("--"))return e;let t=e.replace(/([A-Z])/g,"-$1").toLowerCase();return/^(webkit|moz|ms|o)[A-Z]/.test(e)?`-${t}`:t}function Bt(e,t){if(t===null||t===void 0)return"";if(typeof t==="number")return aa.has(e)||e.startsWith("--")?String(t):`${t}px`;if(Rr(t))return Ir(t);return String(t)}function Ci(e,t,r){if(t.startsWith("--")){e.setProperty(t,r);return}if(/^(webkit|moz|ms|o)[A-Z]/.test(t)){e.setProperty(Lr(t),r);return}try{e[t]=r}catch{e.setProperty(t,r)}}function sa(e,t){if(typeof t==="string")e.setAttribute("style",t);else if(typeof t==="object"&&t!==null){let r=!1;for(let o in t)if(W(t[o])){r=!0;break}if(r)U(()=>{for(let o in t){let i=t[o],n=W(i)?i.value:i;Ci(e.style,o,Bt(o,n))}});else for(let o in t){let i=t[o];Ci(e.style,o,Bt(o,i))}}}function Ft(e,t){if(p!==void 0&&p.text(e,t))return;let r=e.firstChild;if(r!==null&&r===e.lastChild&&r.nodeType===3)r.nodeValue=t;else e.textContent=t}function me(e,t){if(W(t))U(()=>Ft(e,String(t.value)));else Ft(e,String(t))}function z(e){return typeof e==="object"&&e!==null&&!W(e)&&!Array.isArray(e)}function Z(e){return typeof e==="function"&&!W(e)}var de=ni();var Q=Wt("button"),Ti=Wt("summary"),Mi=Wt("option");var it=B("h1"),Te=B("h2"),Ht=B("h3"),Pi=B("h4");var h=B("p"),l=B("div"),Ai=B("article"),yt=B("section");var $i=B("header");var nt=B("main");var Oi=B("pre");var S=B("span");var Ye=B("code");var ye=B("label"),Ri=B("legend");var zt=B("td"),Wr=B("th"),at=B("li");var Li=B("title"),Ne=Nt("input");var Di=Nt("meta"),Ii=Nt("link");var st=J("ul");var Wi=J("table"),Ni=J("tbody"),Bi=J("thead");var Nr=J("tr");var qt=J("form"),Fi=J("fieldset"),Hi=J("details"),zi=J("dialog"),jt=J("nav");var qi=ii();var ji=gi(),Gi=xi(),Vi=bi();var _i=wi(),Ui=ki(),Yi=B("textarea");var Gt="http://www.w3.org/2000/svg",la="http://www.w3.org/1999/xlink",ca={fillOpacity:"fill-opacity",fillRule:"fill-rule",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",strokeLinecap:"stroke-linecap",strokeLinejoin:"stroke-linejoin",strokeDasharray:"stroke-dasharray",strokeDashoffset:"stroke-dashoffset",strokeMiterlimit:"stroke-miterlimit",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",fontFamily:"font-family",fontSize:"font-size",fontStyle:"font-style",fontWeight:"font-weight",fontVariant:"font-variant",fontStretch:"font-stretch",textAnchor:"text-anchor",dominantBaseline:"dominant-baseline",letterSpacing:"letter-spacing",wordSpacing:"word-spacing",textDecoration:"text-decoration",shapeRendering:"shape-rendering",textRendering:"text-rendering",imageRendering:"image-rendering",pointerEvents:"pointer-events",transformOrigin:"transform-origin",vectorEffect:"vector-effect",markerStart:"marker-start",markerMid:"marker-mid",markerEnd:"marker-end",stopColor:"stop-color",stopOpacity:"stop-opacity",floodColor:"flood-color",floodOpacity:"flood-opacity",lightingColor:"lighting-color"},da=ca,ua={begin:"beginEvent",end:"endEvent",repeat:"repeatEvent"};function Ji(e,t){for(let[r,o]of Object.entries(t)){if(r.startsWith("on")&&typeof o==="function"){let a=r.slice(2).toLowerCase();e.addEventListener(ua[a]??a,o);continue}let i=da[r]??(/^aria[A-Z]/.test(r)?`aria-${r.slice(4).toLowerCase()}`:r),n=(a)=>{if(a===null||a===void 0)e.removeAttribute(i);else e.setAttributeNS(r.startsWith("xlink:")?la:null,i,String(a))};if(W(o))U(()=>n(o.value));else n(o)}}function fa(e,t,r){let o=[],i={appendChild:(n)=>(o.push(n),n)};if(r)p?.share(i,e);ge(i);try{t()}finally{xe()}for(let n of o)e.appendChild(n)}function Br(e){return(t,r)=>{let o=p!==void 0?p.claim(e,Gt):null,i=o??document.createElementNS(Gt,e),n=null,a=null;if(typeof t==="function")a=t;else if(t){if(n=t,typeof r==="function")a=r}if(n)Ji(i,n);if(a)fa(i,a,o!==null);if(o===null)A().appendChild(i);else p?.close(i);return i}}function Vt(e){return(t)=>{let r=p!==void 0?p.claim(e,Gt):null,o=r??document.createElementNS(Gt,e);if(t)Ji(o,t);if(r===null)A().appendChild(o);else p?.close(o);return o}}var ve=Br("svg");var Fr=Br("defs");var Hr=Vt("rect"),vt=Vt("circle");var ke=Vt("path");var zr=Br("linearGradient");var _t=Vt("stop");var pa=`
:where(:root) {
  --fui-radius: 8px;
  --fui-bg: light-dark(#ffffff, #0c0c10);
  --fui-bg-mute: light-dark(#f1f1f4, #1a1a22);
  --fui-text: light-dark(#17171c, #ececf1);
  --fui-text-2: light-dark(#4b4b55, #b0b0ba);
  --fui-border: light-dark(#e5e5ea, #24242d);
  --fui-edge: light-dark(#686872, #8a8a96);
  --fui-on: light-dark(#ffffff, #0c0c10);
  --fui-primary: light-dark(#4f46e5, #818cf8);
  --fui-primary-strong: light-dark(#4338ca, #a5b4fc);
  --fui-primary-soft: light-dark(#eef0ff, #1d1e34);
  --fui-neutral: light-dark(#4b4b55, #b0b0ba);
  --fui-neutral-strong: light-dark(#17171c, #ececf1);
  --fui-neutral-soft: light-dark(#f1f1f4, #1a1a22);
  --fui-success: light-dark(#047857, #34d399);
  --fui-success-strong: light-dark(#065f46, #6ee7b7);
  --fui-success-soft: light-dark(#e7f6f0, #10261f);
  --fui-warning: light-dark(#b45309, #fbbf24);
  --fui-warning-strong: light-dark(#92400e, #fcd34d);
  --fui-warning-soft: light-dark(#fdf3e3, #2b2210);
  --fui-error: light-dark(#dc2626, #f87171);
  --fui-error-strong: light-dark(#b91c1c, #fca5a5);
  --fui-error-soft: light-dark(#fdecec, #2e1518);
}

.fui-primary { --c: var(--fui-primary); --c-strong: var(--fui-primary-strong); --c-soft: var(--fui-primary-soft); }
.fui-neutral { --c: var(--fui-neutral); --c-strong: var(--fui-neutral-strong); --c-soft: var(--fui-neutral-soft); }
.fui-success { --c: var(--fui-success); --c-strong: var(--fui-success-strong); --c-soft: var(--fui-success-soft); }
.fui-warning { --c: var(--fui-warning); --c-strong: var(--fui-warning-strong); --c-soft: var(--fui-warning-soft); }
.fui-error { --c: var(--fui-error); --c-strong: var(--fui-error-strong); --c-soft: var(--fui-error-soft); }

.fui-button {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 40px;
  padding: 6px 18px;
  border: 1px solid transparent;
  border-radius: var(--fui-radius);
  font: inherit;
  font-size: 0.94rem;
  font-weight: 600;
  line-height: 1.4;
  cursor: pointer;
  transition: background-color 0.15s, border-color 0.15s, box-shadow 0.15s;
}
.fui-button:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
.fui-button-small { min-height: 32px; padding: 3px 12px; font-size: 0.85rem; gap: 6px; }
.fui-button-large { min-height: 48px; padding: 10px 24px; font-size: 1.05rem; }
.fui-button-wide { width: 100%; }
.fui-button-contained { background: var(--c); color: var(--fui-on); }
.fui-button-contained:hover { background: var(--c-strong); box-shadow: 0 2px 8px rgb(0 0 0 / 0.16); }
.fui-button-outlined { background: transparent; border-color: var(--c); color: var(--c-strong); }
.fui-button-outlined:hover { background: var(--c-soft); }
.fui-button-text { background: transparent; color: var(--c-strong); }
.fui-button-text:hover { background: var(--c-soft); }
.fui-button:disabled { background: var(--fui-bg-mute); border-color: transparent; color: var(--fui-edge); box-shadow: none; cursor: not-allowed; }
.fui-button-outlined:disabled { background: transparent; border-color: var(--fui-border); }
.fui-button-text:disabled { background: transparent; }
.fui-button[aria-busy="true"] { cursor: progress; }

.fui-spinner {
  box-sizing: border-box;
  width: 1em;
  height: 1em;
  border: 2px solid currentColor;
  border-right-color: transparent;
  border-radius: 50%;
  animation: fui-spin 0.8s linear infinite;
}
@keyframes fui-spin { to { transform: rotate(360deg); } }

/* Headings and paragraphs have two classes in their selectors, so that an app's own .page h2 doesn't win */

/* Fields: Text Field, Select, Slider */

.fui-field { box-sizing: border-box; width: 100%; max-width: 420px; color: var(--fui-text); }
.fui-label { display: block; padding: 0; font-size: 0.9rem; font-weight: 600; line-height: 1.4; color: var(--fui-text); }
.fui-star { color: var(--fui-error); }
.fui-input {
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-height: 42px;
  margin-top: 6px;
  padding: 8px 12px;
  border: 1px solid var(--fui-edge);
  border-radius: var(--fui-radius);
  background: var(--fui-bg);
  color: var(--fui-text);
  font: inherit;
  line-height: 1.5;
  transition: border-color 0.15s;
}
.fui-input::placeholder { color: var(--fui-edge); opacity: 1; }
.fui-input:hover { border-color: var(--fui-text); }
.fui-input:focus-visible { border-color: var(--fui-primary); outline: 2px solid var(--fui-primary); outline-offset: 0; }
.fui-input[aria-invalid="true"] { border-color: var(--fui-error); }
.fui-input[aria-invalid="true"]:focus-visible { outline-color: var(--fui-error); }
.fui-input:disabled { border-color: var(--fui-border); background: var(--fui-bg-mute); color: var(--fui-edge); cursor: not-allowed; }
textarea.fui-input { resize: vertical; }
.fui-select {
  appearance: none;
  padding-right: 38px;
  background-image: linear-gradient(45deg, transparent 50%, currentColor 50%), linear-gradient(-45deg, transparent 50%, currentColor 50%);
  background-position: right 19px center, right 14px center;
  background-size: 5px 5px;
  background-repeat: no-repeat;
  cursor: pointer;
}
.fui-select option { background: var(--fui-bg); color: var(--fui-text); }
.fui-field .fui-message { margin: 0; font-size: 0.86rem; line-height: 1.5; color: var(--fui-text-2); }
.fui-field .fui-message:not(:empty) { margin-top: 6px; }
.fui-field .fui-message-error { color: var(--fui-error-strong); }

/* Checkbox, Radio Group, Switch */

.fui-choice { display: inline-flex; align-items: center; gap: 10px; min-height: 32px; color: var(--fui-text); line-height: 1.4; cursor: pointer; }
.fui-choice:has(:disabled) { color: var(--fui-edge); cursor: not-allowed; }
.fui-check, .fui-radio {
  appearance: none;
  box-sizing: border-box;
  flex: none;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  margin: 0;
  border: 2px solid var(--fui-edge);
  border-radius: 6px;
  background: var(--fui-bg);
  cursor: inherit;
  transition: background-color 0.15s, border-color 0.15s;
}
.fui-radio { border-radius: 50%; }
.fui-check:hover, .fui-radio:hover { border-color: var(--fui-primary); }
.fui-check:focus-visible, .fui-radio:focus-visible, .fui-switch:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
.fui-check:checked, .fui-check:indeterminate { border-color: var(--fui-primary); background: var(--fui-primary); }
.fui-check:checked::before { content: ""; box-sizing: border-box; width: 7px; height: 13px; margin-top: -3px; border: solid var(--fui-on); border-width: 0 2.5px 2.5px 0; transform: rotate(45deg); }
.fui-check:indeterminate::before { content: ""; width: 12px; height: 0; margin: 0; border: 0; border-top: 2.5px solid var(--fui-on); transform: none; }
.fui-radio:checked { border-color: var(--fui-primary); }
.fui-radio:checked::before { content: ""; width: 12px; height: 12px; border-radius: 50%; background: var(--fui-primary); }
.fui-check:disabled, .fui-radio:disabled { border-color: var(--fui-border); background: var(--fui-bg-mute); }
.fui-check:disabled::before { border-color: var(--fui-edge); }
.fui-radio:disabled::before { background: var(--fui-edge); }
.fui-group { min-width: 0; margin: 0; padding: 0; border: 0; color: var(--fui-text); }
.fui-options { display: flex; flex-direction: column; align-items: flex-start; gap: 4px; margin-top: 6px; }
.fui-options-row { flex-flow: row wrap; gap: 4px 24px; }

.fui-switch { display: inline-flex; align-items: center; gap: 12px; min-height: 32px; padding: 0; border: 0; border-radius: 16px; background: none; color: var(--fui-text); font: inherit; line-height: 1.4; text-align: left; cursor: pointer; }
.fui-switch-track { box-sizing: border-box; flex: none; width: 46px; height: 26px; padding: 3px; border-radius: 13px; background: var(--fui-edge); transition: background-color 0.15s; }
.fui-switch-track::before { content: ""; display: block; width: 20px; height: 20px; border-radius: 50%; background: var(--fui-bg); transition: transform 0.15s; }
.fui-switch[aria-checked="true"] .fui-switch-track { background: var(--fui-primary); }
.fui-switch[aria-checked="true"] .fui-switch-track::before { transform: translateX(20px); }
.fui-switch[aria-disabled="true"] { color: var(--fui-edge); cursor: not-allowed; }
.fui-switch[aria-disabled="true"] .fui-switch-track { opacity: 0.45; }

/* Slider */

.fui-slider-head { display: flex; justify-content: space-between; gap: 16px; }
.fui-slider-value { font-size: 0.9rem; line-height: 1.4; font-variant-numeric: tabular-nums; color: var(--fui-text-2); }
.fui-slider { --filled: 0%; appearance: none; display: block; width: 100%; height: 32px; margin: 0; border-radius: 6px; background: none; cursor: pointer; }
.fui-slider:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
.fui-slider::-webkit-slider-runnable-track { height: 6px; border-radius: 3px; background: linear-gradient(90deg, var(--fui-primary) var(--filled), var(--fui-edge) var(--filled)); }
.fui-slider::-moz-range-track { height: 6px; border-radius: 3px; background: linear-gradient(90deg, var(--fui-primary) var(--filled), var(--fui-edge) var(--filled)); }
.fui-slider::-webkit-slider-thumb { appearance: none; box-sizing: border-box; width: 24px; height: 24px; margin-top: -9px; border: 3px solid var(--fui-primary); border-radius: 50%; background: var(--fui-bg); }
.fui-slider::-moz-range-thumb { box-sizing: border-box; width: 24px; height: 24px; border: 3px solid var(--fui-primary); border-radius: 50%; background: var(--fui-bg); }
.fui-slider:disabled { opacity: 0.5; cursor: not-allowed; }

/* Alert */

.fui-alert-region { width: 100%; }
.fui-alert { box-sizing: border-box; display: flex; align-items: flex-start; gap: 12px; padding: 12px 14px; border: 1px solid var(--c); border-radius: var(--fui-radius); background: var(--c-soft); color: var(--fui-text); line-height: 1.5; }
.fui-alert > .fui-icon { flex: none; margin-top: 2px; color: var(--c-strong); }
.fui-alert-text { flex: 1; min-width: 0; }
.fui-alert .fui-alert-text p { margin: 0; color: var(--fui-text); }
.fui-alert .fui-alert-text .fui-alert-title { font-weight: 700; }
.fui-close { flex: none; display: grid; place-items: center; width: 28px; height: 28px; margin: -2px -4px -2px 0; padding: 0; border: 0; border-radius: 6px; background: none; color: var(--fui-text); cursor: pointer; }
.fui-close:hover { background: var(--fui-bg); }
.fui-close:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }

/* Dialog */

.fui-dialog { box-sizing: border-box; width: calc(100% - 32px); max-width: 480px; max-height: calc(100% - 64px); padding: 0; border: 1px solid var(--fui-border); border-radius: 14px; background: var(--fui-bg); color: var(--fui-text); box-shadow: 0 24px 64px rgb(0 0 0 / 0.3); overflow: auto; }
.fui-dialog::backdrop { background: rgb(0 0 0 / 0.5); }
.fui-dialog-box { padding: 24px; }
.fui-dialog .fui-dialog-title { margin: 0 0 8px; font-size: 1.25rem; line-height: 1.35; }
.fui-dialog-body { color: var(--fui-text-2); line-height: 1.6; }
.fui-dialog .fui-dialog-body > p { margin: 0; }
.fui-dialog-body > * + * { margin-top: 16px; }
.fui-dialog-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px; margin-top: 24px; }

/* Accordion */

.fui-accordion { box-sizing: border-box; width: 100%; border: 1px solid var(--fui-border); border-radius: var(--fui-radius); background: var(--fui-bg); color: var(--fui-text); }
.fui-accordion:has(+ .fui-accordion) { border-bottom-left-radius: 0; border-bottom-right-radius: 0; }
.fui-accordion + .fui-accordion { border-top: 0; border-top-left-radius: 0; border-top-right-radius: 0; }
.fui-accordion-title { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 28px; padding: 12px 16px; border-radius: inherit; font-weight: 600; line-height: 1.4; list-style: none; cursor: pointer; }
.fui-accordion-title::-webkit-details-marker { display: none; }
.fui-accordion-title::after { content: ""; flex: none; width: 8px; height: 8px; margin: 0 4px; border: solid currentColor; border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); transition: transform 0.15s; }
.fui-accordion[open] > .fui-accordion-title::after { transform: translateY(2px) rotate(225deg); }
.fui-accordion-title:hover { background: var(--fui-bg-mute); }
.fui-accordion-title:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: -2px; }
.fui-accordion-body { padding: 4px 16px 16px; color: var(--fui-text-2); line-height: 1.6; }
.fui-accordion .fui-accordion-body > p { margin: 0; }

/* Card */

.fui-card { position: relative; box-sizing: border-box; display: flex; flex-direction: column; width: 100%; max-width: 360px; border: 1px solid var(--fui-border); border-radius: 12px; background: var(--fui-bg); color: var(--fui-text); overflow: hidden; }
.fui-card:has(.fui-card-link):hover { border-color: var(--fui-primary); box-shadow: 0 4px 16px rgb(0 0 0 / 0.1); }
.fui-card-media > img, .fui-card-media > svg { display: block; width: 100%; height: auto; }
.fui-card-body { flex: 1; padding: 16px; line-height: 1.55; color: var(--fui-text-2); }
.fui-card .fui-card-body > p { margin: 8px 0 0; }
.fui-card .fui-card-title { margin: 0; font-size: 1.1rem; font-weight: 700; line-height: 1.35; color: var(--fui-text); }
.fui-card .fui-card-body > .fui-card-subtitle { margin: 2px 0 0; font-size: 0.88rem; color: var(--fui-text-2); }
.fui-card-link { color: inherit; text-decoration: none; }
.fui-card-link:hover { text-decoration: underline; }
.fui-card-link:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
/* The whole card is the link's, but not its buttons */
.fui-card-link::after { content: ""; position: absolute; inset: 0; }
.fui-card-actions { position: relative; display: flex; flex-wrap: wrap; gap: 8px; padding: 0 16px 16px; }

/* Tabs */

.fui-tabs { width: 100%; color: var(--fui-text); }
.fui-tablist { display: flex; gap: 4px; padding: 4px 4px 0; border-bottom: 1px solid var(--fui-border); overflow-x: auto; }
.fui-tab { flex: none; min-height: 42px; padding: 8px 14px; border: 0; border-bottom: 3px solid transparent; background: none; color: var(--fui-text-2); font: inherit; font-size: 0.94rem; font-weight: 600; cursor: pointer; }
.fui-tab:hover { color: var(--fui-text); border-bottom-color: var(--fui-edge); }
.fui-tab[aria-selected="true"] { border-bottom-color: var(--fui-primary); color: var(--fui-primary-strong); }
.fui-tab:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: -2px; border-radius: 6px; }
.fui-tabpanel { padding: 16px 4px; line-height: 1.6; }
.fui-tabpanel:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; border-radius: 6px; }
.fui-tabs .fui-tabpanel > p { margin: 0; }

@media (prefers-reduced-motion: reduce) {
  .fui-button, .fui-input, .fui-check, .fui-radio, .fui-switch-track, .fui-switch-track::before, .fui-accordion-title::after { transition: none; }
  .fui-spinner { animation-duration: 3s; }
}

/* Windows' high contrast takes backgrounds away: draw what they showed */
@media (forced-colors: active) {
  .fui-button { border-color: ButtonText; }
  .fui-check:checked, .fui-check:indeterminate, .fui-radio:checked { border-color: Highlight; }
  .fui-radio:checked::before { background: Highlight; forced-color-adjust: none; }
  .fui-switch-track { border: 1px solid ButtonText; padding: 2px; }
  .fui-switch-track::before { background: ButtonText; forced-color-adjust: none; }
  .fui-switch[aria-checked="true"] .fui-switch-track::before { background: Highlight; }
  .fui-slider::-webkit-slider-runnable-track { border: 1px solid ButtonText; }
  .fui-slider::-moz-range-track { border: 1px solid ButtonText; }
  .fui-tab[aria-selected="true"] { border-bottom-color: Highlight; }
}
`;function qr(){return Ui(pa)}function ee(e,t){let{title:r,open:o=!1,group:i}=e;return Hi({class:"fui-accordion",...i===void 0?{}:{name:i},open:o,ontoggle:(n)=>{if(typeof o!=="boolean")o.value=n.currentTarget.open}},()=>{Ti({class:"fui-accordion-title"},()=>{S(r)}),l({class:"fui-accordion-body"},t)})}var ha={info:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8h.01",success:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8 12.5l2.7 2.7L16 9.5",warning:"M12 4 2.8 20h18.4L12 4ZM12 10v4.5M12 17.2h.01",error:"M8 3h8l5 5v8l-5 5H8l-5-5V8l5-5ZM12 8v5M12 16.2h.01"},Zi=(e)=>ve({class:"fui-icon",ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},()=>{ke({d:e})});function ae(e){let{text:t,title:r,severity:o="info",open:i,closeLabel:n="Close"}=e,a=l({class:"fui-alert-region",role:o==="warning"||o==="error"?"alert":"status",tabIndex:-1},()=>{let c=()=>{l({class:["fui-alert",`fui-${o==="info"?"primary":o}`]},()=>{if(Zi(ha[o]),l({class:"fui-alert-text"},()=>{if(r!==void 0)h({class:"fui-alert-title",textContent:r});h(t)}),i)Q({type:"button",class:"fui-close",ariaLabel:n,onclick:()=>{i.value=!1,a.focus()}},()=>{Zi("M18 6 6 18M6 6l12 12")})})};if(i)Ce(i,c);else c()});return a}function g(e){let{label:t,onclick:r,variant:o="contained",color:i="primary",size:n="medium",type:a="button",disabled:c=!1,loading:f,startIcon:b,endIcon:v,fullWidth:k=!1}=e,E=s(()=>f?.value?"true":void 0);return Q({type:a,class:["fui-button",`fui-button-${o}`,`fui-button-${n}`,`fui-${i}`,k?"fui-button-wide":""],disabled:W(c)?s(()=>c.value):c,ariaDisabled:E,ariaBusy:E,onclick:(y)=>{if(f&&f.peek()){y.preventDefault();return}r?.(y)}},()=>{if(f)Ce(f,()=>S({class:"fui-spinner",ariaHidden:!0}));b?.(),S(t),v?.()})}function Be(e,t){let{title:r,subtitle:o,level:i=2,href:n,media:a,actions:c}=e,f=()=>{if(n===void 0)S(r);else de(n,r,{class:"fui-card-link"})};return Ai({class:"fui-card"},()=>{if(a)l({class:"fui-card-media"},a);if(l({class:"fui-card-body"},()=>{if(i===2)Te({class:"fui-card-title"},f);else if(i===3)Ht({class:"fui-card-title"},f);else Pi({class:"fui-card-title"},f);if(o!==void 0)h({class:"fui-card-subtitle",textContent:o});t?.()}),c)l({class:"fui-card-actions"},c)})}function te(e){let{indeterminate:t=!1,name:r,required:o=!1,disabled:i=!1}=e,n=(a)=>{if(e.onchange===void 0){e.checked.value=a.checked;return}e.onchange(a.checked),a.checked=e.checked.peek()};return ye({class:"fui-choice"},()=>{Ne({type:"checkbox",class:"fui-check",checked:e.checked,indeterminate:t,required:o,disabled:i,...r===void 0?{}:{name:r},onchange:(a)=>n(a.currentTarget)}),S(e.label)})}var ma=0,ue=(e)=>`fui-${e}-${++ma}`;function kt(e,t){let{title:r,open:o,actions:i}=e,n=ue("dialog");return zi({class:"fui-dialog",ariaLabelledBy:n,onclose:()=>o.value=!1,onclick:(a)=>{if(a.target===a.currentTarget)o.value=!1}},(a,c)=>{l({class:"fui-dialog-box"},()=>{if(Te({id:n,class:"fui-dialog-title",textContent:r}),l({class:"fui-dialog-body"},t),i)l({class:"fui-dialog-actions"},i)}),c(()=>{pe(()=>{if(o.value&&!a.open)a.showModal();else if(!o.value&&a.open)a.close()})})})}function Me(e){let{value:t,options:r,row:o=!1,name:i=ue("radio"),disabled:n=!1}=e;return Fi({class:"fui-group",disabled:n},()=>{Ri({class:"fui-label",textContent:e.label}),l({class:o?"fui-options fui-options-row":"fui-options"},()=>{for(let a of r)ye({class:"fui-choice"},()=>{Ne({type:"radio",class:"fui-radio",name:i,value:a.value,disabled:a.disabled??!1,checked:s(()=>t.value===a.value),onchange:()=>t.value=a.value}),S(a.label)})})})}var Qi=(e)=>typeof e==="string"?e:e?.value??"",Ut=({error:e})=>s(()=>Qi(e)===""?void 0:"true"),Yt=(e,{helper:t,error:r})=>s(()=>[Qi(r)===""?"":`${e}-error`,t===void 0?"":`${e}-help`].filter((o)=>o!=="").join(" ")||void 0);function Jt(e,{helper:t,error:r}){if(r!==void 0)h({id:`${e}-error`,class:"fui-message fui-message-error",role:"alert",textContent:r});if(t!==void 0)h({id:`${e}-help`,class:"fui-message",textContent:t})}function Pe(e){let{value:t,options:r,name:o,required:i=!1,disabled:n=!1}=e,a=ue("field");return l({class:"fui-field"},()=>{ye({class:"fui-label",htmlFor:a},()=>{if(S(e.label),i)S({class:"fui-star",ariaHidden:!0,textContent:" *"})}),qi({id:a,class:"fui-input fui-select",...o===void 0?{}:{name:o},required:i,disabled:n,value:t,ariaInvalid:Ut(e),ariaDescribedBy:Yt(a,e),onchange:(c)=>{let f=r[c.currentTarget.selectedIndex];if(f)t.value=f.value}},()=>{for(let c of r)Mi(c.label,{value:c.value,disabled:c.disabled??!1})}),Jt(a,e)})}function Ae(e){let{value:t,min:r=0,max:o=100,step:i=1,format:n=String,name:a,disabled:c=!1}=e,f=ue("slider"),b=s(()=>n(t.value)),v=s(()=>`${o>r?(t.value-r)/(o-r)*100:0}%`);return l({class:"fui-field"},()=>{l({class:"fui-slider-head"},()=>{ye({class:"fui-label",htmlFor:f,textContent:e.label}),S({class:"fui-slider-value",ariaHidden:!0,textContent:b})}),Ne({type:"range",id:f,class:"fui-slider",min:r,max:o,step:i,disabled:c,value:t,ariaValueText:b,style:{"--filled":v},...a===void 0?{}:{name:a},oninput:(k)=>t.value=k.currentTarget.valueAsNumber})})}function re(e){let{checked:t,disabled:r=!1}=e,o=s(()=>W(r)?r.value:r),i=()=>{if(o.peek())return;t.value=!t.value};return Q({type:"button",role:"switch",class:"fui-switch",ariaChecked:t,ariaDisabled:s(()=>o.value?"true":void 0),...r===!0?{}:{onclick:i}},()=>{S({class:"fui-switch-track",ariaHidden:!0}),S(e.label)})}function Je(e){let{value:t,tabs:r}=e,o=ue("tabs"),i=[],n=[],a=(c)=>{let f=r.findIndex((E)=>E.value===t.peek()),b=r.length-1,v;if(c.key==="ArrowRight")v=f===b?0:f+1;else if(c.key==="ArrowLeft")v=f<=0?b:f-1;else if(c.key==="Home")v=0;else if(c.key==="End")v=b;else return;let k=r[v];if(k===void 0)return;c.preventDefault(),t.value=k.value,i[v]?.focus()};return l({class:"fui-tabs"},()=>{l({class:"fui-tablist",role:"tablist",ariaLabel:e.label,onkeydown:a},()=>{for(let c of r)i.push(Q({type:"button",role:"tab",id:`${o}-tab-${c.value}`,class:"fui-tab",textContent:c.label,ariaSelected:s(()=>t.value===c.value?"true":"false"),ariaControls:`${o}-panel-${c.value}`,tabIndex:s(()=>t.value===c.value?0:-1),onclick:()=>t.value=c.value}))});for(let c of r)n.push(l({role:"tabpanel",id:`${o}-panel-${c.value}`,class:"fui-tabpanel",ariaLabelledBy:`${o}-tab-${c.value}`,tabIndex:0,hidden:s(()=>t.value!==c.value)},c.content));pe(()=>{let c=t.value,f=r.findIndex((b)=>b.value===c);if(n.some((b,v)=>v!==f&&b.contains(document.activeElement)))i[f]?.focus()})})}function q(e){let{value:t,type:r="text",rows:o,placeholder:i,autocomplete:n,name:a,required:c=!1,disabled:f=!1}=e,b=ue("field"),v={id:b,class:"fui-input",value:t,required:c,disabled:f,ariaInvalid:Ut(e),ariaDescribedBy:Yt(b,e),...a===void 0?{}:{name:a},...i===void 0?{}:{placeholder:i},...n===void 0?{}:{autocomplete:n}};return l({class:"fui-field"},()=>{if(ye({class:"fui-label",htmlFor:b},()=>{if(S(e.label),c)S({class:"fui-star",ariaHidden:!0,textContent:" *"})}),o===void 0)Ne({...v,type:r,oninput:(k)=>t.value=k.currentTarget.value});else Yi({...v,rows:o,oninput:(k)=>t.value=k.currentTarget.value});Jt(b,e)})}function jr(){return l({class:"wide"},()=>{ee({title:"When does my order arrive?",open:!0},()=>{h("Within three working days. You get a message when it is on its way.")}),ee({title:"Can I send it back?"},()=>{h("Yes, for 30 days, and it costs nothing.")}),ee({title:"How can I pay?"},()=>{h("By card, by transfer, or when it arrives.")})})}function Gr(){return l({class:"wide"},()=>{ee({title:"Monday",group:"days",open:!0},()=>{h("Arrive, and walk along the river.")}),ee({title:"Tuesday",group:"days"},()=>{h("The castle early, the museum after lunch.")}),ee({title:"Wednesday",group:"days"},()=>{h("The train to the coast.")})})}function Vr(){let e=s(u(!1));return l({class:"stack wide"},()=>{g({label:s(()=>e.value?"Hide the details":"Show the details"),variant:"outlined",onclick:()=>e.value=!e.value}),ee({title:"Details",open:e},()=>{h("Two rooms, one balcony, third floor.")})})}var Ki={slug:"accordion",name:"Accordion",intro:"A title that opens to show more.",sections:[{id:"basic",title:"Basic accordion",file:"accordion/basic",demo:jr,text:"What is inside goes in the second argument. The browser's own search finds text in a closed one, and opens it."},{id:"group",title:"One at a time",file:"accordion/group",demo:Gr,text:"Accordions with the same `group` close each other."},{id:"signal",title:"From outside",file:"accordion/signal",demo:Vr,text:"Pass a signal as `open` to follow it and change it."}],props:{title:{type:"string",required:!0,text:"The line that is always there."},open:{type:"boolean | WritableSignal<boolean>",initial:"false",text:"Whether the rest shows: how it starts, or a signal to follow and change."},group:{type:"string",text:"Accordions with the same group open one at a time."}}};function _r(){return l({class:"stack wide"},()=>{ae({severity:"success",text:"Your changes are saved."}),ae({severity:"info",text:"Version 2 comes out on Monday."}),ae({severity:"warning",text:"Your trial ends in 3 days."}),ae({severity:"error",text:"The payment didn't go through."})})}function Ur(){return l({class:"stack wide"},()=>{ae({severity:"error",title:"The payment didn't go through",text:"Your bank declined the card. Try another one, or pay by transfer."})})}function Yr(){let e=s(u(!1));return l({class:"stack wide"},()=>{g({label:"Save",onclick:()=>e.value=!0}),ae({severity:"success",text:"Your changes are saved.",open:e,closeLabel:"Close the message"})})}var Xi={slug:"alert",name:"Alert",intro:"A message in the page: how something went, or what to know first.",sections:[{id:"severity",title:"Severity",file:"alert/severity",demo:_r,text:"Four kinds, each with its own color and icon. Neither reaches everyone, so say in words what happened."},{id:"title",title:"With a title",file:"alert/title",demo:Ur,text:"A title for a message that takes more than a line."},{id:"close",title:"Opening and closing",file:"alert/close",demo:Yr,text:"With `open`, the alert shows while the signal is true and has a button that closes it. Screen readers say the message when it comes up."}],props:{text:{type:"string | Signal<string>",required:!0,text:"The message."},title:{type:"string",text:"A short line above the message."},severity:{type:'"info" | "success" | "warning" | "error"',initial:'"info"',text:"What kind it is. Warnings and errors interrupt a screen reader, the others wait."},open:{type:"WritableSignal<boolean>",text:"Whether it shows. With it, the alert has a button that closes it."},closeLabel:{type:"string",initial:'"Close"',text:"What that button is called."}}};function Jr(){return l({class:"row"},()=>{g({label:"Publish",onclick:()=>console.log("publish")}),g({label:"Save draft",variant:"outlined",onclick:()=>console.log("save draft")}),g({label:"Discard",variant:"text",onclick:()=>console.log("discard")})})}function Zr(){let e=s(u(0));return l({class:"row"},()=>{g({label:"Add one",onclick:()=>e.value++}),h(s(()=>`Pressed ${e.value} times`),{role:"status"})})}function Qr(){return l({class:"row"},()=>{g({label:"Save",onclick:()=>console.log("save")}),g({label:"Cancel",color:"neutral",onclick:()=>console.log("cancel")}),g({label:"Approve",color:"success",onclick:()=>console.log("approve")}),g({label:"Pause",color:"warning",onclick:()=>console.log("pause")}),g({label:"Delete",color:"error",onclick:()=>console.log("delete")})})}function Kr(){return l({class:"row"},()=>{g({label:"Small",size:"small",onclick:()=>console.log("small")}),g({label:"Medium",onclick:()=>console.log("medium")}),g({label:"Large",size:"large",onclick:()=>console.log("large")})})}var en=(e)=>ve({ariaHidden:!0,width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2},()=>{ke({d:e})});function Xr(){return l({class:"row"},()=>{g({label:"Delete",variant:"outlined",color:"error",startIcon:()=>en("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"),onclick:()=>console.log("delete")}),g({label:"Send",endIcon:()=>en("M4 12h16m-6-6 6 6-6 6"),onclick:()=>console.log("send")})})}function eo(){let e=s(u(!1)),t=()=>{e.value=!0,setTimeout(()=>e.value=!1,2e3)};return l({class:"row"},()=>{g({label:"Save",loading:e,onclick:t}),h(s(()=>e.value?"Saving…":""),{role:"status"})})}function to(){return l({class:"row"},()=>{g({label:"Publish",disabled:!0}),g({label:"Save draft",variant:"outlined",disabled:!0}),g({label:"Discard",variant:"text",disabled:!0})})}var tn={slug:"button",name:"Button",intro:"Something to press that does something: save, send, delete.",sections:[{id:"variants",title:"Basic button",file:"button/variants",demo:Jr,text:"Three variants, from the most to the least prominent. Use `contained` for the main action on a page, and `outlined` or `text` for the ones next to it."},{id:"click",title:"Handling clicks",file:"button/click",demo:Zr,text:"Pass what a press does as `onclick`. It works with the mouse, the keyboard and touch."},{id:"colors",title:"Color",file:"button/colors",demo:Qr,text:"The color says what kind of action it is. Not everyone sees it, so let the label say it too."},{id:"sizes",title:"Sizes",file:"button/sizes",demo:Kr,text:"The smallest is still 32 pixels high, which is easy to hit with a finger."},{id:"icons",title:"With icons",file:"button/icons",demo:Xr,text:"An icon goes before or after the label. It is decoration, so screen readers skip it."},{id:"loading",title:"Loading",file:"button/loading",demo:eo,text:"While `loading` is true, the button shows a spinner and ignores presses. It keeps the focus, so nobody using a keyboard loses their place."},{id:"disabled",title:"Disabled",file:"button/disabled",demo:to,text:"For an action that isn't possible right now. Say why nearby: a disabled button can't explain itself."}],props:{label:{type:"string | Signal<string>",required:!0,text:"What the button says. It is also its name for screen readers."},onclick:{type:"(event: MouseEvent) => void",text:"What a press does. Not needed for a submit button in a form."},variant:{type:'"contained" | "outlined" | "text"',initial:'"contained"',text:"How much it stands out."},color:{type:'"primary" | "neutral" | "success" | "warning" | "error"',initial:'"primary"',text:"What kind of action it is."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"How big it is."},type:{type:'"button" | "submit" | "reset"',initial:'"button"',text:"What it does in a form."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be pressed."},loading:{type:"Signal<boolean>",text:"While true it shows a spinner and ignores presses, and keeps the focus."},startIcon:{type:"() => void",text:"Draws an icon before the label."},endIcon:{type:"() => void",text:"Draws an icon after the label."},fullWidth:{type:"boolean",initial:"false",text:"As wide as what it is in."}}};function ro(){return Be({title:"Weekly report",subtitle:"Sent every Monday",level:3,actions:()=>{g({label:"Send it now",size:"small",onclick:()=>console.log("sent")}),g({label:"Pause",size:"small",variant:"text",onclick:()=>console.log("paused")})}},()=>{h("Visits, sales and returns of the past seven days.")})}var rn=(e,t)=>ve({ariaHidden:!0,viewBox:"0 0 320 140"},()=>{Hr({width:320,height:140,fill:e}),ke({d:"M0 140 90 50l60 60 60-80 110 110Z",fill:t})});function oo(){return l({class:"tiles"},()=>{Be({title:"Mountains",href:"#/card",level:3,media:()=>rn("#c7d2fe","#4f46e5")},()=>{h("Four days of walking.")}),Be({title:"Red hills",href:"#/card",level:3,media:()=>rn("#fde68a","#b45309")},()=>{h("Two days by bike.")})})}var on={slug:"card",name:"Card",intro:"One thing among others: a product, a person, an article.",sections:[{id:"basic",title:"Basic card",file:"card/basic",demo:ro,text:"A title, a line below it, content, and buttons at the bottom."},{id:"link",title:"A card that is a link",file:"card/link",demo:oo,text:"With `href`, the whole card can be clicked, and screen readers find one link, named by the title."}],props:{title:{type:"string",required:!0,text:"What the card is about."},subtitle:{type:"string",text:"A line below the title."},level:{type:"2 | 3 | 4",initial:"2",text:"Which heading the title is: one below the heading the cards are under."},href:{type:"string",text:"Where the title leads. The whole card can then be clicked."},media:{type:"() => void",text:"Draws a picture across the top."},actions:{type:"() => void",text:"Draws buttons at the bottom."}}};function io(){let e=s(u(!0)),t=s(u(!1));return l({class:"stack"},()=>{te({label:"News about the product",checked:e}),te({label:"Offers from partners",checked:t})})}function no(){let e=s(u(!0)),t=s(u(!1));return l({class:"stack"},()=>{te({label:"Everything",checked:s(()=>e.value&&t.value),indeterminate:s(()=>e.value!==t.value),onchange:(r)=>mr(()=>{e.value=r,t.value=r})}),te({label:"Photos",checked:e}),te({label:"Videos",checked:t})})}function ao(){return l({class:"stack"},()=>{te({label:"Required for the site to work",checked:s(u(!0)),disabled:!0}),te({label:"Not available in your country",checked:s(u(!1)),disabled:!0})})}var nn={slug:"checkbox",name:"Checkbox",intro:"A box to check: for a choice in a form, or several from a list.",sections:[{id:"basic",title:"Basic checkbox",file:"checkbox/basic",demo:io,text:"Pass a signal as `checked`: the box shows it and writes it. A click on the text checks the box too."},{id:"all",title:"Some of them checked",file:"checkbox/all",demo:no,text:"A box that stands for several others shows a dash while only some are checked. What it shows is computed, so it says with `onchange` what a press does."},{id:"disabled",title:"Disabled",file:"checkbox/disabled",demo:ao,text:"For a choice that can't be made here. Say why in the label."}],props:{label:{type:"string",required:!0,text:"What is on or off."},checked:{type:"WritableSignal<boolean> | Signal<boolean>",required:!0,text:"Whether it is checked. The box writes it, unless there is an onchange."},onchange:{type:"(checked: boolean) => void",text:"What a change does, when checked is computed from something else."},indeterminate:{type:"Signal<boolean>",text:"While true it shows a dash."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether the form can't be sent without it."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function so(){let e=s(u(!1));return l(()=>{g({label:"Delete the album…",variant:"outlined",color:"error",onclick:()=>e.value=!0}),kt({title:"Delete the album?",open:e,actions:()=>{g({label:"Keep it",variant:"text",color:"neutral",onclick:()=>e.value=!1}),g({label:"Delete",color:"error",onclick:()=>e.value=!1})}},()=>{h("Its 24 photos are deleted too. You can't undo this.")})})}function lo(){let e=s(u(!1)),t=s(u("Summer")),r=s(u(""));return l({class:"row"},()=>{h(s(()=>`Album: ${t.value}`),{role:"status"}),g({label:"Rename…",variant:"outlined",onclick:()=>{r.value=t.value,e.value=!0}}),kt({title:"Rename the album",open:e},()=>{qt({class:"stack",onsubmit:(o)=>{o.preventDefault(),t.value=r.value,e.value=!1}},()=>{q({label:"Name",value:r,required:!0}),g({label:"Rename",type:"submit"})})})})}var an={slug:"dialog",name:"Dialog",intro:"A window over the page that has to be answered or closed first.",sections:[{id:"confirm",title:"Asking first",file:"dialog/confirm",demo:so,text:"Set the signal to true to open it. The focus goes in, stays in, and returns to the button that opened it. Escape and a click outside close it. Name the buttons after what they do, not Yes and No."},{id:"form",title:"With a form",file:"dialog/form",demo:lo,text:"Any content goes in the second argument."}],props:{title:{type:"string",required:!0,text:"What it is about or asks. It is the dialog's name for screen readers."},open:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is open. Closing it turns the signal false."},actions:{type:"() => void",text:"Draws the buttons at the bottom. Put the one that changes nothing first: it gets the focus."}}};function co(){let e=s(u("team"));return l({class:"stack"},()=>{Me({label:"Plan",value:e,options:[{value:"free",label:"Free"},{value:"team",label:"Team"},{value:"company",label:"Company"}]}),h(s(()=>`You chose: ${e.value}`),{role:"status"})})}function uo(){let e=s(u("m"));return l({class:"stack"},()=>{Me({label:"Size",value:e,row:!0,options:[{value:"s",label:"Small"},{value:"m",label:"Medium"},{value:"l",label:"Large"}]})})}function fo(){let e=s(u("post"));return l({class:"stack"},()=>{Me({label:"Delivery",value:e,options:[{value:"post",label:"By post"},{value:"pickup",label:"Pick it up"},{value:"today",label:"Today (sold out)",disabled:!0}]})})}var sn={slug:"radio-group",name:"Radio Group",intro:"One choice from a few options, all in view.",sections:[{id:"basic",title:"Basic radio group",file:"radio-group/basic",demo:co,text:"The signal holds the value of the chosen option. Its type lists the values, so an option it can't hold doesn't compile. The arrow keys move between options."},{id:"row",title:"In a row",file:"radio-group/row",demo:uo,text:"For a few short options."},{id:"disabled",title:"Disabled options",file:"radio-group/disabled",demo:fo,text:"An option that can't be chosen now stays in view. Say why in its label."}],props:{label:{type:"string",required:!0,text:"What to choose. Screen readers say it before the options."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen option."},options:{type:"readonly Option<T>[]",required:!0,text:"What there is to choose from: a value, a label, and whether it is disabled."},row:{type:"boolean",initial:"false",text:"Next to each other instead of below."},name:{type:"string",text:"Its name in a form that is sent."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether none of it can be changed now."}}};function po(){let e=s(u("july"));return l({class:"stack"},()=>{Pe({label:"Month",value:e,options:[{value:"june",label:"June"},{value:"july",label:"July"},{value:"august",label:"August"}]})})}function ho(){let e=s(u(""));return l({class:"stack"},()=>{Pe({label:"Seat",value:e,required:!0,helper:"You can change it until the day before.",error:s(()=>e.value===""?"Choose a seat to go on.":""),options:[{value:"",label:"Choose…"},{value:"window",label:"Window"},{value:"aisle",label:"Aisle"}]})})}function mo(){let e=s(u(!1)),t=s(u("athens"));return l({class:"stack"},()=>{re({label:"Set the time zone myself",checked:e}),Pe({label:"Time zone",value:t,disabled:s(()=>!e.value),options:[{value:"lisbon",label:"Lisbon"},{value:"athens",label:"Athens"}]})})}var ln={slug:"select",name:"Select",intro:"One choice from a list that opens. For up to about five options, a Radio Group shows them all at once.",sections:[{id:"basic",title:"Basic select",file:"select/basic",demo:po,text:"It is the browser's own select, so it works as people know it, also on a phone."},{id:"error",title:"Help and errors",file:"select/error",demo:ho,text:"Help is always there. An error comes up below the field, and screen readers say it with the field."},{id:"disabled",title:"Disabled",file:"select/disabled",demo:mo,text:"`disabled` takes a signal, so another choice can turn the field on."}],props:{label:{type:"string",required:!0,text:"What to choose. It is the field's name for screen readers."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen option."},options:{type:"readonly Option<T>[]",required:!0,text:"What there is to choose from: a value, a label, and whether it is disabled."},helper:{type:"string",text:"Help that is always there, such as the format to use."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether something has to be chosen. The label shows a star."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function bo(){let e=s(u(40));return l({class:"stack"},()=>{Ae({label:"Volume",value:e})})}function go(){let e=s(u(15));return l({class:"stack"},()=>{Ae({label:"Remind me after",value:e,min:5,max:60,step:5,format:(t)=>`${t} minutes`})})}function xo(){return l({class:"stack"},()=>{Ae({label:"Brightness",value:s(u(70)),disabled:!0,format:(e)=>`${e}%`})})}var cn={slug:"slider",name:"Slider",intro:"A number from a range, when about right is good enough. For an exact number, use a field.",sections:[{id:"basic",title:"Basic slider",file:"slider/basic",demo:bo,text:"Drag it, click on it, or use the arrow keys, Home, End, Page Up and Page Down."},{id:"format",title:"Range and format",file:"slider/format",demo:go,text:"`min`, `max` and `step` set the range. `format` says the number the way people read it, on the screen and to screen readers."},{id:"disabled",title:"Disabled",file:"slider/disabled",demo:xo,text:"The value stays in view and can't be changed."}],props:{label:{type:"string",required:!0,text:"What it sets. It is the slider's name for screen readers."},value:{type:"WritableSignal<number>",required:!0,text:"The number."},min:{type:"number",initial:"0",text:"The lowest."},max:{type:"number",initial:"100",text:"The highest."},step:{type:"number",initial:"1",text:"How far one step goes."},format:{type:"(value: number) => string",initial:"String",text:"How to say the number."},name:{type:"string",text:"Its name in a form that is sent."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function yo(){let e=s(u(!0)),t=s(u(!1));return l({class:"stack"},()=>{re({label:"Sound",checked:e}),re({label:"Vibration",checked:t})})}function vo(){let e=s(u(!1));return l({class:"stack"},()=>{re({label:"Public profile",checked:e}),h(s(()=>e.value?"Anyone can see your profile.":"Only you can see your profile."),{role:"status"})})}function ko(){return l({class:"stack"},()=>{re({label:"Security updates",checked:s(u(!0)),disabled:!0}),re({label:"Beta features",checked:s(u(!1)),disabled:!0})})}var dn={slug:"switch",name:"Switch",intro:"A setting that is on or off, and changes at once. In a form that is sent later, use a Checkbox.",sections:[{id:"basic",title:"Basic switch",file:"switch/basic",demo:yo,text:"The label says what is on or off, and stays the same in both states."},{id:"effect",title:"At once",file:"switch/effect",demo:vo,text:"A switch does what it says right away: there is no button to save it."},{id:"disabled",title:"Disabled",file:"switch/disabled",demo:ko,text:"For a setting that can't be changed here."}],props:{label:{type:"string",required:!0,text:"What is on or off."},checked:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is on."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function wo(){let e=s(u("details"));return Je({label:"About this lamp",value:e,tabs:[{value:"details",label:"Details",content:()=>void h("Oak and brass, 42 cm high.")},{value:"reviews",label:"Reviews",content:()=>void h("4.6 out of 5, from 128 people.")},{value:"delivery",label:"Delivery",content:()=>void h("In three working days, at no cost.")}]})}function So(){let e=s(u("address")),t=s(u(""));return l({class:"wide"},()=>{Je({label:"Checkout",value:e,tabs:[{value:"address",label:"Address",content:()=>{l({class:"stack"},()=>{q({label:"Street and number",value:t,autocomplete:"street-address"}),g({label:"On to payment",onclick:()=>e.value="payment"})})}},{value:"payment",label:"Payment",content:()=>void h(s(()=>`We send it to: ${t.value||"no address yet"}`))}]})})}var un={slug:"tabs",name:"Tabs",intro:"Parts of one page, one at a time.",sections:[{id:"basic",title:"Basic tabs",file:"tabs/basic",demo:wo,text:"The signal holds the chosen tab. The Tab key goes to the chosen tab and on to what it shows; the arrow keys, Home and End choose another."},{id:"signal",title:"From outside",file:"tabs/signal",demo:So,text:"Set the signal to go to another tab. All of them stay on the page, so what was typed is still there. If the focus was in the tab that goes away, it moves to the new one."}],props:{label:{type:"string",required:!0,text:"What the tabs are about, for screen readers."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen tab."},tabs:{type:"readonly Tab<T>[]",required:!0,text:"The tabs, in order: a value, a label, and what draws the content."}}};function Co(){let e=s(u(""));return l({class:"stack"},()=>{q({label:"Your name",value:e,autocomplete:"name"}),h(s(()=>e.value===""?"":`Hello, ${e.value}!`))})}function Eo(){let e=s(u("")),t=s(u(""));return l({class:"stack"},()=>{q({label:"Phone",type:"tel",value:e,autocomplete:"tel",helper:"With the country code, such as +351."}),q({label:"New password",type:"password",value:t,autocomplete:"new-password",helper:"12 characters or more."})})}function To(){let e=s(u("")),t=s(u(""));return qt({class:"stack",noValidate:!0,onsubmit:(r)=>{r.preventDefault(),t.value=e.value.includes("@")?"":"Enter an email like ana@example.org."}},()=>{q({label:"Email",type:"email",value:e,error:t,required:!0,autocomplete:"email"}),g({label:"Subscribe",type:"submit"})})}function Mo(){let e=s(u(""));return l({class:"stack"},()=>{q({label:"Note for the courier",value:e,rows:4,placeholder:"The bell doesn't work"})})}function Po(){return l({class:"stack"},()=>{q({label:"Customer number",value:s(u("20 417")),disabled:!0,helper:"Ask support to change it."})})}var fn={slug:"text-field",name:"Text Field",intro:"A field for text, with its label, help and error.",sections:[{id:"basic",title:"Basic text field",file:"text-field/basic",demo:Co,text:"The signal holds the text. The label stays visible while typing."},{id:"types",title:"Types and help",file:"text-field/types",demo:Eo,text:"`type` decides the keyboard on a phone, `autocomplete` what the browser can fill in. Put the format to use in `helper`, not in the placeholder, which goes away."},{id:"error",title:"Errors",file:"text-field/error",demo:To,text:"Say what to do, not only that something is wrong. Screen readers hear the error when it comes up, and again with the field."},{id:"rows",title:"Several lines",file:"text-field/rows",demo:Mo,text:"`rows` makes it a field for longer text."},{id:"disabled",title:"Disabled",file:"text-field/disabled",demo:Po,text:"Say why, or how to change it, in `helper`."}],props:{label:{type:"string",required:!0,text:"What to type here. It is the field's name for screen readers."},value:{type:"WritableSignal<string>",required:!0,text:"The text."},type:{type:'"text" | "email" | "password" | "search" | "tel" | "url"',initial:'"text"',text:"What kind of text it is."},helper:{type:"string",text:"Help that is always there, such as the format to use."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},rows:{type:"number",text:"Several lines: how many rows to show."},placeholder:{type:"string",text:"An example of what to type. It goes away while typing."},autocomplete:{type:"AutoFill",text:'What the browser can fill in: "email", "name", "new-password".'},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether it has to be filled in. The label shows a star."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};var lt=[{id:"inputs",title:"Inputs",components:[tn,nn,sn,ln,cn,dn,fn]},{id:"feedback",title:"Feedback",components:[Xi,an]},{id:"surfaces",title:"Surfaces",components:[Ki,on]},{id:"navigation",title:"Navigation",components:[un]}],Zt=(e)=>lt.flatMap((t)=>t.components).find((t)=>t.slug===e);var ba=new Set(["const","let","var","import","from","export","default","function","return","if","else","for","while","do","switch","case","break","continue","new","delete","typeof","instanceof","class","extends","implements","interface","type","enum","async","await","yield","throw","try","catch","finally","true","false","null","undefined","void","this","super","of","in","as","keyof","readonly","declare","satisfies","infer","is"]),ga=new Set(["string","number","boolean","object","any","never","unknown","bigint","symbol"]),xa=/\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:[^`\\]|\\[\s\S])*`|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\b\d[\d_]*(?:\.\d+)?\b|[A-Za-z_$][\w$]*|=>|[{}()[\];,.<>:?|&=+\-*/%!~^@]|\s+|./g;function ya(e){let t=e.match(xa)??[],r=[];for(let o=0;o<t.length;o++){let i=t[o],n="";if(i.startsWith("//")||i.startsWith("/*"))n="c";else if(i[0]==='"'||i[0]==="'"||i[0]==="`")n="s";else if(/^\d/.test(i))n="n";else if(/^[A-Za-z_$]/.test(i)){let a=o+1;while(a<t.length&&/^\s+$/.test(t[a]))a++;let c=t[a],f=t[o-1];if(ba.has(i)&&f!==".")n="k";else if(ga.has(i))n="t";else if(c==="("||c==="<"&&/^[a-z$]/.test(i)&&t[a+2]!=="=")n="f";else if(/^[A-Z]/.test(i))n="t"}else if(!/^\s/.test(i))n="o";r.push({text:i,cls:n})}return r}function va(e){let t=[];for(let r of e.split(/(\n)/)){if(r===`
`){t.push({text:r,cls:""});continue}let o=/^(\s*)(#.*)$/.exec(r);if(o){t.push({text:o[1],cls:""},{text:o[2],cls:"c"});continue}let i=r.match(/"[^"]*"|'[^']*'|\s+|[^\s"']+/g)??[],n=!0;for(let a of i)if(/^\s+$/.test(a))t.push({text:a,cls:""});else t.push({text:a,cls:n?"f":a[0]==='"'||a[0]==="'"?"s":a.startsWith("-")?"k":""}),n=!1}return t}function pn(e,t){if(["ts","typescript","js","javascript","tsx","jsx","vue","json"].includes(t))return ya(e);if(["bash","sh","shell","console"].includes(t))return va(e);return[{text:e,cls:""}]}function hn(e){let t=s(u(!1));return Q({type:"button",class:"demo-btn",textContent:s(()=>t.value?"Copied":"Copy"),onclick:()=>{navigator.clipboard?.writeText(e).then(()=>{t.value=!0,setTimeout(()=>t.value=!1,1500)})}})}function Ao(e,t){return l({class:"code",tabIndex:0,role:"group",ariaLabel:t},()=>{Oi(()=>{Ye(()=>{for(let r of pn(e.trimEnd(),"ts"))S({class:r.cls===""?"":`tok-${r.cls}`,textContent:r.text})})})})}var ka={sun:"M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",moon:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z",menu:"M3 6h18M3 12h18M3 18h18"};function Qt(e){return ve({ariaHidden:!0,width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},()=>{ke({d:ka[e]})})}function mn(){return ve({ariaHidden:!0,width:26,height:26,viewBox:"0 0 256 256",fill:"none"},()=>{Fr(()=>{zr({id:"logo-paint",gradientUnits:"userSpaceOnUse",x1:56,y1:40,x2:200,y2:216},()=>{_t({offset:"0",stopColor:"#6366f1"}),_t({offset:"1",stopColor:"#14b8a6"})})}),ke({d:"M170 56H78V200M78 128H142",stroke:"url(#logo-paint)",strokeWidth:28,strokeLinecap:"round",strokeLinejoin:"round"}),vt({cx:170,cy:56,r:22,fill:"url(#logo-paint)"}),vt({cx:142,cy:128,r:22,fill:"url(#logo-paint)"}),vt({cx:78,cy:200,r:22,fill:"url(#logo-paint)"})})}var $o=s(u("")),Oo=s(()=>{let[e="",t=""]=$o.value.replace(/^#\/?/,"").split("#");return{slug:e.replace(/\/$/,""),anchor:t}}),wt=s(()=>Oo.value.slug),bn="fia-ui-theme",Fe=s(u("light")),Ze=s(u(!1));function gn(){Fe.value=Fe.value==="dark"?"light":"dark",rr(()=>localStorage.setItem(bn,Fe.value)).ok}function xn(){Fe.value=document.documentElement.dataset.theme==="dark"?"dark":"light",$o.value=location.hash;let e=()=>{$o.value=location.hash,Ze.value=!1};window.addEventListener("hashchange",e),be(()=>window.removeEventListener("hashchange",e)),pe(()=>{document.documentElement.dataset.theme=Fe.value}),pe(()=>{let t=Zt(wt.value);document.title=t?`${t.name} · Fia UI`:"Components · Fia UI"})}var yn=`try {
  var t = localStorage.getItem("${bn}");
  if (t !== "light" && t !== "dark") t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = t;
} catch (e) {}`;var wa="https://o-sofos.github.io/fia/";function vn(){return $i({class:"topbar"},()=>{Q({class:"icon-btn menu-btn",type:"button",ariaLabel:"Components menu",ariaExpanded:Ze,onclick:()=>Ze.value=!Ze.value},()=>{Qt("menu")}),de({class:"brand",href:"#/"},()=>{mn(),S("Fia UI")}),jt({class:"topnav",ariaLabel:"Main"},()=>{de({href:"#/",class:"active",textContent:"Components"}),de({href:wa,textContent:"Fia docs"})}),Q({class:"icon-btn theme-btn",type:"button",ariaLabel:s(()=>Fe.value==="dark"?"Switch to light theme":"Switch to dark theme"),onclick:gn},()=>{Ce(()=>Fe.value==="dark",{then:()=>Qt("sun"),else:()=>Qt("moon")})})})}var Sa=()=>{Ze.value=!1};function Ca(){let e=(t,r)=>de({href:`#/${t}`,textContent:r,ariaCurrent:s(()=>wt.value===t?"page":void 0),onclick:Sa});return jt({class:{sidebar:!0,open:Ze},ariaLabel:"Components"},()=>{st(()=>{at(()=>{e("","All components")})});for(let t of lt)h({class:"sidebar-title",textContent:t.title}),st(()=>{for(let r of t.components)at(()=>{e(r.slug,r.name)})})})}function Kt(e,t){return jt({class:"contents",ariaLabel:"On this page"},()=>{h({class:"contents-title",textContent:"On this page"}),st(()=>{for(let r of t)at(()=>{de({href:`#/${e}#${r.id}`,textContent:r.title})})})})}function kn(e){return l({class:"columns"},()=>{Ca(),e()})}function Ea(e){return h(()=>{e.split("`").forEach((t,r)=>{if(r%2===1)Ye(t);else S(t)})})}function Ta(e){let t=s(u(!1)),r={"accordion/basic":`import { div, p } from "@fia/core";
import { Accordion } from "@fia/ui";

export default function Basic() {
  return div({ class: "wide" }, () => {
    Accordion({ title: "When does my order arrive?", open: true }, () => {
      p("Within three working days. You get a message when it is on its way.");
    });
    Accordion({ title: "Can I send it back?" }, () => {
      p("Yes, for 30 days, and it costs nothing.");
    });
    Accordion({ title: "How can I pay?" }, () => {
      p("By card, by transfer, or when it arrives.");
    });
  });
}
`,"accordion/group":`import { div, p } from "@fia/core";
import { Accordion } from "@fia/ui";

export default function OneAtATime() {
  return div({ class: "wide" }, () => {
    Accordion({ title: "Monday", group: "days", open: true }, () => {
      p("Arrive, and walk along the river.");
    });
    Accordion({ title: "Tuesday", group: "days" }, () => {
      p("The castle early, the museum after lunch.");
    });
    Accordion({ title: "Wednesday", group: "days" }, () => {
      p("The train to the coast.");
    });
  });
}
`,"accordion/signal":`import { $, Mut, div, p } from "@fia/core";
import { Accordion, Button } from "@fia/ui";

export default function FromOutside() {
  const open = $(Mut(false));
  return div({ class: "stack wide" }, () => {
    Button({ label: $(() => (open.value ? "Hide the details" : "Show the details")), variant: "outlined", onclick: () => (open.value = !open.value) });
    Accordion({ title: "Details", open }, () => {
      p("Two rooms, one balcony, third floor.");
    });
  });
}
`,"alert/close":`import { $, Mut, div } from "@fia/core";
import { Alert, Button } from "@fia/ui";

export default function Close() {
  const saved = $(Mut(false));
  return div({ class: "stack wide" }, () => {
    Button({ label: "Save", onclick: () => (saved.value = true) });
    Alert({ severity: "success", text: "Your changes are saved.", open: saved, closeLabel: "Close the message" });
  });
}
`,"alert/severity":`import { div } from "@fia/core";
import { Alert } from "@fia/ui";

export default function Severity() {
  return div({ class: "stack wide" }, () => {
    Alert({ severity: "success", text: "Your changes are saved." });
    Alert({ severity: "info", text: "Version 2 comes out on Monday." });
    Alert({ severity: "warning", text: "Your trial ends in 3 days." });
    Alert({ severity: "error", text: "The payment didn't go through." });
  });
}
`,"alert/title":`import { div } from "@fia/core";
import { Alert } from "@fia/ui";

export default function WithTitle() {
  return div({ class: "stack wide" }, () => {
    Alert({ severity: "error", title: "The payment didn't go through", text: "Your bank declined the card. Try another one, or pay by transfer." });
  });
}
`,"button/click":`import { $, Mut, div, p } from "@fia/core";
import { Button } from "@fia/ui";

export default function Click() {
  const count = $(Mut(0));
  return div({ class: "row" }, () => {
    Button({ label: "Add one", onclick: () => count.value++ });
    p($(() => \`Pressed \${count.value} times\`), { role: "status" });
  });
}
`,"button/colors":`import { div } from "@fia/core";
import { Button } from "@fia/ui";

export default function Colors() {
  return div({ class: "row" }, () => {
    Button({ label: "Save", onclick: () => console.log("save") });
    Button({ label: "Cancel", color: "neutral", onclick: () => console.log("cancel") });
    Button({ label: "Approve", color: "success", onclick: () => console.log("approve") });
    Button({ label: "Pause", color: "warning", onclick: () => console.log("pause") });
    Button({ label: "Delete", color: "error", onclick: () => console.log("delete") });
  });
}
`,"button/disabled":`import { div } from "@fia/core";
import { Button } from "@fia/ui";

export default function Disabled() {
  return div({ class: "row" }, () => {
    Button({ label: "Publish", disabled: true });
    Button({ label: "Save draft", variant: "outlined", disabled: true });
    Button({ label: "Discard", variant: "text", disabled: true });
  });
}
`,"button/icons":`import { div, svg, svgPath } from "@fia/core";
import { Button } from "@fia/ui";

const Icon = (d: string) =>
  svg({ ariaHidden: true, width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2 }, () => {
    svgPath({ d });
  });

export default function Icons() {
  return div({ class: "row" }, () => {
    Button({
      label: "Delete",
      variant: "outlined",
      color: "error",
      startIcon: () => Icon("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"),
      onclick: () => console.log("delete"),
    });
    Button({
      label: "Send",
      endIcon: () => Icon("M4 12h16m-6-6 6 6-6 6"),
      onclick: () => console.log("send"),
    });
  });
}
`,"button/loading":`import { $, Mut, div, p } from "@fia/core";
import { Button } from "@fia/ui";

export default function Loading() {
  const saving = $(Mut(false));
  const save = () => {
    saving.value = true;
    setTimeout(() => (saving.value = false), 2000);
  };
  return div({ class: "row" }, () => {
    Button({ label: "Save", loading: saving, onclick: save });
    p($(() => (saving.value ? "Saving…" : "")), { role: "status" });
  });
}
`,"button/sizes":`import { div } from "@fia/core";
import { Button } from "@fia/ui";

export default function Sizes() {
  return div({ class: "row" }, () => {
    Button({ label: "Small", size: "small", onclick: () => console.log("small") });
    Button({ label: "Medium", onclick: () => console.log("medium") });
    Button({ label: "Large", size: "large", onclick: () => console.log("large") });
  });
}
`,"button/variants":`import { div } from "@fia/core";
import { Button } from "@fia/ui";

export default function Variants() {
  return div({ class: "row" }, () => {
    Button({ label: "Publish", onclick: () => console.log("publish") });
    Button({ label: "Save draft", variant: "outlined", onclick: () => console.log("save draft") });
    Button({ label: "Discard", variant: "text", onclick: () => console.log("discard") });
  });
}
`,"card/basic":`import { p } from "@fia/core";
import { Button, Card } from "@fia/ui";

export default function Basic() {
  return Card({
    title: "Weekly report",
    subtitle: "Sent every Monday",
    level: 3,
    actions: () => {
      Button({ label: "Send it now", size: "small", onclick: () => console.log("sent") });
      Button({ label: "Pause", size: "small", variant: "text", onclick: () => console.log("paused") });
    },
  }, () => {
    p("Visits, sales and returns of the past seven days.");
  });
}
`,"card/link":`import { div, svg, svgPath, svgRect, p } from "@fia/core";
import { Card } from "@fia/ui";

const Picture = (sky: string, hills: string) =>
  svg({ ariaHidden: true, viewBox: "0 0 320 140" }, () => {
    svgRect({ width: 320, height: 140, fill: sky });
    svgPath({ d: "M0 140 90 50l60 60 60-80 110 110Z", fill: hills });
  });

export default function WithLink() {
  return div({ class: "tiles" }, () => {
    Card({ title: "Mountains", href: "#/card", level: 3, media: () => Picture("#c7d2fe", "#4f46e5") }, () => {
      p("Four days of walking.");
    });
    Card({ title: "Red hills", href: "#/card", level: 3, media: () => Picture("#fde68a", "#b45309") }, () => {
      p("Two days by bike.");
    });
  });
}
`,"checkbox/all":`import { $, Mut, batch, div } from "@fia/core";
import { Checkbox } from "@fia/ui";

export default function SelectAll() {
  const photos = $(Mut(true));
  const videos = $(Mut(false));
  return div({ class: "stack" }, () => {
    Checkbox({
      label: "Everything",
      checked: $(() => photos.value && videos.value),
      indeterminate: $(() => photos.value !== videos.value),
      onchange: (checked) =>
        batch(() => {
          photos.value = checked;
          videos.value = checked;
        }),
    });
    Checkbox({ label: "Photos", checked: photos });
    Checkbox({ label: "Videos", checked: videos });
  });
}
`,"checkbox/basic":`import { $, Mut, div } from "@fia/core";
import { Checkbox } from "@fia/ui";

export default function Basic() {
  const news = $(Mut(true));
  const offers = $(Mut(false));
  return div({ class: "stack" }, () => {
    Checkbox({ label: "News about the product", checked: news });
    Checkbox({ label: "Offers from partners", checked: offers });
  });
}
`,"checkbox/disabled":`import { $, Mut, div } from "@fia/core";
import { Checkbox } from "@fia/ui";

export default function Disabled() {
  return div({ class: "stack" }, () => {
    Checkbox({ label: "Required for the site to work", checked: $(Mut(true)), disabled: true });
    Checkbox({ label: "Not available in your country", checked: $(Mut(false)), disabled: true });
  });
}
`,"dialog/confirm":`import { $, Mut, div, p } from "@fia/core";
import { Button, Dialog } from "@fia/ui";

export default function Confirm() {
  const open = $(Mut(false));
  return div(() => {
    Button({ label: "Delete the album…", variant: "outlined", color: "error", onclick: () => (open.value = true) });
    Dialog({
      title: "Delete the album?",
      open,
      actions: () => {
        Button({ label: "Keep it", variant: "text", color: "neutral", onclick: () => (open.value = false) });
        Button({ label: "Delete", color: "error", onclick: () => (open.value = false) });
      },
    }, () => {
      p("Its 24 photos are deleted too. You can't undo this.");
    });
  });
}
`,"dialog/form":`import { $, Mut, div, form, p } from "@fia/core";
import { Button, Dialog, TextField } from "@fia/ui";

export default function WithForm() {
  const open = $(Mut(false));
  const name = $(Mut("Summer"));
  const draft = $(Mut(""));
  return div({ class: "row" }, () => {
    p($(() => \`Album: \${name.value}\`), { role: "status" });
    Button({
      label: "Rename…",
      variant: "outlined",
      onclick: () => {
        draft.value = name.value;
        open.value = true;
      },
    });
    Dialog({ title: "Rename the album", open }, () => {
      form({
        class: "stack",
        onsubmit: (e) => {
          e.preventDefault();
          name.value = draft.value;
          open.value = false;
        },
      }, () => {
        TextField({ label: "Name", value: draft, required: true });
        Button({ label: "Rename", type: "submit" });
      });
    });
  });
}
`,"radio-group/basic":`import { $, Mut, div, p } from "@fia/core";
import { RadioGroup } from "@fia/ui";

type Plan = "free" | "team" | "company";

export default function Basic() {
  const plan = $(Mut<Plan>("team"));
  return div({ class: "stack" }, () => {
    RadioGroup({
      label: "Plan",
      value: plan,
      options: [
        { value: "free", label: "Free" },
        { value: "team", label: "Team" },
        { value: "company", label: "Company" },
      ],
    });
    p($(() => \`You chose: \${plan.value}\`), { role: "status" });
  });
}
`,"radio-group/disabled":`import { $, Mut, div } from "@fia/core";
import { RadioGroup } from "@fia/ui";

export default function Disabled() {
  const delivery = $(Mut<"post" | "pickup" | "today">("post"));
  return div({ class: "stack" }, () => {
    RadioGroup({
      label: "Delivery",
      value: delivery,
      options: [
        { value: "post", label: "By post" },
        { value: "pickup", label: "Pick it up" },
        { value: "today", label: "Today (sold out)", disabled: true },
      ],
    });
  });
}
`,"radio-group/row":`import { $, Mut, div } from "@fia/core";
import { RadioGroup } from "@fia/ui";

export default function Row() {
  const size = $(Mut<"s" | "m" | "l">("m"));
  return div({ class: "stack" }, () => {
    RadioGroup({
      label: "Size",
      value: size,
      row: true,
      options: [
        { value: "s", label: "Small" },
        { value: "m", label: "Medium" },
        { value: "l", label: "Large" },
      ],
    });
  });
}
`,"select/basic":`import { $, Mut, div } from "@fia/core";
import { Select } from "@fia/ui";

export default function Basic() {
  const month = $(Mut<"june" | "july" | "august">("july"));
  return div({ class: "stack" }, () => {
    Select({
      label: "Month",
      value: month,
      options: [
        { value: "june", label: "June" },
        { value: "july", label: "July" },
        { value: "august", label: "August" },
      ],
    });
  });
}
`,"select/disabled":`import { $, Mut, div } from "@fia/core";
import { Select, Switch } from "@fia/ui";

export default function Disabled() {
  const own = $(Mut(false));
  const zone = $(Mut<"lisbon" | "athens">("athens"));
  return div({ class: "stack" }, () => {
    Switch({ label: "Set the time zone myself", checked: own });
    Select({
      label: "Time zone",
      value: zone,
      disabled: $(() => !own.value),
      options: [
        { value: "lisbon", label: "Lisbon" },
        { value: "athens", label: "Athens" },
      ],
    });
  });
}
`,"select/error":`import { $, Mut, div } from "@fia/core";
import { Select } from "@fia/ui";

export default function Error() {
  const seat = $(Mut<"" | "window" | "aisle">(""));
  return div({ class: "stack" }, () => {
    Select({
      label: "Seat",
      value: seat,
      required: true,
      helper: "You can change it until the day before.",
      error: $(() => (seat.value === "" ? "Choose a seat to go on." : "")),
      options: [
        { value: "", label: "Choose…" },
        { value: "window", label: "Window" },
        { value: "aisle", label: "Aisle" },
      ],
    });
  });
}
`,"slider/basic":`import { $, Mut, div } from "@fia/core";
import { Slider } from "@fia/ui";

export default function Basic() {
  const volume = $(Mut(40));
  return div({ class: "stack" }, () => {
    Slider({ label: "Volume", value: volume });
  });
}
`,"slider/disabled":`import { $, Mut, div } from "@fia/core";
import { Slider } from "@fia/ui";

export default function Disabled() {
  return div({ class: "stack" }, () => {
    Slider({ label: "Brightness", value: $(Mut(70)), disabled: true, format: (n) => \`\${n}%\` });
  });
}
`,"slider/format":`import { $, Mut, div } from "@fia/core";
import { Slider } from "@fia/ui";

export default function Format() {
  const wait = $(Mut(15));
  return div({ class: "stack" }, () => {
    Slider({ label: "Remind me after", value: wait, min: 5, max: 60, step: 5, format: (n) => \`\${n} minutes\` });
  });
}
`,"switch/basic":`import { $, Mut, div } from "@fia/core";
import { Switch } from "@fia/ui";

export default function Basic() {
  const sound = $(Mut(true));
  const vibration = $(Mut(false));
  return div({ class: "stack" }, () => {
    Switch({ label: "Sound", checked: sound });
    Switch({ label: "Vibration", checked: vibration });
  });
}
`,"switch/disabled":`import { $, Mut, div } from "@fia/core";
import { Switch } from "@fia/ui";

export default function Disabled() {
  return div({ class: "stack" }, () => {
    Switch({ label: "Security updates", checked: $(Mut(true)), disabled: true });
    Switch({ label: "Beta features", checked: $(Mut(false)), disabled: true });
  });
}
`,"switch/effect":`import { $, Mut, div, p } from "@fia/core";
import { Switch } from "@fia/ui";

export default function Effect() {
  const visible = $(Mut(false));
  return div({ class: "stack" }, () => {
    Switch({ label: "Public profile", checked: visible });
    p($(() => (visible.value ? "Anyone can see your profile." : "Only you can see your profile.")), { role: "status" });
  });
}
`,"tabs/basic":`import { $, Mut, p } from "@fia/core";
import { Tabs } from "@fia/ui";

export default function Basic() {
  const tab = $(Mut<"details" | "reviews" | "delivery">("details"));
  return Tabs({
    label: "About this lamp",
    value: tab,
    tabs: [
      { value: "details", label: "Details", content: () => void p("Oak and brass, 42 cm high.") },
      { value: "reviews", label: "Reviews", content: () => void p("4.6 out of 5, from 128 people.") },
      { value: "delivery", label: "Delivery", content: () => void p("In three working days, at no cost.") },
    ],
  });
}
`,"tabs/signal":`import { $, Mut, div, p } from "@fia/core";
import { Button, Tabs, TextField } from "@fia/ui";

export default function FromOutside() {
  const step = $(Mut<"address" | "payment">("address"));
  const street = $(Mut(""));
  return div({ class: "wide" }, () => {
    Tabs({
      label: "Checkout",
      value: step,
      tabs: [
        {
          value: "address",
          label: "Address",
          content: () => {
            div({ class: "stack" }, () => {
              TextField({ label: "Street and number", value: street, autocomplete: "street-address" });
              Button({ label: "On to payment", onclick: () => (step.value = "payment") });
            });
          },
        },
        { value: "payment", label: "Payment", content: () => void p($(() => \`We send it to: \${street.value || "no address yet"}\`)) },
      ],
    });
  });
}
`,"text-field/basic":`import { $, Mut, div, p } from "@fia/core";
import { TextField } from "@fia/ui";

export default function Basic() {
  const name = $(Mut(""));
  return div({ class: "stack" }, () => {
    TextField({ label: "Your name", value: name, autocomplete: "name" });
    p($(() => (name.value === "" ? "" : \`Hello, \${name.value}!\`)));
  });
}
`,"text-field/disabled":`import { $, Mut, div } from "@fia/core";
import { TextField } from "@fia/ui";

export default function Disabled() {
  return div({ class: "stack" }, () => {
    TextField({ label: "Customer number", value: $(Mut("20 417")), disabled: true, helper: "Ask support to change it." });
  });
}
`,"text-field/error":`import { $, Mut, form } from "@fia/core";
import { Button, TextField } from "@fia/ui";

export default function WithError() {
  const email = $(Mut(""));
  const error = $(Mut(""));
  return form({
    class: "stack",
    noValidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      error.value = email.value.includes("@") ? "" : "Enter an email like ana@example.org.";
    },
  }, () => {
    TextField({ label: "Email", type: "email", value: email, error, required: true, autocomplete: "email" });
    Button({ label: "Subscribe", type: "submit" });
  });
}
`,"text-field/rows":`import { $, Mut, div } from "@fia/core";
import { TextField } from "@fia/ui";

export default function Rows() {
  const note = $(Mut(""));
  return div({ class: "stack" }, () => {
    TextField({ label: "Note for the courier", value: note, rows: 4, placeholder: "The bell doesn't work" });
  });
}
`,"text-field/types":`import { $, Mut, div } from "@fia/core";
import { TextField } from "@fia/ui";

export default function Types() {
  const phone = $(Mut(""));
  const password = $(Mut(""));
  return div({ class: "stack" }, () => {
    TextField({ label: "Phone", type: "tel", value: phone, autocomplete: "tel", helper: "With the country code, such as +351." });
    TextField({ label: "New password", type: "password", value: password, autocomplete: "new-password", helper: "12 characters or more." });
  });
}
`}[e.file]??"";return l({class:"demo"},()=>{l({class:"demo-preview"},()=>{e.demo()}),l({class:"demo-bar"},()=>{Q({type:"button",class:"demo-btn",ariaExpanded:t,textContent:s(()=>t.value?"Hide code":"Show code"),onclick:()=>t.value=!t.value}),hn(r)}),Ce(t,()=>Ao(r,`Code of ${e.title}`))})}function Ma(e){return l({class:"table",tabIndex:0,role:"group",ariaLabel:"Props"},()=>{Wi(()=>{Bi(()=>{Nr(()=>{for(let t of["Name","Type","Default","What it does"])Wr({scope:"col",textContent:t})})}),Ni(()=>{for(let[t,r]of Object.entries(e))Nr(()=>{Wr({scope:"row"},()=>{if(Ye(t),r.required)S({class:"required",textContent:"required"})}),zt(()=>{Ye(r.type)}),zt(()=>{if(r.initial)Ye(r.initial);else S({class:"none",textContent:"none"})}),zt(r.text)})})})})}function wn(e){nt({class:"page"},()=>{it(e.name),h({class:"intro",textContent:e.intro}),Ao(`import { ${e.name.replace(" ","")} } from "@fia/ui";`,"Import");for(let t of e.sections)yt(()=>{Te({id:t.id,textContent:t.title}),Ea(t.text),Ta(t)});yt(()=>{Te({id:"props",textContent:"Props"}),Ma(e.props)})}),Kt(e.slug,[...e.sections,{id:"props",title:"Props"}])}var Sn={button:()=>{g({label:"Save",onclick:()=>{}})},checkbox:()=>{l({class:"pair"},()=>{te({label:"News",checked:s(u(!0))}),te({label:"Offers",checked:s(u(!1))})})},"radio-group":()=>{Me({label:"Plan",value:s(u("team")),options:[{value:"free",label:"Free"},{value:"team",label:"Team"}]})},select:()=>{Pe({label:"Month",value:s(u("july")),options:[{value:"july",label:"July"}]})},slider:()=>{Ae({label:"Volume",value:s(u(60))})},switch:()=>{l({class:"pair"},()=>{re({label:"Sound",checked:s(u(!0))}),re({label:"Alarm",checked:s(u(!1))})})},"text-field":()=>{q({label:"Your name",value:s(u("Ada")),autocomplete:"name"})},alert:()=>{ae({severity:"success",text:"Changes saved."}),ae({severity:"error",text:"Payment failed."})},dialog:()=>{l({class:"dialog-picture"},()=>{h({class:"dialog-picture-title",textContent:"Delete it?"}),g({label:"Delete",size:"small",color:"error",onclick:()=>{}})})},accordion:()=>{l({class:"full"},()=>{ee({title:"Monday",open:!0},()=>{h("The river.")}),ee({title:"Tuesday"},()=>{h("The castle.")})})},card:()=>{Be({title:"Dunes",level:4,media:()=>l({class:"media-picture"})},()=>{h("Two days.")})},tabs:()=>{Je({label:"About this lamp",value:s(u("details")),tabs:[{value:"details",label:"Details",content:()=>void h("Oak and brass.")},{value:"reviews",label:"Reviews",content:()=>void h("4.6 out of 5.")}]})}};function Pa(e){return at({class:"card"},()=>{l({class:"card-picture",inert:!0,ariaHidden:!0},()=>{Sn[e.slug]?.()}),Ht(()=>{de({href:`#/${e.slug}`,textContent:e.name})})})}function Cn(){nt({class:"page"},()=>{it("Components"),h({class:"intro",textContent:"Every Fia UI component. Each one works with a keyboard and a screen reader, in light and dark."});for(let e of lt)yt(()=>{Te({id:e.id,textContent:e.title}),st({class:"cards"},()=>{for(let t of e.components)Pa(t)})})}),Kt("",lt)}var Aa="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 256 256%22 fill=%22none%22%3E%3Ctitle%3EFia%3C/title%3E%3Cdefs%3E%3ClinearGradient id=%22fia-gradient%22 gradientUnits=%22userSpaceOnUse%22 x1=%2256%22 y1=%2240%22 x2=%22200%22 y2=%22216%22%3E%3Cstop offset=%220%22 stop-color=%22%236366f1%22 /%3E%3Cstop offset=%221%22 stop-color=%22%2314b8a6%22 /%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M170 56H78V200M78 128H142%22 stroke=%22url(%23fia-gradient)%22 stroke-width=%2228%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 /%3E%3Ccircle cx=%22170%22 cy=%2256%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3Ccircle cx=%22142%22 cy=%22128%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3Ccircle cx=%2278%22 cy=%22200%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3C/svg%3E";function $a(){nt({class:"page"},()=>{it("Page not found"),h(()=>{de("#/","See all components")})})}Vi({lang:"en"},()=>{Gi(()=>{Li("Components · Fia UI"),Di({name:"description",content:"Accessible UI components for Fia, with live examples and their code."}),Ii({rel:"icon",type:"image/svg+xml",href:Aa}),_i(yn),qr()}),ji(()=>{vn(),kn(()=>{Cr(()=>[wt.value],(e)=>{let t=Zt(e);if(e==="")Cn();else if(t)wn(t);else $a()})})})});De(()=>{xn(),pe(()=>{let{anchor:e}=Oo.value;requestAnimationFrame(()=>{let t=e===""?void 0:ht(`#${CSS.escape(e)}`);if(t?.ok)t.value.scrollIntoView();else window.scrollTo(0,0)})})});
