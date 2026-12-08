import type { ImageMetadata } from "astro";
import photo0 from "../assets/personal/1A0D3B30-A798-496D-87C9-77653E9E1BA8_1_105_c.jpeg";
import photo1 from "../assets/personal/2F236B69-66A6-487D-B8F5-E3534B62A6CB_1_105_c.jpeg";
import photo2 from "../assets/personal/39A17010-40B9-417F-A692-BE4923AC4B7E_1_105_c.webp";
import photo3 from "../assets/personal/3C8B32BC-B835-46A3-ADCC-15DE303F944E_1_105_c.jpeg";
import photo4 from "../assets/personal/4062CBE1-610D-48E4-8327-5B97DBF1EA9B_1_105_c.jpeg";
import photo5 from "../assets/personal/48030196-2E6A-4A01-A50E-29A94A8D1F9A_1_102_o.webp";
import photo6 from "../assets/personal/4954D36E-7C05-48B0-891B-D3513CAEE860_1_105_c.webp";
import photo7 from "../assets/personal/57C37CEF-2D3F-4FD7-9EEA-06E97C64B569_1_105_c.webp";
import photo8 from "../assets/personal/5C9B1B60-E9E3-480E-8AA0-FFFE4B03A6F2_1_105_c.jpeg";
import photo9 from "../assets/personal/6AC1F919-3498-4795-A7B2-2647A7CA9D61_1_105_c.jpeg";
import photo10 from "../assets/personal/73B20738-B114-495B-A7FC-FBC07CAB2BF6_1_105_c.webp";
import photo11 from "../assets/personal/76E73128-F5AD-4069-9E86-74F24C64367A_4_5005_c.webp";
import photo12 from "../assets/personal/837C3D2D-D970-4704-A33D-1A41C2504121_1_105_c.webp";
import photo13 from "../assets/personal/8AF7220F-E082-4EE0-9D02-30359CE9F9BD_1_105_c.jpeg";
import photo14 from "../assets/personal/CEE713D3-874B-4AE6-8A5E-FFA7347E0F93_1_105_c.webp";
import photo15 from "../assets/personal/DEC02BAC-BAF6-43E6-91DE-E53A73F16B64_1_105_c.webp";

interface PersonalPhoto {
  image: ImageMetadata;
  caption: string;
  alt: string;
  wide?: boolean;
}

// El orden de esta lista es el orden del álbum.
export const personalPhotos: PersonalPhoto[] = [
  {
    image: photo0,
    caption: "Una pausa frente al hielo",
    alt: "José sentado frente a un glaciar y un lago entre montañas",
    wide: true,
  },
  {
    image: photo1,
    caption: "Un paso a la vez",
    alt: "José ascendiendo por una ladera nevada",
  },
  {
    image: photo2,
    caption: "La mejor parte: la compañía",
    alt: "Grupo de amigos en una cumbre con una bandera chilena",
  },
  {
    image: photo3,
    caption: "Una noche allá arriba",
    alt: "Carpas iluminadas bajo un cielo estrellado",
  },
  {
    image: photo4,
    caption: "Un encuentro de otro tamaño",
    alt: "José con chaqueta roja junto a una escultura de un milodón",
  },
  {
    image: photo5,
    caption: "Cuando se apaga el día",
    alt: "Cielo nocturno sobre la silueta de una montaña",
  },
  {
    image: photo6,
    caption: "Seguir el sendero",
    alt: "José recorriendo un sendero verde entre montañas",
    wide: true,
  },
  {
    image: photo7,
    caption: "Mirar un poco más lejos",
    alt: "José con bastones de trekking ante un paisaje de montañas",
  },
  {
    image: photo8,
    caption: "¿Y ahora, hacia dónde?",
    alt: "Señales de destinos en un cruce de senderos",
  },
  {
    image: photo9,
    caption: "Cambiar de perspectiva",
    alt: "José sobre una roca frente a un valle y montañas nevadas",
  },
  {
    image: photo10,
    caption: "Un alto para la foto",
    alt: "José con camiseta naranja frente a una montaña",
  },
  {
    image: photo11,
    caption: "Quedarse hasta el atardecer",
    alt: "Sol sobre el horizonte del mar al atardecer",
    wide: true,
  },
  {
    image: photo12,
    caption: "Mejor si vamos juntos",
    alt: "Grupo caminando sobre la nieve bajo un cielo azul",
  },
  {
    image: photo13,
    caption: "La luz del último tramo",
    alt: "José en una ladera nevada con luz de atardecer",
  },
  {
    image: photo14,
    caption: "Arriba, todo se ve distinto",
    alt: "José en una cumbre nevada con montañas al fondo",
  },
  {
    image: photo15,
    caption: "Un recuerdo en la cumbre",
    alt: "Grupo de excursionistas junto a una cruz en una cumbre nevada",
  },
];
