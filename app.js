const express = require ('express'); 
const app = express();


const port = 3000;


//motor de plantillas
app.set('view engine', 'ejs');
app.set('views' ,__dirname + '/views');

//Para hacer una carpeta en el publi 
app.use(express.static(__dirname + "/public"));

app.use('/', require('./router/RutasWeb'));

app.use('/mascotas', require('./router/Mascotas'));

app.use((req, res, next ) => {
    res.status(404).render("404",{
        titulo: "404", 
        descripcion: "Titulo del sitio web"
    })

})

app.listen(port, () => {
    console.log('Servidor a su servicio en el puerto', port)
})

