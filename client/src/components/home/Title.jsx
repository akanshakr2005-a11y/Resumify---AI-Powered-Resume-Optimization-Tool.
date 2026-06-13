import React from 'react'

const Title=({title, description})=> {
    return (
        <div className='text-center mt-6 '>
            <h2 className="sm:text-4xl  'text-slate-800 font-bold text-3xl md:text-4xl mt-6">{title}</h2> 
            <p className='max-sm max-w-2xl mt-4 text-slate-500'>{description}</p>
    

        </div>
    )
}

export default Title