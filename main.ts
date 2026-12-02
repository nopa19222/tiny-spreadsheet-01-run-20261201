import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',EC=['#VALUE!','#DIV/0!','#N/A','#REF!','#NUM!','#CIRC!','#NAME?'],E=i=>({e:EC[i]}),J=v=>v!=null&&typeof v=='object',F=x=>isFinite(x)?x:E(4),R=/\s*(?:(\d+(?:\.\d+)?)|("[^"]*")|([A-Z][1-9]\d{0,2}(?::[A-Z][1-9]\d{0,2})?)|([A-Z]+)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,LV=['= <> < > <= >=','&','+-','*/','^'];
function rf(s){let p=s.split(':'),a=[p[0].charCodeAt(0)-64,+p[0].slice(1)];if(p.length<2)return[2,a[0],a[1],a[0],a[1]];let d=[p[1].charCodeAt(0)-64,+p[1].slice(1)];return[2,a[0],a[1],d[0],d[1]]}
function tk(s){s=s.replaceAll('$','');let T=[],a=0;while(a<s.length){R.lastIndex=a;let m=R.exec(s);if(!m)break;a=R.lastIndex;T.push(m[1]?[0,+m[1]]:m[2]?[1,m[2].slice(1,-1)]:m[3]?rf(m[3]):m[4]?[3,m[4].toUpperCase()]:[4,m[5]])}return T}
function M(cs){const A=new Map(),S=[];for(const c of cs){let f=c[2][0]=='=';let x={f,t:f?tk(c[2].slice(1)):null,v:f?undefined:c[2][0]=="'"?c[2].slice(1):c[2]=='TRUE'?true:c[2]=='FALSE'?false:+c[2]||c[2]};A.set(c[1]*32+c[0],x);if(f)S.push(x)}
for(const f of S){let o=new Set();for(const t of f.t)if(t[0]==2)for(let r=t[2];r<=t[4];r++)for(let c=t[1];c<=t[3];c++){let g=A.get(r*32+c);if(g&&g.f)o.add(g)}f.d=[...o]}
const C=new Set();
for(const f of S){let t=[...f.d],n=new Set(t);while(t.length){let w=t.pop();if(w==f){C.add(f);break}for(const u of w.d)if(!n.has(u)){n.add(u);t.push(u)}}}
let T=[],i=0;
const o=v=>T[i]&&T[i][0]==4&&T[i][1]==v;
function V(v){return Array.isArray(v)?v[0]==v[2]&&v[1]==v[3]?G(v[0],v[1]):E(0):v}
function G(c,q){let x=A.get(q*32+c);if(!x)return null;if(!x.f)return x.v;if(C.has(x))return E(5);if(x.v===undefined)x.v=V(ev(x.t));return x.v==null?0:x.v}
function N(v){v=V(v);if(typeof v=='number')return v;if(v==null)return 0;if(J(v))return v;if(typeof v=='boolean')return v?1:0;let m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v);return m?m[2]?+m[1]/100:+m[1]:E(0)}
function Tt(v){v=V(v);if(typeof v=='string')return v;if(v==null)return'';if(J(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+Number(v.toPrecision(15))}
function B(v){v=V(v);if(typeof v=='boolean')return v;if(J(v))return v;if(v==null)return false;if(typeof v=='number')return v!=0;let u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:E(0)}
function r(v){return typeof v=='number'?0:typeof v=='string'?1:2}
const Z=(a,b)=>a==null?(typeof b=='number'?0:typeof b=='string'?'':false):a;
function Y(a,b){a=Z(a,b);b=Z(b,a);let x=r(a),y=r(b);if(x!=y)return x<y?-1:1;if(x==1){let p=a.toLowerCase(),q=b.toLowerCase();return p<q?-1:p>q?1:0}return a<b?-1:a>b?1:0}
function c(q){let o=[];for(let y=q[1];y<=q[3];y++)for(let x=q[0];x<=q[2];x++)o.push(G(x,y));return o}
function L(v,s,t){let f=-1;for(let k=0;k<s.length;k++){let x=s[k];if(x==null||J(x)||r(x)!=r(v))continue;let o=Y(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f}
function h(v){let x=N(v);return J(x)?x:Math.trunc(x)}
function qc(z,lo,hi,i){if(z.length<lo||z.length>hi)return 0;let q=z[i];return Array.isArray(q)?q:0}
function sd(z,l){let t=Tt(z[0]);if(J(t))return t;let n=z.length==2?h(z[1]):1;if(J(n))return n;if(n<0)return E(0);return l?t.slice(0,n):n==0?'':t.slice(-n)}
function pt(z,k){let n=N(z[0]);if(J(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(4);let d=new Date((n-25569)*864e5);return k?k-1?d.getUTCDate():d.getUTCMonth()+1:d.getUTCFullYear()}
function ag(z,k){let o=[];for(const a of z){if(Array.isArray(a)){for(const v of c(a)){if(J(v))return v;if(typeof v=='number')o.push(v)}}else{let v=N(a);if(J(v))return v;o.push(v)}}let s=0,m=o[0];for(const v of o){s+=v;if(k==2&&v<m)m=v;if(k==3&&v>m)m=v}return k==0?F(s):k==1?o.length?F(s/o.length):E(1):o.length?m:0}
const X={
SUM:z=>ag(z,0),AVERAGE:z=>ag(z,1),MIN:z=>ag(z,2),MAX:z=>ag(z,3),
COUNT:z=>{let n=0;for(const a of z){if(Array.isArray(a)){for(const v of c(a))if(typeof v=='number')n++}else if(typeof a=='number')n++;else if(typeof a=='boolean'||(typeof a=='string'&&!J(N(a))))n++}return n},
IF:z=>{let w=B(z[0]);if(J(w))return w;if(w)return V(z[1]);return z.length==3?V(z[2]):false},
VLOOKUP:z=>{let v=V(z[0]);if(J(v)||v==null)return J(v)?v:E(2);let q=qc(z,3,4,1);if(!q)return E(0);let w=h(z[2]);if(J(w))return w;let p=z.length==4?B(z[3]):true;if(J(p))return p;if(w<1)return E(0);if(w>q[2]-q[0]+1)return E(3);let k=L(v,c([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?E(2):G(q[0]+w-1,q[1]+k)},
INDEX:z=>{let q=qc(z,2,3,0);if(!q)return E(0);let y=h(z[1]);if(J(y))return y;let w=1;if(z.length==3){w=h(z[2]);if(J(w))return w}else if(q[1]==q[3]&&q[2]>q[0]){w=y;y=1}if(y<1||w<1)return E(0);if(y>q[3]-q[1]+1||w>q[2]-q[0]+1)return E(3);return G(q[0]+w-1,q[1]+y-1)},
MATCH:z=>{let v=V(z[0]);if(J(v)||v==null)return J(v)?v:E(2);let q=qc(z,2,3,1);if(!q)return E(0);let t=1;if(z.length==3){t=h(z[2]);if(J(t))return t;t=Math.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return E(2);let k=L(v,c(q),t);return k<0?E(2):k+1},
CONCAT:z=>{let s='';for(const a of z)for(const v of Array.isArray(a)?c(a):[a]){let t=Tt(v);if(J(t))return t;s+=t}return s},
LEFT:z=>sd(z,1),RIGHT:z=>sd(z,0),
LEN:z=>{let t=Tt(z[0]);return J(t)?t:t.length},
DATE:z=>{let y=h(z[0]);if(J(y))return y;let m=h(z[1]);if(J(m))return m;let d=h(z[2]);if(J(d))return d;if(y<1900||y>9999)return E(4);let w=(Date.UTC(y,m-1,1)+(d-1)*864e5+2209161600000)/864e5;return w<61||w>2958465||w!=w?E(4):w},
YEAR:z=>pt(z,0),MONTH:z=>pt(z,1),DAY:z=>pt(z,2)};
function b(op,a,c){a=V(a);c=V(c);if(op=='&'){let s=Tt(a),t=Tt(c);return J(s)?s:J(t)?t:s+t}
if(LV[0].includes(op)){if(J(a))return a;if(J(c))return c;let o=Y(a,c);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}
let u=N(a);if(J(u))return u;let v=N(c);if(J(v))return v;
if(op=='/')return v==0?E(1):F(u/v);
if(op=='^'){if(u==0&&v==0)return E(4);if(u==0&&v<0)return E(1);let w=u**v;return w!=w?E(4):F(w)}
return F(op=='+'?u+v:op=='-'?u-v:u*v)}
function k(p){let a=p>3?g():k(p+1);while(T[i]&&T[i][0]==4&&LV[p].includes(T[i][1])){let q=T[i++][1];a=b(q,a,p>3?g():k(p+1))}return a}
function g(){let a=u();while(o('%')){i++;let x=N(a);a=J(x)?x:x/100}return a}
function u(){if(o('-')){i++;let v=u();let x=N(v);return J(x)?x:-x||0}return f()}
function f(){let t=T[i++];if(!t)return E(0);if(t[0]<2)return t[1];if(t[0]==2)return t.slice(1);if(t[0]==3){if(o('(')){i++;let A=[];A.push(k(0));while(o(',')){i++;A.push(k(0))}if(o(')'))i++;let F=X[t[1]];return F?F(A):E(6)}return t[1]=='TRUE'?true:t[1]=='FALSE'?false:E(6)}if(t[1]=='('){let e=k(0);if(o(')'))i++;return e}return E(0)}
function ev(t){let a=T,b=i;T=t;i=0;let r=k(0);T=a;i=b;return r}
return G}
function g(v){if(J(v))return v.e;if(typeof v=='boolean')return v?'TRUE':'FALSE';if(typeof v=='string')return'"'+v+'"';if(v==null)return'0';return''+v}
for(let n=1;n<11;n++){let id='i'+(''+(1000+n)).slice(1),cs=[];for(const ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let p=ln.split('\t');cs.push([p[0].charCodeAt(0)-64,+p[0].slice(1),p[1],p[0]])}
let G=M(cs),o=[];for(const c of cs)if(c[2][0]=='=')o.push(c[3]+'\t'+g(G(c[0],c[1]))+'\n');
fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',o.join(''))}
