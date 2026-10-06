

const lang='en';
const L=x=>Array.isArray(x)?x[0]:x;
const UI={
 tagline:['Every calculator you need, in one beautiful place'],
 heroSub:['Mortgage, loan, tax and investment calculators, plus health, math, date and conversion tools — fast, private and free. Everything runs in your browser.'],
 search:['Search calculators…'],all:['All'],popular:['Popular calculators'],
 home:['Home'],result:['Result'],save:['Save to history'],share:['Share'],reset:['Reset'],
 history:['Recent results'],clear:['Clear'],copied:['Link copied'],saved:['Saved'],
 how:['How to use'],howT:['Enter your values and the result updates instantly. Use Save to keep a result in your history and Share to copy a link that restores your inputs. Nothing is sent to a server.'],
 formula:['Formula'],faq:['Frequently asked questions'],
 q1:['Is my data stored or sent anywhere?'],a1:['No. All calculations run locally in your browser. History is kept only in your device storage.'],
 q2:['How accurate are the results?'],a2:['Results follow standard published formulas and are for informational purposes. For financial, tax or medical decisions consult a qualified professional.'],
 disc:['For informational purposes only; not financial, legal or medical advice.'],
 ad:['Advertisement'],invalid:['Enter a valid number'],range:['Out of allowed range'],
 about:['About'],privacy:['Privacy Policy'],terms:['Terms'],contact:['Contact'],
 none:['No calculators found'],related:['Related calculators'],cats:['Categories'],
 year:['Year'],balance:['Balance'],interest:['Interest'],contrib:['Contributions'],
 regen:['Generate again'],
};
const T=k=>L(UI[k]);
const CATS=[
 {id:'financial',n:['Financial'],i:'💰'},{id:'health',n:['Health & Fitness'],i:'🩺'},
 {id:'math',n:['Math'],i:'📐'},{id:'other',n:['Date, Time & Other'],i:'🧰'}];
const num=(id,en,d,u,min,max,step)=>({id,t:'number',l:[en],d,u,min,max,step:step||'any'});
const sel=(id,en,o,d)=>({id,t:'select',l:[en],o,d:d??o[0][0]});
const dat=(id,en,d,off)=>({id,t:'date',l:[en],d,off});
const txt=(id,en,d)=>({id,t:'text',l:[en],d});
const f2=n=>Number.isFinite(n)?n.toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2}):'—';
const f0=n=>Number.isFinite(n)?n.toLocaleString('en-US',{maximumFractionDigits:0}):'—';
const fN=(n,d=4)=>Number.isFinite(n)?(+n.toFixed(d)).toLocaleString('en-US',{maximumFractionDigits:d}):'—';
const pmt=(P,apr,n)=>{const r=apr/1200;return r===0?P/n:P*r/(1-Math.pow(1+r,-n))};
const today=()=>new Date().toISOString().slice(0,10);
const D=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(Date.UTC(y,m-1,d))};
const iso=d=>d.toISOString().slice(0,10);
const R=(l,v)=>[l,v];
function loanChart(P,apr,n,extra=0,taxIns=0){const r=apr/1200,m=pmt(P,apr,n);let b=P,ci=0,cp=0,bal=[P],int=[0],pay=[0];
 for(let i=1;i<=n&&b>0.005;i++){const it=b*r;let pr=m-it+extra;if(pr>b)pr=b;b-=pr;ci+=it;cp+=pr+it;bal.push(b);int.push(ci);pay.push(cp)}
 const parts=[['Principal',P,'#2f7de1'],['Interest',ci,'#7fb800']];if(taxIns>0)parts.push(['Taxes, insurance & other',taxIns,'#f5a623']);
 return{donut:parts,interest:ci,line:{xl:'Month',series:[['Balance','#2f7de1',bal],['Interest paid','#7fb800',int],['Total paid','#b00020',pay]]}}}function amort(P,apr,months,extra=0){const r=apr/1200,m=pmt(P,apr,months);let b=P,rows=[],yi=0,yp=0,k=months;
 for(let i=1;i<=months&&b>0.005;i++){const it=b*r;let pr=m+extra-it;if(pr>b)pr=b;b=Math.max(0,b-pr);k=i;yi+=it;yp+=pr;
  if(i%12===0||b<=0.005)rows.push([Math.ceil(i/12),f2(yp),f2(yi),f2(b)]),yi=0,yp=0}
 return{head:[T('year'),'Principal',T('interest'),T('balance')],rows,months:k}}
// Solve for the annual rate that makes a level payment match a target.
// The payment rises monotonically with the rate, so bisection is stable and needs
// no Newton step guard. APR and savings-goal both invert a closed-form payment
// equation, which cannot be solved for the rate directly.
const solveRate=(amt,pay,n,hi=2.99)=>{if(!(amt>0&&n>0))return 0;
  const f=r=>pmt(amt,r*100,n)-pay;
  if(f(0)>=0)return 0;
  let lo=0;
  for(let i=0;i<100&&f(hi)<0;i++)hi*=2;
  for(let i=0;i<100;i++){const m=(lo+hi)/2;if(f(m)<0)lo=m;else hi=m}
  return (lo+hi)/2};
// Future value of a starting balance plus a repeated deposit, at an annual rate
// compounded n times per year over t years.
const fvSeries=(p,pmt_,r,t,n)=>{const i=r/n;let v=p*(1+i)**(n*t),g=(Math.pow(1+i,n*t)-1)/i;return v+pmt_*g};
const frac=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b){[a,b]=[b,a%b]}return a||1};
// Regularized incomplete beta for an exact two-sided Student t p-value. The
// continued fraction is stable across the calculator's supported sample sizes.
const logGamma=z=>{const p=[.9999999999998099,676.5203681218851,-1259.1392167224028,771.3234287776531,-176.6150291621406,12.507343278686905,-.13857109526572012,9.984369578019572e-6,1.5056327351493116e-7];if(z<.5)return Math.log(Math.PI)-Math.log(Math.sin(Math.PI*z))-logGamma(1-z);z-=1;let x=p[0];for(let i=1;i<p.length;i++)x+=p[i]/(z+i);const t=z+7.5;return .5*Math.log(2*Math.PI)+(z+.5)*Math.log(t)-t+Math.log(x)};
const betaFraction=(a,b,x)=>{const MAX=200,EPS=3e-14,TINY=1e-300;let qab=a+b,qap=a+1,qam=a-1,c=1,d=1-qab*x/qap;if(Math.abs(d)<TINY)d=TINY;d=1/d;let h=d;for(let m=1;m<=MAX;m++){const m2=2*m;let aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<TINY)d=TINY;c=1+aa/c;if(Math.abs(c)<TINY)c=TINY;d=1/d;h*=d*c;aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(Math.abs(d)<TINY)d=TINY;c=1+aa/c;if(Math.abs(c)<TINY)c=TINY;d=1/d;const del=d*c;h*=del;if(Math.abs(del-1)<EPS)break}return h};
const regBeta=(x,a,b)=>{if(x<=0)return 0;if(x>=1)return 1;const bt=Math.exp(logGamma(a+b)-logGamma(a)-logGamma(b)+a*Math.log(x)+b*Math.log1p(-x));return x<(a+1)/(a+b+2)?bt*betaFraction(a,b,x)/a:1-bt*betaFraction(b,a,1-x)/b};
const studentTP=(t,df)=>regBeta(df/(df+t*t),df/2,.5);
const CONV={
 length:{n:['Length'],u:{m:['Meter',1],km:['Kilometer',1000],cm:['Centimeter',.01],mm:['Millimeter',.001],mi:['Mile',1609.344],yd:['Yard',.9144],ft:['Foot',.3048],in:['Inch',.0254]}},
 weight:{n:['Weight'],u:{kg:['Kilogram',1],g:['Gram',.001],mg:['Milligram',1e-6],lb:['Pound',.45359237],oz:['Ounce',.028349523],t:['Metric ton',1000]}},
 volume:{n:['Volume'],u:{l:['Liter',1],ml:['Milliliter',.001],gal:['US gallon',3.785411784],qt:['US quart',.946352946],cup:['US cup',.2365882365],floz:['US fl oz',.0295735296]}},
 speed:{n:['Speed'],u:{ms:['m/s',1],kmh:['km/h',.2777777778],mph:['mph',.44704],kn:['Knot',.5144444444]}},
 data:{n:['Data size'],u:{B:['Byte',1],KB:['Kilobyte',1e3],MB:['Megabyte',1e6],GB:['Gigabyte',1e9],TB:['Terabyte',1e12]}},
 temp:{n:['Temperature'],u:{C:['Celsius'],F:['Fahrenheit'],K:['Kelvin']}}};
