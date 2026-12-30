// Envia um arquivo pelo bot v3 (@inemav3bot) ao chat permitido. Recibo em <arquivo>.envio-v3.json (não reenvia).
// Uso: node ferramentas/enviar_bot_v3.mjs <arquivo> "<legenda>" [--dry-run]
// .mp4 → sendVideo · .jpg/.png → sendPhoto (prévia, folha de telas) · outros (storyboard .html…) → sendDocument.
// Limite do bot API: 49 MB. Acima disso, faça antes uma cópia 720p:
//   ffmpeg -i final.mp4 -vf scale=1280:720 -c:v libx264 -b:v 850k -maxrate 1100k -bufsize 2200k -c:a aac -b:a 96k -movflags +faststart final-720p.mp4
import { readFileSync, writeFileSync, existsSync, statSync, openAsBlob } from 'node:fs';
import { basename } from 'node:path';
import { spawnSync } from 'node:child_process';
import { carregarEnv, lerConfig, validarTokenTelegram } from '/home/nmaldaner/projetos/openpcbotv3/dist/config/env.js';

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const [file, legenda = ''] = args;
// Veredito do QA (15/10/2026): <video>.qa.json do qa_viral.py, achado também pela cópia -720p/-bot. Reprovado vai com
// 🔴 REPROVADO + motivo na legenda e botão vermelho; aviso vai com 🟡. Antes, três shorts reprovados chegaram ao bot em silêncio.
const qaArq = [file, file.replace(/-(720p|bot)(?=\.mp4$)/, '')].map((f) => f + '.qa.json').find((f) => existsSync(f));
const qa = qaArq ? JSON.parse(readFileSync(qaArq, 'utf8')) : null;
// 30/11/2026: reprovado no apelo mas aceito pela regra do Nei (21/11, 3ª tentativa) já vai publicar — não perguntar "Publico assim?"
const aceito = qa && qa.ok === false && qa.aceito_pela_regra;
const reprovado = qa && qa.ok === false && !aceito;
const selo = !qa ? '' : aceito ? `🔵 QA do apelo nota ${aceito.nota ?? '?'} — aceito pela regra (tentativa ${aceito.tentativa ?? '?'}), já vai publicar\n\n` : reprovado ? `🔴 REPROVADO NO QA — ${qa.motivo || 'ver relatório'} — NÃO publicado no YouTube\n\n`
  : qa.aviso ? `🟡 QA com aviso — ${qa.aviso}\n\n` : '';
const caption = selo + legenda;
const dry = process.argv.includes('--dry-run');
if (!file || !existsSync(file)) throw new Error('Arquivo não encontrado: ' + file);
const receipt = file + '.envio-v3.json';
if (existsSync(receipt)) { console.log('já enviado:', readFileSync(receipt, 'utf8')); process.exit(0); }
// 22/12/2026 (Nei: "não quero receber avisos que está sendo feito ou terminou no v3"): aviso de rotina (só aviso*.txt e espera*.txt) passa pelo filtro único
// (wifi/scripts/aviso_relevante.py; sai 10 = fica só no registro). Entrega pedida (relatorio.txt, vídeo, imagem, documento) segue normal.
if (!dry && /(^|\/)(aviso|espera)[^/]*\.txt$/i.test(file) && process.env.AVISA_SEMPRE !== '1') {
  const f = spawnSync('python3', [`${process.env.HOME}/projetos/wifi/scripts/aviso_relevante.py`, caption], { encoding: 'utf8', timeout: 15_000 });
  if (f.status === 10) { console.log('guardado no registro, não foi ao v3:', (f.stdout || '').trim()); process.exit(0); }
}
const mb = statSync(file).size / 1048576;
if (mb > 49) throw new Error(`${mb.toFixed(1)} MB > 49 MB (limite do bot API)`);

