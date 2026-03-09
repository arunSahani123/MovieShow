import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { fetchMovieDetails, getPosterUrl } from '../utlis/tmdb'

const MovieDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      setError(null)

      try {
        const data = await fetchMovieDetails(id)
        setMovie(data)
      } catch (e) {
        console.error(e)
        setError('Could not load movie details.')
      } finally {
        setLoading(false)
      }
    }

    if (id) load()
  }, [id])

  if (loading) {
    return <p className="p-8 text-zinc-300">Loading…</p>
  }

  if (error) {
    return <p className="p-8 text-rose-400">{error}</p>
  }

  if (!movie) {
    return <p className="p-8 text-zinc-300">Movie not found.</p>
  }

  const posterUrl = getPosterUrl(movie.poster_path, 'w500')
  const backgroundImage = movie.backdrop_path
    ? `linear-gradient(180deg, rgba(15, 15, 20, 0.85), rgba(15, 15, 20, 0.95)), url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`
    : '#0f0f14'

  return (
    <div
      className="h-full overflow-y-auto"
      style={{ backgroundImage, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 lg:flex-row lg:items-start">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-md bg-black/40 px-4 py-2 text-sm font-semibold text-white hover:bg-black/60"
          >
            ⬅ Back
          </button>

          <div className="flex-1">
            <div className="flex flex-col gap-6 lg:flex-row">
              <div className="w-full max-w-sm">
                {posterUrl ? (
                  <img
                    src={posterUrl}
                    alt={movie.title}
                    className="w-full rounded-xl shadow-2xl shadow-black/40"
                  />
                ) : (
                  <div className="flex h-80 items-center justify-center rounded-xl bg-zinc-900 text-zinc-400">
                    No poster available
                  </div>
                )}
              </div>

              <div className="flex-1">
                <h1 className="text-3xl font-bold text-white">
                  {movie.title}
                  <span className="ml-2 text-base font-medium text-zinc-300">
                    ({movie.release_date?.slice(0, 4)})
                  </span>
                </h1>

                <p className="mt-2 text-sm text-zinc-300">
                  {movie.tagline && <em className="text-zinc-400">{movie.tagline}</em>}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-zinc-200">
                    {movie.genres?.map((g) => g.name).join(' • ')}
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-zinc-200">
                    {movie.runtime} min
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-zinc-200">
                    ⭐ {movie.vote_average?.toFixed(1)}
                  </span>
                </div>

                <div className="mt-6 space-y-4 text-zinc-200">
                  <h2 className="text-xl font-semibold text-white">Overview</h2>
                  <p>{movie.overview}</p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  {movie.homepage && (
                    <a
                      href={movie.homepage}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-md bg-[#6556CD] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4d3bb3]"
                    >
                      Visit Official
                    </a>
                  )}
                  {movie.videos?.results?.length > 0 && (
                    <a
                      href={`https://www.youtube.com/watch?v=${movie.videos.results[0].key}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-md border border-zinc-600 px-4 py-2 text-sm font-semibold text-zinc-200 hover:bg-zinc-700"
                    >
                      Watch Trailer
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MovieDetail
