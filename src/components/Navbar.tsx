import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";


const menu = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Galeria", href: "#galeria" },
  { label: "Contato", href: "#contato" },
];


function Navbar() {

  const [open,setOpen] = useState(false);
  const [scrolled,setScrolled] = useState(false);
  const [active,setActive] = useState("#inicio");


  useEffect(()=>{

    const handleScroll = ()=>{

      setScrolled(window.scrollY > 80);


      menu.forEach(item=>{

        const section = document.querySelector(item.href);

        if(section){

          const position =
          section.getBoundingClientRect().top;


          if(position <= 150 && position >= -300){

            setActive(item.href);

          }

        }

      });

    };


    window.addEventListener(
      "scroll",
      handleScroll
    );


    return ()=>{

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };


  },[]);



  return (

    <>


<AppBar

position="fixed"

elevation={0}

sx={{

background:

scrolled

?

"rgba(0,0,0,0.95)"

:

"transparent",


backdropFilter:

scrolled

?

"blur(12px)"

:

"none",


transition:"0.4s"

}}

>


<Toolbar>



{/* LOGO */}

<Box

sx={{

width:55,

height:55,

borderRadius:"50%",

background:"#C9A227",

display:"flex",

alignItems:"center",

justifyContent:"center",

mr:2,

fontWeight:"bold",

fontSize:22,

color:"#111"

}}

>

BP

</Box>





<Typography

variant="h5"

sx={{

flexGrow:1,

color:"#C9A227",

fontWeight:"bold",

letterSpacing:2,

display:{
xs:"none",
sm:"block"
}

}}

>

BARBEARIA PREMIUM

</Typography>





<Box

sx={{

display:{
xs:"none",
md:"flex"
},

alignItems:"center"

}}

>


{

menu.map(item=>(


<Button

key={item.label}

href={item.href}

sx={{

color:

active === item.href

?

"#C9A227"

:

"#fff",


mx:1,


fontWeight:

active === item.href

?

"bold"

:

"normal",



transition:"0.3s",


"&:hover":{

color:"#C9A227",

transform:"translateY(-3px)"

}


}}

>


{item.label}


</Button>


))


}




<motion.div

animate={{

scale:[1,1.08,1]

}}

transition={{

duration:2,

repeat:Infinity

}}

>


<Button

variant="contained"

href="https://wa.me/5518997816083"

target="_blank"

sx={{

ml:2,

background:"#C9A227",

color:"#111",

fontWeight:"bold",

borderRadius:3,


"&:hover":{

background:"#e0b53a",

transform:"scale(1.05)"

}

}}

>

Agendar

</Button>


</motion.div>


</Box>





<IconButton

sx={{

display:{
xs:"flex",
md:"none"
},

color:"#fff"

}}

onClick={()=>setOpen(true)}

>

<MenuIcon/>

</IconButton>



</Toolbar>


</AppBar>






<Drawer

anchor="right"

open={open}

onClose={()=>setOpen(false)}

>


<List

sx={{

width:250

}}

>


{

menu.map(item=>(


<ListItemButton

key={item.label}

component="a"

href={item.href}

onClick={()=>setOpen(false)}

>


<ListItemText

primary={item.label}

/>


</ListItemButton>


))

}



<ListItemButton

component="a"

href="https://wa.me/5518997816083"

target="_blank"

>


<ListItemText

primary="Agendar"

/>


</ListItemButton>



</List>


</Drawer>



</>

  );

}


export default Navbar;