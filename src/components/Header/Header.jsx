import logo from '/logo-name.svg'
import {useEffect, useState} from "react";
import './Header.css';


export default function Header() {
    const [now, setNow] = useState(new Date())
    useEffect(() => {
        const interval = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(interval)
    }, []);
    return (<header>
        <img src={logo} className="logo" alt={'Result'}/>

        <span> Время сейчас: {now.toLocaleTimeString()}</span>
    </header>)
}