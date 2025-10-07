// Classe base (abstração)
class Veiculo {
  constructor(marca, modelo, ano) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
  }

  ligar() {
    console.log(`${this.marca} ${this.modelo} está ligado.`);
  }

  desligar() {
    console.log(`${this.marca} ${this.modelo} está desligado.`);
  }
}

// Classe herdeira 1
class Carro extends Veiculo {
  constructor(marca, modelo, ano, portas) {
    super(marca, modelo, ano);
    this.portas = portas;
  }

  abrirPortaMalas() {
    console.log(`${this.marca} ${this.modelo}: Porta-malas aberto!`);
  }
}

// Classe herdeira 2
class Moto extends Veiculo {
  constructor(marca, modelo, ano, cilindradas) {
    super(marca, modelo, ano);
    this.cilindradas = cilindradas;
  }

  empinar() {
    console.log(`${this.marca} ${this.modelo} está empinando!`);
  }
}

// Instâncias de objetos
const carro1 = new Carro("Toyota", "Corolla", 2021, 4);
const carro2 = new Carro("Honda", "Civic", 2022, 4);
const moto1 = new Moto("Yamaha", "MT-07", 2023, 700);

// Usando os métodos
carro1.ligar();
carro1.abrirPortaMalas();

carro2.desligar();

moto1.ligar();
moto1.empinar();
