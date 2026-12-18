
export const textBoxDefaults = {
    boxSizing: "border-box",
    width: "100%",
    height: "100%",
    padding: 4,
    background: "rgb(187,79,68)",
    border: `1px solid rgb(127, 53, 13)`,
    color: "white",
    fontFamily: "inherit",
    fontSize: 32,
    lineHeight: 1.2,
    padding: 0,
}

export default function TextBox({ x, y, w, h, className, style, children}) {
    return (
        <foreignObject x={x} y={y} width={w} height={h}>
            <div className={className} style={{...textBoxDefaults, ...style}}>
                {children}
            </div>
        </foreignObject>
    );
}

