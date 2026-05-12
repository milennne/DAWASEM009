'use client'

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

interface Props {
  movie: MovieDetail
  onClose: () => void
}

export default function MovieModal({ movie, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="relative">
          {movie.Poster !== 'N/A' && (
            <img src={movie.Poster} alt={movie.Title} className="w-full h-64 object-cover rounded-t-2xl" />
          )}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 bg-red-500 text-white rounded-full w-9 h-9 text-lg font-bold hover:bg-red-600"
          >
            ✕
          </button>
        </div>

        <div className="p-6">
          <h2 className="text-3xl font-bold text-gray-800 mb-1">{movie.Title}</h2>
          <p className="text-gray-500 mb-4">{movie.Year} • {movie.Rated} • {movie.Runtime}</p>

          <div className="flex flex-wrap gap-2 mb-4">
            {movie.Genre.split(', ').map(g => (
              <span key={g} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold">
                {g}
              </span>
            ))}
          </div>

          <p className="text-gray-700 mb-4">{movie.Plot}</p>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-gray-500">Director</p>
              <p className="font-semibold text-gray-800">{movie.Director}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-gray-500">Actores</p>
              <p className="font-semibold text-gray-800">{movie.Actors}</p>
            </div>
            <div className="bg-yellow-50 rounded-lg p-3">
              <p className="text-gray-500">IMDb Rating</p>
              <p className="font-bold text-yellow-600 text-lg">⭐ {movie.imdbRating}</p>
            </div>
            <div className="bg-green-50 rounded-lg p-3">
              <p className="text-gray-500">Taquilla</p>
              <p className="font-semibold text-green-700">{movie.BoxOffice}</p>
            </div>
          </div>

          {movie.Awards !== 'N/A' && (
            <div className="mt-3 p-3 bg-amber-50 rounded-lg border border-amber-200">
              <p className="text-amber-800 text-sm">🏆 {movie.Awards}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}