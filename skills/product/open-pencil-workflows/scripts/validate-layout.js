require('./run.js')(async function (ids, get) {
  const findings = []
  // Children of a GROUP keep coordinates in the space of the nearest non-group ancestor.
  function visit(parent, frame = parent) {
    if (!parent.children || parent.visible === false) return
    const siblings = []
    for (const child of parent.children) {
      if (child.visible === false) continue
      const {id, x, y, width, height} = child
      const right = x + width
      const bottom = y + height
      if (child.rotation) {
        findings.push({kind: 'rotated', id})
      // The plugin API exposes no skew field; an unrotated layer with a slanted y axis is skewed.
      } else if (Math.abs(child.relativeTransform[0][1]) > 1e-6) {
        findings.push({kind: 'skewed', id})
      } else {
        if (x < 0 || y < 0 || right > frame.width || bottom > frame.height) {
          findings.push({kind: frame.clipsContent ? 'clipped' : 'overflow', id, parent: frame.id})
        }
        for (const other of siblings) {
          if (x < other.right && right > other.x && y < other.bottom && bottom > other.y) {
            findings.push({kind: 'overlap', id, other: other.id, parent: parent.id})
          }
        }
        siblings.push({id, x, y, right, bottom})
      }
      visit(child, child.type === 'GROUP' ? frame : child)
    }
  }
  for (const id of ids) {
    const root = get(id)
    if (!root.children || root.visible === false) throw Error('Choose a visible frame: ' + id)
    visit(root)
  }
  return findings
}, true)
