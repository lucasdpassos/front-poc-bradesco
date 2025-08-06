import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { MessageCircle, User, CheckCircle, Star, Calendar, Check } from 'lucide-react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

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

const FormCard = styled.div`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
`;

const FormTitle = styled.h2`
  font-size: 24px;
  color: #cc092f;
  font-weight: 600;
  margin-bottom: 2rem;
`;

const FormGrid = styled.div`
  display: grid;
  gap: 1.5rem;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const FormLabel = styled.label`
  color: #4D4E53;
  font-size: 14px;
  font-weight: 500;
  
  .required {
    color: #cc092f;
    margin-left: 0.25rem;
  }
`;

const FormInput = styled.input`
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
  
  &::placeholder {
    color: #999;
  }
`;

const DatePickerWrapper = styled.div`
  .react-datepicker-wrapper {
    width: 100%;
  }
  
  .react-datepicker__input-container {
    width: 100%;
  }
  
  .react-datepicker__input-container input {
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
  }
  
  .react-datepicker {
    font-family: inherit;
    border: 2px solid #E0E0E0;
    border-radius: 8px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  }
  
  .react-datepicker__header {
    background: #f8f9fa;
    border-bottom: 1px solid #E0E0E0;
  }
  
  .react-datepicker__day--selected {
    background: #0e81ed;
  }
  
  .react-datepicker__day:hover {
    background: #e3f2fd;
  }
`;

const CheckboxGroup = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  margin-top: 1rem;
`;

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  margin-top: 2px;
  accent-color: #0e81ed;
`;

const CheckboxLabel = styled.label`
  color: #4D4E53;
  font-size: 14px;
  line-height: 1.4;
  cursor: pointer;
`;

const InfoBanner = styled.div`
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  border-radius: 8px;
  padding: 1rem;
  margin-top: 1.5rem;
  color: #856404;
  font-size: 14px;
  line-height: 1.4;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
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

const ClientDataForm = ({ productWithQuantity, onBack, onContinue, onNewClient }) => {
  const [formData, setFormData] = useState({
    nome: 'Jose da Silva',
    cpf: '478.250.250-83',
    dataNascimento: new Date('1990-08-01'),
    celular: '(21) 99999-9999',
    politicamenteExposto: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const checkClientCPF = async (cpf) => {
    try {
      setIsLoading(true);
      
      const response = await fetch('/api/consultarCliente', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ cpf: cpf.replace(/\D/g, '') })
      });

      if (response.ok) {
        const data = await response.json();
        if (data.success && data.cliente) {
          // Cliente encontrado - continuar para próxima etapa
          onContinue({
            ...productWithQuantity,
            clientData: formData,
            existingClient: data.cliente
          });
        } else {
          // Cliente não encontrado - mostrar modal
          setShowModal(true);
        }
      } else {
        // Erro 500 ou outro erro - cliente não encontrado
        setShowModal(true);
      }
    } catch (error) {
      console.error('Erro ao verificar CPF:', error);
      // Em caso de erro, assumir que cliente não existe
      setShowModal(true);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    checkClientCPF(formData.cpf);
  };

  const handleNewClientRegistration = () => {
    setShowModal(false);
    onNewClient({
      ...productWithQuantity,
      initialData: formData
    });
  };

  const handleCloseModal = () => {
    setShowModal(false);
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
            <StepIcon completed={true}>
              <User size={20} color="white" />
              <CheckIcon>
                <Check size={10} color="white" />
              </CheckIcon>
            </StepIcon>
            <StepLabel completed={true}>Contratação</StepLabel>
          </ProgressStep>
          <ProgressStep>
            <StepIcon active={true}>
              <User size={20} color="white" />
            </StepIcon>
            <StepLabel active={true}>Dados do Cliente</StepLabel>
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

        <FormCard>
          <FormTitle>Dados do cliente</FormTitle>
          
          <form onSubmit={handleSubmit}>
            <FormGrid>
              <FormRow>
                <FormGroup>
                  <FormLabel>
                    Nome completo <span className="required">*</span>
                  </FormLabel>
                  <FormInput
                    type="text"
                    value={formData.nome}
                    onChange={(e) => handleInputChange('nome', e.target.value)}
                    placeholder="Digite o nome completo"
                    required
                  />
                </FormGroup>

                <FormGroup>
                  <FormLabel>
                    CPF <span className="required">*</span>
                  </FormLabel>
                  <FormInput
                    type="text"
                    value={formData.cpf}
                    onChange={(e) => handleInputChange('cpf', e.target.value)}
                    placeholder="000.000.000-00"
                    required
                  />
                </FormGroup>
              </FormRow>

              <FormRow>
                <FormGroup>
                  <FormLabel>
                    Data de nascimento <span className="required">*</span>
                  </FormLabel>
                  <DatePickerWrapper>
                    <DatePicker
                      selected={formData.dataNascimento}
                      onChange={(date) => handleInputChange('dataNascimento', date)}
                      dateFormat="dd/MM/yyyy"
                      placeholderText="dd/mm/aaaa"
                      showYearDropdown
                      scrollableYearDropdown
                      yearDropdownItemNumber={100}
                      maxDate={new Date()}
                      required
                    />
                  </DatePickerWrapper>
                </FormGroup>

                <FormGroup>
                  <FormLabel>
                    Celular <span className="required">*</span>
                  </FormLabel>
                  <FormInput
                    type="tel"
                    value={formData.celular}
                    onChange={(e) => handleInputChange('celular', e.target.value)}
                    placeholder="(00) 00000-0000"
                    required
                  />
                </FormGroup>
              </FormRow>

              <CheckboxGroup>
                <Checkbox
                  type="checkbox"
                  id="politicamenteExposto"
                  checked={formData.politicamenteExposto}
                  onChange={(e) => handleInputChange('politicamenteExposto', e.target.checked)}
                />
                <CheckboxLabel htmlFor="politicamenteExposto">
                  O cliente é ou tem relação com uma pessoa politicamente exposta?
                </CheckboxLabel>
              </CheckboxGroup>

              <InfoBanner>
                O telefone do cliente deve ser inserido corretamente, para recebimento do código de aceite digital.
              </InfoBanner>
            </FormGrid>

            <ButtonGroup>
              <Button type="button" className="secondary" onClick={onBack}>
                Voltar
              </Button>
              <Button type="submit" className="primary" disabled={isLoading}>
                {isLoading ? 'Verificando...' : 'Continuar'}
              </Button>
            </ButtonGroup>
          </form>
        </FormCard>
      </Container>

      {/* Modal de Cliente Não Encontrado */}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(0,0,0,0.5)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 1000
        }}>
          <div style={{
            background: 'white',
            borderRadius: '16px',
            padding: '2rem',
            maxWidth: '500px',
            width: '90%',
            textAlign: 'center'
          }}>
            <h3 style={{ color: '#cc092f', marginBottom: '1rem' }}>
              Cliente não encontrado
            </h3>
            <p style={{ color: '#666', marginBottom: '2rem', lineHeight: '1.5' }}>
              O CPF informado não foi encontrado em nossa base de dados. 
              Deseja cadastrar um novo cliente?
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
              <Button 
                type="button" 
                className="secondary" 
                onClick={handleCloseModal}
                style={{ flex: 'none', padding: '0.75rem 1.5rem' }}
              >
                Cancelar
              </Button>
              <Button 
                type="button" 
                className="primary" 
                onClick={handleNewClientRegistration}
                style={{ flex: 'none', padding: '0.75rem 1.5rem' }}
              >
                Cadastrar Novo Cliente
              </Button>
            </div>
          </div>
        </div>
      )}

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

export default ClientDataForm; 