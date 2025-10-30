const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 8081;
const pathFile = "./livros.json";

app.use(express.json());



app.post("/livros", (req, res) => {
    try {

        const { titulo, autor, anoPublicado, qtdExemplares } = req.body;

        if (titulo == "" || titulo == undefined || autor == "" || autor == undefined || anoPublicado == "" || anoPublicado == undefined || isNaN(anoPublicado) || qtdExemplares == "" || qtdExemplares == undefined || isNaN(qtdExemplares)) {
            res.status(400).json({ error: "Dados incorretos" })
        }

        const livro = {
            titulo: titulo,
            autor: autor,
            anoPublicado: anoPublicado,
            qtdExemplares: qtdExemplares
        }

        const data = fs.readFileSync(pathFile, "utf-8"); 

        const livros = JSON.parse(data); 

        livros.push(livro); 

        fs.writeFileSync(pathFile, JSON.stringify(livros, null, 4));

        res.status(201).json({
            message: "Produto cadastrado com sucesso",
            livro: livro
        })


    } catch (error) {

        console.error(`Error  de servidor: ${error}`)
        res.status(500).json({ error: `Erro no servidor para cadastrar o livro` })

    }
})




app.get("/livros", (req, res)=>{
    try {

        const { tituloLivro } = req.query;

        const data = fs.readFileSync(pathFile, "utf-8");
        let livros = JSON.parse(data)

        if (tituloLivro){
            livros = livros.filter(livro => livro.titulo.toLowerCase()
            .includes(tituloLivro.toLowerCase()));
        }

        res.status(200).json(livros)

    } catch (error) {
        console.error(`Erro ao ler o arquivo JSON: ${PORT}`)
        res.status(500).json({error: `Erro ao consultar o livro`})
    }
})

app.listen(PORT, () => {
    console.log(`O servidor está rodando em http://localhost:${PORT}`)
})