# Especialistas e arsenal

Práticas aplicadas do arsenal vigente: frescor com validade, canário A49, actions fixadas por SHA com actions.lock, design-lint com ratchet, gate visual com matriz de larguras, console silencioso, SBOM, SAST, segredos em histórico completo, drill de rollback e dependências com cooldown. Detalhe de nascimento em docs/AUDITORIA-NASCIMENTO.md.

## Cadeia referência, decisão e evidência (arsenal aplicado)

Arsenal é para aplicar, não para colecionar (reforço de 2026-12-31). Referências estudadas em referencias-github-arsenal.md e na fila A108 da varredura de 2026-12-31:

| Referência estudada | Decisão que sustentou | Evidência no produto |
|---|---|---|
| godotengine/godot | jogo por cenas com decisão, feedback e placar | CENAS em src/lib/nucleo.js e renderização em src/main.js |
| dylantarre/animation-principles (varredura 2026-12-31, A108) | movimento projetado com respiro e respeito a movimento reduzido | media prefers-reduced-motion em src/styles.css |
| pixijs/sound (varredura 2026-12-31, A108) | não aplicável por superfície: jogo sobre estampido não usa som, para não reproduzir o estímulo que treina evitar | ausência de áudio declarada aqui e na interface |

Referência pertinente sem aplicação reprova e corrige na mesma passada. Não aplicável só por superfície inexistente, nomeado na tabela quando for o caso.
