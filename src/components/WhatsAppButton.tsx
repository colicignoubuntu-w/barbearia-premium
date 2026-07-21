import { Fab, Zoom } from "@mui/material";

import { FaWhatsapp } from "react-icons/fa";

import { motion } from "framer-motion";


function WhatsAppButton() {


  const phone = "551897816083";


  const message =
    "Olá, gostaria de agendar um horário na barbearia.";


  const link = 
    `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;



  return (


    <Zoom in={true}>


      <Fab

        component={motion.a}

        href={link}

        target="_blank"

        rel="noopener noreferrer"


        whileHover={{
          scale:1.1,
        }}


        whileTap={{
          scale:0.9,
        }}


        sx={{

          position:"fixed",

          bottom:25,

          right:25,


          backgroundColor:"#25D366",

          color:"#fff",

          width:60,

          height:60,


          zIndex:9999,


          "&:hover":{

            backgroundColor:"#1ebe5d",

          },


        }}


      >

        <FaWhatsapp size={32}/>


      </Fab>


    </Zoom>


  );

}


export default WhatsAppButton;