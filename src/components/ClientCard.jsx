import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { DollarSign } from 'lucide-react';

const ClientCardContainer = styled(motion.div)`
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
`;

const ClientInfo = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-bottom: 2rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #f0f0f0;
`;

const InfoSection = styled.div`
  h3 {
    color: #4D4E53;
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 1rem;
  }
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
  
  span:first-child {
    color: #666;
    font-weight: 500;
  }
  
  span:last-child {
    color: #4D4E53;
    font-weight: 600;
  }
`;

const ProductsSection = styled.div`
  h3 {
    color: #4D4E53;
    font-size: 18px;
    font-weight: 600;
    margin-bottom: 1rem;
  }
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
`;

const ProductCard = styled(motion.div)`
  border: 2px solid #d2d4da;
  border-radius: 8px;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    border-color: #cc092f;
    box-shadow: 0 4px 12px rgba(204, 9, 47, 0.15);
  }
  
  &.selected {
    border-color: #cc092f;
    background: #fff5f5;
  }
`;

const ProductHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
  
  svg {
    width: 2rem;
    height: 2rem;
    color: #cc092f;
  }
  
  h4 {
    color: #4D4E53;
    font-size: 16px;
    font-weight: 600;
    margin: 0;
  }
`;

const ProductDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  
  div {
    display: flex;
    justify-content: space-between;
    
    span:first-child {
      color: #666;
      font-size: 14px;
    }
    
    span:last-child {
      color: #4D4E53;
      font-weight: 500;
    }
  }
`;

const SelectButton = styled.button`
  background: #cc092f;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 0.75rem 1.5rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
  margin-top: 1rem;
  width: 100%;
  
  &:hover {
    background: #a00826;
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
  }
`;

const LoadingSpinner = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  
  .spinner {
    width: 40px;
    height: 40px;
    border: 4px solid #f3f3f3;
    border-top: 4px solid #cc092f;
    border-radius: 50%;
    animation: spin 1s linear infinite;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const ErrorMessage = styled.div`
  color: #dc3545;
  font-size: 14px;
  padding: 1rem;
  background: #f8d7da;
  border: 1px solid #f5c6cb;
  border-radius: 4px;
  margin-bottom: 1rem;
