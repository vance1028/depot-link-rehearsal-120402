import assert from 'node:assert/strict'
import { createServer } from 'node:net'
import { once } from 'node:events'
import test from 'node:test'
import aedes from 'aedes'
import { connectAsync } from 'mqtt'

test('本地 MQTT 环境支持两个客户端之间的 QoS 1 消息', { timeout: 4000 }, async t => {
  const broker = aedes()
  const server = createServer(broker.handle)
  t.after(async () => {
    await new Promise(resolve => broker.close(resolve))
    await new Promise(resolve => server.close(resolve))
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  const address = 'mqtt://127.0.0.1:' + server.address().port
  const clientOptions = { clean: false, reconnectPeriod: 0 }
  const observer = await connectAsync(address, { ...clientOptions, clientId:'environment-observer' })
  const bench = await connectAsync(address, { ...clientOptions, clientId:'environment-bench' })
  try {
    await observer.subscribeAsync('depot/bench/out', { qos:1 })
    const incoming = once(observer, 'message')
    await bench.publishAsync('depot/bench/out', '{"kind":"hello","node":"bench","boot":"b1"}', { qos:1 })
    const [topic, message, packet] = await incoming
    assert.equal(topic, 'depot/bench/out')
    assert.equal(packet.qos, 1)
    assert.equal(JSON.parse(message.toString()).node, 'bench')
  } finally {
    await Promise.all([observer.endAsync(), bench.endAsync()])
  }
})
