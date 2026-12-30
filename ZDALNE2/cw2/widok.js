import { stan } from './stan.js';

const lista = document.querySelector('#lista');
const licznik = document.querySelector('#licznik');
export function render() {
    const widok = [...stan.ksiazki].sort((a, b) => a.tytul.localeCompare(b.tytul, 'pl'));
    if (stan.odwrocone) widok.reverse();
    lista.replaceChildren();
    for (const k of widok) {
        const li = document.createElement('li');
        const tytul = document.createElement('strong');
        tytul.textContent = k.tytul;
        const meta = document.createElement('span');
        meta.textContent = ` · ${k.autor} · ${k.rok}`;
        li.append(tytul, meta);
        lista.append(li);
    }
    licznik.textContent = `Pozycji: ${widok.length}`;
}

