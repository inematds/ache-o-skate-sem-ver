// node --test tests/sentir.test.js
const test = require('node:test');
const assert = require('node:assert');
const S = require('../kit/sentir.js');
const perto = (a, b, e) => assert.ok(Math.abs(a - b) < e, `${a} deveria ser ${b}`);
const skate = { centro: 0.2, comp: S.G.curto };

test('ida e volta da perna: posição -> juntas -> posição', () => {
  for (const [x, z] of [[0.12, -0.64], [0.05, -0.5], [0.3, -0.6]]) { const p = S.posicao(S.angulos(x, z)); perto(p.dx, x, 1e-9); perto(p.dz, z, 1e-9); }
});
test('no chão a junta também para antes, porque o pé foi mandado para baixo do chão', () => {
  const t = S.tocar(skate, 1.4); assert.strictEqual(t.tipo, 'chao'); perto(t.h, 0, 1e-9); assert.ok(t.difJoelho > 1);
});
test('em cima do shape o joelho para bem antes do que no chão', () => {
  assert.ok(S.tocar(skate, 0.2).difJoelho > S.tocar(skate, 1.4).difJoelho + 5);
});
test('a ponta é mais alta que o meio', () => {
  assert.strictEqual(S.tocar(skate, 0.2).tipo, 'shape'); assert.strictEqual(S.tocar(skate, S.pontaDireita(skate) - 0.01).tipo, 'ponta');
});
test('a altura sai das juntas, não do skate: medida igual dá altura igual', () => {
  const t = S.tocar(skate, 0.2), p = S.posicao(t.mediu); perto(p.dz + S.G.quadril - S.G.tornozelo, t.h, 1e-12);
});
test('com erro no sensor, chão e skate não se confundem', () => {
  const r = S.sorte(7);
  for (let i = 0; i < 2000; i++) { const x = r() * 3.2 - 1.6, t = S.tocar(skate, x, r); assert.strictEqual(t.tipo === 'chao', S.altura(skate, x) === 0, `x=${x} h=${t.h}`); }
});
test('o programa só decide pelos toques: não recebe o skate', () => {
  assert.strictEqual(S.proximo.length, 1); assert.deepStrictEqual(S.proximo([]), { x: 0, fase: 'procura' });
});
for (const [nome, comprido] of [['normal', false], ['comprido', true]]) test(`1.000 skates (${nome}): o programa acha a ponta com até 2 cm de erro`, () => {
  let pior = 0, soma = 0, max = 0;
  for (let i = 1; i <= 1000; i++) { const s = S.novoSkate(i, comprido), r = S.resolver(s, i); assert.ok(r.resposta !== null, `semente ${i}`); pior = Math.max(pior, r.erro); soma += r.toques.length; max = Math.max(max, r.toques.length); }
  console.log(`${nome}: pior erro ${(pior * 100).toFixed(1)} cm, média ${(soma / 1000).toFixed(1)} toques, máximo ${max}`);
  assert.ok(pior <= 0.02); assert.ok(max <= 12);
});
test('a mesma semente dá o mesmo skate', () => assert.deepStrictEqual(S.novoSkate(5), S.novoSkate(5)));
