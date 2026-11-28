import React, {Component} from "react";
import ReactGA from "react-ga";
import "./LoginPageContent.css";
import "./util/CustomAliceCarousel.css";


class LoginPageContent extends Component {

    onClickAbout = () => {
        ReactGA.event({
            category: "Clicked About",
            action: "User clicked the link for the about page."
        });
    };

    onClickGameWebsite = () => {
        ReactGA.event({
            category: "Clicked Game Website",
            action: "User clicked the link for the board game website."
        });
    };

    render() {
        let handleDragStart = (e) => e.preventDefault();
        let items = [
            <img id={"login-page-gif"} src={'https://i.postimg.cc/zvnLRbqq/place-policy.gif'} onDragStart={handleDragStart} alt={"Uma peça de política sendo colocada no tabuleiro."}/>,
            <img id={"login-page-gif"} src={'https://i.postimg.cc/Wbvqcn7z/show-policy.gif'} onDragStart={handleDragStart} alt={"Uma pasta animada revelando uma peça de política."}/>,
            <img id={"login-page-gif"} src={'https://i.postimg.cc/cCNCZxw2/show-votes.gif'} onDragStart={handleDragStart} alt={"Uma animação mostrando todos os votos."}/>
        ];
        return (
            <>
                <div id={"#login-page-description-container"}>
                    <div id={"login-page-description-text-container"}>
                        <h2 id={"login-page-description-text-header"}>O que é Secret Hitler Online?</h2>
                        <p id={"login-page-description-text"}>
                            Secret Hitler Online é uma adaptação para a web do jogo de tabuleiro Secret Hitler.
                            Ele comporta até 10 jogadores e traz ilustrações e animações fluidas, com todo o segredo e
                            a intriga do original. Foi desenvolvido para ser fácil de aprender e jogar em qualquer
                            noite de jogos.<br/><br/>Jogue gratuitamente no navegador, sempre sem anúncios!
                            <br/><br/>
                        </p>
                    </div>
                    <div id={"login-page-gif-container"}>
                        {items}
                    </div>
                    <div id={"login-page-description-text-container"}>
                        <p id={"login-page-description-text"}>
                            <br/>
                            O projeto tem código aberto e está licenciado sob a CC BY-NC-SA 4.0.
                            Você pode saber mais sobre o projeto <a
                                href={"https://github.com/ShrimpCryptid/Secret-Hitler-Online/"}
                                rel="noreferrer"
                                target={"_blank"} onClick={this.onClickAbout}>
                                    no GitHub
                            </a>!
                            <br/><br/>
                            Adaptado do jogo de tabuleiro original <a href={"https://secrethitler.com"} target={"_blank"} rel="noreferrer" onClick={this.onClickGameWebsite}>
                                Secret Hitler
                            </a>, de Goat, Wolf, & Cabbage (© 2016-2020). Desenvolvido por ShrimpCryptid (© 2020-2023).
                            <br/><br/>
                            Encontrou um erro ou quer deixar um comentário? Relate-o na <a href={"https://github.com/ShrimpCryptid/Secret-Hitler-Online/issues"}
                                                                                             rel="noreferrer"
                                                                                              target={"_blank"}>página de Issues</a>.
                        </p>
                        <br/>
                    </div>

                </div>
            </>
        );
    }

}

/*
<div id={"login-page-carousel-container"}>
                        <AliceCarousel mouseTracking items={items} />
                    </div>
 */

LoginPageContent.propTypes = {
};

export default LoginPageContent;
