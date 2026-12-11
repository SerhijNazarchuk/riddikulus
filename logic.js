const pick=a=>a[Math.floor(Math.random()*a.length)];
function sampleQuestions(){let a=[...QUESTIONS];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a.slice(0,3)}
function weights(answers){let w=Object.fromEntries(Object.keys(CATALOG).map(k=>[k,10]));for(const k of answers)w[k]+=5;return w}
function weighted(w,r=Math.random()){let n=r*Object.values(w).reduce((a,b)=>a+b,0);for(const [k,v] of Object.entries(w)){n-=v;if(n<0)return k}return Object.keys(w).at(-1)}
function transform(k,r=Math.random()){return CATALOG[k][r<.5?0:1]}
