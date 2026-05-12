import axios from 'axios'
import SearchMovies from './SearchMovies'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

const API_KEY = 'eab786e8'

async function getPopularMovies(): Promise<Movie[]> {
  const searches = ['avengers', 'batman', 'spider-man']
  const results = await Promise.all(
    searches.map(term =>
      axios.get(`https://www.omdbapi.com/?apikey=${API_KEY}&s=${term}`)
        .then(res => res.data.Search?.slice(0, 2) || [])
    )
  )
  return results.flat()
}

export default async function MoviesPage() {
  const popularMovies = await getPopularMovies()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Header */}
      <div className="text-center py-12 px-4">
        <h1 className="text-6xl font-bold text-white mb-3 drop-shadow-lg">
          🎬 CineGalería
        </h1>
        <p className="text-indigo-200 text-lg">Tu galería de películas y series</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-16">

        {/* Sección Búsqueda CSR */}
        <div className="bg-white/10 backdrop-blur rounded-2xl p-6 mb-10 border border-white/20">
          <h2 className="text-2xl font-bold text-white mb-4">
            🔍 Buscar Películas y Series
          </h2>
          <SearchMovies />
        </div>

        {/* Sección Populares SSR */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-3xl font-bold text-white">🌟 Populares</h2>
            <span className="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full">
              SSR
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {popularMovies.map((movie) => (
              <div
                key={movie.imdbID}
                className="bg-white/10 backdrop-blur rounded-xl overflow-hidden border border-white/20 hover:border-white/50 transition-all hover:-translate-y-1"
              >
                {movie.Poster !== 'N/A' ? (
                  <img
                    src={movie.Poster}
                    alt={movie.Title}
                    className="w-full h-52 object-cover"
                  />
                ) : (
                  <div className="w-full h-52 bg-gray-700 flex items-center justify-center text-4xl">
                    🎬
                  </div>
                )}
                <div className="p-3">
                  <p className="font-bold text-white text-sm truncate">{movie.Title}</p>
                  <p className="text-indigo-300 text-xs">{movie.Year}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 p-3 bg-green-500/20 rounded-lg border border-green-400/30">
            <p className="text-xs text-green-300">
              ✅ <strong>SSR:</strong> Las películas populares se obtienen en el servidor antes de enviar la página. Mejora el SEO y la velocidad de carga inicial.
            </p>
          </div>
        </div>

      </div>
    </div>
  )
}