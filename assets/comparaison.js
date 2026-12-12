(() => {
  const panel = document.getElementById('comparaison')
  const urgency = document.getElementById('urgence')
  const falseAlert = document.getElementById('alerte')
  const format = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 })
  const minutes = value => format.format(value) + '\u00a0min'

  function refresh() {
    // Seules les erreurs du tableau coûtent du temps. Les pas de 0,5 restent exacts.
    const u = urgency.valueAsNumber
    const f = falseAlert.valueAsNumber
    const a = 10 * u
    const b = 2 * u + 12 * f
    for (const input of [urgency, falseAlert]) {
      const text = minutes(input.valueAsNumber)
      input.setAttribute('aria-valuetext', text)
      document.getElementById('duree-' + input.id).textContent = text
    }
    document.getElementById('cout-a').textContent = minutes(a)
    document.getElementById('cout-b').textContent = minutes(b)
    document.getElementById('conclusion').textContent = a === b
      ? 'Les deux outils coûtent autant sur ce lot.'
      : 'L’outil ' + (a < b ? 'A' : 'B') + ' fait gagner ' + minutes(Math.abs(a - b)) + ' sur ce lot.'
  }

  panel.addEventListener('input', refresh)
  document.getElementById('retablir').addEventListener('click', () => {
    urgency.value = urgency.defaultValue
    falseAlert.value = falseAlert.defaultValue
    refresh()
  })
  refresh()
  panel.hidden = false
})()
