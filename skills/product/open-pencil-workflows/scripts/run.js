const { spawnSync } = require('node:child_process')

module.exports = function run(operation, readOnly = false) {
  try {
    const [document, page, json, flag, ...extra] = process.argv.slice(2)
    if (!document || !page || !json || extra.length || (flag !== undefined && (readOnly || flag !== '--apply'))) {
      throw Error('Supply DOCUMENT PAGE JSON' + (readOnly ? '' : ' [--apply]'))
    }
    const input = JSON.parse(json)
    if (!Array.isArray(input) || !input.length) throw Error('Supply a nonempty JSON array')
    const code = `
      if (figma.currentPage.id !== ${JSON.stringify(page)}) throw Error("Check the selected page")
      function get(id) {
        const node = figma.getNodeById(id)
        let parent = node
        while (parent && parent.type !== "PAGE") parent = parent.parent
        if (!parent || parent.id !== figma.currentPage.id) throw Error("Check node ID and page: " + id)
        return node
      }
      return await (${operation.toString()})(${JSON.stringify(input)}, get, ${flag === '--apply'})
    `
    const result = spawnSync('openpencil', ['eval', '--document-id', document,
      '--page-id', page, '--stdin', '--json'], { input: code, encoding: 'utf8' })
    if (result.error) throw result.error
    if (result.status !== 0) throw Error(result.stderr || result.stdout || 'Inspect the document before retrying')
    const report = JSON.parse(result.stdout)
    if (!Array.isArray(report)) throw Error(result.stdout)
    console.log(JSON.stringify(report, null, 2))
  } catch (error) {
    console.error(error.message)
    process.exitCode = 1
  }
}
