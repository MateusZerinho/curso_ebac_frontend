import Veiculo from './Veiculo.js';

class Carro extends Veiculo {
    constructor(modelo, ano, cor, portas) {
        super(modelo, ano, cor);
        this.portas = portas;
        this.temArCondicionado = true;
    }

    // Sobrescrita de método → Polimorfismo
    descricao() {
        return `${this.modelo} (${this.ano}) - ${this.cor}, ${this.portas} portas`;
    }

    ligarArCondicionado() {
        console.log(`Ar condicionado ligado no ${this.modelo}.`);
    }
}

export default Carro;