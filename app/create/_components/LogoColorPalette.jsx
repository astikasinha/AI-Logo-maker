import React, { useState } from 'react'
import HeadingDescription from './HeadingDescription'
import Lookup from '@/app/_data/Lookup'
import Colors from '@/app/_data/Colors'

function LogoColorPalette({onHandleInputChange,formData}) {
  const [selectedOption,setSelectedOption]=useState(formData?.palette);
  return (
    <>
      <div>
        <HeadingDescription
          title={Lookup.LogoColorPaletteTitle}
          description={Lookup.LogoColorPaletteDesc}
        />
      </div>
      <div className='grid grid-cols-2 md:grid-cols-3 gap-5 mt-5'>
        {Colors.map((palette, paletteIdx) => (
          <div className={`flex p-1 cursor-pointer ${selectedOption==palette.name && 'border-2 rounded-lg border-primary'}`} key={paletteIdx}>
            {palette?.colors.map((color, colorIdx) => (
              <div
                className='h-24 w-full'
                key={colorIdx}
                onClick={()=>{setSelectedOption(palette.name);
                  onHandleInputChange(palette.name)
                }}
                style={{
                  backgroundColor: color
                }}
              />
            ))}
          </div>
        ))}
      </div>
    </>
  )
}

export default LogoColorPalette
