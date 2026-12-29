# Przemysław Pawlak
## Cw. 1
Jeśli mamy osobną funkcję render łatwo możemy odtworzyć stan strony wczytując tylko i wyłącznie zmienne stanu (taki stan możemy zapisać np w localstorage). Jeśli zmienialibyśmy stan bezpośrednio w każdej funkcji z osobna to aby odtworzyć stan strony należało by wykonać wywołania funkcj w takiej samej kolejności. Dodatkowo funkcja render zmniejsza ilość wywołań linii kodu np jeśli klikamy na "-" nie musimy myśleć o warunku który ustawia klasę max.

## Cw. 2
Gra będzie nazwana "<img src=x onerror=alert(1)" ale gdy użyjemy li.innerHTML to na ekranie pojawi się okno błędu z napisem "1" oraz w miejsce nazwy gry wpisany jest pusty obraz. Stosowanie innerHTML jest niebezpieczne pownieważ umożliwia html injection
