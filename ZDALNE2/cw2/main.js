import { render } from "./widok.js";
import { stan } from "./stan.js";
import { pobierzDane } from "./api.js";

const odwroc = document.querySelector('#odwroc');
odwroc.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone;
    render();
});

stan.ksiazki = await pobierzDane("dane.json");
render();