`;

const ClientCard = ({ client, onProductSelect }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [capitalizacaoProducts, setCapitalizacaoProducts] = useState([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);
  const [error, setError] = useState('');

  // Buscar títulos de capitalização da API
  useEffect(() => {
    const fetchTitles = async () => {
      try {
        setIsLoadingProducts(true);
        setError('');
        
        const response = await fetch('/api/titles', {
          method: 'GET',
          headers: {
            'Accept': 'application/json'
          }
        });

        console.log('Titles API Response status:', response.status);

        if (response.ok) {
          const data = await response.json();
          console.log('Titles API Response data:', data);
          
          // Verificar se temos dados válidos
          if (data && Array.isArray(data) && data.length > 0) {
            // Formatar os dados da API para o formato esperado pelo componente
            const formattedProducts = data.map((title, index) => ({
              id: title.id || index + 1,
              name: title.nome || title.name || `Título ${index + 1}`,
              type: title.tipo || title.type || 'Título de Capitalização',
              valor: title.valor || title.preco || 'R$ 0,00',
              sorteios: title.sorteios || title.frequencia || 'Mensais',
              premioMaximo: title.premioMaximo || title.premio || 'R$ 0,00',
              prazo: title.prazo || title.duracao || '12 meses'
            }));
            
            setCapitalizacaoProducts(formattedProducts);
          } else {
            // Se não há dados válidos, usar fallback
            console.warn('API retornou dados vazios ou inválidos, usando fallback');
            setCapitalizacaoProducts(getFallbackProducts());
          }
        } else {
          console.error('Erro ao buscar títulos:', response.status);
          setCapitalizacaoProducts(getFallbackProducts());
        }
      } catch (error) {
        console.error('Erro ao buscar títulos:', error);
        setCapitalizacaoProducts(getFallbackProducts());
      } finally {
        setIsLoadingProducts(false);
      }
    };

    // Função auxiliar para dados de fallback
    const getFallbackProducts = () => [
      {
        id: 1,
        name: 'Bradesco Capitalização Ouro',
        type: 'Título de Capitalização',
        valor: 'R$ 50,00',
        sorteios: 'Mensais',
        premioMaximo: 'R$ 1.000.000,00',
        prazo: '12 meses'
      },
      {
        id: 2,
        name: 'Bradesco Capitalização Prata',
        type: 'Título de Capitalização',
        valor: 'R$ 30,00',
        sorteios: 'Bimestrais',
        premioMaximo: 'R$ 500.000,00',
        prazo: '24 meses'
      },
      {
        id: 3,
        name: 'Bradesco Capitalização Bronze',
        type: 'Título de Capitalização',
        valor: 'R$ 20,00',
        sorteios: 'Trimestrais',
        premioMaximo: 'R$ 250.000,00',
        prazo: '36 meses'
      },
      {
        id: 4,
        name: 'Bradesco Capitalização Diamante',
        type: 'Título de Capitalização',
        valor: 'R$ 100,00',
        sorteios: 'Semanais',
        premioMaximo: 'R$ 2.000.000,00',
        prazo: '6 meses'
      }
    ];

    fetchTitles();
  }, []);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleSelectProduct = () => {
    if (selectedProduct) {
      onProductSelect(selectedProduct);
    }
  };

  return (
    <ClientCardContainer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <ClientInfo>
        <InfoSection>
          <h3>Dados Pessoais</h3>
          <InfoRow>
            <span>Nome:</span>
            <span>{client.name}</span>
          </InfoRow>
          <InfoRow>
            <span>CPF:</span>
            <span>{client.cpf}</span>
          </InfoRow>
          <InfoRow>
            <span>Email:</span>
            <span>{client.email}</span>
          </InfoRow>
          <InfoRow>
            <span>Telefone:</span>
            <span>{client.phone}</span>
          </InfoRow>
        </InfoSection>
        
        <InfoSection>
          <h3>Dados Bancários</h3>
          <InfoRow>
            <span>Agência:</span>
            <span>{client.agencia}</span>
          </InfoRow>
          <InfoRow>
            <span>Conta:</span>
            <span>{client.conta}</span>
          </InfoRow>
          <InfoRow>
            <span>Endereço:</span>
            <span>{client.address}</span>
          </InfoRow>
        </InfoSection>
      </ClientInfo>

      <ProductsSection>
        <h3>Selecione um Produto de Capitalização</h3>
        
        {isLoadingProducts ? (
          <LoadingSpinner>
            <div className="spinner"></div>
          </LoadingSpinner>
        ) : (
          <>
            <ProductGrid>
              {capitalizacaoProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  className={selectedProduct?.id === product.id ? 'selected' : ''}
                  onClick={() => handleProductClick(product)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <ProductHeader>
                    <DollarSign />
                    <h4>{product.name}</h4>
                  </ProductHeader>
                  <ProductDetails>
                    <div>
                      <span>Valor:</span>
                      <span>{product.valor}</span>
                    </div>
                    <div>
                      <span>Sorteios:</span>
                      <span>{product.sorteios}</span>
                    </div>
                    <div>
                      <span>Prêmio Máximo:</span>
                      <span>{product.premioMaximo}</span>
                    </div>
                    <div>
                      <span>Prazo:</span>
                      <span>{product.prazo}</span>
                    </div>
                  </ProductDetails>
                </ProductCard>
              ))}
            </ProductGrid>
            
            <SelectButton 
              onClick={handleSelectProduct}
              disabled={!selectedProduct}
            >
              {selectedProduct ? `Selecionar ${selectedProduct.name}` : 'Selecione um produto'}
            </SelectButton>
          </>
        )}
      </ProductsSection>
    </ClientCardContainer>
  );
};

export default ClientCard; 