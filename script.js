//console.log("script connected");
// login button functionality 
document.getElementById('loginButton').
addEventListener('click', function(event){
    event.preventDefault()
    const mobileNumber = 1770780629
    const pinNumber = 1797

    const mobileNumberValue = document.getElementById('mobile-number').value
    const mobileNumberValueConverted = parseInt(mobileNumberValue)

    const pinNumberValue = document.getElementById('pin-number').value
    const pinNumberValueConverted = parseInt(pinNumberValue)

    

    if(mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber){
        window.location.href='./home.html'
    }
    else{
        alert('invalid credentials')
    }

}) 