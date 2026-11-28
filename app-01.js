const categories={expense:{'Food & Dining':['Groceries','Restaurant','Lunch','Snacks','Coffee','Delivery'],'Transport':['Train','Bus','Cab','Petrol','Parking','Maintenance'],'Bills & Utilities':['Mobile','Internet','Electricity','Gas','Water'],'Shopping':['Clothing','Electronics','Household','Online shopping'],'Health':['Medicine','Doctor','Fitness'],'Personal':['Grooming','Personal care'],'Education':['Courses','Books'],'Entertainment':['Movies','Gaming','Events'],'Financial commitments':['EMI','Loan repayment','Insurance'],'Family':['Household','Family support'],'Travel':['Hotel','Flight','Vacation'],'Other':['Miscellaneous']},income:{'Salary':['Monthly salary','Bonus','Variable pay'],'Freelance':['Project','Consulting'],'Business':['Revenue'],'Investment returns':['Interest','Dividends'],'Refunds':['Reimbursement','Refund'],'Gifts':['Cash gift'],'Other income':['Other']},transfer:{'Transfer':['Account transfer']}};
const investmentsTypes=['Mutual Funds','FD','RD','Stocks','Gold','PPF','EPF','Other'];const today=new Date().toISOString().slice(0,10);
// Start with an empty workspace; existing browser records are preserved during upgrades.
let data=JSON.parse(localStorage.getItem('moneyos_data')||'null')||{};
if(!data.moneyBaseline){data.moneyBaseline={asOf:today,openingBalances:{},creditCardOutstanding:0};data.accounts=[];data.transactions=[];data.goals=[];data.budgets={};data.investments=[];data.loans=[];data.incomeRecords=[];data.recurringPlans=[];data.recurringStatus={};save();}
// Migration flags no longer clear or seed personal records.
if(!data.realDataCleanupDone){data.realDataCleanupDone=true;data.recurringStatus=data.recurringStatus||{};save();}
if(!data.debtFreedomGoalsV1){data.debtFreedomGoalsV1=true;save();}
if(!data.moneyGoalsBudgetsV1){data.goals=data.goals||[];data.budgets=data.budgets||{};data.moneyGoalsBudgetsV1=true;save();}
if(!data.loans)data.loans=[];if(!data.incomeRecords)data.incomeRecords=[];if(!data.recurringPlans)data.recurringPlans=[];if(!data.recurringStatus)data.recurringStatus={};if(!data.moneyBaseline)data.moneyBaseline={asOf:today,openingBalances:{},creditCardOutstanding:0};
function save(){localStorage.setItem('moneyos_data',JSON.stringify(data))}function monthKey(){let d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}function recordLoanPayment(loan,amount,kind='emi',account='Unallocated / not reconciled'){
  if(!loan||loan.outstanding==null||Number(loan.outstanding)<=0){toast('Update the loan balance before recording a payment');return false}
  amount=Number(amount);if(!Number.isFinite(amount)||amount<=0){toast('Enter a valid payment amount');return false}
  const interest=kind==='emi'?Math.min(amount,Number(loan.outstanding)*Number(loan.rate||0)/1200):0;
  const principal=Math.min(Number(loan.outstanding),Math.max(0,amount-interest));
  const payment={id:'repay-'+Date.now(),date:today,amount,interest,principal,kind,account};
  loan.outstanding=Math.max(0,Number(loan.outstanding)-principal);
  loan.payments=loan.payments||[];loan.payments.push(payment);
  data.transactions.push({id:Date.now(),type:'expense',amount,description:(kind==='emi'?'EMI payment · ':'Extra loan repayment · ')+loan.name,category:'Financial commitments',subcategory:kind==='emi'?'EMI':'Extra principal repayment',date:today,account,notes:`Interest estimated ${fmt(interest)}; principal applied ${fmt(principal)}. Account set to ${account}.`});
  save();return true;
}
