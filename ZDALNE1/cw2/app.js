const stan = {
    elementy: [
        { nazwa: 'Catan', gracze: 4, wypozyczenia: 12 },
        { nazwa: 'Dixit', gracze: 6, wypozyczenia: 7 },
        { nazwa: 'Azul', gracze: 4, wypozyczenia: 15 },
        { nazwa: 'Carcassonne', gracze: 5, wypozyczenia: 9 },
        { nazwa: 'Splendor', gracze: 4, wypozyczenia: 4 },
        { nazwa: 'Codenames', gracze: 8, wypozyczenia: 11 },
        { nazwa: 'Wsiąść do pociągu', gracze: 5, wypozyczenia: 6 },
        { nazwa: 'Patchwork', gracze: 2, wypozyczenia: 3 }
    ],
    odwrocone: false
};

const lista = document.querySelector('#lista');
const licznik = document.querySelector('#licznik');
const odwroc = document.querySelector('#odwroc');
const widok = [...stan.elementy];

function render() {
    lista.replaceChildren();

    licznik.textContent = `Elementów: ${widok.length}`;
    widok.sort((a, b) => b.wypozyczenia - a.wypozyczenia);

    if (stan.odwrocone)
        widok.reverse()

    for (const p of widok) {
        const li = document.createElement('li');

        //li.innerHTML = "<img src=x onerror=alert(1)>";

        const nazwa = document.createElement('strong');
        nazwa.textContent = p.nazwa;

        const span = document.createElement('span');
        span.textContent = `Liczba graczy: ${p.gracze}, Wypozyczenia: ${p.wypozyczenia}`;
        span.classList.add("meta");

        li.append(nazwa, ' ', span);
        lista.append(li);
    }
}

odwroc.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone;
    render()
});

render()
