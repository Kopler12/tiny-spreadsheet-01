import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const e=process.env,I=e.MAKEFUN_INPUT_DIR??'/input',O=e.MAKEFUN_OUTPUT_DIR??'/output';
const[V,D,R,N,A,U,C]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e})),ie=v=>v?.e;
const TOK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const fl=Math.floor,at=y=>[y.charCodeAt(0)-64,+y.slice(1)];
function parse(s){const t=[];let m;TOK.lastIndex=0;while(TOK.lastIndex<s.length&&(m=TOK.exec(s)))t.push(m);
let i=0;const op=v=>t[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=[6,t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];if(x[1])return[0,+x[1]];if(x[2])return[0,x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[a,b]=x[3].replaceAll('$','').split(':').map(at);return b?[2,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:[1,a[0],a[1]];}
if(x[4]){const w=x[4].toUpperCase();if(op('(')){const a=[];for(i++;!op(')');op(',')&&i++)a.push(cmp());i++;return[3,w,a];}return{TRUE:[0,true],FALSE:[0,false]}[w]||[3,w,[]];}
const e=cmp();i++;return e;};
const un=()=>{let a='+-'.includes(t[i]?.[5])?[4,t[i++][5],un()]:prim();for(;op('%');i++)a=[5,a];return a;};
const cmp=bin(bin(bin(bin(bin(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cmp();}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const dfc=(y,m,d)=>y*y>4e10?1e15:Date.UTC(y+400*(y<100),m-1,d)/864e5-146097*(y<100);
const cfd=z=>{const d=new Date(z*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()]};
function wb(text){
const cells=[];
for(const line of text.split('\n'))if(line){const[ref,s]=line.split('\t'),[c,r]=at(ref),x={c,r,ref};
if(s[0]==='=')x.a=parse(s.slice(1));
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
cells[r*32+c]=x;}
const F=cells.filter(x=>x&&x.a);
const rc=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
for(const f of F){const o=new Set(),st=[f.a];while(st.length){const n=st.pop(),k=n[0];if(k>0&&k<3){const q=rc(n);for(const x of F)if(x.c>=q[1]&&x.c<=q[3]&&x.r>=q[2]&&x.r<=q[4])o.add(x);}else st.push(...n.filter(Array.isArray));}f.d=[...o];}
for(const f of F){const q=f.d.slice(),s=new Set([f]);for(let j=0;j<q.length;j++){const g=q[j];if(g===f){f.z=1;break;}if(!s.has(g)){s.add(g);q.push(...g.d);}}}
const get=(c,r)=>{const x=cells[r*32+c];return!x?null:!x.a?x.v:x.z?C:x.v??(x.v=ev(x.a)??0);};
const tn=v=>v===+v?v:v==null?0:ie(v)?v:v===!!v?+v:(v=NT.exec(v))?v[2]?v[1]/100:+v[1]:V;
const tt=v=>v===v+''?v:v==null?'':ie(v)?v:v===!!v?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const tb=v=>v===!!v?v:ie(v)?v:v==null?false:v===+v?v!==0:(v=v.toUpperCase())==='TRUE'?true:v==='FALSE'?false:V;
const fin=x=>isFinite(x)?x:U;
const rk=v=>v===+v?0:v===v+''?1:2;
const z=v=>rk(v)===2?false:rk(v)?'':0;
const od=(a,b)=>{if(a==null&&b==null)return 0;a=a??z(b);b=b??z(a);const d=rk(a)-rk(b);if(d)return d<0?-1:1;if(rk(a)===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;a=+a;b=+b;return a<b?-1:a>b?1:0;};
const co=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(get(c,r));return o;};
const nums=a=>{const o=[];for(const n of a){const q=rc(n),vs=q?co(q):[tn(ev(n))];for(const v of vs){if(ie(v))return v;if(v===+v||!q)o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||ie(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0?o===0:t>0?o<=0:o>=0){if(!t)return k;f=k;}else if(t)break;}return f;};
const wh=v=>ie(v)?v:Math.trunc(v);
const W=a=>wh(tn(ev(a)));
const F2=(f,l,h)=>a=>a.length>=l&&a.length<=h?f(a):V;
const ag=(a,f)=>{const x=nums(a);return ie(x)?x:f(x);};
const side=(a,l)=>{const t=tt(ev(a[0]));if(ie(t))return t;const n=a[1]?W(a[1]):1;return ie(n)?n:n<0?V:l?t.slice(0,n):n===0?'':t.slice(-n);};
const part=(a,k)=>{let n=tn(ev(a[0]));return ie(n)?n:(n=fl(n))<61||n>2958465?U:cfd(n-25569)[k];};
const FN={
SUM:a=>ag(a,x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>ag(a,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);const vs=q?co(q):[ev(x)];for(const v of vs)if(v===+v||!q&&(v===!!v||(v===v+''&&!ie(tn(v)))))n++;}return n;},
IF:F2(a=>{const c=tb(ev(a[0]));if(ie(c))return c;return c?ev(a[1]):a[2]?ev(a[2]):false;},2,3),
VLOOKUP:F2(a=>{const v=ev(a[0]);if(ie(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;const col=W(a[2]);if(ie(col))return col;const ap=a[3]?tb(ev(a[3])):true;if(ie(ap))return ap;if(col<1)return V;if(col>q[3]-q[1]+1)return R;const k=lk(v,co([2,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?A:get(q[1]+col-1,q[2]+k);},3,4),
INDEX:F2(a=>{const q=rc(a[0]);if(!q)return V;let r=W(a[1]);if(ie(r))return r;let c=1;if(a[2]){c=W(a[2]);if(ie(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return R;return get(q[1]+c-1,q[2]+r-1);},2,3),
MATCH:F2(a=>{const v=ev(a[0]);if(ie(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return V;let t=1;if(a[2]){t=W(a[2]);if(ie(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return A;const k=lk(v,co(q),t);return k<0?A:k+1;},2,3),
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?co(q):[ev(n)]){const t=tt(v);if(ie(t))return t;s+=t;}}return s;},
LEFT:F2(a=>side(a,1),1,2),RIGHT:F2(a=>side(a,0),1,2),
LEN:F2(a=>{const t=tt(ev(a[0]));return ie(t)?t:t.length;},1,1),
DATE:F2(a=>{const p=a.map(W),e=p.find(ie);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return U;const s=dfc(y,m,1)+d-1+25569;return s<61||s>2958465?U:s;},3,3),
YEAR:F2(a=>part(a,0),1,1),MONTH:F2(a=>part(a,1),1,1),DAY:F2(a=>part(a,2),1,1)};
function ev(n){const k=n[0],a=n[1],b=n[2];
if(k===0)return a;
if(k===1)return get(a,b);
if(k===2)return V;
if(k===3)return FN[a]?FN[a](b):N;
if(k===4){const v=ev(b);if(a==='+')return v;const x=tn(v);return ie(x)?x:-x;}
if(k===5){const x=tn(ev(a));return ie(x)?x:x/100;}
const x=ev(b),y=ev(n[3]);
if(a==='&'){const s=tt(x);if(ie(s))return s;const t=tt(y);return ie(t)?t:s+t;}
if('=<>'.includes(a[0])){if(ie(x))return x;if(ie(y))return y;const o=od(x,y);return[o==0,o!=0,o<0,o>0,o<=0,o>=0][['=','<>','<','>','<=','>='].indexOf(a)];}
const u=tn(x);if(ie(u))return u;const w=tn(y);if(ie(w))return w;
if(a==='/')return w===0?D:fin(u/w);
if(a==='^'){if(u===0&&w===0)return U;if(u===0&&w<0)return D;const p=Math.pow(u,w);return p!==p?U:fin(p);}
return fin(a==='+'?u+w:a==='-'?u-w:u*w);}
const fm=v=>ie(v)?v.e:v===!!v?(v?'TRUE':'FALSE'):v===v+''?JSON.stringify(v):''+(v||0);
return F.map(x=>`${x.ref}\t${fm(get(x.c,x.r))}\n`).join('');}
for(const id of readdirSync(I))mkdirSync(O+'/'+id,{recursive:true}),writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));
