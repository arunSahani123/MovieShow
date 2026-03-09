import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import MovieGrid from '../components/MovieGrid'
import { fetchMovies, fetchMovieTrailerUrl } from '../utlis/tmdb'

const categories = [
  { value: 'trending', label: 'Trending' },
  { value: 'popular', label: 'Popular' },
  { value: 'tv', label: 'TV Shows' },
  { value: 'people', label: 'People' },
]

const Topnav = () => {
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const [query, setQuery] = useState(searchParams.get('query') || '')
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const category = searchParams.get('category') || 'popular'

  const heading = useMemo(() => {
    if (searchParams.get('query')) return `Search results for "${searchParams.get('query')}"`
    switch (category) {
      case 'trending':
        return 'Trending Movies'
      case 'popular':
        return 'Popular Movies'
      case 'tv':
        return 'Popular TV Shows'
      case 'people':
        return 'Popular People'
      default:
        return 'Popular Movies'
    }
  }, [category, searchParams])

  const loadMovies = async () => {
    setLoading(true)
    setError(null)

    try {
      const results = await fetchMovies({ category, query: searchParams.get('query') })
      setMovies(results || [])
    } catch (err) {
      console.error(err)
      setError('Could not load movies. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMovies()
  }, [category, searchParams])

  const submitHandler = (e) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (trimmed) {
      setSearchParams({ query: trimmed })
    } else {
      setSearchParams({ category })
    }
  }

  const playTrailer = async (movieId) => {
    const url = await fetchMovieTrailerUrl(movieId)
    if (!url) {
      return alert('Trailer not available yet.')
    }
    window.open(url, '_blank')
  }

  const clearSearch = () => {
    setQuery('')
    setSearchParams({ category })
  }

  const goToMovie = (id) => {
    navigate(`/movie/${id}`)
  }

  const handleCategorySelect = (value) => {
    setSearchParams({ category: value })
  }

  return (
    <div className="h-full w-full overflow-y-auto px-6 pb-10 pt-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <section className="rounded-2xl bg-white/5 p-6 shadow-xl shadow-black/20 backdrop-blur-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">Discover your next favorite movie</h1>
              <p className="mt-1 text-sm text-zinc-300">
                Browse popular titles or search for something specific.
              </p>
            </div>

            <form
              onSubmit={submitHandler}
              className="flex w-full items-center gap-3 rounded-xl bg-white/10 px-4 py-3 md:w-auto"
            >
              <i className="text-zinc-300 text-2xl ri-search-line" />
              <input
                className="w-full bg-transparent text-white placeholder:text-zinc-400 outline-none"
                type="text"
                value={query}
                placeholder="Search movies..."
                onChange={(e) => setQuery(e.target.value)}
              />
              <button
                type="submit"
                className="rounded-lg bg-[#6556CD] px-4 py-2 text-sm font-semibold text-white hover:bg-[#4d3bb3]"
              >
                Search
              </button>
              {searchParams.get('query') && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold text-zinc-200 hover:bg-white/10"
                >
                  Clear
                </button>
              )}
            </form>
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                type="button"
                onClick={() => handleCategorySelect(cat.value)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  category === cat.value
                    ? 'bg-[#6556CD] text-white'
                    : 'bg-white/10 text-zinc-200 hover:bg-white/20'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </section>

        <section>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-2xl font-semibold text-white">{heading}</h2>
            <span className="text-sm text-zinc-400">
              {loading ? 'Loading…' : `${movies.length} results`}
            </span>
          </div>

          {error && <p className="mt-4 text-rose-400">{error}</p>}

          <div className="mt-6">
            <MovieGrid movies={movies} onPlayTrailer={playTrailer} onSelectMovie={goToMovie} />
          </div>
        </section>
      </div>
    </div>
  )
}

export default Topnav
