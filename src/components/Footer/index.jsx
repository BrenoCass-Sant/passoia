import "./Footer.scss"

//formas de pagamento assets
import Mastercard from "../../assets/Footer_assets/mastercard.png"
import Visa from "../../assets/Footer_assets/visa.png"
import Pix from "../../assets/Footer_assets/pix.png"
import Boleto from "../../assets/Footer_assets/boleto.png"

//redes socias assets
import Instagram from "../../assets/Footer_assets/insta.png"
import Facebook from "../../assets/Footer_assets/face.png"
import Youtube from "../../assets/Footer_assets/youtube.png"
import Twitter from "../../assets/Footer_assets/tweet.png"


function Footer () {
    return (
        <>
            <section className="informacoes_footer" >
                <section className="section_atendimento">
                    <h2 className="h2_atendimento">ATENDIMENTO</h2>
                
                    <div className="atendimento_links">
                        <a className="link" href="">Fale Conosco</a>
                        <a className="link" href="">Perguntas Frequentes</a>
                        <a className="link" href="">Meus Pedidos</a>
                        <a className="link" href="">Nossas Lojas</a>
                    </div>
                </section>
                <section className="section_pagamento" >
                    <h2 className="h2_pagamento">FORMAS DE PAGAMENTO</h2>
                    <img className="img_pagamento" src= {Mastercard} alt="" />
                    <img className="img_pagamento" src= {Visa} alt="" />
                    <img className="img_pagamento" src= {Pix} alt="" />
                    <img className="img_pagamento" src= {Boleto} alt="" />
                </section>
                <section className="section_sociais" >
                    <h2 className="h2_sociais">SIGA-NOS NAS REDES SOCIAIS</h2>
                    <img className="img_social" src= {Instagram} alt="" />
                    <img className="img_social" src= {Facebook} alt="" />
                    <img className="img_social" src= {Youtube} alt="" />
                    <img className="img_social" src= {Twitter} alt="" />
                </section>
            </section>
        </>
    );
}

export default Footer;