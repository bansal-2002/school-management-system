
import SwipeableViews from 'react-swipeable-views'
import { useState } from 'react'
import {Box, Typography,Button} from '@mui/material'
import ArrowBackIosIcon  from '@mui/icons-material/ArrowBackIos'
import ArrowForwardIosIcon  from '@mui/icons-material/ArrowForwardIos'


const carouselitems = [
    {
        image: 'https://cdn.pixabay.com/photo/2020/12/10/20/40/color-5821297_1280.jpg',
        title: 'Explore Our Classroom',
        description: 'Enagaging and inspiring environment for student' 
    },
    {
        image: 'https://cdn.pixabay.com/photo/2020/12/10/20/40/color-5821297_1280.jpg',
        title: 'Explore Our Classroom',
        description: 'Enagaging and inspiring environment for student' 
    },
    {
        image: 'https://cdn.pixabay.com/photo/2020/12/10/20/40/color-5821297_1280.jpg',
        title: 'Explore Our Classroom',
        description: 'Enagaging and inspiring environment for student' 
    }
]

export default function Carousel(){
    const [activeIndex,setActiveIndex] = useState(0);
    const handleNext = () =>{
        setActiveIndex((prevIndex)=>(prevIndex+1)%carouselitems.length);

    }
    const handleBack = () =>{
        setActiveIndex((prevIndex)=>prevIndex===0?carouselitems.length-1: prevIndex-1);
    };


    return(
        <Box sx={{position: 'relative',width: '100%'}}>
            <SwipeableViews index={activeIndex} onChangeIndex={(index)=>setActiveIndex(index)}>
                {carouselitems.map((item,index)=>(
                    <Box key={index} sx={{position: 'relative', textAlign: 'center',color: 'grey'}}   >
                        <img src={item.image} alt={item.title} style={{height: '70vh', width: '100%', objectFit: 'cover',minHeight: '400px'}} />
                        <Box sx={{position: 'absolute',bottom: 20,left: '50%',transform: 'translateX(-50%)',bgcolor: 'rgba(0,0,0,0.6',padding:'10px 20px',borderRadius: 1,}}>
                            <Typography variant='h3'>{item.title}</Typography>
                            <Typography variant='h5'>{item.description}</Typography>
                        </Box>
                    </Box>
                ))}

            </SwipeableViews>
                {/*Navigation button */}
                <Box sx={{position: 'absolute',top: "50%",left: 0,transform: 'translateY(50%)',zIndex: 1}}>
                    <Button variant='contained' onClick={handleBack}>
                        <ArrowBackIosIcon/>
                    </Button>
                </Box>
                <Box sx={{position: 'absolute',top: "50%",right: 0,transform: 'translateY(50%)',zIndex: 1}}>
                    <Button variant='contained' onClick={handleNext}>
                        <ArrowForwardIosIcon/>
                    </Button>
                </Box>

        </Box>
    )
}



