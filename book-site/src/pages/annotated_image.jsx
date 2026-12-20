import { useState, cloneElement } from "react";

export function AnnotatedImage({ img, annotations = [], debug = false, fit = false, children}) {
    const [size, setSize] = useState(null);
    const [clicks, setClicks] = useState([]);

    const styledImage = cloneElement(img, {
        style: { ...img.props.style, display: "block", width: "100%", height: "auto" },
        onLoad: (e) => {
            setSize({ w: e.target.naturalWidth, h: e.target.naturalHeight });
            img.props.onLoad?.(e);
        }
    });

    const handleClick = (e) => {
        if (!debug || !size) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const x = Math.round(((e.clientX - rect.left) / rect.width) * size.w);
        const y = Math.round(((e.clientY - rect.top) / rect.height) * size.h);

        const prev = clicks[clicks.length - 1];
        console.log(`point: x: ${x}, y: ${y}`);

        if (prev) {
          // Two clicks in a row: print ready-to-paste box and arrow entries
          const bx = Math.min(prev.x, x);
          const by = Math.min(prev.y, y);
          console.log(
            "\n" +
            `box:   { type: "box", x: ${bx}, y: ${by}, w: ${Math.abs(x - prev.x)}, h: ${Math.abs(y - prev.y)} },\n` +
            `arrow: { type: "arrow", x1: ${prev.x}, y1: ${prev.y}, x2: ${x}, y2: ${y} },\n` +
            `textbox:   <TextBox x={${bx}} y={${by}} w={${Math.abs(x - prev.x)}} h={${Math.abs(y - prev.y)}}>\n</TextBox>`
          );
          setClicks([]); // start fresh for the next pair
        } else {
          setClicks([{ x, y }]);
        }
      };

    return (
        <div 
            style={{ 
                position: "relative",
                width: fit && size 
                    ? `min(100cqw, calc(100cqh * ${size.w / size.h}))`
                    : "100%",
            }}
            onClick={handleClick}
        >
            {styledImage}
            {size && (
                <svg
                    viewBox={`0 0 ${size.w} ${size.h}`}
                    style={{ 
                        position: "absolute", 
                        top: 0,
                        left: 0,
                        inset: 0, 
                        width: "100%", 
                        height: "100%",
                        zIndex: 1,
                    }}
                >
                    <defs>
                        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                            <polygon points="0 0, 10 3.5, 0 7" fill="rgb(187,79,68)" />
                        </marker>
                    </defs>
                    {annotations.map((a, i) => {
                        if (a.type === "box") {
                            return <rect key={i} x={a.x} y={a.y} width={a.w} height={a.h}
                            fill="none" stroke={a.stroke ?? "rgb(187,79,68)"} strokeWidth={a.strokeWidth ?? 3}/>;
                        }
                        if (a.type === "arrow") {
                            return <line key={i} x1={a.x1} y1={a.y1} x2={a.x2} y2={a.y2}
                            stroke={a.stroke ?? "rgb(187,79,68)"} strokeWidth={a.strokeWidth ?? 3} markerEnd="url(#arrowhead)"/>;
                        }
                    })}
                    {children}
                </svg>
            )}
        </div>
    );
}



