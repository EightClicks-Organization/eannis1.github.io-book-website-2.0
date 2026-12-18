import "./Step_Bible.css"
import { SplitView } from "./split_view";
import AnnotatedImage from "./annotated_image";
import TextBox from "./text_box"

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

const steps = [
    {
        title: "Welcome!",
        content: (
            <>
                <div className="step-text">
                <p>
                    This is a guided tour of StepBible&#39;s concordance.
                    Below are instructions in red boxes. On the right, we
                    have loaded StepBible for you to follow along. To run
                    it later yourself, just enter www.stepbible.org in your
                    web browser (to skip the welcome screen, click on
                    the ×  in the top right corner).
                </p>
                </div>
                <AnnotatedImage 
                    img={<img src={images["step_bible_1.png"]} className="step-img" / >}
                    annotations={[
                        { type: "box", x: 21, y: 83, w: 83, h: 34 },
                        { type: "arrow", x1: 311, y1: 81, x2: 105, y2: 99 },
                    ]}
                    debug={true}
                >
                    <TextBox x={310} y={78} w={493} h={306}>
                        <p className="instruction-text">
                            Check that the translation box is set to "ESV". 
                            Not all translations let you find the underlying Greek. 
                            If the box shows "ESV", good – click next below. 
                            If not, click this box and change it to "ESV". 
                            Now click "next" below
                        </p>
                    </TextBox>
                </AnnotatedImage>
            </>
        )
    },
    {
        title: "Welcome!",
        content: (
            <>
                <div className="step-text">
                <p>
                    This is a guided tour of StepBible&#39;s concordance.
                    Below are instructions in red boxes. On the right, we
                    have loaded StepBible for you to follow along. To run
                    it later yourself, just enter www.stepbible.org in your
                    web browser (to skip the welcome screen, click on
                    the ×  in the top right corner).
                </p>
                </div>
                <AnnotatedImage 
                    img={<img src={images["step_bible_1.png"]} className="step-img" / >}
                    annotations={[
                        { type: "box", x: 120, y: 80, w: 144, h: 38 },
                        { type: "arrow", x1: 349, y1: 110, x2: 264, y2: 101 },
                    ]}
                    debug={true}
                >
                    <TextBox x={350} y={78} w={493} h={200}>
                        <p className="instruction-text">
                            Next, click on this Bible reference box
                            to enter the passage you are interested in.
                            Then, click next button below
                        </p>
                    </TextBox>
                </AnnotatedImage>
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
