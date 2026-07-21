import { useState } from "react";

import {
  Box,
  Container,
  Typography,
} from "@mui/material";

import ZoomInIcon from "@mui/icons-material/ZoomIn";

import { motion } from "framer-motion";

import Lightbox from "yet-another-react-lightbox";

import "yet-another-react-lightbox/styles.css";

import gallery1 from "../assets/images/gallery1.jpg";
import gallery2 from "../assets/images/gallery2.jpg";
import gallery3 from "../assets/images/gallery3.jpg";
import gallery4 from "../assets/images/gallery4.jpg";
import gallery5 from "../assets/images/gallery5.jpg";


const images = [
  gallery1,
  gallery2,
  gallery3,
  gallery4,
  gallery5,
];


function Gallery() {

  const [index, setIndex] = useState(-1);


  return (

    <Box
      component="section"
      id="galeria"
      sx={{
        py: 12,
        background: "#0d0d0d",
      }}
    >

      <Container maxWidth="xl">


        <Typography
          variant="h3"
          sx={{
            color: "#C9A227",
            fontWeight: "bold",
            mb: 2,
            textAlign: "center",
          }}
        >

          Nossa Galeria

        </Typography>



        <Typography
          sx={{
            color: "#bbb",
            mb: 7,
            textAlign: "center",
          }}
        >

          Conheça um pouco do nosso espaço e do nosso trabalho.

        </Typography>




        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "repeat(2,1fr)",
              md: "repeat(3,1fr)",
            },
            gap: 3,
          }}
        >


          {images.map((image, i) => (

            <Box

              key={i}

              component={motion.div}

              initial={{
                opacity: 0,
                y: 30,
              }}

              whileInView={{
                opacity: 1,
                y: 0,
              }}

              transition={{
                duration: 0.5,
                delay: i * 0.1,
              }}

              viewport={{
                once: true,
              }}

              sx={{
                position: "relative",
                overflow: "hidden",
                borderRadius: 4,
                cursor: "pointer",
              }}

              onClick={() => setIndex(i)}

            >


              <Box

                component="img"

                src={image}

                alt={`Galeria ${i + 1}`}

                sx={{
                  width: "100%",
                  height: {
                    xs: 220,
                    md: 320,
                  },
                  objectFit: "cover",
                  transition: ".5s",

                  "&:hover": {
                    transform: "scale(1.1)",
                  },
                }}

              />




              <Box

                sx={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(0,0,0,.45)",
                  opacity: 0,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  transition: ".4s",

                  "&:hover": {
                    opacity: 1,
                  },
                }}

              >

                <ZoomInIcon
                  sx={{
                    color: "#fff",
                    fontSize: 45,
                  }}
                />


              </Box>



            </Box>

          ))}


        </Box>


      </Container>




      <Lightbox

        open={index >= 0}

        close={() => setIndex(-1)}

        index={index}

        slides={
          images.map((image) => ({
            src: image,
          }))
        }

      />


    </Box>

  );

}


export default Gallery;