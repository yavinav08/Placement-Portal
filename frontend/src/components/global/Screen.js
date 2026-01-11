import React from 'react'

const Screen = ({message}) => {
  return (
    <div className='w-full h-screen flex items-center justify-center'>
      <p className='font-semibold text-2xl'>{message}</p>
    </div>
  )
}

export default Screen