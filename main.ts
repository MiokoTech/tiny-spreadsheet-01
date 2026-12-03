import{readFileSync as R,readdirSync as D,mkdirSync as M,writeFileSync as W}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E=c=>({e:c}),ie=v=>v&&v.e;
const[DV,VL,RF,NM,NA,NU,CI]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(E);
const F=x=>isFinite(x)?x:NU,D0=Date.UTC(1899,11,30);
const ty=v=>v===+v?0:''+v===v?1:2;
function N(v){if(v===+v)return v;if(v===!!v)return v?1:0;if(v===null)return 0;if(''+v===v){let s=v.trim(),p=s.endsWith('%');if(p)s=s.slice(0,-1);let n=+s;if(n!==n||s===''||/[^0-9.eE+-]/.test(s))throw VL;return n/(p?100:1);}throw VL;}
function T(v){if(''+v===v)return v;if(v===null)return'';if(v===!!v)return v?'TRUE':'FALSE';if(v===+v)return v===0?'0':''+(+v.toPrecision(15));throw v;}
function B(v){if(v===!!v)return v;if(v===+v)return v!==0;if(v===null)return false;if(''+v===v){let s=v.toLowerCase();if(s==='true')return true;if(s==='false')return false;}throw VL;}
function C(a,b){if(a===null&&b===null)return 0;if(a===null)a=ty(b)===0?0:ty(b)===1?'':false;else if(b===null)b=ty(a)===0?0:ty(a)===1?'':false;let x=ty(a),y=ty(b);if(x!==y)return x<y?-1:1;if(x===0)return a<b?-1:a>b?1:0;if(x===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}return a===b?0:a?1:-1;}
function K(v,L,t,s){let tv=ty(v),bs=-1;for(let i=0;i<L.length;i+=s||1){let c=L[i];if(c===null||ie(c))continue;if(ty(c)!==tv)continue;let d=C(c,v);if(!t){if(!d)return i;}else if(d*(t>0?1:-1)>0)break;else bs=i;}return bs;}
const G=/(\d+(\.\d+)?)|"((?:""|[^"])*)"|([\w$][\w$]*)|(<>|<=|>=|[<>=+\-*\/^&%(),:])/y;
function Z(s){let q=[],i=0,m;while(i<s.length){G.lastIndex=i;m=G.exec(s);if(!m){i++;continue;}i+=m[0].length;if(m[1]!==undefined)q.push([0,+m[1]]);else if(m[3]!==undefined)q.push([1,m[3].replace(/""/g,'"')]);else if(m[4]!==undefined){let w=m[4],r=/^\$?([A-Za-z])\$?([0-9]+)$/.exec(w);if(r)q.push([2,(r[1].charCodeAt(0)|32)-97,+r[2]]);else q.push([3,w.toUpperCase()]);}else q.push([4,m[5]]);}return q;}
function P(s){let A=Z(s),p=0;
function prim(){let t=A[p++];if(t[0]===0)return[0,t[1]];if(t[0]===1)return[1,t[1]];if(t[0]===2){if(A[p]&&A[p][1]===':'){p++;let u=A[p++];return[4,Math.min(t[1],u[1]),Math.min(t[2],u[2]),Math.max(t[1],u[1]),Math.max(t[2],u[2])];}return[4,t[1],t[2],t[1],t[2],1];}if(t[0]===3){let w=t[1];if(w==='TRUE'||w==='FALSE')return[2,w==='TRUE'];if(A[p]&&A[p][1]==='('){p++;let a=[];for(;A[p][1]!==')';a.push(ex(0)))if(A[p][1]===',')p++;p++;return[5,w,a];}return[9,w];}if(t[1]==='('){let e=ex(0);p++;return e;}return[9,'?'];}
function un(){let t=A[p];if(t&&t[0]===4&&'+-'.includes(t[1])){p++;return[6,t[1],un()];}let e=prim();while(A[p]?.[1]==='%'){p++;e=[7,e];}return e;}
function ex(m){let e=un(),t;while((t=A[p])){let o=t[1],lv='433221000'['^*/+-&<=>'.indexOf(o[0])]??-1;if(lv<m)break;p++;e=[8,o,e,ex(+lv+1)];}return e;}
return ex(0);}
function S(L){
let lit={},frm=new Map(),ord=[];
for(let l of L){if(!l)continue;let p=l.split('\t'),r=p[0],ct=p[1];let k=(r.charCodeAt(0)-65)*10000+ +r.slice(1);if(ct[0]==='=')frm.set(k,P(ct.slice(1))),ord.push([r,k]);else if(ct[0]==="'")lit[k]=ct.slice(1);else if(ct==='TRUE'||ct==='FALSE')lit[k]=ct==='TRUE';else if(/^-?\d+(\.\d+)?$/.test(ct))lit[k]=+ct;else lit[k]=ct;}
let rf={};
function w(n,s){let t=n[0];if(t===4){for(let y=n[2];y<=n[4];y++)for(let c=n[1];c<=n[3];c++)if(frm.has(c*10000+y))s.add(c*10000+y);}else if(t===5)for(let x of n[2])w(x,s);else if(t>5&&t<9){w(n[t===7?1:2],s);if(t===8)w(n[3],s);}}
for(let[k,a]of frm){let s=new Set();w(a,s);rf[k]=[...s];}
let cy={};
for(let k of frm.keys()){let st=[...rf[k]],sn={};while(st.length){let x=st.pop();if(x===k){cy[k]=1;break;}if(sn[x])continue;sn[x]=1;st.push(...rf[x]);}}
let mm={};
function g(k,t){let v=mm[k];if(v!==undefined){if(ie(v)&&!t)throw v;return v;}if(!frm.has(k))return lit[k]??null;if(cy[k])v=CI;else{try{v=e(frm.get(k));}catch(x){v=ie(x)?x:VL;}}mm[k]=v;if(ie(v)&&!t)throw v;return v;}

function r(n){if(n[0]!==4)return{a:[e(n)],h:1,w:1,f:0};let y2=n[4]-n[2]+1,w2=n[3]-n[1]+1,a=[];for(let y=0;y<y2;y++)for(let c=0;c<w2;c++)a.push(g((n[1]+c)*10000+n[2]+y,1));return{a,h:y2,w:w2,f:1};}
function i(n){return Math.trunc(N(e(n)));}
function e(n){let t=n[0];if(t<3)return n[1];if(t===4){if(n[5])return g(n[1]*10000+n[2]);throw VL;}if(t===9)throw NM;if(t===7)return N(e(n[1]))/100;if(t===6)return n[1]==='+'?e(n[2]):-N(e(n[2]));if(t===8){let o=n[1],a=e(n[2]),b=e(n[3]);if(o==='&')return T(a)+T(b);if('=<>'.includes(o[0])){let c=C(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;}a=N(a);b=N(b);if(o==='/'&&b===0)throw DV;if(o==='^'){if(a===0&&b===0)throw NU;if(a===0&&b<0)throw DV;let w=a**b;if(w!==w)throw NU;return F(w);}return F(o==='+'?a+b:o==='-'?a-b:o==='/'?a/b:a*b);}return f(n[1],n[2]);}
function Q(a){if(a[0]!==4)throw VL;return r(a);}function f(q,A){let Y=(a,b)=>{if(A.length<a||A.length>b)throw VL;};switch(q){
case 'SUM':case 'AVERAGE':case 'MIN':case 'MAX':{Y(1,999);let s=0,c=0,mn=1/0,mx=-1/0,ad=v=>{s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v;};for(let a of A){let R=r(a);for(let v of R.a){if(ie(v))throw v;if(R.f){if(v===+v)ad(v);}else ad(N(v));}}if(!c&&q==='AVERAGE')throw DV;return q==='SUM'?F(s):q==='AVERAGE'?F(s/c):!c?0:q==='MIN'?mn:mx;}
case 'COUNT':{Y(1,999);let c=0;for(let a of A){if(a[0]===4){for(let v of r(a).a)if(v===+v)c++;}else{try{let v=e(a);if(v===+v||v===!!v)c++;else if(''+v===v){N(v);c++;}}catch(_){}}}return c;}
case 'IF':{Y(2,3);return B(e(A[0]))?e(A[1]):A.length>2?e(A[2]):false;}
case 'CONCAT':{Y(1,999);let s='';for(let a of A)for(let v of r(a).a)s+=T(v);return s;}
case 'VLOOKUP':{Y(3,4);let v=e(A[0]);if(v===null)throw NA;let R=Q(A[1]),co=i(A[2]),ap=true;if(A.length>3)ap=B(e(A[3]));if(co<1)throw VL;if(co>R.w)throw RF;let j=K(v,R.a,ap?1:0,R.w);if(j<0)throw NA;let z=R.a[j+co-1];if(ie(z))throw z;return z;}
case 'INDEX':{Y(2,3);let R=Q(A[0]),rw=i(A[1]),c2=A.length>2?i(A[2]):1;if(A.length===2&&R.h===1&&R.w>1){c2=rw;rw=1;}if(rw<1||c2<1)throw VL;if(rw>R.h||c2>R.w)throw RF;let z=R.a[(rw-1)*R.w+c2-1];if(ie(z))throw z;return z;}
case 'MATCH':{Y(2,3);let v=e(A[0]);if(v===null)throw NA;let R=Q(A[1]),tp=A.length>2?i(A[2]):1;tp=Math.sign(tp);if(R.h>1&&R.w>1)throw NA;let j=K(v,R.a,tp);if(j<0)throw NA;return j+1;}
case 'LEFT':case 'RIGHT':{Y(0,2);let t=T(e(A[0])),nn=1;if(A.length>1)nn=i(A[1]);if(nn<0)throw VL;return q==='LEFT'?t.slice(0,nn):t.slice(Math.max(0,t.length-nn));}
case 'LEN':{Y(1,1);return T(e(A[0])).length;}
case 'DATE':{Y(3,3);let y=i(A[0]);if(y<1900||y>9999)throw NU;let s=(Date.UTC(y,i(A[1])-1,i(A[2]))-D0)/864e5;if(!(s>=61)||s>2958465)throw NU;return s;}
case 'YEAR':case 'MONTH':case 'DAY':{Y(1,1);let v=Math.floor(N(e(A[0])));if(v<61||v>2958465)throw NU;let dt=new Date(D0+v*864e5);return q[0]==='Y'?dt.getUTCFullYear():q[0]==='M'?dt.getUTCMonth()+1:dt.getUTCDate();}
default:throw NM;}}
let out='';
for(let[u,k]of ord){let v=g(k,1);out+=u+'\t'+(v===null?'0':v===+v?''+v:''+v===v?JSON.stringify(v):v===!!v?v?'TRUE':'FALSE':v.e)+'\n';}
return out;}
for(let id of D(I).sort()){let o=O+'/'+id;M(o);W(o+'/values.txt',S(R(I+'/'+id+'/workbook.txt','utf8').split('\n')));}
