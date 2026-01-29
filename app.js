import express from "express";
import perguntas from "./models/Perguntas.js";
import resposta from "./models/Resposta.js"
import { where } from "sequelize";

const app = express()

app.set("view engine", "ejs"); //Configurando para rodar o motor ejs no servidor ssr
app.use(express.static("public")); //Aqui indico onde  vai ficar os arquivos estáticos, css, img e js do front

app.use(express.urlencoded({ extended: true })); //Decodifica os dados enviados via url
app.use(express.json());
await perguntas.sync();
await resposta.sync()

app.get("/", (req, res) => {
    perguntas
        .findAll({ raw: true, order: [["id", "DESC"]] })
        .then((perguntas) => {
        res.render("index", {
            //passa a variavel que contem os dados para a view
            perguntas: perguntas,
        });
        });
});

app.get("/perguntas", (req, res) => {
    res.render("perguntas");
});
app.post("/salvarPerguntas", (req, res) => {
    let titulo = req.body.titulo;
    let descricao = req.body.descricao;
    
        perguntas.create({
        //insere os dados na tabela
        titulo: titulo,
        descricao: descricao,
        })
        .then(() => {
        res.redirect("/");
        });
});
app.get("/resposta/:id", (req, res) =>{
    let id = req.params.id
    perguntas.findOne({
        where:{id: id}
    }).then(pergunta =>{
        if(!pergunta){
            return res.redirect("/")
            
        }else{
            res.render("resposta", {
                pergunta:pergunta
            })
        }
    }
    )

})
app.post("/salvarResposta", (req, res) => {
    let idPergunta = req.body.idPergunta
    let respostaPergunta = req.body.resposta
    resposta.create({
        corpo: respostaPergunta,
        perguntaId:idPergunta,

    }).then(() => {
        res.redirect(`/respostas/${idPergunta}`)
    })
})
app.get("/respostas/:id", (req, res) => {
    const id = req.params.id;

    perguntas.findOne({
        where: { id }
    }).then(pergunta => {

        if (!pergunta) {
            return res.redirect("/");
        }

        resposta.findAll({
            where: { perguntaId: id }
        }).then(respostas => {
            res.render("respostas", {
                pergunta: pergunta,
                respostas: respostas
            });
        });

    });
});


app.listen(8000);
