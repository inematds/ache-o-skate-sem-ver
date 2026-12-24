# Playbook: do zero ao simulador funcionando

Da pasta vazia até o robô vendado achando o skate na tela. Cada fase termina com uma conferência.

## O que você vai ter no fim

```
ache-o-skate-sem-ver/
├── kit/
│   ├── index.html      página e estilo
│   ├── sentir.js       a conta e o programa que procura
│   ├── simulador.js    desenho e controles
│   └── textos.js       textos PT, EN e ES
└── tests/
    └── sentir.test.js
```

```mermaid
flowchart LR
  P[Pé mandado para baixo do chão] --> B[Bate no chão ou no skate]
  B --> J[Joelho e quadril param antes]
  J --> H[Altura do pé]
  H --> D{Chão, skate ou ponta?}
  D --> N[Próximo lugar para pisar]
  N --> P
```

## Fase 1: a perna

Vista de lado; x para a direita, z para cima, chão em z = 0. Medidas de exemplo, em metros:

| Medida | Valor |
|---|---|
| Coxa e canela | 0,36 cada |
| Altura do quadril | 0,68 |
| Quadril atrás do pé | 0,12 |
| Tornozelo acima da sola | 0,06 |

**Pedido para a IA:** "Crie `kit/sentir.js` com essas medidas. Escreva `angulos(dx, dz)`, que recebe a posição do tornozelo em relação ao quadril e devolve os ângulos do quadril e do joelho pela lei dos cossenos, e `posicao(ângulos)`, que faz o caminho de volta."

**Confira:** posição → ângulos → posição devolve o mesmo ponto.

## Fase 2: o toque

Skate de 0,79 m, shape a 0,11 m do chão, pontas de 0,14 m que sobem mais 0,055 m.

**Pedido para a IA:** "Escreva `altura(skate, x)` e `tocar(skate, x, acaso)`. No toque, o pé é mandado para z = −0,02 e para na altura do que estiver embaixo. Devolva a diferença em graus entre o ângulo mandado e o medido, com até 0,3 grau de erro sorteado, e a altura calculada só a partir dos ângulos medidos. Abaixo de 5 cm é chão, até 12,5 cm é shape, acima é ponta."

**Confira:** no chão o joelho difere uns 7 graus; no shape, uns 36.

## Fase 3: o programa que procura

**Pedido para a IA:** "Escreva `proximo(toques)`, que recebe só a lista de toques já dados, nunca o skate. Sem skate achado, pise em 0, 0,6, −0,6, 1,2 e −1,2. Com skate achado, vá para a direita até encontrar chão e divida o intervalo ao meio até sobrarem 3 cm. A resposta é o meio."

**Confira:** `node --test tests/sentir.test.js`. Os testes que não podem faltar:
1. com erro de sensor, chão e skate nunca se confundem em 2.000 toques;
2. `proximo` tem um parâmetro só;
3. em 1.000 skates normais e 1.000 compridos, o erro fica em até 2 cm e o programa usa no máximo 12 toques.

## Fase 4: o desenho

**Pedido para a IA:** "Desenhe num canvas 2D, sem biblioteca, um robô de lado com venda nos olhos. A perna da frente usa `angulos`. A sala fica escura e o skate só aparece com a luz acesa. Cada toque deixa uma marca: cinza para chão, verde-água para shape, amarela para ponta. Um contorno tracejado mostra até onde o pé foi mandado."

**Confira:** abra `kit/index.html?semente=14&demo=busca`. O programa acha a ponta em 7 toques e a luz acende.

## Fase 5: os controles e os idiomas

- Tocar na sala pisa naquele lugar; o controle deslizante e o botão "Tocar aqui" fazem o mesmo pelo teclado.
- "A ponta está aqui" marca, acende a luz e mostra o erro em centímetros.
- Todo texto fica em `kit/textos.js`, com as mesmas chaves nos três idiomas.

**Confira:** abra em 360 px de largura, sem rolagem para o lado, nos três idiomas.

## Fase 6: publicar

1. Crie o repositório e copie `.github/workflows/pages.yml`.
2. Em Settings → Pages, escolha "GitHub Actions".
3. `git push`. O endereço sai como `https://<sua-conta>.github.io/<repositório>/kit/`.

## O que este projeto não ensina

Não ensina a treinar um robô. A pesquisa que inspirou o kit treinou uma política por manobra em simulação (Isaac Lab, PPO) e levou para um Unitree G1: [arXiv:2612.11084](https://arxiv.org/abs/2612.11084).
