//pegando a data do sistema
let data = new Date();
console.log(data);

//pegando o dia da semana
console.log(data.getDay());

//pegando o dia do mês
console.log(data.getDate());

//pegando o mês
console.log(data.getMonth());

//pegando o ano
console.log(data.getFullYear());

//pegando a hora
console.log(data.getHours());

//pegando os minutos
console.log(data.getMinutes());

//pegando os segundos
console.log(data.getSeconds());

// exibindo a data no console

const meses = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro"
];

const diasDaSemana = [
  "Domingo",
  "Segunda-feira",
  "Terça-feira",
  "Quarta-feira",
  "Quinta-feira",
  "Sexta-feira",
  "Sábado"
];

//arrumando a exibição do dia do mês
let diaMes = data.getDate();
if(diaMes<10){
    diaMes = '0'+diaMes
}

console.log(`São Paulo, ${diasDaSemana[data.getDay()]}, ${diaMes} de ${meses[data.getMonth()]} de ${data.getFullYear()}`);





const pratos = [
  "Macarronada",
  "Arroz, feijão e frango grelhado",
  "Carne moída com batata",
  "Feijoada",
  "Peixe assado com legumes",
  "Pizza",
  "Churrasco"
];

let pratoAleatorio = parseInt(Math.random()*pratos.length)
console.log(`Olá, prato do dia é ${pratos[pratoAleatorio]}`);














