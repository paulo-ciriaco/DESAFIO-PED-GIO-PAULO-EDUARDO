const DISTANCIA = 120; // km
const VALOR_PEDAGIO = 20.00;

let registros = [];

function registrarVeiculo() {
    const placa = document.getElementById("placa").value;
    const horaEntrada = document.getElementById("horaEntrada").value;
    const horaSaida = document.getElementById("horaSaida").value;

    if (!placa || !horaEntrada || !horaSaida) {
        alert("Preencha todos os campos!");
        return;
    }

    const tempo = calcularHoras(horaEntrada, horaSaida);
    const velocidade = DISTANCIA / tempo;
    const desconto = calcularDesconto(velocidade);
    const valorPago = VALOR_PEDAGIO * (1 - desconto);

    const registro = {
        placa,
        horaEntrada,
        horaSaida,
        tempo,
        velocidade,
        valorPago
    };

    registros.push(registro);
    mostrarResultado(registro);
}

function calcularHoras(hora1, hora2) {
    const [h1, m1] = hora1.split(":").map(Number);
    const [h2, m2] = hora2.split(":").map(Number);
    return ((h2 * 60 + m2) - (h1 * 60 + m1)) / 60;
}

function calcularDesconto(v) {
    if (v <= 60) return 0.15;
    if (v <= 100) return 0.10;
    return 0;
}

function mostrarResultado(r) {
    document.getElementById("resultado").innerHTML = `
        <h3>Ticket do Veículo</h3>
        <p><strong>Placa:</strong> ${r.placa}</p>
        <p><strong>Entrada:</strong> ${r.horaEntrada}</p>
        <p><strong>Saída:</strong> ${r.horaSaida}</p>
        <p><strong>Tempo:</strong> ${r.tempo.toFixed(2)} h</p>
        <p><strong>Velocidade Média:</strong> ${r.velocidade.toFixed(1)} km/h</p>
        <p><strong>Valor Pago:</strong> R$ ${r.valorPago.toFixed(2)}</p>
    `;
}

function emitirRecibo() {
    alert(" Recibo emitido com sucesso!");
}

function cancelarRegistro() {
    document.getElementById("placa").value = "";
    document.getElementById("horaEntrada").value = "";
    document.getElementById("horaSaida").value = "";
    document.getElementById("resultado").innerHTML = "";
}

function relatorioParcial() {
    if (registros.length === 0) return alert("Nenhum veículo registrado!");
    const velocidades = registros.map(r => r.velocidade);
    const valores = registros.map(r => r.valorPago);

    const menor = Math.min(...velocidades);
    const maior = Math.max(...velocidades);
    const media = velocidades.reduce((a,b) => a+b) / velocidades.length;
    const total = valores.reduce((a,b) => a+b, 0);

    const inicio = registros[0].horaEntrada;
    const fim = registros[registros.length-1].horaSaida;

    document.getElementById("relatorio").innerHTML = `
        <h3> Relatório Parcial</h3>
        <p>Menor Velocidade: ${menor.toFixed(1)} km/h</p>
        <p>Maior Velocidade: ${maior.toFixed(1)} km/h</p>
        <p>Média das Velocidades: ${media.toFixed(1)} km/h</p>
        <p>Total Arrecadado: R$ ${total.toFixed(2)}</p>
        <p>Início do Turno: ${inicio}</p>
        <p>Fim do Turno: ${fim}</p>
    `;
}

function confirmarFechamento() {
    relatorioParcial();
    alert(" Caixa fechado! Nenhuma nova transação será aceita.");
}

function cancelarFechamento() {
    alert("Fechamento cancelado, voltando à operação normal.");
}
