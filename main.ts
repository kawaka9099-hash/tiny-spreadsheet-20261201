import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const V='#VALUE!',Q='#NUM!',D='#DIV/0!';
const er=c=>({e:c}),ie=v=>v&&typeof v=='object'&&v.e;
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/;
const TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let RL;
function tk(s){const o=[];let a=0;while(a<s.length){TK.lastIndex=a;const m=TK.exec(s);if(!m)break;a=TK.lastIndex;let k=1;while(m[k]===undefined)k++;o.push(k==1?['n',+m[1]]:k==2?['n',m[2].slice(1,-1).replaceAll('""','"')]:k==3?['r',m[3].replaceAll('$','')]:k==4?['w',m[4].toUpperCase()]:['o',m[5]])}return o}
function ps(s){RL=[];const t=tk(s);let i=0;const op=()=>t[i]?.[0]=='o'?t[i][1]:null,is=v=>op()===v,ex=v=>{if(!is(v))throw 0;i++},cl=x=>[x.charCodeAt(0)-64,+x.slice(1)],P={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5},pr=()=>{const x=t[i++];if(x===undefined)throw 0;if(x[0]=='n')return x;if(x[0]=='r'){const p=x[1].split(':'),a=cl(p[0]),b=p[1]===undefined?0:cl(p[1]),q=p[1]===undefined?['r',a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];RL.push(q);return q}if(x[0]=='w'){if(is('(')){i++;const a=[];while(!is(')')){a.push(ex2(1));if(is(','))i++}ex(')');return['f',x[1],a]}return x[1]=='TRUE'?['n',true]:x[1]=='FALSE'?['n',false]:['w',x[1]]}if(x[1]=='('){const e=ex2(1);ex(')');return e}throw 0},un=()=>{let a;const o=op();if(o=='-'||o=='+'){i++;a=['u',o,un()]}else a=pr();while(is('%')){i++;a=['p',a]}return a},ex2=m=>{let a=un();for(;;){const o=op();if((P[o]||0)<m)break;i++;a=['b',o,a,ex2(P[o]+1)]}return a},z=ex2(1);if(t[i]!==undefined)throw 0;return z}
const cf=s=>s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
const fm=v=>ie(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0);
function sv(text){
const at={};for(const l of text.split('\n')){if(l){const b=l.indexOf('\t'),t=l.slice(b+1),c=l.charCodeAt(0)-64,r=+l.slice(1,b);at[r*32+c]={c,r,n:l.slice(0,b),a:t[0]=='='?ps(t.slice(1)):null,g:RL,v:t[0]=='='?undefined:cf(t)}}}
const fs=Object.values(at).filter(x=>x.a);
const dp=new Map();for(const f of fs){const o=new Set();for(const x of f.g){if(x[0]=='r'){const g=at[x[2]*32+x[1]];if(g&&g.a)o.add(g)}else for(const g of fs)if(g.c>=x[1]&&g.c<=x[3]&&g.r>=x[2]&&g.r<=x[4])o.add(g)}dp.set(f,[...o])}
const cc=new Set(fs.filter(f=>{const s=new Set,q=[...dp.get(f)];while(q.length){const v=q.pop();if(v===f)return 1;if(s.has(v))continue;s.add(v);for(const w of dp.get(v))q.push(w)}return 0}));
const vl=(c,r)=>{const x=at[r*32+c];if(x===undefined)return null;if(!x.a)return x.v;if(cc.has(x))return er('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v};
const fn=x=>Number.isFinite(x)?x:er(Q);
const N=v=>typeof v=='number'?v:v===null?0:ie(v)?v:typeof v=='boolean'?v?1:0:(m=>m===null?er(V):m[4]=='%'?+m[1]/100:+m[1])(NT.exec(v));
const T=v=>typeof v=='string'?v:v===null?'':ie(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:ie(v)?v:v===null?false:typeof v=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:er(V))(v.toUpperCase());
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const df=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const od=(a,b)=>{a===null&&(a=df(b));b===null&&(b=df(a));const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const rc=n=>n[0]=='g'?n:n[0]=='r'?['g',n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(vl(c,r));return o};
const ns=a=>{const o=[];for(const x of a){const q=rc(x);if(q===null){const v=N(ev(x));if(ie(v))return v;o.push(v);continue}for(const v of co(q)){if(ie(v))return v;typeof v=='number'&&o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||ie(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const wn=x=>(v=>ie(v)?v:Math.trunc(v))(N(ev(x)));
const cn=(a,l,h)=>a.length>=l&&a.length<=h;
const sd=(a,l)=>!cn(a,1,2)?er(V):(t=>ie(t)?t:(n=>ie(n)?n:n<0?er(V):l?t.slice(0,n):n==0?'':t.slice(-n))(a.length==2?wn(a[1]):1))(T(ev(a[0])));
const pt=(a,k)=>!cn(a,1,1)?er(V):(n=>ie(n)?n:(n=Math.floor(n))<61||n>2958465?er(Q):(d=>[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k])(new Date((n-25569)*864e5)))(N(ev(a[0])));
const vt=(a,l,h)=>!cn(a,l,h)?er(V):(v=>ie(v)?v:v===null?er('#N/A'):(q=>q===null?er(V):[v,q])(rc(a[1])))(ev(a[0]));
const it=(a,f)=>{for(const x of a){const q=rc(x);for(const v of q!==null?co(q):[ev(x)]){const r=f(v,q!==null);if(r!==undefined)return r}}};
const G=f=>a=>{const x=ns(a);return ie(x)?x:f(x)};
const U={
SUM:G(x=>fn(x.reduce((a,b)=>a+b,0))),
AVERAGE:G(x=>x.length?fn(x.reduce((a,b)=>a+b,0)/x.length):er(D)),
MIN:G(x=>x.length?Math.min(...x):0),
MAX:G(x=>x.length?Math.max(...x):0),
COUNT:a=>{let n=0;it(a,(v,r)=>{n+=typeof v=='number'||!r&&typeof v=='boolean'||!r&&typeof v=='string'&&!ie(N(v))});return n},
IF:a=>!cn(a,2,3)?er(V):(c=>ie(c)?c:c?ev(a[1]):a.length==3?ev(a[2]):false)(B(ev(a[0]))),
VLOOKUP:a=>{const z=vt(a,3,4);if(ie(z))return z;const[v,q]=z,c=wn(a[2]);if(ie(c))return c;const p=a.length==4?B(ev(a[3])):true;if(ie(p))return p;if(c<1)return er(V);if(c>q[3]-q[1]+1)return er('#REF!');const k=lk(v,co(['g',q[1],q[2],q[1],q[4]]),p?1:0);return k<0?er('#N/A'):vl(q[1]+c-1,q[2]+k)},
INDEX:a=>{if(!cn(a,2,3))return er(V);const q=rc(a[0]);if(q===null)return er(V);let r=wn(a[1]);if(ie(r))return r;let c=1;if(a.length==3){c=wn(a[2]);if(ie(c))return c}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return er(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return er('#REF!');return vl(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{const z=vt(a,2,3);if(ie(z))return z;const[v,q]=z;let t=a.length==3?wn(a[2]):1;if(ie(t))return t;t=Math.sign(t);if(q[2]!=q[4]&&q[1]!=q[3])return er('#N/A');const k=lk(v,co(q),t);return k<0?er('#N/A'):k+1},
CONCAT:a=>{let s='';const e=it(a,v=>{const t=T(v);return ie(t)?t:(s+=t,undefined)});return e===undefined?s:e},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>!cn(a,1,1)?er(V):(t=>ie(t)?t:t.length)(T(ev(a[0]))),
DATE:a=>{if(!cn(a,3,3))return er(V);const p=a.map(wn),e=p.find(ie);if(e)return e;const[y,m,d]=p;if(y<1900||y>9999)return er(Q);const s=Date.UTC(y,m-1,1)/864e5+25569+d-1;return s>=61&&s<=2958465?s:er(Q)},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bn=(o,a,b)=>{if(o=='&')return(s=>ie(s)?s:(t=>ie(t)?t:s+t)(T(b)))(T(a));if('=<><=>='.includes(o)){if(ie(a))return a;if(ie(b))return b;const x=od(a,b);return o=='='?x==0:o=='<>'?x!=0:o=='<'?x<0:o=='>'?x>0:o=='<='?x<=0:x>=0}const x=N(a);if(ie(x))return x;const y=N(b);if(ie(y))return y;if(o!='^')return o=='+'?fn(x+y):o=='-'?fn(x-y):o=='*'?fn(x*y):y==0?er(D):fn(x/y);if(x==0)return y==0?er(Q):y<0?er(D):0;return(p=>p!==p?er(Q):fn(p))(Math.pow(x,y))};
const ev=n=>{switch(n[0]){case 'n':return n[1];case 'r':return vl(n[1],n[2]);case 'g':return er(V);case 'w':return er('#NAME?');case 'u':{const v=ev(n[2]),x=N(v);return n[1]=='+'?v:ie(x)?x:-x}case 'p':return(x=>ie(x)?x:x/100)(N(ev(n[1])));case 'f':return(f=>f?f(n[2]):er('#NAME?'))(U[n[1]]);case 'b':return bn(n[1],ev(n[2]),ev(n[3]))}};
let o='';for(const x of fs)o+=x.n+'\t'+fm(vl(x.c,x.r))+'\n';return o}
for(const id of readdirSync(I).sort()){const t=readFileSync(I+'/'+id+'/workbook.txt','utf8');mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',sv(t))}
