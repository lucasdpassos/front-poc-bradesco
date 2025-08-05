import React, { useState } from 'react';
import styled from 'styled-components';
import { AnimatePresence } from 'framer-motion';
import { 
  Search, 
  FileText, 
  Mail, 
  CreditCard, 
  DollarSign,
  Calendar,
  FileCheck,
  AlertTriangle
} from 'lucide-react';
import ClientSearch from './ClientSearch';
import ClientCard from './ClientCard';
import NewClientForm from './NewClientForm';
import NotificationModal from './NotificationModal';

const MainContainer = styled.div`
  background-color: #F7F7F7;
  margin-top: 90px;
  min-height: calc(100vh - 90px);
  padding: 2rem;
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
`;

const Title = styled.h1`
  font-size: 34px;
  color: #4D4E53;
  font-weight: 300;
  margin-top: 18px;
  margin-bottom: 2rem;
`;

const Row = styled.div`
  display: flex;
  gap: 2rem;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const LeftColumn = styled.div`
  flex: 2;
  display: flex;
  flex-direction: column;
  gap: 2rem;
`;

const RightColumn = styled.div`
  flex: 1;
`;

const Section = styled.section`
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const SectionHeader = styled.header`
  margin-bottom: 1.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 20px;
  color: #4D4E53;
  font-weight: 400;
  
  strong {
    font-weight: 600;
  }
`;

const GridContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  height: 190px;
`;

const GridItem = styled.a`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  border: 1px solid #d2d4da;
  border-radius: 8px;
  text-decoration: none;
  color: #4d4e53;
  transition: all 0.2s;
  
  &:hover {
    border-color: #cc092f;
    box-shadow: 0 2px 8px rgba(204, 9, 47, 0.2);
  }
  
  svg {
    width: 2rem;
    height: 2rem;
    color: #CC092F;
    margin-bottom: 0.5rem;
  }
  
  label {
    text-align: center;
    font-size: 14px;
  }
`;

const ListContainer = styled.div`
  height: 655px;
  overflow-y: auto;
`;

const ListHeader = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  padding: 1rem;
  background: #f7f7f7;
  border-bottom: 1px solid #d2d4da;
  font-weight: 600;
  color: #4d4e53;
`;

const ListRow = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  padding: 1rem;
  border-bottom: 1px solid #f0f0f0;
  color: #4d4e53;
  
  &:hover {
    background: #f7f7f7;
  }
`;

const ListFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 1rem;
  margin-top: 1rem;
  
  a {
    color: #cc092f;
    text-decoration: none;
    
    &:hover {
      text-decoration: underline;
    }
  }
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

const StatusBadge = styled.span`
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  
  &.pendente {
    background: #fff3cd;
    color: #856404;
  }
  
  &.aprovada {
    background: #d4edda;
    color: #155724;
  }
  
  &.paga {
    background: #d1ecf1;
    color: #0c5460;
  }
