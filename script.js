'use strict';
// please do not delete the 'use strict' line above

document.getElementById('color-button').addEventListener('click', changeColor);
document.getElementById('lang-button').addEventListener('click', changeLanguage);


function changeColor() {
  const r = Math.floor(Math.random() * 256); 
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);

  const randomColor = `rgb(${r}, ${g}, ${b})`;

  document.body.style.backgroundColor = randomColor;

}


function changeLanguage() {

  const greetings = [
    "こんにちは",     
    "Hello",
    "Bonjour",
    "¡Hola!",
    "Ciao",
    "你好"
  ];

  const randomIndex = Math.floor(Math.random() * greetings.length);
  
  const randomGreeting = greetings[randomIndex];
  
  document.getElementById('greeting').textContent = randomGreeting;
}
