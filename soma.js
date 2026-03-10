
function somaTail(n, acumulador = 0) {
    if (n === 0) {
        return acumulador; 
    }
    return somaTail(n - 1, acumulador + n);
}


function somaIterativa(n) {
    let acumulador = 0; 
    while (n > 0) {
        acumulador = acumulador + n; 
        n = n - 1; 
    }
    return acumulador;
}


const valorN = 10;
console.log("--- RESULTADOS DA SOMA ---");
console.log("Resultado (Recursão de Cauda):", somaTail(valorN, 0));
console.log("Resultado (Versão Iterativa):", somaIterativa(valorN));