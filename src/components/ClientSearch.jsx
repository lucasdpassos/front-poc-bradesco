import React, { useState } from 'react';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';

const SearchContainer = styled(motion.div)`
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
  transition: background 0.2s;
  
  &:hover {
    background: #a00826;
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const LoadingSpinner = styled.div`
  width: 16px;
  height: 16px;
  border: 2px solid #ffffff;
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const ErrorMessage = styled.div`
  color: #dc3545;
  font-size: 14px;
  margin-top: 0.5rem;
  padding: 0.5rem;
  background: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
`;

const ClientSearch = ({ onClientFound, onClientNotFound, onNewClientForm }) => {
  const [searchType, setSearchType] = useState('cpf');
  const [cpf, setCpf] = useState('');
  const [agencia, setAgencia] = useState('');
  const [conta, setConta] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const consultarClienteAPI = async (cpf) => {
    try {
      // Usando o proxy do Vite para evitar problemas de CORS
      const response = await fetch('/api/consultarCliente', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ cpf }),
      });

      console.log('Response status:', response.status);
      console.log('Response headers:', response.headers);

      if (response.ok) {
        const data = await response.json();
        console.log('Response data:', data);
        
        if (data.success && data.cliente) {
          // Formatar os dados do cliente para o formato esperado pelo componente
          const clienteFormatado = {
            cpf: data.cliente.cpf,
            name: data.cliente.nome,
            email: data.cliente.email,
            phone: '(11) 99999-9999', // Dados não fornecidos pela API
            address: `${data.cliente.endereco.rua}, ${data.cliente.endereco.bairro}, ${data.cliente.endereco.cidade} - ${data.cliente.endereco.estado}, ${data.cliente.endereco.cep}`,
            agencia: '0000', // Dados não fornecidos pela API
            conta: '00000000' // Dados não fornecidos pela API
          };
          return { success: true, cliente: clienteFormatado };
        }
      } else if (response.status === 404 || response.status === 500) {
        // Cliente não encontrado
        return { success: false, error: 'Cliente não encontrado' };
      }
      
      // Se chegou aqui, o cliente não foi encontrado
      return { success: false, error: 'Cliente não encontrado' };
      
    } catch (error) {
      console.error('Erro ao consultar cliente:', error);
      return { success: false, error: 'Erro na consulta. Tente novamente.' };
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      if (searchType === 'cpf') {
        if (cpf.length !== 11) {
          setError('CPF deve ter 11 dígitos');
          setIsLoading(false);
          return;
        }

        console.log('Consultando CPF:', cpf);
        const result = await consultarClienteAPI(cpf);
        console.log('Resultado da consulta:', result);
        
        if (result.success) {
          onClientFound(result.cliente);
        } else {
          // Cliente não encontrado - seguir fluxo de cadastro
          onClientNotFound();
        }
      } else {
        // Para agência/conta, ainda usando simulação
        // TODO: Implementar endpoint real para agência/conta quando disponível
        const registeredClients = [
          { cpf: '12345678901', agencia: '1234', conta: '12345678', name: 'João Silva Santos', email: 'joao@email.com', phone: '(11) 99999-9999', address: 'Rua das Flores, 123 - São Paulo/SP' },
          { cpf: '98765432109', agencia: '5678', conta: '87654321', name: 'Maria Oliveira Costa', email: 'maria@email.com', phone: '(11) 88888-8888', address: 'Av. Paulista, 456 - São Paulo/SP' },
        ];

        const clientFound = registeredClients.find(client => 
          client.agencia === agencia && client.conta === conta
        );

        if (clientFound) {
          onClientFound(clientFound);
        } else {
          onClientNotFound();
        }
      }
    } catch (error) {
      console.error('Erro na consulta:', error);
      setError('Erro na consulta. Verifique sua conexão e tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = () => {
    if (searchType === 'cpf') {
      return cpf.length >= 11;
    } else {
      return agencia.length > 0 && conta.length > 0;
    }
  };

  return (
    <SearchContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <SectionHeader>
        <SectionTitle>Consulta de <strong>Clientes</strong></SectionTitle>
      </SectionHeader>
      
      <p>Verificar se o cliente já está cadastrado na base de dados:</p>
      
      <Form onSubmit={handleSubmit}>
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
                onChange={(e) => setCpf(e.target.value.replace(/\D/g, ''))}
                maxLength={11}
              />
            </div>
            <SearchButton type="submit" disabled={!isFormValid() || isLoading}>
              {isLoading ? <LoadingSpinner /> : '→'}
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
                maxLength={4}
              />
              <Input
                type="number"
                placeholder="Conta"
                value={conta}
                onChange={(e) => setConta(e.target.value)}
                maxLength={8}
              />
            </div>
            <SearchButton type="submit" disabled={!isFormValid() || isLoading}>
              {isLoading ? <LoadingSpinner /> : '→'}
            </SearchButton>
          </SearchRow>
        )}

        {error && <ErrorMessage>{error}</ErrorMessage>}
      </Form>
    </SearchContainer>
  );
};

export default ClientSearch; 