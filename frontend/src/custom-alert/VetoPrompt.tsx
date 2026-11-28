import React, { Component } from "react";
import ButtonPrompt from "./ButtonPrompt";
import { SERVER_TIMEOUT } from "../constants";
import { SendWSCommand, WSCommandType } from "../types";

type VetoPromptProps = {
  sendWSCommand: SendWSCommand;
  electionTracker: number;
};

type VetoPromptState = {
  waitingForServer: boolean;
};

class VetoPrompt extends Component<VetoPromptProps, VetoPromptState> {
  constructor(props: VetoPromptProps) {
    super(props);
    this.state = {
      waitingForServer: false,
    };
  }

  onButtonClick(accepted: boolean) {
    this.setState({ waitingForServer: true });
    setTimeout(
      () => this.setState({ waitingForServer: false }),
      SERVER_TIMEOUT
    );

    this.props.sendWSCommand({
      command: WSCommandType.REGISTER_PRESIDENT_VETO,
      veto: accepted,
    });
  }

  render() {
    return (
      <ButtonPrompt
        label={"VETO LEGISLATIVO"}
        renderHeader={() => {
          return (
            <>
              <p className={"left-align"}>
                O chanceler solicitou o veto da pauta.
              </p>
              {this.props.electionTracker === 2 && (
                <p className={"left-align highlight"}>
                  Se o veto for aceito, a primeira política do baralho de
                  compra será promulgada automaticamente.
                </p>
              )}
              {this.props.electionTracker !== 2 && (
                <p className={"left-align"}>
                  Se o veto for aceito, as políticas restantes serão descartadas
                  e o marcador eleitoral avançará uma posição.
                </p>
              )}
              <p className={"left-align"}>
                Caso contrário, o chanceler terá que promulgar uma política
                normalmente.
              </p>
              <br />
            </>
          );
        }}
        footerText={"Aceitar o veto?"}
        renderButton={() => {
          return (
            <>
              <button
                onClick={() => this.onButtonClick(false)}
                disabled={this.state.waitingForServer}
              >
                REJEITAR
              </button>
              <button
                onClick={() => this.onButtonClick(true)}
                disabled={this.state.waitingForServer}
              >
                ACEITAR
              </button>
            </>
          );
        }}
      />
    );
  }
}

export default VetoPrompt;
