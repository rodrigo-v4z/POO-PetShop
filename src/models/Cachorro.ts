import { Cliente } from './Cliente.ts';
import { Animal } from './Animal.ts';

export class Cachorro extends Animal {
    #raca: string;
    #porte: string;

    constructor(nome: string, idade: number, peso: number, tutor: Cliente, raca: string, porte: string){
        super(nome, idade, peso, tutor);

        this.#raca = raca;
        this.#porte = porte;
    }

    recomendarBanho(): string {
        return 'a cada 30 dias';
    }
}