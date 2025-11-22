import { Personagem } from "./Personagem";

export class Padre extends Personagem {
    constructor(nome: string, vidaMaxima: number) {
        if (!nome.endsWith("Priest")) {
            nome += " Priest";
        }
        super(nome, vidaMaxima);
        this._forca = 0;
        this._habilidadeMental = 0;
        this._poderAtaque = 0;
        this._esquiva = 0;
        this._resistencia = 0;
    }

    public atacar(alvo: Personagem): void {
        console.log(`\n${this.nome} tentou converter ${alvo.nome}`);
        if (Math.random() < 0.40) {
            console.log(`${alvo.nome} foi convertido! O Padre venceu.`);
        } else {
            console.log(`Falha na conversão.`);
            alvo.contraAtacar(this);
        }
    }

    public contraAtacar(alvo: Personagem): void {
        console.log(`${this.nome} contra-atacou tentando converter ${alvo.nome}`);
        if (Math.random() < 0.40) {
            console.log(`${alvo.nome} foi convertido no contra-ataque!`);
        } else {
            console.log(`Falha na conversão do contra-ataque.`);
        }
    }

    public aprimorarHabilidadePrincipal(): void {
        throw new Error("Este personagem não pode executar esta ação");
    }

    public regenerarVida(): void {
        const cura = this._vidaMaxima * 0.10;
        this._vidaAtual += cura;
        if (this._vidaAtual > this._vidaMaxima) this._vidaAtual = this._vidaMaxima;
        console.log(`${this.nome} regenerou ${cura.toFixed(1)} de vida.`);
    }
}