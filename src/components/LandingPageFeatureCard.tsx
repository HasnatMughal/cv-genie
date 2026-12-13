import React from 'react'
type data={
    name:string,
    description:string,
    icon:React.ElementType
}

function LandingPageFeatureCard({name, description, icon}:data) {
    const Icon = icon
  return (
    <div className='flex flex-col items-center justify-center border h-64 hover:border-gray-400 border-gray-200 shadow-md rounded-xl text-center'>
   <div className='w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100'>
                   <Icon className='text-xl' />
               </div>
               <p className='font-semibold text-xl  gap-2'>{name}</p>
               {description && <p className='text-xs text-center text-gray-500'>{description}</p>}
              </div>

              
  )
}

export default LandingPageFeatureCard