🎬 HumorFlix 🤖: Diga-me seu Humor, e direi seu Filme!
O HumorFlix é um projeto simples, mas divertido, que sugere um filme aleatório com base no humor que você selecionar. Ele utiliza a API pública do The Movie Database (TMDB) para buscar sugestões de filmes com base em IDs de Gênero mapeados para diferentes estados emocionais.

O visual imita um serviço de streaming em "Dark Mode", com destaque para o vermelho vibrante (típico de grandes plataformas) e botões de estilo pill que reagem ao passar do mouse.

✨ Tecnologias Utilizadas
Este projeto é uma aplicação web frontend pura, sem necessidade de backend ou servidor:

HTML5: Estrutura semântica da página.

CSS3: Estilização com design moderno e responsivo (mobile-first).

Dark Mode: Esquema de cores escuro (#141414, #1f1f1f) para simular a experiência de cinema/streaming.

Layout Flexbox: Para a organização dos botões e do card de sugestão.

Media Queries: Para garantir a responsividade em telas menores que 650px.

JavaScript (ES6+): Lógica de consumo da API, manipulação do DOM e a função principal de sugestão.

⚙️ Como Funciona a Lógica (JavaScript)
Mapeamento de Humor: O objeto HUMOR_GENRE_MAP no script.js associa cada humor (ex: feliz, terror) a um ou mais IDs de gênero da TMDB.

JavaScript
const HUMOR_GENRE_MAP = {
feliz: [35, 10749], // Comédia, Romance
// ... outros humores
};
Ouvinte de Eventos: Ao clicar em um botão (.btn-humor), o atributo data-humor é capturado.

Chamada à API (sugerirFilme):

Um ID de gênero é escolhido aleatoriamente se houver mais de um gênero mapeado para o humor selecionado (ex: feliz pode sugerir Comédia ou Romance).

A função faz uma requisição FETCH para o endpoint /discover/movie da TMDB.

A busca é configurada para trazer resultados em Português do Brasil (language=pt-BR) e ordenados por Popularidade Decrescente (sort_by=popularity.desc).

Exibição do Resultado:

Um filme é escolhido aleatoriamente entre os resultados mais populares da busca.

Um Card de Filme (.card-filme) é montado dinamicamente com o título, sinopse, data de lançamento e nota média, e inserido na seção #resultado-filme.

O URL do poster é construído usando o IMAGE_BASE_URL do TMDB.

🎬 HumorFlix 🤖: Diga-me seu Humor, e direi seu Filme!
O HumorFlix é um projeto simples, mas divertido, que sugere um filme aleatório com base no humor que você selecionar. Ele utiliza a API pública do The Movie Database (TMDB) para buscar sugestões de filmes com base em IDs de Gênero mapeados para diferentes estados emocionais.

O visual imita um serviço de streaming em "Dark Mode", com destaque para o vermelho vibrante (típico de grandes plataformas) e botões de estilo pill que reagem ao passar do mouse.

✨ Tecnologias Utilizadas
Este projeto é uma aplicação web frontend pura, sem necessidade de backend ou servidor:

HTML5: Estrutura semântica da página.

CSS3: Estilização com design moderno e responsivo (mobile-first).

Dark Mode: Esquema de cores escuro (#141414, #1f1f1f) para simular a experiência de cinema/streaming.

Layout Flexbox: Para a organização dos botões e do card de sugestão.

Media Queries: Para garantir a responsividade em telas menores que 650px.

JavaScript (ES6+): Lógica de consumo da API, manipulação do DOM e a função principal de sugestão.

⚙️ Como Funciona a Lógica (JavaScript)
Mapeamento de Humor: O objeto HUMOR_GENRE_MAP no script.js associa cada humor (ex: feliz, terror) a um ou mais IDs de gênero da TMDB.

JavaScript
const HUMOR_GENRE_MAP = {
feliz: [35, 10749], // Comédia, Romance
// ... outros humores
};
Ouvinte de Eventos: Ao clicar em um botão (.btn-humor), o atributo data-humor é capturado.

Chamada à API (sugerirFilme):

Um ID de gênero é escolhido aleatoriamente se houver mais de um gênero mapeado para o humor selecionado (ex: feliz pode sugerir Comédia ou Romance).

A função faz uma requisição FETCH para o endpoint /discover/movie da TMDB.

A busca é configurada para trazer resultados em Português do Brasil (language=pt-BR) e ordenados por Popularidade Decrescente (sort_by=popularity.desc).

Exibição do Resultado:

Um filme é escolhido aleatoriamente entre os resultados mais populares da busca.

Um Card de Filme (.card-filme) é montado dinamicamente com o título, sinopse, data de lançamento e nota média, e inserido na seção #resultado-filme.

O URL do poster é construído usando o IMAGE_BASE_URL do TMDB.

🎨 Destaques de Estilização (CSS)
O style.css é organizado em seções para facilitar a manutenção.

Paleta de Cores:

Fundo Principal: #141414 (muito escuro)

Fundo do Conteúdo (main): #1f1f1f

Cor de Destaque Principal (Netflix-style): #e50914 (Vermelho Vibrante)

Cor de Destaque Secundário (Título do Filme): #ffc107 (Amarelo/Dourado)

Botões de Humor: Estilo pill com borda e cor de texto em destaque (#e50914) que se invertem no hover para criar um efeito de call to action.

Card de Sugestão (.card-filme):

Layout Flexbox Horizontal (Poster 35% + Info 65%).

Efeito sutil de elevação no hover (transform: translateY(-5px)).

Responsividade: O layout do card se torna vertical em telas menores que 650px para melhor visualização em dispositivos móveis.
