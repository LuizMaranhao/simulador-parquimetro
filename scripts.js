/**
 * Classe Parquimetro: Mantém a regra de negócio intacta.
 */
class Parquimetro {
    constructor() {
        // Regras de negócio definidas conforme as especificações
        this.VALORES = {
            TRINTA_MIN: 1.00,
            SESSENTA_MIN: 1.75,
            CENTO_VINTE_MIN: 3.00
        };
    }

    calcular(valor) {
        if (valor < this.VALORES.TRINTA_MIN) {
            return { erro: "Valor insuficiente! Mínimo R$ 1,00." };
        }

        let tempo = 0;
        let troco = 0;

        // Verifica a faixa de valor inserida
        if (valor >= this.VALORES.CENTO_VINTE_MIN) {
            tempo = 120;
            troco = valor - this.VALORES.CENTO_VINTE_MIN;
        } else if (valor >= this.VALORES.SESSENTA_MIN) {
            tempo = 60;
            troco = valor - this.VALORES.SESSENTA_MIN;
        } else {
            tempo = 30;
            troco = valor - this.VALORES.TRINTA_MIN;
        }

        return { tempo, troco: troco.toFixed(2) };
    }
}

// Instância global do serviço
const service = new Parquimetro();

/**
 * Lógica de Interface (UI)
 */
function executarPagamento() {
    const input = document.getElementById('valorInput');
    const erroDiv = document.getElementById('mensagem-erro');
    const valor = parseFloat(input.value);

    // Limpa erros anteriores
    erroDiv.innerText = "";

    const resultado = service.calcular(valor);

    if (resultado.erro) {
        erroDiv.innerText = resultado.erro;
    } else {
        // Preenche o comprovante
        document.getElementById('detalhes-pagamento').innerHTML = `
            <p><strong>Tempo:</strong> ${resultado.tempo} minutos</p>
            <p><strong>Troco:</strong> R$ ${resultado.troco}</p>
        `;

        // Troca de telas
        document.getElementById('tela-entrada').classList.add('hidden');
        document.getElementById('tela-comprovante').classList.remove('hidden');
    }
}

/**
 * Função para resetar o parquímetro e voltar à tela inicial
 */
function voltarParaInicio() {
    // Limpa o input
    document.getElementById('valorInput').value = "";
    
    // Troca as telas de volta
    document.getElementById('tela-entrada').classList.remove('hidden');
    document.getElementById('tela-comprovante').classList.add('hidden');
    document.getElementById('mensagem-erro').innerText = "";
}