import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const fixture = new URL('../data/site.json', import.meta.url)

test('合成记录保留工位所需的设备与关联事实', async () => {
    const d = JSON.parse(await readFile(fixture, 'utf8'))
    const [up, down] = d.links
    assert.equal(up.from, down.to)
    assert.notDeepEqual(up.delayMs, down.delayMs)
    assert.equal(d.script[1].after.req, d.script[0].req)
    assert(!Object.hasOwn(d.script[3], 'after'))
    assert(new Set(d.nodes.map(n=>n.clock)).size > 1)
})
