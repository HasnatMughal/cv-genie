import React from 'react'

function PageContainer({children}:any) {
  return (
    <div className='mx-auto max-w-6xl w-full p-4'>{children}</div>
  )
}

export default PageContainer