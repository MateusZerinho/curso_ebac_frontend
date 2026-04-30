import Veiculo from './Veiculo.js';

class Moto extends Veiculo {
    constructor(modelo, ano, cor, cilindradas) {
        super(modelo, ano, cor);
        this.cilindradas = cilindradas;
        this.temPartidaEletrica = true;
    }

    // Sobrescrita de método → Polimorfismo
    descricao() {
        return `${this.modelo} (${this.ano}) - ${this.cor}, ${this.cilindradas}cc`;
    }

    empinar() {
        if (this.velocidade > 20) {
            console.log(`🏍️ ${this.modelo} empinou! Cuidado!`);
        } else {
            console.log(`${this.modelo} precisa de mais velocidade para empinar.`);
        }
    }

    // Sobrescrita do método acelerar (exemplo de polimorfismo)
    acelerar(incremento) {
        this.velocidade += incremento * 1.3; // motos aceleram mais rápido
        console.log(`🏍️ ${this.modelo} acelerou forte para ${this.velocidade.toFixed(0)} km/h`);
    }
}

export default Moto;