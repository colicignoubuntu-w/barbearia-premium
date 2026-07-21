export interface Service {

  title: string;

  description: string;

  price: string;

  icon: string;

}


export const services: Service[] = [

  {
    title: "Corte Masculino",
    description:
      "Corte moderno ou clássico realizado por profissionais especializados.",
    price: "R$ 45",
    icon: "✂️",
  },


  {
    title: "Barba Premium",
    description:
      "Modelagem completa da barba com toalha quente e acabamento perfeito.",
    price: "R$ 35",
    icon: "🧔",
  },


  {
    title: "Corte + Barba",
    description:
      "O combo completo para renovar seu visual.",
    price: "R$ 70",
    icon: "💈",
  },


  {
    title: "Sobrancelha",
    description:
      "Design masculino para harmonizar o rosto.",
    price: "R$ 20",
    icon: "✨",
  },


  {
    title: "Pigmentação",
    description:
      "Realce natural para barba e cabelo.",
    price: "R$ 50",
    icon: "🔥",
  },


  {
    title: "Hidratação",
    description:
      "Tratamento para manter cabelo e barba saudáveis.",
    price: "R$ 40",
    icon: "🧴",
  },

];
