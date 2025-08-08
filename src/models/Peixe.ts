import { Cliente } from './Cliente.ts';
import { Animal } from './Animal';

export class Paixe extends Animal {
    #tipoAgua: string;
    #tamanhoAquario: number;

    constructor(nome: string, idade: number, peso: number, tutor: Cliente, tipoAgua: string, tamanhoAquario: number){
        super(nome, idade, peso, tutor);

        this.#tipoAgua = tipoAgua;
        this.#tamanhoAquario = tamanhoAquario;
    }

    recomendarLimpezaAquario(): string{
        if(this.#tamanhoAquario > 5 && this.#tamanhoAquario <= 20){
            return 'limpar a cada 60 dias';
        }
        else if(this.#tamanhoAquario > 20){
            return 'limpar a cada 90 dias'
        }
        else {
            return 'limpar a cada 30 dias'
        }
    }

    setTamanhoAquario(tamanhoAquario: number): void{
        this.#tamanhoAquario = tamanhoAquario;
    }
}