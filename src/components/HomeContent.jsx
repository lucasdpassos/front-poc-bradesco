import React, { useState } from 'react';
import styled from 'styled-components';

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

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const RadioGroup = styled.div`
  display: flex;
  gap: 2rem;
  margin-bottom: 1rem;
`;

const RadioLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  color: #4d4e53;
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const Input = styled.input`
  padding: 12px;
  border: 1px solid #d2d4da;
  border-radius: 4px;
  font-size: 14px;
  
  &:focus {
    outline: none;
    border-color: #cc092f;
  }
`;

const SearchRow = styled.div`
  display: flex;
  gap: 1rem;
  align-items: flex-end;
`;

const SearchButton = styled.button`
  background: #cc092f;
  color: white;
  border: none;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  
  &:hover {
    background: #a00826;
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
  
  i {
    font-size: 2rem;
    color: #CC092F;
    margin-bottom: 0.5rem;
  }
  
  label {
    text-align: center;
    font-size: 14px;
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
`;

const ProductButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem;
  background: white;
  border: 1px solid #d2d4da;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    border-color: #cc092f;
    background: #f7f7f7;
  }
  
  i {
    color: #cc092f;
    margin-right: 0.5rem;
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
  const [searchType, setSearchType] = useState('cpf');
  const [cpf, setCpf] = useState('');
  const [agencia, setAgencia] = useState('');
  const [conta, setConta] = useState('');

  const capitalizacaoProducts = [
    { name: 'Bradesco Capitalização Ouro', type: 'Título de Capitalização' },
    { name: 'Bradesco Capitalização Prata', type: 'Título de Capitalização' },
    { name: 'Bradesco Capitalização Bronze', type: 'Título de Capitalização' },
    { name: 'Bradesco Capitalização Diamante', type: 'Título de Capitalização' },
  ];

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

  return (
    <MainContainer>
      <Container>
        <Title>Jornada de Venda - Capitalização</Title>
        
        <Row>
          <LeftColumn>
            {/* Consulta de Clientes */}
            <Section>
              <SectionHeader>
                <SectionTitle>Consulta de <strong>Clientes</strong></SectionTitle>
              </SectionHeader>
              
              <p>Verificar se o cliente já está cadastrado na base de dados:</p>
              
              <Form>
                <RadioGroup>
                  <RadioLabel>
                    <input
                      type="radio"
                      name="searchType"
                      value="cpf"
                      checked={searchType === 'cpf'}
                      onChange={(e) => setSearchType(e.target.value)}
                    />
                    CPF
                  </RadioLabel>
                  <RadioLabel>
                    <input
                      type="radio"
                      name="searchType"
                      value="agencia-conta"
                      checked={searchType === 'agencia-conta'}
                      onChange={(e) => setSearchType(e.target.value)}
                    />
                    Ag/conta
                  </RadioLabel>
                </RadioGroup>

                {searchType === 'cpf' ? (
                  <SearchRow>
                    <div style={{ flex: 1 }}>
                      <Input
                        type="tel"
                        placeholder="Somente números"
                        value={cpf}
                        onChange={(e) => setCpf(e.target.value)}
                      />
                    </div>
                    <SearchButton>
                      →
                    </SearchButton>
                  </SearchRow>
                ) : (
                  <SearchRow>
                    <div style={{ flex: 1, display: 'flex', gap: '1rem' }}>
                      <Input
                        type="number"
                        placeholder="Agência"
                        value={agencia}
                        onChange={(e) => setAgencia(e.target.value)}
                      />
                      <Input
                        type="number"
                        placeholder="Conta"
                        value={conta}
                        onChange={(e) => setConta(e.target.value)}
                      />
                    </div>
                    <SearchButton>
                      →
                    </SearchButton>
                  </SearchRow>
                )}
              </Form>
            </Section>

            {/* Cadastro de Novo Cliente */}
            <Section>
              <SectionHeader>
                <SectionTitle>Cadastro de <strong>Novo Cliente</strong></SectionTitle>
              </SectionHeader>
              
              <GridContainer>
                <GridItem href="/cadastro-cliente">
                  <i>👤</i>
                  <label>Cadastrar novo cliente</label>
                </GridItem>
                <GridItem href="/produtos">
                  <i>📋</i>
                  <label>Listar produtos disponíveis</label>
                </GridItem>
                <GridItem href="/sorteios">
                  <i>🎰</i>
                  <label>Informações de sorteios</label>
                </GridItem>
                <GridItem href="/proposta">
                  <i>📄</i>
                  <label>Gravar proposta</label>
                </GridItem>
              </GridContainer>
            </Section>

            {/* Produtos de Capitalização */}
            <Section>
              <SectionHeader>
                <SectionTitle>Produtos de <strong>Capitalização</strong></SectionTitle>
              </SectionHeader>
              
              <ProductGrid>
                {capitalizacaoProducts.map((product, index) => (
                  <ProductButton key={index}>
                    <span>
                      <i>💰</i>
                      {product.name}
                    </span>
                    <i>→</i>
                  </ProductButton>
                ))}
              </ProductGrid>
            </Section>

            {/* Geração de PDF e Notificações */}
            <Section>
              <SectionHeader>
                <SectionTitle>Documentação e <strong>Comunicação</strong></SectionTitle>
              </SectionHeader>
              
              <GridContainer>
                <GridItem href="/gerar-pdf">
                  <i>📄</i>
                  <label>Gerar PDF da proposta</label>
                </GridItem>
                <GridItem href="/notificacoes">
                  <i>📧</i>
                  <label>Enviar notificações</label>
                </GridItem>
                <GridItem href="/whatsapp">
                  <i>💬</i>
                  <label>Notificação WhatsApp</label>
                </GridItem>
                <GridItem href="/verificar-pagamento">
                  <i>💳</i>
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
              
              <div style={{ marginBottom: '1rem' }}>
                <RadioLabel>
                  <input type="radio" name="filter" defaultChecked />
                  Todas as propostas
                </RadioLabel>
                <RadioLabel>
                  <input type="radio" name="filter" />
                  Pendentes
                </RadioLabel>
                <RadioLabel>
                  <input type="radio" name="filter" />
                  Aprovadas
                </RadioLabel>
              </div>
              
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
                  <i>📋</i>
                  <a href="/todas-propostas">
                    Ver todas as propostas →
                  </a>
                </ListFooter>
              </ListContainer>
            </Section>
          </RightColumn>
        </Row>
      </Container>
    </MainContainer>
  );
};

export default HomeContent; 