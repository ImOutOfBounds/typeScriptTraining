'use client';

import styled, { withTheme } from "styled-components";


export interface InavBar {
    isActive?: boolean,
    margin?: string,
    expanded?: boolean
}

export const Container = styled.div<InavBar>`
  position: relative;
  background-color: #000;
  height: 100%;
  width: ${(props) => (props.isActive ? "20vw" : "5vw")}; /* aqui usa isActive */
  margin: ${(props) => props.margin || "auto"};
  z-index: 2;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-evenly;
  position: fixed;
  box-shadow: 0px 4px 10px rgba(255, 0, 0, 0.2);
  transition: width 0.3s ease;
`;


export const ImageContainer = styled.div`
    display: flex;
    height: 50px;
`;

export const Image = styled.img`
    height: 100%;
`;

export const NavItem = styled.p`
    color: #fff;
    font-size: 20px;
    font-family: "Almendra SC", sans-serif;
    transition: color 0.3s ease, transform 0.3s ease;
    &:hover {
        cursor: pointer;
        color: red;
        transform: scale(1.05);
    }
    text-decoration: none;
`;

export const TogleBtn = styled.button`
    position: absolute;
    top: 20px;      /* ajustável: define a altura do botão dentro da sidebar */
    right: -30px;   /* NEGATIVO: para o botão "sair" da sidebar e ficar sobre a borda */
    background-color: #fff;
    cursor: pointer;
    padding: 10px;
    border-radius: 20px;
    align-self: flex-end;
`