function Navbar()
{
    return(
        <div className="navbar">
        <div className="navbar__s1">
            <h1 className="navbar_s1_title">Udemy</h1>
        </div>
        <div className="navbar__s2">
            <i className="fa-solid fa-magnifying-glass"></i>
            <input placeholder="Search for anything here Tech,Business,Art..."></input>
        </div>
        <div className="navbar__s3">
            <p>Courses</p>
            <p>My Learnings</p>
            <div className="mylearning">
                <p>My Learning</p>
                <div className="mylearning__popup">
                    <p>You did not purchase anything</p>
                </div>
            </div>
            <i className="fa-solid fa-cart-shopping" style={{color:"#000000"}}></i>
            <i className="fa-solid fa-bell" style={{color:"#000000"}}></i>
            <i className="fa-solid fa-user" style={{color:"#000000"}}></i>
        </div>
        <div className="navbar__s4">
            <i className="fa-solid fa-bars"></i>
        </div>
    </div>
    )
}

export default Navbar
