import {
    Box,
    Button,
    Container,
    TextField,
    Typography,
} from "@mui/material";

import { useState } from "react";

import { motion } from "framer-motion";


function Contact() {


    const [form, setForm] = useState({

        name: "",
        phone: "",
        email: "",
        message: "",

    });



    function handleChange(
        event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) {

        setForm({

            ...form,

            [event.target.name]: event.target.value,

        });

    }



    function sendWhatsApp() {


        const text = `

Olá, gostaria de agendar um horário.

Nome: ${form.name}

WhatsApp: ${form.phone}

Email: ${form.email}

Mensagem: ${form.message}

        `;


        const whatsapp =
            `https://wa.me/5518997816083?text=${encodeURIComponent(text)}`;


        window.open(
            whatsapp,
            "_blank"
        );

    }



    const fieldStyle = {

        background:"#fff",

        borderRadius:1,


        "& .MuiInputLabel-root": {

            color:"#555",

        },


        "& .MuiInputBase-input": {

            color:"#000",

        },


        "& .MuiInputBase-inputMultiline": {

            color:"#000",

        },


        "& .MuiOutlinedInput-root": {


            "& fieldset": {

                borderColor:"#ccc",

            },


            "&:hover fieldset": {

                borderColor:"#C9A227",

            },


            "&.Mui-focused fieldset": {

                borderColor:"#C9A227",

            },

        },

    };



    return (

        <Box

            component="section"

            id="contato"

            sx={{

                py:10,

                background:"#111",

            }}

        >


            <Container maxWidth="md">


                <Typography

                    variant="h3"

                    sx={{

                        color:"#C9A227",

                        mb:5,

                        fontWeight:"bold",

                        textAlign:"center",

                    }}

                >

                    Agende seu horário

                </Typography>




                <Box

                    component={motion.div}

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

                        duration:0.8,

                    }}


                    sx={{

                        display:"flex",

                        flexDirection:"column",

                        gap:3,

                    }}

                >



                    <TextField

                        label="Nome"

                        name="name"

                        value={form.name}

                        onChange={handleChange}

                        fullWidth

                        sx={fieldStyle}

                    />



                    <TextField

                        label="WhatsApp"

                        name="phone"

                        value={form.phone}

                        onChange={handleChange}

                        fullWidth

                        sx={fieldStyle}

                    />



                    <TextField

                        label="Email"

                        name="email"

                        value={form.email}

                        onChange={handleChange}

                        fullWidth

                        sx={fieldStyle}

                    />



                    <TextField

                        label="Mensagem"

                        name="message"

                        value={form.message}

                        onChange={handleChange}

                        multiline

                        rows={4}

                        fullWidth

                        sx={fieldStyle}

                    />





                    <Button

                        variant="contained"

                        onClick={sendWhatsApp}


                        sx={{

                            background:"#25D366",

                            py:1.5,

                            fontSize:18,

                            fontWeight:"bold",


                            "&:hover":{

                                background:"#1ebe5d",

                            },

                        }}

                    >

                        Enviar WhatsApp

                    </Button>



                </Box>


            </Container>


        </Box>

    );

}


export default Contact;