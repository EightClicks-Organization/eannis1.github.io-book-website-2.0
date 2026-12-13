import { useRef, useState } from "react";
import "./Step_Bible.css"
import { useLayoutEffect } from "react";
import { useCallback } from "react";

const modules = import.meta.glob('../assets/step_bible/*.{png,jpg,jpeg,svg}',{
    eager: true,
    import: 'default',
});
const images = Object.fromEntries(
    Object.entries(modules).map(([path, url]) => [
        path.split('/').pop(),
        url,
    ])
)

function VideoEmbed({videoId, title}) {
    return (
        <iframe
            className="youtube-frame"
            src={`https://www.youtube.com/embed/${videoId}`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin"
        />
    )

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
            <section className="split-instructions" style={instructionStyle}>
                <div className="step-body">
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

const steps = [
    {
        title: "Welcome!",
        content: (
            <>
                <div className="step-text">
                <p>
                    This is a guided tour of StepBible's concordance.
                    Below are instructions in red boxes and on the right,
                    we have loaded StepBible for you to follow along.
                </p>
                </div>
                <img src={images["step_bible_1.svg"]} className="step-img" / >

                {/* <VideoEmbed videoId={"Y3Z9xHXo_7w"} title={"StepBible Introduction"} /> */}
            </>
        )
    },
    {
        title: "Greek Concordance - LSJ",
        content: (
            <>
                <div className="step-text">
                </div>
                <img src={images["step_bible_2.svg"]} className="step-img" / >
            {/* <VideoEmbed videoId={"xk7ZtcMNJQo"} title={"Step Bible Greek Concordance"} /> */}
            </>
        )
    },
    {
        title: "Greek Dictionary (abbreviated) - LSJ",
        content: (
            <img src={images["step_bible_3.svg"]} className="step-img"/>
        )
    },
    {
        title: "Finding passages",
        content: (
        <>
            <div className="step-text">
                <p>
                This page allows you to browse passages <br />
                For practice, we want to go to John 11:11 <br />
                You can either type in John 11:11 <br />
                Or click John, then 11 for the entire chapter
                </p>
            </div>
            <img src={images["step_bible_4.1.svg"]} className="step-img"/>
            <img src={images["step_bible_4.2.svg"]} className="step-img"/>
        </>
        )
    },
    {
        title: "Step 5",
        content: (
        <>
            <div className="step-text">
                <p>
                    If you hover over a word with your cursor it will highlight 
                    all words that share the same underlying Greek word. 
                    It also displays some basic information about the word at the top of the screen. 
                    For now, skip this information, and go to the following step.
                </p>
            </div>
            <img src={images["step_bible_5.svg"]} className="step-img"/>
        </>
        )
    },
    {
        title: "Step 6",
        content: (
        <>
            <div className="step-text">
                <p>
                    If you hover over a word with your cursor it will highlight 
                    all words that share the same underlying Greek word. 
                    It also displays some basic information about the word at the top of the screen. 
                    For now, skip this information, and go to the following step.
                </p>
                <h4>
                    TEST REALLY BIG AND A LOT OF TEXT
                    Lorem ipsum
                    Lorem ipsum
                    Lorem ipsum
                    Lorem ipsum
                    Lorem ipsum
                    Lorem ipsum
                    Lorem ipsum
                    Lorem ipsum
                </h4>
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />
                <br />

            </div>
            <img src={images["step_bible_6.svg"]} className="step-img"/>
        </>
        )
    },
]
//

// {/* <!-- Move Hebrew Concordance above Greek concordance and dictionary when all videos are done. Check this! --> */}
// <div className="card2">
// <h2>Hebrew Concordance - LSJ</h2>
// <img src={noVideo}/>
// </div>
//
// <div className="card2">
// <h2>Searching LXX: Connecting the OT and NT</h2>
// <img src={noVideo}/>
// </div>
//
// <div className="card2">
// <h2>Parsing Grammar: Hebrew</h2>
// <img src={noVideo}/>
// </div>
//
// <div className="card2">
// <h2>Parsing Grammar: Greek</h2>
// <img src={noVideo}/>
// </div>
// </div>
// </>

export function Step_Bible() {
    return (
            <SplitView
                src={"https://www.stepbible.org/?q=version=ESV&skipwelcome"}
                title={"STEP BIBLE"}
                direction="row"
                steps={steps}
            />
    );
}
