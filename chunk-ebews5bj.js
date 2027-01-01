function Ht(e,t){return`[Fia ${e}] ${t} See https://o-sofos.github.io/fia/#/errors#${e.toLowerCase()}`}var q=void 0;var Vi=Symbol("fia.result");function ct(e){return{[Vi]:!0,ok:!0,status:"ok",value:e}}function rt(e){return{[Vi]:!0,ok:!1,status:"err",error:e}}function wt(e){return typeof e==="object"&&e!==null&&Vi in e}function Ui(e,t){try{return ct(e())}catch(i){return rt(t!==void 0?t(i):i)}}var yi=0,wi=[],tr=[],ir=[],Wn=[],$n=[],Q=void 0,Qi=0,St=0,bi=[],_i=!1,ft=void 0;function rr(e){let t=xe;if(t!==void 0)if(t.owned===void 0)t.owned=[e];else t.owned.push(e)}function In(){return{owned:void 0,parent:xe,context:void 0}}var xe=void 0;function N(e){rr(e)}function ei(){return xe}function pt(e){let t=In();return Nt(t,()=>Tt(()=>e(()=>ot(t))))}function Nt(e,t){let i=xe;xe=e;try{return t()}finally{xe=i}}function ot(e){let t=e.owned;if(!t)return;e.owned=void 0;for(let i=t.length-1;i>=0;i--){let r=t[i];if(typeof r==="function")r();else r.dispose()}}var Bn=Symbol("fia.catch");function _s(e,t){for(;e!==void 0;e=e.parent){let i=e.context?.[Bn];if(i!==void 0)return i(t),!0}return!1}function Ct(e){Xi++;try{return Tt(e)}finally{Xi--}}var Xi=0;function Tt(e){let t=Q;Q=void 0;try{return e()}finally{Q=t}}function Ys(e){if(xe!==void 0&&Xi===0)q("W104",e)}function or(e){let t={notify(){},deps:[],depVersions:[],depSlots:[],runStart:++yi},i=Q;Q=t;try{e()}catch{}finally{Q=i}let r=t.deps.length>0;return Qt(t),r}function On(e){let t=Q;if(t!==void 0)Dn(t,e)}function Dn(e,t){if(t.trackedAt>e.runStart){if(t.tracker===e||e.deps.includes(t)){t.tracker=e;return}}let i=e.deps.length,r=t.subs.length;if(e.deps===ir)e.deps=[t],e.depVersions=[t.version],e.depSlots=[r];else e.deps.push(t),e.depVersions.push(t.version),e.depSlots.push(r);if(t.subs===wi)t.subs=[e],t.subSlots=[i];else t.subs.push(e),t.subSlots.push(i);t.tracker=e,t.trackedAt=++yi}function gi(e){if(q!==void 0&&Q!==void 0){if(!("owned"in Q))q("W102",e);else if(Q.deps.includes(e))q("W106",e)}e.version=++Qi;let t=e.subs;for(let i=0;i<t.length;i++)t[i].notify();if(St===0)ki()}function ki(){if(_i)return;_i=!0;let e,t=!1;for(let i=0;i<bi.length;i++)try{bi[i].validate()}catch(r){if(!t)t=!0,e=r}if(bi.length=0,_i=!1,t)throw e}function Hn(e){let{deps:t,depVersions:i}=e;for(let r=0;r<t.length;r++){let o=t[r];if(o.refresh)o.refresh();if(o.version!==i[r])return!0}return!1}function Qt(e){let t=e.deps;if(t.length===0)return;let i=e.depSlots;for(let r=0;r<t.length;r++){let o=t[r],s=i[r],{subs:l,subSlots:u}=o,c=l.pop(),f=u.pop();if(s<l.length)l[s]=c,u[s]=f,c.depSlots[f]=s;else if(s===0&&o.release!==void 0)o.release(o)}t.length=0,e.depVersions.length=0,i.length=0}function ht(e){St++;try{e()}finally{if(--St===0)ki()}}function j(e){let t=ve(e);return()=>t.dispose()}var zt=1,Yi=2;class zn{deps=ir;depVersions=Wn;depSlots=$n;runStart=0;owned=void 0;parent;context=void 0;#t=zt;#r;constructor(e,t){this.#r=e,this.parent=t}notify(){if((this.#t&(zt|Yi))===zt)this.#t|=Yi,bi.push(this)}validate(){if(this.#t&=~Yi,(this.#t&zt)!==0&&Hn(this))this.run()}run(){if(ft!==void 0)ft("run",this);ot(this),Qt(this);let e=Q,t=xe;this.runStart=++yi,Q=this,xe=this;try{this.#r()}catch(i){if(!_s(this.parent,i))throw i}finally{Q=e,xe=t}}dispose(){if((this.#t&zt)===0)return;this.#t&=~zt,ot(this),Qt(this)}}function ve(e){if(q!==void 0&&xe===void 0)q("W101",e);return Js(e)}function Js(e){let t=new zn(e,xe);if(rr(t),ft!==void 0)ft("effect",t);return t.run(),t}var Rn=Symbol("signal"),nr=Symbol("peek"),Nn=Object.create(Function.prototype,{value:{get(){return this()}},peek:{value(){return this(nr)}},[Rn]:{value:!0}}),Zs=Object.create(Nn,{value:{get(){return this()},set(e){this(e)}}});function hi(e,t=!1){let i={version:0,subs:wi,subSlots:tr,tracker:void 0,trackedAt:0},r=e,o=function(s){if(arguments.length>0){if(s===nr)return r;if(t)throw TypeError(Xs());if(!Object.is(r,s))r=s,gi(i);return}if(On(i),Q===void 0&&q!==void 0&&!t)Ys(o);return r};return Object.setPrototypeOf(o,Zs),o}var kt=1,Rt=2,Ji=4,mi=8;class Fn{version=0;subs=wi;subSlots=tr;tracker=void 0;trackedAt=0;deps=ir;depVersions=Wn;depSlots=$n;runStart=0;#t;#r=void 0;#e=kt;#i=void 0;constructor(e){this.#t=e}notify(){if((this.#e&kt)!==0)return;this.#e|=kt;let e=this.subs;for(let t=0;t<e.length;t++)e[t].notify()}refresh(){let e=this.#e;if((e&kt)===0)return;if(this.#e=e&~kt,(e&(Rt|Ji))===Rt&&!Hn(this))return;if(this.#e&=~Ji,ft!==void 0)ft("run",this);Qt(this);let t=Q,i=xe;this.runStart=++yi,Q=this,xe=void 0;let r;try{r=this.#t()}catch(o){this.#i=o,this.#e=(this.#e|Rt|mi)&~kt,this.version=++Qi;return}finally{Q=t,xe=i}if((this.#e&(Rt|mi))!==Rt||!Object.is(this.#r,r))this.#r=r,this.#e=(this.#e|Rt)&~mi,this.#i=void 0,this.version=++Qi}read(e){if(this.refresh(),!e)On(this);if((this.#e&mi)!==0)throw this.#i;return this.#r}dispose(){Qt(this),this.#e|=kt|Ji}}function Ks(e){let t=new Fn(e);if(rr(t),ft!==void 0)ft("computed",t,t);t.refresh();let i=function(r){return t.read(r===nr)};return Object.setPrototypeOf(i,Nn),i}var Gn=Symbol("mutable"),Qs=Symbol("shallow"),Xs=()=>Ht("E001","Cannot write a read-only signal. Create it with $(Mut(value)), or derive it with $(() => ...)."),En=(e,t,i)=>Ht(e,`Cannot ${t} the read-only store key "${String(i)}". Make it writable where the store is created: $(obj, "${String(i)}"), $(Mut(obj)) or Mut(value).`);function d(e){return{value:e,[Gn]:!0}}function el(e){return e!==null&&typeof e==="object"&&e[Qs]===!0}function ge(e){return e!==null&&typeof e==="object"&&e[Gn]===!0}function tl(e){return e!==null&&typeof e==="object"&&xi in e}function mt(e){return tl(e)?e[xi]:e}var er=Symbol("reactive-proxy"),xi=Symbol("raw"),Zi=Symbol("iterate"),Kt=Symbol("items");function qn(e){if(Q!==void 0&&vi(e))e[Kt]}var il={push:!0,pop:!0,shift:!0,unshift:!0,splice:!0,sort:!0,reverse:!0,fill:!0,copyWithin:!0};function rl(e){return function(...t){let i=Q;Q=void 0,St++;try{return e.apply(this,t)}finally{if(Q=i,--St===0)ki()}}}function Ln(e){if(e.length===1){gi(e[0]);return}St++;try{for(let t=0;t<e.length;t++)gi(e[t])}finally{if(--St===0)ki()}}function vi(e){return e!==null&&typeof e==="object"&&er in e}function Ki(e,t){return typeof e==="boolean"?e:e.has(t)}var An=new WeakMap;class jn{#t=void 0;#r=void 0;#e;#i;constructor(e,t){this.#e=e,this.#i=t}#o(e){let t=Q;if(t===void 0)return;let i=this.#t??=new Map,r=i.get(e);if(r===void 0)r={version:0,subs:wi,subSlots:tr,tracker:void 0,trackedAt:0},i.set(e,r);Dn(t,r)}#n(e,t,i){let r=An.get(t);if(r!==void 0){let s=i?r.mutable:r.readonly;if(s!==void 0)return s}else r={},An.set(t,r);let o=Xt(e,i);if(i)r.mutable=o;else r.readonly=o;return o}get(e,t,i){if(t===xi||t==="$raw")return e;if(t===er)return!0;if(t===Kt){if(this.#e)this.#o(Kt);return}let r=Reflect.get(e,t,i);if(this.#e&&typeof r==="function"&&il[t]===!0)return(this.#r??={})[t]??=rl(r);if(this.#o(t),ge(r)){let o=r.value;if(o!==null&&typeof o==="object")return this.#n(o,r,!0);return o}if(r!==null&&typeof r==="object"&&!vi(r)&&!wt(r))return this.#n(r,r,Ki(this.#i,t));return r}set(e,t,i,r){let o=Ki(this.#i,t),s=Reflect.get(e,t,r);if(!o&&ge(s)){if(s.value===null||typeof s.value!=="object")this.#a(t),o=!0}if(!o)throw TypeError(En("E002","write",t));let l=mt(i),u=s!==void 0||Object.prototype.hasOwnProperty.call(e,t);if(u&&Object.is(s,l))return!0;let c=this.#e,f=c?e.length:0;Reflect.set(e,t,l,r);let g=this.#t;if(g===void 0)return!0;let x=g.get(t);if(u&&!c){if(x)gi(x);return!0}let m=[];if(x)m.push(x);if(!u){let b=g.get(Zi);if(b)m.push(b)}if(c){let b=g.get(Kt);if(b)m.push(b);let w=e.length;if(t!=="length"&&w!==f){let E=g.get("length");if(E)m.push(E)}else if(t==="length"&&w<f)for(let E=w;E<f;E++){let k=g.get(String(E));if(k)m.push(k)}}if(m.length>0)Ln(m);return!0}#a(e){if(this.#i===!1)this.#i=new Set;if(this.#i instanceof Set)this.#i.add(e)}has(e,t){if(t===er||t===xi||t==="$raw")return!0;return this.#o(t),Reflect.has(e,t)}ownKeys(e){if(this.#o(Zi),Array.isArray(e))this.#o("length");return Reflect.ownKeys(e)}deleteProperty(e,t){let i=Ki(this.#i,t);if(!i){let l=Reflect.get(e,t);if(ge(l)){if(l.value===null||typeof l.value!=="object")this.#a(t),i=!0}}if(!i)throw TypeError(En("E003","delete",t));let r=Reflect.has(e,t),o=Reflect.deleteProperty(e,t),s=this.#t;if(r&&o&&s!==void 0){let l=[],u=s.get(t);if(u)l.push(u);let c=s.get(Zi);if(c)l.push(c);if(this.#e){let f=s.get(Kt);if(f)l.push(f)}if(l.length>0)Ln(l)}return o}}function Xt(e,t=!1){if(t===!1||t instanceof Set&&t.size===0){let o=!1;for(let s in e)if(ge(e[s])){o=!0;break}if(Array.isArray(e)&&!o){for(let s=0;s<e.length;s++)if(ge(e[s])){o=!0;break}}if(!o){if(Array.isArray(e))for(let s=0;s<e.length;s++){let l=e[s];if(l&&typeof l==="object"&&!ge(l)&&!vi(l)&&!wt(l))e[s]=Xt(l,!1)}else for(let s in e){let l=e[s];if(l&&typeof l==="object"&&!ge(l)&&!vi(l)&&!wt(l))e[s]=Xt(l,!1)}Object.freeze(e)}}return new Proxy(e,new jn(Array.isArray(e),t))}function a(e,...t){if(typeof e==="function")return Ks(e);if(el(e))return hi(e.value,!1);if(e!==null&&typeof e==="object"&&!ge(e)){if(wt(e))return hi(e,!0);return Xt(e,new Set(t))}if(ge(e)){if(typeof e.value==="object"&&e.value!==null&&!wt(e.value))return Xt(e.value,!0);return hi(e.value,!1)}return hi(e,!0)}function B(e){return typeof e==="function"&&e[Rn]===!0}function ti(e,t=document){let i;try{i=t.querySelector(e)}catch(r){return rt({kind:"invalid-selector",selector:e,cause:r})}return i!==null?ct(i):rt({kind:"not-found",selector:e})}function nt(e,t=document){try{return ct(Array.from(t.querySelectorAll(e)))}catch(i){return rt({kind:"invalid-selector",selector:e,cause:i})}}var Fe=0;var he="http://www.w3.org/1999/xhtml",C;function ar(e){let t=C;return C=e,t}var ii=[];function Ye(e){ii.push(e)}function Je(){ii.pop()}function V(){let e=ii[ii.length-1];if(e!==void 0)return e;if(q!==void 0)q("W103");return document.body}function ri(){return ii.length>0}function Un(e){let t=C!==void 0?C.region(e):null;if(t!==null)return t;let i=V(),r=document.createComment(e),o=document.createComment(`/${e}`);return i.appendChild(r),i.appendChild(o),{start:r,end:o,cursor:void 0}}function Ft(e){let t=e.cursor;if(t===void 0)return;if(e.cursor=void 0,C!==void 0)C.leave(t,e.start);else Si(e)}function Si(e){if(e.cursor!==void 0){if(C!==void 0)return;e.cursor=void 0}let t=e.end.parentNode;if(!t)return;if(t.firstChild===e.start&&t.lastChild===e.end&&t.nodeType===1){if(e.start.nextSibling===e.end)return;t.textContent="",t.appendChild(e.start),t.appendChild(e.end);return}let i=e.start.nextSibling;while(i&&i!==e.end){let r=i.nextSibling;t.removeChild(i),i=r}}function Vn(e,t){let i=document.createDocumentFragment();if(t!==void 0&&t.cursor!==void 0)C?.enter(i,t.cursor);Ye(i);try{return{frag:i,result:Tt(e)}}finally{if(Je(),t!==void 0)Ft(t)}}var sr=new Int32Array(0),lr=new Int32Array(0),ur=new Uint32Array(0),dr=!1;function nl(e,t){let i=t+31>>>5,r=!dr,o,s,l;if(r){if(dr=!0,sr.length<t)sr=new Int32Array(t);if(lr.length<t)lr=new Int32Array(t);if(ur.length<i)ur=new Uint32Array(i);o=sr,s=lr,l=ur,l.fill(0,0,i)}else o=new Int32Array(t),s=new Int32Array(t),l=new Uint32Array(i);try{let u=0;for(let f=0;f<t;f++){let g=e[f];if(g<0)continue;let x=0,m=u;while(x<m){let b=x+m>>>1;if(e[o[b]]<g)x=b+1;else m=b}if(s[f]=x>0?o[x-1]:-1,o[x]=f,x===u)u++}let c=u>0?o[u-1]:-1;while(c>=0)l[c>>>5]|=1<<(c&31),c=s[c];return l}finally{if(r)dr=!1}}function J(e,t,i){let r=Un("Show");if(q!==void 0&&!or(e))q("W107","Show");let o=i===void 0?void 0:t,s=i??t,l=typeof s==="function"?s:s.then,u=typeof s==="function"?void 0:s.else,c=(x)=>o?!!o(x):!!x,f,g=a(()=>{let x=e();return f=x,c(x)});ve(()=>{let x=g.value;if(Si(r),!x){if(u)r.end.parentNode?.insertBefore(Vn(u,r).frag,r.end);else Ft(r);return}let m={last:f,retired:!1};N(()=>{m.retired=!0});let b=a(()=>{if(m.retired)return m.last;let w=e();if(c(w))m.last=w;return m.last});r.end.parentNode?.insertBefore(Vn(()=>l(b),r).frag,r.end)})}var cr=new WeakMap,al=0;function fr(e,t,i){if(i)return i(e,t);if(typeof e==="object"&&e!==null){if(!cr.has(e))cr.set(e,al++);return`_o:${cr.get(e)}`}return`${typeof e}:${e}`}function Ee(e,t,i){let r=Un("Each"),o=[],s=new Map,l=0;N(()=>{for(let b of o)ot(b)});let u=(b)=>{console.warn(Ht("W001",`Each got the key "${String(b)}" twice, so the duplicate is rendered unkeyed. Return a unique id from the key function, or remove duplicates.`))},c=(b)=>{let w=b.first;if(w===null)return;let E=w.parentNode;if(E===null)return;let k=b.last;if(w===k){E.removeChild(w);return}let T=w;while(T!==null){let P=T===k?null:T.nextSibling;E.removeChild(T),T=P}},f=(b,w,E)=>{let k=b.first;if(k===null)return;let T=b.last;if(k===T){w.insertBefore(k,E);return}let P=k;while(P!==null){let S=P===T?null:P.nextSibling;w.insertBefore(P,E),P=S}},g=(b,w,E,k,T,P)=>{let S={owned:void 0,parent:P,context:void 0,key:k,item:b,raw:w,first:null,last:null,seenAt:l},W=T.lastChild;Nt(S,()=>Tt(()=>t(b,E)));let O=W===null?T.firstChild:W.nextSibling;return S.first=O,S.last=O===null?null:T.lastChild,S},x=(b,w,E,k,T,P)=>{let S={owned:void 0,parent:T,context:void 0,key:k,item:b,raw:w,first:null,last:null,seenAt:l},W=document.createDocumentFragment(),O=P?r.cursor:void 0;if(O!==void 0)C?.enter(W,O);Ye(W);try{Nt(S,()=>Tt(()=>t(b,E)))}finally{Je()}let te=O!==void 0?O.first:null,le=W.firstChild;if(S.first=te??le,le!==null)S.last=W.lastChild;else if(te!==null)S.last=O!==void 0&&O.next!==null?O.next.previousSibling:r.end.previousSibling;let ue=le!==null&&le===W.lastChild?le:le!==null?W:null;return{node:S,pending:ue}};if(q!==void 0&&!or(()=>(typeof e==="function"?e():e).length))q("W107","Each");ve(()=>{let b=typeof e==="function"&&!Array.isArray(e)?e():e;qn(b),Tt(()=>m(b))});function m(b){let w=++l,E=ei(),k=mt(b),T=k!==b,P=k.length,S=o.length,W=(v,M,A)=>i?i(M,A):fr(v,A,void 0),O=(v,M)=>T&&(i!==void 0||ge(v))?b[M]:v,te=(v,M,A)=>{if(T&&ge(M)){let H=b[A];return fr(H,A,i)===v.key&&(!i||v.item===H)}if(i)return v.raw===M&&fr(v.item,A,i)===v.key;if(typeof M==="object"&&M!==null)return v.raw===M;return`${typeof M}:${String(M)}`===v.key},le=(v,M,A)=>{let H=Array(M),K=document.createDocumentFragment();Ye(K);try{for(let ke=0;ke<M;ke++){let Se=v+ke,dt=mt(k[Se]),ji=T?b[Se]:dt,Dt=W(T&&ge(dt)?ji:dt,ji,Se),Pn=s.get(Dt);if(Pn!==void 0&&Pn.seenAt===w)u(Dt),Dt=Symbol();let Mn=g(ji,dt,Se,Dt,K,E);if(H[ke]=Mn,typeof Dt!=="symbol")s.set(Dt,Mn)}}finally{Je()}let Y=r.end.parentNode;if(Y!==null)Y.insertBefore(K,A);return H};if(P===0){if(Ft(r),S>0){for(let v=0;v<S;v++)ot(o[v]);Si(r),o=[],s.clear()}return}if(S===0){if(r.cursor!==void 0){let v=Array(P),M=Array(P);for(let H=0;H<P;H++){let K=mt(k[H]),Y=T?b[H]:K,ke=W(T&&ge(K)?Y:K,Y,H),Se=s.get(ke);if(Se!==void 0&&Se.seenAt===w)u(ke),ke=Symbol();let dt=x(Y,K,H,ke,E,!0);if(v[H]=dt.node,M[H]=dt.pending,typeof ke!=="symbol")s.set(ke,dt.node)}Ft(r);let A=r.end.parentNode;if(A!==null){let H=r.end;for(let K=0;K<P;K++){let Y=M[K];if(Y!==null)A.insertBefore(Y,H)}}o=v}else Ft(r),o=le(0,P,r.end);return}Ft(r);let ue=r.end.parentNode,F=0,I=0,z=S-1,ae=P-1;while(F<=z&&I<=ae){let v=o[F],M=mt(k[I]);if(te(v,M,I)){v.seenAt=w,F++,I++;continue}let A=o[z],H=mt(k[ae]);if(te(A,H,ae)){A.seenAt=w,z--,ae--;continue}if(F<z&&I<ae&&ue!==null&&v.first!==null&&v.last!==null&&A.first!==null&&A.last!==null&&te(v,H,ae)&&te(A,M,I)){if(v.last.nextSibling===A.first)f(A,ue,v.first);else{let Y=A.last.nextSibling;f(A,ue,v.first),f(v,ue,Y)}o[F]=A,o[z]=v,v.seenAt=w,A.seenAt=w,F++,I++,z--,ae--;continue}break}if(F>z&&I>ae)return;if(I>ae){for(let v=F;v<=z;v++){let M=o[v];if(ot(M),c(M),s.get(M.key)===M)s.delete(M.key)}o.splice(F,z-F+1);return}if(F>z){let v=F<S?o[F].first??r.end:r.end;o.splice(F,0,...le(I,ae-I+1,v));return}let R=z-F+1,_=ae-I+1,de=Array(_),Ie=Array(_),yt=new Int32Array(_),Zt=0,Ot=new Map;for(let v=0;v<R;v++)Ot.set(o[F+v],v);for(let v=0;v<_;v++){let M=I+v,A=mt(k[M]),H=O(A,M),K=W(T&&ge(A)?H:A,H,M),Y=s.get(K);if(Y!==void 0&&Y.seenAt===w){u(K);let Se=x(T?b[M]:A,A,M,Symbol(),E,!1);de[v]=Se.node,Ie[v]=Se.pending,yt[v]=-1;continue}let ke=Y!==void 0?Ot.get(Y):void 0;if(Y!==void 0&&ke!==void 0&&(!i||Y.raw===A))Y.seenAt=w,de[v]=Y,Ie[v]=null,yt[v]=ke,Zt++;else{let Se=x(T?b[M]:A,A,M,K,E,!1);de[v]=Se.node,Ie[v]=Se.pending,yt[v]=-1,s.set(K,Se.node)}}if(Zt===0&&F===0&&z===S-1){for(let v=0;v<S;v++)ot(o[v]);if(Si(r),s.clear(),ue!==null){let v=document.createDocumentFragment();for(let M=0;M<_;M++){let A=Ie[M];if(A!==null)v.appendChild(A)}ue.insertBefore(v,r.end)}for(let v=0;v<_;v++){let M=de[v];if(typeof M.key!=="symbol")s.set(M.key,M)}o=de;return}for(let v=0;v<R;v++){let M=o[F+v];if(M.seenAt===w)continue;if(ot(M),c(M),s.get(M.key)===M)s.delete(M.key)}for(let v=0;v<_;v++){let M=de[v];if(Ie[v]!==null&&typeof M.key!=="symbol")s.set(M.key,M)}if(ue!==null){let v=z+1<S?o[z+1].first??r.end:r.end;if(Zt===0){let M=document.createDocumentFragment();for(let A=0;A<_;A++){let H=Ie[A];if(H!==null)M.appendChild(H)}ue.insertBefore(M,v)}else{let M=nl(yt,_),A=v;for(let H=_-1;H>=0;H--){let K=de[H],Y=Ie[H];if(Y!==null)ue.insertBefore(Y,A);else if((M[H>>>5]&1<<(H&31))===0)f(K,ue,A);if(K.first!==null)A=K.first}}}let pi=Array(P);for(let v=0;v<F;v++)pi[v]=o[v];for(let v=0;v<_;v++)pi[F+v]=de[v];for(let v=z+1;v<S;v++)pi[ae+1+(v-(z+1))]=o[v];o=pi}}var sl=new Set(["click","dblclick","input","change","keydown","keyup","keypress","mousedown","mouseup","mouseover","mouseout","mousemove","touchstart","touchend","touchmove","focusin","focusout","submit"]),Yn=Symbol("fia.click"),pr=Symbol("fia.handlers"),_n=new Set;function ll(e){let t=e.type,i=t==="click",r=e.composedPath(),o=!1;try{for(let s=0;s<r.length;s++){let l=r[s];if(!(l instanceof Element))continue;let u=l,c=i?u[Yn]:u[pr]?.[t];if(!c)continue;if(Object.defineProperty(e,"currentTarget",{configurable:!0,value:l}),o=!0,c(e),e.cancelBubble)break}}finally{if(o)delete e.currentTarget}}function Ci(e,t,i){if(Fe)return;if(sl.has(t)){if(!_n.has(t))document.addEventListener(t,ll,{capture:!1,passive:!1}),_n.add(t);let r=e;if(t==="click")r[Yn]=i;else{let o=r[pr];if(!o)o={},r[pr]=o;o[t]=i}}else e.addEventListener(t,i)}function ul(e,t){if(Fe)return;let i=ei(),r=!1;if(i)N(()=>r=!0);let o=()=>{if(r)return;r=!0;let s=()=>{for(let l of t){let u=l();if(typeof u==="function")N(u)}};if(i)Nt(i,()=>Ct(s));else Ct(s)};queueMicrotask(()=>{if(r)return;if(e.isConnected)o();else requestAnimationFrame(o)})}var bt=void 0,dl=(e)=>{if(bt===null)bt=[e];else if(bt!==void 0)bt.push(e)};function Le(e,t,i=e){let r=bt;bt=null,Ye(i);let o;try{t(e,dl),o=bt}finally{bt=r,Je()}if(o!==null)ul(e,o)}function pe(e){return(t,i)=>{let r=C!==void 0?C.claim(e,he):null,o=r??document.createElement(e),s,l;if(t===void 0);else if(ye(t))l=t;else if(ie(t)){if(s=t,i!==void 0)l=i}if(s)X(o,s);if(l)Le(o,l);if(r===null)V().appendChild(o);else C?.close(o);return o}}function ee(e){return(t,i,r)=>{let o=C!==void 0?C.claim(e,he):null,s=o??document.createElement(e),l,u,c;if(t===void 0);else if(at(t)){if(l=t,i===void 0);else if(ye(i))c=i;else if(ie(i)){if(u=i,r!==void 0)c=r}}else if(ye(t))c=t;else if(ie(t)){if(u=t,i!==void 0&&ye(i))c=i}if(l!==void 0)Ge(s,l);if(u)X(s,u);if(c)Le(s,c);if(o===null)V().appendChild(s);else C?.close(s);return s}}function Ti(e){return(t,i,r)=>{let o=C!==void 0?C.claim(e,he):null,s=o??document.createElement(e),l,u,c,f;if(t===void 0);else if(at(t)){l=t;let g=r;if(typeof i==="function")g=i;else if(ie(i))c=i;if(g!==void 0)if(Jn(g)){if(q!==void 0)q("W105");f=g}else u=g}else if(ye(t))f=t;else if(ie(t)){if(c=t,i!==void 0&&ye(i))f=i}if(l!==void 0)Ge(s,l);if(c)X(s,c);if(u)Ci(s,"click",u);if(f)Le(s,f);if(o===null)V().appendChild(s);else C?.close(s);return s}}function oi(e){return(t)=>{let i=C!==void 0?C.claim(e,he):null,r=i??document.createElement(e);if(t)X(r,t);if(i===null)V().appendChild(r);else C?.close(r);return r}}function Zn(){return(e,t,i)=>{let r=C!==void 0?C.claim("img",he):null,o=r??document.createElement("img"),s,l,u;if(e===void 0);else if(typeof e==="string"){if(s=e,t===void 0);else if(typeof t==="string"){if(l=t,i!==void 0)u=i}else if(ie(t))u=t}else if(ie(e))u=e;if(s!==void 0){if(r!==null)C?.attr(o,"src");o.src=s}if(l!==void 0){if(r!==null)C?.attr(o,"alt");o.alt=l}if(u)X(o,u);if(r===null)V().appendChild(o);else C?.close(o);return o}}function Kn(){let e=pe("select");return(t,i)=>{if(t===void 0||!ie(t))return e(t,i);let{value:r,...o}=t;if(r===null||r===void 0)return e(t,i);return e(o,(s,l)=>{let u=C!==void 0&&C.keep(s,"value");if(i!==void 0)i(s,l);cl(s,r,u)})}}function cl(e,t,i){let r="",o,s=()=>{if(o!==void 0&&e.contains(o))r=o.value;if(e.value=r,Fe)for(let c of Array.from(e.options))c.toggleAttribute("selected",c.selected)},l=(c)=>{r=i?e.value:String(c??""),i=!1,o=void 0,s()};if(B(t))ve(()=>l(t.value));else l(t);if(e.multiple)return;e.addEventListener("change",()=>{r=e.value,o=e.options[e.selectedIndex]});let u=e.ownerDocument.defaultView?.MutationObserver;if(u!==void 0)new u(s).observe(e,{childList:!0,subtree:!0,characterData:!0,attributeFilter:["value"]})}function Qn(){return(e,t,i)=>{let r=C!==void 0?C.claim("a",he):null,o=r??document.createElement("a"),s,l,u,c;if(e===void 0);else if(typeof e==="string"){if(s=e,t===void 0);else if(at(t)){if(l=t,i!==void 0)u=i}else if(ie(t))u=t}else if(ye(e))c=e;else if(ie(e)){if(u=e,t!==void 0&&ye(t))c=t}if(s!==void 0){if(r!==null)C?.attr(o,"href");o.href=s}if(l!==void 0)Ge(o,l);if(u)X(o,u);if(c)Le(o,c);if(r===null)V().appendChild(o);else C?.close(o);return o}}var me=new WeakMap,Gt=[],Pt=new WeakMap;function ni(e,t){return{next:e===null||t===null?null:e,last:t,first:null,dead:!1}}function hr(){return ri()?me.get(V()):void 0}function ai(e,t){e.next=t===e.last?null:t.nextSibling}var ia=(e)=>e.nodeType===3&&e.data.trim()==="",mr=(e,t)=>e.nodeType===8&&e.data===t;function Xn(e){let t=e.next;while(t!==null)if(mr(t,"Portal")){let i=0;for(;;){let r=t;if(mr(r,"Portal"))i++;else if(mr(r,"/Portal"))i--;if(ai(e,r),r.parentNode?.removeChild(r),t=e.next,i===0||t===null)break}}else if(ia(t))ai(e,t),t.parentNode?.removeChild(t),t=e.next;else break;return t}function ra(e){let t=e.next,i=null,r=0;while(t!==null){let o=t===e.last?null:t.nextSibling;if(t.nodeType===8){let s=t.data;if(s==="Portal")r++;else if(s==="/Portal"&&r>0)r--;else if(r===0&&i===null)i=t}else if(t.nodeType===1&&t.localName==="script"){t=o;continue}else if(r===0&&i===null&&!ia(t))i=t;t.parentNode?.removeChild(t),t=o}return e.next=null,i}function br(e,t){if(q!==void 0)q("W108",t);ra(e),e.dead=!0}function ea(e,t){if(e.dead||e.next===null)return;if(ra(e)!==null&&q!==void 0)q("W108",t)}var ta={claim(e,t){let i=hr();if(i===void 0||i.dead)return null;let r=Xn(i);if(r!==null&&r.nodeType===1&&r.localName===e&&r.namespaceURI===t){if(ai(i,r),i.first===null)i.first=r;if(e==="template"){let s=r.content,l=ni(s.firstChild,s.lastChild);me.set(r,l),me.set(s,l)}else me.set(r,e==="textarea"?ni(null,null):ni(r.firstChild,r.lastChild));let o=r;if(t===he&&o.attributes.length>0){let s=new Map;for(let l of Array.from(o.attributes))s.set(l.name,l.value);Pt.set(o,s)}return o}return br(i,r),null},close(e){let t=me.get(e);if(t===void 0)return;if(me.delete(e),e.localName==="template")me.delete(e.content);let i=Pt.get(e);if(i!==void 0){Pt.delete(e);for(let[r,o]of i)if(e.getAttribute(r)===(o??""))e.removeAttribute(r)}if(t.next!==null&&t.next.parentNode!==e)t.next=null;ea(t,e)},attr(e,t){let i=Pt.get(e);if(i===void 0||typeof i.get(t)!=="string")return;if(t==="style")e.setAttribute(t,""),i.set(t,null);else i.delete(t)},text(e,t){let i=me.get(e);if(i===void 0||i.dead)return!1;if(e.localName==="textarea")return e.textContent===t;if(t==="")return!0;let r=i.next;if(r!==null&&r.nodeType===3&&r.data===t)return ai(i,r),!0;return br(i,e),!1},keep(e,t){if(!me.has(e))return!1;if(e.localName==="select"){let{options:r,selectedIndex:o}=e,s=r[o];if(s===void 0||s.hasAttribute("selected")||e.querySelector("option[selected]")===null)return!1;return Gt.push([e,"input"],[e,"change"]),!0}let i=e;if(t==="value"?"defaultValue"in i&&i.value!==i.defaultValue:i.checked!==i.defaultChecked)return Gt.push([e,t==="value"?"input":"change"]),!0;return!1},region(e){let t=hr();if(t===void 0||t.dead)return null;let i=Xn(t);if(i!==null&&i.nodeType===8&&i.data===e&&i!==t.last){let r=`/${e}`,o=0,s=i.nextSibling;while(s!==null){if(s.nodeType===8){let l=s.data;if(l===e)o++;else if(l===r&&o--===0)break}if(s===t.last){s=null;break}s=s.nextSibling}if(s!==null){let l=s;if(ai(t,l),t.first===null)t.first=i;let u=i.nextSibling===l?null:i.nextSibling;return{start:i,end:l,cursor:ni(u,u===null?null:l.previousSibling)}}}return br(t,i),null},enter(e,t){t.first=null,me.set(e,t)},share(e,t){let i=t===void 0?hr():me.get(t);if(i!==void 0)me.set(e,i)},leave(e,t){ea(e,t)}};function gr(e,t){let i=me,r=Gt,o=Pt;me=new WeakMap,Gt=[],Pt=new WeakMap,me.set(e,ni(e.firstChild,e.lastChild));let s=ar(ta),l=Gt,u;try{u=t(),ta.close(e)}finally{ar(s),me=i,Gt=r,Pt=o}for(let[c,f]of l)c.dispatchEvent(new Event(f,{bubbles:!0}));return u}var fl="data-fia-head",oa="data-fia-hydrate",na,aa,sa=[],xr;function la(e){switch(e.localName){case"title":case"base":return e.localName;case"meta":{if(e.hasAttribute("charset"))return"meta charset";let t=e.getAttribute("media"),i=t!==null?` media=${t.toLowerCase()}`:"";for(let r of["name","property","http-equiv","itemprop"]){let o=e.getAttribute(r);if(o!==null)return`meta ${r}=${o.toLowerCase()}${i}`}return}case"link":{let t=e.getAttribute("rel");if(t===null)return;let i=t.toLowerCase();if(i==="canonical")return"link canonical";return`link ${i} ${e.getAttribute("href")??""} ${e.getAttribute("sizes")??""}`}default:return}}function pl(e,t){if(e===void 0)return{props:void 0,children:void 0};if(ye(e))return{props:void 0,children:e};if(ie(e))return{props:e,children:t};return{props:void 0,children:void 0}}function hl(e,t){na?.();let i=document.documentElement;return na=pt((r)=>{if(e)X(i,e);if(t)Le(i,t);return r}),i}function ml(e,t){xr?.();let i=document.body,r=()=>pt((o)=>{if(e)X(i,e);if(t)Le(i,t);return o});if(i.hasAttribute(oa))i.removeAttribute(oa),xr=gr(i,r);else i.replaceChildren(),xr=r();return i}function bl(e,t){aa?.();for(let l of sa)l.parentNode?.removeChild(l);let i=document.head;for(let l of Array.from(i.querySelectorAll(`[${fl}]`)))l.remove();let r=new Set(Array.from(i.childNodes));aa=pt((l)=>{if(e)X(i,e);if(t)Le(i,t);return l});let o=Array.from(i.childNodes).filter((l)=>!r.has(l)),s=new Set;for(let l of o){if(!(l instanceof Element))continue;let u=la(l);if(u!==void 0)s.add(u)}if(s.size>0)for(let l of r){if(!(l instanceof Element))continue;let u=la(l);if(u!==void 0&&s.has(u))l.remove()}return sa=o,i}function gl(e){if(!ri())return!0;return e!=="html"&&V()===document.documentElement}function vr(e,t){let i=pe(e);return(r,o)=>{if(!gl(e))return i(r,o);let{props:s,children:l}=pl(r,o);return t(s,l)}}function ua(){return vr("html",hl)}function da(){return vr("body",ml)}function ca(){return vr("head",bl)}function fa(e){let t="";for(let i in e){let r=e[i];if(typeof r!=="object"||r===null)continue;let o="",s="";for(let l in r){let u=r[l];if(u===null||u===void 0)continue;if(typeof u==="object"&&!yr(u))s+=fa({[l]:u});else o+=`${wr(l)}:${Pi(l,u)};`}t+=`${i}{${o}${s}}`}return t}function xl(e){return JSON.stringify(e).replace(/</g,"\\u003c")}function vl(e){for(let t in e){let i=e[t];if(i!==null&&typeof i==="object"&&!Array.isArray(i)&&!B(i))return!0}return!1}function pa(e,t){let i=C!==void 0?C.claim(e,he):null,r=i??document.createElement(e);if(t(r,i!==null),i===null)V().appendChild(r);else C?.close(r);return r}function ha(){return(e,t)=>pa("style",(i)=>{if(e===void 0)return;if(at(e)){if(Ge(i,e),t)X(i,t)}else if(typeof e==="object"&&e!==null&&!Array.isArray(e))if(vl(e)){if(Ge(i,fa(e)),t)X(i,t)}else X(i,e)})}function ma(){return(e,t)=>pa("script",(i)=>{if(at(e)){if(Ge(i,e),t&&ie(t))X(i,t)}else if(ie(e)){if(X(i,e),t!==void 0)Ge(i,xl(t))}})}function at(e){return typeof e==="string"||typeof e==="number"||B(e)}function Jn(e){return typeof e==="function"&&!B(e)&&e.length>=2}var yl={className:"class",htmlFor:"for",httpEquiv:"http-equiv",acceptCharset:"accept-charset",accessKey:"accesskey",autoCapitalize:"autocapitalize",autoComplete:"autocomplete",autoFocus:"autofocus",autoPlay:"autoplay",colSpan:"colspan",contentEditable:"contenteditable",crossOrigin:"crossorigin",dateTime:"datetime",defaultChecked:"checked",defaultValue:"value",encType:"enctype",enterKeyHint:"enterkeyhint",fetchPriority:"fetchpriority",formAction:"formaction",formEnctype:"formenctype",formMethod:"formmethod",formNoValidate:"formnovalidate",formTarget:"formtarget",hrefLang:"hreflang",imageSizes:"imagesizes",imageSrcset:"imagesrcset",inputMode:"inputmode",isMap:"ismap",maxLength:"maxlength",minLength:"minlength",noModule:"nomodule",noValidate:"novalidate",playsInline:"playsinline",readOnly:"readonly",referrerPolicy:"referrerpolicy",rowSpan:"rowspan",srcDoc:"srcdoc",srcLang:"srclang",srcSet:"srcset",tabIndex:"tabindex",useMap:"usemap",itemScope:"itemscope",itemType:"itemtype",itemId:"itemid",itemProp:"itemprop",itemRef:"itemref",popoverTarget:"popovertarget",popoverTargetAction:"popovertargetaction",shadowRootMode:"shadowrootmode",shadowRootDelegatesFocus:"shadowrootdelegatesfocus",shadowRootClonable:"shadowrootclonable",shadowRootCustomElementRegistry:"shadowrootcustomelementregistry",shadowRootSerializable:"shadowrootserializable",controlsList:"controlslist",disablePictureInPicture:"disablepictureinpicture",disableRemotePlayback:"disableremoteplayback",allowFullscreen:"allowfullscreen",attributionSrc:"attributionsrc",elementTiming:"elementtiming"},wl={value:!0,checked:!0,selected:!0,muted:!0,currentTime:!0,volume:!0,indeterminate:!0,defaultValue:!0,defaultChecked:!0,textContent:!0,innerText:!0};function kl(e){return wl[e]===!0}function Sl(e,t,i){switch(t){case"value":if("value"in e){let r=String(i??"");if(Fe&&"defaultValue"in e)e.defaultValue=r;if(C!==void 0&&C.keep(e,"value"))break;e.value=r}break;case"checked":if("checked"in e){if(Fe)e.defaultChecked=Boolean(i);if(C!==void 0&&C.keep(e,"checked"))break;e.checked=Boolean(i)}break;case"selected":if("selected"in e){if(Fe)e.toggleAttribute("selected",Boolean(i));e.selected=Boolean(i)}break;case"muted":if("muted"in e)e.muted=Boolean(i);break;case"currentTime":if("currentTime"in e)e.currentTime=Number(i??0);break;case"volume":if("volume"in e)e.volume=Number(i??1);break;case"indeterminate":if("indeterminate"in e)e.indeterminate=Boolean(i);break;case"defaultValue":if("defaultValue"in e)e.defaultValue=String(i??"");break;case"defaultChecked":if("defaultChecked"in e)e.defaultChecked=Boolean(i);break;case"textContent":Mi(e,String(i??""));break;case"innerText":{let r=String(i??"");if(C===void 0||!C.text(e,r))e.innerText=r;break}}}var Cl=new Set(["draggable","spellcheck"]);function ba(e){let t=yl[e];if(t!==void 0)return t;if(e.length>4&&e.startsWith("aria")){let i=e.charCodeAt(4);if(i>=65&&i<=90)return"aria-"+e.slice(4).toLowerCase()}return e}function kr(e,t,i){if(C!==void 0)C.attr(e,t==="className"||t==="classList"?"class":ba(t));if(t==="class"||t==="className"||t==="classList")xa(e,i);else if(t==="style")Ml(e,i);else if(kl(t))Sl(e,t,i);else{let r=ba(t);if(i===null||i===void 0)e.removeAttribute(r);else if(typeof i==="boolean")if(Cl.has(r)||r.startsWith("aria-"))e.setAttribute(r,String(i));else if(i)e.setAttribute(r,"");else e.removeAttribute(r);else e.setAttribute(r,String(i))}}function X(e,t){for(let i in t){let r=t[i];if(r===null||r===void 0)continue;if(typeof r!=="function")kr(e,i,r);else if(i.length>2&&i.charCodeAt(0)===111&&i.charCodeAt(1)===110){let o=i.slice(2).toLowerCase();Ci(e,o,r)}else if(B(r))if(i==="textContent")ve(()=>Mi(e,String(r.value??"")));else if(i==="class"||i==="className")Tl(e,r);else ve(()=>kr(e,i,r.value));else kr(e,i,r)}}function Tl(e,t){let i="",r=!0;ve(()=>{let o=t.value;if(r&&C!==void 0)r=!1,C.attr(e,"class"),i=e.className;if(o===null||o===void 0||o===!1){if(i!==""||e.hasAttribute("class"))i="",e.removeAttribute("class");return}if(typeof o==="object"){xa(e,o),i=e.className;return}let s=o?String(o):"";if(s!==i)if(i=s,s==="")e.removeAttribute("class");else e.className=s})}function xa(e,t){if(t===null||t===void 0||t===!1)e.removeAttribute("class");else if(typeof t==="string"){if(t!==""||e.hasAttribute("class"))e.className=t}else if(Array.isArray(t))e.className=t.filter(Boolean).join(" ");else if(typeof t==="object"&&t!==null){let i=!1;for(let o in t)if(B(t[o])){i=!0;break}let r=()=>{let o=[];for(let s in t){let l=t[s];if(B(l)?l.value:l)o.push(s)}e.className=o.join(" ")};if(i)ve(r);else r()}}function yr(e){return typeof e==="object"&&e!==null&&"type"in e&&typeof e.type==="string"}function Sr(e){switch(e.type){case"rgb":return e.a!==void 0?`rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})`:`rgb(${e.r}, ${e.g}, ${e.b})`;case"hsl":return e.a!==void 0?`hsla(${e.h}, ${e.s}%, ${e.l}%, ${e.a})`:`hsl(${e.h}, ${e.s}%, ${e.l}%)`;case"hwb":return e.a!==void 0?`hwb(${e.h} ${e.w}% ${e.b}% / ${e.a})`:`hwb(${e.h} ${e.w}% ${e.b}%)`;case"oklch":return e.a!==void 0?`oklch(${e.l}% ${e.c} ${e.h} / ${e.a})`:`oklch(${e.l}% ${e.c} ${e.h})`;case"lab":return e.alpha!==void 0?`lab(${e.l}% ${e.a} ${e.b} / ${e.alpha})`:`lab(${e.l}% ${e.a} ${e.b})`;case"lch":return e.alpha!==void 0?`lch(${e.l}% ${e.c} ${e.h} / ${e.alpha})`:`lch(${e.l}% ${e.c} ${e.h})`;case"oklab":return e.alpha!==void 0?`oklab(${e.l}% ${e.a} ${e.b} / ${e.alpha})`:`oklab(${e.l}% ${e.a} ${e.b})`;case"hex":return e.value;case"color":{let t=e.components.join(" ");return e.alpha!==void 0?`color(${e.space} ${t} / ${e.alpha})`:`color(${e.space} ${t})`}case"color-mix":{let t=typeof e.color1==="object"?Sr(e.color1):e.color1,i=typeof e.color2==="object"?Sr(e.color2):e.color2,r=e.percentage1!==void 0?`${e.percentage1}%`:"",o=e.percentage2!==void 0?`${e.percentage2}%`:"";return`color-mix(${e.method}, ${t} ${r}, ${i} ${o})`}}}var Pl=new Set(["animationIterationCount","aspectRatio","borderImageOutset","borderImageSlice","borderImageWidth","columnCount","flex","flexGrow","flexShrink","fontSizeAdjust","fontWeight","gridArea","gridColumn","gridColumnEnd","gridColumnStart","gridRow","gridRowEnd","gridRowStart","lineClamp","lineHeight","opacity","order","orphans","scale","tabSize","webkitLineClamp","widows","zIndex","zoom","fillOpacity","floodOpacity","stopOpacity","strokeDasharray","strokeDashoffset","strokeMiterlimit","strokeOpacity"]);function wr(e){if(e.startsWith("--"))return e;let t=e.replace(/([A-Z])/g,"-$1").toLowerCase();return/^(webkit|moz|ms|o)[A-Z]/.test(e)?`-${t}`:t}function Pi(e,t){if(t===null||t===void 0)return"";if(typeof t==="number")return Pl.has(e)||e.startsWith("--")?String(t):`${t}px`;if(yr(t))return Sr(t);return String(t)}function ga(e,t,i){if(t.startsWith("--")){e.setProperty(t,i);return}if(/^(webkit|moz|ms|o)[A-Z]/.test(t)){e.setProperty(wr(t),i);return}try{e[t]=i}catch{e.setProperty(t,i)}}function Ml(e,t){if(typeof t==="string")e.setAttribute("style",t);else if(typeof t==="object"&&t!==null){let i=!1;for(let r in t)if(B(t[r])){i=!0;break}if(i)ve(()=>{for(let r in t){let o=t[r],s=B(o)?o.value:o;ga(e.style,r,Pi(r,s))}});else for(let r in t){let o=t[r];ga(e.style,r,Pi(r,o))}}}function Mi(e,t){if(C!==void 0&&C.text(e,t))return;let i=e.firstChild;if(i!==null&&i===e.lastChild&&i.nodeType===3)i.nodeValue=t;else e.textContent=t}function Ge(e,t){if(B(t))ve(()=>Mi(e,String(t.value)));else Mi(e,String(t))}function ie(e){return typeof e==="object"&&e!==null&&!B(e)&&!Array.isArray(e)}function ye(e){return typeof e==="function"&&!B(e)}var G=Qn(),va=Zn(),L=Ti("button"),ya=Ti("summary"),wa=Ti("option");var qt=ee("h1"),Ce=ee("h2"),jt=ee("h3"),Ei=ee("h4");var h=ee("p"),n=ee("div"),ka=ee("article"),Vt=ee("section");var Li=ee("header");var Ut=ee("main");var Sa=ee("pre");var p=ee("span");var Mt=ee("code");var ce=ee("label"),Ai=ee("legend");var Ca=ee("caption"),Et=ee("td"),Lt=ee("th"),Z=ee("li");var Ta=ee("title"),we=oi("input");var Pa=oi("hr"),Ma=oi("meta"),Ea=oi("link");var be=pe("ul"),Wi=pe("ol");var $i=pe("table"),Ii=pe("tbody"),Bi=pe("thead");var At=pe("tr");var Ze=pe("form"),Oi=pe("fieldset"),La=pe("details"),Aa=pe("dialog"),Te=pe("nav");var Wa=Kn();var $a=da(),Ia=ca(),Ba=ua();var Oa=ma(),Da=ha(),Ha=ee("textarea");var za=pe("progress");var Di="http://www.w3.org/2000/svg",El="http://www.w3.org/1999/xlink",Ll={fillOpacity:"fill-opacity",fillRule:"fill-rule",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",strokeLinecap:"stroke-linecap",strokeLinejoin:"stroke-linejoin",strokeDasharray:"stroke-dasharray",strokeDashoffset:"stroke-dashoffset",strokeMiterlimit:"stroke-miterlimit",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",fontFamily:"font-family",fontSize:"font-size",fontStyle:"font-style",fontWeight:"font-weight",fontVariant:"font-variant",fontStretch:"font-stretch",textAnchor:"text-anchor",dominantBaseline:"dominant-baseline",letterSpacing:"letter-spacing",wordSpacing:"word-spacing",textDecoration:"text-decoration",shapeRendering:"shape-rendering",textRendering:"text-rendering",imageRendering:"image-rendering",pointerEvents:"pointer-events",transformOrigin:"transform-origin",vectorEffect:"vector-effect",markerStart:"marker-start",markerMid:"marker-mid",markerEnd:"marker-end",stopColor:"stop-color",stopOpacity:"stop-opacity",floodColor:"flood-color",floodOpacity:"flood-opacity",lightingColor:"lighting-color"},Al=Ll,Wl={begin:"beginEvent",end:"endEvent",repeat:"repeatEvent"};function Ra(e,t){for(let[i,r]of Object.entries(t)){if(i.startsWith("on")&&typeof r==="function"){let l=i.slice(2).toLowerCase();e.addEventListener(Wl[l]??l,r);continue}let o=Al[i]??(/^aria[A-Z]/.test(i)?`aria-${i.slice(4).toLowerCase()}`:i),s=(l)=>{if(l===null||l===void 0)e.removeAttribute(o);else e.setAttributeNS(i.startsWith("xlink:")?El:null,o,String(l))};if(B(r))ve(()=>s(r.value));else s(r)}}function $l(e,t,i){let r=[],o={appendChild:(s)=>(r.push(s),s)};if(i)C?.share(o,e);Ye(o);try{t()}finally{Je()}for(let s of r)e.appendChild(s)}function Cr(e){return(t,i)=>{let r=C!==void 0?C.claim(e,Di):null,o=r??document.createElementNS(Di,e),s=null,l=null;if(typeof t==="function")l=t;else if(t){if(s=t,typeof i==="function")l=i}if(s)Ra(o,s);if(l)$l(o,l,r!==null);if(r===null)V().appendChild(o);else C?.close(o);return o}}function Hi(e){return(t)=>{let i=C!==void 0?C.claim(e,Di):null,r=i??document.createElementNS(Di,e);if(t)Ra(r,t);if(i===null)V().appendChild(r);else C?.close(r);return r}}var U=Cr("svg");var Tr=Cr("defs");var Pr=Hi("rect"),Be=Hi("circle");var fe=Hi("path");var Mr=Cr("linearGradient");var zi=Hi("stop");var Il=`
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
  text-decoration: none;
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
.fui-button[aria-disabled="true"] { cursor: progress; }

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
.fui-select, .fui-combo {
  appearance: none;
  padding-right: 38px;
  background-image: linear-gradient(45deg, transparent 50%, currentColor 50%), linear-gradient(-45deg, transparent 50%, currentColor 50%);
  background-position: right 19px center, right 14px center;
  background-size: 5px 5px;
  background-repeat: no-repeat;
}
.fui-select { cursor: pointer; }
.fui-select option { background: var(--fui-bg); color: var(--fui-text); }
:is(.fui-field, .fui-choice-field, .fui-group) .fui-message { margin: 0; font-size: 0.86rem; line-height: 1.5; color: var(--fui-text-2); }
:is(.fui-field, .fui-choice-field, .fui-group) .fui-message:not(:empty) { margin-top: 6px; }
:is(.fui-field, .fui-choice-field, .fui-group) .fui-message-error { color: var(--fui-error-strong); }

/* Checkbox, Radio Group, Switch */

.fui-choice-field { position: relative; display: inline-flex; flex-direction: column; align-items: flex-start; }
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
.fui-check[aria-invalid="true"], .fui-group[aria-invalid="true"] .fui-radio { border-color: var(--fui-error); }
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
.fui-alert { position: relative; box-sizing: border-box; display: flex; align-items: flex-start; gap: 12px; padding: 12px 14px; border: 1px solid var(--c); border-radius: var(--fui-radius); background: var(--c-soft); color: var(--fui-text); line-height: 1.5; }
.fui-alert > .fui-icon { flex: none; margin-top: 2px; color: var(--c-strong); }
.fui-alert-text { flex: 1; min-width: 0; }
.fui-alert .fui-alert-text p { margin: 0; color: var(--fui-text); }
.fui-alert .fui-alert-text .fui-alert-title { font-weight: 700; }
.fui-close { flex: none; display: grid; place-items: center; width: 28px; height: 28px; margin: -2px -4px -2px 0; padding: 0; border: 0; border-radius: 6px; background: none; color: var(--fui-text); cursor: pointer; }
.fui-close:hover { background: var(--fui-bg); }
.fui-close:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }

