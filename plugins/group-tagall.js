const handler = async (m, {isOwner, isAdmin, conn, text, participants, args, command, usedPrefix}) => {
  const datas = global
  const idioma = datas.db.data.users[m.sender].language || global.defaultLenguaje
  const _translate = JSON.parse(fs.readFileSync(`./src/languages/${idioma}.json`))
  const tradutor = _translate.plugins.gc_tagall

  if (usedPrefix == 'a' || usedPrefix == 'A') return;
  if (!(isAdmin || isOwner)) {
    global.dfail('admin', m, conn);
    throw false;
  }

  // --- BANDERAS POR CÓDIGO DE PAÍS ---
  const banderas = {
    '1': '🇺🇸', '52': '🇲🇽', '34': '🇪🇸', '57': '🇨🇴',
    '51': '🇵🇪', '54': '🇦🇷', '56': '🇨🇱', '58': '🇻🇪',
    '55': '🇧🇷', '593': '🇪🇨', '591': '🇧🇴', '595': '🇵🇾',
    '598': '🇺🇾', '502': '🇬🇹', '503': '🇸🇻', '504': '🇭🇳',
    '505': '🇳🇮', '506': '🇨🇷', '507': '🇵🇦', '509': '🇭🇹',
    '809': '🇩🇴', '829': '🇩🇴', '849': '🇩🇴',
    '212': '🇲🇦', '213': '🇩🇿', '216': '🇹🇳', '33': '🇫🇷',
    '39': '🇮🇹', '44': '🇬🇧', '49': '🇩🇪', '351': '🇵🇹',
    '31': '🇳🇱', '32': '🇧🇪', '41': '🇨🇭', '7': '🇷🇺',
    '91': '🇮🇳', '86': '🇨🇳', '81': '🇯🇵', '82': '🇰🇷'
  };

  const getBandera = (id) => {
    if (!id) return '🌍';
    // Si es LID puro, no tiene país
    if (id.includes('@lid')) return '🌍';
    const num = id.split('@')[0].split(':')[0];
    const codigos = Object.keys(banderas).sort((a, b) => b.length - a.length);
    for (const codigo of codigos) {
      if (num.startsWith(codigo)) return banderas[codigo];
    }
    return '🌍';
  };
  // --- FIN BANDERAS ---

  const pesan = args.join` `;
  const oi = `${tradutor.texto1[0]} ${pesan}`;
  let teks = `${tradutor.texto1[1]}  ${oi}\n\n${tradutor.texto1[2]}\n`;
  for (const mem of participants) {
    // AQUÍ ESTABA EL ERROR: ahora usa phoneNumber, no id
    const numeroReal = mem.phoneNumber || mem.id;
    const numeroMostrar = numeroReal.split('@')[0].split(':')[0];
    teks += `┣➥ ${getBandera(numeroReal)} @${numeroMostrar}\n`;
  }
  teks += `*└* 𝐇𝐑𝐙 𝐁𝐎𝐓\n\n*▌│█║▌║▌║║▌║▌║▌║█*`;
  conn.sendMessage(m.chat, {text: teks, mentions: participants.map((a) => a.id)} );
};
handler.help = ['tagall <mesaje>', 'invocar <mesaje>'];
handler.tags = ['group'];
handler.command = /^(tagall|invocar|invocacion|todos|invocación)$/i;
handler.admin = true;
handler.group = true;
export default handler;