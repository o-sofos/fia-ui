function Ut(e,t){return`[Fia ${e}] ${t} See https://o-sofos.github.io/fia/#/errors#${e.toLowerCase()}`}var K=void 0;var tr=Symbol("fia.result");function bt(e){return{[tr]:!0,ok:!0,status:"ok",value:e}}function nt(e){return{[tr]:!0,ok:!1,status:"err",error:e}}function Et(e){return typeof e==="object"&&e!==null&&tr in e}function ir(e,t){try{return bt(e())}catch(i){return nt(t!==void 0?t(i):i)}}var Bi=0,Oi=[],cr=[],fr=[],dn=[],un=[],oe=void 0,lr=0,At=0,Li=[],rr=!1,gt=void 0;function pr(e){let t=Se;if(t!==void 0)if(t.owned===void 0)t.owned=[e];else t.owned.push(e)}function cn(){return{owned:void 0,parent:Se,context:void 0}}var Se=void 0;function F(e){pr(e)}function ui(){return Se}function xt(e){let t=cn();return Kt(t,()=>Wt(()=>e(()=>st(t))))}function Kt(e,t){let i=Se;Se=e;try{return t()}finally{Se=i}}function st(e){let t=e.owned;if(!t)return;e.owned=void 0;for(let i=t.length-1;i>=0;i--){let r=t[i];if(typeof r==="function")r();else r.dispose()}}var fn=Symbol("fia.catch");function Nl(e,t){for(;e!==void 0;e=e.parent){let i=e.context?.[fn];if(i!==void 0)return i(t),!0}return!1}function lt(e){dr++;try{return Wt(e)}finally{dr--}}var dr=0;function Wt(e){let t=oe;oe=void 0;try{return e()}finally{oe=t}}function Fl(e){if(Se!==void 0&&dr===0)K("W104",e)}function hr(e){let t={notify(){},deps:[],depVersions:[],depSlots:[],runStart:++Bi},i=oe;oe=t;try{e()}catch{}finally{oe=i}let r=t.deps.length>0;return li(t),r}function pn(e){let t=oe;if(t!==void 0)hn(t,e)}function hn(e,t){if(t.trackedAt>e.runStart){if(t.tracker===e||e.deps.includes(t)){t.tracker=e;return}}let i=e.deps.length,r=t.subs.length;if(e.deps===fr)e.deps=[t],e.depVersions=[t.version],e.depSlots=[r];else e.deps.push(t),e.depVersions.push(t.version),e.depSlots.push(r);if(t.subs===Oi)t.subs=[e],t.subSlots=[i];else t.subs.push(e),t.subSlots.push(i);t.tracker=e,t.trackedAt=++Bi}function Ai(e){if(K!==void 0&&oe!==void 0){if(!("owned"in oe))K("W102",e);else if(oe.deps.includes(e))K("W106",e)}e.version=++lr;let t=e.subs;for(let i=0;i<t.length;i++)t[i].notify();if(At===0)$i()}function $i(){if(rr)return;rr=!0;let e,t=!1;for(let i=0;i<Li.length;i++)try{Li[i].validate()}catch(r){if(!t)t=!0,e=r}if(Li.length=0,rr=!1,t)throw e}function mn(e){let{deps:t,depVersions:i}=e;for(let r=0;r<t.length;r++){let n=t[r];if(n.refresh)n.refresh();if(n.version!==i[r])return!0}return!1}function li(e){let t=e.deps;if(t.length===0)return;let i=e.depSlots;for(let r=0;r<t.length;r++){let n=t[r],s=i[r],{subs:l,subSlots:d}=n,c=l.pop(),f=d.pop();if(s<l.length)l[s]=c,d[s]=f,c.depSlots[f]=s;else if(s===0&&n.release!==void 0)n.release(n)}t.length=0,e.depVersions.length=0,i.length=0}function Qe(e){At++;try{e()}finally{if(--At===0)$i()}}function R(e){let t=Te(e);return()=>t.dispose()}var _t=1,or=2;class bn{deps=fr;depVersions=dn;depSlots=un;runStart=0;owned=void 0;parent;context=void 0;#t=_t;#r;constructor(e,t){this.#r=e,this.parent=t}notify(){if((this.#t&(_t|or))===_t)this.#t|=or,Li.push(this)}validate(){if(this.#t&=~or,(this.#t&_t)!==0&&mn(this))this.run()}run(){if(gt!==void 0)gt("run",this);st(this),li(this);let e=oe,t=Se;this.runStart=++Bi,oe=this,Se=this;try{this.#r()}catch(i){if(!Nl(this.parent,i))throw i}finally{oe=e,Se=t}}dispose(){if((this.#t&_t)===0)return;this.#t&=~_t,st(this),li(this)}}function Te(e){if(K!==void 0&&Se===void 0)K("W101",e);return Gl(e)}function Gl(e){let t=new bn(e,Se);if(pr(t),gt!==void 0)gt("effect",t);return t.run(),t}var gn=Symbol("signal"),mr=Symbol("peek"),xn=Object.create(Function.prototype,{value:{get(){return this()}},peek:{value(){return this(mr)}},[gn]:{value:!0}}),ql=Object.create(xn,{value:{get(){return this()},set(e){this(e)}}});function Mi(e,t=!1){let i={version:0,subs:Oi,subSlots:cr,tracker:void 0,trackedAt:0},r=e,n=function(s){if(arguments.length>0){if(s===mr)return r;if(t)throw TypeError(Ul());if(!Object.is(r,s))r=s,Ai(i);return}if(pn(i),oe===void 0&&K!==void 0&&!t)Fl(n);return r};return Object.setPrototypeOf(n,ql),n}var Lt=1,Yt=2,ar=4,Ei=8;class vn{version=0;subs=Oi;subSlots=cr;tracker=void 0;trackedAt=0;deps=fr;depVersions=dn;depSlots=un;runStart=0;#t;#r=void 0;#e=Lt;#i=void 0;constructor(e){this.#t=e}notify(){if((this.#e&Lt)!==0)return;this.#e|=Lt;let e=this.subs;for(let t=0;t<e.length;t++)e[t].notify()}refresh(){let e=this.#e;if((e&Lt)===0)return;if(this.#e=e&~Lt,(e&(Yt|ar))===Yt&&!mn(this))return;if(this.#e&=~ar,gt!==void 0)gt("run",this);li(this);let t=oe,i=Se;this.runStart=++Bi,oe=this,Se=void 0;let r;try{r=this.#t()}catch(n){this.#i=n,this.#e=(this.#e|Yt|Ei)&~Lt,this.version=++lr;return}finally{oe=t,Se=i}if((this.#e&(Yt|Ei))!==Yt||!Object.is(this.#r,r))this.#r=r,this.#e=(this.#e|Yt)&~Ei,this.#i=void 0,this.version=++lr}read(e){if(this.refresh(),!e)pn(this);if((this.#e&Ei)!==0)throw this.#i;return this.#r}dispose(){li(this),this.#e|=Lt|ar}}function jl(e){let t=new vn(e);if(pr(t),gt!==void 0)gt("computed",t,t);t.refresh();let i=function(r){return t.read(r===mr)};return Object.setPrototypeOf(i,xn),i}var yn=Symbol("mutable"),Vl=Symbol("shallow"),Ul=()=>Ut("E001","Cannot write a read-only signal. Create it with $(Mut(value)), or derive it with $(() => ...)."),nn=(e,t,i)=>Ut(e,`Cannot ${t} the read-only store key "${String(i)}". Make it writable where the store is created: $(obj, "${String(i)}"), $(Mut(obj)) or Mut(value).`);function u(e){return{value:e,[yn]:!0}}function _l(e){return e!==null&&typeof e==="object"&&e[Vl]===!0}function ke(e){return e!==null&&typeof e==="object"&&e[yn]===!0}function Yl(e){return e!==null&&typeof e==="object"&&Wi in e}function vt(e){return Yl(e)?e[Wi]:e}var ur=Symbol("reactive-proxy"),Wi=Symbol("raw"),nr=Symbol("iterate"),si=Symbol("items");function wn(e){if(oe!==void 0&&Ii(e))e[si]}var Kl={push:!0,pop:!0,shift:!0,unshift:!0,splice:!0,sort:!0,reverse:!0,fill:!0,copyWithin:!0};function Jl(e){return function(...t){let i=oe;oe=void 0,At++;try{return e.apply(this,t)}finally{if(oe=i,--At===0)$i()}}}function sn(e){if(e.length===1){Ai(e[0]);return}At++;try{for(let t=0;t<e.length;t++)Ai(e[t])}finally{if(--At===0)$i()}}function Ii(e){return e!==null&&typeof e==="object"&&ur in e}function sr(e,t){return typeof e==="boolean"?e:e.has(t)}var ln=new WeakMap;class kn{#t=void 0;#r=void 0;#e;#i;constructor(e,t){this.#e=e,this.#i=t}#o(e){let t=oe;if(t===void 0)return;let i=this.#t??=new Map,r=i.get(e);if(r===void 0)r={version:0,subs:Oi,subSlots:cr,tracker:void 0,trackedAt:0},i.set(e,r);hn(t,r)}#a(e,t,i){let r=ln.get(t);if(r!==void 0){let s=i?r.mutable:r.readonly;if(s!==void 0)return s}else r={},ln.set(t,r);let n=di(e,i);if(i)r.mutable=n;else r.readonly=n;return n}get(e,t,i){if(t===Wi||t==="$raw")return e;if(t===ur)return!0;if(t===si){if(this.#e)this.#o(si);return}let r=Reflect.get(e,t,i);if(this.#e&&typeof r==="function"&&Kl[t]===!0)return(this.#r??={})[t]??=Jl(r);if(this.#o(t),ke(r)){let n=r.value;if(n!==null&&typeof n==="object")return this.#a(n,r,!0);return n}if(r!==null&&typeof r==="object"&&!Ii(r)&&!Et(r))return this.#a(r,r,sr(this.#i,t));return r}set(e,t,i,r){let n=sr(this.#i,t),s=Reflect.get(e,t,r);if(!n&&ke(s)){if(s.value===null||typeof s.value!=="object")this.#n(t),n=!0}if(!n)throw TypeError(nn("E002","write",t));let l=vt(i),d=s!==void 0||Object.prototype.hasOwnProperty.call(e,t);if(d&&Object.is(s,l))return!0;let c=this.#e,f=c?e.length:0;Reflect.set(e,t,l,r);let h=this.#t;if(h===void 0)return!0;let m=h.get(t);if(d&&!c){if(m)Ai(m);return!0}let g=[];if(m)g.push(m);if(!d){let x=h.get(nr);if(x)g.push(x)}if(c){let x=h.get(si);if(x)g.push(x);let y=e.length;if(t!=="length"&&y!==f){let P=h.get("length");if(P)g.push(P)}else if(t==="length"&&y<f)for(let P=y;P<f;P++){let k=h.get(String(P));if(k)g.push(k)}}if(g.length>0)sn(g);return!0}#n(e){if(this.#i===!1)this.#i=new Set;if(this.#i instanceof Set)this.#i.add(e)}has(e,t){if(t===ur||t===Wi||t==="$raw")return!0;return this.#o(t),Reflect.has(e,t)}ownKeys(e){if(this.#o(nr),Array.isArray(e))this.#o("length");return Reflect.ownKeys(e)}deleteProperty(e,t){let i=sr(this.#i,t);if(!i){let l=Reflect.get(e,t);if(ke(l)){if(l.value===null||typeof l.value!=="object")this.#n(t),i=!0}}if(!i)throw TypeError(nn("E003","delete",t));let r=Reflect.has(e,t),n=Reflect.deleteProperty(e,t),s=this.#t;if(r&&n&&s!==void 0){let l=[],d=s.get(t);if(d)l.push(d);let c=s.get(nr);if(c)l.push(c);if(this.#e){let f=s.get(si);if(f)l.push(f)}if(l.length>0)sn(l)}return n}}function di(e,t=!1){if(t===!1||t instanceof Set&&t.size===0){let n=!1;for(let s in e)if(ke(e[s])){n=!0;break}if(Array.isArray(e)&&!n){for(let s=0;s<e.length;s++)if(ke(e[s])){n=!0;break}}if(!n){if(Array.isArray(e))for(let s=0;s<e.length;s++){let l=e[s];if(l&&typeof l==="object"&&!ke(l)&&!Ii(l)&&!Et(l))e[s]=di(l,!1)}else for(let s in e){let l=e[s];if(l&&typeof l==="object"&&!ke(l)&&!Ii(l)&&!Et(l))e[s]=di(l,!1)}Object.freeze(e)}}return new Proxy(e,new kn(Array.isArray(e),t))}function o(e,...t){if(typeof e==="function")return jl(e);if(_l(e))return Mi(e.value,!1);if(e!==null&&typeof e==="object"&&!ke(e)){if(Et(e))return Mi(e,!0);return di(e,new Set(t))}if(ke(e)){if(typeof e.value==="object"&&e.value!==null&&!Et(e.value))return di(e.value,!0);return Mi(e.value,!1)}return Mi(e,!0)}function A(e){return typeof e==="function"&&e[gn]===!0}function ci(e,t=document){let i;try{i=t.querySelector(e)}catch(r){return nt({kind:"invalid-selector",selector:e,cause:r})}return i!==null?bt(i):nt({kind:"not-found",selector:e})}function dt(e,t=document){try{return bt(Array.from(t.querySelectorAll(e)))}catch(i){return nt({kind:"invalid-selector",selector:e,cause:i})}}var Ve=0;var ve="http://www.w3.org/1999/xhtml",M;function br(e){let t=M;return M=e,t}var fi=[];function Xe(e){fi.push(e)}function et(){fi.pop()}function J(){let e=fi[fi.length-1];if(e!==void 0)return e;if(K!==void 0)K("W103");return document.body}function pi(){return fi.length>0}function Tn(e){let t=M!==void 0?M.region(e):null;if(t!==null)return t;let i=J(),r=document.createComment(e),n=document.createComment(`/${e}`);return i.appendChild(r),i.appendChild(n),{start:r,end:n,cursor:void 0}}function Jt(e){let t=e.cursor;if(t===void 0)return;if(e.cursor=void 0,M!==void 0)M.leave(t,e.start);else Di(e)}function Di(e){if(e.cursor!==void 0){if(M!==void 0)return;e.cursor=void 0}let t=e.end.parentNode;if(!t)return;if(t.firstChild===e.start&&t.lastChild===e.end&&t.nodeType===1){if(e.start.nextSibling===e.end)return;t.textContent="",t.appendChild(e.start),t.appendChild(e.end);return}let i=e.start.nextSibling;while(i&&i!==e.end){let r=i.nextSibling;t.removeChild(i),i=r}}function Sn(e,t){let i=document.createDocumentFragment();if(t!==void 0&&t.cursor!==void 0)M?.enter(i,t.cursor);Xe(i);try{return{frag:i,result:Wt(e)}}finally{if(et(),t!==void 0)Jt(t)}}var gr=new Int32Array(0),xr=new Int32Array(0),vr=new Uint32Array(0),yr=!1;function Ql(e,t){let i=t+31>>>5,r=!yr,n,s,l;if(r){if(yr=!0,gr.length<t)gr=new Int32Array(t);if(xr.length<t)xr=new Int32Array(t);if(vr.length<i)vr=new Uint32Array(i);n=gr,s=xr,l=vr,l.fill(0,0,i)}else n=new Int32Array(t),s=new Int32Array(t),l=new Uint32Array(i);try{let d=0;for(let f=0;f<t;f++){let h=e[f];if(h<0)continue;let m=0,g=d;while(m<g){let x=m+g>>>1;if(e[n[x]]<h)m=x+1;else g=x}if(s[f]=m>0?n[m-1]:-1,n[m]=f,m===d)d++}let c=d>0?n[d-1]:-1;while(c>=0)l[c>>>5]|=1<<(c&31),c=s[c];return l}finally{if(r)yr=!1}}function X(e,t,i){let r=Tn("Show");if(K!==void 0&&!hr(e))K("W107","Show");let n=i===void 0?void 0:t,s=i??t,l=typeof s==="function"?s:s.then,d=typeof s==="function"?void 0:s.else,c=(m)=>n?!!n(m):!!m,f,h=o(()=>{let m=e();return f=m,c(m)});Te(()=>{let m=h.value;if(Di(r),!m){if(d)r.end.parentNode?.insertBefore(Sn(d,r).frag,r.end);else Jt(r);return}let g={last:f,retired:!1};F(()=>{g.retired=!0});let x=o(()=>{if(g.retired)return g.last;let y=e();if(c(y))g.last=y;return g.last});r.end.parentNode?.insertBefore(Sn(()=>l(x),r).frag,r.end)})}var wr=new WeakMap,Xl=0;function kr(e,t,i){if(i)return i(e,t);if(typeof e==="object"&&e!==null){if(!wr.has(e))wr.set(e,Xl++);return`_o:${wr.get(e)}`}return`${typeof e}:${e}`}function Ce(e,t,i){let r=Tn("Each"),n=[],s=new Map,l=0;F(()=>{for(let x of n)st(x)});let d=(x)=>{console.warn(Ut("W001",`Each got the key "${String(x)}" twice, so the duplicate is rendered unkeyed. Return a unique id from the key function, or remove duplicates.`))},c=(x)=>{let y=x.first;if(y===null)return;let P=y.parentNode;if(P===null)return;let k=x.last;if(y===k){P.removeChild(y);return}let S=y;while(S!==null){let C=S===k?null:S.nextSibling;P.removeChild(S),S=C}},f=(x,y,P)=>{let k=x.first;if(k===null)return;let S=x.last;if(k===S){y.insertBefore(k,P);return}let C=k;while(C!==null){let T=C===S?null:C.nextSibling;y.insertBefore(C,P),C=T}},h=(x,y,P,k,S,C)=>{let T={owned:void 0,parent:C,context:void 0,key:k,item:x,raw:y,first:null,last:null,seenAt:l},B=S.lastChild;Kt(T,()=>Wt(()=>t(x,P)));let H=B===null?S.firstChild:B.nextSibling;return T.first=H,T.last=H===null?null:S.lastChild,T},m=(x,y,P,k,S,C)=>{let T={owned:void 0,parent:S,context:void 0,key:k,item:x,raw:y,first:null,last:null,seenAt:l},B=document.createDocumentFragment(),H=C?r.cursor:void 0;if(H!==void 0)M?.enter(B,H);Xe(B);try{Kt(T,()=>Wt(()=>t(x,P)))}finally{et()}let se=H!==void 0?H.first:null,me=B.firstChild;if(T.first=se??me,me!==null)T.last=B.lastChild;else if(se!==null)T.last=H!==void 0&&H.next!==null?H.next.previousSibling:r.end.previousSibling;let be=me!==null&&me===B.lastChild?me:me!==null?B:null;return{node:T,pending:be}};if(K!==void 0&&!hr(()=>(typeof e==="function"?e():e).length))K("W107","Each");Te(()=>{let x=typeof e==="function"&&!Array.isArray(e)?e():e;wn(x),Wt(()=>g(x))});function g(x){let y=++l,P=ui(),k=vt(x),S=k!==x,C=k.length,T=n.length,B=(w,E,I)=>i?i(E,I):kr(w,I,void 0),H=(w,E)=>S&&(i!==void 0||ke(w))?x[E]:w,se=(w,E,I)=>{if(S&&ke(E)){let z=x[I];return kr(z,I,i)===w.key&&(!i||w.item===z)}if(i)return w.raw===E&&kr(w.item,I,i)===w.key;if(typeof E==="object"&&E!==null)return w.raw===E;return`${typeof E}:${String(E)}`===w.key},me=(w,E,I)=>{let z=Array(E),re=document.createDocumentFragment();Xe(re);try{for(let Ee=0;Ee<E;Ee++){let Le=w+Ee,mt=vt(k[Le]),er=S?x[Le]:mt,Vt=B(S&&ke(mt)?er:mt,er,Le),on=s.get(Vt);if(on!==void 0&&on.seenAt===y)d(Vt),Vt=Symbol();let an=h(er,mt,Le,Vt,re,P);if(z[Ee]=an,typeof Vt!=="symbol")s.set(Vt,an)}}finally{et()}let Q=r.end.parentNode;if(Q!==null)Q.insertBefore(re,I);return z};if(C===0){if(Jt(r),T>0){for(let w=0;w<T;w++)st(n[w]);Di(r),n=[],s.clear()}return}if(T===0){if(r.cursor!==void 0){let w=Array(C),E=Array(C);for(let z=0;z<C;z++){let re=vt(k[z]),Q=S?x[z]:re,Ee=B(S&&ke(re)?Q:re,Q,z),Le=s.get(Ee);if(Le!==void 0&&Le.seenAt===y)d(Ee),Ee=Symbol();let mt=m(Q,re,z,Ee,P,!0);if(w[z]=mt.node,E[z]=mt.pending,typeof Ee!=="symbol")s.set(Ee,mt.node)}Jt(r);let I=r.end.parentNode;if(I!==null){let z=r.end;for(let re=0;re<C;re++){let Q=E[re];if(Q!==null)I.insertBefore(Q,z)}}n=w}else Jt(r),n=me(0,C,r.end);return}Jt(r);let be=r.end.parentNode,U=0,O=0,G=T-1,ce=C-1;while(U<=G&&O<=ce){let w=n[U],E=vt(k[O]);if(se(w,E,O)){w.seenAt=y,U++,O++;continue}let I=n[G],z=vt(k[ce]);if(se(I,z,ce)){I.seenAt=y,G--,ce--;continue}if(U<G&&O<ce&&be!==null&&w.first!==null&&w.last!==null&&I.first!==null&&I.last!==null&&se(w,z,ce)&&se(I,E,O)){if(w.last.nextSibling===I.first)f(I,be,w.first);else{let Q=I.last.nextSibling;f(I,be,w.first),f(w,be,Q)}n[U]=I,n[G]=w,w.seenAt=y,I.seenAt=y,U++,O++,G--,ce--;continue}break}if(U>G&&O>ce)return;if(O>ce){for(let w=U;w<=G;w++){let E=n[w];if(st(E),c(E),s.get(E.key)===E)s.delete(E.key)}n.splice(U,G-U+1);return}if(U>G){let w=U<T?n[U].first??r.end:r.end;n.splice(U,0,...me(O,ce-O+1,w));return}let q=G-U+1,Z=ce-O+1,ge=Array(Z),Re=Array(Z),Mt=new Int32Array(Z),ni=0,jt=new Map;for(let w=0;w<q;w++)jt.set(n[U+w],w);for(let w=0;w<Z;w++){let E=O+w,I=vt(k[E]),z=H(I,E),re=B(S&&ke(I)?z:I,z,E),Q=s.get(re);if(Q!==void 0&&Q.seenAt===y){d(re);let Le=m(S?x[E]:I,I,E,Symbol(),P,!1);ge[w]=Le.node,Re[w]=Le.pending,Mt[w]=-1;continue}let Ee=Q!==void 0?jt.get(Q):void 0;if(Q!==void 0&&Ee!==void 0&&(!i||Q.raw===I))Q.seenAt=y,ge[w]=Q,Re[w]=null,Mt[w]=Ee,ni++;else{let Le=m(S?x[E]:I,I,E,re,P,!1);ge[w]=Le.node,Re[w]=Le.pending,Mt[w]=-1,s.set(re,Le.node)}}if(ni===0&&U===0&&G===T-1){for(let w=0;w<T;w++)st(n[w]);if(Di(r),s.clear(),be!==null){let w=document.createDocumentFragment();for(let E=0;E<Z;E++){let I=Re[E];if(I!==null)w.appendChild(I)}be.insertBefore(w,r.end)}for(let w=0;w<Z;w++){let E=ge[w];if(typeof E.key!=="symbol")s.set(E.key,E)}n=ge;return}for(let w=0;w<q;w++){let E=n[U+w];if(E.seenAt===y)continue;if(st(E),c(E),s.get(E.key)===E)s.delete(E.key)}for(let w=0;w<Z;w++){let E=ge[w];if(Re[w]!==null&&typeof E.key!=="symbol")s.set(E.key,E)}if(be!==null){let w=G+1<T?n[G+1].first??r.end:r.end;if(ni===0){let E=document.createDocumentFragment();for(let I=0;I<Z;I++){let z=Re[I];if(z!==null)E.appendChild(z)}be.insertBefore(E,w)}else{let E=Ql(Mt,Z),I=w;for(let z=Z-1;z>=0;z--){let re=ge[z],Q=Re[z];if(Q!==null)be.insertBefore(Q,I);else if((E[z>>>5]&1<<(z&31))===0)f(re,be,I);if(re.first!==null)I=re.first}}}let Pi=Array(C);for(let w=0;w<U;w++)Pi[w]=n[w];for(let w=0;w<Z;w++)Pi[U+w]=ge[w];for(let w=G+1;w<T;w++)Pi[ce+1+(w-(G+1))]=n[w];n=Pi}}var ed=new Set(["click","dblclick","input","change","keydown","keyup","keypress","mousedown","mouseup","mouseover","mouseout","mousemove","touchstart","touchend","touchmove","focusin","focusout","submit"]),Pn=Symbol("fia.click"),Sr=Symbol("fia.handlers"),Cn=new Set;function td(e){let t=e.type,i=t==="click",r=e.composedPath(),n=!1;try{for(let s=0;s<r.length;s++){let l=r[s];if(!(l instanceof Element))continue;let d=l,c=i?d[Pn]:d[Sr]?.[t];if(!c)continue;if(Object.defineProperty(e,"currentTarget",{configurable:!0,value:l}),n=!0,c(e),e.cancelBubble)break}}finally{if(n)delete e.currentTarget}}function Hi(e,t,i){if(Ve)return;if(ed.has(t)){if(!Cn.has(t))document.addEventListener(t,td,{capture:!1,passive:!1}),Cn.add(t);let r=e;if(t==="click")r[Pn]=i;else{let n=r[Sr];if(!n)n={},r[Sr]=n;n[t]=i}}else e.addEventListener(t,i)}function id(e,t){if(Ve)return;let i=ui(),r=!1;if(i)F(()=>r=!0);let n=()=>{if(r)return;r=!0;let s=()=>{for(let l of t){let d=l();if(typeof d==="function")F(d)}};if(i)Kt(i,()=>lt(s));else lt(s)};queueMicrotask(()=>{if(r)return;if(e.isConnected)n();else requestAnimationFrame(n)})}var yt=void 0,rd=(e)=>{if(yt===null)yt=[e];else if(yt!==void 0)yt.push(e)};function Oe(e,t,i=e){let r=yt;yt=null,Xe(i);let n;try{t(e,rd),n=yt}finally{yt=r,et()}if(n!==null)id(e,n)}function xe(e){return(t,i)=>{let r=M!==void 0?M.claim(e,ve):null,n=r??document.createElement(e),s,l;if(t===void 0);else if(Pe(t))l=t;else if(le(t)){if(s=t,i!==void 0)l=i}if(s)ae(n,s);if(l)Oe(n,l);if(r===null)J().appendChild(n);else M?.close(n);return n}}function ee(e){return(t,i,r)=>{let n=M!==void 0?M.claim(e,ve):null,s=n??document.createElement(e),l,d,c;if(t===void 0);else if(ut(t)){if(l=t,i===void 0);else if(Pe(i))c=i;else if(le(i)){if(d=i,r!==void 0)c=r}}else if(Pe(t))c=t;else if(le(t)){if(d=t,i!==void 0&&Pe(i))c=i}if(l!==void 0)Ue(s,l);if(d)ae(s,d);if(c)Oe(s,c);if(n===null)J().appendChild(s);else M?.close(s);return s}}function zi(e){return(t,i,r)=>{let n=M!==void 0?M.claim(e,ve):null,s=n??document.createElement(e),l,d,c,f;if(t===void 0);else if(ut(t)){l=t;let h=r;if(typeof i==="function")h=i;else if(le(i))c=i;if(h!==void 0)if(Mn(h)){if(K!==void 0)K("W105");f=h}else d=h}else if(Pe(t))f=t;else if(le(t)){if(c=t,i!==void 0&&Pe(i))f=i}if(l!==void 0)Ue(s,l);if(c)ae(s,c);if(d)Hi(s,"click",d);if(f)Oe(s,f);if(n===null)J().appendChild(s);else M?.close(s);return s}}function hi(e){return(t)=>{let i=M!==void 0?M.claim(e,ve):null,r=i??document.createElement(e);if(t)ae(r,t);if(i===null)J().appendChild(r);else M?.close(r);return r}}function En(){return(e,t,i)=>{let r=M!==void 0?M.claim("img",ve):null,n=r??document.createElement("img"),s,l,d;if(e===void 0);else if(typeof e==="string"){if(s=e,t===void 0);else if(typeof t==="string"){if(l=t,i!==void 0)d=i}else if(le(t))d=t}else if(le(e))d=e;if(s!==void 0){if(r!==null)M?.attr(n,"src");n.src=s}if(l!==void 0){if(r!==null)M?.attr(n,"alt");n.alt=l}if(d)ae(n,d);if(r===null)J().appendChild(n);else M?.close(n);return n}}function Ln(){let e=xe("select");return(t,i)=>{if(t===void 0||!le(t))return e(t,i);let{value:r,...n}=t;if(r===null||r===void 0)return e(t,i);return e(n,(s,l)=>{let d=M!==void 0&&M.keep(s,"value");if(i!==void 0)i(s,l);od(s,r,d)})}}function od(e,t,i){let r="",n,s=()=>{if(n!==void 0&&e.contains(n))r=n.value;if(e.value=r,Ve)for(let c of Array.from(e.options))c.toggleAttribute("selected",c.selected)},l=(c)=>{r=i?e.value:String(c??""),i=!1,n=void 0,s()};if(A(t))Te(()=>l(t.value));else l(t);if(e.multiple)return;e.addEventListener("change",()=>{r=e.value,n=e.options[e.selectedIndex]});let d=e.ownerDocument.defaultView?.MutationObserver;if(d!==void 0)new d(s).observe(e,{childList:!0,subtree:!0,characterData:!0,attributeFilter:["value"]})}function An(){return(e,t,i)=>{let r=M!==void 0?M.claim("a",ve):null,n=r??document.createElement("a"),s,l,d,c;if(e===void 0);else if(typeof e==="string"){if(s=e,t===void 0);else if(ut(t)){if(l=t,i!==void 0)d=i}else if(le(t))d=t}else if(Pe(e))c=e;else if(le(e)){if(d=e,t!==void 0&&Pe(t))c=t}if(s!==void 0){if(r!==null)M?.attr(n,"href");n.href=s}if(l!==void 0)Ue(n,l);if(d)ae(n,d);if(c)Oe(n,c);if(r===null)J().appendChild(n);else M?.close(n);return n}}var ye=new WeakMap,Zt=[],It=new WeakMap;function mi(e,t){return{next:e===null||t===null?null:e,last:t,first:null,dead:!1}}function Tr(){return pi()?ye.get(J()):void 0}function bi(e,t){e.next=t===e.last?null:t.nextSibling}var On=(e)=>e.nodeType===3&&e.data.trim()==="",Cr=(e,t)=>e.nodeType===8&&e.data===t;function Wn(e){let t=e.next;while(t!==null)if(Cr(t,"Portal")){let i=0;for(;;){let r=t;if(Cr(r,"Portal"))i++;else if(Cr(r,"/Portal"))i--;if(bi(e,r),r.parentNode?.removeChild(r),t=e.next,i===0||t===null)break}}else if(On(t))bi(e,t),t.parentNode?.removeChild(t),t=e.next;else break;return t}function $n(e){let t=e.next,i=null,r=0;while(t!==null){let n=t===e.last?null:t.nextSibling;if(t.nodeType===8){let s=t.data;if(s==="Portal")r++;else if(s==="/Portal"&&r>0)r--;else if(r===0&&i===null)i=t}else if(t.nodeType===1&&t.localName==="script"){t=n;continue}else if(r===0&&i===null&&!On(t))i=t;t.parentNode?.removeChild(t),t=n}return e.next=null,i}function Pr(e,t){if(K!==void 0)K("W108",t);$n(e),e.dead=!0}function In(e,t){if(e.dead||e.next===null)return;if($n(e)!==null&&K!==void 0)K("W108",t)}var Bn={claim(e,t){let i=Tr();if(i===void 0||i.dead)return null;let r=Wn(i);if(r!==null&&r.nodeType===1&&r.localName===e&&r.namespaceURI===t){if(bi(i,r),i.first===null)i.first=r;if(e==="template"){let s=r.content,l=mi(s.firstChild,s.lastChild);ye.set(r,l),ye.set(s,l)}else ye.set(r,e==="textarea"?mi(null,null):mi(r.firstChild,r.lastChild));let n=r;if(t===ve&&n.attributes.length>0){let s=new Map;for(let l of Array.from(n.attributes))s.set(l.name,l.value);It.set(n,s)}return n}return Pr(i,r),null},close(e){let t=ye.get(e);if(t===void 0)return;if(ye.delete(e),e.localName==="template")ye.delete(e.content);let i=It.get(e);if(i!==void 0){It.delete(e);for(let[r,n]of i)if(e.getAttribute(r)===(n??""))e.removeAttribute(r)}if(t.next!==null&&t.next.parentNode!==e)t.next=null;In(t,e)},attr(e,t){let i=It.get(e);if(i===void 0||typeof i.get(t)!=="string")return;if(t==="style")e.setAttribute(t,""),i.set(t,null);else i.delete(t)},text(e,t){let i=ye.get(e);if(i===void 0||i.dead)return!1;if(e.localName==="textarea")return e.textContent===t;if(t==="")return!0;let r=i.next;if(r!==null&&r.nodeType===3&&r.data===t)return bi(i,r),!0;return Pr(i,e),!1},keep(e,t){if(!ye.has(e))return!1;if(e.localName==="select"){let{options:r,selectedIndex:n}=e,s=r[n];if(s===void 0||s.hasAttribute("selected")||e.querySelector("option[selected]")===null)return!1;return Zt.push([e,"input"],[e,"change"]),!0}let i=e;if(t==="value"?"defaultValue"in i&&i.value!==i.defaultValue:i.checked!==i.defaultChecked)return Zt.push([e,t==="value"?"input":"change"]),!0;return!1},region(e){let t=Tr();if(t===void 0||t.dead)return null;let i=Wn(t);if(i!==null&&i.nodeType===8&&i.data===e&&i!==t.last){let r=`/${e}`,n=0,s=i.nextSibling;while(s!==null){if(s.nodeType===8){let l=s.data;if(l===e)n++;else if(l===r&&n--===0)break}if(s===t.last){s=null;break}s=s.nextSibling}if(s!==null){let l=s;if(bi(t,l),t.first===null)t.first=i;let d=i.nextSibling===l?null:i.nextSibling;return{start:i,end:l,cursor:mi(d,d===null?null:l.previousSibling)}}}return Pr(t,i),null},enter(e,t){t.first=null,ye.set(e,t)},share(e,t){let i=t===void 0?Tr():ye.get(t);if(i!==void 0)ye.set(e,i)},leave(e,t){In(e,t)}};function Mr(e,t){let i=ye,r=Zt,n=It;ye=new WeakMap,Zt=[],It=new WeakMap,ye.set(e,mi(e.firstChild,e.lastChild));let s=br(Bn),l=Zt,d;try{d=t(),Bn.close(e)}finally{br(s),ye=i,Zt=r,It=n}for(let[c,f]of l)c.dispatchEvent(new Event(f,{bubbles:!0}));return d}var ad="data-fia-head",Dn="data-fia-hydrate",Hn,zn,Rn=[],Er;function Nn(e){switch(e.localName){case"title":case"base":return e.localName;case"meta":{if(e.hasAttribute("charset"))return"meta charset";let t=e.getAttribute("media"),i=t!==null?` media=${t.toLowerCase()}`:"";for(let r of["name","property","http-equiv","itemprop"]){let n=e.getAttribute(r);if(n!==null)return`meta ${r}=${n.toLowerCase()}${i}`}return}case"link":{let t=e.getAttribute("rel");if(t===null)return;let i=t.toLowerCase();if(i==="canonical")return"link canonical";return`link ${i} ${e.getAttribute("href")??""} ${e.getAttribute("sizes")??""}`}default:return}}function nd(e,t){if(e===void 0)return{props:void 0,children:void 0};if(Pe(e))return{props:void 0,children:e};if(le(e))return{props:e,children:t};return{props:void 0,children:void 0}}function sd(e,t){Hn?.();let i=document.documentElement;return Hn=xt((r)=>{if(e)ae(i,e);if(t)Oe(i,t);return r}),i}function ld(e,t){Er?.();let i=document.body,r=()=>xt((n)=>{if(e)ae(i,e);if(t)Oe(i,t);return n});if(i.hasAttribute(Dn))i.removeAttribute(Dn),Er=Mr(i,r);else i.replaceChildren(),Er=r();return i}function dd(e,t){zn?.();for(let l of Rn)l.parentNode?.removeChild(l);let i=document.head;for(let l of Array.from(i.querySelectorAll(`[${ad}]`)))l.remove();let r=new Set(Array.from(i.childNodes));zn=xt((l)=>{if(e)ae(i,e);if(t)Oe(i,t);return l});let n=Array.from(i.childNodes).filter((l)=>!r.has(l)),s=new Set;for(let l of n){if(!(l instanceof Element))continue;let d=Nn(l);if(d!==void 0)s.add(d)}if(s.size>0)for(let l of r){if(!(l instanceof Element))continue;let d=Nn(l);if(d!==void 0&&s.has(d))l.remove()}return Rn=n,i}function ud(e){if(!pi())return!0;return e!=="html"&&J()===document.documentElement}function Lr(e,t){let i=xe(e);return(r,n)=>{if(!ud(e))return i(r,n);let{props:s,children:l}=nd(r,n);return t(s,l)}}function Fn(){return Lr("html",sd)}function Gn(){return Lr("body",ld)}function qn(){return Lr("head",dd)}function jn(e){let t="";for(let i in e){let r=e[i];if(typeof r!=="object"||r===null)continue;let n="",s="";for(let l in r){let d=r[l];if(d===null||d===void 0)continue;if(typeof d==="object"&&!Ar(d))s+=jn({[l]:d});else n+=`${Wr(l)}:${Ri(l,d)};`}t+=`${i}{${n}${s}}`}return t}function cd(e){return JSON.stringify(e).replace(/</g,"\\u003c")}function fd(e){for(let t in e){let i=e[t];if(i!==null&&typeof i==="object"&&!Array.isArray(i)&&!A(i))return!0}return!1}function Vn(e,t){let i=M!==void 0?M.claim(e,ve):null,r=i??document.createElement(e);if(t(r,i!==null),i===null)J().appendChild(r);else M?.close(r);return r}function Un(){return(e,t)=>Vn("style",(i)=>{if(e===void 0)return;if(ut(e)){if(Ue(i,e),t)ae(i,t)}else if(typeof e==="object"&&e!==null&&!Array.isArray(e))if(fd(e)){if(Ue(i,jn(e)),t)ae(i,t)}else ae(i,e)})}function _n(){return(e,t)=>Vn("script",(i)=>{if(ut(e)){if(Ue(i,e),t&&le(t))ae(i,t)}else if(le(e)){if(ae(i,e),t!==void 0)Ue(i,cd(t))}})}function ut(e){return typeof e==="string"||typeof e==="number"||A(e)}function Mn(e){return typeof e==="function"&&!A(e)&&e.length>=2}var pd={className:"class",htmlFor:"for",httpEquiv:"http-equiv",acceptCharset:"accept-charset",accessKey:"accesskey",autoCapitalize:"autocapitalize",autoComplete:"autocomplete",autoFocus:"autofocus",autoPlay:"autoplay",colSpan:"colspan",contentEditable:"contenteditable",crossOrigin:"crossorigin",dateTime:"datetime",defaultChecked:"checked",defaultValue:"value",encType:"enctype",enterKeyHint:"enterkeyhint",fetchPriority:"fetchpriority",formAction:"formaction",formEnctype:"formenctype",formMethod:"formmethod",formNoValidate:"formnovalidate",formTarget:"formtarget",hrefLang:"hreflang",imageSizes:"imagesizes",imageSrcset:"imagesrcset",inputMode:"inputmode",isMap:"ismap",maxLength:"maxlength",minLength:"minlength",noModule:"nomodule",noValidate:"novalidate",playsInline:"playsinline",readOnly:"readonly",referrerPolicy:"referrerpolicy",rowSpan:"rowspan",srcDoc:"srcdoc",srcLang:"srclang",srcSet:"srcset",tabIndex:"tabindex",useMap:"usemap",itemScope:"itemscope",itemType:"itemtype",itemId:"itemid",itemProp:"itemprop",itemRef:"itemref",popoverTarget:"popovertarget",popoverTargetAction:"popovertargetaction",shadowRootMode:"shadowrootmode",shadowRootDelegatesFocus:"shadowrootdelegatesfocus",shadowRootClonable:"shadowrootclonable",shadowRootCustomElementRegistry:"shadowrootcustomelementregistry",shadowRootSerializable:"shadowrootserializable",controlsList:"controlslist",disablePictureInPicture:"disablepictureinpicture",disableRemotePlayback:"disableremoteplayback",allowFullscreen:"allowfullscreen",attributionSrc:"attributionsrc",elementTiming:"elementtiming"},hd={value:!0,checked:!0,selected:!0,muted:!0,currentTime:!0,volume:!0,indeterminate:!0,defaultValue:!0,defaultChecked:!0,textContent:!0,innerText:!0};function md(e){return hd[e]===!0}function bd(e,t,i){switch(t){case"value":if("value"in e){let r=String(i??"");if(Ve&&"defaultValue"in e)e.defaultValue=r;if(M!==void 0&&M.keep(e,"value"))break;e.value=r}break;case"checked":if("checked"in e){if(Ve)e.defaultChecked=Boolean(i);if(M!==void 0&&M.keep(e,"checked"))break;e.checked=Boolean(i)}break;case"selected":if("selected"in e){if(Ve)e.toggleAttribute("selected",Boolean(i));e.selected=Boolean(i)}break;case"muted":if("muted"in e)e.muted=Boolean(i);break;case"currentTime":if("currentTime"in e)e.currentTime=Number(i??0);break;case"volume":if("volume"in e)e.volume=Number(i??1);break;case"indeterminate":if("indeterminate"in e)e.indeterminate=Boolean(i);break;case"defaultValue":if("defaultValue"in e)e.defaultValue=String(i??"");break;case"defaultChecked":if("defaultChecked"in e)e.defaultChecked=Boolean(i);break;case"textContent":Ni(e,String(i??""));break;case"innerText":{let r=String(i??"");if(M===void 0||!M.text(e,r))e.innerText=r;break}}}var gd=new Set(["draggable","spellcheck"]);function Yn(e){let t=pd[e];if(t!==void 0)return t;if(e.length>4&&e.startsWith("aria")){let i=e.charCodeAt(4);if(i>=65&&i<=90)return"aria-"+e.slice(4).toLowerCase()}return e}function Ir(e,t,i){if(M!==void 0)M.attr(e,t==="className"||t==="classList"?"class":Yn(t));if(t==="class"||t==="className"||t==="classList")Jn(e,i);else if(t==="style")yd(e,i);else if(md(t))bd(e,t,i);else{let r=Yn(t);if(i===null||i===void 0)e.removeAttribute(r);else if(typeof i==="boolean")if(gd.has(r)||r.startsWith("aria-"))e.setAttribute(r,String(i));else if(i)e.setAttribute(r,"");else e.removeAttribute(r);else e.setAttribute(r,String(i))}}function ae(e,t){for(let i in t){let r=t[i];if(r===null||r===void 0)continue;if(typeof r!=="function")Ir(e,i,r);else if(i.length>2&&i.charCodeAt(0)===111&&i.charCodeAt(1)===110){let n=i.slice(2).toLowerCase();Hi(e,n,r)}else if(A(r))if(i==="textContent")Te(()=>Ni(e,String(r.value??"")));else if(i==="class"||i==="className")xd(e,r);else Te(()=>Ir(e,i,r.value));else Ir(e,i,r)}}function xd(e,t){let i="",r=!0;Te(()=>{let n=t.value;if(r&&M!==void 0)r=!1,M.attr(e,"class"),i=e.className;if(n===null||n===void 0||n===!1){if(i!==""||e.hasAttribute("class"))i="",e.removeAttribute("class");return}if(typeof n==="object"){Jn(e,n),i=e.className;return}let s=n?String(n):"";if(s!==i)if(i=s,s==="")e.removeAttribute("class");else e.className=s})}function Jn(e,t){if(t===null||t===void 0||t===!1)e.removeAttribute("class");else if(typeof t==="string"){if(t!==""||e.hasAttribute("class"))e.className=t}else if(Array.isArray(t))e.className=t.filter(Boolean).join(" ");else if(typeof t==="object"&&t!==null){let i=!1;for(let n in t)if(A(t[n])){i=!0;break}let r=()=>{let n=[];for(let s in t){let l=t[s];if(A(l)?l.value:l)n.push(s)}e.className=n.join(" ")};if(i)Te(r);else r()}}function Ar(e){return typeof e==="object"&&e!==null&&"type"in e&&typeof e.type==="string"}function Br(e){switch(e.type){case"rgb":return e.a!==void 0?`rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})`:`rgb(${e.r}, ${e.g}, ${e.b})`;case"hsl":return e.a!==void 0?`hsla(${e.h}, ${e.s}%, ${e.l}%, ${e.a})`:`hsl(${e.h}, ${e.s}%, ${e.l}%)`;case"hwb":return e.a!==void 0?`hwb(${e.h} ${e.w}% ${e.b}% / ${e.a})`:`hwb(${e.h} ${e.w}% ${e.b}%)`;case"oklch":return e.a!==void 0?`oklch(${e.l}% ${e.c} ${e.h} / ${e.a})`:`oklch(${e.l}% ${e.c} ${e.h})`;case"lab":return e.alpha!==void 0?`lab(${e.l}% ${e.a} ${e.b} / ${e.alpha})`:`lab(${e.l}% ${e.a} ${e.b})`;case"lch":return e.alpha!==void 0?`lch(${e.l}% ${e.c} ${e.h} / ${e.alpha})`:`lch(${e.l}% ${e.c} ${e.h})`;case"oklab":return e.alpha!==void 0?`oklab(${e.l}% ${e.a} ${e.b} / ${e.alpha})`:`oklab(${e.l}% ${e.a} ${e.b})`;case"hex":return e.value;case"color":{let t=e.components.join(" ");return e.alpha!==void 0?`color(${e.space} ${t} / ${e.alpha})`:`color(${e.space} ${t})`}case"color-mix":{let t=typeof e.color1==="object"?Br(e.color1):e.color1,i=typeof e.color2==="object"?Br(e.color2):e.color2,r=e.percentage1!==void 0?`${e.percentage1}%`:"",n=e.percentage2!==void 0?`${e.percentage2}%`:"";return`color-mix(${e.method}, ${t} ${r}, ${i} ${n})`}}}var vd=new Set(["animationIterationCount","aspectRatio","borderImageOutset","borderImageSlice","borderImageWidth","columnCount","flex","flexGrow","flexShrink","fontSizeAdjust","fontWeight","gridArea","gridColumn","gridColumnEnd","gridColumnStart","gridRow","gridRowEnd","gridRowStart","lineClamp","lineHeight","opacity","order","orphans","scale","tabSize","webkitLineClamp","widows","zIndex","zoom","fillOpacity","floodOpacity","stopOpacity","strokeDasharray","strokeDashoffset","strokeMiterlimit","strokeOpacity"]);function Wr(e){if(e.startsWith("--"))return e;let t=e.replace(/([A-Z])/g,"-$1").toLowerCase();return/^(webkit|moz|ms|o)[A-Z]/.test(e)?`-${t}`:t}function Ri(e,t){if(t===null||t===void 0)return"";if(typeof t==="number")return vd.has(e)||e.startsWith("--")?String(t):`${t}px`;if(Ar(t))return Br(t);return String(t)}function Kn(e,t,i){if(t.startsWith("--")){e.setProperty(t,i);return}if(/^(webkit|moz|ms|o)[A-Z]/.test(t)){e.setProperty(Wr(t),i);return}try{e[t]=i}catch{e.setProperty(t,i)}}function yd(e,t){if(typeof t==="string")e.setAttribute("style",t);else if(typeof t==="object"&&t!==null){let i=!1;for(let r in t)if(A(t[r])){i=!0;break}if(i)Te(()=>{for(let r in t){let n=t[r],s=A(n)?n.value:n;Kn(e.style,r,Ri(r,s))}});else for(let r in t){let n=t[r];Kn(e.style,r,Ri(r,n))}}}function Ni(e,t){if(M!==void 0&&M.text(e,t))return;let i=e.firstChild;if(i!==null&&i===e.lastChild&&i.nodeType===3)i.nodeValue=t;else e.textContent=t}function Ue(e,t){if(A(t))Te(()=>Ni(e,String(t.value)));else Ni(e,String(t))}function le(e){return typeof e==="object"&&e!==null&&!A(e)&&!Array.isArray(e)}function Pe(e){return typeof e==="function"&&!A(e)}var V=An(),Zn=En(),L=zi("button"),Qn=zi("summary"),Xn=zi("option");var Qt=ee("h1"),Ae=ee("h2"),Xt=ee("h3"),Fi=ee("h4");var b=ee("p"),a=ee("div"),es=ee("article"),ei=ee("section");var Gi=ee("header");var ti=ee("main");var ts=ee("pre");var p=ee("span");var Bt=ee("code");var is=ee("time");var _=ee("label"),wt=ee("legend");var rs=ee("caption"),Ot=ee("td"),$t=ee("th"),N=ee("li");var os=ee("title"),te=hi("input");var as=hi("hr"),ns=hi("meta"),ss=hi("link");var ne=xe("ul"),ii=xe("ol");var qi=xe("table"),ji=xe("tbody"),Vi=xe("thead");var Dt=xe("tr");var We=xe("form"),kt=xe("fieldset"),ls=xe("details"),ds=xe("dialog"),we=xe("nav");var us=Ln();var cs=Gn(),fs=qn(),ps=Fn();var hs=_n(),ms=Un(),bs=ee("textarea");var gs=xe("progress");var Ui="http://www.w3.org/2000/svg",wd="http://www.w3.org/1999/xlink",kd={fillOpacity:"fill-opacity",fillRule:"fill-rule",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",strokeLinecap:"stroke-linecap",strokeLinejoin:"stroke-linejoin",strokeDasharray:"stroke-dasharray",strokeDashoffset:"stroke-dashoffset",strokeMiterlimit:"stroke-miterlimit",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",fontFamily:"font-family",fontSize:"font-size",fontStyle:"font-style",fontWeight:"font-weight",fontVariant:"font-variant",fontStretch:"font-stretch",textAnchor:"text-anchor",dominantBaseline:"dominant-baseline",letterSpacing:"letter-spacing",wordSpacing:"word-spacing",textDecoration:"text-decoration",shapeRendering:"shape-rendering",textRendering:"text-rendering",imageRendering:"image-rendering",pointerEvents:"pointer-events",transformOrigin:"transform-origin",vectorEffect:"vector-effect",markerStart:"marker-start",markerMid:"marker-mid",markerEnd:"marker-end",stopColor:"stop-color",stopOpacity:"stop-opacity",floodColor:"flood-color",floodOpacity:"flood-opacity",lightingColor:"lighting-color"},Sd=kd,Td={begin:"beginEvent",end:"endEvent",repeat:"repeatEvent"};function xs(e,t){for(let[i,r]of Object.entries(t)){if(i.startsWith("on")&&typeof r==="function"){let l=i.slice(2).toLowerCase();e.addEventListener(Td[l]??l,r);continue}let n=Sd[i]??(/^aria[A-Z]/.test(i)?`aria-${i.slice(4).toLowerCase()}`:i),s=(l)=>{if(l===null||l===void 0)e.removeAttribute(n);else e.setAttributeNS(i.startsWith("xlink:")?wd:null,n,String(l))};if(A(r))Te(()=>s(r.value));else s(r)}}function Cd(e,t,i){let r=[],n={appendChild:(s)=>(r.push(s),s)};if(i)M?.share(n,e);Xe(n);try{t()}finally{et()}for(let s of r)e.appendChild(s)}function Or(e){return(t,i)=>{let r=M!==void 0?M.claim(e,Ui):null,n=r??document.createElementNS(Ui,e),s=null,l=null;if(typeof t==="function")l=t;else if(t){if(s=t,typeof i==="function")l=i}if(s)xs(n,s);if(l)Cd(n,l,r!==null);if(r===null)J().appendChild(n);else M?.close(n);return n}}function _i(e){return(t)=>{let i=M!==void 0?M.claim(e,Ui):null,r=i??document.createElementNS(Ui,e);if(t)xs(r,t);if(i===null)J().appendChild(r);else M?.close(r);return r}}var D=Or("svg");var $r=Or("defs");var Dr=_i("rect"),Ne=_i("circle");var j=_i("path");var Hr=Or("linearGradient");var Yi=_i("stop");var Pd=`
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
  --fui-rating: light-dark(#c96a05, #fbbf24);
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

/* Date Field */

/* Safari on a phone makes an empty one flat, and puts its text in the middle */
.fui-date { min-width: 0; text-align: start; }
.fui-date::-webkit-date-and-time-value { min-height: 1.5em; text-align: start; }
.fui-date::-webkit-calendar-picker-indicator { box-sizing: border-box; width: 24px; height: 24px; padding: 3px; border-radius: 4px; cursor: pointer; }
.fui-date::-webkit-calendar-picker-indicator:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: 0; }

/* Rating: a star is an outline until it is filled, which doesn't need an eye for colors */

.fui-rating { display: inline-flex; flex-wrap: wrap; margin: 4px 0 0 -4px; }
.fui-rate { position: relative; box-sizing: border-box; display: grid; place-items: center; width: 2.5rem; height: 2.5rem; border-radius: var(--fui-radius); cursor: pointer; }
.fui-star-shape { display: block; width: 1.75rem; height: 1.75rem; fill: none; }
/* On the star and not around it: its hidden words would have that color too */
.fui-rate > .fui-star-shape { color: var(--fui-edge); }
.fui-rate-on > .fui-star-shape { color: var(--fui-rating); fill: currentColor; }
/* Up to the one under the pointer */
.fui-rate:is(:hover, :has(~ .fui-rate:hover)) > .fui-star-shape { color: var(--fui-rating); }
.fui-rate:has(:focus-visible) { outline: 2px solid var(--fui-primary); outline-offset: -2px; }
.fui-group[aria-invalid="true"] .fui-rate > .fui-star-shape { color: var(--fui-error); }
.fui-rate:has(:disabled) { cursor: not-allowed; }
.fui-rate:has(:disabled) > .fui-star-shape { color: var(--fui-edge); }
.fui-stars { position: relative; display: inline-block; vertical-align: -0.2em; color: var(--fui-rating); line-height: 0; }
.fui-stars-all, .fui-stars-on { display: inline-flex; }
.fui-stars .fui-star-shape { flex: none; width: 1.2em; height: 1.2em; }
.fui-stars-on { position: absolute; inset-block: 0; inset-inline-start: 0; width: var(--filled); overflow: hidden; }
.fui-stars-on > .fui-star-shape { fill: currentColor; }

/* File Field */

.fui-drop { position: relative; box-sizing: border-box; display: flex; flex-wrap: wrap; align-items: center; justify-content: center; gap: 6px 10px; min-height: 84px; margin-top: 6px; padding: 16px; border: 2px dashed var(--fui-edge); border-radius: var(--fui-radius); background: var(--fui-bg); color: var(--fui-text); font-size: 0.94rem; line-height: 1.4; text-align: center; }
.fui-drop > .fui-icon { flex: none; color: var(--fui-primary); }
.fui-drop:hover { border-color: var(--fui-primary); background: var(--fui-primary-soft); }
.fui-drop:has(:focus-visible) { outline: 2px solid var(--fui-primary); outline-offset: 2px; }
.fui-drop:has([aria-invalid="true"]) { border-color: var(--fui-error); }
.fui-drop:has(:disabled) { border-color: var(--fui-border); background: var(--fui-bg-mute); color: var(--fui-edge); }
.fui-drop:has(:disabled) > .fui-icon { color: inherit; }
.fui-drop-field { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
.fui-drop-field:disabled { cursor: not-allowed; }
.fui-field .fui-files { margin: 8px 0 0; padding: 0; list-style: ""; }
.fui-files[hidden] { display: none; }
.fui-file { display: flex; align-items: center; gap: 12px; min-height: 40px; padding: 4px 4px 4px 12px; font-size: 0.94rem; line-height: 1.4; }
.fui-file + .fui-file { border-top: 1px solid var(--fui-border); }
.fui-file-name { flex: 1; min-width: 0; overflow-wrap: anywhere; }
.fui-file-size { flex: none; color: var(--fui-text-2); font-size: 0.88rem; font-variant-numeric: tabular-nums; }
.fui-file .fui-close { width: 32px; height: 32px; margin: 0; }
.fui-file .fui-close:hover { background: var(--fui-bg-mute); }
.fui-file .fui-close:disabled { color: var(--fui-edge); cursor: not-allowed; }

/* Popover */

.fui-popover { padding: 16px; border: 1px solid var(--fui-border); border-radius: 12px; background: var(--fui-bg); color: var(--fui-text); box-shadow: 0 8px 28px rgb(0 0 0 / 0.18); line-height: 1.55; }
.fui-popover:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: -2px; }
/* Not on the box: float() sets how wide that may be */
.fui-popover-body { display: flex; flex-direction: column; align-items: flex-start; gap: 12px; min-width: 168px; max-width: 320px; }
.fui-popover-body > :where(p) { margin: 0; }

/* Timeline */

.fui-timeline { box-sizing: border-box; width: 100%; margin: 0; padding: 0; list-style: ""; color: var(--fui-text); line-height: 1.45; }
.fui-event { position: relative; display: flex; gap: 14px; padding-bottom: 24px; }
.fui-event:last-child { padding-bottom: 0; }
/* The line to the next one */
.fui-event:not(:last-child)::before { content: ""; position: absolute; inset-block: 0; inset-inline-start: calc(1rem - 1px); width: 2px; background: var(--fui-border); }
.fui-event-dot { position: relative; flex: none; box-sizing: border-box; display: grid; place-items: center; width: 2rem; height: 1.45rem; }
.fui-event-dot:not(.fui-event-icon)::before { content: ""; box-sizing: border-box; width: 14px; height: 14px; border: 3px solid var(--c); border-radius: 50%; background: var(--fui-bg); box-shadow: 0 0 0 4px var(--fui-bg); }
.fui-event-icon { height: 2rem; border-radius: 50%; background: var(--c-soft); color: var(--c-strong); box-shadow: 0 0 0 4px var(--fui-bg); }
.fui-event-icon > svg { width: 1.1rem; height: 1.1rem; }
.fui-event-body { display: grid; gap: 2px; min-width: 0; overflow-wrap: anywhere; }
.fui-event-icon + .fui-event-body { padding-top: 0.27rem; }
.fui-event-label { font-weight: 600; }
.fui-event-text { color: var(--fui-text-2); font-size: 0.9rem; }
.fui-event-more { margin-top: 8px; }

/* Tree View */

.fui-tree { box-sizing: border-box; width: 100%; margin: 0; padding: 0; list-style: none; color: var(--fui-text); line-height: 1.4; }
.fui-tree-item { --level: 0; box-sizing: border-box; display: flex; align-items: center; gap: 6px; min-height: 36px; padding: 5px 12px; padding-inline-start: calc(8px + var(--level) * 1.25rem); border-radius: var(--fui-radius); font-size: 0.94rem; cursor: pointer; }
.fui-tree-item[hidden] { display: none; }
.fui-tree-item:hover { background: var(--fui-bg-mute); }
.fui-tree-item[aria-selected="true"] { background: var(--fui-primary-soft); color: var(--fui-primary-strong); font-weight: 700; }
.fui-tree-item:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: -2px; }
.fui-tree-arrow { flex: none; display: grid; place-items: center; width: 20px; height: 20px; transition: transform 0.15s; }
.fui-tree-arrow > .fui-icon { width: 18px; height: 18px; }
.fui-tree-item:dir(rtl) > .fui-tree-arrow { transform: rotate(180deg); }
.fui-tree-item[aria-expanded="true"] > .fui-tree-arrow { transform: rotate(90deg); }
.fui-tree-icon { flex: none; display: grid; place-items: center; }
.fui-tree-label { min-width: 0; overflow-wrap: anywhere; }

