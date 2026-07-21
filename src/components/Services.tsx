import {
  Box,
  Typography,
  Container,
  Card,
  CardContent,
} from "@mui/material";

import { motion } from "framer-motion";

import { services } from "../data/services";


function Services() {

  return (

    <Box
      component="section"
      id="servicos"
      sx={{
        py:10,
        background:"#151515",
      }}
    >

      <Container maxWidth="lg">

        <Typography
          variant="h3"
          align="center"
          sx={{
            color:"#C9A227",
            mb:6,
          }}
        >
          Nossos Serviços
        </Typography>



        <Box

          sx={{
            display:"grid",

            gridTemplateColumns:{
              xs:"1fr",
              sm:"repeat(2,1fr)",
              md:"repeat(3,1fr)",
            },

            gap:4,
          }}

        >

          {services.map((service, index)=>(

            <motion.div

              key={service.title}

              initial={{
                opacity:0,
                y:40,
              }}

              whileInView={{
                opacity:1,
                y:0,
              }}

              viewport={{
                once:true,
              }}

              transition={{
                duration:0.5,
                delay:index * 0.1,
              }}

            >

              <Card

                sx={{
                  height:"100%",
                  background:"#1B1B1B",
                  textAlign:"center",
                  border:
                  "1px solid rgba(201,162,39,0.3)",
                }}

              >

                <CardContent>


                  <Typography
                    sx={{
                      fontSize:50,
                    }}
                  >

                    {service.icon}

                  </Typography>



                  <Typography
                    variant="h5"
                    sx={{
                      color:"#fff",
                      mt:2,
                    }}
                  >

                    {service.title}

                  </Typography>



                  <Typography

                    sx={{
                      color:"#bbb",
                      mt:2,
                    }}

                  >

                    {service.description}

                  </Typography>



                  <Typography

                    variant="h5"

                    sx={{
                      color:"#C9A227",
                      fontWeight:"bold",
                      mt:3,
                    }}

                  >

                    {service.price}

                  </Typography>


                </CardContent>


              </Card>


            </motion.div>


          ))}


        </Box>


      </Container>


    </Box>

  );

}


export default Services;