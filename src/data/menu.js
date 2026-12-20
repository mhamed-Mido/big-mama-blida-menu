import PizzaImage from "../assets/pizza.png";
import BurgerImage from "../assets/burger.png";
import ShawarmaImage from "../assets/shawarma.png";
import TacosImage from "../assets/tacos.png";



const menu = [
  {
    id: 1,
    name: "Pizza",
    image: PizzaImage,
    items: [
      {
        id: 1,
        name: "Margherita",
        description: "...",
        price: 
        {
            small:400,
            medium:600,
            mega:1200
        }
      },
      {
        id: 2,
        name: "Chicken",
        description: "...",
        price: 
        {
            small:600,
            medium:800,
            mega:1500
        }
      },
      {
        id: 3,
        name: "Meat",
        description: "...",
        price: 
        {
            small:600,
            medium:800,
            mega:1500
        }
      },
      {
        id: 4,
        name: "4 Seasons",
        description: "...",
        price: 
        {
            small:800,
            medium:1000,
            mega:2000
        }
      },
      {
        id: 5,
        name: "Mix",
        description: "...",
        price: 
        {
            small:700,
            medium:900,
            mega:1800
        }
      },
    ]
  },
  {
    id: 2,
    name: "Burgers",
    image: BurgerImage,
    items: [
      {
        id: 1,
        name: "Classic",
        description: "...",
        price: 
        {
            medium:350,
        }
      },
      {
        id: 2,
        name: "BBQ",
        description: "...",
        price: 
        {
            medium:350,
        }
      },
      {
        id: 3,
        name: "Chicken",
        description: "...",
        price: 
        {
            medium:400,
        }
      },
      {
        id: 4,
        name: "Indian",
        description: "...",
        price: 
        {
            medium:350,
        }
      },
    ]
  },
  {
    id: 3,
    name: "Shawarma" ,
    image: ShawarmaImage,
    items: [
      {
        id: 1,
        name: "Kiri",
        description: "...",
        price: 
        {
            medium:350,
            big:500
        }
      },
      {
        id: 2,
        name: "Chicken",
        description: "...",
        price: 
        {
            medium:350,
            big:400
        }
      },
      
    ]
  },
  {
    id: 4,
    name: "Tacos",
    image: TacosImage,
    items: [
      {
        id: 1,
        name: "Indian",
        description: "...",
        price: 
        {
            medium:550,
            big:750,
            mega:1800
        }
      },
      {
        id: 2,
        name: "Chicken",
        description: "...",
        price: 
        {
            medium:550,
            big:750,
            mega:1800
        }
      },
      {
        id: 3,
        name: "Meat",
        description: "...",
        price: 
        {
            medium:550,
            big:750,
            mega:1800
        }
      },
      {
        id: 4,
        name: "Mix",
        description: "...",
        price: 
        {
            medium:600,
            big:900,
            mega:2000
        }
      },
    ]
  }
];

export default menu;