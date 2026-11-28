function markRecurring(i,status){
  const key=monthKey()+':'+i,old=data.recurringStatus[key];
  if(old==='paid'){toast('This commitment is already marked paid for this month');return}
  const plan=data.recurringPlans[i];
  if(status==='paid'&&plan&&plan.category==='Loan EMI'){
    const loan=data.loans.find(l=>String(l.id)===String(plan.loanId));
    if(!loan){toast('Matching loan not found');return}
    const account=prompt('Which account paid this EMI? Enter an account name, or leave as Unallocated / not reconciled if you have not reconciled the bank balance.','Unallocated / not reconciled');
    if(account===null)return;
    if(!recordLoanPayment(loan,plan.amount,'emi',account.trim()||'Unallocated / not reconciled'))return;
  }
  data.recurringStatus[key]=status;save();render();toast(status==='paid'?'Marked paid and repayment recorded':'Marked not needed');
}window.markRecurring=markRecurring;window.recordLoanPayment=recordLoanPayment;function fmt(n){return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n||0)}function sum(type,monthOnly=false){return data.transactions.filter(t=>t.type===type&&(!monthOnly||isThisMonth(t.date))).reduce((a,t)=>a+Number(t.amount),0)}function isThisMonth(d){let x=new Date((d||today)+'T00:00:00');let now=new Date();return x.getMonth()===now.getMonth()&&x.getFullYear()===now.getFullYear()}function expenseByCat(monthOnly=false){let o={};data.transactions.filter(t=>t.type==='expense'&&(!monthOnly||isThisMonth(t.date))).forEach(t=>o[t.category]=(o[t.category]||0)+Number(t.amount));return o}function esc(s){return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
