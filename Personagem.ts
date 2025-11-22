export abstract class Personagem {
    protected _nome: string;
    protected _vidaMaxima: number;
    protected _vidaAtual: number;
    protected _forca: number;
    protected _habilidadeMental: number;
    protected _poderAtaque: number;
    protected _esquiva: number;
    protected _resistencia: number;

    constructor(nome: string, vidaMaxima: number) {
        this._nome = nome;
        this._vidaMaxima = vidaMaxima;
        this._vidaAtual = vidaMaxima;
        this._forca = 0;
        this._habilidadeMental = 0;
        this._poderAtaque = 0;
        this._esquiva = 0;
        this._resistencia = 0;
    }

    public get nome(): string { return this._nome; }
    public get vidaAtual(): number { return this._vidaAtual; }
    public get esquiva(): number { return this._esquiva; }

    public receberDano(dano: number): void {
        const danoReduzido = dano * (1 - (this._resistencia / 100));
        this._vidaAtual -= danoReduzido;
        if (this._vidaAtual < 0) this._vidaAtual = 0;
        console.log(`${this._nome} recebeu ${danoReduzido.toFixed(1)} de dano. Vida restante: ${this._vidaAtual.toFixed(1)}`);
    }

    public abstract atacar(alvo: Personagem): void;
    public abstract contraAtacar(alvo: Personagem): void;
    public abstract aprimorarHabilidadePrincipal(): void;
    public abstract regenerarVida(): void;
}