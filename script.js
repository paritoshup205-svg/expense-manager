document.addEventListener("DOMContentLoaded", function () {
  const expenseName = document.getElementById("expense-name");
  const expenseAmount = document.getElementById("expense-amount");
  const AddExpense = document.getElementById("Submit-btn");
  const expenseList = document.getElementById("expense-list");
  const TotalAmount = document.getElementById("total-amount");
  const expensesForm = document.getElementById("expense-form");

  let expenses = JSON.parse(localStorage.getItem('expenses'))||[];

  renderExpenses()
  
  let totalAmount =
    JSON.parse(localStorage.getItem("totalAmount")) || calculateTotal();
updateTotal();
  expensesForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = expenseName.value.trim();
    const amount = parseFloat(expenseAmount.value.trim()); // form by default stores the input in string
    // console.log(typeof amount)
    if (name !== "" && !isNaN(amount) && amount > 0) {
      const newExpense = {
        id: Date.now(),
        name: name,
        amount: amount,
      };
      expenses.push(newExpense);
      // console.log(expenses)
      saveExpensesToLocal();
      renderExpenses();
      updateTotal();
      console.log(calculateTotal())

      //clear the input
      expenseAmount.value = ""
      expenseName.value = ""
    }
  });

  function calculateTotal() {
    return expenses.reduce((sum,expense)=>(sum+expense.amount),0)
  } 
  // expense is the current vlue where we are traversing

  function saveExpensesToLocal() {
    localStorage.setItem('expenses',JSON.stringify(expenses))
  }


  function updateTotal(){
    totalAmount = calculateTotal()
    TotalAmount.textContent = totalAmount.toFixed(2)
    localStorage.setItem("totalAmount", JSON.stringify(totalAmount));

  }

  function renderExpenses(){
    expenseList.innerHTML=""
    expenses.forEach(expense =>{
      const li = document.createElement('li')
      li.innerHTML=`
      ${expense.name} - $${expense.amount}
      <button data-id="${expense.id}">Delete</button>
      `
      expenseList.appendChild(li)
    })
  }


  expenseList.addEventListener('click',(e)=>{
    if(e.target.tagName === 'BUTTON'){
      const expenseID = parseInt(e.target.getAttribute('data-id'))
      expenses = expenses.filter((t)=>t.id!==expenseID)

      saveExpensesToLocal()
      renderExpenses()
      updateTotal()
    }
  })
});