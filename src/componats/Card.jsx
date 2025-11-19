import React from 'react'

const Card = (props) => {
  return (
    <div>
      <a href={props.elm.url}>
               <div className='h-47 w-47 bg-white'>
                <img className='h-full w-full object-cover' src={props.elm.download_url} alt="" />
            </div>
            <h2 className='font-bold text-xl '>{props.elm.author}</h2>
             </a>
    </div>
  )
}

export default Card
