import sale from "../assets/images/sale-image.png"
function Saleimage(){
    return(
        <div className="sale-image">
        <img src={sale} alt="sale"></img>
        <div className="sale-image__offer">
            <h2>Udemy Flash Sale! 24 hours to save.</h2>
            <p>Get the top Courses for just 499.Just one day to save but lifetime to learn.</p>
        </div>
    </div>
    )
}

export default Saleimage