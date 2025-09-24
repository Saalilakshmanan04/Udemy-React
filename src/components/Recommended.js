import c1 from "../assets/images/c1.jpg"
import c2 from "../assets/images/c2.jpg"
import c3 from "../assets/images/c3.jpg"
import c4 from "../assets/images/c4.jpg"




function Recommended(){
    return(
        <div class="recommended">
        <h1 class="recommended__title">Recommended for you</h1>
        <p>Pick the best fit</p>
        <div class="recommended__container">
            <div class="course-card">
                <img src={c1} alt="c1"></img>
                <h3>2025 Python Data Visualisation Masterclass</h3>
                <p>Col Steele</p>
                <p>4.9⭐⭐⭐⭐</p>
                <p>449</p><del>5999</del>
            </div>
            <div class="course-card">
                <img src={c2} alt="c2"></img>
                <h3>Web Development Bootcamp 2025 </h3>
                <p>E J Adam</p>
                <p>4.5⭐⭐⭐⭐</p>
                <p>599</p><del>10000</del>
            </div>
            <div class="course-card">
                <img src={c3} alt="c3"></img>
                <h3>Master UI/UX Designing</h3>
                <p>James Ethan</p>
                <p>3.5⭐⭐⭐</p>
                <p>786</p><del>7999</del>
            </div>
            <div class="course-card">
                <img src={c4} alt="c4"></img>
                <h3>DSA Basic to Advance Problem Solving</h3>
                <p>Angela Yu</p>
                <p>5⭐⭐⭐⭐⭐</p>
                <p>699</p><del>8999</del>
            </div>
        </div>
    </div>
    )
}

export default Recommended