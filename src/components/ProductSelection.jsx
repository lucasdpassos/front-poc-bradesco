import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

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

const ProductSection = styled.section`
  margin-bottom: 3rem;
`;

const SectionHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
`;

const SectionIcon = styled.div`
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #FFD700, #FFA500);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
`;

const SectionTitle = styled.h2`
  font-size: 32px;
  color: #4D4E53;
  font-weight: 400;
  margin: 0;
`;

const ProductGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 2rem;
`;

const ProductCard = styled(motion.div)`
  background: white;
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  border: 2px solid transparent;
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 30px rgba(0,0,0,0.15);
  }
  
  &.selected {
    border-color: #cc092f;
    box-shadow: 0 8px 30px rgba(204, 9, 47, 0.2);
  }
`;

const ProductLogo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  
  .logo-text {
    font-size: 20px;
    font-weight: 600;
    color: #cc092f;
  }
  
  .heart-icon {
    color: #cc092f;
    font-size: 24px;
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

const ProductDetails = styled.div`
  margin-bottom: 1.5rem;
`;

const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
  
  .label {
    color: #666;
    font-size: 14px;
  }
  
  .value {
    color: #4D4E53;
    font-weight: 600;
    font-size: 16px;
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

const MoreInfoLink = styled.a`
  color: #0e81ed;
  text-decoration: none;
  font-size: 12px;
  display: block;
  margin-bottom: 1.5rem;
  
  &:hover {
    text-decoration: underline;
  }
`;

const ContractButton = styled.button`
  background: #0e81ed;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 1rem 2rem;
  font-weight: 600;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
  width: 100%;
  
  &:hover {
    background: #005da9;
  }
  
  &:disabled {
    background: #ccc;
    cursor: not-allowed;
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

const ProductSelection = ({ onProductSelect }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        
        const response = await fetch('/api/titles', {
          method: 'GET',
          headers: {
            'Accept': 'application/json'
          }
        });

        if (response.ok) {
          const data = await response.json();
          
          if (data && Array.isArray(data) && data.length > 0) {
            const formattedProducts = data.map((product, index) => ({
              id: product.id || index + 1,
              name: product.nome || product.name || `Título ${index + 1}`,
              valor: product.valor || product.preco || 'R$ 50,00',
              premioMaximo: product.premioMaximo || product.premio || 'R$ 133.300,00',
              duracao: product.prazo || product.duracao || '2 meses',
              descricao: product.descricao || 'Ao adquirir o produto, o cliente concorre a prêmios e apoia a instituição FUCYMTY JOLUPKIYR, aumentando seus recursos para que possa ampliar sua infraestrutura e atendimento.'
            }));
            
            setProducts(formattedProducts);
          } else {
            // Fallback para dados mockados
            setProducts([
              {
                id: 1,
                name: 'AMIZADE DA SORTE',
                valor: 'R$ 50,00',
                premioMaximo: 'R$ 133.300,00',
                duracao: '2 meses',
                descricao: 'Ao adquirir o produto, o cliente concorre a prêmios e apoia a instituição FUCYMTY JOLUPKIYR, aumentando seus recursos para que possa ampliar sua infraestrutura e atendimento.'
              },
              {
                id: 2,
                name: 'AMIZADE DA SORTE',
                valor: 'R$ 100,00',
                premioMaximo: 'R$ 266.600,00',
                duracao: '2 meses',
                descricao: 'Ao adquirir o produto, o cliente concorre a prêmios e apoia a instituição FUCYMTY JOLUPKIYR, aumentando seus recursos para que possa ampliar sua infraestrutura e atendimento.'
              }
            ]);
          }
        } else {
          // Fallback para dados mockados
          setProducts([
            {
              id: 1,
              name: 'AMIZADE DA SORTE',
              valor: 'R$ 50,00',
              premioMaximo: 'R$ 133.300,00',
              duracao: '2 meses',
              descricao: 'Ao adquirir o produto, o cliente concorre a prêmios e apoia a instituição FUCYMTY JOLUPKIYR, aumentando seus recursos para que possa ampliar sua infraestrutura e atendimento.'
            },
            {
              id: 2,
              name: 'AMIZADE DA SORTE',
              valor: 'R$ 100,00',
              premioMaximo: 'R$ 266.600,00',
              duracao: '2 meses',
              descricao: 'Ao adquirir o produto, o cliente concorre a prêmios e apoia a instituição FUCYMTY JOLUPKIYR, aumentando seus recursos para que possa ampliar sua infraestrutura e atendimento.'
            }
          ]);
        }
      } catch (error) {
        console.error('Erro ao buscar produtos:', error);
        // Fallback para dados mockados
        setProducts([
          {
            id: 1,
            name: 'AMIZADE DA SORTE',
            valor: 'R$ 50,00',
            premioMaximo: 'R$ 133.300,00',
            duracao: '2 meses',
            descricao: 'Ao adquirir o produto, o cliente concorre a prêmios e apoia a instituição FUCYMTY JOLUPKIYR, aumentando seus recursos para que possa ampliar sua infraestrutura e atendimento.'
          },
          {
            id: 2,
            name: 'AMIZADE DA SORTE',
            valor: 'R$ 100,00',
            premioMaximo: 'R$ 266.600,00',
            duracao: '2 meses',
            descricao: 'Ao adquirir o produto, o cliente concorre a prêmios e apoia a instituição FUCYMTY JOLUPKIYR, aumentando seus recursos para que possa ampliar sua infraestrutura e atendimento.'
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
  };

  const handleContract = () => {
    if (selectedProduct) {
      onProductSelect(selectedProduct);
    }
  };

  if (isLoading) {
    return (
      <PageContainer>
        <Container>
          <div style={{ textAlign: 'center', padding: '4rem' }}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              border: '4px solid #f3f3f3', 
              borderTop: '4px solid #cc092f', 
              borderRadius: '50%', 
              animation: 'spin 1s linear infinite',
              margin: '0 auto'
            }}></div>
          </div>
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Container>
        <HeaderSection>
          <MainTitle>Venda</MainTitle>
          <Description>
            Ofereça a melhor opção em capitalização para o seu cliente. Siga o passo a passo para calcular o(s) valor(es) da proposta(s).
          </Description>
        </HeaderSection>

        <ProductSection>
          <SectionHeader>
            <SectionIcon>🍀</SectionIcon>
            <SectionTitle>Filantropia premiável</SectionTitle>
          </SectionHeader>

          <ProductGrid>
            {products.map((product) => (
              <ProductCard
                key={product.id}
                className={selectedProduct?.id === product.id ? 'selected' : ''}
                onClick={() => handleProductClick(product)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ProductLogo>
                  <span className="logo-text">{product.name}</span>
                  <span className="heart-icon">❤️</span>
                </ProductLogo>

                <ProductDescription>
                  {product.descricao}
                </ProductDescription>

                <GraaccLogo>
                  <span className="graacc-text">GRAACC COMBATENDO E VENCENDO O CÂNCER INFANTIL</span>
                </GraaccLogo>

                <ProductDetails>
                  <DetailRow>
                    <span className="label">Valor único</span>
                    <span className="value">{product.valor}</span>
                  </DetailRow>
                  <DetailRow>
                    <span className="label">Duração do produto</span>
                    <span className="value">{product.duracao}</span>
                  </DetailRow>
                </ProductDetails>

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

                <MoreInfoLink href="#">
                  Mais informações sobre sorteios
                </MoreInfoLink>

                <ContractButton 
                  onClick={handleContract}
                  disabled={!selectedProduct}
                >
                  Contratar
                </ContractButton>
              </ProductCard>
            ))}
          </ProductGrid>
        </ProductSection>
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

export default ProductSelection; 