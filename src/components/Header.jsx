import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { 
  Home, 
  LogOut, 
  ChevronDown, 
  User, 
  Settings, 
  HelpCircle,
  DollarSign,
  Calendar
} from 'lucide-react';

const HeaderContainer = styled.header`
  background: white;
  border-bottom: 1px solid #d2d4da;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  height: 90px;
`;

const Nav = styled.nav`
  height: 100%;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
`;

const Logo = styled.div`
  a {
    display: block;
    text-decoration: none;
  }
  
  img {
    height: 40px;
    width: auto;
  }
`;

const InfoContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
`;

const Saudacao = styled.span`
  color: #4D4E53;
  font-size: 16px;
  font-weight: 500;
`;

const Data = styled.span`
  color: #666;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const LinksGroup = styled.div`
  display: flex;
  gap: 2rem;
`;

const LinkButton = styled.a`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #4D4E53;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: all 0.2s;
  
  &:hover {
    background: #f7f7f7;
    color: #cc092f;
  }
`;

const MenuButtons = styled.div`
  display: flex;
  gap: 1rem;
`;

const MenuOption = styled.div`
  position: relative;
`;

const MenuButton = styled.button`
  background: transparent;
  border: none;
  color: #4D4E53;
  padding: 0.5rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 14px;
  transition: color 0.2s;
  
  &:hover {
    color: #cc092f;
  }
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

const DropdownContainer = styled.div`
  position: absolute;
  top: 100%;
  right: 0;
  background: white;
  border: 1px solid #d2d4da;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  min-width: 150px;
  z-index: 10;
  
  ${MenuButton} {
    width: 100%;
    justify-content: flex-start;
    padding: 0.75rem 1rem;
    border-radius: 0;
    
    &:first-child {
      border-radius: 4px 4px 0 0;
    }
    
    &:last-child {
      border-radius: 0 0 4px 4px;
    }
    
    &:hover {
      background: #f7f7f7;
    }
  }
`;

const Header = () => {
  const [currentDate, setCurrentDate] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    const updateDate = () => {
      const now = new Date();
      const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      setCurrentDate(now.toLocaleDateString('pt-BR', options));
    };
    
    updateDate();
    const interval = setInterval(updateDate, 60000); // Atualiza a cada minuto
    
    return () => clearInterval(interval);
  }, []);

  return (
    <HeaderContainer>
      <Nav>
        <Container>
          <Logo>
            <a href="/">
              <img src="/assets/img/bslogo-black.svg" alt="Bradesco" />
            </a>
          </Logo>
          
          <InfoContainer>
            <Saudacao>Olá, Vendedor</Saudacao>
            <Data>
              <Calendar size={14} />
              {currentDate}
            </Data>
          </InfoContainer>
          
          <LinksGroup>
            <LinkButton href="/produtos">
              <DollarSign size={16} />
              Produtos de Capitalização
            </LinkButton>
            <LinkButton href="/sorteios">
              <Calendar size={16} />
              Informações de Sorteios
            </LinkButton>
          </LinksGroup>
          
          <MenuButtons>
            <MenuOption>
              <MenuButton onClick={() => setShowDropdown(!showDropdown)}>
                <User size={16} />
                Menu
                <ChevronDown size={14} />
              </MenuButton>
              
              {showDropdown && (
                <DropdownContainer>
                  <MenuButton>
                    <Home size={16} />
                    Início
                  </MenuButton>
                  <MenuButton>
                    <Settings size={16} />
                    Configurações
                  </MenuButton>
                  <MenuButton>
                    <HelpCircle size={16} />
                    Ajuda
                  </MenuButton>
                  <MenuButton>
                    <LogOut size={16} />
                    Sair
                  </MenuButton>
                </DropdownContainer>
              )}
            </MenuOption>
          </MenuButtons>
        </Container>
      </Nav>
    </HeaderContainer>
  );
};

export default Header; 