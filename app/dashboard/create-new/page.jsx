"use client"; // Make sure this is a client component
import React from 'react'
import ImageSelection from './_components/ImageSelection'
import RoomType from '../../../components/ui/select'
function CreateNew() {

    // const onHandleInputChange=(value,fieldName){

    // }


  return (
    <div>
        <h2 className='font-bold text-4xl text-primary text-center'>Experience the magic of AI remodeling</h2>
        <p className='text-center text-gray-500'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus animi cupiditate magni dolor, sit repudiandae rerum mollitia in provident debitis?</p>

        <div className='grid grid-cols-1 md:grid-cols-2 items-center justify-center mt-10'>
            <ImageSelection selectedImage={(value)=>onHandleInputChange(value,'image')}/>
                <div>
                    {/* Room Type */}
                    <RoomType/>
                    {/* Design Type */}

                    {/* additional text area */}

                    {/* button to generate */}
                </div>
        </div>
    </div>
  )
}

export default CreateNew