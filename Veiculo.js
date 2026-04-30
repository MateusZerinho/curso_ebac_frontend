// Veiculo.js - Classe Abstrata
class Veiculo {
    constructor(modelo, ano, cor) {
        if (new.target === Veiculo) {
            throw new Error("Não é possível instanciar diretamente a classe abstrata Veiculo.");
        }
        this.modelo = modelo;
        this.ano = ano;
        this.cor = cor;
        this.velocidade = 0;
    }

    acelerar(incremento) {
        this.velocidade += incremento;
        console.log(`${this.modelo} acelerou para ${this.velocidade} km/h`);
    }

    frear() {
        this.velocidade = Math.max(0, this.velocidade - 20);
        console.log(`${this.modelo} freou. Velocidade atual: ${this.velocidade} km/h`);
    }

    // Método que deve ser sobrescrito (polimorfismo)
    descricao() {
        throw new Error("Método descricao() deve ser implementado na subclasse.");
    }
}

export default Veiculo;