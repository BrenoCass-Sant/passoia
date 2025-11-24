import "./Looks.scss";

import cardLabios from "../../assets/Looks_assets/Card_labios.png"
import cardOlhos from "../../assets/Looks_assets/Card_olhos.png"
import cardRosto from "../../assets/Looks_assets/Card_rosto.png"
import cardTendencia from "../../assets/Looks_assets/Card_tendencia.png"



function Looks () {
    return (
        <>
            <h2 className="h2_Looks">LOOKS E DICAS DE MAQUIAGEM</h2>

            <div className="div_imgs_cardlooks">
                <img className="imgs_cardlooks" src={cardLabios} alt="" />
                <img className="imgs_cardlooks" src={cardOlhos} alt="" />
                <img className="imgs_cardlooks" src={cardRosto} alt="" />
                <img className="imgs_cardlooks" src={cardTendencia} alt="" />
            </div>
        </>
    );
}

export default Looks;