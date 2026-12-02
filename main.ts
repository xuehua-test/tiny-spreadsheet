import fs from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR||'/input',O=e.MAKEFUN_OUTPUT_DIR||'/output';
const E=c=>({e:c}),X=v=>v&&typeof v=='object';
const D='#DIV/0!',V='#VALUE!',R='#REF!',M='#NAME?',A='#N/A',U='#NUM!',Y='#CIRC!';
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){const t=[];let m,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]&&t[i][5]==v;
const bn=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=[t[i++][5],a,n()];return a};
const pr=()=>{const x=t[i++];
if(x[1])return+x[1];
if(x[2])return x[2].slice(1,-1).replaceAll('""','"');
if(x[3]){const[p,q=p]=x[3].replaceAll('$','').split(':').map(at);return['g',{a:Math.min(p[0],q[0]),b:Math.min(p[1],q[1]),c:Math.max(p[0],q[0]),d:Math.max(p[1],q[1])},p==q]}
if(x[4]){const w=x[4].toUpperCase(),a=[];if(!op('('))return w=='TRUE'?true:w=='FALSE'?false:['w',w];
for(i++;!op(')');op(',')&&i++)a.push(cp());i++;return['f',w,a]}
const z=cp();i++;return z};
const un=()=>{let a=op('-')||op('+')?[t[i++][5],un()]:pr();for(;op('%');i++)a=['%',a];return a};
const cp=bn(bn(bn(bn(bn(un,'^'),'*/'),'+-'),'&'),'= <> < > <= >='.split(' '));
return cp()}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v==null)return 0;if(X(v))return v;if(typeof v=='boolean')return+v;const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:E(V)};
const T=v=>{if(typeof v=='string')return v;if(v==null)return'';if(X(v))return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+(+v.toPrecision(15))};
const B=v=>{if(typeof v=='boolean')return v;if(X(v))return v;if(v==null)return false;if(typeof v=='number')return v!=0;const u=v.toUpperCase();return u=='TRUE'?true:u=='FALSE'?false:E(V)};
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const ord=(a,b)=>{if(a==null)a=a==b?0:typeof b=='number'?0:typeof b=='string'?'':false;if(b==null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;x==1&&(a=a.toLowerCase(),b=b.toLowerCase());return a<b?-1:a>b?1:0};
const fin=x=>Number.isFinite(x)?x:E(U);
const wh=v=>X(v)?v:Math.trunc(v);
const ct=(a,l,h)=>a.length>=l&&a.length<=h;
function wb(text){const C=new Map();
for(const ln of text.split('\n'))if(ln){const[G,s]=ln.split('\t'),[c,w]=at(G),x={c,r:w,ref:G};
if(s[0]=='='){x.f=1;x.a=ps(s.slice(1))}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
C.set(w*32+c,x)}
const F=[...C.values()].filter(x=>x.f);
const wk=(n,o)=>{if(!Array.isArray(n))return;if(n[0]=='g'){const q=n[1];if(n[2]){const g=C.get(q.b*32+q.a);if(g&&g.f)o.add(g)}else for(const g of F)if(g.c>=q.a&&g.c<=q.c&&g.r>=q.b&&g.r<=q.d)o.add(g)}else for(const c of n)wk(c,o)};
const dp=f=>{const o=new Set();wk(f.a,o);return[...o]};
const ci=new Set();
for(const f of F){const s=new Set(),q=dp(f);while(q.length){const x=q.pop();if(x==f){ci.add(f);break}if(!s.has(x)){s.add(x);q.push(...dp(x))}}}
const get=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.v===undefined)x.v=ci.has(x)?E(Y):ev(x.a);return x.v};
const rc=n=>Array.isArray(n)&&n[0]=='g'?n[1]:null;
const cl=q=>{const o=[];for(let r=q.b;r<=q.d;r++)for(let c=q.a;c<=q.c;c++)o.push(get(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);for(const v of q?cl(q):[ev(n)]){if(X(v))return v;if(q){if(typeof v=='number')o.push(v)}else{const w=N(v);if(X(w))return w;o.push(w)}}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||X(x)||rk(x)!=rk(v))continue;const o=ord(x,v);if(t==0){if(o==0)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f};
const ag=(a,f)=>{const x=nm(a);return x.e?x:f(x)};
const side=(a,l)=>{if(!ct(a,1,2))return E(V);const t=T(ev(a[0]));if(X(t))return t;const n=a.length==2?wh(N(ev(a[1]))):1;if(X(n))return n;if(n<0)return E(V);return l?t.slice(0,n):n==0?'':t.slice(-n)};
const part=(a,k)=>{if(!ct(a,1,1))return E(V);let n=N(ev(a[0]));if(X(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(U);const z=new Date((n-25569)*864e5);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()][k]};
const FN={
SUM:a=>ag(a,x=>fin(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,y)=>s+y,0)/x.length):E(D)),
MIN:a=>ag(a,x=>{let m=x.length?x[0]:0;for(const v of x)if(v<m)m=v;return m}),
MAX:a=>ag(a,x=>{let m=x.length?x[0]:0;for(const v of x)if(v>m)m=v;return m}),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);for(const v of q?cl(q):[ev(x)])if(typeof v=='number'||!q&&(typeof v=='boolean'||typeof v=='string'&&!X(N(v))))n++}return n},
IF:a=>{if(!ct(a,2,3))return E(V);const c=B(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):false},
VLOOKUP:a=>{if(!ct(a,3,4))return E(V);const v=ev(a[0]);if(X(v))return v;if(v==null)return E(A);const q=rc(a[1]);if(!q)return E(V);const c=wh(N(ev(a[2])));if(X(c))return c;const p=a.length==4?B(ev(a[3])):true;if(X(p))return p;if(c<1)return E(V);if(c>q.c-q.a+1)return E(R);const k=lk(v,cl({a:q.a,b:q.b,c:q.a,d:q.d}),p?1:0);return k<0?E(A):get(q.a+c-1,q.b+k)},
INDEX:a=>{if(!ct(a,2,3))return E(V);const q=rc(a[0]);if(!q)return E(V);let r=wh(N(ev(a[1])));if(X(r))return r;let c=1;if(a.length==3){c=wh(N(ev(a[2])));if(X(c))return c}else if(q.b==q.d&&q.c>q.a){c=r;r=1}if(r<1||c<1)return E(V);if(r>q.d-q.b+1||c>q.c-q.a+1)return E(R);return get(q.a+c-1,q.b+r-1)},
MATCH:a=>{if(!ct(a,2,3))return E(V);const v=ev(a[0]);if(X(v))return v;if(v==null)return E(A);const q=rc(a[1]);if(!q)return E(V);let t=1;if(a.length==3){t=wh(N(ev(a[2])));if(X(t))return t;t=Math.sign(t)}if(q.b!=q.d&&q.a!=q.c)return E(A);const k=lk(v,cl(q),t);return k<0?E(A):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?cl(q):[ev(n)]){const t=T(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),
LEN:a=>{if(!ct(a,1,1))return E(V);const t=T(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(!ct(a,3,3))return E(V);const p=a.map(n=>wh(N(ev(n))));for(const x of p)if(X(x))return x;const[y,m,d]=p;if(y<1900||y>9999)return E(U);const s=Math.floor(Date.UTC(y,m-1,d)/864e5)+25569;return s<61||s>2958465?E(U):s},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function ev(n){if(!Array.isArray(n))return n;const k=n[0];
if(k=='g')return n[2]?get(n[1].a,n[1].b):E(V);
if(k=='w')return E(M);
if(k=='f'){const f=FN[n[1]];return f?f(n[2]):E(M)}
if(n.length==2){if(k=='+')return ev(n[1]);if(k=='%'){const v=N(ev(n[1]));return X(v)?v:v/100}const v=N(ev(n[1]));return X(v)?v:-v||0}
const a=ev(n[1]),b=ev(n[2]),o=k;
if(o=='&'){const x=T(a);if(X(x))return x;const y=T(b);return X(y)?y:x+y}
if(o=='='||o[0]=='<'||o[0]=='>'){if(X(a))return a;if(X(b))return b;const c=ord(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
const x=N(a);if(X(x))return x;const y=N(b);if(X(y))return y;
if(o=='+')return fin(x+y);if(o=='-')return fin(x-y);if(o=='*')return fin(x*y);
if(o=='/')return y?fin(x/y):E(D);
if(!x&&!y)return E(U);if(!x&&y<0)return E(D);const p=Math.pow(x,y);return p!=p?E(U):fin(p)}
const fm=v=>X(v)?v.e:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?v?'TRUE':'FALSE':v==null?'0':''+(v||0);
return F.map(x=>x.ref+'\t'+fm(get(x.c,x.r))+'\n').join('')}
for(const id of fs.readdirSync(I).sort()){const z=O+'/'+id,y=I+'/'+id;fs.mkdirSync(z,{recursive:true});fs.writeFileSync(z+'/values.txt',wb(fs.readFileSync(y+'/workbook.txt','utf8')))}
