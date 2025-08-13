

// pushEX: coloca um item no array

// const myArray = [1, 2, 3]

// myArray.push(4)

// console.log(myArray)

// lengthEX: mostra quantos item tem no array

// const myArray = [1, 2, 3, 4]

// console.log(myArray.length)

// sortEX: organiza o array

// const myArray = ["Limão", "Abóbora", "Caqui"]

// myArray.sort()

// console.log(myArray)

// deleteEX:

// const myArray = [1, 2, 3, 4]

// delete myArray[0]

// console.log(myArray)

// everyEX: retorna true se todos os valores são verdadeiros

// const users = [
// 	{name: 'Nico', credit: 600},
// 	{name: 'Maria', credit: 900},
// 	{name: 'Joana', credit: 300},
// 	{name: 'Vanessa', credit: 200},
// ];

// console.log(users.every((user) => user.credit >= 200))

//someEX: retorna true se um dos valores for verdadeiro

// const users = [
// 	{name: 'Nico', credit: 600},
// 	{name: 'Maria', credit: 900},
// 	{name: 'Joana', credit: 300},
// 	{name: 'Vanessa', credit: 200},
// ];

// console.log(users.some((user) => user.credit >= 300))

// fillEx: 

/*
	fill(1, 2, 3) 
	1) O que vai ser colocado no array
	2) A posição inicial 
	3) Posição final
*/

// const myArray = [1, 30, 39, 29, 10, 13];


// Preenche com 0 da posição 2 do array até a posição 4
// console.log(myArray.fill(0, 2, 5));
// [1, 2, 0, 0]


//findEX: encontra a variavel

// const users = [
// 	{name: 'Nico', credit: 600},
// 	{name: 'Maria', credit: 900},
// 	{name: 'Joana', credit: 300},
// 	{name: 'Vanessa', credit: 200},
// ];


// const findAUser = users.find(user => user.name === "Maria")

// //findIndexEX: encontra a posição no array da variavel

// // const findAUser2 = users.findIndex(user => user.name === 'Maria');


// console.log(findAUser)

// concatEX: junta dois array's diferentes

// const array1 = ['abacate', 'bola', 'canhão'];
// const array2 = ['d', 'e', 'f'];
// const array3 = array1.concat(array2);

// console.log(array3);

// includesEX: procura se o array tem um item, se sim,então é igual a "true"

// const pets = ['cat', 'dog', 'bat'];

// console.log(pets.includes('cat'));
// // true

// console.log(pets.includes('at'));
// // false


// JoinEX: diz como é o jeito que é separado cada item do array, ou se é seperado em 1° lugar

// const elements = ['Fire', 'Air', 'Water'];

// console.log(elements.join());
// // "Fire,Air,Water"

// console.log(elements.join(''));
// // "FireAirWater"

// console.log(elements.join(' '));
// // "Fire Air Water"

// console.log(elements.join('-'));
// // "Fire-Air-Water"


// sliceEX: diz qual partes do array vão 6

/* 1) Posição do array da qual vamos começar a pegar as informações 
		  para criar o novo array
	 2) Posição final do array que vamos pegar os dados
*/

// const users = ["João", "Maria", "Pedro", "Michele", "Fernando"];

// console.log(users.slice(2));
// // ["Pedro", "Michele", "Fernando"];

// console.log(users.slice(2, 4));
// // [ "Pedro", "Michele" ];

// console.log(users.slice(1, 6));
// // ["Maria", "Pedro", "Michele", "Fernando"];

// console.log(users.slice());
// // ["João", "Maria", "Pedro", "Michele", "Fernando"];

//SpliceEX: adiciona ou remove elementos no array, em uma posição específica

/* 1) Posição do array da qual vamos começar a tirar as informações 
	 2) Quantos elementos eu quero retirar a partir da posição inicial 
	 3) Item que você quer adicionar
*/

// const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai'];

// months.splice(1, 1, 'Feb');
// // [ 'Jan', 'Feb', 'Mar', 'Abr', 'Mai' ];


// // months.splice(1, 4, 'May');
// // // [ 'Jan', 'May' ]

// console.log(months)


// PopEX: remover o ultimo elemento do array

// const array1 = [1, 2, 3];

// const lastElement = array1.pop();

// console.log("Elementos não retirados = " + array1);
// // [1, 2]

// console.log("O ultimo elemento = " + lastElement);
// // 3


// shiftEX: remove o primeiro elemeton do array

// const array1 = [1, 2, 3];

// const firstElement = array1.shift();

// console.log("Os outros elementos = "+ array1);
// // [2, 3]

// console.log("O primeiro elemento = " + firstElement);
// // 1

