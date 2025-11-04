const http = require("http");
const PORT = 3000;

let users = [
    {id: 1, name: "João" },
    {is:2, name: "Maria"}
];

function sendJSON(res, statusCode, data) {
    res.writeHead(statusCode, {"cContent-Type": "application/json"});
    res.end(JSON.stringify(data))
} 
//Criação do servidor web
const server = http.createServer((req, res) =>{
    const  {method, url} = req;

    //Rota raiz
    if (url === '/' && method === "GET"){
        res.writeHead(200, {"content-type": "text/plain"});
        return res.end("Servidor WEB em operação.")
    }

    //Listagem de usuários
    if (url === "/ListUsers"){
        return sendJSON(res, 200, users)
    }
})

//Inicialização do Servidor
server.listen(PORT, ( ) => {
    console.log(`Servidor HTTP rodando na porta ${PORT}`);
    
})