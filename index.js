import express from 'express';

const host = '0.0.0.0';
const porta = 3500;

const app = express();
var listafornecedor=[];
let usuarioLogado = false; 

app.use(express.urlencoded({extended:true}));

app.get('/', (req, res) => {
    res.write(`
         <html lang="pt-br">
            <head>
                <meta charset = "UTF-8">
                <title>MENU DO SISTEMA</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
            </head>
            <body>`);
    res.write(`
            <nav class="navbar navbar-expand-lg bg-body-tertiary">
                <div class="container-fluid">
                    <a class="navbar-brand" href="/menu">MENU</a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span class="navbar-toggler-icon"></span>
                     </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">   
                    
                        <li class="nav-item">
                            <a class="nav-link" href="/home">HOME</a>
                        </li> 
                        
                         <li class="nav-item">
                            <a class="nav-link" href="/login">LOGIN</a>
                        </li>   
                        <li class="nav-item dropdown">
                            <a class="nav-link dropdown-toggle" href="fornecedor" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                CADASTRO
                            </a>
                            <ul class="dropdown-menu">
                                <li><a class="dropdown-item" href="/fornecedor">Cadastrar Fornecedor</a></li>
                                <li><hr class="dropdown-divider"></li>
                                <li><a class="dropdown-item" href="/listafornecedor">Listar Fornecedores</a></li>    
                            </ul>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="/logout">LOGOUT</a>
                        </li>   
                    </ul>
                </div>
            </div>
            </nav>
        `);    

    res.write(`
            </body>
                <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
            </html> `);    
   
    res.end();
});

app.get('/home', (req, res) => {
    res.write(`
         <html lang="pt-br">
            <head>
                <meta charset = "UTF-8">
                <title>Pagina Inicial</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
            </head>
            <body>`);
    res.write(`
            <nav class="navbar navbar-expand-lg bg-body-tertiary">
                <div class="container-fluid">
                    <a class="navbar-brand" href="/menu">MENU</a>
                        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span class="navbar-toggler-icon"></span>
                        </button>
                    <div class="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">   
                    
                         <li class="nav-item">
                            <a class="nav-link" href="/home">HOME</a>
                        </li> 
                        
                         <li class="nav-item">
                            <a class="nav-link" href="/login">LOGIN</a>
                        </li>   
                        <li class="nav-item dropdown">
                                <a class="nav-link dropdown-toggle" href="fornecedor" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    CADASTRO
                                </a>
                                    <ul class="dropdown-menu">
                                        <li><a class="dropdown-item" href="/fornecedor">Cadastrar Fornecedor</a></li>
                                        <li><hr class="dropdown-divider"></li>
                                        <li><a class="dropdown-item" href="/listafornecedor">Listar Fornecedores</a></li>    
                                    </ul>
                        </li>
                        <li class="nav-item">
                            <a class="nav-link" href="/logout">LOGOUT</a>
                        </li>   
                    </ul>
                </div>
            </div>
            </nav>
        `);    

    res.write(`
            </body>
                <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
            </html> `);    
   
    res.end();
});

