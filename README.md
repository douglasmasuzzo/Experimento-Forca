# Experimento Forca

Jogo da forca multiplataforma, pensado primeiro para o smartphone.

## Comandos
- `npm ci`: instala as dependências
- `npm run dev`: desenvolvimento
- `npm test`: testes
- `npm run lint`: análise do código
- `npm run build`: versão de produção

## Camadas
| Nome | Função | Descrição |
| --- | --- | --- |
| `domain` | Regras | Regras do jogo: palpites, erros, palavra oculta, vitória e derrota. Não depende das outras camadas nem do React. |
| `application` | Casos de uso | Inicia uma partida, sorteando a palavra, e define o contrato `WordRepository`. Depende de `domain`. |
| `infrastructure` | Dados | Implementa o contrato `WordRepository` com uma lista local de palavras. Depende de `application`. |
| `ui` | Telas | Componentes React e estilos: exibe a partida e recebe os toques. Depende de `application` e `domain`. |

O arquivo `src/main.tsx` conecta as camadas, entregando a lista de palavras à interface.