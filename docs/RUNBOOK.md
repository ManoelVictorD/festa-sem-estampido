# Operação do Festa sem Estampido

É um jogo de uma noite: onde ficar, o que fechar e quando denunciar
para proteger pet, idoso e pessoa com TEA do fogos com estampido. A
operação é a página do jogo e a fonte das leis municipais e estaduais
que sustentam cada cena.

## Publicar uma noite nova

Cena nova entra em `src/lib/nucleo.js` com a lei que a sustenta e a
data da fonte, e a página sobe pelo Pages depois de `npm test` e do
gate visual. Captura de tela da vitrine é regenerada quando a cena
muda, porque imagem velha prometendo cena que não existe é defeito
de produto, não detalhe.

## Saúde da página e da fonte

O monitoramento horário abre o jogo e confere título e
security.txt. A fonte das proibições tem validade declarada e o gate
de frescor reprova vencida: lei revogada ou nova proibição muda a
resposta certa da cena, então conteúdo vencido é incidente de
conteúdo, tratado como queda.

## Cena com resposta errada

Quando alguém relata que o jogo premiou a escolha errada, o
diagnóstico separa lei de desenho: a proibição vale naquele lugar e
naquela data? O plano escolhido protege de verdade quem está na cena
ou só fecha a janela e deixa o pet no quintal? Caso confirmado vira
teste da cena antes da correção, e a explicação da carta passa a
citar a lei pelo número.

## Voltar atrás

Rollback é republicar o commit anterior da página; placar de quem
jogou não é guardado em servidor, então nada se perde além da cena
nova. Se a cena errada ficou no ar em noite de festa, a reversão é
imediata e a correção volta depois com teste, nunca o contrário.

## Quem recebe o relato

Relato de lei errada chega com município, número da lei e data, pelo
issue do repositório; relato com dado de pessoa vai pelo canal
privado. O mantenedor registra a fonte conferida, a cena ajustada e
a data em que a validade da fonte foi renovada, para a próxima
temporada de festas começar com o recorte em dia.
