// Exécuter avec node --test _tests/comparaison.test.mjs
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'
import { runInNewContext } from 'node:vm'

const read = file => readFileSync(new URL('../' + file, import.meta.url), 'utf8')
const script = read('assets/comparaison.js')
const template = read('_includes/comparaison.html')

function setup() {
  const elements = {}
  for (const [tag, id] of template.matchAll(/<[^>]*\sid="([^"]+)"[^>]*>/g)) {
    const value = tag.match(/ value="([^"]+)"/)?.[1]
    elements[id] = {
      id, value, defaultValue: value, hidden: tag.includes(' hidden'),
      get valueAsNumber() { return Number(this.value) },
      setAttribute(key, text) { this[key] = text },
      addEventListener(event, callback) { this[event] = callback }
    }
  }
  assert.equal(elements.comparaison.hidden, true)
  runInNewContext(script, { document: { getElementById: id => elements[id] } })
  return elements
}

test('Exemple initial, égalité au seuil et retour aux valeurs de départ', () => {
  const el = setup()
  assert.equal(el.comparaison.hidden, false)
  assert.equal(el['cout-a'].textContent, '50\u00a0min')
  assert.equal(el['cout-b'].textContent, '22\u00a0min')
  assert.match(el.conclusion.textContent, /outil B fait gagner 28/)
  el.urgence.value = '1.5'
  el.comparaison.input()
  assert.equal(el.urgence['aria-valuetext'], '1,5\u00a0min')
  assert.equal(el['cout-b'].textContent, '15\u00a0min')
  assert.match(el.conclusion.textContent, /coûtent autant/)
  el.alerte.value = '2'
  el.comparaison.input()
  assert.match(el.conclusion.textContent, /outil A fait gagner 12/)
  el.retablir.click()
  assert.equal(el.urgence.value, '5')
  assert.equal(el.alerte.value, '1')
  assert.match(el.conclusion.textContent, /outil B fait gagner 28/)
})

test('Les 3 721 combinaisons reflètent les deux lignes d’erreurs du tableau', () => {
  const el = setup()
  const guide = read('guide.md')
  function row(label) {
    return guide.split('\n').find(line => line.includes('| ' + label + ' |'))
      .split('|').slice(2, 4).map(Number)
  }
  const missed = row('Urgences manquées')
  const falseAlarms = row('Fausses alertes')
  for (let u = 0; u <= 30; u += 0.5) {
    for (let f = 0; f <= 30; f += 0.5) {
      el.urgence.value = String(u)
      el.alerte.value = String(f)
      el.comparaison.input()
      const [a, b] = [0, 1].map(i => missed[i] * u + falseAlarms[i] * f)
      assert.equal(el['cout-a'].textContent, String(a).replace('.', ',') + '\u00a0min')
      assert.equal(el['cout-b'].textContent, String(b).replace('.', ',') + '\u00a0min')
      assert.match(el.conclusion.textContent, a === b ? /autant/ : a < b ? /outil A/ : /outil B/)
    }
  }
})
