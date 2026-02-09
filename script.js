// =======================================================
// script.js - Robô de Sugestão de Filmes por Humor
// =======================================================

// 1. Configurações e API Key
// A chave é mantida aqui para fins de demonstração do portfólio.
const API_KEY = "c669f72917c8a0f4afc23c38671b05d2";
const BASE_URL = "https://api.themoviedb.org/3"; // URL base corrigida
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

// 2. Mapeamento de Humor para IDs de Gêneros da TMDB
// IDs obtidos da documentação da TMDB.
const HUMOR_GENRE_MAP = {
  feliz: [35, 10749], // Comédia, Romance
  triste: [18, 14], // Drama, Fantasia
  bravo: [28, 53], // Ação, Thriller/Suspense
  animado: [12, 878], // Aventura, Ficção Científica
  romantico: [10749], // Romance
  aventura: [12], // Aventura
  terror: [27], // Terror
  familia: [10751], // Família
  comedia: [35], // Comédia
  romance: [10749], // Romance
  drama: [18], // Drama
  suspense: [53], // Thriller/Suspense
  crime: [80], // Crime
  ficcao_cientifica: [878], // Ficção Científica
  fantasia: [14], // Fantasia
};

// 3. Seleção de Elementos do DOM
const botoesHumor = document.querySelectorAll(".btn-humor");
const resultadoDiv = document.getElementById("resultado-filme");

// 4. Adicionar Event Listener (Ouvinte de Eventos)
botoesHumor.forEach((botao) => {
  // 🚨 CORREÇÃO: Sintaxe da função anônima e uso correto de 'dataset'
  botao.addEventListener("click", function () {
    const humorSelecionado = this.dataset.humor; // Usa a propriedade dataset
    sugerirFilme(humorSelecionado);
  });
});

// 5. Função Principal: Sugerir Filme usando FETCH (Assíncrona)
async function sugerirFilme(humor) {
  resultadoDiv.innerHTML = "<p>Buscando sugestão... ⏳</p>"; // Mensagem de carregamento

  const generoIds = HUMOR_GENRE_MAP[humor];

  if (!generoIds || generoIds.length === 0) {
    resultadoDiv.innerHTML = `<p>Desculpe, não há gêneros mapeados para o humor "${humor}".</p>`;
    return; // Sai da função se não houver gêneros
  }

  // 🚨 CORREÇÃO: Lógica de seleção aleatória do gênero
  const generoId = generoIds[Math.floor(Math.random() * generoIds.length)];

  // Endpoint: Usando discover/movie para buscar filmes por gênero, ordenados por popularidade.
  // Usamos 'language=pt-BR' para tentar trazer os dados traduzidos.
  const url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${generoId}&language=pt-BR&sort_by=popularity.desc`;

  try {
    // Faz a requisição à API
    const response = await fetch(url);

    // Converte a resposta para JSON
    const data = await response.json();

    if (data.results && data.results.length > 0) {
      // Escolhe um filme aleatório da lista de resultados
      const indiceAleatorio = Math.floor(Math.random() * data.results.length);
      const filmeSugerido = data.results[indiceAleatorio];

      // Pega o caminho do poster
      // 🚨 CORREÇÃO: Uso correto de 'poster_path' (snake_case)
      const posterUrl = filmeSugerido.poster_path
        ? `${IMAGE_BASE_URL}${filmeSugerido.poster_path}`
        : "https://via.placeholder.com/150x225?text=Sem+Poster"; // Placeholder melhorado

      // Cria o HTML que será inserido na página
      // 🚨 CORREÇÃO: Sintaxe correta do HTML e variáveis JS
      const htmlResultado = `
                <div class="card-filme">
                    <img src="${posterUrl}" alt="Poster do filme ${
        filmeSugerido.title
      }" />
                    <div class="info-filme">
                        <h3>⭐ ${filmeSugerido.title}</h3>
                        <p><strong>Lançamento:</strong> ${
                          filmeSugerido.release_date
                        }</p>
                        <p><strong>Nota Média:</strong> ${filmeSugerido.vote_average.toFixed(
                          1
                        )}/10</p>
                        <p><strong>Sinopse:</strong> ${
                          filmeSugerido.overview ||
                          "Sinopse não disponível em Português."
                        }</p>
                    </div>
                </div>
            `;

      // 🚨 CORREÇÃO: Propriedade innerHTML
      resultadoDiv.innerHTML = htmlResultado;
    } else {
      resultadoDiv.innerHTML = `<p>Ops! Não encontramos filmes para o humor "${humor}" neste momento.</p>`;
    }
  } catch (error) {
    console.error("Erro ao buscar a API:", error);
    resultadoDiv.innerHTML = `<p>Ocorreu um erro ao conectar com o serviço de filmes. Verifique sua conexão.</p>`;
  }
}
