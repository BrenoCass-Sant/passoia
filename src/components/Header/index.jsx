
import "./Header.scss";



import logo from "../../assets/logo.png"; 


function Header () {
    return (
    <>
    <header className="header_passoia" >
            <img className="header_img" src={logo} alt="logo" />
            

            <nav className="header_nav" >
                <ul className="header_nav_ul" >
                    <li className="header_nav_li" >LOOKS</li>
                    <li className="header_nav_li" >LANÇAMENTOS</li>
                    <li className="header_nav_li" >NOVIDADES</li>
                </ul>
            </nav>
        </header>
    </>
    );

}




/*  */

export default Header;



