import { useUI } from '@/context/UIContext'
import { Link } from 'react-router-dom'

export function Logo() {

  const {isDarkMode ,} = useUI()

  return (
    <Link to="/" className="w-3/12 sm:w-[110px] md:[90px] lg:w-[110px] select-none">
      {isDarkMode ? (
        <img src="/src/assets/images/logo_white.svg" alt="GOO WORKS" draggable="false" className='w-full h-auto' />
      ) : (
        <img src="/src/assets/images/logo.svg" alt="GOO WORKS" draggable="false" className='w-full h-auto' />
      ) }
    </Link>
  )
}