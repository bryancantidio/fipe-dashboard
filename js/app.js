const API_URL = "https://parallelum.com.br/fipe/api/v1/carros/marcas";

const marca = document.getElementById("marca");
const modelo = document.getElementById("modelo")
const ano = document.getElementById("ano");

const resMarca = document.getElementById("resMarca");
const resModelo = document.getElementById("resModelo");
const resAno = document.getElementById("resAno");
const resValor = document.getElementById("resValor");
const resCombustivel = document.getElementById("resCombustivel");
const resReferencia = document.getElementById("resReferencia");

async function carregarMarcas() {
    try {
        const resposta = await fetch(API_URL);

        const dados = await resposta.json();

        return dados;

    } catch (erro) {
        console.error(erro);
    }

}

async function iniciar() {
    const marcas = await carregarMarcas();
    //console.log(marcas);
    preencherMarcas(marcas);


}




function preencherMarcas(marcas) {
    for (let i = 0; i < marcas.length; i++) {
        const marcaAtual = marcas[i];
        const option = document.createElement("option");
        option.textContent = marcaAtual.nome;
        option.value = marcaAtual.codigo;
        marca.appendChild(option);
    }
}

async function carregarModelos() {
   try{ modelo.disabled = true;
    ano.disabled = true;
    limpaFicha();
    ano.innerHTML = "<option value=>Selecione um ano</option>";
    const idMarca = marca.value;
    const requestModelo = `${API_URL}/${idMarca}/modelos`;

    const resposta = await fetch(requestModelo);
    const dados = await resposta.json();
    modelo.innerHTML = `<option value="">Selecione um modelo</option>`;

    preencherModelos(dados.modelos);
    modelo.disabled = false;
    //console.log(dados);
    }catch (erro){
        console.error(erro);
    }

}



function preencherModelos(modelos) {
    for (let i = 0; i < modelos.length; i++) {
        const modeloAtual = modelos[i];
        const option = document.createElement("option");
        option.textContent = modeloAtual.nome;
        option.value = modeloAtual.codigo;
        modelo.appendChild(option);
    }
}

async function carregarAnos() {
    if(!modelo.value) return;
    try {

        const idModelo = modelo.value;
        const idMarca = marca.value;
        const requestAnos = `${API_URL}/${idMarca}/modelos/${idModelo}/anos`;
        const resposta = await fetch(requestAnos);
        const dados = await resposta.json();
        ano.innerHTML = `<option value="">Selecione um ano</option>`;
        preencherAnos(dados);
        ano.disabled = false;
    } catch (erro) {
        console.error(erro);
    }

}

function preencherAnos(anos) {
    for (let i = 0; i < anos.length; i++) {
        const anoAtual = anos[i];
        const option = document.createElement("option");
        option.textContent = anoAtual.nome;
        option.value = anoAtual.codigo;
        ano.appendChild(option);
    }
}

async function carregarFicha() {
    if(!ano.value) return;
    try {
        limpaFicha();
        const idModelo = modelo.value;
        const idMarca = marca.value;
        const idAno = ano.value;
        const requestAnos = `${API_URL}/${idMarca}/modelos/${idModelo}/anos/${idAno}`;
        const resposta = await fetch(requestAnos);
        const dados = await resposta.json();
        preencherFicha(dados);
        
    } catch (erro) {
        console.error(erro);
    }
}

function limpaFicha() {
    resMarca.textContent = "-";
    resModelo.textContent = "-";
    resAno.textContent = "-";
    resValor.textContent = "-";
    resCombustivel.textContent = "-";
    resReferencia.textContent = "-";
}

function preencherFicha(ficha) {
    resMarca.textContent = `${ficha.Marca}`;
    resModelo.textContent = `${ficha.Modelo}`;
    resAno.textContent = `${ficha.AnoModelo}`;
    resValor.textContent = `${ficha.Valor}`;
    resCombustivel.textContent = `${ficha.Combustivel}`;
    resReferencia.textContent = `${ficha.MesReferencia}`;
}


iniciar();
marca.addEventListener("change", () => {
    carregarModelos();
    limpaFicha();
});
modelo.addEventListener("change", () => {
    limpaFicha();
    carregarAnos();
});
ano.addEventListener("change", carregarFicha);

