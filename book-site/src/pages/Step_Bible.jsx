import "./Step_Bible.css"
import { SplitView } from "./split_view";
import { AnnotatedImage } from "./annotated_image";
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
                        { type: "arrow", x1: 311, y1: 105, x2: 105, y2: 99 },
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
        title: "Enter a Bible Passage",
        content: (
            <>
                <div className="step-text">
                    <p>
                        In the popup window enter the verse you want to examine (John 11:11) and hit the enter key.
                        In the future you can also click on a book of the Bible (in blue), 
                        then select the chapter number. 
                        This will display the entire chapter. 
                    </p>
                </div>
                <AnnotatedImage 
                    img={<img src={images["step_bible_3.png"]} className="step-img"/>}
                    annotations={[
                        { type: "box", x: 127, y: 157, w: 615, h: 35 },
                        { type: "arrow", x1: 404, y1: 285, x2: 367, y2: 192 },
                    ]}
                    debug={true}
                >
                    <TextBox x={320} y={276} w={385} h={130}>
                        <p className="instruction-text">
                            Enter "John 11:11" here and hit the enter key.
                            Then, click next below
                        </p>
                    </TextBox>
                </AnnotatedImage>
            </>
        )
    },
    {
        title: "Select a Word",
        content: (
        <>
            <div className="step-text">
                <p>
                    You should now see the text of John 11:11 in English. 
                    To study "fallen asleep", click on the word. <br />
                </p>
                <p>
                    <strong>Note:</strong> Hovering over a word highlights all other English words with the same underlying Greek word and also displays a blue banner with information about the Greek word (you can ignore this for now). 
                </p>
            </div>
            <AnnotatedImage
                img={<img src={images["step_bible_4.png"]} className="step-img"/>}
                annotations={[
                    { type: "box", x: 715, y: 223, w: 133, h: 26 },
                    { type: "arrow", x1: 687, y1: 302, x2: 724, y2: 250 },
                ]}
                debug={true}
            >
                <TextBox x={337} y={300} w={351} h={60}>
                    <p className="instruction-text">
                        Click on "fallen asleep"
                    </p>
                </TextBox>
            </AnnotatedImage>
        </>
        )
    },
    {
        title: "Word Information",
        content: (
        <>
            <div className="step-side-by-side">
                <div className="side-text">
                    <p>
                        On the right a new panel shows information about the Greek word for “fallen asleep”. 
                        It uses the base form of the word (“to fall sleep”), which is also referred to as the ‘lemma’ or ‘headword’. 
                        Greek has lots of conjugations and declensions and the actual Greek word in this text is κεκοίμηται which means “has fallen asleep”. 
                        Below it is the transliteration (koimaō) which lets you “read” Greek without knowing the Greek alphabet. 
                    </p>
                </div>
                <div className="side-image-cell">
                    <AnnotatedImage
                        fit
                        img={<img src={images["step_bible_5.png"]} className="step-img"/>}
                        annotations={[
                            { type: "box", x: 215, y: 270, w: 94, h: 56 },
                            { type: "arrow", x1: 111, y1: 451, x2: 215, y2: 296 },
                        ]}
                        debug={true}
                    >
                    <TextBox x={3} y={450} w={405} h={220}>
                            <p className="instruction-text">
                                Greek spelling of word, κοιμάω, and its transliteration, koimaō (English spelling of pronunciation)
                            </p>
                    </TextBox>
                    </AnnotatedImage>
                </div>
            </div>
        </>
        )
    },
    {
        title: "Strong's number",
        content: (
        <>
            <div className="step-side-by-side">
                <div className="side-text">
                    <p>
                        Every word in the Greek and Hebrew concordances is assigned a number. 
                        Numbers starting with a “G” are Greek and those starting with an “H” are Hebrew. 
                        The numbers come from Strong’s Exhaustive Concordance and are called ‘Strong’s numbers.’ 
                        koimaō’s Strong’s number is G2837. They are very convenient for keeping track of words. 
                    </p>
                </div>
                <div className="side-image-cell">
                    <AnnotatedImage
                        fit
                        img={<img src={images["step_bible_5.png"]} className="step-img"/>}
                        annotations={[
                            { type: "box", x: 217, y: 331, w: 140, h: 147 },
                            { type: "arrow", x1: 60, y1: 533, x2: 217, y2: 414 },
                        ]}
                        debug={true}
                    >
                        <TextBox x={5} y={531} w={372} h={168}>
                                <p className="instruction-text">
                                    Strong’s number (2837) and grammar (ignore for now)
                                </p>
                        </TextBox>
                    </AnnotatedImage>
                </div>
            </div>
        </>
        )
    },
    {
        title: "Meaning of the Word",
        content: (
        <>
            <div className="step-side-by-side">
                <div className="side-text">
                   <p>
                        Step Bible also provides a short summary of the word’s definitions and where it is used in the Bible. While not a thorough catalog, this summary gives you an initial sense of how the word is used. 
                        Next, click on the text indicating how many times the word occurs in the Bible, the blue “18 x”. This brings up the concordance.
                    </p>
                </div>
                <div className="side-image-cell">
                    <AnnotatedImage
                        fit
                        img={<img src={images["step_bible_5.png"]} className="step-img"/>}
                        annotations={[
                            { type: "box", x: 216, y: 578, w: 145, h: 135 },
                            { type: "box", x: 276, y: 543, w: 73, h: 23 },
                            { type: "arrow", x1: 203, y1: 414, x2: 277, y2: 543 },
                            { type: "arrow", x1: 122, y1: 616, x2: 215, y2: 685 },
                        ]}
                        debug={true}
                    >
                        <TextBox x={53} y={326} w={230} h={88}>
                                <p className="instruction-text">
                                    Click "18x" for concordance 
                                </p>
                        </TextBox>
                        <TextBox x={10} y={532} w={150} h={92}>
                                <p className="instruction-text">
                                    Meaning of word
                                </p>
                        </TextBox>
                    </AnnotatedImage>
                </div>
            </div>
        </>
        )
    },
    {
        title: "Concordance Entries",
        content: (
        <>
            <div className="step-text">
                <p>
                    On the left panel, you’ll see all 18 occurrences of koimao in the Bible. 
                    This allows you to quickly scan all the translations of koimao. 
                    For each Bible reference, a verse is shown. 
                    Reading each of these verses will give you a sense of the word’s definition (as given by the ESV translators) in that context. 
                </p>
            </div>
            <AnnotatedImage
                img={<img src={images["step_bible_8.png"]} className="step-img"/>}
                annotations={[
                    { type: "box", x: 14, y: 106, w: 126, h: 27 },
                    { type: "box", x: 159, y: 185, w: 65, h: 29 },
                    { type: "box", x: 15, y: 265, w: 85, h: 29 },
                    { type: "arrow", x1: 383, y1: 238, x2: 100, y2: 280 },
                    { type: "arrow", x1: 383, y1: 190, x2: 226, y2: 202 },
                    { type: "arrow", x1: 383, y1: 153, x2: 140, y2: 118 },
                ]}
                debug={true}
            >
                <TextBox x={382} y={125} w={350} h={130}>
                    <p className="instruction-text">
                        The English translations of koimao are highlighted grey
                    </p>
                </TextBox>
            </AnnotatedImage>
        </>
        )
    },
    {
        title: "More Context",
        content: (
        <>
            <div className="step-text">
                <p>
                    Sometimes, 
                    a single verse is not enough to catch what’s happening in the passage and you need more context. 
                    In this case, click on the verse (in black text on your screen), 
                    for instance "Mat 27:52". 
                    This will open a new panel in the center showing the verse in context with the verse underlined. 
                    When you click other references, the middle panel will update.
                </p>
            </div>
            <AnnotatedImage
                img={<img src={images["step_bible_9.png"]} className="step-img"/>}
                annotations={[
                    { type: "box", x: 17, y: 71, w: 99, h: 27 },
                    { type: "arrow", x1: 265, y1: 34, x2: 116, y2: 85 },
                ]}
                debug={true}
            >
                <TextBox x={263} y={10} w={418} h={47}>
                    <p className="instruction-text">
                        Click to see verse in context
                    </p>
                </TextBox>
            </AnnotatedImage>
        </>
        )
    },
    {
        title: "Success!",
        content: (
            <>
                <div className="step-text">
                    <p>
                        Well done! You have completed the instructions for the concordance in StepBible. 
                    </p>
                </div>
            </>
        ),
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