carregarEnv();
const config = lerConfig();
if (!dry && (!validarTokenTelegram(config.telegramToken).ok || !config.chatPermitido)) throw new Error('Invalid bot v3 configuration');
// 30/12/2026 (Nei: erro no v2, "os vídeos prontos vão para o ytbot", v3 só com o que pede resposta, está escrito ou ele pediu): o bot vem das
// escolhas do painel (exb, bloco Destino das mensagens). REPROVADO no QA é pergunta ("Publico assim?") e fica no v3. AVISO_PEDIDO=1 = v3.
let rota = dry || reprovado ? null : await import('/home/nmaldaner/projetos/wifi/scripts/rota-bot.mjs').then((m) => m.rotaBot(caption, file)).catch(() => null);
let chat = rota?.chat ?? String(config.chatPermitido || '');
if (dry) { console.log(`[dry-run] ${file} (${mb.toFixed(1)} MB)\n${caption}`); process.exit(0); }
let base = `https://api.telegram.org/bot${rota?.token ?? config.telegramToken}/`;
if (!rota) {   // o outro bot já foi conferido no rota-bot.mjs
  const me = await (await fetch(base + 'getMe')).json();
  if (!me.ok || !['inemav3bot', 'inemav3xbot'].includes(me.result.username)) throw new Error('Unexpected bot identity');
}
const fd = new FormData();
const ext = file.toLowerCase().split('.').pop();
const [metodo, campo] = ext === 'mp4' ? ['sendVideo', 'video'] : ['jpg', 'jpeg', 'png'].includes(ext) ? ['sendPhoto', 'photo'] : ['sendDocument', 'document'];
fd.set('chat_id', chat); fd.set('caption', caption.slice(0, 1024));
if (campo === 'video') {
  fd.set('supports_streaming', 'true');
  // 11/10/2026: sem width/height o Telegram mostrava o 9:16 numa moldura 16:9
  const { execFileSync } = await import('node:child_process');
  const [w, h, d] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration',
    '-of', 'default=nw=1:nk=1', file], { encoding: 'utf8' }).trim().split('\n');
  fd.set('width', w); fd.set('height', h); fd.set('duration', String(Math.round(Number(d))));
}
fd.set(campo, await openAsBlob(file), basename(file));
if (reprovado) fd.set('reply_markup', JSON.stringify({ inline_keyboard: [[{ text: `🔴 REPROVADO: ${(qa.motivo || '').slice(0, 50)}`, callback_data: 'qa_reprovado', style: 'danger' }]] }));
const envia = async () => (await fetch(base + metodo, { method: 'POST', body: fd })).json();
let r = rota ? await envia().catch((e) => ({ ok: false, error_code: 'rede', description: e.message })) : await envia();
if (!r.ok && reprovado && /button|style|markup/i.test(r.description || '')) {   // API sem botão colorido: manda sem o botão (o selo fica na legenda)
  fd.delete('reply_markup');
  r = await (await fetch(base + metodo, { method: 'POST', body: fd })).json();
}
if (!r.ok && rota) {   // o outro bot recusou: vai pelo v3, para não se perder
  console.error(`${rota.bot} recusou (${r.error_code} ${r.description}); mandando pelo v3`);
  rota = null; chat = String(config.chatPermitido); base = `https://api.telegram.org/bot${config.telegramToken}/`;
  fd.set('chat_id', chat);
  r = await (await fetch(base + metodo, { method: 'POST', body: fd })).json();
}
if (!r.ok) throw new Error(`Telegram ${r.error_code} ${r.description}`);
writeFileSync(receipt, JSON.stringify({ message_id: r.result.message_id, at: new Date().toISOString(), bytes: statSync(file).size, ...(rota ? { bot: rota.bot } : {}) }, null, 2));
// Nei 21/10/2026: o número da mensagem aparece lá (legenda e aviso de fim) e aqui no terminal
const mid = r.result.message_id;
const capN = (caption ? caption + '\n' : '') + `msg ${mid}`;
if (capN.length <= 1024) await fetch(base + 'editMessageCaption', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: chat, message_id: mid, caption: capN, ...(r.result.reply_markup ? { reply_markup: r.result.reply_markup } : {}) }) });
console.log('enviado message_id', r.result.message_id, rota ? `no ${rota.bot}` : 'no v3', reprovado ? (fd.has('reply_markup') ? '· 🔴 com botão' : '· 🔴 sem botão (API recusou)') : '');
// Aviso curto de fim, separado da legenda. Desde 22/12/2026 só o REPROVADO (é pergunta: "Publico assim?"): o arquivo que
// chegou já mostra que terminou. AVISA_SEMPRE=1 volta a mandar todos.
const oQue = (legenda.split('\n')[0] || basename(file)).slice(0, 200);
const fim = reprovado ? `🔴 Terminei, mas REPROVADO no QA (msg ${mid}): ${oQue} — ${qa.motivo}. Publico assim?` : aceito ? `🔵 Terminei: ${oQue} (msg ${mid}) — QA do apelo nota ${aceito.nota ?? '?'}, aceito pela regra; segue para publicar, não precisa responder.`
  : `${qa?.aviso ? '🟡' : '✅'} Terminei: ${oQue} (msg ${mid})`;
if (reprovado || process.env.AVISA_SEMPRE === '1') await fetch(base + 'sendMessage', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ chat_id: chat, text: fim }) });
console.log(`Terminei: enviei ${basename(file)} (msg ${mid})`);