/* Dialog */

.fui-modal::backdrop { background: rgb(0 0 0 / 0.5); }
.fui-dialog { box-sizing: border-box; width: calc(100% - 32px); max-width: 480px; max-height: calc(100% - 64px); padding: 0; border: 1px solid var(--fui-border); border-radius: 14px; background: var(--fui-bg); color: var(--fui-text); box-shadow: 0 24px 64px rgb(0 0 0 / 0.3); overflow: auto; }
.fui-dialog-box { position: relative; padding: 24px; }
.fui-dialog-closable .fui-dialog-title { padding-right: 36px; }
.fui-dialog-closable > .fui-close { position: absolute; top: 20px; right: 16px; width: 36px; height: 36px; margin: 0; }
.fui-dialog-closable > .fui-close:hover { background: var(--fui-bg-mute); }
.fui-dialog .fui-dialog-title { margin: 0 0 8px; font-size: 1.25rem; line-height: 1.35; }
.fui-dialog-body { color: var(--fui-text-2); line-height: 1.6; }
.fui-dialog .fui-dialog-body > p { margin: 0; }
.fui-dialog-body > * + * { margin-top: 16px; }
.fui-dialog-actions { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px; margin-top: 24px; }

/* Drawer */

.fui-drawer { box-sizing: border-box; padding: 0; border: 0 solid var(--fui-border); background: var(--fui-bg); color: var(--fui-text); box-shadow: 0 0 48px rgb(0 0 0 / 0.25); overflow: auto; }
.fui-drawer-left, .fui-drawer-right { width: min(320px, calc(100% - 48px)); height: 100%; max-height: none; }
.fui-drawer-top, .fui-drawer-bottom { width: 100%; max-width: none; max-height: calc(100% - 48px); }
.fui-drawer-left { margin: 0 auto 0 0; border-right-width: 1px; --from: -100% 0; }
.fui-drawer-right { margin: 0 0 0 auto; border-left-width: 1px; --from: 100% 0; }
.fui-drawer-top { margin: 0 0 auto; border-bottom-width: 1px; --from: 0 -100%; }
.fui-drawer-bottom { margin: auto 0 0; border-top-width: 1px; --from: 0 100%; }
.fui-drawer[open] { animation: fui-slide 0.2s ease-out; }
@keyframes fui-slide { from { translate: var(--from); } }
.fui-drawer-box { box-sizing: border-box; min-height: 100%; padding: 16px 20px 24px; }
.fui-drawer-head { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 12px; }
.fui-drawer .fui-drawer-title { margin: 0; font-size: 1.15rem; line-height: 1.35; }
.fui-drawer-head .fui-close { width: 36px; height: 36px; margin: 0 -8px 0 0; }
.fui-drawer-head .fui-close:hover { background: var(--fui-bg-mute); }
.fui-drawer-body { line-height: 1.6; }

/* Accordion */

.fui-accordion { box-sizing: border-box; width: 100%; border: 1px solid var(--fui-border); border-radius: var(--fui-radius); background: var(--fui-bg); color: var(--fui-text); }
.fui-accordion:has(+ .fui-accordion) { border-bottom-left-radius: 0; border-bottom-right-radius: 0; }
.fui-accordion + .fui-accordion { border-top: 0; border-top-left-radius: 0; border-top-right-radius: 0; }
.fui-accordion-title { display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 28px; padding: 12px 16px; border-radius: inherit; font-weight: 600; line-height: 1.4; list-style: none; cursor: pointer; }
.fui-accordion-title::-webkit-details-marker { display: none; }
.fui-accordion-title::after { content: ""; flex: none; width: 8px; height: 8px; margin: 0 4px; border: solid currentColor; border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); transition: transform 0.15s; }
.fui-accordion[open] > .fui-accordion-title::after { transform: translateY(2px) rotate(225deg); }
.fui-accordion .fui-accordion-heading { margin: 0; font: inherit; color: inherit; }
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

/* What opens over the page: Menu, Tooltip, Autocomplete. Its place is set by float(). */

.fui-floating { position: fixed; inset: auto; z-index: 1000; box-sizing: border-box; width: max-content; margin: 0; overflow: auto; }
.fui-floating[hidden] { display: none; }
.fui-hidden { position: absolute; width: 1px; height: 1px; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }

/* Menu */

.fui-menu-host { display: inline-block; }
.fui-button-icon { width: 40px; padding: 0; }
.fui-button-icon.fui-button-small { width: 32px; }
.fui-button-icon.fui-button-large { width: 48px; }
.fui-menu-button::after { content: ""; flex: none; width: 7px; height: 7px; margin: 0 2px; border: solid currentColor; border-width: 0 2px 2px 0; transform: translateY(-2px) rotate(45deg); }
.fui-menu { min-width: 180px; padding: 6px; border: 1px solid var(--fui-border); border-radius: 12px; background: var(--fui-bg); color: var(--fui-text); box-shadow: 0 8px 28px rgb(0 0 0 / 0.18); }
.fui-menu-item { box-sizing: border-box; display: flex; align-items: center; gap: 10px; width: 100%; min-height: 38px; padding: 7px 12px; border: 0; border-radius: var(--fui-radius); background: none; color: var(--fui-text); font: inherit; font-size: 0.94rem; line-height: 1.4; text-align: start; text-decoration: none; cursor: pointer; }
.fui-menu-item:hover { background: var(--fui-bg-mute); }
.fui-menu-item:focus-visible { background: var(--fui-bg-mute); outline: 2px solid var(--fui-primary); outline-offset: -2px; }
.fui-menu-item-error { color: var(--fui-error-strong); }
.fui-menu-item-error:hover { background: var(--fui-error-soft); }
.fui-menu-item[aria-disabled="true"] { background: none; color: var(--fui-edge); cursor: not-allowed; }

/* Tooltip */

.fui-tooltip-host { display: contents; }
.fui-tooltip { padding: 6px; border: 0; background: none; animation: fui-appear 0.12s 0.3s both; }
.fui-tooltip-host:focus-within .fui-tooltip { animation-delay: 0s; }
.fui-tooltip-text { display: block; max-width: 280px; padding: 5px 10px; border-radius: 6px; background: var(--fui-neutral-strong); color: var(--fui-on); font-size: 0.85rem; font-weight: 500; line-height: 1.45; }
@keyframes fui-appear { from { opacity: 0; } }

/* Autocomplete */

.fui-list-box { padding: 6px; border: 1px solid var(--fui-border); border-radius: 12px; background: var(--fui-bg); color: var(--fui-text); box-shadow: 0 8px 28px rgb(0 0 0 / 0.18); }
.fui-option { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 38px; box-sizing: border-box; padding: 7px 12px; border-radius: var(--fui-radius); font-size: 0.94rem; line-height: 1.4; cursor: pointer; }
.fui-option:hover { background: var(--fui-bg-mute); }
.fui-option-at { background: var(--fui-bg-mute); outline: 2px solid var(--fui-primary); outline-offset: -2px; }
.fui-option[aria-selected="true"] { color: var(--fui-primary-strong); font-weight: 600; }
.fui-option[aria-selected="true"]::after { content: ""; flex: none; box-sizing: border-box; width: 7px; height: 12px; margin: -3px 2px 0 0; border: solid currentColor; border-width: 0 2px 2px 0; transform: rotate(45deg); }
.fui-option[aria-disabled="true"] { background: none; color: var(--fui-edge); cursor: not-allowed; }
.fui-list-empty { padding: 9px 12px; color: var(--fui-text-2); font-size: 0.94rem; }

