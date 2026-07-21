import {
  Box,
  Container,
  Typography,
} from "@mui/material";


function GoogleMap() {

  return (

    <Box

      component="section"

      id="localizacao"

      sx={{
        py:10,
        background:"#151515",
      }}

    >

      <Container maxWidth="lg">


        <Typography

          variant="h3"

          sx={{
            textAlign:"center",
            color:"#C9A227",
            mb:5,
          }}

        >

          Onde Estamos

        </Typography>



        <Box

          sx={{
            width:"100%",
            height:450,
            borderRadius:3,
            overflow:"hidden",
          }}

        >

          <iframe

            title="Localização da Barbearia"

            width="100%"

            height="100%"

            style={{
              border:0,
            }}

            loading="lazy"

            src="https://www.google.com/maps?q=Barbearia+Sao+Paulo&output=embed"

          />


        </Box>


      </Container>


    </Box>

  );

}


export default GoogleMap;