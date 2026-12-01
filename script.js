// Central de Utilidades - Projeto Integrador
// Entrega 2: arrays, objetos e funções no Divisor de Despesas.

// Formata valores no padrão monetário brasileiro.
function formatarMoeda(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// Lê um número digitado pelo usuário. Retorna null quando cancelar ou informar algo inválido.
function solicitarNumero(mensagem) {
    const entrada = prompt(mensagem);

    if (entrada === null) {
        return null;
    }

    const numero = Number(entrada.replace(",", "."));

    if (entrada.trim() === "" || !Number.isFinite(numero)) {
        alert("Informe um número válido.");
        return null;
    }

    return numero;
}

// 1. CALCULADORA DE DESCONTOS
function calcularDesconto(preco, percentual) {
    const economia = preco * (percentual / 100);
    const precoFinal = preco - economia;

    return { economia, precoFinal };
}

function calculadoraDescontos() {
    const preco = solicitarNumero("Informe o preço original do produto (R$):");
    if (preco === null) return;

    const desconto = solicitarNumero("Informe o percentual de desconto (%):");
    if (desconto === null) return;

    if (preco <= 0 || desconto < 0 || desconto > 100) {
        alert("O preço deve ser maior que zero e o desconto deve estar entre 0% e 100%.");
        return;
    }

    const resultado = calcularDesconto(preco, desconto);

    alert(
        "CALCULADORA DE DESCONTOS\n\n" +
        "Preço original: " + formatarMoeda(preco) + "\n" +
        "Desconto: " + desconto + "%\n" +
        "Valor economizado: " + formatarMoeda(resultado.economia) + "\n" +
        "Preço final: " + formatarMoeda(resultado.precoFinal)
    );
}

// 2. CALCULADORA DE PARCELAS
function calcularParcela(valorTotal, quantidade) {
    return valorTotal / quantidade;
}

function calculadoraParcelas() {
    const valor = solicitarNumero("Informe o valor total da compra (R$):");
    if (valor === null) return;

    const parcelas = solicitarNumero("Informe a quantidade de parcelas:");
    if (parcelas === null) return;

    if (valor <= 0 || !Number.isInteger(parcelas) || parcelas <= 0) {
        alert("Informe um valor maior que zero e uma quantidade inteira de parcelas maior que zero.");
        return;
    }

    const valorParcela = calcularParcela(valor, parcelas);

    alert(
        "CALCULADORA DE PARCELAS\n\n" +
        "Valor total: " + formatarMoeda(valor) + "\n" +
        "Quantidade de parcelas: " + parcelas + "\n" +
        "Valor de cada parcela: " + formatarMoeda(valorParcela) + "\n\n" +
        "Parcelamento sem juros."
    );
}

// 3. SIMULADOR DE INVESTIMENTOS
function simularInvestimento(inicial, aporte, taxa, meses) {
    let saldo = inicial;
    let totalInvestido = inicial;

    for (let mes = 1; mes <= meses; mes++) {
        // O rendimento é aplicado primeiro; o aporte entra ao final do mês.
        saldo = saldo * (1 + taxa / 100);
        saldo += aporte;
        totalInvestido += aporte;
    }

    const rendimento = saldo - totalInvestido;

    return { saldoFinal: saldo, totalInvestido, rendimento };
}

function simuladorInvestimentos() {
    const inicial = solicitarNumero("Informe o valor inicial do investimento (R$):");
    if (inicial === null) return;

    const aporte = solicitarNumero("Informe o valor do aporte mensal (R$):");
    if (aporte === null) return;

    const taxa = solicitarNumero("Informe a taxa de rendimento mensal (%):");
    if (taxa === null) return;

    const meses = solicitarNumero("Informe o período do investimento em meses:");
    if (meses === null) return;

    if (inicial < 0 || aporte < 0 || taxa < 0 || !Number.isInteger(meses) || meses <= 0) {
        alert("Os valores não podem ser negativos e o período deve ser um número inteiro maior que zero.");
        return;
    }

    const resultado = simularInvestimento(inicial, aporte, taxa, meses);

    alert(
        "SIMULADOR DE INVESTIMENTOS\n\n" +
        "Saldo final: " + formatarMoeda(resultado.saldoFinal) + "\n" +
        "Total investido: " + formatarMoeda(resultado.totalInvestido) + "\n" +
        "Rendimento obtido: " + formatarMoeda(resultado.rendimento)
    );
}

// 4. DIVISOR DE DESPESAS - ENTREGA 2
// Cada despesa é armazenada em um objeto com descrição e valor.
// Todos os objetos ficam reunidos no array despesas.
function calcularTotalDespesas(despesas) {
    let total = 0;

    for (const despesa of despesas) {
        total += despesa.valor;
    }

    return total;
}

function dividirTotal(total, quantidadePessoas) {
    return total / quantidadePessoas;
}

function divisorDespesas() {
    const despesas = [];
    let continuar;

    do {
        const descricaoInformada = prompt("Informe a descrição da despesa:");
        if (descricaoInformada === null) return;

        const descricao = descricaoInformada.trim();

        if (descricao === "") {
            alert("A descrição não pode ficar vazia.");
            continuar = confirm("Deseja tentar cadastrar outra despesa?");
            if (!continuar) return;
            continue;
        }

        const valor = solicitarNumero("Informe o valor da despesa \"" + descricao + "\" (R$):");
        if (valor === null) return;

        if (valor <= 0) {
            alert("O valor da despesa deve ser maior que zero.");
            continuar = confirm("Deseja cadastrar outra despesa?");
            if (!continuar) return;
            continue;
        }

        // Objeto que representa individualmente uma despesa.
        const novaDespesa = {
            descricao: descricao,
            valor: valor
        };

        // Adiciona o objeto ao array.
        despesas.push(novaDespesa);

        continuar = confirm("Despesa adicionada! Deseja informar outra despesa?");
    } while (continuar);

    if (despesas.length === 0) {
        alert("Nenhuma despesa foi cadastrada.");
        return;
    }

    const quantidadePessoas = solicitarNumero("Informe a quantidade de pessoas que participarão da divisão:");
    if (quantidadePessoas === null) return;

    if (!Number.isInteger(quantidadePessoas) || quantidadePessoas <= 0) {
        alert("A quantidade de pessoas deve ser um número inteiro maior que zero.");
        return;
    }

    // Percorre o array para calcular o total acumulado.
    const total = calcularTotalDespesas(despesas);
    const valorPorPessoa = dividirTotal(total, quantidadePessoas);

    let detalhamento = "";
    for (let i = 0; i < despesas.length; i++) {
        detalhamento += (i + 1) + ". " + despesas[i].descricao +
            ": " + formatarMoeda(despesas[i].valor) + "\n";
    }

    alert(
        "DIVISOR DE DESPESAS\n\n" +
        "DESPESAS CADASTRADAS\n" + detalhamento + "\n" +
        "Total das despesas: " + formatarMoeda(total) + "\n" +
        "Quantidade de pessoas: " + quantidadePessoas + "\n" +
        "Valor por pessoa: " + formatarMoeda(valorPorPessoa)
    );

    // Exibe também no console a coleção de objetos, útil para conferência.
    console.log("Array de despesas:", despesas);
    console.log("Total das despesas:", total);
    console.log("Valor por pessoa:", valorPorPessoa);
}
