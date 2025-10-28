import React, { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  applyEdgeChanges,
  applyNodeChanges,
  addEdge
} from 'reactflow'
import 'reactflow/dist/style.css'
import { toPng } from 'html-to-image'
import { buildTree } from '../utils'

const NODE_WIDTH = 180
const NODE_HEIGHT = 60
const GAP_X = 40
const GAP_Y = 80

const TreeBuilder = forwardRef(({ data }, ref) => {
  const [nodes, setNodes] = useState([])
  const [edges, setEdges] = useState([])
  const [searchPath, setSearchPath] = useState('')
  const [message, setMessage] = useState('')
  const rfInstance = useRef(null)

  useImperativeHandle(ref, () => ({
    clear: () => {
      setNodes([])
      setEdges([])
    }
  }))

  useEffect(() => {
    if (!data) {
      setNodes([])
      setEdges([])
      return
    }
    const { nodes: builtNodes, edges: builtEdges } = buildTree(data)
    setNodes(builtNodes)
    setEdges(builtEdges)
  }, [data])

  const onNodesChange = useCallback(changes => setNodes(ns => applyNodeChanges(changes, ns)), [])
  const onEdgesChange = useCallback(changes => setEdges(es => applyEdgeChanges(changes, es)), [])
  const onConnect = useCallback(params => setEdges(es => addEdge(params, es)), [])

  const handleSearch = useCallback(() => {
    setMessage('')
    if (!searchPath) { setMessage('Enter a JSON path (e.g. S.user.address.city)'); return }
    // normalize path: remove leading $ or S or root dot
    const p = searchPath.trim().replace(/^(\$|S)\.?/, '')
    // find matching node by stored path
    const found = nodes.find(n => n.data && n.data.path === p)
    if (!found) {
      setMessage('No match found')
      return
    }
    // highlight node by updating its style
    setNodes(ns => ns.map(n => ({
      ...n,
      style: { ...(n.style || {}), border: n.id === found.id ? '3px solid #ff0066' : (n.data?.type === 'object' ? '2px solid #6b5cf6' : n.data?.type === 'array' ? '2px solid #2fb86f' : '2px solid #f59e0b')}
    })))
    // pan to node (center it)
    const x = found.position.x
    const y = found.position.y
    if (rfInstance.current?.setViewport) {
      // use setViewport to center at that node
      rfInstance.current.setViewport({ x: -x + window.innerWidth / 2 - NODE_WIDTH/2, y: -y + window.innerHeight / 2 - NODE_HEIGHT/2, zoom: 1.2 }, { duration: 400 })
    }
    setMessage('Match found')
  }, [searchPath, nodes])

  const handleCopyPath = useCallback((path) => {
    navigator.clipboard?.writeText(path).then(() => setMessage('Copied path to clipboard'))
  }, [])

  const exportImage = useCallback(() => {
    const el = document.querySelector('.react-flow')
    if (!el) return
    toPng(el)
      .then(dataUrl => {
        const a = document.createElement('a')
        a.href = dataUrl
        a.download = 'json-tree.png'
        a.click()
      })
      .catch(e => console.error(e))
  }, [])

  const nodeClick = useCallback((_, node) => {
    if (node?.data?.path) handleCopyPath(node.data.path)
  }, [handleCopyPath])

  return (
    <div className="tree-wrapper">
      <div className="searchbar">
        <input value={searchPath} onChange={e => setSearchPath(e.target.value)} placeholder='S.user.address.city' />
        <button onClick={handleSearch}>Search</button>
        <button onClick={exportImage}>Download PNG</button>
      </div>

      <div className="flow-container" style={{ height: '70vh', border: '1px solid #ddd' }}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={nodeClick}
          fitView
          attributionPosition="bottom-left"
          onInit={instance => { rfInstance.current = instance }}
        >
          <Background />
          <MiniMap nodeStrokeColor={n => n.data?.type === 'object' ? '#6b5cf6' : n.data?.type === 'array' ? '#2fb86f' : '#f59e0b'} />
          <Controls />
        </ReactFlow>
      </div>

      <div className="message">{message}</div>
    </div>
  )
})

export default TreeBuilder
