const loginBtn = document.getElementById("login");
loginBtn.addEventListener("click" , function(){
    const loginArea =document.getElementById("login-area");
    loginArea.style.display ="none";
    const transtionArea =document.getElementById("transection-area");
    transtionArea.style.display ="block";
})


//deposite 
let transactionDeposite = 0
const depositbtn = document.getElementById("addDeposit")

depositbtn.addEventListener("click", function () {
    const depositNumber = getAmountById("depositAmount")
   console.log("depositNumbernbnnnnn", depositNumber)
    
   if(isNaN(depositNumber) || depositNumber<=0){
    alert("input a valid number")
    return
   }

    updateText("currentDeposite", depositNumber)
    updateText("currentBalance", depositNumber)

     for(let i = 0;  i<1 ; i++){
    transactionDeposite++
    updateText("currentTransection", 1)
    }


document.getElementById("depositAmount").value =""
})


//withdraw

let transactionWithdraw = 0
const withdrawBtn = document.getElementById("addWithdraw")

withdrawBtn.addEventListener("click", function (){
    const withdrawNumber = getAmountById("withdrawAmount")
   
 console.log("withdrawNumber", withdrawNumber)


    updateTextWithdraw("currentWithdraw", withdrawNumber)
    updateTextWithdraw("currentBalance", withdrawNumber)

    for(let i = 0;  i<1 ; i++){
    transactionWithdraw++
    updateText("currentTransection", 1)
    }

    document.getElementById("withdrawAmount").value =""
})






function updateText(id , depositNumber) {
        const currentBalance = document.getElementById(id)
    const currentAmount = parseFloat(currentBalance.innerText)

    const newTotal = currentAmount + depositNumber

    currentBalance.innerText = newTotal
}


function updateTextWithdraw(id , withdrawNumber) {
        const currentBalances = document.getElementById(id)
    const currentAmount = parseFloat(currentBalances.innerText)
    
    console.log("currentAmountddddd", currentAmount)

   const newTotal = currentAmount - withdrawNumber
  console.log("newTotal", newTotal)
    currentBalances.innerText = newTotal
    return newTotal
}





function getAmountById(id) {
   console.log("id", id)
    const current = document.getElementById(id)
    
console.log("currentttttt", current)
    const currentNumber = parseFloat(current.value)
    console.log("currentNumbersssss", currentNumber)
    return currentNumber
}