/* Bottom Navigation */

.fui-bottom { box-sizing: border-box; width: 100%; padding-bottom: env(safe-area-inset-bottom); border-top: 1px solid var(--fui-border); background: var(--fui-bg); color: var(--fui-text); }
.fui-bottom-sticky { position: sticky; bottom: 0; z-index: 100; }
/* What the focus goes to isn't under it, and a Snackbar is above it */
:where(html:has(.fui-bottom-sticky)) { scroll-padding-bottom: 6rem; }
html:has(.fui-bottom-sticky) .fui-snackbar { bottom: calc(5.5rem + env(safe-area-inset-bottom)); }
.fui-bottom .fui-bottom-links { display: flex; justify-content: center; margin: 0; padding: 0 4px; list-style: none; }
.fui-bottom-links > li { flex: 1 1 0; min-width: 0; max-width: 10rem; }
.fui-bottom-link { box-sizing: border-box; display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 60px; padding: 7px 2px; border-radius: var(--fui-radius); color: var(--fui-text-2); font-size: 0.8rem; font-weight: 600; line-height: 1.35; text-align: center; text-decoration: none; }
.fui-bottom-icon { display: grid; place-items: center; width: 56px; max-width: 100%; height: 28px; border-radius: 14px; }
.fui-bottom-label { max-width: 100%; overflow-wrap: anywhere; }
.fui-bottom-link:hover { color: var(--fui-text); }
.fui-bottom-link:hover .fui-bottom-icon { background: var(--fui-bg-mute); }
.fui-bottom-link[aria-current] { color: var(--fui-primary-strong); font-weight: 700; }
.fui-bottom-link[aria-current] .fui-bottom-icon { background: var(--fui-primary); color: var(--fui-on); }
.fui-bottom-link:focus-visible { outline: 2px solid var(--fui-primary); outline-offset: -2px; }

