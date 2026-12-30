export async function pobierzDane(adres) {
    const odp = await fetch(adres);
    if (!odp.ok)
        throw new Error("Błąd wczytywania danych");

    const dane = await odp.json();
    return dane;
}
