import './karu.css'

function App(){
  return(
    <div className="main">
        <div className="nav">
            <nav className="nav-bar1">
                <div>
                    <ul className="list">
                        <li>ODEL</li>
                        <li>Staff Portal</li>
                        <li>Student Portal</li>
                        <li>Jobs Portal</li>
                        <li>HouseHold Fee</li>
                        <li>Tenders</li>
                    </ul>
                </div>
            </nav>
            <nav className="nav-bar2">
                <div className="left-section">
                    <img src="images/karu2.png" className="label"/>
                </div>
                <div className="center-section">
                    <ul className="list-2">
                    <li className="Home"><a href="#Home">Home</a></li>
                    <li className="about"><a href="#Academics">Academics</a></li>
                    <li className="skills"><a href="#Students">Students</a></li>
                    <li className="contact"><a href="#Library">Library</a></li>
                    <li className="contact"><a href="#Library">News</a></li>
                    <li className="contact"><a href="#Resources">Resources</a></li>
                    <li className="contact"><a href="#Careers">Careers</a></li>
                </ul>
                </div>
                <div className="right-section">
                    <button>search
                    </button>
                </div>            
            </nav>
        </div>
        <div className="SHS">
            <div className="date">
                <div className="day">10</div>
                <div className="month">MAR</div>
                <div className="year">2026</div>
            </div>
            <div className="timetable-heading">
                <h1>SHS Final Examination Timetables for Semester II,2025/2026 Academic Year</h1>
            </div>
            shs
        </div>
    </div>
  )
}

export default App
