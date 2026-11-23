// Regrava agora o MENSAGENS.md da pasta de cada cliente a partir do Hounder (o Farejador faz isso sozinho de minuto em
// minuto; este comando é pra quando ele está desligado). Uso: npm run mensagens
import { sincronizarMensagensRepo } from '../lib/mensagens-repo.mjs';
import { fecharDb } from '../lib/db.mjs';

const mudaram = await sincronizarMensagensRepo();
console.log(mudaram.length ? `Atualizados:\n  ${mudaram.join('\n  ')}` : 'Nada mudou: as pastas já batem com o Hounder.');
await fecharDb();
