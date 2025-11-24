import "./Novidades.scss"

import banner from "../../assets/banner_novidades.png"



function Banner () {
    return (
        <>
            <h2 className="h2_Novidades" >NOVIDADES PARA VOCÊ</h2>
            <img className="banner_novidades" src={banner} alt="" />
        </>
    );
}

export default Banner;