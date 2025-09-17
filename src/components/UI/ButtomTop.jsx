import { FaArrowUp } from 'react-icons/fa'
import { useState, useEffect } from 'react'

const TopBottom = () => {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.pageYOffset > 300)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!visible) return null

  return (
    <button
      onClick={scrollToTop}
      className="
        fixed bottom-5 left-1/2 transform -translate-x-1/2
        z-50 w-12 h-12
        bg-primary text-white rounded-full
        shadow-lg hover:scale-110 transition-all duration-300
        flex items-center justify-center
      "
      aria-label="Scroll to top"
    >
      <FaArrowUp size={20} />
    </button>
  )
}

export default TopBottom