@media (prefers-reduced-motion: reduce) {
  .fui-button, .fui-input, .fui-check, .fui-radio, .fui-switch-track, .fui-switch-track::before, .fui-accordion-title::after, .fui-tree-arrow { transition: none; }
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
  .fui-step + .fui-step::before, .fui-event:not(:last-child)::before { background: CanvasText; }
  .fui-rate > .fui-star-shape { color: CanvasText; }
  .fui-rate:has(:disabled) > .fui-star-shape { color: GrayText; }
  .fui-rate:has(:focus-visible), .fui-drop:has(:focus-visible) { outline-color: Highlight; }
  .fui-drop:has([aria-invalid="true"]) { border-style: solid; border-width: 3px; }
  .fui-drop:has(:disabled), .fui-file .fui-close:disabled { border-color: GrayText; color: GrayText; }
  .fui-event-icon { border: 1px solid CanvasText; }
  .fui-tree-item[aria-selected="true"] { outline: 1px solid Highlight; outline-offset: -1px; }
  .fui-tree-item:focus-visible { outline: 3px solid Highlight; outline-offset: -3px; }
  .fui-bottom-link[aria-current] .fui-bottom-icon { forced-color-adjust: none; background: Highlight; color: HighlightText; }
}

/* A finger, or a hand that isn't steady, needs more than a mouse does */
@media (pointer: coarse) {
  .fui-button, .fui-button-small, .fui-input, .fui-choice, .fui-switch, .fui-menu-item, .fui-option, .fui-page, .fui-page-gap, .fui-tab, .fui-table-sort, .fui-snackbar-action, .fui-bar-link, .fui-bar-title, .fui-step-body, .fui-tree-item { min-height: 44px; }
  .fui-button-icon, .fui-button-icon.fui-button-small { width: 44px; }
  .fui-slider { height: 44px; }
  .fui-number-step { width: 48px; }
  .fui-rate { width: 2.75rem; height: 2.75rem; min-width: 44px; min-height: 44px; }
  .fui-file .fui-close { width: 44px; height: 44px; }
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
    --fui-rating: light-dark(#92400e, #fcd34d);
    --fui-error: light-dark(#991b1b, #fca5a5);
    --fui-error-strong: light-dark(#7f1d1d, #fecaca);
  }
}
`;function zr(){return ms(Pd)}function Ie(e,t){let{title:i,open:r=!1,group:n,level:s}=e;return ls({class:"fui-accordion",...n===void 0?{}:{name:n},open:r,ontoggle:(l)=>{if(typeof r!=="boolean")r.value=l.currentTarget.open}},()=>{Qn({class:"fui-accordion-title"},()=>{if(s===2)Ae({class:"fui-accordion-heading",textContent:i});else if(s===3)Xt({class:"fui-accordion-heading",textContent:i});else if(s===4)Fi({class:"fui-accordion-heading",textContent:i});else p(i)}),a({class:"fui-accordion-body"},t)})}var Y=(e)=>D({class:"fui-icon",ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},()=>{j({d:e})}),Fe="M18 6 6 18M6 6l12 12";var Md={info:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8h.01",success:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8 12.5l2.7 2.7L16 9.5",warning:"M12 4 2.8 20h18.4L12 4ZM12 10v4.5M12 17.2h.01",error:"M8 3h8l5 5v8l-5 5H8l-5-5V8l5-5ZM12 8v5M12 16.2h.01"},Ed={info:"Information",success:"Success",warning:"Warning",error:"Error"};function $e(e){let{text:t,title:i,severity:r="info",severityLabel:n=Ed[r],open:s,closeLabel:l="Close"}=e,d=a({class:"fui-alert-region",role:r==="warning"||r==="error"?"alert":"status",tabIndex:-1},()=>{let c=()=>{a({class:["fui-alert",`fui-${r==="info"?"primary":r}`]},()=>{if(Y(Md[r]),n!=="")p({class:"fui-hidden",textContent:`${n}: `});if(a({class:"fui-alert-text"},()=>{if(i!==void 0)b({class:"fui-alert-title",textContent:i});b(t)}),s)L({type:"button",class:"fui-close",ariaLabel:l,onclick:()=>{s.value=!1,d.focus()}},()=>{Y(Fe)})})};if(s)X(s,c);else c()});return d}var Ld=0,W=(e)=>`fui-${e}-${++Ld}`;function Ki(e,t,i,r){let n=!1;return ds({class:["fui-modal",e],ariaLabelledBy:t,onclose:()=>i.value=!1,onclick:(s)=>{if(s.target===s.currentTarget&&!n)i.value=!1}},(s,l)=>{let d=r();l(()=>{R(()=>{if(!i.value)return;let c=(f)=>{n=f.target!==s};document.addEventListener("mousedown",c,{capture:!0}),F(()=>document.removeEventListener("mousedown",c,{capture:!0}))}),R(()=>{if(i.value&&!s.open){let c=dt("a, button, input, select, textarea, summary, [tabindex]",d);if(d&&c.ok&&c.value.length===0)s.setAttribute("aria-describedby",d.id);else s.removeAttribute("aria-describedby");s.showModal()}if(!i.value&&s.open)s.close()})})})}function ct(e,t){let{title:i,open:r,side:n="left",closeLabel:s="Close"}=e,l=W("drawer");return Ki(`fui-drawer fui-drawer-${n}`,l,r,()=>{a({class:"fui-drawer-box"},()=>{a({class:"fui-drawer-head"},()=>{Ae({id:l,class:"fui-drawer-title",textContent:i}),L({type:"button",class:"fui-close",ariaLabel:s,onclick:()=>r.value=!1},()=>{Y(Fe)})}),a({class:"fui-drawer-body"},t)})})}function gi(e){let{title:t,href:i,logo:r,links:n=[],actions:s,sticky:l=!1,linksLabel:d="Main",menuLabel:c="Menu"}=e,f=o(u(!1)),h=()=>{r?.(),p(t)},m=(g,x)=>{we({class:g,ariaLabel:d},()=>{ne({role:"list"},()=>{for(let{label:y,href:P,current:k=!1}of n)N(()=>{V({class:"fui-bar-link",href:P,textContent:y,ariaCurrent:o(()=>(A(k)?k.value:k)?"page":void 0),onclick:x})})})})};return Gi({class:l?"fui-bar fui-bar-sticky":"fui-bar"},()=>{if(a({class:"fui-bar-row"},()=>{if(n.length>0)L({type:"button",class:"fui-bar-menu",ariaLabel:c,ariaHasPopup:"dialog",ariaExpanded:f,onclick:()=>f.value=!0},()=>{Y("M4 7h16M4 12h16M4 17h16")});if(i===void 0)p({class:"fui-bar-title"},h);else V({class:"fui-bar-title",href:i},h);if(n.length>0)m("fui-bar-links",()=>{});if(s)a({class:"fui-bar-actions"},s)}),n.length>0)ct({title:c,open:f},()=>m("fui-bar-pages",()=>f.value=!1))})}var tt=8,Ad=80;function St({anchor:e,box:t,open:i,side:r="bottom",align:n="start",gap:s=6,wide:l=!1,most:d=1/0,onopen:c}){let f=()=>{let h=e.getBoundingClientRect(),{clientWidth:m,clientHeight:g}=document.documentElement,x=window.visualViewport,y=x?.offsetTop??0,P=x?y+x.height:g;if(l)t.style.minWidth=`${h.width}px`;t.style.maxWidth=`${m-2*tt}px`;let k=t.scrollHeight+t.offsetHeight-t.clientHeight,S=t.offsetWidth,C=(G)=>`${Math.max(tt,Math.min(G,m-tt-S))}px`,T=h.left-s-tt,B=m-h.right-s-tt;if((r==="left"||r==="right")&&S<=Math.max(T,B)){let G=r==="left"?S<=T:S>B,ce=g-2*tt,q=Math.min(k,ce);t.style.maxHeight=`${ce}px`,t.style.top=`${Math.max(tt,Math.min(h.top+(h.height-q)/2,g-tt-q))}px`,t.style.left=C(G?h.left-s-S:h.right+s);return}let H=h.top-y-s-tt,se=P-h.bottom-s-tt,me=Math.min(k,d),be=r==="bottom"?me>se&&H>se:me<=H||H>=se,U=Math.min(Math.max(be?H:se,Ad),d);t.style.maxHeight=`${U}px`,t.style.top=`${be?h.top-s-Math.min(k,U):h.bottom+s}px`;let O=getComputedStyle(e).direction==="rtl"?h.right-S:h.left;t.style.left=C(n==="center"?h.left+(h.width-S)/2:O)};R(()=>{if(!i.value)return;lt(()=>{if("showPopover"in t)t.showPopover();f(),document.addEventListener("scroll",f,{capture:!0,passive:!0}),window.addEventListener("resize",f),window.visualViewport?.addEventListener("resize",f);let h=new ResizeObserver(f);h.observe(t),h.observe(e),F(()=>{if(document.removeEventListener("scroll",f,{capture:!0}),window.removeEventListener("resize",f),window.visualViewport?.removeEventListener("resize",f),h.disconnect(),"hidePopover"in t&&t.isConnected)t.hidePopover()}),c?.()})})}function ri(e,t,i){R(()=>{if(!t.value)return;let r=(n)=>{if(n.target instanceof Node&&!e.contains(n.target))i()};document.addEventListener("click",r,{capture:!0}),F(()=>document.removeEventListener("click",r,{capture:!0}))})}var vs=(e)=>typeof e==="string"?e:e?.value??"",fe=({error:e})=>o(()=>vs(e)===""?void 0:"true"),pe=(e,{helper:t,error:i})=>o(()=>[vs(i)===""?"":`${e}-error`,t===void 0?"":`${e}-help`].filter((r)=>r!=="").join(" ")||void 0);function he(e,{helper:t,error:i}){if(i!==void 0)b({id:`${e}-error`,class:"fui-message fui-message-error",role:"alert",textContent:i});if(t!==void 0)b({id:`${e}-help`,class:"fui-message",textContent:t})}var xi=(e)=>e.normalize("NFD").replace(/\p{M}/gu,"").trim().toLowerCase();function it(e){let{value:t,options:i,empty:r="No matches",goneLabel:n=(O)=>`${O} is not an option`,placeholder:s,name:l,required:d=!1,disabled:c=!1,inputMode:f,enterKeyHint:h}=e,m=W("field"),g=o(u(!1)),x=o(u(void 0)),y=o(u(void 0)),P=o(u("")),k=()=>typeof i==="function"?i():i,S=o(()=>{let O=t.value;return x.value??k().find((G)=>G.value===O)?.label??""}),C=o(()=>{let O=xi(x.value??"");return O===""?[...k()]:k().filter((G)=>xi(G.label).includes(O))}),T=o(()=>g.value&&C.value.length===0),B=new Map,H=(O)=>{if(y.value=O,O!==void 0)B.get(O)?.scrollIntoView({block:"nearest"})},se=()=>{g.value=!1,y.value=void 0},me=(O)=>{if(O.disabled)return;Qe(()=>{t.value=O.value,x.value=void 0}),se()},be=()=>{let O=x.peek();if(O!==void 0){let G=xi(O)===""?void 0:k().find((ce)=>!ce.disabled&&xi(ce.label)===xi(O));if(G)me(G);else x.value=void 0,P.value=O.trim()}se()};return a({class:"fui-field"},(O)=>{_({class:"fui-label",htmlFor:m},()=>{if(p(e.label),d)p({class:"fui-star",ariaHidden:!0,textContent:" *"})});let G=te({id:m,type:"text",role:"combobox",class:"fui-input fui-combo",autocomplete:"off",value:S,required:d,disabled:c,ariaAutoComplete:"list",ariaExpanded:g,ariaControls:`${m}-list`,ariaActiveDescendant:o(()=>y.value===void 0?void 0:U(y.value)),ariaInvalid:fe(e),ariaDescribedBy:pe(m,e),...s===void 0?{}:{placeholder:s},...f===void 0?{}:{inputMode:f},...h===void 0?{}:{enterKeyHint:h},oninput:(q)=>{let Z=q.currentTarget.value;Qe(()=>{if(x.value=Z,P.value="",Z==="")t.value=void 0;g.value=!0}),H(Z===""?void 0:C.value.find((ge)=>!ge.disabled)?.value)},onclick:()=>g.value=!0,onkeydown:(q)=>{if(q.key==="ArrowDown"||q.key==="ArrowUp"){q.preventDefault();let Z=g.peek();g.value=!0;let ge=C.value.filter((jt)=>!jt.disabled),Re=ge.findIndex((jt)=>jt.value===(Z?y.peek():t.peek())),Mt=q.key==="ArrowDown"?1:-1,ni=!Z&&Re!==-1?Re:Re===-1?Mt===1?0:ge.length-1:(Re+Mt+ge.length)%ge.length;H(ge[ni]?.value)}else if(q.key==="Enter"){let Z=C.value.find((ge)=>ge.value===y.peek());if(g.peek()&&Z)q.preventDefault(),me(Z);else be()}else if(q.key==="Escape"&&g.peek())q.preventDefault(),se()},onfocusout:(q)=>{if(document.activeElement!==q.currentTarget)be()}});if(l!==void 0)te({type:"hidden",name:l,disabled:c,value:o(()=>t.value??"")});let ce=a({id:`${m}-list`,role:"listbox",ariaLabel:e.label,class:"fui-floating fui-list-box",popover:"manual",hidden:o(()=>!g.value),onmousedown:(q)=>q.preventDefault()},()=>{Ce(C,(q)=>{let Z=a({id:U(q.value),role:"option",class:{"fui-option":!0,"fui-option-at":o(()=>y.value===q.value)},ariaSelected:o(()=>t.value===q.value?"true":"false"),ariaDisabled:q.disabled?"true":"false",textContent:q.label,onclick:()=>me(q)});B.set(q.value,Z),F(()=>B.delete(q.value))}),X(T,()=>a({role:"option",class:"fui-list-empty",ariaSelected:"false",ariaDisabled:"true",textContent:r}))});b({class:"fui-hidden",role:"status",textContent:o(()=>T.value?r:P.value===""?"":n(P.value))}),he(m,e),St({anchor:G,box:ce,open:g,wide:!0,most:320}),ri(O,g,se)});function U(O){return`${m}-option-${encodeURIComponent(O)}`}}var ys=(e)=>[...e??""][0]?.toUpperCase()??"",ws=(e)=>{let t=e.split(/\s+/).filter((i)=>i!=="");return ys(t[0])+(t.length>1?ys(t.at(-1)):"")},ks=["primary","neutral","success","warning","error"],Wd=(e)=>{let t=0;for(let i of e)t=(t*31+(i.codePointAt(0)??0))%9973;return ks[t%ks.length]??"neutral"};function de(e){let{name:t,src:i,size:r="medium",decorative:n=!1}=e,s=o(u(!1)),l=()=>{if(n)p({class:"fui-avatar-letters",ariaHidden:!0,textContent:ws(t)});else p({class:"fui-avatar-letters",role:"img",ariaLabel:t,textContent:ws(t)})};return p({class:["fui-avatar",`fui-avatar-${r}`,`fui-${Wd(t)}`]},()=>{if(i===void 0)l();else X(s,{then:l,else:()=>void Zn({class:"fui-avatar-picture",src:i,alt:n?"":t,onerror:()=>s.value=!0})})})}function Tt(e,t){let{count:i,label:r,max:n=99,dot:s=!1,color:l="error"}=e,d=o(()=>A(i)?i.value:i),c=W("badge");return p({class:"fui-badge-host"},(f)=>{t();let h=dt("button, a[href], input, select, textarea, summary",f),m=h.ok?h.value[0]:void 0;if(m){let g=m.getAttribute("aria-describedby");m.setAttribute("aria-describedby",g===null?c:`${g} ${c}`)}X(()=>d.value>0,()=>{p({class:["fui-badge",`fui-${l}`,s?"fui-badge-dot":""],ariaHidden:!0,textContent:s?"":o(()=>d.value>n?`${n}+`:String(d.value))})}),p({id:c,class:"fui-hidden",textContent:o(()=>d.value>0?r(d.value):"")})})}function Rr(e){let{links:t,sticky:i=!1,label:r="Main"}=e;return we({class:i?"fui-bottom fui-bottom-sticky":"fui-bottom",ariaLabel:r},()=>{ne({role:"list",class:"fui-bottom-links"},()=>{for(let{label:n,href:s,icon:l,current:d=!1}of t)N(()=>{V({class:"fui-bottom-link",href:s,ariaCurrent:o(()=>(A(d)?d.value:d)?"page":void 0)},()=>{p({class:"fui-bottom-icon",ariaHidden:!0},l),p({class:"fui-bottom-label",textContent:n})})})})})}function vi(e){let{pages:t,current:i,label:r="Breadcrumbs"}=e;return we({class:"fui-breadcrumbs",ariaLabel:r},()=>{ii(()=>{for(let n of t)N(()=>{V(n.href,n.label,{class:"fui-breadcrumb"})});N(()=>{p({ariaCurrent:"page",textContent:i})})})})}function v(e){let{label:t,onclick:i,variant:r="contained",color:n="primary",size:s="medium",type:l="button",disabled:d=!1,loading:c,loadingLabel:f="Loading",startIcon:h,endIcon:m,fullWidth:g=!1}=e,x=o(()=>c?.value?"true":void 0),y=L({type:l,class:["fui-button",`fui-button-${r}`,`fui-button-${s}`,`fui-${n}`,g?"fui-button-wide":""],disabled:d,ariaDisabled:x,onclick:(P)=>{if(c&&c.peek()){P.preventDefault();return}i?.(P)}},()=>{if(c)X(c,()=>p({class:"fui-spinner",ariaHidden:!0}));h?.(),p(t),m?.()});if(c)p({class:"fui-hidden",role:"status",textContent:o(()=>c.value?f:"")});return y}function Ct(e,t){let{title:i,subtitle:r,level:n=2,href:s,media:l,actions:d}=e,c=()=>{if(s===void 0)p(i);else V(s,i,{class:"fui-card-link"})};return es({class:"fui-card"},()=>{if(l)a({class:"fui-card-media"},l);if(a({class:"fui-card-body"},()=>{if(n===2)Ae({class:"fui-card-title"},c);else if(n===3)Xt({class:"fui-card-title"},c);else Fi({class:"fui-card-title"},c);if(r!==void 0)b({class:"fui-card-subtitle",textContent:r});t?.()}),d)a({class:"fui-card-actions"},d)})}function ie(e){let{indeterminate:t=!1,name:i,required:r=!1,disabled:n=!1}=e,s=W("check"),l=(d)=>{if(e.onchange===void 0){e.checked.value=d.checked;return}e.onchange(d.checked),d.checked=e.checked.peek()};return a({class:"fui-choice-field"},()=>{_({class:"fui-choice"},()=>{te({type:"checkbox",id:s,class:"fui-check",ariaInvalid:fe(e),ariaDescribedBy:pe(s,e),checked:e.checked,indeterminate:t,required:r,disabled:n,...i===void 0?{}:{name:i},onchange:(d)=>l(d.currentTarget)}),p(()=>{if(p(e.label),r)p({class:"fui-star",ariaHidden:!0,textContent:" *"})})}),he(s,e)})}function ft(e){let{value:t,onchange:i,options:r,row:n=!1,name:s,disabled:l=!1}=e,d=W("group"),c=fe(e);return kt({class:"fui-group",disabled:l,ariaDescribedBy:pe(d,e)},()=>{wt({class:"fui-label",textContent:e.label}),a({class:n?"fui-options fui-options-row":"fui-options"},()=>{for(let f of r){let h=o(()=>t().includes(f.value));_({class:"fui-choice"},()=>{te({type:"checkbox",class:"fui-check",value:f.value,disabled:f.disabled??!1,ariaInvalid:c,checked:h,...s===void 0?{}:{name:s},onchange:(m)=>{let g=t();i(m.currentTarget.checked?[...g,f.value]:g.filter((x)=>x!==f.value)),m.currentTarget.checked=h.peek()}}),p(f.label)})}}),he(d,e)})}var Ss=(e)=>e.parentElement instanceof HTMLLIElement?e.parentElement.parentElement:e.parentElement;function Ge(e){let{label:t,color:i="neutral",icon:r,onremove:n,removeLabel:s=`Remove ${t}`}=e;return p({class:["fui-chip",`fui-${i}`,n?"fui-chip-with-button":""]},(l)=>{if(r?.(),p(t),!n)return;L({type:"button",class:"fui-chip-remove",ariaLabel:s,onclick:(d)=>{let c=dt("button.fui-chip-remove"),f=c.ok?c.value.filter((x)=>Ss(x.parentElement??x)===Ss(l)):[],h=f.indexOf(d.currentTarget),m=[];for(let x=l.parentElement;x;x=x.parentElement)m.push(x);if(n(),l.isConnected)return;let g=f[h+1]??f[h-1]??m.find((x)=>x.isConnected);if(!g)return;if(!(g instanceof HTMLButtonElement)&&!g.hasAttribute("tabindex"))g.tabIndex=-1;g.focus()}},()=>{Y(Fe)})})}function _e(e){let{value:t,type:i="date",min:r,max:n,autocomplete:s,name:l,required:d=!1,disabled:c=!1}=e,f=W("field");return a({class:"fui-field"},()=>{_({class:"fui-label",htmlFor:f},()=>{if(p(e.label),d)p({class:"fui-star",ariaHidden:!0,textContent:" *"})});let h=te({type:i,id:f,class:"fui-input fui-date",required:d,disabled:c,ariaInvalid:fe(e),ariaDescribedBy:pe(f,e),...s===void 0?{}:{autocomplete:s},...l===void 0?{}:{name:l},oninput:(m)=>t.value=m.currentTarget.value});for(let[m,g]of[["min",r],["max",n]])if(g!==void 0)R(()=>h.setAttribute(m,A(g)?g.value:g));R(()=>{if(h.value!==t.value)h.value=t.value}),he(f,e)})}function yi(e,t){let{title:i,open:r,actions:n,closeLabel:s="Close"}=e,l=W("dialog");return Ki("fui-dialog",l,r,()=>{let d;return a({class:n?"fui-dialog-box":"fui-dialog-box fui-dialog-closable"},()=>{if(Ae({id:l,class:"fui-dialog-title",textContent:i}),d=a({id:`${l}-body`,class:"fui-dialog-body"},t),n){a({class:"fui-dialog-actions"},n);return}L({type:"button",class:"fui-close",ariaLabel:s,onclick:()=>r.value=!1},()=>{Y(Fe)})}),d})}function rt(e={}){let{label:t,vertical:i=!1}=e,r=i?"fui-divider fui-divider-vertical":"fui-divider";if(t===void 0)return as({class:r,...i?{ariaOrientation:"vertical"}:{}});return a({class:`${r} fui-divider-words`},()=>{p(t)})}function wi(){let e=[],t=o(u(0));return{get all(){return t.value,e},set:(i)=>{e=[...i],t.value=t.peek()+1}}}var Id=(e,t)=>e.name===t.name&&e.size===t.size&&e.lastModified===t.lastModified,Ts=["byte","kilobyte","megabyte","gigabyte"],Bd=(e)=>{let t=e<1e3?0:Math.min(Math.floor(Math.log10(e)/3),Ts.length-1);return new Intl.NumberFormat(void 0,{style:"unit",unit:Ts[t]??"byte",unitDisplay:t===0?"long":"short",maximumFractionDigits:1}).format(e/1e3**t)};function ki(e){let{files:t,accept:i,multiple:r=!1,chooseLabel:n=r?"Choose files or drop them here":"Choose a file or drop it here",removeLabel:s=(m)=>`Remove ${m}`,name:l,required:d=!1,disabled:c=!1}=e,f=W("files"),h=o(u(""));return a({class:"fui-field"},()=>{_({id:`${f}-label`,class:"fui-label",htmlFor:f},()=>{if(p(e.label),d)p({class:"fui-star",ariaHidden:!0,textContent:" *"})});let m,g=new Map,x=()=>{if(!m)return;let y=new DataTransfer;for(let P of t.all)y.items.add(P);m.files=y.files};a({class:"fui-drop"},()=>{Y("M12 16V4m-5 5 5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"),p({id:`${f}-choose`,textContent:n}),m=te({type:"file",id:f,class:"fui-drop-field",multiple:r,required:d,disabled:c,ariaLabelledBy:`${f}-label ${f}-choose`,ariaInvalid:fe(e),ariaDescribedBy:pe(f,e),...i===void 0?{}:{accept:i},...l===void 0?{}:{name:l},onchange:(y)=>{let P=t.all,k=Array.from(y.currentTarget.files??[]).filter((S)=>!P.some((C)=>Id(S,C)));if(k.length>0)Qe(()=>{t.set(r?[...P,...k]:k.slice(0,1)),h.value=k.map((S)=>S.name).join(", ")});x()}})}),R(x),ne({class:"fui-files",ariaLabelledBy:`${f}-label`,hidden:o(()=>t.all.length===0)},()=>{Ce(()=>t.all,(y)=>{N({class:"fui-file"},()=>{p({class:"fui-file-name",textContent:y.name}),p({class:"fui-file-size",textContent:Bd(y.size)}),g.set(y,L({type:"button",class:"fui-close",ariaLabel:s(y.name),disabled:c,onclick:()=>{let P=t.all.indexOf(y),k=t.all.filter((C)=>C!==y);t.set(k),h.value="";let S=k[P]??k[P-1];(S===void 0?m:g.get(S))?.focus()}},()=>{Y(Fe)})),F(()=>g.delete(y))})})}),p({class:"fui-hidden",role:"status",textContent:h}),he(f,e)})}var Od="M8 7h9v9M17 7 7 17";function Me(e){let{label:t,href:i,variant:r="inline",color:n="primary",size:s="medium",newTab:l=!1,newTabLabel:d="opens in a new tab"}=e,c=r==="inline"?["fui-link",`fui-${n}`]:["fui-button",`fui-button-${r}`,`fui-button-${s}`,`fui-${n}`];return V({href:i,class:c,...l?{target:"_blank",rel:"noopener"}:{}},()=>{if(p(t),l)p({class:"fui-hidden",textContent:` (${d})`}),Y(Od)})}function Ye(e,t){let{label:i,dividers:r=!1}=e;return ne({class:r?"fui-list fui-list-lines":"fui-list",...i===void 0?{}:{ariaLabel:i}},t)}function De(e){let{label:t,text:i,start:r,end:n}=e,s=()=>{if(r)p({class:"fui-item-start",ariaHidden:!0},r);p({class:"fui-item-words"},()=>{if(p({class:"fui-item-label",textContent:t}),i!==void 0)p({class:"fui-item-text",textContent:i})})};return N({class:"fui-item"},()=>{if(e.href!==void 0){let{current:l=!1}=e;V({class:"fui-item-body fui-item-press",href:e.href,ariaCurrent:o(()=>(A(l)?l.value:l)?"page":void 0)},s)}else if(e.onclick!==void 0){let{onclick:l,disabled:d=!1}=e;L({type:"button",class:"fui-item-body fui-item-press",disabled:d,onclick:()=>l()},s)}else a({class:"fui-item-body"},s);if(n)a({class:"fui-item-end"},n)})}function He(e){let{label:t,items:i,icon:r,variant:n=r?"text":"outlined",color:s="neutral",size:l="medium"}=e,d=W("menu"),c=o(u(!1)),f=[],h=0,m=(x)=>{h=x,c.value=!0},g=()=>{c.value=!1};return a({class:"fui-menu-host",onfocusout:(x)=>{if(x.relatedTarget instanceof Node&&!x.currentTarget.contains(x.relatedTarget))g()}},(x)=>{let y=L({type:"button",id:`${d}-button`,class:["fui-button",`fui-button-${n}`,`fui-button-${l}`,`fui-${s}`,r?"fui-button-icon":"fui-menu-button"],ariaHasPopup:"menu",ariaExpanded:c,ariaControls:d,onclick:()=>{if(c.peek())g();else m(0)},onkeydown:(k)=>{if(k.key!=="ArrowDown"&&k.key!=="ArrowUp")return;k.preventDefault(),m(k.key==="ArrowDown"?0:i.length-1)}},()=>{r?.(),p({class:r?"fui-hidden":"",textContent:t})}),P=a({id:d,role:"menu",class:"fui-floating fui-menu",popover:"manual",ariaLabelledBy:`${d}-button`,hidden:o(()=>!c.value),onkeydown:(k)=>{let S=f.findIndex((B)=>B===document.activeElement),C=f.length-1,T;if(k.key==="ArrowDown")T=S===C?0:S+1;else if(k.key==="ArrowUp")T=S<=0?C:S-1;else if(k.key==="Home")T=0;else if(k.key==="End")T=C;else if(k.key==="Escape"){k.preventDefault(),y.focus(),g();return}else if(k.key==="Tab"){y.focus(),g();return}else if(k.key===" "&&f[S]instanceof HTMLAnchorElement){k.preventDefault(),f[S].click();return}else if(k.key.length===1&&k.key!==" "&&!k.ctrlKey&&!k.metaKey&&!k.altKey){let B=(se)=>(se.textContent??"").trim().toLowerCase().startsWith(k.key.toLowerCase()),H=f.findIndex((se,me)=>me>S&&B(se));T=H===-1?f.findIndex(B):H}else return;k.preventDefault(),f[T]?.focus()}},()=>{for(let k of i){let S=()=>{k.icon?.(),p(k.label)};if(k.href!==void 0){f.push(V({role:"menuitem",class:"fui-menu-item",href:k.href,tabIndex:-1,onclick:g},S));continue}let{onclick:C,disabled:T=!1,color:B}=k,H=()=>A(T)?T.value:T;f.push(L({type:"button",role:"menuitem",class:["fui-menu-item",B==="error"?"fui-menu-item-error":""],tabIndex:-1,ariaDisabled:o(()=>H()?"true":void 0),onclick:()=>{if(A(T)?T.peek():T)return;y.focus(),g(),C()}},S))}});St({anchor:y,box:P,open:c,onopen:()=>f[h]?.focus()}),ri(x,c,g)})}var Cs=(e)=>{let[,t=""]=String(e).split("."),[,i]=String(e).split("e-");return i===void 0?t.length:Number(i)+(t.split("e")[0]?.length??0)},Nr=1e-9;function qe(e){let{value:t,min:i,max:r,step:n=1,increaseLabel:s=`Increase ${e.label}`,decreaseLabel:l=`Decrease ${e.label}`,name:d,required:c=!1,disabled:f=!1}=e,h=W("field"),m=i??0,g=Math.max(Cs(n),Cs(m)),x=r===void 0?1/0:Number((m+Math.floor((r-m)/n+Nr)*n).toFixed(g)),y=o(u("")),P=(S,C)=>{let T=((C??0)-m)/n,B=Number((m+(S===1?Math.floor(T+Nr)+1:Math.ceil(T-Nr)-1)*n).toFixed(g)),H=Math.max(Math.min(B,x),i??-1/0);return C===void 0||(S===1?H>C:H<C)?H:void 0},k=(S,C)=>{L({type:"button",class:"fui-number-step",tabIndex:-1,ariaLabel:C,ariaControls:h,disabled:f,ariaDisabled:o(()=>P(S,t.value)===void 0?"true":void 0),onclick:()=>{let T=P(S,t.peek());if(T===void 0)return;t.value=T,y.value=String(T)}},()=>{Y(S===1?"M12 5v14M5 12h14":"M5 12h14")})};return a({class:"fui-field"},()=>{_({class:"fui-label",htmlFor:h},()=>{if(p(e.label),c)p({class:"fui-star",ariaHidden:!0,textContent:" *"})}),a({class:"fui-number"},()=>{k(-1,l);let S=te({type:"number",id:h,class:"fui-input fui-number-input",step:n,required:c,disabled:f,ariaInvalid:fe(e),ariaDescribedBy:pe(h,e),...i===void 0?{}:{min:i},...r===void 0?{}:{max:r},...d===void 0?{}:{name:d},...m<0||i===void 0?{}:{inputMode:g===0?"numeric":"decimal"},oninput:(C)=>{let T=C.currentTarget.valueAsNumber;t.value=Number.isNaN(T)?void 0:T,y.value=""},onwheel:(C)=>{let T=C.currentTarget;T.readOnly=!0,setTimeout(()=>T.readOnly=!1)}});R(()=>{let C=t.value,T=S.valueAsNumber;if(C===void 0?!Number.isNaN(T):T!==C)S.value=C===void 0?"":String(C)}),k(1,s)}),p({class:"fui-hidden",role:"status",textContent:y}),he(h,e)})}function $d(e,t){let i=(r,n)=>Array.from({length:Math.max(n-r+1,0)},(s,l)=>r+l);if(t<=7)return i(1,t);if(e<=4)return[...i(1,5),"after",t];if(e>=t-3)return[1,"before",...i(t-4,t)];return[1,"before",e-1,e,e+1,"after",t]}function Ht(e){let{page:t,pages:i,label:r="Pages",previousLabel:n="Previous",nextLabel:s="Next",pageLabel:l=(m)=>`Page ${m}`}=e,d=o(u("")),c=(m)=>{t.value=m,d.value=l(m)},f=o(()=>A(i)?i.value:i),h=(m,g)=>{let x=o(()=>m===-1?t.value<=1:t.value>=f.value);N(()=>{L({type:"button",class:"fui-page",ariaDisabled:o(()=>x.value?"true":void 0),onclick:()=>{if(x.peek())return;c(t.peek()+m)}},()=>{Y(m===-1?"m14.5 6-6 6 6 6":"m9.5 6 6 6-6 6"),p({class:"fui-hidden",textContent:g})})})};return we({class:"fui-pagination",ariaLabel:r},()=>{ne(()=>{h(-1,n),Ce(()=>$d(t.value,f.value),(m)=>{if(typeof m!=="number"){N({ariaHidden:!0},()=>{p({class:"fui-page-gap",textContent:"…"})});return}N(()=>{L({type:"button",class:"fui-page",ariaLabel:l(m),ariaCurrent:o(()=>t.value===m?"page":void 0),textContent:String(m),onclick:()=>c(m)})})}),h(1,s)}),p({class:"fui-hidden",role:"status",textContent:d})})}function Si(e,t){let{label:i,icon:r,variant:n=r?"text":"outlined",color:s="neutral",size:l="medium",side:d="bottom"}=e,c=W("popover"),f=o(u(!1)),h,m=()=>{f.value=!1},g=()=>{h?.focus(),m()};return a({class:"fui-menu-host",onkeydown:(x)=>{if(x.key!=="Escape"||x.defaultPrevented||!f.peek())return;x.preventDefault(),g()},onfocusout:(x)=>{if(x.relatedTarget instanceof Node&&!x.currentTarget.contains(x.relatedTarget))m()}},(x)=>{h=L({type:"button",class:["fui-button",`fui-button-${n}`,`fui-button-${l}`,`fui-${s}`,r?"fui-button-icon":"fui-menu-button"],ariaExpanded:f,ariaControls:c,onclick:()=>f.value=!f.value},()=>{r?.(),p({class:r?"fui-hidden":"",textContent:i})});let y=a({id:c,role:"group",class:"fui-floating fui-popover",popover:"manual",tabIndex:-1,ariaLabel:i,hidden:o(()=>!f.value)},()=>{a({class:"fui-popover-body"},()=>t(g))});St({anchor:h,box:y,open:f,side:d}),ri(x,f,m)})}var Dd=(e,t)=>`${Math.round(e/t*100)}%`;function ot(e){let{value:t,max:i=100,shape:r="line",format:n=Dd,labelHidden:s=!1}=e,l=W("progress"),d=o(()=>{let h=A(t)?t.value:t;return h===void 0?void 0:Math.min(Math.max(h,0),i)}),c=o(()=>d.value===void 0?void 0:n(d.value,i)),f=s?"fui-hidden":"fui-label";if(r==="circle")return a({class:"fui-progress-round"},()=>{a({class:"fui-progress-ring",role:"progressbar",ariaLabelledBy:l,ariaValueMin:0,ariaValueMax:i,ariaValueNow:d,ariaValueText:c},()=>{D({ariaHidden:!0,viewBox:"0 0 40 40",fill:"none",strokeWidth:4},()=>{Ne({class:"fui-progress-track",cx:20,cy:20,r:17}),Ne({class:"fui-progress-part",cx:20,cy:20,r:17,pathLength:100,strokeLinecap:"round",strokeDasharray:o(()=>`${d.value===void 0?28:d.value/i*100} 200`)})})}),p({id:l,class:f,textContent:e.label}),p({class:"fui-slider-value",ariaHidden:!0,textContent:o(()=>c.value??"")})});return a({class:"fui-field"},()=>{a({class:"fui-slider-head"},()=>{_({class:f,htmlFor:l,textContent:e.label}),p({class:"fui-slider-value",ariaHidden:!0,textContent:o(()=>c.value??"")})});let h=gs({id:l,class:"fui-progress",max:i,ariaValueText:c});R(()=>{if(d.value===void 0)h.removeAttribute("value");else h.value=d.value})})}function Ke(e){let{value:t,options:i,row:r=!1,name:n=W("radio"),required:s=!1,disabled:l=!1}=e,d=W("group");return kt({class:"fui-group",role:"radiogroup",disabled:l,...s?{ariaRequired:"true"}:{},ariaInvalid:fe(e),ariaDescribedBy:pe(d,e)},()=>{wt({class:"fui-label"},()=>{if(p(e.label),s)p({class:"fui-star",ariaHidden:!0,textContent:" *"})}),a({class:r?"fui-options fui-options-row":"fui-options"},()=>{for(let c of i)_({class:"fui-choice"},()=>{te({type:"radio",class:"fui-radio",name:n,value:c.value,required:s,disabled:c.disabled??!1,checked:o(()=>t.value===c.value),onchange:()=>t.value=c.value}),p(c.label)})}),he(d,e)})}var Ps=()=>D({class:"fui-star-shape",ariaHidden:!0,viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:1.75,strokeLinejoin:"round"},()=>{j({d:"m12 2.8 2.9 5.9 6.5.9-4.7 4.6 1.1 6.4-5.8-3-5.8 3 1.1-6.4-4.7-4.6 6.5-.9z"})});function zt(e){let{value:t,max:i=5,starLabel:r=(c)=>c===1?"1 star":`${c} stars`,name:n=W("rating"),required:s=!1,disabled:l=!1}=e,d=W("group");return kt({class:"fui-group",role:"radiogroup",disabled:l,...s?{ariaRequired:"true"}:{},ariaInvalid:fe(e),...e.helper===void 0&&e.error===void 0?{}:{ariaDescribedBy:pe(d,e)}},()=>{wt({class:"fui-label"},()=>{if(p(e.label),s)p({class:"fui-star",ariaHidden:!0,textContent:" *"})}),a({class:"fui-rating"},()=>{for(let c=1;c<=i;c++)_({class:{"fui-rate":!0,"fui-rate-on":o(()=>c<=t.value)}},()=>{te({type:"radio",class:"fui-toggle-radio",name:n,value:String(c),required:s,checked:o(()=>t.value===c),onchange:()=>t.value=c}),Ps(),p({class:"fui-hidden",textContent:r(c)})})}),he(d,e)})}function Fr(e){let{value:t,max:i=5,label:r=(l,d)=>`${l} of ${d} stars`}=e,n=()=>A(t)?t.value:t,s=o(()=>`${Math.max(0,Math.min(n()/i,1))*100}%`);return p({class:"fui-stars",role:"img",ariaLabel:o(()=>r(n(),i))},()=>{for(let l of["fui-stars-all","fui-stars-on"])p({class:l,ariaHidden:!0,style:{"--filled":s}},()=>{for(let d=1;d<=i;d++)Ps()})})}function pt(e){let{value:t,options:i,name:r,required:n=!1,disabled:s=!1}=e,l=W("field");return a({class:"fui-field"},()=>{_({class:"fui-label",htmlFor:l},()=>{if(p(e.label),n)p({class:"fui-star",ariaHidden:!0,textContent:" *"})}),us({id:l,class:"fui-input fui-select",...r===void 0?{}:{name:r},required:n,disabled:s,value:t,ariaInvalid:fe(e),ariaDescribedBy:pe(l,e),onchange:(d)=>{let c=i[d.currentTarget.selectedIndex];if(c)t.value=c.value}},()=>{for(let d of i)Xn(d.label,{value:d.value,disabled:d.disabled??!1})}),he(l,e)})}var Hd=500;function at(e){let{label:t,shape:i="text",count:r=3}=e,n=o(u("")),s=setTimeout(()=>n.value=t,Hd);F(()=>clearTimeout(s));let l=()=>{for(let d=0;d<r;d++)a({class:"fui-bone fui-bone-line"})};return a({class:"fui-skeleton"},()=>{p({class:"fui-hidden",role:"status",textContent:n}),a({class:`fui-bones fui-bones-${i}`,ariaHidden:!0},()=>{if(i==="text")l();else if(i==="list")for(let d=0;d<r;d++)a({class:"fui-bones-row"},()=>{a({class:"fui-bone fui-bone-round"}),a({class:"fui-bones-words"},()=>{a({class:"fui-bone fui-bone-line"}),a({class:"fui-bone fui-bone-line"})})});else if(i==="card")a({class:"fui-bone fui-bone-picture"}),a({class:"fui-bones-words"},()=>{a({class:"fui-bone fui-bone-title"}),l()});else a({class:"fui-bone fui-bone-picture"})})})}function Je(e){let{value:t,min:i=0,max:r=100,step:n=1,format:s=String,name:l,disabled:d=!1}=e,c=W("slider"),f=o(()=>s(t.value)),h=o(()=>`${r>i?(t.value-i)/(r-i)*100:0}%`);return a({class:"fui-field"},()=>{a({class:"fui-slider-head"},()=>{_({class:"fui-label",htmlFor:c,textContent:e.label}),p({class:"fui-slider-value",ariaHidden:!0,textContent:f})}),te({type:"range",id:c,class:"fui-slider",min:i,max:r,step:n,disabled:d,value:t,ariaValueText:f,style:{"--filled":h},...l===void 0?{}:{name:l},oninput:(m)=>t.value=m.currentTarget.valueAsNumber})})}var Ms=(e)=>4e3+80*e.length,zd=150,Es=()=>{let e=dt("dialog[open]");return e.ok?e.value.filter((t)=>t.matches(":modal")):[]};function Ti(e){let{text:t,open:i,action:r,stay:n=!1,closeLabel:s="Close"}=e,l=r!==void 0||n,d,c,f=document.createComment("snackbar"),h=o(u(!0)),m=a({class:"fui-snackbar-region",role:"status",tabIndex:-1,onfocusin:(g)=>{if(g.relatedTarget instanceof HTMLElement&&!g.currentTarget.contains(g.relatedTarget))d=g.relatedTarget}},()=>{X(i,()=>{a({class:"fui-snackbar",popover:"manual"},(g,x)=>{if(c=g,b({class:"fui-snackbar-text",textContent:o(()=>h.value?A(t)?t.value:t:"")}),l){let y=()=>{if(d?.isConnected)d.focus();else m.focus();i.value=!1};if(r)L({type:"button",class:"fui-snackbar-action",textContent:r.label,onclick:()=>{y(),r.onclick()}});L({type:"button",class:"fui-close",ariaLabel:s,onclick:y},()=>{Y(Fe)})}x(()=>{if("showPopover"in g)g.showPopover()})})})});if(R(()=>{if(!i.value)return;let g=!1,x=Es(),y,P=()=>{clearTimeout(y),y=setTimeout(()=>{y=void 0,h.value=!0},zd)},k=()=>{m.remove(),f.replaceWith(m),g=!1},S=()=>{let T=Es();x=[...x.filter((H)=>T.includes(H)),...T.filter((H)=>!x.includes(H))];let B=x.at(-1);if(B&&!B.contains(g?f:m)){if(m.parentNode===B)return;if(!g)m.replaceWith(f);g=!0,B.append(m)}else if(g)k();else return;if(y!==void 0)h.value=!1,P();if(c?.isConnected&&"showPopover"in c&&!c.matches(":popover-open"))c.showPopover()};P(),S();let C=new MutationObserver(S);C.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["open"]}),F(()=>{if(C.disconnect(),clearTimeout(y),h.value=!0,g)k()})}),!l)R(()=>{if(!i.value)return;let g=()=>{if(document.hidden)x=setTimeout(g,Ms(A(t)?t.peek():t));else if(c?.matches(":hover"))x=setTimeout(g,1e3);else i.value=!1},x=setTimeout(g,Ms(A(t)?t.value:t));F(()=>clearTimeout(x))});return m}function ht(e){let{label:t,steps:i,step:r,onback:n,vertical:s=!1,doneLabel:l="Done",stepLabel:d=(f,h)=>`Step ${f} of ${h}`}=e,c=o(()=>A(r)?r.value:r);return a({class:s?"fui-stepper fui-stepper-vertical":"fui-stepper"},()=>{p({class:"fui-hidden",role:"status",textContent:o(()=>{let f=i[c.value-1];return f===void 0?"":`${d(c.value,i.length)}: ${f.label}`})}),ii({role:"list",class:"fui-steps",ariaLabel:t},()=>{i.forEach((f,h)=>{let m=h+1,g=o(()=>m<c.value),x=o(()=>c.value===m?"step":void 0),y=()=>{p({class:"fui-step-mark",ariaHidden:!0},()=>{p({class:"fui-step-number",textContent:String(m)}),Y("m6 12.5 4 4 8-9")}),p({class:"fui-step-words"},()=>{if(p({class:"fui-hidden",textContent:o(()=>g.value?`${l}: `:"")}),p({class:"fui-step-label",textContent:f.label}),f.text!==void 0)p({class:"fui-step-text",textContent:f.text})})};N({class:{"fui-step":!0,"fui-step-done":g}},()=>{if(n===void 0){p({class:"fui-step-body",ariaCurrent:x},y);return}L({type:"button",class:"fui-step-body",ariaCurrent:x,ariaDisabled:o(()=>g.value?void 0:"true"),onclick:()=>{if(g.peek())n(m)}},y)})})})})}function Be(e){let{checked:t,disabled:i=!1}=e,r=o(()=>A(i)?i.value:i),n=()=>{if(r.peek())return;t.value=!t.value};return L({type:"button",role:"switch",class:"fui-switch",ariaChecked:t,ariaDisabled:o(()=>r.value?"true":void 0),...i===!0?{}:{onclick:n}},()=>{p({class:"fui-switch-track",ariaHidden:!0}),p(e.label)})}var Rd=new Intl.Collator(void 0,{numeric:!0}),Ls=(e,t)=>typeof e==="number"&&typeof t==="number"?e-t:Rd.compare(String(e),String(t));function Ze(e){let{columns:t,rows:i,empty:r="Nothing to show",sortLabel:n=(g,x)=>`${g}: sorted ${x}`}=e,s=W("table"),l=t.findIndex((g)=>g.sorted!==void 0&&g.sort!==void 0),d=o({column:l,down:t[l]?.sorted==="descending"},"column","down"),c=()=>typeof i==="function"?i():i,f=()=>{let g=t[d.column]?.sort,x=d.down;if(g===void 0)return c();return c().map((y)=>({row:y,key:g(y)})).sort((y,P)=>{if(y.key===void 0||P.key===void 0)return Number(y.key===void 0)-Number(P.key===void 0);return x?Ls(P.key,y.key):Ls(y.key,P.key)}).map(({row:y})=>y)},h=o(u("")),m=o(u(!1));return a({class:"fui-table-box",role:"group",ariaLabelledBy:s,tabIndex:o(()=>m.value?0:void 0)},(g)=>{let x=qi({class:"fui-table"},()=>{rs({id:s,class:"fui-table-caption",textContent:e.caption}),Vi(()=>{Dt(()=>{t.forEach(({header:P,sort:k,align:S="start"},C)=>{let T=`fui-cell-${S}`;if(k===void 0){$t({scope:"col",class:T,textContent:P});return}let B=o(()=>d.column!==C?"none":d.down?"descending":"ascending");$t({scope:"col",class:T,ariaSort:B},()=>{L({type:"button",class:"fui-table-sort",onclick:()=>{Qe(()=>{d.down=d.column===C&&!d.down,d.column=C,h.value=n(P,d.down?"descending":"ascending")})}},()=>{p(P),p({class:"fui-table-arrow",ariaHidden:!0})})})})})}),ji(()=>{Ce(f,(P)=>{Dt(()=>{t.forEach(({cell:k,align:S="start"},C)=>{let T=()=>{let B=k(P);if(typeof B==="string"||typeof B==="number")p(String(B))};if(C===0)$t({scope:"row",class:`fui-cell-${S}`},T);else Ot({class:`fui-cell-${S}`},T)})})}),X(()=>c().length===0,()=>{Dt(()=>{Ot({colSpan:t.length,class:"fui-table-empty",textContent:r})})})})});p({class:"fui-hidden",role:"status",textContent:h});let y=new ResizeObserver(()=>{m.value=g.scrollWidth>g.clientWidth+1});y.observe(g),y.observe(x),F(()=>y.disconnect())})}function Rt(e){let{value:t,tabs:i}=e,r=W("tabs"),n=[],s=[],l=(d)=>{let c=i.findIndex((y)=>y.value===t.peek()),f=i.length-1,h,[m,g]=getComputedStyle(d.currentTarget).direction==="rtl"?["ArrowLeft","ArrowRight"]:["ArrowRight","ArrowLeft"];if(d.key===m)h=c===f?0:c+1;else if(d.key===g)h=c<=0?f:c-1;else if(d.key==="Home")h=0;else if(d.key==="End")h=f;else return;let x=i[h];if(x===void 0)return;d.preventDefault(),t.value=x.value,n[h]?.focus()};return a({class:"fui-tabs"},()=>{a({class:"fui-tablist",role:"tablist",ariaLabel:e.label,onkeydown:l},()=>{i.forEach((d,c)=>{n.push(L({type:"button",role:"tab",id:`${r}-tab-${c}`,class:"fui-tab",textContent:d.label,ariaSelected:o(()=>t.value===d.value?"true":"false"),ariaControls:`${r}-panel-${c}`,tabIndex:o(()=>t.value===d.value?0:-1),onclick:()=>t.value=d.value}))})}),i.forEach((d,c)=>{s.push(a({role:"tabpanel",id:`${r}-panel-${c}`,class:"fui-tabpanel",ariaLabelledBy:`${r}-tab-${c}`,tabIndex:0,hidden:o(()=>t.value!==d.value)},d.content))}),R(()=>{let d=t.value,c=i.findIndex((f)=>f.value===d);if(s.some((f,h)=>h!==c&&f.contains(document.activeElement)))n[c]?.focus()})})}function ue(e){let{value:t,type:i="text",rows:r,placeholder:n,autocomplete:s,inputMode:l,enterKeyHint:d,name:c,required:f=!1,disabled:h=!1}=e,m=W("field"),g={id:m,class:"fui-input",value:t,required:f,disabled:h,ariaInvalid:fe(e),ariaDescribedBy:pe(m,e),...c===void 0?{}:{name:c},...n===void 0?{}:{placeholder:n},...s===void 0?{}:{autocomplete:s},...l===void 0?{}:{inputMode:l},...d===void 0?{}:{enterKeyHint:d}};return a({class:"fui-field"},()=>{if(_({class:"fui-label",htmlFor:m},()=>{if(p(e.label),f)p({class:"fui-star",ariaHidden:!0,textContent:" *"})}),r===void 0)te({...g,type:i,oninput:(x)=>t.value=x.currentTarget.value});else bs({...g,rows:r,oninput:(x)=>t.value=x.currentTarget.value});he(m,e)})}function Nt(e,t){let{label:i}=e;return ii({class:"fui-timeline",...i===void 0?{}:{ariaLabel:i}},t)}function ze(e,t){let{label:i,time:r,dateTime:n,text:s,icon:l,color:d="neutral"}=e;return N({class:["fui-event",`fui-${d}`]},()=>{p({class:l?"fui-event-dot fui-event-icon":"fui-event-dot",ariaHidden:!0},()=>l?.()),a({class:"fui-event-body"},()=>{if(p({class:"fui-event-label",textContent:i}),r!==void 0)is({class:"fui-event-text",textContent:r,...n===void 0?{}:{dateTime:n}});if(s!==void 0)p({class:"fui-event-text",textContent:s});if(t)a({class:"fui-event-more"},t)})})}function oi(e){let{label:t,pressed:i,icon:r,size:n="medium",disabled:s=!1}=e;return L({type:"button",class:["fui-button",`fui-button-${n}`,"fui-toggle",r?"fui-button-icon":""],ariaPressed:i,disabled:s,onclick:()=>i.value=!i.value},()=>{r?.(),p({class:r?"fui-hidden":"",textContent:t})})}function Ft(e){let{value:t,options:i,labelHidden:r=!1,size:n="medium",name:s=W("toggle"),disabled:l=!1}=e;return kt({class:"fui-group",role:"radiogroup",disabled:l},()=>{wt({class:r?"fui-hidden":"fui-label fui-toggle-label",textContent:e.label}),a({class:"fui-toggles"},()=>{for(let d of i)_({class:["fui-button",`fui-button-${n}`,"fui-toggle",d.icon?"fui-button-icon":""]},()=>{te({type:"radio",class:"fui-toggle-radio",name:s,value:d.value,disabled:d.disabled??!1,checked:o(()=>t.value===d.value),onchange:()=>t.value=d.value}),d.icon?.(),p({class:d.icon?"fui-hidden":"",textContent:d.label})})})})}function je(e,t){let{text:i,side:r="top"}=e,n=W("tooltip"),s=o(u(!1)),l=()=>{s.value=!0},d=()=>{s.value=!1};return p({class:"fui-tooltip-host",onfocusin:l,onfocusout:d,onmouseenter:l,onmouseleave:(c)=>{let f=document.activeElement;if(f===null||!c.currentTarget.contains(f)||!f.matches(":focus-visible"))d()}},()=>{let c=t();if(c.getAttribute("aria-label")!==i){let h=c.getAttribute("aria-describedby");c.setAttribute("aria-describedby",h===null?n:`${h} ${n}`)}let f=p({id:n,role:"tooltip",class:"fui-floating fui-tooltip",popover:"manual",hidden:o(()=>!s.value)},()=>{p({class:"fui-tooltip-text",textContent:i})});St({anchor:c,box:f,open:s,side:r,align:"center",gap:0}),R(()=>{if(!s.value)return;let h=(m)=>{if(m.key!=="Escape")return;m.preventDefault(),d()};document.addEventListener("keydown",h,{capture:!0}),F(()=>document.removeEventListener("keydown",h,{capture:!0}))})})}var As=(e,t)=>e.flatMap((i,r)=>{let n={item:i,level:t===void 0?1:t.level+1,place:r+1,among:e.length,parent:t,open:o(u(i.open??!1)),shown:o(()=>t===void 0||t.open.value&&t.shown.value)};return[n,...As(i.items??[],n)]});function Gt(e){let{label:t,value:i,items:r}=e,n=As(r,void 0),s=new Map,l=o(u(n[0]?.item.value??"")),d=(f)=>{if(f===void 0)return;l.value=f.item.value,s.get(f)?.focus()},c=(f)=>{if(l.value=f.item.value,i.value=f.item.value,f.item.items)f.open.value=!f.open.value};return R(()=>{let f=i.value,h=n.find((m)=>m.item.value===f);if(h===void 0)return;lt(()=>{l.value=h.item.value;for(let m=h.parent;m;m=m.parent)m.open.value=!0})}),ne({role:"tree",class:"fui-tree",ariaLabel:t,onkeydown:(f)=>{if(f.ctrlKey||f.metaKey||f.altKey)return;let h=n.filter((k)=>k.shown.peek()),m=h.findIndex((k)=>s.get(k)===f.target),g=h[m];if(g===void 0)return;let[x,y]=getComputedStyle(f.currentTarget).direction==="rtl"?["ArrowLeft","ArrowRight"]:["ArrowRight","ArrowLeft"],P=g.item.items!==void 0;if(f.key==="ArrowDown")d(h[m+1]);else if(f.key==="ArrowUp")d(h[m-1]);else if(f.key==="Home")d(h[0]);else if(f.key==="End")d(h.at(-1));else if(f.key===x){if(P&&!g.open.peek())g.open.value=!0;else if(P)d(h[m+1])}else if(f.key===y)if(P&&g.open.peek())g.open.value=!1;else d(g.parent);else if(f.key==="Enter"||f.key===" ")c(g);else if(f.key.length===1){let k=(S)=>S.item.label.toLowerCase().startsWith(f.key.toLowerCase());d(h.find((S,C)=>C>m&&k(S))??h.find(k))}else return;f.preventDefault()}},()=>{for(let f of n){let{item:h,level:m,place:g,among:x}=f;s.set(f,N({role:"treeitem",class:"fui-tree-item",style:{"--level":String(m-1)},ariaLevel:m,ariaPosInSet:g,ariaSetSize:x,ariaSelected:o(()=>i.value===h.value?"true":"false"),...h.items?{ariaExpanded:f.open}:{},tabIndex:o(()=>l.value===h.value?0:-1),hidden:o(()=>!f.shown.value),onclick:()=>c(f)},()=>{if(p({class:"fui-tree-arrow",ariaHidden:!0},()=>{if(h.items)Y("m9 6 6 6-6 6")}),h.icon)p({class:"fui-tree-icon",ariaHidden:!0},h.icon);p({class:"fui-tree-label",textContent:h.label})}))}})}function Gr(){return a({class:"wide"},()=>{Ie({title:"When does my order arrive?",open:!0},()=>{b("Within three working days. You get a message when it is on its way.")}),Ie({title:"Can I send it back?"},()=>{b("Yes, for 30 days, and it costs nothing.")}),Ie({title:"How can I pay?"},()=>{b("By card, by transfer, or when it arrives.")})})}function qr(){return a({class:"wide"},()=>{Ie({title:"Monday",group:"days",open:!0},()=>{b("Arrive, and walk along the river.")}),Ie({title:"Tuesday",group:"days"},()=>{b("The castle early, the museum after lunch.")}),Ie({title:"Wednesday",group:"days"},()=>{b("The train to the coast.")})})}function jr(){let e=o(u(!1));return a({class:"stack wide"},()=>{v({label:o(()=>e.value?"Hide the details":"Show the details"),variant:"outlined",onclick:()=>e.value=!e.value}),Ie({title:"Details",open:e},()=>{b("Two rooms, one balcony, third floor.")})})}var Ws={slug:"accordion",name:"Accordion",intro:"A title that opens to show more.",sections:[{id:"basic",title:"Basic accordion",file:"accordion/basic",demo:Gr,text:"What is inside goes in the second argument. The browser's own search finds text in a closed one, and opens it."},{id:"group",title:"One at a time",file:"accordion/group",demo:qr,text:"Accordions with the same `group` close each other."},{id:"signal",title:"From outside",file:"accordion/signal",demo:jr,text:"Pass a signal as `open` to follow it and change it."}],props:{title:{type:"string",required:!0,text:"The line that is always there."},open:{type:"boolean | WritableSignal<boolean>",initial:"false",text:"Whether the rest shows: how it starts, or a signal to follow and change."},level:{type:"2 | 3 | 4",text:"Makes the title a heading, so that screen readers find it among the headings."},group:{type:"string",text:"Accordions with the same group open one at a time."}}};function Vr(){return a({class:"stack wide"},()=>{$e({severity:"success",text:"Your changes are saved."}),$e({severity:"info",text:"Version 2 comes out on Monday."}),$e({severity:"warning",text:"Your trial ends in 3 days."}),$e({severity:"error",text:"The payment didn't go through."})})}function Ur(){return a({class:"stack wide"},()=>{$e({severity:"error",title:"The payment didn't go through",text:"Your bank declined the card. Try another one, or pay by transfer."})})}function _r(){let e=o(u(!1));return a({class:"stack wide"},()=>{v({label:"Save",onclick:()=>e.value=!0}),$e({severity:"success",text:"Your changes are saved.",open:e,closeLabel:"Close the message"})})}var Is={slug:"alert",name:"Alert",intro:"A message in the page: how something went, or what to know first.",sections:[{id:"severity",title:"Severity",file:"alert/severity",demo:Vr,text:"Four kinds, each with its own color and icon. Screen readers say the kind in words, which `severityLabel` changes."},{id:"title",title:"With a title",file:"alert/title",demo:Ur,text:"A title for a message that takes more than a line."},{id:"close",title:"Opening and closing",file:"alert/close",demo:_r,text:"With `open`, the alert shows while the signal is true and has a button that closes it. Screen readers say the message when it comes up."}],props:{text:{type:"string | Signal<string>",required:!0,text:"The message."},title:{type:"string",text:"A short line above the message."},severity:{type:'"info" | "success" | "warning" | "error"',initial:'"info"',text:"What kind it is. Warnings and errors interrupt a screen reader, the others wait."},severityLabel:{type:"string",text:'What kind it is in words, for screen readers. Without it: "Information", "Success", "Warning" or "Error".'},open:{type:"WritableSignal<boolean>",text:"Whether it shows. With it, the alert has a button that closes it."},closeLabel:{type:"string",initial:'"Close"',text:"What that button is called."}}};function Yr(){return a({class:"full-bar"},()=>{gi({title:"Lamps & co",href:"#/app-bar",linksLabel:"Lamps & co",links:[{label:"Shop",href:"#/app-bar",current:!0},{label:"Repairs",href:"#/app-bar"},{label:"About us",href:"#/app-bar"}]})})}function Kr(){return a({class:"full-bar narrow-bar"},()=>{gi({title:"Notes",href:"#/app-bar",linksLabel:"Notes",logo:()=>{D({ariaHidden:!0,width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinejoin:"round"},()=>{j({d:"M5 3h10l4 4v14H5zM9 12h6M9 16h6"})})},links:[{label:"All notes",href:"#/app-bar",current:!0},{label:"Shared",href:"#/app-bar"}],actions:()=>{v({label:"New",size:"small",onclick:()=>{}}),He({label:"Ada",size:"small",variant:"text",items:[{label:"Settings",href:"#/app-bar"},{label:"Sign out",onclick:()=>{}}]})}})})}var Bs={slug:"app-bar",name:"App Bar",intro:"The bar at the top of every page.",sections:[{id:"basic",title:"Basic app bar",file:"app-bar/basic",demo:Yr,text:"The name of the site and its main pages. Put it first in `body()`, outside of `main()`. `current` marks the page people are on, or the part it is in."},{id:"actions",title:"In a narrow place",file:"app-bar/actions",demo:Kr,text:"Where the links have no room, a button opens them in a Drawer. `actions` draws what is at the end, and `logo` what is before the title."}],props:{title:{type:"string",required:!0,text:"What the site or app is called."},href:{type:"string",text:"Where the title leads, usually the front page."},logo:{type:"() => void",text:'Draws a logo before the title. Give it `ariaHidden: true`, or `alt: ""`.'},links:{type:"{ label: string; href: string; current?: boolean | Signal<boolean> }[]",text:"The main pages."},actions:{type:"() => void",text:"Draws buttons at the end."},sticky:{type:"boolean",initial:"false",text:"Whether it stays at the top while the page scrolls."},linksLabel:{type:"string",initial:'"Main"',text:"What the links are, for screen readers."},menuLabel:{type:"string",initial:'"Menu"',text:"What the button for the links is called, and the title above them."}}};var Nd=["Athens","Berlin","Évora","Helsinki","Lisbon","Ljubljana","Madrid","Oslo","Paris","Porto","Prague","Vienna"];function Jr(){let e=o(u(void 0));return a({class:"stack"},()=>{it({label:"City",value:e,options:Nd.map((t)=>({value:t,label:t}))}),b(o(()=>`You chose: ${e.value??"nothing yet"}`))})}var Fd=[{value:"ATH",label:"Athens (ATH)"},{value:"LIS",label:"Lisbon (LIS)"},{value:"OSL",label:"Oslo (OSL)"}];function Zr(){let e=o(u(void 0)),t=o(u(!1));return a({class:"stack"},()=>{We({class:"stack",noValidate:!0,onsubmit:(i)=>{i.preventDefault(),t.value=!0}},()=>{it({label:"Flying from",name:"from",value:e,options:Fd,empty:"We don't fly from there",required:!0,helper:"A city or the airport's code.",error:o(()=>t.value&&e.value===void 0?"Choose an airport from the list":"")}),v({label:"Find flights",type:"submit"})})})}function Qr(){let e=o(u("12c")),t=o(u("pasta"));return a({class:"stack"},()=>{it({label:"Seat",value:e,options:[{value:"12a",label:"12A, window",disabled:!0},{value:"12b",label:"12B, middle"},{value:"12c",label:"12C, aisle"}]}),it({label:"Meal",value:t,options:[{value:"pasta",label:"Pasta"}],disabled:!0,helper:"It can't be changed on the day of the flight."})})}var Os={slug:"autocomplete",name:"Autocomplete",intro:"A field that finds an option while you type.",sections:[{id:"basic",title:"Basic autocomplete",file:"autocomplete/basic",demo:Jr,text:"For lists that are too long for a Select, up to some hundred options. The arrow keys move in the list, Enter takes the option they are at, or the first match. Accents don't matter: `evora` finds Évora. Only an option can be chosen, so other text goes when the field is left."},{id:"error",title:"In a form",file:"autocomplete/error",demo:Zr,text:"`name` sends the value, not the label. `empty` is what the list says when nothing matches."},{id:"disabled",title:"Disabled",file:"autocomplete/disabled",demo:Qr,text:"One option, or the whole field. Say why, or how to change it, in `helper`."}],props:{label:{type:"string",required:!0,text:"What to choose. It is the field's name for screen readers."},value:{type:"WritableSignal<T | undefined>",required:!0,text:"The value of the chosen option, or `undefined` while none is."},options:{type:"Option<T>[] | (() => Option<T>[])",required:!0,text:"What there is to choose from: a `value` and a `label`, and maybe `disabled`. With a function or a signal, the list follows what it reads."},empty:{type:"string",initial:'"No matches"',text:"What the list says when nothing matches."},goneLabel:{type:"(text: string) => string",text:'What screen readers say when the field is left and its text was no option. Without it, "… is not an option".'},helper:{type:"string",text:"Help that is always there."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},placeholder:{type:"string",text:"An example of what to type. It goes away while typing."},inputMode:{type:'"text" | "numeric" | "decimal" | "tel" | "email" | "url" | "search"',text:"Which keys a phone shows."},enterKeyHint:{type:'"enter" | "done" | "go" | "next" | "previous" | "search" | "send"',text:"What the Enter key of a phone says."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether something has to be chosen. The label shows a star: say once in the form what it means."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};var Gd="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23c7d2fe'/%3E%3Ccircle cx='40' cy='31' r='15' fill='%234338ca'/%3E%3Cpath d='M10 80a30 28 0 0 1 60 0Z' fill='%234338ca'/%3E%3C/svg%3E";function Xr(){return a({class:"row"},()=>{de({name:"Ada Lovelace",src:Gd}),de({name:"Grace Hopper"}),de({name:"Alan Turing",src:"/no-such-picture.jpg"})})}function eo(){return a({class:"row"},()=>{de({name:"Katherine Johnson",size:"small"}),de({name:"Katherine Johnson"}),de({name:"Katherine Johnson",size:"large"})})}function to(){return a({class:"row"},()=>{de({name:"Margaret Hamilton",decorative:!0}),b("Margaret Hamilton")})}var $s={slug:"avatar",name:"Avatar",intro:"A person as a round picture, or the first letters of their name.",sections:[{id:"basic",title:"Basic avatar",file:"avatar/basic",demo:Xr,text:"Without a picture, or when it does not load, the first letters of the name show. The same name always has the same color."},{id:"sizes",title:"Sizes",file:"avatar/sizes",demo:eo,text:"Small, medium and large."},{id:"beside",title:"Next to the name",file:"avatar/beside",demo:to,text:"With `decorative`, screen readers say the name once."}],props:{name:{type:"string",required:!0,text:"Whose it is. It is the picture's text for screen readers."},src:{type:"string",text:"The address of a picture."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"Its size."},decorative:{type:"boolean",initial:"false",text:"Whether the name is next to it already."}}};function io(){let e=o(u(3));return a({class:"row"},()=>{Tt({count:e,label:(t)=>t===1?"1 unread message":`${t} unread messages`},()=>v({label:"Inbox",variant:"outlined",onclick:()=>e.value=0})),v({label:"Get a message",variant:"text",onclick:()=>e.value++})})}function ro(){return a({class:"row"},()=>{Tt({count:250,label:(e)=>`${e} points`,color:"primary"},()=>de({name:"Ada Lovelace"})),Tt({count:1,label:()=>"online",color:"success",dot:!0},()=>de({name:"Grace Hopper"}))})}var Ds={slug:"badge",name:"Badge",intro:"A small number on the corner of something.",sections:[{id:"basic",title:"Basic badge",file:"badge/basic",demo:io,text:"`label` says what is counted, for screen readers. At 0 the badge is gone."},{id:"max",title:"Large numbers, and a dot",file:"badge/max",demo:ro,text:"After `max` it shows a plus. `dot` shows no number at all; the label still says what it means."}],props:{count:{type:"number | Signal<number>",required:!0,text:"How many. At 0 the badge is gone."},label:{type:"(count: number) => string",required:!0,text:"What is counted, for screen readers."},max:{type:"number",initial:"99",text:"The highest number it shows."},dot:{type:"boolean",initial:"false",text:"A dot in place of the number."},color:{type:"Color",initial:'"error"',text:"Its color."}}};var Ji=(e)=>()=>{D({ariaHidden:!0,width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},()=>{j({d:e})})};function oo(){return a({class:"foot-bar"},()=>{Rr({label:"Example",links:[{label:"Home",href:"#/bottom-navigation",icon:Ji("M4 11l8-7 8 7v9h-5v-6H9v6H4z"),current:!0},{label:"Search",href:"#/bottom-navigation",icon:Ji("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4")},{label:"Saved",href:"#/bottom-navigation",icon:Ji("M6 4h12v16l-6-4-6 4z")},{label:"Account",href:"#/bottom-navigation",icon:Ji("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20c1-4 4-5 8-5s7 1 8 5")}]})})}var Hs={slug:"bottom-navigation",name:"Bottom Navigation",intro:"The main pages, where a thumb gets to them.",imports:["BottomNavigation"],sections:[{id:"basic",title:"Basic bottom navigation",file:"bottom-navigation/basic",demo:oo,text:"Three to five pages, each with an icon and a word. Put it last in `body()`, outside of `main()`, and make it `sticky` to keep it in view. On a wide window, use an App Bar. When a page has both, give them different names."}],props:{links:{type:"readonly BottomNavigationLink[]",required:!0,text:"The main pages: three to five."},sticky:{type:"boolean",initial:"false",text:"Whether it stays at the bottom of the window while the page scrolls."},label:{type:"string",initial:"Main",text:"What the links are, for screen readers."}},also:[{name:"BottomNavigationLink",props:{label:{type:"string",required:!0,text:"What the page is called, in a word."},href:{type:"string",required:!0,text:"Its address."},icon:{type:"() => void",required:!0,text:"Draws its icon, 24 by 24 pixels. Screen readers skip it."},current:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it is the page people are on."}}}]};function ao(){return a({class:"row"},()=>{vi({pages:[{label:"Components",href:"#/"},{label:"Navigation",href:"#/#navigation"}],current:"Breadcrumbs"})})}var zs={slug:"breadcrumbs",name:"Breadcrumbs",intro:"Where a page is in a site.",sections:[{id:"basic",title:"Basic breadcrumbs",file:"breadcrumbs/basic",demo:ao,text:"Links to the pages above this one, from the top, and then the name of this one."}],props:{pages:{type:"{ label: string; href: string }[]",required:!0,text:"The pages above this one, from the top."},current:{type:"string",required:!0,text:"What this page is called."},label:{type:"string",initial:'"Breadcrumbs"',text:"What the links are, for screen readers."}}};function no(){return a({class:"row"},()=>{v({label:"Publish",onclick:()=>console.log("publish")}),v({label:"Save draft",variant:"outlined",onclick:()=>console.log("save draft")}),v({label:"Discard",variant:"text",onclick:()=>console.log("discard")})})}function so(){let e=o(u(0));return a({class:"row"},()=>{v({label:"Add one",onclick:()=>e.value++}),b(o(()=>`Pressed ${e.value} times`),{role:"status"})})}function lo(){return a({class:"row"},()=>{v({label:"Save",onclick:()=>console.log("save")}),v({label:"Cancel",color:"neutral",onclick:()=>console.log("cancel")}),v({label:"Approve",color:"success",onclick:()=>console.log("approve")}),v({label:"Pause",color:"warning",onclick:()=>console.log("pause")}),v({label:"Delete",color:"error",onclick:()=>console.log("delete")})})}function uo(){return a({class:"row"},()=>{v({label:"Small",size:"small",onclick:()=>console.log("small")}),v({label:"Medium",onclick:()=>console.log("medium")}),v({label:"Large",size:"large",onclick:()=>console.log("large")})})}var Rs=(e)=>D({ariaHidden:!0,width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2},()=>{j({d:e})});function co(){return a({class:"row"},()=>{v({label:"Delete",variant:"outlined",color:"error",startIcon:()=>Rs("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"),onclick:()=>console.log("delete")}),v({label:"Send",endIcon:()=>Rs("M4 12h16m-6-6 6 6-6 6"),onclick:()=>console.log("send")})})}function fo(){let e=o(u(!1)),t=o(u("")),i=()=>{t.value="",e.value=!0,setTimeout(()=>{e.value=!1,t.value="Saved"},2e3)};return a({class:"row"},()=>{v({label:"Save",loading:e,loadingLabel:"Saving",onclick:i}),b(t,{role:"status"})})}function po(){return a({class:"row"},()=>{v({label:"Publish",disabled:!0}),v({label:"Save draft",variant:"outlined",disabled:!0}),v({label:"Discard",variant:"text",disabled:!0})})}var Ns={slug:"button",name:"Button",intro:"Something to press that does something: save, send, delete.",sections:[{id:"variants",title:"Basic button",file:"button/variants",demo:no,text:"Three variants, from the most to the least prominent. Use `contained` for the main action on a page, and `outlined` or `text` for the ones next to it."},{id:"click",title:"Handling clicks",file:"button/click",demo:so,text:"Pass what a press does as `onclick`. It works with the mouse, the keyboard and touch."},{id:"colors",title:"Color",file:"button/colors",demo:lo,text:"The color says what kind of action it is. Not everyone sees it, so let the label say it too."},{id:"sizes",title:"Sizes",file:"button/sizes",demo:uo,text:"The smallest is still 32 pixels high, which is easy to hit with a finger."},{id:"icons",title:"With icons",file:"button/icons",demo:co,text:"An icon goes before or after the label. It is decoration, so screen readers skip it."},{id:"loading",title:"Loading",file:"button/loading",demo:fo,text:"While `loading` is true, the button shows a spinner and ignores presses. It keeps the focus, so nobody using a keyboard loses their place. Screen readers say `loadingLabel`; say yourself how it went."},{id:"disabled",title:"Disabled",file:"button/disabled",demo:po,text:"For an action that isn't possible right now. Say why nearby: a disabled button can't explain itself."}],props:{label:{type:"string | Signal<string>",required:!0,text:"What the button says. It is also its name for screen readers."},onclick:{type:"(event: MouseEvent) => void",text:"What a press does. Not needed for a submit button in a form."},variant:{type:'"contained" | "outlined" | "text"',initial:'"contained"',text:"How much it stands out."},color:{type:'"primary" | "neutral" | "success" | "warning" | "error"',initial:'"primary"',text:"What kind of action it is."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"How big it is."},type:{type:'"button" | "submit" | "reset"',initial:'"button"',text:"What it does in a form."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be pressed."},loading:{type:"Signal<boolean>",text:"While true it shows a spinner and ignores presses, and keeps the focus."},loadingLabel:{type:"string",initial:'"Loading"',text:"What screen readers say when loading turns true."},startIcon:{type:"() => void",text:"Draws an icon before the label."},endIcon:{type:"() => void",text:"Draws an icon after the label."},fullWidth:{type:"boolean",initial:"false",text:"As wide as what it is in."}}};function ho(){return Ct({title:"Weekly report",subtitle:"Sent every Monday",level:3,actions:()=>{v({label:"Send it now",size:"small",onclick:()=>console.log("sent")}),v({label:"Pause",size:"small",variant:"text",onclick:()=>console.log("paused")})}},()=>{b("Visits, sales and returns of the past seven days.")})}var Fs=(e,t)=>D({ariaHidden:!0,viewBox:"0 0 320 140"},()=>{Dr({width:320,height:140,fill:e}),j({d:"M0 140 90 50l60 60 60-80 110 110Z",fill:t})});function mo(){return a({class:"tiles"},()=>{Ct({title:"Mountains",href:"#/card",level:3,media:()=>Fs("#c7d2fe","#4f46e5")},()=>{b("Four days of walking.")}),Ct({title:"Red hills",href:"#/card",level:3,media:()=>Fs("#fde68a","#b45309")},()=>{b("Two days by bike.")})})}var Gs={slug:"card",name:"Card",intro:"One thing among others: a product, a person, an article.",sections:[{id:"basic",title:"Basic card",file:"card/basic",demo:ho,text:"A title, a line below it, content, and buttons at the bottom."},{id:"link",title:"A card that is a link",file:"card/link",demo:mo,text:"With `href`, the whole card can be clicked, and screen readers find one link, named by the title."}],props:{title:{type:"string",required:!0,text:"What the card is about."},subtitle:{type:"string",text:"A line below the title."},level:{type:"2 | 3 | 4",initial:"2",text:"Which heading the title is: one below the heading the cards are under."},href:{type:"string",text:"Where the title leads. The whole card can then be clicked."},media:{type:"() => void",text:"Draws a picture across the top."},actions:{type:"() => void",text:"Draws buttons at the bottom."}}};function bo(){let e=o(u(!0)),t=o(u(!1));return a({class:"stack"},()=>{ie({label:"News about the product",checked:e}),ie({label:"Offers from partners",checked:t})})}function go(){let e=o(u(!0)),t=o(u(!1));return a({class:"stack"},()=>{ie({label:"Everything",checked:o(()=>e.value&&t.value),indeterminate:o(()=>e.value!==t.value),onchange:(i)=>Qe(()=>{e.value=i,t.value=i})}),ie({label:"Photos",checked:e}),ie({label:"Videos",checked:t})})}function xo(){let e=o(u(!1)),t=o(u(!1)),i=o(()=>t.value&&!e.value?"Agree to the terms to go on.":"");return We({class:"stack",noValidate:!0,onsubmit:(r)=>{r.preventDefault(),t.value=!0}},()=>{ie({label:"I agree to the terms",checked:e,required:!0,helper:"You can read them first.",error:i}),v({label:"Go on",type:"submit"}),b(o(()=>t.value&&e.value?"Thank you.":""),{role:"status"})})}function vo(){return a({class:"stack"},()=>{ie({label:"Required for the site to work",checked:o(u(!0)),disabled:!0}),ie({label:"Not available in your country",checked:o(u(!1)),disabled:!0})})}var qs={slug:"checkbox",name:"Checkbox",intro:"A box to check: for a choice in a form, or several from a list.",sections:[{id:"basic",title:"Basic checkbox",file:"checkbox/basic",demo:bo,text:"Pass a signal as `checked`: the box shows it and writes it. A click on the text checks the box too."},{id:"all",title:"Some of them checked",file:"checkbox/all",demo:go,text:"A box that stands for several others shows a dash while only some are checked. What it shows is computed, so it says with `onchange` what a press does."},{id:"error",title:"Help and errors",file:"checkbox/error",demo:xo,text:"Help is always there. An error comes up below the box, and screen readers say it with the box."},{id:"disabled",title:"Disabled",file:"checkbox/disabled",demo:vo,text:"For a choice that can't be made here. Say why in the label."}],props:{label:{type:"string",required:!0,text:"What is on or off."},checked:{type:"WritableSignal<boolean> | Signal<boolean>",required:!0,text:"Whether it is checked. The box writes it, unless there is an onchange."},onchange:{type:"(checked: boolean) => void",text:"What a change does, when checked is computed from something else."},indeterminate:{type:"Signal<boolean>",text:"While true it shows a dash."},helper:{type:"string",text:"Help that is always there, below it."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether the form can't be sent without it. The label shows a star: say once in the form what it means."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function yo(){let e=o({toppings:["cheese"]},"toppings");return a({class:"stack"},()=>{ft({label:"Toppings",value:()=>e.toppings,onchange:(t)=>e.toppings=t,options:[{value:"cheese",label:"Cheese"},{value:"olives",label:"Olives"},{value:"mushrooms",label:"Mushrooms (sold out)",disabled:!0}]}),b({role:"status",textContent:o(()=>`€${(9+e.toppings.length*1.5).toFixed(2)}`)})})}function wo(){let e=o({days:["sat","sun"]},"days");return a({class:"stack"},()=>{ft({label:"Days",value:()=>e.days,onchange:(t)=>e.days=t,row:!0,options:[{value:"fri",label:"Friday"},{value:"sat",label:"Saturday"},{value:"sun",label:"Sunday"}]})})}function ko(){let e=o({ways:[]},"ways"),t=o(u(!1)),i=o(()=>t.value&&e.ways.length===0?"Choose at least one way to reach you.":"");return We({class:"stack",noValidate:!0,onsubmit:(r)=>{r.preventDefault(),t.value=!0}},()=>{ft({label:"How can we reach you?",helper:"Choose at least one.",error:i,value:()=>e.ways,onchange:(r)=>e.ways=r,options:[{value:"email",label:"By email"},{value:"phone",label:"By phone"},{value:"post",label:"By post"}]}),v({label:"Go on",type:"submit"}),b({role:"status",textContent:o(()=>t.value&&e.ways.length>0?"Thank you.":"")})})}var js={slug:"checkbox-group",name:"Checkbox Group",intro:"Any number of choices from a few.",sections:[{id:"basic",title:"Basic checkbox group",file:"checkbox-group/basic",demo:yo,text:"An array can't be in a signal of its own, so keep it in a store: `value` reads it, and `onchange` writes it. For exactly one choice, use a Radio Group."},{id:"row",title:"In a row",file:"checkbox-group/row",demo:wo,text:"Next to each other, when the labels are short."},{id:"error",title:"With an error",file:"checkbox-group/error",demo:ko,text:"Nothing in a browser says that a group needs at least one. Say it in `helper`, and in `error` when the form is sent."}],props:{label:{type:"string",required:!0,text:"What to choose. Screen readers say it before the options."},value:{type:"() => readonly T[]",required:!0,text:"Reads the values of the checked options."},onchange:{type:"(value: T[]) => void",required:!0,text:"Keeps them after a change."},options:{type:"readonly Option<T>[]",required:!0,text:"What there is to choose from: a `value`, a `label`, and maybe `disabled`."},row:{type:"boolean",initial:"false",text:"Next to each other instead of below."},helper:{type:"string",text:"Help that is always below it."},error:{type:"string | Signal<string>",text:"What is wrong. Empty while nothing is."},name:{type:"string",text:"Its name in a form that is sent: one entry for each checked option."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether none of it can be changed now."}}};function So(){return a({class:"row"},()=>{Ge({label:"Draft"}),Ge({label:"New",color:"primary"}),Ge({label:"Paid",color:"success"}),Ge({label:"Due soon",color:"warning"}),Ge({label:"Overdue",color:"error"})})}function To(){let e=o({on:["Vegan","Open now","Near me"]},"on");return a({class:"row"},()=>{ne({class:"row",ariaLabel:"Filters"},()=>{Ce(()=>e.on,(t)=>{N(()=>{Ge({label:t,color:"primary",onremove:()=>e.on=e.on.filter((i)=>i!==t)})})})}),a({role:"status"},()=>{X(()=>e.on.length===0,()=>b("No filters: every restaurant shows."))})})}var Vs={slug:"chip",name:"Chip",intro:"A word or two about something.",sections:[{id:"colors",title:"Colors",file:"chip/colors",demo:So,text:"For a tag or a status. Say what the color says in words too: a color does not reach everyone."},{id:"remove",title:"Removing one",file:"chip/remove",demo:To,text:"With `onremove` it has a button. Put several in a list; when one is removed, the focus goes to the next."}],props:{label:{type:"string",required:!0,text:"What it says."},color:{type:"Color",initial:'"neutral"',text:"Its color."},icon:{type:"() => void",text:"Draws an icon before the label."},onremove:{type:"() => void",text:"Takes it away. With it, the chip has a button."},removeLabel:{type:"string",text:'What that button is called. Without it, "Remove" and the label.'}}};var qd=864e5;function Co(){let e=o(u("2027-04-02")),t=o(u("2027-04-05")),i=o(()=>(Date.parse(t.value)-Date.parse(e.value))/qd);return a({class:"stack"},()=>{_e({label:"Arrival",value:e}),_e({label:"Leaving",value:t,min:e}),b({role:"status",textContent:o(()=>i.value>0?`Nights: ${i.value}`:"")})})}function Po(){return a({class:"stack"},()=>{_e({label:"Wake me at",type:"time",value:o(u("07:30"))}),_e({label:"The call starts",type:"datetime-local",value:o(u("2027-04-02T14:00")),helper:"Your own time."})})}var Us="2027-04-01";function Mo(){let e=o(u("2027-03-12")),t=o(()=>{if(e.value==="")return"Enter the whole date.";return e.value<Us?"We open on 1 April. Choose a later day.":""});return a({class:"stack"},()=>{_e({label:"Day of your visit",value:e,min:Us,required:!0,error:t})})}var _s={slug:"date-field",name:"Date Field",intro:"A day, a time, or both.",sections:[{id:"basic",title:"Basic date field",file:"date-field/basic",demo:Co,text:"The browser's own field: it writes dates the way people are used to, and opens the calendar their device has. The signal holds `2027-04-02`, whatever the field shows. `min` can follow another date."},{id:"time",title:"A time",file:"date-field/time",demo:Po,text:"`type` makes it a time, or a day with a time."},{id:"error",title:"With an error",file:"date-field/error",demo:Mo,text:"`min` and `max` limit the calendar, not what is typed. Check the value and say in `error` what to change. Dates written like this compare as text."}],props:{label:{type:"string",required:!0,text:"Which day or time it is about. It is the field's name for screen readers."},value:{type:"WritableSignal<string>",required:!0,text:"The date as `2027-03-31`. Empty while there is none, or only a part of it."},type:{type:'"date" | "time" | "datetime-local"',initial:'"date"',text:"Whether it is a day, a time, or both."},min:{type:"string | Signal<string>",text:"The first one the calendar offers, written like `value`."},max:{type:"string | Signal<string>",text:"The last one the calendar offers, written like `value`."},helper:{type:"string",text:"Help that is always below it."},error:{type:"string | Signal<string>",text:"What is wrong. Empty while nothing is."},autocomplete:{type:'"bday" | "off"',text:"`bday` when it is the user's own birthday: the browser can fill it in."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether it has to be filled in. The label shows a star."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function Eo(){let e=o(u(!1));return a(()=>{v({label:"Delete the album…",variant:"outlined",color:"error",onclick:()=>e.value=!0}),yi({title:"Delete the album?",open:e,actions:()=>{v({label:"Keep it",variant:"text",color:"neutral",onclick:()=>e.value=!1}),v({label:"Delete",color:"error",onclick:()=>e.value=!1})}},()=>{b("Its 24 photos are deleted too. You can't undo this.")})})}function Lo(){let e=o(u(!1)),t=o(u("Summer")),i=o(u(""));return a({class:"row"},()=>{b(o(()=>`Album: ${t.value}`),{role:"status"}),v({label:"Rename…",variant:"outlined",onclick:()=>{i.value=t.value,e.value=!0}}),yi({title:"Rename the album",open:e},()=>{We({class:"stack",onsubmit:(r)=>{r.preventDefault(),t.value=i.value,e.value=!1}},()=>{ue({label:"Name",value:i,required:!0}),v({label:"Rename",type:"submit"})})})})}var Ys={slug:"dialog",name:"Dialog",intro:"A window over the page that has to be answered or closed first.",sections:[{id:"confirm",title:"Asking first",file:"dialog/confirm",demo:Eo,text:"Set the signal to true to open it. The focus goes in, stays in, and returns to the button that opened it. Escape and a click outside close it. Name the buttons after what they do, not Yes and No."},{id:"form",title:"With a form",file:"dialog/form",demo:Lo,text:"Any content goes in the second argument. Without `actions` there is a button that closes it, as not everyone has an Escape key."}],props:{title:{type:"string",required:!0,text:"What it is about or asks. It is the dialog's name for screen readers."},open:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is open. Closing it turns the signal false."},actions:{type:"() => void",text:"Draws the buttons at the bottom. Put the one that changes nothing first: it gets the focus. Without them, the dialog has a button that closes it."},closeLabel:{type:"string",initial:'"Close"',text:"What that button is called."}}};function Ao(){return a({class:"stack"},()=>{b("We open at nine, also on Sundays."),rt(),b("The kitchen closes an hour before we do.")})}function Wo(){return a({class:"stack"},()=>{v({label:"Sign in with a passkey",fullWidth:!0,onclick:()=>{}}),rt({label:"or"}),v({label:"Send me a link",variant:"outlined",fullWidth:!0,onclick:()=>{}})})}function Io(){return a({class:"row"},()=>{p("3 nights"),rt({vertical:!0}),p("2 guests"),rt({vertical:!0}),p("Breakfast")})}var Ks={slug:"divider",name:"Divider",intro:"A line between two parts.",sections:[{id:"basic",title:"Basic divider",file:"divider/basic",demo:Ao,text:"Where a heading starts the next part, no line is needed. Between the items of a List, use its `dividers`."},{id:"label",title:"With a word",file:"divider/label",demo:Wo,text:"The word is part of the page, and screen readers read it."},{id:"vertical",title:"From top to bottom",file:"divider/vertical",demo:Io,text:"`vertical` is for things in a row. It is as high as they are."}],props:{label:{type:"string",text:"A word or two in the middle of the line."},vertical:{type:"boolean",initial:"false",text:"From top to bottom, between things in a row (`display: flex`)."}}};var jd=[{href:"#/accordion",name:"Accordion"},{href:"#/table",name:"Table"},{href:"#/tabs",name:"Tabs"}];function Bo(){let e=o(u(!1));return a({class:"row"},()=>{v({label:"Open the menu",onclick:()=>e.value=!0}),ct({title:"Pages",open:e},()=>{we({ariaLabel:"Pages"},()=>{ne({class:"drawer-links"},()=>{for(let t of jd)N(()=>{V(t.href,t.name,{onclick:()=>e.value=!1})})})})})})}var Vd=[{side:"left",label:"Left"},{side:"top",label:"Top"},{side:"bottom",label:"Bottom"},{side:"right",label:"Right"}];function Oo(){return a({class:"row"},()=>{for(let{side:e,label:t}of Vd){let i=o(u(!1));v({label:t,variant:"outlined",onclick:()=>i.value=!0}),ct({title:`From the ${e}`,side:e,open:i},()=>b("Escape or a click outside closes it."))}})}function $o(){let e=o(u(!1)),t=o(u(!0)),i=o(u(40));return a({class:"row"},()=>{v({label:"Filters",variant:"outlined",color:"neutral",onclick:()=>e.value=!0}),b(o(()=>`Up to €${i.value}${t.value?", in stock":""}`)),ct({title:"Filters",side:"right",open:e},()=>{a({class:"stack"},()=>{ie({label:"In stock",checked:t}),Je({label:"Highest price",value:i}),v({label:"Show lamps",onclick:()=>e.value=!1})})})})}var Js={slug:"drawer",name:"Drawer",intro:"A panel that comes in from an edge of the window.",sections:[{id:"basic",title:"Basic drawer",file:"drawer/basic",demo:Bo,text:"Set the signal to true to open it. The focus goes in, stays in, and returns to the button that opened it. Its close button, Escape and a click outside close it. A link to another page has to close it too."},{id:"sides",title:"Which side",file:"drawer/sides",demo:Oo,text:"`side` is the edge it comes from."},{id:"filters",title:"With fields",file:"drawer/filters",demo:$o,text:"Any content goes in the second argument."}],props:{title:{type:"string",required:!0,text:"What is in it. It is the drawer's name for screen readers."},open:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is open. Closing it turns the signal false."},side:{type:'"left" | "right" | "top" | "bottom"',initial:'"left"',text:"The edge of the window it comes from."},closeLabel:{type:"string",initial:'"Close"',text:"What its close button is called."}}};function Do(){let e=wi();return a({class:"stack"},()=>{ki({label:"Your letter",files:e,accept:".pdf",helper:"As a PDF."})})}var Ud=5e6;function Ho(){let e=wi(),t=o(u("")),i=o(()=>{let n=e.all.find((l)=>!l.type.startsWith("image/"));if(n)return`${n.name} isn't a picture. Take it away.`;let s=e.all.find((l)=>l.size>Ud);return s?`${s.name} is larger than 5 MB. Take it away.`:""}),r=()=>{t.value=`Photos sent: ${e.all.length}`,e.set([])};return a({class:"stack"},()=>{ki({label:"Photos",files:e,accept:"image/*",multiple:!0,error:i,helper:"5 MB each at most."}),v({label:"Send",disabled:o(()=>e.all.length===0||i.value!==""),onclick:r}),b({role:"status",textContent:t})})}var Zs={slug:"file-field",name:"File Field",intro:"Files from someone's device.",imports:["FileField","createFiles"],sections:[{id:"basic",title:"One file",file:"file-field/basic",demo:Do,text:"A press on the box opens the browser's window, and a file can be dropped on it. `createFiles()` holds what was chosen. Don't keep files in a store of your own: it wraps them, and a wrapped file can't be read or sent."},{id:"several",title:"Several files",file:"file-field/several",demo:Ho,text:"With `multiple`, the next ones are added. `accept` only says what the window shows at first, so check the files yourself, here and on your server."}],props:{label:{type:"string",required:!0,text:"What to choose. It is part of the field's name for screen readers."},files:{type:"Files",required:!0,text:"What holds the chosen files, from `createFiles()`: `files.all` reads them, and `files.set([])` empties it."},accept:{type:"string",text:"Which files the window shows at first: `image/*`, `.pdf,.docx`. It doesn't check them."},multiple:{type:"boolean",initial:"false",text:"Whether it takes more than one."},chooseLabel:{type:"string",initial:"Choose a file or drop it here",text:"What is written in the box."},removeLabel:{type:"(name: string) => string",initial:"Remove photo.jpg",text:"What the button that takes a file away is called."},helper:{type:"string",text:"Help that is always below it."},error:{type:"string | Signal<string>",text:"What is wrong. Empty while nothing is."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether there has to be one. The label shows a star."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function zo(){return a({class:"stack"},()=>{b(()=>{p("You can cancel for free until two days before. See "),Me({label:"how to cancel",href:"#/link"}),p(".")})})}function Ro(){return a({class:"row"},()=>{Me({label:"Plan a trip",href:"#/link",variant:"contained"}),Me({label:"See all trips",href:"#/link",variant:"outlined"}),Me({label:"Prices",href:"#/link",variant:"text",color:"neutral"})})}function No(){return a({class:"row"},()=>{Me({label:"Fia's documentation",href:"https://o-sofos.github.io/fia/",newTab:!0})})}var Qs={slug:"link",name:"Link",intro:"Words that lead somewhere.",sections:[{id:"basic",title:"In text",file:"link/basic",demo:zo,text:"It is underlined, so that nobody needs an eye for colors to find it. Its words say where it leads, also without the sentence around them."},{id:"button",title:"Like a button",file:"link/button",demo:Ro,text:"`variant` makes it look like a Button. It still is a link: people can copy it or open it in a new tab. For something that happens on the page, use a Button."},{id:"new-tab",title:"In a new tab",file:"link/new-tab",demo:No,text:"An arrow shows it, and screen readers say it. Use it only where leaving the page would lose something: the Back button doesn't work in a new tab."}],props:{label:{type:"string | Signal<string>",required:!0,text:"What it leads to, in words that make sense on their own."},href:{type:"string",required:!0,text:"The address."},variant:{type:'"inline" | "contained" | "outlined" | "text"',initial:'"inline"',text:"Underlined words, or a button."},color:{type:'"primary" | "neutral" | "success" | "warning" | "error"',initial:'"primary"',text:"Its color."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"Its size, when it looks like a button."},newTab:{type:"boolean",initial:"false",text:"Whether it opens in a new tab."},newTabLabel:{type:"string",initial:'"opens in a new tab"',text:"What screen readers say after the label then."}}};var _d=[{name:"Ada Lovelace",does:"Mathematician"},{name:"Grace Hopper",does:"Wrote the first compiler"},{name:"Hedy Lamarr",does:"Actor and inventor"}];function Fo(){return a({class:"stack"},()=>{Ye({label:"People"},()=>{for(let{name:e,does:t}of _d)De({label:e,text:t,start:()=>de({name:e,decorative:!0})})})})}function Go(){return we({class:"stack",ariaLabel:"Account"},()=>{Ye({},()=>{De({label:"Profile",href:"#/list",current:!0}),De({label:"Security",href:"#/list"}),De({label:"Payments",href:"#/list",text:"Your card ends soon"})})})}var Yd=()=>{D({ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",fill:"currentColor"},()=>{for(let e of[5,12,19])Ne({cx:12,cy:e,r:2})})};function qo(){let e=o({songs:["Gota d'água","La Javanaise","Dindi"]},"songs"),t=o(u(""));return a({class:"stack"},()=>{Ye({label:"Songs",dividers:!0},()=>{Ce(()=>e.songs,(i)=>{De({label:i,onclick:()=>t.value=i,end:()=>{He({label:`More about ${i}`,icon:Yd,items:[{label:`Move ${i} to the top`,onclick:()=>e.songs=[i,...e.songs.filter((r)=>r!==i)]}]})}})})}),b({role:"status",textContent:o(()=>t.value===""?"":`Playing ${t.value}`)})})}var Xs={slug:"list",name:"List",intro:"Things below each other.",sections:[{id:"basic",title:"Basic list",file:"list/basic",demo:Fo,text:"A `ListItem` for each thing. `text` is a second line, and `start` draws an icon or an Avatar."},{id:"links",title:"Links",file:"list/links",demo:Go,text:"With `href`, all of an item is a link. `current` marks the page people are on. Put the pages of a site in a `nav` with a name."},{id:"actions",title:"Things to press",file:"list/actions",demo:qo,text:"With `onclick`, all of an item is a button. What `end` draws is next to it and not in it, so it can have a button of its own. `dividers` draws lines between the items."}],props:{label:{type:"string",text:"What is in it, for screen readers. Not needed right below a heading that says it."},dividers:{type:"boolean",initial:"false",text:"Whether there is a line between the items."}},also:[{name:"ListItem",props:{label:{type:"string | Signal<string>",required:!0,text:"What it is."},text:{type:"string | Signal<string>",text:"A second line about it."},start:{type:"() => void",text:"Draws an icon or an Avatar before the label. Screen readers skip it."},end:{type:"() => void",text:"Draws what belongs to it at the end, such as a button."},href:{type:"string",text:"Where it leads. All of it is a link then."},current:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it is the page people are on. Only with `href`."},onclick:{type:"() => void",text:"What a press does. All of it is a button then."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be pressed. Only with `onclick`."}}}]};function jo(){let e=o(u("Nothing yet"));return a({class:"row"},()=>{He({label:"File",items:[{label:"Rename",onclick:()=>e.value="Renamed"},{label:"Make a copy",onclick:()=>e.value="Copied"},{label:"Delete",color:"error",onclick:()=>e.value="Deleted"}]}),b(e,{role:"status"})})}var Kd=()=>D({ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",fill:"currentColor"},()=>{for(let e of[5,12,19])Ne({cx:12,cy:e,r:2})});function Vo(){return a({class:"row"},()=>{b("Summer in Lisbon"),He({label:"More about Summer in Lisbon",icon:Kd,items:[{label:"Share",onclick:()=>console.log("share")},{label:"Download",onclick:()=>console.log("download")}]})})}function Uo(){return a({class:"row"},()=>{He({label:"More components",variant:"contained",color:"primary",items:[{label:"Dialog",href:"#/dialog"},{label:"Accordion",href:"#/accordion"},{label:"Tabs",href:"#/tabs"}]})})}function _o(){let e=o(u(!1));return a({class:"row"},()=>{ie({label:"Something is copied",checked:e}),He({label:"Edit",items:[{label:"Copy",onclick:()=>e.value=!0},{label:"Paste",disabled:o(()=>!e.value),onclick:()=>console.log("paste")}]})})}var el={slug:"menu",name:"Menu",intro:"A button that opens a list of things to do.",sections:[{id:"basic",title:"Basic menu",file:"menu/basic",demo:jo,text:"The arrow keys, Home, End and the first letter of a line move in it. Escape closes it and returns to the button. To choose a value, use a Select."},{id:"icon",title:"Behind an icon",file:"menu/icon",demo:Vo,text:"`icon` takes the place of the label, which is then the button's name for screen readers. In a list, say which item it is about."},{id:"links",title:"Links",file:"menu/links",demo:Uo,text:"A line with an `href` leads to a page, and opens in a new tab like any link."},{id:"disabled",title:"Disabled lines",file:"menu/disabled",demo:_o,text:"A line that can't be used now stays in the menu, so people know that it exists."}],props:{label:{type:"string",required:!0,text:"What the button says, or its name for screen readers when it has an icon."},items:{type:"MenuItem[]",required:!0,text:'The lines: a `label` with an `onclick` or an `href`, and maybe an `icon`, `disabled` and `color: "error"`.'},icon:{type:"() => void",text:"Draws an icon in place of the label."},variant:{type:'"contained" | "outlined" | "text"',initial:'"outlined"',text:'How much the button stands out. With an icon, the default is "text".'},color:{type:"Color",initial:'"neutral"',text:"The button's color."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"The button's size."}}};function Yo(){let e=o(u(2));return a({class:"stack"},()=>{qe({label:"Guests",value:e,min:1,max:8}),b(o(()=>e.value===void 0?"How many are you?":`€${e.value*30} a night`))})}function Ko(){return a({class:"stack"},()=>{qe({label:"Weight in kg",value:o(u(1.5)),min:0,step:.1}),qe({label:"Temperature in °C",value:o(u(-2)),step:.5})})}function Jo(){let e=o(u(12)),t=o(()=>{if(e.value===void 0)return"Enter how many nights you stay.";return e.value<1||e.value>10?"You can stay for 1 to 10 nights.":""});return a({class:"stack"},()=>{qe({label:"Nights",value:e,min:1,max:10,error:t,required:!0,helper:"10 at most."})})}function Zo(){return a({class:"stack"},()=>{qe({label:"Seats",value:o(u(4)),disabled:!0,helper:"Your plan has 4. Change the plan to get more."})})}var tl={slug:"number-field",name:"Number Field",intro:"An exact number, typed or stepped.",sections:[{id:"basic",title:"Basic number field",file:"number-field/basic",demo:Yo,text:"Type it, or use the buttons or the arrow keys. The signal holds the number, and `undefined` while the field is empty."},{id:"decimals",title:"Steps",file:"number-field/decimals",demo:Ko,text:"`step` is how far one press goes. Say the unit in the label."},{id:"error",title:"Errors",file:"number-field/error",demo:Jo,text:"It doesn't change what someone typed: a number that changes by itself is easy to miss. Check it, and say in `error` what fits."},{id:"disabled",title:"Disabled",file:"number-field/disabled",demo:Zo,text:"Say why, or how to change it, in `helper`."}],props:{label:{type:"string",required:!0,text:"What to count or measure, with its unit. It is the field's name for screen readers."},value:{type:"WritableSignal<number | undefined>",required:!0,text:"The number, or `undefined` while the field is empty. It holds what is typed, also when that is out of range."},min:{type:"number",text:"The lowest the buttons and the arrow keys go to."},max:{type:"number",text:"The highest the buttons and the arrow keys go to."},step:{type:"number",initial:"1",text:"How far one press goes, counted from `min`."},helper:{type:"string",text:"Help that is always there, such as the range."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},increaseLabel:{type:"string",text:'What the + button is called. Without it, "Increase" and the label.'},decreaseLabel:{type:"string",text:'What the − button is called. Without it, "Decrease" and the label.'},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether it has to be filled in. The label shows a star."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function Qo(){let e=o(u(1));return a({class:"stack middle"},()=>{b(o(()=>`Results ${e.value*10-9} to ${e.value*10}`),{role:"status"}),Ht({page:e,pages:12,label:"Pages of results"})})}var il=["Io","Europa","Ganymede","Callisto","Titan","Rhea","Triton"].map((e)=>({name:e,planet:e==="Triton"?"Neptune":["Titan","Rhea"].includes(e)?"Saturn":"Jupiter"})),Xo=3;function ea(){let e=o(u(1));return a({class:"stack middle"},()=>{Ze({caption:"Moons",rows:()=>il.slice((e.value-1)*Xo,e.value*Xo),columns:[{header:"Moon",cell:(t)=>t.name},{header:"Planet",cell:(t)=>t.planet}]}),Ht({page:e,pages:Math.ceil(il.length/Xo),label:"Pages of moons"})})}var rl={slug:"pagination",name:"Pagination",intro:"Buttons for the pages of something long.",sections:[{id:"basic",title:"Basic pagination",file:"pagination/basic",demo:Qo,text:"It writes the page to the signal, and you show that part. However many pages there are, the buttons stay in place."},{id:"table",title:"With a table",file:"pagination/table",demo:ea,text:"A Table shows the rows it gets, so give it those of one page. Sorting then works within that page."}],props:{page:{type:"WritableSignal<number>",required:!0,text:"The page people are on, from 1."},pages:{type:"number | Signal<number>",required:!0,text:"How many there are."},label:{type:"string",initial:'"Pages"',text:"What the pages are of, for screen readers."},previousLabel:{type:"string",initial:'"Previous"',text:"What the arrow back is called."},nextLabel:{type:"string",initial:'"Next"',text:"What the arrow on is called."},pageLabel:{type:"(page: number) => string",text:'What the button of a page is called. Without it, "Page 3".'}}};function ta(){let e=o(u(!0)),t=o(u(!1)),i=o(()=>Number(e.value)+Number(t.value));return a({class:"row"},()=>{Si({label:"Filters"},(r)=>{ie({label:"Open now",checked:e}),ie({label:"With a garden",checked:t}),v({label:"Done",size:"small",onclick:r})}),b({role:"status",textContent:o(()=>`Filters on: ${i.value}`)})})}var Jd=()=>{D({ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round"},()=>{j({d:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 16.8v.1"})})};function ia(){return a({class:"row"},()=>{b("City tax: €3"),Si({label:"About the city tax",icon:Jd,side:"right"},()=>{b("The city asks it of every guest, for each night. Children pay nothing."),Me({label:"The city's own page",href:"#/popover"})})})}var ol={slug:"popover",name:"Popover",intro:"A box next to its button.",sections:[{id:"basic",title:"Basic popover",file:"popover/basic",demo:ta,text:"The rest of the page still works while it is open. Tab goes from the button into the box; leaving it, Escape or a press outside closes it. What draws the box gets a function that closes it too."},{id:"help",title:"An explanation",file:"popover/help",demo:ia,text:"With an icon, the label is the button's name for screen readers. Unlike a Tooltip, a Popover works with a finger and can have links in it."}],props:{label:{type:"string",required:!0,text:"What the button says, or its name for screen readers when it has an icon."},icon:{type:"() => void",text:"Draws an icon in place of the label. Give it `ariaHidden: true`."},variant:{type:'"contained" | "outlined" | "text"',initial:'"outlined"',text:"How much the button stands out. With an icon it is `text`."},color:{type:"Color",initial:'"neutral"',text:"The button's color."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"The button's size."},side:{type:'"top" | "bottom" | "left" | "right"',initial:'"bottom"',text:"Where the box goes when there is room."}}};function ra(){let e=o(u(40));return a({class:"stack"},()=>{ot({label:"Uploading your photos",value:e}),v({label:"Send some more",variant:"outlined",onclick:()=>e.value=e.value===100?0:e.value+20})})}function oa(){return a({class:"stack"},()=>{ot({label:"Looking for flights"}),ot({label:"Saving",shape:"circle"})})}function aa(){return a({class:"row"},()=>{ot({label:"Lessons",shape:"circle",value:9,max:12,format:(e,t)=>`${e} of ${t}`})})}var al={slug:"progress",name:"Progress",intro:"How far something is that takes a while.",sections:[{id:"line",title:"Basic progress",file:"progress/line",demo:ra,text:"Say what is going on, and how far it is. Take it away when it is done, and say so, for example in a Snackbar."},{id:"unknown",title:"Nobody knows how long",file:"progress/unknown",demo:oa,text:"Without a `value` it moves until you take it away."},{id:"circle",title:"Circle",file:"progress/circle",demo:aa,text:'`shape: "circle"` is for small places. `format` says how far it is in other words than a percentage.'}],props:{label:{type:"string",required:!0,text:"What is going on. It is also its name for screen readers."},value:{type:"number | undefined | Signal<number | undefined>",text:"How far it is. Left out, nobody knows."},max:{type:"number",initial:"100",text:"What `value` is when it is done."},shape:{type:'"line" | "circle"',initial:'"line"',text:"What it looks like."},format:{type:"(value: number, max: number) => string",text:"How to say how far it is. Without it, as a percentage."},labelHidden:{type:"boolean",initial:"false",text:"Whether the label is for screen readers only."}}};function na(){let e=o(u("team"));return a({class:"stack"},()=>{Ke({label:"Plan",value:e,options:[{value:"free",label:"Free"},{value:"team",label:"Team"},{value:"company",label:"Company"}]}),b(o(()=>`You chose: ${e.value}`),{role:"status"})})}function sa(){let e=o(u("m"));return a({class:"stack"},()=>{Ke({label:"Size",value:e,row:!0,options:[{value:"s",label:"Small"},{value:"m",label:"Medium"},{value:"l",label:"Large"}]})})}function la(){let e=o(u("")),t=o(u(!1)),i=o(()=>t.value&&e.value===""?"Choose how you get it.":"");return We({class:"stack",noValidate:!0,onsubmit:(r)=>{r.preventDefault(),t.value=!0}},()=>{Ke({label:"Delivery",value:e,required:!0,helper:"Both are free.",error:i,options:[{value:"post",label:"By post"},{value:"shop",label:"In the shop"}]}),v({label:"Go on",type:"submit"}),b(o(()=>t.value&&e.value!==""?"Thank you.":""),{role:"status"})})}function da(){let e=o(u("post"));return a({class:"stack"},()=>{Ke({label:"Delivery",value:e,options:[{value:"post",label:"By post"},{value:"pickup",label:"Pick it up"},{value:"today",label:"Today (sold out)",disabled:!0}]})})}var nl={slug:"radio-group",name:"Radio Group",intro:"One choice from a few options, all in view.",sections:[{id:"basic",title:"Basic radio group",file:"radio-group/basic",demo:na,text:"The signal holds the value of the chosen option. Its type lists the values, so an option it can't hold doesn't compile. The arrow keys move between options."},{id:"row",title:"In a row",file:"radio-group/row",demo:sa,text:"For a few short options."},{id:"error",title:"Help and errors",file:"radio-group/error",demo:la,text:"Help is always there. An error comes up below the options, and screen readers say it with the group."},{id:"disabled",title:"Disabled options",file:"radio-group/disabled",demo:da,text:"An option that can't be chosen now stays in view. Say why in its label."}],props:{label:{type:"string",required:!0,text:"What to choose. Screen readers say it before the options."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen option."},options:{type:"readonly Option<T>[]",required:!0,text:"What there is to choose from: a value, a label, and whether it is disabled."},row:{type:"boolean",initial:"false",text:"Next to each other instead of below."},helper:{type:"string",text:"Help that is always there, below it."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},required:{type:"boolean",initial:"false",text:"Whether one has to be chosen. The label shows a star: say once in the form what it means."},name:{type:"string",text:"Its name in a form that is sent."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether none of it can be changed now."}}};var Zd=["","Bad","Not good","All right","Good","Great"];function ua(){let e=o(u(4));return a({class:"stack"},()=>{zt({label:"How was your stay?",value:e}),b({role:"status",textContent:o(()=>Zd[e.value]??"")})})}function ca(){return a({class:"stack"},()=>{b(()=>{Fr({value:4.3}),p(" 4.3 from 212 guests")})})}function fa(){let e=o(u(0)),t=o(u(!1)),i=o(()=>t.value&&e.value===0?"Choose 1 to 5 stars.":"");return We({class:"stack",noValidate:!0,onsubmit:(r)=>{r.preventDefault(),t.value=!0}},()=>{zt({label:"How was the food?",value:e,required:!0,error:i}),v({label:"Send",type:"submit"}),b({role:"status",textContent:o(()=>t.value&&e.value>0?"Thank you.":"")})})}var sl={slug:"rating",name:"Rating",intro:"How good something was, in stars.",sections:[{id:"basic",title:"Basic rating",file:"rating/basic",demo:ua,text:"They work like radio buttons: Tab goes to the chosen star, and the arrow keys choose another. With 0, none is chosen yet."},{id:"stars",title:"What others said",file:"rating/stars",demo:ca,text:"`Stars` only shows a number, also parts of a star. Write the number next to it: not everyone can count them."},{id:"error",title:"With an error",file:"rating/error",demo:fa,text:"Say what is missing when the form is sent, not before."}],props:{label:{type:"string",required:!0,text:"What to rate. Screen readers say it before the stars."},value:{type:"WritableSignal<number>",required:!0,text:"How many stars it got, from 1. With 0, none is chosen yet."},max:{type:"number",initial:"5",text:"How many stars there are."},starLabel:{type:"(stars: number) => string",initial:"4 stars",text:"What screen readers say for a star."},helper:{type:"string",text:"Help that is always below it."},error:{type:"string | Signal<string>",text:"What is wrong. Empty while nothing is."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether one has to be chosen. The label shows a star."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}},also:[{name:"Stars",props:{value:{type:"number | Signal<number>",required:!0,text:"How many stars it got. Parts of one show too."},max:{type:"number",initial:"5",text:"How many there are."},label:{type:"(value: number, max: number) => string",initial:"4.3 of 5 stars",text:"What screen readers say."}}}]};function pa(){let e=o(u("july"));return a({class:"stack"},()=>{pt({label:"Month",value:e,options:[{value:"june",label:"June"},{value:"july",label:"July"},{value:"august",label:"August"}]})})}function ha(){let e=o(u(""));return a({class:"stack"},()=>{pt({label:"Seat",value:e,required:!0,helper:"You can change it until the day before.",error:o(()=>e.value===""?"Choose a seat to go on.":""),options:[{value:"",label:"Choose…"},{value:"window",label:"Window"},{value:"aisle",label:"Aisle"}]})})}function ma(){let e=o(u(!1)),t=o(u("athens"));return a({class:"stack"},()=>{Be({label:"Set the time zone myself",checked:e}),pt({label:"Time zone",value:t,disabled:o(()=>!e.value),options:[{value:"lisbon",label:"Lisbon"},{value:"athens",label:"Athens"}]})})}var ll={slug:"select",name:"Select",intro:"One choice from a list that opens. For up to about five options, a Radio Group shows them all at once.",sections:[{id:"basic",title:"Basic select",file:"select/basic",demo:pa,text:"It is the browser's own select, so it works as people know it, also on a phone."},{id:"error",title:"Help and errors",file:"select/error",demo:ha,text:"Help is always there. An error comes up below the field, and screen readers say it with the field."},{id:"disabled",title:"Disabled",file:"select/disabled",demo:ma,text:"`disabled` takes a signal, so another choice can turn the field on."}],props:{label:{type:"string",required:!0,text:"What to choose. It is the field's name for screen readers."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen option."},options:{type:"readonly Option<T>[]",required:!0,text:"What there is to choose from: a value, a label, and whether it is disabled."},helper:{type:"string",text:"Help that is always there, such as the format to use."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether something has to be chosen. The label shows a star: say once in the form what it means."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function ba(){let e=o(u(!1)),t;return F(()=>clearTimeout(t)),a({class:"stack"},()=>{v({label:"Load again",variant:"outlined",onclick:()=>{clearTimeout(t),e.value=!0,t=setTimeout(()=>e.value=!1,2500)}}),X(e,{then:()=>at({label:"Loading the people",shape:"list",count:2}),else:()=>Ye({label:"People"},()=>{for(let i of["Ada Lovelace","Grace Hopper"])De({label:i,text:"Online",start:()=>de({name:i,decorative:!0})})})})})}function ga(){return a({class:"tiles"},()=>{at({label:"Loading the article"}),at({label:"Loading the people",shape:"list"}),at({label:"Loading the trip",shape:"card",count:2}),at({label:"Loading the map",shape:"picture"})})}var dl={slug:"skeleton",name:"Skeleton",intro:"The outline of what is still loading.",sections:[{id:"load",title:"In place of the content",file:"skeleton/load",demo:ba,text:"Show it where the content will be, and the page doesn't jump when it comes. Screen readers say the label when it takes longer than half a second."},{id:"shapes",title:"Shapes",file:"skeleton/shapes",demo:ga,text:"Lines of text, the rows of a List, a Card, or a picture. Choose what comes closest to the content."}],props:{label:{type:"string",required:!0,text:"What is on its way, for screen readers."},shape:{type:'"text" | "list" | "card" | "picture"',initial:'"text"',text:"What the content will look like."},count:{type:"number",initial:"3",text:"How many lines or rows. A picture has none."}}};function xa(){let e=o(u(40));return a({class:"stack"},()=>{Je({label:"Volume",value:e})})}function va(){let e=o(u(15));return a({class:"stack"},()=>{Je({label:"Remind me after",value:e,min:5,max:60,step:5,format:(t)=>`${t} minutes`})})}function ya(){return a({class:"stack"},()=>{Je({label:"Brightness",value:o(u(70)),disabled:!0,format:(e)=>`${e}%`})})}var ul={slug:"slider",name:"Slider",intro:"A number from a range, when about right is good enough. For an exact number, use a field.",sections:[{id:"basic",title:"Basic slider",file:"slider/basic",demo:xa,text:"Drag it, click on it, or use the arrow keys, Home, End, Page Up and Page Down."},{id:"format",title:"Range and format",file:"slider/format",demo:va,text:"`min`, `max` and `step` set the range. `format` says the number the way people read it, on the screen and to screen readers."},{id:"disabled",title:"Disabled",file:"slider/disabled",demo:ya,text:"The value stays in view and can't be changed."}],props:{label:{type:"string",required:!0,text:"What it sets. It is the slider's name for screen readers."},value:{type:"WritableSignal<number>",required:!0,text:"The number."},min:{type:"number",initial:"0",text:"The lowest."},max:{type:"number",initial:"100",text:"The highest."},step:{type:"number",initial:"1",text:"How far one step goes."},format:{type:"(value: number) => string",initial:"String",text:"How to say the number."},name:{type:"string",text:"Its name in a form that is sent."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function wa(){let e=o(u(!1));return a({class:"row"},()=>{v({label:"Send",onclick:()=>e.value=!0}),Ti({text:"Your message is sent.",open:e})})}function ka(){let e=o(u(3)),t=o(u(!1));return a({class:"row"},()=>{b(o(()=>`Photos: ${e.value}`)),v({label:"Delete one",variant:"outlined",color:"error",disabled:o(()=>e.value===0),onclick:()=>{e.value--,t.value=!0}}),Ti({text:"The photo is deleted.",open:t,action:{label:"Undo",onclick:()=>e.value++}})})}var cl={slug:"snackbar",name:"Snackbar",intro:"A short message about what just happened.",sections:[{id:"basic",title:"Basic snackbar",file:"snackbar/basic",demo:wa,text:"Set the signal to true to show it. It goes by itself after the time it takes to read, and waits while a pointer is on it. Screen readers say it, and the focus stays where it is. One is enough for a whole app: change its text. What people have to know belongs in an Alert or a Dialog."},{id:"action",title:"With something to do",file:"snackbar/action",demo:ka,text:"With an `action` it stays until it is used or closed. Not everyone gets to a button in a few seconds. Without an action, `stay` does the same: use it when people can ask your app for more time."}],props:{text:{type:"string | Signal<string>",required:!0,text:"What happened, in one short sentence."},open:{type:"WritableSignal<boolean>",required:!0,text:"Whether it shows. It turns false when the message goes."},action:{type:"{ label: string; onclick: () => void }",text:'Something to do about it, such as "Undo".'},stay:{type:"boolean",initial:"false",text:"Whether it stays until it is closed, with a button for that."},closeLabel:{type:"string",initial:'"Close"',text:"What the button that closes it is called. Only a snackbar with an `action` or `stay` has one."}}};var fl=[{label:"Delivery"},{label:"Payment"},{label:"Check",text:"Before you pay"}];function Sa(){let e=o(u(2));return a({class:"wide spaced"},()=>{ht({label:"Your order",step:e,steps:fl}),a({class:"row"},()=>{v({label:"Back",variant:"outlined",onclick:()=>e.value=Math.max(1,e.value-1)}),v({label:"Next",onclick:()=>e.value=Math.min(fl.length+1,e.value+1)})})})}function Ta(){let e=o(u(3));return a({class:"wide"},()=>{ht({label:"New account",step:e,steps:[{label:"Email"},{label:"Password"},{label:"Photo",text:"Optional"}],onback:(t)=>e.value=t})})}function Ca(){return a({class:"stack"},()=>{ht({label:"Your parcel",vertical:!0,step:3,steps:[{label:"Packed",text:"Monday, 09:12"},{label:"On its way",text:"Monday, 17:40"},{label:"In your town",text:"Today"},{label:"At your door"}]})})}var pl={slug:"stepper",name:"Stepper",intro:"Where people are in several steps.",sections:[{id:"basic",title:"Basic stepper",file:"stepper/basic",demo:Sa,text:"`step` is the one people are on, from 1. Show that step's part yourself, and move the focus to its heading. One more than there are steps means that all are done. Where it is narrow, the steps are below each other."},{id:"back",title:"Going back",file:"stepper/back",demo:Ta,text:"With `onback`, the steps that are done are buttons. The ones to come aren't: people get there by finishing this one."},{id:"vertical",title:"Below each other",file:"stepper/vertical",demo:Ca,text:"`vertical` leaves room for a longer `text`."}],props:{label:{type:"string",required:!0,text:"What the steps are for, for screen readers."},steps:{type:"{ label: string; text?: string }[]",required:!0,text:"The steps, in order."},step:{type:"number | Signal<number>",required:!0,text:"The step people are on, from 1."},onback:{type:"(step: number) => void",text:"Goes back to a step that is done. With it, those steps are buttons."},vertical:{type:"boolean",initial:"false",text:"Below each other, also where there is room."},doneLabel:{type:"string",initial:'"Done"',text:"What screen readers say before a step that is done."},stepLabel:{type:"(step: number, steps: number) => string",text:'How to say where people are. Without it, "Step 2 of 3".'}}};function Pa(){let e=o(u(!0)),t=o(u(!1));return a({class:"stack"},()=>{Be({label:"Sound",checked:e}),Be({label:"Vibration",checked:t})})}function Ma(){let e=o(u(!1));return a({class:"stack"},()=>{Be({label:"Public profile",checked:e}),b(o(()=>e.value?"Anyone can see your profile.":"Only you can see your profile."),{role:"status"})})}function Ea(){return a({class:"stack"},()=>{Be({label:"Security updates",checked:o(u(!0)),disabled:!0}),Be({label:"Beta features",checked:o(u(!1)),disabled:!0})})}var hl={slug:"switch",name:"Switch",intro:"A setting that is on or off, and changes at once. In a form that is sent later, use a Checkbox.",sections:[{id:"basic",title:"Basic switch",file:"switch/basic",demo:Pa,text:"The label says what is on or off, and stays the same in both states."},{id:"effect",title:"At once",file:"switch/effect",demo:Ma,text:"A switch does what it says right away: there is no button to save it."},{id:"disabled",title:"Disabled",file:"switch/disabled",demo:Ea,text:"For a setting that can't be changed here."}],props:{label:{type:"string",required:!0,text:"What is on or off."},checked:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is on."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};var Qd=[{to:"Porto",leaves:"09:30",platform:4},{to:"Faro",leaves:"10:02",platform:1},{to:"Évora",leaves:"10:15",platform:7}];function La(){return a({class:"wide"},()=>{Ze({caption:"Next trains",rows:Qd,columns:[{header:"To",cell:(e)=>e.to},{header:"Leaves",cell:(e)=>e.leaves},{header:"Platform",cell:(e)=>e.platform,align:"end"}]})})}var Xd=[{name:"Lisbon",country:"Portugal",people:545923},{name:"Athens",country:"Greece",people:643452},{name:"Oslo",country:"Norway",people:709037},{name:"Bern",country:"Switzerland",people:134794}];function Aa(){return a({class:"wide"},()=>{Ze({caption:"Cities",rows:Xd,columns:[{header:"City",cell:(e)=>e.name,sort:(e)=>e.name},{header:"Country",cell:(e)=>e.country,sort:(e)=>e.country},{header:"People",cell:(e)=>e.people.toLocaleString("en"),sort:(e)=>e.people,sorted:"descending",align:"end"}]})})}function Wa(){let e=o({list:[{name:"Ada",seats:2},{name:"Grace",seats:1}]},"list");return a({class:"wide"},()=>{Ze({caption:"Guests",rows:()=>e.list,empty:"Nobody is coming yet",columns:[{header:"Name",cell:(t)=>t.name},{header:"Seats",cell:(t)=>t.seats,align:"end"},{header:"Change",align:"end",cell:(t)=>v({label:`Remove ${t.name}`,size:"small",variant:"text",color:"error",onclick:()=>{e.list=e.list.filter((i)=>i!==t)}})}]})})}var ml={slug:"table",name:"Table",intro:"Rows and columns, which can be sorted.",sections:[{id:"basic",title:"Basic table",file:"table/basic",demo:La,text:'The first column names its row, so start with the one that tells rows apart. `align: "end"` lines up the digits of numbers. A table that is too wide scrolls in its own box.'},{id:"sort",title:"Sorting",file:"table/sort",demo:Aa,text:"A column with a `sort` has a button in its header. `sort` gives the value to compare, which can differ from what the cell shows. `sorted` says how the table starts."},{id:"signal",title:"Rows that change",file:"table/signal",demo:Wa,text:"Give `rows` a function, as in `Each`, or a signal, and the table follows what it reads. A cell can draw its own elements, such as a Button."}],props:{caption:{type:"string",required:!0,text:"What the table is about. It is shown above it, and is its name for screen readers."},columns:{type:"Column<Row>[]",required:!0,text:"The columns: a `header` and a `cell` function, and maybe `sort`, `sorted` and `align`. At least one."},rows:{type:"Row[] | (() => Row[]) | Signal<Row[]>",required:!0,text:"The rows, which are objects. With a function or a signal, as in `Each`, the table follows what it reads."},empty:{type:"string",initial:'"Nothing to show"',text:"What it says without rows."},sortLabel:{type:'(header: string, direction: "ascending" | "descending") => string',text:'What screen readers say when a press has sorted it. Without it, "Total: sorted ascending".'}}};function Ia(){let e=o(u("details"));return Rt({label:"About this lamp",value:e,tabs:[{value:"details",label:"Details",content:()=>void b("Oak and brass, 42 cm high.")},{value:"reviews",label:"Reviews",content:()=>void b("4.6 out of 5, from 128 people.")},{value:"delivery",label:"Delivery",content:()=>void b("In three working days, at no cost.")}]})}function Ba(){let e=o(u("address")),t=o(u(""));return a({class:"wide"},()=>{Rt({label:"Checkout",value:e,tabs:[{value:"address",label:"Address",content:()=>{a({class:"stack"},()=>{ue({label:"Street and number",value:t,autocomplete:"street-address"}),v({label:"On to payment",onclick:()=>e.value="payment"})})}},{value:"payment",label:"Payment",content:()=>void b(o(()=>`We send it to: ${t.value||"no address yet"}`))}]})})}var bl={slug:"tabs",name:"Tabs",intro:"Parts of one page, one at a time.",sections:[{id:"basic",title:"Basic tabs",file:"tabs/basic",demo:Ia,text:"The signal holds the chosen tab. The Tab key goes to the chosen tab and on to what it shows; the arrow keys, Home and End choose another."},{id:"signal",title:"From outside",file:"tabs/signal",demo:Ba,text:"Set the signal to go to another tab. All of them stay on the page, so what was typed is still there. If the focus was in the tab that goes away, it moves to the new one."}],props:{label:{type:"string",required:!0,text:"What the tabs are about, for screen readers."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen tab."},tabs:{type:"readonly Tab<T>[]",required:!0,text:"The tabs, in order: a value, a label, and what draws the content."}}};function Oa(){let e=o(u(""));return a({class:"stack"},()=>{ue({label:"Your name",value:e,autocomplete:"name"}),b(o(()=>e.value===""?"":`Hello, ${e.value}!`))})}function $a(){let e=o(u("")),t=o(u(""));return a({class:"stack"},()=>{ue({label:"Phone",type:"tel",value:e,autocomplete:"tel",helper:"With the country code, such as +351."}),ue({label:"New password",type:"password",value:t,autocomplete:"new-password",helper:"12 characters or more."})})}function Da(){let e=o(u("")),t=o(u(""));return a({class:"stack"},()=>{ue({label:"Code from your phone",value:e,inputMode:"numeric",autocomplete:"one-time-code",enterKeyHint:"done",helper:"6 digits."}),ue({label:"Price in euros",value:t,inputMode:"decimal",enterKeyHint:"next"})})}function Ha(){let e=o(u("")),t=o(u(""));return We({class:"stack",noValidate:!0,onsubmit:(i)=>{i.preventDefault(),t.value=e.value.includes("@")?"":"Enter an email like ana@example.org."}},()=>{ue({label:"Email",type:"email",value:e,error:t,required:!0,autocomplete:"email"}),v({label:"Subscribe",type:"submit"})})}function za(){let e=o(u(""));return a({class:"stack"},()=>{ue({label:"Note for the courier",value:e,rows:4,placeholder:"The bell doesn't work"})})}function Ra(){return a({class:"stack"},()=>{ue({label:"Customer number",value:o(u("20 417")),disabled:!0,helper:"Ask support to change it."})})}var gl={slug:"text-field",name:"Text Field",intro:"A field for text, with its label, help and error.",sections:[{id:"basic",title:"Basic text field",file:"text-field/basic",demo:Oa,text:"The signal holds the text. The label stays visible while typing."},{id:"types",title:"Types and help",file:"text-field/types",demo:$a,text:"`type` decides the keyboard on a phone, `autocomplete` what the browser can fill in. Put the format to use in `helper`, not in the placeholder, which goes away."},{id:"keyboard",title:"Keyboard on phones",file:"text-field/keyboard",demo:Da,text:"`inputMode` decides which keys a phone shows, and `enterKeyHint` what its Enter key says. Neither checks what is typed: a keyboard with letters still writes them."},{id:"error",title:"Errors",file:"text-field/error",demo:Ha,text:"Say what to do, not only that something is wrong. Screen readers hear the error when it comes up, and again with the field."},{id:"rows",title:"Several lines",file:"text-field/rows",demo:za,text:"`rows` makes it a field for longer text."},{id:"disabled",title:"Disabled",file:"text-field/disabled",demo:Ra,text:"Say why, or how to change it, in `helper`."}],props:{label:{type:"string",required:!0,text:"What to type here. It is the field's name for screen readers."},value:{type:"WritableSignal<string>",required:!0,text:"The text."},type:{type:'"text" | "email" | "password" | "search" | "tel" | "url"',initial:'"text"',text:"What kind of text it is."},helper:{type:"string",text:"Help that is always there, such as the format to use."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},rows:{type:"number",text:"Several lines: how many rows to show."},placeholder:{type:"string",text:"An example of what to type. It goes away while typing."},autocomplete:{type:"AutoFill",text:'What the browser can fill in: "email", "name", "new-password".'},inputMode:{type:'"text" | "numeric" | "decimal" | "tel" | "email" | "url" | "search"',text:"Which keys a phone shows. Left out, `type` decides."},enterKeyHint:{type:'"enter" | "done" | "go" | "next" | "previous" | "search" | "send"',text:"What the Enter key of a phone says."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether it has to be filled in. The label shows a star: say once in the form what it means."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function Na(){return a({class:"stack"},()=>{Nt({label:"Your parcel"},()=>{ze({label:"Delivered",time:"2 April, 11:05",dateTime:"2027-04-02T11:05",color:"success"}),ze({label:"On its way",time:"2 April, 07:40",dateTime:"2027-04-02T07:40",text:"It left the depot in Ghent."}),ze({label:"Sent",time:"1 April, 16:20",dateTime:"2027-04-01T16:20"})})})}var Fa=(e)=>()=>{D({ariaHidden:!0,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},()=>{j({d:e})})};function Ga(){return a({class:"stack"},()=>{Nt({label:"Changes to the page"},()=>{ze({label:"Ada wrote the first version",time:"Monday",icon:Fa("M4 20h4L19 9l-4-4L4 16z"),color:"primary"}),ze({label:"Grace asked for a change",time:"Tuesday",icon:Fa("M4 5h16v11H9l-5 4z"),color:"warning"},()=>{b("“The prices are last year's.”")}),ze({label:"Published",time:"Wednesday",icon:Fa("m5 12.5 4.5 4.5L19 7.5"),color:"success"},()=>{Me({label:"See the page",href:"#/timeline"})})})})}var xl={slug:"timeline",name:"Timeline",intro:"What happened, one after the other.",sections:[{id:"basic",title:"Basic timeline",file:"timeline/basic",demo:Na,text:"A `TimelineItem` for each thing that happened. `dateTime` is the time for machines. For steps someone still has to take, use a Stepper."},{id:"icons",title:"Icons and more",file:"timeline/icons",demo:Ga,text:"An icon goes in the dot. What the second argument draws is below the words."}],props:{label:{type:"string",text:"What happened, for screen readers. Not needed right below a heading that says it."}},also:[{name:"TimelineItem",props:{label:{type:"string",required:!0,text:"What happened."},time:{type:"string",text:"When, as people read it."},dateTime:{type:"string",text:"The same for machines: `2027-03-31T09:30`."},text:{type:"string",text:"More about it."},icon:{type:"() => void",text:"Draws an icon in the dot. Screen readers skip it."},color:{type:"Color",initial:'"neutral"',text:"The dot's color. Say the same in words."}}}]};function qa(){let e=o(u(!0)),t=o(u(!1));return a({class:"stack"},()=>{a({class:"row",role:"group",ariaLabel:"Style of the text"},()=>{oi({label:"Bold",pressed:e}),oi({label:"Italic",pressed:t})}),b("The ferry leaves at noon.",{style:{fontWeight:o(()=>e.value?"700":"400"),fontStyle:o(()=>t.value?"italic":"normal")}})})}function ja(){let e=o(u(!1));return a({class:"row"},()=>{je({text:"Find it again in your list"},()=>oi({label:"Save this place",pressed:e,icon:()=>{D({ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinejoin:"round"},()=>{j({d:"M6 4h12v17l-6-4-6 4z"})})}}))})}function Va(){let e=o(u("week"));return a({class:"stack"},()=>{Ft({label:"Show",value:e,options:[{value:"day",label:"Day"},{value:"week",label:"Week"},{value:"month",label:"Month"}]}),b(o(()=>`Your hours by ${e.value}.`))})}var Ua=(e)=>()=>{D({ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round"},()=>{j({d:e})})};function _a(){let e=o(u("left"));return a({class:"row"},()=>{Ft({label:"Align the text",labelHidden:!0,value:e,options:[{value:"left",label:"Left",icon:Ua("M4 6h16M4 12h10M4 18h13")},{value:"center",label:"Center",icon:Ua("M4 6h16M7 12h10M5.5 18h13")},{value:"right",label:"Right",icon:Ua("M4 6h16M10 12h10M7 18h13")}]})})}var vl={slug:"toggle-button",name:"Toggle Button",intro:"A button that stays down, or several with one down.",sections:[{id:"basic",title:"On and off",file:"toggle-button/basic",demo:qa,text:"Press it once to turn it on, and again to turn it off. Its label stays the same: screen readers say whether it is pressed. Put some that belong together in a `group` with a name."},{id:"icon",title:"With an icon",file:"toggle-button/icon",demo:ja,text:"The `icon` takes the place of the label, which is still its name for screen readers. A Tooltip can say more."},{id:"group",title:"One of several",file:"toggle-button/group",demo:Va,text:"`ToggleGroup` is for one choice from a few short ones. It works like radio buttons: the arrow keys choose another."},{id:"group-icons",title:"Icons in a group",file:"toggle-button/group-icons",demo:_a,text:"Every option keeps its `label`. `labelHidden` is for a group whose place says what it is for, as in a toolbar."}],props:{label:{type:"string",required:!0,text:"What it turns on. Keep it the same when it is on."},pressed:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is on."},icon:{type:"() => void",text:"Draws an icon in place of the label. Give it `ariaHidden: true`."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"Its size."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be pressed."}},also:[{name:"ToggleGroup",props:{label:{type:"string",required:!0,text:"What to choose. Screen readers say it before the options."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen option."},options:{type:"{ value: T; label: string; icon?: () => void; disabled?: boolean }[]",required:!0,text:"What there is to choose from."},labelHidden:{type:"boolean",initial:"false",text:"Whether the label is for screen readers only."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"Its size."},name:{type:"string",text:"Its name in a form that is sent."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether none of it can be changed now."}}}]};function Ya(){return a({class:"row"},()=>{je({text:"Everyone with the link can see it"},()=>v({label:"Share",onclick:()=>console.log("share")}))})}function Ka(){return a({class:"row"},()=>{je({text:"Print",side:"bottom"},()=>L({type:"button",class:"icon-btn",ariaLabel:"Print",onclick:()=>print()},()=>{D({ariaHidden:!0,width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinejoin:"round"},()=>{j({d:"M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7Z"})})}))})}function Ja(){return a({class:"row"},()=>{je({text:"On the left",side:"left"},()=>v({label:"Left",variant:"outlined",onclick:()=>{}})),je({text:"Above",side:"top"},()=>v({label:"Top",variant:"outlined",onclick:()=>{}})),je({text:"Below",side:"bottom"},()=>v({label:"Bottom",variant:"outlined",onclick:()=>{}})),je({text:"On the right",side:"right"},()=>v({label:"Right",variant:"outlined",onclick:()=>{}}))})}var yl={slug:"tooltip",name:"Tooltip",intro:"A few words about a control, next to it.",sections:[{id:"basic",title:"Basic tooltip",file:"tooltip/basic",demo:Ya,text:"It shows while a pointer is on the button or the button has the focus, and Escape takes it away. Return the control from the function: only something a keyboard gets to can have a tooltip. Put nothing in it that people can't do without."},{id:"sides",title:"Which side",file:"tooltip/sides",demo:Ja,text:"`side` says where it goes. Without room there, it goes to the opposite side, and one that fits on neither the left nor the right goes above or below."},{id:"icon",title:"The name of an icon",file:"tooltip/icon",demo:Ka,text:"The button still needs its own `ariaLabel`. When the tooltip says the same, screen readers say it once."}],props:{text:{type:"string",required:!0,text:"A few words more about the control."},side:{type:'"top" | "bottom" | "left" | "right"',initial:'"top"',text:"Where it goes when there is room: otherwise it is on another side."}}};function Za(){let e=o(u("oak"));return a({class:"stack"},()=>{Gt({label:"Plants",value:e,items:[{value:"trees",label:"Trees",items:[{value:"oak",label:"Oak"},{value:"conifers",label:"Conifers",items:[{value:"pine",label:"Pine"},{value:"yew",label:"Yew"}]}]},{value:"ferns",label:"Ferns"},{value:"mosses",label:"Mosses"}]}),b({role:"status",textContent:o(()=>e.value===void 0?"":`You chose: ${e.value}`)})})}var kl=(e)=>()=>{D({ariaHidden:!0,width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinejoin:"round"},()=>{j({d:e})})},wl=kl("M3 6h6l2 2h10v11H3z"),Qa=kl("M6 3h8l4 4v14H6zM14 3v4h4");function Xa(){let e=o(u(void 0));return a({class:"stack"},()=>{Gt({label:"Files",value:e,items:[{value:"src",label:"src",icon:wl,open:!0,items:[{value:"src/ui",label:"ui",icon:wl,items:[{value:"src/ui/shell.ts",label:"shell.ts",icon:Qa}]},{value:"src/main.ts",label:"main.ts",icon:Qa}]},{value:"README.md",label:"README.md",icon:Qa}]}),v({label:"Go to shell.ts",size:"small",variant:"outlined",onclick:()=>e.value="src/ui/shell.ts"})})}var Sl={slug:"tree-view",name:"Tree View",intro:"Things in things.",imports:["TreeView"],sections:[{id:"basic",title:"Basic tree view",file:"tree-view/basic",demo:Za,text:"A press chooses a line, and opens or closes it when there is something in it. Up and Down move, Right and Left open and close, and Home, End and the first letter of a line jump."},{id:"icons",title:"Icons",file:"tree-view/icons",demo:Xa,text:"`open` says what is open at first. When the signal changes, the lines above the chosen one open."}],props:{label:{type:"string",required:!0,text:"What is in the tree, for screen readers."},value:{type:"WritableSignal<T | undefined>",required:!0,text:"The value of the chosen line, or `undefined` while there is none."},items:{type:"readonly TreeItem<T>[]",required:!0,text:"The lines at the top, with what is in them."}},also:[{name:"TreeItem",props:{value:{type:"T",required:!0,text:"What the signal holds when it is chosen. Every line has its own."},label:{type:"string",required:!0,text:"What people read."},icon:{type:"() => void",text:"Draws an icon before the label. Screen readers skip it."},items:{type:"readonly TreeItem<T>[]",text:"What is in it. With it, the line opens and closes."},open:{type:"boolean",initial:"false",text:"Whether it is open at first."}}}]};var ai=[{id:"inputs",title:"Inputs",components:[Os,Ns,qs,js,_s,Zs,tl,nl,sl,ll,ul,hl,gl,vl]},{id:"data-display",title:"Data display",components:[$s,Ds,Vs,Ks,Xs,ol,ml,xl,yl,Sl]},{id:"feedback",title:"Feedback",components:[Is,Ys,al,dl,cl]},{id:"surfaces",title:"Surfaces",components:[Ws,Bs,Gs]},{id:"navigation",title:"Navigation",components:[Hs,zs,Js,Qs,el,rl,pl,bl]}],Zi=(e)=>ai.flatMap((t)=>t.components).find((t)=>t.slug===e);var eu=new Set(["const","let","var","import","from","export","default","function","return","if","else","for","while","do","switch","case","break","continue","new","delete","typeof","instanceof","class","extends","implements","interface","type","enum","async","await","yield","throw","try","catch","finally","true","false","null","undefined","void","this","super","of","in","as","keyof","readonly","declare","satisfies","infer","is"]),tu=new Set(["string","number","boolean","object","any","never","unknown","bigint","symbol"]),iu=/\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:[^`\\]|\\[\s\S])*`|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\b\d[\d_]*(?:\.\d+)?\b|[A-Za-z_$][\w$]*|=>|[{}()[\];,.<>:?|&=+\-*/%!~^@]|\s+|./g;function ru(e){let t=e.match(iu)??[],i=[];for(let r=0;r<t.length;r++){let n=t[r],s="";if(n.startsWith("//")||n.startsWith("/*"))s="c";else if(n[0]==='"'||n[0]==="'"||n[0]==="`")s="s";else if(/^\d/.test(n))s="n";else if(/^[A-Za-z_$]/.test(n)){let l=r+1;while(l<t.length&&/^\s+$/.test(t[l]))l++;let d=t[l],c=t[r-1];if(eu.has(n)&&c!==".")s="k";else if(tu.has(n))s="t";else if(d==="("||d==="<"&&/^[a-z$]/.test(n)&&t[l+2]!=="=")s="f";else if(/^[A-Z]/.test(n))s="t"}else if(!/^\s/.test(n))s="o";i.push({text:n,cls:s})}return i}function ou(e){let t=[];for(let i of e.split(/(\n)/)){if(i===`
`){t.push({text:i,cls:""});continue}let r=/^(\s*)(#.*)$/.exec(i);if(r){t.push({text:r[1],cls:""},{text:r[2],cls:"c"});continue}let n=i.match(/"[^"]*"|'[^']*'|\s+|[^\s"']+/g)??[],s=!0;for(let l of n)if(/^\s+$/.test(l))t.push({text:l,cls:""});else t.push({text:l,cls:s?"f":l[0]==='"'||l[0]==="'"?"s":l.startsWith("-")?"k":""}),s=!1}return t}function Tl(e,t){if(["ts","typescript","js","javascript","tsx","jsx","vue","json"].includes(t))return ru(e);if(["bash","sh","shell","console"].includes(t))return ou(e);return[{text:e,cls:""}]}function Cl(e){let t=o(u(!1));return L({type:"button",class:"demo-btn",textContent:o(()=>t.value?"Copied":"Copy"),onclick:()=>{navigator.clipboard?.writeText(e).then(()=>{t.value=!0,setTimeout(()=>t.value=!1,1500)})}})}function en(e,t){return a({class:"code",tabIndex:0,role:"group",ariaLabel:t},()=>{ts(()=>{Bt(()=>{for(let i of Tl(e.trimEnd(),"ts"))p({class:i.cls===""?"":`tok-${i.cls}`,textContent:i.text})})})})}var au={sun:"M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",moon:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z",menu:"M3 6h18M3 12h18M3 18h18"};function Qi(e){return D({ariaHidden:!0,width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},()=>{j({d:au[e]})})}function Pl(){return D({ariaHidden:!0,width:26,height:26,viewBox:"0 0 256 256",fill:"none"},()=>{$r(()=>{Hr({id:"logo-paint",gradientUnits:"userSpaceOnUse",x1:56,y1:40,x2:200,y2:216},()=>{Yi({offset:"0",stopColor:"#6366f1"}),Yi({offset:"1",stopColor:"#14b8a6"})})}),j({d:"M170 56H78V200M78 128H142",stroke:"url(#logo-paint)",strokeWidth:28,strokeLinecap:"round",strokeLinejoin:"round"}),Ne({cx:170,cy:56,r:22,fill:"url(#logo-paint)"}),Ne({cx:142,cy:128,r:22,fill:"url(#logo-paint)"}),Ne({cx:78,cy:200,r:22,fill:"url(#logo-paint)"})})}var tn=o(u("")),rn=o(()=>{let[e="",t=""]=tn.value.replace(/^#\/?/,"").split("#");return{slug:e.replace(/\/$/,""),anchor:t}}),Ci=o(()=>rn.value.slug),Ml="fia-ui-theme",Pt=o(u("light")),qt=o(u(!1));function El(){Pt.value=Pt.value==="dark"?"light":"dark",ir(()=>localStorage.setItem(Ml,Pt.value)).ok}function Ll(){Pt.value=document.documentElement.dataset.theme==="dark"?"dark":"light",tn.value=location.hash;let e=()=>{tn.value=location.hash,qt.value=!1};window.addEventListener("hashchange",e),F(()=>window.removeEventListener("hashchange",e)),R(()=>{document.documentElement.dataset.theme=Pt.value}),R(()=>{let t=Zi(Ci.value);document.title=t?`${t.name} · Fia UI`:"Components · Fia UI"})}var Al=`try {
  var t = localStorage.getItem("${Ml}");
  if (t !== "light" && t !== "dark") t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = t;
} catch (e) {}`;var nu="https://o-sofos.github.io/fia/";function Wl(){return Gi({class:"topbar"},()=>{L({class:"icon-btn menu-btn",type:"button",ariaLabel:"Components menu",ariaExpanded:qt,onclick:()=>qt.value=!qt.value},()=>{Qi("menu")}),V({class:"brand",href:"#/"},()=>{Pl(),p("Fia UI")}),we({class:"topnav",ariaLabel:"Main"},()=>{V({href:"#/",class:"active",textContent:"Components"}),V({href:nu,textContent:"Fia docs"})}),L({class:"icon-btn theme-btn",type:"button",ariaLabel:o(()=>Pt.value==="dark"?"Switch to light theme":"Switch to dark theme"),onclick:El},()=>{X(()=>Pt.value==="dark",{then:()=>Qi("sun"),else:()=>Qi("moon")})})})}var su=()=>{qt.value=!1};function lu(){let e=(t,i)=>V({href:`#/${t}`,textContent:i,ariaCurrent:o(()=>Ci.value===t?"page":void 0),onclick:su});return we({class:{sidebar:!0,open:qt},ariaLabel:"Components"},()=>{ne(()=>{N(()=>{e("","All components")})});for(let t of ai)b({class:"sidebar-title",textContent:t.title}),ne(()=>{for(let i of t.components)N(()=>{e(i.slug,i.name)})})})}function Xi(e,t){return we({class:"contents",ariaLabel:"On this page"},()=>{b({class:"contents-title",textContent:"On this page"}),ne(()=>{for(let i of t)N(()=>{V({href:`#/${e}#${i.id}`,textContent:i.title})})})})}function Il(e){return a({class:"columns"},()=>{lu(),e()})}function Ol(e){return b(()=>{e.split("`").forEach((t,i)=>{if(i%2===1)Bt(t);else p(t)})})}function du(e){let t=o(u(!1)),i={"accordion/basic":`import { div, p } from "@fia/core";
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
`,"bottom-navigation/basic":`import { div, svg, svgPath } from "@fia/core";
import { BottomNavigation } from "@fia/ui";

const Icon = (d: string) => () => {
  svg({ ariaHidden: true, width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, () => {
    svgPath({ d });
  });
};

export default function Basic() {
  return div({ class: "foot-bar" }, () => {
    BottomNavigation({
      label: "Example",
      links: [
        { label: "Home", href: "#/bottom-navigation", icon: Icon("M4 11l8-7 8 7v9h-5v-6H9v6H4z"), current: true },
        { label: "Search", href: "#/bottom-navigation", icon: Icon("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4-4") },
        { label: "Saved", href: "#/bottom-navigation", icon: Icon("M6 4h12v16l-6-4-6 4z") },
        { label: "Account", href: "#/bottom-navigation", icon: Icon("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 20c1-4 4-5 8-5s7 1 8 5") },
      ],
    });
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
`,"checkbox-group/basic":`import { $, div, p } from "@fia/core";
import { CheckboxGroup } from "@fia/ui";

type Topping = "cheese" | "olives" | "mushrooms";

export default function Basic() {
  const pizza = $({ toppings: ["cheese"] as Topping[] }, "toppings");
  return div({ class: "stack" }, () => {
    CheckboxGroup({
      label: "Toppings",
      value: () => pizza.toppings,
      onchange: (toppings) => (pizza.toppings = toppings),
      options: [
        { value: "cheese", label: "Cheese" },
        { value: "olives", label: "Olives" },
        { value: "mushrooms", label: "Mushrooms (sold out)", disabled: true },
      ],
    });
    p({ role: "status", textContent: $(() => \`€\${(9 + pizza.toppings.length * 1.5).toFixed(2)}\`) });
  });
}
`,"checkbox-group/error":`import { $, Mut, form, p } from "@fia/core";
import { Button, CheckboxGroup } from "@fia/ui";

type Way = "email" | "phone" | "post";

export default function WithError() {
  const contact = $({ ways: [] as Way[] }, "ways");
  const sent = $(Mut(false));
  const error = $(() => (sent.value && contact.ways.length === 0 ? "Choose at least one way to reach you." : ""));
  return form({
    class: "stack",
    noValidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      sent.value = true;
    },
  }, () => {
    CheckboxGroup({
      label: "How can we reach you?",
      helper: "Choose at least one.",
      error,
      value: () => contact.ways,
      onchange: (ways) => (contact.ways = ways),
      options: [
        { value: "email", label: "By email" },
        { value: "phone", label: "By phone" },
        { value: "post", label: "By post" },
      ],
    });
    Button({ label: "Go on", type: "submit" });
    p({ role: "status", textContent: $(() => (sent.value && contact.ways.length > 0 ? "Thank you." : "")) });
  });
}
`,"checkbox-group/row":`import { $, div } from "@fia/core";
import { CheckboxGroup } from "@fia/ui";

type Day = "fri" | "sat" | "sun";

export default function Row() {
  const visit = $({ days: ["sat", "sun"] as Day[] }, "days");
  return div({ class: "stack" }, () => {
    CheckboxGroup({
      label: "Days",
      value: () => visit.days,
      onchange: (days) => (visit.days = days),
      row: true,
      options: [
        { value: "fri", label: "Friday" },
        { value: "sat", label: "Saturday" },
        { value: "sun", label: "Sunday" },
      ],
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
`,"date-field/basic":`import { $, Mut, div, p } from "@fia/core";
import { DateField } from "@fia/ui";

const DAY = 24 * 60 * 60 * 1000;

export default function Basic() {
  const arrival = $(Mut("2027-04-02"));
  const leaving = $(Mut("2027-04-05"));
  const nights = $(() => (Date.parse(leaving.value) - Date.parse(arrival.value)) / DAY);
  return div({ class: "stack" }, () => {
    DateField({ label: "Arrival", value: arrival });
    DateField({ label: "Leaving", value: leaving, min: arrival });
    p({ role: "status", textContent: $(() => (nights.value > 0 ? \`Nights: \${nights.value}\` : "")) });
  });
}
`,"date-field/error":`import { $, Mut, div } from "@fia/core";
import { DateField } from "@fia/ui";

const FIRST = "2027-04-01";

export default function WithError() {
  const day = $(Mut("2027-03-12"));
  const error = $(() => {
    if (day.value === "") return "Enter the whole date.";
    return day.value < FIRST ? "We open on 1 April. Choose a later day." : "";
  });
  return div({ class: "stack" }, () => {
    DateField({ label: "Day of your visit", value: day, min: FIRST, required: true, error });
  });
}
`,"date-field/time":`import { $, Mut, div } from "@fia/core";
import { DateField } from "@fia/ui";

export default function Time() {
  return div({ class: "stack" }, () => {
    DateField({ label: "Wake me at", type: "time", value: $(Mut("07:30")) });
    DateField({ label: "The call starts", type: "datetime-local", value: $(Mut("2027-04-02T14:00")), helper: "Your own time." });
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
`,"file-field/basic":`import { div } from "@fia/core";
import { FileField, createFiles } from "@fia/ui";

export default function Basic() {
  const letter = createFiles();
  return div({ class: "stack" }, () => {
    FileField({ label: "Your letter", files: letter, accept: ".pdf", helper: "As a PDF." });
  });
}
`,"file-field/several":`import { $, Mut, div, p } from "@fia/core";
import { Button, FileField, createFiles } from "@fia/ui";

const MOST = 5_000_000;

export default function Several() {
  const photos = createFiles();
  const sent = $(Mut(""));
  const error = $(() => {
    const other = photos.all.find((file) => !file.type.startsWith("image/"));
    if (other) return \`\${other.name} isn't a picture. Take it away.\`;
    const big = photos.all.find((file) => file.size > MOST);
    return big ? \`\${big.name} is larger than 5 MB. Take it away.\` : "";
  });
  const send = () => {
    // Here it would go to your server, in a FormData
    sent.value = \`Photos sent: \${photos.all.length}\`;
    photos.set([]);
  };
  return div({ class: "stack" }, () => {
    FileField({ label: "Photos", files: photos, accept: "image/*", multiple: true, error, helper: "5 MB each at most." });
    Button({ label: "Send", disabled: $(() => photos.all.length === 0 || error.value !== ""), onclick: send });
    p({ role: "status", textContent: sent });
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
`,"popover/basic":`import { $, Mut, div, p } from "@fia/core";
import { Button, Checkbox, Popover } from "@fia/ui";

export default function Basic() {
  const open = $(Mut(true));
  const garden = $(Mut(false));
  const on = $(() => Number(open.value) + Number(garden.value));
  return div({ class: "row" }, () => {
    Popover({ label: "Filters" }, (close) => {
      Checkbox({ label: "Open now", checked: open });
      Checkbox({ label: "With a garden", checked: garden });
      Button({ label: "Done", size: "small", onclick: close });
    });
    p({ role: "status", textContent: $(() => \`Filters on: \${on.value}\`) });
  });
}
`,"popover/help":`import { div, p, svg, svgPath } from "@fia/core";
import { Link, Popover } from "@fia/ui";

const Question = () => {
  svg({ ariaHidden: true, width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" }, () => {
    svgPath({ d: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .8-1 1.7M12 16.8v.1" });
  });
};

export default function Help() {
  return div({ class: "row" }, () => {
    p("City tax: €3");
    Popover({ label: "About the city tax", icon: Question, side: "right" }, () => {
      p("The city asks it of every guest, for each night. Children pay nothing.");
      Link({ label: "The city's own page", href: "#/popover" });
    });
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
`,"rating/basic":`import { $, Mut, div, p } from "@fia/core";
import { Rating } from "@fia/ui";

const WORDS = ["", "Bad", "Not good", "All right", "Good", "Great"];

export default function Basic() {
  const stars = $(Mut(4));
  return div({ class: "stack" }, () => {
    Rating({ label: "How was your stay?", value: stars });
    p({ role: "status", textContent: $(() => WORDS[stars.value] ?? "") });
  });
}
`,"rating/error":`import { $, Mut, form, p } from "@fia/core";
import { Button, Rating } from "@fia/ui";

export default function WithError() {
  const stars = $(Mut(0));
  const sent = $(Mut(false));
  const error = $(() => (sent.value && stars.value === 0 ? "Choose 1 to 5 stars." : ""));
  return form({
    class: "stack",
    noValidate: true,
    onsubmit: (e) => {
      e.preventDefault();
      sent.value = true;
    },
  }, () => {
    Rating({ label: "How was the food?", value: stars, required: true, error });
    Button({ label: "Send", type: "submit" });
    p({ role: "status", textContent: $(() => (sent.value && stars.value > 0 ? "Thank you." : "")) });
  });
}
`,"rating/stars":`import { div, p, span } from "@fia/core";
import { Stars } from "@fia/ui";

export default function Average() {
  return div({ class: "stack" }, () => {
    p(() => {
      Stars({ value: 4.3 });
      span(" 4.3 from 212 guests");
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
`,"timeline/basic":`import { div } from "@fia/core";
import { Timeline, TimelineItem } from "@fia/ui";

export default function Basic() {
  return div({ class: "stack" }, () => {
    Timeline({ label: "Your parcel" }, () => {
      TimelineItem({ label: "Delivered", time: "2 April, 11:05", dateTime: "2027-04-02T11:05", color: "success" });
      TimelineItem({ label: "On its way", time: "2 April, 07:40", dateTime: "2027-04-02T07:40", text: "It left the depot in Ghent." });
      TimelineItem({ label: "Sent", time: "1 April, 16:20", dateTime: "2027-04-01T16:20" });
    });
  });
}
`,"timeline/icons":`import { div, p, svg, svgPath } from "@fia/core";
import { Link, Timeline, TimelineItem } from "@fia/ui";

const Icon = (d: string) => () => {
  svg({ ariaHidden: true, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" }, () => {
    svgPath({ d });
  });
};

export default function Icons() {
  return div({ class: "stack" }, () => {
    Timeline({ label: "Changes to the page" }, () => {
      TimelineItem({ label: "Ada wrote the first version", time: "Monday", icon: Icon("M4 20h4L19 9l-4-4L4 16z"), color: "primary" });
      TimelineItem({ label: "Grace asked for a change", time: "Tuesday", icon: Icon("M4 5h16v11H9l-5 4z"), color: "warning" }, () => {
        p("“The prices are last year's.”");
      });
      TimelineItem({ label: "Published", time: "Wednesday", icon: Icon("m5 12.5 4.5 4.5L19 7.5"), color: "success" }, () => {
        Link({ label: "See the page", href: "#/timeline" });
      });
    });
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
`,"tree-view/basic":`import { $, Mut, div, p } from "@fia/core";
import { TreeView } from "@fia/ui";

export default function Basic() {
  const chosen = $(Mut<string | undefined>("oak"));
  return div({ class: "stack" }, () => {
    TreeView({
      label: "Plants",
      value: chosen,
      items: [
        { value: "trees", label: "Trees", items: [
          { value: "oak", label: "Oak" },
          { value: "conifers", label: "Conifers", items: [
            { value: "pine", label: "Pine" },
            { value: "yew", label: "Yew" },
          ] },
        ] },
        { value: "ferns", label: "Ferns" },
        { value: "mosses", label: "Mosses" },
      ],
    });
    p({ role: "status", textContent: $(() => (chosen.value === undefined ? "" : \`You chose: \${chosen.value}\`)) });
  });
}
`,"tree-view/icons":`import { $, Mut, div, svg, svgPath } from "@fia/core";
import { Button, TreeView } from "@fia/ui";

const Icon = (d: string) => () => {
  svg({ ariaHidden: true, width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinejoin: "round" }, () => {
    svgPath({ d });
  });
};
const Folder = Icon("M3 6h6l2 2h10v11H3z");
const Page = Icon("M6 3h8l4 4v14H6zM14 3v4h4");

type Path = "src" | "src/ui" | "src/ui/shell.ts" | "src/main.ts" | "README.md";

export default function Icons() {
  const file = $(Mut<Path | undefined>(undefined));
  return div({ class: "stack" }, () => {
    TreeView({
      label: "Files",
      value: file,
      items: [
        { value: "src", label: "src", icon: Folder, open: true, items: [
          { value: "src/ui", label: "ui", icon: Folder, items: [{ value: "src/ui/shell.ts", label: "shell.ts", icon: Page }] },
          { value: "src/main.ts", label: "main.ts", icon: Page },
        ] },
        { value: "README.md", label: "README.md", icon: Page },
      ],
    });
    Button({ label: "Go to shell.ts", size: "small", variant: "outlined", onclick: () => (file.value = "src/ui/shell.ts") });
  });
}
`}[e.file]??"";return a({class:"demo"},()=>{a({class:"demo-preview"},()=>{e.demo()}),a({class:"demo-bar"},()=>{L({type:"button",class:"demo-btn",ariaExpanded:t,textContent:o(()=>t.value?"Hide code":"Show code"),onclick:()=>t.value=!t.value}),Cl(i)}),X(t,()=>en(i,`Code of ${e.title}`))})}function Bl(e,t="Props"){return a({class:"table",tabIndex:0,role:"group",ariaLabel:t},()=>{qi(()=>{Vi(()=>{Dt(()=>{for(let i of["Name","Type","Default","What it does"])$t({scope:"col",textContent:i})})}),ji(()=>{for(let[i,r]of Object.entries(e))Dt(()=>{$t({scope:"row"},()=>{if(Bt(i),r.required)p({class:"required",textContent:"required"})}),Ot(()=>{Bt(r.type)}),Ot(()=>{if(r.initial)Bt(r.initial);else p({class:"none",textContent:"none"})}),Ot(()=>{Ol(r.text)})})})})})}function $l(e){let t=e.name.replace(" ",""),i=(e.also??[]).map((r)=>({...r,id:`props-${r.name.toLowerCase()}`,title:`Props of ${r.name}`}));ti({class:"page"},()=>{Qt(e.name),b({class:"intro",textContent:e.intro}),en(`import { ${(e.imports??[t,...i.map((r)=>r.name)]).join(", ")} } from "@fia/ui";`,"Import");for(let r of e.sections)ei(()=>{Ae({id:r.id,textContent:r.title}),Ol(r.text),du(r)});ei(()=>{Ae({id:"props",textContent:"Props"}),Bl(e.props)});for(let r of i)ei(()=>{Ae({id:r.id,textContent:r.title}),Bl(r.props,r.title)})}),Xi(e.slug,[...e.sections,{id:"props",title:"Props"},...i])}var Dl={autocomplete:()=>{it({label:"City",value:o(u("lis")),options:[{value:"lis",label:"Lisbon"}]})},button:()=>{v({label:"Save",onclick:()=>{}})},checkbox:()=>{a({class:"pair"},()=>{ie({label:"News",checked:o(u(!0))}),ie({label:"Offers",checked:o(u(!1))})})},"radio-group":()=>{Ke({label:"Plan",value:o(u("team")),options:[{value:"free",label:"Free"},{value:"team",label:"Team"}]})},select:()=>{pt({label:"Month",value:o(u("july")),options:[{value:"july",label:"July"}]})},slider:()=>{Je({label:"Volume",value:o(u(60))})},switch:()=>{a({class:"pair"},()=>{Be({label:"Sound",checked:o(u(!0))}),Be({label:"Alarm",checked:o(u(!1))})})},"text-field":()=>{ue({label:"Your name",value:o(u("Ada")),autocomplete:"name"})},"number-field":()=>{qe({label:"Guests",value:o(u(2)),min:1,max:8})},"date-field":()=>{_e({label:"Arrival",value:o(u("2027-04-02"))})},rating:()=>{zt({label:"Your stay",value:o(u(4))})},"checkbox-group":()=>{ft({label:"Toppings",value:()=>["cheese"],onchange:()=>{},options:[{value:"cheese",label:"Cheese"},{value:"olives",label:"Olives"}]})},"file-field":()=>{a({class:"file-picture"},()=>{b("Drop a file here")})},popover:()=>{a({class:"popover-picture"},()=>{v({label:"Filters",size:"small",variant:"outlined",color:"neutral",onclick:()=>{}}),a({class:"popover-picture-box"},()=>{b("Open now"),b("With a garden")})})},timeline:()=>{a({class:"timeline-picture"},()=>{Nt({label:"Parcel"},()=>{ze({label:"Delivered",color:"success"}),ze({label:"On its way"}),ze({label:"Sent"})})})},"tree-view":()=>{a({class:"full"},()=>{Gt({label:"Folders",value:o(u("a")),items:[{value:"src",label:"src",items:[{value:"a",label:"main.ts"}]}]})})},"bottom-navigation":()=>{a({class:"bottom-picture"},()=>{for(let e of["Home","Search","Saved"])b(e)})},"toggle-button":()=>{Ft({label:"Show",labelHidden:!0,value:o(u("list")),options:[{value:"list",label:"List"},{value:"map",label:"Map"}]})},divider:()=>{a({class:"full"},()=>{rt({label:"or"})})},list:()=>{a({class:"full"},()=>{Ye({label:"People"},()=>{for(let e of["Ada","Grace"])De({label:e,start:()=>de({name:e,size:"small",decorative:!0})})})})},skeleton:()=>{a({class:"full"},()=>{at({label:"Loading",shape:"list",count:2})})},"app-bar":()=>{a({class:"bar-picture"},()=>{b({class:"bar-picture-title",textContent:"Lamps"}),b("Shop"),b("Repairs")})},link:()=>{a({class:"in-a-row"},()=>{Me({label:"See all trips",href:"#/link"})})},stepper:()=>{a({class:"stepper-picture"},()=>{ht({label:"Order",vertical:!0,step:2,steps:[{label:"Delivery"},{label:"Payment"}]})})},avatar:()=>{a({class:"in-a-row"},()=>{for(let e of["Ada Lovelace","Grace Hopper","Alan Turing"])de({name:e})})},badge:()=>{Tt({count:3,label:(e)=>`${e} unread messages`},()=>v({label:"Inbox",variant:"outlined",onclick:()=>{}}))},chip:()=>{a({class:"in-a-row"},()=>{Ge({label:"Paid",color:"success"}),Ge({label:"Vegan",color:"primary",onremove:()=>{}})})},progress:()=>{ot({label:"Uploading",value:60})},breadcrumbs:()=>{vi({pages:[{label:"Shop",href:"#/breadcrumbs"}],current:"Lamps"})},pagination:()=>{Ht({page:o(u(2)),pages:3})},table:()=>{a({class:"full"},()=>{Ze({caption:"Trains",rows:[{to:"Porto",at:"09:30"},{to:"Faro",at:"10:02"}],columns:[{header:"To",cell:(e)=>e.to},{header:"Leaves",cell:(e)=>e.at,align:"end"}]})})},tooltip:()=>{a({class:"tooltip-picture"},()=>{b({class:"tooltip-picture-text",textContent:"Anyone can see it"}),v({label:"Share",onclick:()=>{}})})},snackbar:()=>{a({class:"snackbar-picture"},()=>{b("Photo deleted."),b("Undo")})},drawer:()=>{a({class:"drawer-picture"},()=>{a({class:"drawer-picture-panel"},()=>{for(let e of["Inbox","Sent","Drafts"])b(e)})})},menu:()=>{a({class:"menu-picture"},()=>{for(let e of["Rename","Copy","Delete"])b(e)})},alert:()=>{$e({severity:"success",text:"Changes saved."}),$e({severity:"error",text:"Payment failed."})},dialog:()=>{a({class:"dialog-picture"},()=>{b({class:"dialog-picture-title",textContent:"Delete it?"}),v({label:"Delete",size:"small",color:"error",onclick:()=>{}})})},accordion:()=>{a({class:"full"},()=>{Ie({title:"Monday",open:!0},()=>{b("The river.")}),Ie({title:"Tuesday"},()=>{b("The castle.")})})},card:()=>{Ct({title:"Dunes",level:4,media:()=>a({class:"media-picture"})},()=>{b("Two days.")})},tabs:()=>{Rt({label:"About this lamp",value:o(u("details")),tabs:[{value:"details",label:"Details",content:()=>void b("Oak and brass.")},{value:"reviews",label:"Reviews",content:()=>void b("4.6 out of 5.")}]})}};function uu(e){return N({class:"card"},()=>{a({class:"card-picture",inert:!0,ariaHidden:!0},()=>{Dl[e.slug]?.()}),Xt(()=>{V({href:`#/${e.slug}`,textContent:e.name})})})}function Hl(){ti({class:"page"},()=>{Qt("Components"),b({class:"intro",textContent:"Every Fia UI component. Each one works with a keyboard and a screen reader, in light and dark."});for(let e of ai)ei(()=>{Ae({id:e.id,textContent:e.title}),ne({class:"cards"},()=>{for(let t of e.components)uu(t)})})}),Xi("",ai)}var cu="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 256 256%22 fill=%22none%22%3E%3Ctitle%3EFia%3C/title%3E%3Cdefs%3E%3ClinearGradient id=%22fia-gradient%22 gradientUnits=%22userSpaceOnUse%22 x1=%2256%22 y1=%2240%22 x2=%22200%22 y2=%22216%22%3E%3Cstop offset=%220%22 stop-color=%22%236366f1%22 /%3E%3Cstop offset=%221%22 stop-color=%22%2314b8a6%22 /%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M170 56H78V200M78 128H142%22 stroke=%22url(%23fia-gradient)%22 stroke-width=%2228%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 /%3E%3Ccircle cx=%22170%22 cy=%2256%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3Ccircle cx=%22142%22 cy=%22128%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3Ccircle cx=%2278%22 cy=%22200%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3C/svg%3E";function fu(){ti({class:"page"},()=>{Qt("Page not found"),b(()=>{V("#/","See all components")})})}ps({lang:"en"},()=>{fs(()=>{os("Components · Fia UI"),ns({name:"description",content:"Accessible UI components for Fia, with live examples and their code."}),ss({rel:"icon",type:"image/svg+xml",href:cu}),hs(Al),zr()}),cs(()=>{Wl(),Il(()=>{Ce(()=>[Ci.value],(e)=>{let t=Zi(e);if(e==="")Hl();else if(t)$l(t);else fu()})})})});xt(()=>{Ll(),R(()=>{let{anchor:e}=rn.value;requestAnimationFrame(()=>{let t=e===""?void 0:ci(`#${CSS.escape(e)}`);if(t?.ok)t.value.scrollIntoView();else window.scrollTo(0,0)})})});
