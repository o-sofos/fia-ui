function At(e,t){return`[Fia ${e}] ${t} See https://o-sofos.github.io/fia/#/errors#${e.toLowerCase()}`}var F=void 0;var $r=Symbol("fia.result");function ot(e){return{[$r]:!0,ok:!0,status:"ok",value:e}}function Ze(e){return{[$r]:!0,ok:!1,status:"err",error:e}}function pt(e){return typeof e==="object"&&e!==null&&$r in e}function Or(e,t){try{return ot(e())}catch(r){return Ze(t!==void 0?t(r):r)}}var dr=0,ur=[],Fr=[],qr=[],Gi=[],Vi=[],_=void 0,Hr=0,mt=0,nr=[],Wr=!1,it=void 0;function jr(e){let t=he;if(t!==void 0)if(t.owned===void 0)t.owned=[e];else t.owned.push(e)}function Ui(){return{owned:void 0,parent:he,context:void 0}}var he=void 0;function q(e){jr(e)}function Gt(){return he}function nt(e){let t=Ui();return Ot(t,()=>gt(()=>e(()=>Ke(t))))}function Ot(e,t){let r=he;he=e;try{return t()}finally{he=r}}function Ke(e){let t=e.owned;if(!t)return;e.owned=void 0;for(let r=t.length-1;r>=0;r--){let o=t[r];if(typeof o==="function")o();else o.dispose()}}var _i=Symbol("fia.catch");function Xa(e,t){for(;e!==void 0;e=e.parent){let r=e.context?.[_i];if(r!==void 0)return r(t),!0}return!1}function bt(e){zr++;try{return gt(e)}finally{zr--}}var zr=0;function gt(e){let t=_;_=void 0;try{return e()}finally{_=t}}function es(e){if(he!==void 0&&zr===0)F("W104",e)}function Gr(e){let t={notify(){},deps:[],depVersions:[],depSlots:[],runStart:++dr},r=_;_=t;try{e()}catch{}finally{_=r}let o=t.deps.length>0;return qt(t),o}function Yi(e){let t=_;if(t!==void 0)Ji(t,e)}function Ji(e,t){if(t.trackedAt>e.runStart){if(t.tracker===e||e.deps.includes(t)){t.tracker=e;return}}let r=e.deps.length,o=t.subs.length;if(e.deps===qr)e.deps=[t],e.depVersions=[t.version],e.depSlots=[o];else e.deps.push(t),e.depVersions.push(t.version),e.depSlots.push(o);if(t.subs===ur)t.subs=[e],t.subSlots=[r];else t.subs.push(e),t.subSlots.push(r);t.tracker=e,t.trackedAt=++dr}function ar(e){if(F!==void 0&&_!==void 0){if(!("owned"in _))F("W102",e);else if(_.deps.includes(e))F("W106",e)}e.version=++Hr;let t=e.subs;for(let r=0;r<t.length;r++)t[r].notify();if(mt===0)cr()}function cr(){if(Wr)return;Wr=!0;let e,t=!1;for(let r=0;r<nr.length;r++)try{nr[r].validate()}catch(o){if(!t)t=!0,e=o}if(nr.length=0,Wr=!1,t)throw e}function Zi(e){let{deps:t,depVersions:r}=e;for(let o=0;o<t.length;o++){let i=t[o];if(i.refresh)i.refresh();if(i.version!==r[o])return!0}return!1}function qt(e){let t=e.deps;if(t.length===0)return;let r=e.depSlots;for(let o=0;o<t.length;o++){let i=t[o],n=r[o],{subs:l,subSlots:d}=i,c=l.pop(),p=d.pop();if(n<l.length)l[n]=c,d[n]=p,c.depSlots[p]=n;else if(n===0&&i.release!==void 0)i.release(i)}t.length=0,e.depVersions.length=0,r.length=0}function at(e){mt++;try{e()}finally{if(--mt===0)cr()}}function Y(e){let t=me(e);return()=>t.dispose()}var Lt=1,Dr=2;class Ki{deps=qr;depVersions=Gi;depSlots=Vi;runStart=0;owned=void 0;parent;context=void 0;#t=Lt;#o;constructor(e,t){this.#o=e,this.parent=t}notify(){if((this.#t&(Lt|Dr))===Lt)this.#t|=Dr,nr.push(this)}validate(){if(this.#t&=~Dr,(this.#t&Lt)!==0&&Zi(this))this.run()}run(){if(it!==void 0)it("run",this);Ke(this),qt(this);let e=_,t=he;this.runStart=++dr,_=this,he=this;try{this.#o()}catch(r){if(!Xa(this.parent,r))throw r}finally{_=e,he=t}}dispose(){if((this.#t&Lt)===0)return;this.#t&=~Lt,Ke(this),qt(this)}}function me(e){if(F!==void 0&&he===void 0)F("W101",e);return ts(e)}function ts(e){let t=new Ki(e,he);if(jr(t),it!==void 0)it("effect",t);return t.run(),t}var Qi=Symbol("signal"),Vr=Symbol("peek"),Xi=Object.create(Function.prototype,{value:{get(){return this()}},peek:{value(){return this(Vr)}},[Qi]:{value:!0}}),rs=Object.create(Xi,{value:{get(){return this()},set(e){this(e)}}});function or(e,t=!1){let r={version:0,subs:ur,subSlots:Fr,tracker:void 0,trackedAt:0},o=e,i=function(n){if(arguments.length>0){if(n===Vr)return o;if(t)throw TypeError(ns());if(!Object.is(o,n))o=n,ar(r);return}if(Yi(r),_===void 0&&F!==void 0&&!t)es(i);return o};return Object.setPrototypeOf(i,rs),i}var ht=1,$t=2,Rr=4,ir=8;class en{version=0;subs=ur;subSlots=Fr;tracker=void 0;trackedAt=0;deps=qr;depVersions=Gi;depSlots=Vi;runStart=0;#t;#o=void 0;#e=ht;#r=void 0;constructor(e){this.#t=e}notify(){if((this.#e&ht)!==0)return;this.#e|=ht;let e=this.subs;for(let t=0;t<e.length;t++)e[t].notify()}refresh(){let e=this.#e;if((e&ht)===0)return;if(this.#e=e&~ht,(e&($t|Rr))===$t&&!Zi(this))return;if(this.#e&=~Rr,it!==void 0)it("run",this);qt(this);let t=_,r=he;this.runStart=++dr,_=this,he=void 0;let o;try{o=this.#t()}catch(i){this.#r=i,this.#e=(this.#e|$t|ir)&~ht,this.version=++Hr;return}finally{_=t,he=r}if((this.#e&($t|ir))!==$t||!Object.is(this.#o,o))this.#o=o,this.#e=(this.#e|$t)&~ir,this.#r=void 0,this.version=++Hr}read(e){if(this.refresh(),!e)Yi(this);if((this.#e&ir)!==0)throw this.#r;return this.#o}dispose(){qt(this),this.#e|=ht|Rr}}function os(e){let t=new en(e);if(jr(t),it!==void 0)it("computed",t,t);t.refresh();let r=function(o){return t.read(o===Vr)};return Object.setPrototypeOf(r,Xi),r}var tn=Symbol("mutable"),is=Symbol("shallow"),ns=()=>At("E001","Cannot write a read-only signal. Create it with $(Mut(value)), or derive it with $(() => ...)."),Fi=(e,t,r)=>At(e,`Cannot ${t} the read-only store key "${String(r)}". Make it writable where the store is created: $(obj, "${String(r)}"), $(Mut(obj)) or Mut(value).`);function u(e){return{value:e,[tn]:!0}}function as(e){return e!==null&&typeof e==="object"&&e[is]===!0}function pe(e){return e!==null&&typeof e==="object"&&e[tn]===!0}function ss(e){return e!==null&&typeof e==="object"&&sr in e}function st(e){return ss(e)?e[sr]:e}var Nr=Symbol("reactive-proxy"),sr=Symbol("raw"),Ir=Symbol("iterate"),Ft=Symbol("items");function rn(e){if(_!==void 0&&lr(e))e[Ft]}var ls={push:!0,pop:!0,shift:!0,unshift:!0,splice:!0,sort:!0,reverse:!0,fill:!0,copyWithin:!0};function ds(e){return function(...t){let r=_;_=void 0,mt++;try{return e.apply(this,t)}finally{if(_=r,--mt===0)cr()}}}function qi(e){if(e.length===1){ar(e[0]);return}mt++;try{for(let t=0;t<e.length;t++)ar(e[t])}finally{if(--mt===0)cr()}}function lr(e){return e!==null&&typeof e==="object"&&Nr in e}function Br(e,t){return typeof e==="boolean"?e:e.has(t)}var ji=new WeakMap;class on{#t=void 0;#o=void 0;#e;#r;constructor(e,t){this.#e=e,this.#r=t}#i(e){let t=_;if(t===void 0)return;let r=this.#t??=new Map,o=r.get(e);if(o===void 0)o={version:0,subs:ur,subSlots:Fr,tracker:void 0,trackedAt:0},r.set(e,o);Ji(t,o)}#n(e,t,r){let o=ji.get(t);if(o!==void 0){let n=r?o.mutable:o.readonly;if(n!==void 0)return n}else o={},ji.set(t,o);let i=jt(e,r);if(r)o.mutable=i;else o.readonly=i;return i}get(e,t,r){if(t===sr||t==="$raw")return e;if(t===Nr)return!0;if(t===Ft){if(this.#e)this.#i(Ft);return}let o=Reflect.get(e,t,r);if(this.#e&&typeof o==="function"&&ls[t]===!0)return(this.#o??={})[t]??=ds(o);if(this.#i(t),pe(o)){let i=o.value;if(i!==null&&typeof i==="object")return this.#n(i,o,!0);return i}if(o!==null&&typeof o==="object"&&!lr(o)&&!pt(o))return this.#n(o,o,Br(this.#r,t));return o}set(e,t,r,o){let i=Br(this.#r,t),n=Reflect.get(e,t,o);if(!i&&pe(n)){if(n.value===null||typeof n.value!=="object")this.#a(t),i=!0}if(!i)throw TypeError(Fi("E002","write",t));let l=st(r),d=n!==void 0||Object.prototype.hasOwnProperty.call(e,t);if(d&&Object.is(n,l))return!0;let c=this.#e,p=c?e.length:0;Reflect.set(e,t,l,o);let g=this.#t;if(g===void 0)return!0;let x=g.get(t);if(d&&!c){if(x)ar(x);return!0}let m=[];if(x)m.push(x);if(!d){let f=g.get(Ir);if(f)m.push(f)}if(c){let f=g.get(Ft);if(f)m.push(f);let w=e.length;if(t!=="length"&&w!==p){let M=g.get("length");if(M)m.push(M)}else if(t==="length"&&w<p)for(let M=w;M<p;M++){let k=g.get(String(M));if(k)m.push(k)}}if(m.length>0)qi(m);return!0}#a(e){if(this.#r===!1)this.#r=new Set;if(this.#r instanceof Set)this.#r.add(e)}has(e,t){if(t===Nr||t===sr||t==="$raw")return!0;return this.#i(t),Reflect.has(e,t)}ownKeys(e){if(this.#i(Ir),Array.isArray(e))this.#i("length");return Reflect.ownKeys(e)}deleteProperty(e,t){let r=Br(this.#r,t);if(!r){let l=Reflect.get(e,t);if(pe(l)){if(l.value===null||typeof l.value!=="object")this.#a(t),r=!0}}if(!r)throw TypeError(Fi("E003","delete",t));let o=Reflect.has(e,t),i=Reflect.deleteProperty(e,t),n=this.#t;if(o&&i&&n!==void 0){let l=[],d=n.get(t);if(d)l.push(d);let c=n.get(Ir);if(c)l.push(c);if(this.#e){let p=n.get(Ft);if(p)l.push(p)}if(l.length>0)qi(l)}return i}}function jt(e,t=!1){if(t===!1||t instanceof Set&&t.size===0){let i=!1;for(let n in e)if(pe(e[n])){i=!0;break}if(Array.isArray(e)&&!i){for(let n=0;n<e.length;n++)if(pe(e[n])){i=!0;break}}if(!i){if(Array.isArray(e))for(let n=0;n<e.length;n++){let l=e[n];if(l&&typeof l==="object"&&!pe(l)&&!lr(l)&&!pt(l))e[n]=jt(l,!1)}else for(let n in e){let l=e[n];if(l&&typeof l==="object"&&!pe(l)&&!lr(l)&&!pt(l))e[n]=jt(l,!1)}Object.freeze(e)}}return new Proxy(e,new on(Array.isArray(e),t))}function a(e,...t){if(typeof e==="function")return os(e);if(as(e))return or(e.value,!1);if(e!==null&&typeof e==="object"&&!pe(e)){if(pt(e))return or(e,!0);return jt(e,new Set(t))}if(pe(e)){if(typeof e.value==="object"&&e.value!==null&&!pt(e.value))return jt(e.value,!0);return or(e.value,!1)}return or(e,!0)}function R(e){return typeof e==="function"&&e[Qi]===!0}function Vt(e,t=document){let r;try{r=t.querySelector(e)}catch(o){return Ze({kind:"invalid-selector",selector:e,cause:o})}return r!==null?ot(r):Ze({kind:"not-found",selector:e})}function Qe(e,t=document){try{return ot(Array.from(t.querySelectorAll(e)))}catch(r){return Ze({kind:"invalid-selector",selector:e,cause:r})}}var Le=0;var de="http://www.w3.org/1999/xhtml",C;function Ur(e){let t=C;return C=e,t}var Ut=[];function Be(e){Ut.push(e)}function He(){Ut.pop()}function j(){let e=Ut[Ut.length-1];if(e!==void 0)return e;if(F!==void 0)F("W103");return document.body}function _t(){return Ut.length>0}function an(e){let t=C!==void 0?C.region(e):null;if(t!==null)return t;let r=j(),o=document.createComment(e),i=document.createComment(`/${e}`);return r.appendChild(o),r.appendChild(i),{start:o,end:i,cursor:void 0}}function Wt(e){let t=e.cursor;if(t===void 0)return;if(e.cursor=void 0,C!==void 0)C.leave(t,e.start);else fr(e)}function fr(e){if(e.cursor!==void 0){if(C!==void 0)return;e.cursor=void 0}let t=e.end.parentNode;if(!t)return;if(t.firstChild===e.start&&t.lastChild===e.end&&t.nodeType===1){if(e.start.nextSibling===e.end)return;t.textContent="",t.appendChild(e.start),t.appendChild(e.end);return}let r=e.start.nextSibling;while(r&&r!==e.end){let o=r.nextSibling;t.removeChild(r),r=o}}function nn(e,t){let r=document.createDocumentFragment();if(t!==void 0&&t.cursor!==void 0)C?.enter(r,t.cursor);Be(r);try{return{frag:r,result:gt(e)}}finally{if(He(),t!==void 0)Wt(t)}}var _r=new Int32Array(0),Yr=new Int32Array(0),Jr=new Uint32Array(0),Zr=!1;function cs(e,t){let r=t+31>>>5,o=!Zr,i,n,l;if(o){if(Zr=!0,_r.length<t)_r=new Int32Array(t);if(Yr.length<t)Yr=new Int32Array(t);if(Jr.length<r)Jr=new Uint32Array(r);i=_r,n=Yr,l=Jr,l.fill(0,0,r)}else i=new Int32Array(t),n=new Int32Array(t),l=new Uint32Array(r);try{let d=0;for(let p=0;p<t;p++){let g=e[p];if(g<0)continue;let x=0,m=d;while(x<m){let f=x+m>>>1;if(e[i[f]]<g)x=f+1;else m=f}if(n[p]=x>0?i[x-1]:-1,i[x]=p,x===d)d++}let c=d>0?i[d-1]:-1;while(c>=0)l[c>>>5]|=1<<(c&31),c=n[c];return l}finally{if(o)Zr=!1}}function Q(e,t,r){let o=an("Show");if(F!==void 0&&!Gr(e))F("W107","Show");let i=r===void 0?void 0:t,n=r??t,l=typeof n==="function"?n:n.then,d=typeof n==="function"?void 0:n.else,c=(x)=>i?!!i(x):!!x,p,g=a(()=>{let x=e();return p=x,c(x)});me(()=>{let x=g.value;if(fr(o),!x){if(d)o.end.parentNode?.insertBefore(nn(d,o).frag,o.end);else Wt(o);return}let m={last:p,retired:!1};q(()=>{m.retired=!0});let f=a(()=>{if(m.retired)return m.last;let w=e();if(c(w))m.last=w;return m.last});o.end.parentNode?.insertBefore(nn(()=>l(f),o).frag,o.end)})}var Kr=new WeakMap,fs=0;function Qr(e,t,r){if(r)return r(e,t);if(typeof e==="object"&&e!==null){if(!Kr.has(e))Kr.set(e,fs++);return`_o:${Kr.get(e)}`}return`${typeof e}:${e}`}function $e(e,t,r){let o=an("Each"),i=[],n=new Map,l=0;q(()=>{for(let f of i)Ke(f)});let d=(f)=>{console.warn(At("W001",`Each got the key "${String(f)}" twice, so the duplicate is rendered unkeyed. Return a unique id from the key function, or remove duplicates.`))},c=(f)=>{let w=f.first;if(w===null)return;let M=w.parentNode;if(M===null)return;let k=f.last;if(w===k){M.removeChild(w);return}let T=w;while(T!==null){let P=T===k?null:T.nextSibling;M.removeChild(T),T=P}},p=(f,w,M)=>{let k=f.first;if(k===null)return;let T=f.last;if(k===T){w.insertBefore(k,M);return}let P=k;while(P!==null){let E=P===T?null:P.nextSibling;w.insertBefore(P,M),P=E}},g=(f,w,M,k,T,P)=>{let E={owned:void 0,parent:P,context:void 0,key:k,item:f,raw:w,first:null,last:null,seenAt:l},L=T.lastChild;Ot(E,()=>gt(()=>t(f,M)));let I=L===null?T.firstChild:L.nextSibling;return E.first=I,E.last=I===null?null:T.lastChild,E},x=(f,w,M,k,T,P)=>{let E={owned:void 0,parent:T,context:void 0,key:k,item:f,raw:w,first:null,last:null,seenAt:l},L=document.createDocumentFragment(),I=P?o.cursor:void 0;if(I!==void 0)C?.enter(L,I);Be(L);try{Ot(E,()=>gt(()=>t(f,M)))}finally{He()}let K=I!==void 0?I.first:null,oe=L.firstChild;if(E.first=K??oe,oe!==null)E.last=L.lastChild;else if(K!==null)E.last=I!==void 0&&I.next!==null?I.next.previousSibling:o.end.previousSibling;let ie=oe!==null&&oe===L.lastChild?oe:oe!==null?L:null;return{node:E,pending:ie}};if(F!==void 0&&!Gr(()=>(typeof e==="function"?e():e).length))F("W107","Each");me(()=>{let f=typeof e==="function"&&!Array.isArray(e)?e():e;rn(f),gt(()=>m(f))});function m(f){let w=++l,M=Gt(),k=st(f),T=k!==f,P=k.length,E=i.length,L=(h,S,A)=>r?r(S,A):Qr(h,A,void 0),I=(h,S)=>T&&(r!==void 0||pe(h))?f[S]:h,K=(h,S,A)=>{if(T&&pe(S)){let D=f[A];return Qr(D,A,r)===h.key&&(!r||h.item===D)}if(r)return h.raw===S&&Qr(h.item,A,r)===h.key;if(typeof S==="object"&&S!==null)return h.raw===S;return`${typeof S}:${String(S)}`===h.key},oe=(h,S,A)=>{let D=Array(S),U=document.createDocumentFragment();Be(U);try{for(let ge=0;ge<S;ge++){let xe=h+ge,rt=st(k[xe]),Lr=T?f[xe]:rt,Pt=L(T&&pe(rt)?Lr:rt,Lr,xe),zi=n.get(Pt);if(zi!==void 0&&zi.seenAt===w)d(Pt),Pt=Symbol();let Ni=g(Lr,rt,xe,Pt,U,M);if(D[ge]=Ni,typeof Pt!=="symbol")n.set(Pt,Ni)}}finally{He()}let V=o.end.parentNode;if(V!==null)V.insertBefore(U,A);return D};if(P===0){if(Wt(o),E>0){for(let h=0;h<E;h++)Ke(i[h]);fr(o),i=[],n.clear()}return}if(E===0){if(o.cursor!==void 0){let h=Array(P),S=Array(P);for(let D=0;D<P;D++){let U=st(k[D]),V=T?f[D]:U,ge=L(T&&pe(U)?V:U,V,D),xe=n.get(ge);if(xe!==void 0&&xe.seenAt===w)d(ge),ge=Symbol();let rt=x(V,U,D,ge,M,!0);if(h[D]=rt.node,S[D]=rt.pending,typeof ge!=="symbol")n.set(ge,rt.node)}Wt(o);let A=o.end.parentNode;if(A!==null){let D=o.end;for(let U=0;U<P;U++){let V=S[U];if(V!==null)A.insertBefore(V,D)}}i=h}else Wt(o),i=oe(0,P,o.end);return}Wt(o);let ie=o.end.parentNode,N=0,O=0,B=E-1,te=P-1;while(N<=B&&O<=te){let h=i[N],S=st(k[O]);if(K(h,S,O)){h.seenAt=w,N++,O++;continue}let A=i[B],D=st(k[te]);if(K(A,D,te)){A.seenAt=w,B--,te--;continue}if(N<B&&O<te&&ie!==null&&h.first!==null&&h.last!==null&&A.first!==null&&A.last!==null&&K(h,D,te)&&K(A,S,O)){if(h.last.nextSibling===A.first)p(A,ie,h.first);else{let V=A.last.nextSibling;p(A,ie,h.first),p(h,ie,V)}i[N]=A,i[B]=h,h.seenAt=w,A.seenAt=w,N++,O++,B--,te--;continue}break}if(N>B&&O>te)return;if(O>te){for(let h=N;h<=B;h++){let S=i[h];if(Ke(S),c(S),n.get(S.key)===S)n.delete(S.key)}i.splice(N,B-N+1);return}if(N>B){let h=N<E?i[N].first??o.end:o.end;i.splice(N,0,...oe(O,te-O+1,h));return}let H=B-N+1,G=te-O+1,ne=Array(G),Ee=Array(G),ft=new Int32Array(G),Nt=0,Mt=new Map;for(let h=0;h<H;h++)Mt.set(i[N+h],h);for(let h=0;h<G;h++){let S=O+h,A=st(k[S]),D=I(A,S),U=L(T&&pe(A)?D:A,D,S),V=n.get(U);if(V!==void 0&&V.seenAt===w){d(U);let xe=x(T?f[S]:A,A,S,Symbol(),M,!1);ne[h]=xe.node,Ee[h]=xe.pending,ft[h]=-1;continue}let ge=V!==void 0?Mt.get(V):void 0;if(V!==void 0&&ge!==void 0&&(!r||V.raw===A))V.seenAt=w,ne[h]=V,Ee[h]=null,ft[h]=ge,Nt++;else{let xe=x(T?f[S]:A,A,S,U,M,!1);ne[h]=xe.node,Ee[h]=xe.pending,ft[h]=-1,n.set(U,xe.node)}}if(Nt===0&&N===0&&B===E-1){for(let h=0;h<E;h++)Ke(i[h]);if(fr(o),n.clear(),ie!==null){let h=document.createDocumentFragment();for(let S=0;S<G;S++){let A=Ee[S];if(A!==null)h.appendChild(A)}ie.insertBefore(h,o.end)}for(let h=0;h<G;h++){let S=ne[h];if(typeof S.key!=="symbol")n.set(S.key,S)}i=ne;return}for(let h=0;h<H;h++){let S=i[N+h];if(S.seenAt===w)continue;if(Ke(S),c(S),n.get(S.key)===S)n.delete(S.key)}for(let h=0;h<G;h++){let S=ne[h];if(Ee[h]!==null&&typeof S.key!=="symbol")n.set(S.key,S)}if(ie!==null){let h=B+1<E?i[B+1].first??o.end:o.end;if(Nt===0){let S=document.createDocumentFragment();for(let A=0;A<G;A++){let D=Ee[A];if(D!==null)S.appendChild(D)}ie.insertBefore(S,h)}else{let S=cs(ft,G),A=h;for(let D=G-1;D>=0;D--){let U=ne[D],V=Ee[D];if(V!==null)ie.insertBefore(V,A);else if((S[D>>>5]&1<<(D&31))===0)p(U,ie,A);if(U.first!==null)A=U.first}}}let rr=Array(P);for(let h=0;h<N;h++)rr[h]=i[h];for(let h=0;h<G;h++)rr[N+h]=ne[h];for(let h=B+1;h<E;h++)rr[te+1+(h-(B+1))]=i[h];i=rr}}var ps=new Set(["click","dblclick","input","change","keydown","keyup","keypress","mousedown","mouseup","mouseover","mouseout","mousemove","touchstart","touchend","touchmove","focusin","focusout","submit"]),ln=Symbol("fia.click"),Xr=Symbol("fia.handlers"),sn=new Set;function hs(e){let t=e.type,r=t==="click",o=e.composedPath(),i=!1;try{for(let n=0;n<o.length;n++){let l=o[n];if(!(l instanceof Element))continue;let d=l,c=r?d[ln]:d[Xr]?.[t];if(!c)continue;if(Object.defineProperty(e,"currentTarget",{configurable:!0,value:l}),i=!0,c(e),e.cancelBubble)break}}finally{if(i)delete e.currentTarget}}function pr(e,t,r){if(Le)return;if(ps.has(t)){if(!sn.has(t))document.addEventListener(t,hs,{capture:!1,passive:!1}),sn.add(t);let o=e;if(t==="click")o[ln]=r;else{let i=o[Xr];if(!i)i={},o[Xr]=i;i[t]=r}}else e.addEventListener(t,r)}function ms(e,t){if(Le)return;let r=Gt(),o=!1;if(r)q(()=>o=!0);let i=()=>{if(o)return;o=!0;let n=()=>{for(let l of t){let d=l();if(typeof d==="function")q(d)}};if(r)Ot(r,()=>bt(n));else bt(n)};queueMicrotask(()=>{if(o)return;if(e.isConnected)i();else requestAnimationFrame(i)})}var lt=void 0,bs=(e)=>{if(lt===null)lt=[e];else if(lt!==void 0)lt.push(e)};function ke(e,t,r=e){let o=lt;lt=null,Be(r);let i;try{t(e,bs),i=lt}finally{lt=o,He()}if(i!==null)ms(e,i)}function se(e){return(t,r)=>{let o=C!==void 0?C.claim(e,de):null,i=o??document.createElement(e),n,l;if(t===void 0);else if(be(t))l=t;else if(X(t)){if(n=t,r!==void 0)l=r}if(n)J(i,n);if(l)ke(i,l);if(o===null)j().appendChild(i);else C?.close(i);return i}}function Z(e){return(t,r,o)=>{let i=C!==void 0?C.claim(e,de):null,n=i??document.createElement(e),l,d,c;if(t===void 0);else if(Xe(t)){if(l=t,r===void 0);else if(be(r))c=r;else if(X(r)){if(d=r,o!==void 0)c=o}}else if(be(t))c=t;else if(X(t)){if(d=t,r!==void 0&&be(r))c=r}if(l!==void 0)Oe(n,l);if(d)J(n,d);if(c)ke(n,c);if(i===null)j().appendChild(n);else C?.close(n);return n}}function hr(e){return(t,r,o)=>{let i=C!==void 0?C.claim(e,de):null,n=i??document.createElement(e),l,d,c,p;if(t===void 0);else if(Xe(t)){l=t;let g=o;if(typeof r==="function")g=r;else if(X(r))c=r;if(g!==void 0)if(dn(g)){if(F!==void 0)F("W105");p=g}else d=g}else if(be(t))p=t;else if(X(t)){if(c=t,r!==void 0&&be(r))p=r}if(l!==void 0)Oe(n,l);if(c)J(n,c);if(d)pr(n,"click",d);if(p)ke(n,p);if(i===null)j().appendChild(n);else C?.close(n);return n}}function mr(e){return(t)=>{let r=C!==void 0?C.claim(e,de):null,o=r??document.createElement(e);if(t)J(o,t);if(r===null)j().appendChild(o);else C?.close(o);return o}}function un(){return(e,t,r)=>{let o=C!==void 0?C.claim("img",de):null,i=o??document.createElement("img"),n,l,d;if(e===void 0);else if(typeof e==="string"){if(n=e,t===void 0);else if(typeof t==="string"){if(l=t,r!==void 0)d=r}else if(X(t))d=t}else if(X(e))d=e;if(n!==void 0){if(o!==null)C?.attr(i,"src");i.src=n}if(l!==void 0){if(o!==null)C?.attr(i,"alt");i.alt=l}if(d)J(i,d);if(o===null)j().appendChild(i);else C?.close(i);return i}}function cn(){let e=se("select");return(t,r)=>{if(t===void 0||!X(t))return e(t,r);let{value:o,...i}=t;if(o===null||o===void 0)return e(t,r);return e(i,(n,l)=>{let d=C!==void 0&&C.keep(n,"value");if(r!==void 0)r(n,l);gs(n,o,d)})}}function gs(e,t,r){let o="",i,n=()=>{if(i!==void 0&&e.contains(i))o=i.value;if(e.value=o,Le)for(let c of Array.from(e.options))c.toggleAttribute("selected",c.selected)},l=(c)=>{o=r?e.value:String(c??""),r=!1,i=void 0,n()};if(R(t))me(()=>l(t.value));else l(t);if(e.multiple)return;e.addEventListener("change",()=>{o=e.value,i=e.options[e.selectedIndex]});let d=e.ownerDocument.defaultView?.MutationObserver;if(d!==void 0)new d(n).observe(e,{childList:!0,subtree:!0,characterData:!0,attributeFilter:["value"]})}function fn(){return(e,t,r)=>{let o=C!==void 0?C.claim("a",de):null,i=o??document.createElement("a"),n,l,d,c;if(e===void 0);else if(typeof e==="string"){if(n=e,t===void 0);else if(Xe(t)){if(l=t,r!==void 0)d=r}else if(X(t))d=t}else if(be(e))c=e;else if(X(e)){if(d=e,t!==void 0&&be(t))c=t}if(n!==void 0){if(o!==null)C?.attr(i,"href");i.href=n}if(l!==void 0)Oe(i,l);if(d)J(i,d);if(c)ke(i,c);if(o===null)j().appendChild(i);else C?.close(i);return i}}var ue=new WeakMap,Dt=[],xt=new WeakMap;function Yt(e,t){return{next:e===null||t===null?null:e,last:t,first:null,dead:!1}}function eo(){return _t()?ue.get(j()):void 0}function Jt(e,t){e.next=t===e.last?null:t.nextSibling}var bn=(e)=>e.nodeType===3&&e.data.trim()==="",to=(e,t)=>e.nodeType===8&&e.data===t;function pn(e){let t=e.next;while(t!==null)if(to(t,"Portal")){let r=0;for(;;){let o=t;if(to(o,"Portal"))r++;else if(to(o,"/Portal"))r--;if(Jt(e,o),o.parentNode?.removeChild(o),t=e.next,r===0||t===null)break}}else if(bn(t))Jt(e,t),t.parentNode?.removeChild(t),t=e.next;else break;return t}function gn(e){let t=e.next,r=null,o=0;while(t!==null){let i=t===e.last?null:t.nextSibling;if(t.nodeType===8){let n=t.data;if(n==="Portal")o++;else if(n==="/Portal"&&o>0)o--;else if(o===0&&r===null)r=t}else if(t.nodeType===1&&t.localName==="script"){t=i;continue}else if(o===0&&r===null&&!bn(t))r=t;t.parentNode?.removeChild(t),t=i}return e.next=null,r}function ro(e,t){if(F!==void 0)F("W108",t);gn(e),e.dead=!0}function hn(e,t){if(e.dead||e.next===null)return;if(gn(e)!==null&&F!==void 0)F("W108",t)}var mn={claim(e,t){let r=eo();if(r===void 0||r.dead)return null;let o=pn(r);if(o!==null&&o.nodeType===1&&o.localName===e&&o.namespaceURI===t){if(Jt(r,o),r.first===null)r.first=o;if(e==="template"){let n=o.content,l=Yt(n.firstChild,n.lastChild);ue.set(o,l),ue.set(n,l)}else ue.set(o,e==="textarea"?Yt(null,null):Yt(o.firstChild,o.lastChild));let i=o;if(t===de&&i.attributes.length>0){let n=new Map;for(let l of Array.from(i.attributes))n.set(l.name,l.value);xt.set(i,n)}return i}return ro(r,o),null},close(e){let t=ue.get(e);if(t===void 0)return;if(ue.delete(e),e.localName==="template")ue.delete(e.content);let r=xt.get(e);if(r!==void 0){xt.delete(e);for(let[o,i]of r)if(e.getAttribute(o)===(i??""))e.removeAttribute(o)}if(t.next!==null&&t.next.parentNode!==e)t.next=null;hn(t,e)},attr(e,t){let r=xt.get(e);if(r===void 0||typeof r.get(t)!=="string")return;if(t==="style")e.setAttribute(t,""),r.set(t,null);else r.delete(t)},text(e,t){let r=ue.get(e);if(r===void 0||r.dead)return!1;if(e.localName==="textarea")return e.textContent===t;if(t==="")return!0;let o=r.next;if(o!==null&&o.nodeType===3&&o.data===t)return Jt(r,o),!0;return ro(r,e),!1},keep(e,t){if(!ue.has(e))return!1;if(e.localName==="select"){let{options:o,selectedIndex:i}=e,n=o[i];if(n===void 0||n.hasAttribute("selected")||e.querySelector("option[selected]")===null)return!1;return Dt.push([e,"input"],[e,"change"]),!0}let r=e;if(t==="value"?"defaultValue"in r&&r.value!==r.defaultValue:r.checked!==r.defaultChecked)return Dt.push([e,t==="value"?"input":"change"]),!0;return!1},region(e){let t=eo();if(t===void 0||t.dead)return null;let r=pn(t);if(r!==null&&r.nodeType===8&&r.data===e&&r!==t.last){let o=`/${e}`,i=0,n=r.nextSibling;while(n!==null){if(n.nodeType===8){let l=n.data;if(l===e)i++;else if(l===o&&i--===0)break}if(n===t.last){n=null;break}n=n.nextSibling}if(n!==null){let l=n;if(Jt(t,l),t.first===null)t.first=r;let d=r.nextSibling===l?null:r.nextSibling;return{start:r,end:l,cursor:Yt(d,d===null?null:l.previousSibling)}}}return ro(t,r),null},enter(e,t){t.first=null,ue.set(e,t)},share(e,t){let r=t===void 0?eo():ue.get(t);if(r!==void 0)ue.set(e,r)},leave(e,t){hn(e,t)}};function oo(e,t){let r=ue,o=Dt,i=xt;ue=new WeakMap,Dt=[],xt=new WeakMap,ue.set(e,Yt(e.firstChild,e.lastChild));let n=Ur(mn),l=Dt,d;try{d=t(),mn.close(e)}finally{Ur(n),ue=r,Dt=o,xt=i}for(let[c,p]of l)c.dispatchEvent(new Event(p,{bubbles:!0}));return d}var xs="data-fia-head",xn="data-fia-hydrate",vn,yn,wn=[],io;function kn(e){switch(e.localName){case"title":case"base":return e.localName;case"meta":{if(e.hasAttribute("charset"))return"meta charset";let t=e.getAttribute("media"),r=t!==null?` media=${t.toLowerCase()}`:"";for(let o of["name","property","http-equiv","itemprop"]){let i=e.getAttribute(o);if(i!==null)return`meta ${o}=${i.toLowerCase()}${r}`}return}case"link":{let t=e.getAttribute("rel");if(t===null)return;let r=t.toLowerCase();if(r==="canonical")return"link canonical";return`link ${r} ${e.getAttribute("href")??""} ${e.getAttribute("sizes")??""}`}default:return}}function vs(e,t){if(e===void 0)return{props:void 0,children:void 0};if(be(e))return{props:void 0,children:e};if(X(e))return{props:e,children:t};return{props:void 0,children:void 0}}function ys(e,t){vn?.();let r=document.documentElement;return vn=nt((o)=>{if(e)J(r,e);if(t)ke(r,t);return o}),r}function ws(e,t){io?.();let r=document.body,o=()=>nt((i)=>{if(e)J(r,e);if(t)ke(r,t);return i});if(r.hasAttribute(xn))r.removeAttribute(xn),io=oo(r,o);else r.replaceChildren(),io=o();return r}function ks(e,t){yn?.();for(let l of wn)l.parentNode?.removeChild(l);let r=document.head;for(let l of Array.from(r.querySelectorAll(`[${xs}]`)))l.remove();let o=new Set(Array.from(r.childNodes));yn=nt((l)=>{if(e)J(r,e);if(t)ke(r,t);return l});let i=Array.from(r.childNodes).filter((l)=>!o.has(l)),n=new Set;for(let l of i){if(!(l instanceof Element))continue;let d=kn(l);if(d!==void 0)n.add(d)}if(n.size>0)for(let l of o){if(!(l instanceof Element))continue;let d=kn(l);if(d!==void 0&&n.has(d))l.remove()}return wn=i,r}function Cs(e){if(!_t())return!0;return e!=="html"&&j()===document.documentElement}function no(e,t){let r=se(e);return(o,i)=>{if(!Cs(e))return r(o,i);let{props:n,children:l}=vs(o,i);return t(n,l)}}function Cn(){return no("html",ys)}function Sn(){return no("body",ws)}function Tn(){return no("head",ks)}function En(e){let t="";for(let r in e){let o=e[r];if(typeof o!=="object"||o===null)continue;let i="",n="";for(let l in o){let d=o[l];if(d===null||d===void 0)continue;if(typeof d==="object"&&!ao(d))n+=En({[l]:d});else i+=`${so(l)}:${br(l,d)};`}t+=`${r}{${i}${n}}`}return t}function Ss(e){return JSON.stringify(e).replace(/</g,"\\u003c")}function Ts(e){for(let t in e){let r=e[t];if(r!==null&&typeof r==="object"&&!Array.isArray(r)&&!R(r))return!0}return!1}function Mn(e,t){let r=C!==void 0?C.claim(e,de):null,o=r??document.createElement(e);if(t(o,r!==null),r===null)j().appendChild(o);else C?.close(o);return o}function Pn(){return(e,t)=>Mn("style",(r)=>{if(e===void 0)return;if(Xe(e)){if(Oe(r,e),t)J(r,t)}else if(typeof e==="object"&&e!==null&&!Array.isArray(e))if(Ts(e)){if(Oe(r,En(e)),t)J(r,t)}else J(r,e)})}function An(){return(e,t)=>Mn("script",(r)=>{if(Xe(e)){if(Oe(r,e),t&&X(t))J(r,t)}else if(X(e)){if(J(r,e),t!==void 0)Oe(r,Ss(t))}})}function Xe(e){return typeof e==="string"||typeof e==="number"||R(e)}function dn(e){return typeof e==="function"&&!R(e)&&e.length>=2}var Es={className:"class",htmlFor:"for",httpEquiv:"http-equiv",acceptCharset:"accept-charset",accessKey:"accesskey",autoCapitalize:"autocapitalize",autoComplete:"autocomplete",autoFocus:"autofocus",autoPlay:"autoplay",colSpan:"colspan",contentEditable:"contenteditable",crossOrigin:"crossorigin",dateTime:"datetime",defaultChecked:"checked",defaultValue:"value",encType:"enctype",enterKeyHint:"enterkeyhint",fetchPriority:"fetchpriority",formAction:"formaction",formEnctype:"formenctype",formMethod:"formmethod",formNoValidate:"formnovalidate",formTarget:"formtarget",hrefLang:"hreflang",imageSizes:"imagesizes",imageSrcset:"imagesrcset",inputMode:"inputmode",isMap:"ismap",maxLength:"maxlength",minLength:"minlength",noModule:"nomodule",noValidate:"novalidate",playsInline:"playsinline",readOnly:"readonly",referrerPolicy:"referrerpolicy",rowSpan:"rowspan",srcDoc:"srcdoc",srcLang:"srclang",srcSet:"srcset",tabIndex:"tabindex",useMap:"usemap",itemScope:"itemscope",itemType:"itemtype",itemId:"itemid",itemProp:"itemprop",itemRef:"itemref",popoverTarget:"popovertarget",popoverTargetAction:"popovertargetaction",shadowRootMode:"shadowrootmode",shadowRootDelegatesFocus:"shadowrootdelegatesfocus",shadowRootClonable:"shadowrootclonable",shadowRootCustomElementRegistry:"shadowrootcustomelementregistry",shadowRootSerializable:"shadowrootserializable",controlsList:"controlslist",disablePictureInPicture:"disablepictureinpicture",disableRemotePlayback:"disableremoteplayback",allowFullscreen:"allowfullscreen",attributionSrc:"attributionsrc",elementTiming:"elementtiming"},Ms={value:!0,checked:!0,selected:!0,muted:!0,currentTime:!0,volume:!0,indeterminate:!0,defaultValue:!0,defaultChecked:!0,textContent:!0,innerText:!0};function Ps(e){return Ms[e]===!0}function As(e,t,r){switch(t){case"value":if("value"in e){let o=String(r??"");if(Le&&"defaultValue"in e)e.defaultValue=o;if(C!==void 0&&C.keep(e,"value"))break;e.value=o}break;case"checked":if("checked"in e){if(Le)e.defaultChecked=Boolean(r);if(C!==void 0&&C.keep(e,"checked"))break;e.checked=Boolean(r)}break;case"selected":if("selected"in e){if(Le)e.toggleAttribute("selected",Boolean(r));e.selected=Boolean(r)}break;case"muted":if("muted"in e)e.muted=Boolean(r);break;case"currentTime":if("currentTime"in e)e.currentTime=Number(r??0);break;case"volume":if("volume"in e)e.volume=Number(r??1);break;case"indeterminate":if("indeterminate"in e)e.indeterminate=Boolean(r);break;case"defaultValue":if("defaultValue"in e)e.defaultValue=String(r??"");break;case"defaultChecked":if("defaultChecked"in e)e.defaultChecked=Boolean(r);break;case"textContent":gr(e,String(r??""));break;case"innerText":{let o=String(r??"");if(C===void 0||!C.text(e,o))e.innerText=o;break}}}var Ls=new Set(["draggable","spellcheck"]);function Ln(e){let t=Es[e];if(t!==void 0)return t;if(e.length>4&&e.startsWith("aria")){let r=e.charCodeAt(4);if(r>=65&&r<=90)return"aria-"+e.slice(4).toLowerCase()}return e}function lo(e,t,r){if(C!==void 0)C.attr(e,t==="className"||t==="classList"?"class":Ln(t));if(t==="class"||t==="className"||t==="classList")On(e,r);else if(t==="style")Ws(e,r);else if(Ps(t))As(e,t,r);else{let o=Ln(t);if(r===null||r===void 0)e.removeAttribute(o);else if(typeof r==="boolean")if(Ls.has(o)||o.startsWith("aria-"))e.setAttribute(o,String(r));else if(r)e.setAttribute(o,"");else e.removeAttribute(o);else e.setAttribute(o,String(r))}}function J(e,t){for(let r in t){let o=t[r];if(o===null||o===void 0)continue;if(typeof o!=="function")lo(e,r,o);else if(r.length>2&&r.charCodeAt(0)===111&&r.charCodeAt(1)===110){let i=r.slice(2).toLowerCase();pr(e,i,o)}else if(R(o))if(r==="textContent")me(()=>gr(e,String(o.value??"")));else if(r==="class"||r==="className")$s(e,o);else me(()=>lo(e,r,o.value));else lo(e,r,o)}}function $s(e,t){let r="",o=!0;me(()=>{let i=t.value;if(o&&C!==void 0)o=!1,C.attr(e,"class"),r=e.className;if(i===null||i===void 0||i===!1){if(r!==""||e.hasAttribute("class"))r="",e.removeAttribute("class");return}if(typeof i==="object"){On(e,i),r=e.className;return}let n=i?String(i):"";if(n!==r)if(r=n,n==="")e.removeAttribute("class");else e.className=n})}function On(e,t){if(t===null||t===void 0||t===!1)e.removeAttribute("class");else if(typeof t==="string"){if(t!==""||e.hasAttribute("class"))e.className=t}else if(Array.isArray(t))e.className=t.filter(Boolean).join(" ");else if(typeof t==="object"&&t!==null){let r=!1;for(let i in t)if(R(t[i])){r=!0;break}let o=()=>{let i=[];for(let n in t){let l=t[n];if(R(l)?l.value:l)i.push(n)}e.className=i.join(" ")};if(r)me(o);else o()}}function ao(e){return typeof e==="object"&&e!==null&&"type"in e&&typeof e.type==="string"}function uo(e){switch(e.type){case"rgb":return e.a!==void 0?`rgba(${e.r}, ${e.g}, ${e.b}, ${e.a})`:`rgb(${e.r}, ${e.g}, ${e.b})`;case"hsl":return e.a!==void 0?`hsla(${e.h}, ${e.s}%, ${e.l}%, ${e.a})`:`hsl(${e.h}, ${e.s}%, ${e.l}%)`;case"hwb":return e.a!==void 0?`hwb(${e.h} ${e.w}% ${e.b}% / ${e.a})`:`hwb(${e.h} ${e.w}% ${e.b}%)`;case"oklch":return e.a!==void 0?`oklch(${e.l}% ${e.c} ${e.h} / ${e.a})`:`oklch(${e.l}% ${e.c} ${e.h})`;case"lab":return e.alpha!==void 0?`lab(${e.l}% ${e.a} ${e.b} / ${e.alpha})`:`lab(${e.l}% ${e.a} ${e.b})`;case"lch":return e.alpha!==void 0?`lch(${e.l}% ${e.c} ${e.h} / ${e.alpha})`:`lch(${e.l}% ${e.c} ${e.h})`;case"oklab":return e.alpha!==void 0?`oklab(${e.l}% ${e.a} ${e.b} / ${e.alpha})`:`oklab(${e.l}% ${e.a} ${e.b})`;case"hex":return e.value;case"color":{let t=e.components.join(" ");return e.alpha!==void 0?`color(${e.space} ${t} / ${e.alpha})`:`color(${e.space} ${t})`}case"color-mix":{let t=typeof e.color1==="object"?uo(e.color1):e.color1,r=typeof e.color2==="object"?uo(e.color2):e.color2,o=e.percentage1!==void 0?`${e.percentage1}%`:"",i=e.percentage2!==void 0?`${e.percentage2}%`:"";return`color-mix(${e.method}, ${t} ${o}, ${r} ${i})`}}}var Os=new Set(["animationIterationCount","aspectRatio","borderImageOutset","borderImageSlice","borderImageWidth","columnCount","flex","flexGrow","flexShrink","fontSizeAdjust","fontWeight","gridArea","gridColumn","gridColumnEnd","gridColumnStart","gridRow","gridRowEnd","gridRowStart","lineClamp","lineHeight","opacity","order","orphans","scale","tabSize","webkitLineClamp","widows","zIndex","zoom","fillOpacity","floodOpacity","stopOpacity","strokeDasharray","strokeDashoffset","strokeMiterlimit","strokeOpacity"]);function so(e){if(e.startsWith("--"))return e;let t=e.replace(/([A-Z])/g,"-$1").toLowerCase();return/^(webkit|moz|ms|o)[A-Z]/.test(e)?`-${t}`:t}function br(e,t){if(t===null||t===void 0)return"";if(typeof t==="number")return Os.has(e)||e.startsWith("--")?String(t):`${t}px`;if(ao(t))return uo(t);return String(t)}function $n(e,t,r){if(t.startsWith("--")){e.setProperty(t,r);return}if(/^(webkit|moz|ms|o)[A-Z]/.test(t)){e.setProperty(so(t),r);return}try{e[t]=r}catch{e.setProperty(t,r)}}function Ws(e,t){if(typeof t==="string")e.setAttribute("style",t);else if(typeof t==="object"&&t!==null){let r=!1;for(let o in t)if(R(t[o])){r=!0;break}if(r)me(()=>{for(let o in t){let i=t[o],n=R(i)?i.value:i;$n(e.style,o,br(o,n))}});else for(let o in t){let i=t[o];$n(e.style,o,br(o,i))}}}function gr(e,t){if(C!==void 0&&C.text(e,t))return;let r=e.firstChild;if(r!==null&&r===e.lastChild&&r.nodeType===3)r.nodeValue=t;else e.textContent=t}function Oe(e,t){if(R(t))me(()=>gr(e,String(t.value)));else gr(e,String(t))}function X(e){return typeof e==="object"&&e!==null&&!R(e)&&!Array.isArray(e)}function be(e){return typeof e==="function"&&!R(e)}var ae=fn(),Wn=un(),W=hr("button"),Dn=hr("summary"),Rn=hr("option");var Rt=Z("h1"),Ce=Z("h2"),It=Z("h3"),xr=Z("h4");var b=Z("p"),s=Z("div"),In=Z("article"),Zt=Z("section");var Bn=Z("header");var Bt=Z("main");var Hn=Z("pre");var y=Z("span");var vt=Z("code");var ve=Z("label"),zn=Z("legend");var Nn=Z("caption"),yt=Z("td"),wt=Z("th"),le=Z("li");var Fn=Z("title"),We=mr("input");var qn=mr("meta"),jn=mr("link");var Me=se("ul"),Gn=se("ol");var vr=se("table"),yr=se("tbody"),wr=se("thead");var kt=se("tr");var ze=se("form"),Vn=se("fieldset"),Un=se("details"),_n=se("dialog"),Ne=se("nav");var Yn=cn();var Jn=Sn(),Zn=Tn(),Kn=Cn();var Qn=An(),Xn=Pn(),ea=Z("textarea");var ta=se("progress");var kr="http://www.w3.org/2000/svg",Ds="http://www.w3.org/1999/xlink",Rs={fillOpacity:"fill-opacity",fillRule:"fill-rule",strokeOpacity:"stroke-opacity",strokeWidth:"stroke-width",strokeLinecap:"stroke-linecap",strokeLinejoin:"stroke-linejoin",strokeDasharray:"stroke-dasharray",strokeDashoffset:"stroke-dashoffset",strokeMiterlimit:"stroke-miterlimit",clipPath:"clip-path",clipRule:"clip-rule",colorInterpolation:"color-interpolation",colorInterpolationFilters:"color-interpolation-filters",fontFamily:"font-family",fontSize:"font-size",fontStyle:"font-style",fontWeight:"font-weight",fontVariant:"font-variant",fontStretch:"font-stretch",textAnchor:"text-anchor",dominantBaseline:"dominant-baseline",letterSpacing:"letter-spacing",wordSpacing:"word-spacing",textDecoration:"text-decoration",shapeRendering:"shape-rendering",textRendering:"text-rendering",imageRendering:"image-rendering",pointerEvents:"pointer-events",transformOrigin:"transform-origin",vectorEffect:"vector-effect",markerStart:"marker-start",markerMid:"marker-mid",markerEnd:"marker-end",stopColor:"stop-color",stopOpacity:"stop-opacity",floodColor:"flood-color",floodOpacity:"flood-opacity",lightingColor:"lighting-color"},Is=Rs,Bs={begin:"beginEvent",end:"endEvent",repeat:"repeatEvent"};function ra(e,t){for(let[r,o]of Object.entries(t)){if(r.startsWith("on")&&typeof o==="function"){let l=r.slice(2).toLowerCase();e.addEventListener(Bs[l]??l,o);continue}let i=Is[r]??(/^aria[A-Z]/.test(r)?`aria-${r.slice(4).toLowerCase()}`:r),n=(l)=>{if(l===null||l===void 0)e.removeAttribute(i);else e.setAttributeNS(r.startsWith("xlink:")?Ds:null,i,String(l))};if(R(o))me(()=>n(o.value));else n(o)}}function Hs(e,t,r){let o=[],i={appendChild:(n)=>(o.push(n),n)};if(r)C?.share(i,e);Be(i);try{t()}finally{He()}for(let n of o)e.appendChild(n)}function co(e){return(t,r)=>{let o=C!==void 0?C.claim(e,kr):null,i=o??document.createElementNS(kr,e),n=null,l=null;if(typeof t==="function")l=t;else if(t){if(n=t,typeof r==="function")l=r}if(n)ra(i,n);if(l)Hs(i,l,o!==null);if(o===null)j().appendChild(i);else C?.close(i);return i}}function Cr(e){return(t)=>{let r=C!==void 0?C.claim(e,kr):null,o=r??document.createElementNS(kr,e);if(t)ra(o,t);if(r===null)j().appendChild(o);else C?.close(o);return o}}var ce=co("svg");var fo=co("defs");var po=Cr("rect"),Fe=Cr("circle");var Pe=Cr("path");var ho=co("linearGradient");var Sr=Cr("stop");var zs=`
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

@media (prefers-reduced-motion: reduce) {
  .fui-button, .fui-input, .fui-check, .fui-radio, .fui-switch-track, .fui-switch-track::before, .fui-accordion-title::after { transition: none; }
  .fui-spinner, .fui-progress:indeterminate, .fui-progress-ring:not([aria-valuenow]) { animation-duration: 3s; }
  .fui-progress-part, .fui-progress::-webkit-progress-value { transition: none; }
  .fui-drawer[open], .fui-snackbar { animation: none; }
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
}

/* A finger, or a hand that isn't steady, needs more than a mouse does */
@media (pointer: coarse) {
  .fui-button, .fui-button-small, .fui-input, .fui-choice, .fui-switch, .fui-menu-item, .fui-option, .fui-page, .fui-page-gap, .fui-tab, .fui-table-sort, .fui-snackbar-action { min-height: 44px; }
  .fui-button-icon, .fui-button-icon.fui-button-small { width: 44px; }
  .fui-slider { height: 44px; }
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
`;function mo(){return Xn(zs)}function ye(e,t){let{title:r,open:o=!1,group:i,level:n}=e;return Un({class:"fui-accordion",...i===void 0?{}:{name:i},open:o,ontoggle:(l)=>{if(typeof o!=="boolean")o.value=l.currentTarget.open}},()=>{Dn({class:"fui-accordion-title"},()=>{if(n===2)Ce({class:"fui-accordion-heading",textContent:r});else if(n===3)It({class:"fui-accordion-heading",textContent:r});else if(n===4)xr({class:"fui-accordion-heading",textContent:r});else y(r)}),s({class:"fui-accordion-body"},t)})}var Se=(e)=>ce({class:"fui-icon",ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},()=>{Pe({d:e})}),qe="M18 6 6 18M6 6l12 12";var Ns={info:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM12 11v5M12 8h.01",success:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18ZM8 12.5l2.7 2.7L16 9.5",warning:"M12 4 2.8 20h18.4L12 4ZM12 10v4.5M12 17.2h.01",error:"M8 3h8l5 5v8l-5 5H8l-5-5V8l5-5ZM12 8v5M12 16.2h.01"},Fs={info:"Information",success:"Success",warning:"Warning",error:"Error"};function Te(e){let{text:t,title:r,severity:o="info",severityLabel:i=Fs[o],open:n,closeLabel:l="Close"}=e,d=s({class:"fui-alert-region",role:o==="warning"||o==="error"?"alert":"status",tabIndex:-1},()=>{let c=()=>{s({class:["fui-alert",`fui-${o==="info"?"primary":o}`]},()=>{if(Se(Ns[o]),i!=="")y({class:"fui-hidden",textContent:`${i}: `});if(s({class:"fui-alert-text"},()=>{if(r!==void 0)b({class:"fui-alert-title",textContent:r});b(t)}),n)W({type:"button",class:"fui-close",ariaLabel:l,onclick:()=>{n.value=!1,d.focus()}},()=>{Se(qe)})})};if(n)Q(n,c);else c()});return d}var je=8,qs=80;function Ht({anchor:e,box:t,open:r,side:o="bottom",align:i="start",gap:n=6,wide:l=!1,most:d=1/0,onopen:c}){let p=()=>{let g=e.getBoundingClientRect(),{clientWidth:x,clientHeight:m}=document.documentElement,f=window.visualViewport,w=f?.offsetTop??0,M=f?w+f.height:m;if(l)t.style.minWidth=`${g.width}px`;t.style.maxWidth=`${x-2*je}px`;let k=t.scrollHeight+t.offsetHeight-t.clientHeight,T=t.offsetWidth,P=(B)=>`${Math.max(je,Math.min(B,x-je-T))}px`,E=g.left-n-je,L=x-g.right-n-je;if((o==="left"||o==="right")&&T<=Math.max(E,L)){let B=o==="left"?T<=E:T>L,te=m-2*je,H=Math.min(k,te);t.style.maxHeight=`${te}px`,t.style.top=`${Math.max(je,Math.min(g.top+(g.height-H)/2,m-je-H))}px`,t.style.left=P(B?g.left-n-T:g.right+n);return}let I=g.top-w-n-je,K=M-g.bottom-n-je,oe=Math.min(k,d),ie=o==="bottom"?oe>K&&I>K:oe<=I||I>=K,N=Math.min(Math.max(ie?I:K,qs),d);t.style.maxHeight=`${N}px`,t.style.top=`${ie?g.top-n-Math.min(k,N):g.bottom+n}px`;let O=getComputedStyle(e).direction==="rtl"?g.right-T:g.left;t.style.left=P(i==="center"?g.left+(g.width-T)/2:O)};Y(()=>{if(!r.value)return;bt(()=>{if("showPopover"in t)t.showPopover();p(),document.addEventListener("scroll",p,{capture:!0,passive:!0}),window.addEventListener("resize",p),window.visualViewport?.addEventListener("resize",p);let g=new ResizeObserver(p);g.observe(t),g.observe(e),q(()=>{if(document.removeEventListener("scroll",p,{capture:!0}),window.removeEventListener("resize",p),window.visualViewport?.removeEventListener("resize",p),g.disconnect(),"hidePopover"in t&&t.isConnected)t.hidePopover()}),c?.()})})}function Tr(e,t,r){Y(()=>{if(!t.value)return;let o=(i)=>{if(i.target instanceof Node&&!e.contains(i.target))r()};document.addEventListener("click",o,{capture:!0}),q(()=>document.removeEventListener("click",o,{capture:!0}))})}var js=0,z=(e)=>`fui-${e}-${++js}`;var oa=(e)=>typeof e==="string"?e:e?.value??"",Ge=({error:e})=>a(()=>oa(e)===""?void 0:"true"),Ve=(e,{helper:t,error:r})=>a(()=>[oa(r)===""?"":`${e}-error`,t===void 0?"":`${e}-help`].filter((o)=>o!=="").join(" ")||void 0);function Ue(e,{helper:t,error:r}){if(r!==void 0)b({id:`${e}-error`,class:"fui-message fui-message-error",role:"alert",textContent:r});if(t!==void 0)b({id:`${e}-help`,class:"fui-message",textContent:t})}var Kt=(e)=>e.normalize("NFD").replace(/\p{M}/gu,"").trim().toLowerCase();function _e(e){let{value:t,options:r,empty:o="No matches",goneLabel:i=(O)=>`${O} is not an option`,placeholder:n,name:l,required:d=!1,disabled:c=!1,inputMode:p,enterKeyHint:g}=e,x=z("field"),m=a(u(!1)),f=a(u(void 0)),w=a(u(void 0)),M=a(u("")),k=()=>typeof r==="function"?r():r,T=a(()=>{let O=t.value;return f.value??k().find((B)=>B.value===O)?.label??""}),P=a(()=>{let O=Kt(f.value??"");return O===""?[...k()]:k().filter((B)=>Kt(B.label).includes(O))}),E=a(()=>m.value&&P.value.length===0),L=new Map,I=(O)=>{if(w.value=O,O!==void 0)L.get(O)?.scrollIntoView({block:"nearest"})},K=()=>{m.value=!1,w.value=void 0},oe=(O)=>{if(O.disabled)return;at(()=>{t.value=O.value,f.value=void 0}),K()},ie=()=>{let O=f.peek();if(O!==void 0){let B=Kt(O)===""?void 0:k().find((te)=>!te.disabled&&Kt(te.label)===Kt(O));if(B)oe(B);else f.value=void 0,M.value=O.trim()}K()};return s({class:"fui-field"},(O)=>{ve({class:"fui-label",htmlFor:x},()=>{if(y(e.label),d)y({class:"fui-star",ariaHidden:!0,textContent:" *"})});let B=We({id:x,type:"text",role:"combobox",class:"fui-input fui-combo",autocomplete:"off",value:T,required:d,disabled:c,ariaAutoComplete:"list",ariaExpanded:m,ariaControls:`${x}-list`,ariaActiveDescendant:a(()=>w.value===void 0?void 0:N(w.value)),ariaInvalid:Ge(e),ariaDescribedBy:Ve(x,e),...n===void 0?{}:{placeholder:n},...p===void 0?{}:{inputMode:p},...g===void 0?{}:{enterKeyHint:g},oninput:(H)=>{let G=H.currentTarget.value;at(()=>{if(f.value=G,M.value="",G==="")t.value=void 0;m.value=!0}),I(G===""?void 0:P.value.find((ne)=>!ne.disabled)?.value)},onclick:()=>m.value=!0,onkeydown:(H)=>{if(H.key==="ArrowDown"||H.key==="ArrowUp"){H.preventDefault();let G=m.peek();m.value=!0;let ne=P.value.filter((Mt)=>!Mt.disabled),Ee=ne.findIndex((Mt)=>Mt.value===(G?w.peek():t.peek())),ft=H.key==="ArrowDown"?1:-1,Nt=!G&&Ee!==-1?Ee:Ee===-1?ft===1?0:ne.length-1:(Ee+ft+ne.length)%ne.length;I(ne[Nt]?.value)}else if(H.key==="Enter"){let G=P.value.find((ne)=>ne.value===w.peek());if(m.peek()&&G)H.preventDefault(),oe(G);else ie()}else if(H.key==="Escape"&&m.peek())H.preventDefault(),K()},onfocusout:(H)=>{if(document.activeElement!==H.currentTarget)ie()}});if(l!==void 0)We({type:"hidden",name:l,disabled:c,value:a(()=>t.value??"")});let te=s({id:`${x}-list`,role:"listbox",ariaLabel:e.label,class:"fui-floating fui-list-box",popover:"manual",hidden:a(()=>!m.value),onmousedown:(H)=>H.preventDefault()},()=>{$e(P,(H)=>{let G=s({id:N(H.value),role:"option",class:{"fui-option":!0,"fui-option-at":a(()=>w.value===H.value)},ariaSelected:a(()=>t.value===H.value?"true":"false"),ariaDisabled:H.disabled?"true":"false",textContent:H.label,onclick:()=>oe(H)});L.set(H.value,G),q(()=>L.delete(H.value))}),Q(E,()=>s({role:"option",class:"fui-list-empty",ariaSelected:"false",ariaDisabled:"true",textContent:o}))});b({class:"fui-hidden",role:"status",textContent:a(()=>E.value?o:M.value===""?"":i(M.value))}),Ue(x,e),Ht({anchor:B,box:te,open:m,wide:!0,most:320}),Tr(O,m,K)});function N(O){return`${x}-option-${encodeURIComponent(O)}`}}var ia=(e)=>[...e??""][0]?.toUpperCase()??"",na=(e)=>{let t=e.split(/\s+/).filter((r)=>r!=="");return ia(t[0])+(t.length>1?ia(t.at(-1)):"")},aa=["primary","neutral","success","warning","error"],Gs=(e)=>{let t=0;for(let r of e)t=(t*31+(r.codePointAt(0)??0))%9973;return aa[t%aa.length]??"neutral"};function fe(e){let{name:t,src:r,size:o="medium",decorative:i=!1}=e,n=a(u(!1)),l=()=>{if(i)y({class:"fui-avatar-letters",ariaHidden:!0,textContent:na(t)});else y({class:"fui-avatar-letters",role:"img",ariaLabel:t,textContent:na(t)})};return y({class:["fui-avatar",`fui-avatar-${o}`,`fui-${Gs(t)}`]},()=>{if(r===void 0)l();else Q(n,{then:l,else:()=>void Wn({class:"fui-avatar-picture",src:r,alt:i?"":t,onerror:()=>n.value=!0})})})}function dt(e,t){let{count:r,label:o,max:i=99,dot:n=!1,color:l="error"}=e,d=a(()=>R(r)?r.value:r),c=z("badge");return y({class:"fui-badge-host"},(p)=>{t();let g=Qe("button, a[href], input, select, textarea, summary",p),x=g.ok?g.value[0]:void 0;if(x){let m=x.getAttribute("aria-describedby");x.setAttribute("aria-describedby",m===null?c:`${m} ${c}`)}Q(()=>d.value>0,()=>{y({class:["fui-badge",`fui-${l}`,n?"fui-badge-dot":""],ariaHidden:!0,textContent:n?"":a(()=>d.value>i?`${i}+`:String(d.value))})}),y({id:c,class:"fui-hidden",textContent:a(()=>d.value>0?o(d.value):"")})})}function Qt(e){let{pages:t,current:r,label:o="Breadcrumbs"}=e;return Ne({class:"fui-breadcrumbs",ariaLabel:o},()=>{Gn(()=>{for(let i of t)le(()=>{ae(i.href,i.label,{class:"fui-breadcrumb"})});le(()=>{y({ariaCurrent:"page",textContent:r})})})})}function v(e){let{label:t,onclick:r,variant:o="contained",color:i="primary",size:n="medium",type:l="button",disabled:d=!1,loading:c,loadingLabel:p="Loading",startIcon:g,endIcon:x,fullWidth:m=!1}=e,f=a(()=>c?.value?"true":void 0),w=W({type:l,class:["fui-button",`fui-button-${o}`,`fui-button-${n}`,`fui-${i}`,m?"fui-button-wide":""],disabled:d,ariaDisabled:f,onclick:(M)=>{if(c&&c.peek()){M.preventDefault();return}r?.(M)}},()=>{if(c)Q(c,()=>y({class:"fui-spinner",ariaHidden:!0}));g?.(),y(t),x?.()});if(c)y({class:"fui-hidden",role:"status",textContent:a(()=>c.value?p:"")});return w}function ut(e,t){let{title:r,subtitle:o,level:i=2,href:n,media:l,actions:d}=e,c=()=>{if(n===void 0)y(r);else ae(n,r,{class:"fui-card-link"})};return In({class:"fui-card"},()=>{if(l)s({class:"fui-card-media"},l);if(s({class:"fui-card-body"},()=>{if(i===2)Ce({class:"fui-card-title"},c);else if(i===3)It({class:"fui-card-title"},c);else xr({class:"fui-card-title"},c);if(o!==void 0)b({class:"fui-card-subtitle",textContent:o});t?.()}),d)s({class:"fui-card-actions"},d)})}function re(e){let{indeterminate:t=!1,name:r,required:o=!1,disabled:i=!1}=e,n=z("check"),l=(d)=>{if(e.onchange===void 0){e.checked.value=d.checked;return}e.onchange(d.checked),d.checked=e.checked.peek()};return s({class:"fui-choice-field"},()=>{ve({class:"fui-choice"},()=>{We({type:"checkbox",id:n,class:"fui-check",ariaInvalid:Ge(e),ariaDescribedBy:Ve(n,e),checked:e.checked,indeterminate:t,required:o,disabled:i,...r===void 0?{}:{name:r},onchange:(d)=>l(d.currentTarget)}),y(()=>{if(y(e.label),o)y({class:"fui-star",ariaHidden:!0,textContent:" *"})})}),Ue(n,e)})}var sa=(e)=>e.parentElement instanceof HTMLLIElement?e.parentElement.parentElement:e.parentElement;function Ae(e){let{label:t,color:r="neutral",icon:o,onremove:i,removeLabel:n=`Remove ${t}`}=e;return y({class:["fui-chip",`fui-${r}`,i?"fui-chip-with-button":""]},(l)=>{if(o?.(),y(t),!i)return;W({type:"button",class:"fui-chip-remove",ariaLabel:n,onclick:(d)=>{let c=Qe("button.fui-chip-remove"),p=c.ok?c.value.filter((f)=>sa(f.parentElement??f)===sa(l)):[],g=p.indexOf(d.currentTarget),x=[];for(let f=l.parentElement;f;f=f.parentElement)x.push(f);if(i(),l.isConnected)return;let m=p[g+1]??p[g-1]??x.find((f)=>f.isConnected);if(!m)return;if(!(m instanceof HTMLButtonElement)&&!m.hasAttribute("tabindex"))m.tabIndex=-1;m.focus()}},()=>{Se(qe)})})}function Er(e,t,r,o){let i=!1;return _n({class:["fui-modal",e],ariaLabelledBy:t,onclose:()=>r.value=!1,onclick:(n)=>{if(n.target===n.currentTarget&&!i)r.value=!1}},(n,l)=>{let d=o();l(()=>{Y(()=>{if(!r.value)return;let c=(p)=>{i=p.target!==n};document.addEventListener("mousedown",c,{capture:!0}),q(()=>document.removeEventListener("mousedown",c,{capture:!0}))}),Y(()=>{if(r.value&&!n.open){let c=Qe("a, button, input, select, textarea, summary, [tabindex]",d);if(d&&c.ok&&c.value.length===0)n.setAttribute("aria-describedby",d.id);else n.removeAttribute("aria-describedby");n.showModal()}if(!r.value&&n.open)n.close()})})})}function Xt(e,t){let{title:r,open:o,actions:i,closeLabel:n="Close"}=e,l=z("dialog");return Er("fui-dialog",l,o,()=>{let d;return s({class:i?"fui-dialog-box":"fui-dialog-box fui-dialog-closable"},()=>{if(Ce({id:l,class:"fui-dialog-title",textContent:r}),d=s({id:`${l}-body`,class:"fui-dialog-body"},t),i){s({class:"fui-dialog-actions"},i);return}W({type:"button",class:"fui-close",ariaLabel:n,onclick:()=>o.value=!1},()=>{Se(qe)})}),d})}function Ct(e,t){let{title:r,open:o,side:i="left",closeLabel:n="Close"}=e,l=z("drawer");return Er(`fui-drawer fui-drawer-${i}`,l,o,()=>{s({class:"fui-drawer-box"},()=>{s({class:"fui-drawer-head"},()=>{Ce({id:l,class:"fui-drawer-title",textContent:r}),W({type:"button",class:"fui-close",ariaLabel:n,onclick:()=>o.value=!1},()=>{Se(qe)})}),s({class:"fui-drawer-body"},t)})})}function et(e){let{label:t,items:r,icon:o,variant:i=o?"text":"outlined",color:n="neutral",size:l="medium"}=e,d=z("menu"),c=a(u(!1)),p=[],g=0,x=(f)=>{g=f,c.value=!0},m=()=>{c.value=!1};return s({class:"fui-menu-host",onfocusout:(f)=>{if(f.relatedTarget instanceof Node&&!f.currentTarget.contains(f.relatedTarget))m()}},(f)=>{let w=W({type:"button",id:`${d}-button`,class:["fui-button",`fui-button-${i}`,`fui-button-${l}`,`fui-${n}`,o?"fui-button-icon":"fui-menu-button"],ariaHasPopup:"menu",ariaExpanded:c,ariaControls:d,onclick:()=>{if(c.peek())m();else x(0)},onkeydown:(k)=>{if(k.key!=="ArrowDown"&&k.key!=="ArrowUp")return;k.preventDefault(),x(k.key==="ArrowDown"?0:r.length-1)}},()=>{o?.(),y({class:o?"fui-hidden":"",textContent:t})}),M=s({id:d,role:"menu",class:"fui-floating fui-menu",popover:"manual",ariaLabelledBy:`${d}-button`,hidden:a(()=>!c.value),onkeydown:(k)=>{let T=p.findIndex((L)=>L===document.activeElement),P=p.length-1,E;if(k.key==="ArrowDown")E=T===P?0:T+1;else if(k.key==="ArrowUp")E=T<=0?P:T-1;else if(k.key==="Home")E=0;else if(k.key==="End")E=P;else if(k.key==="Escape"){k.preventDefault(),w.focus(),m();return}else if(k.key==="Tab"){w.focus(),m();return}else if(k.key===" "&&p[T]instanceof HTMLAnchorElement){k.preventDefault(),p[T].click();return}else if(k.key.length===1&&k.key!==" "&&!k.ctrlKey&&!k.metaKey&&!k.altKey){let L=(K)=>(K.textContent??"").trim().toLowerCase().startsWith(k.key.toLowerCase()),I=p.findIndex((K,oe)=>oe>T&&L(K));E=I===-1?p.findIndex(L):I}else return;k.preventDefault(),p[E]?.focus()}},()=>{for(let k of r){let T=()=>{k.icon?.(),y(k.label)};if(k.href!==void 0){p.push(ae({role:"menuitem",class:"fui-menu-item",href:k.href,tabIndex:-1,onclick:m},T));continue}let{onclick:P,disabled:E=!1,color:L}=k,I=()=>R(E)?E.value:E;p.push(W({type:"button",role:"menuitem",class:["fui-menu-item",L==="error"?"fui-menu-item-error":""],tabIndex:-1,ariaDisabled:a(()=>I()?"true":void 0),onclick:()=>{if(R(E)?E.peek():E)return;w.focus(),m(),P()}},T))}});Ht({anchor:w,box:M,open:c,onopen:()=>p[g]?.focus()}),Tr(f,c,m)})}function Vs(e,t){let r=(o,i)=>Array.from({length:Math.max(i-o+1,0)},(n,l)=>o+l);if(t<=7)return r(1,t);if(e<=4)return[...r(1,5),"after",t];if(e>=t-3)return[1,"before",...r(t-4,t)];return[1,"before",e-1,e,e+1,"after",t]}function St(e){let{page:t,pages:r,label:o="Pages",previousLabel:i="Previous",nextLabel:n="Next",pageLabel:l=(x)=>`Page ${x}`}=e,d=a(u("")),c=(x)=>{t.value=x,d.value=l(x)},p=a(()=>R(r)?r.value:r),g=(x,m)=>{let f=a(()=>x===-1?t.value<=1:t.value>=p.value);le(()=>{W({type:"button",class:"fui-page",ariaDisabled:a(()=>f.value?"true":void 0),onclick:()=>{if(f.peek())return;c(t.peek()+x)}},()=>{Se(x===-1?"m14.5 6-6 6 6 6":"m9.5 6 6 6-6 6"),y({class:"fui-hidden",textContent:m})})})};return Ne({class:"fui-pagination",ariaLabel:o},()=>{Me(()=>{g(-1,i),$e(()=>Vs(t.value,p.value),(x)=>{if(typeof x!=="number"){le({ariaHidden:!0},()=>{y({class:"fui-page-gap",textContent:"…"})});return}le(()=>{W({type:"button",class:"fui-page",ariaLabel:l(x),ariaCurrent:a(()=>t.value===x?"page":void 0),textContent:String(x),onclick:()=>c(x)})})}),g(1,n)}),y({class:"fui-hidden",role:"status",textContent:d})})}var Us=(e,t)=>`${Math.round(e/t*100)}%`;function Ye(e){let{value:t,max:r=100,shape:o="line",format:i=Us,labelHidden:n=!1}=e,l=z("progress"),d=a(()=>{let g=R(t)?t.value:t;return g===void 0?void 0:Math.min(Math.max(g,0),r)}),c=a(()=>d.value===void 0?void 0:i(d.value,r)),p=n?"fui-hidden":"fui-label";if(o==="circle")return s({class:"fui-progress-round"},()=>{s({class:"fui-progress-ring",role:"progressbar",ariaLabelledBy:l,ariaValueMin:0,ariaValueMax:r,ariaValueNow:d,ariaValueText:c},()=>{ce({ariaHidden:!0,viewBox:"0 0 40 40",fill:"none",strokeWidth:4},()=>{Fe({class:"fui-progress-track",cx:20,cy:20,r:17}),Fe({class:"fui-progress-part",cx:20,cy:20,r:17,pathLength:100,strokeLinecap:"round",strokeDasharray:a(()=>`${d.value===void 0?28:d.value/r*100} 200`)})})}),y({id:l,class:p,textContent:e.label}),y({class:"fui-slider-value",ariaHidden:!0,textContent:a(()=>c.value??"")})});return s({class:"fui-field"},()=>{s({class:"fui-slider-head"},()=>{ve({class:p,htmlFor:l,textContent:e.label}),y({class:"fui-slider-value",ariaHidden:!0,textContent:a(()=>c.value??"")})});let g=ta({id:l,class:"fui-progress",max:r,ariaValueText:c});Y(()=>{if(d.value===void 0)g.removeAttribute("value");else g.value=d.value})})}function De(e){let{value:t,options:r,row:o=!1,name:i=z("radio"),required:n=!1,disabled:l=!1}=e,d=z("group");return Vn({class:"fui-group",role:"radiogroup",disabled:l,...n?{ariaRequired:"true"}:{},ariaInvalid:Ge(e),ariaDescribedBy:Ve(d,e)},()=>{zn({class:"fui-label"},()=>{if(y(e.label),n)y({class:"fui-star",ariaHidden:!0,textContent:" *"})}),s({class:o?"fui-options fui-options-row":"fui-options"},()=>{for(let c of r)ve({class:"fui-choice"},()=>{We({type:"radio",class:"fui-radio",name:i,value:c.value,required:n,disabled:c.disabled??!1,checked:a(()=>t.value===c.value),onchange:()=>t.value=c.value}),y(c.label)})}),Ue(d,e)})}function tt(e){let{value:t,options:r,name:o,required:i=!1,disabled:n=!1}=e,l=z("field");return s({class:"fui-field"},()=>{ve({class:"fui-label",htmlFor:l},()=>{if(y(e.label),i)y({class:"fui-star",ariaHidden:!0,textContent:" *"})}),Yn({id:l,class:"fui-input fui-select",...o===void 0?{}:{name:o},required:i,disabled:n,value:t,ariaInvalid:Ge(e),ariaDescribedBy:Ve(l,e),onchange:(d)=>{let c=r[d.currentTarget.selectedIndex];if(c)t.value=c.value}},()=>{for(let d of r)Rn(d.label,{value:d.value,disabled:d.disabled??!1})}),Ue(l,e)})}function Re(e){let{value:t,min:r=0,max:o=100,step:i=1,format:n=String,name:l,disabled:d=!1}=e,c=z("slider"),p=a(()=>n(t.value)),g=a(()=>`${o>r?(t.value-r)/(o-r)*100:0}%`);return s({class:"fui-field"},()=>{s({class:"fui-slider-head"},()=>{ve({class:"fui-label",htmlFor:c,textContent:e.label}),y({class:"fui-slider-value",ariaHidden:!0,textContent:p})}),We({type:"range",id:c,class:"fui-slider",min:r,max:o,step:i,disabled:d,value:t,ariaValueText:p,style:{"--filled":g},...l===void 0?{}:{name:l},oninput:(x)=>t.value=x.currentTarget.valueAsNumber})})}var la=(e)=>4e3+80*e.length,_s=150,da=()=>{let e=Qe("dialog[open]");return e.ok?e.value.filter((t)=>t.matches(":modal")):[]};function er(e){let{text:t,open:r,action:o,stay:i=!1,closeLabel:n="Close"}=e,l=o!==void 0||i,d,c,p=document.createComment("snackbar"),g=a(u(!0)),x=s({class:"fui-snackbar-region",role:"status",tabIndex:-1,onfocusin:(m)=>{if(m.relatedTarget instanceof HTMLElement&&!m.currentTarget.contains(m.relatedTarget))d=m.relatedTarget}},()=>{Q(r,()=>{s({class:"fui-snackbar",popover:"manual"},(m,f)=>{if(c=m,b({class:"fui-snackbar-text",textContent:a(()=>g.value?R(t)?t.value:t:"")}),l){let w=()=>{if(d?.isConnected)d.focus();else x.focus();r.value=!1};if(o)W({type:"button",class:"fui-snackbar-action",textContent:o.label,onclick:()=>{w(),o.onclick()}});W({type:"button",class:"fui-close",ariaLabel:n,onclick:w},()=>{Se(qe)})}f(()=>{if("showPopover"in m)m.showPopover()})})})});if(Y(()=>{if(!r.value)return;let m=!1,f=da(),w,M=()=>{clearTimeout(w),w=setTimeout(()=>{w=void 0,g.value=!0},_s)},k=()=>{x.remove(),p.replaceWith(x),m=!1},T=()=>{let E=da();f=[...f.filter((I)=>E.includes(I)),...E.filter((I)=>!f.includes(I))];let L=f.at(-1);if(L&&!L.contains(m?p:x)){if(x.parentNode===L)return;if(!m)x.replaceWith(p);m=!0,L.append(x)}else if(m)k();else return;if(w!==void 0)g.value=!1,M();if(c?.isConnected&&"showPopover"in c&&!c.matches(":popover-open"))c.showPopover()};M(),T();let P=new MutationObserver(T);P.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["open"]}),q(()=>{if(P.disconnect(),clearTimeout(w),g.value=!0,m)k()})}),!l)Y(()=>{if(!r.value)return;let m=()=>{if(document.hidden)f=setTimeout(m,la(R(t)?t.peek():t));else if(c?.matches(":hover"))f=setTimeout(m,1e3);else r.value=!1},f=setTimeout(m,la(R(t)?t.value:t));q(()=>clearTimeout(f))});return x}function we(e){let{checked:t,disabled:r=!1}=e,o=a(()=>R(r)?r.value:r),i=()=>{if(o.peek())return;t.value=!t.value};return W({type:"button",role:"switch",class:"fui-switch",ariaChecked:t,ariaDisabled:a(()=>o.value?"true":void 0),...r===!0?{}:{onclick:i}},()=>{y({class:"fui-switch-track",ariaHidden:!0}),y(e.label)})}var Ys=new Intl.Collator(void 0,{numeric:!0}),ua=(e,t)=>typeof e==="number"&&typeof t==="number"?e-t:Ys.compare(String(e),String(t));function Ie(e){let{columns:t,rows:r,empty:o="Nothing to show",sortLabel:i=(m,f)=>`${m}: sorted ${f}`}=e,n=z("table"),l=t.findIndex((m)=>m.sorted!==void 0&&m.sort!==void 0),d=a({column:l,down:t[l]?.sorted==="descending"},"column","down"),c=()=>typeof r==="function"?r():r,p=()=>{let m=t[d.column]?.sort,f=d.down;if(m===void 0)return c();return c().map((w)=>({row:w,key:m(w)})).sort((w,M)=>{if(w.key===void 0||M.key===void 0)return Number(w.key===void 0)-Number(M.key===void 0);return f?ua(M.key,w.key):ua(w.key,M.key)}).map(({row:w})=>w)},g=a(u("")),x=a(u(!1));return s({class:"fui-table-box",role:"group",ariaLabelledBy:n,tabIndex:a(()=>x.value?0:void 0)},(m)=>{let f=vr({class:"fui-table"},()=>{Nn({id:n,class:"fui-table-caption",textContent:e.caption}),wr(()=>{kt(()=>{t.forEach(({header:M,sort:k,align:T="start"},P)=>{let E=`fui-cell-${T}`;if(k===void 0){wt({scope:"col",class:E,textContent:M});return}let L=a(()=>d.column!==P?"none":d.down?"descending":"ascending");wt({scope:"col",class:E,ariaSort:L},()=>{W({type:"button",class:"fui-table-sort",onclick:()=>{at(()=>{d.down=d.column===P&&!d.down,d.column=P,g.value=i(M,d.down?"descending":"ascending")})}},()=>{y(M),y({class:"fui-table-arrow",ariaHidden:!0})})})})})}),yr(()=>{$e(p,(M)=>{kt(()=>{t.forEach(({cell:k,align:T="start"},P)=>{let E=()=>{let L=k(M);if(typeof L==="string"||typeof L==="number")y(String(L))};if(P===0)wt({scope:"row",class:`fui-cell-${T}`},E);else yt({class:`fui-cell-${T}`},E)})})}),Q(()=>c().length===0,()=>{kt(()=>{yt({colSpan:t.length,class:"fui-table-empty",textContent:o})})})})});y({class:"fui-hidden",role:"status",textContent:g});let w=new ResizeObserver(()=>{x.value=m.scrollWidth>m.clientWidth+1});w.observe(m),w.observe(f),q(()=>w.disconnect())})}function Tt(e){let{value:t,tabs:r}=e,o=z("tabs"),i=[],n=[],l=(d)=>{let c=r.findIndex((w)=>w.value===t.peek()),p=r.length-1,g,[x,m]=getComputedStyle(d.currentTarget).direction==="rtl"?["ArrowLeft","ArrowRight"]:["ArrowRight","ArrowLeft"];if(d.key===x)g=c===p?0:c+1;else if(d.key===m)g=c<=0?p:c-1;else if(d.key==="Home")g=0;else if(d.key==="End")g=p;else return;let f=r[g];if(f===void 0)return;d.preventDefault(),t.value=f.value,i[g]?.focus()};return s({class:"fui-tabs"},()=>{s({class:"fui-tablist",role:"tablist",ariaLabel:e.label,onkeydown:l},()=>{r.forEach((d,c)=>{i.push(W({type:"button",role:"tab",id:`${o}-tab-${c}`,class:"fui-tab",textContent:d.label,ariaSelected:a(()=>t.value===d.value?"true":"false"),ariaControls:`${o}-panel-${c}`,tabIndex:a(()=>t.value===d.value?0:-1),onclick:()=>t.value=d.value}))})}),r.forEach((d,c)=>{n.push(s({role:"tabpanel",id:`${o}-panel-${c}`,class:"fui-tabpanel",ariaLabelledBy:`${o}-tab-${c}`,tabIndex:0,hidden:a(()=>t.value!==d.value)},d.content))}),Y(()=>{let d=t.value,c=r.findIndex((p)=>p.value===d);if(n.some((p,g)=>g!==c&&p.contains(document.activeElement)))i[c]?.focus()})})}function ee(e){let{value:t,type:r="text",rows:o,placeholder:i,autocomplete:n,inputMode:l,enterKeyHint:d,name:c,required:p=!1,disabled:g=!1}=e,x=z("field"),m={id:x,class:"fui-input",value:t,required:p,disabled:g,ariaInvalid:Ge(e),ariaDescribedBy:Ve(x,e),...c===void 0?{}:{name:c},...i===void 0?{}:{placeholder:i},...n===void 0?{}:{autocomplete:n},...l===void 0?{}:{inputMode:l},...d===void 0?{}:{enterKeyHint:d}};return s({class:"fui-field"},()=>{if(ve({class:"fui-label",htmlFor:x},()=>{if(y(e.label),p)y({class:"fui-star",ariaHidden:!0,textContent:" *"})}),o===void 0)We({...m,type:r,oninput:(f)=>t.value=f.currentTarget.value});else ea({...m,rows:o,oninput:(f)=>t.value=f.currentTarget.value});Ue(x,e)})}function Je(e,t){let{text:r,side:o="top"}=e,i=z("tooltip"),n=a(u(!1)),l=()=>{n.value=!0},d=()=>{n.value=!1};return y({class:"fui-tooltip-host",onfocusin:l,onfocusout:d,onmouseenter:l,onmouseleave:(c)=>{let p=document.activeElement;if(p===null||!c.currentTarget.contains(p)||!p.matches(":focus-visible"))d()}},()=>{let c=t();if(c.getAttribute("aria-label")!==r){let g=c.getAttribute("aria-describedby");c.setAttribute("aria-describedby",g===null?i:`${g} ${i}`)}let p=y({id:i,role:"tooltip",class:"fui-floating fui-tooltip",popover:"manual",hidden:a(()=>!n.value)},()=>{y({class:"fui-tooltip-text",textContent:r})});Ht({anchor:c,box:p,open:n,side:o,align:"center",gap:0}),Y(()=>{if(!n.value)return;let g=(x)=>{if(x.key!=="Escape")return;x.preventDefault(),d()};document.addEventListener("keydown",g,{capture:!0}),q(()=>document.removeEventListener("keydown",g,{capture:!0}))})})}function bo(){return s({class:"wide"},()=>{ye({title:"When does my order arrive?",open:!0},()=>{b("Within three working days. You get a message when it is on its way.")}),ye({title:"Can I send it back?"},()=>{b("Yes, for 30 days, and it costs nothing.")}),ye({title:"How can I pay?"},()=>{b("By card, by transfer, or when it arrives.")})})}function go(){return s({class:"wide"},()=>{ye({title:"Monday",group:"days",open:!0},()=>{b("Arrive, and walk along the river.")}),ye({title:"Tuesday",group:"days"},()=>{b("The castle early, the museum after lunch.")}),ye({title:"Wednesday",group:"days"},()=>{b("The train to the coast.")})})}function xo(){let e=a(u(!1));return s({class:"stack wide"},()=>{v({label:a(()=>e.value?"Hide the details":"Show the details"),variant:"outlined",onclick:()=>e.value=!e.value}),ye({title:"Details",open:e},()=>{b("Two rooms, one balcony, third floor.")})})}var ca={slug:"accordion",name:"Accordion",intro:"A title that opens to show more.",sections:[{id:"basic",title:"Basic accordion",file:"accordion/basic",demo:bo,text:"What is inside goes in the second argument. The browser's own search finds text in a closed one, and opens it."},{id:"group",title:"One at a time",file:"accordion/group",demo:go,text:"Accordions with the same `group` close each other."},{id:"signal",title:"From outside",file:"accordion/signal",demo:xo,text:"Pass a signal as `open` to follow it and change it."}],props:{title:{type:"string",required:!0,text:"The line that is always there."},open:{type:"boolean | WritableSignal<boolean>",initial:"false",text:"Whether the rest shows: how it starts, or a signal to follow and change."},level:{type:"2 | 3 | 4",text:"Makes the title a heading, so that screen readers find it among the headings."},group:{type:"string",text:"Accordions with the same group open one at a time."}}};function vo(){return s({class:"stack wide"},()=>{Te({severity:"success",text:"Your changes are saved."}),Te({severity:"info",text:"Version 2 comes out on Monday."}),Te({severity:"warning",text:"Your trial ends in 3 days."}),Te({severity:"error",text:"The payment didn't go through."})})}function yo(){return s({class:"stack wide"},()=>{Te({severity:"error",title:"The payment didn't go through",text:"Your bank declined the card. Try another one, or pay by transfer."})})}function wo(){let e=a(u(!1));return s({class:"stack wide"},()=>{v({label:"Save",onclick:()=>e.value=!0}),Te({severity:"success",text:"Your changes are saved.",open:e,closeLabel:"Close the message"})})}var fa={slug:"alert",name:"Alert",intro:"A message in the page: how something went, or what to know first.",sections:[{id:"severity",title:"Severity",file:"alert/severity",demo:vo,text:"Four kinds, each with its own color and icon. Screen readers say the kind in words, which `severityLabel` changes."},{id:"title",title:"With a title",file:"alert/title",demo:yo,text:"A title for a message that takes more than a line."},{id:"close",title:"Opening and closing",file:"alert/close",demo:wo,text:"With `open`, the alert shows while the signal is true and has a button that closes it. Screen readers say the message when it comes up."}],props:{text:{type:"string | Signal<string>",required:!0,text:"The message."},title:{type:"string",text:"A short line above the message."},severity:{type:'"info" | "success" | "warning" | "error"',initial:'"info"',text:"What kind it is. Warnings and errors interrupt a screen reader, the others wait."},severityLabel:{type:"string",text:'What kind it is in words, for screen readers. Without it: "Information", "Success", "Warning" or "Error".'},open:{type:"WritableSignal<boolean>",text:"Whether it shows. With it, the alert has a button that closes it."},closeLabel:{type:"string",initial:'"Close"',text:"What that button is called."}}};var Js=["Athens","Berlin","Évora","Helsinki","Lisbon","Ljubljana","Madrid","Oslo","Paris","Porto","Prague","Vienna"];function ko(){let e=a(u(void 0));return s({class:"stack"},()=>{_e({label:"City",value:e,options:Js.map((t)=>({value:t,label:t}))}),b(a(()=>`You chose: ${e.value??"nothing yet"}`))})}var Zs=[{value:"ATH",label:"Athens (ATH)"},{value:"LIS",label:"Lisbon (LIS)"},{value:"OSL",label:"Oslo (OSL)"}];function Co(){let e=a(u(void 0)),t=a(u(!1));return s({class:"stack"},()=>{ze({class:"stack",noValidate:!0,onsubmit:(r)=>{r.preventDefault(),t.value=!0}},()=>{_e({label:"Flying from",name:"from",value:e,options:Zs,empty:"We don't fly from there",required:!0,helper:"A city or the airport's code.",error:a(()=>t.value&&e.value===void 0?"Choose an airport from the list":"")}),v({label:"Find flights",type:"submit"})})})}function So(){let e=a(u("12c")),t=a(u("pasta"));return s({class:"stack"},()=>{_e({label:"Seat",value:e,options:[{value:"12a",label:"12A, window",disabled:!0},{value:"12b",label:"12B, middle"},{value:"12c",label:"12C, aisle"}]}),_e({label:"Meal",value:t,options:[{value:"pasta",label:"Pasta"}],disabled:!0,helper:"It can't be changed on the day of the flight."})})}var pa={slug:"autocomplete",name:"Autocomplete",intro:"A field that finds an option while you type.",sections:[{id:"basic",title:"Basic autocomplete",file:"autocomplete/basic",demo:ko,text:"For lists that are too long for a Select, up to some hundred options. The arrow keys move in the list, Enter takes the option they are at, or the first match. Accents don't matter: `evora` finds Évora. Only an option can be chosen, so other text goes when the field is left."},{id:"error",title:"In a form",file:"autocomplete/error",demo:Co,text:"`name` sends the value, not the label. `empty` is what the list says when nothing matches."},{id:"disabled",title:"Disabled",file:"autocomplete/disabled",demo:So,text:"One option, or the whole field. Say why, or how to change it, in `helper`."}],props:{label:{type:"string",required:!0,text:"What to choose. It is the field's name for screen readers."},value:{type:"WritableSignal<T | undefined>",required:!0,text:"The value of the chosen option, or `undefined` while none is."},options:{type:"Option<T>[] | (() => Option<T>[])",required:!0,text:"What there is to choose from: a `value` and a `label`, and maybe `disabled`. With a function or a signal, the list follows what it reads."},empty:{type:"string",initial:'"No matches"',text:"What the list says when nothing matches."},goneLabel:{type:"(text: string) => string",text:'What screen readers say when the field is left and its text was no option. Without it, "… is not an option".'},helper:{type:"string",text:"Help that is always there."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},placeholder:{type:"string",text:"An example of what to type. It goes away while typing."},inputMode:{type:'"text" | "numeric" | "decimal" | "tel" | "email" | "url" | "search"',text:"Which keys a phone shows."},enterKeyHint:{type:'"enter" | "done" | "go" | "next" | "previous" | "search" | "send"',text:"What the Enter key of a phone says."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether something has to be chosen. The label shows a star: say once in the form what it means."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};var Ks="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect width='80' height='80' fill='%23c7d2fe'/%3E%3Ccircle cx='40' cy='31' r='15' fill='%234338ca'/%3E%3Cpath d='M10 80a30 28 0 0 1 60 0Z' fill='%234338ca'/%3E%3C/svg%3E";function To(){return s({class:"row"},()=>{fe({name:"Ada Lovelace",src:Ks}),fe({name:"Grace Hopper"}),fe({name:"Alan Turing",src:"/no-such-picture.jpg"})})}function Eo(){return s({class:"row"},()=>{fe({name:"Katherine Johnson",size:"small"}),fe({name:"Katherine Johnson"}),fe({name:"Katherine Johnson",size:"large"})})}function Mo(){return s({class:"row"},()=>{fe({name:"Margaret Hamilton",decorative:!0}),b("Margaret Hamilton")})}var ha={slug:"avatar",name:"Avatar",intro:"A person as a round picture, or the first letters of their name.",sections:[{id:"basic",title:"Basic avatar",file:"avatar/basic",demo:To,text:"Without a picture, or when it does not load, the first letters of the name show. The same name always has the same color."},{id:"sizes",title:"Sizes",file:"avatar/sizes",demo:Eo,text:"Small, medium and large."},{id:"beside",title:"Next to the name",file:"avatar/beside",demo:Mo,text:"With `decorative`, screen readers say the name once."}],props:{name:{type:"string",required:!0,text:"Whose it is. It is the picture's text for screen readers."},src:{type:"string",text:"The address of a picture."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"Its size."},decorative:{type:"boolean",initial:"false",text:"Whether the name is next to it already."}}};function Po(){let e=a(u(3));return s({class:"row"},()=>{dt({count:e,label:(t)=>t===1?"1 unread message":`${t} unread messages`},()=>v({label:"Inbox",variant:"outlined",onclick:()=>e.value=0})),v({label:"Get a message",variant:"text",onclick:()=>e.value++})})}function Ao(){return s({class:"row"},()=>{dt({count:250,label:(e)=>`${e} points`,color:"primary"},()=>fe({name:"Ada Lovelace"})),dt({count:1,label:()=>"online",color:"success",dot:!0},()=>fe({name:"Grace Hopper"}))})}var ma={slug:"badge",name:"Badge",intro:"A small number on the corner of something.",sections:[{id:"basic",title:"Basic badge",file:"badge/basic",demo:Po,text:"`label` says what is counted, for screen readers. At 0 the badge is gone."},{id:"max",title:"Large numbers, and a dot",file:"badge/max",demo:Ao,text:"After `max` it shows a plus. `dot` shows no number at all; the label still says what it means."}],props:{count:{type:"number | Signal<number>",required:!0,text:"How many. At 0 the badge is gone."},label:{type:"(count: number) => string",required:!0,text:"What is counted, for screen readers."},max:{type:"number",initial:"99",text:"The highest number it shows."},dot:{type:"boolean",initial:"false",text:"A dot in place of the number."},color:{type:"Color",initial:'"error"',text:"Its color."}}};function Lo(){return s({class:"row"},()=>{Qt({pages:[{label:"Components",href:"#/"},{label:"Navigation",href:"#/#navigation"}],current:"Breadcrumbs"})})}var ba={slug:"breadcrumbs",name:"Breadcrumbs",intro:"Where a page is in a site.",sections:[{id:"basic",title:"Basic breadcrumbs",file:"breadcrumbs/basic",demo:Lo,text:"Links to the pages above this one, from the top, and then the name of this one."}],props:{pages:{type:"{ label: string; href: string }[]",required:!0,text:"The pages above this one, from the top."},current:{type:"string",required:!0,text:"What this page is called."},label:{type:"string",initial:'"Breadcrumbs"',text:"What the links are, for screen readers."}}};function $o(){return s({class:"row"},()=>{v({label:"Publish",onclick:()=>console.log("publish")}),v({label:"Save draft",variant:"outlined",onclick:()=>console.log("save draft")}),v({label:"Discard",variant:"text",onclick:()=>console.log("discard")})})}function Oo(){let e=a(u(0));return s({class:"row"},()=>{v({label:"Add one",onclick:()=>e.value++}),b(a(()=>`Pressed ${e.value} times`),{role:"status"})})}function Wo(){return s({class:"row"},()=>{v({label:"Save",onclick:()=>console.log("save")}),v({label:"Cancel",color:"neutral",onclick:()=>console.log("cancel")}),v({label:"Approve",color:"success",onclick:()=>console.log("approve")}),v({label:"Pause",color:"warning",onclick:()=>console.log("pause")}),v({label:"Delete",color:"error",onclick:()=>console.log("delete")})})}function Do(){return s({class:"row"},()=>{v({label:"Small",size:"small",onclick:()=>console.log("small")}),v({label:"Medium",onclick:()=>console.log("medium")}),v({label:"Large",size:"large",onclick:()=>console.log("large")})})}var ga=(e)=>ce({ariaHidden:!0,width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2},()=>{Pe({d:e})});function Ro(){return s({class:"row"},()=>{v({label:"Delete",variant:"outlined",color:"error",startIcon:()=>ga("M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"),onclick:()=>console.log("delete")}),v({label:"Send",endIcon:()=>ga("M4 12h16m-6-6 6 6-6 6"),onclick:()=>console.log("send")})})}function Io(){let e=a(u(!1)),t=a(u("")),r=()=>{t.value="",e.value=!0,setTimeout(()=>{e.value=!1,t.value="Saved"},2e3)};return s({class:"row"},()=>{v({label:"Save",loading:e,loadingLabel:"Saving",onclick:r}),b(t,{role:"status"})})}function Bo(){return s({class:"row"},()=>{v({label:"Publish",disabled:!0}),v({label:"Save draft",variant:"outlined",disabled:!0}),v({label:"Discard",variant:"text",disabled:!0})})}var xa={slug:"button",name:"Button",intro:"Something to press that does something: save, send, delete.",sections:[{id:"variants",title:"Basic button",file:"button/variants",demo:$o,text:"Three variants, from the most to the least prominent. Use `contained` for the main action on a page, and `outlined` or `text` for the ones next to it."},{id:"click",title:"Handling clicks",file:"button/click",demo:Oo,text:"Pass what a press does as `onclick`. It works with the mouse, the keyboard and touch."},{id:"colors",title:"Color",file:"button/colors",demo:Wo,text:"The color says what kind of action it is. Not everyone sees it, so let the label say it too."},{id:"sizes",title:"Sizes",file:"button/sizes",demo:Do,text:"The smallest is still 32 pixels high, which is easy to hit with a finger."},{id:"icons",title:"With icons",file:"button/icons",demo:Ro,text:"An icon goes before or after the label. It is decoration, so screen readers skip it."},{id:"loading",title:"Loading",file:"button/loading",demo:Io,text:"While `loading` is true, the button shows a spinner and ignores presses. It keeps the focus, so nobody using a keyboard loses their place. Screen readers say `loadingLabel`; say yourself how it went."},{id:"disabled",title:"Disabled",file:"button/disabled",demo:Bo,text:"For an action that isn't possible right now. Say why nearby: a disabled button can't explain itself."}],props:{label:{type:"string | Signal<string>",required:!0,text:"What the button says. It is also its name for screen readers."},onclick:{type:"(event: MouseEvent) => void",text:"What a press does. Not needed for a submit button in a form."},variant:{type:'"contained" | "outlined" | "text"',initial:'"contained"',text:"How much it stands out."},color:{type:'"primary" | "neutral" | "success" | "warning" | "error"',initial:'"primary"',text:"What kind of action it is."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"How big it is."},type:{type:'"button" | "submit" | "reset"',initial:'"button"',text:"What it does in a form."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be pressed."},loading:{type:"Signal<boolean>",text:"While true it shows a spinner and ignores presses, and keeps the focus."},loadingLabel:{type:"string",initial:'"Loading"',text:"What screen readers say when loading turns true."},startIcon:{type:"() => void",text:"Draws an icon before the label."},endIcon:{type:"() => void",text:"Draws an icon after the label."},fullWidth:{type:"boolean",initial:"false",text:"As wide as what it is in."}}};function Ho(){return ut({title:"Weekly report",subtitle:"Sent every Monday",level:3,actions:()=>{v({label:"Send it now",size:"small",onclick:()=>console.log("sent")}),v({label:"Pause",size:"small",variant:"text",onclick:()=>console.log("paused")})}},()=>{b("Visits, sales and returns of the past seven days.")})}var va=(e,t)=>ce({ariaHidden:!0,viewBox:"0 0 320 140"},()=>{po({width:320,height:140,fill:e}),Pe({d:"M0 140 90 50l60 60 60-80 110 110Z",fill:t})});function zo(){return s({class:"tiles"},()=>{ut({title:"Mountains",href:"#/card",level:3,media:()=>va("#c7d2fe","#4f46e5")},()=>{b("Four days of walking.")}),ut({title:"Red hills",href:"#/card",level:3,media:()=>va("#fde68a","#b45309")},()=>{b("Two days by bike.")})})}var ya={slug:"card",name:"Card",intro:"One thing among others: a product, a person, an article.",sections:[{id:"basic",title:"Basic card",file:"card/basic",demo:Ho,text:"A title, a line below it, content, and buttons at the bottom."},{id:"link",title:"A card that is a link",file:"card/link",demo:zo,text:"With `href`, the whole card can be clicked, and screen readers find one link, named by the title."}],props:{title:{type:"string",required:!0,text:"What the card is about."},subtitle:{type:"string",text:"A line below the title."},level:{type:"2 | 3 | 4",initial:"2",text:"Which heading the title is: one below the heading the cards are under."},href:{type:"string",text:"Where the title leads. The whole card can then be clicked."},media:{type:"() => void",text:"Draws a picture across the top."},actions:{type:"() => void",text:"Draws buttons at the bottom."}}};function No(){let e=a(u(!0)),t=a(u(!1));return s({class:"stack"},()=>{re({label:"News about the product",checked:e}),re({label:"Offers from partners",checked:t})})}function Fo(){let e=a(u(!0)),t=a(u(!1));return s({class:"stack"},()=>{re({label:"Everything",checked:a(()=>e.value&&t.value),indeterminate:a(()=>e.value!==t.value),onchange:(r)=>at(()=>{e.value=r,t.value=r})}),re({label:"Photos",checked:e}),re({label:"Videos",checked:t})})}function qo(){let e=a(u(!1)),t=a(u(!1)),r=a(()=>t.value&&!e.value?"Agree to the terms to go on.":"");return ze({class:"stack",noValidate:!0,onsubmit:(o)=>{o.preventDefault(),t.value=!0}},()=>{re({label:"I agree to the terms",checked:e,required:!0,helper:"You can read them first.",error:r}),v({label:"Go on",type:"submit"}),b(a(()=>t.value&&e.value?"Thank you.":""),{role:"status"})})}function jo(){return s({class:"stack"},()=>{re({label:"Required for the site to work",checked:a(u(!0)),disabled:!0}),re({label:"Not available in your country",checked:a(u(!1)),disabled:!0})})}var wa={slug:"checkbox",name:"Checkbox",intro:"A box to check: for a choice in a form, or several from a list.",sections:[{id:"basic",title:"Basic checkbox",file:"checkbox/basic",demo:No,text:"Pass a signal as `checked`: the box shows it and writes it. A click on the text checks the box too."},{id:"all",title:"Some of them checked",file:"checkbox/all",demo:Fo,text:"A box that stands for several others shows a dash while only some are checked. What it shows is computed, so it says with `onchange` what a press does."},{id:"error",title:"Help and errors",file:"checkbox/error",demo:qo,text:"Help is always there. An error comes up below the box, and screen readers say it with the box."},{id:"disabled",title:"Disabled",file:"checkbox/disabled",demo:jo,text:"For a choice that can't be made here. Say why in the label."}],props:{label:{type:"string",required:!0,text:"What is on or off."},checked:{type:"WritableSignal<boolean> | Signal<boolean>",required:!0,text:"Whether it is checked. The box writes it, unless there is an onchange."},onchange:{type:"(checked: boolean) => void",text:"What a change does, when checked is computed from something else."},indeterminate:{type:"Signal<boolean>",text:"While true it shows a dash."},helper:{type:"string",text:"Help that is always there, below it."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether the form can't be sent without it. The label shows a star: say once in the form what it means."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function Go(){return s({class:"row"},()=>{Ae({label:"Draft"}),Ae({label:"New",color:"primary"}),Ae({label:"Paid",color:"success"}),Ae({label:"Due soon",color:"warning"}),Ae({label:"Overdue",color:"error"})})}function Vo(){let e=a({on:["Vegan","Open now","Near me"]},"on");return s({class:"row"},()=>{Me({class:"row",ariaLabel:"Filters"},()=>{$e(()=>e.on,(t)=>{le(()=>{Ae({label:t,color:"primary",onremove:()=>e.on=e.on.filter((r)=>r!==t)})})})}),s({role:"status"},()=>{Q(()=>e.on.length===0,()=>b("No filters: every restaurant shows."))})})}var ka={slug:"chip",name:"Chip",intro:"A word or two about something.",sections:[{id:"colors",title:"Colors",file:"chip/colors",demo:Go,text:"For a tag or a status. Say what the color says in words too: a color does not reach everyone."},{id:"remove",title:"Removing one",file:"chip/remove",demo:Vo,text:"With `onremove` it has a button. Put several in a list; when one is removed, the focus goes to the next."}],props:{label:{type:"string",required:!0,text:"What it says."},color:{type:"Color",initial:'"neutral"',text:"Its color."},icon:{type:"() => void",text:"Draws an icon before the label."},onremove:{type:"() => void",text:"Takes it away. With it, the chip has a button."},removeLabel:{type:"string",text:'What that button is called. Without it, "Remove" and the label.'}}};function Uo(){let e=a(u(!1));return s(()=>{v({label:"Delete the album…",variant:"outlined",color:"error",onclick:()=>e.value=!0}),Xt({title:"Delete the album?",open:e,actions:()=>{v({label:"Keep it",variant:"text",color:"neutral",onclick:()=>e.value=!1}),v({label:"Delete",color:"error",onclick:()=>e.value=!1})}},()=>{b("Its 24 photos are deleted too. You can't undo this.")})})}function _o(){let e=a(u(!1)),t=a(u("Summer")),r=a(u(""));return s({class:"row"},()=>{b(a(()=>`Album: ${t.value}`),{role:"status"}),v({label:"Rename…",variant:"outlined",onclick:()=>{r.value=t.value,e.value=!0}}),Xt({title:"Rename the album",open:e},()=>{ze({class:"stack",onsubmit:(o)=>{o.preventDefault(),t.value=r.value,e.value=!1}},()=>{ee({label:"Name",value:r,required:!0}),v({label:"Rename",type:"submit"})})})})}var Ca={slug:"dialog",name:"Dialog",intro:"A window over the page that has to be answered or closed first.",sections:[{id:"confirm",title:"Asking first",file:"dialog/confirm",demo:Uo,text:"Set the signal to true to open it. The focus goes in, stays in, and returns to the button that opened it. Escape and a click outside close it. Name the buttons after what they do, not Yes and No."},{id:"form",title:"With a form",file:"dialog/form",demo:_o,text:"Any content goes in the second argument. Without `actions` there is a button that closes it, as not everyone has an Escape key."}],props:{title:{type:"string",required:!0,text:"What it is about or asks. It is the dialog's name for screen readers."},open:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is open. Closing it turns the signal false."},actions:{type:"() => void",text:"Draws the buttons at the bottom. Put the one that changes nothing first: it gets the focus. Without them, the dialog has a button that closes it."},closeLabel:{type:"string",initial:'"Close"',text:"What that button is called."}}};var Qs=[{href:"#/accordion",name:"Accordion"},{href:"#/table",name:"Table"},{href:"#/tabs",name:"Tabs"}];function Yo(){let e=a(u(!1));return s({class:"row"},()=>{v({label:"Open the menu",onclick:()=>e.value=!0}),Ct({title:"Pages",open:e},()=>{Ne({ariaLabel:"Pages"},()=>{Me({class:"drawer-links"},()=>{for(let t of Qs)le(()=>{ae(t.href,t.name,{onclick:()=>e.value=!1})})})})})})}var Xs=[{side:"left",label:"Left"},{side:"top",label:"Top"},{side:"bottom",label:"Bottom"},{side:"right",label:"Right"}];function Jo(){return s({class:"row"},()=>{for(let{side:e,label:t}of Xs){let r=a(u(!1));v({label:t,variant:"outlined",onclick:()=>r.value=!0}),Ct({title:`From the ${e}`,side:e,open:r},()=>b("Escape or a click outside closes it."))}})}function Zo(){let e=a(u(!1)),t=a(u(!0)),r=a(u(40));return s({class:"row"},()=>{v({label:"Filters",variant:"outlined",color:"neutral",onclick:()=>e.value=!0}),b(a(()=>`Up to €${r.value}${t.value?", in stock":""}`)),Ct({title:"Filters",side:"right",open:e},()=>{s({class:"stack"},()=>{re({label:"In stock",checked:t}),Re({label:"Highest price",value:r}),v({label:"Show lamps",onclick:()=>e.value=!1})})})})}var Sa={slug:"drawer",name:"Drawer",intro:"A panel that comes in from an edge of the window.",sections:[{id:"basic",title:"Basic drawer",file:"drawer/basic",demo:Yo,text:"Set the signal to true to open it. The focus goes in, stays in, and returns to the button that opened it. Its close button, Escape and a click outside close it. A link to another page has to close it too."},{id:"sides",title:"Which side",file:"drawer/sides",demo:Jo,text:"`side` is the edge it comes from."},{id:"filters",title:"With fields",file:"drawer/filters",demo:Zo,text:"Any content goes in the second argument."}],props:{title:{type:"string",required:!0,text:"What is in it. It is the drawer's name for screen readers."},open:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is open. Closing it turns the signal false."},side:{type:'"left" | "right" | "top" | "bottom"',initial:'"left"',text:"The edge of the window it comes from."},closeLabel:{type:"string",initial:'"Close"',text:"What its close button is called."}}};function Ko(){let e=a(u("Nothing yet"));return s({class:"row"},()=>{et({label:"File",items:[{label:"Rename",onclick:()=>e.value="Renamed"},{label:"Make a copy",onclick:()=>e.value="Copied"},{label:"Delete",color:"error",onclick:()=>e.value="Deleted"}]}),b(e,{role:"status"})})}var el=()=>ce({ariaHidden:!0,width:20,height:20,viewBox:"0 0 24 24",fill:"currentColor"},()=>{for(let e of[5,12,19])Fe({cx:12,cy:e,r:2})});function Qo(){return s({class:"row"},()=>{b("Summer in Lisbon"),et({label:"More about Summer in Lisbon",icon:el,items:[{label:"Share",onclick:()=>console.log("share")},{label:"Download",onclick:()=>console.log("download")}]})})}function Xo(){return s({class:"row"},()=>{et({label:"More components",variant:"contained",color:"primary",items:[{label:"Dialog",href:"#/dialog"},{label:"Accordion",href:"#/accordion"},{label:"Tabs",href:"#/tabs"}]})})}function ei(){let e=a(u(!1));return s({class:"row"},()=>{re({label:"Something is copied",checked:e}),et({label:"Edit",items:[{label:"Copy",onclick:()=>e.value=!0},{label:"Paste",disabled:a(()=>!e.value),onclick:()=>console.log("paste")}]})})}var Ta={slug:"menu",name:"Menu",intro:"A button that opens a list of things to do.",sections:[{id:"basic",title:"Basic menu",file:"menu/basic",demo:Ko,text:"The arrow keys, Home, End and the first letter of a line move in it. Escape closes it and returns to the button. To choose a value, use a Select."},{id:"icon",title:"Behind an icon",file:"menu/icon",demo:Qo,text:"`icon` takes the place of the label, which is then the button's name for screen readers. In a list, say which item it is about."},{id:"links",title:"Links",file:"menu/links",demo:Xo,text:"A line with an `href` leads to a page, and opens in a new tab like any link."},{id:"disabled",title:"Disabled lines",file:"menu/disabled",demo:ei,text:"A line that can't be used now stays in the menu, so people know that it exists."}],props:{label:{type:"string",required:!0,text:"What the button says, or its name for screen readers when it has an icon."},items:{type:"MenuItem[]",required:!0,text:'The lines: a `label` with an `onclick` or an `href`, and maybe an `icon`, `disabled` and `color: "error"`.'},icon:{type:"() => void",text:"Draws an icon in place of the label."},variant:{type:'"contained" | "outlined" | "text"',initial:'"outlined"',text:'How much the button stands out. With an icon, the default is "text".'},color:{type:"Color",initial:'"neutral"',text:"The button's color."},size:{type:'"small" | "medium" | "large"',initial:'"medium"',text:"The button's size."}}};function ti(){let e=a(u(1));return s({class:"stack middle"},()=>{b(a(()=>`Results ${e.value*10-9} to ${e.value*10}`),{role:"status"}),St({page:e,pages:12,label:"Pages of results"})})}var Ea=["Io","Europa","Ganymede","Callisto","Titan","Rhea","Triton"].map((e)=>({name:e,planet:e==="Triton"?"Neptune":["Titan","Rhea"].includes(e)?"Saturn":"Jupiter"})),ri=3;function oi(){let e=a(u(1));return s({class:"stack middle"},()=>{Ie({caption:"Moons",rows:()=>Ea.slice((e.value-1)*ri,e.value*ri),columns:[{header:"Moon",cell:(t)=>t.name},{header:"Planet",cell:(t)=>t.planet}]}),St({page:e,pages:Math.ceil(Ea.length/ri),label:"Pages of moons"})})}var Ma={slug:"pagination",name:"Pagination",intro:"Buttons for the pages of something long.",sections:[{id:"basic",title:"Basic pagination",file:"pagination/basic",demo:ti,text:"It writes the page to the signal, and you show that part. However many pages there are, the buttons stay in place."},{id:"table",title:"With a table",file:"pagination/table",demo:oi,text:"A Table shows the rows it gets, so give it those of one page. Sorting then works within that page."}],props:{page:{type:"WritableSignal<number>",required:!0,text:"The page people are on, from 1."},pages:{type:"number | Signal<number>",required:!0,text:"How many there are."},label:{type:"string",initial:'"Pages"',text:"What the pages are of, for screen readers."},previousLabel:{type:"string",initial:'"Previous"',text:"What the arrow back is called."},nextLabel:{type:"string",initial:'"Next"',text:"What the arrow on is called."},pageLabel:{type:"(page: number) => string",text:'What the button of a page is called. Without it, "Page 3".'}}};function ii(){let e=a(u(40));return s({class:"stack"},()=>{Ye({label:"Uploading your photos",value:e}),v({label:"Send some more",variant:"outlined",onclick:()=>e.value=e.value===100?0:e.value+20})})}function ni(){return s({class:"stack"},()=>{Ye({label:"Looking for flights"}),Ye({label:"Saving",shape:"circle"})})}function ai(){return s({class:"row"},()=>{Ye({label:"Lessons",shape:"circle",value:9,max:12,format:(e,t)=>`${e} of ${t}`})})}var Pa={slug:"progress",name:"Progress",intro:"How far something is that takes a while.",sections:[{id:"line",title:"Basic progress",file:"progress/line",demo:ii,text:"Say what is going on, and how far it is. Take it away when it is done, and say so, for example in a Snackbar."},{id:"unknown",title:"Nobody knows how long",file:"progress/unknown",demo:ni,text:"Without a `value` it moves until you take it away."},{id:"circle",title:"Circle",file:"progress/circle",demo:ai,text:'`shape: "circle"` is for small places. `format` says how far it is in other words than a percentage.'}],props:{label:{type:"string",required:!0,text:"What is going on. It is also its name for screen readers."},value:{type:"number | undefined | Signal<number | undefined>",text:"How far it is. Left out, nobody knows."},max:{type:"number",initial:"100",text:"What `value` is when it is done."},shape:{type:'"line" | "circle"',initial:'"line"',text:"What it looks like."},format:{type:"(value: number, max: number) => string",text:"How to say how far it is. Without it, as a percentage."},labelHidden:{type:"boolean",initial:"false",text:"Whether the label is for screen readers only."}}};function si(){let e=a(u("team"));return s({class:"stack"},()=>{De({label:"Plan",value:e,options:[{value:"free",label:"Free"},{value:"team",label:"Team"},{value:"company",label:"Company"}]}),b(a(()=>`You chose: ${e.value}`),{role:"status"})})}function li(){let e=a(u("m"));return s({class:"stack"},()=>{De({label:"Size",value:e,row:!0,options:[{value:"s",label:"Small"},{value:"m",label:"Medium"},{value:"l",label:"Large"}]})})}function di(){let e=a(u("")),t=a(u(!1)),r=a(()=>t.value&&e.value===""?"Choose how you get it.":"");return ze({class:"stack",noValidate:!0,onsubmit:(o)=>{o.preventDefault(),t.value=!0}},()=>{De({label:"Delivery",value:e,required:!0,helper:"Both are free.",error:r,options:[{value:"post",label:"By post"},{value:"shop",label:"In the shop"}]}),v({label:"Go on",type:"submit"}),b(a(()=>t.value&&e.value!==""?"Thank you.":""),{role:"status"})})}function ui(){let e=a(u("post"));return s({class:"stack"},()=>{De({label:"Delivery",value:e,options:[{value:"post",label:"By post"},{value:"pickup",label:"Pick it up"},{value:"today",label:"Today (sold out)",disabled:!0}]})})}var Aa={slug:"radio-group",name:"Radio Group",intro:"One choice from a few options, all in view.",sections:[{id:"basic",title:"Basic radio group",file:"radio-group/basic",demo:si,text:"The signal holds the value of the chosen option. Its type lists the values, so an option it can't hold doesn't compile. The arrow keys move between options."},{id:"row",title:"In a row",file:"radio-group/row",demo:li,text:"For a few short options."},{id:"error",title:"Help and errors",file:"radio-group/error",demo:di,text:"Help is always there. An error comes up below the options, and screen readers say it with the group."},{id:"disabled",title:"Disabled options",file:"radio-group/disabled",demo:ui,text:"An option that can't be chosen now stays in view. Say why in its label."}],props:{label:{type:"string",required:!0,text:"What to choose. Screen readers say it before the options."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen option."},options:{type:"readonly Option<T>[]",required:!0,text:"What there is to choose from: a value, a label, and whether it is disabled."},row:{type:"boolean",initial:"false",text:"Next to each other instead of below."},helper:{type:"string",text:"Help that is always there, below it."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},required:{type:"boolean",initial:"false",text:"Whether one has to be chosen. The label shows a star: say once in the form what it means."},name:{type:"string",text:"Its name in a form that is sent."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether none of it can be changed now."}}};function ci(){let e=a(u("july"));return s({class:"stack"},()=>{tt({label:"Month",value:e,options:[{value:"june",label:"June"},{value:"july",label:"July"},{value:"august",label:"August"}]})})}function fi(){let e=a(u(""));return s({class:"stack"},()=>{tt({label:"Seat",value:e,required:!0,helper:"You can change it until the day before.",error:a(()=>e.value===""?"Choose a seat to go on.":""),options:[{value:"",label:"Choose…"},{value:"window",label:"Window"},{value:"aisle",label:"Aisle"}]})})}function pi(){let e=a(u(!1)),t=a(u("athens"));return s({class:"stack"},()=>{we({label:"Set the time zone myself",checked:e}),tt({label:"Time zone",value:t,disabled:a(()=>!e.value),options:[{value:"lisbon",label:"Lisbon"},{value:"athens",label:"Athens"}]})})}var La={slug:"select",name:"Select",intro:"One choice from a list that opens. For up to about five options, a Radio Group shows them all at once.",sections:[{id:"basic",title:"Basic select",file:"select/basic",demo:ci,text:"It is the browser's own select, so it works as people know it, also on a phone."},{id:"error",title:"Help and errors",file:"select/error",demo:fi,text:"Help is always there. An error comes up below the field, and screen readers say it with the field."},{id:"disabled",title:"Disabled",file:"select/disabled",demo:pi,text:"`disabled` takes a signal, so another choice can turn the field on."}],props:{label:{type:"string",required:!0,text:"What to choose. It is the field's name for screen readers."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen option."},options:{type:"readonly Option<T>[]",required:!0,text:"What there is to choose from: a value, a label, and whether it is disabled."},helper:{type:"string",text:"Help that is always there, such as the format to use."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether something has to be chosen. The label shows a star: say once in the form what it means."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function hi(){let e=a(u(40));return s({class:"stack"},()=>{Re({label:"Volume",value:e})})}function mi(){let e=a(u(15));return s({class:"stack"},()=>{Re({label:"Remind me after",value:e,min:5,max:60,step:5,format:(t)=>`${t} minutes`})})}function bi(){return s({class:"stack"},()=>{Re({label:"Brightness",value:a(u(70)),disabled:!0,format:(e)=>`${e}%`})})}var $a={slug:"slider",name:"Slider",intro:"A number from a range, when about right is good enough. For an exact number, use a field.",sections:[{id:"basic",title:"Basic slider",file:"slider/basic",demo:hi,text:"Drag it, click on it, or use the arrow keys, Home, End, Page Up and Page Down."},{id:"format",title:"Range and format",file:"slider/format",demo:mi,text:"`min`, `max` and `step` set the range. `format` says the number the way people read it, on the screen and to screen readers."},{id:"disabled",title:"Disabled",file:"slider/disabled",demo:bi,text:"The value stays in view and can't be changed."}],props:{label:{type:"string",required:!0,text:"What it sets. It is the slider's name for screen readers."},value:{type:"WritableSignal<number>",required:!0,text:"The number."},min:{type:"number",initial:"0",text:"The lowest."},max:{type:"number",initial:"100",text:"The highest."},step:{type:"number",initial:"1",text:"How far one step goes."},format:{type:"(value: number) => string",initial:"String",text:"How to say the number."},name:{type:"string",text:"Its name in a form that is sent."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function gi(){let e=a(u(!1));return s({class:"row"},()=>{v({label:"Send",onclick:()=>e.value=!0}),er({text:"Your message is sent.",open:e})})}function xi(){let e=a(u(3)),t=a(u(!1));return s({class:"row"},()=>{b(a(()=>`Photos: ${e.value}`)),v({label:"Delete one",variant:"outlined",color:"error",disabled:a(()=>e.value===0),onclick:()=>{e.value--,t.value=!0}}),er({text:"The photo is deleted.",open:t,action:{label:"Undo",onclick:()=>e.value++}})})}var Oa={slug:"snackbar",name:"Snackbar",intro:"A short message about what just happened.",sections:[{id:"basic",title:"Basic snackbar",file:"snackbar/basic",demo:gi,text:"Set the signal to true to show it. It goes by itself after the time it takes to read, and waits while a pointer is on it. Screen readers say it, and the focus stays where it is. One is enough for a whole app: change its text. What people have to know belongs in an Alert or a Dialog."},{id:"action",title:"With something to do",file:"snackbar/action",demo:xi,text:"With an `action` it stays until it is used or closed. Not everyone gets to a button in a few seconds. Without an action, `stay` does the same: use it when people can ask your app for more time."}],props:{text:{type:"string | Signal<string>",required:!0,text:"What happened, in one short sentence."},open:{type:"WritableSignal<boolean>",required:!0,text:"Whether it shows. It turns false when the message goes."},action:{type:"{ label: string; onclick: () => void }",text:'Something to do about it, such as "Undo".'},stay:{type:"boolean",initial:"false",text:"Whether it stays until it is closed, with a button for that."},closeLabel:{type:"string",initial:'"Close"',text:"What the button that closes it is called. Only a snackbar with an `action` or `stay` has one."}}};function vi(){let e=a(u(!0)),t=a(u(!1));return s({class:"stack"},()=>{we({label:"Sound",checked:e}),we({label:"Vibration",checked:t})})}function yi(){let e=a(u(!1));return s({class:"stack"},()=>{we({label:"Public profile",checked:e}),b(a(()=>e.value?"Anyone can see your profile.":"Only you can see your profile."),{role:"status"})})}function wi(){return s({class:"stack"},()=>{we({label:"Security updates",checked:a(u(!0)),disabled:!0}),we({label:"Beta features",checked:a(u(!1)),disabled:!0})})}var Wa={slug:"switch",name:"Switch",intro:"A setting that is on or off, and changes at once. In a form that is sent later, use a Checkbox.",sections:[{id:"basic",title:"Basic switch",file:"switch/basic",demo:vi,text:"The label says what is on or off, and stays the same in both states."},{id:"effect",title:"At once",file:"switch/effect",demo:yi,text:"A switch does what it says right away: there is no button to save it."},{id:"disabled",title:"Disabled",file:"switch/disabled",demo:wi,text:"For a setting that can't be changed here."}],props:{label:{type:"string",required:!0,text:"What is on or off."},checked:{type:"WritableSignal<boolean>",required:!0,text:"Whether it is on."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};var tl=[{to:"Porto",leaves:"09:30",platform:4},{to:"Faro",leaves:"10:02",platform:1},{to:"Évora",leaves:"10:15",platform:7}];function ki(){return s({class:"wide"},()=>{Ie({caption:"Next trains",rows:tl,columns:[{header:"To",cell:(e)=>e.to},{header:"Leaves",cell:(e)=>e.leaves},{header:"Platform",cell:(e)=>e.platform,align:"end"}]})})}var rl=[{name:"Lisbon",country:"Portugal",people:545923},{name:"Athens",country:"Greece",people:643452},{name:"Oslo",country:"Norway",people:709037},{name:"Bern",country:"Switzerland",people:134794}];function Ci(){return s({class:"wide"},()=>{Ie({caption:"Cities",rows:rl,columns:[{header:"City",cell:(e)=>e.name,sort:(e)=>e.name},{header:"Country",cell:(e)=>e.country,sort:(e)=>e.country},{header:"People",cell:(e)=>e.people.toLocaleString("en"),sort:(e)=>e.people,sorted:"descending",align:"end"}]})})}function Si(){let e=a({list:[{name:"Ada",seats:2},{name:"Grace",seats:1}]},"list");return s({class:"wide"},()=>{Ie({caption:"Guests",rows:()=>e.list,empty:"Nobody is coming yet",columns:[{header:"Name",cell:(t)=>t.name},{header:"Seats",cell:(t)=>t.seats,align:"end"},{header:"Change",align:"end",cell:(t)=>v({label:`Remove ${t.name}`,size:"small",variant:"text",color:"error",onclick:()=>{e.list=e.list.filter((r)=>r!==t)}})}]})})}var Da={slug:"table",name:"Table",intro:"Rows and columns, which can be sorted.",sections:[{id:"basic",title:"Basic table",file:"table/basic",demo:ki,text:'The first column names its row, so start with the one that tells rows apart. `align: "end"` lines up the digits of numbers. A table that is too wide scrolls in its own box.'},{id:"sort",title:"Sorting",file:"table/sort",demo:Ci,text:"A column with a `sort` has a button in its header. `sort` gives the value to compare, which can differ from what the cell shows. `sorted` says how the table starts."},{id:"signal",title:"Rows that change",file:"table/signal",demo:Si,text:"Give `rows` a function, as in `Each`, or a signal, and the table follows what it reads. A cell can draw its own elements, such as a Button."}],props:{caption:{type:"string",required:!0,text:"What the table is about. It is shown above it, and is its name for screen readers."},columns:{type:"Column<Row>[]",required:!0,text:"The columns: a `header` and a `cell` function, and maybe `sort`, `sorted` and `align`. At least one."},rows:{type:"Row[] | (() => Row[]) | Signal<Row[]>",required:!0,text:"The rows, which are objects. With a function or a signal, as in `Each`, the table follows what it reads."},empty:{type:"string",initial:'"Nothing to show"',text:"What it says without rows."},sortLabel:{type:'(header: string, direction: "ascending" | "descending") => string',text:'What screen readers say when a press has sorted it. Without it, "Total: sorted ascending".'}}};function Ti(){let e=a(u("details"));return Tt({label:"About this lamp",value:e,tabs:[{value:"details",label:"Details",content:()=>void b("Oak and brass, 42 cm high.")},{value:"reviews",label:"Reviews",content:()=>void b("4.6 out of 5, from 128 people.")},{value:"delivery",label:"Delivery",content:()=>void b("In three working days, at no cost.")}]})}function Ei(){let e=a(u("address")),t=a(u(""));return s({class:"wide"},()=>{Tt({label:"Checkout",value:e,tabs:[{value:"address",label:"Address",content:()=>{s({class:"stack"},()=>{ee({label:"Street and number",value:t,autocomplete:"street-address"}),v({label:"On to payment",onclick:()=>e.value="payment"})})}},{value:"payment",label:"Payment",content:()=>void b(a(()=>`We send it to: ${t.value||"no address yet"}`))}]})})}var Ra={slug:"tabs",name:"Tabs",intro:"Parts of one page, one at a time.",sections:[{id:"basic",title:"Basic tabs",file:"tabs/basic",demo:Ti,text:"The signal holds the chosen tab. The Tab key goes to the chosen tab and on to what it shows; the arrow keys, Home and End choose another."},{id:"signal",title:"From outside",file:"tabs/signal",demo:Ei,text:"Set the signal to go to another tab. All of them stay on the page, so what was typed is still there. If the focus was in the tab that goes away, it moves to the new one."}],props:{label:{type:"string",required:!0,text:"What the tabs are about, for screen readers."},value:{type:"WritableSignal<T>",required:!0,text:"The value of the chosen tab."},tabs:{type:"readonly Tab<T>[]",required:!0,text:"The tabs, in order: a value, a label, and what draws the content."}}};function Mi(){let e=a(u(""));return s({class:"stack"},()=>{ee({label:"Your name",value:e,autocomplete:"name"}),b(a(()=>e.value===""?"":`Hello, ${e.value}!`))})}function Pi(){let e=a(u("")),t=a(u(""));return s({class:"stack"},()=>{ee({label:"Phone",type:"tel",value:e,autocomplete:"tel",helper:"With the country code, such as +351."}),ee({label:"New password",type:"password",value:t,autocomplete:"new-password",helper:"12 characters or more."})})}function Ai(){let e=a(u("")),t=a(u(""));return s({class:"stack"},()=>{ee({label:"Code from your phone",value:e,inputMode:"numeric",autocomplete:"one-time-code",enterKeyHint:"done",helper:"6 digits."}),ee({label:"Price in euros",value:t,inputMode:"decimal",enterKeyHint:"next"})})}function Li(){let e=a(u("")),t=a(u(""));return ze({class:"stack",noValidate:!0,onsubmit:(r)=>{r.preventDefault(),t.value=e.value.includes("@")?"":"Enter an email like ana@example.org."}},()=>{ee({label:"Email",type:"email",value:e,error:t,required:!0,autocomplete:"email"}),v({label:"Subscribe",type:"submit"})})}function $i(){let e=a(u(""));return s({class:"stack"},()=>{ee({label:"Note for the courier",value:e,rows:4,placeholder:"The bell doesn't work"})})}function Oi(){return s({class:"stack"},()=>{ee({label:"Customer number",value:a(u("20 417")),disabled:!0,helper:"Ask support to change it."})})}var Ia={slug:"text-field",name:"Text Field",intro:"A field for text, with its label, help and error.",sections:[{id:"basic",title:"Basic text field",file:"text-field/basic",demo:Mi,text:"The signal holds the text. The label stays visible while typing."},{id:"types",title:"Types and help",file:"text-field/types",demo:Pi,text:"`type` decides the keyboard on a phone, `autocomplete` what the browser can fill in. Put the format to use in `helper`, not in the placeholder, which goes away."},{id:"keyboard",title:"Keyboard on phones",file:"text-field/keyboard",demo:Ai,text:"`inputMode` decides which keys a phone shows, and `enterKeyHint` what its Enter key says. Neither checks what is typed: a keyboard with letters still writes them."},{id:"error",title:"Errors",file:"text-field/error",demo:Li,text:"Say what to do, not only that something is wrong. Screen readers hear the error when it comes up, and again with the field."},{id:"rows",title:"Several lines",file:"text-field/rows",demo:$i,text:"`rows` makes it a field for longer text."},{id:"disabled",title:"Disabled",file:"text-field/disabled",demo:Oi,text:"Say why, or how to change it, in `helper`."}],props:{label:{type:"string",required:!0,text:"What to type here. It is the field's name for screen readers."},value:{type:"WritableSignal<string>",required:!0,text:"The text."},type:{type:'"text" | "email" | "password" | "search" | "tel" | "url"',initial:'"text"',text:"What kind of text it is."},helper:{type:"string",text:"Help that is always there, such as the format to use."},error:{type:"string | Signal<string>",text:"What is wrong, as a sentence. Empty while nothing is."},rows:{type:"number",text:"Several lines: how many rows to show."},placeholder:{type:"string",text:"An example of what to type. It goes away while typing."},autocomplete:{type:"AutoFill",text:'What the browser can fill in: "email", "name", "new-password".'},inputMode:{type:'"text" | "numeric" | "decimal" | "tel" | "email" | "url" | "search"',text:"Which keys a phone shows. Left out, `type` decides."},enterKeyHint:{type:'"enter" | "done" | "go" | "next" | "previous" | "search" | "send"',text:"What the Enter key of a phone says."},name:{type:"string",text:"Its name in a form that is sent."},required:{type:"boolean",initial:"false",text:"Whether it has to be filled in. The label shows a star: say once in the form what it means."},disabled:{type:"boolean | Signal<boolean>",initial:"false",text:"Whether it can't be changed now."}}};function Wi(){return s({class:"row"},()=>{Je({text:"Everyone with the link can see it"},()=>v({label:"Share",onclick:()=>console.log("share")}))})}function Di(){return s({class:"row"},()=>{Je({text:"Print",side:"bottom"},()=>W({type:"button",class:"icon-btn",ariaLabel:"Print",onclick:()=>print()},()=>{ce({ariaHidden:!0,width:22,height:22,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinejoin:"round"},()=>{Pe({d:"M7 8V3h10v5M7 17H4V8h16v9h-3M7 14h10v7H7Z"})})}))})}function Ri(){return s({class:"row"},()=>{Je({text:"On the left",side:"left"},()=>v({label:"Left",variant:"outlined",onclick:()=>{}})),Je({text:"Above",side:"top"},()=>v({label:"Top",variant:"outlined",onclick:()=>{}})),Je({text:"Below",side:"bottom"},()=>v({label:"Bottom",variant:"outlined",onclick:()=>{}})),Je({text:"On the right",side:"right"},()=>v({label:"Right",variant:"outlined",onclick:()=>{}}))})}var Ba={slug:"tooltip",name:"Tooltip",intro:"A few words about a control, next to it.",sections:[{id:"basic",title:"Basic tooltip",file:"tooltip/basic",demo:Wi,text:"It shows while a pointer is on the button or the button has the focus, and Escape takes it away. Return the control from the function: only something a keyboard gets to can have a tooltip. Put nothing in it that people can't do without."},{id:"sides",title:"Which side",file:"tooltip/sides",demo:Ri,text:"`side` says where it goes. Without room there, it goes to the opposite side, and one that fits on neither the left nor the right goes above or below."},{id:"icon",title:"The name of an icon",file:"tooltip/icon",demo:Di,text:"The button still needs its own `ariaLabel`. When the tooltip says the same, screen readers say it once."}],props:{text:{type:"string",required:!0,text:"A few words more about the control."},side:{type:'"top" | "bottom" | "left" | "right"',initial:'"top"',text:"Where it goes when there is room: otherwise it is on another side."}}};var zt=[{id:"inputs",title:"Inputs",components:[pa,xa,wa,Aa,La,$a,Wa,Ia]},{id:"data-display",title:"Data display",components:[ha,ma,ka,Da,Ba]},{id:"feedback",title:"Feedback",components:[fa,Ca,Pa,Oa]},{id:"surfaces",title:"Surfaces",components:[ca,ya]},{id:"navigation",title:"Navigation",components:[ba,Sa,Ta,Ma,Ra]}],Mr=(e)=>zt.flatMap((t)=>t.components).find((t)=>t.slug===e);var ol=new Set(["const","let","var","import","from","export","default","function","return","if","else","for","while","do","switch","case","break","continue","new","delete","typeof","instanceof","class","extends","implements","interface","type","enum","async","await","yield","throw","try","catch","finally","true","false","null","undefined","void","this","super","of","in","as","keyof","readonly","declare","satisfies","infer","is"]),il=new Set(["string","number","boolean","object","any","never","unknown","bigint","symbol"]),nl=/\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:[^`\\]|\\[\s\S])*`|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|\b\d[\d_]*(?:\.\d+)?\b|[A-Za-z_$][\w$]*|=>|[{}()[\];,.<>:?|&=+\-*/%!~^@]|\s+|./g;function al(e){let t=e.match(nl)??[],r=[];for(let o=0;o<t.length;o++){let i=t[o],n="";if(i.startsWith("//")||i.startsWith("/*"))n="c";else if(i[0]==='"'||i[0]==="'"||i[0]==="`")n="s";else if(/^\d/.test(i))n="n";else if(/^[A-Za-z_$]/.test(i)){let l=o+1;while(l<t.length&&/^\s+$/.test(t[l]))l++;let d=t[l],c=t[o-1];if(ol.has(i)&&c!==".")n="k";else if(il.has(i))n="t";else if(d==="("||d==="<"&&/^[a-z$]/.test(i)&&t[l+2]!=="=")n="f";else if(/^[A-Z]/.test(i))n="t"}else if(!/^\s/.test(i))n="o";r.push({text:i,cls:n})}return r}function sl(e){let t=[];for(let r of e.split(/(\n)/)){if(r===`
`){t.push({text:r,cls:""});continue}let o=/^(\s*)(#.*)$/.exec(r);if(o){t.push({text:o[1],cls:""},{text:o[2],cls:"c"});continue}let i=r.match(/"[^"]*"|'[^']*'|\s+|[^\s"']+/g)??[],n=!0;for(let l of i)if(/^\s+$/.test(l))t.push({text:l,cls:""});else t.push({text:l,cls:n?"f":l[0]==='"'||l[0]==="'"?"s":l.startsWith("-")?"k":""}),n=!1}return t}function Ha(e,t){if(["ts","typescript","js","javascript","tsx","jsx","vue","json"].includes(t))return al(e);if(["bash","sh","shell","console"].includes(t))return sl(e);return[{text:e,cls:""}]}function za(e){let t=a(u(!1));return W({type:"button",class:"demo-btn",textContent:a(()=>t.value?"Copied":"Copy"),onclick:()=>{navigator.clipboard?.writeText(e).then(()=>{t.value=!0,setTimeout(()=>t.value=!1,1500)})}})}function Ii(e,t){return s({class:"code",tabIndex:0,role:"group",ariaLabel:t},()=>{Hn(()=>{vt(()=>{for(let r of Ha(e.trimEnd(),"ts"))y({class:r.cls===""?"":`tok-${r.cls}`,textContent:r.text})})})})}var ll={sun:"M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",moon:"M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z",menu:"M3 6h18M3 12h18M3 18h18"};function Pr(e){return ce({ariaHidden:!0,width:18,height:18,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"},()=>{Pe({d:ll[e]})})}function Na(){return ce({ariaHidden:!0,width:26,height:26,viewBox:"0 0 256 256",fill:"none"},()=>{fo(()=>{ho({id:"logo-paint",gradientUnits:"userSpaceOnUse",x1:56,y1:40,x2:200,y2:216},()=>{Sr({offset:"0",stopColor:"#6366f1"}),Sr({offset:"1",stopColor:"#14b8a6"})})}),Pe({d:"M170 56H78V200M78 128H142",stroke:"url(#logo-paint)",strokeWidth:28,strokeLinecap:"round",strokeLinejoin:"round"}),Fe({cx:170,cy:56,r:22,fill:"url(#logo-paint)"}),Fe({cx:142,cy:128,r:22,fill:"url(#logo-paint)"}),Fe({cx:78,cy:200,r:22,fill:"url(#logo-paint)"})})}var Bi=a(u("")),Hi=a(()=>{let[e="",t=""]=Bi.value.replace(/^#\/?/,"").split("#");return{slug:e.replace(/\/$/,""),anchor:t}}),tr=a(()=>Hi.value.slug),Fa="fia-ui-theme",ct=a(u("light")),Et=a(u(!1));function qa(){ct.value=ct.value==="dark"?"light":"dark",Or(()=>localStorage.setItem(Fa,ct.value)).ok}function ja(){ct.value=document.documentElement.dataset.theme==="dark"?"dark":"light",Bi.value=location.hash;let e=()=>{Bi.value=location.hash,Et.value=!1};window.addEventListener("hashchange",e),q(()=>window.removeEventListener("hashchange",e)),Y(()=>{document.documentElement.dataset.theme=ct.value}),Y(()=>{let t=Mr(tr.value);document.title=t?`${t.name} · Fia UI`:"Components · Fia UI"})}var Ga=`try {
  var t = localStorage.getItem("${Fa}");
  if (t !== "light" && t !== "dark") t = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = t;
} catch (e) {}`;var dl="https://o-sofos.github.io/fia/";function Va(){return Bn({class:"topbar"},()=>{W({class:"icon-btn menu-btn",type:"button",ariaLabel:"Components menu",ariaExpanded:Et,onclick:()=>Et.value=!Et.value},()=>{Pr("menu")}),ae({class:"brand",href:"#/"},()=>{Na(),y("Fia UI")}),Ne({class:"topnav",ariaLabel:"Main"},()=>{ae({href:"#/",class:"active",textContent:"Components"}),ae({href:dl,textContent:"Fia docs"})}),W({class:"icon-btn theme-btn",type:"button",ariaLabel:a(()=>ct.value==="dark"?"Switch to light theme":"Switch to dark theme"),onclick:qa},()=>{Q(()=>ct.value==="dark",{then:()=>Pr("sun"),else:()=>Pr("moon")})})})}var ul=()=>{Et.value=!1};function cl(){let e=(t,r)=>ae({href:`#/${t}`,textContent:r,ariaCurrent:a(()=>tr.value===t?"page":void 0),onclick:ul});return Ne({class:{sidebar:!0,open:Et},ariaLabel:"Components"},()=>{Me(()=>{le(()=>{e("","All components")})});for(let t of zt)b({class:"sidebar-title",textContent:t.title}),Me(()=>{for(let r of t.components)le(()=>{e(r.slug,r.name)})})})}function Ar(e,t){return Ne({class:"contents",ariaLabel:"On this page"},()=>{b({class:"contents-title",textContent:"On this page"}),Me(()=>{for(let r of t)le(()=>{ae({href:`#/${e}#${r.id}`,textContent:r.title})})})})}function Ua(e){return s({class:"columns"},()=>{cl(),e()})}function _a(e){return b(()=>{e.split("`").forEach((t,r)=>{if(r%2===1)vt(t);else y(t)})})}function fl(e){let t=a(u(!1)),r={"accordion/basic":`import { div, p } from "@fia/core";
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
`}[e.file]??"";return s({class:"demo"},()=>{s({class:"demo-preview"},()=>{e.demo()}),s({class:"demo-bar"},()=>{W({type:"button",class:"demo-btn",ariaExpanded:t,textContent:a(()=>t.value?"Hide code":"Show code"),onclick:()=>t.value=!t.value}),za(r)}),Q(t,()=>Ii(r,`Code of ${e.title}`))})}function pl(e){return s({class:"table",tabIndex:0,role:"group",ariaLabel:"Props"},()=>{vr(()=>{wr(()=>{kt(()=>{for(let t of["Name","Type","Default","What it does"])wt({scope:"col",textContent:t})})}),yr(()=>{for(let[t,r]of Object.entries(e))kt(()=>{wt({scope:"row"},()=>{if(vt(t),r.required)y({class:"required",textContent:"required"})}),yt(()=>{vt(r.type)}),yt(()=>{if(r.initial)vt(r.initial);else y({class:"none",textContent:"none"})}),yt(()=>{_a(r.text)})})})})})}function Ya(e){Bt({class:"page"},()=>{Rt(e.name),b({class:"intro",textContent:e.intro}),Ii(`import { ${e.name.replace(" ","")} } from "@fia/ui";`,"Import");for(let t of e.sections)Zt(()=>{Ce({id:t.id,textContent:t.title}),_a(t.text),fl(t)});Zt(()=>{Ce({id:"props",textContent:"Props"}),pl(e.props)})}),Ar(e.slug,[...e.sections,{id:"props",title:"Props"}])}var Ja={autocomplete:()=>{_e({label:"City",value:a(u("lis")),options:[{value:"lis",label:"Lisbon"}]})},button:()=>{v({label:"Save",onclick:()=>{}})},checkbox:()=>{s({class:"pair"},()=>{re({label:"News",checked:a(u(!0))}),re({label:"Offers",checked:a(u(!1))})})},"radio-group":()=>{De({label:"Plan",value:a(u("team")),options:[{value:"free",label:"Free"},{value:"team",label:"Team"}]})},select:()=>{tt({label:"Month",value:a(u("july")),options:[{value:"july",label:"July"}]})},slider:()=>{Re({label:"Volume",value:a(u(60))})},switch:()=>{s({class:"pair"},()=>{we({label:"Sound",checked:a(u(!0))}),we({label:"Alarm",checked:a(u(!1))})})},"text-field":()=>{ee({label:"Your name",value:a(u("Ada")),autocomplete:"name"})},avatar:()=>{s({class:"in-a-row"},()=>{for(let e of["Ada Lovelace","Grace Hopper","Alan Turing"])fe({name:e})})},badge:()=>{dt({count:3,label:(e)=>`${e} unread messages`},()=>v({label:"Inbox",variant:"outlined",onclick:()=>{}}))},chip:()=>{s({class:"in-a-row"},()=>{Ae({label:"Paid",color:"success"}),Ae({label:"Vegan",color:"primary",onremove:()=>{}})})},progress:()=>{Ye({label:"Uploading",value:60})},breadcrumbs:()=>{Qt({pages:[{label:"Shop",href:"#/breadcrumbs"}],current:"Lamps"})},pagination:()=>{St({page:a(u(2)),pages:3})},table:()=>{s({class:"full"},()=>{Ie({caption:"Trains",rows:[{to:"Porto",at:"09:30"},{to:"Faro",at:"10:02"}],columns:[{header:"To",cell:(e)=>e.to},{header:"Leaves",cell:(e)=>e.at,align:"end"}]})})},tooltip:()=>{s({class:"tooltip-picture"},()=>{b({class:"tooltip-picture-text",textContent:"Anyone can see it"}),v({label:"Share",onclick:()=>{}})})},snackbar:()=>{s({class:"snackbar-picture"},()=>{b("Photo deleted."),b("Undo")})},drawer:()=>{s({class:"drawer-picture"},()=>{s({class:"drawer-picture-panel"},()=>{for(let e of["Inbox","Sent","Drafts"])b(e)})})},menu:()=>{s({class:"menu-picture"},()=>{for(let e of["Rename","Copy","Delete"])b(e)})},alert:()=>{Te({severity:"success",text:"Changes saved."}),Te({severity:"error",text:"Payment failed."})},dialog:()=>{s({class:"dialog-picture"},()=>{b({class:"dialog-picture-title",textContent:"Delete it?"}),v({label:"Delete",size:"small",color:"error",onclick:()=>{}})})},accordion:()=>{s({class:"full"},()=>{ye({title:"Monday",open:!0},()=>{b("The river.")}),ye({title:"Tuesday"},()=>{b("The castle.")})})},card:()=>{ut({title:"Dunes",level:4,media:()=>s({class:"media-picture"})},()=>{b("Two days.")})},tabs:()=>{Tt({label:"About this lamp",value:a(u("details")),tabs:[{value:"details",label:"Details",content:()=>void b("Oak and brass.")},{value:"reviews",label:"Reviews",content:()=>void b("4.6 out of 5.")}]})}};function hl(e){return le({class:"card"},()=>{s({class:"card-picture",inert:!0,ariaHidden:!0},()=>{Ja[e.slug]?.()}),It(()=>{ae({href:`#/${e.slug}`,textContent:e.name})})})}function Za(){Bt({class:"page"},()=>{Rt("Components"),b({class:"intro",textContent:"Every Fia UI component. Each one works with a keyboard and a screen reader, in light and dark."});for(let e of zt)Zt(()=>{Ce({id:e.id,textContent:e.title}),Me({class:"cards"},()=>{for(let t of e.components)hl(t)})})}),Ar("",zt)}var ml="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 256 256%22 fill=%22none%22%3E%3Ctitle%3EFia%3C/title%3E%3Cdefs%3E%3ClinearGradient id=%22fia-gradient%22 gradientUnits=%22userSpaceOnUse%22 x1=%2256%22 y1=%2240%22 x2=%22200%22 y2=%22216%22%3E%3Cstop offset=%220%22 stop-color=%22%236366f1%22 /%3E%3Cstop offset=%221%22 stop-color=%22%2314b8a6%22 /%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath d=%22M170 56H78V200M78 128H142%22 stroke=%22url(%23fia-gradient)%22 stroke-width=%2228%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 /%3E%3Ccircle cx=%22170%22 cy=%2256%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3Ccircle cx=%22142%22 cy=%22128%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3Ccircle cx=%2278%22 cy=%22200%22 r=%2222%22 fill=%22url(%23fia-gradient)%22 /%3E%3C/svg%3E";function bl(){Bt({class:"page"},()=>{Rt("Page not found"),b(()=>{ae("#/","See all components")})})}Kn({lang:"en"},()=>{Zn(()=>{Fn("Components · Fia UI"),qn({name:"description",content:"Accessible UI components for Fia, with live examples and their code."}),jn({rel:"icon",type:"image/svg+xml",href:ml}),Qn(Ga),mo()}),Jn(()=>{Va(),Ua(()=>{$e(()=>[tr.value],(e)=>{let t=Mr(e);if(e==="")Za();else if(t)Ya(t);else bl()})})})});nt(()=>{ja(),Y(()=>{let{anchor:e}=Hi.value;requestAnimationFrame(()=>{let t=e===""?void 0:Vt(`#${CSS.escape(e)}`);if(t?.ok)t.value.scrollIntoView();else window.scrollTo(0,0)})})});
