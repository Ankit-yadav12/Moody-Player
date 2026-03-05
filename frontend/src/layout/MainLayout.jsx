import React from 'react'
import Header from '../components/ui/Header'

const MainLayout = ({children}) => {
  return (
      <div className='w-screen h-screen p-2 bg-gray-200'>
          <Header />

          <div className='flex flex-col h-screen' >
              {children}
          </div>
    </div>
  )
}

export default MainLayout
