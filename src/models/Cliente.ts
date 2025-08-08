export class Cliente {
    #nome: string;
    #idade: number;
    #endereco: string;
    #cpf: string;

    constructor(nome: string, idade: number, endereco: string, cpf: string){
        this.#nome = nome;
        this.#idade = idade;
        this.#endereco = endereco;
        this.#cpf = cpf;
    }
    
    setEndereco(endereco: string): void{
        this.#endereco = endereco;
    }

    getNome(): string{
        return this.#nome;
    }

    getCPF(): string{
        return this.#cpf;
    }
}