app.get('/fornecedor', (req, res) => {
    res.write(`
        <html lang="pt-br">
            <head>
                <meta charset = "UTF-8">
                <title>Formulário de Fornecedor</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
            </head>
            <body> 
                <div class = "container mt-5"> 
                    <form method="POST" action="/fornecedor" class="row g-3">        
                            <legend><h3>
                                Cadastro de Fornecedor:</h3>
                            </legend>
                        <div class="col-md-6">
                            <label for="inputCnpj" class="form-label">CNPJ</label>
                            <input type="text" class="form-control" id="cnpj" name="cnpj">
                        </div>
                        <div class="col-md-6">
                            <label for="inputRazaoSocial" class="form-label">Razão Social</label>
                            <input type="text" class="form-control" id="razao" name="razao">
                        </div>
                        <div class="col-md-6">
                            <label for="inputfantasia" class="form-label">Nome Fantasia</label>
                            <input type="text" class="form-control" id="fantasia" name="fantasia">
                        </div>
                        <div class="col-12">
                            <label for="inputAddress" class="form-label">Endereço</label>
                            <input type="text" class="form-control" id="endereco" name="endereco">
                        </div>
                        <div class="col-md-6">
                            <label for="inputCity" class="form-label">Cidade</label>
                            <input type="text" class="form-control" id="cidade" name="cidade">
                        </div>
                        <div class="col-md-4">
                            <label for="inputState" class="form-label">UF</label>
                            <select id="estado" class="form-select" name="estado">
                                <option selected>Escolha</option>
                                    <option value="AC">Acre</option>
                                    <option value="AL">Alagoas</option>
                                    <option value="AP">Amapá</option>
                                    <option value="AM">Amazonas</option>
                                    <option value="BA">Bahia</option>
                                    <option value="CE">Ceará</option>
                                    <option value="DF">Distrito Federal</option>
                                    <option value="ES">Espírito Santo</option>
                                    <option value="GO">Goiás</option>
                                    <option value="MA">Maranhão</option>
                                    <option value="MT">Mato Grosso</option>
                                    <option value="MS">Mato Grosso do Sul</option>
                                    <option value="MG">Minas Gerais</option>
                                    <option value="PA">Pará</option>
                                    <option value="PB">Paraíba</option>
                                    <option value="PR">Paraná</option>
                                    <option value="PE">Pernambuco</option>
                                    <option value="PI">Piauí</option>
                                    <option value="RJ">Rio de Janeiro</option>
                                    <option value="RN">Rio Grande do Norte</option>
                                    <option value="RS">Rio Grande do Sul</option>
                                    <option value="RO">Rondônia</option>
                                    <option value="RR">Roraima</option>
                                    <option value="SC">Santa Catarina</option>
                                    <option value="SP">São Paulo</option>
                                    <option value="SE">Sergipe</option>
                                    <option value="TO">Tocantins</option>
                            </select>
                        </div>
                        <div class="col-md-2">
                            <label for="inputZip" class="form-label">Cep</label>
                            <input type="text" class="form-control" id="cep" placeholder="9999-999" name="cep">
                        </div>
                        <div class="col-md-6">
                            <label for="email" class="form-label">EMAIL</label>
                            <input type="email" class="form-control" id="email" name="email" placeholder="Digite seu e-mail">
                        </div>

                        <div class="col-md-6">
                            <label for="telefone" class="form-label">TELEFONE</label>
                            <input type="tel" class="form-control" id="telefone" name="telefone" placeholder="(99)99999-9999">
                        </div>
                        
                        <div class="col-12">
                            <button type="submit" class="btn btn-primary">Cadastrar Fornecedor</button>
                        </div>
                    </form>
               </div> 
               
            </body>
             <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
        </html>     
        `);
    res.end();

});
app.post("/fornecedor", (requisicao, resposta) => {

    const cnpj=requisicao.body.cnpj;
    const razao=requisicao.body.razao;
    const fantasia=requisicao.body.fantasia;
    const endereco=requisicao.body.endereco;
    const cidade = requisicao.body.cidade;
    const estado=requisicao.body.estado;
    const cep=requisicao.body.cep;
    const email=requisicao.body.email;
    const telefone =requisicao.body.telefone;
       
    if(!cnpj || !razao || !fantasia || !endereco || !cidade || !estado || !cep || !email || !telefone) {
         let html= `  
            <html lang="pt-br">
                <head>
                    <meta charset = "UTF-8">
                    <title>Formulário de Fornecedor</title>
                    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
                </head>
                <body> 
                    <div class = "container mt-5"> 
                        <form method="POST" action="/fornecedor" class="row g-3">        
                                <legend><h3>
                                    Cadastro de Fornecedor:</h3>
                                </legend>
                            <div class="col-md-6">
                                <label for="inputCnpj" class="form-label">CNPJ</label>
                                <input type="text" class="form-control" id="cnpj" name="cnpj" value="${cnpj}">`;
                                if(!cnpj){
                                    html+= `<div class="alert alert-danger" role="alert">
                                                Por Favor, insira os dados do CNPJ!
                                            </div>`;
                                }
                                html+= `
                            </div>
                            <div class="col-md-6">
                                <label for="inputRazaoSocial" class="form-label">Razão Social</label>
                                <input type="text" class="form-control" id="razao" name="razao" value="${razao}">`;

                            if(!razao){
                                html+= `<div class="alert alert-danger" role="alert">
                                            Por Favor, insira os dados da Razão Social!
                                        </div>`;
                            } 
                            html+=`
                            </div>
                            <div class="col-md-6">
                                <label for="inputfantasia" class="form-label">Nome Fantasia</label>
                                <input type="text" class="form-control" id="fantasia" name="fantasia" value="${fantasia}">`;

                                if(!fantasia){
                                html+= `<div class="alert alert-danger" role="alert">
                                            Por Favor, insira os dados do Nome Fantasia!
                                        </div>`;
                                }
                                html+=`
                            </div>
                        
                            <div class="col-12">
                                <label for="inputAddress" class="form-label">Endereço</label>
                                <input type="text" class="form-control" id="endereco" name="endereco" value="${endereco}">`;

                                if(!endereco){
                                    html+= `<div class="alert alert-danger" role="alert">
                                            Por Favor, insira os dados do Endereço!
                                        </div>`;
                                }
                                html+=`
                            </div>
                            <div class="col-md-6">
                                <label for="inputCity" class="form-label">Cidade</label>
                                <input type="text" class="form-control" id="cidade" name="cidade" value="${cidade}">`;

                                if(!cidade){
                                    html+= `<div class="alert alert-danger" role="alert">
                                            Por Favor, insira os dados da Cidade!
                                        </div>`;
                                }
                                html+=`
                            </div>
                            <div class="col-md-4">
                                <label for="inputState" class="form-label">UF</label>
                                <select id="estado" class="form-select" name="estado">`;
                                    if (!estado){
                                    html +=`
                                        <option value="" selected>Escolha</option>
                                        `;
                                    }
                                    else{
                                        html +=`
                                        <option value="">Escolha</option>
                                        `;
                                    }
                                    if(estado=="AC"){
                                        html +=` <option value="AC" selected>Acre</option>`
                                    }
                                    else{
                                        html +=` <option value="AC">Acre</option>`
                                    }
                                    if(estado=="AL"){
                                        html +=` <option value="AL" selected>Alagoas</option>`
                                    }
                                    else{
                                        html +=` <option value="AL">Alagoas</option>`
                                    }
                                    if(estado=="AP"){
                                        html +=` <option value="AP" selected>Amapá</option>`
                                    }
                                    else{
                                        html +=` <option value="AP">Amapá</option>`
                                    }   
                                    if(estado=="AM"){
                                        html +=` <option value="AM" selected>Amazonas</option>`
                                    }
                                    else{
                                        html +=` <option value="AM">Amazonas</option>`
                                    }   
                                    if(estado=="BA"){
                                        html +=` <option value="BA" selected>Bahia</option>`
                                    }
                                    else{
                                        html +=` <option value="BA">Bahia</option>`
                                    }     
                                    if(estado=="CE"){
                                        html +=` <option value="CE" selected>Ceará</option>`
                                    }
                                    else{
                                        html +=` <option value="CE">Ceará</option>`
                                    }     
                                    if(estado=="DF"){
                                        html +=` <option value="DF" selected>Distrito Federal</option>`
                                    }
                                    else{
                                        html +=` <option value="DF">Distrito Federal</option>`
                                    }       
                                    if(estado=="ES"){
                                        html +=` <option value="ES" selected>Espírito Santo</option>`
                                    }
                                    else{
                                        html +=` <option value="ES">Espírito Santo</option>`
                                    }        
                                        
                                    if(estado=="GO"){
                                        html +=` <option value="GO" selected>Goiás</option>`
                                    }
                                    else{
                                        html +=` <option value="GO">Goiás</option>`
                                    }       
                                    
                                    if(estado=="MA"){
                                        html +=` <option value="MA" selected>Maranhão</option>`
                                    }
                                    else{
                                        html +=` <option value="MA">Maranhão</option>`
                                    }    
                                        
                                    if(estado=="MT"){
                                        html +=` <option value="MT" selected>Mato Grosso</option>`
                                    }
                                    else{
                                        html +=` <option value="MT">Mato Grosso</option>`
                                    }        
                                    if(estado=="MS"){
                                        html +=` <option value="MS" selected>Mato Grosso do Sul</option>`
                                    }
                                    else{
                                        html +=` <option value="MS">Mato Grosso do Sul</option>`
                                    }      
                                    if(estado=="MG"){
                                        html +=` <option value="MG" selected>Minas Gerais</option>`
                                    }
                                    else{
                                        html +=` <option value="MG">Minas Gerais</option>`
                                    }
                                    if(estado=="PA"){
                                        html +=` <option value="PA" selected>Pará</option>`
                                    }
                                    else{
                                        html +=` <option value="PA">Pará</option>`
                                    }    
                                    if(estado=="PB"){
                                        html +=` <option value="PB" selected>Paraíba</option>`
                                    }
                                    else{
                                        html +=` <option value="PB">Paraíba</option>`
                                    }        
                                    if(estado=="PR"){
                                        html +=` <option value="PR" selected>Paraná</option>`
                                    }
                                    else{
                                        html +=` <option value="PR">Paraná</option>`
                                    }        
                                    if(estado=="PE"){
                                        html +=` <option value="PE" selected>Pernambuco</option>`
                                    }
                                    else{
                                        html +=` <option value="PE">Pernambuco</option>`
                                    }     
                                    if(estado=="PI"){
                                        html +=` <option value="PI" selected>Piauí</option>`
                                    }
                                    else{
                                        html +=` <option value="PI">Piauí</option>`
                                    }        
                                    if(estado=="RJ"){
                                        html +=` <option value="RJ" selected>Rio de Janeiro</option>`
                                    }
                                    else{
                                        html +=`<option value="RJ">Rio de Janeiro</option>`
                                    }     
                                    if(estado=="RN"){
                                        html +=` <option value="RN" selected>Rio Grande do Norte</option>`
                                    }
                                    else{
                                        html +=`<option value="RN">Rio Grande do Norte</option>`
                                    }       
                                    if(estado=="RS"){
                                        html +=` <option value="RS" selected>Rio Grande do Sul</option>`
                                    }
                                    else{
                                        html +=`<option value="RS">Rio Grande do Sul</option>`
                                    }     
                                    if(estado=="RO"){
                                        html +=` <option value="RO" selected>Rondônia</option>`
                                    }
                                    else{
                                        html +=`<option value="RO">Rondônia</option>`
                                    }     
                                    if(estado=="RR"){
                                        html +=` <option value="RR" selected>Roraima</option>`
                                    }
                                    else{
                                        html +=`<option value="RR">Roraima</option>`
                                    }    
                                    if(estado=="SC"){
                                        html +=` <option value="SC" selected>Santa Catarina</option>`
                                    }
                                    else{
                                        html +=`<option value="SC">Santa Catarina</option>`
                                    }    
                                    if(estado=="SP"){
                                        html +=` <option value="SP" selected>São Paulo</option>`
                                    }
                                    else{
                                        html +=`<option value="SP">São Paulo</option>`
                                    }   
                                    if(estado=="SE"){
                                        html +=` <option value="SE" selected>Sergipe</option>`
                                    }
                                    else{
                                        html +=`<option value="SE">Sergipe</option>`
                                    }     
                                    if(estado=="TO"){
                                        html +=` <option value="TO" selected>Tocantins</option>`
                                    }
                                    else{
                                        html +=`<option value="TO">Tocantins</option>`
                                    }     
                                    html +=`   
                                </select>`;
                                if(!estado){
                                    html+= `<div class="alert alert-danger" role="alert">
                                            Por Favor, Selecione um Estado!
                                        </div>`;
                                }
                                html+=`
                            </div>
                            <div class="col-md-2">
                                <label for="inputZip" class="form-label">Cep</label>
                                <input type="text" class="form-control" id="cep" placeholder="9999-999" name="cep" value="${cep}">`;
                                if(!cep){
                                    html+= `<div class="alert alert-danger" role="alert">
                                            Por Favor, insira os dados do Cep!
                                        </div>`;
                                }
                                html+=`
                            </div>

                            <div class="col-md-6">
                                <label for="email" class="form-label">EMAIL</label>
                                <input type="email" class="form-control" id="email" name="email" placeholder="Digite seu e-mail" value="${email}">`;
                                    if(!email){
                                        html+= `<div class="alert alert-danger" role="alert">
                                                Por Favor, insira os dados do Email!
                                            </div>`;
                                    }
                                    html+=`
                            </div>

                            <div class="col-md-6">
                                <label for="telefone" class="form-label">TELEFONE</label>
                                <input type="tel" class="form-control" id="telefone" name="telefone" placeholder="(99)99999-9999" value="${telefone}">`;
                                    if(!telefone){
                                    html+= `<div class="alert alert-danger" role="alert">
                                            Por Favor, insira os dados dao Telefone!
                                        </div>`;
                                }
                                html+=`
                            </div>
                            <div class="col-12">
                                <button type="submit" class="btn btn-primary">Cadastrar Fornecedor</button>
                            </div>
                    </form>
                </div> 
                
             </body>
                <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
            </html>`;
                 
            resposta.write(html);
            resposta.end();
    }
    else {
            listafornecedor.push(
                    {
                        "cnpj":cnpj,
                        "razao":razao,
                        "fantasia": fantasia,
                        "endereco":endereco,
                        "cidade":cidade,
                        "estado":estado,
                        "cep":cep,
                        "email":email,
                        "telefone":telefone
                    }
                );
                resposta.redirect("/listafornecedor");     
     }
    
});
app.get("/listafornecedor", (requisicao, resposta) => {
    resposta.write(`
         <html lang="pt-br">
            <head>
                <meta charset = "UTF-8">
                <title>Lista de Fornecedor</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
            </head>
            <body>
                <div class = "container mt-5"> 
                    <table class="table table-success table-striped">
                        <thead>
                            <tr>
                                <th scope="col">N.</th>
                                <th scope="col">CNPJ</th>
                                <th scope="col">Razão Social</th>
                                <th scope="col">Nome Fantasia</th>
                                <th scope="col">Endereço</th>
                                <th scope="col">Cidade</th>
                                <th scope="col">Estado</th>
                                <th scope="col">Cep</th>
                                <th scope="col">Email</th>
                                <th scope="col">Telefone</th>
                            </tr>
                        </thead>
                        <tbody>
    `);
                            for(let i=0;i<listafornecedor.length;i++){
                                const fornecedor =listafornecedor[i];
                                resposta.write(`
                                    <tr>
                                        <td>${i+1}</td>
                                        <td>${fornecedor.cnpj}</td>
                                        <td>${fornecedor.razao}</td>
                                        <td>${fornecedor.fantasia}</td>
                                        <td>${fornecedor.endereco}</td>
                                        <td>${fornecedor.cidade}</td>
                                        <td>${fornecedor.estado}</td>
                                        <td>${fornecedor.cep}</td>
                                        <td>${fornecedor.email}</td>
                                        <td>${fornecedor.telefone}</td>
                                    </tr>
                                    `)
                            }
                        resposta.write(`    </tbody>
                                        </table>
                                        <a href="/fornecedor" class="btn btn-primary">Adicionar Cadastro</a>
                                    </div>     
            </body>
             <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js" integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI" crossorigin="anonymous"></script>
        </html>    
    `);
    resposta.end();
});

