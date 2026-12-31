
export const FONTE_CASO = {"fonte": "Prefeituras de Vinhedo, Joinville e Colombo e Defensoria TO, 15 a 18/12/2026; análise de mercado de 22/12/2026", "verificadoEm": "2026-12-31", "validadeDias": 21, "recorte": "Prefeituras e estados reforçaram em dezembro/2026 a proibição de fogos com estampido, como SP pela Lei 17.389/2021, SC pela Lei 19.764/2026 e TO pela Lei 4.133/2023, para proteger animais, idosos e pessoas com TEA (Prefeituras de Vinhedo, Joinville e Colombo; Defensoria TO, 15 a 18/12/2026)."};
export function texto(v){return v===null||v===undefined?"":String(v).trim();}
export function numero(v){const n=Number(String(v??"").replace(",","."));return Number.isFinite(n)?n:0;}
export function tentarJson(s){try{const v=JSON.parse(s);return v&&typeof v==="object"?v:{};}catch{return {};}}
export function achado(codigo,severidade,titulo,detalhe,alvo){return {codigo,severidade,titulo,detalhe,alvo:texto(alvo)};}
export function resultado(achados,itens,roteiro){const desconto=achados.reduce((s,a)=>s+(a.severidade==="alta"?25:a.severidade==="media"?12:5),0);
 const nota=Math.max(0,100-desconto);
 const classificacao=nota>=85?"Caminho seguro com as conferências feitas":nota>=60?"Atenção: corrija os pontos antes de seguir":nota>=35?"Risco alto: não siga sem corrigir":"Pare: o desenho é o do problema descrito na fonte";
 const resumo=achados.length?achados.length+" ponto(s) para corrigir, nota "+nota+" de 100.":"Nenhum ponto de risco nas regras conferidas, nota "+nota+" de 100.";
 return {nota,classificacao,resumo,achados,itens,roteiro,erro:null};}
export function relatorioMarkdown(r,data){const linhas=["# Relatório Festa sem Estampido","","Data: "+(data||"sem data"),"Nota: "+r.nota+" de 100","Classificação: "+r.classificacao,"",r.resumo,"","## Itens conferidos"];
 for(const i of r.itens)linhas.push("- "+i.nome+": "+i.tipo);
 linhas.push("","## Achados");
 if(!r.achados.length)linhas.push("- Nenhum achado nas regras conferidas.");
 for(const a of r.achados)linhas.push("- "+a.codigo+" ("+a.severidade+") "+a.titulo+": "+a.detalhe+" Alvo: "+a.alvo);
 linhas.push("","## Roteiro");
 r.roteiro.forEach((p,i)=>linhas.push((i+1)+". "+p));
 linhas.push("","Fonte do caso: "+FONTE_CASO.fonte+". Ferramenta educativa e local, sem envio de dados.");
 return linhas.join("\n")+"\n";}


