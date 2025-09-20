import React from 'react'
import {Outlet} from 'react-router-dom'
import Navbar from './utility component/navbar/Navbar'
import Footer from './utility component/footer/Footer'
import {Box} from '@mui/material'
const Client = () => {
  return (
    <>
      <Navbar/>
      <Box sx={{minHeight: '80vh'}}> <Outlet/></Box>
     
      <Footer/>
    </>
  )
}

export default Client
