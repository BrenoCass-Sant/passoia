import "./Lancamentos.scss";
import { useState } from "react";

import cincoEstrelas from "../../assets/Lancamentos_assets/cinco_estrelas.png"
import azul from "../../assets/Lancamentos_assets/azul.png"
import vermelho from "../../assets/Lancamentos_assets/vermelho.png"
import base from "../../assets/Lancamentos_assets/base.png"
import marrom from "../../assets/Lancamentos_assets/marrom.png"

function Lancamentos () {
    const [cor, setCor] = useState (vermelho)
    
    return (
        <>
            <h2 className="h2_aproveite_lancamentos">APROVEITE OS LANÇAMENTOS</h2>
            
            <section className="section_lancamentos">
                <img className="provador" src={cor} alt="." />
                <div className="div_lancamentos" >
                    <img className="estrelas" src={cincoEstrelas} alt="" />
                    <h3 className="h3_matte" >Matte Premium</h3>
                    <p className="p_cores_dis" >Cores disponíveis</p>
                    <div className="div_botoes" >
                        <button className="div_lancamento_button_vermelho" onClick={() => setCor(vermelho)}></button>
                        <button className="div_lancamento_button_azul" onClick={() => setCor(azul)}></button>
                        <button className="div_lancamento_button_base" onClick={() => setCor(base)}></button>
                        <button className="div_lancamento_button_marrom" onClick={() => setCor(marrom)}></button>
                    </div>
                    <h4 className="h4_descricao" >Descrição</h4>
                    <p className="p_descricao">O Batom Matte possui uma fórmula inovadora desenvolvida para entregar o máximo de cor na primeira aplicação com um deslize suave e macio. Tem acabamento matte aveludado e manteiga de manga que ajuda a hidratar e a proteger os lábios contra ressecamento. Ajuda na hidratação dos lábios, textura fina e macia que não pesa nos lábios.</p>
                </div>
            </section>
        </>
    );
}

export default Lancamentos;