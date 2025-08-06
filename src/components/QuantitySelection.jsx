import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { MessageCircle, ChevronDown, Gift, User, CheckCircle, Star, ChevronUp } from 'lucide-react';

const PageContainer = styled.div`
  background-color: #F7F7F7;
  min-height: 100vh;
  padding: 2rem;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const HeaderSection = styled.div`
  margin-bottom: 3rem;
`;

const MainTitle = styled.h1`
  font-size: 48px;
  color: #4D4E53;
  font-weight: 300;
  margin-bottom: 1rem;
`;

const Description = styled.p`
  font-size: 18px;
  color: #666;
  line-height: 1.6;
  max-width: 800px;
`;

const ProgressBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
  position: relative;
  padding: 0 20px;
  
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 20px;
    right: 20px;
    height: 2px;
    background: #E0E0E0;
    z-index: 1;
    transform: translateY(-50%);
  }
`;

const ProgressStep = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  position: relative;
  z-index: 2;
`;

const StepIcon = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${props => props.active ? '#0e81ed' : '#E0E0E0'};
  transition: all 0.3s ease;
  border: 3px solid white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
`;

const StepLabel = styled.span`
  font-size: 14px;
  color: ${props => props.active ? '#0e81ed' : '#666'};
  font-weight: ${props => props.active ? '600' : '400'};
  text-align: center;
  white-space: nowrap;
`;

const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: start;
`;

const ProductPanel = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
`;

const ProductLogo = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  
  .logo-sorte {
    width: 120px;
    height: 60px;
    object-fit: contain;
  }
`;

const ProductDescription = styled.p`
  color: #4D4E53;
  line-height: 1.6;
  margin-bottom: 1.5rem;
  font-size: 14px;
`;

const GraaccLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  padding: 0.5rem;
  background: #f8f9fa;
  border-radius: 8px;
  
  .graacc-text {
    font-size: 12px;
    color: #666;
    font-weight: 500;
  }
`;

const PriceInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  
  .price-label {
    color: #666;
    font-size: 14px;
  }
  
  .price-value {
    color: #cc092f;
    font-weight: 600;
    font-size: 16px;
  }
`;

const DurationInfo = styled.div`
  margin-bottom: 1.5rem;
  
  .duration-text {
    color: #4D4E53;
    font-size: 14px;
  }
`;

const FeatureList = styled.div`
  margin-bottom: 1.5rem;
`;

const FeatureItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
  
  .check-icon {
    color: #28a745;
    font-size: 16px;
  }
  
  .feature-text {
    color: #4D4E53;
    font-size: 14px;
  }
`;

const MoreInfoSection = styled.div`
  cursor: pointer;
  border-top: 1px solid #E0E0E0;
  padding-top: 1rem;
  margin-top: 1rem;
`;

const MoreInfoHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #0e81ed;
  font-size: 14px;
  font-weight: 500;
  margin-bottom: ${props => props.expanded ? '1rem' : '0'};
`;

const MoreInfoContent = styled(motion.div)`
  overflow: hidden;
`;

const InfoGrid = styled.div`
  display: grid;
  gap: 1rem;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0;
  border-bottom: 1px solid #f0f0f0;
  
  &:last-child {
    border-bottom: none;
  }
  
  .label {
    color: #666;
    font-size: 14px;
    font-weight: 500;
  }
  
  .value {
    color: #4D4E53;
    font-size: 14px;
    font-weight: 600;
  }
`;

const SorteiosSection = styled.div`
  margin-top: 1rem;
`;

const SorteiosTitle = styled.div`
  color: #4D4E53;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 0.5rem;
`;

const SorteiosDescription = styled.div`
  color: #666;
  font-size: 13px;
  line-height: 1.4;
  margin-bottom: 1rem;
`;

const SorteiosFrequency = styled.div`
  color: #4D4E53;
  font-size: 13px;
  font-weight: 500;
  margin-bottom: 0.5rem;
`;

const PrizesList = styled.div`
  margin-bottom: 1rem;
