const menu = 4;

switch (menu){
    case 1:
        console.log("Exercício 1 selecionando. Executando...\n");
        ex01();
        break;

    case 2:
        console.log("Exercício 2 selecionando. Executando...\n");
        ex02();
        break;

    case 3:
        console.log("Exercício 3 selecionando. Executando...\n");
        ex03();
        break;

    case 4:
        console.log("Exercício 4 selecionando. Executando...\n");
        ex04();
        break;

    case 5:
        console.log("Exercício 5 selecionando. Executando...\n");
        ex05();
        break;

    case 6:
        console.log("Exercício 6 selecionando. Executando...\n");
        ex06();
        break;

    case 7:
        console.log("Exercício 7 selecionando. Executando...\n");
        ex07();
        break;

    case 8:
        console.log("Exercício 8 selecionando. Executando...\n");
        ex08();
        break;

    case 9:
        console.log("Exercício 9 selecionando. Executando...\n");
        ex09();
        break;

    case 10:
        console.log("Exercício 10 selecionando. Executando...\n");
        ex10();
        break;
}

//exercícios

function ex01(){
    const nomes = ["Ana", "Luis", "Maria", "Isabela", "João"];

    for (const n of nomes) {
        console.log(n);
    }
}

//---------------------------------------------------

function ex02() {
    const numeros = [1, 2, 3, 4, 5];
    let soma = 0;

    for (const num of numeros) {
        soma += num;
    }
    console.log(soma);
}

//---------------------------------------------------

function ex03() {
    const pessoa = {
        nome: "Carlos",
        idade: 30,
        cidade: "Sorocaba"
    };
    for (const chave in pessoa) {
        console.log(`${chave}: ${pessoa[chave]}`);
    }
}

//---------------------------------------------------

function ex04() {
    const carro = {
        marca: "Toyota",
        modelo: "Corolla",
        ano: 2009,
        cor: "Prata"
    };
    let contador = 0;

    for (const chave in carro) {
        contador++;
    }
    console.log(`${contador} propriedades.`);
}

//---------------------------------------------------

function ex05(){
  const nomes = ["Isa", "Nic ", "Mel", "Valen"];
let resultado = "";

for (const nome of nomes) {
  if (resultado !== "") {
    resultado += ", ";
  }
  resultado += nome;
}

console.log(resultado);
}

//---------------------------------------------------

function ex06(){
     const valores = [10, "Teste", true, null, undefined, { nome: "Mel" }, [1, 2, 3]];

for (const valor of valores) {
  console.log(valor, "->", typeof valor);
}
}

//---------------------------------------------------

function ex07(){
const pessoas = {
  Isa: 20,
  Nic: 16,
  Carol: 12
};

for (let nome in pessoas) {
  pessoas[nome] += 1;
}

console.log(pessoas);
}

//---------------------------------------------------

function ex08(){
    const objeto = {
  nome: "Lina",
  idade: 17,
  cidade: "Sorocaba"
};

const resultado = [];

for (let chave in objeto) {
  resultado.push(`${chave}: ${objeto[chave]}`);
}

console.log(resultado);
}

//---------------------------------------------------

function ex09(){
    const valores = [1, 2, 2, 3, 4, 4, 5, 1];

const unicos = new Set();

for (const valor of valores) {
  unicos.add(valor);
}

console.log("Quantidade de valores únicos:", unicos.size);
}

//---------------------------------------------------

function ex10(){
    const frase = "O rato roeu a roupa do rei de roma";
    
    const contagem = {};

for (const letra of frase) {
  if (letra === " ") continue; 

  if (contagem[letra]) {
    contagem[letra]++;
  } else {
    contagem[letra] = 1;
  }
}

console.log(contagem);
}