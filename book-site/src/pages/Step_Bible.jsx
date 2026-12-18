import "./Step_Bible.css"
import { SplitView } from "./split_view";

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