`;

const HomeContent = () => {
  // Estados da jornada
  const [currentStep, setCurrentStep] = useState('search'); // 'search', 'client-found', 'new-client'
  const [currentClient, setCurrentClient] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const recentProposals = [
    { name: 'João Silva Santos', product: 'Capitalização Ouro', status: 'pendente' },
    { name: 'Maria Oliveira Costa', product: 'Capitalização Prata', status: 'aprovada' },
    { name: 'Pedro Santos Lima', product: 'Capitalização Bronze', status: 'paga' },
    { name: 'Ana Costa Pereira', product: 'Capitalização Diamante', status: 'pendente' },
    { name: 'Carlos Lima Silva', product: 'Capitalização Ouro', status: 'aprovada' },
    { name: 'Lucia Pereira Santos', product: 'Capitalização Prata', status: 'pendente' },
    { name: 'Roberto Silva Costa', product: 'Capitalização Bronze', status: 'paga' },
    { name: 'Fernanda Costa Lima', product: 'Capitalização Diamante', status: 'aprovada' },
    { name: 'Marcos Santos Pereira', product: 'Capitalização Ouro', status: 'pendente' },
    { name: 'Juliana Lima Silva', product: 'Capitalização Prata', status: 'paga' },
  ];

  // Handlers da jornada
  const handleClientFound = (client) => {
    setCurrentClient(client);
    setCurrentStep('client-found');
  };

  const handleClientNotFound = () => {
    setShowModal(true);
  };

  const handleNewClientForm = () => {
    setShowModal(false);
    setCurrentStep('new-client');
  };

  const handleClientCreated = (newClient) => {
    setCurrentClient(newClient);
    setCurrentStep('client-found');
  };

  const handleBackToSearch = () => {
    setCurrentStep('search');
    setCurrentClient(null);
  };

  const handleProductSelect = (product) => {
    // Aqui você pode implementar a próxima etapa da jornada
    console.log('Produto selecionado:', product);
    console.log('Cliente:', currentClient);
    // Por exemplo: setCurrentStep('proposal');
  };

  const renderMainContent = () => {
    switch (currentStep) {
      case 'search':
        return (
          <ClientSearch
            onClientFound={handleClientFound}
            onClientNotFound={handleClientNotFound}
            onNewClientForm={handleNewClientForm}
          />
        );
      
      case 'client-found':
        return (
          <ClientCard
            client={currentClient}
            onProductSelect={handleProductSelect}
          />
        );
      
      case 'new-client':
        return (
          <NewClientForm
            onClientCreated={handleClientCreated}
            onBack={handleBackToSearch}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <MainContainer>
      <Container>
        <Title>Jornada de Venda - Capitalização</Title>
        
        <Row>
          <LeftColumn>
            <AnimatePresence mode="wait">
              {renderMainContent()}
            </AnimatePresence>

            {/* Outras funcionalidades (sempre visíveis) */}
            <Section>
              <SectionHeader>
                <SectionTitle>Outras <strong>Funcionalidades</strong></SectionTitle>
              </SectionHeader>
              
              <GridContainer>
                <GridItem href="/sorteios">
                  <Calendar />
                  <label>Informações de sorteios</label>
                </GridItem>
                <GridItem href="/gerar-pdf">
                  <FileText />
                  <label>Gerar PDF da proposta</label>
                </GridItem>
                <GridItem href="/notificacoes">
                  <Mail />
                  <label>Enviar notificações</label>
                </GridItem>
                <GridItem href="/verificar-pagamento">
                  <CreditCard />
                  <label>Verificar pagamento</label>
                </GridItem>
              </GridContainer>
            </Section>
          </LeftColumn>

          <RightColumn>
            {/* Propostas Recentes */}
            <Section>
              <SectionHeader>
                <SectionTitle>Propostas <strong>Recentes</strong></SectionTitle>
              </SectionHeader>
              
              <ListContainer>
                <ListHeader>
                  <div>Cliente</div>
                  <div>Status</div>
                </ListHeader>
                
                {recentProposals.map((proposal, index) => (
                  <ListRow key={index}>
                    <div>
                      <div style={{ fontWeight: '500' }}>{proposal.name}</div>
                      <div style={{ fontSize: '12px', color: '#666' }}>{proposal.product}</div>
                    </div>
                    <div>
                      <StatusBadge className={proposal.status}>
                        {proposal.status === 'pendente' && 'Pendente'}
                        {proposal.status === 'aprovada' && 'Aprovada'}
                        {proposal.status === 'paga' && 'Paga'}
                      </StatusBadge>
                    </div>
                  </ListRow>
                ))}
                
                <ListFooter>
                  <FileCheck />
                  <a href="/todas-propostas">
                    Ver todas as propostas →
                  </a>
                </ListFooter>
              </ListContainer>
            </Section>
          </RightColumn>
        </Row>
      </Container>

      {/* Modal de notificação */}
      <NotificationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onNewClient={handleNewClientForm}
      />
    </MainContainer>
  );
};

export default HomeContent; 