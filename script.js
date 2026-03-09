let upper = document.getElementById('upper')
let lower = document.getElementById('lower')
let number = document.getElementById('num')
let specialCharacter = document.getElementById('special')
let inputLength = document.getElementById('length')
let password = '';
let toast = document.getElementById('toast')

const checked = upper.checked;


document.getElementById('btn1').addEventListener('click', function() {
    console.log('clicked')
    if (!upper.checked && !lower.checked && !number.checked && !specialCharacter.checked && ! inputLength.value) {
        alert("No paramter selected, select atleast one parameter!");
    }

    else {
        generatePassword(inputLength.value, number, specialCharacter, upper);
        display();
    }
})



function generatePassword(length, useNumbers, useSymbols, useUppercase) {
    const lower = "abcdefghijklmnopqrstuvwxyz";
    const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const nums = "0123456789";
    const syms = "!@#$%^&*()_+[]{}<>?"; 

    let chars = lower; 
  if (useNumbers.checked) chars += nums;
      if (useSymbols.checked) chars += syms;
      if (useUppercase.checked) chars += upper;

      password = "";
     for (let i = 0; i < length; i++) {
       password += chars.charAt(Math.floor(Math.random() * chars.length));
     }
  
     if (chars.length === 0) {
         return "Error: At least one character type is required.";
    }

    return password;
}


function display() {
    let display = document.querySelector('.display p')

   display.innerText = password; 
}


function copyToClipBoard() {
    let text = document.getElementById('copy-text').textContent;

  navigator.clipboard.writeText(text).then(function() {
    console.log('Text successfully copied to clipboard');
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000)
  }).catch(function(err) {
    console.error('Could not copy text: ', err);
  });
}



