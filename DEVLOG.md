# Devlog

## Wpis 4
Kardzde pudełko w css zawiera margines, ramkę, padding, i zawartość, każdy z tych elementów można edytować przy pomocy kodu.
Do obiektów w html dodajemy klasy tak by móc sprecyzować element do edycji przy pomocy css.
Istnieją 2 popularne typy układy typu pudełek: flex do stylizacji w jednej osi i grid do stylizacji wierszy i kolumn.
Trudnością stylizacji pudełek jest brak wyświetlanych błędów, oraz część opcji nie zmienia elementu

## Wpis 6
Dzięki p5js można dodać interaktywne elementy do strony. p5js po przeniesieniu ze strony p5js.org nie pokazuje błędów w kodzie, oraz podczas wykonywania co utrudnia pisanie kodu.

Ze względu na temat oraz kartę ograniczeń tj. feed i generatywną identyfikację postanowiłem aby każdy post podlegał generatywnej identyfikacji. Z danych każdego posta takich jak tyuł, liczba słów, liczba paragrafów etc. tworzony będzie plik json który będzie opiswał sposób generowania schematu pocisków. Idea projektu jest taka że im dłuższy post tym więcej pocisków będzie zawierać dany układ. Aktualnie w projekcie istnieje skrypt wczytujący plik json i tworzący układy, ponieważ strona nie posiada jescze możliwości tworzenia postów, tworzenie plików json pozostawiam na później. Aby użytkownik miał możliwość interakcji z projektem dodano możliwość zagrania w dany schemat pocisków. Po kliknieciu przycisku play uruchamia się grywalna wersja. Celem gracza jest przeżycie 30s oraz omijanie pocisków (użwyając strazałek oraz sposolnienia - klawisz 'z').
