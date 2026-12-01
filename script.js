// Shared navigation
document.querySelector('.menu-toggle')?.addEventListener('click', () => {
  const nav = document.querySelector('.nav');
  const button = document.querySelector('.menu-toggle');
  const open = nav.classList.toggle('open');
  button.setAttribute('aria-expanded', String(open));
});

// Simulator: standard normal z illustration, using course decision-rule logic.
(() => {
  const tail = document.getElementById('tailType');
  if (!tail) return;
  const alpha = document.getElementById('alpha');
  const stat = document.getElementById('statistic');
  const statValue = document.getElementById('statValue');
  const svg = document.getElementById('simChart');
  const criticalValue = document.getElementById('criticalValue');
  const observedValue = document.getElementById('observedValue');
  const decision = document.getElementById('decision');
  const explanation = document.getElementById('simExplanation');
  const reset = document.getElementById('resetSim');

  const erf = x => {
    const sign = x < 0 ? -1 : 1; x = Math.abs(x);
    const a1=.254829592,a2=-.284496736,a3=1.421413741,a4=-1.453152027,a5=1.061405429,p=.3275911;
    const t=1/(1+p*x);
    return sign*(1-(((((a5*t+a4)*t)+a3)*t+a2)*t+a1)*t*Math.exp(-x*x));
  };
  const cdf = z => .5*(1+erf(z/Math.sqrt(2)));
  const invNorm = p => {
    const a=[-39.6968302866538,220.946098424521,-275.928510446969,138.357751867269,-30.6647980661472,2.50662827745924];
    const b=[-54.4760987982241,161.585836858041,-155.698979859887,66.8013118877197,-13.2806815528857];
    const c=[-.00778489400243029,-.322396458041136,-2.40075827716184,-2.54973253934373,4.37466414146497,2.93816398269878];
    const d=[.00778469570904146,.32246712907004,2.445134137143,3.75440866190742];
    if(p<=0||p>=1)return NaN;
    let q,r;
    if(p<.02425){q=Math.sqrt(-2*Math.log(p));return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);}
    if(p>1-.02425){q=Math.sqrt(-2*Math.log(1-p));return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);}
    q=p-.5;r=q*q;
    return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);
  };
  const xMap = z => 55+(z+3.5)/7*590;
  const yMap = z => 270-205*Math.exp(-.5*z*z);
  const curvePath = () => {
    let d='';
    for(let z=-3.5;z<=3.501;z+=.05)d+=(z===-3.5?'M':'L')+xMap(z).toFixed(1)+' '+yMap(z).toFixed(1)+' ';
    return d;
  };
  function render(){
    const a=Number(alpha.value), z=Number(stat.value), type=tail.value;
    let low,high,critLabel,reject;
    if(type==='two'){low=invNorm(a/2);high=invNorm(1-a/2);critLabel=`±${high.toFixed(2)}`;reject=Math.abs(z)>=high;}
    else if(type==='right'){low=invNorm(1-a);high=Infinity;critLabel=`${low.toFixed(2)}`;reject=z>=low;}
    else {low=-Infinity;high=invNorm(a);critLabel=`${high.toFixed(2)}`;reject=z<=high;}
    criticalValue.textContent=critLabel; observedValue.textContent=z.toFixed(1);statValue.textContent=z.toFixed(1);
    decision.textContent=reject?'Reject H₀':'Do not reject H₀';
    const shade=(from,to,color)=>{if(!Number.isFinite(from))from=-3.5;if(!Number.isFinite(to))to=3.5;from=Math.max(-3.5,from);to=Math.min(3.5,to);if(from>=to)return '';let d=`M${xMap(from)} 270 `;for(let x=from;x<=to;x+=.04)d+=`L${xMap(x)} ${yMap(x)} `;d+=`L${xMap(to)} 270 Z`;return `<path d="${d}" fill="${color}" opacity=".95"/>`;};
    let areas='';
    if(type==='two')areas=shade(-3.5,low,'#f1b85b')+shade(high,3.5,'#f1b85b');
    if(type==='right')areas=shade(low,3.5,'#f1b85b');
    if(type==='left')areas=shade(-3.5,high,'#f1b85b');
    const markerX=xMap(z);
    svg.innerHTML=`<defs><linearGradient id="area" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#39b99f" stop-opacity=".35"/><stop offset="1" stop-color="#39b99f" stop-opacity=".02"/></linearGradient></defs>
      ${shade(-3.5,3.5,'#39b99f').replace('#39b99f','url(#area)')}${areas}
      <path d="${curvePath()}" fill="none" stroke="#53d0b7" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M55 270H645" stroke="#9cacc1" stroke-width="1.5"/>
      ${Number.isFinite(low)?`<path d="M${xMap(low)} 270V${yMap(low)-8}" stroke="#f1b85b" stroke-dasharray="5 5" stroke-width="2"/><text x="${xMap(low)}" y="295" text-anchor="middle" fill="#f1c77e" font-size="12">${low.toFixed(2)}</text>`:''}
      ${Number.isFinite(high)?`<path d="M${xMap(high)} 270V${yMap(high)-8}" stroke="#f1b85b" stroke-dasharray="5 5" stroke-width="2"/><text x="${xMap(high)}" y="295" text-anchor="middle" fill="#f1c77e" font-size="12">${high.toFixed(2)}</text>`:''}
      <path d="M${markerX} 270V${yMap(z)-17}" stroke="#fff" stroke-width="2.5"/><circle cx="${markerX}" cy="${yMap(z)}" r="6" fill="#fff" stroke="#101d35" stroke-width="2"/>
      <text x="${markerX}" y="${Math.max(22,yMap(z)-27)}" text-anchor="middle" fill="#fff" font-size="12">z = ${z.toFixed(1)}</text>
      <text x="350" y="325" text-anchor="middle" fill="#c4d0df" font-size="11">Standardized z-value</text>
      <text x="55" y="288" text-anchor="middle" fill="#aebdd0" font-size="10">-3.5</text><text x="350" y="288" text-anchor="middle" fill="#aebdd0" font-size="10">0</text><text x="645" y="288" text-anchor="middle" fill="#aebdd0" font-size="10">3.5</text>`;
    const p=type==='two'?Math.min(1,2*(1-cdf(Math.abs(z)))):type==='right'?1-cdf(z):cdf(z);
    const comparison=reject?`The observed z statistic is in the rejection region. Since it crosses the critical value, reject H₀ at α = ${a.toFixed(2)}.`:`The observed z statistic is not in the rejection region. Do not reject H₀ at α = ${a.toFixed(2)}.`;
    explanation.innerHTML=`<b>${comparison}</b><br>For this standard-normal illustration, the approximate p-value is ${p.toFixed(4)}. ${p<=a?'It is less than or equal to α.':'It is greater than α.'} The p-value is calculated from the selected tail direction.`;
  }
  [tail,alpha,stat].forEach(el=>el.addEventListener('input',render));
  reset.addEventListener('click',()=>{tail.value='two';alpha.value='0.05';stat.value='1.8';render();});
  render();
})();

