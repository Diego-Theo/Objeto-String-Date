let texto = "JavaScript é uma linguagem de programação"
console.log(texto);

//tamanho do texto
console.log(texto.length)

//string é um array de caracter
console.log(texto[3]);

//letras maiúsculas
console.log(texto.toUpperCase());

//letras minúsculas
console.log(texto.toLowerCase());

//charAT - retorna o conteúdo que esta no índice
console.log(texto.charAt(3))

//indexOf - ele retorna o índice da primeira ocorrência encontrada
console.log(texto.indexOf('p'));

//lastIndexOf - faz o mesmo index só que inicia do fim
console.log(texto.lastIndexOf('a'));

//concatenando (juntando) strings
let string1 = 'abc'
let string2 = 'html'
console.log(string1.concat(string2));

//replace - substitui a primeira ocorrência encontrada
console.log(texto.replace('ã', '@'));

//replaceALL - substitui todas as ocorrências
console.log(texto.replaceAll('a', '@'));

//substring - pega uma parte da string
console.log(texto.substring(3, 10));

//pegando uma parte da string e passando para outra variável
let parteString = texto.slice(2,20)
console.log(parteString);

//pesquisa se algo existe na string retorna true se encontrar
console.log(texto.includes('linguagem'));
