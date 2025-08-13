/*
    Reduce
    - Retorna um valor ( pode ser um novo arrat, um objeto, string, number, etc.) 
    - Aceita 4 paràmetros
        - acumulador
        - valor atual
        - index
        - array completo   

    */

const list = [1, 2, 3, 4, 5, 6, 7]

const sum = list.reduce( (acumulador, valorAtual) =>{
    return acumulador + valorAtual

}, 0)
