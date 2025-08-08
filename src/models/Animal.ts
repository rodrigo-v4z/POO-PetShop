import { Cliente } from "./Cliente";

export class Animal {
    #nome: string;
    #idade: number;
    #peso: number;
    #tutor: Cliente;

    constructor(nome: string, idade: number, peso: number, tutor: Cliente) {
        this.#nome = nome;
        this.#idade = idade;
        this.#peso = peso;
        this.#tutor = tutor;
    }

    setPeso(peso: number): void {
        this.#peso = peso;
    }

    setIdade(idade: number): void{
        this.#idade = idade;
    }
}