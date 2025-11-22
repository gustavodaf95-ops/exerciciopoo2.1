import { Guerreiro } from "./Guerreiro";
import { Padre } from "./Padre";

const guerreiro = new Guerreiro("Ragnar", 100, 20, 10, 1000);
const padre = new Padre("Fabio de Melo", 1000);

console.log("--- Início da Batalha ---");

guerreiro.atacar(padre);
padre.atacar(guerreiro);

console.log("\n--- Teste 1: Guerreiro tentando aprimorar ---");
guerreiro.aprimorarHabilidadePrincipal(); 
// Vai aparecer: "Ragnar aprimorou força..."

console.log("\n--- Teste 2: Padre tentando aprimorar ---");
try {
    padre.aprimorarHabilidadePrincipal();
} catch (error: any) {
    console.log(`SUCESSO NO TESTE! O Padre deu erro como esperado: "${error.message}"`)};