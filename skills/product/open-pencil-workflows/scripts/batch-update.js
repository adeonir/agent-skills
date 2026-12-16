require('./run.js')(async function (rows, get, apply) {
  const seen = new Set()
  const edits = rows.map(({id, key, from, to}) => {
    const node = get(id)
    if (seen.has(id)) throw Error('Use one change per layer: ' + id)
    seen.add(id)
    const valid = (key === 'name' && typeof to === 'string' && to.trim()) ||
      (key === 'visible' && typeof to === 'boolean') ||
      (key === 'opacity' && Number.isFinite(to) && to >= 0 && to <= 1)
    if (!valid || node[key] !== from || from === to) throw Error('Check property and current value: ' + id)
    return {node, key, from, to}
  })
  if (apply) for (const {node, key, to} of edits) node[key] = to
  return edits.map(({node, key, from, to}) => ({id: node.id, key, from, to, current: node[key]}))
})
