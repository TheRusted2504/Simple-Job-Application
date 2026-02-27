function checkEligibility(){
  const age = parseFloat(prompt('what is yr age?'));
  
  const language = prompt('what programming language do you know?').toLowerCase();


  if (age >= 18 && language === 'javascript'){
    alert(`You're eligible to apply! Welcome, JavaScript Developer!`);
  } else if (age < 18){
    alert(`You must be at least 18.`)
  } else {
    alert(`We are only hiring Javascript developers at the moment.`)
  }
}
