import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { MessageCircle, User, CheckCircle, Star, Check, Mail, MessageCircle as WhatsApp, Download, Eye, X, AlertCircle } from 'lucide-react';
import { generateProposalPDF } from '../utils/pdfGenerator';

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
    background: #0e81ed;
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
  background: #0e81ed;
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
  color: #28a745;
  font-weight: 600;
  text-align: center;
  white-space: nowrap;
`;

const SuccessModal = styled.div`
  background: white;
  border-radius: 16px;
  padding: 3rem;
  box-shadow: 0 8px 40px rgba(0,0,0,0.15);
  text-align: center;
  position: relative;
  max-width: 500px;
  margin: 0 auto;
`;

const CloseButton = styled.button`
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: none;
  border: none;
  color: #666;
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 50%;
  transition: background 0.3s ease;
  
  &:hover {
    background: #f0f0f0;
  }
`;

const SuccessIcon = styled.div`
  width: 80px;
  height: 80px;
  background: #28a745;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  
  svg {
    color: white;
    font-size: 40px;
  }
`;

const SuccessTitle = styled.h2`
  font-size: 24px;
  color: #4D4E53;
  font-weight: 600;
  margin-bottom: 1rem;
`;

const SuccessMessage = styled.p`
  color: #666;
  font-size: 16px;
  line-height: 1.5;
  margin-bottom: 2rem;
`;

const ActionButtons = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const ButtonRow = styled.div`
  display: flex;
  gap: 1rem;
  
  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const ActionButton = styled.button`
  flex: 1;
  padding: 1rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  
  &.primary {
    background: #0e81ed;
    color: white;
    border: 2px solid #0e81ed;
    
    &:hover {
      background: #005da9;
    }
  }
  
  &.secondary {
    background: white;
    color: #666;
    border: 2px solid #E0E0E0;
    
    &:hover {
      background: #f8f9fa;
    }
    
    &:disabled {
      background: #f5f5f5;
      color: #ccc;
      cursor: not-allowed;
      border-color: #E0E0E0;
    }
  }
`;

const TimerSection = styled.div`
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-top: 1.5rem;
`;

const TimerIcon = styled.div`
  width: 24px;
  height: 24px;
  background: #cc092f;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  
  svg {
    color: white;
    font-size: 12px;
  }
`;

const TimerText = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
`;

const TimerValue = styled.span`
  font-size: 18px;
  font-weight: 600;
  color: #4D4E53;
`;

const TimerLabel = styled.span`
  font-size: 12px;
  color: #666;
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

const ConclusionStep = ({ saleData, onClose, onRestart }) => {
  const [timeLeft, setTimeLeft] = useState(14 * 60 + 52); // 14:52 em segundos
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleEmail = () => {
    console.log('Enviando por e-mail...');
    // Implementar envio por e-mail
  };

  const handleWhatsApp = () => {
    console.log('Enviando por WhatsApp...');
    // Implementar envio por WhatsApp
  };

  const handleDownload = async () => {
    try {
      setIsGeneratingPDF(true);
      console.log('Gerando PDF da proposta...');
      
      // Gerar e baixar o PDF
      await generateProposalPDF(saleData);
      
      console.log('PDF gerado com sucesso!');
    } catch (error) {
      console.error('Erro ao gerar PDF:', error);
      alert('Erro ao gerar PDF. Tente novamente.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const handleVerifyPayment = () => {
    console.log('Verificando pagamento...');
    // Implementar verificação de pagamento
  };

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
            <StepIcon>
              <User size={20} color="white" />
              <CheckIcon>
                <Check size={10} color="white" />
              </CheckIcon>
            </StepIcon>
            <StepLabel>Contratação</StepLabel>
          </ProgressStep>
          <ProgressStep>
            <StepIcon>
              <User size={20} color="white" />
              <CheckIcon>
                <Check size={10} color="white" />
              </CheckIcon>
            </StepIcon>
            <StepLabel>Dados do Cliente</StepLabel>
          </ProgressStep>
          <ProgressStep>
            <StepIcon>
              <CheckCircle size={20} color="white" />
              <CheckIcon>
                <Check size={10} color="white" />
              </CheckIcon>
            </StepIcon>
            <StepLabel>Confirmação</StepLabel>
          </ProgressStep>
          <ProgressStep>
            <StepIcon>
              <Star size={20} color="white" />
              <CheckIcon>
                <Check size={10} color="white" />
              </CheckIcon>
            </StepIcon>
            <StepLabel>Conclusão</StepLabel>
          </ProgressStep>
        </ProgressBar>

        <SuccessModal>
          <CloseButton onClick={onClose}>
            <X size={20} />
          </CloseButton>

          <SuccessIcon>
            <Check size={40} />
          </SuccessIcon>

          <SuccessTitle>Proposta incluída com sucesso!</SuccessTitle>
          
          <SuccessMessage>
            Envie o código Pix ao cliente por e-mail:
          </SuccessMessage>

          <ActionButtons>
            <ButtonRow>
              <ActionButton className="primary" onClick={handleEmail}>
                <Mail size={18} />
                E-mail
              </ActionButton>
              <ActionButton className="secondary" disabled onClick={handleWhatsApp}>
                <WhatsApp size={18} />
                WhatsApp
              </ActionButton>
            </ButtonRow>
            
            <ButtonRow>
              <ActionButton 
                className="secondary" 
                onClick={handleDownload}
                disabled={isGeneratingPDF}
              >
                <Download size={18} />
                {isGeneratingPDF ? 'Gerando PDF...' : 'Baixar Proposta'}
              </ActionButton>
              <ActionButton className="secondary" onClick={handleVerifyPayment}>
                <Eye size={18} />
                Verificar pagamento
              </ActionButton>
            </ButtonRow>
          </ActionButtons>

          <TimerSection>
            <TimerIcon>
              <AlertCircle size={12} />
            </TimerIcon>
            <TimerText>
              <TimerValue>{formatTime(timeLeft)}</TimerValue>
              <TimerLabel>Tempo restante</TimerLabel>
            </TimerText>
          </TimerSection>
        </SuccessModal>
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

export default ConclusionStep; 