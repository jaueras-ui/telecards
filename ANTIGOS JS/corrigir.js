const fs = require("fs");

const arquivo = "brasiltelecom.js";

let txt = fs.readFileSync(arquivo, "utf8");

txt = txt.replace(/fotos\/\//g, "fotos/brasil_telecom/");
txt = txt.replace(/AV\.(\d+)/g, "AV$1");
txt = txt.replace(/C\.(\d+)/g, "C$1");
txt = txt.replace(/INC\.(\d+)/g, "INC$1");

txt = txt.replace(/040-BT-NAM-AV02\.jpg/g, "040_namorados_02.jpg");
txt = txt.replace(/040-BT-NAM-AV03\.jpg/g, "040_namorados_03.jpg");
txt = txt.replace(/041-BT-VER-AV01\.jpg/g, "041_dicas_01.jpg");
txt = txt.replace(/042-BT-CRI-AV01\.jpg/g, "042_cri_01.jpg");
txt = txt.replace(/061-BT-PAS-AV04\.jpg/g, "061_pas_04.jpg");

fs.writeFileSync("brasiltelecom_corrigido.js", txt);

console.log("Arquivo corrigido gerado.");