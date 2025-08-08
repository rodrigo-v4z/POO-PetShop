import { Cliente } from './Cliente.ts';
import { Animal } from './Animal.ts'

export class Gato extends Animal {
    #raca: string;
    #pelagem: string;

    constructor(nome: string, idade: number, peso: number, tutor: Cliente, raca: string, pelagem: string){
        super(nome, idade, peso, tutor);

        this.#raca = raca;
        this.#pelagem = pelagem;
    }

    recomendarTosa(): string{
        if(this.#pelagem.toString().toLowerCase() == 'longo')
            return 'tosar a cada 60 dias';
        else 
            return 'não recomendado';
    }

}