const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");
const caminhoDocJson = "./livros.json";

app.use(express.json());

if (!fs.existsSync(caminhoDocJson)) {
fs.writeFileSync(caminhoDocJson, `[]`);
}

app.post("/livros", (req, res) => { 
    try {
        const { tituloLivro, autor, anoPublicacao, estoque } = req.body;
        if (estoque=== undefined || tituloLivro === undefined || autor === undefined || anoPublicacao === undefined){
            return res.status(400).json({mensagem: "Informe todos os dados do livro!"});
        }
        const livro = {
            "tituloLivro": tituloLivro,
            "autor": autor,
            "anoPublicacao": anoPublicacao,
            "estoque": estoque
        };

        const data = fs.readFileSync(caminhoDocJson, "utf-8");
        const livros = JSON.parse(data); 

       
        livros.push(livro);

        fs.writeFileSync(caminhoDocJson, JSON.stringify(livros, null, 4));

        res.status(201).json({
        
            mensagem: "Livro cadastrado com sucesso",
            livro: livro
        });
    } catch (error) {
        console.log("Erro ao cadastrar livro", error);
        res.status(500).json({ erro: "Erro interno servidor ao cadastrar livro" });
    }

}); 




    app.get("/livros", (req, res)=>{
        try {
            const data = fs.readFileSync(caminhoDocJson, "utf-8");
            const livros = JSON.parse(data);

            res.status(200).json(livros);
        } catch(error){
            console.log("Erro ao listar livros.", error);
            res.status(500).json({ erro: "Erro ao buscar livros"});
        }
    });
   
app.listen(PORT, () => {
    console.log(`Servidor rodando em: http://localhost:${PORT}`); 
});