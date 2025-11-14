import Header from './components/Header/Header.jsx'
import TeachingSection from './components/TeachingSection'
import DifferencesSections from './components/DifferencesSections.jsx'
import IntroSection from "./components/IntroSection.jsx";
import TabsSection from "./components/TabsSection.jsx";
import FeedbackSection from "./components/FeedbackSection.jsx";
import {useState} from "react";

export function App() {
    const [tab, setTab] = useState('feedback')

    return (<>
        <Header/>
        <main>
            <IntroSection/>
            <TabsSection active={tab} onChange={(current) => setTab(current)}/>

            {tab === 'main' && (<>
                <TeachingSection/>
                <DifferencesSections/>
            </>)}
            {tab === 'feedback' && (<>
                <FeedbackSection/>
            </>)}
        </main>
    </>)
}
