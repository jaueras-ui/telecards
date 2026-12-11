const fs = require("fs");

const arquivo = "brasiltelecom.js";

let conteudo = fs.readFileSync(arquivo, "utf8");

// Corrige pasta
conteudo = conteudo.replace(/fotos\/\//g, "fotos/brasil_telecom/");

// Corrige AV.01 -> AV01
conteudo = conteudo.replace(/AV\.(\d+)/g, "AV$1");

// Corrige C.01 -> C01
conteudo = conteudo.replace(/C\.(\d+)/g, "C$1");

// Corrige INC.01 -> INC01
conteudo = conteudo.replace(/INC\.(\d+)/g, "INC$1");

// Arquivos especiais
conteudo = conteudo.replace(
    /040-BT-NAM-AV02\.jpg/g,
    "040_namorados_02.jpg"
);

conteudo = conteudo.replace(
    /040-BT-NAM-AV03\.jpg/g,
    "040_namorados_03.jpg"
);

conteudo = conteudo.replace(
    /041-BT-VER-AV01\.jpg/g,
    "041_dicas_01.jpg"
);

conteudo = conteudo.replace(
    /042-BT-CRI-AV01\.jpg/g,
    "042_cri_01.jpg"
);

conteudo = conteudo.replace(
    /061-BT-PAS-AV04\.jpg/g,
    "061_pas_04.jpg"
);

// Salva novo arquivo
fs.writeFileSync(
    "brasiltelecom_corrigido.js",
    conteudo,
    "utf8"
);

console.log("Arquivo criado: brasiltelecom_corrigido.js");