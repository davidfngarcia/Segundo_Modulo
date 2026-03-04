function contenido (index){
  const img = document.getElementById('fullScreen-img');
  const imagen = document.getElementById('fullScreen-imagen');
  const titulo = document.getElementById('titulo');
  const descripcion = document.getElementById('descripcion');
  if (index === -1){
    img.style.display = 'none';
    document.body.style.overflow = 'hidden';
  }else{
    const imagenes =[
      {src:"https://png.pngtree.com/background/20230425/original/pngtree-cosmos-flowers-wallpaper-hd-picture-image_2476985.jpg", titulo: "Titulo 1" , descripcion: "Descripcion 1" },
      {src:"https://media.istockphoto.com/id/2166773378/es/foto/autumn-on-lake-gosau-in-salzkammergut-austria.jpg?s=612x612&w=0&k=20&c=qXYzZkmV6xS6aqeJtaKlPoj-hrMXmrnJ3dWBQWY-GAI=", titulo : "Titulo 2" , descripcion: "Descripcion 2"},
      {src:"https://thumbs.dreamstime.com/b/flor-rosa-de-loto-en-agua-brillando-la-luz-luna-suave-ilustraci%C3%B3n-cuento-hadas-el-estilo-las-acuarelas-tranquila-escena-del-385587326.jpg", titulo :"Titulo 3" , descripcion: "Descripcion 3"},
      {src:"https://rubenvdj.wordpress.com/wp-content/uploads/2008/08/luna-paisajes-wallpapers-33.jpg", titulo : "Titulo 4" , descripcion: "Descripcion 4"}
      
    ]
    imagen.src= imagenes[index-1].src;
    titulo.textContent = imagenes[index-1].titulo;
    descripcion.textContent = imagenes[index-1].descripcion;
    img.style.display = 'flex';
    document.body.style.overflow = 'hidden';
    
  }
}

