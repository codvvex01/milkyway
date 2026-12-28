(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const n of i.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&s(n)}).observe(document,{childList:!0,subtree:!0});function a(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function s(o){if(o.ep)return;o.ep=!0;const i=a(o);fetch(o.href,i)}})();let Ht;async function Zo(){if(globalThis.WebAssembly)try{const e=await fetch("./radius.wasm");if(!e.ok)throw Error("WASM "+e.status);Ht=(await WebAssembly.instantiate(await e.arrayBuffer())).instance.exports}catch(e){console.warn("Пространственная выборка выполняется в JavaScript",e)}}function Qo(e,t,a,s,o){const i=a*a;if(Ht&&e.byteLength<=Ht.memory.buffer.byteLength){const n=new Float32Array(Ht.memory.buffer);n.set(e);const c=Math.min(s.length-o,Ht.select(e.byteLength,...t,i)/4);return s.set(n.subarray(0,c),o),o+c}for(let n=0;n<e.length&&o<s.length;n+=6){const c=e[n]-t[0],d=e[n+1]-t[1],l=e[n+2]-t[2];if(!(c*c+d*d+l*l>i))for(let u=0;u<6;u++)s[o++]=e[n+u]}return o}const D=3085677581491367e-2,ie=1495978707e-1,ls=695700,sa=198847e25,Na=59722e20,oa=D/3.261563777,ds=864e5,ae=2451545,he=2*Math.PI,we=[8178,0,-20.8],W=[0,0,0],G=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],j=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Pt=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],C=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],X=e=>Math.hypot(...e),Ga=e=>C(e,1/(X(e)||1));function ei(e,t,a){const s=X(e);if(!s||a<=0)return!1;const o=C(e,1/s),i=Pt(o,t);if(i<=0||i-a>s||X(t)<=a)return!1;const n=j(t,C(o,i)),c=a*a-Pt(n,n);return c>0&&i-Math.sqrt(c)<s}const kt=(e,t,a)=>e+(t-e)*a,ti=(e,t,a)=>G(C(e,1-a),C(t,a)),Z=(e,t=0,a=1)=>Math.max(t,Math.min(e,a)),Ke=e=>Z(e)**2*(3-2*Z(e));function lo(e){let t=2166136261;for(const a of e)t=Math.imul(t^a.charCodeAt(0),16777619);return t>>>0}function uo(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}const Lt=e=>e/ds+24405875e-1,Hs=[1972.5,1973,1974,1975,1976,1977,1978,1979,1980,1981.5,1982.5,1983.5,1985.5,1988,1990,1991,1992.5,1993.5,1994.5,1996,1997.5,1999,2006,2009,2012.5,2015.5,2017].map(e=>Lt(Date.UTC(Math.trunc(e),e%1*12,1)));function us(e){let t=Hs.length;for(;t&&e<Hs[t-1];)--t;return e+(42.184+t)/86400}function fo(e){const t=Math.max(e,1e-4)/18,a=9e9*(e/(e+.52))**2+54e9*e**3/(e*e+3.26**2)**1.5+84e10*(Math.log1p(t)-t/(1+t));return Math.sqrt(430091e-11*a/Math.max(e,1e-4))}function po(e,t){const a=(t-ae)/365.25+2e3-(e.epoch??2e3);if(e.kind==="galaxy"||e.kind==="hole"||e.kind==="region"||e.kind==="satellite")return e.pos;const s=G(e.pos,C(e.velocity||W,Z(a,-5e3,5e3)));if(Math.abs(a)<5e3)return s;const[o,i,n]=j(s,we),c=Math.hypot(o,i)/1e3,d=-fo(c)*1022712e-15*(a-Math.sign(a)*5e3)/Math.max(c,.1);return G(we,[o*Math.cos(d)-i*Math.sin(d),o*Math.sin(d)+i*Math.cos(d),n])}const at={id:"milky-way",kind:"galaxy",name:"Млечный Путь",pos:we,radius:16e3*D,origin:"реконструкция",aliases:["галактика","Milky Way","галактический центр"],source:"Reid et al. (2019), табл. 2 · GRAVITY (2019) · McMillan (2017)",desc:"Спиральная галактика с перемычкой. Солнце находится в рукаве Ориона. Дальняя сторона, толщина рукавов и распределение пыли восстановлены статистически.",facts:{"Диаметр диска":"≈ 100 000 св. лет","До центра от Солнца":"8 178 ± 13 ± 22 пк","Звёздная масса":"(5,43 ± 0,57) × 10¹⁰ M☉","Круговая скорость у Солнца":"232,8 ± 3,0 км/с"}},fs=["Наугольника","Щита — Центавра","Стрельца — Киля","Ориона","Персея","Внешний"].map((e,t)=>{const[a,s]=[[-48,4.37],[52,4.41],[8,6.58],[-9,8.8],[-59,12.15],[69,10.55]][t];return{id:"arm"+t,name:t===5?"Внешний рукав":"Рукав "+e,kind:"region",radius:D*1600,pos:G(we,[-1e3*s*Math.cos(a*he/360),1e3*s*Math.sin(a*he/360),0]),origin:"модель",source:"Reid et al. 2019, BeSSeL · сегмент модели",desc:"Ориентир на оси рукава. Положение за пределами выборки мазеров и глубина показаны приближённо.",facts:{"Радиус излома":[4.46,4.91,6.04,8.26,8.87,12.24][t]+" кпк","Угол закрутки до и после":["−1° / 19,5°","14,1° / 12,1°","17,1° / 1°","11,4° / 11,4°","10,3° / 8,7°","3° / 9,4°"][t]}}}),Fa="Статистическая модель COSMOS · IMF Kroupa (2001)";function ai(e){const t=3.0075302995944195,a=.5*(.5**-1.3-60**-1.3)/1.3,s=e*(t+a);return s<t?(.08**-.3-.3*s)**(-1/.3):(.5**-1.3-2.6*(s-t))**(-1/1.3)}function si(e,t=0){const a=e.split("_");if(!/^CS_-?\d+_-?\d+_-?\d+_\d+$/.test(e))return;const s=uo(lo(e)),o=a.slice(1,4).map(v=>(Number(v)+s())*8),[i,n,c]=j(o,we),d=Math.hypot(i,n)/1e3,l=Math.abs(c)>360||s()<.12,u=Math.max(.001,(l?8+5*s():10*s()**1.25)+t/1e9),p=Z(.17-.056*(d-6)-.046*u-.38*Number(l)+.42*(s()-.5),-2,.5),f=ai(s()),g=10*f**-2.55;let M=f,H=(f<.43?.23*f**2.3:f<2?f**4:1.5*f**3.5)*(1+.23*Z(u/g)),k=f**(f<1?.85:.64),x="";u>g*1.1?(M=f<8?.109*f+.394:1.4,k=f<8?.012:18e-6,H=f<8?.003/(1+u-g):12e-5,x=f<8?"DA":"NS"):u>g&&(k*=19,H=k*k*.28,x="K III");const y=5772*(H/k**2)**.25;return x||=(y<3700?"M":y<5200?"K":y<6e3?"G":y<7500?"F":y<1e4?"A":y<3e4?"B":"O")+" V",{id:e,pos:o,name:e.replaceAll("_"," "),radius:k*ls,mass:M*sa,luminosity:H,temp:y,spectral:x,age:u,metal:p,kind:"star",source:Fa,origin:"генерация",desc:"Синтетическая звезда. Возраст, химический состав и эволюционная стадия зависят от положения в Галактике."}}function oi(e){const t=[e];if(e.origin!=="генерация"||e.kind!=="star")return t;const a=uo(lo(e.id+"system")),s=e.mass/sa,o=e.luminosity;if(a()<Z(.18+.3*s,.1,.78)){const c=ie*(120+300*a()),d=Math.min(s,.08+(s-.08)*a()),l=d**3.8,u=d**.8;t.push({...e,id:e.id+":B",name:e.name+" B",radius:u*ls,mass:d*sa,luminosity:l,temp:5772*(l/u**2)**.25,parent:e.id,period:365.25*(c/ie)**1.5/Math.sqrt(s+d),a:c,ecc:a()*.34,spectral:void 0})}if((e.age||0)<.01&&t.push({id:e.id+":disk",name:"Протопланетный диск",kind:"disk",pos:e.pos,origin:"генерация",parent:e.id,radius:36*ie,a:18*ie,source:Fa}),a()>Z(.86+.12*(e.metal||0),.33,.95))return t;let i=Math.max(.046,.13*Math.sqrt(o),e.radius*12/ie);const n=1+Math.floor(6*a());for(let c=0;c<n;c++){const d=i>2.7*Math.sqrt(o)&&a()<.27*10**(e.metal??0),l=d?18+240*a():.15+6*a()**2,u=t.at(-1);if(c){const f=6*((l*Na+u.mass)/(3*e.mass))**.3333333333333333;if(f>=.82)break;i*=Math.max(1.63+a()*.75,(1+f)/(1-f))}if(i>24)break;const p=278*o**.25/Math.sqrt(i);t.push({kind:"planet",name:e.name+" "+String.fromCharCode(98+c),id:e.id+":"+c,pos:e.pos,parent:e.id,origin:"генерация",source:Fa,mass:l*Na,temp:p,a:i*ie,ecc:.003+.03*a(),inclination:a()*3,rotation:12+80*a(),period:365.25*i**1.5/Math.sqrt(s),radius:6371*(d?4.6+l**.34:l**.265),subtype:d?"jupiter":p<180?"ice":"rock",atmosphere:d?"H₂, He":p>580?"Разреженная":p<180?"Летучие льды":"N₂, CO₂ (гипотеза)"})}return t}function ho(e,t,a){if(!e.a||!e.period||e.kind==="disk")return W;const s=(M,H)=>parseFloat(e.facts?.[M]||String(H))||0,o=a??(t-s("Перицентр T₀",ae))/e.period%1*he,i=Z(e.ecc||0,0,.998),n=(e.inclination||0)*he/360,c=s("Узел Ω",0)*he/360,d=s("Аргумент ω",0)*he/360;let l=o;for(let M=0;M<14;M++)l-=(l-i*Math.sin(l)-o)/(1-i*Math.cos(l));const u=e.a*(Math.cos(l)-i),p=e.a*Math.sqrt(1-i*i)*Math.sin(l),f=u*Math.cos(d)-p*Math.sin(d),g=u*Math.sin(d)+p*Math.cos(d);return[f*Math.cos(c)-g*Math.cos(n)*Math.sin(c),f*Math.sin(c)+g*Math.cos(n)*Math.cos(c),g*Math.sin(n)]}function Zt(e,t){const a={};let s=0,o=W;for(const n of e){const c=ho(n,t);s+=n.mass||0,o=G(o,C(c,n.mass||0)),a[n.id]=c}const i=C(o,-1/(s||1));for(const n of e)a[n.id]=G(a[n.id],i);return a}const mo=66743e-24,Je=1/(2-Math.cbrt(2)),Aa=1-2*Je;function Cs(e,t){return!e.a||!t.mass||e.radius>=e.a?0:2e3*mo*t.mass*e.radius/e.a**3}function ii(e,t){const a=t-ae,s=Zt(e,t);if(a===0||Math.abs(a)>=7||e.length<2||e.some(b=>b.origin!=="генерация"))return s;const o=e.filter(b=>b.mass&&b.kind!=="disk");if(o.length<2)return s;const i=Math.min(...o.map(b=>b.period||1/0));if(i<.4||o.some(b=>(b.ecc||0)>.65))return s;const n=Math.ceil(Math.abs(a)/Math.min(.25,i/96)),c=a*86400/n,d=o.length,l=new Float64Array(3*d),u=new Float64Array(3*d),p=new Float64Array(d),f=Zt(e,ae),g=1/2048,[M,H,k,x]=[-2,-1,1,2].map(b=>Zt(e,ae+b*g));for(let b=0;b<d;b++){const m=o[b].id;l.set(f[m],b*3),p[b]=mo*o[b].mass;for(let w=0;w<3;w++)u[b*3+w]=(8*(k[m][w]-H[m][w])-(x[m][w]-M[m][w]))/(12*g*86400)}function y(b){for(let m=0;m<3*d;m++)l[m]+=u[m]*b}function v(b){for(let m=0;m<d;m++)for(let w=m+1;w<d;w++){const A=3*m,E=3*w,q=l[E]-l[A],re=l[E+1]-l[A+1],K=l[E+2]-l[A+2],N=q*q+re*re+K*K;if(N<=(o[m].radius+o[w].radius)**2)return!1;const ce=b/(N*Math.sqrt(N)),se=p[w]*ce,Mt=p[m]*ce;u[A]+=q*se,u[A+1]+=re*se,u[A+2]+=K*se,u[E]-=q*Mt,u[E+1]-=re*Mt,u[E+2]-=K*Mt}return!0}for(let b=0;b<n;b++){if(y(.5*Je*c),!v(Je*c)||(y(.5*(Je+Aa)*c),!v(Aa*c))||(y(.5*(Je+Aa)*c),!v(Je*c)))return s;y(.5*Je*c)}const T=Ke((7-Math.abs(a))/2);for(let b=0;b<d;b++){const m=o[b].id;s[m]=ti(s[m],[l[3*b],l[3*b+1],l[3*b+2]],T)}return s}const ia={mercury:[[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,37e-8,1906e-8,-.00594749,149472.67411175,.16047689,-.12534081],[.38709843,.20563661,7.00559432,252.25166724,77.45771895,48.33961819,0,2123e-8,-.00590158,149472.67486623,.15940013,-.12214182]],venus:[[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,39e-7,-4107e-8,-7889e-7,58517.81538729,.00268329,-.27769418],[.72332102,.00676399,3.39777545,181.9797085,131.76755713,76.67261496,-26e-8,-5107e-8,43494e-8,58517.8156026,.05679648,-.27274174]],earth:[[1.00000261,.01671123,-1531e-8,100.46457166,102.93768193,0,562e-8,-4392e-8,-.01294668,35999.37244981,.32327364,0],[1.00000018,.01673163,-54346e-8,100.46691572,102.93005885,-5.11260389,-3e-8,-3661e-8,-.01337178,35999.37306329,.3179526,-.24123856]],mars:[[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,1847e-8,7882e-8,-.00813131,19140.30268499,.44441088,-.29257343],[1.52371243,.09336511,1.85181869,-4.56813164,-23.91744784,49.71320984,97e-8,9149e-8,-.00724757,19140.29934243,.45223625,-.26852431]],jupiter:[[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-11607e-8,-13253e-8,-.00183714,3034.74612775,.21252668,.20469106],[5.20248019,.0485359,1.29861416,34.33479152,14.27495244,100.29282654,-2864e-8,18026e-8,-.00322699,3034.90371757,.18199196,.13024619]],saturn:[[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-50991e-8,.00193609,1222.49362201,-.41897216,-.28867794],[9.54149883,.05550825,2.49424102,50.07571329,92.86136063,113.63998702,-3065e-8,-32044e-8,.00451969,1222.11494724,.54179478,-.25015002]],uranus:[[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503,-.00196176,-4397e-8,-.00242939,428.48202785,.40805281,.04240589],[19.18797948,.0468574,.77298127,314.20276625,172.43404441,73.96250215,-20455e-8,-155e-7,-.00180155,428.49512595,.09266985,.05739699]],neptune:[[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,26291e-8,5105e-8,35372e-8,218.45945325,-.32241464,-.00508664],[30.06952752,.00895439,1.7700552,304.22289287,46.68158724,131.78635853,6447e-8,818e-8,224e-6,218.46515314,.01009938,-.00606302]]},vt={moon:[301,1737.4,7345789071513118e7,384400,.0554,318.15,135.27,5.16,125.08,27.322],phobos:[401,11.08,0x25b95366eb402c,9375,.015,216.3,189.7,1.1,169.2,.3187,317.7,52.9],deimos:[402,6.2,0x51ee65e298ab7,23457,0,0,205,1.8,54.3,1.2625,316.6,53.5],io:[501,1821.49,8929648757173036e7,421800,.004,49.1,330.9,0,0,1.762732,268.1,64.5],europa:[502,1560.8,47985737830184444e6,671100,.009,45,345.4,.5,184,3.525463,268.1,64.5],ganymede:[503,2631.2,14814786194806946e7,1070400,.001,198.3,324.8,.2,58.5,7.155588,268.2,64.6],callisto:[504,2410.3,1075660878294353e8,1882700,.007,43.8,87.4,.3,309.1,16.69044,268.7,64.8],amalthea:[505,83.5,0x22377d23f72e5e00,181400,.003,180.1,310.6,.4,282.9,.499918,268.1,64.5],mimas:[601,198.2,3750940173501342e4,186e3,.02,160.4,275.3,1.6,66.2,.942422,40.6,83.5],enceladus:[602,252.1,10803185352771078e4,238400,.005,119.5,57,0,0,1.370218,40.6,83.5],tethys:[603,531.1,6174959171748349e5,295e3,.001,335.3,0,1.1,273,1.887802,40.6,83.5],dione:[604,561.4,1095486717708224e6,377700,.002,116,212,0,0,2.736916,40.6,83.5],rhea:[605,763.5,23064853243036725e5,527200,.001,44.3,31.5,.3,133.7,4.517503,40.6,83.5],titan:[606,2574.76,13451803335181217e7,1221900,.029,78.3,11.7,.3,78.6,15.945448,36.4,84],hyperion:[607,135,5550994111742055e3,1481500,.105,214,122.9,.6,87.1,21.276658,40.2,83.6],iapetus:[608,734.3,1805659170250064e6,3561700,.028,254.5,74.8,7.6,86.5,79.331002,288.7,78.9],phoebe:[609,106.5,8312332379425558e3,12929400,.164,240.3,308,175.2,192.7,550.30391,276,67.5],miranda:[705,235.8,64426231964400755e3,129846,.001,154.8,73,4.4,100.9,1.413479],ariel:[701,578.9,12510675276808056e5,190929,.001,9.6,193.5,0,0,2.520379],umbriel:[702,584.7,12750400791094197e5,265986,.004,183.4,253,.1,174.8,4.144177],titania:[703,788.9,33996074494703567e5,436298,.002,184,68.1,.1,29.5,8.705869],oberon:[704,761.4,3075978005184064e6,583511,.002,132.2,143.6,.1,76.8,13.463237],triton:[801,1352.6,21402925550244972e6,354800,0,0,63,157.3,177.7,5.8792],nereid:[802,170,0,5513900,.751,296.8,318.5,5.1,319.5,360.133039],proteus:[808,208,38706980507319116e3,117700,.001,357.2,297.4,.6,355.5,1.1229],charon:[901,606,15896798166099815e5,19600,0,0,304.1,0,0,6.387222]},go={1:[24612005e-1,2.765552595034094,.07969229514816586,73.29421453021587,274.4193463761342,10.58802780183462,80.24862682043221,1679.853119758983],2:[24612005e-1,2.769559010737709,.2307000995648547,310.9699161652136,254.2496521742734,34.93279321851542,172.8866193357694,1683.504809564834],4:[24612005e-1,2.361365965127599,.09020374382834395,151.4686478221564,81.19015607686903,7.143925545058711,103.701293265032,1325.389042911101],136199:[24612005e-1,67.93394687853566,.4382385347971672,150.7949235840312,211.774434275007,43.9258279471791,36.00477044417249,204516.6629430732],136108:[24612005e-1,43.06029023650952,.1944430148898797,240.6905472508661,223.2104118812299,28.20847393040364,121.7860561329425,103208.1173403618],136472:[24612005e-1,45.57093317300052,.1588889953992523,297.0922733397207,169.9379962048232,29.02785603743067,79.2948338209406,112364.8068762869],"1P":[24398755e-1,17.92863504856923,.9679359956953211,112.2414314637764,274.3823371366792,162.1905300439129,59.09894720612437,27728.04608790421],"2P":[24607505e-1,2.218211618280462,.8470857651429065,187.2805398546573,152.2782527469122,11.34290090487419,334.0135507463909,1206.709940576615],"67P":[24573055e-1,3.462249490129549,.6409081308996354,12.79824970228189,8.859927425218402,7.040294937543767,50.13557377155012,2353.076067903661]},st=1495978707e-1,na=2451545,P=Math.PI/180,Ve=2*Math.PI,{cos:_,sin:Y,sqrt:vo,abs:Ct}=Math,Ee=[0,0,0],ni="JPL SSD · DE440s / средние элементы JPL · NASA NSSDCA",ri={id:"sun",name:"Солнце",pos:Ee,kind:"star",subtype:"sun",source:"IAU 2015 B3 · JPL DE440 · NASA Sun Fact Sheet",origin:"наблюдения",aliases:["Sun","Sol","Сол","10"],radius:695700,mass:198847e25,temp:5772,luminosity:1,age:4.57,rotation:25.38*24,spectral:"G2 V",tilt:7.25,desc:"Жёлтый карлик в Местном рукаве. На разных широтах фотосфера вращается с разной скоростью.",facts:{"Светимость (номинальная)":"3,828 × 10²⁶ Вт",Вращение:"По Каррингтону, сидерическое",Фотосфера:"Реконструкция, без привязки пятен к дате"}},Me=[ri],Oa={sun:10},Ts=[39.26433787870907,.24467452076780402,17.1513643924,239.073101369,224.049832965,110.286929708,0,0,0,146.317705171,0,0];ia.pluto=[Ts,Ts];function De(e,t,a,s,o,i,n,c,d,l,u){const[p,f,g]=ia[e][0];Me.push({id:e,name:t,kind:e==="pluto"?"dwarf":"planet",subtype:e,parent:"sun",origin:"наблюдения",pos:Ee,source:ni,aliases:[e,String(a*100+99),...e==="pluto"?["134340"]:[]],radius:s,mass:o,rotation:i*24,period:n*365.25,tilt:c,temp:d,atmosphere:l,desc:u,a:p*st,ecc:f,inclination:g,facts:{Элементы:"Эклиптика J2000",Температура:a>=5&&a<=8?"Ориентир в атмосфере":"Средняя, приближённо",Карты:e==="earth"?"NASA MODIS · VIIRS · GEBCO":e==="mars"?"NASA MOLA · цвет по модели":"NASA VTAD · детализация по модели"}}),Oa[e]=a}De("mercury","Меркурий",1,2439.4,330103e18,58.6462,.2408467,.034,440,"Разреженная экзосфера, O, Na, H, He","За два оборота вокруг Солнца планета совершает три оборота вокруг своей оси.");De("venus","Венера",2,6051.8,486731e19,-243.018,.61519726,177.36,737,"CO₂, N₂, облака серной кислоты","Плотная атмосфера скрывает поверхность. Верхние слои облаков огибают планету за несколько суток.");De("earth","Земля",3,6371.0084,597217e19,.99726968,1.0000174,23.4393,288,"N₂ 78 %, O₂ 21 %, Ar, CO₂, H₂O","Океаны покрывают около 71 % поверхности. Ночные огни взяты из наблюдений VIIRS, облака и полярные сияния моделируются.");De("mars","Марс",4,3389.5,641691e18,1.02595676,1.8808476,25.19,210,"CO₂, N₂, Ar, минеральная пыль","Лазерный высотомер MOLA измерил рельеф, включая долины Маринер и вулканы Фарсиды.");De("jupiter","Юпитер",5,69911,1898125e21,.41354,11.862615,3.13,165,"H₂, He, примеси CH₄ и NH₃","Потоки в соседних широтных поясах часто движутся в противоположных направлениях. Большое Красное Пятно — долгоживущий антициклон.");De("saturn","Сатурн",6,58232,568317e21,.44401,29.447498,26.73,134,"H₂, He, CH₄","Кольца из частиц водяного льда разделены щелями. Крупнейшее деление Кассини находится между кольцами A и B.");De("uranus","Уран",7,25362,868099e20,-.71833,84.016846,97.77,76,"H₂, He, CH₄","Ось вращения почти лежит в плоскости орбиты. В метановой дымке слабо различимы облачные полосы.");De("neptune","Нептун",8,24622,1024092e20,.67125,164.79132,28.32,72,"H₂, He, CH₄","Метан поглощает красный свет. В атмосфере периодически появляются тёмные вихри.");De("pluto","Плутон",9,1188.3,130246e17,-6.3872,247.92065,119.51,44,"Разреженная, N₂, CH₄ и CO","Вместе с Хароном вращается вокруг общего центра масс за пределами поверхности Плутона.");const ci=["","mercury","venus","earth","mars","jupiter","saturn","uranus","neptune","pluto"],li={moon:"Луна",phobos:"Фобос",deimos:"Деймос",io:"Ио",europa:"Европа",ganymede:"Ганимед",callisto:"Каллисто",amalthea:"Амальтея",mimas:"Мимас",enceladus:"Энцелад",tethys:"Тефия",dione:"Диона",rhea:"Рея",titan:"Титан",hyperion:"Гиперион",iapetus:"Япет",phoebe:"Феба",miranda:"Миранда",ariel:"Ариэль",umbriel:"Умбриэль",titania:"Титания",oberon:"Оберон",triton:"Тритон",nereid:"Нереида",proteus:"Протей",charon:"Харон"},di={moon:27.321661,phobos:.31891023,deimos:1.26244,io:1.769138,europa:3.551181,ganymede:7.154553,callisto:16.689017,amalthea:.498179,mimas:.9424218,enceladus:1.370218,tethys:1.887802,dione:2.736915,rhea:4.5175,titan:15.945421,iapetus:79.330183,miranda:1.413479,ariel:2.520379,umbriel:4.144176,titania:8.705867,oberon:13.463234,triton:5.876854},ui={moon:"Крайне разреженная экзосфера",titan:"N₂, CH₄, органическая дымка",triton:"Разреженная, N₂ и CH₄",io:"Разреженная, SO₂",europa:"Разреженная, O₂"},fi={moon:"Приливный захват удерживает Луну почти одной стороной к Земле. Рельеф восстановлен по измерениям LOLA.",io:"Приливный нагрев поддерживает активность многочисленных вулканов.",europa:"Под корой водяного льда с большой вероятностью находится солёный океан.",titan:"На поверхности Титана метан и этан образуют озёра и моря.",enceladus:"В области южного полюса из трещин вырываются водяной пар и кристаллы льда.",triton:"Крупнейший спутник Нептуна движется по ретроградной орбите.",charon:"Приливная синхронизация удерживает Харон и Плутон обращёнными друг к другу одной стороной."};for(const[e,t]of Object.entries(vt)){const[a,s,o,i,n,,,c,,d]=t,l=di[e]??d,u=e==="phoebe"?9.2735:["nereid","hyperion"].includes(e)?void 0:l*24;Me.push({id:e,kind:"moon",name:li[e],subtype:e,pos:Ee,parent:ci[Math.floor(a/100)],a:i,ecc:n,inclination:c,period:l,rotation:u,radius:s,mass:o||void 0,aliases:[e,String(a),...e==="moon"?["Luna"]:[]],origin:"наблюдения",source:"JPL SSD · спутники · NASA NSSDCA"+(e==="moon"?" · DE440s · LRO/LOLA":""),atmosphere:ui[e],desc:fi[e],temp:{moon:250,titan:94,triton:38,europa:102,io:110}[e],facts:{"Отсчёт наклона":t.length>10?"Плоскость Лапласа":["moon","nereid"].includes(e)?"Эклиптика":"Экватор планеты",Движение:e==="moon"?"DE440s или средний эллипс":"Средний эллипс JPL, фаза приближённая"}})}const Ba={};function Le(e,t,a,s,o,i,n){const[c,d,l,,,u,,p]=go[a],f=a.endsWith("P")?"comet":a==="2"||a==="4"?"asteroid":"dwarf";Ba[e]=a,Me.push({id:e,name:t,subtype:e,kind:f,parent:"sun",origin:"наблюдения",pos:Ee,source:"JPL SBDB · JPL SSD",aliases:[e,a,...n?[n]:[]],radius:s,mass:o,rotation:i,period:p,a:d*st,ecc:l,inclination:u,desc:f==="comet"?"Показано ядро. Газовая оболочка и хвост усиливаются у перигелия. Положение вне эпохи элементов приближённое.":void 0,facts:{"Эпоха орбиты":"JD "+c+" TDB",Движение:"Оскулирующий эллипс без возмущений"}})}Le("ceres","Церера","1",469.7,938416e15,9.07417);Le("eris","Эрида","136199",1200,166e20,25.9);Le("makemake","Макемаке","136472",714,31e20,22.8266);Le("haumea","Хаумеа","136108",715,4006e18,3.9154);Le("vesta","Веста","4",261.385,17.2882844/66743e-24,5.34213);Le("pallas","Паллада","2",256.5,13.63/66743e-24,7.81322);Le("halley","Комета Галлея","1P",5.5,void 0,void 0,"1P/Halley");Le("encke","Комета Энке","2P",2.4,void 0,11.083,"2P/Encke");Le("churyumov","Комета Чурюмова — Герасименко","67P",1.7,6622e-10/66743e-24,12.76129,"67P/Churyumov-Gerasimenko");const qt=Object.fromEntries(Me.map(e=>[e.id,e])),ra={};for(const e of Me)e.kind==="moon"&&(ra[e.parent]??=[]).push(e);let Ua=NaN;const Yt={};function pi(){Ua=NaN}function hi(e){return e.kind==="moon"&&vt[e.id]?[qt[e.parent]]:ra[e.id]||[]}const ps="./data/solar/",Te={earth:["earthJ.jpg","earthW.jpg","earthField.webp"],moon:["moon.jpg","moon-dem.png"],mars:["mars-dem.png"]};for(const e of"mercury venus jupiter saturn uranus neptune pluto ceres titan io europa ganymede callisto enceladus".split(" "))Te[e]=[e+".jpg"];for(const e in Te)Te[e]=Te[e].map(t=>ps+t);const mi={"Эфемериды DE440s":[ps+"de440.bin"],Земля:Te.earth,Луна:Te.moon,"Каменистые планеты":["mercury","venus","mars","ceres"].flatMap(e=>Te[e]),"Гиганты и спутники":["jupiter","saturn","uranus","neptune","pluto","titan","enceladus","io","europa","ganymede","callisto"].flatMap(e=>Te[e])};function et([e,t,a]){return[-.0548755604162154*e-.873437090234885*t-.4838350155487132*a,.4941094278755837*e-.4448296299600112*t+.746982244497219*a,-.8676661490190047*e-.1980763734312015*t+.4559837761750669*a]}const yt=[et([1,0,0]),et([0,_(23.439291111*P),Y(23.439291111*P)]),et([0,-Y(23.439291111*P),_(23.439291111*P)])];function He(e,t,a=1){return[e[0]+t[0]*a,e[1]+t[1]*a,e[2]+t[2]*a]}function Ka(e,t,a,s){return[e[0][0]*t+e[1][0]*a+e[2][0]*s,e[0][1]*t+e[1][1]*a+e[2][1]*s,e[0][2]*t+e[1][2]*a+e[2][2]*s]}function Et(e,t){const a=_(e*P),s=Y(e*P),o=_(t*P),i=Y(t*P);return[et([-s,a,0]),et([-a*i,-s*i,o]),et([a*o,s*o,i])]}const yo={mercury:[281.0103,61.4155,329.5988,6.1385108],venus:[272.76,67.16,160.2,-1.4813688],earth:[0,90,190.147,360.9856235],mars:[317.68143,52.8865,176.63,350.89198226],jupiter:[268.056595,64.495303,284.95,870.536],saturn:[40.589,83.537,38.9,810.7939024],uranus:[257.311,-15.175,203.81,-501.1600928],neptune:[299.36,43.46,249.978,541.1397757],pluto:[132.993,-6.163,302.695,56.3625225],moon:[269.9949,66.5392,38.3213,13.17635815],ceres:[291.418,66.764,170.65,952.1532]},ca={};for(const[e,t]of Object.entries(vt)){const a=qt[e].parent,[s,o]=yo[a];ca[e]=t.length>10?Et(t[10],t[11]):e==="moon"||e==="nereid"?yt:a==="uranus"?Et(s+180,-o):Et(s,o)}const gi=[[125.045,-.0529921,-3.8787,1.5419,3.561],[250.089,-.1059842,-.1204,.0239,.1208],[260.008,13.0120009,.07,-.0278,-.0642],[176.625,13.3407154,-.0172,.0068,.0158],[357.529,.9856003,0,0,.0252],[311.589,26.4057084,.0072,-.0029,-.0066],[134.963,13.064993,0,9e-4,-.0047],[276.617,.3287146,0,0,-.0046],[34.226,1.7484877,0,0,.0028],[15.134,-.1589763,-.0052,8e-4,.0052],[119.743,.0036096,0,0,.004],[239.961,.1643573,0,0,.0019],[25.053,12.9590088,.0043,-9e-4,-.0044]];function xo(e,t){const a=yo[e.id],s=t-na;let o=a?Et(a[0],a[1]):ca[e.id]??yt,i=a?(a[2]+a[3]*s)*P:Ve*s/(e.rotation?e.rotation/24:2);if(e.id==="earth"){const n=s-(s>=6210?69.184:64.184)/86400;i=Ve*(.779057273264+1.0027378119113546*n)-Math.PI/2}if(e.id==="moon"){let n=a[0]+.0031*s/36525,c=a[1]+.013*s/36525;i-=14e-13*s*s*P;for(const[d,l,u,p,f]of gi){const g=(d+s*l)*P;n+=u*Y(g),c+=p*_(g),i+=P*f*Y(g)}o=Et(n,c)}if(!a&&e.kind==="moon"&&e.rotation&&ca[e.id]&&e.id!=="phoebe"){const n=ct(e,t),c=He(Ee,n,-1/Math.hypot(...n)),d=[o[2][1]*c[2]-o[2][2]*c[1],o[2][2]*c[0]-o[2][0]*c[2],o[2][0]*c[1]-o[2][1]*c[0]],l=He(Ee,d,(e.id==="triton"?-1:1)/Math.hypot(...d));return[c,l,[c[1]*l[2]-c[2]*l[1],c[2]*l[0]-c[0]*l[2],c[0]*l[1]-c[1]*l[0]]]}return[Ka(o,_(i),Y(i),0),Ka(o,-Y(i),_(i),0),o[2]]}let ya,bo=[],At;async function vi(e){if(e.byteLength!==6620372||new TextDecoder().decode(e.slice(0,8))!=="COSMOS44")throw Error("Некорректный заголовок DE440s");if(globalThis.crypto?.subtle){const o=new Uint8Array(await crypto.subtle.digest("SHA-256",e));if(Array.from(o,n=>n.toString(16).padStart(2,"0")).join("")!=="b702079bebaf6744f252d92246ca9ecde5d262311e6c30d0dbd453dbfe8969db")throw Error("Нарушена целостность DE440s")}const t=new DataView(e),a=[];let s=8;for(let o=1;o<=11;o++){const i=t.getFloat64(s,!0),n=t.getFloat64(s+8,!0),c=t.getUint32(s+16,!0),d=t.getUint32(s+20,!0),l=s+24,u=l+c*48;if(!(i>2433200&&i<2433300&&n>=4&&n<=32&&c>1700&&c<14e3&&d>=6&&d<=14))throw Error("Неверные коэффициенты DE440s");a[o]={start:i,dt:n,count:c,k:d,a:l,h:u},s=u+12*(d-2)*c}if(s!==e.byteLength)throw Error("Неполный пакет DE440s");bo=a,ya=t,pi()}function yi(){return ya?Promise.resolve():At||(At=fetch(ps+"de440.bin").then(async e=>{if(!e.ok)throw Error("Не удалось получить DE440s · "+e.status);await vi(await e.arrayBuffer())}).finally(()=>{At=void 0}),At)}function wo(e){return!!ya&&e>=24332825e-1&&e<=24884345e-1}function nt(e,t){const{start:a,dt:s,k:o,a:i,h:n}=bo[e],c=(t-a)/s,d=Math.floor(c),l=2*(c-d)-1,u=ya,p=[0,0,0];for(let f=0;f<3;f++){const g=d*3+f,M=n+4*(o-2)*g;let H=0,k=0;for(let x=o-3;x>=0;x--){const y=H;H=2*l*H-k+u.getFloat32(M+4*x,!0),k=y}p[f]=u.getFloat64(i+g*16,!0)+l*(u.getFloat64(i+g*16+8,!0)+2*l*H-k)-H}return et(p)}const Ps={jupiter:[-12452e-8,.0606406,-.35635438,38.35125],saturn:[25899e-8,-.13434469,.87320147,38.35125],uranus:[58331e-8,-.97731848,.17689245,7.67025],neptune:[-41348e-8,.68346318,-.10162547,7.67025]};function la(e,t,a,s,o,i,n){const c=t*(_(n)-a),d=t*vo(1-a*a)*Y(n),l=c*_(s)-d*Y(s),u=c*Y(s)+d*_(s);return Ka(e,l*_(i)-u*Y(i)*_(o),l*Y(i)+u*_(i)*_(o),u*Y(o))}function Va(e,t){e=Math.atan2(Y(e),_(e));let a=t<.8?e:Math.sign(e)*Math.PI;for(let s=0;s<16;s++){const o=(a-t*Y(a)-e)/(1-t*_(a));if(a-=o,Ct(o)<1e-12)break}return a}function ct(e,t,a){const s=e.id;if(ia[s]){const o=(t-na)/36525,i=o>=-2&&o<=.5,n=Math.max(-50,Math.min(10,o)),c=ia[s][i?0:1],d=c[0]+c[6]*n,l=c[1]+c[7]*n,u=c[2]+c[8]*n,p=c[4]+c[10]*n,f=c[5]+c[11]*n;let g=c[3]+c[9]*o-p;if(!i&&Ps[s]){const[M,H,k,x]=Ps[s];g+=M*n*n+H*_(x*n*P)+k*Y(x*n*P)}return la(yt,d*st,l,(p-f)*P,u*P,f*P,a??Va(g*P,l))}if(vt[s]||Ba[s]){const o=vt[s],i=go[Ba[s]],n=o?s==="nereid"?24588495e-1:na:i[0],c=t-n,d=(o?o[5]:i[3])+(s==="moon"?c*(.1114+.0529538):0),l=(o?o[8]:i[6])-(s==="moon"?c*.0529538:0),u=(o?o[6]:i[4])*P+Ve*c/(s==="moon"?27.55455:e.period);return la(ca[s]??yt,e.a,e.ecc,d*P,e.inclination*P,l*P,a??Va(u,e.ecc))}return Ee}function xt(e,t){if(Ua!==t){for(const a in Yt)delete Yt[a];Ua=t}return Yt[e.id]??(Yt[e.id]=xi(e,t))}function xi(e,t){const a=e.id;if(a==="sun"||e.kind==="disk")return Ee;const s=wo(t);if(a==="moon"&&s)return He(He(nt(3,t),nt(10,t),-1),nt(11,t));if(vt[a])return He(xt(qt[e.parent],t),ct(e,t));const o=s&&Oa[a]?He(nt(Oa[a],t),nt(10,t),-1):ct(e,t);if(a==="earth")return s?He(o,nt(11,t),-1/81.3005682215):He(o,ct(qt.moon,t),-1/82.3005682215);if(ra[a]){for(const i of ra[a])if(i.mass&&i.mass/e.mass>1e-6){const n=ct(i,t),c=i.mass/(i.mass+e.mass);o[0]-=n[0]*c,o[1]-=n[1]*c,o[2]-=n[2]*c}}return o}function bi(e,t){if(!e.parent||e.kind==="disk")return[];const a=xt(qt[e.parent],t),s=(e.ecc??0)>.6?240:128;return Array.from({length:s+1},(o,i)=>He(a,ct(e,t,Ve*i/s)))}function Sa(e,t,a,s,o){return{id:e,name:t,parent:"sun",a:a*st,radius:s*st,kind:"disk",pos:Ee,source:"NASA Solar System Exploration · статистическая модель",origin:"модель",aliases:[e],desc:o}}const xa=[Sa("belt","Главный пояс астероидов",2.7,3.8,"Между Марсом и Юпитером. Снижение плотности в щелях Кирквуда связано с орбитальными резонансами."),Sa("kuiper","Пояс Койпера",42,56,"Ледяные тела за орбитой Нептуна. В этой модели показаны холодная и динамически горячая популяции."),Sa("oort","Облако Оорта",2e4,1e5,"Предполагаемый удалённый резервуар долгопериодических комет. Размеры и форма крайне неопределённы.")],Es=new Map;function wi(e,t){const a=e.id==="oort"?4608:3072;let s=Es.get(e.id);if(!s){const n=new Float64Array(10*a);let c=e.id==="belt"?310:e.id==="kuiper"?320:330;const d=()=>(c=Math.imul(c,1664525)+1013904223>>>0)/4294967296;for(let l=0;l<a;l++){let u,p,f;if(e.id==="belt"){do u=2.06+1.3*(d()+d())/2;while((Ct(u-2.5)<.027||Ct(u-2.823)<.016||Ct(u-2.96)<.009||Ct(u-3.277)<.025)&&d()>.09);p=.22*d(),f=P*d()*d()*25}else if(e.origin==="генерация")u=.4+35*Math.sqrt(d()),p=.045*d(),f=P*4*d();else if(e.id==="kuiper"){u=37+11*d();const x=d()<.61;p=d()*(x?.09:.21),f=P*d()*(x?5:34)}else u=2e3*25**d(),p=.55+.44*d(),f=u<8e3?P*55*d():Math.acos(2*d()-1);const g=Ve*d(),M=Ve*d(),H=la(yt,u*st,0,M,f,g,0),k=la(yt,u*st,0,M,f,g,Math.PI/2);n.set([...H,...k,p,Ve*d(),Ve/(365.2569*u**1.5),.09+.91*d()**3],l*10)}s={axes:n,points:new Float32Array(4*a)},Es.set(e.id,s)}const{axes:o,points:i}=s;for(let n=0;n<a;n++){const c=n*10,d=o[c+6],l=Va(o[c+7]+o[c+8]*(t-na),d),u=_(l)-d,p=vo(1-d*d)*Y(l);for(let f=0;f<3;f++)i[4*n+f]=o[c+f]*u+o[c+f+3]*p;i[4*n+3]=o[c+9]}return i}const Se=[{id:"mira",name:"Мира",kind:"star",pos:[-47.49033279845217,10.306802096761755,-77.71739651603396],radius:229581e3,source:"HYG 4.1 · HIP2 I/311 · AAVSO · ο Cet",origin:"реконструкция",aliases:["Mira","HIP 10826","HD 14386","HR 681","68Omi Cet","Омикрон Кита","ο Cet","HYG 10800"],desc:"Долгопериодическая переменная. Значения радиуса и температуры условно соответствуют средней фазе.",facts:{Обозначения:"Mira · HIP 10826 · HD 14386 · HR 681 · 68Omi Cet","ICRS J2000":"34.83663°, -2.97764°","Собственное движение":"9.33, -237.36 mas/год","Лучевая скорость":"64.0 км/с","Параллакс HIP2":"10.91 ± 1.22 mas",Фотометрия:"V, HYG","Период пульсации":"332 сут",Светимость:"оценка по R и T"},temp:2900,luminosity:6939.282716889237,spectral:"M5e–M9e",subtype:"variable",mag:6.47,velocity:[17190888e-12,-74837743e-12,-97625682e-12],epoch:2e3},{id:"polaris",name:"Полярная звезда",kind:"star",pos:[-67.25215691019079,102.4574247492474,61.00191394275581],radius:32190039000000004e-9,mass:102008511e23,source:"HYG 4.1 · HIP2 I/311 · Evans et al. 2024",origin:"реконструкция",aliases:["Polaris","HIP 11767","HD 8890","HR 424","1Alp UMi","Полярная","α UMi","Киносура","HYG 11734"],desc:"Классическая цефеида в кратной системе. Нынешний северный полюс мира находится вблизи неё.",facts:{Обозначения:"Polaris · HIP 11767 · HD 8890 · HR 424 · 1Alp UMi","ICRS J2000":"37.95456°, +89.26411°","Собственное движение":"44.48, -11.85 mas/год","Лучевая скорость":"-17.0 км/с","Параллакс HIP2":"7.54 ± 0.11 mas",Фотометрия:"V, HYG",Масса:"5,13 ± 0,28 M☉",Радиус:"46,27 ± 0,42 R☉","Период пульсации":"3.97 сут",Расстояние:"136,90 ± 0,34 пк",Светимость:"оценка по R и T"},temp:6e3,luminosity:2499.762281920811,spectral:"F7 Ib",subtype:"variable",mag:1.97,velocity:[-15310576e-12,-31501246e-12,-29882792e-13],epoch:2e3},{id:"rigel",name:"Ригель",kind:"star",pos:[-208.79125374352682,-116.88650240216693,-112.82934200107005],radius:54960300,mass:41757869999999995e15,source:"HYG 4.1 · HIP2 I/311 · Moravveji et al. 2012",origin:"реконструкция",aliases:["Rigel","HIP 24436","HD 34085","HR 1713","19Bet Ori","β Ori","HYG 24378"],desc:"Голубой сверхгигант в Орионе с сильным звёздным ветром. Масса и радиус приближённые.",facts:{Обозначения:"Rigel · HIP 24436 · HD 34085 · HR 1713 · 19Bet Ori","ICRS J2000":"78.63447°, -8.20164°","Собственное движение":"1.31, 0.5 mas/год","Лучевая скорость":"21.0 км/с","Параллакс HIP2":"3.78 ± 0.34 mas",Фотометрия:"V, HYG",Светимость:"оценка по R и T"},temp:12100,luminosity:120528.67274492171,spectral:"B8 Ia",subtype:"bluesuper",mag:.18,velocity:[-17535536e-12,-10007247e-12,-75401477e-13],epoch:2e3},{id:"betelgeuse",name:"Бетельгейзе",kind:"star",pos:[-156.15223878928694,-56.178955207135544,-26.161103052588647],radius:531514800,mass:3579246e25,source:"HYG 4.1 · HIP2 I/311 · Joyce et al. 2020",origin:"реконструкция",aliases:["Betelgeuse","HIP 27989","HD 39801","HR 2061","58Alp Ori","α Ori","Альфа Ориона","HYG 27919"],desc:"Красный сверхгигант с гигантскими конвективными ячейками. Радиус и расстояние зависят от выбранной модели звезды.",facts:{Обозначения:"Betelgeuse · HIP 27989 · HD 39801 · HR 2061 · 58Alp Ori","ICRS J2000":"88.79294°, +7.40706°","Собственное движение":"27.54, 11.3 mas/год","Лучевая скорость":"21.0 км/с","Параллакс HIP2":"6.55 ± 0.83 mas",Фотометрия:"V, HYG",Расстояние:"168 пк (+27 / −15)",Радиус:"764 R☉ (+116 / −62)",Масса:"оценка, порядка 18 M☉","Период пульсации":"400 сут, приблизительно",Светимость:"оценка по R и T"},temp:3600,luminosity:88326.58317864459,spectral:"M2 Iab",subtype:"redsuper",mag:.45,velocity:[-22522849e-12,-11139984e-12,20438646e-12],epoch:2e3},{id:"canopus",name:"Канопус",kind:"star",pos:[-13.093082581481475,-84.69444431567948,-40.496182381340276],radius:50786100,source:"HYG 4.1 · HIP2 I/311 · Kervella et al. 2022",origin:"реконструкция",aliases:["Canopus","HIP 30438","HD 45348","HR 2326","Alp Car","α Car","HYG 30365"],desc:"Яркий сверхгигант в созвездии Киля. Параметры приблизительны.",facts:{Обозначения:"Canopus · HIP 30438 · HD 45348 · HR 2326 · Alp Car","ICRS J2000":"95.98796°, -52.69566°","Собственное движение":"19.93, 23.24 mas/год","Лучевая скорость":"21.0 км/с","Параллакс HIP2":"10.55 ± 0.56 mas",Фотометрия:"V, HYG",Светимость:"оценка по R и T"},temp:7220,luminosity:13046.35587250909,spectral:"F0 Ib",subtype:"bluesuper",mag:-.62,velocity:[-12094552e-12,-22627168e-12,96356448e-14],epoch:2e3},{id:"sirius",name:"Сириус A",kind:"star",pos:[-1.7692179654323832,-1.9126085267861783,-.4075448736717267],radius:1.1927080799999998e6,mass:410221361e22,source:"HYG 4.1 · HIP2 I/311 · Bond et al. 2017",origin:"реконструкция",aliases:["Sirius","HIP 32349","HD 48915","HR 2491","Gl 244A","9Alp CMa","Сириус","Sirius A","α CMa","HYG 32263"],desc:"Ярчайшая звезда ночного неба. Движение Сириуса на фоне звёзд позволило предсказать существование компонента B.",facts:{Обозначения:"Sirius · HIP 32349 · HD 48915 · HR 2491 · Gl 244A · 9Alp CMa","ICRS J2000":"101.28716°, -16.71612°","Собственное движение":"-546.01, -1223.07 mas/год","Лучевая скорость":"-9.4 км/с","Параллакс HIP2":"379.21 ± 1.58 mas",Фотометрия:"V, HYG",Масса:"2,063 ± 0,023 M☉",Радиус:"1,7144 ± 0,0090 R☉",Температура:"9845 ± 64 K"},temp:9845,luminosity:24.74,spectral:"A1 V",subtype:"white",mag:-1.44,velocity:[15930731e-12,95716218e-14,-11443811e-12],epoch:2e3},{id:"procyon",name:"Процион",kind:"star",pos:[-2.848423249974879,-1.8998226693221105,.7916820410571147],radius:1.4261849999999998e6,mass:29429356e23,source:"HYG 4.1 · HIP2 I/311 · Bond et al. 2015",origin:"реконструкция",aliases:["Procyon","HIP 37279","HD 61421","HR 2943","Gl 280A","10Alp CMi","α CMi","HYG 37173"],desc:"Яркий компонент двойной системы с белым карликом.",facts:{Обозначения:"Procyon · HIP 37279 · HD 61421 · HR 2943 · Gl 280A · 10Alp CMi","ICRS J2000":"114.82550°, +5.22499°","Собственное движение":"-714.59, -1036.8 mas/год","Лучевая скорость":"-4.0 км/с","Параллакс HIP2":"284.56 ± 1.26 mas",Фотометрия:"V, HYG",Светимость:"оценка по R и T"},temp:6550,luminosity:6.96895455381058,spectral:"F5 IV–V",subtype:"sun",mag:.4,velocity:[55177427e-13,-87257488e-13,-19245819e-12],epoch:2e3},{id:"wolf",name:"Гамма Парусов",kind:"star",pos:[-42.46392605009889,-336.2569310778309,-45.739384413550894],radius:2365380,mass:16504301000000002e15,source:"HYG 4.1 · HIP2 I/311 · WR 11 · North et al. 2007",origin:"реконструкция",aliases:["HIP 39953","HD 68273","HR 3207","Gam2Vel","γ² Vel","Gamma Velorum","WR 11","Вольф Райе","HYG 39840"],desc:"Реконструкция углеродной звезды Вольфа — Райе в двойной системе. Ветры двух звёзд взаимодействуют. Радиус относится к модели атмосферы.",facts:{Обозначения:"HIP 39953 · HD 68273 · HR 3207 · Gam2Vel","ICRS J2000":"122.38313°, -47.33659°","Собственное движение":"-6.07, 10.43 mas/год","Лучевая скорость":"35.0 км/с","Параллакс HIP2":"2.92 ± 0.3 mas",Фотометрия:"V, HYG",Светимость:"оценка по R и T"},temp:57e3,luminosity:109939.0467717023,spectral:"WC8 + O",subtype:"wr",mag:1.75,velocity:[-24295541e-12,-32780013e-12,-4103114e-12],epoch:2e3},{id:"spica",name:"Спика",kind:"star",pos:[34.84465777144445,-33.51731236268111,59.37511681481881],radius:5148180,mass:2187317e25,source:"HYG 4.1 · HIP2 I/311 · Tkachenko et al. 2016",origin:"реконструкция",aliases:["Spica","HIP 65474","HD 116658","HR 5056","67Alp Vir","α Vir","HYG 65269"],desc:"Тесная двойная звезда. Параметры относятся к более массивному компоненту. Указана суммарная видимая величина.",facts:{Обозначения:"Spica · HIP 65474 · HD 116658 · HR 5056 · 67Alp Vir","ICRS J2000":"201.29825°, -11.16132°","Собственное движение":"-42.35, -30.67 mas/год","Лучевая скорость":"1.0 км/с","Параллакс HIP2":"13.06 ± 0.7 mas",Фотометрия:"V, HYG",Светимость:"оценка по R и T"},temp:25300,luminosity:20213.44022292542,spectral:"B1 V",subtype:"blue",mag:.98,velocity:[-74223426e-13,-1747016e-11,-41871877e-13],epoch:2e3},{id:"arcturus",name:"Арктур",kind:"star",pos:[3.876224744060163,1.0422618235377001,10.517598503210301],radius:17670780,mass:21475476e23,source:"HYG 4.1 · HIP2 I/311 · Ramírez & Allende Prieto 2011",origin:"реконструкция",aliases:["Arcturus","HIP 69673","HD 124897","HR 5340","Gl 541","16Alp Boo","α Boo","HYG 69451"],desc:"Оранжевый гигант с низким содержанием тяжёлых элементов и большим собственным движением.",facts:{Обозначения:"Arcturus · HIP 69673 · HD 124897 · HR 5340 · Gl 541 · 16Alp Boo","ICRS J2000":"213.91530°, +19.18241°","Собственное движение":"-1093.39, -2000.06 mas/год","Лучевая скорость":"-5.0 км/с","Параллакс HIP2":"88.83 ± 0.54 mas",Фотометрия:"V, HYG",Температура:"4286 ± 30 K",Светимость:"оценка по R и T"},temp:4286,luminosity:196.14209530495663,spectral:"K2 III",subtype:"giant",mag:-.05,velocity:[25807784e-12,-.0001217719,-29174413e-13],epoch:2e3,metal:-.52,age:7.1},{id:"proxima",name:"Проксима Центавра",kind:"star",pos:[.9023888853612317,-.9364160445036633,-.04375736820956296],radius:107276.94,mass:242792187e21,source:"HYG 4.1 · HIP2 I/311 · Kervella et al. 2017 · NASA PSCompPars",origin:"реконструкция",aliases:["Proxima Centauri","HIP 70890","Gl 551","Проксима","α Cen C","Proxima Cen","Альфа Центавра C","Gaia DR2 5853498713160606720","Gaia EDR3 5853498713190525696","Gaia DR3 5853498713190525696","HYG 70666"],desc:"Вспыхивающий красный карлик и дальний компонент системы Альфа Центавра. Орбитальный период вокруг пары AB оценивают примерно в 550 тысяч лет.",facts:{Обозначения:"Proxima Centauri · HIP 70890 · Gl 551","ICRS J2000":"217.42895°, -62.67949°","Собственное движение":"-3775.75, 765.54 mas/год","Лучевая скорость":"-16.0 км/с","Параллакс HIP2":"771.64 ± 2.6 mas",Фотометрия:"V, HYG","Ошибки M и R":"±0,0022 M☉, ±0,0045 R☉",Расстояние:"1,30119 пк · архив экзопланет",Светимость:"оценка по R и T"},temp:3042,luminosity:.0018344264199833947,spectral:"M5.5 Ve",subtype:"red",mag:11.01,velocity:[-25682288e-12,-26585177e-13,13848017e-12],epoch:2e3},{id:"alpha-b",name:"Альфа Центавра B",kind:"star",pos:[.9536518369627696,-.9296529815477611,-.015846695456586127],radius:597675.87,mass:1807916924e21,source:"HYG 4.1 · HIP2 I/311 · Akeson et al. 2021 · ORB6",origin:"реконструкция",aliases:["Toliman","HIP 71681","HD 128621","HR 5460","Gl 559B","Alp2Cen","α Cen B","Alpha Centauri B","Толиман","HYG 71453"],desc:"Оранжевый карлик. Относительная орбита измерена в том числе по радиоастрометрии ALMA.",facts:{Обозначения:"Toliman · HIP 71681 · HD 128621 · HR 5460 · Gl 559B · Alp2Cen","ICRS J2000":"219.89610°, -60.83753°","Собственное движение":"-3614.39, 802.98 mas/год","Лучевая скорость":"-26.2 км/с","Параллакс HIP2":"796.92 ± 25.9 mas",Фотометрия:"V, HYG","Ошибки M и R":"±0,0025 M☉, ±0,0036 R☉","Орбитальный параллакс":"750,81 ± 0,38 mas",Светимость:"оценка по R и T","Узел Ω":"205.073°","Аргумент ω":"231.519°","Перицентр T₀":"2435314.751 JD"},temp:5230,luminosity:.49749521027616944,spectral:"K1 V",subtype:"orange",mag:1.35,velocity:[-32498948e-12,48037797e-13,14502029e-12],epoch:2e3,parent:"alpha",a:3485469823915377e-6,period:29133.0705,inclination:79.243,ecc:.51947},{id:"alpha",name:"Альфа Центавра A",kind:"star",pos:[.9537185633258066,-.9295853415948031,-.015798881600698207],radius:847014.75,mass:2145161436e21,source:"HYG 4.1 · HIP2 I/311 · Akeson et al. 2021",origin:"реконструкция",aliases:["Rigil Kentaurus","HIP 71683","HD 128620","HR 5459","Gl 559A","Alp1Cen","Альфа Центавра","α Cen A","Alpha Centauri A","Ригель Кентаврус","HYG 71456"],desc:"Ближайшая к Солнцу система из трёх звёзд. Компоненты A и B обращаются вокруг общего центра масс.",facts:{Обозначения:"Rigil Kentaurus · HIP 71683 · HD 128620 · HR 5459 · Gl 559A · Alp1Cen","ICRS J2000":"219.90206°, -60.83399°","Собственное движение":"-3679.25, 473.67 mas/год","Лучевая скорость":"-26.2 км/с","Параллакс HIP2":"754.81 ± 4.11 mas",Фотометрия:"V, HYG","Ошибки M и R":"±0,0029 M☉, ±0,0055 R☉","Орбитальный параллакс":"750,81 ± 0,38 mas",Светимость:"оценка по R и T"},temp:5790,luminosity:1.5008832297308095,spectral:"G2 V",subtype:"sun",mag:-.01,velocity:[-33381772e-12,3926952e-12,12727861e-12],epoch:2e3},{id:"vega",name:"Вега",kind:"star",pos:[2.780485816628991,6.6955597474967945,2.5299826049255127],radius:1.7740349999999998e6,mass:42752105e23,source:"HYG 4.1 · HIP2 I/311 · Monnier et al. 2012",origin:"реконструкция",aliases:["Vega","HIP 91262","HD 172167","HR 7001","Gl 721","3Alp Lyr","α Lyr","Альфа Лиры","HYG 90979"],desc:"Быстровращающаяся звезда, ориентированная к нам почти полюсом. Радиус и температура усреднены для приближения сферой.",facts:{Обозначения:"Vega · HIP 91262 · HD 172167 · HR 7001 · Gl 721 · 3Alp Lyr","ICRS J2000":"279.23473°, +38.78369°","Собственное движение":"200.94, 286.23 mas/год","Лучевая скорость":"-12.1 км/с","Параллакс HIP2":"130.23 ± 0.36 mas",Фотометрия:"V, HYG",Масса:"2,15 M☉ (+0,10 / −0,15)",Возраст:"700 млн лет (+150 / −75)","Период вращения":"около 0,71 сут",Светимость:"оценка по R и T"},temp:9550,luminosity:48.729118765356034,spectral:"A0 V",subtype:"white",mag:.03,velocity:[-15648902e-12,-49313258e-13,-73095257e-13],epoch:2e3,rotation:17.04,age:.7},{id:"altair",name:"Альтаир",kind:"star",pos:[3.4076796603710164,3.7507891210022613,-.7943994914806762],radius:1252260,mass:3579246e24,source:"HYG 4.1 · HIP2 I/311 · Monnier et al. 2007",origin:"реконструкция",aliases:["Altair","HIP 97649","HD 187642","HR 7557","Gl 768","53Alp Aql","α Aql","HYG 97338"],desc:"Быстрое вращение делает эту звезду заметно сплюснутой. Для расчёта принят средний радиус.",facts:{Обозначения:"Altair · HIP 97649 · HD 187642 · HR 7557 · Gl 768 · 53Alp Aql","ICRS J2000":"297.69583°, +8.86832°","Собственное движение":"536.23, 385.29 mas/год","Лучевая скорость":"-26.1 км/с","Параллакс HIP2":"194.95 ± 0.57 mas",Фотометрия:"V, HYG",Светимость:"оценка по R и T"},temp:7750,luminosity:10.530440305074688,spectral:"A7 V",subtype:"white",mag:.76,velocity:[-29479428e-12,-10290459e-12,-26852137e-13],epoch:2e3},{id:"sirius-b",name:"Сириус B",kind:"star",pos:[-1.7692342670421473,-1.912607412129821,-.40747933124258456],radius:5633.7786,mass:202426246e22,source:"HYG 4.1 · Bond et al. 2017",origin:"реконструкция",aliases:["Gl 244B","Сириус Б","Sirius B","Щенок","WD 0642-166","HYG 118441"],desc:"Белый карлик с водородной атмосферой. При массе порядка солнечной его размер сравним с земным.",facts:{Обозначения:"Gl 244B","ICRS J2000":"101.28838°, -16.71524°","Собственное движение":"-543.2, -1203.05 mas/год",Фотометрия:"V, HYG",Масса:"1,018 ± 0,011 M☉",Радиус:"0,008098 ± 0,000046 R☉","Время охлаждения":"около 126 млн лет","Узел Ω":"45.4°","Аргумент ω":"149.161°","Перицентр T₀":"2449562.240 JD"},temp:25369,luminosity:.02448,spectral:"DA2",subtype:"wd",mag:8.44,velocity:[93079773e-13,-58858256e-13,-12787688e-12],epoch:2e3,parent:"sirius",a:29570877166295366e-7,period:18309.3981,inclination:136.336,ecc:.59142,age:.228},{id:"kepler22",name:"Kepler-22",kind:"star",pos:[35.443894298971784,183.91084508810943,52.9720641461208],radius:604563.3,mass:170411879e22,mag:11.751,temp:5596,luminosity:.6452975258917332,age:7,metal:-.255,spectral:"G5 V",aliases:["TIC 158984573","Gaia DR2 2127941757262806656","Gaia DR3 2127941757262806656","Gaia DR4 2127941757262806656"],source:"NASA Exoplanet Archive · PSCompPars",origin:"наблюдения",velocity:[7003686312627517e-20,-20248689187101546e-21,8176514065638633e-21],epoch:2e3,facts:{"Число звёзд":"1",Параллакс:"5.10883 ±0.0242 mas",Расстояние:"194.642 +0.927 / -0.918 пк","Ошибка T":"±61","Масса, M☉":"0.857 +0.051 / -0.043","Радиус, R☉":"0.869 ±0.011","Собственное движение":"-39.7173, -66.6869 mas/год","Лучевая скорость":"-4.06127 ±0.56 км/с","Радиус звезды":"Bonomo et al. 2023","Масса звезды":"Bonomo et al. 2023"},desc:"Составная запись архива. Параметры могут относиться к разным исследованиям."},{id:"kepler22-b",name:"Kepler-22 b",parent:"kepler22",aliases:["NASA 3.35"],kind:"planet",subtype:"ice",pos:[35.443894298971784,183.91084508810943,52.9720641461208],radius:13379.1,temp:279,period:289.863876,a:1214734710084e-4,inclination:89.764,source:"NASA Exoplanet Archive · PSCompPars",origin:"реконструкция",facts:{Звезда:"Kepler-22","Год открытия":"2011",Публикация:"Borucki et al. 2012",Радиус:"Bonomo et al. 2023","Ошибка радиуса, R⊕":"±0.12","Ошибка периода, сут":"±1.3e-05","Ошибка полуоси, а.е.":"+0.011 / -0.013",Температура:"равновесная · Bonomo et al. 2023",Эксцентриситет:"не задан, в модели круговая орбита"},desc:"Экзопланета. Облик условный. Орбита показана с модельной ориентацией при неполных элементах."},{id:"proxima-d",name:"Проксима Центавра d",parent:"proxima",aliases:["NASA 3.18699","Proxima Cen d","Proxima Centauri d"],kind:"planet",subtype:"rocky",pos:[.9023888853612317,-.9364160445036633,-.04375736820956296],radius:4408.732,mass:15527720000000002e8,temp:282,period:5.12338,a:4309914654866999e-9,ecc:0,source:"NASA Exoplanet Archive · PSCompPars",origin:"реконструкция",facts:{Звезда:"Proxima Cen","Год открытия":"2025",Публикация:"Suárez Mascareño et al. 2025",Масса:"m sin i, нижняя граница","Ошибка массы, M⊕":"±0.038",Радиус:"расчёт архива","Ошибка периода, сут":"±0.00035","Ошибка полуоси, а.е.":"±0.00017",Температура:"равновесная · Suárez Mascareño et al. 2025","Аргумент ω":"4°","Перицентр T₀":"2460557.55 JD","Система времени":"JD"},desc:"Экзопланета. Облик условный. Орбита показана с модельной ориентацией при неполных элементах."},{id:"proxima-b",name:"Проксима Центавра b",parent:"proxima",aliases:["NASA 3.11922","Proxima Cen b","Proxima Centauri b"],kind:"planet",subtype:"rocky",pos:[.9023888853612317,-.9364160445036633,-.04375736820956296],radius:6498.42,mass:6300671e18,temp:218,period:11.18465,a:7252504771536e-6,ecc:0,source:"NASA Exoplanet Archive · PSCompPars",origin:"реконструкция",facts:{Звезда:"Proxima Cen","Год открытия":"2016",Публикация:"Anglada-Escudé et al. 2016",Масса:"m sin i, нижняя граница","Ошибка массы, M⊕":"±0.055",Радиус:"расчёт архива","Ошибка периода, сут":"±0.00053","Ошибка полуоси, а.е.":"±0.00029",Температура:"равновесная · Suárez Mascareño et al. 2025","Аргумент ω":"3.3°","Перицентр T₀":"2460548.59 JD","Система времени":"JD"},desc:"Экзопланета. Облик условный. Орбита показана с модельной ориентацией при неполных элементах."},{id:"trappist",name:"TRAPPIST-1",kind:"star",pos:[2.3691053206866126,6.409741454955369,-10.382903750352511],radius:82927.44,mass:178564606e21,mag:17.02,temp:2566,luminosity:.0005530061994883787,age:7.6,metal:.052,spectral:"M8.0 V",rotation:33.599999999999994,aliases:["TIC 278892590","Gaia DR2 2635476908753563008","Gaia DR3 2635476908753563008","Gaia DR4 2635476908753563008"],source:"NASA Exoplanet Archive · PSCompPars",origin:"наблюдения",velocity:[-32925010043512375e-21,-40874647037914345e-21,-3274601635807231e-20],epoch:2e3,facts:{"Число звёзд":"1",Параллакс:"80.4512 ±0.121 mas",Расстояние:"12.4299 ±0.0187 пк","Ошибка T":"±26","Масса, M☉":"0.0898 ±0.0023","Радиус, R☉":"0.1192 ±0.0013","Собственное движение":"901, -492 mas/год","Радиус звезды":"Agol et al. 2021","Масса звезды":"Agol et al. 2021"},desc:"Составная запись архива. Параметры могут относиться к разным исследованиям."},{id:"trappist-b",name:"TRAPPIST-1 b",parent:"trappist",aliases:["NASA 3.11876"],kind:"planet",subtype:"rocky",pos:[2.3691053206866126,6.409741454955369,-10.382903750352511],radius:7110.036000000001,mass:82058028e17,temp:397.6,period:1.510826,a:1.7263594278779998e6,ecc:.00622,inclination:89.728,source:"NASA Exoplanet Archive · PSCompPars",origin:"реконструкция",facts:{Звезда:"TRAPPIST-1","Год открытия":"2016",Публикация:"Gillon et al. 2016",Масса:"масса","Ошибка массы, M⊕":"±0.069",Радиус:"Agol et al. 2021","Ошибка радиуса, R⊕":"+0.014 / -0.012","Ошибка периода, сут":"±6e-06","Ошибка полуоси, а.е.":"±0.0001",Температура:"равновесная · Ducrot et al. 2020","Аргумент ω":"336.86°"},desc:"Экзопланета. Облик условный. Орбита показана с модельной ориентацией при неполных элементах."},{id:"trappist-c",name:"TRAPPIST-1 c",parent:"trappist",aliases:["NASA 3.11877"],kind:"planet",subtype:"rocky",pos:[2.3691053206866126,6.409741454955369,-10.382903750352511],radius:6988.987,mass:78116376e17,temp:339.7,period:2.421937,a:236364635706e-5,ecc:.00654,inclination:89.778,source:"NASA Exoplanet Archive · PSCompPars",origin:"реконструкция",facts:{Звезда:"TRAPPIST-1","Год открытия":"2016",Публикация:"Gillon et al. 2016",Масса:"масса","Ошибка массы, M⊕":"±0.056",Радиус:"Agol et al. 2021","Ошибка радиуса, R⊕":"+0.014 / -0.012","Ошибка периода, сут":"±1.8e-05","Ошибка полуоси, а.е.":"±0.00013",Температура:"равновесная · Ducrot et al. 2020","Аргумент ω":"282.45°"},desc:"Экзопланета. Облик условный. Орбита показана с модельной ориентацией при неполных элементах."},{id:"trappist-d",name:"TRAPPIST-1 d",parent:"trappist",aliases:["NASA 3.11878"],kind:"planet",subtype:"rocky",pos:[2.3691053206866126,6.409741454955369,-10.382903750352511],radius:5020.348,mass:23172136000000002e8,temp:286.2,period:4.049219,a:3331544580489e-6,ecc:.00837,inclination:89.896,source:"NASA Exoplanet Archive · PSCompPars",origin:"реконструкция",facts:{Звезда:"TRAPPIST-1","Год открытия":"2016",Публикация:"Gillon et al. 2016",Масса:"масса","Ошибка массы, M⊕":"±0.012",Радиус:"Agol et al. 2021","Ошибка радиуса, R⊕":"+0.011 / -0.01","Ошибка периода, сут":"±2.6e-05","Ошибка полуоси, а.е.":"±0.00019",Температура:"равновесная · Ducrot et al. 2020","Аргумент ω":"-8.73°"},desc:"Экзопланета. Облик условный. Орбита показана с модельной ориентацией при неполных элементах."},{id:"trappist-e",name:"TRAPPIST-1 e",parent:"trappist",aliases:["NASA 3.11990"],kind:"planet",subtype:"rocky",pos:[2.3691053206866126,6.409741454955369,-10.382903750352511],radius:5861.320000000001,mass:41327624e17,temp:249.7,period:6.101013,a:4375737717975e-6,ecc:.0051,inclination:89.793,source:"NASA Exoplanet Archive · PSCompPars",origin:"реконструкция",facts:{Звезда:"TRAPPIST-1","Год открытия":"2017",Публикация:"Gillon et al. 2017",Масса:"масса","Ошибка массы, M⊕":"±0.022",Радиус:"Agol et al. 2021","Ошибка радиуса, R⊕":"+0.013 / -0.012","Ошибка периода, сут":"±3.5e-05","Ошибка полуоси, а.е.":"±0.0025",Температура:"равновесная · Ducrot et al. 2020","Аргумент ω":"108.37°"},desc:"Экзопланета. Облик условный. Орбита показана с модельной ориентацией при неполных элементах."},{id:"trappist-f",name:"TRAPPIST-1 f",parent:"trappist",aliases:["NASA 3.11991"],kind:"planet",subtype:"rocky",pos:[2.3691053206866126,6.409741454955369,-10.382903750352511],radius:6657.695,mass:6205115799999999e9,temp:217.7,period:9.20754,a:5758022043243e-6,ecc:.01007,inclination:89.74,source:"NASA Exoplanet Archive · PSCompPars",origin:"реконструкция",facts:{Звезда:"TRAPPIST-1","Год открытия":"2017",Публикация:"Gillon et al. 2017",Масса:"масса","Ошибка массы, M⊕":"±0.031",Радиус:"Agol et al. 2021","Ошибка радиуса, R⊕":"+0.013 / -0.012","Ошибка периода, сут":"±3.2e-05","Ошибка полуоси, а.е.":"±0.00033",Температура:"равновесная · Ducrot et al. 2020","Аргумент ω":"368.81°"},desc:"Экзопланета. Облик условный. Орбита показана с модельной ориентацией при неполных элементах."},{id:"trappist-g",name:"TRAPPIST-1 g",parent:"trappist",aliases:["NASA 3.11992"],kind:"planet",subtype:"rocky",pos:[2.3691053206866126,6.409741454955369,-10.382903750352511],radius:7192.859,mass:78892762e17,temp:197.3,period:12.352446,a:7005668284880999e-9,ecc:.00208,inclination:89.742,source:"NASA Exoplanet Archive · PSCompPars",origin:"реконструкция",facts:{Звезда:"TRAPPIST-1","Год открытия":"2017",Публикация:"Gillon et al. 2017",Масса:"масса","Ошибка массы, M⊕":"±0.038",Радиус:"Agol et al. 2021","Ошибка радиуса, R⊕":"+0.015 / -0.013","Ошибка периода, сут":"±5.4e-05","Ошибка полуоси, а.е.":"±0.0004",Температура:"равновесная · Ducrot et al. 2020","Аргумент ω":"191.34°"},desc:"Экзопланета. Облик условный. Орбита показана с модельной ориентацией при неполных элементах."},{id:"trappist-h",name:"TRAPPIST-1 h",parent:"trappist",aliases:["NASA 3.11993"],kind:"planet",subtype:"rocky",pos:[2.3691053206866126,6.409741454955369,-10.382903750352511],radius:4810.1050000000005,mass:19469372000000002e8,temp:171.7,period:18.772866,a:9258612217623e-6,ecc:.00567,inclination:89.805,source:"NASA Exoplanet Archive · PSCompPars",origin:"реконструкция",facts:{Звезда:"TRAPPIST-1","Год открытия":"2017",Публикация:"Gillon et al. 2017",Масса:"масса","Ошибка массы, M⊕":"±0.02",Радиус:"Agol et al. 2021","Ошибка радиуса, R⊕":"±0.014","Ошибка периода, сут":"±0.000214","Ошибка полуоси, а.е.":"±0.00053",Температура:"равновесная · Ducrot et al. 2020","Аргумент ω":"338.92°"},desc:"Экзопланета. Облик условный. Орбита показана с модельной ориентацией при неполных элементах."},{id:"orion",name:"Туманность Ориона",kind:"nebula",subtype:"orion",pos:[-341.5320042983177,-189.39800913363945,-137.4055463807328],radius:16723005145009162e-2,source:"OpenNGC · Menten et al. 2007",desc:"Звёзды Трапеции освещают полость на краю молекулярного облака. Реконструкция включает ионизованный газ и пылевые полосы.",origin:"реконструкция",aliases:["M42","NGC 1976","Orion Nebula","Большая туманность Ориона"],facts:{ICRS:"05:35:16.48 · -05:23:22.8",Расстояние:"414 ± 7 пк","Диаметр области":"≈ 35.4 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 90′"},mag:4},{id:"horse",name:"Конская Голова",kind:"nebula",subtype:"horse",pos:[-340.0770761422861,-173.00261819768502,-115.26116948031614],radius:14310484146001822e-3,source:"NASA Webb · B33",desc:"Холодное тёмное облако на фоне свечения IC 434. По краям вещество ионизируется излучением соседних звёзд.",origin:"реконструкция",aliases:["B33","Barnard 33","Horsehead Nebula","Туманность Конская Голова"],facts:{ICRS:"05:40:52.62 · -02:28:47.49",Расстояние:"≈ 398.58 пк","Диаметр области":"≈ 3.03 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 8′"}},{id:"eagle",name:"Туманность Орёл",kind:"nebula",subtype:"eagle",pos:[1912.8966475643458,583.1476630523924,27.662588700621242],radius:33112556655732644e-2,source:"OpenNGC · NASA Hubble / Webb",desc:"Туманность и молодое скопление. Ионизующее излучение постепенно разрушает плотные столбы молекулярного газа.",origin:"реконструкция",aliases:["M16","NGC 6611","Eagle Nebula","IC 4703","Орёл"],facts:{ICRS:"18:18:48.17 · -13:48:26",Расстояние:"≈ 2000 пк","Диаметр области":"≈ 70 св. лет","Глубина и форма":"модель по проекции"},mag:6},{id:"pillars",name:"Столпы Творения",kind:"nebula",subtype:"pillars",pos:[1912.8967241196272,583.1474184545187,27.66245112475449],radius:2128664356439956e-2,source:"NASA Hubble / Webb · M16",desc:"Плотные колонны газа и пыли внутри M16. Высота наиболее крупной структуры порядка четырёх-пяти световых лет.",origin:"реконструкция",aliases:["Pillars of Creation","M16 Столпы"],facts:{ICRS:"18:18:48.17 · -13:48:26.03",Расстояние:"≈ 2000 пк","Диаметр области":"≈ 4.5 св. лет","Глубина и форма":"модель по проекции"}},{id:"carina",name:"Туманность Киля",kind:"nebula",subtype:"carina",pos:[698.8662756991913,-2191.025046349066,-31.5463937941472],radius:0x466adb4f62040,source:"OpenNGC · NASA Webb",desc:"Обширная область звездообразования с горячими массивными звёздами. Ветры формируют полости в газе.",origin:"реконструкция",aliases:["NGC 3372","Carina Nebula","Киль"],facts:{ICRS:"10:45:08.53 · -59:52:00.1",Расстояние:"≈ 2300 пк","Диаметр области":"≈ 262 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 120′"}},{id:"crab",name:"Крабовидная туманность",kind:"nebula",subtype:"crab",pos:[-1983.525088064695,-158.1112077934178,-201.56654233292576],radius:7180701034143434e-2,source:"OpenNGC · NASA Hubble",desc:"Остаток сверхновой 1054 года. Внутреннюю область питает релятивистский ветер центрального пульсара.",origin:"реконструкция",aliases:["M1","NGC 1952","Crab Nebula","Краб"],facts:{ICRS:"05:34:31.97 · 22:00:52.1",Расстояние:"≈ 2000 пк","Диаметр области":"≈ 15.2 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 8′"},mag:8.4},{id:"ring",name:"Туманность Кольцо",kind:"nebula",subtype:"ring",pos:[268.5755214953498,530.9851418594332,148.12031292700368],radius:3495059013523594e-3,source:"OpenNGC · NASA Hubble",desc:"Планетарная туманность в Лире. Наблюдаемое кольцо возникает при проекции объёмной оболочки.",origin:"реконструкция",aliases:["M57","NGC 6720","Ring Nebula","Кольцо"],facts:{ICRS:"18:53:35.01 · 33:01:42.9",Расстояние:"≈ 613.2 пк","Диаметр области":"≈ 0.739 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 1.27′"},mag:8.8},{id:"helix",name:"Туманность Улитка",kind:"nebula",subtype:"helix",pos:[95.99186213360231,70.1552960287339,-183.9151892673474],radius:16050101491592426e-3,source:"OpenNGC · Harris et al. 2007",desc:"Близкая планетарная туманность с плотными кометарными узлами в выброшенной оболочке.",origin:"реконструкция",aliases:["NGC 7293","Helix Nebula","Улитка"],facts:{ICRS:"22:29:38.57 · -20:50:14.4",Расстояние:"≈ 219 пк","Диаметр области":"≈ 3.39 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 16.33′"},mag:7.3},{id:"lagoon",name:"Туманность Лагуна",kind:"nebula",subtype:"hii",pos:[1585.34219603575,165.81885930949343,-32.76584101179748],radius:3219903456720591e-1,source:"OpenNGC · NASA Hubble",desc:"Ионизованная область в Стрельце с тёмными полосами пыли.",origin:"реконструкция",aliases:["M8","NGC 6523","Lagoon Nebula"],facts:{ICRS:"18:03:41.27 · -24:22:48.6",Расстояние:"≈ 1594.3 пк","Диаметр области":"≈ 68.1 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 45′"},mag:5.8},{id:"trifid",name:"Тройная туманность",kind:"nebula",subtype:"hii",pos:[1521.2791608891127,189.10522493357954,-7.700361659123411],radius:19264211077196303e-2,source:"OpenNGC · NASA Hubble",desc:"В проекции тёмные пылевые полосы разделяют туманность на три части.",origin:"реконструкция",aliases:["M20","NGC 6514","Trifid Nebula"],facts:{ICRS:"18:02:42.11 · -22:58:18.8",Расстояние:"≈ 1533 пк","Диаметр области":"≈ 40.7 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 28′"}},{id:"dumbbell",name:"Туманность Гантель",kind:"nebula",subtype:"helix",pos:[178.91919228515343,320.61136598405085,-23.719860335935632],radius:11063103560568111e-3,source:"OpenNGC · NASA Hubble",desc:"Планетарная туманность в созвездии Лисички.",origin:"реконструкция",aliases:["M27","NGC 6853","Dumbbell Nebula"],facts:{ICRS:"19:59:36.38 · 22:43:15.7",Расстояние:"≈ 367.92 пк","Диаметр области":"≈ 2.34 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 6.7′"},mag:7.4},{id:"pleiades",name:"Плеяды",kind:"cluster",subtype:"open",pos:[-121.68074407344538,29.0543041984359,-54.450602810817685],radius:6736131309425061e-2,source:"NASA Hubble · M45",desc:"Молодое рассеянное скопление в Тельце. Свет горячих звёзд рассеивается на окружающей пыли.",origin:"реконструкция",aliases:["M45","Pleiades","Семь сестёр"],facts:{ICRS:"03:47:00 · 24:07:00",Расстояние:"≈ 136.44 пк","Диаметр области":"≈ 14.2 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 110′"},mag:1.6},{id:"hyades",name:"Гиады",kind:"cluster",subtype:"open",pos:[-43.014735202851185,-.06016705715617096,-17.662925447213667],radius:6892031110653517e-2,source:"Gaia GCNS · Röser et al. 2019",desc:"Ближайшее крупное рассеянное скопление. Приливные хвосты уходят далеко за пределы показанного ядра.",origin:"реконструкция",aliases:["Mel 25","Hyades"],facts:{ICRS:"04:27:00 · 15:52:00",Расстояние:"≈ 46.5 пк","Диаметр области":"≈ 14.6 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 330′"}},{id:"omega",name:"Омега Центавра",kind:"cluster",subtype:"globular",pos:[3168.0798332969416,-3898.545852946022,1343.3578831921875],radius:6301094704183979e-1,source:"OpenNGC · Harris 2010",desc:"Массивное шаровое скопление с несколькими звёздными популяциями.",origin:"реконструкция",aliases:["NGC 5139","ω Cen","Omega Centauri"],facts:{ICRS:"13:26:45.89 · -47:28:36.7",Расстояние:"≈ 5200 пк","Диаметр области":"≈ 133 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 27′"},mag:3.68,metal:-1.53},{id:"m13",name:"Скопление Геркулеса",kind:"cluster",subtype:"globular",pos:[2762.7318196103815,4599.676280460716,4649.762467898697],radius:5257627258950524e-1,source:"OpenNGC · Harris 2010",desc:"Старое шаровое скопление с высокой центральной плотностью звёзд.",origin:"реконструкция",aliases:["M13","NGC 6205","Hercules Cluster","Большое скопление в Геркулесе"],facts:{ICRS:"16:41:41.63 · 36:27:40.7",Расстояние:"≈ 7100 пк","Диаметр области":"≈ 111 св. лет","Глубина и форма":"модель по проекции","Видимый размер":"≈ 16.5′"},mag:5.78,metal:-1.53},{id:"lmc",name:"Большое Магелланово Облако",kind:"satellite",subtype:"lmc",pos:[7778.904658862704,-42113.75004277885,-27693.333126271908],radius:0x25af0685b7d67e0,source:"McConnachie 2012",desc:"Спутник Млечного Пути. Показаны условные границы звёздной компоненты и модель её структуры.",origin:"реконструкция",aliases:["LMC","БМО","Large Magellanic Cloud"],facts:{ICRS:"05:23:34.5 · -69:45:22",Расстояние:"≈ 51000 пк","Лучевая скорость":"262.2 км/с","Радиус области":"приближённый масштаб"}},{id:"smc",name:"Малое Магелланово Облако",kind:"satellite",subtype:"smc",pos:[24810.835078414344,-38503.37494536273,-44698.015398097246],radius:92570327444741010,source:"McConnachie 2012",desc:"Спутник Млечного Пути. Показаны условные границы звёздной компоненты и модель её структуры.",origin:"реконструкция",aliases:["SMC","ММО","Small Magellanic Cloud"],facts:{ICRS:"00:52:44.8 · -72:49:43",Расстояние:"≈ 64000 пк","Лучевая скорость":"145.6 км/с","Радиус области":"приближённый масштаб"}},{id:"sagittarius",name:"Карликовая галактика в Стрельце",kind:"satellite",subtype:"sagittarius",pos:[25090.33067775335,2446.385594106455,-6363.214911185815],radius:79826479033181660,source:"McConnachie 2012",desc:"Спутник Млечного Пути. Показаны условные границы звёздной компоненты и модель её структуры.",origin:"реконструкция",aliases:["Sagittarius dSph","Sgr dSph"],facts:{ICRS:"18:55:19.5 · -30:32:43",Расстояние:"≈ 26000 пк","Лучевая скорость":"140 км/с","Радиус области":"приближённый масштаб"}},{id:"pulsar",name:"Пульсар Краба",kind:"star",subtype:"pulsar",pos:[-1983.5249888370824,-158.10780032571014,-201.5701915835205],radius:12,source:"ATNF · PSR J0534+2200",desc:"Нейтронная звезда в центре M1. Частота вращения замедляется. Период зафиксирован на эпоху каталога.",origin:"реконструкция",aliases:["Crab Pulsar","PSR J0534+2200","PSR B0531+21","Крабовидный пульсар"],facts:{ICRS:"05:34:31.93357 · 22:00:52.1927",Расстояние:"≈ 2000 пк",Частота:"29,946923 Гц · MJD 48442,5",Параллакс:"0,53 ± 0,06 mas",Радиус:"типичный для модели нейтронной звезды"},rotation:9275670083960804e-21},{id:"neutron",name:"RX J1856.5−3754",kind:"star",subtype:"neutron",pos:[117.45484478245835,-2.8735033245922272,-36.4019562080415],radius:12.1,source:"Walter et al. 2010 · RX J1856.5−3754",desc:"Изолированная нейтронная звезда с тепловым рентгеновским излучением. Геометрия и температура зависят от модели атмосферы.",origin:"реконструкция",aliases:["RX J1856","Нейтронная звезда","Великолепная семёрка"],facts:{ICRS:"18:56:35.41 · -37:54:35.8",Расстояние:"≈ 123 пк",Температура:"цветовая, около 700 тыс. K",Радиус:"модельный"},temp:7e5,rotation:.001959722222222222},{id:"luhman",name:"Луман 16 A",kind:"star",subtype:"brown",pos:[.5206907075349976,-1.9180693060391207,.18413941543653672],radius:69911,source:"HST · Bedin et al. 2024 · ORB6",desc:"Компонент ближайшей пары коричневых карликов. Для размера принято приближение радиусом Юпитера.",origin:"реконструкция",aliases:["Luhman 16 A","WISE J104915.57-531906.1 A","Коричневый карлик"],facts:{ICRS:"10:49:18.81 · -53:19:06.3",Расстояние:"≈ 1.996 пк",Масса:"35.4 ± 0,2 M♃",Температура:"модельная оценка",Радиус:"≈ 1 R♃, оценка"},mass:67193801999999995e12,temp:1305,spectral:"L7.5"},{id:"luhman-b",name:"Луман 16 B",kind:"star",subtype:"brown",pos:[.5206907075349976,-1.9180693060391207,.18413941543653672],radius:69911,source:"HST · Bedin et al. 2024 · ORB6",desc:"Компонент ближайшей пары коричневых карликов. Для размера принято приближение радиусом Юпитера.",origin:"реконструкция",aliases:["Luhman 16 B","WISE J104915.57-531906.1 B","Коричневый карлик"],facts:{ICRS:"10:49:18.81 · -53:19:06.3",Расстояние:"≈ 1.996 пк",Масса:"29.4 ± 0,2 M♃",Температура:"модельная оценка",Радиус:"≈ 1 R♃, оценка","Узел Ω":"130.02°","Аргумент ω":"136.67°","Перицентр T₀":"2458141.415 JD"},mass:55805022e21,temp:1320,spectral:"T0.5",parent:"luhman",a:52672572525394076e-8,period:9697.3875,inclination:79.92,ecc:.344},{id:"sgr",name:"Стрелец A*",kind:"hole",pos:[8178,0,-20.8],radius:12698975,mass:8550421e30,source:"GRAVITY 2019, 2021 · EHT 2022",origin:"реконструкция",aliases:["Стрелец А*","Sgr A*","Sagittarius A*","Центр Галактики","Чёрная дыра"],desc:"Сверхмассивная чёрная дыра с малой активностью. Указан шварцшильдовский радиус. Структура потока и положение наблюдателя модельные.",facts:{Масса:"≈ 4,30 млн M☉","Масштаб R₀":"8178 ± 13 (стат.) ± 22 (сист.) пк","Кольцо EHT":"51,8 ± 2,3 мкс дуги","Длина волны":"1,3 мм",Положение:"модельная ось Галактики"}}],da=[["h0",7939,[-770.56812671938,-926.6750956149095,-602.5271970191711],[842.6511193419251,930.3778496004784,759.8904415696521]],["h1",2375,[-655.8893899180432,-944.0045289970435,-666.3036316212986],[2.9815496105405592,-163.1539009410932,-3.2053840823509465]],["h2",2376,[-468.21066314766153,-162.96479653951485,-503.21125649728805],[3.0341264734531834,-81.39546143356046,-3.2691958867446878]],["h3",2375,[-455.8510990997622,-81.37444581621324,-454.4161593173661],[-46.833985633364854,-4.342759736795749,-3.191699087748268]],["h4",2376,[-46.83104185652949,-81.36531924027842,-534.8776223900694],[3.0419589086176875,-4.232402386348965,-3.1842321718269537]],["h5",2375,[-474.9468770900472,-4.230535293581038,-514.7915694982757],[-43.27811670879727,59.48784338235098,-3.191340271909104]],["h6",2376,[-43.26354755551966,-4.211358492848373,-418.15637262730274],[3.0423594673641805,59.51385801211267,-3.1778181908262346]],["h7",2375,[-427.09949290774875,59.521977181461764,-383.6984724350961],[2.9744335189215336,132.8477367930888,-3.2369705104116027]],["h8",2376,[-530.2605759882944,132.93997661129112,-485.3513750736262],[3.0345508938906636,702.1011655645345,-3.222686266868395]],["h9",2375,[3.0460559079048957,-972.3941160126598,-586.8689284813695],[548.7803755508974,-165.4458864819087,-3.2300280265662633]],["h10",2376,[3.2844305414244594,-165.41273443094084,-408.32352804154846],[444.5557849810092,-89.15326403273015,-3.3790779778367948]],["h11",2375,[3.0444315304094287,-89.15225016292347,-413.4378428706256],[61.52206038166142,-15.619773911254754,-3.176954581190211]],["h12",2376,[61.55118712470021,-89.15215251969173,-531.7798952429641],[550.5290799791862,-15.67884361771236,-3.2129044318930493]],["h13",2375,[3.049016409947181,-15.618154306300072,-332.63379015662167],[48.855966703253024,42.923190827902154,-3.3091139962593235]],["h14",2376,[48.86453181920784,-15.619067262962096,-395.7341712411665],[583.3506256635665,42.92256273713739,-3.225750091748599]],["h15",2375,[3.048131956712723,43.00512570240132,-390.38643713948414],[75.70632614754606,556.1723916150979,-3.1857675657678097]],["h16",2376,[75.7362611618826,42.954196572086055,-511.3590860561828],[710.2746745334941,668.7620690822031,-3.178449700902984]],["h17",2375,[-598.2605353875828,-762.6640363125922,-3.131799897248997],[-55.05071827776252,-74.62368926490586,482.43093686803854]],["h18",2376,[-502.83381298253465,-74.6046225587352,-3.091003043193544],[-54.94121406876897,8.066103908101658,460.0339013458827]],["h19",2375,[-54.91889135073546,-624.7566728195017,-3.1362342116359216],[2.6835938413858216,-34.16179212691412,451.2106902416477]],["h20",2376,[-54.8254207251155,-34.12300393637144,-3.172271779489167],[2.6611807071264812,8.070636264604758,371.48973434970054]],["h21",2375,[-623.4542452405024,8.080121891726566,-3.1529541960704592],[-51.5232358749822,77.81916878457257,496.94267366005147]],["h22",2376,[-51.46012680938352,8.083303908566817,-3.1637552239215228],[2.6738174216129806,77.7409556455846,363.302037711991]],["h23",2375,[-534.4924861725942,77.82088154778936,-3.158400764827358],[2.6212008897926187,157.02093939059955,659.0423137588168]],["h24",2376,[-494.3458848050738,157.13079395366182,-3.0320465829103607],[2.6861986302298924,826.76401730153,540.5379523131356]],["h25",2375,[2.7425288528752305,-574.1635177458461,-3.1226399050227673],[77.75736288473409,-63.61668257244889,470.80140222287946]],["h26",2376,[77.78272048344753,-612.9238764668444,-3.0499191885426713],[486.2608878593487,-63.62944305258584,471.2062463711022]],["h27",2375,[2.7077546980465566,-63.56153472192545,-3.1711014724946107],[393.62250649836943,-1.3045160352866993,42.76917700643099]],["h28",2376,[2.754916069256006,-63.59981610824375,42.814948330225036],[376.73427847269994,-1.295339459081422,551.2610143686532]],["h29",2375,[2.6897071857146786,-1.291420300774504,-3.159598586299964],[46.64249051943688,71.86517077167647,412.1403446627115]],["h30",2376,[46.717180658744766,-1.2921338580234296,-3.13981264468506],[452.25102064913085,71.8967708929549,498.2810491980808]],["h31",2375,[2.687681912921854,71.92402496168619,-3.0829499739336956],[415.92467266887667,154.9707331999459,525.3819894778989]],["h32",2376,[2.717214966166984,155.1223656219591,-3.0658833156070044],[480.06546962392855,848.3532663869839,522.611003013071]],["g0",120,[-37.219997209116954,-26.003969038779303,-33.44132444451615],[32.45599728071351,36.228071004607514,43.09523210668594]],["g1",1625,[-49.900788060944336,-44.0218973070616,-44.891681713988675],[-19.078472055967975,-.12791586208704278,-.15862099563103899]],["g2",1626,[-19.03186701519093,-49.12312271117079,-49.66965964874325],[-.06247290488986748,-.15726922081845507,-.15812475608551263]],["g3",1626,[.006326813892229643,-48.99031688695962,-48.8277726547465],[18.51371646374565,-.12943205756373743,-.15686090144263537]],["g4",1626,[18.52841502099449,-44.36868076455779,-45.84768496854125],[49.35954184090422,-.17162658093747926,-.15999658379988013]],["g5",1626,[-49.35620877497786,-.10716823303427384,-44.381795117709245],[-19.54324886612257,44.17282869663421,-.21023391220458032]],["g6",1626,[-19.498991771835986,-.07561548366142289,-49.56353716645061],[.3019966400684754,49.14136060130697,-.16558061719452166]],["g7",1626,[.34466003005039103,-.1259344679806225,-49.58792368390995],[49.724222792949554,17.589050220711446,-.16260703378275784]],["g8",1626,[.3579202763071084,17.612044503728583,-45.57121166188572],[46.22087301840405,49.0841169166961,-.1624917841675621]],["g9",1626,[-49.3783589208271,-49.6091853085398,-.15561457357638186],[.15268870465495415,.3404540563322776,17.68154526252671]],["g10",1626,[-45.589786042573984,-46.32992981473674,17.68194781425653],[.15557155475500437,.32707799723279213,49.67693852492186]],["g11",1626,[-49.29889310718517,.341962020258434,-.14661680075361164],[-17.70288440383531,45.617557161755805,46.04357338026036]],["g12",1626,[-17.70130582982657,.36633000735212556,-.1298005418008789],[.14336975621087492,48.9022636433897,49.5325768479134]],["g13",1626,[.17102431653699968,-49.69652294862064,-.10605107898610365],[49.55898728489027,1.127225649823629,17.45749888069248]],["g14",1626,[.1698656100385024,-45.62855259180019,17.479047391944405],[45.241477826499924,1.1521031982575345,49.57549745710348]],["g15",1626,[.1603739518762016,1.1526149922587443,-.1455424709659198],[49.3668839384425,49.13314814670421,16.623115861717803]],["g16",1626,[.19682769204497125,1.161913825229844,16.647277376254166],[46.4248159400259,45.98563886687088,49.29820343412452]]],Mi={70666:"proxima",71456:"alpha",71453:"alpha-b",32263:"sirius",118441:"sirius-b",90979:"vega",27919:"betelgeuse",11734:"polaris",24378:"rigel",69451:"arcturus",10800:"mira",65269:"spica",39840:"wolf",97338:"altair",30365:"canopus",37173:"procyon"},ki=32,Ze="./data/sky/",Ai=e=>da.filter(([t])=>t.startsWith(e)),Is=e=>Ai(e).flatMap(([t])=>[Ze+t+".bin.gz",Ze+t+".json.gz"]),Mo=["h0.idx.gz","h1.idx.gz","h2.idx.gz","h3.idx.gz","h.names.gz"],Si={"Яркие звёзды · HYG":[...Mo.map(e=>Ze+e),...Is("h")],"Окрестность Солнца · Gaia":[Ze+"g.idx.gz",...Is("g")],"Экзопланеты · NASA":[Ze+"exo.idx.gz",...Array.from({length:ki},(e,t)=>Ze+"exo"+t+".json.gz")]},tt=new Map(Se.map(e=>[e.id,e])),hs=new Map;for(const e of Se)for(const t of e.aliases??[]){const a=/^Gaia EDR3 (\d+)$/.exec(t);a&&hs.set(a[1],e)}const ja=new Map(da.map(([e,t])=>[e,t])),ve=new Map,Ds=new WeakSet,Wt=new Map;let ua=0,ko=8*1024*1024;function zi(e){ko=Math.max(1,Math.min(32,e))*1024*1024,Ao()}function Ao(){for(;ua>ko&&ve.size;){const e=ve.keys().next().value;ua-=ve.get(e).byteLength,ve.delete(e)}}async function Ri(e,t){const a=await fetch(Ze+e,{signal:t});if(!a.ok)throw new Error("Каталог "+e+" · HTTP "+a.status);const s=await a.arrayBuffer();if(s.byteLength<4||s.byteLength>4*1024*1024)throw new Error("Недопустимый размер файла "+e);const o=new Uint8Array(s,0,2);if(o[0]!==31||o[1]!==139)return s;if(typeof DecompressionStream>"u")throw new Error("Для каталогов нужна поддержка распаковки gzip");const n=new Blob([s]).stream().pipeThrough(new DecompressionStream("gzip")).getReader(),c=[];let d=0;for(;;){const{done:p,value:f}=await n.read();if(p)break;if(t?.throwIfAborted(),d+=f.length,d>4*1024*1024)throw await n.cancel(),new Error("Превышен размер пакета "+e);c.push(f)}const l=new Uint8Array(d);let u=0;for(const p of c)l.set(p,u),u+=p.length;return l.buffer}async function Ut(e,t){t?.throwIfAborted();const a=ve.get(e);if(a)return ve.delete(e),ve.set(e,a),a;if(!t&&Wt.has(e))return Wt.get(e);const s=Ri(e,t).then(o=>(ve.has(e)||(ua+=o.byteLength,ve.set(e,o),Ao()),o));t||Wt.set(e,s);try{return await s}finally{t||Wt.delete(e)}}async function ba(e){const t=await Ut(e);try{return JSON.parse(new TextDecoder("utf-8",{fatal:!0}).decode(t))}catch(a){throw _a(e,t),a}}function _a(e,t){ve.get(e)===t&&(ve.delete(e),ua-=t.byteLength)}async function So(e,t){const a=e+".bin.gz",s=await Ut(a,t);if(Ds.has(s))return new Float32Array(s,8);const o=new DataView(s);if(s.byteLength!==8+24*ja.get(e)||o.getUint32(0,!0)!==827935571||o.getUint32(4,!0)!==ja.get(e))throw _a(a,s),new Error("Повреждён тайл "+e);const i=new Float32Array(s,8);for(let n=0;n<i.length;n+=6){const c=i[n+5];if(!Number.isFinite(i[n]+i[n+1]+i[n+2]+i[n+4])||!(i[n+3]>0&&Number.isFinite(i[n+3]))||!Number.isInteger(c)||c<=0||c>=2e5!==e.startsWith("g"))throw _a(a,s),new Error("Недопустимые параметры звезды в тайле "+e)}return Ds.add(s),i}const Hi=(e,t,a)=>Math.hypot(Math.max(t[0]-e[0],0,e[0]-a[0]),Math.max(t[1]-e[1],0,e[1]-a[1]),Math.max(t[2]-e[2],0,e[2]-a[2]));async function Ci(e,t,a,s){s.throwIfAborted();const o=Math.min(da.reduce((u,p)=>u+p[1],0),Math.max(0,Math.floor(a)));if(!o||t<=0)return new Float32Array(0);const i=new Float32Array(o*6),n=da.map(([u,,p,f])=>({name:u,d:Hi(e,p,f)})).filter(u=>u.d<=t).sort((u,p)=>u.d-p.d);let c=0,d=0,l;for(let u=0;u<n.length&&c<i.length;u+=4){const p=await Promise.allSettled(n.slice(u,u+4).map(f=>So(f.name,s)));s.throwIfAborted();for(const f of p){if(f.status==="rejected"){l=f.reason;continue}d++,c=Qo(f.value,e,t,i,c)}if(l&&!d&&!globalThis.navigator?.onLine)break}if(l&&!d)throw l;return l&&console.warn("Часть звёздных тайлов недоступна",l),c===i.length?i:i.slice(0,c)}const je=e=>e.toLowerCase().replace(/ё/g,"е").replace(/[^a-zа-я0-9α-ω]/g,""),le=e=>Number(e.toPrecision(5)).toString().replace(".",","),zo=e=>{let t;return()=>t??=e().catch(a=>{throw t=void 0,a})},fa=zo(async()=>{const e=await ba("exo.idx.gz"),t=new Map,a=[];for(const s of e){const[,,o,i,n,...c]=s;t.set(o,s),a.push([je(i),o]);for(const d of n)a.push([je(d),o]);for(const[d,l,u]of c)t.set(d,s),a.push([je(l),d],[je(u),d])}return{names:a,refs:t}}),Ti=zo(async()=>Object.entries(await ba("h.names.gz")).map(([e,t])=>[je(e),t])),Ro=async(e,t)=>{const a=await Ut(Mo[e]);return t<1||t>=a.byteLength/4||!Number.isInteger(t)?0:new DataView(a).getUint32(4*t,!0)},Ho=async e=>{const t=new DataView(await Ut("g.idx.gz"));if(t.byteLength%12)throw new Error("Повреждён индекс Gaia");let a=0,s=t.byteLength/12;for(;a<s;){const o=a+s>>>1,i=t.getBigUint64(o*12,!0);if(i===e)return o;i<e?a=o+1:s=o}return-1};function Nt(e){return Mi[e]??(e>=2e5?"gcns-"+(e-2e5):"hyg-"+e)}function Pi(e,t,a){const s=[[2e3,-6.8],[2600,-5.5],[3100,-3],[3800,-1.2],[4400,-.63],[5772,-.08],[7200,0],[9700,-.21],[15700,-1.34],[31e3,-3],[5e4,-4.2]],o=Math.max(1,s.findLastIndex(([p])=>t>=p)+1),[i,n]=s[o-1],[c,d]=s[o]??[i+1,n],l=n+(d-n)*Math.max(0,(t-i)/(c-i)),u=Math.pow(10,.4*(4.74-e-l));return{luminosity:u,radius:695700*Math.max(a?.003:.008,Math.sqrt(u)*(5772/t)**2)}}async function za(e){if(!Number.isInteger(e)||e<1)return;const t=e>=2e5;let a;if(t){const q=await Ut("g.idx.gz"),re=(e-2e5)*12;if(re+12>q.byteLength)return;a=new DataView(q).getUint32(re+8,!0)}else a=await Ro(0,e);if(!a)return;const s=(t?"g":"h")+((a>>>16)-1),o=a&65535;if(!ja.has(s))throw new Error("Ошибка пространственного индекса");const[i,n]=await Promise.all([So(s),ba(s+".json.gz")]),c=o*6;if(!n[o]||i[c+5]!==e)throw new Error("Индекс и данные звезды расходятся");const[d,l,u,p,f,g,M,H,k,x,y,...v]=n[o];if(!Array.isArray(d)||!d.every(q=>typeof q=="string")||!Array.isArray(k)||k.length!==3||!k.every(Number.isFinite)||![u,p,f].every(Number.isFinite)||l!==null&&!(Number.isFinite(l)&&l>0)||Math.abs(f)>90||p<0||p>=360)throw new Error("Повреждена запись звезды "+s);const T=[i[c],i[c+1],i[c+2]],b=t?void 0:String(v[0]||"")||void 0,m=t?Number(v[4])>.85:/^D[A-Z]/.test(b??""),w=Pi(i[c+4],i[c+3],m),A={};return x!==null&&(A.Параллакс=le(x)+(y!==null?" ± "+le(y):"")+" mas"),g!==null&&M!==null&&(A["Собственное движение"]=le(g)+", "+le(M)+" mas/год"),H!==null&&(A["Лучевая скорость"]=le(H)+(t&&v[3]?" ± "+le(+v[3]):"")+" км/с"),A["ICRS J"+(t?"2016":"2000")]=p.toFixed(5)+"°, "+f.toFixed(5)+"°",t?(A["Расстояние · 16–84 %"]=le(Number(v[0]))+"–"+le(Number(v[1]))+" пк",A.RUWE=le(Number(v[2])),A["Индекс BP−RP"]=le(Number(v[5])),A["Величина G"]=le(u),m&&(A["Белый карлик"]="кандидат по GCNS")):(A.Идентификаторы=[...d,"HYG "+e].join(" · "),v[1]!=null&&(A["Индекс B−V"]=le(+v[1])),v[2]&&(A.Переменность=String(v[2])),v[3]!=null&&v[4]!=null&&(A["Диапазон V"]=le(+v[4])+"…"+le(+v[3])),v[6]&&(A.Компонент=v[6]+" · "+v[5]),x&&y&&x/y<5&&(A.Точность="низкая, сигнал параллакса < 5σ"),x||(A.Точность="ошибка каталога неизвестна")),l||(A.Модель="для графики принято 5772 K, температура отсутствует"),{id:t?"gaia-"+v[6]:Nt(e),name:d[0]??"HYG "+e,aliases:d,kind:"star",pos:T,velocity:k,epoch:2e3,temp:l??void 0,spectral:b,mag:t?void 0:u,radius:w.radius,luminosity:l?w.luminosity:void 0,subtype:m?"wd":void 0,source:t?"ESA Gaia EDR3 · GCNS · Smart et al. 2021":"HYG 4.1 · Astronexus"+(x!==null?" · HIP2 I/311":""),origin:"реконструкция",facts:A,desc:(t?"Медиана расстояния GCNS. ":"Каталожное расстояние HYG. ")+"Положение и фотометрия из наблюдений. Температура, светимость и радиус приближённо оценены по цвету или спектру. Межзвёздное поглощение не устранено."}}const Ya=async e=>{const[t,a,s]=e,o=await ba("exo"+t+".json.gz");if(o[a]?.[0]?.id!==s)throw new Error("Индекс экзопланет и архив расходятся");for(const[i,n]of o[a].entries())if(!(n.radius>0)||!Number.isFinite(n.radius)||!Array.isArray(n.pos)||n.pos.length!==3||!n.pos.every(Number.isFinite)||typeof n.id!="string"||typeof n.name!="string"||(i===0?n.kind!=="star":n.kind!=="planet"||n.parent!==s||!(n.a>0)||!(n.period>0)))throw new Error("Повреждена запись системы "+s);return o[a]};async function pa(e){if(tt.has(e))return tt.get(e);if(/^hyg-\d{1,6}$/.test(e)){const t=Number(e.slice(4));return t>=2e5?void 0:tt.get(Nt(t))??za(t)}if(/^gcns-\d{1,6}$/.test(e))return za(Number(e.slice(5))+2e5);if(/^gaia-\d{1,19}$/.test(e)){const t=hs.get(e.slice(5));if(t)return t;const a=await Ho(BigInt(e.slice(5)));if(a>=0)return za(a+2e5)}if(/^ex[ph]\d+$/.test(e)){const t=(await fa()).refs.get(e);if(t)return(await Ya(t)).find(a=>a.id===e)}}async function Co(e){if(tt.has(e)){const a=tt.get(e).parent??e;return[tt.get(a),...Se.filter(s=>s.parent===a)].filter(Boolean)}if(/^ex[ph]\d+$/.test(e)){const a=(await fa()).refs.get(e);return a?Ya(a):[]}const t=await pa(e);if(!t)return[];if(e.startsWith("hyg-")&&t.aliases?.some(a=>/^(HIP|HD) /.test(a))){const a=new Set(t.aliases.filter(n=>/^(HIP|HD) /.test(n)).map(je)),{names:s,refs:o}=await fa(),i=s.find(([n])=>a.has(n));if(i){const[n,...c]=await Ya(o.get(i[1]));return[{...n,id:t.id,name:t.name,aliases:t.aliases},...c.map(d=>({...d,parent:t.id}))]}}return[t]}async function Ei(e){const t=je(e);if(!t)return[];const a=new Map,s=(l,u)=>{l.includes(t)&&a.set(u,Math.min(a.get(u)??1/0,l===t?0:l.startsWith(t)?1:2))};for(const l of Se)for(const u of[l.name,l.id,...l.aliases??[]])s(je(u),l.id);if(t.length<2||/^[а-яα-ω]/.test(t))return Array.from(a.keys()).map(l=>tt.get(l)).slice(0,18);const o=/^(hip|hyg|hd|hr)(\d{1,7})$/.exec(t),i=/^gaia(?:edr3)?(\d{1,19})$/.exec(t),n=/^gcns(\d{1,6})$/.exec(t);if(n){const l=await pa("gcns-"+n[1]);return l?[l]:[]}if(o){const l=["hyg","hip","hd","hr"].indexOf(o[1]),u=Number(o[2]),p=l===0?u:await Ro(l,u);p>0&&p<2e5&&a.set(Nt(p),0)}else if(i){const l=hs.get(i[1]);if(l)return[l];await Ho(BigInt(i[1]))>=0&&a.set("gaia-"+i[1],0)}else if(!t.startsWith("gaia")&&!t.startsWith("tic"))for(const[l,u]of await Ti())s(l,Nt(u));if(!i&&!t.startsWith("hyg")){const{names:l}=await fa();for(const[u,p]of l)s(u,p)}const c=Array.from(a).sort((l,u)=>l[1]-u[1]).slice(0,12);return(await Promise.all(c.map(([l])=>pa(l)))).filter(l=>!!l)}function Ls(e,t){return e+Math.atan2(Math.sin(t-e),Math.cos(t-e))}let Ii=class{az=4.18;el=.49;roll=.31;distance=39e3*D;goal=this.distance;body=at;right=W;up=W;out=W;offset=W;flight;lockView=!1;speed=1;mode=0;focal=1;width=1;height=1;vx=0;vy=0;keys=new Set;manual=!1;constructor(){this.axes()}axes(){const t=Math.cos(this.az),a=Math.sin(this.az),s=Math.cos(this.el),o=Math.sin(this.el),i=Math.cos(this.roll),n=Math.sin(this.roll),c=[-a,t,0],d=[-t*o,-a*o,s];this.right=G(C(c,i),C(d,-n)),this.up=G(C(d,i),C(c,n)),this.out=[t*s,a*s,o]}resize(t,a){const s=t/a<.73;!this.manual&&this.body.kind==="galaxy"&&!this.flight&&(this.roll=s?.77:.31,this.axes()),this.width=t,this.height=a,this.focal=1.3*Math.min(a,t/1.26)}get eye(){return G(this.offset,C(this.out,this.distance))}get min(){return this.body.kind==="galaxy"?1e5:this.body.radius*{hole:2.08,nebula:.012,cluster:.006,satellite:.01,region:1e-4,disk:1e-5,planet:1.027,moon:1.03,star:1.006}[this.body.kind]||this.body.radius*1.12}aim(t,a){if(t.kind==="galaxy")return[4.18,.49,this.width/this.height<.73?.77:.31];if(["planet","moon","asteroid","comet","dwarf"].includes(t.kind)){const s=Math.atan2(a[1],a[0]),o=Math.asin(Z(a[2],-1,1));return[s+.74,Z(o*.69+.17,-1.23,1.23),-.16]}return t.kind==="region"||t.kind==="disk"?[4.1,.69,.1]:[t.kind==="hole"?.28:0,t.kind==="hole"?.36:.17,0]}focus(t,a,s,o=!1,i){const n=t.kind==="galaxy"?39e3*D:t.radius*(t.id==="saturn"?7.35:t.kind==="hole"?16.3:t.kind==="nebula"?3.02:t.kind==="cluster"?3.45:3.98),c=this.lockView&&t.id!==this.body.id?[this.az,this.el,this.roll]:this.aim(t,s),d=this.distance,l=i||n;this.flight={from:G(a,this.offset),start:d,end:l,time:0,duration:o?.001:Z(1.05+Math.abs(Math.log(d/l))*.049,1.08,2.85),az:this.az,el:this.el,roll:this.roll,target:[Ls(this.az,c[0]),c[1],Ls(this.roll,c[2])]},this.body=t,this.offset=this.flight.from,this.vx=this.vy=0,this.mode=0,this.manual=!1,o&&this.tick(1)}zoom(t){if(this.flight=void 0,this.mode===1){this.travel(0,0,t);return}this.goal=Z(this.goal*Math.exp(t),this.min,6e5*D),this.manual=!0}travel(t,a,s){const o=this.speed*this.distance;this.offset=G(this.offset,G(C(this.right,t*o),G(C(this.up,a*o),C(this.out,s*o)))),this.manual=!0}turn(t,a){const s=this.eye;this.az+=t*Math.cos(this.roll)+a*Math.sin(this.roll),this.el=Z(this.el+a*Math.cos(this.roll)-t*Math.sin(this.roll),-1.566,1.566),this.axes(),this.mode===1&&(this.offset=j(s,C(this.out,this.distance)))}tick(t){const a=this.flight;if(a){a.time+=t;const d=a.time/a.duration,l=Ke(d),u=X(a.from),p=Math.max(a.end,a.start,u*1.38),f=u>a.start*1.1?.38:0,g=f&&d<f?kt(Math.log(a.start),Math.log(p),Ke(d/f)):kt(Math.log(f?p:a.start),Math.log(a.end),Ke((d-f)/(1-f)));this.goal=this.distance=Math.exp(g);const M=f?Z((this.distance-a.start)/(p-a.start||1)):Ke(d*2.7);return this.offset=C(a.from,d>=f&&f?0:1-M),this.az=kt(a.az,a.target[0],l),this.el=kt(a.el,a.target[1],l),this.roll=kt(a.roll,a.target[2],l),this.axes(),d>=1&&(this.offset=W,this.flight=void 0,this.distance=this.goal=a.end),!0}const s=d=>Number(this.keys.has(d)),o=s("KeyD")-s("KeyA"),i=s("KeyE")-s("KeyQ"),n=s("KeyS")-s("KeyW");(o||i||n)&&this.travel(o*t,i*t,n*t),(s("Equal")||s("Minus"))&&this.zoom((s("Minus")-s("Equal"))*t*2),this.vx+=(s("ArrowRight")-s("ArrowLeft"))*t*8,this.vy+=(s("ArrowUp")-s("ArrowDown"))*t*8;let c=!!(o||i||n);return Math.abs(this.vx)+Math.abs(this.vy)>5e-4&&(this.turn(this.vx*t,this.vy*t),this.vx*=Math.exp(-t*11),this.vy*=Math.exp(-t*11),c=!0),Math.abs(this.goal/this.distance-1)>1e-6&&(this.distance*=Math.exp(Math.log(this.goal/this.distance)*(1-Math.exp(-t*11))),c=!0),c}project(t){const a=-Pt(t,this.out);return[this.width*.5+Pt(t,this.right)*this.focal/a,this.height*.5-Pt(t,this.up)*this.focal/a,a]}attach(t,a,s){const o=new Map;let i=0,n=0,c=0,d=0;t.oncontextmenu=l=>l.preventDefault(),t.onwheel=l=>{l.preventDefault(),this.zoom(Z(l.deltaY*(l.deltaMode?.043:.0016),-.85,.85)),a()},t.onpointerdown=l=>{t.setPointerCapture(l.pointerId),o.size||(i=0),o.set(l.pointerId,[l.clientX,l.clientY,l.timeStamp]),this.vx=this.vy=0},t.onpointermove=l=>{const u=o.get(l.pointerId);if(!u)return;const p=l.timeStamp,f=l.clientX,g=l.clientY,M=f-u[0],H=g-u[1],k=[...o.entries()].find(([x])=>x!==l.pointerId)?.[1];if(o.set(l.pointerId,[f,g,p]),i+=Math.hypot(M,H),!(i<2)){if(this.flight=void 0,this.manual=!0,k){const x=k[0],y=k[1];this.zoom(Math.log(Math.max(1,Math.hypot(u[0]-x,u[1]-y))/Math.max(1,Math.hypot(f-x,g-y)))),this.roll+=Math.atan2(g-y,f-x)-Math.atan2(u[1]-y,u[0]-x),this.axes()}else if(l.buttons===2||l.shiftKey)this.travel(-M/this.focal,H/this.focal,0);else{const x=-M*.0046,y=H*.0046;this.turn(x,y);const v=240/Math.max(12,p-u[2]);this.vx=x*v,this.vy=y*v}a()}},t.onpointercancel=l=>o.delete(l.pointerId),t.onpointerup=l=>{if(o.delete(l.pointerId),i<5&&!o.size){const u=l.timeStamp,p=n>0&&u-n<350&&Math.hypot(l.clientX-c,l.clientY-d)<28;n=u,c=l.clientX,d=l.clientY,s(c,d,p)}}}};const Q=new Map([at,...Me,...xa,...Se,...fs].map(e=>[e.id,e])),Di=new Set([...Me,...xa].map(e=>e.id)),ze=e=>Di.has(e.id),Li={galaxy:"Спиральная галактика",star:"Звезда",moon:"Спутник",dwarf:"Карликовая планета",planet:"Планета",asteroid:"Астероид",comet:"Комета",hole:"Сверхмассивная чёрная дыра",nebula:"Туманность",cluster:"Звёздное скопление",satellite:"Галактика-спутник",region:"Спиральный рукав",disk:"Область системы"},ms=e=>e.kind==="planet"&&!ze(e)?"Экзопланета":Li[e.kind],To=["Экономичный","Низкий","Средний","Высокий","Ультра","Кинематографический","Пользовательский"];function Wa(e){const t=Math.min(5,e),a=[.18,.34,.58,.77,.94,1][t];return{resolution:[.62,.76,.9,1,1.35,1.75][t],density:[.18,.37,.63,1,1.55,2][t],range:a*1.6,photosphere:a,corona:a,nebula:a,steps:[10,16,24,36,64,96][t],air:a,shadows:a,detail:a,lens:a,aa:a,bloom:a*.57,glass:a,fps:[30,30,60,60,90,120][t],memory:[96,128,192,320,480,768][t]}}function $e(e,t){try{return JSON.parse(localStorage.getItem("cosmos:"+e)||"null")??t}catch(a){return console.warn(a),t}}function Ce(e,t){try{localStorage.setItem("cosmos:"+e,JSON.stringify(t))}catch(a){console.warn(a)}}const h=new Ii;h.lockView=$e("lockView",!1);const Ra=$e("quality",innerWidth<700?2:3),r={profile:Ra,q:Ra===6?$e("custom",Wa(3)):Wa(Ra),scale:1,mode:0,band:0,exp:$e("exposure",0),layers:{labels:!0,stars:!0,young:!0,gas:!0,dust:!0,arms:!1,grid:!1,dark:!1,orbits:!1,catalog:!0,synthetic:!0,formations:!1},speed:1,lastRate:1,utc:Lt(Date.now()),jd:us(Lt(Date.now())),hidden:!1,spin:!1,muted:$e("muted",!0),diagnostic:!1,beta:0,dirty:!0,api:"",fps:0,count:0,loading:"",flying:!1,marks:$e("bookmarks",[]),history:$e("history",[]),nearby:[],group:[at],host:at,pc:we,center:W,eye:W,eyePc:we,relative:{}};function U(){r.dirty=!0}function ee(e){window.dispatchEvent(new CustomEvent("statuschange",{detail:e}))}function Gt(e){return Q.set(e.id,e),e}async function wt(e){const t=e.split(":")[0];if(t.startsWith("CS_")){const s=si(t,(r.jd-ae)/365.25);s&&oi(s).forEach(Gt)}const a=Q.get(e)||await pa(e);return a&&Gt(a)}const qs=e=>e.toLowerCase().replace(/ё/g,"е").replace(/[^a-zа-я0-9α-ω]/g,"");function qi(e){const t=qs(e),a=[];for(const s of Q.values()){const o=[s.name,s.id,...s.aliases||[]].map(qs);o.includes(t)?a.unshift(s):o.some(i=>i.includes(t))&&a.push(s)}return a.slice(0,40)}async function Ni(e){const t=await Ei(e);return t.forEach(Gt),t}function Xa(e){const t=r;if(t.utc+=e*t.speed/86400,t.jd=us(t.utc),t.pc=po(t.host,t.jd),ze(h.body))for(const a of t.group)t.relative[a.id]=a.kind==="disk"?W:xt(a,t.jd);else t.relative=t.host.origin==="генерация"?ii(t.group,t.jd):Zt(t.group,t.jd);t.center=t.relative[h.body.id]||W,t.eye=G(t.center,h.eye),t.eyePc=G(t.pc,C(t.eye,1/D))}function gs(e){const t=r.relative[e.id];return j(t||C(j(po(e,r.jd),r.pc),D),r.eye)}function vs(e,t=""){for(const a of r.group){if(a.id===t||!["planet","moon","asteroid","comet","dwarf","star"].includes(a.kind))continue;const s=gs(a);if(a.radius*h.focal>X(s)*.75&&ei(e,s,a.radius))return!0}return!1}function Ja(e){const t=r.relative[e.id]||W,a=r.relative[r.host.id]||W,s=j(a,t);return X(s)>0?Ga(s):[1,0,0]}function Gi(e){if(ze(e))return bi(e,r.jd);const t=r.relative[e.parent||""]||W;return Array.from({length:97},(a,s)=>G(t,ho(e,r.jd,s/96*he)))}function wa(e){if(ze(e))return[...Me,...xa];const t=e.parent||e.id;return[...Q.values()].filter(a=>a.id===t||a.parent===t)}let Ns=0;async function Ue(e,t=!1,a){const s=++Ns,o=r;if(Gt(e),o.loading=e.name,U(),window.dispatchEvent(new CustomEvent("preflight",{detail:e})),ze(e))try{await yi()}catch(l){console.warn(l),ee("Эфемериды недоступны. Используются средние элементы орбит.")}else if(e.origin==="генерация")await wt(e.id);else if(!Se.includes(e)&&["planet","star"].includes(e.kind))try{(await Co(e.id)).forEach(Gt)}catch(l){console.warn(l),ee("Часть записей системы недоступна офлайн")}if(s!==Ns)return;const i=o.pc,n=o.center;o.group=wa(e),o.host=Q.get(e.parent||"")||e,ze(e)&&(o.host=Me[0]),o.group.length||(o.group=[e]),o.relative={};const c=h.body;h.body=e,Xa(0),h.body=c;const d=G(C(j(i,o.pc),D),j(n,o.center));if(h.focus(e,d,Ja(e),t,a),e.id==="saturn"&&h.flight&&(!h.lockView||c.id===e.id)){const l=xo(e,o.jd)[2],u=Ja(e),p=l[0]*u[0]+l[1]*u[1]+l[2]*u[2],f=Ga(G(C(Ga(j(u,C(l,p))),.86),C(l,p>0?.48:-.48))),g=Math.atan2(f[1],f[0])-h.az;h.flight.target=[h.az+Math.atan2(Math.sin(g),Math.cos(g)),Math.asin(f[2]),.12]}o.history=[e.id,...o.history.filter(l=>l!==e.id)].slice(0,60),Ce("history",o.history),o.band===6&&e.kind!=="star"&&(o.band=0),o.loading="",o.flying=!t,Xa(0),U(),window.dispatchEvent(new CustomEvent("destination",{detail:e}))}const Fi=e=>e+`
void main(){
 vec2 q=(vUV-0.5)*u[0].xy;
 vec3 rd=normalize(u[1].xyz*q.x+u[2].xyz*q.y+u[3].xyz*u[0].z);
 frag=renderBody(u[4].xyz,rd)*u[4].w;
}`;function Oi(e,t,a=!1){let s=a?`#version 450
layout(set=0,binding=0) uniform U { vec4 u[32]; };
layout(location=0) in vec2 vUV;
layout(location=0) out vec4 frag;
`:`#version 300 es
precision highp float;
precision highp int;
layout(std140) uniform U { vec4 u[32]; };
in vec2 vUV;
out vec4 frag;
`;a&&t&&(s+=`layout(set=0,binding=1) uniform sampler sTex;
`);for(let o=0;o<t;o++)s+=a?"layout(set=0,binding="+(2+o)+") uniform texture2D texSlot"+o+`;
#define tex`+o+" sampler2D(texSlot"+o+`,sTex)
`:"uniform sampler2D tex"+o+`;
`;return s+e}const Bi=`#version 300 es
out vec2 vUV;
void main(){
 vUV=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
 gl_Position=vec4(2.*vUV-1.,0.,1.);
}`,Gs=`
struct Out { @builtin(position) pos:vec4f, @location(0) uv:vec2f }
@vertex fn main(@builtin(vertex_index) i:u32) -> Out{
 var uv=vec2f(f32((i<<1u)&2u),f32(i&2u));
 return Out(vec4f(2.*uv-1.,0.,1.),uv);
}`,ha={galaxy:2,post:1,star:0,planet:3,nebula:0,blackhole:0},Ui=`#version 300 es
precision highp float;
layout(std140) uniform U { vec4 u[32]; };
layout(location=0) in vec4 pos;
layout(location=1) in vec4 tint;

out vec3 col;
void main(){
 int k=int(pos.w);
 vec3 a=pos.xyz;
 if(k==0||k==1){
  float w=-u[12].x*.235/max(.5,length(a.xy));
  a.xy=mat2(cos(w),sin(w),-sin(w),cos(w))*a.xy;
 }
 vec3 p=a-u[4+k].xyz;
 float d=max(.0000001,length(p));
 vec3 dir=p/d;
 float factor=1.+dot(dir,u[10].xyz);
 dir=normalize(dir+u[10].xyz);
 float z=dot(dir,u[3].xyz);
 vec2 center=u[0].z*vec2(dot(dir,u[1].xyz),dot(dir,u[2].xyz))/max(z,.001);
 float lum=u[4+k].w;
 float size=tint.w;
 if(k==0||k==1){
  lum*=smoothstep(.05,1.3,d)*min(3.,800./(d*d));
  size*=min(1.9,1.+10./d);
 }else if(k==2){
  float mag=tint.w+5.*log(d*.1)/log(10.)+min(5.,d*.00084);
  float flux=exp2(1.32877*(4.-mag));
  lum*=min(8.,flux)*smoothstep(.000001,.00002,d);
  size=2.2+min(17.,sqrt(flux)*1.24);
 }else if(k==3){
  lum*=min(4.,u[11].x*u[11].x/(d*d));
 }else if(k==4){
  lum*=min(2.,u[11].y*u[11].y/(d*d));
 }
 col=tint.xyz*lum*pow(factor,3.)*vec3(2.-factor,1.,factor);

 float scale=u[12].y;
 gl_Position=vec4(center*2./u[0].xy,.5,1.);
 gl_PointSize=2.*size*scale;
 if(z<=0.||lum<.0002)gl_Position=vec4(3.,3.,1.,1.);
}`,Ki=`#version 300 es
precision highp float;

in vec3 col;
out vec4 frag;
void main(){
 vec2 uv=2.*gl_PointCoord-1.;
 float r=dot(uv,uv);
 float airy=exp(-r*22.)+.061*exp(-r*4.8);
 frag=vec4(col*airy,0.);
}`,Vi=`
struct Star{pos:vec4f, tint:vec4f}
struct Args {vertex:u32, count:atomic<u32>,first:u32,start:u32}
@group(0) @binding(0) var<uniform> u:array<vec4f,32>;
@group(0) @binding(1) var<storage,read> stars:array<Star>;
@group(0) @binding(2) var<storage,read_write> visible:array<Star>;
@group(0) @binding(3) var<storage,read_write> args:Args;
@compute @workgroup_size(128) fn main(@builtin(global_invocation_id) id:vec3u){
 if (id.x>=u32(u[0].w)){return;}
 let s=stars[id.x];
 let k=i32(s.pos.w);
 let frame=u[4+k];
 if (frame.w<=0.){return;}
 var a=s.pos.xyz;
 if(k<=1){
  let w=-u[12].x*.235/max(.5,length(a.xy));
  a=vec3f(mat2x2f(cos(w),sin(w),-sin(w),cos(w))*a.xy,a.z);
 }
 let p=a-frame.xyz;
 let d=max(1e-7,length(p));
 let factor=1.+dot(p/d,u[10].xyz);
 let dir=normalize(p/d+u[10].xyz);
 let z=dot(dir,u[3].xyz);
 if(z<=0.){return;}
 let center=u[0].z*vec2f(dot(dir,u[1].xyz),dot(dir,u[2].xyz))/z;
 if(any(abs(center)>.5*u[0].xy+64.)){return;}
 var lum=frame.w; var size=s.tint.w;
 if(k<=1){
  lum*=smoothstep(.05,1.3,d)*min(3.,800./(d*d));
  size*=min(1.9,1.+10./d);
 }else if(k==2){
  let mag=s.tint.w+5.*log(d*.1)/log(10.)+min(5.,d*.00084);
  let flux=exp2(1.32877*(4.-mag));
  lum*=min(8.,flux)*smoothstep(.000001,.00002,d);
  size=2.2+min(17.,sqrt(flux)*1.24);
 }else if(k==3){
  lum*=min(4.,u[11].x*u[11].x/(d*d));
 }else if(k==4){
  lum*=min(2.,u[11].y*u[11].y/(d*d));
 }
 if(lum<.0002){return;}
 let slot=atomicAdd(&args.count,1u);
 visible[slot]=Star(vec4f(center,size*u[12].y,0.),vec4f(s.tint.xyz*lum*pow(factor,3.)*vec3f(2.-factor,1.,factor),0.));
}`,ji=`
@group(0) @binding(0) var<uniform> u:array<vec4f,32>;
struct Out { @builtin(position) pos:vec4f,@location(0) uv:vec2f,@location(1) col:vec3f }
@vertex fn vertex(@builtin(vertex_index) i:u32,@location(0) a:vec4f,@location(1) c:vec4f) -> Out{
 let uv=vec2f(select(-1.,1.,i==1u||i==3u),select(-1.,1.,i>1u));
 return Out(vec4f((a.xy+uv*a.z)*2./u[0].xy,.5,1.),uv,c.xyz);
}
@fragment fn fragment(in:Out) -> @location(0) vec4f {
 let r=dot(in.uv,in.uv);
 return vec4f(in.col*(exp(-r*22.)+.061*exp(-r*4.8)),0.);
}`,_i=`
const vec3 sunGal=vec3(-8.178,0.,.0208);

float dust550(vec2 ij,float slice){
 // Eight columns of 128×128 planes in a 1024² texture, no mip sampling
 // across adjacent planes. The finite support is feathered by the caller.
 vec2 tile=vec2(mod(slice,8.),floor(slice/8.));
 vec2 uv=(tile*128.+clamp(ij,vec2(0.),vec2(127.))+.5)/1024.;
 float v=textureLod(tex1,uv,0.).r;
 return .25*(exp(5.54907608*v)-1.);
}

vec2 constrainedISM(vec3 p,float verticalStep,vec2 baseline,float weight){
 if(weight<=.0001||abs(p.z)>1.3)return baseline;
 vec3 localPc=(p-sunGal)*1000.;
 // M(H2+He) derived from 12CO. Shift a Gaussian disk by the
 // mass-weighted cloud height. Widen it for a finite integration step.
 vec2 fields=textureLod(tex1,.5+p.xy/40.,0.).gb;
 float mass=.125*(exp(8.31801028*fields.x)-1.);
 float height=1.6*fields.y-.8;
 float sigma=sqrt(.075*.075+verticalStep*verticalStep/12.);
 float dz=(p.z-height)/sigma;
 float rho=mass*.39894228*exp(-.5*dz*dz)/sigma;
 // Porous molecular medium on top of the diffuse component.
 float molExt=rho*.921034/24.;
 vec2 observed=baseline+molExt*vec2(.24,.56);

 // A550 includes gas-associated dust. Blend across the edges of the
 // observed volume, avoiding counting the same clouds twice.
 vec3 ijk=(localPc+vec3(1575.,1575.,375.))*.04;
 vec3 edge=min(ijk,vec3(127.,127.,31.)-ijk);
 if(all(greaterThan(edge,vec3(0.)))){
  float i=floor(ijk.z);
  float a=mix(dust550(ijk.xy,i),dust550(ijk.xy,min(31.,i+1.)),fract(ijk.z));
  float boundary=smoothstep(0.,5.,min(edge.x,edge.y))*smoothstep(0.,3.,edge.z);
  observed.y=mix(observed.y,.921034*a,boundary);
 }
 return mix(baseline,observed,weight);
}`,Yi=_i+`
float random(vec2 p){
 vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
 v+=dot(v,v.yzx+33.33);
 return fract((v.x+v.y)*v.z);
}
void main(){
 vec2 q=(vUV-.5)*u[0].xy;
 vec3 rd=normalize(q.x*u[1].xyz+q.y*u[2].xyz+u[0].z*u[3].xyz);
 vec3 ro=u[4].xyz;
 vec3 bg=vec3(.00028,.00043,.00078);
 vec3 inv=1./(rd+vec3(.0000001));
 vec3 box=vec3(19.97,19.97,2.4);
 vec3 a=(-box-ro)*inv,b=(box-ro)*inv;
 vec3 l=min(a,b),h=max(a,b);
 float t0=max(max(max(l.x,l.y),l.z),0.),t1=min(min(h.x,h.y),h.z);
 if(t1<=t0 || u[4].w<1.){frag=vec4(bg,1.);return;}
 vec3 sum=vec3(0.), trans=vec3(1.);
 float jitter=random(floor(vUV*u[0].xy));
 float N=u[6].y;
 // Avoid extrapolating present-day maps to deep time.
 float anchor=u[7].x*(1.-smoothstep(.1,1.,abs(u[6].w)));
 float inside=(1.-smoothstep(13.,20.,length(ro.xy)))*(1.-smoothstep(.04,2.,abs(ro.z)));
 float grazing=inside*(1.-smoothstep(.2,.6,abs(rd.z)));
 // Concentrate samples through the cold midplane when looking into the disk.
 float mid=clamp((-ro.z*inv.z-t0)/(t1-t0),0.,1.);
 float bend=smoothstep(.04,.32,abs(rd.z))*.78;
 float lod=max(0.,log2(max(.001,t0/u[0].z*u[4].w/40.))-.7);
 float band=u[6].x;
 float ci=u[6].z;
 float boost=mix(.34,1.,ci);
 float prev=t0;
 for(int i=0;i<128;i++){
  if(float(i)>=N)break;
  float frac=(float(i)+1.)/N;
  // Reserve extra samples in the first few hundred pc near the Sun.
  frac=mix(frac,frac*frac,grazing*.935*(1.-bend));
  float m=frac-mid;
  float nextT=t0+(t1-t0)*(mid+m*mix(1.,abs(m)/max(.0001,m<0.?mid:1.-mid),bend));
  float ds=nextT-prev;
  float t=prev+ds*(.5+(.5-jitter)*mix(.66,.36,inside));
  prev=nextT;
  vec3 p=ro+t*rd;
  float r=length(p.xy)+.0001;
  if(r>18.)continue;
  float o=max(0.,r-8.);
  float warp=.016*pow(o,1.62)*(.921*p.y+.389*p.x)/r;
  float z=abs(p.z-warp)/(1.+o*.046);
  float shear=u[6].w*.235/max(1.,r);
  vec2 rot=mat2(cos(shear),sin(shear),-sin(shear),cos(shear))*p.xy;
  // At grazing angles a long step should not resolve every thin cloud
  // of the model arm field. Integrate over its approximate footprint.
  float footprint=ds*u[4].w*.012;
  float level=mix(lod,max(lod,log2(max(1.,footprint))),grazing);
  vec3 map=(exp(textureLod(tex0,.5+rot/40.,level).rgb*3.4)-1.)/3.;
  float vz=exp(-z*9.);
  vec2 medium=constrainedISM(p,ds*rd.z,vec2(map.y*vz,map.y*vz*vz*10.6),anchor);
  float gas=medium.x*u[5].z;
  float tau=medium.y*u[5].w*ds;
  float young=(map.x+.15*map.z)*vz*exp(-r*.103)*u[5].y;
  float ha=map.z*vz*vz*u[5].z;
  float thin=exp(-z*3.55-r*.304);
  float thick=exp(-z*1.16-r*.414);
  float old=(.41*thin+.062*thick)*u[5].x;
  float bulge=0.;
  if(r<6.){
   vec3 bp=vec3(dot(rot,vec2(-.891,.454))*.58,dot(rot,vec2(.454,.891))*1.68,p.z*1.96);
   float bar=length(bp);
   float dist=length(vec3(p.xy,p.z*1.36));
   bulge=(1.34*exp(-1.32*bar)+1.62*exp(-dist*2.15)+5.*exp(-r*7.-z*14.)+12.*exp(-dist*38.))*u[5].x;
   tau+=.65*exp(-abs(r-.19)*18.-z*20.)*u[5].w*ds;
  }
  // Radio emission is not extinguished by visible-light dust.
  vec3 halfT=exp(-tau*vec3(.36,.5,.72)*(band==5.?0.:band==1.?.23:1.));
  vec3 warm=vec3(1.,.693,.405)*bulge + old*vec3(.92,.822,.747);
  vec3 blue=young*vec3(.38,.60,1.04)*boost;
  vec3 pink=ha*vec3(1.,.102,.22)*.39*boost;
  vec3 glow=warm+blue+pink+gas*vec3(.013,.009,.006);
  if(band==1.)glow=warm*vec3(1.,.8,.72)+gas*vec3(.63,.16,.04)+.24*blue;
  if(band==2.||band==3.)glow=warm*.08+blue*vec3(.75,1.6,1.86)+pink*.75;
  if(band==4.)glow=vec3(.27,.64,1.)*(thick*.6+bulge*.54+ha*.36)+pink*.36;
  if(band==5.)glow=vec3(.13,.5,.57)*(gas*.6+map.x*vz*.2*u[5].z)+pink;
  sum+=trans*halfT*glow*ds*(1.-smoothstep(14.,18.,r));
  trans*=halfT*halfT;
  if(trans.r<.004)break;
 }
 // Sparse interarm fluctuations below one resolved element.
 sum*=.88+.24*jitter;
 // Photographic gain on unresolved populations is reduced for an
 // observer embedded in the disk. This is not a calibrated radiometer.
 frag=vec4(bg+sum*mix(1.,mix(.008,.028,ci),inside),1.);
}`,Wi=`
vec3 readCol(vec2 p){return textureLod(tex0,clamp(vec2(p.x,mix(p.y,1.-p.y,u[1].w)),vec2(0.),vec2(1.)),0.).rgb;}
vec3 tonemap(vec3 v){return pow(clamp((v*(2.51*v+.03))/(v*(2.43*v+.59)+.14),0.,1.),vec3(.454545));}
void main(){
 vec2 pos=vec2(vUV.x,1.-vUV.y)*u[0].xy;
 vec2 res=1./u[0].xy;
 vec2 offset=vec2(0.);
 float spec=0.;
 for(int i=0;i<18;i++){
  if(float(i)>=u[2].w)break;
  vec4 rect=u[8+i];
  vec2 d=pos-rect.xy;
  float r=min(u[2].z,min(rect.z,rect.w));
  vec2 q=abs(d)-rect.zw+r;
  float s=length(max(q,vec2(0.)))+min(max(q.x,q.y),0.)-r;
  if(s<0. && s>-12.){
   vec2 norm=normalize(max(q,vec2(.001))*sign(d));
   float edge=exp(s*.34);
   offset=vec2(1.,-1.)*norm*edge*4.*res*u[2].y;
   spec+=edge*edge*.08*u[2].y*(.6-.4*norm.y);
  }
 }
 vec2 p=vUV-offset;
 vec3 v=readCol(p);
 if(spec>.0001){v.r=readCol(p+.11*offset).r;v.b=readCol(p-.11*offset).b;}
 vec2 a=res*vec2(1.,0.),b=res*vec2(0.,1.);
 vec3 n=readCol(p+a)+readCol(p-a)+readCol(p+b)+readCol(p-b);
 v=mix(v,.25*n,.13*u[2].x);
 if(u[1].y>.0){
  vec3 g=vec3(0.);
  for(int i=0;i<8;i++){
   float t=float(i)*2.39996;
   vec2 v2=vec2(cos(t),sin(t))*(float(i)*1.58+2.);
   g+=max(vec3(0.),readCol(p+v2*res)-.13);
  }
  v+=u[1].y*.033*(g+.7*max(vec3(0.),n-.2));
 }
 float film=1.-u[1].z*.56*dot(vUV-.5,vUV-.5);
 frag=vec4(tonemap(max(vec3(0.),v*film*u[1].x))+spec,1.);
}`,ft=()=>new Float32Array(128);async function Xi(e,t,a){if(navigator.gpu&&!t)try{const s=await navigator.gpu.requestAdapter({powerPreference:"high-performance"});if(s)return await $i(e,s,a)}catch(s){if(console.warn("WebGPU",s),e.getContext("webgpu"))throw Error("WebGPU: "+s)}return Ji(e,a)}function Ji(e,t){const a=e.getContext("webgl2",{alpha:!1,antialias:!1,preserveDrawingBuffer:!1,depth:!1,powerPreference:"high-performance"});if(!a)throw Error("Требуется WebGPU или WebGL 2. Включите аппаратное ускорение в настройках браузера.");e.addEventListener("webglcontextlost",m=>{m.preventDefault(),t("Контекст WebGL потерян")});let s=!!a.getExtension("EXT_color_buffer_float")||!!a.getExtension("EXT_color_buffer_half_float");const o=a.getExtension("KHR_parallel_shader_compile"),i=new Map,n=new Map,c={},d=a.createBuffer();a.bindBufferBase(a.UNIFORM_BUFFER,0,d),a.bufferData(a.UNIFORM_BUFFER,512,a.DYNAMIC_DRAW);const l=a.createBuffer(),u=a.createVertexArray();a.bindVertexArray(u),a.bindBuffer(a.ARRAY_BUFFER,l);for(let m=0;m<2;m++)a.enableVertexAttribArray(m),a.vertexAttribPointer(m,4,a.FLOAT,!1,32,m*16),a.vertexAttribDivisor(m,0);a.bindVertexArray(null);let p=0,f=0,g=0;const M=a.createFramebuffer(),H=a.createFramebuffer();function k(m,w){const A=a.createTexture();return a.bindTexture(a.TEXTURE_2D,A),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE),w?(a.texImage2D(a.TEXTURE_2D,0,a.RGBA,a.RGBA,a.UNSIGNED_BYTE,w),a.generateMipmap(a.TEXTURE_2D),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR_MIPMAP_LINEAR)):(a.texImage2D(a.TEXTURE_2D,0,s&&m!==""?a.RGBA16F:a.RGBA8,m!==""?f:1,m!==""?g:1,0,a.RGBA,s&&m!==""?a.HALF_FLOAT:a.UNSIGNED_BYTE,null),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE)),x(m),n.set(m,A),A}function x(m){const w=n.get(m);w&&(a.deleteTexture(w),n.delete(m))}k("");async function y(m,w){const A=performance.now(),E=a.createProgram(),q=ha[m]||0,K=(m==="points"?[Ui,Ki]:[Bi,Oi(["galaxy","post"].includes(m)?w:Fi(w),q)]).map((N,ce)=>{const se=a.createShader(ce?a.FRAGMENT_SHADER:a.VERTEX_SHADER);return a.shaderSource(se,N),a.compileShader(se),a.attachShader(E,se),se});if(a.linkProgram(E),o)for(;!a.getProgramParameter(E,o.COMPLETION_STATUS_KHR)&&!a.isContextLost();)await new Promise(N=>setTimeout(N,12));if(!a.getProgramParameter(E,a.LINK_STATUS))throw Error(m+" "+a.getProgramInfoLog(E)+" "+K.map(N=>a.getShaderInfoLog(N)).join(" "));for(const N of K)a.deleteShader(N);a.useProgram(E);for(let N=0;N<q;N++)a.uniform1i(a.getUniformLocation(E,"tex"+N),N);i.set(m,E),c[m]=performance.now()-A}function v(m,w,A){const E=i.get(m);if(E){a.useProgram(E),a.bufferSubData(a.UNIFORM_BUFFER,0,w);for(let q=0;q<ha[m];q++)a.activeTexture(a.TEXTURE0+q),a.bindTexture(a.TEXTURE_2D,n.get(A[q])||n.get(""));a.drawArrays(a.TRIANGLES,0,3)}}function T(m){if(a.bindFramebuffer(a.FRAMEBUFFER,H),e.width!==f||e.height!==g){if(f=e.width,g=e.height,a.viewport(0,0,f,g),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,k("background"),0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE&&(s=!1,a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,k("background"),0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE))throw Error("Не удалось создать буфер кадра");if(m.reuse=!1,a.bindFramebuffer(a.FRAMEBUFFER,M),a.framebufferTexture2D(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,k("scene"),0),a.checkFramebufferStatus(a.FRAMEBUFFER)!==a.FRAMEBUFFER_COMPLETE)throw Error("Недостаточно памяти для кадра");a.bindFramebuffer(a.FRAMEBUFFER,H)}if(m.reuse||(a.disable(a.BLEND),v("galaxy",m.galaxy,[m.galaxy[19]>512?"disk":"coarse","ism"]),a.enable(a.BLEND),p&&(a.blendFunc(a.ONE,a.ONE),a.bindVertexArray(u),a.useProgram(i.get("points")),a.bufferSubData(a.UNIFORM_BUFFER,0,m.points),a.drawArrays(a.POINTS,0,p),a.bindVertexArray(null))),m.bodies.length){a.bindFramebuffer(a.DRAW_FRAMEBUFFER,M),a.blitFramebuffer(0,0,f,g,0,0,f,g,a.COLOR_BUFFER_BIT,a.NEAREST),a.enable(a.BLEND),a.blendFunc(a.ONE,a.ONE_MINUS_SRC_ALPHA);for(const w of m.bodies)v(w.pass,w.u,w.maps)}a.disable(a.BLEND),a.bindFramebuffer(a.FRAMEBUFFER,null),m.post[7]=0,v("post",m.post,[m.bodies.length?"scene":"background"]),a.getError()===a.OUT_OF_MEMORY&&t("Недостаточно видеопамяти")}return{api:s?"WebGL 2 · HDR":"WebGL 2 · SDR",prepare:y,compile:c,render:T,texture:k,drop:x,upload(m){p=m.length/8,a.bindBuffer(a.ARRAY_BUFFER,l),a.bufferData(a.ARRAY_BUFFER,m,a.STATIC_DRAW)}}}async function $i(e,t,a){const s=await t.requestDevice(),o=s.queue,i=navigator.gpu.getPreferredCanvasFormat(),n=e.getContext("webgpu");n.configure({device:s,format:i,alphaMode:"opaque"}),s.lost.then(S=>a(S.reason+" "+S.message)),s.onuncapturederror=S=>a(S.error.message);const c="rgba16float",d={},l=s.createShaderModule({code:Gs}),u=new Map,p=new Map,f=new Map,g=new Map,M=s.createSampler({addressModeU:"repeat",magFilter:"linear",minFilter:"linear",mipmapFilter:"linear"}),H=s.createSampler({magFilter:"linear",minFilter:"linear"}),k=s.createShaderModule({code:Gs.replace("fn main","fn vertex")+`
 @group(0) @binding(0) var tex:texture_2d<f32>;
 @group(0) @binding(1) var sm:sampler;
 @fragment fn m(in:Out) -> @location(0) vec4f {return textureSample(tex,sm,vec2f(in.uv.x,1.-in.uv.y));}`}),x=s.createRenderPipeline({layout:"auto",vertex:{module:k,entryPoint:"vertex"},fragment:{module:k,entryPoint:"m",targets:[{format:"rgba8unorm"}]}}),y=await s.createComputePipelineAsync({layout:"auto",compute:{module:s.createShaderModule({code:Vi})}}),v=Array.from({length:18},()=>s.createBuffer({size:512,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}));let T,b,m,w=0,A=0;const E=s.createBuffer({size:16,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.INDIRECT|GPUBufferUsage.COPY_DST}),q=new Uint32Array([4,0,0,0]);function re(S){p.get(S)?.destroy(),p.delete(S),f.delete(S),g.clear()}function K(S,de){re(S);const oe=[de?.width||1,de?.height||1],te=1+Math.floor(Math.log2(Math.max(...oe))),ue=s.createTexture({size:oe,format:"rgba8unorm",mipLevelCount:te,usage:GPUTextureUsage.COPY_DST|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.RENDER_ATTACHMENT});if(de){o.copyExternalImageToTexture({source:de},{texture:ue},oe);const I=s.createCommandEncoder();for(let J=1;J<te;J++){const We=I.beginRenderPass({colorAttachments:[{view:ue.createView({baseMipLevel:J,mipLevelCount:1}),loadOp:"clear",storeOp:"store"}]});We.setPipeline(x),We.setBindGroup(0,s.createBindGroup({layout:x.getBindGroupLayout(0),entries:[{binding:0,resource:ue.createView({baseMipLevel:J-1,mipLevelCount:1})},{binding:1,resource:H}]})),We.draw(3),We.end()}o.submit([I.finish()])}p.set(S,ue),f.set(S,ue.createView())}K("");async function N(S){const de=performance.now(),oe=S==="points",te=oe?ji:await(await fetch("./gpu/"+S+".wgsl")).text(),ue=s.createShaderModule({code:te,label:S}),I={srcFactor:"one",dstFactor:oe?"one":"one-minus-src-alpha"},J=await s.createRenderPipelineAsync({label:S,layout:"auto",primitive:{topology:oe?"triangle-strip":"triangle-list"},vertex:oe?{module:ue,entryPoint:"vertex",buffers:[{arrayStride:32,stepMode:"instance",attributes:[{format:"float32x4",offset:0,shaderLocation:0},{format:"float32x4",offset:16,shaderLocation:1}]}]}:{module:l,entryPoint:"main"},fragment:{module:ue,entryPoint:oe?"fragment":"main",targets:[{format:S==="post"?i:c,blend:S==="galaxy"||S==="post"?void 0:{color:I,alpha:I}}]}});u.set(S,J),d[S]=performance.now()-de}let ce=0,se=0;function Mt(S){if(ce!==e.width||se!==e.height){ce=e.width,se=e.height,S.reuse=!1;for(const I of["background","scene"]){re(I);const J=s.createTexture({format:c,size:[ce,se],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_SRC|GPUTextureUsage.COPY_DST});p.set(I,J),f.set(I,J.createView())}}const de=s.createCommandEncoder();if(w&&!S.reuse){S.points[3]=w,o.writeBuffer(v[1],0,S.points),o.writeBuffer(E,0,q);const I=de.beginComputePass();I.setPipeline(y),I.setBindGroup(0,T),I.dispatchWorkgroups(Math.ceil(w/128)),I.end()}function oe(I,J="clear"){return de.beginRenderPass({colorAttachments:[{view:I,loadOp:J,storeOp:"store"}]})}let te;function ue(I,J,We,it){const Ma=u.get(I);if(!Ma||!v[it])return;it!==1&&o.writeBuffer(v[it],0,J);const Rs=it+I+We.join(";");let jt=g.get(Rs);if(!jt){const ka=[{binding:0,resource:{buffer:v[it]}}];if(ha[I]){ka.push({binding:1,resource:I==="post"?H:M});for(let _t=0;_t<ha[I];_t++)ka.push({binding:2+_t,resource:f.get(We[_t])||f.get("")})}jt=s.createBindGroup({layout:Ma.getBindGroupLayout(0),entries:ka}),g.set(Rs,jt)}te.setPipeline(Ma),te.setBindGroup(0,jt),it===1?(te.setVertexBuffer(0,m),te.drawIndirect(E,0)):te.draw(3)}if(S.reuse||(te=oe(f.get("background")),ue("galaxy",S.galaxy,[S.galaxy[19]>512?"disk":"coarse","ism"],0),w&&ue("points",S.points,[],1),te.end()),S.bodies.length){de.copyTextureToTexture({texture:p.get("background")},{texture:p.get("scene")},[ce,se]),te=oe(f.get("scene"),"load");let I=3;for(const J of S.bodies)ue(J.pass,J.u,J.maps,I++);te.end()}te=oe(n.getCurrentTexture().createView()),S.post[7]=1,ue("post",S.post,[S.bodies.length?"scene":"background"],2),te.end(),o.submit([de.finish()])}return{api:"WebGPU · HDR",compile:d,render:Mt,texture:K,drop:re,prepare:N,upload(S){w=S.length/8,A<w&&(b?.destroy(),m?.destroy(),A=Math.ceil(w/16384)*16384,b=s.createBuffer({size:A*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST}),m=s.createBuffer({size:A*32,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.VERTEX}),T=s.createBindGroup({layout:y.getBindGroupLayout(0),entries:[v[1],b,m,E].map((de,oe)=>({binding:oe,resource:{buffer:de}}))})),w&&o.writeBuffer(b,0,S)}}}async function Zi(e){await Promise.all([e.prepare("galaxy",Yi),e.prepare("points",""),e.prepare("post",Wi)])}const Qi=`
float terrain(vec3 n,float lod){
 vec2 uv=uvMap(n);
 if(K==1&&FIELDS)return textureLod(tex2,uv,lod).r*(6.4/6371.);
 if(K==2&&u[7].y>2.)return (textureLod(tex1,uv,lod).r*20.-10.)/1737.4;
 if(K==3&&TX)return (textureLod(tex0,uv,lod).r*30.-8.5)/3389.5;
 return 0.;
}
float craters(vec3 p){
 // One impact centre per lattice cell; relief vanishes before cell boundaries.
 vec3 i=floor(p);
 float seed=pHash(i);
 vec3 centre=.5+.24*(vec3(seed,pHash(i+11.7),pHash(i+5.1))-.5);
 float r=length(fract(p)-centre)/(.13+.15*seed);
 return (-.72*(1.-smoothstep(.15,.92,r))+.33*gauss((r-.96)*10.)+.17*gauss(9.*r))*(1.-smoothstep(1.05,1.3,r));
}
float roughHeight(vec3 n,float lod,float w){
 float h=terrain(n,lod);
 vec3 p=n+SEED;
 float detail=smoothstep(.00045,.006,max(.006-w,0.));
 if(K==1||K==2||K==3){
   if(detail>0.)h+=detail*(noise3(p*660.)-.5)*.000036;
   if(K==2&&w<.001)h+=craters(p*374.)*.00011;
 }else{
   float ridge=1.-abs(noise3(p*31.)*2.-1.);
   h=.0016*ridge+.00085*noise3(p*88.)+.00026*noise3(p*277.);
   if(K!=17&&K!=15&&K!=20){
     h+=craters(32.*p)*.0032+craters(114.*p)*.0013;
     if(detail>0.)h+=craters(361.*p)*.00048*detail;
   }
 }
 return h;
}
vec3 microNormal(vec3 n,vec3 normal,float lod,float w){
 if(DETAIL<.12||w>.04)return normal;
 vec3 t=normalize(cross(abs(n.z)>.9?vec3(0.,1.,0.):vec3(0.,0.,1.),n));
 vec3 b=cross(n,t);
 float stepLen=max(.00016,w*.61);
 float h=roughHeight(n,lod,w);
 vec2 grad=(vec2(roughHeight(normalize(n+stepLen*t),lod,w),roughHeight(normalize(n+stepLen*b),lod,w))-h)/stepLen;
 float scale=K==1?1.7:K==2?1.65:K==3?1.5:.85;
 grad=clamp(grad,vec2(-.73),vec2(.73));
 return normalize(normal-scale*(grad.x*t+grad.y*b)*(1.-smoothstep(.001,.03,w))*min(1.,DETAIL*1.6));
}
float cloud(vec3 n,float lod){
 vec3 wind=rotateZ(n,.094*sin(TDAY+n.z*5.)+.16*sin(TM+3.*n.z));
 float layer=textureLod(tex2,uvMap(wind),max(.0,lod-.25)).b;
 float mist=fbm(wind*63.+vec3(cos(TDAY),sin(TDAY),sin(TM)));
 float v=layer*(.73+.47*mist)+.14*(mist-.36);
 return smoothstep(.1,.89,v)*.91;
}
vec3 earthSurface(vec3 n,vec3 normal,vec3 N,vec3 dir,float lod,float width,float vis){
 vec2 uv=uvMap(n);
 vec3 albedo=textureLod(tex0,uv,lod).rgb;
 if(u[7].y>2.)albedo=mix(albedo,textureLod(tex1,uv,lod).rgb,WINTER);
 vec3 field=textureLod(tex2,uv,lod).rgb;
 float ocean=smoothstep(.028,.155,albedo.b-albedo.r)*smoothstep(.01,.11,albedo.b-albedo.g);
 ocean=max(ocean,(1.-smoothstep(.0,.015,field.r))*(1.-smoothstep(.0,.17,albedo.r)));
 float sun=dot(normal,S),mu=sat(-dot(normal,dir)),day=sat(dot(N,S));
 albedo=sqrgb(albedo);
 albedo=mix(albedo,max(albedo*vec3(.18,.42,.53),vec3(.002,.016,.042)),ocean);
 float clouds=FIELDS?cloud(n,lod):0.;
 float shadow=clouds;
 if(FIELDS&&SHADOW>.25&&sun>0.)shadow=cloud(normalize(n+.0021*S/max(.12,sun)),lod+.65);
 float spec=max(dot(reflect(dir,normal),S),0.);
 float fresnel=.026+.974*pow(1.-mu,5.);
 float glint=fresnel*(6.*pow(spec,94.)+55.*pow(spec,815.));
 float night=1.-smoothstep(-.19,.04,sun);
 float lit=1.-.78*shadow;
 vec3 dayColor=albedo*(day*lit+.026*sat(sun+.45));
 dayColor+=ocean*glint*vec3(1.,.89,.76)*lit*sat((sun+.02)*7.);
 vec3 city=vec3(1.,.56,.225)*night*pow(smoothstep(.025,.96,field.g),1.25)*(.43+.12*CIN);
 vec3 cloudsRGB=vec3(.96,.977,1.)*(.92*sat(sun+.025)+.011*sat(sun+.4));
 vec3 light=mix(dayColor,cloudsRGB,clouds);
 light*=mix(vec3(1.,.43,.16),vec3(1.),smoothstep(.0,.31,sun));
 // Geomagnetic latitude, not a reconstruction of actual Kp or IMF.
 float pole=abs(dot(n,normalize(vec3(.067,-.147,.987))));
 float ribbon=gauss((pole-.934-.009*sin(TM+uv.x*TAU*8.)-.015*(noise3(n*26.)-.5))/.008);
 float curtains=fbm(n*135.+vec3(0.,0.,cos(THOUR)));
 vec3 aurora=vec3(.015,.129,.068)*ribbon*curtains*night*smoothstep(.22,.74,noise3(n*8.+sin(THOUR)));
 return light*FLUX*vis+city*(1.-clouds*.82)+aurora;
}
vec3 surface(vec3 n,vec3 normal,vec3 dir,float lod,float width,float vis){
 vec3 N=microNormal(n,normal,lod,width);
 if(K==1&&TX)return earthSurface(n,normal,N,dir,lod,width,vis);
 vec2 uv=uvMap(n);
 vec3 p=n+SEED;
 float strata=fbm(6.*p);
 float grains=noise3(p*248.);
 float cracks=abs(fbm(27.*p)-.47);
 vec3 glow=vec3(0.);
 vec3 color=mix(vec3(.081,.067,.059),vec3(.31,.259,.214),strata);
 if(TX&&K!=3){
    color=sqrgb(textureLod(tex0,K==4?cubeUV(n,lod):uv,lod).rgb);
    if(K==2)color*=.77;
 }
 if(K==3||K==16){
    float h=terrain(n,lod);
    // Albedo classes follow the dichotomy in MOLA relief, with seasonal caps.
    float cap=smoothstep(.964,.99,abs(n.z)+n.z*.023*cos(u[15].z)+.036*(strata-.47));
    float sands=smoothstep(-.0012,.0014,h+.0009*(strata-.52));
    color=mix(vec3(.19,.064,.03),vec3(.56,.244,.092),.24+.61*sands);
    color*=.47+strata*(1.+.14*grains);
    color=mix(color,vec3(.79,.81,.82),cap);
 }else if(K==15||K==11){
    float lava=1.-smoothstep(.002,.016,cracks);
    lava*=smoothstep(K==11?.68:.49,.79,strata+.052*sin(THOUR+6.*strata));
    glow=vec3(3.2,.56,.052)*lava;
    if(K==15)color*=.38;
 }else if(K==12){
    color=vec3(.061,.053,.049)*(.59+strata);
 }else if(K==18&&!TX){
    color=vec3(.63,.70,.79)*(.46+strata);
 }else if(K==17||K==20||K==1){
    float land=K==17?0.:smoothstep(.54,.56,strata);
    color=mix(vec3(.008,.04,.095),vec3(.115,.188,.056),land);
    color+=sat(dot(reflect(dir,normal),S))>0.?vec3(.68*pow(sat(dot(reflect(dir,normal),S)),93.)*(1.-land)):vec3(0.);
    color=mix(color,vec3(.75),smoothstep(.61,.86,fbm(n*18.+.03*sin(TM))));
 }
 float day=max(0.,dot(N,S)),mu=max(0.,-dot(dir,N)),sun=dot(normal,S);
 float shadow=smoothstep(-.06,.08,sun);
 if(SHADOW>.48&&sun>0.&&sun<.4&&K<=3){
   float h=terrain(n,lod);
   for(int j=1;j<=4;j++){
     float ds=max(width,.001)*2.*float(j);
     float delta=terrain(normalize(n+S*ds),lod)-h-ds*(sun+ds*.5);
     shadow*=1.-.78*smoothstep(.0,ds*.05,delta);
   }
 }
 // Lommel-Seeliger/Lambert mix gives airless regolith a broad opposition maximum.
 float diffuse=mix(day,day/max(.001,day+mu)*1.38,K==2||K==4?.74:.33);
 color*=mix(.9,1.11,grains);
 color*=1.-.12*(1.-smoothstep(.004,.045,cracks))*DETAIL;
 return color*FLUX*(diffuse*shadow*vis+.0035*CIN)+glow;
}
vec3 weather(vec3 n,vec3 normal,vec3 dir,float lod,float vis){
 float lat=asin(clamp(n.z,-1.,1.));
 float lon=atan(n.y,n.x+1e-8);
 float freq=K==6?35.:K==7?56.:24.;
 float speed=(.04*sin(8.*lat+TM)+.021*cos(freq*lat+TDAY))*cos(lat);
 if(K==5||K==10)speed+=-TDAY;
 vec3 q=rotateZ(n,speed);
 float turbulent=fbm(q*vec3(12.,12.,31.)+vec3(sin(TDAY),cos(TDAY),cos(TM)));
 float band=lat+.017*(turbulent-.5);
 vec3 cloudNormal=normalize(q+vec3(0.,0.,(turbulent-.5)*.012));
 vec3 img=textureLod(tex0,(K==6||K==7)?cubeUV(cloudNormal,lod):uvMap(cloudNormal),lod).rgb;
 vec3 base=vec3(.83,.71,.56);
 float stripes=.5+.5*sin(band*freq+.72*sin(24.*band));
 if(K==8||K==14)base=vec3(.57,.806,.84);
 if(K==9)base=vec3(.394,.613,.888);
 if(K==10)base=vec3(.82,.584,.228);
 if(K==5)base=vec3(.94,.807,.6);
 if(TX)base=mix(base,img,K==10?.41:K==5?.84:.88);
 float detail=fbm(q*vec3(49.,49.,148.)+4.*turbulent);
 if(K==6||K==13){
    // Persistent anticyclone, with an elliptic eye and advected filaments.
    float lonStorm=lon+2.982+.07*sin(TM);
    vec2 delta=vec2(atan(sin(lonStorm),cos(lonStorm))/.151,(lat+.369)/.079);
    float r=length(delta);
    float theta=atan(delta.y,delta.x+1e-6)+6.*exp(-r)-TDAY;
    float swirls=fbm(vec3(r*5.,cos(theta),sin(theta)));
    float w=r+.14*(swirls-.5);
    vec3 spot=mix(vec3(.64,.287,.119),vec3(.97,.64,.37),swirls);
    spot+=.07*sin(w*20.+3.*swirls);
    base=mix(base,spot,.8*(1.-smoothstep(.72,1.15,w)));
    base+=.113*gauss((w-1.11)*8.);
    base*=1.+.11*(stripes-.5)+.22*(turbulent-.5)+.15*(detail-.5);
 }else if(K==7){
    float hexagon=.963+.004*cos(6.*lon);
    base*=1.+.065*(stripes-.5)+.074*(detail-.5)-.24*smoothstep(hexagon-.008,hexagon+.01,n.z);
 }else if(K==9||K==8||K==14){
    float cloud=smoothstep(.66,.88,turbulent+.23*stripes);
    base=mix(base,vec3(.929,.975,1.),cloud*(K==8?.12:.35));
    base*=.98+.04*stripes;
 }else base*=.84+.28*turbulent;
 float sun=sat(dot(normal,S));
 float mu=sat(-dot(normal,dir));
 float forward=pow(sat(dot(dir,S)),6.);
 float depth=1.+.22*(detail-.5)*smoothstep(.0,.4,sun);
 vec3 c=sqrgb(base)*depth*sun*(.68+.21*mu+.08*forward);
 return FLUX*(c*vis+.002*CIN*sqrgb(base));
}
`,e1=`
// Project the solar disk and each blocker into a plane perpendicular to S.
// The small-angle overlap formula distinguishes total, partial and annular eclipses.
float eclipse(vec3 p){
 float light=1.;
 for(int i=0;i<15;i++){
   if(float(i)>=u[16].x)break;
   vec4 block=u[17+i];
   vec3 delta=block.xyz-p;
   float t=dot(delta,S);
   if(t<=0.)continue;
   float radius=max(t*u[16].y,1.e-7);
   float b=block.w/radius;
   float d=length(cross(delta,S))/radius;
   if(d>=1.+b)continue;
   if(d<=abs(1.-b))light*=1.-min(1.,b*b);
   else {
     float cs=clamp((1.+d*d-b*b)/(2.*d),-1.,1.);
     float cb=clamp((d*d+b*b-1.)/(2.*d*b),-1.,1.);
     light*=sat(1.-(acos(cs)+b*b*acos(cb)-d*sqrt(max(0.,1.-cs*cs)))/PI);
   }
 }
 return light;
}
float rangeMask(float r,float inner,float outer,float width){
 return smoothstep(inner-width,inner+width,r)*(1.-smoothstep(outer-width,outer+width,r));
}
float ringDepth(float r,float width){
 float w=max(width,.00005);
 float rr=r*RKM;
 if(K==8){
   return .58*rangeMask(rr,51090.,51190.,w*RKM)+.38*rangeMask(rr,48300.,48360.,w*RKM)+.18*rangeMask(rr,45650.,45700.,w*RKM);
 }
 if(K==9)return .048*rangeMask(rr,62870.,63000.,w*RKM)+.009*rangeMask(rr,53000.,57200.,w*RKM);
 if(K==6)return .000009*rangeMask(rr,122500.,129000.,w*RKM);
 if(K==19)return .37*rangeMask(rr,2252.,2322.,w*RKM);
 if(K!=7)return 0.;
 // Distances from Saturn's centre in km. Keep ring gaps between different LODs.
 float x=rr*.001;
 float m=w*RKM*.001;
 float mainC=.162*rangeMask(x,74.658,91.975,m);
 float mainB=1.56*rangeMask(x,91.975,117.507,m);
 float mainA=.668*rangeMask(x,122.34,136.78,m);
 float dust=.045*rangeMask(x,117.507,122.34,m);
 float fine=.19*sin(x*2.83)+.115*sin(x*7.31);
 if(m<.35)fine+=(.18*sin(x*17.82)+.23*sin(x*38.1)+.19*sin(x*109.3))*(1.-smoothstep(.01,.35,m));
 float tau=(mainC+mainB+mainA+dust)*max(.21,1.+fine+.17*cos(x*.61));
 tau*=1.-rangeMask(x,133.41,133.735,m);
 tau*=1.-rangeMask(x,136.487,136.529,m);
 return tau+.121*rangeMask(x,139.826,139.932,m);
}
float ringShadow(vec3 p,float w){
 if((K!=7&&K!=8&&K!=19)||abs(S.z)<.0001||SHADOW<.03)return 1.;
 float t=-p.z/S.z;
 if(t<=0.)return 1.;
 float tau=ringDepth(length((p+t*S).xy),w*(1.-.78*SHADOW));
 return .05+.95*exp(-tau/max(.047,abs(S.z)));
}
vec4 rings(vec3 p,vec3 d,float width){
 float r=length(p.xy);
 if(r>3.32||r<1.01)return vec4(0.);
 float tau=ringDepth(r,width*.72);
 if(tau<.0000001)return vec4(0.);
 float particle=smoothstep(0.,1.,sat(1.-width*RKM/1.6));
 // Keplerian angular shear of the particulate texture. Opacity is integrated for distant rays.
 float phase=TDAY*pow(2./r,1.5);
 float grain=noise3(vec3(r*RKM*.67,cos(phase+p.x)*33.,sin(phase+p.y)*33.));
 tau*=mix(1.,.04+2.*smoothstep(.18,.83,grain),particle);
 float mu=max(.004,abs(d.z)),mu0=max(.026,abs(S.z));
 float opacity=1.-exp(-tau/mu);
 float shadow=1.;
 vec3 point=p/AXES,dir=normalize(S/AXES);
 if(dot(point,dir)<0.){
    float dist=length(cross(point,dir));
    shadow=mix(.035,1.,smoothstep(.981,1.014,dist));
 }
 float ratio=mu0/(mu0+mu);
 float phaseScatter=.63+.31*sq(dot(d,S))+.42*pow(sat(dot(d,S)),6.);
 float transmission=d.z*S.z>0.?exp(-.51*tau/mu0):1.;
 float albedo=sat(.39+.32*tau+.15*grain);
 vec3 color=vec3(.86,.766,.63)*albedo;
 if(K==8||K==9)color*=.18;
 if(K==19)color*=.43;
 vec3 light=color*phaseScatter*(.07+.95*ratio)*shadow*transmission;
 return vec4(FLUX*opacity*light,opacity);
}
vec4 atmosphere(vec3 o,vec3 d,float surfaceT){
 if(!(K==1||K==3||K==5||(K>=6&&K<=10)||K==13||K==14||K==16||K==17||K==20))return vec4(0.);
 float H=.00129;
 // Zenith optical depths in three bands. Heights normalized to mean radius.
 vec3 beta=vec3(.044,.103,.247);
 float haze=.021;
 vec3 aerosol=vec3(1.,.986,.93);
 if(K==3||K==16){H=.0032;beta=vec3(.002,.003,.006);haze=.129;aerosol=vec3(.94,.52,.275);}
 else if(K==5||K==10){H=K==10?.007:.0019;beta=vec3(.024,.043,.061);haze=.196;aerosol=vec3(.997,.75,.41);}
 else if(K>=6&&K<=9||K==13||K==14){
   H=(K==6||K==7||K==13)?.00069:.0011;
   beta=vec3(.014,.028,.065);haze=.012;
 }
 vec2 shell=hitSphere(o,d,1.+8.*H);
 float fromD=max(0.,shell.x),toD=min(surfaceT,shell.y);
 if(fromD>=toD)return vec4(0.);
 int samples=3+int(10.*AIR+.5);
 float delta=(toD-fromD)/float(samples);
 vec3 col=vec3(0.),through=vec3(1.);
 float angle=dot(normalize(d),normalize(S));
 float g=.72,ray=.75*(1.+sq(angle)),mie=(1.-g*g)/pow(max(1.+sq(g)-2.*g*angle,.001),1.5);
 for(int j=0;j<13;j++){
   if(j>=samples)break;
   vec3 p=o+d*(fromD+(float(j)+.5)*delta);
   float height=max(0.,length(p)-1.);
   float mu=dot(normalize(p),S);
   float density=exp(-height/H),cloudDust=exp(-height/(.5*H));
   float shadow=smoothstep(-.013,.018,mu+sqrt(2.*height));
   vec3 rb=beta*density,mb=vec3(2.*haze*cloudDust);
   vec3 optical=(rb+mb)*(delta/H);
   vec3 scatter=(rb*ray+mb*mie*aerosol)/max(rb+mb,vec3(.0000001));
   float slant=1./sqrt(sq(max(0.,mu))+1.68*H);
   vec3 sunTr=exp(-(rb+.5*mb)*slant);
   vec3 trans=exp(-optical);
   vec3 illumination=scatter*sunTr*shadow*.32;
   if(AIR>.52)illumination+=.07*beta*sat(.3+mu)*density;
   col+=through*illumination*(1.-trans);
   through*=trans;
 }
 float opacity=sat(1.-dot(through,vec3(.25,.55,.2)));
 if(surfaceT<1e6)opacity*=.53;
 return vec4(col*FLUX,opacity);
}
`,Fs={earth:1,moon:2,mars:3,mercury:4,venus:5,jupiter:6,saturn:7,uranus:8,neptune:9,titan:10,io:11,gas:13,ice:14,lava:15,desert:16,ocean:17,europa:18,enceladus:18,triton:18,haumea:19,pluto:18,earthlike:20},t1=[];function Kt(e){return Te[e.id]??t1}function qe(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}const a1={earth:[6378.1366,6378.1366,6356.752],mars:[3396.19,3396.19,3376.2],jupiter:[71492,71492,66854],saturn:[60268,60268,54364],uranus:[25559,25559,24973],neptune:[24764,24764,24341],haumea:[1161,852,513],phobos:[13,11.4,9.1],deimos:[7.8,6,5.1],ceres:[482,482,446],vesta:[286.3,278.6,223.2],halley:[7.5,4,4],encke:[3,2,2],churyumov:[2.15,1.3,1.3]};function s1(e,t){const a=e.body,s=e.jd-2451545,o=Fs[a.id]??(a.kind==="comet"?12:Fs[a.subtype??""]??(a.radius>45e3?13:a.radius>21e3?14:0)),[i,n,c]=xo(a,e.jd),d=a1[a.id],l=a.radius,u=o===13?.93:o===14?.98:1;let p=5;for(let x=0;x<a.id.length;x++)p=(p*31+a.id.charCodeAt(x))%8123;const f=x=>s%x/x*2*Math.PI,g=e.quality,M=Math.max(1e-8,e.sunFlux),H=M**(e.cinematic?.055:.23);t.set([o,g.detail,g.air,g.shadows,...i,f(4),...n,f(58),...c,f(.67),qe(i,e.sunDir),qe(n,e.sunDir),qe(c,e.sunDir),Math.min(3,H),d?d[0]/l:1,d?d[1]/l:1,d?d[2]/l:u,l,.5+.5*Math.cos(f(365.2422)-.24),p/103,e.cinematic?1:0,e.band,g.aa,Math.min(1,M),f(365.2422),a.temp??230],32);let k=0;if(g.shadows>.15){const x=hi(a);if(x.length){const y=xt(a,e.jd),v=695700/Math.max(1,Math.hypot(...y));for(const T of x){const b=xt(T,e.jd),m=[b[0]-y[0],b[1]-y[1],b[2]-y[2]],w=qe(m,e.sunDir);if(w<0)continue;const A=1.1*l+w*v+T.radius;if(!(qe(m,m)-w*w>A*A)&&(t.set([qe(m,i)/l,qe(m,n)/l,qe(m,c)/l,T.radius/l],68+k*4),k++,k===15))break}t[65]=v}}t[64]=k}const o1=`
const float PI=3.141592653589793;
const float TAU=6.283185307179586;
#define K int(u[8].x+0.1)
#define DETAIL u[8].y
#define AIR u[8].z
#define SHADOW u[8].w
#define TDAY u[9].w
#define TM u[10].w
#define THOUR u[11].w
#define S u[12].xyz
#define FLUX u[12].w
#define AXES u[13].xyz
#define RKM u[13].w
#define WINTER u[14].x
#define SEED u[14].y
#define CIN u[14].z
#define BAND u[14].w
#define PIX max(1.,u[0].w)
#define TX (u[7].x>2.)
#define FIELDS (u[7].z>2.)
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float gauss(float x){return exp(-x*x);}
float pHash(vec3 p){
 p=fract(p*vec3(.1031,.103,.0973));
 p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
float noise3(vec3 p){
 vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
 vec3 a=vec3(1.,0.,0.);
 return mix(mix(mix(pHash(i),pHash(i+a),f.x),mix(pHash(i+a.yxz),pHash(i+a.xxy),f.x),f.y),
            mix(mix(pHash(i+a.yyx),pHash(i+a.xyx),f.x),mix(pHash(i+a.yxx),pHash(i+1.),f.x),f.y),f.z);
}
float fbm(vec3 p){
 float w=.52,v=0.;
 for(int i=0;i<5;i++){
   v+=w*noise3(p);
   p=2.037*p.yzx+13.29;
   w*=.49;
   if(i==2&&DETAIL<.5)break;
 }
 return v;
}
vec2 uvMap(vec3 n){
 return vec2(atan(n.y,n.x+1e-9)/TAU+.5,.5-asin(clamp(n.z,-1.,1.))/PI);
}
vec3 rotateZ(vec3 p,float w){
 float c=cos(w),s=sin(w);
 return vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z);
}
vec2 cubeUV(vec3 p,float lod){
 vec3 v=p/max(max(abs(p.x),abs(p.y)),abs(p.z));
 vec2 tile=vec2(0.,1.);
 vec2 d=vec2(0.);
 if(abs(v.z)>.999999){tile=v.z>0.?vec2(2.,0.):vec2(0.,2.);d=vec2(v.y,v.x)*v.z;}
 else if(abs(v.x)>.999999){tile.x=v.x>0.?2.:0.;d=vec2(v.y*v.x,-v.z);}
 else {tile.x=v.y>0.?3.:1.;d=vec2(-v.x*v.y,-v.z);}
 float limit=.5-min(.45,exp2(lod)*3.3/max(u[7].x,32.));
 return (tile+.5+clamp(atan(d)*(.5/.78539816),vec2(-limit),vec2(limit)))/vec2(4.,3.);
}
vec3 sqrgb(vec3 rgb){return rgb*rgb;}
vec3 local(vec3 p){return vec3(dot(p,u[9].xyz),dot(p,u[10].xyz),dot(p,u[11].xyz));}
vec2 hitSphere(vec3 o,vec3 d,float r){
 // Perpendicular distance via cross product avoids subtracting two large squared lengths.
 float inv=1./dot(d,d);
 float m=-dot(o,d)*inv;
 vec3 q=cross(o,d);
 float det=r*r-dot(q,q)*inv;
 if(det<0.)return vec2(1e8,-1.);
 float h=sqrt(det*inv);
 return vec2(m-h,m+h);
}
`+Qi+e1+`
vec4 renderBody(vec3 ro,vec3 rd){
 vec3 origin=local(ro),dir=normalize(local(rd));
 vec3 o=origin/AXES,d=dir/AXES;
 vec2 hit=hitSphere(o,d,1.);
 bool solid=hit.x>0.&&hit.y>0.;
 float t=solid?hit.x:1e7;
 vec4 scene=vec4(0.);
 float filterWidth=clamp(1.15/PIX,.000001,.04);
 if(solid){
   vec3 p=o+t*d;
   float mu=max(0.,-dot(d,p));
   float width=max(.0000005,t/u[0].z)/sqrt(max(.025,mu));
   float lod=max(0.,log2(max(u[7].x,64.)*width/TAU));
   if((K==1||K==2||K==3)&&DETAIL>.12){
     // Ray-height refinement in ellipsoid space; bounded at grazing angles.
     int limit=DETAIL>.7?4:2;
     for(int i=0;i<4;i++){
       if(i>=limit)break;
       float h=terrain(normalize(p),lod);
       vec2 section=hitSphere(o,d,1.+h);
       if(section.y<0.)break;
       float t1=max(.0000001,section.x);
       if(abs(t1-t)<.1*width)break;
       t=t1;
       p=o+d*t;
     }
   }
   vec3 n=normalize(p),normal=normalize(n/AXES);
   float vis=ringShadow(p*AXES,filterWidth)*eclipse(p*AXES);
   vec3 outColor;
   if(K==5||(K>=6&&K<=10)||K==13||K==14)outColor=weather(n,normal,dir,lod,vis);
   else outColor=surface(n,normal,dir,lod,width,vis);
   scene=vec4(outColor,1.);
 }
 vec4 sky=atmosphere(o,d,t);
 scene=sky+(1.-sky.a)*scene;
 if(K==6||K==7||K==8||K==9||K==19){
   float tr=-origin.z/((abs(dir.z)<1e-7)?1e-7:dir.z);
   if(tr>0.&&tr<t){
     vec4 ring=rings(origin+tr*dir,dir,max(.0000001,tr/u[0].z));
     scene=ring+(1.-ring.a)*scene;
   }
 }
 if(K==12){
   float q=max(0.,-dot(o,d)/dot(d,d));
   vec3 p=o+q*d;
   vec3 axis=normalize(-S/AXES);
   vec3 delta=p-axis*max(dot(p,axis),0.);
   float len=length(p);
   float opacity=u[15].y*(.17*exp(-.56*len)+.22*exp(-.15*len-1.6*length(delta)));
   scene.rgb+=opacity*vec3(.58,.8,.93);
   scene.a=max(scene.a,opacity);
 }
 if(BAND>.5){
   float b=dot(scene.rgb,vec3(.23,.66,.11));
   if(BAND<1.5)scene.rgb=vec3(1.3,.57,.23)*(b+.03*scene.a*clamp(u[15].w/300.,0.,2.));
   else if(BAND<2.5)scene.rgb=vec3(.52,.58,1.)*b;
   else if(BAND<4.5)scene.rgb=vec3(.55,.75,1.)*b*.24;
   else if(BAND<5.5)scene.rgb=vec3(.8,.33,.13)*sqrt(max(b,0.))*.5;
   else scene.rgb=vec3(b);
 }
 return max(vec4(0.),scene);
}
`,ys=`
float hash31(vec3 p) {
  vec3 q = fract(p*vec3(.1031,.1030,.0973));
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
vec3 hash33(vec3 p) {
  vec3 q = fract(p*vec3(.1031,.1030,.0973));
  q += dot(q,q.yxz+33.33);
  return fract((q.xxy+q.yxx)*q.zyx);
}
float noise3(vec3 p) {
  vec3 i=floor(p),f=fract(p);
  vec3 w=f*f*(3.-2.*f);
  vec4 a=vec4(hash31(i),hash31(i+vec3(1,0,0)),hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)));
  vec4 b=vec4(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),hash31(i+vec3(0,1,1)),hash31(i+vec3(1)));
  vec4 c=mix(a,b,w.z);
  return mix(mix(c.x,c.y,w.x),mix(c.z,c.w,w.x),w.y);
}
float sq(float a){return a*a;}
float sat(float a){return clamp(a,0.,1.);}
vec3 twist(vec3 p) {
  return vec3(.8*p.y+.6*p.z,-.8*p.x+.36*p.y-.48*p.z,-.6*p.x-.48*p.y+.64*p.z);
}
vec3 spinZ(vec3 v,float a){
  float c=cos(a),s=sin(a);
  return vec3(c*v.x-s*v.y,s*v.x+c*v.y,v.z);
}
`,i1=["hii","orion","horse","eagle","pillars","carina","crab","ring","helix"];function n1(e){const t=e.subtype||"",a=i1.indexOf(t);if(a>=0)return a;const s=e.id+" "+e.name;return/orion|ориона|\bm42\b/i.test(s)?1:/horse|конская|b33/i.test(s)?2:/столпы|pillar/i.test(s)?4:/eagle|ор[ёе]л|\bm16\b/i.test(s)?3:/carina|киля/i.test(s)?5:/crab|краб|\bm1\b/i.test(s)?6:/ring|кольцо|\bm57\b/i.test(s)?7:/helix|улитка|7293/i.test(s)?8:0}const Os=new WeakMap;function r1(e,t){let a=Os.get(e.body);if(!a){let s=0;for(const o of e.body.id)s=Math.imul(s,31)+o.charCodeAt(0)|0;a={kind:n1(e.body),seed:Math.abs(s%997)/32},Os.set(e.body,a)}t[32]=a.kind,t[33]=a.seed,t[34]=e.band,t[35]=e.cinematic?1:0,t[36]=Math.max(8,Math.min(128,e.quality.steps)),t[37]=e.quality.nebula,t[38]=e.quality.shadows,t[39]=e.quality.aa}const c1=ys+`
float gauss(float v,float width){return exp(-sq(v/width));}
float ball(vec3 p,float radius){return exp(-dot(p,p)/(radius*radius));}
float segment(vec3 p,vec3 a,vec3 b,float ra,float rb) {
  vec3 d=b-a;
  float t=sat(dot(p-a,d)/dot(d,d));
  return length(p-a-d*t)-mix(ra,rb,t);
}

vec3 turbulence(vec3 p,float seed,float quality){
  vec3 q=p*3.35+seed;
  float n=noise3(q)-.5;
  q=twist(q)*2.09+n*.83;
  float f=noise3(q)-.5;
  q=twist(q)*2.01+f;
  float g=noise3(q)-.5;
  q=twist(q)*2.18;
  float h=(quality>.14?noise3(q)-.5:0.);
  q=twist(q)*2.22;
  float j=quality>.4?noise3(q)-.5:0.;
  float k=quality>.73?noise3(twist(q)*2.03)-.5:0.;
  return vec3(.54*n+.29*f+.16*g+.098*h+.056*j+.031*k, f+.41*h+.21*k, g+.56*j+.43*h);
}

// Returns weighted emission coefficients (H-rich, high excitation, continuum)
// and opacity per R along the ray. The templates use soft boundaries throughout.
vec4 planetary(vec3 p,vec3 f,float kind){
  bool helix=kind>7.5;
  vec3 x=p;
  x.yz=vec2(.855*p.y-.519*p.z,.519*p.y+.855*p.z);
  x.xy=vec2(.956*x.x+.293*x.y,.956*x.y-.293*x.x);
  float radial=length(x.yz*vec2(1.,helix?1.09:1.32));
  float radius=helix?.61:.55;
  float shell=radial-radius+.72*sq(x.x)+.176*f.x+.036*f.y;
  float ring=gauss(shell,.11)*gauss(x.x,.36);
  float warm=gauss(shell-.125,.059)*gauss(x.x,.31);
  float inner=gauss(shell+.116,.15)*gauss(x.x,.35);
  float clumps=max(.04,.77+2.7*f.y+1.5*f.z);
  float streaks=noise3(normalize(x+vec3(.00001))*54.+f.x);
  float knots=pow(sat(streaks+.07),5.)*ring;
  float outer=gauss(shell-.294,.04)*gauss(x.x,.36);
  if(helix){
    warm*=1.28;
    float innerShell=gauss(radial-.36+f.x*.11,.068)*gauss(x.x+.06,.4);
    inner+=.73*innerShell;
    knots+=.8*innerShell*streaks;
  }
  float cavity=ball(p,.37);
  return vec4((1.09*warm+.15*ring+.15*outer)*clumps+.52*knots,
    (.56*ring+.35*inner)*(.34+.68*clumps),.084*cavity+.054*inner,.27*ring+knots*3.6);
}

vec4 remnant(vec3 p,vec3 f){
  vec3 x=p;
  x.yz=vec2(.868*p.y-.497*p.z,.497*p.y+.868*p.z);
  float r=length(x*vec3(1.38,1.14,1.51));
  float envelope=gauss(r-.78+f.x*.42,.16);
  float strand=abs(f.x+.098*f.y);
  float threads=(1.74*gauss(strand,.041)+.42*gauss(f.y+.08*f.z,.046))*envelope*max(.07,.7+1.9*f.y+f.z);
  float silk=gauss(r-.89+f.x*.47,.041)*max(.03,.31+f.y+f.z);
  float core=gauss(r,.48);
  float equatorial=length(x.xy*vec2(.84,1.));
  float torus=gauss(equatorial-.14,.052)*gauss(x.z,.042);
  float jet=gauss(equatorial,.04)*gauss(x.z,.35);
  return vec4(.64*threads+silk*.94,.103*envelope*max(.05,.81+f.z)+.12*threads,
    .29*core+1.3*torus+.39*jet,.81*threads);
}

float columns(vec3 p) {
  float one=segment(p,vec3(.018,-.48,-.64),vec3(.05,-.21,.49),.17,.063);
  float two=segment(p,vec3(.16,-.05,-.68),vec3(.12,.11,.24),.135,.059);
  float three=segment(p,vec3(.02,.31,-.68),vec3(-.06,.39,.01),.11,.048);
  float head=segment(p,vec3(.04,-.26,.31),vec3(.01,-.33,.456),.087,.041);
  return min(min(one,two),min(three,head));
}
float horsehead(vec3 p) {
  float bank=p.z+.36+.14*p.y+.66*abs(p.x);
  float neck=segment(p,vec3(.03,.04,-.4),vec3(0.,-.025,.25),.26,.145);
  float brow=segment(p,vec3(-.02,.04,.30),vec3(.017,-.16,.22),.15,.095);
  float nose=segment(p,vec3(.015,-.14,.20),vec3(.015,-.28,.055),.10,.055);
  float ear=segment(p,vec3(.02,.07,.29),vec3(.01,.13,.48),.075,.025);
  return min(min(min(bank,neck),min(brow,nose)),ear);
}

vec4 clouds(vec3 p,vec3 f,float kind,vec3 star,float mu){
  float r=length(p);
  float d=length(star-p);
  float grain=clamp(.99+1.22*f.y+.76*f.z,.12,2.4);
  float cloud=0.,hot=0.,warm=0.,scatterLight=0.,surface=0.;
  float depth=0.;
  if(kind==2. || kind==3. || kind==4.) {
    // Ionization fronts facing an external source, with optically thick H2 cores.
    float shell=kind==2.?horsehead(p):columns(p*(kind==3.?1.62:1.));
    float wd=kind==2.?.26:.27;
    float distance=shell+wd*f.x+.046*f.y+.024*f.z;
    cloud=1.-smoothstep(-.032,.036,distance);
    surface=gauss(distance-.019,.031)*grain;
    float backdrop=gauss(p.x+.33+.66*f.x,.26)*sat(.95-p.y*.46-f.y*.86);
    warm=backdrop*(.09+.83*max(.0,f.x+.32))*(.77+.76*f.y);
    hot=kind==2.?.018*backdrop:.54*backdrop*sat(.92+.67*p.z+f.x);
    warm+=surface*(.37+.7*sat(p.z+.51));
    scatterLight=surface*(kind==2.?.044:.16)*sat(p.z+.64);
    depth=cloud*(9.+11.*grain);
    if(kind==3.) {
      float haze=gauss(r-.63+.49*f.x,.18)*grain;
      hot+=haze*.22;
      warm+=haze*.53;
      depth+=1.2*max(0.,f.y)*haze;
    }
  } else {
    // Cavity opened by a young association. Bright knots follow the ionization front.
    float primary=length((p-star)*vec3(1.24,.94,1.14));
    float cavity=.43-primary+1.26*f.x+.072*f.y;
    if(kind==5.)cavity=max(cavity,.36-length(p-vec3(.09,.49,.28))+.96*f.x);
    float turbulent=.86*f.x+.23*f.y+.09*f.z;
    float ridge=p.z+.23-.38*p.y+.32*p.x+turbulent;
    if(kind==5.)ridge=p.z+.1-.14*p.y+sin(7.*p.y)*.091+turbulent*.69;
    float dark=1.-smoothstep(-.27,.065,ridge);
    float grazing=gauss(ridge-.016,.077);
    float outer=gauss(r-.51,.29);
    float surrounding=smoothstep(.12,.58,r);
    surface=gauss(cavity+.036,.132)*grain;
    cloud=dark*(.4+.68*surrounding)+.66*surrounding*sat(turbulent*2.);
    depth=cloud*(4.4+3.1*grain);
    float excited=gauss(primary,.35)*(.44+.68*grain);
    warm=.46*surface+outer*.079*grain+.36*grazing*grain;
    hot=.31*excited+.19*surface*sat(cavity+.54);
    scatterLight=.19*excited+.045*surrounding*grain;
    // Dense material close to a front absorbs direct light from the source.
    if(kind==5.){
      hot+=.17*sat(p.z+.49)*grain*outer;
      warm+=.56*gauss(ridge,.067)*grain;
    }
  }
  float direct=exp(-cloud*(.62+1.57*d));
  if(u[9].z>.2 && depth>.04){
    vec3 seek=mix(p,star,.19)*5.3+u[8].y;
    float column=max(.0,noise3(seek)-.35);
    if(u[9].z>.66)column+=.67*max(0.,noise3(seek*.72)-.39);
    direct*=exp(-column*(1.+d)*1.6);
  }
  float ion=sat(.092/(.064+d*d));
  float g=.48;
  float phase=(1.-g*g)/pow(max(.002,1.+g*g-2.*g*mu),1.5);
  float reflected=scatterLight*(.6+.41*phase)*(.58+1.9*ion)+.09*surface*ion;
  float center=kind==1.?(.17*gauss(d,.11)+.34*gauss(d,.042)):0.;
  return vec4(warm*direct*(.74+.94*ion),hot*direct*(.68+1.36*ion),
       (reflected+center)*direct,depth);
}

vec3 emission(vec4 v,float kind,float band){
  vec3 hydrogen=vec3(1.,.165,.127);
  vec3 oxygen=vec3(.105,.69,.79);
  vec3 continuum=vec3(.42,.54,1.);
  if(kind==6.)hydrogen=vec3(1.,.31,.088);
  if(kind==4. || kind==5.)hydrogen=vec3(1.,.295,.062);
  if(kind==2.)hydrogen=vec3(.94,.085,.098);
  if(band<.5)return v.x*hydrogen+v.y*oxygen+v.z*continuum;
  if(band<1.5)return vec3(1.,.29,.047)*(.56*v.x+.046*v.w)+vec3(.15,.55,1.)*(v.y+v.z);
  if(band<3.5)return vec3(.09,.48,1.)*(v.x*.53+v.y)+vec3(.76,.38,1.)*v.z;
  if(band<4.5)return vec3(.24,.48,.95)*(v.y+v.z*1.35)*(kind==6.?1.24:.31);
  return vec3(1.,.27,.074)*(.8*v.x+.32*v.y+.018*v.w)+vec3(.38,.57,1.)*v.z;
}

vec4 renderBody(vec3 ro,vec3 rd) {
  float center=-dot(ro,rd);
  vec3 closest=ro+center*rd;
  float impact2=dot(closest,closest);
  if(impact2>=1.)return vec4(0.);
  float halfChord=sqrt(1.-impact2);
  float start=max(0.,center-halfChord);
  float end=center+halfChord;
  if(start>=end)return vec4(0.);
  float kind=u[8].x,seed=u[8].y,band=u[8].z;
  float quality=u[9].y;
  float samples=ceil(u[9].x*mix(.52,1.,quality)*min(1.,(end-start)*.68+.21));
  float stepSize=(end-start)/max(samples,4.);
  vec3 light=vec3(.07,-.04,.04);
  if(kind==2. || kind==3. || kind==4.)light=vec3(-.14,.32,.88);
  if(kind==5.)light=vec3(-.08,-.32,.37);
  if(kind>=6.)light=vec3(0.);
  float T=1.;
  vec3 sum=vec3(0.);
  float jitter=hash31(floor(rd*8192.))-.5;
  float depthToStar=dot(light-ro,rd);
  float starRadius=length(ro+rd*depthToStar-light);
  float starT=1.;
  for(int i=0;i<128;i++) {
    if(float(i)>=samples||T<.008)break;
    float t=start+stepSize*(float(i)+.5+.26*jitter);
    vec3 p=ro+t*rd;
    float falloff=1.-smoothstep(.64,1.,length(p));
    if(falloff<.005)continue;
    vec3 f=turbulence(p,seed,quality);
    falloff*=1.-smoothstep(.48,1.,length(p)+.49*f.x);
    vec4 v=vec4(0.);
    if(kind>6.5)v=planetary(p,f,kind);
    else if(kind==6.)v=remnant(p,f);
    else v=clouds(p,f,kind,light,dot(rd,normalize(light-p+vec3(.000001))));
    v.xyz*=max(.05,.95+f.z*.79+f.y*.51);
    float tau=(max(0.,v.w)+.13)*(band==1.?.22:1.)*stepSize*falloff;
    float transmit=exp(-tau);
    float integral=tau<.0004?1.-.5*tau:(1.-transmit)/tau;
    sum+=T*stepSize*falloff*integral*emission(v,kind,band);
    T*=transmit;
    if(t<depthToStar)starT=T;
  }
  float gain=u[8].w>.5?(kind==6.?1.42:2.16):(band<.5?.24:1.);
  vec3 rgb=sum*gain;
  // Unresolved exciting source, attenuated by the integrated foreground column.
  if(depthToStar>0. && kind!=4. && kind!=2.){
    float px=max(1e-5,depthToStar/u[0].z);
    float source=gauss(starRadius,1.09*px)+.1*gauss(starRadius,px*3.2);
    if(kind==1.){
      source+=.76*gauss(length(ro+rd*depthToStar-light-vec3(0.,.018,.012)),px*1.07);
      source+=.54*gauss(length(ro+rd*depthToStar-light-vec3(0.,-.012,.019)),px);
    }
    rgb+=starT*source*vec3(1.42,1.61,1.96);
  }
  return vec4(max(rgb,vec3(0.)),1.-T);
}
`;function Ne(e,t,a,s){const o=(e-t)*(e<t?a:s);return Math.exp(-.5*o*o)}const l1=Array.from({length:81},(e,t)=>{const a=380+t*5,s=.362*Ne(a,442,.0624,.0374)+1.056*Ne(a,599.8,.0264,.0323)-.065*Ne(a,501.1,.049,.0382),o=.821*Ne(a,568.8,.0213,.0247)+.286*Ne(a,530.9,.0613,.0322),i=1.217*Ne(a,437,.0845,.0278)+.681*Ne(a,459,.0385,.0725);return{x:s,y:o,z:i,invWave:1438776877e-2/a,prefactor:(550/a)**5,blue:Ne(a,388,.013,.012)}});function d1(e,t=0,a=0){const s=Math.max(300,Math.min(1e8,e)),o=Math.max(-.18,Math.min(.45,t*.2))*Math.min(1,6e3/s);let i=0,n=0,c=0;for(const g of l1){const M=g.prefactor*(1-o*g.blue)/Math.expm1(g.invWave/s);i+=M*g.x,n+=M*g.y,c+=M*g.z}const d=Math.max(0,3.2404542*i-1.5371385*n-.4985314*c),l=Math.max(0,-.969266*i+1.8760108*n+.041556*c),u=Math.max(0,.0556434*i-.2040259*n+1.0572252*c),p=Math.max(1e-100,d,l,u),f=-.4*Math.max(0,a);return[d/p*10**(.82*f),l/p*10**f,u/p*10**(1.32*f)]}function $a(e){const t=Math.sin(e)**2;return(14.37-2.33*t-1.56*t*t)*Math.PI/180/86400}const lt=2*Math.PI,Fe=86400,ke=(e,t)=>e%t/t*lt;function u1(e){let t=1779033703;for(let a=0;a<e.length;a++)t=Math.imul(t^e.charCodeAt(a),3432918353);return(t>>>0)/4294967296}const Po={red:[0,930,26,300,.89,1.56,1.1,.69,48],orange:[1,870,24,380,1.02,1.17,.92,.67,33],sun:[2,770,20,490,1,1,1,.62,25.05],white:[3,690,18,670,.38,.14,.53,.44,1.7],blue:[4,142,24,1820,.23,.04,2.1,.39,3.8],giant:[5,23,6,29e4,1.28,.65,1.39,.74,180],redsuper:[6,3.1,2.45,68e5,1.53,.28,2.25,.78,6e3],bluesuper:[7,39,7,64e3,.39,.09,2.8,.47,27],wr:[8,42,9,5200,.47,.03,4.2,.27,4.6],wd:[9,950,18,6,.12,.02,.22,.38,.73],brown:[10,105,6,1700,.29,.12,.31,.52,.33],neutron:[11,60,8,.1,.015,0,.03,.2,6/86400],pulsar:[12,60,8,.1,.015,0,.03,.2,.53/86400],variable:[13,25,5,7e4,1.12,.41,1.6,.69,172]};function f1(e){if(e.id==="sun")return"sun";if(e.subtype&&Object.hasOwn(Po,e.subtype))return e.subtype;const t=e.temp||5772,a=(e.spectral||"").trim().toUpperCase();return/^(PSR|PULSAR)/.test(a)?"pulsar":/^(NS|NEUTRON)/.test(a)||e.radius>0&&e.radius<50?"neutron":/^W/.test(a)?"wr":/^D/.test(a)||e.radius>0&&e.radius<2e4?"wd":/^[LTY]/.test(a)||t<2100?"brown":/\bI(AB|A|B)?\b/.test(a)||e.radius>112*695700?t<7200?"redsuper":"bluesuper":/\bIII?\b/.test(a)||e.radius>4*695700&&t<7e3?"giant":t<3900?"red":t<5250?"orange":t<6900?"sun":t<1e4?"white":"blue"}function p1(e){const t=e.temp||5772,a=d1(t,e.metal),s=u1(e.id),[o,i,n,c,d,l,u,p,f]=Po[f1(e)],g=e.id==="sun",M=g?lt/$a(0):e.rotation?Math.abs(e.rotation)*3600:f*Fe,H=parseFloat(e.facts?.["Период пульсации"]?.replace(",",".")||"")||5,k=(e.mass||28e29)*1485232e-33/Math.max(1,e.radius)/1e3;return{rgb:a,seed:s,temp:t,scale:i,superScale:n,life:c,contrast:d,activity:l,wind:u,limb:p,kind:o,period:M,solar:g,pulsation:H,compactness:k}}const Bs=new WeakMap;function h1(e,t){let a=Bs.get(e.body);a||(a=p1(e.body),Bs.set(e.body,a));const s=e.seconds,{seed:o}=a,i=.72+.28*Math.cos(ke(s-24.8*365.25*Fe,11*365.25*Fe)+(a.solar?0:o*lt)),n=ke(s,a.period)+o*lt;t[32]=a.rgb[0],t[33]=a.rgb[1],t[34]=a.rgb[2],t[35]=a.kind===13?1+.28*Math.sin(ke(s,a.pulsation*Fe))+.09*Math.sin(ke(s,a.pulsation*Fe)*2):1,t[36]=a.scale,t[37]=a.superScale,t[38]=a.contrast,t[39]=a.activity*i,t[40]=n,t[41]=a.solar?1:0,t[42]=o*79,t[43]=e.band,t[44]=e.quality.photosphere,t[45]=e.quality.corona,t[46]=e.cinematic?1:0,t[47]=a.kind,t[48]=ke(s,8*a.life),t[49]=ke(s,5*Fe),t[50]=ke(s,11*Fe),t[51]=ke(s,1e4),t[52]=a.limb,t[53]=a.wind,t[54]=a.temp,t[55]=Math.max(.15,Math.min(.55,a.compactness));for(let c=0;c<6;c++){const d=(c%2===0?1:-1)*(.15+.3*Math.abs(Math.sin(o*39+Math.floor(c/3)*8))),l=$a(d)/$a(0),u=ke(s,a.period/l)+c*lt/3+Math.floor(c/3)*.65+o*lt+.12*Math.sin(c+o),p=56+4*c;t[p]=Math.cos(d)*Math.cos(u),t[p+1]=Math.cos(d)*Math.sin(u),t[p+2]=Math.sin(d),t[p+3]=(.055+.021*Math.sin(o*64+c*9.15))*(a.kind===0?1.52:1)*(.8+.2*Math.cos(c*2.7+ke(s,9*Fe)))}}const m1=ys+`
vec3 stellarAxis(vec3 v){
  if(u[10].y<.5)return v;
  // IAU pole from equatorial RA 286.13, Dec 63.87 degrees in Galactic coordinates.
  return vec3(dot(v,vec3(-.99698286,-.07762201,0.)),dot(v,vec3(.03004123,-.38585182,.92207153)),dot(v,vec3(-.07157304,.91928951,.38701951)));
}

// Distance difference of two cell nuclei. A 3D tessellation cut at the stellar radius
// creates expanding convection cells and darker, narrower intergranular lanes.
float granules(vec3 p,float time,float px) {
  vec3 base=floor(p);
  vec3 v=fract(p)-.5;
  float nearest=10.,second=10.;
  for(int n=0;n<27;n++) {
    vec3 k=vec3(float(n%3),float((n/3)%3),float(n/9))-1.;
    vec3 h=hash33(base+k);
    vec3 q=v-k-.62*(h-.5)-.22*sin(time+6.28318*h.yzx);
    float d=dot(q,q);
    second=min(second,max(nearest,d));
    nearest=min(nearest,d);
  }
  float gap=sqrt(second)-sqrt(nearest);
  float walls=1.-smoothstep(.0,.14+px*.24,gap);
  return .34-walls*.46-.49*nearest;
}

vec3 tangentAxis(vec3 n,float tilt){
  vec3 t=normalize(vec3(-n.y,n.x,0.));
  return normalize(t+cross(n,t)*tilt);
}

// Umbra, granulated penumbra, faculae and line-of-sight magnetic polarity.
vec4 magneticSurface(vec3 n,vec3 p,float px,float mu) {
  vec4 result=vec4(0.);
  if(u[9].w<.001)return result;
  for(int i=0;i<6;i++) {
    vec4 group=u[14+i];
    vec3 pole=group.xyz;
    vec3 delta=n-pole;
    float size=group.w;
    if(dot(delta,delta)>sq(size*4.))continue;
    vec3 t=tangentAxis(pole,pole.z*.75);
    vec3 b=cross(pole,t);
    vec2 uv=vec2(dot(delta,t),dot(delta,b))/size;
    float signPole=uv.x<0.?-1.:1.;
    vec2 r=uv-vec2(signPole*.90,.17*sin(5.*uv.x+float(i)));
    vec3 q=vec3(r,float(i)+.08*sin(u[12].y));
    float lobe=1.+.27*(noise3(5.*q)-.5)+.22*(noise3(12.*q)-.5);
    float radial=min(length(r*vec2(.9,1.3)),.19+length(r+vec2(.51,-.22)));
    float a=atan(r.y,r.x+.00001);
    float fil=sin(39.*a+7.*noise3(q*4.))+sin(81.*a+2.*length(r));
    float mult=(.57+.43*u[9].w)*(.8+.22*signPole);
    float d=radial*lobe/max(.3,mult)+.03*fil;
    float pen=1.-smoothstep(.42,.52+px/size,d);
    float core=1.-smoothstep(.18,.28+px/size,d);
    float visible=smoothstep(.04,.40,size/max(.0001,px)*.13);
    float hot=exp(-dot(r,r)*.9)*(1.1-.72*mu);
    float fragments=smoothstep(.37,.84,noise3(q*6.2));
    result+=vec4((.48+.07*fil)*pen+.56*core,hot*(.5+fragments),signPole*(.67*pen+.33*core+.28*hot*fragments),hot)*visible;
  }
  return result*min(1.,u[9].w*1.7);
}

vec3 photosphere(vec3 n,float mu,float px) {
  float band=u[10].w;
  float z2=n.z*n.z;
  float dt=u[12].x;
  float evolution=u[12].y;
  float seed=u[10].z;
  float quality=u[11].x;
  // Advect live granular cells for a fraction of a rotation. Long-lived groups
  // have independently integrated latitude-dependent phases on the CPU.
  float shear=(.162*z2+.1085*z2*z2)*.2*sin(evolution);
  vec3 p=spinZ(n,-u[10].x+shear);
  vec3 superP=p*u[9].y+seed;
  vec3 superFlow=vec3(noise3(superP+sin(evolution)),noise3(superP.zxy+cos(evolution)),noise3(superP.yzx))-.5;
  float network=superFlow.x+.5*superFlow.y+.25*superFlow.z;
  float broad=noise3(p*8.+seed)-.5;
  float texel=px*u[9].x;
  vec3 grid=p*u[9].x+seed+superFlow*1.75;
  float fine=noise3(grid*.94+.5*sin(dt))-.5;
  // Object-fixed octaves crossfade instead of sliding when the FOV changes.
  vec3 displacement0=superFlow*1.2+seed+.49*cos(dt);
  float nearN=noise3(p*u[9].x*.5+displacement0)-.5;
  float mid=noise3(twist(p)*u[9].x*.17+displacement0)-.5;
  float farN=noise3(p*u[9].x*.06+displacement0)-.5;
  float high=mix(mix(nearN,mid,smoothstep(1.4,4.,texel)),farN,smoothstep(4.,12.,texel));
  float small=mix(high,.84*fine+.7*high,1.-smoothstep(.6,1.4,texel));
  float fluctuations=.29*small+.17*mid+.152*network+.10*broad;
  if(texel<1.6 && quality>.2) {
    vec3 displacement=vec3(noise3(grid*1.9),noise3(grid.yzx*2.1),noise3(grid.zxy*1.7))-.5;
    float cells=granules(grid+.47*displacement,dt,min(.38,texel));
    float resolve=(1.-smoothstep(.24,1.6,texel))*smoothstep(.2,.6,quality);
    fluctuations+=resolve*(.58*cells+.17*displacement.x+.20*(noise3(grid*5.)-.5)+.095*(noise3(grid*11.)-.5));
  }
  vec4 mag=magneticSurface(n,p,px,mu);
  float convection=fluctuations*u[9].z;
  float limb=1.-u[13].x*(1.-mu)-.07*sq(1.-mu);
  float spots=sat(mag.x);
  float kind=u[11].w;
  vec3 color=u[8].rgb;
  if(kind==5. || kind==6. || kind==13.) {
    // Giant convection includes large overturning plumes and a cool molecular component.
    float convective=noise3(p*u[9].x+seed+superFlow*.87+.3*sin(dt))-.5;
    float knots=noise3(twist(p)*u[9].x*5.+seed+superFlow*2.7+.61*sin(dt))-.5;
    convection=.27*convection+.48*convective+.30*knots+.24*network;
    convection+=.18*(noise3(p*93.+seed+superFlow*4.)-.5)+.19*(noise3(p*24.+seed+superFlow*3.)-.5);
  }
  if(kind==10.){
    float winds=.32*sin(p.z*17.)+1.23*noise3(twist(p)*4.+seed);
    vec3 air=spinZ(p,winds*.2+.18*sin(u[12].w+p.z*31.));
    float haze=noise3(air*vec3(5.,5.,26.)+superFlow*1.6);
    float bands=sin(28.*air.z+winds+2.*haze);
    color=mix(color,vec3(.39,.075,.026),haze*.65);
    convection+=.33*bands+.42*(haze-.5);
  }
  if(kind==8.) {
    float clumps=noise3(p*12.+seed+superFlow*3.+.54*cos(u[12].w));
    convection+=.47*(clumps-.5)+.2*broad;
  }
  float flux=max(.01,1.+convection+.34*mag.y)*max(.12,1.-spots*.86);
  vec3 chroma=max(vec3(.05),vec3(1.)+vec3(-.14,0.,.32)*(convection-spots*.7));
  color*=chroma*mix(vec3(1.,.79,.58),vec3(1.),mu);
  if(band<.5){
    vec3 grade=mix(vec3(1.),vec3(1.14,.696,.315),u[11].z*clamp((7900.-u[13].z)/2200.,0.,1.));
    float contrast=mix(.63,1.35,u[11].z);
    return color*grade*limb*pow(flux,1.+contrast*.49)*u[8].w;
  }
  float plage=max(0.,mag.w+network*.28);
  float hole=smoothstep(.095,.33,broad)*(.5+.5*abs(n.z));
  float fibrils=noise3(superP*3.+superFlow*6.);
  float floc=max(.0,network+fibrils*.45);
  if(band<1.5)return vec3(1.,.42,.155)*mix(flux,1.,.32)*mix(limb,1.,.32);
  if(band<2.5)return vec3(1.,.225,.046)*(.22+.39*max(-.31,convection)+.85*plage+.24*floc)*(.56+.55*flux);
  if(band<3.5)return vec3(1.,.40,.035)*(.053+.31*floc+.92*plage+.09*fibrils+.22*high)*(1.-.83*hole)*(.9+.42*sq(1.-mu));
  if(band<4.5)return vec3(.26,.65,1.)*(.018+.12*floc+.55*mag.w*mag.w)*(1.-.94*hole);
  if(band<5.5)return vec3(.94,.24,.055)*(.45+.42*network+.65*plage+.33*(1.-mu));
  float field=(mag.z+(high+network)*.092+n.z*.025)*mu;
  float intensity=sat(.5+.49*tanh(field*7.));
  return vec3(intensity*intensity);
}

float magneticArches(vec3 ro,vec3 rd,float limit,float px) {
  float emission=0.;
  float quality=u[11].y;
  if(quality<.02 || u[9].w<.01)return 0.;
  for(int i=0;i<6;i++) {
    vec4 group=u[14+i];
    vec3 pole=group.xyz;
    float size=group.w;
    vec3 midpoint=pole*(1.+size*.55);
    vec3 delta=midpoint-ro;
    float dist=dot(rd,delta);
    if(dist<0. || dist>limit+size*2. || length(delta-rd*dist)>size*2.2)continue;
    vec3 t=tangentAxis(pole,pole.z*.75);
    vec3 b=cross(pole,t);
    float denom=dot(rd,b);
    float path=dot(pole-ro,b)*sign(denom)/max(.001,abs(denom));
    if(path<0. || path>limit)continue;
    vec3 q=ro+path*rd-pole;
    vec2 xz=vec2(dot(q,t),dot(q,pole))/size;
    if(xz.y<-.05)continue;
    float lengthening=1.1+.23*sin(u[12].y+float(i));
    float r=length(xz*vec2(1.,1./lengthening));
    float angle=atan(xz.y,xz.x+.00001);
    float w=clamp(px/size,.015,.22);
    float kink=(noise3(vec3(xz*8.,u[10].z))-.5)*.064;
    float density=exp(-sq((r-.91+kink)/(.045+w)));
    density+=.42*exp(-sq((r-1.19-.5*kink)/(.026+w)));
    density+=.36*exp(-sq((r-.72+kink)/(.032+w)));
    float fill=.52+.44*noise3(vec3(xz*3.,float(i))+.48*sin(u[12].w))+.18*sin(16.*angle+u[12].w);
    emission+=density*fill*min(1.,.09/w)*smoothstep(.0,.16,abs(denom));
  }
  return emission*u[9].w;
}

// Approximate bending for compact stars via cos(alpha)=u+(1-u) cos(psi).
// The spin axis is local +Z, magnetic axis is oblique to it.
vec4 compactObject(vec3 ro,vec3 rd,vec3 nearest,float impact,float disk,float mu) {
  float band=u[10].w;
  float rotation=u[10].x;
  float tilt=.44+.24*sin(u[10].z);
  vec3 axis=spinZ(vec3(cos(tilt),0.,sin(tilt)),rotation);
  float uStar=u[13].w;
  float b=sat((mu-uStar)/(1.-uStar)*.5+.5)*2.-1.;
  vec3 n=nearest/max(impact,.000001)*sqrt(max(0.,1.-b*b))-rd*b;
  float latitude=dot(n,axis);
  float mottling=noise3(spinZ(n,-rotation)*39.)-.5;
  float cap=exp((abs(latitude)-1.)*39.);
  float redshift=sqrt(1.-uStar);
  vec3 bodyColor=u[8].rgb*(1.-u[13].x*(1.-mu));
  if(band==6.)return vec4(vec3(.43+.42*latitude)*disk,disk);
  if(band==4.)bodyColor*=vec3(.24,.56,1.);
  if(band==5.)bodyColor*=vec3(.4,.1,.04);
  vec3 finalLight=(bodyColor*(.35+.39*latitude*latitude+.07*mottling)+cap*vec3(.9,1.34,1.85))*disk*redshift;
  if(u[11].w==12. && band>2.5) {
    // Integrate an illustrative double cone at its nearest ray intersection.
    float c=dot(axis,rd);
    float along=dot(axis,nearest)/max(.0001,1.-c*c);
    float r=length(nearest+rd*(along*c)-axis*along);
    float beam=exp(-sq(r/(.045+.15*abs(along))))*(1.-smoothstep(1.05,2.,abs(along)));
    float pulse=exp(62.*(abs(c)-1.));
    vec3 rayColor=band==5.?vec3(1.,.34,.08):vec3(.35,.68,1.);
    float equator=dot(nearest,axis);
    float synchrotron=exp(-sq(equator/.19)-sq((impact-1.21)/.25));
    finalLight+=rayColor*((.86*beam+.29*synchrotron)*(1.-disk)+pulse*disk*.71);
  }
  return vec4(finalLight,disk);
}

vec4 renderBody(vec3 worldOrigin,vec3 worldDirection){
  vec3 ro=stellarAxis(worldOrigin),rd=stellarAxis(worldDirection);
  float mid=-dot(ro,rd);
  vec3 nearest=ro+rd*mid;
  float impact=length(nearest);
  if(mid<=0. || impact>2.05)return vec4(0.);
  float px=max(1e-6,mid/u[0].z);
  float mu=sqrt(max(0.,1.-impact*impact));
  float hit=mid-mu;
  float disk=1.-smoothstep(1.-px*.56,1.+px*.56,impact);
  if(u[11].w==11. || u[11].w==12.)return compactObject(ro,rd,nearest,impact,disk,mu);
  vec3 result=vec3(0.);
  if(disk>.0){
    vec3 n=normalize(nearest-rd*mu);
    result=photosphere(n,mu,max(.000001,hit/u[0].z)/sqrt(max(.09,mu)))*disk;
  }
  float band=u[10].w;
  if(band>5.5)return vec4(result,disk);
  float grade=u[11].z;
  float corona=u[11].y;
  bool hot=band>1.5;
  vec3 filamentColor=hot?(band>3.5 && band<4.5?vec3(.35,.68,1.):vec3(1.,.29,.047)):vec3(1.,.13,.038);
  if(u[13].z>8500. && !hot)filamentColor=mix(filamentColor,u[8].rgb,.85);
  if(hot || disk<1.) {
    float loops=magneticArches(ro,rd,impact<1.?hit:1e6,px);
    result+=filamentColor*loops*(hot?2.1:.0002+.48*grade);
  }
  if(disk<1. && corona>.0){
    vec3 n=spinZ(nearest/max(.0001,impact),-u[10].x);
    float h=max(0.,impact-1.);
    float seed=u[10].z;
    float wind=u[13].y;
    float envelope=exp(-h*(6.+2.*abs(n.z))/sqrt(wind))*(1.-smoothstep(.64,1.04,h));
    float broad=noise3(n*8.+seed);
    float hole=smoothstep(.55,.88,broad);
    float fine=noise3(n*99.+seed+h*3.);
    float striae=.34*.5+.5*noise3(n*29.+seed)+fine*.32;
    if(corona>.55)striae+=.24*(noise3(n*280.+seed)-.5);
    float plumes=(.16+1.6*striae*striae)*(.25+.96*broad)*(1.-.82*hole);
    float flow=1.+.19*sin(46.*h-3.*u[12].w+8.*broad);
    // Expanding front above one active region. One model event per 11 days.
    float shell=.01+.82*fract(u[12].z/6.283185);
    float cme=exp(-sq((h-shell)/.044)-sq(length(normalize(nearest)-u[14].xyz)/.24))*(1.-smoothstep(.25,.79,shell));
    float diffuse=envelope*(plumes*flow+1.85*cme)*wind;
    float transition=exp(-h/.018)*sq(striae)*u[9].w;
    float chromo=exp(-h/max(.0036,px*.4))*(.43+fine)*min(1.,.006/px);
    vec3 coronalColor=hot?filamentColor:mix(u[8].rgb,vec3(1.,.56,.29),grade*.68);
    if(u[11].w==8. || u[11].w==7. || u[11].w==4.){
      float shellFlow=noise3(n*8.+seed+striae*1.5+3.*h-sin(u[12].w));
      coronalColor=mix(coronalColor,vec3(.55,.74,1.),.66);
      diffuse*=.45+.84*shellFlow;
    }
    float visibility=hot?.38:.000002+.055*grade;
    if(u[11].w==8.)visibility+=.14;
    result+=(coronalColor*diffuse*visibility+filamentColor*(.21*transition+.44*chromo)*(hot?1.:.001+.86*grade))*(1.-disk);
  }
  return vec4(max(result,vec3(0.)),disk);
}
`,Eo=2*Math.PI;function g1(e,t){return Eo*Math.sqrt(2*Math.max(3,t)**3)*e/299792.458}function v1(e,t){const a=e.body.radius||127e5;t[32]=e.quality.lens,t[33]=e.band,t[34]=e.cinematic?1:0,t[35]=e.quality.steps;for(let s=0;s<3;s++){const o=g1(a,3+1.6*s);t[36+s]=Eo*(e.seconds%o)/o}t[39]=e.quality.aa}const y1=ys+`
// Constants in units G=c=1, lengths in Schwarzschild radii.
float geodesicForce(float ir){return ir*(1.5*ir-1.);}
vec2 orbitRK4(float x,float v,float h){
  float a=geodesicForce(x);
  float vb=v+.5*h*a;
  float b=geodesicForce(x+.5*h*v);
  float vc=v+.5*h*b;
  float c=geodesicForce(x+.5*h*vb);
  float vd=v+h*c;
  float d=geodesicForce(x+h*vc);
  return vec2(x,v)+(h/6.)*vec2(v+2.*(vb+vc)+vd,a+2.*(b+c)+d);
}

// This analytic local sky surrounds the flow. Its direction is the outgoing
// asymptote of an escaped null ray, so backgrounds are bent with the light.
vec3 localSky(vec3 direction,float scale,float spread) {
  vec3 p=direction*scale;
  vec3 id=floor(p);
  vec3 seed=hash33(id);
  if(seed.z<.856)return vec3(0.);
  vec3 q=fract(p)-(.22+.56*seed);
  float width=min(.26,.066+spread*.21);
  float f=exp(-dot(q,q)/(width*width));
  float power=.024+.82*pow(seed.x,11.);
  return f*power*mix(vec3(1.,.66,.35),vec3(.52,.76,1.),seed.y);
}

vec3 distantLight(vec3 d,float spread) {
  float dust=noise3(d*7.)-.5;
  float fine=noise3(d*49.+dust);
  float lane=exp(-sq((d.z+.19*dust)/.23));
  vec3 diffuse=vec3(.92,.74,.57)*(.0011+.021*lane)*(.25+.68*fine+dust*.54);
  vec3 stars=localSky(d,87.,spread)+.51*localSky(d,186.,spread);
  return max(diffuse+stars,vec3(0.));
}

vec3 plasmaColor(float g,float radius,float band){
  vec3 outer=vec3(.89,.134,.025);
  vec3 inner=vec3(1.,.58,.22);
  if(band==5.){outer=vec3(.66,.037,.008);inner=vec3(1.,.47,.07);}
  if(band>1.5 && band<4.5){outer=vec3(.28,.11,.73);inner=vec3(.38,.72,1.);}
  if(band==1.){outer=vec3(.72,.085,.037);inner=vec3(1.,.38,.21);}
  float peak=sat(1.04-.21*(radius-1.7)+.77*(g-1.));
  return mix(outer,inner,peak);
}

vec4 renderBody(vec3 ro,vec3 rd) {
  float r0=length(ro);
  if(r0<1.005)return vec4(0.,0.,0.,1.);
  vec3 radial=ro/r0;
  float radialDir=clamp(dot(radial,rd),-1.,1.);
  vec3 across=rd-radial*radialDir;
  float tangentDir=length(across);
  float observer=sqrt(1.-1./r0);
  float impact=max(.00001,r0*tangentDir/observer);
  if(impact>14. || (radialDir>=0. && r0>12.))return vec4(0.);
  vec3 transverse=across/max(tangentDir,.0000001);
  // For a central radial ray phi is degenerate. The limit b→0 is continuous.
  vec3 axis=normalize(vec3(.654,.14,.739));
  vec3 e1=normalize(cross(vec3(0.,0.,1.),axis));
  vec3 e2=cross(axis,e1);
  float quality=u[8].x;
  float band=u[8].y;
  float h0=mix(.194,.066,quality);
  if(u[8].w<25.)h0=max(h0,.146);
  float invR=1./r0;
  float derivative=-radialDir/impact;
  float phi=0.;
  float trans=1.;
  vec3 light=vec3(0.);
  bool escaped=false;
  
  // Equal-angle steps prevent leaping over the unstable photon orbit.
  // Limit changes in inverse radius near a head-on plunge.
  for(int n=0;n<152;n++){
    float h=min(h0,.10/max(abs(derivative),.001));
    vec2 nextUV=orbitRK4(invR,derivative,h);
    if(nextUV.x<=0.){
      phi+=h*invR/max(.000001,invR-nextUV.x);
      escaped=true;
      break;
    }
    float ir=.5*(invR+nextUV.x);
    if(ir>.129 && ir<.985){
      float a=phi+.5*h;
      float c=cos(a),s=sin(a);
      vec3 here=radial*c+transverse*s;
      float r=1./ir;
      float height=dot(axis,here);
      float profile=exp(-sq(log(r/1.94)/.395)-sq(height/.275))*(1.-smoothstep(5.1,7.7,r));
      if(profile>.00028){
        // Local static tetrad. Signed tangential velocity is sub-Keplerian
        // inside the flow. I_nu/nu^3 is invariant along free rays.
        float lapse=sqrt(1.-ir);
        vec3 tangent=transverse*c-radial*s;
        vec3 backward=normalize(-.5*(derivative+nextUV.y)*here+ir*lapse*tangent);
        vec3 spin=normalize(cross(axis,here));
        float beta=min(.43,.58*sqrt(.5*ir/max(.25,1.-ir)));
        float doppler=sqrt(1.-beta*beta)/(1.+beta*dot(spin,backward));
        float g=lapse/observer*doppler;
        // Three annuli advect different spatial scales. The fixed phases remain
        // stable when jumping to a distant date and reversing model time.
        vec3 frame=vec3(dot(here,e1),dot(here,e2),height)*r;
        vec3 p=spinZ(frame,-u[9].x);
        vec3 q=spinZ(frame,-u[9].y);
        vec3 w=spinZ(frame,-u[9].z);
        float coarse=mix(noise3(p*1.1),noise3(q*1.06),smoothstep(2.8,4.7,r));
        float fine=quality>.26?noise3(w*3.1+coarse*2.):.5;
        float flicker=quality>.56?noise3(p*8.3+fine):.5;
        float structure=max(.1,.94+1.44*(coarse-.5)+.78*(fine-.5)+.49*(flicker-.5));
        float lengthLocal=h*r*r/(impact*lapse);
        float column=profile*structure*lengthLocal;
        float delta=column*g*g*g;
        light+=trans*delta*plasmaColor(g,r,band);
        trans*=exp(-column*(band==5.?.13:.056));
      }
    }
    invR=nextUV.x;
    derivative=nextUV.y;
    phi+=h;
    if(invR>=1. || phi>10.)break;
  }
  float blend=1.-smoothstep(6.5,13.8,impact);
  float opacity=blend;
  float gain=u[8].z>.5?.49:(band==0.?.045:.28);
  light*=gain;
  if(escaped){
    vec3 outDir=radial*cos(phi)+transverse*sin(phi);
    float spread=clamp(195./u[0].z,.01,.81);
    vec3 sky=distantLight(outDir,spread);
    light+=sky*blend*trans;
  }
  // The peak at b_c is produced by long paths, not an added disc primitive.
  return vec4(max(light,vec3(0.)),opacity);
}
`,x1={planet:o1,star:m1,nebula:c1,blackhole:y1},b1={planet:s1,star:h1,nebula:r1,blackhole:v1};function Za(e){return["planet","moon","asteroid","comet","dwarf"].includes(e.kind)?"planet":e.kind==="star"?"star":e.kind==="nebula"?"nebula":e.kind==="hole"?"blackhole":""}const Ha=new Map,Us=Array.from({length:15},ft),xs=ft(),Io=ft();function w1(e,t){for(let a=0;a<29;a++){const s=a===27?8e-5:a>=16&&a<=18?1e-6:0;if(Math.abs(xs[a]-e[a])>s)return!1}for(let a=16;a<50;a++){const s=a===48?8e-5:a<27?1e-5:0;if(!(a>=28&&a<=30&&!t[31]||a>=32&&a<=34&&!t[35])&&Math.abs(t[a]-Io[a])>s)return!1}return!0}const Re={points:ft(),post:ft(),galaxy:ft(),bodies:[]};let be,Ae;const ma=new Map,bs=new Set;let _e=0,M1=0;const ot=new Map;let Ie=!0,St=new Float32Array(0),ge=new Float32Array(0),Qa=0,Ca,ye,ga=[1/0,0,0],Ks=0;const fe=new Map,Pe=new Map,Do=()=>[...fe.values()].reduce((e,t)=>e+t.bytes,0),Qt=["coarse","disk","ism"];async function pt(e,t=e){if(fe.has(e)||Pe.has(e))return;const a=new AbortController,s=_e;Pe.set(e,a);const o=a.signal;try{const i=await fetch(t,{signal:o,priority:Qt.includes(e)?"auto":"high"});if(!i.ok)throw Error("HTTP "+i.status+" · "+t);const n=await i.blob(),c=await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"});let d=c;const l=e==="ism"?8192:r.q.memory<=128?1024:r.q.memory<=240?2048:4096;if(c.width>l&&(d=await createImageBitmap(c,{resizeWidth:l,resizeHeight:Math.round(c.height*l/c.width),resizeQuality:"high"}),c.close()),s===_e&&!o.aborted){const u=Math.ceil(d.width*d.height*5.34),p=Kt(h.body);for(const[f]of fe){if(Do()+u<r.q.memory*72e4)break;Qt.includes(f)||p.includes(f)||(be.drop(f),fe.delete(f))}Qt.includes(e)&&(xs[0]=0),be.texture(e,d),fe.set(e,{width:d.width,bytes:u}),U()}d.close()}catch(i){o.aborted||(console.warn(i),ee("Нет подробной карты. Используется базовая модель."))}finally{Pe.get(e)===a&&Pe.delete(e)}}async function Vt(e){const t=Za(e);if(t){if(!ma.has(t)){const a=_e,s=be.prepare(t,x1[t]).then(()=>{_e===a&&(bs.add(t),U())});ma.set(t,s),s.catch(o=>{_e===a&&ts(String(o))})}if(t==="planet")for(const a of Kt(e))pt(a)}}function es(e){console.warn(e),ee("Часть звёздного каталога недоступна")}function Lo(){if(ye){zi(r.q.memory/32),ye.postMessage({id:"base",den:r.q.density}),ga=[1/0,0,0];for(const e of["disk",...Kt(h.body)])fe.has(e)&&(fe.delete(e),be.drop(e));r.q.range>.35?(pt("disk","./data/disk.png"),pt("ism","./data/sky/ism.png")):(Pe.get("ism")?.abort(),Pe.get("disk")?.abort(),fe.delete("ism")&&be.drop("ism")),qo(),["cluster","satellite"].includes(h.body.kind)&&ye.postMessage({id:"group",b:h.body,den:r.q.density}),Vt(h.body),U()}}function ws(e){const t=(r.jd-ae)/365.25;if(X(j(ga,e))<Math.max(3,10*r.q.range)&&Math.abs(Ks-t)<1e6)return;Ks=t,ga=e;const a=++Qa;Ca?.abort(),Ca=new AbortController,X(e)<2700&&r.layers.catalog?Ci(e,Math.max(100,385*r.q.range),Math.round(32e3*r.q.density),Ca.signal).then(s=>{a===Qa&&(ge=s,ye.postMessage({id:"catalog",points:s,request:a}))}).catch(s=>{s.name!=="AbortError"&&es(s)}):(ot.delete("catalog"),ge=new Float32Array(0),Ie=!0),r.layers.synthetic&&X(j(e,we))<23e3?ye.postMessage({id:"sectors",request:a,center:e,scope:18+12*r.q.range,limit:Math.floor(r.q.density*8e3),years:t}):(ot.delete("sectors"),r.nearby=[],Ie=!0)}function qo(){ga=[1/0,0,0],ws(r.eyePc),U()}function k1(e){for(const t of["belts","group"])ot.delete(t);Ie=!0,(e.kind==="cluster"||e.kind==="satellite")&&ye.postMessage({id:"group",b:e,den:r.q.density}),e.kind==="disk"&&Go(e),ws(e.pos)}let No=0;function Go(e){const t=wi(e,r.jd),a=new Float32Array(t.length*2);for(let s=0;s<t.length;s+=4){const o=t[s+3];a.set([t[s],t[s+1],t[s+2],3,o*.55,o*.49,o*.4,4],2*s)}No=r.jd,ot.set("belts",a),Ie=!0}function A1(e){k1(e),Vt(e)}function Fo(e){const t=Kt(e);for(const[a,s]of Pe)!Qt.includes(a)&&!t.includes(a)&&s.abort();Vt(e)}function S1(){if(!Ie)return;const e=[...ot].reduce((a,[,s])=>a+s.length,0);(e>St.length||St.length>2*e)&&(St=new Float32Array(Math.ceil(e/65536)*65536));let t=0;for(const a of ot.values())St.set(a,t),t+=a.length;be.upload(St.subarray(0,t)),r.count=t/8,Ie=!1}async function ts(e){if(console.error(e),M1++>1){window.dispatchEvent(new CustomEvent("fatal",{detail:e}));return}ee("Перезапуск графики в режиме WebGL 2"),r.scale=.67;const t=Ae.cloneNode();Ae.replaceWith(t),await Oo(t,!0).catch(a=>window.dispatchEvent(new CustomEvent("fatal",{detail:String(a)})))}let as=!0;async function Oo(e,t=!1){as=!0,Ae=e,ma.clear(),bs.clear(),fe.clear(),Ie=!0;const a=++_e;for(const s of Pe.values())s.abort();Pe.clear(),ye||(ye=new Worker(new URL(""+new URL("field.worker-BcWlOR4M.js",import.meta.url).href,import.meta.url),{type:"module"}),ye.onmessage=({data:s})=>{if(s.error){es(s.error);return}s.id==="group"&&s.request!==h.body.id||(s.id==="catalog"||s.id==="sectors")&&s.request!==Qa||(s.ids&&(r.nearby=s.ids),ot.set(s.id,s.buf),Ie=!0,U())},ye.onerror=s=>es(s.message),ye.postMessage({id:"base",den:r.q.density}));try{if(be=await Xi(Ae,t||location.search.includes("webgl"),s=>{_e===a&&ts(s)}),r.api=be.api,await Promise.all([Zi(be),pt("coarse","./data/coarse.png")]),a!==_e)return;r.q.range>.35&&pt("disk","./data/disk.png"),r.q.range>.35&&pt("ism","./data/sky/ism.png"),Vt(h.body),as=!1,U(),window.dispatchEvent(new CustomEvent("canvasready",{detail:e}))}catch(s){if(!t)return ts(String(s));throw s}}function z1(e,t){let a=14,s="";if(r.layers.catalog){for(let o=0;o<ge.length;o+=6){const[i,n,c]=h.project([ge[o]-r.eyePc[0],ge[o+1]-r.eyePc[1],ge[o+2]-r.eyePc[2]]);if(c<=0)continue;const d=Math.hypot(e-i,t-n);d<a&&ge[o+4]+5*Math.log10(c/10)<9&&!vs(C(j([ge[o],ge[o+1],ge[o+2]],r.eyePc),D))&&(a=d,s=Nt(ge[o+5]))}return s}}function R1(){if(as)return;const e=r.q,t=Math.min(2,devicePixelRatio)*e.resolution*r.scale,a=Ae.width===Math.round(innerWidth*t)?Ae.width:Ae.width=Math.max(2,Math.round(innerWidth*t)),s=Ae.height===Math.round(innerHeight*t)?Ae.height:Ae.height=Math.max(2,Math.round(innerHeight*t)),o=h.focal*t,i=Re.galaxy,n=Re.points,c=Re.post,d=r.layers,l=h.body,u=r.mode!==1&&r.mode!==3;!h.flight&&h.manual&&ws(G(r.eyePc,C(h.out,-Math.min(18,h.distance/D*.14)))),l.kind==="disk"&&Math.abs(No-r.jd)>Math.max(.15,(l.a||ie)/ie*.24)&&Go(l);const p=Ie;S1();const f=C(j(r.eyePc,we),.001),g=(r.jd-ae)/36525e4;i.set([a,s,o,0,...h.right,0,...h.up,0,...C(h.out,-1),0,...f,fe.get("disk")?.width||fe.get("coarse")?.width||0,+d.stars,+d.young,+d.gas,+d.dust,r.band,Math.max(8,Math.round(e.steps*(r.scale<.8?.65:1))),u?1:0,g]),i[28]=+fe.has("ism"),n.set(i);const M=l.kind==="cluster"||l.kind==="satellite",k=h.distance<.01*D&&Za(l)!==""?.4:1;if(n.set([...f,+d.stars*k,...f,+d.young*k,...r.eyePc,k,...r.eye,l.kind==="disk"?1:0,...C(h.eye,1/l.radius),M?Ke(o*l.radius/X(h.eye)/12):0,0,0,0,(u?.92:.28)*k,...C(h.out,-r.beta),0,l.radius*3.7,3.8,0,0,g,Math.max(.48,t),0,0],16),c.set([a,s,o,0,2**r.exp,e.bloom,u?1:0,0,e.aa,e.glass,23*t,0]),!r.hidden&&e.glass>0){let y=0;for(const v of document.querySelectorAll(".glass")){const T=v.getBoundingClientRect();!T.width||y>=18||c.set([(T.left+T.width*.5)*t,(T.top+T.height*.5)*t,T.width*t*.5,T.height*t*.5],32+4*y++)}c[11]=y}Re.bodies.length=0;let x=0;for(const y of r.group){const v=Za(y);if(!v||x>=Us.length)continue;const T=j(r.eye,r.relative[y.id]||W),b=X(T),m=o*y.radius/Math.max(1,b),w=Ke((m-.3)/2),A=y.radius*(v==="blackhole"?18:v==="planet"?4:2.5);if(b>A){const ce=T[0]*h.out[0]+T[1]*h.out[1]+T[2]*h.out[2];if(ce<-A||ce/b<Math.cos(Math.atan(Math.hypot(a,s)*.5/o)+Math.asin(A/b)))continue}if(w===0)continue;if(!bs.has(v)){ma.has(v)||Vt(y);continue}const E=r.relative[r.host.id]||W,q=X(j(E,r.relative[y.id]||W)),re={body:y,jd:r.jd,seconds:(r.jd-ae)*86400,band:r.band,quality:e,cinematic:u,pixelRadius:m,sunDir:Ja(y),sunFlux:q?(r.host.luminosity||1)*(ie/q)**2:1},K=Us[x++],N=v==="planet"?Kt(y):[];K.set(i),K[3]=m,K.set([...C(T,1/y.radius),w],16),K.set([0,0,0,0],28),N.forEach((ce,se)=>K[28+se]=fe.get(ce)?.width||0),Ha.set(K,b),b1[v](re,K),Re.bodies.push({pass:v,u:K,maps:N})}Re.bodies.sort((y,v)=>Ha.get(v.u)-Ha.get(y.u)),Re.reuse=!p&&w1(i,n),Re.reuse||(xs.set(i),Io.set(n)),be.render(Re)}const H1=[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2"}]];const C1=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m14.31 8 5.74 9.94"}],["path",{d:"M9.69 8h11.48"}],["path",{d:"m7.38 12 5.74-9.94"}],["path",{d:"M9.69 16 3.95 6.06"}],["path",{d:"M14.31 16H2.83"}],["path",{d:"m16.62 12-5.74 9.94"}]];const T1=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];const P1=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];const E1=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];const I1=[["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5"}],["path",{d:"M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5"}]];const D1=[["path",{d:"M2 13a2 2 0 0 0 2-2V7a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0V4a2 2 0 0 1 4 0v13a2 2 0 0 0 4 0v-4a2 2 0 0 1 2-2"}]];const L1=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];const q1=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];const N1=[["path",{d:"M8 2v3"}],["path",{d:"M16 2v3"}],["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2"}],["path",{d:"M3 9h18"}],["path",{d:"M8 13h.01"}],["path",{d:"M12 13h.01"}],["path",{d:"M16 13h.01"}],["path",{d:"M8 17h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M16 17h.01"}]];const G1=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const F1=[["path",{d:"M20 6 9 17l-5-5"}]];const O1=[["path",{d:"m6 9 6 6 6-6"}]];const B1=[["path",{d:"m15 18-6-6 6-6"}]];const U1=[["path",{d:"m9 18 6-6-6-6"}]];const K1=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"12",cy:"12",r:"10"}]];const V1=[["path",{d:"M15.6 2.7a10 10 0 1 0 5.7 5.7"}],["circle",{cx:"12",cy:"12",r:"2"}],["path",{d:"M13.4 10.6 19 5"}]];const j1=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5"}],["path",{d:"M12 17h.01"}]];const _1=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 6v6h4"}]];const Y1=[["path",{d:"M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057"}],["path",{d:"M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78"}],["path",{d:"m2 2 20 20"}]];const W1=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9"}]];const X1=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z"}]];const J1=[["path",{d:"M12 20v2"}],["path",{d:"M12 2v2"}],["path",{d:"M17 20v2"}],["path",{d:"M17 2v2"}],["path",{d:"M2 12h2"}],["path",{d:"M2 17h2"}],["path",{d:"M2 7h2"}],["path",{d:"M20 12h2"}],["path",{d:"M20 17h2"}],["path",{d:"M20 7h2"}],["path",{d:"M7 20v2"}],["path",{d:"M7 2v2"}],["rect",{x:"4",y:"4",width:"16",height:"16",rx:"2"}],["rect",{x:"8",y:"8",width:"8",height:"8",rx:"1"}]];const $1=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3"}],["path",{d:"M3 5v14a9 3 0 0 0 18 0V5"}],["path",{d:"M3 12a9 3 0 0 0 18 0"}]];const Z1=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];const Vs=[["path",{d:"M21.54 15H17a2 2 0 0 0-2 2v4.54"}],["path",{d:"M7 3.34V5a3 3 0 0 0 3 3 2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17"}],["path",{d:"M11 21.95V18a2 2 0 0 0-2-2 2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05"}],["circle",{cx:"12",cy:"12",r:"10"}]];const Q1=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"19",cy:"12",r:"1"}],["circle",{cx:"5",cy:"12",r:"1"}]];const en=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];const tn=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143"}],["path",{d:"m2 2 20 20"}]];const an=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"}],["circle",{cx:"12",cy:"12",r:"3"}]];const sn=[["path",{d:"M12 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 12 18z"}],["path",{d:"M2 6a2 2 0 0 1 3.414-1.414l6 6a2 2 0 0 1 0 2.828l-6 6A2 2 0 0 1 2 18z"}]];const on=[["path",{d:"M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"}]];const nn=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const rn=[["path",{d:"m12 14 4-4"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0"}]];const cn=[["path",{d:"M10 16h.01"}],["path",{d:"M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"}],["path",{d:"M21.946 12.013H2.054"}],["path",{d:"M6 16h.01"}]];const ln=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];const dn=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];const un=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const fn=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];const pn=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const hn=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const mn=[["path",{d:"M8 3v3a2 2 0 0 1-2 2H3"}],["path",{d:"M21 8h-3a2 2 0 0 1-2-2V3"}],["path",{d:"M3 16h3a2 2 0 0 1 2 2v3"}],["path",{d:"M16 21v-3a2 2 0 0 1 2-2h3"}]];const gn=[["path",{d:"M5 12h14"}]];const vn=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const yn=[["path",{d:"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z"}]];const xn=[["path",{d:"M5 3v16h16"}],["path",{d:"m5 19 6-6"}],["path",{d:"m2 6 3-3 3 3"}],["path",{d:"m18 16 3 3-3 3"}]];const bn=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}],["path",{d:"m6 8-4 4 4 4"}]];const wn=[["path",{d:"M5.43 20.9a1 1 0 0 1-1.36-1.28l7-17a1 1 0 0 1 1.85 0l7 17a1 1 0 0 1-1.35 1.28l-5.28-2.5a3 3 0 0 0-2.58 0z"}]];const Mn=[["path",{d:"M20.341 6.484A10 10 0 0 1 10.266 21.85"}],["path",{d:"M3.659 17.516A10 10 0 0 1 13.74 2.152"}],["circle",{cx:"12",cy:"12",r:"3"}],["circle",{cx:"19",cy:"5",r:"2"}],["circle",{cx:"5",cy:"19",r:"2"}]];const kn=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2"}],["path",{d:"M15 3v18"}],["path",{d:"m10 15-3-3 3-3"}]];const An=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const Sn=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const zn=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const Rn=[["path",{d:"M12 12h.01"}],["path",{d:"M14 15.464a4 4 0 0 1-4 0l-2.472 4.282a1 1 0 0 0 .465 1.416 10 10 0 0 0 8.014 0 1 1 0 0 0 .465-1.416z"}],["path",{d:"M16 12a4 4 0 0 0-2-3.464l2.472-4.282a1 1 0 0 1 1.46-.305 10 10 0 0 1 4.006 6.94A1 1 0 0 1 21 12z"}],["path",{d:"M8 12a4 4 0 0 1 2-3.464L7.528 4.254a1 1 0 0 0-1.46-.305 10 10 0 0 0-4.006 6.94A1 1 0 0 0 3 12z"}]];const Hn=[["path",{d:"M16.247 7.761a6 6 0 0 1 0 8.478"}],["path",{d:"M19.075 4.933a10 10 0 0 1 0 14.134"}],["path",{d:"M4.925 19.067a10 10 0 0 1 0-14.134"}],["path",{d:"M7.753 16.239a6 6 0 0 1 0-8.478"}],["circle",{cx:"12",cy:"12",r:"2"}]];const Cn=[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"}],["path",{d:"M21 3v5h-5"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"}],["path",{d:"M8 16H3v5"}]];const Tn=[["path",{d:"M12 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 12 18z"}],["path",{d:"M22 6a2 2 0 0 0-3.414-1.414l-6 6a2 2 0 0 0 0 2.828l6 6A2 2 0 0 0 22 18z"}]];const Pn=[["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"}],["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09"}],["path",{d:"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05"}]];const En=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}],["path",{d:"M12 7v5l4 2"}]];const In=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];const Dn=[["path",{d:"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15"}],["circle",{cx:"18",cy:"19",r:"3"}],["circle",{cx:"6",cy:"5",r:"3"}]];const Ln=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];const qn=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"1"}],["path",{d:"M18.944 12.33a1 1 0 0 0 0-.66 7.5 7.5 0 0 0-13.888 0 1 1 0 0 0 0 .66 7.5 7.5 0 0 0 13.888 0"}]];const Nn=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["path",{d:"M7 12h10"}]];const Gn=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}],["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"m16 16-1.9-1.9"}]];const Fn=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];const On=[["path",{d:"M14 17H5"}],["path",{d:"M19 7h-9"}],["circle",{cx:"17",cy:"17",r:"3"}],["circle",{cx:"7",cy:"7",r:"3"}]];const Bn=[["path",{d:"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915"}],["circle",{cx:"12",cy:"12",r:"3"}]];const Un=[["circle",{cx:"18",cy:"5",r:"3"}],["circle",{cx:"6",cy:"12",r:"3"}],["circle",{cx:"18",cy:"19",r:"3"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49"}]];const Kn=[["path",{d:"M14 11a2 2 0 1 1-4 0 4 4 0 0 1 8 0 6 6 0 0 1-12 0 8 8 0 0 1 16 0 10 10 0 1 1-20 0 11.93 11.93 0 0 1 2.42-7.22 2 2 0 1 1 3.16 2.44"}]];const Vn=[["path",{d:"m15 15 6 6m-6-6v4.8m0-4.8h4.8"}],["path",{d:"M9 19.8V15m0 0H4.2M9 15l-6 6"}],["path",{d:"M15 4.2V9m0 0h4.8M15 9l6-6"}],["path",{d:"M9 4.2V9m0 0H4.2M9 9 3 3"}]];const jn=[["path",{d:"M10 8h4"}],["path",{d:"M12 21v-9"}],["path",{d:"M12 8V3"}],["path",{d:"M17 16h4"}],["path",{d:"M19 12V3"}],["path",{d:"M19 21v-5"}],["path",{d:"M3 14h4"}],["path",{d:"M5 10V3"}],["path",{d:"M5 21v-7"}]];const _n=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"}],["path",{d:"M20 2v4"}],["path",{d:"M22 4h-4"}],["circle",{cx:"4",cy:"20",r:"2"}]];const Yn=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z"}]];const Wn=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 3v1"}],["path",{d:"M12 20v1"}],["path",{d:"M3 12h1"}],["path",{d:"M20 12h1"}],["path",{d:"m18.364 5.636-.707.707"}],["path",{d:"m6.343 17.657-.707.707"}],["path",{d:"m5.636 5.636.707.707"}],["path",{d:"m17.657 17.657.707.707"}]];const Xn=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const Jn=[["circle",{cx:"12",cy:"12",r:"10"}],["circle",{cx:"12",cy:"12",r:"6"}],["circle",{cx:"12",cy:"12",r:"2"}]];const $n=[["path",{d:"m10.065 12.493-6.18 1.318a.934.934 0 0 1-1.108-.702l-.537-2.15a1.07 1.07 0 0 1 .691-1.265l13.504-4.44"}],["path",{d:"m13.56 11.747 4.332-.924"}],["path",{d:"m16 21-3.105-6.21"}],["path",{d:"M16.485 5.94a2 2 0 0 1 1.455-2.425l1.09-.272a1 1 0 0 1 1.212.727l1.515 6.06a1 1 0 0 1-.727 1.213l-1.09.272a2 2 0 0 1-2.425-1.455z"}],["path",{d:"m6.158 8.633 1.114 4.456"}],["path",{d:"m8 21 3.105-6.21"}],["circle",{cx:"12",cy:"13",r:"2"}]];const Zn=[["path",{d:"M10 11v6"}],["path",{d:"M14 11v6"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"}],["path",{d:"M3 6h18"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"}]];const Qn=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];const e0=[["path",{d:"M11 4.702a.7.7 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.7.7 0 0 0 11 19.298z"}],["path",{d:"m16.5 14.5 5-5"}],["path",{d:"m16.5 9.5 5 5"}]];const t0=[["path",{d:"M2 12q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 19q2.5 2 5 0t5 0 5 0 5 0"}],["path",{d:"M2 5q2.5 2 5 0t5 0 5 0 5 0"}]];const a0=[["path",{d:"m10.586 5.414-5.172 5.172"}],["path",{d:"m18.586 13.414-5.172 5.172"}],["path",{d:"M6 12h12"}],["circle",{cx:"12",cy:"20",r:"2"}],["circle",{cx:"12",cy:"4",r:"2"}],["circle",{cx:"20",cy:"12",r:"2"}],["circle",{cx:"4",cy:"12",r:"2"}]];const s0=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]],o0={Search:Fn,Bookmark:q1,VolumeX:e0,Volume2:Qn,Settings2:On,Maximize:hn,EyeOff:tn,Eye:an,Compass:X1,Layers:un,Telescope:$n,Orbit:Mn,Globe2:Vs,Plus:zn,Minus:gn,LocateFixed:fn,Aperture:C1,Clock3:_1,Rewind:Tn,FastForward:sn,Pause:An,Play:Sn,ChevronDown:O1,CalendarDays:N1,Info:dn,Ruler:Ln,Navigation2:wn,Move3D:xn,Ellipsis:Q1,X:s0,ArrowUpRight:E1,ArrowLeft:T1,BookOpen:L1,History:En,Check:F1,Star:Yn,Sun:Xn,Moon:vn,Earth:Vs,Atom:I1,Database:$1,CircleHelp:j1,CloudOff:Y1,ArrowRight:P1,Download:Z1,Trash2:Zn,Rocket:Pn,Shell:Kn,CircleDot:K1,Target:Jn,ScanEye:qn,Sparkles:_n,Activity:H1,RefreshCw:Cn,MousePointer2:yn,MapPin:pn,House:ln,ScanLine:Nn,AudioWaveform:D1,HardDrive:cn,Camera:G1,RotateCcw:In,Route:Dn,CircleGauge:V1,SunMedium:Wn,PanelRightOpen:kn,ChevronRight:U1,ChevronLeft:B1,Cloud:W1,SlidersVertical:jn,Gauge:rn,Waypoints:a0,Cpu:J1,Waves:t0,Radio:Hn,Radiation:Rn,ScanSearch:Gn,Focus:nn,Settings:Bn,Minimize:mn,MoveHorizontal:bn,Flame:on,Share2:Un,Expand:en,Shrink:Vn},O=(e,t=20)=>'<svg aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+o0[e].map(([a,s])=>"<"+a+" "+Object.entries(s).map(([o,i])=>o+'="'+i+'"').join(" ")+" />").join("")+"</svg>",V=(e,t,a,s="",o=20)=>'<button data-action="'+e+'" class="ico '+s+'" aria-label="'+a+'" title="'+a+'">'+O(t,o)+"</button>",F=e=>String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),R=e=>document.getElementById(e),ss=R("plot"),L=ss.getContext("2d"),os=new Map,va=[];let Be=0,rt=0;function Ge(e,t="",a=e.name){const s=gs(e),[o,i,n]=h.project(s);if(n<=0||o<35||o>Be-35||i<74||i>rt-75||vs(s,e.id))return;const c=h.focal*e.radius/n;if(!t&&c>36||va.some(l=>Math.abs(l.x-o)<97&&Math.abs(l.y-i)<34))return;va.push({x:o,y:i});let d=os.get(e.id);d||(d=document.createElement("button"),d.className="pin "+t,d.dataset.action="inspect:"+e.id,d.setAttribute("aria-label",e.name),d.innerHTML="<i></i><span>"+F(a)+"</span>",R("markers").append(d),os.set(e.id,d)),d.hidden=!1,d.style.transform="translate3d("+Math.round(o)+"px,"+Math.round(i)+"px,0)",d.classList.toggle("left",t==="local"&&o>=173||o>Be-136)}function is(e,t,a=!1){L.beginPath();let s=!1;for(const o of e){const[i,n,c]=h.project(o);if(c<=0){s=!1;continue}s?L.lineTo(i,n):L.moveTo(i,n),s=!0}a&&L.closePath(),L.strokeStyle=t,L.stroke()}function js(e){const t=C(j(we,r.eyePc),D);L.setLineDash(e?[4,6]:[]);for(let a=1;a<=8;a++){const s=a*2.5,o=[];for(let i=0;i<=120;i++){const n=i/120*he;o.push(G(t,[D*1e3*s*Math.cos(n),D*1e3*s*Math.sin(n),0]))}if(is(o,e?"rgba(181,156,255,.55)":"rgba(164,210,239,.23)"),e&&a%2===1){const i=s/18*(1+s/18)**2,[n,c,d]=h.project(o[103]);d>0&&(L.fillStyle="#cec1fc",L.font='11px "IBM Plex Mono",monospace',L.fillText((.38*(8.178/18)*(1+8.178/18)**2/i).toFixed(2).replace(".",",")+" ГэВ/см³",n+2,c-5))}}if(!e)for(let a=0;a<12;a++){const s=a/12*he;is([t,G(t,[D*2e4*Math.cos(s),D*2e4*Math.sin(s),0])],"rgba(164,210,239,.21)")}L.setLineDash([])}function i0(e,t,a,s){L.fillStyle=s,L.beginPath(),L.arc(e,t,a,0,he),L.fill()}function n0(){const e=Math.min(2,devicePixelRatio);(Be!==innerWidth||rt!==innerHeight)&&(Be=innerWidth,rt=innerHeight,ss.width=Be*e,ss.height=rt*e,L.setTransform(e,0,0,e,0,0),L.lineWidth=.85),L.clearRect(0,0,Be,rt);for(const i of os.values())i.hidden=!0;va.length=0;const t=h.body,a=r.layers,s=t.kind==="galaxy"||h.distance>D*4800,o=!r.hidden&&r.mode!==2&&!h.flight;if(o&&a.grid&&js(!1),o&&a.dark&&(r.mode===1||r.mode===3)&&js(!0),o&&a.labels&&s&&(Ge(Q.get("sgr"),"nucleus"),Ge(Q.get("sun"),"local","Солнце"),h.distance>D*52e3))for(const i of["lmc","smc","sagittarius"])Ge(Q.get(i));if(o&&a.arms)for(const i of fs)Ge(i,"arm");if(o&&a.formations)for(const i of["orion","carina","eagle","lagoon","trifid"])Ge(Q.get(i),"gas");if(o&&a.labels&&h.distance>D*.1&&!s)for(const i of["sun","sgr","proxima","alpha","sirius","vega","arcturus","rigel","betelgeuse","orion","crab","pleiades","hyades","polaris"]){const n=Q.get(i);n!==t&&va.length<10&&Ge(n)}if(o&&a.orbits)for(const i of r.group){if(!i.parent||!i.a||i.kind==="disk")continue;const n=i.a/X(h.eye)*h.focal;if(n<7||n>Be*5)continue;const c=Gi(i);c.length&&is(c.map(d=>j(d,r.eye)),i===t?"rgba(163,224,255,.76)":"rgba(205,226,250,.32)")}for(const i of r.group){if(!["star","planet","dwarf","moon","comet","asteroid","hole"].includes(i.kind))continue;const n=gs(i),[c,d,l]=h.project(n);if(l<=0||c<0||c>Be||d<0||d>rt||vs(n,i.id))continue;const u=i.radius*h.focal/l;if(u<4&&i.kind!=="hole"){const p=i.kind==="star",f=p?Math.min(1,Math.sqrt(i.luminosity||.01)*D*8/X(n)):Z(u*1.9),g=(1-Ke((u-.3)/3.7))*f;if(g>.007){if(L.globalAlpha=g,p){const M=L.createRadialGradient(c,d,0,c,d,18);M.addColorStop(0,"#fffbea"),M.addColorStop(.21,"#ffdea477"),M.addColorStop(1,"#ff9b4500"),L.fillStyle=M,L.fillRect(c-18,d-18,36,36)}i0(c,d,p?1.8:1.04,"#fff"),L.globalAlpha=1}}(o&&a.labels&&i!==t&&i.kind!=="moon"&&i.kind!=="asteroid"&&i.kind!=="comet"&&h.distance>2e-8*D||o&&a.labels&&i.kind==="moon"&&i.parent===t.id&&h.distance<20*(i.a||0))&&Ge(i)}if(o&&r.mode===1){const[i,n,c]=r.eyePc;R("coords").textContent="XYZ   "+[i,n,c].map(d=>d.toFixed(2).replace(".",",")).join("   ")+"   пк"}}const Ta=new Map;function z(e,t=4){return isFinite(e)?(Ta.has(t)||Ta.set(t,new Intl.NumberFormat("ru-RU",{maximumSignificantDigits:t})),Math.abs(e)<1e-4&&e!==0||Math.abs(e)>=1e9?e.toExponential(t-1).replace(".",",").replace("e"," × 10^"):Ta.get(t).format(e)):"—"}function dt(e,t=4){return e>oa*.1?z(e/oa,t)+" св. лет":e>ie*.03?z(e/ie,t)+" а. е.":e>=1?z(e,t)+" км":z(e*1e3,t)+" м"}function r0(e){const t=new Date(Math.round((e-24405875e-1)*ds));return isFinite(t.getTime())?[t.toLocaleDateString("ru-RU",{timeZone:"UTC",day:"2-digit",month:"short",year:"numeric"}).replace(" г.",""),t.toISOString().split("T")[1].slice(0,8)+" UTC"]:[z(Math.abs(e-ae)/36525e4,5)+" млн лет",e>ae?"после J2000":"до J2000"]}function Bo(e){const t=e<0?"−":"",a=Math.abs(e);return a>=31557600?t+z(a/31557600,3)+" лет/с":a>=86400?t+z(a/86400,3)+" сут/с":a>=3600?t+z(a/3600,3)+" ч/с":t+z(a,4)+"×"}function c0(e){const t={},a=e.kind==="star",s=e.kind==="hole",o=["planet","moon","dwarf","asteroid","comet"].includes(e.kind);if(e.spectral&&(t["Спектральный класс"]=e.spectral),e.mass&&(t.Масса=a||s?z(e.mass/sa)+" M☉":z(e.mass/Na)+" M⊕"),e.radius&&(t[s?"Радиус Шварцшильда":a||o?"Радиус":"Характерный радиус"]=a?z(e.radius/ls)+" R☉":dt(e.radius,6)),e.temp&&(t.Температура=z(e.temp)+" К"),e.luminosity&&(t.Светимость=z(e.luminosity)+" L☉"),e.age&&(t.Возраст=e.age<1?z(e.age*1e3)+" млн лет":z(e.age)+" млрд лет"),e.metal!==void 0&&(t["Металличность [Fe/H]"]=z(e.metal)+" dex"),e.mag!==void 0&&(t["Видимая величина V"]=z(e.mag)+"ᵐ"),e.mass&&e.radius&&o&&(t["Средняя плотность¹"]=z(e.mass*3/(4*Math.PI*(e.radius*1e3)**3)/1e3)+" г/см³",t["Ускорение тяжести¹"]=z(66743e-15*e.mass/(e.radius*1e3)**2)+" м/с²"),e.atmosphere&&(t.Атмосфера=e.atmosphere),e.parent&&Q.has(e.parent)){const n=Q.get(e.parent);t["Центральное тело"]=n.name,Cs(e,n)&&(t["Приливное ускорение¹"]=z(Cs(e,n),3)+" м/с²")}e.period&&(t["Период обращения"]=z(e.period,6)+" сут"),e.rotation&&(t["Период вращения"]=z(e.rotation,6)+" ч"),e.tilt!=null&&(t["Наклон оси"]=z(e.tilt)+"°"),e.a&&(t[e.kind==="disk"?"Масштаб":"Большая полуось"]=dt(e.a,6)),e.ecc!=null&&(t.Эксцентриситет=z(e.ecc)),e.inclination!=null&&(t["Наклон орбиты"]=z(e.inclination)+"°"),ze(e)&&e.kind!=="disk"&&e.id!=="sun"&&(t["От Солнца сейчас"]=dt(X(xt(e,r.jd)),7),t["Расчёт орбиты"]=wo(r.jd)&&["planet","dwarf","moon"].includes(e.kind)&&["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune","moon","pluto"].includes(e.id)?"DE440s · интерполяция":"Приближённые элементы");const i=X(e.pos);return i&&(t["От Солнца"]=z(i,5)+" пк · "+dt(i*D,5),t["Долгота l, широта b"]=z((Math.atan2(e.pos[1],e.pos[0])/he*360+360)%360,6)+"°, "+z(Math.asin(Z(e.pos[2]/i,-1,1))/he*360,5)+"°",t["X / Y / Z, пк"]=e.pos.map(n=>z(n,5)).join(" / ")),e.velocity&&(t["Пространственная скорость¹"]=z(X(e.velocity)*D/31557600)+" км/с"),e.kind==="galaxy"&&(t["Скорость в модели¹"]=z(fo(we[0]/1e3))+" км/с"),{...t,...e.facts}}const Uo={"Диск и звёздные ассоциации":["./data/disk.png","./data/arms.bin.gz"],"Газ и пыль":["./data/sky/ism.png"],...mi,...Si};let Ft,Tt="",Pa=!1;async function Ko(){const e=navigator.serviceWorker.controller||Ft?.active;if(!e)throw Error("Обновите страницу после первой установки");if(!Tt){const t=new MessageChannel,a=new Promise((s,o)=>{const i=setTimeout(()=>o(new Error("Кэш недоступен")),4500);t.port1.onmessage=n=>{Tt=n.data,clearTimeout(i),s(Tt)}});e.postMessage({type:"key"},[t.port2]),await a}return"cosmos-packs-"+Tt}function l0(){"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).then(e=>{Ft=e;const t=()=>ee("Обновление готово. Примените его в разделе «Офлайн-карты».");e.waiting&&t(),e.addEventListener("updatefound",()=>{e.installing?.addEventListener("statechange",()=>{e.waiting&&navigator.serviceWorker.controller&&t()})}),navigator.onLine&&e.update().catch(s=>console.warn(s));let a=!!navigator.serviceWorker.controller;navigator.serviceWorker.oncontrollerchange=()=>{a&&location.reload(),a=!0}}).catch(e=>{console.warn(e),ee("Офлайн-кэш недоступен")})}function Vo(e,t){return t.filter(a=>e.some(s=>s.url===new URL(a,location.href).href)).length}async function d0(){if(!Ft||!navigator.serviceWorker||!("caches"in self))return"<p>Для офлайн-режима откройте сборку по HTTPS или на localhost. Разрешите браузеру хранить данные сайта.</p>";const e=await Ko(),t=await caches.open(e),a=await t.keys(),s=await navigator.storage?.estimate?.(),o=s?.usage?"Занято сайтом около "+(s.usage/1048576).toFixed(1)+" МБ.":"";return(Ft.waiting?'<button class="primary" data-action="cache:update">Установить обновление</button>':"")+"<p>Базовая модель хранится автоматически. Сохраните нужные области. "+o+"</p>"+Object.entries(Uo).map(([n,c],d)=>{const l=Vo(a,c),u=l===c.length;return'<button class="row" data-action="cache:'+d+'">'+O(u?"Check":"Download",17)+"<span>"+F(n)+"<small>"+(u?"Сохранено · удалить":l+" из "+c.length+" файлов")+"</small></span>"+O(u?"Trash2":"ChevronRight",16)+"</button>"}).join("")+'<button class="row" data-action="cache:clear">'+O("Trash2",16)+'Очистить кэш посещений</button><p class="hint">Размер кэша посещений ограничен 64 МБ. Сохранённые наборы хранятся отдельно. Для установки выберите в браузере «Установить приложение» или «На экран Домой».</p>'}async function u0(e){if(Pa)return;if(e==="update"){Ft?.waiting?.postMessage({type:"activate"});return}const t=await Ko();if(e==="clear"){await caches.delete("cosmos-visits-"+Tt),ee("Кэш посещений очищен");return}const a=await caches.open(t),s=Object.values(Uo)[+e],o=Vo(await a.keys(),s)===s.length;Pa=!0;try{let i=0,n=0;const c=async()=>{for(;i<s.length;){const l=s[i++];if(o)await a.delete(l);else if(!await a.match(l)){const p=await fetch(l);if(!p.ok)throw Error("Нет доступа к "+l);await a.put(l,p)}const u=document.querySelector('[data-action="cache:'+e+'"] small');n++,u&&(u.textContent=(o?"Удаление · ":"Загрузка · ")+n+"/"+s.length)}};if((await Promise.allSettled([c(),c(),c()])).some(l=>l.status==="rejected"))throw Error("Не удалось сохранить все файлы. Проверьте сеть и свободное место.");ee(o?"Набор удалён":"Сохранено для работы без сети")}finally{Pa=!1}}const pe=R("popup"),f0=["Обзор","Солнечная система","Звёзды","Туманности","Скопления","Экзопланеты","Рукава","Модели"],p0=["milky-way","sun","earth","sgr","saturn","orion","proxima","pillars","jupiter","pleiades","trappist-e","crab"],jo=["Исследование","Научный режим","Кинематографический","Структура галактики"],_o=["Орбитальная камера","Свободный полёт","Слежение"],Ms=["Видимый свет","Инфракрасный","Ультрафиолет","Экстремальный УФ","Рентгеновский","Радиодиапазон","Магнитограмма"],ut=[.1,.5,1,10,60,600,3600,86400,864e3,31557600,315576e5,315576e8,315576e9],h0={galaxy:"Orbit",star:"Sun",hole:"Aperture",satellite:"Shell",cluster:"Sparkles",planet:"Globe2",moon:"Moon",nebula:"Cloud",disk:"Orbit",region:"Waypoints",asteroid:"CircleDot",comet:"Star",dwarf:"Globe2"},_s={labels:"Названия объектов",orbits:"Орбиты в системе",arms:"Названия рукавов",grid:"Галактическая сетка",stars:"Старые звёзды и балдж",young:"Молодые звёзды",dust:"Межзвёздная пыль",gas:"Газ и области H II",formations:"Регионы звездообразования",catalog:"Звёзды HYG и Gaia",synthetic:"Модельные звёзды",dark:"Плотность тёмной материи"},Ys={resolution:["Разрешение",.4,2,.05],density:["Плотность звёзд",0,2,.05],range:["Дальность детализации",.1,2,.05],photosphere:["Фотосферы",0,1,.05],corona:["Корона",0,1,.05],nebula:["Туманности",0,1,.05],steps:["Шаги трассировки",8,128,1],air:["Атмосферы",0,1,.05],detail:["Детализация планет",0,1,.05],shadows:["Тени",0,1,.05],lens:["Линзирование",0,1,.05],aa:["Сглаживание",0,1,.05],bloom:["Свечение",0,1,.05],glass:["Преломление стекла",0,1,.05],fps:["Лимит кадров в секунду",15,120,5],memory:["Бюджет памяти, МБ",96,1024,16]};let me="",ht=0,Qe="",Oe=at,mt="",xe=0,ks=0,Ws=0,Xe,Yo=!1;const Ye=e=>"<h3>"+e+"</h3>",As=(e,t,a)=>'<button class="primary" data-action="'+F(e)+'">'+O(t,18)+a+"</button>",B=(e,t,a,s="",o=!1)=>'<button class="row '+(o?"active":"")+'" data-action="'+F(e)+'">'+O(t,19)+"<span>"+F(a)+"</span><small>"+F(s)+"</small>"+O(o?"Check":"ChevronRight",16)+"</button>";function Ot(e,t,a){return'<button class="row" role="switch" aria-checked="'+a+'" data-action="'+e+'"><span>'+t+'</span><i class="toggle"></i></button>'}function Bt(e,t,a,s,o,i){return'<label class="slider"><span>'+t+'</span><output id="out-'+e+'">'+z(a,4)+'</output><input type="range" aria-label="'+t+'" min="'+s+'" max="'+o+'" step="'+i+'" value="'+a+'" data-slider="'+e+'"></label>'}function m0(e){clearTimeout(Ws),R("toast").textContent=e,R("toast").className="visible",Ws=window.setTimeout(()=>R("toast").className="",3500)}function Xs(){if(!r.muted)try{Xe??=new AudioContext,Xe.state==="suspended"&&Xe.resume();const e=Xe.createOscillator(),t=Xe.createGain(),a=Xe.currentTime;e.frequency.setValueAtTime(960,a),e.frequency.exponentialRampToValueAtTime(660,a+.05),t.gain.setValueAtTime(.016,a),t.gain.exponentialRampToValueAtTime(1e-4,a+.065),e.connect(t),t.connect(Xe.destination),e.start(a),e.stop(a+.075)}catch(e){console.warn(e),r.muted=!0,ee("Звук недоступен в этом браузере")}}function g0(){R("ui").innerHTML=`
 <div id="markers"></div>
 <div id="brand"><button data-action="home" aria-label="Вернуться к Млечному Пути" title="Млечный Путь"><img src="./symbol.svg" alt="">COSMOS</button></div>
 <button class="glass" data-action="search" id="searchbar" aria-label="Поиск объектов">${O("Search",19)}<span>Поиск объектов</span><kbd>/</kbd></button>
 <div id="utility"><div class="glass stack">${V("library","Bookmark","Закладки и история")}${V("settings","Settings","Настройки")}${V("hide","EyeOff","Скрыть интерфейс · H")}</div>
 ${document.fullscreenEnabled?V("expand","Maximize","На весь экран","glass desktop"):""}</div>
 <div id="tools" class="glass stack">
 ${V("modes","Compass","Режим наблюдения","current",22)}${V("layers","Layers","Слои","",21)}${V("bands","Telescope","Спектральный диапазон","",22)}
 <i class="line"></i>${V("system","Orbit","Звёздные системы","",23)}${V("earth","Earth","Вернуться к Земле","",21)}</div>
 <div id="zoom"><div class="glass stack">${V("plus","Plus","Приблизить")}${V("minus","Minus","Отдалить")}</div>${V("center","LocateFixed","Сфокусироваться на объекте","glass")}</div>
 <div id="object"></div>
 <div id="playback" class="glass stack">
 <button id="date" data-action="time" title="Астрономическое время"><span id="date-day"></span><small id="date-time"></small></button>
 <i class="line"></i>${V("slower","Rewind","Замедлить","",17)}${V("pause","Pause","Пауза · Пробел","",16)}${V("faster","FastForward","Ускорить","",17)}
 <i class="line"></i><button data-action="rate" title="Скорость времени" id="rate"></button></div>
 <div id="camera"><div id="scale"></div><button data-action="camera" class="glass" id="camera-mode"></button></div>
 <div id="status"></div><div id="coords"></div><div id="stats"></div><div id="flight" hidden></div>`,document.body.insertAdjacentHTML("beforeend",V("hide","Eye","Показать интерфейс · H","glass reveal")),bt()}let Js="",$s="",Zs=NaN,Qs="",eo=-1,to=0,ns=-1,ao="?";function bt(){const e=h.body;Js!==e.id&&(R("object").innerHTML='<button data-action="current"><small><i></i>'+F(e.kind==="galaxy"?"Галактика":ms(e))+"</small><strong>"+F(e.name)+O("Info",18)+"</strong><span>"+O("MoveHorizontal",15)+'<span id="distance"></span></span></button>',Js=e.id,ns=-1),eo!==h.mode&&(R("camera-mode").innerHTML=O(["Orbit","Navigation2","Focus"][h.mode],18)+"<span>"+_o[h.mode]+"</span>"+O("ChevronDown",14),eo=h.mode);const t=r.layers,a=[r.mode?jo[r.mode]:"",r.band?Ms[r.band]+" · условные цвета":"",t.dark?"Тёмная материя · NFW":"",r.beta?"Наблюдатель "+z(r.beta)+" c":"",Math.abs(r.utc-ae)>36525?"Вне точных эфемерид · оценка":""].filter(Boolean).join("   ·   ");Qs!==a&&(R("status").textContent=a,Qs=a),R("coords").hidden=r.mode!==1,R("stats").hidden=!r.diagnostic,R("ui").classList.toggle("cinema",r.mode===2),document.body.classList.toggle("clear",r.hidden),document.querySelectorAll("#tools button").forEach(s=>s.classList.toggle("selected",s.getAttribute("data-action")===me)),rs()}function rs(){const e=Math.floor(r.utc*86400).toString();if(e!==$s){const[s,o]=r0(r.utc);R("date-day").textContent=s,R("date-time").textContent=o,$s=e}if(Zs!==r.speed){const s=R("pause")||document.querySelector('[data-action="pause"]');s.innerHTML=O(r.speed?"Pause":"Play",16),s.title=r.speed?"Пауза · Пробел":"Продолжить · Пробел",s.setAttribute("aria-label",s.title),R("rate").innerHTML=Bo(r.speed||r.lastRate)+O("ChevronDown",14),Zs=r.speed}const t=X(h.eye);if(ns!==t||to!==h.focal){ns=t,to=h.focal,R("distance").textContent=dt(t,6);const s=t/h.focal*108,o=s>oa?oa:s>ie?ie:1;let i=Math.pow(10,Math.floor(Math.log10(s/o)));const n=s/(o*i),c=(n>5?5:n>2?2:1)*i*o;R("scale").innerHTML="<span>"+dt(c,3)+'</span><i style="width:'+Math.round(h.focal*c/t)+'px"></i>'}r.diagnostic&&(R("stats").textContent=r.api+"  ·  "+z(r.fps,3)+" кадр/с  ·  "+z(r.count,6)+" точек  ·  "+z(Do()/1048576,3)+" МБ карт");const a=r.loading?"Загрузка · "+r.loading:h.flight?"Перелёт · "+h.body.name:"";ao!==a&&(R("flight").textContent=a,R("flight").hidden=!a,ao=a)}function $(){xe++,pe.hidden=!0,pe.innerHTML="",me="",mt="",U(),bt()}function ne(e,t,a,s=!1){const o=me===e&&pe.querySelector(".scroll")?.scrollTop||0;me=e,xe++,pe.hidden=!1,pe.className="glass sheet "+e,pe.innerHTML="<header>"+(s?V("back","ArrowLeft","Назад"):"")+"<h2>"+F(t)+"</h2>"+V("close","X","Закрыть · Esc","",19)+'</header><div class="scroll">'+a+"</div>",pe.querySelector(".scroll").scrollTop=o,U(),bt()}function v0(e){return'<button class="row result" data-action="inspect:'+F(e.id)+'"><i>'+O(h0[e.kind],19)+"</i><span>"+F(e.name)+"<small>"+F(ms(e)+(e.spectral?" · "+e.spectral:"")+(e.origin==="генерация"?" · модель":""))+"</small></span>"+O("ChevronRight",16)+"</button>"}function gt(e){return e.map(v0).join("")}function so(e){return gt(e.map(t=>Q.get(t)).filter(t=>!!t))}async function y0(e,t){const a=await Promise.allSettled(e.map(o=>wt(o)));if(t!==xe)return;const s=[];for(const o of a)o.status==="fulfilled"&&o.value&&s.push(o.value);R("results").innerHTML=gt(s)+(s.length<e.length?"<p>Часть записей недоступна офлайн.</p>":"")}function oo(){const e=++xe,t=Qe.trim();if(!t){const s=[p0,[...Me,...xa].map(o=>o.id),["sun",...Se.filter(o=>["star","hole"].includes(o.kind)).map(o=>o.id)],Se.filter(o=>o.kind==="nebula").map(o=>o.id),Se.filter(o=>["cluster","satellite"].includes(o.kind)).map(o=>o.id),Se.filter(o=>o.kind==="planet").map(o=>o.id),fs.map(o=>o.id),r.nearby.length?r.nearby:["CS_12_96_0_0","CS_-100_0_0_3","CS_8_50_0_0"]];if(R("results").innerHTML=ht===7?'<p>Звёзды и их системы сгенерированы по статистической модели.</p><div id="models"></div>':so(s[ht]),ht===7){const o=s[7].slice(0,20);Promise.all(o.map(i=>wt(i))).then(()=>{e===xe&&(R("models").innerHTML=so(o))})}return}const a=qi(t);R("results").innerHTML=gt(a)+'<p class="hint">Поиск в каталогах…</p>',window.setTimeout(async()=>{if(e===xe)try{const s=await Ni(t);if(e!==xe)return;const o=[...new Map([...a,...s].map(i=>[i.id,i])).values()];R("results").innerHTML=o.length?gt(o):"<p>Совпадений нет. Попробуйте другое название или идентификатор HIP, HD, Gaia.</p>"}catch(s){console.warn(s),e===xe&&(R("results").innerHTML=gt(a)+"<p>Дополнительные каталоги недоступны. Проверьте подключение.</p>")}},200)}function Ea(){ne("search","Поиск объектов",'<label class="input">'+O("Search",18)+'<input autocomplete="off" type="search" placeholder="Название, HIP, HD, Gaia…" id="query" value="'+F(Qe)+'"></label><div class="tabs">'+f0.map((t,a)=>'<button data-action="cat:'+a+'" class="'+(ht===a?"on":"")+'">'+t+"</button>").join("")+'</div><div id="results"></div>');const e=R("query");e.focus({preventScroll:!0}),e.setSelectionRange(Qe.length,Qe.length),e.oninput=()=>{Qe=e.value,pe.querySelector(".scroll").scrollTop=0,oo()},e.onkeydown=t=>{t.key==="Enter"&&R("results").querySelector("button")?.click()},oo()}function ea(e){me!=="inspect"&&(mt=me),Oe=e,Fo(e);const t=r.marks.includes(e.id),a=c0(e),s=wa(e).filter(c=>c.id!==e.id),o=Object.keys(a).some(c=>c.includes("¹")),i=e.kind==="planet"&&!ze(e)?"Внешность планеты и неизвестные элементы орбиты смоделированы.":"",n=e.kind==="star"?"Детали фотосферы и активность показаны по модели.":e.kind==="nebula"?"Объёмная структура восстановлена приближённо.":i;ne("inspect",e.name,`
 <div class="eyebrow">${F(ms(e))} · ${e.origin}</div><p>${F(e.desc||"")}${n?" "+F(n):""}</p>
 <div class="actions">${As("fly",e.id===h.body.id?"LocateFixed":"Navigation2",e.id===h.body.id?"Сфокусироваться":"Перелететь")}${V("mark","Bookmark",t?"Удалить из закладок":"Добавить в закладки",t?"marked":"")}</div>
 ${s.length?B("neighbors","Orbit","Объекты системы",String(s.length+1)):""}
 ${Ye("Научный инспектор")}<dl>${Object.entries(a).map(([c,d])=>"<dt>"+F(c)+"</dt><dd>"+F(d)+"</dd>").join("")}</dl>
 ${o?'<p class="hint">¹ Расчёт по параметрам объекта. Точность ограничена исходными данными.</p>':""}
 ${Ye("Источник данных")}<p>${F(e.source)}</p>`,!!mt)}function Ia(e){const t=wa(e),a=Q.get(e.parent||"")||e,s=t.filter(n=>n.parent===a.id&&n.kind!=="disk"&&n.kind!=="comet").map(n=>n.a||0),i=(ze(e)&&a.id==="sun"?36*ie:Math.max(...s))>0?As("survey:"+a.id,"Orbit","Показать орбиты"):"";ne("system",a.name==="Солнце"?"Солнечная система":a.name,i+gt(t))}function Da(e=!1){const t=e?r.history:r.marks;Yo=e,ne("library","Моя коллекция",'<div class="tabs"><button class="'+(e?"":"on")+'" data-action="saved">Закладки</button><button class="'+(e?"on":"")+'" data-action="history">История</button></div><div id="results">'+(t.length?"":e?"<p>Здесь появятся посещённые объекты.</p>":"<p>Нажмите на значок закладки в карточке объекта, чтобы сохранить его здесь.</p>"+B("search","Search","Найти объект"))+"</div>"),t.length&&y0(t,xe)}function x0(){const e=["Свободный выбор целей и масштаба","Координаты, физические слои, орбиты","Плавный обзор с минимумом интерфейса","Сетка, рукава и области звездообразования"];ne("modes","Наблюдение",jo.map((t,a)=>'<button data-action="mode:'+a+'" class="row mode '+(a===r.mode?"active":"")+'">'+O(["Compass","ScanSearch","Aperture","Layers"][a])+"<span>"+t+"<small>"+e[a]+"</small></span>"+(a===r.mode?O("Check",17):"")+"</button>").join("")+Ye("Инструменты")+B("bands","Telescope","Диапазон",Ms[r.band])+B("layers","Layers","Слои")+B("camera","Camera","Камера")+B("current","Info","Научный инспектор"))}function La(){ne("layers","Слои",Object.keys(_s).map((e,t)=>(t===0?Ye("Ориентиры"):t===4?Ye("Галактика"):t===9?Ye("Звёздные данные"):"")+Ot("layer:"+e,_s[e],r.layers[e])).join("")+'<p class="hint">Контуры плотности тёмной материи доступны в научном режиме. Показывается аналитическая модель NFW.</p>'+B("nolayers","EyeOff","Убрать все обозначения"))}function b0(){ne("bands","Спектр",Ms.map((e,t)=>t===6&&h.body.kind!=="star"?"":B("band:"+t,t===5?"Radio":t===6?"Waves":"SunMedium",e,"",t===r.band)).join("")+Bt("exp","Экспозиция, EV",r.exp,-5,4,.1)+'<p class="hint">Все диапазоны, кроме видимого, показаны в условных цветах. Это расчётные каналы, без привязки к конкретному наблюдению.</p>')}function qa(){ne("camera","Камера",_o.map((e,t)=>B("cam:"+t,["Orbit","Navigation2","Focus"][t],e,"",t===h.mode)).join("")+Ot("spin","Автоматическое вращение",r.spin)+Ot("lockView","Сохранять ракурс при перелёте",h.lockView)+Bt("speed","Скорость полёта",h.speed,.1,10,.1)+Bt("beta","Скорость наблюдателя, доли c",r.beta,0,.4,.01)+'<p class="hint">Виртуальная скорость полёта зависит от масштаба. Скорость наблюдателя отдельно задаёт аберрацию и доплеровский сдвиг точечных звёзд.</p>'+B("center","LocateFixed","Сбросить вид")+B("help","CircleHelp","Управление"))}function io(){const e=new Date(Math.round((r.utc-24405875e-1)*ds)),t=Number.isFinite(e.getTime())&&e.getUTCFullYear()>0?e.toISOString().slice(0,19):"";ne("time","Астрономическое время",'<p>Дата и время в UTC</p><div class="input"><input aria-label="Дата и время UTC" id="datetime" type="datetime-local" step="1" value="'+t+'"></div>'+As("settime","CalendarDays","Применить дату")+B("now","Clock3","Сейчас")+B("epoch","RotateCcw","Эпоха J2000")+B("reverse","Rewind","Направление",r.speed<0?"Назад":"Вперёд")+Ye("Ход времени")+'<div class="tabs rates">'+ut.map((a,s)=>'<button class="'+(Math.abs(r.speed)===a?"on":"")+'" data-action="speed:'+s+'">'+Bo(a)+"</button>").join("")+'</div><p class="hint">За пределами 1950–2100 применяются приближённые орбиты. Эволюция на миллионах лет условна. Для модели систем вблизи J2000 учитываются взаимные возмущения.</p>')}function Xt(){ne("settings","Настройки",B("quality","SlidersVertical","Графика",To[r.profile])+B("offline","HardDrive","Офлайн-карты")+B("camera","Camera","Камера")+Ot("audio","Звуки интерфейса",!r.muted)+Ot("stats","Диагностика",r.diagnostic)+Bt("exp","Экспозиция, EV",r.exp,-5,4,.1)+B("help","CircleHelp","Управление")+B("about","BookOpen","Данные и модели")+'<p class="hint">'+F(r.api)+" · COSMOS 1.0</p>")}function w0(){ne("quality","Графика",'<div class="tabs">'+To.map((e,t)=>'<button class="'+(t===r.profile?"on":"")+'" data-action="quality:'+t+'">'+e+"</button>").join("")+"</div>"+Ye("Параметры")+Object.keys(Ys).map(e=>{const[t,a,s,o]=Ys[e];return Bt(e,t,r.q[e],a,s,o)}).join("")+'<p class="hint">Разрешение автоматически снижается при долгих кадрах. Бюджет памяти регулирует карты и кэш каталога, расход процесса браузера может быть выше.</p>',!0)}function M0(){ne("help","Управление","<dl>"+[["Поворот","Перетаскивание"],["Приближение","Колесо или щипок"],["Крен","Поворот двумя пальцами"],["Сдвиг","Правая кнопка или Shift"],["Перемещение","W A S D · Q и E"],["Выбор","Нажатие на метку"],["Фокус","Двойное нажатие или F"],["Поиск","/"],["Пауза","Пробел"],["Скрыть интерфейс","H"],["Вернуться к галактике","Home"],["Закрыть","Esc"]].map(([e,t])=>"<dt>"+e+"</dt><dd>"+t+"</dd>").join("")+"</dl><p>Для быстрого перелёта выберите объект в поиске, затем нажмите «Перелететь». Скачайте данные перед работой без сети.</p>"+B("offline","Download","Офлайн-карты"))}function k0(){ne("about","Данные и модели",'<p>Геометрия рукавов основана на мазерных измерениях BeSSeL. Дальняя сторона, часть газовых полей и детали поверхностей реконструированы. Свет звёзд рассчитан по спектру теплового излучения.</p><p>Яркие звёзды HYG 4.1 и данные Hipparcos, ближайшие звёзды Gaia EDR3 GCNS, экзопланеты NASA Exoplanet Archive. Идентификаторы CS обозначают синтетические системы. Измерения и оценочные величины приведены в карточках.</p><p>В системе Солнца использованы JPL DE440s и средние элементы, карты NASA и GEBCO. Спектральные каналы и межзвёздная среда иллюстративны. Перелёт камеры не соответствует движению физического тела.</p><p class="hint">HYG и OpenNGC · CC BY-SA 4.0. Данные Gaia · ESA, Gaia, DPAC. Подробные условия и источники прилагаются к сборке.</p><a class="doc" href="./sources.html" target="_blank" rel="noopener">Источники и лицензии '+O("ArrowUpRight",15)+"</a>")}function cs(e){e===2&&(ks=r.mode),r.mode=e,Object.assign(r.layers,{labels:e!==2,orbits:e===1,grid:e===3,arms:e===3,formations:e===3,dark:!1}),r.spin=e===2,e===3&&h.body.kind!=="galaxy"&&Ue(at),$()}function no(e){const t=r.speed||r.lastRate,a=e===1?ut.find(s=>s>Math.abs(t))||ut.at(-1):[...ut].reverse().find(s=>s<Math.abs(t))||ut[0];r.speed=Math.sign(t)*a}async function Wo(e){const[t,...a]=e.split(":"),s=a.join(":"),o=Number(s),i=r.layers;switch(Xs(),t){case"back":me==="quality"||me==="offline"?Xt():mt==="library"?Da(Yo):mt==="system"?Ia(Oe):mt==="search"?Ea():$();break;case"close":$();break;case"search":Qe="",ht=0,Ea();break;case"cat":Qe="",ht=o,Ea(),pe.querySelector(".scroll").scrollTop=0;break;case"current":ea(h.body);break;case"inspect":{const n=await wt(s);if(n&&/^ex[ph]\d+$/.test(n.id))for(const c of await Co(n.id))Q.set(c.id,c);n?ea(n):ee("Запись недоступна офлайн");break}case"mark":r.marks=r.marks.includes(Oe.id)?r.marks.filter(n=>n!==Oe.id):[Oe.id,...r.marks],Ce("bookmarks",r.marks),ea(Oe);break;case"saved":case"library":Da();break;case"history":Da(!0);break;case"modes":r.mode===2?cs(ks):x0();break;case"mode":cs(o);break;case"system":Ia(h.body.kind==="star"||h.body.parent?h.body:Me[0]);break;case"neighbors":Ia(Oe);break;case"fly":$(),await Ue(Oe);break;case"survey":{const n=Q.get(s),c=ze(n)&&s==="sun"?36*ie:Math.max(...wa(n).filter(d=>d.parent===s&&d.kind!=="disk"&&d.kind!=="comet").map(d=>d.a||0));r.layers.orbits=r.layers.labels=!0,$(),await Ue(n,!1,c*3.35);break}case"center":$(),await Ue(h.body);break;case"home":$(),await Ue(at);break;case"earth":$(),await Ue(Q.get("earth"));break;case"plus":h.zoom(-.66);break;case"minus":h.zoom(.66);break;case"layers":La();break;case"layer":{const n=s;i[n]=!i[n],n==="dark"&&i.dark&&r.mode!==3&&(r.mode=1),(n==="catalog"||n==="synthetic")&&qo(),La();break}case"nolayers":Object.assign(i,{labels:!1,orbits:!1,arms:!1,grid:!1,dark:!1,formations:!1}),La();break;case"bands":b0();break;case"band":r.band=o,$();break;case"camera":qa();break;case"cam":h.mode=o,o!==1&&(h.offset=[0,0,0],h.manual=!1),$();break;case"lockView":h.lockView=!h.lockView,Ce("lockView",h.lockView),qa();break;case"spin":r.spin=!r.spin,qa();break;case"help":M0();break;case"time":case"rate":io();break;case"epoch":r.utc=ae-64.184/86400,r.speed=0,$();break;case"now":r.utc=Lt(Date.now()),r.speed=1,$();break;case"settime":{const n=Date.parse(R("datetime").value+"Z");isFinite(n)?(r.utc=Lt(n),r.speed=0,$()):ee("Укажите допустимую дату и время");break}case"reverse":r.speed=-(r.speed||r.lastRate),io();break;case"speed":r.speed=ut[o]*Math.sign(r.speed||r.lastRate),$();break;case"slower":no(-1);break;case"faster":no(1);break;case"pause":r.speed?(r.lastRate=r.speed,r.speed=0):r.speed=r.lastRate;break;case"settings":Xt();break;case"stats":r.diagnostic=!r.diagnostic,Xt();break;case"quality":s&&(o===6?Ce("custom",r.q):r.q=Wa(o),r.profile=o,r.scale=1,Ce("quality",o),Lo()),w0();break;case"audio":r.muted=!r.muted,Ce("muted",r.muted),r.muted||Xs(),Xt();break;case"offline":{ne("offline","Офлайн-карты","<p>Проверка кэша…</p>",!0);const n=xe,c=await d0();n===xe&&ne("offline","Офлайн-карты",c,!0);break}case"cache":await u0(s),me==="offline"&&await Wo("offline");break;case"about":k0();break;case"hide":r.hidden=!r.hidden,$();break;case"expand":document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen();break;default:throw Error("Неизвестное действие "+t)}U(),bt()}const ta=e=>Wo(e).catch(t=>{console.warn(t),ee("Не удалось выполнить действие. "+String(t.message||t).slice(0,100))});function A0(){g0(),window.addEventListener("statuschange",e=>m0(e.detail)),document.addEventListener("click",e=>{const t=e.target.closest("[data-action]");t&&ta(t.dataset.action)}),document.addEventListener("fullscreenchange",()=>{const e=document.querySelector('[data-action="expand"]');e&&(e.innerHTML=O(document.fullscreenElement?"Minimize":"Maximize"))}),document.addEventListener("keydown",e=>{if(e.key==="Escape"){me?$():r.hidden?ta("hide"):r.mode===2&&cs(ks);return}if(e.target instanceof HTMLInputElement||e.ctrlKey||e.altKey||e.metaKey)return;const t={Space:"pause",Slash:"search",KeyH:"hide",Home:"home",KeyF:"center",KeyI:"current",KeyL:"layers"};t[e.code]&&!e.repeat?(e.preventDefault(),ta(t[e.code])):me||(h.keys.add(e.code),U())}),window.addEventListener("keyup",e=>h.keys.delete(e.code)),window.addEventListener("blur",()=>h.keys.clear()),pe.oninput=e=>{const t=e.target,a=t.dataset.slider;if(!a)return;const s=+t.value;R("out-"+a).textContent=z(s),a==="exp"?(r.exp=s,Ce("exposure",s)):a==="beta"?r.beta=s:a==="speed"?h.speed=s:(r.q[a]=s,r.profile=6,r.scale=1,Ce("quality",6),Ce("custom",r.q),pe.querySelectorAll(".tabs button").forEach((o,i)=>o.classList.toggle("on",i===6))),U(),bt()},pe.onchange=e=>{["density","range","memory"].includes(e.target.dataset.slider||"")&&Lo()},window.addEventListener("destination",bt)}function S0(e,t){me&&($(),!e||!t)||(e?wt(e).then(a=>{a&&(t?Ue(a):ea(a))}).catch(a=>{console.warn(a),ee("Не удалось открыть карточку")}):t&&ta("center"))}let Ss=!1,Xo=!1,It=0,zt=0,Rt=0,ro=0,Jt=0,$t=0;const aa=[],Jo={cam:h,state:r,metrics:aa,get engine(){return be},go:async(e,t=!1)=>{const a=await wt(e);a&&await Ue(a,t)}};Object.assign(window,{cosmos:Jo});function zs(e){console.error(e),Xo=!0;const t=R("splash");t.className="failure",t.innerHTML="<b>COSMOS</b><p>Не удалось запустить графику.</p><span>"+F(String(e).slice(0,200))+'</span><button id="restart">Перезапустить в WebGL 2</button>',R("restart").onclick=()=>{location.replace(location.pathname+"?webgl=1"),location.reload()}}function co(){h.resize(innerWidth,innerHeight),U()}function z0(e){if(Xo||(requestAnimationFrame($o),!Ss||document.hidden))return;const t=It?(e-It)/1e3:0;It=e;const a=Math.min(.14,t);r.spin&&!h.flight&&(h.turn(a*.043,0),U()),h.mode===2&&!h.flight&&h.body.rotation&&r.speed&&(h.turn(t*r.speed*Math.PI*2/(h.body.rotation*3600),0),U());const s=!!h.flight;let o=h.tick(s?t:a);r.flying&&!h.flight&&(r.flying=!1,o=!0),o&&(ro=e,r.dirty=!0),Math.abs(r.utc-ae)>36525e7&&(r.utc=ae+Math.sign(r.utc-ae)*36525e7,r.speed=0,ee("Граница модели · 1 млрд лет от эпохи J2000"));const i=r.spin||r.speed!==0&&(Math.abs(r.speed)>=31557600||!["galaxy","cluster","satellite","region","nebula","disk"].includes(h.body.kind)||h.body.kind==="disk"&&Math.abs(r.speed)>600),n=!r.spin&&Math.abs(r.speed)<=10&&!r.flying&&h.mode!==2&&["planet","moon","asteroid","comet","dwarf"].includes(h.body.kind);if(!r.dirty&&n&&e-zt<450){e-Rt>=190&&(rs(),Rt=e);return}if(!(!r.dirty&&!i&&e-Rt<190)&&!(e-zt<1e3/r.q.fps-.9&&(!r.dirty||o))){if(Xa(0),r.dirty||i){const c=e-zt;if(zt&&r.q.fps>0){const d=1e3/Math.min(r.q.fps,60);r.fps=r.fps?r.fps*.8+.2*1e3/c:1e3/c,(o||i)&&(Jt=c>d*1.7?Jt+1:0,$t=c<d*1.12?$t+1:0,s&&c>110&&(r.scale=Math.min(.52,r.scale)),Jt>3&&r.scale>.48&&(r.scale=Math.max(.48,r.scale-.13),Jt=0),$t>70&&r.scale<1&&(r.scale=Math.min(1,r.scale+.075),$t=0))}!h.flight&&s&&!r.spin&&(r.scale=1);try{r.dirty=!1,R1(),n0(),zt=e,aa.push(performance.now()),aa.length>2048&&aa.splice(0,256),window.done||(R("splash").classList.add("done"),window.done=!0,setTimeout(U,300))}catch(d){zs(d);return}}!i&&!o&&r.scale<1&&e-ro>500&&(r.scale=1,U()),(e-Rt>=100||o)&&(rs(),Rt=e)}}let Dt=0;function $o(e){!document.hidden&&Ss&&Dt&&r.speed!==0&&(r.utc+=(e-Dt)*r.speed/864e5,r.jd=us(r.utc)),Dt=e,z0(e)}async function R0(){A0(),co(),window.addEventListener("resize",co),document.addEventListener("visibilitychange",()=>{It=Dt=0,U()}),window.addEventListener("fatal",t=>zs(t.detail)),window.addEventListener("canvasready",t=>{const a=t.detail;h.attach(a,U,(s,o,i)=>S0(z1(s,o),i)),Ss=!0,It=Dt=0}),window.addEventListener("preflight",t=>Fo(t.detail)),window.addEventListener("destination",t=>A1(t.detail)),window.addEventListener("offline",()=>ee("Без сети · доступны сохранённые области")),window.addEventListener("online",()=>ee("Подключение восстановлено")),l0(),Zo(),requestAnimationFrame($o),await Oo(R("sky"));const e=new URLSearchParams(location.search);e.has("object")&&await Jo.go(e.get("object"),!0)}R0().catch(zs);
