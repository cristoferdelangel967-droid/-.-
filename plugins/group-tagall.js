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
    if (id.includes('@lid')) return '🌍';
    const num = id.split('@')[0].split(':')[0];
    // busca el código más largo primero, para que 593 no lo confunda con 59
    const codigos = Object.keys(banderas).sort((a, b) => b.length - a.length);
    for (const codigo of codigos) {
      if (num.startsWith(codigo)) return banderas[codigo];
    }