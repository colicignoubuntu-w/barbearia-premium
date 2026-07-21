import {
  Box,
  Typography,
  Container,
  Paper,
} from "@mui/material";

import { motion } from "framer-motion";

import about from "../assets/images/about.jpg";


const numbers = [
  {
    number: "+10",
    text: "Anos de experiência",
  },
  {
    number: "+5000",
    text: "Clientes atendidos",
  },
  {
    number: "5 ⭐",
    text: "Avaliação média",
  },
  {
    number: "100%",
    text: "Dedicação",
  },
];


function About() {

  return (

    <Box
      component="section"
      id="sobre"

      sx={{
        py:12,
        background:"#111",
      }}

    >

      <Container maxWidth="lg">


        <Box

          sx={{
            display:"flex",

            flexDirection:{
              xs:"column",
              md:"row",
            },

            gap:8,

            alignItems:"center",
          }}

        >



          {/* IMAGEM */}

          <Box

            component={motion.div}

            initial={{
              opacity:0,
              x:-60,
            }}

            whileInView={{
              opacity:1,
              x:0,
            }}

            viewport={{
              once:true,
            }}

            transition={{
              duration:0.8,
            }}

            sx={{
              width:{
                xs:"100%",
                md:"48%",
              },

              position:"relative",
            }}

          >


            <Box

              component={motion.img}

              src={about}

              alt="Barbearia Premium"

              initial={{
                opacity:0,
                scale:1.1,
              }}

              whileInView={{
                opacity:1,
                scale:1,
              }}

              viewport={{
                once:true,
              }}

              transition={{
                duration:1,
              }}

              sx={{
                width:"100%",

                height:{
                  xs:350,
                  md:550,
                },

                objectFit:"cover",

                borderRadius:4,

                border:"4px solid #C9A227",

                boxShadow:
                "0 20px 60px rgba(0,0,0,.45)",
              }}

            />





            <Paper

              elevation={8}

              sx={{
                position:"absolute",

                bottom:25,

                left:25,

                px:3,

                py:2,

                background:"#C9A227",

                color:"#111",

                borderRadius:3,
              }}

            >

              <Typography

                sx={{
                  fontWeight:"bold",
                  fontSize:24,
                }}

              >

                Desde 2015

              </Typography>


              <Typography>

                Estilo e tradição

              </Typography>


            </Paper>


          </Box>






          {/* TEXTO */}


          <Box

            component={motion.div}

            initial={{
              opacity:0,
              x:60,
            }}

            whileInView={{
              opacity:1,
              x:0,
            }}

            viewport={{
              once:true,
            }}

            transition={{
              duration:0.8,
            }}

            sx={{
              width:{
                xs:"100%",
                md:"52%",
              },
            }}

          >



            <Typography

              sx={{
                color:"#C9A227",

                fontWeight:"bold",

                letterSpacing:2,

                mb:1,
              }}

            >

              SOBRE NÓS

            </Typography>





            <Typography

              variant="h3"

              sx={{
                color:"#fff",

                fontWeight:"bold",

                mb:4,
              }}

            >

              Muito mais do que um corte de cabelo.

            </Typography>






            <Typography

              sx={{
                color:"#ccc",

                fontSize:"1.1rem",

                lineHeight:2,

                mb:5,
              }}

            >

              Nossa missão é proporcionar uma experiência
              completa para cada cliente. Trabalhamos com
              técnicas modernas, produtos de alta qualidade
              e um atendimento personalizado para que cada
              visita seja única.


              <br />
              <br />


              Aqui você encontra um ambiente confortável,
              profissionais qualificados e um atendimento
              que valoriza seu estilo e sua personalidade.

            </Typography>






            <Box

              sx={{
                display:"grid",

                gridTemplateColumns:{
                  xs:"repeat(2,1fr)",
                  md:"repeat(2,1fr)",
                },

                gap:2,
              }}

            >



              {numbers.map((item)=>(


                <Paper

                  key={item.text}

                  elevation={6}

                  sx={{
                    p:3,

                    background:"#1A1A1A",

                    textAlign:"center",

                    border:
                    "1px solid rgba(201,162,39,.3)",

                    transition:"0.3s",

                    "&:hover":{
                      transform:"translateY(-8px)",

                      borderColor:"#C9A227",
                    },
                  }}

                >


                  <Typography

                    variant="h4"

                    sx={{
                      color:"#C9A227",

                      fontWeight:"bold",
                    }}

                  >

                    {item.number}

                  </Typography>




                  <Typography

                    sx={{
                      color:"#fff",

                      mt:1,
                    }}

                  >

                    {item.text}

                  </Typography>



                </Paper>


              ))}



            </Box>


          </Box>



        </Box>


      </Container>


    </Box>

  );

}


export default About;