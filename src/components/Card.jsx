import React from 'react'
import single from '../assets/single.png';
import double from '../assets/double.png';
import triple from '../assets/triple.png';

const Card = () => {
  return (
    <div className='w-full p-16 bg-white h-auto'>
        <div className='w-full'>

            <div className='w-full shadow-xl'>
                <img src={single} alt="Single" className='w-20 mx-auto mt-[-3rem] bg-white'/>
                <h2 className='font-bold text-2xl text-center py-8'>Single User</h2>
                <p>$149</p>
                <div>
                    <p>500 GB Storage</p>
                    <p>1 Granted User</p>
                    <p>Send up to 2 GB</p>
                </div>
                <button>Start Trial</button>
            </div>


        </div>
    </div>
  )
}

export default Card;