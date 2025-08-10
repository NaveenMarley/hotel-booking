import React, { useState } from 'react'
import Title from '../../Components/Title'
import { assets } from '../../assets/assets'


const AddRoom = () => {

    const [images, setImages] = useState({
        1:null,
        2:null,
        3:null,
        4:null
    })
    const [inputs, setInputs] = useState({
        roomType: '',
        pricePerNight: 0,
        amenities: {
            'Free WiFi' : false,
            'Free Breakfast' : false,
            'Room Service' : false,
            'Mountain View' : false,
            'Pool Access' : false,
        }
    })
  return (
    <form>
      
      <Title align='left' font='outfit' title='Add Room' subtitle='Fill in the details carefully and accurate room details, pricing, and amenities, to enhance the user booking expearience.'/>
      {/* Upload Area For Images */}

      <p className='text-gray-800 m-10'>Images</p>
      <div className='grid grid-cols-2 sm:flex gap-4 my- flex-wrap'>
        {Object.keys(images).map((key) =>(
            <label htmlFor={`roomImages${key}`} key={key}>
                <img className='max-h-13 cursor-pointer opacity-80'
                src={images[key] ? URL.createObjectURL(images[key]) : assets.uploadArea} alt="" />

                <input type="file" accept='image/*' id={`roomImages${key}`} hidden onChange={e=> setImages
                    ({...images, [key]: e.target.files[0]})
                }/>
            </label>
            
        ))}
      </div>


      <div className='w-full flex max-sm:flex-col sm:gap-4 mt-4'>
        <div className='flex-1 max-w-48'>
            <p className='text-gray-800 mt-4'>Room Type</p>
            <select className='border opacity-70'></select>
        </div>
      </div>
    </form>
  )
}

export default AddRoom
