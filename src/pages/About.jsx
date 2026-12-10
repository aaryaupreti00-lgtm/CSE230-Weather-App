
export default function About(){
    return(
        <main className="page">
            <h1>About SkyCheck</h1>
            <p> 
                SkyCheck is a multi-page weather app that shows live weather for cities. It was built for the CSE 230 Web Design and Development course.
            </p>
            
            <h2>How it is built?</h2>
            <ul>
                <li><strong>React</strong>For building the user interface with components.</li>
                <li><strong>Vite</strong>As the fast development tool and server.</li>
                <li><strong>React Router</strong>For moving between pages without reloading.</li>
                <li><strong>Axios</strong>For requesting data from the internet.</li>
                <li><strong>OpenWeatherMap API</strong>AS the source of live weather data.</li>
                <li><strong>Local Storage</strong>To remember the user's settings.</li>
                <li><strong>CSS</strong>For colors, layout and responsive design.</li>
            </ul>
        </main>
    );
}