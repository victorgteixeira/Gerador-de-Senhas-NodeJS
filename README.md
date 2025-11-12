Modo de usar
Instale as dependências:

npm install


Inicie o servidor:
node index.js

Por padrão, ele roda na porta 3000.
Acesse no navegador ou via API:
http://localhost:3000/gerarsenha

Parâmetros disponíveis
Você pode personalizar a senha enviando parâmetros pela URL:

Parâmetro	Tipo	Padrão	Descrição
tamanho	número	12	Define o tamanho da senha
maiusculas	boolean	true	Inclui letras maiúsculas
numeros	boolean	true	Inclui números
simbolos	boolean	true	Inclui símbolos especiais
Exemplo de requisição:
http://localhost:3000/gerarsenha?tamanho=16&simbolos=false

Resposta:
{
  "senha": "rE9aT0fLJp82kqzH"
}
