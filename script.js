const toggleButton = document.querySelector('.theme-toggle');
toggleButton.addEventListener('click', () => { document.body.classList.toggle('light-mode'); });

const resultEl = document.getElementById('result');
const lengthEl = document.getElementById('length');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate');
const copyBtn = document.getElementById('copy');

const randomFunc = {
  lower: () => String.fromCharCode(Math.floor(Math.random() * 26) + 97),
  upper: () => String.fromCharCode(Math.floor(Math.random() * 26) + 65),
  number: () => String.fromCharCode(Math.floor(Math.random() * 10) + 48),
  symbol: () => '!@#$%^&*(){}[]=<>/,.'.charAt(Math.floor(Math.random() * 15))
};

function generatePassword() {
  const length = Math.min(+lengthEl.value, 42); // limitar a 42
  const hasLower = lowercaseEl.checked;
  const hasUpper = uppercaseEl.checked;
  const hasNumber = numbersEl.checked;
  const hasSymbol = symbolsEl.checked;
  let generated = '';

  const typesArr = [];
  if (hasLower) typesArr.push('lower');
  if (hasUpper) typesArr.push('upper');
  if (hasNumber) typesArr.push('number');
  if (hasSymbol) typesArr.push('symbol');

  if (typesArr.length === 0) { 
    resultEl.textContent = ''; 
    return; 
  }

  typesArr.forEach(type => { generated += randomFunc[type](); });
  for (let i = generated.length; i < length; i++) {
    const funcName = typesArr[Math.floor(Math.random() * typesArr.length)];
    let nextChar = randomFunc[funcName]();
    while (generated[generated.length-1] === nextChar) { nextChar = randomFunc[funcName](); }
    generated += nextChar;
  }

  generated = generated.slice(0,42); // Limitar resultado a 42 caracteres
  generated = generated.split('').sort(() => Math.random() - 0.5).join('');
  resultEl.textContent = generated;
}

generateBtn.addEventListener('click', generatePassword);
lengthEl.addEventListener('input', generatePassword);
uppercaseEl.addEventListener('change', generatePassword);
lowercaseEl.addEventListener('change', generatePassword);
numbersEl.addEventListener('change', generatePassword);
symbolsEl.addEventListener('change', generatePassword);

copyBtn.addEventListener('click', () => {
  if (!resultEl.textContent) return;
  navigator.clipboard.writeText(resultEl.textContent);
  copyBtn.textContent = '¡Copiado!';
  setTimeout(() => { copyBtn.textContent = 'Copiar'; }, 1500);
});

// Partículas
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
let particlesArray;
canvas.width = window.innerWidth; 
canvas.height = window.innerHeight;
window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; initParticles(); });

class Particle {
  constructor(){ this.x=Math.random()*canvas.width; this.y=Math.random()*canvas.height; this.size=Math.random()*3+1; this.speedX=Math.random()*1-0.5; this.speedY=Math.random()*1-0.5; }
  update(){ this.x+=this.speedX; this.y+=this.speedY; if(this.x>canvas.width)this.x=0; if(this.x<0)this.x=canvas.width; if(this.y>canvas.height)this.y=0; if(this.y<0)this.y=canvas.height; }
  draw(){ ctx.fillStyle='rgba(0,179,179,0.5)'; ctx.beginPath(); ctx.arc(this.x,this.y,this.size,0,Math.PI*2); ctx.fill(); }
}
function initParticles(){ particlesArray=[]; const numberOfParticles=(canvas.width*canvas.height)/9000; for(let i=0;i<numberOfParticles;i++){ particlesArray.push(new Particle()); } }
function animateParticles(){ ctx.clearRect(0,0,canvas.width,canvas.height); particlesArray.forEach(p=>{p.update();p.draw();}); requestAnimationFrame(animateParticles); }
initParticles(); animateParticles();

// Generar inicial
generatePassword();
