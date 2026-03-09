const API_KEY = import.meta.env.VITE_TMDB_API_KEY || '6458613e7efdccc052cce67ce4c4279f'
const BASE_URL = 'https://api.themoviedb.org/3'

const buildUrl = (path, params = {}) => {
  const url = new URL(`${BASE_URL}${path}`)
  url.searchParams.set('api_key', API_KEY)
  url.searchParams.set('language', 'en-US')

  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(key, value)
    }
  })

  return url.toString()
}

export const fetchMovies = async ({ category = 'popular', query } = {}) => {
  let path

  if (query) {
    path = '/search/movie'
    return fetch(buildUrl(path, { query, include_adult: false, page: 1 }))
      .then((res) => res.json())
      .then((data) => data.results || [])
  }

  switch (category) {
    case 'trending':
      path = '/trending/movie/week'
      break
    case 'popular':
      path = '/movie/popular'
      break
    case 'top_rated':
      path = '/movie/top_rated'
      break
    case 'upcoming':
      path = '/movie/upcoming'
      break
    case 'tv':
      path = '/tv/popular'
      break
    case 'people':
      path = '/person/popular'
      break
    default:
      path = '/movie/popular'
  }

  return fetch(buildUrl(path, { page: 1 }))
    .then((res) => res.json())
    .then((data) => data.results || [])
}

export const fetchMovieDetails = async (movieId) => {
  if (!movieId) return null
  const url = buildUrl(`/movie/${movieId}`, { append_to_response: 'videos' })
  return fetch(url).then((res) => res.json())
}

export const fetchMovieTrailerUrl = async (movieId) => {
  if (!movieId) return null
  const url = buildUrl(`/movie/${movieId}/videos`)
  const data = await fetch(url).then((res) => res.json())
  const trailer = (data.results || []).find(
    (v) => v.type === 'Trailer' && v.site === 'YouTube'
  )
  const first = (data.results || [])[0]
  const selected = trailer || first
  return selected ? `https://www.youtube.com/watch?v=${selected.key}` : null
}

export const getPosterUrl = (posterPath, size = 'w342') => {
  if (!posterPath) return ''
  return `https://image.tmdb.org/t/p/${size}${posterPath}`
}
