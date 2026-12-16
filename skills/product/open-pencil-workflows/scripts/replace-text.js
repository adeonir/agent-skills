require('./run.js')(async function (rows, get, apply) {
  const seen = new Set()
  const edits = rows.map(({id, from, to}) => {
    const node = get(id)
    if (node.type !== 'TEXT' || seen.has(id) || !from || node.characters !== from ||
        typeof to !== 'string' || !to.trim() || from === to) throw Error('Check text and unique ID: ' + id)
    seen.add(id)
    if (node.fontName === figma.mixed) throw Error('Edit mixed fonts by range: ' + id)
    return {node, from, to}
  })
  if (apply) {
    await Promise.all(edits.map(({node}) => figma.loadFontAsync(node.fontName)))
    for (const {node, from} of edits) {
      if (node.characters !== from) throw Error('Refresh changed text: ' + node.id)
    }
    for (const {node, to} of edits) node.characters = to
  }
  return edits.map(({node, from, to}) => ({id: node.id, from, to, current: node.characters}))
})
