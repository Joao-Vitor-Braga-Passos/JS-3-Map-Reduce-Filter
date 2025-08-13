/*
 O Map aceita até 3 parâmetros:

const novoArray = arrayOriginal.map((valorAtual, indice, arrayOriginal) => xxx )


	1) O Map vai passar por todos os itens do array, e o primeiro parâmetro é cada item, um por vez do array que estamos mapeando. Item OBRIGATÓRIO.
	2) O indíce é a posição atual que estamos mapeando. Item OPCIONAL.
	3) Uma cópia do array original. Item OPCIONAL.

*/

// Map Basico:

// const numbers = [1, 2, 3, 4, 5, 6, 7];
// const double = numbers.map( (item, index, arrayOriginal) => {
//     console.log(item + " -> item")
//     console.log(index + " -> idex")
//     console.log(arrayOriginal + " -> arrayOriginal")
//     const newItem = item * 10
//     return newItem
// })

// console.log(numbers)
// console.log(double)


// Map Avançado:

const numbers = [1, 2, 3, 4, 5, 6, 7];
const double = numbers.map( (item) => item * 2)


// const list  = [
//     { name: "João", vip: true},
//     { name: "Sara", vip: false},
//     { name: "Dan", vip: true},
//     { name: "Lucas", vip: false},
//     { name: "Gabriel", vip: true},
//     { name: "Pedro", vip: false},
//     { name: "Maria", vip: true},
//     { name: "Joaquina", vip: false},

// ]

// const newList = list.map(user => {
    
//     return {
//         name: user.name,
//         braceletColor: user.vip ? "deixa entrar" : "não deixa entrar"
//     }

//     return newUser
// })

// console.log(newList)



// Desafio:

const students = [
    { name: "João", grade: 8},
    { name: "Dan", grade: 3},
    { name: "Maria", grade: 6},
    { name: "Gabriel", grade: 9},
    { name: "Islam", grade: 2},
    { name: "Andréia", grade: 7.5},
    { name: "Lucas", grade: 7},
    { name: "Pedro", grade: 2},
]

const grading = students.map(user => {
    let passou

    if (user.grade >= 5) {
    passou = "passou"
    } else {
    passou = "não passou"
    }
    
    return {
        name: user.name,
        passou: passou
    }

})

console.log(grading)

// double ficou assim... [2, 4, 6, 8];
// numbers continua...   [1, 2, 3, 4];

