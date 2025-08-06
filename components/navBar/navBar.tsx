'use client';

import React, { useState } from 'react';
import { InavBar, Container, Image, ImageContainer, NavItem, TogleBtn } from "./style";

export default function NavBar(props: InavBar) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <Container isActive={isExpanded} margin="0">
            <TogleBtn
                onClick={() => setIsExpanded((prev) => !prev)}
                style={{ margin: "1rem" }}
            >
                {isExpanded ? ">" : "<"}
            </TogleBtn>
            <ImageContainer>
                <Image src="/logo.png" />
            </ImageContainer>
            <NavItem as="a" href="#main">
                Main
            </NavItem>
            <NavItem as="a" href="#about-us">
                About Us
            </NavItem>
            <NavItem as="a" href="#games">
                Games
            </NavItem>
            <NavItem as="a" href="#team">
                Team
            </NavItem>
            <NavItem as="a" href="#contact-us">
                Contact Us
            </NavItem>
        </Container>
    );
}