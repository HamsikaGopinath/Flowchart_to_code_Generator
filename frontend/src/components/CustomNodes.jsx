import { memo, useState } from "react";
import { Handle, Position } from "reactflow";

const hs = { width: 10, height: 10, background: "#4a5568", border: "2px solid #718096" };

function BaseNode({ id, data, isConnectable, shapeClass, borderColor, children }) {
  const [editing, setEditing] = useState(false);
  const [label, setLabel] = useState(data.label);

  const commit = () => { setEditing(false); if (data.onChange) data.onChange(id, label); };

  return (
    <div
      onDoubleClick={() => setEditing(true)}
      style={{ border: `2px solid ${borderColor}`, background: "#0f1117", color: "#e2e8f0",
               display: "flex", alignItems: "center", justifyContent: "center",
               minWidth: 120, minHeight: 48, fontSize: 12, fontWeight: 500,
               position: "relative", cursor: "default" }}
      className={shapeClass}
    >
      <Handle type="target" position={Position.Top} isConnectable={isConnectable} style={hs} />

      <div style={{ padding: "6px 12px", textAlign: "center" }}>
        {editing ? (
          <input autoFocus value={label}
            onChange={e => setLabel(e.target.value)}
            onBlur={commit}
            onKeyDown={e => e.key === "Enter" && commit()}
            style={{ background: "transparent", border: "none", outline: "none",
                     color: "#e2e8f0", fontSize: 12, textAlign: "center", width: "100%" }}
          />
        ) : data.label}
      </div>

      {data.nodeType === "decision" ? (
        <>
          <Handle type="source" position={Position.Bottom} id="yes" isConnectable={isConnectable} style={hs} />
          <span style={{ position:"absolute", bottom:-18, left:"50%", transform:"translateX(-50%) rotate(-45deg)",
                         fontSize:9, color:"#68d391" }}>Yes</span>
          <Handle type="source" position={Position.Right} id="no" isConnectable={isConnectable} style={hs} />
          <span style={{ position:"absolute", right:-20, top:"50%", transform:"translateY(-50%) rotate(-45deg)",
                         fontSize:9, color:"#fc8181" }}>No</span>
        </>
      ) : (
        <Handle type="source" position={Position.Bottom} isConnectable={isConnectable} style={hs} />
      )}
      {children}
    </div>
  );
}

export const StartNode   = memo(p => <BaseNode {...p} shapeClass="pill" borderColor="#48bb78" />);
export const EndNode     = memo(p => <BaseNode {...p} shapeClass="pill" borderColor="#fc8181" />);
export const ProcessNode = memo(p => <BaseNode {...p} shapeClass="rect" borderColor="#63b3ed" />);
export const InputNode   = memo(p => <BaseNode {...p} shapeClass="parallelogram-in" borderColor="#b794f4" />);
export const OutputNode  = memo(p => <BaseNode {...p} shapeClass="parallelogram-out" borderColor="#4fd1c5" />);

export const DecisionNode = memo(p => (
  <BaseNode {...p} borderColor="#f6ad55"
    shapeClass="diamond"
    style={{ width: 100, height: 100, transform: "rotate(45deg)" }}
  />
));

export const nodeTypes = {
  start: StartNode, end: EndNode, process: ProcessNode,
  decision: DecisionNode, input: InputNode, output: OutputNode,
};