import { useEffect } from 'react'

const About = () => {
  useEffect(() => {
    document.title = 'MovieShow | About'
  }, [])

  return (
    <div className="h-full w-full overflow-y-auto px-6 pb-10 pt-10">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white/5 p-8 shadow-xl shadow-black/20 backdrop-blur-sm text-zinc-200">
        <h1 className="text-3xl font-bold text-white">About</h1>
        <p className="mt-4 leading-relaxed">
          Welcome to MovieShow — a lightweight movie discovery app built with React, Tailwind
          CSS and The Movie Database (TMDb) API. Browse trending movies, search for your
          favorites, and explore details including trailers, ratings, and genres.
        </p>
        <p className="mt-4 leading-relaxed">
          This project is a demo application to showcase a modern front-end UI using
          React Router, hooks, and responsive layout techniques.
        </p>
      </div>
    </div>
  )
}

export default About