// Course-aligned practice questions. Check each item against the instructor's materials before final submission.
(() => {
  const qText=document.getElementById('questionText');
  if(!qText)return;
  const questions=[
    {cat:'HYPOTHESIS BASICS',q:'Which statement about the null hypothesis (H₀) matches your Chapter 8 notes?',a:['H₀ always contains an equality sign.','H₀ is chosen after looking at the sample data.','H₀ is always the statement the researcher wants to prove.','H₀ can be proven true when the sample is large.'],c:0,e:'Your Chapter 8 slides state that H₀ is a tentative assumption about a population parameter, includes an equality sign, and cannot be declared proven true.'},
    {cat:'TEST DIRECTION',q:'A researcher wants to test whether the population mean is greater than 6,700. Where is the rejection region?',a:['In both tails','In the left or lower tail','In the right or upper tail','In the center'],c:2,e:'The alternative hypothesis is μ > 6,700, so this is a right-tailed test. The rejection region is in the upper tail.'},
    {cat:'HYPOTHESIS BASICS',q:'A report states that 77% of consumers choose an item based on its brand. You suspect the true proportion is lower. Which alternative hypothesis fits?',a:['H₁: π > 0.77','H₁: π < 0.77','H₁: π ≠ 0.77','H₁: π = 0.77'],c:1,e:'The wording “lower” indicates a left-tailed alternative: H₁: π < 0.77. The null hypothesis includes equality: H₀: π ≥ 0.77, using the format in your review question.'},
    {cat:'SIGNIFICANCE LEVEL',q:'The level of significance (α) refers to the probability of making which error?',a:['Type I error','Type II error','A calculation error','A sampling-frame error'],c:0,e:'Your Quiz #3 review states that the level of significance refers to the probability of making a Type I error: rejecting H₀ when it is actually true.'},
    {cat:'DECISION RULE',q:'For a two-tailed z-test with α = 0.05, what are the critical z-values when the population standard deviation is known and the sample is large?',a:['±1.645','±1.960','±2.326','±2.576'],c:1,e:'A two-tailed test divides α = 0.05 between the two tails. The critical z-values are approximately −1.960 and +1.960, as reflected in your Quiz #3 review.'},
    {cat:'P-VALUE',q:'A test has p-value = 0.03 and significance level α = 0.05. What is the decision?',a:['Do not reject H₀ because p is greater than α.','Reject H₀ because p is less than α.','Prove H₀ is false.','Increase α after seeing the p-value.'],c:1,e:'Because 0.03 < 0.05, reject H₀. This does not prove the alternative hypothesis; it means the sample evidence is statistically significant at the selected level.'},
    {cat:'TEST SELECTION',q:'A one-sample test of a population mean is being conducted. The population standard deviation is unknown and the sample standard deviation is used. Which statistic appears on your formula sheet?',a:['A t statistic','An F statistic','A proportion z statistic','A pooled proportion'],c:0,e:'Your final formula sheet gives t = (x̄ − μ)/(s/√n) for a one-sample test of a mean using the t-distribution.'},
    {cat:'TWO-SAMPLE TESTS',q:'Two independent samples are compared, the population standard deviations are unknown, and equal population variances are assumed. Which method is shown in your Chapter 8 homework?',a:['One-proportion z-test','Pooled two-sample t-test','Paired-sample t-test','ANOVA F-test'],c:1,e:'Your Chapter 8 homework question 1 describes two independent samples, unknown population standard deviations, and equal variances. It asks for the pooled variance estimate and t statistic.'},
    {cat:'TWO-SAMPLE TESTS',q:'The same 12 salespeople have weekly incomes recorded before and after an incentive plan. What kind of samples are these?',a:['Two independent samples','Two dependent samples','Two population proportions','A one-sample proportion'],c:1,e:'The same people are measured before and after, so the observations are paired/dependent. Your Chapter 8 homework labels this section “Dependent sample.”'},
    {cat:'DECISION',q:'Which conclusion wording is appropriate when a test statistic does not fall in the rejection region?',a:['Accept H₀ as proven true.','Prove H₁ is false.','Do not reject H₀.','Reject H₀ anyway.'],c:2,e:'Your course notes use the decision “do not reject” when the statistic is not in the rejection region. A test does not prove that H₀ is true.'}
  ];
  let index=0,score=0,completed=0,selected=null,answered=false;
  const $=id=>document.getElementById(id);
  function render(){
    const q=questions[index];$('questionCategory').textContent=q.cat;$('questionNumber').textContent=`Question ${index+1} of ${questions.length}`;$('questionText').textContent=q.q;
    $('answerOptions').innerHTML=q.a.map((v,i)=>`<label class="answer-option"><input type="radio" name="answer" value="${i}"><span>${String.fromCharCode(65+i)}. ${v}</span></label>`).join('');
    $('feedback').className='feedback';$('feedback').textContent='';$('checkAnswer').disabled=false;$('nextQuestion').disabled=true;$('nextQuestion').textContent=index===questions.length-1?'See results →':'Next question →';selected=null;answered=false;
    $('progressFill').style.width=`${(completed/questions.length)*100}%`;$('score').textContent=score;$('completedCount').textContent=`${completed} / ${questions.length}`;$('accuracy').textContent=completed?`${Math.round(score/completed*100)}%`:'—';
    document.querySelectorAll('.answer-option').forEach(label=>label.addEventListener('click',()=>{if(answered)return;document.querySelectorAll('.answer-option').forEach(x=>x.classList.remove('selected'));label.classList.add('selected');selected=Number(label.querySelector('input').value);}));
  }
  $('checkAnswer').addEventListener('click',()=>{
    if(selected===null){$('feedback').className='feedback show incorrect';$('feedback').textContent='Choose an answer before checking.';return;}
    const q=questions[index],correct=selected===q.c;answered=true;completed++;if(correct)score++;
    $('feedback').className=`feedback show ${correct?'correct':'incorrect'}`;$('feedback').innerHTML=`<b>${correct?'Correct!':'Not quite.'}</b> ${q.e}`;
    $('checkAnswer').disabled=true;$('nextQuestion').disabled=false;$('progressFill').style.width=`${(completed/questions.length)*100}%`;$('score').textContent=score;$('completedCount').textContent=`${completed} / ${questions.length}`;$('accuracy').textContent=`${Math.round(score/completed*100)}%`;
    document.querySelectorAll('.answer-option').forEach((label,i)=>{label.querySelector('input').disabled=true;if(i===q.c)label.classList.add('selected');});
  });
  $('nextQuestion').addEventListener('click',()=>{
    if(index===questions.length-1){$('questionCategory').textContent='PRACTICE COMPLETE';$('questionNumber').textContent=`Final score: ${score} / ${questions.length}`;$('questionText').textContent=score>=8?'Strong work. Review any explanations you missed.':'Good start. Review the explanations and try again.';$('answerOptions').innerHTML='';$('feedback').className='feedback show correct';$('feedback').textContent=`You answered ${score} out of ${questions.length} questions correctly. Use the restart button to practice again.`;$('checkAnswer').style.display='none';$('nextQuestion').disabled=true;$('progressFill').style.width='100%';return;}
    index++;render();
  });
  $('restartQuiz').addEventListener('click',()=>{index=0;score=0;completed=0;$('checkAnswer').style.display='';render();});
  render();
})();
