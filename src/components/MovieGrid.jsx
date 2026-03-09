import MovieCard from './MovieCard'

const MovieGrid = ({ movies = [], onPlayTrailer, onSelectMovie }) => {
  if (!movies.length) {
    return (
      <div className="rounded-md border border-zinc-700 bg-zinc-900/40 p-8 text-center text-zinc-400">
        No movies found.
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onPlayTrailer={onPlayTrailer}
          onSelect={onSelectMovie}
        />
      ))}
    </div>
  )
}

export default MovieGrid
