function multiplicacaoTail(x, y, acumulador = 0) {
    
    if (y === 0) {
        return acumulador;
    }
    
    return multiplicacaoTail(x, y - 1, acumulador + x);
}


function multiplicacaoIterativa(x, y) {
    let acumulador = 0; 
    for (let i = 0; i < y; i++) {
        acumulador = acumulador + x; 
    }
    return acumulador;
}


const valX = 6;
const valY = 4;
console.log("--- RESULTADOS DA MULTIPLICAÇÃO ---");
console.log(`Resultado (${valX}x${valY}) Tail:`, multiplicacaoTail(valX, valY, 0));
console.log(`Resultado (${valX}x${valY}) Iterativo:`, multiplicacaoIterativa(valX, valY));