import { Personagem } from "./Personagem";

export class Guerreiro extends Personagem {
    constructor(nome: string, forca: number, esquiva: number, resistencia: number, vidaMaxima: number) {
        if (!nome.endsWith("Warrior")) {
            nome += " Warrior";
        }
        super(nome, vidaMaxima);
        this._forca = forca;
        this._poderAtaque = this._forca * 10;
        this._esquiva = esquiva;
        this._resistencia = resistencia;
    }

    public atacar(alvo: Personagem): void {
        console.log(`\n${this.nome} atacou ${alvo.nome}`);
        if (Math.random() * 100 < alvo.esquiva) {
            console.log(`${alvo.nome} esquivou do ataque!`);
        } else {
            alvo.receberDano(this._poderAtaque);
        }
        alvo.contraAtacar(this);
    }

    public contraAtacar(alvo: Personagem): void {
        console.log(`${this.nome} contra-atacou ${alvo.nome}`);
        if (Math.random() * 100 < alvo.esquiva) {
            console.log(`${alvo.nome} esquivou do contra-ataque!`);
        } else {
            alvo.receberDano(this._poderAtaque);
        }
    }

    public aprimorarHabilidadePrincipal(): void {
        this._forca = this._forca * 1.10;
        this._poderAtaque = this._forca * 10;
        console.log(`${this.nome} aprimorou sua força para ${this._forca.toFixed(1)}`);
    }

    public regenerarVida(): void {
        const cura = this._vidaMaxima * 0.05;
        this._vidaAtual += cura;
        if (this._vidaAtual > this._vidaMaxima) this._vidaAtual = this._vidaMaxima;
        console.log(`${this.nome} regenerou ${cura.toFixed(1)} de vida.`);
    }
}