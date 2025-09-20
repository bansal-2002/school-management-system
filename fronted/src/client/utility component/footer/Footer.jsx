import React from 'react'
import {Box,Typography} from '@mui/material'
const Footer = () => {
  return (
    <>
    <Box sx={{display: "flex",justifyContent: "center",
        alignItems: "center",flexDirection: "column"
    }} component={'div'}>
        <Typography variant='h5'>School Management System</Typography>
        <Typography variant='p'>Copyright@2024</Typography>
    </Box>

    </>
  )
}

export default Footer