`;

const PrizeItem = styled.div`
  color: #4D4E53;
  font-size: 13px;
  margin-bottom: 0.25rem;
  
  &:before {
    content: '- ';
    color: #666;
  }
`;

const SorteiosNote = styled.div`
  color: #666;
  font-size: 12px;
  line-height: 1.4;
  font-style: italic;
  background: #f8f9fa;
  padding: 0.75rem;
  border-radius: 6px;
  margin-top: 0.5rem;
`;

const SelectionPanel = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
`;

const SelectionTitle = styled.h3`
  font-size: 20px;
  color: #4D4E53;
  margin-bottom: 1.5rem;
  font-weight: 500;
`;

const QuantitySection = styled.div`
  margin-bottom: 2rem;
`;

const QuantityLabel = styled.label`
  display: block;
  color: #666;
  font-size: 14px;
  margin-bottom: 0.5rem;
`;

const QuantityInput = styled.input`
  width: 100%;
  padding: 1rem;
  border: 2px solid #E0E0E0;
  border-radius: 8px;
  font-size: 16px;
  color: #4D4E53;
  transition: border-color 0.3s ease;
  
  &:focus {
    outline: none;
    border-color: #0e81ed;
  }
`;

const TotalSection = styled.div`
  margin-bottom: 2rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
`;

const TotalLabel = styled.div`
  color: #666;
  font-size: 14px;
  margin-bottom: 0.5rem;
`;

const TotalValue = styled.div`
  color: #cc092f;
  font-weight: 600;
  font-size: 24px;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
`;

const Button = styled.button`
  flex: 1;
  padding: 1rem 2rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.secondary {
    background: white;
    color: #0e81ed;
    border: 2px solid #0e81ed;
    
    &:hover {
      background: #f0f8ff;
    }
  }
  
  &.primary {
    background: #0e81ed;
    color: white;
    border: 2px solid #0e81ed;
    
    &:hover {
      background: #005da9;
    }
  }
`;

const FloatingButton = styled(motion.button)`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #ff69b4;
  border: none;
  color: white;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(255, 105, 180, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 25px rgba(255, 105, 180, 0.4);
  }
  
  .button-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.25rem;
    
    .icon {
      font-size: 20px;
    }
    
    .text {
      font-size: 10px;
      font-weight: 600;
    }
  }
`;

