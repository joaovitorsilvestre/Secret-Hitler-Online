import React, { Component } from "react";
import RoleHitler from "../assets/role-hitler.png";
import RoleLiberal1 from "../assets/role-liberal-1.png";
import RoleLiberal2 from "../assets/role-liberal-2.png";
import RoleLiberal3 from "../assets/role-liberal-3.png";
import RoleLiberal4 from "../assets/role-liberal-4.png";
import RoleLiberal5 from "../assets/role-liberal-5.png";
import RoleLiberal6 from "../assets/role-liberal-6.png";
import RoleFascist1 from "../assets/role-fascist-1.png";
import RoleFascist2 from "../assets/role-fascist-2.png";
import RoleFascist3 from "../assets/role-fascist-3.png";

import "./RoleAlert.css";
import { GameState, Role } from "../types";
import { roleLabel } from "../i18n/ptBR";

const LiberalImages = [
  RoleLiberal1,
  RoleLiberal2,
  RoleLiberal3,
  RoleLiberal4,
  RoleLiberal5,
  RoleLiberal6,
];
const LiberalImagesAltText = [
  "Seu papel secreto é LIBERAL. A carta mostra um homem de óculos e cachimbo olhando de lado.",
  "Seu papel secreto é LIBERAL. A carta mostra uma mulher elegante com cabelos cacheados e pérolas.",
  "Seu papel secreto é LIBERAL. A carta mostra um homem de queixo arredondado usando um chapéu de peregrino e olhando intrigado para a câmera.",
  "Seu papel secreto é LIBERAL. A carta mostra um homem de terno elegante, fedora e bigode bem aparado.",
  "Seu papel secreto é LIBERAL. A carta mostra uma senhora com óculos grandes segurando um chihuahua.",
  "Seu papel secreto é LIBERAL. A carta mostra uma mulher de cabelo curto usando um grande chapéu de sol e sorrindo de lado.",
];
const HitlerImages = [RoleHitler];
const HitlerImagesAltText = [
  "Seu papel secreto é HITLER. A carta mostra um crocodilo de terno e chapéu militar alemão da Segunda Guerra Mundial encarando a câmera.",
];
const FascistImages = [RoleFascist1, RoleFascist2, RoleFascist3];
const FascistImagesAltText = [
  "Seu papel secreto é FASCISTA. A carta mostra uma cobra saindo de um uniforme coberto de medalhas militares.",
  "Seu papel secreto é FASCISTA. A carta mostra uma iguana de terno e chapéu militar alemão exibindo as presas.",
  "Seu papel secreto é FASCISTA. A carta mostra uma iguana de terno e chapéu militar alemão exibindo as presas.",
];

const LiberalText = [
  "Você vence se o tabuleiro for preenchido com políticas liberais ou se Hitler for executado.",
  "Você perde se o tabuleiro for preenchido com políticas fascistas ou se Hitler for eleito chanceler após a promulgação de 3 políticas fascistas.",
  "Fique atento a ações suspeitas. Descubra quem é Hitler e lembre-se de que qualquer pessoa pode estar mentindo!",
];
const FascistText = [
  "Você vence se Hitler for eleito chanceler quando houver 3 políticas fascistas no tabuleiro ou se o tabuleiro for preenchido com políticas fascistas.",
  "Você perde se o tabuleiro for preenchido com políticas liberais ou se Hitler for executado.",
  "Afaste as suspeitas de Hitler e procure maneiras de confundir os outros jogadores.",
];
const HitlerText = [
  "Você vence se for eleito chanceler quando houver 3 políticas fascistas no tabuleiro ou se o tabuleiro for preenchido com políticas fascistas.",
  "Você perde se o tabuleiro for preenchido com políticas liberais ou se for executado.",
  "Tente conquistar a confiança dos outros e conte com os fascistas para criar oportunidades para você.",
];

type RoleAlertProps = {
  role?: Role;
  name: string;
  gameState: GameState;
  onClick: () => void;
};

/**
 * CustomAlert content that shows the player's current role and a quick guide on how to play
 * the game.
 * Parameters:
 *      - {@code role} [String]: The role of the player. Should be either LIBERAL, FASCIST, or HITLER.
 *      - {@code roleID} [int]: The integer roleID of the player. This is used to show unique role cards.
 *          The roleID can range from [1, 6] for LIBERALS, [1, 3] for FASCISTS, and [1] for HITLER. If out of bounds,
 *          the value is set to 1 (default).
 *      - {@code onClick} [()]: The callback function for when confirmation button ("OKAY") is pressed.
 */
class RoleAlert extends Component<RoleAlertProps> {
  getRoleImageAndAlt(): { image: string; alt: string } {
    let images: string[];
    let imageAlts: string[];
    switch (this.props.role) {
      case Role.LIBERAL:
        images = LiberalImages;
        imageAlts = LiberalImagesAltText;
        break;
      case Role.FASCIST:
        images = FascistImages;
        imageAlts = FascistImagesAltText;
        break;
      default: // Hitler
        images = HitlerImages;
        imageAlts = HitlerImagesAltText;
    }
    const playerIndex = this.props.gameState.playerOrder.indexOf(
      this.props.name
    );
    const roleId = playerIndex % images.length;

    return {
      image: images[roleId],
      alt: imageAlts[roleId],
    };
  }

  render() {
    let roleText = HitlerText;
    if (this.props.role === Role.FASCIST) {
      roleText = FascistText;
    } else if (this.props.role === Role.LIBERAL) {
      roleText = LiberalText;
    }

    const { image, alt } = this.getRoleImageAndAlt();

    return (
      <div>
        <div>
          <h2 id="alert-header" className={"left-align"}>
            VOCÊ É: {roleLabel(this.props.role)}
          </h2>
          <img id="role" src={image} alt={alt} />

          <p className={"left-align"}>{roleText[0]}</p>
          <p className={"left-align"}>{roleText[1]}</p>
          <p className="highlight left-align">{roleText[2]}</p>
        </div>

        <button onClick={this.props.onClick}>OK</button>
      </div>
    );
  }
}

export default RoleAlert;
