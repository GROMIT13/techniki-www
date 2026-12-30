# Przemysław Pawlak
## Cw. 1
Po wpisani w konsole "stan" zwracany jest ReferenceError poniewarz zmienne modułu nie są globalne. widok.js sam importuje stan poniewarz karzdy plik ma własny zasięg, oznacza to, że widok importuje tylko to co podano w import (w tym przypadku stan.js) i nic innego.

## Cw. 2
Network pokzauje status 404 Not Found. Po usunięciu warunku pojawia się błąd "Uncaught SyntaxError: JSON.parse" poniewarz nie jesteśmy wstanie sparsować pliku kturego nie ma. Warunek jest po to abyśmy wiedzieli gdzie wystąpił błąd (czy jest to błędnie zapisany json czy problem z serverem)