/* Snackbar: dark in light mode and light in dark mode, like a tooltip */

.fui-snackbar { position: fixed; inset: auto 0 24px; z-index: 1000; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; width: max-content; max-width: min(560px, calc(100% - 32px)); margin: 0 auto; padding: 8px 10px 8px 18px; border: 1px solid transparent; border-radius: 10px; background: var(--fui-neutral-strong); color: var(--fui-on); box-shadow: 0 8px 28px rgb(0 0 0 / 0.28); font-size: 0.94rem; line-height: 1.45; animation: fui-rise 0.18s ease-out; }
@keyframes fui-rise { from { opacity: 0; translate: 0 12px; } }
.fui-snackbar .fui-snackbar-text { flex: 1 1 auto; margin: 0; padding: 5px 8px 5px 0; color: inherit; }
.fui-snackbar-action { min-height: 32px; padding: 4px 12px; border: 1px solid currentColor; border-radius: 6px; background: none; color: inherit; font: inherit; font-weight: 600; cursor: pointer; }
.fui-snackbar-action:hover { text-decoration: underline; }
.fui-snackbar .fui-close { width: 32px; height: 32px; margin: 0; color: inherit; }
.fui-snackbar .fui-close:hover { background: none; outline: 1px solid currentColor; }
.fui-snackbar-action:focus-visible, .fui-snackbar .fui-close:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }

/* Progress */

.fui-progress { --part: var(--fui-primary); appearance: none; display: block; width: 100%; height: 8px; margin-top: 8px; border: 0; border-radius: 4px; background: var(--fui-border); color: var(--part); overflow: hidden; }
.fui-progress::-webkit-progress-bar { background: none; }
.fui-progress::-webkit-progress-value { border-radius: 4px; background: var(--part); transition: width 0.2s; }
.fui-progress::-moz-progress-bar { border-radius: 4px; background: var(--part); }
.fui-progress:indeterminate { background: linear-gradient(90deg, transparent, var(--part), transparent) 0 0 / 40% 100% no-repeat, var(--fui-border); animation: fui-pass 1.4s linear infinite; }
.fui-progress:indeterminate::-webkit-progress-value { background: none; }
.fui-progress:indeterminate::-moz-progress-bar { background: none; }
@keyframes fui-pass { from { background-position: -70% 0, 0 0; } to { background-position: 170% 0, 0 0; } }
.fui-progress-round { display: inline-flex; align-items: center; gap: 12px; color: var(--fui-text); }
.fui-progress-ring { flex: none; width: 36px; height: 36px; }
.fui-progress-ring svg { display: block; transform: rotate(-90deg); }
.fui-progress-track { stroke: var(--fui-border); }
.fui-progress-part { stroke: var(--fui-primary); transition: stroke-dasharray 0.2s; }
.fui-progress-ring:not([aria-valuenow]) { animation: fui-spin 1s linear infinite; }

/* Chip, Badge, Avatar */

.fui-chip { box-sizing: border-box; display: inline-flex; align-items: center; gap: 6px; max-width: 100%; min-height: 30px; padding: 3px 12px; border-radius: 15px; background: var(--c-soft); color: var(--c-strong); font-size: 0.88rem; font-weight: 600; line-height: 1.4; }
.fui-chip-with-button { padding-right: 3px; }
.fui-chip-remove { flex: none; display: grid; place-items: center; width: 24px; height: 24px; padding: 0; border: 0; border-radius: 50%; background: none; color: inherit; cursor: pointer; }
.fui-chip-remove .fui-icon { width: 14px; height: 14px; stroke-width: 2.5; }
.fui-chip-remove:hover { background: var(--c-strong); color: var(--fui-on); }
.fui-chip-remove:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }

.fui-badge-host { position: relative; display: inline-flex; }
.fui-badge { position: absolute; top: -8px; left: calc(100% - 12px); z-index: 1; box-sizing: border-box; min-width: 20px; min-height: 20px; padding: 1px 6px; border-radius: 10px; background: var(--c); color: var(--fui-on); box-shadow: 0 0 0 2px var(--fui-bg); font-size: 0.75rem; font-weight: 700; line-height: 1.5; text-align: center; font-variant-numeric: tabular-nums; pointer-events: none; }
.fui-badge-dot { top: -3px; left: calc(100% - 10px); min-width: 12px; min-height: 12px; padding: 0; }

.fui-avatar { flex: none; display: inline-block; width: 2.5rem; height: 2.5rem; border-radius: 50%; background: var(--c-soft); color: var(--c-strong); font-size: 0.94rem; font-weight: 700; line-height: 1; overflow: hidden; vertical-align: middle; }
.fui-avatar-small { width: 1.75rem; height: 1.75rem; font-size: 0.69rem; }
.fui-avatar-large { width: 4rem; height: 4rem; font-size: 1.44rem; }
.fui-avatar-letters { display: grid; place-items: center; width: 100%; height: 100%; }
.fui-avatar-picture { display: block; width: 100%; height: 100%; object-fit: cover; }

/* Breadcrumbs, Pagination */

.fui-breadcrumbs > ol, .fui-pagination > ul { display: flex; flex-wrap: wrap; align-items: center; margin: 0; padding: 0; list-style: none; }
.fui-breadcrumbs { color: var(--fui-text); font-size: 0.94rem; line-height: 1.5; }
.fui-breadcrumbs li { display: flex; align-items: center; }
.fui-breadcrumbs li + li::before { content: ""; flex: none; width: 6px; height: 6px; margin: 0 11px 0 8px; border: solid var(--fui-edge); border-width: 1.5px 1.5px 0 0; transform: rotate(45deg); }
.fui-breadcrumb { padding: 2px 0; color: var(--fui-text-2); text-decoration: underline; text-decoration-color: var(--fui-edge); text-underline-offset: 3px; }
.fui-breadcrumb:hover { color: var(--fui-primary-strong); text-decoration-color: currentColor; }
.fui-breadcrumb:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; border-radius: 4px; }
.fui-breadcrumbs [aria-current] { font-weight: 600; }

.fui-pagination { position: relative; }
.fui-pagination > ul { justify-content: center; gap: 4px; }
.fui-page, .fui-page-gap { box-sizing: border-box; display: grid; place-items: center; min-width: 38px; min-height: 38px; padding: 4px 8px; font: inherit; font-size: 0.94rem; line-height: 1.4; font-variant-numeric: tabular-nums; color: var(--fui-text); }
.fui-page { border: 1px solid transparent; border-radius: var(--fui-radius); background: none; cursor: pointer; }
.fui-page { position: relative; }
.fui-page:hover { background: var(--fui-bg-mute); }
.fui-page:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 1px; }
.fui-page[aria-current] { border-color: var(--fui-primary); background: var(--fui-primary-soft); color: var(--fui-primary-strong); font-weight: 700; }
.fui-page[aria-disabled="true"] { background: none; color: var(--fui-edge); cursor: not-allowed; }

@media (max-width: 480px) {
  .fui-pagination > ul { gap: 1px; }
  .fui-page, .fui-page-gap { min-width: 26px; padding: 4px 1px; }
}

/* Table */

.fui-table-box { position: relative; box-sizing: border-box; width: 100%; border: 1px solid var(--fui-border); border-radius: 12px; background: var(--fui-bg); overflow-x: auto; }
.fui-table-box:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
.fui-table { width: 100%; border-collapse: collapse; color: var(--fui-text); font-size: 0.94rem; line-height: 1.5; }
.fui-table .fui-table-caption { padding: 14px 16px 10px; font-size: 1.05rem; font-weight: 700; text-align: start; }
.fui-table th, .fui-table td { padding: 11px 16px; border: 0; border-top: 1px solid var(--fui-border); background: none; vertical-align: middle; }
.fui-table thead th { background: var(--fui-bg-mute); color: var(--fui-text-2); font-size: 0.86rem; font-weight: 600; white-space: nowrap; }
.fui-table tbody th { font-size: inherit; font-weight: 600; }
.fui-table .fui-cell-start { text-align: start; }
.fui-table .fui-cell-end { text-align: end; font-variant-numeric: tabular-nums; }
.fui-table .fui-table-empty { padding: 28px 16px; color: var(--fui-text-2); text-align: center; }
.fui-table-sort { display: inline-flex; vertical-align: middle; align-items: center; gap: 6px; min-height: 28px; margin: -4px -6px; padding: 2px 6px; border: 0; border-radius: 6px; background: none; color: inherit; font: inherit; cursor: pointer; }
.fui-table-sort:hover { color: var(--fui-text); }
.fui-table-sort:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }
.fui-cell-end .fui-table-sort { flex-direction: row-reverse; }
/* Up, down, or both while the table is sorted by something else */
.fui-table-arrow { flex: none; display: grid; gap: 2px; width: 8px; }
.fui-table-arrow::before, .fui-table-arrow::after { content: ""; border: 4px solid transparent; border-top-width: 0; border-bottom: 5px solid currentColor; }
.fui-table-arrow::after { transform: scaleY(-1); }
th[aria-sort="none"] .fui-table-arrow { opacity: 0.55; }
th[aria-sort="ascending"] .fui-table-arrow::after, th[aria-sort="descending"] .fui-table-arrow::before { visibility: hidden; }
th[aria-sort="ascending"] .fui-table-sort, th[aria-sort="descending"] .fui-table-sort { color: var(--fui-primary-strong); }

/* Number Field: one box of a button, the number and a button */

.fui-number { display: flex; max-width: 200px; margin-top: 6px; }
.fui-number .fui-number-input { flex: 1; min-width: 0; margin: 0; border-radius: 0; text-align: center; font-variant-numeric: tabular-nums; appearance: textfield; }
.fui-number-input:focus-visible { position: relative; z-index: 1; }
.fui-number-input::-webkit-inner-spin-button, .fui-number-input::-webkit-outer-spin-button { appearance: none; margin: 0; }
.fui-number-step { flex: none; box-sizing: border-box; display: grid; place-items: center; width: 42px; padding: 0; border: 1px solid var(--fui-edge); background: var(--fui-bg); color: var(--fui-text); cursor: pointer; }
.fui-number-step:first-child { border-inline-end: 0; border-start-start-radius: var(--fui-radius); border-end-start-radius: var(--fui-radius); }
.fui-number-step:last-child { border-inline-start: 0; border-start-end-radius: var(--fui-radius); border-end-end-radius: var(--fui-radius); }
.fui-number-step:hover { background: var(--fui-bg-mute); }
.fui-number-step:focus-visible { position: relative; z-index: 1; outline: 2px solid var(--fui-primary); outline-offset: 0; }
.fui-number-step:disabled, .fui-number-step[aria-disabled="true"] { background: var(--fui-bg-mute); color: var(--fui-edge); cursor: not-allowed; }
.fui-number-step:disabled { border-color: var(--fui-border); }

/* Toggle Button: filled while it is on, which doesn't need an eye for colors */

.fui-toggle { position: relative; border-color: var(--fui-edge); background: transparent; color: var(--fui-text); }
.fui-toggle:hover { background: var(--fui-bg-mute); }
.fui-toggle[aria-pressed="true"], .fui-toggle:has(:checked) { border-color: var(--fui-primary); background: var(--fui-primary); color: var(--fui-on); }
.fui-toggle[aria-pressed="true"]:hover, .fui-toggle:has(:checked):hover { border-color: var(--fui-primary-strong); background: var(--fui-primary-strong); }
.fui-toggle:disabled, .fui-toggle:has(:disabled) { border-color: var(--fui-border); background: transparent; color: var(--fui-edge); cursor: not-allowed; }
.fui-toggle[aria-pressed="true"]:disabled, .fui-toggle:has(:checked:disabled) { border-color: var(--fui-edge); background: var(--fui-bg-mute); }
.fui-toggle-label { margin-bottom: 6px; }
.fui-toggles { display: inline-flex; flex-wrap: wrap; }
.fui-toggles > .fui-toggle { border-radius: 0; }
.fui-toggles > .fui-toggle + .fui-toggle { margin-inline-start: -1px; }
.fui-toggles > .fui-toggle:first-child { border-start-start-radius: var(--fui-radius); border-end-start-radius: var(--fui-radius); }
.fui-toggles > .fui-toggle:last-child { border-start-end-radius: var(--fui-radius); border-end-end-radius: var(--fui-radius); }
/* Over all of its button, so that a finger that looks for it finds it there */
.fui-toggle-radio { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: inherit; }
.fui-toggle:has(:focus-visible) { z-index: 1; outline: 2px solid var(--fui-primary); outline-offset: 2px; }

/* List */

/* An empty bullet and not none: without bullets, Safari no longer says that it is a list */
.fui-list { box-sizing: border-box; width: 100%; margin: 0; padding: 0; list-style: ""; color: var(--fui-text); line-height: 1.45; }
.fui-item { display: flex; align-items: center; gap: 8px; }
.fui-list-lines > .fui-item + .fui-item { border-top: 1px solid var(--fui-border); }
.fui-item-body { box-sizing: border-box; flex: 1; display: flex; align-items: center; gap: 14px; min-width: 0; min-height: 44px; padding: 8px 12px; color: inherit; font: inherit; line-height: inherit; text-align: start; text-decoration: none; }
.fui-item-press { border: 0; border-radius: var(--fui-radius); background: none; cursor: pointer; }
.fui-item-press:hover { background: var(--fui-bg-mute); }
.fui-item-press:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: -2px; }
.fui-item-press[aria-current] { background: var(--fui-primary-soft); color: var(--fui-primary-strong); }
.fui-item-press[aria-current] .fui-item-label { font-weight: 700; }
.fui-item-press:disabled { background: none; color: var(--fui-edge); cursor: not-allowed; }
.fui-item-start { flex: none; display: grid; place-items: center; }
.fui-item-words { flex: 1; display: grid; min-width: 0; overflow-wrap: anywhere; }
.fui-item-label { font-weight: 500; }
.fui-item-text { color: var(--fui-text-2); font-size: 0.88rem; }
.fui-item-press:disabled .fui-item-text { color: inherit; }
.fui-item-end { flex: none; display: flex; align-items: center; gap: 8px; padding-inline-end: 12px; }

/* Divider */

.fui-divider { box-sizing: border-box; width: 100%; height: 0; margin: 16px 0; border: 0; border-top: 1px solid var(--fui-border); color: var(--fui-text-2); }
.fui-divider-vertical { align-self: stretch; width: 0; height: auto; min-height: 1em; margin: 0 4px; border-top: 0; border-left: 1px solid var(--fui-border); }
.fui-divider-words { display: flex; align-items: center; gap: 14px; height: auto; border: 0; font-size: 0.9rem; line-height: 1.4; }
.fui-divider-words::before, .fui-divider-words::after { content: ""; flex: 1; min-width: 16px; border-top: 1px solid var(--fui-border); }
.fui-divider-vertical.fui-divider-words { flex-direction: column; gap: 6px; width: auto; }
.fui-divider-vertical.fui-divider-words::before, .fui-divider-vertical.fui-divider-words::after { min-width: 0; min-height: 8px; border-top: 0; border-left: 1px solid var(--fui-border); }

/* Skeleton */

.fui-skeleton { width: 100%; }
.fui-bones { display: grid; gap: 12px; animation: fui-breathe 1.8s ease-in-out infinite; }
@keyframes fui-breathe { 50% { opacity: 0.5; } }
.fui-bone { border-radius: 6px; background: var(--fui-border); }
.fui-bone-line { height: 0.8rem; }
.fui-bone-line:last-child:not(:first-child) { width: 60%; }
.fui-bone-title { width: 45%; height: 1.2rem; }
.fui-bone-round { flex: none; width: 2.5rem; height: 2.5rem; border-radius: 50%; }
.fui-bone-picture { height: 10rem; border-radius: 12px; }
.fui-bones-row { display: flex; align-items: center; gap: 14px; padding: 2px 12px; }
.fui-bones-words { flex: 1; display: grid; gap: 10px; }
.fui-bones-card { max-width: 360px; }
.fui-bones-card > .fui-bones-words { padding: 4px 16px 16px; }

/* Link */

/* The padding makes it high enough to press, and doesn't move the lines around it */
.fui-link { padding: 4px 0; border-radius: 4px; color: var(--c-strong); text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 3px; }
.fui-link:hover { text-decoration-thickness: 2px; }
.fui-link:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
.fui-link > .fui-icon { width: 0.9em; height: 0.9em; margin-inline-start: 3px; vertical-align: -0.08em; }

/* Stepper */

.fui-stepper { position: relative; container-type: inline-size; width: 100%; color: var(--fui-text); }
.fui-steps { display: flex; margin: 0; padding: 0; list-style: none; }
.fui-step { position: relative; flex: 1 1 0; min-width: 0; }
.fui-step-body { position: relative; box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 8px; width: 100%; padding: 4px; border: 0; border-radius: var(--fui-radius); background: none; color: inherit; font: inherit; line-height: 1.35; text-align: center; }
button.fui-step-body { cursor: pointer; }
button.fui-step-body[aria-disabled="true"] { cursor: default; }
button.fui-step-body:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }
.fui-step-done button.fui-step-body:hover .fui-step-label { text-decoration: underline; text-underline-offset: 3px; }
.fui-step-mark { flex: none; box-sizing: border-box; display: grid; place-items: center; width: 2rem; height: 2rem; border: 2px solid var(--fui-edge); border-radius: 50%; background: var(--fui-bg); color: var(--fui-text-2); font-size: 0.9rem; font-weight: 700; font-variant-numeric: tabular-nums; }
.fui-step-mark > .fui-icon { display: none; width: 1.15rem; height: 1.15rem; stroke-width: 3; }
.fui-step-done .fui-step-mark > .fui-icon { display: block; }
.fui-step-done .fui-step-number { display: none; }
.fui-step-done .fui-step-mark { border-color: var(--fui-primary); color: var(--fui-primary-strong); }
.fui-step-body[aria-current] .fui-step-mark { border-color: var(--fui-primary); background: var(--fui-primary); color: var(--fui-on); }
.fui-step-words { display: grid; min-width: 0; overflow-wrap: anywhere; }
.fui-step-label { font-size: 0.92rem; font-weight: 500; color: var(--fui-text-2); }
.fui-step-done .fui-step-label { color: var(--fui-text); }
.fui-step-body[aria-current] .fui-step-label { font-weight: 700; color: var(--fui-text); }
.fui-step-text { font-size: 0.84rem; color: var(--fui-text-2); }
/* The line to the step before */
.fui-step + .fui-step::before { content: ""; position: absolute; top: calc(4px + 1rem - 1px); inset-inline: calc(-50% + 1rem + 8px) calc(50% + 1rem + 8px); height: 2px; background: var(--fui-border); }
.fui-step-done + .fui-step::before { background: var(--fui-primary); }
.fui-stepper-vertical .fui-steps { flex-direction: column; gap: 20px; }
.fui-stepper-vertical .fui-step { flex: none; }
.fui-stepper-vertical .fui-step-body { flex-direction: row; gap: 12px; text-align: start; }
.fui-stepper-vertical .fui-step + .fui-step::before { top: -20px; inset-inline: calc(4px + 1rem - 1px) auto; width: 2px; height: 20px; }
/* Where the words have no room next to each other */
@container (max-width: 440px) {
  .fui-steps { flex-direction: column; gap: 20px; }
  .fui-step { flex: none; }
  .fui-step-body { flex-direction: row; gap: 12px; text-align: start; }
  .fui-step + .fui-step::before { top: -20px; inset-inline: calc(4px + 1rem - 1px) auto; width: 2px; height: 20px; }
}

/* App Bar */