const QuantitySelection = ({ product, onBack, onContinue }) => {
  const [quantity, setQuantity] = useState(1);
  const [moreInfoExpanded, setMoreInfoExpanded] = useState(true);
  
  const calculateTotal = () => {
    const price = parseFloat(product.valor.replace('R$', '').replace(',', '.').trim());
    return (price * quantity).toFixed(2).replace('.', ',');
  };
  
  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value) || 1;
    setQuantity(Math.max(1, value));
  };
  
  const handleContinue = () => {
    onContinue({ ...product, quantity, totalValue: `R$ ${calculateTotal()}` });
  };

  const toggleMoreInfo = () => {
    setMoreInfoExpanded(!moreInfoExpanded);
  };

  return (
    <PageContainer>
      <Container>
        <HeaderSection>
          <MainTitle>Venda</MainTitle>
          <Description>
            Ofereça a melhor opção em capitalização para o seu cliente. Siga o passo a passo para calcular o(s) valor(es) da proposta(s).
          </Description>
        </HeaderSection>

        <ProgressBar>
          <ProgressStep>
            <StepIcon active={true}>
              <Gift size={20} color="white" />
            </StepIcon>
            <StepLabel active={true}>Contratação</StepLabel>
          </ProgressStep>
          <ProgressStep>
            <StepIcon active={false}>
              <User size={20} color="#666" />
            </StepIcon>
            <StepLabel active={false}>Dados do Cliente</StepLabel>
          </ProgressStep>
          <ProgressStep>
            <StepIcon active={false}>
              <CheckCircle size={20} color="#666" />
            </StepIcon>
            <StepLabel active={false}>Confirmação</StepLabel>
          </ProgressStep>
          <ProgressStep>
            <StepIcon active={false}>
              <Star size={20} color="#666" />
            </StepIcon>
            <StepLabel active={false}>Conclusão</StepLabel>
          </ProgressStep>
        </ProgressBar>

        <ContentGrid>
          <ProductPanel>
            <ProductLogo>
              <img src="/assets/img/logoSorte.png" alt="Logo Sorte" className="logo-sorte" />
            </ProductLogo>

            <ProductDescription>
              {product.descricao}
            </ProductDescription>

            <GraaccLogo>
              <span className="graacc-text">GRAACC COMBATENDO E VENCENDO O CÂNCER INFANTIL</span>
            </GraaccLogo>

            <PriceInfo>
              <Gift size={16} color="#666" />
              <span className="price-label">Valor único</span>
              <span className="price-value">{product.valor}</span>
            </PriceInfo>

            <DurationInfo>
              <span className="duration-text">Duração do produto: {product.duracao}</span>
            </DurationInfo>

            <FeatureList>
              <FeatureItem>
                <span className="check-icon">✓</span>
                <span className="feature-text">Ajude a Instituição FUCYMTY JOLUPKIYR</span>
              </FeatureItem>
              <FeatureItem>
                <span className="check-icon">✓</span>
                <span className="feature-text">Prêmios de até {product.premioMaximo}</span>
              </FeatureItem>
            </FeatureList>

            <QuantitySection>
              <QuantityLabel>Quantidade Títulos</QuantityLabel>
              <QuantityInput
                type="number"
                min="1"
                value={quantity}
                onChange={handleQuantityChange}
              />
            </QuantitySection>

            <ButtonGroup>
              <Button className="secondary" onClick={onBack}>
                Voltar
              </Button>
              <Button className="primary" onClick={handleContinue}>
                Continuar
              </Button>
            </ButtonGroup>

            <MoreInfoSection onClick={toggleMoreInfo}>
              <MoreInfoHeader expanded={moreInfoExpanded}>
                <span>Mais informações</span>
                {moreInfoExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </MoreInfoHeader>
              
              <MoreInfoContent
                initial={false}
                animate={{ height: moreInfoExpanded ? 'auto' : 0 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
              >
                <InfoGrid>
                  <InfoRow>
                    <span className="label">Duração do produto</span>
                    <span className="value">{product.duracao}</span>
                  </InfoRow>
                  
                  <InfoRow>
                    <span className="label">Tipo de pagamento</span>
                    <span className="value">Único</span>
                  </InfoRow>
                  
                  <SorteiosSection>
                    <SorteiosTitle>Sorteios</SorteiosTitle>
                    <SorteiosDescription>
                      A cada título adquirido você recebe 5 números da sorte e concorre a:
                    </SorteiosDescription>
                    <SorteiosFrequency>Ultimo sabado de cada mes</SorteiosFrequency>
                    <PrizesList>
                      <PrizeItem>1 prêmio de R$133.300,00</PrizeItem>
                      <PrizeItem>3 prêmios de R$25.000,00</PrizeItem>
                      <PrizeItem>4 prêmios de R$8.300,00</PrizeItem>
                    </PrizesList>
                    <SorteiosNote>
                      Os valores são livres de impostos e os sorteios acontecem pela Loteria Federal durante o tempo do seu produto.
                    </SorteiosNote>
                  </SorteiosSection>
                  
                  <InfoRow>
                    <span className="label">Processo SUSESP</span>
                    <span className="value">15414.643029/2024-71</span>
                  </InfoRow>
                  
                  <InfoRow>
                    <span className="label">Tamanho da série</span>
                    <span className="value">200.000</span>
                  </InfoRow>
                </InfoGrid>
              </MoreInfoContent>
            </MoreInfoSection>
          </ProductPanel>

          <SelectionPanel>
            <SelectionTitle>Valor Total</SelectionTitle>
            
            <TotalSection>
              <TotalValue>R$ {calculateTotal()}</TotalValue>
            </TotalSection>
          </SelectionPanel>
        </ContentGrid>
      </Container>

      <FloatingButton
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <div className="button-content">
          <MessageCircle className="icon" />
          <span className="text">Fale com a BIA</span>
        </div>
      </FloatingButton>
    </PageContainer>
  );
};

export default QuantitySelection; 