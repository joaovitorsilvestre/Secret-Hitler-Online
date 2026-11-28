import React, {Component} from 'react';
import PropTypes from "prop-types";
import ButtonPrompt from "./ButtonPrompt";

import ETBoard from '../assets/board-election-tracker.png';
import ETToken from '../assets/board-tracker.png';

import './ElectionTrackerAlert.css';

class ElectionTrackerAlert extends Component {

    constructor(props) {
        super(props);
        let initialPos = "et-position-" + (this.props.trackerPosition - 1);
        let moveClass = "et-moveto-" + (this.props.trackerPosition);
        this.state = {
            trackerClass: initialPos
        };
        setTimeout(()=>this.setState({trackerClass:moveClass}), 500);
    }

    render() {
        return (
            <ButtonPrompt
                label={"GOVERNO FRACASSOU"}
                renderHeader={() => {
                    return (<>
                            <p className={"left-align"}>
                                O marcador eleitoral avança uma posição sempre que um governo não
                                consegue (ou se recusa a) promulgar uma política e volta ao início
                                sempre que uma política é promulgada.
                            </p>
                            <p className={"left-align highlight"}>
                                Quando o marcador chega a 3, a primeira política do baralho de compra
                                é promulgada imediatamente. Nenhum poder presidencial é ativado e
                                todos os limites de mandato são removidos.
                            </p>
                        </>);
                }}
                buttonText={"OK"}
                buttonOnClick={this.props.closeAlert}
            >
                <div id={"election-tracker-container"}>
                    <img id="election-tracker-board"
                         src={ETBoard}
                          alt={"O tabuleiro do marcador eleitoral: um tabuleiro azul com quatro círculos pelos quais o marcador avança."}
                    />
                    <img id="election-tracker-token"
                         className={this.state.trackerClass}
                         src={ETToken}
                          alt={"O marcador eleitoral está na posição " + this.props.trackerPosition + " de 3."}
                     />
                </div>
            </ButtonPrompt>
        )
    }
}

ElectionTrackerAlert.propTypes = {
    trackerPosition: PropTypes.number.isRequired,
    closeAlert: PropTypes.func.isRequired,
};

export default ElectionTrackerAlert;
