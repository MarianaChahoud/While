function contarCarneiros(){
    let limite = Number(document.getElementById("qtdCarneiros").value);
    let atual = 1;
    let textoF = "";

    while(atual <= limite ){
        textoF +=atual + "º carneiro pulou a cerca... 🐑\n";
        atual ++;
    }
    document.getElementById("res-carneiros").innerHTML = textoF;
}

function gerarTabuada(){
    let numero = Number(document.getElementById("numTabuada").value); 
    let inicio = 0 ; 
    let textoF = "";

    while(inicio <= 10){
        textoF+= numero + "x" + inicio + "=" + (numero * inicio) + "\n";
        inicio ++;
    }
    document.getElementById("res-tabuada").innerHTML = textoF;
}