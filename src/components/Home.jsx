import { useEffect } from 'react'
import Topnav from '../partails/Topnav'

const Home = () => {
  useEffect(() => {
    document.title = 'MovieShow | Home'
  }, [])

  return (
    <div className="h-full w-full">
      <Topnav />
    </div>
  )
}

export default Home
