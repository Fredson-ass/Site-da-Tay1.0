const prevbutton = document.getElementById("Antes")
const nextbutton = document.getElementById("Depois")
const list = document.querySelectorAll(".Mensagem")
const pontos = document.querySelectorAll(".Ponto")
const numberindicadores = document.querySelector(".number")

let active = 0
const total = list.length
let Timer;

function update(direction){

    // remover classes de TODOS
    list.forEach(item => item.classList.remove("Aberta"))
    pontos.forEach(ponto => ponto.classList.remove("ativo"))

    // atualizar índice
    active += direction

    // loop (volta ao início/fim)
    if(active < 0){
        active = total - 1
    }
    if(active >= total){
        active = 0
    }

    // ativar atual
    list[active].classList.add("Aberta")
    pontos[active].classList.add("ativo")

    // atualizar número (se existir)
    if(numberindicadores){
        numberindicadores.innerText = active + 1
    }
}
clearInterval(Timer)
Timer = setInterval(() =>{
    update(1)
}, 10000);

// eventos dos botões
prevbutton.addEventListener("click", () => update(-1))
nextbutton.addEventListener("click", () => update(1))