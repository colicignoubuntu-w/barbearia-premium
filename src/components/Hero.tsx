import {
  Box,
  Button,
  Container,
  Stack,
  Typography,
} from "@mui/material";

import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

import { motion } from "framer-motion";

import hero from "../assets/images/hero.jpg";


function AnimatedNumber({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  return (
    <motion.span
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 1,
      }}
    >
      {value.toLocaleString("pt-BR")}
      {suffix}
    </motion.span>
  );
}



function Hero() {

  const whatsapp =
    "https://wa.me/5518997816083?text=Olá,%20gostaria%20de%20agendar%20um%20horário%20na%20barbearia.";


  return (

    <Box
      component="section"
      id="inicio"

      sx={{
        position: "relative",
        minHeight: "100vh",

        display: "flex",
        alignItems: "center",

        overflow: "hidden",

        backgroundImage: `
          linear-gradient(
            rgba(0,0,0,.65),
            rgba(0,0,0,.85)
          ),
          url(${hero})
        `,

        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >


      <Container maxWidth="lg">


        <Box

          component={motion.div}

          initial={{
            opacity:0,
            y:40,
          }}

          animate={{
            opacity:1,
            y:0,
          }}

          transition={{
            duration:1,
          }}

          sx={{
            position:"relative",
            zIndex:2,
          }}

        >



          <Typography

            sx={{
              color:"#C9A227",
              fontWeight:"bold",
              letterSpacing:5,
              mb:2,
            }}

          >

            BARBEARIA PREMIUM

          </Typography>





          <Typography

            variant="h1"

            sx={{
              color:"#fff",

              fontWeight:900,

              lineHeight:1.1,

              fontSize:{
                xs:"3rem",
                sm:"4rem",
                md:"5.5rem",
              },

              maxWidth:700,
            }}

          >

            Seu visual

            <br />

            merece o melhor cuidado.


          </Typography>





          <Typography

            sx={{
              color:"#ddd",

              mt:3,

              mb:5,

              maxWidth:650,

              fontSize:{
                xs:"1rem",
                md:"1.25rem",
              },

              lineHeight:1.8,
            }}

          >

            Cortes modernos, barba impecável,
            acabamento na navalha e atendimento
            de primeira em um ambiente elegante
            e confortável.

          </Typography>






          <Stack

            direction={{
              xs:"column",
              sm:"row",
            }}

            spacing={2}

          >


            <motion.div

              animate={{
                scale:[1,1.05,1],
              }}

              transition={{
                duration:2,
                repeat:Infinity,
              }}

            >

              <Button

                component="a"

                href={whatsapp}

                target="_blank"

                variant="contained"

                size="large"


                sx={{
                  background:"#25D366",

                  color:"#fff",

                  px:5,

                  py:1.7,

                  fontWeight:"bold",

                  fontSize:17,


                  "&:hover":{
                    background:"#1EBE5D",
                  },

                }}

              >

                Agendar pelo WhatsApp

              </Button>


            </motion.div>






            <Button

              component="a"

              href="#servicos"

              variant="outlined"

              size="large"


              sx={{
                borderColor:"#C9A227",

                color:"#C9A227",

                px:5,

                py:1.7,


                "&:hover":{
                  borderColor:"#fff",

                  color:"#fff",
                },

              }}

            >

              Ver Serviços

            </Button>



          </Stack>








          <Stack

            direction={{
              xs:"column",
              md:"row",
            }}

            spacing={6}

            sx={{
              mt:8,
            }}

          >



            <Box>


              <Typography

                variant="h3"

                sx={{
                  color:"#C9A227",
                  fontWeight:"bold",
                }}

              >

                <AnimatedNumber
                  value={10}
                  suffix="+"
                />


              </Typography>



              <Typography
                sx={{
                  color:"#ddd",
                }}
              >

                Anos de experiência

              </Typography>


            </Box>








            <Box>


              <Typography

                variant="h3"

                sx={{
                  color:"#C9A227",
                  fontWeight:"bold",
                }}

              >

                <AnimatedNumber

                  value={2000}

                  suffix="+"

                />


              </Typography>




              <Typography

                sx={{
                  color:"#ddd",
                }}

              >

                Clientes atendidos

              </Typography>


            </Box>







            <Box>


              <Typography

                variant="h3"

                sx={{
                  color:"#C9A227",
                  fontWeight:"bold",
                }}

              >

                ★ 4.9


              </Typography>




              <Typography

                sx={{
                  color:"#ddd",
                }}

              >

                Avaliação dos clientes


              </Typography>


            </Box>



          </Stack>





        </Box>


      </Container>








      <Box

        component={motion.a}

        href="#sobre"


        animate={{
          y:[0,12,0],
        }}


        transition={{
          repeat:Infinity,
          duration:1.8,
        }}


        sx={{
          position:"absolute",

          bottom:25,

          left:"50%",

          transform:"translateX(-50%)",

          color:"#fff",

          zIndex:2,
        }}

      >


        <KeyboardArrowDownIcon

          sx={{
            fontSize:45,
          }}

        />


      </Box>



    </Box>

  );

}


export default Hero;