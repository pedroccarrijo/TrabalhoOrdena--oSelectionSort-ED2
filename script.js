
const alunos = [] // array com todos os alunos

function cadastrarAlunos(){
    const novoAluno = {
        nome: document.getElementById("nome").value, // busca o nome
        ra: parseInt(document.getElementById("ra").value), // busca o RA
        idade: calcularIdade(new Date(document.getElementById("nascimento").value)), // chama a função calcularIdade já passando o valor de busca em formato de date (deste modo não é necessario criar outras variaveis)
        sexo: document.getElementById("sexo").value, // busca o sexo
        media: parseFloat(document.getElementById("media").value), // busca a média
        resultado: parseFloat(document.getElementById("media").value) >= 6 ? "aprovado" : "reprovado" // analisa a média e apresenta o resultado
    }

    const existeRa = alunos.some(a => a.ra === novoAluno.ra) // verifica se já existe alguma RA com o mesmo valor 
    if(existeRa){
        alert("Número de RA já cadastrado") // se já existir emite o alerta
        document.getElementById("ra").value = ""; // reinicia o campo ra
        return // retorna vazio e não finaliza o cadastro
    }
    
    alunos.push(novoAluno); // adiciona o novo aluno

    document.getElementById("formulario-cadastro").reset(); // reseta todos os campos
} 


// - Tranformar data de nascimento em idade - //

function calcularIdade(dataNascimento) {
    let dataHoje = new Date() // data de atual


    let idade = dataHoje.getFullYear() - dataNascimento.getFullYear() // compara o ano 
    let mes = dataHoje.getMonth() - dataNascimento.getMonth() // compara o mes

    if (mes < 0 || (mes === 0 && dataHoje.getDate() < dataNascimento.getDate())) { // se o mes ainda não passou subitrai 1 ano
        idade--
    }

    return idade // retorna a idade
}




// - Abrir a modal para apresentação dos relatórios - //
function abrirModal(id) { //abri
    document.getElementById(id).style.display = 'flex'; 
}  
function fecharModal(id) { // fecha
    document.getElementById(id).style.display = 'none';
    
}

// - Selection Sort - // - ordenação dos itens 
function selectionSort(vetor, fnComp) {

    pass = 0, comps = 0, trocas = 0

    // Loop posSel vai até a PENÚLTIMA posição do vetor
    for(let posSel = 0; posSel < vetor.length - 1; posSel++) {
        pass++

        let posMenor = posSel + 1

        // Loop para procurar o menor valor no restante do vetor
        for(let i = posMenor + 1; i < vetor.length; i++) {
            // if(vetor[posMenor] > vetor[i]) posMenor = i
            if(fnComp(vetor[posMenor], vetor[i])) posMenor = i
            comps++
        }

        // Se o valor em posMenor for menor que o valor em posSel,
        // efetua a troca
        comps++
        // if(vetor[posSel] > vetor[posMenor]) {
        if(fnComp(vetor[posSel], vetor[posMenor])) {
            [ vetor[posSel], vetor[posMenor] ] = [ vetor[posMenor], vetor[posSel] ]
            trocas++
        }

    }

}

// - Fornece o relatório da ordenação por nome - //
function relatorioNome(){

    selectionSort(alunos, (a, b) => a.nome > b.nome) // passa os parametros de comparação

    let texto = alunos.map(a => 
        `Nome: ${a.nome}, RA: ${a.ra}, Idade: ${a.idade}, Sexo: ${a.sexo}, Média: ${a.media}, Resultado: ${a.resultado}`
        ).join("\n ----------------\n"); // variavel q diz o que será escrito no html

    document.getElementById("lista-alunos-nome").textContent = texto; // add texto

}

// - Fornece o relatório por ordenação decrescente de RA - //
function relatorioRA(){

    selectionSort(alunos, (a, b) =>  a.ra < b.ra) // passa os parametros de comparação

    let texto = alunos.map(a => 
        `Nome: ${a.nome}, RA: ${a.ra}, Idade: ${a.idade}, Sexo: ${a.sexo}, Média: ${a.media}, Resultado: ${a.resultado}`
        ).join("\n ----------------\n"); // variavel q diz o que será escrito no html

    document.getElementById("lista-alunos-ra").textContent = texto; // add texto
}

// - Fornece o relatório por ordenação de resultado (aprovado e reprovado) - //
function relatorioResultado(){
    let aprovados = alunos.filter(a => a.resultado === "aprovado") // filtra os aprovados 

    selectionSort(aprovados, (a, b) => a.nome > b.nome) // passa os parametros de comparação

    let texto = aprovados.map(a => 
        `Nome: ${a.nome}, RA: ${a.ra}, Idade: ${a.idade}, Sexo: ${a.sexo}, Média: ${a.media}, Resultado: ${a.resultado}`
        ).join("\n ----------------\n"); // variavel q diz o que será escrito no html

    document.getElementById("lista-alunos-resultado").textContent = texto; // add texto

}