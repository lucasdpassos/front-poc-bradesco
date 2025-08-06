import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { MessageCircle, User, CheckCircle, Star, Check, ChevronDown, ChevronUp } from 'lucide-react';

const PageContainer = styled.div`
  background-color: #F7F7F7;
  min-height: 100vh;
  padding: 2rem;
`;

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
`;

const Breadcrumbs = styled.div`
  color: #666;
  font-size: 14px;
  margin-bottom: 1rem;
  
  span {
    color: #0e81ed;
    cursor: pointer;
    
    &:hover {
      text-decoration: underline;
    }
  }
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
  background: ${props => props.active ? '#0e81ed' : props.completed ? '#0e81ed' : '#E0E0E0'};
  transition: all 0.3s ease;
  border: 3px solid white;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  position: relative;
`;

const CheckIcon = styled.div`
  position: absolute;
  top: -2px;
  right: -2px;
  width: 16px;
  height: 16px;
  background: #28a745;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid white;
`;

const StepLabel = styled.span`
  font-size: 14px;
  color: ${props => props.active ? '#0e81ed' : props.completed ? '#28a745' : '#666'};
  font-weight: ${props => props.active || props.completed ? '600' : '400'};
  text-align: center;
  white-space: nowrap;
`;

const ConfirmationCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
`;

const SaleDataSection = styled.div`
  margin-bottom: 2rem;
`;

const SectionTitle = styled.h2`
  font-size: 24px;
  color: #cc092f;
  font-weight: 600;
  margin-bottom: 1.5rem;
`;

const DataGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const DataRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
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

const MoreInfoSection = styled.div`
  margin-bottom: 2rem;
  border-top: 1px solid #E0E0E0;
  padding-top: 1rem;
`;

const MoreInfoHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #0e81ed;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  margin-bottom: ${props => props.expanded ? '1rem' : '0'};
`;

const MoreInfoContent = styled(motion.div)`
  overflow: hidden;
`;

const LegalSection = styled.div`
  margin-bottom: 2rem;
`;

const CheckboxGroup = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  margin-top: 2px;
  accent-color: #cc092f;
`;

