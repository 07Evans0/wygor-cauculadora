const http = require('http');
const port = 3000;
const {somar, multiplicar, subtrair, dividir} = require('./operacoes_matematicas');
const { SalvarLog, LerLog } = require('./utils');

const server = http.createServer((request, response) => {
    const {method, url} = request;
    
    // --- Rota Ler Log [GET] ---
    if (url === '/logs' && method === 'GET') {
        try {
            const logs = LerLog();
            response.writeHead(200, {"content-type": "application/json"});
            return response.end(JSON.stringify(logs || [])); // Retorna logs ou array vazio
        } catch (e) {
            response.writeHead(500, {"content-type": "text/plain"});
            return response.end(`Erro ao ler logs: ${e.message}`);
        }
    }
    
    // --- Rota Soma [POST] (Como você mandou) ---
    else if (url === '/somar' && method === 'POST') {
        let body = "";
        request.on("data", chunk => (body += chunk));
        request.on("end", () => {
            try{
                // Correção: Fazendo o parse do JSON apenas uma vez
                const {a, b} = JSON.parse(body); 
                let resultado = somar(a, b);

                // Adicionado: Salvando o Log
                SalvarLog({ operacao: 'soma', a, b, resultado });

                //Envia resposta de sucesso
                response.writeHead(200, {"content-type": "text/plain"});
                return response.end(`Detalhes: a = ${a}, b = ${b} e resultado = ${resultado}`);
            } catch(e) {
                //Envia resposta de erro tratada
                response.writeHead(400, {"content-type": "text/plain"});
                return response.end(`Falha ao executar operação: \n ${e}`);
            }
        });
    }

    // --- Rota Subtrair [POST] (Mesma estrutura) ---
    else if (url === '/subtrair' && method === 'POST') {
        let body = "";
        request.on("data", chunk => (body += chunk));
        request.on("end", () => {
            try{
                const {a, b} = JSON.parse(body); 
                let resultado = subtrair(a, b);

                SalvarLog({ operacao: 'subtracao', a, b, resultado });

                response.writeHead(200, {"content-type": "text/plain"});
                return response.end(`Detalhes: a = ${a}, b = ${b} e resultado = ${resultado}`);
            } catch(e) {
                response.writeHead(400, {"content-type": "text/plain"});
                return response.end(`Falha ao executar operação: \n ${e}`);
            }
        });
    }

    // --- Rota Multiplicar [POST] (Mesma estrutura) ---
    else if (url === '/multiplicar' && method === 'POST') {
        let body = "";
        request.on("data", chunk => (body += chunk));
        request.on("end", () => {
            try{
                const {a, b} = JSON.parse(body); 
                let resultado = multiplicar(a, b);

                SalvarLog({ operacao: 'multiplicacao', a, b, resultado });

                response.writeHead(200, {"content-type": "text/plain"});
                return response.end(`Detalhes: a = ${a}, b = ${b} e resultado = ${resultado}`);
            } catch(e) {
                response.writeHead(400, {"content-type": "text/plain"});
                return response.end(`Falha ao executar operação: \n ${e}`);
            }
        });
    }

    // --- Rota Dividir [POST] (Mesma estrutura + checagem) ---
    else if (url === '/dividir' && method === 'POST') {
        let body = "";
        request.on("data", chunk => (body += chunk));
        request.on("end", () => {
            try{
                const {a, b} = JSON.parse(body);

                // Adicionado: Tratamento de divisão por zero
                if (b === 0) {
                    response.writeHead(400, {"content-type": "text/plain"});
                    return response.end(`Falha: Divisão por zero não é permitida.`);
                }
                
                let resultado = dividir(a, b);
                SalvarLog({ operacao: 'divisao', a, b, resultado });

                response.writeHead(200, {"content-type": "text/plain"});
                return response.end(`Detalhes: a = ${a}, b = ${b} e resultado = ${resultado}`);
            } catch(e) {
                response.writeHead(400, {"content-type": "text/plain"});
                return response.end(`Falha ao executar operação: \n ${e}`);
            }
        });
    }
    
    // --- Rota 404 (Default) ---
    else {
        response.writeHead(404, {"content-type": "text/plain"});
        return response.end(`Rota não encontrada: ${method} ${url}`);
    }

});

server.listen(port, () => {
    console.log(`Servidor online na porta ${port}`);
});