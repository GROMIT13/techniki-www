import { render } from "./widok.js";
import { stan } from "./stan.js";

const odwroc = document.querySelector('#odwroc');
odwroc.addEventListener('click', () => {
    stan.odwrocone = !stan.odwrocone;
    render();
});

render();
