const carsdata = [
    {
        titulo: 'Aprendiendo Destructuración',
        imagen: 'https://img.freepik.com/foto-gratis/vista-posterior-programador-trabajando-toda-noche_1098-18697.jpg?w=360',
        descripcion: 'es una expresión de JavaScript que permite desempacar valores de arreglos o propiedades de objetos en distintas variables.',
    },
    {
        titulo: 'TypeScript',
        imagen: 'https://cdn.prod.website-files.com/5be365b4ae1f663f89c67b33/6283f13d4742a293da729ee6_typescript-javascript-blog-header.webp',
        descripcion: 'lenguaje de programación de tipado estático, desarrollado por Microsoft, que actúa como un superconjunto de JavaScript, añadiendo características como tipos, interfaces y herramientas para la programación .',
    },
    {
        titulo: 'HTML',
        imagen: 'https://nestify.io/wp-content/uploads/2023/09/programming-background-collage-1.jpg',
        descripcion: 'lenguaje estándar utilizado para crear y estructurar el contenido de las páginas web. No es un lenguaje de programación tradicional, sino un lenguaje de marcado que usa "etiquetas" .',
    },
    {
        titulo: 'JavaScript',
        imagen: 'https://niaxus.com/wp-content/uploads/2025/06/vrchyzq6javascript_1705438000.png',
        descripcion: 'lenguaje de programación esencial para la web que permite crear contenido dinámico e interactivo en páginas web, controlar multimedia y animaciones, y validar formularios.',
    },
    {
        titulo: 'Python',
        imagen: 'https://cdn.sanity.io/images/o0o2tn5x/production/dcc3836d6d5a0fdfd82e087dc872c1754caefb63-2400x1350.png',
        descripcion: 'lenguaje de programación ampliamente utilizado en las aplicaciones web, el desarrollo de software, la ciencia de datos y el machine learning (ML).',
    },
    {
        titulo: 'Tailwind',
        imagen: 'https://devonblog.com/wp-content/uploads/2022/06/tailwind-thumb.jpg',
        descripcion: 'es un framework CSS de código abierto y "utility-first" que permite diseñar interfaces web de forma rápida y personalizable, utilizando clases predefinidas en el propio HTML .',
    },
]

const createCardHTML = ({ titulo, imagen, descripcion }) => `
    <div class=" bg-white w-90 h-100 rounded-2xl transition duration-100 hover:scale-110 md:w-90 md:h-140 lg:w-90 lg:h-105">
        <img class="rounded-t-xl w-90 h-60" src="${imagen}" alt="${titulo}"/>
        <div>
            <h1 class="font-bold  text-justify flex justify-center items-center my-2 md:text-xl">${titulo}</h1>
            <p class=" flex justify-center items-center text-justify mx-3 text-base md:text-2xl lg:text-base">${descripcion}</p>
        </div>
    </div>
`;
document.getElementById('card-container').innerHTML = carsdata.map(createCardHTML).join('');