export const CENAS=[
 {titulo:"18h, o vizinho testa um rojão",texto:"O pet treme e corre para o portão. O que você faz primeiro?",opcoes:[{texto:"Fecha portão e portas e leva o pet para dentro",pontos:20,feedback:"Contenção primeiro: fuga é o acidente mais comum da noite."},{texto:"Filma para reclamar depois",pontos:0,feedback:"Registro ajuda depois. Na hora, o portão aberto é o risco."},{texto:"Solta o pet no quintal para acostumar",pontos:-10,feedback:"Exposição forçada aumenta pânico e fuga."}]},
 {titulo:"20h, a família chega",texto:"Crianças querem ver os fogos da janela com o idoso ao lado.",opcoes:[{texto:"Escolhe cômodo interno, janela fechada e televisão ligada",pontos:20,feedback:"Som ambiente e distância da janela reduzem o susto."},{texto:"Abre a janela para ouvir melhor",pontos:-10,feedback:"Estampido entra inteiro e assusta quem tem sensibilidade."},{texto:"Deixa cada um por si",pontos:0,feedback:"Sem plano, a meia-noite decide por você."}]},
 {titulo:"22h, começa a sequência",texto:"Pessoa com TEA cobre os ouvidos e quer sair da sala.",opcoes:[{texto:"Oferece abafador, canto quieto e saída combinada",pontos:20,feedback:"Previsibilidade e controle devolvem segurança."},{texto:"Pede para aguentar só mais um pouco",pontos:-10,feedback:"Crise sensorial não é falta de esforço."},{texto:"Aumenta a música no máximo",pontos:0,feedback:"Barulho sobre barulho pode piorar a sobrecarga."}]},
 {titulo:"23h30, rojão na rua",texto:"Alguém solta fogos com estampido na calçada, onde a lei local proíbe.",opcoes:[{texto:"Anota hora e local e denuncia pelo canal oficial",pontos:20,feedback:"Denúncia com hora e local é a que a fiscalização consegue usar."},{texto:"Vai discutir na calçada",pontos:-10,feedback:"Confronto na rua troca risco de estampido por risco maior."},{texto:"Ignora, ano que vem passa",pontos:0,feedback:"Sem registro, a proibição não vira fiscalização."}]},
 {titulo:"Meia-noite, pico do barulho",texto:"O pet arranha a porta do quarto fechado.",opcoes:[{texto:"Fica junto, voz calma, petisco e brinquedo conhecido",pontos:20,feedback:"Companhia conhecida é o ansiolítico mais seguro da noite."},{texto:"Abre a porta para ele escolher",pontos:-10,feedback:"Porta aberta na hora do pico é rota de fuga."},{texto:"Prende na coleira no quintal",pontos:-10,feedback:"Coleira em pânico machuca e não acalma."}]},
 {titulo:"00h20, silêncio volta",texto:"A rua acalma e todos querem abrir tudo.",opcoes:[{texto:"Espera, confere quintal e só então libera com guia",pontos:20,feedback:"Resto de fogos e portão aberto ainda rendem acidente depois do pico."},{texto:"Abre portão e solta geral",pontos:0,feedback:"A festa acabou, o risco de fuga não."},{texto:"Varre o quintal com o pet solto",pontos:-10,feedback:"Resíduo de fogos pode queimar pata e focinho."}]}];
export function patente(pontos){if(pontos>=100)return "Guardião da noite quieta";if(pontos>=70)return "Protetor treinado";if(pontos>=40)return "Anfitrião em aprendizado";return "Refaça a noite com o roteiro";}
export function analisar(entrada){const e=typeof entrada==="string"?tentarJson(entrada):(entrada||{});const achados=[];const itens=[];
 itens.push({nome:"Personagem",tipo:texto(e.personagem)||"pet"},{nome:"Local",tipo:texto(e.local)||"casa"},{nome:"Lei local",tipo:texto(e.lei)||"não sei"},{nome:"Plano da meia-noite",tipo:texto(e.plano)||"sem plano"});
 if(texto(e.lei)==="nao sei")achados.push(achado("J01","media","Lei local desconhecida","Proibição de estampido varia por estado e município. Saiba a regra e o canal de denúncia antes da festa.","lei"));
 if(texto(e.plano)==="quintal aberto"||texto(e.plano)==="sozinho em casa")achados.push(achado("J02","alta","Plano expõe quem você protege","Quintal aberto e solidão na hora do pico são a combinação da fuga e da crise.",texto(e.plano)));
 if(texto(e.plano)==="perto da janela")achados.push(achado("J03","media","Janela é a pior arquibancada","Perto da janela o estampido chega inteiro e a rota de fuga fica aberta.","janela"));
 if(texto(e.local)==="rua da vizinhanca")achados.push(achado("J04","media","Festa na rua pede plano B","Na rua você não controla quem solta fogos. Combine refúgio interno próximo.","rua"));
 return resultado(achados,itens,["Jogue as seis cenas e refaça até a patente de guardião.","Combine o quarto quieto, o abafador e quem fica junto na meia-noite.","Identifique o pet com placa e microchip conferidos antes da festa.","Salve o canal oficial de denúncia da sua cidade no celular."]);}


export const EXEMPLOS={"risco": {"personagem": "pet", "local": "rua da vizinhanca", "lei": "nao sei", "plano": "quintal aberto"}, "seguro": {"personagem": "todos na casa", "local": "casa com quintal", "lei": "sim, e proibido", "plano": "quarto fechado com companhia"}};
