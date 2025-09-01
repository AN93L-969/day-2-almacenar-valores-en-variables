let nombre = "";
let edad = 0;
let lenProgra = "";
let opcion = 0;

nombre = prompt("Cuál es tu nombre?");
edad = prompt("Cuántos años tienes?");
lenProgra = prompt("Qué lenguaje de programación estás aprendiendo?");

alert(`Hola ${nombre}, tienes ${edad} años y ya estas aprendiendo a programar en ${lenProgra}!`);

opcion = prompt("Te gustaria seguir estuandiando " + lenProgra + "? Responde con el número 1 para 'SÍ' o 2 para 'NO'");

if (opcion == 1) {
    alert("¡Muy bien! Sigue estudiando y tendrás mucho éxito.");
} else {
    alert("Oh, qué pena... ¿Ya intentaste aprender otros lenguajes?");
}