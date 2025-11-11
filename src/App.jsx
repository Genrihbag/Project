import Header from './components/Header'
import TeachingSection from './components/TeachingSection'
import DifferencesSections from './components/DifferencesSections.jsx'
import IntroSection from "./components/IntroSection.jsx";

export function App() {

    return (
        <>
            <Header/>
            <main>
                <IntroSection/>
                <TeachingSection/>
                <DifferencesSections/>
            </main>
        </>
    )
}