.fui-bar { box-sizing: border-box; container-type: inline-size; width: 100%; border-bottom: 1px solid var(--fui-border); background: var(--fui-bg); color: var(--fui-text); }
.fui-bar-sticky { position: sticky; top: 0; z-index: 100; }
/* What the focus or a link goes to isn't under it */
:where(html:has(.fui-bar-sticky)) { scroll-padding-top: 5rem; }
.fui-bar-row { display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 8px 20px; box-sizing: border-box; }
.fui-bar-title { display: inline-flex; align-items: center; gap: 10px; min-height: 32px; border-radius: 6px; color: var(--fui-text); font-size: 1.1rem; font-weight: 700; line-height: 1.3; text-decoration: none; }
.fui-bar-links > ul, .fui-bar-pages > ul { display: flex; margin: 0; padding: 0; list-style: none; }
.fui-bar-links { margin-inline-start: 12px; }
.fui-bar-links > ul { gap: 4px; }
.fui-bar-pages > ul { flex-direction: column; gap: 2px; margin: 0 -10px; }
.fui-bar-link { box-sizing: border-box; display: flex; align-items: center; min-height: 40px; padding: 6px 12px; border-radius: var(--fui-radius); color: var(--fui-text-2); font-size: 0.95rem; font-weight: 600; line-height: 1.4; text-decoration: none; }
.fui-bar-link:hover { background: var(--fui-bg-mute); color: var(--fui-text); }
.fui-bar-link[aria-current] { color: var(--fui-primary-strong); text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 7px; }
.fui-bar-title:focus-visible, .fui-bar-link:focus-visible, .fui-bar-menu:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }
.fui-bar-actions { display: flex; align-items: center; gap: 8px; margin-inline-start: auto; }
.fui-bar-menu { flex: none; display: none; place-items: center; width: 44px; height: 44px; margin-inline-start: -8px; padding: 0; border: 0; border-radius: var(--fui-radius); background: none; color: var(--fui-text); cursor: pointer; }
.fui-bar-menu:hover { background: var(--fui-bg-mute); }
@container (max-width: 600px) {
  .fui-bar-menu { display: grid; }
  .fui-bar-row { gap: 6px; padding: 8px 12px; }
  .fui-bar-actions { gap: 4px; }
  .fui-bar-row > .fui-bar-links { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  .fui-button, .fui-input, .fui-check, .fui-radio, .fui-switch-track, .fui-switch-track::before, .fui-accordion-title::after { transition: none; }
  .fui-spinner, .fui-progress:indeterminate, .fui-progress-ring:not([aria-valuenow]) { animation-duration: 3s; }
  .fui-progress-part, .fui-progress::-webkit-progress-value { transition: none; }
  .fui-drawer[open], .fui-snackbar, .fui-bones { animation: none; }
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
  .fui-progress { border: 1px solid CanvasText; --part: Highlight; forced-color-adjust: none; }
  .fui-chip, .fui-badge, .fui-avatar { border: 1px solid CanvasText; }
  .fui-page[aria-current] { border-color: Highlight; }
  .fui-tooltip-text, .fui-snackbar { border: 1px solid CanvasText; }
  .fui-menu-item[aria-disabled="true"], .fui-option[aria-disabled="true"], .fui-page[aria-disabled="true"], .fui-switch[aria-disabled="true"], .fui-choice:has(:disabled) { color: GrayText; }
  .fui-button:disabled, .fui-page[aria-disabled="true"], .fui-input:disabled, .fui-check:disabled, .fui-radio:disabled { border-color: GrayText; }
  /* A transparent border gets a color here: shapes cut from borders become boxes, and every tab looks chosen */
  .fui-spinner, .fui-table-arrow { forced-color-adjust: none; color: CanvasText; }
  .fui-spinner { color: ButtonText; }
  .fui-tab { border-bottom-color: Canvas; }
  .fui-page:not([aria-current]) { border-color: Canvas; }
  .fui-page[aria-current] { outline: 1px solid Highlight; }
  .fui-page:focus-visible { outline: 2px solid Highlight; }
  /* Fields lose the arrow drawn on their background */
  .fui-select { appearance: auto; }
  .fui-combo { forced-color-adjust: none; border-color: ButtonText; background-color: Canvas; color: CanvasText; }
  .fui-combo:focus-visible { border-color: Highlight; outline-color: Highlight; }
  .fui-combo:disabled { border-color: GrayText; color: GrayText; }
  .fui-input[aria-invalid="true"], .fui-check[aria-invalid="true"] { border-width: 3px; }
  .fui-slider { forced-color-adjust: none; --fui-primary: Highlight; --fui-edge: Canvas; --fui-bg: Canvas; }
  .fui-slider:disabled { --fui-primary: GrayText; opacity: 1; }
  .fui-progress-round { --fui-primary: Highlight; --fui-border: Canvas; }
  .fui-badge-dot { forced-color-adjust: none; background: Highlight; }
  .fui-toggle { border-color: ButtonText; }
  .fui-toggle[aria-pressed="true"], .fui-toggle:has(:checked) { forced-color-adjust: none; border-color: Highlight; background: Highlight; color: HighlightText; }
  .fui-toggle:has(:focus-visible) { outline-color: CanvasText; }
  .fui-toggle:disabled, .fui-toggle:has(:disabled) { border-color: GrayText; color: GrayText; }
  .fui-number-step[aria-disabled="true"] { color: GrayText; }
  .fui-item-press[aria-current] { outline: 1px solid Highlight; outline-offset: -1px; }
  .fui-item-press:focus-visible { outline: 2px solid Highlight; }
  .fui-bone { border: 1px solid GrayText; }
  .fui-step-body[aria-current] .fui-step-mark { forced-color-adjust: none; border-color: Highlight; background: Highlight; color: HighlightText; }
  .fui-step + .fui-step::before { background: CanvasText; }
}

/* A finger, or a hand that isn't steady, needs more than a mouse does */
@media (pointer: coarse) {
  .fui-button, .fui-button-small, .fui-input, .fui-choice, .fui-switch, .fui-menu-item, .fui-option, .fui-page, .fui-page-gap, .fui-tab, .fui-table-sort, .fui-snackbar-action, .fui-bar-link, .fui-bar-title, .fui-step-body { min-height: 44px; }
  .fui-button-icon, .fui-button-icon.fui-button-small { width: 44px; }
  .fui-slider { height: 44px; }
  .fui-number-step { width: 48px; }
  .fui-alert > .fui-close, .fui-snackbar .fui-close, .fui-drawer-head .fui-close, .fui-dialog-closable > .fui-close { width: 44px; height: 44px; }
  .fui-alert > .fui-close { margin: -10px -12px -10px 0; }
  .fui-dialog-closable > .fui-close { top: 16px; right: 12px; }
  .fui-chip-with-button { min-height: 38px; border-radius: 19px; }
  .fui-chip-remove { width: 32px; height: 32px; }
}

/* For who asks their system for more contrast */
@media (prefers-contrast: more) {
  :where(:root) {
    --fui-text-2: var(--fui-text);
    --fui-border: light-dark(#686872, #8a8a96);
    --fui-edge: light-dark(#4b4b55, #b0b0ba);
    --fui-primary: light-dark(#4338ca, #a5b4fc);
    --fui-primary-strong: light-dark(#312e81, #c7d2fe);
    --fui-success: light-dark(#065f46, #6ee7b7);
    --fui-warning: light-dark(#92400e, #fcd34d);
    --fui-error: light-dark(#991b1b, #fca5a5);
    --fui-error-strong: light-dark(#7f1d1d, #fecaca);
  }
}
`;function Er(){return Da(Il)}function Pe(e,t){let{title:i,open:r=!1,group:o,level:s}=e;return La({class:"fui-accordion",...o===void 0?{}:{name:o},open:r,ontoggle:(l)=>{if(typeof r!=="boolean")r.value=l.currentTarget.open}},()=>{ya({class:"fui-accordion-title"},()=>{if(s===2)Ce({class:"fui-accordion-heading",textContent:i});else if(s===3)jt({class:"fui-accordion-heading",textContent:i});else if(s===4)Ei({class:"fui-accordion-heading",textContent:i});else p(i)}),n({class:"fui-accordion-body"},t)})}var re=(e)=>U({class:"fui-icon",ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},()=>{fe({d:e})}),Ke="M18 6 6 18M6 6l12 12";var Bl={info:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8h.01",success:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8 12.5l2.7 2.7L16 9.5",warning:"M12 4 2.8 20h18.4L12 4ZM12 10v4.5M12 17.2h.01",error:"M8 3h8l5 5v8l-5 5H8l-5-5V8l5-5ZM12 8v5M12 16.2h.01"},Ol={info:"Information",success:"Success",warning:"Warning",error:"Error"};function Ae(e){let{text:t,title:i,severity:r="info",severityLabel:o=Ol[r],open:s,closeLabel:l="Close"}=e,u=n({class:"fui-alert-region",role:r==="warning"||r==="error"?"alert":"status",tabIndex:-1},()=>{let c=()=>{n({class:["fui-alert",`fui-${r==="info"?"primary":r}`]},()=>{if(re(Bl[r]),o!=="")p({class:"fui-hidden",textContent:`${o}: `});if(n({class:"fui-alert-text"},()=>{if(i!==void 0)h({class:"fui-alert-title",textContent:i});h(t)}),s)L({type:"button",class:"fui-close",ariaLabel:l,onclick:()=>{s.value=!1,u.focus()}},()=>{re(Ke)})})};if(s)J(s,c);else c()});return u}var Dl=0,D=(e)=>`fui-${e}-${++Dl}`;function Ri(e,t,i,r){let o=!1;return Aa({class:["fui-modal",e],ariaLabelledBy:t,onclose:()=>i.value=!1,onclick:(s)=>{if(s.target===s.currentTarget&&!o)i.value=!1}},(s,l)=>{let u=r();l(()=>{j(()=>{if(!i.value)return;let c=(f)=>{o=f.target!==s};document.addEventListener("mousedown",c,{capture:!0}),N(()=>document.removeEventListener("mousedown",c,{capture:!0}))}),j(()=>{if(i.value&&!s.open){let c=nt("a, button, input, select, textarea, summary, [tabindex]",u);if(u&&c.ok&&c.value.length===0)s.setAttribute("aria-describedby",u.id);else s.removeAttribute("aria-describedby");s.showModal()}if(!i.value&&s.open)s.close()})})})}function st(e,t){let{title:i,open:r,side:o="left",closeLabel:s="Close"}=e,l=D("drawer");return Ri(`fui-drawer fui-drawer-${o}`,l,r,()=>{n({class:"fui-drawer-box"},()=>{n({class:"fui-drawer-head"},()=>{Ce({id:l,class:"fui-drawer-title",textContent:i}),L({type:"button",class:"fui-close",ariaLabel:s,onclick:()=>r.value=!1},()=>{re(Ke)})}),n({class:"fui-drawer-body"},t)})})}function si(e){let{title:t,href:i,logo:r,links:o=[],actions:s,sticky:l=!1,linksLabel:u="Main",menuLabel:c="Menu"}=e,f=a(d(!1)),g=()=>{r?.(),p(t)},x=(m,b)=>{Te({class:m,ariaLabel:u},()=>{be({role:"list"},()=>{for(let{label:w,href:E,current:k=!1}of o)Z(()=>{G({class:"fui-bar-link",href:E,textContent:w,ariaCurrent:a(()=>(B(k)?k.value:k)?"page":void 0),onclick:b})})})})};return Li({class:l?"fui-bar fui-bar-sticky":"fui-bar"},()=>{if(n({class:"fui-bar-row"},()=>{if(o.length>0)L({type:"button",class:"fui-bar-menu",ariaLabel:c,ariaHasPopup:"dialog",ariaExpanded:f,onclick:()=>f.value=!0},()=>{re("M4 7h16M4 12h16M4 17h16")});if(i===void 0)p({class:"fui-bar-title"},g);else G({class:"fui-bar-title",href:i},g);if(o.length>0)x("fui-bar-links",()=>{});if(s)n({class:"fui-bar-actions"},s)}),o.length>0)st({title:c,open:f},()=>x("fui-bar-pages",()=>f.value=!1))})}var Qe=8,Hl=80;function _t({anchor:e,box:t,open:i,side:r="bottom",align:o="start",gap:s=6,wide:l=!1,most:u=1/0,onopen:c}){let f=()=>{let g=e.getBoundingClientRect(),{clientWidth:x,clientHeight:m}=document.documentElement,b=window.visualViewport,w=b?.offsetTop??0,E=b?w+b.height:m;if(l)t.style.minWidth=`${g.width}px`;t.style.maxWidth=`${x-2*Qe}px`;let k=t.scrollHeight+t.offsetHeight-t.clientHeight,T=t.offsetWidth,P=(z)=>`${Math.max(Qe,Math.min(z,x-Qe-T))}px`,S=g.left-s-Qe,W=x-g.right-s-Qe;if((r==="left"||r==="right")&&T<=Math.max(S,W)){let z=r==="left"?T<=S:T>W,ae=m-2*Qe,R=Math.min(k,ae);t.style.maxHeight=`${ae}px`,t.style.top=`${Math.max(Qe,Math.min(g.top+(g.height-R)/2,m-Qe-R))}px`,t.style.left=P(z?g.left-s-T:g.right+s);return}let O=g.top-w-s-Qe,te=E-g.bottom-s-Qe,le=Math.min(k,u),ue=r==="bottom"?le>te&&O>te:le<=O||O>=te,F=Math.min(Math.max(ue?O:te,Hl),u);t.style.maxHeight=`${F}px`,t.style.top=`${ue?g.top-s-Math.min(k,F):g.bottom+s}px`;let I=getComputedStyle(e).direction==="rtl"?g.right-T:g.left;t.style.left=P(o==="center"?g.left+(g.width-T)/2:I)};j(()=>{if(!i.value)return;Ct(()=>{if("showPopover"in t)t.showPopover();f(),document.addEventListener("scroll",f,{capture:!0,passive:!0}),window.addEventListener("resize",f),window.visualViewport?.addEventListener("resize",f);let g=new ResizeObserver(f);g.observe(t),g.observe(e),N(()=>{if(document.removeEventListener("scroll",f,{capture:!0}),window.removeEventListener("resize",f),window.visualViewport?.removeEventListener("resize",f),g.disconnect(),"hidePopover"in t&&t.isConnected)t.hidePopover()}),c?.()})})}function Ni(e,t,i){j(()=>{if(!t.value)return;let r=(o)=>{if(o.target instanceof Node&&!e.contains(o.target))i()};document.addEventListener("click",r,{capture:!0}),N(()=>document.removeEventListener("click",r,{capture:!0}))})}var Na=(e)=>typeof e==="string"?e:e?.value??"",Oe=({error:e})=>a(()=>Na(e)===""?void 0:"true"),De=(e,{helper:t,error:i})=>a(()=>[Na(i)===""?"":`${e}-error`,t===void 0?"":`${e}-help`].filter((r)=>r!=="").join(" ")||void 0);function He(e,{helper:t,error:i}){if(i!==void 0)h({id:`${e}-error`,class:"fui-message fui-message-error",role:"alert",textContent:i});if(t!==void 0)h({id:`${e}-help`,class:"fui-message",textContent:t})}var li=(e)=>e.normalize("NFD").replace(/\p{M}/gu,"").trim().toLowerCase();function Xe(e){let{value:t,options:i,empty:r="No matches",goneLabel:o=(I)=>`${I} is not an option`,placeholder:s,name:l,required:u=!1,disabled:c=!1,inputMode:f,enterKeyHint:g}=e,x=D("field"),m=a(d(!1)),b=a(d(void 0)),w=a(d(void 0)),E=a(d("")),k=()=>typeof i==="function"?i():i,T=a(()=>{let I=t.value;return b.value??k().find((z)=>z.value===I)?.label??""}),P=a(()=>{let I=li(b.value??"");return I===""?[...k()]:k().filter((z)=>li(z.label).includes(I))}),S=a(()=>m.value&&P.value.length===0),W=new Map,O=(I)=>{if(w.value=I,I!==void 0)W.get(I)?.scrollIntoView({block:"nearest"})},te=()=>{m.value=!1,w.value=void 0},le=(I)=>{if(I.disabled)return;ht(()=>{t.value=I.value,b.value=void 0}),te()},ue=()=>{let I=b.peek();if(I!==void 0){let z=li(I)===""?void 0:k().find((ae)=>!ae.disabled&&li(ae.label)===li(I));if(z)le(z);else b.value=void 0,E.value=I.trim()}te()};return n({class:"fui-field"},(I)=>{ce({class:"fui-label",htmlFor:x},()=>{if(p(e.label),u)p({class:"fui-star",ariaHidden:!0,textContent:" *"})});let z=we({id:x,type:"text",role:"combobox",class:"fui-input fui-combo",autocomplete:"off",value:T,required:u,disabled:c,ariaAutoComplete:"list",ariaExpanded:m,ariaControls:`${x}-list`,ariaActiveDescendant:a(()=>w.value===void 0?void 0:F(w.value)),ariaInvalid:Oe(e),ariaDescribedBy:De(x,e),...s===void 0?{}:{placeholder:s},...f===void 0?{}:{inputMode:f},...g===void 0?{}:{enterKeyHint:g},oninput:(R)=>{let _=R.currentTarget.value;ht(()=>{if(b.value=_,E.value="",_==="")t.value=void 0;m.value=!0}),O(_===""?void 0:P.value.find((de)=>!de.disabled)?.value)},onclick:()=>m.value=!0,onkeydown:(R)=>{if(R.key==="ArrowDown"||R.key==="ArrowUp"){R.preventDefault();let _=m.peek();m.value=!0;let de=P.value.filter((Ot)=>!Ot.disabled),Ie=de.findIndex((Ot)=>Ot.value===(_?w.peek():t.peek())),yt=R.key==="ArrowDown"?1:-1,Zt=!_&&Ie!==-1?Ie:Ie===-1?yt===1?0:de.length-1:(Ie+yt+de.length)%de.length;O(de[Zt]?.value)}else if(R.key==="Enter"){let _=P.value.find((de)=>de.value===w.peek());if(m.peek()&&_)R.preventDefault(),le(_);else ue()}else if(R.key==="Escape"&&m.peek())R.preventDefault(),te()},onfocusout:(R)=>{if(document.activeElement!==R.currentTarget)ue()}});if(l!==void 0)we({type:"hidden",name:l,disabled:c,value:a(()=>t.value??"")});let ae=n({id:`${x}-list`,role:"listbox",ariaLabel:e.label,class:"fui-floating fui-list-box",popover:"manual",hidden:a(()=>!m.value),onmousedown:(R)=>R.preventDefault()},()=>{Ee(P,(R)=>{let _=n({id:F(R.value),role:"option",class:{"fui-option":!0,"fui-option-at":a(()=>w.value===R.value)},ariaSelected:a(()=>t.value===R.value?"true":"false"),ariaDisabled:R.disabled?"true":"false",textContent:R.label,onclick:()=>le(R)});W.set(R.value,_),N(()=>W.delete(R.value))}),J(S,()=>n({role:"option",class:"fui-list-empty",ariaSelected:"false",ariaDisabled:"true",textContent:r}))});h({class:"fui-hidden",role:"status",textContent:a(()=>S.value?r:E.value===""?"":o(E.value))}),He(x,e),_t({anchor:z,box:ae,open:m,wide:!0,most:320}),Ni(I,m,te)});function F(I){return`${x}-option-${encodeURIComponent(I)}`}}var Fa=(e)=>[...e??""][0]?.toUpperCase()??"",Ga=(e)=>{let t=e.split(/\s+/).filter((i)=>i!=="");return Fa(t[0])+(t.length>1?Fa(t.at(-1)):"")},qa=["primary","neutral","success","warning","error"],zl=(e)=>{let t=0;for(let i of e)t=(t*31+(i.codePointAt(0)??0))%9973;return qa[t%qa.length]??"neutral"};function oe(e){let{name:t,src:i,size:r="medium",decorative:o=!1}=e,s=a(d(!1)),l=()=>{if(o)p({class:"fui-avatar-letters",ariaHidden:!0,textContent:Ga(t)});else p({class:"fui-avatar-letters",role:"img",ariaLabel:t,textContent:Ga(t)})};return p({class:["fui-avatar",`fui-avatar-${r}`,`fui-${zl(t)}`]},()=>{if(i===void 0)l();else J(s,{then:l,else:()=>void va({class:"fui-avatar-picture",src:i,alt:o?"":t,onerror:()=>s.value=!0})})})}function gt(e,t){let{count:i,label:r,max:o=99,dot:s=!1,color:l="error"}=e,u=a(()=>B(i)?i.value:i),c=D("badge");return p({class:"fui-badge-host"},(f)=>{t();let g=nt("button, a[href], input, select, textarea, summary",f),x=g.ok?g.value[0]:void 0;if(x){let m=x.getAttribute("aria-describedby");x.setAttribute("aria-describedby",m===null?c:`${m} ${c}`)}J(()=>u.value>0,()=>{p({class:["fui-badge",`fui-${l}`,s?"fui-badge-dot":""],ariaHidden:!0,textContent:s?"":a(()=>u.value>o?`${o}+`:String(u.value))})}),p({id:c,class:"fui-hidden",textContent:a(()=>u.value>0?r(u.value):"")})})}function ui(e){let{pages:t,current:i,label:r="Breadcrumbs"}=e;return Te({class:"fui-breadcrumbs",ariaLabel:r},()=>{Wi(()=>{for(let o of t)Z(()=>{G(o.href,o.label,{class:"fui-breadcrumb"})});Z(()=>{p({ariaCurrent:"page",textContent:i})})})})}function y(e){let{label:t,onclick:i,variant:r="contained",color:o="primary",size:s="medium",type:l="button",disabled:u=!1,loading:c,loadingLabel:f="Loading",startIcon:g,endIcon:x,fullWidth:m=!1}=e,b=a(()=>c?.value?"true":void 0),w=L({type:l,class:["fui-button",`fui-button-${r}`,`fui-button-${s}`,`fui-${o}`,m?"fui-button-wide":""],disabled:u,ariaDisabled:b,onclick:(E)=>{if(c&&c.peek()){E.preventDefault();return}i?.(E)}},()=>{if(c)J(c,()=>p({class:"fui-spinner",ariaHidden:!0}));g?.(),p(t),x?.()});if(c)p({class:"fui-hidden",role:"status",textContent:a(()=>c.value?f:"")});return w}function xt(e,t){let{title:i,subtitle:r,level:o=2,href:s,media:l,actions:u}=e,c=()=>{if(s===void 0)p(i);else G(s,i,{class:"fui-card-link"})};return ka({class:"fui-card"},()=>{if(l)n({class:"fui-card-media"},l);if(n({class:"fui-card-body"},()=>{if(o===2)Ce({class:"fui-card-title"},c);else if(o===3)jt({class:"fui-card-title"},c);else Ei({class:"fui-card-title"},c);if(r!==void 0)h({class:"fui-card-subtitle",textContent:r});t?.()}),u)n({class:"fui-card-actions"},u)})}function se(e){let{indeterminate:t=!1,name:i,required:r=!1,disabled:o=!1}=e,s=D("check"),l=(u)=>{if(e.onchange===void 0){e.checked.value=u.checked;return}e.onchange(u.checked),u.checked=e.checked.peek()};return n({class:"fui-choice-field"},()=>{ce({class:"fui-choice"},()=>{we({type:"checkbox",id:s,class:"fui-check",ariaInvalid:Oe(e),ariaDescribedBy:De(s,e),checked:e.checked,indeterminate:t,required:r,disabled:o,...i===void 0?{}:{name:i},onchange:(u)=>l(u.currentTarget)}),p(()=>{if(p(e.label),r)p({class:"fui-star",ariaHidden:!0,textContent:" *"})})}),He(s,e)})}var ja=(e)=>e.parentElement instanceof HTMLLIElement?e.parentElement.parentElement:e.parentElement;function ze(e){let{label:t,color:i="neutral",icon:r,onremove:o,removeLabel:s=`Remove ${t}`}=e;return p({class:["fui-chip",`fui-${i}`,o?"fui-chip-with-button":""]},(l)=>{if(r?.(),p(t),!o)return;L({type:"button",class:"fui-chip-remove",ariaLabel:s,onclick:(u)=>{let c=nt("button.fui-chip-remove"),f=c.ok?c.value.filter((b)=>ja(b.parentElement??b)===ja(l)):[],g=f.indexOf(u.currentTarget),x=[];for(let b=l.parentElement;b;b=b.parentElement)x.push(b);if(o(),l.isConnected)return;let m=f[g+1]??f[g-1]??x.find((b)=>b.isConnected);if(!m)return;if(!(m instanceof HTMLButtonElement)&&!m.hasAttribute("tabindex"))m.tabIndex=-1;m.focus()}},()=>{re(Ke)})})}function di(e,t){let{title:i,open:r,actions:o,closeLabel:s="Close"}=e,l=D("dialog");return Ri("fui-dialog",l,r,()=>{let u;return n({class:o?"fui-dialog-box":"fui-dialog-box fui-dialog-closable"},()=>{if(Ce({id:l,class:"fui-dialog-title",textContent:i}),u=n({id:`${l}-body`,class:"fui-dialog-body"},t),o){n({class:"fui-dialog-actions"},o);return}L({type:"button",class:"fui-close",ariaLabel:s,onclick:()=>r.value=!1},()=>{re(Ke)})}),u})}function et(e={}){let{label:t,vertical:i=!1}=e,r=i?"fui-divider fui-divider-vertical":"fui-divider";if(t===void 0)return Pa({class:r,...i?{ariaOrientation:"vertical"}:{}});return n({class:`${r} fui-divider-words`},()=>{p(t)})}var Rl="M8 7h9v9M17 7 7 17";function qe(e){let{label:t,href:i,variant:r="inline",color:o="primary",size:s="medium",newTab:l=!1,newTabLabel:u="opens in a new tab"}=e,c=r==="inline"?["fui-link",`fui-${o}`]:["fui-button",`fui-button-${r}`,`fui-button-${s}`,`fui-${o}`];return G({href:i,class:c,...l?{target:"_blank",rel:"noopener"}:{}},()=>{if(p(t),l)p({class:"fui-hidden",textContent:` (${u})`}),re(Rl)})}function je(e,t){let{label:i,dividers:r=!1}=e;return be({class:r?"fui-list fui-list-lines":"fui-list",...i===void 0?{}:{ariaLabel:i}},t)}function We(e){let{label:t,text:i,start:r,end:o}=e,s=()=>{if(r)p({class:"fui-item-start",ariaHidden:!0},r);p({class:"fui-item-words"},()=>{if(p({class:"fui-item-label",textContent:t}),i!==void 0)p({class:"fui-item-text",textContent:i})})};return Z({class:"fui-item"},()=>{if(e.href!==void 0){let{current:l=!1}=e;G({class:"fui-item-body fui-item-press",href:e.href,ariaCurrent:a(()=>(B(l)?l.value:l)?"page":void 0)},s)}else if(e.onclick!==void 0){let{onclick:l,disabled:u=!1}=e;L({type:"button",class:"fui-item-body fui-item-press",disabled:u,onclick:()=>l()},s)}else n({class:"fui-item-body"},s);if(o)n({class:"fui-item-end"},o)})}function $e(e){let{label:t,items:i,icon:r,variant:o=r?"text":"outlined",color:s="neutral",size:l="medium"}=e,u=D("menu"),c=a(d(!1)),f=[],g=0,x=(b)=>{g=b,c.value=!0},m=()=>{c.value=!1};return n({class:"fui-menu-host",onfocusout:(b)=>{if(b.relatedTarget instanceof Node&&!b.currentTarget.contains(b.relatedTarget))m()}},(b)=>{let w=L({type:"button",id:`${u}-button`,class:["fui-button",`fui-button-${o}`,`fui-button-${l}`,`fui-${s}`,r?"fui-button-icon":"fui-menu-button"],ariaHasPopup:"menu",ariaExpanded:c,ariaControls:u,onclick:()=>{if(c.peek())m();else x(0)},onkeydown:(k)=>{if(k.key!=="ArrowDown"&&k.key!=="ArrowUp")return;k.preventDefault(),x(k.key==="ArrowDown"?0:i.length-1)}},()=>{r?.(),p({class:r?"fui-hidden":"",textContent:t})}),E=n({id:u,role:"menu",class:"fui-floating fui-menu",popover:"manual",ariaLabelledBy:`${u}-button`,hidden:a(()=>!c.value),onkeydown:(k)=>{let T=f.findIndex((W)=>W===document.activeElement),P=f.length-1,S;if(k.key==="ArrowDown")S=T===P?0:T+1;else if(k.key==="ArrowUp")S=T<=0?P:T-1;else if(k.key==="Home")S=0;else if(k.key==="End")S=P;else if(k.key==="Escape"){k.preventDefault(),w.focus(),m();return}else if(k.key==="Tab"){w.focus(),m();return}else if(k.key===" "&&f[T]instanceof HTMLAnchorElement){k.preventDefault(),f[T].click();return}else if(k.key.length===1&&k.key!==" "&&!k.ctrlKey&&!k.metaKey&&!k.altKey){let W=(te)=>(te.textContent??"").trim().toLowerCase().startsWith(k.key.toLowerCase()),O=f.findIndex((te,le)=>le>T&&W(te));S=O===-1?f.findIndex(W):O}else return;k.preventDefault(),f[S]?.focus()}},()=>{for(let k of i){let T=()=>{k.icon?.(),p(k.label)};if(k.href!==void 0){f.push(G({role:"menuitem",class:"fui-menu-item",href:k.href,tabIndex:-1,onclick:m},T));continue}let{onclick:P,disabled:S=!1,color:W}=k,O=()=>B(S)?S.value:S;f.push(L({type:"button",role:"menuitem",class:["fui-menu-item",W==="error"?"fui-menu-item-error":""],tabIndex:-1,ariaDisabled:a(()=>O()?"true":void 0),onclick:()=>{if(B(S)?S.peek():S)return;w.focus(),m(),P()}},T))}});_t({anchor:w,box:E,open:c,onopen:()=>f[g]?.focus()}),Ni(b,c,m)})}var Va=(e)=>{let[,t=""]=String(e).split("."),[,i]=String(e).split("e-");return i===void 0?t.length:Number(i)+(t.split("e")[0]?.length??0)},Lr=1e-9;function Re(e){let{value:t,min:i,max:r,step:o=1,increaseLabel:s=`Increase ${e.label}`,decreaseLabel:l=`Decrease ${e.label}`,name:u,required:c=!1,disabled:f=!1}=e,g=D("field"),x=i??0,m=Math.max(Va(o),Va(x)),b=r===void 0?1/0:Number((x+Math.floor((r-x)/o+Lr)*o).toFixed(m)),w=a(d("")),E=(T,P)=>{let S=((P??0)-x)/o,W=Number((x+(T===1?Math.floor(S+Lr)+1:Math.ceil(S-Lr)-1)*o).toFixed(m)),O=Math.max(Math.min(W,b),i??-1/0);return P===void 0||(T===1?O>P:O<P)?O:void 0},k=(T,P)=>{L({type:"button",class:"fui-number-step",tabIndex:-1,ariaLabel:P,ariaControls:g,disabled:f,ariaDisabled:a(()=>E(T,t.value)===void 0?"true":void 0),onclick:()=>{let S=E(T,t.peek());if(S===void 0)return;t.value=S,w.value=String(S)}},()=>{re(T===1?"M12 5v14M5 12h14":"M5 12h14")})};return n({class:"fui-field"},()=>{ce({class:"fui-label",htmlFor:g},()=>{if(p(e.label),c)p({class:"fui-star",ariaHidden:!0,textContent:" *"})}),n({class:"fui-number"},()=>{k(-1,l);let T=we({type:"number",id:g,class:"fui-input fui-number-input",step:o,required:c,disabled:f,ariaInvalid:Oe(e),ariaDescribedBy:De(g,e),...i===void 0?{}:{min:i},...r===void 0?{}:{max:r},...u===void 0?{}:{name:u},...x<0||i===void 0?{}:{inputMode:m===0?"numeric":"decimal"},oninput:(P)=>{let S=P.currentTarget.valueAsNumber;t.value=Number.isNaN(S)?void 0:S,w.value=""},onwheel:(P)=>{let S=P.currentTarget;S.readOnly=!0,setTimeout(()=>S.readOnly=!1)}});j(()=>{let P=t.value,S=T.valueAsNumber;if(P===void 0?!Number.isNaN(S):S!==P)T.value=P===void 0?"":String(P)}),k(1,s)}),p({class:"fui-hidden",role:"status",textContent:w}),He(g,e)})}function Nl(e,t){let i=(r,o)=>Array.from({length:Math.max(o-r+1,0)},(s,l)=>r+l);if(t<=7)return i(1,t);if(e<=4)return[...i(1,5),"after",t];if(e>=t-3)return[1,"before",...i(t-4,t)];return[1,"before",e-1,e,e+1,"after",t]}function Wt(e){let{page:t,pages:i,label:r="Pages",previousLabel:o="Previous",nextLabel:s="Next",pageLabel:l=(x)=>`Page ${x}`}=e,u=a(d("")),c=(x)=>{t.value=x,u.value=l(x)},f=a(()=>B(i)?i.value:i),g=(x,m)=>{let b=a(()=>x===-1?t.value<=1:t.value>=f.value);Z(()=>{L({type:"button",class:"fui-page",ariaDisabled:a(()=>b.value?"true":void 0),onclick:()=>{if(b.peek())return;c(t.peek()+x)}},()=>{re(x===-1?"m14.5 6-6 6 6 6":"m9.5 6 6 6-6 6"),p({class:"fui-hidden",textContent:m})})})};return Te({class:"fui-pagination",ariaLabel:r},()=>{be(()=>{g(-1,o),Ee(()=>Nl(t.value,f.value),(x)=>{if(typeof x!=="number"){Z({ariaHidden:!0},()=>{p({class:"fui-page-gap",textContent:"…"})});return}Z(()=>{L({type:"button",class:"fui-page",ariaLabel:l(x),ariaCurrent:a(()=>t.value===x?"page":void 0),textContent:String(x),onclick:()=>c(x)})})}),g(1,s)}),p({class:"fui-hidden",role:"status",textContent:u})})}var Fl=(e,t)=>`${Math.round(e/t*100)}%`;function tt(e){let{value:t,max:i=100,shape:r="line",format:o=Fl,labelHidden:s=!1}=e,l=D("progress"),u=a(()=>{let g=B(t)?t.value:t;return g===void 0?void 0:Math.min(Math.max(g,0),i)}),c=a(()=>u.value===void 0?void 0:o(u.value,i)),f=s?"fui-hidden":"fui-label";if(r==="circle")return n({class:"fui-progress-round"},()=>{n({class:"fui-progress-ring",role:"progressbar",ariaLabelledBy:l,ariaValueMin:0,ariaValueMax:i,ariaValueNow:u,ariaValueText:c},()=>{U({ariaHidden:!0,viewBox:"0 0 40 40",fill:"none",strokeWidth:4},()=>{Be({class:"fui-progress-track",cx:20,cy:20,r:17}),Be({class:"fui-progress-part",cx:20,cy:20,r:17,pathLength:100,strokeLinecap:"round",strokeDasharray:a(()=>`${u.value===void 0?28:u.value/i*100} 200`)})})}),p({id:l,class:f,textContent:e.label}),p({class:"fui-slider-value",ariaHidden:!0,textContent:a(()=>c.value??"")})});return n({class:"fui-field"},()=>{n({class:"fui-slider-head"},()=>{ce({class:f,htmlFor:l,textContent:e.label}),p({class:"fui-slider-value",ariaHidden:!0,textContent:a(()=>c.value??"")})});let g=za({id:l,class:"fui-progress",max:i,ariaValueText:c});j(()=>{if(u.value===void 0)g.removeAttribute("value");else g.value=u.value})})}function Ve(e){let{value:t,options:i,row:r=!1,name:o=D("radio"),required:s=!1,disabled:l=!1}=e,u=D("group");return Oi({class:"fui-group",role:"radiogroup",disabled:l,...s?{ariaRequired:"true"}:{},ariaInvalid:Oe(e),ariaDescribedBy:De(u,e)},()=>{Ai({class:"fui-label"},()=>{if(p(e.label),s)p({class:"fui-star",ariaHidden:!0,textContent:" *"})}),n({class:r?"fui-options fui-options-row":"fui-options"},()=>{for(let c of i)ce({class:"fui-choice"},()=>{we({type:"radio",class:"fui-radio",name:o,value:c.value,required:s,disabled:c.disabled??!1,checked:a(()=>t.value===c.value),onchange:()=>t.value=c.value}),p(c.label)})}),He(u,e)})}function lt(e){let{value:t,options:i,name:r,required:o=!1,disabled:s=!1}=e,l=D("field");return n({class:"fui-field"},()=>{ce({class:"fui-label",htmlFor:l},()=>{if(p(e.label),o)p({class:"fui-star",ariaHidden:!0,textContent:" *"})}),Wa({id:l,class:"fui-input fui-select",...r===void 0?{}:{name:r},required:o,disabled:s,value:t,ariaInvalid:Oe(e),ariaDescribedBy:De(l,e),onchange:(u)=>{let c=i[u.currentTarget.selectedIndex];if(c)t.value=c.value}},()=>{for(let u of i)wa(u.label,{value:u.value,disabled:u.disabled??!1})}),He(l,e)})}var Gl=500;function it(e){let{label:t,shape:i="text",count:r=3}=e,o=a(d("")),s=setTimeout(()=>o.value=t,Gl);N(()=>clearTimeout(s));let l=()=>{for(let u=0;u<r;u++)n({class:"fui-bone fui-bone-line"})};return n({class:"fui-skeleton"},()=>{p({class:"fui-hidden",role:"status",textContent:o}),n({class:`fui-bones fui-bones-${i}`,ariaHidden:!0},()=>{if(i==="text")l();else if(i==="list")for(let u=0;u<r;u++)n({class:"fui-bones-row"},()=>{n({class:"fui-bone fui-bone-round"}),n({class:"fui-bones-words"},()=>{n({class:"fui-bone fui-bone-line"}),n({class:"fui-bone fui-bone-line"})})});else if(i==="card")n({class:"fui-bone fui-bone-picture"}),n({class:"fui-bones-words"},()=>{n({class:"fui-bone fui-bone-title"}),l()});else n({class:"fui-bone fui-bone-picture"})})})}function Ue(e){let{value:t,min:i=0,max:r=100,step:o=1,format:s=String,name:l,disabled:u=!1}=e,c=D("slider"),f=a(()=>s(t.value)),g=a(()=>`${r>i?(t.value-i)/(r-i)*100:0}%`);return n({class:"fui-field"},()=>{n({class:"fui-slider-head"},()=>{ce({class:"fui-label",htmlFor:c,textContent:e.label}),p({class:"fui-slider-value",ariaHidden:!0,textContent:f})}),we({type:"range",id:c,class:"fui-slider",min:i,max:r,step:o,disabled:u,value:t,ariaValueText:f,style:{"--filled":g},...l===void 0?{}:{name:l},oninput:(x)=>t.value=x.currentTarget.valueAsNumber})})}var Ua=(e)=>4e3+80*e.length,ql=150,_a=()=>{let e=nt("dialog[open]");return e.ok?e.value.filter((t)=>t.matches(":modal")):[]};function ci(e){let{text:t,open:i,action:r,stay:o=!1,closeLabel:s="Close"}=e,l=r!==void 0||o,u,c,f=document.createComment("snackbar"),g=a(d(!0)),x=n({class:"fui-snackbar-region",role:"status",tabIndex:-1,onfocusin:(m)=>{if(m.relatedTarget instanceof HTMLElement&&!m.currentTarget.contains(m.relatedTarget))u=m.relatedTarget}},()=>{J(i,()=>{n({class:"fui-snackbar",popover:"manual"},(m,b)=>{if(c=m,h({class:"fui-snackbar-text",textContent:a(()=>g.value?B(t)?t.value:t:"")}),l){let w=()=>{if(u?.isConnected)u.focus();else x.focus();i.value=!1};if(r)L({type:"button",class:"fui-snackbar-action",textContent:r.label,onclick:()=>{w(),r.onclick()}});L({type:"button",class:"fui-close",ariaLabel:s,onclick:w},()=>{re(Ke)})}b(()=>{if("showPopover"in m)m.showPopover()})})})});if(j(()=>{if(!i.value)return;let m=!1,b=_a(),w,E=()=>{clearTimeout(w),w=setTimeout(()=>{w=void 0,g.value=!0},ql)},k=()=>{x.remove(),f.replaceWith(x),m=!1},T=()=>{let S=_a();b=[...b.filter((O)=>S.includes(O)),...S.filter((O)=>!b.includes(O))];let W=b.at(-1);if(W&&!W.contains(m?f:x)){if(x.parentNode===W)return;if(!m)x.replaceWith(f);m=!0,W.append(x)}else if(m)k();else return;if(w!==void 0)g.value=!1,E();if(c?.isConnected&&"showPopover"in c&&!c.matches(":popover-open"))c.showPopover()};E(),T();let P=new MutationObserver(T);P.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["open"]}),N(()=>{if(P.disconnect(),clearTimeout(w),g.value=!0,m)k()})}),!l)j(()=>{if(!i.value)return;let m=()=>{if(document.hidden)b=setTimeout(m,Ua(B(t)?t.peek():t));else if(c?.matches(":hover"))b=setTimeout(m,1e3);else i.value=!1},b=setTimeout(m,Ua(B(t)?t.value:t));N(()=>clearTimeout(b))});return x}function ut(e){let{label:t,steps:i,step:r,onback:o,vertical:s=!1,doneLabel:l="Done",stepLabel:u=(f,g)=>`Step ${f} of ${g}`}=e,c=a(()=>B(r)?r.value:r);return n({class:s?"fui-stepper fui-stepper-vertical":"fui-stepper"},()=>{p({class:"fui-hidden",role:"status",textContent:a(()=>{let f=i[c.value-1];return f===void 0?"":`${u(c.value,i.length)}: ${f.label}`})}),Wi({role:"list",class:"fui-steps",ariaLabel:t},()=>{i.forEach((f,g)=>{let x=g+1,m=a(()=>x<c.value),b=a(()=>c.value===x?"step":void 0),w=()=>{p({class:"fui-step-mark",ariaHidden:!0},()=>{p({class:"fui-step-number",textContent:String(x)}),re("m6 12.5 4 4 8-9")}),p({class:"fui-step-words"},()=>{if(p({class:"fui-hidden",textContent:a(()=>m.value?`${l}: `:"")}),p({class:"fui-step-label",textContent:f.label}),f.text!==void 0)p({class:"fui-step-text",textContent:f.text})})};Z({class:{"fui-step":!0,"fui-step-done":m}},()=>{if(o===void 0){p({class:"fui-step-body",ariaCurrent:b},w);return}L({type:"button",class:"fui-step-body",ariaCurrent:b,ariaDisabled:a(()=>m.value?void 0:"true"),onclick:()=>{if(m.peek())o(x)}},w)})})})})}function Me(e){let{checked:t,disabled:i=!1}=e,r=a(()=>B(i)?i.value:i),o=()=>{if(r.peek())return;t.value=!t.value};return L({type:"button",role:"switch",class:"fui-switch",ariaChecked:t,ariaDisabled:a(()=>r.value?"true":void 0),...i===!0?{}:{onclick:o}},()=>{p({class:"fui-switch-track",ariaHidden:!0}),p(e.label)})}var jl=new Intl.Collator(void 0,{numeric:!0}),Ya=(e,t)=>typeof e==="number"&&typeof t==="number"?e-t:jl.compare(String(e),String(t));function _e(e){let{columns:t,rows:i,empty:r="Nothing to show",sortLabel:o=(m,b)=>`${m}: sorted ${b}`}=e,s=D("table"),l=t.findIndex((m)=>m.sorted!==void 0&&m.sort!==void 0),u=a({column:l,down:t[l]?.sorted==="descending"},"column","down"),c=()=>typeof i==="function"?i():i,f=()=>{let m=t[u.column]?.sort,b=u.down;if(m===void 0)return c();return c().map((w)=>({row:w,key:m(w)})).sort((w,E)=>{if(w.key===void 0||E.key===void 0)return Number(w.key===void 0)-Number(E.key===void 0);return b?Ya(E.key,w.key):Ya(w.key,E.key)}).map(({row:w})=>w)},g=a(d("")),x=a(d(!1));return n({class:"fui-table-box",role:"group",ariaLabelledBy:s,tabIndex:a(()=>x.value?0:void 0)},(m)=>{let b=$i({class:"fui-table"},()=>{Ca({id:s,class:"fui-table-caption",textContent:e.caption}),Bi(()=>{At(()=>{t.forEach(({header:E,sort:k,align:T="start"},P)=>{let S=`fui-cell-${T}`;if(k===void 0){Lt({scope:"col",class:S,textContent:E});return}let W=a(()=>u.column!==P?"none":u.down?"descending":"ascending");Lt({scope:"col",class:S,ariaSort:W},()=>{L({type:"button",class:"fui-table-sort",onclick:()=>{ht(()=>{u.down=u.column===P&&!u.down,u.column=P,g.value=o(E,u.down?"descending":"ascending")})}},()=>{p(E),p({class:"fui-table-arrow",ariaHidden:!0})})})})})}),Ii(()=>{Ee(f,(E)=>{At(()=>{t.forEach(({cell:k,align:T="start"},P)=>{let S=()=>{let W=k(E);if(typeof W==="string"||typeof W==="number")p(String(W))};if(P===0)Lt({scope:"row",class:`fui-cell-${T}`},S);else Et({class:`fui-cell-${T}`},S)})})}),J(()=>c().length===0,()=>{At(()=>{Et({colSpan:t.length,class:"fui-table-empty",textContent:r})})})})});p({class:"fui-hidden",role:"status",textContent:g});let w=new ResizeObserver(()=>{x.value=m.scrollWidth>m.clientWidth+1});w.observe(m),w.observe(b),N(()=>w.disconnect())})}function $t(e){let{value:t,tabs:i}=e,r=D("tabs"),o=[],s=[],l=(u)=>{let c=i.findIndex((w)=>w.value===t.peek()),f=i.length-1,g,[x,m]=getComputedStyle(u.currentTarget).direction==="rtl"?["ArrowLeft","ArrowRight"]:["ArrowRight","ArrowLeft"];if(u.key===x)g=c===f?0:c+1;else if(u.key===m)g=c<=0?f:c-1;else if(u.key==="Home")g=0;else if(u.key==="End")g=f;else return;let b=i[g];if(b===void 0)return;u.preventDefault(),t.value=b.value,o[g]?.focus()};return n({class:"fui-tabs"},()=>{n({class:"fui-tablist",role:"tablist",ariaLabel:e.label,onkeydown:l},()=>{i.forEach((u,c)=>{o.push(L({type:"button",role:"tab",id:`${r}-tab-${c}`,class:"fui-tab",textContent:u.label,ariaSelected:a(()=>t.value===u.value?"true":"false"),ariaControls:`${r}-panel-${c}`,tabIndex:a(()=>t.value===u.value?0:-1),onclick:()=>t.value=u.value}))})}),i.forEach((u,c)=>{s.push(n({role:"tabpanel",id:`${r}-panel-${c}`,class:"fui-tabpanel",ariaLabelledBy:`${r}-tab-${c}`,tabIndex:0,hidden:a(()=>t.value!==u.value)},u.content))}),j(()=>{let u=t.value,c=i.findIndex((f)=>f.value===u);if(s.some((f,g)=>g!==c&&f.contains(document.activeElement)))o[c]?.focus()})})}function ne(e){let{value:t,type:i="text",rows:r,placeholder:o,autocomplete:s,inputMode:l,enterKeyHint:u,name:c,required:f=!1,disabled:g=!1}=e,x=D("field"),m={id:x,class:"fui-input",value:t,required:f,disabled:g,ariaInvalid:Oe(e),ariaDescribedBy:De(x,e),...c===void 0?{}:{name:c},...o===void 0?{}:{placeholder:o},...s===void 0?{}:{autocomplete:s},...l===void 0?{}:{inputMode:l},...u===void 0?{}:{enterKeyHint:u}};return n({class:"fui-field"},()=>{if(ce({class:"fui-label",htmlFor:x},()=>{if(p(e.label),f)p({class:"fui-star",ariaHidden:!0,textContent:" *"})}),r===void 0)we({...m,type:i,oninput:(b)=>t.value=b.currentTarget.value});else Ha({...m,rows:r,oninput:(b)=>t.value=b.currentTarget.value});He(x,e)})}function Yt(e){let{label:t,pressed:i,icon:r,size:o="medium",disabled:s=!1}=e;return L({type:"button",class:["fui-button",`fui-button-${o}`,"fui-toggle",r?"fui-button-icon":""],ariaPressed:i,disabled:s,onclick:()=>i.value=!i.value},()=>{r?.(),p({class:r?"fui-hidden":"",textContent:t})})}function It(e){let{value:t,options:i,labelHidden:r=!1,size:o="medium",name:s=D("toggle"),disabled:l=!1}=e;return Oi({class:"fui-group",role:"radiogroup",disabled:l},()=>{Ai({class:r?"fui-hidden":"fui-label fui-toggle-label",textContent:e.label}),n({class:"fui-toggles"},()=>{for(let u of i)ce({class:["fui-button",`fui-button-${o}`,"fui-toggle",u.icon?"fui-button-icon":""]},()=>{we({type:"radio",class:"fui-toggle-radio",name:s,value:u.value,disabled:u.disabled??!1,checked:a(()=>t.value===u.value),onchange:()=>t.value=u.value}),u.icon?.(),p({class:u.icon?"fui-hidden":"",textContent:u.label})})})})}function Ne(e,t){let{text:i,side:r="top"}=e,o=D("tooltip"),s=a(d(!1)),l=()=>{s.value=!0},u=()=>{s.value=!1};return p({class:"fui-tooltip-host",onfocusin:l,onfocusout:u,onmouseenter:l,onmouseleave:(c)=>{let f=document.activeElement;if(f===null||!c.currentTarget.contains(f)||!f.matches(":focus-visible"))u()}},()=>{let c=t();if(c.getAttribute("aria-label")!==i){let g=c.getAttribute("aria-describedby");c.setAttribute("aria-describedby",g===null?o:`${g} ${o}`)}let f=p({id:o,role:"tooltip",class:"fui-floating fui-tooltip",popover:"manual",hidden:a(()=>!s.value)},()=>{p({class:"fui-tooltip-text",textContent:i})});_t({anchor:c,box:f,open:s,side:r,align:"center",gap:0}),j(()=>{if(!s.value)return;let g=(x)=>{if(x.key!=="Escape")return;x.preventDefault(),u()};document.addEventListener("keydown",g,{capture:!0}),N(()=>document.removeEventListener("keydown",g,{capture:!0}))})})}function Ar(){return n({class:"wide"},()=>{Pe({title:"When does my order arrive?",open:!0},()=>{h("Within three working days. You get a message when it is on its way.")}),Pe({title:"Can I send it back?"},()=>{h("Yes, for 30 days, and it costs nothing.")}),Pe({title:"How can I pay?"},()=>{h("By card, by transfer, or when it arrives.")})})}function Wr(){return n({class:"wide"},()=>{Pe({title:"Monday",group:"days",open:!0},()=>{h("Arrive, and walk along the river.")}),Pe({title:"Tuesday",group:"days"},()=>{h("The castle early, the museum after lunch.")}),Pe({title:"Wednesday",group:"days"},()=>{h("The train to the coast.")})})}function $r(){let e=a(d(!1));return n({class:"stack wide"},()=>{y({label:a(()=>e.value?"Hide the details":"Show the details"),variant:"outlined",onclick:()=>e.value=!e.value}),Pe({title:"Details",open:e},()=>{h("Two rooms, one balcony, third floor.")})})}var Ja={slug:"accordion",name:"Accordion",intro:"A title that opens to show more.",sections:[{id:"basic",title:"Basic accordion",file:"accordion/basic",demo:Ar,text:"What is inside goes in the second argument. The browser's own search finds text in a closed one, and opens it."},{id:"group",title:"One at a time",file:"accordion/group",demo:Wr,text:"Accordions with the same `group` close each other."},{id:"signal",title:"From outside",file:"accordion/signal",demo:$r,text:"Pass a signal as `open` to follow it and change it."}],props:{title:{type:"string",required:!0,text:"The line that is always there."},open:{type:"boolean | WritableSignal<boolean>",initial:"false",text:"Whether the rest shows: how it starts, or a signal to follow and change."},level:{type:"2 | 3 | 4",text:"Makes the title a heading, so that screen readers find it among the headings."},group:{type:"string",text:"Accordions with the same group open one at a time."}}};function Ir(){return n({class:"stack wide"},()=>{Ae({severity:"success",text:"Your changes are saved."}),Ae({severity:"info",text:"Version 2 comes out on Monday."}),Ae({severity:"warning",text:"Your trial ends in 3 days."}),Ae({severity:"error",text:"The payment didn't go through."})})}function Br(){return n({class:"stack wide"},()=>{Ae({severity:"error",title:"The payment didn't go through",text:"Your bank declined the card. Try another one, or pay by transfer."})})}function Or(){let e=a(d(!1));return n({class:"stack wide"},()=>{y({label:"Save",onclick:()=>e.value=!0}),Ae({severity:"success",text:"Your changes are saved.",open:e,closeLabel:"Close the message"})})}var Za={slug:"alert",name:"Alert",intro:"A message in the page: how something went, or what to know first.",sections:[{id:"severity",title:"Severity",file:"alert/severity",demo:Ir,text:"Four kinds, each with its own color and icon. Screen readers say the kind in words, which `severityLabel` changes."},{id:"title",title:"With a title",file:"alert/title",demo:Br,text:"A title for a message that takes more than a line."},{id:"close",title:"Opening and closing",file:"alert/close",demo:Or,text:"With `open`, the alert shows while the signal is true and has a button that closes it. Screen readers say the message when it comes up."}],props:{text:{type:"string | Signal<string>",required:!0,text:"The message."},title:{type:"string",text:"A short line above the message."},severity:{type:'"info" | "success" | "warning" | "error"',initial:'"info"',text:"What kind it is. Warnings and errors interrupt a screen reader, the others wait."},severityLabel:{type:"string",text:'What kind it is in words, for screen readers. Without it: "Information", "Success", "Warning" or "Error".'},open:{type:"WritableSignal<boolean>",text:"Whether it shows. With it, the alert has a button that closes it."},closeLabel:{type:"string",initial:'"Close"',text:"What that button is called."}}};function Dr(){return n({class:"full-bar"},()=>{si({title:"Lamps & co",href:"#/app-bar",linksLabel:"Lamps & co",links:[{label:"Shop",href:"#/app-bar",current:!0},{label:"Repairs",href:"#/app-bar"},{label:"About us",href:"#/app-bar"}]})})}function Hr(){return n({class:"full-bar narrow-bar"},()=>{si({title:"Notes",href:"#/app-bar",linksLabel:"Notes",logo:()=>{U({ariaHidden:!0,width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinejoin:"round"},()=>{fe({d:"M5 3h10l4 4v14H5zM9 12h6M9 16h6"})})},links:[{label:"All notes",href:"#/app-bar",current:!0},{label:"Shared",href:"#/app-bar"}],actions:()=>{y({label:"New",size:"small",onclick:()=>{}}),$e({label:"Ada",size:"small",variant:"text",items:[{label:"Settings",href:"#/app-bar"},{label:"Sign out",onclick:()=>{}}]})}})})}var Ka={slug:"app-bar",name:"App Bar",intro:"The bar at the top of every page.",sections:[{id:"basic",title:"Basic app bar",file:"app-bar/basic",demo:Dr,text:"The name of the site and its main pages. Put it first in `body()`, outside of `main()`. `current` marks the page people are on, or the part it is in."},{id:"actions",title:"In a narrow place",file:"app-bar/actions",demo:Hr,text:"Where the links have no room, a button opens them in a Drawer. `actions` draws what is at the end, and `logo` what is before the title."}],props:{title:{type:"string",required:!0,text:"What the site or app is called."},href:{type:"string",text:"Where the title leads, usually the front page."},logo:{type:"() => void",text:'Draws a logo before the title. Give it `ariaHidden: true`, or `alt: ""`.'},links:{type:"{ label: string; href: string; current?: boolean | Signal<boolean> }[]",text:"The main pages."},actions:{type:"() => void",text:"Draws buttons at the end."},sticky:{type:"boolean",initial:"false",text:"Whether it stays at the top while the page scrolls."},linksLabel:{type:"string",initial:'"Main"',text:"What the links are, for screen readers."},menuLabel:{type:"string",initial:'"Menu"',text:"What the button for the links is called, and the title above them."}}};var Vl=["Athens","Berlin","Évora","Helsinki","Lisbon","Ljubljana","Madrid","Oslo","Paris","Porto","Prague","Vienna"];function zr(){let e=a(d(void 0));return n({class:"stack"},()=>{Xe({label:"City",value:e,options:Vl.map((t)=>({value:t,label:t}))}),h(a(()=>`You chose: ${e.value??"nothing yet"}`))})}var Ul=[{value:"ATH",label:"Athens (ATH)"},{value:"LIS",label:"Lisbon (LIS)"},{value:"OSL",label:"Oslo (OSL)"}];function Rr(){let e=a(d(void 0)),t=a(d(!1));return n({class:"stack"},()=>{Ze({class:"stack",noValidate:!0,onsubmit:(i)=>{i.preventDefault(),t.value=!0}},()=>{Xe({label:"Flying from",name:"from",value:e,options:Ul,empty:"We don't fly from there",required:!0,helper:"A city or the airport's code.",error:a(()=>t.value&&e.value===void 0?"Choose an airport from the list":"")}),y({label:"Find flights",type:"submit"})})})}function Nr(){let e=a(d("12c")),t=a(d("pasta"));return n({class:"stack"},()=>{Xe({label:"Seat",value:e,options:[{value:"12a",label:"12A, window",disabled:!0},{value:"12b",label:"12B, middle"},{value:"12c",label:"12C, aisle"}]}),Xe({label:"Meal",value:t,options:[{value:"pasta",label:"Pasta"}],disabled:!0,helper:"It can't be changed on the day of the flight."})})}var Qa={slug:"autocomplete",name:"Autocomplete",intro:"A field that finds an option while you type.",sections:[{id:"basic",title:"Basic autocomplete",file:"autocomplete/basic",demo:zr,text:"For lists that are too long for a Select, up to some hundred options. The arrow keys move in the list, Enter takes the option they are at, or the first match. Accents don't matter: `evora` finds Évora. Only an option can be chosen, so other text goes when the field is left."},{id:"error",title:"In a form",file:"autocomplete/error",demo:Rr,text:"`name` sends the value, not the label. `empty` is what the list says when nothing matches."},{id:"disabled",title:"Disabled",file:"autocomplete/disabled",demo:Nr,text:"One option, or the whole field. Say why, or how to change it, in `helper`."}],props:{label:{type:"string",required:!0,text:"What to choose. It is the field's name for screen readers."},value:{type:"WritableSignal<T | undefined>",required:!0,text:"The value of the chosen option, or `undefined` while none is."},options:{type:"Option<T>[] | (() => Option<T>[])",required:!0,text:"What there is to choose from: a `value` and a `label`, and maybe `disabled`. With a function or a signal, the list follows what it reads."},empty:{type:"string",initial:'"No matches"',text:"What the list says when nothing matches."},goneLabel:{type:"(text: string) => string",text:'What screen readers say when the field is left and its text was no option. Without it, "… is not an option".'},helper:{type:"string",text:"Help that is always there."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},placeholder:{type:"string",text:"An example of what to type. It goes away while typing."},inputMode:{type:'"text" | "numeric" | "decimal" | "tel" | "email" | "url" | "search"',text:"Which keys a phone shows."},enterKeyHint:{type:'"enter" | "done" | "go" | "next" | "previous" | "search" | "send"',text:"What the Enter key of a phone says."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether something has to be chosen. The label shows a star: say once in the form what it means."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};var _l="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23c7d2fe'/%3E%3Ccircle cx='40' cy='31' r='15' fill='%234338ca'/%3E%3Cpath d='M10 80a30 28 0 0 1 60 0Z' fill='%234338ca'/%3E%3C/svg%3E";function Fr(){return n({class:"row"},()=>{oe({name:"Ada Lovelace",src:_l}),oe({name:"Grace Hopper"}),oe({name:"Alan Turing",src:"/no-such-picture.jpg"})})}function Gr(){return n({class:"row"},()=>{oe({name:"Katherine Johnson",size:"small"}),oe({name:"Katherine Johnson"}),oe({name:"Katherine Johnson",size:"large"})})}function qr(){return n({class:"row"},()=>{oe({name:"Margaret Hamilton",decorative:!0}),h("Margaret Hamilton")})}var Xa={slug:"avatar",name:"Avatar",intro:"A person as a round picture, or the first letters of their name.",sections:[{id:"basic",title:"Basic avatar",file:"avatar/basic",demo:Fr,text:"Without a picture, or when it does not load, the first letters of the name show. The same name always has the same color."},{id:"sizes",title:"Sizes",file:"avatar/sizes",demo:Gr,text:"Small, medium and large."},{id:"beside",title:"Next to the name",file:"avatar/beside",demo:qr,text:"With `decorative`, screen readers say the name once."}],props:{name:{type:"string",required:!0,text:"Whose it is. It is the picture's text for screen readers."},src:{type:"string",text:"The address of a picture."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"Its size."},decorative:{type:"boolean",initial:"false",text:"Whether the name is next to it already."}}};function jr(){let e=a(d(3));return n({class:"row"},()=>{gt({count:e,label:(t)=>t===1?"1 unread message":`${t} unread messages`},()=>y({label:"Inbox",variant:"outlined",onclick:()=>e.value=0})),y({label:"Get a message",variant:"text",onclick:()=>e.value++})})}function Vr(){return n({class:"row"},()=>{gt({count:250,label:(e)=>`${e} points`,color:"primary"},()=>oe({name:"Ada Lovelace"})),gt({count:1,label:()=>"online",color:"success",dot:!0},()=>oe({name:"Grace Hopper"}))})}var es={slug:"badge",name:"Badge",intro:"A small number on the corner of something.",sections:[{id:"basic",title:"Basic badge",file:"badge/basic",demo:jr,text:"`label` says what is counted, for screen readers. At 0 the badge is gone."},{id:"max",title:"Large numbers, and a dot",file:"badge/max",demo:Vr,text:"After `max` it shows a plus. `dot` shows no number at all; the label still says what it means."}],props:{count:{type:"number | Signal<number>",required:!0,text:"How many. At 0 the badge is gone."},label:{type:"(count: number) => string",required:!0,text:"What is counted, for screen readers."},max:{type:"number",initial:"99",text:"The highest number it shows."},dot:{type:"boolean",initial:"false",text:"A dot in place of the number."},color:{type:"Color",initial:'"error"',text:"Its color."}}};function Ur(){return n({class:"row"},()=>{ui({pages:[{label:"Components",href:"#/"},{label:"Navigation",href:"#/#navigation"}],current:"Breadcrumbs"})})}var ts={slug:"breadcrumbs",name:"Breadcrumbs",intro:"Where a page is in a site.",sections:[{id:"basic",title:"Basic breadcrumbs",file:"breadcrumbs/basic",demo:Ur,text:"Links to the pages above this one, from the top, and then the name of this one."}],props:{pages:{type:"{ label: string; href: string }[]",required:!0,text:"The pages above this one, from the top."},current:{type:"string",required:!0,text:"What this page is called."},label:{type:"string",initial:'"Breadcrumbs"',text:"What the links are, for screen readers."}}};function _r(){return n({class:"row"},()=>{y({label:"Publish",onclick:()=>console.log("publish")}),y({label:"Save draft",variant:"outlined",onclick:()=>console.log("save draft")}),y({label:"Discard",variant:"text",onclick:()=>console.log("discard")})})}function Yr(){let e=a(d(0));return n({class:"row"},()=>{y({label:"Add one",onclick:()=>e.value++}),h(a(()=>`Pressed ${e.value} times`),{role:"status"})})}function Jr(){return n({class:"row"},()=>{y({label:"Save",onclick:()=>console.log("save")}),y({label:"Cancel",color:"neutral",onclick:()=>console.log("cancel")}),y({label:"Approve",color:"success",onclick:()=>console.log("approve")}),y({label:"Pause",color:"warning",onclick:()=>console.log("pause")}),y({label:"Delete",color:"error",onclick:()=>console.log("delete")})})}function Zr(){return n({class:"row"},()=>{y({label:"Small",size:"small",onclick:()=>console.log("small")}),y({label:"Medium",onclick:()=>console.log("medium")}),y({label:"Large",size:"large",onclick:()=>console.log("large")})})}var is=(e)=>U({ariaHidden:!0,width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2},()=>{fe({d:e})});function Kr(){return n({class:"row"},()=>{y({label:"Delete",variant:"outlined",color:"error",startIcon:()=>is("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"),onclick:()=>console.log("delete")}),y({label:"Send",endIcon:()=>is("M4 12h16m-6-6 6 6-6 6"),onclick:()=>console.log("send")})})}function Qr(){let e=a(d(!1)),t=a(d("")),i=()=>{t.value="",e.value=!0,setTimeout(()=>{e.value=!1,t.value="Saved"},2e3)};return n({class:"row"},()=>{y({label:"Save",loading:e,loadingLabel:"Saving",onclick:i}),h(t,{role:"status"})})}function Xr(){return n({class:"row"},()=>{y({label:"Publish",disabled:!0}),y({label:"Save draft",variant:"outlined",disabled:!0}),y({label:"Discard",variant:"text",disabled:!0})})}var rs={slug:"button",name:"Button",intro:"Something to press that does something: save, send, delete.",sections:[{id:"variants",title:"Basic button",file:"button/variants",demo:_r,text:"Three variants, from the most to the least prominent. Use `contained` for the main action on a page, and `outlined` or `text` for the ones next to it."},{id:"click",title:"Handling clicks",file:"button/click",demo:Yr,text:"Pass what a press does as `onclick`. It works with the mouse, the keyboard and touch."},{id:"colors",title:"Color",file:"button/colors",demo:Jr,text:"The color says what kind of action it is. Not everyone sees it, so let the label say it too."},{id:"sizes",title:"Sizes",file:"button/sizes",demo:Zr,text:"The smallest is still 32 pixels high, which is easy to hit with a finger."},{id:"icons",title:"With icons",file:"button/icons",demo:Kr,text:"An icon goes before or after the label. It is decoration, so screen readers skip it."},{id:"loading",title:"Loading",file:"button/loading",demo:Qr,text:"While `loading` is true, the button shows a spinner and ignores presses. It keeps the focus, so nobody using a keyboard loses their place. Screen readers say `loadingLabel`; say yourself how it went."},{id:"disabled",title:"Disabled",file:"button/disabled",demo:Xr,text:"For an action that isn't possible right now. Say why nearby: a disabled button can't explain itself."}],props:{label:{type:"string | Signal<string>",required:!0,text:"What the button says. It is also its name for screen readers."},onclick:{type:"(event: MouseEvent) => void",text:"What a press does. Not needed for a submit button in a form."},variant:{type:'"contained" | "outlined" | "text"',initial:'"contained"',text:"How much it stands out."},color:{type:'"primary" | "neutral" | "success" | "warning" | "error"',initial:'"primary"',text:"What kind of action it is."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"How big it is."},type:{type:'"button" | "submit" | "reset"',initial:'"button"',text:"What it does in a form."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be pressed."},loading:{type:"Signal<boolean>",text:"While true it shows a spinner and ignores presses, and keeps the focus."},loadingLabel:{type:"string",initial:'"Loading"',text:"What screen readers say when loading turns true."},startIcon:{type:"() => void",text:"Draws an icon before the label."},endIcon:{type:"() => void",text:"Draws an icon after the label."},fullWidth:{type:"boolean",initial:"false",text:"As wide as what it is in."}}};function eo(){return xt({title:"Weekly report",subtitle:"Sent every Monday",level:3,actions:()=>{y({label:"Send it now",size:"small",onclick:()=>console.log("sent")}),y({label:"Pause",size:"small",variant:"text",onclick:()=>console.log("paused")})}},()=>{h("Visits, sales and returns of the past seven days.")})}var os=(e,t)=>U({ariaHidden:!0,viewBox:"0 0 320 140"},()=>{Pr({width:320,height:140,fill:e}),fe({d:"M0 140 90 50l60 60 60-80 110 110Z",fill:t})});function to(){return n({class:"tiles"},()=>{xt({title:"Mountains",href:"#/card",level:3,media:()=>os("#c7d2fe","#4f46e5")},()=>{h("Four days of walking.")}),xt({title:"Red hills",href:"#/card",level:3,media:()=>os("#fde68a","#b45309")},()=>{h("Two days by bike.")})})}var ns={slug:"card",name:"Card",intro:"One thing among others: a product, a person, an article.",sections:[{id:"basic",title:"Basic card",file:"card/basic",demo:eo,text:"A title, a line below it, content, and buttons at the bottom."},{id:"link",title:"A card that is a link",file:"card/link",demo:to,text:"With `href`, the whole card can be clicked, and screen readers find one link, named by the title."}],props:{title:{type:"string",required:!0,text:"What the card is about."},subtitle:{type:"string",text:"A line below the title."},level:{type:"2 | 3 | 4",initial:"2",text:"Which heading the title is: one below the heading the cards are under."},href:{type:"string",text:"Where the title leads. The whole card can then be clicked."},media:{type:"() => void",text:"Draws a picture across the top."},actions:{type:"() => void",text:"Draws buttons at the bottom."}}};function io(){let e=a(d(!0)),t=a(d(!1));return n({class:"stack"},()=>{se({label:"News about the product",checked:e}),se({label:"Offers from partners",checked:t})})}function ro(){let e=a(d(!0)),t=a(d(!1));return n({class:"stack"},()=>{se({label:"Everything",checked:a(()=>e.value&&t.value),indeterminate:a(()=>e.value!==t.value),onchange:(i)=>ht(()=>{e.value=i,t.value=i})}),se({label:"Photos",checked:e}),se({label:"Videos",checked:t})})}function oo(){let e=a(d(!1)),t=a(d(!1)),i=a(()=>t.value&&!e.value?"Agree to the terms to go on.":"");return Ze({class:"stack",noValidate:!0,onsubmit:(r)=>{r.preventDefault(),t.value=!0}},()=>{se({label:"I agree to the terms",checked:e,required:!0,helper:"You can read them first.",error:i}),y({label:"Go on",type:"submit"}),h(a(()=>t.value&&e.value?"Thank you.":""),{role:"status"})})}function no(){return n({class:"stack"},()=>{se({label:"Required for the site to work",checked:a(d(!0)),disabled:!0}),se({label:"Not available in your country",checked:a(d(!1)),disabled:!0})})}var as={slug:"checkbox",name:"Checkbox",intro:"A box to check: for a choice in a form, or several from a list.",sections:[{id:"basic",title:"Basic checkbox",file:"checkbox/basic",demo:io,text:"Pass a signal as `checked`: the box shows it and writes it. A click on the text checks the box too."},{id:"all",title:"Some of them checked",file:"checkbox/all",demo:ro,text:"A box that stands for several others shows a dash while only some are checked. What it shows is computed, so it says with `onchange` what a press does."},{id:"error",title:"Help and errors",file:"checkbox/error",demo:oo,text:"Help is always there. An error comes up below the box, and screen readers say it with the box."},{id:"disabled",title:"Disabled",file:"checkbox/disabled",demo:no,text:"For a choice that can't be made here. Say why in the label."}],props:{label:{type:"string",required:!0,text:"What is on or off."},checked:{type:"WritableSignal<boolean> | Signal<boolean>",required:!0,text:"Whether it is checked. The box writes it, unless there is an onchange."},onchange:{type:"(checked: boolean) => void",text:"What a change does, when checked is computed from something else."},indeterminate:{type:"Signal<boolean>",text:"While true it shows a dash."},helper:{type:"string",text:"Help that is always there, below it."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether the form can't be sent without it. The label shows a star: say once in the form what it means."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function ao(){return n({class:"row"},()=>{ze({label:"Draft"}),ze({label:"New",color:"primary"}),ze({label:"Paid",color:"success"}),ze({label:"Due soon",color:"warning"}),ze({label:"Overdue",color:"error"})})}function so(){let e=a({on:["Vegan","Open now","Near me"]},"on");return n({class:"row"},()=>{be({class:"row",ariaLabel:"Filters"},()=>{Ee(()=>e.on,(t)=>{Z(()=>{ze({label:t,color:"primary",onremove:()=>e.on=e.on.filter((i)=>i!==t)})})})}),n({role:"status"},()=>{J(()=>e.on.length===0,()=>h("No filters: every restaurant shows."))})})}var ss={slug:"chip",name:"Chip",intro:"A word or two about something.",sections:[{id:"colors",title:"Colors",file:"chip/colors",demo:ao,text:"For a tag or a status. Say what the color says in words too: a color does not reach everyone."},{id:"remove",title:"Removing one",file:"chip/remove",demo:so,text:"With `onremove` it has a button. Put several in a list; when one is removed, the focus goes to the next."}],props:{label:{type:"string",required:!0,text:"What it says."},color:{type:"Color",initial:'"neutral"',text:"Its color."},icon:{type:"() => void",text:"Draws an icon before the label."},onremove:{type:"() => void",text:"Takes it away. With it, the chip has a button."},removeLabel:{type:"string",text:'What that button is called. Without it, "Remove" and the label.'}}};function lo(){let e=a(d(!1));return n(()=>{y({label:"Delete the album…",variant:"outlined",color:"error",onclick:()=>e.value=!0}),di({title:"Delete the album?",open:e,actions:()=>{y({label:"Keep it",variant:"text",color:"neutral",onclick:()=>e.value=!1}),y({label:"Delete",color:"error",onclick:()=>e.value=!1})}},()=>{h("Its 24 photos are deleted too. You can't undo this.")})})}function uo(){let e=a(d(!1)),t=a(d("Summer")),i=a(d(""));return n({class:"row"},()=>{h(a(()=>`Album: ${t.value}`),{role:"status"}),y({label:"Rename…",variant:"outlined",onclick:()=>{i.value=t.value,e.value=!0}}),di({title:"Rename the album",open:e},()=>{Ze({class:"stack",onsubmit:(r)=>{r.preventDefault(),t.value=i.value,e.value=!1}},()=>{ne({label:"Name",value:i,required:!0}),y({label:"Rename",type:"submit"})})})})}var ls={slug:"dialog",name:"Dialog",intro:"A window over the page that has to be answered or closed first.",sections:[{id:"confirm",title:"Asking first",file:"dialog/confirm",demo:lo,text:"Set the signal to true to open it. The focus goes in, stays in, and returns to the button that opened it. Escape and a click outside close it. Name the buttons after what they do, not Yes and No."},{id:"form",title:"With a form",file:"dialog/form",demo:uo,text:"Any content goes in the second argument. Without `actions` there is a button that closes it, as not everyone has an Escape key."}],props:{title:{type:"string",required:!0,text:"What it is about or asks. It is the dialog's name for screen readers."},open:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is open. Closing it turns the signal false."},actions:{type:"() => void",text:"Draws the buttons at the bottom. Put the one that changes nothing first: it gets the focus. Without them, the dialog has a button that closes it."},closeLabel:{type:"string",initial:'"Close"',text:"What that button is called."}}};function co(){return n({class:"stack"},()=>{h("We open at nine, also on Sundays."),et(),h("The kitchen closes an hour before we do.")})}function fo(){return n({class:"stack"},()=>{y({label:"Sign in with a passkey",fullWidth:!0,onclick:()=>{}}),et({label:"or"}),y({label:"Send me a link",variant:"outlined",fullWidth:!0,onclick:()=>{}})})}function po(){return n({class:"row"},()=>{p("3 nights"),et({vertical:!0}),p("2 guests"),et({vertical:!0}),p("Breakfast")})}var us={slug:"divider",name:"Divider",intro:"A line between two parts.",sections:[{id:"basic",title:"Basic divider",file:"divider/basic",demo:co,text:"Where a heading starts the next part, no line is needed. Between the items of a List, use its `dividers`."},{id:"label",title:"With a word",file:"divider/label",demo:fo,text:"The word is part of the page, and screen readers read it."},{id:"vertical",title:"From top to bottom",file:"divider/vertical",demo:po,text:"`vertical` is for things in a row. It is as high as they are."}],props:{label:{type:"string",text:"A word or two in the middle of the line."},vertical:{type:"boolean",initial:"false",text:"From top to bottom, between things in a row (`display: flex`)."}}};var Yl=[{href:"#/accordion",name:"Accordion"},{href:"#/table",name:"Table"},{href:"#/tabs",name:"Tabs"}];function ho(){let e=a(d(!1));return n({class:"row"},()=>{y({label:"Open the menu",onclick:()=>e.value=!0}),st({title:"Pages",open:e},()=>{Te({ariaLabel:"Pages"},()=>{be({class:"drawer-links"},()=>{for(let t of Yl)Z(()=>{G(t.href,t.name,{onclick:()=>e.value=!1})})})})})})}var Jl=[{side:"left",label:"Left"},{side:"top",label:"Top"},{side:"bottom",label:"Bottom"},{side:"right",label:"Right"}];function mo(){return n({class:"row"},()=>{for(let{side:e,label:t}of Jl){let i=a(d(!1));y({label:t,variant:"outlined",onclick:()=>i.value=!0}),st({title:`From the ${e}`,side:e,open:i},()=>h("Escape or a click outside closes it."))}})}function bo(){let e=a(d(!1)),t=a(d(!0)),i=a(d(40));return n({class:"row"},()=>{y({label:"Filters",variant:"outlined",color:"neutral",onclick:()=>e.value=!0}),h(a(()=>`Up to €${i.value}${t.value?", in stock":""}`)),st({title:"Filters",side:"right",open:e},()=>{n({class:"stack"},()=>{se({label:"In stock",checked:t}),Ue({label:"Highest price",value:i}),y({label:"Show lamps",onclick:()=>e.value=!1})})})})}var ds={slug:"drawer",name:"Drawer",intro:"A panel that comes in from an edge of the window.",sections:[{id:"basic",title:"Basic drawer",file:"drawer/basic",demo:ho,text:"Set the signal to true to open it. The focus goes in, stays in, and returns to the button that opened it. Its close button, Escape and a click outside close it. A link to another page has to close it too."},{id:"sides",title:"Which side",file:"drawer/sides",demo:mo,text:"`side` is the edge it comes from."},{id:"filters",title:"With fields",file:"drawer/filters",demo:bo,text:"Any content goes in the second argument."}],props:{title:{type:"string",required:!0,text:"What is in it. It is the drawer's name for screen readers."},open:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is open. Closing it turns the signal false."},side:{type:'"left" | "right" | "top" | "bottom"',initial:'"left"',text:"The edge of the window it comes from."},closeLabel:{type:"string",initial:'"Close"',text:"What its close button is called."}}};function go(){return n({class:"stack"},()=>{h(()=>{p("You can cancel for free until two days before. See "),qe({label:"how to cancel",href:"#/link"}),p(".")})})}function xo(){return n({class:"row"},()=>{qe({label:"Plan a trip",href:"#/link",variant:"contained"}),qe({label:"See all trips",href:"#/link",variant:"outlined"}),qe({label:"Prices",href:"#/link",variant:"text",color:"neutral"})})}function vo(){return n({class:"row"},()=>{qe({label:"Fia's documentation",href:"https://o-sofos.github.io/fia/",newTab:!0})})}var cs={slug:"link",name:"Link",intro:"Words that lead somewhere.",sections:[{id:"basic",title:"In text",file:"link/basic",demo:go,text:"It is underlined, so that nobody needs an eye for colors to find it. Its words say where it leads, also without the sentence around them."},{id:"button",title:"Like a button",file:"link/button",demo:xo,text:"`variant` makes it look like a Button. It still is a link: people can copy it or open it in a new tab. For something that happens on the page, use a Button."},{id:"new-tab",title:"In a new tab",file:"link/new-tab",demo:vo,text:"An arrow shows it, and screen readers say it. Use it only where leaving the page would lose something: the Back button doesn't work in a new tab."}],props:{label:{type:"string | Signal<string>",required:!0,text:"What it leads to, in words that make sense on their own."},href:{type:"string",required:!0,text:"The address."},variant:{type:'"inline" | "contained" | "outlined" | "text"',initial:'"inline"',text:"Underlined words, or a button."},color:{type:'"primary" | "neutral" | "success" | "warning" | "error"',initial:'"primary"',text:"Its color."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"Its size, when it looks like a button."},newTab:{type:"boolean",initial:"false",text:"Whether it opens in a new tab."},newTabLabel:{type:"string",initial:'"opens in a new tab"',text:"What screen readers say after the label then."}}};var Zl=[{name:"Ada Lovelace",does:"Mathematician"},{name:"Grace Hopper",does:"Wrote the first compiler"},{name:"Hedy Lamarr",does:"Actor and inventor"}];function yo(){return n({class:"stack"},()=>{je({label:"People"},()=>{for(let{name:e,does:t}of Zl)We({label:e,text:t,start:()=>oe({name:e,decorative:!0})})})})}function wo(){return Te({class:"stack",ariaLabel:"Account"},()=>{je({},()=>{We({label:"Profile",href:"#/list",current:!0}),We({label:"Security",href:"#/list"}),We({label:"Payments",href:"#/list",text:"Your card ends soon"})})})}var Kl=()=>{U({ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",fill:"currentColor"},()=>{for(let e of[5,12,19])Be({cx:12,cy:e,r:2})})};function ko(){let e=a({songs:["Gota d'água","La Javanaise","Dindi"]},"songs"),t=a(d(""));return n({class:"stack"},()=>{je({label:"Songs",dividers:!0},()=>{Ee(()=>e.songs,(i)=>{We({label:i,onclick:()=>t.value=i,end:()=>{$e({label:`More about ${i}`,icon:Kl,items:[{label:`Move ${i} to the top`,onclick:()=>e.songs=[i,...e.songs.filter((r)=>r!==i)]}]})}})})}),h({role:"status",textContent:a(()=>t.value===""?"":`Playing ${t.value}`)})})}var fs={slug:"list",name:"List",intro:"Things below each other.",sections:[{id:"basic",title:"Basic list",file:"list/basic",demo:yo,text:"A `ListItem` for each thing. `text` is a second line, and `start` draws an icon or an Avatar."},{id:"links",title:"Links",file:"list/links",demo:wo,text:"With `href`, all of an item is a link. `current` marks the page people are on. Put the pages of a site in a `nav` with a name."},{id:"actions",title:"Things to press",file:"list/actions",demo:ko,text:"With `onclick`, all of an item is a button. What `end` draws is next to it and not in it, so it can have a button of its own. `dividers` draws lines between the items."}],props:{label:{type:"string",text:"What is in it, for screen readers. Not needed right below a heading that says it."},dividers:{type:"boolean",initial:"false",text:"Whether there is a line between the items."}},also:[{name:"ListItem",props:{label:{type:"string | Signal<string>",required:!0,text:"What it is."},text:{type:"string | Signal<string>",text:"A second line about it."},start:{type:"() => void",text:"Draws an icon or an Avatar before the label. Screen readers skip it."},end:{type:"() => void",text:"Draws what belongs to it at the end, such as a button."},href:{type:"string",text:"Where it leads. All of it is a link then."},current:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it is the page people are on. Only with `href`."},onclick:{type:"() => void",text:"What a press does. All of it is a button then."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be pressed. Only with `onclick`."}}}]};function So(){let e=a(d("Nothing yet"));return n({class:"row"},()=>{$e({label:"File",items:[{label:"Rename",onclick:()=>e.value="Renamed"},{label:"Make a copy",onclick:()=>e.value="Copied"},{label:"Delete",color:"error",onclick:()=>e.value="Deleted"}]}),h(e,{role:"status"})})}var Ql=()=>U({ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",fill:"currentColor"},()=>{for(let e of[5,12,19])Be({cx:12,cy:e,r:2})});function Co(){return n({class:"row"},()=>{h("Summer in Lisbon"),$e({label:"More about Summer in Lisbon",icon:Ql,items:[{label:"Share",onclick:()=>console.log("share")},{label:"Download",onclick:()=>console.log("download")}]})})}function To(){return n({class:"row"},()=>{$e({label:"More components",variant:"contained",color:"primary",items:[{label:"Dialog",href:"#/dialog"},{label:"Accordion",href:"#/accordion"},{label:"Tabs",href:"#/tabs"}]})})}function Po(){let e=a(d(!1));return n({class:"row"},()=>{se({label:"Something is copied",checked:e}),$e({label:"Edit",items:[{label:"Copy",onclick:()=>e.value=!0},{label:"Paste",disabled:a(()=>!e.value),onclick:()=>console.log("paste")}]})})}var ps={slug:"menu",name:"Menu",intro:"A button that opens a list of things to do.",sections:[{id:"basic",title:"Basic menu",file:"menu/basic",demo:So,text:"The arrow keys, Home, End and the first letter of a line move in it. Escape closes it and returns to the button. To choose a value, use a Select."},{id:"icon",title:"Behind an icon",file:"menu/icon",demo:Co,text:"`icon` takes the place of the label, which is then the button's name for screen readers. In a list, say which item it is about."},{id:"links",title:"Links",file:"menu/links",demo:To,text:"A line with an `href` leads to a page, and opens in a new tab like any link."},{id:"disabled",title:"Disabled lines",file:"menu/disabled",demo:Po,text:"A line that can't be used now stays in the menu, so people know that it exists."}],props:{label:{type:"string",required:!0,text:"What the button says, or its name for screen readers when it has an icon."},items:{type:"MenuItem[]",required:!0,text:'The lines: a `label` with an `onclick` or an `href`, and maybe an `icon`, `disabled` and `color: "error"`.'},icon:{type:"() => void",text:"Draws an icon in place of the label."},variant:{type:'"contained" | "outlined" | "text"',initial:'"outlined"',text:'How much the button stands out. With an icon, the default is "text".'},color:{type:"Color",initial:'"neutral"',text:"The button's color."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"The button's size."}}};function Mo(){let e=a(d(2));return n({class:"stack"},()=>{Re({label:"Guests",value:e,min:1,max:8}),h(a(()=>e.value===void 0?"How many are you?":`€${e.value*30} a night`))})}function Eo(){return n({class:"stack"},()=>{Re({label:"Weight in kg",value:a(d(1.5)),min:0,step:.1}),Re({label:"Temperature in °C",value:a(d(-2)),step:.5})})}function Lo(){let e=a(d(12)),t=a(()=>{if(e.value===void 0)return"Enter how many nights you stay.";return e.value<1||e.value>10?"You can stay for 1 to 10 nights.":""});return n({class:"stack"},()=>{Re({label:"Nights",value:e,min:1,max:10,error:t,required:!0,helper:"10 at most."})})}function Ao(){return n({class:"stack"},()=>{Re({label:"Seats",value:a(d(4)),disabled:!0,helper:"Your plan has 4. Change the plan to get more."})})}var hs={slug:"number-field",name:"Number Field",intro:"An exact number, typed or stepped.",sections:[{id:"basic",title:"Basic number field",file:"number-field/basic",demo:Mo,text:"Type it, or use the buttons or the arrow keys. The signal holds the number, and `undefined` while the field is empty."},{id:"decimals",title:"Steps",file:"number-field/decimals",demo:Eo,text:"`step` is how far one press goes. Say the unit in the label."},{id:"error",title:"Errors",file:"number-field/error",demo:Lo,text:"It doesn't change what someone typed: a number that changes by itself is easy to miss. Check it, and say in `error` what fits."},{id:"disabled",title:"Disabled",file:"number-field/disabled",demo:Ao,text:"Say why, or how to change it, in `helper`."}],props:{label:{type:"string",required:!0,text:"What to count or measure, with its unit. It is the field's name for screen readers."},value:{type:"WritableSignal<number | undefined>",required:!0,text:"The number, or `undefined` while the field is empty. It holds what is typed, also when that is out of range."},min:{type:"number",text:"The lowest the buttons and the arrow keys go to."},max:{type:"number",text:"The highest the buttons and the arrow keys go to."},step:{type:"number",initial:"1",text:"How far one press goes, counted from `min`."},helper:{type:"string",text:"Help that is always there, such as the range."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},increaseLabel:{type:"string",text:'What the + button is called. Without it, "Increase" and the label.'},decreaseLabel:{type:"string",text:'What the − button is called. Without it, "Decrease" and the label.'},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether it has to be filled in. The label shows a star."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function Wo(){let e=a(d(1));return n({class:"stack middle"},()=>{h(a(()=>`Results ${e.value*10-9} to ${e.value*10}`),{role:"status"}),Wt({page:e,pages:12,label:"Pages of results"})})}var ms=["Io","Europa","Ganymede","Callisto","Titan","Rhea","Triton"].map((e)=>({name:e,planet:e==="Triton"?"Neptune":["Titan","Rhea"].includes(e)?"Saturn":"Jupiter"})),$o=3;function Io(){let e=a(d(1));return n({class:"stack middle"},()=>{_e({caption:"Moons",rows:()=>ms.slice((e.value-1)*$o,e.value*$o),columns:[{header:"Moon",cell:(t)=>t.name},{header:"Planet",cell:(t)=>t.planet}]}),Wt({page:e,pages:Math.ceil(ms.length/$o),label:"Pages of moons"})})}var bs={slug:"pagination",name:"Pagination",intro:"Buttons for the pages of something long.",sections:[{id:"basic",title:"Basic pagination",file:"pagination/basic",demo:Wo,text:"It writes the page to the signal, and you show that part. However many pages there are, the buttons stay in place."},{id:"table",title:"With a table",file:"pagination/table",demo:Io,text:"A Table shows the rows it gets, so give it those of one page. Sorting then works within that page."}],props:{page:{type:"WritableSignal<number>",required:!0,text:"The page people are on, from 1."},pages:{type:"number | Signal<number>",required:!0,text:"How many there are."},label:{type:"string",initial:'"Pages"',text:"What the pages are of, for screen readers."},previousLabel:{type:"string",initial:'"Previous"',text:"What the arrow back is called."},nextLabel:{type:"string",initial:'"Next"',text:"What the arrow on is called."},pageLabel:{type:"(page: number) => string",text:'What the button of a page is called. Without it, "Page 3".'}}};function Bo(){let e=a(d(40));return n({class:"stack"},()=>{tt({label:"Uploading your photos",value:e}),y({label:"Send some more",variant:"outlined",onclick:()=>e.value=e.value===100?0:e.value+20})})}function Oo(){return n({class:"stack"},()=>{tt({label:"Looking for flights"}),tt({label:"Saving",shape:"circle"})})}function Do(){return n({class:"row"},()=>{tt({label:"Lessons",shape:"circle",value:9,max:12,format:(e,t)=>`${e} of ${t}`})})}var gs={slug:"progress",name:"Progress",intro:"How far something is that takes a while.",sections:[{id:"line",title:"Basic progress",file:"progress/line",demo:Bo,text:"Say what is going on, and how far it is. Take it away when it is done, and say so, for example in a Snackbar."},{id:"unknown",title:"Nobody knows how long",file:"progress/unknown",demo:Oo,text:"Without a `value` it moves until you take it away."},{id:"circle",title:"Circle",file:"progress/circle",demo:Do,text:'`shape: "circle"` is for small places. `format` says how far it is in other words than a percentage.'}],props:{label:{type:"string",required:!0,text:"What is going on. It is also its name for screen readers."},value:{type:"number | undefined | Signal<number | undefined>",text:"How far it is. Left out, nobody knows."},max:{type:"number",initial:"100",text:"What `value` is when it is done."},shape:{type:'"line" | "circle"',initial:'"line"',text:"What it looks like."},format:{type:"(value: number, max: number) => string",text:"How to say how far it is. Without it, as a percentage."},labelHidden:{type:"boolean",initial:"false",text:"Whether the label is for screen readers only."}}};function Ho(){let e=a(d("team"));return n({class:"stack"},()=>{Ve({label:"Plan",value:e,options:[{value:"free",label:"Free"},{value:"team",label:"Team"},{value:"company",label:"Company"}]}),h(a(()=>`You chose: ${e.value}`),{role:"status"})})}function zo(){let e=a(d("m"));return n({class:"stack"},()=>{Ve({label:"Size",value:e,row:!0,options:[{value:"s",label:"Small"},{value:"m",label:"Medium"},{value:"l",label:"Large"}]})})}function Ro(){let e=a(d("")),t=a(d(!1)),i=a(()=>t.value&&e.value===""?"Choose how you get it.":"");return Ze({class:"stack",noValidate:!0,onsubmit:(r)=>{r.preventDefault(),t.value=!0}},()=>{Ve({label:"Delivery",value:e,required:!0,helper:"Both are free.",error:i,options:[{value:"post",label:"By post"},{value:"shop",label:"In the shop"}]}),y({label:"Go on",type:"submit"}),h(a(()=>t.value&&e.value!==""?"Thank you.":""),{role:"status"})})}function No(){let e=a(d("post"));return n({class:"stack"},()=>{Ve({label:"Delivery",value:e,options:[{value:"post",label:"By post"},{value:"pickup",label:"Pick it up"},{value:"today",label:"Today (sold out)",disabled:!0}]})})}var xs={slug:"radio-group",name:"Radio Group",intro:"One choice from a few options, all in view.",sections:[{id:"basic",title:"Basic radio group",file:"radio-group/basic",demo:Ho,text:"The signal holds the value of the chosen option. Its type lists the values, so an option it can't hold doesn't compile. The arrow keys move between options."},{id:"row",title:"In a row",file:"radio-group/row",demo:zo,text:"For a few short options."},{id:"error",title:"Help and errors",file:"radio-group/error",demo:Ro,text:"Help is always there. An error comes up below the options, and screen readers say it with the group."},{id:"disabled",title:"Disabled options",file:"radio-group/disabled",demo:No,text:"An option that can't be chosen now stays in view. Say why in its label."}],props:{label:{type:"string",required:!0,text:"What to choose. Screen readers say it before the options."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen option."},options:{type:"readonly Option<T>[]",required:!0,text:"What there is to choose from: a value, a label, and whether it is disabled."},row:{type:"boolean",initial:"false",text:"Next to each other instead of below."},helper:{type:"string",text:"Help that is always there, below it."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},required:{type:"boolean",initial:"false",text:"Whether one has to be chosen. The label shows a star: say once in the form what it means."},name:{type:"string",text:"Its name in a form that is sent."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether none of it can be changed now."}}};function Fo(){let e=a(d("july"));return n({class:"stack"},()=>{lt({label:"Month",value:e,options:[{value:"june",label:"June"},{value:"july",label:"July"},{value:"august",label:"August"}]})})}function Go(){let e=a(d(""));return n({class:"stack"},()=>{lt({label:"Seat",value:e,required:!0,helper:"You can change it until the day before.",error:a(()=>e.value===""?"Choose a seat to go on.":""),options:[{value:"",label:"Choose…"},{value:"window",label:"Window"},{value:"aisle",label:"Aisle"}]})})}function qo(){let e=a(d(!1)),t=a(d("athens"));return n({class:"stack"},()=>{Me({label:"Set the time zone myself",checked:e}),lt({label:"Time zone",value:t,disabled:a(()=>!e.value),options:[{value:"lisbon",label:"Lisbon"},{value:"athens",label:"Athens"}]})})}var vs={slug:"select",name:"Select",intro:"One choice from a list that opens. For up to about five options, a Radio Group shows them all at once.",sections:[{id:"basic",title:"Basic select",file:"select/basic",demo:Fo,text:"It is the browser's own select, so it works as people know it, also on a phone."},{id:"error",title:"Help and errors",file:"select/error",demo:Go,text:"Help is always there. An error comes up below the field, and screen readers say it with the field."},{id:"disabled",title:"Disabled",file:"select/disabled",demo:qo,text:"`disabled` takes a signal, so another choice can turn the field on."}],props:{label:{type:"string",required:!0,text:"What to choose. It is the field's name for screen readers."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen option."},options:{type:"readonly Option<T>[]",required:!0,text:"What there is to choose from: a value, a label, and whether it is disabled."},helper:{type:"string",text:"Help that is always there, such as the format to use."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether something has to be chosen. The label shows a star: say once in the form what it means."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function jo(){let e=a(d(!1)),t;return N(()=>clearTimeout(t)),n({class:"stack"},()=>{y({label:"Load again",variant:"outlined",onclick:()=>{clearTimeout(t),e.value=!0,t=setTimeout(()=>e.value=!1,2500)}}),J(e,{then:()=>it({label:"Loading the people",shape:"list",count:2}),else:()=>je({label:"People"},()=>{for(let i of["Ada Lovelace","Grace Hopper"])We({label:i,text:"Online",start:()=>oe({name:i,decorative:!0})})})})})}function Vo(){return n({class:"tiles"},()=>{it({label:"Loading the article"}),it({label:"Loading the people",shape:"list"}),it({label:"Loading the trip",shape:"card",count:2}),it({label:"Loading the map",shape:"picture"})})}var ys={slug:"skeleton",name:"Skeleton",intro:"The outline of what is still loading.",sections:[{id:"load",title:"In place of the content",file:"skeleton/load",demo:jo,text:"Show it where the content will be, and the page doesn't jump when it comes. Screen readers say the label when it takes longer than half a second."},{id:"shapes",title:"Shapes",file:"skeleton/shapes",demo:Vo,text:"Lines of text, the rows of a List, a Card, or a picture. Choose what comes closest to the content."}],props:{label:{type:"string",required:!0,text:"What is on its way, for screen readers."},shape:{type:'"text" | "list" | "card" | "picture"',initial:'"text"',text:"What the content will look like."},count:{type:"number",initial:"3",text:"How many lines or rows. A picture has none."}}};function Uo(){let e=a(d(40));return n({class:"stack"},()=>{Ue({label:"Volume",value:e})})}function _o(){let e=a(d(15));return n({class:"stack"},()=>{Ue({label:"Remind me after",value:e,min:5,max:60,step:5,format:(t)=>`${t} minutes`})})}function Yo(){return n({class:"stack"},()=>{Ue({label:"Brightness",value:a(d(70)),disabled:!0,format:(e)=>`${e}%`})})}var ws={slug:"slider",name:"Slider",intro:"A number from a range, when about right is good enough. For an exact number, use a field.",sections:[{id:"basic",title:"Basic slider",file:"slider/basic",demo:Uo,text:"Drag it, click on it, or use the arrow keys, Home, End, Page Up and Page Down."},{id:"format",title:"Range and format",file:"slider/format",demo:_o,text:"`min`, `max` and `step` set the range. `format` says the number the way people read it, on the screen and to screen readers."},{id:"disabled",title:"Disabled",file:"slider/disabled",demo:Yo,text:"The value stays in view and can't be changed."}],props:{label:{type:"string",required:!0,text:"What it sets. It is the slider's name for screen readers."},value:{type:"WritableSignal<number>",required:!0,text:"The number."},min:{type:"number",initial:"0",text:"The lowest."},max:{type:"number",initial:"100",text:"The highest."},step:{type:"number",initial:"1",text:"How far one step goes."},format:{type:"(value: number) => string",initial:"String",text:"How to say the number."},name:{type:"string",text:"Its name in a form that is sent."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function Jo(){let e=a(d(!1));return n({class:"row"},()=>{y({label:"Send",onclick:()=>e.value=!0}),ci({text:"Your message is sent.",open:e})})}function Zo(){let e=a(d(3)),t=a(d(!1));return n({class:"row"},()=>{h(a(()=>`Photos: ${e.value}`)),y({label:"Delete one",variant:"outlined",color:"error",disabled:a(()=>e.value===0),onclick:()=>{e.value--,t.value=!0}}),ci({text:"The photo is deleted.",open:t,action:{label:"Undo",onclick:()=>e.value++}})})}var ks={slug:"snackbar",name:"Snackbar",intro:"A short message about what just happened.",sections:[{id:"basic",title:"Basic snackbar",file:"snackbar/basic",demo:Jo,text:"Set the signal to true to show it. It goes by itself after the time it takes to read, and waits while a pointer is on it. Screen readers say it, and the focus stays where it is. One is enough for a whole app: change its text. What people have to know belongs in an Alert or a Dialog."},{id:"action",title:"With something to do",file:"snackbar/action",demo:Zo,text:"With an `action` it stays until it is used or closed. Not everyone gets to a button in a few seconds. Without an action, `stay` does the same: use it when people can ask your app for more time."}],props:{text:{type:"string | Signal<string>",required:!0,text:"What happened, in one short sentence."},open:{type:"WritableSignal<boolean>",required:!0,text:"Whether it shows. It turns false when the message goes."},action:{type:"{ label: string; onclick: () => void }",text:'Something to do about it, such as "Undo".'},stay:{type:"boolean",initial:"false",text:"Whether it stays until it is closed, with a button for that."},closeLabel:{type:"string",initial:'"Close"',text:"What the button that closes it is called. Only a snackbar with an `action` or `stay` has one."}}};var Ss=[{label:"Delivery"},{label:"Payment"},{label:"Check",text:"Before you pay"}];function Ko(){let e=a(d(2));return n({class:"wide spaced"},()=>{ut({label:"Your order",step:e,steps:Ss}),n({class:"row"},()=>{y({label:"Back",variant:"outlined",onclick:()=>e.value=Math.max(1,e.value-1)}),y({label:"Next",onclick:()=>e.value=Math.min(Ss.length+1,e.value+1)})})})}function Qo(){let e=a(d(3));return n({class:"wide"},()=>{ut({label:"New account",step:e,steps:[{label:"Email"},{label:"Password"},{label:"Photo",text:"Optional"}],onback:(t)=>e.value=t})})}function Xo(){return n({class:"stack"},()=>{ut({label:"Your parcel",vertical:!0,step:3,steps:[{label:"Packed",text:"Monday, 09:12"},{label:"On its way",text:"Monday, 17:40"},{label:"In your town",text:"Today"},{label:"At your door"}]})})}var Cs={slug:"stepper",name:"Stepper",intro:"Where people are in several steps.",sections:[{id:"basic",title:"Basic stepper",file:"stepper/basic",demo:Ko,text:"`step` is the one people are on, from 1. Show that step's part yourself, and move the focus to its heading. One more than there are steps means that all are done. Where it is narrow, the steps are below each other."},{id:"back",title:"Going back",file:"stepper/back",demo:Qo,text:"With `onback`, the steps that are done are buttons. The ones to come aren't: people get there by finishing this one."},{id:"vertical",title:"Below each other",file:"stepper/vertical",demo:Xo,text:"`vertical` leaves room for a longer `text`."}],props:{label:{type:"string",required:!0,text:"What the steps are for, for screen readers."},steps:{type:"{ label: string; text?: string }[]",required:!0,text:"The steps, in order."},step:{type:"number | Signal<number>",required:!0,text:"The step people are on, from 1."},onback:{type:"(step: number) => void",text:"Goes back to a step that is done. With it, those steps are buttons."},vertical:{type:"boolean",initial:"false",text:"Below each other, also where there is room."},doneLabel:{type:"string",initial:'"Done"',text:"What screen readers say before a step that is done."},stepLabel:{type:"(step: number, steps: number) => string",text:'How to say where people are. Without it, "Step 2 of 3".'}}};function en(){let e=a(d(!0)),t=a(d(!1));return n({class:"stack"},()=>{Me({label:"Sound",checked:e}),Me({label:"Vibration",checked:t})})}function tn(){let e=a(d(!1));return n({class:"stack"},()=>{Me({label:"Public profile",checked:e}),h(a(()=>e.value?"Anyone can see your profile.":"Only you can see your profile."),{role:"status"})})}function rn(){return n({class:"stack"},()=>{Me({label:"Security updates",checked:a(d(!0)),disabled:!0}),Me({label:"Beta features",checked:a(d(!1)),disabled:!0})})}var Ts={slug:"switch",name:"Switch",intro:"A setting that is on or off, and changes at once. In a form that is sent later, use a Checkbox.",sections:[{id:"basic",title:"Basic switch",file:"switch/basic",demo:en,text:"The label says what is on or off, and stays the same in both states."},{id:"effect",title:"At once",file:"switch/effect",demo:tn,text:"A switch does what it says right away: there is no button to save it."},{id:"disabled",title:"Disabled",file:"switch/disabled",demo:rn,text:"For a setting that can't be changed here."}],props:{label:{type:"string",required:!0,text:"What is on or off."},checked:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is on."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};var Xl=[{to:"Porto",leaves:"09:30",platform:4},{to:"Faro",leaves:"10:02",platform:1},{to:"Évora",leaves:"10:15",platform:7}];function on(){return n({class:"wide"},()=>{_e({caption:"Next trains",rows:Xl,columns:[{header:"To",cell:(e)=>e.to},{header:"Leaves",cell:(e)=>e.leaves},{header:"Platform",cell:(e)=>e.platform,align:"end"}]})})}var eu=[{name:"Lisbon",country:"Portugal",people:545923},{name:"Athens",country:"Greece",people:643452},{name:"Oslo",country:"Norway",people:709037},{name:"Bern",country:"Switzerland",people:134794}];function nn(){return n({class:"wide"},()=>{_e({caption:"Cities",rows:eu,columns:[{header:"City",cell:(e)=>e.name,sort:(e)=>e.name},{header:"Country",cell:(e)=>e.country,sort:(e)=>e.country},{header:"People",cell:(e)=>e.people.toLocaleString("en"),sort:(e)=>e.people,sorted:"descending",align:"end"}]})})}function an(){let e=a({list:[{name:"Ada",seats:2},{name:"Grace",seats:1}]},"list");return n({class:"wide"},()=>{_e({caption:"Guests",rows:()=>e.list,empty:"Nobody is coming yet",columns:[{header:"Name",cell:(t)=>t.name},{header:"Seats",cell:(t)=>t.seats,align:"end"},{header:"Change",align:"end",cell:(t)=>y({label:`Remove ${t.name}`,size:"small",variant:"text",color:"error",onclick:()=>{e.list=e.list.filter((i)=>i!==t)}})}]})})}var Ps={slug:"table",name:"Table",intro:"Rows and columns, which can be sorted.",sections:[{id:"basic",title:"Basic table",file:"table/basic",demo:on,text:'The first column names its row, so start with the one that tells rows apart. `align: "end"` lines up the digits of numbers. A table that is too wide scrolls in its own box.'},{id:"sort",title:"Sorting",file:"table/sort",demo:nn,text:"A column with a `sort` has a button in its header. `sort` gives the value to compare, which can differ from what the cell shows. `sorted` says how the table starts."},{id:"signal",title:"Rows that change",file:"table/signal",demo:an,text:"Give `rows` a function, as in `Each`, or a signal, and the table follows what it reads. A cell can draw its own elements, such as a Button."}],props:{caption:{type:"string",required:!0,text:"What the table is about. It is shown above it, and is its name for screen readers."},columns:{type:"Column<Row>[]",required:!0,text:"The columns: a `header` and a `cell` function, and maybe `sort`, `sorted` and `align`. At least one."},rows:{type:"Row[] | (() => Row[]) | Signal<Row[]>",required:!0,text:"The rows, which are objects. With a function or a signal, as in `Each`, the table follows what it reads."},empty:{type:"string",initial:'"Nothing to show"',text:"What it says without rows."},sortLabel:{type:'(header: string, direction: "ascending" | "descending") => string',text:'What screen readers say when a press has sorted it. Without it, "Total: sorted ascending".'}}};function sn(){let e=a(d("details"));return $t({label:"About this lamp",value:e,tabs:[{value:"details",label:"Details",content:()=>void h("Oak and brass, 42 cm high.")},{value:"reviews",label:"Reviews",content:()=>void h("4.6 out of 5, from 128 people.")},{value:"delivery",label:"Delivery",content:()=>void h("In three working days, at no cost.")}]})}function ln(){let e=a(d("address")),t=a(d(""));return n({class:"wide"},()=>{$t({label:"Checkout",value:e,tabs:[{value:"address",label:"Address",content:()=>{n({class:"stack"},()=>{ne({label:"Street and number",value:t,autocomplete:"street-address"}),y({label:"On to payment",onclick:()=>e.value="payment"})})}},{value:"payment",label:"Payment",content:()=>void h(a(()=>`We send it to: ${t.value||"no address yet"}`))}]})})}var Ms={slug:"tabs",name:"Tabs",intro:"Parts of one page, one at a time.",sections:[{id:"basic",title:"Basic tabs",file:"tabs/basic",demo:sn,text:"The signal holds the chosen tab. The Tab key goes to the chosen tab and on to what it shows; the arrow keys, Home and End choose another."},{id:"signal",title:"From outside",file:"tabs/signal",demo:ln,text:"Set the signal to go to another tab. All of them stay on the page, so what was typed is still there. If the focus was in the tab that goes away, it moves to the new one."}],props:{label:{type:"string",required:!0,text:"What the tabs are about, for screen readers."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen tab."},tabs:{type:"readonly Tab<T>[]",required:!0,text:"The tabs, in order: a value, a label, and what draws the content."}}};function un(){let e=a(d(""));return n({class:"stack"},()=>{ne({label:"Your name",value:e,autocomplete:"name"}),h(a(()=>e.value===""?"":`Hello, ${e.value}!`))})}function dn(){let e=a(d("")),t=a(d(""));return n({class:"stack"},()=>{ne({label:"Phone",type:"tel",value:e,autocomplete:"tel",helper:"With the country code, such as +351."}),ne({label:"New password",type:"password",value:t,autocomplete:"new-password",helper:"12 characters or more."})})}function cn(){let e=a(d("")),t=a(d(""));return n({class:"stack"},()=>{ne({label:"Code from your phone",value:e,inputMode:"numeric",autocomplete:"one-time-code",enterKeyHint:"done",helper:"6 digits."}),ne({label:"Price in euros",value:t,inputMode:"decimal",enterKeyHint:"next"})})}function fn(){let e=a(d("")),t=a(d(""));return Ze({class:"stack",noValidate:!0,onsubmit:(i)=>{i.preventDefault(),t.value=e.value.includes("@")?"":"Enter an email like ana@example.org."}},()=>{ne({label:"Email",type:"email",value:e,error:t,required:!0,autocomplete:"email"}),y({label:"Subscribe",type:"submit"})})}function pn(){let e=a(d(""));return n({class:"stack"},()=>{ne({label:"Note for the courier",value:e,rows:4,placeholder:"The bell doesn't work"})})}function hn(){return n({class:"stack"},()=>{ne({label:"Customer number",value:a(d("20 417")),disabled:!0,helper:"Ask support to change it."})})}var Es={slug:"text-field",name:"Text Field",intro:"A field for text, with its label, help and error.",sections:[{id:"basic",title:"Basic text field",file:"text-field/basic",demo:un,text:"The signal holds the text. The label stays visible while typing."},{id:"types",title:"Types and help",file:"text-field/types",demo:dn,text:"`type` decides the keyboard on a phone, `autocomplete` what the browser can fill in. Put the format to use in `helper`, not in the placeholder, which goes away."},{id:"keyboard",title:"Keyboard on phones",file:"text-field/keyboard",demo:cn,text:"`inputMode` decides which keys a phone shows, and `enterKeyHint` what its Enter key says. Neither checks what is typed: a keyboard with letters still writes them."},{id:"error",title:"Errors",file:"text-field/error",demo:fn,text:"Say what to do, not only that something is wrong. Screen readers hear the error when it comes up, and again with the field."},{id:"rows",title:"Several lines",file:"text-field/rows",demo:pn,text:"`rows` makes it a field for longer text."},{id:"disabled",title:"Disabled",file:"text-field/disabled",demo:hn,text:"Say why, or how to change it, in `helper`."}],props:{label:{type:"string",required:!0,text:"What to type here. It is the field's name for screen readers."},value:{type:"WritableSignal<string>",required:!0,text:"The text."},type:{type:'"text" | "email" | "password" | "search" | "tel" | "url"',initial:'"text"',text:"What kind of text it is."},helper:{type:"string",text:"Help that is always there, such as the format to use."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},rows:{type:"number",text:"Several lines: how many rows to show."},placeholder:{type:"string",text:"An example of what to type. It goes away while typing."},autocomplete:{type:"AutoFill",text:'What the browser can fill in: "email", "name", "new-password".'},inputMode:{type:'"text" | "numeric" | "decimal" | "tel" | "email" | "url" | "search"',text:"Which keys a phone shows. Left out, `type` decides."},enterKeyHint:{type:'"enter" | "done" | "go" | "next" | "previous" | "search" | "send"',text:"What the Enter key of a phone says."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether it has to be filled in. The label shows a star: say once in the form what it means."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function mn(){let e=a(d(!0)),t=a(d(!1));return n({class:"stack"},()=>{n({class:"row",role:"group",ariaLabel:"Style of the text"},()=>{Yt({label:"Bold",pressed:e}),Yt({label:"Italic",pressed:t})}),h("The ferry leaves at noon.",{style:{fontWeight:a(()=>e.value?"700":"400"),fontStyle:a(()=>t.value?"italic":"normal")}})})}function bn(){let e=a(d(!1));return n({class:"row"},()=>{Ne({text:"Find it again in your list"},()=>Yt({label:"Save this place",pressed:e,icon:()=>{U({ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinejoin:"round"},()=>{fe({d:"M6 4h12v17l-6-4-6 4z"})})}}))})}function gn(){let e=a(d("week"));return n({class:"stack"},()=>{It({label:"Show",value:e,options:[{value:"day",label:"Day"},{value:"week",label:"Week"},{value:"month",label:"Month"}]}),h(a(()=>`Your hours by ${e.value}.`))})}var xn=(e)=>()=>{U({ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round"},()=>{fe({d:e})})};function vn(){let e=a(d("left"));return n({class:"row"},()=>{It({label:"Align the text",labelHidden:!0,value:e,options:[{value:"left",label:"Left",icon:xn("M4 6h16M4 12h10M4 18h13")},{value:"center",label:"Center",icon:xn("M4 6h16M7 12h10M5.5 18h13")},{value:"right",label:"Right",icon:xn("M4 6h16M10 12h10M7 18h13")}]})})}var Ls={slug:"toggle-button",name:"Toggle Button",intro:"A button that stays down, or several with one down.",sections:[{id:"basic",title:"On and off",file:"toggle-button/basic",demo:mn,text:"Press it once to turn it on, and again to turn it off. Its label stays the same: screen readers say whether it is pressed. Put some that belong together in a `group` with a name."},{id:"icon",title:"With an icon",file:"toggle-button/icon",demo:bn,text:"The `icon` takes the place of the label, which is still its name for screen readers. A Tooltip can say more."},{id:"group",title:"One of several",file:"toggle-button/group",demo:gn,text:"`ToggleGroup` is for one choice from a few short ones. It works like radio buttons: the arrow keys choose another."},{id:"group-icons",title:"Icons in a group",file:"toggle-button/group-icons",demo:vn,text:"Every option keeps its `label`. `labelHidden` is for a group whose place says what it is for, as in a toolbar."}],props:{label:{type:"string",required:!0,text:"What it turns on. Keep it the same when it is on."},pressed:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is on."},icon:{type:"() => void",text:"Draws an icon in place of the label. Give it `ariaHidden: true`."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"Its size."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be pressed."}},also:[{name:"ToggleGroup",props:{label:{type:"string",required:!0,text:"What to choose. Screen readers say it before the options."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen option."},options:{type:"{ value: T; label: string; icon?: () => void; disabled?: boolean }[]",required:!0,text:"What there is to choose from."},labelHidden:{type:"boolean",initial:"false",text:"Whether the label is for screen readers only."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"Its size."},name:{type:"string",text:"Its name in a form that is sent."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether none of it can be changed now."}}}]};function yn(){return n({class:"row"},()=>{Ne({text:"Everyone with the link can see it"},()=>y({label:"Share",onclick:()=>console.log("share")}))})}function wn(){return n({class:"row"},()=>{Ne({text:"Print",side:"bottom"},()=>L({type:"button",class:"icon-btn",ariaLabel:"Print",onclick:()=>print()},()=>{U({ariaHidden:!0,width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinejoin:"round"},()=>{fe({d:"M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7Z"})})}))})}function kn(){return n({class:"row"},()=>{Ne({text:"On the left",side:"left"},()=>y({label:"Left",variant:"outlined",onclick:()=>{}})),Ne({text:"Above",side:"top"},()=>y({label:"Top",variant:"outlined",onclick:()=>{}})),Ne({text:"Below",side:"bottom"},()=>y({label:"Bottom",variant:"outlined",onclick:()=>{}})),Ne({text:"On the right",side:"right"},()=>y({label:"Right",variant:"outlined",onclick:()=>{}}))})}var As={slug:"tooltip",name:"Tooltip",intro:"A few words about a control, next to it.",sections:[{id:"basic",title:"Basic tooltip",file:"tooltip/basic",demo:yn,text:"It shows while a pointer is on the button or the button has the focus, and Escape takes it away. Return the control from the function: only something a keyboard gets to can have a tooltip. Put nothing in it that people can't do without."},{id:"sides",title:"Which side",file:"tooltip/sides",demo:kn,text:"`side` says where it goes. Without room there, it goes to the opposite side, and one that fits on neither the left nor the right goes above or below."},{id:"icon",title:"The name of an icon",file:"tooltip/icon",demo:wn,text:"The button still needs its own `ariaLabel`. When the tooltip says the same, screen readers say it once."}],props:{text:{type:"string",required:!0,text:"A few words more about the control."},side:{type:'"top" | "bottom" | "left" | "right"',initial:'"top"',text:"Where it goes when there is room: otherwise it is on another side."}}};var Jt=[{id:"inputs",title:"Inputs",components:[Qa,rs,as,hs,xs,vs,ws,Ts,Es,Ls]},{id:"data-display",title:"Data display",components:[Xa,es,ss,us,fs,Ps,As]},{id:"feedback",title:"Feedback",components:[Za,ls,gs,ys,ks]},{id:"surfaces",title:"Surfaces",components:[Ja,Ka,ns]},{id:"navigation",title:"Navigation",components:[ts,ds,cs,ps,bs,Cs,Ms]}],Fi=(e)=>Jt.flatMap((t)=>t.components).find((t)=>t.slug===e);var tu=new Set(["const","let","var","import","from","export","default","function","return","if","else","for","while","do","switch","case","break","continue","new","delete","typeof","instanceof","class","extends","implements","interface","type","enum","async","await","yield","throw","try","catch","finally","true","false","null","undefined","void","this","super","of","in","as","keyof","readonly","declare","satisfies","infer","is"]),iu=new Set(["string","number","boolean","object","any","never","unknown","bigint","symbol"]),ru=/\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:[^`\\]|\\[\s\S])*`|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\b\d[\d_]*(?:\.\d+)?\b|[A-Za-z_$][\w$]*|=>|[{}()[\];,.<>:?|&=+\-*/%!~^@]|\s+|./g;function ou(e){let t=e.match(ru)??[],i=[];for(let r=0;r<t.length;r++){let o=t[r],s="";if(o.startsWith("//")||o.startsWith("/*"))s="c";else if(o[0]==='"'||o[0]==="'"||o[0]==="`")s="s";else if(/^\d/.test(o))s="n";else if(/^[A-Za-z_$]/.test(o)){let l=r+1;while(l<t.length&&/^\s+$/.test(t[l]))l++;let u=t[l],c=t[r-1];if(tu.has(o)&&c!==".")s="k";else if(iu.has(o))s="t";else if(u==="("||u==="<"&&/^[a-z$]/.test(o)&&t[l+2]!=="=")s="f";else if(/^[A-Z]/.test(o))s="t"}else if(!/^\s/.test(o))s="o";i.push({text:o,cls:s})}return i}function nu(e){let t=[];for(let i of e.split(/(\n)/)){if(i===`
`){t.push({text:i,cls:""});continue}let r=/^(\s*)(#.*)$/.exec(i);if(r){t.push({text:r[1],cls:""},{text:r[2],cls:"c"});continue}let o=i.match(/"[^"]*"|'[^']*'|\s+|[^\s"']+/g)??[],s=!0;for(let l of o)if(/^\s+$/.test(l))t.push({text:l,cls:""});else t.push({text:l,cls:s?"f":l[0]==='"'||l[0]==="'"?"s":l.startsWith("-")?"k":""}),s=!1}return t}function Ws(e,t){if(["ts","typescript","js","javascript","tsx","jsx","vue","json"].includes(t))return ou(e);if(["bash","sh","shell","console"].includes(t))return nu(e);return[{text:e,cls:""}]}function $s(e){let t=a(d(!1));return L({type:"button",class:"demo-btn",textContent:a(()=>t.value?"Copied":"Copy"),onclick:()=>{navigator.clipboard?.writeText(e).then(()=>{t.value=!0,setTimeout(()=>t.value=!1,1500)})}})}function Sn(e,t){return n({class:"code",tabIndex:0,role:"group",ariaLabel:t},()=>{Sa(()=>{Mt(()=>{for(let i of Ws(e.trimEnd(),"ts"))p({class:i.cls===""?"":`tok-${i.cls}`,textContent:i.text})})})})}var au={sun:"M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",moon:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z",menu:"M3 6h18M3 12h18M3 18h18"};function Gi(e){return U({ariaHidden:!0,width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},()=>{fe({d:au[e]})})}function Is(){return U({ariaHidden:!0,width:26,height:26,viewBox:"0 0 256 256",fill:"none"},()=>{Tr(()=>{Mr({id:"logo-paint",gradientUnits:"userSpaceOnUse",x1:56,y1:40,x2:200,y2:216},()=>{zi({offset:"0",stopColor:"#6366f1"}),zi({offset:"1",stopColor:"#14b8a6"})})}),fe({d:"M170 56H78V200M78 128H142",stroke:"url(#logo-paint)",strokeWidth:28,strokeLinecap:"round",strokeLinejoin:"round"}),Be({cx:170,cy:56,r:22,fill:"url(#logo-paint)"}),Be({cx:142,cy:128,r:22,fill:"url(#logo-paint)"}),Be({cx:78,cy:200,r:22,fill:"url(#logo-paint)"})})}var Cn=a(d("")),Tn=a(()=>{let[e="",t=""]=Cn.value.replace(/^#\/?/,"").split("#");return{slug:e.replace(/\/$/,""),anchor:t}}),fi=a(()=>Tn.value.slug),Bs="fia-ui-theme",vt=a(d("light")),Bt=a(d(!1));function Os(){vt.value=vt.value==="dark"?"light":"dark",Ui(()=>localStorage.setItem(Bs,vt.value)).ok}function Ds(){vt.value=document.documentElement.dataset.theme==="dark"?"dark":"light",Cn.value=location.hash;let e=()=>{Cn.value=location.hash,Bt.value=!1};window.addEventListener("hashchange",e),N(()=>window.removeEventListener("hashchange",e)),j(()=>{document.documentElement.dataset.theme=vt.value}),j(()=>{let t=Fi(fi.value);document.title=t?`${t.name} · Fia UI`:"Components · Fia UI"})}var Hs=`try {
  var t = localStorage.getItem("${Bs}");
  if (t !== "light" && t !== "dark") t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = t;
} catch (e) {}`;var su="https://o-sofos.github.io/fia/";function zs(){return Li({class:"topbar"},()=>{L({class:"icon-btn menu-btn",type:"button",ariaLabel:"Components menu",ariaExpanded:Bt,onclick:()=>Bt.value=!Bt.value},()=>{Gi("menu")}),G({class:"brand",href:"#/"},()=>{Is(),p("Fia UI")}),Te({class:"topnav",ariaLabel:"Main"},()=>{G({href:"#/",class:"active",textContent:"Components"}),G({href:su,textContent:"Fia docs"})}),L({class:"icon-btn theme-btn",type:"button",ariaLabel:a(()=>vt.value==="dark"?"Switch to light theme":"Switch to dark theme"),onclick:Os},()=>{J(()=>vt.value==="dark",{then:()=>Gi("sun"),else:()=>Gi("moon")})})})}var lu=()=>{Bt.value=!1};function uu(){let e=(t,i)=>G({href:`#/${t}`,textContent:i,ariaCurrent:a(()=>fi.value===t?"page":void 0),onclick:lu});return Te({class:{sidebar:!0,open:Bt},ariaLabel:"Components"},()=>{be(()=>{Z(()=>{e("","All components")})});for(let t of Jt)h({class:"sidebar-title",textContent:t.title}),be(()=>{for(let i of t.components)Z(()=>{e(i.slug,i.name)})})})}function qi(e,t){return Te({class:"contents",ariaLabel:"On this page"},()=>{h({class:"contents-title",textContent:"On this page"}),be(()=>{for(let i of t)Z(()=>{G({href:`#/${e}#${i.id}`,textContent:i.title})})})})}function Rs(e){return n({class:"columns"},()=>{uu(),e()})}function Fs(e){return h(()=>{e.split("`").forEach((t,i)=>{if(i%2===1)Mt(t);else p(t)})})}function du(e){let t=a(d(!1)),i={"accordion/basic":`import { div, p } from "@fia/core";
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
`,"app-bar/actions":`import { div, svg, svgPath } from "@fia/core";
import { AppBar, Button, Menu } from "@fia/ui";

export default function WithActions() {
  return div({ class: "full-bar narrow-bar" }, () => {
    AppBar({
      title: "Notes",
      href: "#/app-bar",
      linksLabel: "Notes",
      logo: () => {
        svg({ ariaHidden: true, width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" }, () => {
          svgPath({ d: "M5 3h10l4 4v14H5zM9 12h6M9 16h6" });
        });
      },
      links: [
        { label: "All notes", href: "#/app-bar", current: true },
        { label: "Shared", href: "#/app-bar" },
      ],
      actions: () => {
        Button({ label: "New", size: "small", onclick: () => {} });
        Menu({ label: "Ada", size: "small", variant: "text", items: [{ label: "Settings", href: "#/app-bar" }, { label: "Sign out", onclick: () => {} }] });
      },
    });
  });
}
`,"app-bar/basic":`import { div } from "@fia/core";
import { AppBar } from "@fia/ui";

export default function Basic() {
  return div({ class: "full-bar" }, () => {
    AppBar({
      title: "Lamps & co",
      href: "#/app-bar",
      linksLabel: "Lamps & co",
      links: [
        { label: "Shop", href: "#/app-bar", current: true },
        { label: "Repairs", href: "#/app-bar" },
        { label: "About us", href: "#/app-bar" },
      ],
    });
  });
}
`,"autocomplete/basic":`import { $, Mut, div, p } from "@fia/core";
import { Autocomplete } from "@fia/ui";

const CITIES = ["Athens", "Berlin", "Évora", "Helsinki", "Lisbon", "Ljubljana", "Madrid", "Oslo", "Paris", "Porto", "Prague", "Vienna"];

export default function Basic() {
  const city = $(Mut<string | undefined>(undefined));
  return div({ class: "stack" }, () => {
    Autocomplete({ label: "City", value: city, options: CITIES.map((name) => ({ value: name, label: name })) });
    p($(() => \`You chose: \${city.value ?? "nothing yet"}\`));
  });
}
`,"autocomplete/disabled":`import { $, Mut, div } from "@fia/core";
import { Autocomplete } from "@fia/ui";

export default function Disabled() {
  const seat = $(Mut<"12a" | "12b" | "12c" | undefined>("12c"));
  const meal = $(Mut<"pasta" | undefined>("pasta"));
  return div({ class: "stack" }, () => {
    Autocomplete({
      label: "Seat",
      value: seat,
      options: [
        { value: "12a", label: "12A, window", disabled: true },
        { value: "12b", label: "12B, middle" },
        { value: "12c", label: "12C, aisle" },
      ],
    });
    Autocomplete({ label: "Meal", value: meal, options: [{ value: "pasta", label: "Pasta" }], disabled: true, helper: "It can't be changed on the day of the flight." });
  });
}
`,"autocomplete/error":`import { $, Mut, div, form } from "@fia/core";
import { Autocomplete, Button } from "@fia/ui";

const AIRPORTS = [
  { value: "ATH", label: "Athens (ATH)" },
  { value: "LIS", label: "Lisbon (LIS)" },
  { value: "OSL", label: "Oslo (OSL)" },
] as const;
type Airport = (typeof AIRPORTS)[number]["value"];

export default function WithError() {
  const from = $(Mut<Airport | undefined>(undefined));
  const sent = $(Mut(false));
  return div({ class: "stack" }, () => {
    form({
      class: "stack",
      noValidate: true,
      onsubmit: (e) => {
        e.preventDefault();
        sent.value = true;
      },
    }, () => {
      Autocomplete({
        label: "Flying from",
        name: "from",
        value: from,
        options: AIRPORTS,
        empty: "We don't fly from there",
        required: true,
        helper: "A city or the airport's code.",
        error: $(() => (sent.value && from.value === undefined ? "Choose an airport from the list" : "")),
      });
      Button({ label: "Find flights", type: "submit" });
    });
  });
}
`,"avatar/basic":`import { div } from "@fia/core";
import { Avatar } from "@fia/ui";

const PICTURE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23c7d2fe'/%3E%3Ccircle cx='40' cy='31' r='15' fill='%234338ca'/%3E%3Cpath d='M10 80a30 28 0 0 1 60 0Z' fill='%234338ca'/%3E%3C/svg%3E";

export default function Basic() {
  return div({ class: "row" }, () => {
    Avatar({ name: "Ada Lovelace", src: PICTURE });
    Avatar({ name: "Grace Hopper" });
    Avatar({ name: "Alan Turing", src: "/no-such-picture.jpg" });
  });
}
`,"avatar/beside":`import { div, p } from "@fia/core";
import { Avatar } from "@fia/ui";

export default function Beside() {
  return div({ class: "row" }, () => {
    Avatar({ name: "Margaret Hamilton", decorative: true });
    p("Margaret Hamilton");
  });
}
`,"avatar/sizes":`import { div } from "@fia/core";
import { Avatar } from "@fia/ui";

export default function Sizes() {
  return div({ class: "row" }, () => {
    Avatar({ name: "Katherine Johnson", size: "small" });
    Avatar({ name: "Katherine Johnson" });
    Avatar({ name: "Katherine Johnson", size: "large" });
  });
}
`,"badge/basic":`import { $, Mut, div } from "@fia/core";
import { Badge, Button } from "@fia/ui";

export default function Basic() {
  const unread = $(Mut(3));
  return div({ class: "row" }, () => {
    Badge({ count: unread, label: (n) => (n === 1 ? "1 unread message" : \`\${n} unread messages\`) }, () =>
      Button({ label: "Inbox", variant: "outlined", onclick: () => (unread.value = 0) }),
    );
    Button({ label: "Get a message", variant: "text", onclick: () => unread.value++ });
  });
}
`,"badge/max":`import { div } from "@fia/core";
import { Avatar, Badge } from "@fia/ui";

export default function Most() {
  return div({ class: "row" }, () => {
    Badge({ count: 250, label: (n) => \`\${n} points\`, color: "primary" }, () => Avatar({ name: "Ada Lovelace" }));
    Badge({ count: 1, label: () => "online", color: "success", dot: true }, () => Avatar({ name: "Grace Hopper" }));
  });
}
`,"breadcrumbs/basic":`import { div } from "@fia/core";
import { Breadcrumbs } from "@fia/ui";

export default function Basic() {
  return div({ class: "row" }, () => {
    Breadcrumbs({
      pages: [
        { label: "Components", href: "#/" },
        { label: "Navigation", href: "#/#navigation" },
      ],
      current: "Breadcrumbs",
    });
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
  const said = $(Mut(""));
  const save = () => {
    said.value = "";
    saving.value = true;
    setTimeout(() => {
      saving.value = false;
      said.value = "Saved";
    }, 2000);
  };
  return div({ class: "row" }, () => {
    Button({ label: "Save", loading: saving, loadingLabel: "Saving", onclick: save });
    p(said, { role: "status" });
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
`,"checkbox/error":`import { $, Mut, form, p } from "@fia/core";
import { Button, Checkbox } from "@fia/ui";

export default function WithError() {
  const agreed = $(Mut(false));
  const sent = $(Mut(false));
  const error = $(() => (sent.value && !agreed.value ? "Agree to the terms to go on." : ""));
  return form({
    class: "stack",
    noValidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      sent.value = true;
    },
  }, () => {
    Checkbox({ label: "I agree to the terms", checked: agreed, required: true, helper: "You can read them first.", error });
    Button({ label: "Go on", type: "submit" });
    p($(() => (sent.value && agreed.value ? "Thank you." : "")), { role: "status" });
  });
}
`,"chip/colors":`import { div } from "@fia/core";
import { Chip } from "@fia/ui";

export default function Colors() {
  return div({ class: "row" }, () => {
    Chip({ label: "Draft" });
    Chip({ label: "New", color: "primary" });
    Chip({ label: "Paid", color: "success" });
    Chip({ label: "Due soon", color: "warning" });
    Chip({ label: "Overdue", color: "error" });
  });
}
`,"chip/remove":`import { $, Each, Show, div, li, p, ul } from "@fia/core";
import { Chip } from "@fia/ui";

export default function Removable() {
  const filters = $({ on: ["Vegan", "Open now", "Near me"] }, "on");
  return div({ class: "row" }, () => {
    ul({ class: "row", ariaLabel: "Filters" }, () => {
      Each(() => filters.on, (name) => {
        li(() => {
          Chip({ label: name, color: "primary", onremove: () => (filters.on = filters.on.filter((other) => other !== name)) });
        });
      });
    });
    div({ role: "status" }, () => {
      Show(() => filters.on.length === 0, () => p("No filters: every restaurant shows."));
    });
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
`,"divider/basic":`import { div, p } from "@fia/core";
import { Divider } from "@fia/ui";

export default function Basic() {
  return div({ class: "stack" }, () => {
    p("We open at nine, also on Sundays.");
    Divider();
    p("The kitchen closes an hour before we do.");
  });
}
`,"divider/label":`import { div } from "@fia/core";
import { Button, Divider } from "@fia/ui";

export default function WithLabel() {
  return div({ class: "stack" }, () => {
    Button({ label: "Sign in with a passkey", fullWidth: true, onclick: () => {} });
    Divider({ label: "or" });
    Button({ label: "Send me a link", variant: "outlined", fullWidth: true, onclick: () => {} });
  });
}
`,"divider/vertical":`import { div, span } from "@fia/core";
import { Divider } from "@fia/ui";

export default function Vertical() {
  return div({ class: "row" }, () => {
    span("3 nights");
    Divider({ vertical: true });
    span("2 guests");
    Divider({ vertical: true });
    span("Breakfast");
  });
}
`,"drawer/basic":`import { $, Mut, a, div, li, nav, ul } from "@fia/core";
import { Button, Drawer } from "@fia/ui";

const PAGES = [
  { href: "#/accordion", name: "Accordion" },
  { href: "#/table", name: "Table" },
  { href: "#/tabs", name: "Tabs" },
];

export default function Basic() {
  const open = $(Mut(false));
  return div({ class: "row" }, () => {
    Button({ label: "Open the menu", onclick: () => (open.value = true) });
    Drawer({ title: "Pages", open }, () => {
      nav({ ariaLabel: "Pages" }, () => {
        ul({ class: "drawer-links" }, () => {
          for (const page of PAGES) {
            li(() => {
              a(page.href, page.name, { onclick: () => (open.value = false) });
            });
          }
        });
      });
    });
  });
}
`,"drawer/filters":`import { $, Mut, div, p } from "@fia/core";
import { Button, Checkbox, Drawer, Slider } from "@fia/ui";

export default function Filters() {
  const open = $(Mut(false));
  const stock = $(Mut(true));
  const price = $(Mut(40));
  return div({ class: "row" }, () => {
    Button({ label: "Filters", variant: "outlined", color: "neutral", onclick: () => (open.value = true) });
    p($(() => \`Up to €\${price.value}\${stock.value ? ", in stock" : ""}\`));
    Drawer({ title: "Filters", side: "right", open }, () => {
      div({ class: "stack" }, () => {
        Checkbox({ label: "In stock", checked: stock });
        Slider({ label: "Highest price", value: price });
        Button({ label: "Show lamps", onclick: () => (open.value = false) });
      });
    });
  });
}
`,"drawer/sides":`import { $, Mut, div, p } from "@fia/core";
import { Button, Drawer } from "@fia/ui";

const SIDES = [
  { side: "left", label: "Left" },
  { side: "top", label: "Top" },
  { side: "bottom", label: "Bottom" },
  { side: "right", label: "Right" },
] as const;

export default function Sides() {
  return div({ class: "row" }, () => {
    for (const { side, label } of SIDES) {
      const open = $(Mut(false));
      Button({ label, variant: "outlined", onclick: () => (open.value = true) });
      Drawer({ title: \`From the \${side}\`, side, open }, () => p("Escape or a click outside closes it."));
    }
  });
}
`,"link/basic":`import { div, p, span } from "@fia/core";
import { Link } from "@fia/ui";

export default function Basic() {
  return div({ class: "stack" }, () => {
    p(() => {
      span("You can cancel for free until two days before. See ");
      Link({ label: "how to cancel", href: "#/link" });
      span(".");
    });
  });
}
`,"link/button":`import { div } from "@fia/core";
import { Link } from "@fia/ui";

export default function LikeAButton() {
  return div({ class: "row" }, () => {
    Link({ label: "Plan a trip", href: "#/link", variant: "contained" });
    Link({ label: "See all trips", href: "#/link", variant: "outlined" });
    Link({ label: "Prices", href: "#/link", variant: "text", color: "neutral" });
  });
}
`,"link/new-tab":`import { div } from "@fia/core";
import { Link } from "@fia/ui";

export default function NewTab() {
  return div({ class: "row" }, () => {
    Link({ label: "Fia's documentation", href: "https://o-sofos.github.io/fia/", newTab: true });
  });
}
`,"list/actions":`import { $, Each, Mut, div, p, svg, svgCircle } from "@fia/core";
import { List, ListItem, Menu } from "@fia/ui";

const Dots = () => {
  svg({ ariaHidden: true, width: 20, height: 20, viewBox: "0 0 24 24", fill: "currentColor" }, () => {
    for (const cy of [5, 12, 19]) svgCircle({ cx: 12, cy, r: 2 });
  });
};

export default function Actions() {
  const state = $({ songs: ["Gota d'água", "La Javanaise", "Dindi"] }, "songs");
  const playing = $(Mut(""));
  return div({ class: "stack" }, () => {
    List({ label: "Songs", dividers: true }, () => {
      Each(() => state.songs, (song) => {
        ListItem({
          label: song,
          onclick: () => (playing.value = song),
          end: () => {
            Menu({
              label: \`More about \${song}\`,
              icon: Dots,
              items: [{ label: \`Move \${song} to the top\`, onclick: () => (state.songs = [song, ...state.songs.filter((other) => other !== song)]) }],
            });
          },
        });
      });
    });
    p({ role: "status", textContent: $(() => (playing.value === "" ? "" : \`Playing \${playing.value}\`)) });
  });
}
`,"list/basic":`import { div } from "@fia/core";
import { Avatar, List, ListItem } from "@fia/ui";

const PEOPLE = [
  { name: "Ada Lovelace", does: "Mathematician" },
  { name: "Grace Hopper", does: "Wrote the first compiler" },
  { name: "Hedy Lamarr", does: "Actor and inventor" },
];

export default function Basic() {
  return div({ class: "stack" }, () => {
    List({ label: "People" }, () => {
      for (const { name, does } of PEOPLE) {
        ListItem({ label: name, text: does, start: () => Avatar({ name, decorative: true }) });
      }
    });
  });
}
`,"list/links":`import { nav } from "@fia/core";
import { List, ListItem } from "@fia/ui";

export default function Links() {
  return nav({ class: "stack", ariaLabel: "Account" }, () => {
    List({}, () => {
      ListItem({ label: "Profile", href: "#/list", current: true });
      ListItem({ label: "Security", href: "#/list" });
      ListItem({ label: "Payments", href: "#/list", text: "Your card ends soon" });
    });
  });
}
`,"menu/basic":`import { $, Mut, div, p } from "@fia/core";
import { Menu } from "@fia/ui";

export default function Basic() {
  const done = $(Mut("Nothing yet"));
  return div({ class: "row" }, () => {
    Menu({
      label: "File",
      items: [
        { label: "Rename", onclick: () => (done.value = "Renamed") },
        { label: "Make a copy", onclick: () => (done.value = "Copied") },
        { label: "Delete", color: "error", onclick: () => (done.value = "Deleted") },
      ],
    });
    p(done, { role: "status" });
  });
}
`,"menu/disabled":`import { $, Mut, div } from "@fia/core";
import { Checkbox, Menu } from "@fia/ui";

export default function Disabled() {
  const copied = $(Mut(false));
  return div({ class: "row" }, () => {
    Checkbox({ label: "Something is copied", checked: copied });
    Menu({
      label: "Edit",
      items: [
        { label: "Copy", onclick: () => (copied.value = true) },
        { label: "Paste", disabled: $(() => !copied.value), onclick: () => console.log("paste") },
      ],
    });
  });
}
`,"menu/icon":`import { div, p, svg, svgCircle } from "@fia/core";
import { Menu } from "@fia/ui";

const Dots = () =>
  svg({ ariaHidden: true, width: 20, height: 20, viewBox: "0 0 24 24", fill: "currentColor" }, () => {
    for (const cy of [5, 12, 19]) svgCircle({ cx: 12, cy, r: 2 });
  });

export default function WithIcon() {
  return div({ class: "row" }, () => {
    p("Summer in Lisbon");
    Menu({
      label: "More about Summer in Lisbon",
      icon: Dots,
      items: [
        { label: "Share", onclick: () => console.log("share") },
        { label: "Download", onclick: () => console.log("download") },
      ],
    });
  });
}
`,"menu/links":`import { div } from "@fia/core";
import { Menu } from "@fia/ui";

export default function Links() {
  return div({ class: "row" }, () => {
    Menu({
      label: "More components",
      variant: "contained",
      color: "primary",
      items: [
        { label: "Dialog", href: "#/dialog" },
        { label: "Accordion", href: "#/accordion" },
        { label: "Tabs", href: "#/tabs" },
      ],
    });
  });
}
`,"number-field/basic":`import { $, Mut, div, p } from "@fia/core";
import { NumberField } from "@fia/ui";

export default function Basic() {
  const guests = $(Mut<number | undefined>(2));
  return div({ class: "stack" }, () => {
    NumberField({ label: "Guests", value: guests, min: 1, max: 8 });
    p($(() => (guests.value === undefined ? "How many are you?" : \`€\${guests.value * 30} a night\`)));
  });
}
`,"number-field/decimals":`import { $, Mut, div } from "@fia/core";
import { NumberField } from "@fia/ui";

export default function Decimals() {
  return div({ class: "stack" }, () => {
    NumberField({ label: "Weight in kg", value: $(Mut<number | undefined>(1.5)), min: 0, step: 0.1 });
    NumberField({ label: "Temperature in °C", value: $(Mut<number | undefined>(-2)), step: 0.5 });
  });
}
`,"number-field/disabled":`import { $, Mut, div } from "@fia/core";
import { NumberField } from "@fia/ui";

export default function Disabled() {
  return div({ class: "stack" }, () => {
    NumberField({ label: "Seats", value: $(Mut<number | undefined>(4)), disabled: true, helper: "Your plan has 4. Change the plan to get more." });
  });
}
`,"number-field/error":`import { $, Mut, div } from "@fia/core";
import { NumberField } from "@fia/ui";

export default function WithError() {
  const nights = $(Mut<number | undefined>(12));
  const error = $(() => {
    if (nights.value === undefined) return "Enter how many nights you stay.";
    return nights.value < 1 || nights.value > 10 ? "You can stay for 1 to 10 nights." : "";
  });
  return div({ class: "stack" }, () => {
    NumberField({ label: "Nights", value: nights, min: 1, max: 10, error, required: true, helper: "10 at most." });
  });
}
`,"pagination/basic":`import { $, Mut, div, p } from "@fia/core";
import { Pagination } from "@fia/ui";

export default function Basic() {
  const page = $(Mut(1));
  return div({ class: "stack middle" }, () => {
    p($(() => \`Results \${page.value * 10 - 9} to \${page.value * 10}\`), { role: "status" });
    Pagination({ page, pages: 12, label: "Pages of results" });
  });
}
`,"pagination/table":`import { $, Mut, div } from "@fia/core";
import { Pagination, Table } from "@fia/ui";

const MOONS = ["Io", "Europa", "Ganymede", "Callisto", "Titan", "Rhea", "Triton"].map((name) => ({ name, planet: name === "Triton" ? "Neptune" : ["Titan", "Rhea"].includes(name) ? "Saturn" : "Jupiter" }));
const SIZE = 3;

export default function WithTable() {
  const page = $(Mut(1));
  return div({ class: "stack middle" }, () => {
    Table({
      caption: "Moons",
      rows: () => MOONS.slice((page.value - 1) * SIZE, page.value * SIZE),
      columns: [
        { header: "Moon", cell: (moon) => moon.name },
        { header: "Planet", cell: (moon) => moon.planet },
      ],
    });
    Pagination({ page, pages: Math.ceil(MOONS.length / SIZE), label: "Pages of moons" });
  });
}
`,"progress/circle":`import { div } from "@fia/core";
import { Progress } from "@fia/ui";

export default function Circle() {
  return div({ class: "row" }, () => {
    Progress({ label: "Lessons", shape: "circle", value: 9, max: 12, format: (done, all) => \`\${done} of \${all}\` });
  });
}
`,"progress/line":`import { $, Mut, div } from "@fia/core";
import { Button, Progress } from "@fia/ui";

export default function Line() {
  const sent = $(Mut(40));
  return div({ class: "stack" }, () => {
    Progress({ label: "Uploading your photos", value: sent });
    Button({ label: "Send some more", variant: "outlined", onclick: () => (sent.value = sent.value === 100 ? 0 : sent.value + 20) });
  });
}
`,"progress/unknown":`import { div } from "@fia/core";
import { Progress } from "@fia/ui";

export default function Unknown() {
  return div({ class: "stack" }, () => {
    Progress({ label: "Looking for flights" });
    Progress({ label: "Saving", shape: "circle" });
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
`,"radio-group/error":`import { $, Mut, form, p } from "@fia/core";
import { Button, RadioGroup } from "@fia/ui";

export default function WithError() {
  const way = $(Mut<"" | "post" | "shop">(""));
  const sent = $(Mut(false));
  const error = $(() => (sent.value && way.value === "" ? "Choose how you get it." : ""));
  return form({
    class: "stack",
    noValidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      sent.value = true;
    },
  }, () => {
    RadioGroup({
      label: "Delivery",
      value: way,
      required: true,
      helper: "Both are free.",
      error,
      options: [
        { value: "post", label: "By post" },
        { value: "shop", label: "In the shop" },
      ],
    });
    Button({ label: "Go on", type: "submit" });
    p($(() => (sent.value && way.value !== "" ? "Thank you." : "")), { role: "status" });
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
`,"skeleton/load":`import { $, Mut, Show, div, onCleanup } from "@fia/core";
import { Avatar, Button, List, ListItem, Skeleton } from "@fia/ui";

export default function Load() {
  const loading = $(Mut(false));
  let timer: ReturnType<typeof setTimeout> | undefined;
  onCleanup(() => clearTimeout(timer));
  return div({ class: "stack" }, () => {
    Button({
      label: "Load again",
      variant: "outlined",
      onclick: () => {
        clearTimeout(timer);
        loading.value = true;
        timer = setTimeout(() => (loading.value = false), 2500);
      },
    });
    Show(loading, {
      then: () => Skeleton({ label: "Loading the people", shape: "list", count: 2 }),
      else: () =>
        List({ label: "People" }, () => {
          for (const name of ["Ada Lovelace", "Grace Hopper"]) {
            ListItem({ label: name, text: "Online", start: () => Avatar({ name, decorative: true }) });
          }
        }),
    });
  });
}
`,"skeleton/shapes":`import { div } from "@fia/core";
import { Skeleton } from "@fia/ui";

export default function Shapes() {
  return div({ class: "tiles" }, () => {
    Skeleton({ label: "Loading the article" });
    Skeleton({ label: "Loading the people", shape: "list" });
    Skeleton({ label: "Loading the trip", shape: "card", count: 2 });
    Skeleton({ label: "Loading the map", shape: "picture" });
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
`,"snackbar/action":`import { $, Mut, div, p } from "@fia/core";
import { Button, Snackbar } from "@fia/ui";

export default function WithAction() {
  const photos = $(Mut(3));
  const deleted = $(Mut(false));
  return div({ class: "row" }, () => {
    p($(() => \`Photos: \${photos.value}\`));
    Button({
      label: "Delete one",
      variant: "outlined",
      color: "error",
      disabled: $(() => photos.value === 0),
      onclick: () => {
        photos.value--;
        deleted.value = true;
      },
    });
    Snackbar({ text: "The photo is deleted.", open: deleted, action: { label: "Undo", onclick: () => photos.value++ } });
  });
}
`,"snackbar/basic":`import { $, Mut, div } from "@fia/core";
import { Button, Snackbar } from "@fia/ui";

export default function Basic() {
  const sent = $(Mut(false));
  return div({ class: "row" }, () => {
    Button({ label: "Send", onclick: () => (sent.value = true) });
    Snackbar({ text: "Your message is sent.", open: sent });
  });
}
`,"stepper/back":`import { $, Mut, div } from "@fia/core";
import { Stepper } from "@fia/ui";

export default function GoBack() {
  const step = $(Mut(3));
  return div({ class: "wide" }, () => {
    Stepper({
      label: "New account",
      step,
      steps: [{ label: "Email" }, { label: "Password" }, { label: "Photo", text: "Optional" }],
      onback: (to) => (step.value = to),
    });
  });
}
`,"stepper/basic":`import { $, Mut, div } from "@fia/core";
import { Button, Stepper } from "@fia/ui";

const STEPS = [{ label: "Delivery" }, { label: "Payment" }, { label: "Check", text: "Before you pay" }];

export default function Basic() {
  const step = $(Mut(2));
  return div({ class: "wide spaced" }, () => {
    Stepper({ label: "Your order", step, steps: STEPS });
    div({ class: "row" }, () => {
      Button({ label: "Back", variant: "outlined", onclick: () => (step.value = Math.max(1, step.value - 1)) });
      Button({ label: "Next", onclick: () => (step.value = Math.min(STEPS.length + 1, step.value + 1)) });
    });
  });
}
`,"stepper/vertical":`import { div } from "@fia/core";
import { Stepper } from "@fia/ui";

export default function Vertical() {
  return div({ class: "stack" }, () => {
    Stepper({
      label: "Your parcel",
      vertical: true,
      step: 3,
      steps: [
        { label: "Packed", text: "Monday, 09:12" },
        { label: "On its way", text: "Monday, 17:40" },
        { label: "In your town", text: "Today" },
        { label: "At your door" },
      ],
    });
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
`,"table/basic":`import { div } from "@fia/core";
import { Table } from "@fia/ui";

const TRAINS = [
  { to: "Porto", leaves: "09:30", platform: 4 },
  { to: "Faro", leaves: "10:02", platform: 1 },
  { to: "Évora", leaves: "10:15", platform: 7 },
];

export default function Basic() {
  return div({ class: "wide" }, () => {
    Table({
      caption: "Next trains",
      rows: TRAINS,
      columns: [
        { header: "To", cell: (train) => train.to },
        { header: "Leaves", cell: (train) => train.leaves },
        { header: "Platform", cell: (train) => train.platform, align: "end" },
      ],
    });
  });
}
`,"table/signal":`import { $, div } from "@fia/core";
import { Button, Table } from "@fia/ui";

interface Guest {
  readonly name: string;
  readonly seats: number;
}

export default function FromSignal() {
  const guests = $({ list: [{ name: "Ada", seats: 2 }, { name: "Grace", seats: 1 }] as readonly Guest[] }, "list");
  return div({ class: "wide" }, () => {
    Table({
      caption: "Guests",
      rows: () => guests.list,
      empty: "Nobody is coming yet",
      columns: [
        { header: "Name", cell: (guest) => guest.name },
        { header: "Seats", cell: (guest) => guest.seats, align: "end" },
        {
          header: "Change",
          align: "end",
          cell: (guest) => Button({ label: \`Remove \${guest.name}\`, size: "small", variant: "text", color: "error", onclick: () => {
            guests.list = guests.list.filter((other) => other !== guest);
          } }),
        },
      ],
    });
  });
}
`,"table/sort":`import { div } from "@fia/core";
import { Table } from "@fia/ui";

const CITIES = [
  { name: "Lisbon", country: "Portugal", people: 545_923 },
  { name: "Athens", country: "Greece", people: 643_452 },
  { name: "Oslo", country: "Norway", people: 709_037 },
  { name: "Bern", country: "Switzerland", people: 134_794 },
];

export default function Sorted() {
  return div({ class: "wide" }, () => {
    Table({
      caption: "Cities",
      rows: CITIES,
      columns: [
        { header: "City", cell: (city) => city.name, sort: (city) => city.name },
        { header: "Country", cell: (city) => city.country, sort: (city) => city.country },
        { header: "People", cell: (city) => city.people.toLocaleString("en"), sort: (city) => city.people, sorted: "descending", align: "end" },
      ],
    });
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
`,"text-field/keyboard":`import { $, Mut, div } from "@fia/core";
import { TextField } from "@fia/ui";

export default function Keyboard() {
  const code = $(Mut(""));
  const price = $(Mut(""));
  return div({ class: "stack" }, () => {
    TextField({ label: "Code from your phone", value: code, inputMode: "numeric", autocomplete: "one-time-code", enterKeyHint: "done", helper: "6 digits." });
    TextField({ label: "Price in euros", value: price, inputMode: "decimal", enterKeyHint: "next" });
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
`,"toggle-button/basic":`import { $, Mut, div, p } from "@fia/core";
import { ToggleButton } from "@fia/ui";

export default function Basic() {
  const bold = $(Mut(true));
  const italic = $(Mut(false));
  return div({ class: "stack" }, () => {
    div({ class: "row", role: "group", ariaLabel: "Style of the text" }, () => {
      ToggleButton({ label: "Bold", pressed: bold });
      ToggleButton({ label: "Italic", pressed: italic });
    });
    p("The ferry leaves at noon.", {
      style: { fontWeight: $(() => (bold.value ? "700" : "400")), fontStyle: $(() => (italic.value ? "italic" : "normal")) },
    });
  });
}
`,"toggle-button/group-icons":`import { $, Mut, div, svg, svgPath } from "@fia/core";
import { ToggleGroup } from "@fia/ui";

const lines = (d: string) => () => {
  svg({ ariaHidden: true, width: 20, height: 20, viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" }, () => {
    svgPath({ d });
  });
};

export default function GroupWithIcons() {
  const align = $(Mut<"left" | "center" | "right">("left"));
  return div({ class: "row" }, () => {
    ToggleGroup({
      label: "Align the text",
      labelHidden: true,
      value: align,
      options: [
        { value: "left", label: "Left", icon: lines("M4 6h16M4 12h10M4 18h13") },
        { value: "center", label: "Center", icon: lines("M4 6h16M7 12h10M5.5 18h13") },
        { value: "right", label: "Right", icon: lines("M4 6h16M10 12h10M7 18h13") },
      ],
    });
  });
}
`,"toggle-button/group":`import { $, Mut, div, p } from "@fia/core";
import { ToggleGroup } from "@fia/ui";

export default function Group() {
  const range = $(Mut<"day" | "week" | "month">("week"));
  return div({ class: "stack" }, () => {
    ToggleGroup({
      label: "Show",
      value: range,
      options: [
        { value: "day", label: "Day" },
        { value: "week", label: "Week" },
        { value: "month", label: "Month" },
      ],
    });
    p($(() => \`Your hours by \${range.value}.\`));
  });
}
`,"toggle-button/icon":`import { $, Mut, div, svg, svgPath } from "@fia/core";
import { ToggleButton, Tooltip } from "@fia/ui";

export default function WithIcon() {
  const saved = $(Mut(false));
  return div({ class: "row" }, () => {
    Tooltip({ text: "Find it again in your list" }, () =>
      ToggleButton({
        label: "Save this place",
        pressed: saved,
        icon: () => {
          svg({ ariaHidden: true, width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" }, () => {
            svgPath({ d: "M6 4h12v17l-6-4-6 4z" });
          });
        },
      }),
    );
  });
}
`,"tooltip/basic":`import { div } from "@fia/core";
import { Button, Tooltip } from "@fia/ui";

export default function Basic() {
  return div({ class: "row" }, () => {
    Tooltip({ text: "Everyone with the link can see it" }, () => Button({ label: "Share", onclick: () => console.log("share") }));
  });
}
`,"tooltip/icon":`import { button, div, svg, svgPath } from "@fia/core";
import { Tooltip } from "@fia/ui";

export default function IconButton() {
  return div({ class: "row" }, () => {
    Tooltip({ text: "Print", side: "bottom" }, () =>
      button({ type: "button", class: "icon-btn", ariaLabel: "Print", onclick: () => print() }, () => {
        svg({ ariaHidden: true, width: 22, height: 22, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" }, () => {
          svgPath({ d: "M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7Z" });
        });
      }),
    );
  });
}
`,"tooltip/sides":`import { div } from "@fia/core";
import { Button, Tooltip } from "@fia/ui";

export default function Sides() {
  return div({ class: "row" }, () => {
    Tooltip({ text: "On the left", side: "left" }, () => Button({ label: "Left", variant: "outlined", onclick: () => {} }));
    Tooltip({ text: "Above", side: "top" }, () => Button({ label: "Top", variant: "outlined", onclick: () => {} }));
    Tooltip({ text: "Below", side: "bottom" }, () => Button({ label: "Bottom", variant: "outlined", onclick: () => {} }));
    Tooltip({ text: "On the right", side: "right" }, () => Button({ label: "Right", variant: "outlined", onclick: () => {} }));
  });
}
`}[e.file]??"";return n({class:"demo"},()=>{n({class:"demo-preview"},()=>{e.demo()}),n({class:"demo-bar"},()=>{L({type:"button",class:"demo-btn",ariaExpanded:t,textContent:a(()=>t.value?"Hide code":"Show code"),onclick:()=>t.value=!t.value}),$s(i)}),J(t,()=>Sn(i,`Code of ${e.title}`))})}function Ns(e,t="Props"){return n({class:"table",tabIndex:0,role:"group",ariaLabel:t},()=>{$i(()=>{Bi(()=>{At(()=>{for(let i of["Name","Type","Default","What it does"])Lt({scope:"col",textContent:i})})}),Ii(()=>{for(let[i,r]of Object.entries(e))At(()=>{Lt({scope:"row"},()=>{if(Mt(i),r.required)p({class:"required",textContent:"required"})}),Et(()=>{Mt(r.type)}),Et(()=>{if(r.initial)Mt(r.initial);else p({class:"none",textContent:"none"})}),Et(()=>{Fs(r.text)})})})})})}function Gs(e){let t=e.name.replace(" ",""),i=(e.also??[]).map((r)=>({...r,id:`props-${r.name.toLowerCase()}`,title:`Props of ${r.name}`}));Ut({class:"page"},()=>{qt(e.name),h({class:"intro",textContent:e.intro}),Sn(`import { ${[t,...i.map((r)=>r.name)].join(", ")} } from "@fia/ui";`,"Import");for(let r of e.sections)Vt(()=>{Ce({id:r.id,textContent:r.title}),Fs(r.text),du(r)});Vt(()=>{Ce({id:"props",textContent:"Props"}),Ns(e.props)});for(let r of i)Vt(()=>{Ce({id:r.id,textContent:r.title}),Ns(r.props,r.title)})}),qi(e.slug,[...e.sections,{id:"props",title:"Props"},...i])}var qs={autocomplete:()=>{Xe({label:"City",value:a(d("lis")),options:[{value:"lis",label:"Lisbon"}]})},button:()=>{y({label:"Save",onclick:()=>{}})},checkbox:()=>{n({class:"pair"},()=>{se({label:"News",checked:a(d(!0))}),se({label:"Offers",checked:a(d(!1))})})},"radio-group":()=>{Ve({label:"Plan",value:a(d("team")),options:[{value:"free",label:"Free"},{value:"team",label:"Team"}]})},select:()=>{lt({label:"Month",value:a(d("july")),options:[{value:"july",label:"July"}]})},slider:()=>{Ue({label:"Volume",value:a(d(60))})},switch:()=>{n({class:"pair"},()=>{Me({label:"Sound",checked:a(d(!0))}),Me({label:"Alarm",checked:a(d(!1))})})},"text-field":()=>{ne({label:"Your name",value:a(d("Ada")),autocomplete:"name"})},"number-field":()=>{Re({label:"Guests",value:a(d(2)),min:1,max:8})},"toggle-button":()=>{It({label:"Show",labelHidden:!0,value:a(d("list")),options:[{value:"list",label:"List"},{value:"map",label:"Map"}]})},divider:()=>{n({class:"full"},()=>{et({label:"or"})})},list:()=>{n({class:"full"},()=>{je({label:"People"},()=>{for(let e of["Ada","Grace"])We({label:e,start:()=>oe({name:e,size:"small",decorative:!0})})})})},skeleton:()=>{n({class:"full"},()=>{it({label:"Loading",shape:"list",count:2})})},"app-bar":()=>{n({class:"bar-picture"},()=>{h({class:"bar-picture-title",textContent:"Lamps"}),h("Shop"),h("Repairs")})},link:()=>{n({class:"in-a-row"},()=>{qe({label:"See all trips",href:"#/link"})})},stepper:()=>{n({class:"stepper-picture"},()=>{ut({label:"Order",vertical:!0,step:2,steps:[{label:"Delivery"},{label:"Payment"}]})})},avatar:()=>{n({class:"in-a-row"},()=>{for(let e of["Ada Lovelace","Grace Hopper","Alan Turing"])oe({name:e})})},badge:()=>{gt({count:3,label:(e)=>`${e} unread messages`},()=>y({label:"Inbox",variant:"outlined",onclick:()=>{}}))},chip:()=>{n({class:"in-a-row"},()=>{ze({label:"Paid",color:"success"}),ze({label:"Vegan",color:"primary",onremove:()=>{}})})},progress:()=>{tt({label:"Uploading",value:60})},breadcrumbs:()=>{ui({pages:[{label:"Shop",href:"#/breadcrumbs"}],current:"Lamps"})},pagination:()=>{Wt({page:a(d(2)),pages:3})},table:()=>{n({class:"full"},()=>{_e({caption:"Trains",rows:[{to:"Porto",at:"09:30"},{to:"Faro",at:"10:02"}],columns:[{header:"To",cell:(e)=>e.to},{header:"Leaves",cell:(e)=>e.at,align:"end"}]})})},tooltip:()=>{n({class:"tooltip-picture"},()=>{h({class:"tooltip-picture-text",textContent:"Anyone can see it"}),y({label:"Share",onclick:()=>{}})})},snackbar:()=>{n({class:"snackbar-picture"},()=>{h("Photo deleted."),h("Undo")})},drawer:()=>{n({class:"drawer-picture"},()=>{n({class:"drawer-picture-panel"},()=>{for(let e of["Inbox","Sent","Drafts"])h(e)})})},menu:()=>{n({class:"menu-picture"},()=>{for(let e of["Rename","Copy","Delete"])h(e)})},alert:()=>{Ae({severity:"success",text:"Changes saved."}),Ae({severity:"error",text:"Payment failed."})},dialog:()=>{n({class:"dialog-picture"},()=>{h({class:"dialog-picture-title",textContent:"Delete it?"}),y({label:"Delete",size:"small",color:"error",onclick:()=>{}})})},accordion:()=>{n({class:"full"},()=>{Pe({title:"Monday",open:!0},()=>{h("The river.")}),Pe({title:"Tuesday"},()=>{h("The castle.")})})},card:()=>{xt({title:"Dunes",level:4,media:()=>n({class:"media-picture"})},()=>{h("Two days.")})},tabs:()=>{$t({label:"About this lamp",value:a(d("details")),tabs:[{value:"details",label:"Details",content:()=>void h("Oak and brass.")},{value:"reviews",label:"Reviews",content:()=>void h("4.6 out of 5.")}]})}};function cu(e){return Z({class:"card"},()=>{n({class:"card-picture",inert:!0,ariaHidden:!0},()=>{qs[e.slug]?.()}),jt(()=>{G({href:`#/${e.slug}`,textContent:e.name})})})}function js(){Ut({class:"page"},()=>{qt("Components"),h({class:"intro",textContent:"Every Fia UI component. Each one works with a keyboard and a screen reader, in light and dark."});for(let e of Jt)Vt(()=>{Ce({id:e.id,textContent:e.title}),be({class:"cards"},()=>{for(let t of e.components)cu(t)})})}),qi("",Jt)}var fu="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 256 256%22 fill=%22none%22%3E%3Ctitle%3EFia%3C/title%3E%3Cdefs%3E%3ClinearGradient id=%22fia-gradient%22 gradientUnits=%22userSpaceOnUse%22 x1=%2256%22 y1=%2240%22 x2=%22200%22 y2=%22216%22%3E%3Cstop offset=%220%22 stop-color=%22%236366f1%22 /%3E%3Cstop offset=%221%22 stop-color=%22%2314b8a6%22 /%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M170 56H78V200M78 128H142%22 stroke=%22url(%23fia-gradient)%22 stroke-width=%2228%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 /%3E%3Ccircle cx=%22170%22 cy=%2256%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3Ccircle cx=%22142%22 cy=%22128%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3Ccircle cx=%2278%22 cy=%22200%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3C/svg%3E";function pu(){Ut({class:"page"},()=>{qt("Page not found"),h(()=>{G("#/","See all components")})})}Ba({lang:"en"},()=>{Ia(()=>{Ta("Components · Fia UI"),Ma({name:"description",content:"Accessible UI components for Fia, with live examples and their code."}),Ea({rel:"icon",type:"image/svg+xml",href:fu}),Oa(Hs),Er()}),$a(()=>{zs(),Rs(()=>{Ee(()=>[fi.value],(e)=>{let t=Fi(e);if(e==="")js();else if(t)Gs(t);else pu()})})})});pt(()=>{Ds(),j(()=>{let{anchor:e}=Tn.value;requestAnimationFrame(()=>{let t=e===""?void 0:ti(`#${CSS.escape(e)}`);if(t?.ok)t.value.scrollIntoView();else window.scrollTo(0,0)})})});
