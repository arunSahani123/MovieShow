import { getPosterUrl } from '../utlis/tmdb'

const MovieCard = ({ movie, onPlayTrailer, onSelect }) => {
  const posterUrl = getPosterUrl(movie.poster_path || movie.profile_path)

  return (
    <div
      onClick={() => onSelect(movie.id)}
      className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white/5 p-4 text-white transition hover:-translate-y-1 hover:bg-white/10"
    >
      <div className="relative overflow-hidden rounded-xl">
        {posterUrl ? (
          <img
            src={posterUrl}
            alt={movie.title || movie.name}
            className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-52 items-center justify-center bg-zinc-900 text-zinc-400">
            No image
          </div>
        )}

        {movie.vote_average != null && (
          <span className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-semibold text-white backdrop-blur">
            {movie.vote_average.toFixed(1)} ⭐
          </span>
        )}
      </div>

      <div className="mt-4">
        <h3 className="text-lg font-semibold truncate" title={movie.title || movie.name}>
          {movie.title || movie.name}
        </h3>
        <p className="text-sm text-zinc-300 line-clamp-2 mt-1">
          {movie.overview || movie.known_for_department || ''}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation()
              onSelect(movie.id)
            }}
            className="rounded-full bg-[#6556CD] px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-[#6556CD]/30 transition hover:bg-[#4d3bb3]"
          >
            Details
          </button>
          {onPlayTrailer && (
            <button
              onClick={(e) => {
                e.stopPropagation()
                onPlayTrailer(movie.id)
              }}
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-200 transition hover:bg-white/10"
            >
              ▶ Trailer
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default MovieCard
