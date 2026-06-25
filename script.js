const display = document.getElementById("display");

function adicionar(valor){
    display.value += valor;
}

function limpar(){
    display.value = "";
}

function calcular(){
    try{
        const resultado = eval(display.value);
        display.value = resultado;
    }catch(error){
        display.value = "Erro";
    }
}

document.addEventListener("keydown", (e)=>{

    if(!isNaN(e.key) || "+-*/().".includes(e.key)){
        display.value += e.key;
    }

    if(e.key === "Enter"){
        calcular();
    }

    if(e.key === "Backspace"){
        display.value = display.value.slice(0,-1);
    }

    if(e.key === "Escape"){
        limpar();
    }
});