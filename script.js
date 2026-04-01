const API_URL = "https://api.themoviedb.org/3/movie/now_playing";
const API_KEY = "0bc40e5b45e916f1b4ebed88a4475f19";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const movieGrid = document.getElementById("movie-grid");
const statusText = document.getElementById("status");

function formatReleaseDate(dateString) {
  if (!dateString) return "개봉일 정보 없음";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "개봉일 정보 없음";
  return date.toLocaleDateString("ko-KR");
}

async function fetchNowPlayingMovies() {
  try {
    const response = await fetch(
      `${API_URL}?api_key=${API_KEY}&language=ko-KR&page=1`
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();
    renderMovies(data.results || []);
  } catch (error) {
    statusText.textContent = "영화 정보를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.";
    console.error("API 요청 실패:", error);
  }
}

function renderMovies(movies) {
  if (!movies.length) {
    statusText.textContent = "현재 표시할 영화가 없습니다.";
    return;
  }

  statusText.style.display = "none";
  movieGrid.innerHTML = movies
    .map((movie) => {
      const title = movie.title || movie.original_title || "제목 없음";
      const releaseDate = formatReleaseDate(movie.release_date);
      const posterPath = movie.poster_path
        ? `${IMAGE_BASE_URL}${movie.poster_path}`
        : "https://via.placeholder.com/500x750?text=No+Image";

      return `
        <article class="movie-card">
          <img class="movie-poster" src="${posterPath}" alt="${title} 포스터" />
          <div class="movie-info">
            <h3 class="movie-title">${title}</h3>
            <p class="movie-release-date">${releaseDate}</p>
          </div>
        </article>
      `;
    })
    .join("");
}

fetchNowPlayingMovies();