app.get("/login",(requisicao,resposta) => {

resposta.write(`
<html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <title>Página de Login</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
    <body>
        <div class="container mt-5 w-50">
        <h3>Login do Sistema</h3>
        <form action="/login" method="POST">

        <div class="mb-3">
            <label class="form-label">Email</label>
            <input type="email" name="email" class="form-control" placeholder="email@email.com">
        </div>

        <div class="mb-3">
            <label class="form-label">Senha</label>
            <input type="password" name="senha" class="form-control" placeholder="****">
        </div>

        <button type="submit" class="btn btn-primary">
            ENTRAR
        </button>
        </form>
        </div>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
    </body>
    </html>
`);

resposta.end();

});

app.post("/login", (requisicao, resposta) => {

const email = requisicao.body.email;
const senha = requisicao.body.senha;

const emailcorreto = "senha@email.com";
const senhacorreta = "123";

let mensagem="";

if(email === emailcorreto && senha === senhacorreta){

    usuarioLogado = true;

    mensagem = `
        <div class="alert alert-success" role="alert">
            Login realizado com sucesso!
        </div>
        <a href="/" class="btn btn-primary">Ir para o Menu</a>
    `;
}
else{

    mensagem = `

    <div class="alert alert-danger" role="alert">
        Email ou senha inválidos!
    </div>
     <a href="/login" class="btn btn-warning">
        Tentar novamente
    </a>
    `;
}

resposta.write(`
<html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <title>Página de Login</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
    <body>  
        <div class="container mt-5">
    <h3>Página de Login</h3>

    ${mensagem}

    </div>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
    </body>

</html>
`);

resposta.end();

});

app.get("/logout",(req,res)=>{

res.write(`
<html lang="pt-br">
    <head>
        <meta charset="UTF-8">
            <title>Confirmação de Logout</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
    </head>
    <body>
        <div class="container mt-5">
                <h3>Confirmação</h3>

                <div class="alert alert-warning" role="alert">
                    Deseja realmente sair do sistema?
                </div>
                <a href="/confirmar-logout" class="btn btn-danger">
                SAIR
            </a>
            <a href="/" class="btn btn-secondary">
                CANCELAR
            </a>
        </div>

        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
    </body>
</html>
`);

res.end();

});

app.listen(porta, host, () => {
    console.log(`Servidor rodando em http://${host}:${porta}`);
});
