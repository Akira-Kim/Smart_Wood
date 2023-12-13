const express = require("express");
const path = require("path");
const nunjucks = require("nunjucks");

const app = express();

app.use(express.static(path.join(__dirname, "public")));

nunjucks.configure("views", {
    autoescape: true, 
    express: app
});

app.use(express.urlencoded({extended:false}));
app.use(express.json());

// configura rotas
app.get("/", (req, res, next) =>{
    res.render("index.html");
});

app.get("/app", (req, res, next) =>{
    res.render("app.html")
});

app.get("/sobre", (req, res, next) => {
    res.render("sobre.html");
})

// trata rotas inexistentes
app.use((req, res, next) => {
    let error = {
        codigo: 404,
        mensagem: "Página não encontrada."
    };
    next(error);
} );

app.use((error, req, res, next)=>{

    res.json("Ocorreu um erro.");

}); 


module.exports = app;

