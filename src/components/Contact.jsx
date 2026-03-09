import { useEffect } from 'react'

const Contact = () => {
  useEffect(() => {
    document.title = 'MovieShow | Contact'
  }, [])

  return (
    <div className="h-full w-full overflow-y-auto px-6 pb-10 pt-10">
      <div className="mx-auto max-w-4xl rounded-2xl bg-white/5 p-8 shadow-xl shadow-black/20 backdrop-blur-sm text-zinc-200">
        <h1 className="text-3xl font-bold text-white">Contact</h1>
        <p className="mt-4 leading-relaxed">
          Have questions or feedback? Reach out via email at{' '}
          <a className="text-[#6556CD] underline" href="mailto:support@movieshow.app">
            support@movieshow.app
          </a>
          .
        </p>
        <p className="mt-4 leading-relaxed">
          This is a demo application built for learning and sharing. Feel free to
          explore the code and experiment with new features.
        </p>
      </div>
    </div>
  )
}

export default Contact
