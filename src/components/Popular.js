import p1 from "../assets/images/p1.jpg"
import p2 from "../assets/images/p2.jpeg"
import p3 from "../assets/images/p3.webp"
import p4 from "../assets/images/p4.webp"
import p5 from "../assets/images/p5.webp"
import p6 from "../assets/images/p6.jpg"
import p7 from "../assets/images/p7.jpeg"
import p8 from "../assets/images/p8.jpeg"



function Popular (){
    return(
        <div class="popular">
        <h1 class="popular__title">Most Popular</h1>
        <p class="popular__subtitle">Pick the best fit</p>
        <div class="popular__container">
            <div class="course-card">
                <img src={p1} alt="p1"></img>
                <h3>Artificial Intelligence A-Z™️: Learn How To Build An AI</h3>
                <p>Kirill Eremenko</p>
                <p>4.9⭐⭐⭐⭐</p>
                <p>449</p><del>5999</del>
            </div>
            <div class="course-card">
                <img src={p2} alt="p2"></img>
                <h3>Java Programming Masterclass for Software Developers</h3>
                <p>Tim Buchalka</p>
                <p>4.5⭐⭐⭐⭐</p>
                <p>599</p><del>10000</del>
            </div>
            <div class="course-card">
                <img src={p3} alt="p3"></img>
                <h3>The Complete iOS App Development Bootcamp with SwiftUI</h3>
                <p>James Ethan</p>
                <p>3.5⭐⭐⭐</p>
                <p>786</p><del>7999</del>
            </div>
            <div class="course-card">
                <img src={p4} alt="p4"></img>
                <h3>The Complete Digital Marketing Guide 12 Courses in 1</h3>
                <p>Angela Yu</p>
                <p>5⭐⭐⭐⭐⭐</p>
                <p>699</p><del>8999</del>
            </div>
            <div class="course-card">
                <img src={p5} alt="p5"></img>
                <h3>The Data Science Course 2025: Complete Data Science Bootcamp</h3>
                <p>Kirill Eremenko</p>
                <p>4.9⭐⭐⭐⭐</p>
                <p>449</p><del>5999</del>
            </div>
            <div class="course-card">
                <img src={p6} alt="p6"></img>
                <h3>Cyber Security Crash Course for Beginners (2025 Edition) </h3>
                <p>Alex</p>
                <p>4.5⭐⭐⭐⭐</p>
                <p>599</p><del>10000</del>
            </div>
            <div class="course-card">
                <img src={p7} alt="p7"></img>
                <h3>Excel to Power BI: Complete Data Analytics Guide</h3>
                <p>Leila Gharani</p>
                <p>3.5⭐⭐⭐</p>
                <p>786</p><del>7999</del>
            </div>
            <div class="course-card">
                <img src={p8} alt="p8"></img>
                <h3>Prompt Engineering & ChatGPT for Everyone</h3>
                <p>Angela Yu</p>
                <p>5⭐⭐⭐⭐⭐</p>
                <p>699</p><del>8999</del>

            </div>
        </div>
    </div>
    )
}

export default Popular