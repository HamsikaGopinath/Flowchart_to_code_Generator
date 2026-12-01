const NODES = [
  { type:"start",    label:"Start",    color:"#48bb78", cls:"pill" },
  { type:"end",      label:"End",      color:"#fc8181", cls:"pill" },
  { type:"input",    label:"Input",    color:"#b794f4", cls:"parallelogram-in" },
  { type:"process",  label:"Process",  color:"#63b3ed", cls:"rect" },
  { type:"decision", label:"Decision", color:"#f6ad55", cls:"diamond" },
  { type:"output",   label:"Output",   color:"#4fd1c5", cls:"parallelogram-out" },
];

export default function Palette({ nodeCount, onClear, onAutoLayout }) {
  const onDragStart = (e, type, label) => {
    e.dataTransfer.setData("application/reactflow", type);
    e.dataTransfer.setData("application/reactflow-label", label);
    e.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="palette">
      <div className="palette-header"><h2>Components</h2></div>
      <div className="palette-items">
        {NODES.map(n => (
          <div key={n.type} className="palette-item" draggable
            onDragStart={e => onDragStart(e, n.type, n.label)}>
            <div className={`node-preview ${n.cls}`} style={{ borderColor: n.color, color: n.color }}>
              {n.type !== "decision" && <span style={n.type === "input" ? { transform:"skewX(12deg)" } : n.type === "output" ? { transform:"skewX(-12deg)" } : {}}>
                {n.label}
              </span>}
            </div>
            <span className="node-label">{n.label}</span>
          </div>
        ))}
      </div>
      <div className="palette-footer">
        <div className="count"><span>Nodes on canvas</span><strong>{nodeCount}</strong></div>
        <button className="btn" onClick={onAutoLayout}>Auto Layout</button>
        <button className="btn danger" onClick={onClear}>Clear Canvas</button>
      </div>
    </aside>
  );
}