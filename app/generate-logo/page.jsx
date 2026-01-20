"use client"
import React, { useContext, useEffect, useState } from 'react'
import Image from 'next/image';
import { UserDetailContext } from '../_context/UserDetailContext';
import Lookup from '../_data/Lookup';
function GenerateLogo() {
  const {userDetail,setuserDetail}=useContext(UserDetailContext);
  const [formData,setFormData]=useState();
  const [loading,setLoading]=useState(false);
  const [logoImage,setLogoImage]=useState();
  useEffect(()=>{
    if(typeof window !==undefined && userDetail?.email){
      const storage=localStorage.getItem('formData')
      if(storage){
        setFormData(JSON.parse(storage))
        console.log(JSON.parse(storage))
      }
    }
  },[userDetail])
  useEffect(()=>{
    if(formData?.title){
      GenerateAILogo();
    }
  },[formData])
  const GenerateAILogo=async()=>{
    setLoading(true);
    const PROMPT=PROMPT.LOGO_PROMPT.replace('{logoTitle}',formData?.title).replace('{logoDesc}',formData?.desc)
    .replace('{logoColor}',formData.palette)
    .replace('{logoDesign}',formData?.design?.title)
    .replace('{logoPrompt}',formData?.design?.prompt);
    console.log(PROMPT);
    const result=await axios.post('/api/ai-logo-model',{
      prompt:PROMPT,
      email:userDetail?.email,
      title:formData.title,
      desc:formData.desc

    });
    console.log(result?.data);
    setLogoImage(result.data?.image)
    setLoading(false);
  }
  console.log(userDetail);
  return (
    <div>
      <h2>{loading && 'Loading...'}</h2>
      {!loading && logoImage && (
        <Image
          src={logoImage}
          alt='logo'
          width={200}
          height={200}
          unoptimized={logoImage.startsWith('data:image')}
        />
      )}
    </div>
  )
}

export default GenerateLogo
