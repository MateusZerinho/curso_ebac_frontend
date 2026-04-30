// main.js
import Carro from './Carro.js';
import Moto from './Moto.js';

console.log("=== Sistema de Veículos - Orientação a Objetos ===\n");

// Criando as instâncias (atende o requisito de pelo menos 3)
const carro1 = new Carro("Toyota Corolla", 2024, "Prata", 4);
const carro2 = new Carro("Honda Civic", 2023, "Preto", 4);
const moto1  = new Moto("Yamaha MT-07", 2025, "Azul", 689);

console.log(carro1.descricao());
carro1.acelerar(60);
carro1.ligarArCondicionado();
carro1.frear();

console.log("\n" + moto1.descricao());
moto1.acelerar(40);
moto1.empinar();
moto1.frear();

console.log("\n" + carro2.descricao());
carro2.acelerar(80);

console.log("\n✅ Atividade concluída com sucesso!");