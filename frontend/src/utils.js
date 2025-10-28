/**
 * Utility to build nodes and edges from a JSON object.
 * This produces a simple top-down layout (not extremely optimized).
 */

let idCounter = 1
const nextId = () => 'n' + (idCounter++)

function createNode(label, type, path, x, y, value = null) {
  const color = type === 'object' ? '#6b5cf6' : type === 'array' ? '#2fb86f' : '#f59e0b'
  return {
    id: nextId(),
    position: { x, y },
    data: { label, type, path, value },
    style: {
      width: 180,
      height: 60,
      borderRadius: 8,
      border: '2px solid ' + color,
      padding: 8,
      background: '#fff'
    }
  }
}

function buildTree(data) {
  idCounter = 1
  const nodes = []
  const edges = []

  function walk(node, path, depth, xOffset) {
    const baseX = xOffset
    const baseY = depth * 120
    if (Array.isArray(node)) {
      const n = createNode('Array', 'array', path, baseX, baseY)
      nodes.push(n)
      node.forEach((item, idx) => {
        const childPath = path ? `${path}[${idx}]` : `[${idx}]`
        const child = walk(item, childPath.replace(/^\./, ''), depth + 1, baseX + idx * 260)
        edges.push({ id: 'e' + n.id + '-' + child.id, source: n.id, target: child.id })
      })
      return n
    } else if (node && typeof node === 'object') {
      const n = createNode('Object', 'object', path, baseX, baseY)
      nodes.push(n)
      const keys = Object.keys(node)
      keys.forEach((k, idx) => {
        const childPath = path ? `${path}.${k}` : k
        const child = walk(node[k], childPath.replace(/^\./, ''), depth + 1, baseX + idx * 260)
        edges.push({ id: 'e' + n.id + '-' + child.id, source: n.id, target: child.id })
      })
      return n
    } else {
      const label = typeof node === 'string' ? `"${node}"` : String(node)
      const n = createNode(label, 'primitive', path, baseX, baseY, node)
      nodes.push(n)
      return n
    }
  }

  // For root, if it's object we'll expand its keys horizontally
  if (Array.isArray(data)) {
    const root = walk(data, '', 0, 0)
  } else if (data && typeof data === 'object') {
    // create a virtual root so everything has a parent
    const root = createNode('Root', 'object', '', 0, 0)
    nodes.push(root)
    const keys = Object.keys(data)
    keys.forEach((k, idx) => {
      const childPath = k
      const child = walk(data[k], childPath, 1, idx * 260)
      edges.push({ id: 'e' + root.id + '-' + child.id, source: root.id, target: child.id })
    })
  } else {
    // primitive root
    const root = createNode(String(data), 'primitive', '', 0, 0)
    nodes.push(root)
  }

  return { nodes, edges }
}

export { buildTree }