const convOpts=c=>Object.entries(CONV[c]?.u ?? {}).map(([k,v])=>[k,v[0],v[1]]);
const GR=[['4','A (4.0)'],['3.7','A- (3.7)'],['3.3','B+ (3.3)'],['3','B (3.0)'],['2.7','B- (2.7)'],['2.3','C+ (2.3)'],['2','C (2.0)'],['1.7','C- (1.7)'],['1.3','D+ (1.3)'],['1','D (1.0)'],['0','F (0.0)'],['x','— none —']];
const CALCS=[
{id:'mortgage',c:'financial',i:'🏠',pop:1,n:['Mortgage Calculator'],d:['Estimate the full monthly mortgage payment including principal and interest, property tax, homeowners insurance, PMI and HOA dues.'],f:'Total monthly = P&I + tax ÷ 12 + insurance ÷ 12 + PMI + HOA   ·   P&I = P·r / (1 − (1+r)^−n)',
 fields:[num('price','Home price',300000,'$',1,1e9),num('down','Down payment',60000,'$',0,1e9),num('years','Loan term',30,['yrs'],1,50),num('rate','Interest rate',6.5,'%',0,50),num('tax','Property tax / year',3600,'$',0,1e8),num('ins','Insurance / year',1200,'$',0,1e8),num('hoa','HOA dues / month',0,'$',0,1e5),num('pmi','PMI rate / year',0.6,'%',0,5,0.01),num('extra','Extra monthly payment',0,'$',0,1e5)],
 run(v){const P=v.price-v.down;if(P<=0)return{error:['Down payment must be less than price']};const n=v.years*12,m=pmt(P,v.rate,n),t=v.tax/12,i=v.ins/12;
  const dp=v.price>0?v.down/v.price:0,pmi=dp<0.2?P*v.pmi/100/12:0,total=m+t+i+pmi+v.hoa;
  const am=amort(P,v.rate,n,v.extra),k=am.months||n;
  // Model automatic PMI removal at 78% of the original home value instead of
  // incorrectly charging the initial premium for the entire mortgage term.
  let pmiMonths=0,b=P;const mr=v.rate/1200,threshold=v.price*.78;
  while(pmi>0&&pmiMonths<k&&b>threshold+.005){const interest=b*mr;const principal=Math.min(b,m+v.extra-interest);b=Math.max(0,b-principal);pmiMonths++}
  const recurring=(t+i+v.hoa)*k+pmi*pmiMonths,ch=loanChart(P,v.rate,n,v.extra,recurring);
  const rows=[R(['Principal & interest'],'$'+f2(m)),R(['Property tax'],'$'+f2(t)),R(['Insurance'],'$'+f2(i))];
  if(pmi>0){rows.push(R(['Initial PMI'],'$'+f2(pmi)));rows.push(R(['Payment after PMI ends'],'$'+f2(total-pmi)));rows.push(R(['Estimated PMI duration'],pmiMonths+' months'));rows.push(R(['Estimated total PMI'],'$'+f2(pmi*pmiMonths)))}
  if(v.hoa>0)rows.push(R(['HOA dues'],'$'+f2(v.hoa)));
  rows.push(R(['Loan amount'],'$'+f2(P)),R(['Down payment'],fN(dp*100,1)+'%'),R(['Total interest'],'$'+f2(ch.interest)),R(['Payments'],k),R(['Estimated total paid'],'$'+f2(P+ch.interest+recurring)));
  return{main:[['Initial monthly payment'],'$'+f2(total)],rows,table:am,chart:ch}}},
{id:'loan',c:'financial',i:'🏦',pop:1,n:['Loan Calculator'],d:['Calculate payments and total interest on any fixed-rate loan.'],f:'M = P·r / (1 − (1+r)^−n)',
 fields:[num('amt','Loan amount',20000,'$',1,1e9),num('rate','Interest rate',7,'%',0,60),num('years','Term',5,['yrs'],.1,50)],
 run(v){const n=Math.round(v.years*12),m=pmt(v.amt,v.rate,n);return{main:[['Monthly payment'],'$'+f2(m)],rows:[R(['Total paid'],'$'+f2(m*n)),R(['Total interest'],'$'+f2(m*n-v.amt)),R(['Payments'],n)],table:amort(v.amt,v.rate,n),chart:loanChart(v.amt,v.rate,n)}}},
{id:'auto-loan',c:'financial',i:'🚗',n:['Auto Loan Calculator'],d:['Work out monthly car payments after down payment, trade-in and tax.'],f:'M = (P·(1+tax) − down − trade)·r / (1 − (1+r)^−n)',
 fields:[num('price','Vehicle price',30000,'$',1,1e8),num('down','Down payment',3000,'$',0,1e8),num('trade','Trade-in value',0,'$',0,1e8),num('tax','Sales tax',7,'%',0,30),num('rate','Interest rate',6,'%',0,60),num('months','Term',60,['months'],1,120,1)],
 run(v){const P=v.price*(1+v.tax/100)-v.down-v.trade;if(P<=0)return{error:['Nothing to finance']};const m=pmt(P,v.rate,v.months);return{main:[['Monthly payment'],'$'+f2(m)],rows:[R(['Amount financed'],'$'+f2(P)),R(['Total interest'],'$'+f2(m*v.months-P)),R(['Total cost'],'$'+f2(m*v.months+v.down+v.trade))],table:amort(P,v.rate,v.months),chart:loanChart(P,v.rate,v.months)}}},
{id:'compound-interest',c:'financial',i:'📈',pop:1,n:['Compound Interest Calculator'],d:['See how savings grow with compounding and regular deposits.'],f:'A = P·(1+i)^(12t) + PMT·[((1+i)^(12t) − 1)/i]  (i = (1 + r/k)^(k/12) − 1, the monthly rate; PMT is added every month)',
 fields:[num('p','Initial amount',10000,'$',0,1e10),num('pmt','Monthly deposit',200,'$',0,1e8),num('rate','Annual rate',7,'%',0,100),num('years','Years',20,['yrs'],1,100,1),sel('k','Compounding',[[12,'Monthly'],[1,'Annually'],[4,'Quarterly'],[365,'Daily']])],
 run(v){const rows=[];let b=v.p,dep=v.p;const k=+v.k,mr=Math.pow(1+v.rate/100/k,k/12)-1;
  for(let y=1;y<=v.years;y++){for(let m=0;m<12;m++){b=b*(1+mr)+v.pmt}dep+=v.pmt*12;rows.push([y,f2(dep),f2(b-dep),f2(b)])}
  return{main:[['Future value'],'$'+f2(b)],rows:[R(T('contrib'),'$'+f2(dep)),R(T('interest'),'$'+f2(b-dep))],table:{head:[T('year'),T('contrib'),T('interest'),T('balance')],rows},chart:{donut:[['Contributions',dep,'#2f7de1'],['Interest earned',b-dep,'#7fb800']],line:{xl:'Year',series:[['Balance','#2f7de1',[v.p,...rows.map(r=>+r[3].replace(/,/g,''))]],['Contributions','#b00020',[v.p,...rows.map(r=>+r[1].replace(/,/g,''))]]]}}}}},
{id:'retirement',c:'financial',i:'🌴',n:['Retirement Calculator'],d:['Project your savings balance at retirement age.'],f:'FV = S(1+i)^N + PMT·[((1+i)^N − 1)/i]  (i = (1 + r/100)^(1/12) − 1 monthly rate, N = 12 × years)',
 fields:[num('age','Current age',30,'',16,90,1),num('ret','Retirement age',65,'',17,100,1),num('sav','Current savings',25000,'$',0,1e10),num('pmt','Monthly contribution',500,'$',0,1e8),num('rate','Expected return',6,'%',0,30)],
 run(v){const y=v.ret-v.age;if(y<=0)return{error:['Retirement age must exceed current age']};let b=v.sav;const mr=Math.pow(1+v.rate/100,1/12)-1;for(let i=0;i<y*12;i++)b=b*(1+mr)+v.pmt;
  return{main:[['Savings at retirement'],'$'+f2(b)],rows:[R(['Years to go'],y),R(T('contrib'),'$'+f2(v.sav+v.pmt*12*y)),R(['Growth'],'$'+f2(b-v.sav-v.pmt*12*y))],chart:{donut:[['Contributions',v.sav+v.pmt*12*y,'#2f7de1'],['Growth',b-v.sav-v.pmt*12*y,'#7fb800']]}}}},
{id:'inflation',c:'financial',i:'🎈',n:['Inflation Calculator'],d:['Find the future cost or purchasing power of money.'],f:'FV = PV·(1+i)^t',
 fields:[num('amt','Amount',100,'$',0,1e12),num('rate','Inflation rate',3,'%',-50,100),num('years','Years',10,['yrs'],0,200)],
 run(v){const g=Math.pow(1+v.rate/100,v.years);return{main:[['Future cost'],'$'+f2(v.amt*g)],rows:[R(['Purchasing power of amount'],'$'+f2(v.amt/g)),R(['Cumulative change'],fN((g-1)*100,2)+'%')]}}},
{id:'investment',c:'financial',i:'💹',n:['ROI Calculator'],d:['Measure total and annualized return on an investment.'],f:'ROI = (Final − Initial)/Initial',
 fields:[num('a','Initial investment',1000,'$',.01,1e12),num('b','Final value',1500,'$',0,1e12),num('y','Years held',3,['yrs'],.01,200)],
 run(v){const r=v.b/v.a-1;return{main:[['Total return'],fN(r*100,2)+'%'],rows:[R(['Profit'],'$'+f2(v.b-v.a)),R(['Annualized'],fN((Math.pow(v.b/v.a,1/v.y)-1)*100,2)+'%')]}}},
{id:'salary',c:'financial',i:'💼',pop:1,n:['Salary Calculator'],d:['Convert pay between hourly, weekly, monthly and yearly.'],f:'Yearly = Hourly × Hours/week × 52',
 fields:[num('amt','Pay amount',25,'$',0,1e9),sel('per','Per',[['hour','Hour'],['week','Week'],['month','Month'],['year','Year']]),num('h','Hours / week',40,'',1,168)],
 run(v){const y={hour:v.amt*v.h*52,week:v.amt*52,month:v.amt*12,year:v.amt}[v.per];return{main:[['Yearly'],'$'+f2(y)],rows:[R(['Monthly'],'$'+f2(y/12)),R(['Weekly'],'$'+f2(y/52)),R(['Daily (5 days)'],'$'+f2(y/260)),R(['Hourly'],'$'+f2(y/52/v.h))]}}},
{id:'sales-tax',c:'financial',i:'🧾',n:['Sales Tax Calculator'],d:['Add or remove sales tax from a price.'],f:'Total = Price × (1 + rate)',
 fields:[num('p','Price',100,'$',0,1e12),num('r','Tax rate',8.25,'%',0,100),sel('m','Mode',[['add','Add tax'],['rem','Price includes tax']])],
 run(v){const net=v.m==='add'?v.p:v.p/(1+v.r/100),t=net*v.r/100;return{main:[['Total'],'$'+f2(net+t)],rows:[R(['Before tax'],'$'+f2(net)),R(['Tax'],'$'+f2(t))]}}},
{id:'tip',c:'financial',i:'🍽️',pop:1,n:['Tip Calculator'],d:['Split a bill and calculate the tip per person.'],f:'Total = Bill × (1 + tip%)',
 fields:[num('b','Bill',80,'$',0,1e9),num('t','Tip',15,'%',0,100),num('n','People',2,'',1,100,1)],
 run(v){const tip=v.b*v.t/100,tot=v.b+tip;return{main:[['Per person'],'$'+f2(tot/v.n)],rows:[R(['Tip'],'$'+f2(tip)),R(['Total'],'$'+f2(tot)),R(['Tip per person'],'$'+f2(tip/v.n))]}}},
{id:'discount',c:'financial',i:'🏷️',n:['Discount Calculator'],d:['Find the sale price and how much you save.'],f:'Final = Price × (1 − d%)',
 fields:[num('p','Original price',120,'$',0,1e12),num('d','Discount',25,'%',0,100)],
 run(v){return{main:[['Sale price'],'$'+f2(v.p*(1-v.d/100))],rows:[R(['You save'],'$'+f2(v.p*v.d/100))]}}},
{id:'bmi',c:'health',i:'⚖️',pop:1,n:['BMI Calculator'],d:['Body Mass Index from height and weight.'],f:'BMI = kg / m²',
 fields:[sel('u','Units',[['m','Metric (cm, kg)'],['i','US (in, lb)']]),num('h','Height',175,'',50,300),num('w','Weight',70,'',10,700)],
 run(v){const h=v.u==='m'?v.h/100:v.h*.0254,w=v.u==='m'?v.w:v.w*.45359237,b=w/h/h;const c=b<18.5?['Underweight']:b<25?['Normal']:b<30?['Overweight']:['Obese'];
  return{main:[['BMI'],fN(b,1)],rows:[R(['Category'],L(c)),R(['Healthy weight range'],`${fN(18.5*h*h*(v.u==='m'?1:2.2046),1)} – ${fN(24.9*h*h*(v.u==='m'?1:2.2046),1)}`)]}}},
{id:'calorie',c:'health',i:'🔥',pop:1,n:['Calorie Calculator'],d:['Daily calorie needs using the Mifflin–St Jeor equation.'],f:'BMR = 10W + 6.25H − 5A + s',
 fields:[sel('s','Sex',[['m','Male'],['f','Female']]),num('a','Age',30,'',15,100,1),num('h','Height',175,'cm',100,250),num('w','Weight',70,'kg',30,300),sel('act','Activity',[[1.2,'Sedentary'],[1.375,'Light'],[1.55,'Moderate'],[1.725,'Very active']])],
 run(v){const bmr=10*v.w+6.25*v.h-5*v.a+(v.s==='m'?5:-161),t=bmr*v.act;return{main:[['Maintenance calories'],f0(t)+' kcal'],rows:[R(['BMR'],f0(bmr)+' kcal'),R(['Lose ~0.5 kg/week'],f0(t-500)+' kcal'),R(['Gain ~0.5 kg/week'],f0(t+500)+' kcal')]}}},
{id:'body-fat',c:'health',i:'📏',n:['Body Fat Calculator'],d:['Estimate body fat with the U.S. Navy method.'],f:'BF% = 495 / (1.0324 − 0.19077·log10(waist−neck) + 0.15456·log10(height)) − 450',
 fields:[sel('s','Sex',[['m','Male'],['f','Female']]),num('h','Height',175,'cm',100,250),num('n','Neck',38,'cm',10,100),num('w','Waist',85,'cm',30,250),num('hip','Hip (women)',95,'cm',30,250)],
 run(v){let bf;try{bf=v.s==='m'?495/(1.0324-.19077*Math.log10(v.w-v.n)+.15456*Math.log10(v.h))-450:495/(1.29579-.35004*Math.log10(v.w+v.hip-v.n)+.221*Math.log10(v.h))-450}catch{}
  if(!Number.isFinite(bf))return{error:['Check measurements']};return{main:[['Body fat'],fN(bf,1)+'%']}}},
{id:'ideal-weight',c:'health',i:'🎯',n:['Ideal Weight Calculator'],d:['Ideal body weight by four common formulas.'],f:'Devine: 50 + 2.3 × (inches over 60)',
 fields:[sel('s','Sex',[['m','Male'],['f','Female']]),num('h','Height',175,'cm',120,250)],
 run(v){const x=Math.max(0,v.h/2.54-60),m=v.s==='m';const r=[m?50+2.3*x:45.5+2.3*x,m?52+1.9*x:49+1.7*x,m?56.2+1.41*x:53.1+1.36*x,m?48+2.7*x:45.5+2.2*x];
  return{main:[['Devine'],fN(r[0],1)+' kg'],rows:[R('Robinson',fN(r[1],1)+' kg'),R('Miller',fN(r[2],1)+' kg'),R('Hamwi',fN(r[3],1)+' kg')]}}},
{id:'due-date',c:'health',i:'🤰',n:['Pregnancy Due Date Calculator'],d:['Estimate a due date from your last menstrual period.'],f:'Due date = LMP + 280 days',
 fields:[dat('lmp','First day of last period',iso(new Date(Date.now()-70*864e5)),-70)],
 run(v){const l=D(v.lmp),due=new Date(l.getTime()+280*864e5),d=Math.floor((Date.now()-l.getTime())/864e5);return{main:[['Estimated due date'],iso(due)],rows:[R(['Current progress'],d>=0?`${Math.floor(d/7)}w ${d%7}d`:'—'),R(['Trimester 2 starts'],iso(new Date(l.getTime()+91*864e5)))]}}},
{id:'pace',c:'health',i:'🏃',n:['Pace Calculator'],d:['Running pace and speed from distance and time.'],f:'Pace = time / distance',
 fields:[num('d','Distance',10,'km',.01,1000),num('h','Hours',0,'',0,99,1),num('m','Minutes',50,'',0,59,1),num('s','Seconds',0,'',0,59,1)],
 run(v){const t=v.h*3600+v.m*60+v.s;if(t<=0)return{error:['Enter a time']};const p=t/v.d,mm=x=>{const r=Math.round(x);return `${Math.floor(r/60)}:${String(r%60).padStart(2,'0')}`};return{main:[['Pace per km'],mm(p)],rows:[R(['Pace per mile'],mm(p*1.609344)),R(['Speed'],fN(v.d/t*3600,2)+' km/h')]}}},
{id:'percentage',c:'math',i:'％',pop:1,n:['Percentage Calculator'],d:['Three common percentage problems solved at once.'],f:'X% of Y = X/100 × Y',
 fields:[num('x','X',15,'',-1e12,1e12),num('y','Y',200,'',-1e12,1e12)],
 run(v){return{main:[[`${fN(v.x)}% of ${fN(v.y)}`],fN(v.x/100*v.y)],rows:[R([`${fN(v.x)} is what % of ${fN(v.y)}`],v.y?fN(v.x/v.y*100,4)+'%':'—'),R([`Change from ${fN(v.x)} to ${fN(v.y)}`],v.x?fN((v.y-v.x)/Math.abs(v.x)*100,4)+'%':'—')]}}},
{id:'fraction',c:'math',i:'½',n:['Fraction Calculator'],d:['Add, subtract, multiply or divide two fractions.'],f:'a/b + c/d = (ad + bc) / bd',
 fields:[num('a','Numerator 1',1,'',-1e6,1e6,1),num('b','Denominator 1',2,'',-1e6,1e6,1),sel('op','Operation',[['+','Add'],['-','Subtract'],['*','Multiply'],['/','Divide']]),num('c','Numerator 2',1,'',-1e6,1e6,1),num('d','Denominator 2',3,'',-1e6,1e6,1)],
 run(v){if(!v.b||!v.d)return{error:['Denominator cannot be zero']};let n,d;
  if(v.op==='+'){n=v.a*v.d+v.c*v.b;d=v.b*v.d}else if(v.op==='-'){n=v.a*v.d-v.c*v.b;d=v.b*v.d}else if(v.op==='*'){n=v.a*v.c;d=v.b*v.d}else{if(!v.c)return{error:['Cannot divide by zero']};n=v.a*v.d;d=v.b*v.c}
  const g=frac(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d}const w=Math.trunc(Math.abs(n)/d);return{main:[['Result'],d===1?String(n):`${n}/${d}`],rows:[R(['Decimal'],fN(n/d,6)),R(['Mixed number'],d===1?String(n):`${n<0?'-':''}${w?w+' ':''}${Math.abs(n)%d}/${d}`)]}}},
{id:'statistics',c:'math',i:'📊',n:['Average & Standard Deviation'],d:['Mean, median, mode and spread for a list of numbers.'],f:'σ = √(Σ(x − μ)² / N)',
 fields:[txt('list','Numbers (comma or space separated)','4, 8, 15, 16, 23, 42')],
 run(v){const a=v.list.split(/[\s,;]+/).filter(Boolean).map(Number);if(!a.length||a.some(x=>!Number.isFinite(x)))return{error:T('invalid')?[UI.invalid[0],UI.invalid[1]]:0};
  const n=a.length,s=a.reduce((p,c)=>p+c,0),m=s/n,srt=[...a].sort((x,y)=>x-y),med=n%2?srt[(n-1)/2]:(srt[n/2-1]+srt[n/2])/2,ss=a.reduce((p,c)=>p+(c-m)**2,0),cnt={};a.forEach(x=>cnt[x]=(cnt[x]||0)+1);const mx=Object.values(cnt).reduce((p,c)=>c>p?c:p,0),mode=mx>1?Object.keys(cnt).filter(k=>cnt[k]===mx).join(', '):'—';
  return{main:[['Mean'],fN(m)],rows:[R(['Median'],fN(med)),R(['Mode'],mode),R(['Count'],n),R(['Sum'],fN(s)),R(['Std dev (population)'],fN(Math.sqrt(ss/n))),R(['Std dev (sample)'],n>1?fN(Math.sqrt(ss/(n-1))):'—'),R(['Min / Max'],`${fN(srt[0])} / ${fN(srt[n-1])}`)]}}},
{id:'triangle',c:'math',i:'△',n:['Right Triangle Calculator'],d:['Hypotenuse, area and angles from the two legs.'],f:'c = √(a² + b²)',
 fields:[num('a','Side a',3,'',.000001,1e9),num('b','Side b',4,'',.000001,1e9)],
 run(v){const c=Math.hypot(v.a,v.b),A=Math.atan2(v.a,v.b)*180/Math.PI;return{main:[['Hypotenuse c'],fN(c)],rows:[R(['Area'],fN(v.a*v.b/2)),R(['Perimeter'],fN(v.a+v.b+c)),R(['Angle A'],fN(A,3)+'°'),R(['Angle B'],fN(90-A,3)+'°')]}}},
{id:'random',c:'math',i:'🎲',n:['Random Number Generator'],d:['Generate secure random numbers in any range.'],f:'x = min + ⌊random × (max − min + 1)⌋',gen:1,
 fields:[num('min','Minimum',1,'',-1e9,1e9,1),num('max','Maximum',100,'',-1e9,1e9,1),num('n','How many',5,'',1,500,1)],
 run(v){if(v.max<v.min)return{error:['Max must be ≥ min']};const span=Math.floor(v.max)-Math.ceil(v.min)+1,out=[],b=new Uint32Array(1);for(let i=0;i<v.n;i++){crypto.getRandomValues(b);out.push(Math.ceil(v.min)+Math.floor(b[0]/4294967296*span))}return{main:[['Numbers'],out.join(', ')]}}},
{id:'scientific',c:'math',i:'🔬',pop:1,n:['Scientific Calculator'],d:['Full-featured scientific calculator with keyboard input.'],f:'sin, cos, tan, log, ln, √, ^, π, e',sci:1,fields:[]},
{id:'age',c:'other',i:'🎂',pop:1,n:['Age Calculator'],d:['Exact age in years, months and days.'],f:'Age = today − birth date',
 fields:[dat('b','Date of birth','1995-06-15'),dat('t','Age at date',today(),0)],
 run(v){const b=D(v.b),t=D(v.t);if(t<b)return{error:['Date must be after birth']};let y=t.getUTCFullYear()-b.getUTCFullYear(),m=t.getUTCMonth()-b.getUTCMonth(),d=t.getUTCDate()-b.getUTCDate();
  if(d<0){m--;d+=new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),0)).getUTCDate()}if(m<0){y--;m+=12}
  let nb=new Date(Date.UTC(t.getUTCFullYear(),b.getUTCMonth(),b.getUTCDate()));if(nb<=t)nb=new Date(Date.UTC(t.getUTCFullYear()+1,b.getUTCMonth(),b.getUTCDate()));
  return{main:[['Age'],`${y} years ${m} months ${d} days`],rows:[R(['Total days'],f0((t-b)/864e5)),R(['Total weeks'],f0((t-b)/6048e5)),R(['Next birthday in'],f0((nb-t)/864e5)+(' days'))]}}},
{id:'date-difference',c:'other',i:'📅',n:['Date Difference Calculator'],d:['Days, weeks and workdays between two dates.'],f:'Days = |end − start|',
 fields:[dat('s','Start date',today(),0),dat('e','End date',iso(new Date(Date.now()+90*864e5)),90)],
 run(v){let a=D(v.s),b=D(v.e);if(b<a)[a,b]=[b,a];const days=Math.round((b-a)/864e5);let wd=0;for(let i=0;i<days;i++){const w=new Date(a.getTime()+i*864e5).getUTCDay();if(w&&w!==6)wd++}
  return{main:[['Days'],f0(days)],rows:[R(['Weeks'],`${Math.floor(days/7)} + ${days%7}`),R(['Work days (Mon–Fri)'],f0(wd)),R(['Approx. months'],fN(days/30.4375,1))]}}},
{id:'add-days',c:'other',i:'➕',n:['Date Add / Subtract'],d:['Add or subtract days from a date.'],f:'Result = date ± days',
 fields:[dat('s','Start date',today(),0),num('n','Days (negative to subtract)',30,'',-100000,100000,1)],
 run(v){const r=new Date(D(v.s).getTime()+v.n*864e5);return{main:[['Resulting date'],iso(r)],rows:[R(['Weekday'],r.toLocaleDateString('en',{weekday:'long',timeZone:'UTC'}))]}}},
{id:'hours',c:'other',i:'⏱️',n:['Hours Worked Calculator'],d:['Total hours between start and end time, minus breaks.'],f:'Hours = end − start − break',
 fields:[{id:'s',t:'time',l:['Start time'],d:'09:00'},{id:'e',t:'time',l:['End time'],d:'17:30'},num('br','Break (minutes)',30,'',0,1440,1)],
 run(v){const p=x=>{const [h,m]=x.split(':').map(Number);return h*60+m};let d=p(v.e)-p(v.s);if(d<0)d+=1440;d-=v.br;if(d<0)return{error:['Break exceeds shift']};return{main:[['Hours worked'],`${Math.floor(d/60)}h ${d%60}m`],rows:[R(['Decimal hours'],fN(d/60,2))]}}},
{id:'unit-converter',c:'other',i:'🔄',pop:1,n:['Unit Converter'],d:['Convert length, weight, volume, speed, data and temperature.'],f:'value × (from factor / to factor)',conv:1,fields:[]},
{id:'password',c:'other',i:'🔐',n:['Password Generator'],d:['Create strong random passwords locally in your browser.'],f:'entropy = length × log2(charset size)',gen:1,
 fields:[num('len','Length',16,'',4,128,1),sel('sym','Symbols',[['1','Include'],['0','Exclude']])],
 run(v){let cs='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'+(v.sym==='1'?'!@#$%^&*()-_=+[]{}?':'');const b=new Uint32Array(v.len);crypto.getRandomValues(b);const p=[...b].map(x=>cs[x%cs.length]).join('');return{main:[['Password'],p],rows:[R(['Entropy'],fN(v.len*Math.log2(cs.length),0)+' bits')]}}},
{id:'amortization',c:'financial',i:'📅',n:['Amortization Calculator'],d:['See a year-by-year loan amortization schedule and how extra payments cut your interest.'],f:'Balance(k) = Balance(k−1)·(1+r) − Payment',
 fields:[num('amt','Loan amount',250000,'$',1,1e9),num('rate','Interest rate',6.5,'%',0,60),num('years','Loan term',30,['yrs'],1,50),num('extra','Extra monthly payment',0,'$',0,1e7)],
 run(v){const n=Math.round(v.years*12),r=v.rate/1200,m=pmt(v.amt,v.rate,n);let b=v.amt,k=0,ti=0,rows=[],yi=0,yp=0;
  while(b>0.005&&k<n+1){k++;const it=b*r;let pr=m-it+v.extra;if(pr>b)pr=b;b-=pr;ti+=it;yi+=it;yp+=pr;if(k%12===0||b<=0.005){rows.push([Math.ceil(k/12),f2(yp),f2(yi),f2(Math.max(0,b))]);yi=0;yp=0}}
  const base=m*n-v.amt,saved=base-ti,mo=v.extra>0?n-k:0;
  return{main:[['Monthly payment (P&I)'],'$'+f2(m)],rows:[R(['Total interest'],'$'+f2(ti)),R(['Total paid'],'$'+f2(v.amt+ti)),R(['Payoff time'],Math.floor(k/12)+' yrs '+(k%12)+' mo'),...(v.extra>0?[R(['Interest saved'],'$'+f2(saved)),R(['Months saved'],mo)]:[])],table:{head:[T('year'),'Principal',T('interest'),T('balance')],rows},chart:loanChart(v.amt,v.rate,n,v.extra)}}},
{id:'bmr',c:'health',i:'🫀',n:['BMR Calculator'],d:['Estimate your basal metabolic rate, the calories your body burns at rest.'],f:'BMR = 10W + 6.25H − 5A + s (Mifflin–St Jeor)',
 fields:[sel('s','Sex',[['m','Male'],['f','Female']]),num('a','Age',30,'',15,100,1),num('h','Height',175,'cm',100,250),num('w','Weight',70,'kg',30,300)],
 run(v){const ms=10*v.w+6.25*v.h-5*v.a+(v.s==='m'?5:-161),hb=v.s==='m'?88.362+13.397*v.w+4.799*v.h-5.677*v.a:447.593+9.247*v.w+3.098*v.h-4.33*v.a;
  return{main:[['Basal metabolic rate'],f0(ms)+' kcal/day'],rows:[R(['Mifflin–St Jeor'],f0(ms)+' kcal'),R(['Revised Harris–Benedict'],f0(hb)+' kcal'),R(['Sedentary (×1.2)'],f0(ms*1.2)+' kcal'),R(['Moderate (×1.55)'],f0(ms*1.55)+' kcal')]}}},
{id:'house-affordability',c:'financial',i:'🏡',n:['House Affordability Calculator'],d:['Find out how much house you can afford based on income, debts and down payment.'],f:'Max payment = min(28% · income, 36% · income − debts)',
 fields:[num('inc','Annual gross income',90000,'$',1,1e9),num('debt','Monthly debt payments',400,'$',0,1e7),num('down','Down payment',40000,'$',0,1e9),num('rate','Interest rate',6.5,'%',0,50),num('years','Loan term',30,['yrs'],1,50),num('tax','Property tax rate',1.2,'%',0,10),num('ins','Insurance / year',1400,'$',0,1e7)],
 run(v){const mi=v.inc/12,maxPay=Math.min(.28*mi,.36*mi-v.debt);if(maxPay<=0)return{error:['Your monthly debts are too high for the 36% debt-to-income guideline']};
  const n=v.years*12,r=v.rate/1200,fac=r===0?n:(1-Math.pow(1+r,-n))/r,t=v.tax/100,price=(v.down+fac*(maxPay-v.ins/12))/(1+fac*t/12);if(price<=v.down)return{error:['Your budget is too small for these costs; try a larger income or lower debts']};
  const L=price-v.down;return{main:[['Affordable home price'],'$'+f0(price)],rows:[R(['Loan amount'],'$'+f0(L)),R(['Max monthly housing payment'],'$'+f2(maxPay)),R(['Principal & interest'],'$'+f2(pmt(L,v.rate,n))),R(['Property tax / month'],'$'+f2(price*t/12)),R(['Insurance / month'],'$'+f2(v.ins/12)),R(['Down payment share'],f2(v.down/price*100)+'%')]}}},
{id:'gpa-calculator',c:'other',i:'🎓',n:['GPA Calculator'],d:['Calculate your semester or cumulative GPA on the 4.0 scale.'],f:'GPA = Σ(grade points × credits) / Σ credits',
 fields:[...[1,2,3,4,5,6].flatMap((k,i)=>[sel('g'+k,'Course '+k+' grade',GR,['4','3.3','3','3.7','x','x'][i]),num('c'+k,'Course '+k+' credits',i<4?3:0,'',0,10,.5)]),num('pg','Previous cumulative GPA (optional)',0,'',0,4),num('pc','Previous credits earned (optional)',0,'',0,400)],
 run(v){let q=0,c=0;for(let k=1;k<=6;k++){const g=v['g'+k];if(g==='x')continue;const cr=+v['c'+k]||0;q+=+g*cr;c+=cr}
  if(c<=0)return{error:['Add at least one course with credits']};const gpa=q/c,tq=q+v.pg*v.pc,tc=c+(+v.pc||0);
  return{main:[['Semester GPA'],f2(gpa)],rows:[R(['Credits this term'],fN(c,1)),R(['Quality points'],f2(q)),...(v.pc>0?[R(['Cumulative GPA'],f2(tq/tc)),R(['Total credits'],fN(tc,1))]:[])]}}},
{id:'refinance',c:'financial',i:'🔁',n:['Refinance Calculator'],d:['Compare your current mortgage with a new loan and find your refinance break-even point.'],f:'Break-even months = Closing costs / Monthly savings',
 fields:[num('bal','Current loan balance',250000,'$',1,1e9),num('r1','Current interest rate',7,'%',0,50),num('y1','Years remaining',27,['yrs'],1,50),num('r2','New interest rate',5.75,'%',0,50),num('y2','New loan term',30,['yrs'],1,50),num('cc','Closing costs',5000,'$',0,1e7)],
 run(v){const n1=Math.round(v.y1*12),n2=Math.round(v.y2*12),p1=pmt(v.bal,v.r1,n1),p2=pmt(v.bal,v.r2,n2),sv=p1-p2,i1=p1*n1-v.bal,i2=p2*n2-v.bal;
  return{main:[['Monthly savings'],(sv>=0?'$':'-$')+f2(Math.abs(sv))],rows:[R(['Current payment'],'$'+f2(p1)),R(['New payment'],'$'+f2(p2)),R(['Break-even'],sv>0?Math.ceil(v.cc/sv)+' months':'Never at this payment'),R(['Interest, current loan'],'$'+f2(i1)),R(['Interest, new loan'],'$'+f2(i2)),R(['Lifetime change (incl. costs)'],(i1-i2-v.cc>=0?'saves $':'costs $')+f2(Math.abs(i1-i2-v.cc)))]}}},
{id:'apr',c:'financial',i:'📊',pop:1,n:['APR Calculator'],d:['Find the annual percentage rate on a loan once origination fees and closing costs are included.'],f:'APR = the rate r at which the net amount received still pays for every instalment',
 fields:[num('amt','Loan amount',250000,'$',1000,1e9),num('years','Loan term',30,['yrs'],1,50),num('rate','Interest rate',6,'%',0,50),num('fees','Fees and closing costs',5000,'$',0,1e7)],
 run(v){const n=Math.round(v.years*12),m=pmt(v.amt,v.rate,n),net=v.amt-v.fees;
  if(net<=0)return{error:['Fees cannot be greater than the loan amount']};
  const apr=solveRate(net,m,n)*100,tot=m*n;
  return{main:[['APR'],fN(apr,3)+'%'],rows:[R(['Interest rate (note rate)'],fN(v.rate,3)+'%'),R(['APR premium'],fN(apr-v.rate,3)+'%'),R(['Monthly payment'],'$'+f2(m)),R(['Amount actually received'],'$'+f2(net)),R(['Fees and closing costs'],'$'+f2(v.fees)),R(['Total of all payments'],'$'+f2(tot)),R(['Total interest'],'$'+f2(tot-v.amt))],table:amort(v.amt,v.rate,n)}}},
{id:'dti',c:'financial',i:'⚖️',pop:1,n:['Debt to Income Ratio'],d:['Work out your debt-to-income ratio and see how a lender would judge your borrowing capacity.'],f:'DTI = (monthly housing costs + other monthly debts) ÷ gross monthly income',
 fields:[num('inc','Gross monthly income',6000,'$',500,1e6),num('housing','Housing costs / month',2400,'$',0,1e7),num('other','Other monthly debts',800,'$',0,1e7)],
 run(v){const t=v.housing+v.other,d=v.inc>0?t/v.inc:0,over=k=>d<=k?'Within':'$'+f0(Math.max(0,v.inc*k-t))+' over';
  return{main:[['DTI ratio'],fN(d*100,1)+'%'],rows:[R(['Gross monthly income'],'$'+f0(v.inc)),R(['Housing costs'],'$'+f0(v.housing)),R(['Other debts'],'$'+f0(v.other)),R(['Total monthly debts'],'$'+f0(t)),
   R(['Guideline 28%'],over(.28)),R(['Upper limit 36%'],over(.36)),R(['Absolute maximum 43%'],over(.43))]}}},
{id:'pmi',c:'financial',i:'🛡️',pop:1,n:['PMI Calculator'],d:['Estimate private mortgage insurance, the 80% borrower-request point and the scheduled 78% automatic termination point.'],f:'Monthly PMI = loan × annual PMI rate ÷ 12; request threshold = 80% of original value; automatic threshold = 78%',
 fields:[num('price','Home price',350000,'$',20000,1e9),num('down','Down payment',17500,'$',0,1e9),num('rate','Interest rate',6.5,'%',0,50),num('years','Loan term',30,['yrs'],1,50),num('pmi','PMI rate / year',0.6,'%',0,5,0.01)],
 run(v){const L=v.price-v.down;if(L<=0)return{error:['Down payment must be less than the home price']};
  const n=v.years*12,need=v.down/v.price<0.2,m=pmt(L,v.rate,n),requestTarget=v.price*.80,autoTarget=v.price*.78;
  let b=L,k=0,k80=0,k78=0;while(b>autoTarget&&k<n){b=Math.max(0,b-(m-b*v.rate/1200));k++;if(!k80&&b<=requestTarget)k80=k;if(!k78&&b<=autoTarget)k78=k}
  const mi=need?L*v.pmi/100/12:0;
  const status=need?'Yes — under 20% down':'No — 20% or more down';
  return{main:[['Monthly PMI'],'$'+f2(mi)],rows:[R(['Loan amount'],'$'+f0(L)),R(['Down payment share'],fN(v.down/v.price*100,1)+'%'),R(['PMI required'],status),R(['Request threshold (80% of price)'],'$'+f0(requestTarget)),R(['Estimated request point'],need?(k80?k80+' months':'Not reached'):'Not applicable'),R(['Automatic threshold (78% of price)'],'$'+f0(autoTarget)),R(['Estimated automatic termination'],need?(k78?k78+' months':'Not reached'):'Not applicable'),R(['Estimated PMI through 78% point'],'$'+f2(mi*(k78||0)))]}}},
{id:'payoff',c:'financial',i:'🎯',pop:1,n:['Loan Payoff Calculator'],d:['See how much faster an extra monthly payment clears a balance, and how much interest it saves.'],f:'Balance(t) = Balance(t−1)·(1 + r/12) − payment',
 fields:[num('bal','Current balance',20000,'$',1,1e8),num('rate','Annual interest rate',12,'%',0,60,0.1),num('min','Minimum monthly payment',500,'$',1,1e7),num('extra','Extra monthly payment',0,'$',0,1e7)],
 run(v){const walk=(x)=>{const i=v.rate/1200;let b=v.bal,k=0,it=0;
   while(b>0.005&&k<1200){const ii=b*i,pr=Math.min(b,v.min+x-ii);b-=pr;it+=ii;k++}return{k,i:it}};
  const base=walk(0),extra=v.extra>0?walk(v.extra):null;
  const rows=[R(['Minimum payment'],'$'+f2(v.min)),R(['Total payment'],'$'+f2(v.min+v.extra)),R(['Months to pay off'],String(base.k)),R(['Total interest'],'$'+f2(base.i)),R(['Total paid'],'$'+f2(v.bal+base.i))];
  if(extra)rows.push(R(['Months with extra payment'],String(extra.k)),R(['Months saved'],String(base.k-extra.k)),R(['Interest with extra'],'$'+f2(extra.i)),R(['Interest saved'],'$'+f2(base.i-extra.i)));
  return{main:[['Months to pay off'],String(base.k)],rows:rows}}},
{id:'rent-vs-buy',c:'financial',i:'🏘️',pop:1,n:['Rent vs Buy Calculator'],d:['Compare what owning costs each month against rent, and how long the down payment takes to earn back.'],f:'Break-even months = down payment ÷ (monthly rent − monthly principal paid by the mortgage)',
 fields:[num('price','Home price',320000,'$',20000,1e9),num('down','Down payment',64000,'$',0,1e9),num('rate','Interest rate',6.5,'%',0,50),num('years','Loan term',30,['yrs'],1,50),num('tax','Property tax / year',5000,'$',0,1e8),num('ins','Insurance / year',1500,'$',0,1e8),num('hoa','HOA dues / month',0,'$',0,1e5),num('rent','Monthly rent',2500,'$',0,1e6)],
 run(v){const L=v.price-v.down;if(L<=0)return{error:['Down payment must be less than the home price']};
  const n=v.years*12,pi=pmt(L,v.rate,n),tax=v.tax/12,ins=v.ins/12,total=pi+tax+ins+v.hoa;
  const principal=pi-L*v.rate/1200/n,edge=v.rent-principal;
  const rows=[R(['Loan amount'],'$'+f0(L)),R(['Principal & interest'],'$'+f2(pi)),R(['Property tax / month'],'$'+f2(tax)),R(['Insurance / month'],'$'+f2(ins))];
  if(v.hoa>0)rows.push(R(['HOA dues'],'$'+f2(v.hoa)));
  rows.push(R(['Total monthly cost to own'],'$'+f2(total)),R(['Monthly rent'],'$'+f2(v.rent)),R(['Monthly difference'],(total>=v.rent?'costs $':'saves $')+f2(Math.abs(total-v.rent))),
   R(['Principal paid each month'],'$'+f2(principal)),R(['Down payment'],'$'+f0(v.down)),
   R(['Break-even'],edge>0?Math.ceil(v.down/edge)+' months':'Rent is not recovering the down payment here'));
  return{main:[['Monthly cost to own'],'$'+f2(total)],rows:rows}}},
{id:'savings-goal',c:'financial',i:'🐖',pop:1,n:['Savings Goal Calculator'],d:['Work out the monthly saving needed to reach a target, or how long a fixed saving takes.'],f:'FV = P·(1+i)^n + d·((1+i)^n − 1)/i',
 fields:[num('goal','Target amount',100000,'$',100,1e9),num('cur','Already saved',10000,'$',0,1e9),num('rate','Annual return',6,'%',0,50,0.1),num('years','Years to goal',5,['','yrs'],0.5,60,0.5),num('mo','Saving each month',0,'$',0,1e7)],
 run(v){const i=v.rate/100/12,n=Math.round(v.years*12),g=(Math.pow(1+i,n)-1)/i,base=v.cur*Math.pow(1+i,n);
  const rows=[R(['Target amount'],'$'+f0(v.goal)),R(['Already saved'],'$'+f0(v.cur)),R(['From savings alone'],'$'+f0(base)),R(['Growth over the period'],'$'+f2(base-v.cur))];
  if(n>0&&g>0){const need=(v.goal-base)/g;rows.push(R(['Required each month'],need<=0?'Goal already met':'$'+f2(need)))}
  if(v.mo>0){const miss=v.goal-v.cur,kk=n>0&&g>0?(v.goal-base)/v.mo:0;rows.push(R(['At your monthly amount'],'$'+f2(v.mo)),R(['Months to goal'],kk<=0?'Already on track':Math.ceil(kk)))}
  return{main:[['Required each month'],g>0?(v.goal-base)/g>0?'$'+f2((v.goal-base)/g):'Goal already met':'—'],rows:rows}}},
{id:'z-score',c:'math',i:'📉',n:['Z-Score Calculator'],d:['Convert a single value into a z-score and see how many standard deviations it sits from the mean.'],f:'z = (x − μ) / σ, where μ is the mean and σ is the standard deviation',
 fields:[num('x','Value',11,'',0,1e9),num('mu','Mean',5,'',0,1e9),num('sd','Standard deviation',2,'',0.0001,1e9)],
 run(v){if(v.sd<=0)return{error:['The standard deviation must be greater than zero']};
  const z=(v.x-v.mu)/v.sd,a=Math.abs(z),band=a===0?'exactly on the mean':a<1?'within 1 standard deviation of the mean':a<2?'between 1 and 2 standard deviations':a<3?'between 2 and 3 standard deviations':'more than 3 standard deviations';
  return{main:[['Z-score'],(z>=0?'+':'')+fN(z,4)],rows:[R(['Value'],fN(v.x,4)),R(['Mean'],fN(v.mu,4)),R(['Standard deviation'],fN(v.sd,4)),R(['Distance from mean'],fN(a,4)+' σ'),R(['Position'],(z>0?'above the mean':'below the mean')+', '+band),R(['Direction'],z>0?'higher than typical':z<0?'lower than typical':'equal to the mean')]}}},
{id:'standard-error',c:'math',i:'🧮',n:['Standard Error Calculator'],d:['Work out the standard error of a sample mean or a sample proportion, and the margin of error it implies.'],f:'SE = s / √n for a mean, and SE(p) = √(p(1−p)/n) for a proportion',
 fields:[num('sd','Sample standard deviation',4.2,'',0.0001,1e9),num('n','Sample size',30,'',1,1e9),num('p','Observed proportion',0.42,'',0,1,0.001),num('np','Sample size for proportion',100,'',1,1e9)],
 run(v){const n=Math.round(v.n),np=Math.round(v.np),se=v.sd/Math.sqrt(n),sep=Math.sqrt(v.p*(1-v.p)/np);
  return{main:[['Standard error of the mean'],fN(se,4)],rows:[R(['Sample standard deviation'],fN(v.sd,4)),R(['Sample size'],String(n)),R(['Standard error of the mean'],fN(se,4)),
   R(['Margin of error at ±2 SE'],fN(2*se,4)),R(['Observed proportion'],fN(v.p*100,2)+'%'),R(['Sample size for proportion'],String(np)),R(['Standard error of the proportion'],fN(sep*100,2)+'%'),R(['Margin of error at ±2 SE'],fN(2*sep*100,2)+'%')]}}},
{id:'t-calculator',c:'math',i:'📐',pop:1,n:['T-Test Calculator'],d:['Run a one-sample Student t-test: is the observed sample mean significantly different from a stated value?'],f:'t = (x̄ − μ₀) / (s / √n), with n − 1 degrees of freedom',
 fields:[num('m','Sample mean',72,'',-1e9,1e9),num('mu','Hypothesised mean',70,'',-1e9,1e9),num('s','Sample standard deviation',10,'',0.0001,1e9),num('n','Sample size',24,'',2,1e6)],
 run(v){const n=Math.round(v.n),se=v.s/Math.sqrt(n),t=(v.m-v.mu)/se,df=n-1,a=Math.abs(t),p=studentTP(a,df);
  const reading=p<.01?'Statistically significant at the 1% level':p<.05?'Statistically significant at the 5% level':'Not statistically significant at the 5% level';
  return{main:[['Two-sided p-value'],fN(p,6)],rows:[R(['T statistic'],(t>=0?'+':'')+fN(t,4)),R(['Sample mean'],fN(v.m,4)),R(['Hypothesised mean'],fN(v.mu,4)),R(['Difference'],(v.m-v.mu>=0?'+':'')+fN(v.m-v.mu,4)),R(['Standard error'],fN(se,4)),R(['Degrees of freedom'],String(df)),R(['Magnitude'],'|t| = '+fN(a,4)),R(['Direction'],t>0?'sample mean above the hypothesised value':t<0?'sample mean below the hypothesised value':'sample mean equals the hypothesised value'),R(['Interpretation'],reading)]}}},
{id:'capital-gains-tax',c:'financial',i:'🏛️',pop:1,n:['Capital Gains Tax Calculator'],d:['Work out the tax on a capital gain or loss, applying the short-term or long-term rate to the amount held.'],f:'Taxable gain = sale price − basis − annual exempt amount',
 fields:[num('price','Sale price',50000,'$',0,1e9),num('basis','Cost basis',35000,'$',0,1e9),num('months','Months held',24,['mths'],0,600),num('exempt','Annual exempt amount',0,'$',0,1e6),num('str','Short-term rate',37,'%',0,60),num('ltr','Long-term rate',15,'%',0,60)],
 run(v){const gain=v.price-v.basis,held=v.months>=12,lt=held?'Long-term':'Short-term',rate=held?v.ltr:v.str;
  if(gain<=0)return{main:[['Result','Capital loss']],rows:[R(['Sale price'],'$'+f0(v.price)),R(['Cost basis'],'$'+f0(v.basis)),R(['Capital loss'],'$'+f0(-gain)),R(['Months held'],String(Math.round(v.months))),R(['Treatment'],lt)]};
  const taxable=Math.max(0,gain-v.exempt),tax=taxable*rate/100;
  return{main:[['Capital gains tax'],'$'+f2(tax)],rows:[R(['Sale price'],'$'+f0(v.price)),R(['Cost basis'],'$'+f0(v.basis)),R(['Gross gain'],'$'+f0(gain)),R(['Less exempt amount'],'$'+f0(v.exempt)),R(['Taxable gain'],'$'+f0(taxable)),R(['Months held'],String(Math.round(v.months))+' — '+lt),R(['Rate applied'],fN(rate,2)+'%'),R(['Effective rate on the gain'],fN(tax/gain*100,2)+'%'),R(['Tax on the gross gain'],'$'+f2(tax+gain*0))]}}},
{id:'rent-to-income',c:'financial',i:'🔑',pop:1,n:['Rent to Income Ratio Calculator'],d:['Compare your monthly rent against your gross income, the ratio lenders use to judge affordability.'],f:'Rent-to-income = monthly rent ÷ gross monthly income',
 fields:[num('inc','Gross monthly income',5000,'$',500,1e6),num('rent','Monthly rent',2000,'$',0,1e6)],
 run(v){const r=v.inc>0?v.rent/v.inc:0,verdict=r<=0.3?'Comfortable':r<=1/3?'Acceptable — the usual ceiling':'Stretched';
  return{main:[['Rent to income'],fN(r*100,1)+'%'],rows:[R(['Gross monthly income'],'$'+f0(v.inc)),R(['Monthly rent'],'$'+f0(v.rent)),R(['Rent to income ratio'],fN(r*100,1)+'%'),R(['Rule of thumb'],verdict),
   R(['Rent at 30% of income'],'$'+f0(v.inc*.3)),R(['Rent at one third of income'],'$'+f0(v.inc/3)),
   R(['Maximum rent at this income'],'$'+f0(v.inc/3)),R(['Income needed for this rent'],'$'+f0(v.rent*3)),
   R(['Annual rent'],'$'+f0(v.rent*12))]}}},
{id:'debt-snowball',c:'financial',i:'🔢',pop:1,n:['Debt Snowball vs Avalanche'],d:['Compare paying off the smallest balance first against paying off the highest interest rate first.'],f:'Snowball orders by balance; avalanche orders by interest rate. Both apply the same monthly payment.',
 fields:[num('b1','Debt 1 balance',3000,'$',1,1e7),num('r1','Debt 1 rate',24,'%',0,99,0.1),num('b2','Debt 2 balance',7000,'$',1,1e7),num('r2','Debt 2 rate',9,'%',0,99,0.1),num('pay','Monthly payment',500,'$',1,1e7)],
 run(v){const sim=(order)=>{const d=order.map(x=>({...x}));let bal=d.reduce((s,x)=>s+x.b,0),it=0,k=0;
   while(d.length&&k<1200){const t=d[0],i=t.r/1200,charge=t.b*i,pr=t.b-Math.min(t.b,Math.max(0,charge));
    if(pr<=0){bal-=t.b;it+=charge;d.shift()}else{t.b=pr;it+=charge}k++}
   return{k,i:it};};
  const snow=v.b1<=v.b2?[{b:v.b1,r:v.r1},{b:v.b2,r:v.r2}]:[{b:v.b2,r:v.r2},{b:v.b1,r:v.r1}];
  const aval=v.r1>=v.r2?[{b:v.b1,r:v.r1},{b:v.b2,r:v.r2}]:[{b:v.b2,r:v.r2},{b:v.b1,r:v.r1}];
  const a=sim(snow),b=sim(aval),win=a.i<=b.i?'Snowball — smaller balance first':'Avalanche — higher rate first';
  return{main:[['Cheaper method'],win],rows:[R(['Snowball: months'],String(a.k)),R(['Snowball: interest'],'$'+f2(a.i)),R(['Avalanche: months'],String(b.k)),R(['Avalanche: interest'],'$'+f2(b.i)),
   R(['Months difference'],String(Math.abs(a.k-b.k))),R(['Interest difference'],'$'+f2(Math.abs(a.i-b.i)))]}}},
{id:'cagr',c:'financial',i:'📈',pop:1,n:['CAGR Calculator'],d:['Calculate the compound annual growth rate between an initial and a final value.'],f:'CAGR = (final ÷ initial) ^ (1 ÷ years) − 1',
 fields:[num('a','Initial value',10000,'$',0.01,1e12),num('b','Final value',25000,'$',0,1e12),num('y','Years',5,['','yrs'],0.1,100)],
 run(v){const c=Math.pow(v.b/v.a,1/v.y)-1,total=Math.pow(v.b/v.a,1)-1;
  return{main:[['CAGR'],fN(c*100,2)+'%'],rows:[R(['Initial value'],'$'+f0(v.a)),R(['Final value'],'$'+f0(v.b)),R(['Years'],fN(v.y,1)),R(['Overall growth'],fN(total*100,2)+'%'),R(['Annual growth rate'],fN(c*100,2)+'%'),R(['Rule of 72 estimate'],fN(72/(c*100),1)+' years to double')]}}},
{id:'biweekly-mortgage',c:'financial',i:'📆',pop:1,n:['Biweekly Mortgage Calculator'],d:['See how paying half the monthly amount twice a week, thirteen times a year, cuts the term and the interest.'],f:'Bi-weekly payment = monthly payment ÷ 2 × 13 ÷ 12',
 fields:[num('bal','Loan balance',300000,'$',1000,1e9),num('rate','Interest rate',6.5,'%',0,50),num('years','Remaining term',30,['yrs'],1,50)],
 run(v){const n=v.years*12,m=pmt(v.bal,v.rate,n),bw=m*13/12;
  const walk=(payment)=>{const r=v.rate/1200;let b=v.bal,k=0,it=0;while(b>0.005&&k<1200){const c=b*r,pr=Math.min(b,payment-c);b-=pr;it+=c;k++}return{k,i:it}};
  const a=walk(m),b=walk(bw),inYear=n/12;
  return{main:[['Months saved'],String(a.k-b.k)],rows:[R(['Monthly payment'],'$'+f2(m)),R(['Bi-weekly payment'],'$'+f2(bw)),R(['Total per year'],'$'+f2(m*12)),R(['Bi-weekly total per year'],'$'+f2(bw*26)),R(['Months to clear, monthly'],String(a.k)),R(['Months to clear, bi-weekly'],String(b.k)),R(['Months saved'],String(a.k-b.k)),R(['Years saved'],fN((a.k-b.k)/12,1)),R(['Interest, monthly schedule'],'$'+f2(a.i)),R(['Interest, bi-weekly schedule'],'$'+f2(b.i)),R(['Interest saved'],'$'+f2(a.i-b.i))]}}},
{id:'rule-of-72',c:'financial',i:'⏱️',pop:1,n:['Rule of 72 Calculator'],d:['Find how long money takes to double at a given annual return, using the rule of 72 and the exact calculation.'],f:'Years to double = 72 ÷ annual rate, exact = ln(2) ÷ ln(1 + r)',
 fields:[num('r','Annual return',7,'%',0.1,99,0.1),num('x','Amount',10000,'$',0,1e12)],
 run(v){const r=v.r/100,approx=72/v.r,exact=Math.log(2)/Math.log(1+r);
  return{main:[['Years to double'],fN(approx,1)],rows:[R(['Annual return'],fN(v.r,2)+'%'),R(['Rule of 72 estimate'],fN(approx,1)+' years'),R(['Exact years to double'],fN(exact,1)+' years'),R(['Amount doubles to'],'$'+f0(v.x*2)),R(['Gain over that time'],'$'+f0(v.x))]}}},
{id:'net-worth',c:'financial',i:'🧾',pop:1,n:['Net Worth Calculator'],d:['Add up what you own against what you owe and see your net worth, plus the change year on year.'],f:'Net worth = total assets − total liabilities',
 fields:[num('cash','Cash and savings',40000,'$',0,1e9),num('invest','Investments',250000,'$',0,1e9),num('prop','Property value',0,'$',0,1e9),num('otherA','Other assets',0,'$',0,1e9),num('mort','Mortgage balance',0,'$',0,1e9),num('otherL','Other debts',72000,'$',0,1e9),num('prev','Net worth a year ago',0,'$',0,1e9)],
 run(v){const a=v.cash+v.invest+v.prop+v.otherA,l=v.mort+v.otherL,n=a-l,ch=v.prev>0?(n-v.prev)/v.prev*100:0;
  return{main:[['Net worth'],'$'+f0(n)],rows:[R(['Total assets'],'$'+f0(a)),R(['Total liabilities'],'$'+f0(l)),R(['Net worth'],'$'+f0(n)),
   R(['Liabilities as a share of assets'],a>0?fN(l/a*100,1)+'%':'—'),R(['Liquid assets'],'$'+f0(v.cash+v.invest)),R(['Net worth a year ago'],v.prev>0?'$'+f0(v.prev):'—'),R(['Change over the year'],v.prev>0?((ch>=0?'+':'−')+fN(Math.abs(ch),1)+'%'):'—')]}}},
{id:'credit-card-payoff',c:'financial',i:'💳',pop:1,n:['Credit Card Payoff Calculator'],d:['See how much faster a credit card clears above the minimum, and how much interest the minimum leaves behind.'],f:'Balance(t) = Balance(t−1)·(1 + r/12) − payment',
 fields:[num('bal','Card balance',8000,'$',1,1e8),num('rate','Annual interest rate',22.99,'%',0,99,0.01),num('min','Current monthly payment',200,'$',1,1e7),num('pay','What you will actually pay',350,'$',1,1e7)],
 run(v){const walk=(x)=>{const i=v.rate/1200;let b=v.bal,k=0,it=0;while(b>0.005&&k<600){const c=b*i,pr=Math.min(b,x-c);b-=pr;it+=c;k++}return{k,i:it}};
  const a=walk(v.min),b=walk(v.pay),rows=[R(['Card balance'],'$'+f0(v.bal)),R(['Annual interest rate'],fN(v.rate,2)+'%'),R(['Months at your current payment'],String(a.k)),R(['Interest at that payment'],'$'+f2(a.i)),R(['Months at the payment you enter'],String(b.k)),R(['Interest at that payment'],'$'+f2(b.i)),R(['Months saved'],String(a.k-b.k)),R(['Interest saved'],'$'+f2(a.i-b.i))];
  if(v.pay<v.min)rows.unshift(R(['Warning'],'Your payment is below the current one, so the balance will grow'));
  return{main:[['Months to clear'],String(b.k)],rows:rows}}},
{id:'roth-vs-traditional',c:'financial',i:'🏦',pop:1,n:['Roth vs Traditional IRA'],d:['Compare contributing to a Roth now against a traditional account, and find the withdrawal rate where it evens out.'],f:'Traditional grows tax-deferred; Roth is taxed now and grows tax-free',
 fields:[num('c','Annual contribution',6000,'$',0,1e9),num('tr','Marginal tax rate now',22,'%',0,60),num('tw','Tax rate at withdrawal',22,'%',0,60),num('y','Years to retirement',30,['','yrs'],1,60)],
 run(v){const now=v.c*(1-v.tr/100),def=v.c*Math.pow(1+v.tw/100,v.y),roth=now*Math.pow(1+v.tw/100,v.y),diff=roth-def,be=Math.pow(2,1/v.y)*100-1;
  return{main:[['Better after '+v.y+' years'],diff>=0?'Roth':'Traditional'],rows:[R(['Annual contribution'],'$'+f0(v.c)),R(['Kept in a Roth now'],'$'+f0(now)),R(['Taxed now in a Traditional'],'$'+f0(v.c-v.c*v.tr/100)),R(['Roth value after '+v.y+' years'],'$'+f0(roth)),R(['Traditional value after '+v.y+' years'],'$'+f0(def)),R(['Difference'],(diff>=0?'Roth ahead by $':'Traditional ahead by $')+f2(Math.abs(diff))),R(['Breakeven withdrawal rate'],fN(be,2)+'%'),R(['Roth limit for the year'],'Enter your own limit; it rises annually')]}}},
{id:'emergency-fund',c:'financial',i:'🧯',pop:1,n:['Emergency Fund Calculator'],d:['Work out how large an emergency fund should be for your spending, and how long one would take to build.'],f:'Target = months of essential spending × monthly essential cost',
 fields:[num('burn','Essential monthly spending',4500,'$',100,1e7),num('mo','Months to cover',6,['','mths'],1,24),num('save','Saving each month',800,'$',0,1e7),num('have','Already saved',0,'$',0,1e9)],
 run(v){const t=v.burn*v.mo,need=Math.max(0,t-v.have),months=v.save>0?Math.ceil(need/v.save):0,annual=v.burn*12;
  return{main:[['Target amount'],'$'+f0(t)],rows:[R(['Essential monthly spending'],'$'+f0(v.burn)),R(['Months to cover'],String(Math.round(v.mo))),R(['Target amount'],'$'+f0(t)),R(['Already saved'],'$'+f0(v.have)),R(['Still needed'],'$'+f0(need)),R(['Saving each month'],'$'+f0(v.save)),R(['Months to reach it'],months?String(months):'Target already met'),R(['Years to reach it'],months?fN(months/12,1):'—'),R(['Target as a share of annual spend'],annual>0?fN(t/annual*100,1)+'%':'—')]}}},
{id:'closing-costs',c:'financial',i:'🏠',pop:1,n:['Mortgage Closing Costs Calculator'],d:['Add up the fees to close a mortgage, see them as a share of the price, and work out the cash you need on the day.'],f:'Closing costs = fees to originate the loan and transfer the property',
 fields:[num('price','Home price',400000,'$',20000,1e9),num('down','Down payment',80000,'$',0,1e9),num('orig','Loan origination',1800,'$',0,1e6),num('app','Appraisal',650,'$',0,1e6),num('title','Title search and insurance',2200,'$',0,1e6),num('rec','Recording and admin',470,'$',0,1e6),num('ins','Homeowner insurance',1200,'$',0,1e6),num('hoa','HOA dues',350,'$',0,1e5)],
 run(v){const fees=v.orig+v.app+v.title+v.rec+v.ins+v.hoa,L=v.price-v.down,total=v.down+fees;
  return{main:[['Closing costs'],'$'+f0(fees)],rows:[R(['Home price'],'$'+f0(v.price)),R(['Down payment'],'$'+f0(v.down)),R(['Loan amount'],'$'+f0(L)),R(['Down payment share'],fN(v.down/v.price*100,1)+'%'),R(['Total closing costs'],'$'+f0(fees)),R(['As a share of the price'],fN(fees/v.price*100,2)+'%'),R(['Cash needed on the day'],'$'+f0(total)),R(['Closing costs per month'],'$'+f2(fees/360))]}}},
{id:'debt-consolidation',c:'financial',i:'🧮',pop:1,n:['Debt Consolidation Calculator'],d:['See whether consolidating several debts into one cheaper loan actually lowers the monthly payment and the interest.'],f:'One balance at a new rate, compared against the payments you make today',
 fields:[num('b1','Debt 1 balance',8000,'$',1,1e9),num('b2','Debt 2 balance',7000,'$',1,1e9),num('b3','Debt 3 balance',5000,'$',1,1e9),num('r1','Debt 1 rate',22.99,'%',0,99,0.01),num('r2','Debt 2 rate',9,'%',0,99,0.01),num('r3','Debt 3 rate',14,'%',0,99,0.01),num('m1','Payment today on debt 1',200,'$',0,1e7),num('m2','Payment today on debt 2',180,'$',0,1e7),num('m3','Payment today on debt 3',150,'$',0,1e7),num('nr','New consolidated rate',9.5,'%',0,99,0.01),num('ny','New loan term',5,['','yrs'],1,30)],
 run(v){const sum=v.b1+v.b2+v.b3,cur=v.m1+v.m2+v.m3,n=v.ny*12,pay=pmt(sum,v.nr,n),it=pay*n-sum,saved=cur-pay;
  return{main:[['Monthly saving'],(saved>=0?'$':'-$')+f2(Math.abs(saved))],rows:[R(['Total balance'],'$'+f0(sum)),R(['Payments today'],'$'+f0(cur)),R(['New monthly payment'],'$'+f2(pay)),R(['Monthly difference'],(saved>=0?'saves $':'costs $')+f2(Math.abs(saved))),
   R(['New term'],v.ny+' years'),R(['Interest on the new loan'],'$'+f2(it)),R(['Average rate today'],fN((v.r1*v.b1+v.r2*v.b2+v.r3*v.b3)/sum,2)+'%'),R(['Break-even months'],saved>0?Math.ceil(sum/saved)+' months at this saving':'Never at these figures'),R(['Warning'],saved<0?'The new payment is higher than what you pay today':'A lower payment does not mean a lower total cost')]}}},
{id:'apy-vs-apr',c:'financial',i:'%',pop:1,n:['APY vs APR Calculator'],d:['See what a quoted rate becomes once compounding is counted, and compare two accounts by what they actually pay.'],f:'APY = (1 + r/n)^n − 1, which is always at least the quoted rate',
 fields:[num('r','Quoted rate',5,'%',0,50,0.01),num('n','Compounding times a year',12,'',1,365),num('r2','Second account rate',4.75,'%',0,50,0.01),num('n2','Second account compounding',12,'',1,365),num('p','Deposit',10000,'$',0,1e9)],
 run(v){const apy=(r,n)=>Math.pow(1+r/100/n,n)-1,a1=apy(v.r,v.n),a2=apy(v.r2,v.n2),gap=(a1-a2)*100;
  return{main:[['Effective yield'],fN(a1*100,4)+'%'],rows:[R(['Quoted rate'],fN(v.r,4)+'%'),R(['Compounded'],String(Math.round(v.n))+' times a year'),R(['Effective yield'],fN(a1*100,4)+'%'),R(['Extra earned over a year'],'$'+f2(v.p*(a1-v.r/100))),R(['Second account rate'],fN(v.r2,4)+'%'),R(['Second account yield'],fN(a2*100,4)+'%'),R(['Better account'],gap>=0?'The first':'The second'),R(['Difference in yield'],fN(Math.abs(gap),4)+' percentage points'),R(['More over a year'],'$'+f2(v.p*Math.abs(a1-a2)))]}}},
{id:'cd',c:'financial',i:'🔒',pop:1,n:['Certificate of Deposit Calculator'],d:['Work out what a certificate of deposit pays at maturity, and what withdrawing early would cost you.'],f:'Maturity value = deposit × (1 + r/n)^(n × years)',
 fields:[num('p','Deposit',10000,'$',1,1e9),num('r','Annual rate',4.5,'%',0,50,0.01),num('y','Term',2,['','yrs'],0.25,20,0.25),num('n','Compounding times a year',12,'',1,365)],
 run(v){const n=v.n,y=v.y,i=v.r/100/n,fv=v.p*Math.pow(1+i,n*y),int=fv-v.p,early=v.p*(Math.pow(1+i,n)-1);
  return{main:[['Value at maturity'],'$'+f2(fv)],rows:[R(['Deposit'],'$'+f0(v.p)),R(['Annual rate'],fN(v.r,3)+'%'),R(['Term'],fN(y,2)+' years'),R(['Compounded'],String(Math.round(v.n))+' times a year'),R(['Value at maturity'],'$'+f2(fv)),R(['Interest earned'],'$'+f2(int)),R(['Interest as a share of the deposit'],fN(int/v.p*100,2)+'%'),R(['If withdrawn after one year'],'$'+f2(early)+' of interest, by the common one-year rule'),R(['Interest foregone by leaving early'],'$'+f2(fv-v.p-early))]}}},
{id:'compound-vs-simple',c:'financial',i:'↗',pop:1,n:['Simple vs Compound Interest'],d:['Put simple interest and compound interest side by side and see the point at which compounding starts to matter.'],f:'Simple: P(1 + rt). Compound: P(1 + r/n)^(nt)',
 fields:[num('p','Starting amount',10000,'$',0,1e12),num('r','Annual rate',6,'%',0,60,0.01),num('y','Years',10,['','yrs'],1,60),num('n','Compounding times a year',12,'',1,365),num('m','Extra added each year',0,'$',0,1e9)],
 run(v){const r=v.r/100,y=v.y,si=v.p*(1+r*y),add=v.m*Math.max(0,y-1),ci=v.p*Math.pow(1+r/v.n,v.n*y)+add,gap=ci-si;
  return{main:[['Extra from compounding'],'$'+f2(gap)],rows:[R(['Starting amount'],'$'+f0(v.p)),R(['Annual rate'],fN(v.r,3)+'%'),R(['Years'],fN(y,1)),R(['Simple interest total'],'$'+f2(si)),R(['Compound interest total'],'$'+f2(ci)),R(['Extra from compounding'],'$'+f2(gap)),R(['Compound as a share'],fN(gap/ci*100,1)+'% of the compound total'),R(['Annual additions'],v.m>0?'$'+f0(v.m)+' a year, from the second year':'None'),R(['Value of one year of additions'],'$'+f2(add))]}}},
{id:'percent-change',c:'math',i:'%',pop:1,n:['Percent Change Calculator'],d:['Work out the percentage change between two values, and the value a percentage change runs from or to.'],f:'Percent change = (new − old) ÷ old × 100',
 fields:[num('a','Original value',80,'',0,1e12),num('b','New value',100,'',0,1e12),num('p','Percent change',25,'%',-1000,10000,0.01),num('from','Starting value for a percent',80,'',0,1e12)],
 run(v){const d=v.b-v.a,pc=v.a>0?d/v.a*100:0;
  return{main:[['Percent change'],(pc>=0?'+':'')+fN(pc,2)+'%'],rows:[R(['Original value'],fN(v.a,4)),R(['New value'],fN(v.b,4)),R(['Difference'],fN(d,4)),R(['Percent change'],(pc>=0?'+':'')+fN(pc,2)+'%'),R(['Increase or decrease'],d>0?'An increase':d<0?'A decrease':'No change'),R(['Original as a share of the new'],v.b>0?fN(v.a/v.b*100,2)+'%':'—'),R(['New as a multiple of the original'],v.a>0?fN(v.b/v.a,4)+'×':'—')]}}},
{id:'high-yield-savings',c:'financial',i:'🏦',pop:1,n:['Savings Account Calculator'],d:['See what a savings account pays over months or years, and how the effective rate compares with the quoted one.'],f:'Balance after t years = deposit × (1 + APY/t)^t',
 fields:[num('p','Deposit',10000,'$',0,1e9),num('r','Annual percentage yield',4.2,'%',0,30,0.01),num('y','Years',1,['','yrs'],0.25,40,0.25),num('n','Compounding times a year',12,'',1,365)],
 run(v){const n=v.n,fv=v.p*Math.pow(1+v.r/100/n,n*v.y),int=fv-v.p;
  return{main:[['Balance after the term'],'$'+f2(fv)],rows:[R(['Deposit'],'$'+f0(v.p)),R(['Annual percentage yield'],fN(v.r,3)+'%'),R(['Years'],fN(v.y,2)),R(['Compounded'],String(Math.round(v.n))+' times a year'),R(['Balance'],'$'+f2(fv)),R(['Interest earned'],'$'+f2(int)),R(['Interest per month, average'],'$'+f2(int/v.y/12)),R(['Effective monthly rate'],fN((Math.pow(1+v.r/100/n,n)-1)*100,4)+'%')]}}},
{id:'money-market-vs-cd',c:'financial',i:'⚖️',pop:1,n:['Money Market vs CD'],d:['Compare a money market account with a certificate of deposit at the same deposit and term.'],f:'Both grow by compounding; they differ in access, not in the arithmetic',
 fields:[num('p','Deposit',10000,'$',1,1e9),num('mr','Money market rate',4.3,'%',0,30,0.01),num('cr','CD rate',4.5,'%',0,30,0.01),num('y','Term',1,['','yrs'],0.25,10,0.25),num('n','Compounding times a year',12,'',1,365)],
 run(v){const n=v.n,y=v.y,mv=v.p*Math.pow(1+v.mr/100/n,n*y),cv=v.p*Math.pow(1+v.cr/100/n,n*y),g=cv-mv;
  return{main:[['Better account'],g>=0?'Certificate of deposit':'Money market'],rows:[R(['Deposit'],'$'+f0(v.p)),R(['Term'],fN(y,2)+' years'),R(['Money market rate'],fN(v.mr,3)+'%'),R(['Money market value'],'$'+f2(mv)),R(['CD rate'],fN(v.cr,3)+'%'),R(['CD value'],'$'+f2(cv)),R(['Difference'],(g>=0?'CD ahead by $':'Money market ahead by $')+f2(Math.abs(g))),R(['Access'],'A money market account pays interest without a fixed term and is usually withdrawable; a CD locks the deposit for its term'),R(['Break-even'],Math.abs(g)<0.01?'The two are equal over this term':'Over this term the gap is small relative to the access difference')]}}},
];
const byId=Object.fromEntries(CALCS.map(c=>[c.id,c]));

export {num,sel,dat,txt,CALCS,CATS,UI,T,L,byId,CONV,convOpts,f0,f2,fN,today,iso,lang};
