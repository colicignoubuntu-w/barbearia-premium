import {
  Box,
  IconButton,
  Tooltip,
} from "@mui/material";


import {
  FaInstagram,
  FaFacebook,
  FaYoutube,
  FaEnvelope,
} from "react-icons/fa";


import { motion } from "framer-motion";



function SocialButtons() {


  const socials = [

    {
      name:"Instagram",

      icon:<FaInstagram />,

      link:"https://instagram.com",

    },


    {
      name:"Facebook",

      icon:<FaFacebook />,

      link:"https://facebook.com",

    },


    {
      name:"YouTube",

      icon:<FaYoutube />,

      link:"https://youtube.com",

    },


    {
      name:"Email",

      icon:<FaEnvelope />,

      link:"mailto:contato@barbearia.com",

    },


  ];



  return (


    <Box

      sx={{

        display:"flex",

        justifyContent:"center",

        gap:2,

        mt:3,

      }}

    >


      {socials.map((social)=>(


        <Tooltip

          key={social.name}

          title={social.name}

        >


          <IconButton

            component={motion.a}

            href={social.link}

            target="_blank"

            rel="noopener noreferrer"


            whileHover={{

              scale:1.2,

            }}


            sx={{

              color:"#C9A227",

              fontSize:32,

            }}


          >


            {social.icon}


          </IconButton>


        </Tooltip>


      ))}


    </Box>


  );

}



export default SocialButtons;