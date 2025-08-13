/*
    Reduce
    - Cria um novo array, a partir do array percorrido (array original) 
    - Cria um novo array APENAS com os elementos filtrados
        - item do array
        - index
        - array completo   

        return true  -> Item atual passa pro novo array
        return false -> Item atual NÃO passa pro novo array

    */

const list = [20, 3, 234, 12, 17, 541, 6, 87, 275, 1000]

const newList1 = list.filter( number => {
    if (number > 100) {return true} 
    else {return false}
})


const newList2 = list.filter( number => {
    if (number < 100 && number & 2) {return true} 
    else {return false}
})


console.log("É maior que 100 = " + newList1) // se é maior que 100 é true
console.log("É menor que 100 e par = " + newList2) // se é menor que 100 e par é true