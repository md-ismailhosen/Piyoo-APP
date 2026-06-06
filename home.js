const ValidPin = 1797
const transactionDate = []
//.........add money feature........
document.getElementById('add-money-btn').
addEventListener('click', function(event){
    event.preventDefault()
    console.log('add money button click')

    const bank = document.getElementById('bank').value
    const accountNumber = document.getElementById('account-number').value
    const amount = parseInt(document.getElementById('add-amount').value)
    const pin = parseInt(document.getElementById('add-pin').value)
    //const addMoneyButton = document.getElementById('add-money-btn').value
    //console.log(bank, accountNumber, amount, pin)

    const availableBalance = parseInt(document.getElementById('available-balance').innerText)
    //console.log(availableBalance)

    if(accountNumber.length < 11){
        alert('please provide valid number')
        return;
    }
    if(pin != ValidPin){
        alert('please provide valid pin number')
        return;
    }

    const totalNewAvailableBalance = amount + availableBalance

    document.getElementById('available-balance').
    innerText = totalNewAvailableBalance
    console.log(totalNewAvailableBalance)

     const data ={
        name : "Add Money",
       dane : new Date().toLocaleTimeString()
    }
    transactionDate.push(data)

 })

 /* document.getElementById('transaction-button').
addEventListener('click', function(){
    const transactionContainer = document.getElementById('transaction-button-parent')

    for(const data of transactionDate){
        const div = document.createElement('div')
        div.innerHTML =
        
        
        
        
         

    }
}) */   

//.... withdraw feature.........
const validPin = 1797
document.getElementById('withdraw-money-btn').addEventListener('click', function(event){
    event.preventDefault()
    //console.log('withdraw button clicked')

    const bankAccountNumber = document.getElementById('agent-number').value
    const pinNumber = parseInt(document.getElementById('pin-number').value)

    const amount = parseInt(document.getElementById('withdraw-amount').value)
    const availableBalance = document.getElementById('available-balance').innerText

    if(bankAccountNumber.length < 11){
        alert('your account number is invalid')
        return;
    }
    if(pinNumber != validPin){
        alert('write pin number is wrong')
        return;
    }



    const totalNewAvailableBalance = availableBalance - amount
    console.log(totalNewAvailableBalance)
    document.getElementById('available-balance').innerText = totalNewAvailableBalance

     const data ={
        name : "Cash Out",
        dane : new Date().toLocaleTimeString()
    }

    transactionDate.push(data)
    
    
}) 



//.......transfer money feature ......



//button move and select point identify




/* function to toggle */

/* toggling feature */
//add money button toggling



/* document.getElementById('add-money-button').
 addEventListener('click', function(){
    handleToggle('add-money-parent')
    const formBtns = document.getElementByClassName('form-btn')
    for(const btn of formBtns){
        console.log(btn)
    }
 })  */

    


//add money button toggling
document.getElementById('add-money-button').
addEventListener('click', function(){
    document.getElementById('cash-out-parent').style.display ='none'
    document.getElementById('transfer-money-parent').style.display ='none'
    document.getElementById('pay-bill-parent').style.display ='none'
    document.getElementById('pay-bill-parent').style.display ='none'
    document.getElementById('transaction-button-parent').style.display ='none'
    document.getElementById('add-money-parent').style.display='block'
})    

//cash out button toggling
      

    

document.getElementById('cash-out-button').
addEventListener('click', function(){
    document.getElementById('add-money-parent').style.display ='none'
    document.getElementById('transfer-money-parent').style.display ='none'
    document.getElementById('pay-bill-parent').style.display ='none'
    document.getElementById('transaction-button-parent').style.display ='none'
    document.getElementById('cash-out-parent').style.display ='block'
})

//transfer money button toggling
    
document.getElementById('transfer-button').
addEventListener('click', function(){
    document.getElementById('add-money-parent').style.display ='none'
    document.getElementById('cash-out-parent').style.display ='none'
    document.getElementById('transfer-money-parent').style.display ='none'
    document.getElementById('pay-bill-parent').style.display ='none'
    document.getElementById('transaction-button-parent').style.display ='none'
    document.getElementById('transfer-money-parent').style.display ='block'
})

//get bonus button toggling 
document.getElementById('get-bonus-button').
addEventListener('click', function(){
    document.getElementById('add-money-parent').style.display ='none'
    document.getElementById('cash-out-parent').style.display ='none'
    document.getElementById('transfer-money-parent').style.display ='none'
    document.getElementById('pay-bill-parent').style.display ='none'
    document.getElementById('transaction-button-parent').style.display ='none'
    document.getElementById('get-bonus-parent').style.display ='block'
})

//pay bill button toggling
document.getElementById('pay-bill-button').
addEventListener('click', function(){
    document.getElementById('add-money-parent').style.display ='none'
    document.getElementById('cash-out-parent').style.display ='none'
    document.getElementById('transfer-money-parent').style.display ='none'
    document.getElementById('get-bonus-parent').style.display ='none'
    document.getElementById('transaction-button-parent').style.display ='none'
    document.getElementById('pay-bill-parent').style.display ='block'
})

//transactions button toggling
document.getElementById('transaction-button').
addEventListener('click', function(){
    document.getElementById('add-money-parent').style.display ='none'
    document.getElementById('cash-out-parent').style.display ='none'
    document.getElementById('transfer-money-parent').style.display ='none'
    document.getElementById('get-bonus-parent').style.display ='none'
    document.getElementById('pay-bill-parent').style.display ='none'
    document.getElementById('transaction-button-parent').style.display ='block'
})





