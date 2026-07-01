const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
    res.render("mascotas", {
        arrayMascotas:[
            {id: 'jsjsadjasd', nombre:'max', descripcion:'max descripcion'},
            {id: 'asdadada', nombre:'rex', descripcion:'rex descripcion'},

        ]
    })

})


module.exports = router;