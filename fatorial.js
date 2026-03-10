
function fatorialTail(n, acumulador = 1) {
    
    if (n === 0) {
        return acumulador;
    }
    
    return fatorialTail(n - 1, acumulador * n);
}


function fatorialIterativo(n) {
    let acumulador = 1; 
    while (n > 0) {
        acumulador = acumulador * n;
        n = n - 1; 
    }
    return acumulador;
}


const num = 5;
console.log("--- RESULTADOS DO FATORIAL ---");
console.log(`Fatorial de ${num} (Tail):`, fatorialTail(num, 1));
console.log(`Fatorial de ${num} (Iterativo):`, fatorialIterativo(num));