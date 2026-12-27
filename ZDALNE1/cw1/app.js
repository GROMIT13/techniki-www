const KROK = 5;
const MAX = KROK * 10;

const stan = { licznik: 0 };

const wartosc = document.querySelector('#wartosc');
const plus = document.querySelector('#plus');
const minus = document.querySelector('#minus');
const zeruj = document.querySelector('#zeruj');
const info = document.querySelector('#info');

function render() {
    wartosc.textContent = stan.licznik;
    plus.disabled = stan.licznik === MAX ? true : false;
    wartosc.classList.toggle("max", stan.licznik === MAX);
    minus.disabled = stan.licznik === 0 ? true : false;
    zeruj.disabled = stan.licznik === 0 ? true : false;

        
}

plus.addEventListener('click', (e) => {
    stan.licznik = Math.min(MAX,stan.licznik + KROK);
    render()
});

minus.addEventListener('click', (e) => {
    stan.licznik = Math.max(0,stan.licznik - KROK);
    render()
});

zeruj.addEventListener('click', (e) => {
    stan.licznik = 0 
    render()
});

render()
