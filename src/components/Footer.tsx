import {
  Box,
  Container,
  Typography,
} from "@mui/material";

import SocialButtons from "./SocialButtons";


function Footer() {


  return (

    <Box

      component="footer"

      sx={{

        background:"#000",

        py:4,

        textAlign:"center",

      }}

    >


      <Container maxWidth="lg">


        <Typography

          sx={{

            color:"#C9A227",

            fontWeight:"bold",

            fontSize:22,

          }}

        >

          Barbearia Premium

        </Typography>



        <SocialButtons />



        <Typography

          sx={{

            color:"#aaa",

            mt:3,

          }}

        >

          © {new Date().getFullYear()} - Todos os direitos reservados

        </Typography>


      </Container>


    </Box>

  );

}


export default Footer;