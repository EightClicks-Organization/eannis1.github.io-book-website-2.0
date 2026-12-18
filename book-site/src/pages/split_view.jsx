import { useRef, useState } from "react";
import { useLayoutEffect } from "react";
import { useCallback } from "react";

function useIsOverflowing(step) {
    const ref = useRef(null);
    const [isOverflowing, setIsOverflowing] = useState(false);

    useLayoutEffect(() => {
        const el = ref.current;
        if (!el) return;
        
        const check = () => {
            setIsOverflowing(el.scrollHeight > el.clientHeight);
        }
        check();
        const observer = new ResizeObserver(check);
        observer.observe(el);

        Array.from(el.children).forEach((child) => observer.observe(child));
        return () => observer.disconnect();
    }, [step]);

    return [ref, isOverflowing];
}

const DESIGN_WIDTH = 800;
const MIN_PANE = 300;

export function SplitView({ steps, src, title, direction = 'row' }) {
    const [index, setIndex] = useState(0);
    const [size, setSize] = useState(null);       // instructions pane size in px, null = CSS default
    const [dragging, setDragging] = useState(false);
    const [frameStyle, setFrameStyle] = useState({});

    const splitRef = useRef(null);
    const previewRef = useRef(null);

    const step = steps[index];
    const isFirst = index === 0;
    const isLast = index === steps.length - 1;
    const isRow = direction === 'row';

    const [overflowRef, isOverflowing] = useIsOverflowing(step);

    useLayoutEffect(() => {
        const el = previewRef.current;
        if (!el) return;
        
        const update = () => {
            const { width, height } = el.getBoundingClientRect();
            if (!width || !height) return;
            
            const scale = Math.min(1, width / DESIGN_WIDTH);
            setFrameStyle({
                width: scale === 1 ? '100%' : `${DESIGN_WIDTH}px`,
                height: `${height / scale}px`,
                transform: `scale(${scale})`,

            })
        }

        update();
        const ro = new ResizeObserver(update);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    /* ---------- dragging ---------- */
    // Keeps both sections within Min_pane
    const clampSize = useCallback((px) => {
        const rect = splitRef.current.getBoundingClientRect();
        const total = isRow ? rect.width : rect.height;
        return Math.max(MIN_PANE, Math.min(px, total - MIN_PANE));
    }, [isRow]);

    // Divider knows mouse events even if leaves divider size
    const onPointerDown = (e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
    };

    const onPointerMove = (e) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
        const rect = splitRef.current.getBoundingClientRect();
        setSize(clampSize(isRow ? e.clientX - rect.left : e.clientY - rect.top));
    }

    const onPointerUp = (e) => {
        e.currentTarget.releasePointerCapture(e.pointerId);
        setDragging(false);
    }

    const onKeyDown = (e) => {
        const step = e.shiftKey ? 50 : 10;
        const current = size ?? (isRow
            ? splitRef.current.querySelector('.split-instructions').getBoundingClientRect().width
            : splitRef.current.querySelector('.split-instructions').getBoundingClientRect().height);
        const dec = isRow ? 'ArrowLeft' : 'ArrowUp';
        const inc = isRow ? 'ArrowRight' : 'ArrowDown';
        if (e.key === dec) { e.preventDefault(); setSize(clampSize(current - step)); }
        if (e.key === inc) { e.preventDefault(); setSize(clampSize(current + step)); }
    }

    const instructionStyle = size === null
        ? undefined
        : { flex: 'none', [isRow ? 'width' : 'height']: `${size}px` };

    return (
        <div 
            ref={splitRef}
            className={`split split-${direction}${dragging ? ' dragging' : ''}`}
        >
            <section 
                className="split-instructions" 
                style={instructionStyle}
            >
                <div 
                    ref={overflowRef}
                    className={"step-body"}
                    style={{ paddingInline: isOverflowing ? "10px 10px" : 0 }}
                >
                    <h2>{step.title}</h2>
                    {step.content}
                </div>
                <div className={"step-nav"}>
                    <button onClick={() => setIndex(index - 1)} disabled={isFirst}>
                        Back
                    </button>
                    <p className="step-count">
                        Step {index + 1} of {steps.length}
                    </p>
                    <button onClick={() => setIndex(index + 1)} disabled={isLast}>
                        Next
                    </button>
                </div>
            </section>

            <div 
                className={"divider"}
                role="separator"
                aria-orientation={isRow ? "vertical" : "horizontal"}
                aria-label="Resize panels"
                tabIndex={0}
                onPointerDown={onPointerDown}
                onPointerUp={onPointerUp}
                onPointerMove={onPointerMove}
                onKeyDown={onKeyDown}
                onDoubleClick={() => setSize(null)}
            >
                <span className="divider-grip" aria-hidden="true" />
            </div>


            <div className="split-preview" ref={previewRef}>
                <iframe 
                    className="split-frame" 
                    src={src}
                    title={title}
                    style={frameStyle}
                />
            </div>
        </div>
    );
}