const CheckboxLabel = styled.label`
  color: #4D4E53;
  font-size: 14px;
  line-height: 1.4;
  cursor: pointer;
  
  .link {
    color: #0e81ed;
    text-decoration: underline;
    cursor: pointer;
    
    &:hover {
      color: #005da9;
    }
  }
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
    background: #cc092f;
    color: white;
    border: 2px solid #cc092f;
    
    &:hover {
      background: #a00724;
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
  background: #cc092f;
  border: none;
  color: white;
  cursor: pointer;
  box-shadow: 0 4px 20px rgba(204, 9, 47, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  
  &:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 25px rgba(204, 9, 47, 0.4);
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

const ConfirmationStep = ({ saleData, onBack, onConfirm }) => {
  const [moreInfoExpanded, setMoreInfoExpanded] = useState(false);
  const [legalAccepted, setLegalAccepted] = useState(false);

  const handleConfirm = () => {
    if (legalAccepted) {
      onConfirm(saleData);
    }
  };

  const toggleMoreInfo = () => {
    setMoreInfoExpanded(!moreInfoExpanded);
  };

  // Data de pagamento (próximo mês)
  const paymentDate = new Date();
  paymentDate.setMonth(paymentDate.getMonth() + 1);
  const formattedPaymentDate = paymentDate.toLocaleDateString('pt-BR');

  return (
    <PageContainer>
      <Container>
        <Breadcrumbs>
          <span>Painel Capi</span> {'>'} <span>Proposta</span> {'>'} Venda
        </Breadcrumbs>

        <HeaderSection>
          <MainTitle>Venda</MainTitle>
          <Description>
            Ofereça a melhor opção em capitalização para o seu cliente. Siga o passo a passo para calcular o(s) valor(es) da proposta(s).
          </Description>
        </HeaderSection>

        <ProgressBar>
          <ProgressStep>
            <StepIcon completed={true}>
              <User size={20} color="white" />
              <CheckIcon>
                <Check size={10} color="white" />
              </CheckIcon>
            </StepIcon>
            <StepLabel completed={true}>Contratação</StepLabel>
          </ProgressStep>
          <ProgressStep>
            <StepIcon completed={true}>
              <User size={20} color="white" />
              <CheckIcon>
                <Check size={10} color="white" />
              </CheckIcon>
            </StepIcon>
            <StepLabel completed={true}>Dados do Cliente</StepLabel>
          </ProgressStep>
          <ProgressStep>
            <StepIcon active={true}>
              <CheckCircle size={20} color="white" />
            </StepIcon>
            <StepLabel active={true}>Confirmação</StepLabel>
          </ProgressStep>
          <ProgressStep>
            <StepIcon active={false}>
              <Star size={20} color="#666" />
            </StepIcon>
            <StepLabel active={false}>Conclusão</StepLabel>
          </ProgressStep>
        </ProgressBar>

        <ConfirmationCard>
          <SaleDataSection>
            <SectionTitle>Dados da venda</SectionTitle>
            <DataGrid>
              <DataRow>
                <span className="label">Titular</span>
                <span className="value">{saleData.clientData?.nome || 'Jose da Silva'}</span>
              </DataRow>
              <DataRow>
                <span className="label">Quantidade de títulos</span>
                <span className="value">{saleData.quantity || 1}</span>
              </DataRow>
              <DataRow>
                <span className="label">Valor da compra</span>
                <span className="value">{saleData.totalValue || 'R$ 50,00'}</span>
              </DataRow>
              <DataRow>
                <span className="label">Forma de pagamento</span>
                <span className="value">PIX</span>
              </DataRow>
              <DataRow>
                <span className="label">Data do pagamento</span>
                <span className="value">{formattedPaymentDate}</span>
              </DataRow>
              <DataRow>
                <span className="label">Instituição beneficiada</span>
                <span className="value">FUCYMTY JOLUPKIYR</span>
              </DataRow>
              <DataRow>
                <span className="label">CNPJ da instituição</span>
                <span className="value">27.456.026/0001-03</span>
              </DataRow>
            </DataGrid>
          </SaleDataSection>

          <MoreInfoSection>
            <MoreInfoHeader expanded={moreInfoExpanded} onClick={toggleMoreInfo}>
              <span>Mais informações</span>
              {moreInfoExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </MoreInfoHeader>
            
            <MoreInfoContent
              initial={false}
              animate={{ height: moreInfoExpanded ? 'auto' : 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <div style={{ color: '#666', fontSize: '14px', lineHeight: '1.5' }}>
                <p>Informações detalhadas sobre o produto de capitalização selecionado, incluindo:</p>
                <ul style={{ marginTop: '0.5rem', paddingLeft: '1.5rem' }}>
                  <li>Regras dos sorteios</li>
                  <li>Prazo de vigência</li>
                  <li>Condições de resgate</li>
                  <li>Informações fiscais</li>
                </ul>
              </div>
            </MoreInfoContent>
          </MoreInfoSection>

          <LegalSection>
            <CheckboxGroup>
              <Checkbox
                type="checkbox"
                id="legalAcceptance"
                checked={legalAccepted}
                onChange={(e) => setLegalAccepted(e.target.checked)}
              />
              <CheckboxLabel htmlFor="legalAcceptance">
                Li e concordo que passei todas as informações sobre o produto,{' '}
                <span className="link">Condições Gerais</span> E{' '}
                <span className="link">Termos de declaração</span> ao cliente.
              </CheckboxLabel>
            </CheckboxGroup>
          </LegalSection>

          <ButtonGroup>
            <Button type="button" className="secondary" onClick={onBack}>
              Voltar
            </Button>
            <Button 
              type="button" 
              className="primary" 
              onClick={handleConfirm}
              disabled={!legalAccepted}
            >
              Confirmar
            </Button>
          </ButtonGroup>
        </ConfirmationCard>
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

export default ConfirmationStep; 