'use client'

import { useState, useEffect } from 'react'
import axios from 'axios'
import MovieModal from './MovieModal'

interface Movie {
  imdbID: string
  Title: string
  Year: string
  Type: string
  Poster: string
}

interface MovieDetail {
  Title: string
  Year: string
  Rated: string
  Runtime: string
  Genre: string
  Director: string
  Actors: string
  Plot: string
  Poster: string
  imdbRating: string
  BoxOffice: string
  Awards: string
}

const API_KEY = 'eab786e8'

export default function SearchMovies() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<Movie[]>([])
  const [loading, setLoading] = useState(false)
  const [selectedMovie, setSelectedMovie] = useState<MovieDetail | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([])
      return
    }

    const timer = setTimeout(async () => {
      setLoading(true)
      setError('')
      try {
        const response = await axios.get(
          `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
        )
        if (response.data.Response === 'True') {
          setResults(response.data.Search)
        } else {
          setResults([])
          setError('No se encontraron resultados.')
        }
      } catch {
        setError('Error al buscar.')
      }
      setLoading(false)
    }, 500)

    return () => clearTimeout(timer)
  }, [query])

  const handleMovieClick = async (imdbID: string) => {
    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}`
      )
      setSelectedMovie(response.data)
    } catch {
      setError('Error al cargar detalles.')
    }
  }

  return (
    <div>
      {/* Buscador */}
      <div className="relative mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="🔍 Buscar película o serie..."
          className="w-full p-4 text-gray-700 text-lg border-2 border-indigo-300 rounded-xl focus:outline-none focus:border-indigo-500 shadow"
        />
        {loading && (
          <div className="absolute right-4 top-4">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-indigo-500"></div>
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-500 text-center mb-4">{error}</p>
      )}

      {/* Resultados */}
      {results.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-700 mb-4">
            🎯 Resultados para "{query}"
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {results.map((movie) => (
              <div
                key={movie.imdbID}
                onClick={() => handleMovieClick(movie.imdbID)}
                className="cursor-pointer bg-white rounded-xl shadow hover:shadow-xl transition-all hover:-translate-y-1 overflow-hidden border border-gray-100"
              >
                {movie.Poster !== 'N/A' ? (
                  <img src={movie.Poster} alt={movie.Title} className="w-full h-56 object-cover" />
                ) : (
                  <div className="w-full h-56 bg-gray-200 flex items-center justify-center text-4xl">🎬</div>
                )}
                <div className="p-3">
                  <p className="font-bold text-gray-800 text-sm truncate">{movie.Title}</p>
                  <p className="text-gray-500 text-xs">{movie.Year} • {movie.Type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal */}
      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      {/* Nota CSR */}
      <div className="mt-6 p-3 bg-blue-50 rounded-lg border-2 border-blue-200">
        <p className="text-xs text-blue-800">
          🔄 <strong>CSR:</strong> La búsqueda ocurre en el navegador en tiempo real, sin recargar la página. Usa useState y useEffect para manejar el estado y las peticiones.
        </p>
      </div>
    </div>
  )
}