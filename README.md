# Festa sem Estampido

Jogo de uma noite de festa: decida onde ficar, o que fechar e quando denunciar para proteger pet, idoso e pessoa com TEA do estampido.

![Captura da ferramenta no computador](public/screenshots/desktop-1440.png)

## O problema

Prefeituras e estados reforçaram em dezembro/2026 a proibição de fogos com estampido, como SP pela Lei 17.389/2021, SC pela Lei 19.764/2026 e TO pela Lei 4.133/2023, para proteger animais, idosos e pessoas com TEA (Prefeituras de Vinhedo, Joinville e Colombo; Defensoria TO, 15 a 18/12/2026).

## Como usar

Abra a demonstração em https://manoelvictord.github.io/festa-sem-estampido/ ou rode localmente com qualquer servidor estático. Use um exemplo pronto, ajuste os campos e leia o veredito, os achados e o roteiro. Tudo roda localmente: sem conta, sem envio, sem senha e sem conexão de rede na página.

CLI: `node bin/festa-sem-estampido.mjs` lê JSON da entrada padrão ou de arquivo e devolve o veredito. Código de saída 2 quando a nota fica abaixo de 60.

## Recorte e fontes

Fonte do caso: Prefeituras de Vinhedo, Joinville e Colombo e Defensoria TO, 15 a 18/12/2026; análise de mercado de 22/12/2026. Verificado em 2026-12-31, com validade declarada no núcleo e gate de frescor que falha ao vencer. O que a fonte não publica aparece como não publicado, nunca como zero inventado. Ferramenta educativa: não substitui orientação profissional nem a conferência na fonte original.

## Desenvolvimento

`npm test` roda a suíte, `npm run coverage` mede cobertura com limiar, `npm run check` confere frescor e higiene, `npm run gate-visual` confere console, acessibilidade, regressão visual e matriz de larguras. Zero dependência de runtime.

## Licença

MIT. Projeto de portfólio de Manoel Victor Duarte.


Canário A49 de detecção plantado para este repositório: https://canarytokens.com/feedback/2etjfjwzwh8ubrg4o0javlfl4/contact.php (nunca acesse esta URL; ela existe para alertar o mantenedor se o conteúdo for copiado para fora do contexto).
